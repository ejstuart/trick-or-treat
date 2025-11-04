import initSqlJs, { Database } from 'sql.js';
import { loadFromIndexedDB, persistDatabase } from './persistence';

let dbInstance: Database | null = null;
let SQL: any = null;

/**
 * Initialize sql.js and load database from IndexedDB or seed file
 */
export async function initDatabase(): Promise<Database> {
  if (dbInstance) {
    return dbInstance;
  }

  console.log('🎃 Initializing Trick or Treat database...');

  // Initialize sql.js with WASM
  if (!SQL) {
    SQL = await initSqlJs({
      locateFile: (file) => `https://sql.js.org/dist/${file}`,
    });
  }

  // Try to load existing database from IndexedDB
  const existingData = await loadFromIndexedDB();

  if (existingData) {
    console.log('📦 Loading database from IndexedDB...');
    dbInstance = new SQL.Database(existingData);
    console.log('✅ Database loaded from IndexedDB');
  } else {
    console.log('📥 Loading seed database...');
    // Load seed database from public folder
    const response = await fetch('/database-seed.db');
    if (!response.ok) {
      throw new Error('Failed to load seed database');
    }
    const arrayBuffer = await response.arrayBuffer();
    dbInstance = new SQL.Database(new Uint8Array(arrayBuffer));
    console.log('✅ Seed database loaded');

    // Save to IndexedDB for future use
    await persistDatabase(dbInstance);
  }

  return dbInstance;
}

/**
 * Get the current database instance
 */
export function getDatabase(): Database {
  if (!dbInstance) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return dbInstance;
}

/**
 * Close the database connection
 */
export function closeDatabase(): void {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

/**
 * Reset database to seed state (useful for testing)
 */
export async function resetDatabase(): Promise<Database> {
  closeDatabase();

  // Clear IndexedDB
  const dbName = 'trick-or-treat-db';
  await new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase(dbName);
    request.onsuccess = () => resolve(undefined);
    request.onerror = () => reject(request.error);
    request.onblocked = () => {
      console.warn('Database deletion blocked. Close all tabs and try again.');
      reject(new Error('Database deletion blocked'));
    };
  });

  console.log('🗑️ IndexedDB cleared');

  // Reinitialize from seed
  return initDatabase();
}

// Make reset available globally for debugging
if (typeof window !== 'undefined') {
  (window as any).resetTrickOrTreatDB = async () => {
    try {
      await resetDatabase();
      window.location.reload();
    } catch (err) {
      console.error('Reset failed:', err);
    }
  };
}
