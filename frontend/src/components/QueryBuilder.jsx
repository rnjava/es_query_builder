// import React from 'react';

// export default function QueryBuilder({ onChange }) {
//   const handleDSLChange = (e) => {
//     try {
//       const json = JSON.parse(e.target.value);
//       onChange(json);
//     } catch {
//       // ignore invalid JSON
//     }
//   };

//   return (
//     <div className="my-4">
//       <label className="font-semibold">Elasticsearch Query DSL</label>
//       <textarea className="border p-2 w-full h-40" defaultValue='{ "query": { "match_all": {} } }' onChange={handleDSLChange}></textarea>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
// import { listIndices } from '../api';

export default function QueryBuilder({ fields = [], onChange }) {
  console.log(fields)

  // fields.map(f => console.log(f.name));
              
      

  const [conditions, setConditions] = useState([
    { field: "", operator: "match", value: "" },
  ]);
  const [boolType, setBoolType] = useState("must"); // must, should, must_not

  const operators = [
    { value: "match", label: "Match" },
    { value: "term", label: "Exact Term" },
    { value: "wildcard", label: "Wildcard" },
    { value: "range", label: "Range (numeric/date)" },
  ];

  // Build Elasticsearch query DSL whenever conditions change
  useEffect(() => {
    const mustClauses = conditions
      .filter((c) => c.field && c.value)
      .map((c) => {
        if (c.operator === "range") {
          const [from, to] = c.value.split(",");
          return { range: { [c.field]: { gte: from.trim(), lte: to.trim() } } };
        }
        if (c.operator === "wildcard") {
          return { wildcard: { [c.field]: `*${c.value}*` } };
        }
        return { [c.operator]: { [c.field]: c.value } };
      });

    const query = { query: { bool: { [boolType]: mustClauses } } };
    onChange(query);
  }, [conditions, boolType, onChange]);

  const updateCondition = (index, key, value) => {
    const updated = [...conditions];
    updated[index][key] = value;
    setConditions(updated);
  };

  const addCondition = () => {
    setConditions([...conditions, { field: "", operator: "match", value: "" }]);
  };

  const removeCondition = (index) => {
    setConditions(conditions.filter((_, i) => i !== index));
  };

  return (
    <div className="my-4 border p-4 rounded-lg shadow-sm bg-white">
      <div className="flex justify-between items-center mb-2">
        <label className="font-semibold text-gray-700">
          Query Builder (GUI)
        </label>
        <select
          value={boolType}
          onChange={(e) => setBoolType(e.target.value)}
          className="border rounded p-1 text-sm"
        >
          <option value="must">Must (AND)</option>
          <option value="should">Should (OR)</option>
          <option value="must_not">Must Not (NOT)</option>
        </select>
      </div>

      {conditions.map((cond, i) => (
        <div key={i} className="flex space-x-2 mb-2 items-center">
          <input
            className="border p-2 flex-1 rounded"
            placeholder="Field (e.g. user.name)"
            value={cond.field}
            onChange={(e) => updateCondition(i, "field", e.target.value)}
          />

          {/* <select
            className="border p-2 flex-1 rounded"
            value={cond.field}
            onChange={(e) => updateCondition(i, "field", e.target.value)}
          >
            <option value="">Select field...</option>
            {fields.fields.forEach((f) => (
              <option key={f.name} value={f.name}>
                {f.name} ({f.type})
              </option>
            ))}
          </select> */}

          <select
            className="border p-2 rounded"
            value={cond.operator}
            onChange={(e) => updateCondition(i, "operator", e.target.value)}
          >
            {operators.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>
          <input
            className="border p-2 flex-1 rounded"
            placeholder={
              cond.operator === "range"
                ? "From, To"
                : "Value (e.g. error, john)"
            }
            value={cond.value}
            onChange={(e) => updateCondition(i, "value", e.target.value)}
          />
          <button
            onClick={() => removeCondition(i)}
            className="text-red-500 font-bold"
          >
            ✕
          </button>
        </div>
      ))}

      <button
        onClick={addCondition}
        className="mt-2 bg-gray-100 px-3 py-1 rounded text-sm border"
      >
        + Add Condition
      </button>

      <div className="mt-4">
        <label className="text-sm text-gray-500">Generated Query:</label>
        <pre className="bg-gray-50 border p-2 text-xs mt-1 overflow-x-auto">
          {JSON.stringify(
            {
              query: {
                bool: {
                  [boolType]: conditions
                    .filter((c) => c.field && c.value)
                    .map((c) =>
                      c.operator === "range"
                        ? {
                            range: {
                              [c.field]: {
                                gte: c.value.split(",")[0]?.trim(),
                                lte: c.value.split(",")[1]?.trim(),
                              },
                            },
                          }
                        : c.operator === "wildcard"
                        ? { wildcard: { [c.field]: `*${c.value}*` } }
                        : { [c.operator]: { [c.field]: c.value } }
                    ),
                },
              },
            },
            null,
            2
          )}
        </pre>
      </div>
    </div>
  );
}
