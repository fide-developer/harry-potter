import { test, expect } from '@playwright/test';

test('has correct landing page', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  await expect(page.getByText('Harry Potter Characters Directory')).toBeVisible()
});

test('searching on searchbar should trigger loading and rendering correct data without pagination', async ({ page }) => {
  test.slow()
  await page.goto('http://localhost:5173/');
  await page.locator('input').fill('Harry');
  await expect(page.getByText("Loading ...")).toBeVisible();

  await page.waitForResponse(response => 
    response.url().includes('https://api.potterdb.com/v1/characters') && response.status() === 200
  );

  await expect(page.getByRole('link', { name: "Harry James Potter" })).toBeVisible()
});


test('navigating to details page with correct data', async ({ page }) => {
  test.slow()
  await page.goto('http://localhost:5173/');
  await page.locator('input').fill('Harry');
  await expect(page.getByText("Loading ...")).toBeVisible();

  await page.waitForResponse(response => 
    response.url().includes('https://api.potterdb.com/v1/characters') && response.status() === 200
  );

  await page.getByRole('link', { name: "Harry James Potter" }).click()
  await expect(page.getByText('Back')).toBeVisible()

  page.getByText('Back').click()

  await expect(page.getByText("Harry Potter Characters Directory")).toBeVisible()
});

test('navigating the pages', async ({page}) => {
  test.slow()
  await page.goto('http://localhost:5173/');

  await expect(page.getByText('Harry Potter Characters Directory')).toBeVisible()
  await page.waitForResponse(response => 
    response.url().includes('https://api.potterdb.com/v1/characters') && response.status() === 200
  );

  const NextButton = page.getByRole('button', { name: 'Next' })
  const PrevButton = page.getByRole('button', { name: 'Prev' })

  expect(PrevButton).toBeDisabled()
  expect(NextButton).not.toBeDisabled()

  await NextButton.click()
  expect(page.url()).toContain('page=2')
  expect(page.getByText('Loading ...')).toBeVisible()

  await page.waitForResponse(response => 
    response.url().includes('https://api.potterdb.com/v1/characters') && response.status() === 200
  );

  await expect(page.getByRole('button', { name: 'Prev' })).not.toBeDisabled()
})

