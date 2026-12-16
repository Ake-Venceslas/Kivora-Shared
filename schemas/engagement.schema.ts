import { z } from 'zod';
import {
  DisputeStatus,
  LegalDocumentType,
  PromotionDiscountType,
  ShipmentStatus,
  ShippingCarrierCode,
  TicketStatus,
} from '../constants/statuses';

export const CreateShipmentSchema = z.object({
  orderId: z.string().min(1),
  carrierCode: z.nativeEnum(ShippingCarrierCode),
  pickupPointId: z.string().min(1).optional(),
  trackingNumber: z.string().trim().min(4).max(80).optional(),
});

export const UpdateShipmentTrackingSchema = z.object({
  status: z.nativeEnum(ShipmentStatus),
  location: z.string().trim().max(120).optional(),
  note: z.string().trim().max(400).optional(),
  recipientSignatureName: z.string().trim().max(120).optional(),
  proofOfDeliveryUrl: z.string().url().optional(),
});

export const CreateReviewSchema = z.object({
  orderId: z.string().min(1),
  productId: z.string().min(1),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(5).max(1500),
});

export const SellerReplyReviewSchema = z.object({
  reply: z.string().trim().min(2).max(1000),
});

export const StartConversationSchema = z.object({
  sellerId: z.string().min(1),
  productId: z.string().min(1).optional(),
  initialMessage: z.string().trim().min(1).max(2000),
});

export const SendMessageSchema = z.object({
  body: z.string().trim().min(1).max(2000),
});

export const RegisterPushSubscriptionSchema = z.object({
  endpoint: z.string().url(),
  p256dh: z.string().min(10),
  auth: z.string().min(6),
});

export const CreateSupportTicketSchema = z.object({
  orderId: z.string().min(1).optional(),
  subject: z.string().trim().min(4).max(160),
  category: z.enum(['ORDER', 'PAYMENT', 'KYC', 'TECHNICAL', 'ABUSE', 'OTHER']).default('OTHER'),
  message: z.string().trim().min(5).max(3000),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).default('MEDIUM'),
});

export const ReplySupportTicketSchema = z.object({
  message: z.string().trim().min(1).max(3000),
  isInternalNote: z.boolean().default(false),
  nextStatus: z.nativeEnum(TicketStatus).optional(),
});

export const OpenDisputeSchema = z.object({
  orderId: z.string().min(1),
  reason: z.string().trim().min(10).max(2000),
});

export const ResolveDisputeSchema = z.object({
  decision: z.enum([
    DisputeStatus.RESOLVED_REFUND_BUYER,
    DisputeStatus.RESOLVED_RELEASE_SELLER,
    DisputeStatus.REJECTED,
  ]),
  resolutionNote: z.string().trim().min(5).max(2000),
});

export const CreatePromotionSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9_-]{3,24}$/),
  discountType: z.nativeEnum(PromotionDiscountType),
  discountValue: z.coerce.number().int().min(1),
  maxDiscountMinor: z.coerce.number().int().min(1).optional(),
  minOrderMinor: z.coerce.number().int().min(0).default(0),
  maxRedemptions: z.coerce.number().int().min(1).optional(),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
});

export const ValidateCouponSchema = z.object({
  code: z.string().trim().toUpperCase().min(3).max(24),
  orderSubtotalMinor: z.coerce.number().int().min(0),
  storeId: z.string().min(1).optional(),
});

export const CreateMarketingLinkSchema = z.object({
  productId: z.string().min(1).optional(),
  storeId: z.string().min(1).optional(),
  targetPath: z.string().trim().min(1).max(200),
});

export const PublishLegalDocumentSchema = z.object({
  docType: z.nativeEnum(LegalDocumentType),
  version: z.string().trim().min(1).max(24),
  title: z.string().trim().min(3).max(160),
  contentMarkdown: z.string().trim().min(20),
});

export const AcceptLegalDocumentSchema = z.object({
  documentId: z.string().min(1),
});

export const SellerAssistantRequestSchema = z.object({
  productTitle: z.string().trim().min(2).max(160),
  categoryName: z.string().trim().min(2).max(80),
  condition: z.string().trim().min(2).max(40).default('NEW'),
  rawFeatures: z.string().trim().min(5).max(2000),
  targetLanguage: z.enum(['fr', 'en']).default('fr'),
});

export type CreateShipmentInput = z.infer<typeof CreateShipmentSchema>;
export type UpdateShipmentTrackingInput = z.infer<typeof UpdateShipmentTrackingSchema>;
export type CreateReviewInput = z.infer<typeof CreateReviewSchema>;
export type SellerReplyReviewInput = z.infer<typeof SellerReplyReviewSchema>;
export type StartConversationInput = z.infer<typeof StartConversationSchema>;
export type SendMessageInput = z.infer<typeof SendMessageSchema>;
export type RegisterPushSubscriptionInput = z.infer<typeof RegisterPushSubscriptionSchema>;
export type CreateSupportTicketInput = z.infer<typeof CreateSupportTicketSchema>;
export type ReplySupportTicketInput = z.infer<typeof ReplySupportTicketSchema>;
export type OpenDisputeInput = z.infer<typeof OpenDisputeSchema>;
export type ResolveDisputeInput = z.infer<typeof ResolveDisputeSchema>;
export type CreatePromotionInput = z.infer<typeof CreatePromotionSchema>;
export type ValidateCouponInput = z.infer<typeof ValidateCouponSchema>;
export type CreateMarketingLinkInput = z.infer<typeof CreateMarketingLinkSchema>;
export type PublishLegalDocumentInput = z.infer<typeof PublishLegalDocumentSchema>;
export type AcceptLegalDocumentInput = z.infer<typeof AcceptLegalDocumentSchema>;
export type SellerAssistantRequestInput = z.infer<typeof SellerAssistantRequestSchema>;
