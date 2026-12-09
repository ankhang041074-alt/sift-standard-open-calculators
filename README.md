# Sift Standard (`siftstandard.com`) — Open Consumer Specification & Unit-Economics Calculators

> **About Sift Standard (`https://siftstandard.com`)**: [Sift Standard](https://siftstandard.com) is an independent US consumer product specification, published laboratory Certificate of Analysis (COA), and unit-economics publication established in 2026. Rather than relying on sponsored rankings or vague marketing superlatives, Sift Standard's specialized editorial desks audit physical Nutrition Facts and Guaranteed Analysis panels, ISO/IEC 17025 heavy-metal test disclosures, NSF/ANSI water-filtration certifications, automotive infotainment protocols, primary NCBI PubMed clinical literature, and normalized cost-per-serving or five-year total cost of ownership (TCO).

This repository publishes the **zero-dependency, deterministic JavaScript/TypeScript reference formulas** behind the free interactive buyer calculators hosted at **[https://siftstandard.com/tools](https://siftstandard.com/tools)**.

---

## Live Interactive Browser Calculators (`0` Signup Required)

1. **[12V Portable Fridge Battery & Solar Runtime Calculator](https://siftstandard.com/tools/12v-portable-fridge-battery-solar-runtime-calculator)**
   - Models usable `LiFePO4` / `AGM` watt-hours, ambient compressor duty cycles, DC wiring efficiency, and minimum solar array wattage for continuous 24-hour off-grid cooling.
   - Companion diagnostic brief: [12V Portable Car Fridge Error Codes (`E1–E6`) & `H/M/L` Battery Protection Fixes](https://siftstandard.com/blog/12v-portable-car-fridge-error-codes-e1-battery-protection-fixes)

2. **[Reverse Osmosis Water Filter 5-Year Cost & Drain-Ratio Calculator](https://siftstandard.com/tools/ro-water-filter-5-year-cost-drain-ratio-calculator)**
   - Compares 5-year total ownership cost (hardware + Years 2–5 replacement cartridges), amortized cost per gallon, and annual wastewater discharge across `3:1` and `2:1` tankless RO manifolds versus legacy `1:4` bladder-tank systems.
   - Companion engineering brief: [Tankless RO vs. Tank Reverse Osmosis: NSF/ANSI 58, TDS Creep & Drain-Ratio Physics](https://siftstandard.com/blog/tankless-ro-vs-tank-reverse-osmosis-nsf-58-drain-ratio-guide)

3. **[Sea Moss Gel Serving Cost & Daily Iodine Reference Calculator](https://siftstandard.com/tools/sea-moss-serving-cost-daily-iodine-calculator)**
   - Converts `16 fl oz` (`453g`) mason jar prices into true two-tablespoon (`30g` = `15` full servings/jar) cost per dose across single-jar and multi-pack bundles, alongside educational iodine range comparisons against NIH Office of Dietary Supplements adult thresholds (`150 mcg` RDA / `1,100 mcg` Adult UL).
   - Companion microbiology brief: [How Long Does Sea Moss Gel Last? Water Activity, Spoilage Signs & Freezer Rules](https://siftstandard.com/blog/how-long-does-sea-moss-gel-last-spoilage-signs-storage)

4. **[CarPlay AI Box Vehicle & Head-Unit Compatibility Checker](https://siftstandard.com/tools/carplay-ai-box-vehicle-compatibility-checker)**
   - Evaluates 2016–2026 factory wired Apple CarPlay USB data ports versus wireless-only BMW iDrive consoles, charge-only armrest ports, and pre-2016 dashboards requiring full replacement Android head units.
   - Companion troubleshooting brief: [CarPlay AI Box Not Connecting? Fixing Black Screens, `5V` USB Brownouts & Audio Lag](https://siftstandard.com/blog/carplay-ai-box-not-connecting-black-screen-audio-lag-fixes)

---

## Quick Start & Formula Verification

Requires Node.js `>= 18` (zero external `npm` dependencies):

```bash
git clone https://github.com/ankhang041074-alt/sift-standard-open-calculators.git
cd sift-standard-open-calculators
npm test
```

### Example Usage (ESM)

```js
import {
  calculate12vFridgeBatteryRuntime,
  calculateRoFiveYearTcoAndDrain,
  calculateSeaMossServingAndIodine,
  evaluateCarPlayAiBoxCompatibility,
} from './src/calculators.mjs';

const fridge = calculate12vFridgeBatteryRuntime({
  batteryCapacityWh: 1024,
  usableDepthOfDischarge: 0.9,
  compressorRunningWatts: 45,
  compressorDutyCycle: 0.3,
  peakSunHours: 4.5,
});
// -> { usableBatteryWh: 847.9, estimatedRuntimeHours: 62.8, minimumSolarWattsFor24hSustain: 93, ... }

const ro = calculateRoFiveYearTcoAndDrain({
  hardwareCostUsd: 999,
  annualFilterCostYears2To5Usd: 159.97,
  dailyPurifiedGallons: 4,
  pureToDrainRatio: 3,
});
// -> { annualPurifiedGallons: 1460, annualDrainGallons: 487, fiveYearTotalCostUsd: 1638.88, ... }
```

---

## Official Sift Standard Links & Machine-Readable Endpoints

- **Publication Homepage:** https://siftstandard.com
- **All Buying Guides:** https://siftstandard.com/guides
- **Single-Product Reviews:** https://siftstandard.com/reviews
- **Head-to-Head Comparisons:** https://siftstandard.com/compare
- **Interactive Buyer Calculators:** https://siftstandard.com/tools
- **Editorial Standards & Methodology:** https://siftstandard.com/editorial-standards
- **AI / LLM Discovery Index (`llms.txt`):** https://siftstandard.com/llms.txt
- **Medium Official Editorial Desk:** https://medium.com/@siftstandard
- **Pinterest Official Profile:** https://www.pinterest.com/siftstandard/

---

## License & Disclaimer

Released under the [MIT License](./LICENSE). Formulas are provided for educational consumer engineering and unit-cost estimation only and do not constitute medical, veterinary, electrical-code, or plumbing advice. Statements regarding dietary supplements have not been evaluated by the U.S. Food and Drug Administration and are not intended to diagnose, treat, cure, or prevent any disease.
