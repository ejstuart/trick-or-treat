import type { Slice } from '../types';

/**
 * Selects a random slice from the wheel
 */
export function selectRandomSlice(slices: Slice[]): number {
  return Math.floor(Math.random() * slices.length);
}

/**
 * Calculates the target rotation to land on a specific slice
 * The wheel spins clockwise, and the pointer is at the top (12 o'clock)
 */
export function calculateSpinTarget(slices: Slice[], selectedIndex: number): number {
  if (slices.length === 0) {
    return 0;
  }

  // Random number of full rotations (3 to 5 spins)
  const minRotations = 3;
  const maxRotations = 5;
  const fullRotations = (minRotations + Math.random() * (maxRotations - minRotations)) * 360;

  // Get the center angle of the selected slice
  const targetSlice = slices[selectedIndex];
  const targetAngle = targetSlice.centerAngle;

  // Since the wheel rotates and the pointer stays at top,
  // we need to rotate to align the slice's center with the top
  // The wheel needs to rotate so the slice ends up at 0 degrees (top)
  // If a slice is at 90 degrees, we need to rotate 270 degrees to bring it to top
  const adjustedTarget = 360 - targetAngle;

  // Add some randomness within the slice (±5 degrees)
  const randomOffset = (Math.random() - 0.5) * 10;

  return fullRotations + adjustedTarget + randomOffset;
}

/**
 * Normalizes an angle to be within 0-360 degrees
 */
export function normalizeAngle(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

/**
 * Determines which slice the pointer is currently on based on rotation
 */
export function getCurrentSlice(rotation: number, slices: Slice[]): number {
  if (slices.length === 0) {
    return -1;
  }

  // Normalize the rotation to 0-360
  const normalizedRotation = normalizeAngle(rotation);

  // The pointer is at the top (0 degrees), so we need to find which slice
  // is currently at the top position
  // Since the wheel rotates clockwise, we need to invert the logic
  const pointerAngle = normalizeAngle(360 - normalizedRotation);

  // Find which slice contains this angle
  for (let i = 0; i < slices.length; i++) {
    const slice = slices[i];
    if (pointerAngle >= slice.startAngle && pointerAngle < slice.endAngle) {
      return i;
    }
  }

  // Fallback to first slice if no match (edge case)
  return 0;
}
