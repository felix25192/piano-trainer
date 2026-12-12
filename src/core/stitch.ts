/**
 * Puts a continuous recording back together from the windows an analyser
 * hands out.
 *
 * The microphone loop looks at the newest 4096 samples every 10 ms, so
 * consecutive windows overlap by most of their length. Recording exactly what
 * the loop saw therefore needs no second tap on the audio graph — which on iOS
 * would be a new way to disturb the one audio session — only the arithmetic
 * of finding where each window continues the last.
 *
 * That arithmetic is exact, not estimated: a window is a copy of the same
 * samples, so the end of what has been recorded appears in the next window
 * bit for bit. Where it appears more than once — digital silence, which
 * repeats — the position the clock predicts decides.
 */

/** How many samples of the recording's end are looked for in the next window. */
const SEAM = 256;

/** A stretch the recording does not have, filled with silence to keep the time line. */
export interface Gap {
  /** Sample index where the silence begins. */
  at: number;
  samples: number;
}

/** What one window adds to what came before. */
export interface Continued {
  /** The new samples, oldest first. Silence first where a stretch was never seen. */
  samples: Float32Array;
  /** How many of them are that silence; null when the window continued the last exactly. */
  lost: number | null;
}

/**
 * Follows the windows and hands out only what each adds, keeping nothing
 * but the seam to look for in the next. What listens all session long — the
 * model that hears both hands — needs the sound as it comes, not all of it.
 */
export class Continuation {
  readonly sampleRate: number;
  private total = 0;
  private tail = new Float32Array(0);
  private lastAt: number | null = null;

  constructor(sampleRate: number) {
    this.sampleRate = sampleRate;
  }

  /**
   * Takes the next window, the newest samples last, and the time it was read
   * in the caller's seconds. The samples handed out are valid until the next call.
   */
  feed(window: Float32Array, at: number): Continued {
    const lastAt = this.lastAt;
    this.lastAt = at;
    if (lastAt === null) return this.added(window, null);

    const expectedNew = Math.max(0, Math.round((at - lastAt) * this.sampleRate));
    const seam = this.tail;
    const found = findSeam(window, seam, window.length - seam.length - expectedNew);
    if (found !== null) return this.added(window.subarray(found + seam.length), null);

    // The end of what was heard is no longer in the window: more time went by
    // between two looks than one window covers. What lies between is lost.
    const missing = Math.max(0, expectedNew - window.length);
    const samples = new Float32Array(missing + window.length);
    samples.set(window, missing);
    return this.added(samples, missing);
  }

  /** How many samples have been handed out so far. */
  get length(): number {
    return this.total;
  }

  private added(samples: Float32Array, lost: number | null): Continued {
    this.total += samples.length;
    const keep = Math.min(SEAM, this.tail.length + samples.length);
    const tail = new Float32Array(keep);
    const fromNew = Math.min(keep, samples.length);
    tail.set(this.tail.subarray(this.tail.length - (keep - fromNew)), 0);
    tail.set(samples.subarray(samples.length - fromNew), keep - fromNew);
    this.tail = tail;
    return { samples, lost };
  }
}

/** A whole recording: everything the windows held, kept, with its gaps and anchors. */
export class Stitcher {
  readonly sampleRate: number;
  private readonly continuation: Continuation;
  private chunks: Float32Array[] = [];
  private readonly gapList: Gap[] = [];
  /** Sample counts against the caller's seconds, about one a second, to line up other records. */
  private readonly anchorList: Array<[number, number]> = [];

  constructor(sampleRate: number) {
    this.sampleRate = sampleRate;
    this.continuation = new Continuation(sampleRate);
  }

  /**
   * Takes the next window, the newest samples last, and the time it was read
   * in the caller's seconds. Returns how many samples it added.
   */
  feed(window: Float32Array, at: number): number {
    const before = this.continuation.length;
    const { samples, lost } = this.continuation.feed(window, at);
    if (lost !== null) this.gapList.push({ at: before, samples: lost });
    if (samples.length > 0) this.chunks.push(samples.slice());
    this.mark(at);
    return samples.length;
  }

  get length(): number {
    return this.continuation.length;
  }

  get gaps(): readonly Gap[] {
    return this.gapList;
  }

  get anchors(): ReadonlyArray<[number, number]> {
    return this.anchorList;
  }

  /** The whole recording as one buffer. */
  samples(): Float32Array {
    const all = new Float32Array(this.length);
    let offset = 0;
    for (const chunk of this.chunks) {
      all.set(chunk, offset);
      offset += chunk.length;
    }
    return all;
  }

  private mark(at: number): void {
    const last = this.anchorList[this.anchorList.length - 1];
    if (!last || at - last[1] >= 1) this.anchorList.push([this.length, at]);
  }
}

/**
 * Where `seam` occurs in `window`, searching outwards from `expected`, or null.
 * Exact comparison on purpose: the samples are copies, not measurements.
 */
function findSeam(window: Float32Array, seam: Float32Array, expected: number): number | null {
  const last = window.length - seam.length;
  if (last < 0 || seam.length === 0) return null;

  const start = Math.min(Math.max(expected, 0), last);
  for (let d = 0; start - d >= 0 || start + d <= last; d++) {
    if (start + d <= last && matches(window, seam, start + d)) return start + d;
    if (d > 0 && start - d >= 0 && matches(window, seam, start - d)) return start - d;
  }
  return null;
}

function matches(window: Float32Array, seam: Float32Array, at: number): boolean {
  for (let i = 0; i < seam.length; i++) {
    if (window[at + i] !== seam[i]) return false;
  }
  return true;
}
