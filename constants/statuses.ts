/**
 * Statuts du workflow KYC vendeur (Section 8.1).
 */
export enum KycStatus {
  PENDING = 'PENDING',
  UNDER_REVIEW = 'UNDER_REVIEW',
  ADDITIONAL_INFO_REQUIRED = 'ADDITIONAL_INFO_REQUIRED',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  SUSPENDED = 'SUSPENDED',
}

/**
 * Résultats possibles de l'assistance IA sur un dossier KYC (Section 8.2).
 * Règle métier : aucun de ces statuts ne constitue à lui seul une preuve ou un rejet définitif.
 */
export enum AiVerificationOutcome {
  PASS = 'PASS',
  FLAGGED = 'FLAGGED',
  INCONCLUSIVE = 'INCONCLUSIVE',
  ERROR = 'ERROR',
}

/**
 * États d'une commande côté serveur (Section 6.5 & 11).
 */
export enum OrderStatus {
  PENDING_PAYMENT = 'PENDING_PAYMENT',
  PAID = 'PAID',
  PREPARING = 'PREPARING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  DISPUTED = 'DISPUTED',
}

/**
 * Statuts du parcours exceptionnel de récupération 2FA (Section 9.2).
 */
export enum RecoveryStatus {
  INITIATED = 'INITIATED',
  HISTORICAL_VERIFIED = 'HISTORICAL_VERIFIED',
  EVIDENCE_SUBMITTED = 'EVIDENCE_SUBMITTED',
  PENDING_PRIMARY_APPROVAL = 'PENDING_PRIMARY_APPROVAL',
  PENDING_SECONDARY_APPROVAL = 'PENDING_SECONDARY_APPROVAL',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
}

export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

/**
 * Type de compte vendeur (individuel ou entreprise enregistrée).
 */
export enum SellerAccountType {
  INDIVIDUAL = 'INDIVIDUAL',
  COMPANY = 'COMPANY',
}

/**
 * Types de pièces justificatives acceptées dans le pipeline KYC privé.
 */
export enum KycDocumentType {
  NATIONAL_ID_FRONT = 'NATIONAL_ID_FRONT',
  NATIONAL_ID_BACK = 'NATIONAL_ID_BACK',
  PASSPORT = 'PASSPORT',
  SELFIE_WITH_ID = 'SELFIE_WITH_ID',
  BUSINESS_REGISTRATION = 'BUSINESS_REGISTRATION',
  TAX_CERTIFICATE = 'TAX_CERTIFICATE',
  PROOF_OF_ADDRESS = 'PROOF_OF_ADDRESS',
}

/**
 * Résultat du scan antivirus ClamAV (pompelmi) avant écriture S3.
 */
export enum AntivirusScanStatus {
  PENDING = 'PENDING',
  CLEAN = 'CLEAN',
  MALICIOUS = 'MALICIOUS',
  ERROR = 'ERROR',
  SKIPPED_DEV = 'SKIPPED_DEV',
}

/**
 * Noms canoniques des files BullMQ partagés entre l'API et le Worker Render.
 */
export enum QueueNames {
  KYC_AI_VERIFICATION = 'kyc-ai-verification',
  SEARCH_INDEXING = 'search-indexing',
  NOTIFICATIONS = 'notifications',
}

export enum ShipmentStatus {
  PENDING = 'PENDING',
  PICKED_UP = 'PICKED_UP',
  IN_TRANSIT = 'IN_TRANSIT',
  READY_FOR_PICKUP = 'READY_FOR_PICKUP',
  DELIVERED = 'DELIVERED',
  FAILED_ATTEMPT = 'FAILED_ATTEMPT',
  RETURNED = 'RETURNED',
}

export enum ShippingCarrierCode {
  KIVORA_EXPRESS_CM = 'KIVORA_EXPRESS_CM',
  CAMPOST = 'CAMPOST',
  DHL_CM = 'DHL_CM',
  PICKUP_POINT = 'PICKUP_POINT',
}

export enum NotificationChannel {
  IN_APP = 'IN_APP',
  EMAIL = 'EMAIL',
  PUSH = 'PUSH',
  SMS = 'SMS',
}

export enum NotificationDeliveryStatus {
  PENDING = 'PENDING',
  SENT = 'SENT',
  FAILED = 'FAILED',
  SKIPPED = 'SKIPPED',
}

export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  WAITING_CUSTOMER = 'WAITING_CUSTOMER',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
}

export enum DisputeStatus {
  OPEN = 'OPEN',
  UNDER_REVIEW = 'UNDER_REVIEW',
  RESOLVED_REFUND_BUYER = 'RESOLVED_REFUND_BUYER',
  RESOLVED_RELEASE_SELLER = 'RESOLVED_RELEASE_SELLER',
  REJECTED = 'REJECTED',
}

export enum PromotionDiscountType {
  PERCENTAGE = 'PERCENTAGE',
  FIXED_MINOR = 'FIXED_MINOR',
}

export enum LegalDocumentType {
  CGU = 'CGU',
  CGV = 'CGV',
  PRIVACY_POLICY = 'PRIVACY_POLICY',
  SELLER_TERMS = 'SELLER_TERMS',
  PROHIBITED_ITEMS_POLICY = 'PROHIBITED_ITEMS_POLICY',
}

export enum ProductStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export enum ProductCondition {
  NEW = 'NEW',
  LIKE_NEW = 'LIKE_NEW',
  USED = 'USED',
  REFURBISHED = 'REFURBISHED',
}

export enum StockReservationStatus {
  ACTIVE = 'ACTIVE',
  COMMITTED = 'COMMITTED',
  RELEASED = 'RELEASED',
  EXPIRED = 'EXPIRED',
}

export enum PaymentProvider {
  LBPAY = 'LBPAY',
  PAYUNIT = 'PAYUNIT',
}

export enum PaymentStatus {
  INITIATED = 'INITIATED',
  PENDING = 'PENDING',
  SUCCEEDED = 'SUCCEEDED',
  FAILED = 'FAILED',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  DISPUTED = 'DISPUTED',
}

export enum LedgerDirection {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
}

export enum LedgerEntryType {
  ORDER_CREDIT = 'ORDER_CREDIT',
  COMMISSION_DEBIT = 'COMMISSION_DEBIT',
  PROVIDER_FEE_DEBIT = 'PROVIDER_FEE_DEBIT',
  ESCROW_HOLD = 'ESCROW_HOLD',
  ESCROW_RELEASE = 'ESCROW_RELEASE',
  WITHDRAWAL_DEBIT = 'WITHDRAWAL_DEBIT',
  WITHDRAWAL_REVERSAL_CREDIT = 'WITHDRAWAL_REVERSAL_CREDIT',
  REFUND_DEBIT = 'REFUND_DEBIT',
  DISPUTE_HOLD = 'DISPUTE_HOLD',
  DISPUTE_RELEASE = 'DISPUTE_RELEASE',
  ADJUSTMENT_CREDIT = 'ADJUSTMENT_CREDIT',
  ADJUSTMENT_DEBIT = 'ADJUSTMENT_DEBIT',
}

export enum WithdrawalStatus {
  REQUESTED = 'REQUESTED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REJECTED = 'REJECTED',
}
