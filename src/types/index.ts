export interface Memo {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  tags: string[];
  completed: boolean;
}

export interface MemoStore {
  memos: Memo[];
}
