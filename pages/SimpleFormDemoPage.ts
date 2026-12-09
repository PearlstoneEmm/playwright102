import { Page, Locator, expect } from '@playwright/test';

export class SimpleFormDemoPage {
  readonly page: Page;

  readonly simpleFormDemoLink: Locator;
  readonly draganddropLink: Locator;
  readonly messageInput: Locator;
  readonly getCheckedValueButton: Locator;
  readonly displayedMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.simpleFormDemoLink = page.getByRole('link', { name: 'Simple Form Demo' });
    this.draganddropLink = page.getByRole('link', {name: 'Drag & Drop Sliders'});
    this.messageInput = page.getByRole('textbox', { name: 'Please enter your Message' });
    this.getCheckedValueButton = page.getByRole('button', { name: 'Get Checked Value' });
    // The result paragraph sits inside the container labelled "Your Message:"
    this.displayedMessage = page.locator('p#message');
  }

  async gotoPlayground(): Promise<void> {
    await this.page.goto('https://www.testmuai.com/selenium-playground/');
  }

  async openSimpleFormDemo(): Promise<void> {
    await this.simpleFormDemoLink.click();
  }

  async opendragSliderLink(): Promise<void> {
    await this.draganddropLink.click();
  }

  async expectUrlToContain(fragment: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(fragment));
  }

  async enterMessage(message: string): Promise<void> {
    await this.getCheckedValueButton.click();
    await this.messageInput.fill(message);
    console.log('Text entered:', message);
  }

  async clickGetCheckedValue(expected: string) {
    await expect(this.messageInput).toHaveValue(expected);
    console.log('message input is entered');
    await this.getCheckedValueButton.click();
    console.log('button clicked');
  }

  async expectDisplayedMessage(expected: string): Promise<void> {
    // await this.page.waitForLoadState('networkidle');
    await expect(this.displayedMessage).toContainText(expected);
  }
}
