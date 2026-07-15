import React, { createContext, useState, useCallback, useContext } from 'react';
import { FiCheckCircle, FiXCircle, FiInfo, FiAlertCircle } from 'react-icons/fi';

const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prevToasts) => [...prevToasts, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {/* Toast Container */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4 sm:px-0">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

const ToastItem = ({ toast, onClose }) => {
  const { message, type } = toast;

  const config = {
    success: {
      bg: 'bg-emerald-950/90 border-emerald-500/30 text-emerald-400',
      icon: <FiCheckCircle className="w-5 h-5 flex-shrink-0 text-emerald-400" />,
      glow: 'shadow-[0_0_15px_rgba(16,185,129,0.15)]',
    },
    error: {
      bg: 'bg-rose-950/90 border-rose-500/30 text-rose-400',
      icon: <FiXCircle className="w-5 h-5 flex-shrink-0 text-rose-400" />,
      glow: 'shadow-[0_0_15px_rgba(244,63,94,0.15)]',
    },
    info: {
      bg: 'bg-sky-950/90 border-sky-500/30 text-sky-400',
      icon: <FiInfo className="w-5 h-5 flex-shrink-0 text-sky-400" />,
      glow: 'shadow-[0_0_15px_rgba(14,165,233,0.15)]',
    },
    warning: {
      bg: 'bg-amber-950/90 border-amber-500/30 text-amber-400',
      icon: <FiAlertCircle className="w-5 h-5 flex-shrink-0 text-amber-400" />,
      glow: 'shadow-[0_0_15px_rgba(245,158,11,0.15)]',
    },
  }[type] || {
    bg: 'bg-slate-900/90 border-slate-700/30 text-slate-200',
    icon: <FiInfo className="w-5 h-5 flex-shrink-0 text-slate-200" />,
    glow: '',
  };

  return (
    <div
      className={`flex items-start sm:items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-md pointer-events-auto transition-all duration-300 transform translate-y-0 animate-slide-in ${config.bg} ${config.glow}`}
      role="alert"
    >
      {config.icon}
      <span className="text-sm font-medium pr-2 break-words flex-grow">{message}</span>
      <button
        onClick={onClose}
        className="ml-auto p-1 rounded-lg hover:bg-white/10 transition-colors focus:outline-none flex-shrink-0"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};
