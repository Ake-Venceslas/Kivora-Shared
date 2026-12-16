import { ProductCondition, ProductStatus } from '../constants/statuses';

export interface CategoryAttributeView {
  id: string;
  key: string;
  label: string;
  dataType: string;
  isFilterable: boolean;
  isRequired: boolean;
  allowedValues: string[];
}

export interface CategoryView {
  id: string;
  parentId: string | null;
  slug: string;
  name: string;
  description: string | null;
  isActive: boolean;
  sortOrder: number;
  attributes?: CategoryAttributeView[];
}

export interface BrandView {
  id: string;
  slug: string;
  name: string;
  logoUrl: string | null;
  isVerified: boolean;
}

export interface ProductMediaView {
  id: string;
  publicUrl: string;
  width: number;
  height: number;
  mimeType: string;
  sortOrder: number;
  isPrimary: boolean;
}

export interface ProductVariantView {
  id: string;
  sku: string;
  title: string;
  size: string | null;
  color: string | null;
  condition: ProductCondition | null;
  priceMinor: number;
  availableStock: number;
  isActive: boolean;
}

export interface ProductPublicView {
  id: string;
  storeId: string;
  categoryId: string;
  brandId: string | null;
  slug: string;
  title: string;
  description: string;
  condition: ProductCondition;
  status: ProductStatus;
  currency: string;
  basePriceMinor: number;
  attributes: Record<string, unknown> | null;
  variants: ProductVariantView[];
  media: ProductMediaView[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductSearchDocument {
  id: string;
  slug: string;
  title: string;
  description: string;
  storeId: string;
  storeName: string;
  storeVerified: boolean;
  categoryId: string;
  categorySlug: string;
  brandId: string | null;
  brandName: string | null;
  countryCode: string;
  currency: string;
  condition: ProductCondition;
  minPriceMinor: number;
  maxPriceMinor: number;
  totalAvailableStock: number;
  status: ProductStatus;
  primaryImageUrl: string | null;
  updatedAtUnix: number;
}
