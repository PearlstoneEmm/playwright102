import { Page, Locator, expect } from '@playwright/test';

export class RangeSliderPage {
  readonly page: Page;
  readonly defaultSlider: Locator;

  constructor(page: Page) {
    this.page = page;
    this.defaultSlider = page.locator('input.sp__range[value="15"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('https://www.testmuai.com/selenium-playground/drag-drop-range-sliders-demo/');
  }

  async expectSliderValue(value: string): Promise<void> {
    await expect(this.defaultSlider).toHaveValue(value);
  }

  // Using fill to move the slider to desired output 
  async setSliderValue(value: string): Promise<void> {
    await this.defaultSlider.fill(value);
  }
}
