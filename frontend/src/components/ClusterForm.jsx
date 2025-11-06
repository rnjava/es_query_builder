import React, { useState } from 'react';
import { connectCluster } from '../api';

export default function ClusterForm({ onConnect }) {
  const [form, setForm] = useState({ url: '', username: '', password: '', apiKey: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await connectCluster(form);
      if (res.data.success) onConnect(form);
    } catch (err) {
      setError(err.response?.data?.error || 'Connection failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input className="border p-2 w-full" placeholder="Cluster URL" value={form.url} onChange={e => setForm({...form, url: e.target.value})} />
      <input className="border p-2 w-full" placeholder="Username" value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
      <input className="border p-2 w-full" placeholder="Password" type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
      <input className="border p-2 w-full" placeholder="API Key (optional)" value={form.apiKey} onChange={e => setForm({...form, apiKey: e.target.value})} />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">Connect</button>
      {error && <div className="text-red-500">{error}</div>}
    </form>
  );
}