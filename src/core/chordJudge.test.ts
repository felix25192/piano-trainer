import { describe, expect, it } from "vitest";
import { ChordJudge, type Judgement } from "./chordJudge";
import type { Strike } from "./chordHearing";
import { NoteMatcher } from "./NoteMatcher";
import type { Hands, Score, ScoreStep } from "./score";

/** A step from [midi, staff] pairs; staff 1 is the right hand, 2 the left. */
function step(index: number, ...notes: Array<[number, 1 | 2]>): ScoreStep {
  return {
    index,
    measure: 1,
    notes: notes.map(([midi, staff]) => ({ midi, staff, duration: 0.25, heldOver: false })),
    onset: index * 0.25,
    bpm: 60,
    pedalUntil: null,
  };
}

function scoreOf(...steps: ScoreStep[]): Score {
  return { title: "test", steps };
}

let ids = 0;
/** A strike as the listening loop reports it: when, and how sure the model is of each key. */
function strike(at: number, keys: Array<[number, number]>, closed = true, id = ++ids): Strike {
  return { id, sample: Math.round(at * 22050), at, keys: keys.map(([midi, struck]) => ({ midi, struck })), closed };
}

/** The judge in front of a real matcher, as the input puts them together. */
function rig(score: Score, hands: Hands = "both") {
  const matcher = new NoteMatcher(score, { hands });
  const judge = new ChordJudge();
  const verdicts: Judgement[] = [];
  return {
    matcher,
    hear(s: Strike) {
      const j = judge.judge(s, matcher.here);
      verdicts.push(j);
      for (const midi of j.play) matcher.noteOn({ midi, time: s.at * 1000, confidence: 1 });
      if (j.wrong !== null) matcher.noteOn({ midi: j.wrong, time: s.at * 1000, confidence: 1 });
      return j;
    },
    verdicts,
  };
}

// C major over C3, then D4 over B2.
const cadence = scoreOf(step(0, [60, 1], [64, 1], [67, 1], [48, 2]), step(1, [62, 1], [47, 2]));

describe("accepting a step", () => {
  it("accepts every key it can check, extras and all", () => {
    const { matcher, hear } = rig(cadence);
    // The octave above C4, and the low knock of the action the model takes for an F.
    const j = hear(strike(1, [[48, 0.9], [60, 0.8], [64, 0.7], [67, 0.6], [72, 0.9], [41, 0.95]]));
    expect(j.wrong).toBeNull();
    expect(matcher.currentStep?.index).toBe(1);
  });

  it("puts a step together from two strikes, hands a little apart", () => {
    const { matcher, hear } = rig(cadence);
    hear(strike(1, [[60, 0.8], [64, 0.7], [67, 0.6]]));
    expect(matcher.currentStep?.index).toBe(0);
    hear(strike(1.15, [[48, 0.9]]));
    expect(matcher.currentStep?.index).toBe(1);
  });

  it("accepts as soon as everything is there, before the strike is over", () => {
    const { matcher, hear } = rig(cadence);
    hear(strike(1, [[48, 0.9], [60, 0.8], [64, 0.7], [67, 0.6]], false));
    expect(matcher.currentStep?.index).toBe(1);
  });

  it("lets one strike count for one step only", () => {
    // A repeated note: the second must be struck again.
    const { matcher, hear } = rig(scoreOf(step(0, [60, 1]), step(1, [60, 1]), step(2, [62, 1])));
    hear(strike(1, [[60, 0.9]], false, 100));
    expect(matcher.currentStep?.index).toBe(1);
    hear(strike(1, [[60, 0.9]], true, 100));
    expect(matcher.currentStep?.index).toBe(1);
    hear(strike(1.5, [[60, 0.8]]));
    expect(matcher.currentStep?.index).toBe(2);
  });

  it("waits for a key it did not hear, without calling anything wrong", () => {
    const { matcher, hear } = rig(cadence);
    const j = hear(strike(1, [[48, 0.9], [60, 0.8], [67, 0.6]]));
    expect(j.wrong).toBeNull();
    expect(matcher.currentStep?.index).toBe(0);
    expect(matcher.remaining).toContain(64);
    expect(matcher.hasError).toBe(false);
  });

  it("lets the other hand through while one hand is practised", () => {
    const { matcher, hear } = rig(cadence, "right");
    hear(strike(1, [[60, 0.8], [64, 0.7], [67, 0.6], [48, 0.9]]));
    expect(matcher.currentStep?.index).toBe(1);
  });
});

describe("the deep bass, which the iPad barely hears", () => {
  // B flat 1 alone in the left hand.
  const low = scoreOf(step(0, [34, 2]), step(1, [60, 1]));

  it("accepts a low key when the key an octave above it is heard, as the model reports it", () => {
    const { matcher, hear } = rig(low);
    hear(strike(1, [[46, 0.8]]));
    expect(matcher.currentStep?.index).toBe(1);
  });

  it("or a twelfth above it", () => {
    const { matcher, hear } = rig(low);
    hear(strike(1, [[53, 0.7]]));
    expect(matcher.currentStep?.index).toBe(1);
  });

  it("still refuses a low key a semitone off", () => {
    const { matcher, hear } = rig(low);
    hear(strike(1, [[47, 0.8]]));
    expect(matcher.currentStep?.index).toBe(0);
  });

  it("takes the upper note of an octave on trust, since the lower one sounds it too", () => {
    const { matcher, hear } = rig(scoreOf(step(0, [48, 2], [60, 2]), step(1, [62, 1])));
    const j = hear(strike(1, [[48, 0.9]]));
    expect(j.unchecked).toEqual([60]);
    expect(matcher.currentStep?.index).toBe(1);
  });

  // C2 under C3: C2 is below the limit and its octave above is written too.
  const octave = scoreOf(step(0, [36, 2], [48, 2]), step(1, [62, 1]));

  it("accepts a strike that sounds like the step where nothing can be checked, and says so", () => {
    const { matcher, hear } = rig(octave);
    const j = hear(strike(1, [[55, 0.7]]));
    expect(j.unchecked).toEqual([36, 48]);
    expect(matcher.currentStep?.index).toBe(1);
  });

  it("but not one that has nothing to do with it", () => {
    const { matcher, hear } = rig(octave);
    hear(strike(1, [[66, 0.9]]));
    expect(matcher.currentStep?.index).toBe(0);
  });
});

describe("calling a strike wrong", () => {
  it("does so when it closes with a confident key beside a missing one", () => {
    const { matcher, hear } = rig(cadence);
    // F4 instead of E4: the misreading the trainer is for.
    const j = hear(strike(1, [[48, 0.9], [60, 0.8], [65, 0.9], [67, 0.6]]));
    expect(j.wrong).toBe(65);
    expect(matcher.hasError).toBe(true);
    expect(matcher.currentStep?.index).toBe(0);
  });

  it("not while the strike is still open", () => {
    const { hear } = rig(cadence);
    expect(hear(strike(1, [[48, 0.9], [60, 0.8], [65, 0.9], [67, 0.6]], false)).wrong).toBeNull();
  });

  it("not when the model is only fairly sure", () => {
    const { hear } = rig(cadence);
    expect(hear(strike(1, [[48, 0.9], [60, 0.8], [65, 0.6], [67, 0.6]])).wrong).toBeNull();
  });

  it("not for a key far from anything missing: an overtone, the knock, a stray", () => {
    const { hear } = rig(cadence);
    expect(hear(strike(1, [[48, 0.9], [60, 0.8], [67, 0.6], [41, 0.95], [53, 0.9], [76, 0.9]])).wrong).toBeNull();
  });

  it("not for a key the step writes in the other hand", () => {
    // Right hand alone; the left hand's C3 written here is not a misreading.
    const { hear } = rig(scoreOf(step(0, [50, 1], [48, 2]), step(1, [62, 1])), "right");
    expect(hear(strike(1, [[48, 0.9]])).wrong).toBeNull();
  });

  it("not for a key still ringing from the step before", () => {
    // D4 then E4: a D4 heard again under the E4 is the pedal, not the player.
    const { matcher, hear } = rig(scoreOf(step(0, [62, 1]), step(1, [64, 1]), step(2, [65, 1])));
    hear(strike(1, [[62, 0.9]]));
    expect(hear(strike(1.4, [[62, 0.9]])).wrong).toBeNull();
    expect(matcher.hasError).toBe(false);
  });

  it("not for an overtone of what was just asked for", () => {
    // C3 then D4: the G4 above C3 (a twelfth) may still sound.
    const { hear } = rig(scoreOf(step(0, [48, 2]), step(1, [65, 1]), step(2, [62, 1])));
    hear(strike(1, [[48, 0.9]]));
    expect(hear(strike(1.4, [[67, 0.9]])).wrong).toBeNull();
  });
});
