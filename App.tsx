import { useState } from 'react';
import { AppFooter, AppHeader, Screen } from '@/components/Layout';
import { Landing } from '@/pages/Landing';
import { Dashboard } from '@/pages/Dashboard';
import { Subject } from '@/pages/Subject';
import { Practice } from '@/pages/Practice';
import { Results } from '@/pages/Results';
import { Tutor } from '@/pages/Tutor';
import { Profile } from '@/pages/Profile';

// Signed-in screens — the header nav shows these once the user "enters" the app.
const inAppScreens: Screen[] = ['dashboard', 'subject', 'practice', 'results', 'tutor', 'profile'];

interface AttemptRecord {
  chapterId: string;
  answers: (number | null)[];
}

function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  // Latest submitted test; kept so the results screen can display the review.
  const [lastAttempt, setLastAttempt] = useState<AttemptRecord | null>(null);

  const navigate = (next: Screen) => {
    setScreen(next);
    window.scrollTo({ top: 0 });
  };

  const openChapter = (chapterId: string) => {
    setLastAttempt(null);
    setScreen('practice');
    setPracticeChapterId(chapterId);
    window.scrollTo({ top: 0 });
  };

  // The practice screen needs its current chapter; landing → dashboard simulates
  // sign-up/login, so the student lands on the dashboard with default state.
  const [practiceChapterId, setPracticeChapterId] = useState<string>('ch-3');

  const submitAttempt = (answers: (number | null)[]) => {
    setLastAttempt({ chapterId: practiceChapterId, answers });
    setScreen('results');
    window.scrollTo({ top: 0 });
  };

  const retryTest = () => {
    setLastAttempt(null);
    setScreen('practice');
    window.scrollTo({ top: 0 });
  };

  const showChrome = inAppScreens.includes(screen);

  return (
    <div className="flex min-h-screen flex-col">
      {showChrome && <AppHeader screen={screen} onNavigate={navigate} />}

      <main className="flex-1">
        {screen === 'landing' && <Landing onGetStarted={() => navigate('dashboard')} />}
        {screen === 'dashboard' && (
          <Dashboard
            onContinuePractice={() => openChapter('ch-3')}
            onOpenTutor={() => navigate('tutor')}
          />
        )}
        {screen === 'subject' && <Subject onOpenChapter={openChapter} />}
        {screen === 'practice' && (
          <Practice
            key={lastAttempt === null ? practiceChapterId : `${practiceChapterId}-done`}
            chapterId={practiceChapterId}
            onSubmit={submitAttempt}
            onBack={() => navigate('subject')}
          />
        )}
        {screen === 'results' && lastAttempt && (
          <Results
            chapterId={lastAttempt.chapterId}
            answers={lastAttempt.answers}
            onRetry={retryTest}
            onBackToChapters={() => navigate('subject')}
          />
        )}
        {screen === 'tutor' && <Tutor onNavigateHome={() => navigate('subject')} />}
        {screen === 'profile' && <Profile onOpenChapter={openChapter} />}
      </main>

      {showChrome && <AppFooter />}
    </div>
  );
}

export default App;
