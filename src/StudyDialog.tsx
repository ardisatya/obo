import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from './language';

type Props = {
  title: string;
  wide?: boolean;
  className?: string;
  busy?: boolean;
  onClose: () => void;
  children: ReactNode;
};

export default function StudyDialog({ title, wide, className, busy, onClose, children }: Props) {
  const { t } = useLanguage();
  return (
    <div className="obo-dialog-backdrop" role="presentation" onClick={() => !busy && onClose()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`obo-dialog${wide ? ' is-wide' : ''}${className ? ` ${className}` : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="obo-dialog-header">
          <h2>{title}</h2>
          <button type="button" className="icon-button" disabled={busy} aria-label={t('Tutup', 'Close')} onClick={onClose}>
            <X size={18} />
          </button>
        </header>
        <div className="obo-dialog-body">{children}</div>
      </div>
    </div>
  );
}
