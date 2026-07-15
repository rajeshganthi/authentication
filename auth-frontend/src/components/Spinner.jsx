import React from 'react';

const Spinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="relative flex items-center justify-center">
        {/* Glow effect */}
        <div className="absolute w-24 h-24 rounded-full bg-violet-600/30 blur-xl animate-pulse"></div>
        {/* Spinner circle */}
        <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-violet-500 animate-spin"></div>
      </div>
    </div>
  );
};

export default Spinner;
