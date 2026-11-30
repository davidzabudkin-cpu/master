// Alle Bildtexte DE/EN (Vorschlag, vor Veröffentlichung von Marketing freigeben). Akzent mit *…*, Zeilenumbruch mit \n.
// Grundlage remira.com: „Medienbrüche zwischen Shop, Filiale und Backend“, „Hoher manueller Abstimmungsaufwand zwischen Systemen“,
// „unterschiedliche oder sogar fehlerhafte Daten in verschiedenen Systemen“, „Single-Source-of-Truth“, „Ohne Medienbruch“ (Omnichannel Commerce / OMS),
// EDI (Warenwirtschaft), Whitepaper „Connected Commerce im stationären Handel“ / „Connected commerce in brick-and-mortar stores“.
import { pick } from './lang.js';
const D = {
  hook: { de: 'Ein Pulli.\n*Wie viele Programme?*', en: 'One sweater.\n*How many programs?*' },
  counter: { de: 'Programme', en: 'Programs' },
  // Stationen auf dem Weg des Pullis (Fenstertitel)
  w0: { de: 'Bestellung (EDI)', en: 'Purchase order (EDI)' },
  w1: { de: 'Wareneingang', en: 'Goods receipt' },
  w2: { de: 'Etiketten', en: 'Labels' },
  w3: { de: 'Kasse', en: 'POS' },
  w4: { de: 'Onlineshop', en: 'Online shop' },
  w5: { de: 'Retoure', en: 'Returns' },
  w6: { de: 'Abgleich', en: 'Reconciliation' },
  agit: { de: '7 Programme.\n*7 Wahrheiten.*', en: '7 programs.\n*7 truths.*' },
  sol: { de: 'Ein Pulli.\n*Ein System.*', en: 'One sweater.\n*One system.*' },
  one: { de: 'Omnichannel Commerce', en: 'Omnichannel Commerce' },
  claim: { de: 'Ein Laden. Ein Bestand.\n*Ein System.*', en: 'One store. One stock.\n*One system.*' },
  cta: { de: 'Whitepaper herunterladen', en: 'Download the white paper' },
  sub: { de: 'Connected Commerce im stationären Handel', en: 'Connected commerce in brick-and-mortar stores' },
  url: { de: 'remira.com', en: 'remira.com' }
};
export const S = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, pick(v)]));
export const DE = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.de]));
export const EN = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.en]));
