# Position Control / Quillmoor Academy — QA report

## 15 Nov 2026 (evening): B1 / B2 / C1 levels, three-pane layout, all 111 guidance scripts

- **Levels.** Scriptorium landing screen: B1 (Band 4.0–5.0), B2 (5.5–6.5), C1 (7.0–8.0) under the guidance level. Every practice prompt has three High/Medium scripts: `guide/<id>.b1.js`, `guide/<id>.js`, `guide/<id>.c1.js` (111 in all), each with its own question wording, wrong options and level-appropriate finished essay (260–290 words, every Ward green). B1 and B2 follow the B2 Universal template; C1 follows four C1 template lines per prompt (Standard or the type playbook, `frames`). Practice template share: B1 50%, B2 and C1 40% (the C1 lines are too long for 30% word for word).
- **Layout.** Prompt text merged into a sticky bar with the clock and a running count of wrong choices; plan and essay on the left; the question with its four options on the right, beside the part being built (stacked on phones).
- **Answer positions** spread evenly over the four places in every script (tested: max − min ≤ 1).
- **Wording.** "Spine" → "template" in every script and in the template names; the B1 writers reviewed all 37 B2 scripts for natural English (about 80 small wording fixes, including three hints that gave away the answer's first words and a "must must" typo).
- **Tests.** guide-test 388,331 checks · 111 scripts (now loads prompts-levels.js; checks each level's tier, variables, template lines, B1 question and hint length, balanced positions, no "Spine"); guide-smoke-all runs any level (`<id>.b1`, `<id>.c1`); all other suites green.
- **Bank and template findings** (not fixed, for T.Chris): docs/GUIDE-FINDINGS-2026-11-15.md, last section. Main themes: many B1 Duelling Hall sets are nearly the B2 wording; several C1 sets are over-ornate; `template.js` `c1-a3` has a capital "The" after a semicolon; some C1 playbook lines assume one verdict direction.

## Scriptorium guidance levels: High, Medium, Low, Exam — 15 November 2026 (Claude Opus 5.5)

Requested by T.Chris: the four guidance levels of the Task 1 app (IELTS-WT1, 12–13 Nov 2026) in the Task 2 Scriptorium, tested on one prompt first. Fable 5.2 was not available (usage limit), so Opus 5.5 built and self-reviewed everything; Fable's independent review is set out in `docs/HANDOVER-FABLE-REVIEW.md` for after the weekly reset (Tue 17 Nov).

**Built.**
- *Engine* `guide.js` (ported from Task 1): High = multiple choice with one right answer, a wrong option greyed out and struck through with its own hint; Medium = free text with Commit, rule check (capitals → known slip → rules) and the AI check where the rules cannot judge, "keep my answer as it is", a 12-second fallback to the rules, panes editable at the end. A run is kept on the device until sent (`pc.guide.v1.*`); scripts load on demand (`guide/<id>.js`, `guide-index.js`). Task 2 changes: the prompt card and "Your plan" on the left, four panes (Introduction, Body A, Body B, Conclusion; 50 / 95 / 95 / 45), a larger box for clause-sized answers, no clock (time is recorded), mock prompts refused.
- *Levels* (`student.js`, `writer.js`, `guide.css`): four radios; Skeleton is a "slot labels only" tick under Low; stored `guided` / `skeleton` values and old teacher assignments still open; a prompt without a script, a mock and a revision open at Low with a short note; "step by step" pills on prompts that have a script. Low = the old Guided mode plus six introduction notes in the Introduction box (type, parts, Core Topic in new words, the two sides, position, lead-in), saved with the plan; the Type note says whether the type is right.
- *High essays* (`engine.js`, `story.js`, `student.js`, `teacher.js`): half merits (75 / 30) instead of the own-share rule's 0; no own-share, band or badge bonuses; not counted for chapter gates, missions, the term-project essay step, house points, the weekly challenge or the weekly examination; no LevelUp hand-off, revision or owl; the result offers "Write it at Medium guidance". The Staff Room labels them "built at High".
- *Backend* `lab.guideCheck` in Lab.gs (outside the lock): its own model chain (`GUIDE_MODELS`), budget (`GUIDE_DAILY_BUDGET` 1500 / `GUIDE_STUDENT_CAP` 200), six-hour cache, fenced material, tool-use verdict, leak guard. `APP_VERSION` / `EXPECTED_BACKEND` 20261115.
- *Test script* `guide/p-cars-city.js`: 45 steps (11 triage, 7 introduction, 10 Body A, 11 Body B, 6 conclusion), 25 with the AI check; on your B2 Universal Spine starter lines with the prompt's B2 variables; 287 words (60 / 85 / 96 / 46), template share 23%, every Ward green, thesis and body checkers pass, longest run from the prompt 5 words; estimated High run 30 minutes. 235 Medium cases.
- *Standard and tests*: `docs/GUIDANCE-LEVELS.md` (contract), `docs/GUIDE-AUTHORING-T2.md` (standard for the other 36), `tools/guide-test.js` (2,606 checks on the test script: shape, leaks, option balance, the essay against every acceptance check, the Spine word for word, duel agreement, the cases, joins, run time), `tools/guide-smoke.py` (browser: High wrong-first then right on all 45 steps with a reload half-way, Medium with a stubbed AI including a leaking hint and a 12-second hang, Low notes, fallbacks, 390 px), new checks in `tools/gs-test.js`.

**Self-review changes.** Eleven second hints quoted the Spine line with one gap ("It … by"): replaced by a pointer to My Spellbook. A hint used "her" for a worker: made neutral. The restated position started "city leaders should", which the position Ward does not recognise: now "cities should". Two rule steps had unanchored patterns: anchored.

**Tests.** All ten existing suites, guide-test, smoke.py (0 console errors) and guide-smoke.py (0 console errors), on scratch copies.

**All 37 practice prompts (same evening, T.Chris: "make all questions multiple choice for the High guidance level").** Every practice prompt now has a High / Medium script, so High never falls back to Low on a practice prompt. Written by Opus 5.5 writers in parallel (T.Chris's five first, one per question type, then the other 31 in batches, each writer given the approved script of its own type), each script reviewed before it was pushed. 45–50 steps each; essays 279–290 words, template share 21–23%, every Ward green, estimated High runs 30–33 minutes; about 240 Medium cases per prompt. Type adaptations now in the scripts: Opinion adds an extent step in paragraphs 1 and 4 ("I largely agree:" / "I partly agree:"); Advantage states which side outweighs; Problem adds a second cause and a second measure (and a measure for each named actor); Two-part keeps each question in its own body and asks whose point of view the verdict takes. Review changes: a doubled ", so …, so this point has its limits" removed from three essays (the duel's Nuance A wording); Medium tasks that named the opening words of the answer rewritten; about ten second hints that nearly spelled out the answer softened; the standard corrected ("government" does count for the position Ward). Where a duel right answer would break the essay (an informal word, "because … because", "which … which", an 8-word run from the prompt), the High step uses a reworded right answer with its own wrong options and the finding is listed. Real-world facts in essays: Japan's long-term care insurance, Sweden's and Norway's bans on advertising to children, the Welsh and Māori revivals, US community colleges (listed in each script's `facts`). Tests: guide-test 98,800 checks on 37 scripts; `tools/guide-smoke-all.py` runs every script at High in the browser (wrong first on every fourth step, panes = essay, every Ward green); guide-smoke.py, smoke.py and all ten suites green.

**For T.Chris.** See `docs/GUIDE-FINDINGS-2026-11-15.md` (now also a line per prompt on the question bank: missing models, variables that join the Spine badly, near-misses that are close to fair) (five points on the Spine wording, which every High essay now uses, one on the prompt, one on the position Ward). Decisions taken on your behalf, easy to change: Skeleton as a tick under Low; High essays do not count for gates or house points (you said "half merits"; this is my recommendation for the rest); the six introduction notes.

---

## Streamlining rooms 3 onwards — 10 November 2026 (Claude Fable 5.2)

Requested by T.Chris: audit the app and streamline the process, without changing the first and second rooms (Map Room, Classes). Only `student.js` (room painters for the Duelling Hall, Scriptorium, My Spellbook and Report Card), its `?v=` in index.html and `tools/smoke.py` changed. `paintPlan`, `paintMap`, `goNext`, story.js, the lesson player, all content files, ids, `pc.*`/`qm.*` keys, API actions and Code.gs are untouched; no redeploy is needed.

**What the audit measured (phone, 390 px, every room unlocked).**

| Room | Page height before | After | What made it long |
| --- | --- | --- | --- |
| Duelling Hall | 9,211 px (11 screens) | 2,392 px | three setting bars, the Ten Wards list and 32 extra-practice cards above and below her five |
| Scriptorium | 9,240 px | 2,853 px | two filter rows and 32 extra-practice cards between her five and the mocks |
| My Spellbook | 6,988 px | 4,066 px | the eleven-keys list and four structural-swap blocks around the four frames she edits |
| Report Card | 4,505 px | 844 px | 14 class tiles and 38 keepsake tiles under the essay list |

Other findings: neither writing room said what to do next (the pointer lived only in the Map Room); after a won duel the first button led back to the Hall, not to the essay; after a clean essay the only way to the next prompt was Map Room → pointer; the Report Card essay page kept Revise under the whole essay; the section head and the card grid shared one id (`bc-extra`, `w-extra`).

**What changed.**
- *One next step in the room* (`#hall-next`, `#scr-next`, `[data-room-next]`): owl post first, then the next of her five (Duel → / Write → / Revise →), using the same `coreNext` and `goNext` as the Map Room pointer, so the two can never disagree.
- *Folds* (`details.room-fold`, state kept for the session in `S.fold`): Duel settings (`#bc-settings`, the heading shows the current level, length and clock), the Ten Wards (`#bc-wards`), Extra practice in the Hall (`#bc-extra-fold`) and in the Scriptorium with its filters (`#w-extra-fold`), the eleven keys and the structural swaps in My Spellbook (`#tpl-keys`, `#tpl-swaps`), and Classes and both keepsake lists on the Report Card (`#rec-classes`, `#rec-story`, `#rec-badges`, with counts in the heading). Every card is still in the page, so `[data-bc]`, `[data-p]`, `[data-duel-lvl]`, `[data-duel-clock]` work as before; a test that clicks an extra prompt by mouse opens the fold first (smoke.py does).
- *Duel result:* the first button is the next step. Won and not yet written: "Write this essay now →" (in the mode she last chose in the Scriptorium, guided by default); lost: "Duel again"; otherwise back to the Hall. Button ids unchanged.
- *Essay result:* with no red rows, "Next of your five: … (duel/write) →" (`#w-next`) sits beside Move on. With red rows nothing is added: Revise stays the one primary step.
- *Report Card essay page:* when the essay has red rows, "Revise your weakest row →" also sits above the essay (`#rp-revise-top`).
- Removed the duplicate ids and the unused `extraHead`.

**Audited and left alone.** Spellbook Workshop (one screen, already led by her five), Exemplar Archive, Castle Wireless, Mending Room, Assembly, Your Trunk: short pages with one clear action each.

**Tests.** validate, template-test, test-free, story-validate, gs-test, audit, lab-validate, leak-check, lab-examples-check, date-test; smoke.py on a scratch copy with the server address blanked (0 console errors); a Playwright pass at 390×844 on the same copy (24 checks: strips, folds and their memory, filters, counts, 5 + 32 cards in each room, mocks, no sideways scroll).

**For T.Chris (judgement calls).**
1. The room pointer "Revise →" opens the essay on the Report Card (one more tap), because the essay text is fetched there; the Map Room pointer does the same and was left as it is.
2. The top bar still has 13 rooms on a wide screen (it scrolls sideways). Grouping them would change the bar the Map Room and Classes sit in, so it was not done; say if you want Memory Basin and Castle Wireless merged into one media room.
3. The Map Room is 6,508 px on a phone and Classes 4,473 px. Both are out of scope here; the same folds would shorten them.

---

## The second half of the story, real duels, Thai glosses, optional revision — 20 October 2026 (Claude Fable 5.1)

Work packages WP8 (remainder), WP10, WP6 (remainder) and WP14 from the five-student walkthrough, built on branch `up3-fable` from 07e4202. Ids, `pc.*`/`qm.*` keys, API actions and Sheet columns are unchanged; one action (`owl`), one sheet (`Owls`) and one optional field (`houses` → `challenge`) were added to Code.gs.

**What changed.**
- *Duels (WP8).* Every Duelling Hall duel has an opponent from the story (`STORY.duellists`: Mina Sato, Celeste Ashby, the Gossip Quill, Orla Finch of Bridge, chosen by prompt id). Her "spell" is the near-miss option, named under each answered question; she speaks after every step (`#bc-line`) and at the end (`#bc-endline`). A step clock (`[data-duel-clock]`, 75 s a question, `#bc-clock`) is off by default and on in the Midwinter Tournament's duel; questions still open when it runs out count as lost. Points and the pass mark are unchanged.
- *Term projects (WP10a).* Her five are five projects (`STORY.projects`, keyed by place 1–5, so T.Chris's own five fit): a scene before the first duel on the prompt (`#proj-scene`), a newsroom page after the essay is revised or has no red rows (`#proj-news`, `#proj-keep`), a keepsake each (`proj-scales`, `proj-weight`, `proj-ruler`, `proj-arrow`, `proj-twokeys`, 60 merits), and a Map Room list (`#projects`, `[data-proj-open]`). Scene art (`story/proj-01..05.webp`) drawn 22 Nov 2026 in Gemini with the storybook reference sheets (heroine, Juno, Penhallow, Celeste, Hale, Brigg); the `alt` lines were the brief.
- *Inked spellbook (WP10b).* `#lab-inked` on the Workshop's Design page: each of the 14 lines is pencil until the coach has read it, then ink; each finished cast with that design adds a gold mark.
- *Weekly house challenge (WP10c).* Staff Room → Owl post panel (`#chal-card`, `#chal-save`) stores `{ kind:'challenge', id, cohort, title, metric, from, to }`; metrics essays · revisions · words · duels · merits · mended. Each student scores herself on `p.story.challenge`; `houses` with a `challenge` id returns house totals (never names); the Map Room card (`#challenge`) says "starts after the redeploy" until the backend answers.
- *Owl exchange (WP10d).* `#w-owl` / `#rp-owl` send one anonymous body paragraph (sentences + the writer's own mechanism/example/nuance tags) to her house; a housemate opens it from the Map Room (`#owlx`, `[data-owl-tag]`), tags it (`#owl-tagsend`, +15 merits) and both see the two readings. Backend: action `owl` (send · list · tag), new sheet `Owls` (id, ts, cohort, house, fromId, promptId, para, taggedBy, taggedTs, json); sender and tagger ids never travel. Offline mirror in api.js.
- *Boss items (WP10e).* The chapter 2, 4 and 7 gates end with a written question (`gate.boss` in story-content.js: `boss-ch2` thesis, `boss-ch4` body paragraph, `boss-ch7` extent thesis), marked by Writer.checkThesis / checkBody, with the examiner's line (`#boss-say`). Seven drawn questions plus the boss, boss last (`.play[data-boss]`).
- *Daily spell (WP10f).* `#spell` on the Map Room: one variable on a fresh prompt (never her five, never one she has written), the offline shape check first, then one `lab.coach` call (or the Ward check alone when AI is off); 15 merits and a streak (`p.spell`).
- *Thai gloss (WP6).* `lesson-thai.js`: an optional Thai line under each lesson key sentence at A1 and A2 (`#p-thai` toggle, off by default; `qm.thai`, `p.thaiGloss`). Every line is a draft for a native check: `docs/THAI-GLOSS-CHECK.md`, rebuilt by `tools/thai-list.js` (84 lesson lines + 5 story keywords).
- *Optional revision (WP14).* With no red rows the result card says "revise for practice, or move on" (`#w-revise-card[data-revise=practice]`, `#w-moveon`); the target comes from the Wards only (red, then amber), else the shorter body paragraph; a practice revision earns its 80 merits when the row grows by a developed sentence (15+ words) with no new red row. The under-250 merit line says how many words she needs. Her five count a clean essay as done (`coreSteps().clean`).
- *Duelling Hall sets.* No absolute-word near-miss at any tier, 18 B2/C1 double-absolute sets softened, the p-open-university B2 rationale second answer removed: `docs/DUEL-ABSOLUTE-WORDS.md`.

**Tests.** validate, template-test (134), test-free (764), story-validate, gs-test (all, with 22 new WP10 checks), audit (0 flags), lab-validate, leak-check, thai-list; a Playwright pass at 390×844 against the mock backend on a scratch copy (51 checks, 0 page errors): spell, Thai toggle, duel with opponent/clock/time-out, chapter 2 boss gate, clean essay → practice revision and project newsroom, owl send and tag across two accounts, challenge totals, inked spellbook, Staff Room challenge form.

**For T.Chris.** Redeploy Code.gs (version 20261020) for the challenge totals and the owl exchange; until then both say so on the page. Have a Thai speaker read `docs/THAI-GLOSS-CHECK.md` before switching the toggle on for a student. The five term-project scene pictures (`story/proj-01..05.webp`) were added on 22 Nov 2026.

---

## Hints: one rule-only hint for every question — 18 October 2026 (Claude Opus 5.5)

Requested by T.Chris: check the hint on every question; it must be the right hint for that question, must not give the answer away, and should only outline the rule or principle.

**What was wrong.** The Hint button shows `item.hint`, or, when an item has none, the tag's general `principle`. 228 of the 406 lesson and check questions had no hint of their own, so they showed a principle written for the whole tag: often off-target for the question, and on fact or grammar questions it stated the answer (m00s1q3 showed "At least 250 words…" on a question about under-length deductions; agreement items showed "The number of cars HAS risen"; spelling items listed the correct spellings). Of the 178 existing hints, 24 failed the standard.

| Kind of fault in an existing hint | Examples |
| --- | --- |
| Defines or names the key | m10s1q4 ("a verb meaning 'help something grow'" → fosters), m10s2q7 ("make less severe" → mitigate), m11s2q4 (defined "economical"), m10ckq3 ("one noun for young people" → kids) |
| Rules out each distractor so only the key is left | m02s1q4, m04s1q5, m04s1q7, m04ckq1 |
| Names the chunk or the error family on "one error, one family" items | m11ckq4 ("the first word is a linker"), m11s3q1/q3/q4/q6 (each hint named its family) |
| Points the wrong way or is false | m05s1q2 (cue fitted a distractor), m11ckq2 ("one noun cannot be counted": *training* cannot either), m11s1q7 ("such nouns always carry an article"), m11ckq6 ("say the verb the noun comes from": *argue* + *ment* makes the misspelling look right), m02ckq4 (sent students to put the opinion last in an order item whose key ends with a plan sentence) |

**What changed.**
- Every one of the 406 questions now has its own one-sentence hint (≤ 30 words, no contractions, British spelling) that names the rule or the question to ask, phrased for that question. 154 existing hints kept, 24 rewritten, 228 written.
- Duelling Hall (`bootcamp.js`): 11 generated hints stated the answer or listed the key (20 / 40 split, five-minute plan, 250 words, the conclusion checklist, "where is the mechanism?", the 238-word fix) and now give the rule only. The Core Topic hint there no longer quotes "the regulation of private cars in city centres", which was almost the C1 key on the cars prompt (the Template tab's variable note is unchanged).
- Module 05 still taught the retired one-third / one-half frame-text lines. m05s3q2, m05s3q7 (options rewritten, key position kept), m05ckq5, the m05s3 theory (key, body, simple) and the `struct-template` reteach now use the spellbook share (60/50/40/30: green at or under, amber up to five points over, red beyond or above 60%), as `writer.js` does. The two m05s3 lesson clips were re-recorded (Sonia, `tools/build-lesson-audio.py --prune`).

**How it was checked.** Five reviewers drafted and judged hints module by module against the standard; every proposed hint was then read against its item, the key and the `why` (14 tightened); two fresh reviewers who had not seen the drafts read all 406 adversarially (6 more fixed). The Duelling Hall hints were read against all 37 prompts at both tiers.

**New check.** `tools/validate.js` now fails an item with no hint, a contraction in its hint, an option named by position, or the key's text inside the hint (planted-leak test: caught). `tools/audit.js` word-overlap flag: 0.

**Tests.** validate, test-free (764), audit (0 flags), lab-validate, template-test (134), story-validate, gs-test, date-test, lab-examples-check; smoke.py on a copy with the server address blanked: 0 console errors.

**For T.Chris.** No Apps Script change; ids, storage keys and the API are unchanged, so progress is safe. Judgement call: two order items (m02s2q6, m02ckq4) end the introduction with a plan sentence after the opinion, while the course elsewhere teaches the position as the last sentence of the introduction.

---

## Free-text checker: every fair answer passes — 16 October 2026 (Claude Opus 5.5)

Trigger: a student's thesis for m01s2q7, "The advantages of online lessons outweighs the disadvantages becuase it saves travel time.", was refused with "Add the reason" because of the typo.

**Measured before the fix.** Two independent teacher-written answer sets for the 30 typed items (11 theses, 15 rewrites, 4 body paragraphs), written without seeing the checker: the old rules refused 83 of 280 valid answers in the first set and 64 of 168 in the second (about one in three).

**What changed** (`writer.js`, item lists in `topic-03/06/07/08/09/10/11.js`):
- Tolerant reading: curly apostrophes and quotes from iPad keyboards straightened; American spelling matched as British; one-letter typos repaired for ~95 key words (because, outweigh, believe, government, pollution …) unless the typo is itself a real word (list built from an English frequency list); chat forms (coz, bcoz) and "out weigh" / "overweigh(t) the" read as their word. A repaired typo still passes but adds a note ("Read as: becuase → because. Check the spelling."). The spelling item m11ckq8 is never repaired, and register bans (contractions, kids, a lot of) still look at what she typed, now including curly apostrophes, which used to slip through.
- Synonyms: item keyword lists widen to words that mean the same (online → e-learning, remote, virtual, distance learning; student → pupil, teenager, young people, adolescent; car → vehicle, traffic, driving; outweigh → more serious than, exceed, do more harm than good, greater advantages than, net gain …). Plurals and hyphen/space variants match.
- Reasons and conditions are now two lists: a stem that asks for a condition ("under what condition", "with the condition") needs a condition (provided that, as long as, only if, rather than, with strict limits, no more than …); "why / a reason / the cause" accepts either. Reasons now include since, as, given that, due to, so, a semicolon or dash explanation, a purpose ("to protect …"), "by + -ing" and ", saving …".
- Position words: more stance phrasings (is a mistake, is worth keeping, the best way, in favour of, net gain …). "Some people think … others think …" and "it depends" still fail unless she then says what she thinks; "partly agree" must name both parts.
- Rewrites: m08s2q2 / m08ckq3 accept any nominalised cause (price increases, inflation, lessons beginning before eight); m09s1q5 accepts every negative-adverb inversion (At no point does, Little does, Nowhere does …) at the start of the sentence only; m09ckq7 accepts any ", -ing" participle after the comma (and no longer accepts a dangling one at the front); m10 items accept every formal quantifier and now also require the sleep (s3q7) and the phones (ckq8) to stay; m07 detox items accept "so" (s2q4, as the stem says) and pronoun reference, require the chain's content, and m07s2q4 must join the sentences; m03s1q4 refuses a purpose clause ("to reduce pollution") and a subject + verb clause; m11ckq8 refuses the comma splice; m06s1q7 must respect both the income and the damage.
- Body paragraphs: wider mechanism / example / nuance wording, a capitalised place name counts as an example, "research shows" is refused.
- The Ten Wards, the Plan Wards and the Spellbook Workshop's keyword check read the repaired text too; the Workshop's contraction check catches curly apostrophes.

**After the fix.** First set: 276 of 280 valid answers pass (the 4 still refused break a house rule: a contraction, "kids", a gerund Core Topic); second set: 168 of 168. Invalid answers refused: 202. Known gaps (12, recorded in the bank): the body-paragraph checker cannot tell which side a paragraph argues or whether a Bangkok example is on the prompt's topic, and two theses whose reason is weak but present.

**Tests.** `tools/free-text-bank.json` holds both sets; `tools/test-free.js` now runs them (764 checks). All suites pass: validate, test-free, audit, lab-validate, template-test, story-validate and smoke.py (0 console errors).

---

## Word cards, Chapter 1 text and lesson audio — 11 October 2026 (Claude Opus 5.5)

Requested by T.Chris (11 Oct 2026, evening):
- **Keyword pop-ups** now show a picture, gloss, Thai, example, and three synonyms and three antonyms (B1, B2, C1). Each synonym/antonym of a keyword opens its own full card (325 cards: 51 keywords + 274 linked words). Drafted in seven batches, then four independent adversarial review passes fixed 111 cards (wrong-sense synonyms such as *witnesses* for *sources*, *referees* for *examiners*; dishonest levels; Thai in the wrong sense such as นั่งร้าน for *scaffolding*; examples that said "four examiners read one essay"). Pictures are Lucide icons (ISC), not Gemini. Third-level words (on linked cards) open a card only where one exists (1,402 of 1,950 chips); the rest show in a dashed box.
- **Chapter 1 text:** p1 "It is October…", p2 "Term begins on 29 October.", p3 "The following week you stand on a windy moor.", p4 bridging sentence before the Hall of Lanterns, p6 rewritten as given (two small edits: "my timetable" → "your timetable" to keep the second-person story voice, and the class names put in double quotes inside the spoken line with Penhallow's speech closed). Narration re-recorded for the five pages.
- **Lessons:** *Listen to this lesson* button (recorded, 84 texts), podcast row before the lessons in Classes and in each chapter's missions, and *Back to the map* (Map Room) instead of *Back to the classes*.
- Checks: `tools/story-validate.js` OK; `tools/words-smoke.py` passes at 1100 px and 390 px (cards, linked cards, back trail, page text, podcast rows, Listen, Back to the map).

## Audit for the one-month tutoring run — 11 October 2026 (Claude Fable 5.1)

Audited at commit 5c417e7 (Quillmoor story, narration, Map Room backdrop) against the goal: five Thai tutees aged 13–17 at B1/B2, one month of 2-hour online lessons plus 1–2 hours of homework a week, aiming at Band 7.5 over one to two years.

### Load and run

- Every `.js` and `.gs` file parses (acorn, ES2022). No Harry Potter names anywhere in the app.
- Suites: validate, story-validate (7 chapters, 12 sorting items), test-free (108), audit, lab-validate, lab-examples-check, gs-test, date-test all pass. smoke.py and lab-smoke.py pass on a copy with the server address blanked.
- First-run walk as `tut-aeh` at 390 px: roster sign-in → Map Room → six pages of chapter 1 → the Sorting (tie → house choice) → the gate list. No page-width overflow.
- **One 404 on every view: `story/map-bg.webp`.** `story.js` and the 5c417e7 commit message reference it, but the file is not in the repository. The Map Room shows fog instead; nothing breaks. The art session owns that file.

### Feasibility (the one-month question)

Estimated in-app time by chapter (now shown on each chapter card): ch1 80 min, ch2 50, ch3 90, ch4 175, ch5 120, ch6 90, ch7 225; about 13.8 hours in all, plus roughly 20% for re-running lessons that miss the 60% pass mark. Four weeks of lesson plus homework give 12–16 hours, so chapters 1–6 fit a month if lesson time is spent in the app; chapter 7's three mocks and the Band 7.5 mark belong to the months after.

### Work packages shipped later the same day (Fable 5.1)

| WP | Commit | What changed |
| --- | --- | --- |
| 3 One spellbook everywhere | bfaa116 | Universal Spine frames are the B2 default in My Spellbook and the Scriptorium; typed playbook frames only on the C1 track; Type Switch Card in both; `tools/template-test.js` composes all 37 prompts at both tracks |
| 9 Phone layout | eeccd28 | Bottom bar of up to five rooms plus More on phones; 44 px targets; 11 px minimum text; Memory Basin hidden until a module has a video; speed bonus only on short recall items; lab-smoke unlocks rooms |
| 5 Checklists | 883fc4b | The Plan Wards (eight planning checks; shape lines tick themselves; guided boxes open when green or after ten minutes) and the Landing Check (ten lines, submit waits for her own ticks, calibration recorded; exam mode asks afterwards); top fault families shown |
| 4 Type-aware Wards | 26580b4 | Extent word for "to what extent"; two paragraphs for two-part prompts; a language-hints row (agreement, articles, uncountables, each/every, informal words) with zero hits on the nine model essays; honest all-green line |
| 6 Path after the chapters | this commit | One timed examination a week (Bangkok week) on an unwritten prompt once only the 7.5 mark is missing or every chapter is done; a full essay earns 150 merits (short 60, mock 250) and a marked essay at the track's target band 200 more |

Pass marks were left as they are (lesson 60%, examiner's gate 75%, Duelling Hall 70%): they read as a ladder, not an inconsistency. Judgement call for T.Chris.

### Changes made

| Change | Why |
| --- | --- |
| Chapter 7 gate now lists "Three mock examinations sent to the examiners" (3 of 3 progress) before the 7.5 mark, and the 7.5 line says it can take months after the classes end | A B1/B2 tutee cannot reach 7.5 in a month; the gate should read as the long-term standard, not a failed month |
| `Story.estimateMinutes`: "About N minutes of work in this chapter" on the Map Room card and the chapter page | Lets the tutees and T.Chris plan the week's homework |

No narrated story text changed, so the narration was not rebuilt. No item, key, action or storage name changed.

### For T.Chris

1. Commit `story/map-bg.webp` (or remove the reference) when the art session finishes.
2. The ch7 7.5 gate stays a real gate: after the month, keep setting one timed essay every two or three weeks by owl post and mark it in the Staff Room; the seal arrives when a mark reaches 7.5.

---

## Earlier review — 11 October 2026 (Claude Opus 5.5)

Follows the student-eye evaluation by Claude Sonnet 5.5 (10 October 2026) and T.Chris's five decisions. Item ids, localStorage keys, Sheet columns and Apps Script action names are unchanged, so progress, review queues and reports are safe. New actions were added (`logout`, `unlock`); none was renamed.

### Headline

| Area | Before | After |
| --- | --- | --- |
| Teacher data (roster, detail, all reports, marking, assignments, projector) | Open to anyone holding the /exec address | Needs a 6-hour teacher token from `teacherLogin` |
| Student data | Token optional; any id could be written | Own token required; only own rows |
| Default teacher PIN | `1234` if `TEACHER_PIN` unset | No default: the console refuses until it is set |
| Passwords | One global salt, one SHA-256 round | Per-student salt, 200 rounds (`v2$`); old hashes upgrade at next login |
| Wrong PIN / password | Unlimited tries | PIN: 5 tries then 1 minute; password: 5 tries then 5 minutes; teacher `unlock` |
| Second device | Each login signed the other device out | One token per student; `logout` retires it |
| Spaced review in Bangkok | Due dates one day early; two morning sessions counted as two days | Bangkok calendar dates in any device time zone |
| Thesis checker | 11 / 11 items accepted "There is a lot to say about …" | Needs a stance, and a reason when the stem asks for one |
| Body checker | 4 / 4 accepted generic filler | Filler with four or more vague phrases refused |
| Rewrite checker | 10 / 15 accepted a keyword salad | Salad refused; Core Topic must start with a noun (Chris's method) |
| Frame + slot grammar | 8 / 10 composed essays had a verbless sentence or agreement error | Example and mechanism slots now sit only in noun-phrase / -ing positions |
| Template-share row | Fixed 33% amber / 50% red | Keyed to the chosen Lab share (60/50/40/30): green at or under, amber up to +5 points, red beyond or above 60% |
| Under-length rule | Item said "no fixed deduction"; AI marking prompt said "cap TR at 5" | Both follow the public descriptors: no fixed deduction, judged on evidence |
| CEFR shown to the teacher | 7.5 = C1, 6.5 = "B2+" | ielts.org alignment: 4–5 B1, 5.5–6.5 B2, 7–8 C1, 8.5+ C2 |

### Decisions applied (T.Chris, 11 Oct 2026)

1. **One standard: the Lab shares 60 / 50 / 40 / 30%.** The Writer's pre-flight now compares unchanged frame text with the student's chosen share (from her latest Lab blueprint; guided mode = 60% practice; otherwise 40% B2 track / 30% C1 track).
2. **Deductions follow the most likely examiner method.** Sources: ielts.org Academic Writing format page ("If your answer is too short, there may not be enough evidence of the language features needed in order to award higher bands"; penalties for off-topic, notes/bullets and plagiarism) and the May 2023 public descriptors (Band 3 LR "significantly underlength", Band 3 GRA "Length may be insufficient…", 20 words or fewer = Band 1, copied rubric discounted, Band 0 only with proof of total memorisation). The older unofficial "under 250 → TR 5" rule is reported by practitioners as withdrawn and was never published. Applied to `Writer.markingPrompt` and `Lab.gs` rating; criteria are now rated in whole bands, as examiners do.
3. **Universal Spine by default; typed blueprints for advanced writers only.** Lab Step 1 offers the Universal Spine first, with a Type Switch Card (`LAB.TYPE_SWITCH`); typed blueprints unlock at the C1 or C2 target level.
4. **AI-simulated essays kept and labelled.** "AI-simulated" on the Examples tab and in its note; "AI-written" on Model essays.
5. **Band ladder mapped to CEFR** on the Plan tab (`partners.js`, `C.LADDER`), with the descriptor gate and the language to build at each step.

### Partner apps

`partners.js` lists the seven apps (11-Variable Matrix, Postcards & Plans, Voice Control, Conditional Sentences Arena, Fine Tuning, Departure Board, Nominalization Arena) with the REMEDIATION tags each serves. The Plan tab shows them; the Fault list links each fault family to its partner. Four tags were added for faults the partners cover: `gra-tense`, `gra-passive`, `gra-relative`, `lr-paraphrase`.

### Item fixes

| Item | Problem | Fix |
| --- | --- | --- |
| m00s2q1 | Hint and explanation implied the weakest mark rules ("cannot hide") | Equal weight, averaged; hint asks about weighting |
| m02s3q2 | "Nineteen words"; the sentence has 17 | "Seventeen" |
| m03s1q4 | Good answer kept "to cut pollution" (view A only), contradicting m03ckq8 | Good answer "The regulation of private cars in city centres."; nominal forms added |
| m07ckq1 | "This trend" fitted as well as "Such a ban" | Stem now names one school's decision |
| m10ckq1, m10s1q1 | B1 labels on "recidivism", "deterrent" | Relabelled C1 |
| m10ckq2 | Hint ("a minister, a historian or a doctor") pointed away from the keyed bin for "brain drain" | Neutral hint |
| m11s1q1, m11s3q1 | "A noun followed by 'of' nearly always needs 'the'" (false: billions of baht) | Rule restated: the of-phrase makes the noun specific |
| m12s3q1 | Sorted pumps as a solution, then said they "answer nothing" | Explanation corrected |

Kept as Chris's framing (not changed): m08s1q2 (Core Topic must be a noun phrase). Reviewer flags not yet actioned are listed in the evaluation doc for Fable 5.1.

### New and extended checks

- `tools/test-free.js`: filler answers must fail on every free-text item; sound alternates must pass; a gerund Core Topic must fail (108 checks).
- `tools/gs-test.js`: teacher token, student token, field whitelist, lockouts, unlock, logout, salted and legacy passwords, join code, projector limits.
- `tools/date-test.js`: Bangkok dates in three device time zones.
- `tools/lab-walkthrough.py` chooses the level before the type. Known: B1-PROBLEM 60% and 50% now replay differently, because those example lines were written for a Problem blueprint that B1 students can no longer build. The examples need rebuilding on the Universal Spine.

All suites pass: validate, test-free, audit, lab-validate, lab-examples-check, gs-test, date-test, smoke.py and lab-smoke.py (0 console errors, no overflow at 375 px), run on a copy with the API address blanked.

### What T.Chris must do

1. Paste the new `Code.gs` and `Lab.gs` into the Apps Script project, then Deploy → Manage deployments → pencil → New version → Deploy. Do this after the GitHub Pages update is live (the new pages work with the old back end; the old pages would not send the teacher token).
2. Keep `TEACHER_PIN` set in Script properties (the console no longer falls back to 1234).
3. (Oct 2026) The class code was removed: account creation never asks for one, and a leftover `JOIN_CODE` property is ignored.
4. Students stay signed in: their existing tokens still work, and old passwords upgrade at their next login.

---

## Earlier review — September 2026

See the commit history for the September 2026 question review (per-item hints, Bootcamp answer placement).
