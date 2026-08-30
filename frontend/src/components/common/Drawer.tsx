import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  width?: string;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  width = 'max-w-xl'
}) => {
  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#261F33]/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div
          className={`w-screen ${width} bg-white border-l border-[#D8CBE5] shadow-2xl flex flex-col transform transition-transform ease-out duration-300 animate-slide-left`}
        >
          {/* Drawer Header */}
          <div className="p-6 sm:p-7 border-b border-[#D8CBE5] bg-[#F9F7FC]/80 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#261F33] tracking-tight">{title}</h3>
              {subtitle && (
                <p className="text-xs text-[#696077] mt-1 font-mono">{subtitle}</p>
              )}
            </div>
            <button
              onClick={onClose}
              aria-label="Close drawer"
              className="p-2 rounded-xl text-[#696077] hover:text-[#261F33] hover:bg-[#EEE4F9] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-7 space-y-6 scrollbar-thin">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
