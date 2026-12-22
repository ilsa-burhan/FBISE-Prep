// Sample data only. No official FBISE chapter list is claimed — replace with
// verified content in a later phase.

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Chapter {
  id: string;
  number: number;
  title: string;
  topics: string[];
  questionCount: number;
  difficulty: Difficulty;
}

export interface Question {
  id: string;
  chapterId: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Attempt {
  id: string;
  chapterId: string;
  date: string;
  correct: number;
  total: number;
}

export interface Student {
  name: string;
  email: string;
  grade: string;
  board: string;
  joinedOn: string;
}

// NOTE: Generic placeholder chapter titles. Must be replaced with the
// verified FBISE HSSC-I syllabus before launch — do not present as official.
export const chapters: Chapter[] = [
  {
    id: 'ch-1',
    number: 1,
    title: 'Chapter 1',
    topics: ['Topic A', 'Topic B', 'Topic C'],
    questionCount: 12,
    difficulty: 'Easy',
  },
  {
    id: 'ch-2',
    number: 2,
    title: 'Chapter 2',
    topics: ['Topic A', 'Topic B'],
    questionCount: 10,
    difficulty: 'Medium',
  },
  {
    id: 'ch-3',
    number: 3,
    title: 'Chapter 3',
    topics: ['Topic A', 'Topic B', 'Topic C'],
    questionCount: 8,
    difficulty: 'Medium',
  },
  {
    id: 'ch-4',
    number: 4,
    title: 'Chapter 4',
    topics: ['Topic A', 'Topic B'],
    questionCount: 15,
    difficulty: 'Hard',
  },
  {
    id: 'ch-5',
    number: 5,
    title: 'Chapter 5',
    topics: ['Topic A', 'Topic B'],
    questionCount: 9,
    difficulty: 'Easy',
  },
  {
    id: 'ch-6',
    number: 6,
    title: 'Chapter 6',
    topics: ['Topic A', 'Topic B', 'Topic C'],
    questionCount: 11,
    difficulty: 'Medium',
  },
];

export const questions: Question[] = [
  {
    id: 'q1',
    chapterId: 'ch-1',
    prompt: 'Which of the following is the SI base unit used to measure length?',
    options: ['Kilogram', 'Metre', 'Second', 'Ampere'],
    correctIndex: 1,
    explanation:
      'The metre is the SI base unit of length. The kilogram measures mass, the second measures time, and the ampere measures electric current.',
  },
  {
    id: 'q2',
    chapterId: 'ch-1',
    prompt: 'A quantity that has both magnitude and direction is called a:',
    options: ['Scalar quantity', 'Vector quantity', 'Base quantity', 'Derived quantity'],
    correctIndex: 1,
    explanation:
      'Vector quantities carry both magnitude and direction — for example, velocity and force. Scalar quantities such as speed have magnitude only.',
  },
  {
    id: 'q3',
    chapterId: 'ch-1',
    prompt: 'Which instrument is most suitable for measuring the diameter of a thin wire accurately?',
    options: ['Metre rule', 'Vernier callipers', 'Screw gauge', 'Measuring tape'],
    correctIndex: 2,
    explanation:
      'A screw gauge (micrometer) has the smallest least count among the listed instruments, making it best for measuring very small lengths like wire diameters.',
  },
  {
    id: 'q4',
    chapterId: 'ch-2',
    prompt: 'The slope of a distance–time graph gives:',
    options: ['Acceleration', 'Speed', 'Displacement', 'Force'],
    correctIndex: 1,
    explanation:
      'On a distance–time graph, the gradient (slope) equals distance divided by time, which is speed. On a velocity–time graph, the slope gives acceleration.',
  },
  {
    id: 'q5',
    chapterId: 'ch-2',
    prompt: 'When a body moves with uniform velocity, its acceleration is:',
    options: ['Positive', 'Negative', 'Zero', 'Increasing'],
    correctIndex: 2,
    explanation:
      'Acceleration is the rate of change of velocity. If velocity is uniform (unchanging), the rate of change is zero, so acceleration is zero.',
  },
  {
    id: 'q6',
    chapterId: 'ch-2',
    prompt: 'The area under a velocity–time graph represents:',
    options: ['Speed', 'Distance travelled', 'Acceleration', 'Momentum'],
    correctIndex: 1,
    explanation:
      'Multiplying velocity by the time interval gives the distance covered, which is the area under the velocity–time graph.',
  },
  {
    id: 'q7',
    chapterId: 'ch-3',
    prompt: 'Newton’s first law of motion is also known as the law of:',
    options: ['Acceleration', 'Inertia', 'Action–reaction', 'Gravity'],
    correctIndex: 1,
    explanation:
      'Newton’s first law states that a body at rest stays at rest and a body in motion keeps moving uniformly unless acted upon by a net force — this property is called inertia.',
  },
  {
    id: 'q8',
    chapterId: 'ch-3',
    prompt: 'The momentum of an object is defined as the product of its:',
    options: ['Mass and velocity', 'Force and time', 'Weight and speed', 'Mass and acceleration'],
    correctIndex: 0,
    explanation:
      'Momentum equals mass multiplied by velocity (p = mv) and is a vector quantity measured in kg m/s.',
  },
  {
    id: 'q9',
    chapterId: 'ch-3',
    prompt: 'A force of 10 N acts on a mass of 2 kg. The acceleration produced is:',
    options: ['5 m/s²', '20 m/s²', '0.2 m/s²', '12 m/s²'],
    correctIndex: 0,
    explanation:
      'Using Newton’s second law, a = F/m = 10 N ÷ 2 kg = 5 m/s².',
  },
  {
    id: 'q10',
    chapterId: 'ch-4',
    prompt: 'The SI unit of force is the:',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    correctIndex: 2,
    explanation:
      'Force is measured in newtons (N). The joule measures energy, the watt measures power, and the pascal measures pressure.',
  },
  {
    id: 'q11',
    chapterId: 'ch-4',
    prompt: 'Which principle explains how a hydraulic brake system works?',
    options: [
      'Bernoulli’s principle',
      'Pascal’s principle',
      'Archimedes’ principle',
      'Hooke’s law',
    ],
    correctIndex: 1,
    explanation:
      'Pascal’s principle states that pressure applied to an enclosed fluid is transmitted equally in all directions — the basis of hydraulic brakes and lifts.',
  },
  {
    id: 'q12',
    chapterId: 'ch-5',
    prompt: 'The turning effect of a force about a pivot is called:',
    options: ['Torque (moment)', 'Impulse', 'Pressure', 'Work'],
    correctIndex: 0,
    explanation:
      'The moment (torque) of a force equals the force multiplied by the perpendicular distance from the pivot, and it measures the turning effect.',
  },
  {
    id: 'q13',
    chapterId: 'ch-5',
    prompt: 'For a body in rotational equilibrium, the sum of clockwise moments equals:',
    options: [
      'The sum of anticlockwise moments',
      'Zero always',
      'The total weight',
      'The applied force',
    ],
    correctIndex: 0,
    explanation:
      'The principle of moments states that for equilibrium, total clockwise moments must balance total anticlockwise moments about the same pivot.',
  },
  {
    id: 'q14',
    chapterId: 'ch-6',
    prompt: 'Work is said to be done when:',
    options: [
      'A force acts on a body',
      'A force displaces a body in its direction',
      'A body moves on its own',
      'A body gains speed vertically',
    ],
    correctIndex: 1,
    explanation:
      'Work is done only when the applied force actually causes displacement in the direction of the force; W = Fs cos θ.',
  },
  {
    id: 'q15',
    chapterId: 'ch-6',
    prompt: 'The SI unit of power is the watt, which equals:',
    options: ['One joule per second', 'One newton per metre', 'One joule per metre', 'One metre per second'],
    correctIndex: 0,
    explanation:
      'Power is the rate of doing work: 1 watt = 1 joule of work done per second.',
  },
];

export const student: Student = {
  name: 'Ayesha Khan',
  email: 'ayesha.khan@example.com',
  grade: 'HSSC-I (Grade 11)',
  board: 'Federal Board (FBISE)',
  joinedOn: '14 November 2026',
};

export const attempts: Attempt[] = [
  { id: 'a1', chapterId: 'ch-1', date: '18 Dec 2026', correct: 9, total: 12 },
  { id: 'a2', chapterId: 'ch-2', date: '19 Dec 2026', correct: 7, total: 10 },
  { id: 'a3', chapterId: 'ch-3', date: '20 Dec 2026', correct: 5, total: 8 },
  { id: 'a4', chapterId: 'ch-1', date: '21 Dec 2026', correct: 11, total: 12 },
];

export interface ActivityItem {
  id: string;
  text: string;
  when: string;
  kind: 'practice' | 'tutor' | 'milestone';
}

export const recentActivity: ActivityItem[] = [
  { id: 'act-1', text: 'Completed a practice set in Chapter 1 — 11/12 correct', when: 'Yesterday', kind: 'practice' },
  { id: 'act-2', text: 'Asked the AI Tutor about "Newton’s second law"', when: '2 days ago', kind: 'tutor' },
  { id: 'act-3', text: 'Completed a practice set in Chapter 3 — 5/8 correct', when: '2 days ago', kind: 'practice' },
  { id: 'act-4', text: 'Reached 100 questions attempted', when: '4 days ago', kind: 'milestone' },
  { id: 'act-5', text: 'Completed a practice set in Chapter 2 — 7/10 correct', when: '5 days ago', kind: 'practice' },
];

// Derived dashboard figures from the sample attempts above.
export const stats = {
  attempted: attempts.reduce((sum, a) => sum + a.total, 0),
  correct: attempts.reduce((sum, a) => sum + a.correct, 0),
  accuracy: 0, // filled in below
  chaptersCompleted: new Set(attempts.map((a) => a.chapterId)).size,
};

stats.accuracy = Math.round((stats.correct / stats.attempted) * 100);

export function chapterTitle(id: string): string {
  return chapters.find((c) => c.id === id)?.title ?? 'Unknown chapter';
}

export function getQuestionsForChapter(chapterId: string): Question[] {
  return questions.filter((q) => q.chapterId === chapterId);
}
