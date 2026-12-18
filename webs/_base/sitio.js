/* © 2026 Nicolás Acevedo (@acevvedoo). Diseño y código originales, escritos desde cero. Todos los derechos reservados. */
/* sitio.js — lo que comparten todas las páginas: barra de arriba, menú (hamburguesa), barra de progreso,
   "sigue viendo", contacto y pie. Cada página solo pone <body data-pagina="..."> y su contenido.
   Para añadir o renombrar una página, cámbiala en PAGINAS. */
const WA = t => 'https://wa.me/34642383441?text=' + encodeURIComponent(t);
const PAGINAS = [
  { id: 'webs', url: 'webs.html', n: '01', t: 'Webs a medida', corto: 'Webs', d: 'Lo principal: 3 packs con webs reales de ejemplo.',
    subs: [['por-que', '¿Por qué una web?'], ['packs', 'Comparar los 3 packs'], ['essential', 'Essential · para empezar'], ['pro', 'Pro · recomendado'], ['luxury', 'Luxury · experiencia']],
    // subpáginas: cuelgan de esta página en la barra, el menú y la principal
    hijas: [{ id: 'efectos', url: 'muestrario/index.html', t: 'Efectos para tu web', corto: 'Efectos', d: 'Letras animadas, cristal, partículas, scroll de cine… numerados para elegir.' }] },
  { id: 'diseno', url: 'diseno.html', n: '02', t: 'Diseño para tu marca', corto: 'Diseño', d: 'Logo, flyers, carruseles e historias.',
    subs: [['marca', 'Marca'], ['flyers', 'Flyers'], ['redes', 'Redes']] },
  { id: 'video', url: 'video.html', n: '03', t: 'Vídeo animado', corto: 'Vídeo', d: 'Tu producto o servicio explicado en 3D.', subs: [] },
  { id: 'documentos', url: 'documentos.html', n: '04', t: 'PDFs y formularios', corto: 'PDFs', d: 'Guías, catálogos y reservas por WhatsApp.',
    subs: [['documentos', 'PDFs e imprenta'], ['formularios', 'Formularios']] },
  { id: 'proceso', url: 'proceso.html', n: '05', t: 'Cómo trabajamos', corto: 'Cómo trabajamos', d: 'Pasos, tiempos y packs de diseño.',
    subs: [['proceso', 'Pasos y tiempos'], ['mas-packs', 'Packs de diseño']] },
];
const SVG_WA = '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';

(() => {
  // raíz del sitio (sirve igual desde webs.html que desde muestrario/index.html)
  const R = document.currentScript.src.replace(/_base\/sitio\.js.*$/, '');
  const yo = document.body.dataset.pagina || 'inicio';
  const hija = PAGINAS.flatMap(p => (p.hijas || []).map(h => ({ ...h, madre: p }))).find(h => h.id === yo);
  const pag = hija ? hija.madre : PAGINAS.find(p => p.id === yo);   // página "de la barra" (la madre si es una subpágina)
  const msg = `Hola Nicolás, vengo de tu página${hija ? ` (${hija.t})` : pag ? ` (${pag.t})` : ''} y me gustaría hablar de mi negocio`;
  const enlace = (p, h) => (p.id === yo ? '' : R + p.url) + (h ? '#' + h : '');
  const es = p => p.id === (pag && pag.id);
  const navA = p => `<a href="${R + p.url}"${es(p) ? ' class="on"' + (hija ? '' : ' aria-current="page"') : ''}>${p.corto}</a>`;
  // en la barra, una página con subpáginas abre un desplegable al pasar o al enfocar
  const navItem = p => !p.hijas ? navA(p) : `<span class="desp">${navA(p)}<span class="desp-p">
      <a href="${R + p.url}"${p.id === yo ? ' aria-current="page"' : ''}><b>${p.t}</b><small>${p.d}</small></a>
      ${p.hijas.map(h => `<a class="hija" href="${R + h.url}"${h.id === yo ? ' aria-current="page"' : ''}><b>↳ ${h.t}</b><small>${h.d}</small></a>`).join('')}</span></span>`;

  // ——— barra de arriba + menú ———
  document.body.insertAdjacentHTML('afterbegin', `
  <div class="progreso" id="progreso" aria-hidden="true"></div>
  <div class="barra">
    <a class="ig-tag" href="${R}index.html"><span class="av"><img src="${R}_base/yo.jpg" alt="Nicolás Acevedo"></span><span><b>@acevvedoo</b><small>Webs a medida y diseño</small></span></a>
    <nav id="nav" aria-label="Páginas"><a href="${R}index.html"${yo === 'inicio' ? ' class="on" aria-current="page"' : ''}>Inicio</a>${PAGINAS.map(navItem).join('')}</nav>
    <div class="der">
      <button class="hamb" id="hamb" type="button" aria-expanded="false" aria-controls="menu"><span class="rayas"><i></i></span><span>Menú</span></button>
      <a class="escr fx-btn-fill" data-fx="magnetic" href="https://ig.me/m/acevvedoo" target="_blank" rel="noopener"><img src="${R}_base/ig.png" alt=""><span>Escríbeme</span></a>
    </div>
  </div>
  <div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menú">
    <div class="dentro">
      <div class="arriba"><b>¿Qué quieres <em>ver?</em></b><button class="cerrar" id="cerrar" type="button" aria-label="Cerrar el menú">×</button></div>
      <a class="ir-inicio${yo === 'inicio' ? ' on' : ''}" href="${R}index.html"><span>←</span> Inicio · quiénes somos y qué hacemos</a>
      <div class="caps">${PAGINAS.map(p => `
        <div class="cm${p.id === 'webs' ? ' web' : ''}${es(p) ? ' on' : ''}"><a href="${R + p.url}"><i>${p.n}</i><b>${p.t}</b><small>${p.d}</small></a>${p.id === 'webs' ? '<span class="estrella">Lo principal</span>' : ''}${p.id === yo ? '<span class="aqui">Estás aquí</span>' : ''}
          ${p.subs.length ? `<ul>${p.subs.map(([h, t]) => `<li><a href="${enlace(p, h)}">${t}</a></li>`).join('')}</ul>` : ''}
          ${(p.hijas || []).map(h => `<a class="hija${h.id === yo ? ' on' : ''}" href="${R + h.url}"><span class="flecha">↳</span><span><small>Subpágina</small><b>${h.t}</b><em>${h.d}</em></span>${h.id === yo ? '<span class="aqui2">Estás aquí</span>' : '<span class="ir">→</span>'}</a>`).join('')}</div>`).join('')}
      </div>
      <div class="bts-m">
        <a class="wa" href="${WA(msg)}" target="_blank" rel="noopener">${SVG_WA}Escríbenos por WhatsApp</a>
        <a class="ig" href="https://ig.me/m/acevvedoo" target="_blank" rel="noopener"><img src="${R}_base/ig.png" alt="">Escríbeme por Instagram</a>
      </div>
    </div>
  </div>`);

  // ——— sigue viendo + contacto + pie (antes de este script) ———
  // orden de lectura: cada página y, justo detrás, sus subpáginas
  const ORDEN = PAGINAS.flatMap(p => [p, ...(p.hijas || []).map(h => ({ ...h, n: p.n + '·' }))]);
  const i = ORDEN.findIndex(p => p.id === yo);
  const ant = i < 0 ? null : i === 0 ? { url: 'index.html', n: '00', t: 'Inicio' } : ORDEN[i - 1];
  const sig = i < 0 ? null : ORDEN[i + 1] || { url: 'index.html', n: '00', t: 'Volver al inicio' };
  document.currentScript.insertAdjacentHTML('beforebegin', `
  ${ant ? `<nav class="wrap sigue" aria-label="Seguir viendo">
    <a class="ant" href="${R + ant.url}"><small>← Anterior</small><b><i>${ant.n}</i> ${ant.t}</b></a>
    <a class="sig" href="${R + sig.url}"><small>Siguiente →</small><b><i>${sig.n}</i> ${sig.t}</b></a>
  </nav>` : ''}
  <section class="wrap contacto" id="contacto">
    <div class="caja" data-r>
      <span class="k">¿Hablamos?</span>
      <h2>¿Te imaginas tu negocio <em>así?</em></h2>
      <p class="intro">Cuéntanos qué tienes y qué necesitas, y te decimos cómo quedaría. Si ya tienes web, redes o un PDF que no te convence, mándanoslo y te decimos qué le cambiaríamos.</p>
      <div class="bts">
        <a class="wa fx-btn-fill" href="${WA(msg)}" target="_blank" rel="noopener">${SVG_WA}Escríbenos por WhatsApp</a>
        <a class="ig fx-btn-fill" href="https://ig.me/m/acevvedoo" target="_blank" rel="noopener"><img src="${R}_base/ig.png" alt="">Escríbeme por Instagram</a>
      </div>
      <p class="nota">Respuesta en persona · Presupuesto sin compromiso</p>
    </div>
  </section>
  <footer class="firma-pie">
    <div class="w">
      <div><span class="kk">Hecho a mano, no con plantillas de internet</span><h2><span class="av"><img src="${R}_base/yo.jpg" alt=""></span>@acevvedoo<em>.</em></h2></div>
      <div><p>Soy Nicolás. Diseño y programo cada web, y llevo tu estilo a todo lo demás: marca, redes, flyers, documentos y vídeo. Escríbeme y lo hablamos sin compromiso.</p>
        <div class="bts"><a class="ig" href="https://ig.me/m/acevvedoo" target="_blank" rel="noopener"><img src="${R}_base/ig.png" alt="">Escríbeme por Instagram</a><a class="wa" href="${WA(msg)}" target="_blank" rel="noopener">WhatsApp</a></div></div>
    </div>
    <nav class="mapa" aria-label="Todas las páginas"><a href="${R}index.html">Inicio</a>${ORDEN.map(p => `<a href="${R + p.url}">${p.t}</a>`).join('')}</nav>
    <div class="legal"><span>© 2026 Nicolás Acevedo · @acevvedoo</span><span>Madrid · para negocios de toda España</span></div>
  </footer>`);

  // ——— menú: abrir y cerrar ———
  const menu = document.getElementById('menu'), hamb = document.getElementById('hamb');
  const abrir = si => {
    menu.classList.toggle('abierto', si); hamb.setAttribute('aria-expanded', si);
    document.body.classList.toggle('sin-scroll', si);
    if (si) document.getElementById('cerrar').focus(); else hamb.focus({ preventScroll: true });
  };
  hamb.addEventListener('click', () => abrir(true));
  document.getElementById('cerrar').addEventListener('click', () => abrir(false));
  menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('a')) abrir(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) abrir(false); });

  // ——— barra de progreso ———
  const prog = document.getElementById('progreso');
  let ticking = false;
  const pinta = () => { ticking = false; const max = document.documentElement.scrollHeight - innerHeight; prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`; };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(pinta); } }, { passive: true });
  addEventListener('resize', pinta); pinta();

  // ——— aparecer al bajar ———
  const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }, { threshold: .1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[data-r]').forEach(el => io.observe(el));

  // ——— packs de diseño → WhatsApp con el mensaje escrito ———
  document.querySelectorAll('[data-pack]').forEach(a => {
    a.href = WA(`Hola Nicolás, vengo de tu página y me interesa el pack "${a.dataset.pack}". ¿Me pasas presupuesto?`);
    a.target = '_blank'; a.rel = 'noopener';
  });
})();
