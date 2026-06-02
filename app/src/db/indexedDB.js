import { openDB } from 'idb';
import { SEED_DATA } from './seedData';

const DB_NAME = 'JobTrackerAI';
const DB_VERSION = 1;
const STORE_NAME = 'jobs';

async function getDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
          autoIncrement: true,
        });
        store.createIndex('status', 'status');
        store.createIndex('company', 'company');
        store.createIndex('jobPortal', 'jobPortal');
      }
    },
  });
}

export async function seedDatabase() {
  const db = await getDB();
  const count = await db.count(STORE_NAME);
  if (count === 0) {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    for (const job of SEED_DATA) {
      await tx.store.add({ ...job });
    }
    await tx.done;
  }
}

export async function getAllJobs() {
  const db = await getDB();
  return db.getAll(STORE_NAME);
}

export async function addJob(job) {
  const db = await getDB();
  const id = await db.add(STORE_NAME, {
    ...job,
    dateAdded: job.dateAdded || new Date().toISOString().split('T')[0],
  });
  return db.get(STORE_NAME, id);
}

export async function updateJob(id, updates) {
  const db = await getDB();
  const existing = await db.get(STORE_NAME, id);
  if (!existing) return null;
  const updated = { ...existing, ...updates };
  await db.put(STORE_NAME, updated);
  return updated;
}

export async function deleteJob(id) {
  const db = await getDB();
  await db.delete(STORE_NAME, id);
}
