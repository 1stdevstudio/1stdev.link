import React from 'react';
import { Info } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="toast on" role="status" aria-live="polite">
      <Info size={18} strokeWidth={2} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
};
