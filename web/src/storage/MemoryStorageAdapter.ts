import { CURRENT_VERSION, StorageAdapter, VERSION_KEY } from './types';

export class MemoryStorageAdapter implements StorageAdapter {
  private store = new Map<string, string>();
  readonly version: string;
  readonly versionMismatch: boolean;

  constructor() {
    this.version = CURRENT_VERSION;
    this.versionMismatch = false;
    this.store.set(VERSION_KEY, CURRENT_VERSION);
  }

  read<T>(key: string): T | null {
    const raw = this.store.get(key);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  write<T>(key: string, value: T): void {
    this.store.set(key, JSON.stringify(value));
  }

  clear(key: string): void {
    this.store.delete(key);
  }
}


