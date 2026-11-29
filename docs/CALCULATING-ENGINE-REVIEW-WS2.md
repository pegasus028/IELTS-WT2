# Review of Workstream 2: the Calculating Engine (Fable 5.2, 29 Nov 2026)

Reviewed: `calc-engine.js`, `calc-content.js`, `tools/calc/build-content.js`, `tools/calc-test.js` on branch `calculating-engine` (commit 0f5adb7), from a scratch copy at `/tmp/fable-ws2`. Nothing in the repo was changed, committed or pushed.

**What ran.** `node tools/calc-test.js --steps --essay` (6374 checks pass; all 19 runs read step by step); `Calc.signals` on all 37 prompts; 378 typed answers through `Calc.checkValue` (91 Position answers on five prompts, 287 on the other slot kinds); `Calc.compile` with typed values; the rule-card lookup for every slot of every run. Scratch scripts are saved in `/home/claude/t2prog/fable/scratch/ws2-review/` (`cv.js`, `cv2.js`, `never.js`, `cards.js`, `stats.js`, `comp.js`; they load the scratch copy at `/tmp/fable-ws2`).

**Headline.** The compiled essays and slot values are sound and the test suite is honest about what it checks. The defects are in the three layers the test does not check: which rule card a step shows, what the Medium checker accepts and rejects, and whether a High wrong option is really wrong. Against my own good / bad marking, the rule check gave **27 false rejects and 18 false accepts on the 91 Positions, and 39 false rejects and 80 false accepts on the other 287 answers**. (A false accept still goes on to the AI check on most slots; a false reject does not.)

**Not verified.** No ES5 parser is installed here, so ES5 was checked by reading the engine, not by a parse. The app does not load the engine yet (`index.html` has no `calc-*.js` tag), so nothing was tested in a browser or on an iPad.

Some defects trace back to my own method draft and `bank.json`; each one is marked **(method)** so the fix goes to the right file.

---

## Ranked findings

### 1. The rule card shown on a step is missing or wrong on most WRITE steps — verified-by-running
`calc-engine.js` 216–237 (`K.lookup`), 441 (`cardFor`), 506–507.

- **No card on 8 of 14 WRITE steps in every run**: core, facetA, facetB, mechA, mechB, exA, exB, shortA, shortB return `NO CARD`. Those steps show only "Band 7: A precise head noun, …", with `words: []`, `grammar: ''`, `never: []`. This is the opposite of "as prescriptive as possible".
  - Cards 11, 12 (mechanism) and 13 (example) are in the bank but never match: the bank says `variable: "mechanism"` / `"example"`, the lookup strips `mechA` → `mech`, `exA` → `ex`.
  - Core, facets and short facets have no entry in `bank.json` at all: sections 5.1 and 5.2 of the method were never turned into cards **(method / bank.json)**.
- **Nuance steps show card 7 on every non-Problem run**, whatever the run's own Tree C code is. Input: cars D3 Band 7, nuanceA (right answer "a full ban creates problems for workers with no good bus or train service", code C3 total measure). Output rule: `IF absolute.word in {entirely, completely, fully, outright} THEN real {noun} depends on {noun}, while {what goes wrong}`, words `depends on · while · only when · as long as · unless`. Same card for CCTV nuanceB (should be card 15, manageability), fast-food nuanceA (card 14, who pays), free-transport A and B.
- **rural-youth (TWOPART) shows the Problem cards**: nuanceA → "a second cause is that {clause}"; nuanceB → "This is why the second measure matters: {clause}." The prompt has no measures.
- **youth-unemployment Bands 6–7 nuanceA** shows `words: ["a second cause is that"]` while the changed frame already says "a second cause makes this problem hard to solve:". The card tells her to type the words that then double (finding 13).

Cause: `/absolute/` only tests `absolute.found`, not the word; unknown signal text ("tension = …", "nuance pattern = offset", "mechanism.direction") matches everything; `/plural/` passes on causes OR measures; the "extra sentence after nuanceB" entry matches `nuanceB`; ties go to the first card in the file; the run's `nuance.A / nuance.B` code is never used.

Fix: choose the nuance card from `run.nuance[AB]` (C1 → 10 causes, C2 → a limit card, C3 → 7 or 8 by the actual absolute word or `totalMeasure`, C4 → 7's condition pattern, C5 → 15 advantage, C6 → 14 or 15 offset); alias `mech` → `mechanism`, `ex` → `example`; make an unrecognised signal a non-match; require `plural.measures` for the measures card; never return "extra sentence" entries for a slot; add cards for core / facet / short facet from method 5.1–5.2. Add a test: every WRITE step has a card, and the right option fits the card's pattern.

### 2. NEVER phrases from every matching card are applied as substrings, so the checker rejects the program's own answers — verified-by-running
`calc-engine.js` 307–313.

The checker collects `never` from all cards the lookup returns (not only the one shown), strips the brackets and searches the bare words anywhere in the answer. Card 9 (the actor card) forbids "the country", "they", "leaders", "politicians" as *subjects*; card 1 forbids "must" at Band 6; card 5 forbids "could" at Band 8.

- rural-youth T2 Band 6 Position, the program's value plus one word: "this move is mostly bad for the country, even if it helps the young people who leave indeed" → `near / never`: 'never "the country" at Band 6'. The same for the program's Band 6 and Band 7 restated Positions. They pass only through the "same as the program" shortcut on line 302.
- rural-youth Band 7: "this trend harms the country more than it helps" → near (never "the country"). The prompt's own scope is "the country as a whole".
- cars Band 7 nuanceA: "a ban would definitely hurt some workers" → near (never "definitely").
- Active single words: `they`, `must`, `could`, `leaders`, `always`, `never`, `totally`, `unfair`, `because`, `since`, `somewhat`.

Fix: use only the card shown on the step; drop one-word entries or store each NEVER with a scope (`subject`, `whole answer`, `phrase`); run every program value of all three bands through the non-shortcut path in the test (it currently never does).

### 3. "That is the Band N wording" is not a fair reason to mark an option wrong — verified-by-running
`calc-engine.js` 386–394 (`otherBands`), 487.

- 251 of 266 WRITE steps carry a band option.
- **240 of those 251 are accepted by `Calc.checkValue` at the same band**: High says wrong, Medium says right, for the same string.
- 33 share 70% or more of their words with the right option. Examples (right vs "wrong"):
  - fast-food shortB: "free choice of food" vs "free choice over food"
  - fast-food exB: "…health adverts that help shoppers choose" vs "…health campaigns that help shoppers choose"
  - fast-food Position: "tax harmful ingredients" vs "tax the clearly harmful ingredients"
  - free-transport shortB: "a better use of tax money" vs "the best use of tax money"
  - CCTV facetB: "the loss of privacy and being watched all the time" vs "…and the acceptance of being watched all the time"
- The hint is sometimes false. cars D3 Band 6 shortA: "cleaner air" → "That is the Band 8 wording. At Band 6, choose words you control: everyday nouns and one idea." "Cleaner air" is plainer than the right option, "cleaner city air".
- A Band 6 value is correct English at Band 7. "Plainer than a Band 7 target needs" is a style note, not an error, and the step teaches her to pick the longest noun phrase.

Fix: take `band` out of the wrong-option pool. If the contrast is wanted, show it after the right answer as "Band 6 says … · Band 8 says …" (not scored). If it must stay, use it only when the two values share under about 50% of their words, never upward for a shorter value, and never on short facets.

### 4. Nuance-kind steps (T6/T7) mark a defensible answer wrong — verified-by-running
`calc-engine.js` 360–367, 469–476; codes from `pilot.json` `decisions.C_nuanceFrame`.

- **fast-food-tax, Nuance B, all three bands.** Right: "A condition: it works only when something else is true" (C4). Wrong: "The strong word in this side is too strong: the case it forgets", hint "Look for an absolute word … in this side." But T3 has just had her find "entirely" in that side, the signal line reads `absolute = "entirely"`, and the rule line says C3 comes before C4 and "first YES wins". The pilot's own note is "C4 condition **that attacks 'entirely free'**". By the rule on screen, the option marked wrong is right. **(method: the pilot coded this C4; by Tree C it is C3.)**
- **rural-youth, Nuance A.** Right: "A cost or an offset: who pays, or what partly makes up for it" (C6). Wrong: "Another reason for the same side". The value is "many young people go for city freedom as much as for work"; the pilot calls it "competing motive (second reason)". It is neither a cost nor an offset, and it is a second reason.
- **free-transport, Nuance A.** C6 again, but the pilot says "concession (who is helped)". The label says "who pays".
- **cars-city.** T3's right answer is only '"wherever", in the second view', then the ban side's nuance step answers "The strong word in this side is too strong" with the signal `absolute = "wherever"`. "Ban" is a total measure (`signals.totalMeasure = true`) but T3 never says so.
- The hints on C1 and C2 as wrong options confirm the wrong choice: at youth t-nuB, the wrong option "A second cause that makes the problem worse" gets the hint 'This slot holds a second cause because the prompt says "causes".'

Fix: recode fast-food B as C3; widen the C6 label to the method's wording ("a cost, who is helped anyway, or what partly makes up for it") and add a "second reason" kind for TWOPART Body A when `plural.causes`; make T3 for cars '"wherever" in view B, and the total measure "ban" in view A'; write the wrong-option hints as "why not here", separate from the "how to recognise it" text.

### 5. Example-status steps (T8/T9): a checked fact is marked wrong, and kind vs hypothetical is a guess — verified-by-running
`calc-engine.js` 374–379, 477–483.

- fast-food-tax Band 8 has a checked fact in `facts[]` (the UK levy) and exA is "the levy on sugary drinks in Britain, which led manufacturers to cut the sugar in their recipes": a named place, past simple. Right option shown: "A kind of case". Wrong: "A checked fact: a named place, in the past simple". `exampleStatus` only returns `fact` when the value starts with a capital letter.
- `exampleStatus("a ban on cars")`, `("a tax on sugar")`, `("a rise in theft in car parks")` → `hypo`. These are kinds; the `(with|in|on)` branch over-matches.
- The step is asked **before** the example exists ("What kind of example will this be?"). Kind and hypothetical are both allowed by the rule on screen, and the right one flips between bands for the same prompt and direction (cars D3 exB: hypothetical at Band 6, kind at Band 7). She cannot work it out; she can only guess.

Fix: status = `fact` when the run has a fact and the value holds a proper noun anywhere; drop the preposition branch. Move T8/T9 after the Example step as a recognition question ("Which kind is this example?"), or keep it before and mark only "a figure from research" (and "a checked fact", when the run has none) as wrong.

### 6. Position gates reject good Positions for a missing keyword — verified-by-running
`calc-engine.js` 278–293.

| Prompt | Typed Position | Result |
|---|---|---|
| CCTV (ADVANTAGE) | "the benefits are bigger than the risks when footage is deleted quickly" | near / noweigh |
| CCTV | "cameras bring more benefits than problems if access is controlled" | near / noweigh |
| CCTV | "the gains in safety exceed the loss of privacy" | near / noweigh |
| rural-youth (TWOPART) | "this is a damaging change for the nation" | near / nodirect |
| free-transport (OPINION) | "governments should keep fares low and improve services instead of making transport free" | near / noextent |
| free-transport | the program's own Band 8 restated Position, plus one word | near / noextent |
| youth (PROBLEM) | "the main cause is poor course planning, and the best solution is work placements" | near / nomodal |
| youth | "…so universities ought to redesign them" | near / nomodal |
| youth | "universities should plan courses with employers" | near / noorder |
| youth | "the government and universities should solve it" | **ok** (the word "and" satisfies noorder) |

6 of 8 good ADVANTAGE Positions and 5 of 8 good OPINION Positions were rejected. `\b(harm|benefit)\b` does not match "harms", "harmful", "benefits" (the method's own regex has no closing `\b`).

Fix: noweigh → add `(bigger|larger|stronger|more important|more [a-z]+) than`, `exceed`, `worth`; nodirect → drop the closing `\b` and add `damag|weaken|worse|better|loses|gains`; noextent → skip when the Position states a counter-policy (`instead of|rather than|not`); nomodal → add `ought to|solution|answer|remedy`; noorder → remove `and`, keep `first|then|begin|before|start`.

### 7. The clause-opening list rejects the standard concessive and conditional Position — verified-by-running (method)
`calc-engine.js` 241, 263–265; the list is copied from my method section 6.

- Position: "although a ban would cut pollution, cities should only restrict the dirtiest cars" → **bad** / linker, 'The frame already supplies the linker: start without "although".' The frame supplies "argues that"; "argues that although X, Y" is a normal Band 7 thesis.
- Also bad: "while both aims matter, councils should …", "as long as buses improve, councils should …", "so long as workers are exempt, …".
- Nuance: "so many people depend on cars that a ban would hurt them" (so), "that is not always possible for families with small children" (that), "still many workers need a car at night" (still), "since many workers have night shifts, …", "while buses are cheap, they are slow in most suburbs".
- Restated Position: "I think that cities need better buses…" and "In my view, …" are bad, while "I believe that …" is allowed.
- A real Position that starts "both views are partly right: the dirtiest cars should go, but workers need exemptions" → bad / fence (the D3 direction itself).

Fix: per slot, not one list. Position: block only stance lead-ins (`I believe|I think|in my opinion|that`) and allow `although|while|as long as|provided|so long as`. Nuance: block contrast and addition linkers only, and match phrases, not first words (`so,` not `so many`; `that` only as a bare complementiser; `as` not `as long as`). Restated Position: allow `I think|in my view` as well as `I believe`. FENCE: do not fire when a colon or "but / while" follows with a second clause.

### 8. Shape checks let non-clauses, sentences and doubled lead-ins through — verified-by-running
`calc-engine.js` 242 (`FINITE`), 251–256, 258–261.

`FINITE` ends with `[a-z]{2,}(s|ed)`, which matches any plural noun, so the "needs a verb" test almost never fails.

| Slot | Typed | Check | Compiled result |
|---|---|---|---|
| Position | "banning cars" · "the freedom of drivers" | ok | "argues that banning cars." |
| Nuance | "a ban on cars" · "problems for workers" | ok | "However, a ban on cars, so this point has its limits." |
| Nuance A | "a ban hurts workers, so it is not perfect" | ok | "However, a ban hurts workers, so it is not perfect, so this point has its limits." |
| Nuance B | "unlimited driving causes traffic jams, which is bad for everyone" | ok | "…, which is bad for everyone, which is worth remembering." |
| Facet | "reduce pollution" · "cars pollute the air" · "in city centres" | ok | "The first key point is reduce pollution." |
| Example | "Paris closed its river roads to cars" · "pollution fell after the ban" | ok | "We can see this clearly in paris closed its river roads to cars." |
| Example | "for example, low-emission zones" · "such as London" | ok | "We can see this clearly in for example, …" |
| Mechanism | "morning traffic falls" · "having less pollution is good" · "cutting" | ok | "It works by morning traffic falls." |
| Restated Position | "In conclusion, cities should improve buses and remove old cars" | ok | "In conclusion, in conclusion, cities should …" |
| Position | "this essay argues that cities should limit cars" · "I strongly believe that …" · "From my point of view, …" | ok | "argues that this essay argues that …" |
| Position | "cities should limit cars?" · "cities should limit cars. Drivers must pay" | ok | "argues that cities should limit cars?." |
| Position | "both of these views are reasonable" · "each side has strong arguments" · "I partly agree with both views" | ok | a fence-sitting thesis |

The method's frame-clash tests (Nuance A no ", so"; Nuance B no ", which") were not built. "I agree" is rejected, but with the note "it needs a subject and a verb" (it has both).

Fix: FINITE = auxiliaries and modals + a verb list + `\b[a-z]{3,}(ed|es)\b` only after a noun-phrase start, or simply require one of `is|are|was|were|has|have|do|does|can|could|may|might|must|should|will|would|need|needs` or a word from a 150-verb list in both base and -s form. NP: reject when the first word is a base verb from that list, when the head holds a past-tense verb after a capitalised or plural subject, and when it starts with a preposition. Mechanism: -ing word must not be in `ING_NOUN` + `morning|evening|during|according|something|nothing|everything|king|spring|thing`, and at least three words. All clause slots: reject `in conclusion|to sum up|overall|therefore|on the other hand|in contrast|for example|such as|this essay|from my point of view|I (strongly|firmly|really) (believe|think)` at the start, an inner full stop, and a final `?`. Add the two frame-clash tests, keyed to the frame actually in use.

### 9. The "no figures" and "no research" rules: wrong in both directions — verified-by-running
`calc-engine.js` 243, 249, 303.

- False rejects (bad / number, "a number with no source reads as an invented statistic"): "cutting CO2 emissions in the centre", "reducing PM2.5 dust in the air that children breathe", "PM2.5 warnings in Bangkok and Chiang Mai", "the 24-hour bus lanes of large cities". Bangkok students will type PM2.5.
- The number rule is **switched off for every slot** of a run that lists one checked fact. CCTV Band 7 mechA "cutting crime by 50% in every street" → ok; the same answer at Band 6 → bad. fast-food Band 8 nuanceA "such a tax costs poor families 300 baht a week" → ok.
- Invented evidence that passes: "a study found that bans fail", "according to research, bans fail", "research has proven that bans fail", "experts believe that bans fail", "a recent study of clean-air zones", "statistics from the government", "seventy percent of workers drive to work", "half of all drivers", "nine out of ten cities".
- Over-general examples that pass: "many European cities", "a lot of cities", "several countries", "big cities", "most of the cities".

Fix: number = `/%|\b\d+([.,]\d+)?\s*(percent|per cent|people|million|billion|baht|times)?\b/` minus a whitelist (`CO2`, `PM2.5`, `PM10`, `24-hour`, `COVID-19`, decades); allow a digit only in the Example slot of a run with a fact, and only when it matches that fact. Research = `\b(research|stud(y|ies)|surveys?|statistics|experts?|scientists?|according to)\b` anywhere, no verb needed, plus number words before `percent|out of|of all`. Over-general = a quantifier (`many|most|all|every|some|several|a lot of|lots of|big|large`) + optional adjective + a place or people noun, with no defining phrase after it.

### 10. Hints are written for the Band 6–7 frames and are false elsewhere — verified-by-running
`calc-engine.js` 403–416 (`shapeBreakers`), 73–79 (`SLOTS.ask`), 259, 265, 268–269, 411–412.

- **Band 8: 20 of 20 checked hints are false.** free-transport nuanceA frame is "Granted, {nuanceA}; the central point nevertheless stands", hint: 'The frame already says "However".' CCTV mechA frame is "The gain stems from {mechA}", hint: 'The frame already says "by" / "through".' Every Band 8 conclusion is "The case rests on a simple principle: {rationale}", hint: 'The frame already says "because". Two would break the sentence.'
- **Problem, Bands 6–7 (after the frame change):** nuanceA's ask is 'Write the limit of Facet A as a clause, with no "However"' and the wrong option "however, students pick a course…" has the hint 'The frame already says "However".' The frame now says "Unfortunately, a second cause makes this problem hard to solve:". The slot is a second cause, not a limit.
- The fence option on PROBLEM ("the government should do more to solve this problem") and TWOPART gets "it does not say which side wins, or on what terms". A Problem prompt has no sides.

Fix: build each hint from the frame text just before the slot (`run.frames`), e.g. 'The frame already says "Granted,"'; give `SLOTS.ask` and the fence hint a per-type table (Tree A already has the slot jobs).

### 11. The right option can be found without reading: it sits inside another option, and its place repeats — verified-by-running
`calc-engine.js` 400–433, 380, 440.

- In **211 of 266** WRITE steps one wrong option contains the right option word for word ("by " + ok, "however, " + ok, "it is " + ok, "I believe that " + ok, ok + ", where research shows problems fell by half", ok + " and why this matters so much…"). The rule "pick the option that another option contains" scores about 80% with no understanding.
- The place of the right option is a hash of step id + band + direction, with no prompt id. cars D3 Band 6 and fast-food D3 Band 6 have the identical 23-place key `33223110031312212122002`; so do CCTV A3 Band 7 and free-transport O2 Band 6. The key is also the same on every replay.

Fix: make each rule-breaker from a different base (the other side's value, or a reworded near-miss), not from the right option; hash the prompt id and an attempt counter into `placeOf`.

### 12. `compile` lower-cases proper nouns — verified-by-running
`calc-engine.js` 185–189.

`ready()` lower-cases any capitalised first word except I, Thailand, Thai, Bangkok, Asia, Europe, English.

- exA "London's congestion charge" → "We can see this clearly in london's congestion charge."
- exB "Singapore, which limits the number of new cars" → "…visible in singapore, which limits…"
- core "Japanese and British limits on city cars" → "The question of japanese and British limits…"

Fix: lower-case only when the first word is a common sentence opener (The, A, An, This, These, Those, It, There, Some, Many, Most, People, Governments, Cities, Schools …) or matches the program value's own first word; otherwise leave it.

### 13. `compile` keeps the program's extra sentences beside a student's own values — verified-by-running
`calc-engine.js` 195–199.

cars D3 Band 6 with all fourteen values typed (a congestion charge, not a ban): Body A ends "However, a charge is hard for poor drivers to pay, so this point has its limits. **Such a ban could leave a nurse on a night shift with no way to get to the hospital.**" Body B ends with the program's "When everyone drives at the same time, nobody moves quickly." after a nuance about short trips. In Medium, Low and Exam the essay she sees will hold sentences she did not write and that contradict her plan; on the Problem prompt the extra names "a second measure" she may not have.

Fix: insert an extra only while the slot it follows still holds the program's value (store `after: 'nuanceA'` on each extra); otherwise leave it out and let the word count warn, or add an "extra sentence" WRITE step.

### 14. The changed Problem line at Bands 6–7 — verified-by-running (both essays read)
`tools/calc/build-content.js` `PROBLEM_BODYA_67`; `calc-content.js` 135, 1379, 1440.

Band 6: "…We can see this clearly in a country with too many law and business graduates but empty jobs in nursing. Unfortunately, a second cause makes this problem hard to solve: students pick a course years before they know which jobs will exist." Band 7 is the same with "families choose a course years before they can see which jobs will exist." Both read as correct English, and better than the pilot's "However, a second cause is that …, so this point has its limits."

Problems:
- **It is not the app's line.** `template.js` 130 says "Unfortunately, {nuanceA}, which makes the problem hard to solve." The Workshop bank (`lab-content.js` 374, B2 #3) says "A second cause is that {nuanceA}." The engine's line is a new hybrid of the two, though the build comment calls it "the app's own B2 Problem playbook line".
- "Hard to solve" claims more than the nuance shows (a second cause is not a reason the problem resists solution), and the next paragraph solves it.
- A student who types "a second cause is that students pick courses too early" (which the rule card on that step tells her to write) gets `ok`, and the essay reads "Unfortunately, a second cause makes this problem hard to solve: a second cause is that students pick courses too early." Also ok: "another cause is the weak economy".
- The rest of Body A still uses the Universal lines: "The first key point is the gap between … It works by pushing students into famous courses". A cause does not "work by" anything; the playbook's own "The root of the problem is {facetA}. It creates the problem by {mechA}." fits.
- Each run's `frameSet` label still says "template.js b2-u-a / -b / -c", and the test skips the pilot comparison for these two runs, so they have no reference check.

Fix (for T.Chris to choose): (a) use the Workshop line "A second cause is that {nuanceA}." with the stripped value: nothing over-claimed, the job is in the frame, an existing B2 component; or (b) take the whole playbook Body A from `template.js` 130. Either way add a checker rule that rejects `^(a|the|another) (second |other )?(cause|reason|factor)\b` in that slot, fix the card, the ask and the hint (findings 1 and 10), and update `frameSet`.

### 15. `Calc.signals` on the 37 prompts: no wrong type, six wrong details — verified-by-running
`calc-engine.js` 99–149. Type is right on 37 of 37 from the regex alone (the `|| p.type` fallback on line 133 was not needed, but it would hide a failure in test 4: remove it in the test).

- **cars-city: doer = governments, individuals.** "individuals should have the right to drive" is a right, not an action. The T4 step prints `signals.actors.doer = governments, individuals` above a question whose wrong option is "Individuals: each driver decides alone". **(method: my S5 regex lists it too.)** Fix: skip an actor followed by `should (have|be (free|allowed|able))|have the right`.
- **screen-time:** view A ("Some parents firmly restrict their children's screen time…") is not a claim: `CLAIM` needs a reporting verb or "should". `claims.length = 1`, so side A has no claim to attack; "should not be limited" (a total claim) is missed.
- **tablets-textbooks:** "every subject is studied on a screen" and "replacing printed textbooks" sit in the background sentence, so `absolute` = all only and `totalMeasure = false`. The claim says "this change", which points back to them.
- **newspapers:** `totalMeasure = true` from "will be completely replaced": a prediction, not a measure.
- **cctv-everywhere, city-flooding:** `actors.named` holds "schools" (a place where cameras are, a thing under water).
- **children-tv** ("Describe some of the advantages and disadvantages") is typed ADVANTAGE, so T2 will say "Three: … and which outweighs" and the Position gate will demand a weighing word. The prompt asks for no weighing.
- **online-scams, teen-sleep:** T2's hint says 'Look again: "causes" and "measures" are plural', but online-scams has neither word ("Why is this happening? What can be done…") and teen-sleep has no "measures".

### 16. T1 and T5 — verified-by-running
`calc-engine.js` 443–446, 461–465.

- **T1 never offers the one confusable type.** The wrong options are the first three other types in a fixed order. youth-unemployment (PROBLEM) is offered Discuss / Opinion / Advantage, never Two-part; rural-youth (TWOPART) is never offered Problem. Fix: always include the nearest type (PROBLEM ↔ TWOPART, DISCUSS ↔ OPINION, ADVANTAGE ↔ DISCUSS).
- **T5 is a choice on one prompt only.** Ready directions at Band 7: cars D1 + D3 (D2 never; D1 only at Band 7); free-transport O2 of 4; CCTV A3 of 3; rural-youth T2 of 3; youth P1 of 1 (so the "choice" is one direction plus one wrong answer). The non-direction distractor is sound for all five types. Decide what the screen does with a direction that is not ready (grey it out with "coming"), and do not score `ok` on a choice step.

### 17. Duel-bank distractors: one generic hint, and a few are acceptable here — verified-by-running
`calc-engine.js` 395–399.

- All 190 use the same hint: "Check the meaning against the prompt and your plan: this one does not do the slot's job here." It names no reason.
- Defensible answers marked wrong: fast-food mechA "placing a new tax on sugary drinks so that the makers reduce the sugar in them" (the program's own example and Band 8 extra sentence say exactly this); fast-food exB "cookery and nutrition lessons made part of the compulsory school timetable" (a fair case of the state informing); CCTV mechB "making residents feel that they are treated as suspects rather than as citizens…"; CCTV nuanceA "the cost of installing and maintaining cameras is paid by taxpayers" (a real limit, kind C6).
- cars exA's distractor holds "by 2040": wrong for two reasons at once.
- In D1 the distractors are taken by letter, not by side, so facetA (the freedom side in D1) gets a pollution-side distractor. Still wrong, but for no reason the hint could name.

Fix: write a reason for each distractor used (one line per item in the build table) and drop the four above.

### 18. Word-overlap helpers misfire — verified-by-running
`calc-engine.js` 43 (`stem`), 319, 321–329.

- `stem`: cities → cit, city → city; reducing → reduc, reduce → reduce; buses → bus, bus → bu; make / making, drive / driving, study / studies, policy / policies all differ.
- Mechanism "link" rule: 7 of 14 good mechanisms get `near` ("reducing the number of cars on the road", "keeping old diesel cars out of the centre", "lowering emissions from vehicles"), because a good paraphrase shares no word with the Facet. Meanwhile "banning private cars in city centres" (the classic: the measure restated, copied from the prompt) → ok.
- Short facet "link" rule: "public health", "healthier cities", "lower emissions" → near. Length: the note says "two to seven words", the code accepts one ("air") and eight.
- Restated Position "fresh" rule: "the dirtiest vehicles should go step by step as public transport improves" → near (57%), because "public transport" and "dirtiest" must be reused.

Fix: stem = strip `ies→y`, `es`, `s`, `ing`, `ed`, then drop a final `e`; exempt the prompt's topic nouns from the "fresh" count; make the two "link" rules advisory (leave them to the AI check); set the short-facet length to 2–7.

### 19. Robustness — verified-by-running
- `Calc.slotSpans(p-prisons, 7, 'D3')` throws `Cannot read properties of null (reading 'vars')` (line 208); `compile` returns null for the same call.
- `Calc.checkValue` on a prompt, band or direction with no content returns `ok … (ai)` with no program to compare against; with an unknown slot key it returns `ok`.
- The "completely" Position option (line 494) and the rule-card NEVER options (495–498) are never shown: the pick takes one option per reason, and Position already has a `never` (the fence) and a `shape`.
- For PROBLEM and TWOPART prompts the Core Topic's first wrong option is the prompt's whole first sentence (35 words).
- The absolute-word gate is switched off by any "not" in the answer ("free transport for all passengers is the best solution and drivers should not complain" was caught only by a NEVER phrase).

### 20. ES5 and old iPads — from-reading
- `calc-engine.js` read line by line: no arrow functions, `let` / `const`, template literals, default parameters, spread, shorthand properties, `includes` / `startsWith` / `find`, `for…of`, lookbehind or named groups. It uses `trim`, `forEach`, `map`, `filter`, `some`, `every`, `indexOf`, `Object.keys` (all ES5.1, iOS 6 and later). `calc-content.js` is one JSON literal.
- The test's ES5 check is five regexes on two files. It would miss `includes`, default parameters, shorthand properties and trailing commas in calls. Parse with an ES5 parser in the test instead (acorn `ecmaVersion: 5`); none is installed in this environment, so I could not prove it by parse.
- Both files hold non-ASCII characters (’ ‘ “ ” … · → ×) inside regexes and strings. They need the UTF-8 charset `index.html` already declares; keep `<script charset="utf-8">` if the files are ever loaded from another page.
- `out.sort` in `lookup` relies on a stable sort for ties. Lists are at most five long, so it holds on old engines, but finding 1's fix should break ties explicitly.
- `calc-content.js` is 134 KB; about a quarter (`rules`, `source`, `frameSets`, `lineSources`, per run) is never read by the engine. Harmless, but it can be cut in the build.

---

## What the test suite does not check (why 6374 passes sit beside the above)
- Whether a step's card fits its right option (finding 1).
- Program values through the non-shortcut path of `checkValue` (finding 2).
- Whether a `band`, `meaning` or `dir` wrong option is rejected by the checker (only `shape` and `never` are tested): 414 of the wrong options are accepted (240 band, 171 meaning, 3 direction).
- Any typed answer that is not a program value or a generated option (findings 6–9).
- Hints against the frame in use (finding 10).
- `compile` with typed values (findings 12–13).

## Suggested order of work
1, 2 and 3 first (they change what every step shows and what Medium accepts). Then 4 and 5 (wrong answer keys). Then 6–9 as one pass over `checkValue`, with the 378 answers in `scratch/ws2-review/cv.js` and `cv2.js` kept as a regression table in `tools/`. Then 10–14 before any screen is built. 15–20 can follow.
