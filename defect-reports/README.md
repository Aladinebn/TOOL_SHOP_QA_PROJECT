# Défauts

Ce dossier contient le registre des défauts et un rapport par défaut. Les définitions viennent de la section « Gestion des anomalies » du plan de test (`docs/TEST-PLAN/`) : le plan fait foi en cas d'écart.

| Fichier | Rôle |
|---|---|
| `defect-log.csv` | **Registre** : une ligne par défaut, source unique de l'état de chacun |
| `defect-report-template.md` | Modèle de rapport, à copier |
| `BUG-[MODULE]-[NNN].md` | Un rapport par défaut (exemple : `BUG-LOGIN-001.md`) |

## Règles

1. **Comparer avant de déclarer.** Un écart n'est un défaut confirmé que s'il est comparé à une source : user story, Swagger, règle métier établie ou comportement standard indiscutable. Sinon, le statut est « À clarifier » et l'écart est rattaché à un identifiant `REQ-Q`.
2. **US et Swagger en contradiction :** consigner l'écart, ne pas le déclarer défaut.
3. **Toujours indiquer l'instance** : `Principale` (exécution et automatisation) ou `With-bugs` (exploration). Un défaut trouvé sur With-bugs est confronté à l'instance principale avant confirmation.
4. **Fonction décrite par une US mais absente de With-bugs :** documentée comme défaut (décision D-20), avec la preuve de l'absence.
5. **Une anomalie par rapport.** Ne pas supposer la cause : décrire ce qui est observé.
6. **Masquer** jetons, mots de passe et données personnelles dans les preuves.

## Sévérité (impact) et priorité (ordre de traitement)

| Sévérité | Définition |
|---|---|
| S1 Critique | Perte de fonction critique, faille de sécurité, corruption de données, aucun contournement |
| S2 Majeure | Fonction importante dégradée, contournement difficile |
| S3 Mineure | Fonction secondaire ou cas limite, contournement simple |
| S4 Cosmétique | Présentation, libellé, sans effet fonctionnel |

| Priorité | Définition |
|---|---|
| P1 | Bloque un parcours critique ou un livrable |
| P2 | À traiter dans le cycle courant |
| P3 | À traiter si le temps le permet |

La sévérité se renseigne ici, dans le rapport de défaut, et non sur les cas de test.

## Cycle de vie

Aucun défaut n'est corrigé (application tierce) : le cycle est adapté.

`Nouveau` → `Confirmé` (ou `À clarifier`, `Rejeté`, `Doublon`) → `Documenté (défaut externe)` → `Retesté` → `Toujours présent` ou `Non reproduit` → `Clos`

Retest : à chaque campagne de régression et avant la clôture du projet. La date et la version observée sont obligatoires.

## Procédure

1. Constater l'écart et rassembler la preuve dans `test-evidence/`.
2. Le comparer à sa source (règle 1).
3. Ajouter une ligne dans `defect-log.csv` (colonnes ci-dessous).
4. Copier `defect-report-template.md` vers `BUG-[MODULE]-[NNN].md` et le remplir.
5. Reporter le lien du rapport et le chemin des preuves dans le registre.
6. Au retest, ajouter une ligne à l'historique du rapport et mettre à jour le statut et la date de retest.

## Colonnes du registre

| Colonne | Contenu |
|---|---|
| ID | `BUG-[MODULE]-[NNN]`, par exemple `BUG-LOGIN-001` |
| Titre | Constat en une phrase |
| Instance | `Principale` ou `With-bugs` |
| Version observée | Version ou date d'observation de l'application |
| Module | Préfixe du module (exemple : `LOGIN`) |
| Cas de test lié | Exemple : `LOGIN-TC-013` |
| Exigence liée | AC, opération API ou constat (exemple : `LOGIN-AC04`, `REQ-Q01`) |
| Sévérité, Priorité | Voir les tableaux ci-dessus |
| Statut | Voir le cycle de vie |
| Reproductibilité | `Toujours`, `Parfois (x sur y)` ou `Une fois` |
| Date de détection, Date de retest | Format AAAA-MM-JJ |
| Rapport | Chemin du fichier `BUG-…md` |
| Preuves | Chemin dans `test-evidence/` |
