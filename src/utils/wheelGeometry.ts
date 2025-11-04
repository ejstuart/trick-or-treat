import type { Item, Slice } from '../types';

/**
 * Converts polar coordinates to Cartesian coordinates
 */
function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

/**
 * Creates an SVG path for a wheel slice
 */
export function createSlicePath(startAngle: number, endAngle: number, radius: number): string {
  const start = polarToCartesian(0, 0, radius, endAngle);
  const end = polarToCartesian(0, 0, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

  return [
    'M', 0, 0,
    'L', start.x, start.y,
    'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
    'Z',
  ].join(' ');
}

/**
 * Interleaves tricks and treats for alternating pattern
 */
function interleaveItems(tricks: Item[], treats: Item[]): Item[] {
  const result: Item[] = [];
  const maxLength = Math.max(tricks.length, treats.length);

  for (let i = 0; i < maxLength; i++) {
    if (i < tricks.length) {
      result.push(tricks[i]);
    }
    if (i < treats.length) {
      result.push(treats[i]);
    }
  }

  return result;
}

/**
 * Calculates slice positions for the wheel
 */
export function calculateSlices(tricks: Item[], treats: Item[]): Slice[] {
  const allItems = interleaveItems(tricks, treats);
  const totalSlices = allItems.length;

  if (totalSlices === 0) {
    return [];
  }

  const anglePerSlice = 360 / totalSlices;

  return allItems.map((item, index) => {
    const startAngle = index * anglePerSlice;
    const endAngle = (index + 1) * anglePerSlice;
    const centerAngle = startAngle + anglePerSlice / 2;

    return {
      id: item.id,
      text: item.text,
      type: item.type,
      startAngle,
      endAngle,
      centerAngle,
      index,
    };
  });
}

/**
 * Calculates the position for slice text
 */
export function getTextPosition(angle: number, radius: number) {
  const angleInRadians = ((angle - 90) * Math.PI) / 180.0;
  return {
    x: radius * Math.cos(angleInRadians),
    y: radius * Math.sin(angleInRadians),
  };
}
