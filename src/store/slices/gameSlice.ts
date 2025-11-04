import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { GameState, Item } from '../../types';
import { getDatabase } from '../../utils/database';
import { persistDatabase } from '../../utils/persistence';

// Check if current time is in the "Take a shot" window (10:50pm - 11:30pm)
function isInShotTimeWindow(): boolean {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const totalMinutes = hours * 60 + minutes;

  // 10:50pm = 22:50 = 1370 minutes
  // 11:30pm = 23:30 = 1410 minutes
  const startTime = 22 * 60 + 50; // 1370
  const endTime = 23 * 60 + 30;   // 1410

  return totalMinutes >= startTime && totalMinutes <= endTime;
}

interface GameStateWithLoading extends GameState {
  isLoading: boolean;
  error: string | null;
}

const initialState: GameStateWithLoading = {
  tricks: [],
  treats: [],
  isSetupComplete: true, // Always true since we don't have setup page anymore
  isLoading: false,
  error: null,
};

// Helper to parse SQL results into Item arrays
function parseItemsFromResult(result: any[]): { tricks: Item[]; treats: Item[] } {
  if (!result || result.length === 0) {
    return { tricks: [], treats: [] };
  }

  const rows = result[0];
  const tricks: Item[] = [];
  const treats: Item[] = [];

  for (let i = 0; i < rows.values.length; i++) {
    const item: Item = {
      id: rows.values[i][0],
      text: rows.values[i][1],
      type: rows.values[i][2] as 'trick' | 'treat',
    };

    if (item.type === 'trick') {
      tricks.push(item);
    } else {
      treats.push(item);
    }
  }

  return { tricks, treats };
}

// Async thunk to load items from database
export const loadItemsFromDB = createAsyncThunk(
  'game/loadItems',
  async () => {
    const db = getDatabase();
    const result = db.exec(`
      SELECT id, text, type FROM items
      WHERE remaining_uses > 0
      ORDER BY type, text
    `);
    return parseItemsFromResult(result);
  }
);

// Async thunk to decrement item counter
export const decrementItemCounter = createAsyncThunk(
  'game/decrementCounter',
  async (itemId: string, { getState }) => {
    const state = getState() as any;
    const db = getDatabase();

    // Check if this was a rigged spin - don't decrement if it was
    const isRigged = state.spinner.isRiggedSpin;

    // Check if we're in the time override window - don't decrement if we are
    const isTimeOverride = isInShotTimeWindow();

    if (!isRigged && !isTimeOverride) {
      // Only decrement if NOT a rigged spin AND NOT in time override window
      db.run(`
        UPDATE items
        SET remaining_uses = remaining_uses - 1
        WHERE id = ?
      `, [itemId]);

      // Delete items with 0 remaining uses
      db.run(`DELETE FROM items WHERE remaining_uses <= 0`);

      // Persist changes
      await persistDatabase(db);
    }

    // Return updated items
    const result = db.exec(`
      SELECT id, text, type FROM items
      WHERE remaining_uses > 0
      ORDER BY type, text
    `);
    return parseItemsFromResult(result);
  }
);

// Async thunk to record spin history
export const recordSpinHistory = createAsyncThunk(
  'game/recordSpin',
  async ({
    itemId,
    itemText,
    itemType,
    rotation
  }: {
    itemId: string;
    itemText: string;
    itemType: 'trick' | 'treat';
    rotation: number;
  }) => {
    const db = getDatabase();
    db.run(`
      INSERT INTO spin_history (id, item_id, item_text, item_type, rotation)
      VALUES (?, ?, ?, ?, ?)
    `, [crypto.randomUUID(), itemId, itemText, itemType, rotation]);
    await persistDatabase(db);
  }
);

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Load items
      .addCase(loadItemsFromDB.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadItemsFromDB.fulfilled, (state, action) => {
        state.tricks = action.payload.tricks;
        state.treats = action.payload.treats;
        state.isLoading = false;
      })
      .addCase(loadItemsFromDB.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to load items';
      })
      // Decrement counter
      .addCase(decrementItemCounter.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(decrementItemCounter.fulfilled, (state, action) => {
        state.tricks = action.payload.tricks;
        state.treats = action.payload.treats;
        state.isLoading = false;
      })
      .addCase(decrementItemCounter.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to decrement counter';
      })
      // Record spin history
      .addCase(recordSpinHistory.rejected, (state, action) => {
        state.error = action.error.message || 'Failed to record spin';
      });
  },
});

export const { clearError } = gameSlice.actions;

export default gameSlice.reducer;
