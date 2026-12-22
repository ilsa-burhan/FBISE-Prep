import { ReactNode } from 'react';
import { Atom, LayoutDashboard, BookOpen, Bot, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Screen =
  | 'landing'
  | 'dashboard'
  | 'subject'
  | 'practice'
  | 'results'
  | 'tutor'
  | 'profile';

const navItems: { screen: Screen; label: string; icon: ReactNode }[] = [
  { screen: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { screen: 'subject', label: 'Physics', icon: <BookOpen className="h-4 w-4" /> },
  { screen: 'tutor', label: 'AI Tutor', icon: <Bot className="h-4 w-4" /> },
  { screen: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
];

interface AppHeaderProps {
  screen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function AppHeader({ screen, onNavigate }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-navy-100 bg-white/95 backdrop-blur">
      <div className="container-app flex h-16 items-center justify-between gap-4">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 text-left"
          aria-label="Go to home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-white">
            <Atom className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-navy-900">FBISE Physics AI Prep</span>
            <span className="hidden text-xs font-medium text-navy-400 sm:block">
              HSSC-I · Free exam preparation
            </span>
          </span>
        </button>

        <nav className="flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.screen}
              onClick={() => onNavigate(item.screen)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors sm:px-3 sm:text-sm',
                screen === item.screen
                  ? 'bg-navy-50 text-navy-800'
                  : 'text-navy-500 hover:bg-navy-50 hover:text-navy-700',
              )}
            >
              {item.icon}
              <span className="hidden md:inline">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function AppFooter() {
  return (
    <footer className="border-t border-navy-100 bg-navy-50/50">
      <div className="container-app flex flex-col items-center justify-between gap-2 py-6 text-xs text-navy-400 sm:flex-row">
        <p>FBISE Physics AI Prep — a free study aid for Pakistani students.</p>
        <p>Prototype build · sample content, not yet the official syllabus.</p>
      </div>
    </footer>
  );
}

export function PageShell({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="container-app py-8 sm:py-10">
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">{title}</h1>
          {description && <p className="mt-1 max-w-2xl text-sm text-navy-500">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {children}
    </div>
  );
}
