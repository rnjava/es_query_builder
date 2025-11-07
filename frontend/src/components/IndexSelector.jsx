import React, { useState } from 'react';
import { listIndices } from '../api';

export default function IndexSelector({ cluster, onSelect }) {
  const [indices, setIndices] = useState([]);
  const [selected, setSelected] = useState([]);

  const loadIndices = async () => {
    const res = await listIndices(cluster);
    setIndices(res.data);
  };

  const toggleIndex = (index) => {
    const updated = selected.includes(index)
      ? selected.filter(i => i !== index)
      : [...selected, index];
    setSelected(updated);
    onSelect(updated);
  };

  return (
    <div className="my-4">
      <button onClick={loadIndices} className="bg-gray-200 px-3 py-1 rounded">Load Indices</button>
      <ul className="mt-2 max-h-40 overflow-y-auto border p-2">
        {indices.map(i => (
          <li key={i}>
            <label className="flex items-center">
              <input type="checkbox" checked={selected.includes(i)} onChange={() => toggleIndex(i)} />
              <span className="ml-2">{i}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
