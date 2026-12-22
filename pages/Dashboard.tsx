import {
  Activity,
  BookOpen,
  Bot,
  ChartColumn,
  CircleCheck,
  CircleHelp,
  Target,
} from 'lucide-react';
import { PageShell } from '@/components/Layout';
import { stats, student, recentActivity, chapterTitle } from '@/data/content';

interface DashboardProps {
  onContinuePractice: () => void;
  onOpenTutor: () => void;
}

const activityIcon = {
  practice: <CircleCheck className="h-4 w-4 text-navy-500" />,
  tutor: <Bot className="h-4 w-4 text-plum-500" />,
  milestone: <Target className="h-4 w-4 text-navy-800" />,
};

export function Dashboard({ onContinuePractice, onOpenTutor }: DashboardProps) {
  const statCards = [
    {
      icon: <ChartColumn className="h-5 w-5" />,
      label: 'Overall accuracy',
      value: `${stats.accuracy}%`,
      tint: 'bg-navy-50 text-navy-700',
    },
    {
      icon: <CircleHelp className="h-5 w-5" />,
      label: 'Questions attempted',
      value: `${stats.attempted}`,
      tint: 'bg-plum-50 text-plum-600',
    },
    {
      icon: <BookOpen className="h-5 w-5" />,
      label: 'Chapters completed',
      value: `${stats.chaptersCompleted}`,
      tint: 'bg-navy-50 text-navy-700',
    },
  ];

  return (
    <PageShell
      title={`Welcome back, ${student.name.split(' ')[0]}`}
      description={`${student.grade} · ${student.board}. Here is how your preparation is going.`}
      action={
        <button onClick={onContinuePractice} className="btn-primary">
          Continue practising
        </button>
      }
    >
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {statCards.map((card) => (
          <div key={card.label} className="card p-5">
            <div className="flex items-center justify-between">
              <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.tint}`}>
                {card.icon}
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-navy-900">{card.value}</p>
            <p className="mt-1 text-sm font-medium text-navy-400">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Accuracy breakdown */}
      <div className="card mt-6 p-6">
        <h2 className="text-base font-semibold text-navy-900">Practice accuracy</h2>
        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-navy-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-navy-700 to-plum-500 transition-all duration-500"
            style={{ width: `${stats.accuracy}%` }}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-navy-500">
          <span>
            <strong className="text-navy-900">{stats.correct}</strong> correct
          </span>
          <span>
            <strong className="text-navy-900">{stats.attempted - stats.correct}</strong> incorrect
          </span>
          <span>
            <strong className="text-navy-900">{stats.attempted}</strong> total attempted
          </span>
        </div>
      </div>

      {/* Recent activity */}
      <div className="card mt-6 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-navy-900">Recent activity</h2>
          <Activity className="h-4 w-4 text-navy-300" />
        </div>
        <ul className="mt-4 divide-y divide-navy-100">
          {recentActivity.map((item) => (
            <li key={item.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-50">
                {activityIcon[item.kind]}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-navy-800">{item.text}</p>
                <p className="text-xs text-navy-400">{item.when}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick actions */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <button
          onClick={onContinuePractice}
          className="card group p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
        >
          <BookOpen className="h-5 w-5 text-navy-700" />
          <p className="mt-3 font-semibold text-navy-900">Jump back into practice</p>
          <p className="mt-1 text-sm text-navy-500">Pick up where you left off in Chapter 3.</p>
        </button>
        <button
          onClick={onOpenTutor}
          className="card group p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
        >
          <Bot className="h-5 w-5 text-plum-600" />
          <p className="mt-3 font-semibold text-navy-900">Ask the AI Tutor</p>
          <p className="mt-1 text-sm text-navy-500">Get unstuck on any Physics concept, free.</p>
        </button>
      </div>
    </PageShell>
  );
}
