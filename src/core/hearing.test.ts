import { describe, expect, it } from "vitest";
import { Hearing, MIC_GAIN, WINDOW, type Heard } from "./hearing";
import { midiToFrequency } from "./pitch";

const RATE = 44100;
const FRAME = 0.01;

interface Strike {
  midi: number;
  at: number;
  /** When the damper falls; the note then dies within 30 ms. Rings on without. */
  until?: number;
  /** Detune in cents, for readings that fall between two keys. */
  cents?: number;
}

/**
 * A rough struck string: six harmonics, a 5 ms attack, a slow decay. Nothing
 * like the recordings `onset-lab.html` uses, but enough to pin down what the
 * loop does with a note — and deterministic, so a failure can be repeated.
 */
function play(strikes: Strike[], seconds: number): Float32Array {
  const out = new Float32Array(Math.ceil(seconds * RATE));
  const weights = [1, 0.6, 0.4, 0.25, 0.15, 0.1];

  for (const s of strikes) {
    const hz = midiToFrequency(s.midi) * Math.pow(2, (s.cents ?? 0) / 1200);
    const from = Math.floor(s.at * RATE);
    for (let i = from; i < out.length; i++) {
      const t = (i - from) / RATE;
      let envelope = Math.min(1, t / 0.005) * Math.exp(-t / 0.8);
      if (s.until !== undefined && i / RATE > s.until) {
        const fade = (i / RATE - s.until) / 0.03;
        if (fade >= 1) break;
        envelope *= 1 - fade;
      }
      let value = 0;
      for (let n = 0; n < weights.length; n++) value += weights[n] * Math.sin(2 * Math.PI * hz * (n + 1) * t);
      out[i] += 0.1 * envelope * value;
    }
  }
  return out;
}

/**
 * What an analyser hands over every 10 ms — the newest WINDOW samples — through
 * the loop. `clock` is where the caller's seconds stand when the signal begins.
 *
 * Notes are struck from 0.3 s on. The loop is deaf for its first quarter
 * second — see "the first moments of listening" — and three tests that struck
 * at 0.1 and 0.2 s were moved here when that came in, not changed otherwise.
 */
function listen(signal: Float32Array, hearing = new Hearing(RATE), clock = 0): Heard[] {
  const window = new Float32Array(WINDOW);
  const heard: Heard[] = [];
  for (let t = 0.0037; t < signal.length / RATE; t += FRAME) {
    const end = Math.floor(t * RATE);
    for (let i = 0; i < WINDOW; i++) {
      const j = end - WINDOW + i;
      window[i] = j >= 0 && j < signal.length ? signal[j] : 0;
    }
    const h = hearing.feed(window, clock + t);
    if (h) heard.push(h);
  }
  return heard;
}

const named = (heard: Heard[]) => heard.map((h) => h.midi);

describe("a note out of silence", () => {
  it("is heard once, as the key that was struck", () => {
    const heard = listen(play([{ midi: 69, at: 0.3 }], 1.5));
    expect(named(heard)).toEqual([69]);
  });

  /*
   * The mistake this module exists to prevent. At the frame where the strike
   * is noticed, the window still holds 90 ms of what came before and a few
   * milliseconds of the note — asked then, the pitch detector named 3 of 30
   * recordings. The question has to wait until the note has the window.
   */
  it("is named only once the window holds the note, not at the strike", () => {
    const [h] = listen(play([{ midi: 69, at: 0.3 }], 1.5));
    expect(h.answeredAt - h.struckAt).toBeGreaterThanOrEqual(0.1);
    expect(h.struckAt).toBeGreaterThanOrEqual(0.3);
    expect(h.struckAt).toBeLessThan(0.32);
  });

  it("dies away as one strike, not as several", () => {
    const heard = listen(play([{ midi: 57, at: 0.3 }], 3));
    expect(heard).toHaveLength(1);
  });

  it("is not imagined in silence", () => {
    expect(listen(new Float32Array(RATE))).toEqual([]);
  });

  /*
   * Two periods of C1 are 1349 samples, more than the newest 2048 can compare
   * against themselves — YIN needs twice the period inside the window. The
   * whole window is asked instead.
   */
  it("reaches the lowest keys through the whole window", () => {
    expect(named(listen(play([{ midi: 24, at: 0.3 }], 1.5)))).toEqual([24]);
  });

  it("is refused when it lands between two keys", () => {
    const [h] = listen(play([{ midi: 69, cents: 45, at: 0.3 }], 1.5));
    expect(h.midi).toBeNull();
    expect(h.refused).toBe("between-keys");
  });
});

describe("one note after another", () => {
  /*
   * The case that needed the spectrum. The old note still rings, the new one
   * is no louder, so the level barely moves — but partials appear that were
   * not there, and those are what the strike is noticed by.
   */
  it("hears the second note of a legato pair, not the first again", () => {
    const heard = listen(
      play([{ midi: 60, at: 0.3, until: 0.63 }, { midi: 64, at: 0.6 }], 1.8),
    );
    expect(named(heard)).toEqual([60, 64]);
    expect(heard[1].by).toBe("spectrum");
  });

  it("hears a scale in finger legato, down as well as up", () => {
    const up = [60, 62, 64, 65, 67, 69, 71, 72];
    for (const run of [up, [...up].reverse()]) {
      const strikes = run.map((midi, i) => ({ midi, at: 0.3 + i * 0.25, until: 0.3 + (i + 1) * 0.25 + 0.03 }));
      expect(named(listen(play(strikes, 3)))).toEqual(run);
    }
  });

  it("hears the same key struck again", () => {
    const heard = listen(play([{ midi: 67, at: 0.3, until: 0.56 }, { midi: 67, at: 0.6 }], 1.8));
    expect(named(heard)).toEqual([67, 67]);
  });

  /*
   * Faster than the question's delay: the next strike arrives before the last
   * one was named. The window then still holds mostly the earlier note, so it
   * is named there and then, rather than waiting until the next one fills it.
   */
  it("names a note early when the next strike comes first", () => {
    const heard = listen(
      play([{ midi: 72, at: 0.3, until: 0.4 }, { midi: 76, at: 0.37 }], 1.5),
    );
    expect(named(heard)).toEqual([72, 76]);
    expect(heard[0].answeredAt).toBeLessThan(heard[0].struckAt + 0.1);
  });
});

describe("a microphone far from the strings", () => {
  /*
   * The first recording from a real piano, 11.12.2026: an iPad on the music
   * stand, the room at 0.00004, the loudest moment of a whole scale at 0.003.
   * That is below the onset floor everywhere, and not one strike of fifteen
   * was noticed. These notes are scaled down to the same level.
   */
  const AT_THE_STAND = 1 / 40;
  const scaled = (signal: Float32Array, factor: number) => signal.map((x) => x * factor);
  const withGain = () => new Hearing(RATE, { gain: MIC_GAIN });

  /** The room's own hiss at the level measured there, the same every run. */
  function roomNoise(seconds: number): Float32Array {
    const out = new Float32Array(Math.ceil(seconds * RATE));
    const peak = 0.00004 * Math.sqrt(3); // uniform noise of that root mean square
    let seed = 12345;
    for (let i = 0; i < out.length; i++) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      out[i] = (seed / 1073741824 - 1) * peak;
    }
    return out;
  }

  it("goes unheard without the microphone's gain", () => {
    expect(listen(scaled(play([{ midi: 60, at: 0.3 }], 1.5), AT_THE_STAND))).toEqual([]);
  });

  it("is heard with it, as the key that was struck", () => {
    const quiet = scaled(play([{ midi: 60, at: 0.3 }], 1.5), AT_THE_STAND);
    expect(named(listen(quiet, withGain()))).toEqual([60]);
  });

  it("hears a scale in finger legato at that level", () => {
    const up = [48, 50, 52, 53, 55, 57, 59, 60];
    const strikes = up.map((midi, i) => ({ midi, at: 0.3 + i * 0.25, until: 0.3 + (i + 1) * 0.25 + 0.03 }));
    expect(named(listen(scaled(play(strikes, 3), AT_THE_STAND), withGain()))).toEqual(up);
  });

  it("imagines nothing in the room's own hiss", () => {
    expect(listen(roomNoise(3), withGain())).toEqual([]);
  });

  /*
   * The other side of a fixed gain: an instrument right at the microphone now
   * arrives many times louder than anything the loop was tuned on.
   */
  it("still hears a note struck right at the microphone as one strike", () => {
    const loud = play([{ midi: 57, at: 0.3 }], 3);
    expect(named(listen(loud, withGain()))).toEqual([57]);
  });

  /*
   * Raised this far, the last note's ending — 30 ms from full sound to
   * nothing, sharper than a felt damper — splatters across the spectrum and
   * counts as one more strike. It has no pitch, is refused, and reaches
   * nothing. It first appears raised by 16, which for these notes is twenty
   * times louder than the scale at the stand was.
   */
  it("still names a loud scale in finger legato, every note once and nothing else", () => {
    const up = [60, 62, 64, 65, 67, 69, 71, 72];
    for (const run of [up, [...up].reverse()]) {
      const strikes = run.map((midi, i) => ({ midi, at: 0.3 + i * 0.25, until: 0.3 + (i + 1) * 0.25 + 0.03 }));
      const heard = listen(play(strikes, 3), withGain());
      expect(named(heard.filter((h) => h.midi !== null))).toEqual(run);
      expect(heard.filter((h) => h.midi === null).every((h) => h.struckAt > 2.3)).toBe(true);
    }
  });

  /* The recording of a session is taken from the very same window. */
  it("leaves the samples it was handed as they were", () => {
    const window = play([{ midi: 69, at: 0 }], WINDOW / RATE).slice(0, WINDOW);
    const before = window.slice();
    withGain().feed(window, 0.1);
    expect(window).toEqual(before);
  });
});

describe("the first moments of listening", () => {
  /*
   * On 11.12.2026 every listening session on the iPad began with a short low
   * knock, 0.10 to 0.21 s after the first look — the finger on the button, or
   * the microphone coming up. In two of five takes it counted as a strike; in
   * one it was named F sharp 1 and marked wrong before a key was touched.
   * This is that knock: low, and gone after 30 ms.
   */
  const knock = { midi: 30, at: 0.12, until: 0.15 };

  it("does not count the knock that comes with starting", () => {
    expect(listen(play([knock], 1.5))).toEqual([]);
  });

  it("hears the first note once the moment has passed", () => {
    expect(named(listen(play([knock, { midi: 69, at: 0.35 }], 1.5)))).toEqual([69]);
  });

  it("counts the moment from its own first look, not from the caller's zero", () => {
    expect(listen(play([knock], 1.5), new Hearing(RATE), 1000)).toEqual([]);
  });

  it("is deaf again for a moment after starting over", () => {
    const hearing = new Hearing(RATE);
    listen(new Float32Array(RATE), hearing);
    hearing.reset();
    expect(listen(play([knock], 1.5), hearing, 5)).toEqual([]);
  });
});

describe("starting over", () => {
  it("forgets a question still waiting", () => {
    const hearing = new Hearing(RATE);
    const signal = play([{ midi: 69, at: 0.3 }], 0.36);
    expect(listen(signal, hearing)).toEqual([]);

    hearing.reset();
    expect(listen(new Float32Array(RATE / 2), hearing)).toEqual([]);
  });
});
