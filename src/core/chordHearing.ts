import { DEAF_AT_START } from "./hearing";

/**
 * The listening loop for both hands: sound in, strikes out.
 *
 * What `hearing.ts` is for one note at a time, this is for chords — with the
 * difference that the hard part, telling which keys sound, is done by a
 * model trained on piano recordings (Spotify's Basic Pitch), and this file
 * only feeds it and reads what it says. The model itself is an adapter; this
 * holds no model and no browser, so the tests can stand in for both.
 *
 * The model hears two seconds at a time and says, for every frame of 11.6 ms
 * and every key, how sure it is that the key was struck there. It is surest
 * about a frame once it has heard what follows, so each frame is taken from
 * the first window in which a quarter of a second of sound comes after it,
 * and from no other — asked every 100 ms, the windows overlap, and judging a
 * frame twice would count a strike twice. This is how the bench listened
 * (`lab/local/testrunde/scan.js`) when it heard 77 of 77 strikes of one hand
 * at a real piano.
 *
 * A key's strike is where its value peaks, at least `min`, over two frames
 * either side; strikes that begin within 100 ms of each other are one
 * strike, as two hands landing together are.
 */

/** The model's fixed shape: 22 050 samples a second, two seconds less a hop, 172 frames of 256 samples. */
export const MODEL_RATE = 22050;
export const MODEL_WINDOW = 43844;
export const MODEL_HOP = 256;
export const MODEL_FRAMES = 172;
const KEYS = 88;
const A0 = 21;

/** Each frame is judged once the model has heard this much after it. */
const SETTLE = 0.25;
/** The last frame of a window that has `SETTLE` behind it. */
const LAST_SETTLED = Math.floor((MODEL_WINDOW - SETTLE * MODEL_RATE) / MODEL_HOP);
/** Whole frames in a window, counted back from its end. */
const FRAMES_BACK = Math.floor(MODEL_WINDOW / MODEL_HOP);
/** A window starts this far before a whole hop, so frame n lies at sample n × MODEL_HOP − SHIFT. */
const SHIFT = MODEL_WINDOW % MODEL_HOP;

/** Onsets that begin this close together are one strike. */
export const GROUP = 0.1;
/** How far a peak has to stand out: two frames either side. */
const PEAK_REACH = 2;

/** Room for the window and some more, so a late call still finds its samples. */
const CAPACITY = 65536;

export interface StruckKey {
  midi: number;
  /** How sure the model is that this key was struck, 0 to 1. */
  struck: number;
}

export interface Strike {
  /** Counts up, so a strike reported again can be recognised. */
  id: number;
  /** Where it began, in samples at `MODEL_RATE` since listening began. */
  sample: number;
  /** The same in seconds since listening began, on the caller's clock. */
  at: number;
  keys: StruckKey[];
  /** False while a key may still join it; true once nothing more can. */
  closed: boolean;
}

export interface ChordHearingOptions {
  /** How sure the model has to be before a key counts as struck at all. */
  min?: number;
}

export class ChordHearing {
  private readonly min: number;
  private readonly ring = new Float32Array(CAPACITY);
  private total = 0;
  /** [samples so far, the caller's seconds then], the newest last. */
  private anchors: Array<[number, number]> = [];
  private lastEnd = -1;
  /** The newest frame judged, by absolute frame number. */
  private settled: number | null = null;
  /** The judged frames still needed to tell a peak, by absolute frame number. */
  private rows = new Map<number, Float32Array>();
  private open: Strike | null = null;
  private nextId = 1;
  /** Frames that fell out of every window before they could be judged: a call came very late. */
  missed = 0;

  constructor(options: ChordHearingOptions = {}) {
    this.min = options.min ?? 0.5;
  }

  /**
   * Takes the next samples at `MODEL_RATE`, the newest last, and the moment
   * just after the newest, in seconds since listening began.
   */
  push(samples: Float32Array, at: number): void {
    for (let i = 0; i < samples.length; i++) this.ring[(this.total + i) % CAPACITY] = samples[i];
    this.total += samples.length;
    this.anchors.push([this.total, at]);
    if (this.anchors.length > 64) this.anchors = this.anchors.slice(-32);
  }

  /** Seconds since listening began at which sample `sample` was heard. */
  seconds(sample: number): number {
    const anchor = this.anchors.find(([count]) => count >= sample) ?? this.anchors.at(-1);
    if (!anchor) return sample / MODEL_RATE;
    return anchor[1] - (anchor[0] - sample) / MODEL_RATE;
  }

  /**
   * The window to give the model next: the newest `MODEL_WINDOW` samples,
   * ending on a whole hop so that every window's frames fall on one grid.
   * Null while no new hop has come in since the last.
   */
  nextWindow(): { window: Float32Array; end: number } | null {
    const end = Math.floor(this.total / MODEL_HOP) * MODEL_HOP;
    if (end <= this.lastEnd) return null;
    this.lastEnd = end;
    const window = new Float32Array(MODEL_WINDOW);
    const oldest = this.total - CAPACITY;
    for (let i = 0; i < MODEL_WINDOW; i++) {
      const at = end - MODEL_WINDOW + i;
      if (at >= 0 && at >= oldest) window[i] = this.ring[at % CAPACITY];
    }
    return { window, end };
  }

  /**
   * What the model said about the window ending at `end`: for each frame,
   * frame by frame, how sure it is of each key from A0 up. Returns every
   * strike that gained a key or closed, each once, newest state.
   */
  feed(struck: Float32Array, end: number): Strike[] {
    const first = end / MODEL_HOP - FRAMES_BACK; // absolute number of frame 0
    const newest = first + LAST_SETTLED;
    const changed = new Map<number, Strike>();
    let from = this.settled === null ? newest - LAST_SETTLED : this.settled + 1;
    // After a long stall — the page in the background — skip what no window holds any more.
    const earliest = first - 2 * PEAK_REACH;
    if (from < earliest) {
      this.missed += earliest - from;
      from = earliest;
    }
    for (let n = from; n <= newest; n++) {
      const j = n - first;
      const row = new Float32Array(KEYS);
      if (j >= 0) row.set(struck.subarray(j * KEYS, (j + 1) * KEYS));
      else this.missed++;
      this.rows.set(n, row);
      this.rows.delete(n - 2 * PEAK_REACH - 1);
      this.settled = n;
      this.peaks(n - PEAK_REACH, changed);
    }
    return [...changed.values()].map((s) => ({ ...s, keys: s.keys.map((k) => ({ ...k })) }));
  }

  /** Looks for keys peaking at frame `n`, now that the frames after it are judged. */
  private peaks(n: number, changed: Map<number, Strike>): void {
    const sample = n * MODEL_HOP - SHIFT;
    const open = this.open;
    if (open && sample - open.sample > GROUP * MODEL_RATE) {
      open.closed = true;
      changed.set(open.id, open);
      this.open = null;
    }

    const row = this.rows.get(n);
    if (!row) return;
    for (let k = 0; k < KEYS; k++) {
      const v = row[k];
      if (v < this.min || !this.isPeak(n, k, v)) continue;
      const at = this.seconds(sample);
      if (at < DEAF_AT_START) continue;

      let strike = this.open;
      if (!strike) {
        strike = { id: this.nextId++, sample, at, keys: [], closed: false };
        this.open = strike;
      }
      const known = strike.keys.find((key) => key.midi === A0 + k);
      if (known) known.struck = Math.max(known.struck, v);
      else strike.keys.push({ midi: A0 + k, struck: v });
      changed.set(strike.id, strike);
    }
  }

  /** Highest over two frames either side; of equals, the earliest. */
  private isPeak(n: number, key: number, v: number): boolean {
    for (let d = -PEAK_REACH; d <= PEAK_REACH; d++) {
      if (d === 0) continue;
      const other = this.rows.get(n + d)?.[key] ?? 0;
      if (other > v || (other === v && d < 0)) return false;
    }
    return true;
  }
}
