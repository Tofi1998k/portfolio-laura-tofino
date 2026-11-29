import {mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
const source=await readFile('index.html','utf8');
const script=await readFile('curved-transition.js','utf8');
if(!/<body\b[^>]*>/i.test(source))throw new Error('Missing opening body tag');
await mkdir('dist',{recursive:true});
await writeFile('dist/index.html',source.replace(/<body\b[^>]*>/i,tag=>tag+'<script>'+script.replace(/<\/script/gi,'<\\/script')+'</script>'));
await copyFile('curved-transition.js','dist/curved-transition.js');
console.log('V05: inline curved-edge entrance and navigation. Original source preserved.');
