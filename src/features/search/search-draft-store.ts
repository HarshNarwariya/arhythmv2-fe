import { create } from "zustand";

type SearchDraftState = {
  draft: string;
  setDraft: (draft: string) => void;
  resetDraft: () => void;
};

export const useSearchDraftStore = create<SearchDraftState>((set) => ({
  draft: "",
  setDraft: (draft) => set({ draft }),
  resetDraft: () => set({ draft: "" }),
}));