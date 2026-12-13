import { useEffect, useState } from 'react';
import { Bell, Check, Clapperboard, Film } from 'lucide-react';
import { TRACKED_RELEASES } from '../data/tarakverseData';

const STORAGE_ALERTS_KEY = 'tarakverse_release_alerts_v1';

export function ReleaseTrackerView() {
  const [alertIds, setAlertIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ALERTS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['dragon-2027'];
    } catch {
      return ['dragon-2027'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ALERTS_KEY, JSON.stringify(alertIds));
    } catch {
      // Ignore storage errors
    }
  }, [alertIds]);

  const toggleAlert = (id: string) => {
    setAlertIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const featuredRelease = TRACKED_RELEASES[0];
  const isFeaturedTracked = alertIds.includes(featuredRelease.id);

  return (
    <>
      {/* Release Tracker Hero Spotlight: Dragon (2027) */}
      <section
        aria-label="Upcoming flagship release"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        <div className="lg:col-span-8 bg-light-surface-container-low rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md whitespace-nowrap shrink-0">
                {featuredRelease.status}
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {featuredRelease.codeName}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              DRAGON ({featuredRelease.year})
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {featuredRelease.synopsis}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              aria-pressed={isFeaturedTracked}
              onClick={() => toggleAlert(featuredRelease.id)}
              className={`inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                isFeaturedTracked
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'bg-light-primary text-light-on-primary'
              }`}
            >
              {isFeaturedTracked ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Bell className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {isFeaturedTracked
                  ? 'Tracking Dragon Alerts'
                  : 'Track Dragon (2027)'}
              </span>
            </button>

            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {featuredRelease.targetWindow}
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 bg-light-surface-container rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-primary">
              PRODUCTION PROGRESS
            </span>
            <div className="flex items-baseline justify-between">
              <span className="font-display text-display-md text-light-on-surface tabular-nums">
                {featuredRelease.progressPct}%
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                FILMING &amp; VFX
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-light-surface-container-highest overflow-hidden">
              <div
                className="h-full rounded-full bg-light-primary transition-all duration-surface-enter"
                style={{ width: `${featuredRelease.progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-gutter-md border-t border-light-outline-variant text-body-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-light-on-surface-variant">Director</span>
              <span className="font-title font-bold text-light-on-surface">
                {featuredRelease.director}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-light-on-surface-variant">Music</span>
              <span className="font-title font-bold text-light-on-surface">
                {featuredRelease.music}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-light-on-surface-variant">Banners</span>
              <span className="font-title font-bold text-light-on-surface text-right">
                {featuredRelease.banner}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Full Release Slate & Milestones */}
      <section
        aria-label="Release roadmap"
        className="flex flex-col gap-gutter-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Slate &amp; Production Milestones
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {alertIds.length} active release{' '}
            {alertIds.length === 1 ? 'alert' : 'alerts'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {TRACKED_RELEASES.map((rel, idx) => {
            const isTracked = alertIds.includes(rel.id);
            const bgClass =
              idx % 2 === 0
                ? 'bg-light-surface-container-low'
                : 'bg-light-surface-container';

            return (
              <article
                key={rel.id}
                className={`flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-lg ${bgClass} text-light-on-surface`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                      {rel.codeName}
                    </span>
                    <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                      {rel.status}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div>
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {rel.title}
                      </h3>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        {rel.director} · {rel.music}
                      </span>
                    </div>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high text-light-primary shrink-0">
                      {rel.status === 'NOW STREAMING' ? (
                        <Film className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <Clapperboard className="w-5 h-5" aria-hidden="true" />
                      )}
                    </span>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {rel.synopsis}
                  </p>

                  {/* Milestone List */}
                  <ul className="flex flex-col gap-2.5 pt-2">
                    {rel.milestones.map((m) => (
                      <li
                        key={`${rel.id}-${m.date}-${m.label}`}
                        className="flex items-start gap-2.5 text-body-sm"
                      >
                        <span
                          className={`mt-1 w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0 ${
                            m.done
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container-highest text-light-on-surface-variant'
                          }`}
                        >
                          {m.done && (
                            <Check className="w-2.5 h-2.5" aria-hidden="true" />
                          )}
                        </span>
                        <div className="flex flex-col">
                          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                            {m.date}
                          </span>
                          <span className="font-body text-body-md text-light-on-surface">
                            {m.label}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/50">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {rel.hypeMeters}
                  </span>
                  <button
                    type="button"
                    aria-pressed={isTracked}
                    onClick={() => toggleAlert(rel.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                      isTracked
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-high text-light-on-surface hover:bg-light-surface-variant'
                    }`}
                  >
                    {isTracked ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Alert On</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Notify Me</span>
                      </>
                    )}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
