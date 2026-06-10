import { describe, it, expect, vi, beforeEach } from 'vitest';
import { safeGetStorage, safeSetStorage, safeRemoveStorage } from '../../src/lib/storage';

describe('Storage Utility', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('returns null on empty storage', () => {
    expect(safeGetStorage()).toBeNull();
  });

  it('saves and reads valid data', () => {
    const data = {
      snapshots: [],
      latestInput: null,
    };
    safeSetStorage(data);
    const read = safeGetStorage();
    expect(read).toEqual(data);
  });

  it('returns null and fails closed on malformed JSON', () => {
    localStorage.setItem('carbon_compass_data', '{ bad json }');
    expect(safeGetStorage()).toBeNull();
  });

  it('swallows quota errors on set', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Quota exceeded');
    });
    
    expect(() => safeSetStorage({ snapshots: [], latestInput: null })).not.toThrow();
  });

  it('removes storage safely', () => {
    safeSetStorage({ snapshots: [], latestInput: null });
    expect(safeGetStorage()).not.toBeNull();
    
    safeRemoveStorage();
    expect(safeGetStorage()).toBeNull();
  });
});
