
import React, { useState, useEffect, useMemo } from 'react';
import { AppRoute, UserProfile, Question, ChatRoom } from './types';
import { QUESTIONS, MOCK_PROFILES } from './constants';
import LandingView from './views/Landing';
import OnboardingView from './views/Onboarding';
import DiscoveryView from './views/Discovery';
import ChatView from './views/Chat';
import ProfileView from './views/Profile';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.LANDING);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [selectedMatch, setSelectedMatch] = useState<UserProfile | null>(null);
  const [chats, setChats] = useState<ChatRoom[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  // Simple compatibility algorithm
  const calculateCompatibility = (u1: UserProfile, u2: UserProfile) => {
    let score = 0;
    let totalWeight = 0;
    
    QUESTIONS.forEach(q => {
      const a1 = u1.answers[q.id];
      const a2 = u2.answers[q.id];
      if (a1 !== undefined && a2 !== undefined) {
        // Higher similarity = better score
        const diff = Math.abs(a1 - a2);
        const maxDiff = Math.max(...q.options.map(o => o.value)) - Math.min(...q.options.map(o => o.value));
        const normalized = 1 - (diff / (maxDiff || 1));
        score += normalized * q.weight;
        totalWeight += q.weight;
      }
    });

    const finalPercent = Math.round((score / totalWeight) * 100);
    return Math.max(60, Math.min(99, finalPercent)); // Base 60% match for premium vibes
  };

  const startOnboarding = () => setCurrentRoute(AppRoute.ONBOARDING);
  
  const handleOnboardingComplete = (data: Partial<UserProfile>) => {
    const newUser: UserProfile = {
      id: 'me',
      name: data.name || 'User',
      age: data.age || 25,
      location: data.location || 'Your City',
      bio: data.bio || '',
      images: ['https://picsum.photos/seed/me/600/800'],
      tags: ['Ambitious', 'Curious'],
      loveLanguage: 'Quality Time',
      goal: data.goal || 'Relationship',
      answers: data.answers || {},
    };
    setCurrentUser(newUser);
    setCurrentRoute(AppRoute.DISCOVERY);
  };

  const openChat = (match: UserProfile) => {
    let chat = chats.find(c => c.participants.includes(match.id));
    if (!chat) {
      chat = {
        id: `chat_${Date.now()}`,
        participants: ['me', match.id],
        messages: []
      };
      setChats([...chats, chat]);
    }
    setActiveChatId(chat.id);
    setSelectedMatch(match);
    setCurrentRoute(AppRoute.CHAT);
  };

  const navigateTo = (route: AppRoute) => setCurrentRoute(route);

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-[#0D0D0D] shadow-2xl flex flex-col overflow-hidden">
      {currentRoute === AppRoute.LANDING && <LandingView onStart={startOnboarding} />}
      
      {currentRoute === AppRoute.ONBOARDING && (
        <OnboardingView onComplete={handleOnboardingComplete} />
      )}

      {currentRoute === AppRoute.DISCOVERY && currentUser && (
        <DiscoveryView 
          profiles={MOCK_PROFILES} 
          currentUser={currentUser}
          onChat={openChat}
          onLike={(p) => console.log('Liked', p.name)}
          onProfileClick={(p) => { setSelectedMatch(p); setCurrentRoute(AppRoute.PROFILE); }}
          calculateCompatibility={calculateCompatibility}
          navigateTo={navigateTo}
        />
      )}

      {currentRoute === AppRoute.CHAT && currentUser && selectedMatch && (
        <ChatView 
          match={selectedMatch} 
          currentUser={currentUser}
          onBack={() => setCurrentRoute(AppRoute.DISCOVERY)}
        />
      )}

      {currentRoute === AppRoute.PROFILE && selectedMatch && currentUser && (
        <ProfileView 
          match={selectedMatch} 
          currentUser={currentUser}
          onBack={() => setCurrentRoute(AppRoute.DISCOVERY)}
          onMessage={() => openChat(selectedMatch)}
          calculateCompatibility={calculateCompatibility}
        />
      )}

      {/* Persistent Bottom Nav for Main App Area */}
      {[AppRoute.DISCOVERY, AppRoute.PROFILE, AppRoute.ADMIN].includes(currentRoute) && (
        <nav className="fixed bottom-0 max-w-md w-full glass-card h-20 flex justify-around items-center px-6 border-t border-white/5 z-50 rounded-t-3xl">
          <button onClick={() => setCurrentRoute(AppRoute.DISCOVERY)} className={`p-2 transition-colors ${currentRoute === AppRoute.DISCOVERY ? 'text-[#FF2D8D]' : 'text-gray-500'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </button>
          <button onClick={() => setCurrentRoute(AppRoute.CHAT)} className={`p-2 transition-colors ${currentRoute === AppRoute.CHAT ? 'text-[#FF2D8D]' : 'text-gray-500'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
          </button>
          <button className="p-2 text-gray-500"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg></button>
        </nav>
      )}
    </div>
  );
};

export default App;
