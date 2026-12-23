// ─────────────────────────────────────────────────────────────
// Website login. Change the ID / password by double-clicking
// Set-Login.bat in the project folder (it rewrites this file).
// Only a scrambled code (hash) of the ID + password is stored here.
//
// NOTE: this is a front-end login for a demo / preview. The site is
// plain HTML with no server, so a technical person can still get past
// it. Don't put secret documents behind it.
// ─────────────────────────────────────────────────────────────

// false = no login, the site opens for everyone (use this when going live publicly)
export const LOGIN_ENABLED = true;

// Login ID: Aditya@nibl   (password set with Set-Login.bat on 2026-12-23)
export const LOGIN_HASH = 'ff021bc10cf253d48be9c1ed50e545403b5f0d98a70569eaef31cc95b62dad90';

// Storage key for "stay signed in"
export const LOGIN_KEY = 'nibl-login';
