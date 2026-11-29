import {mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
const source=await readFile('index.html','utf8');
if(!/<\/body\s*>/i.test(source))throw new Error('Missing closing body tag');
await mkdir('dist',{recursive:true});
await writeFile('dist/index.html',source.replace(/<\/body\s*>/i,'<script src="./curved-transition.js" defer></script></body>'));
await copyFile('curved-transition.js','dist/curved-transition.js');
console.log('Portfolio built with curved-edge navigation; original source preserved.');
