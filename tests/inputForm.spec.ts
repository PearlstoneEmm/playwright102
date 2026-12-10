import { test } from '../fixtures/fixtures';
import { validFormData, inputFormMessages } from '../testdata/inputFormData';

test.describe('Selenium Playground - Input Form Submit', () => {
  test('shows required error on empty submit, then submits successfully', async ({ inputForm }) => {
    // Step 1. Open "Input Form Submit" by fixure
    await inputForm.openInputFormSubmit();

    // Step 2. Click Submit with nothing filled in to check error popup
    await inputForm.clickSubmit();

    // Step 3. Check the required-field message popup or not
    await inputForm.expectRequiredMessageOn(inputForm.nameInput, inputFormMessages.requiredField);

    // Step 4. Fill all fields using test data and click submit
    await inputForm.fillForm(validFormData);
    await inputForm.clickSubmit();

    // Step 5. Validate success message popup
    await inputForm.expectSuccessMessage(inputFormMessages.success);
  });
});
