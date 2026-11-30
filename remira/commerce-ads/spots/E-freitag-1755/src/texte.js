// Alle Bildtexte DE/EN (Vorschlag, vor Veröffentlichung von Marketing freigeben; EN vor Freigabe prüfen). Akzent mit *…*, Zeilenumbruch mit \n.
// Grundlage remira.com/de/produkte/pos: „neu angelegte Artikeldaten und Preise in Echtzeit an der Kasse verfügbar“, „alle Drucklayouts bequem von der Zentrale aus gesteuert“.
// Problem laut Konzept (Zielgruppe Einkauf/Zentrale): „Preisänderung in allen Filialen, Etiketten per Hand, Kasse kennt den neuen Preis nicht“.
// 12 Filialen und alle Preise sind fiktive Beispiele.
import { pick } from './lang.js';
const D = {
  day: { de: 'FREITAG', en: 'FRIDAY' },
  time: { de: '17:55', en: '17:55' },
  hook1: { de: 'Neue Preise.', en: 'New prices.' },
  hook2: { de: '12 Filialen.', en: '12 stores.' },
  hook3: { de: '*Ab morgen.*', en: '*By tomorrow.*' },
  agit: { de: 'Per Hand.\nIn *jeder Filiale.*', en: 'By hand.\nIn *every store.*' },
  priceOld: { de: '49,99 €', en: '€49.99' },
  priceNew: { de: '39,99 €', en: '€39.99' },
  penNew: { de: '39,99', en: '39.99' },
  sol: { de: 'Preise aus der Zentrale.\nIn Echtzeit an *jeder Kasse.*', en: 'Prices from HQ.\nReal time at *every checkout.*' },
  claim: { de: 'Ein Laden. Ein Bestand.\n*Ein System.*', en: 'One store. One stock.\n*One system.*' },
  cta: { de: 'Persönliche Demo sichern', en: 'Book your personal demo' },
  url: { de: 'remira.com', en: 'remira.com' }
};
D.hook = { de: [D.hook1.de, D.hook2.de, D.hook3.de].join('\n'), en: [D.hook1.en, D.hook2.en, D.hook3.en].join('\n') };
export const S = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, pick(v)]));
export const DE = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.de]));
export const EN = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.en]));
