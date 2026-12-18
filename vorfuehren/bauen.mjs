// npm run ordner: baut die Website in Documents/Smel Portfolio (zum Vorführen ohne Internet, ohne Impressum/Datenschutz).
import { execSync } from 'node:child_process';
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const ziel = path.join(os.homedir(), 'Documents', 'Smel Portfolio');
fs.mkdirSync(ziel, { recursive: true });
execSync(`npx astro build --outDir "${path.join(ziel, 'website')}"`, { stdio: 'inherit', env: { ...process.env, PUBLIC_OFFLINE: '1' } });
for (const d of ['imprint', 'privacy']) fs.rmSync(path.join(ziel, 'website', d), { recursive: true, force: true });
for (const f of ['server.ps1', 'Portfolio starten.bat', 'LIESMICH.txt']) fs.copyFileSync(path.join('vorfuehren', f), path.join(ziel, f));
console.log('Fertig: ' + ziel);
