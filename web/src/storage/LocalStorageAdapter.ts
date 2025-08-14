import { CURRENT_VERSION, StorageAdapter, VERSION_KEY } from './types';

export class LocalStorageAdapter implements StorageAdapter {
  readonly version: string;
  readonly versionMismatch: boolean;

  constructor(private readonly storage: Storage = globalThis.localStorage) {
    const stored = storage.getItem(VERSION_KEY);
    this.versionMismatch = stored !== null && stored !== CURRENT_VERSION;
    if (stored == null) {
      storage.setItem(VERSION_KEY, CURRENT_VERSION);
    }
    this.version = CURRENT_VERSION;
  }

  read<T>(key: string): T | null {
    try {
      const raw = this.storage.getItem(key);
      if (!raw) return null;
      return JSON.parse(raw) as T;
    } catch (err) {
      return null;
    }
  }

  write<T>(key: string, value: T): void {
    const serialized = JSON.stringify(value);
    this.storage.setItem(key, serialized);
  }

  clear(key: string): void {
    this.storage.removeItem(key);
  }
}


