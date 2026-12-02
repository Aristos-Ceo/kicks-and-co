'use client';
import type { ReactNode } from 'react';
type ServerFormAction = (formData: FormData) => void | Promise<void>;
export default function ConfirmActionForm({ action, children, className, confirmMessage }: { action: ServerFormAction; children: ReactNode; className?: string; confirmMessage: string }) {
  return <form action={action} className={className} onSubmit={event => { if (!window.confirm(confirmMessage)) event.preventDefault(); }}>{children}</form>;
}
