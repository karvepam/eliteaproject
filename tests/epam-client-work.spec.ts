import { test, expect } from '@playwright/test';

test('EPAM Services -> Explore Our Client Work opens Client Work page', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const servicesMenu = page.getByRole('link', { name: 'Services' });
  await expect(servicesMenu).toBeVisible();
  await servicesMenu.click();

  const clientWorkLink = page.getByRole('link', { name: 'Explore Our Client Work' });
  await expect(clientWorkLink).toBeVisible();
  await clientWorkLink.click();

  await expect(page.getByText('Client Work', { exact: true })).toBeVisible();
});
