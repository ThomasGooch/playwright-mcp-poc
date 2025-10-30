// Red: No implementation yet

export function detectAccessibilityIssues(snapshot: any): string[] {
  const issues: string[] = [];
  if (snapshot.role === 'button' && (!snapshot.name || snapshot.name.trim() === '')) {
    issues.push('Button is missing accessible name');
  }
  return issues;
}

export function compareAccessibilitySnapshots(before: any, after: any): string[] {
  const regressions: string[] = [];
  if (
    before.role === 'button' &&
    after.role === 'button' &&
    before.name &&
    (!after.name || after.name.trim() === '')
  ) {
    regressions.push('Button lost accessible name');
  }
  return regressions;
}
