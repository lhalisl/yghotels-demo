# YG Hotels — Hero Section Teknik Tasarım Dokümanı

## 1. Genel Yapı

Hero section, tam genişlikte (full-bleed) bir arka plan fotoğrafı üzerine oturan, üstte navigasyon barı, ortada başlık bloğu, altta ise sayfa akışına yarı gömülü (overlapping) bir "oda müsaitliği" arama kartı içeren klasik otel/turizm sitesi hero yapısıdır.

```
┌─────────────────────────────────────────────────────────┐
│  [Navbar - transparan, görsel üstünde]                   │
│                                                           │
│  [Sol: Başlık + CTA]     [Arka plan: Otel bina fotoğrafı] │
│                                                           │
│  [Fotoğraf alt bilgisi - sağ alt köşe]                    │
├─────────────────────────────────────────────────────────┤
│  [Beyaz "Check Availability" kartı - hero'ya overlap]     │
└─────────────────────────────────────────────────────────┘
```

- **Layout tipi:** Full-width hero, tek görsel arka plan + koyu overlay/gradient
- **Yükseklik:** Viewport'un büyük bir kısmını kaplayan (~70-80vh) sabit yükseklikli hero + altta ek arama kartı bandı
- **İçerik hizalaması:** Sol taraf metin bloğu (yaklaşık ekranın %30-35'i), sağ taraf tamamen görsel

---

## 2. Navigasyon Barı (Header)

| Özellik | Değer |
|---|---|
| Konum | Hero görselinin üzerine mutlak/absolute konumlandırılmış, transparan arka plan |
| Sol | Logo — "YG HOTELS" wordmark + dekoratif oval amblem, altın/gold renk (`#C9A24B` tonlarında) |
| Logo alt yazı | "CATERING · VIP TRANSFER · VISA" küçük harf aralıklı (letter-spaced) etiket, yıldız ikonlarıyla çevrili |
| Orta | Yatay menü: `Our Hotels`, `Services`, `Groups`, `About Us`, `Contact Us` — beyaz/açık gri metin, ince (regular/light) font ağırlığı |
| Sağ | Dil değiştirici (`العربية`), ardından outline (çerçeveli) buton: `Enquire` |
| Buton stili | Şeffaf arka plan, 1px beyaz border, beyaz metin, keskin köşeler (border-radius yok/minimal) |
| Tipografi | Sans-serif, menü öğeleri arası geniş boşluk (spacing), tüm menü tek satırda |

---

## 3. Arka Plan Görseli

- **İçerik:** Ramada by Wyndham Makkah Zad AlRawda otel binasının cephe fotoğrafı, gündüz/alacakaranlık ışığıyla
- **Overlay:** Görselin üzerine koyu (siyah, ~%40-55 opaklıkta) düz veya gradient overlay uygulanmış — bu, üstteki beyaz navigasyon ve sol taraftaki beyaz başlık metninin okunabilirliğini sağlıyor
- **Gradient yönü:** Sol taraftan (koyu, metin okunabilirliği için) sağa doğru hafifçe açılan bir karartma; sol alt köşe ekstra koyu (mavi-siyah ton) — muhtemelen ayrı bir renkli katman (`rgba(10,20,40,0.6)` gibi lacivert tonlu bir overlay sol tarafta)
- **Görsel alt bilgisi (caption):** Sağ alt köşede küçük, beyaz, ince fontla: "Ramada by Wyndham Makkah Zad AlRawda, Makkah"

---

## 4. Başlık Bloğu (Sol İçerik Alanı)

Dikey olarak ortalanmış, sol hizalı metin bloğu:

1. **Eyebrow / kicker etiketi**
   - Metin: `Hospitality in Makkah`
   - Renk: Altın/gold (`#C9A24B` civarı)
   - Font: Küçük punto, orta ağırlık, harf aralığı geniş (letter-spacing)

2. **Ana başlık (H1)**
   - Metin: `Stay closer to what matters.`
   - Renk: Beyaz
   - Font: Serif veya yarı-serif, çok büyük punto (~56-72px), light/regular ağırlık, iki satıra bölünmüş
   - Satır yüksekliği (line-height) sıkı, geniş harfler arası nefes payı yok — büyük başlık karakteri (display type)

3. **Alt açıklama (subheading)**
   - Metin: `Thoughtful stays, generous service and local support for every step of your journey.`
   - Renk: Açık gri/beyaz (%80-90 opaklık)
   - Font: Sans-serif, normal ağırlık, orta punto (~16-18px), iki satır, max-width ile satır uzunluğu sınırlanmış

4. **CTA (Call-to-Action) grubu**
   - **Birincil buton:** `Check availability` — dolgulu (filled) altın/gold arka plan (`#A9821F` – `#B8912A` aralığı), beyaz kalın (bold) metin, dikdörtgen/hafif yuvarlatılmış köşe, padding geniş
   - **İkincil link:** `Explore our hotel` — düz metin link, alt çizgili (underline), beyaz renk, buton yanında ikincil eylem olarak konumlanmış

---

## 5. Alt Bant — "Check Room Availability" Arama Kartı

Hero'nun alt kenarını kesen (overlap eden), tam genişlikte beyaz bir kart/panel:

- **Konum:** Hero görselinin alt sınırına yarı gömülü (negatif margin ile üste taşan) beyaz kutu — böylece hem hero'nun parçası hem sonraki section'ın başlangıcı gibi görünüyor
- **Arka plan:** Düz beyaz, hafif gölge (box-shadow) ile yükseltilmiş görünüm
- **Başlık:** `Check room availability` — koyu gri/siyah, kalın (bold), sol üstte

### Form alanları (yatay grid, 4 sütun + buton):

| Alan | Tip | İçerik |
|---|---|---|
| Hotel | Dropdown/select | Placeholder: `Select hotel`, sağda chevron ikonu |
| Arrival | Date picker | Placeholder: `Select date`, sağda takvim ikonu |
| Departure | Date picker | Placeholder: `Select date`, sağda takvim ikonu |
| Room | Dropdown/select | Varsayılan: `1 Room, 2 Guests`, sağda chevron ikonu |
| — | Buton | `Search` — dolgulu altın/gold arka plan, beyaz kalın metin |

- **Input stili:** Açık gri (`#F5F5F5` civarı) arka plan, ince border, yuvarlatılmış köşeler (border-radius ~6-8px), sol üstte küçük gri label (`Hotel`, `Arrival` vb.)
- **Grid davranışı:** Masaüstünde tek satırda 5 sütun (4 input + 1 buton); mobilde muhtemelen alt alta stack olacak şekilde responsive tasarlanmalı

---

## 6. Renk Paleti

| Rol | Yaklaşık Hex | Kullanım |
|---|---|---|
| Ana altın/gold | `#B8912A` – `#C9A24B` | Logo, eyebrow metin, CTA buton, ikonlar |
| Koyu overlay | `#0A0A0F` (%40-55 opaklık) | Görsel üstü karartma |
| Lacivert accent | `#0F1B33` (opaklıklı) | Sol taraf ekstra gradient katmanı |
| Beyaz | `#FFFFFF` | Başlıklar, form kartı arka planı, buton metinleri |
| Nötr gri | `#6B7280` civarı | Form label'ları, ikincil metinler |
| Açık gri (input bg) | `#F3F4F6` civarı | Form alanları arka planı |

---

## 7. Tipografi

- **Başlık fontu:** Serif veya yarı-serif karakterli display font (büyük H1 için) — klasik/lüks otelcilik hissi veriyor
- **Gövde/menü fontu:** Sans-serif (örn. Inter, Helvetica Neue, Poppins benzeri), temiz ve modern
- **Logo fontu:** Serif, dekoratif — geleneksel/mirasçı (heritage) marka hissi
- **Font ağırlıkları:** Menüde light/regular, ana başlıkta light/regular ama büyük punto, CTA butonlarında bold/semibold

---

## 8. Spacing & Grid

- **Container:** Geniş, tam genişlikte (full-width) hero; içerik max-width ile sınırlı olmayan sol blok
- **Navbar padding:** Yatayda geniş kenar boşlukları, dikeyde orta yükseklikte bar
- **Başlık bloğu sol boşluk:** Sayfa kenarından belirgin bir sol margin (~60-80px), dikeyde ekranın ortasına yakın konumlandırılmış
- **Alt form kartı:** Hero'dan taşan negatif margin-top, içeride generous padding (32-40px), sütunlar arası eşit gap

---

## 9. Etkileşim / UX Notları

- Navbar transparan olduğu için scroll'da arka plan rengi alması beklenir (sticky header pattern'i olası)
- Form alanlarında dropdown/date picker'lar için ikon + placeholder kombinasyonu standart form UX'i izliyor
- CTA hiyerarşisi net: birincil dolgulu buton (`Check availability` / `Search`) vs ikincil metin linki (`Explore our hotel`)
- Görsel + form kartının iç içe geçmesi (overlap), hero'yu sonraki içerik section'ına akıcı şekilde bağlıyor

---

## 10. Uygulama Notları (Dev İçin)

- Hero görseli `background-image` + `object-fit: cover` veya `<img>` + absolute positioning ile tam ekran kaplamalı
- Overlay için `linear-gradient` (sol koyu → sağ daha açık) + ayrı bir düz karartma katmanı (`rgba(0,0,0,0.4)`) birlikte kullanılmış olabilir
- Form kartı için `position: relative; margin-top: -80px;` (veya benzeri) ile hero'nun üzerine bindirme yapılabilir
- Responsive'de: mobilde başlık bloğu ortalanır, form kartı sütunları dikey stack olur, navbar hamburger menüye döner
