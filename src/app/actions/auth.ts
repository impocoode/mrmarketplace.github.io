'use server';

import { redirect } from 'next/navigation';
import { signInSchema, signUpSchema, type AuthActionState } from '@/lib/schemas/auth';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function signInAction(_previous: unknown, formData: FormData): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({ email: formData.get('email'), password: formData.get('password') });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Periksa kembali data yang dimasukkan.' };
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: 'Autentikasi belum tersedia. Hubungkan project Supabase melalui environment server terlebih dahulu.' };
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: 'Email atau kata sandi tidak cocok, atau akun belum dapat masuk.' };
  redirect('/akun');
}

export async function signUpAction(_previous: unknown, formData: FormData): Promise<AuthActionState> {
  const parsed = signUpSchema.safeParse({ email: formData.get('email'), password: formData.get('password'), fullName: formData.get('fullName') });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Periksa kembali data yang dimasukkan.' };
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { error: 'Pendaftaran belum tersedia. Hubungkan project Supabase melalui environment server terlebih dahulu.' };
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: { data: { full_name: parsed.data.fullName }, emailRedirectTo: `${process.env.APP_URL ?? 'http://localhost:3000'}/auth/callback` },
  });
  if (error) return { error: 'Akun tidak dapat dibuat saat ini. Coba email lain atau periksa konfigurasi autentikasi.' };
  return { success: 'Tautan verifikasi telah diminta. Periksa email untuk melanjutkan.' };
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();
  if (supabase) await supabase.auth.signOut();
  redirect('/');
}
