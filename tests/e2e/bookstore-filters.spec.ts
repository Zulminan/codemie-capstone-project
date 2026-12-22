import { test, expect } from '@playwright/test';

test.describe('Non-fiction Bookstore Filters', () => {
  test('displays all 6 books initially and filters by format', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await expect(page.locator('#count')).toContainText('Showing 6 book(s)');

    await page.selectOption('#format', 'Paperback');
    await page.click('#applyBtn');
    await expect(page.locator('#count')).toContainText('Showing 3 book(s)');
  });

  test('combines format and rating filters and clears them', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.selectOption('#format', 'Paperback');
    await page.selectOption('#minRating', '4.8');
    await page.click('#applyBtn');
    await expect(page.locator('#bookList')).toContainText('Atomic Habits');

    await page.click('#clearBtn');
    await expect(page.locator('#count')).toContainText('Showing 6 book(s)');
  });
});
