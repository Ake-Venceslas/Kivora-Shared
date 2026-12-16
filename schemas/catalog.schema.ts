import { z } from 'zod';
import { ProductCondition, ProductStatus } from '../constants/statuses';
import { PaginationQuerySchema } from './common.schema';

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const CreateCategorySchema = z.object({
  parentId: z.string().min(1).optional(),
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().toLowerCase().min(2).max(80).regex(slugRegex).optional(),
  description: z.string().trim().max(500).optional(),
  sortOrder: z.coerce.number().int().min(0).max(10000).default(0),
});

export const UpdateCategorySchema = CreateCategorySchema.partial().extend({
  isActive: z.boolean().optional(),
});

export const CreateCategoryAttributeSchema = z.object({
  key: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]{2,40}$/),
  label: z.string().trim().min(2).max(80),
  dataType: z.enum(['STRING', 'NUMBER', 'BOOLEAN', 'SELECT']).default('STRING'),
  isFilterable: z.boolean().default(true),
  isRequired: z.boolean().default(false),
  allowedValues: z.array(z.string().trim().min(1).max(60)).max(50).default([]),
});

export const CreateBrandSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().toLowerCase().min(2).max(80).regex(slugRegex).optional(),
});

export const CreateVariantSchema = z.object({
  sku: z.string().trim().min(3).max(64).optional(),
  title: z.string().trim().min(1).max(100),
  size: z.string().trim().max(40).optional(),
  color: z.string().trim().max(40).optional(),
  condition: z.nativeEnum(ProductCondition).optional(),
  priceMinor: z.coerce.number().int().min(100, 'Prix minimum 100 unités mineures'),
  stockQuantity: z.coerce.number().int().min(0, 'Le stock ne peut jamais être négatif'),
  attributes: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
});

export const UpdateVariantSchema = CreateVariantSchema.partial().extend({
  isActive: z.boolean().optional(),
});

export const CreateProductSchema = z.object({
  categoryId: z.string().min(1),
  brandId: z.string().min(1).optional(),
  title: z.string().trim().min(3).max(160),
  slug: z.string().trim().toLowerCase().min(3).max(160).regex(slugRegex).optional(),
  description: z.string().trim().min(10).max(10000),
  condition: z.nativeEnum(ProductCondition).default(ProductCondition.NEW),
  currency: z.string().trim().toUpperCase().length(3).default('XAF'),
  basePriceMinor: z.coerce.number().int().min(100),
  attributes: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
  variants: z.array(CreateVariantSchema).min(1, 'Au moins une variante produit est requise').max(50),
});

export const UpdateProductSchema = z.object({
  categoryId: z.string().min(1).optional(),
  brandId: z.string().min(1).nullable().optional(),
  title: z.string().trim().min(3).max(160).optional(),
  description: z.string().trim().min(10).max(10000).optional(),
  condition: z.nativeEnum(ProductCondition).optional(),
  status: z.nativeEnum(ProductStatus).optional(),
  basePriceMinor: z.coerce.number().int().min(100).optional(),
  attributes: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
});

export const CatalogSearchQuerySchema = PaginationQuerySchema.extend({
  q: z.string().trim().max(120).optional(),
  categoryId: z.string().min(1).optional(),
  brandId: z.string().min(1).optional(),
  storeId: z.string().min(1).optional(),
  countryCode: z.string().trim().toUpperCase().length(2).optional(),
  condition: z.nativeEnum(ProductCondition).optional(),
  minPriceMinor: z.coerce.number().int().min(0).optional(),
  maxPriceMinor: z.coerce.number().int().min(0).optional(),
  inStockOnly: z.coerce.boolean().optional(),
  sort: z.enum(['relevance', 'price_asc', 'price_desc', 'newest']).default('relevance'),
});

export type CreateCategoryInput = z.infer<typeof CreateCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof UpdateCategorySchema>;
export type CreateCategoryAttributeInput = z.infer<typeof CreateCategoryAttributeSchema>;
export type CreateBrandInput = z.infer<typeof CreateBrandSchema>;
export type CreateVariantInput = z.infer<typeof CreateVariantSchema>;
export type UpdateVariantInput = z.infer<typeof UpdateVariantSchema>;
export type CreateProductInput = z.infer<typeof CreateProductSchema>;
export type UpdateProductInput = z.infer<typeof UpdateProductSchema>;
export type CatalogSearchQuery = z.infer<typeof CatalogSearchQuerySchema>;
