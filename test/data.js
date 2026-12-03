const events=[];const topics=['Klima','Haustechnik / HLK','Energie','Lowtech','Bauphysik / Feuchte','Raumluft / Gesundheit','Umwelt / CO₂','Kreislauf','Sanierung','Allgemeiner Holzbau','Architektur','Statik / Spezialkonstruktion','Projektleitung'];const defaults=[5,5,5,5,4,5,4,3,4,2,1,0,0];const mins=s=>{let [h,m]=s.split(':').map(Number);return h*60+m};function add(day,room,end,raw){let rows=raw.trim().split('\n').map(x=>x.split('|'));rows.forEach(([t,title,tag='',speaker='',desc=''],i)=>events.push({id:events.length,day,room,s:mins(t),e:mins(rows[i+1]?.[0]||end),title,tags:tag?tag.split(',').map(Number):[],speaker,desc}));}
add(2,'Tirol','21:00',`08:15|Empfang
08:55|Begrüssung
09:00|Gesundheitsrisiko Hitze: Warum Klimaanpassung im Bauwesen überlebenswichtig ist|0,5|Andrea Nakoinz – Temperatur & Taktik
09:30|Nachhaltige Quartiersentwicklung|0,6|Kees Christiaanse – ETH Zürich
10:00|Kirschgärten – Holzhybridquartier|9|Wolfgang Bogner – Eckpfeiler
10:30|Kaffeepause
11:00|Village im Dritten|9|Angela Lämmerhirt – ARE
11:30|Quartiersentwicklung Heilbronn|6|Wolf-Dieter Sprenger – Stadtsiedlung
12:00|Diskussion
12:45|Mittagspause
13:15|Empfang
13:45|Begrüssung
14:00|Weiterbauen im Bestand|8,9|Julia Selberherr – Wüest Partner
14:35|Bestandsbau im ländlichen Raum|8|Anna Moser – Moser und Hager
15:10|Aus-, Ein-, Auf- und Zubauen|8|Hannes Sampl – dunkelschwarz
15:45|Kaffeepause
16:15|Vorgefertigte Aussenwandmodernisierung|2,4,8|Stefan Krötsch – Hochschule Konstanz
16:50|Aufstockung und Nachverdichtung|9|Manfred Stieglmeier – FH Salzburg
17:25|Brandschutz bei Umbauten|11|Thomas Engel – TU München
18:00|Diskussion
18:30|Apéro
19:15|Abendessen`);
add(2,'Brüssel','18:30',`13:15|Empfang
13:45|Begrüssung
14:00|Neues und altes Holz|7,9|Stefan Krötsch – Hochschule Konstanz
14:35|Sinnlichkeit im Holzbau|10|Tobias Wulf – wulf architekten
15:10|Japanische Holzarchitektur|10|Koh Yokobatake – Sou Architectural Factory
15:45|Kaffeepause
16:15|Canuanã Internat|10|Gustavo Utrabo
16:50|Landwirtschaftlicher Bildungsbau|10|Sybille Caspar und Paul Wichert
17:25|Stadt, Dorf, Haus, Material|10|Rolf Mühlethaler
18:00|Diskussion`);
add(2,'Innsbruck','18:30',`13:15|Empfang
13:45|Begrüssung
14:00|Trägerverbindungen|11|Georg Flatscher – freiraum ZT
14:35|Anschlüsse quer zur Faser|11|Robert Jockwer – TU Dresden
15:10|Tragfähigkeit durch Reibung|11|Simon Aurand – KIT
15:45|Kaffeepause
16:15|Ermüdung von Schrauben|11|Mike Sieder und Moritz Tronnier – TU Braunschweig
16:50|Erdbebensichere Verbindungen|11|Steve Pryor – Simpson Strong-Tie
17:25|Lastumlagerung bei Stabdübeln|11|Katharina Sroka – Empa / ETH
18:00|Diskussion`);
add(2,'Orangerie','18:30',`13:15|Empfang
13:45|Begrüssung
14:00|DB-Campus Erfurt|12|Tom Kaden – Kaden+
14:40|Lean-Produktion und IPD|12|Thomas Wehrle – Erne
15:20|Diskussion
15:45|Kaffeepause
16:15|Integrierte Projektabwicklung|12|Ivo Lenherr – fsp
16:50|Lean Construction|12|Claus Nesensohn – HFT Stuttgart
17:25|Digitalisierung / Design Build (Block)|12|Philipp Hirt – Rhomberg; David Renggli – Renggli
18:05|Diskussion`);
add(2,'Strassburg','18:30',`13:15|Empfang
13:45|Holz-Innovationsnetzwerk|6|Elfriede Moser; Alfred Kammerhofer – BAFU
14:00|EU-Wohnbau und Waldforschung (Block)|6|Stefan Moser – EU; Kari Korhonen – Finnland
14:40|CO₂-arme Gebäude / HORTUS (Block)|2,3,6|Pablo van der Lugt – TU Delft; Johannes Eisenhut – Senn; Richard Jussel – Blumer-Lehmann|Energetische Amortisation des HORTUS, Timber Truth und Diskussion.
16:00|Kaffeepause
16:30|Finanzierung, Raiqa, Sägewerke (Block)|12|Georg Weiers; Florian Flunger-Lang; Hannes Plackner; Erich Wiesner
17:45|Abschluss`);
add(3,'Tirol','22:00',`07:45|Empfang
08:10|Begrüssung
08:20|Zukunft Holzbau – Impulse|9|Erich Wiesner; Katharina Lehmann; Markus Derix
08:50|Podium Holzbau|9|Pirmin Jung; Konrad Merz; Ben de Sain; Uwe Germerott
09:50|Holzpolitik|6|Georg Rappold – WoodPop
10:00|Kaffeepause
10:30|ABN AMRO Bank|9|David Häring – Häring
11:00|UCB Campus – Freiform|11|Rensteph Thompson; Calum Campbell
11:40|Logistikzentrum Lelystad|11|Johannes Rebhahn – Wiehag
12:10|Flughafen Zürich Dock A|9|Pirmin Jung
12:40|Mittagspause
14:10|Woodscraper – zirkulärer Hochbau|7|Klaus Günter; Josef Amler
14:40|SAWA Rotterdam|9|Maximilian Pirschel
15:10|Tokyo Marine Building|11|Hiroko Nakatani; Katsuhito Yoshizawa
15:50|Kaffeepause
16:20|Holz und Wohlbefinden|5|Noel Wibrand – Dorte Mandrup
16:50|Healing Architecture – Kinderhaus|5|Thomas Lechner – LP architektur
17:20|Gesundheit als Marktwert|5|Richard Jussel – Blumer-Lehmann
17:50|Diskussion
18:00|Kaffeepause
18:30|Flixbus-Unternehmensgeschichte|12|Daniel Krauss
19:10|Ehrungen
20:00|Abendessen`);
add(3,'Brüssel','18:30',`10:30|Begrüssung
10:45|Mut zur Einfachheit (Diskussionsforum)|1,2,3|Dagmar Fritz-Kramer – Bau-Fritz; Ernst Böhm – B&O; Andy Senn; Andreas Duschl – Duschl Ingenieure|Reduzierte technische Anlagen, Gebäudetyp e, robuste und bezahlbare Gebäude.
12:40|Mittagspause
14:00|Einführung
14:10|Holzemissionen|5|Martin Ohlmeyer – Thünen-Institut
14:35|VOCs im Fokus: Erforschung der gesundheitlichen Auswirkungen von Holzemissionen und biologischen Innenraumbelastungen|5,1|Prof. Dr. Ulrich Zißler, Technische Hochschule Rosenheim (DE)
15:00|VOC-Messverfahren|5,1|Waldemar Bothe – IQUH
15:25|Diskussion
15:50|Kaffeepause
16:20|Qualitätssicherung Feuchteschutz|4|Robert Heinicke – Büro für Architektur, Energie und Bauphysik
16:45|Reparierbarkeit und reversible Prozesse|7,4|Helmut König – Herz & Lang
17:10|Ausbildung Feuchteschutz|4|Ulrich Zißler; Karlheinz Weinisch
17:30|Diskussion
18:00|Kaffeepause`);
add(3,'Innsbruck','18:30',`10:30|Selbstformende Gittertragwerke|11|Sebastian Hoyer – Leibniz Universität
11:00|The Tree and the Truss|11|Miguel Chávez Cornejo – AA School
11:30|Komplexe Geometrie|11|Edyta Augustynowicz; Thomas Wehrle
12:00|Sanierung Multihalle Mannheim|8,11|Christian Rosenkranz – Fast + Epp
12:30|Diskussion
12:40|Mittagspause
14:10|Recycling Brettschichtholz|7,11|Andreas Weidenhiller – Holzforschung Austria
14:40|Ressourceneffizientes CLT|6,11|David Riggenbach; Christoph Fuhrmann
15:10|Kiri3|11|Albino Angeli – Xlam Dolomiti
15:40|Diskussion
15:50|Kaffeepause
16:20|Universität Newcastle|9|Gianluigi Traetta – Rubner
16:50|Ontario Bürogebäude|9|Carol Phillips
17:20|Museum Reutlingen|9|Tobias Döbele
17:50|Diskussion
18:00|Kaffeepause`);
add(3,'Strassburg','16:30',`10:30|Einführung
10:40|Balkenmodellierung|11|Felice Körner – Linnaeus University
11:00|Alternative Lastpfade|11|Cedric Wenger – ETH
11:20|Reibung und Schraubensteifigkeit|11|Noah Steigmiller – TH Rosenheim
11:40|Picture Frame Test|11|Klaas Hurling – TU München
12:00|Stützen-Träger-Systeme|11|Victor Paganini Cintra – BFH
12:20|Feuchte in Holz-Beton-Verbunddecken|4|Tanja Böhm – OTH Regensburg
12:40|Mittagspause
14:00|Digitaler Auftragsprozess|12|Lucas Heider – TH Rosenheim
14:20|Thermisches Modell für Lehm-Brandschutzplatten|4,11|Julia Huber – TU München
14:40|KI-Arbeitsprozesse|12|Carina Zott – TU Graz
15:00|Energetische Sanierung historischer Holzgebäude|2,8|Rukiye Kapci – NTNU Trondheim
15:20|Wiederverwendung Bauholz|7|Bilge Arslan; Simon Knorr; Anishwar Tirupathur – Universität Stuttgart
15:40|Energieeffizienter Fenstereinbau|2,4|Róbert Veljačik – TU Zvolen
16:00|Kaffeepause`);
add(4,'Tirol','13:20',`08:30|Einführung
08:40|Schulcampus Hittisau|9|Matthias Eisele; Matthias Bär
09:10|Campus Biel/Bienne|9|Sebastian Wissing; Benedikt Zürcher
09:40|Martin-Behaim-Gymnasium|9|Sven Joerges
10:10|Kaffeepause
10:40|Building A Forest|9|Keisuke Okamoto – Takenaka
11:10|Luniq Bremerhaven – Lowtech und zirkulär|1,3,7|Lorenz Einzinger; Jörg Finkbeiner|Lowtech-Gründerzentrum und zirkuläres Gebäudekonzept.
11:40|Paradise SE11 London|6,9|Joe Jack Williams – Bywater
12:10|Diskussion
12:20|Mittagspause`);
add(4,'Brüssel','13:20',`08:30|Sporthalle und Musikschule Rombach|11|Julian Weigele
09:00|Multisporthalle Lille|11|Agnes Weilandt; Thomas Schaumberger
09:30|Guithard-Turnhalle|11|Victor Martin
10:00|Kaffeepause
10:30|Tragwerk aus Gebrauchtholz|7,11|Sina Jansen; Uwe Seiler
11:00|Holzhallen Logistik|11|Jan Heinrichs
11:30|Produktions- und Bürogebäude|9,11|Daniel Alpiger
12:00|Diskussion
12:20|Mittagspause`);
add(4,'Innsbruck','16:05',`08:30|Dauerhaftigkeit und Feuchte bei Ingenieurbauten|11,4|Michael Gstettner
09:00|Holz-Beton-Brücke Kinzig|11|Frank Miebach
09:30|Radwegbrücke Traun|11|Michael Arminger
10:00|Kaffeepause
10:30|Holzbrücken StructureCraft|11|Gerald A. Epp
11:00|Franklin-Steg Mannheim|11|Juliane Deubel
11:30|Wildtierbrücke Köppingen|11|Stefan Beer
12:00|Diskussion
12:20|Mittagspause
13:20|Einleitung
13:30|Traditioneller japanischer Holzbau|9|Kaori Fujita – University of Tokyo
14:00|Moderner japanischer Holzbau|9|Masahiro Inayama – University of Tokyo
14:30|Skelettbausysteme|9,11|Aridona Kuliqi
15:00|Nordische Stabkirchen bis Holzhochhäuser|9|Rune Abrahamsen
15:30|Diskussion
15:40|Imbiss
16:00|Abschluss`);
add(4,'Orangerie','13:20',`08:30|Stadtklima und Klimaanpassung (Block)|0,5|Elisabeth Endres – TU Braunschweig; Sophie Arzberger – TU München|Städtischer Hitzestress, Vegetation, Mikroklima und Gesundheit.
10:00|Kaffeepause
10:45|Begrünte Gebäudehüllen und Stadtgrün (Block)|0,4|Manfred Stieglmeier – FH Salzburg; Ferdinand Ludwig – TU München|Fassadenbegrünung, GreenTES, klimatische Wirksamkeit und Kosten.
12:20|Mittagspause`);
