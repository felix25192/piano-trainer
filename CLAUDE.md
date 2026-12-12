# Piano Trainer

A sight-reading trainer. Sheet music scrolls horizontally, and it advances only
when the correct note is played. Built by Felix as a learning project and a
portfolio piece — so the code is meant to be read, not just to work.

**Talk to Felix in German.** Code, comments and this file stay English; commit
messages and `docs/PLAN.md` are German. He has university programming basics,
wants to understand what is built, and reacts well to being told *why*.

## The standard that matters

Musical correctness is the point of the project, not a nice-to-have. The test
of any change is whether a pianist would find it right.

Concretely: **pitches are carried as letter, alteration and octave — never as a
bare MIDI number.** In D major the third degree is F sharp and never G flat; G
sharp minor raises its seventh to F double sharp. Anything that computes in
semitones writes nonsense at those places. `src/core/theory.ts` exists for this
reason and its tests name the cases.

When unsure about a musical fact, look it up. Wrong information stated
confidently is worse here than an admitted gap — see the minor fingerings.

## Architecture

Ports and adapters. Dependencies point inward.

```
src/core/       Pure TypeScript. No React, no DOM, no browser. Fully tested.
src/adapters/   One external thing each. Deliberately thin — no decisions,
                therefore almost no tests.
src/shell/      The shell's parts: hooks that hold state (the score and the
                place in it, playback, the instruments, the pieces) and the
                components that draw them. Thin: what decides belongs in core.
src/App.tsx     Wires the shell together. Decides nothing.
src/pieces.ts   The bundled set, the piece from last time.
src/Home.tsx    The start screen. Reports which mode was tapped; knows
                nothing about OSMD, storage or the engine.
```

- `core/theory.ts` — keys, scale spelling, MIDI conversion
- `core/fingering.ts` — the twelve major scale fingerings, as data
- `core/exercises.ts` — builds exercises for both hands
- `core/musicxml.ts` — serialises them
- `core/NoteMatcher.ts` — the engine: right note advances, wrong note stops
- `core/NoteInputSource.ts` — **the port** every input implements
- `core/playback.ts` — note values, tempo and pedal into seconds
- `core/pedal.ts` — pedal marks into spans; the pedal change is the trap
- `core/pitchDetect.ts` — YIN: samples in, one frequency out. Monophonic
- `core/audioMode.ts` — the rule that playing and listening cannot both hold
  the device
- `core/onset.ts` — notices a strike, cheaply, so the costly part runs rarely:
  by loudness, and by new partials appearing in the spectrum
- `core/spectrum.ts` — the analyser's spectrum, worked out in plain arithmetic
- `core/hearing.ts` — **the microphone loop**: a frame of samples in, a
  struck note out. The bench, the tests and the app all run this one
- `core/NoteOutput.ts` — **the port** every sound output implements
- `core/tempoRun.ts` — judges a run in tempo: a window per step, a verdict
  after it. The rules are numbered in `docs/PLAN.md`, 11.11.2026
- `core/pulse.ts` — where the beats fall: the count-in and the pulse
- `core/stitch.ts` — a recording put back together, exactly, from the
  overlapping windows the microphone loop reads; and `Continuation`, the
  same in a stream: only the samples not handed out before
- `core/resample.ts` — the microphone's 48 kHz into the model's 22 050 Hz
- `core/chordHearing.ts` — **both hands, part one**: the model's onset
  frames in, strikes out, each a few keys found within 100 ms
- `core/chordJudge.ts` — **both hands, part two**: a strike against the
  step, into the notes to hand on. The rules are in its header and in
  `docs/PLAN.md`, 12.12.2026
- `core/wav.ts` — samples into a WAV file
- `core/sessionLog.ts` — what a listening session heard and what MIDI
  witnessed, and that as text to paste into a conversation
- `adapters/osmdScore.ts` — the only file allowed to know OSMD's object graph:
  `ScoreView` draws and moves the highlight, `extractScore` reads
- `adapters/MidiInput.ts` — Web MIDI: exact, both hands. Chrome and Edge on
  the desktop; Safari has none, see the end of What is open
- `adapters/MicInput.ts` — the microphone: strike, then pitch. Monophonic
- `adapters/ChordMicInput.ts` — the microphone for both hands: windows to
  the model ten times a second, strikes to the judge. Reads where the engine
  stands, which no other source does
- `adapters/basicPitch.ts` — Basic Pitch over TensorFlow.js, loaded only
  when both hands are asked for, and refused where it computes wrongly
- `adapters/wakeLock.ts` — keeps the screen on while listening
- `adapters/audioSession.ts` — **the only file that touches the device's
  audio**: the context, the session category, the microphone
- `adapters/SampledPiano.ts` — Web Audio, recordings of a real piano
- `adapters/scoreLibrary.ts` — IndexedDB
- `public/sw.js` — the service worker: pages from the network first, code and
  recordings from the cache first. Plain JavaScript at a fixed address,
  registered only in the published build

Generated exercises go out through MusicXML rather than straight into the
engine. That is deliberate: a generated scale then travels the exact same path
as a file from disk, and nothing downstream can tell them apart.

## Running it

**Node is not on the inherited PATH** — the Claude app starts with a stale
environment, and opening a new terminal tab does not help. Prefix every command:

```bash
export PATH="/c/Program Files/nodejs:$PATH"
```

```bash
npx vitest run          # 404 tests
npx tsc -b --noEmit     # types
npx oxlint              # lint; silence means clean
npm run build
```

`npx` itself can hang here, on a network check. If a run does not come back,
call the tools directly before suspecting the code:

```bash
"/c/Program Files/nodejs/node.exe" node_modules/vitest/vitest.mjs run
"/c/Program Files/nodejs/node.exe" node_modules/typescript/bin/tsc -b --noEmit
node_modules/.bin/oxlint
"/c/Program Files/nodejs/node.exe" node_modules/vite/bin/vite.js build
```

Dev server, started detached because `npm` resolution is unreliable here:

```bash
nohup "/c/Program Files/nodejs/node.exe" node_modules/vite/bin/vite.js --port 5173 &
```

`pitch-lab.html` at the repo root is the bench for the pitch detector: it puts
the thirty piano recordings through `core/pitchDetect.ts` and prints what came
back, at several window lengths and several points in the decay. Dev only —
Vite builds `index.html`, so it is never published. Open it at
<http://localhost:5173/pitch-lab.html>.

`onset-lab.html` is its companion for the whole microphone loop: it plays the
recordings the way an analyser would deliver them — the newest 4096 samples
every 10 ms — through `core/hearing.ts`, singly, in legato, as repeated notes
and as runs. **Measure changes to the microphone path here, not in
`pitch-lab.html`**: the pitch bench asks about windows that begin at the
strike, and the app never sees one. That difference once hid a loop that named
3 notes of 30. <http://localhost:5173/onset-lab.html>, about a minute to run.

`chord-lab.html` asks whether a model could hear both hands at once. It renders
chords from the recordings the way `SampledPiano` plays them and asks the model
once per strike, as the app would, then counts both what it accepts and what it
would wave through had a hand misread. `?model=` picks the model, each a
`model.js` with the same exports: `basic-pitch` (Spotify, Apache 2.0, adapter
in `lab/basic-pitch/`, model in `public/models/basic-pitch/`) and
`onsets-velocities` (Fernandez 2023). **The latter is GPL-3.0 and lives only
in `lab/local/`, which git ignores** — it was exported to ONNX from the
original in a separate Python environment, and onnxruntime-web is a dev
dependency for it. Do not commit anything from there; `docs/PLAN.md`,
22.10.2026, says why, and the README in that folder how to rebuild it. **Give
Basic Pitch one window per call**: several exceed the GPU's texture limit and
TensorFlow.js silently returns other numbers, which the bench checks on every
run. `?delays=0.25,0.6` sets the waiting times.
<http://localhost:5173/chord-lab.html>, about five minutes per model, and only
with the window in view if the timings matter.

`model-test.html` is the one model page that is **published**, because only a
public address reaches the iPad: it times Basic Pitch on the device in every
backend TensorFlow.js offers there — WebGPU, WebGL, WebAssembly — checks each
against the exact CPU result, and measures how long each blocks the main
thread, where the microphone loop runs every 10 ms. TensorFlow.js lands in
its own chunks, shared with the app, which loads them only when the
microphone is to hear both hands.
<https://felix25192.github.io/piano-trainer/model-test.html>.

`lab/local/testrunde/zwei.html` (local, like the takes it reads) plays the
test round's recordings through exactly the code the app runs for both
hands, and `?ref=1` works out the check numbers in `basicPitch.ts`.

**Deployment is automatic**: a push to `main` runs lint, tests, types and build,
and publishes to <https://felix25192.github.io/piano-trainer/>.

When testing in the built-in browser pane, note that `scrollTo({behavior:
"smooth"})` does not animate while the window is in the background. Patch
`scrollTo` to `behavior: "auto"` in a probe rather than concluding the app is
broken.

## Before changing anything about audio

The device has **one** audio session. Playing back and listening need different
categories and cannot both hold it, on iOS and in a native app alike — the
categories are the operating system's, not the browser's. `core/audioMode.ts`
is that rule and `adapters/audioSession.ts` is the only thing allowed to act on
it. Nothing else may create an `AudioContext`, set `navigator.audioSession.type`
or call `getUserMedia`. One grep keeps that honest:

```bash
grep -rn "new AudioContext\|getUserMedia\|audioSession.type" src mic-test.html
```

Two hits are allowed, and both only ask whether the browser has the thing at
all without touching it: the environment card in `mic-test.html`, and
`MicInput.isSupported`. Anything else is a bug.

This was learnt the hard way. Three places each took the device on their own,
and a day went on fixes that each broke the one before: releasing the
microphone took playback away in silent mode, claiming `playback` for silent
mode took the microphone away. Each was verified on its own and none against
what already worked.

So: **after any change to audio, check all six, not the one that was fixed.**

1. A passage plays.
2. A passage plays with the ring switch set to silent.
3. The device test hears a hummed note.
4. The device test still hears one after a passage was played.
5. A passage still plays after the device test has run.
6. Leaving the page gives the device back — other tabs and apps have sound.

One and five and six can be checked here; two, three and four need the iPad.
Ask for them as one round, not as six separate complaints.

## What works

The app opens on a start screen: one card per mode, and above them the piece
from last time, so sitting down at the piano is one tap. Leaving a score for
it keeps the bar that was reached — within the session; a reload starts at the
top as before.

Scores render as one continuous horizontal staff line, both clefs, correct
accidentals, fitted to the viewport height automatically on every rotation —
up to `ZOOM_FIT_MAX`, past which a single bar would fill the screen and there
would be nothing ahead to read. Tapping the score sets the position. Piece and measure are chosen from the top
bar, and so are the hands: both, right alone or left alone. With one hand
chosen the other stays on the page and is simply not asked for — its notes,
played anyway, are let through rather than marked wrong.

**A span of bars can be looped**, picked in the measure panel: first bar,
last bar. Past the last note of the loop the position goes back to its
start, the bars are tinted in the score from bar line to bar line — the
edges come from OSMD's layout and sit within 0.8 px of the drawn lines — and
the top bar says "↻ 5–8". A passage played back inside a loop stops at its
end and the place returns to its start, so what was heard is what is played
next. Steps follow the route with repeats, so a bar can come twice;
`loopSteps` in `core/score.ts` decides which pass a loop means, and its tests
name the cases: a repeat back out of the span, a repeat inside it, first and
second endings.

**A run in tempo** keeps going whatever is played, which is what sight-reading
is. The tempo button counts in, visibly — sound and microphone cannot share
the device — and the highlight then moves by the clock at the quarters per
minute set in the settings, tempo changes kept in proportion. Each step that
asks for something gets a window from a little before it to a little before
the next, and a verdict after it: ✗ wrong, ○ missed, nothing for a hit. The
signs stay above the steps until the next run or a tap. The count-in is a
whole bar of the time signature plus the beats before the entry, so an
upbeat on three in 3/4 hears "1 2 3 | 1 2" — the Danse villageoise does — and
compound meters count dotted beats. The Moonlight's file draws ¢ but says
4/4; the adapter follows the sign, as a pianist does, and counts two halves.
Inside a loop a run is one pass. With the microphone it is only as good as
the hearing: one hand, and what the pedal hides comes out as missed.

For this the input port carries a common clock: `PlayedNote.time` is the
strike on the page's clock, `performance.now()` — MIDI from the event's own
timestamp, the microphone from the strike rather than the moment it was
recognised. How far the microphone's timestamp trails the hammer is
unmeasured.

A tied note is asked for once, where it is struck, and passed over where it
is held: a tie is one sound. Striking it again counts as a misreading. The
exception is starting in the middle of one — by tap, by bar, or where a
passage played back stopped — since nothing is sounding yet; there it is
asked for. `demandedPitches` in `core/score.ts` is that rule, and the
matcher and the bar list both use it. Own MusicXML files can be loaded and persist. Exercises are generated for
twelve major and twelve harmonic minor keys, one to four octaves, parallel or
contrary motion, with fingerings for major.

Seven graded pieces ship with it, chosen for reading rather than playing — what
matters is being *unfamiliar*, since a piece you know by ear lets memory do the
work while the eyes learn nothing.

A passage can be played back from the highlight and stops on a second press,
at the tempo the score names — or at 75 % or half of it. The highlight runs
with the sound and stays where it stopped, so listening to a passage leaves
you ready to play the next one. Verified against the clock: the minuet's
quarters come out at 0.476 s and its eighths at 0.238 s, which is 126 exactly.

Where the score writes a damper pedal, it is honoured: the note goes on
sounding until the foot comes up. Only the Chopin writes any — 108 spans, and
with them it stops being a typing exercise. Measured against the score: its
opening chord rings 1.552 s where the notation alone would give 1.034.

The sound is recordings of a Yamaha C5, one every minor third, in
`public/piano/` — see its `SOURCES.md` for the licence, which requires the
attribution the settings panel carries. A synthesised tone came first and was
thrown out: it kept time perfectly and still sounded wrong, which is the whole
point of playing a passage rather than naming its notes. Levels were set by
metering rather than by ear, since no session here can listen: the densest of
the seven pieces peaks at 0.89 of full scale.

**Spike A passed in Safari on iOS.** Measured on the device, not assumed:
permission is granted, the stream runs, and `core/pitchDetect.ts` reports a
hummed note at a clarity of 0.94 to 1.00 — as sure of itself as it is against
the recordings on a desktop. So the microphone route is open, and the part
that is left is musical rather than technical.

What the same session also showed: piano music played back from a phone
speaker moves the meter barely at all. That is not the case the app is for
— a small speaker reproduces little below a few hundred hertz, which is where
most piano music lives, and a recording is polyphonic besides. A single note
played into the room is the case that matters, and a single note is what
works.

**The microphone plays the app.** A button in the bar under the score hands
the engine over to it, and a note played into the room then moves the
highlight on exactly as a tapped button does — the `NoteInputSource` port
makes them indistinguishable. With one hand chosen in the top bar it hears
one note at a time, as described below. Through the real app, fed
recordings, a C major scale up and down in legato came out 15 of 15 in
either hand.

**With both hands chosen it hears both** (12.12.2026), through Basic Pitch:
a model trained on piano recordings, asked ten times a second which keys
were struck. The first start loads it, a few seconds, and checks that the
device computes it right; where it does not, the button says so and one
hand still works. It asks only whether the step's keys are there:
overtones, the pedal and the knock of the action are ignored, a key is
marked wrong only when it is sure and next to a missing one, and a bass
below D♯2, which it does not hear at the iPad, counts when its octave or
twelfth above does. Felix's own recordings, played through exactly this
code, were accepted at 297 of 304 steps with two false red marks; through
the real app the Moonlight's first nine bars went through without one. The
cost: a note played an octave off passes about one time in five, and the
upper note of an octave is always taken on trust. A run in tempo is still
one hand.

It listens for the *strike*, not for what is ringing, and `core/hearing.ts` is
the whole loop. A hundred times a second it asks two cheap questions — did it
get louder, did new partials appear — and only on a strike does the pitch
detection run, 100 ms later, over the newest 46 ms, once the new note has the
window to itself. Measured in `onset-lab.html` against the recordings: 27 of
30 keys out of silence (the top three are missing, far above the repertoire),
26 of 26 second notes in finger legato down to 150 ms apart, 14 of 14 repeated
notes, 8 of 8 in runs up and down, no strike counted twice. With the pedal down
it falls to 12 of 26, because then the old note never stops and every window is
a chord.

Through the real app — adapter, loop, protocol and matcher, fed recordings
instead of a microphone — a C major scale played hand after hand came out 16 of
16.

For the instrument there is an **Anschlagsprotokoll** in the settings: a strip
under the score that lists each strike, what was heard or why it was refused,
what was expected, and the numbers behind it. It names the expected notes and
is off by default for that reason; it exists so that a stuck highlight can be
told apart into "heard nothing" and "heard the wrong thing".

**A deploy no longer leaves the home-screen app black**, and the app works
offline. Each build names its code after its contents and GitHub Pages deletes
the old files, so a standalone app that kept yesterday's `index.html` used to
ask for code that was gone. The service worker in `public/sw.js` asks the
network for the page first and serves code and recordings from its cache,
throwing away code no cached page names any more. All thirty recordings are
fetched when it installs, so even the first passage played back needs no
connection. Verified against a Pages-shaped server: offline the app starts
and plays; after a simulated deploy it loads the new code and drops the old.

Listening and playing back can never both hold the device, and the buttons say
so — each greys the other out while it runs.

**A MIDI keyboard plays the app** wherever the browser has Web MIDI, which
means Chrome and Edge on the desktop. A keyboard button beside the microphone
hands the engine over to it, and both hands work at once: a key press is a
fact, and a chord is simply several. Only one input drives the engine at a
time, because otherwise the Kawai's own speakers would hand every note to the
microphone a second time, a tenth of a second late, to be judged against the
next note. MIDI holds no audio, so it stays on through playback (keys pressed
meanwhile are ignored) and across the home screen. A keyboard switched off and
on again is picked up by itself. Verified in the app against a stand-in for
Web MIDI, not yet against the Kawai.

**For the test round the app records what it hears.** With "Mitschnitt" on in
the settings, every listening session becomes a WAV of exactly the samples
the microphone loop read — stitched from its overlapping windows by exact
comparison, so no second tap on the audio graph was needed and the six audio
points are untouched — and a JSON log of every strike, what was expected
then and where, on the same time line. A MIDI keyboard may stay connected
meanwhile as a *witness*: the one exception to one input at a time, since it
writes keys and pedal into the log and hands nothing to the engine. The log
can also be copied as text from the settings. Takes live in memory, twelve at
most, until shared; they belong in `lab/local/testrunde/`, which git ignores.
Verified with a 441 Hz sine for a microphone: 5346 periods in a row, every
one regular, the mean period exact to four places, no seam to be found.

The expected notes are deliberately **not** displayed. Naming them turns the
exercise into reading text. A wrong note stops the highlight and marks it
instead: red, hatched, and nudged once — the hatching and the nudge for
whoever cannot tell red from green. A next button and the space bar move on
without playing, for reading along away from the instrument; they pass a
whole chord at once.
Playing them back is the deliberate exception: it gives the ear something to
aim at and still leaves the eyes the work of finding it on the page.

## What is open

**What "finished" means** was set on 10.11.2026: both hands through the
microphone, plus a bar loop and a tempo mode in which a mistake does not stop
the music. On 12.12.2026 Felix put it plainly: he wants to practise, not
research — notes on the page, the right keys move them on, no licence fees.
So the 95 of 100 below stays as a yardstick, no longer as a gate before
anything reaches the app; see `docs/PLAN.md` of that date. The order of work, and the numbers that decide when two hands count
as working, are in `docs/PLAN.md` under that date — fixed before the first
measurement at an instrument, so that the target cannot drift to wherever the
results land. The test round (`docs/TESTRUNDE.md`) has not run yet; since
04.12.2026 a twenty-minute short version at one piano sits at its top, with
only what step 6 needs. MIDI is
connected, step 2 of that order, but has never met the Kawai. Steps 3 to 5
— the clean-up, the loop, the tempo mode — are done; left are the test round
and both hands through the microphone.

- **Spike A, from the home screen.** In Safari it passed — see What works.
  Launched from the home screen it is still untested, which is where the
  [long-standing WebKit bug](https://bugs.webkit.org/show_bug.cgi?id=185448)
  would bite if it bites at all.
- **Both hands through the microphone** are in the app since 12.12.2026 (see
  What works) and untested on the iPad: the device check there, the six
  audio points, whether the screen stays on, and how it feels at the
  instrument. What follows is the road there. `MicInput` is built and
  monophonic, which is stage one and covers any single line, one hand at a
  time. Legato with the pedal down is the same problem in small:
  12 of 26 second notes. Two
  notes at once is stage two: not "what is playing", which is unsolved, but
  "are the expected notes there and is nothing foreign among them". Weeks, and
  the adversaries are the pedal, the chord still ringing from before, and the
  partials of a low note landing exactly where a higher expected note sits.

  Two models were measured as the shortcut, Basic Pitch and Onsets and
  Velocities, in `chord-lab.html`. Asked strictly — every expected key, and
  nothing else new — neither works: overtones count as foreign notes. Asked
  honestly — the octave, twelfth and double octave above an expected key are
  not counted as foreign, and the bench says what that leaves unchecked — they
  accept 410 and 437 of 460 correct strikes 250 ms after the strike. **Neither
  ever accepts a note a semitone off** (0 of 1756). A note in the wrong octave
  gets through 2 to 3 % of the time, and whether the upper note of an octave
  was played cannot be told at all: to any model that does not know the
  instrument, it is the lower note's overtone. Onsets and Velocities is much
  better at chords over a bass but is GPL-3.0 — in the app only if the app
  goes GPL, which is undecided. Basic Pitch has since heard one hand at a
  real piano (11.12.2026, the recordings of part A of the test round): it
  accepted all 77 strikes, the ones the loop gave up on included — the soft
  thumb F in legato, the scale with the pedal down — and waved no semitone
  and no octave through. Its input level hardly matters to it. But it was
  asked at strike times taken from the known scale, and the loop that would
  trigger it in the app never noticed that F; what triggers it is now the
  open question, see `docs/PLAN.md`. Both hands at the same piano
  (11. and 12.12.2026): neither model reaches the 95 of 100 fixed
  beforehand. Basic Pitch does not hear the bass below about C♯3 at the
  iPad and accepts 120 of 140 steps; Onsets and Velocities hears it down to
  C1 and accepts 129 (131 with the overtone rule), never a semitone off.
  Most of what it gets wrong is a low F nobody played, reported with near
  certainty and not yet explained. It takes 156 ms a window on one laptop
  core and is unmeasured on the iPad. Basic Pitch
  is timed on the iPad (11.12.2026): 24 ms a strike over WebGPU, exact, the
  page blocked at most 9 ms, so about 275 ms from strike to answer. WebGL and
  WebAssembly report "WEICHT AB" there, both by the same ±0.564, which looks
  like one cause and is not yet understood.
- **The microphone has heard a real piano once**, 11.12.2026, an iPad on the
  music stand of the acoustic: and heard nothing. The piano arrived thirty
  times quieter than the recordings every threshold was set on, below the
  onset floor throughout, and the device's own gain control changed little.
  `MIC_GAIN` in `core/hearing.ts` now raises the microphone by 32 before the
  loop looks at it; that recording then gives 15 of 15 strikes and 13 named,
  all correctly. A fixed factor fits one device, distance and room — its
  comment says where it breaks. Raised that far, the knock that comes with
  starting to listen counted as a strike, so the loop passes nothing on for
  its first quarter second (`DEAF_AT_START`). The rest of the round, written out in
  `docs/TESTRUNDE.md`, is still to come.

  The detector is measured against recordings. Against the thirty recordings it gets
  **28 of 30 right in the first 50 ms after the strike** — over a window that
  *begins* at the strike, which the live loop only gets once it waits for it;
  see `onset-lab.html` — and falls to 15 of 30
  three seconds later — a piano's fundamental dies before its partials do, and
  a low F sharp then reads an octave high. So the microphone path has to catch
  the *onset* and not the sustain, which is what the engine wants anyway: it
  asks whether a note was struck, never what is still ringing.

  Two of the four failures are simply below the silence floor — measured at
  0.0014 and 0.0016 against a threshold of 0.002 — and both are above the top
  of anything in the repertoire.

  **Detect over the whole range, then compare with what was expected.** The
  obvious shortcut — the app knows the note, so search only around it — was
  measured and is wrong. It is four times faster and it waves through 24 of 26
  octave errors, because a wave of period T also repeats at 2T, and 28 of 29
  semitone errors, because YIN normalises against the range it is computed
  over and a short range moves the threshold. Detecting broadly and comparing
  afterwards costs 18 ms and refuses every one of those: 0 of 26, 0 of 26, 0 of
  29, 0 of 29 across an octave up, an octave down, a semitone up and a semitone
  down. For a trainer that is the difference between working and lying.

  So speed is still open: 8 ms at a 4096-sample window, 18 ms at 8192, which is
  too much to run on every frame. The way out is not a narrower search but a
  rarer one — a cheap onset detector runs continuously and the expensive pass
  runs once per struck note. The rig already says the onset is the only moment
  worth asking about, so the two findings meet.
- **The service worker on the device.** Tested against a static server shaped
  like GitHub Pages, not yet on the iPad or from the home screen. And a device
  that still holds an `index.html` from before it existed can go black once
  more, on the first launch after the deploy that brings it — pulling down to
  refresh fixes that one last time.
- **A page holding the microphone silences the device.** On iOS an open
  `getUserMedia` stream puts the whole audio session into record mode, and
  playback then goes quiet or mute — in other tabs and other apps too, not just
  the page holding it. Cost an hour of "did we break the sound?". The test page
  now has a stop button and releases the stream when it is hidden; MicInput
  will have to do the same, and listening and playing back can never overlap.

  The output survives it now rather than pretending: `SampledPiano` awaits
  `resume()`, checks the state afterwards, and throws the context away and
  builds a new one if it will not come back. A context Safari has parked keeps
  a clock that does not advance, so everything scheduled against it is silent
  while the app believes it is playing — failure that looks like working. The
  shell watches for that too and says so after two seconds instead of leaving
  the stop button lit forever.
- **Playback on iOS**: the app now claims the `playback` audio session, so the
  ring switch no longer silences it — Safari files a bare AudioContext under
  `ambient`, which that switch mutes outright. Safari 16.4 and later only;
  below that the switch keeps the last word. Untested on the device so far.
  The behaviour from the home screen is untested too, same class of unknown as
  Spike A.
- **Dynamics are ignored** when playing back — everything sounds equally loud,
  whatever the score marks.
- **Pedal only where it is written**, and six of the seven pieces write none.
  The Moonlight is the loss: its whole character is the raised dampers, and
  Beethoven said so — but as the words *senza sordini*, not as a pedal mark,
  so there is nothing in the data to read. A rule of thumb exists (change the
  pedal when the lowest sounding note changes) and would flatter that piece,
  but it would be wrong in the Bach. Left out for the same reason as the minor
  fingerings: a wrong pedal is worse than none.
- **Minor fingerings**: absent on purpose. They do not simply follow the
  parallel or relative major, and a wrongly practised fingering is harder to
  unlearn than none.
- **The band between the staves**: OSMD reserves height for dynamics across the
  whole piece, even in bars that have none. Measured, no switch exists for it.
- `bach-prelude-c-bwv846.mxl` has 34 bars where the autograph has 35. See
  `public/scores/SOURCES.md`.

Safari implements no Web MIDI on any platform, so a MIDI keyboard can only
reach the iPad through a native wrapper. Someone else's may do: the "Web MIDI
Browser" app gives web pages MIDI, untested here and part E of the test round.
Our own is on the `ios-spike` branch: Capacitor 8, built unsigned by GitHub Actions on macOS since
there is no Mac here, with its own CoreMIDI bridge in `native/midi-bridge`.
It compiles; it has never run. Signing needs an Apple Developer account,
which is off the table for now (22.10.2026): the microphone is to carry both
hands instead, so the iPad needs nothing but Safari.

## History

`docs/PLAN.md` is the running log, newest sections last, each dated and each
explaining why a decision went the way it did. Commit messages carry the same
reasoning. Both are worth reading before changing something that looks odd —
it usually looks odd for a reason that is written down.
