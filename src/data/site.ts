/**
 * Zentrale Inhaltsdatei.
 * Alle Texte der Website stehen hier – so lassen sich Inhalte ändern,
 * ohne die Komponenten anzufassen.
 */

export const site = {
  name: 'Lumen',
  tagline: 'Digitalagentur für Marken, die gesehen werden wollen',
  description:
    'Lumen ist die Digitalagentur für Strategie, Design und Entwicklung. Wir bringen Marken ins Licht – mit Websites, die messbar wirken.',
  url: 'https://lumen-vorschau.netlify.app',
  email: 'hallo@lumen.de',
  phone: '+49 30 123 456 78',
  phoneHref: '+493012345678',
  address: {
    street: 'Lichtstraße 12',
    city: '10115 Berlin',
    country: 'Deutschland',
  },
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'GitHub', href: 'https://github.com/' },
  ],
};

export const nav = [
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Referenzen', href: '/referenzen' },
  { label: 'Über uns', href: '/ueber-uns' },
  { label: 'Kontakt', href: '/kontakt' },
];

export const hero = {
  eyebrow: 'Digitalagentur aus Berlin',
  title: 'Wir bringen Ihre Marke',
  titleAccent: 'ins Licht.',
  text: 'Strategie, Design und Entwicklung aus einer Hand. Wir bauen digitale Auftritte, die nicht nur gut aussehen, sondern messbar Kunden bringen.',
  primaryCta: { label: 'Projekt anfragen', href: '/kontakt' },
  secondaryCta: { label: 'Leistungen ansehen', href: '/leistungen' },
};

export const stats = [
  { value: '120+', label: 'Projekte umgesetzt' },
  { value: '12', label: 'Jahre Erfahrung' },
  { value: '98 %', label: 'Kundenzufriedenheit' },
  { value: '< 1 s', label: 'Ladezeit im Schnitt' },
];

export const services = [
  {
    id: 'strategie',
    icon: 'compass',
    title: 'Strategie & Positionierung',
    text: 'Bevor wir gestalten, verstehen wir. Wir analysieren Markt, Wettbewerb und Zielgruppe und leiten daraus eine Positionierung ab, die trägt.',
    points: ['Markt- und Wettbewerbsanalyse', 'Zielgruppen & Personas', 'Messaging & Content-Strategie'],
  },
  {
    id: 'design',
    icon: 'sparkle',
    title: 'Branding & Webdesign',
    text: 'Ein Auftritt, der im Kopf bleibt: von der Wortmarke bis zum vollständigen Designsystem – konsistent auf allen Kanälen.',
    points: ['Logo & Corporate Design', 'UI/UX-Design', 'Designsystem & Guidelines'],
  },
  {
    id: 'entwicklung',
    icon: 'code',
    title: 'Webentwicklung',
    text: 'Schnelle, barrierearme und wartbare Websites. Wir setzen auf moderne Technik statt auf aufgeblähte Baukästen.',
    points: ['Websites & Landingpages', 'Headless CMS & Shops', 'Performance & Barrierefreiheit'],
  },
  {
    id: 'marketing',
    icon: 'chart',
    title: 'SEO & Performance-Marketing',
    text: 'Sichtbarkeit ist kein Zufall. Wir sorgen dafür, dass Sie gefunden werden – und dass aus Besuchern Anfragen werden.',
    points: ['Technisches & inhaltliches SEO', 'Google Ads & Social Ads', 'Analytics & Conversion-Tracking'],
  },
];

export const process = [
  {
    step: '01',
    title: 'Kennenlernen',
    text: 'In einem kostenlosen Erstgespräch klären wir Ziele, Rahmen und Budget. Ehrlich und ohne Verkaufsdruck.',
  },
  {
    step: '02',
    title: 'Konzept',
    text: 'Wir entwickeln Strategie, Struktur und ein erstes Designkonzept – inklusive klarer Aufwands- und Zeitplanung.',
  },
  {
    step: '03',
    title: 'Umsetzung',
    text: 'Design und Entwicklung entstehen parallel und iterativ. Sie sehen jede Woche echte Fortschritte, keine Statusfolien.',
  },
  {
    step: '04',
    title: 'Launch & Betreuung',
    text: 'Nach dem Go-live hört unsere Arbeit nicht auf: Wir messen, optimieren und bauen aus.',
  },
];

export const projects = [
  {
    title: 'Nordlicht Energie',
    category: 'Website & Branding',
    text: 'Kompletter Relaunch für einen Anbieter erneuerbarer Energien – von der Positionierung bis zum Kundenportal.',
    result: '+184 % qualifizierte Anfragen',
    year: '2025',
    tone: 'a',
  },
  {
    title: 'Kanzlei Brandt & Partner',
    category: 'Webdesign & SEO',
    text: 'Neuer digitaler Auftritt für eine Wirtschaftskanzlei, der Seriosität ausstrahlt und trotzdem modern wirkt.',
    result: 'Platz 1–3 für 14 Keywords',
    year: '2025',
    tone: 'b',
  },
  {
    title: 'Studio Ferro',
    category: 'E-Commerce',
    text: 'Headless-Shop für ein Möbelstudio inklusive Konfigurator und Anbindung an die Warenwirtschaft.',
    result: '+62 % Conversion-Rate',
    year: '2024',
    tone: 'c',
  },
];

export const testimonials = [
  {
    quote:
      'Lumen hat uns nicht einfach eine Website gebaut, sondern erst einmal die richtigen Fragen gestellt. Das Ergebnis spricht für sich – wir bekommen heute deutlich bessere Anfragen.',
    author: 'Katrin Sailer',
    role: 'Geschäftsführerin, Nordlicht Energie',
  },
  {
    quote:
      'Verlässlich, schnell und angenehm direkt. Nach zwei Agenturwechseln endlich ein Team, das Zusagen einhält.',
    author: 'Dr. Michael Brandt',
    role: 'Partner, Brandt & Partner',
  },
];

export const values = [
  {
    title: 'Klarheit vor Effekt',
    text: 'Wir gestalten nicht für Awards, sondern für Menschen, die etwas suchen. Verständlichkeit schlägt Verspieltheit.',
  },
  {
    title: 'Feste Preise',
    text: 'Sie bekommen ein Angebot mit klarem Umfang und festem Preis. Keine Überraschungen auf der Schlussrechnung.',
  },
  {
    title: 'Technik, die bleibt',
    text: 'Wir bauen so, dass Sie Ihre Website in fünf Jahren noch pflegen können – auch ohne uns.',
  },
  {
    title: 'Ein Team, ein Ansprechpartner',
    text: 'Keine Weiterreichung an Junior-Teams. Wer das Projekt aufnimmt, begleitet es bis zum Launch.',
  },
];

export const team = [
  { name: 'Jana Meurer', role: 'Strategie & Beratung', initials: 'JM' },
  { name: 'Tobias Reich', role: 'Design & Art Direction', initials: 'TR' },
  { name: 'Nils Ahrend', role: 'Entwicklung', initials: 'NA' },
  { name: 'Sofia Brenner', role: 'SEO & Content', initials: 'SB' },
];

export const faqs = [
  {
    q: 'Was kostet eine Website bei Lumen?',
    a: 'Eine fokussierte Unternehmenswebsite startet bei rund 6.000 €. Umfangreichere Projekte mit CMS, Shop oder individuellen Funktionen liegen typischerweise zwischen 15.000 € und 40.000 €. Sie erhalten immer ein Festpreisangebot mit klar beschriebenem Umfang.',
  },
  {
    q: 'Wie lange dauert ein Projekt?',
    a: 'Eine Landingpage ist in drei bis vier Wochen live, ein vollständiger Website-Relaunch dauert je nach Umfang acht bis vierzehn Wochen. Den genauen Zeitplan legen wir vor Projektstart gemeinsam fest.',
  },
  {
    q: 'Kann ich Inhalte selbst pflegen?',
    a: 'Ja. Auf Wunsch binden wir ein Redaktionssystem an, mit dem Sie Texte, Bilder und Seiten selbst bearbeiten können – inklusive Einführung für Ihr Team.',
  },
  {
    q: 'Arbeiten Sie auch außerhalb von Berlin?',
    a: 'Wir arbeiten deutschlandweit und im gesamten deutschsprachigen Raum. Der Großteil der Zusammenarbeit läuft remote; für Workshops kommen wir gerne vorbei.',
  },
  {
    q: 'Was passiert nach dem Launch?',
    a: 'Auf Wunsch übernehmen wir Hosting, Updates, Monitoring und laufende Optimierung. Sie können uns aber auch nur punktuell für Weiterentwicklungen buchen.',
  },
];
