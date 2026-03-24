import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Geçerli bir e-posta giriniz"),
  password: z.string().min(6, "Şifre en az 6 karakter olmalı")
});

export const registerSchema = loginSchema.extend({
  fullName: z.string().min(2, "Ad soyad zorunludur"),
  phone: z.string().min(10, "Telefon numarası zorunludur")
});
