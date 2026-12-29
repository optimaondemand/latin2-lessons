/* Orpheus apud Inferos: a 3D walk through the Underworld (Latin 2 S2, Module 2, Lesson 2.08).
   The student is Orpheus: down through the gate of Taenarus, across the Styx, past the three-headed dog, before the
   throne of Pluto and Proserpina, and up the long climb with Eurydice behind. Eight stops, each a Latin sentence in
   indirect statement with one missing word. Only Latin taught by Lesson 2.08. No spoken Latin: on-screen text + sounds.
   Markup: <div class="inferi" data-cfg="games/inferi-m02.json"></div> + <script src="../lib/inferi.js"></script>
   Built from the same kit as castra.js (Latin 1). People: Microsoft Rocketbox (MIT). Fires 'mw-game' at the end. */
(function () {
  'use strict';
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var DIR = SRC ? SRC.replace(/[^\/]*$/, '') : '../lib/';
  var THREE;
  var CSS = [
    '.ca{font-family:"Segoe UI",Lato,Arial,sans-serif;color:#3b2a1a;border:2px solid #8a6a43;border-radius:6px;background:#f6eedb;margin:18px 0;overflow:hidden;user-select:none}',
    '.ca-head{display:flex;align-items:center;gap:12px;padding:8px 14px;background:linear-gradient(#fbf5e4,#efe2c2);border-bottom:2px solid #8a6a43;flex-wrap:wrap}',
    '.ca-title{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:26px;color:#7a2e1c;line-height:1.05;font-weight:bold}',
    '.ca-title small{display:block;font-family:"Segoe UI",Arial,sans-serif;font-weight:600;font-size:13px;color:#6b5d4a;letter-spacing:.04em}',
    '.ca-btns{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}',
    '.ca-hb{font:600 14px "Segoe UI",Arial,sans-serif;border:2px solid #8a6a43;background:#fff8e6;color:#3b2a1a;border-radius:6px;padding:4px 10px;cursor:pointer}.ca-hb:hover{background:#fdeec8}',
    '.ca-stage{position:relative;background:#05060b;overflow:hidden;outline:none;height:580px}',
    '.ca:fullscreen{display:flex;flex-direction:column;width:100vw;height:100vh;margin:0;border:0;border-radius:0}.ca:fullscreen .ca-stage{flex:1;height:auto}',
    '.ca-stage canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab}.ca-stage canvas.hot{cursor:pointer}',
    '.ca-obj{position:absolute;z-index:3;left:12px;top:12px;max-width:58%;background:rgba(43,29,18,.86);color:#fff5df;font:600 16px/1.35 "Segoe UI",Arial,sans-serif;padding:8px 14px;border-radius:10px}',
    '.ca-obj b{color:#f3cf7a}',
    '.ca-prog{position:absolute;z-index:3;right:12px;top:12px;background:rgba(43,29,18,.86);color:#f3cf7a;font:700 15px "Segoe UI",Arial,sans-serif;padding:6px 12px;border-radius:14px}',
    '.ca-help{position:absolute;z-index:2;right:12px;top:50px;background:rgba(255,248,230,.92);font:13.5px/1.5 "Segoe UI",Arial,sans-serif;padding:6px 10px;border-radius:8px;border:1px solid #c9b58a;max-width:250px}',
    '.ca-help kbd,.ca-card kbd{font:700 12px "Segoe UI";border:1px solid #b9a77f;border-bottom-width:2px;border-radius:4px;padding:0 4px;background:#fff}',
    '.ca-luca{position:absolute;z-index:3;left:12px;bottom:12px;display:flex;align-items:flex-end;gap:8px;max-width:min(620px,72%);pointer-events:none}',
    '.ca-luca img{width:92px;height:auto;filter:drop-shadow(0 3px 4px rgba(0,0,0,.45))}',
    '.ca-luca .b{background:rgba(255,250,236,.96);border:2px solid #8a6a43;border-radius:12px;padding:8px 12px;font:16px/1.45 "Segoe UI",Arial,sans-serif;color:#3b2a1a;margin-bottom:14px}',
    '.ca-luca .b b{color:#7a2e1c}',
    '.ca-label{position:absolute;transform:translate(-50%,-100%);pointer-events:none;background:#fff8e6;border:2px solid #2f6f73;color:#1f4f52;font:700 16px "Segoe UI";padding:1px 10px;border-radius:12px;white-space:nowrap;z-index:2;text-align:center}',
    '.ca-label i{display:block;font:600 12px "Segoe UI";font-style:normal;color:#6b5d4a}',
    '.ca-label.ok{border-color:#2A9D5C;background:#e7f5ea}.ca-label.hover{background:#ffe9a8;border-color:#a5482b;color:#5e2214}',
    '.ca-label.next{animation:capulse 1.6s infinite}@keyframes capulse{50%{box-shadow:0 0 0 6px rgba(243,207,122,.7)}}',
    '.ca-choose{position:absolute;z-index:5;left:50%;top:46%;transform:translate(-50%,-50%);width:min(660px,88%);background:#fbf6ea;border:2px solid #8a6a43;border-radius:10px;padding:16px 20px;box-shadow:0 10px 30px rgba(0,0,0,.45);display:none;max-height:92%;overflow:auto}',
    '.ca-choose.on{display:block}',
    '.ca-choose .k{font:700 12px "Segoe UI";letter-spacing:.14em;text-transform:uppercase;color:#a5482b}',
    '.ca-choose .s{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:30px;line-height:1.3;margin:8px 0 2px}',
    '.ca-choose .s .gap{display:inline-block;min-width:120px;border-bottom:3px solid #a5482b;color:#a5482b;text-align:center}',
    '.ca-choose .s .gap.ok{color:#1A6B3D;border-color:#2A9D5C}',
    '.ca-choose .en{font-size:17px;color:#5b4a35;margin-bottom:12px}',
    '.ca-choose .opts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}',
    '.ca-choose .opts button{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:27px;min-width:150px;padding:6px 16px;border:2px solid #2f6f73;background:#fff;color:#1f4f52;border-radius:10px;cursor:pointer}',
    '.ca-choose .opts button:hover{background:#e6f2f1}.ca-choose .opts button.no{border-color:#b9a77f;color:#9b8c70;background:#f1ead8;cursor:default;text-decoration:line-through}',
    '.ca-choose .opts button.yes{border-color:#2A9D5C;background:#e7f5ea;color:#1A6B3D}',
    '.ca-choose .fb{min-height:24px;margin-top:10px;font:600 16px/1.45 "Segoe UI";color:#9b2c1c}.ca-choose .fb.ok{color:#1A6B3D}',
    '.ca-choose .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}',
    '.ca-choose .row button{font:700 15px "Segoe UI";border:2px solid #8a6a43;background:#fff8e6;color:#3b2a1a;border-radius:16px;padding:5px 14px;cursor:pointer}',
    '.ca-forms{display:none;margin-top:10px;background:#fffaf0;border:1px solid #d9c9a6;border-left:6px solid #2f6f73;border-radius:6px;padding:8px 14px}',
    '.ca-forms.on{display:block}.ca-forms h4{font-family:Garamond,Georgia,serif;font-size:22px;margin:0 0 4px;color:#3b2a1a}',
    '.ca-forms table{border-collapse:collapse;font-size:19px}.ca-forms th{font:700 14px "Segoe UI";color:#6b5d4a;text-align:left;padding:3px 14px}',
    '.ca-forms td{padding:3px 14px;border-bottom:1px solid #eadfc4;font-family:Garamond,Georgia,serif}.ca-forms td:first-child{color:#6b5d4a;font:15px "Segoe UI"}',
    '.ca-card{position:absolute;z-index:6;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(30,20,12,.55)}',
    '.ca-card .in{width:min(680px,88%);background:#fbf6ea;border:2px solid #8a6a43;border-radius:10px;padding:20px 26px;box-shadow:0 10px 30px rgba(0,0,0,.45);max-height:92%;overflow:auto;display:flex;gap:18px;align-items:flex-start}',
    '.ca-card .in img{width:120px;flex:none}',
    '.ca-card h3{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:32px;color:#7a2e1c;margin:0 0 4px}',
    '.ca-card p,.ca-card li{font-size:16px;line-height:1.5}',
    '.ca-card .go,.ca-card .alt{font:700 18px "Segoe UI";background:#7a2e1c;color:#fff;border:0;border-radius:999px;padding:10px 26px;cursor:pointer;margin:8px 8px 0 0}',
    '.ca-card .alt{background:#fff8e6;color:#7a2e1c;border:2px solid #7a2e1c}',
    '.ca-conf{position:absolute;top:-16px;width:9px;height:14px;z-index:8;pointer-events:none;border-radius:2px}',
    '.ca-banner{position:absolute;z-index:9;left:50%;top:18px;transform:translateX(-50%);background:linear-gradient(#a3241a,#7a1810);color:#ffe9a0;border:3px solid #d9a930;border-radius:8px;padding:8px 26px;font:700 28px Garamond,"Palatino Linotype",Georgia,serif;letter-spacing:.06em;text-shadow:0 2px 3px rgba(0,0,0,.5);box-shadow:0 6px 20px rgba(0,0,0,.4);text-align:center;pointer-events:none}',
    '.ca-banner small{display:block;font:600 14px "Segoe UI";letter-spacing:.02em;color:#fff3cf}',
    '.ca-skip{position:absolute;z-index:8;right:14px;bottom:14px;font:700 15px "Segoe UI";background:rgba(255,248,230,.95);border:2px solid #8a6a43;border-radius:16px;padding:6px 14px;cursor:pointer}',
    '.ca-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;text-align:center;padding:20px;background:#05060b}',
    '.ca-ldp{position:absolute;z-index:4;left:50%;bottom:16px;transform:translateX(-50%);background:rgba(43,29,18,.8);color:#f3cf7a;font:600 14px "Segoe UI";padding:4px 12px;border-radius:12px}',
    '.ca-vale{position:absolute;z-index:7;left:0;right:0;top:30%;text-align:center;font:italic 78px Garamond,"Palatino Linotype",Georgia,serif;color:#eaf2ff;text-shadow:0 0 18px #8fb4ff,0 2px 6px #000;opacity:0;transition:opacity 2.6s;pointer-events:none}.ca-vale.on{opacity:1}',
    '.ca-dark{position:absolute;inset:0;z-index:6;pointer-events:none;opacity:0;transition:opacity 6s;background:radial-gradient(ellipse at 50% 46%,rgba(0,0,0,0) 12%,rgba(0,0,0,.72) 46%,rgba(0,0,0,.97) 78%)}.ca-dark.on{opacity:1}',
    '.ca-vale.ca-echo{top:44%;font-size:38px;color:#b9c6e2;transition:opacity 3.2s}',
    '.ca-narr{position:absolute;z-index:7;left:8%;right:8%;bottom:44px;text-align:center;font:30px/1.3 Garamond,"Palatino Linotype",Georgia,serif;color:#f1ecdf;text-shadow:0 2px 8px #000,0 0 3px #000;opacity:0;transition:opacity .9s;pointer-events:none}.ca-narr.on{opacity:1}.ca-narr i{display:block;font:italic 17px "Segoe UI",Arial,sans-serif;color:#c9c2b2;margin-top:4px}',
    '.ca-forms .nt{font-size:15px;color:#5b4a35;margin:6px 0 0}.ca-forms td{white-space:nowrap}',
    '.inf .ca-label{background:rgba(255,248,230,.94)}',
    '.inf .ca-stage{height:640px}.inf .ca-card h3{font-size:27px;letter-spacing:.02em;text-transform:none}.inf .ca-card p,.inf .ca-card li{font-size:15.5px;line-height:1.45}.inf .ca-card .in{padding:16px 22px}',
    ''
  ].join('\n');

  function addCSS() { if (document.getElementById('inf-css')) return; var s = document.createElement('style'); s.id = 'inf-css'; s.textContent = CSS; document.head.appendChild(s); }
  function h(tag, cls, html, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function ease(k) { return k * k * (3 - 2 * k); }

  /* browser chimes (only for wrong answers and small clicks; the fanfares are recordings) */
  var AC = null, muted = false;
  try { muted = localStorage.getItem('dg-muted') === '1'; } catch (e) {}
  function ctx() { if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C(); } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function tone(f, t, dur, type, vol) {
    var a = ctx(); if (!a || muted) return;
    var o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime + t;
    o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol || .15, t0 + .02);
    g.gain.exponentialRampToValueAtTime(.001, t0 + dur); o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + dur + .05);
  }
  function no() { tone(220, 0, .22, 'square', .06); }

  /* ================================================================== textures drawn in code */
  function canvasTex(w, hh, draw) { var c = document.createElement('canvas'); c.width = w; c.height = hh; draw(c.getContext('2d'), w, hh); var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function glowTex() {
    return canvasTex(256, 256, function (g, w) {
      var r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,240,180,1)'); r.addColorStop(.25, 'rgba(255,205,90,.55)'); r.addColorStop(1, 'rgba(255,180,60,0)');
      g.fillStyle = r; g.fillRect(0, 0, w, w);
    });
  }
  function raysTex() {
    return canvasTex(512, 512, function (g, w) {
      g.translate(w / 2, w / 2);
      for (var i = 0; i < 24; i++) { g.rotate(Math.PI * 2 / 24); var gr = g.createLinearGradient(0, 0, w / 2, 0); gr.addColorStop(0, 'rgba(255,230,150,.75)'); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(w / 2, -10); g.lineTo(w / 2, 10); g.fill(); }
    });
  }

  var BODY_BONES = /^Bip01_(Pelvis|Spine\d?|Neck|Head|[LR]_(Clavicle|UpperArm|Forearm|Hand|Finger\d+|Thigh|Calf|Foot|Toe0))\./;
  function cloneSkinned(src) {
    var c = src.clone(true), bones = {};
    c.traverse(function (o) { if (o.isBone) bones[o.name] = o; });
    c.traverse(function (o) { if (o.isSkinnedMesh) { var sk = o.skeleton, nb = sk.bones.map(function (b) { return bones[b.name]; }); o.bind(new THREE.Skeleton(nb, sk.boneInverses.map(function (m) { return m.clone(); })), o.bindMatrix.clone()); } });
    return c;
  }
  // Lucas's clips on the other men: only body rotations (no face, no scale), and the walk made "in place"
  function retarget(clip) {
    var drift = 0, tracks = [];
    clip.tracks.forEach(function (t) {
      if (!BODY_BONES.test(t.name) || /\.scale$/.test(t.name)) return;
      if (/\.position$/.test(t.name)) {
        if (!/^Bip01_Pelvis\./.test(t.name)) return;
        var v = t.values.slice(), n = t.times.length, dur = t.times[n - 1] || 1, d = [v[(n - 1) * 3] - v[0], v[(n - 1) * 3 + 1] - v[1], v[(n - 1) * 3 + 2] - v[2]];
        drift = Math.hypot(d[0], d[2]) > Math.abs(d[1]) ? Math.hypot(d[0], d[1], d[2]) : 0;
        if (drift) for (var i = 0; i < n; i++) { var f = t.times[i] / dur; v[i * 3] -= d[0] * f; v[i * 3 + 1] -= d[1] * f; v[i * 3 + 2] -= d[2] * f; }
        t = new THREE.VectorKeyframeTrack(t.name, t.times, v);
      }
      tracks.push(t);
    });
    var c = new THREE.AnimationClip(clip.name, clip.duration, tracks); c.drift = drift; return c;
  }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function softTex(rgb) { return canvasTex(128, 128, function (g, w) { var r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(' + rgb + ',1)'); r.addColorStop(.35, 'rgba(' + rgb + ',.45)'); r.addColorStop(1, 'rgba(' + rgb + ',0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }); }
  function rockTex(bump) {
    var t = canvasTex(512, 512, function (g, w) {
      g.fillStyle = bump ? '#808080' : '#5d5a60'; g.fillRect(0, 0, w, w);
      for (var i = 0; i < 2600; i++) { var x = rnd(i) * w, y = rnd(i + 9000) * w, r = 2 + rnd(i + 500) * (i < 70 ? 40 : 9), v = rnd(i + 77);
        var c = bump ? Math.round(60 + v * 150) : Math.round(50 + v * 70); g.fillStyle = bump ? 'rgba(' + c + ',' + c + ',' + c + ',.35)' : 'rgba(' + c + ',' + Math.round(c * .96) + ',' + Math.round(c * 1.05) + ',.3)';
        for (var ox = -w; ox <= w; ox += w) for (var oy = -w; oy <= w; oy += w) { g.beginPath(); g.ellipse(x + ox, y + oy, r, r * (.4 + rnd(i + 3) * .8), rnd(i + 5) * 3, 0, 7); g.fill(); } }
      g.strokeStyle = bump ? 'rgba(20,20,20,.35)' : 'rgba(20,18,24,.28)';
      for (i = 0; i < 16; i++) { g.lineWidth = .5 + rnd(i + 40) * 1.1; g.beginPath(); var x0 = rnd(i + 1) * w, y0 = rnd(i + 2) * w; g.moveTo(x0, y0); for (var k = 1; k < 6; k++) g.lineTo(x0 + (rnd(i * 7 + k) - .5) * 90 * k, y0 + k * 22); g.stroke(); }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; if (bump) t.colorSpace = THREE.NoColorSpace; return t;
  }

  function ghostMat(color, emis, op) {
    var m = new THREE.MeshStandardMaterial({ color: color, emissive: emis, roughness: .8, metalness: 0, transparent: true, opacity: op });
    m.onBeforeCompile = function (sh) { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n float fr = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.2); gl_FragColor.rgb += fr * vec3(.30, .44, .62); gl_FragColor.a = clamp(gl_FragColor.a * (.72 + 1.2 * fr), 0., 1.);'); };
    return m;
  }
  function bturn(root, b, ang, axis) {   // turn one bone about the figure's own sideways (or other) axis, in world space
    if (!b) return; var ax = (axis || new THREE.Vector3(1, 0, 0)).clone().applyQuaternion(root.getWorldQuaternion(new THREE.Quaternion()));
    var pq = b.parent.getWorldQuaternion(new THREE.Quaternion()), wq = b.getWorldQuaternion(new THREE.Quaternion()); b.quaternion.copy(pq.invert().multiply(new THREE.Quaternion().setFromAxisAngle(ax, ang).multiply(wq))); b.updateMatrixWorld(true);
  }

  /* ================================================================== the way down and up: one line from the gate to the light */
  //          z    cx   half-width  floor  ceiling
  var PATH = [[60, 0, 3.2, 0, 5], [48, 0, 3.2, 0, 5], [40, 0, 3.4, -1.6, 5.4], [22, 0, 3.6, -6, 6], [17, 0, 6.5, -6, 8.5], [3, 0, 6.5, -6, 8.5], [-1, 0, 5, -6, 7.5],
    [-9, 0, 5, -6, 7], [-14, 0, 14, -6, 13], [-37, 0, 15, -6, 14], [-42, 6, 9, -6, 10], [-46, 10, 3.4, -6, 6], [-80, 10, 3.2, 3, 5.5], [-88, 10, 3.2, 3.6, 5.5]];
  var ZMIN = -81.2, ZMAX = 56, WATER = [5, 15.4];
  function at(z) {
    var P = PATH, i = 0; if (z >= P[0][0]) return { cx: P[0][1], hw: P[0][2], y: P[0][3], ch: P[0][4] };
    while (i < P.length - 2 && z < P[i + 1][0]) i++;
    var a = P[i], b = P[i + 1], k = clamp((a[0] - z) / (a[0] - b[0]), 0, 1), e = ease(k);
    return { cx: lerp(a[1], b[1], e), hw: lerp(a[2], b[2], e), y: lerp(a[3], b[3], k), ch: lerp(a[4], b[4], e) };
  }

  /* ================================================================== Game */
  function Game(root, cfgPath, base) {
    var self = this;
    this.root = root; this.base = base; this.key = 'inferi:' + cfgPath; this.keys = {};
    addCSS(); root.classList.add('ca'); root.classList.add('inf');
    var head = h('div', 'ca-head', null, root);
    this.titleEl = h('div', 'ca-title', 'Orpheus apud Īnferōs<small>Loading…</small>', head);
    var btns = h('div', 'ca-btns', null, head);
    this.bSound = h('button', 'ca-hb', muted ? '🔇 Sound off' : '🔊 Sound on', btns);
    this.bFull = h('button', 'ca-hb', '⛶ Full screen', btns);
    this.bReset = h('button', 'ca-hb', '↺ Start over', btns);
    if (/lyra/.test(location.hash)) { this.bPrev = h('button', 'ca-hb', '▶ Teacher preview: the lyre in the stars', btns); this.bPrev.onclick = function () { if (!self.parade) self.lyra(true); }; }
    this.st = h('div', 'ca-stage', null, root); this.st.tabIndex = 0;
    this.loadEl = h('div', 'ca-load', 'Loading the Underworld…', this.st);
    this.bSound.onclick = function () { muted = !muted; try { localStorage.setItem('dg-muted', muted ? '1' : '0'); } catch (e) {} self.bSound.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
      [self.amb, self.music].forEach(function (a) { if (a) a.muted = muted; }); if (!muted) self.startAmb(); };
    this.bFull.onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen(); };
    this.bReset.onclick = function () { if (self.parade) return; try { localStorage.removeItem(self.key); } catch (e) {} self.state = self.fresh(); self.resetScene(); self.place(); self.refresh(); self.intro(); };
    fetch(base + cfgPath).then(function (r) { if (!r.ok) throw new Error('cfg ' + r.status); return r.json(); }).then(function (cfg) {
      self.cfg = cfg; self.titleEl.innerHTML = esc(cfg.title) + '<small>' + esc(cfg.where) + '</small>';
      load(function (ok) { if (!ok) { self.loadEl.textContent = 'The 3D scene could not load in this browser.'; return; } self.build(); });
    }).catch(function (e) { self.loadEl.textContent = 'The game could not load (' + e.message + ').'; });
  }
  Game.prototype.fresh = function () { return { done: {}, first: {}, tried: {}, finished: false }; };
  Game.prototype.save = function () { try { localStorage.setItem(this.key, JSON.stringify(this.state)); } catch (e) {} };
  // every hard thing in the scene is listed, so figures can be placed clear of it and audit() can prove it
  Game.prototype.solid = function (x, z, r, name) { this.solids.push({ x: x, z: z, r: r, name: name }); };
  Game.prototype.free = function (x, z, r, others) {
    var p = at(z); if (Math.abs(x - p.cx) > p.hw - r - .45) return false;
    if (z > WATER[0] - 1.2 - r && z < WATER[1] + .6 + r) return false;
    if (this.solids.some(function (s) { return Math.hypot(s.x - x, s.z - z) < s.r + r + .12; })) return false;
    return !(others || []).some(function (o) { return Math.hypot(o[0] - x, o[1] - z) < r * 2 + .25; });
  };
  Game.prototype.mesh = function (geo, mat, x, y, z, parent) { var m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); (parent || this.S).add(m); return m; };

  Game.prototype.build = function () {
    var self = this, st = this.st;
    try { this.state = JSON.parse(localStorage.getItem(this.key)) || this.fresh(); } catch (e) { this.state = this.fresh(); }
    var r = this.r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.25;
    st.insertBefore(r.domElement, st.firstChild); this.cv = r.domElement;
    var S = this.S = new THREE.Scene(); S.background = new THREE.Color(0x030409); S.fog = new THREE.FogExp2(0x070a12, .034);
    this.cam = new THREE.PerspectiveCamera(64, 1, .1, 400); this.cam.rotation.order = 'YXZ'; S.add(this.cam);
    S.add(new THREE.AmbientLight(0x56688c, 1.0));
    var lamp = this.lamp = new THREE.PointLight(0xffd9a8, 46, 30, 1.5); lamp.position.set(0, .3, .4); this.cam.add(lamp);   // the glow of the singer: you light your own way
    var M = this.mats = {
      rock: new THREE.MeshStandardMaterial({ map: rockTex(false), bumpMap: rockTex(true), bumpScale: 3, roughness: .95, color: 0xb9b6c4, side: THREE.DoubleSide }),
      stone: new THREE.MeshStandardMaterial({ map: rockTex(false), bumpMap: rockTex(true), bumpScale: 1.5, roughness: .8, color: 0x8d8798 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x2a2530, roughness: .7, metalness: .2 }),
      wood: new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: .9, side: THREE.DoubleSide }),
      gold: new THREE.MeshStandardMaterial({ color: 0xe8b84a, metalness: 1, roughness: .32, emissive: 0x3a2600 }),
      god: new THREE.MeshStandardMaterial({ color: 0x57506a, roughness: .5, metalness: .35, emissive: 0x0d0a18 }),
      robe: new THREE.MeshStandardMaterial({ color: 0x3b3350, roughness: .8, side: THREE.DoubleSide }),
      shade: new THREE.MeshBasicMaterial({ color: 0x9fc0dc, transparent: true, opacity: .3, fog: true }),
      shadeF: ghostMat(0xb4c8de, 0x1a2a40, .66),
      charon: new THREE.MeshStandardMaterial({ color: 0x8a8172, roughness: .9, emissive: 0x14120f }),
      charonRobe: new THREE.MeshStandardMaterial({ color: 0x3d382f, roughness: .95, emissive: 0x0a0908, side: THREE.DoubleSide }),
      eury: ghostMat(0xf2f5ff, 0x5a6a84, 0),
      water: new THREE.MeshStandardMaterial({ color: 0x0c2a2e, roughness: .08, metalness: .75, emissive: 0x04181a, transparent: true, opacity: .93 })
    };
    this.glow = softTex('190,225,255'); this.warm = softTex('255,214,140');
    this.obst = []; this.stations = {}; this.hitMeshes = []; this.anims = []; this.ghosts = []; this.solids = []; this.rocks = [];
    this.cave(); this.river(); this.hall(); this.climb();
    this.cfg.stations.forEach(function (s) { self.station(s); });
    Object.keys(this.stations).forEach(function (k) { self.stations[k].label = h('div', 'ca-label', '', self.st); });
    this.objEl = h('div', 'ca-obj', '', st); this.progEl = h('div', 'ca-prog', '', st);
    this.helpEl = h('div', 'ca-help', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrow keys to walk · drag to look · click a label', st);
    this.luca = h('div', 'ca-luca', '<img alt="Luca"><div class="b"></div>', st); this.luca.style.display = 'none';
    this.choose = h('div', 'ca-choose', '', st);
    this.ldp = h('div', 'ca-ldp', 'The shades are gathering…', st);
    this.pos = new THREE.Vector3(0, 1.65, 54); this.yaw = 0; this.pitch = -.05;
    this.controls(); this.resize(); window.addEventListener('resize', function () { self.resize(); });
    document.addEventListener('fullscreenchange', function () { setTimeout(function () { self.resize(); }, 60); });
    this.loadEl.remove(); this.clock = new THREE.Clock(); this.t = 0;
    this.resetScene(true); this.place(); this.refresh(); this.intro();
    this.loadPeople();
    var loop = function () { requestAnimationFrame(loop); self.frame(); }; loop();
  };

  /* the cave: one long skin of rock around the path, wide where the path is wide */
  Game.prototype.cave = function () {
    var S = this.S, M = this.mats, N = 30, z0 = 60, z1 = -88, rings = z0 - z1 + 1, pos = [], uv = [], idx = [];
    for (var i = 0; i < rings; i++) {
      var z = z0 - i, p = at(z), wet = z > WATER[0] - 1 && z < WATER[1] + 1;
      for (var j = 0; j <= N; j++) {
        var a = -Math.PI / 2 + (j / N) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), jj = j % N;
        var n1 = Math.sin(z * .45 + jj * 1.3) * .5 + Math.sin(z * .19 + jj * 2.9 + 1.7) * .5, n2 = rnd(i * 37 + jj * 11) - .5;
        var X = p.cx + (p.hw + 1.1 + (s > -.2 ? n1 * .7 + n2 * .5 : 0)) * Math.sign(c) * Math.pow(Math.abs(c), .55);
        var Y = s <= 0 ? p.y + (wet ? -1.3 * Math.pow(1 - Math.abs(c), .5) : 0) + n2 * .06 : p.y + (p.ch + n1 * .6 + n2 * .5) * Math.pow(s, .8);
        pos.push(X, Y, z + (s > 0 ? n2 * .5 : 0)); uv.push(j / N * 6, i / 5);
      }
    }
    for (i = 0; i < rings - 1; i++) for (j = 0; j < N; j++) { var q = i * (N + 1) + j; idx.push(q, q + N + 1, q + 1, q + 1, q + N + 1, q + N + 2); }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    this.caveMesh = this.mesh(g, M.rock, 0, 0, 0); this.caveMesh.name = 'cave wall';
    this.rocks.push(this.caveMesh);
    // stalactites (only where they hang well above head height) and fallen rock along the walls
    for (i = 0; i < 90; i++) { var zz = 56 - rnd(i) * 140, pp = at(zz), x = pp.cx + (rnd(i + 200) - .5) * 2 * (pp.hw - .5), len = 1 + rnd(i + 300) * 2.8;
      var top = pp.y + pp.ch * (1 - Math.pow(Math.abs(x - pp.cx) / (pp.hw + 1.1), 2) * .55) + .5; len = Math.min(len, top - pp.y - 3.6); if (len < .5) continue;
      var sp = this.mesh(new THREE.ConeGeometry(.12 + rnd(i + 5) * .25, len, 6), M.rock, x, top - len / 2, zz); sp.rotation.x = Math.PI; sp.name = 'stalactite'; this.rocks.push(sp); }
    for (i = 0; i < 60; i++) { zz = 56 - rnd(i + 900) * 140; if (zz < WATER[1] + 2 && zz > WATER[0] - 2) continue; pp = at(zz); var side = rnd(i + 950) < .5 ? -1 : 1, rr = .35 + rnd(i + 960) * .8;
      var bx = pp.cx + side * (pp.hw + .3 - rnd(i + 970) * .5); if (Math.abs(zz + 35.5) < 5 && Math.abs(bx) < 10) continue;
      var bo = this.mesh(new THREE.DodecahedronGeometry(rr, 0), M.rock, bx, pp.y + rr * .3, zz); bo.rotation.set(rnd(i) * 3, rnd(i + 1) * 3, 0); bo.scale.y = .7; bo.name = 'boulder'; this.rocks.push(bo); this.solid(bx, zz, rr, 'boulder'); this.obst.push([bx, zz, rr + .25]); }
    // the night sky of Greece behind you, at the gate of Taenarus
    var sky = canvasTex(512, 512, function (c2, w) { var gr = c2.createLinearGradient(0, 0, 0, w); gr.addColorStop(0, '#0a1436'); gr.addColorStop(1, '#2b3a66'); c2.fillStyle = gr; c2.fillRect(0, 0, w, w); for (var k = 0; k < 220; k++) { c2.fillStyle = 'rgba(255,255,240,' + (.4 + rnd(k) * .6) + ')'; c2.beginPath(); c2.arc(rnd(k + 1) * w, rnd(k + 2) * w * .8, rnd(k + 3) * 1.6 + .3, 0, 7); c2.fill(); } });
    this.mesh(new THREE.PlaneGeometry(30, 22), new THREE.MeshBasicMaterial({ map: sky, fog: false }), 0, 5, 61.5).rotation.y = Math.PI;
    // the light of the upper world at the end of the climb
    var end = at(-86); this.exit = this.mesh(new THREE.PlaneGeometry(14, 12), new THREE.MeshBasicMaterial({ color: 0xfff4d6, fog: false }), end.cx, end.y + 3, -88.5);
    var L = this.exitL = new THREE.PointLight(0xfff0d0, 0, 60, 1.3); L.position.set(end.cx, end.y + 3, -84); S.add(L);
    var rays = this.exitRays = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.warm, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .0, fog: false })); rays.scale.set(22, 22, 1); rays.position.set(end.cx, end.y + 3, -86); S.add(rays);
    // steps cut into the climb
    for (i = 0; i < 34; i++) { zz = -46.5 - i; pp = at(zz); this.mesh(new THREE.BoxGeometry(pp.hw * 2 + 1.4, .3, 1.02), this.mats.stone, pp.cx, at(zz - .5).y - .14, zz); }
  };

  /* a shade: a hooded, weightless figure of pale light */
  Game.prototype.ghost = function (x, z, yaw, mat, tall) {
    var g = new THREE.Group(), y = at(z).y, hgt = tall || 1; g.position.set(x, y, z); g.rotation.y = yaw || 0; this.S.add(g);
    var prof = [[.02, 0], [.36, .02], [.34, .5], [.27, 1.0], [.3, 1.3], [.23, 1.46], [.17, 1.56], [.19, 1.68], [.16, 1.8], [.08, 1.86], [0, 1.87]].map(function (p) { return new THREE.Vector2(p[0], p[1]); });
    var body = new THREE.Mesh(new THREE.LatheGeometry(prof, 18), mat || this.mats.shade); body.scale.set(1, hgt, .8); g.add(body);
    if (!mat) { var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .22 })); sp.scale.set(1.9, 2.8, 1); sp.position.y = 1.1; g.add(sp); }
    var G = { g: g, body: body, x: x, z: z, y: y, tx: x, tz: z, ph: rnd(x * 13 + z) * 6 }; this.ghosts.push(G); return G;
  };

  /* the Styx, the boat and the ferryman */
  Game.prototype.river = function () {
    var self = this, M = this.mats, y = at(10).y;
    var w = this.water = this.mesh(new THREE.PlaneGeometry(22, WATER[1] - WATER[0] + 3, 24, 12), M.water, 0, y - .28, (WATER[0] + WATER[1]) / 2); w.rotation.x = -Math.PI / 2;
    var p0 = w.geometry.attributes.position.array.slice();
    this.anims.push(function (t) { var a = w.geometry.attributes.position; for (var i = 0; i < a.count; i++) a.array[i * 3 + 2] = Math.sin(p0[i * 3] * .9 + t * 1.1) * .05 + Math.sin(p0[i * 3 + 1] * 1.4 + t * .8) * .04; a.needsUpdate = true; });
    for (var i = 0; i < 9; i++) { var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .12, color: 0x7fd0c0 })); sp.scale.set(7, 2.2, 1); sp.position.set((rnd(i + 30) - .5) * 14, y + .3, WATER[0] + rnd(i + 60) * 10); this.S.add(sp); (function (s, k) { self.anims.push(function (t) { s.position.x += Math.sin(t * .2 + k) * .003; s.material.opacity = .09 + Math.sin(t * .5 + k) * .04; }); })(sp, i); }
    var L = new THREE.PointLight(0x48c8b0, 26, 26, 1.6); L.position.set(0, y + 2.4, 10); this.S.add(L);
    var b = this.boat = new THREE.Group(); b.position.set(0, y - .12, WATER[1] - .9); this.S.add(b);
    var hp = [], hi = [], NZ = 22, NA = 8;
    for (var a = 0; a <= NZ; a++) { var u = a / NZ * 2 - 1, hw = 1.12 * Math.pow(1 - Math.pow(Math.abs(u), 2.2), .7) + .02, top = .62 + 1.0 * Math.pow(Math.abs(u), 3), keel = top - (.62 + .22 * (1 - u * u));
      for (var c = 0; c <= NA; c++) { var q = c / NA * 2 - 1; hp.push(q * hw, keel + (top - keel) * Math.pow(Math.abs(q), 2.4), u * 3.5); } }
    for (a = 0; a < NZ; a++) for (c = 0; c < NA; c++) { var k = a * (NA + 1) + c; hi.push(k, k + 1, k + NA + 1, k + 1, k + NA + 2, k + NA + 1); }
    var hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3)); hg.setIndex(hi); hg.computeVertexNormals();
    b.add(new THREE.Mesh(hg, M.wood));
    var deck = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 5.2), M.wood); deck.rotation.x = -Math.PI / 2; deck.position.y = .3; b.add(deck);
    [-1.6, 0, 1.4].forEach(function (z) { var th = new THREE.Mesh(new THREE.BoxGeometry(2.0, .07, .3), M.wood); th.position.set(0, .6, z); b.add(th); });
    var bow = new THREE.Mesh(new THREE.CylinderGeometry(.05, .09, 1.5, 8), M.wood); bow.position.set(0, 2.1, -3.55); bow.rotation.x = -.3; b.add(bow);
    // the ferryman: a tall dark hooded figure with his pole, in the stern
    var ch = this.ghost(0, 0, Math.PI, M.dark, 1.12); this.ghosts.pop(); this.S.remove(ch.g); ch.g.position.set(.25, .3, 2.2); ch.g.rotation.y = 0; b.add(ch.g); this.charon = ch;
    var pole = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 4.6, 6), M.wood); pole.position.set(.95, 1.5, 2.2); pole.rotation.z = -.16; b.add(pole); this.charonPole = pole;
    var lan = new THREE.PointLight(0xa8ffe0, 5, 9, 1.6); lan.position.set(0, 2.9, -3.75); b.add(lan);
    var ls = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .8, color: 0xa8ffe0 })); ls.scale.set(.7, .7, 1); ls.position.copy(lan.position); b.add(ls);
    this.anims.push(function (t) { b.position.y = y - .12 + Math.sin(t * 1.3) * .03; b.rotation.z = Math.sin(t * .9) * .015; });
  };

  /* the hall of Dis: the dais and thrones; the listening shades; the two famous prisoners */
  Game.prototype.hall = function () {
    this.seatTop = [1.2 + .504 * 2.3, 1.2 + .411 * 2.3];   // Pluto, Proserpina: dais top + (seat-to-sole distance of the figure x its scale)
    var self = this, M = this.mats, y = at(-30).y, T = this.thr = new THREE.Group(); T.position.set(0, y, -35.5); this.S.add(T);
    this.mesh(new THREE.BoxGeometry(13, .4, 6), M.stone, 0, .2, 0, T); this.mesh(new THREE.BoxGeometry(11, .4, 4.6), M.stone, 0, .6, -.4, T); this.mesh(new THREE.BoxGeometry(9, .4, 3.4), M.stone, 0, 1.0, -.8, T);
    [-1, 1].forEach(function (s) {
      var x = s * 1.9, top = self.seatTop[s < 0 ? 0 : 1]; self.mesh(new THREE.BoxGeometry(2.0, top - 1.2, 1.5), M.dark, x, (top + 1.2) / 2, -1.15, T); self.mesh(new THREE.BoxGeometry(2.3, 5.2, .45), M.dark, x, 3.8, -1.9, T);
      [-1, 1].forEach(function (a) { self.mesh(new THREE.BoxGeometry(.3, 1.5, 1.8), M.dark, x + a * 1.0, 2.5, -1.0, T); self.mesh(new THREE.SphereGeometry(.2, 12, 10), M.gold, x + a * 1.0, 3.35, -.2, T); });
      // the crest of the throne: a gabled pediment centered on the back, edged in gold, with a faceted finial and corner ornaments
      var gs = new THREE.Shape(); gs.moveTo(-1.15, 0); gs.lineTo(1.15, 0); gs.lineTo(0, 1.35); gs.lineTo(-1.15, 0);
      self.mesh(new THREE.ExtrudeGeometry(gs, { depth: .45, bevelEnabled: false }), M.dark, x, 6.4, -2.125, T);
      [-1, 1].forEach(function (a) { var rail = self.mesh(new THREE.BoxGeometry(1.84, .09, .53), M.gold, x + a * .575, 6.4 + .675, -1.9, T); rail.rotation.z = -a * Math.atan2(1.35, 1.15);
        var ac = self.mesh(new THREE.ConeGeometry(.17, .5, 4), M.gold, x + a * 1.15, 6.4 + .25, -1.9, T); ac.rotation.y = Math.PI / 4; });
      self.mesh(new THREE.BoxGeometry(2.38, .09, .53), M.gold, x, 6.4, -1.9, T);
      var fin = self.mesh(new THREE.OctahedronGeometry(.24, 0), M.gold, x, 6.4 + 1.35 + .34, -1.9, T); fin.scale.y = 1.7;
      for (var i = 0; i < 4; i++) self.mesh(new THREE.BoxGeometry(.5, 9, .5), M.stone, s * (5.6 + (i % 2) * 2.6), 4.5, -2.6 + (i > 1 ? 1.6 : 0), T);
    });
    var L = new THREE.PointLight(0xcfc8ff, 190, 46, 1.4); L.position.set(0, 7.5, 4); T.add(L); this.thrL = L;
    var L2 = new THREE.PointLight(0x8fb0e0, 80, 60, 1.3); L2.position.set(0, y + 11, -22); this.S.add(L2);
    this.obst.push([0, -35.5, 5.4]);
    [-4.4, 0, 4.4].forEach(function (x) { self.solid(x, -35.6, 3.5, 'dais'); }); this.solid(10.5, -22.5, 1.75, 'the stone of Sisyphus'); this.solid(-10.5, -21.5, 2.35, 'the pool of Tantalus'); this.solid(-11.6, -22.6, .4, 'tree');
    [-1, 1].forEach(function (s) { for (var i = 0; i < 4; i++) self.solid(s * (5.6 + (i % 2) * 2.6), -35.5 - 2.6 + (i > 1 ? 1.6 : 0), .5, 'pillar'); });
    // the shades who come to listen: each one is given a free spot, clear of rock, of the thrones and of the others
    var placed = [], tries = 0; while (placed.length < 16 && tries < 900) { var a = -.2 + rnd(tries + 400) * (Math.PI + .4), d = 7.5 + rnd(tries + 1420) * 5.5, x = Math.cos(a) * d, z = -26.5 + Math.sin(a) * d * .55; tries++;
      if (Math.abs(x) < 2.2 || !this.free(x, z, .45, placed)) continue; placed.push([x, z]); this.ghost(x, z, Math.atan2(-x, -34 - z)); }
  };

  /* the climb: the stone of the law, the footsteps, the light */
  Game.prototype.climb = function () {};

  Game.prototype.station = function (s) {
    var self = this, M = this.mats, g = new THREE.Group(), gy = at(s.z).y; g.position.set(s.x, gy, s.z); this.S.add(g);
    var S = { cfg: s, g: g, home: [s.x, s.z], headY: 2.5, react: function () {}, reset: function () {} }, box = [2.6, 2.6];
    if (s.kind === 'umbrae') {
      // a crowd of shades fills the passage; when you are right they drift to the walls and let the living man through
      var crowd = []; for (var i = 0; i < 9; i++) crowd.push(this.ghost(-2.4 + (i % 5) * 1.2 + (i > 4 ? .6 : 0), s.z - (i > 4 ? 1.4 : 0) - rnd(i) * .5, 0));
      S.reset = function () { crowd.forEach(function (G) { G.tx = G.x; G.tz = G.z; G.g.position.set(G.x, at(G.z).y, G.z); }); };
      S.react = function (quiet) {
        if (!S.spots) { S.spots = []; crowd.forEach(function (G, i) { var side = i % 2 ? 1 : -1, got = null;
          for (var dz = .4; dz < 12 && !got; dz += .45) for (var k = 0; k < 2 && !got; k++) { var z = G.z - dz, x = at(z).cx + side * (at(z).hw - .95 - k * .8); if (self.free(x, z, .42, S.spots)) got = [x, z]; }
          S.spots.push(got || [G.x, G.z]); }); }
        crowd.forEach(function (G, i) { G.tx = S.spots[i][0]; G.tz = S.spots[i][1]; if (quiet) { G.g.position.set(G.tx, at(G.tz).y, G.tz); } }); };
      S.headY = 2.3; box = [6, 2.4];
    } else if (s.kind === 'flumen') {
      S.reset = function () { self.boat.position.z = WATER[1] - .9; if (self.charon) self.charon.g.rotation.y = 0; };
      S.react = function (quiet) { if (quiet) { self.boat.position.z = WATER[0] + 3.4; if (self.charon) self.charon.g.rotation.y = Math.PI; return; } self.ride(); };
      S.headY = 2.9; box = [4, 7];
    } else if (s.kind === 'canis') {
      // Cerberus: the Jennings Dog (a Roman marble of a Molossian guard hound) given three heads, a dark brindle coat, breath and sleep
      var eyeL = new THREE.PointLight(0xffb89a, 22, 14, 1.6); eyeL.position.set(-2.4, 3.3, 1.6); g.add(eyeL); S.eyeL = eyeL; S.asleep = 0; S.heads = []; S.eyes = []; var DS = 3.2;
      S.reset = function () { S.asleep = 0; eyeL.intensity = 26; if (S.dog) self.poseDog(S, 0); };
      S.react = function (quiet) { if (!quiet) self.sfx('whine', .8); self.tween(quiet ? .01 : 4.2, function (k) { S.asleep = ease(k); eyeL.intensity = 26 - 20 * S.asleep; if (S.dog) self.poseDog(S, S.asleep); }); };
      new THREE.GLTFLoader().load(DIR + 'inferi/cerberus.glb', function (gl) {
        var d = gl.scene; d.scale.setScalar(DS); d.rotation.y = -2.68; g.add(d); g.updateMatrixWorld(true); d.position.y -= new THREE.Box3().setFromObject(d, true).min.y - g.position.y; S.dog = d; S.ds = DS; S.y0 = d.position.y;
        var coat = new THREE.MeshStandardMaterial({ color: 0x9c948e, roughness: .9, metalness: 0, vertexColors: true });
        coat.onBeforeCompile = function (sh) {   // short fur: the smooth marble surface is broken up into fine hairs that catch the light
          sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFur;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFur = position;');
          sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vFur;\nfloat fh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }')
            .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nvec3 fp = floor(vFur * vec3(520., 150., 520.)); normal = normalize(normal + .55 * (vec3(fh(fp), fh(fp + 7.), fh(fp + 13.)) - .5));')
            .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= .72 + .56 * fh(floor(vFur * vec3(380., 110., 380.)));'); };
        d.traverse(function (o) { if (/^hd_/.test(o.name)) { S.heads.push(o); o.userData.q0 = o.quaternion.clone(); var hm = null; o.traverse(function (c) { if (c.isMesh && !/eye/.test(c.material.name) && !hm) hm = c; }); if (hm) { hm.geometry.computeBoundingBox(); var bb = hm.geometry.boundingBox, sz = bb.getSize(new THREE.Vector3()); o.userData.skull = new THREE.Vector3(bb.min.x + sz.x * .62, bb.min.y + sz.y * .70, (bb.min.z + bb.max.z) / 2); var pa = hm.geometry.attributes.position, rim = [], step = Math.max(1, Math.floor(pa.count / 6000)); for (var vi = 0; vi < pa.count; vi += step) if (pa.getY(vi) < bb.min.y + .03) rim.push(new THREE.Vector3(pa.getX(vi), pa.getY(vi), pa.getZ(vi))); o.userData.rim = rim; } } if (o.isMesh && /eye/.test(o.material.name)) { o.material = new THREE.MeshBasicMaterial({ color: 0xff8a3a }); S.eyes.push(o); } else if (o.isMesh) o.material = coat; });
        self.poseDog(S, S.asleep || 0);
      });
      // alive: the chest rises and falls, the heads look about; asleep, only slow breathing is left
      this.anims.push(function (t) { if (!S.dog) return; var a = S.asleep, br = Math.sin(t * (1.9 - 1.1 * a)); S.dog.scale.set(S.ds * (1 + .008 * br), S.ds * (1 - .03 * a) * (1 + .004 * br), S.ds * (1 + .008 * br)); S.dog.position.y = S.y0 * S.dog.scale.y / S.ds;
        S.heads.forEach(function (hd, i) { self.headPose(hd, i, a, t); }); });
      this.obst.push([s.x, s.z, 2.9]); this.solid(s.x, s.z, 2.0, 'Cerberus'); S.headY = 4.3; box = [4.4, 4.2];
    } else if (s.kind === 'thronus') {
      S.reset = function () { self.eury && self.euryShow(0); self.thrL.intensity = 190; };
      S.react = function (quiet) { self.tween(quiet ? .01 : 2.5, function (k) { self.thrL.intensity = 190 + 160 * Math.sin(k * Math.PI); }); self.euryCall(quiet); };
      S.headY = 8.6; box = [9, 8];
    } else if (s.kind === 'eurydice') {
      S.reset = function () { self.follow = false; };
      S.react = function () { self.follow = !self.state.done.lumen; };
      S.headY = 2.2; box = [1.6, 2.2];
    } else if (s.kind === 'lex') {
      // the law, cut in stone at the foot of the climb
      var tx = canvasTex(256, 384, function (c, w, hh) { c.fillStyle = '#6c6876'; c.fillRect(0, 0, w, hh); c.fillStyle = '#1c1a22'; c.font = 'bold 86px Georgia'; c.textAlign = 'center'; c.fillText('L E X', w / 2, 150); c.font = '30px Georgia'; c.fillText('NON', w / 2, 232); c.fillText('RESPICIES', w / 2, 276); });
      var slab = this.mesh(new THREE.BoxGeometry(1.5, 2.4, .3), [M.stone, M.stone, M.stone, M.stone, new THREE.MeshStandardMaterial({ map: tx, roughness: .8 }), M.stone], -2.2, 1.2, .2, g); slab.rotation.y = .5;
      S.reset = function () { self.exitGlow(0); };
      S.react = function (quiet) { self.tween(quiet ? .01 : 3, function (k) { self.exitGlow(ease(k) * .55); }); };
      this.obst.push([s.x - 2.2, s.z + .2, .9]); this.solid(s.x - 2.2, s.z + .2, .85, 'the stone of the law'); S.headY = 2.9; box = [3, 2.8];
    } else if (s.kind === 'vestigia') {
      var prints = []; for (var j = 0; j < 10; j++) { var pz = s.z + 2 + j * .75, fp = this.mesh(new THREE.CircleGeometry(.11, 10), new THREE.MeshBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: 0, depthWrite: false }), s.x + (j % 2 ? .17 : -.17) + .5, at(pz).y + .06, pz); fp.rotation.x = -Math.PI / 2 + .26; fp.scale.set(1, 2.2, 1); prints.push(fp); }
      var mist = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .16 })); mist.scale.set(3.4, 1.6, 1); mist.position.set(0, .7, 0); g.add(mist);
      S.reset = function () { prints.forEach(function (p) { p.material.opacity = 0; }); };
      S.react = function (quiet) { prints.forEach(function (p, i) { if (quiet) p.material.opacity = .5; else setTimeout(function () { self.tween(.6, function (k) { p.material.opacity = .5 * k; }); }, i * 260); }); };
      S.headY = 1.7; box = [3, 1.8];
    } else if (s.kind === 'lumen') {
      S.reset = function () { self.gone = false; };
      S.react = function (quiet) { self.exitGlow(1); if (quiet) { self.gone = true; self.follow = false; if (self.eury) self.euryShow(0); } };
      S.headY = 3.4; box = [5, 5];
    }
    var hit = new THREE.Mesh(new THREE.BoxGeometry(box[0], box[1], box[0]), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = box[1] / 2; hit.userData.hit = s.id; g.add(hit); this.hitMeshes.push(hit); S.hit = hit;
    this.stations[s.id] = S;
  };
  // a head only nods a little about the base of its neck and barely turns, so the neck never leaves the shoulders and the heads never meet
  Game.prototype.headPose = function (hd, i, a, t) {
    var q = hd.userData.q0.clone(); q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -(a * (.30 + .03 * i) + (1 - a) * .03 * Math.sin(t * .7 + i * 2))));
    q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (1 - a) * .03 * Math.sin(t * .45 + i * 2.1))); hd.quaternion.copy(q);
  };
  Game.prototype.poseDog = function (S, k) { S.eyes.forEach(function (e) { e.material.color.setRGB(1 - .97 * k, .54 - .52 * k, .23 - .22 * k); e.visible = k < .97; }); };
  Game.prototype.exitGlow = function (k) { this.exitL.intensity = 30 + 260 * k; this.exitRays.material.opacity = .1 + .6 * k; this._glow = k; };

  // the ferryman takes the living man across
  Game.prototype.ride = function () {
    var self = this, b = this.boat, z0 = WATER[1] - .9, z1 = WATER[0] + 3.4, x0 = this.pos.x, pz0 = this.pos.z;
    if (this.parade) return; b.position.z = z0; this.closeChoose();
    this.parade = 'ride'; this.sfx('boat', .8);
    var cg = this.charon && this.charon.g, c0 = cg ? cg.rotation.y : 0;
    this.tween(2.4, function (k) { var e = ease(k); self.pos.x = lerp(x0, -.45, e); self.pos.z = lerp(pz0, z0 - .4, e); if (cg) cg.rotation.y = lerp(c0, Math.PI, ease(clamp(k * 1.25, 0, 1))); }, function () {
      self.tween(7, function (k) { var e = ease(k); b.position.z = lerp(z0, z1, e); self.pos.z = b.position.z - .4; self.pos.x = -.45; }, function () {
        self.tween(1.4, function (k) { self.pos.z = lerp(z1 - .4, WATER[0] - 1.6, ease(k)); self.pos.x = lerp(-.45, 0, ease(k)); }, function () { self.parade = null; self.say('luca-muestra.png', 'You are across the river. No living man has stood here before. Go on, toward the red eyes in the dark.'); });
      });
    });
  };

  /* ================================================================== people: Eurydice, the king and queen, Tantalus and Sisyphus */
  function bone(m, n) { return m.getObjectByName('Bip01_' + n); }
  var CAST = ['senex', 'vir', 'iuvenis', 'anus', 'matrona', 'puella'];
  Game.prototype.loadPeople = function () {
    var self = this, loader = new THREE.GLTFLoader(), names = CAST.concat(['tantalus', 'sisyphus', 'pluto', 'proserpina', 'charon', 'eurydice']), left = names.length, got = {};
    names.forEach(function (k) { loader.load(DIR + 'inferi/' + k + '.glb', function (g) { got[k] = g; fin(); }, undefined, fin); });
    function fin() { self.ldp.textContent = 'The shades are gathering… ' + (names.length - left + 1) + ' / ' + names.length; if (--left) return; self.ldp.remove(); try { self.people(got); } catch (e) { if (window.console) console.error('inferi people', e); } }
  };
  // a shade keeps its own face, hair and dress, but drained of color: pale, cold and faintly lit from within
  var PALE = {};
  function pale(src) {
    if (PALE[src.uuid]) return PALE[src.uuid];
    var solid = /body$/.test(src.name), m = src.clone(); m.color.set(0xc6d2e4); m.emissive = new THREE.Color(0x2c3a52); m.emissiveIntensity = 1; m.roughness = .9; m.metalness = 0; m.transparent = true; m.opacity = .92; m.depthWrite = true; m.normalMap = null;
    if (src.map && src.map.image) { var im = src.map.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; var g = c.getContext('2d'); g.drawImage(im, 0, 0);
      try { var d = g.getImageData(0, 0, c.width, c.height), a = d.data; for (var i = 0; i < a.length; i += 4) { var l = a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11, v = 40 + l * .9; a[i] = v * .94 + a[i] * .05; a[i + 1] = v * .97 + a[i + 1] * .05; a[i + 2] = Math.min(255, v * 1.06 + a[i + 2] * .05); if (solid) a[i + 3] = 255; } g.putImageData(d, 0, 0);
        var t = src.map.clone(); t.image = c; t.needsUpdate = true; m.map = t; m.emissiveMap = t; } catch (e) {} }
    else { var k = src.color.r * .3 + src.color.g * .59 + src.color.b * .11; m.color.setRGB(.42 + k * .5, .46 + k * .5, .54 + k * .5); }
    return (PALE[src.uuid] = m);
  }
  // a posed figure in ancient dress (MakeHuman people in tunics, togas and mantles, built by build_shade.py); pal = drained of color
  Game.prototype.cast = function (g, parent, scale, pal) {
    var m = g.scene.clone(true); m.scale.setScalar(scale || 1); parent.add(m);
    m.traverse(function (o) { if (o.isMesh) { o.frustumCulled = false; o.renderOrder = 2; if (/body$/.test(o.material.name)) { o.material.transparent = false; o.material.alphaTest = 0; o.material.depthWrite = true; } if (pal) o.material = pale(o.material); } });
    return m;
  };
  Game.prototype.people = function (got) {
    var self = this, M = this.mats, T = this.thr.position, y = at(-24).y;
    function put(k, x, yy, z, yaw, scale, pal) { if (!got[k]) return null; var r = new THREE.Group(); r.position.set(x, yy, z); r.rotation.y = yaw || 0; self.S.add(r); var m = self.cast(got[k], r, scale, pal); r.updateMatrixWorld(true); return { root: r, m: m }; }
    // Pluto and Proserpina, larger than life, enthroned: the figures are built seated, with their origin at the seat
    this.seated = [];
    [['pluto', -1.9, 2.3], ['proserpina', 1.9, 2.3]].forEach(function (q, qi) {
      var F = put(q[0], T.x + q[1], T.y + self.seatTop[qi], T.z - 1.2, 0, q[2], false); if (!F) return; self.seated.push({ name: q[0] === 'pluto' ? 'Pluto' : 'Proserpina', m: F.m, floor: T.y + 1.2, front: T.z - 1.15 + .75, sc: q[2] });
      var ht = F.m.getObjectByName('head_top'); if (ht) { var p = ht.getWorldPosition(new THREE.Vector3()), sc = q[2], g = new THREE.Group(); p.y = new THREE.Box3().setFromObject(F.m).max.y; g.position.set(p.x, p.y - .045 * sc, p.z);
        g.add(new THREE.Mesh(new THREE.CylinderGeometry(.1 * sc, .095 * sc, .05 * sc, 20, 1, true), M.gold)); for (var i = 0; i < 8; i++) { var sp = new THREE.Mesh(new THREE.ConeGeometry(.017 * sc, .1 * sc, 4), M.gold); sp.position.set(Math.cos(i * Math.PI / 4) * .097 * sc, .07 * sc, Math.sin(i * Math.PI / 4) * .097 * sc); g.add(sp); } self.S.add(g); }
    });
    var sc2 = new THREE.Group(); sc2.position.set(T.x - 3.25, T.y + 1.4, T.z - .3); this.S.add(sc2);   // the two-pronged scepter of the king of the dead
    sc2.add(new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 4.2, 8), M.gold)); [-1, 1].forEach(function (s) { var pr2 = new THREE.Mesh(new THREE.ConeGeometry(.05, .6, 6), M.gold); pr2.position.set(s * .14, 2.3, 0); sc2.add(pr2); }); var bar = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .34, 6), M.gold); bar.rotation.z = Math.PI / 2; bar.position.y = 2.02; sc2.add(bar);
    // Sisyphus sits on his stone; Tantalus stands in the pool, reaching for the fruit: both have stopped to listen
    var st = this.mesh(new THREE.DodecahedronGeometry(1.25, 1), M.rock, 10.5, y + .8, -22.5); st.scale.y = .8; this.obst.push([10.5, -22.5, 1.9]);
    put('sisyphus', 10.25, y + 1.78, -22.2, -1.9, 1, true);
    var pool = this.mesh(new THREE.CircleGeometry(2.1, 24), M.water, -10.5, y + .04, -21.5); pool.rotation.x = -Math.PI / 2; this.obst.push([-10.5, -21.5, 2.3]);
    put('tantalus', -10.3, y - .3, -21.4, 2.5, 1, true);
    var br = new THREE.Group(); br.position.set(-11.6, y, -22.6); this.S.add(br); var trunk = new THREE.Mesh(new THREE.CylinderGeometry(.09, .2, 3.3, 7), M.dark); trunk.position.y = 1.65; br.add(trunk);
    var limb = new THREE.Mesh(new THREE.CylinderGeometry(.04, .08, 2.2, 6), M.dark); limb.position.set(.8, 3.0, .5); limb.rotation.z = -1.1; limb.rotation.y = -.5; br.add(limb);
    [[1.1, 2.75, .7], [1.5, 2.55, .9], [.7, 2.8, .45]].forEach(function (q) { br.add(new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), M.gold)).position.set(q[0], q[1], q[2]); });
    this.figs = [];
    // Eurydice: her own model (MakeHuman): a young woman with long dark hair, a gold fillet, a white peplos pinned at the shoulders
    var eg = got.eurydice; if (eg) {
      var er = new THREE.Group(), em = eg.scene; er.add(em); em.scale.setScalar(1.05); er.position.set(-5, at(-31).y, -31); this.S.add(er); er.updateMatrixWorld(true);
      var e = this.eury = { root: er, m: em, mats: [], arms: [], speed: 1.15, vis: 0, A: {} };
      em.traverse(function (o) { if (o.isMesh) { o.frustumCulled = false; o.renderOrder = 2; var mt = o.material; mt.emissive = new THREE.Color(mt.map ? 0x8f9ec0 : 0x4a4636); mt.emissiveMap = mt.map || null; mt.emissiveIntensity = mt.map ? .42 : .5; if (/body$/.test(mt.name)) { mt.transparent = false; mt.alphaTest = 0; } mt._t = mt.transparent; mt._o = mt.opacity; e.mats.push(mt); } });
      var eb = function (n) { var r = null; em.traverse(function (o) { if (o.isBone && o.name.replace(/[^a-z0-9]/gi, '').toLowerCase() === n) r = o; }); return r; };
      [['upperarm01l', -1.25, .18], ['upperarm01r', -1.25, -.18], ['lowerarm01l', -.3, 0], ['lowerarm01r', -.3, 0], ['head', .16, 0]].forEach(function (q) { var b = eb(q[0]); if (!b) return; var q0 = b.quaternion.clone(); bturn(er, b, q[1]); if (q[2]) bturn(er, b, q[2], new THREE.Vector3(0, 1, 0)); e.arms.push({ b: b, q0: q0, q1: b.quaternion.clone() }); });
      e.arms.forEach(function (a) { a.b.quaternion.copy(a.q0); });
      e.reach = function (k) { e.arms.forEach(function (a) { a.b.quaternion.slerpQuaternions(a.q0, a.q1, k); }); };
      var halo = e.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.set(2.3, 3.3, 1); halo.position.y = 1.0; halo.renderOrder = 1; er.add(halo);
    }
    // the shades: men and women, old and young, in tunics with togas and mantles, pale and still
    var cast = CAST.map(function (k) { return got[k]; }).filter(Boolean);
    if (cast.length) this.ghosts.forEach(function (G, i) {
      G.g.remove(G.body); G.g.children.slice().forEach(function (c) { if (c.isSprite) c.material.opacity = .08; });
      G.fig = self.cast(cast[(i * 5 + (i >> 2)) % cast.length], G.g, .97 + rnd(i + 70) * .06, true); G.fig.rotation.y = (rnd(i + 33) - .5) * .5;
    });
    // Charon: the old ferryman in a dark tunic and a brown cloak, one hand on his pole
    if (this.charon && got.charon) {
      var cg = this.charon.g; cg.remove(this.charon.body); var cm = this.cast(got.charon, cg, 1.08, false); cg.updateMatrixWorld(true);
      var hr = cm.getObjectByName('hand_R'); if (hr && this.charonPole) { var hp2 = this.boat.worldToLocal(hr.getWorldPosition(new THREE.Vector3())); this.charonPole.scale.y = .74; this.charonPole.position.set(hp2.x, 2.02, hp2.z); this.charonPole.rotation.set(0, 0, 0); cg.attach(this.charonPole); }   // the pole stands on the deck: it must not pierce the hull
    }
    this.resetScene(true); this.refresh();
  };
  Game.prototype.euryShow = function (k) { var e = this.eury; if (!e) return; e.vis = k; e.mats.forEach(function (m) { m.opacity = m._o * k; m.transparent = m._t || k < .999; m.depthWrite = k > .4; }); e.halo.material.opacity = .2 * k; e.root.visible = k > .01; };
  Game.prototype.euryPlay = function (name) { if (this.eury) this.eury.walking = name === 'walk'; };
  // the king and queen call her: she comes from among the new shades, walking slowly because of her wound
  Game.prototype.euryCall = function (quiet) {
    var self = this, e = this.eury, s5 = this.stations.eurydice; if (!e) return;
    if (quiet) { this.euryShow(this.state.done.lumen ? 0 : 1); e.root.position.set(s5.home[0], at(s5.home[1]).y, s5.home[1]); e.root.rotation.y = .4; e.goal = null; return; }
    e.root.position.set(-7, at(-30).y, -31.5); this.tween(2.2, function (k) { self.euryShow(k); }); e.goal = [s5.home[0], s5.home[1]]; e.slow = .6;
  };
  // a walking figure never stands inside the dais, a boulder or any other solid thing: it is moved to the nearest clear spot, on the side given
  Game.prototype.clear = function (x, z, sideX) {
    for (var n = 0; n < 3; n++) this.solids.forEach(function (s) { var dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz), R = s.r + .5; if (d >= R) return; if (d < .05) { dx = (sideX >= s.x ? 1 : -1); dz = 0; d = 1; } x = s.x + dx / d * R; z = s.z + dz / d * R; });
    return [x, z];
  };
  Game.prototype.tickEury = function (dt) {
    var e = this.eury; if (!e) return; var r = e.root, goal = e.goal, sp = e.speed * (e.slow || 1);
    if (this.follow && !this.gone && !this.parade) { goal = this.clear(at(this.pos.z + 3.4).cx + (this.pos.x - at(this.pos.z).cx) * .5, this.pos.z + 3.4, this.pos.x); sp = 3.3; if (Math.hypot(goal[0] - r.position.x, goal[1] - r.position.z) < .6) goal = null; }
    if (goal) { var dx = goal[0] - r.position.x, dz = goal[1] - r.position.z, d = Math.hypot(dx, dz);
      if (d > .08) { var want = Math.atan2(dx, dz), dy = want - r.rotation.y; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; r.rotation.y += dy * Math.min(1, dt * 5); var step = Math.min(d, sp * dt); r.position.x += dx / d * step; r.position.z += dz / d * step; var cl = this.clear(r.position.x, r.position.z, this.pos.x); r.position.x = cl[0]; r.position.z = cl[1]; this.euryPlay('walk'); }
      else { if (e.goal) { e.goal = null; e.slow = 1; } this.euryPlay('idle'); } }
    else this.euryPlay('idle');
    e.gait = (e.gait || 0) + dt * (e.walking ? 5.2 : 0); r.position.y = at(r.position.z).y; e.m.rotation.z = Math.sin(e.gait) * .018 + Math.sin(this.t * .7) * .006; e.m.rotation.x = e.walking ? .035 : 0;
    var s5 = this.stations.eurydice; if (s5) { s5.g.position.set(r.position.x, r.position.y, r.position.z); }
  };

  /* ================================================================== the look back */
  Game.prototype.lookBack = function (then) {
    var self = this, e = this.eury, y0 = this.yaw, p0 = this.pitch, st = this.st; this.parade = 'look'; this.say('', ''); this.luca.style.display = 'none'; this.closeChoose();
    var ez = this.pos.z + 2.7, ex = at(ez).cx + (this.pos.x - at(this.pos.z).cx) * .5; if (e) { e.root.position.set(ex, at(ez).y, ez); e.root.rotation.y = Math.atan2(this.pos.x - ex, this.pos.z - ez); this.euryShow(1); e.reach(0); e.walking = false; }
    var y1 = Math.atan2(-(ex - this.pos.x), -(ez - this.pos.z)); while (y1 - y0 > Math.PI) y1 -= 2 * Math.PI; while (y1 - y0 < -Math.PI) y1 += 2 * Math.PI;
    var dark = h('div', 'ca-dark', '', st), vale = h('div', 'ca-vale', '<span lang="la">“Valē…”</span>', st), echo = h('div', 'ca-vale ca-echo', '<span lang="la">valē…</span>', st), narr = h('div', 'ca-narr', '', st);
    function tell(la, en) { narr.classList.remove('on'); setTimeout(function () { narr.innerHTML = '<span lang="la">' + la + '</span><i>' + en + '</i>'; narr.classList.add('on'); }, 450); }
    if (this.amb) this.amb.volume = .22; this.music = this.sfx('finale', .8); this.lamented = true; var L0 = this.lamp.intensity, g0 = this._glow || 0;
    // 1. he turns: she is there, close behind him
    this.tween(2.4, function (k) { var q = ease(k); self.yaw = lerp(y0, y1, q); self.pitch = lerp(p0, -.07, q); }, function () {
      tell('Orpheus respexit.', 'Orpheus looked back.');
      // 2. she stretches out her arms to him
      self.tween(3.4, function (k) { if (e) { e.reach(ease(k)); e.halo.material.opacity = .2 + .25 * ease(k); } }, function () {
        self.sfx('sigh', .9); dark.classList.add('on'); setTimeout(function () { vale.classList.add('on'); }, 900); setTimeout(function () { echo.classList.add('on'); }, 4300); setTimeout(function () { vale.classList.remove('on'); }, 5200);
        setTimeout(function () { tell('Eurydicē iterum in tenebrās cecidit.', 'Eurydice fell back into the darkness a second time.'); }, 2300);
        // 3. she is drawn back, still reaching, and the dark closes over her
        self.tween(8.5, function (k) { var q = k * k * (3 - 2 * k); if (e) { var z = ez + q * 12; e.root.position.set(lerp(ex, at(z).cx, q), at(z).y, z); self.euryShow(1 - Math.pow(k, 1.8)); }
          self.lamp.intensity = lerp(L0, L0 * .22, q); self.exitGlow(lerp(g0, g0 * .3, q)); self.pitch = lerp(-.07, -.13, q); }, function () {
          self.gone = true; self.follow = false; self.euryShow(0); if (e) e.reach(0); echo.classList.remove('on');
          tell('“Valē,” dīxit, et in umbrās rediit.', '“Farewell,” she said, and went back among the shades.');
          // 4. silence; then he turns to the light alone
          setTimeout(function () {
            narr.classList.remove('on'); dark.classList.remove('on');
            self.tween(3.2, function (k) { var q = ease(k); self.yaw = lerp(y1, y0, q); self.pitch = lerp(-.13, .05, q); self.lamp.intensity = lerp(L0 * .22, L0, q); self.exitGlow(lerp(g0 * .3, g0, q)); }, function () {
              [dark, vale, echo, narr].forEach(function (x) { x.remove(); }); if (self.amb) self.amb.volume = .68; self.parade = null; self.luca.style.display = '';
              self.say('luca-piensa.png', 'She is gone. Orpheus stands alone at the edge of the light. Finish the story: click <b>the light of the sky</b>.'); if (then) then();
            });
          }, 3800);
        });
      });
    });
  };

  /* ================================================================== the double check: nothing may stand in rock, float, sink or overlap */
  Game.prototype.audit = function () {
    var self = this, bad = [], rc = new THREE.Raycaster(), acts = [];
    function feet(o) { var min = Infinity; o.updateWorldMatrix(true, false); o.updateMatrixWorld(true); o.traverse(function (c) { if (!c.isMesh || !c.visible || c.isSprite) return; var b; if (c.isSkinnedMesh) { c.skeleton.update(); c.computeBoundingBox(); b = c.boundingBox.clone(); } else { if (!c.geometry.boundingBox) c.geometry.computeBoundingBox(); b = c.geometry.boundingBox.clone(); } b.applyMatrix4(c.matrixWorld); if (b.min.y < min) min = b.min.y; }); return min; }
    function probe(name, x, z, r, fy, tol) {
      var p = at(z); if (Math.abs(x - p.cx) > p.hw - r) bad.push(name + ': stands outside the open floor');
      for (var hi = 0; hi < 3; hi++) for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; rc.set(new THREE.Vector3(x, p.y + .35 + hi * .65, z), new THREE.Vector3(Math.cos(a), 0, Math.sin(a))); rc.far = r; var hit = rc.intersectObjects(self.rocks, false)[0]; if (hit) { bad.push(name + ': inside or touching ' + (hit.object.name || 'rock')); hi = 9; break; } }
      self.solids.forEach(function (s) { if (Math.hypot(s.x - x, s.z - z) < s.r + r - .02) bad.push(name + ': overlaps ' + s.name); });
      if (fy != null && Math.abs(fy - p.y) > (tol || .06)) bad.push(name + ': feet are ' + (fy - p.y).toFixed(2) + ' m ' + (fy > p.y ? 'above' : 'below') + ' the floor');
      acts.push([name, x, z, r]);
    }
    this.ghosts.forEach(function (G, i) { var P = G.g.position, f = G.fig ? feet(G.fig) : null; probe('shade ' + (i + 1), P.x, P.z, .36, f, .08); if (Math.hypot(G.tx - P.x, G.tz - P.z) > .3) probe('shade ' + (i + 1) + ' (where it moves to)', G.tx, G.tz, .36); });
    if (this.eury && this.eury.vis > .5) { var E = this.eury.root.position; probe('Eurydice', E.x, E.z, .34, feet(this.eury.m), .05); }
    var c = this.stations.canis; if (c && c.dog) { c.dog.scale.setScalar(c.ds); var dy = feet(c.dog) - c.g.position.y; if (Math.abs(dy) > .05) bad.push('Cerberus: paws are ' + dy.toFixed(2) + ' m from the floor');
      var cp = c.g.position, hitC = false; for (var hc = 0; hc < 4 && !hitC; hc++) for (var kc = 0; kc < 16 && !hitC; kc++) { var ac = kc * Math.PI / 8; rc.set(new THREE.Vector3(cp.x, cp.y + .3 + hc * .45, cp.z), new THREE.Vector3(Math.cos(ac), 0, Math.sin(ac))); rc.far = 1.7; var hh = rc.intersectObjects(self.rocks, false)[0]; if (hh) { hitC = true; bad.push('Cerberus: inside or touching ' + (hh.object.name || 'rock')); } }
      var pc = at(cp.z); if (Math.abs(cp.x - pc.cx) > pc.hw - 1.7) bad.push('Cerberus: too close to the cave wall');
      // the three heads, through the whole range of their movement: skulls must stay apart, necks must stay in the shoulders
      var q0s = c.heads.map(function (hd) { return hd.quaternion.clone(); }), R = .105 * c.ds, bodyM = null; c.dog.traverse(function (o) { if (o.isMesh && o.name === 'body') bodyM = o; });
      [0, .5, 1].forEach(function (a) { [0, 1.6, 3.3, 5.1, 7.4].forEach(function (t) {
        c.heads.forEach(function (hd, i) { self.headPose(hd, i, a, t); }); c.dog.updateMatrixWorld(true);
        var P = c.heads.map(function (hd) { return hd.localToWorld(hd.userData.skull.clone()); });
        for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) if (P[i].distanceTo(P[j]) < R * 1.9) bad.push('Cerberus: heads ' + (i + 1) + ' and ' + (j + 1) + ' meet (asleep ' + a + ')');
        if (bodyM) { var top = new THREE.Box3().setFromObject(bodyM).max.y; c.heads.forEach(function (hd, i) { var hi = -Infinity; (hd.userData.rim || []).forEach(function (r) { var y = hd.localToWorld(r.clone()).y; if (y > hi) hi = y; }); if (hi > top - .008 * c.ds) bad.push('Cerberus: the neck of head ' + (i + 1) + ' shows a gap at the shoulders (asleep ' + a + ')'); }); }
      }); });
      c.heads.forEach(function (hd, i) { hd.quaternion.copy(q0s[i]); }); }
    // the king and queen: soles on the dais, knees and shins clear in front of the seat
    (this.seated || []).forEach(function (F) { var bx = new THREE.Box3().setFromObject(F.m), d = bx.min.y - F.floor;
      if (Math.abs(d) > .07) bad.push(F.name + ': feet are ' + d.toFixed(2) + ' m ' + (d > 0 ? 'above' : 'below') + ' the dais');
      if (bx.max.z - F.front < .22 * F.sc) bad.push(F.name + ': legs are inside the throne'); });
    for (var i = 0; i < acts.length; i++) for (var j = i + 1; j < acts.length; j++) { if (acts[i][0].split(' (')[0] === acts[j][0].split(' (')[0]) continue; if (Math.hypot(acts[i][1] - acts[j][1], acts[i][2] - acts[j][2]) < acts[i][3] + acts[j][3] - .12) bad.push(acts[i][0] + ' and ' + acts[j][0] + ': standing in each other'); }
    return bad;
  };

  Game.prototype.tween = function (dur, fn, end) { this.tweens = this.tweens || []; this.tweens.push({ t: 0, dur: dur, fn: fn, end: end }); };
  Game.prototype.startAmb = function () {
    if (muted || !this.cfg.audio) return;
    if (!this.amb) { this.amb = new Audio(this.base + this.cfg.audio.amb); this.amb.loop = true; this.amb.volume = .68; }
        var p = this.amb.play(); if (p && p.catch) p.catch(function () {});
  };
  Game.prototype.sfx = function (k, vol) { if (muted || !this.cfg.audio[k]) return null; var src = this.cfg.audio[k];
    if (Array.isArray(src)) { var last = this._last = this._last || {}, i; do { i = Math.floor(Math.random() * src.length); } while (src.length > 1 && i === last[k]); last[k] = i; src = src[i]; }   // a different take each time, never the same twice in a row
    var a = new Audio(this.base + src); a.volume = vol == null ? .85 : vol; var p = a.play(); if (p && p.catch) p.catch(function () {}); return a; };

  Game.prototype.resize = function () { var w = this.st.clientWidth, hh = this.st.clientHeight; if (!w || !hh) return; this.r.setSize(w, hh, false); this.cam.aspect = w / hh; this.cam.updateProjectionMatrix(); };
  Game.prototype.controls = function () {
    var self = this, st = this.st, cv = this.cv, down = null;
    st.addEventListener('keydown', function (e) {
      if (e.target !== st) return;
      var k = e.key.toLowerCase(); if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].indexOf(k) >= 0) { self.keys[k] = true; e.preventDefault(); self.startAmb(); }
    });
    st.addEventListener('keyup', function (e) { self.keys[e.key.toLowerCase()] = false; });
    st.addEventListener('blur', function () { self.keys = {}; });
    cv.addEventListener('pointerdown', function (e) { ctx(); self.startAmb(); st.focus({ preventScroll: true }); down = { x: e.clientX, y: e.clientY, moved: 0 }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
    cv.addEventListener('pointermove', function (e) {
      self.mouse = self.ndc(e.clientX, e.clientY);
      if (down && !self.parade) { var dx = e.clientX - down.x, dy = e.clientY - down.y; down.moved += Math.abs(dx) + Math.abs(dy); down.x = e.clientX; down.y = e.clientY;
        if (down.moved > 5) { self.yaw -= dx * .005; self.pitch = clamp(self.pitch - dy * .004, -.7, .6); } }
    });
    cv.addEventListener('pointerup', function () { var click = down && down.moved <= 5; down = null; if (click && !self.parade) self.open(self.pick(self.mouse)); });
    cv.addEventListener('pointerleave', function () { self.mouse = null; });
  };
  Game.prototype.ndc = function (cx, cy) { var b = this.cv.getBoundingClientRect(); return new THREE.Vector2((cx - b.left) / b.width * 2 - 1, -(cy - b.top) / b.height * 2 + 1); };
  Game.prototype.pick = function (m) { if (!m) return null; var rc = new THREE.Raycaster(); rc.setFromCamera(m, this.cam); var hit = rc.intersectObjects(this.hitMeshes, false)[0]; return hit ? hit.object.userData.hit : null; };
  Game.prototype.say = function (img, html) {
    if (img) this.luca.querySelector('img').src = this.base + this.cfg.luca + img; this.luca.querySelector('.b').innerHTML = html; this.luca.style.display = html ? '' : 'none';
  };
  Game.prototype.closeChoose = function () { this.choose.classList.remove('on'); this.cur = null; if (this.st) this.st.focus({ preventScroll: true }); };
  Game.prototype.count = function () { var st = this.state; return this.cfg.stations.filter(function (s) { return st.done[s.id]; }).length; };
  Game.prototype.next = function () { var st = this.state; return this.cfg.stations.filter(function (s) { return !st.done[s.id]; })[0]; };
  Game.prototype.card = function (img, html, btn, fn, alt, altFn) {
    var self = this; this.cardOn = true;
    var c = h('div', 'ca-card', '<div class="in"><img src="' + this.base + this.cfg.luca + img + '" alt="Luca"><div>' + html + '<button class="go">' + esc(btn) + '</button>' + (alt ? '<button class="alt">' + esc(alt) + '</button>' : '') + '</div></div>', this.st);
    function close() { c.remove(); self.cardOn = false; self.st.focus({ preventScroll: true }); }
    c.querySelector('.go').onclick = function () { close(); if (fn) fn(); };
    if (alt) c.querySelector('.alt').onclick = function () { close(); if (altFn) altFn(); };
  };
  Game.prototype.confetti = function (n, cols) {
    var st = this.st;
    for (var i = 0; i < n; i++) { var c = h('div', 'ca-conf', null, st); c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length];
      c.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(' + (st.clientHeight + 40) + 'px) rotate(' + (360 + Math.random() * 360) + 'deg)' }], { duration: 2400 + Math.random() * 2000, delay: Math.random() * 1500, easing: 'ease-in', fill: 'forwards' }); }
    setTimeout(function () { [].forEach.call(st.querySelectorAll('.ca-conf'), function (e) { e.remove(); }); }, 6500);
  };

  Game.prototype.resetScene = function (keepDone) {
    var self = this; this.follow = false; this.gone = false;
    this.cfg.stations.forEach(function (s) { var S = self.stations[s.id]; if (!S) return; S.reset(); if (keepDone && self.state.done[s.id]) S.react(true); });
    if (this.choose) this.closeChoose();
  };
  // where you stand when the game opens: at the gate, or just before the next unfinished stop
  Game.prototype.place = function () {
    var nx = this.next(), n = this.count();
    if (!n) { this.pos.set(0, 1.65, 54); this.yaw = 0; }
    else { var z = nx ? nx.stop + 2.5 : -76; if (z > WATER[0] - 1.5 && z < WATER[1] + .3) z = WATER[1] + 1.5; this.pos.set(at(z).cx, 1.65, z); this.yaw = 0; }
    if (this.eury && this.follow) { this.eury.root.position.set(at(this.pos.z + 3.4).cx, 0, this.pos.z + 3.4); }
    this.pitch = -.05;
  };
  Game.prototype.blocked = function (nx, nz) {
    var p = at(nz); if (Math.abs(nx - p.cx) > p.hw - .7 || nz < ZMIN || nz > ZMAX) return true;
    if (nz > WATER[0] - .9 && nz < WATER[1]) return true;
    var nxt = this.next(); if (nxt && nz < nxt.stop) return true;
    return this.obst.some(function (o) { return Math.hypot(o[0] - nx, o[1] - nz) < o[2]; });
  };

  /* ================================================================== the sentences */
  Game.prototype.open = function (id) {
    if (!id || this.cardOn || this.parade) return;
    var self = this, S = this.stations[id], s = S.cfg, st = this.state;
    var d = Math.hypot(this.pos.x - S.g.position.x, this.pos.z - S.g.position.z);
    if (d > (s.reach || 11)) { this.say('luca-muestra.png', 'Walk closer to <b>' + esc(s.label) + '</b> first. Use <b>W</b> or the up arrow.'); return; }
    var nxt = this.next(); if (!st.done[id] && nxt && nxt.id !== id) { this.say('luca-muestra.png', 'First things first: the story goes in order. Next is <b>' + esc(nxt.label) + '</b>.'); return; }
    if (id === 'lumen' && !st.done[id] && !this.gone) { this.lookBack(function () { self.open(id); }); return; }
    var done = !!st.done[id], c = this.choose; this.cur = id;
    var opts = shuffle([s.ans].concat(Object.keys(s.opts)));
    var gap = done ? '<span class="gap ok">' + esc(s.ans) + '</span>' : '<span class="gap">?</span>', F = s.forms;
    var rows = F.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('');
    c.innerHTML = '<div class="k">' + esc(s.label) + ' · <span lang="la">' + esc(s.word) + '</span> (' + esc(s.mean) + ')</div>'
      + '<div class="s" lang="la">' + esc(s.la).replace('___', gap) + '</div><div class="en">' + esc(s.en) + '</div>'
      + '<div class="opts">' + (done ? '' : opts.map(function (o) { return '<button lang="la">' + esc(o) + '</button>'; }).join('')) + '</div>'
      + '<div class="fb' + (done ? ' ok' : '') + '">' + (done ? '✓ ' + esc(s.why) : 'Pick the Latin that fits the gap.') + '</div>'
      + '<div class="row"><button class="fm">📖 ' + esc(F.btn) + '</button><button class="cl">Close</button></div>'
      + '<div class="ca-forms"><h4 lang="la">' + esc(F.head) + '</h4><table><tr>' + F.cols.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' + rows + '</table>' + (F.note ? '<p class="nt">' + esc(F.note) + '</p>' : '') + '</div>';
    c.classList.add('on');
    c.querySelector('.fm').onclick = function () { c.querySelector('.ca-forms').classList.toggle('on'); };
    c.querySelector('.cl').onclick = function () { self.closeChoose(); };
    [].forEach.call(c.querySelectorAll('.opts button'), function (b) {
      b.onclick = function () {
        if (b.classList.contains('no') || st.done[id]) return;
        var v = b.textContent, fb = c.querySelector('.fb');
        if (v === s.ans) {
          b.classList.add('yes'); st.done[id] = true; if (!st.tried[id]) st.first[id] = true; self.save();
          self.sfx('lyre', .6);
          c.querySelector('.gap').outerHTML = '<span class="gap ok">' + esc(s.ans) + '</span>';
          fb.className = 'fb ok'; fb.innerHTML = '✓ ' + esc(s.why) + '<br>' + esc(s.react);
          [].forEach.call(c.querySelectorAll('.opts button'), function (x) { if (x !== b) x.classList.add('no'); });
          self.refresh(); self.say('luca-bien.png', '<b>Well done!</b> ' + esc(s.react));
          var all = self.count() === self.cfg.stations.length;
          setTimeout(function () { if (self.cur === id) self.closeChoose(); if (id !== 'flumen') self.face(S); S.react(); if (all) setTimeout(function () { self.finale(); }, 3200); }, 1700);
        } else {
          b.classList.add('no'); st.tried[id] = true; self.save(); no();
          fb.className = 'fb'; fb.textContent = s.opts[v] + ' Try again.';
          self.say('luca-piensa.png', 'Find the verb of saying, knowing or thinking first. Then ask: who, and when? The <b>📖</b> button shows the forms.');
        }
      };
    });
  };
  Game.prototype.face = function (S) {
    var self = this, y0 = this.yaw, dx = S.g.position.x - this.pos.x, dz = S.g.position.z - this.pos.z, y1 = Math.atan2(-dx, -dz), p0 = this.pitch, d = Math.hypot(dx, dz);
    var p1 = clamp(Math.atan2(S.headY * .7 + S.g.position.y - this.cam.position.y, Math.max(d, 4)), -.3, .5);
    while (y1 - y0 > Math.PI) y1 -= 2 * Math.PI; while (y1 - y0 < -Math.PI) y1 += 2 * Math.PI;
    this.tween(.8, function (k) { var e = ease(k); self.yaw = y0 + (y1 - y0) * e; self.pitch = p0 + (p1 - p0) * e; });
  };
  Game.prototype.refresh = function () {
    var n = this.count(), N = this.cfg.stations.length, nx = this.next();
    this.progEl.textContent = '🎵 ' + n + ' / ' + N;
    this.objEl.innerHTML = nx ? 'You are Orpheus, among the <b lang="la">īnferī</b> (the dead). ' + (n ? 'Next: <b>' + esc(nx.label) + '</b>.' : 'Walk down into the dark. Start with <b>' + esc(nx.label) + '</b>.') : '<b>The story is told.</b> Every sentence is done.';
  };
  Game.prototype.intro = function () {
    var self = this, n = this.count();
    this.card('luca-hola.png', '<h3>Orpheus apud Īnferōs</h3><p>You are Orpheus, at the gate of Taenarus. Go down to the kingdom of the dead and bring Eurydice back. Eight places on the way each hold a Latin sentence that <b>reports</b> what someone says, knows, thinks or believes. One word is missing.</p>'
      + '<ol><li>Walk with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or the arrow keys. Drag the picture to look around.</li><li>Click a label. Pick the Latin that fits the gap.</li><li>Get it right and the Underworld answers. The story goes in order, as Ovid tells it.</li></ol>'
      + '<p>Stuck? Every sentence has a <b>📖</b> button that shows the forms. Wrong picks are fine: you can try again.</p><p><b>Get all eight right on the first try to see what became of Orpheus\'s lyre.</b></p>',
      n ? 'Keep going (' + n + ' of 8 done)' : 'Go down', function () {
      self.say('luca-hola.png', n ? 'Welcome back. The way goes on, deeper into the dark.' : 'Hello! I am Luca. Tonight you are Orpheus. Walk forward, down into the cave. The shades are waiting.'); self.startAmb(); ctx();
    });
  };
  Game.prototype.finale = function () {
    var self = this, st = this.state, first = Object.keys(st.first).length;
    st.finished = true; this.save();
    try { this.root.dispatchEvent(new CustomEvent('mw-game', { bubbles: true, detail: { game: 'inferi', first: first, of: 8 } })); } catch (e) {}
    if (first === 8) { this.lyra(false); return; }
    if (!this.lamented) this.sfx('finale', .85);
    this.card('luca-lee.png', '<h3>Valē</h3><p>Orpheus lost Eurydice a second time. Ovid says he sat seven days on the riverbank. But his song was not lost: we are still telling it two thousand years later.</p><p>You chose all eight forms, <b>' + first + ' of 8</b> on the first try.</p>'
      + '<p><b>What became of the lyre?</b> Get all eight right on the first try and an ancient star story will show you. Press <b>Start over</b> to try for 8 of 8.</p>',
      'Start over and try for 8 of 8', function () { self.bReset.onclick(); }, 'Stay in the Underworld');
  };

  /* ================================================================== 8 of 8: the lyre among the stars */
  Game.prototype.lyra = function (preview) {
    var self = this, S = this.S, G = this.sky = new THREE.Group(); this.parade = 'lyra'; this.closeChoose(); this.say('', ''); this.luca.style.display = 'none';
    this._fog = S.fog; S.fog = null; this._bg = S.background; S.background = new THREE.Color(0x02030c); S.children.forEach(function (o) { if (o !== self.cam) { o.userData.was = o.visible; o.visible = false; } }); S.add(G);
    if (this.amb) this.amb.pause(); this.music = this.sfx('stars', .8);
    var pts = [], n = 1400; for (var i = 0; i < n; i++) { var a = rnd(i) * Math.PI * 2, e = Math.asin(rnd(i + 5000) * .98), R = 180; pts.push(Math.cos(a) * Math.cos(e) * R, Math.sin(e) * R + 4, Math.sin(a) * Math.cos(e) * R); }
    var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    var stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xdfe8ff, size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0 })); G.add(stars);
    // the constellation Lyra: Vega, and the small parallelogram below it
    var C = new THREE.Group(); C.position.set(-6, 60, -100); C.scale.setScalar(19); G.add(C);
    var st = { vega: [0, 1.55, 0, 2.6], eps: [.62, 1.75, 0, 1.1], zeta: [.42, 1.0, 0, 1.2], delta: [1.05, .62, 0, 1.2], beta: [-.1, -.55, 0, 1.5], gamma: [.62, -.95, 0, 1.5] }, lines = [['vega', 'eps'], ['vega', 'zeta'], ['eps', 'zeta'], ['zeta', 'delta'], ['delta', 'gamma'], ['gamma', 'beta'], ['beta', 'zeta']], spr = {}, segs = [];
    Object.keys(st).forEach(function (k) { var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: self.glow, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); s.position.set(st[k][0], st[k][1], 0); s.scale.setScalar(.34 * st[k][3]); C.add(s); spr[k] = s; });
    lines.forEach(function (l) { var g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(st[l[0]][0], st[l[0]][1], 0), new THREE.Vector3(st[l[1]][0], st[l[1]][1], 0)]); var ln = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0 })); C.add(ln); segs.push(ln); });
    // a golden lyre, drawn over the stars
    var ly = canvasTex(512, 640, function (c, w, hh) { c.strokeStyle = '#ffd98a'; c.lineCap = 'round'; c.shadowColor = '#ffb040'; c.shadowBlur = 18; c.lineWidth = 15;
      [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(w / 2 + s * 70, 520); c.bezierCurveTo(w / 2 + s * 250, 430, w / 2 + s * 40, 250, w / 2 + s * 170, 80); c.stroke(); });
      c.beginPath(); c.moveTo(w / 2 - 185, 130); c.lineTo(w / 2 + 185, 130); c.stroke(); c.beginPath(); c.ellipse(w / 2, 540, 105, 62, 0, 0, 7); c.stroke(); c.lineWidth = 4; for (var k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(w / 2 + k * 26, 132); c.lineTo(w / 2 + k * 20, 500); c.stroke(); } });
    var lyre = new THREE.Sprite(new THREE.SpriteMaterial({ map: ly, transparent: true, opacity: 0, depthWrite: false })); lyre.scale.set(3.4, 4.25, 1); lyre.position.set(.45, .35, -.1); C.add(lyre);
    this.banner = h('div', 'ca-banner', '<span lang="la">Lyra</span><small>' + (preview ? 'Teacher preview' : '8 of 8 on the first try') + '</small>', this.st);
    this.skip = h('button', 'ca-skip', 'Skip ▶', this.st); this.skip.onclick = function () { self.endLyra(); };
    var y0 = this.yaw, p0 = this.pitch; this.T0 = this.t;
    this.skyTick = function (t) {
      var k = t - self.T0; self.yaw = lerp(y0, 0, clamp(k / 4, 0, 1)); self.pitch = lerp(p0, .56, ease(clamp(k / 5, 0, 1)));
      stars.material.opacity = clamp(k / 4, 0, 1) * (.8 + Math.sin(t * 3) * .05); G.rotation.y = k * .004;
      Object.keys(spr).forEach(function (key, i) { spr[key].material.opacity = clamp((k - 4 - i * 1.1) / 1.2, 0, 1) * (.85 + Math.sin(t * 4 + i) * .15); });
      segs.forEach(function (ln, i) { ln.material.opacity = clamp((k - 11 - i * .7) / 1, 0, 1) * .8; });
      lyre.material.opacity = clamp((k - 17) / 3, 0, 1) * .9;
      if (k > 12 && !self._said) { self._said = true; self.luca.style.display = ''; self.say('luca-eureka.png', 'An ancient star story says the Muses set the lyre of Orpheus among the stars (Hyginus, <i>Astronomica</i> 2.7). It is still there: the constellation <b lang="la">Lyra</b>. Its brightest star is Vega.'); }
      if (k > 34) self.endLyra();
    };
  };
  Game.prototype.endLyra = function () {
    var self = this, S = this.S; if (!this.sky) return; this.skyTick = null; S.remove(this.sky); this.sky = null; this._said = false; S.fog = this._fog; S.background = this._bg; S.children.forEach(function (o) { if (o.userData.was != null) { o.visible = o.userData.was; o.userData.was = null; } });
    if (this.banner) this.banner.remove(); if (this.skip) this.skip.remove(); if (this.music) { this.music.pause(); this.music = null; }
    this.parade = null; this.pitch = 0; this.startAmb(); if (this.eury) this.euryShow(this.eury.vis);
    this.card('luca-eureka.png', '<h3>Lyra</h3><p><b>Eight of eight on the first try.</b> You told the whole story of Orpheus in reported speech: who said it, who knew it, and when.</p><p>On a clear summer night, look for Vega, high overhead. The little lyre hangs just below it.</p>', 'Stay in the Underworld', null, 'Start over', function () { self.bReset.onclick(); });
  };

  Game.prototype.frame = function () {
    var raw = this.clock.getDelta(), dt = Math.min(raw, .05), dtT = Math.min(raw, .4), K = this.keys, self = this; this.t += dt;   // scenes (the boat, the look back) keep real time even on a slow computer
    if (!this.parade) {
      var turn = (K.a || K.arrowleft ? 1 : 0) - (K.d || K.arrowright ? 1 : 0), go = (K.w || K.arrowup ? 1 : 0) - (K.s || K.arrowdown ? 1 : 0);
      if (this.choose.classList.contains('on') || this.cardOn) { turn = go = 0; }
      this.yaw += turn * 1.6 * dt;
      if (go) {
        var nx = this.pos.x - Math.sin(this.yaw) * go * 3.6 * dt, nz = this.pos.z - Math.cos(this.yaw) * go * 3.6 * dt;
        if (!this.blocked(nx, nz)) { this.pos.x = nx; this.pos.z = nz; }
        else if (!this.blocked(nx, this.pos.z)) this.pos.x = nx; else if (!this.blocked(this.pos.x, nz)) this.pos.z = nz;
        else if (go > 0 && this.next() && nz < this.next().stop && this.t - (this._warn || -9) > 6) { this._warn = this.t; this.say('luca-muestra.png', 'The way is closed until you finish <b>' + esc(this.next().label) + '</b>. Click its label.'); }
      }
      if (this.state.done.flumen && this.pos.z > WATER[1] - .1 && this.pos.z < WATER[1] + 1.3 && go > 0) this.ride();
      // Pluto's law: on the climb, do not look back at her
      if (this.follow && !this.gone && Math.cos(this.yaw) < -.55 && this.t - (this._law || -99) > 14) { this._law = this.t; this.say('luca-piensa.png', 'Careful! Remember the law of Pluto: <b lang="la">Ad coniugem nōn respiciēs.</b> Do not look back at her. Keep climbing.'); }
    }
    var gy = at(this.pos.z).y + (this.parade === 'ride' ? .55 : 0); this.pos.y += (gy + 1.65 - this.pos.y) * Math.min(1, dt * 8);
    if (this.skyTick) { this.skyTick(this.t); this.cam.position.set(0, 2, 0); } else this.cam.position.copy(this.pos);
    this.cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    (this.tweens || []).forEach(function (tw) { tw.t += dtT; var k = Math.min(1, tw.t / tw.dur); tw.fn(k); if (k >= 1) { tw.done = true; if (tw.end) tw.end(); } });
    this.tweens = (this.tweens || []).filter(function (tw) { return !tw.done; });
    this.anims.forEach(function (f) { f(self.t); });
    this.ghosts.forEach(function (G) { var p = G.g.position; p.x += (G.tx - p.x) * Math.min(1, dt * 1.2); p.z += (G.tz - p.z) * Math.min(1, dt * 1.2); p.y = at(p.z).y; });
    
    this.tickEury(dt);
    if (this.exitRays) this.exitRays.material.rotation = this.t * .05;
    var hv = this.parade ? null : this.pick(this.mouse); this.cv.classList.toggle('hot', !!hv);
    var w = this.st.clientWidth, hh = this.st.clientHeight, st = this.state, nxt = this.next(), pos = this.cam.position;
    Object.keys(this.stations).forEach(function (k) {
      var S = self.stations[k], L = S.label, gp = S.g.position, v = new THREE.Vector3(gp.x, gp.y + S.headY + .3, gp.z).project(self.cam);
      var d = Math.hypot(pos.x - gp.x, pos.z - gp.z), isNext = !!(nxt && nxt.id === k), hide = k === 'eurydice' && (!self.eury || self.eury.vis < .5);
      if (self.parade === 'lyra' || self.parade === 'look' || hide || v.z > 1 || Math.abs(v.x) > 1.2 || (d > 15 && !isNext) || d > 34) { L.style.display = 'none'; return; }
      L.style.display = ''; L.style.left = ((v.x + 1) / 2 * w) + 'px'; L.style.top = ((1 - v.y) / 2 * hh) + 'px';
      var html = (st.done[k] ? '✓ ' : '') + '<span lang="la">' + esc(S.cfg.word) + '</span><i>' + esc(S.cfg.label) + '</i>';
      if (L._h !== html) { L.innerHTML = html; L._h = html; }
      L.classList.toggle('ok', !!st.done[k]); L.classList.toggle('hover', hv === k); L.classList.toggle('next', isNext);
    });
    this.fpsN = (this.fpsN || 0) + 1; this.fpsT = (this.fpsT || 0) + dt;
    if (this.fpsT > 4) { var fps = this.fpsN / this.fpsT; this.fps = fps; this.fpsN = this.fpsT = 0; if (fps < 35 && !this.lowQ) { this.lowQ = true; this.r.setPixelRatio(1); this.resize(); } }
    this.r.render(this.S, this.cam);
  };

  /* three.js + the glTF loader, once per page */
  var waiting = null;
  function script(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function load(cb) {
    if (THREE && THREE.GLTFLoader) { cb(true); return; }
    if (waiting) { waiting.push(cb); return; } waiting = [cb];
    (window.THREE ? Promise.resolve() : script(DIR + 'three.min.js')).then(function () { THREE = window.THREE; return THREE.GLTFLoader ? null : script(DIR + 'gltf-loader.js'); })
      .then(function () { var w = waiting; waiting = null; w.forEach(function (f) { try { f(!!(THREE && THREE.GLTFLoader)); } catch (e) { if (window.console) console.error('inferi', e); } }); })
      .catch(function () { var w = waiting || []; waiting = null; w.forEach(function (f) { f(false); }); });
  }
  function init() {
    [].forEach.call(document.querySelectorAll('.inferi'), function (el) {
      if (el._ca) return;
      var base = el.getAttribute('data-base') || ''; if (base && !/\/$/.test(base)) base += '/';
      el._ca = new Game(el, el.getAttribute('data-cfg') || 'games/inferi-m02.json', base);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
