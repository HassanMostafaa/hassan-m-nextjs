import { create } from "zustand";

interface ResumeModalState {
  isOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
}

export const useResumeModalStore = create<ResumeModalState>((set) => ({
  isOpen: false,
  openResume: () => set({ isOpen: true }),
  closeResume: () => set({ isOpen: false }),
}));
