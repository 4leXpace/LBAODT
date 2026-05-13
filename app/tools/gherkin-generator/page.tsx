'use client';
import { useState } from 'react';
export default function Page() {
  const [input,setInput]=useState('Given j\'ai "50" euros');
  const [out,setOut]=useState('');
  return <div className="card"><h1>Gherkin Generator</h1>
    <textarea rows={6} value={input} onChange={e=>setInput(e.target.value)} />
    <button className="btn-primary" onClick={()=>{
      const pattern = input.replace(/"[^"]*"/g, '{string}');
      setOut(`@given("${pattern}")\ndef step_impl(string):\n    pass`);
    }}>Générer</button>
    <pre>{out}</pre>
  </div>;
}
