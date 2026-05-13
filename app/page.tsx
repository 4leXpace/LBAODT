import Link from 'next/link';
const tools = [
  ['JSON Comparator','json-comparator'],
  ['Test Data Generator','test-data-generator'],
  ['Selector Converter','selector-converter'],
  ['Gherkin Generator','gherkin-generator'],
  ['Report Prettifier','report-prettifier']
];
export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>La Boîte à Outils du Testeur</h1>
        <p>Des outils pratiques pour les QA et automaticiens.</p>
      </section>
      <div className="grid">
        {tools.map(([title, slug]) => (
          <Link key={slug} href={`/tools/${slug}`}>
            <div className="card">
              <h3>{title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
