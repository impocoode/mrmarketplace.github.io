import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Nama minimal 2 karakter.').max(100),
  email: z.string().trim().email('Email tidak valid.').max(254),
  subject: z.string().min(1, 'Pilih subjek.'),
  message: z.string().trim().min(10, 'Pesan minimal 10 karakter.').max(5000),
});