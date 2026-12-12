/**
 * Changes a signal's sample rate, piece by piece as it arrives.
 *
 * The microphone delivers 48 000 samples a second on the iPad, and the model
 * that hears both hands was trained on 22 050. Simply picking the nearest
 * sample would fold everything between 11 and 24 kHz back down into the
 * range the model listens to, as tones that were never played. So each
 * output sample is worked out from the input around it through a low-pass
 * filter — a windowed sinc, cut at 9 kHz, which keeps the top key of the
 * piano (4186 Hz) untouched and lets nothing above the new limit through.
 *
 * Output sample n stands for the moment n / `to` exactly: the filter is
 * symmetric, so nothing is delayed. The price is that sample n can only be
 * made once the input a millisecond past it has arrived.
 */

/** Input samples used on each side of an output moment: one millisecond at 48 kHz. */
const HALF = 48;

/** Where the filter cuts, as a share of the output rate: 9 kHz at 22 050. */
const CUTOFF = 0.41;

export class Resampler {
  readonly from: number;
  readonly to: number;
  /** Input not yet used up; `input[0]` is input sample number `start`. */
  private input = new Float32Array(0);
  private start = 0;
  /** The next output sample to make. */
  private next = 0;
  /** The output moments repeat their position between input samples every `phases` samples. */
  private readonly phases: number;
  private readonly kernels = new Map<number, Float32Array>();

  constructor(from: number, to: number) {
    this.from = from;
    this.to = to;
    this.phases = to / gcd(from, to);
  }

  /** How many output samples have been made so far. */
  get produced(): number {
    return this.next;
  }

  /** Takes the next input samples; returns every output sample they make possible. */
  push(chunk: Float32Array): Float32Array {
    const joined = new Float32Array(this.input.length + chunk.length);
    joined.set(this.input);
    joined.set(chunk, this.input.length);
    this.input = joined;
    const received = this.start + this.input.length;

    const out: number[] = [];
    for (;;) {
      // Integer arithmetic, so the position never drifts over a long session.
      const base = Math.floor((this.next * this.from) / this.to);
      if (base + HALF >= received) break;
      const kernel = this.kernel(this.next % this.phases);
      let sum = 0;
      for (let j = 0; j < 2 * HALF; j++) {
        const at = base - HALF + 1 + j;
        if (at >= 0) sum += kernel[j] * this.input[at - this.start];
      }
      out.push(sum);
      this.next++;
    }

    // What the next output sample no longer reaches can go.
    const keepFrom = Math.floor((this.next * this.from) / this.to) - HALF + 1;
    if (keepFrom > this.start) {
      this.input = this.input.slice(keepFrom - this.start);
      this.start = keepFrom;
    }
    return Float32Array.from(out);
  }

  /** The filter taps for output samples whose moment lies `phase` steps into the cycle. */
  private kernel(phase: number): Float32Array {
    const known = this.kernels.get(phase);
    if (known) return known;

    // How far past its input sample the output moment lies, as a fraction of one.
    const frac = ((phase * this.from) % this.to) / this.to;
    const cut = (CUTOFF * this.to) / this.from; // cycles per input sample
    const taps = new Float32Array(2 * HALF);
    let sum = 0;
    for (let j = 0; j < 2 * HALF; j++) {
      const d = frac + HALF - 1 - j; // distance from the output moment, in input samples
      const u = 2 * cut * d;
      const sinc = u === 0 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u);
      const blackman = 0.42 + 0.5 * Math.cos((Math.PI * d) / HALF) + 0.08 * Math.cos((2 * Math.PI * d) / HALF);
      taps[j] = sinc * blackman;
      sum += taps[j];
    }
    // A constant signal comes out as the same constant.
    for (let j = 0; j < taps.length; j++) taps[j] /= sum;
    this.kernels.set(phase, taps);
    return taps;
  }
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
