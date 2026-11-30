import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

export async function addCreativeLab(html) {
  const source = async (name) => readFile(`creative-lab/${name}.html`, 'utf8');
  const method = await source('trayectoria');
  const manifesto = await source('mirada');
  const workStart = /<section class="work section-shell" id="creaciones">/;
  const contactStart = /<footer class="contact section-shell" id="contacto">/;
  if (![workStart, contactStart].every((marker) => marker.test(html))) {
    throw new Error('Faltan los puntos de inserción en la estructura original');
  }
  // El proceso va inmediatamente después de la biografía y antes de las tarjetas.
  // La mirada creativa cierra el portafolio, justo antes del footer.
  return html
    .replace(workStart, (marker) => method + marker)
    .replace(contactStart, (marker) => manifesto + marker)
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
