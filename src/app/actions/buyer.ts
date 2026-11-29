'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { addToCartSchema, updateCartItemSchema, wishlistSchema } from '@/lib/schemas/buyer';
import { revalidatePath } from 'next/cache';

type BuyerActionState = { error?: string; success?: string };

async function requireBuyer() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: 'Layanan belum tersedia. Konfigurasikan Supabase terlebih dahulu.' as const, supabase: null as const };
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { error: 'Anda harus masuk terlebih dahulu.' as const, supabase: null as const };
  return { error: null as const, supabase, user };
}

export async function addToCartAction(_prev: unknown, formData: FormData): Promise<BuyerActionState> {
  const parsed = addToCartSchema.safeParse({
    productId: formData.get('productId'),
    quantity: formData.get('quantity'),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Data tidak valid.' };

  const result = await requireBuyer();
  if (result.error) return { error: result.error };
  const { supabase, user } = result;

  const { data: existing } = await supabase
    .from('cart_items')
    .select('id, quantity')
    .eq('user_id', user.id)
    .eq('product_id', parsed.data.productId)
    .single();

  if (existing) {
    await supabase
      .from('cart_items')
      .update({ quantity: existing.quantity + parsed.data.quantity })
      .eq('id', existing.id);
  } else {
    await supabase.from('cart_items').insert({
      user_id: user.id,
      product_id: parsed.data.productId,
      quantity: parsed.data.quantity,
    });
  }

  revalidatePath('/akun/keranjang');
  return { success: 'Produk ditambahkan ke keranjang.' };
}

export async function updateCartItemAction(_prev: unknown, formData: FormData): Promise<BuyerActionState> {
  const parsed = updateCartItemSchema.safeParse({
    cartItemId: formData.get('cartItemId'),
    quantity: formData.get('quantity'),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Data tidak valid.' };

  const result = await requireBuyer();
  if (result.error) return { error: result.error };
  const { supabase, user } = result;

  await supabase
    .from('cart_items')
    .update({ quantity: parsed.data.quantity })
    .eq('id', parsed.data.cartItemId)
    .eq('user_id', user.id);

  revalidatePath('/akun/keranjang');
  return { success: 'Kuantitas diperbarui.' };
}

export async function removeFromCartAction(formData: FormData): Promise<BuyerActionState> {
  const cartItemId = formData.get('cartItemId') as string;
  if (!cartItemId) return { error: 'Item keranjang tidak valid.' };

  const result = await requireBuyer();
  if (result.error) return { error: result.error };
  const { supabase, user } = result;

  await supabase
    .from('cart_items')
    .delete()
    .eq('id', cartItemId)
    .eq('user_id', user.id);

  revalidatePath('/akun/keranjang');
  return { success: 'Produk dihapus dari keranjang.' };
}

export async function toggleWishlistAction(_prev: unknown, formData: FormData): Promise<BuyerActionState> {
  const parsed = wishlistSchema.safeParse({ productId: formData.get('productId') });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Produk tidak valid.' };

  const result = await requireBuyer();
  if (result.error) return { error: result.error };
  const { supabase, user } = result;

  const { data: existing } = await supabase
    .from('wishlists')
    .select('id')
    .eq('user_id', user.id)
    .eq('product_id', parsed.data.productId)
    .single();

  if (existing) {
    await supabase.from('wishlists').delete().eq('id', existing.id).eq('user_id', user.id);
    return { success: 'Produk dihapus dari daftar favorit.' };
  }

  await supabase.from('wishlists').insert({
    user_id: user.id,
    product_id: parsed.data.productId,
  });
  return { success: 'Produk ditambahkan ke daftar favorit.' };
}

export async function getCartItems() {
  const result = await requireBuyer();
  if (result.error) return { items: [], total: 0, error: result.error };
  const { supabase, user } = result;

  const { data: items, error } = await supabase
    .from('cart_items')
    .select(`
      id,
      quantity,
      products (
        id,
        name,
        slug,
        price,
        discount_price,
        thumbnail_url,
        category_name
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) return { items: [], total: 0, error: error.message };

  const total = items?.reduce((sum, item) => {
    const product = item.products as any;
    const price = product.discount_price ?? product.price;
    return sum + price * item.quantity;
  }, 0) ?? 0;

  return { items: items ?? [], total, error: null };
}

export async function getWishlistItems() {
  const result = await requireBuyer();
  if (result.error) return { items: [], error: result.error };
  const { supabase, user } = result;

  const { data: items, error } = await supabase
    .from('wishlists')
    .select(`
      id,
      products (
        id,
        name,
        slug,
        price,
        discount_price,
        thumbnail_url,
        category_name,
        seller_name
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) return { items: [], error: error.message };
  return { items: items ?? [], error: null };
}

export async function getOrders() {
  const result = await requireBuyer();
  if (result.error) return { orders: [], error: result.error };
  const { supabase, user } = result;

  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      id,
      order_number,
      status,
      payment_status,
      total_amount,
      created_at,
      order_items (
        id,
        quantity,
        price_at_purchase,
        products (
          id,
          name,
          slug,
          thumbnail_url
        )
      )
    `)
    .eq('buyer_id', user.id)
    .order('created_at', { ascending: false });

  if (error) return { orders: [], error: error.message };
  return { orders: orders ?? [], error: null };
}

export async function getDownloads() {
  const result = await requireBuyer();
  if (result.error) return { downloads: [], error: result.error };
  const { supabase, user } = result;

  const { data: downloads, error } = await supabase
    .from('order_items')
    .select(`
      id,
      download_url,
      downloaded_at,
      orders (
        id,
        order_number,
        status,
        payment_status
      ),
      products (
        id,
        name,
        slug,
        file_url
      )
    `)
    .eq('orders.buyer_id', user.id)
    .order('created_at', { ascending: false });

  if (error) return { downloads: [], error: error.message };
  return { downloads: downloads ?? [], error: null };
}
