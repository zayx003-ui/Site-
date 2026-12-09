// Contenu de révision : anciens partiels de R3.03 Génétique et biologie moléculaire (J. Hérault),
// 24/11/2023 et 22/11/2024. Questions regroupées par thème. Pour chaque question :
//  - q      : l'énoncé (tel qu'il est tombé)
//  - years  : années où la question (ou une question quasi identique) est tombée
//  - expl   : explication « je ne comprends pas » (HTML simple, contenu statique rédigé ici)
//  - ans    : la réponse attendue au partiel
//  - trap   : (facultatif) l'erreur faite sur les copies corrigées et ce que le correcteur attendait
// Les réponses sont rédigées d'après le cours classique de BUT GB et les annotations des copies corrigées ;
// en cas de doute, c'est le cours de l'enseignant qui fait foi.

export const REVISION_SUBJECTS = [
  {
    id: 'r303',
    code: 'R3.03',
    title: 'Génétique et biologie moléculaire',
    exam: 'Partiel écrit · 1 h 30 · aucun document',
    sourceNote: 'D’après les partiels du 24/11/2023 et du 22/11/2024 (même enseignant, même structure : exercice de cytogénétique sur 6, exercice RFLP sur 8, questions de cours sur 6, ramenés sur 20).',
    structure: [
      ['Exercice 1 · Cytogénétique (6 pts)', 'Une translocation chez un parent + fausses couches : définition, protocole du caryotype, formule chromosomique, échiquier de croisement.'],
      ['Exercice 2 · RFLP (8 pts)', 'Arbre généalogique d’une maladie autosomique récessive : sigle, protocole Southern, porteurs/malades, carte de restriction, diagnostic prédictif.'],
      ['Questions de cours (6 pts)', 'Outils de biologie moléculaire, diagnostic génotypique, cytogénétique conventionnelle et moléculaire.'],
    ],
    themes: [
      {
        id: 'cyto-ex',
        title: 'Exercice de cytogénétique (translocations)',
        intro: 'Tombe à chaque fois sur 6 points. 2023 : mère porteuse d’une translocation centrique 15;21, enfant trisomique. 2024 : père porteur d’une translocation réciproque 3;11, fausses couches.',
        questions: [
          {
            id: 'tc-def', years: [2023, 2024],
            q: 'Définir une translocation centrique. (2024 : « Définir une translocation centrique » en question de cours ; 2023 : dans l’exercice.)',
            expl: `<p>Une <b>translocation</b>, c’est un morceau de chromosome qui se retrouve sur un autre chromosome. Il en existe deux grandes sortes : la <b>réciproque</b> (deux chromosomes échangent un morceau) et la <b>centrique</b>.</p>
<p>La translocation centrique ne concerne que les chromosomes <b>acrocentriques</b> : ce sont ceux dont le centromère est tout en haut, avec des bras courts (p) minuscules. Chez l’humain : 13, 14, 15, 21 et 22.</p>
<p>Imagine deux de ces chromosomes qui se cassent juste au niveau du centromère : leurs deux <b>bras longs (q)</b> se soudent ensemble et forment un seul gros chromosome (le « chromosome dérivé »). Les deux petits bras courts sont perdus, mais ils ne contiennent que des gènes répétés (ADN ribosomique) présents ailleurs : on ne perd rien d’important.</p>
<p>Résultat : la personne n’a plus que <b>45 chromosomes</b>, mais tout son matériel génétique utile est là → elle est en bonne santé (porteuse <b>équilibrée</b>). Le problème apparaît pour ses enfants (gamètes déséquilibrés).</p>`,
            ans: `<p>Anomalie de structure due à <b>deux cassures</b> au niveau (ou à proximité) des <b>centromères</b> de <b>deux chromosomes acrocentriques</b> (13, 14, 15, 21, 22), suivie de la <b>fusion de leurs bras longs</b> en un seul chromosome dérivé (souvent dicentrique ou monocentrique). Les bras courts sont perdus sans conséquence. Le porteur a <b>45 chromosomes</b> et est <b>équilibré</b> (phénotype normal), mais risque des gamètes déséquilibrés.</p>`,
            trap: 'Sur les copies : « délétion de l’extrémité d’un chromosome » ou oubli du mot « acrocentrique » → points perdus. Les mots qui rapportent : 2 cassures, centromère, acrocentriques, fusion des bras longs, 45 chromosomes, équilibré.',
          },
          {
            id: 'tc-nom', years: [2023],
            q: 'Quel autre nom désigne une translocation centrique ?',
            expl: '<p>Elle porte le nom du biologiste qui l’a décrite, W. R. B. Robertson. C’est la question la plus facile du sujet : 0,25 point perdu en 2023 parce que la copie a répondu « dicentrique » (c’est une caractéristique du chromosome obtenu, pas le nom de la translocation).</p>',
            ans: '<p><b>Translocation robertsonienne</b> (ou fusion centrique).</p>',
          },
          {
            id: 'tr-def', years: [2024],
            q: 'Définir une translocation réciproque.',
            expl: `<p>Ici, <b>deux chromosomes non homologues</b> (par ex. le 3 et le 11) se cassent chacun <b>une fois</b>, puis <b>échangent</b> les morceaux situés après la cassure. Le chromosome 3 récupère un bout du 11 et inversement.</p>
<p>Comme rien n’est perdu ni ajouté, le porteur a toujours 46 chromosomes et tout son matériel : il est <b>équilibré</b> et en bonne santé. Mais à la méiose, il peut fabriquer des gamètes qui ont un morceau en trop et un morceau en moins → fausses couches ou enfant malformé.</p>`,
            ans: '<p>Anomalie de structure résultant d’<b>une cassure sur chacun de deux chromosomes non homologues</b>, avec <b>échange réciproque</b> des segments situés au-delà des points de cassure. Pas de perte ni de gain de matériel : le porteur est <b>équilibré</b> (46 chromosomes, phénotype normal) mais produit des gamètes déséquilibrés.</p>',
            trap: 'La copie de 2024 a eu 1/1,25 : il manquait « non homologues » et la notion de porteur équilibré.',
          },
          {
            id: 'caryo-proto', years: [2023, 2024],
            q: 'Proposer un protocole détaillé permettant d’obtenir le caryotype de ces deux personnes.',
            expl: `<p>But : voir les chromosomes au microscope. Or on ne les voit bien que quand la cellule est <b>en division, en métaphase</b> (chromosomes condensés). Il faut donc :</p>
<ol><li>des cellules qui se divisent → on prend des <b>lymphocytes</b> du sang et on les <b>force à se diviser</b> avec un mitogène (la PHA) ;</li>
<li>les <b>bloquer en métaphase</b> → colchicine (elle empêche le fuseau de se former) ;</li>
<li><b>écarter les chromosomes</b> les uns des autres → choc hypotonique (la cellule gonfle) ;</li>
<li>les <b>figer</b> → fixateur de Carnoy ;</li>
<li>les <b>étaler et colorer</b> pour voir les bandes → étalement sur lame + bandes G (trypsine + Giemsa) ;</li>
<li><b>observer, compter, classer</b>.</li></ol>
<p>Astuce mémoire : « <b>Cultiver – Bloquer – Gonfler – Fixer – Étaler – Colorer – Lire</b> ».</p>`,
            ans: `<ol>
<li><b>Prélèvement</b> de 2 à 5 mL de sang veineux périphérique sur <b>héparine</b> (anticoagulant qui ne bloque pas la culture).</li>
<li><b>Mise en culture</b> des lymphocytes : milieu de culture (RPMI) + sérum de veau fœtal + antibiotiques + <b>phytohémagglutinine (PHA)</b>, mitogène qui déclenche les divisions ; <b>72 h à 37 °C</b>.</li>
<li><b>Blocage en métaphase</b> par la <b>colchicine</b> (inhibe la formation du fuseau mitotique).</li>
<li><b>Choc hypotonique</b> (KCl 0,075 M) sur le culot après centrifugation : les cellules gonflent → bonne dispersion des chromosomes.</li>
<li><b>Fixation</b> par le <b>Carnoy</b> (méthanol / acide acétique 3:1), plusieurs lavages.</li>
<li><b>Étalement</b> de quelques gouttes sur lame.</li>
<li><b>Dénaturation + coloration</b> : bandes G (trypsine puis <b>Giemsa</b>) ou bandes R.</li>
<li><b>Observation</b> au microscope (objectif × 100), <b>comptage</b> d’au moins 20 mitoses, <b>classement</b> des chromosomes (caryotype) et écriture de la <b>formule chromosomique</b>.</li></ol>`,
            trap: 'Les deux copies ont eu 1,25/1,75 à 1,75/1,75 : il faut citer chaque réactif ET son rôle (PHA = mitogène, colchicine = blocage métaphase, hypotonique = gonflement, Carnoy = fixation).',
          },
          {
            id: 'formule-2023', years: [2023],
            q: '2023 · Écrire la formule chromosomique du père (sans anomalie) et de la mère (translocation centrique 15;21) selon la nomenclature internationale.',
            expl: `<p>Une formule chromosomique s’écrit toujours : <b>nombre total de chromosomes, chromosomes sexuels, anomalie</b>.</p>
<p>La mère a perdu un chromosome « libre » (le 15 et le 21 sont fusionnés en un seul) → <b>45</b>. C’est une femme → <b>XX</b>. Puis l’anomalie : <code>der(15;21)</code> = chromosome dérivé des chromosomes 15 et 21, et entre parenthèses les points de cassure : <code>(q10;q10)</code>, car « q10 » désigne le centromère côté bras long.</p>
<p>On peut aussi écrire <code>rob(15;21)(q10;q10)</code> (rob = robertsonienne).</p>`,
            ans: '<p>Père : <b>46,XY</b><br>Mère : <b>45,XX,der(15;21)(q10;q10)</b> (ou 45,XX,rob(15;21)(q10;q10))</p>',
            trap: 'La copie a écrit « t(15;21) » : pour une translocation centrique on écrit der ou rob, pas t (0,5/1).',
          },
          {
            id: 'formule-2024', years: [2024],
            q: '2024 · Écrire la formule chromosomique de la femme (normale) et du conjoint (translocation réciproque entre le 3, cassure q26.1, et le 11, cassure p14).',
            expl: `<p>Translocation réciproque → rien n’est perdu → toujours <b>46</b> chromosomes. On écrit <code>t(3;11)</code> (t = translocation, le plus petit numéro d’abord) puis les points de cassure <b>dans le même ordre</b> : d’abord celui du 3 (q26.1), ensuite celui du 11 (p14).</p>`,
            ans: '<p>Femme : <b>46,XX</b><br>Conjoint : <b>46,XY,t(3;11)(q26.1;p14)</b></p>',
            trap: 'La copie a écrit « der(3;11) » : der est réservé au chromosome dérivé déséquilibré (ou à la translocation centrique) ; ici c’est t(3;11) → 0,8/1.',
          },
          {
            id: 'echiquier-2023', years: [2023],
            q: '2023 · Quelle est la probabilité pour ce couple d’avoir un autre enfant trisomique ? Échiquier de croisement avec les chromosomes 15 et 21 des gamètes (le chromosome dérivé se classe avec le 15). Comment expliquer les fausses couches ?',
            expl: `<p>Le père (normal) donne toujours un gamète « 15 + 21 ».</p>
<p>La mère a 3 chromosomes concernés : le <b>15 normal</b>, le <b>21 normal</b> et le <b>dérivé (15+21 collés)</b>. À la méiose ils se répartissent en 2 pôles → 6 gamètes possibles (3 façons de couper le trio en deux) :</p>
<table class="rv-table"><thead><tr><th>Gamète maternel</th><th>+ gamète paternel 15, 21</th><th>Enfant</th></tr></thead><tbody>
<tr><td>der(15;21)</td><td>der + 15 + 21</td><td>Porteur équilibré, comme la mère (45 chr.) → normal</td></tr>
<tr><td>15 + 21</td><td>15,15 + 21,21</td><td>Caryotype normal (46)</td></tr>
<tr><td>der(15;21) + 21</td><td>der + 15 + 21,21</td><td><b>Trisomie 21</b> par translocation (46 chr.) → viable</td></tr>
<tr><td>15 seul</td><td>15,15 + 21</td><td>Monosomie 21 → non viable</td></tr>
<tr><td>der(15;21) + 15</td><td>der + 15,15 + 21</td><td>Trisomie 15 → non viable</td></tr>
<tr><td>21 seul</td><td>15 + 21,21</td><td>Monosomie 15 → non viable</td></tr></tbody></table>
<p>Un enfant trisomique a donc 3 fois le matériel du 21 : deux 21 libres + le 21 collé au 15. Les 3 combinaisons non viables expliquent les fausses couches précoces.</p>`,
            ans: `<p>Théoriquement <b>1/6</b> des conceptions donne une trisomie 21 (par translocation), soit <b>1/3 des grossesses viables</b> (3 combinaisons viables : normal, porteur équilibré, trisomique 21).</p>
<p><b>Fausses couches</b> : les 3 autres combinaisons (monosomie 21, monosomie 15, trisomie 15) sont <b>déséquilibrées et non viables</b> → avortement spontané précoce. (En pratique le risque observé de trisomie 21 est plus faible que le calcul théorique, mais au partiel on donne le raisonnement de l’échiquier.)</p>`,
            trap: 'La copie a laissé l’échiquier presque vide (0,25/1,75) : il faut écrire TOUS les gamètes maternels possibles, pas seulement le chromosome transloqué.',
          },
          {
            id: 'echiquier-2024', years: [2024],
            q: '2024 · Probabilité pour cette femme de mener à terme une prochaine grossesse ? Échiquier avec les chromosomes 3 et 11 des gamètes maternels et paternels et caryotypes des descendants. Peut-on expliquer les fausses couches ?',
            expl: `<p>Nommons les chromosomes du père : <b>3</b> et <b>11</b> normaux, <b>der(3)</b> (le 3 qui porte au bout un morceau de 11) et <b>der(11)</b> (le 11 qui porte un morceau de 3). La mère donne toujours <b>3 + 11</b> normaux.</p>
<p>Gamètes paternels (version simplifiée attendue au partiel, 4 cas) :</p>
<table class="rv-table"><thead><tr><th>Gamète paternel</th><th>Enfant (+ 3, 11 de la mère)</th><th>Issue</th></tr></thead><tbody>
<tr><td>3 + 11</td><td>46,XX ou XY</td><td>Normal</td></tr>
<tr><td>der(3) + der(11)</td><td>46,t(3;11)(q26.1;p14)pat</td><td>Porteur équilibré → normal</td></tr>
<tr><td>der(3) + 11</td><td>46,der(3)t(3;11)(q26.1;p14)pat</td><td>Monosomie partielle 3q26.1→qter + trisomie partielle 11p14→pter → fausse couche</td></tr>
<tr><td>3 + der(11)</td><td>46,der(11)t(3;11)(q26.1;p14)pat</td><td>Trisomie partielle 3q26.1→qter + monosomie partielle 11p14→pter → fausse couche</td></tr></tbody></table>
<p>Pourquoi « monosomie / trisomie partielle » : un enfant qui reçoit der(3) + un 11 normal (et le 3 et le 11 de la mère) a le bout de 11p <b>en 3 exemplaires</b> et le bout de 3q <b>en 1 seul exemplaire</b>.</p>`,
            ans: `<p>Probabilité de mener à terme : <b>1/2</b> (2 combinaisons équilibrées sur 4 : normal ou porteur équilibré).</p>
<p>Oui, les fausses couches s’expliquent : les gamètes déséquilibrés du père (der(3)+11 ou 3+der(11)) donnent des embryons avec une <b>trisomie partielle</b> d’un segment et une <b>monosomie partielle</b> de l’autre → <b>non viables</b>.</p>`,
            trap: 'Correcteur : « précisez les types d’anomalies » et « indiquez les gamètes possibles ». Écrire « fausse couche » ne suffit pas : il faut dire quel segment est en 3 exemplaires et lequel en 1.',
          },
        ],
      },
      {
        id: 'rflp',
        title: 'Exercice RFLP et diagnostic prédictif',
        intro: 'Tombe à chaque fois sur 8 points : maladie autosomique récessive, arbre généalogique, haplotypes. 2023 : RFLP multiallélique (MstI, bande constante 4 kb). 2024 : RFLP biallélique à plusieurs sites (BamHI, bande constante 2 kb).',
        questions: [
          {
            id: 'rflp-sigle', years: [2023, 2024],
            q: 'Que signifie le sigle RFLP ? (2023 : quel autre nom désigne un RFLP multiallélique ?)',
            expl: `<p>Quand on coupe l’ADN avec une enzyme de restriction, on obtient des fragments. Si deux personnes n’ont pas les mêmes sites de coupure (ou pas la même distance entre deux sites), les fragments n’ont pas la même taille : c’est un <b>polymorphisme de longueur des fragments de restriction</b>.</p>
<p>Deux origines possibles :</p>
<ul><li><b>biallélique</b> : un site de coupure est présent ou absent (2 allèles) ;</li>
<li><b>multiallélique</b> : entre deux sites fixes, il y a une séquence répétée un nombre variable de fois → plein de tailles possibles. On l’appelle alors <b>VNTR</b> (minisatellite).</li></ul>`,
            ans: '<p><b>RFLP = Restriction Fragment Length Polymorphism</b> (polymorphisme de longueur des fragments de restriction).<br>Un RFLP multiallélique s’appelle un <b>VNTR</b> : <i>Variable Number of Tandem Repeats</i> (minisatellite).</p>',
            trap: '2024 : « Resistance Fragment… » → 0,35/0,5. C’est bien « Restriction ».',
          },
          {
            id: 'southern', years: [2023, 2024],
            q: 'Sachant que l’analyse du RFLP se fait par une sonde avec MstI (2023) / BamHI (2024) comme endonucléase de restriction, proposez un protocole détaillé pour un diagnostic génotypique.',
            expl: `<p>C’est le <b>Southern blot</b>. L’idée : couper tout l’ADN, trier les morceaux par taille, puis ne « faire briller » que les morceaux qui nous intéressent grâce à une sonde.</p>
<ol><li>Récupérer l’ADN (sang → extraction) et vérifier qu’il est propre et en quantité suffisante.</li>
<li>Le couper avec l’enzyme du sujet (MstI ou BamHI).</li>
<li>Trier les morceaux par taille : électrophorèse en gel d’agarose.</li>
<li>Les rendre simple brin (NaOH) pour que la sonde puisse s’y coller.</li>
<li>Les transférer du gel (fragile) vers une membrane solide : c’est le « blot ».</li>
<li>Bloquer les endroits libres de la membrane (préhybridation) pour que la sonde ne colle pas n’importe où.</li>
<li>Ajouter la sonde marquée et dénaturée → elle s’hybride aux fragments complémentaires.</li>
<li>Laver l’excès, puis révéler (autoradiographie) → on voit les bandes et on lit leur taille.</li></ol>`,
            ans: `<ol>
<li><b>Prélèvement</b> de sang sur EDTA de chaque membre de la famille.</li>
<li><b>Extraction de l’ADN</b> génomique (lyse, protéinase K, phénol-chloroforme ou kit), <b>contrôle qualité / quantité</b> (DO 260/280).</li>
<li><b>Digestion</b> par l’endonucléase de restriction (<b>MstI</b> ou <b>BamHI</b>).</li>
<li><b>Électrophorèse</b> en gel d’agarose avec un <b>marqueur de taille</b>.</li>
<li><b>Dénaturation</b> de l’ADN dans le gel par la <b>soude (NaOH)</b>.</li>
<li><b>Transfert</b> de l’ADN simple brin sur <b>membrane</b> de nylon/nitrocellulose (capillarité) et <b>fixation irréversible</b> (UV ou 80 °C).</li>
<li><b>Préhybridation</b> : saturation des sites non spécifiques (ADN de sperme de saumon, Denhardt).</li>
<li><b>Marquage</b> de la sonde (radioactif ³²P ou froid) et <b>dénaturation</b>.</li>
<li><b>Hybridation</b> sonde / ADN cible.</li>
<li><b>Lavages</b> de stringence (élimination de la sonde non hybridée).</li>
<li><b>Révélation</b> par autoradiographie, lecture des tailles des fragments → haplotypes.</li></ol>`,
            trap: '2023 : 1,5/2,25 (« prélèvement de ? » : préciser sang sur EDTA ; marqueur de taille oublié). 2024 : 0/2,25 parce que la question n’a pas été traitée — c’est pourtant la même question les deux ans.',
          },
          {
            id: 'porteurs', years: [2023, 2024],
            q: 'À partir des informations sur la famille, précisez sur l’arbre généalogique les individus porteurs sains et malades.',
            expl: `<p><b>Règle de la maladie autosomique récessive</b> : il faut <b>2 allèles mutés</b> pour être malade. Donc :</p>
<ul><li>un malade a reçu un allèle muté de <b>chacun</b> de ses parents → <b>ses deux parents sont porteurs obligatoires</b> (s’ils ne sont pas malades eux-mêmes) ;</li>
<li>tous les <b>enfants d’un malade</b> sont au moins porteurs ;</li>
<li>quelqu’un « sans antécédent familial » qui entre dans la famille est considéré <b>sain</b> (non porteur).</li></ul>
<p>On remonte l’arbre à partir de chaque malade.</p>
<p><b>2023</b> : malades II4, III1, IV1. Parents de II4 → I1 et I2 porteurs. Parents de III1 → II1 et II2 porteurs. Parents de IV1 → III4 et III5 porteurs. III5 est fils de II5 et II6 ; II6 est sain (énoncé) → c’est <b>II5</b> qui lui a transmis l’allèle : II5 porteur.</p>
<p><b>2024</b> : malades III1, IV2 et la <b>sœur de I1</b> (« sœur du grand-père paternel de III4 », à ajouter sur l’arbre). Parents de III1 → II1 et II2 porteurs. Parents de IV2 → III3 et III4 porteurs. III4 tient son allèle de son père II4 (II5 est sain) ; II2 et II4 sont frères, enfants de I1 et I2 ; I2 est sain → c’est <b>I1</b> qui est porteur (cohérent avec sa sœur malade).</p>`,
            ans: `<p><b>2023</b> — Malades : II4, III1, IV1. Porteurs sains (obligatoires) : I1, I2, II1, II2, II5, III4, III5.</p>
<p><b>2024</b> — Malades : sœur de I1, III1, IV2. Porteurs sains : I1, II1, II2, II4, III3, III4 (et d’après les haplotypes : III6). Sains : I2, II5 (énoncé), II3, III5, IV1 (d’après les haplotypes).</p>`,
            trap: '2023 : 0/0,5 (question oubliée sur l’arbre). 2024 : penser à dessiner la sœur de I1 sur l’arbre (demandé explicitement).',
          },
          {
            id: 'carte-2023', years: [2023],
            q: '2023 · À partir des haplotypes (I1 : 7–10 ; I2 : 9–13 ; II1 : 10–15 ; II2 : 7–9 ; II3 : 9–10 ; II4 : 7–13 ; II5 : 10–13 ; II6 : 7–15 ; III1 : 7–15 ; III2 : 9–10 ; III4 : 13–15 ; III5 : 7–13 ; III6 : 7–10 ; III7 : 13–15 kb), proposez une carte de restriction et positionnez la sonde (bande constante de 4 kb).',
            expl: `<p>Ici on a <b>5 tailles différentes</b> (7, 9, 10, 13, 15 kb) : ce n’est pas un site présent/absent, c’est une <b>répétition en tandem (VNTR)</b> dont le nombre de copies varie entre les allèles. Les deux sites MstI qui l’encadrent sont fixes, c’est la distance entre eux qui change.</p>
<p>La « bande constante de 4 kb » : la sonde déborde sur un fragment voisin, délimité par deux sites MstI <b>fixes</b>, qui fait 4 kb chez tout le monde.</p>
<pre class="rv-pre">MstI       MstI                                      MstI
 |── 4 kb ──|──[répétition][répétition]…(n fois)──────|
      ══════════════ sonde ══════════════
     bande constante   fragment variable : 7, 9, 10, 13 ou 15 kb</pre>`,
            ans: `<p>Deux sites MstI fixes délimitent un fragment de <b>4 kb</b> (bande constante, vue chez tous), suivi d’un fragment contenant un <b>VNTR</b> limité par un troisième site MstI : sa taille varie selon le nombre de répétitions (<b>7, 9, 10, 13 ou 15 kb</b>). La <b>sonde chevauche le site MstI</b> commun aux deux fragments → elle révèle la bande de 4 kb + les 2 allèles variables de chaque individu.</p>`,
            trap: 'Copie : 0,75/1 — la sonde doit couvrir à la fois le fragment constant et le fragment variable.',
          },
          {
            id: 'carte-2024', years: [2024],
            q: '2024 · À partir des haplotypes (fragments 3/4/5, 3/9, 7/5 ou 12 kb), proposez une carte de restriction possible et positionnez la sonde (bande constante de 2 kb).',
            expl: `<p>Astuce : <b>additionne</b> les fragments de chaque allèle : 3+4+5 = 12 ; 3+9 = 12 ; 7+5 = 12 ; 12 = 12. C’est toujours la <b>même région de 12 kb</b>, coupée ou non à l’intérieur par <b>deux sites BamHI polymorphes</b> :</p>
<ul><li>site A à 3 kb du début, site B à 7 kb du début (3+4) ;</li>
<li>allèle « 12 » : aucun des deux sites ;</li>
<li>allèle « 3/9 » : seulement le site A ;</li>
<li>allèle « 7/5 » : seulement le site B ;</li>
<li>allèle « 3/4/5 » : les deux sites.</li></ul>
<pre class="rv-pre">BamHI   BamHI        (A)        (B)          BamHI
  |─ 2 kb ─|── 3 kb ──┊── 4 kb ──┊── 5 kb ──|
  ════════════════════ sonde ════════════════════
  constant           sites polymorphes A et B</pre>
<p>Ce n’est <b>pas</b> un VNTR (le correcteur l’a écrit sur la copie) : la taille totale ne change jamais, ce sont des sites présents ou absents → RFLP <b>biallélique à plusieurs sites</b>.</p>`,
            ans: `<p>Carte : BamHI — <b>2 kb</b> (fixe, bande constante) — BamHI — 3 kb — <b>site polymorphe A</b> — 4 kb — <b>site polymorphe B</b> — 5 kb — BamHI. La sonde couvre la région entière (fragment de 2 kb + région de 12 kb). Allèles : 12 (aucun site), 3/9 (site A), 7/5 (site B), 3/4/5 (A + B).</p>`,
          },
          {
            id: 'predictif-2023', years: [2023],
            q: '2023 · Un diagnostic prédictif est-il possible pour les enfants à naître (III3 et IV2) ? Complétez l’arbre avec les haplotypes et justifiez.',
            expl: `<p>Méthode en 3 étapes :</p>
<ol><li><b>Trouver l’allèle (la bande) qui accompagne la mutation</b> chez chaque parent, en partant des malades.</li>
<li>Vérifier que chaque parent est <b>« informatif »</b> : ses deux allèles doivent avoir des tailles différentes et on doit savoir lequel porte la mutation.</li>
<li>Faire le tableau de croisement des allèles possibles pour l’enfant.</li></ol>
<p><b>Étape 1</b> : II4 est malade (7–13) : son 7 vient de I1 (7–10) et son 13 de I2 (9–13) → chez I1 la mutation est sur <b>7</b>, chez I2 sur <b>13</b>.</p>
<p><b>Pour III3</b> (parents II1 × II2) : II2 (7–9) a reçu le 7 de I1 → muté = <b>7</b>. III1, malade, est 7–15 : son 7 vient de II2, donc son 15 vient de II1 → chez II1 (10–15) muté = <b>15</b>.<br>Croisement : 7+15 → malade ; 7+10 → porteur ; 9+15 → porteur ; 9+10 → sain (comme III2). Tous distinguables → <b>diagnostic possible</b>, risque 1/4.</p>
<p><b>Pour IV2</b> (parents III4 × III5) : III5 (7–13) a reçu 13 de II5, qui l’a eu de I2 (muté) → chez III5 muté = <b>13</b>. Chez III4 (13–15), il faudrait l’haplotype de IV1 (malade, décédé) ou des parents de III4 pour savoir si la mutation est sur 13 ou 15 : <b>on ne le sait pas</b>.<br>→ Diagnostic <b>seulement partiel</b> : si le fœtus reçoit le <b>7</b> de son père, il ne peut pas être malade (au plus porteur) ; s’il reçoit le 13 paternel, on ne peut pas conclure.</p>`,
            ans: `<p><b>III3 : oui.</b> II2 transmet 7 (muté) ou 9 ; II1 transmet 15 (muté) ou 10. Fœtus 7/15 = malade, 7/10 ou 9/15 = porteur, 9/10 = sain.</p>
<p><b>IV2 : non (partiel seulement).</b> Chez III5 le muté est 13, mais chez III4 (13/15) la phase est inconnue (IV1 non génotypé) → on peut seulement exclure la maladie si le fœtus hérite du 7 paternel.</p>`,
            trap: 'Copie : 0,25/3,75 — seule la phrase « on part de III1 » a été écrite. C’est la question qui rapporte le plus : il faut écrire les haplotypes sur l’arbre et faire le tableau.',
          },
          {
            id: 'predictif-2024', years: [2024],
            q: '2024 · Un diagnostic prédictif est-il possible pour les enfants à naître (III2 et IV3) ? (Haplotypes : I1 3/4/5–3/9 ; I2 7/5–12 ; II1 7/5–12 ; II2 3/4/5–7/5 ; II3 3/9–12 ; II4 3/4/5–12 ; II5 3/4/5–7/5 ; III3 7/5–12 ; III4 3/4/5–7/5 ; III5 3/4/5–12 ; III6 3/4/5–7/5 ; IV1 7/5–12 ; IV2 3/4/5–7/5.)',
            expl: `<p><b>Repérer les allèles mutés :</b></p>
<ul><li>IV2 (malade) = 3/4/5 – 7/5. Son père III3 (7/5–12) n’a pas de 3/4/5 → il a donné <b>7/5</b> : chez III3, muté = <b>7/5</b>. Donc IV2 a reçu <b>3/4/5</b> de sa mère III4 : chez III4, muté = <b>3/4/5</b>.</li>
<li>III4 (3/4/5–7/5) : son père II4 (3/4/5–12) n’a pas de 7/5 → il a donné 3/4/5 (muté), et II5 a donné 7/5 (normal). Chez II4, muté = <b>3/4/5</b>, reçu de I1 → chez I1, muté = 3/4/5.</li>
<li>II2 (3/4/5–7/5) : 3/4/5 vient de I1 (muté), 7/5 de I2 (sain). Chez II2, muté = <b>3/4/5</b>.</li>
<li>II1 (7/5–12) : porteuse obligatoire (mère de III1), mais III1 est décédé et non génotypé → <b>on ne sait pas</b> si sa mutation est sur 7/5 ou 12.</li></ul>
<p><b>IV3</b> (III3 × III4) : père donne 7/5 (M) ou 12 (N) ; mère donne 3/4/5 (M) ou 7/5 (N).</p>
<table class="rv-table"><thead><tr><th></th><th>mère 3/4/5 (M)</th><th>mère 7/5 (N)</th></tr></thead><tbody>
<tr><th>père 7/5 (M)</th><td>3/4/5–7/5 → <b>malade</b></td><td>7/5–7/5 → porteur</td></tr>
<tr><th>père 12 (N)</th><td>3/4/5–12 → porteur</td><td>7/5–12 → sain</td></tr></tbody></table>
<p>Les 4 profils sont différents → diagnostic complet possible.</p>
<p><b>III2</b> (II1 × II2) : II2 donne 3/4/5 (M) ou 7/5 (N). II1 : phase inconnue. Si le fœtus reçoit <b>7/5 de son père</b> → il ne peut pas être malade. S’il reçoit 3/4/5 du père → impossible de conclure. Diagnostic <b>d’exclusion seulement</b>.</p>`,
            ans: `<p><b>IV3 : oui.</b> Chez III3 l’allèle muté est 7/5, chez III4 c’est 3/4/5 (déduit de IV2 malade). Fœtus 3/4/5–7/5 = malade (1/4), 7/5–7/5 ou 3/4/5–12 = porteur, 7/5–12 = sain.</p>
<p><b>III2 : non, seulement partiel.</b> Chez II2 le muté est 3/4/5 (vient de I1), mais chez II1 la phase est inconnue (III1 non génotypé) → on peut exclure la maladie si le fœtus reçoit 7/5 de II2, sans pouvoir conclure sinon.</p>`,
            trap: 'Copie : 2/3,75, remarque « expliquez votre démarche » et « précisez ». Le correcteur veut voir le raisonnement « IV2 malade → donc chez III3 le muté est… », pas seulement le tableau.',
          },
        ],
      },
      {
        id: 'outils',
        title: 'Outils de la biologie moléculaire',
        intro: 'Questions de cours courtes, réponses à apprendre par cœur. Beaucoup sont tombées les deux années.',
        questions: [
          {
            id: 'site-restr', years: [2024],
            q: 'Comment appelle-t-on la séquence reconnue par une endonucléase de restriction ?',
            expl: '<p>Une enzyme de restriction ne coupe pas n’importe où : elle reconnaît une courte séquence précise (4 à 8 paires de bases), souvent <b>palindromique</b> (elle se lit pareil sur les deux brins dans le sens 5’→3’, ex. GAATTC pour EcoRI). Cette séquence porte un nom précis, et « séquence de reconnaissance » n’a pas été accepté.</p>',
            ans: '<p>Un <b>site de restriction</b> : séquence <b>palindromique</b> de 4 à 8 pb.</p>',
            trap: 'Copie 2024 : « séquence de reconnaissance » → 0.',
          },
          {
            id: 'coupures', years: [2023],
            q: 'Quels sont les 2 types de coupures générés sur un site de restriction après action d’une endonucléase de restriction ?',
            expl: '<p>Soit l’enzyme coupe les deux brins <b>au même endroit</b> → les deux bouts sont « droits » (francs). Soit elle coupe les deux brins <b>en décalé</b> → il reste un petit bout simple brin qui dépasse et qui peut se recoller à un bout complémentaire (bouts « collants » = cohésifs), dépassant en 5’ ou en 3’.</p>',
            ans: '<p><b>Bouts francs</b> (coupure au même niveau sur les 2 brins) et <b>bouts cohésifs</b> (coupure décalée, extrémités sortantes en 5’ ou en 3’).</p>',
          },
          {
            id: 't4ligase', years: [2023],
            q: 'Indiquer le mode d’action de la T4 DNA ligase.',
            expl: '<p>La ligase est la « colle » de l’ADN : elle referme le squelette sucre-phosphate entre deux nucléotides voisins. Elle a besoin d’un <b>3’OH</b> d’un côté et d’un <b>5’ phosphate</b> de l’autre, et consomme de l’<b>ATP</b>.</p>',
            ans: '<p>Elle catalyse la formation d’une <b>liaison phosphodiester</b> entre l’extrémité <b>3’OH</b> d’un nucléotide et l’extrémité <b>5’phosphate</b> du nucléotide adjacent, en consommant de l’<b>ATP</b> ; elle lie des bouts francs comme des bouts cohésifs.</p>',
          },
          {
            id: 'phosphatase', years: [2024],
            q: 'Indiquer le mode d’action de la phosphatase alcaline.',
            expl: '<p>Une phosphatase <b>enlève</b> des phosphates (une kinase en ajoute). La phosphatase alcaline retire le phosphate en <b>5’</b> des brins d’ADN. À quoi ça sert : un vecteur déphosphorylé ne peut plus se refermer sur lui-même, et une extrémité 5’OH libre peut ensuite être marquée par la kinase.</p>',
            ans: '<p>Elle <b>hydrolyse (retire) le groupement phosphate en 5’</b> des extrémités de l’ADN (déphosphorylation) → 5’OH. Usages : empêcher la recircularisation d’un vecteur, préparer le marquage en 5’ par la T4 polynucléotide kinase.</p>',
            trap: 'Copie 2024 : « phosphoryle les extrémités 3’OH et 5’P » → 0 (c’est l’inverse : elle retire le phosphate).',
          },
          {
            id: 'sonde', years: [2023, 2024],
            q: 'Définir une sonde génétique.',
            expl: '<p>Une sonde, c’est un « aimant » à séquence : un morceau d’ADN ou d’ARN <b>simple brin</b>, dont on connaît la séquence, <b>complémentaire</b> de ce qu’on cherche, et <b>marqué</b> (radioactivité ou fluorescence) pour qu’on puisse le voir une fois collé (hybridé) à sa cible.</p>',
            ans: '<p>Fragment d’acide nucléique (ADN ou ARN), <b>simple brin</b>, de <b>séquence connue</b>, <b>marqué</b> (radioactif ou froid), <b>complémentaire</b> de la séquence cible, avec laquelle il s’<b>hybride spécifiquement</b> par appariement des bases. Il doit être pur et en quantité suffisante.</p>',
            trap: '2023 : 1/1,5 (manquaient « simple brin » et « marquée »). 2024 : 2,25 sur 2,25 ou presque avec « homologue… s’hybride par réassociation des bases complémentaires… pure et en grande quantité ».',
          },
          {
            id: 'oligo-marquage', years: [2023],
            q: 'Donner le nom des 2 enzymes qui interviennent dans la technique de marquage d’une oligosonde.',
            expl: '<p>On marque un petit oligonucléotide <b>à son extrémité 5’</b>. Étape 1 : on retire le phosphate 5’ déjà présent (phosphatase alcaline). Étape 2 : on en remet un, mais radioactif, pris sur de l’ATP marqué (γ-³²P) : c’est le travail d’une <b>kinase</b>.</p>',
            ans: '<p><b>Phosphatase alcaline</b> (déphosphorylation du 5’) puis <b>T4 polynucléotide kinase</b> (transfert du phosphate γ-³²P de l’ATP sur le 5’OH).</p>',
            trap: 'Copie 2023 : « T4 DNA ligase » à la place de la kinase → seulement une partie des points.',
          },
          {
            id: 'random', years: [2023, 2024],
            q: 'Marquage radioactif de l’ADN ou du cDNA à partir d’amorces au hasard (random priming). Quelle est la particularité des amorces utilisées ?',
            expl: '<p>On veut marquer tout un fragment. On le dénature, puis on ajoute un mélange d’<b>hexanucléotides</b> (6 bases) de <b>séquence aléatoire</b> : toutes les combinaisons existent, donc certaines s’accrochent un peu partout sur le fragment. Le fragment de Klenow part de chaque amorce et recopie l’ADN en incorporant un dNTP radioactif (α-³²P-dCTP).</p>',
            ans: '<p>Ce sont des <b>hexanucléotides</b> (oligonucléotides de 6 bases) de <b>séquence aléatoire</b> (toutes les combinaisons possibles), qui s’hybrident en de <b>multiples points</b> de la matrice dénaturée ; ils servent d’amorces au fragment de Klenow, qui incorpore un dNTP marqué.</p>',
            trap: '2023 : « amorces fluorescentes » → 0. 2024 : 0,75 (manquait « hexanucléotides »).',
          },
          {
            id: 'pcr', years: [2023],
            q: 'Amplification de l’ADN par PCR. Donner le nom et le rôle des 3 étapes d’un cycle.',
            expl: '<p>Un cycle = 3 températures. On <b>chauffe</b> pour séparer les brins, on <b>refroidit</b> pour que les amorces se collent, puis on se met à la température idéale de la <b>Taq polymérase</b> pour qu’elle recopie. On répète 30 à 40 fois → le nombre de copies double à chaque cycle.</p>',
            ans: `<ol><li><b>Dénaturation</b> (94–95 °C) : séparation des 2 brins d’ADN.</li>
<li><b>Hybridation des amorces</b> (50–65 °C, selon leur Tm) : les amorces se fixent sur les séquences complémentaires qui encadrent la cible.</li>
<li><b>Élongation</b> (72 °C) : la <b>Taq polymérase</b> synthétise le brin complémentaire à partir des amorces avec les dNTP.</li></ol>`,
          },
          {
            id: 'qpcr', years: [2023, 2024],
            q: 'PCR quantitative en temps réel : à partir de 5 courbes de fluorescence (2, 16, 160, 1 600, 16 000 copies), déduire graphiquement la courbe d’étalonnage.',
            expl: `<p>Plus il y a d’ADN au départ, <b>plus tôt</b> la fluorescence décolle. On trace une <b>ligne seuil</b> horizontale (dans la partie exponentielle, ex. fluorescence ≈ 300–800) et on lit pour chaque courbe le cycle où elle croise le seuil : c’est le <b>Ct</b> (cycle seuil).</p>
<p>Ensuite on trace <b>Ct en fonction du log du nombre de copies</b>. Comme les quantités sont multipliées par 10 à chaque fois, l’axe des copies doit être en <b>échelle logarithmique</b> : 2, 20 (ou 16), 160, 1 600, 16 000 à intervalles égaux. On obtient une <b>droite décroissante</b> (pente ≈ –3,3 si l’efficacité est de 100 % : 10× plus de copies = 3,3 cycles plus tôt).</p>
<p>Ordres de grandeur lus sur le graphique : 16 000 copies → Ct ≈ 27 ; 1 600 → ≈ 30 ; 160 → ≈ 34 ; 16 → ≈ 37 ; 2 → ≈ 40.</p>`,
            ans: '<p>1) Tracer un <b>seuil</b> de fluorescence dans la phase exponentielle ; 2) relever le <b>Ct</b> de chaque standard ; 3) tracer <b>Ct = f(log nombre de copies)</b> → <b>droite décroissante</b> (pente ≈ –3,3). Elle sert ensuite à lire la quantité d’un échantillon inconnu à partir de son Ct.</p>',
            trap: '2023 : rien tracé → 0. 2024 : 1,75 avec une droite décroissante, mais le correcteur a entouré l’axe des Ct : il faut indiquer le seuil et les Ct lus, et une échelle log en abscisse.',
          },
        ],
      },
      {
        id: 'diag',
        title: 'Diagnostic génotypique',
        intro: 'Interpréter un gel d’électrophorèse (mucoviscidose ΔF508 en 2023, drépanocytose MstII en 2024) + 2 questions de méthode qui reviennent chaque année.',
        questions: [
          {
            id: 'df508', years: [2023],
            q: '2023 · Mucoviscidose, délétion de 3 bases (ΔF508) dans le gène CFTR, détectée par PCR. À partir du gel (famille : parents porteurs, un enfant malade, un sain, un porteur), expliquer le profil électrophorétique des individus porteurs sains.',
            expl: `<p>On amplifie par PCR une petite région autour de la délétion. L’allèle muté a <b>3 bases de moins</b> → son fragment est un peu plus court et <b>migre un peu plus loin</b> que l’allèle normal.</p>
<ul><li>Sain : 1 bande « normale » ; malade : 1 bande « ΔF508 » un peu plus bas ;</li>
<li><b>porteur sain (hétérozygote)</b> : les 2 bandes (normale + ΔF508).</li></ul>
<p>Et les bandes supplémentaires <b>plus haut, près du dépôt</b>, seulement chez les porteurs ? Pendant les derniers cycles de PCR, un brin normal peut s’apparier avec un brin muté : ça forme un <b>hétéroduplex</b> avec une petite boucle de 3 bases non appariées. Cette molécule « tordue » <b>migre plus lentement</b> → bandes au-dessus. Il n’y en a que chez les hétérozygotes, puisqu’il faut les deux allèles.</p>`,
            ans: '<p>Les porteurs sains sont <b>hétérozygotes</b> : on voit la bande de l’<b>allèle normal</b> et celle de l’<b>allèle ΔF508</b>, plus courte de 3 pb donc qui migre un peu plus loin. Les bandes supplémentaires proches du dépôt sont des <b>hétéroduplex</b> (brin normal apparié à un brin délété, avec une boucle de 3 nucléotides) qui migrent plus lentement ; ils n’existent que chez les hétérozygotes.</p>',
            trap: 'Copie : 2 sur 3 environ, la phrase sur les bandes près du dépôt n’a pas été finie — c’est l’hétéroduplex qu’il fallait citer.',
          },
          {
            id: 'drepano', years: [2024],
            q: '2024 · Drépanocytose : codon 6 de la β-globine GAG → GTG. Amplicon digéré par MstII (site CCTGAG). Gel : Ind1 = 268 pb ; Ind2 = 268 + 205 + 63 pb ; Ind3 = 205 + 63 pb. Interprétez.',
            expl: `<p>Le site de MstII (CCTGAG) contient le codon <b>GAG</b> normal. La mutation (GAG → GTG) <b>détruit le site</b> : MstII ne coupe plus l’allèle muté.</p>
<ul><li>Allèle normal (A) : coupé → 205 + 63 pb (205 + 63 = 268) ;</li>
<li>allèle muté (S) : non coupé → 268 pb.</li></ul>
<p>Ind2 n’est pas « coupé mais pas entièrement » : il a <b>un allèle coupé et un allèle non coupé</b>. Attention à cette formulation, le correcteur l’a soulignée.</p>`,
            ans: '<p><b>Ind1</b> : 268 pb seul → aucun allèle coupé → <b>homozygote muté (SS), malade</b>.<br><b>Ind2</b> : 268 + 205 + 63 pb → un allèle muté non coupé + un allèle normal coupé → <b>hétérozygote (AS), porteur sain</b>.<br><b>Ind3</b> : 205 + 63 pb → les deux allèles coupés → <b>homozygote normal (AA), sain</b>.</p>',
          },
          {
            id: 'qmpsf', years: [2023, 2024],
            q: 'Maladie autosomique récessive : quelle méthode permet de mettre en évidence, par diagnostic direct, une délétion d’exons aussi bien chez les homozygotes que chez les hétérozygotes ?',
            expl: '<p>Chez un <b>homozygote</b>, l’exon délété n’est pas amplifié du tout : une PCR classique suffit à le voir. Chez un <b>hétérozygote</b>, l’autre allèle est normal et l’exon est quand même amplifié, mais en <b>2 fois moins grande quantité</b>. Il faut donc une PCR <b>quantitative</b>, qui compare la quantité de chaque exon à une référence : c’est la <b>QMPSF</b>.</p>',
            ans: '<p>La <b>QMPSF</b> : <i>Quantitative Multiplex PCR of Short fluorescent Fragments</i>. On amplifie plusieurs exons en même temps avec des amorces fluorescentes et on compare les hauteurs de pics à un témoin : un exon délété à l’état hétérozygote a un pic diminué de moitié.</p>',
            trap: '2023 : « par PCR » → 0,25. 2024 : « QMPSF » → 0,75. Donner le nom développé pour avoir tous les points.',
          },
          {
            id: 'mutation-fluo', years: [2023, 2024],
            q: 'Citer une méthode permettant de détecter, par fluorescence, une mutation ponctuelle connue lorsque celle-ci n’est pas localisée au niveau d’un site de reconnaissance pour une endonucléase de restriction.',
            expl: '<p>Si la mutation ne crée ni ne détruit de site de restriction, on ne peut pas faire comme pour la drépanocytose (digestion). On utilise alors une <b>PCR en temps réel avec des sondes fluorescentes spécifiques de chaque allèle</b> : une sonde reconnaît la séquence normale, l’autre la séquence mutée, chacune avec sa couleur. La couleur qui s’allume donne le génotype (normal, hétérozygote, muté).</p>',
            ans: '<p>La <b>PCR en temps réel avec sondes d’hydrolyse allèle-spécifiques (sondes TaqMan)</b>, ou discrimination allélique : une sonde par allèle, chacune avec un fluorochrome différent.</p>',
            trap: '2023 : « QMPSF » → 0 (elle sert aux délétions d’exons). 2024 : « Southern » → 0. Vérifie dans ton cours le nom exact donné par l’enseignant, mais c’est bien une PCR fluorescente allèle-spécifique qui est attendue.',
          },
        ],
      },
      {
        id: 'cyto-cours',
        title: 'Cytogénétique conventionnelle (cours)',
        intro: 'Définitions et lecture de formules chromosomiques.',
        questions: [
          {
            id: 'types-anomalies', years: [2024],
            q: 'Quels sont les 2 types d’anomalies chromosomiques détectés par cytogénétique conventionnelle ?',
            expl: '<p>Soit il y a un <b>chromosome en trop ou en moins</b> (ex. trisomie 21), soit un chromosome est <b>abîmé ou réarrangé</b> (morceau perdu, retourné, déplacé…).</p>',
            ans: '<p>Les <b>anomalies de nombre</b> et les <b>anomalies de structure</b>.</p>',
          },
          {
            id: 'deux-cassures', years: [2023],
            q: 'Citer les 3 types d’anomalies de structure après deux cassures sur un même chromosome.',
            expl: '<p>Deux cassures sur le même chromosome → un morceau du milieu est libéré. Il peut être <b>retourné puis recollé</b> (inversion), <b>perdu</b> (délétion interstitielle), ou les deux bouts du chromosome se recollent ensemble en <b>boucle</b> (anneau, avec perte des extrémités).</p>',
            ans: '<p><b>Inversion</b> (péri- ou paracentrique), <b>délétion interstitielle</b>, <b>chromosome en anneau</b>.</p>',
          },
          {
            id: 'formules', years: [2023],
            q: 'Structure ou nombre ? 46,XY,r(7)(p15.2q35.1) · 46,XX,ins(2)(p13q21q31) · 47,XY,+18 · 45,XY,der(14;21)(q10;q10) · 45,X/46,XX',
            expl: '<p>Repère les abréviations : <b>r</b> = ring (anneau), <b>ins</b> = insertion, <b>+18</b> = un 18 en trop, <b>der(14;21)(q10;q10)</b> = translocation robertsonienne, <b>/</b> = deux populations de cellules (mosaïque). Attention : 45 chromosomes ne veut pas forcément dire anomalie de nombre. Pour le der(14;21), il manque un chromosome libre mais pas de matériel génétique : c’est une anomalie de structure.</p>',
            ans: '<p>r(7) : <b>structure</b> (chromosome 7 en anneau) · ins(2) : <b>structure</b> (insertion) · 47,XY,+18 : <b>nombre</b> (trisomie 18, Edwards) · der(14;21) : <b>structure</b> (translocation robertsonienne équilibrée) · 45,X/46,XX : <b>nombre</b>, en <b>mosaïque</b> (Turner en mosaïque).</p>',
          },
          {
            id: 'mosaique', years: [2024],
            q: 'Définir le mosaïcisme.',
            expl: '<p>Tout le monde vient d’un seul œuf. Si, après la fécondation, une cellule de l’embryon fait une erreur en se divisant (un chromosome mal réparti), toutes les cellules qui en descendent auront ce caryotype anormal, et les autres resteront normales. La personne a alors <b>deux sortes de cellules</b>. À ne pas confondre avec le <b>chimérisme</b>, qui vient de deux œufs différents.</p>',
            ans: '<p>Présence chez un même individu, issu d’<b>un seul zygote</b>, d’<b>au moins deux lignées cellulaires</b> de caryotypes différents, due à un accident <b>mitotique post-zygotique</b> (non-disjonction, retard d’anaphase). Ex. : 45,X/46,XX.</p>',
            trap: 'Copie 2024 : non traitée → 0. Définition courte et facile à apprendre.',
          },
          {
            id: 'triploidie', years: [2024],
            q: 'Qu’est-ce qu’une triploïdie et comment peut-on expliquer ce caryotype ?',
            expl: '<p>Normalement on a 2 jeux de 23 chromosomes (2n = 46). Une triploïdie, c’est <b>3 jeux complets</b> : 3n = <b>69</b> chromosomes. Ça ne vient pas d’une translocation : c’est que l’œuf a reçu un jeu de chromosomes en trop dès la fécondation. Deux façons : <b>deux spermatozoïdes</b> fécondent le même ovocyte, ou l’un des gamètes est <b>diploïde</b> (la méiose ne l’a pas réduit). Quasi toujours létal → fausse couche.</p>',
            ans: '<p>Anomalie de nombre : <b>3 lots haploïdes</b> de chromosomes, soit <b>69 chromosomes</b> (ex. 69,XXY). Elle s’explique par une <b>dispermie</b> (fécondation d’un ovocyte par 2 spermatozoïdes) ou par la fécondation par un <b>gamète diploïde</b> (absence de réduction méiotique, ex. non-expulsion du globule polaire). Généralement non viable (fausse couche).</p>',
            trap: 'Copie 2024 : « 3 fois le matériel génétique » (le correcteur voulait « 3 lots haploïdes, 69 chromosomes ») et explication par une translocation centrique → faux (0,75).',
          },
          {
            id: '45x', years: [2024],
            q: 'Expliquer la formule chromosomique 45,X.',
            expl: '<p>Lis la formule : <b>45</b> chromosomes au total, et un seul chromosome sexuel, un <b>X</b>. Il manque le 2e chromosome sexuel : c’est une <b>monosomie X</b>, le <b>syndrome de Turner</b>, chez une femme.</p>',
            ans: '<p>Caryotype à <b>45 chromosomes</b> avec <b>un seul chromosome X</b> (absence du 2e chromosome sexuel) : <b>monosomie X = syndrome de Turner</b> (phénotype féminin, petite taille, dysgénésie gonadique). Anomalie de nombre, souvent due à une non-disjonction ou à la perte d’un chromosome sexuel.</p>',
            trap: 'Copie 2024 : « absence d’un chromosome X » → 0,25. Il fallait dire 45 chromosomes, monosomie, Turner.',
          },
        ],
      },
      {
        id: 'fish',
        title: 'Cytogénétique moléculaire (FISH)',
        intro: 'Petites questions sur la FISH, tombées les deux années.',
        questions: [
          {
            id: 'fish-sondes', years: [2023, 2024],
            q: 'Citer les trois types de sondes utilisées dans la méthode FISH.',
            expl: '<p>Trois tailles de cible : le <b>centromère</b> d’un chromosome (pour compter les chromosomes), un <b>gène / locus précis</b> (pour voir une petite délétion), ou le chromosome <b>entier</b> qu’on « peint » (pour voir où ses morceaux sont partis).</p>',
            ans: '<p><b>Sondes centromériques</b> (séquences α-satellites), <b>sondes locus-spécifiques</b>, <b>sondes de peinture chromosomique</b>.</p>',
            trap: '2024 : « sonde centrique » au lieu de « centromérique » → points perdus. Le mot exact compte.',
          },
          {
            id: 'fish-appareil', years: [2023, 2024],
            q: 'Avec quel appareil détecte-t-on la sonde après hybridation ?',
            expl: '<p>La FISH utilise des sondes <b>fluorescentes</b> : on les regarde au microscope à fluorescence, qui éclaire à la bonne longueur d’onde et filtre la lumière émise.</p>',
            ans: '<p>Un <b>microscope à fluorescence</b> (épifluorescence, avec les filtres adaptés aux fluorochromes).</p>',
            trap: '2023 : « microspectrofluorimètre » → 0. 2024 : « microscope à fluorescence » → 1/1.',
          },
          {
            id: 'fish-anomalies', years: [2024],
            q: 'Citer 2 anomalies chromosomiques que la méthode FISH peut révéler.',
            expl: '<p>La FISH voit ce que le caryotype classique ne voit pas : des anomalies <b>trop petites</b> (microdélétions) ou <b>cachées</b> (translocations cryptiques), et elle peut compter des chromosomes même sur des cellules qui ne se divisent pas (noyaux interphasiques).</p>',
            ans: '<p>Par exemple : une <b>microdélétion</b> (ex. del 22q11.2, syndrome de DiGeorge ; Williams 7q11.23), une <b>translocation</b> (ex. t(9;22), BCR-ABL), une <b>aneuploïdie</b> sur noyaux interphasiques (ex. dépistage rapide de la trisomie 21).</p>',
            trap: 'Copie 2024 : une seule anomalie citée → 1 point sur 2.',
          },
        ],
      },
    ],
  },
];
