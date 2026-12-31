import { describe, expect, it } from 'vitest';
import { PERMISSIONS, PERMISSION_NAMES, SCOPE, SCOPE_LABELS } from '@/utils/constants';

describe('HR Core constants & permissions', () => {
  it('defines labels for all scopes', () => {
    Object.values(SCOPE).forEach((scope) => {
      expect(SCOPE_LABELS[scope]).toBeTruthy();
    });
  });

  it('defines Vietnamese display names for every permission key', () => {
    Object.values(PERMISSIONS).forEach((perm) => {
      expect(PERMISSION_NAMES[perm]).toBeTruthy();
    });
  });
});
