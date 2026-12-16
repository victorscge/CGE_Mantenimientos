/* ==== Estándar UI Grupo CGE v1 (estandar-ui-cge.json · 2026-12-16) ====
   Barra estándar, Mis proyectos, ＋ Nuevo, Exportar como, Ajustes, tema, Presentar / Pantalla completa,
   panel lateral, burbuja de Notas y desenfoque + transición en todas las ventanas.
   Cada app define window.CGE_APP (adaptador) antes de este bloque. */
(function () {
  'use strict';
  var A = window.CGE_APP; if (!A || window.__cgeUI) return; window.__cgeUI = 1;
  var ICO = {"apps": "0 0 24 24|<path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" />", "panel": "0 0 24 24|<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M9 3v18\" />", "folder": "0 0 24 24|<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />", "plus": "0 0 24 24|<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "undo": "0 0 24 24|<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />", "redo": "0 0 24 24|<path d=\"m15 14 5-5-5-5\" /> <path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13\" />", "play": "0 0 24 24|<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />", "full": "0 0 24 24|<path d=\"M8 3H5a2 2 0 0 0-2 2v3\" /> <path d=\"M21 8V5a2 2 0 0 0-2-2h-3\" /> <path d=\"M3 16v3a2 2 0 0 0 2 2h3\" /> <path d=\"M16 21h3a2 2 0 0 0 2-2v-3\" />", "settings": "0 0 24 24|<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "moon": "0 0 24 24|<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "sun": "0 0 24 24|<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />", "note": "0 0 24 24|<path d=\"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z\" /> <path d=\"M15 3v5a1 1 0 0 0 1 1h5\" />", "download": "0 0 24 24|<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />", "upload": "0 0 24 24|<path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />", "save": "0 0 24 24|<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" /> <path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" /> <path d=\"M7 3v4a1 1 0 0 0 1 1h7\" />", "print": "0 0 24 24|<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />", "search": "0 0 24 24|<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />", "copy": "0 0 24 24|<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />", "trash": "0 0 24 24|<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />", "x": "0 0 24 24|<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "file": "0 0 24 24|<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />", "pdf": "0 0 24 24|<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M11 18h2\" /> <path d=\"M12 12v6\" /> <path d=\"M9 13v-.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v.5\" />", "sheet": "0 0 24 24|<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <line x1=\"3\" x2=\"21\" y1=\"9\" y2=\"9\" /> <line x1=\"3\" x2=\"21\" y1=\"15\" y2=\"15\" /> <line x1=\"9\" x2=\"9\" y1=\"9\" y2=\"21\" /> <line x1=\"15\" x2=\"15\" y1=\"9\" y2=\"21\" />", "zip": "0 0 24 24|<path d=\"M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M8 12v-1\" /> <path d=\"M8 18v-2\" /> <path d=\"M8 7V6\" /> <circle cx=\"8\" cy=\"20\" r=\"2\" />", "image": "0 0 24 24|<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />", "check": "0 0 24 24|<path d=\"M20 6 9 17l-5-5\" />", "edit": "0 0 24 24|<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />", "more": "0 0 24 24|<circle cx=\"12\" cy=\"12\" r=\"1\" /> <circle cx=\"19\" cy=\"12\" r=\"1\" /> <circle cx=\"5\" cy=\"12\" r=\"1\" />", "history": "0 0 24 24|<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" /> <path d=\"M12 7v5l4 2\" />", "list": "0 0 24 24|<path d=\"M3 5h.01\" /> <path d=\"M3 12h.01\" /> <path d=\"M3 19h.01\" /> <path d=\"M8 5h13\" /> <path d=\"M8 12h13\" /> <path d=\"M8 19h13\" />", "chart": "0 0 24 24|<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />", "lock": "0 0 24 24|<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />", "eye": "0 0 24 24|<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "calendar": "0 0 24 24|<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" />", "mail": "0 0 24 24|<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /> <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />", "refresh": "0 0 24 24|<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />"}
;
  var POS = { apps: 78, panel: 34, nombre: 250, proy: 130, nuevo: 96, undo: 34, redo: 34, full: 34, pres: 34, tema: 34, ajustes: 34, exportar: 170 };
  var HUB = A.hub || '../menu/index.html';
  var ID = A.id;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function lj(k, d) { try { var v = JSON.parse(ls(k)); return v == null ? d : v; } catch (e) { return d; } }
  function ic(k, s) { var v = ICO[k]; if (!v) return ''; var p = v.split('|'); return '<svg viewBox="' + p[0] + '" width="' + (s || 16) + '" height="' + (s || 16) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p.slice(1).join('|') + '</svg>'; }
  function el(t, a, h) { var e = document.createElement(t); for (var k in (a || {})) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clickSel(s) { var e = typeof s === 'function' ? s() : (typeof s === 'string' ? findEl(s) : s); if (e) { e.click(); return true; } toast('Esa opción no está disponible en esta vista'); return false; }
  /* "#id" | "txt:Texto" | "txt:Texto@scope" */
  function findEl(s) {
    if (!s) return null; if (typeof s !== 'string') return s;
    if (s.indexOf('txt:') === 0) { var p = s.slice(4).split('@'); return $$((p[1] || '') + ' button,' + (p[1] || '') + ' a,' + (p[1] || '') + ' label').filter(function (b) { return !b.classList.contains('cge-b') && !b.closest('.cge-ov,#cge-nb') && !(b.parentNode && proxys.some(function (x) { return x.b === b; })) && b.textContent.trim().indexOf(p[0]) === 0; })[0] || null; }
    try { return $(s); } catch (e) { return null; }
  }
  function act(a) { return function () { if (typeof a === 'function') a(); else clickSel(a); }; }
  var on = function (k) { var f = A.slots && A.slots[k]; return f !== false && f !== undefined; };
  function dl(blob, name) { var a = el('a', { href: URL.createObjectURL(blob), download: name }); document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 800); }
  function hoy() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function fFecha(t) { try { return new Date(t).toLocaleString('es-MX', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } }

  /* ---------------- Estilos ---------------- */
  var CSS = [
    ':root{--cge-font:"Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif;--cge-bar:#0F172A;--cge-bar2:#1E293B;--cge-bartx:#F8FAFC;--cge-pri:#1D4ED8;--cge-green:#16A34A;--cge-save:#0F766E;--cge-danger:#DC2626;--cge-rad:8px;--cge-mrad:14px;--cge-bh:32px;--cge-blur:7px;--cge-dim:rgba(15,23,42,.35);--cge-dur:220ms;--cge-ease:cubic-bezier(.2,.8,.2,1);--cge-sf:#fff;--cge-sf2:#F1F5F9;--cge-tx:#0F172A;--cge-mu:#64748B;--cge-ln:#E2E8F0;--cge-sh:0 12px 32px rgba(15,23,42,.18);--cge-top:56px;--cge-head:linear-gradient(90deg,color-mix(in srgb,var(--cge-pri) 35%,#0B1220),color-mix(in srgb,var(--cge-pri) 70%,#0B1220))}',
    'html[data-cge-modo=oscuro]{--cge-sf:#111827;--cge-sf2:#1F2937;--cge-tx:#F1F5F9;--cge-mu:#94A3B8;--cge-ln:#334155}',
    /* barra */
    '#cge-bar{position:fixed;left:0;right:0;top:0;height:56px;z-index:9000;display:flex;align-items:center;gap:8px;padding:0 12px;box-sizing:border-box;background:linear-gradient(180deg,var(--cge-bar2),var(--cge-bar));color:var(--cge-bartx);font:600 13.5px/1 var(--cge-font);box-shadow:0 1px 0 rgba(0,0,0,.3)}',
    '#cge-bar *,#cge-row2 *{box-sizing:border-box}',
    '#cge-bar .cge-slot{flex:none;display:flex;align-items:center;height:var(--cge-bh)}#cge-bar .cge-slot.vac{visibility:hidden}',
    '#cge-bar .cge-gap{flex:none;width:8px}',
    '#cge-bar .cge-own,#cge-row2 .cge-own{display:flex;align-items:center;gap:6px;min-width:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}',
    '#cge-bar .cge-own{flex:1;padding-left:8px}',
    '#cge-bar .cge-b{display:inline-flex;align-items:center;justify-content:center;gap:7px;width:100%;height:var(--cge-bh);padding:0 10px;border-radius:var(--cge-rad);border:1px solid rgba(248,250,252,.22);background:transparent;color:var(--cge-bartx);font:600 13.5px/1 var(--cge-font);cursor:pointer;white-space:nowrap;text-decoration:none;transition:background .15s}',
    '#cge-bar .cge-b:hover{background:rgba(248,250,252,.12)}#cge-bar .cge-b:active{transform:translateY(1px)}',
    '#cge-bar a.cge-b{padding:0 6px;gap:6px}#cge-bar .cge-b.ib{padding:0}#cge-bar .cge-b.on{background:rgba(248,250,252,.18)}',
    '#cge-bar .cge-b.pri{background:var(--cge-pri);border-color:var(--cge-pri);color:#fff}#cge-bar .cge-b.pri:hover{filter:brightness(1.1)}',
    '#cge-bar .cge-b.nuevo{background:var(--cge-green);border-color:var(--cge-green);color:#fff}',
    '#cge-bar .cge-b:disabled{opacity:.4;cursor:default}',
    '#cge-bar .cge-b .lb{overflow:hidden;text-overflow:ellipsis}',
    '#cge-bar .cge-nm{width:100%;height:var(--cge-bh);display:flex;flex-direction:column;justify-content:center;min-width:0}',
    '#cge-bar .cge-nm small{font:600 10.5px/1.1 var(--cge-font);opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    'html body #cge-bar .cge-nm input,html body #cge-bar .cge-nm .cge-nmt{all:unset;display:block;width:100%;font:700 14px/1.25 var(--cge-font);color:var(--cge-bartx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:4px;cursor:text}',
    'html body #cge-bar .cge-nm input:focus{outline:1px dashed rgba(248,250,252,.55);outline-offset:2px}',
    /* controles propios de la app dentro de la barra */
    'html body #cge-bar .cge-own :is(button,a,select,label){height:var(--cge-bh) !important;margin:0 !important;border-radius:var(--cge-rad) !important;font:600 13px/1 var(--cge-font) !important;white-space:nowrap;position:static !important;flex:none}',
    'html body #cge-bar .cge-own :is(button,a){display:inline-flex !important;align-items:center;gap:6px;padding:0 11px !important;border:1px solid rgba(248,250,252,.22) !important;background:transparent !important;color:var(--cge-bartx) !important;box-shadow:none !important;text-decoration:none !important;cursor:pointer}',
    'html body #cge-bar .cge-own :is(button,a):hover{background:rgba(248,250,252,.12) !important}',
    'html body #cge-bar .cge-own :is(button,a):is(.on,.active,[aria-selected=true]){background:rgba(248,250,252,.18) !important;box-shadow:inset 0 -2px 0 #60A5FA !important}',
    'html body #cge-bar .cge-own select{padding:0 8px !important;border:1px solid rgba(248,250,252,.22) !important;background:var(--cge-bar2) !important;color:var(--cge-bartx) !important;max-width:230px}',
    'html body #cge-bar .cge-own label{display:inline-flex !important;align-items:center;gap:6px;color:var(--cge-bartx) !important;padding:0 4px !important;background:none !important;border:0 !important;cursor:pointer}',
    'html body #cge-bar .cge-own input[type=number]{width:52px;height:var(--cge-bh);border-radius:var(--cge-rad);border:1px solid rgba(248,250,252,.22);background:transparent;color:var(--cge-bartx);padding:0 6px}',
    'html body #cge-bar .cge-own :is(nav,div,span){display:flex !important;align-items:center;gap:6px;background:none !important;border:0 !important;padding:0 !important;margin:0 !important;position:static !important;flex:none}',
    /* fila 2 */
    '#cge-row2{position:fixed;left:0;right:0;top:56px;height:44px;z-index:8990;display:flex;align-items:center;gap:6px;padding:0 12px;background:var(--cge-bar2);color:var(--cge-bartx);border-bottom:1px solid rgba(0,0,0,.35);font:600 13px/1 var(--cge-font)}',
    '#cge-row2 .cge-sp{flex:1}',
    'html body #cge-row2 .cge-own :is(button,a,select){height:30px !important;margin:0 !important;border-radius:var(--cge-rad) !important;font:600 13px/1 var(--cge-font) !important;white-space:nowrap;flex:none}',
    'html body #cge-row2 .cge-own > :is(button,a){display:inline-flex !important;align-items:center;gap:6px;padding:0 11px !important;border:1px solid rgba(248,250,252,.22) !important;background:transparent !important;color:var(--cge-bartx) !important;box-shadow:none !important;text-decoration:none !important;cursor:pointer}',
    'html body #cge-row2 .cge-own > :is(button,a):hover{background:rgba(248,250,252,.12) !important}',
    'html body #cge-row2 .cge-own > :is(button,a):is(.on,.active,[aria-selected=true]){background:var(--cge-pri) !important;border-color:var(--cge-pri) !important;color:#fff !important}',
    'html body #cge-row2 .cge-own > select{padding:0 8px !important;border:1px solid rgba(248,250,252,.22) !important;background:var(--cge-bar) !important;color:var(--cge-bartx) !important}',
    'html body #cge-row2 .cge-own > label{display:inline-flex !important;align-items:center;gap:6px;margin:0 !important;cursor:pointer;color:var(--cge-bartx) !important;background:none !important}',
    'html body #cge-row2 .cge-own > label select{height:30px;border-radius:var(--cge-rad);border:1px solid rgba(248,250,252,.22);background:var(--cge-bar);color:var(--cge-bartx);padding:0 6px;font:600 13px var(--cge-font)}',
    'html body #cge-row2 .cge-own > input:not([type=checkbox]){height:30px;border-radius:var(--cge-rad);border:1px solid rgba(248,250,252,.22);background:var(--cge-bar);color:var(--cge-bartx);padding:0 10px}',
    /* desplazar la app */
    'html.cge-on body{padding-top:var(--cge-top) !important;box-sizing:border-box}',
    /* ventanas: desenfoque y transición */
    '.cge-ov{position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;background:var(--cge-dim);-webkit-backdrop-filter:blur(var(--cge-blur));backdrop-filter:blur(var(--cge-blur));opacity:0;transition:opacity var(--cge-dur) var(--cge-ease);font:14px/1.4 var(--cge-font);color:var(--cge-tx)}',
    '.cge-ov.cge-in{opacity:1}.cge-ov.cge-menu{background:rgba(15,23,42,.18);align-items:flex-start;justify-content:flex-start}',
    '.cge-win{background:var(--cge-sf);color:var(--cge-tx);border:1px solid var(--cge-ln);border-radius:var(--cge-mrad);box-shadow:var(--cge-sh);transform:scale(.96);transition:transform var(--cge-dur) var(--cge-ease);max-height:calc(100vh - 40px);display:flex;flex-direction:column;overflow:hidden}',
    '.cge-ov.cge-in .cge-win{transform:none}',
    '.cge-win .cge-hd{display:flex;align-items:center;gap:10px;padding:14px 16px;background:var(--cge-head);color:#fff}.cge-win .cge-hd b{font-size:18px;font-weight:800;flex:1}.cge-win .cge-hd .cge-x{color:rgba(255,255,255,.85)}.cge-win .cge-hd .cge-x:hover{background:rgba(255,255,255,.14)}',
    '.cge-win .cge-bd{padding:12px 16px;overflow:auto;flex:1}.cge-win .cge-ft{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:12px 16px;border-top:1px solid var(--cge-ln);background:var(--cge-sf2)}',
    '.cge-x{border:0;background:none;color:var(--cge-mu);cursor:pointer;padding:4px;border-radius:6px;display:inline-flex}.cge-x:hover{background:var(--cge-sf2)}',
    '.cge-btn{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 12px;border:1px solid var(--cge-ln);border-radius:var(--cge-rad);background:var(--cge-sf);color:var(--cge-tx);font:600 13px/1 var(--cge-font);cursor:pointer;white-space:nowrap}',
    '.cge-btn:hover{background:var(--cge-sf2)}.cge-btn.cge-pri{background:var(--cge-pri);border-color:var(--cge-pri);color:#fff}.cge-btn.cge-okb{background:var(--cge-green);border-color:var(--cge-green);color:#fff}.cge-btn.cge-save{background:var(--cge-save);border-color:var(--cge-save);color:#fff}.cge-btn.cge-dng{color:var(--cge-danger)}',
    '.cge-btn.cge-sm{height:28px;padding:0 9px;font-size:12.5px}.cge-btn.cge-ib{width:28px;padding:0;justify-content:center}',
    '.cge-inp{height:32px;border:1px solid var(--cge-ln);border-radius:var(--cge-rad);background:var(--cge-sf2);color:var(--cge-tx);padding:0 10px;font:14px var(--cge-font);min-width:0}',
    /* menú desplegable */
    '.cge-dd{position:fixed;min-width:240px;padding:6px;border-radius:var(--cge-mrad)}',
    '.cge-dd button{display:flex;width:100%;align-items:center;gap:10px;border:0;background:none;padding:9px 10px;border-radius:calc(var(--cge-mrad) - 6px);cursor:pointer;text-align:left;color:inherit;font:14px var(--cge-font)}.cge-dd button:hover{background:var(--cge-sf2)}.cge-dd hr{border:0;border-top:1px solid var(--cge-ln);margin:5px 0}',
    /* mis proyectos */
    '.cge-pl{list-style:none;margin:0;padding:0}.cge-pl li{display:flex;align-items:center;gap:10px;padding:9px 10px;border:1px solid var(--cge-ln);border-radius:var(--cge-rad);margin-bottom:8px;cursor:pointer}',
    '.cge-pl li:hover{border-color:var(--cge-pri)}.cge-pl li.cge-cur{border-color:var(--cge-pri);box-shadow:inset 3px 0 0 var(--cge-pri)}.cge-pl .cge-t{flex:1;min-width:0}.cge-pl .cge-t b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cge-pl .cge-t small{color:var(--cge-mu)}',
    '.cge-pl .cge-ac{display:flex;gap:4px}.cge-empty{color:var(--cge-mu);text-align:center;padding:26px 0}',
    /* exportar como */
    '.cge-xg{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;margin-bottom:10px}.cge-xh{font:700 11.5px var(--cge-font);letter-spacing:.06em;text-transform:uppercase;color:var(--cge-mu);margin:6px 0 8px}',
    '.cge-xc{display:flex;align-items:flex-start;gap:10px;text-align:left;padding:11px;border:1px solid var(--cge-ln);border-radius:var(--cge-rad);background:var(--cge-sf);color:var(--cge-tx);cursor:pointer;font:600 13.5px/1.25 var(--cge-font)}',
    '.cge-xc:hover{border-color:var(--cge-pri);background:color-mix(in srgb,var(--cge-pri) 6%,var(--cge-sf))}.cge-xc small{display:block;font-weight:400;color:var(--cge-mu);font-size:12px;margin-top:3px}.cge-xc svg{flex:none;color:var(--cge-pri);margin-top:1px}',
    /* ajustes */
    '.cge-ov.cge-side{justify-content:flex-end;align-items:stretch}.cge-ov.cge-side .cge-win{width:min(420px,100vw);max-height:none;border-radius:var(--cge-mrad) 0 0 var(--cge-mrad);transform:translateX(30px)}.cge-ov.cge-side.cge-in .cge-win{transform:none}',
    '.cge-f{margin-bottom:16px}.cge-f>span{display:block;font:700 12px var(--cge-font);color:var(--cge-mu);margin-bottom:6px}',
    '.cge-seg{display:inline-flex;border:1px solid var(--cge-ln);border-radius:var(--cge-rad);overflow:hidden}.cge-seg button{border:0;background:var(--cge-sf);color:var(--cge-tx);padding:7px 12px;cursor:pointer;font:600 13px var(--cge-font)}.cge-seg button.on{background:var(--cge-pri);color:#fff}',
    '.cge-cb{display:flex;width:100%;align-items:center;gap:9px;padding:10px 12px;margin-bottom:8px;border:1px solid var(--cge-ln);border-radius:var(--cge-rad);background:var(--cge-sf);color:var(--cge-tx);cursor:pointer;font:600 13.5px var(--cge-font);text-align:left}.cge-cb:hover{border-color:var(--cge-pri)}',
    /* notas */
    '#cge-nb{position:fixed;left:16px;bottom:16px;width:48px;height:48px;border-radius:50%;z-index:9400;border:0;background:var(--cge-pri);color:#fff;box-shadow:0 8px 24px rgba(29,78,216,.4);cursor:pointer;display:grid;place-items:center;transition:transform .15s}#cge-nb:hover{transform:scale(1.06)}',
    '#cge-nb i{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--cge-danger);color:#fff;font:700 11px/20px var(--cge-font);font-style:normal;text-align:center}',
    '.cge-ov.cge-notas{align-items:flex-end;justify-content:flex-start;padding:0 0 76px 16px;background:rgba(15,23,42,.18)}.cge-ov.cge-notas .cge-win{width:min(380px,calc(100vw - 32px));max-height:min(560px,calc(100vh - 100px));transform-origin:0 100%}',
    '.cge-nl{list-style:none;margin:0;padding:0}.cge-nl li{display:flex;gap:9px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--cge-ln)}.cge-nl li .cge-t{flex:1;white-space:pre-wrap;word-break:break-word}.cge-nl li small{display:block;color:var(--cge-mu);font-size:11.5px;margin-top:2px}.cge-nl li.cge-ok .cge-t span{text-decoration:line-through;color:var(--cge-mu)}',
    '.cge-nta{width:100%;min-height:58px;resize:vertical;border:1px solid var(--cge-ln);border-radius:var(--cge-rad);padding:8px 10px;background:var(--cge-sf2);color:var(--cge-tx);font:14px/1.4 var(--cge-font);box-sizing:border-box}',
    '#cge-toast{position:fixed;bottom:22px;left:50%;transform:translate(-50%,10px);background:#0F172A;color:#fff;padding:9px 16px;border-radius:999px;font:600 13.5px var(--cge-font);z-index:9990;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none}#cge-toast.on{opacity:1;transform:translate(-50%,0)}',
    /* ventanas propias de cada app: mismo desenfoque */
    '.cge-natov{-webkit-backdrop-filter:blur(var(--cge-blur)) !important;backdrop-filter:blur(var(--cge-blur)) !important}',
    '.cge-natov.cge-dim{background:var(--cge-dim) !important}',
    '.cge-natov > *{animation:cgeIn var(--cge-dur) var(--cge-ease)}@keyframes cgeIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}',
    /* presentar */
    'html.cge-pres #cge-bar,html.cge-pres #cge-row2,html.cge-pres #cge-nb{display:none !important}html.cge-pres body{padding-top:0 !important}',
    '#cge-px{position:fixed;top:12px;right:12px;z-index:9600;display:none}html.cge-pres #cge-px{display:inline-flex}',
    /* modo oscuro genérico (apps sin modo oscuro propio): la hoja, fotos y PDF quedan iguales */
    'html.cge-inv body{background:#0b1220 !important}',
    'html.cge-inv body > :not([id^=cge-]):not(script):not(style){filter:invert(1) hue-rotate(180deg)}',
    'html.cge-inv body > :not([id^=cge-]) :is(.pg,.page,img,video,canvas,iframe,input[type=color],.cge-keep){filter:invert(1) hue-rotate(180deg)}',
    'html.cge-inv body > :not([id^=cge-]) :is(.pg,.page) :is(img,canvas){filter:none}',
    'html body :is(#cge-bar,#cge-row2) .cge-own [hidden][hidden]{display:none !important}',
    '.cge-natov{z-index:9300 !important}',
    'dialog::backdrop{background:var(--cge-dim) !important;-webkit-backdrop-filter:blur(var(--cge-blur));backdrop-filter:blur(var(--cge-blur))}',
    'dialog[open]{animation:cgeIn var(--cge-dur) var(--cge-ease)}',
    '@media (prefers-reduced-motion:reduce){.cge-ov,.cge-win,.cge-natov>*{transition:none !important;animation:none !important}}',
    '@media print{#cge-bar,#cge-row2,#cge-nb,#cge-toast,#cge-px{display:none !important}html.cge-on body{padding-top:0 !important}}'
  ].join('\n');

  /* ---------------- Toast y ventanas ---------------- */
  var tT;
  function toast(t) { var e = $('#cge-toast'); if (!e) return; e.textContent = t; e.classList.add('on'); clearTimeout(tT); tT = setTimeout(function () { e.classList.remove('on'); }, 1900); }
  function ventana(cls, html, w) {
    cerrar();
    var ov = el('div', { class: 'cge-ov ' + (cls || ''), id: 'cge-ov' });
    ov.innerHTML = '<div class="cge-win" role="dialog" aria-modal="true"' + (w ? ' style="width:min(' + w + 'px,calc(100vw - 32px))"' : '') + '>' + html + '</div>';
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) cerrar(); });
    document.body.appendChild(ov);
    requestAnimationFrame(function () { requestAnimationFrame(function () { ov.classList.add('cge-in'); }); });
    $$('[data-x]', ov).forEach(function (b) { b.onclick = cerrar; });
    return ov;
  }
  function cerrar() { var o = $('#cge-ov'); if (!o) return; o.id = ''; o.classList.remove('cge-in'); setTimeout(function () { o.remove(); }, 230); }
  function head(t, icn) { return '<div class="cge-hd">' + (icn ? ic(icn, 18) : '') + '<b>' + t + '</b><button class="cge-x" data-x title="Cerrar (Esc)">' + ic('x', 18) + '</button></div>'; }
  function menu(anchor, items) {
    var r = anchor.getBoundingClientRect();
    var ov = ventana('cge-menu', '', 0); var w = $('.cge-win', ov); w.classList.add('cge-dd');
    items.forEach(function (it) {
      if (!it) { w.appendChild(el('hr')); return; }
      var b = el('button', { type: 'button' }, (it[2] ? ic(it[2]) : '') + '<span>' + esc(it[0]) + '</span>');
      b.onclick = function () { cerrar(); setTimeout(act(it[1]), 60); }; w.appendChild(b);
    });
    var left = Math.min(r.left, innerWidth - 260); w.style.left = left + 'px'; w.style.top = (r.bottom + 6) + 'px';
  }
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#cge-ov')) { cerrar(); e.stopPropagation(); } }, true);

  /* ---------------- Tema ---------------- */
  function bodyOscuro() { var e = document.body; if (!e) return false; var c = getComputedStyle(e).backgroundColor.match(/\d+(\.\d+)?/g); if (!c) return false; return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) < 110; }
  function modo() { return ls('cge-ui-modo') || 'claro'; }
  function aplicarModo() {
    var m = modo(), H = document.documentElement; H.setAttribute('data-cge-modo', m);
    if (A.temaNativo) { try { if (document.body && (m === 'oscuro') !== bodyOscuro()) A.temaNativo(m === 'oscuro'); } catch (e) { } H.classList.remove('cge-inv'); }
    else H.classList.toggle('cge-inv', m === 'oscuro');
    var t = $('#cge-bar [data-k=tema]'); if (t) t.innerHTML = ic(m === 'oscuro' ? 'sun' : 'moon');
  }
  function alternarModo() { ls('cge-ui-modo', modo() === 'oscuro' ? 'claro' : 'oscuro'); aplicarModo(); }

  /* ---------------- Mis proyectos (apps de formato) ---------------- */
  var G = A.proyectos, PK = 'cge-proy:' + ID, CK = 'cge-proy-cur:' + ID;
  function plist() { return lj(PK, []); }
  function psave(a) { try { localStorage.setItem(PK, JSON.stringify(a)); return true; } catch (e) { toast('No hay espacio en el navegador: respalda y elimina proyectos'); return false; } }
  function estado() { try { return G.leer(); } catch (e) { return null; } }
  function nombreDe(d) { try { return (G.nombre && G.nombre(d)) || ''; } catch (e) { return ''; } }
  function curId() { return ls(CK); }
  function cur() { var id = curId(); return plist().filter(function (p) { return p.id === id; })[0] || null; }
  function guardarActual(nom) {
    var d = estado(); if (!d) return null; var a = plist(), id = curId(), p = a.filter(function (x) { return x.id === id; })[0];
    if (!p) { p = { id: 'p' + Date.now().toString(36), n: nom || nombreDe(d) || 'Sin nombre', c: Date.now() }; a.unshift(p); ls(CK, p.id); }
    else if (nom) p.n = nom;
    p.d = d; p.f = Date.now(); psave(a); pintaNombre(); return p;
  }
  function cargar(p) {
    var inp = findEl(G.archivo); if (!inp) return;
    var f = new File([JSON.stringify(G.envolver ? G.envolver(p.d) : p.d)], (p.n || 'proyecto') + '.json', { type: 'application/json' });
    var dt = new DataTransfer(); dt.items.add(f); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true }));
    ls(CK, p.id); pintaNombre();
  }
  var ultimo = '';
  function autoGuardar() { if (!G || !curId()) return; var d = estado(); var s = JSON.stringify(d); if (s && s !== ultimo) { ultimo = s; var a = plist(), p = a.filter(function (x) { return x.id === curId(); })[0]; if (p) { p.d = d; p.f = Date.now(); psave(a); } } }
  function pintaNombre() { var i = $('#cge-nmi'); if (i && G && document.activeElement !== i) { var p = cur(); i.value = p ? p.n : ''; i.placeholder = 'Sin guardar · escribe un nombre'; } }
  function abrirProyectos() {
    var orden = ls('cge-proy-orden') || 'rec';
    var ov = ventana('', head('Mis proyectos', 'folder') +
      '<div class="cge-bd" style="padding-bottom:4px"><div style="display:flex;gap:8px;margin-bottom:12px"><input class="cge-inp" id="cge-pq" placeholder="Buscar proyecto…" style="flex:1"><select class="cge-inp" id="cge-po" style="flex:none"><option value="rec">Recientes</option><option value="ant">Más antiguos</option><option value="nom">Nombre (A–Z)</option></select><button class="cge-btn cge-okb" id="cge-pn">' + ic('plus') + 'Nuevo</button></div><ul class="cge-pl" id="cge-pl"></ul></div>' +
      '<div class="cge-ft"><button class="cge-btn cge-save" id="cge-pg">' + ic('save') + 'Guardar el actual</button><span style="flex:1"></span><button class="cge-btn" id="cge-pt">' + ic('download') + 'Respaldar todos</button><button class="cge-btn" id="cge-pi">' + ic('upload') + 'Abrir respaldo(s)…</button><input type="file" id="cge-pf" accept=".json,application/json" multiple hidden></div>', 640);
    var q = $('#cge-pq', ov), so = $('#cge-po', ov); so.value = orden;
    function pinta() {
      var a = plist(), t = q.value.trim().toLowerCase(), c = curId();
      a = a.filter(function (p) { return !t || (p.n || '').toLowerCase().indexOf(t) >= 0; });
      a.sort(function (x, y) { return so.value === 'nom' ? (x.n || '').localeCompare(y.n || '', 'es') : so.value === 'ant' ? x.f - y.f : y.f - x.f; });
      var ul = $('#cge-pl', ov);
      ul.innerHTML = a.length ? a.map(function (p) {
        return '<li data-id="' + p.id + '" class="' + (p.id === c ? 'cge-cur' : '') + '">' + ic('file', 18) + '<div class="cge-t"><b>' + esc(p.n) + '</b><small>' + (p.id === c ? 'Abierto · ' : '') + 'Modificado ' + fFecha(p.f) + '</small></div><div class="cge-ac">' +
          '<button class="cge-btn cge-sm cge-ib" data-a="ren" title="Renombrar">' + ic('edit', 14) + '</button><button class="cge-btn cge-sm cge-ib" data-a="dup" title="Duplicar">' + ic('copy', 14) + '</button><button class="cge-btn cge-sm cge-ib" data-a="res" title="Respaldar este (.json)">' + ic('download', 14) + '</button><button class="cge-btn cge-sm cge-ib cge-dng" data-a="del" title="Eliminar">' + ic('trash', 14) + '</button></div></li>';
      }).join('') : '<div class="cge-empty">' + (t ? 'Sin resultados' : 'Aún no hay proyectos guardados.<br>Usa «Guardar el actual» para empezar tu lista.') + '</div>';
    }
    q.oninput = pinta; so.onchange = function () { ls('cge-proy-orden', so.value); pinta(); };
    $('#cge-pl', ov).onclick = function (e) {
      var li = e.target.closest('li'); if (!li) return; var a = plist(), i = -1; a.forEach(function (p, k) { if (p.id === li.dataset.id) i = k; }); if (i < 0) return; var p = a[i];
      var b = e.target.closest('[data-a]'), k = b && b.dataset.a;
      if (!k) { if (curId() && curId() !== p.id) autoGuardar(); cargar(p); cerrar(); toast('Abierto: ' + p.n); return; }
      if (k === 'ren') { var n = prompt('Nombre del proyecto', p.n); if (n && n.trim()) { p.n = n.trim(); psave(a); pinta(); pintaNombre(); } }
      if (k === 'dup') { var c = JSON.parse(JSON.stringify(p)); c.id = 'p' + Date.now().toString(36); c.n = p.n + ' (copia)'; c.c = c.f = Date.now(); a.splice(i, 0, c); psave(a); pinta(); }
      if (k === 'res') dl(new Blob([JSON.stringify({ cge: ID, proyectos: [p] }, null, 1)], { type: 'application/json' }), p.n + '.json');
      if (k === 'del' && confirm('¿Eliminar «' + p.n + '» de Mis proyectos?')) { a.splice(i, 1); psave(a); if (curId() === p.id) ls(CK, null); pinta(); pintaNombre(); }
    };
    $('#cge-pn', ov).onclick = function () { cerrar(); nuevo(); };
    $('#cge-pg', ov).onclick = function () { var p0 = cur(); var n = p0 ? p0.n : prompt('Nombre del proyecto', nombreDe(estado()) || ''); if (n === null) return; var p = guardarActual(p0 ? null : n.trim()); if (p) { toast('Guardado: ' + p.n); pinta(); } };
    $('#cge-pt', ov).onclick = function () { dl(new Blob([JSON.stringify({ cge: ID, proyectos: plist() }, null, 1)], { type: 'application/json' }), A.nombre + ' · todos los proyectos ' + hoy() + '.json'); };
    $('#cge-pi', ov).onclick = function () { $('#cge-pf', ov).click(); };
    $('#cge-pf', ov).onchange = function (e) { importar([].slice.call(e.target.files), pinta); e.target.value = ''; };
    pinta(); setTimeout(function () { q.focus(); }, 50);
  }
  function importar(files, fin) {
    var a = plist(), n = 0, malos = [], pend = files.length;
    files.forEach(function (f) {
      f.text().then(function (t) {
        try {
          var d = JSON.parse(t);
          if (d && d.cge && Array.isArray(d.proyectos)) d.proyectos.forEach(function (p) { if (!a.some(function (x) { return x.id === p.id; })) { a.push(p); n++; } });
          else { var p = { id: 'p' + Date.now().toString(36) + n, n: f.name.replace(/\.json$/i, ''), c: Date.now(), f: Date.now(), d: G.desenvolver ? G.desenvolver(d) : d }; a.unshift(p); n++; }
        } catch (e) { malos.push(f.name); }
      }).catch(function () { malos.push(f.name); }).then(function () { if (--pend) return; psave(a); if (fin) fin(); toast(n + ' proyecto(s) agregados' + (malos.length ? ' · no se pudieron leer: ' + malos.join(', ') : '')); });
    });
  }

  /* ---------------- ＋ Nuevo ---------------- */
  function nuevo() {
    if (G) { if (curId()) autoGuardar(); var antes = JSON.stringify(estado()); clickSel(A.nuevo); setTimeout(function () { if (JSON.stringify(estado()) !== antes) { ls(CK, null); ultimo = ''; pintaNombre(); } }, 300); return; }
    act(A.nuevo)();
  }

  /* ---------------- Exportar como ---------------- */
  function exportar() {
    if (typeof A.exportar === 'function') return A.exportar();
    var L = (A.exportar || []).slice();
    if (G) L = L.concat([{ h: 'Proyecto' }, { t: 'Este proyecto (.json)', s: 'Para abrirlo en otra computadora', i: 'download', f: function () { var d = estado(); dl(new Blob([JSON.stringify(G.envolver ? G.envolver(d) : d, null, 1)], { type: 'application/json' }), (cur() ? cur().n : (nombreDe(d) || A.nombre)) + '.json'); } },
      { t: 'Todos mis proyectos (.json)', s: 'Respaldo general', i: 'zip', f: function () { dl(new Blob([JSON.stringify({ cge: ID, proyectos: plist() }, null, 1)], { type: 'application/json' }), A.nombre + ' · todos los proyectos ' + hoy() + '.json'); } }]);
    var h = '', g = '';
    L.forEach(function (x, k) {
      if (x.h) { if (g) h += g + '</div>'; h += '<div class="cge-xh">' + esc(x.h) + '</div><div class="cge-xg">'; g = ' '; return; }
      if (!g) { h += '<div class="cge-xg">'; g = ' '; }
      h += '<button class="cge-xc" data-k="' + k + '">' + ic(x.i || 'file', 20) + '<span>' + esc(x.t) + (x.s ? '<small>' + esc(x.s) + '</small>' : '') + '</span></button>';
    });
    if (g) h += '</div>';
    var ov = ventana('', head('Exportar como', 'download') + '<div class="cge-bd">' + h + '</div>', 620);
    $$('.cge-xc', ov).forEach(function (b) { b.onclick = function () { var x = L[+b.dataset.k]; cerrar(); setTimeout(act(x.f), 80); }; });
  }

  /* ---------------- Ajustes ---------------- */
  function ajustes() {
    var z = ls('cge-ui-zoom') || '100';
    var cfg = (A.ajustes || []).map(function (x, k) { return '<button class="cge-cb" data-c="' + k + '">' + ic(x[2] || 'settings') + esc(x[0]) + '</button>'; }).join('');
    var ov = ventana('cge-side', head('Ajustes · ' + esc(A.nombre), 'settings') + '<div class="cge-bd">' +
      '<div class="cge-f"><span>Tema (todas las apps)</span><div class="cge-seg" data-s="modo"><button data-v="claro">Claro</button><button data-v="oscuro">Oscuro</button></div></div>' +
      '<div class="cge-f"><span>Tamaño de la interfaz</span><div class="cge-seg" data-s="zoom"><button data-v="90">90%</button><button data-v="100">100%</button><button data-v="110">110%</button></div></div>' +
      (cfg ? '<div class="cge-f"><span>Opciones de esta app</span>' + cfg + '</div>' : '') +
      '<div class="cge-f"><span>Notas</span><button class="cge-cb" data-n="copy">' + ic('copy') + 'Copiar notas pendientes</button><button class="cge-cb" data-n="pdf">' + ic('print') + 'Notas en PDF / imprimir</button></div>' +
      '<div class="cge-f"><span>Aplicaciones</span><a class="cge-cb" href="' + HUB + '" style="text-decoration:none">' + ic('apps') + 'Volver al menú de aplicaciones</a></div>' +
      '<p style="color:var(--cge-mu);font-size:12px">Estándar UI Grupo CGE · v1</p></div>', 0);
    function marca() { $$('[data-s=modo] button', ov).forEach(function (b) { b.classList.toggle('on', b.dataset.v === modo()); }); $$('[data-s=zoom] button', ov).forEach(function (b) { b.classList.toggle('on', b.dataset.v === (ls('cge-ui-zoom') || '100')); }); }
    $$('[data-s=modo] button', ov).forEach(function (b) { b.onclick = function () { ls('cge-ui-modo', b.dataset.v); aplicarModo(); marca(); }; });
    $$('[data-s=zoom] button', ov).forEach(function (b) { b.onclick = function () { ls('cge-ui-zoom', b.dataset.v); aplicarZoom(); marca(); }; });
    $$('[data-c]', ov).forEach(function (b) { b.onclick = function () { var x = A.ajustes[+b.dataset.c]; cerrar(); setTimeout(act(x[1]), 80); }; });
    $$('[data-n]', ov).forEach(function (b) { b.onclick = function () { b.dataset.n === 'copy' ? copiarNotas() : pdfNotas(); }; });
    marca(); void z;
  }
  function aplicarZoom() { var z = +(ls('cge-ui-zoom') || 100) / 100; document.documentElement.style.setProperty('--cge-z', z); var b = $('#cge-bar'); if (b) { b.style.zoom = z; var r = $('#cge-row2'); if (r) { r.style.zoom = z; r.style.top = (56 * z) + 'px'; } document.documentElement.style.setProperty('--cge-top', ((A.row2 ? 100 : 56) * z) + 'px'); } }

  /* ---------------- Notas (burbuja) ---------------- */
  var NK = 'cge-notas:' + ID;
  function notas() { return lj(NK, []); }
  function gNotas(a) { ls(NK, JSON.stringify(a)); cuenta(); }
  function cuenta() { var b = $('#cge-nb i'); if (!b) return; var n = A.notasCuenta ? (+A.notasCuenta() || 0) : notas().filter(function (x) { return !x.ok; }).length; b.textContent = n; b.style.display = n ? '' : 'none'; }
  function pendTxt() { return notas().filter(function (n) { return !n.ok; }).map(function (n) { return '• ' + n.t; }).join('\n'); }
  function copiarNotas() { var t = pendTxt(); if (!t) return toast('No hay notas pendientes'); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('Notas pendientes copiadas'); }, function () { prompt('Copia las notas', t); }); }
  function pdfNotas() {
    var a = notas(); var w = open('', '_blank'); if (!w) return toast('Permite las ventanas emergentes para el PDF');
    w.document.write('<!doctype html><meta charset=utf-8><title>Notas · ' + esc(A.nombre) + '</title><style>body{font:14px/1.5 "Segoe UI",Arial;margin:32px;color:#0F172A}h1{font-size:20px;margin:0 0 4px}p{color:#64748B;margin:0 0 18px}li{margin:6px 0}li.ok{color:#94A3B8;text-decoration:line-through}small{color:#64748B}</style><h1>Notas · ' + esc(A.nombre) + '</h1><p>Grupo CGE · ' + fFecha(Date.now()) + '</p><ol>' + a.map(function (n) { return '<li class="' + (n.ok ? 'cge-ok' : '') + '">' + esc(n.t) + ' <small>(' + fFecha(n.f) + ')</small></li>'; }).join('') + '</ol><script>setTimeout(function(){print()},300)<\/script>');
    w.document.close();
  }
  function abrirNotas() {
    var ver = ls('cge-notas-hechas') === '1';
    var ov = ventana('cge-notas', head('Notas · cambios sugeridos', 'note') + '<div class="cge-bd"><textarea class="cge-nta" id="cge-nt" placeholder="Escribe una nota y presiona Enter (Shift+Enter: nueva línea)"></textarea><div style="display:flex;align-items:center;gap:8px;margin:8px 0 4px"><label style="display:flex;gap:6px;align-items:center;font-size:13px;color:var(--cge-mu);flex:1;cursor:pointer"><input type="checkbox" id="cge-nv"' + (ver ? ' checked' : '') + '> Mostrar hechas</label><span id="cge-nc" style="font-size:12.5px;color:var(--cge-mu)"></span></div><ul class="cge-nl" id="cge-nl"></ul></div>' +
      '<div class="cge-ft"><button class="cge-btn cge-sm" id="cge-ncp">' + ic('copy', 14) + 'Copiar pendientes</button><button class="cge-btn cge-sm" id="cge-npd">' + ic('print', 14) + 'PDF</button>' + (A.notasAntes ? '<span style="flex:1"></span><button class="cge-btn cge-sm" id="cge-nan" title="Notas guardadas antes en esta app">' + ic('history', 14) + 'Anteriores</button>' : '') + '</div>', 0);
    var ta = $('#cge-nt', ov);
    function pinta() {
      var a = notas(), v = $('#cge-nv', ov).checked, p = a.filter(function (n) { return !n.ok; }).length;
      $('#cge-nc', ov).textContent = p + ' pendiente' + (p === 1 ? '' : 's') + ' · ' + (a.length - p) + ' hecha' + (a.length - p === 1 ? '' : 's');
      $('#cge-nl', ov).innerHTML = a.map(function (n, i) { return (!n.ok || v) ? '<li class="' + (n.ok ? 'cge-ok' : '') + '" data-i="' + i + '"><input type="checkbox"' + (n.ok ? ' checked' : '') + ' title="Marcar como hecha"><div class="cge-t"><span>' + esc(n.t) + '</span><small>' + fFecha(n.f) + '</small></div><button class="cge-x" title="Eliminar">' + ic('trash', 14) + '</button></li>' : ''; }).join('') || '<div class="cge-empty">Sin notas</div>';
    }
    ta.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); var t = ta.value.trim(); if (!t) return; var a = notas(); a.unshift({ t: t, ok: false, f: Date.now() }); gNotas(a); ta.value = ''; pinta(); } };
    $('#cge-nl', ov).onclick = function (e) { var li = e.target.closest('li'); if (!li) return; var a = notas(), i = +li.dataset.i; if (e.target.matches('input')) { a[i].ok = e.target.checked; gNotas(a); pinta(); } else if (e.target.closest('.cge-x')) { a.splice(i, 1); gNotas(a); pinta(); } };
    $('#cge-nv', ov).onchange = function () { ls('cge-notas-hechas', this.checked ? '1' : '0'); pinta(); };
    $('#cge-ncp', ov).onclick = copiarNotas; $('#cge-npd', ov).onclick = pdfNotas;
    if (A.notasAntes) $('#cge-nan', ov).onclick = function () { cerrar(); setTimeout(act(A.notasAntes), 80); };
    pinta(); setTimeout(function () { ta.focus(); }, 60);
  }
  function migrarNotas() {
    if (!A.notasMigrar || ls(NK + ':mig')) return; ls(NK + ':mig', '1');
    try { var t = A.notasMigrar(); if (!t) return; var a = notas(); String(t).split(/\n+/).map(function (x) { return x.replace(/^\s*[-•*]\s*/, '').trim(); }).filter(Boolean).forEach(function (x) { a.push({ t: x, ok: false, f: Date.now() }); }); gNotas(a); } catch (e) { }
  }

  /* ---------------- Presentar / pantalla completa / panel ---------------- */
  function pantalla() { if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(function () { }); else document.exitFullscreen && document.exitFullscreen(); }
  function presentar() {
    if (A.presentar) return act(A.presentar)();
    var H = document.documentElement; if (H.classList.contains('cge-pres')) return salirPres();
    H.classList.add('cge-pres'); if (A.presOcultar) H.classList.add('cge-nopanel'); if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () { });
    toast('Presentación · Esc para salir');
  }
  function salirPres() { var H = document.documentElement; H.classList.remove('cge-pres'); if (A.presOcultar && ls('cge-nopanel:' + ID) !== '1') H.classList.remove('cge-nopanel'); if (document.fullscreenElement) document.exitFullscreen().catch(function () { }); }
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && document.documentElement.classList.contains('cge-pres')) salirPres(); var b = $('#cge-bar [data-k=full]'); if (b) b.classList.toggle('on', !!document.fullscreenElement); });
  function panel() {
    if (A.panel && A.panel.toggle) return act(A.panel.toggle)();
    var H = document.documentElement, o = !H.classList.contains('cge-nopanel'); H.classList.toggle('cge-nopanel', o); ls('cge-nopanel:' + ID, o ? '1' : '0');
    var b = $('#cge-bar [data-k=panel]'); if (b) b.classList.toggle('on', !o); dispatchEvent(new Event('resize'));
  }

  /* ---------------- Ventanas propias de la app: desenfoque + transición ---------------- */
  var pend = 0;
  function revisaVentanas() {
    pend = 0; var W = innerWidth, Hh = innerHeight;
    $$('body > *:not([id^=cge-]):not(script):not(style), body > * > *:not([id^=cge-])' + (A.ventanas ? ',' + A.ventanas : '')).forEach(function (e) {
      if (e.closest('#cge-bar,#cge-row2,.cge-ov')) return;
      var cs = getComputedStyle(e); if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') { e.classList.remove('cge-natov'); return; }
      var r = e.getBoundingClientRect(); var es = r.width >= W * .9 && r.height >= Hh * .85 && +cs.opacity > .05;
      if (es && !e.classList.contains('cge-natov')) {
        var bg = cs.backgroundColor; var m = bg.match(/rgba?\(([^)]+)\)/); var al = m ? (m[1].split(',')[3] === undefined ? 1 : +m[1].split(',')[3]) : 0;
        if (al >= .98 || e.children.length === 0 || e.tagName === 'CANVAS') return;
        e.classList.add('cge-natov'); e.classList.toggle('cge-dim', al < .2);
      } else if (!es) e.classList.remove('cge-natov');
    });
  }
  function observa() { new MutationObserver(function () { if (!pend) pend = requestAnimationFrame(function () { revisaVentanas(); sincProxys(); marcaEncabezados(); if (A.notasCuenta) cuenta(); }); colocar(); }).observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'], childList: true, subtree: true }); }


  /* ---------------- Piel estándar para las ventanas y menús propios de cada app ---------------- */
  function piel() {
    var P = ['dialog', '.cge-natov > div:only-child', '.cge-natov > form:only-child'].concat(A.ventanasPiel ? A.ventanasPiel.split(',') : []).map(function (s) { return 'html body ' + s.trim(); }).join(',');
    var H = 'html body .cge-hdr';
    var M = (A.menusPiel ? A.menusPiel.split(',') : []).map(function (s) { return 'html body ' + s.trim(); }).join(',') || 'html body .cge-nada';
    function w(sel, inner) { return sel.split(',').map(function (s) { return s + ' ' + inner; }).join(','); }
    var inp = ':is(input,select,textarea):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file])';
    return [
      P + '{font-family:var(--cge-font) !important;border-radius:var(--cge-mrad) !important;box-shadow:0 24px 64px rgba(15,23,42,.30) !important;overflow:hidden}',
      w(P, ':is(h1,h2,h3,h4)') + '{font-family:var(--cge-font) !important;letter-spacing:0 !important}',
      w(P, ':is(button,.btn,label.b,a.btn)') + '{font-family:var(--cge-font) !important;border-radius:var(--cge-rad) !important}',
      w(P, inp) + '{font-family:var(--cge-font) !important;border-radius:var(--cge-rad) !important}',
      w(P, ':is(.p,.pri,.primary,.pmn,.go,.btn.primary,button[type=submit][value=ok])') + '{background:var(--cge-pri) !important;border-color:var(--cge-pri) !important;color:#fff !important}',
      H ? H + '{background:var(--cge-head) !important;color:#fff !important;border-bottom:0 !important}' : '',
      H ? w(H, ':is(h1,h2,h3,h4,b,strong,.t,.tt)') + '{color:#fff !important;font-family:var(--cge-font) !important}' : '',
      H ? w(H, ':is(h1,h2,h3)') + '{font-size:18px !important;font-weight:800 !important}' : '',
      H ? w(H, ':is(small,span:not([class]),.sub,p)') + '{color:rgba(255,255,255,.75) !important}' : '',
      H ? w(H, inp) + '{background:rgba(255,255,255,.12) !important;border:1px solid rgba(255,255,255,.28) !important;color:#fff !important}' : '',
      H ? w(H, 'select option') + '{color:#0F172A;background:#fff}' : '',
      H ? w(H, 'input::placeholder') + '{color:rgba(255,255,255,.6) !important}' : '',
      H ? w(H, 'button:not(.p):not(.pri):not(.primary):not(.pmn):not([style*=background]):not(.ok):not(.save)') + '{background:transparent !important;border:1px solid rgba(255,255,255,.28) !important;color:#fff !important}' : '',
      H ? H.split(',').map(function (s) { return 'html.cge-inv ' + s.replace('html body ', 'body '); }).join(',') + '{filter:invert(1) hue-rotate(180deg)}' : '',
      M + '{font-family:var(--cge-font) !important;border-radius:var(--cge-mrad) !important;box-shadow:var(--cge-sh) !important;padding:6px !important}',
      w(M, ':is(button,label.b,a)') + '{font-family:var(--cge-font) !important;border-radius:calc(var(--cge-mrad) - 6px) !important}',
      w(M, ':not([hidden])') + '{animation:none}',
      M.split(',').map(function (s) { return s + ':not([hidden])'; }).join(',') + '{animation:cgeIn var(--cge-dur) var(--cge-ease)}'
    ].join('\n');
  }


  var HREG = /(^|\s)(h|hd|mh|nh|hdr|head|header|tb|pjh|cat-h|dlg-h|wzh|nth|uih|top|title)(\s|$)/;
  function marcaEncabezados() {
    var sel = ['dialog[open]', '.cge-natov > div:only-child', '.cge-natov > form:only-child'].concat(A.ventanasPiel ? A.ventanasPiel.split(',') : []).join(',');
    var extra = A.encabezados ? $$(A.encabezados) : [];
    $$(sel).forEach(function (p) {
      if (p.closest('.cge-ov')) return;
      var c = p.firstElementChild; if (c && c.tagName === 'FORM' && c.firstElementChild) c = c.firstElementChild;
      if (!c || c.classList.contains('cge-hdr') || c.tagName === 'ASIDE') return;
      var cl = typeof c.className === 'string' ? c.className : '';
      if (c.tagName === 'HEADER' || /^H[1-3]$/.test(c.tagName) || HREG.test(cl)) extra.push(c);
    });
    extra.forEach(function (c) {
      if (c.dataset.cgeH) return; c.dataset.cgeH = '1'; c.classList.add('cge-hdr');
      var p = c.parentElement; if (p && p.tagName === 'FORM' && p.parentElement && p.parentElement.tagName === 'DIALOG' && !parseFloat(getComputedStyle(p).paddingTop)) p = p.parentElement;
      var cs = getComputedStyle(p), pt = parseFloat(cs.paddingTop) || 0, pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0;
      if (c === p.firstElementChild || c === (p.firstElementChild && p.firstElementChild.firstElementChild)) {
        if (pt || pl || pr) { c.style.setProperty('margin', (-pt) + 'px ' + (-pr) + 'px ' + Math.max(10, pt) + 'px ' + (-pl) + 'px', 'important'); c.style.setProperty('padding', '12px ' + Math.max(pr, 14) + 'px 12px ' + Math.max(pl, 14) + 'px', 'important'); }
        else if (parseFloat(getComputedStyle(c).paddingTop) < 8) c.style.setProperty('padding', '12px 16px', 'important');
      }
    });
  }

  /* ---------------- Construir barra ---------------- */
  var pendientes = [];
  var proxys = [];
  function sincProxys() { proxys.forEach(function (x) { var e = findEl(x.p); x.b.style.display = (!e || e.closest('[hidden],.hidden') || e.style.display === 'none') ? 'none' : ''; x.b.classList.toggle('on', !!e && (e.classList.contains('on') || e.classList.contains('active') || ['aria-selected', 'aria-current', 'aria-pressed'].some(function (a) { var v = e.getAttribute(a); return v && v !== 'false'; }))); }); }
  function mover(spec, dest) {
    if (spec && typeof spec === 'object' && spec.p) { var b = el('button', { type: 'button', title: spec.tit || spec.t }, (spec.i ? ic(spec.i, 15) : '') + esc(spec.t)); b.onclick = function () { clickSel(spec.p); setTimeout(sincProxys, 60); }; dest.appendChild(b); proxys.push({ p: spec.p, b: b }); sincProxys(); return true; }
    var e = findEl(spec); if (!e) return false; if (dest.contains(e)) return true;
    if (e.tagName === 'INPUT' && (e.type === 'checkbox' || e.type === 'radio') && e.closest('label')) e = e.closest('label');
    e.setAttribute('data-cge-mov', '1'); dest.appendChild(e); return true;
  }
  function colocar() { if (!pendientes.length) return; pendientes = pendientes.filter(function (p) { return !mover(p[0], p[1]); }); }
  function slot(k, inner) { var s = el('div', { class: 'cge-slot' + (inner ? '' : ' vac'), style: 'width:' + POS[k] + 'px' }); if (inner) s.appendChild(inner); return s; }
  function boton(k, html, fn, tit, cls) { var b = el('button', { type: 'button', class: 'cge-b ' + (cls || ''), 'data-k': k, title: tit || '' }, html); b.onclick = function (e) { e.stopPropagation(); fn(b); }; return b; }
  function construir() {
    if (A.soloTema) return soloTema();
    document.head.appendChild(el('style', { id: 'cge-ui-css' }, CSS + '\n' + piel() + '\n' + (A.css || '') + (A.panel && A.panel.sel ? '\nhtml.cge-nopanel ' + A.panel.sel.split(',').join(',html.cge-nopanel ') + '{display:none !important}' + (A.panel.css || '') : '')));
    var H = document.documentElement; H.classList.add('cge-on'); if (A.row2) H.style.setProperty('--cge-top', '100px');
    if (A.panel && !A.panel.toggle && ls('cge-nopanel:' + ID) === '1') H.classList.add('cge-nopanel');
    var bar = el('div', { id: 'cge-bar', role: 'banner' });
    var a = el('a', { class: 'cge-b', href: HUB, title: 'Menú de aplicaciones Grupo CGE', 'data-k': 'apps' }, ic('apps') + '<span class="lb">Apps</span>');
    bar.appendChild(slot('apps', a));
    bar.appendChild(slot('panel', on('panel') ? boton('panel', ic('panel'), panel, 'Mostrar / ocultar panel', A.panel && !A.panel.toggle && ls('cge-nopanel:' + ID) !== '1' ? 'ib on' : 'ib') : null));
    var nm = el('div', { class: 'cge-nm' }, '<small>' + esc(A.nombre) + '</small>');
    if (A.nombreEl && findEl(A.nombreEl)) { var ne = findEl(A.nombreEl); ne.classList.add('cge-nmt'); nm.appendChild(ne); }
    else if (G) { var ni = el('input', { id: 'cge-nmi', title: 'Nombre del proyecto (se guarda en Mis proyectos)', autocomplete: 'off' }); ni.onchange = function () { var v = ni.value.trim(); if (!v) return pintaNombre(); var p = guardarActual(v); if (p) toast('Guardado en Mis proyectos: ' + p.n); }; nm.appendChild(ni); }
    else nm.appendChild(el('div', { class: 'cge-nmt', style: 'cursor:default' }, esc(A.sub || 'Grupo CGE · Desarrollo de Red')));
    bar.appendChild(slot('nombre', nm));
    bar.appendChild(slot('proy', on('proy') ? boton('proy', ic('folder') + '<span class="lb">Proyectos</span>' + ic('down', 13), function (b) { if (G) abrirProyectos(); else if (Array.isArray(A.proy)) menu(b, A.proy); else act(A.proy)(); }, 'Mis proyectos') : null));
    bar.appendChild(slot('nuevo', on('nuevo') ? boton('nuevo', ic('plus') + '<span class="lb">Nuevo</span>', nuevo, A.nuevoTit || 'Nuevo proyecto', 'nuevo') : null));
    bar.appendChild(slot('undo', on('undo') ? boton('undo', ic('undo'), act(A.undo), 'Deshacer (Ctrl+Z)', 'ib') : null));
    bar.appendChild(slot('redo', on('redo') ? boton('redo', ic('redo'), act(A.redo), 'Rehacer (Ctrl+Y)', 'ib') : null));
    var own = el('div', { class: 'cge-own' }); bar.appendChild(own);
    bar.appendChild(slot('full', on('full') ? boton('full', ic('full'), pantalla, 'Pantalla completa', 'ib') : null));
    bar.appendChild(slot('pres', on('pres') ? boton('pres', ic('play'), presentar, 'Presentar', 'ib') : null));
    bar.appendChild(slot('tema', boton('tema', ic('moon'), alternarModo, 'Tema claro / oscuro', 'ib')));
    bar.appendChild(slot('ajustes', boton('ajustes', ic('settings'), ajustes, 'Ajustes', 'ib')));
    bar.appendChild(slot('exportar', boton('exportar', ic('download') + '<span class="lb">' + esc(A.exportarTit || 'Exportar como') + '</span>' + ic('down', 13), exportar, 'Exportar como…', 'pri')));
    document.body.insertBefore(bar, document.body.firstChild);
    (A.barra || []).forEach(function (s) { if (!mover(s, own)) pendientes.push([s, own]); });
    if (A.row2) {
      var r2 = el('div', { id: 'cge-row2' }); var L = el('div', { class: 'cge-own' }), R = el('div', { class: 'cge-own' });
      r2.appendChild(L); r2.appendChild(el('span', { class: 'cge-sp' })); r2.appendChild(R);
      document.body.insertBefore(r2, bar.nextSibling);
      (A.row2.izq || []).forEach(function (s) { if (!mover(s, L)) pendientes.push([s, L]); });
      (A.row2.der || []).forEach(function (s) { if (!mover(s, R)) pendientes.push([s, R]); });
    }
    if (A.ocultar) document.head.appendChild(el('style', { id: 'cge-ui-hide' }, A.ocultar.split(',').map(function (x) { return x.trim() + ':not([id^=cge-])'; }).join(',') + '{display:none !important}'));
    document.body.appendChild(el('button', { id: 'cge-px', class: 'cge-btn', type: 'button' }, ic('x', 14) + 'Salir (Esc)')).onclick = salirPres;
    if (!A.sinNotas) { var nb = el('button', { id: 'cge-nb', type: 'button', title: 'Notas / cambios sugeridos', 'aria-label': 'Notas' }, ic('note', 22) + '<i></i>'); nb.onclick = A.notasAbrir ? act(A.notasAbrir) : abrirNotas; document.body.appendChild(nb); }
    document.body.appendChild(el('div', { id: 'cge-toast', role: 'status' }));
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && H.classList.contains('cge-pres') && !A.presentar) salirPres(); });
    if (G) { pintaNombre(); setInterval(autoGuardar, 4000); addEventListener('beforeunload', autoGuardar); }
    migrarNotas(); cuenta(); aplicarModo(); setTimeout(aplicarModo, 900); aplicarZoom(); observa(); revisaVentanas();
    if (A.listo) try { A.listo({ toast: toast, ventana: ventana, cerrar: cerrar, menu: menu, ic: ic }); } catch (e) { console.warn(e); }
  }

  /* Apps que conservan su interfaz: solo tema (colores, letra, claro/oscuro), ventanas y menús */
  function soloTema() {
    document.head.appendChild(el('style', { id: 'cge-ui-css' }, CSS + '\n' + piel() + '\n' + (A.css || '')));
    document.body.appendChild(el('div', { id: 'cge-toast', role: 'status' }));
    aplicarModo(); setTimeout(aplicarModo, 900); setTimeout(aplicarModo, 2000); observa(); revisaVentanas();
    if (A.temaLeer) setTimeout(function () { new MutationObserver(function () { var d = !!A.temaLeer(); if ((modo() === 'oscuro') !== d) { ls('cge-ui-modo', d ? 'oscuro' : 'claro'); document.documentElement.setAttribute('data-cge-modo', d ? 'oscuro' : 'claro'); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] }); }, 2500);
    if (A.listo) try { A.listo({ toast: toast }); } catch (e) { }
  }
  window.CGE_UI = { toast: toast, exportar: exportar, notas: abrirNotas, proyectos: function () { G ? abrirProyectos() : act(A.proy)(); } };
  aplicarModo();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(construir, 0); }); else setTimeout(construir, 0);
})();
