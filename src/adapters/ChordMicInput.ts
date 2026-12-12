import type { NoteInputSource, NoteListener, PlayedNote } from "../core/NoteInputSource";
import type { StepContext } from "../core/NoteMatcher";
import { ChordHearing, MODEL_RATE, type Strike } from "../core/chordHearing";
import { ChordJudge, STRUCK, type Judgement } from "../core/chordJudge";
import { Resampler } from "../core/resample";
import { Continuation } from "../core/stitch";
import type { ChordModel } from "./basicPitch";
import { MicInput, type FrameListener } from "./MicInput";

/**
 * Hears both hands through the microphone.
 *
 * The same microphone as `MicInput` — it runs one inside, so the device is
 * taken and given back in exactly one way, through `audioSession` — but
 * instead of a pitch detector for one note it asks a model trained on piano
 * recordings, ten times a second, which keys were struck. What a strike
 * means is decided in the core (`chordHearing`, `chordJudge`); this only
 * moves sound and answers between them.
 *
 * Unlike every other source it reads the step it is judged against: the
 * model hears overtones, pedal and the knock of the action as well as the
 * keys, so the question it can answer is "are the expected keys there", and
 * for that it has to know them. What it hands on are ordinary notes, the
 * ones a MIDI keyboard would have sent, so the engine stays as it is.
 */

/** How often the model is asked: as often as the bench asked when it heard 77 of 77 strikes. */
const ASK_EVERY_MS = 100;

/** Every strike, what was asked for then, and what was made of it — for the protocol. */
export type StrikeListener = (strike: Strike, judgement: Judgement, here: StepContext) => void;

/** Thrown by `start` when `stop` came first. Nothing went wrong: the user changed their mind. */
export class Cancelled extends Error {
  constructor() {
    super("Abgebrochen.");
  }
}

let loading: Promise<ChordModel> | null = null;

/** The model, loaded once per page. A failure is not kept, so the next try loads again. */
function loadModel(): Promise<ChordModel> {
  loading ??= import("./basicPitch")
    .then((m) => m.loadBasicPitch(`${import.meta.env.BASE_URL}models/basic-pitch/model.json`))
    .catch((e: unknown) => {
      loading = null;
      throw e;
    });
  return loading;
}

export class ChordMicInput implements NoteInputSource {
  readonly name = "Mikrofon, beide Hände";

  private readonly mic = new MicInput({ hear: false });
  private readonly here: () => StepContext;
  private listeners = new Set<NoteListener>();
  private strikeListeners = new Set<StrikeListener>();
  private errorListeners = new Set<(error: unknown) => void>();
  private running = false;
  /** Counts starts and stops, so a start overtaken by a stop while it loads gives up. */
  private generation = 0;
  private offFrame: (() => void) | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;

  /** @param here where the engine stands, read at every strike */
  constructor(here: () => StepContext) {
    this.here = here;
  }

  /**
   * Loads the model first — a second or two the first time, and it refuses
   * on a device that computes it wrongly — and only then opens the microphone.
   */
  async start(): Promise<void> {
    this.stop();
    const mine = this.generation;
    const model = await loadModel();
    if (mine !== this.generation) throw new Cancelled();
    await this.mic.start();
    if (mine !== this.generation) {
      this.mic.stop();
      throw new Cancelled();
    }

    const continuation = new Continuation(this.mic.sampleRate);
    const resampler = new Resampler(this.mic.sampleRate, MODEL_RATE);
    const hearing = new ChordHearing({ min: STRUCK });
    const judge = new ChordJudge();

    // `at` belongs to the newest microphone sample; the resampler's newest
    // output lies a millisecond before it, which is far inside a frame.
    this.offFrame = this.mic.onFrame((window, at) => {
      const { samples } = continuation.feed(window, at);
      if (samples.length > 0) hearing.push(resampler.push(samples), at);
    });
    this.running = true;

    const ask = async () => {
      if (!this.running) return;
      const began = performance.now();
      const next = hearing.nextWindow();
      if (next) {
        try {
          const struck = await model.struck(next.window);
          if (!this.running) return;
          for (const strike of hearing.feed(struck, next.end)) this.decide(judge, strike);
        } catch (e: unknown) {
          this.stop();
          for (const listener of this.errorListeners) listener(e);
          return;
        }
      }
      // The next question only after this answer, so two never overlap.
      this.timer = setTimeout(() => void ask(), Math.max(0, ASK_EVERY_MS - (performance.now() - began)));
    };
    this.timer = setTimeout(() => void ask(), ASK_EVERY_MS);
  }

  stop(): void {
    this.generation++;
    this.running = false;
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.offFrame?.();
    this.offFrame = null;
    this.mic.stop();
  }

  onNoteOn(listener: NoteListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /** Every strike and what came of it. Not part of the port; for the protocol. */
  onStrike(listener: StrikeListener): () => void {
    this.strikeListeners.add(listener);
    return () => {
      this.strikeListeners.delete(listener);
    };
  }

  /** When listening had to stop on its own: the model failed in the middle. */
  onError(listener: (error: unknown) => void): () => void {
    this.errorListeners.add(listener);
    return () => {
      this.errorListeners.delete(listener);
    };
  }

  /** Every window the microphone delivers, for a recording. As `MicInput.onFrame`. */
  onFrame(listener: FrameListener): () => void {
    return this.mic.onFrame(listener);
  }

  get sampleRate(): number {
    return this.mic.sampleRate;
  }

  get listeningSince(): number {
    return this.mic.listeningSince;
  }

  private decide(judge: ChordJudge, strike: Strike): void {
    const here = this.here();
    const judgement = judge.judge(strike, here);
    if (strike.closed || judgement.play.length > 0 || judgement.wrong !== null) {
      for (const listener of this.strikeListeners) listener(strike, judgement, here);
    }

    // The strike on the page's clock; the judge has already weighed how sure the model was.
    const time = this.mic.listeningSince + strike.at * 1000;
    const notes = [...judgement.play, ...(judgement.wrong === null ? [] : [judgement.wrong])];
    for (const midi of notes) {
      const played: PlayedNote = { midi, time, confidence: 1 };
      for (const listener of this.listeners) listener(played);
    }
  }
}
