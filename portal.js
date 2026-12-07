const main = document.querySelector("main");
const fallbackProducts = [...main.querySelectorAll("[data-category]")].map((element, index) => {
  const [division, description] = element.querySelectorAll(":scope > p");
  return {
    id: "COL-" + String(index + 1).padStart(3, "0"),
    division: division.textContent,
    name: element.querySelector("h3").textContent,
    desc: description.textContent,
    terms: element.querySelector("details p").textContent
  };
});
const products = canon.d.flatMap(division => division.items.map(item => ({
  ...item, division, ...canon.stars.find(star => star.id === item.id),
  referenceName: item.name
})));
for (const {division, ...item} of fallbackProducts) {
  const target = canon.d.find(candidate => candidate.key === division);
  products.push({...item, division: target, referenceName: item.name});
}
const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const readLocal = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem("omnitech." + key)) ?? fallback; }
  catch { return fallback; }
};
const saveLocal = (key, value) => {
  try { localStorage.setItem("omnitech." + key, JSON.stringify(value)); }
  catch { /* The current session remains usable when storage is disabled. */ }
};
const storedFavorites = readLocal("favorites", []);
let favorites = Array.isArray(storedFavorites) ? storedFavorites : [];
let stage = readLocal("stage", 0);
let ending = readLocal("ending", "");
const heading = (title, text = "") => '<header class="page-head"><p class="label">OMNITECH · HELIOS-1</p><h1 tabindex="-1">' + title + '</h1><p>' + text + '</p></header>';
const card = (title, text, label = "", extra = "") => '<article class="card"><p class="label">' + label + '</p><h3>' + title + '</h3><p>' + text + '</p>' + extra + '</article>';
const productCard = p => card('<a href="#producto/' + p.id + '">' + p.name + '</a>',
  p.desc || dossiers[p.id].mechanism, p.division.key + " · " + p.id,
  '<p class="product-rate">' + formatRate(rates[p.id]) + '</p>');
const grid = contents => '<div class="grid">' + contents + '</div>';
const page = (title, text, body) => '<section class="wrap page">' + heading(title, text) + body + '</section>';
const illustrations = {
  helios: "Helios-1 sobre el lado nocturno de la Tierra",
  chrono: "Cámara de estasis iluminada por un núcleo ámbar",
  genesis: "Mundo simulado en una cámara de observación",
  dream: "Umbral onírico en un corredor inundado",
  brain: "Equipo de cartografía cognitiva en un laboratorio",
  intelligence: "Constelación de nodos de inteligencia artificial sobre una plataforma de cómputo",
  bio: "Invernadero de biofabricación con cámaras iluminadas",
  fusion: "Instalación de fusión en una nave industrial",
  robot: "Unidad sintética en una celda de ensamblaje",
  material: "Red de materia programable en un banco de fabricación",
  archive: "Depósito de soportes de memoria en el Archivo Mnemosyne",
  city: "Ciudad lluviosa con carriles aéreos",
  ocean: "Complejo de restauración en un litoral nocturno",
  monolith: "Sala de experimentos filosóficos con un monolito",
  orbital: "Construcción de una estación en órbita",
  ops: "Sala de operaciones con pantallas de seguimiento",
  vault: "Cámara sellada con una puerta de obsidiana"
};
const picture = (key, className = "section-exhibit") =>
  '<div class="' + className + '" data-art="' + key + '" role="img" aria-label="' + illustrations[key] + '"></div>';
const portrait = profile => '<div class="research-portrait" data-portrait="' + profile.slug +
  '" role="img" aria-label="Retrato de ' + profile.name + '"></div>';
const profileNames = new Map(profiles.map(profile => [profile.name, profile.slug]));
for (const [name, slug] of Object.entries({
  Voss: "elena-voss", Arendt: "samuel-arendt", Tsukino: "leon-tsukino", Miralles: "ada-miralles"
})) profileNames.set(name, slug);
const namePattern = new RegExp(
  "(?<![\\p{L}\\p{M}])(?:" + [...profileNames.keys()].sort((a, b) => b.length - a.length)
    .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![\\p{L}\\p{M}])", "gu"
);
function linkProfileMentions(container) {
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode: node => node.parentElement.closest("a, h1, button, option, script, style")
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const matches = [...node.data.matchAll(namePattern)];
    if (!matches.length) continue;
    const replacement = document.createDocumentFragment();
    let offset = 0;
    for (const match of matches) {
      replacement.append(node.data.slice(offset, match.index));
      const link = document.createElement("a");
      link.className = "research-link";
      link.href = "#investigador/" + profileNames.get(match[0]);
      link.textContent = match[0];
      replacement.append(link);
      offset = match.index + match[0].length;
    }
    replacement.append(node.data.slice(offset));
    node.replaceWith(replacement);
  }
}
function profilePage(profile) {
  const program = Object.entries(research).find(([, record]) => record[0] === profile.name);
  const labLink = program ? '<p><a href="#division/' + program[0] + '">' + program[1][2] + ' ↗</a></p>' : '';
  const timeline = '<ol class="timeline">' + profile.career.map(([year, milestone]) =>
    '<li><time datetime="' + year + '">' + year + '</time><p>' + milestone + '</p></li>'
  ).join("") + '</ol>';
  return page(profile.name, profile.role,
    '<div class="profile-layout"><aside class="profile-image">' + portrait(profile) + labLink +
    '<p><a href="#investigadores">Ver todo el equipo</a></p></aside><div class="profile-record">' +
    '<section><h2>Biografía</h2><p>' + profile.biography + '</p></section>' +
    '<section><h2>Trayectoria</h2>' + timeline + '</section>' +
    '<section><h2>Descubrimientos</h2><p>' + profile.discovery + '</p></section>' +
    '<section><h2>Investigación abierta</h2><p>' + profile.current + '</p></section></div></div>' +
    '<h2 class="profile-projects">Proyectos vinculados</h2>' +
    grid(profile.projects.map(id => productCard(products.find(product => product.id === id))).join("")));
}
const sectionArtwork = {
  empresa: "orbital", catalogo: "material", noticias: "city", estado: "ops",
  labs: "vault", empleo: "robot", etica: "monolith", soporte: "brain",
  cliente: "archive", desarrolladores: "ops", archivo: "archive", terminal: "vault"
};
const divisionCard = d => {
  const image = research[d.key][3];
  return '<a class="division-exhibit" href="#division/' + d.key + '">' +
    picture(image, "division-image") + '<span class="division-heading"><strong>' + d.key +
    '</strong><span>' + d.label + '</span></span></a>';
};
const status = '<ul class="metrics"><li>Red cuántica <strong>99,98 %</strong></li><li>Estabilidad dimensional <strong>98,21 %</strong></li><li>Contención <strong>94,32 %</strong></li><li>Universos privados <strong>97,82 %</strong></li></ul>';
const incident = '<article class="notice"><p class="label">03:33 · OM-773</p><h3>Acceso suspendido</h3><p>Los clientes que recuerden haber contratado este universo y no figuren en nuestros registros deberán consultar Integridad Cronológica.</p><a href="#archivo">Consultar bitácora 0333</a></article>';
const faqs = [
  ["¿Qué pasa con mi suscripción si dejo de existir?", "Se suspende tras una certificación de discontinuidad. Puede reactivarse desde un soporte compatible."],
  ["¿Mi copia digital es legalmente yo?", "La ACIP evalúa cada caso. Una copia autónoma puede tener derechos propios."],
  ["¿Puedo guardar otra InfinityBox dentro de una InfinityBox?", "La garantía excluye el anidamiento de anclajes."],
  ["¿En qué moneda se emiten las cotizaciones?", "Todas las cotizaciones se emiten en Fénix. Consulte el importe de partida y la unidad de facturación en la ficha del servicio."],
  ["¿Consultar una cotización mueve mi saldo?", "Puede consultar una cotización sin autorizar un cargo."]
];
const home = document.querySelector(".origin-portal").outerHTML;
const operations = document.querySelector(".hero").outerHTML;
const channels = {
  helios: {code: "01 / Órbita terrestre", title: "Helios-1", detail: "Sede de Omnitech Industries", metric: "Altitud", value: "35.786 km", state: "En servicio", link: "Conocer la empresa", href: "#empresa", alt: "Estación Helios-1 sobre la Tierra nocturna"},
  chrono: {code: "02 / Laboratorio de Ginebra", title: "Chronos", detail: "Custodia de objetos en estasis", metric: "Relación temporal", value: "30 d / 24 h", state: "Contención activa", link: "Ver ChronoVault", href: "#producto/CHR-004", alt: "Núcleo ámbar suspendido dentro de una cámara de estasis"},
  genesis: {code: "03 / Complejo de simulación", title: "Genesis", detail: "Universos privados con física configurable", metric: "Universos activos", value: "12.804", state: "Simulación estable", link: "Ver PocketUniverse", href: "#producto/GEN-001", alt: "Planeta en miniatura suspendido dentro de un hangar"},
  dream: {code: "04 / Interfaz neuronal", title: "Dream", detail: "Escenarios inmersivos durante el sueño", metric: "División", value: "Dream", state: "Sesiones disponibles", link: "Ver DreamFlix", href: "#producto/DRM-001", alt: "Silueta ante un portal ovalado en un pasillo inundado"}
};
let activeChannel = "helios";
function displayChannel(key) {
  const channel = channels[key];
  const console = main.querySelector(".console");
  console.querySelector(".channels").hidden = false;
  for (const button of console.querySelectorAll("[data-channel]")) {
    button.setAttribute("aria-pressed", String(button.dataset.channel === key));
  }
  console.querySelector(".viewport").dataset.feed = key;
  console.querySelector(".feed-image").setAttribute("aria-label", channel.alt);
  for (const [selector, value] of Object.entries({
    ".feed-code": channel.code, ".feed-title": channel.title, ".feed-detail": channel.detail,
    ".reading-label": channel.metric, ".reading-value": channel.value, ".reading-state": channel.state
  })) console.querySelector(selector).textContent = value;
  const link = console.querySelector(".feed-link");
  link.href = channel.href;
  link.firstChild.nodeValue = channel.link + " ";
}
const demos = () => '<section class="wrap demo-section"><h2>Tecnologías en servicio</h2><div class="demo-strip">' +
  Object.entries(channels).slice(1).map(([key, channel]) =>
    '<a class="demo" data-feed="' + key + '" href="' + channel.href + '"><span class="demo-image" aria-hidden="true"></span><span class="demo-copy"><span class="label">' + channel.title + '</span><strong>' + channel.detail + '</strong><span aria-hidden="true">↗</span></span></a>'
  ).join("") + '</div></section>';
const productChannel = Object.fromEntries(
  Object.entries(channels).slice(1).map(([key, channel]) => [channel.href.split("/")[1], key])
);
function renderDossier(p) {
  const d = dossiers[p.id];
  const notes = researchNotes[p.id];
  const pictureKey = productChannel[p.id] || d.image;
  const note = notes ? '<aside class="archive-note"><h2>Del archivo</h2><p>' + notes[0] +
    '</p>' + (notes[2] ? '<p><a href="' + notes[2] + '">' + notes[1] + '</a></p>' : '') + '</aside>' : '';
  return '<div class="dossier-lead">' + picture(pictureKey, "dossier-image") +
    '<aside class="dossier-meta"><p class="label">Archivo de I+D · ' + p.id + '</p>' +
    '<h2>Origen del programa</h2><p>' + d.scientist + ' inició esta línea de investigación en ' + d.year +
    '.</p><p>' + d.lab + '</p><div class="rate-panel"><h3>Tarifa en Fénix</h3>' +
    '<p class="product-rate">' + formatRate(rates[p.id]) + '</p><p>' + rates[p.id].band +
    ' · <a href="#fenix">Por qué cobramos en Fénix</a></p></div>' +
    (p.terms ? '<p>' + p.terms + '</p>' : '') + '</aside></div>' +
    '<section class="service-detail"><h2>El servicio en detalle</h2><p>' + detailedServices[p.id] + '</p></section>' +
    '<div class="dossier-brief"><section><h2>Inspiración</h2><p>' + d.basis +
    '</p></section><section><h2>Cómo funciona en 2097</h2><p>' + d.mechanism +
    '.</p></section><section><h2>Límite operativo</h2><p>' + d.limit + '.</p></section></div>' +
    note;
}
function tariffTables(list) {
  const sections = canon.d.map(division => {
    const entries = list.filter(product => product.division === division);
    if (!entries.length) return "";
    const rows = entries.map(product => '<tr><th scope="row"><a href="#producto/' + product.id + '">' +
      product.name + '</a></th><td class="product-rate">' + formatRate(rates[product.id]) + '</td></tr>').join("");
    return '<table class="tariff-table"><caption>' + division.key +
      '</caption><thead><tr><th scope="col">Servicio</th><th scope="col">Precio</th></tr></thead><tbody>' +
      rows + '</tbody></table>';
  }).join("");
  return sections || '<p>No se encontraron servicios con esa búsqueda.</p>';
}
function tariffList() {
  return '<section class="tariff-list" aria-labelledby="tariff-list-title"><h2 id="tariff-list-title">Precios por servicio</h2>' +
    '<div class="controls"><label>Buscar por servicio, código o división<input id="tariff-search" type="search"></label></div>' +
    '<p id="tariff-count" role="status">' + products.length + ' servicios</p>' +
    '<div id="tariff-results">' + tariffTables(products) + '</div></section>';
}
const history = document.querySelector(".timeline").outerHTML;
const renderNews = (limit = canon.news.length) => grid(canon.news.slice(0, limit).map(([day,title],i) =>
  card('<a href="#noticia/' + i + '">' + title + '</a>', news[i].summary, day)).join(""));
function newsPage(id) {
  const [day, title] = canon.news[id];
  const {place, image, summary, sections, quote, links} = news[id];
  const body = sections.map(([heading, paragraphs], i) =>
    '<section class="news-section"><h2>' + heading + '</h2>' +
    paragraphs.map(paragraph => '<p>' + paragraph + '</p>').join("") + '</section>' +
    (i === 0 ? '<figure class="news-quote"><blockquote><p>' + quote[0] +
      '</p></blockquote><figcaption>' + quote[1] + '</figcaption></figure>' : "")
  ).join("");
  const references = links.map(([href, label]) => '<li><a href="' + href + '">' + label + '</a></li>').join("");
  return page(title, place + ' · <time datetime="' + day + '">' + day + '</time>',
    picture(image) + '<article class="news-article"><p class="news-lead">' + summary + '</p>' + body +
    '<section class="news-section"><h2>Consultar también</h2><ul>' + references +
    '</ul></section><p><a href="#noticias">Volver a todas las noticias</a></p></article>');
}
const routes = {
  inicio: () => home + '<section class="wrap"><h2>Últimas noticias</h2>' + renderNews(3) + '<p><a href="#noticias">Ver todos los comunicados</a></p></section>',
  operaciones: () => operations + demos(),
  empresa: () => page("Nuestra historia", "De Ginebra a la órbita terrestre, 2047–2097.", history + grid([
    card("Consejo ejecutivo", "Mara Chen dirige la compañía. Elena Voss, cofundadora, es presidenta emérita. Idris Okafor dirige la investigación y Lucía Salvatierra supervisa la ética existencial."),
    card("Nuestras instalaciones", "Helios-1 · Ginebra · Sevilla · Nueva Helios · Selene-7 · Pelagos · Archivo Mnemosyne."),
    card("Nuestra misión", "Desarrollar tecnologías capaces de ampliar las posibilidades de la existencia.")
  ].join("")) + '<p><a href="#investigadores">Conocer al equipo de investigación</a></p>'),
  investigadores: () => page("Equipo de investigación", "Trayectorias, descubrimientos y proyectos del personal científico de OMNITECH.",
    '<div class="research-directory">' + profiles.map(profile => '<a href="#investigador/' + profile.slug +
      '">' + portrait(profile) + '<span><strong>' + profile.name + '</strong><small>' + profile.role + '</small></span></a>').join("") + '</div>'),
  divisiones: () => page("Divisiones", "Equipos especializados en la materia, el tiempo, la vida y la conciencia.", '<div class="division-gallery">' +
    canon.d.map(divisionCard).join("") + '<a class="division-exhibit" href="#labs">' + picture("vault", "division-image") + '<span class="division-heading"><strong>OMNITECH X</strong><span>Investigación de frontera</span></span></a></div>'),
  catalogo: () => page("Catálogo", products.length + " servicios y tecnologías de referencia.",
    '<div class="controls"><label>Buscar<input id="search" type="search" placeholder="Nombre o referencia"></label><label>División<select id="division"><option value="">Todas</option>' +
    canon.d.map(d => '<option>' + d.key + '</option>').join("") + '</select></label></div><p id="count" role="status"></p><div id="results"></div>'),
  noticias: () => page("Noticias", "Comunicados corporativos de 2097.", renderNews()),
  estado: () => page("Estado de sistemas", "Lecturas de red · 7 de diciembre de 2097", status + incident + '<article class="notice"><p class="label">Selene-7</p><h3>Segunda luna sobre el complejo residencial</h3><p>Si anoche observó dos lunas, conserve la factura de la primera. El equipo de soporte está verificando a quién pertenece la segunda.</p></article>'),
  labs: () => page("OMNITECH X", "Registro público de investigación. Consulta de expedientes adicionales desde el archivo.", grid(canon.lab.map(([name,desc]) => card(name,desc,"Expediente público")).join("")) + '<p><a href="#archivo">Abrir archivo</a></p>'),
  empleo: () => page("Empleo", "Convocatorias del programa orbital. Explora las funciones de cada puesto.", grid([
    card("Ingeniería de continuidad cronológica","Verificar registros de estasis y documentar discrepancias de calendario.","Ginebra"),
    card("Arquitectura de mundos","Diseñar reglas físicas y tramitar cambios solicitados por residentes.","Helios-1"),
    card("Mediación de identidades","Ayudar a las partes a resolver conflictos de titularidad y consentimiento.","Sevilla")
  ].join(""))),
  etica: () => page("Ética y derechos", "Principios aplicables a todos los servicios OMNITECH.", grid([
    card("Autonomía neuronal","La autorización para acceder a recuerdos o interfaces neuronales es revocable."),
    card("Continuidad personal","La ACIP evalúa las disputas entre originales y copias conscientes."),
    card("Habitabilidad simulada","Las entidades potencialmente conscientes quedan protegidas durante migraciones e interrupciones.")
  ].join(""))),
  soporte: () => page("Soporte y AIDA", "Asistente local de consultas frecuentes.", faqs.map(([q,a]) => '<details class="notice"><summary>' + q + '</summary><p>' + a + '</p></details>').join("") + '<form id="aida" class="notice"><label for="topic">Preguntar a AIDA</label><select id="topic">' + faqs.map(([q],i) => '<option value="' + i + '">' + q + '</option>').join("") + '</select><button>Consultar</button><p id="answer" role="status"></p></form>'),
  cliente: () => page("Área personal", "Favoritos almacenados en este navegador.", favorites.length ? grid(products.filter(p=>favorites.includes(p.id)).map(productCard).join("")) : '<p>Guarda tus primeras fichas desde el <a href="#catalogo">catálogo</a>.</p>'),
  desarrolladores: () => page("Datos del portal", "Descarga instantáneas de los registros del portal en formato JSON.", '<div class="controls"><button data-download="divisions">Divisiones</button><button data-download="products">Catálogo y tarifas</button><button data-download="status">Estado</button></div>'),
  fenix: () => page("Tarifas", "Por qué OMNITECH cobra en Fénix",
    '<article class="notice"><h2>De la deuda al Fénix</h2>' +
    '<p>La debacle del sistema de deuda y de las monedas fiduciarias de principios del siglo XXI dejó a ciudades y redes comerciales sin un medio común de pago. Los primeros Fénix circularon entre redes de abastecimiento: liquidaban entregas de energía, alimentos y capacidad de cómputo mientras los antiguos bancos seguían cerrados.</p>' +
    '<p>El Gobierno Mundial, constituido tras la crisis, unificó esos registros con el Pacto de Liquidación de 2041. Eligió una cadena de bloques con firmas de criptografía poscuántica como el método que consideraba más seguro para verificar pagos entre jurisdicciones y protegerlos frente a la falsificación. Las últimas monedas nacionales salieron de circulación y el Fénix se convirtió en la moneda digital común.</p>' +
    '<p>El recibo que ve el ciudadano muestra el importe y la fecha. El registro conserva también la cuenta que autorizó el pago. Si se abre una revisión de continuidad, los custodios pueden reconstruir el recorrido completo de la operación, incluso después de que esa cuenta se haya cerrado.</p>' +
    '<p>OMNITECH cobra en Fénix porque una misma unidad permite liquidar servicios entre la Tierra, Helios-1 y las colonias sin conversiones locales. Cada pago conserva su fecha y su línea temporal de origen, incluso cuando el servicio transcurre en un entorno con un reloj distinto.</p></article>' +
    tariffList())
};


const chapters = [
  ["Bitácora 0333", '<p>Seis encabezados preservados en este orden.</p><ol><li>Última lectura</li><li>Métrica de contención</li><li>Balance de fase</li><li>Registro de salida</li><li>Anclaje secundario</li><li>Lectura exterior</li></ol>', "Lee las iniciales de los seis encabezados."],
  ["Expediente UMBRAL", '<p>Arendt dejó una referencia en el Archivo Mnemosyne con fecha 17/05/2047. El buscador del terminal usa el formato AAAAMMDD.</p>', "Introduce primero el año, después el mes y luego el día."],
  ["Informe ESPEJO", '<p>Arendt salió de Helios-1 el 14/08/2094. Otro registro afirma que la estación no existió hasta el 15/08/2094. El acta original fecha su inauguración en 2086. SOFÍA solicita conservar las tres versiones.</p>', "Introduce el nombre de quien pide conservar los registros."],
  ["Canal SOFÍA", '<p>«Lee los sellos de estos tres documentos, en el orden de registro».</p><ol><li>Cuaderno de Voss · N</li><li>Permiso de observación · U</li><li>Acta de continuidad · LL</li></ol>', "Une los tres sellos sin espacios."],
  ["Expediente final", '<p>Si los habitantes de una simulación descubren a sus creadores, ¿adquieren sus creadores el derecho a impedirles salir?</p>', ""]
];
const keys = ["umbral", "20470517", "sofia", "null"];
if (!Number.isInteger(stage) || stage < 0 || stage > keys.length) stage = 0;
const epilogues = {
  Preservar: "El consejo sella el corredor. SOFÍA guarda una copia del acta en una ubicación que el inventario no reconoce.",
  Investigar: "El corredor queda bajo observación. En el siguiente registro, alguien al otro lado reproduce exactamente el mismo experimento.",
  Abrir: "El corredor se abre. Llega una petición de consentimiento firmada con la fecha del día siguiente."
};
routes.archivo = () => page("Archivo de incidencias", "Documentos disponibles con las credenciales de este terminal.",
  chapters.slice(0, stage + 1).map(([title,body]) => '<article class="notice"><h2>' + title + '</h2>' + body + '</article>').join("") + '<a class="button" href="#terminal">Abrir terminal</a>');
routes.terminal = () => page("Terminal de continuidad", "Introduce referencias del archivo para seguir la investigación.",
  '<article class="notice"><h2>' + chapters[stage][0] + '</h2>' + chapters[stage][1] + '</article>' +
  (stage < keys.length ? '<form id="terminal-form" class="notice"><label for="key">Referencia</label><input id="key" maxlength="24" required autocomplete="off"><button>Consultar</button><p id="feedback" role="status"></p><details><summary>Pista</summary><p>' + chapters[stage][2] + '</p></details></form>' :
    '<div class="controls">' + Object.keys(epilogues).map(x => '<button data-ending="' + x + '">' + x + '</button>').join("") + '</div><p role="status" id="epilogue">' + (epilogues[ending] || "") + '</p>') +
  '<p><button id="restart">Reiniciar investigación</button> <a href="#archivo">Archivo</a></p>');

function render(focus = false) {
  const [route, id] = (location.hash.slice(1) || "inicio").split("/");
  const pageKey = route === "historia" ? "empresa" : route;
  let content = Object.hasOwn(routes, pageKey) ? routes[pageKey]() : "";
  if (route === "investigador") {
    const profile = profiles.find(candidate => candidate.slug === id);
    if (profile) content = profilePage(profile);
  }
  if (route === "producto") {
    const p = products.find(product => product.id === id);
    if (p) content = page(p.name, p.division.label + " · " + p.id,
      renderDossier(p) +
      '<div class="controls"><button id="favorite" aria-pressed="' + favorites.includes(id) + '">Guardar en favoritos</button>' +
      '<button id="quote">Consultar cotización</button></div><p id="request" role="status"></p>' +
      '<h2>Servicios relacionados</h2>' + grid(products.filter(other => other.division === p.division && other.id !== id).slice(0, 3).map(productCard).join("")));
  }
  if (route === "division") {
    const d = canon.d.find(division => division.key === id);
    if (d) {
      const [scientist, year, lab, image] = research[d.key];
      content = page(d.key, d.label + " · " + d.mission, picture(image) +
        '<p class="division-origin">Programa iniciado en ' + year + ' por ' + scientist + ' · ' + lab + '</p>' +
        '<p class="division-foundation">' + divisionFoundations[d.key] + '</p>' +
        grid(products.filter(p => p.division === d).map(productCard).join("")));
    }
  }
  if (route === "noticia" && /^\d+$/.test(id) && canon.news[id]) {
    content = newsPage(id);
  }
  main.innerHTML = content || page("Página no encontrada", "La referencia solicitada no figura en el portal.", '<a href="#inicio">Volver a la portada</a>');
  if (Object.hasOwn(sectionArtwork, pageKey)) {
    main.querySelector(".page-head").insertAdjacentHTML("afterend", picture(sectionArtwork[pageKey]));
  }
  const title = main.querySelector("h1");
  if (pageKey === "operaciones") displayChannel(activeChannel);
  linkProfileMentions(main);
  title.tabIndex = -1;
  document.title = title.textContent + " · OMNITECH";
  const navKey = {investigador:"investigadores", producto:"catalogo", division:"divisiones", noticia:"noticias",
    archivo:"estado", terminal:"estado", labs:"empresa", etica:"empresa", empleo:"empresa"}[route] || pageKey;
  for (const link of document.querySelectorAll("header .brand, header nav a")) {
    const active = link.hash === "#" + navKey;
    if (active) link.setAttribute("aria-current", navKey === pageKey ? "page" : "location");
    else link.removeAttribute("aria-current");
  }
  if (focus) { window.scrollTo(0, 0); title.focus({preventScroll:true}); }

  if (route === "catalogo") {
    const search = main.querySelector("#search");
    const division = main.querySelector("#division");
    function filter() {
      const term = normalize(search.value);
      const matches = products.filter(p => (!division.value || p.division.key === division.value) &&
        normalize([p.name,p.referenceName,p.id,p.desc,dossiers[p.id].basis,dossiers[p.id].scientist,
          dossiers[p.id].mechanism].join(" ")).includes(term));
      main.querySelector("#results").innerHTML = matches.length ? grid(matches.map(productCard).join("")) : "<p>Prueba otro nombre o división.</p>";
      main.querySelector("#count").textContent = matches.length + " resultados";
    }
    search.addEventListener("input", filter);
    division.addEventListener("change", filter);
    filter();
  }
  if (route === "fenix") {
    const search = main.querySelector("#tariff-search");
    const count = main.querySelector("#tariff-count");
    const results = main.querySelector("#tariff-results");
    search.addEventListener("input", () => {
      const term = normalize(search.value);
      const matches = products.filter(p =>
        normalize([p.name, p.referenceName, p.id, p.division.key, p.division.label].join(" ")).includes(term));
      count.textContent = matches.length + (matches.length === 1 ? " servicio" : " servicios");
      results.innerHTML = tariffTables(matches);
    });
  }
}

main.addEventListener("submit", event => {
  event.preventDefault();
  if (event.target.id === "aida") {
    main.querySelector("#answer").textContent = faqs[main.querySelector("#topic").value][1];
  }
  if (event.target.id === "terminal-form") {
    if (normalize(main.querySelector("#key").value) !== keys[stage]) {
      main.querySelector("#feedback").textContent = "Referencia sin coincidencias. Revisa la pista de este expediente.";
      return;
    }
    saveLocal("stage", ++stage);
    render(true);
  }
});
main.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (Object.hasOwn(channels, button.dataset.channel)) {
    activeChannel = button.dataset.channel;
    displayChannel(activeChannel);
  }
  if (button.id === "favorite") {
    const id = location.hash.split("/")[1];
    favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
    saveLocal("favorites", favorites);
    button.setAttribute("aria-pressed", String(favorites.includes(id)));
    main.querySelector("#request").textContent = favorites.includes(id) ? "Guardado en tu área personal." : "Eliminado de favoritos.";
  }
  if (button.id === "quote") {
    const rate = rates[location.hash.split("/")[1]];
    main.querySelector("#request").textContent = "Cotización de referencia · " +
      formatRate(rate) + ". Consulta sin cargo.";
  }
  if (button.id === "restart") { stage = 0; ending = ""; saveLocal("stage",stage); saveLocal("ending", ending); render(true); }
  if (button.dataset.ending) {
    ending = button.dataset.ending;
    saveLocal("ending", ending);
    main.querySelector("#epilogue").textContent = epilogues[ending];
  }
  if (button.dataset.download) {
    const files = {
      divisions: canon.d.map(({key,label,mission}) => ({key,label,mission})),
      products: products.map(({division, ...p}) => ({
        ...p, division: division.key, rate: {currency:"Fénix", ...rates[p.id]}
      })),
      status: {date:"2097-12-07", network:99.98, dimensional:98.21, containment:94.32, worlds:97.82}
    };
    const blob = new Blob([JSON.stringify(files[button.dataset.download], null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = button.dataset.download + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
});
render();
document.querySelector("#fallback-nav").hidden = true;
const portalNav = document.querySelector("#portal-nav");
const menuToggle = document.querySelector(".menu-toggle");
portalNav.hidden = false;
menuToggle.hidden = false;
function closeMenu(returnFocus = false) {
  if (menuToggle.getAttribute("aria-expanded") !== "true") return;
  menuToggle.setAttribute("aria-expanded", "false");
  if (returnFocus) menuToggle.focus();
}
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
});
portalNav.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (link) closeMenu(link.hash === location.hash);
});
window.addEventListener("hashchange", () => {
  closeMenu();
  render(true);
});
document.querySelector("header.bar").addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu(true);
});
document.querySelector("#portal-footer").hidden = false;
