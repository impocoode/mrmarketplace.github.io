import { z } from 'zod';

export const signInSchema = z.object({
  email: z.string().trim().email('Masukkan alamat email yang valid.').max(254),
  password: z.string().min(8, 'Kata sandi minimal 8 karakter.').max(128),
});

export const signUpSchema = signInSchema.extend({
  fullName: z.string().trim().min(2, 'Nama minimal 2 karakter.').max(100),
});

export type AuthActionState = { error?: string; success?: string };
