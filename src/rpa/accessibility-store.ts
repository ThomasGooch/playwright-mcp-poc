// Red: No implementation yet

const store: Record<number, any[]> = {};

export async function storeAccessibilitySnapshot(round: number, snapshot: any) {
  if (!store[round]) store[round] = [];
  store[round].push(snapshot);
}

export async function getSnapshotsForRound(round: number) {
  return store[round] || [];
}
