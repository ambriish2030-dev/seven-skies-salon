// Writes one HTML file per route so each has its own title and description before JS runs.
import fs from 'fs';import {PAGES} from './src/data.js';
const base=fs.readFileSync('dist/index.html','utf8');
for(const x of PAGES){const dir='dist'+x.p;fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(dir.replace(/\/$/,'')+'/index.html',base.replace(/<title>.*?<\/title>/,`<title>${x.n.replace('&','&amp;')} | Seven Skies Salon, Shimla</title>`).replace(/(name="description" content=")[^"]*/,(m,a)=>a+x.lead))}
