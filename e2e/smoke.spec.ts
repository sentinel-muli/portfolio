import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Portfolio E2E smoke & accessibility', () => {
  test('renders Home cleanly without horizontal overflow or runtime errors', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const response = await page.goto('/');
    expect(response?.status()).toBeLessThan(400);
    await expect(page).toHaveTitle(/Joshua Muli/i);
    await expect(page.getByText(/Technology\. Finance\. Music\./i)).toBeVisible();
    await expect(
      page.locator('#hero').getByRole('button', { name: /View My Projects/i })
    ).toBeVisible();
    await expect(
      page.locator('#hero').getByRole('button', { name: /Get in Touch/i })
    ).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow, 'Page should not overflow horizontally').toBe(false);
    expect(pageErrors).toEqual([]);
  });

  test('navigates to Projects room and displays portfolio projects', async ({ page, isMobile }) => {
    await page.goto('/');

    if (isMobile) {
      await page.getByRole('button', { name: 'Toggle menu' }).click();
      await page.getByRole('button', { name: 'Projects', exact: true }).click();
    } else {
      await page.locator('header nav').getByRole('button', { name: 'Projects' }).click();
    }

    // Account for the 5-second theatrical curtain transition between rooms.
    await expect(page.getByRole('heading', { name: 'Sentinel 001' })).toBeVisible({
      timeout: 12_000,
    });
  });

  test('passes automated axe-core WCAG A/AA checks on Home', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText(/Technology\. Finance\. Music\./i)).toBeVisible();

    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    const summary = results.violations.map(
      (v) => `${v.id} (${v.impact}): ${v.description} [${v.nodes.length} node(s)]`
    );
    expect(results.violations, `Accessibility violations:\n${summary.join('\n')}`).toEqual([]);
  });
});
