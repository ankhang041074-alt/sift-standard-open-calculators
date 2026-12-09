export interface FridgeBatteryInput {
  batteryCapacityWh: number;
  usableDepthOfDischarge?: number;
  dcDeliveryEfficiency?: number;
  compressorRunningWatts?: number;
  compressorDutyCycle?: number;
  peakSunHours?: number;
  solarChargeEfficiency?: number;
}

export interface FridgeBatteryResult {
  usableBatteryWh: number;
  averageHourlyDrawWh: number;
  dailyConsumptionWh: number;
  estimatedRuntimeHours: number;
  estimatedRuntimeDays: number;
  minimumSolarWattsFor24hSustain: number;
}

export function calculate12vFridgeBatteryRuntime(input: FridgeBatteryInput): FridgeBatteryResult;

export interface RoTcoInput {
  hardwareCostUsd: number;
  annualFilterCostYears2To5Usd: number;
  dailyPurifiedGallons?: number;
  pureToDrainRatio?: number;
  legacyTankPureToDrainRatio?: number;
  bottledWaterCostPerGallonUsd?: number;
}

export interface RoTcoResult {
  annualPurifiedGallons: number;
  annualDrainGallons: number;
  annualWaterSavedVsLegacyGallons: number;
  fiveYearFilterSpendUsd: number;
  fiveYearTotalCostUsd: number;
  amortizedCostPerGallonUsd: number;
  fiveYearSavingsVsBottledUsd: number;
}

export function calculateRoFiveYearTcoAndDrain(input: RoTcoInput): RoTcoResult;

export interface SeaMossServingInput {
  jarNetWeightGrams?: number;
  labelServingGrams?: number;
  dailyIntakeGrams?: number;
  bundleTotalPriceUsd: number;
  jarsInBundle?: number;
  estimatedIodineMcgPerLabelServing?: number;
}

export interface SeaMossServingResult {
  fullLabelServingsPerJar: number;
  actualDaysPerJar: number;
  costPer30gLabelServingUsd: number;
  costPerDailyDoseUsd: number;
  thirtyDaySupplyCostUsd: number;
  estimatedDailyIodineMcg: number;
  pctOfNihAdultRda: number;
  pctOfNihAdultUpperLimit: number;
  exceedsNihAdultUpperLimit: boolean;
}

export function calculateSeaMossServingAndIodine(input: SeaMossServingInput): SeaMossServingResult;

export interface CarPlayFitmentInput {
  factoryProtocol:
    | 'wired-carplay'
    | 'wireless-only-bmw-idrive'
    | 'wired-android-auto-only'
    | 'pre-2016-no-carplay';
  phoneOs?: 'ios' | 'android';
  usbPortHasData?: boolean;
}

export interface CarPlayFitmentResult {
  status: 'supported' | 'conditional' | 'requires-full-head-unit';
  compatibleWithUsbAiBox: boolean;
  summary: string;
}

export function evaluateCarPlayAiBoxCompatibility(input: CarPlayFitmentInput): CarPlayFitmentResult;
