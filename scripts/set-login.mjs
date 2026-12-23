// Sets the website login ID and password. Run with: node scripts/set-login.mjs  (or Set-Login.bat)
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

// must match loginHash() in src/lib/sha256.js
const loginHash = (id, pw) => createHash('sha256').update(`nibl-login|${id.trim().toLowerCase()}|${pw}`).digest('hex');

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const file = path.join(root, 'src', 'data', 'login.js');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
let muted = false;
rl._writeToOutput = (str) => rl.output.write(muted ? str.replace(/[^\r\n]/g, '*') : str);
const lines = [];
let waiting = null;
rl.on('line', (l) => { if (waiting) { const w = waiting; waiting = null; w(l); } else lines.push(l); });
function ask(q, hidden = false) {
  muted = false;
  rl.output.write(q);
  muted = hidden;
  return new Promise((resolve) => {
    const done = (a) => { muted = false; if (hidden) rl.output.write('\n'); resolve(a); };
    if (lines.length) done(lines.shift()); else waiting = done;
  });
}

const id = (await ask('New login ID: ')).trim();
if (!id) { console.log('No ID entered - nothing changed.'); rl.close(); process.exit(1); }
const pw = await ask('New password (min 8 characters): ', true);
if (pw.length < 8) { console.log('Password too short - nothing changed.'); rl.close(); process.exit(1); }
const pw2 = await ask('Type the password again: ', true);
if (pw !== pw2) { console.log('Passwords do not match - nothing changed.'); rl.close(); process.exit(1); }

let src = fs.readFileSync(file, 'utf8');
src = src.replace(/export const LOGIN_HASH = '[0-9a-f]*';/, `export const LOGIN_HASH = '${loginHash(id, pw)}';`);
src = src.replace(/\/\/ Default login:.*\n/, `// Login ID: ${id}   (password set with Set-Login.bat on ${new Date().toISOString().slice(0, 10)})\n`);
src = src.replace(/\/\/ Login ID:.*\n/, `// Login ID: ${id}   (password set with Set-Login.bat on ${new Date().toISOString().slice(0, 10)})\n`);
fs.writeFileSync(file, src);
rl.close();
console.log(`\nDone. Login ID "${id}" and the new password are saved.`);
console.log('Run Start-Website.bat again (or rebuild) for the change to take effect.');
