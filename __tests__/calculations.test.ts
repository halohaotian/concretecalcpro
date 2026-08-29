import {
  calculateSlab,
  calculateFooting,
  calculateColumn,
  calculateStairs,
  calculateBags,
} from '../src/utils/calculations';

describe('calculateSlab', () => {
  it('calculates correct volume for 10x10x4 slab', () => {
    const result = calculateSlab(10, 10, 4);
    expect(result.cubicFeet).toBeCloseTo(33.33, 1);
    expect(result.cubicYards).toBeCloseTo(1.23, 1);
  });

  it('returns zeros for invalid inputs', () => {
    expect(calculateSlab(0, 10, 4)).toEqual({ cubicFeet: 0, cubicYards: 0, cubicMeters: 0 });
    expect(calculateSlab(10, 0, 4)).toEqual({ cubicFeet: 0, cubicYards: 0, cubicMeters: 0 });
    expect(calculateSlab(10, 10, 0)).toEqual({ cubicFeet: 0, cubicYards: 0, cubicMeters: 0 });
  });
});

describe('calculateFooting', () => {
  it('calculates correct volume for 100ft perimeter footing', () => {
    const result = calculateFooting(100, 1.5, 8);
    expect(result.cubicFeet).toBeCloseTo(100, 0);
    expect(result.cubicYards).toBeCloseTo(3.7, 1);
  });

  it('returns zeros for invalid inputs', () => {
    expect(calculateFooting(0, 1.5, 8)).toEqual({ cubicFeet: 0, cubicYards: 0 });
    expect(calculateFooting(100, 0, 8)).toEqual({ cubicFeet: 0, cubicYards: 0 });
  });
});

describe('calculateColumn', () => {
  it('calculates correct volume for 12in diameter 36in height column', () => {
    const result = calculateColumn(12, 36, 1);
    // Volume = π * r² * h = π * 0.5² * 3 = 2.356... cubic feet
    expect(result.cubicFeet).toBeCloseTo(2.356, 2);
    expect(result.cubicYards).toBeCloseTo(0.087, 2);
  });

  it('calculates correct volume for multiple columns', () => {
    const result = calculateColumn(12, 36, 4);
    expect(result.cubicFeet).toBeCloseTo(9.42, 1);
  });
});

describe('calculateStairs', () => {
  it('calculates correct volume for 5 steps', () => {
    const result = calculateStairs(36, 7, 11, 5);
    expect(result.cubicFeet).toBeGreaterThan(0);
  });

  it('returns zeros for invalid inputs', () => {
    expect(calculateStairs(0, 7, 11, 5)).toEqual({ cubicFeet: 0, cubicYards: 0 });
  });
});

describe('calculateBags', () => {
  it('calculates correct number of 80lb bags for 1 cubic yard', () => {
    const result = calculateBags(27);
    expect(result.bags80lb).toBe(45);
    expect(result.bags60lb).toBe(60);
  });

  it('returns zeros for zero volume', () => {
    expect(calculateBags(0)).toEqual({ bags60lb: 0, bags80lb: 0 });
  });
});
