import { test } from '../fixtures/fixtures';
import { rangeSliderData } from '../testdata/rangeSliderData.ts';


test.describe('Selenium Playground - Drag and Drop Demo', () => {
  test('Validate Drag&Drop', async({rangeSlider}, testInfo)=>{
    // 1. Website open in Fixture

    await rangeSlider.expectSliderValue(rangeSliderData.defaultValue);

    // Move slider to 95
    await rangeSlider.setSliderValue(rangeSliderData.targetValue);

    // Slider now reports 95
    await rangeSlider.expectSliderValue(rangeSliderData.targetValue);

    await testInfo.attach('slider-at-95', {
      body: await rangeSlider.defaultSlider.screenshot(),
      contentType: 'image/png',
    });
  })
});
