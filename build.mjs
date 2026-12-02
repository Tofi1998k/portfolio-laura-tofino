import {mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
import {icons} from './lucide-icons.mjs';
import { addCreativeLab, externalizeMedia } from './creative-lab.mjs';
let source=await readFile('index.html','utf8');
const css=await readFile('stacking-projects.css','utf8');
const js=await readFile('stacking-projects.js','utf8');
const refinements=await readFile('portfolio-refinements.css','utf8');
const compact=await readFile('portfolio-v09.css','utf8');
const aboutMotion=await readFile('about-motion.js','utf8');
const brandPolish=await readFile('portfolio-v10.css','utf8');
const carouselCSS=await readFile('drgo-carousel.css','utf8');
const iconCSS=await readFile('lucide-ui.css','utf8');
const navbarCSS=await readFile('navbar-glass.css','utf8');
const loaderCSS=await readFile('step-curtain.css','utf8');
const loaderJS=await readFile('step-curtain.js','utf8');
const mobileCSS=await readFile('mobile-motion.css','utf8');
const motionPreference=await readFile('motion-preference.js','utf8');
const carouselJS=await readFile('drgo-carousel.js','utf8');
const portfolioCarouselCSS=await readFile('portfolio-gallery-carousel.css','utf8');
const portfolioCarouselJS=await readFile('portfolio-gallery-carousel.js','utf8');
const navbarMenuCSS=await readFile('navbar-menu.css','utf8');
const navbarMenuJS=await readFile('navbar-menu.js','utf8');
function replaceRequired(pattern,replacement,label){
  if(!pattern.test(source))throw new Error('Missing source marker: '+label);
  source=source.replace(pattern,replacement);
}

const responsiveNav='<header class="site-nav" id="site-nav"><button class="nav-toggle" type="button" aria-label="Abrir menú" aria-controls="primary-navigation" aria-expanded="false"><span></span><span></span><span></span></button><nav id="primary-navigation" aria-label="Navegación principal"><a href="#sobre-mi">Sobre mí</a><a href="#creaciones">Proyectos</a><a href="#contacto">Contacto '+icons['arrow-up-right']+'</a></nav></header>';
replaceRequired(/<header class="site-nav" id="site-nav">[\s\S]*?<\/header>/,responsiveNav,'compact responsive navigation');


const location='<div class="intro-location" aria-label="Ubicada en Cali, Colombia"><div class="intro-location-copy"><span>Ubicada en</span><span>Cali, Colombia</span></div><div class="intro-location-icon" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="23"/><ellipse cx="32" cy="32" rx="11" ry="23"/><path d="M9 32h46M13 20c10 5 28 5 38 0M13 44c10-5 28-5 38 0"/></g></svg></div></div>';
replaceRequired(/(<div class="intro-top">)\s*<span>Cali, Colombia<\/span>/, '$1<span class="intro-old-location" aria-hidden="true">Cali, Colombia</span>', 'original location');
replaceRequired(/(<div class="intro-role">)/, location+'$1', 'portrait location');
const group='<div class="intro-name-group"><span>Laura Tofiño —</span><span>Laura Tofiño —</span></div>';
replaceRequired(/<div class="intro-name"[^>]*>[\s\S]*?<\/div>/, '<div class="intro-name intro-name-marquee" aria-hidden="true"><div class="intro-name-track">'+group+group+'</div></div>', 'portrait name');
const illustration='<button type="button" class="visual" aria-label="Ampliar: Ilustración de mujer afrocolombiana con frutas"><img src="./assets/ilustracion-palenquera.webp" alt="Ilustración de mujer afrocolombiana con frutas" width="1000" height="1500" loading="lazy" decoding="async"><span class="zoom" aria-hidden="true">↗</span></button>';
replaceRequired(/(<article\b[^>]*\bid="obra-09"[^>]*>[\s\S]*?)(<\/div><div class="project-info">)/, '$1'+illustration+'$2', 'illustration gallery');
// V21: use the supplied cover photograph independently of the biography.
replaceRequired(/<div class="intro-image"><img[^>]*><\/div>/,()=>'<div class="intro-image"><img src="./assets/portada-v21.webp" alt="Retrato de Laura Tofiño en blanco y negro, con gafas y brazos cruzados" width="1100" height="1375" decoding="async"></div>','new cover portrait');
const coverCSS='#presentacion .intro-image{isolation:isolate}#presentacion .intro-image img{mix-blend-mode:multiply;height:130%}@media(max-width:800px){#presentacion .intro-image img{height:86%;top:14%;max-width:100%;object-position:center bottom}}';
replaceRequired(/<div class="intro-top">[\s\S]*?<\/div>/,'','redundant intro header');
// V21: replace only the biography portrait with its separate asset.
replaceRequired(/<img class="portrait"[^>]*>/,()=>'<img class="portrait" src="./assets/biografia-v22.webp" alt="Retrato de Laura Tofiño en blanco y negro, con gafas y gorra" width="960" height="1225" loading="lazy" decoding="async">','new biography portrait');
const biographyCSS='#sobre-mi .portrait-bg .portrait{width:100%;height:100%;max-width:100%;object-fit:contain;object-position:center bottom}';
const biographyToolRows=[
  ['Herramientas de diseño y edición',['Adobe Photoshop','Adobe Illustrator','Adobe Premiere','Adobe Lightroom','Figma']],
  ['Herramientas de inteligencia artificial',['Adobe Firefly','ChatGPT','Gemini','Magnific AI','Claude']]
];
const biographyToolsMarkup='<div class="about-tools" aria-label="Herramientas de diseño e inteligencia artificial">'+biographyToolRows.map(([label,tools])=>'<div class="about-tools-row" role="list" aria-label="'+label+'">'+tools.map(tool=>'<span class="about-tool-chip" role="listitem">'+tool+'</span>').join('')+'</div>').join('')+'</div>';
replaceRequired(/(<div class="about-meta">[\s\S]*?<\/div><\/div>)(<a class="text-link" href="#creaciones">)/,'$1'+biographyToolsMarkup+'$2','biography tools');

replaceRequired(/<div class="section-kicker"><span>01 \/ Perfil<\/span><span>[^<]*<\/span><\/div>/,'','profile heading');
replaceRequired(/<div class="portrait-caption">[\s\S]*?<\/div>/,'','duplicate portrait caption');
replaceRequired(/<p>Una colección de proyectos[^<]*<\/p>/,'','project introduction');

// V10: one rounded eight-arm brand symbol for every decorative asterisk in the interface.
const brandStar='<g class="brand-asterisk" transform="rotate(22.5 50 50)" stroke="currentColor" stroke-width="12.5" stroke-linecap="round" fill="none"><path d="M50 9V91 M9 50H91 M21 21L79 79 M79 21L21 79"/></g>';
const sharpStar=/<path fill="currentColor" d="M50 0 58 35 82 9 89 20 67 44 100 43 100 57 67 56 89 80 82 91 58 65 50 100 42 65 18 91 11 80 33 56 0 57 0 43 33 44 11 20 18 9 42 35Z"\s*\/>/g;
const starCount=[...source.matchAll(sharpStar)].length;
if(starCount!==2)throw new Error('Unexpected number of original decorative stars: '+starCount);
source=source.replace(sharpStar,()=>brandStar);
// Se conserva el asterisco original del footer; el logotipo personal ya no se inyecta.

// V25: the navigation wordmark is intentionally removed from the new centered menu.
const emphasis=['Artes Visuales y Artes Plásticas','procesos analógicos y digitales','sensibilidad artística','pensamiento gráfico','diseño editorial','comunicación publicitaria','la composición, el color, la tipografía y la imagen','la experimentación','cuidado por los detalles','coherencia visual'];
replaceRequired(/<p>Mi formación en Artes Visuales[\s\S]*?<\/p>\s*<p>Me interesa explorar[\s\S]*?<\/p>/,paragraphs=>{
 for(const phrase of emphasis){if(!paragraphs.includes(phrase))throw new Error('Missing profile emphasis: '+phrase);paragraphs=paragraphs.replace(phrase,'<strong>'+phrase+'</strong>');}
 return paragraphs;
},'profile body emphasis');

// V12 — replace the original mockup with the six-piece interactive carousel.
const drgoTitles=['Tu reporte de Footlab explicado en simple','Zona de presión plantar','Simetría izquierda / derecha','Tipo de pisada','Recomendaciones personalizadas','Agenda tu análisis'];
const drgoCards=drgoTitles.map((title,i)=>'<button class="drgo-card" type="button" aria-label="Pieza '+(i+1)+' de 6: '+title+'"><img src="./assets/drgo/'+(40+i)+'.webp" width="1000" height="1250" alt="'+title+'" loading="lazy" decoding="async" draggable="false"></button>').join('');
const drgoCarousel='<div class="drgo-carousel" role="region" aria-roledescription="carrusel" aria-label="Carrusel de piezas Dr. GO 360"><div class="drgo-deck" tabindex="0" aria-label="Desliza para explorar las imágenes">'+drgoCards+'</div><div class="drgo-toolbar"><button type="button" class="drgo-expand">Ampliar '+icons['arrow-up-right']+'</button></div></div>';
replaceRequired(/(<article\b[^>]*\bid="obra-03"[^>]*>\s*<div class="project-gallery[^"]*">)\s*<button\b[^>]*class="visual"[^>]*>[\s\S]*?<\/button>\s*(<\/div><div class="project-info">)/,(_,start,end)=>start+drgoCarousel+end,'Dr. GO carousel replaces original mockup');
replaceRequired(/<div class="section-kicker"><span>02 \/ Portafolio<\/span><span>[^<]*<\/span><\/div>/,'','portfolio kicker');
replaceRequired(/<div class="section-kicker"><span>03 \/ Contacto<\/span><span>[^<]*<\/span><\/div>/,'','contact kicker');

// V13: fit the actual pages, not the surrounding page-turn overscan.
replaceRequired(/(startPage:page,loop:false,bleed:)false/, '$1true', 'Insaid full-width page framing');
// V14: official Lucide icons in UI controls, preserving the custom eight-arm brand asterisk.
const glyphs={'←':'arrow-left','→':'arrow-right','↑':'arrow-up','↓':'arrow-down','↗':'arrow-up-right','↘':'arrow-down-right','×':'x'};
source=source.replace(/>((?:Contacto|Explorar mi trabajo|Ampliar|Instagram|LinkedIn|WhatsApp|Volver arriba|Anterior|Siguiente)?[ \t]*)([←→↑↓↗↘×])(?=<)/g,(_,label,glyph)=>'>'+label+icons[glyphs[glyph]]);
replaceRequired(/(<div class="intro-location-icon"[^>]*>)<svg[\s\S]*?<\/svg>/,(_,prefix)=>prefix+icons.globe,'Lucide location globe');
replaceRequired(/(<span class="scroll-note"[^>]*>)/,(_,prefix)=>prefix+icons['arrow-down'],'Lucide scroll indicator');
const legacyScrollArrow=/\.scroll-note::before\s*\{[^}]*content\s*:\s*['"]↓['"][^}]*\}/g;
source=source.replace(legacyScrollArrow,'.scroll-note::before{content:none}');

source=source.replace('>← Anterior<','>'+icons['arrow-left']+' Anterior<');
const oldPause=/<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h3v12H4zm5 0h3v12H9z"\/><\/svg>/g;
const oldPlay=/<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"\/><\/svg>/g;
if(!oldPause.test(source)||!oldPlay.test(source))throw Error('Missing original ambient-motion icons');
source=source.replace(oldPause,()=>icons.pause).replace(oldPlay,()=>icons.play);

// V18: link the existing experience names without altering the visible copy.
const companyLink=(name,url)=>'<a class="experience-link" href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>';
replaceRequired(/(ZIRA)(\s*·\s*)(Clínica de Occidente)(\s*·\s*)(Mimusa)/,(_,zira,sep1,clinica,sep2,mimusa)=>companyLink(zira,'https://zira.agency/')+sep1+companyLink(clinica,'https://clinicadeoccidente.com.co/')+sep2+companyLink(mimusa,'https://www.mimusa.io/'),'experience company links');
const experienceCSS='#sobre-mi .experience-link{color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none}#sobre-mi .experience-link:hover,#sobre-mi .experience-link:focus-visible{text-decoration:underline;text-underline-offset:.2em}';
const biographyToolsCSS=\`
@media(min-width:801px){
  #sobre-mi .about-copy{
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-self:stretch;
    width:100%;
    max-width:680px;
    min-height:100%;
    margin-inline:auto;
    padding:clamp(28px,4vh,54px) 0;
    box-sizing:border-box;
  }
}
#sobre-mi .about-tools{
  display:flex;
  flex-direction:column;
  gap:9px;
  width:100%;
  margin-top:clamp(18px,2vw,26px);
}
#sobre-mi .about-tools-row{
  display:flex;
  align-items:stretch;
  justify-content:flex-start;
  gap:8px;
  width:100%;
}
#sobre-mi .about-tool-chip{
  position:relative;
  z-index:0;
  display:inline-flex;
  flex:1 1 0;
  min-width:0;
  min-height:38px;
  align-items:center;
  justify-content:center;
  padding:8px 9px;
  border:1px solid rgba(247,245,239,.82);
  border-radius:999px;
  background:transparent;
  color:var(--paper);
  font-size:clamp(9px,.78vw,12px);
  font-weight:500;
  line-height:1.25;
  text-align:center;
  overflow-wrap:anywhere;
  transition:transform .22s cubic-bezier(.2,.75,.22,1),background-color .22s ease;
  transform-origin:center;
}
@media(hover:hover) and (pointer:fine){
  #sobre-mi .about-tool-chip:hover{
    z-index:1;
    transform:scale(1.045);
    background:rgba(247,245,239,.08);
  }
}
@media(max-width:800px){
  #sobre-mi .about-tools{
    margin-top:20px;
  }
  #sobre-mi .about-tools-row{
    width:100%;
    flex-wrap:nowrap;
    overflow-x:auto;
    overscroll-behavior-x:contain;
    -webkit-overflow-scrolling:touch;
    scrollbar-width:none;
    padding:2px 2px 8px;
  }
  #sobre-mi .about-tools-row::-webkit-scrollbar{display:none}
  #sobre-mi .about-tool-chip{
    flex:0 0 auto;
    min-height:38px;
    padding:8px 13px;
    font-size:11px;
    white-space:nowrap;
    overflow-wrap:normal;
  }
}
\`;

// V19: apply the same motion policy to original scripts, all add-ons and CSS.
const motionCalls=s=>s.replace(/matchMedia\(\s*(['"])\(prefers-reduced-motion:\s*reduce\)\1\s*\)/g,'window.ltMotion');
function motionCSS(s){
 return s.replace(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g,(_,rules)=>rules.replace(/([^{}]+)\{([^{}]*)\}/g,(__,selectors,body)=>selectors.split(',').map(selector=>{
  const sel=selector.trim(),root='html[data-lt-motion="reduced"]';
  return /^html(?=[\s.:#\[>+~]|$)/.test(sel)?sel.replace(/^html/,root):root+' '+sel;
 }).join(',')+'{'+body+'}'));
}
// Robust animated fallback for touch devices: avoid decode failures and recover a lost WebGL context.
replaceRequired(/let backend=null,raf=0,/,'let forceCanvas=false,backend=null,raf=0,','particle recovery flag');
replaceRequired(/await logo\.decode\(\);/,'if(logo.decode){try{await logo.decode()}catch(e){if(!logo.naturalWidth)await new Promise((resolve,reject)=>{if(logo.complete){logo.naturalWidth?resolve():reject(e)}else{logo.addEventListener("load",resolve,{once:true});logo.addEventListener("error",reject,{once:true})}})}}else if(!logo.complete){await new Promise((resolve,reject)=>{logo.addEventListener("load",resolve,{once:true});logo.addEventListener("error",reject,{once:true})})}','logo image decode fallback');
replaceRequired(/if\(window\.THREE\)\{try\{backend=makeThree/,'if(!forceCanvas&&window.THREE){try{backend=makeThree','Three recovery');
replaceRequired(/if\(!backend\)\{try\{backend=makeNative\(data,count\);mode='native'\}catch\(e\)\{backend=makeCanvas2D\(data,count\);mode='canvas2d'\}\}/,"if(!backend&&!forceCanvas){try{backend=makeNative(data,count);mode='native'}catch(e){backend=null}}if(!backend){backend=makeCanvas2D(data,count);mode='canvas2d'}",'animated Canvas fallback');
replaceRequired(/if\(active&&backend===ownBackend\)staticMode\(\)/,'if(active&&backend===ownBackend){forceCanvas=true;init()}','recover lost WebGL context');
replaceRequired(/if\(window\.gsap&&window\.ScrollTrigger\)/,"if(!matchMedia('(pointer: coarse)').matches&&window.gsap&&window.ScrollTrigger)",'stable native mobile scroll pin');
replaceRequired(/const w=stage\.clientWidth,h=stage\.clientHeight,dpr=Math\.min\(devicePixelRatio\|\|1,1\.5\);/,'const w=stage.clientWidth,h=stage.clientHeight,dpr=Math.min(devicePixelRatio||1,narrow.matches?1.35:1.5);if(!w||!h)return;','mobile render sizing');
replaceRequired(/observer=new IntersectionObserver\(\(\[entry\]\)=>\{visible=entry\.isIntersecting;if\(visible\)wake\(\);else stop\(\)\}\);observer\.observe\(stage\);resizeObserver=new ResizeObserver\(resize\);resizeObserver\.observe\(stage\);wake\(\)/,"if('IntersectionObserver' in window){observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)wake();else stop()});observer.observe(stage)}if('ResizeObserver' in window){resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage)}wake()",'observer fallback');
replaceRequired(/function changed\(\)\{init\(\)\}/,"function changed(){init()}window.addEventListener('resize',resize,{passive:true});",'mobile orientation and viewport resize');
replaceRequired(/maxPixelRatio:1\.8/,"maxPixelRatio:matchMedia('(max-width:800px)').matches?1.35:1.8",'mobile book resolution');
source=motionCalls(source);
source=source.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,tag=>motionCSS(tag));
let allMotionCSS=motionCSS([css,refinements,compact,brandPolish,carouselCSS,portfolioCarouselCSS,iconCSS,navbarCSS,loaderCSS,experienceCSS,biographyToolsCSS,mobileCSS,biographyCSS,coverCSS,navbarMenuCSS].join('\n'));

// V23 — convert the existing three-image sports and illustration galleries into compact interactive carousels.
function makePortfolioCarousel(articleId,label,expectedCount){
 const start=source.indexOf('id="'+articleId+'"');
 if(start<0)throw new Error('Missing project '+articleId);
 const end=source.indexOf('</article>',start);
 if(end<0)throw new Error('Missing closing article '+articleId);
 const article=source.slice(start,end);
 const gallery=article.match(/<div class="project-gallery triptych">([\s\S]*?)<\/div><div class="project-info">/);
 if(!gallery)throw new Error('Missing triptych gallery in '+articleId);
 const cards=[...gallery[1].matchAll(/<button\b[^>]*class="visual"[^>]*>[\s\S]*?<\/button>/g)].map(m=>{const card=m[0].replace('class="visual"','class="drgo-card"');const image=card.match(/<img\b([^>]*)>/);const width=Number(image?.[1].match(/\bwidth="(\d+)"/)?.[1]);const height=Number(image?.[1].match(/\bheight="(\d+)"/)?.[1]);if(!width||!height)throw new Error('Missing intrinsic image dimensions in '+articleId);return card.replace(/<button\b([^>]*)>/,(_,attrs)=>'<button'+attrs+' style="--slide-ratio:'+width+' / '+height+'">').replace(/<img([^>]*)>/,'<img$1 draggable="false">');});
 if(cards.length!==expectedCount)throw new Error('Expected '+expectedCount+' original images in '+articleId+', found '+cards.length);
 const carousel='<div class="drgo-carousel" role="region" aria-roledescription="carrusel" aria-label="'+label+'"><div class="drgo-deck" tabindex="0" aria-label="Desliza para explorar las imágenes">'+cards.join('')+'</div><div class="drgo-toolbar"><button type="button" class="drgo-expand">Ampliar '+icons['arrow-up-right']+'</button></div></div>';
 const replaced=article.replace(gallery[0],'<div class="project-gallery portfolio-carousel-gallery">'+carousel+'</div><div class="project-info">');
 source=source.slice(0,start)+replaced+source.slice(end);
}
makePortfolioCarousel('obra-08','Composición y manipulación fotográfica deportiva',3);
makePortfolioCarousel('obra-09','Ilustración digital — Exploraciones visuales',4);

// V24 — separate the brand from the project name in every branded project heading.
function splitProjectHeading(articleId,brand,project){
 const start=source.indexOf('id="'+articleId+'"');
 const end=source.indexOf('</article>',start);
 if(start<0||end<0)throw new Error('Missing project heading container '+articleId);
 const article=source.slice(start,end);
 const original='<h3>'+brand+' — '+project+'</h3>';
 if(!article.includes(original))throw new Error('Unexpected project heading in '+articleId);
 const replacement='<h3><span class="project-brand">'+brand+'</span><span class="project-name">'+project+'</span></h3>';
 source=source.slice(0,start)+article.replace(original,replacement)+source.slice(end);
}
splitProjectHeading('obra-01','Listerine','Dirección de arte y composición publicitaria');
splitProjectHeading('obra-02','Clínica de Occidente','Conmemoraciones nacionales');
splitProjectHeading('obra-03','Dr. GO','Desarrollo de línea gráfica');
splitProjectHeading('obra-04','Buildt Academy','Diseño de presentación corporativa');
splitProjectHeading('obra-05','Clínica de Occidente','Cuadernos y calendarios corporativos 2026');
splitProjectHeading('obra-06','Insaid','Diseño y diagramación editorial');
splitProjectHeading('obra-07','Yuseth Díaz','Identidad visual del EP ALMA');
splitProjectHeading('obra-09','Ilustración digital','Exploraciones visuales');
const portfolioCardCSS='#creaciones .project .project-info{position:relative;top:auto;align-self:center;justify-content:center;align-items:flex-start;text-align:left}#creaciones .project .project-info>div:nth-child(2){width:100%}#creaciones .project .project-info h3{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:.12em;width:100%;text-align:left}#creaciones .project .project-info h3 .project-brand{display:block;font-size:1em;font-weight:700;line-height:1.08}#creaciones .project .project-info h3 .project-name{display:block;font-size:.84em;font-weight:400;line-height:1.2;letter-spacing:-.035em}#creaciones .project .project-index{width:100%;text-align:left}#creaciones .project .project-discipline{width:100%;text-align:left}#creaciones .project .project-description{width:100%;max-width:none;margin:0;text-align:left}#creaciones #obra-02 .project-index{margin-bottom:2px}#creaciones .project .project-gallery.portfolio-carousel-gallery{display:block;align-self:center;min-width:0;overflow:visible;background:transparent!important;padding:0;aspect-ratio:auto}';
allMotionCSS += portfolioCardCSS;
const faviconMarkup='<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=22"><link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=22"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=22">';
replaceRequired(/<\/head\s*>/i,()=>faviconMarkup+'<style>'+allMotionCSS+'</style></head>', 'favicon and head');
replaceRequired(/<head\b[^>]*>/i,tag=>tag+'<script>'+motionPreference.replace(/<\/script/gi,'<\\/script')+'</script>','early motion preference');
const loaderBars=Array.from({length:7},()=>'<div class="lt-step-bar" aria-hidden="true"><div class="lt-step-band"></div><div class="lt-step-band"></div><div class="lt-step-band"></div></div>').join('');
const wheel='<div class="lt-step-digit"><div class="lt-step-wheel">'+[0,1,2,3,4,5,6,7,8,9,0].map(d=>'<span>'+d+'</span>').join('')+'</div></div>';
const loaderMarkup='<div id="lt-step-loader" role="progressbar" aria-label="Cargando portafolio" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">'+loaderBars+'<div class="lt-step-counter" aria-hidden="true"><span class="lt-step-label">Cargando</span><div class="lt-step-digits">'+wheel.repeat(3)+'</div></div></div>';
replaceRequired(/<body\b[^>]*>/i,tag=>tag+loaderMarkup+'<script>'+motionCalls(loaderJS).replace(/<\/script/gi,'<\\/script')+'</script>','early branded loader');

replaceRequired(/<\/body\s*>/i,()=>'<script>'+motionCalls(js+'\n'+aboutMotion+'\n'+carouselJS+'\n'+portfolioCarouselJS+'\n'+navbarMenuJS).replace(/<\/script/gi,'<\\/script')+'</script></body>', 'body');
await mkdir('dist/assets/drgo',{recursive:true});
await copyFile('assets/favicon/favicon-16x16.png','dist/favicon-16x16.png');
await copyFile('assets/favicon/favicon-32x32.png','dist/favicon-32x32.png');
await copyFile('assets/favicon/apple-touch-icon.png','dist/apple-touch-icon.png');
for(let n=40;n<=45;n++)await copyFile('assets/drgo/'+n+'.webp','dist/assets/drgo/'+n+'.webp');
const biographyBase64 = [
  await readFile('assets/biografia-v22.part-01.b64','utf8'),
  await readFile('assets/biografia-v22.part-02.b64','utf8'),
  await readFile('assets/biografia-v22.part-03.b64','utf8'),
  await readFile('assets/biografia-v22.part-04a.b64','utf8'),
  await readFile('assets/biografia-v22.part-04b.b64','utf8')
].join('');
await writeFile('dist/assets/biografia-v22.webp', Buffer.from(biographyBase64, 'base64'));
const handsParts = await Promise.all(
  Array.from({ length: 5 }, (_, index) =>
    readFile(`assets/manos-entrelazadas/part-${String(index + 1).padStart(2, '0')}.b64`, 'utf8')
  )
);
const handsBase64 = handsParts.join('');
if (handsBase64.length !== 19904) throw new Error('La imagen de manos está incompleta');
await writeFile('dist/assets/manos-entrelazadas.webp', Buffer.from(handsBase64, 'base64'));
await copyFile('assets/portada-v21.webp','dist/assets/portada-v21.webp');
// El SVG del logotipo personal no se publica en dist.
source = await externalizeMedia(await addCreativeLab(source));
await writeFile('dist/index.html',source);
await mkdir('dist/licenses',{recursive:true});
await copyFile('licenses/lucide.txt','dist/licenses/lucide.txt');
await copyFile('assets/ilustracion-palenquera.webp','dist/assets/ilustracion-palenquera.webp');
await copyFile('stacking-projects.css','dist/stacking-projects.css');
await copyFile('stacking-projects.js','dist/stacking-projects.js');
console.log('V24: centered project copy, two-level headings and simplified carousels.');
