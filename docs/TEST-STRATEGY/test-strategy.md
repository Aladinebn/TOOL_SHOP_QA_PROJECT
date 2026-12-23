# Stratégie de tests

**Practice Software Testing (Toolshop), Sprint 5**

| Version | Date | Statut | Plan de test associé |
|---|---|---|---|
| 1.0 | 21/11/2026 | Brouillon, à relire | v1.12 |

## 1. Objet et articulation avec le plan

Ce document décrit **comment** les tests sont conçus et répartis par couche. Il ne répète pas le plan de test.

| Sujet | Document |
|---|---|
| Périmètre, niveaux T1/T2/T3, risques, planning, environnement, données, critères d'entrée et de sortie, gestion des anomalies, métriques | `test-plan.md` |
| Couches de test, conception, techniques, critères de couverture, choix manuel ou automatisé | Ce document |
| Cas exécutables et leur documentation | Un fichier CSV et un fichier Markdown par module (exemple : `login.csv`, `login.md`) |

## 2. Principes

- **Fondé sur les risques :** l'effort suit le niveau de risque du plan ; les cas T1 passent en premier.
- **Au niveau le plus bas capable de détecter :** une règle est vérifiée dans la couche la plus basse qui peut la détecter ; l'interface ne répète pas ce que l'API couvre déjà.
- **Oracle explicite :** chaque résultat attendu cite sa source (US, Swagger ou comportement standard). Un point non spécifié est noté « à observer », jamais déduit.
- **Indépendance :** chaque cas crée ses données et ne dépend d'aucun autre cas.
- **Preuve :** tout résultat s'appuie sur une preuve ; aucun résultat n'est inscrit sans exécution.

## 3. Niveaux et couches de test

### 3.1 Niveaux ISTQB

| Niveau | Applicable | Raison |
|---|---|---|
| Composant | Non | Aucun accès au code (contrainte C1) |
| Intégration | Partiel | Seulement ce que l'API rend observable (ex. panier vers facture) |
| Système | **Oui, niveau principal** | Interface et API de bout en bout |
| Acceptation | Limité | Les AC des US servent de conditions d'acceptation, exécutées au niveau système ; pas d'acceptation par des utilisateurs |

### 3.2 Couches de test

| Couche | Objet | Outil | Ce qu'elle vérifie | Ce qu'elle ne vérifie pas |
|---|---|---|---|---|
| C0 Revue statique | US et Swagger | Revue manuelle | Ambiguïtés, contradictions, lacunes (REQ-Q) | Le comportement réel |
| C1 Contrat d'API | Schémas, types, codes | Postman | Structure des réponses, champs requis, codes documentés | Les règles métier |
| C2 API fonctionnelle et autorisations | Règles métier exposées, états, accès | Postman | Validations, calculs (facture comme oracle), transitions, accès sans jeton, avec jeton client et avec jeton admin | Le rendu et la navigation |
| C3 Interface | Parcours et rendu | Playwright, manuel pour le reste | Parcours critiques, messages affichés, redirections, validations visibles | Les règles déjà couvertes en C1 et C2 |
| C4 Manuel scripté | Cas non automatisables | Cas du fichier CSV | 2FA, connexion Google, actions d'administration, PDF, points « à observer » | Sans objet |
| C5 Exploratoire | Risques et interactions, sur l'instance with-bugs (D-21) | Chartes de 45 à 60 minutes | Enchaînements et états inattendus | Sans objet |

**Transversal :** compatibilité navigateur (suite de régression de l'interface sur Chromium, Firefox et WebKit) et affichage mobile émulé.

**Exemple de placement :** une remise se calcule en C2 (la facture renvoyée par l'API est l'oracle) ; l'interface (C3) vérifie seulement l'affichage du prix barré et du total.

### 3.3 Couches par groupe de modules

| Groupe de modules | Couches | Remarque |
|---|---|---|
| Authentification (LOGIN, REG, FORGOT, CHGPW) | C2, C3, C4, C5 | 2FA et connexion Google en C4 (D-13) |
| Catalogue et fiche produit (PROD, CAT, PDET, RENT) | C1, C2, C3 | L'interface se limite aux parcours de filtre, tri et détail |
| Panier, commande, paiement (CART, CSIGN, BILL, PAY) | C2, C3, C4 | Parcours bout en bout en C3 ; e-mails non vérifiables en C4 |
| Remises et factures (GEO, COMBO, INV) | C2, C3, C4 | Position simulée par Playwright ; PDF en C4 |
| Compte et échanges (PROF, FAV, CONT, MSG) | C2, C3 | Interface limitée |
| Administration (ADM) | C2, C4 | Interface en manuel, sur des entités créées par le test (D-05) |
| Fonctions annexes (TOTP, CHAT, LANG, PRIV) | C4, C5 | Niveau T3 |

### 3.4 Instances

| Instance | Rôle | Couches |
|---|---|---|
| Principale (https://practicesoftwaretesting.com/) | Application sous test : exécution des cas scriptés, automatisation, critères de sortie du plan | C0 à C4, transversal |
| With-bugs (https://with-bugs.practicesoftwaretesting.com/) | Exploration et rapports de défaut ; aucun cas scripté, aucun seuil de couverture | C5 |

Un défaut candidat trouvé sur with-bugs est confronté à l'instance principale (D-19) : un comportement différent confirme l'écart, un comportement identique est à qualifier avec les US. Chaque rapport de défaut indique l'instance.

**Zones d'exploration proposées [R, à valider] :** authentification, commande et paiement, API (validation et autorisations), accessibilité de base, point d'accès aux journaux annoncé par l'éditeur (chemin inconnu, à découvrir).

## 4. Conception des tests

### 4.1 Processus

1. Analyser l'exigence (AC ou opération API) et sa source ; relever les points ambigus (REQ-Q).
2. Identifier les conditions de test : règles, partitions, seuils, états, rôles.
3. Choisir la technique (4.2) et la couche (3.2).
4. Dériver les cas : préconditions, données, étapes, résultat attendu avec sa source.
5. Relire : doublons, lacunes, hypothèses cachées, sécurité d'exécution.
6. Rattacher chaque cas à l'exigence dans la matrice ; décider de l'automatisation (section 5).
7. Exécuter et consigner : résultat réel, preuve, statut.

### 4.2 Techniques

| Technique | Quand l'utiliser | Exemples du projet |
|---|---|---|
| Partitions d'équivalence | Entrées en classes valides et invalides | Identifiants invalides ; formats d'e-mail ; 5 moyens de paiement |
| Valeurs limites | Seuils numériques et longueurs | Verrouillage à 3 échecs ; quantité de 1 à 999 999 999 ; âge de 18 à 75 ans ; longueurs maximales d'adresse |
| Tables de décision | Combinaisons de conditions | Identifiants, état du compte et rôle ; remises (position, combinée, produit) |
| Transitions d'état | Objets à états | Compte (actif, verrouillé, désactivé) ; commande (5 statuts) ; message (3 ou 4 statuts, REQ-Q23) ; panier |
| Test de parcours | Enchaînements métier | Tunnel de commande : connexion, adresse, paiement, confirmation |
| Test d'autorisation par rôle | Accès protégés | Chaque opération protégée sans jeton, avec jeton client, avec jeton admin |
| Basé sur l'expérience | Zones non spécifiées | Caractères spéciaux, casse et espaces de l'e-mail, retour arrière du navigateur |

### 4.3 Critères de couverture [R, à valider]

| Élément | Critère |
|---|---|
| AC | Au moins un cas par AC |
| Opération API (T1 et T2) | Au moins un cas positif et un cas négatif (statuts documentés : 401, 404, 422, etc.) |
| Partitions | Au moins une valeur par partition valide et invalide identifiée |
| Valeurs limites | Seuil critique : valeur sous la limite, sur la limite, au-dessus ; autre seuil : la limite et la valeur juste hors limite |
| Table de décision | Chaque règle (colonne) exécutée au moins une fois |
| Transitions d'état | Toutes les transitions valides, et les transitions invalides à risque |
| Autorisation | Chaque opération protégée testée sans jeton et avec un jeton client |
| Parcours | Chaque parcours T1 exécuté bout en bout au moins une fois |

Les seuils de couverture exigés pour clore le projet (100 % des T1, au moins 90 % des T2) sont dans le plan.

## 5. Automatisation : critères de choix

| Automatiser si | Ne pas automatiser si |
|---|---|
| Le résultat attendu est spécifié | Le point est « à observer » |
| Le comportement est stable et répétable | Il dépend d'un tiers (connexion Google) |
| Les données sont créées par le test | Il exige une action humaine ou une application externe (2FA) |
| Le niveau est T1 ou T2 | Il modifie des données qui ne sont pas créées par le test |
| Une exécution en CI est utile | Le comportement est asynchrone et imprévisible (génération du PDF) |

Postman couvre C1 et C2 en priorité ; Playwright couvre C3 pour les parcours T1 et la régression T2 ; les scénarios de C3 sont écrits en Gherkin avec Cucumber, qui pilote Playwright (D-23). Les règles techniques (localisateurs, attentes, isolation) sont dans la section « Approche de test » du plan. L'automatisation cible l'instance principale ; l'URL de base est un paramètre, ce qui permettrait de lancer la suite sur with-bugs à titre de démonstration [R, à valider].

## 6. Révision de la stratégie

La stratégie est révisée, avec motif et numéro de version, quand : une nouvelle version de l'application ou de nouvelles US apparaissent ; un résultat d'exécution contredit une hypothèse (par exemple REQ-Q01) ; un outil change.

## 7. Points à valider

| ID | Décision | État |
|---|---|---|
| D-17 | Stratégie dans un document séparé. Les paragraphes « types de test » et « règles d'automatisation » du plan sont à alléger en v1.7 pour éviter les doublons : **non appliqué à ce jour** | À valider |
| D-18 | Critères de couverture de la section 4.3 | À valider |
| D-22 | Zones d'exploration (3.4) et exécution de démonstration de la suite automatisée sur with-bugs (section 5) | À valider |
