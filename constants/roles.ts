/**
 * Rôles officiels de la plateforme KIVORA (Cahier des charges — Section 4).
 */
export enum UserRole {
  VISITOR = 'VISITOR',
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  KYC_AGENT = 'KYC_AGENT',
  SUPPORT_AGENT = 'SUPPORT_AGENT',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
  AUTOMATED_SERVICE = 'AUTOMATED_SERVICE',
}

/**
 * Rôles nécessitant obligatoirement le 2FA (Section 9.1).
 */
export const MFA_REQUIRED_ROLES: readonly UserRole[] = [
  UserRole.KYC_AGENT,
  UserRole.ADMIN,
  UserRole.SUPER_ADMIN,
] as const;

/**
 * Rôles d'administration/opération internes.
 */
export const STAFF_ROLES: readonly UserRole[] = [
  UserRole.KYC_AGENT,
  UserRole.SUPPORT_AGENT,
  UserRole.ADMIN,
  UserRole.SUPER_ADMIN,
] as const;
