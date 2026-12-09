import { test } from '../fixtures/fixtures';
import { validFormData, inputFormMessages } from '../testdata/inputFormData';

test.describe('Selenium Playground - Input Form Submit', () => {
  test('shows required error on empty submit, then submits successfully', async ({ inputForm }) => {
    // 1. Open "Input Form Submit" by fixure
    await inputForm.openInputFormSubmit();

    // 2. Click Submit with nothing filled in
    await inputForm.clickSubmit();

    // 3. Assert the required-field message
    await inputForm.expectRequiredMessageOn(inputForm.nameInput, inputFormMessages.requiredField);

    // 4-6. Fill all fields (country selected by visible text) and submit
    await inputForm.fillForm(validFormData);
    await inputForm.clickSubmit();

    // 7. Validate success message
    await inputForm.expectSuccessMessage(inputFormMessages.success);
  });
});
