import { beforeEach, describe, expect, it } from 'vitest';
import {
  getAccessToken,
  getRefreshToken,
  setAccessToken,
  setRefreshToken,
} from '@/store/tokenManager';

describe('tokenManager (Calendar Management)', () => {
  beforeEach(() => {
    localStorage.clear();
    setAccessToken(null);
    setRefreshToken(null);
  });

  it('stores and clears access token', () => {
    expect(getAccessToken()).toBeNull();
    setAccessToken('cal-access-123');
    expect(getAccessToken()).toBe('cal-access-123');
    setAccessToken(null);
    expect(getAccessToken()).toBeNull();
  });

  it('stores and clears refresh token', () => {
    expect(getRefreshToken()).toBeNull();
    setRefreshToken('cal-refresh-456');
    expect(getRefreshToken()).toBe('cal-refresh-456');
    setRefreshToken(null);
    expect(getRefreshToken()).toBeNull();
  });
});
