import { z } from 'zod';

const PasswordPolicySchema = z
  .string()
  .min(10, 'Le mot de passe doit contenir au moins 10 caractères')
  .max(128, 'Le mot de passe ne peut pas dépasser 128 caractères')
  .regex(/[A-Z]/, 'Le mot de passe doit contenir au moins une majuscule')
  .regex(/[a-z]/, 'Le mot de passe doit contenir au moins une minuscule')
  .regex(/[0-9]/, 'Le mot de passe doit contenir au moins un chiffre');

export const RegisterSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  phone: z
    .string()
    .trim()
    .regex(/^\+[1-9]\d{7,14}$/, 'Format téléphone E.164 requis (ex. +2376XXXXXXXX)')
    .optional(),
  password: PasswordPolicySchema,
  firstName: z.string().trim().min(1).max(80).optional(),
  lastName: z.string().trim().min(1).max(80).optional(),
  countryCode: z.string().trim().length(2).toUpperCase().default('CM'),
});

export const LoginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1).max(128),
  deviceName: z.string().trim().min(1).max(120).optional(),
});

export const OtpPurposeSchema = z.enum([
  'EMAIL_VERIFY',
  'PHONE_VERIFY',
  'PASSWORD_RESET',
  'LOGIN_STEP_UP',
  'SENSITIVE_CHANGE',
]);

export const RequestOtpSchema = z.object({
  target: z.string().trim().min(3).max(160),
  channel: z.enum(['EMAIL', 'PHONE']),
  purpose: OtpPurposeSchema,
});

export const VerifyOtpSchema = z.object({
  target: z.string().trim().min(3).max(160),
  purpose: OtpPurposeSchema,
  code: z.string().trim().regex(/^\d{6}$/, 'Code OTP à 6 chiffres requis'),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
});

export const ResetPasswordSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  code: z.string().trim().regex(/^\d{6}$/, 'Code OTP à 6 chiffres requis'),
  newPassword: PasswordPolicySchema,
});

export const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  newPassword: PasswordPolicySchema,
});

export const CompleteMfaLoginSchema = z.object({
  method: z.enum(['TOTP', 'BACKUP_CODE']),
  code: z.string().trim().min(6).max(32),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type RequestOtpInput = z.infer<typeof RequestOtpSchema>;
export type VerifyOtpInput = z.infer<typeof VerifyOtpSchema>;
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>;
export type CompleteMfaLoginInput = z.infer<typeof CompleteMfaLoginSchema>;
