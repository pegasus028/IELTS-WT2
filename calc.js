/* ===========================================================================
   QUILLMOOR ACADEMY · THE SCRIPTORIUM — calc.js  (29 Nov 2026)
   The Calculating Engine: a mode of the Scriptorium in which a student runs
   the Task 2 program (calc-engine.js) by hand. For one prompt, a band target
   (6 / 7 / 8) and a direction she chooses, she fills the 11 variables (and
   the three short forms the frames need), one decision at a time:
     ASK (the card title) · LOOK (the part of the prompt that lights up) ·
     THINK (the signal and the rule) · WRITE (the value)
   Guidance levels, as in the Scriptorium:
     High    every step is multiple choice; a wrong option greys out and
             shows its hint; the rule, the ready words and the signal show
     Medium  THINK steps multiple choice; WRITE steps typed, checked by rule
             (Calc.checkValue), then by the AI check (lab.guideCheck) on the
             variable steps; hint, then rule, then "Show the program's
             answer"; "Keep mine" after a near miss
     Low     all 14 slots on one page with LOOK and the rule for each; "Run
             the program"; fix and run again
     Exam    14 empty slots, no signals, a soft 5-minute clock, one run
   At the end: her values beside the program's, the essay her values compile
   to (with the Ten Wards), the program's essay at Band 6, 7 and 8 with the
   slots marked, "what the band changes" on this prompt, and "Now write it
   yourself", which opens the Scriptorium at Low guidance with her plan.
   Merits on the first finish at >= 60 %: High 25, Medium 50, Low 60, Exam 80.
   Saved in p.calc. The data file calc-content.js loads on first use.
   Plain ES5.
   =========================================================================== */
(function (global) {
  'use strict';
  var H = null, EL = null, R = null, clock = null;
  var XP = { high: 25, medium: 50, low: 60, exam: 80 };
  var CONTENT_SRC = 'calc-content.js?v=20261129a';
  var LEVELS = [
    { id: 'high', name: 'High', note: 'Every step is a choice. A wrong choice greys out and shows a hint. The rule, the ready words and the signal are on the card.' },
    { id: 'medium', name: 'Medium', note: 'You choose the THINK answers, then type each value. The program checks it by rule, then the AI check reads its meaning.' },
    { id: 'low', name: 'Low', note: 'All 14 slots on one page, with where to look and the rule for each. Run the program, fix, run again.' },
    { id: 'exam', name: 'Exam', note: '14 empty slots, no signals, five minutes (the decode time in the exam). One run.' }
  ];
  /* WRITE steps: which part of the prompt lights up */
  var LOOKKEY = { position: 'instruction', core: 'sides', facetA: 'sideA', facetB: 'sideB', shortA: 'sideA', shortB: 'sideB', nuanceA: 'sideA', nuanceB: 'sideB', mechA: 'sideA', mechB: 'sideB', exA: 'sideA', exB: 'sideB', positionR: 'instruction', rationale: 'instruction' };
  var LOOKNAME = { sides: 'both sides of the prompt: the Core Topic must cover them all', instruction: 'the last sentence (the instruction)', absolute: 'the strong words in the views', actor: 'who the prompt says should act', sideA: 'the first side of the prompt', sideB: 'the second side of the prompt' };
  var STORY = {
    title: 'The Calculating Engine',
    text: [
      'Behind the last desk of the Scriptorium stands a machine you have never noticed: brass wheels, a row of levers and a slot for one sheet of paper. Professor Ada Weaver wipes the dust from its name plate. THE CALCULATING ENGINE.',
      '‘A student built it long ago,’ she says. ‘She was tired of essays that wandered, so she wrote the essay as a program.’ Weaver feeds in a prompt. The wheels turn. A card drops out: TYPE: DISCUSS. Then another: STRONG WORD: “wherever”.',
      '‘It cannot think of ideas,’ Weaver says. ‘Ideas are yours. It reads only what you can see in the prompt. Then, for each slot, it decides the job, the shape and the words, and it checks the result. Ask, look, think, write. Eleven times.’',
      'Juno leans closer. ‘So it’s a recipe.’ ‘A program,’ says Weaver. ‘A recipe does not ask which way you want to go. This one does, and then it follows you. Today you run it by hand.’'
    ]
  };

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function K() { return global.Calc; }
  function C() { return global.CONTENT || {}; }
  function prompt(id) { var P = C().PROMPTS || []; for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function prof() { return H && H.p; }
  function saved() { var p = prof(); if (!p) return { runs: {} }; p.calc = p.calc || { runs: {}, pick: null, story: false }; p.calc.runs = p.calc.runs || {}; return p.calc; }
  function bandOfLevel() { var c = (prof() && (prof().scrCefr || prof().tier)) || 'B2'; return /C1|C2/.test(c) ? 8 : /B1|A2|A1/.test(c) ? 6 : 7; }
  function seed(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
  function arrange(st) {
    var opts = [{ t: st.ok, ok: true }].concat(st.wrong.map(function (w) { return { t: w[0], hint: w[1] }; }));
    var right = opts.shift(), rest = opts.sort(function (a, b) { return seed(a.t) - seed(b.t); });
    rest.splice(st.place % (rest.length + 1), 0, right);
    return rest;
  }
  function loadContent(cb) {
    if (global.CALC_CONTENT) return cb(true);
    var s = document.createElement('script'); s.src = CONTENT_SRC;
    s.onload = function () { cb(!!global.CALC_CONTENT); }; s.onerror = function () { cb(false); };
    document.head.appendChild(s);
  }
  function capFirst(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ------------------------------------------------------------ landing */
  function landing() {
    stopClock();
    var o = saved(), pick = o.pick || {}, ids = K().prompts();
    var five = (H && H.coreSet ? H.coreSet() : []) || [];
    ids.sort(function (a, b) { return (a === 'p-cars-city' ? -2 : five.indexOf(a) < 0 ? 99 : five.indexOf(a)) - (b === 'p-cars-city' ? -2 : five.indexOf(b) < 0 ? 99 : five.indexOf(b)); });
    var band = pick.band || bandOfLevel(), lvl = pick.level || 'high', pid = pick.pid && ids.indexOf(pick.pid) >= 0 ? pick.pid : ids[0];
    var h = '';
    h += '<div class="card cv-story' + (o.story ? ' folded' : '') + '"><p class="kicker">Story</p><h3>' + esc(STORY.title) + '</h3><div class="cv-story-t">' + STORY.text.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
      (o.story ? '<button type="button" class="btn sm ghost" id="cv-story-open">Read the story again</button>' : '<button type="button" class="btn sm" id="cv-story-ok">Start the Engine</button>') + '</div>';
    h += '<div class="card cv-how" aria-label="How the program works"><p class="kicker">PROGRAM WriteTask2(prompt, band, direction)</p><div class="cv-flow">' +
      ['<b>Input</b><span>the background · the views or the statement · the instruction</span>', '<b>Signals</b><span>type · parts and plurals · strong words · who acts · domain</span>', '<b>Direction</b><span>your choice: which side wins, or on what terms</span>', '<b>Rules</b><span>slot job · shape · the words for your band · the never list</span>', '<b>11 variables</b><span>+ two short facets + the Position restated</span>', '<b>Essay</b><span>four paragraphs, checked by the Ten Wards</span>'].map(function (x, i) { return '<div class="cv-node n' + i + '">' + x + '</div>'; }).join('<i aria-hidden="true">→</i>') +
      '</div><p class="tiny">Each slot is one turn of the loop: <b>Ask</b> (what does the slot need?) → <b>Look</b> (one place in the prompt) → <b>Think</b> (the signal and the rule) → <b>Write</b> (the words for your band).</p></div>';
    h += '<div class="card cv-pick"><h3>1 · Choose a prompt</h3><div class="cv-prompts">' + ids.map(function (id) {
      var p = prompt(id), done = Object.keys(o.runs).filter(function (k) { return k.indexOf(id + '|') === 0; }).length;
      return '<button type="button" class="cv-pr' + (id === pid ? ' on' : '') + '" data-pid="' + id + '"><b>' + esc(p.title) + '</b><small>' + esc((C().TYPES[p.type] || {}).name || p.type) + (five.indexOf(id) >= 0 ? ' · your five' : id === 'p-cars-city' ? ' · start here' : '') + (done ? ' · ' + done + ' run' + (done > 1 ? 's' : '') : '') + '</small></button>';
    }).join('') + '</div><p class="tiny">' + ids.length + ' prompts are ready for the Engine. The other ' + Math.max(0, (C().PROMPTS || []).length - ids.length) + ' are coming.</p></div>';
    h += '<div class="cv-two"><div class="card"><h3>2 · Your band target</h3>' + [6, 7, 8].map(function (b) {
      var I = K().BAND_INFO[b];
      return '<label class="cv-radio"><input type="radio" name="cv-band" value="' + b + '"' + (b === band ? ' checked' : '') + '><span><b>' + I.name + ' · ' + I.short + '</b><small>' + esc(I.note) + '</small></span></label>';
    }).join('') + '</div><div class="card"><h3>3 · Guidance</h3>' + LEVELS.map(function (l) {
      return '<label class="cv-radio"><input type="radio" name="cv-level" value="' + l.id + '"' + (l.id === lvl ? ' checked' : '') + '><span><b>' + l.name + (l.id === 'high' ? ' · half merits' : '') + '</b><small>' + esc(l.note) + '</small></span></label>';
    }).join('') + '</div></div><div class="cv-go"><button type="button" class="btn primary" id="cv-start">Run the program →</button></div>';
    EL.innerHTML = '<div class="cv-land">' + h + '</div>';
    var so = $('#cv-story-ok', EL); if (so) so.addEventListener('click', function () { saved().story = true; if (H.syncSoon) H.syncSoon(); landing(); });
    var sa = $('#cv-story-open', EL); if (sa) sa.addEventListener('click', function () { $('.cv-story', EL).classList.remove('folded'); sa.classList.add('hidden'); });
    $$('.cv-pr', EL).forEach(function (b) { b.addEventListener('click', function () { $$('.cv-pr', EL).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); pid = b.dataset.pid; }); });
    $('#cv-start', EL).addEventListener('click', function () {
      band = +($('input[name=cv-band]:checked', EL) || {}).value || 7; lvl = ($('input[name=cv-level]:checked', EL) || {}).value || 'high';
      saved().pick = { pid: pid, band: band, level: lvl };
      start(pid, band, lvl);
    });
  }

  /* ---------------------------------------------------------------- run */
  function start(pid, band, level) {
    var ts = document.getElementById('toast-slot'); if (ts) ts.innerHTML = '';
    var p = prompt(pid), dir = K().defaultDirection(p, band);
    R = { pid: pid, p: p, band: band, level: level, dir: dir, sig: K().signals(p), steps: K().steps(p, band, dir), i: 0, wrong: 0, first: 0, asked: 0, vars: {}, status: {}, t0: Date.now(), runs: 0, done: false, ai: 0 };
    if (level === 'low' || level === 'exam') return sheet();
    frame(); step();
  }
  function header() {
    var lv = LEVELS.filter(function (l) { return l.id === R.level; })[0].name;
    return '<div class="cv-top"><button type="button" class="cv-x" id="cv-leave" aria-label="Leave">✕</button><b>' + esc(R.p.title) + '</b><span class="pill">Band ' + R.band + ' target</span><span class="pill">' + lv + ' guidance</span>' +
      '<span class="cv-prog" id="cv-prog"></span><span class="cv-wrong" id="cv-wrong" title="Wrong choices">✗ 0</span><span class="cv-clock" id="cv-clock">0:00</span></div>';
  }
  /* the prompt, with the parts the LOOK step lights up */
  function promptHtml() {
    var s = R.sig, html = '';
    K().sentences(R.p.text).forEach(function (sen) {
      var cls = [];
      if (s.instruction.indexOf(sen.trim()) >= 0) cls.push('lk-instruction');
      var ci = s.claims.indexOf(sen); if (ci === 0) cls.push('lk-sideA'); if (ci === 1) cls.push('lk-sideB');
      if (ci < 0 && !cls.length && s.claims.length < 2) cls.push(s.claims.length === 0 ? 'lk-sideA lk-sideB' : 'lk-sideB');
      var t = esc(sen);
      s.absolute.words.forEach(function (w) { t = t.replace(new RegExp('\\b(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\b', 'gi'), '<span class="lk-w lk-absolute">$1</span>'); });
      (s.actors.named || []).forEach(function (w) { t = t.replace(new RegExp('\\b(' + w + ')\\b', 'gi'), '<span class="lk-w lk-actor">$1</span>'); });
      html += '<span class="cv-sen ' + cls.join(' ') + '">' + t + '</span> ';
    });
    return '<div class="cv-prompt card" id="cv-prompt"><p class="kicker">The prompt</p><p class="cv-ptext">' + html + '</p><div class="cv-look" id="cv-look"></div></div>';
  }
  var COLS = [['P1 · Introduction', ['core', 'shortA', 'shortB', 'position']], ['P2 · Body A', ['facetA', 'mechA', 'exA', 'nuanceA']], ['P3 · Body B', ['facetB', 'mechB', 'exB', 'nuanceB']], ['P4 · Conclusion', ['positionR', 'rationale']]];
  function slotOf(k) { return K().SLOTS.filter(function (s) { return s.key === k; })[0]; }
  function register(editable) {
    return '<div class="cv-reg" id="cv-reg">' + COLS.map(function (c) {
      return '<div class="cv-col"><p class="kicker">' + c[0] + '</p>' + c[1].map(function (k) {
        var s = slotOf(k), st = stepOf(k);
        if (editable) {
          return '<div class="cv-cell slot" data-k="' + k + '"><label for="cv-in-' + k + '"><b>[' + esc(s.name) + ']</b>' + (R.level === 'low' ? '<em>' + esc(s.ask) + '</em>' : '') + '</label>' +
            (R.level === 'low' ? '<div class="cv-mini"><span class="cv-lk">Look</span> ' + esc(s.look) + '<br><span class="cv-th">Rule</span> ' + esc(st ? st.signal : '') + '</div>' : '') +
            '<input id="cv-in-' + k + '" type="text" autocomplete="off" spellcheck="false" value="' + esc(R.vars[k] || '') + '"><div class="cv-note" id="cv-note-' + k + '"></div></div>';
        }
        return '<div class="cv-cell" data-k="' + k + '"><b>[' + esc(s.name) + ']</b><span id="cv-v-' + k + '">' + (R.vars[k] ? esc(R.vars[k]) : '—') + '</span></div>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function stepOf(k) { for (var i = 0; i < R.steps.length; i++) if (R.steps[i].key === k) return R.steps[i]; return null; }
  function frame() {
    EL.innerHTML = '<div class="cv">' + header() + register(false) + '<div class="cv-main">' + promptHtml() + '<div class="cv-side"><div class="gd-q cv-q" id="cv-q"></div></div></div></div>';
    wireTop();
  }
  function wireTop() {
    $('#cv-leave', EL).addEventListener('click', function () { if (!R.done && !confirm('Leave the program? This run will not be saved.')) return; R = null; landing(); });
    startClock();
  }
  function startClock() {
    stopClock();
    clock = setInterval(function () {
      if (!R || !EL) return stopClock();
      var el = $('#cv-clock', EL); if (!el) return;
      var s = Math.floor((Date.now() - R.t0) / 1000);
      if (R.level === 'exam') { var left = 300 - s; el.textContent = (left < 0 ? '+' : '') + Math.floor(Math.abs(left) / 60) + ':' + ('0' + Math.abs(left) % 60).slice(-2); el.classList.toggle('over', left < 0); }
      else el.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2);
    }, 1000);
  }
  function stopClock() { if (clock) clearInterval(clock); clock = null; }
  function setLook(at) {
    var f = $('#cv-prompt', EL); if (!f) return;
    var map = { instruction: 'instruction', absolute: 'absolute', actor: 'actor', sideA: 'sideA', sideB: 'sideB', sides: 'sides', mechA: 'sideA', mechB: 'sideB' };
    var k = map[at] || ''; f.setAttribute('data-look', k);
    var l = $('#cv-look', EL); if (l) l.innerHTML = k ? '<span class="cv-lk">Look</span> ' + esc(LOOKNAME[k]) : (at ? '<span class="cv-lk">Look</span> ' + esc(at) : '');
  }
  function paintReg() {
    K().SLOTS.forEach(function (d) { var el = $('#cv-v-' + d.key, EL); if (el) el.textContent = R.vars[d.key] || '—'; });
    var cur = R.steps[R.i];
    $$('.cv-cell', EL).forEach(function (c) { c.classList.toggle('now', !!(cur && cur.key === c.dataset.k)); c.classList.toggle('done', !!R.vars[c.dataset.k]); });
    var nowc = $('.cv-cell.now', EL);
    if (nowc && nowc.scrollIntoView && global.innerWidth < 900) try { nowc.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {}
    var pg = $('#cv-prog', EL); if (pg) pg.textContent = Object.keys(R.vars).length + ' of 14 slots';
    var w = $('#cv-wrong', EL); if (w) w.textContent = '✗ ' + R.wrong;
  }
  function chooseDir(id) {
    R.dir = id;
    var fresh = K().steps(R.p, R.band, id);
    R.steps = R.steps.slice(0, R.i + 1).concat(fresh.slice(R.i + 1));
  }
  function step() {
    if (R.i >= R.steps.length) return finish();
    var st = R.steps[R.i], q = $('#cv-q', EL), high = R.level === 'high', typed = R.level === 'medium' && st.kind === 'write';
    setLook(LOOKKEY[st.key] || st.look); paintReg();
    var kind = st.kind === 'write' ? 'WRITE' : st.kind === 'choice' ? 'CHOOSE' : 'THINK';
    var h = '<p class="kicker"><span class="cv-k ' + st.kind + '">' + kind + '</span> ' + esc(st.fn || '') + ' · ' + esc(st.label) + '</p><h3 class="gd-ask">' + esc(st.ask) + '</h3>';
    if (high || st.kind !== 'write') h += '<div class="cv-rule"><span class="cv-th">Rule</span> ' + esc(st.rule) + '</div>';
    if (st.kind === 'write' && high && st.words && st.words.length) h += '<div class="cv-words"><span class="cv-wd">Ready words</span> ' + st.words.map(function (w) { return '<i>' + esc(w) + '</i>'; }).join(' ') + (st.grammar ? '<br><span class="cv-wd">Grammar</span> ' + esc(st.grammar) : '') + '</div>';
    if (st.signal && (high || st.kind !== 'write')) h += '<div class="cv-sig"><span class="cv-sg">Signal</span> ' + esc(st.signal) + '</div>';
    if (st.kind === 'choice') {
      h += '<div class="gd-opts" role="group" aria-label="Choose your direction">' + st.choices.map(function (c, i) { return '<button type="button" class="gd-opt cv-dir" data-c="' + i + '"' + (c.ready ? '' : ' disabled') + '><b>' + esc(c.name) + '</b><small>' + esc(c.ready ? c.note : 'Not built for this prompt and band yet.') + '</small></button>'; }).join('') +
        st.wrong.map(function (w, i) { return '<button type="button" class="gd-opt cv-nodir" data-w="' + i + '"><b>' + esc(w[0]) + '</b></button>'; }).join('') + '</div>';
    } else if (!typed) {
      h += '<div class="gd-opts" role="group" aria-label="Choose one">' + arrange(st).map(function (o, i) { return '<button type="button" class="gd-opt" data-i="' + i + '">' + esc(o.t) + '</button>'; }).join('') + '</div>';
    } else {
      h += '<label class="cv-shape" for="cv-in">Type: ' + esc(st.signal.replace(/^shape = /, '')) + '</label><input id="cv-in" class="cv-in" type="text" autocomplete="off" spellcheck="false"><div class="cv-btns"><button type="button" class="btn primary" id="cv-commit">Commit</button><button type="button" class="btn ghost hidden" id="cv-keep">Keep mine</button><button type="button" class="btn ghost hidden" id="cv-show">Show the program\'s answer</button></div>';
    }
    h += '<div class="gd-hint hidden" id="cv-hint" role="status"></div>';
    q.innerHTML = h;
    var misses = 0;
    if (st.kind === 'choice') {
      $$('.cv-dir', q).forEach(function (b) {
        b.addEventListener('click', function () {
          var c = st.choices[+b.dataset.c]; if (!c.ready) return;
          b.classList.add('right'); $$('.gd-opt', q).forEach(function (x) { x.disabled = true; });
          chooseDir(c.id); hint(q, 'Your direction', c.name + '. The program follows it from here.', true);
          setTimeout(function () { R.i++; step(); }, 900);
        });
      });
      $$('.cv-nodir', q).forEach(function (b) { b.addEventListener('click', function () { R.wrong++; b.classList.add('off'); b.disabled = true; hint(q, 'Not a direction', st.wrong[+b.dataset.w][1]); paintReg(); }); });
      return;
    }
    R.asked++;
    if (!typed) {
      var opts = arrange(st);
      $$('.gd-opt', q).forEach(function (b) {
        b.addEventListener('click', function () {
          var o = opts[+b.dataset.i];
          if (o.ok) {
            b.classList.add('right'); $$('.gd-opt', q).forEach(function (x) { x.disabled = true; });
            if (!misses) R.first++;
            if (st.kind === 'write') { R.vars[st.key] = st.ok; R.status[st.key] = misses ? 'near' : 'ok'; }
            hint(q, '', '');
            setTimeout(function () { R.i++; step(); }, 650);
          } else {
            misses++; R.wrong++; b.classList.add('off'); b.disabled = true;
            hint(q, 'Not this one', o.hint); paintReg();
          }
        });
      });
      var f0 = $('.gd-opt', q); if (f0 && global.innerWidth > 720) try { f0.focus({ preventScroll: true }); } catch (e) {}
      return;
    }
    /* Medium: typed WRITE step */
    var inp = $('#cv-in', q), btn = $('#cv-commit', q), busy = false;
    try { inp.focus({ preventScroll: true }); } catch (e) {}
    function accept(val, note, how) {
      if (!misses) R.first++;
      R.vars[st.key] = val; R.status[st.key] = 'ok';
      hint(q, 'Accepted', note || 'Every rule holds.', true);
      setTimeout(function () { R.i++; step(); }, 900);
    }
    function revise(r, extra) {
      misses++; R.wrong++; paintReg();
      var msg = esc(r.note) + (extra ? '<br><em>' + esc(extra) + '</em>' : '') + (misses >= 2 ? '<br><em>Rule: ' + esc(st.rule) + '</em>' : '');
      hint(q, r.status === 'near' ? 'Nearly' : 'Not yet', msg, false, true);
      if (r.status !== 'bad') $('#cv-keep', q).classList.remove('hidden');
      if (misses >= 2) $('#cv-show', q).classList.remove('hidden');
    }
    function commit() {
      if (busy) return;
      var val = inp.value.trim(); if (!val) return;
      var r = K().checkValue(R.p, R.band, R.dir, st.key, val, R.vars);
      if (r.status !== 'ok') return revise(r);
      if (!r.ai || !H || !H.guideCheck) return accept(val, r.note);
      busy = true; btn.disabled = true; btn.textContent = 'Checking…'; inp.readOnly = true;
      var settled = false, was = R.i;
      var settle = function (a) {
        if (settled || !R || R.i !== was) return; settled = true;
        busy = false; btn.disabled = false; btn.textContent = 'Commit'; inp.readOnly = false;
        if (a && a.ok && a.verdict === 'accept') { R.ai++; return accept(val, 'The rules hold, and the AI check agrees with the meaning.'); }
        if (a && a.ok && a.verdict === 'revise') { var hh = String(a.hint || ''); if (st.ok.length >= 5 && hh.toLowerCase().indexOf(st.ok.toLowerCase()) >= 0) hh = 'Check what this slot must do for your plan.'; return revise({ status: 'near', note: hh || 'Check the meaning against your plan.' }, 'From the AI check. If you are sure of your answer, you may keep it.'); }
        accept(val, r.note);
      };
      var pr = null;
      try { pr = H.guideCheck({ promptId: R.pid, stepId: 'calc-' + st.key + '-' + R.band, section: slotOf(st.key).para.split(' ')[0] === 'P1' ? 'introduction' : slotOf(st.key).para.indexOf('P4') === 0 ? 'conclusion' : 'body', ask: st.ask + ' (IELTS Band ' + R.band + ' target)', expect: st.ok, soFar: soFar(st.key), entry: val }); } catch (e) { pr = null; }
      if (!pr || typeof pr.then !== 'function') return settle(null);
      setTimeout(function () { settle(null); }, 12000);
      pr.then(settle, function () { settle(null); });
    }
    btn.addEventListener('click', commit);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') commit(); });
    $('#cv-keep', q).addEventListener('click', function () { R.vars[st.key] = inp.value.trim(); R.status[st.key] = 'near'; R.i++; step(); });
    $('#cv-show', q).addEventListener('click', function () { inp.value = st.ok; R.vars[st.key] = st.ok; R.status[st.key] = 'shown'; hint(q, 'The program wrote', esc(st.ok), true); setTimeout(function () { R.i++; step(); }, 1400); });
  }
  /* the paragraph built so far, for the AI check */
  function soFar(key) {
    var c = K().compile(R.p, R.band, R.dir, R.vars), sl = slotOf(key), i = sl.para.indexOf('P4') === 0 ? 3 : sl.para.indexOf('P3') === 0 ? 2 : sl.para.indexOf('P2') === 0 ? 1 : 0;
    return c ? c.paras[i] : '';
  }
  function hint(q, title, text, good, raw) {
    var hb = $('#cv-hint', q); if (!hb) return;
    if (!text) { hb.classList.add('hidden'); return; }
    hb.className = 'gd-hint' + (good ? ' cv-good' : '');
    hb.innerHTML = '<b>' + esc(title) + '</b><span>' + (raw || good ? text : esc(text)) + '</span>';
    if (hb.scrollIntoView && global.innerWidth < 900) try { hb.scrollIntoView({ block: 'nearest' }); } catch (e) {}
  }

  /* ------------------------------------------------- Low / Exam: one sheet */
  function sheet() {
    var dirs = K().directions(R.p).filter(function (d) { return d.ready[R.band]; });
    EL.innerHTML = '<div class="cv">' + header() + '<div class="cv-main sheet">' + promptHtml() + '<div class="cv-side"><div class="card cv-sheet"><h3>' + (R.level === 'exam' ? 'Fill all 14 slots. One run, no hints.' : 'Fill the 14 slots, then run the program.') + '</h3>' +
      (dirs.length > 1 ? '<p class="cv-dirpick"><b>Your direction</b> ' + dirs.map(function (d) { return '<label><input type="radio" name="cv-dir" value="' + d.id + '"' + (d.id === R.dir ? ' checked' : '') + '> ' + esc(d.name) + '</label>'; }).join(' ') + '</p>' : '<p class="tiny">Direction: ' + esc((dirs[0] || {}).name || '') + '</p>') +
      register(true) + '<div class="cv-btns"><button type="button" class="btn primary" id="cv-run">Run the program</button>' + (R.level === 'low' ? '<button type="button" class="btn ghost hidden" id="cv-fin">Finish</button>' : '') + '</div><div class="gd-hint hidden" id="cv-hint" role="status"></div></div></div></div></div>';
    wireTop();
    $('#cv-prog', EL).textContent = '14 slots';
    $$('input[name=cv-dir]', EL).forEach(function (r) { r.addEventListener('change', function () { R.dir = r.value; R.steps = K().steps(R.p, R.band, R.dir); }); });
    $$('.slot input', EL).forEach(function (inp) { inp.addEventListener('focus', function () { if (R.level === 'low') { var st = stepOf(inp.id.replace('cv-in-', '')); setLook(st ? st.look : ''); } }); });
    $('#cv-run', EL).addEventListener('click', runSheet);
    var fin = $('#cv-fin', EL); if (fin) fin.addEventListener('click', finish);
  }
  function runSheet() {
    R.runs++;
    var keys = K().SLOTS.map(function (s) { return s.key; }), okN = 0;
    keys.forEach(function (k) { var el = $('#cv-in-' + k, EL); R.vars[k] = el && el.value ? el.value.trim() : ''; });
    keys.forEach(function (k) {
      var r = R.vars[k] ? K().checkValue(R.p, R.band, R.dir, k, R.vars[k], R.vars) : { status: 'bad', note: 'Empty.' };
      R.status[k] = r.status === 'none' ? 'bad' : r.status;
      if (R.status[k] === 'ok') okN++;
      var n = $('#cv-note-' + k, EL), cell = $('.cv-cell[data-k="' + k + '"]', EL);
      cell.classList.remove('ok', 'near', 'bad'); cell.classList.add(R.status[k]);
      if (n) n.textContent = R.level === 'exam' ? '' : (R.status[k] === 'ok' ? '✓ ' : R.status[k] === 'near' ? '≈ ' : '✗ ') + (r.note || '');
    });
    if (R.runs === 1) R.first = okN;
    if (R.level === 'exam') return finish();
    var q = $('.cv-sheet', EL);
    hint(q, okN === 14 ? 'All 14 pass' : okN + ' of 14 pass', okN === 14 ? 'The program compiles. Press Finish.' : 'Fix the ✗ and ≈ slots and run again. Each note names the kind of thing that is wrong.', okN === 14);
    $('#cv-fin', EL).classList.remove('hidden');
  }

  /* ------------------------------------------------------------- finish */
  function marked(text, vals) {
    var t = esc(text);
    K().SLOTS.forEach(function (s) {
      var v = vals[s.key]; if (!v) return;
      var e = esc(K().readyValue(v, s.key)), i = t.toLowerCase().indexOf(e.toLowerCase());
      if (i >= 0 && e.length > 2) t = t.slice(0, i) + '<mark class="cv-slot" title="' + esc(s.name) + '">' + t.slice(i, i + e.length) + '</mark>' + t.slice(i + e.length);
    });
    return t;
  }
  function finish() {
    stopClock();
    R.done = true;
    var total = R.level === 'low' || R.level === 'exam' ? 14 : R.asked, pct = total ? Math.round(100 * R.first / total) : 0;
    var key = R.pid + '|' + R.band + '|' + R.dir + '|' + R.level, o = saved(), prev = o.runs[key], gain = 0;
    if (!prev && pct >= 60) gain = XP[R.level] || 0;
    o.runs[key] = { best: Math.max(pct, prev ? prev.best : 0), n: (prev ? prev.n : 0) + 1, at: new Date().toISOString(), secs: Math.round((Date.now() - R.t0) / 1000) };
    var p = prof(); if (p && gain) p.xp = (p.xp || 0) + gain;
    try { if (H.paintHeader) H.paintHeader(); if (H.syncSoon) H.syncSoon(); } catch (e) {}
    var D = K().derive(R.p, R.band, R.dir), prog = D.vars;
    var rows = K().SLOTS.map(function (d) {
      var mine = R.vars[d.key] || '', st = R.status[d.key] || (mine ? 'ok' : 'bad');
      return '<tr class="' + st + '"><th>[' + esc(d.name) + ']</th><td>' + esc(mine || '—') + '</td><td>' + esc(prog[d.key]) + '</td><td class="cv-mk">' + (st === 'ok' ? '✓' : st === 'near' ? '≈' : st === 'shown' ? '○' : '✗') + '</td></tr>';
    }).join('');
    var mineC = K().compile(R.p, R.band, R.dir, R.vars), pre = global.Writer ? global.Writer.preflight(mineC.text, R.p, { share: K().BAND_INFO[R.band].share, practice: true }) : null;
    var h = '<div class="cv">' + header() + '<div class="card result cv-res"><div class="score-ring" style="--p:' + pct + '"><i>' + pct + '%</i></div><h3>' + (pct >= 60 ? 'The program runs' : 'Run it again') + '</h3><p>' + (R.level === 'low' || R.level === 'exam' ? R.first + ' of 14 slots right on the first run' : R.first + ' of ' + total + ' decisions right first time') + ' · ' + R.wrong + ' wrong choice' + (R.wrong === 1 ? '' : 's') + (gain ? ' · +' + gain + ' merits' : prev ? ' · merits are earned once per prompt, band, direction and guidance' : '') + '.</p></div>';
    h += '<div class="card"><h3>Your slots and the program\'s (Band ' + R.band + ')</h3><div class="cv-tw"><table class="cv-tab"><thead><tr><th>Slot</th><th>You</th><th>The program</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
    h += '<div class="card"><h3>Your values, compiled</h3><div class="cv-rep">' + mineC.paras.map(function (t, i) { return '<p><span class="cv-pn">P' + (i + 1) + '</span>' + marked(t, R.vars) + '</p>'; }).join('') + '</div><p class="tiny">' + mineC.words + ' words' + (pre ? ' · The Ten Wards: ' + esc(pre.summary) : '') + '</p></div>';
    h += '<div class="card"><h3>The essay the program compiles</h3><p class="tiny">The marked words are the slots: the rest is frame. Switch the band to see what changes.</p><div class="cv-bands" role="tablist">' + [6, 7, 8].map(function (b) { var ok = !!K().run(R.p, b, bandDir(b)); return '<button type="button" role="tab" class="pill' + (b === R.band ? ' on' : '') + '" data-b="' + b + '"' + (ok ? '' : ' disabled') + '>Band ' + b + '</button>'; }).join('') + '</div><div id="cv-rep" class="cv-rep"></div></div>';
    h += '<div class="card"><h3>What the band changes on this prompt</h3><div class="cv-tw"><table class="cv-tab cv-diff"><thead><tr><th>Slot</th><th>Band 6</th><th>Band 7</th><th>Band 8</th></tr></thead><tbody>' + bandDiff() + '</tbody></table></div></div>';
    h += '<div class="cv-go"><button type="button" class="btn primary" id="cv-write">Now write it yourself →</button><button type="button" class="btn ghost" id="cv-again">Another run</button></div></div>';
    EL.innerHTML = h;
    $('#cv-leave', EL).addEventListener('click', function () { R = null; landing(); });
    $('#cv-clock', EL).textContent = Math.floor(o.runs[key].secs / 60) + ':' + ('0' + o.runs[key].secs % 60).slice(-2);
    $('#cv-prog', EL).textContent = 'Finished'; $('#cv-wrong', EL).textContent = '✗ ' + R.wrong;
    showRep(R.band);
    $$('.cv-bands button', EL).forEach(function (b) { b.addEventListener('click', function () { $$('.cv-bands button', EL).forEach(function (x) { x.classList.toggle('on', x === b); }); showRep(+b.dataset.b); }); });
    $('#cv-write', EL).addEventListener('click', function () {
      var pid = R.pid, v = {}; K().SLOTS.forEach(function (s) { if (s.n && R.vars[s.key]) v[s.key] = capFirst(R.vars[s.key]); });
      R = null; if (H.openWriterAt) H.openWriterAt(pid, v);
    });
    $('#cv-again', EL).addEventListener('click', function () { R = null; landing(); });
    if (gain && H.toast) H.toast('+' + gain + ' merits: the Engine runs on ' + R.p.title + '.');
  }
  /* her direction where that band has it; otherwise the prompt's default direction for that band (said under the essay) */
  function bandDir(b) { return K().run(R.p, b, R.dir) ? R.dir : K().defaultDirection(R.p, b); }
  function dirName(id) { var d = K().directions(R.p).filter(function (x) { return x.id === id; })[0]; return d ? d.name : id; }
  function showRep(b) {
    var dd = bandDir(b), c = K().compile(R.p, b, dd), D = K().derive(R.p, b, dd); if (!c) return;
    $('#cv-rep', EL).innerHTML = c.paras.map(function (t, i) { return '<p><span class="cv-pn">P' + (i + 1) + '</span>' + marked(t, D.vars) + '</p>'; }).join('') + '<p class="tiny">' + c.words + ' words · compiled by the Engine' + (dd !== R.dir ? ' in the direction "' + esc(dirName(dd)) + '" (yours is not built at Band ' + b + ' yet)' : '') + '. Use it to see how the program thinks, then write your own.</p>';
  }
  function bandDiff() {
    var d = {}; [6, 7, 8].forEach(function (b) { var x = K().derive(R.p, b, bandDir(b)); d[b] = x ? x.vars : {}; });
    return K().SLOTS.map(function (v) {
      var same = d[6][v.key] === d[7][v.key] && d[7][v.key] === d[8][v.key];
      return '<tr' + (same ? ' class="same"' : '') + '><th>[' + esc(v.name) + ']</th>' + [6, 7, 8].map(function (b) { return '<td>' + esc(d[b][v.key] || '—') + '</td>'; }).join('') + '</tr>';
    }).join('');
  }

  /* test hook (tools/calc-smoke.py sets window.__calcDebug): the current step */
  global.CalcRoomDebug = function () { return global.__calcDebug && R ? R.steps[R.i] || null : null; };
  global.CalcRoom = {
    mount: function (el, host) {
      EL = el; H = host;
      if (R && !R.done) { EL.innerHTML = ''; R.level === 'low' || R.level === 'exam' ? sheet() : (frame(), step()); return; }
      R = null;
      el.innerHTML = '<div class="card empty">Starting the Engine…</div>';
      loadContent(function (ok) {
        if (EL !== el) return;
        if (!ok || !global.Calc) { el.innerHTML = '<div class="card empty">The Engine did not load. Check the connection and open the Scriptorium again.</div>'; return; }
        landing();
      });
    },
    leave: function () { stopClock(); },
    running: function () { return !!(R && !R.done); }
  };
})(typeof window !== 'undefined' ? window : this);
