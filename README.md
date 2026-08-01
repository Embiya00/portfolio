# Kişisel Portfolyo Sitesi

Saf HTML / CSS / JavaScript ile yazıldı. Derleme aracı (build tool) veya framework
gerektirmez — dosyaları bir sunucuya atman yeterli. 3D animasyon için **Three.js**
kullanıldı ve proje içine yerel olarak gömüldü (`js/vendor/`), yani sitenin çalışması
için dışarıdan hiçbir CDN'e ihtiyaç yok (Google Fonts hariç — istersen onu da kaldırabilirsin).

## 📁 Dosya yapısı

```
index.html              → Tüm sayfa içeriği ve yapısı
css/style.css            → Tüm görsel tasarım (renkler, tipografi, animasyonlar, responsive)
js/main.js                → Menü, "yazı yazma" efekti, kaydırınca beliren animasyonlar
js/three-scene.js         → Kapak bölümündeki dönen 3D "çekirdek" ve parçacık efekti
js/vendor/                → Three.js kütüphanesinin kendisi (yerel, CDN'siz)
assets/profile-placeholder.svg → Fotoğrafın yerine duran geçici görsel
assets/cv-placeholder.pdf      → "CV İndir" butonunun test edebileceğin geçici dosya
_headers                  → Netlify / Cloudflare Pages için ekstra güvenlik başlıkları
```

## ✏️ Neyi değiştirmen gerekiyor?

`index.html` içinde `🔧 DÜZENLE` yazan her yer bir yer tutucudur. Sırayla:

1. **İsim ve unvan** — `<h1 class="hero__name">` içindeki "Adınız Soyadınız"
2. **Kısa biyografi** — hero, hakkımda ve iletişim bölümlerindeki paragraflar
3. **Sosyal medya linkleri** — 3 yerde tekrar eden Instagram/LinkedIn/GitHub `href` değerleri
4. **CV dosyası** — kendi CV'ni PDF olarak `assets/` klasörüne koy (örn. `assets/cv.pdf`)
   ve `index.html` içindeki `href="assets/cv-placeholder.pdf"` satırlarını güncelle
5. **Fotoğraf** — kendi fotoğrafını `assets/` içine koy ve
   `src="assets/profile-placeholder.svg"` satırını `src="assets/profile.jpg"` gibi güncelle
   (kare/kareye yakın, en az 600×600px bir fotoğraf en iyi sonucu verir)
6. **E-posta** — iletişim bölümündeki `mailto:isim@example.com`
7. **Yetenekler / Deneyim / Projeler** — ilgili `<section>` içindeki placeholder metinler
8. `<title>` ve `<meta name="description">` — tarayıcı sekmesinde ve arama sonuçlarında görünen metin

## 🚀 Yayına alma (deploy)

Statik bir site olduğu için en kolay ve en güvenli seçenekler:

- **Netlify** veya **Cloudflare Pages**: klasörü sürükle-bırak ile yükle, `_headers`
  dosyası otomatik algılanır ve güvenlik başlıkları devreye girer.
- **GitHub Pages**: bir GitHub reposuna pushla, Settings → Pages'den yayına al.
  (GitHub Pages `_headers` dosyasını desteklemez ama `index.html` içindeki
  `<meta http-equiv="Content-Security-Policy">` etiketi zaten temel korumayı sağlar.)
- **Vercel**: klasörü olduğu gibi import edebilirsin.

## 🔒 Güvenlik hakkında önemli bir not

Sorduğun "birisi siteme sızıp kodumu değiştirmesin" konusunu netleştirmek isterim,
çünkü statik bir web sitesinde asıl risk düşündüğün yerde değil:

- Bir ziyaretçi tarayıcısında "Öğeyi denetle" (Inspect) ile HTML/CSS/JS'i görüp
  **kendi ekranında** değiştirebilir — ama bu sadece onun kendi tarayıcısında kalır,
  **senin sunucundaki gerçek dosyaları asla etkilemez.** Bu, herkesin göz atabildiği
  her web sitesi için geçerli, kaçınılmaz bir durumdur; frontend kodu zaten görünür olmak
  zorundadır.
- Gerçek risk, birinin **hosting hesabına (Netlify/Vercel/GitHub) veya GitHub reponun
  kendisine** erişim sağlamasıdır. Buna karşı yapman gerekenler:
  - GitHub ve hosting hesabında **iki adımlı doğrulamayı (2FA)** aç.
  - Güçlü, başka yerde kullanılmayan bir şifre kullan.
  - Repo'yu **private** tutmak istersen tutabilirsin (public olması bu siteler için
    genelde sorun değildir, çünkü zaten herkese açık gösterilecek).
  - Koduna asla API anahtarı, şifre gibi gizli bilgiler ekleme (bu sitede zaten yok).

Ekstra önlem olarak bu pakette şunlar zaten hazır:

- **Content-Security-Policy (CSP)**: sayfanın sadece kendi dosyalarından ve Google
  Fonts'tan kaynak yüklemesine izin verir, başka hiçbir yere istek atamaz.
- **Three.js yerel/self-hosted**: üçüncü parti bir CDN'e bağımlı değil, bu da
  "tedarik zinciri" (supply-chain) riskini ortadan kaldırır.
- **X-Content-Type-Options, Referrer-Policy, X-Frame-Options** gibi ek başlıklar
  (`_headers` dosyası üzerinden, Netlify/Cloudflare Pages'te).
- Site tamamen statik olduğu için SQL injection, sunucu tarafı kod çalıştırma gibi
  klasik "hacklenme" senaryoları zaten mümkün değil — çünkü ortada sorgulanacak bir
  veritabanı ya da çalışan bir sunucu kodu yok.

## ⚡ Performans / erişilebilirlik notları

- `prefers-reduced-motion` ayarı açık olan kullanıcılarda animasyonlar otomatik
  olarak sadeleşir.
- 3D sahne, kapak bölümü ekrandan çıktığında veya sekme arka plana alındığında
  otomatik olarak duraklar (gereksiz pil/CPU tüketmez).
- Tüm etkileşimli öğelerde klavye ile gezinme (Tab) ve odak (focus) desteği vardır.
