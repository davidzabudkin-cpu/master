// Spot H „Webinar“ (Baukasten): ALLE Texte DE/EN. Für ein neues Webinar nur den Block WEBINAR (und ggf. hook) ändern,
// Layout, Umbrüche und Kartenbreite passen sich automatisch an (gemessene Breiten). Akzent mit *…*.
// Quelle (Stand 26.11.2026): remira.com/de/webinar-vom-warenchaos-zur-klarheit: „Kostenfreies Webinar: Vom Warenchaos zur Klarheit“,
// „Donnerstag, 25. Februar 2027 | 10:00 - 11:00 h“, Online-Webinar. EN: Übersetzungs-Vorschlag, auf remira.com gibt es keinen EN-Termin.
import { pick } from './lang.js';
const WEBINAR = {
  // Infokarte, Zeile 1: Punkte einzeln, werden mit „ · “ verbunden (passt eine Zeile nicht, bricht sie zwischen zwei Punkten um)
  meta: { de: ['Webinar', '25.02.2027', '10 Uhr', 'kostenlos'], en: ['Webinar', '25 Feb 2027', '10:00 CET', 'free'] },
  title: { de: 'Vom Warenchaos zur *Klarheit*', en: 'From stock chaos to *clarity*' },
  sub: { de: 'Warenwirtschaft und Kasse in einem System', en: 'Merchandise management and POS in one system' },
  cta: { de: 'Jetzt Platz sichern', en: 'Save your seat' },
  // 6-s-Fassung (?cut=6): statt Kampagnenzeile steht der Termin in der Endkarte (höchstens 5 Wörter, Zeilenumbruch nur 9:16)
  cutClaim: { de: 'Webinar 25.02.\n*10 Uhr*', en: 'Webinar Feb 25\n*10:00 CET*' }
};
const D = {
  hook: { de: 'Waren*chaos?*', en: 'Stock *chaos?*' },
  ...WEBINAR,
  claim: { de: 'Ein Laden. Ein Bestand.\n*Ein System.*', en: 'One store. One stock.\n*One system.*' },
  url: { de: 'remira.com', en: 'remira.com' }
};
export const S = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, pick(v)]));
export const DE = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.de]));
export const EN = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.en]));
