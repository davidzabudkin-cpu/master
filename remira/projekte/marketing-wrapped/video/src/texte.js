// Alle Bildtexte (nur Deutsch, internes Video). Inhalt wörtlich aus dem Auftrag „Marketing Wrapped 2026“, Zahlen vom Chef.
// Gekürzt (Freigabe David 09.12.): Webinar-Titel 1 und 3, damit sie lesbar bleiben.
// Runde 2 (Marketing, 10.12.): „gutes Jahr“, Leerzeichen nach „>“ und „~“, „Top 3: …“ mit Doppelpunkt, „neue Kunden“, Bing mit eigener Zahl,
// Post-Titel ausgeschrieben (Jubiläum ohne Personennamen, Datenschutzregel).
export const X = {
  title: 'Marketing Wrapped 2026', titleA: 'Marketing', titleB: 'Wrapped 2026', sub: 'Unser Jahr in Zahlen',
  year1: '2026 war ein gutes Jahr.', year2: 'Wir haben nachgezählt.',

  custLab: 'neue Kunden', leadsLab: 'neue Leads', leadsSent: 'Jeder elfte Lead hat unterschrieben.',

  url: 'remira.com', viewsLab: 'Seitenaufrufe', viewsSent: 'Rund 630 am Tag, auch sonntags.',
  convLab: 'Conversions', convSent: 'Rund 15 jeden Tag.',

  pagesHead: 'Top 3: Seiten', place: n => `Platz ${n}`,
  // [Name, Adresszeile, Bild Desktop, Bild Handy]; Platz 2 = Produktseite Absatzprognose (Link David 10.12.)
  pages: [
    ['Webinar-Übersichtsseite', 'remira.com/de/webinare', 'd-web.jpg', 'm-web.jpg'],
    ['KI-Absatzprognose (Produktseite)', 'remira.com/de/produkte/absatzprognose-software', 'd-prog.jpg', 'm-prog.jpg'],
    ['Omnichannel Commerce Hauptlösungsseite', 'remira.com/de/omnichannel-commerce-software', 'd-omni.jpg', 'm-omni.jpg'],
  ],

  campLab: 'Kampagnen',
  channels: [['Mailings', 170, 'envelope-simple'], ['Google Ads', 40, 'google-logo'], ['Bing', 40, 'magnifying-glass'], ['LinkedIn', 20, 'linkedin-logo'], ['ChatGPT', 10, 'open-ai-logo']],
  mailLab: 'Mailings', mailSent: 'An zwei von drei Arbeitstagen ging eins raus.',

  quizTag: 'Quiz', quizQ: 'Wie viele Anmeldungen hatte unser Top-Webinar?', quizA: [49, 111, 230], quizRight: 1, quizL: ['A', 'B', 'C'],

  webLab: 'Webinar-Anmeldungen', liveLab: 'Teilnehmer/innen live', legend: 'Jedes Symbol steht für 10 Anmeldungen.',

  podHead: 'Top-Webinare', podSub: 'nach Anmeldungen', podVals: [111, 57, 49],
  webinars: ['KI als zuverlässiger Partner im Bestandsmanagement', 'Stichprobeninventur-as-a-Service', 'Inventur in der Cloud mit Fynch-Hatton'],

  paperHead: 'Top 3: Whitepaper',
  papers: [['Integriertes Sales & Operations Planning', 'wp-sop.jpg'], ['KI als neuer Standard für Absatzprognose & Bestandsmanagement', 'wp-ki.jpg'], ['Connected Commerce im stationären Handel', 'wp-commerce.jpg']],

  liLab: 'LinkedIn-Impressions', liSent: 'Rund 1.370 am Tag.',

  postsHead: 'Top 3: LinkedIn-Posts', postBy: 'REMIRA', postKind: 'Beitrag',
  // [Titel, Zahl, Icon, Farbe der Bildfläche]
  posts: [['Torten-Übergabe an bio familia bei Go-live', 3500, 'cake', 'yellow'], ['Jubiläum unseres CTO', 2600, 'confetti', 'blue'], ['Kundenevent: Kickstart 4 Local Heroes', 2300, 'users-three', 'green']],
  cake1: 'Torte schlägt Technik.', cake2: 'Vorsatz für 2027 steht.',

  typeLab: 'Marketing-Typ', typeName: 'Die Lead-Maschine', tags: ['Webinar-Profis', 'Mailing-Marathon', 'KI-Vorreiter', 'Torten-Fans'],

  thanks1: 'Danke, Team.', thanks2: 'Auf 2027.',
  card: [['> 490', ' Leads, ', '45', ' neue Kunden'], ['> 230k', ' Aufrufe'], ['240+', ' Kampagnen'], ['> 550', ' Webinar-Anmeldungen'], ['> 500k', ' LinkedIn-Impressions'], ['1', ' Torte, die alles schlug']],
};
