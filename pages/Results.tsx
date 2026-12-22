import { RotateCcw } from 'lucide-react';
import { PageShell } from '@/components/Layout';
import { chapterTitle, getQuestionsForChapter } from '@/data/content';
import { AnswerBadge } from '@/pages/Practice';

interface ResultsProps {
  chapterId: string;
  answers: (number | null)[];
  onRetry: () => void;
  onBackToChapters: () => void;
}

export function Results({ chapterId, answers, onRetry, onBackToChapters }: ResultsProps) {
  const chapterQuestions = getQuestionsForChapter(chapterId);
  const correctCount = chapterQuestions.reduce(
    (sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0),
    0,
  );
  const total = chapterQuestions.length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const incorrectCount = total - correctCount;

  return (
    <PageShell
      title="Your results"
      description={chapterTitle(chapterId)}
      action={
        <div className="flex flex-wrap gap-3">
          <button onClick={onBackToChapters} className="btn-outline">
            All chapters
          </button>
          <button onClick={onRetry} className="btn-primary">
            <RotateCcw className="h-4 w-4" /> Retry test
          </button>
        </div>
      }
    >
      {/* Score summary */}
      <div className="card overflow-hidden">
        <div className="bg-navy-800 p-6 sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-navy-200">
                Final score
              </p>
              <p className="mt-2 text-4xl font-extrabold text-white sm:text-5xl">
                {correctCount}
                <span className="text-2xl font-semibold text-navy-200"> / {total}</span>
              </p>
              <p className="mt-2 text-sm text-navy-200">
                {correctCount} correct · {incorrectCount} incorrect
              </p>
            </div>
            <div className="relative h-28 w-28 shrink-0">
              <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#dce6f3" strokeWidth="4" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  stroke="#a486cf"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${pct} ${100 - pct}`}
                  pathLength={100}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-white">{pct}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Question review */}
      <h2 className="mt-8 text-base font-semibold text-navy-900">Question review</h2>
      <div className="mt-4 space-y-4">
        {chapterQuestions.map((question, i) => {
          const given = answers[i];
          const isCorrect = given === question.correctIndex;
          return (
            <div key={question.id} className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="font-semibold text-navy-900">
                  <span className="mr-2 text-navy-300">Q{i + 1}.</span>
                  {question.prompt}
                </p>
                <AnswerBadge isCorrect={isCorrect} />
              </div>

              <div className="mt-4 grid gap-2">
                {question.options.map((option, optionIndex) => {
                  const isCorrectOption = optionIndex === question.correctIndex;
                  const isGivenOption = optionIndex === given;
                  return (
                    <div
                      key={optionIndex}
                      className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm ${
                        isCorrectOption
                          ? 'border-green-300 bg-green-50 font-semibold text-green-800'
                          : isGivenOption
                            ? 'border-red-300 bg-red-50 text-red-700'
                            : 'border-navy-100 bg-white text-navy-500'
                      }`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/70 text-xs font-bold">
                        {String.fromCharCode(65 + optionIndex)}
                      </span>
                      {option}
                      {isCorrectOption && (
                        <span className="ml-auto text-xs font-semibold text-green-700">
                          Correct answer
                        </span>
                      )}
                      {isGivenOption && !isCorrectOption && (
                        <span className="ml-auto text-xs font-semibold text-red-600">
                          Your answer
                        </span>
                      )}
                    </div>
                  );
                })}
                {given === null && (
                  <p className="text-xs font-medium text-navy-400">You did not answer this question.</p>
                )}
              </div>

              <div className="mt-4 rounded-lg bg-plum-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-plum-700">
                  Explanation
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-700">{question.explanation}</p>
              </div>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
