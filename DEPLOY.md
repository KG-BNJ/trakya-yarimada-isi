# Vercel Deploy Rehberi

## 1. Vercel'e giriş (bir kez)

Proje klasöründe PowerShell açın:

```powershell
cd "c:\Users\eabay\OneDrive\Masaüstü\yarımadaısı"
npx vercel login
```

Tarayıcıda Vercel hesabınızla giriş yapın.

## 2. Canlıya deploy

```powershell
npx vercel --prod
```

İlk seferde proje adı sorulursa Enter ile varsayılanı kabul edebilirsiniz.

Deploy bitince terminalde **Production** URL görünür (ör. `https://trakya-yarimada-isi.vercel.app`).

## 3. Ortam değişkenleri (zorunlu)

[Vercel Dashboard](https://vercel.com/dashboard) → Projeniz → **Settings** → **Environment Variables**

| Değişken | Değer | Ortam |
|----------|--------|--------|
| `ADMIN_PASSWORD` | Güçlü bir şifre | Production, Preview, Development |

Kaydettikten sonra **Deployments** → son deploy → **⋯** → **Redeploy**.

## 4. Redis (randevu verileri — zorunlu)

Vercel'de dosya sistemi kalıcı değildir; randevular **Upstash Redis** ile saklanır.

1. Dashboard → Projeniz → **Storage** (veya **Integrations**)
2. **Create Database** → **Redis** (Upstash)
3. Projeye bağlayın — `UPSTASH_REDIS_REST_URL` ve `UPSTASH_REDIS_REST_TOKEN` otomatik eklenir
4. Projeyi **Redeploy** edin

## 5. Kontrol

- Ana site: `https://SIZIN-URL.vercel.app`
- Admin: `https://SIZIN-URL.vercel.app/admin`

---

**Alternatif:** GitHub'a yükleyip [vercel.com/new](https://vercel.com/new) üzerinden "Import Repository" ile de bağlayabilirsiniz.
