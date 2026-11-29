import { createSupabaseServerClient } from '@/lib/supabase/server';

export type AppRole = 'buyer' | 'seller' | 'admin' | 'super_admin';

export async function getCurrentUser() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return null;
  return { supabase, user };
}

export async function userHasRole(userId: string, role: AppRole): Promise<boolean> {
  const context = await getCurrentUser();
  if (!context || context.user.id !== userId) return false;
  const { data, error } = await context.supabase.from('user_roles').select('role').eq('user_id', userId).eq('role', role).maybeSingle();
  return !error && Boolean(data);
}

export async function requireRole(role: AppRole) {
  const context = await getCurrentUser();
  if (!context) return { ok: false as const, reason: 'unauthenticated' as const };
  const { data, error } = await context.supabase.from('user_roles').select('role').eq('user_id', context.user.id).eq('role', role).maybeSingle();
  if (error || !data) return { ok: false as const, reason: 'forbidden' as const };
  return { ok: true as const, ...context };
}
