import type { Strike } from "./chordHearing";
import type { StepContext } from "./NoteMatcher";

/**
 * What a strike heard through the microphone means for the step: which of
 * the asked-for keys were played, and whether something was misread.
 *
 * Verification, not transcription. The app knows what the score asks for,
 * so the question is never "what is playing" — which no model answers
 * cleanly on a piano, with its overtones, its pedal and the knock of its
 * action — but "are the expected keys there". Measured at Felix's piano
 * (docs/PLAN.md, 11. and 12.12.2026), most of what went wrong were keys the
 * model heard that nobody played. So extra keys are let through, and a
 * strike is only called wrong when it says so clearly: a confident key right
 * beside a key that is missing, which is what a misreading sounds like.
 *
 * The rules, each from a measurement:
 * - An asked-for key counts as played from `STRUCK`.
 * - Below `BASS_LIMIT` the iPad barely hears a key itself, and the model
 *   reports it an octave or a twelfth higher (A♯1 alone came back as A♯2).
 *   So a low key counts as played when one of those is heard — which still
 *   tells a B♭ from a B, only not one octave from the next.
 * - The upper key of an octave cannot be told from the lower key's
 *   overtone, and is taken on trust once the rest of the step is there. So
 *   is a low key whose stand-in is itself asked for. A step with nothing
 *   left to check still waits for a strike that sounds like it.
 * - Wrong needs a key at `TELLING` or more, within `NEAR` of a missing key,
 *   not written at this step, not an overtone of anything just asked for or
 *   struck, and not itself asked for or struck within `ECHO`.
 */

/** How sure the model must be before an asked-for key counts as played. */
export const STRUCK = 0.5;
/** How sure it must be of a key nobody asked for before that counts against the player. */
export const TELLING = 0.75;
/** D♯2. Below it a key is checked through the keys above that stand in for it. */
export const BASS_LIMIT = 39;
/** Seconds a key asked for or struck may go on sounding and be heard again. */
export const ECHO = 1.5;
/** A misreading lands this many semitones from the right key or closer. */
const NEAR = 2;
/** Above a struck key, where its strongest partials lie: octave, twelfth, double octave, and the third above that. */
const OVERTONES = [12, 19, 24, 28];
/** Above an asked-for key, what cannot be told from its sound: the octave. */
const SOUNDED_BY = [12];
/** Above a low key, what the model reports in its place. */
const STANDS_IN = [12, 19];

export interface Judgement {
  /** Keys to hand the engine as played. */
  play: number[];
  /** A key to hand the engine as a misreading, or null. */
  wrong: number | null;
  /** Of `play`, the keys taken on trust because nothing could tell them. */
  unchecked: number[];
}

const NOTHING: Judgement = { play: [], wrong: null, unchecked: [] };

export class ChordJudge {
  /** Strikes that already completed a step: what they bring later belongs to no other. */
  private readonly spent = new Set<number>();
  /** What was asked for and struck lately, with when. */
  private recent: Array<{ at: number; keys: number[] }> = [];
  private lastAsked = "";

  /** Judges a strike — open or closed — against where the matcher stands now. */
  judge(strike: Strike, here: StepContext): Judgement {
    const heard = new Set(strike.keys.filter((k) => k.struck >= STRUCK).map((k) => k.midi));
    if (this.spent.has(strike.id) || heard.size === 0) {
      if (strike.closed) this.remember(strike.at, [...heard]);
      return NOTHING;
    }
    this.ask(strike.at, here.demanded);

    const checkable = (m: number) =>
      !SOUNDED_BY.some((d) => here.demanded.includes(m - d)) &&
      !(m < BASS_LIMIT && STANDS_IN.some((d) => here.demanded.includes(m + d)));
    const played = (m: number) => heard.has(m) || (m < BASS_LIMIT && STANDS_IN.some((d) => heard.has(m + d)));

    const remaining = here.remaining;
    const play = remaining.filter((m) => checkable(m) && played(m));
    const missing = remaining.filter((m) => checkable(m) && !played(m));
    const unchecked = remaining.filter((m) => !checkable(m));

    // Where nothing can be checked, the strike has at least to sound like the step:
    // one of its keys, or what stands in for one. Not the knock, not a stray.
    const fits = play.length > 0 || remaining.some((m) => heard.has(m) || STANDS_IN.some((d) => heard.has(m + d)));
    if (remaining.length > 0 && missing.length === 0 && fits) {
      this.spent.add(strike.id);
      if (strike.closed) this.remember(strike.at, [...heard]);
      return { play: [...play, ...unchecked], wrong: null, unchecked };
    }
    if (!strike.closed) return { play, wrong: null, unchecked: [] };

    const lately = this.lately(strike.at);
    const around = [...here.written, ...lately];
    const telling = strike.keys
      .filter(
        (k) =>
          k.struck >= TELLING &&
          !here.written.includes(k.midi) &&
          !lately.includes(k.midi) &&
          !around.some((w) => OVERTONES.includes(k.midi - w)) &&
          missing.some((m) => m !== k.midi && Math.abs(m - k.midi) <= NEAR),
      )
      .sort((a, b) => b.struck - a.struck);
    this.remember(strike.at, [...heard]);
    return { play, wrong: telling[0]?.midi ?? null, unchecked: [] };
  }

  /** Notes what the step asks for, once per step, as something that may sound on. */
  private ask(at: number, demanded: number[]): void {
    const key = demanded.join(",");
    if (key === this.lastAsked) return;
    this.lastAsked = key;
    this.remember(at, demanded);
  }

  private remember(at: number, keys: number[]): void {
    this.recent.push({ at, keys });
    this.recent = this.recent.filter((r) => at - r.at <= ECHO);
  }

  /** Keys asked for or struck within `ECHO` before `at`. */
  private lately(at: number): number[] {
    return [...new Set(this.recent.filter((r) => at - r.at <= ECHO && r.at <= at).flatMap((r) => r.keys))];
  }
}
