# Proces- en kwaliteitsmanagement HWBP-WL

Statische one-page website voor GitHub Pages over proces- en kwaliteitsmanagement binnen het HWBP-WL.

## Lokaal openen

Open `index.html` direct in de browser. Er is geen buildstap, backend of package-installatie nodig.

## Publiceren via GitHub Pages

1. Zet `index.html`, `styles.css`, `script.js`, `README.md` en de map `assets/` in de root van je GitHub-repository.
2. Ga in GitHub naar **Settings** > **Pages**.
3. Kies als source de branch waarop deze bestanden staan, meestal `main`, en de map `/root`.
4. Sla de instelling op. GitHub publiceert de site daarna als Pages-site.

## Bestandsstructuur

```text
.
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── Procesarchitectuur HWBP-WL.jpg
    ├── DRAP - procesnavigator.JPG
    ├── De basis van ons procesmanagament.png
    ├── AI ondersteunende werkwijze.png
    └── Meer dan publiceren.png
```

De afbeeldingen in `assets/` zijn als losse bestanden opgenomen en worden niet inline of als base64 verwerkt.
