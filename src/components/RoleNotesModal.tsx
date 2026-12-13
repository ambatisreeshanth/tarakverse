import { useEffect } from 'react';
import { X, Award, Sparkles } from 'lucide-react';
import type { FilmItem } from '../data/tarakverseData';

interface RoleNotesModalProps {
  film: FilmItem | null;
  onClose: () => void;
}

export function RoleNotesModal({ film, onClose }: RoleNotesModalProps) {
  useEffect(() => {
    if (!film) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [film, onClose]);

  if (!film) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/55 backdrop-blur-[2px] flex items-center justify-center p-gutter-lg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container-lowest rounded-xl p-gutter-xl max-w-lg w-full flex flex-col gap-gutter-md shadow-xl border border-light-outline-variant/60">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-primary tabular-nums">
              {film.modalMeta}
            </span>
            <h3
              id="modal-title"
              className="font-headline text-headline-md text-light-on-surface text-balance"
            >
              {film.modalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close role notes"
            className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-light-surface-container hover:bg-light-surface-variant text-light-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          {film.modalDesc}
        </p>

        <div className="p-gutter-md rounded-lg bg-light-surface-container-low">
          <span className="font-label text-label-md text-light-primary block mb-1">
            GEN Z FANDOM NOTE
          </span>
          <p className="font-body text-body-md text-light-on-surface text-pretty">
            {film.modalTrivia}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-1">
          <div className="p-3 rounded-lg bg-light-surface-container/60 flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-light-on-surface-variant inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
              SIGNATURE MOMENT
            </span>
            <span className="font-body text-body-sm text-light-on-surface">
              {film.signatureMoment}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-light-surface-container/60 flex flex-col gap-1">
            <span className="font-mono text-mono-sm text-light-on-surface-variant inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
              RECOGNITION
            </span>
            <span className="font-body text-body-sm text-light-on-surface">
              {film.accolade}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
