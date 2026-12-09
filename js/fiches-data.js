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
