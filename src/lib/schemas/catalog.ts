import { z } from 'zod';

export const productQuerySchema = z.object({
  q: z.string().trim().optional(),
  category: z.string().trim().optional(),
  subcategory: z.string().trim().optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  sort: z.enum(['newest', 'popular', 'price_asc', 'price_desc', 'rating']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(20),
});

export const categorySchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  description: z.string().nullable(),
  image_url: z.string().nullable(),
  parent_id: z.string().uuid().nullable(),
  sort_order: z.number().int(),
  is_active: z.boolean(),
  created_at: z.string(),
});

export const productCardSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  price: z.number(),
  discount_price: z.number().nullable(),
  thumbnail_url: z.string().nullable(),
  seller_id: z.string().uuid(),
  seller_name: z.string(),
  seller_slug: z.string(),
  category_name: z.string(),
  category_slug: z.string(),
  rating_avg: z.number().nullable(),
  reviews_count: z.number().int(),
  sales_count: z.number().int(),
  is_featured: z.boolean(),
  created_at: z.string(),
});

export type ProductQuery = z.infer<typeof productQuerySchema>;
export type Category = z.infer<typeof categorySchema>;
export type ProductCard = z.infer<typeof productCardSchema>;