# Plan de test

**Practice Software Testing (Toolshop), Sprint 5**

## Contrôle du document

| Projet | Application | Version testée | Auteur | Date | Statut |
|---|---|---|---|---|---|
| Projet QA portfolio : tests manuels, UI, API et CI/CD | Toolshop : application Angular, API REST Laravel, Sprint 5 ; exécution et automatisation : https://practicesoftwaretesting.com/ ; exploration : https://with-bugs.practicesoftwaretesting.com/ | v5.0 (Sprint 5) ; Sprint 5 (with bugs) pour l'exploration, version à relever | Porteur du projet (QA) | 21/11/2026 | Brouillon, version 1.12, à relire |

**Niveaux de preuve utilisés dans tout le document :** **[V]** vérifié par observation directe ; **[D]** documenté dans une source citée, non vérifié par exécution ; **[H]** hypothèse de travail ; **[R]** recommandation, à valider.

**Langue :** document entièrement en français (D-16). Les noms d'outils, les identifiants et les messages de l'application restent tels quels.

### Historique des versions

| Version | Date | Modifications |
|---|---|---|
| 0.1 | 20/10/2026 | Collecte d'informations |
| 1.0 | 20/10/2026 | Première version complète |
| 1.1 | 20/10/2026 | US Sprint 5 et Swagger intégrés ; décisions D-01 à D-13 ; niveaux T1/T2/T3 ; risques RP2, RP10, RJ9, RJ10 ; planning de 13 semaines |
| 1.2 | 20/10/2026 | Périmètre de l'administration précisé ; D-05 révisée |
| 1.3 | 21/11/2026 | Qase retenu comme outil miroir (D-14) ; fiche d'exécution LOGIN-R01 |
| 1.4 | 21/11/2026 | D-15 non retenue : la sévérité caractérise un défaut détecté (ISTQB) |
| 1.5 | 21/11/2026 | Restructuration selon le modèle `test-plan.md` (11 sections) ; le contenu validé est conservé |
| 1.6 | 21/11/2026 | Document entièrement en français, titres du modèle traduits (D-16) |
| 1.7 | 21/11/2026 | Fiche d'exécution `LOGIN-R01.md` supprimée (doublon de `login.csv`) ; références mises à jour |
| 1.8 | 21/11/2026 | Application sous test : instance Sprint 5 (with bugs) ; D-03 révisée ; risque RJ11 et hypothèses H7 et H8 ajoutés ; comparaison avec l'instance principale proposée (D-19, à valider) |
| 1.9 | 21/11/2026 | D-19 validée ; fichier OpenAPI with-bugs lu (57 opérations, 10 groupes, contre 88 et 15 pour l'instance principale) ; RJ11 relevé à 9 ; H7 mise en doute ; D-20 proposée |
| 1.10 | 21/11/2026 | D-20 validée : une fonction décrite par une US mais absente de l'instance with-bugs est documentée comme défaut ; matrice et cas inchangés ; RJ11 et H7 révisés ; documentation de l'éditeur intégrée (voir Éléments à tester) |
| 1.11 | 21/11/2026 | D-21 validée : l'instance principale sert à l'exécution des tests et à l'automatisation, l'instance with-bugs aux tests exploratoires et aux rapports de défaut ; D-03, D-19 et D-20 révisées ; RJ11 remplacé ; documentation de la matrice et des cas rétablie sur l'instance principale |
| 1.12 | 21/11/2026 | D-23 : Cucumber (Gherkin) retenu avec Playwright pour les scénarios d'interface |

*Les dates antérieures à la version 1.3 sont à vérifier : elles ont été saisies avant la correction de la date de référence.*

## Objectifs

Ce projet utilise l'application publique Toolshop, conçue pour s'entraîner au test logiciel **[D]**, comme application sous test (AUT) pour construire un dossier QA complet. Il est mené par une seule personne, sans accès au code, et aucun défaut ne sera corrigé (contrainte C2).

| # | Objectif | Indicateur de réussite |
|---|---|---|
| O1 | Définir une stratégie de test fondée sur les risques | Plan validé, risques priorisés |
| O2 | Couvrir les parcours métier critiques en test manuel | 100 % des cas de niveau T1 exécutés |
| O3 | Automatiser les scénarios stables et à forte valeur (Playwright, TypeScript) | Suite de régression exécutée en CI |
| O4 | Tester l'API REST à partir de son Swagger (Postman) | Collection documentée, exécutable en CI |
| O5 | Produire des anomalies et des résultats d'exécution traçables | Rapports versionnés sur GitHub |

## Éléments à tester

| Élément | Description | Niveau de preuve |
|---|---|---|
| Application web (exécution et automatisation) | Toolshop v5.0 (Sprint 5) : https://practicesoftwaretesting.com/ | **[V]** : la page répond, titre « Toolshop - v5.0 » |
| Fonctionnalités | 24 user stories, 146 critères d'acceptation (AC), détail ci-dessous | **[D]** : documentées, **non confirmées par observation** |
| API REST (exécution et automatisation) | https://api.practicesoftwaretesting.com ; OpenAPI 3.2.0 « Toolshop API » 5.0.0 : 15 groupes, 88 opérations, authentification Bearer JWT ; la matrice `coverage-matrix.csv` en est issue | **[D]** : fichier lu en entier, aucune exécution |
| Navigateurs | Chromium, Firefox, WebKit via Playwright ; Chromium (Chrome) en manuel (D-06) ; tailles d'écran bureau et mobile émulé | **[R]** |
| Documentation de l'éditeur : page « Sprint 5 (with bugs) » | Plus de 90 défauts volontaires (interface, API, accessibilité) ; fonctions absentes : panier, connexion sociale, TOTP ; point d'accès aux journaux exposé | **[D]** : texte relayé par le porteur, non vérifié par Claude |
| Instance with-bugs (exploration seulement, D-21) | https://with-bugs.practicesoftwaretesting.com/ ; API https://api-with-bugs.practicesoftwaretesting.com ; fichier OpenAPI `https://api-with-bugs.practicesoftwaretesting.com/docs?api-docs.json` (OpenAPI 3.0.0 : 10 groupes, 57 opérations ; 32 opérations de l'instance principale n'ont pas d'équivalent, une est ajoutée : `GET /categories/{categoryId}`) | **[D]** : fichier lu en entier, décompte manuel ; instance non observée |

**Modules fonctionnels et niveaux (D-11).** T1 : parcours critiques, test manuel complet, automatisation de régression. T2 : test manuel complet, automatisation sélective. T3 : test manuel léger ou exploratoire, sans automatisation à ce stade.

| Module | Préfixe | AC | Niveau |
|---|---|---|---|
| Connexion | LOGIN | 10 | T1 (AC10, connexion Google : T3) |
| Inscription | REG | 6 | T1 |
| Panier | CART | 8 | T1 |
| Commande : connexion | CSIGN | 5 | T1 |
| Commande : adresse | BILL | 4 | T1 |
| Commande : paiement | PAY | 9 | T1 |
| Fiche produit | PDET | 14 | T1 |
| Remise combinée | COMBO | 4 | T1 |
| Remise géolocalisée | GEO | 4 | T1 |
| Factures | INV | 8 | T1 (AC1 à AC5), T3 (AC6 à AC8, PDF) |
| Catalogue | PROD | 13 | T2 |
| Catégorie | CAT | 2 | T2 |
| Locations | RENT | 5 | T2 |
| Profil | PROF | 4 | T2 |
| Changement de mot de passe | CHGPW | 6 | T2 |
| Mot de passe oublié | FORGOT | 4 | T2 |
| Favoris | FAV | 3 | T2 |
| Contact | CONT | 7 | T2 |
| Messages | MSG | 3 | T2 |
| Administration | ADM | 9 | T2 (AC1 et AC9 : T3) |
| Double authentification (configuration) | TOTP | 6 | T3 |
| Chat | CHAT | 6 | T3 |
| Langues | LANG | 5 | T3 |
| Confidentialité | PRIV | 1 | T3 |
| **API REST** | API-… | 88 opérations | 27 en T1, 41 en T2, 20 en T3 |

La matrice `coverage-matrix.csv` (146 AC et 88 opérations) porte l'identifiant, le niveau, le risque et les constats liés de chaque ligne.

## Périmètre

### Inclus dans le périmètre

- Tests fonctionnels manuels : les 24 modules ci-dessus selon leur niveau ; cas conçus par module avec des identifiants traçables (`LOGIN-TC-001`) ; test négatif et valeurs limites ; contrôles de base des entrées et des accès. Administration : consultation, création, modification et suppression des entités, gestion des comptes et des statuts de commande, vérification des permissions par rôle, **limitées exclusivement aux données créées par le projet QA** (D-05) ; 2FA et connexion Google en test manuel uniquement (D-13).
- Automatisation de l'interface : Playwright avec TypeScript sur les scénarios T1 et T2 stables et répétables ; suite de régression exécutée en CI.
- Tests d'API : Postman, collection importée du fichier OpenAPI, 88 opérations (T1 et T2 automatisés, T3 manuel) ; codes de statut, schémas, autorisations, valeurs limites.
- Tests de régression : sous-ensemble T1 et T2 stable, exécuté en CI sur trois navigateurs.
- Tests exploratoires : sessions chronométrées de 45 à 60 minutes avec chartes, sur l'instance with-bugs (D-21), avec rapports de défaut.
- Revue statique des exigences : revue des US et du Swagger, registre des constats REQ-Q01 à REQ-Q35.

### Hors périmètre

- Versions Sprint 1 à 4 (D-10) : lecture seule des US et des Swagger.
- Instance with-bugs : aucun cas scripté ni automatisation ; exploration seulement (D-21).
- Application mobile native (liée à la v4).
- Tests de performance et de charge : environnement public partagé.
- Sécurité approfondie (test d'intrusion) ; seuls des contrôles de base sont retenus.
- Audit d'accessibilité complet (WCAG) ; vérifications de base possibles.
- Infrastructure, code source et base de données (accès impossible, contrainte C1).
- Modification, suppression ou altération de données existantes et de comptes de démonstration partagés (contrainte C6).
- Automatisation de la 2FA et de la connexion Google (D-13).

**Points à confirmer :** les constats ouverts REQ-Q01 à REQ-Q35 ; l'exactitude des US fournies par rapport au site de documentation testsmith-io.github.io/practice-software-testing ; les fonctions observées en interface, avec leurs preuves .

## Approche de test

**Principe.** Test fondé sur les risques (ISTQB) : l'effort est proportionné au niveau de risque ; les cas de niveau T1 sont conçus et exécutés en premier. La priorité d'un cas (P1 à P3) vient du risque ; la sévérité n'est attribuée qu'à un défaut détecté.

### Types de test

| Type | Objectif | Approche | Techniques ISTQB | Automatisation |
|---|---|---|---|---|
| Revue statique des exigences | Détecter ambiguïtés, contradictions, lacunes avant la conception | Revue des US et du Swagger, registre REQ-Q | Revue informelle | Non |
| Fonctionnel | Vérifier les règles métier | Cas manuels par module, puis exécution | Partitions d'équivalence, valeurs limites, tables de décision, transitions d'état | Sélective |
| Négatif | Valider le traitement des erreurs | Cas dédiés par module | Valeurs limites, entrées invalides | Candidats ciblés |
| Exploratoire | Trouver ce que les cas scriptés ne couvrent pas | Sessions chronométrées avec chartes, sur l'instance with-bugs (D-21) | Test basé sur l'expérience | Non |
| Régression | Détecter les écarts après changement | Sous-ensemble T1 et T2 stable, en CI | Sélection basée sur le risque | Oui |
| API | Valider contrats, statuts, schémas, autorisations | Collection Postman, jeton obtenu par `POST /users/login`, schémas JSON construits sur les réponses observées | Partitions, valeurs limites, autorisations | Oui (T1 et T2, en CI) |
| Compatibilité navigateur | Détecter les écarts entre navigateurs | Suite de régression sur 3 moteurs | s.o. | Oui |
| Confirmation (nouveau test) | Vérifier la correction d'un défaut | Voir « Gestion des anomalies » | s.o. | Selon le cas |

### Règles d'automatisation

- Playwright avec TypeScript strict ; modèle d'objets de page (Page Object Model) quand il améliore la maintenabilité ; préparations de test réutilisables (fixtures). Les scénarios d'interface sont écrits en Gherkin avec Cucumber, qui pilote Playwright (D-23).
- Localisateurs par rôle ou libellé, attentes automatiques et assertions à réessai automatique, jamais de pause fixe par défaut.
- Tests indépendants et répétables ; préparation des données par API ; preuves sur échec ; aucun secret dans le code.
- Rest Assured écarté : aucun bénéfice clair par rapport à Postman.
- Remises (géolocalisée, combinée) : affichage comparé à la facture renvoyée par l'API ; position simulée par la géolocalisation de Playwright.
- Chaque test automatisé porte l'identifiant du cas dans son titre (`LOGIN-TC-002`).

### Traçabilité

Identifiants stables (AC, opérations API, cas de test) ; `coverage-matrix.csv` pour les exigences ; fichiers de cas par module avec la colonne « Exigence » ; fiche d'exécution par campagne (résultat réel, preuve, défaut) ; rapports de défaut avec l'identifiant du cas et de l'exigence. **Qase est utilisé en miroir (D-14)** : Git reste la source de vérité ; les résultats sont exportés vers le dépôt sans attendre, car l'offre gratuite limiterait l'historique (à vérifier chez l'éditeur).

### Gestion des anomalies

Un écart n'est un **défaut confirmé** que s'il est comparé à une source : US, Swagger, règle métier établie ou comportement standard indiscutable. Sinon : « à clarifier », rattaché à un identifiant REQ-Q. Une contradiction entre les US et le Swagger est consignée, pas déclarée comme défaut. Sur l'instance with-bugs, explorée seulement (D-21), des défauts sont volontaires **[D]** : cela ne change pas la qualification. Un défaut constaté sur with-bugs est confronté à l'instance principale (D-19) ; une fonction décrite par une US mais absente de with-bugs est documentée comme défaut (D-20). Chaque rapport indique l'instance.

| Sévérité (impact) | Définition |
|---|---|
| S1 Critique | Perte de fonction critique, faille de sécurité, corruption de données, aucun contournement |
| S2 Majeure | Fonction importante dégradée, contournement difficile |
| S3 Mineure | Fonction secondaire ou cas limite, contournement simple |
| S4 Cosmétique | Présentation, libellé, sans effet fonctionnel |

| Priorité (ordre de traitement) | Définition |
|---|---|
| P1 | Bloque un parcours critique ou un livrable |
| P2 | À traiter dans le cycle courant |
| P3 | À traiter si le temps le permet |

**Cycle de vie (adapté à C2, aucun défaut corrigé) :** Nouveau, puis Confirmé (ou À clarifier, Rejeté, Doublon), Documenté (défaut externe), Retesté, Toujours présent ou Non reproduit, Clos. **Test de confirmation :** à chaque campagne de régression et avant la clôture ; date et version observée obligatoires. **Rapport :** ID, titre, environnement, préconditions, étapes, résultats attendu et obtenu, sévérité, priorité, preuves, reproductibilité, cas de test lié.

### Métriques et rapports

| Métrique | Calcul | Seuil visé |
|---|---|---|
| Couverture de la matrice | Lignes couvertes par au moins un cas, par niveau et par type | 100 % des T1 |
| Avancement de l'exécution | Cas exécutés / cas prévus | Voir « Critères de sortie » |
| Taux de réussite | Réussis / exécutés | Indicatif |
| Défauts par sévérité et par module | Comptage | s.o. |
| Constats ouverts et clos | REQ-Q ouverts, qualifiés, clos | Tous qualifiés avant la clôture |
| Taux d'automatisation sélectif | Automatisés / candidats | Pas de seuil global |
| Taux d'instabilité | Tests instables / exécutés sur 10 runs | Inférieur à 5 % |
| Durée d'exécution CI | Temps total | À fixer après la première mesure |

Un court rapport après chaque phase (état, risques, décisions), plus les rapports automatiques de la CI. **Aucune métrique n'est publiée sans exécution réelle correspondante.**

## Environnement et données de test

- URL de l'application : https://practicesoftwaretesting.com/ (v5.0, exécution et automatisation) ; instance with-bugs pour l'exploration : https://with-bugs.practicesoftwaretesting.com/ (D-21)
- URL de base de l'API : https://api.practicesoftwaretesting.com ; documentation `/api/documentation` ; fichier OpenAPI `https://api.practicesoftwaretesting.com/docs?api-docs.json` ; API with-bugs pour l'exploration : https://api-with-bugs.practicesoftwaretesting.com ; le Swagger documente aussi un serveur local `http://localhost:8091` (Docker local facultatif, D-04)
- Navigateur et système : Chromium, Firefox, WebKit via Playwright ; Chromium (Chrome) en manuel (D-06) ; bureau (1280×720) et mobile émulé ; système et versions consignés dans chaque fiche d'exécution
- Comptes de test : comptes **créés par API** (`POST /users/register` puis `POST /users/login`), un compte neuf par cas ; comptes de démonstration en lecture seule (connexion uniquement) ; l'admin de démonstration sert seulement à gérer des données créées par le projet (D-05, C6)
- Données synthétiques : données fictives uniquement ; e-mails uniques ; date de naissance entre 18 et 75 ans, mot de passe de 8 caractères minimum avec majuscule, minuscule, chiffre et symbole (d'après le Swagger) ; entités créées préfixées par un identifiant de test (ex. `QA-`) vérifié avant toute modification ou suppression ; **suppression automatique des données toutes les heures** **[D]** : chaque test crée ses données, sans réutilisation entre campagnes
- Gestion des secrets : variables d'environnement et secrets GitHub ; aucun identifiant dans le dépôt ; jetons et mots de passe masqués dans les preuves

**Outils :** Playwright et TypeScript (Node.js LTS), Cucumber pour les scénarios Gherkin de l'interface, Postman avec exécution en ligne de commande, Git et GitHub, GitHub Actions, rapport HTML Playwright (Allure seulement si justifié, D-08), Qase en miroir (D-14), Docker local facultatif (D-04). **Données :** classes valides, invalides, limites, vides, caractères spéciaux et longs ; schémas JSON construits sur les réponses observées, jamais supposés ; aucune donnée personnelle réelle.

## Critères d'entrée

- Environnement et services nécessaires disponibles : application, `/status` et API accessibles.
- Exigences et critères d'acceptation suffisamment clairs : US et Swagger lus ; les points non spécifiés sont consignés « à observer » avec leur REQ-Q ; ils ne bloquent pas l'exécution.
- Données et comptes de test préparés : comptes de test neufs créés par API juste avant l'exécution ; variables d'environnement renseignées ; dossier de preuves créé.
- Cas de test et périmètre d'automatisation relus : doublons, ambiguïtés et hypothèses vérifiés ; niveaux T1 à T3 validés (D-11) ; matrice à jour ; plan validé.

## Critères de sortie

- Tests prévus exécutés ou exceptions documentées : 100 % des cas T1 exécutés ; au moins 90 % des cas T2 ; T3 au mieux ; les exceptions (par exemple LOGIN-TC-016, qui exige une instance locale) sont documentées. Instance with-bugs : sessions exploratoires prévues réalisées et défauts rapportés, sans seuil de couverture (D-21).
- Défauts critiques résolus ou formellement acceptés : l'AUT étant tierce, aucun défaut ne sera corrigé ; tous les défauts S1 et S2 sont reproductibles, documentés comme défauts externes et retestés avant la clôture.
- Résultats automatisés et échecs analysés : suite de régression verte sur 3 exécutions consécutives en CI ; taux d'instabilité inférieur à 5 % ; chaque échec analysé.
- Risques résiduels et synthèse des tests documentés : tous les écarts T1 classés (défaut confirmé, à clarifier, hors périmètre) ; tous les REQ-Q qualifiés ; livrables relus et à jour ; rapport de synthèse.

**Critères de suspension :** application indisponible plus de 1 heure pendant l'exécution ; défaut bloquant empêchant plus de 30 % des cas d'un module ; réinitialisation inattendue des données invalidant les résultats ; taux d'échec non lié à l'AUT supérieur à 20 % ; altération d'un compte de démonstration partagé.

*Justification des seuils [R] :* 100 % des T1 couvre le risque élevé ; 90 % des T2 laisse une marge réaliste ; 5 % d'instabilité tolère le réseau d'un site public sans masquer un test peu fiable ; 3 exécutions consécutives confirment la stabilité à moindre coût.

## Risques et hypothèses

**Méthode.** Probabilité (P) et impact (I) de 1 à 3 ; niveau = P × I. Impact affiché : **Élevé** de 6 à 9, **Moyen** de 3 à 4, **Faible** de 1 à 2. Estimations à réviser après exécution, pas des mesures.

| Risque | Impact | Mesure de réduction |
|---|---|---|
| RP1 : contournement d'authentification ou d'autorisation | Élevé (P2 × I3 = 6) | Tests d'accès UI et API ; écritures API sans authentification déclarée (REQ-Q22) et accès aux utilisateurs (REQ-Q28) à réévaluer |
| RP2 : calculs erronés du panier et de la commande (3 remises sans règle d'interaction) | Élevé (P3 × I3 = 9) | Tables de décision, valeurs limites, affichage comparé à la facture API (REQ-Q03) |
| RP3 : échec du tunnel de commande ou du paiement | Élevé (6) | Parcours bout en bout T1, automatisé |
| RP4 : validation insuffisante des formulaires | Élevé (P3 × I2 = 6) | Partitions, valeurs limites, cas négatifs |
| RP5 : incohérence entre UI et API | Moyen (4) | Comparaison UI et API sur les données clés |
| RP6 : filtres, recherche, tri du catalogue incorrects | Moyen (4) | Cas fonctionnels, régression automatisée |
| RP7 : écarts entre navigateurs | Moyen (4) | Exécution sur 3 moteurs |
| RP8 : défauts d'ergonomie ou d'accessibilité de base | Faible (2) | Sessions exploratoires |
| RP9 : formulaire de contact défaillant | Faible (2) | Couverture minimale |
| RP10 : faiblesse de la sécurité renforcée (verrouillage, désactivation, 2FA, champs sensibles exposés) | Élevé (P2 × I3 = 6) | Tests négatifs sur comptes créés pour les tests ; 2FA en manuel ; contrôle des champs exposés (REQ-Q28) |
| RJ1 : données partagées modifiées par d'autres utilisateurs | Élevé (P3 × I3 = 9) | Données uniques par exécution, comptes dédiés, assertions tolérantes |
| RJ2 : indisponibilité ou réinitialisation de l'environnement public | Élevé (6) | Contrôle préalable de `/status`, relance, preuves à chaque exécution |
| RJ3 : exigences partielles, ambiguës ou contradictoires | Moyen (4) | Revue des exigences, hiérarchie d'oracles (US, Swagger, standard), statut « à clarifier » |
| RJ4 : tests instables en CI | Élevé (6) | Attentes automatiques, isolation, suivi de l'instabilité |
| RJ5 : limitation de débit ou blocage | Moyen (4) | Charge modérée, fréquence de CI limitée |
| RJ6 : évolution de l'AUT en cours de projet | Moyen (4) | Constats datés et versionnés |
| RJ7 : surdimensionnement pour une seule personne (234 lignes de matrice, dont 190 en T1 et T2) | Élevé (6) | Périmètre par niveaux, livraison par modules, jalons courts |
| RJ8 : fuite d'identifiants dans le dépôt | Moyen (4) | Variables d'environnement et secrets GitHub |
| RJ9 : e-mails non vérifiables sur l'environnement public (REQ-Q12) | Élevé (P3 × I2 = 6) | Volets marqués « non vérifiables » ; Docker local facultatif (D-04) |
| RJ10 : purge horaire des données (REQ-Q14) | Élevé (P3 × I2 = 6) | Chaque test crée ses données ; aucune persistance supposée au-delà d'une heure |
| RJ11 : plus de 90 défauts volontaires sur l'instance with-bugs : charge de qualification et de rapport | Moyen (P2 × I2 = 4) | Sessions chronométrées avec chartes par zone de risque ; confrontation à l'instance principale (D-19) |

### Hypothèses

| ID | Hypothèse | Impact si fausse |
|---|---|---|
| H1 | L'environnement public est partagé entre tous les utilisateurs | Données imprévisibles |
| H2 | Les comptes de démonstration restent valides | Tests authentifiés bloqués |
| H3 | Les exigences se limitent aux US du Sprint 5 et au Swagger | Oracles incertains sur les points ouverts |
| H4 | Disponibilité d'environ 8 à 10 heures par semaine | Planning à recalibrer |
| H5 | Fait documenté : suppression automatique des données toutes les heures (PRIV-AC01) ; périmètre exact inconnu | Aucune persistance supposée |
| H6 | Les US fournies sont identiques à celles du site de documentation | Écarts non détectés |
| H7 | Les US du Sprint 5 restent la référence pour les deux instances ; with-bugs n'implémente pas toutes les fonctions (panier, connexion sociale et TOTP selon l'éditeur ; autres absences possibles d'après son fichier OpenAPI) | Aucun pour l'exécution (instance principale) ; en exploration, toute fonction absente est documentée comme défaut (D-20) |
| H8 | Les comptes de démonstration et la purge horaire existent aussi sur l'instance with-bugs (exploration) | Tests authentifiés bloqués ou données persistantes |

### Contraintes

| ID | Contrainte | Conséquence |
|---|---|---|
| C1 | AUT tierce : pas d'accès au code, à la base ni aux journaux | SQL limité ; validation via API et UI |
| C2 | Aucun défaut ne sera corrigé | Cycle de vie des anomalies adapté |
| C3 | Exigences limitées aux US et au Swagger, avec ambiguïtés | Hiérarchie d'oracles ; écart douteux ou contradiction : « à clarifier » |
| C4 | Licence du dépôt : usage d'étude, pas d'hébergement public ni de redistribution du code | Ne pas republier le code de l'AUT |
| C5 | Ressource unique, temps limité | Périmètre priorisé, automatisation sélective |
| C6 | Comptes de démonstration partagés | Ne jamais les verrouiller, désactiver, modifier ni y activer la 2FA, ni y changer le mot de passe |
| C7 | E-mails non consultables sur l'environnement public | Volets « non vérifiables » ; option Docker locale |

### Limites

Les fonctions sont documentées, non observées ; 35 constats sont ouverts ; 40 AC de niveau T1 n'ont pas d'opération API liée (les remises sont vérifiées via la facture) ; le Swagger est parfois incohérent avec lui-même ou avec les US, sa fiabilité comme oracle reste à établir par l'exécution ; la prise en charge de HTTP QUERY par les outils n'est pas vérifiée ; l'instance with-bugs, réservée à l'exploration, n'a pas encore été observée en interface ; pas de relecture indépendante réelle (une seule personne relit et décide) ; pas de performance ni de sécurité approfondie ; pas d'accès base de données.

## Rôles et planning

| Rôle | Responsabilités | Titulaire |
|---|---|---|
| Responsable des tests | Plan, risques, planning, reporting, décisions de sortie | Porteur du projet |
| Analyste de test | Conception des cas, revue de couverture, exécution manuelle, anomalies | Porteur du projet |
| Ingénieur en automatisation des tests | Playwright, collection Postman, CI | Porteur du projet |
| Assistant de rédaction et de revue | Brouillons, analyses, relecture critique ; n'exécute aucun test et ne produit aucun résultat | Assistant Claude |

Durées en semaines depuis la validation du plan (S1). **Date de début à fixer.** Estimation : environ 13 semaines, marge de 20 % recommandée.

| Activité | Responsable | Début | Fin | Statut |
|---|---|---|---|---|
| P0 : validation du plan, registre des constats, décisions | Porteur du projet | S1 | S1 | Terminé (D-01 à D-14 validées) |
| P1 : reconnaissance, matrice de couverture | Porteur du projet | S1 | S2 | Terminé, preuves de l'exploration à compléter |
| P2 : module Connexion : conception, revue, exécution | Porteur du projet | S2 | S3 | En cours : 29 cas conçus et relus, cas prêts dans `login.csv`, **non exécutés** |
| P3 : modules T1 puis T2 : conception et exécution (95 lignes en T1, 95 en T2) | Porteur du projet | S3 | S8 | Planifié |
| P4 : sessions exploratoires sur l'instance with-bugs et anomalies | Porteur du projet | S5 | S8 | Planifié |
| P5 : tests API (Postman, 68 opérations en T1 et T2) | Porteur du projet | S7 | S9 | Planifié |
| P6 : automatisation UI (Playwright) | Porteur du projet | S8 | S11 | Planifié |
| P7 : intégration CI/CD et rapports | Porteur du projet | S11 | S12 | Planifié |
| P8 : revue finale, rapport de synthèse | Porteur du projet | S12 | S13 | Planifié |

## Livrables

- Plan et stratégie de test : ce document.
- Scénarios et cas de test manuels : un fichier CSV exécutable et un fichier Markdown d'explication par module ; `test-cases/login.csv` et `login.md` livrés (v2.0).
- Suite de tests automatisés UI et API : Playwright et collection Postman (à venir).
- Preuves et rapports de défaut : dossier `evidence/` par campagne et rapports de défaut.
- Rapports d'exécution et de synthèse : colonnes d'exécution des fichiers CSV de cas et rapport de synthèse.

| # | Livrable | Format | État |
|---|---|---|---|
| L1 | Plan de test | Markdown | Version 1.12 |
| L2 | Matrice de couverture (146 AC et 88 opérations) | CSV | Livrée (v1) |
| L3 | Cas de test par module (CSV exécutable et Markdown d'explication) | CSV et Markdown | LOGIN livré (v2.0) |
| L4 | Résultats d'exécution : colonnes d'exécution des fichiers CSV de cas | CSV | Colonnes prêtes dans `login.csv`, vides |
| L5 | Chartes et comptes rendus exploratoires | Markdown | À venir |
| L6 | Rapports d'anomalies | Markdown ou tracker | À venir |
| L7 | Collection Postman, documentation, environnements | JSON | À venir |
| L8 | Suite Playwright (POM, fixtures, données) | Code | À venir |
| L9 | Workflow GitHub Actions | YAML | À venir |
| L10 | Rapports automatisés (HTML Playwright) | HTML | À venir |
| L11 | Rapport de synthèse et retour d'expérience | Markdown | À venir |
| L12 | README du dépôt | Markdown | À venir |
| L13 | Revue des exigences et registre REQ-Q01 à REQ-Q35 | Document | Livrée |

## Annexe A : Journal des décisions

| ID | Décision | Retenue | Statut |
|---|---|---|---|
| D-01 | Notation des risques (P × I, 1 à 3) | Oui | Validée |
| D-02 | Gestion des tests : Markdown et CSV dans Git | Oui ; Jira ou Xray seulement si accès gratuit | Validée |
| D-03 | Instance « with bugs » | Réservée aux tests exploratoires et aux rapports de défaut (D-21) | Révisée (v1.11) |
| D-04 | Docker local | Option facultative, activée si RJ9, RJ1 ou RJ10 bloquent | Validée |
| D-05 | Périmètre admin | Consultation, création, modification, suppression, comptes, statuts, permissions ; limités aux données créées par le projet QA | Révisée (v1.2) |
| D-06 | Navigateur manuel de référence | Chromium (Chrome) | Validée |
| D-07 | Seuils d'entrée, de sortie et de suspension | Voir ci-dessus | Validée |
| D-08 | Allure | Reporté | Validée |
| D-09 | Langue | Anglais pour le code, français pour la documentation | Validée |
| D-10 | Versions | Sprint 5 uniquement | Validée |
| D-11 | Niveaux T1, T2, T3 | Par module et par ligne de la matrice | Validée |
| D-12 | Matrice | Une seule, au niveau AC, en CSV, opérations API incluses | Validée |
| D-13 | Automatisation de la 2FA et de la connexion Google | Non, test manuel | Validée |
| D-14 | Outil de gestion en miroir | Qase ; Git reste la source de vérité | Validée |
| D-15 | Sévérité des cas de test | Rejetée : la sévérité caractérise un défaut détecté (ISTQB) | Non retenue |
| D-16 | Structure et langue du plan | Modèle `test-plan.md` en 11 sections ; document entièrement en français, titres du modèle traduits | Validée |
| D-19 | Instance principale Sprint 5 | Application sous test ; elle sert aussi à confirmer qu'un comportement vu sur with-bugs est bien un écart ; ce n'est pas un oracle, elle peut aussi avoir des défauts | Révisée (v1.11) |
| D-20 | Fonction décrite par une US mais absente de l'instance with-bugs | Les US restent des scénarios à tester ; la documentation (matrice, cas) ne change pas ; l'absence observée sur with-bugs, en exploration, est documentée comme défaut | Validée |
| D-21 | Répartition des instances | Instance principale : exécution des tests scriptés et automatisation. Instance with-bugs : tests exploratoires et rapports de défaut | Validée |
| D-23 | Cucumber avec Playwright pour les scénarios d'interface | Retenu pour la lisibilité des scénarios ; Playwright pilote le navigateur ; l'API reste testée avec Postman | Validée |

## Annexe B : Références

| Réf. | Document | Usage |
|---|---|---|
| R1 | Dépôt public testsmith-io/practice-software-testing | Contexte, comptes, environnements |
| R2 | Fichiers OpenAPI de l'instance principale et de l'instance with-bugs (lus) | Oracle des tests API (principale) ; exploration (with-bugs) |
| R3 | ISTQB Foundation Level (v4.0) | Terminologie et techniques |
| R4 | Site de documentation testsmith-io.github.io/practice-software-testing | User stories par sprint (texte fourni, à comparer) |
| R5 | `coverage-matrix.csv` | Matrice de couverture |
| R6 | Revue des exigences et registre REQ-Q | Constats REQ-Q01 à REQ-Q35 |
| R7 | `test-cases/login.csv`, `test-cases/login.md` | Cas de test exécutables et documentation du module Connexion |
| R8 | Page « Sprint 5 (with bugs) » du site de documentation, section « Differences from Sprint 5 » | Différences connues de l'instance d'exploration (texte relayé par le porteur) |
