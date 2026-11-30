import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const practices = [
  ['01', 'Dirección de arte y contenido digital', 'Listerine, Clínica de Occidente y Dr. GO', 'Composición y sistemas de piezas para comunicar una idea en medios digitales.', '01'],
  ['02', 'Identidad visual y sistemas gráficos', 'EP ALMA y Dr. GO', 'Color, tipografía e imagen reunidos en un lenguaje reconocible.', '07'],
  ['03', 'Diseño editorial y diagramación', 'Insaid', 'Estructura, jerarquía y ritmo para acompañar la lectura.', '06'],
  ['04', 'Comunicación corporativa e impresos', 'Buildt Academy y Clínica de Occidente', 'Presentaciones, cuadernos y calendarios pensados para su contexto de uso.', '05'],
  ['05', 'Composición y manipulación fotográfica', 'Composiciones deportivas', 'Capas y retoque para construir una imagen a partir de varios elementos.', '08'],
  ['06', 'Ilustración y exploración visual', 'Exploraciones en Procreate', 'Un espacio para experimentar con personajes, texturas y color.', '09']
];

function projectImage(html, id) {
  const article = html.match(new RegExp(`<article\\b[^>]*id="obra-${id}"[^>]*>[\\s\\S]*?</article>`))?.[0];
  const image = article?.match(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/);
  if (!image) throw new Error(`Falta la imagen aprobada de obra-${id}`);
  const width = image[0].match(/\bwidth="(\d+)"/)?.[1] ?? '1000';
  const height = image[0].match(/\bheight="(\d+)"/)?.[1] ?? '1250';
  return `<img src="${image[1]}" alt="" width="${width}" height="${height}" loading="lazy" decoding="async">`;
}

export async function addCreativeLab(html) {
  const source = async (name) => readFile(`creative-lab/${name}.html`, 'utf8');
  const index = practices.map(([number, title, work, description, id]) => `
    <details class="lab-practice">
      <summary>
        <span class="lab-practice__image">${projectImage(html, id)}</span>
        <span class="lab-practice__copy">
          <span class="lab-index">${number}</span>
          <span class="lab-practice__name">${title}</span>
          <span class="lab-practice__work">${work}</span>
        </span>
        <span class="lab-plus" aria-hidden="true"></span>
      </summary>
      <div class="lab-practice__detail">
        <p>${description}</p>
        <a data-lab-project href="#obra-${id}">Ver obra <span aria-hidden="true">↗</span></a>
      </div>
    </details>`).join('');
  const before = (await source('mirada')).replace('<!-- practice modules -->', () => index);
  const after = await source('trayectoria');
  const workStart = /<section class="work section-shell" id="creaciones">/;
  const contactStart = /<footer class="contact section-shell" id="contacto">/;
  const navPosition = /(<nav aria-label="Navegación principal">[\s\S]*?)(<a href="#creaciones">)/;
  if (![workStart, contactStart, navPosition].every((marker) => marker.test(html))) {
    throw new Error('Faltan los puntos de inserción en la estructura original');
  }
  return html
    .replace(workStart, (marker) => before + marker)
    .replace(contactStart, (marker) => after + marker)
    .replace(navPosition, '$1<a href="#practica">Práctica</a>$2')
    .replace('</head>', '<link rel="stylesheet" href="./creative-lab.css"></head>')
    .replace('</body>', '<script type="module" src="./creative-lab.js"></script></body>');
}

export async function externalizeMedia(html) {
  const files = new Map();
  const document = html.replace(/data:image\/(webp|png);base64,([A-Za-z0-9+/=]+)/g, (_, extension, data) => {
    const bytes = Buffer.from(data, 'base64');
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 24);
    const file = `assets/original/${hash}.${extension}`;
    if (!files.has(file)) files.set(file, bytes);
    return `./${file}`;
  });
  await mkdir('dist/assets/original', { recursive: true });
  await Promise.all([...files].map(([file, bytes]) => writeFile(`dist/${file}`, bytes)));
  await Promise.all(['creative-lab.css', 'creative-lab.js'].map((file) => copyFile(`creative-lab/${file}`, `dist/${file}`)));
  return document;
}
