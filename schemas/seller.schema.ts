import { z } from 'zod';
import { SellerAccountType } from '../constants/statuses';
import { PaginationQuerySchema } from './common.schema';

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Activation du rôle vendeur sur le compte utilisateur unique KIVORA.
 */
export const ActivateSellerSchema = z.object({
  accountType: z.nativeEnum(SellerAccountType).default(SellerAccountType.INDIVIDUAL),
  countryCode: z
    .string()
    .trim()
    .toUpperCase()
    .length(2, 'Code pays ISO à 2 lettres requis')
    .optional(),
  acceptSellerTerms: z.literal(true, {
    message: 'Vous devez accepter les conditions vendeur KIVORA.',
  }),
});

/**
 * Création de la vitrine publique d'un vendeur (données publiques strictement isolées du KYC).
 */
export const CreateStoreSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Le nom de la boutique doit contenir au moins 3 caractères')
    .max(80, 'Le nom de la boutique ne peut dépasser 80 caractères'),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(3)
    .max(60)
    .regex(slugRegex, 'Slug invalide (lettres minuscules, chiffres et tirets uniquement)')
    .optional(),
  description: z.string().trim().max(2000).optional(),
  countryCode: z.string().trim().toUpperCase().length(2).optional(),
  city: z.string().trim().min(2).max(80).optional(),
  publicSupportEmail: z.string().trim().email().optional(),
  publicSupportPhone: z.string().trim().min(7).max(20).optional(),
});

/**
 * Mise à jour des informations publiques de la boutique.
 */
export const UpdateStoreSchema = CreateStoreSchema.partial();

/**
 * Filtres publics de recherche et listing des boutiques.
 */
export const PublicStoreQuerySchema = PaginationQuerySchema.extend({
  search: z.string().trim().min(1).max(80).optional(),
  countryCode: z.string().trim().toUpperCase().length(2).optional(),
  verifiedOnly: z.coerce.boolean().optional(),
});

export type ActivateSellerInput = z.infer<typeof ActivateSellerSchema>;
export type CreateStoreInput = z.infer<typeof CreateStoreSchema>;
export type UpdateStoreInput = z.infer<typeof UpdateStoreSchema>;
export type PublicStoreQuery = z.infer<typeof PublicStoreQuerySchema>;
