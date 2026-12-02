'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export function Modal({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('input,select,textarea,button')?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); previous?.focus(); };
  }, [onClose]);
  return (
    <div className="ad-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="ad-modal" role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <header><h2>{title}</h2><button type="button" onClick={onClose} aria-label="Close dialog"><X aria-hidden="true" /></button></header>
        <div className="ad-modal-body">{children}</div>
        {footer && <footer>{footer}</footer>}
      </div>
    </div>
  );
}

export function Confirm({ title, message, confirmLabel = 'Delete', onConfirm, onClose }: { title: string; message: string; confirmLabel?: string; onConfirm: () => void; onClose: () => void }) {
  return (
    <Modal title={title} onClose={onClose} footer={<><button type="button" className="ad-btn" onClick={onClose}>Cancel</button><button type="button" className="ad-btn ad-btn-danger" onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</button></>}>
      <p>{message}</p>
    </Modal>
  );
}

const TONES: Record<string, string> = { active: 'good', delivered: 'good', paid: 'good', ok: 'good', new: 'info', shipped: 'info', packed: 'info', published: 'good', draft: 'warn', processing: 'warn', pending: 'warn', low: 'warn', inactive: 'mute', archived: 'mute', cancelled: 'bad', refunded: 'bad', out: 'bad' };
export function Pill({ value, label }: { value: string; label?: string }) { return <span className={`ad-pill ad-pill-${TONES[value] || 'mute'}`}>{label || value}</span>; }

export function Field({ label, error, children, hint }: { label: string; error?: string; hint?: string; children: ReactNode }) {
  return <label className={`ad-field ${error ? 'has-error' : ''}`}><span>{label}</span>{children}{hint && !error && <small>{hint}</small>}{error && <small role="alert">{error}</small>}</label>;
}

export function Empty({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return <div className="ad-empty"><b>{title}</b><span>{text}</span>{action}</div>;
}
