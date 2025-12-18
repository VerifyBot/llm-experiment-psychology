import React from 'react';
import { ARTICLE_CONTENT } from '../constants';

export const TabArticle: React.FC = () => {
  return (
    <div className="h-full bg-white rounded-b-xl shadow-sm border border-slate-200 p-8 overflow-y-auto">
      <div className="max-w-3xl mx-auto prose prose-slate">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Source Material</h2>
        <div className="text-lg leading-relaxed text-slate-700 whitespace-pre-wrap">
          {ARTICLE_CONTENT.trim()}
        </div>
      </div>
    </div>
  );
};
