
'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Lecture = {
  id: string;
  title: string;
  duration: string;
  xp: number;
  progress: number;
  status: 'Completed' | 'In Progress' | 'Not Started';
};

const initialLectures: Lecture[] = [
  {
    id: 'lecture-1',
    title: 'Introduction to Photosynthesis',
    duration: '12:45',
    xp: 50,
    progress: 100,
    status: 'Completed',
  },
  {
    id: 'lecture-2',
    title: 'The Amazing World of Fungi',
    duration: '15:20',
    xp: 75,
    progress: 40,
    status: 'In Progress',
  },
  {
    id: 'lecture-3',
    title: 'Ecosystems and Biomes',
    duration: '22:10',
    xp: 100,
    progress: 0,
    status: 'Not Started',
  },
];

interface LectureState {
  lectures: Lecture[];
  addLecture: (lecture: Lecture) => void;
}

export const useLectureStore = create<LectureState>()(
  persist(
    (set) => ({
      lectures: initialLectures,
      addLecture: (lecture) => {
        set((state) => ({
          lectures: [...state.lectures, lecture],
        }));
      },
    }),
    {
      name: 'lecture-storage',
    }
  )
);
