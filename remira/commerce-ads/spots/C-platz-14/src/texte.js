// Alle Bildtexte DE/EN (Vorschlag, vor Veröffentlichung von Marketing freigeben; EN = eigene Übersetzung, vor Freigabe prüfen).
// Akzent mit *…* (je Zeile), Zeilenumbruch mit \n. sol = 9:16 (3 Zeilen), solWide = 16:9 und 1:1 (gleiche Wörter).
// Grundlage remira.com (/de/produkte/pos): „Mit Tap2Pay wird das Smartphone zum mobilen Kartenterminal.“
// und wörtlich „Der Verkauf wird dort abgeschlossen, wo die Kaufentscheidung fällt.“
// Problem-Satz angelehnt an /de/produkte/commerce/buybye-app: Kundenschlangen „führen häufig dazu, dass Kunden sich … für einen Wettbewerber entscheiden“.
import { pick } from './lang.js';
const D = {
  hook: { de: 'Sie sind\n*Platz 14.*', en: 'You’re\n*number 14.*' },
  you: { de: '14', en: '14' },
  agit: { de: 'Wer warten muss,\n*geht.*', en: 'Waiting customers\n*walk away.*' },
  lost: { de: 'Kauf abgebrochen', en: 'Sale lost' },
  sol: { de: '„Der Verkauf wird dort\nabgeschlossen, wo die\n*Kaufentscheidung fällt.*“', en: '“The sale closes where\nthe buying decision\n*is made.*”' },
  solWide: { de: '„Der Verkauf wird dort abgeschlossen,\nwo die *Kaufentscheidung fällt.*“', en: '“The sale closes where\nthe *buying decision is made.*”' },
  tap: { de: 'Tap2Pay', en: 'Tap2Pay' },
  paid: { de: 'Bezahlt', en: 'Paid' },
  claim: { de: 'Ein Laden. Ein Bestand.\n*Ein System.*', en: 'One store. One stock.\n*One system.*' },
  cta: { de: 'Persönliche Demo sichern', en: 'Book your personal demo' },
  url: { de: 'remira.com', en: 'remira.com' }
};
export const S = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, pick(v)]));
export const DE = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.de]));
export const EN = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.en]));
