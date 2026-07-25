import fs from 'fs';
import path from 'path';
import { memoService } from './memoService';

const TEST_STORAGE_FILE = path.join(__dirname, '../../memos.json');

const cleanStorage = () => {
  if (fs.existsSync(TEST_STORAGE_FILE)) {
    fs.unlinkSync(TEST_STORAGE_FILE);
  }
};

beforeEach(() => {
  cleanStorage();
});

afterAll(() => {
  cleanStorage();
});

describe('memoService', () => {
  describe('create', () => {
    it('should create a new memo', () => {
      const memo = memoService.create('Test Title', 'Test Content', ['tag1', 'tag2']);
      expect(memo.id).toBeDefined();
      expect(memo.title).toBe('Test Title');
      expect(memo.content).toBe('Test Content');
      expect(memo.tags).toEqual(['tag1', 'tag2']);
      expect(memo.completed).toBe(false);
      expect(memo.createdAt).toBeDefined();
      expect(memo.updatedAt).toBeDefined();
    });
  });

  describe('getAll', () => {
    it('should return empty array when no memos exist', () => {
      const memos = memoService.getAll();
      expect(memos).toEqual([]);
    });

    it('should return all memos sorted by updatedAt descending', async () => {
      memoService.create('First', 'Content 1');
      await new Promise((resolve) => setTimeout(resolve, 5));
      memoService.create('Second', 'Content 2');
      await new Promise((resolve) => setTimeout(resolve, 5));
      memoService.create('Third', 'Content 3');

      const memos = memoService.getAll();
      expect(memos.length).toBe(3);
      expect(memos[0].title).toBe('Third');
      expect(memos[1].title).toBe('Second');
      expect(memos[2].title).toBe('First');
    });
  });

  describe('getById', () => {
    it('should return memo by id', () => {
      const memo = memoService.create('Test', 'Content');
      const found = memoService.getById(memo.id);
      expect(found).toBeDefined();
      expect(found?.title).toBe('Test');
    });

    it('should return undefined when memo not found', () => {
      const found = memoService.getById('non-existent-id');
      expect(found).toBeUndefined();
    });
  });

  describe('update', () => {
    it('should update memo fields', async () => {
      const memo = memoService.create('Old Title', 'Old Content');
      await new Promise((resolve) => setTimeout(resolve, 5));
      const updated = memoService.update(memo.id, {
        title: 'New Title',
        content: 'New Content',
      });

      expect(updated).toBeDefined();
      expect(updated?.title).toBe('New Title');
      expect(updated?.content).toBe('New Content');
      expect(updated?.updatedAt).toBeGreaterThan(memo.updatedAt);
    });

    it('should return null when memo not found', () => {
      const updated = memoService.update('non-existent-id', { title: 'New Title' });
      expect(updated).toBeNull();
    });
  });

  describe('delete', () => {
    it('should delete memo by id', () => {
      const memo = memoService.create('To Delete', 'Content');
      const result = memoService.delete(memo.id);
      expect(result).toBe(true);
      expect(memoService.getById(memo.id)).toBeUndefined();
    });

    it('should return false when memo not found', () => {
      const result = memoService.delete('non-existent-id');
      expect(result).toBe(false);
    });
  });

  describe('toggleComplete', () => {
    it('should toggle completed status', () => {
      const memo = memoService.create('Test', 'Content');
      expect(memo.completed).toBe(false);

      const toggled = memoService.toggleComplete(memo.id);
      expect(toggled?.completed).toBe(true);

      const toggledAgain = memoService.toggleComplete(memo.id);
      expect(toggledAgain?.completed).toBe(false);
    });
  });

  describe('search', () => {
    it('should search by title', () => {
      memoService.create('Buy milk', 'Remember to buy milk');
      memoService.create('Buy eggs', 'Remember to buy eggs');
      memoService.create('Read book', 'Read programming book');

      const results = memoService.search('milk');
      expect(results.length).toBe(1);
      expect(results[0].title).toBe('Buy milk');
    });

    it('should search by content', () => {
      memoService.create('Note 1', 'Meeting at 3pm');
      memoService.create('Note 2', 'Lunch at noon');

      const results = memoService.search('3pm');
      expect(results.length).toBe(1);
      expect(results[0].title).toBe('Note 1');
    });

    it('should search by tags', () => {
      memoService.create('Work task', 'Do work', ['work']);
      memoService.create('Personal task', 'Do personal', ['personal']);

      const results = memoService.search('work');
      expect(results.length).toBe(1);
      expect(results[0].title).toBe('Work task');
    });
  });

  describe('getByTag', () => {
    it('should get memos by tag', () => {
      memoService.create('Task 1', 'Content', ['urgent']);
      memoService.create('Task 2', 'Content', ['urgent']);
      memoService.create('Task 3', 'Content', ['normal']);

      const results = memoService.getByTag('urgent');
      expect(results.length).toBe(2);
    });

    it('should be case insensitive', () => {
      memoService.create('Task', 'Content', ['Urgent']);

      const results = memoService.getByTag('urgent');
      expect(results.length).toBe(1);
    });
  });

  describe('getStats', () => {
    it('should return correct stats', () => {
      memoService.create('Task 1', 'Content');
      memoService.create('Task 2', 'Content');
      memoService.create('Task 3', 'Content');

      const memo = memoService.getAll()[0];
      memoService.toggleComplete(memo.id);

      const stats = memoService.getStats();
      expect(stats.total).toBe(3);
      expect(stats.completed).toBe(1);
      expect(stats.active).toBe(2);
    });
  });
});
