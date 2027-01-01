import { describe, it, expect } from 'vitest';
import { pickInitialUnit, unitForLanguage } from './initialUnit';

describe('unitForLanguage', () => {
  it.each([
    ['en-US', 'imperial'],
    ['es-US', 'imperial'],
    ['en-LR', 'imperial'],
    ['en-GB', 'metric'],
    ['en-CA', 'metric'],
    ['en-AU', 'metric'],
    ['de-DE', 'metric'],
    ['zh-Hant-TW', 'metric'],
  ])('uses the region in %s', (language, unit) => {
    expect(unitForLanguage(language)).toBe(unit);
  });

  it.each([
    ['de', 'metric'],
    ['en', 'imperial'],
  ])('uses the most likely region for %s', (language, unit) => {
    expect(unitForLanguage(language)).toBe(unit);
  });

  it.each([undefined, '', 'not a language', 'en_GB'])('falls back to feet for %j', (language) => {
    expect(unitForLanguage(language)).toBe('imperial');
  });
});

describe('pickInitialUnit', () => {
  it('uses the region for a new visitor', () => {
    expect(pickInitialUnit(null, false, 'de-DE')).toBe('metric');
    expect(pickInitialUnit(null, false, 'en-US')).toBe('imperial');
  });

  it('keeps a stored choice', () => {
    expect(pickInitialUnit('imperial', false, 'de-DE')).toBe('imperial');
    expect(pickInitialUnit('metric', true, 'en-US')).toBe('metric');
  });

  it('keeps feet for someone who already used the app', () => {
    expect(pickInitialUnit(null, true, 'de-DE')).toBe('imperial');
  });

  it('ignores a stored value it does not know', () => {
    expect(pickInitialUnit('furlongs', false, 'de-DE')).toBe('metric');
  });
});
