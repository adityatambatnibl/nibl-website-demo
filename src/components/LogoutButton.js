'use client';
import { LOGIN_ENABLED } from '@/data/login';
import { logout } from './LoginGate';

export default function LogoutButton({ className = '' }) {
  if (!LOGIN_ENABLED) return null;
  return <button type="button" className={`logout-btn ${className}`} onClick={logout}>Log out</button>;
}
