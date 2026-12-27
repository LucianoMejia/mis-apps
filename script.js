/* Mis apps — hub de las apps de Mi Group.
   Para agregar una app nueva, suma un objeto a APPS (arriba sale primero). */
const APPS = [
  {
    id: 'whupie', name: 'Whupie', cat: 'negocios', icon: 'icons/whupie.png',
    url: 'https://whupie.net',
    desc: 'Reservas, fila en vivo y caja para barberías, salones y spas.',
    features: ['Reserva tu cita', 'Haz fila desde el celular', 'Fila en vivo', 'Caja del negocio'],
    badge: 'Para negocios', installable: false
  },
  {
    id: 'mi-pizarra', name: 'Mi Pizarra', cat: 'clases', icon: 'icons/mi-pizarra.svg',
    url: 'https://lucianomejia.github.io/mi-pizarra/', repo: 'https://github.com/LucianoMejia/mi-pizarra',
    desc: 'Pizarra digital para clases, tutorías e ideas.',
    features: ['Lápices y resaltadores', 'Gráficas tipo GeoGebra', 'Regla y compás', 'Exporta a PDF'],
    installable: true
  },
  {
    id: 'mi-horario', name: 'Mi Horario', cat: 'estudio', icon: 'icons/mi-horario.svg',
    url: 'https://lucianomejia.github.io/mi-horario/', repo: 'https://github.com/LucianoMejia/mi-horario',
    desc: 'Arma tu horario ideal antes de matricularte.',
    features: ['Compara secciones', 'Detecta cruces', 'Mueve clases en el lienzo', 'Descarga versiones'],
    installable: true
  },
  {
    id: 'mi-qr', name: 'Mi QR', cat: 'utilidades', icon: 'icons/mi-qr.svg',
    url: 'https://lucianomejia.github.io/mi-qr/', repo: 'https://github.com/LucianoMejia/mi-qr',
    desc: 'Códigos QR permanentes con tus colores y tu logo.',
    features: ['Enlaces, Wi‑Fi y contactos', 'Formas y colores', 'Logo en el centro', 'PNG y SVG'],
    installable: true
  },
  {
    id: 'estatica', name: 'Estática desde Cero', cat: 'estudio', icon: 'icons/estatica.svg',
    url: 'https://lucianomejia.github.io/estatica-desde-cero/', repo: 'https://github.com/LucianoMejia/estatica-desde-cero',
    desc: 'Ruta de aprendizaje de estática, paso a paso.',
    features: ['10 módulos', 'Ejemplos resueltos', 'Preguntas por módulo', 'Guarda tu avance'],
    installable: false
  },
  {
    id: 'mi-matriz', name: 'Mi Matriz', cat: 'estudio', icon: 'icons/mi-matriz.svg',
    url: 'https://lucianomejia.github.io/mi-matriz/', repo: 'https://github.com/LucianoMejia/mi-matriz',
    desc: 'Calculadora de matrices en un lienzo, paso a paso.',
    features: ['Fracciones exactas', 'Determinante e inversa', 'Gauss-Jordan y sistemas', 'Gráficas 2D y 3D'],
    installable: true
  },
  {
    id: 'mi-cultivo', name: 'Mi Cultivo', cat: 'agro', icon: 'icons/mi-cultivo.svg',
    url: 'https://lucianomejia.github.io/mi-cultivo/', repo: 'https://github.com/LucianoMejia/mi-cultivo',
    desc: 'Mira el vigor de tu lote con imágenes de satélite. Prototipo.',
    features: ['NDVI y zonas atípicas', 'Clima y riego', 'Fotos de dron', 'Estimación de cosecha'],
    installable: true
  },
  {
    id: 'mis-cuentas', name: 'Mis cuentas', cat: 'utilidades', icon: 'icons/mis-cuentas.svg',
    url: 'https://lucianomejia.github.io/mis-cuentas/', repo: 'https://github.com/LucianoMejia/mis-cuentas',
    desc: 'Tus ingresos y gastos, claros y seguros.',
    features: ['Anota por voz', 'Presupuesto del mes', 'Créditos y cuotas', 'Exporta a CSV'],
    badge: 'Acceso con cuenta', installable: true
  },
  {
    id: 'mis-pendientes', name: 'Mis pendientes', cat: 'utilidades', icon: 'icons/mis-pendientes.svg',
    url: 'https://lucianomejia.github.io/mis-pendientes/', repo: 'https://github.com/LucianoMejia/mis-pendientes',
    desc: 'Tareas y recordatorios que insisten hasta que los hagas.',
    features: ['Anota como hablas', 'Avisos a la hora', 'Tareas que se repiten', 'Listas con colores'],
    badge: 'Acceso con cuenta', installable: true
  }
];

const $ = (id) => document.getElementById(id);
const ICON = {
  open: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/>',
  share: '<path d="M12 15V4M8 8l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a1 1 0 0 0-1-1h-1"/>',
  code: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 4-4 16"/>',
  install: '<rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M12 8v6M9.5 11.5 12 14l2.5-2.5"/>'
};
function svgIcon(name) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
  s.innerHTML = ICON[name]; // plantilla fija, sin texto del usuario
  return s;
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

/* ---------- Avisos ---------- */
function toast(msg) {
  const host = $('toaster'), t = el('li', 'toast', msg);
  host.appendChild(t);
  setTimeout(() => { t.classList.add('leaving'); setTimeout(() => t.remove(), 300); }, 2600);
}

/* ---------- Compartir ---------- */
async function share(title, text, url) {
  if (navigator.share) {
    try { await navigator.share({ title, text, url }); }
    catch (e) { if (e && e.name !== 'AbortError') toast('No se pudo compartir'); }
    return;
  }
  try { await navigator.clipboard.writeText(url); toast('Enlace copiado'); }
  catch (e) { toast('Comparte este enlace: ' + url.replace('https://', '')); }
}

/* ---------- Tarjetas ---------- */
function card(app, i) {
  const c = el('article', 'card');
  c.dataset.cat = app.cat;
  c.style.setProperty('--i', i);

  const head = el('div', 'card-head');
  const img = el('img', 'app-icon'); img.src = app.icon; img.alt = ''; img.width = 64; img.height = 64;
  const titles = el('div', 'titles');
  titles.append(el('h2', null, app.name), el('p', 'desc', app.desc));
  head.append(img, titles);

  const ul = el('ul', 'features');
  app.features.forEach(f => ul.appendChild(el('li', null, f)));

  const badges = el('div', 'badges');
  badges.appendChild(el('span', 'badge', app.badge || 'Gratis'));
  if (app.installable) { const b = el('span', 'badge'); b.append(svgIcon('install'), document.createTextNode('Se instala como app')); badges.appendChild(b); }

  const actions = el('div', 'actions');
  const open = el('a', 'btn primary'); open.href = app.url; open.target = '_blank'; open.rel = 'noopener';
  open.append(svgIcon('open'), document.createTextNode('Abrir'));
  const sh = el('button', 'btn ghost'); sh.type = 'button'; sh.setAttribute('aria-label', 'Compartir ' + app.name);
  sh.append(svgIcon('share'), document.createTextNode('Compartir'));
  sh.addEventListener('click', () => share(app.name, app.desc, app.url));
  actions.append(open, sh);
  if (app.repo) {
    const code = el('a', 'btn icon-only'); code.href = app.repo; code.target = '_blank'; code.rel = 'noopener';
    code.setAttribute('aria-label', 'Código de ' + app.name + ' en GitHub'); code.appendChild(svgIcon('code'));
    actions.appendChild(code);
  }

  c.append(head, badges, ul, actions);
  return c;
}
function render() {
  const grid = $('apps');
  APPS.forEach((a, i) => grid.appendChild(card(a, i)));
}

/* ---------- Filtros ---------- */
function initFilters() {
  const chips = [...document.querySelectorAll('.chip')];
  chips.forEach(ch => ch.addEventListener('click', () => {
    chips.forEach(c => { const on = c === ch; c.classList.toggle('on', on); c.setAttribute('aria-selected', String(on)); });
    const cat = ch.dataset.cat;
    document.querySelectorAll('.card').forEach(card => { card.hidden = !(cat === 'todas' || card.dataset.cat === cat); });
  }));
}

/* ---------- Tema ---------- */
function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('mis-apps-tema'); } catch (e) {}
  const dark = saved ? saved === 'oscuro' : matchMedia('(prefers-color-scheme: dark)').matches;
  apply(dark);
  $('themeBtn').addEventListener('click', () => {
    const d = !document.body.classList.contains('dark'); apply(d);
    try { localStorage.setItem('mis-apps-tema', d ? 'oscuro' : 'claro'); } catch (e) {}
  });
  function apply(d) {
    document.body.classList.toggle('dark', d);
    $('themeBtn').setAttribute('aria-label', d ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  render();
  initFilters();
  initTheme();
  $('shareHub').addEventListener('click', () => share('Mis apps', 'Las apps web de José Luciano Mejía', 'https://lucianomejia.github.io/mis-apps/'));
});
