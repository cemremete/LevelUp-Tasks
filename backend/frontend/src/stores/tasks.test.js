import { setActivePinia, createPinia } from 'pinia';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useTaskStore } from './tasks';
import api from '@/services/api';

// TODO: Add more comprehensive error handling tests
// FIXME: Add tests for task filtering and sorting
vi.mock('@/services/api');

describe('Task Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
  });

  describe('fetchTasks', () => {
    it('should fetch tasks successfully', async () => {
      // Test basic task fetching functionality
      const mockTasks = [
        { id: '1', title: 'Task 1', status: 'pending', xpReward: 25 },
        { id: '2', title: 'Task 2', status: 'completed', xpReward: 50 }
      ];

      api.get.mockResolvedValue({ data: mockTasks });

      const store = useTaskStore();
      await store.fetchTasks();

      expect(store.tasks).toEqual(mockTasks);
      expect(store.loading).toBe(false);
      expect(store.error).toBeNull();
    });

    it('should handle fetch error', async () => {
      api.get.mockRejectedValue({
        response: { data: { error: 'Failed to fetch' } }
      });

      const store = useTaskStore();
      await store.fetchTasks();

      expect(store.tasks).toEqual([]);
      expect(store.error).toBe('Failed to fetch');
    });

    it('should apply filters to request', async () => {
      api.get.mockResolvedValue({ data: [] });

      const store = useTaskStore();
      await store.fetchTasks({ status: 'pending', priority: 'high' });

      expect(api.get).toHaveBeenCalledWith(
        expect.stringContaining('status=pending')
      );
      expect(api.get).toHaveBeenCalledWith(
        expect.stringContaining('priority=high')
      );
    });
  });

  describe('createTask', () => {
    it('should create task successfully', async () => {
      const newTask = {
        id: '3',
        title: 'New Task',
        status: 'pending',
        xpReward: 25
      };

      api.post.mockResolvedValue({ data: newTask });

      const store = useTaskStore();
      const result = await store.createTask({
        title: 'New Task',
        difficulty: 'medium'
      });

      expect(result).toEqual(newTask);
      expect(store.tasks[0]).toEqual(newTask);
      expect(store.error).toBeNull();
    });

    it('should handle create error', async () => {
      api.post.mockRejectedValue({
        response: { data: { error: 'Validation failed' } }
      });

      const store = useTaskStore();
      const result = await store.createTask({ title: '' });

      expect(result).toBeNull();
      expect(store.error).toBe('Validation failed');
    });
  });

  describe('completeTask', () => {
    it('should complete task and return XP gained', async () => {
      const mockResponse = {
        task: { id: '1', status: 'completed' },
        xpGained: 50,
        totalXp: 550,
        level: 2,
        leveledUp: false
      };

      api.patch.mockResolvedValue({ data: mockResponse });

      const store = useTaskStore();
      store.tasks = [{ id: '1', status: 'pending', xpReward: 50 }];

      const result = await store.completeTask('1');

      expect(result).toEqual(mockResponse);
      expect(store.tasks[0].status).toBe('completed');
    });

    it('should handle level up notification', async () => {
      const mockResponse = {
        task: { id: '1', status: 'completed' },
        xpGained: 100,
        totalXp: 1000,
        level: 3,
        leveledUp: true
      };

      api.patch.mockResolvedValue({ data: mockResponse });

      const store = useTaskStore();
      store.tasks = [{ id: '1', status: 'pending' }];

      const result = await store.completeTask('1');

      expect(result.leveledUp).toBe(true);
      expect(result.level).toBe(3);
    });
  });

  describe('computed properties', () => {
    it('should filter pending tasks', () => {
      const store = useTaskStore();
      store.tasks = [
        { id: '1', status: 'pending' },
        { id: '2', status: 'completed' },
        { id: '3', status: 'pending' }
      ];

      expect(store.pendingTasks).toHaveLength(2);
      expect(store.pendingTasks.every(t => t.status === 'pending')).toBe(true);
    });

    it('should filter completed tasks', () => {
      const store = useTaskStore();
      store.tasks = [
        { id: '1', status: 'pending' },
        { id: '2', status: 'completed' },
        { id: '3', status: 'completed' }
      ];

      expect(store.completedTasks).toHaveLength(2);
      expect(store.completedTasks.every(t => t.status === 'completed')).toBe(true);
    });

    it('should filter in-progress tasks', () => {
      const store = useTaskStore();
      store.tasks = [
        { id: '1', status: 'in_progress' },
        { id: '2', status: 'completed' },
        { id: '3', status: 'in_progress' }
      ];

      expect(store.inProgressTasks).toHaveLength(2);
      expect(store.inProgressTasks.every(t => t.status === 'in_progress')).toBe(true);
    });
  });

  describe('deleteTask', () => {
    it('should delete task successfully', async () => {
      api.delete.mockResolvedValue({ data: { success: true } });

      const store = useTaskStore();
      store.tasks = [
        { id: '1', title: 'Task 1' },
        { id: '2', title: 'Task 2' }
      ];

      const result = await store.deleteTask('1');

      expect(result).toBe(true);
      expect(store.tasks).toHaveLength(1);
      expect(store.tasks[0].id).toBe('2');
    });
  });
});
