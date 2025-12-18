import React, { useEffect, useState } from 'react';
import { fetchAllResults } from '../services/experimentService';
import { UserState } from '../types';

export const AdminDashboard: React.FC = () => {
  const [data, setData] = useState<UserState[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const res = await fetchAllResults();
      setData(res as UserState[]);
      setLoading(false);
    };
    load();
  }, []);

  const exportToCSV = () => {
    const headers = ['UID', 'Condition', 'Familiarity', 'Article ID', 'Word Count', 'Article Swaps', 'AI Swaps', 'Editor Swaps', 'Article Time (s)', 'AI Time (s)', 'Editor Time (s)', 'Completed At'];
    const rows = data.map(row => [
      row.uid,
      row.conditionGroup,
      row.aiFamiliarity,
      row.articleId,
      row.taskData?.wordCount || 0,
      row.tabStats?.article.count || 0,
      row.tabStats?.ai.count || 0,
      row.tabStats?.editor.count || 0,
      Math.round((row.tabStats?.article.totalTime || 0) / 1000),
      Math.round((row.tabStats?.ai.totalTime || 0) / 1000),
      Math.round((row.tabStats?.editor.totalTime || 0) / 1000),
      row.completedAt || ''
    ]);

    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `experiment_results_${Date.now()}.csv`;
    a.click();
  };

  if (loading) return <div className="p-8">Loading Experiment Data...</div>;

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Experiment Admin Panel</h1>
            <p className="text-slate-600 mt-1">Total Completed Sessions: {data.length}</p>
          </div>
          <button
            onClick={exportToCSV}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition"
          >
            Export to CSV
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="p-4 font-bold">UID</th>
                  <th className="p-4 font-bold">Condition</th>
                  <th className="p-4 font-bold">Familiarity</th>
                  <th className="p-4 font-bold">Article</th>
                  <th className="p-4 font-bold">Words</th>
                  <th className="p-4 font-bold">Tab Swaps</th>
                  <th className="p-4 font-bold">Time Distribution</th>
                  <th className="p-4 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((row) => (
                  <React.Fragment key={row.uid}>
                    <tr className="hover:bg-slate-50 transition">
                      <td className="p-4 font-mono text-xs">{row.uid.slice(0, 8)}...</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${row.conditionGroup === 'no_ai' ? 'bg-gray-100 text-gray-700' :
                            row.conditionGroup === 'automated_ai' ? 'bg-blue-100 text-blue-700' :
                              'bg-purple-100 text-purple-700'
                          }`}>
                          {row.conditionGroup}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${row.aiFamiliarity === 'familiar' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                          }`}>
                          {row.aiFamiliarity}
                        </span>
                      </td>
                      <td className="p-4 font-mono text-xs">{row.articleId}</td>
                      <td className="p-4 font-semibold">{row.taskData?.wordCount || '-'}</td>
                      <td className="p-4">
                        <div className="text-xs space-y-1">
                          <div>📄 {row.tabStats?.article.count || 0}</div>
                          <div>🤖 {row.tabStats?.ai.count || 0}</div>
                          <div>📝 {row.tabStats?.editor.count || 0}</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="text-xs space-y-1">
                          <div>📄 {Math.round((row.tabStats?.article.totalTime || 0) / 1000)}s</div>
                          <div>🤖 {Math.round((row.tabStats?.ai.totalTime || 0) / 1000)}s</div>
                          <div>📝 {Math.round((row.tabStats?.editor.totalTime || 0) / 1000)}s</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => setExpandedRow(expandedRow === row.uid ? null : row.uid)}
                          className="text-blue-600 hover:text-blue-800 font-semibold text-xs"
                        >
                          {expandedRow === row.uid ? 'Hide Details' : 'Show Details'}
                        </button>
                      </td>
                    </tr>
                    {expandedRow === row.uid && (
                      <tr>
                        <td colSpan={8} className="p-6 bg-slate-50">
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-bold text-slate-700 mb-2">Final Summary</h4>
                              <div className="bg-white p-4 rounded-lg border border-slate-200 text-sm max-h-40 overflow-y-auto">
                                {row.taskData?.finalText || 'No summary submitted'}
                              </div>
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-700 mb-2">Survey Responses</h4>
                              <div className="bg-white p-4 rounded-lg border border-slate-200 text-xs max-h-40 overflow-y-auto">
                                <div className="mb-2">
                                  <strong>Pre-Survey:</strong> {row.preSurveyData ? Object.keys(row.preSurveyData).length + ' responses' : 'N/A'}
                                </div>
                                <div>
                                  <strong>Post-Survey:</strong> {row.postSurveyData ? Object.keys(row.postSurveyData).length + ' responses' : 'N/A'}
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};