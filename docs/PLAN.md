# Projektplan

Stand: 04.12.2026

> **Wie diese Datei zu lesen ist:** Unten stehen die Abschnitte in der
> Reihenfolge ihrer Entstehung, jeder datiert. Zum Einsteigen reicht dieser
> Kopf und `CLAUDE.md`; der Rest ist Begruendung und wird interessant,
> sobald etwas seltsam aussieht.

## Wo wir stehen

**Fertig und im Einsatz.** Die App oeffnet auf einer Startseite, die den
Modus waehlen laesst und das zuletzt geoeffnete Stueck zum Weitermachen
anbietet. Noten laufen als eine horizontale Zeile durch, beide Schluessel,
richtige Vorzeichen, Groesse passt sich der Bildschirmhoehe selbst an.
Antippen setzt die Spielposition. Stueck und Takt sind aus der Kopfzeile
waehlbar. Eigene MusicXML-Dateien lassen sich laden und bleiben erhalten.
Sieben gestufte Stuecke sind dabei. Der Generator erzeugt Tonleitern,
Arpeggien und Fuenf-Finger-Uebungen in vierundzwanzig Tonarten, ein bis vier
Oktaven, parallel oder in Gegenbewegung.

Eine Stelle laesst sich ab der Markierung vorspielen, im Tempo der Noten, mit
Aufnahmen eines echten Fluegels und dem Pedal, das in den Noten steht.

**Und das Mikrofon spielt die App.** Ein Ton ins Zimmer gespielt schiebt die
Noten weiter - einstimmig, also Tonleitern, Arpeggien und jede einzelne
Linie. Spike A ist in Safari auf dem iPad bestanden, gemessen und nicht
vermutet.

Veroeffentlicht unter <https://felix25192.github.io/piano-trainer/>, bei jedem
Push auf `main` automatisch aktualisiert. 354 Tests.

**Seit dem 10.11. spielt auch ein MIDI-Keyboard die App**, beide Haende
zugleich, am Rechner in Chrome und Edge. Am echten Kawai ist das noch nicht
ausprobiert, das ist Teil E der Testrunde.

**Seit dem 11.11. laesst sich eine Spanne von Takten wiederholen**, im
Takt-Panel gewaehlt. Von den Schritten nach dem Abschnitt vom 10.11. sind
damit 2 bis 4 erledigt.

**Seit dem 11.11. gibt es den Tempo-Modus**: Die Markierung laeuft im Tempo
weiter, und wo es nicht stimmte, bleibt ein Zeichen stehen. Offen sind damit
nur noch die Testrunde und die zwei Haende ueber das Mikrofon. Fuer die
Testrunde schneidet die App seit dem 11.11. mit, was sie hoert.

**Als Naechstes.** Der Mikrofonknopf ist gebaut, aber am Instrument noch nie
ausprobiert - das ist der offene Faden. Am 24.09. hat sich gezeigt, dass er in
der ausgelieferten Form fast nichts gehoert haette; die Schleife ist neu
gebaut und am Pruefstand `onset-lab.html` gemessen, siehe den Abschnitt von
dem Tag. Fuer den Test am Instrument gibt es das Anschlagsprotokoll in den
Einstellungen: es sagt bei jedem Anschlag, was gehoert wurde, und macht aus
"geht nicht" eine Zahl.

Seit dem 24.09. lassen sich die Haende getrennt ueben - mit dem Mikrofon der
einzige Weg, denn beide Haende zusammen sind ein Akkord -, und gebundene Toene
werden nur noch einmal verlangt. Ein Service Worker haelt die App nach einem
Deploy am Leben und die Aufnahmen offline. Als Naechstes, nach dem Test am
Instrument: Akkorde ueber das Mikrofon (Stufe 2, Wochen).

**Am 22.10. wieder aufgenommen, und zuerst geht es ans Instrument**: eine
Testrunde mit dem iPad am Kawai und am akustischen Klavier, die Checkliste
steht in `docs/TESTRUNDE.md`. Gelaufen ist sie noch nicht (Stand 04.12.).
Seit dem 04.12. steht oben in der Checkliste eine Kurzfassung: zwanzig
Minuten an einem Klavier, siehe den Abschnitt von dem Tag.
Das Apple-Konto entfaellt vorerst, begruendet im Abschnitt vom 22.10.

**Am 10.11. festgelegt, was "fertig" heisst**: beide Haende ueber das
Mikrofon, dazu die Takt-Schleife und der Tempo-Modus. Die Reihenfolge, und
woran gemessen wird, ob zwei Haende gehen, stehen im Abschnitt vom 10.11.

**Nativ geht doch, ohne Mac** - am 24.09. im Vorversuch gezeigt, auf dem
Branch `ios-spike`: GitHub Actions baut die iOS-Huelle auf seinen
macOS-Rechnern, mit einer eigenen MIDI-Bruecke. Fehlt noch das Signieren, und
dafuer ein Apple-Developer-Konto (99 USD im Jahr), am 22.10. vorerst
verworfen. Das Mikrofon bleibt fuer
das akustische Klavier der einzige Weg.

**Noch nie getestet:** die App am echten Instrument. Bis das passiert ist,
sind alle Aussagen ueber das Spielgefuehl Vermutungen.

## Ziel

Eine App zum Notenlesen-Lernen am Klavier. Noten laufen horizontal durch,
zwei bis drei Takte gleichzeitig sichtbar, Violin- und Bassschlüssel. Die
Anzeige schaltet weiter, sobald der richtige Ton gespielt wurde, und bleibt
bei einem falschen Ton stehen.

Kein Belohnungssystem, keine Streaks, kein Konto. Nur Notenlesen.

## Hardware

- **Kawai ES520** — USB to Host (USB-MIDI, klassenkonform, kein Treiber
  nötig), zusätzlich Bluetooth MIDI. Keine USB-Audioschnittstelle, über USB
  kommen nur Notendaten.
- Zweitinstrument: akustisches Klavier → hierfür ist das Mikrofon der einzige
  Weg.
- Zielgerät zum Üben: iPad / iPhone.
- Entwicklungsrechner: Windows 11, keine Admin-Rechte.

## Recherchierte Randbedingungen

Diese Punkte wurden geprüft, nicht angenommen:

1. **Safari unterstützt kein Web MIDI.** Weder auf iOS noch auf macOS, in
   keiner Version bis einschließlich 27. Chrome, Edge und Firefox können es.
   → In der Web-App ist MIDI nur am Desktop verfügbar. Auf dem iPad bleibt
   das Mikrofon — oder später eine native App mit CoreMIDI-Brücke.

2. **Mikrofonzugriff in Homescreen-Web-Apps auf iOS ist unzuverlässig.**
   WebKit-Fehler 185448, seit Jahren offen, Berichte je nach iOS-Version
   unterschiedlich. → Muss früh getestet werden. Notfalls läuft die App im
   normalen Safari-Tab.

3. **MusicXML ist das richtige Eingabeformat.** Es trennt Tonhöhe von
   Notation und enthält Vorzeichen, enharmonische Schreibung, Stimmen und
   Balkung. MIDI kennt nur Tastennummern — daraus korrekten Notensatz zu
   erzeugen wäre Raten. Gescannte PDFs bräuchten Notenerkennung (OMR), ein
   eigenes Forschungsfeld mit unzuverlässigem Ergebnis.

4. **Quellen für gemeinfreie MusicXML-Dateien:** OpenScore (CC0, Partnerschaft
   von MuseScore und IMSLP), Mutopia, github.com/musetrainer/library.
   Konkrete Beschaffung der Mondschein-Sonate steht noch aus.

## Zentrale Entscheidungen

### Web-Technologie, nicht nativ

Die einzigen ausgereiften Notensatz-Bibliotheken leben im Web-Ökosystem
(VexFlow, OpenSheetMusicDisplay, abcjs). Ein natives React-Native-Projekt
bräuchte für die Noten trotzdem eine WebView und hätte damit die Komplexität
von beidem. Capacitor verpackt später denselben Code nach iOS und Android.

### Engine ohne Framework

Notenmodell, Eingabeverarbeitung und Abgleichlogik sind reines TypeScript,
ohne React und ohne DOM. Die Oberfläche hört nur zu.

Gründe: testbar ohne Browser; eine Audioschleife mit 50 Hz reißt nicht die
Oberfläche in Stücke; beide Eingabewege stecken hinter derselben Schnittstelle.

```ts
interface NoteInputSource {
  start(): Promise<void>;
  onNoteOn(cb: (n: { midi: number; time: number }) => void): void;
}
```

### Verifikation statt Transkription

Das Mikrofon-Modul fragt nie "welche Töne werden gerade gespielt?" — das wäre
polyphone Transkription, ein ungelöstes Problem. Es fragt "sind die erwarteten
Töne da, und klingt nichts Fremdes dazwischen?". Das ist Spektralanalyse mit
harmonischen Vorlagen und Schwellenwerten.

### MIDI als Entwicklungslabor

Am Desktop liefert Web MIDI exakte Tastenanschläge. Damit wird die App
vollständig gebaut, bevor Signalverarbeitung überhaupt beginnt. Danach dient
MIDI als Referenzquelle: dieselbe Passage über MIDI und Mikrofon gleichzeitig
aufnehmen und die Erkennungsergebnisse vergleichen.

## Modulstruktur

```
score/      MusicXML laden, Notenmodell, "was wird als nächstes erwartet"
render/     OSMD-Wrapper, horizontales Scrollen, Cursor
input/      NoteInputSource-Schnittstelle
            ├─ MidiInput   (Desktop, exakt)
            └─ MicInput    (iPad, Spektralanalyse)
match/      Abgleich erwartet vs. gespielt, Fortschritt, Fehlerzustand
practice/   Session-Steuerung, Tonleiter-Generator
ui/         React-Komponenten
```

## Phasen

### Phase 0 — Risiken abklopfen
Bevor irgendetwas gebaut wird:
- **Spike A:** Mikrofonzugriff auf dem iPad testen, im Safari-Tab *und* als
  Homescreen-App. Klärt Randbedingung 2.
- **Spike B:** OSMD mit echter MusicXML-Datei, ein System, horizontal
  scrollbar. Klärt das größte Rendering-Risiko.
- Mondschein-Sonate als MusicXML beschaffen.

### Phase 1 — Noten auf dem Schirm
MusicXML laden, korrekt gesetzt mit beiden Schlüsseln und richtigen
Vorzeichen. Zwei bis drei Takte sichtbar. Cursor per Leertaste weiter.

Bereits hier nutzbar: mitlesen im eigenen Tempo. Kein Instrument nötig.

### Phase 2 — MIDI-Eingabe
`NoteInputSource` und `MidiInput`. Abgleichlogik: ein Akkord gilt als richtig,
wenn alle erwarteten Töne vorhanden sind. Richtig → weiter, falsch → stehen
bleiben und Stelle markieren.

Danach ist die App funktional vollständig — am Desktop, mit Kabel.

### Phase 3 — Mikrofon
AudioWorklet mit Ringpuffer. Erst einstimmig (YIN oder MPM), damit laufen
Tonleitern. Dann Akkordprüfung über FFT und harmonische Vorlagen der
erwarteten Töne. Kalibrierung für Grundrauschen und Empfindlichkeit.
Gegner: Pedal, Nachklang, Obertöne, Resonanz.

Aufwand in Wochen, nicht Tagen.

### Phase 4 — Übungen und Komfort
Tonleitern und Fingerübungen programmatisch erzeugen statt als Dateien
ablegen: eine Funktion, die aus Tonart, Umfang und Muster ein Notenmodell
baut. Bibliothek mehrerer Stücke, Abschnitte üben (Takt X bis Y).

### Phase 5 — Native App
Capacitor nach iOS und Android. Dort steht auch Bluetooth MIDI offen —
iPad auf dem Notenpult, ES520 kabellos, exakte Erkennung ohne Mikrofon.

## Offene Fragen

- Wie verhält sich das horizontale Endlos-Scrollen mit OSMD? (Spike B)
- Wird der Rhythmus bewertet oder nur die Tonfolge? Aktuell: nur Tonfolge,
  die Anzeige folgt dem Spieler, nicht einem Metronom.
- Wie wird mit Verzierungen, Trillern und Pedalangaben umgegangen?

---

## Spike-Ergebnisse (21.09.2026)

### Spike B — Notenrendering: bestanden

OSMD 2.1.3 mit `EngravingRules.RenderSingleHorizontalStaffline = true`
setzt eine komplette Partitur als eine durchgehende horizontale Zeile.
Damit ist das größte Risiko des Projekts vom Tisch.

Geprüft an Beethoven Op. 27 Nr. 2, 1. Satz:

| Prüfpunkt | Ergebnis |
|---|---|
| Violin- und Bassschlüssel übereinander, mit Klammer | korrekt |
| Vier Kreuze in beiden Systemen | korrekt |
| Triolen mit Zahl und Balkung | korrekt |
| Taktsymbol alla breve (¢) | korrekt |
| Dynamik und Beethovens Spielanweisung | vorhanden |
| Cursor schaltet Note für Note weiter | funktioniert |
| Erwartete Töne als MIDI-Nummern auslesbar | funktioniert |
| Seitliches Mitlaufen beim Weiterschalten | funktioniert |

Stichprobe der Tonhöhen gegen die Partitur:
- Takt 1: gis (56), cis (37), cis (49) — Auftakt-Triole und Bassoktave
- Takt 3: gis (56), h (35), h (47) — Bass wechselt auf H

Der Zugriff läuft über `osmd.cursor.NotesUnderCursor()`. Die
MIDI-Nummer ergibt sich aus `Pitch.getHalfTone() + 12`. Das ist die
Schnittstelle, an der später die Abgleichlogik andockt.

### Korrektur zur Taktart

Frühere Notiz war unvollständig: Die Datei enthält `<time symbol="cut">`,
das Taktsymbol wird also richtig als ¢ dargestellt. Lediglich die
darunterliegende Zählzeit steht auf 4/4 statt 2/2 — eine Eigenheit von
MuseScore 2. Für Notenlesen ohne Rhythmusbewertung ohne Bedeutung;
relevant erst bei Metronom oder Timing-Auswertung.

### Offen aus Phase 0

- **Spike A** (Mikrofonzugriff auf dem iPad) steht noch aus, braucht das Gerät.
- Darstellungsgröße: aktuell sind deutlich mehr als 2–3 Takte im Bild.
  OSMD bietet `osmd.zoom` — gehört in Phase 1.

---

## Kern gebaut (22.09.2026)

Aus dem Architekturbild ist Code geworden. Der Kern liegt in `src/core/`
und hat keine einzige Abhängigkeit zu React, OSMD, Audio oder DOM.

| Datei | Aufgabe |
|---|---|
| `core/pitch.ts` | MIDI-Nummern, Notennamen, Frequenzen, Cent-Abweichung |
| `core/score.ts` | Notenmodell: Schritte, erwartete Töne, Takte |
| `core/NoteInputSource.ts` | **Der Port.** Die Schnittstelle, über die gespielte Töne hereinkommen |
| `core/NoteMatcher.ts` | Abgleichlogik: richtig → weiter, falsch → stehen bleiben |
| `adapters/osmdScore.ts` | Übersetzt OSMDs Objektgraph ins Notenmodell |

**39 Tests, alle grün.** Getestet wird ausschließlich der Kern — Adapter
bleiben absichtlich dünn genug, dass dort nichts zu testen ist.

### Verhalten des Abgleichs

- Ein Akkord gilt erst als gespielt, wenn **alle** erwarteten Töne da sind,
  Reihenfolge egal.
- Ein falscher Ton hält an und setzt einen Fehlerzustand. Bereits richtig
  gespielte Töne des Akkords bleiben erhalten — man muss nicht von vorn
  anfangen.
- Der nächste richtige Ton löscht den Fehler.
- Pausen brauchen keine Eingabe und werden übersprungen. Diese Regel steht
  an genau einer Stelle (`skipSilent`).
- Eine Vertrauensschwelle filtert unsichere Erkennungen weg. MIDI meldet
  immer 1, die Schwelle betrifft also nur das Mikrofon — der Kern weiß
  trotzdem nichts über Audio.
- Derselbe Ton in beiden Systemen notiert ist **eine** Taste, nicht zwei.

### Offene Frage aus den Tests

Liegt eine gemessene Frequenz exakt zwischen zwei Tasten (50 Cent), ist
keine Antwort richtiger als die andere. `Math.round` rundet nach oben; das
ist jetzt per Test festgeschrieben, damit es eine Entscheidung ist und kein
Zufall. Der Mikrofon-Adapter sollte so weit verstimmte Töne ohnehin
verwerfen.

### Noch nicht gelöst

- **Gebundene und gehaltene Töne.** Wird ein Ton über den Taktstrich
  gehalten, kommt kein neues MIDI-Ereignis. Der Abgleich würde warten.
- **Vorausspielen.** Wer den nächsten Ton zu früh anschlägt, bekommt
  aktuell "falsch". Ob das richtig ist, muss die Praxis zeigen.
- **Verzierungen und Triller** sind im Notenmodell ganz normale Schritte.

## MIDI-Adapter und Spike-A-Testseite (22.09.2026)

`adapters/MidiInput.ts` implementiert den Port über die Web MIDI API.
Rund achtzig Zeilen, und der Kern merkt nicht, dass er sie benutzt.

Zwei Eigenheiten, die im Code stehen, weil sie sonst Zeit kosten:
- Die meisten Klaviere — auch die Kawai-ES-Reihe — beenden einen Ton mit
  *note-on und Anschlagstärke null* statt mit einem echten note-off. Wer
  nur auf das Statusbyte schaut, bekommt doppelte Anschläge.
- `sysex: false` beim Anfordern der Berechtigung, sonst erscheint eine
  deutlich abschreckendere Rückfrage im Browser.

`public/mic-test.html` ist die Testseite für Spike A: eigenständig, ohne
Build, aufrufbar unter `/mic-test.html`. Sie prüft sicheren Kontext,
getUserMedia, AudioContext, AudioWorklet, Web MIDI und ob die Seite vom
Homescreen aus läuft — und erkennt danach live Tonhöhen per
Autokorrelation.

**Noch offen: auf dem iPad aufrufen.** Dafür muss der Entwicklungsserver
im WLAN erreichbar sein (`vite --host`), was die Firmen-Firewall
blockieren könnte.

## Oberflaeche fuer das Querformat (22.09.2026)

Genutzt wird die App auf iPhone und iPad **im Querformat**. Damit ist die
Hoehe der Engpass, nicht die Breite — genau umgekehrt zur ersten Annahme.

Zweite Einsicht: **Beim Ueben wird der Bildschirm nicht angefasst.** Beide
Haende liegen auf den Tasten, das Instrument treibt die App. Die Bedienung
darf also klein und am Rand bleiben; der Platz gehoert den Noten.

Daraus folgte der Umbau:
- Eine schlanke Leiste haelt Stueck, Takt und die erwarteten Toene. Die
  frueheren drei Leisten frassen 170 von 375 Pixeln Hoehe.
- Bedienelemente touch-tauglich: 48 Pixel Mindesthoehe, `touch-action:
  manipulation` gegen das Doppeltipp-Zoomen, Safe-Area-Raender fuer Notch
  und Home-Indikator.
- Einstellungen liegen in einem Blatt von unten statt dauerhaft im Bild.

### Notengroesse passt sich selbst an

`applyFit()` rendert, misst die entstandene Systemhoehe und korrigiert den
Zoom, bis ein System genau die verfuegbare Hoehe fuellt. OSMD kennt kein
Viewport-Konzept, also ist Messen und Nachkorrigieren der einzige Weg. Feste
Raender sorgen dafuer, dass ein Durchgang untertrifft — die Schleife
konvergiert nach zwei bis drei.

Ein ResizeObserver wiederholt das beim Drehen des Geraets.

Nebeneffekt, der die Anforderung "2-3 Takte" von selbst erfuellt: Die Hoehe
bestimmt die Notengroesse, die Notengroesse bestimmt, wie viele Takte in die
Breite passen. Auf iPad-Massen (1180x820) sind es zweieinhalb Takte bei
grossen Noten, auf einem Handy im Querformat rund fuenf bei kleineren. Das
ist die richtige Kopplung, keine Einstellung noetig.

### Platz zurueckgewonnen

`tightenForScreen()` entfernt die Druck-Annahmen: Seitenraender auf null,
dazu `RenderFirstTempoExpression` und `MetronomeMarksDrawn` aus. Beide
setzen ein Band ueber dem ersten System, das alle folgenden Systeme erben —
ein einziges "Allegro" in Takt 1 verkleinerte jede Note im ganzen Stueck.

### Offen: das Band zwischen den Systemen

Im SVG nachgemessen: Die Dynamikzeichen (p, f, cresc.) liegen bei y≈266-308,
also im Zwischenraum der beiden Systeme, und OSMD reserviert diese Hoehe
ueber das ganze Stueck — auch dort, wo keine Dynamik steht. Einen Schalter
dagegen gibt es in den EngravingRules nicht (`RenderFirstTempoExpression`
ja, Dynamik nein).

Zielkonflikt: Hauptziel ist Notenlesen, dafuer waere der Platz besser in
groesseren Noten angelegt. Dynamik gehoert aber zum richtigen Lesen dazu.
Zu entscheiden, wenn die App auf dem echten Geraet ausprobiert wurde.

## Antippen, um von dort zu spielen (22.09.2026)

Beim Ueben wiederholt man eine schwierige Stelle, nicht den Anfang. Ein Tipp
auf eine Note setzt die Position jetzt dorthin.

### Warum relative Positionen statt Pixel

Beim Einlesen laeuft der Cursor ohnehin einmal durch die ganze Partitur.
Dabei notiert `extractScore` zusaetzlich, an welchem **Bruchteil der
Gesamtbreite** jeder Schritt sitzt — nicht an welchem Pixel.

Pixel waeren beim naechsten Neuzeichnen falsch, und neu gezeichnet wird bei
jeder Drehung des Geraets und bei jeder Zoomaenderung. Verhaeltnisse
ueberstehen das, weil OSMD das gesamte Layout gleichmaessig skaliert. Aus
einem Verhaeltnis wieder eine Pixelposition zu machen ist eine
Multiplikation mit der aktuellen Breite.

Damit entfaellt auch OSMDs Einheitenrechnung samt `unitInPixels` und
`GetNearestNote` vollstaendig.

### Kosten im Griff

Die Position wird aus `cursorElement.style.left` gelesen, nicht aus
`offsetLeft`. Das Attribut setzt OSMD selbst, und eine Zeichenkette zu lesen
kostet nichts — `offsetLeft` wuerde den Browser bei jedem von mehreren
hundert Schritten zu einem neuen Layout zwingen. Die Breite des Blattes wird
einmal vor dem Durchlauf gemessen.

### Wischen ist kein Tippen

Eine Geste zaehlt nur als Tippen, wenn sich der Finger weniger als zehn
Pixel bewegt hat. Sonst wuerde jedes seitliche Blaettern die Spielposition
verstellen.

### Neu im Kern

`NoteMatcher.seekToStep(index)` klemmt statt abzulehnen — die Eingabe kommt
von einem Finger auf Glas, und einen Tipp zwei Pixel hinter der letzten Note
zurueckzuweisen waere schlechter, als beim naechstgelegenen anzufangen.
Landet der Tipp auf einer Pause, geht es zum naechsten spielbaren Schritt.

`stepAtFraction()` ist reine Suchlogik ohne OSMD-Bezug und daher getestet,
inklusive der Faelle, die ein Touchscreen produziert: Tipp zwischen zwei
Noten, exakt auf der Mitte, vor dem Anfang, hinter dem Ende, und auf einen
Akkord, dessen Toene alle an derselben Stelle sitzen.

53 Tests, alle gruen.

## Der Cursor deckt jetzt das ganze System ab (22.09.2026)

OSMD bemisst den Markierungsbalken allein an den Notenlinien. Noten auf
Hilfslinien — die Bassoktave am Anfang der Mondscheinsonate zum Beispiel —
lagen dadurch ausserhalb und sahen abgeschnitten aus.

Ein fester Vergroesserungsfaktor loest das nicht, weil von Stueck zu Stueck
verschieden ist, wie weit Noten ueber die Linien hinausreichen. `stretchCursor()`
misst daher: Transform loeschen, natuerliche Hoehe ablesen, daraus den Faktor
berechnen, der das gesamte System abdeckt. Skaliert wird um die Mitte, damit
der Ueberstand oben und unten gleich ausfaellt.

Nachgemessen mit `svg.getBBox()`: Die Zeichenflaeche ist ueber das ganze
Stueck hinweg eng an den Inhalt gelegt. Volle Systemhoehe ist also nicht zu
viel, sondern das Minimum, bei dem an keiner Stelle des Stuecks eine Note
herausragt. Lokal wirkt der Balken dadurch hoeher als noetig — dafuer bleibt
er konstant, statt bei jedem Schritt zu zappeln.

Umgesetzt ueber `transform`, weil OSMD bei jeder Cursorbewegung `top` und
`left` neu schreibt, `transform` aber unberuehrt laesst. Der Aufruf sitzt in
`restoreCursor()`, damit kein Zeichenpfad ihn vergessen kann.

Dazu ein weicher Uebergang der Position (120ms), der dem Auge das Folgen
erleichtert.

## Eigene Stuecke laden (22.09.2026)

### Erwartete Noten nicht mehr anzeigen

Stand die naechste Note als Text im Bild, liest man den Text statt der Noten.
Der Trainingseffekt war der ganze Zweck. Geblieben ist das Signal ohne die
Antwort: Bei einem falschen Ton wird der Markierungsbalken rot — man merkt,
dass es an einem selbst liegt und die App nicht haengt, erfaehrt aber nicht,
was richtig gewesen waere.

### OSMD nimmt ein Blob

`load(content: string | Document | Blob)`. Eine Datei aus einem Auswahlfeld
*ist* ein Blob, also brauchen `.xml`, `.musicxml` und `.mxl` keine
Sonderbehandlung und nichts muss selbst entpackt werden.

### Ablage in IndexedDB, nicht localStorage

IndexedDB haelt ein Blob wie es ist. localStorage muesste die Datei
base64-kodiert als Zeichenkette fuehren, was sie um ein Drittel aufblaeht und
gegen ein Kontingent von wenigen Megabyte drueckt. Eine gepackte Partitur
liegt bei Zehnern von Kilobyte, eine ungepackte bei mehreren hundert — ein
Regal voller Stuecke wuerde anstossen.

Was dagegen *in* localStorage gehoert: welches Stueck zuletzt offen war. Eine
kurze Zeichenkette, und geht sie verloren, kostet es einen Tipp.

### Ein Reihenfolgefehler, der Zeit gekostet haette

Das Merken der Auswahl hing zuerst an einem Effekt auf `selected`. Der
feuert beim Mounten einmal mit dem Standardwert — und ueberschreibt damit
genau den Wert, den die Wiederherstellung gleich lesen will, weil die
Stueckliste asynchron eintrifft.

Jetzt haengt das Speichern an der Handlung, nicht am Zustand: `choosePiece()`
setzt und merkt in einem, und alle Auswahlpfade laufen darueber.

### Aufteilung

- `core/scoreFile.ts` — was als Notendatei gilt und wie sie heisst. Reine
  Zeichenkettenarbeit, getestet: Endungen, Pfadreste, Unterstriche der
  Notenseiten, der Abkuerzungspunkt in `Arrg..mxl`, leere Namen.
- `adapters/scoreLibrary.ts` — IndexedDB. Keine Entscheidungen, nur Ablage.

65 Tests, alle gruen.

### Offen

- Ein Titel aus der Datei selbst waere besser als einer aus dem Dateinamen;
  viele Partituren tragen einen.
- Speicherplatz wird nicht begrenzt. Bei Dutzenden Stuecken waere eine
  Anzeige des Verbrauchs sinnvoll.

## Ein gestuftes Uebungsset (22.09.2026)

Sieben mitgelieferte Stuecke, leichtestes zuerst, jedes mit einem Hinweis in
der Liste. Ausgewaehlt **zum Lesen, nicht zum Spielen** - entscheidend ist
Abwechslung pro Takt und vor allem Unbekanntheit. Ein Stueck, das man im Ohr
hat, laesst das Gedaechtnis arbeiten, waehrend die Augen nichts lernen. Genau
deshalb kann jemand die Mondscheinsonate auswendig und trotzdem keine Noten
lesen.

Jede Datei wurde vor der Aufnahme gegen die Partitur geprueft: Vorzeichen,
Schluessel, Systemzahl, Taktart, Taktzahl. Zwei Befunde dabei:

### Die Chopin-Datei war an der Quelle falsch benannt

Sie heisst dort `Nocturne_No._20_in_C_Minor.mxl`. Die Tonart traegt aber vier
Kreuze und die ersten Toene sind e, gis, cis - das ist die **Nocturne
cis-Moll op. posth.**, c-Moll waere drei Be. Hier unter richtigem Namen
abgelegt.

### Das Bach-Praeludium ist einen Takt zu kurz

BWV 846 hat im Autograph 35 Takte. Ausgaben mit dem sogenannten
Schwencke-Takt - einem Takt, den ein Herausgeber des 19. Jahrhunderts
zwischen 22 und 23 einfuegte und der nachweislich nicht von Bach stammt -
haben 36. Diese Datei hat 34, folgt also keiner Variante, sondern es fehlt
etwas.

Welcher Takt, ist nicht ermittelt. Fuers Lesetraining unerheblich, zum
Einstudieren des Stuecks nicht.

Beide Befunde stehen in `public/scores/SOURCES.md`.

### Geprueft

Alle sieben im Browser geladen, keine Fehler, jedes rendert mit sauber
eingepasster Hoehe. Breite reicht von 7.500 Pixeln (Bach-Menuett) bis 31.850
(Mozart KV 545).

## Stueck und Takt direkt in der Kopfzeile (22.09.2026)

Beides waren bisher Beschriftungen und lagen hinter dem Einstellungsmenue.
Beides wechselt man aber *waehrend* des Uebens, teils dutzendfach pro
Stunde - ein Umweg ueber ein Menue ist dafuer der falsche Ort.

Jetzt sind es Schaltflaechen. Der Stueckname oeffnet die Stueckliste, die
Taktzahl ein Gitter aller Takte. Das Einstellungsmenue enthaelt wieder nur
Einstellungen.

Das Taktgitter zeigt nur Takte, in denen tatsaechlich etwas zu spielen ist.
Ein Sprung auf einen reinen Pausentakt wuerde die Position wortlos
woanders hin setzen, weil `seekToMeasure` Pausen ueberspringt.

Ein Hinweis im Panel verweist aufs direkte Antippen im Notenbild - das ist
schneller und landet auf der Note statt am Taktanfang.

## Der Uebungsgenerator haengt in der App (22.09.2026)

Eine Uebung ist jetzt eine dritte Art von Stueck, neben mitgeliefert und
selbst geladen. Erreichbar ueber die Stueckliste.

Waehlbar sind Art (Tonleiter, Arpeggio, Fuenf-Finger), Tonart (zwoelf Dur
und zwoelf harmonische Moll im Quintenzirkel), Oktaven und Bewegung
(parallel oder Gegenbewegung). Der Knopf zeigt jederzeit an, was entsteht.

### Erzeugte Uebungen ueberleben den Neustart ohne Speicher

Eine Uebung ist vollstaendig durch ihre Einstellungen beschrieben, also
traegt ihr Schluessel sie: `ex:scale:G:1:harmonicMinor:2:contrary:true`.
Beim Wiederherstellen wird der Schluessel gelesen und die Uebung neu
erzeugt - es gibt nichts abzulegen.

Die Fingersatz-Einstellung steht mit im Schluessel, weil die Zahlen in die
Notation eingebacken sind und nicht darueber liegen. Umschalten muss die
Uebung also neu erzeugen, und ein anderer Schluessel loest genau das aus.

### Geprueft am haertesten Fall

gis-Moll, zwei Oktaven, Gegenbewegung: fuenf Kreuze in beiden Systemen,
beide Haende auf demselben Startton, und an der erhoehten Septime je ein
**Doppelkreuz** pro Hand. Ein Generator, der in MIDI-Nummern rechnet,
schriebe dort ein schlichtes G hin.

## Startseite, und ein Deckel fuer die automatische Groesse (22.09.2026)

Die App oeffnete bisher mitten im Stueck. Das war richtig, solange es nur eine
Sache zu tun gab. Mit den Uebungen als zweitem Modus ist es das nicht mehr:
welche Moeglichkeiten es gibt, stand nur in der Stueckliste, und dort auch
erst ganz unten.

Jetzt liegt eine Startseite davor, eine Karte je Modus. Sie fuehrt nicht auf
eine leere Ansicht, sondern in die Noten mit dem passenden Panel bereits
offen - den Modus waehlen und darin waehlen ist eine Entscheidung, keine zwei.
Dahinter steht das Stueck von letztem Mal, damit das Schliessen des Panels
nichts Leeres hinterlaesst.

Das Mikrofon steht als dritte Karte schon da, ausgegraut und mit "in Arbeit"
beschriftet. Es ist der naechste geplante Modus, und zwei Karten allein sehen
nicht nach einem Raster aus, das noch waechst. Eine Zeile in `MODES` entfernt
sie wieder.

### Der Preis: ein Fingertipp mehr

Bisher landete ein Neuladen direkt im letzten Stueck - ausdruecklich so
gebaut, damit Hinsetzen und Weiterspielen nichts kostet. Das ist jetzt eine
Karte ganz oben statt automatisch. Bewusst so entschieden: die Wahl des Modus
ueberhaupt sichtbar zu machen ist den Tipp wert.

Die Karte haelt, was sie verspricht. Der Weg zur Startseite raeumt OSMD ab und
damit den NoteMatcher; ohne Gegenmassnahme laege "Weiter ueben" bei Takt eins.
Der Schrittindex wird deshalb beim Verlassen festgehalten und nach dem
erneuten Parsen wieder angefahren, aber nur beim selben Stueck. Ueber einen
Reload hinweg gilt das nicht - dort faengt es an wie bisher.

### Die automatische Groesse hoert bei 2.0 auf

Die Anpassung blies ein System bisher auf die volle Fensterhoehe auf, auf dem
grossen Schirm bis 2.4. Das ist zu viel: ein einzelner Takt ueber den ganzen
Bildschirm liest sich schlechter als drei, weil Blattspiel davon lebt, zu
sehen was kommt. Also ein Deckel, `ZOOM_FIT_MAX = 2`. Von Hand geht es
weiterhin bis 4 - gedeckelt ist nur, was die App von selbst tut.

Damit bleibt Hoehe uebrig, und das Notenbild steht seitdem mittig statt oben.
Zentriert wird der OSMD-Container, nicht das SVG darin: der Cursor ist absolut
in diesem Container positioniert und liefe sonst neben den Noten her.
`align-items: safe center` schiebt alles an den oberen Rand zurueck, sobald
das Notenbild doch hoeher ist als das Fenster - bei mittiger Ausrichtung waere
es dann oben und unten zugleich abgeschnitten, und `overflow-y` steht auf
`hidden`, koennte den Kopf also nicht zurueckholen.

## Vorspielen: Toene hoeren statt Namen lesen (22.09.2026)

Ein Knopf spielt ab der gruenen Markierung, ein zweiter Druck haelt an. Damit
bekommt man ein Gehoer fuer die Stelle, ohne dass ihr die Notennamen
danebengeschrieben werden - und genau das ist der Unterschied. Namen zu lesen
waere Text lesen; das Ohr bekommt ein Ziel und die Augen behalten die Arbeit,
es auf dem Papier wiederzufinden.

Die Wiedergabe nimmt die Uebungsposition mit. Wer eine Stelle anhoert, steht
danach genau dort und kann sie selbst spielen.

### Erst messen, dann bauen

Der Score kannte keine Zeit: Tonhoehen, Takte, Positionen, mehr nicht. Bevor
irgendetwas entstand, lief eine Probeseite ueber alle sieben Stuecke und hat
ausgelesen, was OSMD ueberhaupt hergibt. Das Ergebnis hat zwei Entscheidungen
umgedreht, die sonst still falsch gewesen waeren:

**Das Tempo wird pro Takt gelesen, nicht vom Blatt.** Bei der *Danse
villageoise* ist `DefaultStartTempoInBpm` schlicht `undefined`, waehrend jeder
einzelne Takt sauber 180 meldet. Der Blattwert haette ausgerechnet dieses eine
Stueck wortlos auf einen Ersatzwert fallen lassen - und ein falsches Tempo
merkt man nicht, man haelt es fuer die Vorlage.

**Der Zeitstempel ist der enrolled, nicht der source.** Der eine zaehlt die
Wiederholung mit, der andere springt bei ihr zurueck. Das Menuett steht mit 32
Takten auf dem Papier und misst 47,75 ganze Noten - also 64 gespielte Takte.
Da der Cursorlauf denselben Weg nimmt, erbt die Wiedergabe genau die
Reihenfolge, die auch das Ueben hat; auseinanderlaufen koennen sie nicht.

Ausserdem aus der Messung: Laengen sind ueberall gesetzt, Triolen sind bereits
als Zwoelftel eingerechnet, und in keinem der sieben Stuecke gibt es eine Note
der Laenge null. Das Praeludium hat 134 gebundene Noten - genug, um Bindebogen
nicht als Randfall zu behandeln.

### Was rein ist und was nicht

`core/playback.ts` rechnet Notenwerte und Tempo in Sekunden um und weiss
nichts von Web Audio. Heraus kommt ein Plan - diese Tonhoehe, ab dieser
Sekunde, so lange -, und genau das laesst sich ohne Lautsprecher testen: die
Zwoelftel aus dem Mondschein, die punktierte Viertel, der gebundene Ton, der
Sprung von 72 auf 30 im Praeludium.

`core/NoteOutput.ts` ist der Port, spiegelbildlich zu `NoteInputSource`. Die
eine Seite laesst das Instrument die App treiben, diese die App ein
Instrument. Der Port ist bewusst eng: der Aufrufer uebergibt einen fertigen
Plan und fragt die Uhr, er verlangt nie einen Ton *jetzt*. "Jetzt" ist genau
das, was ein JavaScript-Timer nicht versprechen kann.

`adapters/SynthOutput.ts` erzeugt den Klang selbst, ohne eine einzige
Sample-Datei. Kein `setTimeout` fuer den Rhythmus: der driftet, zittert unter
Last und wird im Hintergrundtab gedrosselt, und alle drei waeren als schlechtes
Timing hoerbar. Der Timer weckt nur alle 25 ms und fuellt die naechsten 200 ms
auf; wann ein Ton wirklich klingt, entscheidet die Audio-Uhr, die in Samples
zaehlt.

Der Klang ist synthetisch und gibt sich nicht als Fluegel aus. Angestrebt ist
ein Ton, der *angeschlagen* klingt statt eingeschaltet - heller Einschwinger,
der binnen einer Viertelsekunde dunkler wird, tiefe Toene klingen laenger nach
als hohe. Ob das reicht, entscheidet das Ohr; der Tausch gegen echte Samples
ist dank des Ports eine Datei daneben und sonst nichts.

### Nachgemessen statt geglaubt

Die Einsaetze wurden nicht angehoert, sondern an der Audio-Uhr mitgeschrieben.
Menuett bei 126: Viertel 0,476 s, Achtel 0,238 s - exakt 60/126 und die
Haelfte davon, ueber die ersten zwoelf Einsaetze ohne Abweichung. Auf 50 %
gestellt verdoppelt sich beides sauber. Die Fuenf-Finger-Uebung erzeugt 18
Toene fuer neun Noten in zwei Haenden, im Abstand von genau 0,5 s, und haelt
von allein an.

Dabei kam noch heraus, dass OSMD einem Stueck ohne Tempoangabe von sich aus
120 gibt. Der eigene Ersatzwert ist damit nur noch ein Schutz gegen eine
Division durch Null, nicht der Uebungswert - der Kommentar sagt das jetzt auch.

### Gebundene Toene: die Daten sind da, der Matcher aendert sich nicht

Ein Bindebogen ist *ein* Klang. Die Wiedergabe schlaegt die Fortsetzung
folgerichtig nicht erneut an; `ExpectedNote.heldOver` markiert sie, und
`Tie.Duration` gibt dem ersten Ton die Laenge der ganzen Kette.

Der NoteMatcher verlangt sie weiterhin ein zweites Mal - was am Klavier falsch
ist, man haelt die Taste ja. Das bleibt bewusst vorerst so: es aendert, was die
App vom Spieler fordert, und zwar in jedem Stueck. Eine solche Entscheidung
gehoert nicht als Nebenwirkung in eine Aenderung, die Ton hinzufuegt. Die
Daten dafuer liegen jetzt bereit, der Rest ist eine Zeile und ein paar Tests.

### Offen

Der Klingelschalter des iPads schaltet Web Audio stumm - ungetestet, gleiche
Sorte Unbekannte wie Spike A. Dynamik und Pedal werden ignoriert: alles klingt
gleich laut, nichts klingt nach. Bei Chopin und Mondschein hoert man genau das.

## Echtes Klavier statt Synthesizer (22.09.2026)

Der synthetische Klang hat einwandfrei funktioniert und trotzdem nicht
getaugt - Felix' Urteil nach dem ersten Hoeren am Geraet. Damit ist er raus.
Der Port hat genau das geleistet, wofuer er da war: eine neue Datei neben der
alten, `SampledPiano.ts` statt `SynthOutput.ts`, und darueber aendert sich
nichts ausser einem Import. `core/playback.ts` hat niemand angefasst.

Es sind jetzt Aufnahmen des **Salamander Grand Piano** von Alexander Holm, ein
Yamaha C5, CC-BY 3.0. Dreissig Dateien, alle drei Halbtoene von A0 bis C8, rund
2 MB. Die Lizenz verlangt Namensnennung, die steht in `public/piano/SOURCES.md`
und im Einstellungsmenue.

Der Abstand von drei Halbtoenen ist Holms eigener - "sampled in minor thirds
from the lowest A" steht in seiner README. Damit wird keine Note um mehr als
einen Halbton verschoben, und das hoert man nicht.

### Der Speicher war das Problem, nicht die Groesse

2 MB herunterzuladen ist nichts. Dekodiert sind es **142 MB**: die Aufnahmen
sind stereo und laufen bis zu fuenfundzwanzig Sekunden, weil sie einer tiefen
Saite bis in die Stille folgen. So viel haelt ein Tablet nicht, der Tab fliegt
raus.

Drei Massnahmen, jede gemessen statt geschaetzt:

- **Auf Mono gefaltet**: 71 MB. Stereobreite ist auf einem Tabletlautsprecher
  ohnehin kein Gewinn.
- **Auf zwoelf Sekunden gekappt**: 50 MB. Nichts braucht den Rest - eine Note
  wird gedaempft, wenn ihr notierter Wert vorbei ist, und die laengste Note in
  den sieben Stuecken ist eine Ganze bei 44, also fuenfeinhalb Sekunden, bei
  halbem Tempo elf. Der Schnitt bekommt eine kurze Ausblendung, sonst knackt er.
- **Nur geladen, was vorkommt**: Das Menuett braucht fuenfzehn der dreissig
  Aufnahmen, eine C-Dur-Tonleiter fuenf. Was einmal da ist, bleibt.

### Der Pegel wurde gemessen, nicht gehoert

Hier kann niemand zuhoeren, also haengt ein Analyser am Ausgang und meldet die
Spitze. Der erste Versuch lag bei **0,238** - viel zu leise, weil der
Kompressor bei -12 dB alles wegdrueckte. Die Aufnahmen selbst gipfeln je nach
Lage nur zwischen 0,08 und 0,31.

Also neu gerechnet: Faktor 2 brachte den Menuett-Anfang auf 0,897 - laut
genug, aber ohne Reserve fuer ein Stueck mit vier Toenen pro Hand. Bei Faktor
1,6 erreicht die Chopin-Nocturne, das dichteste der sieben, **0,888 vor und
0,921 hinter dem Begrenzer**. Kein Clipping, und der Begrenzer steht fast
immer still - genau so soll er stehen, denn ein Begrenzer, der dauernd
arbeitet, nimmt einem Akkord den Unterschied zum Einzelton.

### Was gleich geblieben ist

Der Rhythmus. Nach dem Tausch gemessen: Menuett bei 126 weiterhin 0,476 s pro
Viertel und 0,238 s pro Achtel. Das war zu erwarten, weil der Zeitplan aus
`core/playback.ts` kommt und den hat der Tausch nicht beruehrt - aber erwartet
ist nicht geprueft.

Dasselbe noch einmal auf der veroeffentlichten Seite, weil dort der Pfad zu
den Aufnahmen ein anderer ist: fuenfzehn Dateien unter
`/piano-trainer/piano/`, Abstaende 0,477 und 0,238, Spitze 0,861 ueber sechs
Takte. Damit ist auch die Zahl im Kommentar berichtigt - vorher stand dort
eine aus einem kuerzeren Ausschnitt hochgerechnete 0,7.

### Neu offen

Das erste Vorspielen einer Sitzung braucht Netz. Die Aufnahmen liegen in der
App, aber ohne Service Worker haelt sie nichts offline vor; einmal geladen
reicht der Browsercache. Am Klavier ohne WLAN muss man also einmal vorher
gespielt haben.

## Das Pedal, soweit es notiert ist (22.09.2026)

Der Klang stimmte, aber jede Note wurde exakt am notierten Wert gedaempft -
bei Chopin klang das nach Schreibmaschine statt nach Nocturne.

Zuerst nachgesehen, was ueberhaupt in den Dateien steht, und der Befund hat
den Umfang bestimmt: **nur die Chopin-Nocturne hat Pedal notiert**, 108
Spannen. Die anderen sechs haben keins.

### Die Falle heisst Pedalwechsel

Beim Wechsel geht der Fuss hoch und sofort wieder runter, damit die Harmonie
klart ohne dass die Linie abreisst. Beide Zeichen tragen dann **denselben
Zeitstempel**. Sortiert man nur nach Zeit, landet das neue "runter" vor dem
alten "hoch", und es entstehen Spannen der Laenge null, waehrend die echten
unpaarig liegenbleiben. Genau das ist mir im Probelauf passiert: 71 Spannen
und 74 unpaarige Zeichen statt sauberer 108.

Gleicher Zeitstempel heisst also: erst hoch, dann runter. Danach stimmt es
exakt - 108 Spannen, null unpaarig, Laengen von einer Viertel bis zu zwei
ganzen Noten.

Weil genau das die Stelle ist, an der man sich irrt, liegt sie in
`core/pedal.ts` und nicht im Adapter. Der Adapter sammelt nur die rohen
Zeichen ein, das Paaren ist rein und hat Tests - unter anderem einen, der den
Fehler von oben festhaelt.

### Notiert wird im gedruckten Takt, gespielt in der Reihenfolge des Spielens

Pedalzeichen tragen Zeitstempel der Partitur, die Schritte laufen in der
Reihenfolge, in der gespielt wird - eine Wiederholung zieht beides
auseinander. Also wird die Frage "ist hier das Pedal unten" in der Zeit der
Partitur gestellt und nur die Antwort herueber gerechnet: wie lange die
Daempfer noch oben bleiben. Die Nocturne hat zwar keine Wiederholungen, aber
darauf soll sich nichts verlassen.

### Nachgemessen

Chopin, erste vier Toene unter der Pedalspanne von 0 bis 0,375:

    e'   2,433 s gemessen, 2,433 gerechnet
    gis' 2,383                2,384
    cis" 2,325                2,325
    Cis  2,853                2,853

Sie klingen 1,552 s statt der notierten 1,034 - genau bis zum Lueften. Der
Schritt bei 0,375 liegt zwischen zwei Spannen und behaelt seine Schreibweise,
auch das gemessen.

Gegenprobe am Menuett, das kein Pedal notiert: unveraendert, 1,239 s fuer die
Viertel und 1,956 fuer die halben Akkordtoene - beides auf die Millisekunde
wie vorher.

### Was bewusst fehlt

Fuer die sechs Stuecke ohne Pedalzeichen muesste man es erfinden. Am meisten
schmerzt die Mondscheinsonate, deren ganzer Charakter an den angehobenen
Daempfern haengt - Beethoven schreibt es auch hin, aber als Worte *senza
sordini* und nicht als Pedalzeichen, es steht also nicht in den Daten.

Eine Faustregel gaebe es (Pedal wechseln, sobald sich der tiefste klingende
Ton aendert), und beim Mondschein kaeme sie dem nah, was ein Pianist tut. Bei
Bach waere sie schlicht falsch. Dieselbe Entscheidung wie bei den
Moll-Fingersaetzen: lieber keins als ein falsches.

## Ein Pruefstand fuer die Tonhoehenerkennung (22.09.2026)

Das Klavier steht woanders, das Kabel soll es auch nicht sein, und der Weg
soll ueber das Mikrofon gehen. Damit fehlt die Referenz, die MIDI geliefert
haette - also musste eine andere her, bevor irgendetwas gebaut wird.

Sie lag schon da: die **dreissig Aufnahmen eines echten Yamaha C5** in
`public/piano/`. Bekannter Ton rein, "erkennst du ihn?" raus. Echter
Klavierklang, wiederholbar, ohne Instrument und ohne Kabel.

### Warum YIN und nicht ein Spektrum

Ein Spektrum verfuehrt dazu, den lautesten Ausschlag zu nehmen - und bei einer
Klaviersaite ist der lauteste Ausschlag oft *nicht* der Grundton. Ein tiefes A
steckt regelmaessig mehr Energie in seinen zweiten Teilton, und wer Spitzen
pflueckt, meldet dann die Oktave darueber. Schlimmer noch: der Grundton kann
ganz fehlen und das Ohr hoert die Note trotzdem.

YIN fragt etwas anderes: ab welcher Verschiebung wiederholt sich die Welle am
ehesten selbst? Ein fehlender Grundton aendert die *Form* einer Periode, nicht
ihre *Laenge*. Beide Faelle stehen als Tests in `pitchDetect.test.ts`.

### Was der Pruefstand gemessen hat

    Fenster 16384 (372 ms), 0,3 s nach Anschlag: 26/30, 73,8 ms Rechenzeit
    Fenster  8192 (186 ms), 0,3 s nach Anschlag: 26/30, 31,1 ms
    Fenster  4096 ( 93 ms), 0,3 s nach Anschlag: 26/30, 14,4 ms
    Fenster  2048 ( 46 ms), 0,3 s nach Anschlag: 23/30,  4,3 ms

    Fenster 8192, 0,05 s nach Anschlag: 28/30
    Fenster 8192, 1    s nach Anschlag: 21/30
    Fenster 8192, 3    s nach Anschlag: 15/30

Drei Befunde, jeder mit einer Folge:

**Am Anschlag erkennen, nicht im Nachklang.** Von 28/30 direkt nach dem
Anschlag faellt es auf 15/30 nach drei Sekunden, und ein tiefes Fis liest sich
dann eine Oktave zu hoch. Der Grundton stirbt vor seinen Teiltoenen. Das passt
zum Glueck genau zur Engine: die fragt, ob ein Ton *angeschlagen* wurde, nie
was noch klingt.

**Das Fenster bestimmt die Verzoegerung.** 2048 Samples reichen nicht fuer die
untersten drei Tasten - zwei Perioden eines A0 sind 3200 Samples, das ist
Arithmetik und kein Zufall, und genau das haelt ein Test fest. 4096 traegt
alles ausser dem Bass, 8192 traegt auch den. 93 bis 186 ms Klang muessen also
erst einmal da sein, bevor ueberhaupt geantwortet werden kann.

**Die Rechenzeit ist das eigentliche Problem.** 14 bis 31 ms pro Durchgang,
auf einem Desktop, ist viel zu viel fuer etwas, das dauernd laufen soll. Der
Ausweg steht schon fest: die App weiss immer, welchen Ton sie erwartet, also
muss nicht die ganze Klaviatur durchsucht werden, sondern nur ein schmales
Band darum.

### Die vier Ausreisser

Es sind D#7, F#7, A7 und C8 - das obere Ende der Klaviatur, und sie liefern
*nichts* statt etwas Falschem. Bei zwei davon ist die Ursache nachgemessen und
harmlos: ihr Effektivpegel liegt 0,3 s nach dem Anschlag bei 0,0014 und
0,0016, unter der Stille-Schwelle von 0,002. Das Fenster ist tatsaechlich fast
still, das Schweigen also richtig. Keines der sieben Stuecke kommt jemals dort
hinauf.

### Nachtrag: der naheliegende Ausweg war falsch (22.09.2026)

Oben steht als Ausweg aus dem Geschwindigkeitsproblem: die App kennt den
erwarteten Ton, also muss nur ein schmales Band darum durchsucht werden. Das
war eine Behauptung, keine Messung. Nachgemessen ist sie **falsch**, und zwar
so, dass sie die App zum Luegner gemacht haette.

    Eingeengt auf +-100 Cent:        28/30 richtig,  4,4 ms
      Oktave zu hoch gespielt:       24/26 faelschlich angenommen
      Halbton zu hoch gespielt:      28/29 faelschlich angenommen

    Voll erkennen, dann vergleichen: 28/30 richtig, 18,2 ms
      Oktave zu hoch gespielt:        0/26
      Oktave zu tief gespielt:        0/26
      Halbton zu hoch gespielt:       0/29
      Halbton zu tief gespielt:       0/29

Zwei Ursachen, beide grundsaetzlich:

**Eine Welle mit der Periode T wiederholt sich auch bei 2T.** Wer nur um den
erwarteten Ton herum sucht und der Spieler greift eine Oktave zu hoch, findet
dort eine echte Wiederholung - und meldet zufrieden den erwarteten Ton. Das
laesst sich durch ein engeres Band nicht heilen: bei +-25 Cent sind es
immer noch 23 von 26.

**YIN normiert gegen den Bereich, ueber den es gerechnet wird.** Die
kumulierte mittlere Differenz teilt jeden Wert durch den laufenden Mittelwert
aller kleineren Verschiebungen. Wird dieser Bereich beschnitten, verschiebt
sich der Massstab, und die feste Schwelle von 0,15 bedeutet nicht mehr
dasselbe. Deshalb rutschen auch Halbtonfehler durch, die musikalisch gar
nichts mit der erwarteten Periode zu tun haben.

Ein eingeengtes YIN ist also kein schnelleres YIN, sondern ein anderes und
schlechteres. Fuer einen Trainer ist das die falsche Richtung: ein
uebersehener richtiger Ton aergert, ein durchgewunkener falscher bringt
Falsches bei.

### Der richtige Ausweg ist nicht enger, sondern seltener

Die Erkennung bleibt breit und wird danach mit dem erwarteten Ton verglichen.
Dass sie 18 ms kostet, ist nur dann ein Problem, wenn sie dauernd laeuft - und
das muss sie nicht. Der Pruefstand hat ja schon gezeigt, dass nur der
**Anschlag** zaehlt: 28/30 in den ersten 50 ms, 15/30 nach drei Sekunden.

Also: eine billige Anschlagserkennung laeuft durch, und der teure Durchgang
laeuft einmal pro angeschlagenem Ton. Bei acht Toenen pro Sekunde sind das
acht mal 18 ms, also gut ein Zehntel eines Kerns. Das traegt.

## Spike A ist bestanden, in Safari (22.09.2026)

Auf dem iPad gemessen, nicht angenommen: Berechtigung kommt, der Stream
laeuft, und `core/pitchDetect.ts` meldet einen gesummten Ton mit einer
**Klarheit von 0,94 bis 1,00** - also so sicher wie am Schreibtisch gegen die
Aufnahmen. Der Mikrofonweg ist damit offen. Vom Startbildschirm aus ist er
weiterhin ungetestet; genau dort saesse der WebKit-Fehler, falls er ueberhaupt
zuschlaegt.

Der Weg dorthin war allerdings muehsam, und daran war die Testseite schuld,
nicht das Geraet. Drei Sachen, die alle in dieselbe Richtung zeigen:

**Der Pegelbalken war linear skaliert.** `rms * 600` bedeutet: ein voellig
brauchbares Signal von 0,01 zeigt ein Prozent Breite. Das sieht aus wie
"nichts kommt an", obwohl alles da ist. Jetzt logarithmisch von -60 dB bis 0.

**Darunter sass eine harte Schwelle.** Unterhalb von `rms > 0.006` wurde die
Erkennung nicht einmal aufgerufen. Unterhalb davon hat die Seite also nicht
schlecht erkannt, sondern nie - und sie hat es nicht gesagt. Die Schwelle ist
weg; der Detektor bringt seine eigene mit und ist gegen die Lautstaerke
normiert, eine zweite absolute Huerde davor war schlicht falsch.

**Die Seite mass etwas anderes als das, was ausgeliefert wird.** Sie trug eine
eigene grobe Autokorrelation mit sich herum, deren Schwelle absolut und damit
lautstaerkeabhaengig war. Jetzt benutzt sie `core/pitchDetect.ts`. Dafuer ist
sie aus `public/` in eine zweite Build-Eingabe gewandert, die Adresse bleibt
gleich.

Allgemeiner Schluss daraus: **eine Anzeige, die nur "nichts" sagen kann, ist
keine Messung.** Die Seite zeigt jetzt Zahlen - Pegel in dB, lautester Wert
seit dem Start, Erkennungen von Versuchen, zuletzt erkannte Frequenz mit
Klarheit. Damit war die Ursache in einem Durchgang zu sehen.

### Was der Lautsprechertest gezeigt hat

Klaviermusik vom Handylautsprecher bewegt den Balken kaum. Das ist nicht der
Fall, fuer den die App gebaut wird: ein kleiner Lautsprecher gibt unterhalb
einiger hundert Hertz fast nichts her, und genau dort liegt das meiste
Klavierspiel. Dazu ist eine Aufnahme mehrstimmig, und der Detektor ist
einstimmig.

Es ist trotzdem eine nuetzliche Erinnerung daran, wo die eigentliche Arbeit
liegt: nicht in der Technik des Zuhoerens, sondern in der Mehrstimmigkeit. Ein
einzelner Ton im Raum ist der Fall, auf den es ankommt - und der geht.

## Warum es im Stummmodus erst ging und dann nicht mehr (22.09.2026)

Felix ist aufgefallen, dass die App morgens auch bei gestelltem Stummschalter
klang und nach den Reparaturen nicht mehr. Das war kein Zufall, sondern eine
Folge davon, dass das Mikrofon jetzt korrekt losgelassen wird.

Safari legt einen blanken AudioContext in die Kategorie **ambient**, und die
schaltet der Klingelschalter hart stumm. Eine Seite mit offenem Mikrofon
bekommt dagegen eine Aufnahmesitzung, und die ignoriert den Schalter - deshalb
klingen Videotelefonate im Stummmodus. Solange die Testseite das Mikrofon
hielt, lebte die App von deren Kategorie. Mit dem Loslassen kam die
Voreinstellung zurueck.

Der richtige Weg dafuer ist `navigator.audioSession.type = "playback"`, ab
Safari 16.4. Das ist die Kategorie, in die ein Musikabspieler gehoert, und sie
wird nicht stummgeschaltet. Sie muss gesetzt sein, **bevor** der Kontext
entsteht, und wird zur Sicherheit bei jedem Start noch einmal angemeldet -
beim ersten Mal hat Safari womoeglich noch keine Sitzung zum Einstellen.

Zwei Dinge dazu fuers Protokoll. Erstens ist `playback` exklusiv: es haelt
andere Wiedergabe auf dem Geraet an. Fuer eine Uebe-App ist das richtig, man
will nicht gegen Musik aus einer anderen App anspielen. Zweitens wird daraus
`play-and-record`, sobald das Mikrofon dazukommt - eine Seite kann nur eine
Kategorie halten, und das ist genau die Stelle, an der sich Zuhoeren und
Vorspielen wieder in die Quere kommen werden.

Und eine allgemeine Lehre: dass etwas funktioniert, heisst nicht, dass es aus
dem richtigen Grund funktioniert. Der Stummmodus ging morgens nur, weil eine
vergessene Testseite nebenher eine Aufnahmesitzung offen hielt. Wer das als
"geht ja" abgehakt haette, haette es spaeter und unerklaerlicher verloren.

## Ein Besitzer fuer die Audio-Sitzung (23.09.2026)

Felix: "Wir planen nicht richtig, sondern ich beschwere mich und du fixt
Kleinigkeiten und machst damit anderes wieder kaputt." Er hatte recht, und das
Beispiel ist schlimmer als es aussieht: die Kollision stand im selben Commit,
mit dem sie ausgeloest wurde.

Die Kette ging so. Die Testseite gab das Mikrofon nie frei, also war das ganze
Geraet stumm. Freigabe eingebaut - damit war die Wiedergabe im Stummmodus weg,
denn die hatte von der Aufnahmesitzung gelebt, die den Klingelschalter
ignoriert. Also `audioSession.type = "playback"` gesetzt - damit war das
Mikrofon kaputt, weil eine Seite nur eine Kategorie halten kann.

Jede Reparatur wurde fuer sich geprueft. Keine dagegen, was vorher ging.

### Das Problem war nicht dreimal, sondern einmal

Die Audio-Sitzung ist **eine exklusive Ressource des Geraets**, und drei
Stellen im Code fassten sie unabhaengig voneinander an. Das ist kein Fehler,
den man dreimal repariert, sondern ein fehlender Besitzer.

`core/audioMode.ts` traegt jetzt die Regel: die App ist immer in genau einem
von `idle`, `playing`, `listening`, jeder Modus braucht eine Kategorie, und ein
Wechsel gibt erst frei und nimmt dann. Rein und getestet - die Regel stand
vorher als Kommentar an drei Stellen und wurde von keiner befolgt.

`adapters/audioSession.ts` ist die einzige Datei, die noch `new AudioContext`,
`navigator.audioSession.type` oder `getUserMedia` anfasst. Ein grep haelt das
nach; der einzige verbleibende Treffer ausserhalb ist eine Existenzpruefung in
der Umgebungskarte der Testseite.

Bewusst eine geteilte Instanz. Das Geraet hat genau eine Sitzung, und sie als
ein Objekt zu modellieren ist ehrlich - vor allem macht es den Fehler
unmoeglich, der dazu gefuehrt hat.

### Verborgen ist nicht dasselbe wie verlassen

Beim Pruefen fiel eine Luecke auf: App und Testseite sind zwei Seiten, und ein
Modul lebt pro Dokument. Jede haette ihren eigenen Besitzer, und sie wuerden
sich das Geraet gegenseitig streitig machen - die Invariante haette genau an
der Seitengrenze aufgehoert, wo sie gebraucht wird.

Also unterscheidet der Besitzer zwei Faelle. Nur verborgen, also ein anderer
Tab davor, gibt das Mikrofon frei und sonst nichts; Wiedergabe bleibt, weil ein
weggeschalteter Tab am Desktop weiterspielen soll. Die Seite verlassen gibt
alles frei - und genau das passiert auf dem Weg von der App zum Geraetetest.

### Die Liste, die das Wiederholen verhindert

Sechs Punkte stehen jetzt in `CLAUDE.md`, und sie werden nach **jeder**
Aenderung an Audio durchgegangen, nicht nur die eine reparierte Sache. Drei
davon lassen sich hier pruefen, drei nur auf dem Geraet - und die kommen als
eine Runde, nicht als sechs einzelne Beschwerden.

Das ist die eigentliche Lehre des Tages, und sie ist prozessual, nicht
technisch: eine Reparatur, die nur gegen ihr eigenes Symptom geprueft wird,
ist kein Fortschritt, sondern eine Verschiebung.

## Das Mikrofon spielt die App, einstimmig (23.09.2026)

Stufe 1 steht: ein Ton ins Zimmer gespielt schiebt die Noten weiter. Damit
erfuellt die App ihren Zweck ohne Kabel, ohne Mac und ohne irgendetwas
anzuschliessen - was nach dem Befund "kein Mac verfuegbar" nicht der Umweg ist,
sondern der Weg.

### Zwei Haelften, und nur eine laeuft dauernd

`core/onset.ts` hoert den **Anschlag**. Es sieht eine Zahl pro Bild, die
Lautstaerke, und sagt, ob gerade angeschlagen wurde. Das ist billig und laeuft
hundertmal in der Sekunde. Erst wenn es ja sagt, laeuft die
Tonhoehenerkennung, und die kostet acht Millisekunden.

Keine Sparmassnahme, sondern direkt aus dem Pruefstand: ein Ton wird in den
ersten fuenfzig Millisekunden 28 von 30 Mal erkannt und nach drei Sekunden nur
noch 15 von 30, weil der Grundton vor seinen Teiltoenen stirbt. Der Anschlag
ist der einzige Moment, in dem sich Fragen lohnt - und zufaellig genau das, was
die Engine wissen will, denn die fragt, ob gespielt wurde, nie was noch klingt.

Die Schwelle ist ein Verhaeltnis und keine Differenz: ein Klavier deckt einen
enormen Lautstaerkebereich ab, und ein fester Abstand wuerde entweder leises
Spiel verschlucken oder bei lautem dauernd ausloesen. Dazu eine Mindestpause
von 70 ms, weil ein Hammerschlag keine saubere Stufe ist, sondern nachschwingt
und die Schwelle sonst mehrfach reisst. Sechzehntel bei 160 sind ein Ton alle
94 ms; darunter muss die Pause bleiben, und ein Test haelt das fest.

### Ein Test hatte unrecht, nicht der Detektor

Beim Schreiben fiel ein Test um: zwei Anschlaege 70 ms auseinander, der zweite
wurde nicht erkannt. Die Ursache war der Test - er fuetterte die beiden Bilder
direkt hintereinander, **ohne die dazwischen**. In einer echten Schleife faellt
der Pegel in dieser Zeit ab, und genau davon lebt die Erkennung. Mit den
Zwischenbildern stimmt es. Den Detektor dafuer aufzuweichen waere der falsche
Weg gewesen; die Versuchung war da, weil ein umgefallener Test wie ein Fehler
im Code aussieht.

### Was in der Oberflaeche dazugehoert

Zuhoeren und Vorspielen koennen das Geraet nicht beide halten. Das steht seit
gestern in `core/audioMode.ts`, und jetzt sagen es auch die Knoepfe: jeder
sperrt den anderen, solange er laeuft.

Der Fehlerweg ist geprueft. Im Browserfenster ist das Mikrofon gesperrt, und
die App zeigt "Permission denied" im Fehlerkasten statt abzustuerzen. Danach
spielt sie unveraendert weiter: 47 Toene, Abstaende 0,476 und 0,238.

### Was noch fehlt

Akkorde - der Detektor ist einstimmig und bleibt es, mehrstimmig ist Stufe 2
und ein anderes Problem. Und der Pegel am echten Instrument ist ungemessen:
bisher wurde gesummt oder eine Aufnahme durchgeschickt.

## Das Mikrofon haette am Klavier nichts gehoert (24.09.2026)

Vor dem ersten Test am Instrument die Schleife aus `MicInput` einmal Bild fuer
Bild mit den dreissig Aufnahmen nachgespielt - so, wie ein Analyser sie
liefert: alle 10 ms die neuesten 4096 Samples. Ergebnis: aus der Stille **3 von
30** Toenen richtig, mit weiterklingendem Vorgaenger bei Vierteln 3 von 26
zweiten Toenen, bei Achteln keiner. Am Wochenende haette die Markierung sich schlicht nicht bewegt, und
der Plan sagte fuer diesen Fall: an `rise`, `gap` und `floor` drehen. Das haette
nichts geholfen, denn die Schwellen waren nicht das Problem.

### Zwei Fehler, eine Ursache

**Die Tonhoehe wurde zu frueh gefragt.** Die "28 von 30 in den ersten 50 ms"
aus `pitch-lab.html` gelten fuer Fenster, die mit dem Anschlag *beginnen*. Die
App fragte aber in dem Bild, in dem der Anschlag bemerkt wurde - und dieses
Fenster *endet* beim Anschlag. Von seinen 93 ms sind ein paar Millisekunden
der neue Ton, der Rest Stille oder der Ton davor.

**Der zweite Ton wurde nicht bemerkt.** Die Lautstaerke lief ueber dieselben 93
ms, der Anstieg verschmiert also ueber neun Bilder, waehrend der Hintergrund
hinterherlaeuft. Und im Legato klingt der alte Ton noch: ein gleich lauter
neuer Ton hebt die Summe nie auf das 2,2-fache.

Die gemeinsame Ursache: gemessen wurde der Detektor, gebaut wurde eine
Schleife um ihn herum, und die Schleife hat niemand gemessen. Beide Haelften
waren fuer sich richtig. Deshalb liegt die Schleife jetzt in
`core/hearing.ts`, rein und getestet, und Pruefstand, Tests und App fuehren
denselben Code aus. `MicInput` reicht nur noch Bilder weiter.

### Was jetzt gilt, und warum

**Der Anschlag wird zweimal gefragt.** Wurde es lauter - ueber die neuesten 12
ms statt ueber 93? Und sind neue Teiltoene aufgetaucht - der mittlere Anstieg
ueber das Spektrum der neuesten 2048 Samples, verglichen mit dem Spektrum 30 ms
vorher? Die zweite Frage war nicht der erste Versuch: ein kuerzeres
Lautstaerkefenster allein brachte Tonwiederholungen von 1 auf 13 von 14, im
Legato bei Achteln aber nur 6 von 26. Das Spektrum trennt: Legato-Anschlaege
liegen bei mindestens 2,35, alles andere unter 1,0, ausser dem langsamen
Einschwingen der tiefsten Toene mit 1,72. Die Schwelle ist 2, und sie zaehlt nur
beim Ueberschreiten, damit dieser Nachlauf nicht noch einmal ausloest.

Lauteres Zimmerrauschen aendert daran nichts, auch das ist gemessen: selbst an
der Grenze, die der Stilleboden noch durchlaesst, liegt es je Frequenzband bei
etwa -92 dB, unter dem Boden von -80, ab dem das Spektrum ueberhaupt zaehlt.

Das Spektrum rechnet `core/spectrum.ts` selbst, statt es vom `AnalyserNode` zu
holen - dieselben Zahlen, aber nur so rechnen Pruefstand und Tests dasselbe wie
die App. Es kostet einen Bruchteil der Tonhoehenerkennung; die ganze Schleife
braucht etwa 0,4 ms je Bild, bei einem Bild alle 10 ms.

**Die Tonhoehe wird 100 ms nach dem Anschlag gefragt, ueber die neuesten 46
ms.** Warten, bis der neue Ton das Fenster fuer sich hat, und dann nur den
juengsten Teil ansehen. Das war ein zweiter Befund: mit weiterklingendem
Vorgaenger stehen im langen Fenster zwei Toene, und YIN findet dann die
Periode, die beide gemeinsam haben - bei einer kleinen Terz liegt die drei
Oktaven tiefer. Beim Fingerlegato, Daempfer 30 ms nach dem neuen Anschlag,
nennt das kurze Fenster 26 von 26 zweiten Toenen, das lange 16. Die drei
tiefsten Tasten reicht das kurze Fenster nicht; fuer sie wird das ganze
gefragt, breit gesucht, und die Antwort nur genommen, wenn sie unterhalb dessen
liegt, was das kurze haette finden koennen. Nur dort zu suchen waere die
Einengung, die schon einmal als falsch gemessen wurde.

Kommt der naechste Anschlag vor der Frage, wird sofort gefragt, und zwar ueber
das Fenster vor den letzten 30 ms - so weit zurueck kann der neue Ton schon
begonnen haben, wenn das Spektrum ihn bemerkt. Ohne diesen Schnitt nennt der
Test aus C5 und E5 ein C3: wieder die gemeinsame Periode.

### Nachgemessen

In `onset-lab.html`, alles durch `core/hearing.ts`:

| | vorher | jetzt |
|---|---|---|
| Einzelton aus der Stille | 3/30 | 27/30 |
| Legato, Daempfer nach 30 ms, 600 / 300 / 150 ms | - | 26 / 26 / 26 |
| Legato, Daempfer nach 80 ms, 300 / 150 ms | - | 23 / 18 |
| Legato mit Pedal, 600 / 300 / 150 ms | 3 / 0 / 0 von 26 | 21 / 12 / 4 |
| Tonwiederholung, 600 / 300 ms | 3 / 1 von 14 | 14 / 14 |
| Lauf auf- und abwaerts, 300 und 150 ms | - | 8/8 in allen vier |
| ueberzaehlige Anschlaege | 0 | 0 |

Die drei, die aus der Stille fehlen, sind die obersten drei Tasten, weit ueber
dem Repertoire. Die Antwort kommt etwa 110 ms nach dem Anschlag.

Und durch die echte App, mit einem nachgebauten Mikrofon, das Aufnahmen
abspielt: C-Dur ueber eine Oktave, Hand nach Hand angeschlagen, 16 von 16. Die
Wiedergabe laeuft danach unveraendert bis zum Ende. Der grep auf die
Audio-Sitzung findet dieselben erlaubten Stellen wie vorher.

### Was offen bleibt, ehrlich

**Legato mit Pedal** ist ein Akkord, solange der alte Ton klingt: 12 von 26 im
besten Fall, gleich wie gefragt wird. Das ist Stufe 2.

**Beide Haende zugleich** ebenso - und das betrifft alles in der App, denn jede
Uebung und jedes Stueck ist zweihaendig. Das stand anders in `CLAUDE.md` ("deckt
jede Uebung des Generators ab") und war falsch. Beim Test mit beiden Haenden,
die Linke noch klingend, als die Rechte anschlug, blieb die Markierung auf dem
zweiten Schritt stehen und wurde rot. Beschlossen: Haende getrennt ueben, als
naechster Schritt.

**Das Anschlagsprotokoll** nennt die erwarteten Toene, was die App sonst nie
tut. Deshalb ist es aus, wenn die App startet, und nur zur Fehlersuche da. Eine
schwarze Taste heisst dort "D♯4/E♭4": gehoert wird eine Taste, keine Note, und
eine Frequenz hat keine Schreibweise.

Und weiterhin: ein echtes Instrument hat das Mikrofon nie gehoert.
Lautsprecher und Hall eines Digitalpianos machen das Legato eher schwerer als
die Aufnahmen.

## Was der Matcher verlangt: eine Hand, und eine Bindung nur einmal (24.09.2026)

Zwei Entscheidungen, die beide dieselbe Frage beantworten - was an einem
Schritt angeschlagen werden muss -, und deshalb eine Regel:
`demandedPitches` in `core/score.ts`. Matcher und Taktliste benutzen sie
beide, damit die Taktliste keinen Takt anbietet, in dem die gewaehlte Hand
nichts zu tun hat.

### Haende getrennt

Aufgefallen beim Pruefen des Mikrofons: jede Uebung des Generators und jedes
Stueck ist zweihaendig, jeder Schritt also ein Akkord. Mit beiden Haenden blieb
die Markierung schon beim zweiten Schritt haengen. Ein Schalter in der
Kopfzeile - beide, rechte, linke Hand, ein Tipp schaltet weiter - und die andere
Hand wird nicht mehr verlangt. In der Kopfzeile und nicht in den
Einstellungen, weil beim Einstudieren staendig gewechselt wird.

Rechts heisst oberes System, links alles darunter. Das ist die Antwort der
Notation, nicht der Anatomie: eine Note, die ins andere System hinuebergeschrieben
ist, folgt dem System. Geuebt wird aber Lesen, und gelesen wird das System.

Ein Ton der anderen Hand, der an dieser Stelle steht, wird durchgelassen statt
rot gewertet: er ist nicht verlangt, aber auch kein Lesefehler. Ein Ton, der
hier nirgends steht, bleibt falsch.

Nachgemessen durch die echte App, mit Aufnahmen statt Mikrofon: C-Dur ueber
eine Oktave auf und ab im Legato, 15 von 15 mit der rechten Hand, 15 von 15 mit
der linken.

### Gebundene Toene

Eine Bindung ist ein Klang. Sie noch einmal anzuschlagen ist am Klavier hoerbar
etwas anderes, und mit dem Mikrofon koennte die App es nicht einmal verlangen:
eine gehaltene Taste macht keinen neuen Anschlag. Der Matcher verlangt den Ton
jetzt nur dort, wo er angeschlagen wird; ein Schritt, der nur aus gehaltenen
Toenen besteht, wird uebergangen wie eine Pause.

Wer den gebundenen Ton trotzdem noch einmal anschlaegt, sieht rot. Beschlossen,
weil die Bindung zu sehen zum Notenlesen gehoert und sie zu uebersehen genau
die Art Fehler ist, fuer die das Rot da ist.

Die Ausnahme ist der Einstieg mitten in einer Bindung - per Antippen, per
Taktwahl, oder wo eine vorgespielte Stelle aufhoerte. Dann klingt noch nichts,
und wer dort einsetzt, schlaegt den Ton an. Der Matcher merkt sich dafuer, ob
die Position gesetzt oder erspielt wurde.

## Ein Service Worker gegen den schwarzen Bildschirm (24.09.2026)

Jeder Build benennt seinen Code nach dem Inhalt, und GitHub Pages loescht bei
jedem Deploy die alten Dateien. Eine App vom Home-Bildschirm, die das
`index.html` von gestern behalten hat, fragt dann nach Code, den es nicht mehr
gibt - React startet nie, und uebrig bleibt die Hintergrundfarbe.

`public/sw.js` hat drei Regeln, eine je Art von Datei:

- **Seiten zuerst aus dem Netz.** Nur das neueste `index.html` nennt den
  richtigen Code. Das gespeicherte ist nur die Antwort, wenn es gar kein Netz
  gibt.
- **Code zuerst aus dem Speicher.** Eine gehashte Datei aendert sich unter
  ihrem Namen nie. Was keine gespeicherte Seite mehr nennt, wird geloescht,
  sonst liesse jeder Deploy anderthalb Megabyte mehr auf dem Geraet.
- **Aufnahmen und Noten zuerst aus dem Speicher**, und die dreissig Aufnahmen
  gleich bei der Installation - beschlossen, weil 1,9 MB wenig ist und dann auch
  die erste Wiedergabe ohne Netz geht. Einzeln und mit Fehlertoleranz geholt:
  eine Aufnahme, die nicht ankommt, darf den Service Worker nicht aufhalten.

Reines JavaScript in `public/` und nicht TypeScript in `src/`: er muss an einer
festen Adresse ueber dem Code liegen, den er ausliefert, ohne Hash im Namen.
Registriert nur im veroeffentlichten Build; im Entwicklungsserver saesse er
zwischen Browser und Vite und lieferte alten Code an eine Seite, die gerade
bearbeitet wird.

### Nachgemessen

`vite preview` taugte dafuer nicht: er beantwortet Skripte mit dem Header
`Sec-Fetch-Dest: script` mit 404, auch ganz ohne Service Worker. Stattdessen
ein kleiner statischer Server, der sich wie Pages verhaelt. Damit:

- Installiert, steuert die Seite, 30 Aufnahmen im Speicher.
- Server aus, neu geladen: die App startet, das Menuett oeffnet sich und
  spielt, Takt 2 bis 5 ohne Fehler.
- Deploy nachgestellt, der Code umbenannt und die alte Datei geloescht wie bei
  Pages: die App laedt den neuen Code, und der alte ist aus dem Speicher
  verschwunden.

### Was offen bleibt

Auf dem iPad und vom Home-Bildschirm ist er ungetestet. Und ein Geraet, das
noch ein `index.html` von vor seiner Zeit haelt, kann beim ersten Start nach
diesem Deploy ein letztes Mal schwarz bleiben - einmal nach unten ziehen, dann
ist es vorbei.

## Wieder aufgenommen: zuerst ans Instrument (22.10.2026)

Nach vier Wochen Pause. Die App laeuft unveraendert, veroeffentlicht wie
lokal, 259 Tests gruen. Der Vorversuch zur iOS-Huelle vom 24.09. steht auf dem
Branch `ios-spike` und ist nicht auf `main`.

### Beschlossen

**Zuerst eine Testrunde am Klavier, mit dem iPad.** Die Checkliste steht in
`docs/TESTRUNDE.md`. Jede Zahl zum Mikrofon stammt bisher vom Pruefstand, aus
Aufnahmen; ein echtes Instrument hat es nie gehoert. Davon haengen beide
grossen naechsten Schritte ab, die Akkorde ebenso wie die native App. Offen
sind ausserdem die drei Audio-Punkte, die nur das iPad pruefen kann, der
Service Worker auf dem Geraet und das Mikrofon vom Home-Bildschirm. Das alles
geht in eine Runde statt in sechs einzelne Rueckmeldungen.

**Beide Instrumente zaehlen gleich.** Felix uebt etwa gleich viel am Kawai und
am akustischen Klavier. Auf Dauer braucht es deshalb beides: MIDI fuer das
Kawai, weil es exakt ist und beide Haende und das Pedal kennt, und das
Mikrofon fuer das akustische Klavier, weil es dort keinen anderen Weg gibt.
Die Testrunde laeuft an beiden, mit denselben Durchgaengen, damit sich die
Zahlen vergleichen lassen.

**Das Apple-Developer-Konto erst nach der Testrunde.** Bevor Geld ausgegeben
wird, soll feststehen, wie weit das Mikrofon in Safari traegt. Das ist
zugleich der Vergleichsstand fuer die Huelle: dort verhaelt sich Audio anders,
und die sechs Punkte gelten neu.

**Akkorde ueber das Mikrofon danach**, je nachdem, was die Runde zeigt.

### Aufgeraeumt

Auf `main` lag noch ein Ordner `ios/`, von Git nicht verfolgt: Dateien, die
Capacitor beim Abgleich hineinkopiert und die auf dem Branch eine eigene
`.gitignore` ausschliesst. Beim Wechsel zurueck auf `main` ging die
`.gitignore` mit, die Kopien blieben liegen, und `npx oxlint` meldete
Warnungen aus gebautem Code. Geloescht; `npx cap sync` auf dem Branch erzeugt
sie neu.

Der Kopf dieser Datei und `CLAUDE.md` sagten auf `main` noch "nativ
gestrichen". Der Vorversuch hatte das nur auf seinem eigenen Branch
berichtigt, jetzt steht es auch hier richtig.

### Was die anderen Apps machen, und was davon passt

Verglichen mit Simply Piano, Yousician, Flowkey und Skoove, dazu Sight Reading
Factory. Zuerst die Frage, wie sie "alle Toene perfekt" erkennen: gar nicht.
Perfekt ist es nur ueber MIDI - Simply Piano schreibt selbst, mit dem Kabel
komme man auf 100 %, wenn das Mikrofon Probleme macht, und alle vier bieten
MIDI an. Wie ihre Mikrofonerkennung arbeitet, veroeffentlicht keiner. Flowkeys
"Wait Mode" ist dasselbe Prinzip wie unseres: der erwartete Ton ist bekannt,
gefragt wird nur, ob er kam.

Uebernehmen, weil es das Lesen trainiert:

- **Eine Schleife ueber Takte**, wie bei Flowkey und Skoove. Stand seit Phase 4
  im Plan.
- **Endlos neues, gestuftes Material**, wie Sight Reading Factory es bei jedem
  Klick komponiert. Sieben Stuecke kennt man nach ein paar Wochen, und dann
  liest das Gedaechtnis statt der Augen.
- **Ein Tempo-Modus**, in dem ein Fehler nicht anhaelt. Blattspiel heisst
  weiterspielen und vorauslesen; der Warte-Modus trainiert nur das Finden.
  Beschlossen, als zweiter Modus neben dem bisherigen, ohne Punkte.
- **Eine Fehlerdiagnose**: welche Noten oft verwechselt werden, nur auf dem
  Geraet, als nuechterne Uebersicht und nicht als Verlauf zum Jagen.
  Beschlossen.

Nicht uebernehmen: Videos von Haenden, Begleitband, Pop-Bibliothek, Sterne
und Streaks. Nichts davon trainiert Lesen.

### Schwachstellen, die dabei auffielen

1. `MidiInput.ts` ist seit dem 22.09. fertig und nirgends angeschlossen. Am
   Rechner laesst sich die App mit dem Kawai nicht spielen.
2. Das Mikrofon mit "beide Haende" bleibt beim zweiten Schritt stehen, und nur
   der Text auf der Startkarte sagt warum.
3. Der groesste Knopf im Uebungsbild ist "richtigen Ton spielen", laut CSS ein
   Platzhalter. Das Mikrofon ist ein kleines Symbol ohne Beschriftung.
4. Ein Fehler faerbt die Markierung nur von gruen nach rot - fuer eine
   Rot-Gruen-Schwaeche, rund 8 % der Maenner, kein Signal.
5. Der Rhythmus zaehlt nirgends.
6. `App.tsx` hat 1702 Zeilen, ein Fuenftel des ganzen Codes, und keinen Test.

### Beschlossen: das Mikrofon fuer beide Haende

**Kein Geld, also keine native App.** Das Apple-Konto entfaellt vorerst.

**Der Schwerpunkt ist die Erkennung beider Haende ueber das Mikrofon.** Am
akustischen Klavier gibt es keinen anderen Weg, und das iPad braucht dann
nichts als Safari. Perfekt schafft das keine der grossen Apps; das Ziel ist,
dass die App nie luegt.

**Erst Basic Pitch messen, dann selbst bauen.** Spotifys Modell erkennt
mehrere Toene gleichzeitig, laeuft im Browser und steht unter Apache 2.0. Ob
es auf dem iPad schnell genug ist und ob es die Klaenge zweier Haende
auseinanderhaelt, ist nirgends belegt. Ein Pruefstand misst beides, bevor
wochenlang Spektralvorlagen von Hand entstehen.

**MIDI wird trotzdem angeschlossen, als Messlatte.** Am Laptop koennen Chrome
und Edge Web MIDI, nur Safari nicht. Haengt das Kawai per Kabel am Laptop,
sagt MIDI genau, was gespielt wurde, waehrend das Mikrofon mithoert - so wird
die Erkennung am echten Instrument messbar statt nur an Aufnahmen. Ob ein
Laptop ans Kawai kommt, ist noch offen.

**Spaeter, in dieser Reihenfolge**: Tempo-Modus, Fehlerdiagnose, neues
Lesematerial. Kostenlos zu probieren bleibt der "Web MIDI Browser" aus dem App
Store, der Webseiten auf dem iPad MIDI gibt; er setzt nur voraus, dass
`MidiInput` angeschlossen ist.

## Basic Pitch nachgemessen: kein Weg zu zwei Haenden (22.10.2026)

Die Frage: Kann Spotifys Basic Pitch, was der einstimmige Detektor nicht kann
- zwei Haende zugleich hoeren -, schnell genug, und ohne zu luegen?

### Der Pruefstand

`chord-lab.html`, neben `onset-lab.html`. Die Klaenge entstehen aus den
dreissig Aufnahmen, wie `SampledPiano` sie spielt: die naechste Aufnahme, um
hoechstens einen Halbton verschoben. Gefragt wird das Modell, wie die App es
fragen wuerde: einmal je Anschlag, ueber die zwei Sekunden, die 80, 120 oder
250 ms nach dem Anschlag enden. Die Faelle: alle 88 Tasten einzeln, 120
zufaellige Paare aus linker und rechter Hand, 48 Oktaven und Doppeloktaven, 24
Dreiklaenge mit Basston, und je 60 neue Klaenge ueber einem alten - mit Pedal
nach 300 und 600 ms, und im Legato.

Gezaehlt wird zweierlei. Was richtig gespielt wurde und angenommen wird. Und
was durchgewinkt wuerde, haette sich eine Hand verlesen: ein Ton um einen
Halbton oder eine Oktave daneben, ein vergessener Ton, einer zu viel. Das
Zweite ist die App, die luegt.

Uebernommen ist nur das Modell, 900 KB, Apache 2.0, in `lab/basic-pitch/`. Das
Paket haette TensorFlow.js 3 mitgebracht, 282 MB; geladen wird das Modell mit
TensorFlow.js 4, vier Teile als Entwicklungsabhaengigkeit. In der
veroeffentlichten App aendert sich nichts.

### Ein Fehler im Pruefstand, und wie er auffiel

Die ersten Laeufe gaben dem Modell 16 Fenster in einem Aufruf. Es nimmt das an
und liefert dann andere Zahlen: "angeschlagen" bis zu 0,20 daneben, "klingt"
nur noch 0,09 und 0,10 im Wechsel. Aufgefallen ist es, weil "klingt" auch fuer
gespielte Toene bei 0,09 lag - ein Messergebnis sieht anders aus. Spotifys
eigener Code ruft das Modell nur mit einem Fenster auf. Jetzt tut der
Pruefstand das auch und vergleicht bei jedem Lauf beides. Die Zahlen der
ersten Laeufe sind verworfen; die ersten, ernuechternden, waren also nicht
einmal richtig.

### Ergebnis

**Rechenzeit**: 160 bis 200 ms je Anschlag auf der eingebauten Grafik des
Laptops (Radeon 740M, WebGL), 3,7 bis 4,9 s ohne Grafik. Die Antwort kaeme
damit rund 300 ms nach dem Anschlag statt nach 110. Auf dem iPad ungemessen.

**Die Wartezeit ist fast gleichgueltig**: 80 ms nach dem Anschlag sind kaum
schlechter als 250.

**Allein, ohne Erwartung, taugt es nicht**: von 88 Einzeltoenen meldet es 22
genau richtig, von 120 Paaren keines. Es meldet die Obertoene als Toene.

**Warum**, 120 ms nach dem Anschlag, 10 %, Median, 90 %:

| | angeschlagen | klingt |
|---|---|---|
| Einzelton gespielt | 0,87 0,94 0,97 | 0,73 0,85 0,90 |
| die Oktave darueber, nicht gespielt | 0,21 0,70 0,89 | 0,11 0,17 0,51 |
| Oktave beider Haende, der obere Ton | 0,71 0,89 0,93 | 0,41 0,64 0,77 |
| zwei Haende, links + Oktave, nicht gespielt | 0,59 0,78 0,86 | 0,11 0,23 0,48 |

Fuer "angeschlagen" ist der Oberton fast so laut wie der gespielte Ton.
"Klingt" trennt besser, aber nicht sauber: der obere Ton einer gespielten
Oktave und der Oberton darunter ueberlappen.

**Mit Erwartung geprueft** - jede erwartete Taste angeschlagen und klingend,
sonst nichts Neues klingend, beide Schwellen 0,5 als beste Wahl aus einem
Raster -, 120 ms nach dem Anschlag:

| | angenommen | durchgewinkt |
|---|---|---|
| zwei Haende, je ein Ton | 96/120 | 24 von 2372 Verlesungen |
| Oktave und Doppeloktave | 35/48 | 12 von 864 |
| Dreiklang rechts, Basston links | 11/24 | 11 von 840 |
| neuer Klang ueber altem, Pedal | 48/60, 54/60 | 15 und 8 von 1194 |
| zusammen | **351/460** | **87 von 8360**, davon ein Ton zu viel 47 von 792 |

Keine Schwelle zwischen 0,3 und 0,6 kam ganz ohne Luege aus.

### Was das heisst

**Nicht uebernommen.** Ein Viertel der richtigen Anschlaege bliebe haengen,
beim Dreiklang mit Bass mehr als die Haelfte, und etwa jeder siebzehnte
zusaetzliche Ton ginge durch. Der einstimmige Weg schafft auf seinem
Pruefstand 26 von 26 im Legato, ohne Luege.

*Am selben Tag eingeschraenkt*, siehe den naechsten Abschnitt: das gilt fuer
die strenge Pruefung. Laesst man Obertoene erwarteter Tasten nicht als fremd
gelten und sagt dazu, was dann nicht mehr pruefbar ist, nimmt Basic Pitch 410
von 460 an.

Die Ursache liegt nicht am Modell allein. Ein Oberton und ein gespielter Ton
sind physikalisch fast dasselbe Signal, und auch ein Spitzenmodell nur fuer
Klavier (Kong u. a., 2020) nennt Oktavfehler als haeufigste Fehlerquelle. Ein
Modell, das das Instrument nicht kennt, kann an dieser Stelle nur raten. Ein
Verfahren, das es kennt, koennte vergleichen: wie stark ist die Oktave von C3
bei *diesem* Klavier, wenn nur C3 klingt?

Grenzen des Pruefstands: die Aufnahmen entstanden 12 cm ueber den Saiten, hell
und obertonreich, ohne Raum, in einer Anschlagstaerke. Am Instrument kann es
besser oder schlechter aussehen; besser als "nicht zu gebrauchen" muesste es
erst werden.

### Was offen bleibt

Drei Wege, noch nicht entschieden:

- **Ein Modell nur fuer Klavier**, etwa "Onsets and Velocities" (2023, rund 3,1
  Millionen Parameter, laut Paper echtzeitfaehig). Lizenz und Weg in den
  Browser sind ungeprueft. Der Pruefstand misst es mit wenig Umbau.
- **Eine eigene Pruefung mit Einmessung je Instrument**: jede Taste einmal
  aufnehmen, dann weiss die Pruefung, was ein Ton allein an Obertoenen
  mitbringt. Am Kawai sagt MIDI beim Einmessen, welche Taste klang.
- **Eine Mischung**: Basic Pitch schlaegt vor, die eigene Pruefung entscheidet
  dort, wo ein erwarteter Ton auf dem Oberton eines anderen liegt.

## Onsets and Velocities, und eine ehrlichere Pruefung (22.10.2026)

Der zweite Kandidat: "Onsets and Velocities" (Fernandez 2023), ein Modell nur
fuer Klavier, trainiert auf MAESTRO, laut Paper echtzeitfaehig.

### Erst die Lizenz

Code und Gewichte stehen unter der **GPL-3.0**; fuer die Gewichte gibt es
keine eigene Lizenz, sie liegen im selben Repository. In vorsichtiger Lesart
heisst das: lokal messen ist frei. Im oeffentlichen Repository waere es
Weitergabe, diese Dateien und der Pruefstand, der sie laedt, stuenden dann
unter der GPL. In der veroeffentlichten App muesste die ganze App unter die
GPL - das "All rights reserved" der README waere hinfaellig.

Beschlossen: **lokal messen, nichts davon ins Repository.** Ob die App unter
die GPL ginge, falls das Modell traegt, wird spaeter entschieden.

### Der Weg in den Browser

In einer eigenen Python-Umgebung das Original geladen, Spektrogramm und Netz
zusammen als eine ONNX-Datei exportiert - das Spektrum als Faltung mit einer
festen DFT-Basis, weil ONNX die STFT von torchaudio so nicht kennt - und gegen
das Original geprueft: das Log-Mel-Spektrogramm weicht um hoechstens 0,0007 dB
ab, die Anschlagswahrscheinlichkeiten um 0,000005, die ONNX-Datei von PyTorch
um 0,00003. Im Browser rechnet onnxruntime-web. Alles liegt in `lab/local/`,
das Git ignoriert.

Dafuer laedt `chord-lab.html` sein Modell jetzt austauschbar, `?model=` waehlt
es; Basic Pitch steckt in `lab/basic-pitch/model.js`. Gegengeprueft: der
umgebaute Pruefstand rechnet fuer Basic Pitch dieselben 351 von 460 wie vorher.

Nebenbei erklaert, warum das gestapelte Rechnen bei Basic Pitch falsch war: die
Konsole meldet `Texture total allocation size is too large`. Mehrere Fenster
sprengen die Texturgrenze der Grafik, und TensorFlow.js rechnet still mit
leeren Texturen weiter.

### Was es kann und was nicht

Gespielte Toene findet es lueckenlos, selbst das schwaechste Zehntel liegt bei
1,00. Aber es meldet mit voller Sicherheit Oktaven, die niemand gespielt hat:
in jedem zehnten Einzelton, gehaeuft in der kleinen Oktave, wo die linke Hand
spielt - bei zwei Haenden 31 von 66 linken Toenen zwischen C3 und H3. Mehr
Wartezeit hilft nicht; die Geister-Oktave bleibt bei 120, 250 und 600 ms.

Es braucht mehr Zeit nach dem Anschlag als Basic Pitch, seine Filter schauen in
der Zeit auch voraus: streng geprueft nimmt es nach 120 ms 106 von 460 an,
nach 250 ms 280, nach 600 ms 312.

### Die ehrlichere Pruefung

Bei beiden Modellen scheitert die strenge Pruefung an derselben Stelle: an
Obertoenen, die als fremde Toene zaehlen. Daher eine zweite Regel: was
Oktave, Duodezime oder Doppeloktave ueber einer erwarteten Taste liegt, gilt
nicht als fremd. Das ist nur ehrlich mit dem Preis dazu - ob ein solcher Ton
fehlt oder zu viel ist, kann diese Regel nicht mehr sagen. Der Pruefstand
fuehrt beides deshalb getrennt als "nicht pruefbar".

250 ms nach dem Anschlag, Schwellen fuer beide Modelle nach demselben Raster
gewaehlt:

| | Basic Pitch | Onsets and Velocities |
|---|---|---|
| zwei Haende, je ein Ton | 117/120 | 116/120 |
| Oktave und Doppeloktave | 44/48 | 47/48 |
| Dreiklang rechts, Basston links | 13/24 | 23/24 |
| neuer Klang ueber altem, Pedal 300 / 600 ms | 52/60, 57/60 | 59/60, 60/60 |
| Legato | 58/60 | 57/60 |
| **zusammen angenommen** | **410/460** | **437/460** |
| um einen Halbton daneben, durchgewinkt | 0/1756 | 0/1756 |
| um eine Oktave daneben | 29/1630 | 43/1630 |
| anderer Ton vergessen | 3/1726 | 7/1726 |
| anderer Ton zu viel | 2/663 | 0/663 |
| Rechenzeit je Anschlag, Laptop | 90 ms, Grafik | 166 ms, Prozessor, ein Thread |
| Lizenz | Apache 2.0 | GPL-3.0 |

Nach 600 ms nimmt Onsets and Velocities 446 von 460 an.

Die Rechenzeit gilt nur bei sichtbarem Fenster: im Hintergrund gebremst
brauchte Basic Pitch bis zu einer Sekunde, und die 160 bis 200 ms aus dem
vorigen Abschnitt waren so gebremst. Bei Onsets and Velocities steckt darin
die Spektrumsrechnung als Filterbank, gut 350 Millionen Multiplikationen je
Fenster; eine FFT braeuchte davon einen Bruchteil. Auf dem iPad ist beides
ungemessen.

### Was das heisst

**Beide Modelle verwechseln nie einen Halbton** - 0 von 1756, bei jeder
Wartezeit und jeder Regel. Das ist der Fehler, um den es beim Notenlesen am
meisten geht: das falsche Vorzeichen, die Note eine Linie daneben.

**Beide sind an Oktaven und Duodezimen blind**, und keine Wartezeit behebt
das. Mit der ehrlicheren Regel geht ein Ton in der falschen Oktave in 2 bis 3 %
der Faelle durch, und ob bei einer Oktave der obere Ton fehlt oder zu viel ist,
laesst sich gar nicht sagen. In der Literatur ist das haeufig: die
Oktavbaesse der Mondscheinsonate waeren ungeprueft.

Onsets and Velocities ist bei Akkorden mit Bass deutlich besser, Basic Pitch
schneller und frei von der GPL-Frage.

Grenzen wie vorher: Aufnahmen 12 cm ueber den Saiten, ohne Raum, eine
Anschlagstaerke, und Klaenge, die einfach addiert sind. Ein echtes Instrument
hat keines der beiden gehoert.

### Was offen bleibt

- **Die Lizenzfrage**, falls Onsets and Velocities es werden soll.
- **Die Rechenzeit auf dem iPad**, fuer beide.
- **Die Oktaven.** Ein allgemeines Modell kann sie nicht, das ist jetzt zweimal
  gemessen. Was bleibt, ist die Einmessung je Instrument: wie stark ist die
  Oktave von C3 bei *diesem* Klavier, wenn nur C3 klingt.

## Eine Zeitmessung fuer das iPad (22.10.2026)

Beide Modelle sind am Laptop gemessen, keines auf dem Geraet, fuer das die App
ist. `model-test.html` holt das nach und ist dafuer **veroeffentlicht**: das
iPad erreicht nur eine oeffentliche Adresse. Deshalb nur Basic Pitch; Onsets
and Velocities darf wegen der GPL nicht auf die Seite. Das Modell liegt dafuer
jetzt in `public/models/basic-pitch/`, mit Lizenz und Herkunft; die App laedt
es nie, und der Service Worker laesst es in Ruhe.

Die Seite misst je Rechenweg, den TensorFlow.js auf dem Geraet findet -
WebGPU, WebGL, WebAssembly - drei Dinge:

- **die Rechenzeit je Anschlag**, Median aus zwoelf Laeufen, und den ersten
  Aufruf getrennt, den die App einmal beim Start zahlen wuerde;
- **ob richtig gerechnet wird**: jeder Weg gegen die exakte Rechnung auf dem
  Prozessor. Safari rechnet auf der Grafik teils mit halber Genauigkeit, und
  ein Modell, das schnell Falsches sagt, waere schlimmer als ein langsames;
- **wie lange die Seite am Stueck blockiert ist**. Die Mikrofonschleife laeuft
  im selben Thread alle 10 ms; was laenger blockiert, kostet sie Bilder.

Eingabe ist ein gerechneter Klang, C3 links, E4 und G4 rechts, keine
dekodierte Aufnahme - jeder Browser dekodiert MP3 ein wenig anders, und der
Vergleich soll nur die Rechnung pruefen.

Am Laptop, auf der veroeffentlichten Seite und mit sichtbarem Fenster: WebGPU
27 ms je Anschlag, WebGL 107, WebAssembly 135. Alle drei stimmen mit der
exakten Rechnung ueberein. Und etwas, das vorher keiner gefragt hatte:
WebAssembly blockiert die Seite so lange, wie es rechnet, bis 142 ms am Stueck.
In der App muesste es in einen eigenen Thread, einen Web Worker; WebGPU und
WebGL blockieren 10 bis 12 ms.

Im Hintergrund sieht das voellig anders aus - derselbe Laptop, das Fenster
verdeckt: WebGPU 276 ms, WebGL 802, WebAssembly 108. Die Grafik wird dann
gedrosselt, der Prozessor nicht. Auf dem iPad heisst das: Seite offen lassen,
sonst misst sie die Drosselung.

Nebenwirkung im Build: mit einer dritten Seite lagert Rolldown eine kleine
gemeinsame Laufzeit aus, der Code der App heisst danach anders und ist 34
Bytes groesser. Inhaltlich unveraendert, geprueft auf der veroeffentlichten
Seite: der Service Worker holt nach dem Deploy den neuen Code, das Menuett
oeffnet sich, keine Fehler. TensorFlow.js steht jetzt unter den Abhaengigkeiten statt unter den
Entwicklungsabhaengigkeiten, weil eine veroeffentlichte Seite es braucht.

Die Messung selbst steht als Teil D in `docs/TESTRUNDE.md` und braucht kein
Klavier.

## Was "fertig" heisst (10.11.2026)

Knapp drei Wochen Pause, der Stand unveraendert: 259 Tests gruen, der letzte
Deploy vom 22.10. durchgelaufen. Die Testrunde ist noch nicht gelaufen, jede
Zahl zum Mikrofon stammt weiter vom Pruefstand.

Felix will das Projekt fertig bringen. Dafuer braucht "fertig" eine Grenze:
was dazugehoert, und woran man merkt, dass es erreicht ist. Sonst fehlt immer
noch etwas Sinnvolles, und das Ende kommt nie.

### Beschlossen

**Beide Haende ueber das Mikrofon gehoeren dazu.** Damit liegt der teuerste
Teil, und der mit dem offensten Ausgang, innerhalb der Grenze. Ehrlich dazu:
zwei Modelle sind gemessen, beide verwechseln nie einen Halbton, und beide
sind an Oktaven blind (Abschnitte vom 22.10.). Was bleibt, ist die Einmessung
je Instrument, so wie Phase 3 sie von Anfang an vorsah: "harmonische Vorlagen
der erwarteten Toene". Das sind Wochen, und ob es traegt, zeigt erst ein
echtes Klavier.

**Dazu zwei Lesefunktionen: die Takt-Schleife und der Tempo-Modus.** Beide
trainieren das Lesen, beide sind seit dem 22.10. beschlossen. Die
Fehlerdiagnose und endlos neues Lesematerial gehoeren nicht zu "fertig". Sie
bleiben im Plan fuer danach.

### Klargestellt

Am 22.10. stand zum Apple-Konto an zwei Stellen Verschiedenes: erst "nach der
Testrunde entscheiden", weiter unten "kein Geld, entfaellt vorerst". Das
Zweite gilt, und es passt zum Beschluss oben: hoert das Mikrofon beide Haende,
braucht das iPad nichts als Safari. Kopf dieser Datei und `CLAUDE.md` sagen
jetzt dasselbe.

### Woran "beide Haende gehen" gemessen wird

Ein Ziel, das erst nach der Messung festgelegt wird, landet dort, wo die
Zahlen gerade sind. Deshalb jetzt, vor der ersten Messung am Instrument, als
Vorschlag:

- **Ein Halbton daneben geht nie durch.** Das ist der Fehler, um den es beim
  Lesen geht: das vergessene Vorzeichen, die Note eine Linie daneben. Am
  Pruefstand schaffen das heute beide Modelle, 0 von 1756.
- **Mindestens 95 von 100 richtig gespielten Anschlaegen beider Haende werden
  angenommen**, an beiden Instrumenten. Am Pruefstand liegt Basic Pitch bei
  89, Onsets and Velocities bei 95.
- **Ein Ton in der falschen Oktave geht seltener durch als heute am
  Pruefstand**, wo es 2 bis 3 von 100 sind. Und wo die App eine Oktave nicht
  pruefen kann, weiss sie es und sagt es im Anschlagsprotokoll, statt zu
  raten.
- **Die Antwort kommt spaetestens 300 ms nach dem Anschlag**, auf dem iPad.
  Basic Pitch wartet 250 ms und rechnet am Laptop 27; das iPad ist
  ungemessen, das klaert Teil D der Testrunde.

Gemessen wird am echten Instrument, am Kawai mit MIDI als Messlatte.

### Reihenfolge

1. **Die Testrunde**, `docs/TESTRUNDE.md`, bei Felix. Teil D geht sofort und
   ohne Klavier.
2. **MIDI anschliessen.** `MidiInput` ist seit dem 22.09. fertig und haengt
   nirgends; Phase 2 sagte damals, danach sei die App "funktional
   vollstaendig". Danach spielt das Kawai die App am Laptop beidhaendig, in
   Chrome oder Edge, und am iPad vielleicht ueber den "Web MIDI Browser" aus
   dem App Store. Vor allem aber wird MIDI die Messlatte fuer Schritt 6: was
   das Mikrofon hoert, steht neben dem, was wirklich gespielt wurde. Ob der
   Firmenlaptop ans Kawai kommt, ist noch offen.
3. **Aufraeumen vor dem Ausbau.** Der Platzhalterknopf "richtigen Ton spielen"
   weicht dem Mikrofon, ein Fehler zeigt sich nicht nur in Farbe, und
   `App.tsx` wird geteilt, bevor Schleife und Tempo-Modus dazukommen: 1702
   Zeilen ohne Test sollen nicht weiter wachsen.
4. **Die Takt-Schleife.**
5. **Der Tempo-Modus.** Hier zaehlt zum ersten Mal der Rhythmus, also braucht
   es eine Regel, wann eine Note als verpasst gilt. Eigener Entwurf vorher.
6. **Beide Haende ueber das Mikrofon.** Nach der Testrunde, mit Aufnahmen vom
   echten Instrument statt nur vom Pruefstand. Vermutlich eine Mischung: ein
   Modell schlaegt vor, eine Pruefung, die das Instrument kennt, entscheidet
   an den Oktaven. Eigener Entwurf, sobald die Zahlen vom Instrument da sind.
   Die GPL-Frage kommt nur zurueck, falls Basic Pitch dafuer nicht reicht.

Die Schritte 2 bis 5 haengen nicht an der Testrunde und laufen neben ihr her.
Schritt 6 ist der lange.

## MIDI angeschlossen (10.11.2026)

Schritt 2 aus dem Abschnitt davor. `MidiInput` lag seit dem 22.09. fertig da
und hing nirgends.

### Was jetzt geht

Unten neben dem Mikrofon sitzt ein Klaviatur-Symbol, aber nur, wo der Browser
Web MIDI kennt: am Rechner Chrome und Edge, in Safari nie. Ein Tippen fragt
nach dem Zugriff und uebergibt der Engine das Keyboard. Beide Haende gehen
zugleich, denn ein Tastendruck ist eine Tatsache, und ein Akkord sind mehrere
davon. Der Matcher konnte das seit Phase 2, er hat nur nie einen Akkord
bekommen.

### Entschieden, und warum

- **Immer nur eine Eingabe.** Am Kawai mit offenem Mikrofon kaeme jeder Ton
  zweimal an: ueber das Kabel, und eine Zehntelsekunde spaeter aus den
  Lautsprechern des Kawai. Bis dahin steht die Markierung schon beim naechsten
  Ton, und der zweite waere falsch. Deshalb schaltet jedes das andere ab. Fuer
  Schritt 6, wo MIDI das Mikrofon messen soll, braucht es beide zugleich, aber
  auf einem Pruefstand und nicht in der App.
- **MIDI bleibt beim Vorspielen an**, anders als das Mikrofon. Es haelt keine
  Audio-Sitzung, also gibt es nichts, worum die beiden streiten koennten.
  Tasten waehrend des Vorspielens werden ueberhoert statt bewertet; die
  Markierung gehoert dann der Wiedergabe.
- **Auch der Weg ueber die Startseite laesst es an.** Wer am Kawai sitzt,
  wechselt Stuecke, nicht die Eingabe.
- **Aus- und Einschalten wird bemerkt.** Wird das Kawai aus- und wieder
  eingeschaltet oder das Kabel gezogen, kommt es als neue Verbindung zurueck.
  Der Adapter haengt sich dann neu an, und solange nichts verbunden ist, sagt
  die App das.
- **Beim Ausschalten wird das Geraet freigegeben.** Unter Windows kann ein
  MIDI-Anschluss, den ein Programm offen haelt, fuer alle anderen gesperrt
  sein.
- **Kein Einschalten von selbst.** Der Browser fragt beim ersten Mal nach dem
  Zugriff, und eine Frage, die ungefragt beim Oeffnen der Seite kommt, ist
  schlechter als ein Tippen.

### Geprueft

Zehn neue Tests fuer den Adapter, gegen ein nachgestelltes Web MIDI. Sie
pruefen, welche Bytes als Anschlag zaehlen: Note-on mit Anschlagstaerke null
ist das Loslassen, so beendet das Kawai seine Toene, und Pedal, Pitch Bend und
Active Sensing zaehlen nicht. Dazu ein aus- und wieder eingeschaltetes
Keyboard, ein zweites, das spaeter dazukommt, die Freigabe beim Ausschalten,
und ein Ausschalten, waehrend der Browser noch nach dem Zugriff fragt. 269
Tests.

In der App, im eingebauten Browser mit einem nachgestellten Kawai, Tonleiter
C-Dur, beide Haende parallel:

- Die rechte Hand allein schiebt nicht weiter, erst mit der linken.
- Ein Akkord aus beiden Haenden schiebt weiter.
- Ein F statt E wird rot und bleibt stehen. Das richtige E danach nimmt das
  Rot weg und geht weiter.
- Loslassen und Pedal aendern nichts.
- Kabel gezogen: ein Hinweis erscheint, Tasten gehen ins Leere. Wieder
  angesteckt: der Hinweis verschwindet, und es geht weiter.
- Waehrend des Vorspielens bleibt MIDI an, und ein falscher Ton bleibt
  folgenlos.
- Das Mikrofon einschalten schaltet MIDI ab und gibt den Anschluss frei.
- Keine Fehler in der Konsole.

Am echten Kawai ist das ungeprueft. Dafuer gibt es jetzt Teil E der
Testrunde, am Laptop und, ohne Geld, am iPad ueber den "Web MIDI Browser".

## Aufgeraeumt vor dem Ausbau (11.11.2026)

Schritt 3 aus dem Abschnitt vom 10.11. Drei Dinge, vorher abgestimmt und dann
in einem Zug gebaut, mit der Liste unten als Probe.

### Die Platzhalter sind weg

Der groesste Knopf im Uebungsbild war "richtigen Ton spielen", ein Platzhalter
aus der Zeit vor jedem Instrument. Jetzt haben **Mikrofon** und **MIDI** den
Platz, beschriftet. Der Knopf mit dem Kreuz, der einen falschen Ton spielte,
ist weg; er war nur ein Testwerkzeug.

Geblieben ist ein kleiner Pfeil **weiter**, genau wie die Leertaste: zum
Mitlesen ohne Instrument, die Noten im Kopf benennen und weiter. Er geht jetzt
ueber einen ganzen Akkord auf einmal. Vorher brauchte ein Akkord beider Haende
zwei Tipper, je einen fuer jeden Ton. Fuer einen Platzhalter war das egal, fuer
das Mitlesen ist es falsch. Er nimmt denselben Weg wie jede Taste, durch den
Matcher, und erfindet nichts dazu.

### Ein Fehler zeigt sich nicht nur in Farbe

Bisher wurde die Markierung bei einem Fehler nur von gruen nach rot gefaerbt.
Wer Rot und Gruen nicht unterscheidet, etwa jeder zwoelfte Mann, sah davon
nichts. Jetzt kommt zur Farbe zweierlei dazu:

- **Eine Schraffur**, solange der Fehler steht. Sie ist eine Form statt einer
  Farbe, eine Maske ueber dem Bild, das OSMD fuer die Markierung zeichnet.
- **Ein kurzes Rucken** bei jedem falschen Ton. Bewegung faellt aus dem
  Augenwinkel auf, wenn der Blick schon bei der naechsten Note ist. Wer in den
  Systemeinstellungen weniger Bewegung verlangt, bekommt nur die Schraffur.

Das Rucken laeuft ueber die CSS-Eigenschaft `translate` und nicht ueber
`transform`, denn `transform` streckt die Markierung schon auf die Hoehe des
Systems. Und weil eine Klasse, die stehen bleibt, ihre Animation nicht noch
einmal abspielt, gibt es sie zweimal unter zwei Namen. Der Zaehler der Fehler
wechselt mit jedem falschen Ton zwischen beiden, so ruckt auch der zweite
falsche Ton in Folge.

Die erwartete Note bleibt ungenannt, wie bisher.

Nebenbei: Steht das Mikrofon an und "beide Haende" ist gewaehlt, sagt die App
jetzt selbst, dass es eine Hand zur Zeit braucht. Vorher blieb die Markierung
am ersten Akkord einfach stehen, und nur die Startkarte erklaerte warum.

### App.tsx ist geteilt

Von 1813 Zeilen auf 321. Die Datei verdrahtet jetzt nur noch.

**Was entscheidet, ging nach `core` und hat Tests bekommen**, 13 neue:

- `exerciseKey` und `parseExerciseKey`: wie eine Uebung als kurzer Text das
  Neuladen ueberlebt. Gelesen wird jetzt streng: nur angebotene Tonarten, eine
  bis vier Oktaven, bekannte Woerter. Vorher wurde ein fremder Schluessel aus
  dem Speicher einfach durchgereicht. Schluessel aelterer Versionen oeffnen
  dieselbe Uebung wie vorher, das prueft ein eigener Test.
- `MAJOR_KEYS` und `MINOR_KEYS`, die angebotenen Tonarten im Quintenzirkel. Der
  Test prueft, dass jede Molltonart neben ihrer Dur-Parallele steht, und nennt
  die eine Ausnahme: neben Fis-Dur steht es-Moll, die Parallele von Ges-Dur. Das
  strenge dis-Moll braeuchte als Leitton ein Cisis.
- `playableMeasures`: welche Takte die Taktliste anbietet.
- `keyLabel`: der Name einer Taste im Anschlagsprotokoll, bei einer schwarzen
  beide ("C♯4/D♭4"), weil eine Frequenz keine Schreibweise kennt.
- `sameKey`: Fis-Dur und Ges-Dur sind zwei Tonarten, auch wenn sie gleich
  klingen.

**Das OSMD-Wissen ging in den Adapter.** `CLAUDE.md` sagte schon lange,
`osmdScore.ts` sei die einzige Datei, die OSMD von innen kennen darf. App.tsx
hielt sich nicht daran: Cursor, Satzregeln, Scrollen. Jetzt gibt es dort die
Klasse `ScoreView`: Stueck laden, Groesse anpassen, Markierung auf einen
Schritt setzen. Wie sie dorthin kommt, weiss nur sie. Dabei wurden zwei
Funktionen zu einer: vorwaerts von der aktuellen Stelle weitergehen, sonst von
vorn. Vorher entschied jeder Aufrufer selbst, welche er braucht.

**Der Rest ist in `src/shell/`**, nach Aufgaben: `useScoreView` (das Notenbild
und die Stelle darin, also auch die Engine), `usePlayback`, `useInputs`
(Mikrofon und MIDI, immer nur eins), `usePieces`, dazu die Leisten und die
vier Panels als eigene Komponenten. Die Regeln, was zugleich laufen darf,
stehen jeweils neben dem, was sie schuetzen.

Eine Kleinigkeit, die der Linter dabei fand: Refs wurden waehrend des Renderns
beschrieben. In App.tsx hatte er es nie gemeldet, in den Hooks schon. Die
Werte werden jetzt in einem Effekt nachgefuehrt. Der Stand der Engine ist
echter State statt eines Zaehlers, der nur ein Neuzeichnen erzwang.

### Die Probe

Im eingebauten Browser, mit nachgestelltem Kawai und, fuer das Mikrofon, einem
stillen Audiostrom:

- Startseite, Uebung erzeugen, Panel schliesst sich und die Uebung steht.
- Weiter-Knopf und Leertaste: je ein ganzer Akkord.
- MIDI: rechte Hand allein schiebt nicht, falscher Ton schraffiert und ruckt,
  ein zweiter falscher ruckt erneut, der richtige raeumt beides weg.
- Antippen setzt die Stelle, Wischen nicht.
- Haende wechseln behaelt die Stelle, die Taktliste zeigt nur spielbare Takte,
  der Sprung landet.
- Vorspielen: die Markierung laeuft mit, Tasten werden waehrenddessen
  ueberhoert, der zweite Druck haelt an, die Stelle bleibt.
- Startseite und zurueck: die Karte bietet das Stueck an, die Stelle ist noch
  da, MIDI noch an.
- MIDI getrennt und wieder verbunden: der Hinweis kommt und geht.
- Mikrofon an schaltet MIDI ab; bei "beide Haende" kommt der Hinweis, bei
  einer Hand nicht. MIDI an schaltet das Mikrofon ab.
- Einstellungen: von Hand groesser schaltet die Anpassung ab, wieder an passt
  sie an. Fingersaetze aus erzeugt die Uebung neu. Das Protokoll erscheint.
- Neu laden: die Uebung von vorher wird angeboten und oeffnet sich mit
  Fingersaetzen.
- Eigene Datei: hinzufuegen oeffnet sie, entfernen faellt auf das Menuett
  zurueck.
- Mondscheinsonate: die Markierung ist ueber die Hilfslinien gestreckt, der
  Sprung in Takt 50 scrollt dorthin.
- Keine Fehler in der Konsole. 282 Tests, Typen, Lint, Build.

An der Audio-Sitzung hat sich nichts geaendert: `audioSession.ts` ist
unberuehrt, und die Pruefung mit grep zeigt dieselben zwei erlaubten Treffer.

## Die Takt-Schleife (11.11.2026)

Schritt 4 aus dem Abschnitt vom 10.11. Eine Spanne von Takten wird
wiederholt, bis sie sich liest.

### Abgestimmt

- **Gesetzt im Takt-Panel**: "↻ Schleife waehlen", dann den ersten und den
  letzten Takt antippen. Derselbe Takt zweimal wiederholt nur ihn. Oben steht
  dann "↻ 5–8", ein Tipp darauf fuehrt zurueck ins Panel, zum Aendern oder
  Aufheben. Das Waehlen ist ein eigener Modus: ausserhalb springt ein Tipp in
  den Takt, innerhalb markiert er, und so bedeutet ein Tipp immer nur eines.
- **Vorspielen** spielt innerhalb einer Schleife bis zu ihrem Ende, und danach
  steht die Markierung wieder an ihrem Anfang. Was gerade zu hoeren war, ist
  das, was als Naechstes gespielt wird.
- **Im Notenbild** sind die Takte der Schleife getoent, von Taktstrich zu
  Taktstrich.

Selbst entschieden: Gezaehlt werden die Durchgaenge nicht, das waere der
Anfang einer Punktetafel. Und die Schleife kommt mit der Stelle zurueck, wenn
man ueber die Startseite geht.

### Welcher Durchgang gemeint ist

Die Schritte folgen dem Weg, den ein Pianist spielt, mit allen
Wiederholungen. Ein Takt kann also zweimal vorkommen, und "Takt 15 bis 18"
ist nicht einfach jeder Schritt mit einer Taktzahl dazwischen. Im Menuett
wird Takt 1 bis 16 wiederholt: Wer 15 bis 18 uebt, meint 15, 16, 17, 18 und
nicht 15, 16, dann zurueck an den Anfang.

`loopSteps` in `core/score.ts` entscheidet das so: Eine Schleife beginnt mit
einem Durchgang durch den ersten Takt, bleibt in der Spanne, hoert vor dem
naechsten Durchgang durch den ersten Takt auf und endet mit dem letzten
Schritt des letzten Takts. Genommen wird der erste solche Durchgang, der den
letzten Takt ueberhaupt erreicht.

Die erste Fassung war einfacher, und ihr eigener Test hat sie widerlegt: Sie
nahm jede zusammenhaengende Strecke in der Spanne. Ist der erste Takt selbst
wiederholt, kaeme er dann am Umkehrpunkt zweimal hintereinander, und bei
einer ersten Klammer am Ende der Spanne gleich mit. Die Tests nennen jetzt
die Faelle: eine Wiederholung zurueck aus der Spanne hinaus, eine
Wiederholung innerhalb der Spanne, erste und zweite Klammer.

### Im Matcher

`setLoop` legt die Spanne fest und setzt die Stelle an ihren Anfang. Wer
nach dem letzten Ton der Schleife weiterspielt, landet wieder dort, so als
haette er hingetippt: Ein Bindebogen, der in die Schleife hineinreicht, wird
dort also verlangt, denn beim Neuanfang klingt noch nichts. Zurueck geht es
nur von innen. Wer hinter die Schleife tippt, spielt einfach weiter. "Von
vorn" heisst in einer Schleife: von ihrem Anfang. Die Haende zu wechseln
behaelt die Schleife, denn sie besteht aus Takten auf der Seite und haengt
nicht an einer Hand.

### Beim Vorspielen

`buildSchedule` nimmt einen letzten Schritt an. Dabei fiel etwas auf: Ein
Pedal, das ueber das Ende der Passage hinaus gehalten ist, liess die Toene in
den naechsten Takt hineinklingen. Es hebt sich jetzt dort, wo der naechste
Schritt begonnen haette. Das Pedal gehoert zur Musik, die man hoert.

### Der getoente Bereich

Die Kanten kommen aus OSMDs eigener Anordnung der Takte, nicht aus den Noten.
Vorher nachgemessen: Am Menuett liegt diese Geometrie hoechstens 0,8 px neben
den gezeichneten Taktstrichen, das ist die Breite des Strichs selbst. Der
Bereich liegt wie die Markierung hinter den Noten (OSMD zeichnet sie mit
`z-index: -1`) und vor ihr im Dokument, damit die Markierung ueber der
Toenung liegt. Nach jedem Neuzeichnen wird er neu gesetzt. Gemessen nach
einer Groessenaenderung von Hand und nach einer, die das Fenster selbst
ausgeloest hat: beide Kanten sitzen wieder auf den Strichen.

### Probe

23 neue Tests, 305 insgesamt. Im Browser:

- Mondscheinsonate, Schleife 3 bis 4: 24 Weiter-Tipper, das sind zwei Takte
  Triolen, dann zurueck auf den ersten Schritt von Takt 3.
- Vorspielen: etwa zehn Sekunden ueber Takt 3 und 4, nie in Takt 5, danach
  steht die Markierung am Anfang von Takt 3.
- "Von vorn" fuehrt an den Anfang der Schleife, die Haende zu wechseln
  behaelt sie, ueber die Startseite und zurueck sind Stelle und Schleife noch
  da.
- Aendern auf einen einzelnen Takt, Aufheben: Die Toenung verschwindet, und
  es geht ueber Takt 5 hinaus weiter. Ein anderes Stueck hat keine Schleife.
- Menuett, Schleife 15 bis 18 ueber die Wiederholung hinweg: 15, 16, 17, 18,
  dann wieder 15.
- Keine Fehler in der Konsole nach frischem Laden. Waehrend des Umbaus hatte
  der Hot-Reload eine falsche Reihenfolge der Hooks gemeldet, weil ein Effekt
  dazukam; das ist ein Artefakt des Neuladens im laufenden Betrieb.

Am Instrument ungeprueft, wie alles seit dem 22.10.

## Entwurf: der Tempo-Modus (11.11.2026)

Schritt 5 aus dem Abschnitt vom 10.11. Noch nicht gebaut, hier steht der
Entwurf, abgestimmt, mit den Regeln so genau, dass sie sich testen lassen.

Was er ist: Die Markierung laeuft im Tempo weiter, ob getroffen wird oder
nicht. Man liest voraus und spielt weiter, statt beim Fehler stehen zu
bleiben. So geht Blattspiel, und das uebt der Warte-Modus nicht.

### Abgestimmt

- **Ein Knopf "Im Tempo"** unten in der Leiste startet einen Durchlauf. Er
  zaehlt einen Takt sichtbar vor, dann laeuft die Markierung bis zum Ende des
  Stuecks, zum Ende der Schleife oder bis zum zweiten Druck. Danach ist wieder
  der Warte-Modus da. Es gibt keinen Modus, den man zurueckzustellen vergessen
  kann.
- **Das Tempo in Vierteln pro Minute**, voreingestellt 60, einstellbar in den
  Einstellungen und auf dem Knopf zu lesen. Tempowechsel im Stueck bleiben im
  Verhaeltnis: Gerechnet wird ein Faktor aus dem gewaehlten Tempo und dem
  notierten an der Startstelle, so wie beim Vorspielen. Prozente vom
  notierten Tempo taugen hier nicht, weil die notierten Tempi Konzerttempi
  sind; die Mondscheinsonate verlangt 180.
- **Zeichen an den Stellen, die nicht stimmten**: ✗ fuer falsch, ○ fuer
  verpasst. Eine Form statt einer Farbe, ohne Zahl und ohne Verlauf. Sie
  bleiben stehen, bis der naechste Durchlauf beginnt oder ins Notenbild
  getippt wird.
- **Der Rhythmus zaehlt grosszuegig**: Eine Stelle gilt, wenn ihre Toene in
  ihrem eigenen Zeitfenster kommen. Geuebt wird das Weiterspielen, nicht die
  Praezision. Strenger kann es spaeter werden.

### Selbst entschieden, und warum

- **Einzaehlen und Puls nur sichtbar.** Ton und Mikrofon koennen nicht
  zugleich das Geraet halten (`core/audioMode.ts`). Ein Klick ginge nur mit
  MIDI; vorerst keiner, damit beide Instrumente gleich ueben.
- **Gezaehlt wird ein Takt der Taktart an der Startstelle.** Dafuer bekommt
  das Notenmodell die Taktart, aus OSMD gelesen. Bisher kennt es sie nicht.
  Vier Schlaege fuer jeden Takt waeren vor einem Menuett im Dreivierteltakt
  falsch.
- **In einer Schleife** laeuft ein Durchgang bis zu ihrem Ende, dann ist
  Schluss, damit man die Zeichen ansehen kann.
- **Nach dem Durchlauf** steht die Markierung wieder an seinem Anfang: Der
  naechste Versuch beginnt an derselben Stelle, und die Zeichen stehen davor.
- **Ohne Instrument** startet kein Durchlauf. Ist weder Mikrofon noch MIDI
  an, sagt die App das, statt alles als verpasst zu markieren.
- **Die Markierung springt Stelle fuer Stelle**, wie beim Vorspielen; das ist
  erprobt. Gleitendes Scrollen kommt nur, falls das Vorauslesen leidet.

### Die Regeln

Gerechnet wird in Sekunden ab dem ersten Schlag nach dem Einzaehlen. Die
Zeitpunkte der Stellen kommen aus `buildSchedule`, derselben Rechnung wie
beim Vorspielen, mit Faktor und Schleifenende. Triolen, Tempowechsel und
Wiederholungen stimmen damit von selbst.

1. **Nur Stellen, an denen etwas verlangt ist, bekommen ein Fenster**, also
   was `demandedPitches` fuer die gewaehlten Haende liefert. An der ersten
   Stelle wird ein Bindebogen verlangt, wie beim Hineintippen.
2. **Das Fenster einer Stelle** reicht von kurz vor ihrem Zeitpunkt bis kurz
   vor dem der naechsten verlangten Stelle. "Kurz vor" heisst ein Viertel des
   Abstands zur vorigen Stelle, hoechstens 0,15 s. Die Fenster schliessen
   lueckenlos aneinander an, jeder Ton faellt also in genau eines. Ein Ton
   waehrend einer Pause zaehlt noch zur Stelle davor.
3. **Ein Ton im Fenster** ist richtig, wenn er dort verlangt ist. Er wird
   uebergangen, wenn ihn die andere Hand an dieser Stelle hat, waehrend nur
   eine geuebt wird, wie im Warte-Modus. Sonst ist er falsch.
4. **Das Urteil fuer die Stelle**: falsch, sobald ein falscher Ton im Fenster
   war, auch wenn die richtigen dazukamen. Getroffen, wenn alle verlangten
   Toene kamen. Sonst verpasst; ein halber Akkord ist also verpasst.
5. **Gefaellt wird es erst nach einer Nachfrist von 0,2 s nach dem
   Fenster**, denn das Mikrofon antwortet 0,1 s nach dem Anschlag, und ein
   rechtzeitiger Ton darf nicht als verpasst gelten, nur weil seine Antwort
   unterwegs war.

### Der eine Umbau im Fundament

Der Port `NoteInputSource` meldet heute als `time` die Millisekunden seit dem
Start der jeweiligen Quelle: Jede Eingabe hat ihre eigene Uhr. Fuer den Takt
braucht es eine gemeinsame. Kuenftig ist `time` der Zeitpunkt des
**Anschlags** auf der Uhr der Seite (`performance.now`):

- MIDI liefert den Zeitstempel des Ereignisses selbst, genauer als der
  Moment, in dem das Programm es bearbeitet.
- Das Mikrofon liefert den Moment des Anschlags, nicht den der Erkennung.
  Wie weit sein Zeitstempel hinter dem echten Anschlag liegt (Puffer,
  Eingangslatenz), ist ungemessen. Bei grosszuegigem Rhythmus ist das
  unkritisch, bei strengem waere es die erste Messung.

Der Warte-Modus schaut nicht auf die Zeit; fuer ihn aendert sich nichts.

### Wo es hingehoert

- `core/tempoRun.ts`, neu und rein: Fenster bauen, Toene einsortieren,
  Urteile faellen. Getestet mit erfundenen Zeiten, ohne Browser.
- Das Notenmodell bekommt die Taktart je Takt, `osmdScore.ts` liest sie.
- `ScoreView` zeichnet die Zeichen wie die Schleifentoenung: an der Stelle,
  ueber dem System, nach jedem Neuzeichnen neu.
- `shell/useTempoRun.ts` haelt die Uhr, das Einzaehlen und die Markierung;
  App.tsx leitet gespielte Toene waehrend eines Durchlaufs dorthin statt an
  den Matcher.

### Was danach weiter gelten muss

Der Warte-Modus Ton fuer Ton, das Vorspielen, Mikrofon und MIDI nie zugleich,
die Schleife, das Anschlagsprotokoll. Am Ton aendert sich nichts; die
sechs Audio-Punkte gelten nur, falls doch.

### Ehrlich dazu

Am Mikrofon ist der Tempo-Modus nur so gut wie die Erkennung: einstimmig,
also eine Hand, und mit Pedal hoert es am Pruefstand nur 12 von 26 Toenen.
Was es nicht hoert, erscheint als verpasst und ist von einem echten
Versaeumnis nicht zu unterscheiden. Mit MIDI gilt das nicht.

## Der Tempo-Modus, gebaut (11.11.2026)

Nach dem Entwurf von heute Vormittag, in einem Zug. Was davon abweicht oder
dazukam, steht hier.

### Was es geworden ist

- `core/tempoRun.ts` faellt die Urteile nach den fuenf Regeln des Entwurfs,
  mit 19 Tests, die die Regeln einzeln durchgehen: zu frueh, gerade noch
  frueh genug, spaet im eigenen Fenster, halber Akkord, fremder Ton neben dem
  richtigen, andere Hand, Pause, Bindebogen an der ersten Stelle und mitten
  im Stueck, Nachfrist fuer die spaete Antwort des Mikrofons.
- `core/pulse.ts` sagt, wo die Schlaege liegen. `timeline` in
  `core/playback.ts` rechnet sie in Sekunden um, und zwar mit derselben
  Rechnung wie die Noten. Schlag und Note an derselben Stelle der Partitur
  fallen deshalb auf dieselbe Sekunde, auch ueber einen Tempowechsel hinweg.
- Der Port meldet den Anschlag auf der Uhr der Seite. MIDI nimmt dafuer den
  Zeitstempel des Ereignisses, das Mikrofon den Moment des Anschlags.
- Der Knopf "Tempo 60" unten zaehlt ein und zeigt danach den laufenden
  Schlag, den Taktanfang groesser. Das Tempo stellt man in den Einstellungen
  ein.

### Wie gezaehlt wird

Der Entwurf sagte "ein Takt der Taktart". Das reicht nur fuer einen Einsatz
auf dem Taktanfang. Ein Pianist, der auf drei einsetzt, zaehlt einen ganzen
Takt und dann die Schlaege bis zum Einsatz: "1 2 3 4 | 1 2". So zaehlt die
App jetzt auch, und genauso vor einem Auftakt. Die Danse villageoise beginnt
mit einer Viertel im Dreivierteltakt; die Datei bestaetigt es, Takt 1 ist eine
Viertel lang. Die App zaehlt "1 2 3 | 1 2" und laesst auf drei einsetzen.

Zusammengesetzte Taktarten werden in punktierten Schlaegen gezaehlt: 6/8 in
zwei, 9/8 in drei, 12/8 in vier. So zaehlt ein Pianist und so schlaegt ein
Dirigent.

Ein Fund dabei: Die Datei der Mondscheinsonate zeichnet ¢, schreibt als Zahlen
aber 4/4. Beethoven hat alla breve notiert, und wer ¢ liest, zaehlt zwei
Halbe. OSMD legt das Zeichen nur in dem Takt ab, in dem die Taktart steht.
Der Adapter fuehrt es deshalb ueber die folgenden Takte mit: ¢ ueber einem
ganzen Takt heisst 2/2. Gegengeprueft: Die vier Stuecke in C (Praeludium,
Clementi, Mozart, Chopin) zaehlen weiter vier.

Waehrend des Durchlaufs liegt der Puls auf einem Raster aus Taktanfaengen.
Ein Takt, der kuerzer ist als seine Taktart, wird von hinten gezaehlt; ein
Takt, der zweimal hintereinander kommt, wie bei einer Wiederholung eines
einzelnen Takts, zaehlt zweimal.

### Probe

341 Tests, 36 davon neu. Im Browser mit nachgestelltem Kawai, Tonleiter C-Dur
beider Haende bei 60, also eine Sekunde je Viertel:

- Ohne Instrument startet nichts, die App sagt warum.
- Eingezaehlt wird "1 2 3 4" im Sekundenabstand, danach laeuft die
  Markierung im Tempo.
- Absichtlich gespielt: richtig, falscher Ton, nichts, halber Akkord, spaet im
  Fenster, etwas zu frueh, richtig mit fremdem Ton dazu. Ergebnis: ✗ ○ ○ an
  den drei Stellen dazwischen, ✗ an der letzten, nichts an den uebrigen.
  Genau wie geplant.
- Anhalten: Die Markierung steht wieder am Anfang, die Zeichen bleiben. Sie
  ueberstehen eine Groessenaenderung, ein neuer Durchlauf raeumt sie weg,
  Antippen auch.
- In einer Schleife ueber Takt 1 endet der Durchlauf von selbst nach 4,25 s
  (vier Viertel und die Nachfrist), dann wieder am Anfang. Ein stiller
  Durchlauf gibt vier ○.
- Waehrend des Durchlaufs sind Von vorn, Vorspielen und Weiter gesperrt, die
  Leertaste bewegt nichts.
- Einzaehlen in allen sieben Stuecken: Menuett "1 2 3", Danse "1 2 3 1 2",
  Mondscheinsonate "1 2" in Halben, die uebrigen "1 2 3 4".
- Der Warte-Modus ausserhalb eines Durchlaufs ist unveraendert.
- Keine Fehler in der Konsole. An der Audio-Sitzung hat sich nichts
  geaendert, grep zeigt dieselben zwei erlaubten Treffer.

Nebenbei: `npx` hing heute bei jedem Aufruf. Die Werkzeuge direkt ueber
node.exe aufzurufen ging; `CLAUDE.md` nennt jetzt beide Wege.

### Ehrlich dazu

Am Instrument ungeprueft. Wie weit der Zeitstempel des Mikrofons hinter dem
echten Anschlag liegt, ist nicht gemessen. Fuer den grosszuegigen Rhythmus
ist das unkritisch, fuer einen strengen waere es die erste Messung. Und am
Mikrofon gilt weiter: eine Hand, und was das Pedal verdeckt, erscheint als
verpasst.

## Die Testrunde liefert Daten (11.11.2026)

Ohne Klavier gab es noch eins zu tun, das den letzten Schritt traegt: Die
Testrunde haette Strichlisten geliefert und Screenshots von vier Zeilen
Anschlagsprotokoll. Fuer die zwei Haende braucht es aber den Klang eines
echten Klaviers. Jedes Modell und jede Einmessung kennt bisher nur die
Studioaufnahmen, 12 cm ueber den Saiten.

### Abgestimmt

- **Mitschnitt in der App, nicht auf einer eigenen Seite.** Am iPad haelt nur
  eine Seite das Mikrofon. Und gebraucht wird genau das, was die App gehoert
  hat, neben dem, was sie daraus gemacht hat. Nur so laesst sich jeder
  Anschlag hinterher am Pruefstand nachspielen.
- **MIDI darf beim Mitschnitt als Zeuge angeschlossen bleiben.** Das ist die
  eine Ausnahme von "immer nur eine Eingabe". Es schreibt Tasten und Pedal
  ins Protokoll und gibt nichts an die Engine, doppelt gezaehlt wird also
  nichts. Am Kawai ist das die Wahrheit neben der Aufnahme, und es misst, wie
  viel spaeter das Mikrofon einen Anschlag stempelt. Diese Zahl fehlte dem
  Tempo-Modus.

### Kein zweiter Abgriff am Audio-Graphen

Naheliegend waere ein AudioWorklet gewesen, ein zweiter Knoten im Graphen.
Das waere am iPad eine neue Art, die eine Audio-Sitzung zu stoeren, und die
sechs Audio-Punkte haetten neu gegolten. Stattdessen nimmt der Mitschnitt die
Fenster, die die Hoerschleife ohnehin alle 10 ms liest. Sie ueberlappen sich
fast ganz, und weil jedes Fenster eine Kopie derselben Samples ist, findet
sich die Nahtstelle exakt, Bit fuer Bit (`core/stitch.ts`). Wo sie in Stille
mehrdeutig ist, entscheidet die Uhr. Haengt die Seite laenger als ein Fenster
(85 ms), fehlt ein Stueck. Es wird mit Stille gefuellt, damit die Zeitachse
stimmt, und im Protokoll als Luecke vermerkt.

Geprueft im Browser mit einem Sinus von 441 Hz als Mikrofon: 12 Sekunden
Aufnahme, 5346 Schwingungen hintereinander, jede regelmaessig, die mittlere
Periode auf vier Stellen die von 441 Hz, kein Sprung, keine Luecke. Die
Hoerschleife erkannte den Ton dabei als A4 mit +4 Cent; 441 gegen 440 Hz sind
3,9 Cent.

### Was eine Aufnahme enthaelt

Zwei Dateien je Sitzung, geteilt ueber das Teilen-Menue des Geraets:

- **WAV**, 16 Bit, ein Kanal, in der Abtastrate des Geraets.
- **JSON** mit dem ganzen Protokoll: jeder bemerkte Anschlag mit allen
  Zahlen der Hoerschleife, was in dem Moment erwartet war und in welchem
  Takt, dazu die Tasten und das Pedal vom MIDI-Zeugen, Ankerpunkte zwischen
  Samples und Sekunden, die Luecken, und dasselbe noch einmal als Text.

Das Protokoll laesst sich ausserdem als Text kopieren, zum Einfuegen im Chat.
Die Zeilen sind nach der Zeit sortiert, so steht eine MIDI-Taste direkt neben
dem Anschlag, den das Mikrofon dazu gehoert hat.

### Die Testrunde

`docs/TESTRUNDE.md` ist angepasst. Je Durchgang einmal Mikrofon an und aus,
dann ist jeder Durchgang eine Aufnahme. Teil E schneidet am Laptop mit
MIDI-Zeugen mit. Der neue Teil F nimmt das Menuett mit beiden Haenden im
Tempo-Modus auf, mit und ohne Pedal. Das Mikrofon versteht die Akkorde dabei
nicht, aber die Aufnahme liegt genau neben den Noten. Die Dateien gehoeren
nach `lab/local/testrunde/`, das Git ignoriert.

### Probe

13 neue Tests, 354 insgesamt: das Zusammensetzen bei gleichmaessigem und
unruhigem Takt, ungenauer Uhr, Stille und einer Luecke; die WAV-Datei; der
Protokolltext; Tasten, Loslassen in beiden Schreibweisen und Pedal von MIDI.
Im Browser ausser dem Sinus: MIDI schreibt mit und bewegt die Markierung
nicht, der Schalter ist gesperrt, solange das Mikrofon hoert, ohne
Mitschnitt gilt die alte Regel wieder. Am Audio-Graphen hat sich nichts
geaendert; grep zeigt dieselben erlaubten Treffer.

Am iPad ungeprueft, vor allem das Teilen-Menue mit zwei Dateien und wie viel
Speicher Safari einer Seite laesst. Zwoelf Aufnahmen von je einer Minute sind
rund 70 MB.

## Eine Kurzfassung der Testrunde (04.12.2026)

Die Testrunde ist seit dem 22.10. der naechste Schritt und seitdem nicht
gelaufen. Eine Stunde an zwei Instrumenten ist ein Termin, der sich neben
allem anderen nicht von selbst findet. Am Code haengt dabei nichts mehr:
Schritt 6 wartet auf Aufnahmen eines echten Klaviers, und die gibt es nur von
dort.

Deshalb steht oben in `docs/TESTRUNDE.md` jetzt eine Kurzfassung von zwanzig
Minuten an einem Klavier. Sie nimmt nur, was Schritt 6 braucht: die Tonleiter
mit einer Hand (A1 bis A4), das Menuett mit beiden Haenden im Tempo-Modus (F1,
F2) und Teil D, der gar kein Klavier braucht. Die Durchgaenge heissen wie in
der vollen Runde, damit die Zahlen in dieselbe Tabelle passen.

Bewusst weggelassen: B und C, weil sie pruefen, ob die App auf dem iPad rund
laeuft, nicht was das Mikrofon hoert. E, weil es den Laptop am Kawai braucht.
A5 und das zweite Instrument. Alles davon bleibt in der vollen Runde stehen.

An der Messlatte vom 10.11. aendert das nichts. Gemessen wird weiterhin an
beiden Instrumenten, nur nicht mehr in einem einzigen Termin.

Neu ist nur eine Begruendung, die in der vollen Runde fehlte: warum jede
Aufnahme sofort gesichert wird statt am Ende. Sie liegen bis zum Teilen nur im
Speicher der Seite, und ein Neuladen durch Safari nimmt alle auf einmal mit.

## OrbKord angesehen, und Teil F ohne Menuett (10.12.2026)

Felix hat OrbKord gefunden (orbkord.net), eine Akkord-App, die Klavier ueber
das Mikrofon live mitschreibt, also scheinbar genau das, was uns fehlt.
Angesehen, mit diesem Befund:

- **Das Live-Hoeren gibt es nur in der Desktop-App**, fuer Mac, Windows und
  Linux. Die Seite sagt selbst, das koenne der Browser nicht. Ein Ton
  erscheint etwa 0,1 s, nachdem er klingt, mit einem eigenen Modell, das
  nicht genannt wird. Die Web-Version hoert nicht live, sie schickt
  Aufnahmen an gemietete GPU-Server. Ihr Code kommt erst nach dem Login.
- **Die Aufgabe ist eine andere.** OrbKord schreibt mit, was klingt, und ein
  falscher Ton ist dort ein Schoenheitsfehler. Hier waere er eine Luege. Wir
  wissen dafuer, was kommen soll.
- **Die Huerde, die OrbKord umgeht, ist unsere:** Safari auf dem iPad statt
  eines vollen Rechners. Am Pruefstand sind wir so weit wie noetig (437 und
  410 von 460, kein Halbton durchgelassen, Abschnitte vom 22.10.). Es fehlen
  ein echtes Klavier, die Rechenzeit auf dem iPad und die Oktaven.

Ein dritter Kandidat ist dabei aufgefallen: **Onsets and Frames** von
Magenta, nur fuer Klavier, in der Fassung mit einseitigem LSTM fuer den
Browser. Der Code steht unter Apache 2.0, fuer die Gewichte ist keine eigene
Lizenz genannt. 15,6 Millionen Gewichte laut ihrem Manifest, rund 63 MB,
gegen 900 KB bei Basic Pitch. Noch nicht am Pruefstand.

**Beschlossen: erst die Kurzfassung der Testrunde, dann der Entwurf** fuer
ein Hoerbild (eine Klaviatur, die zeigt, was das Mikrofon hoert) und die
zwei Haende. Die Reihenfolge vom 10.11. bleibt also.

Dabei fiel ein Fehler in der Testrunde auf: Teil F verlangte das Menuett mit
beiden Haenden, und das kann Felix nicht spielen. Gebraucht wird aber nur
ein echtes Klavier mit zwei Haenden zugleich und bekannte Noten. F1 ist
jetzt die C-Dur-Tonleiter in Gegenbewegung im Tempo 50, ohne Pedal: viele
verschiedene Zweiklaenge, am Ende die Doppeloktave. F2 ist die
Mondscheinsonate, Takt 1 bis 9, mit Pedal. Die kann Felix auswendig, und sie
ist der schwerste Fall: gebrochene Akkorde ueber Oktaven im Bass, Pedal unten.

## Das erste echte Klavier: gehoert hat die App nichts (11.12.2026)

Die Kurzfassung der Testrunde hat angefangen, am akustischen Klavier, das
iPad auf dem Notenpult, iPadOS 27.2.1.

**Teil D, die Rechenzeit:** Basic Pitch braucht auf dem iPad ueber WebGPU 24
ms je Anschlag, gleichmaessig, und rechnet exakt. Die Seite ist hoechstens
9 ms am Stueck blockiert. Mit 250 ms Wartezeit kommt die Antwort also nach
etwa 275 ms, unter der Messlatte von 300 ms vom 10.11. Der erste Aufruf
kostet einmal 1,2 s. WebGL (32 ms) und WebAssembly (98 ms) melden "WEICHT
AB", beide um genau dieselben ±0,564 und ±0,374. Zwei verschiedene Rechenwege
mit derselben Abweichung sprechen fuer eine gemeinsame Ursache, vielleicht im
Testprogramm. Am Laptop stimmten alle drei. Noch nicht untersucht, fuer den
Weg ueber WebGPU ohne Belang.

**A1, die Tonleiter mit einer Hand:** kein einziger Anschlag bemerkt, das
Protokoll leer. Die Aufnahme dazu zeigt warum: Der Raum lag bei 0,00004, die
lauteste Stelle der ganzen Tonleiter bei 0,003. Die Schwelle fuer einen
Anschlag liegt bei 0,004. Alle Schwellen der Hoerschleife sind an den
Aufnahmen 12 cm ueber den Saiten eingestellt, und das iPad am Notenpult
liefert dreissigmal weniger. Der Geraetetest hoerte aus demselben Grund nur
C4 bis H5. Die Pegelautomatik des iPads aendert daran kaum etwas, so Felix'
Messung mit und ohne Haken.

Nebenbei: Erkannt wurden C3 bis C4, die Uebung schreibt C4 bis C5. Das
Spektrum sagt eindeutig, dass dort gespielt wurde: Die Grundtoene der tiefen
Oktave stehen 28 dB ueber dem Rauschen, mit ihren ungeraden Obertoenen. Die
Schleife hat also richtig gehoert, und haette die App gehoert, haette sie die
Oktave zu Recht als falsch markiert.

### Beschlossen: eine feste Verstaerkung

Drei Wege lagen auf dem Tisch: eine feste Verstaerkung, Schwellen, die sich
nach der Stille des Raums richten, oder die Pegelautomatik des Geraets.
Felix hat die feste Verstaerkung gewaehlt, weil sie heute noch zu testen ist.
Die Pegelautomatik fiel heraus, weil sie in die Audio-Sitzung eingreift und
laut Messung kaum etwas bringt.

`MIC_GAIN = 32` in `core/hearing.ts`, also 30 dB. `Hearing` nimmt die
Verstaerkung als Option und hebt die Samples an, bevor irgendeine Regel sie
sieht. Die Aufnahme bleibt dabei unveraendert, sie nimmt dieselben Fenster.
Der Pruefstand rechnet ohne Verstaerkung wie bisher und liefert exakt die
alten Zahlen. `onset-lab.html?gain=32` und der Geraetetest verstaerken wie
die App.

Gemessen an A1, Faktor fuer Faktor: 8 ergibt 10 Anschlaege, 16 ergibt 12, ab
32 alle 15, davon 13 benannt, jeder mit dem richtigen Buchstaben. 48, 64 und
128 ergeben dasselbe.

### Wo eine feste Verstaerkung bricht

Nicht am lauten Klavier, sondern am Rauschen. Die Spektrumregel ignoriert,
was unter -80 dB je Frequenzband liegt. Der Raum bei Felix liegt mit Faktor 32 bei
-102 dB. Seine Stille allein erzeugt erst bei Faktor 256 einen falschen
Anschlag, und keinen mit Ton. Die Studioaufnahmen mit Faktor 32 zeigen die
andere Seite: Ihr eigenes Rauschen kommt ueber die -80 dB, und die Schleife
zaehlt Hunderte Anschlaege, die niemand gespielt hat, manche davon mit Ton.
Ein Raum, der achtmal lauter rauscht als dieser, faengt damit an.

Ein lauter, sauberer Ton dagegen schadet nicht. Die Tests spielen eine
Tonleiter mit Faktor 32 bei Studiopegel: Jeder Ton kommt einmal und richtig.
Nur das abrupte Ende des letzten Tons zaehlt einmal als Anschlag ohne Ton,
und der erreicht nichts.

Gemessen an einer Kopie, die WhatsApp neu kodiert hatte. Das wirft die
leisesten Anteile weg, gerade das Rauschen. Gegen die Originalaufnahme ist es
noch zu pruefen. Die richtige Loesung bleibt die zweite: Schwellen, die der
Stille des Raums folgen. Dann ist egal, wie laut ein Mikrofon eingestellt ist.

7 neue Tests, 361 insgesamt.

## Teil A am echten Klavier, mit Verstaerkung (11.12.2026)

Vier Durchgaenge am akustischen Klavier, das iPad auf dem Notenpult, mit
`MIC_GAIN = 32`. Die Dateien liegen in `lab/local/testrunde/A1` bis `A4`.

| | Durchgang | richtig beim ersten Anschlag |
|---|---|---|
| A1 | rechts, getrennt | **15 von 15** |
| A2 | rechts, gebunden | 3, dann haengt es am F |
| A3 | links, gebunden | **15 von 15** |
| A4 | rechts, gebunden, Pedal | 2, dann haengt es am E |

**Das Mikrofon hoert eine Hand an einem echten Klavier**, getrennt wie
gebunden und in beiden Haenden. Kein einziger Ton wurde dabei falsch benannt.

**A2: das F wird gar nicht als Anschlag bemerkt.** Das F kommt rund 8 dB
leiser als das E davor, und das E klingt noch, als das F schon anschlaegt.
Ein Halbton daneben bringt kaum neue Teiltoene ins Spektrum. Der Anstieg
erreicht am F genau 2,0, die Schwelle der Spektrumregel; bei den anderen
gebundenen Schritten lag er zwischen 2,8 und 3,6. Alles danach zaehlt als
falsch, weil die App noch auf das F wartet. Das sind Folgefehler.

Dasselbe F scheiterte schon um 14:36 zweimal, leise angeschlagen, mit einem
tiefen Klopfen um 140 Hz fast so laut wie der Ton. In C-Dur spielt die
rechte Hand das F mit dem Daumen, direkt am Untersatz. Der leise Daumen ist
das Muster in allen drei Faellen.

Eine Luecke im Pruefstand: `onset-lab.html` misst gebundene Paare im Abstand
der Aufnahmen, also kleine Terzen. Ein gebundener Halbton kam dort nie vor.

**A4: mit Pedal ab dem dritten Ton nichts mehr.** Bekannt und erwartet: mit
Pedal ist jedes Fenster ein Akkord, und die einstimmige Erkennung kann das
nicht. Der Pruefstand versprach etwa die Haelfte, am Klavier sind es zwei von
fünfzehn. Das ist das Problem der zwei Haende, Schritt 6.

**Neu durch die Verstaerkung: der Finger auf dem Knopf.** Jede Sitzung beginnt
mit einem Anschlag bei 0,14 s, dem Antippen des Mikrofon-Knopfs. In A1 wurde
er als Fis1 benannt und als falsch markiert, bevor ein Ton gespielt war.

## Der Finger auf dem Knopf, abgestellt (11.12.2026)

Die ersten Sekunden aller fuenf Aufnahmen nachgemessen. Das Mikrofon liefert
nach dem ersten Bild 40 bis 60 ms lang nur Nullen, dann kommt in jeder
Aufnahme ein kurzer, tiefer Stoss, zwischen 0,10 und 0,21 s. Ob das der Finger
auf dem Knopf ist oder das Mikrofon, das anlaeuft, trennen die Aufnahmen
nicht. Mit `MIC_GAIN` kam er zweimal ueber die Schwelle: um 14:36 als
Anschlag ohne Ton, in A1 als Fis1. Der frueheste echte Ton kam 1,22 s nach
dem ersten Bild, in A3.

`Hearing` gibt deshalb in den ersten 0,25 s nach dem ersten Bild keinen
Anschlag weiter, und ebenso nach `reset()`. Gemessen wird ab dem eigenen
ersten Bild, nicht ab der Null des Aufrufers. Der Anschlagsdetektor sieht den
Stoss weiterhin und richtet seinen Hintergrund danach, alles danach hoert die
Schleife also wie vorher.

Geprueft an den fuenf Aufnahmen, jede bei zehn verschiedenen Bildphasen
nachgespielt, weil die App ihre Bilder nicht genau alle 10 ms nimmt. Vorher
kam der Stoss um 14:36 bei allen zehn Phasen, in A1 bei drei. Nachher bei
keiner, und alles ab 1 s ist zeichengleich. `onset-lab.html` liefert exakt
die alten Zahlen.

Die Grenze: Startet ein Geraet sein Mikrofon spaeter, wandert der Stoss mit,
und eine Viertelsekunde reicht nicht mehr.

Drei alte Tests schlugen bei 0,1 und 0,2 s an und lagen damit in der tauben
Zeit. Ihr Ton liegt jetzt bei 0,3 s, sonst ist an ihnen nichts geaendert.
4 neue Tests, 365 insgesamt.

## Basic Pitch am echten Klavier: es hoert, was die Schleife verpasst (11.12.2026)

Die Frage: Hoert Basic Pitch die Anschlaege, an denen die einstimmige
Schleife in Teil A gescheitert ist? Das leise Daumen-F neben dem klingenden E
in A2, die Tonleiter mit Pedal in A4, die beiden F um 14:36. Dazu A1 und A3
zur Gegenprobe. Dieselben Aufnahmen, das iPad auf dem Notenpult, gerechnet am
Laptop.

### Wann angeschlagen wurde, aus dem Klang

Das Protokoll kennt nur die Anschlaege, die die Schleife bemerkt hat, und das
F in A2 gehoert nicht dazu. Deshalb ist die bekannte Tonfolge auf den Klang
gelegt: jeder Ton dort, wo seine eigenen Teiltoene am staerksten ansteigen,
in der gespielten Reihenfolge. Wo die Schleife einen Anschlag bemerkt hat,
liegt er 0 bis 37 ms nach dieser Zeit, also wie erwartet kurz danach. Das F
in A2 liegt bei 2,39 s, sein Anstieg ist so deutlich wie bei den anderen
Toenen. Um 14:36 sind es 17 Toene, weil Felix das F zweimal wiederholt hat,
als die App haengen blieb.

### Gefragt wie am Pruefstand

Wie in `chord-lab.html` vom 22.10.: einmal je Anschlag, ein Fenster je
Aufruf, das Fenster endet 250 ms nach dem Anschlag. Die ehrlichere Regel D:
der erwartete Ton angeschlagen (ab 0,5) und klingend, sonst nichts Neues
klingend. Oktave, Duodezime und Doppeloktave darueber gelten nicht als fremd.
Was vorher klang, darf weiterklingen: im Legato der Ton davor, mit Pedal alle
davor. WebGL rechnet dabei exakt wie der Prozessor, an drei Anschlaegen
gegengeprueft.

Mit `MIC_GAIN`, "klingt" ab 0,5:

| | Schleife, Teil A | Basic Pitch |
|---|---|---|
| A1 rechts, getrennt | 15/15 | 15/15 |
| A2 rechts, gebunden | 3, dann haengt es am F | **15/15** |
| A3 links, gebunden | 15/15 | 15/15 |
| A4 rechts, gebunden, Pedal | 2, dann haengt es am E | **15/15** |
| 14:36 rechts, gebunden | beide F verpasst | **17/17** |
| um einen Halbton daneben, durchgewinkt | | 0/154 |
| um eine Oktave daneben | | 0/154 |
| anderer Ton vergessen | | 1/154 |

Die Werte liegen weit auseinander. Der gespielte Ton: angeschlagen 0,81 bis
0,96, klingt 0,68 bis 0,90. Ein Halbton daneben, sofern nicht eben gespielt:
angeschlagen hoechstens 0,46, klingt hoechstens 0,21. Das F in A2 kommt auf
0,81 und 0,70, waehrend das E darunter noch mit 0,66 klingt.

Der eine durchgewinkte Fall liegt in A4. Unter dem Pedal klingt das C4 vom
Anfang am F noch mit 0,53 und 0,52 nach. Haette die App F und C zusammen
erwartet, haette sie das F allein angenommen. Mit "klingt" ab 0,6 ist der
Fall weg, und kein Ton geht verloren. Nicht pruefbar, wie bei Regel D
angekuendigt: bei C3 links klingt die Oktave C4 mit 0,58, ob sie gespielt
wurde, sieht die Regel nicht.

### Der Pegel ist dem Modell fast gleich

Roh, mal 8, mal 32, mal 128: bei "klingt" ab 0,5 jedes Mal 77 von 77, und
nie ein Halbton oder eine Oktave durchgewinkt. Roh faellt sogar der eine
vergessene Ton weg. Basic Pitch braucht `MIC_GAIN` also nicht, es gleicht den
Pegel offenbar selbst aus. Die Schwellen der Schleife dagegen haengen daran.

### Die Wartezeit

Mit `MIC_GAIN`, "klingt" ab 0,5: nach 80 ms 73 von 77, nach 120 ms 77 von 77
und nichts durchgewinkt, nach 180 und 250 ms 77 von 77 und jeweils derselbe Fall
unter Pedal. Bei einer Hand reichen hier also 120 ms. Am Pruefstand war es
bei Akkorden umgekehrt: dort nahm Basic Pitch nach 120 ms deutlich weniger an
als nach 250. Ueber die Wartezeit entscheiden die Akkorde, also F1 und F2.

### Was das Pedal kostet

Unter dem Pedal muss die App wissen, was noch klingen darf. Duerfte nur der
Ton davor weiterklingen, naehme Basic Pitch in A4 12 von 15 an (ab 0,6: 14).
Duerfte nichts weiterklingen, 5 von 15 (ab 0,6: 14). "Alles seit Beginn"
ist grosszuegig: ein Ton zu viel, der vorher schon gespielt wurde, fiele
nicht auf.

### Die offene Stelle ist jetzt der Zeitpunkt

Alles oben setzt voraus, dass Basic Pitch zum richtigen Zeitpunkt gefragt
wird. In der App sagt den die Schleife, und die hat das F in A2 nie bemerkt.
Mit ihr als Ausloeser hinge A2 weiter am F. Zwei Wege:

- **Der Ausloeser wird empfindlicher**, und Basic Pitch sortiert aus, was
  kein Ton war. Ein Fehlalarm kostet dann nur eine Rechnung, denn ohne neuen
  Anschlag ist der erwartete Ton nicht "angeschlagen". Ungemessen.
- **Basic Pitch findet die Anschlaege selbst.** Ein Fenster alle 100 ms, und
  jeder Moment einmal beurteilt, 250 ms nachdem er klang. So gefunden: 77 von
  77, jeder auf 40 ms genau. Dazu 69 Einsaetze, die niemand gespielt hat: 40
  davon Oktave, Duodezime oder Doppeloktave des eben gespielten Tons, 6 fruehere
  Toene unter Pedal, 11 vor dem ersten Ton und 12 andere. Als fremd zaehlt
  nach Regel D davon genau einer: ein tiefes F1 in A2, ein Klopfen eine halbe
  Sekunde vor dem ersten Ton. Die Kosten auf dem iPad: 24 ms alle 100 ms.

### Was das fuer Schritt 6 heisst

**Basic Pitch hoert eine Hand am echten Klavier**, auch dort, wo die
einstimmige Schleife aufgibt: im Halbtonschritt gebunden, mit leisem Daumen
und mit Pedal. Kein Ton wurde dabei falsch angenommen. Das ist der erste
Befund an einem echten Instrument; am 22.10. hatte keines der Modelle eines
gehoert.

Die Grenzen sind eng. 77 Anschlaege, ein Klavier, ein Spieler, eine Hand,
nur weisse Tasten. Die Regel und ihre Schwellen stammen vom Pruefstand, die
Anschlagszeiten aus der bekannten Tonfolge. Ob es zwei Haende hoert, sagen
erst F1 und F2. Die naechsten Fragen: dieselbe Rechnung an F1 und F2, und
welcher Ausloeser.

Die Seite dazu liegt in `lab/local/testrunde/`, weil sie die Aufnahmen
braucht: `basic-pitch.html`, `scan.js` und unter `tools/` die Rechnungen fuer
Node.

## Beide Haende am echten Klavier: Basic Pitch hoert sie, bis auf den tiefen Bass (11.12.2026)

Teil F der Testrunde, am selben Klavier, das iPad auf dem Notenpult:

- **F1**: C-Dur in Gegenbewegung, eine Oktave, beide Daumen auf dem
  mittleren C. 15 Schritte, 28 Toene.
- **F2**: Mondscheinsonate ab Takt 1, mit Pedal, frei gespielt. Felix hat bis
  in Takt 13 weitergespielt und meint, zwei kleine Fehler gemacht zu haben.
  149 Schritte, 204 Toene.

Die einstimmige Schleife traf erwartungsgemaess fast nichts: In F1 nimmt sie
den ersten Ton an und haengt dann, weil sie je Anschlag nur einen Ton hoert
und die App auf den zweiten wartet. Das sah fuer Felix aus, als erwarte die
App abwechselnd links und rechts. In F2 sind es zwei Toene.

### Wie gefragt wurde

Diesmal sagt niemand Basic Pitch, wann angeschlagen wurde: ein Fenster alle
100 ms, jeder Moment einmal beurteilt, 250 ms nachdem er klang (`scan.js`
vom Abschnitt davor). Was als angeschlagen gemeldet wird, zaehlt ab einer
Schwelle als Anschlag; was innerhalb von 100 ms kommt, ist ein Anschlag. Die
Anschlaege werden auf die Schritte der Noten gelegt, als laengste gemeinsame
Folge, gewichtet nach uebereinstimmenden Tasten. So werfen falsche, fehlende
und zusaetzliche Toene den Rest nicht aus dem Takt. Eine Hand, die etwas
spaeter kommt, gehoert zum Schritt daneben. Die Schritte stammen direkt aus
der MusicXML-Datei, gebundene Fortsetzungen ausgenommen.

Je Schritt zaehlt nur der Anschlag, nicht das Klingen: Sind alle erwarteten
Tasten angeschlagen, und ist sonst nichts angeschlagen? Oktave, Duodezime und
Doppeloktave ueber einem erwarteten Ton gelten wie bei Regel D nicht als
fremd. Als "Echo" ist getrennt gezaehlt, was einen Ton aus den letzten 1,5 s
noch einmal meldet.

| Schwelle | F1 Toene | F1 ganz richtig | F2 Toene | F2 ganz richtig | F2 Echo | F2 fremd | F2 teilweise |
|---|---|---|---|---|---|---|---|
| 0,4 | 28/28 | 10/15 | 190/204 | 93/149 | 24 | 21 | 11 |
| 0,5 | 27/28 | 13/15 | 185/204 | 123/149 | 8 | 3 | 15 |
| **0,6** | 26/28 | **13/15** | 181/204 | **131/149** | 1 | 0 | 17 |
| 0,7 | 22/28 | 9/15 | 173/204 | 130/149 | 1 | 0 | 17 |

Bei 0,5 sind die Fremden fast alle Echos unter dem Pedal, 0,51 bis 0,58 stark.
Bei 0,6 sind sie weg, und es gehen 4 Toene verloren. **0,6 ist die Schwelle.**

### Was fehlt: die untere Note der Bass-Oktave

Von den 17 teilweise gehoerten Schritten in F2 fehlt in 13 die untere Note
der Oktave in der linken Hand: Cis2, H1, A1, Fis1, Gis1 und so fort, mit
Werten von 0,10 bis 0,52. Die obere Note derselben Oktave hoert Basic Pitch
fast immer. Am Klang nachgesehen: die obere Note steigt beim Anschlag um 27
bis 55 dB, der Grundton der unteren unter 70 Hz um 0 bis 24 dB. E2 bei 82 Hz
steigt um 34 bis 46 dB und wird gehoert. Entweder nimmt das iPad unter etwa
70 Hz kaum etwas auf, oder Felix spielt den Bass nicht in Oktaven. Das ist
Felix zu fragen.

Die anderen Luecken: dreimal derselbe Melodieton, 0,3 s nach sich selbst
unter dem Pedal wieder angeschlagen (Gis4, G4, G4, Werte 0,30 bis 0,33), und
in F1 zwei Toene der linken Hand knapp unter der Schwelle (0,54 und 0,49).

### Felix' Fehler

In Takt 8 bei 50,9 s spielt Felix H2, Fis3, H3, Fis4, H4 statt Fis4, A3, H1,
H2, dann ein C4, und nach drei Sekunden den richtigen Akkord. Basic Pitch
meldet beide Fehlgriffe mit 0,62 bis 0,87, also klar als fremd. Die App
haette dort richtig "falsch" gesagt. Zu Beginn von Takt 6 fehlt die
His-Oktave ganz (0,10 und 0,13), und ihr Grundton faellt sogar ab: Dort lag
vermutlich der zweite Fehler.

Faelschlich als fremd gemeldet, bei 0,6: ein C4 zu Beginn von Takt 4, das ist
der fuenfte Teilton des erwarteten Gis1 und steht nicht in der Regel; ein
Gis2 in Takt 8, ungeklaert; und in F1 ein Klopfen vor dem ersten Ton, wohl
der Finger auf dem Tempo-Knopf. Drei von 164 Schritten.

### Gegen das Ziel vom 10.11.

**Gefordert: 95 von 100 richtig gespielten Anschlaegen beider Haende.**
Streng nach der Regel oben sind es bei 0,6 zusammen 144 von 164, also 88.
Das Ziel ist damit nicht erreicht.

Zaehlte die untere Note einer Oktave als nicht pruefbar, so wie die obere
schon jetzt, kaeme F2 auf 142 von 148 (ohne Takt 6). Das waere eine Regel,
die erst nach der Messung gewaehlt ist, und genau davor warnt der Abschnitt
vom 10.11. Sie zaehlt deshalb nicht als bestanden. Sie ist aber die Frage, die
der naechste Entwurf beantworten muss: Ob das Geraet den tiefen Bass hoert,
entscheidet, ob man ihn pruefen kann.

Nicht gemessen sind hier die Halbtonfehler und falsche Oktaven, die die App
durchliesse. Dafuer braucht es die Frage "was, wenn anders erwartet wurde"
wie am Pruefstand. Ein Hinweis: Bei 0,6 meldet Basic Pitch in beiden
Aufnahmen keine einzige Taste einen Halbton neben etwas Gespieltem.

### Was das fuer Schritt 6 heisst

**Basic Pitch hoert beide Haende an einem echten Klavier**, mit Pedal, ohne
dass ihm jemand sagt, wann angeschlagen wurde. Das ist zum ersten Mal
gemessen. Ein Fehler des Spielers faellt auf. Was fehlt, ist eng umrissen:
der tiefe Bass unter etwa 70 Hz und schnelle Wiederholungen unter dem Pedal.

Die Grenzen bleiben eng: ein Klavier, ein Spieler, ein Geraet, zwei
Aufnahmen. Gerechnet am Laptop mit WebGL; auf dem iPad sind es 24 ms alle
100 ms. Die Seite dazu ist `lab/local/testrunde/beide.html`.

## Der tiefe Bass: das Modell hoert ihn nicht, das iPad noch weniger (11.12.2026)

Felix hat in F2 links Oktaven gespielt. Die fehlenden unteren Noten waren
also gespielt und nicht gehoert. Die Frage war, wer sie verliert: Basic Pitch
oder das Mikrofon des iPads.

### Am Pruefstand, ohne Mikrofon

`lab/local/testrunde/bass.html` rendert jede Taste von A0 bis E3 aus den
Studioaufnahmen, wie `chord-lab.html` es tut, allein und als Oktave mit der
Taste darueber. Einmal unveraendert, einmal durch einen Hochpass vierter
Ordnung bei 50, 70, 90 und 120 Hz, der fuer ein kleines Mikrofon steht.
Gefragt einmal je Anschlag, 250 ms danach.

| Taste | Grundton | allein, unveraendert | Hochpass 90 Hz | 120 Hz |
|---|---|---|---|---|
| A0 bis Cis1 | 28 bis 35 Hz | 0,12 bis 0,20 | 0,12 bis 0,14 | 0,11 bis 0,14 |
| D1 bis G1 | 37 bis 49 Hz | 0,30 bis 0,48 | 0,15 bis 0,26 | 0,13 bis 0,17 |
| Gis1 bis Ais1 | 52 bis 58 Hz | 0,51 bis 0,53 | 0,23 bis 0,28 | 0,20 bis 0,24 |
| H1 bis Cis2 | 62 bis 69 Hz | 0,70 bis 0,73 | 0,47 bis 0,59 | 0,25 bis 0,45 |
| D2 und hoeher | ab 73 Hz | 0,85 bis 0,96 | 0,80 bis 0,95 | 0,69 bis 0,95 |

Als untere Note einer Oktave aendert sich daran fast nichts. **Basic Pitch
erkennt unter H1 keinen Ton sicher, auch bei Studioklang.** Ab 0,6 gezaehlt
liegt seine Grenze zwischen Ais1 und H1. Ein Hochpass um 90 bis 120 Hz
schiebt sie bis D2 hinauf. Genau dort liegen die Werte aus F2: Cis2 0,40 bis
0,51, H1 0,28 bis 0,52, A1 0,17, Gis1 0,15 bis 0,24. Das iPad schneidet also
vermutlich unter etwa 100 Hz ab, und das Modell selbst reicht ohnehin nicht
tiefer als H1.

### Den Bass anheben hilft kaum

F2 noch einmal, vorher alles unter 100 Hz um 12 dB angehoben: 133 statt 131
Schritte ganz richtig, 185 statt 181 Toene. Cis2, C2 und D2 kommen zurueck,
H1 liegt mit 0,41 bis 0,55 weiter knapp darunter, A1, Fis1, Gis1 und Ais1
bleiben bei 0,26 bis 0,40. Unter 120 Hz um 18 dB angehoben wird es
schlechter: 130 Schritte, und das Modell erfindet tiefe Toene, die niemand
gespielt hat (Gis2 0,70 und 0,73, E1 0,61, in F1 ein A2 unter dem A3).
Anheben holt das zurueck, was das iPad wegnimmt, nicht das, was das Modell
nicht kann.

### Was das bedeutet

Tiefer Bass laesst sich mit Basic Pitch nicht pruefen, an keinem Geraet.
Nach dem Abschnitt vom 10.11. muss die App das wissen und sagen, statt zu
raten. Die Grenze haengt am Geraet: am Pruefstand H1, am iPad auf dem
Notenpult etwa D2. Das ist die Einmessung je Instrument, die Phase 3 von
Anfang an vorsah, hier fuer Geraet und Modell.

Wuerde die App Tasten unter D2 als nicht pruefbar fuehren, kaeme F2 bei 0,6
ohne Anheben auf 142 von 148 Schritten (ohne Takt 6). Die Grenze kommt
diesmal vom Pruefstand und nicht aus F2, sie ist aber nach F2 gemessen.
Deshalb gilt weiter: Das Ziel vom 10.11. ist nicht erreicht, und eine
Regel fuer den tiefen Bass muss erst an einer neuen Aufnahme bestehen.

Offen ist, ob ein anderes Modell tiefer hoert. Onsets and Velocities war am
22.10. bei Akkorden ueber einem Bass deutlich besser. Laut dem Abschnitt vom
10.11. kommt die GPL-Frage zurueck, wenn Basic Pitch nicht reicht. Fuer den
tiefen Bass reicht es nicht.

## Zweite Runde: was vorher feststeht (11.12.2026)

Felix fragt zu Recht, worauf die Zahlen stehen. F1 und F2 sind je eine
Aufnahme, ein Stueck, nur weisse Tasten in F1. Die Schwelle 0,6 ist an
denselben Aufnahmen gewaehlt, an denen sie gemessen wurde. Die Bassgrenze
stammt aus Studioaufnahmen, eine alle drei Halbtoene, dazwischen umgestimmt,
und aus einem angenommenen Hochpass statt dem gemessenen iPad. Felix' Fehler
sind aus dem Klang erschlossen, nicht bestaetigt. Das reicht fuer die
Richtung, nicht fuer eine Entscheidung.

Deshalb eine zweite Runde, gleicher Aufbau, und wie am 10.11. stehen Regel
und Ziele vorher fest:

- **G1 und G2: die Bassgrenze am eigenen Klavier.** Jede Taste von A0 bis E3
  einzeln (G1), dann dieselben als Oktave mit der Taste darueber (G2). Die
  Grenze ist die tiefste Taste, ab der Basic Pitch bei 0,6 jede Taste darueber
  allein und als untere Oktavnote hoert. Darunter fuehrt die App eine Taste
  als nicht pruefbar.
- **G3, G4 und G6: die Regel an neuen Aufnahmen.** C-Dur parallel mit beiden
  Haenden (jeder Schritt eine Oktave), D-Dur in Gegenbewegung (schwarze
  Tasten), Mondscheinsonate Takt 1 bis 9. Schwelle 0,6, Tasten unter der
  Grenze nicht pruefbar, die obere Note einer Oktave wie bei Regel D ebenso.
  **Ziel: 95 von 100 richtig gespielten Schritten angenommen**, ueber alle
  drei zusammen. Was als nicht pruefbar durchgeht, wird mitgezaehlt und
  genannt.
- **G5: absichtliche Fehler.** Die Gegenbewegung aus F1 mit drei Fehlern an
  verabredeten Stellen: ein Halbton daneben, eine Oktave daneben, eine
  Nachbartaste. **Ziel: der Halbton und die Nachbartaste werden nicht
  angenommen.** Die falsche Oktave wird berichtet, nicht gefordert.

Gewertet wird mit `beide.html` wie in F1 und F2, ohne Anheben des Basses.
Aendert sich daran vor der Auswertung etwas, steht es hier mit Grund.

## Zweite Runde: das Ziel ist nicht erreicht (12.12.2026)

Felix hat G1 bis G4 und G6 aufgenommen, am selben Klavier, das iPad auf dem
Notenpult. G5, die absichtlichen Fehler, hat er ausgelassen: zu verkopft. G2
endet bei E2 statt E3. Gewertet wie am 11.12. festgelegt, mit
`lab/local/testrunde/grenze.html` und `beide.html`, ohne Anheben des Basses.

### Die Bassgrenze am eigenen Klavier

G1, jede Taste allein: A0 bis H1 hoert Basic Pitch nie (0,13 bis 0,27), ab
C2 jede (0,61 bis 0,93), mit einer Ausnahme: C3 kommt auf 0,50. G2, die
untere Note der Oktave: bis D2 nicht (D2 0,59), Dis2 und E2 ja (0,71, 0,70).

**Nach der Regel vom 11.12. liegt die Grenze bei Cis3**, weil sie jede Taste
darueber verlangt und C3 einmal 0,50 hatte. Ohne diesen einen Anschlag laege
sie bei Dis2. Beide sind unten gerechnet, die Regel gilt.

Ein Befund nebenbei: Eine tiefe Taste allein meldet das Modell oft als die
Oktave darueber. Ais1 allein wird zu Ais2 mit 0,81, A1 zu A2 mit 0,59, Fis1
zu Fis2 mit 0,76. Eine Oktave zu tief gespielt ginge im Bass also durch.

### Die drei Aufnahmen

Bei 0,6, angenommen heisst ganz richtig oder ungeprueft und nichts Fremdes.
"Durchgewinkt" ist die Frage vom Pruefstand: Haette die Note anders
gelautet, einen Halbton oder eine Oktave daneben, haette die App trotzdem
richtig gesagt? Das ersetzt G5 nicht, es ist dieselbe Rechnung wie am 22.10.

| | streng | Regel, Grenze Cis3 | Grenze Dis2 |
|---|---|---|---|
| G3 C-Dur parallel | 13/15 | 14/15 | 13/15 |
| G4 D-Dur Gegenbewegung | 11/15 | 11/15 | 11/15 |
| G6 Mondschein, T. 1 bis 9 | 96/110 | 105/110 | 104/110 |
| **zusammen** | **120/140, 86 %** | **130/140, 93 %** | **128/140, 91 %** |
| ungepruefte Toene | 0 | 56 von 205 | 51 von 205 |
| Halbton daneben durchgewinkt | **0/300** | 35/368 | 16/354 |
| Oktave daneben durchgewinkt | 1/264 | 72/298 | 17/292 |

### Gegen die Ziele

- **95 von 100 angenommen: nicht erreicht**, mit der Regel 93, streng 86.
- **Ein Halbton daneben geht nie durch:** streng ja, 0 von 300. Mit der
  Regel nicht: 35 von 368. Was die App nicht prueft, kann sie auch nicht
  als falsch erkennen. Ein Halbtonfehler im tiefen Bass ginge durch.

Die Regel vom 11.12. kauft also Annahme mit Ehrlichkeit, und erreicht die 95
trotzdem nicht. G4 zeigt, warum: Dort hat der Bass keine Schuld. Es fehlen G4
mit 0,50 und zweimal E3 mit 0,43 und 0,56, Toene mitten im Klavier, die im
Zusammenklang mit der anderen Hand knapp unter der Schwelle bleiben.

### Was bleibt

**Mit Basic Pitch am iPad hoert die App beide Haende zu etwa 86 bis 93 von
100**, je nachdem, was sie zu pruefen verzichtet. Einen Halbton daneben
laesst sie streng gewertet nie durch. Den tiefen Bass hoert sie nicht.

Zwei Wege, und beide sind Felix' Entscheidung:

1. **Ein anderes Modell messen.** Onsets and Velocities an denselben
   Aufnahmen, lokal. Hoert es den Bass und die knappen Toene in der Mitte,
   kommt die GPL-Frage zurueck.
2. **Das Ziel neu fassen**, ausdruecklich und begruendet: etwa beide Haende
   oberhalb einer Bassgrenze, und die App sagt, wo sie nicht prueft. Das
   waere eine Aenderung an "fertig" vom 10.11., keine Auslegung.

## Onsets and Velocities: die Schwelle, gewaehlt an F1 und F2 (12.12.2026)

Felix hat entschieden, zuerst das andere Modell zu messen. Onsets and
Velocities hoert genauso zu wie Basic Pitch in `beide.html` (`scan-ov.js`:
ein Fenster alle 100 ms, 250 ms Nachlauf), lokal, weil es unter der GPL steht.

Seine Werte liegen anders als die von Basic Pitch: Unter 0,9 meldet es so viel
Fremdes, dass die 0,6 von Basic Pitch nicht taugt. Die Schwelle wird deshalb
**nur an F1 und F2** gewaehlt, streng gewertet: die mit den meisten
angenommenen Schritten, bei Gleichstand die mit weniger uebrigen Anschlaegen,
denn jeder davon waere in der App ein falsches "falsch".

| Schwelle | F1 | F2 | zusammen | uebrige Anschlaege |
|---|---|---|---|---|
| 0,7 | 11/15 | 137/149 | 148 | 14 |
| 0,85 | 11/15 | 140/149 | 151 | 10 |
| 0,9 | 15/15 | 142/149 | 157 | 10 |
| 0,95 | 15/15 | 141/149 | 156 | 6 |
| **0,97** | **15/15** | **142/149** | **157** | **4** |

**Die Schwelle ist 0,97.** G3, G4 und G6 sind im selben Lauf mitgerechnet,
aber erst nach diesem Eintrag gewertet. Bei jeder Schwelle: kein Halbton
daneben durchgewinkt, in F1 eine Oktave.

## Onsets and Velocities an der zweiten Runde: es hoert den Bass (12.12.2026)

Gewertet bei 0,97, der Schwelle aus dem Abschnitt davor, sonst alles wie
bei Basic Pitch.

### Die Bassgrenze

G1, jede Taste allein: ab H0 jede mit 1,00, A0 und Ais0 nicht (0,32, 0,57).
G2, als untere Note der Oktave: ab C1 jede mit 0,99 oder 1,00, H0 0,90.
**Nach der Regel vom 11.12. liegt die Grenze bei C1**, also praktisch am
unteren Ende der Tastatur. Basic Pitch kam am selben Klavier nicht unter Cis3.

Wie bei Basic Pitch meldet es zu einer tiefen Taste allein oft die Oktave
darueber mit, hier mit 1,00 (E1 und E2, G1 und G2, H1 und H2). Eine Oktave zu
tief gespielt bliebe also auch hier unbemerkt.

### Die drei Aufnahmen

| | Basic Pitch streng | O&V streng | O&V, Regel, Grenze C1 |
|---|---|---|---|
| G3 C-Dur parallel | 13/15 | 14/15 | 14/15 |
| G4 D-Dur Gegenbewegung | 11/15 | 12/15 | 12/15 |
| G6 Mondschein, T. 1 bis 9 | 96/110 | 103/110 | 105/110 |
| **zusammen** | **120/140, 86 %** | **129/140, 92 %** | **131/140, 94 %** |
| ungepruefte Toene | 0 | 0 | 39 von 205 |
| Halbton daneben durchgewinkt | 0/300 | 0/350 | **0/366** |
| Oktave daneben durchgewinkt | 1/264 | 1/294 | 8/302 |

Mit einer Grenze bei C1 kostet die Regel keinen Halbton mehr, denn darunter
spielt kaum ein Stueck. Bei 0,9 und 0,95 waeren es streng 124 und 126 statt
129 gewesen: Die an F1 und F2 gewaehlte Schwelle ist auch an G die beste.

### Was fehlt

- **Ein tiefes F, das niemand spielt.** Sieben der elf Fehlschlaege sind
  fremde Toene, und in vieren davon ist es ein F2 oder F3 mit 0,98 bis 1,00,
  in G3 und G4 mitten in der Tonleiter. Dasselbe F meldet es in G6 dreimal
  als Anschlag ohne Anlass, in G1 unter A0 und Ais0, in G2 unter C1. Basic Pitch meldete dasselbe F schon in Teil A und F1
  als "Klopfen" vor dem ersten Ton. Vermutlich klingt am Instrument oder am
  Notenpult etwas bei etwa 87 und 175 Hz mit. Ungeklaert.
- **Melodietoene ueber dem Bass**: Gis4 und A4 in Takt 7 mit 0,01 und 0,00,
  Gis4 in Takt 6 mit 0,85. Dazu Cis2 in Takt 5 mit 0,90.

### Gegen die Ziele

- **95 von 100: knapp nicht erreicht**, 92 streng, 94 mit der Regel.
- **Ein Halbton daneben geht nie durch: erreicht**, auch mit der Regel.
- Eine Oktave zu tief im Bass bleibt unbemerkt, bei beiden Modellen.

### Was es kosten wuerde

- **Die Lizenz.** Onsets and Velocities steht unter der GPL-3.0. In der App
  hiesse das: die App selbst unter der GPL.
- **Die Rechenzeit ist ungeklaert.** Am Laptop braucht ein Fenster 156 ms auf
  einem Prozessorkern, also mehr als die 100 ms, in denen das naechste
  faellig ist. Auf dem iPad ist es nicht gemessen, und dorthin kommt es nur
  ueber das lokale Netz: Veroeffentlichen darf man es ohne GPL nicht.

## Beide Haende in der App, mit Basic Pitch (12.12.2026)

### Was Felix entschieden hat

Felix will ueben, nicht forschen: Noten sehen, die richtigen Tasten
druecken, weiter. Ohne Lizenzkosten, und ohne noch zehn Messrunden vorher.
Die 95 von 100 vom 10.11. bleiben deshalb als Messlatte stehen, aber nicht
mehr als Bedingung, bevor beide Haende in die App duerfen. Fuers Ueben gilt
eine einfachere Abwaegung: Ein Anschlag, der ab und zu nicht zaehlt, kostet
einen zweiten Versuch. Ein falscher Ton, der durchgeht, bringt das Falsche
bei. Also lieber einmal zu streng als einmal zu nachsichtig, und wo das
Modell etwas nicht pruefen kann, wird es gesagt statt verschwiegen.

Zwei Agenten haben den Weg vorher durchgesehen, einer als Planer, einer als
Kritiker. Daraus stammen die Regeln unten. Aus der Kritik stammen auch: die
Schwelle fuer "falsch" hoeher als die fuer "gespielt", der Selbsttest des
Modells auf dem Geraet, die Bildschirmsperre waehrend des Spielens, und der
Hinweis, dass der Kawai ueber die App "Web MIDI Browser" ganz ohne Code
beide Haende exakt liefern koennte (Teil E der Testrunde).

### Warum Basic Pitch

Apache 2.0, also ohne Lizenzfrage in der App, und auf dem iPad schon
gemessen: 24 ms je Anschlag ueber WebGPU, exakt. Onsets and Velocities hoert
den Bass besser, steht aber unter der GPL; diese Entscheidung muss jetzt
nicht fallen. Was Basic Pitch fehlt, den Bass unter etwa Dis2 am iPad,
gleicht eine Regel aus (unten).

### Die Regeln

Die Eingabe liest, wo der Matcher steht (`NoteMatcher.here`): welche Toene
der Schritt verlangt, welche noch fehlen und welche ueberhaupt notiert sind.
Der Matcher selbst bleibt, wie er ist; er bekommt gewoehnliche Noten, wie
von einem MIDI-Keyboard.

1. Ein Anschlag sind die Tasten, die das Modell innerhalb von 100 ms nach
   der ersten mit mindestens 0,5 als angeschlagen meldet.
2. Ueberzaehlige Tasten werden ignoriert: Obertoene, das Pedal, das Klopfen
   der Mechanik, der Nachklang.
3. Rot wird ein Anschlag nur, wenn eine Taste mit mindestens 0,75 zwei
   Halbtoene oder weniger neben einer noch fehlenden liegt, nicht notiert
   ist, kein Oberton einer notierten oder eben gespielten Taste (Oktave,
   Duodezime, Doppeloktave, Terz zwei Oktaven darueber) und kein Nachklang der letzten
   1,5 s.
4. Ein Bass unter Dis2 gilt als gespielt, wenn seine Oktave oder Duodezime
   darueber zu hoeren ist. Die obere Note einer Oktave wird ohne Pruefung
   angenommen, sobald die untere da ist: Fuer ein Modell ist sie deren
   Oberton.
5. Ein Schritt, an dem so nichts mehr zu pruefen bleibt, braucht trotzdem
   einen Anschlag, der nach ihm klingt: eine seiner Tasten oder deren
   Stellvertreter. Sonst nimmt ihn ein Klopfen an.

Regel 5 kam erst beim Abspielen der Aufnahmen dazu: Ohne sie ging die
Oktave B1/B2 in G6 bei jedem beliebigen Anschlag durch.

### Gebaut

- `core/resample.ts` bringt 48 kHz auf die 22 050 Hz des Modells.
- `core/stitch.ts` hat `Continuation`: aus den ueberlappenden Fenstern der
  Mikrofonschleife nur die neuen Samples, Luecken als Stille.
- `core/chordHearing.ts` findet die Anschlaege in den Onset-Frames des
  Modells, Frame fuer Frame, jeden nur einmal und 250 ms nach ihm.
- `core/chordJudge.ts` sind die Regeln oben.
- `adapters/basicPitch.ts` laedt TensorFlow.js erst, wenn beide Haende
  verlangt sind, und prueft das Ergebnis an einem festen Testklang gegen
  die Zahlen des Prozessors. Am Laptop gaben CPU, WebGPU und WebGL dieselben
  fuenf Zahlen. Rechnet ein Geraet falsch, sagt der Knopf das, und eine
  Hand geht weiter.
- `adapters/ChordMicInput.ts` verbindet Mikrofon, Modell und Urteil.
- Der Mikrofonknopf hoert beide Haende, wenn beide gewaehlt sind, sonst
  eine wie bisher. Im Tempo bleibt es vorerst bei einer Hand, denn dort
  bewegt die Uhr die Stelle und nicht der Matcher.
- Das Protokoll zeigt zu jedem Anschlag, was das Modell gehoert hat.
- Der Bildschirm bleibt an, solange das Mikrofon zuhoert.
- `sw.js` behaelt nachgeladenen Code und das Modell fuer offline.

### Gemessen, durch den Code der App

Felix' Aufnahmen der Testrunde, abgespielt durch genau diesen Code
(`lab/local/testrunde/zwei.html`). Wo ein Schritt nicht angenommen wird und
schon eine Taste des naechsten klingt, drueckt der Pruefstand "weiter" und
zaehlt ihn als verpasst. "Durchgewinkt" fragt: Haette die Note einen
Halbton oder eine Oktave daneben verlangt, waere derselbe Anschlag auch
angenommen worden?

| Aufnahme | angenommen | rot | auf Vertrauen | Halbton daneben | Oktave daneben |
|---|---|---|---|---|---|
| F1 Gegenbewegung | 14/15 | 1 | 0/28 | 0/52 | 9/52 |
| F2 Mondschein, T. 1 bis 13 | 147/149 | 0 | 51/204 | 1/398 | 66/328 |
| G3 C-Dur parallel | 15/15 | 0 | 15/30 | 2/60 | 4/30 |
| G4 D-Dur Gegenbewegung | 14/15 | 0 | 0/28 | 2/52 | 10/52 |
| G6 Mondschein, T. 1 bis 9 | 107/110 | 1 | 33/147 | 1/284 | 54/240 |
| **zusammen** | **297/304, 98 %** | **2** | | **6/846** | **143/702** |

Die zwei roten Markierungen: in F1 lief Felix schon zum naechsten Ton
weiter, bevor der Schritt fertig war, und dessen C3 lag neben dem fehlenden
D3. In G6 ein E4, wo D4 verlangt war.

Ehrlich dazu: Streng gefragt winkte keines der Modelle je einen Halbton
durch. Mit den nachsichtigen Regeln sind es 6 von 846, fast alle an
Basstoenen, die nur ueber ihren Stellvertreter geprueft werden. Und eine
Oktave daneben geht etwa jedes fuenfte Mal durch, weil das Modell eine
Taste nicht von dem Oberton der Taste eine Oktave tiefer unterscheiden
kann.

### In der App

Die echte App, mit G6 statt des Mikrofons eingespielt: alle neun Takte in
der Zeit der Aufnahme, keine rote Markierung, vier Anschlaege ohne Wirkung.
Bleibt die Stelle einen Ton zurueck, holt sie ihn beim naechsten passenden
Anschlag ein. Der Speicher von TensorFlow.js bleibt im Lauf gleich. Eine
Hand, das Vorspielen danach und die Weigerung im Tempo verhalten sich wie
vorgesehen.

### Offen

- **Das iPad.** Der Selbsttest dort, die sechs Audio-Punkte (2, 3 und 4
  brauchen das Geraet), ob der Bildschirm wirklich anbleibt (der Browser
  hier verweigert die Sperre grundsaetzlich) und vor allem: wie es sich am
  Klavier anfuehlt.
- Ein Durchlauf im Tempo mit beiden Haenden.
- Der erste Start laedt etwa 1 MB Code und 0,9 MB Modell.
