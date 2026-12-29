import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  ariaLabelledBy: string;
  className?: string;
  children: React.ReactNode;
}

export function ModalDialog({
  open,
  onClose,
  ariaLabelledBy,
  className = '',
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={ariaLabelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className={`m-auto rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-0 shadow-xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto backdrop:bg-charcoal/50 animate-modal-enter ${className}`}
    >
      {children}
    </dialog>
  );
}

interface ModalCloseButtonProps {
  onClick: () => void;
  label: string;
}

export function ModalCloseButton({ onClick, label }: ModalCloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-variant transition-colors cursor-pointer"
    >
      <X className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
