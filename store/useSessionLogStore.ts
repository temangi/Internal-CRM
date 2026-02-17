import { create } from 'zustand';
import type { SessionLogEntry } from '@/types/application';

interface SessionLogState {
  entries: SessionLogEntry[];
  addEntry: (clientName: string, message: string) => void;
  clearEntries: () => void;
}

let idCounter = 0;
function generateId(): string {
  idCounter += 1;
  return `log-${idCounter}-${Date.now()}`;
}

export const useSessionLogStore = create<SessionLogState>((set) => ({
  entries: [],

  addEntry: (clientName, message) =>
    set((state) => ({
      entries: [
        ...state.entries,
        { id: generateId(), timestamp: Date.now(), clientName, message },
      ],
    })),

  clearEntries: () => set({ entries: [] }),
}));
