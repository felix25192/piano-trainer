import type { Heard } from "../core/hearing";
import { keyLabel } from "../core/pitch";
import { REFUSALS, verdictOf, type ChordEntry } from "../core/sessionLog";

/**
 * A line of the strip: what the pitch detector heard and what was wanted
 * then, or a strike of both hands as the chord model heard it.
 */
export type ProtocolEntry = { kind: "heard"; heard: Heard; expected: number[] } | ChordEntry;

/**
 * The strike protocol: a strip under the score listing what the microphone
 * made of each strike, what was expected, and the numbers behind it.
 *
 * For finding out at the instrument why the highlight is stuck, not for
 * practising — it names the expected notes, which the app otherwise never does.
 */
export function Protocol({ entries, listening }: { entries: ProtocolEntry[]; listening: boolean }) {
  return (
    <ol className="protocol" aria-label="Anschlagsprotokoll">
      {entries.length === 0 && (
        <li className="muted">{listening ? "Noch kein Anschlag gehört." : "Mikrofon ist aus."}</li>
      )}
      {entries.map((entry) => (entry.kind === "chord" ? <ChordLine key={`c${entry.at}`} entry={entry} /> : <HeardLine key={entry.heard.struckAt} {...entry} />))}
    </ol>
  );
}

function HeardLine({ heard, expected }: { heard: Heard; expected: number[] }) {
  return (
    <li className={verdictOf(heard, expected)}>
      <span>{heard.struckAt.toFixed(2)} s</span>
      <span>{heard.midi === null ? REFUSALS[heard.refused ?? "no-pitch"] : keyLabel(heard.midi)}</span>
      <span>erwartet {expected.length ? expected.map(keyLabel).join(" ") : "–"}</span>
      <span>
        {heard.by === "loudness" ? "Pegel" : "Spektrum"} {heard.level.toFixed(3)} · {heard.flux.toFixed(1)}
      </span>
      <span>
        {heard.clarity === null ? "" : `Klarheit ${heard.clarity.toFixed(2)}`}
        {heard.cents === null ? "" : ` · ${heard.cents > 0 ? "+" : ""}${heard.cents} ct`}
      </span>
    </li>
  );
}

/**
 * A strike of both hands: the keys the model heard with how sure it was,
 * what the step asked for, and what was handed on. Red where a key was taken
 * for a misreading, grey where nothing of it counted.
 */
function ChordLine({ entry }: { entry: ChordEntry }) {
  const verdict = entry.wrong !== null ? "wrong" : entry.play.length > 0 ? "right" : "refused";
  const keys = (list: number[]) => list.map(keyLabel).join(" ");
  return (
    <li className={verdict}>
      <span>{entry.at.toFixed(2)} s</span>
      <span>{entry.keys.map((k) => `${keyLabel(k.midi)} ${k.struck.toFixed(2)}`).join(", ")}</span>
      <span>erwartet {entry.expected.length ? keys(entry.expected) : "–"}</span>
      <span>
        {entry.play.length ? `gespielt ${keys(entry.play)}` : "nichts davon"}
        {entry.wrong === null ? "" : ` · falsch ${keyLabel(entry.wrong)}`}
      </span>
      <span>{entry.unchecked.length ? `auf Vertrauen ${keys(entry.unchecked)}` : ""}</span>
    </li>
  );
}
