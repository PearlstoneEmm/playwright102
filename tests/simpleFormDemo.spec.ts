import { test } from '../fixtures/fixtures';
import { simpleFormData } from '../testdata/simpleFormData.ts'
import { rangeSliderData } from '../testdata/rangeSliderData.ts';

test.describe('Selenium Playground - Simple Form Demo', () => {
  test('Validate String Welcome to TestMUI AI', async ({ simpleForm }) => {
    // 1. Website is opened in Fixture

    // 2. Click "Simple Form Demo link"
    await simpleForm.openSimpleFormDemo();

    // 3. Validate URL
    await simpleForm.expectUrlToContain(simpleFormData.urlFragment);

    // 4-5. Enter message from test data
    await simpleForm.enterMessage(simpleFormData.message);

    // 6. Click "Get Checked Value"
    await simpleForm.clickGetCheckedValue(simpleFormData.message);

    // 7. Validate message shown under "Your Message:"
    await simpleForm.expectDisplayedMessage(simpleFormData.message);
  });
});
