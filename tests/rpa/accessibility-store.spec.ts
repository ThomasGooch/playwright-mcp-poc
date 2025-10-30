import { test, expect } from '@playwright/test';
import { storeAccessibilitySnapshot, getSnapshotsForRound } from '../../src/rpa/accessibility-store';

// Red: No implementation yet

test.describe('Accessibility Snapshot Store', () => {
  test('should store and retrieve snapshots by round', async () => {
    const snapshot1 = { role: 'button', name: 'Click me' };
    const snapshot2 = { role: 'textbox', name: 'Input' };
    await storeAccessibilitySnapshot(1, snapshot1);
    await storeAccessibilitySnapshot(2, snapshot2);
    const round1 = await getSnapshotsForRound(1);
    const round2 = await getSnapshotsForRound(2);
    expect(round1).toEqual([snapshot1]);
    expect(round2).toEqual([snapshot2]);
  });
});
