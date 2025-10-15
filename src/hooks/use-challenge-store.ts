
'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Challenge = {
  id: string;
  question: string;
  xp: number;
};

interface ChallengeState {
  challenges: Challenge[];
  addChallenge: (question: string) => void;
  submitAnswer: (challengeId: string, answer: string) => void;
}

export const useChallengeStore = create<ChallengeState>()(
  persist(
    (set, get) => ({
      challenges: [
        {
          id: 'challenge-1',
          question: 'What are three simple habits you can adopt this week to reduce your personal water consumption at home?',
          xp: 50,
        },
      ],
      addChallenge: (question) => {
        const newChallenge: Challenge = {
          id: `challenge-${get().challenges.length + 1}`,
          question,
          xp: Math.floor(Math.random() * 50) + 50, // Random XP between 50 and 100
        };
        set((state) => ({
          challenges: [...state.challenges, newChallenge],
        }));
      },
      submitAnswer: (challengeId, answer) => {
        // In a real app, you would handle the answer submission logic here.
        // For now, this is just a placeholder.
        console.log(`Answer for challenge ${challengeId}: ${answer}`);
      },
    }),
    {
      name: 'challenge-storage', // unique name for localStorage
    }
  )
);
