
import { Question, UserProfile } from './types';

export const THEME_COLORS = {
  primary: '#0D0D0D',
  hotPink: '#FF2D8D',
  neonPink: '#FF66B2',
  charcoal: '#1A1A1A',
};

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    text: 'How do you prefer to spend your weekends?',
    category: 'Lifestyle',
    weight: 0.8,
    options: [
      { text: 'Adventuring outdoors', value: 1 },
      { text: 'Socializing at a lounge', value: 2 },
      { text: 'Cozy movie marathon', value: 3 },
      { text: 'Working on personal projects', value: 4 },
    ],
  },
  {
    id: 'q2',
    text: 'What’s your communication style during conflict?',
    category: 'Communication',
    weight: 1.0,
    options: [
      { text: 'Address it immediately', value: 1 },
      { text: 'Take time to process first', value: 2 },
      { text: 'Write down my feelings', value: 3 },
      { text: 'Avoid and hope it blows over', value: 4 },
    ],
  },
  {
    id: 'q3',
    text: 'Which love language resonates most with you?',
    category: 'Romance',
    weight: 1.2,
    options: [
      { text: 'Words of Affirmation', value: 1 },
      { text: 'Quality Time', value: 2 },
      { text: 'Physical Touch', value: 3 },
      { text: 'Acts of Service', value: 4 },
      { text: 'Receiving Gifts', value: 5 },
    ],
  },
  {
    id: 'q4',
    text: 'What are you looking for?',
    category: 'Goals',
    weight: 1.5,
    options: [
      { text: 'Long-term Commitment', value: 1 },
      { text: 'Marriage-minded Dating', value: 2 },
      { text: 'Casual Connection', value: 3 },
      { text: 'Just seeing where it goes', value: 4 },
    ],
  },
];

export const MOCK_PROFILES: UserProfile[] = [
  {
    id: 'u2',
    name: 'Seraphina',
    age: 26,
    location: 'New York, NY',
    bio: 'Art curator by day, rooftop cocktail enthusiast by night. Looking for someone who appreciates the finer things and a good laugh.',
    images: ['https://picsum.photos/seed/sera/600/800'],
    tags: ['Ambitious', 'Adventurous', 'Curious'],
    loveLanguage: 'Words of Affirmation',
    goal: 'Relationship',
    answers: { q1: 2, q2: 1, q3: 1, q4: 1 },
  },
  {
    id: 'u3',
    name: 'Julian',
    age: 29,
    location: 'Brooklyn, NY',
    bio: 'Software architect, vinyl collector, and amateur chef. I believe the best dates start with good coffee and end with deep conversations.',
    images: ['https://picsum.photos/seed/julian/600/800'],
    tags: ['Introvert', 'Creative', 'Nerd'],
    loveLanguage: 'Quality Time',
    goal: 'Marriage',
    answers: { q1: 3, q2: 2, q3: 2, q4: 2 },
  },
  {
    id: 'u4',
    name: 'Valentina',
    age: 24,
    location: 'Los Angeles, CA',
    bio: 'Fitness coach and wellness junkie. Life is too short for boring conversations and bad energy.',
    images: ['https://picsum.photos/seed/val/600/800'],
    tags: ['Energetic', 'Goal-oriented', 'Outspoken'],
    loveLanguage: 'Physical Touch',
    goal: 'Casual',
    answers: { q1: 1, q2: 1, q3: 3, q4: 3 },
  },
];
