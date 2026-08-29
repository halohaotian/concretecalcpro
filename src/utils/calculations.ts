// Concrete calculation utilities

export interface SlabResult {
  cubicFeet: number;
  cubicYards: number;
  cubicMeters: number;
}

/**
 * Calculate concrete volume for a rectangular slab
 * @param lengthFeet - Length in feet
 * @param widthFeet - Width in feet
 * @param depthInches - Depth/Thickness in inches
 * @returns Volume in cubic feet, cubic yards, and cubic meters
 */
export function calculateSlab(
  lengthFeet: number,
  widthFeet: number,
  depthInches: number
): SlabResult {
  if (lengthFeet <= 0 || widthFeet <= 0 || depthInches <= 0) {
    return { cubicFeet: 0, cubicYards: 0, cubicMeters: 0 };
  }
  const cubicFeet = lengthFeet * widthFeet * (depthInches / 12);
  const cubicYards = cubicFeet / 27;
  const cubicMeters = cubicFeet * 0.0283168;
  return { cubicFeet, cubicYards, cubicMeters };
}

export interface FootingResult {
  cubicFeet: number;
  cubicYards: number;
}

/**
 * Calculate concrete volume for continuous footings
 * @param perimeterFeet - Total perimeter in feet
 * @param widthFeet - Width in feet
 * @param depthInches - Depth in inches
 * @returns Volume in cubic feet and cubic yards
 */
export function calculateFooting(
  perimeterFeet: number,
  widthFeet: number,
  depthInches: number
): FootingResult {
  if (perimeterFeet <= 0 || widthFeet <= 0 || depthInches <= 0) {
    return { cubicFeet: 0, cubicYards: 0 };
  }
  const cubicFeet = perimeterFeet * widthFeet * (depthInches / 12);
  const cubicYards = cubicFeet / 27;
  return { cubicFeet, cubicYards };
}

export interface ColumnResult {
  cubicFeet: number;
  cubicYards: number;
}

/**
 * Calculate concrete volume for cylindrical columns
 * @param diameterInches - Diameter in inches
 * @param heightInches - Height in inches
 * @param quantity - Number of columns
 * @returns Volume in cubic feet and cubic yards
 */
export function calculateColumn(
  diameterInches: number,
  heightInches: number,
  quantity: number = 1
): ColumnResult {
  if (diameterInches <= 0 || heightInches <= 0 || quantity <= 0) {
    return { cubicFeet: 0, cubicYards: 0 };
  }
  const radiusFeet = (diameterInches / 12) / 2;
  const heightFeet = heightInches / 12;
  const volumeCubicFeet = Math.PI * radiusFeet * radiusFeet * heightFeet * quantity;
  const cubicYards = volumeCubicFeet / 27;
  return { cubicFeet: volumeCubicFeet, cubicYards };
}

export interface StairsResult {
  cubicFeet: number;
  cubicYards: number;
}

/**
 * Calculate concrete volume for stairs
 * @param widthInches - Stair width in inches
 * @param risePerStepInches - Rise per step in inches
 * @param runPerStepInches - Run per step in inches
 * @param numberOfSteps - Number of steps
 * @returns Volume in cubic feet and cubic yards
 */
export function calculateStairs(
  widthInches: number,
  risePerStepInches: number,
  runPerStepInches: number,
  numberOfSteps: number
): StairsResult {
  if (widthInches <= 0 || risePerStepInches <= 0 || runPerStepInches <= 0 || numberOfSteps <= 0) {
    return { cubicFeet: 0, cubicYards: 0 };
  }
  const riseFt = (numberOfSteps * risePerStepInches) / 12;
  const runFt = (numberOfSteps * runPerStepInches) / 12;
  const cubicFeet = widthInches * riseFt * runFt;
  const cubicYards = cubicFeet / 27;
  return { cubicFeet, cubicYards };
}

export interface BagsResult {
  bags60lb: number;
  bags80lb: number;
}

/**
 * Calculate number of pre-mixed concrete bags needed
 * @param cubicFeet - Volume in cubic feet
 * @returns Number of 60lb and 80lb bags needed
 */
export function calculateBags(cubicFeet: number): BagsResult {
  if (cubicFeet <= 0) {
    return { bags60lb: 0, bags80lb: 0 };
  }
  const bags60lb = Math.ceil(cubicFeet / 0.45);
  const bags80lb = Math.ceil(cubicFeet / 0.6);
  return { bags60lb, bags80lb };
}
