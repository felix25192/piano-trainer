import * as tf from "@tensorflow/tfjs-core";
import "@tensorflow/tfjs-backend-webgpu";
import "@tensorflow/tfjs-backend-webgl";
import "@tensorflow/tfjs-backend-cpu";
import { loadGraphModel, type GraphModel } from "@tensorflow/tfjs-converter";
import { MODEL_HOP, MODEL_RATE, MODEL_WINDOW } from "../core/chordHearing";

/**
 * Spotify's Basic Pitch (Apache 2.0), run with TensorFlow.js: two seconds of
 * sound in, for every frame and key how sure the model is that the key was
 * struck there. The model's files are in `public/models/basic-pitch/`, with
 * their licence.
 *
 * The only file in `src` that knows TensorFlow.js, and only ever loaded
 * through a dynamic import, so the app carries none of it until the
 * microphone is asked to hear both hands.
 *
 * Two things learnt the hard way, both in docs/PLAN.md:
 * - One window per call. The model takes a batch, but with more than one the
 *   numbers come back wrong without any error.
 * - On the iPad only WebGPU computes what the processor computes. WebGL and
 *   WebAssembly answer, fast and confidently, with numbers off by up to 0.56
 *   — a model that hears the wrong keys and looks as if it works. So every
 *   way of computing is first asked about a fixed sound, and compared with
 *   what the processor said about it; one that differs is not used.
 */

export interface ChordModel {
  /** How it computes: "webgpu" or "webgl". */
  readonly backend: string;
  /**
   * For one window of `MODEL_WINDOW` samples at `MODEL_RATE`: frame by
   * frame, for each key from A0, how sure the model is that it was struck.
   */
  struck(window: Float32Array): Promise<Float32Array>;
}

/** The ways of computing tried, best first. */
const BACKENDS = ["webgpu", "webgl"];

/** How far the check may come out from the processor's answer. */
const TOLERANCE = 0.02;

/*
 * The fixed sound: C3 under E4 and G4, struck a quarter second before the
 * window ends, as the app asks about a strike. Computed rather than decoded,
 * so every device gets it bit for bit. The same sound as model-test.html.
 */
const CHECK_KEYS = [48, 64, 67];
const CHECK_AT = MODEL_WINDOW / MODEL_RATE - 0.25;

export function checkSignal(): Float32Array {
  const x = new Float32Array(MODEL_WINDOW);
  let seed = 1;
  for (let i = 0; i < MODEL_WINDOW; i++) {
    seed = (seed * 16807) % 2147483647;
    x[i] = ((seed / 2147483647) * 2 - 1) * 0.0008;
  }
  for (const midi of CHECK_KEYS) {
    const f0 = 440 * Math.pow(2, (midi - 69) / 12);
    for (let i = Math.floor(CHECK_AT * MODEL_RATE); i < MODEL_WINDOW; i++) {
      const t = i / MODEL_RATE - CHECK_AT;
      const env = Math.exp(-3 * t) * Math.min(1, t / 0.003);
      let v = 0;
      for (let h = 1; h <= 8; h++) v += Math.sin(2 * Math.PI * f0 * h * t) / h;
      x[i] += 0.12 * env * v;
    }
  }
  return x;
}

/**
 * What the answer to the fixed sound comes down to: how sure the model is of
 * each struck key, of the surest other key, and its mean over everything.
 */
export function fingerprint(struck: Float32Array): number[] {
  const k = Math.round((CHECK_AT * MODEL_RATE) / MODEL_HOP);
  const peak = (key: number) => {
    let best = 0;
    for (let j = k - 2; j <= k + 2; j++) best = Math.max(best, struck[j * 88 + key - 21]);
    return best;
  };
  let others = 0;
  for (let key = 21; key < 109; key++) if (!CHECK_KEYS.includes(key)) others = Math.max(others, peak(key));
  let sum = 0;
  for (const v of struck) sum += v;
  return [...CHECK_KEYS.map(peak), others, sum / struck.length];
}

/**
 * The processor's answer, worked out once with the "cpu" backend; see
 * `fingerprint`. WebGPU and WebGL in Chrome on a laptop gave the same five
 * numbers to the last place shown.
 */
export const REFERENCE = [0.95961, 0.96336, 0.9641, 0.81518, 0.10634];

async function infer(model: GraphModel, window: Float32Array): Promise<Float32Array> {
  const input = tf.tensor3d(window, [1, MODEL_WINDOW, 1]);
  const onsets = model.execute(input, "Identity_2") as tf.Tensor;
  const data = (await onsets.data()) as Float32Array;
  tf.dispose([input, onsets]);
  return data;
}

/**
 * Loads the model and finds a way of computing it that gives the right
 * answers. Rejects, in German, when there is none.
 *
 * @param url where `model.json` is served
 * @param backends the ways to try; the benches pass "cpu" to work out `REFERENCE`
 * @param check false only for working out `REFERENCE`
 */
export async function loadBasicPitch(url: string, backends = BACKENDS, check = true): Promise<ChordModel> {
  const tried: string[] = [];
  for (const backend of backends) {
    // The weights live where the model is loaded, so each way of computing loads its own.
    const ok = await tf.setBackend(backend).catch(() => false);
    if (!ok) {
      tried.push(`${backend}: fehlt`);
      continue;
    }
    await tf.ready();
    const model = await loadGraphModel(url);
    const answer = fingerprint(await infer(model, checkSignal()));
    const off = Math.max(...answer.map((v, i) => Math.abs(v - (REFERENCE[i] ?? Number.NaN))));
    if (!check || off <= TOLERANCE) return { backend, struck: (window) => infer(model, window) };
    tried.push(`${backend}: weicht um ${Number.isNaN(off) ? "?" : off.toFixed(2)} ab`);
    model.dispose();
  }
  throw new Error(
    `Dieses Gerät rechnet das Modell für beide Hände nicht richtig (${tried.join(", ")}). ` +
      "Eine Hand geht weiterhin: oben „rechte Hand“ oder „linke Hand“ wählen.",
  );
}
