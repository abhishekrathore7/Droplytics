import { create } from 'zustand';
import { DatasetMeta, InsightItem, ChatMessage, ColumnSchema } from '@/types';

interface AppState {
  dataset: DatasetMeta | null;
  insights: InsightItem[];
  chatHistory: ChatMessage[];
  isAnalyzing: boolean;
  isGeneratingInsights: boolean;
  uploadProgress: number;
  error: string | null;

  setDataset: (dataset: DatasetMeta | null) => void;
  setInsights: (insights: InsightItem[]) => void;
  addChatMessage: (msg: ChatMessage) => void;
  clearChat: () => void;
  setAnalyzing: (v: boolean) => void;
  setGeneratingInsights: (v: boolean) => void;
  setUploadProgress: (v: number) => void;
  setError: (e: string | null) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  dataset: null,
  insights: [],
  chatHistory: [],
  isAnalyzing: false,
  isGeneratingInsights: false,
  uploadProgress: 0,
  error: null,

  setDataset: (dataset) => set({ dataset }),
  setInsights: (insights) => set({ insights }),
  addChatMessage: (msg) =>
    set((state) => ({ chatHistory: [...state.chatHistory, msg] })),
  clearChat: () => set({ chatHistory: [] }),
  setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
  setGeneratingInsights: (isGeneratingInsights) => set({ isGeneratingInsights }),
  setUploadProgress: (uploadProgress) => set({ uploadProgress }),
  setError: (error) => set({ error }),
  reset: () =>
    set({
      dataset: null,
      insights: [],
      chatHistory: [],
      isAnalyzing: false,
      uploadProgress: 0,
      error: null,
    }),
}));
