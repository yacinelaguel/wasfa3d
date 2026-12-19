const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/versions-public-43ozDtlI.js","assets/rolldown-runtime-hePW80VL.js","assets/versions-public-88MhDVvm.js","assets/onglet-compte-Bg5Ou4px.js","assets/index-Bcguwc7q.js","assets/progression-ChOI8F0e.js","assets/installation-SX-R27bZ.js","assets/autre-CgimreH-.js","assets/i18n-CRYOgpNN.js","assets/accueil-DhSt_Usc.js","assets/reliefs-C3YBBHGf.js","assets/identifiants_anatomiques-Dl-5Q_kN.js","assets/three.module-6LNuBWct.js","assets/materiau-CSmXuGtZ.js","assets/reperes_faits-BMIf8-Xo.js","assets/appareil-CORbhAwN.js","assets/OrbitControls-BDPzvZ_N.js","assets/DRACOLoader-DhArX7EP.js","assets/calques-Cq6CdrVp.js","assets/faits_structure-CmU92g53.js","assets/chaine_trost-uN3tglj5.js","assets/perles-DZn1zj9t.js","assets/lots_atlas-CjVWTScT.js","assets/interosseux-BAKgLyEl.js","assets/materiau_tissu-Gpk-Mx62.js","assets/lobes-D6o0Q5_h.js","assets/mouvements_proximite-De18T07O.js","assets/familles_anatomiques-Bp8Y-yP0.js","assets/noms_recherche-D6nZ60gc.js","assets/lexique_mannequin-WwZhbwEI.js","assets/os-CnE5jXfu.js","assets/oreille-D_MNL3OS.js","assets/calques-1Na6PU8x.css","assets/os-C0UMomP-.js","assets/os_fiches-BjiW0cyP.js","assets/adresses-imagerie-C4lMOiJy.js","assets/domaine_quiz-DaGQOe4i.js","assets/feuille_glissante-DzT-rclt.js","assets/planches-DCulaz3z.js","assets/quota-OEoP7cyR.js","assets/planches_msk-DNZRRKo9.js","assets/scanner-1EDnmQzT.js","assets/bassett_i18n-DPZtxfJC.js","assets/catalogue_examens-BUBPWMGN.js","assets/legendes_coupe-bDF74bA0.js","assets/pont_3d_imagerie-DCr33XP6.js","assets/coupes_reelles-DWIQR94B.js","assets/clavier_quiz-DqEt6dSJ.js","assets/recherche_imagerie-CgD8CB1N.js","assets/collections_bassett-u1Z0gyS8.js","assets/plein_ecran-C-7yUyMe.js","assets/mouvements-Dkg7wZCm.js","assets/mouvements_surfaces-BccPIEVe.js","assets/quiz_scene-Nimph_R7.js","assets/mobile-CEMNc6V0.js"])))=>i.map(i=>d[i]);
import{O as e,o as t}from"./index-Bcguwc7q.js";import{t as n}from"./LegacyMount-T__wgRC9.js";var r=`  <!-- ======== Accueil : squelette 3D ======== -->
  <section id="accueil">
    <h1 style="position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0">Easy Anat : anatomie interactive en 3D, imagerie annotée et quiz</h1>
    <canvas id="scene"></canvas>
    <svg id="fleches" aria-hidden="true"></svg>
    <div id="reperes"></div>
    <div id="etiquettes"></div>

    <header class="barre">
      <div class="accueil-debut">
        <button type="button" class="marque" id="marque-accueil" aria-label="Easy Anat — retour à l'accueil"><img class="logo-easy" src="assets/icones/logo-os.png" width="24" height="24" alt=""><span>Easy Anat</span></button>
        <div class="cq-acces" hidden>
          <button type="button" class="cq-rapide" aria-label="Rechercher une structure ou une scène" title="Rechercher une structure ou une scène"
                  aria-haspopup="dialog" aria-controls="cq-dialogue" aria-keyshortcuts="Control+k Meta+k /">
            <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/></svg>
            <span class="cq-libelle" translate="no"></span><span class="cq-court">Rechercher</span>
            <kbd dir="ltr" translate="no" aria-hidden="true"></kbd>
          </button>
        </div>
      </div>
      <div class="modes" role="group" aria-label="Mode d'exploration">
        <button class="mode actif" data-mode="squelette">Vue 3D</button>
        <button class="mode" data-mode="insertions" aria-label="Insertions musculaires">Insertions<span class="mode-precision"> musculaires</span></button>
        <button class="mode" data-mode="coupe">Vue coupe</button>
        <span id="chargement-muscles" class="mini-spin" hidden></span>
      </div>
      <nav class="menu" aria-label="Navigation principale">
        <button class="lien actif" id="nav-explorer">Explorer</button>
        <button class="lien" disabled title="Bientôt">Pathologies</button>
        <button class="lien" id="nav-scanner">Imagerie</button>
        <a class="lien" id="nav-bibliotheque" href="/bibliotheque">Bibliothèque</a>
        <button class="lien" id="nav-quiz">Quiz</button>
        <!-- « Autres » ouvre les modules complémentaires (js/autre.js). #nav-planches reste là, masqué : Planches, Quiz et Imagerie s'y accrochent. -->
        <button class="lien" id="nav-planches">Planches</button>
        <button class="lien" id="nav-autre" aria-haspopup="true" aria-expanded="false" aria-controls="autre-choix">Autres</button>
        <a class="lien" id="nav-apropos" href="/a-propos">Hors ligne</a>
        <a class="lien" id="nav-compte" href="/auth"><span class="nav-compte-libelle">Connexion</span></a>
      </nav>
    </header>

    <!-- Planches neuro : coupes IRM vectorisées (construit par js/planches.js) -->
    <section id="planches" hidden></section>
    <!-- Planches MSK : rendus du modèle 3D, flèche + légende (construit par js/planches_msk.js) -->
    <section id="planches-msk" class="pm-racine" hidden></section>
    <section id="imagerie" aria-label="Imagerie" hidden>
      <nav class="im-examens pl-seg" aria-label="Examen">
        <button type="button" data-vue="tap" class="actif" aria-pressed="true">Scanner</button>
        <button type="button" data-vue="irm" aria-pressed="false">IRM</button>
        <button type="button" data-vue="radio" aria-pressed="false" translate="no">Radio du thorax</button>
        <button type="button" data-vue="normaux" aria-pressed="false">Examens normaux</button>
        <button type="button" data-vue="vhf" aria-pressed="false">Coupes réelles</button>
      </nav>
      <section id="scanner" aria-label="Visionneuse radiologique"></section>
      <section id="radio-thorax" class="ds-racine" translate="no" hidden></section>
      <section id="coupes-reelles" aria-label="Coupes anatomiques du Visible Human" hidden></section>
      <section id="examens-normaux" aria-label="Examens normaux : IRM et arthroscanners" hidden></section>
      <section id="sequences-irm" aria-label="Séquences de l’IRM cérébrale" hidden></section>
      <div class="im-sources">
        <details data-sources="tap" hidden>
          <summary>Sources des scanners</summary>
          <p><a href="/credits#imagerie" target="_blank" rel="noopener noreferrer">Crédits et licences</a></p>
          <p>Squelette : scanner du Visible Human Female, courtesy of the U.S. National Library of Medicine, aligné par l’Université de Denver. 143 os segmentés par BoneHub, <a href="https://doi.org/10.57967/hf/10464">Visible Human Full-Skeleton 3D Bone Models</a>, sous <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Rééchantillonné à 1,5 × 1,5 × 2 mm par Easy Anat.</p>
          <p>Thorax, fenêtre Parenchyme : scanner thoracique sans injection réalisé sur un scanner à comptage photonique (coupes natives de 0,4 mm), examen anonymisé. Segmentation par <a href="https://github.com/wasserth/TotalSegmentator">TotalSegmentator</a> (tâches sous licence Apache-2.0) ; lobes recalés sur les scissures et segments pulmonaires calculés à partir des bronches segmentaires par Easy Anat, non validés anatomiquement.</p>
          <p>Membres inférieurs : angioscanner de l’aorte aux orteils (temps artériel), examen anonymisé. Segmentation par <a href="https://github.com/wasserth/TotalSegmentator">TotalSegmentator</a> (Wasserthal et al., 2023, tâches sous licence Apache-2.0), artères des membres inférieurs nommées, os de la jambe et du pied et corrections faits à la main par Easy Anat.</p>
          <p>Cérébral : angioscanner du polygone de Willis (coupes natives de 0,4 mm) et scanner injecté au temps tardif (1 mm) du même patient, réalisés sur un scanner à comptage photonique, examens anonymisés, visage effacé, reformatés dans le plan bicalleux et alignés l’un sur l’autre. Artères et veines nommées par le modèle TopBrain 2025 de l’équipe UZH (TopBrain challenge, Yang, Shit, Menze et al., <a href="https://doi.org/10.5281/zenodo.21959166">Zenodo 21959166</a>, CC BY 4.0), branches distales, sinus et veines corticales complétés par Easy Anat. Encéphale par <a href="https://github.com/BBillot/SynthSeg">SynthSeg 2.0</a> (Billot et al., <i>Medical Image Analysis</i>, 2023), ventricules et orbites par <a href="https://github.com/wasserth/TotalSegmentator">TotalSegmentator</a> (tâches sous licence Apache-2.0). Non relu par un neuroradiologue.</p>
          <p>Massif facial : cone beam (CBCT) du plancher de l’orbite à la mandibule, volume Integrity_L_003 du jeu STS-3D-Tooth, Wang Y. et al., « A multi-modal dental dataset for semi-supervised deep learning image segmentation », <i>Scientific Data</i> 12 (2025), <a href="https://doi.org/10.1038/s41597-024-04306-9">doi:10.1038/s41597-024-04306-9</a>, données <a href="https://doi.org/10.5281/zenodo.10597292">Zenodo 10597292</a>, sous <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Taille de voxel estimée (0,25 mm, ± 10 %), volume débruité par Easy Anat. Dents : masque du jeu, numéroté en FDI ; os, muscles, cavités et glandes par <a href="https://github.com/wasserth/TotalSegmentator">TotalSegmentator</a> (tâches sous licence Apache-2.0) ; maxillaires et os zygomatiques séparés par Easy Anat. Non validé anatomiquement ; côté droit / gauche tel que fourni par le jeu.</p>
          <p>Oreille : rocher prélevé, spécimen ZETA de la bibliothèque OpenEar, Sieber et al., <i>Scientific Data</i> (2019), <a href="https://doi.org/10.5281/zenodo.1473724">Zenodo 1473724</a>, sous <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Réorienté dans les plans anatomiques et rééchantillonné à 0,25 mm par Easy Anat.</p>
          <p class="web-microct">Le micro-scanner de la tête a été rééchantillonné et annoté par Easy Anat. MorphoMuseuM réserve ces données à un usage non commercial.</p>
          <p class="web-microct" translate="no" dir="ltr"><a href="https://morphomuseum.com/specimenfiles/view/1152" target="_blank" rel="noopener noreferrer">MorphoMuseuM · M3#1152</a> · <a href="https://morphomuseum.com/articles/view/195" target="_blank" rel="noopener noreferrer">Captier, Favier &amp; Lebrun (2023)</a> · Laboratoire d’Anatomie, Université de Montpellier</p>
        </details>
        <details data-sources="cerveau" hidden>
          <summary>Sources de l’IRM cérébrale</summary>
          <p>T1 MPRAGE 7 T à 0,75 mm, Lüsebrink et al. (2021), CC0. Segmentation et annotations reprises de l’Atlas Neuro, avec FreeSurfer 8.2, Destrieux et NextBrain. Les limites de certaines régions sont estimées par atlas.</p>
          <p><a href="https://openneuro.org/datasets/ds003563" target="_blank" rel="noopener noreferrer" dir="ltr" translate="no">OpenNeuro ds003563</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="license noopener noreferrer" dir="ltr" translate="no">CC0 1.0</a> · <a href="/credits#imagerie" target="_blank" rel="noopener noreferrer">Crédits et licences</a></p>
          <p>Faisceaux HCP1065 de Yeh (2022), recalés sur ce T1 par l’Atlas Neuro et redistribués sous <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
          <p>Territoires artériels : atlas de Johns Hopkins tiré de 1 298 infarctus, Liu C.-F., Faria A. V. et al., « Digital 3D Brain MRI Arterial Territories Atlas », <i>Scientific Data</i> 10 (2023), <a href="https://doi.org/10.1038/s41597-022-01923-0">doi:10.1038/s41597-022-01923-0</a>. Recalé sur ce T1 et limité à son parenchyme par Easy Anat, redistribué sous <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Carte moyenne : les limites varient d’une personne à l’autre. Fiches de symptômes rédigées par Easy Anat.</p>
          <p>Noyau sous-thalamique, pallidums interne et externe, aire tegmentale ventrale, noyau pédonculopontin, colliculus supérieur, raphé médian et commissure postérieure : atlas probabiliste MASSP 2.0 (AHEAD, Alkemade, Bazin et al., IRM 7 T), <a href="https://doi.org/10.21942/uva.27291579">UvA figshare</a>, sous <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Recalé sur ce T1 par Easy Anat.</p>
          <p>Angio TOF : TOF 3 T (0,47 × 0,47 × 0,7 mm) d’un témoin sain de la Lausanne TOF-MRA Aneurysm Cohort, Di Noto, Marie, Tourbier et al., <i>Neuroinformatics</i> (2022), <a href="https://doi.org/10.18112/openneuro.ds003949.v1.0.1">OpenNeuro ds003949</a>, CC0. Artères nommées par le modèle TopBrain 2025 de l’équipe UZH (TopBrain challenge, Yang, Shit, Menze et al., <a href="https://doi.org/10.5281/zenodo.21959166">Zenodo 21959166</a>, CC BY 4.0), branches distales prolongées par Easy Anat. Non relu par un neuroradiologue.</p>
        </details>
        <details data-sources="rachis" hidden>
          <summary>Sources de l’IRM du rachis</summary>
          <p>Rachis : IRM T2 3D à 1 mm d’un volontaire sain (sub-unfErssm012, de C1 au sacrum), jeu « whole-spine » de NeuroPoly et du CRMBM (Molinier, Bédard, Callot, Valošek, Cohen-Adad et al.), <a href="https://openneuro.org/datasets/ds005616">OpenNeuro ds005616</a>, CC0. Vertèbres, disques, moelle et LCS segmentés et corrigés à la main.</p>
          <p><a href="/credits#imagerie" target="_blank" rel="noopener noreferrer">Crédits et licences</a></p>
        </details>
        <details data-sources="normaux" hidden>
          <summary>Sources des examens normaux</summary>
          <p>IRM et arthroscanners de patients, anonymisés, sélectionnés et relus par un radiologue d’Easy Anat (collection RadioMSK). Examens normaux ou quasi normaux : une anomalie mineure, sans rapport avec l’anatomie étudiée, est signalée sous l’image quand elle existe. Non annotés.</p>
          <p><a href="/credits#imagerie" target="_blank" rel="noopener noreferrer">Crédits et licences</a></p>
        </details>
        <details data-sources="sequences" hidden>
          <summary>Sources des séquences</summary>
          <p>T1 et diffusion : AOMIC-PIOP1, sujet sain, IRM 3 T, <a href="https://doi.org/10.18112/openneuro.ds002785.v2.0.0">OpenNeuro ds002785</a>, CC0 ; image b1000 moyennée sur 32 directions par Easy Anat. T2 : MPI-Leipzig Mind-Brain-Body, sujet sain, IRM 3 T, <a href="https://openneuro.org/datasets/ds000221">OpenNeuro ds000221</a>, CC0.</p>
          <p><a href="/credits#imagerie" target="_blank" rel="noopener noreferrer">Crédits et licences</a></p>
          <p>T1 gadolinium : Vestibular-Schwannoma-SEG, Shapey J. et al., <i>Scientific Data</i> (2021), The Cancer Imaging Archive, sous <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, IRM 1,5 T ; petit schwannome vestibulaire gauche sur les coupes basses.</p>
          <p>FLAIR, ADC, SWI et TOF : IRM cérébrale 3 T normale, examen anonymisé. Visage effacé sur toutes les séquences, par le jeu d’origine ou par Easy Anat. Non annotées.</p>
        </details>
        <details data-sources="genou" hidden>
          <summary>Sources de l’IRM du genou</summary>
          <p>Genou gauche, IRM 7 T (T2 DESS 3D 0,25 mm isotrope, publié à 0,5 mm), examen anonymisé. Structures segmentées à la main par Easy Anat.</p>
          <p><a href="/credits#imagerie" target="_blank" rel="noopener noreferrer">Crédits et licences</a></p>
        </details>
        <details data-sources="vhf" hidden>
          <summary>Sources des coupes</summary>
          <p translate="no" dir="ltr">Visible Human Female. Courtesy of the U.S. National Library of Medicine.</p>
          <p>Ces adaptations peuvent différer des données les plus récentes ou les plus précises de la NLM. La NLM ne cautionne pas Easy Anat.</p>
          <p><a href="https://www.nlm.nih.gov/databases/download/terms_and_conditions.html" target="_blank" rel="noopener noreferrer">Conditions de la NLM</a> · <a href="/credits#imagerie" target="_blank" rel="noopener noreferrer">Crédits et licences</a></p>
          <p>Recadrage, retrait du fond et export web par Easy Anat. Certaines zones bleues sont visibles sur les photos d’origine. Le gel bleu utilisé pour la préparation peut modifier localement la couleur des coupes.</p>
          <p>Segmentations du membre inférieur droit, Andreassen et al. (Université de Denver, 2023), <a href="https://doi.org/10.56902/COB.vh.2022.0">jeu de données</a> sous <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Masques recalés et lissés pour l’atlas.</p>
          <p>Scanner et IRM superposables : scanner frais et IRM 1,5 T (1993) du même sujet, courtesy of the U.S. National Library of Medicine ; scanner aligné par l’Université de Denver. Recalage sur les photos par Easy Anat. Annotations du corps entier : segmentation automatique du scanner par TotalSegmentator, Wasserthal et al. (2023) (tâche « total » et sous-tâches ouvertes), et par CADS variante open, Xu et al. (2025), <a href="https://arxiv.org/abs/2507.22953">arXiv 2507.22953</a>, modèle sous <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> (cavités cardiaques, tronc pulmonaire, rectum, encéphale, tronc cérébral, globes oculaires, glandes salivaires). Os : BoneHub (<a href="https://doi.org/10.57967/hf/10464">Visible Human Full-Skeleton 3D Bone Models</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). Membres inférieurs : segmentations de l’Université de Denver citées ci-dessus, posées directement sur les photos. Non validée anatomiquement.</p>
        </details>
      </div>
    </section>

    <div class="explorer-outils">
      <button type="button" class="mini explorer-systemes" aria-expanded="false" aria-controls="calques">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5"/></svg>Systèmes
      </button>
      <button type="button" class="mini explorer-detail" data-detail aria-pressed="false" title="Afficher les segments pulmonaires et les segments du foie" hidden>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>Segments
      </button>
      <!-- barre_scene.js ajoute la loupe au menu des outils.
           « Signaler » ouvre la fenêtre de src/components/SignalementBouton.tsx (évènement easyanat:signaler). -->
      <!-- .outils-droite : le bouton « ? » du quiz de la scène (js/quiz_scene.js) s'y range, à gauche de la pastille -->
      <div class="outils-droite">
      <button type="button" class="outils-bascule" aria-label="Outils de la scène" aria-controls="outils-scene" aria-expanded="false">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <g><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/><path d="m19.5 19.5 2.5 2.5"/></g>
          <path d="M6 6l12 12M6 18 18 6"/>
        </svg>
      </button>
      <div class="outils-scene" id="outils-scene" role="toolbar" aria-label="Outils de la scène">
        <button type="button" class="outil-dissequer" aria-pressed="false" aria-label="Disséquer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(-45 12 12) translate(12 12)"><path d="M-12 -1.1h9v2.2h-9a1.1 1.1 0 0 1 0-2.2Z" fill="currentColor"/><path d="M-3 -1.1H12.8C11.2 3 6.6 5 1.6 3.8L-3 1.1"/></g></svg>
        </button>
        <button type="button" class="explorer-face" aria-label="Recentrer en vue de face">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
        <button type="button" class="outil-signaler" aria-expanded="false" aria-label="Signaler un bug ou une erreur">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h12l-2.5 4.5L17 13H5"/></svg>
        </button>
      </div>
      </div>
    </div>

    <!-- Dissection en cours : rappel du mode, compteur, annuler, tout remettre (js/accueil.js) -->
    <div id="dissection" class="dissection" role="status" hidden>
      <span class="ds-texte"><b>Dissection</b><span class="ds-aide">Touche une structure pour la retirer</span><span class="ds-compte" hidden>Retirées : <b class="ds-n">0</b></span></span>
      <button type="button" class="ds-annuler" aria-label="Remettre la dernière structure retirée" hidden>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg><span>Remettre</span>
      </button>
      <button type="button" class="ds-tout" hidden>Tout remettre</button>
      <button type="button" class="ds-fin" aria-label="Quitter la dissection">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    </div>

    <!-- Vue coupe de la scène affichée : plan en haut, curseur de niveau sur le bord droit (js/coupe_scene.js) -->
    <div id="panneau-coupe" class="coupe-ui" hidden>
      <div class="coupe-barre">
        <div class="coupe-seg" role="tablist" aria-label="Plan de coupe">
          <button data-plan="axial">Axial</button><button data-plan="coronal">Coronal</button><button data-plan="sagittal">Sagittal</button>
        </div>
      </div>
      <div class="coupe-rail" id="coupe-rail">
        <button class="coupe-pas" id="coupe-plus" aria-label="Avancer la coupe"><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></button>
        <span class="coupe-borne" id="coupe-borne-haut">Haut</span>
        <div class="coupe-piste" id="coupe-piste" role="slider" tabindex="0" aria-label="Niveau de coupe" aria-orientation="vertical">
          <div class="coupe-graduations"></div>
          <div class="coupe-rempli" id="coupe-rempli"></div>
          <div class="coupe-poignee" id="coupe-poignee"><span class="coupe-valeur" id="pc-niveau"></span></div>
        </div>
        <span class="coupe-borne" id="coupe-borne-bas">Bas</span>
        <button class="coupe-pas" id="coupe-moins" aria-label="Reculer la coupe"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button>
      </div>
      <div class="coupe-astuce" id="coupe-astuce"><kbd>clic</kbd> nommer une structure · <kbd>↑</kbd> <kbd>↓</kbd> avancer la coupe · <kbd>glisser</kbd> tourner</div>
    </div>

    <!-- Calques : préréglages + un interrupteur par système (construit par js/calques.js) -->
    <dialog id="cq-dialogue" aria-label="Rechercher une structure ou une scène"></dialog>
    <aside id="calques" class="calques"></aside>

    <aside id="fiche-sys" class="fiche fiche-sys" hidden>
      <button class="fermer" aria-label="Fermer">×</button>
      <div class="fiche-groupe fs-groupe"></div>
      <h2 class="fiche-titre fs-titre"></h2>
      <div class="fs-en gris"></div>
      <div class="fs-actions">
        <button class="mini fs-isoler">Isoler</button>
        <button class="mini fs-masquer">Masquer</button>
        <button class="mini fs-insertions" hidden>Insertions osseuses</button>
      </div>
      <p class="fs-legende-ins" hidden><span class="pt rouge"></span>Origine <span class="pt bleu"></span>Terminaison</p>
      <div class="fs-niv"></div>
      <p class="fiche-texte fs-indice"></p>
      <div class="fs-contenu"></div>
      <button class="bouton-or fs-quiz"></button>
    </aside>

    <aside id="fiche-os" class="fiche" hidden>
      <button class="fermer" aria-label="Fermer">×</button>
      <div class="fiche-groupe"></div>
      <h2 class="fiche-titre"></h2>
      <div class="fiche-actions"></div>
      <p class="fiche-texte"></p>
      <button class="bouton-or" id="fiche-irm" hidden>Ouvrir l'IRM du genou →</button>
      <button class="bouton-or secondaire" id="fiche-irm3d" hidden>Voir l'IRM segmentée en 3D</button>
      <button class="bouton-or secondaire" id="fiche-vhf" hidden>Voir le Visible Human (muscles réels)</button>
      <div class="fiche-reperes"></div>
    </aside>

    <aside id="panneau-irm3d" class="panneau-irm3d" hidden>
      <div class="pc-tete"><h3>IRM segmentée · genou droit</h3><button class="fermer" id="irm3d-fermer" aria-label="Fermer">×</button></div>
      <p class="gris pc-aide">Structures segmentées sur l'IRM (cas d'entraînement OAIZIB 407), placées sur le modèle par recalage des os.</p>
      <label class="irm3d-za"><input type="checkbox" id="irm3d-za" checked> Os du modèle en transparence</label>
      <ul id="irm3d-liste"></ul>
    </aside>
    <div id="survol" class="bulle" hidden></div>
    <div id="bandeau-pose" class="bandeau-pose" hidden>
      <div><b>Poser : <span class="bp-nom"></span></b><div class="bp-consigne gris"></div></div>
      <button class="mini bp-annuler">Annuler</button>
    </div>

    <div class="aide">
      <span><kbd>glisser</kbd> tourner</span>
      <span><kbd>molette</kbd> zoomer</span>
      <span><kbd>clic droit</kbd> déplacer</span>
      <button id="vue-face" class="mini">Vue de face</button>
      <button type="button" class="mini bouton-detail" data-detail aria-pressed="false" title="Afficher les segments pulmonaires et les segments du foie" hidden>Segments</button>
    </div>

    <!-- Mode Quiz « Tape-le » (construit par js/quiz.js) -->
    <div id="quiz" hidden></div>

    <div id="chargement" class="chargement"><div class="spin"></div><span>Chargement du squelette…</span></div>
    <div id="voile" class="voile"></div>
  </section>

  <!-- ======== Visionneuse IRM ======== -->
  <section id="irm" hidden>
    <header class="barre irm-barre">
      <button id="retour" class="lien">← Squelette</button>
      <div class="marque petit">Genou · <span class="gris">IRM 3T 3D DESS (cas d'entraînement OAIZIB 407)</span></div>
      <div class="plans" role="tablist">
        <button data-plan="sag" class="plan actif">Sagittal</button>
        <button data-plan="cor" class="plan">Coronal</button>
        <button data-plan="ax" class="plan">Axial</button>
      </div>
    </header>

    <aside class="liste">
      <div class="liste-tete">
        <h3>Structures</h3>
        <div class="reglages">
          <label><input type="checkbox" id="opt-remplir" checked> Remplissage</label>
          <label><input type="checkbox" id="opt-contour" checked> Contours</label>
          <label class="curseur">Opacité <input type="range" id="opt-opacite" min="0" max="100" value="35"></label>
        </div>
      </div>
      <div id="liste-structures"></div>
    </aside>

    <main class="vue">
      <canvas id="coupe"></canvas>
      <div id="survol-irm" class="bulle" hidden></div>
      <div class="vue-bas">
        <input type="range" id="curseur-coupe" min="0" max="100" value="50">
        <span id="num-coupe" class="gris"></span>
      </div>
      <div class="vue-aide gris"><kbd>molette</kbd> coupes · <kbd>⌘ / Ctrl + molette</kbd> zoom · <kbd>glisser</kbd> déplacer · <kbd>double-clic</kbd> recentrer</div>
      <div id="chargement-irm" class="chargement"><div class="spin"></div><span>Chargement de l'IRM…</span></div>
    </main>

    <aside id="fiche-structure" class="fiche fiche-irm" hidden>
      <button class="fermer" aria-label="Fermer">×</button>
      <div class="fiche-groupe"></div>
      <h2 class="fiche-titre"></h2>
      <div class="fiche-corps"></div>
    </aside>
  </section>
`,i=e(),a=async()=>{await t(()=>import(`./versions-public-43ozDtlI.js`).then(e=>e.n),__vite__mapDeps([0,1,2])),t(()=>import(`./onglet-compte-Bg5Ou4px.js`).then(e=>e.brancherOngletCompte()),__vite__mapDeps([3,4,1,2])),t(()=>import(`./progression-ChOI8F0e.js`).then(e=>e.demarrerSynchroProgression()),__vite__mapDeps([5,4,1,2])),t(()=>import(`./installation-SX-R27bZ.js`).then(e=>e.brancherInstallation()),__vite__mapDeps([6,4,1,2])),await t(()=>import(`./autre-CgimreH-.js`),__vite__mapDeps([7,4,1,2,8])),await t(()=>import(`./accueil-DhSt_Usc.js`),__vite__mapDeps([9,4,1,2,10,11,8,12,13,14,0,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37])),await t(()=>import(`./planches-DCulaz3z.js`),__vite__mapDeps([38,8,39,4,1,2,5])),await t(()=>import(`./planches_msk-DNZRRKo9.js`),__vite__mapDeps([40,8])),await t(()=>import(`./scanner-1EDnmQzT.js`),__vite__mapDeps([41,4,1,2,8,35,36,42,43,44,45,33,19,20,21,22,34,23,12,28,29,46,39,5,47,48,49])),t(()=>import(`./plein_ecran-C-7yUyMe.js`),__vite__mapDeps([50,44])),new URLSearchParams(location.search).has(`vitrine`)&&await t(()=>import(`./mouvements-Dkg7wZCm.js`),__vite__mapDeps([51,4,1,2,8,12,15,26,13,30,37,52])),await t(()=>import(`./quiz_scene-Nimph_R7.js`),__vite__mapDeps([53,8,12,1,13,15,21,22,25,39,4,2,5,47])),await t(()=>import(`./mobile-CEMNc6V0.js`),__vite__mapDeps([54,37]))},o=()=>(0,i.jsx)(n,{html:r,load:a});export{o as component};