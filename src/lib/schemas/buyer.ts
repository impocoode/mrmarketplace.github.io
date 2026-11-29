import { z } from 'zod';

export const addToCartSchema = z.object({
  productId: z.string().uuid('Produk tidak valid.'),
  quantity: z.coerce.number().min(1, 'Kuantitas minimal 1.').max(99, 'Kuantitas maksimal 99.').default(1),
});

export const updateCartItemSchema = z.object({
  cartItemId: z.string().uuid('Item keranjang tidak valid.'),
  quantity: z.coerce.number().min(1, 'Kuantitas minimal 1.').max(99, 'Kuantitas maksimal 99.'),
});

export const wishlistSchema = z.object({
  productId: z.string().uuid('Produk tidak valid.'),
});

export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;
export type WishlistInput = z.infer<typeof wishlistSchema>;
