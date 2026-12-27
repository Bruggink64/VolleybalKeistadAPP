// Instellingen voor alle taken op GitHub, uit club-config.js: één plek voor de club, dus geen sleutels of adressen in de taken zelf.
// Geheimen staan alleen bij GitHub (Settings > Secrets and variables > Actions), zie MELDINGEN.md.
import fs from 'node:fs';
import vm from 'node:vm';
const w = {}; w.window = w;
vm.runInNewContext(fs.readFileSync(new URL('../club-config.js', import.meta.url), 'utf8'), w);
export const CLUB = w.CLUB;
export const KEY = CLUB.fb.apiKey, PROJECT = CLUB.fb.projectId;
export const ROOT = 'projects/' + PROJECT + '/databases/(default)/documents', FS = 'https://firestore.googleapis.com/v1/' + ROOT;
export const EMAIL = 'meldingen@' + PROJECT + '.firebaseapp.com';       // account van de taken, bestaat alleen in Firebase
export const APP = 'https://' + CLUB.host + '/' + CLUB.repo.split('/')[1] + '/';
export const APPSLEUTEL = CLUB.vapid;                                    // openbare sleutel in de app (push.js)
export const FEED = 'https://api.nevobo.nl/export/vereniging/' + CLUB.code;
export const code = CLUB.code.toLowerCase();
export const thuis = w => CLUB.hallen.some(h => h.herken.test(w && w.zaal || ''));
