import { LocalStorageAdapter } from './LocalStorageAdapter';
import { MemoryStorageAdapter } from './MemoryStorageAdapter';
import { StorageAdapter, CURRENT_VERSION, VERSION_KEY, toVersionedKey } from './types';

export type { StorageAdapter } from './types';
export { CURRENT_VERSION, VERSION_KEY, toVersionedKey } from './types';

export function createStorage(): StorageAdapter {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return new LocalStorageAdapter(window.localStorage);
    }
  } catch {
    /* ignore */
  }
  return new MemoryStorageAdapter();
}


