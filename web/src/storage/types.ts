export interface StorageAdapter {
  read<T>(key: string): T | null;
  write<T>(key: string, value: T): void;
  clear(key: string): void;
  readonly version: string;
  readonly versionMismatch: boolean;
}

export const VERSION_KEY = 'tm_version';
export const CURRENT_VERSION = '1';

export function toVersionedKey(rawKey: string, version: string = CURRENT_VERSION): string {
  return `${rawKey}@v${version}`;
}


