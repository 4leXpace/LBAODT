import { getContent } from '../../lib/content';
export default function Page() {
  const guides = getContent('guides');
  return <><h1>📚 Guides</h1>{guides.map((g:any,i:number)=><div className="card" key={i}><h3>{g.title}</h3><p>{g.description}</p></div>)}</>;
}
