/* Weltblick · Módulo 1 · motor de la aplicación
   HTML/CSS/JS puros. Sin dependencias, sin CDN, sin fuentes externas. */
(function () {
  'use strict';

  var WB = window.WB;
  var DAYS = WB.days;
  var TH = WB.thresholds;
  var KEY = 'weltblick.m1.state.v1';
  var APP_VERSION = WB.meta.version;

  /* ───────── utilidades ───────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function norm(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .replace(/[.,!?;:¡¿"“”'’´`]/g, ' ')
      .replace(/[-–—/]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function words(s) { var n = norm(s); return n ? n.split(' ') : []; }
  /* dos respuestas son equivalentes si tienen las mismas palabras, en cualquier orden */
  function sameWords(a, b) {
    var wa = words(a), wb = words(b);
    if (!wa.length || !wb.length) return false;
    if (wa.length !== wb.length) return false;
    var sa = wa.slice().sort().join(' '), sb = wb.slice().sort().join(' ');
    return sa === sb;
  }
  function pct(ok, total) { return total ? Math.round((ok / total) * 100) : 0; }
  function nowISO() { return new Date().toISOString(); }

  /* ───────── iconos (SVG en línea, sin fuentes externas) ───────── */
  var ICON = {
    spk: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.2 8.4a5 5 0 010 7.2" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="15" cy="7" r="2.1" fill="currentColor"/><circle cx="9" cy="12" r="2.1" fill="currentColor"/><circle cx="15" cy="17" r="2.1" fill="currentColor"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M14.5 5l-7 7 7 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  function dayById(id) { for (var i = 0; i < DAYS.length; i++) if (DAYS[i].id === id) return DAYS[i]; return null; }

  /* ───────── voz (TTS del teléfono) ───────── */
  var synth = window.speechSynthesis || null;
  var voices = [];
  function loadVoices() { try { voices = synth ? synth.getVoices() || [] : []; } catch (e) { voices = []; } }
  if (synth) {
    loadVoices();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
    else synth.onvoiceschanged = loadVoices;
  }
  function germanVoice() {
    if (!voices.length) loadVoices();
    for (var i = 0; i < voices.length; i++) if (/^de/i.test(voices[i].lang || '')) return voices[i];
    return null;
  }
  function voiceStatus() {
    if (!synth) return { ok: false, msg: 'Este navegador no tiene voz integrada.' };
    if (germanVoice()) return { ok: true, msg: 'Voz alemana disponible: ' + germanVoice().name };
    return { ok: false, msg: 'No hay voz alemana instalada en este teléfono.' };
  }
  var warnedVoice = false;
  function speak(text, opts) {
    if (!synth) { toast('Este navegador no puede reproducir voz.'); return; }
    var v = germanVoice();
    if (!v && !warnedVoice) {
      warnedVoice = true;
      toast('Falta la voz alemana en este teléfono. Se instala en Ajustes → Idioma y entrada → Texto a voz.');
    }
    try { synth.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(String(text).replace(/\s+/g, ' ').trim());
    u.lang = 'de-DE';
    if (v) u.voice = v;
    u.rate = (opts && opts.rate) || 0.92;
    u.pitch = 1;
    try { synth.speak(u); } catch (e) {}
  }
  function stopSpeak() { try { synth && synth.cancel(); } catch (e) {} }

  /* ───────── reconocimiento de voz (opcional) ───────── */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  function listenOnce(cb, onend) {
    if (!SR) { toast('Este navegador no ofrece dictado por voz. Escribí la respuesta.'); return null; }
    var r = new SR();
    r.lang = 'de-DE';
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = function (ev) {
      var txt = ev.results[0][0].transcript || '';
      cb(txt);
    };
    r.onerror = function () { toast('No se pudo escuchar. Probá otra vez o escribí.'); };
    r.onend = function () { if (onend) onend(); };
    try { r.start(); } catch (e) { toast('El micrófono no está disponible.'); }
    return r;
  }

  /* ───────── avisos ───────── */
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 5200);
  }

  /* ───────── guardado: IndexedDB + copia en localStorage ───────── */
  var idb = null;
  var storageMode = 'memoria';
  function openDB() {
    return new Promise(function (resolve) {
      var done = false;
      var finish = function (db) { if (!done) { done = true; resolve(db); } };
      setTimeout(function () { finish(null); }, 2500);
      try {
        if (!window.indexedDB) return finish(null);
        var rq = indexedDB.open('weltblick', 1);
        rq.onupgradeneeded = function () {
          try { rq.result.createObjectStore('kv'); } catch (e) {}
        };
        rq.onsuccess = function () { finish(rq.result); };
        rq.onerror = function () { finish(null); };
        rq.onblocked = function () { finish(null); };
      } catch (e) { finish(null); }
    });
  }
  function idbPut(db, val) {
    return new Promise(function (resolve) {
      try {
        var tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(val, 'state');
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      } catch (e) { resolve(false); }
    });
  }
  function idbGet(db) {
    return new Promise(function (resolve) {
      try {
        var tx = db.transaction('kv', 'readonly');
        var rq = tx.objectStore('kv').get('state');
        rq.onsuccess = function () { resolve(rq.result || null); };
        rq.onerror = function () { resolve(null); };
      } catch (e) { resolve(null); }
    });
  }

  var state = null;
  var saveChain = Promise.resolve();
  function save() {
    state.updatedAt = nowISO();
    var json = JSON.stringify(state);
    var lsOk = false;
    try { localStorage.setItem(KEY, json); lsOk = true; } catch (e) {}
    if (idb) {
      saveChain = saveChain.then(function () { return idbPut(idb, json); });
    }
    if (lsOk && idb) storageMode = 'IndexedDB + copia en localStorage';
    else if (lsOk) storageMode = 'solo localStorage';
    else if (idb) storageMode = 'solo IndexedDB';
    else storageMode = 'memoria (se pierde al cerrar)';
    var b = $('#saveBadge');
    if (b) b.textContent = 'Guardado ' + new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
    return saveChain;
  }

  function blankState() {
    return {
      v: 1, created: nowISO(), updatedAt: nowISO(),
      profile: { name: '' },
      days: {}, skills: { hoeren: { ok: 0, total: 0 }, lesen: { ok: 0, total: 0 }, schreiben: { ok: 0, total: 0 }, aussprache: { ok: 0, total: 0 }, sprechen: { ok: 0, total: 0 } },
      srs: {}, exam: {}, noticeSeen: false, log: []
    };
  }
  function ensureShape(s) {
    var b = blankState();
    s = s || b;
    if (!s.days) s.days = {};
    if (!s.skills) s.skills = b.skills;
    ['hoeren', 'lesen', 'schreiben', 'aussprache', 'sprechen'].forEach(function (k) {
      if (!s.skills[k]) s.skills[k] = { ok: 0, total: 0 };
    });
    if (!s.srs) s.srs = {};
    if (!s.exam) s.exam = {};
    if (!s.profile) s.profile = { name: '' };
    if (!s.log) s.log = [];
    return s;
  }
  function dayRec(id) {
    if (!state.days[id]) state.days[id] = { status: 'doing', steps: {}, started: nowISO() };
    return state.days[id];
  }
  function isDone(id) { return state.days[id] && state.days[id].status === 'done'; }
  function unlocked(n) { return n === 1 || isDone('d' + (n - 1)); }

  function record(skill, ok) {
    if (!state.skills[skill]) state.skills[skill] = { ok: 0, total: 0 };
    state.skills[skill].total++;
    if (ok) state.skills[skill].ok++;
    save();
  }

  /* ───────── corrección de campos escritos ───────── */
  function gradeField(field, raw) {
    var val = String(raw == null ? '' : raw);
    if (field.mode === 'name' || field.mode === 'free') {
      var okFree = words(val).length >= 1;
      return { ok: okFree, model: field.model || '', why: field.why || '' };
    }
    if (field.minWords && words(val).length < field.minWords) {
      return { ok: false, model: field.model || '', why: 'Faltan palabras: escribí al menos ' + field.minWords + '.' };
    }
    if (field.answers && field.answers.length) {
      var n = norm(val);
      for (var i = 0; i < field.answers.length; i++) {
        if (n === norm(field.answers[i])) return { ok: true, model: field.model || field.answers[0], why: field.why || '' };
      }
      return { ok: false, model: field.model || field.answers[0], why: field.why || '' };
    }
    if (field.tokens && field.tokens.length) {
      var ws = words(val);
      var missing = field.tokens.filter(function (t) { return ws.indexOf(norm(t)) === -1; });
      if (!missing.length) return { ok: true, model: field.model || '', why: field.why || '' };
      return { ok: false, model: field.model || '', why: 'Falta: ' + missing.join(', ') + '. ' + (field.why || '') };
    }
    return { ok: words(val).length > 0, model: field.model || '', why: field.why || '' };
  }

  /* ───────── repaso espaciado ───────── */
  var BOX_DAYS = [1, 2, 4, 7, 14, 30];
  function srsId(dayN, de) { return 'd' + dayN + '|' + norm(de); }
  function seedSRS(day) {
    day.steps.forEach(function (st) {
      if (st.type !== 'vocab' || !st.items) return;
      st.items.forEach(function (it) {
        var id = srsId(day.n, it.de);
        if (!state.srs[id]) state.srs[id] = { box: 1, due: day.n + 1, de: it.de, es: it.es, read: it.read, day: day.n, seen: 0, ok: 0 };
      });
    });
    save();
  }
  function dueItems(dayN, limit) {
    var out = [];
    Object.keys(state.srs).forEach(function (id) {
      var it = state.srs[id];
      if (it.due <= dayN) out.push({ id: id, it: it });
    });
    out.sort(function (a, b) { return (a.it.due - b.it.due) || ((a.it.ok / Math.max(1, a.it.seen)) - (b.it.ok / Math.max(1, b.it.seen))); });
    return out.slice(0, limit || 6);
  }
  function srsAnswer(id, ok, dayN) {
    var it = state.srs[id];
    if (!it) return;
    it.seen++;
    if (ok) {
      it.ok++;
      it.box = Math.min(it.box + 1, BOX_DAYS.length);
      it.due = dayN + BOX_DAYS[Math.min(it.box - 1, BOX_DAYS.length - 1)];
    } else {
      it.box = 1;
      it.due = dayN + 1;
    }
    save();
  }

  /* ───────── render: bloques de contenido ───────── */
  function spk(text, cls) {
    return '<button class="spk ' + (cls || '') + '" data-speak="' + esc(text) + '" aria-label="Escuchar en alemán" title="Escuchar">' + ICON.spk + '</button>';
  }
  function blockHTML(b) {
    switch (b.t) {
      case 'p':
        return '<div class="blk">' + (b.h ? '<h3>' + esc(b.h) + '</h3>' : '') + '<p>' + b.p + '</p></div>';
      case 'note':
        return '<div class="note">' + (b.h ? '<strong>' + esc(b.h) + '</strong>' : '') + '<p>' + b.p + '</p></div>';
      case 'warn':
        return '<div class="warn">' + (b.h ? '<strong>' + esc(b.h) + '</strong>' : '') + '<p>' + b.p + '</p></div>';
      case 'rule':
        return '<div class="rule">' + (b.h ? '<strong>' + esc(b.h) + '</strong>' : '') + '<p>' + b.p + '</p></div>';
      case 'list':
        return '<ul class="blk">' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
      case 'table':
        return '<div class="tw"><table><thead><tr>' + b.head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + b.rows.map(function (r) {
            return '<tr>' + r.map(function (c, i) { return '<td>' + (i === 1 || (b.head.length > 3 && i === 2) ? esc(c) + ' ' + spk(c) : esc(c)) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>';
      case 'dialog':
        var anyWho = b.lines.some(function (l) { return !!l.who; });
        return '<div class="dlg">' + (anyWho ? '' : '<div class="dlg-who">' + esc(b.who) + '</div>') + b.lines.map(function (l) {
          return '<div class="line">' + (l.who ? '<div class="who2">' + esc(l.who) + '</div>' : '') + '<div class="de">' + esc(l.de) + ' ' + spk(l.de) + '</div>' +
            (l.read ? '<div class="read">' + esc(l.read) + '</div>' : '') +
            (l.es ? '<div class="es">' + esc(l.es) + '</div>' : '') + '</div>';
        }).join('') + '</div>';
      case 'de':
        return '<div class="line"><div class="de">' + esc(b.de) + ' ' + spk(b.de) + '</div>' + (b.read ? '<div class="read">' + esc(b.read) + '</div>' : '') + '</div>';
      default:
        return '';
    }
  }
  function blocksHTML(blocks) { return (blocks || []).map(blockHTML).join(''); }

  /* ───────── render: ejercicios ───────── */
  function exHTML(ex) {
    var h = '<div class="ex" data-ex="' + esc(ex.id) + '" data-skill="' + esc(ex.skill || 'lesen') + '">';
    h += '<p class="q">' + ex.q + '</p>';
    if (ex.kind === 'choice') {
      h += '<div class="opts">';
      ex.options.forEach(function (o, i) {
        h += '<button class="opt" data-i="' + i + '" data-correct="' + (i === ex.answer ? '1' : '0') + '">' + esc(o) + '</button>';
      });
      h += '</div>';
    } else if (ex.kind === 'fill') {
      var parts = String(ex.sentence).split('___');
      h += '<div class="fillrow">' + esc(parts[0]) +
        '<input class="inp" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" ' +
        (ex.hint ? 'placeholder="' + esc(ex.hint) + '"' : '') + '>' + esc(parts[1] || '') + '</div>';
      h += '<button class="btn small check">Comprobar</button>';
    } else if (ex.kind === 'speakturn') {
      h += '<div class="qline"><div class="de">' + esc(ex.q) + ' ' + spk(ex.q) + '</div>' +
        (ex.es ? '<div class="es">' + esc(ex.es) + '</div>' : '') + '</div>' +
        '<div class="fillrow"><input class="inp" type="text" placeholder="Tu respuesta…" autocapitalize="off" autocorrect="off" spellcheck="false"></div>' +
        '<button class="btn small check">Comprobar</button>';
    } else if (ex.kind === 'write') {
      h += '<textarea class="inp area" rows="3" placeholder="Escribí en alemán…"></textarea>';
      h += '<button class="btn small check">Comprobar</button>';
    }
    h += '<div class="fb" aria-live="polite"></div></div>';
    return h;
  }
  function answerEx(root, ex, raw) {
    var fb = $('.fb', root);
    var ok = false, model = '';
    if (ex.kind === 'choice') {
      ok = String(raw) === String(ex.answer);
    } else if (ex.kind === 'fill') {
      var n = norm(raw);
      ok = (ex.answers || []).some(function (a) { return norm(a) === n; });
      model = (ex.answers || [])[0] || '';
    } else if (ex.kind === 'speakturn') {
      var nt = norm(raw);
      ok = (ex.accept || []).some(function (group) { return group.every(function (t) { return nt.indexOf(norm(t)) !== -1; }); });
      model = ex.model || '';
    } else if (ex.kind === 'write') {
      var g = gradeField({ tokens: ex.tokens, minWords: ex.minWords, model: ex.model }, raw);
      ok = g.ok; model = ex.model || '';
    }
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = (ok ? '<b>Richtig.</b> ' : '<b>Fast.</b> ') + esc(ex.why || '') +
      (!ok && model ? ' <span class="muted">Modelo: ' + esc(model) + '</span>' : '');
    if (ex.kind === 'choice') {
      $$('.opt', root).forEach(function (b) {
        b.disabled = true;
        if (b.getAttribute('data-correct') === '1') b.classList.add('right');
        else if (String(b.getAttribute('data-i')) === String(raw)) b.classList.add('wrong');
      });
    } else {
      var inp = $('.inp', root);
      if (inp) inp.disabled = true;
      var btn = $('.check', root);
      if (btn) btn.disabled = true;
    }
    if (root.getAttribute('data-exam') === '1' && examState) {
      examState.answers[ex.id] = { skill: ex.skill, ok: ok };
      return ok;
    }
    record(ex.skill || 'lesen', ok);
    countStep(ok);
    return ok;
  }

  /* ───────── puntaje del paso en curso ───────── */
  var stepTally = { ok: 0, total: 0 };
  function countStep(ok) {
    stepTally.total++;
    if (ok) stepTally.ok++;
    if (ctx.day) {
      var rec = dayRec(ctx.day.id);
      var k = String(ctx.idx);
      if (!rec.steps[k]) rec.steps[k] = { ok: 0, total: 0 };
      rec.steps[k].total++; if (ok) rec.steps[k].ok++;
      save();
    }
  }

  /* ───────── render: paso de escritura con campos ───────── */
  function writeHTML(step) {
    var h = '<p class="lead">' + esc(step.task) + '</p><div class="fields">';
    step.fields.forEach(function (f, i) {
      h += '<div class="field" data-f="' + i + '">' +
        '<label for="w' + i + '">' + esc(f.label) + '</label>' +
        '<input id="w' + i + '" class="inp" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + esc(f.placeholder || '') + '">' +
        '<div class="fb"></div></div>';
    });
    h += '</div><button class="btn checkall">Corregir mis respuestas</button>';
    return h;
  }
  function gradeWrite(step) {
    var okAll = 0;
    step.fields.forEach(function (f, i) {
      var box = $('.field[data-f="' + i + '"]');
      var val = $('.inp', box).value;
      var g = gradeField(f, val);
      var fb = $('.fb', box);
      fb.className = 'fb ' + (g.ok ? 'good' : 'bad');
      fb.innerHTML = (g.ok ? '<b>Bien.</b> ' : '<b>Revisá.</b> ') + esc(g.why || '') +
        (g.model ? ' <span class="muted">Modelo: ' + esc(g.model) + '</span>' : '');
      if (g.ok) okAll++;
      record(f.skill || 'schreiben', g.ok);
      countStep(g.ok);
    });
    toast(okAll + ' de ' + step.fields.length + ' bien.');
  }

  /* ───────── render: conversación guiada ───────── */
  var chatState = null;
  function speakHTML(step) {
    chatState = { i: 0, step: step, done: 0 };
    var h = '<p class="lead">' + esc(step.intro || '') + '</p>';
    h += '<div class="chat" id="chat">';
    h += '<div class="bub ana"><span class="who">Ana</span><div class="de">' + esc(step.turns[0].ana) + ' ' + spk(step.turns[0].ana) + '</div><div class="es">' + esc(step.turns[0].es) + '</div></div>';
    h += '</div>';
    h += '<div class="saybar"><input id="say" class="inp" type="text" placeholder="Tu respuesta…" autocapitalize="off" autocorrect="off" spellcheck="false">' +
      (SR ? '<button class="btn mic" id="mic" title="Hablar">' + ICON.mic + '</button>' : '') +
      '<button class="btn" id="send">Enviar</button></div>';
    h += '<p class="muted small">Se aceptan varias formas. Si no sale, mirá el modelo y probá de nuevo.</p>';
    return h;
  }
  function sendChat() {
    var input = $('#say');
    if (!input || !chatState) return;
    var val = input.value.trim();
    if (!val) return;
    var turn = chatState.step.turns[chatState.i];
    var n = norm(val);
    var ok = (turn.accept || []).some(function (group) {
      return group.every(function (t) { return n.indexOf(norm(t)) !== -1; });
    });
    var chat = $('#chat');
    var bub = document.createElement('div');
    bub.className = 'bub me';
    bub.innerHTML = '<span class="who">Vos</span><div class="de">' + esc(val) + '</div>';
    chat.appendChild(bub);
    var fb = document.createElement('div');
    fb.className = 'bub fb-bub ' + (ok ? 'good' : 'bad');
    fb.innerHTML = ok ? '<b>Muy bien.</b>' : '<b>Se puede decir así:</b> ' + esc(turn.model);
    chat.appendChild(fb);
    record('sprechen', ok);
    countStep(ok);
    input.value = '';
    chatState.i++;
    if (chatState.i < chatState.step.turns.length) {
      var t = chatState.step.turns[chatState.i];
      var next = document.createElement('div');
      next.className = 'bub ana';
      next.innerHTML = '<span class="who">Ana</span><div class="de">' + esc(t.ana) + ' ' + spk(t.ana) + '</div><div class="es">' + esc(t.es) + '</div>';
      setTimeout(function () { chat.appendChild(next); speak(t.ana); scrollChat(); }, 550);
    } else {
      var end = document.createElement('div');
      end.className = 'bub end';
      end.innerHTML = '<b>Fin de la conversación.</b> Podés seguir cuando quieras: el repaso trae estas frases de vuelta.';
      setTimeout(function () { chat.appendChild(end); scrollChat(); }, 550);
      var bar = $('.saybar'); if (bar) bar.style.display = 'none';
    }
    scrollChat();
  }
  function scrollChat() { var c = $('#chat'); if (c) c.scrollTop = c.scrollHeight; }

  /* ───────── render: repaso espaciado ───────── */
  function reviewHTML(step, day) {
    var due = dueItems(day.n, 6);
    if (!due.length) {
      return '<div class="note"><strong>Nada pendiente hoy.</strong><p>El repaso está al día. Podés seguir con la evaluación de cierre.</p></div>';
    }
    var h = '<p class="lead">' + esc(step.intro || '') + '</p>';
    due.forEach(function (d, i) {
      h += '<div class="ex rev" data-rev="' + esc(d.id) + '" data-de="' + esc(d.it.de) + '">' +
        '<p class="q"><span class="tag">' + (i + 1) + '</span> ¿Cómo se dice «' + esc(d.it.es) + '» en alemán?</p>' +
        '<div class="fillrow"><input class="inp" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="en alemán…"></div>' +
        '<button class="btn small check">Comprobar</button>' +
        '<div class="fb"></div></div>';
    });
    return h;
  }
  function checkReview(root, day) {
    var id = root.getAttribute('data-rev');
    var de = root.getAttribute('data-de');
    var val = $('.inp', root).value;
    var ok = sameWords(val, de);
    var fb = $('.fb', root);
    fb.className = 'fb ' + (ok ? 'good' : 'bad');
    fb.innerHTML = ok
      ? '<b>Richtig.</b> ' + esc(de)
      : '<b>Casi.</b> La forma correcta es <b>' + esc(de) + '</b>. Vuelve mañana.';
    $('.inp', root).disabled = true;
    $('.check', root).disabled = true;
    srsAnswer(id, ok, day.n);
    record('schreiben', ok);
    countStep(ok);
  }

  /* ───────── render: evaluación de cierre ───────── */
  var examState = null;
  function examHTML(step, day) {
    examState = { answers: {}, items: {}, step: step, day: day };
    var h = '<p class="lead">' + esc(step.intro) + '</p>';
    step.sections.forEach(function (sec, si) {
      h += '<section class="examsec" data-skill="' + esc(sec.skill) + '">';
      h += '<h3>' + esc(sec.title) + '</h3>';
      if (sec.script) {
        h += '<div class="dlg">' + sec.script.map(function (l) {
          return '<div class="line"><div class="who2">' + esc(l.who) + '</div><div class="de">' + esc(l.de) + ' ' + spk(l.de) + '</div><div class="es">' + esc(l.es) + '</div></div>';
        }).join('') + '</div>';
        h += '<button class="btn small playall" data-sec="' + si + '">Escuchar todo</button>';
      }
      h += blocksHTML(sec.blocks);
      var items = sec.items || (sec.turns || []).map(function (t, i) {
        return { id: 'e-' + sec.skill + i, kind: 'speakturn', q: t.ana, es: t.es, accept: t.accept, model: t.model };
      });
      items.forEach(function (it) {
        var copy = Object.assign({}, it, { skill: sec.skill });
        examState.items[copy.id] = copy;
        h += exHTML(copy).replace('class="ex"', 'class="ex" data-exam="1"');
      });
      h += '</section>';
    });
    h += '<button class="btn primary big" id="calc">Ver mi resultado</button><div id="result"></div>';
    return h;
  }
  function playAll(sec) {
    var text = sec.script.map(function (l) { return l.de; }).join(' … ');
    speak(text, { rate: 0.9 });
  }
  function calcExam() {
    var per = {};
    Object.keys(examState.answers).forEach(function (id) {
      var a = examState.answers[id];
      if (!per[a.skill]) per[a.skill] = { ok: 0, total: 0 };
      per[a.skill].total++;
      if (a.ok) per[a.skill].ok++;
    });
    var skills = {};
    ['hoeren', 'lesen', 'schreiben', 'aussprache', 'sprechen'].forEach(function (k) {
      var p = per[k] || { ok: 0, total: 0 };
      skills[k] = { ok: p.ok, total: p.total, pct: pct(p.ok, p.total), need: TH[k], pass: p.total > 0 && pct(p.ok, p.total) >= TH[k] };
    });
    var allPass = Object.keys(skills).every(function (k) { return skills[k].pass; });
    examState.day && (state.exam[examState.day.id] = { skills: skills, at: nowISO(), allPass: allPass });
    save();
    var h = '<div class="resultcard"><h3>Resultado del bloque 1</h3>';
    Object.keys(skills).forEach(function (k) {
      var s = skills[k];
      h += '<div class="skillrow"><span class="sname">' + esc(WB.skillNames[k]) + '</span>' +
        '<span class="bar"><i style="width:' + s.pct + '%"></i></span>' +
        '<span class="sval">' + (s.total ? s.pct + '%' : '—') + '</span>' +
        '<span class="' + (s.pass ? 'okmark' : 'nomark') + '">' + (s.total ? (s.pass ? '✓' : '✗') : '·') + '</span></div>' +
        '<div class="muted small">Umbral interno: ' + s.need + '% · respondidas: ' + s.total + '</div>';
    });
    h += '<p class="' + (allPass ? 'passmsg' : 'failmsg') + '">' + (allPass
      ? 'Los cinco umbrales internos están alcanzados. El bloque 2 puede abrirse cuando quieras.'
      : 'Todavía falta alguna competencia. No es un castigo: repetí la evaluación cuando quieras, o volvé a la lección que la alimenta.') + '</p>';
    h += '<p class="muted small">Estos porcentajes son umbrales internos de Weltblick. No son una nota oficial de Goethe y no certifican un nivel: el examen oficial lo toma una institución examinadora.</p></div>';
    var r = $('#result');
    r.innerHTML = h;
    r.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ───────── página de un día ───────── */
  var ctx = { day: null, idx: 0 };
  function stepLabel(st) {
    var map = { situation: 'Situación', grammar: 'Gramática', vocab: 'Vocabulario', pron: 'Pronunciación', listen: 'Escuchar', read: 'Leer', write: 'Escribir', speak: 'Conversar', review: 'Repaso', exam: 'Evaluación', close: 'Cierre' };
    return map[st.type] || 'Paso';
  }
  function renderDay(dayId, idx) {
    var day = dayById(dayId);
    if (!day) return go('#/');
    if (!unlocked(day.n)) { go('#/'); toast('Ese día se abre cuando termines el anterior.'); return; }
    idx = Math.max(0, Math.min(idx || 0, day.steps.length - 1));
    var st = day.steps[idx];
    ctx = { day: day, idx: idx, st: st };
    stepTally = { ok: 0, total: 0 };
    var rec = dayRec(day.id);
    var doneSteps = Object.keys(rec.steps).length;

    var h = '<header class="topbar">' +
      '<button class="icon" id="back" aria-label="Volver">' + ICON.back + '</button>' +
      '<div class="tb-mid"><div class="tb-title">Día ' + day.n + ' · ' + esc(day.title) + '</div>' +
      '<div class="tb-sub">Paso ' + (idx + 1) + ' de ' + day.steps.length + ' · ' + esc(stepLabel(st)) + '</div></div>' +
      '<button class="icon" id="settings" aria-label="Ajustes">' + ICON.gear + '</button></header>';
    h += '<div class="progress"><i style="width:' + Math.round(((idx + 1) / day.steps.length) * 100) + '%"></i></div>';
    h += '<div class="dots">' + day.steps.map(function (s, i) {
      return '<button class="dot' + (i === idx ? ' cur' : '') + (rec.steps[String(i)] ? ' done' : '') + '" data-jump="' + i + '" title="' + esc(stepLabel(s)) + '">' + (i + 1) + '</button>';
    }).join('') + '</div>';

    h += '<main id="view"><section class="card">';
    h += '<div class="eyebrow">' + esc(stepLabel(st)) + (st.minutes ? ' · ' + st.minutes + ' min' : '') + '</div>';
    h += '<h2>' + esc(st.title) + '</h2>';

    if (st.type === 'situation') {
      h += blocksHTML(st.blocks);
    } else if (st.type === 'grammar') {
      h += blocksHTML(st.blocks);
      h += '<div class="exwrap">' + (st.exercises || []).map(exHTML).join('') + '</div>';
    } else if (st.type === 'vocab') {
      h += '<div class="vocab">' + st.items.map(function (it, i) {
        return '<div class="vcard"><div class="vhead"><span class="vn">' + (i + 1) + '</span><b>' + esc(it.de) + '</b> ' + spk(it.de) + '</div>' +
          '<div class="read">' + esc(it.read) + '</div>' +
          '<div class="ves">' + esc(it.es) + '</div>' +
          '<div class="vex">' + esc(it.ex_de) + ' ' + spk(it.ex_de) + '</div>' +
          '<div class="vex-es">' + esc(it.ex_es) + '</div></div>';
      }).join('') + '</div>';
      h += '<div class="exwrap">' + (st.exercises || []).map(exHTML).join('') + '</div>';
    } else if (st.type === 'pron') {
      h += blocksHTML(st.blocks);
      h += '<div class="vocab">' + st.items.map(function (it, i) {
        return '<div class="vcard"><div class="vhead"><span class="vn">' + (i + 1) + '</span><b>' + esc(it.de) + '</b> ' + spk(it.de) + '</div>' +
          '<div class="read">' + esc(it.read) + '</div><div class="vex-es">' + esc(it.tip) + '</div></div>';
      }).join('') + '</div>';
    } else if (st.type === 'listen') {
      h += '<div class="dlg">' + st.script.map(function (l) {
        return '<div class="line"><div class="who2">' + esc(l.who) + '</div><div class="de">' + esc(l.de) + ' ' + spk(l.de) + '</div><div class="es">' + esc(l.es) + '</div></div>';
      }).join('') + '</div>';
      h += '<button class="btn small" id="playall">Escuchar todo</button>';
      h += '<div class="exwrap">' + (st.exercises || []).map(exHTML).join('') + '</div>';
    } else if (st.type === 'read') {
      h += blocksHTML(st.blocks);
      h += '<div class="exwrap">' + (st.exercises || []).map(exHTML).join('') + '</div>';
    } else if (st.type === 'write') {
      h += writeHTML(st);
    } else if (st.type === 'speak') {
      h += speakHTML(st);
    } else if (st.type === 'review') {
      h += reviewHTML(st, day);
    } else if (st.type === 'exam') {
      h += examHTML(st, day);
    } else if (st.type === 'close') {
      h += blocksHTML(st.blocks);
    }

    if (st.type === 'close' || idx === day.steps.length - 1) {
      var c = day.close || {};
      h += '<div class="closecard"><h3>' + esc(c.title || 'Cierre') + '</h3>';
      if (c.can) h += '<ul>' + c.can.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      if (c.note) h += '<p class="muted">' + esc(c.note) + '</p>';
      h += '</div>';
    }
    h += '</section></main>';

    h += '<nav class="bottom">' +
      (idx > 0 ? '<button class="btn ghost" id="prev">Anterior</button>' : '<span></span>') +
      (idx < day.steps.length - 1
        ? '<button class="btn primary" id="next">Continuar →</button>'
        : '<button class="btn primary" id="finish">Terminar el día ' + day.n + '</button>') +
      '</nav>';

    var appEl = $('#app');
    appEl.innerHTML = h;
    appEl.dataset.day = day.id;
    appEl.dataset.idx = String(idx);
    appEl.dataset.step = st.type;
    try { history.replaceState(null, '', '#/d/' + day.id + '/' + idx); } catch (e) {}
    wireDay(day, st, idx);
  }

  /* ───────── cableado de la página del día ───────── */
  function wireDay(day, st, idx) {
    var app = $('#app');
    $('#back').onclick = function () { stopSpeak(); go('#/'); };
    $('#settings').onclick = function () { go('#/ajustes'); };
    $$('.dot').forEach(function (d) {
      d.onclick = function () { renderDay(day.id, +d.getAttribute('data-jump')); window.scrollTo(0, 0); };
    });
    var say = $('#say');
    if (say) say.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); sendChat(); } });
    if (st.type === 'speak') setTimeout(function () { speak(st.turns[0].ana); }, 400);
  }
  function onAppClick(ev) {
      var sp = ev.target.closest('[data-speak]');
      if (sp) { speak(sp.getAttribute('data-speak')); return; }
      var opt = ev.target.closest('.opt');
      if (opt) {
        var exRoot = opt.closest('.ex');
        var ex = findEx(exRoot.getAttribute('data-ex'));
        if (ex) answerEx(exRoot, ex, opt.getAttribute('data-i'));
        return;
      }
      var chk = ev.target.closest('.check');
      if (chk) {
        var root = chk.closest('.ex');
        if (root.classList.contains('rev')) { checkReview(root, ctx.day); return; }
        var ex2 = findEx(root.getAttribute('data-ex'));
        if (ex2) {
          var inp = $('.inp', root);
          if (inp && !inp.value.trim()) { toast('Escribí algo primero.'); return; }
          answerEx(root, ex2, inp ? inp.value : '');
        }
        return;
      }
      var ca = ev.target.closest('.checkall');
      if (ca) { gradeWrite(ctx.st); return; }
      var pa = ev.target.closest('#playall');
      if (pa) {
        speak(ctx.st.script.map(function (l) { return l.de; }).join(' … '), { rate: 0.9 });
        return;
      }
      var pla = ev.target.closest('.playall');
      if (pla) { playAll(ctx.st.sections[+pla.getAttribute('data-sec')]); return; }
      var send = ev.target.closest('#send');
      if (send) { sendChat(); return; }
      var mic = ev.target.closest('#mic');
      if (mic) {
        mic.classList.add('on');
        listenOnce(function (txt) { $('#say').value = txt; }, function () { mic.classList.remove('on'); });
        return;
      }
      var calc = ev.target.closest('#calc');
      if (calc) { calcExam(); return; }
      var nx = ev.target.closest('#next');
      if (nx) { renderDay(ctx.day.id, ctx.idx + 1); window.scrollTo(0, 0); return; }
      var pv = ev.target.closest('#prev');
      if (pv) { renderDay(ctx.day.id, ctx.idx - 1); window.scrollTo(0, 0); return; }
      var fin = ev.target.closest('#finish');
      if (fin) { finishDay(ctx.day); return; }
      }

  function findEx(id) {
    var found = null;
    if (examState && examState.items && examState.items[id]) return examState.items[id];
    DAYS.forEach(function (d) {
      d.steps.forEach(function (s) {
        (s.exercises || []).forEach(function (e) { if (e.id === id) found = e; });
        if (s.type === 'exam') (s.sections || []).forEach(function (sec) { (sec.items || []).forEach(function (e) { if (e.id === id) found = e; }); });
      });
    });
    if (!found && examState && examState.items) found = examState.items[id] || null;
    return found;
  }
  function finishDay(day) {
    var rec = dayRec(day.id);
    rec.status = 'done';
    rec.finished = nowISO();
    seedSRS(day);
    save();
    var next = DAYS.filter(function (d) { return d.n === day.n + 1; })[0];
    toast('Día ' + day.n + ' terminado.');
    if (next) {
      go('#/d/' + next.id + '/0');
    } else {
      go('#/');
    }
  }

  /* ───────── inicio ───────── */
  function renderHome() {
    var doneCount = DAYS.filter(function (d) { return isDone(d.id); }).length;
    var current = DAYS.filter(function (d) { return unlocked(d.n) && !isDone(d.id); })[0] || DAYS[DAYS.length - 1];
    var h = '<header class="topbar home"><div class="brand">Weltblick</div><div class="tb-mid"><div class="tb-sub">' +
      esc(WB.meta.module) + ' · ' + esc(APP_VERSION) + '</div></div><button class="icon" id="settings" aria-label="Ajustes">' + ICON.gear + '</button></header>';
    h += '<main id="view">';
    h += '<section class="hero"><div class="eyebrow">' + esc(WB.meta.moduleTitle) + '</div>' +
      '<h1>' + (state.profile.name ? 'Hallo, ' + esc(state.profile.name) + '.' : 'Hallo.') + '</h1>' +
      '<p>' + esc(WB.meta.moduleGoal) + '</p>' +
      '<div class="progline"><span>' + doneCount + ' de ' + DAYS.length + ' días</span><span class="bar"><i style="width:' + Math.round((doneCount / DAYS.length) * 100) + '%"></i></span></div>' +
      '<button class="btn primary big" id="cont">' + (doneCount === DAYS.length ? 'Repasar el bloque 1' : (doneCount ? 'Seguir con el día ' + current.n : 'Empezar el día 1')) + '</button>' +
      '</section>';
    h += '<section class="days">';
    DAYS.forEach(function (d) {
      var locked = !unlocked(d.n);
      var done = isDone(d.id);
      var rec = state.days[d.id];
      var started = rec && Object.keys(rec.steps).length > 0;
      h += '<button class="daycard' + (locked ? ' locked' : '') + (done ? ' done' : '') + '" data-day="' + d.id + '"' + (locked ? ' disabled' : '') + '>' +
        '<span class="dnum">' + (done ? '✓' : d.n) + '</span>' +
        '<span class="dbody"><b>' + esc(d.title) + '</b><span class="des">' + esc(d.es) + '</span></span>' +
        '<span class="dmeta">' + (done ? 'hecho' : (started ? 'en curso' : d.minutes + ' min')) + '</span></button>';
    });
    h += '</section>';
    h += '<section class="card small-card"><h3>Cómo se guarda tu progreso</h3><p>Todo se guarda en este teléfono, después de cada respuesta. Si borrás los datos del navegador o cambiás de teléfono, se pierde. Por eso hay un botón para <b>exportar</b> el avance a un archivo y volver a <b>importarlo</b>.</p><p class="muted small" id="saveBadge">' + esc(storageMode) + '</p></section>';
    h += '<nav class="foot"><button class="btn ghost" id="goajustes">Ajustes y respaldo</button></nav>';
    h += '</main>';
    $('#app').innerHTML = h;
    $('#settings').onclick = function () { go('#/ajustes'); };
    $('#goajustes').onclick = function () { go('#/ajustes'); };
    $('#cont').onclick = function () {
      if (doneCount === DAYS.length) go('#/d/d7/2'); else go('#/d/' + current.id + '/0');
    };
    $$('.daycard').forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-day');
        var rec = state.days[id];
        var idx = 0;
        if (rec && rec.steps) { var keys = Object.keys(rec.steps).map(Number); if (keys.length) idx = Math.min(Math.max.apply(null, keys), dayById(id).steps.length - 1); }
        go('#/d/' + id + '/' + idx);
      };
    });
    if (!state.noticeSeen) noticeModal();
  }

  function noticeModal() {
    var d = document.createElement('div');
    d.className = 'modal';
    d.innerHTML = '<div class="modalbox"><h3>Antes de empezar</h3>' +
      '<p>Weltblick guarda tu progreso <b>en este teléfono</b>, dentro del navegador. No hay cuentas ni servidores: nadie más lo ve, y nadie más lo respalda.</p>' +
      '<p>Si borrás los datos de Chrome, si limpiás el caché o si cambiás de teléfono, el avance se pierde. En Ajustes hay un botón para <b>exportar</b> el progreso a un archivo y otro para <b>importarlo</b>. Usalo de vez en cuando.</p>' +
      '<p class="muted small">La voz alemana la pone el teléfono. Si no la escuchás, falta instalarla en los ajustes de Android.</p>' +
      '<button class="btn primary" id="oknotice">Entendido</button></div>';
    document.body.appendChild(d);
    $('#oknotice').onclick = function () { state.noticeSeen = true; save(); d.remove(); };
  }

  /* ───────── ajustes ───────── */
  function renderSettings() {
    var vs = voiceStatus();
    var h = '<header class="topbar"><button class="icon" id="back" aria-label="Volver">' + ICON.back + '</button><div class="tb-mid"><div class="tb-title">Ajustes</div><div class="tb-sub">voz, respaldo y datos</div></div><span></span></header>';
    h += '<main id="view"><section class="card"><h3>Voz alemana</h3>' +
      '<p class="' + (vs.ok ? 'okmsg' : 'failmsg') + '">' + esc(vs.msg) + '</p>' +
      '<p class="muted small">La voz no viene con la app: la toma del sistema Android. Si falta, se instala en Ajustes → Sistema → Idioma y entrada → Salida de texto a voz → motor de Google → instalar datos de voz → Deutsch.</p>' +
      '<button class="btn" id="testvoice">Probar voz</button></section>';
    h += '<section class="card"><h3>Tu progreso</h3>' +
      '<p class="muted small">Guardado actual: <b>' + esc(storageMode) + '</b>. Última vez: ' + esc(new Date(state.updatedAt).toLocaleString('es-AR')) + '.</p>' +
      '<div class="row"><button class="btn" id="export">Exportar progreso</button>' +
      '<label class="btn" for="import">Importar progreso</label><input id="import" type="file" accept="application/json,.json" hidden></div>' +
      '<p class="muted small">El archivo se descarga en tu teléfono. Guardalo en Drive o en Descargas: es tu respaldo.</p></section>';
    h += '<section class="card"><h3>Actualizar la app</h3><p class="muted small">Si subiste archivos nuevos a GitHub y ves la versión vieja, usá este botón. Borra la copia guardada y vuelve a cargar.</p><button class="btn" id="update">Actualizar la app</button></section>';
    h += '<section class="card"><h3>Empezar de cero</h3><p class="muted small">Borra el progreso de este teléfono. No se puede deshacer.</p><button class="btn danger" id="wipe">Borrar todo mi progreso</button></section>';
    h += '<section class="card"><h3>Sobre Weltblick</h3><p class="muted small">Versión ' + esc(APP_VERSION) + ' · Módulo 1, bloque 1 (días 1 a 7). HTML, CSS y JavaScript puros: sin cuentas, sin publicidad, sin costo. Los umbrales de la evaluación son internos y no equivalen a una nota oficial de Goethe.</p></section>';
    h += '</main>';
    $('#app').innerHTML = h;
    $('#back').onclick = function () { go('#/'); };
    $('#testvoice').onclick = function () { speak('Hallo! Ich heiße Ana. Ich komme aus Deutschland und ich wohne in Berlin.'); };
    $('#export').onclick = exportProgress;
    $('#import').onchange = importProgress;
    $('#update').onclick = updateApp;
    $('#wipe').onclick = function () {
      if (confirm('¿Borrar todo el progreso de este teléfono? No se puede deshacer.')) {
        state = blankState(); state.noticeSeen = true; save(); render(); toast('Progreso borrado.');
      }
    };
  }

  function exportProgress() {
    var data = JSON.stringify(state, null, 2);
    var blob = new Blob([data], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    var d = new Date();
    var name = 'weltblick-progreso-' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.json';
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast('Archivo exportado: ' + name);
  }
  function importProgress(ev) {
    var f = ev.target.files && ev.target.files[0];
    if (!f) return;
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var obj = JSON.parse(String(fr.result));
        if (!obj || typeof obj !== 'object' || !obj.days) throw new Error('formato');
        if (!confirm('Se va a reemplazar el progreso de este teléfono por el del archivo. ¿Seguir?')) return;
        state = ensureShape(obj);
        save();
        render();
        toast('Progreso importado.');
      } catch (e) {
        toast('Ese archivo no parece un respaldo de Weltblick.');
      }
    };
    fr.readAsText(f);
  }
  function updateApp() {
    var jobs = [];
    if ('caches' in window) jobs.push(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }));
    if (navigator.serviceWorker) jobs.push(navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.unregister(); })); }));
    Promise.all(jobs).then(function () { location.reload(); });
  }

  /* ───────── router ───────── */
  function go(hash) {
    if (location.hash === hash) render(); else location.hash = hash;
  }
  function render() {
    var h = location.hash.replace(/^#\/?/, '');
    if (!h) return renderHome();
    var parts = h.split('/');
    if (parts[0] === 'ajustes') return renderSettings();
    if (parts[0] === 'd' && parts[1]) return renderDay(parts[1], parseInt(parts[2] || '0', 10));
    return renderHome();
  }
  window.addEventListener('hashchange', function () { stopSpeak(); render(); });

  /* ───────── arranque ───────── */
  function readLocal() {
    try { var raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function boot() {
    openDB().then(function (db) {
      idb = db;
      return idb ? idbGet(db) : null;
    }).then(function (raw) {
      var fromIdb = null;
      try { fromIdb = raw ? JSON.parse(raw) : null; } catch (e) {}
      var fromLs = readLocal();
      var pick = fromIdb;
      if (fromLs && (!fromIdb || (fromLs.updatedAt || '') > (fromIdb.updatedAt || ''))) pick = fromLs;
      state = ensureShape(pick);
      if (idb && fromLs) storageMode = 'IndexedDB + copia en localStorage';
      else if (idb) storageMode = 'IndexedDB';
      else if (fromLs) storageMode = 'solo localStorage';
      else storageMode = idb ? 'IndexedDB' : 'solo localStorage';
      render();
      document.getElementById('app').addEventListener('click', onAppClick);
      if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
        navigator.serviceWorker.register('./sw.js').catch(function () {});
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
