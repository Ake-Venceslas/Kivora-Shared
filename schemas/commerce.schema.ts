import { z } from 'zod';
import { OrderStatus, PaymentProvider, WithdrawalStatus } from '../constants/statuses';
import { PaginationQuerySchema } from './common.schema';

export const AddToCartSchema = z.object({
  variantId: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(50),
});

export const UpdateCartItemSchema = z.object({
  quantity: z.coerce.number().int().min(0).max(50),
});

export const ShippingAddressSnapshotSchema = z.object({
  recipientName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(24),
  countryCode: z.string().trim().toUpperCase().length(2),
  city: z.string().trim().min(2).max(80),
  district: z.string().trim().min(2).max(120).optional(),
  addressLine: z.string().trim().min(4).max(240),
  landmark: z.string().trim().max(160).optional(),
});

export const CreateOrderFromCartSchema = z.object({
  storeId: z.string().min(1).optional(),
  shippingAddress: ShippingAddressSnapshotSchema,
  shippingFeeMinor: z.coerce.number().int().min(0).default(0),
});

export const UpdateOrderStatusSchema = z.object({
  status: z.enum([OrderStatus.PREPARING, OrderStatus.SHIPPED, OrderStatus.DELIVERED, OrderStatus.CANCELLED]),
  reason: z.string().trim().min(3).max(500).optional(),
});

export const InitiatePaymentSchema = z.object({
  orderId: z.string().min(1),
  provider: z.nativeEnum(PaymentProvider),
  customerPhone: z.string().trim().min(7).max(24).optional(),
  returnUrl: z.string().url().optional(),
});

export const FeeRuleUpsertSchema = z.object({
  countryCode: z.string().trim().toUpperCase().length(2),
  currency: z.string().trim().toUpperCase().length(3).default('XAF'),
  provider: z.nativeEnum(PaymentProvider).optional(),
  categoryId: z.string().min(1).optional(),
  platformFeeBps: z.coerce.number().int().min(0).max(5000),
  paymentFeeBps: z.coerce.number().int().min(0).max(2000),
  fixedFeeMinor: z.coerce.number().int().min(0).default(0),
});

export const RequestWithdrawalSchema = z.object({
  amountMinor: z.coerce.number().int().min(1000, 'Montant minimum de retrait : 1000 unités'),
  payoutMethod: z.enum(['MOBILE_MONEY_MTN', 'MOBILE_MONEY_ORANGE', 'BANK_TRANSFER']),
  accountIdentifier: z.string().trim().min(5).max(80),
  accountHolderName: z.string().trim().min(2).max(120),
});

export const ReviewWithdrawalSchema = z.object({
  decision: z.enum([
    WithdrawalStatus.APPROVED,
    WithdrawalStatus.COMPLETED,
    WithdrawalStatus.REJECTED,
  ]),
  providerReference: z.string().trim().min(3).max(120).optional(),
  rejectionReason: z.string().trim().min(5).max(500).optional(),
});

export const LedgerQuerySchema = PaginationQuerySchema.extend({
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
});

export type AddToCartInput = z.infer<typeof AddToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof UpdateCartItemSchema>;
export type CreateOrderFromCartInput = z.infer<typeof CreateOrderFromCartSchema>;
export type UpdateOrderStatusInput = z.infer<typeof UpdateOrderStatusSchema>;
export type InitiatePaymentInput = z.infer<typeof InitiatePaymentSchema>;
export type FeeRuleUpsertInput = z.infer<typeof FeeRuleUpsertSchema>;
export type RequestWithdrawalInput = z.infer<typeof RequestWithdrawalSchema>;
export type ReviewWithdrawalInput = z.infer<typeof ReviewWithdrawalSchema>;
export type LedgerQuery = z.infer<typeof LedgerQuerySchema>;
