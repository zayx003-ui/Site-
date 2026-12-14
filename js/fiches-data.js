// Fiches de révision (contenu statique écrit pour le site, à partir des cours et des anciens partiels
// du Drive de la promo). Chaque fiche : métadonnées du partiel + sections { id, title, html }.
// Le HTML est rédigé ici (aucune donnée extérieure n’est injectée).

export const FICHES = [
  {
    id: 'r312',
    code: 'R3.12',
    title: 'Biochimie médicale',
    exam: { date: '2026-12-11', label: 'Vendredi 11 décembre · 8 h 30 – 10 h · calculatrice autorisée' },
    sources: 'Cours CM1 (pancréas endocrine), CM2 (dyslipidémies), CM4 (thyroïde) et partiels du 22/12/2023 et du 19/12/2024 (L. Ulmann). Les CM3 (fer) et CM5 (azote) sont marqués « ne pas apprendre ».',
    intro: `<p>Le partiel suit toujours le même plan : <b>un gros exercice de calcul</b> (dosage de la glycémie ou des triglycérides), <b>des QCM</b> sur les lipoprotéines et le diabète de type 2, et <b>une question de cours</b> (test de Quérido en 2023).</p>
<div class="fx-score"><div><b>~ 11 pts</b><span>Calculs : glycémie, HGPO, triglycérides</span></div><div><b>~ 8 pts</b><span>QCM lipoprotéines + diabète type 2</span></div><div><b>~ 3,5 pts</b><span>Cours : thyroïde (Quérido)</span></div></div>
<p class="fx-tip">💡 Le plus rentable : savoir faire <b>les calculs de dosage</b> (méthode toujours la même) et connaître <b>le trajet des lipoprotéines</b>. Ça couvre plus de la moitié des points.</p>`,
    qcm: [{"q": "Avec ε = 630 m².mol⁻¹ et une cuve de 1 cm, par combien divise-t-on l’absorbance pour avoir une concentration en mmol/L ?", "a": ["630", "6,3", "0,63", "63"], "ok": 1, "why": "ε × ℓ = 630 × 0,01 m = 6,3 m³.mol⁻¹, et des mol/m³ ce sont des mmol/L : C = A ÷ 6,3."}, {"q": "0,5 mL de sang + 2 mL de TCA : quel est le facteur de dilution ?", "a": ["2,5", "4", "5", "0,2"], "ok": 2, "why": "Volume total 2,5 mL pour 0,5 mL de sang : 2,5 ÷ 0,5 = 5."}, {"q": "Étalon à 1,25 mmol/L, A(étalon) = 0,45, A(essai) = 0,61, sang dilué 5 fois. Glycémie ?", "a": ["8,47 mmol/L", "1,69 mmol/L", "3,05 mmol/L", "6,10 mmol/L"], "ok": 0, "why": "0,61 ÷ 0,45 × 1,25 × 5 = 8,47 mmol/L."}, {"q": "Pendant une HGPO normale, quelle hormone fait redescendre la glycémie après le pic ?", "a": ["Le glucagon", "L’insuline", "La somatostatine", "La T4"], "ok": 1, "why": "L’insuline, sécrétée par les cellules β, fait entrer le glucose dans les cellules et baisser la glycémie."}, {"q": "Quelles cellules des îlots de Langerhans sécrètent le glucagon ?", "a": ["β", "α", "δ", "PP"], "ok": 1, "why": "Les cellules α (≈ 15 %) sécrètent le glucagon, qui fait monter la glycémie."}, {"q": "Pourquoi dose-t-on souvent le peptide C plutôt que l’insuline ?", "a": ["Il est plus facile à colorer", "Il est libéré avec l’insuline et vit plus longtemps dans le sang", "Il n’existe que chez les diabétiques", "Il remplace le glucagon"], "ok": 1, "why": "Pro-insuline → insuline + peptide C, à quantité égale ; le peptide C reste plus longtemps dans le sang."}, {"q": "Quel médicament du diabète de type 2 est un biguanide pris par la bouche ?", "a": ["L’insuline", "La metformine", "Le glucagon", "La T4"], "ok": 1, "why": "La metformine est le biguanide de référence, par voie orale."}, {"q": "Les chylomicrons transportent essentiellement…", "a": ["du cholestérol vers les artères", "des triglycérides alimentaires", "du cholestérol vers le foie", "des protéines adipocytaires"], "ok": 1, "why": "Les chylomicrons, fabriqués par l’intestin, transportent surtout les triglycérides du repas."}, {"q": "Quelle enzyme vide les chylomicrons et les VLDL de leurs triglycérides dans le sang ?", "a": ["La lipase pancréatique", "La lipoprotéine lipase (LPL)", "La LDH", "La TPO"], "ok": 1, "why": "La LPL, sur la paroi des capillaires, activée par l’apo C. La lipase pancréatique agit dans l’intestin."}, {"q": "Quelle lipoprotéine ramène le cholestérol des tissus vers le foie ?", "a": ["LDL", "VLDL", "HDL", "Chylomicrons"], "ok": 2, "why": "Les HDL font le « nettoyage » : tissus → foie. Les LDL apportent le cholestérol aux tissus et aux artères."}, {"q": "Dans un dosage en cascade des triglycérides avec la LDH, que fait l’absorbance à 340 nm ?", "a": ["Elle monte car du NADH est produit", "Elle baisse car du NADH est consommé", "Elle reste stable", "Elle devient négative"], "ok": 1, "why": "La LDH transforme le pyruvate en lactate en consommant le NADH : l’absorbance diminue."}, {"q": "Dans un dosage, pourquoi soustrait-on le ΔA du blanc ?", "a": ["Pour enlever la baisse d’absorbance qui se fait toute seule, sans la molécule dosée", "Pour doubler le signal", "Pour convertir en mmol/L", "Parce que le blanc contient l’étalon"], "ok": 0, "why": "Le blanc mesure ce qui varie sans la molécule (réactifs, coenzyme instable) : on ne garde que la vraie réaction."}, {"q": "Test de Quérido : après injection de TSH, la captation d’iode reste basse. Où est la panne ?", "a": ["Dans l’hypophyse (hypothyroïdie secondaire)", "Dans la thyroïde (hypothyroïdie primitive)", "Dans le pancréas", "Nulle part, c’est normal"], "ok": 1, "why": "Si la glande ne répond même pas à la TSH, c’est elle qui est malade : hypothyroïdie primitive."}, {"q": "Dans le test de Quérido, qu’est-ce que la thyroïde capte ?", "a": ["La TSH", "La TRH", "L’iode", "La thyroglobuline"], "ok": 2, "why": "La glande capte de l’iode (radioactif, pour le suivre) ; la TSH est ce qu’on injecte pour la stimuler."}, {"q": "Quel couplage donne la T4 (thyroxine) ?", "a": ["MIT + MIT", "MIT + DIT", "DIT + DIT", "T3 + iode"], "ok": 2, "why": "DIT + DIT = T4 (4 iodes) ; MIT + DIT = T3."}, {"q": "Formule de la clairance d’une substance ?", "a": ["P × V ÷ U", "U × V ÷ P", "U ÷ (P × V)", "U × P ÷ V"], "ok": 1, "why": "Clairance = U × V ÷ P, avec U et P dans la même unité et V en mL/min."}],
    sections: [
      {
        id: 'beer', title: '1. La boîte à outils des calculs',
        html: `<p>Tous les exercices utilisent la même chose : la <b>loi de Beer-Lambert</b> et un <b>facteur de dilution</b>.</p>
<div class="fx-formula">A = ε × ℓ × C &nbsp;⟶&nbsp; C = A ÷ (ε × ℓ)</div>
<ul><li><b>A</b> : absorbance lue au spectro (sans unité).</li><li><b>ε</b> : coefficient d’absorption (donné dans l’énoncé).</li><li><b>ℓ</b> : trajet optique de la cuve (1 cm).</li><li><b>C</b> : concentration <b>dans la cuve</b>, pas encore dans l’échantillon !</li></ul>
<div class="fx-trap"><b>⚠ Le piège des unités du prof.</b> Il donne ε(NADH ou NADPH) = <b>630 m².mol⁻¹</b> et ℓ = 1 cm = <b>0,01 m</b>.<br>Donc ε × ℓ = 630 × 0,01 = <b>6,3 m³.mol⁻¹</b>, et C = A ÷ 6,3 donne des <b>mol/m³</b>.<br>Bonne nouvelle : <b>1 mol/m³ = 1 mmol/L</b>. Pas de conversion à faire.</div>
<h4>Ensuite, on remonte à l’échantillon de départ</h4>
<div class="fx-formula">C(échantillon) = C(cuve) × V(total dans la cuve) ÷ V(échantillon mis)</div>
<p>Exemple : 40 µL de sérum dans une cuve qui contient au total 2,05 mL → facteur = 2,05 ÷ 0,040 = <b>51,25</b>.</p>
<h4>Méthode avec un étalon (sans ε)</h4>
<p>Quand on a un tube <b>étalon</b> de concentration connue traité exactement comme l’essai :</p>
<div class="fx-formula">C(essai) = A(essai) ÷ A(étalon) × C(étalon)</div>
<p class="fx-tip">💡 Le prof veut voir la <b>méthode écrite</b> : « réaction → loi utilisée → calcul dans la cuve → dilution → résultat avec unité ». Un résultat seul ne rapporte presque rien.</p>`,
      },
      {
        id: 'glycemie', title: '2. Exercice type : glycémie pendant une HGPO',
        html: `<p>HGPO = <b>Hyperglycémie Provoquée par voie Orale</b>. Le patient à jeun (12 h) boit 50 à 75 g de glucose, puis on mesure sa glycémie toutes les 30 min pendant 4 h. Ça sert à voir <b>si le pancréas régule bien</b> la glycémie (dépistage du diabète).</p>
<h4>Le calcul (tombé en 2023 ET en 2024, mêmes chiffres !)</h4>
<div class="fx-steps">
<div><b>1</b><span><b>Dilution du sang</b> : 0,5 mL de sang + 2 mL d’acide trichloroacétique (TCA, il précipite les protéines) → surnageant de 2,5 mL. Facteur = 2,5 ÷ 0,5 = <b>5</b>.</span></div>
<div><b>2</b><span><b>Dosage avec étalon</b> : étalon à 1,25 mmol/L → A = 0,45. Essai et étalon ont les mêmes volumes (0,4 mL + 5 mL de réactif), donc C(surnageant) = A(essai) ÷ 0,45 × 1,25.</span></div>
<div><b>3</b><span><b>Glycémie</b> = A(essai) ÷ 0,45 × 1,25 × 5 = <b>A × 13,9 mmol/L</b>.</span></div>
</div>
<div class="fx-table"><table><thead><tr><th>Temps (min)</th><th>0</th><th>30</th><th>60</th><th>90</th><th>120</th><th>150</th><th>180</th><th>210</th><th>240</th></tr></thead><tbody>
<tr><th>Absorbance</th><td>0,39</td><td>0,61</td><td>0,52</td><td>0,47</td><td>0,39</td><td>0,36</td><td>0,34</td><td>0,36</td><td>0,39</td></tr>
<tr><th>Glycémie (mmol/L)</th><td>5,42</td><td>8,47</td><td>7,22</td><td>6,53</td><td>5,42</td><td>5,00</td><td>4,72</td><td>5,00</td><td>5,42</td></tr>
<tr><th>en g/L (× 0,18)</th><td>0,98</td><td>1,53</td><td>1,30</td><td>1,18</td><td>0,98</td><td>0,90</td><td>0,85</td><td>0,90</td><td>0,98</td></tr></tbody></table></div>
<p class="fx-cap">Exemples détaillés demandés : t0 = 0,39 ÷ 0,45 × 1,25 × 5 = 5,42 mmol/L · t90 = 0,47 ÷ 0,45 × 1,25 × 5 = 6,53 mmol/L · t180 = 0,34 ÷ 0,45 × 1,25 × 5 = 4,72 mmol/L.</p>
<div class="fx-fig">${hgpoSvg()}</div>
<h4>Ce qu’il faut conclure (3 phases)</h4>
<ol><li><b>0 → 30 min : la glycémie monte</b> (8,5 mmol/L) : le glucose bu est absorbé par l’intestin.</li>
<li><b>30 → 180 min : elle redescend</b> : les cellules <b>β</b> du pancréas sécrètent l’<b>insuline</b> (hormone hypoglycémiante) → le glucose entre dans le foie et les muscles et est stocké en glycogène.</li>
<li><b>À 180 min : petite hypoglycémie réactionnelle</b> (4,7 mmol/L, sous la valeur de départ) puis <b>retour à la normale</b> grâce au <b>glucagon</b> (cellules α) → glycogénolyse.</li></ol>
<p><b>Verdict</b> : à 2 h la glycémie est revenue à 5,4 mmol/L (&lt; 7,8 mmol/L) → <b>régulation normale, pas de diabète</b>. Chez un diabétique, la courbe monte plus haut et redescend beaucoup plus lentement.</p>
<div class="fx-trap"><b>⚠ Sur les copies corrigées :</b> 134 mmol/L ou 408 mmol/L de glycémie = impossible ! Une glycémie normale ≈ 5,5 mmol/L (1 g/L). Si ton résultat est délirant, vérifie la dilution.</div>
<h4>Valeurs repères</h4>
<ul><li>Glycémie normale à jeun : <b>≈ 1 g/L = 5,55 mmol/L</b> (glucose : M = 180 g/mol).</li><li>Hypoglycémie sévère : <b>&lt; 3 mmol/L</b>.</li></ul>`,
      },
      {
        id: 'g6p', title: '3. Exercice type : dosage enzymatique en cascade (G6P / G1P, triglycérides)',
        html: `<p>Principe : on ne voit pas directement la molécule, alors on la transforme par une chaîne d’enzymes jusqu’à un coenzyme qu’on <b>voit à 340 nm</b> : le <b>NADH</b> ou le <b>NADPH</b>. 1 molécule dosée = 1 NAD(P)H produit ou consommé.</p>
<h4>2023 : glucose-6-phosphate et glucose-1-phosphate dans le foie</h4>
<div class="fx-flow"><span class="n">G1P</span><i>phosphoglucomutase →</i><span class="n">G6P</span><i>G6P-déshydrogénase + NADP⁺ →</i><span class="n">6-phosphogluconolactone + <b>NADPH,H⁺</b></span></div>
<div class="fx-steps">
<div><b>1</b><span>On met d’abord seulement la <b>G6PDH</b> : seul le <b>G6P</b> réagit. 1 mL d’extrait + 1,5 mL réactif = 2,5 mL ; A₁ = 0,47 → C(cuve) = 0,47 ÷ 6,3 = 0,0746 mmol/L → <b>G6P = 0,0746 × 2,5 ÷ 1 = 0,187 mmol/L</b>.</span></div>
<div><b>2</b><span>On ajoute la <b>phosphoglucomutase</b> (1,5 mL) : le G1P devient du G6P qui réagit à son tour. Volume = 4 mL ; A₂ = 0,60 → 0,60 ÷ 6,3 × 4 = 0,381 µmol de NADPH au total.</span></div>
<div><b>3</b><span>G1P = total − G6P = 0,381 − 0,187 = 0,194 µmol dans 1 mL → <b>G1P = 0,194 mmol/L</b>.</span></div>
</div>
<p class="fx-tip">💡 Astuce : au 2e ajout, travaille en <b>quantités</b> (µmol = mmol/L × mL), pas en concentrations, car le volume a changé.</p>
<h4>2024 : triglycérides du sérum</h4>
<div class="fx-flow wrap"><span class="n">Triglycérides</span><i>lipase →</i><span class="n">Glycérol</span><i>glycérol kinase + ATP →</i><span class="n">Glycérol-1-P + ADP</span><i>pyruvate kinase + PEP →</i><span class="n">Pyruvate</span><i>LDH + <b>NADH</b> →</i><span class="n">Lactate + NAD⁺</span></div>
<p>Ici le NADH <b>disparaît</b> : l’absorbance <b>baisse</b>. 1 TG = 1 NADH consommé.</p>
<div class="fx-steps">
<div><b>1</b><span>ΔA dosage = 1,450 − 1,210 = 0,240 ; ΔA blanc = 1,458 − 1,430 = 0,028 → <b>ΔA corrigé = 0,212</b> (on enlève ce qui baisse tout seul).</span></div>
<div><b>2</b><span>C(cuve) = 0,212 ÷ 6,3 = 0,0337 mmol/L.</span></div>
<div><b>3</b><span>Volume total = 2 mL + 40 µL + 10 µL = 2,05 mL ; sérum = 40 µL → × 51,25 → <b>TG ≈ 1,72 mmol/L</b> (≈ 1,5 g/L).</span></div>
<div><b>4</b><span><b>Conclure</b> avec le tableau de l’énoncé : entre 1,5 et 2 → <b>taux élevé</b> (triglycéridémie limite haute, à surveiller).</span></div>
</div>
<div class="fx-trap"><b>⚠ Sur la copie de 2024</b> : 4,72 mmol/L au lieu de ≈ 1,72, et oubli du facteur de dilution exact. Écris toujours ΔA dosage − ΔA blanc, puis la dilution avec les vrais volumes (n’oublie pas les 10 µL du réactif 3).</div>`,
      },
      {
        id: 'pancreas', title: '4. Pancréas endocrine et diabète (QCM)',
        html: `<div class="fx-flow col">${glyFlow()}</div>
<h4>Les cellules des îlots de Langerhans</h4>
<div class="fx-table"><table><thead><tr><th>Cellule</th><th>%</th><th>Sécrète</th><th>Effet</th></tr></thead><tbody>
<tr><td>β (bêta)</td><td>75–80</td><td><b>Insuline</b></td><td>Fait <b>baisser</b> la glycémie</td></tr>
<tr><td>α (alpha)</td><td>15</td><td><b>Glucagon</b></td><td>Fait <b>monter</b> la glycémie</td></tr>
<tr><td>δ (delta)</td><td>5</td><td>Somatostatine</td><td>Freine les sécrétions digestives</td></tr>
<tr><td>PP</td><td>1–5</td><td>Polypeptide pancréatique</td><td>Régulation</td></tr></tbody></table></div>
<p class="fx-tip">💡 On dose plutôt le <b>peptide C</b> que l’insuline : il est libéré en même temps qu’elle (pro-insuline → insuline + peptide C) mais vit plus longtemps dans le sang.</p>
<h4>Type 1 vs type 2</h4>
<div class="fx-cmp"><div><h5>Type 1 (DID, insulino-dépendant)</h5><ul><li>10 % des diabètes, sujets <b>jeunes</b></li><li>Début <b>brutal</b></li><li><b>Auto-anticorps</b> qui détruisent les cellules <b>β</b> → plus d’insuline</li><li>Signes : polyurie, polydipsie, polyphagie</li><li>Traitement : <b>insuline</b> tout de suite</li></ul></div>
<div><h5>Type 2 (DNID, non insulino-dépendant)</h5><ul><li><b>90 %</b> des diabètes, plutôt <b>après 40 ans</b></li><li>Début <b>progressif</b>, <b>spontané</b></li><li><b>Résistance à l’insuline</b> + sécrétion qui baisse peu à peu</li><li>Souvent avec <b>surpoids/obésité</b>, troubles des lipides</li><li>À terme, insuline parfois nécessaire</li></ul></div></div>
<h4>Complications du diabète type 2</h4>
<p><b>Vasculaires</b> (cœur, cerveau, artères des jambes), <b>oculaires</b> (rétinopathie), <b>rénales</b> (néphropathie), nerveuses (neuropathie), et <b>cutanées</b> au pied (mal perforant plantaire). Pas intestinales, pas abdominales.</p>
<h4>Traitements du type 2 (QCM 2024, 2 points)</h4>
<ul class="fx-check">
<li class="ok">Régime alimentaire + activité physique (non médicamenteux)</li>
<li class="ok">Médicaments oraux : <b>sulfamides hypo</b>glycémiants (↑ sécrétion d’insuline)</li>
<li class="ok"><b>Biguanides = metformine</b>, <b>par la bouche</b></li>
<li class="ok">Inhibiteurs des α-glucosidases (agissent sur la digestion des sucres)</li>
<li class="ok">Analogues du <b>GLP-1</b> (↑ insuline, ↓ glucagon)</li>
<li class="ok">Injection sous-cutanée (insuline, certains analogues du GLP-1)</li>
<li class="no">Sulfamides « hyper-glycémiants » (piège : ils sont <b>hypo</b>glycémiants)</li>
<li class="no">Metformine <b>injectée</b> (elle se prend par voie orale)</li>
<li class="no">Insuline <b>systématiquement</b></li>
<li class="no">Atteinte des cellules <b>α</b> ; insuline sécrétée par le <b>foie</b> ; défaut d’absorption intestinale</li></ul>
<h4>Les autres diabètes (en une ligne)</h4>
<p><b>Gestationnel</b> : pendant la grossesse (vers la 26e semaine). <b>MODY</b> : génétique, avant 30 ans. <b>LADA</b> (auto-immun latent) : vers 40 ans, auto-anticorps.</p>`,
      },
      {
        id: 'lipo', title: '5. Lipoprotéines et dyslipidémies (QCM tombé 2 ans de suite)',
        html: `<p>Les lipides ne se dissolvent pas dans le sang : ils voyagent dans des « camions » = les <b>lipoprotéines</b>. Il faut connaître <b>qui transporte quoi, d’où vers où</b>.</p>
<div class="fx-fig">${lipoSvg()}</div>
<div class="fx-table"><table><thead><tr><th>Lipoprotéine</th><th>Fabriquée par</th><th>Transporte surtout</th><th>Rôle</th></tr></thead><tbody>
<tr><td><b>Chylomicrons</b></td><td>Intestin</td><td>Triglycérides <b>alimentaires</b> (exogènes)</td><td>Lipides du repas → tissus</td></tr>
<tr><td><b>VLDL</b></td><td>Foie</td><td>Triglycérides <b>endogènes</b></td><td>Lipides du foie → tissus</td></tr>
<tr><td><b>IDL → LDL</b></td><td>(dégradation des VLDL)</td><td><b>Cholestérol</b></td><td>Cholestérol → tissus et artères (« mauvais »)</td></tr>
<tr><td><b>HDL</b></td><td>Foie + intestin</td><td>Cholestérol récupéré</td><td>Tissus → foie (« bon », il nettoie)</td></tr></tbody></table></div>
<h4>Les réponses des QCM (2023 et 2024)</h4>
<p><b>Les chylomicrons transportent :</b></p>
<ul class="fx-check"><li class="ok">Essentiellement des triglycérides</li><li class="ok">Des protéines d’origine intestinale <b>et</b> hépatique (apo B48 de l’intestin + apo C et E données par les HDL, fabriquées par le foie)</li><li class="no">Les lipides d’origine endogène (c’est le rôle des VLDL : les chylomicrons = lipides <b>du repas</b>)</li><li class="no">Des protéines d’origine adipocytaire ; uniquement intestinales</li></ul>
<p><b>Le métabolisme des chylomicrons :</b></p>
<ul class="fx-check"><li class="ok">Est associé à la <b>lipoprotéine lipase</b> (LPL, activée par l’apo C)</li><li class="ok">Dépend de <b>récepteurs hépatiques à des apoprotéines</b> (l’apo E des remnants)</li><li class="ok">Dépend des HDL circulantes (elles leur donnent les apo C et E)</li><li class="no">Lipase <b>pancréatique</b> (elle agit dans l’intestin pendant la digestion, pas dans le sang)</li><li class="no">Fournir du cholestérol aux tissus stéroïdogènes (c’est le rôle des LDL)</li></ul>
<p><b>Une hyperchylomicronémie :</b></p>
<ul class="fx-check"><li class="ok">Augmente les <b>remnants circulants</b></li><li class="no">Le principal facteur athérogène, c’est le <b>LDL</b>, pas les chylomicrons</li><li class="no">Hypercholestérolémie : non, elle augmente surtout les <b>triglycérides</b> (sérum « lactescent » avec une couche crémeuse en haut)</li><li class="no">Augmente les IDL (les IDL viennent des VLDL)</li></ul>
<p class="fx-cap">Ces réponses suivent le cours ; la grille du prof n’est pas lisible sur le scan du Drive. En cas de doute sur une case, demande à quelqu’un qui a la correction.</p>
<h4>Bilan lipidique</h4>
<div class="fx-formula">LDL-cholestérol = Cholestérol total − HDL − TG ÷ 5 &nbsp;(formule de Friedewald, en mmol/L… ou g/L)</div>
<p class="fx-cap">⚠ Le « ÷ 5 » est valable avec des g/L ; en mmol/L, la vraie formule utilise ÷ 2,2. Le cours donne ÷ 5 : utilise celle du cours si on te la demande.</p>
<ul><li><b>Hypercholestérolémie pure</b> : ↑ LDL et/ou ↓ HDL. <b>Hypertriglycéridémie pure</b> : ↑ TG. <b>Mixte</b> : les deux.</li>
<li><b>Causes secondaires</b> : ↑ LDL → hypothyroïdie, syndrome néphrotique, grossesse ; ↑ TG → diabète 2, obésité, alcool, insuffisance rénale ; ↓ HDL → diabète 2, tabac, obésité, sédentarité.</li>
<li><b>Traitements</b> : <b>statines</b> (bloquent l’HMG-CoA réductase → moins de cholestérol fabriqué, ↓ LDL) ; <b>fibrates</b> (activent PPAR-α → ↓ TG).</li></ul>
<h4>Athérosclérose en 5 étapes</h4>
<div class="fx-steps">
<div><b>1</b><span>Les <b>LDL</b> passent dans la paroi de l’artère et s’<b>oxydent</b>.</span></div>
<div><b>2</b><span>Les cellules de la paroi attirent des <b>monocytes</b> qui deviennent des macrophages.</span></div>
<div><b>3</b><span>Les macrophages mangent les LDL oxydées → <b>cellules spumeuses</b> (pleines de gras).</span></div>
<div><b>4</b><span>Les cellules musculaires lisses prolifèrent, fabriquent du collagène → <b>plaque d’athérome</b> (noyau lipidique + chape fibreuse).</span></div>
<div><b>5</b><span>Si la plaque <b>se rompt</b> → plaquettes → <b>caillot (thrombus)</b> : infarctus, AVC, artérite des jambes.</span></div></div>`,
      },
      {
        id: 'thyroide', title: '6. Thyroïde et test de Quérido',
        html: `<div class="fx-fig">${thyroSvg()}</div>
<p>Le <b>rétrocontrôle</b> : quand il y a assez de T4/T3 dans le sang, elles freinent la TRH et la TSH. C’est un thermostat.</p>
<h4>Fabrication des hormones en 7 étapes</h4>
<div class="fx-steps">
<div><b>1</b><span><b>Captation</b> de l’iodure du sang (transporteur Na⁺/I⁻), puis oxydation par la <b>TPO</b> + H₂O₂.</span></div>
<div><b>2</b><span>Sécrétion de la <b>thyroglobuline</b> (protéine pleine de tyrosines) dans la colloïde.</span></div>
<div><b>3</b><span><b>Iodation</b> des tyrosines → MIT (1 iode) et DIT (2 iodes).</span></div>
<div><b>4</b><span><b>Couplage</b> : MIT + DIT = <b>T3</b> ; DIT + DIT = <b>T4</b> (thyroxine).</span></div>
<div><b>5–6</b><span><b>Endocytose</b> de la thyroglobuline puis <b>protéolyse</b> dans les lysosomes → libère T3 et T4.</span></div>
<div><b>7</b><span><b>Sécrétion</b> de T3 et T4 dans le sang.</span></div></div>
<h4>Test de Quérido (question de cours 2023, 3,5 points)</h4>
<p><b>Principe</b> : on <b>injecte de la TSH</b> au patient et on regarde si la thyroïde <b>répond</b> en captant plus d’iode (iode radioactif suivi au cours du temps). Ça permet de savoir <b>où est la panne</b> quand il y a une hypothyroïdie.</p>
<div class="fx-fig">${queridoSvg()}</div>
<ul><li><b>Sujet normal</b> : après la TSH, la captation monte (pic vers 6 h) puis plateau.</li>
<li><b>Hypothyroïdie primitive</b> (la panne est <b>dans la thyroïde</b>) : <b>pas de réponse</b>, la captation reste basse même avec la TSH.</li>
<li><b>Hypothyroïdie secondaire</b> (la panne est dans l’<b>hypophyse</b> : pas assez de TSH) : la glande est saine, donc elle <b>répond à la TSH injectée</b> → la captation remonte.</li></ul>
<div class="fx-trap"><b>⚠ Copie 2023 (2/3,5)</b> : l’étudiant a confondu TSH et TRH et a parlé de « captation de la TSH ». La glande capte de l’<b>iode</b> ; la <b>TSH</b> est ce qu’on injecte pour la stimuler.</div>
<h4>Hyper et hypo en un tableau</h4>
<div class="fx-cmp"><div><h5>Hyperthyroïdie</h5><ul><li>Trop de T3/T4, <b>TSH basse</b></li><li><b>Maladie de Basedow</b> (la plus fréquente) : auto-anticorps qui stimulent le récepteur de la TSH → goitre, <b>exophtalmie</b> (yeux saillants)</li><li>Signes : amaigrissement, palpitations, nervosité, sueurs</li><li>Autres causes : goitre multinodulaire, nodule toxique</li></ul></div>
<div><h5>Hypothyroïdie</h5><ul><li>Pas assez de T3/T4 ; <b>primaire</b> : TSH <b>haute</b> ; <b>secondaire</b> : TSH basse</li><li><b>Thyroïdite d’Hashimoto</b> (la plus fréquente) : auto-immune, anticorps anti-TPO</li><li>Signes : ralentissement, fatigue, prise de poids, visage bouffi (myxœdème)</li><li>Traitement : <b>lévothyroxine</b> (T4)</li></ul></div></div>
<p><b>Outils du diagnostic</b> : palpation, dosages (TSH, T4), échographie, <b>scintigraphie</b> (traceur technétium + caméra gamma), ponction cytologique d’un nodule.</p>`,
      },
      {
        id: 'rein', title: '7. Fonction rénale (TD, à connaître au cas où)',
        html: `<p class="fx-cap">Je n’ai pas trouvé le TD sur le rein dans le Drive : voici l’essentiel classique, à compléter avec ton TD.</p>
<ul><li>Le rein filtre le sang : le <b>débit de filtration glomérulaire (DFG)</b> normal ≈ <b>120 mL/min</b>.</li>
<li>On l’estime avec la <b>créatinine</b> (déchet des muscles, filtré mais quasi pas réabsorbé) : si les reins marchent mal, la créatinine <b>monte</b> dans le sang.</li>
<li><b>Clairance</b> d’une substance = volume de plasma « nettoyé » par minute :</li></ul>
<div class="fx-formula">Clairance = U × V ÷ P</div>
<p>U = concentration dans l’urine, V = débit urinaire (mL/min), P = concentration dans le plasma. Attention à mettre U et P <b>dans la même unité</b>.</p>
<ul><li><b>Urée</b> : déchet du métabolisme des protéines, ↑ en cas d’insuffisance rénale (mais dépend aussi de l’alimentation).</li>
<li><b>Protéinurie / albuminurie</b> : protéines dans l’urine = le filtre est abîmé (ex. syndrome néphrotique, néphropathie diabétique).</li></ul>`,
      },
      {
        id: 'checklist', title: '8. Checklist de la veille',
        html: `<ul class="fx-todo">
<li>Je sais écrire <b>A = ε ℓ C</b> et que 630 m².mol⁻¹ × 0,01 m → C en mmol/L.</li>
<li>Je sais refaire le calcul de glycémie : <b>A ÷ A(étalon) × C(étalon) × 5</b>.</li>
<li>Je sais décrire les <b>3 phases de l’HGPO</b> avec insuline (β) et glucagon (α).</li>
<li>Je sais faire un dosage en cascade : <b>ΔA dosage − ΔA blanc</b>, puis la <b>dilution</b>.</li>
<li>Je connais le trajet <b>chylomicrons / VLDL → IDL → LDL / HDL</b> et le rôle de la <b>LPL</b>.</li>
<li>Je connais type 1 vs type 2 et les <b>traitements du type 2</b> (metformine par la bouche, sulfamides hypoglycémiants, GLP-1).</li>
<li>Je sais expliquer le <b>test de Quérido</b> (TSH injectée → réponse de la glande) et les causes d’hyper/hypothyroïdie.</li>
<li>J’ai ma <b>calculatrice</b> 🧮.</li></ul>`,
      },
    ],
  },
  {
    id: 'sae301',
    code: 'SAE 3.01',
    title: 'Enzymologie appliquée à la biochimie médicale',
    exam: { date: '2027-01-05', label: 'Mardi 5 janvier · 10 h 30 – 12 h · Amphi 3 · calculatrice conseillée' },
    sources: 'TP « Dosage de la phosphatase alcaline (PAL) » de la SAÉ 3.01 (compte rendu 2024/2025 du Drive de la promo, noté 16/20 : méthode cinétique continue + méthode en 2 points). Pas d’ancien écrit de SAÉ 3.01 dans le Drive : le reste vient du cours d’enzymologie (Michaelis-Menten, inhibitions, qualité).',
    intro: `<p>L’écrit de la SAÉ porte sur <b>ce que tu as fait en TP</b> : doser une enzyme du sang, la <b>phosphatase alcaline (PAL)</b>, et <b>critiquer tes résultats</b>. Il faut savoir trois choses : le <b>principe</b> du dosage, le <b>calcul</b> d’une activité en U/L, et le <b>contrôle de la qualité</b> (répétabilité, CV, points faibles du protocole).</p>
<div class="fx-score"><div><b>Calculs</b><span>activité en U/L, méthode cinétique ou 2 points, dilution</span></div><div><b>Cours</b><span>vitesse initiale, Michaelis-Menten, inhibiteurs</span></div><div><b>Analyse</b><span>CV, triplicats, critique du protocole</span></div></div>
<p class="fx-tip">💡 Le plus rentable : savoir écrire <b>la formule de l’activité</b> sans se tromper de volumes. Les mêmes chiffres reviennent partout (Vt ÷ Ve = 51 ou 76).</p>`,
    qcm: [{"q": "Que mesure-t-on au spectro pendant le dosage de la PAL ?", "a": ["La disparition de la PAL", "L’apparition du PNP jaune à 405 nm", "Le NADH à 340 nm", "Le phosphate à 600 nm"], "ok": 1, "why": "La PAL coupe le PNPP et libère du PNP, jaune en milieu alcalin, qu’on lit à 405 nm."}, {"q": "Pourquoi le tampon est-il alcalin (pH 8,3 à 10) ?", "a": ["Pour dénaturer l’enzyme", "La PAL travaille à pH basique et le PNP n’est jaune qu’en milieu basique", "Pour faire précipiter les protéines", "Pour lire à 340 nm"], "ok": 1, "why": "Double raison : optimum de pH de la PAL et couleur du PNP (forme phénolate jaune)."}, {"q": "1 U (unité internationale) correspond à…", "a": ["1 mol transformée par seconde", "1 µmol transformée par minute", "1 mmol transformée par heure", "1 mg d’enzyme"], "ok": 1, "why": "1 U = 1 µmol de substrat transformé par minute. 1 kat = 1 mol/s ; 1 U = 16,67 nkat."}, {"q": "Pourquoi multiplie-t-on par 10⁶ dans la formule de l’activité ?", "a": ["Pour passer de mol à µmol", "Pour passer de mL à L", "Pour passer de min à s", "À cause du trajet optique"], "ok": 0, "why": "Beer-Lambert donne des mol/L ; ×10⁶ donne des µmol/L, donc des U/L."}, {"q": "Cuve : 0,9 mL de tampon + 0,1 mL de PNPP + 20 µL d’échantillon. Que vaut Vt ÷ Ve ?", "a": ["50", "51", "76", "1,02"], "ok": 1, "why": "Vt = 1,020 mL, Ve = 0,020 mL : 1,020 ÷ 0,020 = 51."}, {"q": "ΔA/min = 0,1739, ε = 17 000 L.mol⁻¹.cm⁻¹, ℓ = 1 cm, Vt/Ve = 51. Activité ?", "a": ["≈ 52 U/L", "≈ 522 U/L", "≈ 5 217 U/L", "≈ 0,52 U/L"], "ok": 1, "why": "0,1739 ÷ 17 000 × 10⁶ × 51 = 521,7 U/L."}, {"q": "En méthode 2 points, pourquoi Vt ÷ Ve vaut 76 et non 51 ?", "a": ["On a mis plus d’échantillon", "On ajoute 0,5 mL de NaOH : Vt = 1,520 mL", "Le temps est de 4 min", "Le blanc compte double"], "ok": 1, "why": "Le NaOH fait partie du volume lu : 1,520 ÷ 0,020 = 76."}, {"q": "Moyenne de 0,109 d’absorbance en 4 min, ε = 17 000, Vt/Ve = 76. Activité ?", "a": ["≈ 487 U/L", "≈ 122 U/L", "≈ 30 U/L", "≈ 1 950 U/L"], "ok": 1, "why": "On divise d’abord par le temps : 0,109 ÷ 4 = 0,0273/min, puis ÷ 17 000 × 10⁶ × 76 ≈ 122 U/L."}, {"q": "« 10 µL d’échantillon + 30 µL de tampon » : quel est le facteur de dilution ?", "a": ["10", "3", "4", "1/3"], "ok": 2, "why": "10 µL dans 40 µL au total : dilution au 1/4, facteur 4."}, {"q": "Dans le blanc de la méthode 2 points, pourquoi met-on le NaOH AVANT l’échantillon ?", "a": ["Pour que l’enzyme soit tuée avant d’avoir réagi", "Pour accélérer la réaction", "Pour colorer l’échantillon", "Pour diluer le substrat"], "ok": 0, "why": "Le blanc contient tout (y compris la couleur du sérum) sauf la réaction enzymatique."}, {"q": "Pourquoi mesure-t-on la vitesse INITIALE ?", "a": ["Parce qu’elle est plus lente", "Parce qu’au début le substrat est en excès et la vitesse est constante", "Parce que l’enzyme n’est pas encore active", "Pour économiser le réactif"], "ok": 1, "why": "Au début, [S] est saturant et rien n’est épuisé : la pente est droite et proportionnelle à la quantité d’enzyme."}, {"q": "Selon Michaelis-Menten, que vaut v quand [S] = Km ?", "a": ["Vmax", "Vmax/2", "2 × Vmax", "0"], "ok": 1, "why": "Km est justement la concentration de substrat qui donne la moitié de Vmax."}, {"q": "Un inhibiteur compétitif…", "a": ["diminue Vmax, Km inchangé", "augmente Km, Vmax inchangée", "diminue Km et Vmax", "ne change rien"], "ok": 1, "why": "Il prend la place du substrat : il faut plus de substrat (Km apparent ↑), mais à saturation on retrouve Vmax."}, {"q": "Pourquoi ne dose-t-on pas la PAL sur un tube EDTA ?", "a": ["L’EDTA colore le sérum en jaune", "L’EDTA capte le Zn²⁺ et le Mg²⁺ dont la PAL a besoin", "L’EDTA augmente la PAL", "L’EDTA absorbe à 405 nm"], "ok": 1, "why": "L’EDTA est un chélateur : sans ses cofacteurs métalliques, la PAL perd son activité."}, {"q": "Trois essais : 0,141 ; 0,100 ; 0,086. Le CV vaut environ 26 %. Qu’en conclure ?", "a": ["Excellente répétabilité", "Répétabilité mauvaise : on vise en général moins de 5 %", "Le résultat est juste", "Il faut multiplier par 10⁶"], "ok": 1, "why": "Un CV de 26 % montre des écarts importants entre essais (décalage de temps, pipetage…)."}, {"q": "Principale cause d’erreur de la méthode 2 points vue en TP ?", "a": ["Le mauvais ε", "Le décalage de temps entre les cuves avant l’ajout du NaOH", "La longueur d’onde", "Le pH trop bas"], "ok": 1, "why": "Si les cuves ne réagissent pas exactement 4 min chacune, les absorbances ne sont pas comparables."}, {"q": "Carte de contrôle : un point du sérum de contrôle tombe au-delà de +3 écarts-types. On…", "a": ["accepte la série", "rejette la série et cherche l’erreur", "refait seulement le contrôle le lendemain", "divise par 3"], "ok": 1, "why": "Au-delà de ±3 s, la série est rejetée ; entre ±2 s et ±3 s, c’est une alerte."}, {"q": "Une PAL élevée avec une GGT élevée oriente vers…", "a": ["une cholestase", "un diabète", "une hypothyroïdie", "une anémie"], "ok": 0, "why": "PAL + GGT hautes : origine hépatique, bile qui s’écoule mal. PAL haute seule : penser à l’os."}],
    sections: [
      {
        id: 'principe', title: '1. Le principe : la PAL fabrique du jaune',
        html: `<p>On ne mesure pas l’enzyme directement : on mesure <b>ce qu’elle fabrique</b>. On lui donne un substrat artificiel incolore, le <b>PNPP</b> (paranitrophényl-phosphate). La PAL coupe son phosphate et libère du <b>PNP</b> (paranitrophénol), qui est <b>jaune</b> en milieu alcalin.</p>
<div class="fx-flow"><span class="n">PNPP (incolore)</span><i>+ H₂O</i><span class="n">PAL, pH ≈ 10, 37 °C, Mg²⁺</span><i>→</i><span class="n">PNP (jaune, lu à 405 nm)</span><i>+</i><span class="n">phosphate</span></div>
<p>Plus il y a de PAL, plus le jaune apparaît <b>vite</b>. On suit donc l’absorbance à <b>405 nm</b> et on transforme sa vitesse d’augmentation en activité grâce à <b>Beer-Lambert</b> (A = ε × ℓ × C).</p>
<div class="fx-table"><table><thead><tr><th>Le réactif</th><th>Il sert à</th></tr></thead><tbody>
<tr><td>Tampon alcalin (Tris, pH 8,3 à 10)</td><td>la PAL travaille à pH basique (d’où son nom) et le PNP n’est jaune qu’en milieu basique</td></tr>
<tr><td>PNPP en excès (150 mM)</td><td>substrat <b>saturant</b> : la vitesse ne dépend plus que de la quantité d’enzyme</td></tr>
<tr><td>Mg²⁺ (et Zn²⁺ dans l’enzyme)</td><td>cofacteurs : sans eux, pas d’activité</td></tr>
<tr><td>NaOH (méthode 2 points)</td><td><b>arrête</b> la réaction (pH trop haut, l’enzyme est dénaturée) et fait virer tout le PNP au jaune</td></tr>
</tbody></table></div>
<h4>Pourquoi on dose la PAL en clinique</h4>
<ul><li>Elle augmente dans les <b>cholestases</b> (bile qui ne s’écoule plus : calcul, tumeur), avec la <b>GGT</b>.</li><li>Elle augmente quand l’<b>os</b> se fabrique beaucoup : croissance de l’enfant, maladie de Paget, métastases osseuses, rachitisme.</li><li>Elle est haute à la fin de la <b>grossesse</b> (PAL du placenta).</li><li>Valeurs usuelles chez l’adulte : à peu près <b>40 à 130 U/L</b> (ça dépend de la technique et du labo).</li></ul>`,
      },
      {
        id: 'unites', title: '2. Les unités d’activité',
        html: `<p>Une activité enzymatique, c’est une <b>quantité de substrat transformée par unité de temps</b>, pas une concentration de protéine.</p>
<div class="fx-two"><div class="fx-col up"><p class="fx-head">Unité internationale</p><p class="fx-hor">1 U</p><p>= 1 <b>µmol</b> de substrat transformé par <b>minute</b></p><p class="fx-arr">dans le sang : U/L</p></div>
<div class="fx-col down"><p class="fx-head">Unité du système international</p><p class="fx-hor">1 kat</p><p>= 1 <b>mol</b> transformée par <b>seconde</b></p><p class="fx-arr">1 U = 16,67 nkat</p></div></div>
<p class="fx-tip">💡 Ici, 1 PNPP coupé = 1 PNP formé. Donc compter les µmol de PNP qui apparaissent par minute, c’est compter les U de PAL.</p>
<div class="fx-trap"><b>⚠ Le facteur 10⁶.</b> Beer-Lambert te donne des <b>mol</b>/L. Pour passer en <b>µmol</b>/L (donc en U/L), tu multiplies par 10⁶. C’est l’oubli le plus fréquent.</div>`,
      },
      {
        id: 'cinetique', title: '3. Méthode cinétique continue (la plus juste)',
        html: `<p>On met le substrat et le tampon dans la cuve, on ajoute l’échantillon, et le spectro <b>mesure l’absorbance en continu</b> pendant quelques minutes. Il donne directement la <b>pente ΔA/min</b>.</p>
<div class="fx-fig">${kinSvg()}</div>
<p class="fx-cap">On garde seulement la partie <b>droite</b> du début : c’est la <b>vitesse initiale</b>. Si la courbe s’aplatit, le substrat s’épuise et la pente est fausse : on <b>dilue</b> l’échantillon et on recommence.</p>
<h4>La formule</h4>
<div class="fx-formula">Activité (U/L) = (ΔA/min) ÷ (ε × ℓ) × 10⁶ × (Vt ÷ Ve) × Fd</div>
<ul><li><b>ε</b> = 17 000 L.mol⁻¹.cm⁻¹ (valeur du TP, à reprendre de l’énoncé), <b>ℓ</b> = 1 cm.</li><li><b>Vt</b> = volume total dans la cuve, <b>Ve</b> = volume d’échantillon.</li><li><b>Fd</b> = facteur de dilution de l’échantillon, s’il a été dilué avant.</li></ul>
<h4>Exemple du TP</h4>
<div class="fx-steps">
<div><b>1</b><span>Cuve : 0,9 mL de tampon + 0,1 mL de PNPP + <b>0,020 mL</b> d’échantillon → Vt = <b>1,020 mL</b>, donc Vt ÷ Ve = 1,020 ÷ 0,020 = <b>51</b>.</span></div>
<div><b>2</b><span>Le spectro donne ΔA/min = <b>0,1739</b>.</span></div>
<div><b>3</b><span>0,1739 ÷ 17 000 × 10⁶ × 51 = <b>521,7 U/L</b> dans l’échantillon mis dans la cuve.</span></div>
<div><b>4</b><span>S’il avait été dilué au 1/4 avant, il faudrait encore × 4 → <b>2 087 U/L</b> dans le sérum de départ.</span></div>
</div>
<p class="fx-tip">💡 Le prof veut l’<b>expression littérale</b> d’abord (la formule avec les lettres), puis l’application numérique avec l’unité.</p>`,
      },
      {
        id: 'deuxpoints', title: '4. Méthode en 2 points (temps fixe)',
        html: `<p>Ici on <b>arrête</b> la réaction au bout d’un temps fixé, et on lit une seule absorbance par cuve. Plus rapide pour beaucoup d’échantillons, mais moins juste.</p>
<div class="fx-steps">
<div><b>1</b><span>Dans 4 cuves (1 blanc + 3 essais) : 0,9 mL de tampon + 0,1 mL de PNPP.</span></div>
<div><b>2</b><span><b>Blanc</b> : on met d’abord 0,5 mL de NaOH, <i>puis</i> 20 µL d’échantillon. L’enzyme est tuée avant d’avoir travaillé, donc le blanc contient tout sauf la réaction.</span></div>
<div><b>3</b><span><b>Essais</b> : 20 µL d’échantillon, on mélange et on lance le chrono.</span></div>
<div><b>4</b><span>Au bout de <b>4 min</b> pile : 0,5 mL de NaOH dans chaque essai pour arrêter. On lit à 405 nm contre le blanc.</span></div>
</div>
<div class="fx-formula">Activité (U/L) = (ΔA ÷ t) ÷ (ε × ℓ) × 10⁶ × (Vt ÷ Ve) × Fd</div>
<p>Vt contient maintenant le NaOH : 0,9 + 0,1 + 0,020 + 0,5 = <b>1,520 mL</b>, donc Vt ÷ Ve = <b>76</b>.</p>
<p>Exemple : moyenne des 3 essais = (0,141 + 0,100 + 0,086) ÷ 3 = <b>0,109</b> en 4 min → 0,109 ÷ 4 = 0,0273 par min → 0,0273 ÷ 17 000 × 10⁶ × 76 = <b>≈ 122 U/L</b>.</p>
<div class="fx-trap"><b>⚠ Trois pièges.</b><br>① Penser à <b>diviser par le temps</b> (4 min) : l’activité est une vitesse.<br>② Compter le <b>NaOH dans Vt</b> (76 et pas 51).<br>③ « 10 µL d’échantillon + 30 µL de tampon », c’est une dilution au <b>1/4</b> (10 sur 40 au total), pas au 1/10.</div>
<div class="fx-cmp"><div><h5>Cinétique continue</h5><ul class="fx-check"><li class="ok">on voit si la vitesse reste constante</li><li class="ok">le temps est géré par le spectro</li><li class="no">plus long, un échantillon à la fois</li></ul></div>
<div><h5>2 points</h5><ul class="fx-check"><li class="ok">rapide, beaucoup d’échantillons</li><li class="no">on suppose que la vitesse est restée constante sans le vérifier</li><li class="no">décalage de temps entre les cuves = erreur</li></ul></div></div>`,
      },
      {
        id: 'mm', title: '5. Pourquoi le substrat doit être en excès (Michaelis-Menten)',
        html: `<p>La vitesse d’une enzyme dépend de la quantité de substrat. Quand le substrat est <b>saturant</b>, toutes les enzymes travaillent à fond : la vitesse atteint <b>Vmax</b>, et Vmax est <b>proportionnelle à la quantité d’enzyme</b>. C’est exactement ce qu’on veut mesurer.</p>
<div class="fx-fig">${mmSvg()}</div>
<div class="fx-formula">v = Vmax × [S] ÷ (Km + [S])</div>
<ul><li><b>Km</b> = la concentration de substrat qui donne la moitié de Vmax. Petit Km = l’enzyme a beaucoup d’<b>affinité</b> pour son substrat.</li><li>Règle pratique : on met <b>[S] ≥ 10 × Km</b> pour être presque à Vmax.</li><li>On dit que la réaction est <b>d’ordre 0</b> par rapport au substrat : la pente ne dépend plus de [S].</li></ul>
<h4>La droite de Lineweaver-Burk (si on te demande Km et Vmax)</h4>
<div class="fx-formula">1/v = (Km/Vmax) × 1/[S] + 1/Vmax</div>
<p>On trace 1/v en fonction de 1/[S] : on obtient une droite. Elle coupe l’axe vertical à <b>1/Vmax</b> et l’axe horizontal à <b>−1/Km</b>.</p>
<h4>Les inhibiteurs</h4>
<div class="fx-table"><table><thead><tr><th>Type</th><th>Km</th><th>Vmax</th><th>Exemple pour la PAL</th></tr></thead><tbody>
<tr><td>Compétitif (se met à la place du substrat)</td><td>augmente</td><td>ne change pas</td><td>le <b>phosphate</b>, produit de la réaction</td></tr>
<tr><td>Non compétitif (se fixe ailleurs)</td><td>ne change pas</td><td>diminue</td><td>—</td></tr>
<tr><td>Incompétitif (se fixe au complexe ES)</td><td>diminue</td><td>diminue</td><td><b>L-phénylalanine</b> sur la PAL intestinale et placentaire</td></tr>
<tr><td>Chélateur de cofacteur</td><td colspan="2">activité perdue</td><td><b>EDTA</b> (capte Zn²⁺ et Mg²⁺) : pas de tube EDTA pour doser la PAL</td></tr>
</tbody></table></div>`,
      },
      {
        id: 'qualite', title: '6. Le suivi analytique : tes résultats sont-ils fiables ?',
        html: `<p>Faire le dosage en <b>triplicat</b> sert à vérifier qu’on retombe sur la même valeur. On calcule la moyenne, l’écart-type et le <b>coefficient de variation (CV)</b>.</p>
<div class="fx-formula">CV (%) = écart-type ÷ moyenne × 100</div>
<h4>Exemple avec les 3 essais du TP</h4>
<div class="fx-steps">
<div><b>1</b><span>Moyenne : (0,141 + 0,100 + 0,086) ÷ 3 = <b>0,109</b>.</span></div>
<div><b>2</b><span>Écarts à la moyenne : +0,032 ; −0,009 ; −0,023. Au carré et additionnés : 0,00163. Divisé par (n − 1) = 2, puis racine : écart-type ≈ <b>0,029</b>.</span></div>
<div><b>3</b><span>CV = 0,029 ÷ 0,109 × 100 ≈ <b>26 %</b>. Beaucoup trop : en biochimie, on vise en général <b>moins de 5 %</b>.</span></div>
</div>
<h4>D’où viennent ces écarts ? (la partie « analyse critique »)</h4>
<ul><li><b>Décalage de temps</b> entre les cuves : si on ajoute le NaOH à 4 min 10 dans une cuve et à 4 min 40 dans une autre, elles n’ont pas réagi le même temps.</li><li>Pipetage de petits volumes (20 µL) : une bulle = une grosse erreur.</li><li>Mélange insuffisant, température qui varie (cuve froide sortie de la glace).</li></ul>
<p><b>Améliorations</b> : démarrer les cuves avec un décalage fixe (par exemple 30 s) et les arrêter avec le même décalage, allonger un peu le temps de réaction, pré-incuber les réactifs à 37 °C, utiliser des pipettes adaptées, ou passer à la méthode cinétique.</p>
<div class="fx-table"><table><thead><tr><th>Mot du cours</th><th>Ce que ça veut dire</th></tr></thead><tbody>
<tr><td>Répétabilité</td><td>même manip, même jour, même personne : on retrouve la même valeur ?</td></tr>
<tr><td>Reproductibilité</td><td>jours, personnes ou appareils différents : on retrouve la même valeur ?</td></tr>
<tr><td>Justesse</td><td>la moyenne tombe-t-elle sur la <b>vraie</b> valeur (sérum de contrôle de valeur connue) ?</td></tr>
<tr><td>Linéarité</td><td>jusqu’à quelle activité la pente reste droite ; au-delà on dilue</td></tr>
<tr><td>Blanc réactif</td><td>corrige le PNPP qui se coupe un peu tout seul et la couleur propre du sérum</td></tr>
</tbody></table></div>
<h4>La carte de contrôle</h4>
<div class="fx-fig">${ljSvg()}</div>
<p class="fx-cap">Chaque jour on dose un <b>sérum de contrôle</b> et on place sa valeur. Tant qu’on reste entre moyenne ± 2 écarts-types, la série est acceptée. Un point au-delà de ± 3 écarts-types : on <b>rejette</b> la série et on cherche l’erreur.</p>`,
      },
      {
        id: 'checklist', title: '7. Checklist de la veille',
        html: `<ul class="fx-todo">
<li>Je sais écrire la réaction <b>PNPP → PNP (jaune, 405 nm) + phosphate</b> catalysée par la PAL.</li>
<li>Je sais que <b>1 U = 1 µmol/min</b> et que 1 U = 16,67 nkat.</li>
<li>Je sais écrire <b>Activité = ΔA/min ÷ (ε ℓ) × 10⁶ × Vt/Ve × Fd</b> et je n’oublie pas le 10⁶.</li>
<li>Je sais retrouver <b>Vt/Ve = 51</b> (cinétique) et <b>76</b> (2 points, avec le NaOH).</li>
<li>Je sais pourquoi on prend la <b>vitesse initiale</b> et un <b>substrat en excès</b> (Michaelis-Menten, ordre 0).</li>
<li>Je sais le rôle du <b>blanc</b> et du <b>NaOH</b>.</li>
<li>Je sais calculer un <b>CV</b> et critiquer un protocole (décalage de temps, pipetage, température).</li>
<li>Je connais 2 causes de <b>PAL haute</b> : cholestase et os (croissance, Paget, métastases).</li>
<li>J’ai ma <b>calculatrice</b> 🧮.</li></ul>`,
      },
    ],
  },
];

/* ───────── Schémas (SVG statiques, couleurs via variables CSS) ───────── */
function hgpoSvg() {
  const T = [0, 30, 60, 90, 120, 150, 180, 210, 240], G = [5.42, 8.47, 7.22, 6.53, 5.42, 5.0, 4.72, 5.0, 5.42], D = [7.2, 12.5, 14.2, 13.4, 12.0, 10.6, 9.4, 8.6, 8.0];
  const x = (t) => 50 + t * 1.75, y = (g) => 230 - (g - 3) * 14;
  const path = (arr) => arr.map((g, i) => `${i ? 'L' : 'M'}${x(T[i]).toFixed(0)} ${y(g).toFixed(0)}`).join(' ');
  return `<svg viewBox="0 0 480 270" role="img" aria-label="Courbe d'HGPO : chez le patient la glycémie monte à 8,5 mmol/L à 30 minutes puis revient à 5,4 ; chez un diabétique elle monte plus haut et redescend lentement">
<g class="fx-ax">${[4, 6, 8, 10, 12, 14].map((g) => `<line x1="50" x2="470" y1="${y(g)}" y2="${y(g)}"/><text x="42" y="${y(g) + 4}" text-anchor="end">${g}</text>`).join('')}
${T.map((t) => `<text x="${x(t)}" y="252" text-anchor="middle">${t}</text>`).join('')}<text x="260" y="268" text-anchor="middle">temps (min)</text><text x="8" y="14">mmol/L</text></g>
<line x1="50" x2="470" y1="${y(7.8)}" y2="${y(7.8)}" class="fx-lim"/><text x="468" y="${y(7.8) - 5}" text-anchor="end" class="fx-lab">7,8 : seuil à 2 h</text>
<path d="${path(D)}" class="fx-l2"/><text x="${x(90)}" y="${y(14.2) - 8}" class="fx-lab">diabétique (exemple)</text>
<path d="${path(G)}" class="fx-l1"/>${G.map((g, i) => `<circle cx="${x(T[i])}" cy="${y(g)}" r="4" class="fx-pt"/>`).join('')}
<text x="${x(30) + 8}" y="${y(8.47) - 8}" class="fx-lab b">pic : absorption</text><text x="${x(180)}" y="${y(4.72) + 18}" text-anchor="middle" class="fx-lab b">hypo réactionnelle</text></svg>`;
}

function glyFlow() {
  return `<div class="fx-two"><div class="fx-col up"><p class="fx-head">Glycémie trop <b>haute</b> (après un repas)</p><p>Cellules <b>β</b> du pancréas</p><p class="fx-arr">↓ sécrètent</p><p class="fx-hor">INSULINE</p><p class="fx-arr">↓ sur le foie, les muscles, le tissu adipeux</p><p>Les transporteurs <b>GLUT</b> montent à la membrane : le glucose entre<br><b>Glycogénogenèse</b> (stockage en glycogène) + <b>lipogenèse</b></p><p class="fx-res">⬇ La glycémie baisse</p></div>
<div class="fx-col down"><p class="fx-head">Glycémie trop <b>basse</b> (à jeun)</p><p>Cellules <b>α</b> du pancréas</p><p class="fx-arr">↓ sécrètent</p><p class="fx-hor">GLUCAGON</p><p class="fx-arr">↓ sur le foie (récepteur → protéine G → AMPc)</p><p><b>Glycogénolyse</b> (on casse le glycogène)<br><b>Néoglucogenèse</b> (glucose fabriqué à partir d’acides aminés)</p><p class="fx-res">⬆ La glycémie remonte</p></div></div>`;
}

function lipoSvg() {
  const box = (x, y, w, t, cls) => `<g class="fx-node ${cls}"><rect x="${x}" y="${y}" width="${w}" height="34" rx="12"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle">${t}</text></g>`;
  const ar = (x1, y1, x2, y2, lab, lx, ly) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="fx-arrow" marker-end="url(#fxa)"/>${lab ? `<text x="${lx}" y="${ly}" class="fx-lab" text-anchor="middle">${lab}</text>` : ''}`;
  return `<svg viewBox="0 0 520 300" role="img" aria-label="Trajet des lipoprotéines : intestin vers chylomicrons, lipoprotéine lipase, remnants vers le foie ; foie vers VLDL, IDL, LDL vers tissus et artères ; HDL des tissus vers le foie">
<defs><marker id="fxa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fx-arrowhead"/></marker></defs>
<text x="10" y="18" class="fx-lab b">Voie du repas (exogène)</text><text x="10" y="168" class="fx-lab b">Voie du foie (endogène)</text>
${box(10, 30, 100, 'Intestin', 'organ')}${box(160, 30, 120, 'Chylomicrons', 'c1')}${box(330, 30, 90, 'Remnants', 'c1')}${box(440, 30, 70, 'Foie', 'organ')}
${ar(110, 47, 158, 47)}${ar(280, 47, 328, 47, 'LPL', 304, 40)}${ar(420, 47, 438, 47)}
<text x="220" y="84" class="fx-lab" text-anchor="middle">↓ acides gras → muscles, tissu adipeux</text>
${box(10, 180, 70, 'Foie', 'organ')}${box(110, 180, 80, 'VLDL', 'c2')}${box(220, 180, 70, 'IDL', 'c2')}${box(320, 180, 70, 'LDL', 'c3')}${box(420, 180, 90, 'Tissus, artères', 'organ')}
${ar(80, 197, 108, 197)}${ar(190, 197, 218, 197, 'LPL', 204, 190)}${ar(290, 197, 318, 197)}${ar(390, 197, 418, 197)}
${box(200, 250, 90, 'HDL', 'c4')}${ar(440, 214, 292, 262, 'récupère le cholestérol', 400, 252)}${ar(200, 267, 60, 216, 'retour au foie', 110, 262)}
<text x="355" y="238" class="fx-lab warn" text-anchor="middle">LDL en excès = plaque d’athérome</text></svg>`;
}

function thyroSvg() {
  const box = (y, t, s, cls) => `<g class="fx-node ${cls}"><rect x="120" y="${y}" width="200" height="40" rx="12"/><text x="220" y="${y + 18}" text-anchor="middle">${t}</text><text x="220" y="${y + 33}" text-anchor="middle" class="fx-sub">${s}</text></g>`;
  return `<svg viewBox="0 0 440 250" role="img" aria-label="Axe hypothalamus, hypophyse, thyroïde : TRH stimule la TSH qui stimule T3 et T4 ; T3 et T4 freinent en retour">
<defs><marker id="fxb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fx-arrowhead"/></marker></defs>
${box(10, 'Hypothalamus', 'sécrète la TRH', 'c2')}${box(90, 'Hypophyse', 'sécrète la TSH', 'c3')}${box(170, 'Thyroïde', 'sécrète T4 (et T3)', 'c1')}
<line x1="220" y1="50" x2="220" y2="88" class="fx-arrow" marker-end="url(#fxb)"/><text x="228" y="74" class="fx-lab">TRH (+)</text>
<line x1="220" y1="130" x2="220" y2="168" class="fx-arrow" marker-end="url(#fxb)"/><text x="228" y="154" class="fx-lab">TSH (+)</text>
<path d="M320 190 C 400 190 400 30 322 30" class="fx-back" marker-end="url(#fxb)"/><path d="M320 195 C 380 195 380 110 322 110" class="fx-back" marker-end="url(#fxb)"/>
<text x="404" y="120" class="fx-lab warn" text-anchor="middle" transform="rotate(90 404 120)">T3/T4 freinent (−)</text></svg>`;
}

function queridoSvg() {
  const x = (h) => 50 + h * 15, y = (p) => 222 - p * 3.2;
  const pts = (arr) => arr.map(([h, p], i) => `${i ? 'L' : 'M'}${x(h)} ${y(p)}`).join(' ');
  const N = [[0, 0], [2, 18], [6, 45], [12, 52], [24, 55]], P = [[0, 0], [6, 8], [12, 10], [24, 12]], S = [[0, 0], [2, 8], [6, 30], [12, 40], [24, 45]];
  return `<svg viewBox="0 0 540 262" role="img" aria-label="Test de Quérido : après injection de TSH, la captation d'iode monte chez le sujet normal et dans l'hypothyroïdie secondaire, mais reste basse dans l'hypothyroïdie primitive">
<g class="fx-ax">${[0, 20, 40, 60].map((p) => `<line x1="50" x2="420" y1="${y(p)}" y2="${y(p)}"/><text x="42" y="${y(p) + 4}" text-anchor="end">${p} %</text>`).join('')}
${[0, 6, 12, 24].map((h) => `<text x="${x(h)}" y="240" text-anchor="middle">${h} h</text>`).join('')}<text x="8" y="12">captation d’iode (%)</text></g>
<path d="${pts(N)}" class="fx-l1"/><text x="${x(24) + 6}" y="${y(55) + 4}" class="fx-lab b">normal</text>
<path d="${pts(S)}" class="fx-l3"/><text x="${x(24) + 6}" y="${y(45) + 14}" class="fx-lab">hypo secondaire</text>
<path d="${pts(P)}" class="fx-l2"/><text x="${x(24) + 6}" y="${y(12) + 4}" class="fx-lab">hypo primitive</text>
<text x="${x(0)}" y="257" class="fx-lab">↑ injection de TSH à 0 h</text></svg>`;
}

function kinSvg() {
  const x = (t) => 50 + t * 95, y = (a) => 210 - a * 880;
  const curve = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].map((t) => [t, t <= 2.2 ? 0.1739 * t / 2.2 * 0.85 : 0.1478 + (0.2 - 0.1478) * (1 - Math.exp(-(t - 2.2) * 1.2))]);
  const d = curve.map(([t, a], i) => `${i ? 'L' : 'M'}${x(t).toFixed(0)} ${y(a).toFixed(0)}`).join(' ');
  return `<svg viewBox="0 0 480 250" role="img" aria-label="Absorbance à 405 nm en fonction du temps : elle augmente en ligne droite au début, c'est la vitesse initiale, puis s'aplatit quand le substrat s'épuise">
<g class="fx-ax">${[0, 0.05, 0.1, 0.15, 0.2].map((a) => `<line x1="50" x2="440" y1="${y(a)}" y2="${y(a)}"/><text x="42" y="${y(a) + 4}" text-anchor="end">${String(a).replace('.', ',')}</text>`).join('')}
${[0, 1, 2, 3, 4].map((t) => `<text x="${x(t)}" y="232" text-anchor="middle">${t}</text>`).join('')}<text x="250" y="248" text-anchor="middle">temps (min)</text><text x="8" y="14">A (405 nm)</text></g>
<path d="${d}" class="fx-l1"/>
<line x1="${x(0)}" y1="${y(0)}" x2="${x(2.6)}" y2="${y(0.1739 * 2.6 / 2.2 * 0.85)}" class="fx-lim"/>
<text x="${x(0.15)}" y="${y(0.13)}" class="fx-lab b">partie droite = vitesse initiale</text>
<text x="${x(0.15)}" y="${y(0.13) + 16}" class="fx-lab">pente = ΔA/min</text>
<text x="${x(3)}" y="${y(0.2) - 10}" class="fx-lab warn" text-anchor="middle">s’aplatit : substrat épuisé</text></svg>`;
}

function mmSvg() {
  const x = (s) => 50 + s * 38, y = (v) => 210 - v * 170, Km = 1, V = 1;
  const d = Array.from({ length: 41 }, (_, i) => i * 0.25).map((s, i) => `${i ? 'L' : 'M'}${x(s).toFixed(1)} ${y(V * s / (Km + s)).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 480 250" role="img" aria-label="Courbe de Michaelis-Menten : la vitesse augmente avec la concentration de substrat puis plafonne à Vmax ; Km est la concentration qui donne la moitié de Vmax">
<g class="fx-ax"><line x1="50" x2="440" y1="${y(0)}" y2="${y(0)}"/><line x1="50" x2="50" y1="${y(0)}" y2="20"/><text x="250" y="238" text-anchor="middle">[S] (substrat)</text><text x="8" y="14">vitesse v</text></g>
<line x1="50" x2="440" y1="${y(1)}" y2="${y(1)}" class="fx-lim"/><text x="438" y="${y(1) - 6}" text-anchor="end" class="fx-lab b">Vmax</text>
<line x1="50" x2="${x(1)}" y1="${y(0.5)}" y2="${y(0.5)}" class="fx-l2"/><line x1="${x(1)}" x2="${x(1)}" y1="${y(0.5)}" y2="${y(0)}" class="fx-l2"/>
<text x="56" y="${y(0.5) - 6}" class="fx-lab">Vmax/2</text><text x="${x(1)}" y="${y(0) + 16}" text-anchor="middle" class="fx-lab b">Km</text>
<path d="${d}" class="fx-l1"/>
<rect x="${x(6)}" y="${y(0.98) - 4}" width="${x(10) - x(6)}" height="${y(0.8) - y(0.98) + 8}" rx="8" fill="none" class="fx-l3"/>
<text x="${x(8)}" y="${y(0.8) + 22}" text-anchor="middle" class="fx-lab b">zone du dosage : [S] ≥ 10 × Km</text></svg>`;
}

function ljSvg() {
  const vals = [0.3, -0.8, 1.1, 0.2, -1.4, 0.6, 1.8, -0.4, 2.4, 0.1, -0.9, 3.3, 0.5];
  const x = (i) => 84 + i * 28, y = (z) => 125 - z * 30;
  const lines = [[3, 'fx-lim', '+3 s'], [2, 'fx-l2', '+2 s'], [0, 'fx-l3', 'moyenne'], [-2, 'fx-l2', '−2 s'], [-3, 'fx-lim', '−3 s']];
  return `<svg viewBox="0 0 480 250" role="img" aria-label="Carte de contrôle de Levey-Jennings : les valeurs du sérum de contrôle restent entre plus ou moins 2 écarts-types sauf un point au-delà de 2 et un point au-delà de 3 écarts-types, qui fait rejeter la série">
${lines.map(([z, c, t]) => `<line x1="76" x2="440" y1="${y(z)}" y2="${y(z)}" class="${c}"/><text x="70" y="${y(z) + 4}" text-anchor="end" class="fx-lab">${t}</text>`).join('')}
<path d="${vals.map((z, i) => `${i ? 'L' : 'M'}${x(i)} ${y(z)}`).join(' ')}" class="fx-l1" style="stroke-width:2"/>
${vals.map((z, i) => `<circle cx="${x(i)}" cy="${y(z)}" r="4" class="fx-pt"/>`).join('')}
<text x="${x(8)}" y="${y(2.4) - 10}" text-anchor="middle" class="fx-lab">alerte</text>
<text x="${x(11)}" y="${y(3.3) - 10}" text-anchor="middle" class="fx-lab warn">rejet</text>
<text x="250" y="240" text-anchor="middle" class="fx-lab">jours (un sérum de contrôle par série)</text></svg>`;
}
