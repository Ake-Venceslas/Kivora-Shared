import { z } from 'zod';
import {
  AiVerificationOutcome,
  KycDocumentType,
  KycStatus,
  SellerAccountType,
} from '../constants/statuses';
import { PaginationQuerySchema } from './common.schema';

/**
 * Création ou mise à jour d'un dossier KYC vendeur (données strictement privées).
 */
export const CreateKycSubmissionSchema = z.object({
  accountType: z.nativeEnum(SellerAccountType).default(SellerAccountType.INDIVIDUAL),
  fullName: z.string().trim().min(3, 'Nom légal complet requis').max(140),
  documentType: z
    .nativeEnum(KycDocumentType)
    .refine(
      (t) =>
        t === KycDocumentType.NATIONAL_ID_FRONT ||
        t === KycDocumentType.PASSPORT ||
        t === KycDocumentType.BUSINESS_REGISTRATION,
      'Type de document principal invalide',
    ),
  documentNumber: z
    .string()
    .trim()
    .min(5, 'Numéro de pièce officiel requis')
    .max(64),
  issuingCountry: z.string().trim().toUpperCase().length(2),
  businessName: z.string().trim().min(2).max(160).optional(),
  registrationNumber: z.string().trim().min(3).max(80).optional(),
});

/**
 * Métadonnées accompagnant l'upload d'une pièce justificative KYC.
 */
export const UploadKycDocumentSchema = z.object({
  documentType: z.nativeEnum(KycDocumentType),
});

/**
 * Envoi explicite du dossier KYC complet en revue + déclenchement du job IA asynchrone.
 */
export const SubmitKycForReviewSchema = z.object({
  declarationAccepted: z.literal(true, {
    message: 'Vous devez certifier l’exactitude des documents transmis.',
  }),
});

/**
 * Actions humaines possibles sur la machine à états KYC (Section 8.1 & 8.2).
 */
export const KycReviewActionSchema = z.enum([
  'START_REVIEW',
  'APPROVE',
  'REJECT',
  'REQUEST_ADDITIONAL_INFO',
  'SUSPEND',
]);

/**
 * Décision d'un agent KYC ou administrateur habilité (jamais automatisée par l'IA).
 */
export const ReviewKycSubmissionSchema = z.object({
  action: KycReviewActionSchema,
  reason: z.string().trim().min(5).max(1000).optional(),
  internalNote: z.string().trim().max(2000).optional(),
});

/**
 * Filtres de consultation de la file KYC (agents KYC / admins).
 */
export const KycQueueQuerySchema = PaginationQuerySchema.extend({
  status: z.nativeEnum(KycStatus).optional(),
  aiOutcome: z.nativeEnum(AiVerificationOutcome).optional(),
});

export type CreateKycSubmissionInput = z.infer<typeof CreateKycSubmissionSchema>;
export type UploadKycDocumentInput = z.infer<typeof UploadKycDocumentSchema>;
export type SubmitKycForReviewInput = z.infer<typeof SubmitKycForReviewSchema>;
export type KycReviewAction = z.infer<typeof KycReviewActionSchema>;
export type ReviewKycSubmissionInput = z.infer<typeof ReviewKycSubmissionSchema>;
export type KycQueueQuery = z.infer<typeof KycQueueQuerySchema>;
