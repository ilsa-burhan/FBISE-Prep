import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Flag, XCircle } from 'lucide-react';
import { PageShell } from '@/components/Layout';
import { chapterTitle, getQuestionsForChapter } from '@/data/content';

interface PracticeProps {
  chapterId: string;
  onSubmit: (answers: (number | null)[]) => void;
  onBack: () => void;
}

export function Practice({ chapterId, onSubmit, onBack }: PracticeProps) {
  const chapterQuestions = getQuestionsForChapter(chapterId);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => chapterQuestions.map(() => null),
  );

  if (chapterQuestions.length === 0) {
    return (
      <PageShell title={chapterTitle(chapterId)}>
        <p className="text-sm text-navy-500">
          Questions for this chapter are coming soon. Please pick another chapter.
        </p>
        <button onClick={onBack} className="btn-outline mt-4">
          <ArrowLeft className="h-4 w-4" /> Back to chapters
        </button>
      </PageShell>
    );
  }

  const question = chapterQuestions[index];
  const selected = answers[index];
  const answeredCount = answers.filter((a) => a !== null).length;
  const isLast = index === chapterQuestions.length - 1;

  const select = (optionIndex: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = optionIndex;
      return next;
    });
  };

  const goTo = (target: number) => {
    setIndex(Math.max(0, Math.min(chapterQuestions.length - 1, target)));
  };

  return (
    <PageShell
      title={chapterTitle(chapterId)}
      description="Choose one option for each question, then submit the test to see your score and explanations."
      action={
        <button onClick={onBack} className="btn-outline">
          <ArrowLeft className="h-4 w-4" /> Chapters
        </button>
      }
    >
      {/* Progress */}
      <div className="card p-4 sm:p-5">
        <div className="flex items-center justify-between text-xs font-medium text-navy-500">
          <span>
            Question {index + 1} of {chapterQuestions.length}
          </span>
          <span>{answeredCount} answered</span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {chapterQuestions.map((q, i) => (
            <button
              key={q.id}
              onClick={() => goTo(i)}
              aria-label={`Go to question ${i + 1}`}
              className={`h-2 flex-1 rounded-full transition-colors duration-150 ${
                i === index
                  ? 'bg-plum-500'
                  : answers[i] !== null
                    ? 'bg-navy-500'
                    : 'bg-navy-100 hover:bg-navy-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question card */}
      <div className="card mt-6 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-plum-600">
          MCQ · {question.id}
        </p>
        <h2 className="mt-3 text-lg font-semibold leading-relaxed text-navy-900 sm:text-xl">
          {question.prompt}
        </h2>

        <div className="mt-6 grid gap-3">
          {question.options.map((option, optionIndex) => {
            const isSelected = selected === optionIndex;
            return (
              <button
                key={optionIndex}
                onClick={() => select(optionIndex)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-150 ${
                  isSelected
                    ? 'border-plum-500 bg-plum-50 text-navy-900 ring-1 ring-plum-500'
                    : 'border-navy-200 bg-white text-navy-700 hover:border-navy-300 hover:bg-navy-50'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isSelected ? 'bg-plum-600 text-white' : 'bg-navy-100 text-navy-600'
                  }`}
                >
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {/* Nav */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-navy-100 pt-6">
          <button
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            className="btn-outline"
          >
            <ArrowLeft className="h-4 w-4" /> Previous
          </button>

          {isLast ? (
            <button
              onClick={() => onSubmit(answers)}
              disabled={answeredCount === 0}
              className="btn-accent"
            >
              <Flag className="h-4 w-4" /> Submit test
            </button>
          ) : (
            <button
              onClick={() => goTo(index + 1)}
              disabled={index === chapterQuestions.length - 1}
              className="btn-primary"
            >
              Next <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Submit available from any question */}
      {!isLast && (
        <div className="mt-5 flex justify-end">
          <button
            onClick={() => onSubmit(answers)}
            disabled={answeredCount === 0}
            className="btn-accent"
          >
            <Flag className="h-4 w-4" /> Submit test
          </button>
        </div>
      )}
    </PageShell>
  );
}

export function AnswerBadge({ isCorrect }: { isCorrect: boolean }) {
  return isCorrect ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-700">
      <CheckCircle2 className="h-3.5 w-3.5" /> Correct
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
      <XCircle className="h-3.5 w-3.5" /> Incorrect
    </span>
  );
}
