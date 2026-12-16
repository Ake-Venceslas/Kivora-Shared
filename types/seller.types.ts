import {
  AiVerificationOutcome,
  AntivirusScanStatus,
  KycDocumentType,
  KycStatus,
  SellerAccountType,
} from '../constants/statuses';

/**
 * Données publiques d'une boutique visibles sur la marketplace.
 * Ne doit JAMAIS contenir de pièces KYC, d'identifiants civils ou de notes internes.
 */
export interface PublicStoreProfile {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  logoUrl: string | null;
  bannerUrl: string | null;
  countryCode: string;
  city: string | null;
  publicSupportEmail: string | null;
  publicSupportPhone: string | null;
  isVerifiedBadge: boolean;
  isActive: boolean;
  ratingAverage: number | null;
  ratingCount: number;
  createdAt: string;
}

/**
 * État opérationnel du profil vendeur rattaché au compte unique utilisateur.
 */
export interface SellerProfileView {
  id: string;
  userId: string;
  accountType: SellerAccountType;
  kycStatus: KycStatus;
  canPublishProducts: boolean;
  canReceivePayouts: boolean;
  verifiedAt: string | null;
  store: PublicStoreProfile | null;
  createdAt: string;
}

/**
 * Métadonnées d'une pièce justificative KYC privée (jamais servie via URL publique directe).
 */
export interface KycDocumentSummary {
  id: string;
  documentType: KycDocumentType;
  originalFilename: string;
  detectedMimeType: string;
  sizeBytes: number;
  scanStatus: AntivirusScanStatus;
  createdAt: string;
}

/**
 * Rapport consultatif produit par ai-service (n'emporte jamais décision automatique finale).
 */
export interface KycAiCheckSummary {
  id: string;
  documentId: string | null;
  outcome: AiVerificationOutcome;
  confidenceScore: number | null;
  qualityScore: number | null;
  tamperingScore: number | null;
  blurDetected: boolean;
  tamperingSuspected: boolean;
  flags: string[];
  summary: string | null;
  extractedFields: Record<string, unknown> | null;
  createdAt: string;
}

/**
 * Vue structurée d'un dossier KYC pour le vendeur ou l'agent de conformité habilité.
 */
export interface KycSubmissionView {
  id: string;
  sellerId: string;
  version: number;
  status: KycStatus;
  accountType: SellerAccountType;
  fullName: string;
  documentType: KycDocumentType;
  documentNumberMasked: string;
  issuingCountry: string;
  businessName: string | null;
  registrationNumber: string | null;
  submittedAt: string | null;
  reviewedAt: string | null;
  decisionReason: string | null;
  lastAiOutcome: AiVerificationOutcome | null;
  documents: KycDocumentSummary[];
  aiChecks: KycAiCheckSummary[];
  createdAt: string;
  updatedAt: string;
}
