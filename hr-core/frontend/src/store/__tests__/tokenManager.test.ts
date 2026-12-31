import { beforeEach, describe, expect, it } from 'vitest';
import {
  getAccessToken,
  getRefreshToken,
  setAccessToken,
  setRefreshToken,
} from '@/store/tokenManager';

describe('tokenManager (HR Core)', () => {
  beforeEach(() => {
    localStorage.clear();
    setAccessToken(null);
    setRefreshToken(null);
  });

  it('stores and retrieves access token in memory and localStorage', () => {
    expect(getAccessToken()).toBeNull();
    setAccessToken('jwt-access-123');
    expect(getAccessToken()).toBe('jwt-access-123');
  });

  it('clears access token when set to null', () => {
    setAccessToken('jwt-access-123');
    setAccessToken(null);
    expect(getAccessToken()).toBeNull();
  });

  it('stores and clears refresh token in localStorage', () => {
    expect(getRefreshToken()).toBeNull();
    setRefreshToken('jwt-refresh-456');
    expect(getRefreshToken()).toBe('jwt-refresh-456');
    setRefreshToken(null);
    expect(getRefreshToken()).toBeNull();
  });
});
