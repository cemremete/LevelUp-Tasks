import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import XPBar from '@/components/gamification/XPBar.vue';

describe('XPBar', () => {
  it('displays current XP and level correctly', () => {
    const props = {
      currentXp: 250,
      level: 2,
      xpToNextLevel: 150,
      progressPercent: 62.5
    };

    const wrapper = mount(XPBar, {
      props
    });

    expect(wrapper.text()).toContain('250 XP');
    expect(wrapper.text()).toContain('Level 2');
    expect(wrapper.text()).toContain('62.5%');
  });

  it('shows correct progress bar width', () => {
    const props = {
      currentXp: 250,
      level: 2,
      xpToNextLevel: 150,
      progressPercent: 62.5
    };

    const wrapper = mount(XPBar, {
      props
    });

    const progressBar = wrapper.find('.progress-bar');
    expect(progressBar.attributes('style')).toContain('width: 62.5%');
  });

  it('displays XP needed for next level', () => {
    const props = {
      currentXp: 250,
      level: 2,
      xpToNextLevel: 150,
      progressPercent: 62.5
    };

    const wrapper = mount(XPBar, {
      props
    });

    expect(wrapper.text()).toContain('150 to Level 3');
  });

  it('handles level 1 correctly', () => {
    const props = {
      currentXp: 50,
      level: 1,
      xpToNextLevel: 50,
      progressPercent: 50
    };

    const wrapper = mount(XPBar, {
      props
    });

    expect(wrapper.text()).toContain('50 XP');
    expect(wrapper.text()).toContain('Level 1');
    expect(wrapper.text()).toContain('50 to Level 2');
  });

  it('shows 100% progress when at max level', () => {
    const props = {
      currentXp: 10000,
      level: 10,
      xpToNextLevel: 0,
      progressPercent: 100
    };

    const wrapper = mount(XPBar, {
      props
    });

    expect(wrapper.text()).toContain('10,000 XP');
    expect(wrapper.text()).toContain('Level 10');
    expect(wrapper.text()).toContain('Max Level');
  });

  it('displays level up animation when leveling up', () => {
    const props = {
      currentXp: 400,
      level: 2,
      xpToNextLevel: 500,
      progressPercent: 0,
      isLevelingUp: true
    };

    const wrapper = mount(XPBar, {
      props
    });

    expect(wrapper.find('.level-up-animation').exists()).toBe(true);
    expect(wrapper.text()).toContain('LEVEL UP!');
  });

  it('shows different colors for different progress levels', () => {
    // Low progress
    const lowProps = {
      currentXp: 10,
      level: 1,
      xpToNextLevel: 90,
      progressPercent: 10
    };

    const lowWrapper = mount(XPBar, {
      props: lowProps
    });

    expect(lowWrapper.find('.progress-low').exists()).toBe(true);

    // High progress
    const highProps = {
      currentXp: 80,
      level: 1,
      xpToNextLevel: 20,
      progressPercent: 80
    };

    const highWrapper = mount(XPBar, {
      props: highProps
    });

    expect(highWrapper.find('.progress-high').exists()).toBe(true);
  });

  it('formats large XP numbers correctly', () => {
    const props = {
      currentXp: 15000,
      level: 12,
      xpToNextLevel: 5000,
      progressPercent: 75
    };

    const wrapper = mount(XPBar, {
      props
    });

    expect(wrapper.text()).toContain('15,000 XP');
    expect(wrapper.text()).toContain('5,000 to Level 13');
  });
});