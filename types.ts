
export type UserProfile = {
  id: string;
  name: string;
  age: number;
  location: string;
  bio: string;
  images: string[];
  tags: string[];
  loveLanguage: string;
  goal: 'Relationship' | 'Casual' | 'Friendship' | 'Marriage';
  answers: Record<string, number>;
};

export type Question = {
  id: string;
  text: string;
  category: string;
  options: { text: string; value: number }[];
  weight: number;
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  isIcebreaker?: boolean;
};

export type ChatRoom = {
  id: string;
  participants: [string, string];
  messages: Message[];
};

export enum AppRoute {
  LANDING = 'landing',
  ONBOARDING = 'onboarding',
  DISCOVERY = 'discovery',
  CHAT = 'chat',
  PROFILE = 'profile',
  ADMIN = 'admin'
}
