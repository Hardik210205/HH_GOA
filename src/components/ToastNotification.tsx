import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'info' | 'success' | 'warning';
  onClose: () => void;
}

export const ToastNotification: React.FC<ToastProps> = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 6000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast-notification toast-${type}`}>
      {type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#F4C21A] shrink-0" />}
      {type === 'warning' && <AlertCircle className="w-5 h-5 text-[#EC1868] shrink-0" />}
      {type === 'info' && <Info className="w-5 h-5 text-[#F4C21A] shrink-0" />}

      <span className="text-xs font-bold flex-1">{message}</span>

      <button onClick={onClose} className="p-1 hover:opacity-70">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
