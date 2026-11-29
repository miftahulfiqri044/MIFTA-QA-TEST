import { expect } from '@playwright/test';
import { ambilAkun } from '../../../support/akun';
import { Given, Then, When } from '../../../support/fixtures';

Given('pengguna berada di halaman login', async ({ loginPage }) => {
  await loginPage.openLoginPage();
});

// Prasyarat untuk fitur lain (cart, checkout, dll): login dulu sampai masuk halaman produk.
Given(
  'pengguna sudah login dengan akun {string}',
  async ({ loginPage, page }, namaAkun: string) => {
    const { username, password } = ambilAkun(namaAkun);
    await loginPage.openLoginPage();
    await loginPage.login(username, password);
    await expect(page).toHaveURL(/\/inventory\.html$/);
  },
);

When('pengguna login dengan akun {string}', async ({ loginPage }, namaAkun: string) => {
  const { username, password } = ambilAkun(namaAkun);
  await loginPage.login(username, password);
});

Then('pengguna diarahkan ke halaman produk', async ({ page }) => {
  await expect(page).toHaveURL(/\/inventory\.html$/);
});

Then('muncul pesan error {string}', async ({ loginPage }, message: string) => {
  await expect(loginPage.errorMessage).toContainText(message);
});

Then('pengguna tetap berada di halaman login', async ({ loginPage }) => {
  await expect(loginPage.loginButton).toBeVisible();
});
