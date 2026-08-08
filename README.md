# Trakya Yarımada Isı — Web Sitesi

Doğalgaz ve kombi hizmetleri için randevu/iletişim sistemi ve admin paneli içeren kurumsal web sitesi.

## Özellikler

- **Ana sayfa:** Hakkımızda, Galeri, Yaptıklarımız, Neden bizi tercih etmelisiniz, İletişim/Randevu formu
- **Randevu sistemi:** Müşteri bilgileri (ad, soyad, telefon, konum, hizmet türü, tarih, mesaj)
- **Admin paneli:** `/admin` — talepleri görüntüleme, durum güncelleme (beklemede / onaylandı / reddedildi)

## Kurulum

```bash
npm install
cp .env.example .env.local
# .env.local içinde ADMIN_PASSWORD değerini değiştirin
npm run dev
```

Site: [http://localhost:3000](http://localhost:3000)  
Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

Varsayılan admin şifresi (`.env` yoksa): `admin123` — **üretimde mutlaka değiştirin.**

## Veri

- **Yerel:** `data/requests.json`
- **Vercel:** [Upstash Redis](https://vercel.com/marketplace?category=storage&search=redis) (Storage → Redis ekleyin)

## Vercel deploy

```bash
npx vercel
```

Vercel Dashboard → Project → Settings → Environment Variables: `ADMIN_PASSWORD` ekleyin.  
Storage → Create Database → **KV** bağlayın (randevu verileri için zorunlu).

## Sonraki adımlar

- Fiyat listesi sayfası
- Gerçek galeri fotoğrafları
- Telefon, e-posta ve adres bilgilerini güncelleme
