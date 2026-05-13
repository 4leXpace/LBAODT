'use client';
import { useState } from 'react';
export default function Page() {
  const [input,setInput]=useState('#submit');
  const [out,setOut]=useState('');
  return <div className="card"><h1>Selector Converter</h1>
    <textarea rows={6} value={input} onChange={e=>setInput(e.target.value)} />
    <button className="btn-primary" onClick={()=>{
      setOut(`Playwright: page.locator("${input}")\nCypress: cy.get("${input}")\nXPath: //*[@id='submit']`);
    }}>Convertir</button>
    <pre>{out}</pre>
  </div>;
}
