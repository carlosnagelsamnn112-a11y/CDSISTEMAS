/* Botón "¿Quieres uno así?" que aparece en cada demo y abre WhatsApp con el nombre del ejemplo. */
(function () {
  'use strict';
  if (window.self !== window.top) return; // dentro de la vista previa del catálogo no se muestra
  if (document.getElementById('cd-cta-demo')) return;
  var CLAVE = 'cd_cta_oculto';
  try { if (sessionStorage.getItem(CLAVE)) return; } catch (e) { /* sin almacenamiento */ }

  var nombre = (document.title || 'un ejemplo').split('·')[0].split('|')[0].trim();
  var texto = 'Hola, vi el ejemplo "' + nombre + '" en la página de CD Sistemas y quiero algo así para mi negocio.';
  var url = 'https://wa.me/573104848585?text=' + encodeURIComponent(texto);

  function montar() {
    var host = document.createElement('div');
    host.id = 'cd-cta-demo';
    host.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:90;';
    var raiz = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    raiz.innerHTML =
      '<style>' +
      ':host{all:initial}' +
      '.c{display:flex;align-items:center;gap:2px;font:600 13px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:#111214;color:#fff;border-radius:999px;box-shadow:0 10px 28px rgba(0,0,0,.28);padding:4px 4px 4px 14px;opacity:0;transform:translateY(10px);transition:opacity .35s ease,transform .35s ease}' +
      '.c.v{opacity:1;transform:none}' +
      '.t{white-space:nowrap;padding-right:8px}' +
      '.t small{display:block;font-weight:400;font-size:10.5px;color:#a1a1aa;letter-spacing:.02em}' +
      'a{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 13px;border-radius:999px;background:#25D366;color:#0b2414;text-decoration:none;font-weight:700;white-space:nowrap}' +
      'a:hover{background:#2ee072}' +
      'a svg{width:16px;height:16px}' +
      'button{border:0;background:none;color:#a1a1aa;font-size:18px;line-height:1;width:28px;height:28px;border-radius:50%;cursor:pointer}' +
      'button:hover{color:#fff;background:rgba(255,255,255,.1)}' +
      ':focus-visible{outline:2px solid #25D366;outline-offset:2px}' +
      '@media (max-width:560px){.t small{display:none}.t{font-size:12px}}' +
      '@media (max-width:340px){.t{display:none}.c{padding-left:4px}}' +
      '@media print{.c{display:none}}' +
      '@media (prefers-reduced-motion:reduce){.c{transition:none}}' +
      '</style>' +
      '<div class="c" role="complementary" aria-label="Contactar a CD Sistemas">' +
      '<span class="t">¿Quieres uno así?<small>Ejemplo hecho por CD Sistemas</small></span>' +
      '<a href="' + url + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>Escríbenos</a>' +
      '<button type="button" aria-label="Ocultar">×</button></div>';
    document.body.appendChild(host);
    var caja = raiz.querySelector('.c');
    var visible = false;
    setTimeout(function () { visible = true; colocar(); }, 2500);
    raiz.querySelector('button').addEventListener('click', function () {
      host.remove(); clearInterval(reloj);
      try { sessionStorage.setItem(CLAVE, '1'); } catch (e) { /* sin almacenamiento */ }
    });

    /* Evita tapar barras fijas de la demo, menús laterales y ventanas emergentes. */
    function colocar() {
      if (!host.isConnected) return;
      var vw = window.innerWidth, vh = window.innerHeight, ancho = Math.min(300, caja.offsetWidth + 20);
      var izqLateral = false, derLateral = false, modal = false, izq = [], der = [];
      var todos = document.body.getElementsByTagName('*');
      for (var i = 0; i < todos.length; i++) {
        var el = todos[i]; if (el === host) continue;
        var cs = window.getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
        if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0 || cs.pointerEvents === 'none') continue;
        var r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) continue;
        if (r.width > vw * 0.9 && r.height > vh * 0.9) { modal = true; continue; }
        if (r.bottom < vh - 70 || r.top > vh - 16) continue;
        var alto = r.height > vh * 0.5;
        if (r.left < ancho + 16) { if (alto) izqLateral = true; else izq.push(r.top); }
        if (r.right > vw - ancho - 16) { if (alto) derLateral = true; else der.push(r.top); }
      }
      var lado = izqLateral && !derLateral ? 'right' : 'left';
      var barras = lado === 'left' ? izq : der, abajo = 16;
      for (var j = 0; j < barras.length; j++) abajo = Math.max(abajo, vh - barras[j] + 10);
      if (abajo > vh * 0.45) abajo = 16;
      host.style.left = lado === 'left' ? '16px' : 'auto';
      host.style.right = lado === 'right' ? '16px' : 'auto';
      host.style.bottom = abajo + 'px';
      caja.classList.toggle('v', visible && !modal);
      host.style.pointerEvents = visible && !modal ? 'auto' : 'none';
    }
    var reloj = setInterval(colocar, 1200);
    window.addEventListener('resize', colocar);
    document.addEventListener('click', function () { setTimeout(colocar, 60); }, true);
  }
  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
})();
