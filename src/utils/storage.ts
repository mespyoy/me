import fs from 'fs';
import path from 'path';
import { MemoStore } from '../types';

const STORAGE_FILE = path.join(__dirname, '../../memos.json');

export const loadMemos = (): MemoStore => {
  try {
    if (fs.existsSync(STORAGE_FILE)) {
      const data = fs.readFileSync(STORAGE_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Failed to load memos:', error);
  }
  return { memos: [] };
};

export const saveMemos = (store: MemoStore): void => {
  try {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch (error) {
    console.error('Failed to save memos:', error);
  }
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
