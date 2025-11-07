import React, { useState } from 'react';
import { listFields } from '../api';

export default function FieldPopulate({ cluster, indices, onClick }) {
  const [fields, setFields] = useState([]);

  const loadFields = async () => {
    const data = { ...cluster, index:indices };
    const res = await listFields(data);
    // console.log(JSON.stringify(res.data))
    
    setFields(JSON.stringify(res.data));
    onClick(JSON.stringify(res.data))
  };


  return (
    <div className="my-4">
      <button onClick={loadFields} className="bg-gray-200 px-3 py-1 rounded">Load Fields</button>
    </div>
  );
}
