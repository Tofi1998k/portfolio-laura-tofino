import {mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
let source=await readFile('index.html','utf8');
const css=await readFile('stacking-projects.css','utf8');
const js=await readFile('stacking-projects.js','utf8');
const refinements=await readFile('portfolio-refinements.css','utf8');
const compact=await readFile('portfolio-v09.css','utf8');
const aboutMotion=await readFile('about-motion.js','utf8');
const brandPolish=await readFile('portfolio-v10.css','utf8');
function replaceRequired(pattern,replacement,label){
  if(!pattern.test(source))throw new Error('Missing source marker: '+label);
  source=source.replace(pattern,replacement);
}
const location='<div class="intro-location" aria-label="Ubicada en Cali, Colombia"><div class="intro-location-copy"><span>Ubicada en</span><span>Cali, Colombia</span></div><div class="intro-location-icon" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="23"/><ellipse cx="32" cy="32" rx="11" ry="23"/><path d="M9 32h46M13 20c10 5 28 5 38 0M13 44c10-5 28-5 38 0"/></g></svg></div></div>';
replaceRequired(/(<div class="intro-top">)\s*<span>Cali, Colombia<\/span>/, '$1<span class="intro-old-location" aria-hidden="true">Cali, Colombia</span>', 'original location');
replaceRequired(/(<div class="intro-role">)/, location+'$1', 'portrait location');
const group='<div class="intro-name-group"><span>Laura Tofiño —</span><span>Laura Tofiño —</span></div>';
replaceRequired(/<div class="intro-name"[^>]*>[\s\S]*?<\/div>/, '<div class="intro-name intro-name-marquee" aria-hidden="true"><div class="intro-name-track">'+group+group+'</div></div>', 'portrait name');
const illustration='<button type="button" class="visual" aria-label="Ampliar: Ilustración de mujer afrocolombiana con frutas"><img src="./assets/ilustracion-palenquera.webp" alt="Ilustración de mujer afrocolombiana con frutas" width="1000" height="1500" loading="lazy" decoding="async"><span class="zoom" aria-hidden="true">↗</span></button>';
replaceRequired(/(<article\b[^>]*\bid="obra-09"[^>]*>[\s\S]*?)(<\/div><div class="project-info">)/, '$1'+illustration+'$2', 'illustration gallery');
// V09: reuse the existing transparent original portrait rather than altering the face.
const portrait=source.match(/<img class="portrait"[^>]*\bsrc="([^"]+)"[^>]*>/);
if(!portrait)throw new Error('Original portrait asset not found');
replaceRequired(/<div class="intro-image"><img[^>]*><\/div>/,()=>'<div class="intro-image"><img src="'+portrait[1]+'" alt="Retrato de Laura Tofiño en blanco y negro" width="1024" height="1536" decoding="async"></div>','clean portrait background');
replaceRequired(/<div class="intro-top">[\s\S]*?<\/div>/,'','redundant intro header');
replaceRequired(/<div class="section-kicker"><span>01 \/ Perfil<\/span><span>[^<]*<\/span><\/div>/,'','profile heading');
replaceRequired(/<div class="portrait-caption">[\s\S]*?<\/div>/,'','duplicate portrait caption');
replaceRequired(/<p>Una colección de proyectos[^<]*<\/p>/,'','project introduction');

// V10: one rounded eight-arm brand symbol for every decorative asterisk in the interface.
const brandStar='<g class="brand-asterisk" transform="rotate(22.5 50 50)" stroke="currentColor" stroke-width="12.5" stroke-linecap="round" fill="none"><path d="M50 9V91 M9 50H91 M21 21L79 79 M79 21L21 79"/></g>';
const sharpStar=/<path fill="currentColor" d="M50 0 58 35 82 9 89 20 67 44 100 43 100 57 67 56 89 80 82 91 58 65 50 100 42 65 18 91 11 80 33 56 0 57 0 43 33 44 11 20 18 9 42 35Z"\s*\/>/g;
const starCount=[...source.matchAll(sharpStar)].length;
if(starCount!==2)throw new Error('Unexpected number of original decorative stars: '+starCount);
source=source.replace(sharpStar,()=>brandStar);
replaceRequired(/(<a class="wordmark"[^>]*>LT)<span>\*<\/span>/,(_,prefix)=>prefix+'<span class="wordmark-asterisk" aria-hidden="true"><svg viewBox="0 0 100 100">'+brandStar+'</svg></span>','navigation asterisk');
const emphasis=['Artes Visuales y Artes Plásticas','procesos analógicos y digitales','sensibilidad artística','pensamiento gráfico','diseño editorial','comunicación publicitaria','la composición, el color, la tipografía y la imagen','la experimentación','cuidado por los detalles','coherencia visual'];
replaceRequired(/<p>Mi formación en Artes Visuales[\s\S]*?<\/p>\s*<p>Me interesa explorar[\s\S]*?<\/p>/,paragraphs=>{
 for(const phrase of emphasis){if(!paragraphs.includes(phrase))throw new Error('Missing profile emphasis: '+phrase);paragraphs=paragraphs.replace(phrase,'<strong>'+phrase+'</strong>');}
 return paragraphs;
},'profile body emphasis');

replaceRequired(/<\/head\s*>/i,()=>'<style>'+css+'\n'+refinements+'\n'+compact+'\n'+brandPolish+'</style></head>', 'head');
replaceRequired(/<\/body\s*>/i,()=>'<script>'+(js+'\n'+aboutMotion).replace(/<\/script/gi,'<\\/script')+'</script></body>', 'body');
await mkdir('dist/assets',{recursive:true});
await writeFile('dist/index.html',source);
await copyFile('assets/ilustracion-palenquera.webp','dist/assets/ilustracion-palenquera.webp');
await copyFile('stacking-projects.css','dist/stacking-projects.css');
await copyFile('stacking-projects.js','dist/stacking-projects.js');
console.log('V10: rounded brand asterisks, profile text emphasis and rounded portrait frame; V09 preserved.');
