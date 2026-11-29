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
  function stem(w) { return w.replace(/ies$/, 'y').replace(/(ing|ed|es|s)$/, '').replace(/e$/, '').slice(0, 5); }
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
      var after = text.slice(re2.lastIndex), before = text.slice(Math.max(0, m2.index - 4), m2.index);
      if (/\bin $/i.test(before)) continue;                                  /* "in schools": a place, not an actor */
      if (/^\s*should (have|be) (the )?(right|free|allowed)\b/i.test(after)) continue; /* a right, not an action */
      if (DOER_AFTER.test(after) && doer.indexOf(a) < 0) doer.push(a);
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
  /* Value as typed → compile-ready: no final stop; the first letter is lowered only when the first word is
     an ordinary word (it appears in lower case in the prompt or the program's value, or is a common
     starter), so "London's congestion charge" and "Singapore" keep their capitals (review WS2 #12). */
  var COMMON_START = /^(the|a|an|this|that|these|those|it|its|their|there|some|many|most|much|more|less|few|fewer|each|every|all|no|one|two|people|students|governments?|cities|city|young|children|families|parents|schools?|universities|workers|drivers|a|free|cheap|low|high|heavy|strict|clear|good|bad|better|public|private|local|national|cutting|making|keeping|giving|taking|helping|letting|reducing|protecting|raising|removing|we|our|they|i|if|when|while|although|unless|as|only)$/i;
  function ready(v, key, ctx) {
    v = String(v || '').trim().replace(/\s+/g, ' ').replace(/[.!]+$/, '');
    var m = /^([A-Z][a-z'’-]*)\b/.exec(v);
    if (m && m[1] !== 'I') {
      var w = m[1].toLowerCase(), hay = ' ' + (ctx || '').toLowerCase() + ' ';
      var lowerSeen = ctx && new RegExp('(^|[^.?!] )' + esc(w) + '\\b').test(ctx);
      if (COMMON_START.test(w) || lowerSeen || /(ing|ed|ly)$/.test(w)) v = v.charAt(0).toLowerCase() + v.slice(1);
    }
    return v;
  }
  K.readyValue = function (v, key, p) { return ready(v, key, p ? (P(p) || {}).text : ''); };
  /* the slot each extra sentence follows, read off the frame ({a1} after {mechA} …) */
  function anchorSlots(frames) {
    var out = {};
    ['intro', 'bodyA', 'bodyB', 'conclusion'].forEach(function (k) {
      var f = frames[k] || '', re = /\{([A-Za-z0-9]+)\}/g, m, last = '';
      while ((m = re.exec(f))) { if (/^[ab]\d$/.test(m[1])) out[m[1]] = last; else last = m[1]; }
    });
    return out;
  }
  K.compile = function (p, band, dir, vals) {
    p = P(p); var r = K.run(p, band, dir); if (!r) return null;
    var prog = ext(ext({}, r.vars), r.derived), v = ext({}, prog), own = {};
    if (vals) for (var k in vals) if (vals.hasOwnProperty(k) && String(vals[k] || '').trim()) {
      v[k] = ready(vals[k], k, p.text + ' ' + (prog[k] || ''));
      if (norm(v[k]).join(' ') !== norm(prog[k]).join(' ')) own[k] = 1;
    }
    /* an extra sentence belongs to the program's value before it: it goes only while that slot still holds it (WS2 #13) */
    var ex = {}, after = anchorSlots(r.frames);
    (r.extras || []).forEach(function (x) { if (own[after[x.anchor]]) return; ex[x.anchor] = (ex[x.anchor] ? ex[x.anchor] + ' ' : '') + x.text; });
    var paras = ['intro', 'bodyA', 'bodyB', 'conclusion'].map(function (k) {
      var f = r.frames[k] || '';
      f = f.replace(/\{(a|b)(\d)\}/g, function (m) { var key = m.slice(1, -1); return ex[key] ? ' ' + ex[key] : ''; });
      f = f.replace(/\{([A-Za-z]+)\}/g, function (m, key) { return v[key] != null ? v[key] : m; });
      return tidy(f);
    });
    var text = paras.join('\n\n');
    return { paras: paras, text: text, words: wordsIn(text), values: v };
  };
  /* the frame words just before a slot, in the same sentence ("It works by", "However,", "The case rests on a simple principle:") */
  function frameLead(r, key) {
    if (!r) return '';
    var ks = ['intro', 'bodyA', 'bodyB', 'conclusion'];
    for (var i = 0; i < ks.length; i++) {
      var f = r.frames[ks[i]] || '', at = f.indexOf('{' + key + '}');
      if (at < 0) continue;
      var pre = f.slice(0, at).replace(/\{[ab]\d\}/g, ''), cut = Math.max(pre.lastIndexOf('. '), pre.lastIndexOf('.}'));
      return pre.slice(cut + 1).replace(/^[}\s]+/, '').replace(/\{[A-Za-z]+\}/g, '…').trim();
    }
    return '';
  }
  function frameAfter(r, key) {
    if (!r) return '';
    var ks = ['intro', 'bodyA', 'bodyB', 'conclusion'];
    for (var i = 0; i < ks.length; i++) { var f = r.frames[ks[i]] || '', at = f.indexOf('{' + key + '}'); if (at >= 0) return f.slice(at + key.length + 2).split(/[.]/)[0]; }
    return '';
  }
  K.frameLead = function (p, band, dir, key) { return frameLead(K.run(p, band, dir), key); };
  function lastWords(t, n) { var w = String(t).replace(/[{}…]/g, ' ').trim().split(/\s+/); return w.slice(Math.max(0, w.length - n)).join(' '); }

  /* ================================================================ LOOKUP */
  /* The rule card shown on a WRITE step: one card, chosen by the slot and the run's own tree answers
     (review WS2 #1). Core, facets and short facets use the Tree P / 5.1–5.2 cards below. */
  var BUILT = {
    core: {
      6: { signal: 'Tree P, rung 1 (Band 6)', pattern: 'synonym swap: a head noun + of / on / over / between + the prompt\'s thing', words: ['control over', 'rules on', 'the spread of', 'the move of', 'the gap between', 'government money for'], grammar: 'a noun phrase; the noun with its partner preposition', never: ['banning private cars', 'whether governments should', 'to reduce pollution'] },
      7: { signal: 'Tree P, rung 2 (Band 7)', pattern: 'word-class change: the verb becomes a noun (ban → control over the use of; grow → the growth of)', words: ['the use of', 'the growth of', 'the movement of', 'the provision of', 'public funding for', 'the replacement of'], grammar: 'a noun phrase; verb → noun (Module 08)', never: ['banning private cars', 'whether governments should', 'the development of'] },
      8: { signal: 'Tree P, rung 3 (Band 8)', pattern: 'a new head noun: the regulation of / the expansion of / the mismatch between / X funded by taxation', words: ['the regulation of', 'restrictions on', 'the expansion of', 'the migration of', 'the mismatch between', 'the allocation of'], grammar: 'a noun phrase with a precise head noun', never: ['the ongoing discourse surrounding', 'the phenomenon of', 'whether governments should'] }
    },
    facet: {
      6: { signal: 'Tree A: the slot\'s job (Type Switch Card)', pattern: 'the need to + verb · the freedom of each person to + verb · the loss of + noun · the gap between A and B', words: ['the need to', 'the freedom of each person to', 'the way X helps to', 'the loss of', 'the gap between'], grammar: 'a noun phrase: no main verb', never: ['it is', 'reduce pollution', 'the first view'] },
      7: { signal: 'Tree A: the slot\'s job (Type Switch Card)', pattern: 'the urgent need to + verb · the freedom of individual people to + verb · the prevention of … · the difference between A and B', words: ['the urgent need to', 'the use of X to', 'the prevention of', 'the closer matching of', 'the concentration of'], grammar: 'a noun phrase; one nominalised head', never: ['it is', 'reduce pollution', 'the first view'] },
      8: { signal: 'Tree A: the slot\'s job (Type Switch Card)', pattern: 'the case for + noun · the right of citizens to + verb · the erosion of … · the divergence between A and B', words: ['the case for', 'the right of citizens to', 'the deterrent effect of', 'the erosion of', 'the closer alignment of'], grammar: 'a noun phrase with a precise head noun', never: ['it is', 'a fundamental dimension of', 'the first view'] }
    },
    short: {
      6: { signal: 'short facet (5.2)', pattern: '2–7 words: the facet\'s main idea as a bare noun phrase', words: ['cleaner city air', 'personal freedom', 'the loss of privacy'], grammar: 'a noun phrase', never: ['the first view', 'view A'] }
    }
  };
  function bankCard(num, band, test) {
    var bank = CC().bank || [];
    for (var i = 0; i < bank.length; i++) { var e = bank[i]; if (e.card === num && e.band === band && (!test || test(e))) return e; }
    return null;
  }
  K.card = function (p, key, band, dir) {
    p = P(p); var r = K.run(p, band, dir), s = K.signals(p); if (!r || !s) return null;
    dir = dir || K.defaultDirection(p, band);
    if (key === 'core') return BUILT.core[band];
    if (key === 'facetA' || key === 'facetB') return BUILT.facet[band];
    if (key === 'shortA' || key === 'shortB') return BUILT.short[6];
    if (key === 'position' || key === 'positionR') {
      var num = { DISCUSS: dir === 'D3' ? 1 : 2, OPINION: 3, ADVANTAGE: 4, PROBLEM: 5, TWOPART: 6 }[s.type];
      return bankCard(num, band, function (e) { return num === 1 || num === 2 || num === 5 || String(e.direction).indexOf(dir) === 0; });
    }
    if (key === 'nuanceA' || key === 'nuanceB') {
      var code = r.nuance[key.slice(-1)], strongW = s.absolute.words.some(function (w) { return /^(entirely|completely|fully|outright)$/.test(w); });
      if (code === 'C1') return bankCard(10, band, function (e) { return e.variable === 'nuanceA'; });
      if (code === 'C2') return bankCard(10, band, function (e) { return /nuanceB/.test(e.variable); });
      if (code === 'C3') return bankCard(strongW ? 7 : 8, band);
      if (code === 'C4') return strongW ? bankCard(7, band) : null;
      if (code === 'C5') return bankCard(15, band, function (e) { return /ADVANTAGE/.test(e.signal); });
      if (code === 'C6') return s.tension === 'individual-collective' ? bankCard(14, band) : bankCard(15, band, function (e) { return /offset/.test(e.signal); });
      return null;
    }
    if (key === 'mechA' || key === 'mechB') return bankCard(/\b(cut|cutt|reduc|lower|fewer|less|remov|stop|limit)/i.test(r.vars[key]) ? 11 : 12, band);
    if (key === 'exA' || key === 'exB') return bankCard(13, band);
    if (key === 'rationale') return bankCard(16, band);
    return null;
  };
  K.lookup = function (p, key, band, dir) { var c = K.card(p, key, band, dir); return c ? [c] : []; };

  /* ================================================================= CHECK */
  var ING_NOUN = /^(walking|charging|waiting|breathing|living|working|growing|rising|falling|existing|missing|leading|closing|ageing|aging|remaining|increasing|cooking|swimming|sleeping|boarding|polluting|building|housing|training|funding|advertising|testing|spending|tutoring|flooding|bullying|learning|teaching|schooling|parking|shopping|clothing|wellbeing|planning|policing|marketing|recycling|banking|nothing|something|everything|morning|evening|meeting|setting|offering|feeling|understanding|thinking|reading|writing|wedding|ceiling|surroundings|earnings|savings|ending|beginning|warning|opening|gathering|recording|smoking|drinking|driving|eating|cycling)\b/i;
  var VERB_LIST = 'go|get|make|take|give|need|want|leave|move|live|work|help|pay|keep|find|choose|stay|lose|gain|cost|mean|become|come|see|know|use|buy|eat|drive|seem|tend|let|feel|hurt|lead|fall|rise|grow|stop|start|bring|spend|save|run|put|cut|reduce|protect|create|cause|allow|force|stand|matter|depend|remain|offer|carry|reach|serve|harm|benefit|fail|change|limit|increase|improve|replace|remove|ban|fund|tax|outweigh|turn|push|pull|show|fill|deter|cancel|send|drop|support|build|close|open|travel|happen|exist|slow|end|kill|pollute|charge|suffer|rely|waste|concentrate|attract|spread|enter|return|affect|block|clog|damage|choke|earn|struggle|vote|choose|prefer|ignore|punish|reward|cover|provide|receive|miss|lack|face|risk|teach|learn|study|watch|follow|move|shift|apply|decide|refuse|accept|expect|plan|hope|try|seek|join|share|win|beat|pass|belong|cope|manage|afford|survive|suffer|solve|relocate|retire|ought|thrive|flourish|vanish|disappear|weaken|strengthen|encourage|discourage|prevent|persuade|reach|wait|agree|disagree|believe|think|argue|weigh';
  var VERB_FORM = new RegExp('\\b(is|are|was|were|be|been|being|am|has|have|had|do|does|did|can|could|may|might|must|should|will|would|shall|(' + VERB_LIST + ')(s|es|ed|d)?|went|made|took|gave|kept|lost|came|saw|knew|led|fell|rose|grew|brought|spent|ran|left|felt|found|chose|stood|sent|built|thought|bought|paid|[a-z]{3,}ed)\\b', 'i');
 var THIRD_PERSON = /\b(that|which|who|it|this|he|she|one|everyone|nobody|everybody|each|whoever) [a-z]{3,}s\b/i;
 /* a finite verb that is not a noun after a determiner or a preposition ("a ban on cars" has none) */
  function hasFinite(t) {
    var re = new RegExp(VERB_FORM.source, 'gi'), m;
    while ((m = re.exec(t))) {
      var before = t.slice(0, m.index).trim().split(/\s+/).pop().toLowerCase();
      if (/^(a|an|the|of|on|in|for|no|any|this|that|such|its|their|his|her|our|to|by|with|at|from|free|political|own|every|each)$/.test(before) && !/^(is|are|was|were|can|could|may|might|must|should|will|would|has|have|had|does|do|did)$/i.test(m[0])) continue;
      return true;
    }
    return THIRD_PERSON.test(t) || /\b[a-z]+ly [a-z]{3,}s\b|\b[a-z]{3,}(ates|ises|izes|ifies)\b/i.test(t);
  }
  var VERB_BASE_START = new RegExp('^(' + VERB_LIST + ')\\b', 'i');
  /* openers the frame already supplies, per slot (review WS2 #7): a concessive "although …" is a fine Position */
  var BAD_OPEN = {
    position: /^(however|but|yet|so(?! (many|much|few|little|far|long))|and|also|because|since|that(?! is\b)|i (strongly |really )?(believe|think|feel)|in my (view|opinion)|from my point of view|personally|in conclusion|to sum up|overall|this essay argues|i (largely |partly |mostly |strongly |completely |totally )?(agree|disagree))\b/i,
    positionR: /^(however|but|yet|and|also|because|since|that(?! is\b)|to sum up|overall|therefore|thus|in summary|to conclude|in conclusion|on balance|it follows that)\b/i,
    nuanceA: /^(however|but|yet|although|though|even so|even though|even if|still,|nevertheless|nonetheless|admittedly|granted|on the other hand|in contrast|by contrast|on the contrary|that said|i believe|i think)\b/i,
    nuanceB: /^(however|but|yet|although|though|even so|even though|even if|still,|nevertheless|nonetheless|admittedly|granted|on the other hand|in contrast|by contrast|on the contrary|that said|i believe|i think)\b/i,
    rationale: /^(because|since|as(?= [a-z]+ (is|are|was|were|has|have|can|must|should))|so(?! (many|much|few|little))|however|but|and|i believe|i think)\b/i
  };
  var STANDALONE_NUM = /(^|[\s(])\d[\d,.]*(?=[\s%),.]|$)|%|\bper ?cent\b|\b(ten|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred) (per ?cent|percent)\b/i;
  var RESEARCH = /\b(research|studies|surveys?|statistics|experts?|scientists|data) (shows?|has shown|have shown|has proven|have proven|has proved|have proved|found|finds|prove[sd]?|suggests?|says?|agree[sd]?|believe[sd]?|claims?)\b|\b(a|one|recent) (study|survey|report) (found|shows?|showed|suggests?)\b|\baccording to (research|studies|experts|a study|statistics|scientists)\b/i;
  var OVERGEN = /^(in )?(many|most|all|every|some|several|a lot of|lots of|most of the|big|large|major)( [a-z]+)? (cities|countries|people|places|schools|nations|towns|governments)\b|^(people|cities|countries|my hometown)$|\baround the world\b|\bin the world\b|\beverywhere\b/i;
  var FENCE = /\b(difficult|complex|controversial|hard) (question|issue|topic)\b|\beach side has\b|\bboth (of these )?(views|sides) are (reasonable|valid|important|right)\b|\bpositive and negative\b|\bgood and bad\b|^(this|it) is (right|wrong|my opinion|good|bad|the most reasonable view|the best (view|answer))$|\bto some extent$|\bpartly agree with both\b|\bboth (views|sides)( of [a-z ]+)? (have|has|are)\b|\bit depends\b|\bthere are (both )?(advantages|good|positive)\b|\bhas both positive and negative\b|\bboth have (their )?(merits|good)/i;
  function shapeProblems(key, v, opts) {
    opts = opts || {};
    var out = [], t = String(v || '').trim(), sh = K.shapeOf(key), r = opts.run, lead = frameLead(r, key), after = frameAfter(r, key);
    if (!t) return ['empty'];
    if (/\?/.test(t)) out.push(['question', 'No question marks in an essay slot: say it as a statement.']);
    if (/\beveryone knows\b|\bit is (well )?known that\b/i.test(t)) out.push(['cliche', 'A phrase anyone could write about anything: say what you mean about this prompt.']);
    if (/\b(half|a third|a quarter|most|nine|eight|seven|six|five|four|three|two|one) (of all|out of (ten|\d+))\b/i.test(t) && !opts.factOk) out.push(['number', 'No figures: a share with no source reads as an invented statistic.']);
    if (STANDALONE_NUM.test(t) && !opts.factOk) out.push(['number', 'No figures: a number with no source reads as an invented statistic.']);
    if (RESEARCH.test(t)) out.push(['research', 'No "research shows" or "experts say": name something a reader can picture instead.']);
    if (sh === 'np' && /^(first|second|firstly|secondly|also|and|but|however),?\s/i.test(t)) out.push(['linker', 'This slot is a noun phrase: no linker at its start.']);
    if (sh === 'np') {
      if (/^[a-z]+ing\b/i.test(t) && !ING_NOUN.test(t)) out.push(['gerund', 'This slot is a noun phrase: start with a noun ("the …", "a ban on …"), not an -ing verb.']);
      else if (VERB_BASE_START.test(t) && !/^(cost|benefit|change|increase|support|limit|ban|tax|use|work|help|pay|cut|fall|rise|growth|drive|travel|run)s? (of|on|in|for|to)\b/i.test(t)) out.push(['verb', 'This slot is a noun phrase: start with a noun, not a verb ("' + t.split(/\s+/)[0] + '").']);
      if (/^(whether|that|how|why|if|because|to|by|when|from|of|on|in|at|with|about|for)\b/i.test(t)) out.push(['clauseword', 'This slot is a noun phrase: it cannot start with "' + t.split(/\s+/)[0].toLowerCase() + '".']);
      var head = t.split(/\b(that|which|who|whose|where|when|in which|while|once|after|before|as|what|how|whether)\b/i)[0];
      var auxM = /(^|\s)(\S+) (is|are|was|were|should|must|can|will|would|has|have)\b/i.exec(head);
      if (auxM && !/^(the|a|an|political|free|good|own|public|popular|strong)$/i.test(auxM[2])) out.push(['clause', 'This slot is a noun phrase, not a sentence: take out the main verb ("' + (head.match(/\b(is|are|was|were|should|must|can|will|would|has|have)\b/i) || [''])[0] + '").']);
      else if (/^[A-Z][a-z]+( [A-Z][a-z]+)? [a-z]+ed\b/.test(t) || new RegExp('^([a-z-]+ ){0,2}(people|cars|drivers|pollution|cities|students|workers|families|governments|[A-Z][a-z]+) (' + VERB_LIST + '|fell|rose|grew)(s|es|ed|d)?\\b').test(t)) out.push(['clause', 'This slot is a noun phrase, not a sentence: name the case ("the … in Paris"), do not tell its story.']);
      if (/^ex/.test(key) && OVERGEN.test(t)) out.push(['overgen', 'Too general: a reader cannot picture it. Name one kind of place, policy or case.']);
      if (/^ex/.test(key) && /^(such as|like|e\.?g\.?|for example|for instance)\b/i.test(t)) out.push(['lead', 'The frame already introduces the example: start with the case itself.']);
      if (/^ex/.test(key) && /\b(study|studies|survey|research|statistics)\b/i.test(t)) out.push(['research', 'A study is not a case a reader can picture. Name the place, policy or practice itself.']);
      var minW = { core: 3, facetA: 2, facetB: 2, exA: 3, exB: 3 }[key] || 1;
      if (wordsIn(t) < minW) out.push(['short', 'Too short to do the slot\'s job: say what, where or whose (at least ' + minW + ' words).']);
    }
    if (sh === 'ing') {
      if (/^(by|through)\b/i.test(t)) out.push(['by', 'The frame already says "' + lastWords(lead, 3) + '": start with the -ing verb itself.']);
      else if (wordsIn(t) < 3) out.push(['short', 'Too short: say how it works, with what and on whom (at least three words).']);
      else if (!/^[a-z]+ing\b/i.test(t) || ING_NOUN.test(t) && !/^(funding|testing|spending|advertising|teaching|training|planning|building|recycling)\b/i.test(t)) out.push(['noting', 'A mechanism starts with an -ing verb that does something ("cutting …", "making …").']);
    }
    if (sh === 'clause') {
      var bo = BAD_OPEN[key] || BAD_OPEN.position, lm = bo.exec(t);
      var leadW = norm(lead).join(' '), tW = norm(t).join(' ');
      if (!lm && leadW && /^(in conclusion|to sum up|to conclude|overall|on balance|it follows that|this essay argues that)$/.test(leadW.replace(/^.* (in conclusion|on balance|it follows that|this essay argues that)$/, '$1')) && tW.indexOf(leadW.split(' ').slice(-2).join(' ')) === 0) out.push(['double', 'The frame already says "' + lastWords(lead, 3) + '": start with your verdict itself.']);
      if (lm) out.push(['linker', 'The frame already supplies "' + (lastWords(lead, 3) || 'the linker') + '": start this slot without "' + lm[0] + '".']);
      var npHead = /^(the )?(limits?|weakness(es)?|drawbacks?|problems?|costs?|risks?) (of|with)\b/i.test(t) && !/\b(is|are|was|were|can|could|may|might|must|should|will|would|has|have|lies|comes|falls)\b/i.test(t);
      if (wordsIn(t) < 3) out.push(['short', 'Too short to do the slot\'s job: a full clause says who or what does what.']);
      else if (/^(it|this|that) is (good|bad|right|wrong|true|important|my opinion|the best[a-z ]*|the answer)$/i.test(t)) out.push(['vague', 'Too vague to do the slot\'s job: say what exactly, for whom.']);
      if (npHead || !hasFinite(t)) out.push(['verbless', 'This slot is a full clause: it needs a subject and a verb.']);
      if (key === 'rationale' && /\b(because|since)\b/i.test(lead) && /\b(because|since)\b/i.test(t)) out.push(['because', 'The frame already says "because": take it out of the Rationale.']);
      if (key === 'rationale' && /\bboth (sides|views|arguments) (have|are|make|contain|offer)\b|\b(advantages and disadvantages|pros and cons)\b/i.test(t)) out.push(['summary', 'That sums up the essay. A Rationale is one principle: the rule that makes your Position right.']);
      if (/^nuance/.test(key) && /\b(however|even so|yet|but|granted|simplistic)\b/i.test(lead) && /^(but|yet)\b/i.test(t)) out.push(['contrast', 'The frame already has the contrast word ("' + lastWords(lead, 2) + '"): one is enough.']);
      if (/^nuance/.test(key) && /\b(not important at all|completely wrong|totally wrong|has no value|is useless|does not matter at all|is not true at all)\b/i.test(t)) out.push(['abandon', 'A Nuance limits the Facet; it does not throw it away. Your Position must still stand after it.']);
      if (/\.\s+[A-Za-z]/.test(t)) out.push(['twosent', 'One slot, one clause: no full stop in the middle.']);
      if (/^(a second|the second|another|secondly|second,)\b/i.test(t) && /\bsecond (cause|factor|reason)\b/i.test(lead)) out.push(['double', 'The frame already says "' + lastWords(lead, 5) + '": start with the cause itself.']);
      if (/^,?\s*so\b/i.test(after.trim()) && /,\s*so\b/i.test(t)) out.push(['clash', 'The frame adds ", so this point has its limits" after this slot: end the clause before your own ", so".']);
      if (/^,?\s*which\b/i.test(after.trim()) && /,\s*which\b/i.test(t)) out.push(['clash', 'The frame adds ", which is worth remembering" after this slot: end the clause before your own ", which".']);
      if ((key === 'position' || key === 'positionR') && FENCE.test(t) && !/:\s*\S|\bshould\b/.test(t)) out.push(['fence', 'That is not a position: it does not give your answer to the question.']);
    }
    if (/[.!?]$/.test(t) && sh !== 'clause') out.push(['stop', 'No full stop inside a slot: the frame ends the sentence.']);
    return out;
  }
  K.shapeProblems = function (key, v, opts) { return shapeProblems(key, v, opts); };

  /* the Tree B checks on a Position for this type (review WS2 #6: the meaning, not one keyword) */
  function positionProblems(p, s, v, dir, band, key) {
    var out = [];
    if (s.type === 'ADVANTAGE' && !/\b(outweigh\w*|greater|bigger|larger|heavier|smaller|stronger|weaker|more|less|worth|better|worse|exceed\w*)\b/i.test(v)) out.push(['noweigh', 'An advantages question needs a weighing: which side is heavier ("outweigh", "are greater than").']);
    if (s.type === 'OPINION' && s.extent && key === 'position' && !/\b(largely|mostly|partly|partially|only|in part|entirely|completely|fully|wholly|to (a|some) (large|great|limited|certain) extent|wrong|right|mistaken|justified|unjustified|sensible|unwise|agree|disagree|misguided|sound|not|instead of|rather than|before|but)\b/i.test(v)) out.push(['noextent', '"To what extent" needs a degree word: largely, mostly, only partly.']);
    if (s.type === 'PROBLEM') {
      if (!/\b(must|should|need to|needs to|has to|have to|ought to)\b/i.test(v) && !/\b(solution|measure|remedy|answer|response|step)s?\b/i.test(v)) out.push(['nomodal', 'A problem question wants a measure: who must do what.']);
      else if (/\bsolve (it|this|the problem|this problem)\b/i.test(v) && contentWords(v).length < 6) out.push(['nomeasure', 'Name the measure: what exactly must be done?']);
      else if (s.plural.measures && key === 'position' && !/\b(first|then|before|begin|start by|followed|after|second|also|together with|as well as|alongside|while|both|with|and|so)\b/i.test(v)) out.push(['noorder', 'Two measures: say which comes first ("must first … and then …").']);
    }
    if (s.type === 'TWOPART' && /\bpositive or (a )?negative\b/i.test(s.instruction) && !/\b(positive|negative|good|bad|harm\w*|benefit\w*|gain\w*|los[et]\w*|damag\w*|helpful|useful|costly|welcome|worrying|wast\w*|drain\w*|weaken\w*|strengthen\w*|helps?|hurts?|enrich\w*|impoverish\w*)\b/i.test(v)) out.push(['nodirect', 'The second question wants a direct answer: positive, negative, or mixed on a condition.']);
    s.absolute.words.forEach(function (w) {
      var big = /^(all|every|only|best|full|sole|none|never|always)$/.test(w) ? (new RegExp('\\b' + esc(w) + '\\s+([a-z]+)', 'i').exec(s.claims.join(' ')) || [])[1] : '';
      var re = new RegExp('\\b' + esc(w) + (big ? '\\s+' + esc(big) : '') + '\\b', 'i');
      if (re.test(v) && !/\brather than\b|\binstead of\b|\bnot\b|\bno\b|\bgive way\b|\blimit\w*|\brestrict\w*|\byield\b/i.test(v)) out.push(['absolute', 'Your Position repeats the prompt\'s strong word "' + w + '". Limit it, or reject it ("rather than … ' + w + '").']);
    });
    if (/\b(definitely|undeniably|without (a )?doubt|the only (solution|answer|way))\b|(^|[^n] )(ban|remove|stop|abolish|close) (all|every)\b/i.test(v.replace(/\b(rather than|instead of|not)( to)? (ban|remove|stop|abolish|close)/gi, 'x')) || (/\b(totally|completely|entirely|always|never)\b/i.test(v) && !/\b(not|rather than|instead of)\b[^,]*\b(totally|completely|entirely|always|never)\b/i.test(v))) out.push(['toostrong', 'A claim stronger than a 280-word essay can show. Use should / tends to / is likely to.']);
    return out;
  }
  function neverHits(card, v) {
    var nv = ' ' + norm(v).join(' ') + ' ';
    var list = (card && card.never) || [];
    for (var i = 0; i < list.length; i++) {
      var n = String(list[i]).replace(/\([^)]*\)/g, ' ').replace(/[“”"]/g, '').replace(/…|\.\.\./g, ' ').trim();
      var w = norm(n);
      if (w.length < 2 && !/^(definitely|undeniably|totally|kids|stuff)$/.test(w[0] || '')) continue;
      if (nv.indexOf(' ' + w.join(' ') + ' ') >= 0) return list[i];
    }
    return null;
  }

  /* Medium / Low / Exam: check a typed value by rule (the AI check comes after, on ai steps).
     opts.full: never take the "same as the program" short cut (the test runs every rule on the program's values). */
  K.checkValue = function (p, band, dir, key, value, vals, opts) {
    p = P(p); var s = K.signals(p), D = K.derive(p, band, dir); dir = D ? D.direction : dir;
    var prog = D ? D.vars[key] : '', r = D ? D.run : null;
    var raw = String(value || '').trim();
    if (!raw) return { status: 'none', note: 'Empty.' };
    var v = ready(raw, key, p.text + ' ' + (prog || ''));
    var aiStep = !!(SLOT[key] && !/^short/.test(key));
    if (!(opts && opts.full) && prog && norm(v).join(' ') === norm(prog).join(' ')) return { status: 'ok', note: 'The same as the program.', ai: false };
    var nums = function (t) { return (String(t).match(/\d[\d,.]*/g) || []).join(' '); };
    var factOk = /^ex/.test(key) && r && r.facts && r.facts.length && overlap(v, prog) >= 0.5 && (nums(v) === '' || nums(prog).indexOf(nums(v)) >= 0);
    var sp = shapeProblems(key, v, { run: r, factOk: factOk });
    if (sp.length && sp[0] === 'empty') return { status: 'none', note: 'Empty.' };
    if (sp.length) return { status: 'bad', note: sp[0][1], rule: sp[0][0] };
    var run = longestRun(v, p.text); if (run.n >= 8) return { status: 'bad', note: run.n + ' words in a row come from the prompt ("' + run.at + '"). Change the noun or the structure.', rule: 'copied' };
    if (key === 'core') {
      if (run.n >= 5 && wordsIn(v) <= run.n + 1) return { status: 'near', note: 'These are only the prompt\'s own words. Name the issue with a head noun: "the regulation of …", "the growth of …".', rule: 'copied' };
    }
    var hit = neverHits(K.card(p, key, band, dir), v);
    if (hit) return { status: 'near', note: 'The rule card for this slot says never "' + hit + '" at Band ' + band + '. Choose a word from the ready list.', rule: 'never' };
    if (key === 'position' || key === 'positionR') {
      var pp = positionProblems(p, s, v, dir, band, key); if (pp.length) return { status: 'near', note: pp[0][1], rule: pp[0][0] };
    }
    if (key === 'positionR') {
      var mine = (vals && vals.position) || (D && D.vars.position) || '';
      var ov = overlap(v, mine); if (mine && ov > 0.6) return { status: 'near', note: 'Most of these words are already in your Position (' + Math.round(ov * 100) + '%). Restate it in new words.', rule: 'fresh' };
    }
    if (key === 'shortA' || key === 'shortB') {
      var fw = wordsIn(v), facet = (vals && vals['facet' + key.slice(-1)]) || (D && D.vars['facet' + key.slice(-1)]) || '';
      if (fw > 8) return { status: 'near', note: 'A short facet is two to seven words: it names the side, it does not explain it.', rule: 'long' };
      if (/^(the )?(first|second|other) (view|side|point|reason)$|^view [ab]$/i.test(v)) return { status: 'near', note: 'That is a label. Name what the side is about.', rule: 'label' };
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
    PROBLEM: 'A problem prompt asks what causes something and what can be done about it: look for "measures", "solutions" or "what can be done".',
    TWOPART: 'A two-part prompt asks two direct questions, and neither asks for solutions. Look at the second question.'
  };
  var TYPE_NEAR = { DISCUSS: ['OPINION', 'ADVANTAGE', 'TWOPART'], OPINION: ['DISCUSS', 'ADVANTAGE', 'PROBLEM'], ADVANTAGE: ['OPINION', 'DISCUSS', 'TWOPART'], PROBLEM: ['TWOPART', 'ADVANTAGE', 'DISCUSS'], TWOPART: ['PROBLEM', 'DISCUSS', 'ADVANTAGE'] };
  function partsOf(s) {
    switch (s.type) {
      case 'DISCUSS': return 'Three: the first view, the second view and my own opinion';
      case 'OPINION': return 'Two: my answer to the statement, and how far I agree';
      case 'ADVANTAGE': return 'Three: the advantages, the disadvantages and which outweighs';
      case 'PROBLEM': return s.plural.causes || s.plural.measures ? 'Two, both plural: at least two causes and at least two measures' : 'Two: the cause and the measure that answers it';
      case 'TWOPART': return s.plural.causes ? 'Two questions: the reasons (plural) and a direct answer to question 2' : 'Two questions, each answered directly in its own paragraph';
    }
    return '';
  }
  var PARTS_WRONG = {
    DISCUSS: ['Two: the first view and the second view', 'The instruction also asks for your own opinion.'],
    OPINION: ['One: whether I agree, with no degree', 'The instruction asks "to what extent": how far you agree is a part of its own.'],
    ADVANTAGE: ['Two: the advantages and the disadvantages', 'A list of each is not enough: the question asks which is heavier.'],
    PROBLEM: ['Two: one cause and one measure', 'Look again at the instruction words: are they plural?'],
    TWOPART: ['One: my opinion on the whole topic', 'There are two question marks: answer each question.']
  };
  var NUANCE_KIND = {
    C1: ['A second cause or reason (the prompt asks for causes or reasons)', 'Look at the instruction: a plural "causes" or "reasons" needs a second one, and it sits here.'],
    C2: ['A limit of the measure, then a second measure', 'The prompt says "measures": the limit of the first measure leads to the second.'],
    C3: ['This side claims too much (a strong word or a total measure): show where it fails', 'Look for an absolute word (all, entirely, wherever …) or a total measure (a ban) in this side.'],
    C4: ['A condition: it works only when something else is true', 'Ask: does this side only work when something else is in place?'],
    C5: ['How far the disadvantage can be managed', 'For a disadvantage: ask what rules or controls could reduce it.'],
    C6: ['A cost or an offset: who pays, or what partly makes up for it', 'Ask: who pays for this side, or what partly makes up for its loss?']
  };
  var EX_KIND = {
    fact: ['A checked fact: a named place, with a source', 'A checked fact names a real place or country, and you have checked it.'],
    kind: ['A kind of case: a type of place, policy or practice', 'A plural noun, "the" + noun, or "a ban / a tax on …": a type a reader can picture, not one imagined case.'],
    hypo: ['A hypothetical: "a … that / who / where …"', 'One imagined case, said as one: "a city that …", "a nurse who …".'],
    stat: ['A figure from research', 'Never: a number with no source reads as an invented statistic.']
  };
  K.exampleStatus = function (v, facts) {
    v = String(v || '').trim();
    if (facts && facts.length && /\s[A-Z][a-z]+/.test(v)) return 'fact';
    if (/^(a|an)( [a-z-]+){1,3} (that|who|where|whose|which)\b/i.test(v) && !/^(a|an) (ban|tax|levy|charge|limit|rule|law|cap) on\b/i.test(v)) return 'hypo';
    return 'kind';
  };
  function placeOf(id, n) { var h = 0; for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h % n; }
  function uniq(ok, cands) {
    var seen = {}, out = [], nk = norm(ok).join(' '); seen[nk] = 1;
    cands.forEach(function (c) { if (!c || !c[0]) return; var k = norm(c[0]).join(' '); if (!k || seen[k]) return; seen[k] = 1; out.push(c); });
    return out;
  }
  /* a base for rule-breaking options that is NOT the right option (review WS2 #11): the same slot at another band,
     else the other side's value; the broken form is then wrong for its shape only, and does not contain the answer */
  function baseFor(p, dir, key, band, ok, v) {
    var cands = [];
    [band === 8 ? 7 : band === 6 ? 7 : 8, band === 8 ? 6 : band === 6 ? 8 : 6].forEach(function (b) {
      var r = K.run(p, b, dir); if (!r) return; var x = r.vars[key] != null ? r.vars[key] : r.derived[key]; if (x) cands.push(x);
    });
    var twin = { facetA: 'facetB', facetB: 'facetA', mechA: 'mechB', mechB: 'mechA', exA: 'exB', exB: 'exA', nuanceA: 'nuanceB', nuanceB: 'nuanceA', shortA: 'shortB', shortB: 'shortA' }[key];
    if (twin && v[twin]) cands.push(v[twin]);
    for (var i = 0; i < cands.length; i++) if (norm(cands[i]).join(' ').indexOf(norm(ok).join(' ')) < 0 && overlap(cands[i], ok) < 0.8) return cands[i];
    return '';
  }
  var FENCE_BY_TYPE = { DISCUSS: ['both views have good points, so the answer depends on the situation', 'That is not a position: it does not say which view wins, or on what terms you combine them.'], OPINION: ['I agree with this statement to some extent', 'To what extent? A position names how far you agree, and which part.'], ADVANTAGE: ['there are both advantages and disadvantages to this development', 'That is a list, not a weighing. Which side is heavier?'], PROBLEM: ['the government should do more to solve this problem', 'That names no measure. What exactly must be done first?'], TWOPART: ['it has both positive and negative sides for the country', 'The second question wants a direct answer: positive, negative, or mixed on a stated condition.'] };
  function breakers(p, s, r, key, ok, base, v) {
    var sh = K.shapeOf(key), out = [], lead = frameLead(r, key), lw = lastWords(lead, 1), lw2 = lastWords(lead, 2);
    /* the frame's own last word(s) doubled inside the slot, when that makes a real error */
    var dbl = /^(by|through|from|because|that|However,|so|as)$/i.test(lw) ? lw : /^(Even so,|Granted,|In conclusion,|On balance,|follows that|argues that)$/i.test(lw2) ? lw2 : '';
    if (base && dbl && !(key === 'nuanceA' && /^Unfortunately,/i.test(lw))) out.push([dbl.toLowerCase() + ' ' + base, 'The frame already says "' + dbl + '" just before this slot. Saying it twice breaks the sentence.', 'shape']);
    if (sh === 'ing' && base) {
      var m = /^([a-z]+)ing\b(.*)$/i.exec(base);
      if (m) out.push(['the ' + m[1] + 'ing of' + m[2].replace(/^ (the|a|an) /, ' the '), 'A mechanism is an -ing phrase that does something, not a noun ("the cutting of …").', 'shape']);
    }
    if (key === 'position') out.push([FENCE_BY_TYPE[s.type][0], FENCE_BY_TYPE[s.type][1], 'never']);
    if (key === 'position' && base) out.push([base.replace(/,? (even (if|though)|although|as long as|provided that|while|with) .*$/i, '') + ', and this is definitely the only answer', 'Too strong: "definitely" and "the only answer" claim more than a 280-word essay can show.', 'never']);
    if (key === 'positionR' && base) out.push([base + ', which is definitely the only solution', 'Too strong: "definitely" and "the only solution" claim more than the essay shows.', 'never']);
    if (key === 'positionR' && v.position) out.push([v.position, 'That is your Position word for word. Paragraph 4 restates it in new words.', 'never']);
    if (/^nuance/.test(key)) {
      out.push(['this point is not important at all', 'A Nuance limits the Facet; it does not throw it away. Your Position must still stand after it.', 'never']);
      var fc = v['facet' + key.slice(-1)];
      if (fc) out.push(['the limits of ' + fc.replace(/^(the|a|an) /i, ''), 'This slot is a full clause: who or what does what? A noun phrase cannot follow "' + (lastWords(lead, 2) || 'the frame') + '" here.', 'shape']);
    }
    if (key === 'rationale') out.push(['both sides have strong arguments that people should consider', 'That sums up the essay, not a principle. Say the one rule that makes your Position right.', 'never']);
    if (/^ex/.test(key)) {
      out.push(['many cities around the world', 'Too general: a reader cannot picture it. Name one kind of place, policy or case.', 'never']);
      if (base) out.push([base + ', where research shows problems fell by half', 'No "research shows" and no invented figures.', 'never']);
    }
    if (key === 'core') {
      var src = (s.claims[0] || s.background.split(/(?:[.?!])\s+/)[0] || '').replace(/^(some|many|others)( people)? (argue|think|believe|say|claim)( that)? /i, '').replace(/[.?!]\s*$/, '');
      if (src) out.push([src.charAt(0).toLowerCase() + src.slice(1), 'That is the prompt\'s own sentence: a clause, and copied. Turn its verb into a noun (read the prompt, step 8).', 'shape']);
      if (base) out.push(['whether there should be ' + base, 'This slot is a noun phrase. "Whether there should be …" is a clause.', 'shape']);
      if (v.facetA) out.push([v.facetA, 'That is only one side. The Core Topic covers the whole issue, both sides inside it.', 'meaning']);
    }
    if (key === 'facetA' || key === 'facetB') {
      if (base) out.push(['it is ' + base, 'This slot is a noun phrase, not a sentence: no "it is".', 'shape']);
      if (v.core) out.push([v.core, 'That is the Core Topic: the whole issue. A Facet is one side of it.', 'meaning']);
    }
    if (/^short/.test(key)) {
      out.push([key === 'shortA' ? 'the first view' : 'the second view', 'That is a label, not the side itself. Name what the side is about.', 'meaning']);
      if (base) out.push([base + ' and why this matters so much to many people today', 'A short facet names the side in a few words; it does not explain it.', 'shape']);
    }
    return out;
  }
  function absText(s) { return s.absolute.found ? s.absolute.words.map(function (w) { return '"' + w + '"'; }).join(', ') : 'none'; }
  function askFor(key, sl, s, r) {
    var lead = frameLead(r, key);
    if (key === 'nuanceA' && r.nuance.A === 'C1') return 'Write the second ' + (s.type === 'PROBLEM' ? 'cause' : 'reason') + ' as a clause. The frame says "' + lastWords(lead, 6) + '" just before it.';
    if (/^nuance/.test(key)) return 'Write the limit of Facet ' + key.slice(-1) + ' as a clause. The frame says "' + lastWords(lead, 4) + '" just before it.';
    if (/^mech/.test(key)) return 'How does Facet ' + key.slice(-1) + ' work? Start with an -ing verb. The frame says "' + lastWords(lead, 3) + '" just before it.';
    if (key === 'position') return 'What is your answer to the question? It goes after "' + lastWords(lead, 3) + '".';
    if (key === 'rationale') return 'What one principle makes your Position right? The frame says "' + lastWords(lead, 5) + '" just before it.';
    return sl.ask;
  }

  K.steps = function (p, band, dir) {
    p = P(p); var D = K.derive(p, band, dir); if (!D) return null;
    var s = D.signals, v = D.vars, r = D.run, d = data(p), steps = [];
    dir = D.direction;
    function add(st) { st.place = placeOf(p.id + '|' + st.id + '|' + band + '|' + dir, 4); steps.push(st); }
    /* T1 type */
    add({ id: 't-type', kind: 'think', fn: 'DECODE', label: 'Question type', look: 'instruction', ask: 'Read only the last sentence. What does it ask you to do?',
      signal: 'signals.instruction = "' + s.instruction + '"', rule: 'IF "Discuss both" THEN DISCUSS · ELSE IF "agree or disagree" THEN OPINION · ELSE IF "outweigh" THEN ADVANTAGE · ELSE IF causes + positive/negative THEN TWO-PART · ELSE IF causes + measures THEN PROBLEM · first YES wins',
      ok: TYPE_NAME[s.type], wrong: TYPE_NEAR[s.type].map(function (t) { return [TYPE_NAME[t], TYPE_HINT[t]]; }), tag: 'kn-question-type' });
    /* T2 parts */
    var others = ['DISCUSS', 'OPINION', 'ADVANTAGE', 'PROBLEM', 'TWOPART'].filter(function (t) { return t !== s.type; });
    add({ id: 't-parts', kind: 'think', fn: 'DECODE', label: 'Parts and plurals', look: 'instruction', ask: 'How many things must your essay answer? Is any instruction word plural?',
      signal: 'signals.plural = causes ' + (s.plural.causes ? 'yes' : 'no') + ' · measures ' + (s.plural.measures ? 'yes' : 'no') + ' · question marks ' + s.questions,
      rule: 'IF "causes" / "reasons" THEN two causes · IF "measures" / "solutions" THEN two measures · IF two question marks THEN one body paragraph per question',
      ok: partsOf(s), wrong: uniq(partsOf(s), [PARTS_WRONG[s.type]].concat(others.map(function (t) { return [partsOf({ type: t, plural: { causes: false } }), 'That is the list for a different question type. Name the type first.']; }))).slice(0, 3), tag: 'tr-partial' });
    var th = d.think || {};
    if (th.strong) add({ id: 't-strong', kind: 'think', fn: 'DECODE', label: 'The word that is too strong', look: 'absolute', ask: 'Which word in a view claims too much? Which side says it?',
      signal: 'signals.absolute.found = ' + (s.absolute.found ? 'true' : 'false') + (s.totalMeasure ? ' · a total measure in a view' : ''), rule: 'IF a claim holds all / every / entirely / completely / only / best / wherever … THEN that side\'s Nuance attacks it, and your Position limits it',
      ok: th.strong.ok, wrong: th.strong.wrong.slice(0, 3), tag: 'tr-generalised' });
    if (th.actor) add({ id: 't-actor', kind: 'think', fn: 'DECODE', label: 'Who acts', look: 'actor', ask: 'Who does the prompt say should act? If nobody is named, who can?',
      signal: 'signals.actors.doer = ' + (s.actors.doer.length ? s.actors.doer.join(', ') : 'none named'), rule: 'IF an institution is the subject of "should" THEN it is the subject of your Position · ELSE the default for the domain (Tree D)',
      ok: th.actor.ok, wrong: th.actor.wrong.slice(0, 3), tag: 'tr-partial' });
    var dirs = K.directions(p), nd = (CC().notDirection || {})[s.type] || [];
    add({ id: 't-dir', kind: 'choice', fn: 'CHOOSE_DIRECTION', label: 'Your direction', look: 'instruction', ask: 'Which way does your answer go? (The program follows your choice.)',
      signal: 'type = ' + s.type + ' · Tree S lists ' + dirs.length + ' direction' + (dirs.length === 1 ? '' : 's'), rule: 'Tree S: every direction is allowed; each one changes the body order, the Nuances and the Position words. "It depends" is not a direction.',
      ok: (dirs.filter(function (x) { return x.id === dir; })[0] || {}).name, choices: dirs.map(function (x) { return { id: x.id, name: x.name, note: x.note, ready: !!x.ready[band] }; }), wrong: nd.slice(0, 1), tag: 'tr-no-position' });
    K.SLOTS.forEach(function (sl) {
      var key = sl.key, ok = v[key];
      if (key === 'nuanceA' || key === 'nuanceB') {
        var AB = key.slice(-1), code = r.nuance[AB] || 'C6', k0 = NUANCE_KIND[code], pool = [];
        Object.keys(NUANCE_KIND).forEach(function (c) {
          if (c === code) return;
          if (c === 'C1' && !(s.plural.causes && AB === 'A')) return;
          if (c === 'C2' && !(s.type === 'PROBLEM' && AB === 'B')) return;
          if (c === 'C5' && !(s.type === 'ADVANTAGE' && AB === 'B')) return;
          pool.push([NUANCE_KIND[c][0], NUANCE_KIND[c][1]]);
        });
        if (code !== 'C1') pool.unshift(['Another reason for the same side', 'That adds support; it does not limit anything. A Nuance admits what this side cannot do.']);
        add({ id: 't-nu' + AB, kind: 'think', fn: 'Tree C', label: 'Nuance ' + AB + ': what kind', look: key === 'nuanceA' ? 'sideA' : 'sideB', ask: 'What kind of limit will Nuance ' + AB + ' be?',
          signal: 'type = ' + s.type + ' · absolute = ' + absText(s) + ' · plural causes = ' + (s.plural.causes ? 'yes' : 'no'), rule: 'Tree C, first YES wins: C1 a second cause or reason (plural causes, Nuance A) · C2 limit + second measure (Problem, Nuance B) · C3 the side claims too much · C4 a condition · C5 how far it is managed (Advantage, Nuance B) · C6 a cost or an offset',
          ok: k0[0], wrong: pool.slice(0, 3), tag: 'tr-no-nuance' });
      }
      var card = K.card(p, key, band, dir), base = baseFor(p, dir, key, band, ok, v);
      var wrong = breakers(p, s, r, key, ok, base, v);
      var twin = { facetA: 'facetB', facetB: 'facetA', mechA: 'mechB', mechB: 'mechA', exA: 'exB', exB: 'exA', nuanceA: 'nuanceB', nuanceB: 'nuanceA', shortA: 'shortB', shortB: 'shortA' }[key];
      if (twin && v[twin]) wrong.push([v[twin], 'That belongs to the other side of the essay. Check which paragraph this slot is in.', 'meaning']);
      if (d && d.runs) Object.keys(d.runs).forEach(function (od) { if (od === dir || !d.runs[od][band]) return; var x = d.runs[od][band].vars[key] || d.runs[od][band].derived[key]; if (x) wrong.push([x, 'That is the wording for another direction. Your direction decides this slot.', 'dir']); });
      if (card) (card.never || []).forEach(function (n) {
        n = String(n); if (/[(…]|\.\.\./.test(n) || n.split(/\s+/).length < 3) return;
        wrong.push([n.replace(/^["“]|["”]$/g, ''), 'The rule card for this slot says never "' + n + '" at Band ' + band + '.', 'never']);
      });
      var u = uniq(ok, wrong).filter(function (w) { return norm(w[0]).join(' ').indexOf(norm(ok).join(' ')) < 0; });
      var byWhy = {}, pick = [];
      u.forEach(function (w) { if (!byWhy[w[2]]) { byWhy[w[2]] = 1; pick.push(w); } });
      u.forEach(function (w) { if (pick.indexOf(w) < 0) pick.push(w); });
      add({ id: key, kind: 'write', fn: 'LOOKUP + WRITE', key: key, label: sl.name, look: sl.look, ask: askFor(key, sl, s, r), shape: sl.shape, lead: frameLead(r, key),
        signal: sl.shape === 'np' ? 'shape = noun phrase' : sl.shape === 'ing' ? 'shape = -ing phrase, no "by"' : 'shape = full clause, no linker',
        rule: card ? 'IF ' + card.signal + ' THEN ' + card.pattern : 'Band ' + band + ': ' + K.BAND_INFO[band].note,
        words: card ? card.words : [], grammar: card ? card.grammar : '', never: card ? card.never : [],
        ok: ok, wrong: pick.slice(0, 3).map(function (w) { return [w[0], w[1], w[2]]; }), ai: !/^short/.test(key), tag: TAGS[key] || 'tr-partial' });
      /* T8/T9 example status: asked after the example exists (review WS2 #5) */
      if (key === 'exA' || key === 'exB') {
        var st = K.exampleStatus(ok, r.facts), pool2 = [];
        Object.keys(EX_KIND).forEach(function (c) { if (c !== st) pool2.push([EX_KIND[c][0], EX_KIND[c][1]]); });
        add({ id: 't-ex' + key.slice(-1), kind: 'think', fn: 'S10', label: 'Example ' + key.slice(-1) + ': what status', look: 'sideA', ask: 'Look at the example you just chose. What kind of example is it, and so which tense and trend words may it use?',
          signal: 'example.status (S10)', rule: 'IF checked, with a source THEN a named place, past simple · ELSE IF a type of case THEN present simple, "often" / "tends to" · ELSE "a … that / who …" (hypothetical), present simple or could · NEVER a figure from "research"',
          ok: EX_KIND[st][0], wrong: pool2.slice(0, 3), tag: 'tr-no-example' });
      }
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
