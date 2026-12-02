// module.js  läuft einmal je Seite, initialisiert alle Instanzen. Inhalte: reveal.js und ring3d.js aus web-motion-3d-leicht.
// Bei Bündelung (esbuild) zu einer Datei zusammenführen; three nur per dynamischem import() laden.
document.querySelectorAll('[data-remira-hero]').forEach(function (hero) {
  // Instanzlokal: hier nur Dinge, die pro Modul gebraucht werden
  hero.setAttribute('data-ready', 'true');
});
