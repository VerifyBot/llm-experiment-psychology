import React from 'react';

export const MobileBlocker: React.FC = () => {
  return (
    <div className="md:hidden fixed inset-0 z-50 bg-slate-900 text-white flex flex-col items-center justify-center p-8 text-center">
      <div className="text-6xl mb-6">💻</div>
      <h1 className="text-2xl font-bold mb-4">Desktop Required</h1>
      <p className="text-slate-300">
        This experiment requires a desktop or laptop computer to ensure the validity of the results. 
        Please open this link on a larger screen to proceed.
      </p>
    </div>
  );
};
