import { test as base, expect } from '@playwright/test';
import { SimpleFormDemoPage } from '../pages/SimpleFormDemoPage';
import { RangeSliderPage } from '../pages/RangeSliderPage';
import { InputFormPage } from '../pages/InputFormPage';

type Fixtures = {
  simpleForm: SimpleFormDemoPage;
  rangeSlider: RangeSliderPage;
  inputForm: InputFormPage;
};

export const test = base.extend<Fixtures>({
  // Page object fixture: created per test, already on the playground home page
  simpleForm: async ({ page }, use) => {
    const simpleForm = new SimpleFormDemoPage(page);
    await simpleForm.gotoPlayground();
    await use(simpleForm);
  },
  rangeSlider: async ({ page }, use) => {
    const rangeSlider = new RangeSliderPage(page);
    await rangeSlider.goto();
    await use(rangeSlider);
  },

  inputForm: async ({ page }, use) => {
    const inputForm = new InputFormPage(page);
    await inputForm.gotoPlayground();
    await use(inputForm);
  },
});

export { expect };
