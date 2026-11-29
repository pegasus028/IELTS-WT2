#!/usr/bin/env node
/* ===========================================================================
   QUILLMOOR ACADEMY · THE CALCULATING ENGINE — tools/calc-test.js  (29 Nov 2026)
   Checks calc-engine.js + calc-content.js on every prompt × direction × band
   the content holds (and DECODE on all 37 practice prompts).
     node tools/calc-test.js            exit 1 on any failure
     node tools/calc-test.js --essay    also print every compiled essay
     node tools/calc-test.js --steps    also print every step (ok + wrong)
   For every run:
     0  ES5 (no arrow functions, let/const, template literals, lookbehind,
        Object.assign) in calc-engine.js and calc-content.js
     1  the essay: four paragraphs; 250+ words (amber outside 260–290);
        Writer.preflight at the band's practice share has no red and no amber;
        Writer.checkThesis passes on the last sentence of P1 and checkBody on
        both bodies; no run of 8+ words from the prompt; no doubled linker at
        a join; the Position restated in P4 shares ≤ 50% of its content words
        with the P1 Position; no digit unless the run lists a checked fact;
        the essay is the pilot's essay word for word (except where the
        content's tables deliberately change a frame)
     2  slot shapes: every value passes Calc.shapeProblems, and Calc.checkValue
        accepts the program's own value for every slot
     3  steps: every THINK / WRITE step has one right and three different wrong
        options, none equal to the right one; no hint holds the right option
        (5+ characters); a wrong option made to break a rule (shape / never)
        is never accepted by Calc.checkValue; every tag is in REMEDIATION;
        the right option is the longest in at most a third of the steps; the
        right option's place is spread over the four places
     4  DECODE: Calc.signals(p).type equals the bank's type on all 37 prompts
   =========================================================================== */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var ROOT = path.resolve(__dirname, '..');
var argv = process.argv.slice(2), SHOW = argv.indexOf('--essay') >= 0, STEPS = argv.indexOf('--steps') >= 0;
var ctx = { console: console, localStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} } };
ctx.window = ctx; vm.createContext(ctx);
['content.js', 'prompts.js', 'prompts-2.js', 'prompts-levels.js', 'template.js', 'lab-content.js', 'models.js', 'prompts-mock.js', 'writer.js', 'calc-content.js', 'calc-engine.js'].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
});
var W = ctx.Writer, C = ctx.CONTENT, K = ctx.Calc, CC = ctx.CALC_CONTENT;
var fails = 0, oks = 0, warns = 0;
function ok(c, msg) { if (c) oks++; else { fails++; console.log('  FAIL  ' + msg); } }
function warn(c, msg) { if (!c) { warns++; console.log('  warn  ' + msg); } }
function norm(t) { return String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim(); }
function strip(src) { return src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"/g, "''"); }

/* 0 */
['calc-engine.js', 'calc-content.js'].forEach(function (f) {
  var src = fs.readFileSync(path.join(ROOT, f), 'utf8'), bare = strip(src);
  ok(!/=>/.test(bare), f + ': arrow function');
  ok(!/(^|[;{}\s])(let|const)\s+[A-Za-z_$]/m.test(bare), f + ': let / const');
  ok(!/`/.test(bare), f + ': template literal');
  ok(src.indexOf('(?<') < 0, f + ': regex lookbehind');
  ok(!/Object\.assign/.test(bare), f + ': Object.assign');
});

var pilot = JSON.parse(fs.readFileSync(path.join(__dirname, 'calc', 'pilot.json'), 'utf8')).examples;
function pilotEssay(id, band, dir) {
  for (var i = 0; i < pilot.length; i++) { var r = pilot[i]; if (r.promptId === id && r.band === band && (r.direction.indexOf(dir + ')') >= 0 || (dir === 'D1' && /favour view A/.test(r.direction)) || (dir === 'D2' && /favour view B/.test(r.direction)))) return r.essay; }
  return null;
}
var REM = C.REMEDIATION || {};
var longestCount = 0, stepCount = 0, places = [0, 0, 0, 0];

K.prompts().forEach(function (id) {
  var p = C.PROMPTS.filter(function (x) { return x.id === id; })[0];
  K.directions(p).forEach(function (dd) {
    K.BANDS.forEach(function (band) {
      if (!dd.ready[band]) return;
      var dir = dd.id, tag = id + ' · ' + dir + ' · Band ' + band;
      console.log(tag);
      var D = K.derive(p, band, dir), c = K.compile(p, band, dir), r = D.run;
      /* 1 */
      ok(c.paras.length === 4, tag + ': ' + c.paras.length + ' paragraphs');
      ok(c.words >= 250, tag + ': ' + c.words + ' words'); warn(c.words >= 260 && c.words <= 290, tag + ': ' + c.words + ' words (aim 260–290)');
      var pre = W.preflight(c.text, p, { share: K.BAND_INFO[band].share, practice: true });
      pre.rows.forEach(function (row) { ok(row.status !== 'bad' && row.status !== 'warn', tag + ': Ward ' + (row.status === 'bad' ? 'red' : 'amber') + ' ' + row.id + ' — ' + row.note); });
      var p1 = W.sentences(c.paras[0]), th = W.checkThesis(p1[p1.length - 1], {});
      ok(th.ok, tag + ': checkThesis fails on the last P1 sentence: ' + (th.notes || []).join(' '));
      [1, 2].forEach(function (i) { var cb = W.checkBody(c.paras[i], {}); ok(cb.ok, tag + ': checkBody P' + (i + 1) + ': ' + cb.notes.join(' ')); });
      var lr = (function () {
        var tw = norm(c.text).replace(/[^a-z0-9' ]/g, ' ').split(/\s+/), qw = norm(p.text).replace(/[^a-z0-9' ]/g, ' ').split(/\s+/), b = 0;
        for (var i = 0; i < tw.length; i++) for (var j = 0; j < qw.length; j++) { var k = 0; while (tw[i + k] && tw[i + k] === qw[j + k]) k++; if (k > b) b = k; }
        return b;
      })();
      ok(lr < 8, tag + ': copied run of ' + lr + ' words');
      ok(!/\b(by by|however, however|because because|so so)\b/i.test(c.text), tag + ': doubled linker at a join');
      var fresh = (function (a, b) {
        var stop = /^(the|a|an|of|to|in|and|or|for|on|at|by|with|that|is|are|be|should|must|their|its|it|this|more|most|than|while)$/;
        var bs = {}; norm(b).replace(/[^a-z' ]/g, ' ').split(/\s+/).forEach(function (w) { if (w.length > 2 && !stop.test(w)) bs[w.slice(0, 5)] = 1; });
        var aw = norm(a).replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 2 && !stop.test(w); });
        return aw.length ? aw.filter(function (w) { return bs[w.slice(0, 5)]; }).length / aw.length : 0;
      })(D.vars.positionR, D.vars.position);
      ok(fresh <= 0.5, tag + ': the restated Position repeats ' + Math.round(fresh * 100) + '% of the Position\'s words');
      ok(!/\d/.test(c.text) || (r.facts && r.facts.length), tag + ': a digit in the essay with no checked fact');
      var pe = pilotEssay(id, band, dir);
      var changed = (p.type === 'PROBLEM' && band < 8 && CC.problemBodyA67) || (pe && /Seldom, however/.test(pe));
      if (pe && !changed) ok(norm(pe) === norm(c.text), tag + ': compiled essay differs from the pilot essay');
      /* 2 */
      Object.keys(D.vars).forEach(function (key) {
        var sp = K.shapeProblems(key, D.vars[key], { facts: r.facts && r.facts.length });
        ok(!sp.length, tag + ' ' + key + ': ' + (sp[0] && sp[0][1]) + ' — "' + D.vars[key] + '"');
        var cv = K.checkValue(p, band, dir, key, D.vars[key], null, { full: true });
        ok(cv.status === 'ok', tag + ' ' + key + ': checkValue (every rule, no short cut) does not accept the program\'s own value (' + cv.note + ')');
      });
      /* 3 */
      var steps = K.steps(p, band, dir);
      steps.forEach(function (st) {
        ok(!!st.ok, tag + ' ' + st.id + ': no right option');
        ok(!st.tag || REM[st.tag], tag + ' ' + st.id + ': tag ' + st.tag + ' is not in REMEDIATION');
        if (st.kind === 'choice') { ok(st.choices && st.choices.some(function (x) { return x.ready; }), tag + ' ' + st.id + ': no ready direction'); return; }
        ok(st.wrong.length === 3, tag + ' ' + st.id + ': ' + st.wrong.length + ' wrong options');
        var seen = {}; seen[norm(st.ok)] = 1;
        st.wrong.forEach(function (w) {
          ok(!seen[norm(w[0])], tag + ' ' + st.id + ': duplicate option "' + w[0] + '"'); seen[norm(w[0])] = 1;
          ok(!!w[1], tag + ' ' + st.id + ': wrong option without a hint');
          ok(String(st.ok).length < 5 || norm(w[1]).indexOf(norm(st.ok)) < 0, tag + ' ' + st.id + ': hint holds the right option');
          if (st.kind === 'write' && (w[2] === 'shape' || w[2] === 'never')) {
            var cv = K.checkValue(p, band, dir, st.key, w[0]);
            ok(cv.status !== 'ok', tag + ' ' + st.id + ': the rule-breaking option is accepted by checkValue: "' + w[0] + '"');
          }
        });
        st.wrong.forEach(function (w) { ok(norm(w[0]).indexOf(norm(st.ok)) < 0, tag + ' ' + st.id + ': a wrong option contains the right one word for word: "' + w[0] + '"'); });
        st.wrong.forEach(function (w) { var m = /frame already (?:says|supplies|has the contrast word) \(?"([^"]+)"/.exec(w[1]); if (m) ok(JSON.stringify(r.frames).toLowerCase().indexOf(m[1].toLowerCase().replace(/…/g, '').split(' ')[0]) >= 0, tag + ' ' + st.id + ': a hint quotes frame words that are not in this frame: "' + m[1] + '"'); });
        stepCount++;
        if (st.wrong.every(function (w) { return String(st.ok).length > String(w[0]).length; })) longestCount++;
        places[st.place]++;
        if (STEPS) console.log('    ' + st.id + ' [' + st.kind + '] ✓ ' + st.ok + '\n' + st.wrong.map(function (w) { return '        ✗ ' + w[0] + '  — ' + w[1]; }).join('\n'));
      });
      console.log('    ' + c.words + ' words · ' + c.paras.map(function (x) { return W.words(x); }).join('/') + ' · ' + pre.summary.split('.')[0] + ' · ' + steps.length + ' steps');
      if (SHOW) console.log('\n' + c.text + '\n');
    });
  });
});
/* 5 the Medium checker on typed answers (tools/calc/cases.json) */
var cases = JSON.parse(fs.readFileSync(path.join(__dirname, 'calc', 'cases.json'), 'utf8')).cases, caseOk = 0;
cases.forEach(function (cs) {
  var cv = K.checkValue(cs[0], cs[2], cs[1], cs[3], cs[4]), got = cv.status === 'ok' ? 'ok' : 'no';
  ok(got === cs[5], 'checker case ' + cs[0] + ' B' + cs[2] + ' ' + cs[3] + ': "' + cs[4] + '" → ' + cv.status + ' (' + cv.note + '), want ' + cs[5]); if (got === cs[5]) caseOk++;
});
/* 6 compile with her own values: proper nouns keep capitals; an extra sentence goes only with the program's value before it */
var cc = K.compile('p-cars-city', 7, 'D3', { exA: "London's congestion charge on cars entering the centre", nuanceA: 'night workers with no bus would lose their jobs' });
ok(cc.text.indexOf("London's congestion charge") >= 0, 'compile lowers a proper noun');
ok(cc.text.indexOf('Such a ban could leave a nurse') < 0, 'compile keeps the program\'s extra sentence after her own Nuance A');
/* 7 answer places differ between prompts */
var seqs = {}; K.prompts().forEach(function (id) { var st = K.steps(id, 7); seqs[st.map(function (x) { return x.place; }).join('')] = 1; });
ok(Object.keys(seqs).length === K.prompts().length, 'two prompts share the same sequence of answer places');
ok(longestCount <= stepCount / 3, 'the right option is the longest in ' + longestCount + ' of ' + stepCount + ' steps (at most a third)');
ok(places.every(function (n) { return n >= stepCount * 0.15; }), 'right-option places are not spread: ' + places.join(' / '));

/* 4 */
var agree = 0;
C.PROMPTS.forEach(function (p) { var s = K.signals(p); if (s.typeAgrees) agree++; else console.log('  FAIL  DECODE type for ' + p.id + ': ' + s.type + ' vs ' + p.type); });
ok(agree === C.PROMPTS.length, 'DECODE type agrees on ' + agree + ' of ' + C.PROMPTS.length);

console.log('checker cases: ' + caseOk + ' of ' + cases.length);
console.log('\ncalc-test: ' + (fails ? fails + ' FAILED, ' : 'all ') + oks + ' checks passed' + (warns ? ' · ' + warns + ' warnings' : '') + ' · right option longest in ' + longestCount + '/' + stepCount + ' · places ' + places.join('/'));
process.exit(fails ? 1 : 0);
