'use client';

import { useState } from 'react';

interface CopyButtonProps {
  text: string;
  label?: string;
  variant?: 'dark' | 'light';
}

export default function CopyButton({
  text,
  label = 'コピー',
  variant = 'dark',
}: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.createElement('textarea');
        el.value = text;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setStatus('copied');
    } catch {
      setStatus('error');
    } finally {
      window.setTimeout(() => setStatus('idle'), 1800);
    }
  };

  const baseClass =
    variant === 'dark'
      ? status === 'copied'
        ? 'border-lime-300/60 bg-lime-300 text-[#04070F]'
        : status === 'error'
          ? 'border-red-400/50 bg-red-950/60 text-red-200'
          : 'border-white/20 bg-white/10 text-slate-100 hover:border-sky-400/70 hover:bg-sky-400/20'
      : status === 'copied'
        ? 'border-[#0A0A0C] bg-[#0A0A0C] text-[#D9F99D]'
        : status === 'error'
          ? 'border-red-300 bg-red-50 text-red-700'
          : 'border-neutral-300 bg-white text-[#0F172A] hover:border-[#0A0A0C] hover:bg-neutral-50';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`shrink-0 rounded-lg border px-3 py-1 text-xs font-bold transition ${baseClass}`}
    >
      {status === 'copied'
        ? '✓ コピー完了'
        : status === 'error'
          ? '失敗'
          : label}
    </button>
  );
}