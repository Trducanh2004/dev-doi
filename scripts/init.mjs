import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const src=fileURLToPath(new URL('../assets/studio/',import.meta.url));
const dest=path.resolve(process.argv[2]||'dev-doi-studio');
if(fs.existsSync(dest)||dest.startsWith(src))throw Error('Choose a new folder outside the template. Existing files preserved.');
fs.cpSync(src,dest,{recursive:true,errorOnExist:true,force:false,filter:p=>!['node_modules','out','__pycache__'].includes(path.basename(p))});
console.log(dest);
