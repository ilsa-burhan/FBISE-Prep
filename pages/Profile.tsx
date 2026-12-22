import { CalendarDays, GraduationCap, Mail, ShieldCheck } from 'lucide-react';
import { PageShell } from '@/components/Layout';
import { attempts, stats, student, chapterTitle } from '@/data/content';

interface ProfileProps {
  onOpenChapter: (chapterId: string) => void;
}

function pct(attempt: { correct: number; total: number }): number {
  return Math.round((attempt.correct / attempt.total) * 100);
}

export function Profile({ onOpenChapter }: ProfileProps) {
  const details = [
    { icon: <Mail className="h-4 w-4" />, label: 'Email', value: student.email },
    { icon: <GraduationCap className="h-4 w-4" />, label: 'Class', value: student.grade },
    { icon: <ShieldCheck className="h-4 w-4" />, label: 'Board', value: student.board },
    { icon: <CalendarDays className="h-4 w-4" />, label: 'Joined', value: student.joinedOn },
  ];

  return (
    <PageShell title="Student profile" description="Your information and practice history at a glance.">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Identity card */}
        <div className="card h-fit p-6 lg:col-span-1">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-800 text-lg font-bold text-white">
              {student.name
                .split(' ')
                .map((part) => part[0])
                .join('')}
            </span>
            <div>
              <p className="font-semibold text-navy-900">{student.name}</p>
              <p className="text-xs text-navy-400">Free plan · Student</p>
            </div>
          </div>
          <dl className="mt-6 space-y-4">
            {details.map((detail) => (
              <div key={detail.label} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-600">
                  {detail.icon}
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-navy-400">{detail.label}</dt>
                  <dd className="break-words text-sm font-medium text-navy-800">{detail.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        {/* Progress + history */}
        <div className="space-y-6 lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-base font-semibold text-navy-900">Progress overview</h2>
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              <div className="rounded-xl bg-navy-50 p-4">
                <p className="text-2xl font-bold text-navy-900">{stats.accuracy}%</p>
                <p className="mt-0.5 text-xs font-medium text-navy-400">Accuracy</p>
              </div>
              <div className="rounded-xl bg-plum-50 p-4">
                <p className="text-2xl font-bold text-plum-700">{stats.attempted}</p>
                <p className="mt-0.5 text-xs font-medium text-navy-400">Attempted</p>
              </div>
              <div className="rounded-xl bg-navy-50 p-4">
                <p className="text-2xl font-bold text-navy-900">{stats.chaptersCompleted}</p>
                <p className="mt-0.5 text-xs font-medium text-navy-400">Chapters done</p>
              </div>
            </div>
            <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-navy-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-navy-700 to-plum-500 transition-all duration-500"
                style={{ width: `${stats.accuracy}%` }}
              />
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-base font-semibold text-navy-900">Practice history</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead>
                  <tr className="border-b border-navy-100 text-xs uppercase tracking-wide text-navy-400">
                    <th className="pb-2 pr-4 font-semibold">Chapter</th>
                    <th className="pb-2 pr-4 font-semibold">Date</th>
                    <th className="pb-2 pr-4 font-semibold">Score</th>
                    <th className="pb-2 font-semibold">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100">
                  {[...attempts].reverse().map((attempt) => (
                    <tr key={attempt.id} className="text-navy-700">
                      <td className="py-3 pr-4">
                        <button
                          onClick={() => onOpenChapter(attempt.chapterId)}
                          className="font-medium text-navy-800 underline-offset-2 hover:text-plum-600 hover:underline"
                        >
                          {chapterTitle(attempt.chapterId)}
                        </button>
                      </td>
                      <td className="py-3 pr-4 text-navy-500">{attempt.date}</td>
                      <td className="py-3 pr-4 font-medium text-navy-800">
                        {attempt.correct}/{attempt.total}
                      </td>
                      <td className="py-3">
                        <span
                          className={`inline-block w-14 rounded-full px-2 py-0.5 text-center text-xs font-semibold ${
                            pct(attempt) >= 70
                              ? 'bg-green-50 text-green-700'
                              : pct(attempt) >= 50
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {pct(attempt)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
