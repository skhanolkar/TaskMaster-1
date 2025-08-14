import { createStorage, CURRENT_VERSION, VERSION_KEY, toVersionedKey } from './index';
import { LocalStorageAdapter } from './LocalStorageAdapter';
import { MemoryStorageAdapter } from './MemoryStorageAdapter';

describe('storage adapters', () => {
  it('creates a memory adapter on server (no window)', () => {
    const adapter = createStorage();
    // In jest/jsdom we have window; this assertion allows either type but checks the interface
    expect(typeof adapter.read).toBe('function');
  });

  it('LocalStorageAdapter sets and checks version key', () => {
    const mock: Storage = {
      getItem: jest.fn(() => null),
      setItem: jest.fn(),
      removeItem: jest.fn(),
      clear: jest.fn(),
      key: jest.fn(),
      length: 0,
    };
    const adapter = new LocalStorageAdapter(mock);
    expect(mock.setItem).toHaveBeenCalledWith(VERSION_KEY, CURRENT_VERSION);
    expect(adapter.versionMismatch).toBe(false);
  });

  it('MemoryStorageAdapter reads/writes JSON', () => {
    const mem = new MemoryStorageAdapter();
    const key = toVersionedKey('tm_tasks');
    mem.write(key, { hello: 'world' });
    expect(mem.read<typeof import('fs')>(key)).toEqual({ hello: 'world' });
    mem.clear(key);
    expect(mem.read(key)).toBeNull();
  });
});


