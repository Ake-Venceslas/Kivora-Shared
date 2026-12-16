import { z } from 'zod';

export const UpdateProfileSchema = z.object({
  firstName: z.string().trim().min(1).max(80).optional(),
  lastName: z.string().trim().min(1).max(80).optional(),
  preferredCurrency: z.string().trim().length(3).toUpperCase().optional(),
  preferredLocale: z.string().trim().min(2).max(15).optional(),
});

export const TotpCodeSchema = z.object({
  code: z.string().trim().regex(/^\d{6}$/, 'Code TOTP à 6 chiffres requis'),
});

export const WebAuthnVerifyRegistrationSchema = z.object({
  friendlyName: z.string().trim().min(1).max(80).optional(),
  response: z.record(z.string(), z.unknown()),
});

export const WebAuthnVerifyAuthSchema = z.object({
  email: z.string().trim().email().toLowerCase().optional(),
  response: z.record(z.string(), z.unknown()),
});

export const InitiateRecoverySchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  reason: z.string().trim().min(10).max(500),
});

export const SubmitRecoveryEvidenceSchema = z.object({
  accessToken: z.string().trim().min(20),
  evidenceSummary: z.string().trim().min(10).max(1000),
});

export const VerifyRecoveryHistoricalOtpSchema = z.object({
  accessToken: z.string().trim().min(20),
  channel: z.enum(['EMAIL', 'PHONE']),
  code: z.string().trim().regex(/^\d{6}$/),
});

export const ReviewRecoverySchema = z.object({
  decision: z.enum(['APPROVE', 'REJECT']),
  note: z.string().trim().min(5).max(500),
  payoutLockHours: z.coerce.number().int().min(24).max(720).default(72),
});

export type UpdateProfileInput = z.infer<typeof UpdateProfileSchema>;
export type TotpCodeInput = z.infer<typeof TotpCodeSchema>;
export type InitiateRecoveryInput = z.infer<typeof InitiateRecoverySchema>;
export type SubmitRecoveryEvidenceInput = z.infer<typeof SubmitRecoveryEvidenceSchema>;
export type VerifyRecoveryHistoricalOtpInput = z.infer<typeof VerifyRecoveryHistoricalOtpSchema>;
export type ReviewRecoveryInput = z.infer<typeof ReviewRecoverySchema>;
