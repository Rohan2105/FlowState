import { create } from 'zustand';

interface BuilderState {
  schema: any | null;
  isGenerating: boolean;
  setSchema: (schema: any) => void;
  setIsGenerating: (status: boolean) => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  schema: null,
  isGenerating: false,
  setSchema: (schema) => set({ schema }),
  setIsGenerating: (status) => set({ isGenerating: status }),
}));
