import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ERA_FILTERS,
  FILMS,
  HERO_POSTER_URL,
  type EraId,
  type FilmItem,
  type ViewId,
} from '../data/tarakverseData';
import { PosterImage } from './PosterImage';
import { RoleNotesModal } from './RoleNotesModal';

interface FilmographyViewProps {
  onNavigate: (view: ViewId) => void;
}

export function FilmographyView({ onNavigate }: FilmographyViewProps) {
  const [selectedEra, setSelectedEra] = useState<EraId>('all');
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);
  const filmGridRef = useRef<HTMLElement | null>(null);

  const visibleFilms =
    selectedEra === 'all'
      ? FILMS
      : FILMS.filter((film) => film.era === selectedEra);

  const handleJumpPanIndia = () => {
    setSelectedEra('pan-india');
    filmGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Bento Spotlight Hero */}
      <section
        aria-label="Filmography spotlight"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        <div className="lg:col-span-7 bg-light-surface-container-low rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md whitespace-nowrap shrink-0"
              >
                25+ YEARS OF CINEMA
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                2001 — 2027
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              THE TARAK ARCHIVE
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              From classical Kuchipudi discipline to global Komaram Bheem fury. Scrub through every era, iconic dialogue, and box-office milestone.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={handleJumpPanIndia}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              Explore Pan-India Era
            </button>
            <button
              type="button"
              onClick={() => onNavigate('release-tracker')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              Track Dragon (2027)
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-light-surface-container rounded-xl p-gutter-md flex flex-col justify-between gap-gutter-md">
          <PosterImage
            src={HERO_POSTER_URL}
            alt="Bold editorial poster illustration of Jr. NTR in dramatic amber and crimson lighting"
            title="THE TARAK ARCHIVE"
            subtitle="2001 — 2027 · 30+ FEATURE FILMS"
            eager
            className="w-full h-64 lg:h-72 object-cover rounded-lg"
          />
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-sm">
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface">
                30+ Feature Films
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                4× Nandi · 2× Filmfare South · Critics’ Choice Nominee
              </span>
            </div>
            <span className="font-mono text-mono-sm text-light-primary tabular-nums whitespace-nowrap shrink-0">
              HYD → GLOBAL
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Era Timeline Scrubber */}
      <section aria-label="Era filter" className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Scrub by Era
          </h2>
          <span
            id="era-count-label"
            className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums"
          >
            Showing {visibleFilms.length}{' '}
            {visibleFilms.length === 1 ? 'iconic film' : 'iconic films'}
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Era filters"
        >
          {ERA_FILTERS.map((era) => {
            const active = selectedEra === era.id;
            return (
              <button
                key={era.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedEra(era.id)}
                className={`inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-variant'
                }`}
              >
                {era.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Asymmetric Filmography Bento Grid */}
      <section
        ref={filmGridRef}
        aria-label="Filmography archive"
        id="film-grid"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
      >
        {visibleFilms.map((film) => {
          const cardBgClass =
            film.cardBgVariant === 'low'
              ? 'bg-light-surface-container-low'
              : 'bg-light-surface-container';
          const btnBgClass =
            film.buttonBgVariant === 'high'
              ? 'bg-light-surface-container-high'
              : 'bg-light-surface-container-lowest';
          const metaColorClass =
            film.metaColor === 'secondary'
              ? 'text-light-secondary'
              : 'text-light-primary';

          return (
            <article
              key={film.id}
              className={`flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg ${cardBgClass} text-light-on-surface ${
                film.colSpanTwo ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex flex-col gap-gutter-md">
                {film.imageUrl ? (
                  <>
                    <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-gutter-xs">
                        <span
                          className={`font-mono text-mono-sm ${metaColorClass} tabular-nums`}
                        >
                          {film.metaLine}
                        </span>
                        <h3
                          className={`font-headline ${
                            film.colSpanTwo ? 'text-headline-md' : 'text-headline-sm'
                          } text-light-on-surface`}
                        >
                          {film.title}
                        </h3>
                      </div>
                      {film.badge && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md whitespace-nowrap shrink-0">
                          {film.badge}
                        </span>
                      )}
                    </header>
                    <PosterImage
                      src={film.imageUrl}
                      alt={film.imageAlt ?? film.title}
                      title={film.title}
                      subtitle={film.metaLine}
                      className={`w-full ${
                        film.imageHeightClass ?? 'h-44'
                      } object-cover rounded-md`}
                    />
                  </>
                ) : (
                  <div className="flex flex-col gap-gutter-sm">
                    <span
                      className={`font-mono text-mono-sm ${metaColorClass} tabular-nums`}
                    >
                      {film.metaLine}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {film.title}
                    </h3>
                  </div>
                )}

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {film.summary}
                </p>
              </div>

              <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm">
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {film.footerTag}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveFilm(film)}
                  className={`inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full ${btnBgClass} hover:bg-light-surface-variant text-light-on-surface font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer`}
                >
                  <span>Open Role Notes</span>
                  {film.showArrow && (
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </footer>
            </article>
          );
        })}
      </section>

      <RoleNotesModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </>
  );
}
