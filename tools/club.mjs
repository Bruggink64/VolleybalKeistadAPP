// Clubgegevens voor de scripts in tools/ (de app zelf leest club-config.js)
import fs from 'fs';import vm from 'vm';
const w={};vm.runInNewContext(fs.readFileSync(new URL('../club-config.js',import.meta.url),'utf8'),{window:w});
export const CLUB=w.CLUB;
