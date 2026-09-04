# Lumen – Website

Website der Digitalagentur **Lumen**, gebaut mit [Astro](https://astro.build) und
ausgelegt auf Deployment über [Netlify](https://www.netlify.com/).

## Schnellstart

```bash
npm install     # Abhängigkeiten installieren
npm run dev     # Entwicklungsserver auf http://localhost:4321
npm run build   # Produktions-Build nach ./dist
npm run preview # Build lokal ansehen
```

Voraussetzung: Node.js 20 oder neuer.

## Aufbau

```
src/
├─ data/site.ts        ← Alle Texte der Website (zentrale Inhaltsdatei)
├─ layouts/
│  └─ BaseLayout.astro ← <head>, Meta-Tags, Header/Footer, Scroll-Reveal
├─ components/         ← Wiederverwendbare Abschnitte
│  ├─ Header.astro     ← Navigation inkl. Mobile-Menü
│  ├─ Footer.astro
│  ├─ Hero.astro       ← Startseiten-Kopfbereich mit Kennzahlen
│  ├─ Services.astro   ← Leistungen
│  ├─ Process.astro    ← Vier-Schritte-Vorgehen
│  ├─ Projects.astro   ← Referenzen
│  ├─ Testimonials.astro
│  ├─ Faq.astro        ← Ausklappbare Fragen inkl. FAQ-Schema
│  ├─ Cta.astro        ← Abschluss-Aufruf
│  ├─ PageHeader.astro ← Kopfbereich der Unterseiten
│  ├─ Icon.astro       ← Inline-SVG-Icons
│  └─ Logo.astro
├─ pages/
│  ├─ index.astro      ← Startseite
│  ├─ leistungen.astro
│  ├─ referenzen.astro
│  ├─ ueber-uns.astro
│  ├─ kontakt.astro    ← Formular (Netlify Forms)
│  ├─ danke.astro      ← Bestätigung nach Formularversand
│  ├─ impressum.astro
│  ├─ datenschutz.astro
│  └─ 404.astro
└─ styles/global.css   ← Design-Tokens, Basis-Styles, Utilities
```

## Inhalte ändern

Fast alle Texte stehen in **`src/data/site.ts`** – Navigation, Leistungen, Referenzen,
Kennzahlen, Team, FAQ und Kontaktdaten. Änderungen dort wirken sich automatisch auf alle
Seiten aus. Nur die Rechtstexte (`impressum.astro`, `datenschutz.astro`) und die
längeren Fließtexte auf `ueber-uns.astro` stehen direkt in den Seiten.

## Design

Farben, Abstände, Radien und Schatten sind als CSS-Custom-Properties in
`src/styles/global.css` definiert. Die Akzentfarbe lässt sich über `--accent` an einer
Stelle austauschen. Ein dunkles Farbschema ist enthalten und richtet sich nach der
Systemeinstellung (`prefers-color-scheme`).

## Kontaktformular

Das Formular auf `/kontakt` nutzt **Netlify Forms** (`data-netlify="true"`). Nach dem
Deployment auf Netlify erscheinen die Einsendungen im Netlify-Dashboard unter *Forms*;
eine Benachrichtigung per E-Mail lässt sich dort einrichten. Ein Honeypot-Feld
(`bot-field`) filtert einfache Spam-Bots.

Ohne Netlify: `action` im `<form>` auf den eigenen Endpunkt umstellen und die
`data-netlify`-Attribute entfernen.

## Deployment

`netlify.toml` ist enthalten – Netlify erkennt Build-Befehl (`npm run build`) und
Publish-Verzeichnis (`dist`) automatisch. Es genügt, das Repository in Netlify zu
verbinden.

## Noch zu erledigen

- [ ] Impressum und Datenschutzerklärung durch echte, geprüfte Angaben ersetzen
- [ ] Platzhalter-Texte, Referenzen und Team durch reale Inhalte ersetzen
- [ ] Echte Bilder für Referenzen und Team ergänzen (aktuell farbige Platzhalter)
- [ ] Optional: Google Fonts lokal einbinden, um externe Anfragen zu vermeiden
- [ ] Open-Graph-Bild (`/og.png`) ergänzen
