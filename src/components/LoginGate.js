'use client';
import { useEffect, useRef, useState } from 'react';
import { LOGIN_ENABLED, LOGIN_HASH, LOGIN_KEY } from '@/data/login';
import { loginHash } from '@/lib/sha256';
import { company } from '@/data/company';

// Runs before the page paints: unlocks straight away for a visitor who is already signed in,
// so they never see the login screen flash.
export const loginBootScript = `try{var k='${LOGIN_KEY}',h='${LOGIN_HASH}';if((localStorage.getItem(k)||sessionStorage.getItem(k))===h)document.documentElement.classList.add('nibl-auth')}catch(e){}`;

export function logout() {
  try { localStorage.removeItem(LOGIN_KEY); sessionStorage.removeItem(LOGIN_KEY); } catch {}
  document.documentElement.classList.remove('nibl-auth');
  window.scrollTo(0, 0);
}

export default function LoginGate() {
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const fails = useRef(0);
  const lockedUntil = useRef(0);
  const idRef = useRef(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains('nibl-auth')) idRef.current?.focus();
  }, []);

  if (!LOGIN_ENABLED) return null;

  function onSubmit(e) {
    e.preventDefault();
    const now = Date.now();
    if (now < lockedUntil.current) {
      setError(`Too many attempts. Try again in ${Math.ceil((lockedUntil.current - now) / 1000)} seconds.`);
      return;
    }
    setBusy(true);
    setTimeout(() => {
      if (loginHash(id, pw) === LOGIN_HASH) {
        try { (remember ? localStorage : sessionStorage).setItem(LOGIN_KEY, LOGIN_HASH); } catch {}
        fails.current = 0;
        setError(''); setPw('');
        document.documentElement.classList.add('nibl-auth');
        window.scrollTo(0, 0);
      } else {
        fails.current += 1;
        if (fails.current >= 5) { lockedUntil.current = Date.now() + 30000; fails.current = 0; setError('Too many attempts. Try again in 30 seconds.'); }
        else setError('Login ID or password is incorrect.');
        setPw('');
      }
      setBusy(false);
    }, 350);
  }

  return (
    <div className="login-screen" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <div className="login-art" aria-hidden="true">
        <img src="/images/hero.jpg" alt="" />
        <div className="login-art-text">
          <span className="login-eyebrow">NRB Industrial Bearings Limited</span>
          <p>NRB Industrial Bearings Limited is a leading manufacturer of ball and roller bearings for the industrial market.</p>
        </div>
      </div>
      <div className="login-panel">
        <form className="login-card" onSubmit={onSubmit} noValidate>
          <img className="login-logo" src="/images/reference/logo.jpg" alt="NRB Industrial Bearings" />
          <h1 id="login-title">Sign in</h1>
          <p className="login-sub">Enter your login ID and password to open the website.</p>

          <label htmlFor="login-id">Login ID</label>
          <input id="login-id" ref={idRef} value={id} onChange={(e) => setId(e.target.value)} autoComplete="username" autoCapitalize="none" spellCheck={false} required />

          <label htmlFor="login-pw">Password</label>
          <div className="login-pw">
            <input id="login-pw" type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" required />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? 'Hide' : 'Show'}</button>
          </div>

          <label className="login-remember">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Keep me signed in on this device
          </label>

          {error && <p className="login-error" role="alert">{error}</p>}

          <button className="login-btn" type="submit" disabled={busy || !id || !pw}>{busy ? 'Checking…' : 'Sign in'}</button>
          <p className="login-help">Need access? Contact <a href={`mailto:${company.email}`}>{company.email}</a></p>
        </form>
      </div>
    </div>
  );
}
