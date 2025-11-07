import React, { useState } from 'react';
import ClusterForm from './components/ClusterForm';
import IndexSelector from './components/IndexSelector';
import QueryBuilder from './components/QueryBuilder';
import ExportButton from './components/ExportButton';
import FieldPopulate from './components/FieldPopulate';

export default function App() {
  const [cluster, setCluster] = useState(null);
  const [indices, setIndices] = useState([]);
  const [fields, setFields] = useState([]);

  const [query, setQuery] = useState({ query: { match_all: {} } });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Elasticsearch Exporter</h1>
      {!cluster ? (
        <ClusterForm onConnect={setCluster} />
      ) : (
        <>
          <IndexSelector cluster={cluster} onSelect={setIndices} />
          <FieldPopulate cluster={cluster} indices={indices} onClick={setFields} />
          <QueryBuilder fields={fields} onChange={setQuery} />
          <ExportButton cluster={cluster} indices={indices} query={query} />
        </>
      )}
    </div>
  );
}