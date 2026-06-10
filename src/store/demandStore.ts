import { create } from 'zustand';
import type { Demand, DemandStatus } from '@/types';
import { mockDemands } from '@/data/demands';

interface DemandState {
  demands: Demand[];
  currentDemand: Demand | null;
  setCurrentDemand: (demand: Demand | null) => void;
  addDemand: (demand: Omit<Demand, 'id' | 'createdAt' | 'isFavorite'>) => void;
  toggleFavorite: (id: string) => void;
  updateDemandStatus: (id: string, status: DemandStatus) => void;
  closeDemand: (id: string) => void;
  getDemandsByStatus: (status: DemandStatus) => Demand[];
}

export const useDemandStore = create<DemandState>((set, get) => ({
  demands: mockDemands,
  currentDemand: null,

  setCurrentDemand: (demand) => set({ currentDemand: demand }),

  addDemand: (demandData) => {
    const newDemand: Demand = {
      ...demandData,
      id: `d${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      isFavorite: false,
    };
    set((state) => ({
      demands: [newDemand, ...state.demands],
    }));
  },

  toggleFavorite: (id) => {
    set((state) => ({
      demands: state.demands.map((d) =>
        d.id === id ? { ...d, isFavorite: !d.isFavorite } : d
      ),
    }));
  },

  updateDemandStatus: (id, status) => {
    set((state) => ({
      demands: state.demands.map((d) =>
        d.id === id ? { ...d, status } : d
      ),
    }));
  },

  closeDemand: (id) => {
    set((state) => ({
      demands: state.demands.map((d) =>
        d.id === id ? { ...d, status: 'closed' } : d
      ),
    }));
  },

  getDemandsByStatus: (status) => {
    return get().demands.filter((d) => d.status === status);
  },
}));
