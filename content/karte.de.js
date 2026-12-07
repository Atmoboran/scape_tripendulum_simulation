// Texts of chapter 3 (karte.html), loaded after content/texts.de.js.
window.TEXTS.pageTitle = 'Zwei Wetterkarten – Chaos-Pendel';
window.TEXTS.description = 'Ein vereinfachtes Wettermodell im Browser: zwei Wetterkarten, die sich am Anfang nur durch einen winzigen warmen Fleck unterscheiden – und wie daraus zwei verschiedene Wetterlagen werden.';

window.TEXTS.karte = {
  poster: {
    headline: 'Zwei Wetter­karten',
    lead: 'Fast dieselbe Wetterlage. Dieselben Naturgesetze. Zwei verschiedene Entwicklungen.'
  },
  stageAria: 'Schematische Wetterkarten A und B und ihr Unterschied: Farben zeigen die Temperatur, Linien die Strömung. Ein Thermometer zeigt die Wetterstation; Tippen versetzt sie, Thermometer und Abweichung in B verschiebt man durch Ziehen.',
  mapA: 'Karte A',
  mapB: 'Karte B',
  mapDiff: 'Unterschied B − A',
  km: '1000 km',
  legendTemp: 'Temperatur',
  legendTempEnds: ['−35 °C', '0', '+35 °C'],
  legendDiff: 'Unterschied B − A',
  legendDiffEnds: ['−4 °C', '0', '+4 °C'],
  station: {
    title: 'Wetterstation',
    aria: 'Temperatur an der Wetterstation in Karte A und Karte B über die Zeit'
  },

  spots: {
    label: 'Punkte',
    count: n => String(n),
    addAria: 'Weiteren Abweichungspunkt setzen',
    removeAria: 'Letzten Abweichungspunkt entfernen'
  },
  delta: {
    label: 'Abweichung in Karte B',
    none: 'keine Abweichung (Kontrolle)',
    scaleLow: '−1 °C kälter',
    scaleMid: '0',
    scaleHigh: 'wärmer +1 °C'
  },

  controlsNote: '<p>Zwei Karten, <b>A</b> und <b>B</b>, starten mit genau derselben Wetterlage. In B gibt es nur eine kleine <b>Abweichung</b> – so, als hätte man dort etwas ungenau gemessen: einen Fleck so groß wie Deutschland, ein paar Zehntel Grad wärmer oder kälter. Den Regler darunter stellst du von −1 bis +1 °C, in der Mitte gibt es keine Abweichung (Kontrolle: dann bleiben A und B genau gleich). Den gestrichelten Kreis kannst du in der Karte verschieben; mit <b>+</b> setzt du weitere Punkte (bis zu fünf), mit <b>−</b> nimmst du sie wieder weg.</p>' +
    '<p><b>Farben</b>: Temperatur in etwa 5 km Höhe, warm im Süden, kalt im Norden. <b>Linien</b>: die Strömung in dieser Höhe – der Wind weht an den Linien entlang, umso stärker, je dichter sie liegen, wie bei Isobaren auf der Wetterkarte. Die Karte <b>Unterschied B − A</b> (auf dem Handy: unten umschalten) zeigt, <b>wo</b> sich A und B unterscheiden: weiß, wo beide gleich sind, gelb, wo B wärmer ist, violett, wo B kälter ist. Ihre Farbskala ist nahe 0 gestreckt, damit man auch Zehntelgrade sieht.</p>' +
    '<p>Das <b>Thermometer</b> ist eine Wetterstation: Es misst in beiden Karten die Temperatur an diesem Ort und zeichnet sie auf – schwarz in A, orange in B. Zieh das Thermometer oder tipp in eine Karte, um die Station zu versetzen.</p>' +
    '<p><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 4l14 8-14 8V4z" fill="currentColor" stroke="none"/></svg></span> startet, daneben das <b>Tempo</b>. <span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg></span> startet beide noch einmal vom <b>selben</b> Anfang. <span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/><rect x="7.6" y="7.6" width="8.8" height="8.8" stroke-width="1.7"/><circle cx="10.2" cy="10.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="13.8" cy="13.8" r="1.1" fill="currentColor" stroke="none"/></svg></span> nimmt eine andere Wetterlage.</p>',

  tasks: {
    where: 'Vergleiche A und B, während die Zeit läuft (dabei hilft die Karte „Unterschied B − A“). Wo werden die Karten zuerst verschieden?',
    doneWhere: 'Der Unterschied bleibt nicht, wo er war: Die Strömung trägt ihn mit, und er wächst vor allem dort, wo warme und kalte Luft aufeinandertreffen und sich Wirbel bilden – an den Fronten.',
    station: 'Nach wie vielen Tagen zeigen A und B an der Wetterstation mehr als 2 °C Unterschied?',
    doneStation: d => 'Nach ' + d + ' Tagen. Am Anfang zeigen beide Stationen fast dasselbe Wetter – dann geht es auseinander. Für einen einzelnen Ort geht eine Vorhersage oft schon daneben, wenn die große Wetterlage noch ähnlich aussieht.',
    apart: 'Wie viele Tage dauert es, bis die Karten so verschieden sind wie die Wetterlagen von zwei zufälligen Tagen?',
    doneApart: d => 'Etwa ' + d + ' Tage. In echten Wettermodellen liegt diese Grenze bei rund zwei Wochen. Dieses Modell ist viel einfacher als die Atmosphäre: Es kennt keine Gewitter, keine Wolken, keine Berge.',
    smaller: 'Lass die Karten einmal mit einer Abweichung von 1,0 °C laufen und dann noch einmal mit 0,1 °C – 10-mal kleiner. Bleiben sie dann 10-mal länger gleich?',
    times: list => 'Völlig verschieden nach: ' + list,
    timeItem: (delta, days) => days + ' Tagen (bei ' + delta + ')',
    place: 'Spielt es eine Rolle, wo die Abweichung sitzt? Setz einen einzelnen Punkt an drei verschiedene Orte – etwa mitten in einen Wirbel, an eine Grenze zwischen warm und kalt und in eine ruhige Gegend – und lass die Karten jeweils laufen, bis sie völlig verschieden sind.',
    placeTimes: list => 'Völlig verschieden nach: ' + list + ' Tagen',
    donePlace: (a, b) => 'Zwischen ' + a + ' und ' + b + ' Tagen. An einer Front oder in einem Wirbel wächst die Abweichung anfangs schneller, in einer ruhigen Gegend etwas langsamer. Aber die Strömung trägt sie überall hin – früher oder später werden die Karten an jedem Ort verschieden. Der Ort verschiebt die Grenze um ein paar Tage, aufheben kann er sie nicht.',
    doneSmaller: (a, b, f) => 'Nein – nur etwa ' + a + ' statt ' + b + ' Tage. ' + f + '-mal genauer messen bringt nur einige Tage mehr. Darum verbessern Wetterdienste nicht nur die Messungen, sondern rechnen viele leicht verschiedene Läufe und geben Wahrscheinlichkeiten an.'
  },

  topics: {
    what: {
      title: 'Was wird hier simuliert?',
      body: '<p>Ein <b>stark vereinfachtes Modell der Atmosphäre</b> in mittleren Breiten, wie über Europa: <b>zwei übereinanderliegende Luftschichten</b> auf einer rotierenden Erde – das <b>Zweischichtenmodell</b> von Norman Phillips (1956), das erste Modell, mit dem ein Computer Wetter von selbst entstehen ließ.</p>' +
        '<p>Im <b>Süden</b> ist es <b>warm</b>, im <b>Norden kalt</b>. Dieser Temperaturunterschied treibt in der Höhe einen <b>Westwind</b> an – und er ist <b>instabil</b>: Von selbst bilden sich <b>Wellen und Wirbel</b>, die warme Luft nach Norden und kalte nach Süden tragen. Das sind die <b>Hoch- und Tiefdruckgebiete</b> unserer Breiten in ihrer einfachsten Form.</p>' +
        '<p>Gerechnet wird auf einem <b>Gitter von 64 × 32 Punkten</b> über ein Gebiet von 16 000 × 8000 km, alle <b>7,5 Minuten Modellzeit</b> ein Schritt – alles im Browser, auf jedem Gerät <b>exakt gleich</b>.</p>'
    },
    shows: {
      title: 'Was zeigt das Experiment – und was nicht?',
      body: '<p><b>Es zeigt:</b> Selbst wenn man die Naturgesetze genau kennt und exakt rechnet, <b>wächst ein winziger Unterschied</b> in den <b>Anfangsbedingungen</b> immer weiter – bis zwei Wetterlagen entstehen, die <b>nichts mehr miteinander zu tun</b> haben. Das Modell ist <b>deterministisch</b> (gleicher Anfang, gleiches Ergebnis – probier den Neustart) und trotzdem nur <b>begrenzt vorhersagbar</b>. Das ist <b>Chaos</b>.</p>' +
        '<p><b>Es zeigt nicht:</b> eine <b>echte Wettervorhersage</b>. Die Karte ist eine <b>schematische Region</b> ohne Länder, Meere und Berge; links und rechts schließt sie aneinander an wie ein Band um die Erde. Es gibt <b>keine Feuchtigkeit, keine Wolken, keinen Regen</b>. Die Temperaturen sind Abweichungen vom Mittel in etwa <b>5 km Höhe</b>, aus dem Modell umgerechnet – <b>grobe Werte, keine Messungen</b>.</p>'
    },
    measure: {
      title: 'Ist das wirklich Chaos – oder nur ein Rechenfehler?',
      body: '<p>Beide Karten werden <b>exakt gleich gerechnet</b>: Startet man B <b>ohne Abweichung</b>, bleiben A und B auf <b>jeder Stelle hinter dem Komma gleich</b>. Der Unterschied kommt also <b>nur von der Abweichung</b>.</p>' +
        '<p>In Testrechnungen wächst der Unterschied immer mit derselben <b>Verdopplungszeit von etwa anderthalb Tagen</b> – so, wie man es auch für echte Wettermodelle schätzt –, <b>egal wie klein</b> er anfangs ist, <b>egal wo</b> er sitzt und auch mit <b>halbem Zeitschritt</b>. Mit <b>schwächerem Temperaturgefälle</b> entstehen dagegen keine Wirbel, und der Unterschied <b>wächst nicht</b>. Die Einzelheiten stehen in der Dokumentation im Ordner <i>docs</i>.</p>'
    },
    weather: {
      title: 'Was heißt das für die Wettervorhersage?',
      body: '<p>Jede <b>Wettervorhersage</b> beginnt mit einer <b>Messung</b> des heutigen Zustands der Atmosphäre – und <b>keine Messung ist perfekt</b>. Das <b>Modell</b> rechnet diesen kleinen Fehler mit in die Zukunft, wo er <b>wächst</b>, wie du es hier siehst.</p>' +
        '<p>Darum rechnen Wetterdienste dieselbe Vorhersage <b>viele Male</b> mit leicht veränderten Anfangszuständen – ein <b>Ensemble</b>. Liegen die Ergebnisse <b>nah beieinander</b>, ist die Vorhersage sicher; <b>laufen sie auseinander</b>, gibt man <b>Wahrscheinlichkeiten</b> an. Nach etwa <b>zwei Wochen</b> sind alle Läufe so verschieden, dass sich das Wetter eines bestimmten Tages <b>nicht mehr vorhersagen</b> lässt.</p>'
    }
  }
};
