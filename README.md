# Needle web sitesi

Needle’ın bağımsız tanıtım sitesi. Ürün görselleri gerçek Needle ekranlarından hazırlanmıştır.

## Yerelde açma

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Tarayıcıda http://localhost:8080 adresini açın.

## Dosyalar

- `dist/index.html` tanıtım sayfası
- `dist/styles.css` sayfa stilleri ve mobil yerleşim
- `dist/site.js` erişilebilir ekran seçici
- `dist/privacy/`, `dist/terms/` ve `dist/contact/` destek sayfaları

Dağıtım için `dist/` dizinini statik bir sunucuda servis edin. Derleme adımı yoktur. Instrument Serif, [SIL Open Font License](dist/assets/instrument-serif-OFL.txt) ile dağıtılır.

## Görseller

- Açılış illüstrasyonu [kesif-defteri.webp](dist/assets/kesif-defteri.webp)
- Kategori illüstrasyonları [antrenman.webp](dist/assets/antrenman.webp), [tarif.webp](dist/assets/tarif.webp) ve [film.webp](dist/assets/film.webp)
- Platform ikonları [Simple Icons](https://github.com/simple-icons/simple-icons/tree/develop/icons) kaynaklıdır.

İllüstrasyonlar yerleşik ImageGen aracıyla üretildi. Kategori illüstrasyonu üç panele ayrılarak kullanıldı.

<details>
<summary>ImageGen üretim tarifleri</summary>

**Açılış illüstrasyonu**

Use case: ads-marketing, original website artwork for Needle, a warm editorial digital scrapbook for saving social finds. Generate one landscape illustration around 4:3, intended to be printed large as a paper print behind a small real phone screenshot on a creamy product site. Image alone, no phone interface, no words or lettering. An exuberant but refined hand-drawn cartoon still life of the things you save for later: a large appetizing shallow plate of tomato rigatoni with basil and a little fork at upper right, a forest-green cast-iron hand dumbbell and cream gym towel at lower right, and a curled strip of dark film and a little blank ochre cinema ticket at top center, a couple of small cut-paper scraps holding the composition together. Composition weighted to upper and right portions, comfortably inside edges, as a real phone screenshot will overlap the LEFT third only. Strong readable shapes, generous natural off-white cream paper background from edge to edge matching #f7f2e7, warm terracotta #a84f2d, mustard yellow, forest green #263c34, ink almost black #232620. Original visual, inspired by retro editorial magazine spot art and playful silkscreen illustration, not an imitation of any brand's illustration. Uneven hand-penned outlines, restrained risograph ink grain and gouache fills, clean editorial contours, minimal fine noise. No frame, no border, no collage photographed in 3D, no typography, no logos, no watermark, no stock-photo realism.

**Kategori illüstrasyonları**

Use case: illustration-story. A single landscape 3:2 editorial triptych for a playful but refined app website, an original retro spot-illustration series about saving ideas. Split the canvas into THREE equal-width vertical panels with boundaries at exactly one-third and two-thirds of the width; NO gutters, NO white borders, 3 solid pastel paper grounds. Each panel is a complete independent illustration that will be cropped precisely to its own third. Keep the main silhouette well within the panel, with 12% breathing room at both side edges. Draw one bold, centered anecdote in each column against its own full-bleed pastel background with subtly printed paper grain. LEFT panel sage paper #e0e7d8, charming black-ink line cartoon of an adult with short hair enjoying a dumbbell curl, dark green gym top, a warm ochre weight and orange socks, dynamic but not instructional. MIDDLE panel peach paper #f4dac8, a fork twisting a few tomato sauce pasta shapes above a plate with green basil, warm tomato orange and forest green accents, casual joyful home cooking. RIGHT panel pale heather #e4e0eb, retro cinema night still life with an unlettered ticket and an eye-catching film reel with curling film, dark purple green ink and orange-brown accents, film clearly distinguishable from other panels. Match the hand-penned, hand-colored vintage magazine look of Needle's warm cream, rust and forest green visual direction. Graphic, distinct shapes, restrained gouache and offset print dashes, moderate ink grain, no tiny clutter. No text, letters or numbers anywhere, no logos, no phone, no photo, no shadows between panels, no shared objects crossing thirds.

</details>
