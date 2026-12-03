// Lógica de [Br]andisfera portada de la fase 3. Funciones puras sobre el estado E.

/* ===== Datos ===== */
export const ELEMENTOS = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr".split(" ");
export const SATELITES = {
  Universal: ["para todos", "sin barreras", "en cualquier idioma"], Humor: ["cercano", "ingenioso", "sin solemnidad"],
  Gratuito: ["sin muros de pago", "sin anuncios", "sin letra pequeña"], Libertad: ["sin cuenta", "tus datos son tuyos", "exporta cuando quieras"],
  Confianza: ["probado antes de prometer", "transparente", "accesible"],
  Precisión: ["rigor", "detalle", "medida"], Oficio: ["artesano", "hecho a mano", "experiencia"], Claridad: ["simple", "directo", "legible"],
  Cuidado: ["empatía", "paciencia", "atención"], Agilidad: ["rápido", "ligero", "sin esperas"], Creatividad: ["ideas", "juego", "sorpresa"],
  Calma: ["sin ruido", "pausa", "foco"], Comunidad: ["compartir", "gremio", "ayuda mutua"]
};
export const VALORES_EXTRA = ["Precisión", "Oficio", "Claridad", "Cuidado", "Agilidad", "Creatividad", "Calma", "Comunidad"];
export const TIPOS = [
  { t: "Outfit", x: "Work Sans", p: "geométrica y amable" }, { t: "Fraunces", x: "Inter", p: "artesana con carácter" },
  { t: "Sora", x: "Source Sans 3", p: "técnica y clara" }, { t: "Bricolage Grotesque", x: "Atkinson Hyperlegible", p: "expresiva y muy legible" },
  { t: "DM Serif Display", x: "DM Sans", p: "elegante y profesional" }, { t: "Space Grotesk", x: "IBM Plex Sans", p: "precisa y moderna" },
  { t: "Nunito", x: "Nunito Sans", p: "redonda y cercana" }
];
export const FAMILIAS = [
  { id: "material", n: "Material Symbols (Google)", modos: ["lineal", "relleno", "dos colores"], url: "https://fonts.google.com/icons" },
  { id: "fontawesome", n: "Font Awesome", modos: ["lineal", "relleno"], url: "https://fontawesome.com/icons" },
  { id: "lucide", n: "Lucide", modos: ["lineal"], url: "https://lucide.dev" },
  { id: "phosphor", n: "Phosphor", modos: ["lineal", "relleno", "dos colores"], url: "https://phosphoricons.com" },
  { id: "tabler", n: "Tabler", modos: ["lineal", "relleno"], url: "https://tabler.io/icons" },
  { id: "remix", n: "Remix Icon", modos: ["lineal", "relleno"], url: "https://remixicon.com" },
  { id: "heroicons", n: "Heroicons", modos: ["lineal", "relleno"], url: "https://heroicons.com" },
  { id: "bootstrap", n: "Bootstrap Icons", modos: ["lineal", "relleno"], url: "https://icons.getbootstrap.com" }
];
export const SIMBOLOS = ["círculo", "sol", "hexágono", "monograma"];
export const PALABRAS_VACIAS = new Set("una uno unos unas el la los las de del para que con por en y o a al su sus sin mi tu app aplicación aplicacion herramienta web mis tus como hacer puedan pueda".split(" "));

/* ===== Utilidades de color ===== */
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export function hslHex(h, s, l) {
  s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return "#" + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}
export function hexRgb(h) { h = h.replace("#", ""); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); }
export function hexHsl(hex) {
  let [r, g, b] = hexRgb(hex).map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2;
  if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s * 100, l * 100];
}
export function lum(hex) { return hexRgb(hex).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0); }
export function contraste(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
export const FONDO_CLARO = "#FFFFFF", FONDO_OSCURO = "#121212";
/* Ajusta la luminosidad hasta llegar a 4,5:1 sobre el fondo dado */
export function variante(hex, fondo, objetivo = 4.5) {
  let [h, s, l] = hexHsl(hex); const oscurecer = lum(fondo) > .5; let out = hex, n = 0;
  while (contraste(out, fondo) < objetivo && n < 100) { l = clamp(l + (oscurecer ? -1 : 1), 0, 100); out = hslHex(h, s, l); n++; }
  return out;
}
/** Mezcla un color con otro (blanco o negro) en un porcentaje: 0 = igual, 100 = el otro color. */
export function mezcla(hex, con, pct) {
  const a = hex.match(/\w\w/g).map(x => parseInt(x, 16)), b = con.match(/\w\w/g).map(x => parseInt(x, 16)), t = pct / 100;
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("").toUpperCase();
}
/** Tonos más claro y más oscuro de un color de la marca, con el porcentaje que elige el usuario (30 % por defecto). */
export function tonosDe(k) {
  const t = E.tonos[k] || { claro: 30, oscuro: 30 }, c = E.colores[k];
  return { pctClaro: t.claro, pctOscuro: t.oscuro, claro: mezcla(c, "#FFFFFF", t.claro), oscuro: mezcla(c, "#000000", t.oscuro) };
}
export function texto(hexFondo) { return contraste(hexFondo, "#FFFFFF") >= contraste(hexFondo, "#111111") ? "#FFFFFF" : "#111111"; }


export const NOMBRES_COLOR = { primario: "Primario", secundario: "Secundario", terciario: "Terciario", exito: "Éxito", error: "Error", aviso: "Aviso", info: "Información" };
export function esc(s) { return String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])); }

export const estadoInicial = () => ({
  paso: 1, usarIA: true, iaElegida: false, chatListo: false, elemento: false, gato: false, idea: "", refs: [], nombres: [], nombre: "", valores: [],
  colores: {}, bloqColores: {}, tonos: {}, tipo: 0, tipoPropio: { t: "Nunito", x: "Atkinson Hyperlegible" }, iconosCampos: { f1: "dentro-izquierda", f2: "dentro-izquierda", f3: "dentro-izquierda" }, familia: "material", modo: "lineal", simbolo: "círculo", logoIA: null, locks: {}, semilla: Math.floor(Math.random() * 1e6)
});
let E = estadoInicial();
/** Conecta la lógica con el estado reactivo de Vue. */
export function usarEstado(estado) { E = estado; }
/** Pareja tipográfica activa: una de las propuestas o la que el usuario elige en «Personalizar». */
export function tipoActual() { return E.tipo === "propio" ? { ...E.tipoPropio, p: "elegida por ti" } : TIPOS[E.tipo]; }
/** Catálogo para «Personalizar»: Google Fonts gratuitas. */
export const CATALOGO_FUENTES = [...new Set([...TIPOS.flatMap(t => [t.t, t.x]), "Poppins", "Montserrat", "Manrope", "Plus Jakarta Sans", "Raleway", "Playfair Display", "Lora", "Merriweather", "Roboto", "Open Sans", "Lato", "Rubik", "Quicksand", "Josefin Sans"])].sort((a, b) => a.localeCompare(b, "es"));
/** URL de Google Fonts con todo el catálogo, para que las vistas previas usen la letra real. */
export const URL_FUENTES = "https://fonts.googleapis.com/css2?" + CATALOGO_FUENTES.map(f => "family=" + f.replace(/ /g, "+") + ":wght@400;700").join("&") + "&display=swap";
const rnd = () => { E.semilla = (E.semilla * 9301 + 49297) % 233280; return E.semilla / 233280; };
const pick = arr => arr[Math.floor(rnd() * arr.length)];

export function palabrasClave(idea) {
  return idea.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ ]/g, " ").split(/\s+/).filter(w => w.length > 3 && !PALABRAS_VACIAS.has(w));
}
export function marcarElemento(nombre) {
  // Busca un símbolo real dentro del nombre: primero dos letras, luego una. Devuelve {texto, ini, fin} o null.
  const low = nombre.toLowerCase();
  // Orden de preferencia: dos letras al inicio, una al inicio, dos letras en cualquier sitio, una en cualquier sitio.
  const orden = [[2, true], [1, true], [2, false], [1, false]];
  for (const [largo, soloInicio] of orden) for (let i = 0; i + largo <= low.length && (!soloInicio || i === 0); i++) {
    const trozo = low.substr(i, largo); const sim = ELEMENTOS.find(e => e.toLowerCase() === trozo);
    if (sim) return { sim, ini: i, fin: i + largo };
  }
  return null;
}
export function formatoNombre(nombre, conElemento) {
  const cap = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
  if (!conElemento) return { plano: cap, html: esc(cap) };
  const m = marcarElemento(cap); if (!m) return { plano: cap, html: esc(cap) };
  const antes = cap.slice(0, m.ini), despues = cap.slice(m.fin);
  return { plano: antes + "[" + m.sim + "]" + despues, html: esc(antes) + '<span class="elem">[' + m.sim + "]</span>" + esc(despues), sim: m.sim };
}
export function genNombres() {
  const claves = palabrasClave(E.idea); const base = claves.length ? claves : ["marca"];
  const suf = ["ito", "ia", "ora", "ario", "ex", "on", "ika", "ando", "ea"];
  const set = new Set();
  let intentos = 0;
  while (set.size < 5 && intentos < 200) {
    intentos++;
    const w = pick(base); const corte = Math.max(3, Math.min(w.length - 1, 4 + Math.floor(rnd() * 3)));
    let n = w.slice(0, corte).replace(/[aeiou]+$/, "") + pick(suf);
    n = n.replace(/(.)\1\1/g, "$1$1");
    if (n.length >= 4 && n.length <= 11 && (!E.elemento || marcarElemento(n))) set.add(n);
  }
  return [...set].map(n => ({ base: n, motivo: "Sale de «" + base.find(b => n.toLowerCase().includes(b.slice(0, 3))) + "»" }));
}
export function genValores() {
  const madre = null; // sin herencia: las marcas del usuario parten de cero
  const pool = madre ? [...madre.slice(0, 3), ...VALORES_EXTRA] : [...VALORES_EXTRA, "Confianza", "Libertad"];
  const out = madre ? madre.slice(0, 3) : [];
  while (out.length < 5) { const v = pick(pool); if (!out.includes(v)) out.push(v); }
  return out.map(n => ({ nombre: n, satelites: [...SATELITES[n]], bloq: { nombre: false, sat: [false, false, false] } }));
}
export function genColores() {
  const tonoMadre = null;
  const h = tonoMadre !== null ? (tonoMadre + (rnd() * 60 - 30) + 360) % 360 : rnd() * 360;
  const s = 55 + rnd() * 25, l = 42 + rnd() * 12;
  return {
    primario: hslHex(h, s, l), secundario: hslHex((h + 150 + rnd() * 30) % 360, s - 10, l + 4), terciario: hslHex((h + 210 + rnd() * 30) % 360, s - 15, l + 8),
    exito: hslHex(140, 55, 38), error: hslHex(4, 70, 48), aviso: hslHex(38, 90, 50), info: hslHex(210, 70, 48)
  };
}
export function generar(pasos) {
  for (const p of pasos) {
    if (E.locks[p]) continue;
    if (p === 3) { E.nombres = genNombres(); if (!E.nombres.some(n => n.base === E.nombre)) E.nombre = ""; }
    if (p === 4) {
      // Candados por campo: lo bloqueado se queda; lo demás se renueva sin repetir valores bloqueados.
      const viejos = E.valores, nuevos = genValores();
      if (!viejos.length) { E.valores = nuevos; continue; }
      const fijos = viejos.filter(v => v.bloq?.nombre).map(v => v.nombre);
      const libres = nuevos.filter(n => !fijos.includes(n.nombre));
      E.valores = viejos.map(v => {
        const b = v.bloq || { nombre: false, sat: [false, false, false] };
        const n = b.nombre ? { nombre: v.nombre, satelites: SATELITES[v.nombre] ? [...SATELITES[v.nombre]] : v.satelites } : libres.shift() || nuevos[0];
        return { nombre: n.nombre, satelites: v.satelites.map((s, j) => b.sat?.[j] ? s : n.satelites[j]), bloq: { nombre: !!b.nombre, sat: [...(b.sat || [false, false, false])] } };
      });
    }
    if (p === 5) { const n = genColores(); for (const k of Object.keys(n)) if (!E.bloqColores[k] || !E.colores[k]) E.colores[k] = n[k]; }
    if (p === 6) E.tipo = Math.floor(rnd() * TIPOS.length);
    if (p === 7) { const f = pick(FAMILIAS); E.familia = f.id; E.modo = pick(f.modos); }
    if (p === 8) { E.simbolo = pick(SIMBOLOS); E.logoIA = null; }
  }
}


/** Peticion para el servicio de logotipos (Gemini): solo conceptos de la marca del usuario, sin herencias. */
export function peticionLogo(cambio = "") {
  return { nombre: nombreFinal().plano, idea: E.idea, valores: E.valores.map(v => v.nombre), colores: E.colores, tipografia: tipoActual().t, cambio,
    variantes: ["horizontal", "vertical", "icono"], formato: "imagen con fondo transparente" };
}
export function nombreFinal() { return formatoNombre(E.nombre || "Marca", E.elemento); }
export function simboloSVG(c, fondo) {
  const p = c.primario, conGato = E.gato;
  const sim = nombreFinal().sim || (E.nombre || "M").slice(0, 2);
  // Gato escondido: dos orejas triangulares integradas en el borde superior del símbolo.
  const orejas = conGato ? `<path d="M30 14 L36 2 L42 14 Z M58 14 L64 2 L70 14 Z" fill="${p}"/>` : "";
  let forma;
  if (E.simbolo === "sol") forma = `<circle cx="50" cy="54" r="34" fill="${p}"/>` + Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180; return `<line x1="${50 + 40 * Math.cos(a)}" y1="${54 + 40 * Math.sin(a)}" x2="${50 + 46 * Math.cos(a)}" y2="${54 + 46 * Math.sin(a)}" stroke="${p}" stroke-width="4" stroke-linecap="round"/>`; }).join("");
  else if (E.simbolo === "hexágono") forma = `<polygon points="50,14 86,34 86,74 50,94 14,74 14,34" fill="${p}"/>`;
  else if (E.simbolo === "monograma") forma = `<rect x="12" y="14" width="76" height="80" rx="18" fill="${p}"/>`;
  else forma = `<circle cx="50" cy="54" r="40" fill="${p}"/>`;
  return `${orejas}${forma}<text x="50" y="66" text-anchor="middle" font-family="${tipoActual().t}, sans-serif" font-size="32" font-weight="700" fill="${texto(p)}">${esc(sim)}</text>`;
}
export function logoSVG(variante, modo) {
  const c = E.colores, fondo = modo === "oscuro" ? FONDO_OSCURO : FONDO_CLARO, col = modo === "oscuro" ? "#F5F5F5" : "#111111";
  const n = nombreFinal(); const acento = modo === "oscuro" ? variante_(c.primario, FONDO_OSCURO) : variante_(c.primario, FONDO_CLARO);
  const textoNombre = n.sim ? n.plano.split("[" + n.sim + "]").map(esc).join(`</tspan><tspan fill="${acento}">[${n.sim}]</tspan><tspan>`) : esc(n.plano);
  const fuente = `font-family="${tipoActual().t}, sans-serif" font-weight="700"`;
  const anchoTxt = Math.max(120, n.plano.length * 22);
  if (variante === "icono") return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="96" height="96" role="img" aria-label="Icono de ${esc(n.plano)}"><rect width="100" height="100" fill="${fondo}"/>${simboloSVG(c, fondo)}</svg>`;
  if (variante === "vertical") return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.max(100, anchoTxt)} 150" height="150" role="img" aria-label="Logotipo vertical de ${esc(n.plano)}"><rect width="100%" height="100%" fill="${fondo}"/><g transform="translate(${(Math.max(100, anchoTxt) - 100) / 2},0)">${simboloSVG(c, fondo)}</g><text x="50%" y="135" text-anchor="middle" ${fuente} font-size="30" fill="${col}"><tspan>${textoNombre}</tspan></text></svg>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${110 + anchoTxt} 100" height="80" role="img" aria-label="Logotipo horizontal de ${esc(n.plano)}"><rect width="100%" height="100%" fill="${fondo}"/>${simboloSVG(c, fondo)}<text x="108" y="64" ${fuente} font-size="34" fill="${col}"><tspan>${textoNombre}</tspan></text></svg>`;
}
const variante_ = variante;


export function tokens() {
  const col = {}; for (const k of Object.keys(NOMBRES_COLOR)) col[k] = { $type: "color", $value: E.colores[k], claro: { $type: "color", $value: variante(E.colores[k], FONDO_CLARO) }, oscuro: { $type: "color", $value: variante(E.colores[k], FONDO_OSCURO) }, "tono-claro": { $type: "color", $value: tonosDe(k).claro }, "tono-oscuro": { $type: "color", $value: tonosDe(k).oscuro } };
  return { marca: { nombre: { $type: "string", $value: nombreFinal().plano } }, color: col,
    fuente: { titulos: { $type: "fontFamily", $value: tipoActual().t }, texto: { $type: "fontFamily", $value: tipoActual().x } },
    iconos: { familia: { $type: "string", $value: FAMILIAS.find(f => f.id === E.familia).n }, modo: { $type: "string", $value: E.modo } },
    valores: E.valores.map(v => ({ nombre: v.nombre, satelites: v.satelites })),
    formularios: { iconos: Object.fromEntries(Object.entries(E.iconosCampos).map(([k, v]) => [{ f1: "nombre", f2: "correo", f3: "tipo" }[k], { $type: "string", $value: v }])) } };
}
export function css() {
  const l = Object.keys(NOMBRES_COLOR).map(k => `  --color-${k}: ${variante(E.colores[k], FONDO_CLARO)};\n  --color-${k}-tono-claro: ${tonosDe(k).claro};\n  --color-${k}-tono-oscuro: ${tonosDe(k).oscuro};`).join("\n");
  const o = Object.keys(NOMBRES_COLOR).map(k => `  --color-${k}: ${variante(E.colores[k], FONDO_OSCURO)};`).join("\n");
  return `/* ${nombreFinal().plano} · generado con [Br]andisfera */\n:root {\n${l}\n  --fuente-titulos: "${tipoActual().t}", sans-serif;\n  --fuente-texto: "${tipoActual().x}", sans-serif;\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n${o.replace(/^/gm, "  ")}\n  }\n}\n`;
}
export function vuetify() {
  const map = { primario: "primary", secundario: "secondary", terciario: "accent", exito: "success", error: "error", aviso: "warning", info: "info" };
  const tema = fondo => Object.keys(map).map(k => `        ${map[k]}: '${variante(E.colores[k], fondo)}',\n        '${map[k]}-lighten-1': '${tonosDe(k).claro}',\n        '${map[k]}-darken-1': '${tonosDe(k).oscuro}',`).join("\n");
  return `// ${nombreFinal().plano} · tema de Vuetify 3 generado con [Br]andisfera\nimport { createVuetify } from 'vuetify'\n\nexport default createVuetify({\n  theme: {\n    defaultTheme: 'claro',\n    themes: {\n      claro: { dark: false, colors: {\n        background: '#FFFFFF', surface: '#FFFFFF',\n${tema(FONDO_CLARO)}\n      } },\n      oscuro: { dark: true, colors: {\n        background: '${FONDO_OSCURO}', surface: '#1E1E1E',\n${tema(FONDO_OSCURO)}\n      } },\n    },\n  },\n  defaults: { global: { ripple: true }, VBtn: { rounded: 'lg' } },\n})\n\n// Fuentes: ${tipoActual().t} (títulos) y ${tipoActual().x} (texto), de Google Fonts.\n// Iconos: ${FAMILIAS.find(f => f.id === E.familia).n} (${E.modo}).\n`;
}
export function slug() { return nombreFinal().plano.toLowerCase().replace(/[\[\]]/g, "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-"); }

/** Qué puede cambiar la IA en cada sección (formato que se le pide en el chat). */
export const FORMATO_CAMBIOS = {
  3: '{"propuestas": ["Nombre1", "Nombre2", "Nombre3", "Nombre4", "Nombre5"]}',
  4: '{"valores": [{"nombre": "Valor", "satelites": ["a", "b", "c"]}, … 5 valores]}',
  5: '{"colores": {"primario": "#RRGGBB", "secundario": "#RRGGBB", "terciario": "#RRGGBB", "exito": "#RRGGBB", "error": "#RRGGBB", "aviso": "#RRGGBB", "info": "#RRGGBB"}} (solo los que cambien)',
  6: `{"tipografia": numero de 0 a ${TIPOS.length - 1}} entre: ${TIPOS.map((t, i) => `${i}=${t.t}+${t.x}`).join(', ')}`,
  7: `{"familia": una de ${FAMILIAS.map(f => f.id).join('|')}, "modo": "lineal"|"relleno"|"dos colores"}`,
};
const HEX = /^#[0-9a-f]{6}$/i;
/** Aplica los cambios que propone la IA en una sección, sin tocar nada bloqueado. Devuelve cuántos campos cambió. */
export function aplicarCambios(p, c) {
  if (!c || typeof c !== 'object' || E.locks[p]) return 0;
  let n = 0;
  if (p === 3 && Array.isArray(c.propuestas)) {
    const limpios = c.propuestas.map(x => String(x).replace(/[\[\]<>]/g, '').trim()).filter(x => x.length >= 2 && x.length <= 20).slice(0, 5);
    if (limpios.length) { E.nombres = limpios.map(base => ({ base, motivo: 'Propuesto por la IA' })); if (!limpios.includes(E.nombre)) E.nombre = ''; n = limpios.length; }
  }
  if (p === 4 && Array.isArray(c.valores)) {
    let i = 0;
    for (const v of E.valores) {
      const nv = c.valores[i++]; if (!nv) break;
      if (!v.bloq?.nombre && nv.nombre) { v.nombre = String(nv.nombre).slice(0, 30); n++; }
      (nv.satelites || []).slice(0, 3).forEach((s, j) => { if (!v.bloq?.sat?.[j] && s) { v.satelites[j] = String(s).slice(0, 30); n++; } });
    }
  }
  if (p === 5 && c.colores) for (const [k, v] of Object.entries(c.colores)) if (k in NOMBRES_COLOR && HEX.test(v) && !E.bloqColores[k]) { E.colores[k] = v.toUpperCase(); n++; }
  if (p === 6 && Number.isInteger(c.tipografia) && TIPOS[c.tipografia]) { E.tipo = c.tipografia; n++; }
  if (p === 7) {
    const f = FAMILIAS.find(x => x.id === c.familia);
    if (f) { E.familia = f.id; E.modo = f.modos.includes(c.modo) ? c.modo : f.modos[0]; n++; }
    else if (FAMILIAS.find(x => x.id === E.familia).modos.includes(c.modo)) { E.modo = c.modo; n++; }
  }
  return n;
}
