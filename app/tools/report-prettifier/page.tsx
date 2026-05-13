'use client';
import { useState } from 'react';
export default function Page() {
  const [input,setInput]=useState('');
  return <div className="card"><h1>Report Prettifier</h1>
    <textarea rows={12} value={input} onChange={e=>setInput(e.target.value)} />
    <pre>{input ? `Rapport chargé (${input.length} caractères)` : 'Aucun rapport'}</pre>
  </div>;
}
