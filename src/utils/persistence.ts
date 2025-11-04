import { Database } from 'sql.js';

const DB_NAME = 'trick-or-treat-db';
const STORE_NAME = 'database';
const DB_VERSION = 1;

/**
 * Open IndexedDB connection
 */
function openIndexedDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
  });
}

/**
 * Persist database to IndexedDB
 */
export async function persistDatabase(db: Database): Promise<void> {
  try {
    const data = db.export();
    const idb = await openIndexedDB();
    const tx = idb.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    await new Promise<void>((resolve, reject) => {
      const req = store.put(
        {
          id: 'main',
          data: data,
          timestamp: Date.now(),
        },
        'main'
      );
      req.onerror = () => reject(req.error);
      req.onsuccess = () => resolve();
    });

    idb.close();
  } catch (error) {
    console.error('Error persisting database:', error);
    throw error;
  }
}

/**
 * Load database from IndexedDB
 */
export async function loadFromIndexedDB(): Promise<Uint8Array | null> {
  try {
    const idb = await openIndexedDB();
    const tx = idb.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);

    const data = await new Promise<Uint8Array | null>((resolve, reject) => {
      const req = store.get('main');
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        const result = req.result;
        resolve(result?.data || null);
      };
    });

    idb.close();
    return data;
  } catch (error) {
    console.error('Error loading from IndexedDB:', error);
    return null;
  }
}

/**
 * Clear all data from IndexedDB
 */
export async function clearIndexedDB(): Promise<void> {
  try {
    const idb = await openIndexedDB();
    const tx = idb.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);

    await new Promise<void>((resolve, reject) => {
      const req = store.clear();
      req.onerror = () => reject(req.error);
      req.onsuccess = () => resolve();
    });

    idb.close();
  } catch (error) {
    console.error('Error clearing IndexedDB:', error);
    throw error;
  }
}
