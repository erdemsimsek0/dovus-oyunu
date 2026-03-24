# Randevu360 - Multi-tenant Randevu Platformu (MVP)

Randevu360; Türkiye odaklı berber, güzellik salonu, nail stüdyo, klinik ve benzeri işletmeler için çok kiracılı randevu SaaS MVP uygulamasıdır.

## Teknoloji Yığını
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui yaklaşımıyla yeniden kullanılabilir UI primitive bileşenleri
- Supabase (Postgres/Auth/Storage)
- React Hook Form + Zod
- Server Actions + API Routes

## Klasör Yapısı

```txt
app/
  (public)/                # Ana sayfa, listeleme, işletme detay, booking flow
  (auth)/                  # giriş, kayıt, şifre sıfırlama
  (customer)/              # müşteri paneli
  (business)/              # işletme paneli + onboarding
  (admin)/                 # süper admin paneli
  api/                     # availability ve booking uçları
components/
  shared/
  forms/
  dashboard/
  ui/
lib/
  db/                      # demo query + supabase client
  auth/                    # auth guard/session helpers
  booking/                 # slot üretimi + çakışma önleme
  validations/             # zod şemaları
  utils/                   # currency, cn, datetime
supabase/
  migrations/              # şema + RLS politikaları
  seed/                    # demo veriler
types/
  database.ts              # typed modeller
```

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. `.env.local` oluşturun:
```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

3. Supabase migration + seed çalıştırın:
```bash
supabase db reset
# veya
supabase migration up
psql "$SUPABASE_DB_URL" -f supabase/seed/seed.sql
```

4. Geliştirme sunucusu:
```bash
npm run dev
```

## İş Kuralları ve MVP Notları
- Slug benzersizliği `businesses.slug unique` ile sağlandı.
- Double-booking önlemi `lib/booking/booking-service.ts` içinde transactional kontrole uygun şekilde in-memory conflict check ile örneklendi.
- Slot üretimi; çalışma saatleri/öğle blokları/randevu çakışmaları ve buffer süresi göz önüne alınarak `generateAvailableSlots` fonksiyonu ile yapılır.
- RLS politikaları tenant izolasyonuna göre owner/staff/customer/super_admin erişimlerini sınırlar.
- UI metinleri varsayılan olarak Türkçedir; para birimi TRY formatlayıcı ile gösterilir.

## MVP Ekranları
- Public marketplace: Home, işletme listesi, işletme detay
- Booking flow: randevu adımları + onay
- Auth: giriş/kayıt/şifre akışı
- Müşteri paneli: randevular/profil
- İşletme paneli: dashboard, takvim, hizmetler, personel, müşteriler, yorumlar, kuponlar, raporlar, ayarlar, abonelik, onboarding
- Süper admin paneli: dashboard, işletmeler, abonelikler, destek, metrikler

## Geliştirme Önerileri (Production hardening)
- Supabase Auth entegrasyonunu middleware ile tamamlayın.
- Booking transaction için Postgres function + advisory lock + exclusion constraint kullanın.
- SMS/WhatsApp sağlayıcı entegrasyonu ekleyin.
- Ödeme/depozito için Iyzico/PayTR adapter yapısı ekleyin.
- Gerçek dashboard tabloları için server-side pagination ve cache policy (revalidate/tag invalidation) uygulayın.

## Vercel 404 (NOT_FOUND) Notu
Eğer deploy başarılı görünüp kök URL'de (`/`) Vercel `404: NOT_FOUND` görüyorsanız:
- Bu projede kök rota artık `app/page.tsx` ile `/anasayfa` adresine yönlendirilir.
- Vercel Project Settings içinde **Root Directory** doğru repo klasörünü işaret etmeli.
- Domain doğru deployment'a bağlı olmalı (Preview yerine Production domain kontrol edin).
