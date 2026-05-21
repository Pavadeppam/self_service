import { create } from 'zustand';
import { BusinessContext, Mapping, BusinessModel } from '@/types';
import { MOCKED_MAPPINGS } from '@/data/mock';

type Screen = 'landing' | 'workspace' | 'review';

interface AppState {
  currentScreen: Screen;
  businessContext: BusinessContext;
  mappings: Mapping[];
  setScreen: (screen: Screen) => void;
  setBusinessContext: (context: Partial<BusinessContext>) => void;
  updateMapping: (id: string, updates: Partial<Mapping>) => void;
  acceptMapping: (id: string) => void;
  rejectMapping: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentScreen: 'landing',
  businessContext: {
    model: '',
    department: '',
    category: '',
    season: '',
    region: '',
    channel: '',
  },
  mappings: MOCKED_MAPPINGS,
  setScreen: (screen) => set({ currentScreen: screen }),
  setBusinessContext: (context) =>
    set((state) => ({
      businessContext: { ...state.businessContext, ...context },
    })),
  updateMapping: (id, updates) =>
    set((state) => ({
      mappings: state.mappings.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    })),
  acceptMapping: (id) =>
    set((state) => ({
      mappings: state.mappings.map((m) =>
        m.id === id ? { ...m, status: 'Accepted' } : m
      ),
    })),
  rejectMapping: (id) =>
    set((state) => ({
      mappings: state.mappings.map((m) =>
        m.id === id ? { ...m, status: 'Needs Review' } : m
      ),
    })),
}));
