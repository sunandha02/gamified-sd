
'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Doubt = {
  id: string;
  studentName: string;
  question: string;
  createdAt: Date;
};

export type Lecture = {
  id: string;
  title: string;
  duration: string;
  xp: number;
  progress: number;
  status: 'Completed' | 'In Progress' | 'Not Started';
  doubts: Doubt[];
};

const initialLectures: Lecture[] = [
  {
    id: 'lecture-1',
    title: 'Introduction to Photosynthesis',
    duration: '12:45',
    xp: 50,
    progress: 100,
    status: 'Completed',
    doubts: [],
  },
  {
    id: 'lecture-2',
    title: 'The Amazing World of Fungi',
    duration: '15:20',
    xp: 75,
    progress: 40,
    status: 'In Progress',
    doubts: [],
  },
  {
    id: 'lecture-3',
    title: 'Ecosystems and Biomes',
    duration: '22:10',
    xp: 100,
    progress: 0,
    status: 'Not Started',
    doubts: [],
  },
];

interface LectureState {
  lectures: Lecture[];
  addLecture: (lecture: Omit<Lecture, 'doubts'>) => void;
  addDoubt: (lectureId: string, doubt: { question: string; studentName: string }) => void;
}

export const useLectureStore = create<LectureState>()(
  persist(
    (set, get) => ({
      lectures: initialLectures,
      addLecture: (lecture) => {
        set((state) => ({
          lectures: [...state.lectures, { ...lecture, doubts: [] }],
        }));
      },
      addDoubt: (lectureId, { question, studentName }) => {
        const newDoubt: Doubt = {
          id: `doubt-${Date.now()}`,
          question,
          studentName,
          createdAt: new Date(),
        };

        set(state => ({
          lectures: state.lectures.map(lecture => 
            lecture.id === lectureId 
              ? { ...lecture, doubts: [...lecture.doubts, newDoubt] }
              : lecture
          )
        }))
      },
    }),
    {
      name: 'lecture-storage-v2', // v2 to include doubts
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const { state } = JSON.parse(str);
          return {
            ...state,
            lectures: state.lectures.map((l: any) => ({
              ...l,
              doubts: l.doubts ? l.doubts.map((d: any) => ({ ...d, createdAt: new Date(d.createdAt) })) : [],
            })),
          };
        },
        setItem: (name, newValue: any) => {
          const str = JSON.stringify({
            ...newValue,
            state: {
              ...newValue.state,
              lectures: newValue.state.lectures.map((l: any) => ({
                ...l,
                doubts: l.doubts ? l.doubts.map((d: any) => ({ ...d, createdAt: d.createdAt.toISOString() })) : [],
              })),
            },
          });
          localStorage.setItem(name, str);
        },
        removeItem: (name) => localStorage.removeItem(name),
      }
    }
  )
);
