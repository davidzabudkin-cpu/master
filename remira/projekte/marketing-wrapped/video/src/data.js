// REMIRA Marketing Wrapped 2026 (intern) – Takt-Raster, Formate, Farben.
// Alle Zeiten hängen am Beat-Raster: BPM und T0 (erste Eins im geschnittenen Song) kommen aus tools/beats.py → plan/beats.json.
// Szenenlängen in Takten (4/4). Nach der Song-Messung hier anpassen, alles andere rechnet sich mit.
export const FPS = 30;
export const BPM = 120.01;       // gemessen: jonasblakewood „Upbeat Pop“ (tools/beats.py → plan/beats-jonas.json), Runde 3
export const T0 = 0.0;           // Video-t 0 = erste Eins des Songs (Song läuft ungeschnitten, tools/cut.py "1-39" 38 2.5)
export const BEAT = 60 / BPM, BAR = 4 * BEAT;

// Reihenfolge und Länge der Szenen (Takte)
// Länge je Szene in Schlägen (Runde 3: ohne Pausen, Szene endet direkt nach der letzten Animation + knappster Lesezeit)
const BEATS = [
  ['intro', 12], ['leads', 10], ['web', 17], ['page3', 6], ['page2', 6], ['page1', 6], ['camp', 8], ['mail', 10], ['quiz', 9],
  ['webinar', 9], ['podium', 10], ['paper', 11], ['linkedin', 7], ['posts', 14], ['type', 7], ['end', 10],
];
export const SCENES = BEATS.map(([id, b]) => [id, b / 4]);   // in Takten (Brüche erlaubt, Wechsel immer auf einem Schlag)
export const OUTRO = 2.5;        // Ausblende nach dem letzten Takt (s)
const bars = SCENES.reduce((a, s) => a + s[1], 0);
export const DURATION = Math.round((T0 + bars * BAR + OUTRO) * FPS) / FPS;

// Format aus ?variant=9x16|16x9 (Renderer: --variant). Standard 9x16.
export const FORMAT = ((globalThis.location && new URLSearchParams(globalThis.location.search).get('variant')) || '9x16');
export const P = FORMAT !== '16x9';
export const W = P ? 1080 : 1920, H = P ? 1920 : 1080;
export const SAFE = { x: Math.round(W * .05), y: Math.round(H * .05) };

// Logo-Farben aus remira-logo-claim-white.svg: hell / mittel / dunkel je Ringfarbe
export const PAL = {
  blue: ['#41B6E6', '#1A82CB', '#005EB8'],
  petrol: ['#28ABBA', '#188C9B', '#076B79'],
  green: ['#A1D884', '#61BD47', '#43B02A'],
  yellow: ['#F7EA48', '#FCDA34', '#FFCD24'],
  orange: ['#FFB25B', '#FF9524', '#FF8200'],
  red: ['#FF5869', '#F53D47', '#E10600'],
};
// Textfarbe: weiß auf Blau/Petrol/Rot, schwarz auf Grün/Gelb/Orange
export const INK = { blue: '#fff', petrol: '#fff', red: '#fff', green: '#000', yellow: '#000', orange: '#000', black: '#fff' };
export const RINGC = ['#41B6E6', '#28ABBA', '#61BD47', '#FCDA34', '#FF9524', '#F53D47'];
// Farbe je Szene (nie zweimal dieselbe hintereinander, sonst sieht man den Wechsel nicht)
export const COLOR = {
  intro: 'black', leads: 'blue', web: 'petrol', page3: 'yellow', page2: 'orange', page1: 'green', camp: 'red', mail: 'yellow', quiz: 'green',
  webinar: 'blue', podium: 'orange', paper: 'petrol', linkedin: 'blue', posts: 'red', type: 'yellow', end: 'black',
};
