import type { LocaleCode } from './locales';
import type { TargetSizeProfile } from '../data/targetSizes';
import { WAVE_L1_ES_PROFILES, WAVE_L1_PT_PROFILES } from './waveL1EsPt';
import { WAVE_L1_ID_PROFILES, WAVE_L1_HI_PROFILES } from './waveL1IdHi';

export type MilestoneOverride = Omit<TargetSizeProfile, 'slug' | 'kb'>;

export const TARGET_SIZES_WAVE_L1: Partial<
  Record<LocaleCode, Record<string, MilestoneOverride>>
> = {
  es: WAVE_L1_ES_PROFILES,
  pt: WAVE_L1_PT_PROFILES,
  id: WAVE_L1_ID_PROFILES,
  hi: WAVE_L1_HI_PROFILES,
};
