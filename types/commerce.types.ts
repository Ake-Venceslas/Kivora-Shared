import {
  LedgerDirection,
  LedgerEntryType,
  OrderStatus,
  PaymentProvider,
  PaymentStatus,
  WithdrawalStatus,
} from '../constants/statuses';

export interface CartItemView {
  id: string;
  variantId: string;
  productId: string;
  productSlug: string;
  productTitle: string;
  variantTitle: string;
  sku: string;
  storeId: string;
  quantity: number;
  unitPriceMinor: number;
  lineTotalMinor: number;
  availableStock: number;
  currency: string;
}

export interface CartSummaryView {
  cartId: string;
  currency: string;
  items: CartItemView[];
  totalItems: number;
  subtotalMinor: number;
}

export interface OrderItemSnapshotView {
  id: string;
  productId: string;
  variantId: string;
  productTitleSnapshot: string;
  variantTitleSnapshot: string;
  skuSnapshot: string;
  quantity: number;
  unitPriceMinor: number;
  lineTotalMinor: number;
}

export interface OrderView {
  id: string;
  orderNumber: string;
  buyerId: string;
  storeId: string;
  sellerId: string;
  status: OrderStatus;
  currency: string;
  subtotalMinor: number;
  shippingFeeMinor: number;
  platformFeeMinor: number;
  providerFeeMinor: number;
  sellerNetMinor: number;
  totalMinor: number;
  shippingAddressSnapshot: Record<string, unknown>;
  reservationExpiresAt: string | null;
  paidAt: string | null;
  items: OrderItemSnapshotView[];
  createdAt: string;
}

export interface PaymentIntentView {
  paymentId: string;
  orderId: string;
  provider: PaymentProvider;
  status: PaymentStatus;
  currency: string;
  amountMinor: number;
  platformFeeMinor: number;
  providerFeeMinor: number;
  sellerNetMinor: number;
  idempotencyKey: string;
  providerReference: string | null;
  checkoutUrl: string | null;
  expiresAt: string | null;
}

export interface WalletBalanceView {
  walletId: string;
  sellerId: string;
  currency: string;
  availableMinor: number;
  pendingEscrowMinor: number;
  totalWithdrawnMinor: number;
  grossGmvMinor: number;
  platformFeesMinor: number;
  providerFeesMinor: number;
  estimatedNetProfitMinor: number;
}

export interface LedgerEntryView {
  id: string;
  entryType: LedgerEntryType;
  direction: LedgerDirection;
  amountMinor: number;
  currency: string;
  isAvailableNow: boolean;
  orderId: string | null;
  paymentId: string | null;
  withdrawalId: string | null;
  compensatesEntryId: string | null;
  description: string;
  createdAt: string;
}

export interface WithdrawalView {
  id: string;
  sellerId: string;
  status: WithdrawalStatus;
  currency: string;
  amountMinor: number;
  payoutMethod: string;
  providerReference: string | null;
  rejectionReason: string | null;
  createdAt: string;
}
