import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  category?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  category,
  children,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-navy/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="bg-ivory text-navy w-full max-w-3xl rounded-lg shadow-2xl border border-gold/30 overflow-hidden transform transition-all duration-300 animate-in fade-in zoom-in-95 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-navy px-6 py-5 border-b border-navy-border flex items-start justify-between">
          <div>
            {category && (
              <span className="text-gold text-xs font-semibold uppercase tracking-widest block mb-1">
                {category}
              </span>
            )}
            <h3
              id="modal-title"
              className="text-xl sm:text-2xl font-serif font-bold text-ivory leading-snug"
            >
              {title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-ivory/70 hover:text-gold p-1.5 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {children}
        </div>

        {/* Modal Footer */}
        <div className="bg-ivory-dark/40 px-6 py-4 border-t border-slate-muted/20 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold uppercase tracking-wider bg-navy text-ivory rounded hover:bg-navy-surface transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
