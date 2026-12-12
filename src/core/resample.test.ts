import { describe, expect, it } from "vitest";
import { Resampler } from "./resample";

const FROM = 48000;
const TO = 22050;

function sine(hz: number, seconds: number, rate = FROM, amplitude = 0.5): Float32Array {
  const out = new Float32Array(Math.round(seconds * rate));
  for (let i = 0; i < out.length; i++) out[i] = amplitude * Math.sin((2 * Math.PI * hz * i) / rate);
  return out;
}

function rms(samples: Float32Array, from = 0): number {
  let sum = 0;
  for (let i = from; i < samples.length; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / (samples.length - from));
}

function concat(parts: Float32Array[]): Float32Array {
  const out = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

describe("Resampler", () => {
  it("keeps a tone in the piano's range where it was, sample for sample", () => {
    const out = new Resampler(FROM, TO).push(sine(440, 0.5));
    // Output sample n stands for the moment n / TO, as the model expects.
    let worst = 0;
    for (let n = 200; n < out.length; n++) {
      worst = Math.max(worst, Math.abs(out[n] - 0.5 * Math.sin((2 * Math.PI * 440 * n) / TO)));
    }
    expect(worst).toBeLessThan(0.005);
  });

  it("keeps a high piano note too", () => {
    // C8, the top key, is 4186 Hz.
    const out = new Resampler(FROM, TO).push(sine(4186, 0.5));
    expect(rms(out, 200)).toBeCloseTo(0.5 / Math.SQRT2, 2);
  });

  it("drops what the new rate cannot hold instead of folding it down", () => {
    // 15 kHz would come back as 7 kHz if it were simply skipped over.
    const out = new Resampler(FROM, TO).push(sine(15000, 0.5));
    expect(rms(out, 200)).toBeLessThan(0.01);
  });

  it("gives the same samples however the input is cut into pieces", () => {
    const signal = sine(330, 0.3);
    const whole = new Resampler(FROM, TO).push(signal);

    const pieces = new Resampler(FROM, TO);
    const outs: Float32Array[] = [];
    let at = 0;
    for (const size of [7, 480, 4096, 1, 333]) {
      outs.push(pieces.push(signal.subarray(at, at + size)));
      at += size;
    }
    outs.push(pieces.push(signal.subarray(at)));

    expect(Array.from(concat(outs))).toEqual(Array.from(whole));
  });

  it("keeps the count: a second of input becomes a second of output, less the look-ahead", () => {
    const r = new Resampler(FROM, TO);
    const out = r.push(new Float32Array(FROM));
    // It waits for a few samples past each output moment: a millisecond or two, no more.
    expect(out.length).toBeGreaterThan(TO - 0.002 * TO);
    expect(out.length).toBeLessThanOrEqual(TO);
    expect(r.produced).toBe(out.length);
  });
});
