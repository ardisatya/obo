import { useLanguage } from './language';
import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import './study.css';

export default function StudyDialog({ title, children, onClose, wide = false, className = '', returnFocus, busy = false }: { title: string; children: ReactNode; onClose: () => void; wide?: boolean; className?: string; returnFocus?:HTMLElement|null; busy?:boolean }) {
  const { t } = useLanguage();
  const root = useRef<HTMLElement>(null);
  const close = useRef(onClose); close.current = () => { if (!busy) onClose(); };
  useEffect(() => {
    const previous = returnFocus ?? document.activeElement as HTMLElement | null;
    const element = root.current!;
    const focusable = () => Array.from(element.querySelectorAll<HTMLElement>('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),[href],[tabindex="0"]')).filter(node => node.getClientRects().length > 0);
    (element.querySelector<HTMLElement>('input:not(:disabled),textarea:not(:disabled),select:not(:disabled)') ?? focusable()[0] ?? element).focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); close.current(); }
      if (event.key === 'Tab') { const nodes = focusable(), first = nodes[0], last = nodes[nodes.length - 1]; if (!first) { event.preventDefault(); return; } if (event.shiftKey && (document.activeElement === first || !element.contains(document.activeElement))) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && (document.activeElement === last || !element.contains(document.activeElement))) { event.preventDefault(); first.focus(); } }
    };
    document.addEventListener('keydown', key, true);
    return () => { document.removeEventListener('keydown', key, true); previous?.isConnected && previous.focus(); };
  }, []);
  return <div className="study-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) close.current(); }}><section ref={root} className={`study-dialog${wide ? ' study-dialog-wide' : ''} ${className}`} role="dialog" aria-modal="true" aria-label={title} aria-busy={busy||undefined} tabIndex={-1}><header><h2>{title}</h2><button className="icon-button" disabled={busy} aria-label={t(`Tutup ${title}`, `Close ${title}`)} onClick={()=>close.current()}><X size={20}/></button></header>{children}</section></div>;
}

