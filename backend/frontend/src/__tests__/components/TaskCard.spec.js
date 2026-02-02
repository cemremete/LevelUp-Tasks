import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import TaskCard from '@/components/tasks/TaskCard.vue';

describe('TaskCard', () => {
  it('renders task information correctly', () => {
    const task = {
      id: '1',
      title: 'Test Task',
      description: 'Test Description',
      status: 'pending',
      priority: 'medium',
      difficulty: 'easy',
      xpReward: 25,
      createdAt: '2024-01-01T00:00:00Z'
    };

    const wrapper = mount(TaskCard, {
      props: { task }
    });

    expect(wrapper.text()).toContain('Test Task');
    expect(wrapper.text()).toContain('Test Description');
    expect(wrapper.text()).toContain('25 XP');
  });

  it('shows correct status styling', () => {
    const task = {
      id: '1',
      title: 'Test Task',
      status: 'completed',
      priority: 'medium',
      difficulty: 'easy',
      xpReward: 25
    };

    const wrapper = mount(TaskCard, {
      props: { task }
    });

    expect(wrapper.find('.task-completed').exists()).toBe(true);
  });

  it('emits complete event when complete button is clicked', async () => {
    const task = {
      id: '1',
      title: 'Test Task',
      status: 'pending',
      priority: 'medium',
      difficulty: 'easy',
      xpReward: 25
    };

    const wrapper = mount(TaskCard, {
      props: { task }
    });

    await wrapper.find('.complete-btn').trigger('click');
    
    expect(wrapper.emitted('complete')).toBeTruthy();
    expect(wrapper.emitted('complete')[0]).toEqual(['1']);
  });

  it('displays priority badge correctly', () => {
    const task = {
      id: '1',
      title: 'Test Task',
      status: 'pending',
      priority: 'high',
      difficulty: 'easy',
      xpReward: 25
    };

    const wrapper = mount(TaskCard, {
      props: { task }
    });

    expect(wrapper.find('.priority-high').exists()).toBe(true);
    expect(wrapper.text()).toContain('high');
  });

  it('shows difficulty indicator', () => {
    const task = {
      id: '1',
      title: 'Test Task',
      status: 'pending',
      priority: 'medium',
      difficulty: 'hard',
      xpReward: 50
    };

    const wrapper = mount(TaskCard, {
      props: { task }
    });

    expect(wrapper.find('.difficulty-hard').exists()).toBe(true);
    expect(wrapper.text()).toContain('hard');
  });
});