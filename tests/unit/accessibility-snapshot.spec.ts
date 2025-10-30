import { test, expect } from '@playwright/test';
import { getAccessibilitySnapshot } from '../../src/services/accessibility-snapshot';

// Red: No implementation yet

test.describe('accessibility snapshot', () => {
  type AccessibilityNode = {
    role?: string;
    name?: string;
    children?: AccessibilityNode[];
    [key: string]: any;
  };

  function findNodeByRole(node: AccessibilityNode | undefined, role: string): AccessibilityNode | undefined {
    if (!node) return undefined;
    if (node.role === role) return node;
    if (node.children) {
      for (const child of node.children) {
        const found = findNodeByRole(child, role);
        if (found) return found;
      }
    }
    return undefined;
  }

  test('should return a valid accessibility tree for a simple page', async ({ page }) => {
    await page.setContent('<button>Click me</button>');
    const snapshot = await getAccessibilitySnapshot(page);
    expect(snapshot).toBeDefined();
    const buttonNode = findNodeByRole(snapshot, 'button');
  expect(buttonNode).toBeDefined();
  expect(buttonNode!.name).toBe('Click me');
  expect(buttonNode!.role).toBe('button');
  });
});
