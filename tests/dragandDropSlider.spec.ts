import { test } from '../fixtures/fixtures';
import { rangeSliderData } from '../testdata/rangeSliderData.ts';


test.describe('Selenium Playground - Drag and Drop Demo', () => {
  test('Validate Drag&Drop', async({rangeSlider}, testInfo)=>{
    // 1. Website open in Fixture

    await rangeSlider.expectSliderValue(rangeSliderData.defaultValue);

    // Step 2: Move the slider to 95
    await rangeSlider.setSliderValue(rangeSliderData.targetValue);

    // Step 3: Slider should be now placed at 95
    await rangeSlider.expectSliderValue(rangeSliderData.targetValue);

    // Added to just take the exact screenshot when slider at 95
    await testInfo.attach('slider-at-95', {
      body: await rangeSlider.defaultSlider.screenshot(),
      contentType: 'image/png',
    });
  })
});
