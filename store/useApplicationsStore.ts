import { create } from 'zustand';
import type { Application, ApplicationStatus } from '@/types/application';
import { fetchApplications, updateApplication } from '@/lib/api';

interface ApplicationsState {
  applications: Application[];
  isLoading: boolean;
  error: string | null;
  loadApplications: () => Promise<void>;
  updateApplicationById: (
    id: string,
    payload: { newLimit?: number; status?: ApplicationStatus }
  ) => Promise<void>;
  getApplicationById: (id: string) => Application | undefined;
}

export const useApplicationsStore = create<ApplicationsState>((set, get) => ({
  applications: [],
  isLoading: false,
  error: null,

  loadApplications: async () => {
    set({ isLoading: true, error: null });
    try {
      const applications = await fetchApplications();
      set({ applications, isLoading: false });
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : 'Ошибка загрузки заявок',
        isLoading: false,
      });
    }
  },

  updateApplicationById: async (id, payload) => {
    set({ error: null });
    try {
      const updated = await updateApplication(id, payload);
      set((state) => ({
        applications: state.applications.map((a) => (a.id === id ? updated : a)),
      }));
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : 'Ошибка обновления заявки',
      });
      throw e;
    }
  },

  getApplicationById: (id) => get().applications.find((a) => a.id === id),
}));
