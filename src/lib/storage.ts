export type DayStatus = "clean" | "relapse";

export type RecoveryRecord = {
  date: string;
  status: DayStatus;
  addictionStatuses?: Record<string, DayStatus>;
  note: string;
  mood?: string;
  urgesResisted?: number;
  challenges?: string;
  helped?: string;
  lessons?: string;
  tomorrowGoals?: string;
  updatedAt: number;
};

export type AppPreferences = {
  pinSalt?: string;
  pinHash?: string;
  theme: "light" | "dark";
  discreet: boolean;
  lessonProgress?: Record<string, "not-started" | "in-progress" | "completed">;
  recentLessons?: string[];
  selectedAddictions?: string[];
  activeAddiction?: string;
  onboardingComplete?: boolean;
  displayName?: string;
  dailyCost?: number;
  minutesPerDay?: number;
  installCelebrated?: boolean;
};

const DB_NAME = "obitisi-private";
const DB_VERSION = 1;

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains("records")) {
        database.createObjectStore("records", { keyPath: "date" });
      }
      if (!database.objectStoreNames.contains("settings")) {
        database.createObjectStore("settings", { keyPath: "key" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function transaction<T>(
  storeName: "records" | "settings",
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = database.transaction(storeName, mode);
    const request = operation(tx.objectStore(storeName));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    tx.oncomplete = () => database.close();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getRecords(): Promise<RecoveryRecord[]> {
  return transaction<RecoveryRecord[]>("records", "readonly", (store) => store.getAll());
}

export async function saveRecord(record: RecoveryRecord): Promise<void> {
  await transaction<IDBValidKey>("records", "readwrite", (store) => store.put(record));
}

export async function deleteRecord(date: string): Promise<void> {
  await transaction<undefined>("records", "readwrite", (store) => store.delete(date));
}

export async function getPreferences(): Promise<AppPreferences> {
  const row = await transaction<{ key: string; value: AppPreferences } | undefined>(
    "settings",
    "readonly",
    (store) => store.get("preferences"),
  );
  return row?.value ?? { theme: "light", discreet: false };
}

export async function savePreferences(preferences: AppPreferences): Promise<void> {
  await transaction<IDBValidKey>("settings", "readwrite", (store) =>
    store.put({ key: "preferences", value: preferences }),
  );
}

export async function clearRecoveryHistory(): Promise<void> {
  await transaction<undefined>("records", "readwrite", (store) => store.clear());
}

export async function exportBackup(): Promise<string> {
  const [records, preferences] = await Promise.all([getRecords(), getPreferences()]);
  return JSON.stringify(
    { format: "obitisi-backup", version: 1, exportedAt: new Date().toISOString(), records, preferences },
    null,
    2,
  );
}

export async function importBackup(source: string): Promise<RecoveryRecord[]> {
  const backup = JSON.parse(source) as { format?: string; records?: RecoveryRecord[] };
  if (backup.format !== "obitisi-backup" || !Array.isArray(backup.records)) {
    throw new Error("This is not a valid O’bitisi backup.");
  }
  for (const record of backup.records) {
    if (!record.date || !["clean", "relapse"].includes(record.status)) {
      throw new Error("The backup contains an invalid recovery record.");
    }
    await saveRecord(record);
  }
  return getRecords();
}

const encode = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

export function createSalt(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return encode(bytes);
}

export async function hashPin(pin: string, salt: string): Promise<string> {
  const input = new TextEncoder().encode(`${salt}:${pin}`);
  const digest = await crypto.subtle.digest("SHA-256", input);
  return encode(new Uint8Array(digest));
}

export function calculateStats(records: RecoveryRecord[], today = new Date()) {
  const sorted = [...records].sort((a, b) => a.date.localeCompare(b.date));
  const clean = sorted.filter((record) => record.status === "clean");
  const relapses = sorted.filter((record) => record.status === "relapse");
  const streaks: number[] = [];
  let running = 0;
  for (const record of sorted) {
    if (record.status === "clean") running += 1;
    else {
      if (running) streaks.push(running);
      running = 0;
    }
  }
  if (running) streaks.push(running);
  const monthPrefix = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const yearPrefix = String(today.getFullYear());
  const month = sorted.filter((record) => record.date.startsWith(monthPrefix));
  const year = sorted.filter((record) => record.date.startsWith(yearPrefix));
  const percent = (items: RecoveryRecord[]) =>
    items.length ? Math.round((items.filter((item) => item.status === "clean").length / items.length) * 100) : 0;
  return {
    currentStreak: running,
    longestStreak: Math.max(0, ...streaks),
    cleanDays: clean.length,
    relapseDays: relapses.length,
    monthlyPercentage: percent(month),
    yearlyPercentage: percent(year),
    averageStreak: streaks.length
      ? Math.round((streaks.reduce((sum, value) => sum + value, 0) / streaks.length) * 10) / 10
      : 0,
    overallPercentage: percent(sorted),
  };
}
