'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function QuickFind() {
  const router = useRouter();
  const [bore, setBore] = useState('');
  const [od, setOd] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (bore) q.set('bore', bore);
    if (od) q.set('od', od);
    router.push(`/products/${q.toString() ? `?${q}` : ''}`);
  };
  return (
    <form className="quick" onSubmit={submit}>
      <div><label htmlFor="qb">Shaft / bore (mm)</label><input id="qb" type="number" min="1" placeholder="e.g. 40" value={bore} onChange={(e) => setBore(e.target.value)} /></div>
      <div><label htmlFor="qo">Housing / OD (mm)</label><input id="qo" type="number" min="1" placeholder="optional" value={od} onChange={(e) => setOd(e.target.value)} /></div>
      <button className="btn" type="submit">Find bearings</button>
    </form>
  );
}
