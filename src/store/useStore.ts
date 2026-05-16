import { create } from 'zustand';

interface AppState {
  isLoading: boolean;
  progress: number;
  activeSection: string;
  mousePosition: { x: number; y: number };
  setIsLoading: (loading: boolean) => void;
  setProgress: (progress: number) => void;
  setActiveSection: (section: string) => void;
  setMousePosition: (x: number, y: number) => void;
}

export const useStore = create<AppState>((set) => ({
  isLoading: true,
  progress: 0,
  activeSection: 'hero',
  mousePosition: { x: 0, y: 0 },
  
  setIsLoading: (loading) => set({ isLoading: loading }),
  setProgress: (progress) => set({ progress }),
  setActiveSection: (section) => set({ activeSection: section }),
  setMousePosition: (x, y) => set({ mousePosition: { x, y } }),
}));
