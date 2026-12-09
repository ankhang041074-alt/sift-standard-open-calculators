import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculate12vFridgeBatteryRuntime,
  calculateRoFiveYearTcoAndDrain,
  calculateSeaMossServingAndIodine,
  evaluateCarPlayAiBoxCompatibility,
} from '../src/calculators.mjs';

test('12V portable compressor fridge runtime & solar sizing math', () => {
  const res = calculate12vFridgeBatteryRuntime({
    batteryCapacityWh: 1024,
    usableDepthOfDischarge: 0.9,
    dcDeliveryEfficiency: 0.92,
    compressorRunningWatts: 45,
    compressorDutyCycle: 0.3,
    peakSunHours: 4.5,
  });
  assert.equal(res.averageHourlyDrawWh, 13.5);
  assert.ok(res.estimatedRuntimeHours > 60 && res.estimatedRuntimeHours < 65);
  assert.ok(res.minimumSolarWattsFor24hSustain >= 90 && res.minimumSolarWattsFor24hSustain <= 100);
});

test('Reverse osmosis 5-year TCO and 3:1 vs legacy 1:4 drain water savings', () => {
  const res = calculateRoFiveYearTcoAndDrain({
    hardwareCostUsd: 999,
    annualFilterCostYears2To5Usd: 159.97,
    dailyPurifiedGallons: 4,
    pureToDrainRatio: 3,
  });
  assert.equal(res.annualPurifiedGallons, 1460);
  assert.equal(res.annualDrainGallons, 487);
  assert.equal(res.annualWaterSavedVsLegacyGallons, 5353);
  assert.equal(res.fiveYearTotalCostUsd, 1638.88);
});

test('Sea moss gel 16 oz (453g) 15-serving math & NIH 1,100 mcg UL check', () => {
  const res = calculateSeaMossServingAndIodine({
    jarNetWeightGrams: 453,
    labelServingGrams: 30,
    dailyIntakeGrams: 30,
    bundleTotalPriceUsd: 60,
    jarsInBundle: 3,
    estimatedIodineMcgPerLabelServing: 45,
  });
  assert.equal(res.fullLabelServingsPerJar, 15);
  assert.equal(res.costPer30gLabelServingUsd, 1.33);
  assert.equal(res.exceedsNihAdultUpperLimit, false);
});

test('CarPlay AI box vehicle protocol compatibility gate', () => {
  assert.equal(
    evaluateCarPlayAiBoxCompatibility({ factoryProtocol: 'wired-carplay' }).status,
    'supported',
  );
  assert.equal(
    evaluateCarPlayAiBoxCompatibility({ factoryProtocol: 'wireless-only-bmw-idrive' }).status,
    'conditional',
  );
  assert.equal(
    evaluateCarPlayAiBoxCompatibility({ factoryProtocol: 'pre-2016-no-carplay' }).status,
    'requires-full-head-unit',
  );
});
