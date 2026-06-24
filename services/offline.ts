const DB_NAME = "readquest-offline";
const DB_VERSION = 1;
const BOOKS_STORE = "books";

export async function openOfflineDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(BOOKS_STORE)) {
        db.createObjectStore(BOOKS_STORE, { keyPath: "bookId" });
      }
    };
  });
}

export async function cacheBookOffline(book: {
  bookId: string;
  title: string;
  content: string;
  coverEmoji: string | null;
}): Promise<void> {
  const db = await openOfflineDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BOOKS_STORE, "readwrite");
    tx.objectStore(BOOKS_STORE).put({ ...book, cachedAt: Date.now() });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getOfflineBook(bookId: string) {
  const db = await openOfflineDB();
  return new Promise<unknown>((resolve, reject) => {
    const tx = db.transaction(BOOKS_STORE, "readonly");
    const request = tx.objectStore(BOOKS_STORE).get(bookId);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function getAllOfflineBooks() {
  const db = await openOfflineDB();
  return new Promise<unknown[]>((resolve, reject) => {
    const tx = db.transaction(BOOKS_STORE, "readonly");
    const request = tx.objectStore(BOOKS_STORE).getAll();
    request.onsuccess = () => resolve(request.result ?? []);
    request.onerror = () => reject(request.error);
  });
}
