import React from 'react';
import { Link } from 'react-router-dom';
import { FiAlertTriangle, FiArrowLeft } from 'react-icons/fi';

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-12 relative overflow-hidden">
      {/* Decorative Blur Orb */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-rose-600/5 blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md glass p-8 rounded-2xl text-center relative z-10">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 shadow-lg shadow-rose-500/5">
            <FiAlertTriangle className="w-8 h-8" />
          </div>
        </div>

        <h2 className="text-2xl font-extrabold text-white tracking-tight">Access Denied</h2>
        <p className="text-slate-400 mt-3 text-sm leading-relaxed">
          You do not have the required permissions to view this resource. This area is restricted by role-based security configurations.
        </p>

        <div className="mt-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 hover:border-slate-700 font-semibold px-5 py-2.5 rounded-xl transition-all cursor-pointer text-sm"
          >
            <FiArrowLeft />
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
