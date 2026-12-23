# Cas de test — Module Connexion (LOGIN) : documentation

**Version :** 2.3 · **Date :** 21/11/2026 · **Projet :** Practice Software Testing (Sprint 5) · **Plan de test :** v1.12 · **Cas de test :** `login.csv`

Les 29 cas de test sont dans **`login.csv`**, source unique, avec les colonnes d'exécution. Ce document explique ce que le CSV ne contient pas : colonnes, conventions, préconditions, règles de sécurité, synthèse de conception, points à observer. Les résultats attendus viennent des US du Sprint 5 **[D]** et du Swagger **[D]**. Quand une règle n'est pas spécifiée, le résultat attendu indique « à observer » : le comportement réel est consigné, puis qualifié (conforme, « à clarifier » ou défaut) avec la hiérarchie d'oracles du plan (US, Swagger, comportement standard).

## 1. Périmètre et sources

| Élément | Contenu |
|---|---|
| Exigences couvertes | LOGIN-AC01 à LOGIN-AC10 (US « User Login ») |
| Opérations API couvertes | API-USER-03 (`POST /users/login`), API-USER-06 (`GET /users/me`, comme contrôle), API-USER-07 (`GET /users/logout`), API-USER-08 (`GET /users/refresh`) |
| Constats liés | REQ-Q01, REQ-Q13, REQ-Q17, REQ-Q20, REQ-Q29 |
| Instance d'exécution | Instance principale https://practicesoftwaretesting.com/ ; l'instance with-bugs est réservée à l'exploration (D-21) |
| Hors périmètre | Création de compte (module REG), mot de passe oublié (FORGOT), configuration de la 2FA (TOTP) |

## 2. Colonnes du CSV et saisie des résultats

| Colonne | Contenu |
|---|---|
| ID, Titre | Identifiant `LOGIN-TC-nnn` et scénario |
| Exigence | AC, opération API ou risque couverts |
| Priorité, Type, Automatisation | Voir section 3 |
| Préconditions, Données | Codes et variables définis en section 4 |
| Étapes | Une étape par ligne, numérotée |
| Résultat attendu | « à observer » : point non spécifié, à consigner sans jugement |
| Preuve à joindre | Preuve à produire. Nom du fichier : `evidence/<ID du cas>_<n°>.png` (ou `.json` pour Postman) ; jetons et mots de passe masqués |
| Date d'exécution, Testeur, Résultat réel, Statut, Bug, ID Qase | À remplir à l'exécution. **Résultat réel** : texte exact observé (messages copiés, statuts HTTP), jamais un résumé |

| Statut | Quand l'utiliser |
|---|---|
| Non exécuté | État initial |
| Réussi | Le comportement observé correspond à un résultat attendu spécifié |
| Échoué | Écart avec un résultat attendu spécifié ; un rapport de défaut est créé |
| À clarifier | Point non spécifié ou contradiction entre sources ; consigner le REQ-Q concerné dans « Résultat réel » |
| Bloqué | Cas impossible à exécuter (cause à noter) |
| Non applicable | Cas non concerné par l'environnement |

Un écart sur un point non spécifié n'est jamais classé « Échoué ».

## 3. Conventions

| Sujet | Règle |
|---|---|
| Priorité | P1 (critique), P2 (important), P3 (secondaire), selon le risque du plan (RP1, RP10) : importance du test et ordre d'exécution |
| Sévérité | Non portée par les cas : elle caractérise un défaut détecté (ISTQB) et se renseigne dans son rapport (échelle S1 à S4 du plan) |
| Type | Positive, Negative, Boundary, Regression |
| Automatisation | **Candidat** : stable et répétable ; **Non adapté** : raison indiquée dans la colonne |
| Correspondance Qase (D-14), à confirmer à la configuration | P1 High, P2 Medium, P3 Low ; sévérité non renseignée |
| Secrets | Les identifiants viennent de variables d'environnement, jamais écrits dans le dépôt |

## 4. Préconditions communes et variables

| Code | Précondition |
|---|---|
| P-ENV | Application et API (instance principale) accessibles, `/status` de l'API si disponible |
| P-USER | **Compte de test neuf**, créé par API (`POST /users/register`) avec un e-mail unique, une date de naissance valide et un mot de passe conforme. Un compte par cas (voir section 6) |
| P-DEMO | Comptes de démonstration (client, admin) lus depuis les variables d'environnement. Le compte admin peut gérer uniquement les données créées par le projet de test ; les comptes de démonstration et les données partagées restent strictement préservés (D-05) |
| P-TOTP | Compte de test neuf avec la 2FA activée depuis son profil, application d'authentification disponible. Jamais sur les comptes de démonstration |

| Variable | Description |
|---|---|
| `TU_EMAIL`, `TU_PWD` | E-mail unique et mot de passe valide du compte de test |
| `BAD_PWD` | Mot de passe différent de `TU_PWD` |
| `UNKNOWN_EMAIL` | E-mail jamais enregistré |
| `DEMO_ADMIN_EMAIL`, `DEMO_ADMIN_PWD` | Compte admin de démonstration (variables d'environnement) |

## 5. Règles de sécurité d'exécution

1. **Chaque échec de connexion compte pour le verrouillage** (REQ-Q01). Hors des cas LOGIN-TC-012 à 016, ne jamais dépasser 2 échecs sur un même compte : un compte neuf par cas. Les codes TOTP erronés (LOGIN-TC-021 et 022) pourraient compter eux aussi : au plus 2 codes erronés par compte, un compte neuf par jeu de données (à observer, voir section 10).
2. **Ne jamais échouer, verrouiller, désactiver ni modifier un compte de démonstration** (contrainte C6 du plan).
3. Les cas sur la désactivation et la 2FA n'utilisent que des comptes créés par le test.
4. Les données sont supprimées automatiquement toutes les heures (REQ-Q14) : créer les comptes juste avant l'exécution.
5. LOGIN-TC-016 ne s'exécute que sur une instance locale (D-04) : il n'est pas exécutable sur l'environnement public.

## 6. Préparation avant l'exécution

À faire une fois, dans cet ordre, avant le premier cas.

### 6.1 Environnement et outils

1. Vérifier que l'application (https://practicesoftwaretesting.com/) et l'API (https://api.practicesoftwaretesting.com) répondent ; consulter `/status` de l'API si disponible.
2. Définir les variables dans un fichier d'environnement local non versionné ou dans les secrets de Postman :

| Variable | Contenu |
|---|---|
| `UI_URL`, `API_URL` | URL de l'application et de l'API (instance principale) |
| `TU_PWD` | Mot de passe de test choisi par vous, jamais écrit dans le dépôt ; conforme à la politique d'inscription (8 caractères minimum, majuscule, minuscule, chiffre, symbole, d'après le Swagger) |
| `BAD_PWD` | Autre mot de passe, différent de `TU_PWD` |
| `UNKNOWN_EMAIL` | E-mail jamais enregistré, par exemple `qa-inconnu-<horodatage>@example.test` |
| `DEMO_ADMIN_EMAIL`, `DEMO_ADMIN_PWD` | Compte admin de démonstration, repris de la documentation publique de l'éditeur |

`TU_EMAIL` est propre à chaque cas (voir 6.3).

3. Postman : importer le fichier OpenAPI (`https://api.practicesoftwaretesting.com/docs?api-docs.json`), créer l'environnement « principale » avec ces variables, déclarer mots de passe et jetons comme secrets.
4. Créer le dossier de preuves `evidence/`. Fichiers nommés `<ID du cas>_<n°>.png` ou `.json` ; jetons et mots de passe masqués.
5. Qase (D-14) : créer le projet et une exécution de test pour le module, y saisir ou importer les 29 cas (vérifier l'association des colonnes), puis reporter l'ID Qase dans le CSV. Git reste la source de vérité.

### 6.2 Vérifications préalables

6. **Compte admin de démonstration :** une seule tentative de connexion. En cas d'échec, ne pas insister : chaque échec compte pour le verrouillage. Noter le résultat (hypothèse H2 du plan).
7. **Présence des fonctions utilisées par le module**, sans modifier aucune donnée : bouton « Sign in with Google » sur la page de connexion ; section de configuration de la 2FA dans le profil d'un compte de test ; bascule « Enabled » dans l'édition d'un utilisateur côté admin. Une fonction absente est un écart à l'US : exécuter le cas jusqu'au constat d'absence, avec preuve, le documenter comme défaut et ne pas préparer les comptes qui en dépendent (2FA).
8. **Durée de vie des comptes :** les données sont supprimées automatiquement toutes les heures (PRIV-AC01, REQ-Q14). Créer un compte, noter l'heure et vérifier sa durée réelle ; créer les comptes par lot juste avant l'exécution et les recréer si nécessaire.

### 6.3 Création des comptes de test

9. Créer un compte neuf par cas (règle de sécurité 1) avec `POST /users/register`. Champs du schéma de l'API : `first_name`, `last_name`, `address` (rue, numéro, ville, état, pays, code postal), `phone`, `dob` (AAAA-MM-JJ), `email`, `password` ; obligatoires : prénom, nom, e-mail, mot de passe. Règles documentées : prénom 40 et nom 20 caractères au maximum, date de naissance entre 18 et 75 ans, mot de passe de 8 caractères minimum avec majuscule, minuscule, chiffre et symbole. Exemple, valeurs fictives :

```json
{
  "first_name": "QA", "last_name": "Login",
  "address": { "street": "QA Street 1", "house_number": "1", "city": "QA City",
               "state": "QA State", "country": "Country", "postal_code": "1000" },
  "phone": "0000000000", "dob": "1990-01-01",
  "email": "qa-login-<ID du cas>-<horodatage>@example.test", "password": "<TU_PWD>"
}
```

Si la création est refusée, ajuster les valeurs d'après le message et consigner la règle observée (REQ-Q06).

10. **Ne pas se connecter avec un compte avant l'exécution de son cas**, pour ne pas fausser les compteurs d'échecs (cas 012 à 015). Contrôler la création par la réponse de `POST /users/register` seulement.
11. Noter dans « Résultat réel » l'e-mail du compte utilisé, jamais son mot de passe.

| Cas | Comptes à créer | Remarque |
|---|---|---|
| 002, 004, 005, 008, 010 | 1 par cas | |
| 012, 013, 014, 015 | 1 par cas | Aucune connexion avant le cas |
| 017, 018 | 1 par cas | Désactivés ensuite par l'admin de démonstration, ce compte seulement (D-05) |
| 026, 027, 028, 029 | 1 par cas | Jeton obtenu au début du cas |
| 007 | Jusqu'à 4, un par jeu (a à d) | |
| 009 | 2, un par jeu | |
| 024 | 1 | Pour obtenir un jeton valide à altérer (jeu c) |
| 019, 020, 021 | 1 par cas, 2FA activée | Seulement si la 2FA existe (étape 7) |
| 022 | 4, 2FA activée | Idem |
| 001, 003, 006, 011, 025 | Aucun | 003 : admin de démonstration ; 006 : e-mail inconnu |
| 016 | Compte admin d'une instance locale | Non exécutable sur l'instance publique |
| 023 | Compte Google dédié aux tests | |

Total : **22 comptes de test** hors 2FA, et 7 avec 2FA si cette fonction existe.

### 6.4 Prêt à exécuter

- [ ] Variables définies et environnement Postman prêt
- [ ] Dossier `evidence/` créé
- [ ] Exécution de test créée dans Qase
- [ ] Vérifications 6 à 8 faites et notées
- [ ] Comptes créés, juste avant le premier cas, un par cas

## 7. Table de décision (synthèse des résultats attendus)

| Identifiants | État du compte | Rôle | Résultat attendu | Cas |
|---|---|---|---|---|
| Valides | Actif, sans TOTP | Client | Connecté, `/account` | LOGIN-TC-002 |
| Valides | Actif, sans TOTP | Admin | Connecté, `/admin/dashboard` | LOGIN-TC-003 |
| Valides | Actif, TOTP activé | Client | Code à 6 chiffres demandé | LOGIN-TC-019 |
| Valides + code valide | Actif, TOTP activé | Client | Connecté | LOGIN-TC-020 |
| Valides + code invalide | Actif, TOTP activé | Client | « Invalid TOTP » | LOGIN-TC-021 |
| Invalides | Actif | Client | « Invalid email or password » | LOGIN-TC-005, 006 |
| Valides | Désactivé | Client | « Account disabled. » | LOGIN-TC-017 |
| Valides, après 3 échecs consécutifs | Verrouillé | Client | Message « Account locked, too many failed attempts. Please contact the administrator. » dans l'interface ; HTTP 423 attendu pour l'appel API suivant | LOGIN-TC-013, 014 |
| Invalides, nombreux échecs | Actif | Admin | Jamais verrouillé | LOGIN-TC-016 |

## 8. Traçabilité exigence vers cas

| Exigence | Cas | Remarque |
|---|---|---|
| LOGIN-AC01 | 001 | |
| LOGIN-AC02 | 002, 003, 004, 026 | |
| LOGIN-AC03 | 005, 006, 007, 008, 009, 010, 011 | Messages des entrées vides à observer |
| LOGIN-AC04 | 012, 013, 014, 015 | REQ-Q01 |
| LOGIN-AC05 | 016 | Instance locale seulement |
| LOGIN-AC06 | 017, 018 | |
| LOGIN-AC07 | 019, 022 | Manuel |
| LOGIN-AC08 | 020 | Manuel |
| LOGIN-AC09 | 021, 022 | Manuel |
| LOGIN-AC10 | 023 | Manuel |
| API-USER-03 | 004, 010, 011, 014 | |
| API-USER-06 | 004, 024 | Utilisé comme contrôle |
| API-USER-07 | 027 | Sans US |
| API-USER-08 | 028 | Sans US |

## 9. Synthèse de conception

| Mesure | Valeur |
|---|---|
| Cas de test | 29 |
| Priorité P1 / P2 / P3 | 17 / 10 / 2 |
| Candidats à l'automatisation | 21 |
| Non adaptés à l'automatisation | 8 (2FA ×4, Google, désactivation ×2, admin sur instance locale) |
| Cas exécutables sur l'environnement public | 28 |

## 10. Points à observer à l'exécution

| Sujet | À consigner | Constat |
|---|---|---|
| Verrouillage | Message et statut HTTP de la 3e tentative ; remise à zéro du compteur ; durée du verrouillage | REQ-Q01 |
| Verrouillage et TOTP | Les codes TOTP erronés comptent-ils dans les échecs consécutifs ? (limiter à 2 codes erronés par compte de test) | REQ-Q01 ; REQ-Q13 |
| Codes de statut de l'API de connexion | Statut en cas d'échec, de corps invalide, d'identifiants absents | REQ-Q29 |
| Entrées vides ou mal formées | Validation côté client ou message serveur | REQ-Q29 |
| Compte désactivé pendant une session ouverte | La session est-elle coupée ? (idée exploratoire, non convertie en cas) | REQ-Q17 |
| Jeton | Durée de vie réelle de `expires_in` (exemple du spec : 120, unité non précisée) ; validité de l'ancien jeton après rafraîchissement | REQ-Q20 |

## 11. Idées pour une session exploratoire (non converties en cas)

- Connexion simultanée du même compte dans deux navigateurs, puis déconnexion dans l'un.
- Expiration du jeton en cours de navigation (action après l'expiration).
- Connexion pendant la phase de verrouillage avec un autre compte du même navigateur.
- Redirection après connexion quand on arrive depuis une page protégée.
- Casse et espaces autour de l'e-mail (ex. majuscules, espace en début ou en fin) : accepté, normalisé ou refusé ? Non spécifié.

## 12. Historique de la revue

| Version | Date | Rédaction | Relecture |
|---|---|---|---|
| 1.0 | 20/10/2026 | Assistant Claude : 29 cas initiaux | — |
| 1.1 | 15/11/2026 | Porteur du projet : précisions de formulation et de données | Porteur du projet |
| 1.2 | 17/11/2026 | Assistant Claude, sur décisions du porteur (F1 à F7 ci-dessous) | Porteur du projet |
| 1.3 | 21/11/2026 | Assistant Claude, sur demande du porteur (F8 ci-dessous) | Porteur du projet |
| 1.4 | 21/11/2026 | Assistant Claude, sur décision du porteur (F9 ci-dessous) | Porteur du projet |
| 2.0 | 21/11/2026 | Assistant Claude, sur demande du porteur : version finale. Les cas passent dans `login.csv` ; ce document garde les explications | Porteur du projet (module déclaré vérifié) |
| 2.1 | 21/11/2026 | Assistant Claude, sur demande du porteur : section « Préparation avant l'exécution » ajoutée ; précondition P-USER ajoutée au cas 024 dans `login.csv` | Porteur du projet |
| 2.2 | 21/11/2026 | Assistant Claude, sur décision du porteur (D-21) : les cas s'exécutent sur l'instance principale ; section 6 rétablie sur ses URL et son schéma d'inscription | Porteur du projet |
| 2.3 | 21/11/2026 | Assistant Claude, sur demande du porteur : LOGIN-TC-008 clarifié dans `login.csv` (casse inversée, étapes et résultat attendu précisés) | Porteur du projet |

| Réf. | Cas ou section | Constat | Décision du porteur | Suite |
|---|---|---|---|---|
| F1 | LOGIN-TC-013, section D, section 7 | Le message de verrouillage était présenté comme connu après la 3e tentative ; l'US AC4 le place à la tentative suivante | Preuve : texte de l'US AC4 | Aligné sur l'US ; la 3e tentative reste « à observer » |
| F2 | LOGIN-TC-025 | La redirection vers la connexion n'est pas spécifiée par les US | Comportement testé par le porteur | Attendu conservé, source notée « observation du porteur » ; preuve à joindre ; un écart à l'exécution sera « à clarifier » |
| F3 | LOGIN-TC-001, LOGIN-TC-002 | L'état du bouton de validation et « informations du compte affichées » ne sont pas des exigences | Éliminées | Retirées |
| F4 | Section 9 | Historique à reformuler ; le porteur est aussi le relecteur | Reformulation | Fait, avec rôles distincts rédaction et relecture |
| F5 | LOGIN-TC-018 | Dépendance à LOGIN-TC-017 et à un compte encore présent (purge horaire, REQ-Q14) | Rendre le cas autonome | Compte neuf, désactivation, réactivation, connexion |
| F6 | Règle d'exécution 1, section 7 | Effet des codes TOTP erronés sur le verrouillage non traité | Ajouter | Ajouté |
| F7 | Section 8 | Casse et espaces de l'e-mail non spécifiés | Ajouter | Ajouté aux idées d'exploration |
| F8 | Tous les cas | La sévérité de chaque cas n'était pas indiquée | Ajouter | Colonne « Sév. » ajoutée en v1.3 (retirée en v1.4, voir F9) |
| F9 | Tous les cas, plan (D-15) | La sévérité caractérise un défaut détecté (ISTQB), pas un cas de test | Retirer la colonne ; D-15 non retenue | Colonne supprimée en v1.4 ; la sévérité figure dans le rapport de défaut |

Les sections citées dans les constats F1 à F9 sont celles des versions 1.x.

**Limites de la revue.** Une seule personne a relu les cas et c'est aussi la personne qui décide ; aucune relecture indépendante n'a eu lieu. Aucun cas n'a été exécuté : cette revue valide la conception documentaire, pas le comportement réel de l'application.
