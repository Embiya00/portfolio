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



## ⚡ Performans / erişilebilirlik notları

- `prefers-reduced-motion` ayarı açık olan kullanıcılarda animasyonlar otomatik
  olarak sadeleşir.
- 3D sahne, kapak bölümü ekrandan çıktığında veya sekme arka plana alındığında
  otomatik olarak duraklar (gereksiz pil/CPU tüketmez).
- Tüm etkileşimli öğelerde klavye ile gezinme (Tab) ve odak (focus) desteği vardır.
