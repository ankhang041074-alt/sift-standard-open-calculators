/**
 * Sift Standard Open Consumer Specification & Unit-Economics Calculators
 * Canonical interactive browser calculators: https://siftstandard.com/tools
 *
 * Pure zero-dependency deterministic formulas covering:
 * 1. 12V Portable Compressor Fridge Battery & Solar Runtime Math
 * 2. Residential Reverse Osmosis 5-Year TCO & Pure-to-Drain Water Ratio Math
 * 3. Refrigerated Sea Moss Gel True Serving Count, Cost-per-Dose & NIH Iodine Reference Math
 * 4. Factory Infotainment Wired CarPlay / Wireless iDrive / Android Head-Unit Fitment Logic
 */

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const round1 = (n) => Math.round((n + Number.EPSILON) * 10) / 10;

/**
 * Computes off-grid battery runtime and minimum daily solar panel wattage
 * for a 12V DC portable compressor refrigerator.
 */
export function calculate12vFridgeBatteryRuntime({
  batteryCapacityWh,
  usableDepthOfDischarge = 0.85,
  dcDeliveryEfficiency = 0.92,
  compressorRunningWatts = 45,
  compressorDutyCycle = 0.32,
  peakSunHours = 4.5,
  solarChargeEfficiency = 0.78,
}) {
  if (batteryCapacityWh <= 0 || compressorRunningWatts <= 0 || compressorDutyCycle <= 0) {
    throw new RangeError('Battery capacity, running watts, and duty cycle must be positive.');
  }
  const usableBatteryWh = batteryCapacityWh * usableDepthOfDischarge * dcDeliveryEfficiency;
  const averageHourlyDrawWh = compressorRunningWatts * compressorDutyCycle;
  const dailyConsumptionWh = averageHourlyDrawWh * 24;
  const estimatedRuntimeHours = usableBatteryWh / averageHourlyDrawWh;
  const minimumSolarWattsFor24hSustain =
    peakSunHours > 0 && solarChargeEfficiency > 0
      ? dailyConsumptionWh / (peakSunHours * solarChargeEfficiency)
      : 0;

  return {
    usableBatteryWh: round1(usableBatteryWh),
    averageHourlyDrawWh: round2(averageHourlyDrawWh),
    dailyConsumptionWh: round1(dailyConsumptionWh),
    estimatedRuntimeHours: round1(estimatedRuntimeHours),
    estimatedRuntimeDays: round2(estimatedRuntimeHours / 24),
    minimumSolarWattsFor24hSustain: Math.ceil(minimumSolarWattsFor24hSustain),
  };
}

/**
 * Models 5-year total cost of ownership (TCO), annual wastewater discharge,
 * and water savings vs. legacy 1:4 bladder-tank reverse osmosis systems.
 */
export function calculateRoFiveYearTcoAndDrain({
  hardwareCostUsd,
  annualFilterCostYears2To5Usd,
  dailyPurifiedGallons = 3,
  pureToDrainRatio = 3,
  legacyTankPureToDrainRatio = 0.25,
  bottledWaterCostPerGallonUsd = 1.0,
}) {
  if (hardwareCostUsd < 0 || annualFilterCostYears2To5Usd < 0 || dailyPurifiedGallons <= 0 || pureToDrainRatio <= 0) {
    throw new RangeError('Invalid RO cost, daily volume, or pure-to-drain ratio.');
  }

  const annualPurifiedGallons = dailyPurifiedGallons * 365;
  const fiveYearPurifiedGallons = annualPurifiedGallons * 5;
  const annualDrainGallons = annualPurifiedGallons / pureToDrainRatio;
  const legacyAnnualDrainGallons = annualPurifiedGallons / legacyTankPureToDrainRatio;
  const annualWaterSavedVsLegacyGallons = Math.max(0, legacyAnnualDrainGallons - annualDrainGallons);

  const fiveYearFilterSpendUsd = annualFilterCostYears2To5Usd * 4;
  const fiveYearTotalCostUsd = hardwareCostUsd + fiveYearFilterSpendUsd;
  const amortizedCostPerGallonUsd = fiveYearTotalCostUsd / fiveYearPurifiedGallons;
  const fiveYearBottledWaterCostUsd = fiveYearPurifiedGallons * bottledWaterCostPerGallonUsd;

  return {
    annualPurifiedGallons: Math.round(annualPurifiedGallons),
    annualDrainGallons: Math.round(annualDrainGallons),
    annualWaterSavedVsLegacyGallons: Math.round(annualWaterSavedVsLegacyGallons),
    fiveYearFilterSpendUsd: round2(fiveYearFilterSpendUsd),
    fiveYearTotalCostUsd: round2(fiveYearTotalCostUsd),
    amortizedCostPerGallonUsd: round2(amortizedCostPerGallonUsd),
    fiveYearSavingsVsBottledUsd: round2(fiveYearBottledWaterCostUsd - fiveYearTotalCostUsd),
  };
}

/**
 * Normalizes jarred sea moss gel serving counts (standard 16 oz / 453g jar at 30g = 15 servings),
 * true cost per dose, and educational iodine intake relative to NIH adult reference thresholds
 * (150 mcg Adult RDA / 1,100 mcg Adult Tolerable Upper Intake Level).
 */
export function calculateSeaMossServingAndIodine({
  jarNetWeightGrams = 453,
  labelServingGrams = 30,
  dailyIntakeGrams = 30,
  bundleTotalPriceUsd,
  jarsInBundle = 1,
  estimatedIodineMcgPerLabelServing = 45,
}) {
  if (jarNetWeightGrams <= 0 || labelServingGrams <= 0 || dailyIntakeGrams <= 0 || jarsInBundle <= 0 || bundleTotalPriceUsd < 0) {
    throw new RangeError('Weights, bundle count, and price must be valid positive numbers.');
  }

  const fullLabelServingsPerJar = Math.floor(jarNetWeightGrams / labelServingGrams);
  const actualDaysPerJar = jarNetWeightGrams / dailyIntakeGrams;
  const totalBundleDays = actualDaysPerJar * jarsInBundle;
  const costPerDailyDoseUsd = bundleTotalPriceUsd / totalBundleDays;
  const costPer30gLabelServingUsd = bundleTotalPriceUsd / (fullLabelServingsPerJar * jarsInBundle);
  const dailyIodineMcg = (dailyIntakeGrams / labelServingGrams) * estimatedIodineMcgPerLabelServing;

  const NIH_ADULT_RDA_MCG = 150;
  const NIH_ADULT_UL_MCG = 1100;

  return {
    fullLabelServingsPerJar,
    actualDaysPerJar: round1(actualDaysPerJar),
    costPer30gLabelServingUsd: round2(costPer30gLabelServingUsd),
    costPerDailyDoseUsd: round2(costPerDailyDoseUsd),
    thirtyDaySupplyCostUsd: round2(costPerDailyDoseUsd * 30),
    estimatedDailyIodineMcg: round1(dailyIodineMcg),
    pctOfNihAdultRda: round1((dailyIodineMcg / NIH_ADULT_RDA_MCG) * 100),
    pctOfNihAdultUpperLimit: round1((dailyIodineMcg / NIH_ADULT_UL_MCG) * 100),
    exceedsNihAdultUpperLimit: dailyIodineMcg > NIH_ADULT_UL_MCG,
  };
}

/**
 * Evaluates whether a vehicle dashboard supports a plug-and-play USB CarPlay AI Box,
 * requires a dedicated BMW wireless iDrive protocol unit, or needs a full replacement head unit.
 */
export function evaluateCarPlayAiBoxCompatibility({
  factoryProtocol,
  phoneOs = 'ios',
  usbPortHasData = true,
}) {
  if (factoryProtocol === 'pre-2016-no-carplay') {
    return {
      status: 'requires-full-head-unit',
      compatibleWithUsbAiBox: false,
      summary:
        'Plug-and-play USB CarPlay AI boxes require an existing factory CarPlay or wired Android Auto data protocol. Dashboards without factory CarPlay require a full replacement double-DIN or vehicle-specific T-style Android head unit.',
    };
  }

  if (factoryProtocol === 'wireless-only-bmw-idrive') {
    return {
      status: 'conditional',
      compatibleWithUsbAiBox: false,
      summary:
        'BMW vehicles equipped exclusively with wireless iDrive CarPlay lack standard USB CarPlay data handshakes and require a dedicated BMW wireless-protocol AI box rather than a standard wired-USB dongle.',
    };
  }

  if (!usbPortHasData) {
    return {
      status: 'conditional',
      compatibleWithUsbAiBox: false,
      summary:
        'Center-armrest and rear-row charge-only 5V USB sockets do not carry infotainment data. Connect to the primary front console USB data port (and add a USB Y-power splitter cable if 5V current drops during boot).',
    };
  }

  if (factoryProtocol === 'wired-android-auto-only' && phoneOs === 'ios') {
    return {
      status: 'conditional',
      compatibleWithUsbAiBox: true,
      summary:
        'Radios restricted exclusively to wired Android Auto require an AI box capable of tunneling wireless CarPlay over the OEM Android Auto USB host protocol.',
    };
  }

  return {
    status: 'supported',
    compatibleWithUsbAiBox: true,
    summary:
      'Factory wired Apple CarPlay USB data port verified: plug-and-play Qualcomm/Android CarPlay AI boxes and wireless adapters are directly supported.',
  };
}
