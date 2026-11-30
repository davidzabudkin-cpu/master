// Spot D „Ehrliche Stellenanzeige“: alle Bildtexte DE/EN (Vorschlag, vor Veröffentlichung von Marketing freigeben; EN eigene Übersetzung).
// Akzent mit *…*, Zeilenumbruch mit \n (Aufgaben-Zeilen werden je Format automatisch umbrochen).
// Grundlage remira.com: „Viele Filialen arbeiten immer noch mit getrennten Systemen für Kasse, Warenwirtschaft und Bestandsverwaltung …
// Mitarbeitende zwischen verschiedenen Anwendungen wechseln, Informationen manuell prüfen“ (Mobile Store Management),
// „Isolierte und nicht synchronisierte Bestände“ (Omnichannel), mobiles Kassieren „wodurch lange Kassenschlangen vermieden werden können“.
// Webinar: „Vom Warenchaos zur Klarheit“, 25. Februar 2027, 10–11 Uhr, kostenfrei (/de/webinar-vom-warenchaos-zur-klarheit, nur DE).
import { pick } from './lang.js';
const D = {
  wanted: { de: 'Gesucht:', en: 'Wanted:' },
  hook: { de: 'Filialleitung (m/w/d)', en: 'Store manager' },
  label: { de: 'Deine Aufgaben:', en: 'Your tasks:' },
  row1: { de: 'Bestände in 3 Systemen abgleichen', en: 'Reconcile stock across 3 systems' },
  row2: { de: 'Preise am Freitag per Hand ändern', en: 'Change prices by hand on Friday' },
  row3: { de: 'Erklären, warum online noch verfügbar stand', en: 'Explain why online said “in stock”' },
  row4: { de: 'Samstags die Schlange beruhigen', en: 'Calm the Saturday queue' },
  sol: { de: 'Oder ihr gebt eurem Team\n*ein System.*', en: 'Or give your team\n*one system.*' },
  claim: { de: 'Ein Laden. Ein Bestand.\n*Ein System.*', en: 'One store. One stock.\n*One system.*' },
  webinar: { de: 'Vom Warenchaos zur Klarheit · 25.02.2027', en: 'From chaos to clarity · 25.02.2027' },
  cta: { de: 'Zum Webinar anmelden', en: 'Register for the webinar' },
  url: { de: 'remira.com', en: 'remira.com' }
};
export const S = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, pick(v)]));
export const DE = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.de]));
export const EN = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, v.en]));
