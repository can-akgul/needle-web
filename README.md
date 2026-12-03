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
