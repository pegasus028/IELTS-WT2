/* ===========================================================================
   QUILLMOOR ACADEMY · THE SCRIPTORIUM — calc-engine.js  (29 Nov 2026)
   The Calculating Engine: a Task 2 essay written as a computer program.
   Method: docs/CALCULATING-ENGINE.md (drafted by Fable 5.2, checked by Opus).

     PROGRAM WriteTask2(prompt, band, direction)
       signals   = DECODE(prompt)            Tree P: read the prompt
       direction = CHOOSE_DIRECTION(signals) Tree S: her stance
       FOR each variable: Ask → Look → Think → Write (SLOT_JOB, LOOKUP, CHECK)
       essay     = COMPILE(frames[band], variables)
       RUN the Ten Wards; fix and run again

   The program does not invent ideas. It reads signals a student can see in
   the prompt and decides the job, the shape, the frame and the words of each
   slot. Content comes from calc-content.js (the mode's own values, built from
   the worked examples), never from template.js or the duel bank directly.

   API
     Calc.ready(id)                     true when the prompt has content
     Calc.prompts()                     ids with content, in pilot order
     Calc.signals(p)                    DECODE: the signals record (S1–S5)
     Calc.directions(p)                 Tree S: [{id, name, note, ready:{6,7,8}}]
     Calc.run(p, band, dir)             the stored run (values, frames, extras)
     Calc.derive(p, band, dir)          { vars, derived, run, signals }
     Calc.compile(p, band, dir, vals?)  { paras[4], text, words }
     Calc.steps(p, band, dir)           the THINK / WRITE steps for the mode
     Calc.checkValue(p, band, dir, key, value, vals?)  { status, note, ai }
     Calc.shapeOf(key) · Calc.SLOTS · Calc.BANDS · Calc.lookup(...)
   Plain ES5: runs on old school iPads.
   =========================================================================== */
(function (global) {
  'use strict';
  var K = {};

  function CC() { return global.CALC_CONTENT || { prompts: {}, order: [], directions: {}, notDirection: {}, bank: [] }; }
  function CONTENT() { return global.CONTENT || {}; }
  function ext(a, b) { for (var k in b) if (b.hasOwnProperty(k)) a[k] = b[k]; return a; }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function esc(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function wordsIn(t) { var m = String(t || '').match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g); return m ? m.length : 0; }
  function norm(t) { return String(t || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean); }
  var STOP = { the: 1, a: 1, an: 1, of: 1, to: 1, in: 1, and: 1, or: 1, for: 1, on: 1, at: 1, by: 1, with: 1, that: 1, which: 1, who: 1, is: 1, are: 1, be: 1, has: 1, have: 1, as: 1, they: 1, their: 1, it: 1, its: 1, this: 1, from: 1, more: 1, most: 1, than: 1, can: 1, should: 1, would: 1, will: 1, not: 1, no: 1, so: 1, but: 1, into: 1, out: 1, all: 1, each: 1, very: 1, much: 1, one: 1, two: 1 };
  function stem(w) { return w.replace(/(ies|ing|ed|es|s)$/, '').slice(0, 6); }
  function contentWords(t) { return norm(t).filter(function (w) { return w.length > 2 && !STOP[w]; }); }
  /* share of a's content words whose stem appears in b */
  function overlap(a, b) {
    var bs = {}; contentWords(b).forEach(function (w) { bs[stem(w)] = 1; });
    var aw = contentWords(a); if (!aw.length) return 0;
    return aw.filter(function (w) { return bs[stem(w)]; }).length / aw.length;
  }
  function longestRun(text, src) {
    var tw = norm(text), qw = norm(src), best = 0, at = '';
    for (var i = 0; i < tw.length; i++) for (var j = 0; j < qw.length; j++) {
      var k = 0; while (tw[i + k] && tw[i + k] === qw[j + k]) k++;
      if (k > best) { best = k; at = tw.slice(i, i + k).join(' '); }
    }
    return { n: best, at: at };
  }

  /* ---------------------------------------------------------------- slots */
  K.BANDS = [6, 7, 8];
  K.BAND_INFO = {
    6: { name: 'Band 6', tier: 'B1 writer on the B2 template', share: 0.5, short: 'Clear and safe', note: 'Everyday words, one idea per slot, present simple, can / often / may as the only hedges.' },
    7: { name: 'Band 7', tier: 'B2 tier', share: 0.4, short: 'Precise', note: 'A precise head noun, some nominalisation, a mechanism with one cause → effect step, a nuance as a condition.' },
    8: { name: 'Band 8', tier: 'C1 tier', share: 0.4, short: 'Skilful, not ornate', note: 'The precise collocation, a nominalised subject, hedged claims, at most one structural swap per body, a principle as the Rationale.' }
  };
  /* The program's loop order: "Fill 10 before you write 1". */
  K.SLOTS = [
    { key: 'position', n: 10, name: 'Position', shape: 'clause', para: 'P1 P4', look: 'the instruction sentence; the subject of "should"', ask: 'What is your answer to the question? (It goes after "argues that".)' },
    { key: 'core', n: 1, name: 'Core Topic', shape: 'np', para: 'P1 P4', look: 'the main verb of the prompt and its object', ask: 'Name the whole issue as one noun phrase.' },
    { key: 'facetA', n: 2, name: 'Facet A', shape: 'np', para: 'P2', look: 'the first view (or reason, advantage, cause, question)', ask: 'Name the first side in one noun phrase.' },
    { key: 'facetB', n: 6, name: 'Facet B', shape: 'np', para: 'P3', look: 'the second view (or reason, disadvantage, measure, question)', ask: 'Name the second side in one noun phrase.' },
    { key: 'nuanceA', n: 5, name: 'Nuance A', shape: 'clause', para: 'P2', look: 'the strong word in the first side, or your Facet A', ask: 'Write the limit of Facet A as a clause, with no "However".' },
    { key: 'nuanceB', n: 9, name: 'Nuance B', shape: 'clause', para: 'P3', look: 'the strong word in the second side, or your Facet B', ask: 'Write the limit of Facet B as a clause, with no "Even so".' },
    { key: 'mechA', n: 3, name: 'Mechanism A', shape: 'ing', para: 'P2', look: 'your Facet A', ask: 'How does Facet A work? Start with an -ing verb.' },
    { key: 'mechB', n: 7, name: 'Mechanism B', shape: 'ing', para: 'P3', look: 'your Facet B', ask: 'How does Facet B work? Start with an -ing verb.' },
    { key: 'exA', n: 4, name: 'Example A', shape: 'np', para: 'P2', look: 'your Mechanism A', ask: 'Name something a reader can picture that shows Mechanism A.' },
    { key: 'exB', n: 8, name: 'Example B', shape: 'np', para: 'P3', look: 'your Mechanism B', ask: 'Name something a reader can picture that shows Mechanism B.' },
    { key: 'rationale', n: 11, name: 'Rationale', shape: 'clause', para: 'P4', look: 'your two Nuances', ask: 'What one principle makes your Position right?' },
    { key: 'shortA', n: 0, name: 'Short Facet A', shape: 'np', para: 'P1 P4', look: 'your Facet A', ask: 'Say Facet A in a few words, for the introduction.' },
    { key: 'shortB', n: 0, name: 'Short Facet B', shape: 'np', para: 'P1 P4', look: 'your Facet B', ask: 'Say Facet B in a few words, for the introduction.' },
    { key: 'positionR', n: 0, name: 'Position restated', shape: 'clause', para: 'P4', look: 'your own Position', ask: 'Say your verdict again in new words, for the conclusion.' }
  ];
  var SLOT = {}; K.SLOTS.forEach(function (s) { SLOT[s.key] = s; });
  K.shapeOf = function (key) { return SLOT[key] ? SLOT[key].shape : 'np'; };
  var DERIVED = { shortA: 1, shortB: 1, positionR: 1 };

  /* ---------------------------------------------------------------- prompts */
  function promptById(id) {
    var P = CONTENT().PROMPTS || []; for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i];
    return null;
  }
  function P(p) { return typeof p === 'string' ? promptById(p) : p; }
  function data(p) { p = P(p); return p ? CC().prompts[p.id] || null : null; }
  K.ready = function (id) { return !!CC().prompts[id]; };
  K.prompts = function () { return (CC().order || []).filter(function (id) { return !!promptById(id); }); };

  /* ================================================================ DECODE */
  var CLAIM = /\b(some|others|many|supporters|critics)\b[^.?]*\b(argue|believe|think|say|insist|claim|see|fear|welcome)s?\b|\bshould\b/i;
  var ABS = /\b(all|every|everybody|everyone|always|never|only|entirely|completely|strictly|outright|sole|solely|full|wherever|best|no longer|regardless|totally|wholly|none|nobody)\b/gi;
  var TOTAL = /\b(ban(ned)?|abolish|replace[sd]?|free for all|stop selling)\b/i;
  var ACTOR = /\b(governments?|the state|schools|parents|families|councils?|employers|companies|businesses|universities|individuals|prisons|police forces?|doctors)\b/gi;
  var DOER_AFTER = /^[^.?!]{0,60}?\b(should|must|could|can|do|to (make|ban|fund|bear|take|spend|address)|spend|bear|take|ban|fund|restrict|stop|exist)\b/i;
  function sentencesOf(t) { return String(t || '').replace(/([.?!])\s+(?=[A-Z])/g, '$1\u0001').split('\u0001'); }
  K.sentences = sentencesOf;
  function typeOf(ins, all) {
    if (/discuss both/i.test(ins)) return 'DISCUSS';
    if (/agree or disagree/i.test(ins)) return 'OPINION';
    if (/outweigh|advantages and disadvantages/i.test(ins)) return 'ADVANTAGE';
    if (/\b(causes?|reasons?|why)\b/i.test(ins) && /\bpositive or (a )?negative\b/i.test(ins)) return 'TWOPART';
    if (/\b(causes?|reasons?|why|problems?)\b/i.test(ins) && /\b(measures?|solutions?|what (can|could|should) be done|what (can|could|should) [a-z ,]+ do|address|tackle|protect|reduce it)\b/i.test(ins)) return 'PROBLEM';
    if ((String(all).match(/\?/g) || []).length >= 2) return 'TWOPART';
    return '';
  }
  K.signals = function (p) {
    p = P(p); if (!p) return null;
    var text = p.text || '', sents = sentencesOf(text), last = sents.length - 1;
    var insIdx = [last]; for (var i = last - 1; i >= 0; i--) { if (/\?\s*$/.test(sents[i]) && /\?\s*$/.test(sents[i + 1])) insIdx.unshift(i); else break; }
    var instruction = insIdx.map(function (i) { return sents[i]; }).join(' ');
    var background = sents.filter(function (s, i) { return insIdx.indexOf(i) < 0; });
    var claims = background.filter(function (s) { return CLAIM.test(s); });
    var abs = [], absIn = [];
    claims.forEach(function (s, ci) {
      var m, re = new RegExp(ABS.source, 'gi');
      while ((m = re.exec(s))) { var w = m[0].toLowerCase(); if (abs.indexOf(w) < 0) { abs.push(w); absIn.push(ci); } }
    });
    var named = [], doer = [], m2, re2 = new RegExp(ACTOR.source, 'gi');
    while ((m2 = re2.exec(text))) {
      var a = m2[0].toLowerCase(); if (named.indexOf(a) < 0) named.push(a);
      if (/^(police|doctors)/.test(a)) continue;
      if (DOER_AFTER.test(text.slice(re2.lastIndex)) && doer.indexOf(a) < 0) doer.push(a);
    }
    var type = typeOf(instruction, text) || p.type;
    var sc = /\b(?:for|on) (the country(?: as a whole)?|society|children|young people|the individual|the environment|the economy)\b/i.exec(instruction);
    return {
      instruction: instruction, background: background.join(' '), claims: claims,
      type: type, typeAgrees: type === p.type,
      plural: { causes: /\b(causes|reasons)\b/i.test(instruction), measures: /\b(measures|solutions|steps)\b/i.test(instruction) },
      questions: (text.match(/\?/g) || []).length,
      extent: /\b(to what extent|how far)\b/i.test(instruction),
      outweigh: /outweigh/i.test(instruction),
      absolute: { found: abs.length > 0, words: abs, claimIndex: absIn },
      totalMeasure: claims.some(function (s) { return TOTAL.test(s); }),
      actors: { named: named, doer: doer },
      scope: sc ? sc[1] : '',
      topicNouns: p.keyNouns || [],
      domain: p.domain || '', tension: p.schema || ''
    };
  };

  /* ============================================================ directions */
  K.directions = function (p) {
    var d = data(p), pp = P(p), type = pp ? pp.type : '';
    var list = (CC().directions || {})[type] || [];
    return list.map(function (x) {
      var r = d && d.runs[x.id] || {};
      return ext(ext({}, x), { ready: { 6: !!r[6], 7: !!r[7], 8: !!r[8] } });
    });
  };
  K.defaultDirection = function (p, band) {
    var d = data(p); if (!d) return '';
    if (band && !(d.runs[d.defaultDir] || {})[band]) { for (var k in d.runs) if (d.runs[k][band]) return k; }
    return d.defaultDir;
  };
  K.run = function (p, band, dir) {
    var d = data(p); if (!d) return null;
    dir = dir || K.defaultDirection(p, band);
    return (d.runs[dir] || {})[band] || null;
  };

  /* ================================================================ derive */
  K.derive = function (p, band, dir) {
    p = P(p); var r = K.run(p, band, dir); if (!r) return null;
    var vars = ext({}, r.vars); ext(vars, r.derived);
    return { vars: vars, run: r, signals: K.signals(p), direction: dir || K.defaultDirection(p, band), band: band };
  };

  /* =============================================================== compile */
  function tidy(t) {
    return String(t).replace(/\s+/g, ' ').replace(/\s+([.,;:])/g, '$1').replace(/\.\./g, '.')
      .replace(/(^|[.?!]\s+)([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }).trim();
  }
  K.tidy = tidy;
  /* value as typed → compile-ready (no final stop; lower-case first letter unless "I" or a proper noun) */
  function ready(v, key) {
    v = String(v || '').trim().replace(/\s+/g, ' ').replace(/[.!]+$/, '');
    if (/^[A-Z][a-z]/.test(v) && !/^(I|Thailand|Thai|Bangkok|Asia|Europe|English)\b/.test(v)) v = v.charAt(0).toLowerCase() + v.slice(1);
    return v;
  }
  K.readyValue = ready;
  K.compile = function (p, band, dir, vals) {
    p = P(p); var r = K.run(p, band, dir); if (!r) return null;
    var v = ext({}, r.vars); ext(v, r.derived);
    if (vals) for (var k in vals) if (vals.hasOwnProperty(k) && String(vals[k] || '').trim()) v[k] = ready(vals[k], k);
    var ex = {}; (r.extras || []).forEach(function (x) { ex[x.anchor] = (ex[x.anchor] ? ex[x.anchor] + ' ' : '') + x.text; });
    var order = ['intro', 'bodyA', 'bodyB', 'conclusion'];
    var paras = order.map(function (k) {
      var f = r.frames[k] || '';
      f = f.replace(/\{(a|b)(\d)\}/g, function (m) { var key = m.slice(1, -1); return ex[key] ? ' ' + ex[key] : ''; });
      f = f.replace(/\{([A-Za-z]+)\}/g, function (m, key) { return v[key] != null ? v[key] : m; });
      return tidy(f);
    });
    var text = paras.join('\n\n');
    return { paras: paras, text: text, words: wordsIn(text) };
  };
  /* where each slot sits in the compiled essay (for highlighting) */
  K.slotSpans = function (p, band, dir, vals) {
    var c = K.compile(p, band, dir, vals), r = K.run(p, band, dir), v = ext(ext({}, r.vars), r.derived);
    if (vals) for (var k in vals) if (vals.hasOwnProperty(k) && String(vals[k] || '').trim()) v[k] = ready(vals[k], k);
    return { compiled: c, values: v };
  };

  /* ================================================================ LOOKUP */
  var DIR_LETTER = { D: 'DISCUSS', O: 'OPINION', A: 'ADVANTAGE', P: 'PROBLEM', T: 'TWOPART' };
  /* LOOKUP(signals, variable, band, direction) → bank entries, most specific first */
  K.lookup = function (p, key, band, dir) {
    p = P(p); if (!p) return [];
    var s = K.signals(p), bank = CC().bank || [], out = [];
    var vk = key === 'positionR' ? 'position' : key === 'shortA' || key === 'shortB' ? 'facet' : key;
    bank.forEach(function (e) {
      if (e.band !== band && e.band !== 'all' && e.band != null) return;
      var ev = String(e.variable || '');
      var vOk = ev === vk || ev === key || (vk === 'facet' && /^facet/.test(ev)) || (/^(nuance|mech|ex|facet)/.test(vk) && ev === vk.replace(/[AB]$/, '')) || ev.split(/[ ,\/+]+/).indexOf(vk) >= 0 || ev.split(/[ ,\/+]+/).indexOf(vk.replace(/[AB]$/, '')) >= 0;
      if (!vOk) return;
      var sig = String(e.signal || ''), score = 1;
      var tm = /type=([A-Z]+)/.exec(sig); if (tm && tm[1] !== s.type) return; if (tm) score += 2;
      if (/absolute/.test(sig)) { if (!s.absolute.found) return; score += 2; }
      if (/extent/.test(sig)) { if (!s.extent) return; score += 1; }
      if (/plural/.test(sig)) { if (!(s.plural.causes || s.plural.measures)) return; score += 1; }
      if (/domain=([a-z]+)/.test(sig)) { if (sig.indexOf('domain=' + s.domain) < 0) return; score += 1; }
      var ed = String(e.direction || ''); var dm = /\b([DOAPT][1-4])\b/.exec(ed);
      if (dm && dir && dm[1] !== dir) return; if (dm && dir) score += 2;
      out.push({ e: e, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.map(function (x) { return x.e; });
  };

  /* ================================================================= CHECK */
  var ING_NOUN = /^(building|housing|training|funding|advertising|testing|spending|tutoring|flooding|bullying|learning|teaching|schooling|parking|shopping|clothing|wellbeing|planning|policing|marketing|recycling|banking|nothing|something|everything|morning|evening|meeting|setting|offering|feeling|understanding|thinking|reading|writing|screen|wedding|ceiling)\b/i;
  var CLAUSE_HEAD = /^(however|but|yet|although|though|while|whereas|even so|still|nevertheless|so|and|also|because|since|as|that|i believe|i think|in my view|in my opinion|personally|admittedly|of course)\b/i;
  var FINITE = /\b(is|are|was|were|be|been|has|have|had|do|does|did|can|could|may|might|must|should|will|would|shall|go|get|make|take|give|need|want|leave|move|live|work|help|pay|keep|find|choose|stay|lose|gain|cost|mean|become|come|see|know|use|buy|eat|drive|seem|tend|let|feel|hurt|lead|fall|rise|grow|stop|start|bring|spend|save|run|put|cut|[a-z]{2,}(s|ed))\b/i;
  var RESEARCH = /\b(research|studies|surveys?|statistics|experts?) (shows?|has shown|have shown|found|prove|proves|suggest|suggests|say|says|agree)\b/i;
  var OVERGEN = /^(in )?(many|most|all|every|some) (cities|countries|people|places|schools|nations)\b|\baround the world\b|\bin the world\b/i;
  var FENCE = /\bboth (views|sides)( of [a-z ]+)? (have|has|are)\b|\bit depends\b|\bthere are (both )?(advantages|good|positive)\b|\bhas both positive and negative\b/i;
  function shapeProblems(key, v, opts) {
    var out = [], t = String(v || '').trim(), sh = K.shapeOf(key);
    if (!t) return ['empty'];
    if (/\d|%/.test(t) && !(opts && opts.facts)) out.push(['number', 'No figures: a number with no source reads as an invented statistic.']);
    if (RESEARCH.test(t)) out.push(['research', 'No "research shows": name something a reader can picture instead.']);
    if (sh === 'np') {
      if (/^[a-z]+ing\b/i.test(t) && !ING_NOUN.test(t) && !/^(the|a|an)\b/i.test(t)) out.push(['gerund', 'This slot is a noun phrase: start with a noun ("the …", "a ban on …"), not an -ing verb.']);
      if (/^(whether|that|how|why|if|because|to|by|when)\b/i.test(t)) out.push(['clauseword', 'This slot is a noun phrase: it cannot start with "' + t.split(/\s+/)[0].toLowerCase() + '".']);
      var head = t.split(/\b(that|which|who|whose|where|when|in which|while|once|after|before|as|what|how|whether)\b/i)[0];
      if (/\b(is|are|was|were|should|must|can|will|would|has|have)\b/i.test(head)) out.push(['clause', 'This slot is a noun phrase, not a sentence: take out the main verb ("' + (head.match(/\b(is|are|was|were|should|must|can|will|would|has|have)\b/i) || [''])[0] + '").']);
      if (/^ex/.test(key) && OVERGEN.test(t)) out.push(['overgen', 'Too general: a reader cannot picture "many cities". Name one kind of place, policy or case.']);
    }
    if (sh === 'ing') {
      if (/^(by|through)\b/i.test(t)) out.push(['by', 'The frame already says "by" / "through": start with the -ing verb itself.']);
      else if (!/^[a-z]+ing\b/i.test(t)) out.push(['noting', 'A mechanism starts with an -ing verb ("cutting …", "making …").']);
    }
    if (sh === 'clause') {
      var lead = CLAUSE_HEAD.exec(t);
      var restatedOk = key === 'positionR' && /^(i (largely |mostly |partly |strongly )?(believe|agree|disagree)|on balance)\b/i.test(t);
      if (lead && !restatedOk) out.push(['linker', 'The frame already supplies the linker: start without "' + lead[0] + '".']);
      if (!FINITE.test(t)) out.push(['verbless', 'This slot is a full clause: it needs a subject and a verb.']);
      if (key === 'rationale' && /\bboth (sides|views|arguments)\b|\b(advantages and disadvantages|pros and cons)\b/i.test(t)) out.push(['summary', 'That sums up the essay. A Rationale is one principle: the rule that makes your Position right.']);
      if (key === 'rationale' && /\b(because|since)\b/i.test(t)) out.push(['because', 'The frame already says "because": take it out of the Rationale.']);
      if (/^nuance/.test(key) && /(^|,\s*)(but|yet)\b/i.test(t)) out.push(['contrast', 'The frame already has the contrast word ("However" / "Even so"): one is enough.']);
      if ((key === 'position' || key === 'positionR') && FENCE.test(t)) out.push(['fence', 'That is not a position. Say which side wins, or on what terms you combine them.']);
    }
    if (/[.!?]$/.test(t) && sh !== 'clause') out.push(['stop', 'No full stop inside a slot: the frame ends the sentence.']);
    return out;
  }
  K.shapeProblems = shapeProblems;

  /* the Tree B checks on a Position for this type / direction */
  function positionProblems(p, s, v, dir, band) {
    var out = [];
    if (s.type === 'ADVANTAGE' && !/\b(outweigh|greater than|heavier|more (good|beneficial|harm)|less than)\b/i.test(v)) out.push(['noweigh', 'An advantages question needs a weighing word: "outweigh", "are greater than".']);
    if (s.type === 'OPINION' && s.extent && !/\b(largely|mostly|partly|only|in part|entirely|completely|fully|to a (large|great|limited) extent|wrong|right|mistaken|justified)\b/i.test(v)) out.push(['noextent', '"To what extent" needs a degree word: largely, mostly, only partly.']);
    if (s.type === 'PROBLEM' && !/\b(must|should|need to|has to|have to)\b/i.test(v)) out.push(['nomodal', 'A problem question wants a measure: who must do what.']);
    if (s.type === 'PROBLEM' && (s.plural.measures || s.plural.causes) && !/\b(first|then|begin|before|and)\b/i.test(v)) out.push(['noorder', 'Two measures: say which comes first ("must first … and then …").']);
    if (s.type === 'TWOPART' && /\bpositive or (a )?negative\b/i.test(s.instruction) && !/\b(positive|negative|good|bad|harm|benefit|gain|loss|loses|gains)\b/i.test(v)) out.push(['nodirect', 'The second question wants a direct answer: positive, negative, or mixed on a condition.']);
    if (s.absolute.found) {
      s.absolute.words.forEach(function (w) {
        var re = new RegExp('\\b' + esc(w) + '\\b', 'i');
        if (re.test(v) && !/\brather than\b|\binstead of\b|\bnot\b/i.test(v)) out.push(['absolute', 'Your Position repeats the prompt\'s strong word "' + w + '". Limit it, or reject it ("rather than … ' + w + '").']);
      });
    }
    if (/\b(definitely|undeniably|without (a )?doubt|always|never)\b/i.test(v)) out.push(['toostrong', 'A claim stronger than a 280-word essay can show. Use should / tends to / is likely to.']);
    return out;
  }

  /* Medium / Low / Exam: check a typed value by rule (the AI check comes after, on ai steps). */
  K.checkValue = function (p, band, dir, key, value, vals) {
    p = P(p); var s = K.signals(p), D = K.derive(p, band, dir);
    var v = ready(value, key), raw = String(value || '').trim();
    if (!raw) return { status: 'none', note: 'Empty.' };
    var prog = D ? D.vars[key] : '';
    var aiStep = !!(SLOT[key] && !/^short/.test(key));
    if (prog && norm(v).join(' ') === norm(prog).join(' ')) return { status: 'ok', note: 'The same as the program.', ai: false };
    var sp = shapeProblems(key, v, { facts: D && D.run.facts && D.run.facts.length });
    if (sp.length && sp[0] === 'empty') return { status: 'none', note: 'Empty.' };
    if (sp.length) return { status: 'bad', note: sp[0][1], rule: sp[0][0] };
    var run = longestRun(v, p.text); if (run.n >= 8) return { status: 'bad', note: run.n + ' words in a row come from the prompt ("' + run.at + '"). Change the noun or the structure.', rule: 'copied' };
    var never = [];
    K.lookup(p, key, band, dir).forEach(function (e) { (e.never || []).forEach(function (n) { if (never.indexOf(n) < 0) never.push(n); }); });
    for (var i = 0; i < never.length; i++) {
      var n = String(never[i]).replace(/\s*\(.*?\)\s*/g, ' ').replace(/[“”"]/g, '').trim().toLowerCase();
      if (n.length < 4 || /…|\.\.\./.test(n)) continue;
      if ((' ' + norm(v).join(' ') + ' ').indexOf(' ' + norm(n).join(' ') + ' ') >= 0) return { status: 'near', note: 'The rule card for this slot says never "' + never[i] + '" at Band ' + band + '. Choose a word from the ready list.', rule: 'never' };
    }
    if (key === 'position' || key === 'positionR') {
      var pp = positionProblems(p, s, v, dir, band); if (pp.length) return { status: 'near', note: pp[0][1], rule: pp[0][0] };
    }
    if (key === 'positionR') {
      var mine = (vals && vals.position) || (D && D.vars.position) || '';
      var ov = overlap(v, mine); if (mine && ov > 0.5) return { status: 'near', note: 'Most of these words are already in your Position (' + Math.round(ov * 100) + '%). Restate it in new words.', rule: 'fresh' };
    }
    if (key === 'shortA' || key === 'shortB') {
      var fw = wordsIn(v), facet = (vals && vals['facet' + key.slice(-1)]) || (D && D.vars['facet' + key.slice(-1)]) || '';
      if (fw > 8) return { status: 'near', note: 'A short facet is two to seven words: it names the side, it does not explain it.', rule: 'long' };
      if (facet && overlap(v, facet) === 0 && overlap(v, prog) === 0) return { status: 'near', note: 'Use at least one word from your Facet, so the reader can follow it.', rule: 'link' };
    }
    if (/^mech/.test(key)) {
      var f = (vals && vals['facet' + key.slice(-1)]) || (D && D.vars['facet' + key.slice(-1)]) || '';
      if (f && overlap(v, f) === 0 && overlap(v, prog) === 0) return { status: 'near', note: 'Check that the mechanism explains how your Facet works, not a second idea.', rule: 'link', ai: aiStep };
    }
    var close = prog ? overlap(v, prog) : 0;
    return { status: 'ok', note: close >= 0.5 ? 'Close to the program\'s value, and every rule holds.' : 'Every rule for this slot holds. The meaning goes to the check next.', ai: aiStep, rule: '' };
  };

  /* ================================================================= STEPS */
  var TYPE_NAME = { DISCUSS: 'Discuss both views and give your opinion', OPINION: 'Agree or disagree (to what extent)', ADVANTAGE: 'Advantages and disadvantages (which outweighs)', PROBLEM: 'Causes and measures (problem and solution)', TWOPART: 'Two questions, answered one by one' };
  var TYPE_HINT = {
    DISCUSS: 'A discuss prompt gives two views and asks for both, plus your opinion. Look for "Discuss both views".',
    OPINION: 'An opinion prompt has one statement and asks how far you agree. Look for "agree or disagree".',
    ADVANTAGE: 'Look for "advantages" or "outweigh" in the last sentence.',
    PROBLEM: 'A problem prompt asks what causes something and what can be done about it.',
    TWOPART: 'A two-part prompt asks two direct questions, often "Why …?" and "Is it positive or negative?".'
  };
  function partsOf(s) {
    switch (s.type) {
      case 'DISCUSS': return 'Three: the first view, the second view and my own opinion';
      case 'OPINION': return 'Two: my answer to the statement, and how far I agree';
      case 'ADVANTAGE': return 'Three: the advantages, the disadvantages and which outweighs';
      case 'PROBLEM': return 'Two, both plural: at least two causes and at least two measures';
      case 'TWOPART': return s.plural.causes ? 'Two questions: the reasons (plural) and a direct answer to question 2' : 'Two questions, each answered directly in its own paragraph';
    }
    return '';
  }
  var PARTS_WRONG = {
    DISCUSS: ['Two: the first view and the second view', 'The instruction also asks for your own opinion.'],
    OPINION: ['One: whether I agree, with no degree', 'The instruction asks "to what extent": how far you agree is a part of its own.'],
    ADVANTAGE: ['Two: the advantages and the disadvantages', 'A list of each is not enough: the question asks which is heavier.'],
    PROBLEM: ['Two: one cause and one measure', 'Look again: "causes" and "measures" are plural, so you owe two of each.'],
    TWOPART: ['One: my opinion on the whole topic', 'There are two question marks: answer each question.']
  };
  var NUANCE_KIND = {
    C1: ['A second cause that makes the problem worse', 'This slot holds a second cause because the prompt says "causes".'],
    C2: ['A limit of the measure, then a second measure', 'The prompt says "measures": the limit of the first measure leads to the second.'],
    C3: ['The strong word in this side is too strong: the case it forgets', 'Look for an absolute word (or a total measure such as a ban) in this side.'],
    C4: ['A condition: it works only when something else is true', 'Ask: does this side only work when something else is in place?'],
    C5: ['How far the disadvantage can be managed', 'For a disadvantage: ask what rules or controls could reduce it.'],
    C6: ['A cost or an offset: who pays, or what partly makes up for it', 'Ask: who pays for this side, or what partly makes up for its loss?']
  };
  var EX_KIND = {
    fact: ['A checked fact: a named place, in the past simple', 'Only with a source you have checked.'],
    kind: ['A kind of case: a plural noun or "the" + a noun with a defining phrase', 'A type of place, policy or practice a reader can picture.'],
    hypo: ['A hypothetical: "a … that / who / where …"', 'One imagined case, said as one: "a city that …", "a nurse who …".'],
    stat: ['A figure from research', 'Never: a number with no source reads as an invented statistic.']
  };
  K.exampleStatus = function (v, facts) {
    v = String(v || '').trim();
    if (facts && facts.length && /^(the )?[A-Z]/.test(v)) return 'fact';
    if (/^(a|an)\b[^,]*?\b(that|who|where|whose|which)\b/i.test(v) || /^(a|an) [a-z]+ (with|in|on)\b/i.test(v)) return 'hypo';
    return 'kind';
  };
  function placeOf(id, n) { var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h % n; }
  function uniq(ok, cands) {
    var seen = {}, out = [], nk = norm(ok).join(' '); seen[nk] = 1;
    cands.forEach(function (c) { if (!c || !c[0]) return; var k = norm(c[0]).join(' '); if (!k || seen[k]) return; seen[k] = 1; out.push(c); });
    return out;
  }
  function otherBands(p, dir, key, band) {
    var out = [];
    [6, 7, 8].forEach(function (b) {
      if (b === band) return; var r = K.run(p, b, dir); if (!r) return;
      var v = (r.vars[key] != null ? r.vars[key] : r.derived[key]);
      if (v) out.push([v, b > band ? 'That is the Band ' + b + ' wording. At Band ' + band + ', choose words you control: ' + (band === 6 ? 'everyday nouns and one idea.' : 'precise, but not the Band 8 structures.') : 'That is the Band ' + b + ' wording: plainer than a Band ' + band + ' target needs.', 'band']);
    });
    return out;
  }
  function bankNear(p, key, band) {
    var tier = band === 6 ? 'B1' : band === 7 ? 'B2' : 'C1', vt = (p.vars || {})[tier] || {}, k = key.replace(/^short/, 'facet');
    if (DERIVED[key] || key === 'position') return []; /* a duel near-miss Position can be a valid other direction */
    return ((vt[k] || {}).d || []).map(function (d) { return [ready(d, key), 'Check the meaning against the prompt and your plan: this one does not do the slot\'s job here.', 'meaning']; });
  }
  function shapeBreakers(key, ok, s, p) {
    var sh = K.shapeOf(key), out = [];
    if (sh === 'ing') {
      out.push(['by ' + ok, 'The frame already says "by" / "through". Start with the -ing verb itself.', 'shape']);
      var m = /^([a-z]+)ing\b(.*)$/i.exec(ok);
      if (m) out.push(['the ' + m[1] + 'ing of' + m[2].replace(/^ (the|a|an) /, ' the '), 'A mechanism is an -ing phrase that does something, not a noun ("the cutting of …").', 'shape']);
    }
    if (sh === 'clause') {
      if (/^nuance/.test(key)) out.push([(key === 'nuanceA' ? 'however, ' : 'even so, ') + ok, 'The frame already says "' + (key === 'nuanceA' ? 'However' : 'Even so') + '". One linker is enough.', 'shape']);
      if (key === 'rationale') out.push(['because ' + ok, 'The frame already says "because". Two would break the sentence.', 'shape']);
      if (key === 'position') {
        var fence = { DISCUSS: 'both views have good points, so the answer depends on the situation', OPINION: 'I agree with this statement to some extent', ADVANTAGE: 'there are both advantages and disadvantages to this development', PROBLEM: 'the government should do more to solve this problem', TWOPART: 'it has both positive and negative sides for the country' };
        out.push([fence[s.type] || 'both views have their merits', 'That is not a position: it does not say which side wins, or on what terms.', 'never']);
        out.push(['I believe that ' + ok, 'The frame already says "argues that". "I believe that" inside the slot doubles it.', 'shape']);
      }
      if (key === 'positionR') out.push([ok + ', which is definitely the only solution', 'Too strong: "definitely" and "the only solution" claim more than the essay shows.', 'never']);
      if (key === 'rationale') out.push(['both sides have strong arguments that people should consider', 'That is a summary of the essay, not a principle. Say the one rule that makes your Position right.', 'never']);
    }
    if (sh === 'np') {
      if (/^ex/.test(key)) {
        out.push(['many cities around the world', 'Too general: a reader cannot picture it. Name one kind of place, policy or case.', 'never']);
        out.push([ok + ', where research shows problems fell by half', 'No "research shows" and no invented figures.', 'never']);
      } else if (key === 'core') {
        var src = (s.claims[0] || s.background.split(/(?:[.?!])\s+/)[0] || '').replace(/^(some|many|others)( people)? (argue|think|believe|say|claim)( that)? /i, '').replace(/[.?!]\s*$/, '');
        if (src) out.push([src.charAt(0).toLowerCase() + src.slice(1), 'That is the prompt\'s own sentence: a clause, and copied. Turn its verb into a noun (read the prompt, step 8).', 'shape']);
      } else if (/^short/.test(key)) {
        out.push([ok + ' and why this matters so much to many people today', 'A short facet names the side in a few words; it does not explain it.', 'shape']);
        out.push([key === 'shortA' ? 'the first view' : 'the second view', 'That is a label, not the side itself. Name what the side is about.', 'meaning']);
      } else {
        out.push(['it is ' + ok, 'This slot is a noun phrase, not a sentence: no "it is".', 'shape']);
      }
    }
    return out;
  }
  function absText(s) { return s.absolute.found ? s.absolute.words.map(function (w) { return '"' + w + '"'; }).join(', ') : 'none'; }

  K.steps = function (p, band, dir) {
    p = P(p); var D = K.derive(p, band, dir); if (!D) return null;
    var s = D.signals, v = D.vars, r = D.run, d = data(p), steps = [];
    dir = D.direction;
    function add(st) { st.place = placeOf(st.id + band + dir, 4); steps.push(st); }
    function cardFor(key) { var L = K.lookup(p, key, band, dir); return L[0] || null; }
    /* T1 type */
    var types = ['DISCUSS', 'OPINION', 'ADVANTAGE', 'PROBLEM', 'TWOPART'];
    add({ id: 't-type', kind: 'think', fn: 'DECODE', label: 'Question type', look: 'instruction', ask: 'Read only the last sentence. What does it ask you to do?',
      signal: 'signals.instruction = "' + s.instruction + '"', rule: 'IF "Discuss both" THEN DISCUSS · ELSE IF "agree or disagree" THEN OPINION · ELSE IF "outweigh" THEN ADVANTAGE · ELSE IF causes + positive/negative THEN TWO-PART · ELSE IF causes + measures THEN PROBLEM · first YES wins',
      ok: TYPE_NAME[s.type], wrong: types.filter(function (t) { return t !== s.type; }).slice(0, 4).map(function (t) { return [TYPE_NAME[t], TYPE_HINT[t]]; }).slice(0, 3), tag: 'kn-question-type' });
    /* T2 parts */
    add({ id: 't-parts', kind: 'think', fn: 'DECODE', label: 'Parts and plurals', look: 'instruction', ask: 'How many things must your essay answer? Is any instruction word plural?',
      signal: 'signals.plural = causes ' + (s.plural.causes ? 'yes' : 'no') + ' · measures ' + (s.plural.measures ? 'yes' : 'no') + ' · question marks ' + s.questions,
      rule: 'IF "causes" / "reasons" THEN two causes · IF "measures" / "solutions" THEN two measures · IF two question marks THEN one body paragraph per question',
      ok: partsOf(s), wrong: uniq(partsOf(s), [PARTS_WRONG[s.type]].concat(types.filter(function (t) { return t !== s.type; }).map(function (t) { return [partsOf({ type: t, plural: { causes: false } }), 'That is the list for a different question type. Name the type first.']; }))).slice(0, 3), tag: 'tr-partial' });
    /* T3 strong word */
    var th = d.think || {};
    if (th.strong) add({ id: 't-strong', kind: 'think', fn: 'DECODE', label: 'The word that is too strong', look: 'absolute', ask: 'Which word in a view claims too much? Which side says it?',
      signal: 'signals.absolute.found = ' + (s.absolute.found ? 'true' : 'false'), rule: 'IF a claim holds all / every / entirely / completely / only / best / wherever … THEN that side\'s Nuance attacks it, and your Position limits it',
      ok: th.strong.ok, wrong: th.strong.wrong.slice(0, 3), tag: 'tr-generalised' });
    /* T4 actor */
    if (th.actor) add({ id: 't-actor', kind: 'think', fn: 'DECODE', label: 'Who acts', look: 'actor', ask: 'Who does the prompt say should act? If nobody is named, who can?',
      signal: 'signals.actors.doer = ' + (s.actors.doer.length ? s.actors.doer.join(', ') : 'none named'), rule: 'IF an institution is the subject of "should" THEN it is the subject of your Position · ELSE the default for the domain (Tree D)',
      ok: th.actor.ok, wrong: th.actor.wrong.slice(0, 3), tag: 'tr-partial' });
    /* T5 direction: a choice, not a test */
    var dirs = K.directions(p), nd = (CC().notDirection || {})[s.type] || [];
    add({ id: 't-dir', kind: 'choice', fn: 'CHOOSE_DIRECTION', label: 'Your direction', look: 'instruction', ask: 'Which way does your answer go? (The program follows your choice.)',
      signal: 'type = ' + s.type + ' · Tree S lists ' + dirs.length + ' directions', rule: 'Tree S: every direction is allowed; each one changes the body order, the Nuances and the Position words. "It depends" is not a direction.',
      ok: (dirs.filter(function (x) { return x.id === dir; })[0] || {}).name, choices: dirs.map(function (x) { return { id: x.id, name: x.name, note: x.note, ready: !!x.ready[band] }; }), wrong: nd.slice(0, 1), tag: 'tr-no-position' });
    /* WRITE steps in loop order, with THINK steps where a tree decides */
    K.SLOTS.forEach(function (sl) {
      var key = sl.key, ok = v[key];
      if (key === 'nuanceA' || key === 'nuanceB') {
        var AB = key.slice(-1), code = r.nuance[AB] || 'C6', k0 = NUANCE_KIND[code], pool = [];
        Object.keys(NUANCE_KIND).forEach(function (c) { if (c === code) return; if ((c === 'C1' || c === 'C2') && s.type !== 'PROBLEM') return; if (c === 'C5' && s.type !== 'ADVANTAGE') return; pool.push([NUANCE_KIND[c][0], NUANCE_KIND[c][1]]); });
        pool.push(['Another reason for the same side', 'That adds support; it does not limit anything. A Nuance admits what this side cannot do.']);
        add({ id: 't-nu' + AB, kind: 'think', fn: 'Tree C', label: 'Nuance ' + AB + ': what kind', look: key === 'nuanceA' ? 'sideA' : 'sideB', ask: 'What kind of limit will Nuance ' + AB + ' be?',
          signal: 'type = ' + s.type + ' · absolute = ' + absText(s) + ' · plural causes = ' + (s.plural.causes ? 'yes' : 'no'), rule: 'Tree C: C1 second cause (Problem A) · C2 limit + second measure (Problem B) · C3 attack the strong word · C4 a condition · C5 how far it is managed (Advantage B) · C6 a cost or an offset · first YES wins',
          ok: k0[0], wrong: pool.slice(0, 3), tag: 'tr-no-nuance' });
      }
      if (key === 'exA' || key === 'exB') {
        var st = K.exampleStatus(ok, r.facts), pool2 = [];
        Object.keys(EX_KIND).forEach(function (c) { if (c !== st) pool2.push([EX_KIND[c][0], c === 'stat' ? EX_KIND[c][1] : 'Look at how the example starts: ' + (c === 'hypo' ? '"a … that / who …" is a hypothetical.' : c === 'fact' ? 'a checked fact names a place and has a source.' : 'a plural noun or "the" + noun is a kind of case.')]); });
        add({ id: 't-ex' + key.slice(-1), kind: 'think', fn: 'S10', label: 'Example ' + key.slice(-1) + ': what status', look: 'mech' + key.slice(-1), ask: 'What kind of example will this be?',
          signal: 'example.status (S10)', rule: 'IF you checked it, with a source THEN a named place in the past simple · ELSE IF a type of case THEN plural or "the" + noun, present simple · ELSE "a … that / who …" (hypothetical) · NEVER a figure from "research"',
          ok: EX_KIND[st][0], wrong: pool2.slice(0, 3), tag: 'tr-no-example' });
      }
      var card = cardFor(key), wrong = [];
      wrong = wrong.concat(shapeBreakers(key, ok, s, p));
      wrong = wrong.concat(bankNear(p, key, band).slice(0, 1));
      wrong = wrong.concat(otherBands(p, dir, key, band));
      var twin = { facetA: 'facetB', facetB: 'facetA', mechA: 'mechB', mechB: 'mechA', exA: 'exB', exB: 'exA', nuanceA: 'nuanceB', nuanceB: 'nuanceA', shortA: 'shortB', shortB: 'shortA' }[key];
      if (twin && v[twin]) wrong.push([v[twin], 'That belongs to the other side of the essay. Check which paragraph this slot is in.', 'meaning']);
      if (key === 'positionR') wrong.push([v.position, 'That is your Position word for word. Paragraph 4 restates it in new words.', 'never']);
      if (key === 'core') wrong.push([v.facetA, 'That is only one side. The Core Topic covers the whole issue, both sides inside it.', 'meaning']);
      if (key === 'facetA' || key === 'facetB') wrong.push([v.core, 'That is the Core Topic: the whole issue. A Facet is one side of it.', 'meaning']);
      if (d && d.runs) Object.keys(d.runs).forEach(function (od) { if (od === dir || !d.runs[od][band]) return; var x = d.runs[od][band].vars[key] || d.runs[od][band].derived[key]; if (x) wrong.push([x, 'That is the wording for another direction. Your direction decides this slot.', 'dir']); });
      if (key === 'position' && s.absolute.found) wrong.push([ok.replace(/^(.*?)\b(should|must)\b/, '$1$2 completely'), 'That repeats the prompt\'s claim at full strength. Your Position must limit the strong word.', 'never']);
      if (card) (card.never || []).forEach(function (n) {
        n = String(n); if (/[(…]|\.\.\./.test(n) || n.split(/\s+/).length < 3) return;
        wrong.push([n.replace(/^["“]|["”]$/g, ''), 'The rule card for this slot says never "' + n + '" at Band ' + band + '.', 'never']);
      });
      var u = uniq(ok, wrong);
      /* one wrong per reason first, so a step teaches three different errors */
      var byWhy = {}, pick = [];
      u.forEach(function (w) { if (!byWhy[w[2]]) { byWhy[w[2]] = 1; pick.push(w); } });
      u.forEach(function (w) { if (pick.indexOf(w) < 0) pick.push(w); });
      add({ id: key, kind: 'write', fn: 'LOOKUP + WRITE', key: key, label: sl.name, look: sl.look, ask: sl.ask, shape: sl.shape,
        signal: sl.shape === 'np' ? 'shape = noun phrase' : sl.shape === 'ing' ? 'shape = -ing phrase, no "by"' : 'shape = full clause, no linker',
        rule: card ? 'IF ' + card.signal + ' THEN ' + card.pattern : 'Band ' + band + ': ' + K.BAND_INFO[band].note,
        words: card ? card.words : [], grammar: card ? card.grammar : '', never: card ? card.never : [],
        ok: ok, wrong: pick.slice(0, 3).map(function (w) { return [w[0], w[1], w[2]]; }), ai: !/^short/.test(key), tag: TAGS[key] || 'tr-partial' });
    });
    return steps;
  };
  var TAGS = { position: 'tr-no-position', core: 'lr-nominal', facetA: 'tr-partial', facetB: 'tr-partial', nuanceA: 'tr-no-nuance', nuanceB: 'tr-no-nuance', mechA: 'tr-generalised', mechB: 'tr-generalised', exA: 'tr-no-example', exB: 'tr-no-example', rationale: 'tr-no-position', shortA: 'lr-paraphrase', shortB: 'lr-paraphrase', positionR: 'lr-repetition' };
  K.TAGS = TAGS;

  /* Score a finished run: share of first-try right answers (THINK + WRITE, not the choice). */
  K.score = function (answers) {
    var n = 0, ok = 0; for (var k in answers) if (answers.hasOwnProperty(k)) { if (answers[k].choice) continue; n++; if (answers[k].first) ok++; }
    return n ? ok / n : 0;
  };

  global.Calc = K;
})(typeof window !== 'undefined' ? window : this);
