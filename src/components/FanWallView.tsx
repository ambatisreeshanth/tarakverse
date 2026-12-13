import { useEffect, useState } from 'react';
import { Flame, Plus, X } from 'lucide-react';
import {
  INITIAL_FAN_POSTS,
  type FanCategory,
  type FanWallPost,
} from '../data/tarakverseData';

const FAN_CATEGORIES: { id: FanCategory; label: string }[] = [
  { id: 'all', label: 'All Edits' },
  { id: 'mass-edits', label: 'Mass Edits' },
  { id: 'dialogues', label: 'Dialogues' },
  { id: 'dance-reels', label: 'Dance Reels' },
  { id: 'tributes', label: 'Tributes' },
];

const STORAGE_POSTS_KEY = 'tarakverse_fan_posts_v1';
const STORAGE_HYPED_KEY = 'tarakverse_hyped_posts_v1';

export function FanWallView() {
  const [posts, setPosts] = useState<FanWallPost[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_POSTS_KEY);
      return saved ? (JSON.parse(saved) as FanWallPost[]) : INITIAL_FAN_POSTS;
    } catch {
      return INITIAL_FAN_POSTS;
    }
  });

  const [hypedIds, setHypedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_HYPED_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedCategory, setSelectedCategory] = useState<FanCategory>('all');
  const [composerOpen, setComposerOpen] = useState(false);

  const [handleInput, setHandleInput] = useState('');
  const [cityInput, setCityInput] = useState('');
  const [filmRefInput, setFilmRefInput] = useState('RRR (2022)');
  const [categoryInput, setCategoryInput] =
    useState<Exclude<FanCategory, 'all'>>('mass-edits');
  const [titleInput, setTitleInput] = useState('');
  const [noteInput, setNoteInput] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_POSTS_KEY, JSON.stringify(posts));
    } catch {
      // Ignore storage quota issues
    }
  }, [posts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HYPED_KEY, JSON.stringify(hypedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [hypedIds]);

  useEffect(() => {
    if (!composerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setComposerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [composerOpen]);

  const togglePostHype = (id: string) => {
    const alreadyHyped = hypedIds.includes(id);
    setHypedIds((prev) =>
      alreadyHyped ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, hypes: post.hypes + (alreadyHyped ? -1 : 1) }
          : post
      )
    );
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = titleInput.trim();
    const cleanNote = noteInput.trim();
    if (!cleanTitle || !cleanNote) return;

    const formattedHandle = handleInput.trim()
      ? handleInput.trim().startsWith('@')
        ? handleInput.trim()
        : `@${handleInput.trim()}`
      : '@tarak_fan';

    const newPost: FanWallPost = {
      id: `fw-${Date.now()}`,
      handle: formattedHandle,
      city: (cityInput.trim() || 'HYDERABAD').toUpperCase(),
      category: categoryInput,
      filmRef: filmRefInput.trim().toUpperCase() || 'TARAK ARCHIVE',
      title: cleanTitle,
      quoteOrNote: cleanNote,
      timestamp: 'Just now',
      hypes: 1,
      aspectBadge:
        categoryInput === 'mass-edits'
          ? 'COMMUNITY EDIT'
          : categoryInput === 'dialogues'
            ? 'ICONIC LINE'
            : categoryInput === 'dance-reels'
              ? 'FOOTWORK CUT'
              : 'FAN TRIBUTE',
    };

    setPosts((prev) => [newPost, ...prev]);
    setHypedIds((prev) => [...prev, newPost.id]);
    setHandleInput('');
    setCityInput('');
    setTitleInput('');
    setNoteInput('');
    setComposerOpen(false);
    setSelectedCategory('all');
  };

  const filteredPosts =
    selectedCategory === 'all'
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  const totalEditHypes = posts.reduce((sum, p) => sum + p.hypes, 0);

  return (
    <>
      {/* Fan Wall Hero */}
      <section
        aria-label="Fan wall spotlight"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
      >
        <div className="lg:col-span-8 bg-light-surface-container-low rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md whitespace-nowrap shrink-0">
                COMMUNITY ARCHIVE
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                EDITS · DIALOGUES · REELS
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              FAN WALL &amp; EDITS
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Where velocity cuts, Rayalaseema dialogue breakdowns, and theater-roar memories live together. Drop your favorite frame or quote into the wall.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => setComposerOpen(true)}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Post an Edit Note</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('mass-edits')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-high text-light-on-surface font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
            >
              Browse Mass Edits
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 bg-light-surface-container rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-primary">
              ARCHIVE PULSE
            </span>
            <span className="font-display text-display-md text-light-on-surface tabular-nums">
              {totalEditHypes.toLocaleString()}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Total community hypes across {posts.length} pinned edits &amp; tributes
            </span>
          </div>

          <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface">
                Most Quoted Film
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                RRR · Devara · Aravinda Sametha
              </span>
            </div>
            <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
              24/7 LIVE
            </span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section aria-label="Filter fan posts" className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Community Drops
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            Showing {filteredPosts.length}{' '}
            {filteredPosts.length === 1 ? 'tribute' : 'tributes'}
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Fan wall categories"
        >
          {FAN_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-variant'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Fan Posts Grid */}
      <section
        aria-label="Fan wall posts"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
      >
        {filteredPosts.map((post, idx) => {
          const isHyped = hypedIds.includes(post.id);
          const isFeatured = idx === 0 && selectedCategory === 'all';
          const bgClass =
            idx % 2 === 0
              ? 'bg-light-surface-container-low'
              : 'bg-light-surface-container';

          return (
            <article
              key={post.id}
              className={`flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg ${bgClass} text-light-on-surface ${
                isFeatured ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    {post.filmRef} · {post.city}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {post.aspectBadge}
                  </span>
                </div>

                <h3
                  className={`font-headline ${
                    isFeatured ? 'text-headline-md' : 'text-headline-sm'
                  } text-light-on-surface text-balance`}
                >
                  {post.title}
                </h3>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {post.quoteOrNote}
                </p>
              </div>

              <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant/50">
                <div className="flex items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant">
                  <span>{post.handle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.timestamp}</span>
                </div>

                <button
                  type="button"
                  aria-pressed={isHyped}
                  onClick={() => togglePostHype(post.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md tabular-nums whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary cursor-pointer ${
                    isHyped
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'bg-light-surface-container-high text-light-on-surface hover:bg-light-surface-variant'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{post.hypes.toLocaleString()}</span>
                </button>
              </footer>
            </article>
          );
        })}
      </section>

      {/* Post Tribute Modal */}
      {composerOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/55 backdrop-blur-[2px] flex items-center justify-center p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fan-composer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setComposerOpen(false);
          }}
        >
          <form
            onSubmit={handleCreatePost}
            className="bg-light-surface-container-lowest rounded-xl p-gutter-xl max-w-lg w-full flex flex-col gap-gutter-md shadow-xl border border-light-outline-variant/60"
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-primary">
                  TARAKVERSE FAN WALL
                </span>
                <h3
                  id="fan-composer-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Post an Edit or Tribute
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                aria-label="Close tribute form"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container hover:bg-light-surface-variant text-light-on-surface cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Handle
                </span>
                <input
                  type="text"
                  value={handleInput}
                  onChange={(e) => setHandleInput(e.target.value)}
                  placeholder="@bheem_edits"
                  className="px-3.5 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-2 focus:outline-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  City
                </span>
                <input
                  type="text"
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  placeholder="Hyderabad"
                  className="px-3.5 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-2 focus:outline-light-primary"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Film Reference
                </span>
                <input
                  type="text"
                  value={filmRefInput}
                  onChange={(e) => setFilmRefInput(e.target.value)}
                  placeholder="Devara: Part 1 (2024)"
                  className="px-3.5 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-2 focus:outline-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Category
                </span>
                <select
                  value={categoryInput}
                  onChange={(e) =>
                    setCategoryInput(
                      e.target.value as Exclude<FanCategory, 'all'>
                    )
                  }
                  className="px-3.5 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-2 focus:outline-light-primary"
                >
                  <option value="mass-edits">Mass Edits</option>
                  <option value="dialogues">Dialogues</option>
                  <option value="dance-reels">Dance Reels</option>
                  <option value="tributes">Tributes</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                Headline
              </span>
              <input
                type="text"
                required
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder="e.g., Red Sea Bass Drop Sync"
                className="px-3.5 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-2 focus:outline-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                Edit Note or Dialogue Quote
              </span>
              <textarea
                required
                rows={3}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Share your favorite frame, timing note, or theater memory..."
                className="px-3.5 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-body text-body-md focus:outline-2 focus:outline-light-primary resize-none"
              />
            </label>

            <div className="flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="px-5 py-2.5 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-lg hover:bg-light-surface-variant cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 cursor-pointer"
              >
                Publish Tribute
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
