// Alle Bildtexte DE/EN (Vorschlag, EN vor Veröffentlichung von Marketing prüfen). Akzent mit *…*, Zeilenumbruch mit \n.
// Grundlage remira.com, App für Mobile Store Management: „Bestandsabfrage anderer Filialen, Click & Reserve, Click & Collect“,
// Problem: „Mitarbeitende zwischen verschiedenen Anwendungen wechseln“. Größe, Stückzahl und „Filiale Nord“ sind ein erfundenes Beispiel im Bild.
import { pick } from './lang.js';
const D = {
  hook: { de: 'Haben Sie den\nnoch in *M?*', en: 'Got this one\nin *M?*' },
  agit: { de: '3 Programme.\n*Kunde wartet.*', en: '3 programs.\n*Customer waits.*' },
  winPos: { de: 'Kasse', en: 'POS' },
  winWws: { de: 'Warenwirtschaft', en: 'Inventory' },
  winTab: { de: 'Tabelle', en: 'Spreadsheet' },
  ask2: { de: 'In *M?*', en: 'In *M?*' },
  size: { de: 'M', en: 'M' },
  answer: { de: 'M: 2 Stück', en: 'M: 2 in stock' },
  branch: { de: 'Filiale Nord', en: 'North store' },
  answerAll: { de: 'M: 2 Stück Filiale Nord', en: 'M: 2 in stock North store' },
  reserve: { de: 'Reservieren?', en: 'Reserve?' },
  reserved: { de: 'Reserviert', en: 'Reserved' },
  sol: { de: 'Bestand jeder Filiale.\n*Eine App.*', en: 'Every store\'s stock.\n*One app.*' },
  claim: { de: 'Ein Laden. Ein Bestand.\n*Ein System.*', en: 'One store. One stock.\n*One system.*' },
  cta: { de: 'Persönliche Demo sichern', en: 'Book your personal demo' },
  url: { de: 'remira.com', en: 'remira.com' }
};
export const S = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, pick(v)]));
export const DE = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.de]));
export const EN = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.en]));
