import { Memo } from '../types';
import { loadMemos, saveMemos, generateId } from '../utils/storage';

export const memoService = {
  getAll: (): Memo[] => {
    const store = loadMemos();
    return store.memos.sort((a, b) => b.updatedAt - a.updatedAt);
  },

  getById: (id: string): Memo | undefined => {
    const store = loadMemos();
    return store.memos.find((memo) => memo.id === id);
  },

  create: (title: string, content: string, tags: string[] = []): Memo => {
    const store = loadMemos();
    const now = Date.now();
    const memo: Memo = {
      id: generateId(),
      title,
      content,
      createdAt: now,
      updatedAt: now,
      tags,
      completed: false,
    };
    store.memos.push(memo);
    saveMemos(store);
    return memo;
  },

  update: (
    id: string,
    updates: Partial<Pick<Memo, 'title' | 'content' | 'tags' | 'completed'>>
  ): Memo | null => {
    const store = loadMemos();
    const index = store.memos.findIndex((memo) => memo.id === id);
    if (index === -1) return null;

    store.memos[index] = {
      ...store.memos[index],
      ...updates,
      updatedAt: Date.now(),
    };
    saveMemos(store);
    return store.memos[index];
  },

  delete: (id: string): boolean => {
    const store = loadMemos();
    const initialLength = store.memos.length;
    store.memos = store.memos.filter((memo) => memo.id !== id);
    if (store.memos.length < initialLength) {
      saveMemos(store);
      return true;
    }
    return false;
  },

  toggleComplete: (id: string): Memo | null => {
    const store = loadMemos();
    const index = store.memos.findIndex((memo) => memo.id === id);
    if (index === -1) return null;

    store.memos[index] = {
      ...store.memos[index],
      completed: !store.memos[index].completed,
      updatedAt: Date.now(),
    };
    saveMemos(store);
    return store.memos[index];
  },

  search: (query: string): Memo[] => {
    const store = loadMemos();
    const lowerQuery = query.toLowerCase();
    return store.memos.filter(
      (memo) =>
        memo.title.toLowerCase().includes(lowerQuery) ||
        memo.content.toLowerCase().includes(lowerQuery) ||
        memo.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
  },

  getByTag: (tag: string): Memo[] => {
    const store = loadMemos();
    const lowerTag = tag.toLowerCase();
    return store.memos.filter((memo) =>
      memo.tags.some((t) => t.toLowerCase() === lowerTag)
    );
  },

  getStats: () => {
    const store = loadMemos();
    const total = store.memos.length;
    const completed = store.memos.filter((m) => m.completed).length;
    const active = total - completed;
    return { total, completed, active };
  },
};
