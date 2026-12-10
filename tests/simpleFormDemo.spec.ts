import { test } from '../fixtures/fixtures';
import { simpleFormData } from '../testdata/simpleFormData.ts'

test.describe('Selenium Playground - Simple Form Demo', () => {
  test('Validate String Welcome to TestMUI AI', async ({ simpleForm }) => {
    // Step 1: Website is opened in Fixture

    // Step 2. Click "Simple Form Demo link"
    await simpleForm.openSimpleFormDemo();

    // Step 3. Validate URL
    await simpleForm.expectUrlToContain(simpleFormData.urlFragment);

    // Step 4. Enter message from test data
    await simpleForm.enterMessage(simpleFormData.message);

    // Step 5. Click "Get Checked Value"
    await simpleForm.clickGetCheckedValue(simpleFormData.message);

    // Step 6. Validate message shown under "Your Message:"
    await simpleForm.expectDisplayedMessage(simpleFormData.message);
  });
});
