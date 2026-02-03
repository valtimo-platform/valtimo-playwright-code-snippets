import {Page, expect} from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve("__dirname", '../.env') });

export class BasePage {
  protected page: Page;
  timeout = 1000;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path: string) {
    let base = 'http://localhost:4200';
    if (!/^https?:\/\//i.test(base)) {
      base = `http://${base}`;
    }
    await this.page.goto(`${base}${path}`);
  }

  async refresh() {
    await this.page.reload();
  }

  async loginBeforeEachTest() {
    await this.navigateTo('/admin');
    await this.page.locator('input[name="username"]').fill(`username`);
    await this.page.locator('input[name="password"]').fill(`password`);
    await this.page.getByRole('button', {name: 'Sign In'}).click();
  }

  async navigateToDossierConfig(dossierName: string) {
    await this.page.getByRole('button', {name: 'Admin'}).click();
    await this.page.getByRole('link', {name: 'Dossiers'}).click();
    await this.page.getByRole('cell', {name: dossierName}).click();
    const scrollButton = this.page.getByRole('button', { name: 'Go to the next tab' });
    if (await scrollButton.count()) await scrollButton.first().click();
    await this.page.getByRole('tab', {name: 'ZGW'}).click();
    await expect(this.page.getByRole('heading', {name: dossierName})).toBeVisible();
  }

  async navigateToDossiers(dossierName: string) {
    await this.page.getByRole('button', {name: 'Dossiers'}).click();
    await this.page.getByRole('link', {name: dossierName}).click();
  }

  async createNewDossier(dossierName: string) {
    await this.navigateToDossiers(dossierName);
    await this.page.getByLabel('Table action bar').getByRole('button', {name: 'Creëer Nieuw Dossier'}).click();
  }

  async navigateToFirstDossier(dossierName: string) {
    await this.navigateToDossiers(dossierName);
    await expect(this.page.getByRole('heading', {name: dossierName})).toBeVisible();
    await this.page.getByRole('tab', {name: 'Alle dossiers'}).click();
    await this.page.waitForTimeout(this.timeout);
    await expect(this.page.getByText('Dossiers per pagina')).toBeVisible();
    await this.page.getByText('Ontvangen').first().click();
    await this.page.waitForTimeout(this.timeout);
    await expect(this.page.getByRole('heading', {name: 'Dossier details'})).toBeVisible();
  }

  async startAdHocProces(naamProces: string) {
    await this.page.getByRole('button', {name: 'Start'}).click();
    await this.page.locator(`cds-overflow-menu-option[title*='${naamProces}'] button[role="menuitem"]`).click();
    await this.page.waitForTimeout(this.timeout);
    await expect(this.page.getByRole('heading', {name: naamProces}).first()).toBeVisible();
  }
}
