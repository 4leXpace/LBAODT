import { getContent } from '../../lib/content';
export default function Page() {
  const items = getContent('news');
  return <><h1>📰 Actualités</h1>{items.map((n:any,i:number)=><div className="card" key={i}><h3>{n.title}</h3><p>{n.description}</p></div>)}</>;
}
