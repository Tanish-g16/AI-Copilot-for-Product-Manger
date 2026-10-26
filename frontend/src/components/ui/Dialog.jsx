import React, { useEffect, useRef } from 'react';
import { cn } from '../../utils/cn';
import { X } from 'lucide-react';

export function Dialog({
  isOpen,
  onClose,
  title,
  description,
  children,
  className,
  maxWidth = 'max-w-lg',
}) {
  const dialogRef=useRef(null);
  useEffect(() => {
    const handleKeyDown = (e) => {
      if(e.key==='Tab' && isOpen) {
        const nodes=dialogRef.current?.querySelectorAll('button:not([disabled]),input:not([disabled]),select,textarea,a[href],[tabindex="0"]');
        if(nodes?.length) {const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    const previous=document.activeElement;
    if (isOpen) {
      dialogRef.current?.querySelector('button,input,textarea,select')?.focus();
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      if(isOpen)previous?.focus();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog card */}
      <div
        ref={dialogRef}
        aria-label={title || "Dialog"}
        role="dialog"
        aria-modal="true"
        className={cn(
          'relative w-full bg-surface border border-border-base rounded-2xl shadow-xl z-10 transition-all duration-200 my-auto animate-in fade-in zoom-in-95',
          maxWidth,
          className
        )}
      >
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-border-base/70">
          <div>
            {title && <h2 className="text-lg font-semibold text-text-main tracking-tight">{title}</h2>}
            {description && <p className="text-xs text-text-muted mt-1 leading-relaxed">{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-text-muted hover:text-text-main p-1.5 rounded-lg hover:bg-surface-elevated transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default Dialog;
