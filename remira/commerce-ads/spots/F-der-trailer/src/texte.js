// Alle Bildtexte DE/EN (Vorschlag, vor Veröffentlichung von Marketing freigeben; EN eigene Übersetzung, vor Freigabe prüfen).
// Akzent mit *…*, Zeilenumbruch mit \n (9:16 und 1:1 zweizeilig, 16:9 einzeilig).
// Grundlage remira.com: App für Mobile Store Management mit „Omnichannel-Services (… Click & Reserve, Click & Collect)“,
// nutzbar „auf Tablets, Smartphones …“; OMS mit „Integriertes Lagerverwaltungssystem“. Lagerplatz „Regal B3“ ist ein Beispiel im Bild, keine Produktaussage.
import { pick } from './lang.js';
const D = {
  t1: { de: 'Sie hatte nur\neinen Auftrag.', en: 'She had\none job.' },
  t2: { de: 'Click & *Collect.*', en: 'Click & *Collect.*' },
  t3: { de: 'Das Paket:\n*unauffindbar.*', en: 'The parcel:\n*missing.*' },
  t4: { de: 'Die Kundin:\n*wartet.*', en: 'The customer:\n*waiting.*' },
  pickup: { de: 'Abholung', en: 'Pickup' },
  location: { de: 'Lagerplatz', en: 'Location' },
  shelf: { de: 'Regal B3', en: 'Shelf B3' },
  tabletRead: { de: 'Abholung Lagerplatz Regal B3', en: 'Pickup Location Shelf B3' },   // nur für die Lesezeit-Prüfung (alles, was auf dem Tablet steht)
  done: { de: 'Abgeholt', en: 'Collected' },
  t5: { de: 'Click & Collect,\n*das funktioniert.*', en: 'Click & Collect,\n*done right.*' },
  claim: { de: 'Ein Laden. Ein Bestand.\n*Ein System.*', en: 'One store. One stock.\n*One system.*' },
  cta: { de: 'Persönliche Demo sichern', en: 'Book your personal demo' },
  url: { de: 'remira.com', en: 'remira.com' }
};
export const S = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, pick(v)]));
export const DE = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.de]));
export const EN = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.en]));
