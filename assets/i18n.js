'use strict';
// Presentation-only translation; data keys and model outputs stay unchanged.
const AM_FR = {
  "Each point is the percentage of speeches in the selected month or year with at least one segment scoring 0.65 or higher for the selected emotion. When a theme is selected, only speeches assigned to that theme are counted. Gaps mean missing or insufficient observations, not zero. Partial years use only the selected months.": "Chaque point représente la part des discours du mois ou de l’année sélectionnée dont au moins un segment atteint 0,65 pour l’émotion étudiée. Si un thème est choisi, seuls les discours affectés à ce thème sont comptés. Les interruptions indiquent des observations absentes ou insuffisantes, et non une fréquence nulle. Les années partielles ne comprennent que les mois sélectionnés.",
  "Each horizontal bar is the percentage of speeches with at least one segment scoring 0.65 or higher for that emotion, within the selected group and dates. Several emotions may be detected in one speech; the percentages need not sum to 100%. Missing bars are not zero.": "Chaque barre horizontale représente la part des discours dont au moins un segment atteint 0,65 pour cette émotion, dans le groupe et la période sélectionnés. Plusieurs émotions peuvent être détectées dans un discours : leur somme ne vaut pas nécessairement 100 %. Une barre absente ne signifie pas une fréquence nulle.",
  "Each axis is the percentage of speeches with at least one segment scoring 0.65 or higher for that emotion. Compare values on the same axis across groups, not polygon areas. Several emotions may be detected in one speech; missing values are not zero.": "Chaque axe représente la part des discours dont au moins un segment atteint 0,65 pour l’émotion correspondante. Comparez les valeurs sur un même axe entre groupes, et non les surfaces des polygones. Plusieurs émotions peuvent être détectées dans un discours ; les valeurs manquantes ne sont pas des zéros.",
  "Each vertical bar shows the share of speeches assigned to a theme in the selected group and dates. The dominant topic must reach 0.60, otherwise the speech is assigned Mix. Other is a native class. Hiding categories does not change the denominator, which includes all classified speeches. Missing values are not zero.": "Chaque barre verticale représente la part des discours affectés à un thème, dans le groupe et la période sélectionnés. Le thème dominant doit atteindre 0,60, sinon le discours est classé Mix. Autres est une classe native. Masquer ces catégories ne modifie pas le dénominateur, qui comprend tous les discours classés. Les valeurs manquantes ne sont pas des zéros.",
  "Each axis represents the share of speeches assigned to a theme. Other and Mix remain in the denominator even when hidden. Compare the same axis across groups, not polygon areas. Numbered axes refer to the theme key below the chart. Missing values are not zero.": "Chaque axe représente la part des discours affectés à un thème. Autres et Mix restent dans le dénominateur même lorsqu’ils sont masqués. Comparez un même axe entre groupes, et non les surfaces des polygones. Les axes numérotés renvoient à la légende sous le graphique. Les valeurs manquantes ne sont pas des zéros.",
  "Each cell shows the share of classified speeches assigned to the theme during the selected months of that year. Colours are relative to the maximum of each row: compare years within a theme, not colours across themes. Other and Mix remain in the denominator. A dash means insufficient observations.": "Chaque cellule représente la part des discours classés dans le thème pendant les mois sélectionnés de l’année. Les couleurs sont relatives au maximum de chaque ligne : comparez les années pour un même thème, et non les couleurs entre thèmes. Autres et Mix restent dans le dénominateur. Un tiret indique des observations insuffisantes.",

  "Choose a specific topic to display its individual share charts.": "Sélectionnez un thème précis pour afficher les graphiques de sa part dans les débats.",
  "Terracotta = higher frequency, blue = lower frequency. Values are percentage-point changes from before the event; dashes mean insufficient data. Click a value to follow that theme and emotion week by week.": "Terracotta = fréquence plus élevée, bleu = fréquence plus faible. Les valeurs sont des variations en points de pourcentage par rapport à la phase avant ; les tirets indiquent des données insuffisantes. Cliquez sur une valeur pour suivre ce thème et cette émotion semaine après semaine.",
  "Choose the group for the matrix. Each row uses its own theme. Both phases need sufficient observations; missing cells are not zero.": "Choisissez le groupe de la matrice. Chaque ligne porte sur son propre thème. Les deux phases doivent disposer de suffisamment d’observations ; les cellules manquantes ne sont pas des zéros.",

  "Displayed categories": "Catégories affichées",
  "Include Other": "Inclure Autres (Other)",
  "Include Mix": "Inclure Mix",
  "Hidden categories remain in the denominator.": "Les catégories masquées restent au dénominateur.",
  "Hidden categories remain in the reference.": "Les catégories masquées restent dans la référence.",
  "1. Choose the geographical scope": "1. Choisir le périmètre géographique",
  "2. Choose the analysis": "2. Choisir le type d’analyse",
  "Study one event": "Étudier un événement",
  "Before, after and weekly changes": "Avant, après et trajectoires hebdomadaires",
  "Compare events": "Comparer des événements",
  "Same phase and indicator across events": "Même phase et même indicateur entre événements",
  "Analysis type": "Type d’analyse",
  "3. Choose the analytical view": "3. Choisir la vue d’analyse",
  "4. Set the filters": "4. Définir les filtres",
  "3. Set the filters": "3. Définir les filtres",
  "Group for detailed analysis": "Groupe pour l’analyse détaillée",
  "Phase compared with before": "Phase comparée à l’avant",
  "Topic filter": "Filtre thématique",
  "Compare events using the same phase and selection. Missing values are not zero.": "Comparez les événements avec la même phase et la même sélection. Les valeurs manquantes ne sont pas des zéros.",
  "Choose the group for the matrix. Each row uses its own theme.": "Choisissez le groupe de la matrice. Chaque ligne porte sur son propre thème.",
  "The before phase is the reference. The topic filter applies where a single topic is studied.": "La phase avant est la référence. Le filtre thématique s’applique aux graphiques étudiant un thème particulier.",
  "Change from the before phase for the selected emotional signal and topic.": "Variation par rapport à la phase avant, pour le signal émotionnel et le thème sélectionnés.",

"Emotional explorer": "Explorateur émotionnel",
"Thematic explorer": "Explorateur thématique",
"Explore detection frequencies with independent filters for each chart.": "Explorez les fréquences de détection avec des filtres propres à chaque graphique.",
"Explore the distribution of assigned political themes.": "Explorez la répartition des thèmes politiques attribués.",
"Select countries and one or more emotions. Gaps indicate insufficient observations.": "Choisissez les pays et une ou plusieurs émotions. Les interruptions indiquent des observations insuffisantes.",
"Percentage of speeches with at least one segment reaching 0.65.": "Pourcentage de discours contenant au moins un segment atteignant 0,65.",
"Compare selected emotional signals. Several emotions may be detected in one speech.": "Comparez les signaux émotionnels sélectionnés. Plusieurs émotions peuvent être détectées dans un discours.",
"Select the themes and groups to display.": "Sélectionnez les thèmes et les groupes à afficher.",
"Select one country or all four combined. Colours are relative to the maximum of each theme over the selected years.": "Choisissez un pays ou les quatre pays réunis. Les couleurs sont relatives au maximum de chaque thème sur les années sélectionnées.",
"Emotional profile by topic": "Profil émotionnel par thème",
"Select one country or institution and one assigned topic.": "Choisissez un pays ou une institution et un thème attribué.",
"Time series, emotional comparisons and radar.": "Séries temporelles, comparaisons émotionnelles et radar.",
"Policy agenda, thematic radar and yearly topic matrix.": "Agenda thématique, radar et matrice annuelle des thèmes.",
"Follow changes around major political events.": "Suivez les évolutions autour des grands événements politiques.",
"Select all": "Tout sélectionner",
"Clear selection": "Tout désélectionner",
"Shared period": "Période commune",
"Full period": "Période complète",
"All countries combined": "Tous les pays réunis",
"One or two axes: markers only or a line; no filled polygon.": "Un ou deux axes : points ou ligne, sans polygone rempli.",
"Select at least one group, one dimension and a valid date range.": "Sélectionnez au moins un groupe, une dimension et des dates valides.",
"Topic shares (%)": "Parts thématiques (%)",
"Emotions": "Émotions",
"Themes": "Thèmes",
"Group level": "Niveau de comparaison",
"Dates": "Dates",
"Minimum 50 speeches per estimate.": "Minimum de 50 discours par estimation.",

  "Exports": "Exports",
  "Each card brings together the total corpus and the shared comparison period.": "Chaque carte réunit le corpus complet et la période commune.",
  "Choose your dates and groups once, then read four complementary views: time series, emotional profiles, policy agenda and topic profiles.": "Choisissez vos dates et vos groupes une seule fois, puis consultez quatre vues complémentaires : séries temporelles, profils émotionnels, agenda thématique et profils par thème.",
  "Compare frequencies and over-representation ratios by country or across all four countries.": "Comparez les fréquences et les ratios de surreprésentation par pays ou sur l’ensemble des quatre pays.",
  "Follow changes around major political events. This section will be refined further.": "Suivez les évolutions autour des grands événements politiques. Cette section sera encore affinée.",
  "Choose filters once, then scroll through four complementary analytical sections.": "Choisissez vos filtres une seule fois, puis parcourez quatre sections analytiques complémentaires.",
  "Follow emotions or topic shares through time.": "Suivez les émotions ou les parts thématiques dans le temps.",
  "Compare the eight emotional signals for the selected groups.": "Comparez les huit signaux émotionnels pour les groupes sélectionnés.",
  "Read the policy agenda and the yearly topic matrix.": "Lisez l’agenda thématique et la matrice annuelle des thèmes.",
  "Inspect each topic and its emotional profile.": "Examinez chaque thème et son profil émotionnel.",
  "Full corpus": "Corpus complet",
  "Aggregated data": "Données agrégées",
  "Comparison charts display all eligible groups. The focus group applies to the topic-shift chart and the topic × emotion change matrix.": "Les graphiques comparatifs affichent les groupes admissibles. Le groupe étudié s’applique au graphique des changements thématiques et à la matrice des écarts thèmes × émotions.",
  "The focus group was changed to an eligible group.": "Le groupe étudié a été remplacé par un groupe admissible.",
  "France — combined corpus": "France — corpus regroupé",
  "Topics & emotions": "Thèmes et émotions",
  "Compare all countries — shared period": "Comparer tous les pays — période commune",
  "National scores are weighted by speech count.": "Les scores nationaux sont pondérés par le nombre de discours.",
  "Explore parliamentary discourse": "Explorer les discours parlementaires",
  "Compare political topics and emotional signals in parliamentary speeches from four countries.": "Comparez les thèmes politiques et les signaux émotionnels des discours parlementaires de quatre pays.",
  "THE CORPUS": "LE CORPUS",
  "Four countries, five institutions": "Quatre pays, cinq institutions",
  "Speech counts across the full historical corpus, not total parliamentary activity.": "Nombre de discours dans le corpus historique complet, et non activité parlementaire totale.",
  "Time coverage": "Couverture temporelle",
  "Bars mark observed months; gaps indicate months with no dated speeches. The shaded band marks the shared comparison period.": "Les bandes indiquent les mois observés ; les interruptions correspondent aux mois sans discours daté. La zone ombrée indique la période commune de comparaison.",
  "Eight emotional signals": "Huit signaux émotionnels",
  "Independent model scores from 0 to 1, not measured feelings.": "Scores indépendants du modèle de 0 à 1, et non émotions ressenties mesurées.",
  "22 policy classes": "22 classes thématiques",
  "21 named themes and Other; Mix is an abstention label, not a native class.": "21 thèmes nommés et la classe Autres ; Mix est une catégorie d’abstention, pas une classe native.",
  "What each section offers": "À quoi sert chaque section ?",
  "Countries & institutions": "Pays et institutions",
  "Discover national profiles and compare countries on the shared period.": "Découvrez les profils nationaux et comparez les pays sur la période commune.",
  "Data explorer": "Explorateur",
  "Set your own dates, groups, topics and emotions to analyse trends and profiles.": "Choisissez vos dates, groupes, thèmes et émotions pour analyser tendances et profils.",
  "Compare mean scores, relative signals and statistical correlations.": "Comparez scores moyens, signaux relatifs et corrélations statistiques.",
  "Political events": "Événements politiques",
  "Explore international events or focus on French political events.": "Explorez les événements internationaux ou ceux propres à la France.",
  "Methodology": "Méthodologie",
  "Understand the models, calculations, coverage and limitations.": "Comprenez les modèles, calculs, couverture et limites.",
  "Explore this country": "Explorer ce pays",
  "Dates and selected groups apply across the explorer. Topic and emotion define the time series; the agenda compares all topics. Resolution applies to time series only. Topic shares include Other and Mix in the denominator.": "Les dates et groupes sélectionnés s’appliquent à l’explorateur. Le thème et l’émotion définissent les séries temporelles ; l’agenda compare tous les thèmes. La résolution concerne les séries temporelles. Les parts incluent Autres et Mix au dénominateur.",
  "THEMATIC AND EMOTIONAL ASSOCIATIONS": "RELATIONS THÉMATIQUES ET ÉMOTIONNELLES",
  "Three complementary ways to study the links between political themes and emotional signals.": "Trois façons complémentaires d’étudier les liens entre thèmes politiques et signaux émotionnels.",
  "Country": "Pays",
  "COMPARISON PERIOD": "PÉRIODE DE COMPARAISON",
  "Comparison period": "Période de comparaison",
  "Each row uses its own theme.": "Chaque ligne porte sur son propre thème.",
  "Fixed period for all three views; independent of explorer filters.": "Période fixe pour les trois vues, indépendante des filtres de l’explorateur.",
  "Mean scores": "Scores moyens",
  "Correlations": "Corrélations",
  "Relative signal": "Surreprésentation",
  "Mean emotional score by topic": "Score émotionnel moyen par thème",
  "Mean model score (0–1) within each hard-assigned theme. For all countries, national means receive equal weight. Colours compare values within each emotion.": "Score moyen du modèle (0–1) parmi les discours affectés au thème (hard). Pour tous les pays, les moyennes nationales ont le même poids. Les couleurs se comparent au sein de chaque émotion.",
  "0 → column maximum": "0 → maximum de la colonne",
  "How to interpret this table": "Comment interpréter ce tableau ?",
  "A score of 0.0848 is a model mean, not a prevalence, correlation or p-value. Click a cell to explore the corresponding hard-assigned topic.": "Un score de 0,0848 est une moyenne du modèle, pas une prévalence, une corrélation ni une p-value. Cliquez sur une cellule pour explorer le thème affecté en hard.",
  "Pearson correlation: topic × emotion": "Corrélation de Pearson : thème × émotion",
  "Pearson r between the continuous topic score (soft) and emotion score of individual speeches. Global pools all speeches; it is not an equal-country mean. Mix has no continuous score.": "Coefficient r de Pearson entre le score thématique continu (soft) et le score émotionnel de chaque discours. Global regroupe tous les discours ; ce n’est pas une moyenne à poids égal des pays. Mix n’a pas de score continu.",
  "−1 negative · 0 no linear association · +1 positive": "−1 négatif · 0 absence d’association linéaire · +1 positif",
  "A positive value means higher topic scores tend to accompany higher emotion scores; a negative value means the reverse. Near zero means little linear association. No causality or significance is implied. The colour scale is symmetric and adapted to the largest absolute coefficient in this table.": "Une valeur positive indique que les scores thématiques élevés tendent à accompagner des scores émotionnels élevés ; une valeur négative indique l’inverse. Près de zéro : peu d’association linéaire. Ni causalité ni significativité ne sont démontrées. L’échelle de couleurs est symétrique et adaptée au plus grand coefficient absolu de ce tableau.",
  "Relative emotional signal by topic": "Surreprésentation émotionnelle par thème",
  "Ratio of the mean score within the hard-assigned theme to the mean score of the same emotion across all speeches in the same country and period. For all countries, divide the two equal-country means.": "Rapport entre le score moyen du thème (hard) et le score moyen de la même émotion sur tous les discours du même pays et de la même période. Pour tous les pays, rapport des deux moyennes à poids égal.",
  "0.5 = half · 1 = reference · 2 = double": "0,5 = moitié · 1 = référence · 2 = double",
  "A ratio of 1.5 means a mean model score 50% higher than the reference, not 50% more emotional speeches. Ratios are omitted when coverage is insufficient or the reference is below 0.000001. Colours are symmetric on a log2 scale, capped at half and double.": "Un rapport de 1,5 signifie un score moyen du modèle supérieur de 50 % à la référence, et non 50 % de discours émotionnels en plus. Les rapports sont omis si la couverture est insuffisante ou si la référence est inférieure à 0,000001. Les couleurs sont symétriques en log2, saturées à la moitié et au double.",
  "Event scope": "Périmètre des événements",
  "International events": "Événements internationaux",
  "France": "France",
  "Elections & timeline": "Élections et chronologie",
  "Compare international crises": "Comparer les crises internationales",
  "Compare the financial crisis and Brexit using the selected phase, topic and emotion.": "Comparez la crise financière et le Brexit selon la phase, le thème et l’émotion sélectionnés.",
  "Select a French event or compare elections of the same family.": "Sélectionnez un événement français ou comparez les élections d’une même famille.",
  "French elections & timeline": "Élections et chronologie françaises",
  "Colours are relative to the maximum of each theme over the selected years. Values are percentages of all classified speeches, including Other and Mix. The group is independent of the comparison groups.": "Les couleurs sont relatives au maximum de chaque thème sur les années sélectionnées : comparez les couleurs horizontalement, pas entre thèmes. Les valeurs sont des pourcentages de tous les discours classés, y compris Autres et Mix. Le groupe est indépendant des groupes de comparaison.",
  "Topic–emotion relationships": "Relations entre thèmes et émotions",
  "Mean scores and relative signals use hard topic assignment. Pearson coefficients come from the historical analysis of individual continuous scores on the shared period. They are associations, not causal effects. All three views use the same date range but different weighting and estimands.": "Les scores moyens et les signaux relatifs utilisent l’affectation thématique hard. Les coefficients de Pearson proviennent de l’analyse historique des scores individuels continus sur la période commune. Ce sont des associations, pas des effets causaux. Les trois vues utilisent la même période mais des pondérations et des quantités statistiques différentes.",
  "Speeches": "Discours",
  "All four countries": "Les quatre pays",
  "International comparison across the four countries. National French events are in the France tab.": "Comparaison internationale entre les quatre pays. Les événements nationaux français sont dans l’onglet France.",
  "French events use the two chambers where available; international events show the combined French corpus.": "Les événements français utilisent les deux chambres lorsque disponibles ; les événements internationaux présentent le corpus français regroupé.",
  "Eligible phase": "Phase admissible",
  "Insufficient phase coverage": "Couverture insuffisante pour la phase",
  "Eligible baseline": "Référence admissible",
  "Insufficient baseline coverage": "Couverture insuffisante pour la référence",
  "Coverage of the selected phase": "Couverture de la phase sélectionnée",
  "No eligible observations in this phase and topic.": "Aucune observation admissible pour cette phase et ce thème.",
  "An available phase was selected automatically when changing event.": "Une phase disponible a été sélectionnée automatiquement lors du changement d’événement.",
  "Try another phase or select all topics. An empty chart is not a zero score.": "Essayez une autre phase ou sélectionnez tous les thèmes. Un graphique vide ne signifie pas un score nul."
,

  "Skip to content": "Aller au contenu",
  "PARLIAMENTARY DISCOURSE OBSERVATORY": "OBSERVATOIRE DES DISCOURS PARLEMENTAIRES",
  "INDEPENDENT RESEARCH": "RECHERCHE INDÉPENDANTE",
  "Share view": "Partager la vue",
  "Hide navigation": "Masquer le menu",
  "Show navigation": "Afficher le menu",
  "Menu": "Menu",
  "Switch language": "Changer de langue",
  "Platform navigation": "Navigation principale",
  "Analytical views": "Vues analytiques",
  "WORKSPACE": "ESPACE DE TRAVAIL",
  "Home": "Accueil",
  "Countries & institutions": "Pays et institutions",
  "Data explorer": "Explorateur",
  "Political events": "Événements politiques",
  "Methodology": "Méthodologie",
  "Presentation mode": "Mode présentation",
  "Share current view": "Partager la vue actuelle",
  "Loading data…": "Chargement des données…",
  "INDEPENDENT PARLIAMENTARY OBSERVATORY": "OBSERVATOIRE PARLEMENTAIRE INDÉPENDANT",
  "Parliamentary discourse, in data.": "Les discours parlementaires en données.",
  "Explore political topics and emotional signals in parliamentary speeches across countries and time.": "Explorez les thèmes politiques et les signaux émotionnels des discours parlementaires, entre pays et au fil du temps.",
  "Start exploring": "Commencer l’exploration",
  "Understand the indicators": "Comprendre les indicateurs",
  "EXPLORE BY QUESTION": "EXPLORER PAR QUESTION",
  "Choose a question to explore": "Par où commencer ?",
  "Compare national profiles on the shared observation period.": "Comparez les profils nationaux sur la période d’observation commune.",
  "Open explorer →": "Ouvrir l’espace →",
  "Select groups, dates, topics and emotions in one analytical workspace.": "Sélectionnez les groupes, dates, thèmes et émotions dans un même espace d’analyse.",
  "Compare phases and trajectories around political events.": "Comparez les phases et trajectoires autour des événements politiques.",
  "Reference overview — shared period": "Vue de référence — période commune",
  
  "Emotional fingerprint": "Profil émotionnel",
  "Compare the eight emotional signals across countries over the shared observation period.": "Comparez les huit signaux émotionnels entre pays sur la période commune.",
  "Policy agenda fingerprint": "Profil thématique",
  "Compare the distribution of policy domains over the same period.": "Comparez la répartition des thèmes politiques sur la même période.",
  "Topics and emotions at a glance": "Thèmes et émotions en un regard",
  "Hard topic assignment. Mean of eligible national scores with equal country weights; all countries must meet the minimum count. Dash = insufficient coverage.": "Affectation thématique forte. Moyenne des scores nationaux à poids égal ; tous les pays doivent atteindre l’effectif minimal. Tiret = couverture insuffisante.",
  "COUNTRY PROFILES": "PROFILS NATIONAUX",
  "Compare national profiles on the shared observation period, then refine your selection in the data explorer.": "Comparez les profils nationaux sur la période commune, puis affinez votre sélection dans l’explorateur.",
  "COUNTRY PROFILE": "PROFIL NATIONAL",
  "Country": "Pays",
  "Policy agenda": "Agenda thématique",
  "Emotional signals through time": "Évolution des signaux émotionnels",
  "Emotion": "Émotion",
  "Compare with other countries": "Comparer avec d’autres pays",
  "Explore political events →": "Explorer les événements politiques →",
  "CUSTOM ANALYSIS": "ANALYSE PERSONNALISÉE",
  "Set the filters once, then switch between complementary analytical views.": "Définissez vos filtres une seule fois, puis naviguez entre les vues analytiques complémentaires.",
  "Export selection CSV": "Exporter la sélection (CSV)",
  "Comparison level": "Niveau de comparaison",
  "Countries": "Pays",
  "Institutions": "Institutions",
  "From": "Du",
  "To": "Au",
  "Policy topic": "Thème politique",
  "Emotional signal": "Signal émotionnel",
  "Time resolution": "Résolution temporelle",
  "Yearly": "Annuelle",
  "Monthly": "Mensuelle",
  "Compare": "Comparer",
  "Reset filters": "Réinitialiser les filtres",
  "Build a two-group comparison": "Construire une comparaison à deux groupes",
  "Reference group": "Groupe de référence",
  "Comparison group": "Groupe comparé",
  "Compare groups": "Comparer les groupes",
  "Uses the same dates, topic, emotion and time resolution as the explorer above.": "Utilise les mêmes dates, thème, émotion et résolution que les filtres principaux.",
  "What do the filters affect?": "Quels éléments les filtres modifient-ils ?",
  "Dates and selected groups apply across the explorer. The topic and emotion filters define the time series; the agenda and matrices compare all topics. The topic profiles gallery uses the selected groups and dates. Resolution applies to the time series only. Topic shares include Other and Mix in the denominator.": "Les dates et groupes sélectionnés s’appliquent à l’explorateur. Les filtres de thème et d’émotion déterminent la série temporelle ; l’agenda et les matrices comparent tous les thèmes. La galerie utilise les groupes et dates sélectionnés. La résolution ne s’applique qu’à la série temporelle. Les parts thématiques incluent Other et Mix au dénominateur.",
  "Time series": "Séries temporelles",
  "Emotional profiles": "Profils émotionnels",
  "Topic × emotion": "Thèmes × émotions",
  "Topic profiles": "Profils par thème",
  "TIME SERIES": "SÉRIES TEMPORELLES",
  "Emotional signals over time": "Évolution des signaux émotionnels",
  "Mean model score, weighted by speech count. Gaps indicate insufficient observations.": "Score moyen du modèle pondéré par le nombre de discours. Les interruptions indiquent des observations insuffisantes.",
  "Measure": "Mesure",
  "Emotion score": "Score émotionnel",
  "Topic share": "Part thématique",
  "EMOTIONAL PROFILE": "PROFIL ÉMOTIONNEL",
  "Compare emotional signals": "Comparer les signaux émotionnels",
  "Eight dimensions, not mutually exclusive.": "Huit dimensions non mutuellement exclusives.",
  "POLICY AGENDA": "AGENDA THÉMATIQUE",
  "Most discussed topics": "Thèmes les plus représentés",
  "Share of all classified speeches, including uncertain labels in the denominator.": "Part de tous les discours classés, catégories incertaines incluses au dénominateur.",
  "Emotional radar": "Radar émotionnel",
  "Compare the eight emotional dimensions for your selection.": "Comparez les huit dimensions émotionnelles de votre sélection.",
  "Policy agenda radar": "Radar thématique",
  "All policy domains, or the eight most discussed.": "Tous les thèmes politiques ou les huit les plus représentés.",
  "Axes": "Axes",
  "All domains": "Tous les thèmes",
  "Top eight": "Huit principaux",
  "AGENDA THROUGH TIME": "AGENDA AU FIL DU TEMPS",
  "Policy themes by year": "Thèmes politiques par année",
  "Choose a group to see its agenda across calendar years. Select a cell to filter the explorer.": "Choisissez un groupe pour suivre son agenda par année. Sélectionnez une cellule pour filtrer l’explorateur.",
  "Group": "Groupe",
  "TOPIC ATLAS": "MATRICE THÉMATIQUE",
  "Policy themes × emotional signals": "Thèmes politiques × signaux émotionnels",
  "Equal weight per selected group. Select a cell to explore its theme and emotion.": "Poids égal pour chaque groupe sélectionné. Sélectionnez une cellule pour explorer son thème et son émotion.",
  "Hard topic assignment. Equal weight per selected group; every group must meet the minimum count. Select a cell to open its time series.": "Affectation thématique forte. Poids égal par groupe sélectionné ; chaque groupe doit atteindre l’effectif minimal. Sélectionnez une cellule pour ouvrir sa série temporelle.",
  "TOPIC PROFILES": "PROFILS PAR THÈME",
  "Compare emotional profiles by topic using the filters above. The selected topic filter does not restrict this gallery.": "Comparez les profils émotionnels par thème avec les filtres ci-dessus. Le filtre thématique ne restreint pas cette galerie.",
  "Find a topic": "Rechercher un thème",
  "Health, climate, labor…": "Santé, environnement, travail…",
  "EVENT ANALYSIS": "ANALYSE ÉVÉNEMENTIELLE",
  "Compare emotional profiles and political agendas before and after events, then follow the weekly trajectories. Associations do not establish causation.": "Comparez les profils émotionnels et les agendas avant et après les événements, puis suivez les trajectoires hebdomadaires. Les associations ne démontrent pas de causalité.",
  "Event": "Événement",
  "Phase": "Phase",
  "Focus group": "Groupe étudié",
  "Trajectory measure": "Mesure des trajectoires",
  "Change from baseline": "Écart à la référence",
  "Absolute score": "Score absolu",
  "Agenda radar axes": "Axes du radar thématique",
  "Event selection drives the first three views. Crisis and election comparisons use the selected phase, topic and emotion, independently of the selected event.": "L’événement sélectionné détermine les trois premières vues. Les comparaisons de crises et d’élections utilisent la phase, le thème et l’émotion choisis, indépendamment de l’événement sélectionné.",
  "Coverage and denominators": "Couverture et dénominateurs",
  "Overview": "Vue d’ensemble",
  "Before / after": "Avant / après",
  "Weekly trends": "Trajectoires hebdomadaires",
  "Compare crises": "Comparer les crises",
  "France & elections": "France et élections",
  "Event overview": "Vue d’ensemble de l’événement",
  "Which topics were discussed in the selected phase?": "Quels thèmes sont représentés pendant la phase sélectionnée ?",
  "Compare emotional signals in the selected phase.": "Comparez les signaux émotionnels pendant la phase sélectionnée.",
  "Emotional change from baseline": "Évolution émotionnelle par rapport à la référence",
  "All eight emotional signals, compared with the pre-event period.": "Les huit signaux émotionnels comparés à la période précédant l’événement.",
  "Compare phases": "Comparer les phases",
  "Agenda shifts — connected dot chart": "Évolution de l’agenda — points reliés",
  "Each line connects the before and after topic shares in the focus group.": "Chaque ligne relie les parts thématiques avant et après dans le groupe étudié.",
  "Emotional change within each topic": "Évolution émotionnelle par thème",
  "Change in mean score for the same policy domain. Select a cell to explore that topic and emotion.": "Variation du score moyen pour un même thème. Sélectionnez une cellule pour explorer le thème et l’émotion.",
  "Before / after emotional portraits": "Profils émotionnels avant / après",
  "Separate radars for each group. Both phases must have enough observations for the selected topic.": "Radars distincts pour chaque groupe. Les deux phases doivent disposer d’un effectif suffisant pour le thème sélectionné.",
  "Topic share before and after": "Part thématique avant et après",
  "Percentage of speeches assigned to the selected theme.": "Pourcentage de discours attribués au thème sélectionné.",
  "Activity by phase": "Activité par phase",
  "Observed speech counts in each period, not adjusted for phase length.": "Effectifs observés par période, sans correction de la durée des phases.",
  "Topic share across phases": "Part thématique par phase",
  "Emotional signal across phases": "Signal émotionnel par phase",
  "Weekly emotional trajectory": "Trajectoire émotionnelle hebdomadaire",
  "Weeks with fewer than 20 speeches are omitted. Boundary weeks may be partial. Week zero contains the event date.": "Les semaines de moins de 20 discours sont exclues. Les semaines aux bornes peuvent être incomplètes. La semaine zéro contient la date de l’événement.",
  "Weekly topic trajectory": "Trajectoire thématique hebdomadaire",
  "Topic share among all speeches in each eligible week.": "Part thématique parmi tous les discours de chaque semaine admissible.",
  "Weekly parliamentary activity": "Activité parlementaire hebdomadaire",
  "Observed speech counts; missing weeks are not treated as zero.": "Effectifs observés ; les semaines manquantes ne sont pas assimilées à zéro.",
  "International crises": "Crises internationales",
  "Same selected phase, topic and emotional signal; compare fingerprints and trajectories across all three crises.": "Comparez les profils et trajectoires des trois crises pour les mêmes phase, thème et signal émotionnel.",
  "NATIONAL FOCUS": "FOCUS NATIONAL",
  "Explore the National Assembly and Senate around elections and national turning points. Election comparisons use the phase, topic and emotion selected above.": "Explorez l’Assemblée nationale et le Sénat autour des élections et événements nationaux. Les comparaisons électorales utilisent la phase, le thème et l’émotion sélectionnés ci-dessus.",
  "Official election archives ↗": "Archives électorales officielles ↗",
  "Interactive political timeline": "Chronologie politique interactive",
  "Choose an available event to open its complete set of portraits, agenda changes and trajectories above.": "Choisissez un événement pour ouvrir ses profils, évolutions thématiques et trajectoires.",
  "Compare elections of the same family": "Comparer les élections d’un même type",
  "Change from the pre-election baseline for the selected emotional signal and policy topic.": "Écart par rapport à la période préélectorale pour le signal émotionnel et le thème sélectionnés.",
  "Election family": "Type d’élection",
  "Presidential": "Présidentielle",
  "Legislative": "Législative",
  "SCIENTIFIC TRANSPARENCY": "TRANSPARENCE SCIENTIFIQUE",
  "From speech to indicators": "Des discours aux indicateurs",
  "pol_emo_mDeBERTa2 estimates independent scores for eight emotions; the mean score is a token-weighted average across segments, not a measured emotional state or prevalence. ParlaCAP assigns one of 22 native classes, using the dominant score. If the maximum is below 0.60, Mix is assigned (abstention); Other is a native class.": "pol_emo_mDeBERTa2 estime huit scores émotionnels indépendants ; le score moyen est une moyenne des segments pondérée par les tokens, et non un état émotionnel ou une prévalence mesurés. ParlaCAP attribue une des 22 classes natives selon le score dominant. Si le maximum est inférieur à 0,60, Mix est attribué (abstention) ; Other est une classe native.",
  "Comparability & coverage": "Comparabilité et couverture",
  "Mean scores are weighted by speech count within each group. France combines its two chambers by speech count. At least 50 speeches are required for period estimates; event phases also require full date support and at least five observed days. Missing observations are not zero.": "Les moyennes sont pondérées par le nombre de discours dans chaque groupe. Les deux chambres françaises sont combinées selon leurs effectifs. Les estimations par période exigent au moins 50 discours ; les phases événementielles exigent également une couverture temporelle complète et au moins cinq jours observés. Les observations absentes ne valent pas zéro.",
  "Interpretation & ethics": "Interprétation et éthique",
  "Language, sampling, translation, institution and model differences may affect comparisons. Event dates are descriptive reference points. Neither temporal changes nor statistical associations establish causation. The corpus is not a measure of public opinion or individual politicians.": "Les différences de langue, d’échantillonnage, de traduction, d’institution et de modèle peuvent affecter les comparaisons. Les dates d’événements sont des repères descriptifs. Les évolutions temporelles et associations statistiques n’établissent pas de causalité. Le corpus ne mesure ni l’opinion publique ni les personnes politiques.",
  "Provenance & limitations": "Provenance et limites",
  
  "Reading the scores": "Lire les scores",
  "Emotion scores range from 0 to 1 and do not sum to one. Topic shares are percentages of all classified speeches (including Other and Mix). This site uses hard topic assignment only. Scores are not calibrated probabilities of actual emotions. Equal-country or equal-group means differ from speech-weighted means.": "Les scores émotionnels vont de 0 à 1 et leur somme n’est pas nécessairement égale à 1. Les parts thématiques sont des pourcentages de tous les discours classés (Other et Mix inclus). Le site utilise uniquement l’affectation thématique forte. Les scores ne sont pas des probabilités calibrées d’émotions réelles. Les moyennes à poids égal par pays ou groupe diffèrent des moyennes pondérées par discours.",
  "Event comparisons": "Comparaisons événementielles",
  "Baseline: days −90 to −1; initial: 0 to 30; intermediate: 31 to 90; late: 91 to 180. Changes are differences in model scores or percentage points, not causal effects. Weekly estimates require at least 20 speeches.": "Référence : jours −90 à −1 ; phase initiale : 0 à 30 ; intermédiaire : 31 à 90 ; tardive : 91 à 180. Les variations sont des différences de scores ou de points de pourcentage, pas des effets causaux. Les estimations hebdomadaires exigent au moins 20 discours.",
  "Observed institutional date ranges": "Bornes temporelles observées par institution",
  "Illustration — interpreting trajectories": "Illustration — interpréter les trajectoires",
  "Understanding emotional resilience": "Comprendre les trajectoires émotionnelles",
  "Illustrative curves only: a short-lived shift, persistent change and gradual recovery are possible patterns, not measured findings.": "Courbes uniquement illustratives : variation transitoire, changement durable et retour progressif sont des profils possibles, et non des résultats mesurés.",
  "Independent parliamentary discourse observatory": "Observatoire indépendant des discours parlementaires",
  "Home ↑": "Accueil ↑",
  "This observatory needs JavaScript to render its interactive charts.": "Cet observatoire requiert JavaScript pour afficher ses graphiques interactifs.",
  "Chart": "Graphique",
  "Close ×": "Fermer ×",
  "Exit presentation ×": "Quitter la présentation ×",
  "The data could not be loaded.": "Impossible de charger les données.",
  "Research data · Real model outputs · Exploratory, non-causal analysis": "Données de recherche · Scores de modèles · Analyses exploratoires, non causales",
  "DEMONSTRATION ONLY — synthetic examples for interface demonstration. Views may use different simulated samples. Not research findings.": "DÉMONSTRATION UNIQUEMENT — exemples synthétiques. Les vues peuvent utiliser des échantillons simulés différents. Aucun résultat de recherche.",
  "Aligned valid speeches": "Discours avec scores valides",
  "Synthetic speeches": "Discours synthétiques",
  "Emotional signals": "Signaux émotionnels",
  "Policy domains": "Classes thématiques",
  "All topics": "Tous les thèmes",
  "Mix (uncertain)": "Mix (abstention)",
  "No eligible observations for this selection.": "Aucune observation admissible pour cette sélection.",
  "Select at least one group and a valid date range.": "Sélectionnez au moins un groupe et une période valide.",
  "Topic share over time": "Évolution de la part thématique",
  "Share (%)": "Part (%)",
  "Mean model score": "Score moyen du modèle",
  "Mean score": "Score moyen",
  "Policy theme": "Thème politique",
  "Institution": "Institution",
  "First observed date": "Première date observée",
  "Last observed date": "Dernière date observée",
  "Scale": "Échelle",
  "Adaptive": "Adaptative",
  "Fixed (0–100%)": "Fixe (0–100 %)",
  "Fixed (0–1)": "Fixe (0–1)",
  "Categories": "Catégories",
  "Policy themes only": "Thèmes nommés uniquement",
  "Include Other / Mix": "Inclure Other / Mix",
  "Explore this topic": "Explorer ce thème",
  "No matching policy domains.": "Aucun thème correspondant.",
  "Before": "Avant",
  "Initial": "Initiale",
  "Intermediate": "Intermédiaire",
  "Late": "Tardive",
  "Week relative to event": "Semaine relative à l’événement",
  "Speeches": "Discours",
  "Difference from baseline": "Écart à la référence",
  "Score difference": "Différence de score",
  "Blue = lower score · Terracotta = higher score · Dash = insufficient observations.": "Bleu = score inférieur · Terre cuite = score supérieur · Tiret = observations insuffisantes.",
  "Share of speeches (%)": "Part des discours (%)",
  "Emotional change": "Variation émotionnelle",
  "Emotional trajectory": "Trajectoire émotionnelle",
  "Topic trajectory": "Trajectoire thématique",
  "French chambers": "Chambres françaises",
  "International comparison": "Comparaison internationale",
  "Topic speeches": "Discours du thème",
  "All speeches": "Tous les discours",
  "Observed days": "Jours observés",
  "Coverage": "Couverture",
  "Eligible": "Admissible",
  "Unavailable / insufficient": "Indisponible / insuffisant",
  "Explore event →": "Explorer l’événement →",
  "Only events with an available analytical data release are listed. Custom dates require daily speech aggregates.": "Seuls les événements disposant de données analytiques sont listés. Les dates personnalisées nécessitent des agrégats quotidiens.",
  
  "Short-lived shift": "Variation transitoire",
  "Persistent shift": "Changement durable",
  "Gradual recovery": "Retour progressif",
  "Illustrative time": "Temps illustratif",
  "Illustrative change": "Variation illustrative",
  "Local preview link copied. Publish the site to share publicly.": "Lien local copié. Il ne fonctionne que sur une installation disposant du site.",
  "Shareable link copied.": "Lien de la vue copié.",
  "Copy this view link:": "Copiez le lien de cette vue :",
  "Speeches in shared period": "Discours sur la période commune",
  "Research data": "Données de recherche",
  "Synthetic demonstration": "Démonstration synthétique",
  "Choose two different groups.": "Choisissez deux groupes différents.",
  "Comparison updated across the explorer.": "Comparaison mise à jour dans l’explorateur.",
  "Image export failed for this chart. Try CSV.": "L’export de l’image a échoué. Essayez le CSV.",
  "Data": "Données",
  "Expand": "Agrandir",
  "Share": "Partager",
  "No eligible observations in this view.": "Aucune observation admissible dans cette vue.",
  "Illustrative concept": "Concept illustratif",
  "Research aggregates": "Agrégats de recherche",
  "Demo data": "Données de démonstration",
  "How to read this chart": "Comment lire ce graphique ?",
  "Each spoke is one dimension. Distance from the centre represents its value; compare the same spoke across groups, not the polygon area.": "Chaque axe représente une dimension. La distance au centre indique sa valeur ; comparez le même axe entre groupes, pas la surface du polygone.",
  "Each line connects the before and after shares for the same topic. Longer lines indicate larger differences.": "Chaque ligne relie les parts avant et après d’un même thème. Les lignes plus longues indiquent des écarts plus importants.",
  "Follow the points over time or phases. Gaps indicate missing or ineligible observations. The event reference line marks week zero where applicable.": "Suivez les points dans le temps ou selon les phases. Les interruptions indiquent des observations absentes ou non admissibles. La ligne de référence marque la semaine zéro le cas échéant.",
  "Compare values across groups or categories. Use the Data view for exact plotted values.": "Comparez les valeurs entre groupes ou catégories. La vue Données fournit les valeurs exactes affichées.",
  "data_status": "statut des données",
  "series": "série",
  "category_or_time": "catégorie ou date",
  "value": "valeur",
  "Series": "Série",
  "Italy": "Italie",
  "United Kingdom": "Royaume-Uni",
  "United States": "États-Unis",
  "National Assembly": "Assemblée nationale",
  "Senate": "Sénat",
  "Italy · Parliament": "Italie · Parlement",
  "US Congress": "Congrès américain",
  "House of Commons": "Chambre des communes",
  "Anger": "Colère",
  "Fear": "Peur",
  "Disgust": "Dégoût",
  "Sadness": "Tristesse",
  "Joy": "Joie",
  "Enthusiasm": "Enthousiasme",
  "Pride": "Fierté",
  "Hope": "Espoir",
  "Education": "Éducation",
  "Technology": "Technologie",
  "Health": "Santé",
  "Environment": "Environnement",
  "Housing": "Logement",
  "Labor": "Travail",
  "Defense": "Défense",
  "Government Operations": "Fonctionnement de l’État",
  "Social Welfare": "Protection sociale",
  "Other": "Other (autres)",
  "Macroeconomics": "Macroéconomie",
  "Domestic Commerce": "Commerce intérieur",
  "Civil Rights": "Droits civiques",
  "International Affairs": "Affaires internationales",
  "Transportation": "Transports",
  "Immigration": "Immigration",
  "Law and Crime": "Justice et criminalité",
  "Agriculture": "Agriculture",
  "Foreign Trade": "Commerce extérieur",
  "Culture": "Culture",
  "Public Lands": "Territoires publics",
  "Energy": "Énergie",
  "Mix": "Mix",
  "Government": "État",
  "International": "International",
  "Domestic trade": "Commerce intérieur",
  "Welfare": "Protection sociale",
  "Economy": "Économie",
  "Foreign trade": "Commerce extérieur",
  "Law & crime": "Justice",
  "Civil rights": "Droits civiques",
  "Public lands": "Territoires publics",
  "Transport": "Transports",
  "Global financial crisis": "Crise financière mondiale",
  "Brexit referendum": "Référendum sur le Brexit",
  "Yellow Vests movement": "Mouvement des Gilets jaunes",
  "First COVID-19 lockdown": "Premier confinement lié à la COVID-19",
  "Pension reform – Article 49.3": "Réforme des retraites – article 49.3",
  "Dissolution of the National Assembly": "Dissolution de l’Assemblée nationale",
  "2007 presidential election – runoff": "Présidentielle 2007 – second tour",
  "2012 presidential election – runoff": "Présidentielle 2012 – second tour",
  "2017 presidential election – runoff": "Présidentielle 2017 – second tour",
  "2022 presidential election – runoff": "Présidentielle 2022 – second tour",
  "2024 legislative election – runoff": "Législatives 2024 – second tour"
};
Object.assign(AM_FR, {
  'Fixed reference: countries weighted equally in the matrix; national scores weighted by speech count.':'Référence fixe : pays à poids égal dans la matrice ; scores nationaux pondérés par les effectifs de discours.',
  'Four decimals; colour scale 0–1. Dash = insufficient coverage.':'Quatre décimales ; échelle de couleur de 0 à 1. Tiret = couverture insuffisante.',
  'Shared observation period':'Période d’observation commune',
  'Reference overview':'Vue de référence',
  'Colour scale':'Échelle de couleurs',
  'Adaptive (visible matrix)':'Adaptative (matrice visible)',
  'Definitions and interpretation →':'Définitions et interprétation →',
  'Colour scale: 0–30%; higher shares use the strongest colour. The chosen group is independent of the selected comparison groups.':'Échelle de couleurs : 0–30 % ; les parts supérieures utilisent la couleur la plus intense. Le groupe choisi est indépendant des groupes de comparaison sélectionnés.',
  'Share of all classified speeches in each period, including Other and Mix.':'Part de tous les discours classés dans chaque période, Other et Mix inclus.',
  'Exports & share':'Exports et partage'
});
Object.assign(AM_FR, {
  "Colour intensity is relative to the maximum observed within each emotion column. Compare colours vertically, not between emotions.": "L’intensité de la couleur est relative au maximum observé dans chaque colonne émotionnelle. Comparez les couleurs verticalement, pas entre émotions.",
  "Max": "Max.",
  "Each value is the percentage of speeches assigned to that theme (hard assignment), out of all classified speeches.": "Chaque valeur est la part des discours affectés à ce thème (affectation forte), parmi tous les discours classés.",
  "A score near 0 indicates a weak model signal; near 1 indicates a strong model signal, not a validated probability or felt intensity.": "Un score proche de 0 indique un faible signal selon le modèle ; proche de 1, un signal élevé, et non une probabilité validée ni une intensité ressentie.",
  "Each bar is the selected phase mean minus the pre-event mean for the same group, topic and emotion. Positive = higher score, negative = lower score; zero = no difference. For example, +0.01 means a difference of 0.01 score units (not 1% more angry speeches). Missing bars indicate insufficient coverage, not zero. These differences are descriptive, not causal.": "Chaque barre représente le score moyen de la phase sélectionnée moins celui de la période précédant l’événement, pour le même groupe, thème et émotion. Positif = score en hausse ; négatif = score en baisse ; zéro = pas de différence. Par exemple, +0,01 signifie un écart de 0,01 unité de score (et non 1 % de discours colériques en plus). Une barre absente peut signaler une couverture insuffisante. Ces différences sont descriptives, pas causales.",
  "Week zero contains the event date. In baseline-change mode, zero is the mean score before the event; positive or negative points indicate higher or lower weekly scores. In absolute mode, points are weekly mean scores. Gaps indicate insufficient observations. A trajectory is not proof of an event effect.": "La semaine zéro contient la date de l’événement. En mode écart à la référence, zéro correspond à la moyenne avant l’événement ; les valeurs positives ou négatives indiquent un score hebdomadaire supérieur ou inférieur. En mode absolu, les points sont les scores moyens hebdomadaires. Les interruptions indiquent une couverture insuffisante. Une trajectoire ne prouve pas un effet de l’événement.",
  "The value is the share of classified speeches assigned to the selected topic, out of all classified speeches in the same group and period. Compare percentages; a change from 5% to 7% is +2 percentage points. Gaps indicate insufficient coverage.": "La valeur est la part des discours classés dans le thème sélectionné, parmi tous les discours classés du même groupe et de la même période. Un passage de 5 % à 7 % représente +2 points de pourcentage. Les interruptions indiquent une couverture insuffisante.",
  "Bars or points count observed speeches, not real parliamentary activity. Phases have different durations; raw counts are not comparable as daily rates. Missing weeks are not zero.": "Les barres ou points comptent les discours observés dans le corpus, pas l’activité parlementaire réelle. Les phases ont des durées différentes : les effectifs bruts ne sont pas des taux journaliers. Une semaine manquante n’est pas un zéro.",
  "Each point is the mean emotion score for the corresponding phase. Scores near 0 indicate a weak model signal, near 1 a strong model signal. Missing points indicate insufficient coverage; changes are descriptive.": "Chaque point est le score émotionnel moyen de la phase correspondante. Un score proche de 0 indique un signal faible ; proche de 1, un signal élevé selon le modèle. Les points manquants indiquent une couverture insuffisante ; les variations sont descriptives.",
  "Each spoke is one dimension. Distance from the centre represents its value; compare the same spoke across groups, not the polygon area.": "Chaque axe est une dimension. La distance au centre représente sa valeur ; comparez le même axe entre groupes, pas l’aire du polygone.",
  "Each line connects the before and after shares for the same topic. Longer lines indicate larger differences. Read the direction using the before/after legend; differences are descriptive.": "Chaque ligne relie les parts avant et après pour le même thème. Une ligne plus longue indique un écart plus grand. Utilisez la légende avant/après pour lire le sens de variation ; les écarts sont descriptifs.",
  "How to interpret event analyses": "Comment interpréter les analyses événementielles ?",
  "Before is days −90 to −1; initial is days 0 to 30; intermediate is days 31 to 90; late is days 91 to 180. All changes are compared with the before period, not the preceding phase. Select the same group, topic and emotion for a meaningful comparison. A change from 0.050 to 0.060 is +0.010 score units (not a change in the proportion of speeches). Missing values indicate insufficient observations; temporal associations do not demonstrate causality.": "Avant : jours −90 à −1 ; phase initiale : jours 0 à 30 ; intermédiaire : jours 31 à 90 ; tardive : jours 91 à 180. Les écarts sont calculés par rapport à la période avant, et non à la phase précédente. Comparez le même groupe, thème et émotion. Un passage de 0,050 à 0,060 représente +0,010 unité de score (pas une variation de la proportion de discours). Les valeurs manquantes indiquent des observations insuffisantes ; une association temporelle ne démontre pas une causalité.",
  "Each cell is a mean emotion score (0–1) for speeches assigned to its theme, averaged equally across all selected groups (each must meet the minimum count). It is not a correlation, chi-square statistic or p-value. A dash means at least one selected group has insufficient observations.": "Chaque cellule est un score émotionnel moyen (0–1) pour les discours affectés au thème, moyenné à poids égal entre les groupes sélectionnés. Ce n’est ni une corrélation, ni une statistique du khi-deux, ni une p-value. Un tiret signifie qu’au moins un groupe sélectionné présente un effectif insuffisant.",
  "Each cell is a mean emotion score (0–1) for speeches assigned to its theme, averaged equally across the four countries in the shared period. It is not a correlation, chi-square statistic or p-value. A dash means at least one country has insufficient observations.": "Chaque cellule est un score émotionnel moyen (0–1) pour les discours affectés au thème, moyenné à poids égal entre les quatre pays sur la période commune. Ce n’est ni une corrélation, ni une statistique du khi-deux, ni une p-value. Un tiret signifie qu’au moins un pays présente un effectif insuffisant.",
  "Click a cell to explore its time series. Hover for group counts.": "Cliquez sur une cellule pour explorer sa série temporelle. Survolez-la pour les effectifs par groupe.",
  "How to read this matrix": "Comment lire cette matrice ?",
  "Terracotta means a positive difference from the pre-event score; blue means a negative difference. Values are differences in mean model scores, not correlation coefficients or percentages. Blank or dashed cells indicate insufficient coverage. Compare the same theme and emotion.": "La couleur terre cuite indique un écart positif par rapport au score avant l’événement ; le bleu indique un écart négatif. Les valeurs sont des différences de scores moyens, pas des corrélations ni des pourcentages. Les cellules manquantes indiquent une couverture insuffisante. Comparez le même thème et la même émotion.",
  "Chart rendering failed. Reload the page or check the browser console.": "Le graphique n’a pas pu être affiché. Actualisez la page ou consultez la console du navigateur."
});
Object.assign(AM_FR, {
  "PARLIAMENTARY DISCOURSE OBSERVATORY": "OBSERVATOIRE DES DISCOURS PARLEMENTAIRES",
  "Parliamentary discourse observatory": "Observatoire des discours parlementaires",
  "Eight independent emotional signals; detection does not measure feelings.": "Huit signaux émotionnels indépendants ; la détection ne mesure pas les sentiments ressentis.",
  "Compare detection frequencies and their ratios to the reference.": "Comparer les fréquences de détection et leurs rapports à la référence.",
  "Each country uses its own speech counts.": "Chaque pays utilise ses propres effectifs de discours.",
  "Two complementary ways to study the links between political themes and emotional signals.": "Deux lectures complémentaires des liens entre thèmes politiques et signaux émotionnels.",
  "Fixed shared period; independent of explorer filters.": "Période commune fixe, indépendante des filtres de l’explorateur.",
  "Frequencies (%)": "Fréquences (%)",
  "Overrepresentation (×)": "Surreprésentation (×)",
  "Emotional detection frequency by topic": "Fréquence de détection émotionnelle par thème",
  "Percentage of speeches with at least one segment reaching 0.65, within each assigned topic. For all countries, national frequencies receive equal weight.": "Part des discours dont au moins un segment atteint 0,65, pour chaque thème attribué. Pour tous les pays, les fréquences nationales ont le même poids.",
  "0 → 100% (common scale)": "0 → 100 % (échelle commune)",
  "A frequency of 15% means 15 out of 100 speeches reach the detection criterion (or the equal-country average in the global view).": "Une fréquence de 15 % signifie que 15 discours sur 100 atteignent le critère de détection (ou la moyenne des pays à poids égal dans la vue globale).",
  "Emotional overrepresentation by topic": "Surreprésentation émotionnelle par thème",
  "Ratio of the detection frequency within a topic to the frequency across all speeches of the same country and period. Global: ratio of two equal-country averages.": "Rapport entre la fréquence de détection dans le thème et la fréquence de tous les discours du même pays et de la même période. Global : rapport de deux moyennes nationales à poids égal.",
  "A ratio of 1.5 means the detection frequency is 50% higher than the reference. Ratios are omitted for zero references or fewer than 10 reference detections per country. Colours use a log2 scale capped at half and double.": "Un rapport de 1,5 signifie une fréquence de détection supérieure de 50 % à la référence. Les rapports sont masqués si la référence est nulle ou comporte moins de 10 détections par pays. Les couleurs utilisent une échelle log2 bornée à la moitié et au double.",
  "Absolute frequency (%)": "Fréquence absolue (%)",
  "Detection frequency (%)": "Fréquence de détection (%)",
  "Change (percentage points)": "Variation (points de pourcentage)",
  "Change from baseline (percentage points)": "Écart à la référence (points de pourcentage)",
  "Before: days −90 to −1; initial: 0 to 30; intermediate: 31 to 90; late: 91 to 180. Changes are relative to the before phase, in percentage points (18% to 27% = +9 points). Missing values are not zero. Temporal associations do not establish causality.": "Avant : jours −90 à −1 ; initiale : 0 à 30 ; intermédiaire : 31 à 90 ; tardive : 91 à 180. Les écarts se calculent par rapport à la phase avant, en points de pourcentage (18 % à 27 % = +9 points). Les valeurs absentes ne sont pas des zéros. Les associations temporelles ne démontrent pas de causalité.",
  "Change in detection frequency, in percentage points, within the same policy domain.": "Variation de fréquence de détection, en points de pourcentage, au sein du même thème.",
  "Terracotta = higher frequency, blue = lower frequency. Values are percentage-point changes from before the event; dashes mean insufficient data.": "Terre cuite : fréquence en hausse ; bleu : fréquence en baisse. Écarts en points de pourcentage par rapport à avant ; tirets : données insuffisantes.",
  "Emotional detection across phases": "Détection émotionnelle par phase",
  "Changes in detection frequencies, in percentage points, compared with the pre-event period.": "Écarts des fréquences de détection, en points de pourcentage, par rapport à avant l’événement.",
  
  
  "Frequencies are detection counts divided by valid dated speeches within each group. France combines its two chambers by speech count. At least 50 speeches are required for period estimates; event phases require full date support and five observed days. Missing observations are not zero.": "Les fréquences divisent les détections par les discours datés valides du groupe. La France agrège ses deux chambres selon leurs effectifs. Il faut au moins 50 discours par estimation ; les phases événementielles exigent une couverture calendaire complète et cinq jours observés. Les observations absentes ne sont pas des zéros.",
  "Several emotions may be detected in one speech, so emotion frequencies need not sum to 100%. No detection does not mean neutral. Topic shares use all classified speeches, including Other and Mix. The maximum may favour long speeches and amplify false positives; language and model biases remain. Historical continuous scores are preserved.": "Plusieurs émotions peuvent être détectées dans un discours : les fréquences ne totalisent pas forcément 100 %. Aucune détection ne signifie pas neutralité. Les parts thématiques utilisent tous les discours classés, y compris Autres et Mix. Le maximum peut favoriser les discours longs et amplifier les faux positifs ; les biais linguistiques et du modèle subsistent. Les scores continus historiques sont conservés.",
  "Baseline: days −90 to −1; initial: 0 to 30; intermediate: 31 to 90; late: 91 to 180. Changes are in percentage points, not causal effects. Weekly estimates require at least 20 speeches.": "Référence : jours −90 à −1 ; initiale : 0 à 30 ; intermédiaire : 31 à 90 ; tardive : 91 à 180. Les variations sont en points de pourcentage, non des effets causaux. Minimum hebdomadaire : 20 discours.",
  "Frequencies and ratios use hard topic assignment and the same shared period. Global results average national frequencies equally; the denominator for each country includes Other and Mix. Ratios divide these two averages. Historical continuous-score analyses, including Pearson, remain separate.": "Fréquences et ratios utilisent l’affectation thématique forte et la même période commune. Global : moyenne des fréquences nationales à poids égal ; la référence de chaque pays inclut Autres et Mix. Les ratios divisent les deux moyennes. Les analyses historiques sur scores continus, dont Pearson, restent séparées.",
  "Percentage of speeches with at least one segment reaching 0.65. Gaps indicate insufficient observations.": "Part des discours dont au moins un segment atteint 0,65. Les interruptions indiquent des observations insuffisantes.",
  "Each value is the percentage of speeches with at least one segment reaching 0.65 for that emotion. Several emotions may be detected in one speech.": "Chaque valeur est la part des discours dont au moins un segment atteint 0,65 pour cette émotion. Plusieurs émotions peuvent être détectées dans un discours.",
  "French perimeter": "Périmètre français",
  "Compare both chambers": "Comparer les deux chambres",
  "France combined": "France entière",
  "National events: choose the same institution or comparison for every event.": "Événements nationaux : choisissez le même périmètre institutionnel pour chaque événement.",
  "National events: the selected institutional scope is shared by the compared events.": "Événements nationaux : le périmètre institutionnel sélectionné est commun aux événements comparés.",
  "International comparison across the four countries. France combines both chambers.": "Comparaison internationale entre les quatre pays. La France regroupe ses deux chambres.",
  "Event catalogue": "Catalogue des événements",
  "Election": "Élection",
  "Institutional event": "Événement institutionnel",
  "Crisis or political event": "Crise ou événement politique",
  "Topic–emotion changes": "Relations thèmes–émotions",
  "Topic changes": "Évolutions thématiques",
  "Emotional changes": "Évolutions émotionnelles",
  "Compare international events": "Comparer les événements internationaux",
  "Compare French elections": "Comparer les élections françaises",
  "Compare French presidential elections": "Comparer les présidentielles françaises",
  "Compare events of the same family with the selected phase, topic, emotion and institutional perimeter.": "Comparer les événements de la même famille avec la phase, le thème, l’émotion et le périmètre institutionnel sélectionnés.",
  "Before · −90 to −1": "Avant · −90 à −1",
  "Initial · 0 to 30": "Initiale · 0 à 30",
  "Intermediate · 31 to 90": "Intermédiaire · 31 à 90",
  "Late · 91 to 180": "Tardive · 91 à 180",
  "No emotion reaches the threshold": "Aucune émotion n’atteint le seuil",
  "Emotion frequency data are unavailable.": "Les données de fréquences émotionnelles sont indisponibles.",
  "Descriptive, non-causal analysis": "Analyse descriptive, non causale",
  "Each bar is the selected phase detection frequency minus the pre-event frequency, in percentage points. Missing bars are not zero. Descriptive, not causal.": "Chaque barre indique l’écart de fréquence entre la phase sélectionnée et avant, en points de pourcentage. Les barres absentes ne sont pas des zéros. Analyse descriptive, non causale.",
  "Week zero contains the event date. Absolute values are detection frequencies (%); changes from baseline are percentage points. Gaps indicate insufficient observations. Descriptive, not causal.": "La semaine zéro contient la date de l’événement. Les valeurs absolues sont des fréquences (%) ; les écarts sont en points de pourcentage. Les interruptions indiquent des observations insuffisantes. Analyse descriptive, non causale.",
  "Each point is the percentage of speeches reaching the detection threshold for the selected emotion. Missing points are not zero.": "Chaque point indique la part des discours atteignant le seuil pour cette émotion. Les points absents ne sont pas des zéros.",
  "Blue = lower frequency · Terracotta = higher frequency · Dash = insufficient observations.": "Bleu : fréquence inférieure · Terre cuite : fréquence supérieure · Tiret : observations insuffisantes.",
  "Emotional signal across phases": "Détection émotionnelle par phase",
  "Exports & share": "Exports et partage",
  "International crises": "Événements internationaux",
  "Compare international crises": "Comparer les événements internationaux",
  "Elections & timeline": "Élections et chronologie",
  "Emotions": "Émotions",
  "Topics": "Thèmes"
});
Object.assign(AM_FR, {"Compare French events":"Comparer les événements français","Compare events of the same family":"Comparer les événements de la même famille","Event family":"Famille d’événements","Crises and social movements":"Crises et mouvements sociaux","Emotional change across events":"Évolution émotionnelle selon l’événement","Topic share change across events":"Évolution de la part thématique selon l’événement","Summary of changes":"Synthèse des variations","Largest absolute changes from the baseline; the topic filter applies to emotions, while the agenda includes all themes.":"Variations absolues les plus importantes par rapport à avant ; le filtre de thème s’applique aux émotions, tandis que l’agenda inclut tous les thèmes.","Selected phase":"Phase sélectionnée","Largest emotional change":"Plus forte variation émotionnelle","Largest topic share change":"Plus forte variation thématique"});
Object.assign(AM_FR, {"Scope": "Périmètre", "Analysis": "Analyse", "View": "Vue", "Filters": "Filtres", "Before the event": "Avant l’événement", "30 days": "30 jours", "60 days": "60 jours", "90 days": "90 jours", "180 days": "180 jours", "365 days": "365 jours", "Each after phase uses the same selected baseline. Phase durations differ.": "Chaque phase après l’événement est comparée à la même référence. Les durées des phases diffèrent.", "How are changes calculated?": "Comment les variations sont-elles calculées ?", "The baseline includes days J−N to J−1, where N is the selected duration. Each after phase is compared separately to this baseline. Example: 18% before and 27% after = +9 percentage points. Ninety days is a convention, not a validated optimum. Anticipation, seasonality and speech composition may affect the comparison. Missing data are not zero; changes are not causal effects.": "La référence couvre les jours J−N à J−1, N étant la durée choisie. Chaque phase après l’événement est comparée séparément à cette référence. Exemple : 18 % avant et 27 % après = +9 points de pourcentage. Les 90 jours sont une convention, pas un optimum validé. L’anticipation, la saisonnalité et la composition des discours peuvent influencer la comparaison. Les données manquantes ne sont pas des zéros ; les variations ne sont pas des effets causaux.", "Weeks with fewer than 20 speeches are omitted. The displayed trajectory remains fixed at J−90 to J+180; its baseline can use a longer or shorter period. Week zero contains the event date.": "Les semaines de moins de 20 discours sont exclues. La trajectoire affichée reste fixée de J−90 à J+180 ; sa référence peut couvrir une durée plus longue ou plus courte. La semaine zéro contient la date de l’événement.", "Choose 30, 60, 90, 180 or 365 calendar days before J0 (90 by default). After phases are J0–J+30, J+31–J+90 and J+91–J+180. Each uses the same selected baseline. Minimum: 50 speeches and five observed days per group with full date support; weekly estimates require 20 speeches.": "Choisissez 30, 60, 90, 180 ou 365 jours calendaires avant J0 (90 par défaut). Les phases après sont J0–J+30, J+31–J+90 et J+91–J+180. Toutes utilisent la même référence sélectionnée. Minimum : 50 discours et cinq jours observés par groupe, avec couverture des bornes temporelles ; minimum hebdomadaire : 20 discours.", "Example: 18% before and 27% after means +9 percentage points, not +9%. A longer baseline can stabilise counts but can mix political contexts; a shorter one can be noisy or already reflect anticipation. No causal inference.": "Exemple : 18 % avant et 27 % après correspondent à +9 points de pourcentage, et non +9 %. Une référence longue peut stabiliser les effectifs mais mélanger des contextes politiques ; une référence courte peut être instable ou déjà refléter l’anticipation. Aucune inférence causale.", "Example: 20% within a theme versus 5% overall gives 4×. The ratio is omitted when reference detections are insufficient. Hiding Other or Mix does not change denominators.": "Exemple : 20 % dans un thème contre 5 % globalement donne 4×. Le ratio est masqué lorsque les détections de référence sont insuffisantes. Masquer Autres ou Mix ne modifie pas les dénominateurs.", "Example: 30 out of 100 speeches reach 0.65 in at least one segment for anger: 30%. This is a model detection frequency, not a human-validated prevalence.": "Exemple : 30 discours sur 100 atteignent 0,65 dans au moins un segment pour la colère : 30 %. Il s’agit d’une fréquence de détection du modèle, non d’une prévalence validée humainement.", "How to read the indicators, compare groups and understand the limits.": "Comprendre les indicateurs, comparer les groupes et connaître les limites.",  "Compare events using the same baseline duration and after phase.": "Comparez les événements avec la même durée de référence et la même phase après.", "Choose a group; each row uses its own theme.": "Choisissez un groupe ; chaque ligne porte sur son propre thème.", "Choose a topic only to focus the relevant charts.": "Choisissez un thème uniquement pour cibler les graphiques concernés.", "Coverage of selected windows": "Couverture des fenêtres sélectionnées", "No comparable group for this selection.": "Aucun groupe comparable pour cette sélection.", "Observed counts, not daily activity rates.": "Effectifs observés, et non taux d’activité journaliers.", "Before / after windows": "Fenêtres avant / après", "Not comparable": "Non comparable", "Comparable": "Comparable", "Reference days": "Jours de référence", "Observed days": "Jours observés"});
Object.assign(AM_FR,{"Observed days before":"Jours observés avant","Observed days after":"Jours observés après"});
Object.assign(AM_FR, {"Indicators and models": "Indicateurs et modèles", "Periods and comparability": "Périodes et comparabilité", "Limits and provenance": "Limites et provenance"});
Object.assign(AM_FR, {"Political event analysis": "Analyse d’événements politiques", "Political event comparison": "Comparaison d’événements politiques", "Compare changes across events using the same time windows.": "Comparez les variations entre événements avec les mêmes fenêtres temporelles.", "Explore emotional and thematic changes before and after a selected event.": "Explorez les variations émotionnelles et thématiques avant et après un événement.", "Compare events using the same reference duration, phase and indicator.": "Comparez les événements avec la même durée de référence, la même phase et le même indicateur.", "Definitions and interpretation": "Définitions et interprétation", "Details": "Détails", "Shares retain the original all-speech denominator.": "Les parts conservent le dénominateur de tous les discours.", "Emotion frequency data are missing or incompatible.": "Les données de fréquences émotionnelles sont absentes ou incompatibles.", "Only the original 90-day reference is installed.": "Seule la référence initiale de 90 jours est installée.", "The additional reference windows failed consistency checks.": "Les fenêtres supplémentaires n’ont pas passé les contrôles de concordance.", "Install the verified event-window aggregate file to enable 30, 60, 180 and 365 days. See the installation guide.": "Installez le fichier d’agrégats événementiels vérifié pour activer 30, 60, 180 et 365 jours. Voir le guide d’installation.", "Each bar is the selected phase detection frequency minus the pre-event frequency, in percentage points. Missing bars are not zero.": "Chaque barre indique l’écart de fréquence entre la phase sélectionnée et avant, en points de pourcentage. Les barres absentes ne sont pas des zéros.", "Week zero contains the event date. Absolute values are detection frequencies (%); changes from baseline are percentage points. Gaps indicate insufficient observations.": "La semaine zéro contient la date de l’événement. Les valeurs absolues sont des fréquences (%) ; les écarts sont en points de pourcentage. Les interruptions indiquent des observations insuffisantes.", "Each line connects the before and after shares for the same topic. Longer lines indicate larger differences. Read the direction using the before/after legend.": "Chaque ligne relie les parts avant et après pour le même thème. Une ligne plus longue indique un écart plus important. Lisez le sens à l’aide de la légende.", "Example: 18% before and 27% after means +9 percentage points, not +9%. A longer baseline can stabilise counts but can mix political contexts; a shorter one can be noisy or already reflect anticipation.": "Exemple : 18 % avant et 27 % après correspondent à +9 points de pourcentage, et non +9 %. Une référence longue peut stabiliser les effectifs mais mélanger des contextes politiques ; une référence courte peut être instable ou déjà refléter l’anticipation.", "Descriptive, non-causal analysis. Language, sampling, translation, institution and model differences may affect comparisons. Event dates are descriptive reference points. Neither temporal changes nor statistical associations establish causation. The corpus is not a measure of public opinion or individual politicians.": "Analyse descriptive, non causale. Les différences de langue, d’échantillonnage, de traduction, d’institution et de modèle peuvent affecter les comparaisons. Les dates d’événements servent de repères. Ni les variations temporelles ni les associations statistiques ne démontrent une causalité. Le corpus ne mesure ni l’opinion publique ni les personnes politiques.", "The baseline includes days J−N to J−1, where N is the selected duration. Each after phase is compared separately to this baseline. Example: 18% before and 27% after = +9 percentage points. Ninety days is a convention, not a validated optimum. Anticipation, seasonality and speech composition may affect the comparison. Missing data are not zero.": "La référence couvre les jours J−N à J−1, N étant la durée choisie. Chaque phase après l’événement est comparée séparément à cette référence. Exemple : 18 % avant et 27 % après = +9 points de pourcentage. Les 90 jours sont une convention, pas un optimum validé. L’anticipation, la saisonnalité et la composition des discours peuvent influencer la comparaison. Les données manquantes ne sont pas des zéros."});
Object.assign(AM_FR, {"The website uses July 2007 to December 2019 inclusive for its shared comparison period. July 2007 is the first full calendar month within the date ranges of both French chambers. December 2019 includes the last British observations (17 December); other countries include the entire month. The interval does not guarantee observations in every country or institution every month. Historical research results retain their original period.": "Le site utilise la période commune de juillet 2007 à décembre 2019 inclus. Juillet 2007 est le premier mois calendaire entier compris dans les bornes de couverture des deux chambres françaises. Décembre 2019 inclut les dernières observations britanniques (17 décembre) ; les autres pays incluent le mois entier. Cette période ne garantit pas des observations dans chaque pays ou institution chaque mois. Les résultats scientifiques historiques conservent leur période d’origine."});
Object.assign(AM_FR, {
  'Selection and methodology':'Sélection et méthodologie',
  'Understand the models, thresholds, coverage rules and interpretation limits.':'Comprendre les modèles, les seuils, les règles de couverture et les limites d’interprétation.',
  'Comparison settings':'Paramètres de comparaison',
  'Coverage details':'Détail des effectifs',
  'How to read this chart':'Comment lire ce graphique ?',
  'How to read this table':'Comment lire ce tableau ?',
  'Select a topic to compare its share.':'Sélectionnez un thème pour comparer sa part.',
  'Each axis represents the share of speeches assigned to a theme. Other and Mix remain in the denominator even when hidden. Compare the same axis across groups, not polygon areas. Labels are connected to the outer circle; scroll horizontally on narrow screens. Missing values are not zero.':'Chaque axe représente la part des discours affectés à un thème. Other et Mix restent dans le dénominateur même lorsqu’ils sont masqués. Comparez un même axe entre groupes, et non les surfaces des polygones. Les libellés sont reliés au cercle extérieur ; sur petit écran, faites défiler horizontalement. Les valeurs manquantes ne sont pas des zéros.',
  'No eligible observations for this selection.':'Aucune observation admissible pour cette sélection.',
  'Compare the same axis across phases; both phases must meet the coverage criteria.':'Comparez un même axe entre phases ; les deux phases doivent satisfaire aux critères de couverture.',
  'Weeks with fewer than 20 speeches are omitted. The displayed trajectory remains fixed at J−90 to J+180; its baseline can use a longer or shorter period. Week zero contains the event date.':'Les semaines de moins de 20 discours sont omises. La trajectoire reste limitée à J−90 jusqu’à J+180 ; sa référence peut être plus longue ou plus courte. La semaine zéro contient la date de l’événement.',
  'Topic shares include all classified speeches in the denominator, even when Other and Mix are hidden.':'Les parts thématiques incluent tous les discours classés au dénominateur, même lorsque Other et Mix sont masqués.',
  'Topic shares (%)':'Parts thématiques (%)',
  'Detection frequency (%)':'Fréquence de détection (%)',
  'data_status':'Statut des données','run':'Référence des données','series':'Série','category_or_time':'Catégorie ou période','value':'Valeur','unit':'Unité','baseline_days':'Durée de référence (jours)','after_phase':'Phase après',
});
Object.assign(AM_FR,{"Reference period": "Période de référence", "Phase compared with reference": "Phase comparée à la référence", "Reference": "Référence", "Event 1": "Événement 1", "Event 2": "Événement 2", "Reference period speeches": "Discours de référence", "Selected phase speeches": "Discours de la phase sélectionnée", "Largest topic change": "Plus forte variation thématique", "Reference period · −90 to −1": "Période de référence · −90 à −1", "Initial phase · 0 to 30": "Phase initiale · 0 à 30", "Intermediate phase · 31 to 90": "Phase intermédiaire · 31 à 90", "Late phase · 91 to 180": "Phase tardive · 91 à 180", "Observed days in reference": "Jours observés en référence", "Observed days in selected phase": "Jours observés dans la phase sélectionnée", "Reference and selected phase — emotional profiles": "Profils émotionnels : référence et phase sélectionnée", "Topic share in reference and selected phase": "Part du thème : référence et phase sélectionnée", "Compare selected events": "Comparer les événements sélectionnés", "Reading the charts": "Comment lire les graphiques ?", "Coverage and interpretation": "Couverture et interprétation", "Other and Mix remain in the denominator. Numbered axes match the side keys; drag the angular axis to rotate the radar. Compare values, not polygon areas.": "Autres et Mix restent dans le dénominateur. Les axes numérotés correspondent aux listes latérales ; faites glisser le bord du cercle pour le faire tourner. Comparez les valeurs, pas les surfaces des polygones.", "Each axis represents the share of speeches assigned to a theme. Other and Mix remain in the denominator even when hidden. Compare the same axis across groups, not polygon areas. Numbered axes match the side keys; drag the angular axis to rotate the radar. Scroll horizontally on narrow screens. Missing values are not zero.": "Chaque axe représente la part des discours affectés à un thème. Autres et Mix restent dans le dénominateur même lorsqu’ils sont masqués. Comparez un même axe entre groupes, et non les surfaces des polygones. Les axes numérotés correspondent aux listes latérales ; faites glisser le bord du cercle pour le faire tourner. Sur petit écran, faites défiler horizontalement. Les valeurs manquantes ne sont pas des zéros.", "The reference period includes days J−N to J−1, where N is the selected duration. Each post-event phase is compared separately to this reference period. Example: 18% in the reference period and 27% after the event = +9 percentage points. Ninety days is a convention, not a validated optimum. Anticipation, seasonality and speech composition may affect the comparison. Missing data are not zero.": "La période de référence couvre les jours J−N à J−1, N étant la durée choisie. Chaque phase postérieure est comparée séparément à cette référence. Exemple : 18 % en référence et 27 % après l’événement = +9 points de pourcentage. Les 90 jours sont une convention, pas un optimum validé. L’anticipation, la saisonnalité et la composition des discours peuvent influencer la comparaison. Les données manquantes ne sont pas des zéros.", "Each bar compares the selected phase with the reference period in percentage points. Missing bars are not zero. The same window lengths and indicators are used for both events.": "Chaque barre compare la phase sélectionnée à la période de référence en points de pourcentage. Une barre absente ne signifie pas zéro. Les mêmes durées et indicateurs sont utilisés pour les deux événements.", "The two markers show the reference period and selected phase. The line length is the absolute change; the legend identifies the direction. Other and Mix can be hidden without changing the denominator.": "Les deux points représentent la période de référence et la phase sélectionnée. La longueur du segment indique l’écart absolu ; la légende indique le sens. Autres et Mix peuvent être masqués sans modifier le dénominateur.", "Coverage shows speech counts for the selected topic, all speeches, observed days and eligibility. Emotional estimates require at least 50 speeches; topic shares use the all-speech denominator. Event phases require at least five observed days and full date support.": "La couverture indique les effectifs du thème sélectionné, le nombre total de discours, les jours observés et l’admissibilité. Les estimations émotionnelles exigent au moins 50 discours ; les parts thématiques utilisent tous les discours au dénominateur. Les phases exigent au moins cinq jours observés et la couverture des bornes temporelles.", "Before": "Période de référence", "Largest absolute changes from the baseline; the topic filter applies to emotions, while the agenda includes all themes.": "Les variations absolues les plus importantes sont calculées par rapport à la référence. Le filtre thématique s’applique aux émotions ; l’agenda inclut tous les thèmes.", "Each line connects the before and after topic shares in the focus group.": "Chaque ligne relie la part thématique de la période de référence et de la phase sélectionnée dans le groupe étudié."});
Object.assign(AM_FR,{"Summary of changes": "Synthèse des variations", "The table reports the largest absolute changes, with their sign, relative to the reference period. The theme filter applies to emotions; the thematic summary covers all themes.": "Le tableau indique les variations les plus fortes en valeur absolue, avec leur signe, par rapport à la référence. Le filtre thématique s’applique aux émotions ; la synthèse thématique porte sur tous les thèmes.", "Activity by phase": "Activité par phase", "Counts are observed speeches, not daily activity rates; phases have different durations.": "Les effectifs correspondent aux discours observés, et non à des taux d’activité journaliers ; les phases ont des durées différentes.", "Reference and selected phase — emotional profiles": "Profils émotionnels : référence et phase sélectionnée", "Each radar compares two frequencies for one group: the share of speeches with at least one segment reaching 0.65 for each emotion. Several emotions may occur in one speech. Compare the same axis, not polygon areas; scales can differ across groups. Both periods must have enough observations.": "Chaque radar compare deux fréquences pour un même groupe : la part des discours dont au moins un segment atteint 0,65 pour chaque émotion. Plusieurs émotions peuvent être détectées dans un discours. Comparez un même axe, pas la surface des polygones ; les échelles peuvent différer entre groupes. Les deux périodes doivent avoir suffisamment d’observations.", "Emotional detection across phases": "Détection émotionnelle selon les phases", "Points show detection frequencies (%). Bars in the change chart show differences from the reference period in percentage points. Missing values are not zero.": "Les points indiquent les fréquences de détection (%). Les barres du graphique des variations indiquent les écarts à la référence en points de pourcentage. Les valeurs manquantes ne sont pas des zéros.", "Emotional change within each topic": "Variation émotionnelle au sein de chaque thème", "Terracotta indicates a higher detection frequency, blue a lower frequency. Values are differences in percentage points relative to the reference period. A dash means insufficient data. Click a value to follow that theme and emotion week by week.": "La terre cuite indique une fréquence de détection plus élevée, le bleu une fréquence plus faible. Les valeurs sont des écarts en points de pourcentage par rapport à la référence. Un tiret indique des données insuffisantes. Cliquez sur une valeur pour suivre ce thème et cette émotion semaine après semaine.", "Agenda shifts — connected dot chart": "Évolution de l’agenda — points reliés", "The two markers show the reference period and selected phase. The line length is the absolute change; the legend identifies the direction. Other and Mix can be hidden without changing the denominator.": "Les deux points représentent la période de référence et la phase sélectionnée. La longueur du segment indique l’écart absolu ; la légende indique le sens. Autres et Mix peuvent être masqués sans modifier le dénominateur.", "Topic share across phases": "Part thématique selon les phases", "The share is the percentage of all classified speeches assigned to the selected theme. Choosing a specific theme displays its evolution.": "La part correspond au pourcentage de tous les discours classés affectés au thème sélectionné. Choisir un thème précis affiche son évolution.", "Policy agenda": "Agenda thématique", "Other and Mix remain in the denominator. Numbered axes match the side keys; drag the angular axis to rotate the radar. Compare values, not polygon areas.": "Autres et Mix restent dans le dénominateur. Les axes numérotés correspondent aux listes latérales ; faites glisser le bord du cercle pour le faire tourner. Comparez les valeurs, pas les surfaces des polygones.", "Weekly emotional trajectory": "Trajectoire émotionnelle hebdomadaire", "Weeks with fewer than 20 speeches are omitted. The displayed trajectory remains fixed at J−90 to J+180; its baseline can use a longer or shorter period. Week zero contains the event date.": "Les semaines de moins de 20 discours sont exclues. La trajectoire reste fixée de J−90 à J+180 ; sa référence peut couvrir une durée plus longue ou plus courte. La semaine zéro contient la date de l’événement.", "Weekly topic trajectory": "Trajectoire thématique hebdomadaire", "Absolute emotional values and topic shares are percentages; changes from the reference are percentage points. Parliamentary activity counts observed speeches. Gaps are not zero.": "Les fréquences émotionnelles absolues et les parts thématiques sont des pourcentages ; les variations par rapport à la référence sont des points de pourcentage. L’activité parlementaire compte les discours observés. Les interruptions ne sont pas des zéros.", "Emotional change across events": "Évolution émotionnelle selon l’événement", "Each bar compares the selected phase with the reference period in percentage points. Missing bars are not zero. The same window lengths and indicators are used for both events.": "Chaque barre compare la phase sélectionnée à la période de référence en points de pourcentage. Une barre absente ne signifie pas zéro. Les mêmes durées et indicateurs sont utilisés pour les deux événements.", "Topic share change across events": "Évolution de la part thématique selon l’événement", "When a specific theme is selected, the second chart shows its change in share among all classified speeches, in percentage points.": "Lorsqu’un thème précis est sélectionné, le deuxième graphique indique la variation de sa part parmi tous les discours classés, en points de pourcentage.", "Both events use the same reference duration and selected phase.": "Les deux événements utilisent la même durée de référence et la même phase sélectionnée.", "Counts correspond to the displayed groups and windows. Emotional estimates require at least 50 speeches for the selected topic; thematic shares use all classified speeches. Event phases require at least five observed days and full date support.": "Les effectifs correspondent aux groupes et fenêtres affichés. Les estimations émotionnelles exigent au moins 50 discours pour le thème sélectionné ; les parts thématiques utilisent tous les discours classés. Les phases exigent au moins cinq jours observés et la couverture des bornes temporelles.", "Topic speeches in reference": "Discours du thème en référence", "Topic speeches in selected phase": "Discours du thème dans la phase sélectionnée", "Compare values across groups or categories. Exact values are available in the CSV export.": "Comparez les valeurs entre groupes ou catégories. Les valeurs exactes sont disponibles dans l’export CSV."});

Object.assign(AM_FR,{"Increase": "Hausse", "Decrease": "Baisse", "Selected phase": "Phase sélectionnée"});

Object.assign(AM_FR,{"Documentation for rigorous use: data sources, models, methodological choices and limitations.":"Documentation pour un usage rigoureux : sources de données, modèles, choix méthodologiques et limites.","Data sources and corpus scope":"Sources de données et périmètre du corpus","Observed institutions and corpus boundaries":"Institutions observées et périmètre du corpus","The site combines parliamentary speeches from five institutions: Assemblée nationale, Sénat, Italian Parliament, US Congress and UK House of Commons. The interface compares four countries; France can be combined or separated by chamber depending on the section.":"Le site regroupe des discours parlementaires issus de cinq institutions : Assemblée nationale, Sénat, Parlement italien, Congrès américain et Chambre des communes du Royaume-Uni. L’interface compare quatre pays ; la France peut être regroupée ou distinguée par chambre selon la section.","The historical corpus and the site-level shared comparison period are distinct. The common comparison period used across countries is July 2007 to December 2019 inclusive. July 2007 is the first full calendar month shared by both French chambers; December 2019 contains the last British observations. This shared window improves comparability but does not imply complete observations every month.":"Le corpus historique et la période commune de comparaison utilisée par le site sont distincts. La période commune comparée entre pays va de juillet 2007 à décembre 2019 inclus. Juillet 2007 est le premier mois calendaire complet partagé par les deux chambres françaises ; décembre 2019 contient les dernières observations britanniques. Cette fenêtre commune améliore la comparabilité mais n’implique pas des observations complètes chaque mois.","Observed coverage and missingness":"Couverture observée et données manquantes","All charts are based on observed speeches in the installed aggregates, not on total parliamentary activity. Missing observations are not zero. Counts can differ across institutions, years and event windows because the available dated speeches differ.":"Tous les graphiques reposent sur les discours observés dans les agrégats installés, et non sur l’activité parlementaire totale. Les observations manquantes ne sont pas des zéros. Les effectifs peuvent varier selon les institutions, les années et les fenêtres événementielles car les discours datés disponibles diffèrent.","The table of observed institutional date ranges below documents the first and last observed date for each institution. These bounds indicate potential availability, not guaranteed complete coverage at every date.":"Le tableau des bornes temporelles observées ci-dessous indique la première et la dernière date observées pour chaque institution. Ces bornes signalent une disponibilité potentielle, et non une couverture complète garantie à chaque date.","Models used and citation":"Modèles utilisés et citation","Emotion model":"Modèle émotionnel","The emotional indicators are derived from <strong>pol_emo_mDeBERTa2</strong>, a multilingual DeBERTa-based classifier producing eight independent sigmoid scores. In this interface, a speech is counted for one emotion when at least one segment reaches 0.65 for that emotion. Several emotions can therefore be detected in the same speech, and emotion frequencies do not sum to 100%.":"Les indicateurs émotionnels sont dérivés de <strong>pol_emo_mDeBERTa2</strong>, un classifieur multilingue de type DeBERTa produisant huit scores sigmoïdes indépendants. Dans cette interface, un discours est compté pour une émotion lorsqu’au moins un segment atteint 0,65 pour cette émotion. Plusieurs émotions peuvent donc être détectées dans un même discours, et les fréquences émotionnelles ne totalisent pas 100 %.","Model family citation: He et al., <em>DeBERTa: Decoding-enhanced BERT with disentangled attention</em> (ICLR 2021). Cite also the dedicated <em>pol_emo_mDeBERTa2</em> release or repository used in your workflow when reporting results.":"Citation de la famille de modèles : He et al., <em>DeBERTa: Decoding-enhanced BERT with disentangled attention</em> (ICLR 2021). Citez également la version ou le dépôt <em>pol_emo_mDeBERTa2</em> effectivement utilisés dans votre workflow lorsque vous rapportez des résultats.","Topic model":"Modèle thématique","The thematic indicators are derived from <strong>ParlaCAP</strong>, which assigns one of 22 native policy classes by softmax. The dominant topic is assigned when its score reaches 0.60; otherwise the speech is assigned to <em>Mix</em>. <em>Other</em> is a learned category and not an abstention class.":"Les indicateurs thématiques sont dérivés de <strong>ParlaCAP</strong>, qui attribue l’une des 22 classes natives de politique publique par softmax. Le thème dominant est retenu lorsque son score atteint 0,60 ; sinon le discours est affecté à <em>Mix</em>. <em>Other</em> est une catégorie apprise et non une classe d’abstention.","When publishing or citing results, cite the ParlaCAP model or paper used to produce the installed aggregates, as well as the source corpus. If a formal bibliographic reference is available in your project documentation or repository, it should be reported alongside the version identifier shown on this page.":"Lorsque vous publiez ou citez les résultats, citez le modèle ou l’article ParlaCAP utilisé pour produire les agrégats installés, ainsi que le corpus source. Si une référence bibliographique formelle est disponible dans la documentation ou le dépôt du projet, elle doit être indiquée avec l’identifiant de version affiché sur cette page.","Interpretation of model outputs":"Interprétation des sorties des modèles","The displayed percentages are model-based indicators, not human-validated prevalence measures. For example, 30 speeches out of 100 reaching the anger threshold correspond to a 30% detection frequency, not to a direct measure of “true anger”. Topic shares are percentages of classified speeches and keep their original denominator even when Other or Mix are hidden from view.":"Les pourcentages affichés sont des indicateurs dérivés de modèles, et non des mesures de prévalence validées humainement. Par exemple, 30 discours sur 100 atteignant le seuil de colère correspondent à une fréquence de détection de 30 %, et non à une mesure directe de la « vraie colère ». Les parts thématiques sont des pourcentages de discours classés et conservent leur dénominateur d’origine même lorsque Other ou Mix sont masqués.","Hard topic assignment, thresholding and max-over-segments choices simplify interpretation but can amplify false positives, favour long speeches and suppress uncertainty.":"L’affectation thématique dure, les seuils et le choix du maximum sur les segments facilitent l’interprétation mais peuvent amplifier les faux positifs, favoriser les discours longs et masquer l’incertitude.","Methodological choices":"Choix méthodologiques","Comparability rules":"Règles de comparabilité","Period estimates require at least 50 speeches for the selected estimate. Event phases additionally require full date support and at least five observed days for each displayed group. Weekly trajectories require at least 20 speeches. If these conditions are not met, the corresponding group or event–group pair is marked unavailable.":"Les estimations de période exigent au moins 50 discours pour l’estimation sélectionnée. Les phases événementielles exigent en plus une couverture complète des dates et au moins cinq jours observés pour chaque groupe affiché. Les trajectoires hebdomadaires exigent au moins 20 discours. Si ces conditions ne sont pas remplies, le groupe ou le couple événement–groupe correspondant est indiqué comme indisponible.","France is aggregated by speech count when a combined French view is used. For cross-country results, each country keeps its own observed data and the displayed values remain descriptive.":"Lorsque la France est présentée de façon regroupée, l’agrégation se fait par nombre de discours. Dans les résultats comparatifs entre pays, chaque pays conserve ses propres données observées et les valeurs affichées restent descriptives.","Event-study design":"Dispositif d’étude des événements","The selected reference period covers J−N to J−1, where N can be 30, 60, 90, 180 or 365 calendar days. The post-event phases are J0–J+30, J+31–J+90 and J+91–J+180. Each post-event phase is compared with the same selected reference period.":"La période de référence sélectionnée couvre J−N à J−1, où N peut valoir 30, 60, 90, 180 ou 365 jours calendaires. Les phases post-événement sont J0–J+30, J+31–J+90 et J+91–J+180. Chaque phase post-événement est comparée à la même période de référence sélectionnée.","Differences between the reference period and a selected phase are shown in percentage points, not in relative percent change. A longer reference can stabilise estimates but can mix political contexts; a shorter reference can be noisier and may already reflect anticipation effects.":"Les écarts entre la période de référence et une phase sélectionnée sont exprimés en points de pourcentage, et non en variation relative en pourcentage. Une référence plus longue peut stabiliser les estimations mais mélanger des contextes politiques ; une référence plus courte peut être plus bruitée et déjà refléter des effets d’anticipation.","Topic–emotion relations and denominators":"Relations thèmes–émotions et dénominateurs","Relations between topics and emotions use hard topic assignment on the shared comparison period. Global results average national frequencies at equal country weight. Hiding Other or Mix does not change denominators. Some statistical views based on historical continuous scores remain separate from the thresholded indicators shown elsewhere in the site.":"Les relations entre thèmes et émotions utilisent une affectation thématique dure sur la période commune de comparaison. Les résultats globaux moyennent les fréquences nationales à poids égal entre pays. Masquer Other ou Mix ne modifie pas les dénominateurs. Certaines vues statistiques fondées sur les scores continus historiques restent séparées des indicateurs seuillés affichés ailleurs dans le site.","All event and comparison charts should therefore be interpreted with attention to the selected denominator, the selected group and the exact eligibility conditions.":"Tous les graphiques d’événements et de comparaison doivent donc être interprétés en tenant compte du dénominateur sélectionné, du groupe sélectionné et des conditions exactes d’éligibilité.","Limits, incompleteness and responsible use":"Limites, incomplétudes et usage responsable","Substantive and statistical limits":"Limites substantielles et statistiques","This site supports descriptive analysis, not causal inference. Neither temporal change around an event nor an association between a topic and an emotion establishes causality. Language, translation, parliamentary procedure, corpus construction, unequal speech volume and model transfer can all affect the observed comparisons.":"Ce site permet une analyse descriptive, et non une inférence causale. Ni une variation temporelle autour d’un événement ni une association entre un thème et une émotion n’établissent une causalité. La langue, la traduction, la procédure parlementaire, la construction du corpus, l’inégale quantité de discours et le transfert des modèles peuvent tous affecter les comparaisons observées.","The corpus does not measure public opinion, policy outcomes or the intrinsic emotional state of speakers. Event dates are analytical anchors only; they do not isolate the effect of an event from other contemporaneous developments.":"Le corpus ne mesure ni l’opinion publique, ni les effets des politiques publiques, ni l’état émotionnel intrinsèque des locuteurs. Les dates d’événements ne sont que des repères analytiques ; elles n’isolent pas l’effet d’un événement des autres évolutions contemporaines.","Technical and documentation limits":"Limites techniques et documentaires","Human validation on this specific corpus remains incomplete. Publication and redistribution rights for some source materials may need to be verified separately. The site uses aggregated historical outputs; some historical research results may rely on earlier processing choices that are preserved for reproducibility rather than harmonised retrospectively.":"La validation humaine sur ce corpus spécifique reste incomplète. Les droits de publication et de rediffusion de certains matériaux sources peuvent devoir être vérifiés séparément. Le site utilise des sorties historiques agrégées ; certains résultats de recherche historiques peuvent reposer sur des choix de traitement antérieurs conservés pour la reproductibilité plutôt qu’harmonisés rétrospectivement.","For serious academic or professional use, report the data reference, the site shared comparison period, the chosen filters, the reference window, the eligibility rules and the model references. Any omitted groups or windows should be treated as unavailable estimates, not as zero values.":"Pour un usage académique ou professionnel sérieux, indiquez la référence des données, la période commune du site, les filtres choisis, la fenêtre de référence, les règles d’éligibilité et les références des modèles. Tout groupe ou toute fenêtre omis doit être interprété comme une estimation indisponible, et non comme une valeur nulle.","{n}/{total} groups unavailable for this configuration.":"{n}/{total} groupes indisponibles pour cette configuration.","{n}/{total} event–group pairs unavailable for this configuration.":"{n}/{total} couples événement–groupe indisponibles pour cette configuration.","reference period":"période de référence","selected phase":"phase sélectionnée","No aggregate available for this window.":"Aucun agrégat disponible pour cette fenêtre.","incomplete date coverage":"couverture de dates incomplète","fewer than five observed days":"moins de cinq jours observés","fewer than 50 speeches for the selected estimate":"moins de 50 discours pour l’estimation sélectionnée"});

Object.assign(AM_FR,{"The emotional indicators are derived from pol_emo_mDeBERTa2, a multilingual DeBERTa-based classifier producing eight independent sigmoid scores. In this interface, a speech is counted for one emotion when at least one segment reaches 0.65 for that emotion. Several emotions can therefore be detected in the same speech, and emotion frequencies do not sum to 100%.": "Les indicateurs émotionnels sont dérivés de pol_emo_mDeBERTa2, un classifieur multilingue de type DeBERTa produisant huit scores sigmoïdes indépendants. Dans cette interface, un discours est compté pour une émotion lorsqu’au moins un segment atteint 0,65 pour cette émotion. Plusieurs émotions peuvent donc être détectées dans un même discours, et les fréquences émotionnelles ne totalisent pas 100 %.", "Model family citation: He et al., DeBERTa: Decoding-enhanced BERT with disentangled attention (ICLR 2021). Cite also the dedicated pol_emo_mDeBERTa2 release or repository used in your workflow when reporting results.": "Citation de la famille de modèles : He et al., DeBERTa: Decoding-enhanced BERT with disentangled attention (ICLR 2021). Citez également la version ou le dépôt pol_emo_mDeBERTa2 effectivement utilisés dans votre workflow lorsque vous rapportez des résultats.", "The thematic indicators are derived from ParlaCAP, which assigns one of 22 native policy classes by softmax. The dominant topic is assigned when its score reaches 0.60; otherwise the speech is assigned to Mix. Other is a learned category and not an abstention class.": "Les indicateurs thématiques sont dérivés de ParlaCAP, qui attribue l’une des 22 classes natives de politique publique par softmax. Le thème dominant est retenu lorsque son score atteint 0,60 ; sinon le discours est affecté à Mix. Other est une catégorie apprise et non une classe d’abstention.", "Overall emotional profile": "Profil émotionnel global", "Bars show the difference for each of the eight emotions between the selected phase and the reference period, in percentage points. Missing bars are not zero.": "Les barres indiquent, pour chacune des huit émotions, l’écart entre la phase sélectionnée et la période de référence, en points de pourcentage. Une barre absente ne signifie pas zéro.", "Each point shows the detection frequency (%) for the selected emotion. Missing values are not zero. The curve includes all three post-event phases, regardless of the selected phase.": "Chaque point indique la fréquence de détection (%) de l’émotion sélectionnée. Les valeurs manquantes ne sont pas des zéros. La courbe présente les trois phases après l’événement, quelle que soit la phase sélectionnée."});
Object.assign(AM_FR,{"{n}/{total} groups have at least one unavailable phase.":"{n}/{total} groupes ont au moins une phase indisponible.","Emotion frequency unavailable.":"Fréquence émotionnelle indisponible.","No change":"Aucune variation"});
Object.assign(AM_FR, {
  "The corpus brings together 1,308,290 speeches from France, Italy, the United States and the United Kingdom. It combines two datasets supplied for the 2026 Hi! PARIS Hi!ckathon, with 869,896 speeches in the first and 438,394 in the Italian dataset.": "Le corpus réunit 1 308 290 discours prononcés en France, en Italie, aux États-Unis et au Royaume-Uni. Il associe deux jeux de données mis à disposition lors du Hi! PARIS Hi!ckathon 2026. Le premier rassemble 869 896 discours et le second, consacré à l’Italie, en rassemble 438 394.",
  "The records identify the two French chambers separately. For Italy and the United States, the breakdown by chamber is uncertain. Documentation of the original archives and sampling procedures is incomplete.": "Les données distinguent les deux chambres françaises. Pour l’Italie et les États-Unis, la répartition des discours entre les chambres reste incertaine. Les archives d’origine et les méthodes d’échantillonnage sont partiellement documentées.",
  "Where do the speeches come from?": "D’où viennent les discours ?",
  "The dates mark the first and last speech recorded for each institution. Coverage may have gaps. The 229 speeches without a usable date are excluded from time-based analyses.": "Les dates correspondent au premier et au dernier discours disponibles pour chaque institution. La couverture peut être discontinue. Les analyses temporelles excluent les 229 discours sans date exploitable.",
  "Dates by institution": "Périodes couvertes par institution",
  "Parliamentary speeches and data sources": "Discours parlementaires et sources des données",
  "Why compare July 2007 to December 2019?": "Pourquoi comparer les pays de juillet 2007 à décembre 2019 ?",
  "July 2007 is the first full calendar month shared by both French chambers. The last UK speeches are from December 2019. Using the same window limits differences in coverage, though some months remain incomplete.": "Juillet 2007 est le premier mois civil complet commun aux deux chambres françaises. Les dernières observations britanniques datent de décembre 2019. Cette période commune facilite la comparaison entre pays, même si certains mois restent incomplets.",
  "Each speech is split into segments. The multilingual pol_emo_mDeBERTa2 model (v1.0.0) scores eight emotions independently for each segment. An emotion counts once per speech if at least one segment scores 0.65 or higher.": "Chaque discours est découpé en segments. Le modèle multilingue pol_emo_mDeBERTa2 (v1.0.0) attribue à chaque segment un score distinct pour huit émotions. Une émotion est comptée une seule fois par discours dès qu’un segment atteint le seuil de 0,65.",
  "For example, if 30 out of 100 speeches meet the anger threshold, the detection rate is 30%. One speech can meet several thresholds, so rates can add up to more than 100%.": "Si 30 discours sur 100 atteignent le seuil de détection de la colère, la fréquence affichée est de 30 %. Un même discours peut exprimer plusieurs émotions. La somme des fréquences peut donc dépasser 100 %.",
  "The threshold comes from an example in the model documentation. Its suitability for these parliamentary speeches remains to be assessed.": "Le seuil provient d’un exemple de la documentation du modèle. Sa pertinence pour ces discours parlementaires reste à évaluer.",
  "Emotions detected in speech": "Émotions détectées dans les discours",
  "ParlaCAP-Topic-Classifier scores 22 categories from the Comparative Agendas Project (CAP). Each segment contributes to the average in proportion to its number of content tokens, the text units processed by the model.": "ParlaCAP-Topic-Classifier évalue 22 catégories du Comparative Agendas Project (CAP). Pour chaque catégorie, on calcule la moyenne des scores des segments, pondérée par leur nombre d’unités de texte analysées par le modèle (tokens de contenu).",
  "The highest-scoring topic is assigned if its average reaches 0.60. Below that threshold, Mix means that no topic was assigned. Other is a category in the classification itself.": "Le thème le mieux classé est retenu si son score moyen atteint 0,60. En dessous de ce seuil, « Mix » indique qu’aucun thème n’a été attribué. « Autres » désigne une catégorie à part entière de la classification.",
  "A topic share uses all selected speeches as its denominator. Hiding Other or Mix leaves this total unchanged.": "La part d’un thème est calculée sur l’ensemble des discours sélectionnés. Masquer « Autres » ou « Mix » conserve ce total.",
  "Dominant policy topic": "Thème politique dominant",
  "How the indicators are calculated": "Calcul des indicateurs",
  "For France, each speech has the same weight. The chamber with more speeches therefore contributes more to the combined result.": "Lorsque les deux chambres françaises sont regroupées, chaque discours a le même poids. La chambre qui compte le plus de discours contribue donc davantage au résultat national.",
  "To study links between topics and emotions, speeches are grouped by their assigned topic over the common period. The overall rate is the average of country rates, giving each country equal weight regardless of its speech count.": "Pour étudier les liens entre thèmes et émotions, les discours sont regroupés selon le thème attribué sur la période commune. La fréquence globale correspond à la moyenne des fréquences nationales. Chaque pays a le même poids, quel que soit son nombre de discours.",
  "A relative value of 1.5 means the detection rate for that topic is 1.5 times the overall rate. Each country must have at least 50 speeches on the topic and 10 detections of the emotion across all topics, including Other and Mix.": "Une valeur relative de 1,5 signifie que la fréquence de détection pour ce thème atteint 1,5 fois la fréquence de référence. Chaque pays doit compter au moins 50 discours sur le thème et 10 détections de l’émotion tous thèmes confondus, y compris « Autres » et « Mix ».",
  "How speeches and countries are weighted": "Pondération des discours et des pays",
  "Selected period": "Période sélectionnée",
  "At least 50 speeches": "Au moins 50 discours",
  "Event phase": "Phase événementielle",
  "At least 50 speeches, a window within the observed date range and at least 5 days with speeches per group": "Au moins 50 discours, une fenêtre comprise dans les bornes du corpus et au moins 5 jours avec des discours par groupe",
  "Weekly estimate": "Estimation hebdomadaire",
  "At least 20 speeches": "Au moins 20 discours",
  "An unavailable result means there is insufficient coverage to calculate it. A zero means the indicator was calculated and its value is zero.": "Une valeur indisponible signale que les données ne permettent pas le calcul. Un zéro indique que le calcul a été effectué et que le résultat est nul.",
  "When is a result displayed?": "Quand un résultat est-il affiché ?",
  "Comparisons across groups": "Comparaisons entre groupes",
  "Day 0 is the event date. Each phase is compared with the same 30, 60, 90, 180 or 365 calendar days ending the day before the event.": "Le jour J correspond à la date de l’événement. Les trois phases sont comparées à la même période de référence, qui couvre les 30, 60, 90, 180 ou 365 jours calendaires précédant cette date.",
  "First phase": "Première phase",
  "Day 0 to day 30": "J à J + 30",
  "Second phase": "Deuxième phase",
  "Days 31 to 90": "J + 31 à J + 90",
  "Third phase": "Troisième phase",
  "Days 91 to 180": "J + 91 à J + 180",
  "A rise from 20% to 25% is a difference of 5 percentage points. A longer reference period can smooth fluctuations but may combine different political contexts. A shorter one may already reflect anticipation of the event.": "Passer de 20 % à 25 % représente une hausse de 5 points de pourcentage. Une référence longue peut lisser les fluctuations mais réunir des contextes politiques différents. Une référence courte peut déjà refléter une anticipation de l’événement.",
  "Reference period and follow-up": "Période de référence et suivi",
  "The horizontal line summarises the entire reference period. It does not show weekly changes before the event. Rates and shares are calculated from all speeches in that period, so weeks with more speeches carry more weight.": "La ligne horizontale résume toute la période de référence. Elle ne retrace pas les fluctuations hebdomadaires avant l’événement. Les fréquences et les parts sont calculées sur tous les discours de cette période. Les semaines les plus fournies pèsent donc davantage.",
  "For activity, the reference is the average number of speeches per seven calendar days. The weekly series runs from day 0 to day 180. The final interval covers less than a week, which can lower the count.": "Pour l’activité, la référence correspond au nombre moyen de discours par tranche de sept jours calendaires. Le suivi hebdomadaire va du jour J à J + 180. La dernière tranche couvre moins d’une semaine, ce qui peut réduire l’effectif observé.",
  "Reading the weekly chart": "Lecture des trajectoires hebdomadaires",
  "Comparisons around events": "Comparaisons autour des événements",
  "The scores describe patterns in the text. They cannot establish how speakers felt or what the public believes. Human validation remains incomplete, and the scores have not been calibrated as probabilities on this corpus.": "Les scores décrivent des indices repérés dans le texte. Ils ne permettent de déduire ni l’état émotionnel des personnes qui s’expriment ni l’opinion publique. La validation humaine reste partielle et les scores ne sont pas calibrés comme des probabilités sur ce corpus.",
  "Longer speeches have more opportunities to cross an emotion threshold. Assigning a single topic can hide secondary issues. Rare categories and scores close to a threshold call for particular caution.": "Un discours long offre davantage d’occasions de franchir un seuil émotionnel. Le choix d’un seul thème peut masquer des sujets secondaires. Les catégories rares et les scores proches des seuils appellent une vigilance particulière.",
  "What the models measure": "Ce que mesurent les modèles",
  "The corpus covers a selection of parliamentary activity. Differences can reflect language, translation, parliamentary procedures, speaker composition, topics or variations in coverage.": "Le corpus couvre une partie de l’activité parlementaire. Les écarts peuvent tenir à la langue, à la traduction, aux procédures parlementaires, aux intervenants, aux sujets abordés ou à la couverture des données.",
  "These charts describe associations without confidence intervals or formal significance tests. A change after an event may reflect other developments at the same time. Neither timing nor a link between a topic and an emotion establishes causation.": "Ces graphiques présentent des résultats descriptifs sans intervalle de confiance ni test de significativité. Une évolution après un événement peut aussi refléter d’autres changements contemporains. La chronologie ou l’association entre un thème et une émotion ne suffit pas à établir un lien de causalité.",
  "What differences can tell us": "Portée des comparaisons",
  "Interpreting the results": "Interprétation et limites",
  "Creating and Comparing Dictionary, Word Embedding, and Transformer-Based Models to Measure Discrete Emotions in German Political Text": "Creating and Comparing Dictionary, Word Embedding, and Transformer-Based Models to Measure Discrete Emotions in German Political Text",
  "The paper covers earlier models for German political texts. The multilingual version used here is documented separately.": "L’article porte sur des modèles antérieurs appliqués à des textes politiques en allemand. La version multilingue utilisée ici dispose de sa propre documentation.",
  "Multilingual model documentation": "Documentation du modèle multilingue",
  "Emotion analysis": "Analyse des émotions",
  "ParlaCAP version used": "Version de ParlaCAP utilisée",
  "Policy topic classification": "Classification des thèmes politiques",
  "Scientific references": "Références scientifiques",
  "Technical details and reproducibility": "Détails techniques et reproductibilité",
  "Neither model received additional training on this corpus. The emotion model uses eight independent sigmoid outputs. The topic model is based on XLM-R-Parla and uses a softmax over 22 classes. Analyses of continuous scores and threshold-based frequencies answer different questions.": "Aucun des deux modèles n’a été réentraîné sur ce corpus. Le modèle émotionnel utilise huit sorties sigmoïdes indépendantes. Le modèle thématique repose sur XLM-R-Parla et applique une fonction softmax à 22 classes. Les analyses de scores continus et les fréquences de détection par seuil répondent à des questions différentes.",
  "To reproduce a comparison, record the data version, institutions, filters, dates, reference window and inclusion rules.": "Pour reproduire une comparaison, relever la version des données, les institutions, les filtres, les dates, la fenêtre de référence et les critères de calcul."
});
Object.assign(AM_FR,{"Window eligibility check not satisfied.":"Les critères d’admissibilité de la fenêtre ne sont pas satisfaits."});
const AM_LANG = AM_PARAMS.get('lang') === 'fr' ? 'fr' : 'en';
document.documentElement.lang = AM_LANG;
Object.assign(AM_FR, {"The dashed line from J−N to J0 represents the aggregate of the selected reference period (J−N to J−1), not weekly observations. In difference mode it is zero; in absolute mode it is the pooled detection frequency. From J0, each point represents a seven-day bin starting on the displayed day, through J+180. The final bin (J+175 to J+180) is partial. Weeks with fewer than 20 speeches for an emotional estimate are omitted.": "La ligne en pointillés de J−N à J0 représente la valeur agrégée de la période de référence sélectionnée (J−N à J−1), et non des observations hebdomadaires. En mode écart, elle vaut zéro ; en mode absolu, elle indique la fréquence de détection calculée sur tous les discours concernés. À partir de J0, chaque point représente une tranche de sept jours commençant au jour affiché, jusqu’à J+180. La dernière tranche (J+175 à J+180) est partielle. Les semaines de moins de 20 discours pour une estimation émotionnelle sont omises.", "The thematic reference is the share among all classified speeches in the selected reference window. Post-event shares use the all-speech denominator for each week (at least 20 speeches). Gaps indicate missing or insufficient observations, not zero.": "La référence thématique correspond à la part parmi tous les discours classés dans la fenêtre de référence choisie. Après l’événement, les parts utilisent tous les discours de chaque semaine au dénominateur (au moins 20 discours). Les interruptions indiquent des observations manquantes ou insuffisantes, et non des zéros.", "The activity reference is the total observed speech count in the reference window divided by its calendar duration in days and multiplied by seven. The post-event values are observed weekly counts, not normalised to seven days for the partial final bin. These are corpus counts, not measures of total parliamentary activity.": "La référence d’activité est le nombre total de discours observés dans la fenêtre de référence, divisé par sa durée calendaire en jours, puis multiplié par sept. Après l’événement, les valeurs sont les effectifs hebdomadaires observés, sans extrapolation à sept jours pour la dernière tranche partielle. Ces effectifs décrivent le corpus et non l’activité parlementaire totale.", "Weekly trajectories display a constant aggregate reference (not a measured time series) and the existing post-event weekly observations through J+180. Reference frequencies and shares are pooled ratios, not unweighted weekly means. For activity, the reference is an average count per seven calendar days; the final post-event bin is partial. The trajectory is descriptive and does not display pre-event fluctuations.": "Les trajectoires hebdomadaires affichent une référence agrégée constante (et non une série temporelle mesurée), puis les observations hebdomadaires existantes jusqu’à J+180. Les fréquences et parts de référence sont des ratios sur l’ensemble des observations, et non des moyennes hebdomadaires non pondérées. Pour l’activité, la référence est un effectif moyen par sept jours calendaires ; la dernière tranche après l’événement est partielle. La trajectoire est descriptive et ne montre pas les fluctuations précédant l’événement.", "Days relative to event": "Jours relatifs à l’événement", "Observed speeches per week": "Discours observés par semaine", "pp": "pts", "Reference indicator unavailable.": "Indicateur de référence indisponible.", "No eligible post-event weekly value (missing data, insufficient counts or unavailable reference).": "Aucune valeur hebdomadaire admissible après l’événement (données manquantes, effectifs insuffisants ou référence indisponible).", "{n}/{total} groups have at least one unavailable trajectory or reference.": "{n}/{total} groupes ont au moins une trajectoire ou une référence indisponible."});
Object.assign(AM_FR,{"The small circle marks the reference share; the arrow points to the selected phase. Terracotta indicates an increase, blue a decrease. A diamond indicates no change. Other and Mix can be hidden without changing the denominator.":"Le petit cercle indique la part de référence ; la flèche pointe vers la phase sélectionnée. La terre cuite indique une hausse, le bleu une baisse. Un losange indique une valeur inchangée. Autres et Mix peuvent être masqués sans modifier le dénominateur."});
function tr(value) {
  if (AM_LANG !== 'fr' || typeof value !== 'string') return value;
  if (Object.hasOwn(AM_FR, value)) return AM_FR[value];
  // Controlled dynamic strings. Translate only display strings, never data keys.
  let m;
  if ((m = value.match(/^(.+) over time$/))) return 'Évolution — ' + tr(m[1]);
  if ((m = value.match(/^Policy domain key \((\d+) axes\)$/))) return `Légende des thèmes (${m[1]} axes)`;
  if ((m = value.match(/^(Adaptive|Fixed) scale: 0–(.+?)\. Same axis for all series; compare values, not shapes across different scales\.(.*)$/))) {
    let note = `Échelle ${m[1]==='Fixed'?'fixe':'adaptative'} : 0–${m[2]}. Même échelle pour toutes les séries ; comparez les valeurs, pas les formes entre échelles différentes.`;
    if(m[3]) note+=' Les parts conservent le dénominateur initial de tous les discours. Catégories exclues : '+m[3].replace(' Shares retain the original all-speech denominator. Excluded: ','').replace(/\b(Other|Mix)\b/g,x=>tr(x)).replace(/National Assembly|Senate|Italy · Parliament|US Congress|House of Commons|United States|United Kingdom|Italy/g,x=>tr(x));
    return note;
  }
  if ((m=value.match(/^Data reference: (.+?) · Shared comparison period: (.+?) to (.+?)\.$/))) return `Référence des données : ${m[1]} · Période commune : ${m[2]} à ${m[3]}.`;
  if ((m=value.match(/^Before: (.+?) · After: (.+?) speeches$/))) return `Avant : ${m[1]} · Après : ${m[2]} discours`;
  // Compound labels in dropdowns, coverage metadata, counters and chart controls.
  let out=value.replace(/\bShared observation period\b/g,'Période d’observation commune').replace(/ · Baseline: days −90 to −1\./g,' · Référence : jours −90 à −1.')
    .replace(/\bMinimum (\d+) speeches per estimate\./g,'Minimum de $1 discours par estimation.')
    .replace(/\bspeeches\b/g,'discours').replace(/\bdays (\d)/g,'jours $1')
    .replace(/\b(\d{4}-\d{2}) to (\d{4}-\d{2})\b/g,'$1 à $2');
  // Match exact components, not arbitrary substrings of prose.
  out=out.split(' · ').map(part=>{
    if(Object.hasOwn(AM_FR,part)) return AM_FR[part];
    for (const key of ['National Assembly','Senate','US Congress','House of Commons','United States','United Kingdom','Italy','France']) {
      if(part.startsWith(key+':')||part.startsWith(key+' (')) return (AM_FR[key]||key)+part.slice(key.length);
    }
    return part;
  }).join(' · ');
  return out.replace(/\b(Research data|Synthetic demonstration|French chambers|International comparison|National Assembly|Senate|House of Commons|US Congress|United States|United Kingdom)\b/g,x=>AM_FR[x]);
}
function localize(root) {
  if(AM_LANG!=='fr'||!root) return;
  if(root.nodeType===3){ if(root.parentElement?.closest('script,style,svg,.js-plotly-plot'))return; const original=root.nodeValue; const trimmed=original.trim(); const translated=tr(trimmed);if(trimmed!==translated)root.nodeValue=original.replace(trimmed,translated);return; }
  if(root.nodeType!==1 && root.nodeType!==9)return;
  if(root.nodeType===1&&root.closest('script,style,svg,.js-plotly-plot'))return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){return n.parentElement?.closest('script,style,svg,.js-plotly-plot')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
  while(walker.nextNode())localize(walker.currentNode);
  const elements=[...(root.matches?.('[aria-label],[placeholder],[title]')?[root]:[]),...root.querySelectorAll('[aria-label],[placeholder],[title]')];
  for(const el of elements){if(el.closest('svg,.js-plotly-plot'))continue;for(const attr of ['aria-label','placeholder','title'])if(el.hasAttribute(attr)){const v=el.getAttribute(attr);const t=tr(v);if(v!==t)el.setAttribute(attr,t);}}
}
Object.assign(AM_FR,{
 "Extend reference line":"Prolonger la référence",
 "Extend the reference line to J+180 as a visual guide only.":"Prolonger la ligne de référence jusqu’à J+180, uniquement comme repère visuel.",
 "Extend the reference line to J+180 as a visual guide only. This does not add observations or change the reference period, values or CSV data. Clicking a group in the legend hides or shows both its trajectory and reference line.":"Prolongez la ligne de référence jusqu’à J+180, uniquement comme repère visuel. Cela n’ajoute aucune observation et ne modifie ni la période de référence, ni les valeurs, ni les données CSV. Un clic sur un groupe dans la légende masque ou réaffiche sa trajectoire et sa ligne de référence."
});
Object.assign(AM_FR,{"Dark mode":"Mode sombre","Light mode":"Mode clair"});
// Theme is presentation-only: the colour map is reversible and never touches data values.
const AM_THEME_COLORS={
 '#fffefa':'#1b272d','#334b50':'#d6e2e4','#e1e6e0':'#35464d','#d9e0d9':'#394b51','#c7d0ca':'#465960',
 '#176c68':'#61c8bb','#9b6038':'#e9ad78','#526ca0':'#91b0eb','#945674':'#dc97bc','#667a43':'#afc784',
 '#829994':'#a2b5b4','#9eada7':'#9eacb4','#b85850':'#f18d81','#79669f':'#bdabea','#808b50':'#c3d18a',
 '#537dab':'#91c3ef','#b88731':'#edc16f','#cf8551':'#f5ba88','#569ea5':'#88d0d5','#358b79':'#75d9b2'
};
const AM_THEME_REVERSE=Object.fromEntries(Object.entries(AM_THEME_COLORS).map(([k,v])=>[v,k]));
function amDarkColor(value){return amMapColor(value,AM_THEME_COLORS);}
function amMapColor(value,map){if(typeof value!=='string')return value;const m=value.match(/^(#[0-9a-f]{6})([0-9a-f]{2})?$/i);return m&&map[m[1].toLowerCase()]?map[m[1].toLowerCase()]+(m[2]||''):value;}
function amThemeTree(value,map,colour=false){
 if(Array.isArray(value))return value.map(v=>amThemeTree(v,map,colour));
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,amThemeTree(v,map,/color$/i.test(k)||k==='colorway')]));
 return colour?amMapColor(value,map):value;
}
const amIsDark=()=>document.documentElement.dataset.theme==='dark';
function amChartTheme(layout,dark){
 const l=dark?amThemeTree(layout,AM_THEME_COLORS):structuredClone(layout);
 const ink=dark?'#d6e2e4':'#334b50',grid=dark?'#35464d':'#e1e6e0',line=dark?'#62767d':'#b8c5c0',surface=dark?'#1b272d':'#fffefa';
 l.paper_bgcolor=surface;l.plot_bgcolor=surface;l.font={...l.font,color:ink};l.hoverlabel={...l.hoverlabel,bgcolor:surface,bordercolor:line,font:{...l.hoverlabel?.font,color:ink}};
 const axes=[...Object.keys(l).filter(k=>/^[xy]axis\d*$/.test(k)).map(k=>l[k]),l.polar?.radialaxis,l.polar?.angularaxis].filter(Boolean);
 for(const ax of axes){ax.gridcolor=grid;ax.linecolor=line;ax.zerolinecolor=line;ax.tickcolor=line;ax.tickfont={...ax.tickfont,color:ink};}
 if(l.polar)l.polar.bgcolor=surface;
 // Common native legend typography and alignment. Keep per-chart vertical
 // positioning to leave room for axis titles, long categories and radar labels.
 if(l.legend)l.legend={...l.legend,orientation:'h',x:.5,xanchor:'center',font:{...l.legend.font,family:'system-ui, sans-serif',size:12,color:ink}};
 return l;
}
function amCellStyle(bg,fg,darkBg,darkFg='#eef4f3'){return `background:${bg};color:${fg};--am-cell-bg:${darkBg};--am-cell-fg:${darkFg}`;}
function amDarkRamp(q,end){const t=Math.min(1,Math.max(0,q));return `rgb(${[35,47,53].map((v,i)=>Math.round(v+(end[i]-v)*t)).join(',')})`;}
const amRenderedTheme=new WeakMap();
function amThemeButton(){const b=document.getElementById('themeToggle');const label=tr(amIsDark()?'Light mode':'Dark mode');b.setAttribute('aria-pressed',String(amIsDark()));b.setAttribute('aria-label',label);b.title=label;b.querySelector('span').textContent=label;}
function amRefreshVisibleThemes(){
 const dark=amIsDark();
 for(const el of document.querySelectorAll('.js-plotly-plot')){
  if(!el.getClientRects().length||!el.data?.length||!el.layout||amRenderedTheme.get(el)===dark)continue;
  const wasDark=amRenderedTheme.get(el)===true;const data=wasDark?amThemeTree(el.data,AM_THEME_REVERSE):structuredClone(el.data);
  const layout=wasDark?amThemeTree(el.layout,AM_THEME_REVERSE):structuredClone(el.layout);
  amRenderedTheme.set(el,dark);
  originalReact(el,dark?amThemeTree(data,AM_THEME_COLORS):data,amChartTheme(layout,dark),{...el._context,locale:AM_LANG}).catch(error=>console.error('Plot rendering failed',el.id,error));
 }
}
Object.assign(AM_FR,{"DISCOURSE · ANALYSIS · TRENDS":"DISCOURS · ANALYSES · TENDANCES","Language":"Langue","Hide navigation":"Masquer le menu","Show navigation":"Afficher le menu"});
// Static text and asynchronously constructed controls. Ignore Plotly's internal DOM.
localize(document.body);
if(AM_LANG==='fr'){
  const observer=new MutationObserver(records=>{for(const r of records){if(r.target.nodeType===3)localize(r.target);else for(const n of r.addedNodes)localize(n);}});
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  document.title='agorametrics.';
  document.querySelector('meta[name=description]').content='Explorer les thèmes et signaux émotionnels des discours parlementaires.';
}
// Keep both choices visible and expose the current language to assistive technology.
for(const button of document.querySelectorAll('#languageToggle button[data-lang]')){
 const selected=button.dataset.lang===AM_LANG;
 button.setAttribute('aria-pressed',String(selected));
 button.title=button.dataset.lang==='fr'?'Français':'English';
}
// Keep internal values in English; translate chart display only. Hidden plots are
// queued and rendered when their pane is opened, avoiding work on unused views.
const AM_PENDING = new Map();
const originalReact=Plotly.react.bind(Plotly),originalPurge=Plotly.purge.bind(Plotly);
if(AM_LANG==='fr')Plotly.register({moduleType:'locale',name:'fr',dictionary:{},format:{
  days:['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],shortDays:['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'],
  months:['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],shortMonths:['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],
  date:'%d/%m/%Y',decimal:',',thousands:' ',grouping:[3],currency:['',' €']
}});
function displayTrace(t){const c={...t};for(const k of ['name','x','y','theta','customdata','text','hovertext']){if(Array.isArray(c[k]))c[k]=c[k].map(v=>typeof v==='string'?tr(v):v);else if(typeof c[k]==='string')c[k]=tr(c[k]);}return c;}
function displayLayout(l){const c=structuredClone(l);for(const ax of [c.xaxis,c.yaxis,c.polar?.angularaxis])if(ax){if(typeof ax.title==='string')ax.title={text:tr(ax.title),standoff:10};else if(ax.title?.text)ax.title.text=tr(ax.title.text);if(ax.title?.text?.includes('(%)'))ax.ticksuffix='%';for(const k of ['categoryarray','ticktext'])if(ax[k])ax[k]=ax[k].map(tr);}if(c.polar&&c.dragmode===undefined)c.dragmode=false;if(AM_LANG==='fr')c.separators=', ';return c;}
function drawPlot(el,args){
  const [data,layout,config]=args;
  const onFailure=error=>{
    console.error('Plot rendering failed',el.id,error);
    if(el.isConnected){try{originalPurge(el);}catch{}const msg=document.createElement('div');msg.className='empty';msg.setAttribute('role','alert');msg.textContent=tr('Chart rendering failed. Reload the page or check the browser console.');el.replaceChildren(msg);}
    return el;
  };
  amRenderedTheme.set(el,amIsDark());
  try{return Promise.resolve(originalReact(el,amIsDark()?amThemeTree(data.map(displayTrace),AM_THEME_COLORS):data.map(displayTrace),amChartTheme(displayLayout(typeof fitNumberedRadarLayout==='function'?fitNumberedRadarLayout(el,layout):layout),amIsDark()),{...config,locale:AM_LANG})).catch(onFailure);}catch(error){return Promise.resolve(onFailure(error));}
}
Plotly.react=function(el,data,layout,config){el=typeof el==='string'?document.getElementById(el):el;if(!el?.isConnected)return Promise.resolve(el);if(!el.getClientRects().length){AM_PENDING.set(el,[data,layout,config]);return Promise.resolve(el);}AM_PENDING.delete(el);return drawPlot(el,[data,layout,config]);};
Plotly.purge=function(el){AM_PENDING.delete(typeof el==='string'?document.getElementById(el):el);return originalPurge(el);};
function flushVisiblePlots(){amRefreshVisibleThemes();for(const [el,args] of AM_PENDING){if(!el.isConnected)AM_PENDING.delete(el);else if(el.getClientRects().length){AM_PENDING.delete(el);drawPlot(el,args).catch(e=>console.error('Plot rendering failed',el.id,e));}}}
// Initial navigation is applied before the analytical scripts execute.
for(const el of document.querySelectorAll('main > section,.view-pane'))el.hidden=el.id!=='overview';

amThemeButton();
document.getElementById('themeToggle').addEventListener('click',()=>{document.documentElement.dataset.theme=amIsDark()?'light':'dark';try{localStorage.setItem('agorametrics-theme',document.documentElement.dataset.theme)}catch{}amThemeButton();amRefreshVisibleThemes();});
