/**
 * Configuration de référence initiale des marchés supportés (Section 2.1 & 20.1).
 * Les paramètres commerciaux et fiscaux détaillés restent configurables en base de données.
 */
export interface CountryReference {
  code: string;
  name: string;
  defaultCurrency: string;
  defaultLocale: string;
  timezone: string;
}

export const LAUNCH_COUNTRY_CODE = 'CM' as const;

export const DEFAULT_COUNTRIES: readonly CountryReference[] = [
  {
    code: 'CM',
    name: 'Cameroun',
    defaultCurrency: 'XAF',
    defaultLocale: 'fr-CM',
    timezone: 'Africa/Douala',
  },
] as const;
