import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { PageShell } from '@/components/Layout';
import { chapters, attempts } from '@/data/content';

interface SubjectProps {
  onOpenChapter: (chapterId: string) => void;
}

export function Subject({ onOpenChapter }: SubjectProps) {
  const [query, setQuery] = useState('');

  // For the prototype, best score per chapter stands in for completion.
  const progressByChapter = useMemo(() => {
    const map = new Map<string, number>();
    for (const attempt of attempts) {
      const pct = Math.round((attempt.correct / attempt.total) * 100);
      map.set(attempt.chapterId, Math.max(map.get(attempt.chapterId) ?? 0, pct));
    }
    return map;
  }, []);

  const visible = chapters.filter((chapter) =>
    chapter.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <PageShell
      title="Physics — HSSC-I"
      description="Federal Board (FBISE). Choose a chapter to practise exam-style MCQs with instant explanations."
    >
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-300" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search chapters…"
          className="input pl-10"
          aria-label="Search chapters"
        />
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 text-sm text-navy-400">No chapters match “{query}”.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((chapter) => {
            const pct = progressByChapter.get(chapter.id) ?? 0;
            const attempted = pct > 0;
            return (
              <button
                key={chapter.id}
                onClick={() => onOpenChapter(chapter.id)}
                className="card group flex flex-col p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-navy-100 bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-600">
                    {chapter.difficulty}
                  </span>
                </div>

                <h3 className="mt-4 font-semibold text-navy-900">{chapter.title}</h3>
                <p className="mt-1 text-xs text-navy-400">
                  {chapter.questionCount} MCQs · {chapter.topics.join(', ')}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex items-center justify-between text-xs font-medium text-navy-500">
                    <span>{attempted ? `${pct}% best score` : 'Not started'}</span>
                    <span className="flex items-center gap-1 text-plum-600">
                      {attempted ? 'Practise again' : 'Start practice'}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-navy-700 to-plum-500 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </PageShell>
  );
}
