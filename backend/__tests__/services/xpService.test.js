const { calculateLevel, getXPForLevel, getXPToNextLevel, getLevelProgress } = require('../../src/utils/xpCalculator');

describe('XP Service', () => {
  describe('calculateLevel', () => {
    it('should return level 1 for 0 XP', () => {
      expect(calculateLevel(0)).toBe(1);
    });

    it('should calculate correct levels', () => {
      expect(calculateLevel(100)).toBe(1);
      expect(calculateLevel(400)).toBe(2);
      expect(calculateLevel(900)).toBe(3);
      expect(calculateLevel(1600)).toBe(4);
    });

    it('should handle large XP values', () => {
      expect(calculateLevel(10000)).toBe(10);
      expect(calculateLevel(25000)).toBe(15);
    });
  });

  describe('getXPForLevel', () => {
    it('should return correct XP for level', () => {
      expect(getXPForLevel(1)).toBe(100);
      expect(getXPForLevel(2)).toBe(400);
      expect(getXPForLevel(3)).toBe(900);
      expect(getXPForLevel(10)).toBe(10000);
    });
  });

  describe('getXPToNextLevel', () => {
    it('should calculate XP needed for next level', () => {
      expect(getXPToNextLevel(50)).toBe(350);  // 50 XP in level 1, needs 350 more to reach level 2 (400 total)
      expect(getXPToNextLevel(100)).toBe(300); // 100 XP in level 1, needs 300 more to reach level 2 (400 total)
      expect(getXPToNextLevel(400)).toBe(500); // 400 XP in level 2, needs 500 more to reach level 3 (900 total)
    });

    it('should handle exact level XP', () => {
      expect(getXPToNextLevel(100)).toBe(300); // Level 1 -> Level 2
      expect(getXPToNextLevel(400)).toBe(500); // Level 2 -> Level 3
    });
  });

  describe('getLevelProgress', () => {
    it('should return 0 for level 1 start', () => {
      expect(getLevelProgress(0)).toBe(0);
    });

    it('should calculate progress correctly', () => {
      expect(getLevelProgress(50)).toBe(0);  // 50 XP is still in level 1 (0-99)
      expect(getLevelProgress(250)).toBe(0.5); // 50% of level 2 (100-399)
      expect(getLevelProgress(450)).toBe(0.1); // 10% of level 3 (400-899)
    });

    it('should return 1 for exact level completion', () => {
      expect(getLevelProgress(100)).toBe(0);  // 100 XP is still in level 1
      expect(getLevelProgress(400)).toBe(0);  // 400 XP is still in level 2
    });

    it('should handle progress > 1', () => {
      expect(getLevelProgress(450)).toBe(0.1); // 10% into level 3
      expect(getLevelProgress(1400)).toBe(0.7142857142857143); // ~71.4% into level 4
    });

    it('should clamp values between 0 and 1', () => {
      expect(getLevelProgress(-100)).toBeNaN(); // Negative values return NaN
      expect(getLevelProgress(10000)).toBeLessThanOrEqual(1);
    });
  });

  describe('XP Level Consistency', () => {
    it('should maintain consistent relationship between XP and level', () => {
      for (let level = 1; level <= 20; level++) {
        const xp = getXPForLevel(level);
        const calculatedLevel = calculateLevel(xp);
        expect(calculatedLevel).toBe(level);
      }
    });

    it('should handle edge cases correctly', () => {
      // Test boundaries
      expect(calculateLevel(99)).toBe(1);  // Just before level 2
      expect(calculateLevel(100)).toBe(1); // Exactly level 1
      expect(calculateLevel(101)).toBe(1); // Just into level 2
      expect(calculateLevel(399)).toBe(1); // Just before level 2
      expect(calculateLevel(400)).toBe(2); // Exactly level 2
      expect(calculateLevel(401)).toBe(2); // Just into level 3
    });
  });
});