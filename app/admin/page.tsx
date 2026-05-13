'use client';
import { useState } from 'react';
export default function Page() {
  const [title,setTitle]=useState('');
  const [content,setContent]=useState('');
  const mdx = `---\ntitle: "${title}"\ndescription: "${content.slice(0,100)}"\n---\n\n${content}`;
  return <div className="card"><h1>🔐 Admin</h1>
    <input placeholder="Titre" value={title} onChange={e=>setTitle(e.target.value)} />
    <textarea rows={10} value={content} onChange={e=>setContent(e.target.value)} />
    <pre>{mdx}</pre>
  </div>;
}
