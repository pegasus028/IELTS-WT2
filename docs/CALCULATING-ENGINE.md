# IELTS Writing Task 2 as a program: filling the 11 variables for Band 6, 7 and 8

**Workstream 1 draft (method design), 29 Nov 2026. Drafted by Fable 5.2 for Opus to test by running it.** Not reviewed by its author as final: section 10 lists what I doubt.

T.Chris's words (29 Nov 2026): *"a 'computer program' that fills the 11 variables of my Task 2 template for Band 6, 7 and 8 targets, with detailed guidance on the specific vocabulary and grammar to use in particular situations (question type, rubric wording, absolute words, named actors, the tension the prompt sets up, the topic domain, the band)."* His model is the Task 1 rule shape: **IF** signal **THEN** words.

**His decisions of 29 Nov 2026, folded in below:** the program lives as a **new mode inside the Scriptorium, "The Calculating Engine"** (Q1) · targets are **Band 6 / 7 / 8** by the tier → target rule, and the mode has **its own plainer Band 6 wording** in its own content file (Q3) · pilot on p-cars-city, then Your five, all 37 later (Q4) · Medium uses **rule checks and the AI check `lab.guideCheck`** (Q6) · the mode has **its own introduction line**, "This essay examines {facetA} and {facetB} and argues that {position}."; `template.js` and the guide scripts stay untouched (Q8).

How to read this file:
- Rules marked **[run]** were tested by running them on the 37 practice prompts or on the 18 pilot essays (`selftest.txt`). Rules marked **[read]** come from reading the app's files and were not run. Rules marked **[judge]** cannot be decided by a regex; each has the question to ask the student.
- Companion files: `pilot.json` (six prompts × three bands, plus one prompt in a second direction: signals, direction, tree answers, values, frames, essays, and a `trace` of the program's calls), `bank.json` (the language bank as a lookup table) and `selftest.txt` (every essay through `Writer.preflight`). The scripts that made them are in `scratch/`.
- App text is copied from the repo, not from memory: `template.js` (`b2-u-*`, C1 lines), `lab-content.js` (`LAB.TYPE_SWITCH`, `LAB.COMPONENTS`, `LAB.TYPE_COMPONENTS`), `writer.js` (`POSITION`, `REFERENCE`, `LINKER_HEAD`), `topic-07.js` to `topic-10.js`.

---

## 0. The program

The whole method is one program that a student runs in her head. Everything below is a function of it.

```
PROGRAM WriteTask2(prompt, band)
    signals   = DECODE(prompt)                    // section 3A · Tree P: read the prompt
    direction = CHOOSE_DIRECTION(signals)         // section 3B · Tree S: her stance (her choice, from a fixed list)
    FOR each variable v IN [position, core, facetA, facetB, nuanceA, nuanceB,
                            mechA, mechB, exA, exB, rationale, shortA, shortB, positionR]:
        v.job   = SLOT_JOB(signals.type, v)                    // section 4 · Tree A: the Type Switch Card      → ASK
        v.look  = WHERE(v)                                     // section 2: one place in the prompt             → LOOK
        v.shape = SHAPE(v)                                     // section 6: noun phrase / -ing phrase / clause
        v.words = LOOKUP(signals, v, band, direction)          // section 5: the language bank (bank.json)       → THINK
        v.text  = WRITE(v.job, v.shape, v.words, content)      // section 5A: content from the prompt's bank     → WRITE
        IF CHECK(v) fails THEN fix v.text and CHECK again      // section 6: shape tests + the NEVER list
    essay = COMPILE(frames[band][signals.type], variables, extras)   // section 7
    RUN Wards(essay)                                           // Writer.preflight
    IF any Ward is red or amber THEN fix the variable it names and COMPILE again
    OUTPUT essay
```

- **The loop starts with the Position** ("Fill 10 before you write 1"), then the Core Topic and the Facets, then the Nuances (they must leave the Position standing), then the Mechanisms and Examples, then the Rationale. The last three are forms the frames need (two short facets, the Position restated).
- **Ask → Look → Think → Write** is the student's name for one turn of the loop: **Ask** = `v.job`, **Look** = `v.look`, **Think** = the signal and the rule that `LOOKUP` fires, **Write** = `WRITE` with the words `LOOKUP` returned. `CHECK` is the fifth, silent step.
- **`content` is not computed.** Ideas come from the prompt's bank (`CONTENT.PROMPTS[].vars`) or, in the mode, from the student. The program decides the job, the shape, the frame and the words, and it checks the result.
- **Every pilot row in `pilot.json` has a `trace`**: one line per function call, with its input, the rule that fired and its output.

Each function below has: **INPUT**, numbered **steps** (IF … THEN … ELSE, first YES wins), **OUTPUT**, and one **trace** on a pilot prompt.

---

## 1. The shape of the program

```
INPUT     the prompt: background sentence(s) · the claim or the two views · the instruction sentence
   ↓  LOOK
SIGNALS   things a student can see and point at (no ideas yet)
   ↓  THINK
RULES     Tree P read the prompt · Tree S direction · A slot jobs · B Position words · C Nuance frame
          · D actor and modal · E domain words · F reference and linkers · G band wording
   ↓  WRITE
11 VARIABLES (+ 3 derived forms), worded for the band target (6, 7 or 8)
   ↓
OUTPUT    P1 introduction · P2 Body A · P3 Body B · P4 conclusion (260–290 words)
```

Every variable is one decision, and every decision runs **Ask → Look → Think → Write**: Ask what the slot needs, Look at one place in the prompt, Think (what you see becomes a signal, and a rule turns the signal into a choice of words), Write the band's words.

**The big difference from Task 1.** In Task 1 the values are computed from the data. In Task 2 the content is open, so **the program does not invent ideas**. It takes the ideas from the prompt's own bank (`CONTENT.PROMPTS[].vars.<tier>.<key>.ok`) or the guide scripts, and it decides four things about each one:
1. the slot's **job** (by question type);
2. its **grammatical shape** (noun phrase, -ing phrase or clause);
3. the **frame line** it drops into;
4. the band's **vocabulary and grammar**, chosen by signal (section 5).

It then **checks** every value against rules a machine can run (section 6) and compiles the essay (section 7).

**Three derived forms.** The frames need three things the bank does not hold. The program treats them as outputs of the eleven variables, not as new variables:
- **Short Facet A** and **Short Facet B** (2–7 words): the introduction names both facets before the bodies give them in full, and the conclusion names them again;
- **the Position restated in fresh words** for paragraph 4.

---

## 2. Inputs: what each variable asks, and where to look

| # | Variable | Ask | Look | Signal the program reads |
|---|---|---|---|---|
| 1 | Core Topic | What is the whole issue, as one noun phrase? | the main verb of the background sentence or of the claim (ban, tax, install, leave, replace) | the kind of event (S8 head-noun family), the domain (S7) |
| 2 | Facet A | What is the first side, reason, advantage, cause or answer? | the first view, or the first question in the instruction | type (S1) → the slot's job |
| 3 | Mechanism A | How does Facet A work, step by step? | nothing in the prompt: the bank's value | the direction of change (less, more, moved, protected) |
| 4 | Example A | Where can a reader picture it? | nothing in the prompt: the bank's value | whether it is a checked fact, a kind of case or a hypothetical (S10) |
| 5 | Nuance A | What is the limit of Facet A? | the absolute word in view A, or the size of the measure (ban, all, free) | absolute words (S4), plural "causes" (S2), tension (S9) |
| 6–9 | Facet B … Nuance B | the same four questions for the second side | the second view, or the second question | the same signals, read on side B |
| 10 | Position | What is my answer to the instruction? | the instruction sentence and the subject of the prompt's verbs | type, extent (S3), absolute words, named actor (S5), scope (S6), verdict direction (S11) |
| 11 | Rationale | What one principle makes the Position right? | her two Nuances | whether one sentence covers both Nuances |
| d1–d2 | Short facets | What is each facet in a few words? | her own Facets | head noun of each Facet |
| d3 | Position restated | How do I say the verdict again with new words? | her own Position | the Ward's stance markers (section 5.6) |

Order: the method's rule is that all eleven are filled in the 5-minute decode, with **10 before 1** in the writing ("Fill 10 before you write 1"). The mode should follow that order: type, parts, Position direction, then the slots.

---

## 3. Signals: what the program reads, with the rule and the count

All counts are on the 37 practice prompts. Regexes are ES5 (no lookbehind; lookahead is used once).

### The `signals` record: named variables, types and detection rules

`DECODE` fills this record. Every later function reads it and nothing else from the prompt.

| Variable | Type | Detection rule (details below) | Count on the 37 prompts |
|---|---|---|---|
| `signals.instruction` | text | the last sentence, plus earlier sentences that end in "?" | 37 |
| `signals.type` | one of DISCUSS, OPINION, ADVANTAGE, PROBLEM, TWOPART | S1: six tests on the instruction, first YES wins | 20 / 6 / 4 / 4 / 3 |
| `signals.parts` | list | by type: [view A, view B, my opinion] · [statement, how far] · [advantage, disadvantage, which is heavier] · [causes, measures] · [question 1, question 2] | — |
| `signals.plural.causes` | true / false | instruction has `causes` or `reasons` | 4 |
| `signals.plural.measures` | true / false | instruction has `measures`, `solutions` or `steps` | 2 |
| `signals.extent` | true / false | `to what extent` or `how far` | 6 |
| `signals.outweigh` | true / false | `outweigh` | 3 |
| `signals.claims` | list of {side, subject, verb, object} | background sentences that match `CLAIM` | — |
| `signals.absolute` | {found: true / false, words: list, side} | a word of `ABS` = {all, every, everybody, everyone, always, never, only, entirely, completely, strictly, outright, sole, solely, full, wherever, best, no longer, regardless, totally, wholly, none, nobody} **inside a claim** | found = true in 17 |
| `signals.totalMeasure` | true / false | a claim verb in {ban, abolish, replace, stop selling} or "free for all" | not counted |
| `signals.actors.named` | list | institution nouns anywhere in the prompt | non-empty in 18 |
| `signals.actors.doer` | list | an institution noun that is the subject of a policy verb | non-empty in 11 |
| `signals.scope` | text or none | "for / on + the country, children, society …" in the evaluative question | not counted |
| `signals.topicNouns` | list of 2–4 | the objects of the claim verbs + the place or group (the bank's `keyNouns`) | 37 |
| `signals.domain` | one or two of 8 | the bank's tag; a keyword rule agrees on 32 | 37 |
| `signals.tension` | one of 5, or none | **her judgement** (a keyword rule agrees on only 24) | 37 tagged |
| `example.status` | checked fact / kind of case / hypothetical | S10; set per Example, not per prompt | — |
| `direction` | a branch of Tree S | **her choice** (`CHOOSE_DIRECTION`) | — |
| `band` | 6 / 7 / 8 | her choice | — |

**How the prompt is split [run].** Split the prompt into sentences at `. ? !` followed by a space. The **instruction** is the last sentence, plus any sentences before it that also end in `?`. Everything before is the **background**. A **claim sentence** is a background sentence that matches

```
CLAIM = /\b(some|others|many|supporters|critics)\b[^.?]*\b(argue|believe|think|say|insist|claim|see|fear|welcome)s?\b|\bshould\b/i
```

### S1 Question type [run: 37 of 37 agree with the bank's `type`]

Ask in order on the instruction; the first YES wins.

| # | Test on the instruction | Type |
|---|---|---|
| 1 | `/discuss both/i` | DISCUSS |
| 2 | `/agree or disagree/i` | OPINION |
| 3 | `/outweigh|advantages and disadvantages/i` | ADVANTAGE |
| 4 | `/\b(causes?|reasons?|why)\b/i` and `/\bpositive or (a )?negative\b/i` | TWOPART |
| 5 | `/\b(causes?|reasons?|why|problems?)\b/i` and `/\b(measures?|solutions?|what (can|could|should) be done|what (can|could|should) [a-z ,]+ do|address|tackle|protect|reduce it)\b/i` | PROBLEM |
| 6 | two or more `?` in the prompt | TWOPART |

**Count: DISCUSS 20 · OPINION 6 · ADVANTAGE 4 · PROBLEM 4 · TWOPART 3.** The handover's split is confirmed.

### S2 Parts and plurals [run]

| Signal | Rule (on the instruction) | Count | Decides |
|---|---|---|---|
| plural causes | `/\b(causes|reasons)\b/i` | 4 (p-city-flooding, p-teen-sleep, p-youth-unemployment, p-rural-youth) | Nuance A carries a second cause or reason |
| plural measures | `/\b(measures|solutions|steps)\b/i` | 2 (p-city-flooding, p-youth-unemployment) | Nuance B is followed by a sentence that names a second measure |
| two questions | two or more `?` | 7 (the 4 PROBLEM + 3 TWOPART) | one body paragraph per question |

Note: `writer.js` runs its plural Wards (`plural-c`, `plural-s`) only when the type is PROBLEM, so p-rural-youth ("reasons") is not checked by the Wards. The program applies the plural rule there too.

### S3 Extent [run]

`/\b(to what extent|how far)\b/i` → **6 of 37**, all six OPINION prompts. Decides: a degree word in the Position (section 5.6).

S3b `/outweigh/i` → **3 of the 4** ADVANTAGE prompts (p-children-tv says "Describe some of the advantages and disadvantages"). A verdict is required in all four.

### S4 Absolute words in a claim [run]

```
ABS = /\b(all|every|everybody|everyone|always|never|only|entirely|completely|strictly|outright|sole|solely|full|wherever|best|no longer|regardless|totally|wholly|none|nobody)\b/gi
```

Counted only inside a **claim sentence** (a word such as "at all" in a background fact does not count).

**Count: 17 of 37** (DISCUSS 11 of 20 · OPINION 5 of 6 · ADVANTAGE 1 of 4 · PROBLEM 0 · TWOPART 0): cars-city (wherever) · science-funding (only) · prisons (strictly, entirely) · fast-food-tax (entirely) · newspapers (completely, always) · child-advertising (outright) · history-teaching (only) · elderly-care (full, sole) · libraries (no longer) · climate-action (best, only) · architecture (always) · early-languages (all) · open-university (everybody, regardless) · tablets-textbooks (all) · teen-jobs (all) · free-transport (best, completely, all) · cctv-everywhere (everyone).

**This differs from the handover's "14 of 37".** I could not reproduce 14 with any list. The handover's five words (all, entirely, completely, best, wherever), searched anywhere in the prompt, give 10. With the list above and the claim-sentence rule the count is 17.

Which **side** holds the absolute word [judge, with a rule of thumb]: the claim sentence it sits in (view A, view B, the statement, the supporters' claim). That side's Nuance attacks it. Student question: *"Which view uses the word that is too strong?"*

S4b A **total measure** with no absolute word (ban, abolish, replace, free for all) is treated the same way: the Nuance says "a full ban …". List: `/\b(ban(ned)?|abolish|replace[sd]?|free for all|stop selling)\b/i` [read; not counted].

### S5 Named actors [run]

Two different things were being counted as one:

| Signal | Rule | Count |
|---|---|---|
| an institution is named | `/\b(governments?|the state|schools|parents|families|councils?|employers|companies|businesses|universities|individuals|prisons|police forces?|doctors)\b/gi` | **18 of 37** |
| the actor is the **doer** of a policy verb | the same nouns (without police, doctors) followed within 60 characters, in the same sentence, by `should|must|could|can|do|to (make|ban|fund|bear|take|spend|address)|spend|bear|take|ban|fund|restrict|stop|exist` | **11 of 37** |

Doers: cars-city (governments, individuals) · science-funding (governments) · prisons (prisons) · screen-time (parents) · space (government) · minority-languages (governments) · elderly-care (government, families) · climate-action (government) · school-snacks (schools) · free-transport (governments) · teen-sleep (schools, parents, governments).

**The handover says 19 of 37.** I get 18 with plural institution nouns and 25 if singular "school", "university", "teacher" and "shops" are added (those are mostly places, not actors). Only the **11 doers** should set the subject of the Position; the other 7 name an institution as a place or as a speaker ("employers complain", "police forces report").

### S6 Scope phrase [read]

The evaluative question sometimes names whose gain or loss is judged: "for the country as a whole" (p-rural-youth), "for children" (p-children-tv). Rule: `/\b(for|on) (the |a )?(country|children|society|students|employees|young people)[a-z ]{0,20}\?/i`. The Position must carry the scope, reworded ("for the nation"). Not counted across the bank.

### S7 Domain [run, partly]

The bank's `domain` tag: education 7 · government 5 · technology 5 · culture 5 · environment 4 · health 4 · work 4 · crime 3. A keyword detector (in `scratch/domtest.js`, lists tuned on these same prompts) agrees on **32 of 37**. The five misses sit in two domains at once (p-free-transport is government and environment; p-tablets-textbooks is education and technology). So: **the engine reads the tag; the student is asked** *"Which word kit do the topic nouns belong to? Choose one or two."* Two kits is a right answer for those five.

### S8 Kind of event (for the Core Topic's head noun) [judge, with word lists]

Look at the main verb of the background sentence or the claim. See the table in 5.1.

### S9 Tension [judge]

The bank's `schema` tag: tradition-progress 9 · freedom-regulation 8 · short-long 8 · individual-collective 8 · prevention-cure 4. A keyword detector agrees on only **24 of 37**, so tension cannot be read by rule. It stays optional, as the handover says. Student question: *"What do the two sides fight over: freedom, who pays, time, or old against new?"* It decides one thing only: the **cost noun** of the Nuance (5.5).

### S10 Status of the example [judge, with tests]

| Status | Test | Grammar it allows |
|---|---|---|
| checked fact | the script lists it in `facts[]` with a source | a named place, past simple |
| a kind of case | a plural noun or "the + noun" with a defining clause (zones that …, the station car park, where …) | present simple; a trend verb takes "often" or "tends to" |
| hypothetical | "a + noun + that / who / where / whose …" | present simple or could / might |

8 of the 74 B2 bank examples state a change as a past fact with no place named ("where theft and bullying fell after cameras were installed") **[run: verb list]**. Those are neither checked facts nor phrased as kinds. The pilot rewrites the ones it meets (section 10).

### S11 Verdict direction [judge, read off her Position]

| Type | Directions | Test on the Position |
|---|---|---|
| DISCUSS | favour one side · combine on stated terms | `/\b(while|as long as|provided|only (if|when|once)|rather than|but)\b/i` → terms; else favour |
| OPINION | agree · disagree · partly | the degree word and the stance word (5.6) |
| ADVANTAGE | advantages heavier · disadvantages heavier, with or without a condition | which noun is the subject of "outweigh" |
| PROBLEM | which measure comes first | the first verb after the actor |
| TWOPART | positive · negative, with or without a concession | `/\b(positive|negative|good|bad|harm|benefit)/i` |

### Band and paragraph

Her choice (6, 7 or 8) and the paragraph she is writing. Band mapping (decided): **Band 6** = a B1 writer on the B2 Universal template (5.5–6, practice share 50%), with the mode's own plainer wording · **Band 7** = B2 tier (40%) · **Band 8** = C1 tier (40% in practice).

---

## 3A. DECODE(prompt): Tree P, "Read the prompt"

**INPUT** the prompt text. **OUTPUT** the `signals` record, and the Core Topic for her band. **Time:** under one minute with a pen.

### Steps (student wording)

1. **Box the instruction.** Find the last sentence. IF it ends with "?" THEN also box every sentence before it that ends with "?". Everything outside the box is background.
2. **Name the type from the box only.** IF "Discuss both" THEN DISCUSS. ELSE IF "agree or disagree" THEN OPINION. ELSE IF "outweigh" or "advantages and disadvantages" THEN ADVANTAGE. ELSE IF "why / causes / reasons" **and** "positive or negative" THEN TWOPART. ELSE IF "causes / reasons / why" **and** "measures / solutions / what can be done" THEN PROBLEM. ELSE IF two question marks THEN TWOPART.
3. **Count the parts and circle plurals.** Write the parts list for the type. IF the box says "causes" or "reasons" THEN you owe two. IF it says "measures" or "solutions" THEN you owe two.
4. **Find each claim.** FOR each background sentence: IF it starts with a reporter (Some / Others / Many / Supporters / Critics + argue, believe, think, say …) or holds "should" THEN it is a **claim**: circle the **claim verb** (the verb after "should", or the main verb of what is believed), underline its **subject** (who) and its **object** (what, and where). ELSE it is a **fact**: circle its main verb and underline its nouns.
5. **Mark the strong words.** IF a claim holds a word from the absolute list THEN put a wavy line under it and note which side says it. IF the box says "to what extent" THEN write "degree word" next to it. IF the box says "for the country / for children …" THEN underline that scope.
6. **Find who acts.** IF the subject of a claim verb is an institution (governments, schools, parents, families, councils, employers, companies, universities) THEN it is the doer. ELSE (the claim is passive, "should be imposed", or there is no claim) the doer is empty, and Tree D gives the default for the domain.
7. **List the topic nouns:** the objects of the claim verbs, plus the place or the group. Two to four nouns. **Test:** each one must appear, in some form, in your essay.
8. **Build the Core Topic** (below), then **test it**: (a) it is a noun phrase with no main verb; (b) both views, or every part, fit inside it; (c) it does not hold one side's purpose ("to reduce pollution"); (d) nothing the prompt never mentions fits inside it; (e) fewer than 8 words in a row come from the prompt.

### Step 8a. From the claim verb to the head noun (nominalisation patterns)

IF the claim or fact has the verb on the left THEN the Core Topic's head is:

| Verb in the prompt | Band 6 (synonym swap) | Band 7 (word-class change) | Band 8 (new structure) | NEVER |
|---|---|---|---|---|
| should ban X | *government control over* X · *rules on* X | *government control over the use of* X | *the regulation of* X · *restrictions on* X | "banning X" (an -ing verb) · "a ban on X to cut pollution" (one side's purpose) · "whether governments should ban X" (a clause) |
| should tax X / taxes should be imposed on X | *taxes on* X · *the right of the government to change* … *with taxes* | *the taxation of* X · *the right of the state to shape* … *through heavy taxation* | *the use of taxation to influence* … | "taxing X" · "heavy taxes should be imposed" (the prompt's own clause) |
| X are now installed / is growing / more and more | *the spread of* X | *the growth of* X | *the expansion of* X *across* … | "X are spreading" (a clause) · "the development of X" (means improvement) |
| make X free, paid for by taxes | *free* X *that are paid for by taxes* | *the provision of free* X *paid for by taxes* | X *funded by taxation* (fare-free public transport funded by taxation) | "making X free" · "free X for all" (keeps the absolute) |
| people leave A and move to B | *the move of* people *from* A *to* B | *the movement of* people *from* A *to* B | *the migration of* people *from* A *to* B | "moving to cities" · "urbanisation" (wider than the prompt) |
| A cannot find work; B cannot fill jobs | *the gap between* A *and* B | *the gap between the* … *of* A *and* B | *the mismatch between* A *and* B | "unemployment" (too broad: these jobs exist) · "graduates cannot find work" (a clause) |
| should fund only X | *government money for* X | *public funding for* X | *the allocation of public funding between* X *and* Y | "funding X" · "funding science" (one side only) |
| X replace Y | *the change from* Y *to* X | *the replacement of* Y *by* X | *the shift from* Y *to* X | "replacing Y" |
| should bear the cost of / take responsibility for X | *who should pay for* X → *the cost of* X | *responsibility for* X | *the allocation of responsibility for* X | "whether families should pay" |

Verb → noun families used above (Module 08): regulate → regulation · tax → taxation / a tax on · restrict → restriction on · provide → provision · move → movement · migrate → migration · grow → growth · spread → the spread · expand → expansion · replace → replacement · allocate → allocation · control → control over · ban → a ban on · use → the use of.

**IF she can only think of "whether …" or "the extent to which …" THEN** turn it: *whether + subject + should + verb + object* → *the + verb-noun + of + object*. The frame already says "The question of", so "The question of whether governments should …" would be a clause in a noun slot.

### Step 8b. The paraphrase ladder (how far to move from the prompt's words)

| Rung | Band | What changes | Example (cars prompt: "ban private cars in city centres") |
|---|---|---|---|
| 1 Synonym swap | 6 | one or two content words; the grammar stays | government **control over** private cars in city centres |
| 2 Word-class change | 7 | a verb becomes a noun, an adjective becomes adverb + participle; one phrase is added | government control over **the use of privately owned** cars in city centres |
| 3 Structure change | 8 | a new head noun; the actor may go; a list becomes a class noun; two facts become one relation noun | **the regulation of** private cars in city centres |

More rung-3 moves from the pilot: a list → a class noun ("schools, shopping centres, stations and streets" → "schools and public spaces") · two facts → one relation noun ("unable to find work … cannot fill vacancies" → "the mismatch between graduate qualifications and available employment") · a description → its term ("completely free … paid for through taxation" → "fare-free public transport funded by taxation").

**Where the prompt is paraphrased in paragraph 1.** The introduction has no sentence that restates the prompt. The prompt is paraphrased in three slots: the **Core Topic** (the issue), the **two short facets** (the sides or parts) and the **Position** (her answer). So the ladder applies to those three.

**Do NOT change** (keep the prompt's word; changing it changes the meaning or loses the topic):
- things with one name: fast food · the minimum wage · genetically modified crops · minority languages · public libraries · private tutoring · part-time job · university;
- proper nouns and numbers (none in these 37 prompts, but the rule holds);
- at least one form of every topic noun: the `coverage` Ward checks the bank's `keyNouns` (the first Band 8 draft of the fast-food essay lost "fast food" and went amber);
- the rubric's verdict word in the Position: "outweigh", "positive / negative development" may be kept (3–5 words), because the answer must be recognisable as the answer.

**The copied-run limit.** Fewer than 8 words in a row from the prompt, anywhere in the essay (the guide test's rule). The pilot's longest run is 5 ("private cars in city centres"; "a negative development for the").

### Step 8c. Safe synonyms for the words these prompts repeat

Counts = how many of the 37 prompts hold the word [run].

| Prompt word (prompts) | Band 6 | Band 7 | Band 8 | NEVER (looks like a synonym, changes the meaning or the register) |
|---|---|---|---|---|
| people (11) | people · adults | individuals · the public · residents (of a city) | citizens · individuals · households | humans · persons · folks · everybody |
| in many countries (11) | in many countries | in many nations · in much of the world | in many societies | everywhere · in all countries · around the globe |
| governments (8) | governments · the government | the state · the authorities · councils (city topics) | policymakers · city authorities (city topics) | the country · the nation · leaders · politicians |
| this development (7) | this change | this trend · this development | this shift · this trend | this improvement · this progress (both judge it good) · this problem (judges it bad) |
| school(s) (7 + 5) | schools | schools · secondary schools | schools · the school system | education (wider) · colleges |
| children (5) | children | young children · pupils (at school) | the young · pupils | kids · teenagers · students (unless they are at school) |
| young people (5) | young people | the young · teenagers (13–19 only) · school leavers (if they have just left) | young adults (18 and over) · the younger generation | children · youths (negative tone) · kids |
| students (5) | students | pupils (school) · teenagers at school | learners · undergraduates (university only) | children (for university students) · scholars |
| online (5) | online · on the internet | online · digital | online · digital | on social media (narrower) · virtual (a different idea) |
| cities / city centres (4 + 3) | cities · the centre | urban areas · central districts | major cities · urban centres | towns · the capital · downtown (unless the prompt uses it) |
| advantages / disadvantages (4) | good and bad effects (not in the Position) | benefits / drawbacks | gains / costs | pros and cons · merits and demerits |
| outweigh (3) | are greater than | outweigh | outweigh · exceed | overweigh · overcome · defeat · are more than |
| public (3) / money (3) | tax money | public money | public funds · public expenditure | wealth · cash (unless the topic is cash) · budget (a plan, not the money) |
| work / job (4) | work · jobs | employment · jobs on offer · vacancies (unfilled jobs only) | employment · posts | works · labour (alone) · career (a whole working life) |
| modern (3) | modern | present-day · today's | contemporary | fashionable · new · up-to-date |
| ban | stop · not allow | ban · prohibit | bar · prohibit · an outright ban | limit · restrict · reduce (all **weaker**: use them only when your Position is weaker than the prompt's) · forbid (personal, not legal) |
| should (claim) | should | should · ought to | should · "the case for" + noun | must · have to (stronger) · could · might (weaker) |
| tax | tax | tax · taxation | tax · levy · duty (on goods) | fine (a punishment) · fee · charge (payment for a service) · price |
| free (no cost) | free | free · without charge | fare-free (transport) · at no charge | freely · liberal · cheap |
| free / freedom (liberty) | free to · the freedom to | the freedom to · the right to | the right to · autonomy (only if she can use it) | free (no cost) mixed with free (at liberty) in one sentence |
| pollution | dirty air | air pollution · exhaust fumes | emissions (gases only) · air pollution | climate change (a different problem) · rubbish · the environment (too wide) |
| public health | people's health | public health | public health · the health of the population | healthcare (the service) · hygiene · healthy (an adjective) |
| crime / criminals | crime · criminals | crime · offenders | offending · offenders | sin · violence (one kind of crime) · prisoners (already caught) |
| increase / growing / rise | grow · go up | rise · increase · a growing number of | rise · growth in | soar · explode · skyrocket · boom (stronger, informal) |
| problem | problem | problem · difficulty | problem · difficulty · challenge | crisis · disaster (stronger) · trouble (informal) · issue (neutral: a debate, not a harm) |
| causes / reasons | causes · reasons | causes · factors | causes · drivers · factors | excuses · purposes (an aim, not a cause) · sources |
| measures / solutions | steps · things to do | measures · responses | measures · remedies · responses | cures · methods · ways out |
| important / vital / essential | important | significant · necessary | significant · necessary | paramount · crucial · of utmost importance (each stronger than "important"; "essential" in a prompt is already near-absolute) |

Rule for the whole table: **a synonym is safe only if it is not stronger, not weaker and not wider than the prompt's word.** IF in doubt THEN keep the prompt's word and change the grammar round it instead (rung 2).

### DECODE on the six pilot prompts [run for the regex signals; the claim tables are hand-read]

| Prompt | Box → type | Claims and facts (subject · **verb** · object) | Strong words → side | Doer | Topic nouns | Core Topic 6 → 7 → 8 (rung) |
|---|---|---|---|---|---|---|
| p-cars-city | "Discuss both views …" → DISCUSS | A: governments · **should ban** · private cars in city centres (to reduce pollution) · B: individuals · **should have the right to drive** · wherever they wish | wherever → B; "ban" is a total measure → A | governments | private cars, city centres, pollution, the right to drive | government control over private cars in city centres (1) → government control over the use of privately owned cars in city centres (2) → the regulation of private cars in city centres (3) |
| p-fast-food-tax | "Discuss both views …" → DISCUSS | A: (nobody) · **should be imposed** · heavy taxes on fast food (to improve public health) · B: people · **should be free to choose** · what they eat | entirely → B | none (passive) → health: governments | fast food, taxes, public health, choice | the right of the government to change what people eat with taxes → the right of the state to shape what people eat through heavy taxation (2) → the use of taxation to influence what people eat (3) |
| p-cctv-everywhere | "Do the advantages … outweigh …?" → ADVANTAGE | fact: surveillance cameras · **are installed** · in schools, shopping centres, stations and streets · supporters: this · **makes** · everyone safer · critics: (it) · **is** · a threat to personal freedom | everyone → supporters (the advantage) | none | cameras, crime / safety, privacy / freedom | the spread of cameras in schools and public places (1) → the growth of camera surveillance in schools and public places (2) → the expansion of camera surveillance across schools and public spaces (3) |
| p-free-transport | "To what extent …?" → OPINION + extent | statement: governments · **(should) make** · buses and trains completely free for all passengers, paid for through taxation · (it is) the best solution | best, completely, all → the statement | governments | buses and trains (transport), free, cities, taxation | free buses and trains that are paid for by taxes (1) → the provision of free buses and trains paid for by taxes (2) → fare-free public transport funded by taxation (3) |
| p-youth-unemployment | "What are the causes …? What measures …?" → PROBLEM, both plural | fact: young people · **leave** university and **are unable to find** · work in the field they studied · fact: employers · **cannot fill** · vacancies | none | none → work / education: governments and universities | graduates, jobs, employers, skills | the gap between graduates' degrees and the jobs that are open (1) → the gap between the qualifications of graduates and the jobs on offer (2) → the mismatch between graduate qualifications and available employment (3) |
| p-rural-youth | "What are the reasons …? Is it a positive or a negative development …?" → TWOPART, "reasons" plural, scope "for the country as a whole" | fact: young people · **leave** · villages and small towns · and · **move to** · the largest cities | none | none; no policy asked | young people, villages, cities, jobs / study | the move of young people from the countryside to big cities (1) → the movement of young people from country areas to big cities (2) → the migration of young people from rural areas to major cities (3) |

### Trace: DECODE on p-fast-food-tax

```
prompt = "Some think heavy taxes should be imposed on fast food to improve public health. Others believe
          people should be entirely free to choose what they eat. Discuss both views and give your own opinion."
1  instruction        = "Discuss both views and give your own opinion."
2  type               = DISCUSS                       (test 1: "discuss both")
3  parts              = [view A, view B, my opinion]   plural.causes = false · plural.measures = false
4  claims[A]          = {subject: none (passive), verb: "should be imposed", object: "heavy taxes on fast food"}
   claims[B]          = {subject: "people", verb: "should be free to choose", object: "what they eat"}
5  absolute           = {found: true, words: ["entirely"], side: B}     extent = false · outweigh = false · scope = none
6  actors.named       = []     actors.doer = []       → Tree D default for health: "governments"
7  topicNouns         = [fast food, tax, health, choose]               (the bank's keyNouns)
8  core (band 7)      = tax → "taxation"; who taxes → "the state"; object → "what people eat"
                      = "the right of the state to shape what people eat through heavy taxation"
   tests: noun phrase ✓ · both views fit ✓ · no purpose of one side ✓ · longest run from the prompt = 1 word ✓
```

---

## 3B. CHOOSE_DIRECTION(signals): Tree S, "Direction"

The direction is **her choice**, but only from the list for the type. The program then branches on it: which facet goes in which body, what each Nuance does, the words of the Position, the shape of the Rationale and the words of the conclusion.

**INPUT** `signals.type`, `signals.absolute`, `signals.extent`, `signals.actors`, and her answer to one question. **OUTPUT** `direction` (a branch code) and the body order.

### Steps

1. Read `signals.type` and ask the question for that type (table below).
2. IF `signals.absolute.found` THEN warn her: *"The view that says '[word]' is the easy one to limit. Agreeing with it completely is the hard direction."* (She may still choose it.)
3. IF her answer is "both are right", "it depends" or "there are two sides" THEN it is not a direction: ask again with the list.
4. Set the **body order**: IF she favours one side THEN **the side she rejects goes in Body A and the side she favours in Body B** (the essay then ends next to her verdict). ELSE keep the prompt's order. [My proposal: the skill does not state an order rule; see doubt 5.]
5. Set the Nuance jobs: the Nuance of a side she **rejects** says why it loses (a rebuttal). The Nuance of a side she **favours** is a concession, and her Position must answer it (an exemption, a condition, a second measure).

### The branches

**DISCUSS.** *"Which view do you favour, or on what terms would you combine them?"*

| | D1 favour view A | D2 favour view B | D3 combine on stated terms |
|---|---|---|---|
| Body A holds | view B (rejected) | view A (rejected) | view A |
| Body B holds | view A (favoured) | view B (favoured) | view B |
| Nuance in Body A | why the rejected view loses | why the rejected view loses | the limit of view A |
| Nuance in Body B | a concession the Position answers | a concession the Position answers | the limit of view B |
| Position (Band 7) | [value A] *should come first:* actor *should* …*, with exemptions for* … | [value B] *should be kept:* actor *should* …*, rather than* [view A's measure] | actor *should* [limited form of A] *while* [what B keeps] |
| Concession frame at Band 8 | *Although* [B's value] *matters,* … | *Although* [A's aim] *is sound,* … | none needed: the terms are the concession |
| Rationale shape | a harm to many outweighs a cost to a few who can be helped | a right may be limited only when nothing milder works | a good policy must deliver both goods |
| Conclusion (P4) | actor *should* [A] *and help* [those B protects] | actor *should* [mild measure] *before / instead of* [A's measure] | actor *should* [A-lite] *first and* [B-keep] |
| Bank card | 2 | 2 | 1 |

**OPINION.** *"Do you agree, disagree, partly agree, or agree only on a condition?"*

| | O1 agree | O2 disagree | O3 partly agree | O4 agree with a condition |
|---|---|---|---|---|
| Body A holds | reason 1 for | reason 1 against | the part she accepts | the reason it is right |
| Body B holds | reason 2 for (the stronger) | reason 2 against (the stronger) | the part she rejects | the condition, as the thing that can go wrong |
| Nuance in Body A | limit of reason 1 | the part of the statement she accepts | limit of the accepted part | limit of the reason |
| Nuance in Body B | limit of reason 2, or the counter-argument and her rebuttal | limit of reason 2 | why the rejected part fails | how the condition can be met |
| Position head (6 / 7 / 8) | mostly right / largely right / largely justified | mostly wrong / largely mistaken / largely mistaken | only partly right / only partly right / justified only in part | right only if / right only if / justified only where |
| After the colon | actor *should* A*, although* B | actor *should* A *rather than* B | [accepted]*, but* [rejected] — **both parts named** | [the condition] |
| Rationale shape | what the policy gets right, as a principle | what really changes behaviour, as a principle | where the line falls and why | why the condition decides it |
| Conclusion (P4) | *I largely agree:* actor *should* … | *I largely disagree:* actor *should* … | *I agree only in part:* actor *should* A *but not* B | actor *should* … *only if* … |
| Bank card | 3 (O1) | 3 (O2) | 3 (O3) | 3 (O4) |

IF `signals.absolute.found` in the statement (5 of the 6 Opinion prompts) THEN O1 needs a Position that still limits the absolute ("largely right", never "completely right"), and O2 / O3 name the absolute and reject it ("rather than abolish fares **entirely**").

**ADVANTAGE.** *"Which side is heavier? Always, or only on a condition?"*

| | A1 advantages outweigh | A2 disadvantages outweigh | A3 outweigh only if a condition holds |
|---|---|---|---|
| Body A holds | the main advantage | the main advantage | the main advantage |
| Body B holds | the main disadvantage | the main disadvantage | the main disadvantage |
| Nuance in Body A | limit of the advantage (small) | **why the advantage is smaller than it looks** | limit of the advantage |
| Nuance in Body B | **how far the disadvantage is already managed** | why the disadvantage cannot be managed away | **how far it can be managed → this becomes the condition** |
| Position | *the advantages clearly outweigh the disadvantages* | *the disadvantages outweigh the advantages, because* … | *the advantages outweigh the disadvantages, as long as* [Nuance B's control] |
| Rationale shape | a large gain against a small, shrinking cost | a harm that cannot be undone against a gain that can be had another way | a risk that rules can contain weighs less than a gain that is hard to replace |
| Conclusion (P4) | X *is far more beneficial than harmful* | X *does more harm than good* | X *is more beneficial than harmful, provided that* … |
| Bank card | 4 (A1) | 4 (A2) | 4 (A3) |

The body order stays advantage → disadvantage in all three (the Type Switch Card fixes the jobs). The direction changes the **Nuances**, not the order.

**PROBLEM.** Three small choices, not one. *"Which cause is the main one? Which measure comes first? Who must act?"*

| Choice | Rule | Changes |
|---|---|---|
| P-cause: main cause → Facet A; second cause → Nuance A | the main cause is the one her main measure can answer | Facet A, Nuance A |
| P-measure: first measure → Facet B; second measure → the sentence after Nuance B | each measure must answer a named cause (draw the arrow) | Facet B, the extra sentence, the order words in the Position (*first … then*) |
| P-actor | IF `signals.actors.doer` is not empty THEN each named actor gets a measure. ELSE the domain default (Tree D) | the subject of the Position and of each measure |

Position: actors *must first* [measure 1]*, and then* [measure 2]. Rationale shape: the measure works because it removes the cause, not the symptom. Conclusion: actor *must begin by* …*, and then* …. Bank card 5.

**TWOPART** (with "positive or negative"). Question 1 has no direction: it is answered with reasons. *"For question 2: positive, negative, or mixed on a condition?"*

| | T1 positive | T2 negative | T3 mixed, with a condition |
|---|---|---|---|
| Body A holds | the answer to question 1 | the same | the same |
| Body B holds | the main gain | the main harm | the gain for one group and the harm for another |
| Nuance in Body B | the cost that remains | what partly makes up for the harm | the condition that would tip it |
| Position | *this* … *is a positive development overall, as long as* … | *this* … *is a negative development overall, although it benefits* … | *this* … *benefits* A *but harms* B *unless* … |
| Mechanism lead-in at Band 8 | *The gain stems from* | *The harm operates through* | either, by the side described |
| Rationale shape | what the country gains when … | what a country wastes when … | who should not pay for whose gain |
| Conclusion (P4) | *on balance,* scope *gains more than it loses* | *on balance,* scope *loses more than it gains* | scope *gains only if* … |
| Bank card | 6 (T1) | 6 (T2) | 6 (T3) |

IF `signals.scope` is set THEN the Position and the conclusion name it, reworded ("for the country as a whole" → "for the nation", "the country").

### Trace: one prompt, two directions (p-cars-city, Band 7; both essays are in `pilot.json` and `selftest.txt`)

```
signals.type = DISCUSS · absolute = {wherever, side B} · totalMeasure = true (ban, side A) · actors.doer = [governments]

                      direction = D3 (combine on terms)                  direction = D1 (favour view A: clean air)
bodyOrder             A = view A (ban), B = view B (freedom)             A = view B (freedom, rejected), B = view A (favoured)
facetA                the urgent need to reduce the pollution that       the freedom of each person to move around and
                      city traffic creates                               travel as they choose
nuanceA  job          limit of view A                                    why the rejected view loses
         text         a full ban creates problems for workers with       unlimited driving builds up into constant traffic
                      no good bus or train service                       jams and dirty air
facetB                the freedom of each person to move around …        the urgent need to reduce the pollution …
nuanceB  job          limit of view B                                    a concession the Position must answer
         text         unlimited driving builds up into constant          a full ban creates problems for workers with no
                      traffic jams and dirty air                         good bus or train service
position (card)       card 1                                             card 2
         text         councils should invest in public transport         cleaner air should come first: councils should close
                      while phasing out the dirtiest vehicles            the busiest central streets to private cars, with
                                                                         exemptions for workers who have no other transport
extra after nuanceB   When everyone drives at the same time,             This is why such a ban needs exemptions for night
                      nobody moves quickly.                              workers.
rationale             good city policy has to protect the environment    dirty air harms everyone who breathes it, while the
                      and keep people able to travel                     problems of a ban fall on a few people who can be helped
positionR (P4)        cities should improve buses and trains while       cities should keep most cars out of their busiest
                      gradually taking the most polluting cars off       streets and help the workers who still need to drive
                      the road
RUN Wards             no red, no amber · 274 words                       no red, no amber · 287 words
```

The same four bank values fill both essays (two Facets, two Nuances, with their Mechanisms and Examples); only their **places and jobs** change. The Position, the Rationale, the restated Position and one extra sentence are new for D1.

---

## 4. The rules: SLOT_JOB and the decision trees the other functions call

Ask in order; the first YES wins.

### Tree A. Question type → the job of each slot

**Function header: SLOT_JOB(type, v).** INPUT `signals.type`, the variable's name, `direction`. Steps: 1. Find the row of the Type Switch Card for the type. 2. Read the column for the variable. 3. IF `direction` swaps the bodies (Tree S, D1) THEN Facet A and Facet B change places, and so do their Mechanisms, Examples and Nuances. 4. IF `signals.plural.causes` THEN Nuance A's job becomes "a second cause / reason"; IF `signals.plural.measures` THEN add the job "a second measure" after Nuance B. OUTPUT the job, as the question she asks herself (ASK).

```
Trace: SLOT_JOB on p-youth-unemployment
type = PROBLEM · plural.causes = true · plural.measures = true
facetA.job   = "The main cause"                         nuanceA.job = "A second cause"
facetB.job   = "The solution that answers it"           nuanceB.job = "Its limit, plus a second measure"
position.job = "What must happen first"                 + extra after nuanceB: "a second measure"
```

The Type Switch Card (`LAB.TYPE_SWITCH`), word for word:

| Type | Facet A | Nuance A | Facet B | Nuance B | Position | Trap |
|---|---|---|---|---|---|---|
| Discuss both views | View A | Limit of view A | View B | Limit of view B | Your view: one side favoured, or the terms on which you combine them | Both views get a full paragraph |
| Opinion (agree / disagree) | Reason 1, or the part you accept | Limit of reason 1 | Reason 2, or the part you reject | Its limit, or your rebuttal | Agree, disagree or partly agree, and how far | "Partly" must name both parts |
| Advantages / disadvantages | The main advantage | Limit of the advantage | The main disadvantage | How far it can be managed | Which side outweighs | A verdict even when the prompt does not say "outweigh" |
| Problem / solution | The main cause | A second cause | The solution that answers it | Its limit, plus a second measure | What must happen first | Two causes and two measures when the prompt is plural |
| Two-part question | Answer to question 1 | Limit of that answer | Answer to question 2 | Limit of that answer | The direct answer to the evaluative question | Each question in its own paragraph |

Questions the tree asks after S1:
1. **A1 plural?** (S2) → Nuance A = second cause or reason; an extra sentence after Nuance B names the second measure.
2. **A2 Opinion: are both facets on her side?** If Facet B is the other side's argument, Nuance B is her rebuttal and the Band 8 line for Body B changes (section 7).
3. **A3 polarity of each facet** [judge]: is the facet something that *works* (a policy, an advantage, a solution, a reason for), or something that *goes wrong* (a cause, a disadvantage, a reason against, a bad effect)? At Band 8 this picks the mechanism lead-in (5.3). At Bands 6 and 7 the template's "It works by" is fixed; see doubt 8.

### Tree B. The words of the Position

Position = **[degree head]** + **subject** + **verdict verb** + **what** + **terms**.

1. **OPINION?** → a degree head, then a colon, then the alternative:
   - S3 on (always, in this bank) → the head must hold a degree word.
   - S4 on (the statement holds an absolute word) and she rejects the absolute but accepts the aim → "largely mistaken / mostly wrong", and the Position ends by naming the absolute and rejecting it ("rather than abolish fares entirely").
   - "partly" → the Position names the part accepted **and** the part rejected, joined by "but".
2. **ADVANTAGE?** → "the advantages outweigh the disadvantages" (or the reverse) + a condition word by band (if / as long as / provided that) + the condition, which comes from Nuance B.
3. **PROBLEM?** → actor(s) (Tree D) + **must** + measure for the main cause + ordering word (first … then) + second measure.
4. **TWOPART with an evaluative question?** → "this [movement] is [degree] a negative / positive development for [scope]" + concession (even if / although / even though), which comes from the Nuances. No "should" unless the prompt asks what should be done.
5. **DISCUSS** → actor + **should** + the action taken from side A in a limited form + (while / rather than) + what side B keeps.

Checks on every Position [run on the pilot]:
- **It is a verdict, not a hedge.** The verdict verb (should, must, outweigh, is) carries no "may / might / could / perhaps". Hedges go on the terms and in the bodies. Reject: `/\b(may|might|could|perhaps|possibly) (be |out)?(outweigh|a (positive|negative)|right|wrong)/i`, `/\bit depends\b/i`, `/\bboth (views|sides)( of [a-z ]+)? have\b/i`.
- **It does not repeat the prompt's absolute word**, unless the word comes within six words after "rather than", "not", "instead of" or "without".
- **It limits what it asks for**: one limiting word from the band's list (5.6).
- **The restated Position (P4)** starts with, or contains, one of the Ward's stance markers (5.6), or the `position` Ward reports "not restated".

### Tree C. The frame of each Nuance

A Nuance is a full clause. The tree picks its **pattern**; the frame supplies the linker.

| # | Ask | Pattern | Used in the pilot |
|---|---|---|---|
| C1 | PROBLEM, Nuance A? | **second cause**: "a second cause is that + clause" on the Universal template; a plain clause after the Band 8 line "A second factor makes matters worse:" | youth-unemployment A |
| C2 | PROBLEM, Nuance B? | **limit, then a second measure**: the limit as a clause; then an extra sentence with the words "second measure" | youth-unemployment B |
| C3 | Does this side's claim hold an absolute word (S4), or is it a total measure (S4b)? | **attack the absolute**: the subject is the absolute as a noun phrase ("a full ban", "unlimited driving"); or the case the absolute forgets ("a determined offender simply moves to …") | cars A and B, cctv A |
| C4 | Does the facet only work when something else is true? | **condition**: "X needs / depends on Y" (6, 7) · "X … only where Y" (8) · "a city with … could …" | fast-food B, free-transport B |
| C5 | ADVANTAGE, Nuance B? | **manageability**: control measure + reduce verb + "much of" + the harm | cctv B |
| C6 | Otherwise | **cost or offset**: who pays, who is helped anyway, or what partly makes up for the loss | fast-food A, free-transport A, rural-youth A and B |

**Tension (S9) picks the cost noun** in C3 and C6: freedom-regulation → the people who lose a freedom or are hurt by unlimited freedom (workers with no bus; traffic jams) · individual-collective → who pays (the poorest families, taxpayers) · short-long → time (years before; soon out of date) · tradition-progress → who or what is left behind · prevention-cure → what is treated too late.

Checks on every Nuance [run]: section 6, plus **the Position still stands after it** [judge]: *"After your Nuance, is your Position still true?"*

### Tree D. Actor and modal (Position and measures)

1. **The prompt names a doer (S5 doer)?** → that actor is the subject. It may be reworded to the scale of the topic (governments → councils for a city topic), but the restated Position must use a subject the Ward knows (5.6). If the prompt names several doers (p-teen-sleep: schools, parents, governments), the Position says who does what.
2. **No doer, but the type is PROBLEM, or the claim is a passive "should be"?** → the default actor for the domain: education → schools / universities · environment → governments / cities · technology → governments / schools · health → governments · crime → governments / the authorities · government → governments · work → employers / governments · culture → governments.
3. **No policy is asked for (ADVANTAGE, TWOPART evaluation)?** → the subject is the development itself ("the advantages", "this movement", "cameras"). No modal of obligation.

Modal by the kind of claim:

| Claim | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| recommendation (Discuss, Opinion) | should | should | should |
| precondition (Problem: what must happen first) | must | must | must |
| an option, a concession | can, could | could | could |
| a result that the example does not prove | can, often, may | may, tends to, is likely to | would, tends to, is likely to, might |
| a general truth (Rationale) | present simple, must | present simple, has to | present simple |

Agreement: store the subject with its number. Plural subjects (governments, councils, cities, universities) take the base form; "the state", "the government" take -s in the present simple. With a modal there is no -s.

### Tree E. Domain words

1. Read the domain (S7). Open its kit from Module 10 (`topic-10.js` m10s2), copied in 5.11.
2. Put a kit pair in a slot **only if the pair is true to the idea**. "Recidivism rates" in an essay about exams is an error, however rare the word (the lesson's own example).
3. Band filter: Band 6 uses the plain partner (cut pollution; health adverts). Band 7 uses one or two kit pairs. Band 8 uses the pair that is exact, and nothing rarer.
4. **The downgrade rule** (m10s1): significant over paramount, reduce over curtail, many over a plethora of. The pilot's list for the C1 bank is in 5.11.

### Tree F. Reference, substitution and the linker budget

By paragraph:

| Paragraph | Reference | Sentence-opening linkers allowed |
|---|---|---|
| P1 | none needed; the Core Topic is named once in full | 0 |
| P2 | the facet in full once; then "It" (frame); one extra sentence opens with a reference phrase from 5.9 | 1 (the nuance linker) |
| P3 | the same | 1 |
| P4 | "this" + noun for the Position; no new noun | 1 at Bands 6–7 ("In conclusion"); 0 at Band 8 |

- Budget [run]: linker-first sentences ≤ 30% (the Ward's limit). The pilot's Band 6 and 7 essays run at 2 of 11–14 by the Ward's list and 3 of 11–14 by a wider list that adds *yet, even so, still, ultimately, for example*.
- Target for reference phrases the Ward can see: **at least 2 at every band** (below 2 the Ward is amber); the method's aim is 3 or more at Band 7 and Band 8.
- Extra sentences at Bands 7 and 8 open with a reference phrase, never with a counter or adder (*Firstly, Moreover, In addition, Also*). Module 07: "A listed linker is a sign; a reference word is a link."
- Before any linker is written, name the relation (contrast, concession, result, example). 5.10 has the table.

### Tree G. Band wording, slot by slot

| Slot | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| Core Topic | everyday head noun (rules, control, idea, spread, gap, move) | nominalised head (-tion, -ment, -ance) + of + topic + place | the exact nominalised head; at most two abstract nouns in a row |
| Facet | "the need to / the freedom of each person to / the way X helps" | head noun + a relative clause or "of" phrase | nominalised, with one domain pair |
| Mechanism | -ing + object, one step ("so people buy less") | -ing + object + one result step (", which makes …", "until …", "while …") | -ing + exact object + one result step; the hedged result goes in an extra sentence |
| Example | a kind of case in everyday nouns | a kind of case, more exact | the named kind ("the low-emission zone") or a checked case |
| Nuance | one clause, present simple, "can" | a condition or a relative clause ("with no …", "depends on") | a hedged modal (would, tends to) + an exact verb (strand, offset); one subordinate clause at most |
| Position | actor + should + verb + and + verb | actor + should + verb + while / rather than + -ing | the same with exact verbs (phase out, subsidise) and a named limit |
| Rationale | a plain general truth | a principle with a condition ("only … when", "not just when") | one principle that covers both Nuances |
| Extras | short simple sentences | one reference opener; one complex sentence | one structural swap per body at most; the two bodies use different swaps |

Measures [run on the pilot, to be re-tested on 37]:

| Measure | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| words of 9+ letters in the essay (pilot mean; range) | 3.6% (1.8–5.2) | 7.3% (5.4–9.7) | 10.7% (9.4–13.4) |
| suggested cap | 6% | 10% | 14% |
| subordinators per slot value (which, that, who, where, when, while, until, so that, as long as, …) | 0.51 | 0.63 | 0.69 |
| words per slot: mechanism | 9–15 | 11–22 | 12–21 |
| words per slot: nuance | 10–17 | 11–18 | 12–19 |

The caps are not Band descriptors. They are a guard against the "over-ornate" fault: the bank's own values run at A2 5.8% · B1 9.3% · B2 9.4% · **C1 21.8%** long words [run, all 407 values per tier].

---

## 5. LOOKUP: the IF → THEN language bank

How to read each table: **IF** the signal in the left column is on, **THEN** build the slot from the words in the band's column. Words in *italics* are the fixed parts; the rest comes from the prompt's bank.

**Function header: LOOKUP(signals, v, band, direction).** INPUT the `signals` record, the variable, the band, the direction. Steps: 1. Collect every card whose IF is true for this variable (5.0; `bank.json` holds the same cards with the same keys). 2. IF two cards fit (for a Nuance: an absolute word **and** a who-pays tension) THEN the first in Tree C's order wins. 3. Take the row for her band. 4. IF no card fits THEN use the wider table for the variable (5.1–5.12). OUTPUT `{pattern, words[], grammar, example, never[]}`.

`bank.json` entry shape: `{card, signal, variable, band, direction, pattern, words[], grammar, example, never[]}`; 81 entries, 57 with a pilot sentence as `example` (each one checked to be word for word in `pilot.json`).

### 5.0 Rule cards: the exact words, pattern and grammar for each signal

Each card is one IF. Each row is one band. **Pattern** = the sentence shape to copy. **Ready words** = choose from these and no others until they are automatic. **Model** = a sentence from the pilot (`pilot.json`); "(not compiled)" marks a model written for this card only. **NEVER** = the near-miss errors the High steps use as wrong options. The tables in 5.1–5.12 give the wider lists behind the cards.

**Card 1. IF the type is DISCUSS and her direction is "combine on stated terms" (Tree S, D3) THEN Position**

| Band | Pattern | Ready words | Model | Grammar | NEVER |
|---|---|---|---|---|---|
| 6 | actor + *should* + verb 1 + *and* + *slowly* + verb 2 | should · and · slowly · the dirtiest · the worst | cities should improve their buses and trains and slowly remove the dirtiest cars | present; one modal; two base verbs joined by "and" | both views have good points · I think it depends · must (too strong) · all cars |
| 7 | actor + *should* + verb 1 + *while* + verb-ing 2 | should · while · gradually · phasing out · the most polluting · the clearly harmful | councils should invest in public transport while phasing out the dirtiest vehicles | "while" + -ing (same subject) | while + base verb ("while phase out") · although … but · should to |
| 8 | actor + *should* + verb 1 + *while* + verb-ing 2*, rather than* + the prompt's total measure | should · while · rather than · outright · phase out · subsidising | city authorities should phase out the most polluting vehicles while expanding public transport, rather than ban cars outright | "rather than" + base verb; the absolute word only after "rather than" | may perhaps consider · a ban on all cars · it could be argued that both |

**Card 2. IF the type is DISCUSS and she favours one view (D1, D2) THEN Position**

| Band | Pattern | Ready words | Model | Grammar | NEVER |
|---|---|---|---|---|---|
| 6 | favoured value + *is more important:* actor + *should* + verb*, but* + help for the losers | is more important · should · but · help | clean air is more important: cities should close the busiest streets to cars, but help workers who must drive (not compiled) | colon after the head; "but" joins two full clauses | I agree with the first view (names no action) · both are important |
| 7 | favoured value + *should come first:* actor + *should* + verb*, with exemptions for* + the people in the other side's Nuance | should come first · with exemptions for · who have no | cleaner air should come first: councils should close the busiest central streets to private cars, with exemptions for workers who have no other transport | "with" + noun phrase + relative clause | should come first, although the other view is also right (gives the verdict away) |
| 8 | favoured value + *must take priority:* actor + *should* + verb*, provided that* + safeguard | must take priority · provided that · exempt · those for whom | clean air must take priority: city authorities should close central streets to private cars, provided that those for whom no alternative exists are exempt (not compiled) | "provided that" + clause, present simple | undeniably · the only solution · without exception |

**Card 3. IF the type is OPINION and the rubric says "to what extent" THEN Position (by direction)**

| Direction | Band 6 | Band 7 | Band 8 | NEVER |
|---|---|---|---|---|
| disagree (O2) | *this idea is mostly wrong:* actor *should* A *instead of* B-ing. Model: this idea is mostly wrong: governments should keep fares low and improve services instead of ending fares | *this policy is largely mistaken:* actor *should* A *rather than* B. Model: this policy is largely mistaken: governments should keep fares low and spend on frequency and coverage rather than abolish fares | *this proposal is largely mistaken:* actor *should* A *rather than* B *entirely*. Model: this proposal is largely mistaken: governments should subsidise fares and invest in frequency and coverage rather than abolish fares entirely | I totally disagree · I completely disagree (the prompt's own absolute) · I disagree to some extent (no "what") · this is a bad idea |
| agree (O1) | *this idea is mostly right:* actor *should* A*, because* B | *this policy is largely right:* actor *should* A*, although* B | *this proposal is largely justified:* actor *should* A*, even though* B | I strongly agree with this statement (and nothing else) · this is the best solution (repeats the absolute) |
| partly (O3) | *this idea is only partly right:* A*, but* B | *this policy is only partly right:* A*, but* B | *this proposal is justified only in part:* A*, but* B | I partly agree (names neither part) · somewhat · more or less |
| agree with a condition (O4) | *this idea is right only if* + clause | *this policy is right only if* + clause | *this proposal is justified only where* + clause | it depends on the situation · maybe |

Ready words: Band 6 mostly · only partly · only if · instead of · Band 7 largely · only partly · only if · rather than · Band 8 largely · only in part · only where · rather than … entirely. Grammar: the head is a full clause in the present simple with "be" + adjective; a colon; then actor + should + base verb. "Rather than" takes the base form (rather than **abolish**), "instead of" takes -ing (instead of **ending**).

**Card 4. IF the type is ADVANTAGE THEN Position (by direction)**

| Direction | Band 6 | Band 7 | Band 8 | NEVER |
|---|---|---|---|---|
| outweigh on a condition (A3) | *the advantages outweigh the disadvantages if* + two short clauses. Model: … if videos are kept for a short time and few people can see them | … *, as long as* + two passive clauses. Model: the advantages outweigh the disadvantages, as long as footage is kept only briefly and access to it is tightly controlled | … *, provided that* + two passive clauses. Model: … provided that footage is retained briefly and access to it is tightly controlled | the advantages may outweigh (a hedge on the verdict) · there are advantages and disadvantages · outweight · overweigh |
| advantages heavier (A1) | *the advantages are clearly greater than the disadvantages* | *the advantages clearly outweigh the disadvantages* | *the benefits clearly outweigh the costs* | far outweigh in every case · totally |
| disadvantages heavier (A2) | *the disadvantages are greater than the advantages, because* + clause | *the disadvantages outweigh the advantages, because* + clause | *the costs outweigh the benefits, since* + clause | this development is bad (no weighing word) |

Ready words: outweigh · are greater than · clearly · if / as long as / provided that · so long as (P4). Grammar: plural subject + base form ("the advantages outweigh", never "outweighs"); the condition in the present simple passive ("is kept", "is controlled"); no "will" after if / as long as / provided that.

**Card 5. IF the type is PROBLEM THEN Position**

| Band | Pattern | Ready words | Model | Grammar | NEVER |
|---|---|---|---|---|---|
| 6 | actors + *must first* + verb 1 + *and then* + verb 2 | must · first · and then · each | governments and universities must first plan courses around the jobs that exist and then add work practice to each course | must + base verb; "first … then" | the government should solve this problem (names no measure) · could maybe |
| 7 | actors + *must* + verb 1 + *and* + verb 2*, with* + measure 2 | must · according to · with a … for | governments and universities must fund places and design courses according to where the jobs are, with a placement for every student | must + two base verbs | measures should be taken (passive with no actor) · solutions that match no cause |
| 8 | actors + *must first* + verb 1*, and then* + verb 2 | must first · and then · align … with · build … into | governments and universities must first align places and curricula with labour-market demand, and then build a work placement into each course | must + base; comma before "and then" | it is imperative that · a multi-pronged approach · could (the rubric's word: too weak for the verdict) |

**Card 6. IF the type is TWOPART with "positive or negative" THEN Position (by direction)**

| Direction | Band 6 | Band 7 | Band 8 | NEVER |
|---|---|---|---|---|
| negative (T2) | *this* [move] *is mostly bad for* scope*, even if it helps* + who. Model: this move is mostly bad for the country, even if it helps the young people who leave | *this* [movement] *is a negative development overall, although it benefits* + who | *this* [movement] *is, on balance, a negative development for* scope*, even though it rewards* + who. Model: this movement is, on balance, a negative development for the nation, even though it rewards many who leave | it has both positive and negative sides · it might be negative · it is a bad thing |
| positive (T1) | *this* [change] *is mostly good for* scope*, if* + condition | *this* [change] *is a positive development overall, as long as* + condition | *this* [change] *is, on balance, a positive development for* scope*, provided that* + condition | it is totally positive · progress cannot be stopped |
| mixed, with a condition (T3) | *this* [change] *is good for* A *but bad for* B *unless* + condition | *this* [change] *benefits* A *but harms* B *unless* + condition | *this* [change] *serves* A *at the expense of* B *unless* + condition | it depends · there are two sides |

Ready words: mostly · overall · on balance · even if / although / even though · unless. Grammar: "be" + adjective or "a + adjective + development"; the scope from the rubric, reworded (the country → the nation); present simple.

**Card 7. IF a claim holds "entirely / completely / fully / outright" (S4) THEN Nuance on that side = a condition (Tree C4)**

| Band | Pattern | Ready words | Model | Grammar | NEVER |
|---|---|---|---|---|---|
| 6 | *real* + noun + *needs* + noun*, and* + what goes wrong | real · needs · and · from an early age | real choice needs good information, and adverts shape what children like from an early age | present simple; two clauses joined by "and" | always · never · nobody is free · but (the frame already says "Even so") |
| 7 | *real* + noun + *depends on* + noun*, while* + what goes wrong | depends on · while · only when · as long as · unless | real choice depends on good information, while advertising shapes taste from early childhood | present simple; "while" for contrast | definitely · obviously · yet (two contrast words in one sentence) |
| 8 | *a* + noun + *is* + adjective + *only where* + clause*, and* + passive clause | only where · only when · provided that · are shaped by | a choice is free only where the chooser is informed, and tastes are shaped by advertising from early childhood | "only where" + clause; one passive | presupposes · conditioned by marketing (rare words that add nothing) · in no way |

Hedge for the Position on the same prompt: Band 6 *can, often* · Band 7 *tends to, is likely to* · Band 8 *tends to, would*. NEVER on any band: *always, definitely, completely* (her own absolute).

**Card 8. IF a claim is a total measure (ban, abolish, replace) or holds "all / every / everyone / wherever" THEN Nuance on that side = attack the absolute (Tree C3)**

| Band | Pattern | Ready words | Model | Grammar | NEVER |
|---|---|---|---|---|---|
| 6 | *a full* + noun + verb + people + *who have no* + noun · *too much* + noun + *leads to* + harm | a full · too much · who have no · leads to | a full ban hurts workers who have no good bus or train · too much driving leads to traffic jams and dirty air | present simple | all workers · everyone suffers · a ban is bad |
| 7 | *a full* + noun + *creates problems for* + people + *with no* + noun · *unlimited* + noun + *builds up into* + harm | a full · a total · unlimited · with no · creates problems for | a full ban creates problems for workers with no good bus or train service · unlimited driving builds up into constant traffic jams and dirty air | present simple; "with no" + noun phrase | a ban cannot work at all · completely useless |
| 8 | *an outright* + noun + *would* + exact verb + people + *for whom no* + noun + *is available* · *unrestricted* + noun + *tends to produce* + harm | an outright · unrestricted · would · tends to · strand · for whom | an outright ban would strand commuters for whom no bus or train is available · unrestricted driving tends to produce the congestion and polluted air that limit everyone's freedom | would + base (a result not yet seen); "for whom" relative clause | abandons (too strong) · compounding gridlock · inevitably |

The forgotten case, for "everyone" (cctv): Band 6 *a thief can simply move to the next street that has no camera* · Band 7 *a determined offender simply moves to the nearest street without a camera* · Band 8 *a determined offender simply relocates to the nearest street without a camera*. NEVER: *cameras do not work* (abandons the Position).

**Card 9. IF the prompt names a doer (S5) THEN the subject of the Position and of each measure**

| Named | Band 6 | Band 7 | Band 8 | In P4 (the Ward's list) | NEVER |
|---|---|---|---|---|---|
| governments (national topic) | governments · the government | governments · the state | governments · policymakers | governments · the state · policymakers | the country · leaders · politicians · the authority |
| governments (city topic) | cities | councils | city authorities | cities · councils · authorities · governments | municipalities (the Ward does not see it) · mayors |
| schools | schools | schools | schools | schools · teachers | education (not an actor) |
| parents / families | parents · families | parents · families | parents · families | parents · families | adults · the home |
| nobody named, policy needed | governments (health, environment, crime, government, culture) · schools / universities (education) · employers (work) | the same | the same | the same | they · people · we (as the only actor) · passive with no actor ("measures should be taken") |

Grammar: plural subject + should / must + base verb. One measure per named actor (p-teen-sleep names three).

**Card 10. IF the rubric says "causes" / "reasons" (plural) THEN Nuance A; IF it says "measures" THEN the sentence after Nuance B**

| Band | Second cause (Nuance A) | Second measure (extra sentence) | Grammar | NEVER |
|---|---|---|---|---|
| 6 | *a second cause is that* + clause. Model: a second cause is that students pick a course years before they know which jobs will exist | *This is why a second measure is needed:* + clause. Model: This is why a second measure is needed: work experience lets students see real jobs early. | "that" + full clause; present simple | Secondly, · Another reason, (a fragment) · many causes |
| 7 | *a second cause is that* + clause. Model: a second cause is that families choose a course years before they can see which jobs will exist | *This is why the second measure matters:* + clause. Model: This is why the second measure matters: placements show students real jobs early. | the same | Moreover, · In addition, · a measure that answers no cause |
| 8 | (after the frame's "A second factor makes matters worse:") subject + *must* + verb + *when they cannot yet* + verb. Model: families must choose a course when they cannot yet see which jobs will exist | *Hence the second measure:* + clause. Model: Hence the second measure: a placement lets students test a career before it is too late to change. | "Hence" + noun phrase + colon | Furthermore, · a plethora of factors · compounding |

**Card 11. IF the facet makes something smaller (Mechanism: "less")**

| Band | Pattern | Ready words | Model | Grammar | NEVER |
|---|---|---|---|---|---|
| 6 | verb-ing + thing + *that* + people + verb · *making* X *cost more so* people *buy less of it* | cutting · making … cost more · so · less | cutting the fumes that people breathe in busy streets · making unhealthy food cost more so people buy less of it | -ing phrase; "so" + clause | by cutting (the frame says "by") · a cut in fumes (a noun phrase) · make pollution less |
| 7 | verb-ing + thing + relative clause · *making* X *cost more until* people *clearly buy less of them* | cutting · reducing · until · clearly | cutting the exhaust fumes that people breathe in crowded city districts · making unhealthy products cost more until people clearly buy less of them | -ing + relative clause; "until" + clause | curtailing · reduce (base form) · because it reduces (a clause) |
| 8 | verb-ing + exact noun + *from* + place · *raising the price of* X *until* buyers *buy noticeably fewer of them* | removing · reducing · raising the price of · until · noticeably | removing exhaust emissions from the streets where most people live and work · raising the price of unhealthy products until shoppers buy noticeably fewer of them | -ing; "fewer" with countable nouns | the marginal cost · measurably shifts · sharply reducing (no evidence for "sharply") |

**Card 12. IF the facet moves people or money (Mechanism: "moved")**

| Band | Pattern | Ready words | Model | NEVER |
|---|---|---|---|---|
| 6 | verb-ing + who + *while* + who else + verb · *paying for* A *instead of* B | bringing · pulling · paying for · while · instead of | bringing walkers onto buses while drivers, who care about time, keep driving · pulling ambitious students to the one place with the courses and jobs | every student (overgeneral) · attract (base form) |
| 7 | *attracting* A *while leaving* B*, who …,* unmoved · *spending the budget on* A *rather than on* B · *directing* money *towards* A | attracting · leaving … unmoved · spending … on · directing … towards · rather than on | attracting people who already walk or cycle while leaving drivers, who care more about time than money, unmoved · directing money and places towards the fields with vacancies and building work placements into every course | every ambitious school leaver · really exist (informal) |
| 8 | the same with *drawing*, *steering*, *channelling* | attracting · drawing · steering · channelling · rather than for | drawing ambitious school leavers to the few places where the courses and careers they want actually exist · channelling students into courses chosen for prestige rather than for the vacancies that exist | funnelling the entirety of · on the basis of prestige rather than of (heavy) |

Grammar: -ing phrase; a non-defining "who" clause between commas; parallel "on … rather than on …".

**Card 13. IF the example is not a checked fact (S10) THEN Example**

| Band | Pattern | Ready words | Model | Grammar | NEVER |
|---|---|---|---|---|---|
| 6 | *a* + place + *where* + present simple · place*, where* + subject + *often* + verb | a city where · a parent who · often · once | a city where free buses fill with people who used to walk, while the roads stay full of cars · station car parks, where thieves often stay away once cameras go up | present simple in the "where" clause | in many cities · research shows · 70% of · crime fell |
| 7 | *a* + place + *whose* + noun + present simple + *while* … · place*, where* + noun + *tends to* + verb + *once* … | a city whose · tends to · once · hardly | a city whose free buses fill with former pedestrians while its car traffic hardly changes · station car parks, where theft from vehicles tends to fall once cameras are installed | "whose"; "tends to" + base | rose sharply · studies have proved · around the world |
| 8 | *the* + named kind*, which* + present simple · the same hypothetical with an exact verb | the …, which · tends to · barely · once | the low-emission zone, which bars the most polluting engines from central districts · the station car park, where vehicle crime tends to fall once cameras are installed | singular generic "the"; non-defining "which" | has been conclusively demonstrated · a named city's figure she has not checked |

**Card 14. IF the cost falls on one group (tension: who pays) THEN Nuance (Tree C6)**

| Band | Pattern | Ready words | Model | NEVER |
|---|---|---|---|---|
| 6 | *these* + noun + *take a bigger part of* + group's + noun | these · a bigger part of · poor families | these taxes take a bigger part of poor families' money | all poor people · the poors · unfair (a judgement with no "how") |
| 7 | *these* + noun + *take a much larger share of* + noun + *from* + superlative group | a much larger share of · the poorest families | these taxes take a much larger share of income from the poorest families | a lot more (informal) · regressive (unless she can explain it) |
| 8 | *such a* + noun + *tends to take a larger share of* + noun + *from* + group | such a · tends to · the poorest households | such a tax tends to take a larger share of income from the poorest households | extracting a disproportionate share (ornate) · invariably |

**Card 15. IF the harm can be controlled (ADVANTAGE, Nuance B; Tree C5) or partly made good (offset; Tree C6)**

| Band | Manageability | Offset | NEVER |
|---|---|---|---|
| 6 | *strict rules on* + two noun clauses + *reduce the danger*. Model: strict rules on how long video is kept and who may see it reduce the danger | A *and* B *partly make up for this*. Model: money sent home and skills brought back partly make up for this | solve the problem completely · there is no danger |
| 7 | *strict limits on* … *remove much of the danger*. Model: strict limits on how long footage is kept and who may see it remove much of the danger | … *partly make up for the loss*. Model: the money migrants send home and the skills some eventually bring back partly make up for the loss | remove all the danger · totally compensate |
| 8 | the same, with *retained* and *view* | … *partly offset the loss* | eliminate · fully mitigate · negate |

Ready words: strict rules / limits on · how long · who may · reduce · remove much of · partly · make up for · offset. Grammar: a long plural subject ("strict limits on how long … and who …") + plural verb ("remove", not "removes"): find the head noun (Module 08 s3).

**Card 16. IF the Position is written THEN Rationale = the principle behind it** (full table in 5.7)

| Band | Pattern | Ready words | Model | Grammar | NEVER |
|---|---|---|---|---|---|
| 6 | *good* + noun + *must* A *and* B · X *is only real when* + clause | good … must · only … when · not just | good city rules must protect the air and let people travel | present simple; a general subject | because (the frame says it) · a new example · a statistic |
| 7 | X *only means something when* + clause · A *can be controlled, while* B + clause | has to · only … when · while · not just when | choice only means something when a cheap and healthy option is actually available nearby | present simple; "while" for contrast | since … (a second "because") · in my opinion |
| 8 | X *is* + adjective + *only where* + clause · *neither* A *nor* B + verb + *both* | only where · not merely when · neither … nor · still worth having when | a city owes its residents both clean air and the means to move, and neither an outright ban nor unrestricted driving provides both | "neither … nor" + singular verb with singular nouns | which the market has not supplied (a new claim) · the only way |

**Card 17. IF she writes an extra sentence THEN open it with a reference phrase, not a linker** (full table in 5.9)

| The last sentence named … | Band 6 | Band 7 | Band 8 | NEVER |
|---|---|---|---|---|
| an action | *Doing so* turns a fast-food meal from a daily habit into a treat. | the same | *Doing so* is likely to mean fewer breathing problems for residents. | Moreover, · Also, · It (when two nouns came before) |
| a ban | *Such a ban* could leave a nurse on a night shift with no way to get to the hospital. | *Such a ban* could leave a nurse on a night shift with no way to reach the hospital. | *Such a ban* might leave a nurse on a night shift with no means of reaching the hospital. | Such ban (no article) · This ban policy |
| the same thing | *The same cameras* also help people to feel safe when they travel alone at night. | *The same cameras* also reassure people travelling alone at night. | *This advantage* extends to investigation: *the same footage* gives detectives evidence that witnesses often cannot supply. | In addition, cameras … (the noun repeated) |
| a trend | — | — | *This trend* tends to feed itself: each graduate who stays adds to the capital's pull. | This trend (after a plan or a policy: the noun must fit) |


### 5.1 Core Topic (variable 1): IF kind of event THEN head noun

| IF the prompt's main verb is about … | look for | Band 6 | Band 7 | Band 8 |
|---|---|---|---|---|
| stopping or limiting something | ban, restrict, limit, stop | *government control over* / *rules on* + thing + place | *government control over the use of* … | *the regulation of* … / *restrictions on* … |
| a tax, a price, something made free | tax, charge, free, paid for | *taxes on* … / *free X that are paid for by taxes* | *the provision of free X paid for by taxes* | *the use of taxation to* + verb / *X funded by taxation* |
| something spreading | now, growing, installed, more and more | *the spread of* … | *the growth of* … | *the expansion of* … *across* … |
| people moving or changing a habit | leave, move, replace, spend time | *the move of* A *from* B *to* C | *the movement of* … | *the migration of* … / *the shift from* A *to* B |
| a gap or a failure | unable to, cannot, far less than | *the gap between* A *and* B | *the gap between the* … *of* A *and* B | *the mismatch between* A *and* B |
| who should pay or care | bear the cost, responsibility | *who should pay for* … → *the cost of* … | *responsibility for* … | *the allocation of responsibility for* … |
| whether public money should go somewhere | fund, spend, support | *government money for* … | *public funding for* … | *public funding of* … |

Grammar (Module 08): the noun with its partner preposition: *the regulation **of***, *a ban **on***, *control **over***, *the gap **between***, *the rise **in***. Head-noun agreement: "The number of cars **has** risen."

Tests: noun phrase (section 6) · both sides fit inside it, and it does not hold one side's purpose ("to cut pollution") [judge: *"Would both views accept this as the name of the debate?"*] · no run of 8 words from the prompt.

### 5.2 Facets (variables 2 and 6): IF slot job (Tree A) THEN head noun

| IF the slot's job is … | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| a view in favour of a measure (Discuss A) | *the need to* + verb | *the urgent need to* + verb / *the use of* X *to* + verb | *the need to* + verb / *the case for* + noun |
| a view in favour of a freedom (Discuss B) | *the freedom of each person to* + verb | *the freedom of individual people to* + verb | *the right of* adults / citizens *to* + verb / *the freedom of individuals to* + verb |
| a reason against a proposal (Opinion) | *the weak effect of* X *on* Y / *the use of* X *to* A*, not to* B | *the weak effect of* X *alone on* Y / *the use of* X *to* A *instead of* B-ing | *the limited influence of* X *on* Y / *the diversion of* X *from* A *to* B |
| the main advantage | *the way* X *helps to* + verb | *the prevention of* … | *the deterrent effect of* X *on* Y |
| the main disadvantage | *the loss of* + noun | *the loss of* A *and the acceptance of* B | *the erosion of* + noun |
| the main cause | *the gap between* A *and* B | *the difference between* A *and* B | *the divergence between* A *and* B |
| the solution | *the matching of* A *to* B | *the closer matching of* A *to* B | *the closer alignment of* A *with* B |
| the answer to "why" | A *found in only a few* places | *the concentration of* A *in* B | *the concentration of* A *in* B |
| the effect that is judged | *empty* A *and overcrowded* B | *the emptying of* A *and the overloading of* B | *the hollowing out of* A *and the overloading of* B |

Short facets (d1, d2): 2–7 words, a bare noun phrase with the facet's main idea: "cleaner city air", "personal freedom", "the loss of privacy", "the weak pull of price", "better course planning".

### 5.3 Mechanisms (variables 3 and 7): IF direction of change THEN -ing verb + result step

| IF the facet … | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| makes something smaller (fumes, crime, sales) | *cutting* …; *making* X *cost more so* people buy less | *cutting* / *reducing* …; *making* X *cost more until* people clearly buy less | *removing* / *reducing* …; *raising the price of* X *until* shoppers buy noticeably fewer |
| makes an event more likely | *making it easier to* + verb, *so* … | *raising the chance that* …, *which makes* … | *raising the probability that* …, *which makes* … |
| protects a right | *keeping* people *free to* + verb | *protecting the right of* people *to* + verb; *letting* the state A *rather than* B, *so* … | *protecting the right of* citizens *to* + verb; *leaving* the state *to* A *rather than* B, *so that* … |
| moves people or money | *bringing*, *pulling*, *paying for* A *instead of* B | *attracting* A *while leaving* B unmoved; *directing* money *towards* …; *spending* the budget *on* A *rather than on* B | *attracting*, *drawing*, *steering*, *channelling* |
| builds up a harm | *keeping* records … *that can be* stolen | *building up* records …, *which can be* leaked | *accumulating* records …, *which can be* leaked |
| empties one place and fills another | *leaving* A *to* B *while* C overflow | *leaving* A *with* B, *while* C are stretched | *leaving* A *with* B, *while* C are stretched beyond capacity |

Result connector by band: Band 6 *so* · Band 7 *, which makes* / *until* / *while* · Band 8 the same, with the hedged consequence in its own sentence ("Doing so is likely to mean …", "Abolition may therefore …").

Verbs of change to choose from (Module 08): reduce, raise, lower, increase, weaken, strengthen, drive, prompt, produce, cut.

**Band 8 lead-in, by the facet's job and polarity** (Tree A3). All are lines of the Workshop bank:

| Facet is … | Lead-in |
|---|---|
| a view (Discuss A) | *The argument rests on* {mech}. |
| a view or a reason on her side | *Its force derives from* {mech}. |
| an advantage | *The gain stems from* {mech}. |
| a disadvantage, or a reason against | *The difficulty stems from* {mech}. / *The damage is done by* {mech}. |
| a cause | *The cause operates by* {mech}. |
| a solution | *The measure works by* {mech}. |
| the answer to "why" | *Its influence stems from* {mech}. |
| a bad effect (Two-part, negative verdict) | *The harm operates through* {mech}. |

### 5.4 Examples (variables 4 and 8): IF status (S10) THEN shape and tense

| IF the example is … | Shape | Band 6 | Band 7 | Band 8 |
|---|---|---|---|---|
| a kind of policy that exists | plural noun + *that* / *where* + present simple | *clean-air zones that keep* the oldest, dirtiest cars out of the centre | *low-emission zones that keep* the most polluting cars out of central districts | *the low-emission zone, which bars* the most polluting engines from central districts |
| a kind of place where a trend is seen | place + *, where* + subject + **often / tends to** + verb | station car parks, *where thieves often stay away once* cameras go up | station car parks, *where theft from vehicles tends to fall once* cameras are installed | the station car park, *where vehicle crime tends to fall once* cameras are installed |
| a hypothetical case | *a* + noun + *that / where / whose* + present simple | *a city where* free buses fill with people who used to walk | *a city whose* free buses fill with former pedestrians *while* its car traffic hardly changes | the same, "barely changes" |
| a person | *a* + person + *who / on* | *a parent who can* drive a child to school and still get to work | — | *the household that relies on* one car to … |
| a checked real case | named + past simple, listed in `facts[]` | (use a kind) | sugar taxes on fizzy drinks *that have made* producers change their recipes | the levy on sugary drinks *in Britain, which led* manufacturers to cut the sugar in their recipes |

**IF the example is not a checked fact THEN** no past-tense result ("fell", "rose sharply", "filled") and no trend word stronger than *often* (6) or *tends to* (7, 8). This is the Task 2 form of "rose sharply for a steady rise".

**IF the example does not show the mechanism happening THEN** change one of them, or add a bridge sentence [judge: *"Does your example show your mechanism at work, with the same doer?"*]. Two bank pairs in the pilot fail this (section 10).

### 5.5 Nuances (variables 5 and 9): IF Tree C pattern THEN clause

| Pattern | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| C1 second cause | *a second cause is that* students pick a course years before they know … | *a second cause is that* families choose a course years before they can see … | (after "A second factor makes matters worse:") families *must* choose a course *when they cannot yet* see … |
| C2 limit, then second measure | guesses about future jobs *are often wrong, and* … + "This is why a second measure is needed: …" | forecasts of demand *are unreliable, and* … *may soon* … + "This is why the second measure matters: …" | forecasts of demand *are unreliable, and* … *may soon* … + "Hence the second measure: …" |
| C3 attack the absolute | *a full* ban hurts workers who have no … · *too much* driving leads to … | *a full* ban creates problems for workers with no … · *unlimited* driving builds up into … | *an outright* ban *would* strand commuters for whom no … is available · *unrestricted* driving *tends to* produce … |
| C3 the forgotten case | a thief *can simply* move to the next street that has no camera | a determined offender *simply* moves to the nearest street without a camera | a determined offender *simply* relocates to … |
| C4 condition | real choice *needs* good information, *and* … · a very rich city *could* pay for both | real choice *depends on* good information, *while* … · a city with a large budget *could in theory* pay for both | a choice is free *only where* the chooser is informed, *and* … · a city with a large budget *could in principle* fund both |
| C5 manageability | strict rules on … *reduce* the danger | strict limits on … *remove much of* the danger | strict limits on … *remove much of* the danger |
| C6 cost (who pays) | these taxes take *a bigger part of* poor families' money | these taxes take *a much larger share of income from* the poorest families | such a tax *tends to* take a larger share of income from the poorest households |
| C6 offset | money sent home and skills brought back *partly make up for* this | … *partly make up for* the loss | … *partly offset* the loss |
| C6 who is helped anyway | *for* poor workers the fare *is a real cost, and* free travel helps them | *for* commuters on low incomes the fare *is a real barrier that* free travel removes | *for* low-income commuters the fare *is a genuine barrier that* free travel removes |

**IF the side's claim holds an absolute word THEN** the counter-word (also for the Position):

| Prompt says | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| all, every, everyone, everybody | not all, many, most | not every, those who … | not every …; the … for whom … |
| always, never | not always, often | rarely, in most cases | seldom; in most cases |
| only, sole, strictly | mainly, not the only | mainly, as well as | primarily, alongside |
| entirely, completely, fully, full, outright | a full + noun; partly | a full / total + noun; largely | an outright + noun; in part |
| wherever | too much + noun | unlimited + noun | unrestricted + noun |
| best | one good way | not the most effective | not the most effective |
| no longer | less often, still | still, in a smaller role | still, in a reduced role |

Band 8 concession grammar (Module 09 s2): the limit in the subordinate clause, the position in the main clause. *Although* / *while* / *even though* + clause; *despite* + noun or -ing, never a clause. Never "Although …, but …".

### 5.6 Position (variable 10) and its restatement (d3): IF type × extent × absolute × direction THEN

| IF | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| DISCUSS, combine on terms | actor *should* A *and slowly* B | actor *should* A *while* B-ing | actor *should* A *while* B-ing*, rather than* + the prompt's total measure |
| DISCUSS, favour one side | actor *should* A, *because* … *matters more* | actor *should* A, *although* … | actor *should* A, *even though* … |
| OPINION + extent, disagree | *this idea is mostly wrong:* actor *should* A *instead of* B-ing | *this policy is largely mistaken:* actor *should* A *rather than* B | *this proposal is largely mistaken:* actor *should* A *rather than* B *entirely* |
| OPINION + extent, agree | *this idea is mostly right:* … | *this policy is largely right:* … | *this proposal is largely justified:* … |
| OPINION + extent, partly | *this idea is only partly right:* A, *but* B | *this policy is only partly right:* A, *but* B | *this proposal is justified only in part:* A, *but* B |
| ADVANTAGE | *the advantages outweigh the disadvantages if* … | … *, as long as* … | … *, provided that* … |
| PROBLEM | actors *must first* A *and then* B | actors *must* A *and* B (the bank has no ordering word; see doubt 7) | actors *must first* A*, and then* B |
| TWOPART, evaluative, negative | *this move is mostly bad for* scope*, even if* … | *the movement is a negative development overall* … | *this movement is, on balance, a negative development for* scope*, even though* … |

Degree words the `extent` Ward accepts [read `writer.js`]: largely, partly, partially, mostly, mainly, strongly, firmly, to some / a large / a limited extent, only if, provided, as long as. It also accepts *entirely, completely, wholly*, so a script that copies "completely free" from the prompt passes with no degree stated: the program must check its own list, which leaves those three out.

Limiting words: Band 6 *slowly, the dirtiest, the worst, harmful* · Band 7 *gradually, the most polluting, the clearly harmful, only briefly* · Band 8 *the most harmful, first, rather than … outright*.

**Lead-in.** The mode's introduction line gives "This essay examines … and argues that {position}", so the Position slot never starts with "I believe". The stance word lives **inside** the slot.

**Restating it in paragraph 4 (d3).** New words, same verdict. The `position` Ward only sees the restated Position if it holds one of these [read `writer.js` `POSITION`]:
- a subject from the Ward's list + should / must / ought to / need to / cannot: **government(s), schools, parents, society, the state, policymakers, cities, councils, individuals, families, companies, employers, universities, authorities, teachers, we**;
- "outweigh" (the base form: "the benefits outweigh"; **"outweighs" is not matched**);
- "on balance"; "more / less beneficial / harmful / important / significant than";
- "I believe / think / agree / disagree / argue" ("I largely disagree" is **not** matched; the pilot's Opinion conclusions pass because "cities should" follows).

| Type | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| DISCUSS | *governments should* … step by step | *cities should* … *while gradually* … | *cities should* … *first and* … |
| OPINION | *I mostly disagree: cities should* … | *I largely disagree: cities should* … | *governments should* … *rather than* … |
| ADVANTAGE | *I believe that* cameras *do more good than harm when* … | cameras *are more beneficial than harmful, provided that* … | *the benefits to* A *outweigh the costs to* B*, so long as* … |
| PROBLEM | *universities must* … *first and then* … | *universities must* … *and* … | *universities must begin by* …*, and then* … |
| TWOPART | *I believe that the country loses more than it gains* … | *this trend harms* scope*, so governments should* … | (after "On balance,") scope *loses more from* A *than* B *gain* |

Two rules pull against each other here, and both are checked: **fresh words** (P4 overlap ≤ 50% of content words) and **no new material** (the `newidea` Ward goes amber at four words of 7+ letters that appear nowhere earlier). So: restate the Position with words already used in the **bodies**, not with new long words.

### 5.7 Rationale (variable 11): IF verdict direction THEN principle

| IF the Position … | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| combines two goods | *good* city rules *must* A *and* B | *good* city policy *has to* A *and* B | a city *owes* its residents *both* A *and* B*, and neither* X *nor* Y *provides both* |
| sets a condition on a freedom | a choice *is only real when* … | choice *only means something when* … | freedom of choice *is meaningful only where* … |
| weighs a risk against a gain | rules *can control* A*, while* B *is much harder to* … | the risk to A *can be controlled by rules, while* B … | a partial protection *is still worth having when its main risk can be contained by* rules |
| prefers one lever to another | people leave cars for A*, not just* B | commuters … *when* A*, not just when* B | commuters … *when* A*, not merely when* B |
| names what gets results | the right skills *get* graduates hired*, which* general study *cannot replace* | a graduate whose skills match a vacancy *gets hired, and no amount of* … | … *is hired, and no amount of* … *substitutes for that fit* |
| names what is wasted | a country *wastes* talent *when all* its chances are in one city | a country *that* puts all its opportunity in one city *wastes* … | a country *that concentrates* opportunity in a single city *wastes* … |

Tests: a clause with no "because" or "since" inside (the frame supplies "because") · present simple · it is a principle, not a fact or a summary [judge: *"Could this sentence be true of another topic too?"*] · at Band 8 it covers both Nuances [judge: *"Does it explain why each Nuance does not defeat your Position?"*].

### 5.8 Hedges and claim strength

**IF** the sentence is the **verdict** **THEN** no hedge on the verdict verb. **IF** it is a **result, a prediction or a trend that the example does not prove** **THEN** hedge it:

| | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| hedges | can, often, may | may, tends to, is likely to, in theory | would, tends to, is likely to, might, in principle |
| pilot | "may later choose burgers just out of habit" | "tends to fall once cameras are installed" | "would strand commuters", "is likely to move more drivers" |

Claim words that are **too strong** for a 280-word essay (reject or downgrade): *rose sharply, fell dramatically, proves, always, never, cannot be gained any other way, the only defensible, undeniable, every* (in a mechanism). The pilot downgrades four of these in bank values (section 10).

### 5.9 Reference and substitution (Module 07): IF the thing just named is … THEN point back with …

| IF the last sentence named … | Reference phrase | Seen by the `reference` Ward? |
|---|---|---|
| a ban | *such a ban* | yes |
| a policy, a scheme, something made free | *this policy*, *such a scheme*, *this proposal* (not in the list), *this idea* | yes (policy, scheme, idea) |
| a tax | *such a tax*, *these taxes* · *such a measure* | only "such a measure" |
| an action (a verb phrase) | *Doing so* | yes |
| a trend, a movement | *this trend*, *this shift*, *this change* | yes |
| the same thing again | *the same cameras*, *the same footage*, *the same budget* | yes ("the same") |
| an argument, a view, an answer | *this argument*, *this view*, *this answer*, *this point* | yes |
| an advantage, a cost, a cause | *this advantage*, *this benefit*, *this cost*, *this cause*, *this problem* | yes |
| two things, in order | *the former … the latter* (only after exactly two) | yes |
| a reason for the next sentence | *This is why …*, *In this way, …* | yes |

Rules from the lesson: the summarising noun must fit ("a plan is not a trend"); "the latter" needs exactly two things before it; if "it" could point at two nouns, use a short noun instead.

### 5.10 Linkers: IF relation THEN word (name the relation first)

| Relation | Band 6 | Band 7 | Band 8 | Where |
|---|---|---|---|---|
| contrast (the nuance) | However, | However, / Even so, | Yet / …, however, … (mid-sentence) | once per body |
| concession | (frame) | Even so, | Granted, …; / although … | the nuance sentence |
| result | so (mid-sentence) | so / , which makes | so that / therefore (mid-sentence) / Hence + noun | inside a sentence |
| example | (frame: "We can see this clearly in") | the same | "A telling case is" (frame) | once per body |
| addition | **cut it**; use a reference phrase | **cut it** | **cut it** | — |
| conclusion | In conclusion, | In conclusion, | On balance, / It follows that | P4 only |

Never: *Firstly, Secondly, Moreover, Furthermore, In addition* (the counters and adders), a linker whose relation does not fit, two contrast words in one sentence ("Even so, …, yet …").

### 5.11 Domain kits (Module 10, copied) and the downgrade list

| Domain | Kit (ten pairs) |
|---|---|
| Education | foster critical thinking · rote memorisation · vocational training · the national curriculum · academic achievement · higher education · compulsory schooling · a well-rounded education · lifelong learning · private tuition |
| Environment | mitigate climate change · carbon footprint · environmental degradation · renewable energy · fossil fuels · sustainable development · greenhouse gas emissions · deforestation · air quality · flood defences |
| Technology | automate routine tasks · digital literacy · data privacy · social media platforms · online fraud · face-to-face interaction · technological advances · artificial intelligence · a cashless society · screen time |
| Health | preventive healthcare · a sedentary lifestyle · life expectancy · a balanced diet · mental health · a public health campaign · chronic disease · obesity rates · healthcare costs · sleep deprivation |
| Crime | act as a deterrent · rehabilitate offenders · recidivism rates · commit a crime · harsh or lenient sentences · law enforcement · petty crime · surveillance cameras · the justice system · reoffend |
| Government | allocate public funds · an ageing population · a social safety net · public expenditure · raise taxes · welfare benefits · invest in infrastructure · policy makers · impose a ban · public services |
| Work | work-life balance · occupational stress · the gig economy · job security · the minimum wage · the unemployment rate · remote working · career prospects · skilled labour · productivity |
| Culture | cultural homogenisation · preserve cultural heritage · brain drain · globalisation · cultural identity · minority languages · mass tourism · traditional values · cultural exchange · national identity |

**IF domain THEN which slot gets the pair:** Core Topic = the domain's head noun (5.1) · Mechanism = a verb + noun pair (*cut emissions*, *raise the price*, *act as a deterrent*, *allocate public funds*) · Example = the institution a reader can picture (*a low-emission zone, a sugar levy, a station car park, a new metro line, a work placement, a regional university*).

Kit words the pilot uses, by band:

| Prompt (domain) | Band 6 | Band 7 | Band 8 |
|---|---|---|---|
| cars-city (environment) | pollution, fumes, dirty air, clean-air zones | pollution, exhaust fumes, low-emission zones, public transport | air pollution, exhaust emissions, the low-emission zone, congestion |
| fast-food-tax (health) | unhealthy food, health adverts | public health, health campaigns | a public health measure, nutritional labels, public campaigns, levy, subsidising |
| cctv (crime) | cameras, criminals, a thief | camera surveillance, an offender, theft and violence | camera surveillance, the deterrent effect, an offender, a data breach |
| free-transport (government) | tax money, fares, services | public money, ticket income, frequency and coverage | public funds, fare revenue, the opportunity cost, subsidise |
| youth-unemployment (work) | jobs that are open, skills, work practice | qualifications, vacancies, work placements | labour-market demand, vacancies, curricula, cooperative degree programmes |
| rural-youth (government) | old people, empty villages | an ageing population, regional cities | an ageing population, skilled employment, rural communities |

**Downgrade list for the C1 bank** (precision, not rarity). IF the bank's C1 value holds the left-hand phrase THEN use the right-hand one:

| Over-ornate (bank C1) | Lean (pilot Band 8) |
|---|---|
| the systemic regulation of private automotive access within urban centres | the regulation of private cars in city centres |
| mitigating vehicle-induced environmental degradation | reducing the air pollution that urban traffic produces |
| localised tailpipe emissions | exhaust emissions |
| to traverse urban space unimpeded by the state | to cross the city without state interference |
| unchecked vehicular freedom generates compounding gridlock | unrestricted driving tends to produce congestion |
| municipalities | city authorities / cities |
| state fiscal intervention in individual dietary choice | the use of taxation to influence what people eat |
| punitive duties | a tax / a levy |
| the marginal cost of nutritionally deficient products | the price of unhealthy products |
| prompted industrial reformulation | led manufacturers to cut the sugar in their recipes |
| genuine autonomy presupposes an informed chooser | a choice is free only where the chooser is informed |
| the most demonstrably harmful ingredients | the most harmful ingredients |

### 5.12 Structural swaps at Band 8 (Module 09): at most one per body, and not the same one twice

| Swap | Carries | Where the program puts it | Pilot |
|---|---|---|---|
| Inversion | the nuance | the frame line "Seldom, however, is this the whole story: {nuance}" (Discuss, Body A). **Once per essay.** | cars 8, fast-food 8 |
| Participle phrase (fronted) | an extra sentence after the example or the nuance | the subject of the main clause must be the doer or receiver of the participle | "Knowing that they are filmed, some citizens …" · "Spent on service rather than on fares, the same budget …" · "Chosen at school, a degree …" · "Deprived of its young adults, a village …" |
| Reduced relative | an extra sentence | noun + past participle | "A right exercised by everyone at once ends in a queue." |
| Concession | the nuance | the frame line "Granted, {nuance}; the central point nevertheless stands." (Opinion) | free-transport 8 |
| Cleft | the example | not used in the pilot | — |

Dangling test [judge, with a mechanical step]: put the main clause's subject in front of the participle and ask whether it makes sense ("the same budget, spent on service" ✓).

---

## 5A. WRITE(job, shape, words, content)

INPUT the job, the shape, the words and pattern from `LOOKUP`, and the content (the bank's idea, or her own). Steps:
1. Put the content into the pattern. Use only the pattern's fixed words and the band's ready words for the grammar; the content nouns come from the prompt's topic nouns and the domain kit (5.11).
2. IF the shape is a noun phrase THEN start with *the / a* + head noun. IF it is an -ing phrase THEN start with the -ing verb, with no "by". IF it is a clause THEN start with the subject, with no linker and no "I believe".
3. Write it lower-case with no full stop: the frame supplies both.
4. IF the sentence states a result the Example does not prove THEN add the band's hedge (5.8). IF it is the verdict THEN add none.
5. Hand the text to `CHECK`.

OUTPUT `v.text`.

```
Trace: LOOKUP → WRITE → CHECK on p-fast-food-tax, nuanceB, Band 7 (a failing value, then the fix)
signals.absolute = {entirely, side B} · v = nuanceB · job = "Limit of view B" · shape = clause · band = 7 · direction = D3
LOOKUP  → card 7, row 7: pattern "real {noun} depends on {noun}, while {what goes wrong}"
          words [depends on, while, only when, as long as, unless] · never [definitely, obviously, yet]
WRITE 1 → "real choice depends on good information, yet advertising shapes taste from early childhood"   (the bank's B2 value)
CHECK 1 → FAIL: "nuance has its own contrast word after the frame's contrast lead-in"
          (compiled: "Even so, real choice depends on good information, yet advertising shapes …": two contrast words)
WRITE 2 → "real choice depends on good information, while advertising shapes taste from early childhood"
CHECK 2 → shape ok
```

---

## 6. CHECK: the slot-shape contract, with the tests the engine should run

**Function header: CHECK(v).** INPUT one variable's text, its shape, the frame it will sit in, the NEVER list that `LOOKUP` returned. Steps: 1. Run the tests for all slots. 2. Run the tests for its shape. 3. Run the frame-clash tests for its frame. 4. IF the text holds a NEVER item THEN fail with that item's name. 5. IF the test is marked [judge] THEN ask her the question (High and Medium: a multiple-choice THINK step; Medium also sends the text to the AI check). OUTPUT pass, or the name of the first failed test (that name is the hint; it never holds the answer).

Values are stored **compile-ready**: lower-case first letter (unless a proper noun or "I"), no final full stop, no leading linker. The frames supply the linkers, "by", "that" and "because".

All tests below ran on the 18 × 14 = 252 pilot values with **0 failures** [run], and on all 407 bank values per tier to see what they catch (results after the table).

| Slot | Shape | Tests (ES5) |
|---|---|---|
| all | — | no final `. ! ?` · no capital first letter unless proper · **no digit or %** (`/\d|%/`) · no `/\b(research|studies|surveys?|statistics|experts?) (shows?|has shown|have shown|found|prove|suggest|say|agree)/i` |
| Core, Facets, short facets, Examples | **noun phrase** | does not start with an -ing verb (`/^\w+ing\b/` unless a noun in -ing: building, housing, training, funding, advertising, testing, spending, tutoring, flooding, bullying …) · does not start with `whether|that|how|why|if|because|to|by|when` · the part **before the first relative word** (`that|which|who|whose|where|when|in which|while|once|after|before|as|what|how|whether`) holds none of `is|are|was|were|should|must|can|will|would|has|have` |
| Mechanisms | **-ing phrase, no "by"** | starts with `/^[a-z]+ing\b/` · does not start with `by` or `through` |
| Nuances, Position, restated Position, Rationale | **full clause** | does not start with `however|but|yet|although|though|while|whereas|even so|still|nevertheless|so|and|also|because|since|as|that|i believe|i think|in my view|personally|admittedly|of course` (exception: the **restated** Position may start with "I believe that", "I largely / mostly disagree:" because `b2-u-c` has no stance lead-in) · holds a finite verb or modal |
| Nuance A on `b2-u-a` | | no `, so` (the frame adds ", so this point has its limits") |
| Nuance B on `b2-u-b` | | no `, which` (the frame adds ", which is worth remembering") |
| Nuances | | no `, but`, `, yet` or `but` (the frame already has the contrast word) |
| Rationale | | no `because` or `since` |
| Position | | not `/\bboth (views|sides)( of [a-z ]+)? have\b/i` · the Tree B checks |
| Examples | **picturable** | not `/^(in )?(many|most|all|every|some) (cities|countries|people|places|schools|nations)\b/i` and no `around the world`, `in the world` · has a defining phrase (`where|that|which|whose|in which|who|on|in|for|at|of|from|after|with|to|along|beside|alongside`) · holds a noun from a concrete-noun list or a proper noun |

**What these tests find in the bank [run]:**
- **All 74 B2 mechanisms start with an -ing verb, and no B2 facet starts with one.** The contract holds for those two shapes.
- **12 B2 values clash with the Universal template**: Nuance A with ", so" (p-space, p-newspapers, p-animal-testing) · a Nuance with its own "but" or "yet" (p-fast-food-tax B, p-animal-testing B, p-elderly-care A, p-architecture B, p-city-flooding B) · Nuance B with ", which" (p-climate-action) · a Rationale with "because" or "since" (p-child-advertising, p-minority-languages, p-architecture).
- At A2, 11 facets and 1 example start with an -ing verb, and 8 Core Topics start with a clause word.
- **The concrete-noun list is too short**: it fails 25 of the 74 B2 examples, most of them good examples with a noun the list does not know. Treat that test as amber and grow the list (doubt 11).

**What no regex can test** (each needs the student question, and in the mode a multiple-choice THINK step):
- the Mechanism explains **this** Facet (*"Does it say how the Facet works, not a second claim?"*);
- the Example shows the Mechanism (5.4);
- the Nuance limits the Facet and the Position survives it (Tree C);
- the Rationale is a principle (5.7).

Agreement guards for text the engine assembles (the Task 1 lesson):
- never build a frame in which a verb must agree with a slot ("as {exB} shows"). Every frame in section 7 was checked for this: verbs agree with frame words only ("A telling case **is** {exA}", "The effect **is** visible in {exB}");
- store each actor with its number (Tree D);
- a Band 8 example after "A telling case is" is written in the singular ("the low-emission zone", "the station car park", "a city whose …").

---

## 7. COMPILE and RUN Wards: how the essay is built and checked

**Function header: COMPILE(frames, variables, extras).** INPUT the frame set for the band and type, the 14 texts, the ranked extra sentences. Steps: 1. Put each text in its slot. 2. Capitalise the first letter of each sentence. 3. Add extras at their anchors, in rank order, until the essay has 260 words; stop before 290. 4. Join the four paragraphs with a blank line. OUTPUT the essay. Then `RUN Wards`; IF a Ward is red or amber THEN go back to the variable it names.

```
Trace: COMPILE, Body A of p-cars-city, Band 7 (direction D3)
frame   "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}"
facetA  "the urgent need to reduce the pollution that city traffic creates"
mechA   "cutting the exhaust fumes that people breathe in crowded city districts"
exA     "low-emission zones that keep the most polluting cars out of central districts"
nuanceA "a full ban creates problems for workers with no good bus or train service"
a3      "Such a ban could leave a nurse on a night shift with no way to reach the hospital."      (extra; a1, a2 empty)
→ The first key point is the urgent need to reduce the pollution that city traffic creates. It works by cutting the exhaust fumes
  that people breathe in crowded city districts. We can see this clearly in low-emission zones that keep the most polluting cars
  out of central districts. However, a full ban creates problems for workers with no good bus or train service, so this point has
  its limits. Such a ban could leave a nurse on a night shift with no way to reach the hospital.                       (87 words)
```

### 7.1 Frames by band

**Bands 6 and 7: the mode's own introduction line (T.Chris, 29 Nov 2026), then the B2 Universal template word for word** for the two bodies and the conclusion (`template.js` `b2-u-a`, `-b`, `-c`, unchanged). `{a1}`–`{b2}` are the places where a whole extra sentence may go, as in the guide scripts.

```
intro   The question of {core} matters to many people today.
        This essay examines {shortA} and {shortB} and argues that {position}.
b2-u-a  The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2}
        However, {nuanceA}, so this point has its limits.{a3}
b2-u-b  The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1}
        Even so, {nuanceB}, which is worth remembering.{b2}
b2-u-c  In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}.
```

About the introduction line:
- **Use it for all five types.** "Examines … and argues that" is true of a Discuss essay (two views), an Opinion essay (two reasons), an Advantage essay (a gain and a cost), a Problem essay (a cause and a remedy) and a Two-part essay (two answers). One line for every type keeps "one template for all five types". I see no reason for Discuss, Advantage or Opinion to keep "looks at both" [run: all twelve Band 6 and 7 essays pass on this line].
- **The two facet slots take the short facets**, not the full Facets. With the full Facets the introduction would say each facet in 11–15 words and Body A would repeat it word for word in the next sentence; the pilot's introductions would grow from 43–57 words to about 60–75. Please confirm that this is what he means by {facetA} and {facetB} here (doubt 3).
- It **replaces** two sentences of `b2-u-i` ("The first key point is …, and the second is …. This essay looks at both and argues that …"), so "The first key point is" no longer appears twice (finding 2 of the 15 Nov findings file).
- The opener "The question of {core} matters to many people today." is kept from `b2-u-i`.

66 frame words. With the pilot's values the essays are 268–280 words, so the frame is 24–25% of the essay by my count and 14–16% by the Ward's count [run].

**Band 8: my recommendation is a lean frame for the mode ("R8") built from the Spellbook Workshop's own C1 lines**, one line per move, chosen by type and slot job. It is not the C1 template lines of `template.js`, and it is not new wording: of its 65 sentences across five types, **63 are in `LAB.COMPONENTS` / `LAB.TYPE_COMPONENTS` word for word** and 2 are new [run: `scratch/` check]. The full table, with the source of every line, is in `pilot.json` → `meta.frameSets.R8`.

| Type | Introduction | Body A | Body B | Conclusion |
|---|---|---|---|---|
| DISCUSS | *Opinion is divided on* {core}. **(new)** *Proponents emphasise* {shortA}*, whereas critics point to* {shortB}. *This essay argues that* {position}. | *At the heart of the first view lies* {facetA}. *The argument rests on* {mechA}. *A telling case is* {exA}. *Seldom, however, is this the whole story:* {nuanceA}. | *The other side of the question is* {facetB}. *Its force derives from* {mechB}. *The effect is visible in* {exB}. *It would be simplistic, however, to accept this without qualification:* {nuanceB}. | *On balance,* {positionR}. *The case rests on a simple principle:* {rationale}. |
| OPINION (she disagrees) | *Calls for* {core} *have grown louder in recent years. Two considerations count against it:* {shortA} *and* {shortB}. **(new: the bank line says "justify it")** *This essay argues that* {position}. | *The first justification concerns* {facetA}. *The difficulty stems from* {mechA}. *A telling case is* {exA}. *Granted,* {nuanceA}*; the central point nevertheless stands.* | *A second, arguably stronger, consideration is* {facetB}. *The damage is done by* {mechB}. *Instructive here is* {exB}. *The point holds even though* {nuanceB}. | *It follows that* {positionR}. *The case rests on a simple principle:* {rationale}. |
| ADVANTAGE | *Assessments of* {core} *vary sharply. The gains centre on* {shortA}*; the costs centre on* {shortB}. *On balance, this essay argues that* {position}. | *The foremost benefit is* {facetA}. *The gain stems from* {mechA}. *A telling case is* {exA}. *The benefit is not universal, since* {nuanceA}. | *The principal cost, however, is* {facetB}. *The difficulty stems from* {mechB}. *The effect is visible in* {exB}. *Yet* {nuanceB}*, so the cost can be contained.* | *Once the two are weighed against each other,* {positionR}. *The case rests on a simple principle:* {rationale}. |
| PROBLEM | *The persistence of* {core} *demands explanation. The problem is rooted in* {shortA}*; the remedy lies in* {shortB}. *This essay argues that* {position}. | *The principal driver of this problem is* {facetA}. *The cause operates by* {mechA}. *A telling case is* {exA}. *A second factor makes matters worse:* {nuanceA}. | *The most promising response is* {facetB}. *The measure works by* {mechB}. *The effect is visible in* {exB}. *On its own, however, it falls short:* {nuanceB}. | *It follows that* {positionR}. *The case rests on a simple principle:* {rationale}. |
| TWOPART (negative verdict) | *Two questions follow from* {core}. *The answers lie in* {shortA} *and in* {shortB} *respectively. This essay argues that* {position}. | *The first question turns on* {facetA}. *Its influence stems from* {mechA}. *A telling case is* {exA}. *This answer needs one qualification:* {nuanceA}. | *On the second question, the answer turns on* {facetB}. *The harm operates through* {mechB}. *The effect is visible in* {exB}. *Yet* {nuanceB}. | *On balance,* {positionR}. *The case rests on a simple principle:* {rationale}. |

Variants the engine needs and the pilot did not exercise: OPINION where she agrees ("Two considerations justify it:", "Its force derives from"); OPINION with a counter-argument in Body B ("Opponents of this view point to {facetB}." … "The objection fails, since {nuanceB}."); TWOPART with a positive verdict ("The gain stems from"); ADVANTAGE where the disadvantages are heavier.

**Why R8, with the evidence [run unless marked]:**

| | Band 8 values in the R8 frame (pilot) | The same values in the C1 template lines the guide scripts use | Guide C1 scripts (bank C1 values in C1 lines) |
|---|---|---|---|
| words | 276–289 | 293–345 (all six over 290, two over 320) | 285–289 (hand-fitted) |
| words of 9+ letters | 9.4–13.4%, mean 10.7% | 11.6–16.8%, mean 14.2% | 13–25% (cars 21, fast food 25, cctv 15, transport 13, graduates 17, villages 13) |
| frame words ÷ essay | 60–72 words = 21–26% | 78–111 words = 25–32% | Ward share 21–33% |
| Ward ambers | 0 in 6 essays | ambers in 4 of 6 (no example found, Position not restated, no second cause, length) | 0 (hand-fitted) |

1. **LR 8 is "a wide resource … fluently and flexibly used to convey precise meanings" and "skilful use of uncommon … items when appropriate".** The C1 Standard lines add uncommon words that carry no meaning: "the ongoing discourse surrounding", "multifaceted implications", "the phenomenon's relationship to", "viewing this element in a vacuum", "a dangerously narrow perspective". The skill file itself warns that "A fundamental dimension of this issue is its relationship to" is a phrase an examiner has seen before.
2. **The method's own share for a C1 writer is 30%, and the C1 lines cannot reach it** (the app notes say so: the shortest C1 Discuss set is 107 frame words). R8 runs at 21–26%.
3. **Some C1 lines bend the slots [read].** `c1-a1` "which leads to {exA}", `c1-b2` "subsequently triggering {exB}" and `c1-opinion-bodyB` "subsequently producing {exB}" make the Example the **result** of the Mechanism, which is only true for some examples (the free-transport C1 script had to put "a stagnating service" in the example's place). `c1-a3` "fails to account for {nuanceA}" needs a noun phrase where the Nuance is a clause (the scripts add "the fact that") and has a capital after its semicolon. `c1-opinion-conclusion` "the only defensible reading" and `c1-c2` are claims stronger than a 280-word essay can support.
4. **R8 keeps what Band 8 needs from a frame**: typed lines (allowed at C1+), a different nuance line in each body, one inversion per Discuss essay, no sentence-opening linker.

**If T.Chris does not want a new frame set**, the second choice is the type playbook's C1 lines for Opinion, Advantage, Problem and Two-part (long words 11.6–11.9% for three of them, but 16% for Problem) and, for Discuss, `c1-i1 / c1-a3 / c1-b1 / c1-c2` as the scripts use now. The engine needs no rule change for either answer: the frame set is one table keyed by band and type.

What R8 costs: `Template.ratio` does not know these lines, so the `template` Ward reads 0–8% for an R8 essay. The engine must count the mode's own frame words (my figure above). And the 2 new lines, plus the choice itself, need his OK.

### 7.2 Extra sentences

The eleven variables at B2 are 131–186 words (mean 152) and the frame is 78, so a bare essay is about 210–265 words [run]. One to three extra sentences bring it to 260–290. Each extra has a fixed place and a job:

| Anchor | Job | Rule |
|---|---|---|
| a1 (after the mechanism) | the result step, hedged | opens with a reference phrase ("Doing so …", "In this way, …") |
| a2 / b1 (after the example) | a second benefit or harm of the same facet | "The same …" / "This advantage …"; never "Moreover" |
| a3 / b2 / b3 (after the nuance) | a case a reader can picture; or the second measure (Problem) | "Such a ban could leave a nurse …"; "This is why the second measure matters: …" |

Extras are data per prompt × band (as in `orrery-content.js`), marked `extra: true` in `pilot.json`, with their source. Length control: add ranked extras until 260 words; never pass 290.

### 7.3 Checks on every compiled essay

| Check | Rule | Pilot result [run] |
|---|---|---|
| Ten Wards | `Writer.preflight(text, promptId, {share, practice:true})`: no red; the test also wants no amber | 18 of 18: no red, no amber |
| Length | 250+; aim 260–290 | 268–289 |
| Template share | Band 6: 0.5 · Band 7: 0.4 · Band 8: 0.4 | Ward share 14–16% (6, 7) and 0–8% (8); frame words 21–26% |
| Position in P1, restated fresh in P4 | P1: the frame's "argues that"; P4: a Ward stance marker; overlap of content words ≤ 50% | overlap 0–42% |
| No copied run | fewer than 8 words in a row from the prompt | longest 5 |
| Thesis and bodies | `Writer.checkThesis` on the last sentence of P1; `Writer.checkBody` on both bodies | all pass |
| Slot shapes | section 6 | 0 failures |
| Linker-first | ≤ 30% of sentences (the worst pilot case is 3 of 11 = 27% by the wider list) | 0–2 by the Ward's list; 0–3 by the wider list |
| Reference | at least 2 phrases the Ward sees | 2–3 |
| No invented figure | no digit unless listed in `facts[]` | no digits in any essay; 3 essays carry a checked fact |
| Variety | no two sentences start with the same two words | none repeated at any band |
| Long words | caps in Tree G | means 3.6 / 7.3 / 10.7% |

### 7.4 What the answered decisions change in the build

**Band 6 wording (Q3).** The mode's content file holds its own Band 6 values, `VALUES[promptId][6]`, plainer than Band 7. Where they come from in the pilot (84 values: 11 variables + 3 derived forms, six prompts): **40 are the bank's A2 values word for word**, 4 are B1 values, 9 come from the B1 guide scripts and 31 are new. So most of a plainer Band 6 already exists in the bank, one tier down, and the rest is new writing. The bank's B1 tier could not serve: on these six prompts 6 of 66 B1 values are identical to B2 and another 49 differ by one to three words, and across the bank B1 is no plainer than B2 by the long-word measure (9.3% against 9.4%).

What "plainer" means, as rules (Tree G, 5.1–5.7): an everyday head noun · a one-step mechanism joined by "so" · present simple, with *can, often, may* as the only hedges · no nominalised subject · long words at 6% of the essay or less (pilot mean 3.6% against 7.3% at Band 7).

**The introduction line (Q8).** Section 7.1. The engine holds it in the mode's content file; nothing in `template.js` or `guide/` changes. The Scriptorium's own guide essays keep `b2-u-i`, so a student will see two introduction lines in the app: the mode's and her Spellbook's (doubt 3).

---

## 8. The mode: "The Calculating Engine", inside the Scriptorium (a sketch, mirroring the Orrery)

It is a **mode of the Scriptorium**, not a room of its own. It uses the Scriptorium's prompt picker ("Your five" first; the pilot is p-cars-city, then Your five, then all 37) and its guidance radios (High / Medium / Low / Exam). It adds one choice, the band target (6 / 7 / 8), and it ends by sending her into the Scriptorium's normal writing screen on the same prompt.

**Steps.** THINK steps decide a signal or a tree answer and write nothing. WRITE steps fill a slot. The last column says whether a Medium answer also goes to the AI check (`ai: true` → `lab.guideCheck`) after the rules.

| # | Step | Kind | Ask (student wording, B2) | Look (lights up) | Rule shown | Medium: `ai` |
|---|---|---|---|---|---|---|
| T1 | Type | THINK | What does the last sentence ask you to do? | the instruction sentence | S1, Tree A row | no |
| T2 | Parts and plurals | THINK | How many things must you answer? Is any word plural? | "causes", "measures", the question marks | S2 | no |
| T3 | The word that is too strong | THINK | Which word in a view is absolute? Which view says it? | the absolute word | S4 | no |
| T4 | Who acts | THINK | Who does the prompt say should act? If nobody, who can? | the subject of "should" | S5, Tree D | no |
| T5 | Your direction (`CHOOSE_DIRECTION`) | THINK | Which way does your answer go? | the list of directions for the type (Tree S) | Tree S | no |
| W10 | Position | WRITE | Write your answer to the question, after "argues that". | — | 5.6 | **true** |
| W1 | Core Topic | WRITE | Name the whole issue as one noun phrase. | the main verb of the prompt | 5.1 | **true** |
| W2, W6 | Facets | WRITE | Name each side in one noun phrase. | view A, view B (or question 1, question 2) | 5.2 | **true** |
| T6, T7 | Nuance pattern A, B | THINK | What kind of limit is it: a word that is too strong, a condition, a cost, a second cause? | the absolute word; her Facet | Tree C | no |
| W5, W9 | Nuances | WRITE | Write the limit as a full sentence part, with no "However". | — | 5.5 | **true** |
| W3, W7 | Mechanisms | WRITE | How does it work? Start with an -ing verb. | her Facet | 5.3 | **true** |
| T8, T9 | Example status | THINK | Is your example a fact you can check, a kind of place, or an "imagine a city that …"? | — | S10, 5.4 | no |
| W4, W8 | Examples | WRITE | Name something a reader can picture. | — | 5.4 | **true** |
| W11 | Rationale | WRITE | What one principle makes your Position right? | her two Nuances | 5.7 | **true** |
| Wd1, Wd2 | Short facets | WRITE | Say each facet in a few words. | her own Facets | 5.2 | no (rules only) |
| Wd3 | Position restated | WRITE | Say your verdict again with new words. | her own Position | 5.6 | **true** |

T1–T4 are `DECODE`, T5 is `CHOOSE_DIRECTION`, and each WRITE step is one turn of the program's loop, shown to her as Ask → Look → Think → Write. That is 9 THINK and 14 WRITE steps (the Orrery has 13 WRITE and 4–6 THINK). The Position comes early: "Fill 10 before you write 1".

**Which steps get `ai: true` (Q6): 12 of 23**, the eleven variables and the restated Position. That is 52%, inside the guide standard's limit (at least 6, at most 60% of steps). Why these twelve: each is a phrase or clause of her own, and the question the rules cannot answer is about **meaning** (does the Mechanism explain this Facet; does the Example show it; does the Position survive the Nuance; is the Rationale a principle). The nine THINK steps are multiple choice at Medium too, so they need no AI. The two short facets are checked by rule alone: a noun phrase of 2–7 words that shares a content word with her Facet.

Medium, in the Scriptorium's own order (`docs/GUIDANCE-LEVELS.md`): capitals of names → known slip (`reject`) → rules satisfied (section 6, the Tree B checks, the band's word lists, the copied-run test) → the AI check, with `expect` = the program's value plus what else is acceptable → her choice: edit, or **"Keep mine"**. With no AI (offline, budget spent, slower than 12 s) the rules decide alone, so **every `ai: true` step also needs meaning rejects built from the duel's near-misses** (the guide standard, section 8), and on a step without `ai: true` every accept pattern is anchored.

| Level | THINK steps | WRITE steps | What is on the card | After a wrong answer |
|---|---|---|---|---|
| **High** | multiple choice | multiple choice: the band's value and three wrong ones, each wrong for **one** reason from sections 5–6 (wrong shape; a hedge on the verdict; the prompt's absolute word repeated; a past "fact" with no source; a linker inside the slot; a word from the wrong band) | LOOK, the signal and the IF → THEN rule | the option greys out; a hint names the **kind** of error, never the answer |
| **Medium** | multiple choice | typed; rule check, then the AI check on the twelve `ai: true` steps; hint → rule → signal → "Show the program's answer"; "Keep mine" after a near miss | LOOK and the rule; the signal after the first miss | the rule's own message ("Your Mechanism starts with 'by': the template already says 'by'"), or the AI's hint (the leak guard removes a hint that holds the answer) |
| **Low** | not asked | all 14 slots on one page, each with LOOK and the name of the rule; "Run the program"; fix and run again; rules only | the rule's name only. **The Signal line never shows the answer** (at Low it says "an absolute word is in one of the views", not which word) | the failed tests are listed beside each slot |
| **Exam** | not asked | 14 empty slots, no signals, a soft clock (5 minutes: the method's decode time), one run; rules only | nothing | — |

Wrong options for High come from two places: the duel's three near-misses (`d`) for **meaning**, and rule-breaking forms made by the engine for **language** (for a Mechanism: the noun-phrase form and the "by …" form; for a Position: the hedged form and "both views have merits"; for an Example: the "in many cities" form and the invented-statistic form). The guide rule "a step that uses the duel's near-misses has the duel's right answer word for word" **cannot hold where the mode's value is not the bank's** (all of Band 6, and the new values in doubt 6). There the step uses its own wrong options (doubt 4).

**Finish:** her 14 values beside the program's; the essay the program compiles at Band 6, 7 and 8 (tabs, opening on the band she ran), with the slot text highlighted so she sees how little of the essay is frame; a table "what the band changes on this prompt" (one row per slot, from `pilot.json`); the Wards' result; then **"Now write it yourself"**, which opens the Scriptorium's writing screen on the same prompt at Low guidance, with her plan boxes filled from her run.

**The Medium rule check must accept the program's own value for every step** (the Task 1 rule). The section 6 tests do: 0 failures on the 252 pilot values (18 essays × 14). They do **not** yet accept every bank value (the list in section 6), so the engine test must run all 37 before the mode opens to them.

Not decided here, and worth one line to T.Chris: whether a run earns merits (the Orrery gives 25 / 50 / 60 / 80 once per prompt × band × level at 60% or more), and that a High run in the Scriptorium already earns half merits and counts for no gate.

---

## 9. Limits

- **The bank is a first edition.** `bank.json` has 81 cells (17 cards); the cells cover the signals the six pilot prompts raise. Signals the pilot did not meet (tradition against progress, prevention against cure, an Opinion she agrees with) have patterns in 5.1–5.12 or in Tree S but no card with a tested sentence.
- **Six prompts were worked by hand; 31 were not.** Counts in section 3 cover all 37; values, extras and essays cover six.
- **The program does not judge ideas.** Four tests in section 6 are marked [judge]. In the mode they are multiple-choice THINK steps or "Keep mine", not rule checks.
- **The compiled essay is a model of the program's thinking, not a Band 9 model.** At Bands 6 and 7 it carries the Universal template's known faults (section 10, doubts 8 and 9). I have not rated the essays by the descriptors; my band targets are design targets, to be checked by a reader who did not write them.
- **The Wards check structure, not grammar** (the app says so). "No amber" does not mean no error. Three Ward gaps let weak text pass: the `extent` Ward accepts "completely"; the `position` Ward misses "outweighs" and "I largely disagree"; `Template.ratio` does not see Workshop lines.
- **R8 covers the verdict directions the pilot met** (Discuss on terms, Opinion against, Advantage for, Problem, Two-part negative). The other directions have lines in the Workshop bank but were not compiled.
- **Tension is not read by rule** (24 of 37). It is a student judgement and changes one noun.
- **Facts:** I checked three real-world claims by reading a source (the UK soft-drinks levy and reformulation; CCTV's effect in car parks; Tallinn's free transport, where I could confirm only the rise in passengers, not the claim about former pedestrians and car traffic). Every other example in the pilot is phrased as a kind of case or a hypothetical.

---

## 10. Open doubts for Opus to test

Ranked by how much I think each one matters.

1. **The Band 8 frame (R8) is my design, not his.** It reuses 63 Workshop lines and adds 2, and it changes what the mode's Band 8 looks like against the C1 guide scripts and the C1 lines in My Spellbook. The evidence table in 7.1 supports it, but the comparison is not perfectly fair: in the C1-lines column my extras were appended at the end of each body, which costs words and may have caused the "no example" ambers. Please re-run that column with the extras placed by hand before quoting it to T.Chris.
2. **I have not rated any essay by the descriptors.** Read the six Band 8 essays as an examiner. My own worries: Band 8 introductions are 39–57 words and conclusions 35–53 (budget 50 / 45); "A telling case is" opens the example in all six Band 8 essays (fine inside one essay, visible across a class set); the Discuss Body B line is 12 frame words long.
3. **The introduction line: which facet form, and two lines in one app.** He wrote the line with {facetA} and {facetB}. I compile it with the **short** facets (7.1), because the full Facets would be repeated word for word by the next sentence. If he means the full Facets, every Band 6 and 7 introduction grows by 15–20 words and the short facets are needed only in the conclusion. Also, the Scriptorium's own High and Medium essays keep `b2-u-i`, so a student who uses both will see "looks at both" there and "examines … and argues" here. I recommend the new line for all five types; I found no case for keeping the old one for Discuss, Advantage or Opinion.
4. **Band 6 has its own wording, so the duel and the mode will disagree at Band 6 by design.** The guide standard says a step that offers the duel's near-misses must have the duel's right answer word for word. At Band 6 that cannot hold (40 of the pilot's 84 Band 6 values are the A2 answers, 31 are new, only 4 are the B1 answers). The High steps at Band 6 therefore need their own wrong options, or the A2 near-misses where the value is the A2 answer. Please test that a Band 6 High step never shows a B1 near-miss that is now the better answer.
5. **Tree S is mostly untested.** One second direction was compiled (cars, Band 7, favour view A: no red, no amber, 287 words). The other branches (D2, O1, O3, O4, A1, A2, T1, T3) have Position patterns in the bank but no compiled essay: 24 of the 81 `bank.json` entries have an empty `example`. The body-order rule (rejected side first, favoured side last) is my proposal, not the skill's; the app's own Opinion note puts a counter-argument in Body B, which agrees with it. In the D1 trace the slot named Facet A holds the prompt's view B, so High-step labels must say "the view you reject", not "view A". Please compile at least O3 (partly agree) on p-free-transport and A2 on p-cctv-everywhere before the deck shows the tree.
6. **New values the pilot uses in place of bank values** (all marked `source: "new"` in `pilot.json`; nothing in the repo was changed). The ones that replace a bank value because the bank value breaks a rule:
   - cars `exA` (all bands): "marked central districts" (finding 6 of 15 Nov) → low-emission / clean-air zones;
   - cars `exB` Band 6 and 8: "free entry … along the public road network" is not a case a reader can picture → a parent / a household with one car (Band 7 keeps the bank value);
   - fast-food `nuanceB` (all bands): "…, yet / but …" after the template's "Even so" → "and" / "while" / "only where";
   - cctv `exA`: "theft and bullying fell after cameras were installed" (a past fact with no source; I could confirm car parks only) → "station car parks, where theft from vehicles tends to fall";
   - cctv `exB`: "footage … was posted online" → "a data leak that puts footage … online";
   - cctv `rationale`: "cannot be gained any other way" (overclaim, finding of 15 Nov) → "a crime that nobody recorded is much harder to solve" / "a partial protection is still worth having …";
   - free-transport `exA`: "cities where free buses filled … while car traffic hardly changed" (not confirmed) → "a city whose free buses fill …";
   - free-transport `exB` Bands 6–7: the bank's example shows the **opposite** policy working, not this mechanism → "a city that abolishes fares and then cannot afford the new routes that drivers want";
   - free-transport `nuanceA` Band 6 and fast-food `rationale` Band 6: "really" (the Wards' informal-word hint);
   - youth-unemployment `exA`, `exB`, `nuanceB`: a stated surplus → "a country with …"; "switch between lectures and a partner company" → "split their time between …"; "in five years" (an invented time span) → "soon";
   - rural-youth `mechA`, `mechB`: "every ambitious school leaver", "really exist", "no workers" → "ambitious school leavers", "actually exist", "few workers";
   - Band 8 Core Topics and several Band 8 slots: the lean wording of 5.11.
   Each is a place where the duel and the mode would disagree. He should decide whether the bank follows.
7. **Two bank Positions do not follow the Type Switch Card.** No PROBLEM Position in the bank (0 of 4) has an ordering word, though the card says "What must happen first". The p-rural-youth Position (and p-private-tutoring's) adds a recommendation that a Two-part evaluative question does not ask for. The pilot keeps the bank value at Band 7 and uses the card's form at Bands 6 and 8. Which is the rule?
8. **"It works by {mechA}" does not fit every facet.** On the Universal template "It" is the key point. When the facet is a weakness, a cause or a loss ("the weak effect of price …. It works by attracting people who already walk"), the sentence is grammatical but odd. R8 fixes this at Band 8 with a lead-in by polarity (5.3). At Bands 6 and 7 nothing can be done without changing `b2-u-a`. Please read the six Band 6 and 7 Body A paragraphs for this.
9. **On the Universal template a second cause sits inside "However, …, so this point has its limits"** (Problem, Nuance A). "However, a second cause is that …, so this point has its limits" passes the `plural-c` Ward and is what the guide scripts do, but a second cause is an addition, not a contrast. This is a template limit for Problem prompts, the same family as the old "looks at both" line.
10. **Example and mechanism do not always match in the bank.** fast-food `exA` (producers change recipes) does not show `mechA` (shoppers buy less); the Band 8 pilot adds a bridge sentence ("Such a measure can also act earlier, on what producers put on the shelf"), Bands 6–7 keep the mismatch. The engine cannot test this; it is a [judge] step.
11. **Some of my tests are weak or over-fitted.** The concrete-noun list fails 25 of 74 good B2 examples. The domain detector's 32 of 37 was tuned on the same 37 prompts. The noun-phrase test only looks before the first relative word. The "fresh words" overlap uses the guide test's stemmer (first six letters). The long-word caps come from six prompts. All need a run on 37 before they gate anything.
12. **Three counts in the handover did not reproduce.** Type split confirmed (20/6/4/4/3). Absolute words: 17, not 14. Named actors: 18 named, 11 as doers, not 19. If the deck quotes a number, it should quote the rule with it.
13. **Facets as -ing phrases.** The skill's contract says facets are noun phrases; `LAB.VAR_GUIDE` says "usually a noun phrase or an -ing phrase", and the B2 guide script for fast-food uses "taxing unhealthy food for better health" as a short facet. The pilot uses noun phrases only. The mode needs one rule for the Medium check: reject an -ing facet, or accept it with a note?

Smaller points, in case they save time:
- The derived forms (two short facets, the restated Position) are not in the bank for any prompt; the guide scripts hold versions of them, sometimes two different short forms in one essay (introduction and conclusion). The engine needs one of each per prompt × band: 37 × 3 × 3 = 333 short strings to write or lift.
- "Fresh words" and the `newidea` Ward pull against each other (5.6). Four of my first six Band 8 conclusions went amber on `newidea` until the restated Position reused words from the bodies. The word "principle" in the Workshop line "The case rests on a simple principle" counts as new material, because Workshop lines are not in `Template.frameWords()`.
- `writer.js` runs the plural Wards only for PROBLEM, so "What are the reasons for this?" in a Two-part prompt is unchecked.
- Band 7 free-transport and three other Band 7 essays have only 2 reference phrases the Ward can see (the aim is 3).
- The Exam clock: I wrote 5 minutes (the method's decode time); the Orrery uses 6.

---

## 11. Build record (Opus, 29 Nov 2026)

**Built:** `calc-engine.js` (DECODE, Tree S, LOOKUP cards, CHECK, COMPILE, steps), `calc-content.js` (generated by `tools/calc/build-content.js` from `tools/calc/pilot.json` + `bank.json`), `calc.js` + `calc.css` (the Scriptorium mode, open from Chapter 4), `tools/calc-test.js` (8035 checks), `tools/calc-smoke.py` (High, a second direction, Medium, Low, Exam, 390 px), `tools/calc/cases.json` (Medium checker regressions).

**Defaults while T.Chris decides** (each is one table in `build-content.js`, no code change):
1. Band 8 compiles into R8 (§7.1).
2. The introduction takes the short facets.
3. PROBLEM, Bands 6–7, Body A: "The root of the problem is {facetA}. It creates the problem by {mechA}. We can see the effect in {exA}. Unfortunately, a second cause makes this problem worse: {nuanceA}." (the head of the app's B2 Problem playbook line).
4. Bank fixes stay in the mode's own data.
5. Favour-one-side: the rejected side in Body A.
Also changed: R8 "Seldom, however, is this the whole story:" → "This, however, is not the whole story:" (blind marking); Tree C codes fast-food B → C3 and rural-youth A → C1 (Fable review #4).

**Fable 5.2 review of the engine** (`docs/CALCULATING-ENGINE-REVIEW-WS2.md`, 20 findings): all of 1–16, 18–20 applied. The checker against Fable's 378 labelled answers: false rejects 66 → 4, false accepts 98 → 18 (the 18 left are meaning errors the rules cannot see; at Medium they go to the AI check). Kept against the review: a Core Topic may not start with "whether" / "how far" (method §6, §3A step 8: a noun slot takes a noun phrase); a Nuance may not start with "but" / "yet" after the frame's contrast word.

**Blind marking** (`docs/CALCULATING-ENGINE-BLIND-MARKING.md`, one AI marker, descriptors, no band labels): Band 6 targets ≈ 6.5, Band 7 ≈ 6.5, Band 8 ≈ 7.25. The B2 Universal template frames held Band 7 at CC 6 (mechanical "It works by / It operates through", unweighed tag lines) and carried one grammar error in every Band 6–7 essay: `b2-u-c` "Taking {shortA} together with {shortB}, this is the most reasonable view" (dangling participle). LR was capped at 6 by the memorised-frame rule. Open decision for T.Chris: the mode's own Band 7 frame set (recommended), a fix to `b2-u-c` in `template.js`, or no change.
