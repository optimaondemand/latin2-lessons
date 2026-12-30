/* Daedalus et Icarus: a 3D walk and flight (Latin 2 S2, Module 8 "Saxum et Alae", Lesson 8.08).
   Ovid, Metamorphoses 8.183 to 235. A cliff-top workshop terrace on Crete: Daedalus looks at the sea and the open sky, lays out the feathers,
   Icarus plays with feathers and wax, Daedalus fits his own wings and hovers, warns his son and fits the boy's wings, they take off and the islands
   pass below, Icarus climbs toward the sun and the feathers fall away, Daedalus calls and sees the feathers on the waves.
   Eight stops, each a Latin sentence with one gap, on the grammar of Module 8. Only Latin taught by Lesson 8.08. No spoken Latin: on-screen text and
   sounds only. Nothing is shown that Ovid does not tell; the fall shows no body, no impact and no drowning.
   Markup: <div class="daedalus" data-cfg="games/daedalus-m08.json"></div> + <script src="../lib/daedalus.js"></script>
   Built from the same kit as castra.js (Latin 1), inferi.js (Latin 2) and rhodanus.js (Latin 3). Fires 'mw-game' at the end.
   Every moving thing is placed by pose() from the numbers in this.K (one per staged scene, 0 to 1) and the clock this.t (wingbeats only),
   so every moment of every scene can be checked by the shared check kit (fourday/latin/games/kit). */
(function () {
  'use strict';
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var DIR = SRC ? SRC.replace(/[^\/]*$/, '') : '../lib/';
  var THREE, ASSET = {}, INFO = {};
  var CSS = [
    '.ca{font-family:"Segoe UI",Lato,Arial,sans-serif;color:#3b2a1a;border:2px solid #8a6a43;border-radius:6px;background:#f6eedb;margin:18px 0;overflow:hidden;user-select:none}',
    '.ca-head{display:flex;align-items:center;gap:12px;padding:8px 14px;background:linear-gradient(#fbf5e4,#efe2c2);border-bottom:2px solid #8a6a43;flex-wrap:wrap}',
    '.ca-title{font-family:Garamond,"Palatino Linotype",Georgia,serif;font-size:26px;color:#7a2e1c;line-height:1.05;font-weight:bold}',
    '.ca-title small{display:block;font-family:"Segoe UI",Arial,sans-serif;font-weight:600;font-size:13px;color:#6b5d4a;letter-spacing:.04em}',
    '.ca-btns{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}',
    '.ca-hb{font:600 14px "Segoe UI",Arial,sans-serif;border:2px solid #8a6a43;background:#fff8e6;color:#3b2a1a;border-radius:6px;padding:4px 10px;cursor:pointer}.ca-hb:hover{background:#fdeec8}',
    '.ca-stage{position:relative;background:#16324a;overflow:hidden;outline:none;height:580px}',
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
    '.ca-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;text-align:center;padding:20px;background:#16324a}',
    '.ca-ldp{position:absolute;z-index:4;left:50%;bottom:16px;transform:translateX(-50%);background:rgba(43,29,18,.8);color:#f3cf7a;font:600 14px "Segoe UI";padding:4px 12px;border-radius:12px}',
    '.ca-narr{position:absolute;z-index:4;left:8%;right:8%;top:64px;text-align:center;font:29px/1.3 Garamond,"Palatino Linotype",Georgia,serif;color:#fff6e2;text-shadow:0 2px 8px #000,0 0 4px #000,0 0 2px #000;opacity:0;transition:opacity .9s;pointer-events:none}.ca-narr.on{opacity:1}.ca-narr i{display:block;font:italic 17px "Segoe UI",Arial,sans-serif;color:#efe6d2;margin-top:3px}',
    '.ca-forms .nt{font-size:15px;color:#5b4a35;margin:6px 0 0}.ca-forms td{white-space:nowrap}.dae .ca-forms table{font-size:18px}.dae .ca-forms td{padding:3px 10px}',
    '.dae .ca-label{background:rgba(255,248,230,.94)}',
    '.dae .ca-stage{height:640px}.dae .ca-card h3{font-size:27px;letter-spacing:.02em;text-transform:none}.dae .ca-card p,.dae .ca-card li{font-size:15.5px;line-height:1.45}.dae .ca-card .in{padding:16px 22px}',
    '.dae-dip{position:absolute;z-index:3;left:0;top:0;right:0;bottom:0;background:#fff6e4;opacity:0;pointer-events:none}',
    '.dae-isle{position:absolute;z-index:2;transform:translate(-50%,-100%);font:italic 19px Garamond,"Palatino Linotype",Georgia,serif;color:#fff;text-shadow:0 1px 5px #012,0 0 3px #012;pointer-events:none;white-space:nowrap}',
    '.dae-find{position:absolute;z-index:5;right:14px;bottom:14px;font:600 15px "Segoe UI",Arial,sans-serif;padding:9px 14px;border-radius:9px;border:2px solid #7a5a22;background:rgba(255,248,230,.95);color:#3a2a10;cursor:pointer}.dae-find:hover{background:#fff}',
    '.dae .ca-label{background:rgba(255,248,230,.94)}.dae .ca-narr{top:104px}.dae .dae-cap{transform:translate(-50%,0);white-space:normal;width:300px;font-weight:600;font-size:14px;line-height:1.3;padding:5px 10px;z-index:1}.dae .dae-cap i{display:block;font-weight:400;font-size:12.5px}',
    ''
  ].join('\n');

  function addCSS() { if (document.getElementById('dae-css')) return; var s = document.createElement('style'); s.id = 'dae-css'; s.textContent = CSS; document.head.appendChild(s); }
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
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  // up, hold, down: 0 before a, 1 from b to c, 0 after d
  function hat(t, a, b, c, d) { return ease(seg(t, a, b)) * (1 - ease(seg(t, c, d))); }
  function trap(k) { var r = .14, v = 1 / (1 - r); return k < r ? v * k * k / (2 * r) : k > 1 - r ? 1 - v * (1 - k) * (1 - k) / (2 * r) : v * (k - r / 2); }
  function softTex(rgb) { return canvasTex(128, 128, function (g, w) { var r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(' + rgb + ',1)'); r.addColorStop(.35, 'rgba(' + rgb + ',.45)'); r.addColorStop(1, 'rgba(' + rgb + ',0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }); }
  function mixAng(a, b, k) { var d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * k; }
  function route(pts) {
    var L = [0], i; for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    function xy(s) { s = clamp(s, 0, L[L.length - 1]); var j = 0; while (j < L.length - 2 && s > L[j + 1]) j++; var k = (s - L[j]) / Math.max(1e-6, L[j + 1] - L[j]); return [lerp(pts[j][0], pts[j + 1][0], k), lerp(pts[j][1], pts[j + 1][1], k)]; }
    return { len: L[L.length - 1], at: function (s) { var p = xy(s), a = xy(s - .45), b = xy(s + .45); return [p[0], p[1], Math.atan2(b[0] - a[0], b[1] - a[1])]; } };
  }

  /* ================================================================== the lie of the land
     The terrace is level ground (y 0) on a cliff of Crete; the sea lies to the north (-z), SEA meters below. You come in from the south.
     West half: the workbench. North edge: a low wall, and the drop. The flight goes north, out over the sea. */
  var SEA = -46, TX = 8, TZ0 = -6.5, TZ1 = 8;
  var BENCH = { x: -3.4, z: 1.6, w: 3.0, d: .95, h: .86 };
  var BKT = [-5.38, 1.6];   // the basket of loose feathers, on the ground at the end of the bench
  var P1 = [3.2, -5.35], DB = [-3.4, .62], DO = [-3.9, -2.6], IB = [-1.63, 1.55], IW = [-3.40, -2.6];
  var TUNE = { palm: .105, 'in': -.15, tip: .3 };   // found by trial with the crossing test: the lowest the hand can lie without a finger entering the shoulder Game.TUNE = TUNE;
  var SHO = .052;   // how far the top of the boy's shoulder (tunic and strap) lies above the joint, as a share of his size
  var FL = { x: -2, z0: -9, alt0: 9, alt1: 15, D1: 1300, D2: 260, R: 24, low: SEA + 8, oI: [-2.0, -.5, 4.2], hi: [-2.3, 5.6, -1.6], cam: [.5, .9, 9.5], cam2: [4.6, 1.5, 7.5], cam3: [1.9, 2.6, 4.6] };
  function hsh(i, j) { var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
  function vnoise(x, y) { var i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(hsh(i, j), hsh(i + 1, j), u), lerp(hsh(i, j + 1), hsh(i + 1, j + 1), u), v); }
  // uneven ground: four layers of smooth noise, 0 to 1
  function fbm(x, y) { return (vnoise(x, y) + .5 * vnoise(x * 2.03 + 7, y * 2.03 + 3) + .25 * vnoise(x * 4.1 + 1, y * 4.1 + 9) + .125 * vnoise(x * 8.2, y * 8.2)) / 1.875; }
  // the house stands on a headland: on both sides the coast of Crete falls back to the south, so nothing of it shows through the open side of the court
  function coast(x) { var a = Math.abs(x), w = ease(seg(a, 10, 16)); return -7.4 + w * (6 + Math.min(.55 * (a - 10), 70) + seg(a, 40, 200) * (46 * fbm(x * .008 + 3, 1.5) - 23)); }
  function topY(x, z) {
    var dx = Math.max(0, Math.abs(x) - 9.5), dz = Math.max(0, z - 9.5), r = Math.hypot(dx, dz); if (r <= 0) return Math.abs(x) < 8.6 && z < 8.6 ? -.25 : 0;
    var far = ease(seg(z, 200, 2400));
    return .9 * ease(seg(r, 0, 6)) + 16 * ease(seg(r, 6, 170)) * (.25 + 1.1 * fbm(x * .011 + 2, z * .011)) + far * (80 + 170 * fbm(x * .0013 + 5, z * .0013) + 45 * fbm(x * .006, z * .006 + 4));
  }
  function cliffRun(x) { return 20 + 12 * fbm(x * .03, 1); }
  function landY(x, z) {
    var zc = coast(x), n = z - zc; if (n >= 0) return topY(x, z);
    var t = seg(-n, 0, cliffRun(x)), y0 = topY(x, zc);
    return lerp(y0, SEA - 14, Math.pow(t, .6)) + 7 * (fbm(x * .07, n * .09) - .5) * Math.sin(t * Math.PI) * (1 - seg(Math.abs(x), 9, 13) * 0 ) * seg(Math.abs(x), 0, 3 + 0) ;
  }
  // where the cliff of Crete meets the water at x (for the line of surf)
  function surfZ(x) { var y0 = topY(x, coast(x)), f = (y0 - SEA) / (y0 - SEA + 14); return coast(x) - cliffRun(x) * Math.pow(f, 1 / .6); }
  // the islands Ovid names (8.220 to 222): Delos and Paros already left behind, Samos on the left, Lebinthos and Calymne on the right; and the one that will take the boy's name
  var ISLES = [['Dēlos', -480, -640, 230, 70, 1.3], ['Paros', 330, -620, 250, 110, 2.9], ['Samos', -980, -2050, 520, 210, 4.4], ['Lebinthos', 540, -2280, 240, 80, 6.1], ['Calymnē', 720, -3150, 430, 170, 7.7], ['Īcaria', 172, -1763, 140, 44, 9.2]];
  // the outline of an island: Icaria keeps its even shore (a beach is needed there); the others are ragged, with headlands and bays
  function isleR(I, th) { if (I === ISLES[5]) return I[3] * (1 + .16 * Math.sin(3 * th + I[5]) + .09 * Math.sin(7 * th + I[5] * 2)); return I[3] * (.62 + .75 * fbm(Math.cos(th) * 1.6 + I[5] * 3, Math.sin(th) * 1.6 + I[5])) ; }
  function isleY(I, x, z) {
    var dx = x - I[1], dz = z - I[2], th = Math.atan2(dz, dx), s = 1 - Math.hypot(dx, dz) / isleR(I, th);
    if (I === ISLES[5]) return SEA - 5 + 6.2 * ease(seg(s, 0, .1)) + I[4] * (.45 + 1.1 * fbm(dx * .017 + 3, dz * .017)) * Math.pow(seg(s, .16, 1), 1.25) * (.78 + .3 * Math.sin(dx * .031 + I[5]) * Math.sin(dz * .027) + .16 * Math.sin(dx * .083 - dz * .061 + I[5] * 3) + .22 * Math.abs(Math.sin(th * 2.5 + I[5])) * seg(s, .2, .6)) * seg(s, .16, .3) + 3.5 * seg(s, .16, .22) * (1 - seg(s, .16, .3));
    if (s <= 0) return SEA - 7 * Math.min(1, -s * 5);
    // a sea cliff round most of the shore (low coves between), then broken ground rising to ridges
    var cl = I[4] * .16 * seg(fbm(Math.cos(th) * 2.3 + I[5], Math.sin(th) * 2.3 + 4), .32, .55), ridge = 1 - Math.abs(2 * fbm(dx * .011 + I[5], dz * .011) - 1);
    return SEA + 1.2 * seg(s, 0, .05) + cl * ease(seg(s, .004, .035)) + I[4] * Math.pow(seg(s, .03, 1), 1.1) * (.3 + .95 * fbm(dx * .0055 + I[5] * 2, dz * .0055)) + I[4] * .3 * ridge * ridge * seg(s, .08, .4);
  }

  /* ================================================================== the staged scenes: how long each lasts */
  var DUR = { caelum: 15, pennae: 13, puer: 13, alae: 21, monitus: 30, volatus: 48, sol: 34, icare: 42, icaria: 34 };
  var BEATS = ['caelum', 'pennae', 'puer', 'alae', 'monitus', 'volatus', 'sol', 'icare'];
  var GO = {
    caelum: 'Land and sea are shut, but the sky is open. Walk to <b>the workbench</b>.',
    pennae: 'Feathers in rows, like the pipes of a shepherd: that is how Ovid describes it. Now click <b>Icarus</b> at the end of the bench.',
    puer: 'The boy does not know that he is handling his own danger. Click <b>the finished wings</b>.',
    alae: 'He hangs in the moving air. Now click Daedalus again for <b>the father\'s warning</b>.',
    monitus: 'Ovid says the old man\'s cheeks were wet and his hands shook as he fitted the wings. Click <b>father and son</b> when you are ready to fly.',
    volatus: 'You are flying beside them. <b>Drag the picture</b> to look around; the 👁 button finds them again. Click <b>Icarus</b>.',
    sol: 'Now click <b>Daedalus</b>.',
    icare: ''
  };
  var SKY = {
    day: { top: 0x2f6fc4, hor: 0xbcd9ee, fog: 0xbdd6e8, sun: 0xfff3dc, sunI: 2.5, hs: 0xe2ecff, hg: 0xa9a591, hi: 1.5, water: 0x1f5f8c },
    eve: { top: 0x41609f, hor: 0xf3b98a, fog: 0xdcb9a4, sun: 0xffc48e, sunI: 2.2, hs: 0xf0d2c0, hg: 0x8a7868, hi: 1.4, water: 0x2c5178 }
  };
  var SUN = [-.36, .66, -.66];

  /* ================================================================== Game */
  function Game(root, cfgPath, base) {
    var self = this;
    this.root = root; this.base = base; this.key = 'daedalus:' + cfgPath; this.keys = {};
    addCSS(); root.classList.add('ca'); root.classList.add('dae');
    var head = h('div', 'ca-head', null, root);
    this.titleEl = h('div', 'ca-title', 'Daedalus et Īcarus<small>Loading…</small>', head);
    var btns = h('div', 'ca-btns', null, head);
    this.bSound = h('button', 'ca-hb', muted ? '🔇 Sound off' : '🔊 Sound on', btns);
    this.bFull = h('button', 'ca-hb', '⛶ Full screen', btns);
    this.bReset = h('button', 'ca-hb', '↺ Start over', btns);
    if (/icaria/.test(location.hash)) { this.bPrev = h('button', 'ca-hb', '▶ Teacher preview: the ending for 8 of 8', btns); this.bPrev.onclick = function () { if (!self.parade && self.F) self.icaria(true); }; }
    this.st = h('div', 'ca-stage', null, root); this.st.tabIndex = 0;
    this.loadEl = h('div', 'ca-load', 'Loading the cliff of Crete…', this.st);
    this.bSound.onclick = function () { muted = !muted; try { localStorage.setItem('dg-muted', muted ? '1' : '0'); } catch (e) {} self.bSound.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
      (self.loops || []).concat([self.music]).concat(self.oneShots || []).forEach(function (a) { if (a) a.muted = muted; }); if (!muted) self.startAmb(); };
    this.bFull.onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen(); };
    this.bReset.onclick = function () { if (self.parade === 'icaria') self.endIcaria(true); try { localStorage.removeItem(self.key); } catch (e) {} self.state = self.fresh(); self.resetScene(); self.place(); self.refresh(); self.intro(); };
    fetch(base + cfgPath).then(function (r) { if (!r.ok) throw new Error('cfg ' + r.status); return r.json(); }).then(function (cfg) {
      self.cfg = cfg; self.titleEl.innerHTML = esc(cfg.title) + '<small>' + esc(cfg.where) + '</small>';
      load(function (ok) { if (!ok) { self.loadEl.textContent = 'The 3D scene could not load in this browser.'; return; }
        preload(cfg, function (n, of) { self.loadEl.textContent = 'Loading the cliff of Crete… ' + n + ' / ' + of; }, function (good) { if (!good) { self.loadEl.textContent = 'The figures of the game could not load. Reload the page to try again.'; return; } try { self.build(); } catch (e) { self.loadEl.textContent = 'The game could not start (' + e.message + ').'; if (window.console) console.error('daedalus', e); } }); });
    }).catch(function (e) { self.loadEl.textContent = 'The game could not load (' + e.message + ').'; });
  }
  Game.prototype.fresh = function () { return { done: {}, first: {}, tried: {}, finished: false }; };
  Game.prototype.save = function () { try { localStorage.setItem(this.key, JSON.stringify(this.state)); } catch (e) {} };
  // every picture the game loads is listed (name, size once loaded), for the resolution check
  Game.prototype.tex = function (f, rx, ry, data) { var self = this, t = this.TL.load(DIR + 'daedalus/tex/' + f, function (tx) { self.texList[f] = [tx.image.width, tx.image.height]; }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx || 1, ry || rx || 1); t.colorSpace = data ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 16; this.texList[f] = this.texList[f] || null; return t; };
  Game.prototype.solid = function (x, z, r, name) { this.solids.push({ x: x, z: z, r: r, name: name }); };
  Game.prototype.hard = function (o) { var W = this.walls; o.traverse(function (c) { if (c.isMesh) W.push(c); }); return o; };
  Game.prototype.mesh = function (geo, mat, x, y, z, parent) { var m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); (parent || this.S).add(m); return m; };
  // a block whose picture is laid on in meters (per meters to one repeat of the picture), so nothing is stretched
  Game.prototype.box = function (w, hh, d, mat, x, y, z, parent, per) {
    var g = new THREE.BoxGeometry(w, hh, d), uv = g.attributes.uv, dims = [[d, hh], [d, hh], [w, d], [w, d], [w, hh], [w, hh]], i, f; per = per || 1.5;
    for (f = 0; f < 6; f++) for (i = 0; i < 4; i++) { var k = f * 4 + i; uv.setXY(k, uv.getX(k) * dims[f][0] / per, uv.getY(k) * dims[f][1] / per); }
    return this.mesh(g, mat, x, y, z, parent);
  };
  Game.prototype.log = function (a, b, r, mat, parent, r2) {
    var A = new THREE.Vector3(a[0], a[1], a[2]), B = new THREE.Vector3(b[0], b[1], b[2]), d = B.clone().sub(A), len = d.length(), g = new THREE.CylinderGeometry(r2 == null ? r : r2, r, len, 12), uv = g.attributes.uv, i;
    for (i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * len / .9);
    var m = new THREE.Mesh(g, mat); m.position.copy(A).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); (parent || this.S).add(m); return m;
  };
  Game.prototype.floorY = function (x, z) { if (Math.abs(x) <= 9.5 && z >= coast(x) && z <= 9.5) return 0; var I = ISLES[5]; if (Math.hypot(x - I[1], z - I[2]) < I[3] * 1.3) return Math.max(SEA, isleY(I, x, z)); return z < coast(x) - 40 ? SEA : landY(x, z); };

  Game.prototype.build = function () {
    var self = this, st = this.st;
    try { this.state = JSON.parse(localStorage.getItem(this.key)) || this.fresh(); } catch (e) { this.state = this.fresh(); }
    var r = this.r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    st.insertBefore(r.domElement, st.firstChild); this.cv = r.domElement;
    var S = this.S = new THREE.Scene(); S.fog = new THREE.FogExp2(0xbdd6e8, .0003);
    this.cam = new THREE.PerspectiveCamera(64, 1, .12, 14000); this.cam.rotation.order = 'YXZ'; S.add(this.cam); this.fovT = 64;
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x666666, 1); S.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffffff, 2); this.sun.position.set(SUN[0], SUN[1], SUN[2]).multiplyScalar(100); S.add(this.sun);
    this.TL = new THREE.TextureLoader(); this.texList = {};
    function std(o) { return new THREE.MeshStandardMaterial(o); }
    var nrm = function (f, rx, ry) { return self.tex(f, rx, ry, true); };
    var M = this.mats = {
      rock: std({ map: this.tex('rock_face_diff_1k.jpg'), normalMap: nrm('mossy_rock_nor_gl_1k.jpg'), roughness: 1, color: 0xf4e6d0 }),
      stone: std({ map: this.tex('white_rough_plaster_diff_1k.jpg'), normalMap: nrm('white_rough_plaster_nor_gl_1k.jpg'), roughness: 1, color: 0xe2d2b6 }),
      ground: std({ map: this.tex('aerial_rocks_02_diff_1k.jpg'), normalMap: nrm('aerial_rocks_02_nor_gl_1k.jpg'), roughness: 1, color: 0xd9d2b8 }),
      earth: std({ map: this.tex('raked_dirt_diff_1k.jpg', 10.5, 9.4), normalMap: nrm('raked_dirt_nor_gl_1k.jpg', 10.5, 9.4), roughness: 1, color: 0xdcc9a6 }),
      plank: std({ map: this.tex('plank_flooring_02_diff_2k.jpg'), normalMap: nrm('plank_flooring_02_nor_gl_2k.jpg'), roughness: .8, color: 0x9a8a76 }),
      dark: std({ map: this.tex('weathered_planks_diff_1k.jpg'), roughness: .9, color: 0xc9b89c }),
      bark: std({ map: this.tex('bark_brown_02_diff_1k.jpg'), roughness: 1, color: 0xb8a58c }),
      plaster: std({ map: this.tex('white_rough_plaster_diff_1k.jpg'), normalMap: nrm('white_rough_plaster_nor_gl_1k.jpg'), roughness: 1, color: 0xf0e3cc }),
      sand: std({ map: this.tex('aerial_beach_01_diff_1k.jpg'), normalMap: nrm('aerial_beach_01_nor_gl_1k.jpg'), roughness: 1, color: 0xf2e6c8 }),
      clay: std({ color: 0xa8603c, roughness: .8 }), coal: std({ color: 0x1c1512, roughness: 1 })
    };
    this.glow = softTex('255,244,214'); this.blob = softTex('0,0,0');
    this.stations = {}; this.hitMeshes = []; this.anims = []; this.solids = []; this.walls = []; this.figs = [];
    this.K = { caelum: 0, pennae: 0, puer: 0, alae: 0, monitus: 0, volatus: 0, sol: 0, icare: 0, icaria: 0 };
    this.gpos = new THREE.Vector3(2.35, 1.65, 6.9); this.pos = this.gpos.clone(); this.yaw = 0; this.pitch = -.03; this.hd = 0;
    this.heaven(); this.terrain(); this.terrace(); this.sea(); this.isles(); this.shore();
    this.people(); this.things();
    this.cfg.stations.forEach(function (s) { self.station(s); });
    // a label can itself be clicked (as well as the figure under it)
    Object.keys(this.stations).forEach(function (k) { var L = self.stations[k].label = h('div', 'ca-label', '', self.st); L.style.pointerEvents = 'auto'; L.style.cursor = 'pointer'; L.onclick = function () { ctx(); self.startAmb(); self.open(k); }; });
    this.isleEls = ISLES.map(function (I) { return h('div', 'dae-isle', '<span lang="la">' + I[0] + '</span>', st); });
    this.objEl = h('div', 'ca-obj', '', st); this.progEl = h('div', 'ca-prog', '', st);
    this.helpEl = h('div', 'ca-help', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrow keys to walk · drag to look · click a label', st);
    this.luca = h('div', 'ca-luca', '<img alt="Luca"><div class="b"></div>', st); this.luca.style.display = 'none';
    this.narr = h('div', 'ca-narr', '', st);
    this.capEl = h('div', 'ca-label dae-cap', 'Hephaestus, the craftsman god, gives Thetis the armor he made for Achilles.<i>Painted after an Athenian cup of about 485 BCE.</i>', st); this.capEl.style.display = 'none';
    this.dip = h('div', 'dae-dip', '', st);
    this.bFind = h('button', 'dae-find', '👁 Find Daedalus and Icarus', st); this.bFind.onclick = function () { self.lookAt(self.mid(), .7); st.focus({ preventScroll: true }); };
    this.choose = h('div', 'ca-choose', '', st);
    this.controls(); this.cv.addEventListener('pointerdown', function () { self.drag = true; }); window.addEventListener('pointerup', function () { self.drag = false; self.dragT = self.t; });
    this.resize(); window.addEventListener('resize', function () { self.resize(); });
    document.addEventListener('fullscreenchange', function () { setTimeout(function () { self.resize(); }, 60); });
    this.loadEl.remove(); this.clock = new THREE.Clock(); this.t = 0; this.dragT = -9;
    this.resetScene(true); this.place(); this.refresh(); this.intro(); this.warm();
    var loop = function () { requestAnimationFrame(loop); self.frame(); }; loop();
  };

  /* ------------------------------------------------------------------ sky and sun */
  Game.prototype.heaven = function () {
    var S = this.S, U = this.skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } };
    var dome = new THREE.Mesh(new THREE.SphereGeometry(11000, 24, 14), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 hor; varying vec3 vP; void main(){ float hgt = max(normalize(vP).y, 0.0); gl_FragColor = vec4(mix(hor, top, pow(hgt, 0.45)), 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    dome.renderOrder = -10; S.add(dome); this.dome = dome;
    var sd = new THREE.Vector3(SUN[0], SUN[1], SUN[2]).normalize();
    var disc = this.sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(128, 128, function (g, w) { var r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,255,246,1)'); r.addColorStop(.5, 'rgba(255,250,224,1)'); r.addColorStop(.62, 'rgba(255,238,190,.35)'); r.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }), transparent: true, fog: false, depthWrite: false }));
    disc.scale.set(620, 620, 1); disc.position.copy(sd).multiplyScalar(9000); disc.renderOrder = -9; S.add(disc);
    var halo = this.sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glow, transparent: true, opacity: .32, fog: false, depthWrite: false, blending: THREE.AdditiveBlending })); halo.scale.set(2600, 2600, 1); halo.position.copy(disc.position); halo.renderOrder = -9; S.add(halo);
    this.sunDir = sd;
  };
  // e = evening (0 to 1): the sun goes low and gold for the ending
  Game.prototype.setSky = function (e) {
    if (this._e === e) return; this._e = e; var c = new THREE.Color(), c2 = new THREE.Color();
    function col(k) { return c.setHex(SKY.day[k]).lerp(c2.setHex(SKY.eve[k]), e); } function num(k) { return lerp(SKY.day[k], SKY.eve[k], e); }
    this.skyU.top.value.copy(col('top')); this.skyU.hor.value.copy(col('hor')); this.S.fog.color.copy(col('fog')); this.sun.color.copy(col('sun')); this.sun.intensity = num('sunI');
    this.hemi.color.copy(col('hs')); this.hemi.groundColor.copy(col('hg')); this.hemi.intensity = num('hi'); this.waterM.color.copy(col('water'));
    var d = new THREE.Vector3(lerp(SUN[0], -.75, e), lerp(SUN[1], .16, e), lerp(SUN[2], -.6, e)).normalize(); this.sun.position.copy(d).multiplyScalar(100); this.sunDisc.position.copy(d).multiplyScalar(9000); this.sunHalo.position.copy(this.sunDisc.position);
    this.sunHalo.material.opacity = lerp(.32, .6, e);
  };

  /* ------------------------------------------------------------------ Crete: one skin for the headland, its sea cliffs and the hills behind; dry ground and scrub by patches, bare rock where it is steep */
  function landColor(x, z, steep, out, o) { var p = fbm(x * .021 + 9, z * .021), q = fbm(x * .11, z * .11 + 5), c;
    if (steep) c = [.78 + .3 * q, .76 + .28 * q, .74 + .26 * q]; else { var k = ease(seg(p, .38, .62)); c = [lerp(1.05, .5, k) * (.85 + .3 * q), lerp(.98, .62, k) * (.85 + .3 * q), lerp(.8, .4, k) * (.85 + .3 * q)]; }
    out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; }
  Game.prototype.landMats = function () { var M = this.mats; if (!M.landG) { M.landG = M.ground.clone(); M.landG.vertexColors = true; M.landG.color.setHex(0xffffff); M.landR = M.rock.clone(); M.landR.vertexColors = true; M.landR.color.setHex(0xe9e2d6); M.landS = M.sand.clone(); M.landS.vertexColors = true; } return [M.landS, M.landR, M.landG]; };
  // a strip of surf lying on the water along a shore line (points [x, z, outward x, outward z])
  Game.prototype.surf = function (pts, wd, closed) {
    if (!this.foamT) { this.foamT = canvasTex(512, 64, function (g, w, hh) { g.clearRect(0, 0, w, hh); var gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.35, 'rgba(255,255,255,.55)'); gr.addColorStop(.6, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, hh); for (var i = 0; i < 900; i++) { var y = hh / 2 + (rnd(i) + rnd(i + 7) - 1) * hh * .42, a = .5 * (1 - Math.abs(y - hh / 2) / (hh / 2)); g.fillStyle = 'rgba(255,255,255,' + a.toFixed(2) + ')'; g.beginPath(); g.ellipse(rnd(i + 3) * w, y, 6 + rnd(i + 5) * 22, 1.5 + rnd(i + 9) * 3.5, 0, 0, 7); g.fill(); } }); this.foamT.wrapS = THREE.RepeatWrapping;
      this.foamM = new THREE.MeshBasicMaterial({ map: this.foamT, transparent: true, opacity: .9, depthWrite: false, fog: true, side: THREE.DoubleSide }); var ft = this.foamT; this.anims.push(function (t) { ft.offset.x = t * .012; }); }
    var p = [], uv = [], ix = [], n = pts.length, i, run = 0; for (i = 0; i < n; i++) { var q = pts[i]; if (i) run += Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]); p.push(q[0] - q[2] * wd * .35, SEA + (wd < 4 ? .18 : .8), q[1] - q[3] * wd * .35, q[0] + q[2] * wd * .65, SEA + (wd < 4 ? .12 : .5), q[1] + q[3] * wd * .65); uv.push(run / 40, 0, run / 40, 1); }
    for (i = 0; i < n - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); if (closed) ix.push((n - 1) * 2, (n - 1) * 2 + 1, 0, (n - 1) * 2 + 1, 1, 0);
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); var m = this.mesh(g, this.foamM, 0, 0, 0); m.name = 'surf'; m.renderOrder = 0; m.frustumCulled = false; return m;
  };
  Game.prototype.terrain = function () {
    var xs = [], zs = [], x, z, i, j;
    for (x = -4200; x < -300; x += 150) xs.push(x); for (x = -300; x < -60; x += 12) xs.push(x); for (x = -60; x < -18; x += 3) xs.push(x); for (x = -18; x <= 18; x += 1) xs.push(x); for (x = 21; x <= 60; x += 3) xs.push(x); for (x = 72; x <= 300; x += 12) xs.push(x); for (x = 450; x <= 4200; x += 150) xs.push(x);
    for (z = -130; z < -44; z += 5) zs.push(z); for (z = -44; z < -14; z += 2) zs.push(z); for (z = -14; z <= 12; z += 1) zs.push(z); for (z = 15; z <= 120; z += 3) zs.push(z); for (z = 132; z <= 300; z += 12) zs.push(z); for (z = 450; z <= 2700; z += 150) zs.push(z);
    var nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), col = new Float32Array(nx * nz * 3), iR = [], iG = [];
    for (i = 0; i < nx; i++) { var run = 0, py = 0, pz = 0; for (j = 0; j < nz; j++) { var y = landY(xs[i], zs[j]), k = j * nx + i; if (j) run += Math.hypot(y - py, zs[j] - pz); py = y; pz = zs[j]; pos[k * 3] = xs[i]; pos[k * 3 + 1] = y; pos[k * 3 + 2] = zs[j]; uv[k * 2] = xs[i] / 22; uv[k * 2 + 1] = run / 22; } }
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) { var k2 = j * nx + i, i2 = Math.min(nx - 1, i + 1), j2 = Math.min(nz - 1, j + 1), sl = Math.max(Math.abs(pos[(j * nx + i2) * 3 + 1] - pos[k2 * 3 + 1]) / Math.max(1, xs[i2] - xs[i]), Math.abs(pos[(j2 * nx + i) * 3 + 1] - pos[k2 * 3 + 1]) / Math.max(1, zs[j2] - zs[j])); landColor(xs[i], zs[j], sl > .7, col, k2 * 3); col[k2 * 3 + 2] += 0; pos[k2 * 3 + 1] += 0; this._sl = this._sl || []; this._sl[k2] = sl; }
    for (j = 0; j < nz - 1; j++) for (i = 0; i < nx - 1; i++) { var a = j * nx + i, b = a + 1, c = a + nx, d = c + 1, steep = Math.max(this._sl[a], this._sl[d]) > .7; (steep ? iR : iG).push(a, c, b, b, c, d); }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(iR.concat(iG)); g.addGroup(0, iR.length, 1); g.addGroup(iR.length, iG.length, 2); g.computeVertexNormals();
    var m = this.mesh(g, this.landMats(), 0, 0, 0); m.name = 'the land of Crete'; m.frustumCulled = false; this.land = m; this._sl = null;
    var sp = []; for (x = -2400; x <= 2400; x += (Math.abs(x) < 300 ? 6 : 60)) { var z0 = surfZ(x), z1 = surfZ(x + 2), l = Math.hypot(2, z1 - z0); sp.push([x, z0, -(z1 - z0) / l * -1, -2 / l]); } this.surf(sp, 9, false);
  };
  /* ------------------------------------------------------------------ painted Greek ornament, drawn here (geometric only: bands, meander, running wave, palmette); no figure scenes */
  function meander(g, x0, y0, wd, hh, col) { var t = hh / 7, n = Math.round(wd / (8 * t)), cw = wd / n, sx = cw / (8 * t), i; g.strokeStyle = col; g.lineWidth = t; g.lineCap = 'square'; g.lineJoin = 'miter';
    for (i = 0; i < n; i++) { var X = x0 + i * cw, P = [[0, 0], [0, 6], [6, 6], [6, 2], [2, 2], [2, 4], [4, 4]]; g.beginPath(); P.forEach(function (p, k) { var px = X + (p[0] + .5) * t * sx, py = y0 + hh - (p[1] + .5) * t; if (k) g.lineTo(px, py); else g.moveTo(px, py); }); g.stroke(); }
    g.beginPath(); g.moveTo(x0, y0 + hh - t / 2); g.lineTo(x0 + wd, y0 + hh - t / 2); g.stroke(); }
  function runningWave(g, x0, y0, wd, hh, col) { var n = Math.round(wd / (hh * 1.15)), cw = wd / n, i, k; g.strokeStyle = col; g.lineWidth = hh * .12; g.lineCap = 'round'; g.lineJoin = 'round';
    // each wave rises from the line below, curls over and winds in on itself; the line below runs on unbroken
    for (i = 0; i < n; i++) { g.beginPath(); for (k = 0; k <= 48; k++) { var u = k / 48, f = u * Math.PI * 2.7, r = hh * (.42 - .34 * u), px = x0 + i * cw + cw * .5 - Math.sin(f) * r, py = y0 + hh * .5 + Math.cos(f) * r * (k ? 1 : 1.0); if (k) g.lineTo(px, py); else g.moveTo(px, y0 + hh * .94); } g.stroke(); }
    g.beginPath(); g.moveTo(x0, y0 + hh * .94); g.lineTo(x0 + wd, y0 + hh * .94); g.stroke(); }
  function palmette(g, cx, by, hh, petal, line) { var k; g.lineWidth = Math.max(1.5, hh * .018); g.strokeStyle = line;
    for (k = -4; k <= 4; k++) { var a = k * .34, L = hh * (.78 - .045 * k * k); g.save(); g.translate(cx, by - hh * .2); g.rotate(a); g.fillStyle = petal; g.beginPath(); g.ellipse(0, -L * .52, hh * .062, L * .5, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
    [-1, 1].forEach(function (s) { g.beginPath(); for (k = 0; k <= 30; k++) { var u = k / 30, a2 = -Math.PI / 2 + s * u * Math.PI * 2.2, r = hh * .15 * (1 - .8 * u), px = cx + s * hh * .2 + Math.cos(a2) * r * s * -1 * -1, py = by - hh * .1 + Math.sin(a2) * r; if (k) g.lineTo(px, py); else g.moveTo(px, py); } g.lineWidth = hh * .035; g.strokeStyle = petal; g.stroke(); });
    g.fillStyle = petal; g.beginPath(); g.moveTo(cx - hh * .07, by - hh * .17); g.lineTo(cx, by - hh * .32); g.lineTo(cx + hh * .07, by - hh * .17); g.fill(); }
  // a little wear, so that paint does not look printed
  function wear(g, w, hh, n) { for (var i = 0; i < n; i++) { var a = .03 + .07 * rnd(i + 2); g.fillStyle = rnd(i) > .5 ? 'rgba(255,250,235,' + a + ')' : 'rgba(40,30,20,' + a + ')'; g.beginPath(); g.ellipse(rnd(i + 5) * w, rnd(i + 9) * hh, 4 + rnd(i + 11) * 40, 3 + rnd(i + 13) * 22, rnd(i + 17) * 3, 0, 7); g.fill(); } }
  Game.prototype.paints = function () {
    var P = this.paint = {}, self = this, nm = function (rx, ry) { var t = self.tex('white_rough_plaster_nor_gl_1k.jpg', rx, ry, true); return t; };
    // the wall: 2 m of it, 3.5 m high, 1024 x 2048 (512 px to the meter across, 585 up)
    var wall = canvasTex(1024, 2048, function (g, w, hh) { var m = hh / 3.5; function band(y0, y1, c) { g.fillStyle = c; g.fillRect(0, hh - y1 * m, w, (y1 - y0) * m + 1); }
      band(0, 3.5, '#e9dcc0'); band(0, .18, '#1c1a19'); band(.18, 1.05, '#8f2b1e'); band(1.05, 1.10, '#f2e9d2'); band(1.10, 1.42, '#d9a441'); band(1.42, 1.47, '#f2e9d2'); band(3.0, 3.05, '#274f86'); band(3.05, 3.30, '#f2e9d2'); band(3.30, 3.35, '#8f2b1e');
      meander(g, 0, hh - 1.395 * m, w, .27 * m, '#1c1a19'); runningWave(g, 0, hh - 3.29 * m, w, .23 * m, '#274f86'); g.fillStyle = '#1c1a19'; g.fillRect(0, hh - 1.105 * m, w, 4); g.fillRect(0, hh - 1.42 * m - 2, w, 4); wear(g, w, hh, 520); });
    wall.wrapS = wall.wrapT = THREE.RepeatWrapping; wall.anisotropy = 16; P.wallT = wall; self.texList['(drawn) painted wall'] = [1024, 2048];
    P.wall = function (len) { var t = wall.clone(); t.needsUpdate = true; t.repeat.set(len / 2, 1); return new THREE.MeshStandardMaterial({ map: t, normalMap: nm(len / 1.6, 3.5 / 1.6), roughness: .95 }); };
    var ante = canvasTex(512, 640, function (g, w, hh) { g.fillStyle = '#b5623c'; g.fillRect(0, 0, w, hh); g.fillStyle = '#1c1a19'; g.fillRect(0, hh * .86, w, hh * .14); palmette(g, w / 2, hh * .86, hh * .8, '#f1e3c4', '#5c2415'); wear(g, w, hh, 60); }); P.ante = new THREE.MeshStandardMaterial({ map: ante, roughness: .9 }); self.texList['(drawn) palmette antefix'] = [512, 640];
    // the frieze over the open side: a meander between red and blue lines, 4 m to 2048 px
    var fr = canvasTex(2048, 256, function (g, w, hh) { g.fillStyle = '#efe4cb'; g.fillRect(0, 0, w, hh); g.fillStyle = '#8f2b1e'; g.fillRect(0, 0, w, hh * .12); g.fillStyle = '#274f86'; g.fillRect(0, hh * .88, w, hh * .12); meander(g, 0, hh * .2, w, hh * .6, '#274f86'); wear(g, w, hh, 120); }); fr.wrapS = THREE.RepeatWrapping; P.friezeT = fr; self.texList['(drawn) meander frieze'] = [2048, 256];
    P.red = new THREE.MeshStandardMaterial({ color: 0x8f2b1e, roughness: .9 }); P.blue = new THREE.MeshStandardMaterial({ color: 0x274f86, roughness: .9 }); P.black = new THREE.MeshStandardMaterial({ color: 0x1c1a19, roughness: .9 });
    P.bronze = new THREE.MeshStandardMaterial({ color: 0xa87a3a, metalness: .75, roughness: .4 }); P.iron = new THREE.MeshStandardMaterial({ color: 0x5c5e62, metalness: .7, roughness: .5 });
    var M = this.mats; var bw = this.tex('beige_wall_001_diff_2k.jpg'); P.ivory = new THREE.MeshStandardMaterial({ map: bw, normalMap: M.stone.normalMap, normalScale: new THREE.Vector2(.5, .5), roughness: .95, color: 0xfff4de, emissive: 0x3a3428 }); P.pave = new THREE.MeshStandardMaterial({ map: M.stone.map, normalMap: M.stone.normalMap, roughness: 1, color: 0xc9bda6 });
    P.oak = new THREE.MeshStandardMaterial({ map: M.dark.map, roughness: .85, color: 0xe0c9a2 }); P.terra = new THREE.MeshStandardMaterial({ color: 0xb5623c, roughness: .85 });
    var tt = this.tex('clay_roof_tiles_diff_1k.jpg'), tn = this.tex('clay_roof_tiles_nor_gl_1k.jpg', 1, 1, true); [tt, tn].forEach(function (t) { t.center.set(.5, .5); t.rotation = Math.PI / 2; }); P.tiles = new THREE.MeshStandardMaterial({ map: tt, normalMap: tn, roughness: .9, color: 0xe6d2c0 });
  };
  /* ------------------------------------------------------------------ the house of Daedalus: a working craftsman's court in the Greek manner.
     Three sides are walled and roofed with a colonnade (plastered walls with a red dado, a meander and a running wave; wooden roof on fluted columns;
     terracotta tiles with palmette antefixes along the eaves). The fourth side is open to the sea and the sky between four columns: land and sea are
     shut, but the sky is open (8.185 to 186). The middle of the court is open to the sky: the wings are tried there, and the flight leaves from there. */
  var ROUND = [2.45, 2.07, .55];   // the painted roundel on the south wall: where its middle is, and its radius
  var WALLH = 3.5, COLX = 5.8, COLH = 3.08, RISE = 1.0, SPAN = 2.4, WIN = 7.75;
  Game.prototype.column = function (x, z, parent) {
    var P = this.paint, g = new THREE.Group(), i, j; g.position.set(x, 0, z); (parent || this.S).add(g);
    if (!this._shaft) { var NA = 80, NH = 8, p = [], uv = [], ix = [], H = COLH - .5; for (j = 0; j <= NH; j++) { var v = j / NH, R = lerp(.2, .165, v) + .006 * Math.sin(v * Math.PI); for (i = 0; i <= NA; i++) { var a = i / NA * Math.PI * 2, r = R * (1 - .085 * Math.pow(Math.abs(Math.sin(10 * a)), .8)); p.push(Math.cos(a) * r, .2 + v * H, Math.sin(a) * r); uv.push(i / NA * 1.2 / 1.6 * 1.05, v * H / 1.6); } }
      for (j = 0; j < NH; j++) for (i = 0; i < NA; i++) { var q = j * (NA + 1) + i; ix.push(q, q + NA + 1, q + 1, q + 1, q + NA + 1, q + NA + 2); } var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); sg.setIndex(ix); sg.computeVertexNormals(); this._shaft = sg;
      var pr = [[.0, 0], [.27, 0], [.27, .07], [.245, .09], [.26, .12], [.27, .15], [.25, .185], [.2, .2], [0, .2]].map(function (q) { return new THREE.Vector2(q[0], q[1]); }); this._base = new THREE.LatheGeometry(pr, 40);
      var cp = [[.0, 0], [.165, 0], [.168, .05], [.19, .08], [.25, .17], [.285, .2], [.285, .22], [0, .22]].map(function (q) { return new THREE.Vector2(q[0], q[1]); }); this._cap = new THREE.LatheGeometry(cp, 40); }
    var sh = new THREE.Mesh(this._shaft, P.ivory); sh.name = 'a column'; g.add(sh); g.add(new THREE.Mesh(this._base, P.ivory));
    var cap = new THREE.Mesh(this._cap, P.ivory); cap.position.y = COLH - .3; g.add(cap); this.box(.62, .09, .62, P.ivory, 0, COLH - .045, 0, g, 1.6);
    var r1 = new THREE.Mesh(new THREE.CylinderGeometry(.171, .171, .035, 40, 1, true), P.red); r1.position.y = COLH - .27; g.add(r1); var r2 = new THREE.Mesh(new THREE.CylinderGeometry(.173, .173, .02, 40, 1, true), P.blue); r2.position.y = COLH - .235; g.add(r2);
    this.box(.6, .012, .6, P.pave, 0, .006, 0, g, 1.6); this.solid(x, z, .27, 'a column'); this.cols.push([x, z]); this.hard(g); return g;
  };
  // one roofed side: built with its wall along local z and the court toward local +x, then turned into place
  Game.prototype.portico = function (len, px, pz, ry, name) {
    var self = this, M = this.mats, P = this.paint, g = new THREE.Group(), sl = Math.atan2(RISE, SPAN), sLen = Math.hypot(SPAN + .12, (SPAN + .12) * RISE / SPAN), i, n; g.position.set(px, 0, pz); g.rotation.y = ry; this.S.add(g);
    // the wall: painted to 3.5 m, plain plaster above and on the outer face
    var wm = P.wall(len), face = new THREE.Mesh(new THREE.PlaneGeometry(len, WALLH), wm); face.rotation.y = Math.PI / 2; face.position.set(.002, WALLH / 2, 0); face.name = 'the painted wall'; g.add(face);
    var body = this.box(.5, WALLH + 1.0 + .3, len, M.plaster, -.25, (WALLH + 1.0 - .3) / 2, 0, g, 1.6); body.name = name;
    // the roof: a sloping deck of boards on rafters, tiled above
    var deck = new THREE.Group(); deck.position.set(0, WALLH + RISE - .25 + .02, 0); deck.rotation.z = -sl; g.add(deck);
    var slab = this.box(sLen, .05, len, [P.oak, P.oak, P.tiles, P.oak, P.oak, P.oak], sLen / 2, 0, 0, deck, 1.5); slab.name = 'the roof';
    n = Math.round(len / .7); for (i = 0; i <= n; i++) this.box(sLen - .02, .11, .08, M.dark, sLen / 2, -.08, -len / 2 + .06 + i * (len - .12) / n, deck, 1.2);
    // rounded cover tiles down the slope, and at the eave a row of antefixes
    var nt = Math.round(len / .52), ct = new THREE.InstancedMesh(new THREE.CylinderGeometry(.06, .06, sLen, 12), P.terra, nt), af = new THREE.InstancedMesh(new THREE.BoxGeometry(.045, .27, .22), [P.ante, P.ante, P.terra, P.terra, P.terra, P.terra], nt), mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (i = 0; i < nt; i++) { var zz = -len / 2 + (i + .5) * len / nt; e.set(0, 0, Math.PI / 2); q.setFromEuler(e); mt.compose(new THREE.Vector3(sLen / 2, .078, zz), q, new THREE.Vector3(1, 1, 1)); ct.setMatrixAt(i, mt); e.set(0, 0, sl); q.setFromEuler(e); mt.compose(new THREE.Vector3(sLen + .02, .1, zz), q, new THREE.Vector3(1, 1, 1)); af.setMatrixAt(i, mt); }
    ct.name = 'the roof tiles'; af.name = 'the antefixes'; ct.frustumCulled = af.frustumCulled = false; deck.add(ct); deck.add(af);
    // the beam on the columns, and the paved walk under the roof
    var ar = this.box(.28, .28, len, P.oak, WIN - COLX, COLH + .14, 0, g, 1.2); ar.name = 'the beam on the columns';
    var pv = new THREE.Mesh(new THREE.PlaneGeometry(WIN - COLX + .32, len), P.pave); pv.rotation.x = -Math.PI / 2; pv.position.set((WIN - COLX + .32) / 2, .016, 0); var u = pv.geometry.attributes.uv; for (i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * (WIN - COLX + .32) / 1.6, u.getY(i) * len / 1.6); pv.name = 'the paved walk'; g.add(pv);
    this.hard(g); return g;
  };
  Game.prototype.terrace = function () {
    var self = this, M = this.mats, S = this.S, i, P; this.paints(); P = this.paint; this.cols = []; this.obstRect = [];
    var fl = this.mesh(new THREE.PlaneGeometry(19, 17), M.earth, 0, .012, .9); fl.rotation.x = -Math.PI / 2; fl.name = 'the floor of the court'; this.floor = fl;
    // west, east and south sides
    this.portico(15.25, -WIN, .625, 0, 'the west wall'); this.portico(15.25, WIN, .625, Math.PI, 'the east wall'); this.portico(16, 0, WIN, Math.PI / 2, 'the south wall');
    [-4.9, -2.2, .5, 3.2].forEach(function (z) { self.column(-COLX, z); self.column(COLX, z); }); [-COLX, -3.5, -1.17, 1.17, 3.5, COLX].forEach(function (x) { self.column(x, COLX); });
    // the open side: the low wall at the cliff edge, four columns, and a beam with a painted frieze, like the frame of a picture
    var par = this.box(16, .95 + .3, .5, M.stone, 0, .95 / 2 - .15, TZ0 - .25, null, 1.6); par.name = 'the wall at the cliff edge'; this.walls.push(par);
    for (i = 0; i < 19; i++) { var cs = this.box(.78 + rnd(i) * .06, .09, .58, P.ivory, -7.56 + i * .84, .95 + .04, TZ0 - .25, null, 1.6); this.walls.push(cs); }
    [-COLX, -1.95, 1.95, COLX].forEach(function (x) { self.column(x, TZ0 - .25); });
    var nb = this.box(16.5, .28, .3, P.oak, 0, COLH + .14, TZ0 - .25, null, 1.2); nb.name = 'the beam over the open side'; this.walls.push(nb);
    var ft = P.friezeT.clone(); ft.needsUpdate = true; ft.repeat.set(16.5 / 4, 1); var fm = new THREE.MeshStandardMaterial({ map: ft, roughness: .95 }), frz = this.mesh(new THREE.BoxGeometry(16.5, .34, .26), [M.plaster, M.plaster, M.plaster, M.plaster, fm, fm], 0, COLH + .28 + .17, TZ0 - .25); frz.name = 'the frieze over the open side'; this.walls.push(frz);
    var co = this.box(16.6, .08, .5, P.ivory, 0, COLH + .28 + .34 + .04, TZ0 - .25, null, 1.6); this.walls.push(co);
    var na = new THREE.InstancedMesh(new THREE.BoxGeometry(.22, .27, .045), [P.terra, P.terra, P.terra, P.terra, P.ante, P.ante], 31), mt = new THREE.Matrix4(); for (i = 0; i < 31; i++) { mt.makeTranslation(-7.95 + i * .53, COLH + .28 + .34 + .08 + .135, TZ0 - .25); na.setMatrixAt(i, mt); } na.name = 'the antefixes'; na.frustumCulled = false; S.add(na); this.walls.push(na);
    // the door of the house, in the south wall: a stone frame, two leaves of three panels, bronze studs and rings
    var dg = new THREE.Group(); dg.position.set(0, 0, WIN); S.add(dg);
    [-1, 1].forEach(function (s) { self.box(.24, 2.5, .16, P.ivory, s * 1.0, 1.25, -.07, dg, 1.6); var leaf = self.box(.86, 2.34, .07, P.oak, s * .44, 1.17, -.03, dg, 1.2); leaf.name = 'the door';
      [.42, 1.17, 1.92].forEach(function (y) { self.box(.62, .56, .03, M.dark, s * .44, y, -.075, dg, 1.2); self.box(.5, .44, .03, P.oak, s * .44, y, -.085, dg, 1.2); });
      [.06, .8, 1.54, 2.28].forEach(function (y) { [-.32, 0, .32].forEach(function (dx) { var st = new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 8), P.bronze); st.position.set(s * .44 + dx, y, -.072); dg.add(st); }); });
      var rg = new THREE.Mesh(new THREE.TorusGeometry(.055, .009, 8, 20), P.bronze); rg.position.set(s * .1, 1.17, -.11); dg.add(rg); });
    this.box(2.5, .26, .2, P.ivory, 0, 2.5 + .13, -.08, dg, 1.6); this.box(2.7, .07, .26, P.ivory, 0, 2.5 + .26 + .035, -.1, dg, 1.6); this.box(2.3, .05, .5, P.pave, 0, .025, -.25, dg, 1.6); this.hard(dg);
    // a round picture painted on the south wall beside the door, as if a wall painter had copied a famous cup: the real photograph of the cup
    // (Hephaistos gives Thetis the armor of Achilles; Foundry Painter, about 490 to 480 BCE; Berlin F 2294), cut to its own meander border, inside a thin red ring.
    // It is paint on the plaster: flat, nothing to walk into.
    var rt = this.TL.load(DIR + 'daedalus/tex/hephaistos-roundel.webp', function (tx) { self.texList['hephaistos-roundel.webp'] = [tx.image.width, tx.image.height]; }); rt.colorSpace = THREE.SRGBColorSpace; rt.anisotropy = 16; this.texList['hephaistos-roundel.webp'] = null;
    var ro = this.roundel = new THREE.Mesh(new THREE.CircleGeometry(ROUND[2], 96), new THREE.MeshStandardMaterial({ map: rt, roughness: .95, alphaTest: .5 })); ro.position.set(ROUND[0], ROUND[1], WIN - .006); ro.rotation.y = Math.PI; ro.name = 'the painted roundel'; S.add(ro);
    var rr = new THREE.Mesh(new THREE.RingGeometry(ROUND[2] - .004, ROUND[2] + .028, 96), P.red); rr.position.set(ROUND[0], ROUND[1], WIN - .004); rr.rotation.y = Math.PI; S.add(rr);
    // furnishings of a craftsman's house, all under the roofs
    function amphora(x, z, sc, lean, par) { var pr = [[0, 0], [.03, .01], [.07, .12], [.15, .34], [.17, .5], [.14, .66], [.07, .76], [.055, .9], [.075, .93], [.06, .95], [.04, .93], [0, .93]].map(function (q) { return new THREE.Vector2(q[0], q[1]); }), a = new THREE.Group(), b = new THREE.Mesh(new THREE.LatheGeometry(pr, 24), M.clay); a.add(b);
      [-1, 1].forEach(function (s) { var hd = new THREE.Mesh(new THREE.TorusGeometry(.085, .014, 8, 16, Math.PI), M.clay); hd.rotation.z = -s * Math.PI / 2; hd.position.set(s * .07, .8, 0); a.add(hd); }); a.scale.setScalar(sc); a.position.set(x, 0, z); a.rotation.z = lean || 0; (par || S).add(a); return a; }
    // a rack of pointed jars by the east wall
    var rk = new THREE.Group(); rk.position.set(7.38, 0, 4.4); S.add(rk); [-.5, 0, .5].forEach(function (dz, k) { amphora(0, dz, 1.15, 0, rk).position.y = .16; var ring = new THREE.Mesh(new THREE.TorusGeometry(.17, .02, 8, 20), P.oak); ring.rotation.x = Math.PI / 2; ring.position.set(0, .5, dz); rk.add(ring); });
    [[-.2, -.72], [.2, -.72], [-.2, .72], [.2, .72]].forEach(function (q) { self.box(.05, .56, .05, P.oak, q[0], .28, q[1], rk, 1.2); }); [-.2, .2].forEach(function (dx) { self.box(.04, .05, 1.5, P.oak, dx, .52, 0, rk, 1.2); });
    this.hard(rk); this.obstRect.push([7.1, 7.75, 3.6, 5.2]);
    // shelves with small jars and bowls, east wall
    var shf = new THREE.Group(); shf.position.set(7.52, 0, .2); S.add(shf); [.75, 1.25, 1.75].forEach(function (y, k) { self.box(.36, .04, 2.2, P.oak, 0, y, 0, shf, 1.2); [-.85, -.4, .1, .55, .9].forEach(function (dz, n) { if ((n + k) % 3 === 2) return; var jr = [[0, 0], [.06, 0], [.1, .08], [.105, .16], [.07, .23], [.05, .27], [.065, .29], [0, .29]].map(function (q) { return new THREE.Vector2(q[0], q[1]); }), j = new THREE.Mesh(new THREE.LatheGeometry(jr, 18), n % 2 ? M.clay : P.terra); j.scale.setScalar(.8 + .25 * rnd(n + k * 5)); j.position.set(0, y + .02, dz); shf.add(j); }); });
    [-1.08, 1.08].forEach(function (dz) { self.box(.36, 1.8, .05, P.oak, 0, .9, dz, shf, 1.2); }); this.hard(shf); this.obstRect.push([7.3, 7.75, -1.0, 1.4]);
    // a bronze lamp stand on three feet, east walk
    var ls = new THREE.Group(); ls.position.set(7.3, 0, -3.4); S.add(ls); this.log([0, .05, 0], [0, 1.35, 0], .016, P.bronze, ls); for (i = 0; i < 3; i++) this.log([0, .3, 0], [Math.cos(i * 2.094) * .2, 0, Math.sin(i * 2.094) * .2], .013, P.bronze, ls);
    var bowl = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.05, .005], [.09, .03], [.1, .05], [.085, .05], [.04, .02], [0, .02]].map(function (q) { return new THREE.Vector2(q[0], q[1]); }), 20), P.bronze); bowl.position.y = 1.35; ls.add(bowl); this.hard(ls); this.solid(7.3, -3.4, .24, 'the lamp stand');
    // the tool rack on the west wall: a board with pegs; mallet, saw, tongs, a coil of cord
    var tr = new THREE.Group(); tr.position.set(-WIN + .03, 0, -1.6); S.add(tr); this.box(.04, .16, 2.0, P.oak, 0, 1.75, 0, tr, 1.2); [-.8, -.4, 0, .4, .8].forEach(function (dz) { self.log([0, 1.75, dz], [.11, 1.78, dz], .012, P.oak, tr); });
    this.log([.07, 1.72, -.8], [.07, 1.32, -.8], .014, P.oak, tr); var mh = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .13, 14), P.oak); mh.rotation.x = Math.PI / 2; mh.position.set(.07, 1.3, -.8); tr.add(mh);
    this.box(.004, .09, .5, P.iron, .06, 1.5, -.4, tr, 1).rotation.x = Math.PI / 2; this.log([.06, 1.74, -.4], [.06, 1.66, -.4], .016, P.oak, tr);
    [-.02, .02].forEach(function (d) { self.log([.06, 1.74, d], [.06, 1.3, d * 2.2], .007, P.iron, tr); }); var coil = new THREE.Mesh(new THREE.TorusGeometry(.13, .022, 8, 24), new THREE.MeshStandardMaterial({ color: 0xcdb98a, roughness: 1 })); coil.rotation.y = Math.PI / 2; coil.position.set(.05, 1.6, .4); tr.add(coil);
    this.log([.06, 1.74, .8], [.06, 1.35, .8], .012, P.oak, tr); this.box(.012, .1, .05, P.iron, .06, 1.32, .8, tr, 1); this.hard(tr);
    // an upright loom against the south wall (warp held taut by clay weights), west of the door
    var lm = new THREE.Group(); lm.position.set(-4.6, 0, WIN - .28); lm.rotation.x = -.09; S.add(lm); [-.7, .7].forEach(function (dx) { self.log([dx, 0, 0], [dx, 1.95, 0], .035, P.oak, lm); }); this.log([-.82, 1.86, 0], [.82, 1.86, 0], .04, P.oak, lm); this.log([-.74, 1.05, .02], [.74, 1.05, .02], .018, P.oak, lm);
    var cloth = this.box(1.3, .42, .012, new THREE.MeshStandardMaterial({ color: 0xe7dcc2, roughness: 1 }), 0, 1.62, -.03, lm, 1); var th = new THREE.MeshStandardMaterial({ color: 0xe3d7ba, roughness: 1 });
    for (i = 0; i < 22; i++) { var tx = -.62 + i * .059; this.log([tx, 1.42, -.03], [tx, .36, -.03 + (i % 2 ? .05 : 0)], .004, th, lm); if (i % 2 === 0) { var wt = new THREE.Mesh(new THREE.ConeGeometry(.03, .09, 10), M.clay); wt.position.set(tx + .03, .31, -.01); lm.add(wt); } }
    this.hard(lm); this.obstRect.push([-5.45, -3.75, 7.1, 7.75]);
    // a stool and a small table by the door
    var stl = new THREE.Group(); stl.position.set(4.6, 0, 7.3); S.add(stl); this.box(.42, .04, .36, P.oak, 0, .44, 0, stl, 1.2); [[-.17, -.14], [.17, -.14], [-.17, .14], [.17, .14]].forEach(function (q) { self.log([q[0], 0, q[1]], [q[0], .44, q[1]], .02, P.oak, stl); }); this.hard(stl); this.obstRect.push([4.3, 4.9, 7.08, 7.75]);
    amphora(-6.95, 6.9, 1.3, 0).position.y = 0; var st2 = new THREE.Mesh(new THREE.TorusGeometry(.2, .03, 8, 20), P.oak); st2.rotation.x = Math.PI / 2; st2.position.set(-6.95, .1, 6.9); S.add(st2); this.solid(-6.95, 6.9, .34, 'the great jar'); S.children.slice(-2).forEach(function (o) { self.hard(o); });
    // the workbench: a heavy top on four legs
    var b = this.benchG = new THREE.Group(); b.position.set(BENCH.x, 0, BENCH.z); S.add(b); var top = this.box(BENCH.w, .07, BENCH.d, M.plank, 0, BENCH.h - .035, 0, b, 1.6); top.name = 'the workbench';
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { self.box(.09, BENCH.h - .07, .09, M.plank, q[0] * (BENCH.w / 2 - .12), (BENCH.h - .07) / 2, q[1] * (BENCH.d / 2 - .1), b, 1.6); });
    [-1, 1].forEach(function (s) { self.box(BENCH.w - .3, .07, .05, M.plank, 0, .3, s * (BENCH.d / 2 - .1), b, 1.6); }); this.hard(b);
    this.obstRect.push([BENCH.x - BENCH.w / 2, BENCH.x + BENCH.w / 2, BENCH.z - BENCH.d / 2, BENCH.z + BENCH.d / 2]);
  };
  Game.prototype.sea = function () {
    var nt = this.tex('waternormals.jpg', 300, 300, true); this.seaN = nt;
    var M = this.waterM = new THREE.MeshStandardMaterial({ color: 0x1f5f8c, roughness: .2, metalness: .35, normalMap: nt, normalScale: new THREE.Vector2(.55, .55) });
    var w = this.water = this.mesh(new THREE.PlaneGeometry(24000, 24000), M, 0, SEA, 0); w.rotation.x = -Math.PI / 2; w.name = 'the sea'; w.frustumCulled = false; w.renderOrder = -1;
  };
  Game.prototype.isles = function () {
    var self = this, mats = this.landMats();
    this.isleM = ISLES.map(function (I, n) {
      var near = n === 5, NA = near ? 96 : 120, NR = near ? 34 : 40, pos = [], uv = [], col = [], iS = [], iR = [], iG = [], a, k, sp = [];
      for (k = 0; k <= NR; k++) for (a = 0; a < NA; a++) { var th = a / NA * Math.PI * 2, f = k / NR, R = isleR(I, th) * 1.12 * (1 - Math.pow(f, near ? 1.25 : 1.6)), x = I[1] + Math.cos(th) * R, z = I[2] + Math.sin(th) * R; pos.push(x, isleY(I, x, z), z); uv.push(x / (near ? 3 : 37), z / (near ? 3 : 37)); col.push(0, 0, 0); }
      for (k = 0; k < NR; k++) for (a = 0; a < NA; a++) { var p = k * NA + a, q = k * NA + (a + 1) % NA, y = pos[p * 3 + 1], y2 = pos[(p + NA) * 3 + 1], run = Math.hypot(pos[p * 3] - pos[(p + NA) * 3], pos[p * 3 + 2] - pos[(p + NA) * 3 + 2]), sl = Math.abs(y2 - y) / Math.max(.5, run), steep = sl > .75 && y > SEA - 1;
        [p, q].forEach(function (v) { var c = [0, 0, 0]; landColor(pos[v * 3], pos[v * 3 + 2], steep, c, 0); if (!steep && pos[v * 3 + 1] < SEA + 2.6) c = [1, 1, 1]; if (col[v * 3] === 0 || steep) { col[v * 3] = c[0]; col[v * 3 + 1] = c[1]; col[v * 3 + 2] = c[2]; } });
        (steep ? iR : (y < SEA + 2.6 && y2 < SEA + 4) ? iS : iG).push(p, p + NA, q, q, p + NA, q + NA); }
      for (a = 0; a < col.length; a += 3) if (col[a] === 0) { col[a] = col[a + 1] = col[a + 2] = 1; }
      var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(iS.concat(iR).concat(iG)); g.addGroup(0, iS.length, 0); g.addGroup(iS.length, iR.length, 1); g.addGroup(iS.length + iR.length, iG.length, 2); g.computeVertexNormals();
      var m = self.mesh(g, mats, 0, 0, 0); m.name = I[0];
      for (a = 0; a <= NA; a++) { var t2 = a / NA * Math.PI * 2, Rs = isleR(I, t2) * (near ? .934 : 1); sp.push([I[1] + Math.cos(t2) * Rs, I[2] + Math.sin(t2) * Rs, Math.cos(t2), Math.sin(t2)]); } self.surf(sp, near ? 2.6 : 11, false);
      return m;
    });
  };
  /* the strand at the foot of the cliff where Ovid's three onlookers stand (8.217 to 220): far below, never near */
  var STRAND = [52, surfZ(52) - 5];
  Game.prototype.shore = function () {
    var M = this.mats, sh = new THREE.Shape(), i, n = 72;
    for (i = 0; i <= n; i++) { var a = i / n * Math.PI * 2, r = 1 + .2 * Math.sin(3 * a + 1) + .11 * Math.sin(7 * a + 2) + .05 * Math.sin(13 * a); if (i) sh.lineTo(Math.cos(a) * r * 26, Math.sin(a) * r * 13); else sh.moveTo(Math.cos(a) * r * 26, Math.sin(a) * r * 13); }
    var g = new THREE.ShapeGeometry(sh, 4), uv = g.attributes.uv; for (i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 3, uv.getY(i) / 3);
    var s = this.mesh(g, M.sand, STRAND[0], SEA + .7, STRAND[1]); s.rotation.x = -Math.PI / 2; s.name = 'the strand';
    var grey = new THREE.MeshStandardMaterial({ map: M.rock.map, normalMap: M.rock.normalMap, roughness: 1, color: 0xb9b2a6 });
    for (i = 0; i < 9; i++) { var rk = this.mesh(new THREE.DodecahedronGeometry(.5 + rnd(i) * .8, 1), grey, STRAND[0] - 18 + rnd(i + 9) * 36, SEA + .55, STRAND[1] + 9 + rnd(i + 5) * 3); rk.scale.set(1.3, .55, 1); rk.rotation.y = i; }
    this.onl = [];
    if (this.cfg.onlookers && ASSET.far_piscator && ASSET.far_pastor && ASSET.far_arator) [['far_piscator', -9, -9.5, -2.2], ['far_pastor', 2, 1, -2.4], ['far_arator', 10, 4, -2.5]].forEach(function (q) { var o = ASSET[q[0]]; o.position.set(STRAND[0] + q[1], SEA + .7, STRAND[1] + q[2]); o.rotation.y = q[3]; this.S.add(o); this.onl.push(o); }, this);
  };

  /* ================================================================== figures
     The two figures are the approved ones exported WITH their skeletons (lib/daedalus/<name>_rig.glb, made by build_rig_daedalus.py): at rest they stand
     arms down as approved; turned by the 'wings' pose they are the approved winged figures. The wings are rigid parts on the arm bones.
     Nothing here is a recorded clip: a walk is worked out from the distance gone (as in rhodanus.js), an arm from where its hand should be,
     a wingbeat from the clock. */
  var DUTY = .62, TOE = .17, AXX = null, AXY = null, AXZ = null, TQ = null, TQ2 = null, IDQ = null, TV = null, TV2 = null;
  var GAIT = { daedalus: { D: 1.25, lift: .08, armL: 1, armR: 1 }, icarus: { D: 1.0, lift: .07, armL: 1, armR: 1 } };
  function cloneRig(src) {
    var c = src.clone(true), bones = {}, skel = {};
    c.traverse(function (o) { if (o.isBone) bones[o.name] = o; });
    c.traverse(function (o) { if (o.isSkinnedMesh) { var sk = o.skeleton; if (!skel[sk.uuid]) skel[sk.uuid] = new THREE.Skeleton(sk.bones.map(function (b) { return bones[b.name]; }), sk.boneInverses); o.bind(skel[sk.uuid], o.bindMatrix); } });
    return c;
  }
  function V3(a) { return new THREE.Vector3(a[0], a[1], a[2]); }
  Game.prototype.fig = function (name, key, x, z, yaw) {
    var self = this, root = new THREE.Group(), tilt = new THREE.Group(), inf = INFO[key], hp = inf.wing.L.S[1]; this.S.add(root); root.add(tilt); tilt.position.y = hp;
    var src = ASSET[key]; if (!src._prep) { src._prep = true; src.traverse(function (o) { if (o.isMesh && /body$/.test(o.material.name)) { o.material.transparent = false; o.material.alphaTest = 0; o.material.depthWrite = true; } if (o.isMesh) o.frustumCulled = false; }); }
    if (!src._lit) { src._lit = true; src.traverse(function (o) { var mt = o.isMesh && o.material; if (mt && /^feather_/.test(mt.name) && mt.map) { mt.emissive = new THREE.Color(0xffffff); mt.emissiveMap = mt.map; mt.emissiveIntensity = .2; } }); }
    var m = cloneRig(src); tilt.add(m); m.position.y = -hp; m.traverse(function (o) { if (o.isMesh) o.renderOrder = 2; });
    var sh = new THREE.Mesh(new THREE.CircleGeometry(.5, 16), new THREE.MeshBasicMaterial({ map: this.blob, transparent: true, opacity: .5, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .03; sh.renderOrder = 1; this.S.add(sh);
    var F = { name: name, key: key, root: root, tilt: tilt, m: m, sh: sh, hp: hp, r: key === 'daedalus' ? .3 : .26, on: true, inf: inf, U: inf.U, air: 0, wings: false, fold: { L: 0, R: 0 } };
    root.position.set(x, 0, z); root.rotation.y = yaw || 0; this.figs.push(F);
    if (!AXX) { AXX = new THREE.Vector3(1, 0, 0); AXY = new THREE.Vector3(0, 1, 0); AXZ = new THREE.Vector3(0, 0, 1); TQ = new THREE.Quaternion(); TQ2 = new THREE.Quaternion(); IDQ = new THREE.Quaternion(); TV = new THREE.Vector3(); TV2 = new THREE.Vector3(); }
    root.updateMatrixWorld(true);
    var rq = m.getWorldQuaternion(new THREE.Quaternion()).invert(), rm = new THREE.Matrix4().copy(m.matrixWorld).invert();
    function J(n) { var b = m.getObjectByName(n.replace(/\./g, '')); if (!b) return null; var C = rq.clone().multiply(b.parent.getWorldQuaternion(new THREE.Quaternion())); return { b: b, q0: b.quaternion.clone(), C: C, Ci: C.clone().invert(), p: b.getWorldPosition(new THREE.Vector3()).applyMatrix4(rm), d: inf.dirs[n] ? V3(inf.dirs[n]).normalize() : null }; }
    var R = F.rig = { w: 0, all: [], head: J('head'), neck: J('neck01'), spine: J('spine03') };
    ['L', 'R'].forEach(function (s) { var g = R[s] = { hip: J('upperleg01.' + s), knee: J('lowerleg01.' + s), foot: J('foot.' + s), arm: J('upperarm01.' + s), fore: J('lowerarm01.' + s), wrist: J('wrist.' + s), thumb: m.getObjectByName('finger1-3' + s), palm: m.getObjectByName('finger3-1' + s), index: m.getObjectByName('finger2-2' + s) };
      var hh = g.hip.p, k = g.knee.p, a = g.foot.p; g.lt = Math.hypot(k.y - hh.y, k.z - hh.z); g.ls = Math.hypot(a.y - k.y, a.z - k.z); g.a1 = Math.atan2(k.z - hh.z, hh.y - k.y); g.a2 = Math.atan2(a.z - k.z, k.y - a.y); g.hy = hh.y; g.hz = hh.z; g.ay = a.y; g.az = a.z;
      g.la = g.arm.p.distanceTo(g.fore.p); g.lf = g.fore.p.distanceTo(g.wrist.p);
      // the turn that takes each arm bone from rest to the approved 'wings' pose (the whole turn, in the figure's own frame), read from the builder's own record
      inf.pose.forEach(function (P) { var q = new THREE.Quaternion(P[1][0], P[1][1], P[1][2], P[1][3]); if (P[0] === 'upperarm01.' + s) g.QwU = q; if (P[0] === 'lowerarm01.' + s) g.QwL = q; }); g.tr0 = V3(inf.wing[s].trail).applyQuaternion(g.QwU.clone().invert());
      R.all.push(g.hip, g.knee, g.foot, g.arm, g.fore, g.wrist); });
    R.all.push(R.head, R.neck);
    m.traverse(function (o) { if (o.isBone) { o.updateMatrix(); o.matrixAutoUpdate = false; } });
    var G = F.gt = {}, sg = GAIT[key], k; for (k in sg) G[k] = sg[k];
    var g0 = R.L, St = G.D * DUTY, reach = (g0.lt + g0.ls) * .985, need = (g0.hy - g0.ay) - Math.sqrt(Math.max(.01, reach * reach - Math.pow(St * .5 * .86, 2))); G.dip = clamp(need, .012, .075);
    // the pieces of the wings and their harness; the hand part of each wing can fold at the wrist; Icarus's feather clusters can come away
    F.wingObjs = []; F.handParts = { L: [], R: [] }; F.clus = []; F.wax = []; F.threads = []; F.bodyMeshes = []; F.feathers = []; F.gear = [];
    var pre = key + '_';
    function meshes(o, into) { o.traverse(function (c) { if (c.isMesh) into.push(c); }); }
    m.traverse(function (o) { if (!(o.isMesh || o.isGroup) || o.name.indexOf(pre) !== 0 || /_rig$/.test(o.name)) return; var nm = o.name, wn = /_(wing[LR]|strap[LR]|harness)_/.test(nm);
      if (!wn) { meshes(o, F.bodyMeshes); return; } F.wingObjs.push(o); var mm = /_wing([LR])_(.*)$/.exec(nm); if (!mm) { meshes(o, F.gear); return; } var sd = mm[1], rest = mm[2];
      if (/^wax_/.test(rest)) meshes(o, F.wax); else if (/^thread_/.test(rest)) F.threads.push(o); else meshes(o, F.feathers);
      if (/^(hand|thread_hand|wax_hand)/.test(rest)) F.handParts[sd].push({ o: o, p0: o.position.clone(), q0: o.quaternion.clone() });
      var cm = /^(arm|fore|hand)_c(\d)$/.exec(rest); if (cm) F.clus.push({ o: o, sd: sd, part: cm[1], i: +cm[2], bone: o.parent, p0: o.position.clone(), q0: o.quaternion.clone(), s0: o.scale.clone() }); });
    // the fold axis of each hand part, in its wrist bone's own frame (found with the figure in the wings pose)
    this.armSet(F, 'L', 1); this.armSet(F, 'R', 1); root.updateMatrixWorld(true);
    ['L', 'R'].forEach(function (s) { var W = inf.wing[s], n = V3(W.n), ao = V3(W.aout), tr = V3(W.trail), bq = R[s].wrist.b.getWorldQuaternion(new THREE.Quaternion()), mq = m.getWorldQuaternion(new THREE.Quaternion());
      F.fold['ax' + s] = n.clone().applyQuaternion(mq).applyQuaternion(bq.invert()).normalize(); F.fold['sg' + s] = new THREE.Vector3().crossVectors(n, ao).dot(tr) > 0 ? 1 : -1; });
    var mi = new THREE.Matrix4().copy(m.matrixWorld).invert(); F.clus.forEach(function (C) { C.home = new THREE.Matrix4().multiplyMatrices(mi, C.o.matrixWorld); C.c = new THREE.Box3().setFromObject(C.o).getCenter(new THREE.Vector3()).applyMatrix4(mi); });
    // from the wrist out along the hand: outer clusters go first, the two sides in turn
    var ord = { hand: 0, fore: 4, arm: 8 }; F.clus.forEach(function (C) { var n = C.part === 'arm' ? 2 : 4; C.rank = ord[C.part] + (n - 1 - C.i); C.r = (C.rank + (C.sd === 'R' ? .5 : 0)) / 10.5; });
    this.armSet(F, 'L', 0); this.armSet(F, 'R', 0); this.setWings(F, false);
    return F;
  };
  function setTot(Jn, Q, Qpar) { Jn.b.quaternion.copy(Jn.Ci).multiply(TQ.copy(Qpar).invert()).multiply(Q).multiply(Jn.C).multiply(Jn.q0); Jn.b.updateMatrix(); }
  function turn(Jn, ang, ax) { Jn.b.quaternion.copy(Jn.Ci).multiply(TQ.setFromAxisAngle(ax || AXX, ang)).multiply(Jn.C).multiply(Jn.q0); Jn.b.updateMatrix(); }
  /* one arm. w = how far from the rest stance (0) to the wings pose (1). U, L = where the upper arm and the forearm should point (in the figure's own frame:
     x to its left, y up, z forward), reached by the shortest turn from where the arm is; k = how much of that turn to make. */
  var _qa = null, _qb = null, _qc = null, _qd = null, _va = null, _vb = null;
  Game.prototype.armSet = function (F, sd, w, U, L, k, tr, lvl) {
    if (!_qa) { _qa = new THREE.Quaternion(); _qb = new THREE.Quaternion(); _qc = new THREE.Quaternion(); _qd = new THREE.Quaternion(); _va = new THREE.Vector3(); _vb = new THREE.Vector3(); }
    var g = F.rig[sd], Qu = _qa.copy(IDQ).slerp(g.QwU, w), Ql = _qb.copy(IDQ).slerp(g.QwL, w); k = k == null ? 1 : k;
    if (U && k > 0) { _va.copy(g.arm.d).applyQuaternion(Qu); _vb.copy(_va).lerp(U, k).normalize(); _qc.setFromUnitVectors(_va, _vb); Qu.premultiply(_qc); Ql.premultiply(_qc); }
    if (tr && k > 0) {   // the upper arm also turns about its own length, so that the feathers trail the way they should (never into the body)
      var ax = _va.copy(g.arm.d).applyQuaternion(Qu).normalize(), cur = _vb.copy(g.tr0).applyQuaternion(Qu); cur.addScaledVector(ax, -cur.dot(ax)).normalize(); var want = tr.clone().addScaledVector(ax, -tr.dot(ax)).normalize();
      _qc.setFromAxisAngle(ax, Math.atan2(new THREE.Vector3().crossVectors(cur, want).dot(ax), cur.dot(want)) * k); Qu.premultiply(_qc); Ql.premultiply(_qc); }
    if (L && k > 0) { _va.copy(g.fore.d).applyQuaternion(Ql); _vb.copy(_va).lerp(L, k).normalize(); _qc.setFromUnitVectors(_va, _vb); Ql.premultiply(_qc); }
    setTot(g.arm, Qu, IDQ); _qd.copy(Qu); setTot(g.fore, Ql, _qd); _qd.copy(Ql);
    // lvl: the hand is laid level (a palm resting on something), by bending the wrist
    if (lvl > 0) { _va.copy(g.wrist.d).applyQuaternion(Ql); _vb.set(_va.x, TUNE.tip, _va.z).normalize(); _vb.lerp(_va, 1 - lvl).normalize(); _qc.setFromUnitVectors(_va, _vb).multiply(Ql); setTot(g.wrist, _qc, _qd); } else setTot(g.wrist, Ql, _qd); F.rig.w = 1;
  };
  // where upper arm and forearm must point for the wrist to come to a point T (in the figure's frame); pole = which way the elbow leans
  Game.prototype.reach = function (F, sd, T, pole) {
    var g = F.rig[sd], S0 = g.arm.p, d = TV.copy(T).sub(S0), len = Math.min(d.length(), (g.la + g.lf) * .995), dir = d.clone().normalize(), a = g.la, b = g.lf;
    var cosA = clamp((a * a + len * len - b * b) / (2 * a * len), -1, 1), sinA = Math.sqrt(1 - cosA * cosA), perp = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
    var E = S0.clone().addScaledVector(dir, a * cosA).addScaledVector(perp, a * sinA), W = S0.clone().addScaledVector(dir, len);
    return { U: E.clone().sub(S0).normalize(), L: W.sub(E).normalize() };
  };
  // steer the arm until a chosen point of the hand (fn) lies at 'want': three tries are enough
  Game.prototype.steer = function (F, sd, w, fn, want, pole, tr, lvl) {
    var tg = want.clone(), R; for (var it = 0; it < 3; it++) { R = this.reach(F, sd, this.toFig(F, tg), pole); this.armSet(F, sd, w, R.U, R.L, 1, tr, lvl); F.root.updateMatrixWorld(true); tg.add(want.clone().sub(fn())); }
    return this.reach(F, sd, this.toFig(F, tg), pole);
  };
  Game.prototype.toFig = function (F, p) { F.root.updateMatrixWorld(true); return F.m.worldToLocal(p.clone()); };
  Game.prototype.setWings = function (F, on) { if (F.wings === on && F._wset) return; F._wset = true; F.wings = on; F.wingObjs.forEach(function (o) { o.visible = on; }); };
  Game.prototype.setFold = function (F, sd, a) {
    if (F.fold[sd] === a) return; F.fold[sd] = a; var ax = F.fold['ax' + sd], q = TQ.setFromAxisAngle(ax, a * F.fold['sg' + sd]);
    F.handParts[sd].forEach(function (P) { P.o.quaternion.copy(q).multiply(P.q0); P.o.position.copy(P.p0).applyQuaternion(q).addScaledVector(ax, .022 * Math.min(1, Math.abs(a))); });
  };
  Game.prototype.head = function (F, pitch, yaw) { var e = new THREE.Euler(pitch * .4, (yaw || 0) * .4, 0, 'YXZ'), qn = new THREE.Quaternion().setFromEuler(e); setTot(F.rig.neck, qn, IDQ); e.set(pitch, yaw || 0, 0, 'YXZ'); setTot(F.rig.head, TQ2.setFromEuler(e), qn); };
  Game.prototype.toes = function (F, a) { turn(F.rig.L.foot, a); turn(F.rig.R.foot, a); };
  // s = meters walked so far; w = how fully the figure is walking (0 standing, 1 in full stride). Legs only: the arms are set by the scene.
  Game.prototype.stride = function (F, s, w) {
    var R = F.rig, G = F.gt, D = G.D, St = D * DUTY, uL = ((s / D) % 1 + 1) % 1, PI2 = Math.PI * 2;
    if (w <= 0) { ['L', 'R'].forEach(function (sd) { var g = R[sd]; [g.hip, g.knee, g.foot].forEach(function (j) { j.b.quaternion.copy(j.q0); j.b.updateMatrix(); }); }); F.m.position.y = -F.hp; F.sway = 0; return; }
    var bob = w * (.006 + G.dip * (.5 + .5 * Math.cos(2 * PI2 * (uL - .04)))); F.m.position.y = -F.hp - bob;
    ['L', 'R'].forEach(function (sd, i) { var g = R[sd], u = (uL + i * .5) % 1, z, y, pitch, q, e;
      if (u < DUTY) { q = u / DUTY; z = St / 2 - St * q; e = ease(seg(q, .7, 1)); pitch = .55 * e - .2 * (1 - ease(seg(q, 0, .14))); y = TOE * Math.sin(Math.max(0, pitch)); }
      else { q = (u - DUTY) / (1 - DUTY); e = ease(q); z = -St / 2 + St * e; pitch = lerp(.55, -.2, e); y = TOE * Math.sin(Math.max(0, pitch)) + G.lift * Math.sin(Math.PI * q); }
      z *= w; y *= w; pitch *= w;
      var vz = g.az - g.hz + z, vy = (g.ay + y) - (g.hy - bob), d = Math.min(Math.hypot(vz, vy), (g.lt + g.ls) * .9995), phi = Math.atan2(vz, -vy);
      var a = Math.acos(clamp((g.lt * g.lt + d * d - g.ls * g.ls) / (2 * g.lt * d), -1, 1)), kn = Math.acos(clamp((g.lt * g.lt + g.ls * g.ls - d * d) / (2 * g.lt * g.ls), -1, 1));
      var alpha = phi + a, gamma = alpha - (Math.PI - kn), d1 = alpha - g.a1, d2 = (gamma - g.a2) - d1;
      turn(g.hip, -d1); turn(g.knee, -d2); turn(g.foot, pitch + (gamma - g.a2)); });
    F.sway = Math.cos(PI2 * uL) * .3 * w;
  };
  Game.prototype.people = function () {
    var F = this.F = {}; F.dae = this.fig('Daedalus', 'daedalus', P1[0], P1[1], Math.PI); F.ica = this.fig('Icarus', 'icarus', IB[0], IB[1], -Math.PI / 2);
    this.RT = { dae: route([[P1[0], P1[1]], [1.6, -3.5], [-1.3, -1.2], [DB[0], DB[1]]]), ica: route([[IB[0], IB[1]], [-.95, .35], [-1.7, -1.9], [IW[0], IW[1]]]) };
    var self = this; this.featherTex = null; F.ica.m.traverse(function (o) { if (o.isMesh && o.material && o.material.name === 'feather_flight' && o.material.map) self.featherTex = o.material.map; });
    var wx = null; F.ica.wax.forEach(function (o) { wx = o.material; }); this.waxM = wx; if (wx) { this.wax0 = { c: wx.color.clone(), r: wx.roughness }; wx.emissive = new THREE.Color(0xffb640); wx.emissiveIntensity = 0; }
  };

  /* ------------------------------------------------------------------ feathers, thread and wax (8.189 to 195), the boy's wings waiting on the bench, the feathers that fall */
  function featherGeo(L, wd, asym, camber) {
    var nu = 10, nv = 4, p = [], uv = [], ix = [], i, j;
    for (i = 0; i <= nu; i++) { var u = (1 - Math.pow(1 - i / nu, 1.7)) * .997, wp = Math.min(1, Math.pow(u / .16, .7) * .9 + .1) * (u < .68 ? 1 : Math.sqrt(Math.max(0, 1 - Math.pow((u - .68) / .32, 2))));
      for (j = 0; j <= nv; j++) { var v = j / nv * 2 - 1, sw = wd * .5 * (v < 0 ? 1 - asym : 1 + asym); p.push(v * wp * sw, -camber * L * u * u + .1 * wd * (1 - v * v) * wp + .002, u * L); uv.push((v + 1) / 2, 1 - u); } }
    for (i = 0; i < nu; i++) for (j = 0; j < nv; j++) { var q = i * (nv + 1) + j; ix.push(q, q + 1, q + nv + 2, q, q + nv + 2, q + nv + 1); }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
  }
  Game.prototype.things = function () {
    var self = this, M = this.mats, S = this.S, top = BENCH.h, i;
    var fm = this.featherM = new THREE.MeshStandardMaterial({ map: this.featherTex, roughness: .62, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: this.featherTex, emissiveIntensity: .2 }), fg = featherGeo(1, .15, .08, .05);
    function inst(n, name) { var m = new THREE.InstancedMesh(fg, fm, n); m.frustumCulled = false; m.name = name; m.renderOrder = 2; S.add(m); return m; }
    // the two rows on the bench, each from the smallest feather to the largest
    this.rows = inst(40, 'the rows of feathers'); this.rowAt = []; for (i = 0; i < 40; i++) { var r = i < 20 ? 0 : 1, n = i % 20; this.rowAt.push({ x: (r ? -3.22 : -4.38) + n * .052, len: .07 + .40 * Math.pow(n / 19, .9), t: .08 + .8 * (r * 20 + n) / 40 }); }
    this.loose = inst(5, 'the feathers on the breeze'); this.shedF = inst(44, 'the falling feathers'); this.seaF = inst(60, 'the feathers on the waves');
    // a basket of feathers, a ball of linen thread, two cakes of wax
    var bk = new THREE.Group(); bk.position.set(BKT[0], 0, BKT[1]); bk.scale.setScalar(1.5); this.solid(BKT[0], BKT[1], .27, 'the basket of feathers'); S.add(bk); var wk = new THREE.Mesh(new THREE.CylinderGeometry(.17, .13, .16, 20, 1, true), M.bark); wk.material = new THREE.MeshStandardMaterial({ map: M.bark.map, color: 0xd9c49a, roughness: 1, side: THREE.DoubleSide }); wk.position.y = .08; bk.add(wk); var bt = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .012, 20), wk.material); bt.position.y = .006; bk.add(bt);
    var heap = inst(14, 'the feathers in the basket'), mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (i = 0; i < 14; i++) { e.set(-.9 - rnd(i) * .5, i * 1.7, (rnd(i + 3) - .5) * .5, 'YXZ'); q.setFromEuler(e); mt.compose(new THREE.Vector3(BKT[0] + (rnd(i + 5) - .5) * .14, .1, BKT[1] + (rnd(i + 7) - .5) * .14), q, new THREE.Vector3(1, 1, 1).multiplyScalar(.2 + rnd(i + 9) * .14)); heap.setMatrixAt(i, mt); }
    this.basket = bk;
    var thM = null; this.F.ica.threads.forEach(function (o) { o.traverse(function (c) { if (c.isMesh) thM = c.material; }); }); var ball = this.mesh(new THREE.SphereGeometry(.055, 24, 16), thM || M.plaster, -2.04, top + .055, 1.92); ball.name = 'the ball of thread'; var bu = ball.geometry.attributes.uv; for (i = 0; i < bu.count; i++) bu.setXY(i, bu.getX(i) * 6, bu.getY(i) * 3);
    var waxM = this.waxBlockM = new THREE.MeshStandardMaterial({ color: 0xd9a531, roughness: .42 }); if (this.waxM && this.waxM.map) { waxM.map = this.waxM.map; waxM.color.setHex(0xffffff); }
    this.waxB = this.mesh(new THREE.CylinderGeometry(.06, .065, .05, 24), waxM, -1.975, top + .025, 1.5); this.waxB.name = 'the cake of wax'; this.lump = this.mesh(new THREE.SphereGeometry(.021, 18, 12), waxM, 0, -9, 0); this.lump.name = 'the piece of wax in his hand'; this.lump.visible = false; this.lump.renderOrder = 3; this.mesh(new THREE.CylinderGeometry(.05, .055, .04, 24), waxM, -2.06, top + .02, 1.24);
    // the boy's finished wings, laid on the bench until they are fitted (the approved wing model, at his size)
    var sc = INFO.icarus.U, w1 = ASSET.wing; w1.traverse(function (o) { if (o.isMesh) o.frustumCulled = false; }); var w2 = w1.clone(true);
    w1.scale.setScalar(sc); w1.position.set(-4.78, top + .058 * sc, 1.28); w2.scale.set(-sc, sc, sc); w2.position.set(-2.24, top + .058 * sc, 1.28); S.add(w1); S.add(w2); this.benchW = [w1, w2];
  };
  var _m4 = null, _q4 = null, _e4 = null, _s4 = null, _p4 = null;
  function put(im, i, x, y, z, rx, ry, rz, s) { if (!_m4) { _m4 = new THREE.Matrix4(); _q4 = new THREE.Quaternion(); _e4 = new THREE.Euler(); _s4 = new THREE.Vector3(); _p4 = new THREE.Vector3(); } _e4.set(rx, ry, rz, 'YXZ'); _q4.setFromEuler(_e4); _m4.compose(_p4.set(x, y, z), _q4, _s4.set(s, s, s)); im.setMatrixAt(i, _m4); }

  /* ================================================================== the flight: where father, son and you are, from the scene numbers alone */
  Game.prototype.flight = function () {
    var K = this.K, kv = K.volatus, ks = K.sol, ki = K.icare, o = {};
    var d = FL.D1 * ease(seg(kv, .10, 1)) + FL.D2 * ks, alt = lerp(FL.alt0, FL.alt1, ease(seg(d, 0, 300)));
    var th = 2.5 * Math.PI * ease(seg(ki, .10, .72)), A = new THREE.Vector3(FL.x, alt, FL.z0 - d);
    // Daedalus: the straight flight, then one wide turn and a quarter, coming down to the water
    var pD = A.clone(); if (ki > 0) { pD.x += FL.R - FL.R * Math.cos(th); pD.z += -FL.R * Math.sin(th); pD.y = lerp(alt, FL.low, ease(seg(ki, .12, .72))); }
    var hx = Math.sin(th), hz = -Math.cos(th), rx = Math.cos(th), rz = Math.sin(th);   // heading and right hand of the flight
    o.th = th; o.d = d; o.head = [hx, hz];
    // off the ground: Daedalus first (8.212: he flies ahead), then the boy
    var upD = 3.2 * ease(seg(kv, .02, .08)), goD = ease(seg(kv, .09, .2)), gD = new THREE.Vector3(DO[0], upD + this.F.dae.hp, DO[1]);
    o.pD = kv > 0 ? gD.lerp(pD, goD) : gD; o.yawD = kv > 0 ? mixAng(Math.PI / 2, Math.PI - th, ease(seg(kv, .06, .12))) : Math.PI / 2; o.tiltD = 1.36 * ease(seg(kv, .08, .2)); o.airD = seg(upD, 0, .1); o.upD = upD;
    var F = [FL.oI[0], FL.oI[1], FL.oI[2]], c = ease(seg(ks, .03, .42)), f = seg(ks, .74, 1);
    F[0] = lerp(F[0], FL.hi[0], c) - 10 * f; F[1] = lerp(F[1], FL.hi[1], c) - 96 * f * f; F[2] = lerp(F[2], FL.hi[2], c) + 150 * Math.pow(f, 1.5);
    var pI = new THREE.Vector3(A.x + F[0], A.y + F[1], A.z + F[2]);
    var upI = 3.2 * ease(seg(kv, .10, .16)), goI = ease(seg(kv, .17, .28)), gI = new THREE.Vector3(IW[0], upI + this.F.ica.hp, IW[1]);
    o.pI = kv > 0 ? gI.lerp(pI, goI) : gI; o.yawI = kv > 0 ? mixAng(-Math.PI / 2, -Math.PI, ease(seg(kv, .145, .20))) : -Math.PI / 2; o.tiltI = 1.36 * ease(seg(kv, .17, .28)) - .5 * c * (1 - f) - 1.2 * ease(seg(f, 0, .5)); o.airI = seg(upI, 0, .1); o.upI = upI; o.fall = f; o.climb = c;
    o.goneI = ks > 0 && (f > .93 || o.pI.y < SEA + 14);
    // you: carried beside them, a little behind and below; in the last scene closer and above
    var q = ease(seg(ki, .05, .3)), q3 = c * (1 - ease(seg(ks, .8, 1))) * (1 - q), cx = lerp(lerp(FL.cam[0], FL.cam3[0], q3), FL.cam2[0], q), cy = lerp(lerp(FL.cam[1], FL.cam3[1], q3), FL.cam2[1], q), cz = lerp(lerp(FL.cam[2], FL.cam3[2], q3), FL.cam2[2], q);
    o.cam = new THREE.Vector3(pD.x + rx * cx - hx * cz, pD.y + cy, pD.z + rz * cx - hz * cz); o.camK = ease(seg(kv, .10, .26)); o.fly = kv > 0;
    return o;
  };
  // the point between the two (or the one who is left)
  Game.prototype.mid = function () { var F = this.F, a = F.dae.tilt.getWorldPosition(new THREE.Vector3()); if (!F.ica.on || this.K.sol > .9) return a; return a.lerp(F.ica.tilt.getWorldPosition(new THREE.Vector3()), .5); };
  // where the feathers lie on the water at the end: under the last point of the father's turn
  function seaSite() { return new THREE.Vector3(FL.x + FL.R, SEA, FL.z0 - FL.D1 - FL.D2 - FL.R - 7); }
  function shoreSite() { var I = ISLES[5], W = seaSite(), dx = W.x - I[1], dz = W.z - I[2], l = Math.hypot(dx, dz), th = Math.atan2(dz, dx), R = isleR(I, th); return { dir: [dx / l, dz / l], at: function (s) { var x = I[1] + dx / l * R * (1 - s), z = I[2] + dz / l * R * (1 - s); return new THREE.Vector3(x, isleY(I, x, z), z); } }; }

  /* ================================================================== pose(): where everything is, from the scene numbers in this.K. Nothing else moves the cast. */
  Game.prototype.pose = function () {
    var self = this, K = this.K, F = this.F, D = F.dae, I = F.ica, PI = Math.PI, t = this.t, top = BENCH.h, i;
    var fl = this.fl = this.flight(), kc = K.caelum, kp = K.pennae, ku = K.puer, ka = K.alae, km = K.monitus, kv = K.volatus, ks = K.sol, ki = K.icare, kr = K.icaria;
    var wD = ka >= .14, wI = km >= .78, beat = Math.sin(t * 6.6), beat2 = Math.sin(t * 6.6 - .55), beat3 = Math.sin(t * 6.6 - 1.1);
    this.setWings(D, wD && !(kr > .1)); this.setWings(I, wI);
    /* ---------------- Daedalus */
    var dx, dz, dyaw, dy = 0, dtilt = 0, sD = 0, wlk = 0, shore = kr > .1 ? shoreSite() : null;
    if (shore) { var sp = shore.at(.115); dx = sp.x; dz = sp.z; dy = sp.y; dyaw = Math.atan2(shore.dir[0], shore.dir[1]); }
    else if (kv > 0) { dx = fl.pD.x; dz = fl.pD.z; dy = fl.pD.y - D.hp; dyaw = fl.yawD; dtilt = Math.max(fl.tiltD, .5 * ease(seg(fl.upD, .2, 1.2))); if (ki > 0) dtilt = lerp(1.36, .5, hat(ki, 0, .08, .12, .2)) - .86 * ease(seg(ki, .72, .8)); }
    else if (wD) { dx = DO[0]; dz = DO[1]; dyaw = PI / 2; var hov = hat(ka, .30, .42, .78, .90); dy = .8 * hov + (hov > .5 ? .05 * beat * (hov - .5) * 2 : 0); dtilt = .5 * ease(seg(dy, .12, .6)); }
    else { var s = this.RT.dae.len * trap(seg(kc, .42, .95)), p = this.RT.dae.at(s); dx = p[0]; dz = p[1]; dyaw = kc < .42 ? mixAng(PI, p[2], ease(seg(kc, .30, .42))) : mixAng(p[2], 0, ease(seg(kc, .93, 1))); sD = s; wlk = clamp(Math.min(s, this.RT.dae.len - s) / .4, 0, 1); }
    D.root.position.set(dx, dy, dz); D.root.rotation.y = dyaw; D.tilt.rotation.x = dtilt; D.air = shore ? 0 : kv > 0 ? fl.airD : wD ? seg(dy, 0, .1) : 0;
    this.stride(D, sD, wlk); if (D.air > 0) this.toes(D, .85 * D.air * seg(dtilt, .2, 1));
    // flap: how hard the wings beat (0 to 1)
    var fD = shore ? 0 : kv > 0 ? (ki > 0 ? lerp(1, .42, ease(seg(ki, .72, .8))) : Math.max(seg(kv, .003, .02), 0)) : wD ? hat(ka, .24, .30, .84, .94) : 0;
    if (wD && !shore) {
      var mid = -.12 * fD, am = .3 * fD, reachK = kv > 0 ? 0 : hat(km, .42, .48, .60, .66);
      ['L', 'R'].forEach(function (sd) { var sg = sd === 'L' ? 1 : -1, a1 = mid + am * beat, a2 = mid + am * 1.25 * beat2;
        var U = new THREE.Vector3(sg * Math.cos(a1), -.1, -Math.sin(a1)).normalize(), L = new THREE.Vector3(sg * Math.cos(a2), -.05, .03 - Math.sin(a2)).normalize();
        if (sd === 'R' && reachK > 0) { var want = self.shoulderPoint(), tg = want.clone(), R, g = D.rig.R, trv = new THREE.Vector3(-.3, -1, -.25);
          R = self.steer(D, 'R', 1, function () { return g.wrist.b.getWorldPosition(new THREE.Vector3()).lerp(g.palm.getWorldPosition(new THREE.Vector3()), .6); }, want, new THREE.Vector3(-.5, -1, -.1), trv, 1); U.lerp(R.U, reachK).normalize(); L.lerp(R.L, reachK).normalize(); }
        self.armSet(D, sd, 1, U, L, 1, sd === 'R' && reachK > 0 ? new THREE.Vector3(-.3 * reachK, -1, -.25 * reachK) : null, sd === 'R' ? reachK : 0); self.setFold(D, sd, sd === 'R' ? 1.75 * reachK : 0); });
    } else if (shore) { this.armSet(D, 'L', 0); this.armSet(D, 'R', 0); }
    else {
      // at the bench his hands work over the feathers; before the wings go on he straightens and lifts his arms
      var wb = (kc >= 1 ? ease(seg(kp, 0, .08)) : 0) * (1 - ease(seg(ka, 0, .05))), up = .75 * ease(seg(ka, .04, .10)), sw = D.sway || 0;
      if (wb > 0) { var hx = lerp(-4.2, -2.5, kp >= 1 ? .5 + .2 * Math.sin(t * .9) : seg(kp, .08, .88)), bob = .03 * Math.sin(t * 5.2) * (kp > 0 && kp < 1 ? 1 : .3);
        var Rr = this.reach(D, 'R', this.toFig(D, new THREE.Vector3(Math.min(hx, DB[0] + .1), top + .19 + bob, 1.3)), new THREE.Vector3(-.6, -.8, -.2)), Rl = this.reach(D, 'L', this.toFig(D, new THREE.Vector3(Math.max(hx, DB[0] + .25) , top + .17, 1.28)), new THREE.Vector3(.6, -.8, -.2));
        this.armSet(D, 'R', 0, Rr.U, Rr.L, wb); this.armSet(D, 'L', 0, Rl.U, Rl.L, wb); }
      else { this.armSet(D, 'L', up, wlk ? new THREE.Vector3(.3, -1, -.02 + sw) : null, null, wlk); this.armSet(D, 'R', up, wlk ? new THREE.Vector3(-.3, -1, -.02 - sw) : null, null, wlk); }
      this.setFold(D, 'L', 0); this.setFold(D, 'R', 0);
    }
    // his head: up to the sky, down to the work, to the sun and the sea in the warning, bowed over his son, back toward the boy in flight, bowed at the end
    var hp = .1, hy = 0;
    if (shore) hp = .42;
    else if (kv > 0) { hp = -1.0 * seg(dtilt, .4, 1.3) + .1; if (ks > .3) { hy = -.75 * hat(ks, .3, .45, .95, 1.01) * (1 - .0); hp -= .1 * hat(ks, .3, .45, .95, 1.01); } if (ki > 0) { hy = .7 * Math.sin(ki * DUR.icare * .55) * hat(ki, 0, .06, .66, .74); hp = lerp(hp, .5, ease(seg(ki, .1, .2))); if (ki > .72) hp = .5; } }
    else if (wD) { hp = .1 - .5 * hat(km, .25, .29, .33, .36) + .45 * hat(km, .34, .37, .39, .41) + .35 * hat(km, .42, .48, .60, .66); if (ka < 1) hp = .1 - .2 * hat(ka, .3, .4, .78, .9); }
    else hp = .1 - .55 * hat(kc, .03, .12, .27, .36) + .32 * (kc >= 1 ? ease(seg(kp, 0, .08)) : 0) * (1 - ease(seg(ka, 0, .05)));
    this.head(D, hp, hy);
    /* ---------------- Icarus */
    var ix, iz, iyaw, iy = 0, itilt = 0, sI = 0, wkI = 0;
    if (kv > 0) { ix = fl.pI.x; iz = fl.pI.z; iy = fl.pI.y - I.hp; iyaw = fl.yawI + (fl.fall > 0 ? 2.2 * fl.fall : 0); itilt = ks > 0 ? fl.tiltI : Math.max(fl.tiltI, .5 * ease(seg(fl.upI, .2, 1.2))); }
    else { var s2 = this.RT.ica.len * trap(seg(km, .02, .22)), p2 = this.RT.ica.at(s2); ix = p2[0]; iz = p2[1]; iyaw = km <= .02 ? -PI / 2 : km < .2 ? mixAng(-PI / 2, p2[2], ease(seg(km, .02, .05))) : mixAng(p2[2], -PI / 2, ease(seg(km, .2, .24))); sI = s2; wkI = clamp(Math.min(s2, this.RT.ica.len - s2) / .35, 0, 1); }
    I.root.position.set(ix, iy, iz); I.root.rotation.y = iyaw; I.tilt.rotation.x = itilt; I.air = kv > 0 ? fl.airI : 0; this.show(I, !(kv > 0 && fl.goneI) && !(kr > .1));
    this.stride(I, sI, wkI); if (I.air > 0) this.toes(I, .85 * I.air * seg(itilt, .2, 1));
    var fI = kv > 0 ? seg(kv, .09, .11) * (1 - ease(seg(ks, .40, .46))) : wI ? .55 * hat(km, .85, .87, .91, .93) : 0, flail = hat(ks, .69, .72, .76, .8), hi = .1, hyI = 0;
    if (wI) {
      var midI = -.12 * fI, amI = .3 * fI * (1 + .25 * fl.climb), fa = fl.fall;
      ['L', 'R'].forEach(function (sd) { var sg = sd === 'L' ? 1 : -1, a1 = midI + amI * beat3 + .45 * flail * Math.sin(t * 15 + sg) - .9 * ease(seg(fa, 0, .3)), a2 = midI + amI * 1.25 * Math.sin(t * 6.6 - 1.65) + .5 * flail * Math.sin(t * 15 + sg + .6) - 1.0 * ease(seg(fa, 0, .3));
        var U = new THREE.Vector3(sg * Math.cos(a1), -.1 + .5 * ease(seg(fa, 0, .3)), -Math.sin(a1)).normalize(), L = new THREE.Vector3(sg * Math.cos(a2), -.05 + .9 * ease(seg(fa, 0, .3)), .03 - Math.sin(a2)).normalize();
        self.armSet(I, sd, 1, U, L, 1); });
      hi = kv > 0 ? -1.0 * seg(itilt, .4, 1.3) + .1 - .2 * fl.climb : .1;
    } else {
      var upI = ease(seg(km, .68, .76)), rc = hat(ku, .04, .16, .48, .60), th = ease(seg(ku, .48, .60)) * (1 - ease(seg(ku, .92, .99))), wR = hat(ku, .04, .16, .93, .995), swI = I.sway || 0;
      if (wR > 0) {   // one movement: up after a feather, across and down to the wax (the thumb on it, the hand level), up again and away
        var gi = I.rig.R, pole = new THREE.Vector3(-.5, -.8, -.3), s2k = ease(seg(ku, .48, .60)), lift = .22 * ease(seg(ku, .88, .93)) + .1 * Math.sin(Math.PI * s2k), Ra = null, Rb = null;
        if (s2k < 1) Ra = this.steer(I, 'R', 0, function () { return gi.palm.getWorldPosition(new THREE.Vector3()); }, this.looseAt(0, Math.min(ku, .47)).add(new THREE.Vector3(.05, -.06, 0)), pole);
        // down to the cake of wax (the hand stays above the bench), a piece pinched off, and the hand brought up before him while the thumb works it
        var hold = ease(seg(ku, .61, .68)) * (1 - ease(seg(ku, .86, .92))), cake = new THREE.Vector3(this.waxB.position.x + .03, top + .135 + lift, this.waxB.position.z), up2 = new THREE.Vector3(ix - .25, I.hp - .12, iz - .08);
        if (s2k > 0) Rb = this.steer(I, 'R', 0, function () { return gi.palm.getWorldPosition(new THREE.Vector3()); }, cake.lerp(up2, hold), pole);
        var Uu = Ra ? Ra.U.clone() : Rb.U.clone(), Ll = Ra ? Ra.L.clone() : Rb.L.clone(); if (Ra && Rb) { Uu.lerp(Rb.U, s2k).normalize(); Ll.lerp(Rb.L, s2k).normalize(); }
        this.armSet(I, 'R', 0, Uu, Ll, wR); this.armSet(I, 'L', 0); hi = .1 - .5 * rc + .42 * th; }
      else { this.armSet(I, 'L', upI, wkI ? new THREE.Vector3(.3, -1, -.02 + swI) : null, null, wkI); this.armSet(I, 'R', upI, wkI ? new THREE.Vector3(-.3, -1, -.02 - swI) : null, null, wkI); hi = .1 - .12 * hat(km, .24, .3, .9, .97); }
    }
    this.head(I, hi, hyI);
    this.figs.forEach(function (f) { var a = f.air, p = f.root.position; f.sh.visible = f.on && a < .98 && !(kv > .2); f.sh.position.set(p.x, self.floorY(p.x, p.z) + .03, p.z); f.sh.material.opacity = .5 * (1 - a); });
    /* ---------------- the things on the bench */
    var rowsOn = kp > 0 && ka < .14; this.rows.visible = rowsOn;
    if (rowsOn && this._rows !== kp) { this._rows = kp; for (i = 0; i < 40; i++) { var A = this.rowAt[i], u = ease(seg(kp, A.t, A.t + .07)); put(this.rows, i, lerp(BKT[0], A.x, u), lerp(.3, top + .012, ease(seg(u, 0, .7))) + .3 * Math.sin(PI * u), lerp(BKT[1], 1.98, u), 0, PI + lerp(1, 0, u), 0, u > 0 ? A.len : 1e-4); } this.rows.instanceMatrix.needsUpdate = true; }
    var lz = hat(ku, .01, .1, .42, .56); this.loose.visible = ku > 0 && ku < 1 && lz > 0; if (this.loose.visible) { for (i = 0; i < 5; i++) { var lp = this.looseAt(i, ku); put(this.loose, i, lp.x, lp.y, lp.z, .5 * Math.sin(ku * 30 + i), ku * 14 + i * 2, .6 * Math.sin(ku * 22 + i * 2), .11 + .03 * i); } this.loose.instanceMatrix.needsUpdate = true; }
    var took = ku >= .61 ? 1 : 0; this.waxB.scale.set(1 - .1 * took, 1 - .22 * took, 1 - .1 * took); this.waxB.position.y = top + .025 * (1 - .22 * took);
    // the piece of wax in the boy's hand, between thumb and forefinger; it flattens and rounds again as he works it (8.198 to 199)
    var lumpOn = ku >= .61 && ku < .915; this.lump.visible = lumpOn; if (lumpOn) { I.root.updateMatrixWorld(true); var gr = I.rig.R, tp = gr.thumb.getWorldPosition(new THREE.Vector3()), ipx = gr.index.getWorldPosition(new THREE.Vector3()), sq = .5 + .5 * Math.sin(ku * DUR.puer * 5.5); this.lump.position.copy(tp).lerp(ipx, .42); this.lump.position.y -= .004; this.lump.scale.set(1 + .28 * sq, 1 - .32 * sq, 1 + .28 * sq); }
    this.benchW[0].visible = this.benchW[1].visible = ka >= .14 && km < .78;
    /* ---------------- the wax softens, the feathers come away (8.225 to 227) */
    var soft = ease(seg(ks, .28, .46)); if (this.waxM && this._soft !== soft) { this._soft = soft; this.waxM.color.copy(this.wax0.c).lerp(new THREE.Color(1.35, 1.2, .8), soft); this.waxM.roughness = lerp(this.wax0.r, .08, soft); this.waxM.emissiveIntensity = .25 * soft; }
    var shed = seg(ks, .46, .70), any = false, sm = null;
    I.clus.forEach(function (C, n) { var u = shed - C.r * .92, o = C.o;
      if (u <= 0 || !wI) { if (o.parent !== C.bone) { C.bone.add(o); o.matrixAutoUpdate = true; } if (C.fold !== 0) { o.position.copy(C.p0); o.quaternion.copy(C.q0); o.scale.copy(C.s0); C.fold = 0; } o.visible = wI; C.off = false; return; }
      // away: from where the wing was when it let go, left behind in the air, turning and sinking
      any = true; if (o.parent !== self.S) { self.S.add(o); o.matrixAutoUpdate = false; } C.fold = 1; C.off = true;
      var kr0 = .46 + C.r * .92 * .24, sec = (ks - kr0) * DUR.sol, M0 = self.icaAt(kr0 + .9 * (1 - Math.exp(-sec / .9)) / DUR.sol), sg = C.sd === 'L' ? 1 : -1, dn = .9 * sec + .22 * sec * sec;
      if (!sm) sm = new THREE.Matrix4(); var e0 = M0.elements, sk = Math.max(0, sec - .5); dn = .9 * sk + .22 * sk * sk - .12 * (1 - Math.exp(-4 * sec)); var out = sg * (.9 * sec + .25 * Math.sin(sec * 1.3 + n) * Math.min(1, sec / 2)), bk = .2 * Math.sin(sec * .9 + n * 2) * Math.min(1, sec / 2);   // 'out' is along the flyer's own left-right line, away from his body
      var drift = sm.makeTranslation(e0[0] * out + e0[8] * bk, -Math.min(dn, 2.6 * sec + 4), e0[2] * out + e0[10] * bk);
      var tum = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.5 * Math.sin(sec * .8 + n) * Math.min(1, sec), .35 * sec * sg * .3, .7 * Math.sin(sec * .6 + n * 1.7) * Math.min(1, sec)));
      var c = C.c, piv = new THREE.Matrix4().makeTranslation(c.x, c.y, c.z), pivI = new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z);
      o.matrix.copy(drift).multiply(M0).multiply(piv).multiply(tum).multiply(pivI).multiply(C.home); o.matrixWorldNeedsUpdate = true; o.visible = sec < 16 && !(kr > .1); });
    I.threads.forEach(function (o) { var mm = /_wing([LR])_thread_(arm|fore|hand)/.exec(o.name); o.visible = wI && !I.clus.some(function (C) { return C.sd === mm[1] && C.part === mm[2] && C.off; }); });
    this.shedF.visible = wI && shed > 0 && ks < 1 && !(kr > 0);
    if (this.shedF.visible) { for (i = 0; i < 44; i++) { var C0 = I.clus[i % I.clus.length], k0 = .46 + (C0.r * .92 + .012 * (i % 3)) * .24, sc2 = (ks - k0) * DUR.sol; if (sc2 <= 0) { put(this.shedF, i, 0, -999, 0, 0, 0, 0, 1e-4); continue; }
      var M1 = this.icaAt(k0 + .9 * (1 - Math.exp(-sc2 / .9)) / DUR.sol), c1 = C0.c.clone().applyMatrix4(M1), sg1 = (C0.sd === 'L' ? 1 : -1) * (M1.elements[0] < 0 ? -1 : 1); put(this.shedF, i, c1.x + sg1 * (.3 + .9 * sc2 * rnd(i) + .5 * Math.sin(sc2 * 1.7 + i) * Math.min(1, sc2)), c1.y - .9 * sc2 - .1 * sc2 * sc2 * rnd(i + 2) - .3 * rnd(i + 9), c1.z + (rnd(i + 4) - .5) * 1.2 * Math.min(1, sc2) + .4 * Math.sin(sc2 * 1.1 + i), sc2 * (1 + rnd(i)), sc2 * 1.4 + i, .9 * Math.sin(sc2 * 2 + i), .2 + .25 * rnd(i + 6)); }
      this.shedF.instanceMatrix.needsUpdate = true; }
    /* ---------------- the feathers on the waves (8.233), and, in the ending, at the shore of the island */
    var W = seaSite(), onSea = ks >= .8; this.seaF.visible = onSea;
    if (onSea) { var sh2 = shoreSite(), gather = ease(seg(kr, .1, .8)); for (i = 0; i < 60; i++) { var a = rnd(i) * 6.283, rr = 1.2 + 9 * Math.sqrt(rnd(i + 11)), x0 = W.x + Math.cos(a) * rr, z0 = W.z + Math.sin(a) * rr * .7, wv = .05 * Math.sin(t * 1.1 + i * 1.7);
        var sp2 = sh2.at(.068 + .012 * rnd(i + 30)), x1 = sp2.x + (rnd(i + 20) - .5) * 9 * sh2.dir[1], z1 = sp2.z - (rnd(i + 20) - .5) * 9 * sh2.dir[0];
        put(this.seaF, i, lerp(x0, x1, gather), lerp(SEA + .05 + wv, Math.max(SEA + .06, isleY(ISLES[5], x1, z1) + .03), gather), lerp(z0, z1, gather), .06 * Math.sin(t * .9 + i), i * 2.4 + .1 * Math.sin(t * .3 + i), .08 * Math.sin(t * 1.3 + i * 2), .32 + .3 * rnd(i + 3)); }
      this.seaF.instanceMatrix.needsUpdate = true; }
    /* ---------------- light, the two moments when the picture dips to white (the wings go on), the labels' anchors */
    this.setSky(ease(seg(kr, .04, .3)));
    var dipv = Math.max(hat(ka, .10, .14, .14, .20), hat(km, .75, .78, .78, .83), hat(kr, .0, .09, .1, .2)); if (this._dip !== dipv) { this._dip = dipv; this.dip.style.opacity = dipv; }
    var St = this.stations, dp = D.tilt.getWorldPosition(TV).clone(), ip = I.tilt.getWorldPosition(TV2).clone();
    if (St.caelum) { St.caelum.g.position.set(dx, dy, dz); St.alae.g.position.set(wD || ka > 0 ? dx : BENCH.x, dy, wD || ka > 0 ? dz : BENCH.z + .2); St.monitus.g.position.set(dx, dy, dz); St.puer.g.position.set(ix, iy, iz);
      var mdp = kv > 0 ? dp.clone().lerp(ip, .5) : new THREE.Vector3((dx + ix) / 2, 1.2, (dz + iz) / 2); St.volatus.g.position.set(mdp.x, mdp.y - 1.2, mdp.z); St.sol.g.position.set(ip.x, ip.y - 1.2, ip.z); St.icare.g.position.set(dp.x, dp.y - 1.2, dp.z); }
  };
  // where Icarus's body is (as a matrix) at a given moment of the 'sol' scene: used to leave fallen feathers where they came away
  Game.prototype.icaAt = function (ks) {
    var K = this.K, was = K.sol; K.sol = ks; var f = this.flight(); K.sol = was; var I = this.F.ica;
    if (!this._sr) { this._sr = new THREE.Object3D(); this._st = new THREE.Object3D(); this._sm = new THREE.Object3D(); this._sr.add(this._st); this._st.add(this._sm); }
    this._sr.position.set(f.pI.x, f.pI.y - I.hp, f.pI.z); this._sr.rotation.y = f.yawI; this._st.position.y = I.hp; this._st.rotation.x = f.tiltI; this._sm.position.y = -I.hp; this._sr.updateMatrixWorld(true); return this._sm.matrixWorld.clone();
  };
  // the feathers that the breeze lifts off the bench in front of the boy
  Game.prototype.looseAt = function (i, ku) { var up = hat(ku, .01, .12, .40, .56), a = ku * 9 + i * 1.3; return new THREE.Vector3(-2.3 + i * .12 + .16 * Math.sin(a) * up + .32 * up, BENCH.h + .02 + (i ? .35 + .12 * i : .64) * up + .05 * Math.sin(a * 1.7) * up, 1.52 + (i - 2) * .12 + .14 * Math.cos(a * .8) * up); };
  // the top of the boy's left shoulder, where his father's hand comes to rest
  Game.prototype.shoulderPoint = function () { var I = this.F.ica; I.root.updateMatrixWorld(true); var p = I.rig.L.arm.b.getWorldPosition(new THREE.Vector3()), n = I.rig.neck.b.getWorldPosition(new THREE.Vector3()); p.lerp(new THREE.Vector3(n.x, p.y, n.z), TUNE.in); p.y += SHO * I.U + TUNE.palm; return p; };
  Game.prototype.show = function (F, on) { F.on = on; F.root.visible = on; };

  // run one scene in real time, with its sounds and the lines of the reading
  Game.prototype.run = function (b) {
    var self = this, N = (this.cfg.narr || {})[b] || []; this.K[b] = 0; this.tween(DUR[b], function (k) { self.K[b] = k; });
    function at(sec, fn) { self.tween(Math.max(.01, sec), function () {}, fn); }
    N.forEach(function (n) { at(n[0] * DUR[b], function () { self.tell(n[1], n[2], n[3]); }); });
    if (b === 'pennae') this.sfx('rustle', .7); else if (b === 'puer') this.sfx('breeze', .7); else if (b === 'alae') at(.24 * DUR.alae, function () { self.sfx('rise', .7); });
    else if (b === 'monitus') at(.85 * DUR.monitus, function () { self.sfx('breeze', .4); });
    else if (b === 'volatus') { this.sfx('rise', .7); this.follow = { until: this.t + 16, who: 'mid' }; if (!this.gp0) this.gp0 = this.gpos.clone(); }
    else if (b === 'sol') { this.follow = { until: this.t + DUR.sol - 1, who: 'ica' }; at(.70 * DUR.sol, function () { self.fallS = self.sfx('fall', .8); }); }
    else if (b === 'icare') { this.follow = { until: this.t + DUR.icare, who: 'dae' }; at(.02 * DUR.icare, function () { self.lam = self.sfx('lament', .6); }); }
  };
  Game.prototype.tell = function (la, en, secs) { var n = this.narr, self = this; n.innerHTML = '<span lang="la">' + esc(la) + '</span><i>' + esc(en) + '</i>'; n.classList.add('on'); this.told = (this.told || []); this.told.push(la); this.tween(secs || 8, function () {}, function () { if (n.textContent.indexOf(la) >= 0) n.classList.remove('on'); }); };
  Game.prototype.warm = function () {
    var K = this.K, keep = {}, k, F = this.F; for (k in K) keep[k] = K[k];
    this.setWings(F.dae, true); this.setWings(F.ica, true); [this.rows, this.loose, this.shedF, this.seaF].forEach(function (m) { m.visible = true; }); this.benchW[0].visible = this.benchW[1].visible = true; this.lump.visible = true;
    try { this.r.compile(this.S, this.cam); } catch (e) {} for (k in K) K[k] = keep[k]; this.pose();
  };
  Game.prototype.station = function (s) {
    var self = this, g = new THREE.Group(), b = s.id; this.S.add(g); if (s.id === 'pennae') g.position.set(BENCH.x, 0, BENCH.z);
    var S = { cfg: s, g: g, beat: b, headY: { caelum: 2.0, pennae: 1.5, puer: 1.75, alae: 2.05, monitus: 2.05, volatus: 2.5, sol: 2.2, icare: 2.2 }[s.id] || 2.2 };
    S.reset = function () { self.K[b] = 0; }; S.react = function (quiet) { if (quiet) self.K[b] = 1; else self.run(b); };
    var box = s.id === 'pennae' ? [3.2, 1.4, 1.2] : /sol|icare|volatus/.test(s.id) ? [3.4, 2.6, 3.4] : [1.5, 2.2, 1.5];
    var hit = new THREE.Mesh(new THREE.BoxGeometry(box[0], box[1], box[2]), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = /sol|icare|volatus/.test(s.id) ? 1.2 : box[1] / 2; hit.userData.hit = s.id; g.add(hit); this.hitMeshes.push(hit); S.hit = hit;
    this.stations[s.id] = S;
  };

  Game.prototype.tween = function (dur, fn, end) { this.tweens = this.tweens || []; this.tweens.push({ t: 0, dur: dur, fn: fn, end: end }); };
  Game.prototype.startAmb = function () {
    if (muted || !this.cfg.audio) return;
    if (!this.amb) { this.amb = new Audio(this.base + this.cfg.audio.amb); this.amb.loop = true; this.amb.volume = .4; }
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
        if (down.moved > 5) { self.yaw -= dx * .005; self.pitch = clamp(self.pitch - dy * .004, -1.3, 1.15); } }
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

  /* two sounds run under the game: the sea always, the wind and the wings in the air */
  Game.prototype.startAmb = function () {
    var self = this, A = this.cfg.audio; if (muted || !A) return;
    if (!this.loops) this.loops = ['amb', 'wind', 'wings'].map(function (k) { var a = new Audio(self.base + A[k]); a.loop = true; a.volume = 0; return a; });
    this.loops.forEach(function (a) { var p = a.play(); if (p && p.catch) p.catch(function () {}); });
  };
  var sfx0 = Game.prototype.sfx;
  Game.prototype.sfx = function (k, vol) { var a = sfx0.call(this, k, vol); if (a) { this.oneShots = (this.oneShots || []).filter(function (x) { return !x.ended; }); this.oneShots.push(a); } return a; };
  Game.prototype.hush = function () { (this.oneShots || []).forEach(function (a) { try { a.pause(); } catch (e) {} }); this.oneShots = []; };
  Game.prototype.closeChoose = function () { this.choose.classList.remove('on'); this.cur = null; this.fovT = 64; if (this.st) this.st.focus({ preventScroll: true }); };

  Game.prototype.resetScene = function (keepDone) {
    var self = this; this.tweens = []; this.follow = null; this.hush(); if (this.narr) this.narr.classList.remove('on'); this.K.icaria = 0; this.told = [];
    this.cfg.stations.forEach(function (s) { var S = self.stations[s.id]; if (!S) return; S.reset(); if (keepDone && self.state.done[s.id]) S.react(true); });
    if (this.choose) this.closeChoose(); this._rows = -1; this.pose();
  };
  // where you stand when the game opens: at the door of the terrace, or (once they have taken off) in the air beside them
  Game.prototype.place = function () {
    var n = this.count(); this.gpos.set(n >= 3 ? -.6 : n >= 1 ? -1.2 : 2.35, 1.65, n >= 3 ? 1.2 : n >= 1 ? 4.9 : 6.9); this.gp0 = null; this.pitch = -.03; this.hd = 0;
    this.yaw = n >= 3 ? 1.0 : n >= 1 ? .45 : -.07; this.pose(); this.eye(); if (this.fl.fly) { var m = this.mid(), c = this.pos; this.yaw = Math.atan2(-(m.x - c.x), -(m.z - c.z)) - this.hd; this.pitch = clamp(Math.atan2(m.y - c.y, Math.hypot(m.x - c.x, m.z - c.z)), -1.2, 1); }
  };
  // your eye: on the terrace where you walked to; in the air on the path beside them
  Game.prototype.eye = function () {
    var fl = this.fl; if (this.camFix) { this.pos.copy(this.camFix); this.hd = 0; return; }
    if (!fl.fly) { this.pos.copy(this.gpos); this.hd = 0; return; }
    // before your eye is lifted it is walked out from under any roof into the open court (east of the two flyers), so the way up is clear
    var a = this.gp0 || this.gpos, kv = this.K.volatus, P = this.eyeOut(a), L = [0], i, d, j = 0, t;
    for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); d = L[L.length - 1] * ease(seg(kv, 0, .1)); while (j < P.length - 2 && d > L[j + 1]) j++; t = L[j + 1] > L[j] ? (d - L[j]) / (L[j + 1] - L[j]) : 0;
    // then straight up above the roofs, and only then across to the path beside the flyers
    var eH = fl.camK >= 1 ? 1 : ease(seg(kv, .13, .26)), eY = fl.camK >= 1 ? 1 : ease(seg(kv, .10, .18));
    this.pos.set(lerp(lerp(P[j][0], P[j + 1][0], t), fl.cam.x, eH), lerp(a.y, fl.cam.y, eY), lerp(lerp(P[j][1], P[j + 1][1], t), fl.cam.z, eH)); this.hd = -fl.th;
  };
  // the way out from under a roof into the open court: along the walk to the nearest opening between two columns, through it, and to a place clear of the eaves
  Game.prototype.eyeOut = function (a) {
    var pts = [[a.x, a.z]], x = a.x, z = a.z, G1 = [-5.85, -3.55, -.85, 1.85, 4.5], G2 = [-4.65, -2.33, 0, 2.33, 4.65];
    function near(v, L) { return L.reduce(function (b, q) { return Math.abs(q - v) < Math.abs(b - v) ? q : b; }); }
    if (Math.abs(x) > COLX) { var sg = x < 0 ? -1 : 1, zg = near(Math.min(z, 4.9), G1); pts.push([sg * 6.7, z], [sg * 6.7, zg], [sg * (COLX - 1.2), zg]); x = sg * (COLX - 1.2); z = zg; }
    else if (z > COLX) { var xg = near(x, G2); pts.push([x, 6.7], [xg, 6.7], [xg, COLX - 1.2]); x = xg; z = COLX - 1.2; }
    pts.push([clamp(x, -1.6, 4.3), clamp(z, -5.0, 4.4)]); return pts;
  };
  // one step of walking: straight if the way is free, else along x or z, else (round a column or a figure) turned a little to one side
  Game.prototype.tryMove = function (x, z, sx, sz) {
    var st = Math.hypot(sx, sz); if (!this.blocked(x + sx, z + sz)) return [x + sx, z + sz]; if (Math.abs(sx) > .3 * st && !this.blocked(x + sx, z)) return [x + sx, z]; if (Math.abs(sz) > .3 * st && !this.blocked(x, z + sz)) return [x, z + sz];
    var s0 = this._side || 1; for (var a = .5; a <= 1.35; a += .4) for (var k = 0; k < 2; k++) { var s = k ? -s0 : s0, c = Math.cos(a * s), n = Math.sin(a * s), rx = sx * c - sz * n, rz = sx * n + sz * c; if (!this.blocked(x + rx, z + rz)) { this._side = s; return [x + rx, z + rz]; } }
    return [x, z];
  };
  Game.prototype.blocked = function (nx, nz) {
    if (Math.abs(nx) > WIN - .42 || nz < TZ0 + .5 || nz > WIN - .42) return true;
    if (this.obstRect.some(function (o) { return nx > o[0] - .38 && nx < o[1] + .38 && nz > o[2] - .38 && nz < o[3] + .38; })) return true;
    if (this.solids.some(function (o) { return Math.hypot(o.x - nx, o.z - nz) < o.r + .3; })) return true;
    return this.figs.some(function (f) { var q = f.root.position; return f.on && f.air < .5 && Math.hypot(q.x - nx, q.z - nz) < (f.wings ? 1.35 : f.r + .36); });
  };

  /* ================================================================== the sentences */
  Game.prototype.open = function (id) {
    if (!id || this.cardOn || this.parade) return;
    var self = this, S = this.stations[id], s = S.cfg, st = this.state;
    var d = Math.hypot(this.pos.x - S.g.position.x, this.pos.z - S.g.position.z);
    var nxt = this.next(); if (!st.done[id] && nxt && nxt.id !== id) { this.say('luca-muestra.png', 'First things first: the story goes in order. Next is <b>' + esc(nxt.label) + '</b>.'); return; }
    if (BEATS.some(function (b) { return self.K[b] > 0 && self.K[b] < 1; })) { this.say('luca-muestra.png', 'Watch first: the scene is still playing.'); return; }
    if (d > (s.reach || 10)) { this.say('luca-muestra.png', 'Walk closer to <b>' + esc(s.label) + '</b> first. Use <b>W</b> or the up arrow.'); return; }
    var done = !!st.done[id], c = this.choose; this.cur = id;
    var opts = shuffle([s.ans].concat(Object.keys(s.opts)));
    var gap = done ? '<span class="gap ok">' + esc(s.ans) + '</span>' : '<span class="gap">?</span>', Fm = s.forms;
    var rows = Fm.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('');
    c.innerHTML = '<div class="k">' + esc(s.label) + ' · <span lang="la">' + esc(s.word) + '</span> (' + esc(s.mean) + ')</div>'
      + '<div class="s" lang="la">' + esc(s.la).replace('___', gap) + '</div><div class="en">' + esc(s.en) + '</div>'
      + '<div class="opts">' + (done ? '' : opts.map(function (o) { return '<button lang="la">' + esc(o) + '</button>'; }).join('')) + '</div>'
      + '<div class="fb' + (done ? ' ok' : '') + '">' + (done ? '✓ ' + esc(s.why) : 'Pick the Latin that fits the gap.') + '</div>'
      + '<div class="row"><button class="fm">📖 ' + esc(Fm.btn) + '</button><button class="cl">Close</button></div>'
      + '<div class="ca-forms"><h4 lang="la">' + esc(Fm.head) + '</h4><table><tr>' + Fm.cols.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' + rows + '</table>' + (Fm.note ? '<p class="nt">' + esc(Fm.note) + '</p>' : '') + '</div>';
    c.classList.add('on');
    c.querySelector('.fm').onclick = function () { c.querySelector('.ca-forms').classList.toggle('on'); };
    c.querySelector('.cl').onclick = function () { self.closeChoose(); };
    [].forEach.call(c.querySelectorAll('.opts button'), function (b) {
      b.onclick = function () {
        if (b.classList.contains('no') || st.done[id]) return;
        var v = b.textContent, fb = c.querySelector('.fb');
        if (v === s.ans) {
          b.classList.add('yes'); st.done[id] = true; if (!st.tried[id]) st.first[id] = true; self.save();
          self.sfx('ok', .5);
          c.querySelector('.gap').outerHTML = '<span class="gap ok">' + esc(s.ans) + '</span>';
          fb.className = 'fb ok'; fb.innerHTML = '✓ ' + esc(s.why) + '<br>' + esc(s.react);
          [].forEach.call(c.querySelectorAll('.opts button'), function (x) { if (x !== b) x.classList.add('no'); });
          self.refresh(); self.say('luca-bien.png', '<b>Well done!</b> ' + esc(s.react) + (GO[id] ? ' ' + GO[id] : ''));
          var all = self.count() === self.cfg.stations.length;
          // the scene always answers, even if the card is closed at once; the timers run on the game's own clock, so Start over cancels them
          self.tween(1.7, function () {}, function () { if (self.cur === id) self.closeChoose(); self.lookAt(S.g.position.clone().add(new THREE.Vector3(0, 1.2, 0)), .8); S.react(); if (all) self.tween(DUR.icare + 2.5, function () {}, function () { self.finale(); }); });
        } else {
          b.classList.add('no'); st.tried[id] = true; self.save(); no();
          fb.className = 'fb'; fb.textContent = s.opts[v] + ' Try again.';
          self.say('luca-piensa.png', 'Look at the <b>ending</b>. Ask what the word must agree with, or whether the action is at the same time, before, or after. The <b>📖</b> button shows all the forms.');
        }
      };
    });
  };
  // turn your view to a point
  Game.prototype.lookAt = function (p, secs) {
    var self = this, y0 = this.yaw, p0 = this.pitch;
    this.tween(secs || .8, function (k) { var c = self.pos, dx = p.x - c.x, dz = p.z - c.z, y1 = Math.atan2(-dx, -dz) - self.hd, p1 = clamp(Math.atan2(p.y - c.y, Math.max(Math.hypot(dx, dz), .5)), -1.25, 1.1), e = ease(k); self.yaw = mixAng(y0, y1, e); self.pitch = p0 + (p1 - p0) * e; });
  };
  Game.prototype.refresh = function () {
    var n = this.count(), N = this.cfg.stations.length, nx = this.next();
    this.progEl.textContent = '🪶 ' + n + ' / ' + N;
    this.objEl.innerHTML = nx ? 'You are on the island of <b lang="la">Crēta</b> (Crete), in the court of Daedalus. ' + (n ? 'Next: <b>' + esc(nx.label) + '</b>.' : 'Walk forward. Start with <b>' + esc(nx.label) + '</b>.') : '<b>The feathers lie on the waves.</b> Every sentence is done.';
  };
  Game.prototype.intro = function () {
    var self = this, n = this.count();
    this.card('luca-hola.png', '<h3>Daedalus et Īcarus</h3><p>Daedalus, the greatest craftsman of the Greeks, is held on the island of Crete with his son Icarus. King Minos rules the land and the sea. So Daedalus will leave by the sky. Watch what happens, as Ovid tells it in the <i>Metamorphōsēs</i> (8.183 to 235).</p>'
      + '<p>Eight places each hold a Latin sentence with one word missing. Look at the <b>endings</b>: what does the word agree with, and when does the action happen?</p>'
      + '<ol><li>Walk with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or the arrow keys. Drag the picture to look around.</li><li>Click a label. Pick the Latin that fits the gap.</li><li>Get it right and the story moves on. It goes in order. When they fly, you fly beside them.</li></ol>'
      + '<p>Stuck? Every sentence has a <b>📖</b> button that shows all the forms. Wrong picks are fine: you can try again.</p><p><b>Get all eight right on the first try to see how the sea got its name.</b></p>',
      n ? 'Keep going (' + n + ' of 8 done)' : 'Begin', function () {
      self.say('luca-hola.png', n ? 'Welcome back. The story goes on.' : 'Hello! I am Luca. This is the court of Daedalus. Land and sea are shut to him, but look: the fourth side is open to the sky. That is Daedalus between the columns, looking out. Walk to him and click his label.'); self.startAmb(); ctx();
    });
  };
  Game.prototype.finale = function () {
    var self = this, st = this.state, first = Object.keys(st.first).length;
    if (st.finished && this.parade) return; st.finished = true; this.save();
    try { this.root.dispatchEvent(new CustomEvent('mw-game', { bubbles: true, detail: { game: 'daedalus', first: first, of: 8 } })); } catch (e) {}
    if (first === 8) { this.icaria(false); return; }
    this.sfx('victory', .6);
    this.card('luca-lee.png', '<h3>Mare Īcarium</h3><p>Daedalus buried his son on an island, and the island and the sea around it took the boy\'s name. Ovid ends the story there, in a few quiet lines.</p><p>You chose all eight forms, <b>' + first + ' of 8</b> on the first try.</p>'
      + '<p>Get all eight right on the first try and you will see how the sea got its name. Press <b>Start over</b> to try for 8 of 8.</p>',
      'Start over and try for 8 of 8', function () { self.bReset.onclick(); }, 'Stay over the sea');
  };

  /* ================================================================== 8 of 8: evening on the shore of the island that took his name (8.235) */
  Game.prototype.icaria = function (preview) {
    var self = this, K = this.K; if (this.parade) return; this.parade = 'icaria'; this.closeChoose(); this.say('', ''); this._prev = !!preview; this.hush();
    if (preview) { this.tweens = []; this._keep = {}; BEATS.forEach(function (b) { self._keep[b] = K[b]; K[b] = 1; }); }
    K.icaria = .0001; this.startAmb(); this.music = this.sfx('icaria', .7);
    this.banner = h('div', 'ca-banner', '<span lang="la">Īcaria · Mare Īcarium</span><small>' + (preview ? 'Teacher preview' : '8 of 8 on the first try') + '</small>', this.st);
    this.skip = h('button', 'ca-skip', 'Skip ▶', this.st); this.skip.onclick = function () { self.endIcaria(); };
    var sh = shoreSite(), dp = sh.at(.115), side = [-sh.dir[1], sh.dir[0]], c0 = new THREE.Vector3(dp.x - sh.dir[0] * 7 + side[0] * 11, dp.y + 2.4, dp.z - sh.dir[1] * 7 + side[1] * 11), c1 = new THREE.Vector3(dp.x - sh.dir[0] * 16 + side[0] * 22, dp.y + 9, dp.z - sh.dir[1] * 16 + side[1] * 22);
    this.camFix = c0.clone(); var look = new THREE.Vector3(dp.x + sh.dir[0] * 9, dp.y + .9, dp.z + sh.dir[1] * 9);
    var N = (this.cfg.narr || {}).icaria || []; N.forEach(function (n) { self.tween(Math.max(.01, n[0] * DUR.icaria), function () {}, function () { self.tell(n[1], n[2], n[3]); }); });
    this.rewTw = { t: 0, dur: DUR.icaria, fn: function (k) { K.icaria = Math.max(.0001, k); self.camFix.copy(c0).lerp(c1, ease(seg(k, .3, 1))); var c = self.camFix, dx = look.x - c.x, dz = look.z - c.z; self.yaw = Math.atan2(-dx, -dz); self.pitch = Math.atan2(look.y - c.y, Math.hypot(dx, dz)); self.fovT = lerp(50, 62, ease(seg(k, .3, 1))); }, end: function () { self.endIcaria(); } };
    this.tweens.push(this.rewTw);
  };
  Game.prototype.endIcaria = function (silent) {
    var self = this, K = this.K; if (this.parade !== 'icaria') return; this.parade = null; this.camFix = null; this.tweens = this.tweens.filter(function (t) { return t !== self.rewTw; }); K.icaria = 0; this.fovT = 64; this.narr.classList.remove('on');
    if (this.banner) this.banner.remove(); if (this.skip) this.skip.remove(); if (this.music) { this.music.pause(); this.music = null; }
    if (this._prev) { BEATS.forEach(function (b) { K[b] = self._keep[b]; }); this._prev = false; this.resetScene(true); }
    this.place();
    if (silent) return; this.sfx('victory', .6);
    this.card('luca-eureka.png', '<h3>Īcaria</h3><p><b>Eight of eight on the first try.</b> You read every ending: what agrees with what, and what happened when.</p><p>The island is still called Icaria, and the water around it the Icarian Sea. Ovid says only: <i>the land was named for the one buried there.</i></p>', 'Stay over the sea', null, 'Start over', function () { self.bReset.onclick(); });
  };

  Game.prototype.frame = function () {
    var raw = this.clock.getDelta(), dt = Math.min(raw, .05), dtT = Math.min(raw, 2), K = this.keys, self = this, Kk = this.K; this.t += dt;
    var fly = Kk.volatus > 0;
    if (!this.parade) {
      var turn = (K.a || K.arrowleft ? 1 : 0) - (K.d || K.arrowright ? 1 : 0), go = (K.w || K.arrowup ? 1 : 0) - (K.s || K.arrowdown ? 1 : 0);
      if (this.choose.classList.contains('on') || this.cardOn) { turn = go = 0; }
      this.yaw += turn * 1.6 * dt; if (turn) this.dragT = this.t;
      if (go && !fly) {
        var nx = this.gpos.x - Math.sin(this.yaw) * go * 3.4 * dt, nz = this.gpos.z - Math.cos(this.yaw) * go * 3.4 * dt;
        var mv = this.tryMove(this.gpos.x, this.gpos.z, nx - this.gpos.x, nz - this.gpos.z); this.gpos.x = mv[0]; this.gpos.z = mv[1];
      } else if (go && fly && this.t - (this._warn || -99) > 20) { this._warn = this.t; this.say('luca-muestra.png', 'You are flying beside them now: there is nothing to steer. <b>Drag the picture</b> to look around, and click the 👁 button to find them again.'); }
    }
    (this.tweens || []).slice().forEach(function (tw) { tw.t += dtT; var k = Math.min(1, tw.t / tw.dur); tw.fn(k); if (k >= 1) { tw.done = true; if (tw.end) tw.end(); } });
    this.tweens = (this.tweens || []).filter(function (tw) { return !tw.done; });
    this.pose(); this.eye();
    // while a scene of the flight plays, your view is kept on it unless you are dragging; let go and it comes back
    var fw = this.follow; if (fw && !this.parade) { if (this.t > fw.until) this.follow = null; else if (!this.drag && this.t - this.dragT > 2.5) { var tp = fw.who === 'ica' ? this.F.ica.tilt.getWorldPosition(new THREE.Vector3()) : fw.who === 'dae' ? this.F.dae.tilt.getWorldPosition(new THREE.Vector3()) : this.mid();
        if (fw.who === 'ica' && !this.F.ica.on) tp = new THREE.Vector3(tp.x, SEA, tp.z);
        var c0 = this.pos, ddx = tp.x - c0.x, ddz = tp.z - c0.z, y1 = Math.atan2(-ddx, -ddz) - this.hd, p1 = clamp(Math.atan2(tp.y - c0.y, Math.max(.5, Math.hypot(ddx, ddz))), -1.25, 1.1), q = Math.min(1, dt * 2.2); this.yaw = mixAng(this.yaw, y1, q); this.pitch += (p1 - this.pitch) * q; } }
    this.cam.position.copy(this.pos); this.cam.rotation.set(this.pitch, this.yaw + this.hd, 0, 'YXZ');
    if (Math.abs(this.cam.fov - this.fovT) > .05) { this.cam.fov += (this.fovT - this.cam.fov) * Math.min(1, dt * 3.5); this.cam.updateProjectionMatrix(); }
    this.anims.forEach(function (f) { f(self.t); });
    var cp = this.cam.position; this.dome.position.set(cp.x, 0, cp.z); this.water.position.set(Math.round(cp.x / 80) * 80, SEA, Math.round(cp.z / 80) * 80);
    this.seaN.offset.set(this.water.position.x / 80 + this.t * .012, -this.water.position.z / 80 + this.t * .02);
    if (this.loops) { var air = this.fl.camK, flap = Math.max(this.F.dae.wings && this.F.dae.air > .3 ? 1 : 0, 0) * (Kk.icare > .72 ? .5 : 1) * (this.parade ? 0 : 1); this.loops[0].volume = muted ? 0 : lerp(.42, Kk.icare > .6 || this.parade ? .4 : .12, air); this.loops[1].volume = muted ? 0 : (this.parade ? .1 : lerp(.1, .5, air) * (1 - .6 * ease(seg(Kk.icare, .7, .85)))); this.loops[2].volume = muted ? 0 : .34 * flap * (fly ? 1 : hat(Kk.alae, .24, .3, .84, .94)); }
    var hv = this.parade ? null : this.pick(this.mouse); this.cv.classList.toggle('hot', !!hv);
    var w = this.st.clientWidth, hh = this.st.clientHeight, st = this.state, nxt = this.next(), busy = BEATS.some(function (b) { return Kk[b] > 0 && Kk[b] < 1; });
    Object.keys(this.stations).forEach(function (k) {
      var S = self.stations[k], L = S.label, gp = S.g.position, v = new THREE.Vector3(gp.x, gp.y + S.headY + .3, gp.z).project(self.cam);
      var d = Math.hypot(cp.x - gp.x, cp.z - gp.z), isNext = !!(nxt && nxt.id === k), shown = isNext || (st.done[k] && !fly && d < 14 && !(k === 'monitus' || k === 'alae' || k === 'volatus'));
      if (self.parade || v.z > 1 || Math.abs(v.x) > 1.2 || !shown || (busy && !isNext) || (fly && !isNext)) { L.style.display = 'none'; return; }
      L.style.display = ''; L.style.left = ((v.x + 1) / 2 * w) + 'px'; L.style.top = ((1 - v.y) / 2 * hh) + 'px';
      var html = (st.done[k] ? '✓ ' : '') + '<span lang="la">' + esc(S.cfg.word) + '</span><i>' + esc(S.cfg.label) + '</i>';
      if (L._h !== html) { L.innerHTML = html; L._h = html; }
      L.classList.toggle('ok', !!st.done[k]); L.classList.toggle('hover', hv === k); L.classList.toggle('next', isNext);
    });
    // the names of the islands, while you are in the air
    ISLES.forEach(function (I, n) { var el = self.isleEls[n], on = fly && self.fl.camK > .9 && !self.parade && (n < 5 || Kk.icare > .3), v = on ? new THREE.Vector3(I[1], SEA + I[4] * 1.15 + 20, I[2]).project(self.cam) : null;
      if (!on || v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05 || Math.hypot(cp.x - I[1], cp.z - I[2]) > 3400) { el.style.display = 'none'; return; } el.style.display = ''; el.style.left = ((v.x + 1) / 2 * w) + 'px'; el.style.top = ((1 - v.y) / 2 * hh) + 'px'; });
    // the caption of the painted roundel, when you stand near it and it is in front of you
    var cv3 = new THREE.Vector3(ROUND[0], ROUND[1] - ROUND[2] - .08, WIN).project(this.cam), nearR = !fly && !this.parade && Math.hypot(cp.x - ROUND[0], cp.z - WIN) < 3.6 && cv3.z < 1 && Math.abs(cv3.x) < 1.1 && Math.abs(cv3.y) < 1.1;
    this.capEl.style.display = nearR ? '' : 'none'; if (nearR) { this.capEl.style.left = ((cv3.x + 1) / 2 * w) + 'px'; this.capEl.style.top = ((1 - cv3.y) / 2 * hh) + 'px'; }
    this.bFind.style.display = fly && !this.parade && !this.cardOn ? '' : 'none'; this.helpEl.style.display = fly ? 'none' : '';
    this.fpsN = (this.fpsN || 0) + 1; this.fpsT = (this.fpsT || 0) + dt;
    if (this.fpsT > 4) { var fps = this.fpsN / this.fpsT; this.fps = fps; this.fpsN = this.fpsT = 0; if (fps < 35 && !this.lowQ) { this.lowQ = true; this.r.setPixelRatio(1); this.resize(); } }
    this.r.render(this.S, this.cam);
  };

  /* three.js + the glTF loader, once per page; then the figures */
  var waiting = null;
  function script(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function load(cb) {
    if (THREE && THREE.GLTFLoader) { cb(true); return; }
    if (waiting) { waiting.push(cb); return; } waiting = [cb];
    (window.THREE ? Promise.resolve() : script(DIR + 'three.min.js')).then(function () { THREE = window.THREE; return THREE.GLTFLoader ? null : script(DIR + 'gltf-loader.js'); })
      .then(function () { var w = waiting; waiting = null; w.forEach(function (f) { try { f(!!(THREE && THREE.GLTFLoader)); } catch (e) { if (window.console) console.error('daedalus', e); } }); })
      .catch(function () { var w = waiting || []; waiting = null; w.forEach(function (f) { f(false); }); });
  }
  var KEYS = ['daedalus', 'icarus', 'wing'], OPT = ['far_piscator', 'far_pastor', 'far_arator'];
  function preload(cfg, tick, cb) {
    var list = KEYS.concat(cfg.onlookers ? OPT : []), left = list.length + 2, bad = false, L = new THREE.GLTFLoader();
    function fin() { tick(list.length + 2 - left + 1, list.length + 2); if (--left) return; cb(!bad); }
    function get(k, tries) { L.load(DIR + 'daedalus/' + k + (k === 'daedalus' || k === 'icarus' ? '_rig' : '') + '.glb', function (g) { ASSET[k] = g.scene; fin(); }, undefined, function () { if (tries > 0) setTimeout(function () { get(k, tries - 1); }, 900); else { if (OPT.indexOf(k) < 0) bad = true; fin(); } }); }
    list.forEach(function (k) { if (ASSET[k]) fin(); else get(k, 2); });
    ['daedalus', 'icarus'].forEach(function (k) { if (INFO[k]) { fin(); return; } fetch(DIR + 'daedalus/' + k + '_rig.json').then(function (r) { return r.json(); }).then(function (j) { INFO[k] = j; fin(); }).catch(function () { bad = true; fin(); }); });
  }
  function init() {
    [].forEach.call(document.querySelectorAll('.daedalus'), function (el) {
      if (el._ca) return;
      var base = el.getAttribute('data-base') || ''; if (base && !/\/$/.test(base)) base += '/';
      window.__daeTune = TUNE; el._ca = new Game(el, el.getAttribute('data-cfg') || 'games/daedalus-m08.json', base);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
