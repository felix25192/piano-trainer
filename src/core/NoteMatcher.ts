import type { PlayedNote } from "./NoteInputSource";
import {
  demandedPitches,
  inHands,
  loopSteps,
  type Hands,
  type Score,
  type ScoreStep,
  type StepRange,
} from "./score";

/**
 * Decides whether what was played matches what the score asks for, and moves
 * the position forward when it does.
 *
 * Knows nothing about microphones, MIDI cables, OSMD or React. Everything it
 * needs arrives as a MIDI number; everything it reports leaves as an outcome
 * object. That is what makes it testable without a browser.
 *
 * What it asks for at a step is `demandedPitches` — the chosen hands, and
 * only what is struck there. A step that asks for nothing is passed over the
 * way a rest is, so the position never comes to a stop where there is nothing
 * to do.
 */

export type MatchOutcome =
  /** Correct note, but the chord is not complete yet. */
  | { kind: "progress"; remaining: number[] }
  /**
   * Step satisfied; the position moved on. `to` is null at the end of the
   * piece. `looped` is set when the move went back to the start of the loop.
   */
  | { kind: "advanced"; from: ScoreStep; to: ScoreStep | null; looped?: true }
  /** Note is not part of the current step. The position does not move. */
  | { kind: "wrong"; played: number; expected: number[] }
  /**
   * Nothing to do — already finished, a duplicate press, below the confidence
   * floor, or a note the other hand has here while only one is practised.
   */
  | {
      kind: "ignored";
      reason: "finished" | "duplicate" | "low-confidence" | "other-hand";
    };

export interface MatcherOptions {
  /**
   * Notes reported with less certainty than this are discarded. A MIDI
   * keyboard always reports 1, so this only ever affects the microphone.
   */
  minConfidence?: number;
  /** Which hands are asked for. Both, unless one is being practised alone. */
  hands?: Hands;
}

/**
 * A span of bars practised over and over, and the steps it runs through.
 * See `loopSteps` for which steps those are when the score repeats.
 */
export interface Loop extends StepRange {
  /** First bar of the span, as the score counts them. */
  from: number;
  /** Last bar of the span. */
  to: number;
}

export interface MatcherProgress {
  stepIndex: number;
  totalSteps: number;
  measure: number;
  /** Notes of the current step that have not been played yet. */
  remaining: number[];
  /** True after a wrong note, until the next correct one. */
  hasError: boolean;
  /** Never true while a loop is set: the end of the loop leads back to its start. */
  finished: boolean;
  loop: Loop | null;
}

/** Where the matcher stands, for a source that judges a strike against the step. */
export interface StepContext {
  /** What the step asks of the chosen hands, sorted. */
  demanded: number[];
  /** Of those, what has not been played yet. */
  remaining: number[];
  /** Every key the step writes, both hands, sorted. */
  written: number[];
}

export class NoteMatcher {
  private readonly score: Score;
  private readonly minConfidence: number;
  private hands: Hands;

  private position = 0;
  private satisfied = new Set<number>();
  private error = false;
  /**
   * True while the position stands where it was put, rather than where
   * playing brought it. Only then is a note held over from a tie asked for —
   * nothing is sounding yet to hold.
   */
  private entering = true;
  private loopSpan: Loop | null = null;

  constructor(score: Score, options: MatcherOptions = {}) {
    this.score = score;
    this.minConfidence = options.minConfidence ?? 0;
    this.hands = options.hands ?? "both";
    this.position = this.skipIdle(0);
  }

  /** The step awaiting input, or null once the piece is done. */
  get currentStep(): ScoreStep | null {
    return this.score.steps[this.position] ?? null;
  }

  get finished(): boolean {
    return this.position >= this.score.steps.length;
  }

  get hasError(): boolean {
    return this.error;
  }

  /** Notes of the current step that still have to be played. */
  get remaining(): number[] {
    const step = this.currentStep;
    if (!step) return [];
    return this.demanded(step).filter((m) => !this.satisfied.has(m));
  }

  /**
   * The step as a source that compares with it needs it: what is asked for,
   * what is still missing, and every key written here, both hands. A key
   * struck that the step writes is never a misreading, even when it is not
   * asked for — the other hand's, or a tie being held.
   */
  get here(): StepContext {
    const step = this.currentStep;
    if (!step) return { demanded: [], remaining: [], written: [] };
    return {
      demanded: this.demanded(step),
      remaining: this.remaining,
      written: [...new Set(step.notes.map((n) => n.midi))].sort((a, b) => a - b),
    };
  }

  get progress(): MatcherProgress {
    return {
      stepIndex: this.position,
      totalSteps: this.score.steps.length,
      measure: this.currentStep?.measure ?? 0,
      remaining: this.remaining,
      hasError: this.error,
      finished: this.finished,
      loop: this.loopSpan,
    };
  }

  /** Feeds one played note in and reports what it did. */
  noteOn(note: PlayedNote): MatchOutcome {
    if (note.confidence < this.minConfidence) {
      return { kind: "ignored", reason: "low-confidence" };
    }

    const step = this.currentStep;
    if (!step) return { kind: "ignored", reason: "finished" };

    const expected = this.demanded(step);

    if (!expected.includes(note.midi)) {
      /*
       * The other hand's note, written right here, while one hand is being
       * practised: not what is asked for, but not a misreading either. A tied
       * note struck again is different — it is in the hand being practised,
       * and not seeing the tie is exactly the kind of mistake the red is for.
       */
      if (step.notes.some((n) => n.midi === note.midi && !inHands(n, this.hands))) {
        return { kind: "ignored", reason: "other-hand" };
      }
      this.error = true;
      return { kind: "wrong", played: note.midi, expected };
    }

    if (this.satisfied.has(note.midi)) {
      return { kind: "ignored", reason: "duplicate" };
    }

    // A correct note clears a previous mistake — the player recovered.
    this.error = false;
    this.satisfied.add(note.midi);

    const remaining = this.remaining;
    if (remaining.length > 0) return { kind: "progress", remaining };

    const was = this.position;
    this.entering = false;
    this.position = this.skipIdle(this.position + 1);
    this.satisfied = new Set();

    // Played past the end of the loop, from inside it: back to its start, as
    // if put there by hand. Only from inside — a position put somewhere after
    // the loop never belonged to it and carries on.
    const loop = this.loopSpan;
    if (loop && was >= loop.start && was <= loop.end && this.position > loop.end) {
      this.enter(loop.start);
      return { kind: "advanced", from: step, to: this.currentStep, looped: true };
    }

    return { kind: "advanced", from: step, to: this.currentStep };
  }

  /** Back to the beginning — of the loop, while one is set. */
  reset(): void {
    this.enter(this.loopSpan?.start ?? 0);
  }

  /**
   * Repeats a span of bars, and puts the position at its start.
   *
   * Reports false and changes nothing when the span holds no step at all.
   * Hands are not part of it: a loop is bars on the page, and changing hands
   * inside one keeps it.
   */
  setLoop(from: number, to: number): boolean {
    const range = loopSteps(this.score, from, to);
    if (!range) return false;
    this.loopSpan = { from: Math.min(from, to), to: Math.max(from, to), ...range };
    this.enter(range.start);
    return true;
  }

  /** Lets the piece run on past the loop again, keeping the place. */
  clearLoop(): void {
    this.loopSpan = null;
  }

  /**
   * Where a passage played back from here should stop: the end of the loop,
   * when the position is inside it or before it, so that the loop is what is
   * heard. Past the loop, or without one, the piece plays to its end.
   */
  get passageEnd(): number | null {
    const loop = this.loopSpan;
    return loop && this.position <= loop.end ? loop.end : null;
  }

  /**
   * Changes which hands are asked for, keeping the place.
   *
   * If the other hand was all that happened here, the position moves on to
   * where the chosen one has something to do.
   */
  setHands(hands: Hands): void {
    this.hands = hands;
    this.enter(this.position);
  }

  /**
   * Jumps to the first step of a measure, for practising a section. Falls back
   * to the end of the piece when the measure holds no playable step.
   */
  seekToMeasure(measure: number): void {
    const index = this.score.steps.findIndex(
      (s) => s.measure >= measure && demandedPitches(s, this.hands, true).length > 0,
    );
    this.enter(index === -1 ? this.score.steps.length : index);
  }

  /**
   * Jumps to a step by index — what tapping a spot in the score resolves to.
   *
   * Out-of-range values are clamped rather than rejected: the caller is a
   * finger on a touch screen, and refusing a tap two pixels past the last note
   * would be worse than starting at the nearest thing there is. Landing on a
   * rest moves on to the next playable step, so the position never comes to a
   * stop somewhere that needs no input.
   */
  seekToStep(index: number): void {
    const clamped = Math.min(Math.max(Math.round(index), 0), this.score.steps.length);
    this.enter(clamped);
  }

  /** Puts the position somewhere, as opposed to playing it there. */
  private enter(index: number): void {
    this.entering = true;
    this.position = this.skipIdle(index);
    this.satisfied = new Set();
    this.error = false;
  }

  private demanded(step: ScoreStep): number[] {
    return demandedPitches(step, this.hands, this.entering);
  }

  /**
   * Steps that ask for nothing — rests, the other hand's notes, a tie being
   * held — need no input, so the position never comes to a stop on one.
   * Skipping them here keeps that rule in a single place.
   */
  private skipIdle(from: number): number {
    let i = from;
    while (i < this.score.steps.length && this.demanded(this.score.steps[i]).length === 0) i++;
    return i;
  }
}
