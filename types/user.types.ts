import { UserRole } from '../constants/roles';

/**
 * Contexte utilisateur authentifié extrait côté serveur après validation JWT + session.
 */
export interface AuthenticatedUser {
  id: string;
  email: string;
  roles: UserRole[];
  countryCode: string;
  mfaEnabled: boolean;
  mfaVerified: boolean;
  sessionId: string;
  mfaVerifiedAt: string | null;
}

/**
 * Vue publique sécurisée du profil utilisateur (sans hash ni secret MFA).
 */
export interface PublicUserProfile {
  id: string;
  email: string;
  phone: string | null;
  firstName: string | null;
  lastName: string | null;
  roles: UserRole[];
  countryCode: string;
  preferredCurrency: string;
  preferredLocale: string;
  emailVerifiedAt: string | null;
  phoneVerifiedAt: string | null;
  mfaEnabled: boolean;
  isActive: boolean;
  payoutLockedUntil: string | null;
  createdAt: string;
}

/**
 * Format standard des réponses de santé système.
 */
export interface SystemHealthSummary {
  status: 'ok' | 'degraded' | 'error';
  service: string;
  timestamp: string;
}
