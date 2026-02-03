import {BasePage} from '../pages/BasePage'
// @ts-ignore
import path from 'path';

export class FormHelper extends BasePage {

    async editInput(testId: string, value: string) {
        await this.page.getByTestId(testId).fill(value);
    }

    async editDatePicker(testId: string, value: string) {
        const visibleInput = this.page.locator(`[data-testid="${testId}"]`)
            .locator('..')
            .locator('.form-control.input');
        await visibleInput.click();
        await visibleInput.fill(value);
    }

    async fillDatePicker(testId: string, value: string) {
        const visibleInput = this.page.locator(`[data-testid="${testId}"]`)
            .locator('..')
            .locator('.form-control.input');
        await visibleInput.fill(value);
    }

    async editSelect(testId: string, value: string) {
        await this.page.getByText(testId).click();
        await this.page.getByRole('option', { name: value }).click();
    }

  async editSelectByLabel(label: string, value: string) {
    const dialog = this.page.locator('[role="dialog"], .modal, .v-dialog, .MuiDialog-root').first();

    const field = dialog.locator(`text=${label}`).first().locator('..');

    const trigger = field.locator('.choices, .choices__inner').first();
    await trigger.click({ force: true });

    await this.page
      .locator('.choices__list--dropdown .choices__item')
      .filter({ hasText: value })
      .first()
      .click();
  }

  async editSearchableSelectByLabel(label: string, value: string) {
    const dialog = this.page.getByRole('dialog');
    const field = dialog.getByText(label, { exact: true }).locator('..');

    // open dropdown
    await field.locator('[role="combobox"], .choices').first().click({ force: true });

    // 👇 pak expliciet de ZICHTBARE dropdown
    const dropdown = this.page.locator('.choices__list--dropdown').filter({ has: this.page.locator(':visible') });
    await dropdown.first().waitFor({ state: 'visible' });

    // 👇 selecteer optie binnen die dropdown (dus niet globaal op de pagina)
    dropdown
      .first()
      .locator('.choices__item--choice')
      .filter({hasText: value})
      .first();

    await dropdown
      .first()
      .locator('.choices__item--choice')
      .filter({ hasText: value })
      .first()
      .click();
  }

  async editMultiSelectNearLabel(label: string, values: string[]) {
    const dialog = this.page.getByRole('dialog');
    const labelEl = dialog.getByText(label, { exact: false }).first();
    await labelEl.waitFor({ state: 'attached' });
    await labelEl.scrollIntoViewIfNeeded();

    const combo = labelEl.locator('xpath=following::*[@role="combobox"][1]');
    await combo.click({ force: true });

    for (const v of values) {
      await this.page.getByRole('option', { name: v, exact: true }).click();
    }
  }

  async selectRadio(option: string) {
    await this.page.getByText(option, { exact: true }).first().click({ force: true });
  }

  async selectRadioByFieldAndOption(fieldLabel: string, optionText: string) {
    const dialog = this.page.getByRole('dialog');

    const fieldLabelEl = dialog.getByText(fieldLabel, { exact: false }).first();
    await fieldLabelEl.waitFor({ state: 'attached' });
    await fieldLabelEl.scrollIntoViewIfNeeded();

    const radioGroup = fieldLabelEl.locator(
      'xpath=following::*[.//input[@type="radio"]][1]'
    );
    await radioGroup.getByText(optionText, { exact: false }).first().click({ force: true });
  }

  async clickSubmitButton() {
        await this.page.getByRole('button', { name: 'Submit' }).click();
    }

    async uploadDocument() {
      const dropZoneText = 'Kies een bestand, of sleep het hier naartoe';
      const dropZone = this.page.getByText(dropZoneText, { exact: true }).first();
      await dropZone.waitFor({ state: 'visible', timeout: 30000 });
      const filePath = path.resolve(
        __dirname,
        '../../documents/dummy_1.pdf'
      );
      const [chooser] = await Promise.all([
        this.page.waitForEvent('filechooser', { timeout: 15000 }),
        dropZone.click({ force: true }),
      ]);

      await chooser.setFiles(filePath);
      await this.page.waitForTimeout(500);
    }
}
