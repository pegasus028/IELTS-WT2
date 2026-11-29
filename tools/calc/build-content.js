#!/usr/bin/env node
/* ===========================================================================
   QUILLMOOR ACADEMY · THE CALCULATING ENGINE — tools/calc/build-content.js
   Builds calc-content.js (the mode's own data) from the method's worked
   examples (tools/calc/pilot.json) and language bank (tools/calc/bank.json),
   plus the small hand-written tables below (DIRS, THINK, OVERRIDES).
     node tools/calc/build-content.js        writes calc-content.js
   The content is data: T.Chris's open choices (Band 8 frame set, the Problem
   Body A line at Bands 6-7, the short facets in the introduction) change only
   this file's tables, never calc-engine.js.
   =========================================================================== */
'use strict';
var fs = require('fs'), path = require('path');
var ROOT = path.resolve(__dirname, '..', '..');
var P = JSON.parse(fs.readFileSync(path.join(__dirname, 'pilot.json'), 'utf8'));
var B = JSON.parse(fs.readFileSync(path.join(__dirname, 'bank.json'), 'utf8'));

/* Tree S: the directions a student may choose, per type (METHOD §3B). */
var DIRS = {
  DISCUSS: [
    { id: 'D1', name: 'Favour view A', note: 'View A wins. The rejected view goes in Body A, the favoured view in Body B.' },
    { id: 'D2', name: 'Favour view B', note: 'View B wins. The rejected view goes in Body A, the favoured view in Body B.' },
    { id: 'D3', name: 'Combine the two views on stated terms', note: 'Keep part of each view and say exactly on what terms.' }
  ],
  OPINION: [
    { id: 'O1', name: 'Agree (largely)', note: 'Two reasons for; the Position still limits any absolute word.' },
    { id: 'O2', name: 'Disagree (largely)', note: 'Two reasons against; the part you accept goes in Nuance A.' },
    { id: 'O3', name: 'Partly agree, naming both parts', note: 'Body A = the part you accept, Body B = the part you reject.' },
    { id: 'O4', name: 'Agree only on a condition', note: 'Body B = the condition, as the thing that can go wrong.' }
  ],
  ADVANTAGE: [
    { id: 'A1', name: 'The advantages outweigh', note: 'Nuance B shows how far the disadvantage is already managed.' },
    { id: 'A2', name: 'The disadvantages outweigh', note: 'Nuance A shows why the advantage is smaller than it looks.' },
    { id: 'A3', name: 'The advantages outweigh, on a condition', note: 'Nuance B (how the risk is managed) becomes the condition.' }
  ],
  PROBLEM: [
    { id: 'P1', name: 'Main cause first, then the measure that answers it', note: 'Second cause in Nuance A; second measure after Nuance B; Position: "must first … and then …".' }
  ],
  TWOPART: [
    { id: 'T1', name: 'Question 2: positive (on balance)', note: 'Body B = the main gain; Nuance B = the cost that remains.' },
    { id: 'T2', name: 'Question 2: negative (on balance)', note: 'Body B = the main harm; Nuance B = what partly makes up for it.' },
    { id: 'T3', name: 'Question 2: mixed, with a condition', note: 'Body B = the gain for one group and the harm for another.' }
  ]
};
/* Answers that are not a direction (wrong at T5, every type). */
var NOT_DIR = {
  DISCUSS: [['Both views have good points', 'That is not a direction: it does not say which view wins or on what terms you combine them.']],
  OPINION: [['I agree to some extent', 'To what extent? A direction names how far, and which part.']],
  ADVANTAGE: [['There are both advantages and disadvantages', 'That is a list, not a weighing. Which side is heavier?']],
  PROBLEM: [['The government should solve the problem', 'That names no cause and no measure. Which cause comes first, and which measure answers it?']],
  TWOPART: [['It has both positive and negative sides', 'The second question wants a direct answer: positive, negative, or mixed on a stated condition.']]
};

/* THINK steps that need a reading of the prompt (METHOD §3A, hand-read in the pilot). */
var THINK = {
  'p-cars-city': {
    strong: { ok: '"wherever", in the second view; the first view asks for a total ban', wrong: [['"should", in the first view', '"Should" gives advice; it is not a word that claims everything.'], ['"some", at the start of the first view', '"Some" is already a limited word.'], ['"own", in the instruction', 'Look at the two views, not the instruction sentence.']] },
    actor: { ok: 'Governments: at city scale, councils or city authorities', wrong: [['Individuals: each driver decides alone', 'Drivers have a right in the second view; they are not asked to act on the issue.'], ['Car companies', 'The prompt never mentions them. Use only who the prompt names.'], ['Nobody: no one acts in this prompt', 'Look at the subject of the first "should".']] }
  },
  'p-fast-food-tax': {
    strong: { ok: '"entirely", in the second view', wrong: [['"heavy", in the first view', '"Heavy" says how big the tax is; it does not claim everything.'], ['"some", at the start of the first view', '"Some" is already a limited word.'], ['"should", in the first view', '"Should" gives advice; it is not a word that claims everything.']] },
    actor: { ok: 'Nobody is named ("should be imposed"), so the government', wrong: [['Fast-food companies', 'They pay the tax; the prompt does not ask them to act.'], ['Each person alone', 'People choose what they eat in the second view; that is a right, not an action on the issue.'], ['Doctors and hospitals', 'The prompt never mentions them. Use only who the prompt names, or the default.']] }
  },
  'p-cctv-everywhere': {
    strong: { ok: '"everyone", in what supporters say', wrong: [['"many", in the first sentence', '"Many" is already a limited word.'], ['"ordinary", in the first sentence', '"Ordinary" describes people; it does not claim everything.'], ['"personal", in what critics see', '"Personal" describes freedom; it does not claim everything.']] },
    actor: { ok: 'Nobody: the subject is the development itself (the cameras)', wrong: [['Schools', 'Schools are places where the cameras are, not actors asked to do something.'], ['The police', 'The prompt never mentions them.'], ['Governments', 'The prompt names no government. This question asks you to weigh, not to tell someone to act.']] }
  },
  'p-free-transport': {
    strong: { ok: '"best", "completely" and "all", in the statement', wrong: [['"growing", in the first sentence', '"Growing" describes the problem; it does not claim everything.'], ['"many", in the first sentence', '"Many" is already a limited word.'], ['"some", in the second sentence', '"Some" is already a limited word.']] },
    actor: { ok: 'Governments', wrong: [['Passengers', 'Passengers ride free in the statement; they are not asked to act.'], ['Bus companies', 'The prompt never mentions them.'], ['Nobody: no one acts in this prompt', 'Look at the words after "for": who would make the buses free?']] }
  },
  'p-youth-unemployment': {
    strong: { ok: 'None: no word in this prompt claims everything', wrong: [['"many", in the first sentence', '"Many" is already a limited word.'], ['"large", in the first sentence', '"Large numbers" says how many; it does not claim everything.'], ['"each", in the first sentence', '"Each year" is about time; it does not claim that every graduate fails.']] },
    actor: { ok: 'Nobody is named ("could be taken"), so governments and universities', wrong: [['Young people alone', 'Graduates suffer the problem; the measures need someone with power over courses and jobs.'], ['Employers alone', 'Employers complain in the prompt, but they cannot change what universities teach on their own.'], ['Parents', 'The prompt never mentions them.']] }
  },
  'p-rural-youth': {
    strong: { ok: 'None: no word in this prompt claims everything', wrong: [['"many", in the first sentence', '"Many" is already a limited word.'], ['"largest", in the first sentence', '"The largest cities" names which cities; it does not claim everything.'], ['"whole", in the second question', '"As a whole" sets the scope (the country); it is not a claim to attack.']] },
    actor: { ok: 'Nobody: the questions ask for reasons and a judgement, not a policy', wrong: [['Governments', 'The prompt names no government and asks for no measure.'], ['Young people', 'They are the subject of the facts, not actors asked to do something.'], ['Village schools', 'The prompt never mentions them.']] }
  }
};

/* Decision 3 (default a, 29 Nov 2026, awaiting T.Chris): at Bands 6-7 a PROBLEM
   prompt's second cause sits in the app's own B2 Problem playbook line
   (after template.js PLAYBOOKS.PROBLEM.frames.B2.bodyA, "Unfortunately, … hard to solve"), not in "However, …, so this
   point has its limits". To revert, set PROBLEM_BODYA_67 to null. */
var PROBLEM_BODYA_67 = 'The root of the problem is {facetA}. It creates the problem by {mechA}.{a1} We can see the effect in {exA}.{a2} Unfortunately, a second cause makes this problem worse: {nuanceA}.{a3}';
/* Fable review WS2 #4 (29 Nov 2026): Tree C codes corrected where the pilot's code contradicts the tree's own order */
var NUANCE_OVERRIDE = { 'p-fast-food-tax': { B: 'C3' }, 'p-rural-youth': { A: 'C1' } };
/* Blind marking (29 Nov 2026): "Seldom, however, is this the whole story" misuses "seldom" */
var LINE_FIX = [['Seldom, however, is this the whole story:', 'This, however, is not the whole story:']];
function stripSecondCause(v) { return v.replace(/^a second cause is that /i, ''); }

function dirId(r) {
  var m = /\b([DOAPT][1-4])\)/.exec(r.direction);
  if (m) return m[1];
  if (/favour view A/i.test(r.direction)) return 'D1';
  if (/favour view B/i.test(r.direction)) return 'D2';
  throw new Error('no direction id in: ' + r.direction);
}
function codes(s) { var m = /\bC(\d)\b/.exec(String(s || '')); return m ? 'C' + m[1] : ''; }

var prompts = {}, order = [];
P.examples.forEach(function (r) {
  var id = r.promptId, d = dirId(r);
  if (!prompts[id]) { prompts[id] = { type: r.promptType, defaultDir: null, think: THINK[id] || null, runs: {} }; order.push(id); }
  var pr = prompts[id];
  if (!pr.defaultDir || (r.band === 6 && d !== pr.defaultDir)) pr.defaultDir = pr.defaultDir || d;
  pr.runs[d] = pr.runs[d] || {};
  var vars = JSON.parse(JSON.stringify(r.vars)), frames = JSON.parse(JSON.stringify(r.frames));
  if (PROBLEM_BODYA_67 && r.promptType === 'PROBLEM' && r.band < 8) {
    frames.bodyA = PROBLEM_BODYA_67;
    vars.nuanceA = stripSecondCause(vars.nuanceA);
  }
  var cn = r.decisions && r.decisions.C_nuanceFrame || {};
  LINE_FIX.forEach(function (lf) { Object.keys(frames).forEach(function (k) { frames[k] = frames[k].split(lf[0]).join(lf[1]); }); });
  pr.runs[d][r.band] = {
    direction: r.direction,
    vars: vars,
    derived: { shortA: r.derived.shortA, shortB: r.derived.shortB, positionR: r.derived.positionRestated },
    source: r.source,
    frames: frames,
    frameSet: r.frameSet,
    extras: (r.extra || []).map(function (x) { return { anchor: x.anchor, text: x.text }; }),
    facts: (r.facts || []).map(function (f) { return typeof f === 'string' ? f : (f.claim || f.text || JSON.stringify(f)); }),
    nuance: { A: (NUANCE_OVERRIDE[id] || {}).A || codes(cn.nuanceA), B: (NUANCE_OVERRIDE[id] || {}).B || codes(cn.nuanceB) },
    rules: {
      type: r.decisions.A_typeAndSlotJobs, position: r.decisions.B_positionWords, actor: (r.decisions.D_actorAndModal || {}).actor,
      modal: (r.decisions.D_actorAndModal || {}).modal, domain: r.decisions.E_domainCollocation, reference: r.decisions.F_referenceAndLinkers, band: r.decisions.G_bandWording
    }
  };
});
/* the first direction listed in the pilot for a prompt is its default */
order.forEach(function (id) { prompts[id].defaultDir = Object.keys(prompts[id].runs)[0]; });

var bank = B.entries.map(function (e) { return { card: e.card, signal: e.signal, variable: e.variable, band: e.band, direction: e.direction, pattern: e.pattern, words: e.words || [], grammar: e.grammar || '', example: e.example || '', never: e.never || [] }; });

var out = {
  version: '20261129',
  note: 'Built by tools/calc/build-content.js from tools/calc/pilot.json and bank.json. Do not edit by hand.',
  frameSets: P.meta.frameSets,
  problemBodyA67: PROBLEM_BODYA_67,
  directions: DIRS,
  notDirection: NOT_DIR,
  order: order,
  prompts: prompts,
  bank: bank
};
var js = '/* ===========================================================================\n' +
  '   QUILLMOOR ACADEMY · THE CALCULATING ENGINE — calc-content.js  (' + out.version + ')\n' +
  '   The mode\'s own data: per prompt × direction × band, the eleven values, the\n' +
  '   three derived forms, the frames, the extra sentences; the Tree S directions;\n' +
  '   the IF → THEN language bank. GENERATED: node tools/calc/build-content.js\n' +
  '   =========================================================================== */\n' +
  'window.CALC_CONTENT = ' + JSON.stringify(out, null, 1) + ';\n';
fs.writeFileSync(path.join(ROOT, 'calc-content.js'), js);
console.log('calc-content.js: ' + order.length + ' prompts · ' + P.examples.length + ' runs · ' + bank.length + ' bank entries · ' + Math.round(js.length / 1024) + ' KB');
