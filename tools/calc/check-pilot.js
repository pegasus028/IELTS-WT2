#!/usr/bin/env node
/* Opus review harness for the Task 2 program pilot (workstream 1).
   Independent of Fable's own self-test: loads the real app in a vm and checks
   every essay in pilot.json.
     node check-pilot.js <pilot.json> [--essay]                            */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var ROOT = path.resolve(__dirname, '..', '..');
var argv = process.argv.slice(2), FILE = argv.filter(function (a) { return a.indexOf('--') !== 0; })[0], SHOW = argv.indexOf('--essay') >= 0;
var ctx = { console: console, localStorage: { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} } };
ctx.window = ctx; vm.createContext(ctx);
['content.js', 'prompts.js', 'prompts-2.js', 'prompts-levels.js', 'template.js', 'lab-content.js', 'models.js', 'prompts-mock.js', 'writer.js'].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
});
var W = ctx.Writer, PR = ctx.Prompts;
var data = JSON.parse(fs.readFileSync(FILE, 'utf8')); var rows = Array.isArray(data) ? data : (data.examples || data.pilot || []);
var fails = 0, warns = 0;
function F(m) { fails++; console.log('  FAIL  ' + m); }
function A(m) { warns++; console.log('  WARN  ' + m); }
function norm(t) { return String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean); }
function longestRun(text, src) {
  var tw = norm(text), qw = norm(src), best = 0, at = '';
  for (var i = 0; i < tw.length; i++) for (var j = 0; j < qw.length; j++) { var k = 0; while (tw[i + k] && tw[i + k] === qw[j + k]) k++; if (k > best) { best = k; at = tw.slice(i, i + k).join(' '); } }
  return { n: best, at: at };
}
var LINK = /^(however|moreover|furthermore|in addition|additionally|also|but|and|so|because|although|while|whereas|therefore|thus|i believe|i think|personally|in my opinion)\b/i;
var BY = /^by\b/i, ING = /^[a-z]+ing\b/i;
function shape(key, v) {
  /* bank display form ("The urgent need … creates.") is tidied by the engine: drop the stop, lower the first letter of NPs */
  var t = String(v || '').trim().replace(/[.]$/, ''), out = [];
  if (/^(core|facetA|facetB|exA|exB)$/.test(key)) t = t.replace(/^([A-Z])(?=[a-z])/, function (m) { return m.toLowerCase(); });
  if (!t) return ['empty'];
  if (/^(core|facetA|facetB|exA|exB)$/.test(key)) {
    if (ING.test(t) && !/^(the|a|an)\b/i.test(t) && key === 'core') out.push('core starts with a gerund');
    if (/\b(is|are|was|were|has|have|will|can|should|must)\b/i.test(t.split(/\b(that|which|who|where|when)\b/i)[0]) && !/^(the|a|an|how|whether)\b/i.test(t)) out.push('noun phrase looks like a clause');
    if (/^(in many|many cities|research shows)/i.test(t)) out.push('over-generalised example');
    if (/\d/.test(t) && /^ex/.test(key)) out.push('number in example (statistic?)');
  }
  if (/^mech/.test(key)) { if (BY.test(t)) out.push('mechanism starts with "by"'); if (!ING.test(t)) out.push('mechanism is not an -ing phrase'); }
  if (/^(nuanceA|nuanceB|position|rationale)$/.test(key)) { if (LINK.test(t)) out.push('clause starts with a linker / "I believe" / "because"'); if (/^[A-Z]/.test(t) && !/^(I|Thailand|Bangkok)\b/.test(t)) out.push('clause starts with a capital (frame supplies it)'); }
  return out;
}
var byBand = {};
rows.forEach(function (r) {
  var p = PR.get(r.promptId); var tag = r.promptId + ' · Band ' + r.band;
  console.log(tag);
  if (!p) { F(tag + ': unknown prompt'); return; }
  var vars = r.vars || {};
  if (!r.direction) F(tag + ': no direction field');
  else tag += ' · ' + r.direction;
  Object.keys(vars).forEach(function (k) { shape(k, vars[k]).forEach(function (m) { F(tag + ' ' + k + ': ' + m + ' — "' + vars[k] + '"'); }); });
  ['core', 'facetA', 'mechA', 'exA', 'nuanceA', 'facetB', 'mechB', 'exB', 'nuanceB', 'position', 'rationale'].forEach(function (k) { if (!vars[k]) F(tag + ': missing ' + k); });
  var text = r.essay || ''; if (!text) { F(tag + ': no essay'); return; }
  if (/\b(by by|However, however|because because)\b/i.test(text)) F(tag + ': doubled linker at a join');
  var paras = W.paragraphs(text), n = W.words(text);
  if (paras.length !== 4) F(tag + ': ' + paras.length + ' paragraphs');
  if (n < 250) F(tag + ': ' + n + ' words'); else if (n < 260 || n > 290) A(tag + ': ' + n + ' words (aim 260–290)');
  var share = r.band === 6 ? 0.5 : 0.4;
  var pre = W.preflight(text, p, { share: share, practice: true });
  pre.rows.forEach(function (row) { if (row.status === 'bad') F(tag + ': Ward red ' + row.id + ' — ' + row.note); else if (row.status === 'warn') A(tag + ': Ward amber ' + row.id + ' — ' + row.note); });
  var run = longestRun(text, p.text); if (run.n >= 8) F(tag + ': copied run of ' + run.n + ' words: "' + run.at + '"');
  var p1 = W.sentences(paras[0]), th = W.checkThesis(p1[p1.length - 1], {}); if (!th.ok) A(tag + ': checkThesis on last P1 sentence: ' + (th.notes || []).join(' '));
  [1, 2].forEach(function (i) { if (!paras[i]) return; var cb = W.checkBody(paras[i], {}); if (!cb.ok) A(tag + ': checkBody P' + (i + 1) + ': ' + cb.notes.join(' ')); });
  // position restated in fresh words: overlap of P4 with the P1 position
  if (vars.position && paras[3] && paras[3].indexOf(vars.position) >= 0 && paras[0].indexOf(vars.position) >= 0) A(tag + ': Position repeated word for word in P1 and P4');
  // sentence-opening variety (Band 8 repeated patterns)
  var sents = W.sentences(text), heads = {}; sents.forEach(function (s) { var h = norm(s).slice(0, 2).join(' '); heads[h] = (heads[h] || 0) + 1; });
  Object.keys(heads).forEach(function (h) { if (heads[h] >= 3) A(tag + ': ' + heads[h] + ' sentences open "' + h + '…"'); });
  var lw = W.words(text) ? (text.match(/\b[A-Za-z]{9,}\b/g) || []).length / n : 0;
  console.log('    ' + n + ' words · paras ' + paras.map(function (x) { return W.words(x); }).join('/') + ' · ' + pre.summary + ' · long words ' + Math.round(lw * 100) + '% · ratio ' + (pre.ratio != null ? pre.ratio : '?'));
  (byBand[r.band] = byBand[r.band] || []).push(lw);
  if (SHOW) console.log('\n' + text + '\n');
});
Object.keys(byBand).forEach(function (b) { var a = byBand[b]; console.log('Band ' + b + ' mean long-word % ' + Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length * 100)); });
var dirs = {}; rows.forEach(function (r) { if (r.band === 7) (dirs[r.promptId] = dirs[r.promptId] || {})[r.direction] = 1; });
if (!Object.keys(dirs).some(function (k) { return Object.keys(dirs[k]).length >= 2; })) F('no prompt is worked in two directions at Band 7');
console.log('\ncheck-pilot: ' + rows.length + ' essays · ' + fails + ' fail · ' + warns + ' warn');
process.exit(fails ? 1 : 0);
