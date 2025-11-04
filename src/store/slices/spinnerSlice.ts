import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { SpinnerState, Item, SpinResult } from '../../types';

const initialState: SpinnerState = {
  isSpinning: false,
  rotation: 0,
  targetRotation: 0,
  selectedSliceIndex: null,
  result: null,
  spinHistory: [],
  spinCount: 0,
  shouldRigToPlease: false,
  isRiggedSpin: false,
};

const spinnerSlice = createSlice({
  name: 'spinner',
  initialState,
  reducers: {
    startSpin: (state, action: PayloadAction<{ targetRotation: number; selectedIndex: number }>) => {
      state.isSpinning = true;
      state.targetRotation = action.payload.targetRotation;
      state.selectedSliceIndex = action.payload.selectedIndex;
      state.result = null;
      state.isRiggedSpin = state.shouldRigToPlease;
    },

    updateRotation: (state, action: PayloadAction<number>) => {
      state.rotation = action.payload;
    },

    completeSpin: (state, action: PayloadAction<{ item: Item; rotation: number }>) => {
      state.isSpinning = false;
      state.result = action.payload.item;
      state.rotation = action.payload.rotation;
      state.spinCount += 1;

      // Add to history
      const spinResult: SpinResult = {
        id: crypto.randomUUID(),
        item: action.payload.item,
        timestamp: Date.now(),
        rotation: action.payload.rotation,
      };
      state.spinHistory.push(spinResult);
    },

    clearResult: (state) => {
      state.result = null;
    },

    resetSpinner: (state) => {
      state.rotation = 0;
      state.targetRotation = 0;
      state.selectedSliceIndex = null;
      state.result = null;
      state.isSpinning = false;
    },

    clearHistory: (state) => {
      state.spinHistory = [];
      state.spinCount = 0;
    },

    setShouldRigToPlease: (state, action: PayloadAction<boolean>) => {
      state.shouldRigToPlease = action.payload;
    },
  },
});

export const {
  startSpin,
  updateRotation,
  completeSpin,
  clearResult,
  resetSpinner,
  clearHistory,
  setShouldRigToPlease,
} = spinnerSlice.actions;

export default spinnerSlice.reducer;
