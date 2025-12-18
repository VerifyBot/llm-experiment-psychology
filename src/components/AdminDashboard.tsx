import React, { useEffect, useState } from 'react';
import { fetchAllResults } from '../services/experimentService';
import { UserState } from '../types';

export const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<UserState[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const res = await fetchAllResults();
      setData(res as UserState[]);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <div className="p-8">Loading Experiment Data...</div>;

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Experiment Admin Panel</h1>
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-100 text-slate-800 uppercase font-bold">
            <tr>
              <th className="p-4">UID</th>
              <th className="p-4">Condition</th>
              <th className="p-4">Phase</th>
              <th className="p-4">Article</th>
              <th className="p-4">Words</th>
              <th className="p-4">Time (Editor)</th>
              <th className="p-4">AI Used?</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((row) => (
              <tr key={row.uid} className="hover:bg-slate-50">
                <td className="p-4 font-mono text-xs">{row.uid}</td>
                <td className="p-4">{row.conditionGroup}</td>
                <td className="p-4">
                   <span className={`px-2 py-1 rounded-full text-xs font-bold ${row.phase === 'COMPLETE' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                     {row.phase}
                   </span>
                </td>
                <td className="p-4 truncate max-w-[150px]">{row.articleId}</td>
                <td className="p-4">{row.taskData?.wordCount || '-'}</td>
                <td className="p-4">
                   {row.tabStats ? Math.round(row.tabStats.editor.totalTime / 1000) + 's' : '-'}
                </td>
                <td className="p-4">{row.tabStats && row.tabStats.ai.count > 0 ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};