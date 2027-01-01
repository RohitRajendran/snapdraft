import type { UnitSystem } from '../../types';

const IMPERIAL_REGIONS = new Set(['US', 'LR']);

/** The units used where a browser language such as `en-GB` is from, or feet if that's unclear. */
export function unitForLanguage(language: string | undefined): UnitSystem {
  if (!language) return 'imperial';
  try {
    const locale = new Intl.Locale(language);
    // A bare language such as `de` has no region, so use its most likely one.
    const region = locale.region ?? locale.maximize().region;
    return !region || IMPERIAL_REGIONS.has(region) ? 'imperial' : 'metric';
  } catch {
    return 'imperial';
  }
}

/** A saved choice wins, and people who already use the app in feet aren't switched. */
export function pickInitialUnit(
  storedUnit: string | null,
  hasUsedApp: boolean,
  language: string | undefined,
): UnitSystem {
  if (storedUnit === 'metric' || storedUnit === 'imperial') return storedUnit;
  return hasUsedApp ? 'imperial' : unitForLanguage(language);
}
