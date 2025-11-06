import React from 'react';
import { exportCSV } from '../api';

export default function ExportButton({ cluster, indices, query }) {
  const handleExport = async () => {
    const data = { ...cluster, indices, query };
    const res = await exportCSV(data);
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'export.csv');
    document.body.appendChild(link);
    link.click();
  };

  return (
    <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={handleExport}>
      Export to CSV
    </button>
  );
}