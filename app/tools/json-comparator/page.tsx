'use client';

import { useState } from 'react';
import ReactDiffViewer from 'react-diff-viewer-continued';

export default function JsonComparatorPage() {
  const [left, setLeft] = useState(`{
  "id": 1,
  "status": "pending"
}`);

  const [right, setRight] = useState(`{
  "id": 1,
  "status": "approved"
}`);

  const [error, setError] = useState<string | null>(null);
  const [formattedLeft, setFormattedLeft] = useState('');
  const [formattedRight, setFormattedRight] = useState('');
  const [showDiff, setShowDiff] = useState(false);

  const compare = () => {
    try {
      const parsedLeft = JSON.parse(left);
      const parsedRight = JSON.parse(right);

      const normalizedLeft = JSON.stringify(parsedLeft, null, 2);
      const normalizedRight = JSON.stringify(parsedRight, null, 2);

      setFormattedLeft(normalizedLeft);
      setFormattedRight(normalizedRight);
      setError(null);
      setShowDiff(true);
    } catch {
      setError('Au moins un des JSON est invalide.');
      setShowDiff(false);
    }
  };

  return (
    <div className="card">
      <h1>JSON Comparator</h1>

      <p>
        Comparez deux documents JSON avec un diff visuel coloré.
      </p>

      <div className="grid">
        <textarea
          rows={14}
          value={left}
          onChange={(e) => setLeft(e.target.value)}
          placeholder="JSON source"
        />
        <textarea
          rows={14}
          value={right}
          onChange={(e) => setRight(e.target.value)}
          placeholder="JSON cible"
        />
      </div>

<button className="btn-primary" onClick={compare}>
  Comparer
</button>

      {error && (
        <div style={{ color: '#dc2626', marginTop: '1rem' }}>
          {error}
        </div>
      )}

      {showDiff && (
        <div style={{ marginTop: '2rem' }}>
          <ReactDiffViewer
            oldValue={formattedLeft}
            newValue={formattedRight}
            splitView={true}
            showDiffOnly={false}
            useDarkTheme={false}
            styles={{
              variables: {
                light: {
                  addedBackground: '#dcfce7',
                  removedBackground: '#fee2e2',
                  addedColor: '#166534',
                  removedColor: '#991b1b',
                  wordAddedBackground: '#bbf7d0',
                  wordRemovedBackground: '#fecaca'
                }
              }
            }}
          />
        </div>
      )}
    </div>
  );
}
