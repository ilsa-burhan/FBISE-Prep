import { FormEvent, useState } from 'react';
import { Bot, SendHorizonal, Sparkles, User } from 'lucide-react';
import { PageShell } from '@/components/Layout';

interface TutorProps {
  onNavigateHome: () => void;
}

interface ChatMessage {
  id: number;
  role: 'user' | 'system';
  text: string;
}

let nextId = 1;

const suggestions = [
  'Explain Newton’s three laws with everyday examples',
  'How do I approach numerical problems on momentum?',
  'What is the difference between speed and velocity?',
  'Give me a quick revision plan for the exam',
];

// The tutor is a UI prototype only. User messages are echoed into the
// conversation and a fixed notice is shown — no AI is connected yet.
const pendingNotice =
  'Thanks for your question. The AI tutor isn’t connected yet — this prototype only shows the interface. Your questions will be answered once the AI service is hooked up in a later phase.';

export function Tutor({ onNavigateHome }: TutorProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: nextId++, role: 'user', text: trimmed },
      { id: nextId++, role: 'system', text: pendingNotice },
    ]);
    setDraft('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(draft);
  };

  return (
    <PageShell
      title="AI Tutor"
      description="Ask anything about HSSC-I Physics — concepts, numericals, or revision strategy."
    >
      <div className="card flex h-[32rem] flex-col overflow-hidden">
        {/* Conversation */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" aria-live="polite">
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center px-4 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-plum-50 text-plum-600">
                <Bot className="h-7 w-7" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-navy-900">
                Hi! I'm your Physics study buddy.
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-navy-500">
                Type a question below, or start with one of the suggested questions to see how the
                conversation works.
              </p>
              <button onClick={onNavigateHome} className="btn-outline mt-5">
                Browse chapters first
              </button>
            </div>
          )}

          {messages.map((message) =>
            message.role === 'user' ? (
              <div key={message.id} className="flex justify-end gap-2.5">
                <div className="max-w-[80%] rounded-2xl rounded-br-md bg-navy-800 px-4 py-2.5 text-sm leading-relaxed text-white sm:max-w-[70%]">
                  {message.text}
                </div>
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-100 text-navy-600">
                  <User className="h-4 w-4" />
                </span>
              </div>
            ) : (
              <div key={message.id} className="flex justify-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plum-100 text-plum-700">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="max-w-[80%] rounded-2xl rounded-bl-md border border-navy-100 bg-navy-50 px-4 py-2.5 text-sm leading-relaxed text-navy-800 sm:max-w-[70%]">
                  {message.text}
                </div>
              </div>
            ),
          )}
        </div>

        {/* Suggested questions */}
        <div className="border-t border-navy-100 px-4 pt-3 sm:px-6">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-400">
            <Sparkles className="h-3.5 w-3.5 text-plum-500" /> Suggested questions
          </p>
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => send(suggestion)}
                className="shrink-0 rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-xs font-medium text-navy-600 transition-colors hover:border-plum-300 hover:bg-plum-50 hover:text-plum-700"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 p-4 sm:p-6">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask a Physics question…"
            className="input flex-1"
            aria-label="Message input"
          />
          <button type="submit" disabled={!draft.trim()} className="btn-primary px-4">
            <SendHorizonal className="h-4 w-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </PageShell>
  );
}
