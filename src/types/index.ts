// Core data types for the Trick or Treat Spinner

export interface Item {
  id: string;
  text: string;
  type: 'trick' | 'treat';
}

export interface Slice {
  id: string;
  text: string;
  type: 'trick' | 'treat';
  startAngle: number;
  endAngle: number;
  centerAngle: number;
  index: number;
}

export interface SpinResult {
  id: string;
  item: Item;
  timestamp: number;
  rotation: number;
}

export interface GameState {
  tricks: Item[];
  treats: Item[];
  isSetupComplete: boolean;
}

export interface SpinnerState {
  isSpinning: boolean;
  rotation: number;
  targetRotation: number;
  selectedSliceIndex: number | null;
  result: Item | null;
  spinHistory: SpinResult[];
  spinCount: number;
  shouldRigToPlease: boolean;
  isRiggedSpin: boolean;
}
