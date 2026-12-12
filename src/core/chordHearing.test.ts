import { describe, expect, it } from "vitest";
import { ChordHearing, MODEL_FRAMES, MODEL_HOP, MODEL_RATE, MODEL_WINDOW, type Strike } from "./chordHearing";

const KEYS = 88;
const A0 = 21;

/** A key the stand-in model reports as struck at a moment, with how sure it is. */
interface Scripted {
  /** Seconds since listening began. */
  at: number;
  midi: number;
  value: number;
}

/**
 * Stands in for the model: for the window ending at sample `end`, a value
 * per frame and key. A scripted strike is reported at its frame and, a
 * little less sure, at the frames beside it, as the real model does.
 */
function model(script: Scripted[], end: number): Float32Array {
  const out = new Float32Array(MODEL_FRAMES * KEYS);
  const start = end - MODEL_WINDOW;
  for (const s of script) {
    const j = Math.round((s.at * MODEL_RATE - start) / MODEL_HOP);
    for (const [d, f] of [[0, 1], [-1, 0.8], [1, 0.8], [2, 0.5]] as const) {
      const k = j + d;
      if (k >= 0 && k < MODEL_FRAMES) out[k * KEYS + s.midi - A0] = Math.max(out[k * KEYS + s.midi - A0], s.value * f);
    }
  }
  return out;
}

/**
 * Listens to `seconds` of silence the way the input does, asking the model
 * at the given pace, and collects every strike once it has closed.
 */
function listen(script: Scripted[], seconds: number, pace: (call: number) => number = () => 0.1) {
  const hearing = new ChordHearing();
  const closed: Strike[] = [];
  const updates: Strike[] = [];
  let heard = 0;
  let call = 0;
  for (let t = 0; t < seconds; ) {
    const step = pace(call++);
    const samples = Math.round((t + step) * MODEL_RATE) - Math.round(t * MODEL_RATE);
    t += step;
    hearing.push(new Float32Array(samples), t);
    heard += samples;
    const next = hearing.nextWindow();
    if (!next) continue;
    for (const strike of hearing.feed(model(script, next.end), next.end)) {
      updates.push(strike);
      if (strike.closed) closed.push(strike);
    }
  }
  return { hearing, closed, updates, heard };
}

const keysOf = (s: Strike) => s.keys.map((k) => k.midi).sort((a, b) => a - b);

describe("asking the model", () => {
  it("hands out the window ending at the newest whole frame, silence before the start", () => {
    const hearing = new ChordHearing();
    const samples = new Float32Array(3000).map((_, i) => i + 1);
    hearing.push(samples, 3000 / MODEL_RATE);
    const next = hearing.nextWindow();
    expect(next?.end).toBe(2816); // 11 × 256
    expect(next?.window.length).toBe(MODEL_WINDOW);
    expect(next?.window[MODEL_WINDOW - 1]).toBe(2816);
    expect(next?.window[MODEL_WINDOW - 2816]).toBe(1);
    expect(next?.window[MODEL_WINDOW - 2817]).toBe(0);
  });

  it("has nothing to ask until a new frame has come in", () => {
    const hearing = new ChordHearing();
    hearing.push(new Float32Array(600), 600 / MODEL_RATE);
    expect(hearing.nextWindow()).not.toBeNull();
    hearing.push(new Float32Array(100), 700 / MODEL_RATE);
    expect(hearing.nextWindow()).toBeNull();
  });
});

describe("finding strikes", () => {
  it("finds a key once, where it peaks", () => {
    const { closed } = listen([{ at: 1, midi: 60, value: 0.9 }], 2);
    expect(closed).toHaveLength(1);
    expect(keysOf(closed[0])).toEqual([60]);
    expect(closed[0].keys[0].struck).toBeCloseTo(0.9, 5);
    expect(closed[0].at).toBeCloseTo(1, 1);
  });

  it("ignores what the model is not sure of", () => {
    const { closed } = listen([{ at: 1, midi: 60, value: 0.3 }], 2);
    expect(closed).toHaveLength(0);
  });

  it("makes onsets within 100 ms one strike, and a later one another", () => {
    const { closed } = listen(
      [
        { at: 1, midi: 48, value: 0.9 },
        { at: 1.05, midi: 64, value: 0.8 },
        { at: 1.4, midi: 62, value: 0.8 },
      ],
      2.5,
    );
    expect(closed.map(keysOf)).toEqual([[48, 64], [62]]);
  });

  it("judges every frame once when the calls come late or unevenly", () => {
    const script = [0.6, 0.9, 1.3, 1.7, 2.2, 2.6, 3.1].map((at, i) => ({ at, midi: 60 + i, value: 0.9 }));
    const uneven = [0.1, 0.3, 0.05, 0.6, 0.02, 0.25, 0.1, 0.9, 0.1];
    const { closed } = listen(script, 4.5, (call) => uneven[call % uneven.length]);
    expect(closed.map(keysOf)).toEqual(script.map((s) => [s.midi]));
  });

  it("reports a strike while it is still open, then once more when it closes", () => {
    // Asked every 50 ms, the strike is found well before a frame 100 ms past it is judged.
    const { updates } = listen([{ at: 1, midi: 60, value: 0.9 }], 2, () => 0.05);
    expect(updates.length).toBeGreaterThanOrEqual(2);
    expect(updates[0].closed).toBe(false);
    expect(updates.at(-1)?.closed).toBe(true);
    expect(new Set(updates.map((u) => u.id)).size).toBe(1);
  });

  it("passes nothing on in the first quarter second, the knock of starting to listen", () => {
    const { closed } = listen(
      [
        { at: 0.1, midi: 41, value: 0.95 },
        { at: 1, midi: 60, value: 0.9 },
      ],
      2,
    );
    expect(closed.map(keysOf)).toEqual([[60]]);
  });

  it("places a strike on the listening clock", () => {
    const hearing = new ChordHearing();
    // The first samples arrive 0.5 s after listening began.
    hearing.push(new Float32Array(MODEL_RATE), 1.5);
    expect(hearing.seconds(0)).toBeCloseTo(0.5, 3);
    expect(hearing.seconds(MODEL_RATE / 2)).toBeCloseTo(1, 3);
  });
});
