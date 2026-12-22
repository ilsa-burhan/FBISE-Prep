import {
  Atom,
  BookOpenCheck,
  Bot,
  ChartColumn,
  CircleCheck,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';

interface LandingProps {
  onGetStarted: () => void;
}

const features = [
  {
    icon: <BookOpenCheck className="h-5 w-5" />,
    title: 'Chapter-wise MCQ practice',
    text: 'Work through multiple-choice questions organised chapter by chapter, exactly the way FBISE exams are structured.',
  },
  {
    icon: <CircleCheck className="h-5 w-5" />,
    title: 'Instant scoring & explanations',
    text: 'Every question is scored the moment you submit, and each answer — right or wrong — comes with a clear explanation.',
  },
  {
    icon: <Bot className="h-5 w-5" />,
    title: 'AI study tutor',
    text: 'Ask questions in plain language and get help on tricky physics concepts whenever you are stuck.',
  },
  {
    icon: <ChartColumn className="h-5 w-5" />,
    title: 'Progress tracking',
    text: 'Accuracy, attempted questions and completed chapters are tracked so you always know what to revise next.',
  },
  {
    icon: <Target className="h-5 w-5" />,
    title: 'Built for HSSC-I',
    text: 'Content is tailored to the Federal Board HSSC-I Physics syllabus, not generic textbook material.',
  },
  {
    icon: <Trophy className="h-5 w-5" />,
    title: 'Completely free',
    text: 'No subscriptions, no paywalls, no hidden charges. Every feature is free for every student.',
  },
];

const benefits = [
  'Practice anywhere — phone, tablet or computer',
  'Learn from mistakes with worked explanations',
  'Revise weak chapters before the exam, not after',
  'Study at your own pace with saved progress',
];

export function Landing({ onGetStarted }: LandingProps) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_70%_-10%,rgba(138,99,187,0.10),transparent),radial-gradient(50rem_25rem_at_10%_0%,rgba(43,80,144,0.08),transparent)]"
        />
        <div className="container-app relative flex flex-col items-center py-16 text-center sm:py-24">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-plum-200 bg-plum-50 px-4 py-1.5 text-xs font-semibold text-plum-700">
            <Sparkles className="h-3.5 w-3.5" />
            Free forever · Made for FBISE students
          </span>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
            Master HSSC-I Physics,
            <span className="bg-gradient-to-r from-navy-700 to-plum-600 bg-clip-text text-transparent">
              {' '}
              one question at a time
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-500 sm:text-lg">
            FBISE Physics AI Prep is a free preparation platform for Pakistani students studying
            Federal Board HSSC-I Physics. Practice chapter-wise MCQs, get instant explanations, and
            walk into your exam with confidence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={onGetStarted} className="btn-primary px-7 py-3 text-base">
              Sign up free
            </button>
            <button onClick={onGetStarted} className="btn-outline px-7 py-3 text-base">
              Login
            </button>
          </div>
          <div className="mt-12 grid w-full max-w-2xl grid-cols-3 gap-4">
            {[
              { value: '100%', label: 'Free access' },
              { value: 'MCQs', label: 'Exam-style practice' },
              { value: '24/7', label: 'AI tutor help' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-navy-100 bg-white p-4 shadow-card">
                <p className="text-xl font-bold text-navy-800 sm:text-2xl">{item.value}</p>
                <p className="mt-0.5 text-xs font-medium text-navy-400 sm:text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-navy-100 bg-navy-50/40">
        <div className="container-app py-14 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Everything you need to prepare
            </h2>
            <p className="mt-3 text-sm text-navy-500 sm:text-base">
              One platform that takes you from your first chapter to exam day.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-plum-50 text-plum-600">
                  {feature.icon}
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-t border-navy-100">
        <div className="container-app grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Why students choose it
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy-500 sm:text-base">
              Preparing for board exams is stressful enough. The platform keeps you organised,
              shows you exactly where you stand, and helps you fix weak areas early — so nothing
              surprises you on exam day.
            </p>
            <button onClick={onGetStarted} className="btn-accent mt-6">
              Start practising
            </button>
          </div>
          <ul className="space-y-3">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white p-4 shadow-card"
              >
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-plum-600" />
                <span className="text-sm font-medium text-navy-700">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-navy-100 bg-navy-800">
        <div className="container-app flex flex-col items-center py-14 text-center sm:py-16">
          <Atom className="h-10 w-10 text-plum-300" />
          <h2 className="mt-4 max-w-xl text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Ready to start your Physics prep?
          </h2>
          <p className="mt-3 max-w-lg text-sm text-navy-200 sm:text-base">
            Create a free account and begin your first chapter in under a minute.
          </p>
          <button onClick={onGetStarted} className="btn bg-plum-500 px-7 py-3 text-base text-white hover:bg-plum-600">
            Get started — it's free
          </button>
        </div>
      </section>
    </div>
  );
}
