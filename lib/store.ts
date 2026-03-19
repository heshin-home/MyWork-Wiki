import { create } from "zustand";

export type WorkspaceCategory = "kb" | "todo" | "vault";

export interface TodoItem {
  id: string;
  title: string;
  dueDate?: string;
  dueTime?: string;
  completed: boolean;
}

interface NexusState {
  activeCategory: WorkspaceCategory;
  todos: TodoItem[];
  vaultUnlocked: boolean;
  addTodo: (input: { title: string; dueDate?: string; dueTime?: string }) => void;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
  setCategory: (category: WorkspaceCategory) => void;
  unlockVault: (password: string) => boolean;
  lockVault: () => void;
}

const STORAGE_KEY = "nexus-wiki-state-v1";
const VAULT_PASSWORD = "nexus"; // demo 용 고정 패스워드

function loadInitialState():
  | Pick<NexusState, "todos" | "activeCategory" | "vaultUnlocked">
  | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function persistState(state: Pick<NexusState, "todos" | "activeCategory" | "vaultUnlocked">) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export const useNexusStore = create<NexusState>((set, get) => {
  let initial = {
    todos: [] as TodoItem[],
    activeCategory: "kb" as WorkspaceCategory,
    vaultUnlocked: false,
  };

  if (typeof window !== "undefined") {
    const loaded = loadInitialState();
    if (loaded) {
      initial = {
        ...initial,
        ...loaded,
      };
    }
  }

  return {
    ...initial,
    addTodo: ({ title, dueDate, dueTime }) => {
      const next: TodoItem = {
        id: crypto.randomUUID(),
        title,
        dueDate,
        dueTime,
        completed: false,
      };
      const state = get();
      const todos = [next, ...state.todos];
      const nextState = {
        todos,
        activeCategory: state.activeCategory,
        vaultUnlocked: state.vaultUnlocked,
      };
      persistState(nextState);
      set({ todos });
    },
    toggleTodo: (id) => {
      const state = get();
      const todos = state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      const nextState = {
        todos,
        activeCategory: state.activeCategory,
        vaultUnlocked: state.vaultUnlocked,
      };
      persistState(nextState);
      set({ todos });
    },
    removeTodo: (id) => {
      const state = get();
      const todos = state.todos.filter((t) => t.id !== id);
      const nextState = {
        todos,
        activeCategory: state.activeCategory,
        vaultUnlocked: state.vaultUnlocked,
      };
      persistState(nextState);
      set({ todos });
    },
    setCategory: (category) => {
      const state = get();
      const nextState = {
        todos: state.todos,
        activeCategory: category,
        vaultUnlocked: state.vaultUnlocked,
      };
      persistState(nextState);
      set({ activeCategory: category });
    },
    unlockVault: (password) => {
      const ok = password === VAULT_PASSWORD;
      const state = get();
      const nextState = {
        todos: state.todos,
        activeCategory: state.activeCategory,
        vaultUnlocked: ok,
      };
      persistState(nextState);
      set({ vaultUnlocked: ok });
      return ok;
    },
    lockVault: () => {
      const state = get();
      const nextState = {
        todos: state.todos,
        activeCategory: state.activeCategory,
        vaultUnlocked: false,
      };
      persistState(nextState);
      set({ vaultUnlocked: false });
    },
  };
});

