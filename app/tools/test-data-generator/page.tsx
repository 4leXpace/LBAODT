'use client';
import { useState } from 'react';
export default function Page() {
  const [out,setOut]=useState('');
  return <div className="card"><h1>Test Data Generator</h1>
    <button className="btn-primary" onClick={()=>{
      const rows = Array.from({length:5}, (_,i)=>({id:i+1,email:`user${i+1}@example.com`}));
      setOut(JSON.stringify(rows,null,2));
    }}>Générer</button>
    <pre>{out}</pre>
  </div>;
}
