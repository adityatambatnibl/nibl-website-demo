import fs from 'node:fs';
import path from 'node:path';

// Build-time check: is this /public file actually in the project?
// Lets pages show "Request a copy" instead of a broken download link until the PDF is added.
export function publicFileExists(href) {
  if (!href || !href.startsWith('/')) return false;
  try { return fs.existsSync(path.join(process.cwd(), 'public', decodeURI(href))); } catch { return false; }
}
