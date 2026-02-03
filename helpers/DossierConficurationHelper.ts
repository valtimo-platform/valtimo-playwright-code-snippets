import {Page, expect} from '@playwright/test';
import {BasePage} from '../pages/BasePage';

export class DossierConficurationHelper {
  private basePage: BasePage;
  private page: Page;

  constructor(basePage: BasePage, page: Page) {
    this.basePage = basePage;
    this.page = page;
  }

  async checkConfiguration(dossierName: string, zaakType: string, automatischAanmakenDossier: string) {
    await this.basePage.navigateToDossierConfig(dossierName);
    await expect(this.page.getByText('De Documenten API-plugin gebruikt versie 1.4.2-maykin-1.13.0')).toBeVisible();
    await this.page.waitForTimeout(2000);
    await expect(this.page.getByText(zaakType).first()).toBeVisible();
    await expect(this.page.getByText(`Automatisch aanmaken voor elk dossier ${automatischAanmakenDossier}`)).toBeVisible();
    await expect(this.page.getByText('Zaken Api plugin Zaken API', {exact: true})).toBeVisible();
    await expect(this.page.getByText('RSIN gebruikt bij aanmaken zaak 100000009')).toBeVisible();
  }
}
