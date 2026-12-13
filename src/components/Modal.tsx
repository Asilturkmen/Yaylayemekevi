import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { t } from '../i18n';

interface Props {
  label: string;
  close: () => void;
  className: string;
  children: ReactNode;
  onArrow?: (delta: number) => void;
}

export default function Modal({ label, close, className, children, onArrow }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} aria-label={label} className={className}
      onCancel={close} onClick={event => { if (event.target === ref.current) close(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') onArrow?.(-1);
        if (event.key === 'ArrowRight') onArrow?.(1);
      }}>
      <div className="modal-content">
        <button className="circle close" aria-label={t.nav.close} onClick={close}><X /></button>
        {children}
      </div>
    </dialog>
  );
}
