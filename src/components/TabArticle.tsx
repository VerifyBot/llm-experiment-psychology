import React, { useRef, useEffect } from 'react';
import { ArticleData } from '../types';

interface TabArticleProps {
  article: ArticleData;
  onScrollProgress?: (percentage: number) => void;
}

export const TabArticle: React.FC<TabArticleProps> = ({ article, onScrollProgress }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const maxScrollRef = useRef(0);

  const handleScroll = () => {
    if (!scrollRef.current || !onScrollProgress) return;

    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;

    // Calculate scroll percentage
    // scrollTop + clientHeight = current bottom position
    // scrollHeight = total height
    const currentScroll = scrollTop + clientHeight;
    const progress = Math.round((currentScroll / scrollHeight) * 100);

    // Track max scroll to avoid noise if scrolling up
    if (progress > maxScrollRef.current) {
      maxScrollRef.current = progress;

      // Check thresholds
      if (progress >= 25 && progress < 50) onScrollProgress(25);
      if (progress >= 50 && progress < 75) onScrollProgress(50);
      if (progress >= 75 && progress < 99) onScrollProgress(75); // < 99 bc 100 is tricky
      if (progress >= 99) onScrollProgress(100);
    }
  };

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      className="h-full bg-white rounded-b-xl shadow-sm border border-slate-200 p-8 overflow-y-auto"
    >
      <div className="max-w-3xl mx-auto prose prose-slate">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">{article.title}</h2>
        <div className="text-lg leading-relaxed text-slate-700 whitespace-pre-wrap pb-20">
          {article.content}
        </div>
      </div>
    </div>
  );
};