// L'azione di ogni tavola, legata al dito. Coordinate 0..1 (x da sinistra, y dall'alto).
// muovi: spostamento e ingrandimento del personaggio da "prima" a "dopo" la posa disegnata [x, y, scala, gradi]
// snodi: parti del corpo che ruotano [centroX, centroY, raggio, giuntoX, giuntoY, gradi]
// sfondo: come scorre ciò che sta dietro [x, y, scala]
// effetti: vedi le funzioni qui sotto. dietro:1 = tra sfondo e personaggio
(function () {
  const rad = g => g * Math.PI / 180;
  const E = (tipo, x, y, m, a, b, c, colore, dietro) => ({ tipo, x, y, m, a, b, c, colore, dietro: dietro ? 1 : 0 });
  const luce = (x, y, m, col, dietro) => E(1, x, y, m, 0, 0, 0, col, dietro);                     // bagliore a stella
  const raggio = (x, y, gradi, lungo, spesso, col) => E(2, x, y, spesso, rad(gradi), lungo, 0, col);  // raggio repulsore
  const fuoco = (x, y, r, col, dietro) => E(3, x, y, r, 0, 0, 0, col, dietro);                     // linee che convergono
  const saetta = (x, y, x2, y2, col, dietro) => E(4, x, y, .012, x2, y2, 0, col, dietro);
  const schegge = (x, y, r, col, dietro) => E(5, x, y, r, 0, 0, 0, col, dietro);
  const scia = (gradi, col, dietro) => E(6, .5, .5, 1, rad(gradi), 0, 0, col, dietro);              // linee di velocità
  const BIANCO = [1, 1, 1], CIANO = [.45, .9, 1], ORO = [1, .8, .3], FUOCO = [1, .5, .12], NERO = [-1, -1, -1], ROSSO = [1, .25, .15], VERDE = [.4, 1, .6], ROSA = [1, .4, .75];

  window.SCENE = {
    /* passo pesante verso di noi, il pugno si chiude */
    'armature/grigia': { muovi: [-.02, .015, .07, 2], sfondo: [.01, 0, 0], snodi: [[.12, .36, .2, .22, .17, -10], [.85, .47, .2, .84, .3, 12], [.34, .13, .16, .35, .22, 5]], effetti: [fuoco(.45, .45, .42, NERO, 1)] },
    /* alza le braccia e scarica fulmini */
    'armature/dorata': { muovi: [0, -.01, .05, 0], snodi: [[.28, .1, .2, .36, .2, 12], [.73, .1, .2, .65, .2, -12]], effetti: [saetta(.28, .08, .06, .4, CIANO), saetta(.73, .08, .95, .4, CIANO), saetta(.28, .06, .73, .06, CIANO, 1), luce(.5, .22, .16, ORO)] },
    'armature/rosso-oro': { muovi: [0, -.01, .06, 0], snodi: [[.5, .44, .14, .56, .3, 9], [.85, .46, .14, .79, .3, -9]], effetti: [fuoco(.68, .38, .2, NERO, 1), luce(.68, .26, .1, ORO)] },
    /* spinta nello spazio: mano avanti, stivali accesi */
    'armature/space': { muovi: [.05, -.045, .1, -4], sfondo: [-.03, .03, .03], snodi: [[.8, .3, .22, .55, .46, -7], [.1, .63, .14, .2, .55, 10]], effetti: [luce(.77, .33, .2, CIANO), raggio(.96, .77, 40, .4, .05, FUOCO), raggio(.6, .97, 60, .3, .05, FUOCO), scia(-52, BIANCO, 1)] },
    'armature/stealth': { muovi: [-.06, -.02, .08, -4], sfondo: [0, 0, 0], snodi: [[.12, .36, .2, .38, .47, 8], [.85, .35, .14, .7, .4, -9]], effetti: [luce(.1, .36, .15, CIANO), scia(20, BIANCO, 1)] },
    'armature/silver-centurion': { muovi: [0, 0, .06, 0], snodi: [[.12, .48, .2, .22, .27, 7], [.84, .42, .16, .68, .28, -10], [.45, .1, .13, .45, .19, 3]], effetti: [luce(.455, .255, .3, CIANO), fuoco(.45, .3, .42, NERO, 1)] },
    /* carica il pugno */
    'armature/iron-monger': { muovi: [-.02, .02, .09, -2], snodi: [[.16, .45, .19, .32, .33, 10], [.92, .27, .17, .85, .46, 11], [.54, .23, .14, .55, .32, -4]], effetti: [fuoco(.5, .4, .42, NERO, 1), schegge(.5, .95, .6, ORO), luce(.54, .22, .1, BIANCO)] },
    'armature/war-machine': { muovi: [0, .01, .06, 0], snodi: [[.17, .1, .15, .33, .18, 5], [.83, .1, .15, .67, .18, -5]], effetti: [luce(.09, .27, .32, ORO, 1), luce(.92, .27, .32, ORO, 1), luce(.87, .07, .17, FUOCO), luce(.07, .07, .17, FUOCO), schegge(.87, .08, .4, ORO)] },
    'armature/telepresence': { muovi: [-.03, 0, .06, -2], snodi: [[.18, .46, .22, .36, .56, 9], [.86, .74, .18, .8, .6, -8], [.58, .37, .15, .58, .47, 3]], effetti: [luce(.18, .5, .28, FUOCO), raggio(.18, .5, 200, .4, .05, ORO), luce(.55, .59, .14, ORO)] },
    'armature/arctic': { libera: 1, muovi: [.03, .06, .13, 5], sfondo: [-.03, -.03, .04], snodi: [[.14, .7, .3, .32, .45, 8], [.92, .2, .3, .7, .2, -8]], effetti: [luce(.86, .16, .3, CIANO), scia(-28, BIANCO, 1)] },
    'armature/hulkbuster-fumetto': { muovi: [0, .015, .08, 1.5], snodi: [[.62, .57, .2, .8, .38, -6], [.13, .5, .18, .18, .3, 7], [.36, .75, .18, .36, .58, -4]], effetti: [fuoco(.48, .85, .3, NERO, 1), schegge(.45, .97, .6, ORO)] },
    /* corre fuori dalla copertina */
    'armature/modular': { muovi: [-.03, .035, .13, 3], sfondo: [.01, -.01, .02], snodi: [[.7, .25, .16, .85, .4, 9], [.28, .67, .17, .2, .47, 9], [.58, .84, .16, .58, .66, -7]], effetti: [schegge(.55, .85, .65, CIANO), luce(.55, .5, .15, ORO), scia(75, BIANCO, 1)] },
    /* il pugno scende sul martello */
    'armature/thorbuster': { muovi: [.03, .03, .06, 5], snodi: [[.26, .13, .2, .33, .32, 11], [.8, .3, .2, .74, .48, -14]], effetti: [luce(.27, .1, .32, ORO), luce(.62, .52, .42, ORO), schegge(.6, .5, .75, FUOCO), raggio(.6, .55, 122, .5, .03, ORO)] },
    'armature/extremis': { muovi: [0, 0, .045, 1.5], snodi: [[.09, .59, .14, .28, .58, 10], [.8, .82, .2, .87, .62, -6], [.46, .2, .15, .47, .3, -4]], effetti: [luce(.88, .615, .26, CIANO), raggio(.88, .615, -18, .5, .04, CIANO), luce(.46, .215, .13, BIANCO)] },
    'armature/iron-spider': { muovi: [-.02, .04, .12, -4], sfondo: [0, 0, 0], snodi: [[.22, .35, .17, .3, .46, 9], [.76, .7, .17, .6, .62, -8]], effetti: [luce(.86, .57, .4, ORO, 1), schegge(.55, .5, .8, FUOCO), scia(65, ORO, 1), luce(.48, .47, .12, ROSSO)] },
    /* fulmini alle spalle, la mano esce dalla terra */
    'armature/iron-man-2020': { muovi: [0, -.006, .045, 0], snodi: [[.54, .82, .13, .52, .95, 9]], effetti: [saetta(.5, .0, .5, .14, BIANCO, 1), saetta(.27, .45, .02, .72, CIANO, 1), saetta(.68, .5, .95, .62, CIANO, 1), luce(.495, .335, .18, CIANO), luce(.47, .19, .1, BIANCO)] },
    'armature/rescue': { muovi: [0, -.02, .05, 0], snodi: [[.44, .5, .13, .48, .3, 6], [.77, .48, .13, .72, .28, -6], [.57, .14, .1, .59, .21, -4]], effetti: [luce(.555, .25, .2, CIANO), luce(.76, .9, .32, BIANCO), luce(.32, .345, .14, BIANCO), scia(90, CIANO, 1)] },
    /* vola addosso allo spettatore col repulsore */
    'armature/bleeding-edge': { muovi: [-.03, -.045, .15, -3], sfondo: [.02, .03, .03], snodi: [[.32, .18, .24, .4, .42, -8], [.9, .62, .16, .77, .5, 9]], effetti: [luce(.31, .215, .36, CIANO), luce(.59, .585, .2, BIANCO), scia(75, BIANCO, 1), schegge(.31, .21, .5, CIANO)] },
    'armature/uru': { muovi: [0, 0, .06, -1.5], snodi: [[.25, .25, .19, .28, .42, -9], [.48, .15, .16, .48, .27, 3]], effetti: [luce(.57, .425, .34, ORO), luce(.26, .27, .22, ORO), saetta(.57, .43, .3, .5, ORO), saetta(.57, .43, .6, .95, ORO), luce(.48, .16, .16, ORO)] },
    'armature/superior': { muovi: [0, -.01, .05, 0], snodi: [[.14, .58, .19, .3, .5, 10], [.86, .52, .2, .67, .48, -10], [.475, .29, .13, .48, .39, 3]], effetti: [luce(.86, .54, .24, CIANO), luce(.13, .57, .2, CIANO), luce(.42, .47, .16, BIANCO)] },
    'armature/infamous': { muovi: [0, -.015, .06, 0], sfondo: [0, 0, 0], snodi: [[.5, .45, .2, .5, .6, 3]], effetti: [saetta(.45, .0, .5, .4, CIANO, 1), saetta(.5, .3, .95, .5, CIANO, 1), saetta(.45, .3, .05, .5, CIANO, 1), luce(.52, .455, .16, VERDE), luce(.52, .755, .24, VERDE)] },
    'armature/ironheart': { muovi: [0, -.05, .09, -3], sfondo: [0, 0, 0], snodi: [[.33, .25, .17, .43, .27, 10], [.72, .25, .16, .6, .27, -10], [.62, .64, .14, .54, .57, 9]], effetti: [luce(.27, .245, .3, CIANO), luce(.745, .245, .3, CIANO), raggio(.42, .94, 90, .25, .1, FUOCO), schegge(.42, .95, .55, FUOCO), scia(90, BIANCO, 1)] },

    /* strappa la pagina ed esce */
    'archivio/01-iron-man-is-born': { muovi: [0, -.02, .13, 0], snodi: [[.18, .6, .22, .32, .72, 9], [.68, .54, .24, .55, .62, -9], [.4, .49, .17, .41, .62, 3]], effetti: [fuoco(.42, .62, .38, NERO, 1), schegge(.42, .7, .8, NERO), luce(.43, .67, .14, ORO)] },
    'archivio/02-whaboom': { libera: 0, muovi: [.03, -.06, .16, 10], sfondo: [0, 0, .07], snodi: [[.43, .32, .13, .44, .42, 10], [.61, .7, .17, .52, .56, -9]], effetti: [fuoco(.48, .5, .34, NERO, 1), schegge(.48, .5, 1, NERO), luce(.48, .52, .4, ORO, 1)] },
    /* i due pugni si cercano, l'energia sta in mezzo */
    'archivio/03-eredita-di-doom': { muovi: [0, 0, .03, 0], sfondo: [0, 0, 0], snodi: [[.24, .3, .2, .02, .32, 7], [.34, .4, .13, .2, .44, 6], [.3, .67, .19, .06, .62, -8], [.62, .65, .18, .82, .62, 8], [.78, .27, .16, .98, .3, -7]], effetti: [luce(.43, .555, .36, CIANO), saetta(.38, .31, .74, .29, CIANO), saetta(.43, .68, .57, .63, CIANO), schegge(.43, .55, .6, BIANCO)] },
    'archivio/04-extremis': { effetti: [luce(.57, .3, .24, CIANO), saetta(.57, .3, .38, .36, CIANO), saetta(.57, .3, .82, .27, CIANO), schegge(.2, .67, .22, ORO), luce(.68, .84, .16, FUOCO)] },
    'archivio/05-armatura-nera': { muovi: [0, -.01, .08, -2], sfondo: [0, 0, .04], snodi: [[.17, .16, .24, .3, .32, 11], [.76, .44, .2, .68, .3, -8], [.56, .16, .16, .55, .3, 3]], effetti: [luce(.475, .37, .4, ORO), luce(.17, .1, .3, FUOCO), saetta(.475, .37, .3, .8, ORO), saetta(.475, .37, .75, .45, ORO), schegge(.25, .5, .9, FUOCO)] },
    'archivio/06-go-for-flight': { muovi: [.02, -.035, .05, 2], snodi: [[.77, .8, .17, .88, .62, 9], [.67, .17, .19, .72, .32, -4]], effetti: [luce(.77, .805, .32, CIANO), raggio(.77, .82, 100, .3, .06, CIANO), luce(.55, .025, .14, CIANO), luce(.28, .23, .14, CIANO)] },
    'archivio/07-faboom-doom': { effetti: [raggio(.21, .135, 0, .8, .05, CIANO), luce(.21, .135, .24, CIANO), luce(.76, .13, .34, ROSA), schegge(.76, .13, .4, CIANO), luce(.85, .885, .2, CIANO)] },
    'archivio/08-maschera': { muovi: [0, -.012, .05, 0], sfondo: [.02, 0, .02], snodi: [[.63, .34, .19, .7, .46, 5], [.42, .64, .2, .42, .82, -5]], effetti: [luce(.72, .69, .16, CIANO), luce(.42, .62, .24, CIANO)] },
    'archivio/09-tony-cavi': { muovi: [0, 0, .06, -1], sfondo: [-.02, 0, .02], snodi: [[.24, .5, .22, .42, .47, 9], [.62, .23, .19, .62, .37, 4], [.8, .75, .2, .87, .45, -5]], effetti: [luce(.26, .505, .3, ORO), saetta(.26, .5, .55, .45, ORO), saetta(.28, .5, .4, .25, ORO), luce(.545, .455, .24, FUOCO), schegge(.26, .5, .4, ORO)] },
    'archivio/10-volo-caccia': { muovi: [-.03, -.05, .16, -4], sfondo: [.03, .02, .06], snodi: [[.27, .3, .17, .42, .25, 9], [.67, .45, .17, .55, .27, -9]], effetti: [luce(.265, .305, .26, CIANO), luce(.67, .455, .26, CIANO), scia(35, BIANCO, 1), raggio(.44, .72, 100, .4, .04, BIANCO)] },
    'archivio/11-macerie': { muovi: [0, -.015, .07, 0], sfondo: [0, .01, .03], snodi: [[.39, .23, .15, .42, .34, -9], [.62, .55, .12, .58, .42, -7], [.51, .23, .1, .52, .3, 4]], effetti: [luce(.385, .215, .34, BIANCO), luce(.5, .45, .7, ORO, 1), schegge(.5, .6, .9, FUOCO)] }
  };
})();
