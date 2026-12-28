# Cagnotte v3.0.0 (classique)

## Installation / mise à jour sur GitHub Pages
1. Dans la v2.0.0, exporte une sauvegarde JSON dans Fichiers.
2. Décompresse cette archive et transfère les huit fichiers à la racine du **même dépôt de Cagnotte classique**, sur la branche publiée par GitHub Pages. Remplace les anciens fichiers du même nom. Ne change pas l'URL de l'application.
3. Valide (Commit changes), attends la fin du déploiement Pages, puis ouvre l'application en ligne. Ferme et relance l'icône sur l'écran d'accueil si l'ancien affichage persiste. N'efface pas les données Safari.
4. Vérifie le numéro v3.0.0 et tes opérations. Si nécessaire, importe ta sauvegarde dans Réglages.

Aucun serveur, build, Node, compte supplémentaire ou abonnement requis. Ne publie pas ta sauvegarde personnelle sur GitHub.

## Nouveautés
- Révision de la progression (toujours v3.0.0) : anneau et barre à paliers synchronisés, surplus rouge en pourcentage, tableau de bord conservé.
- Tableau de bord, logo original, écran de chargement vert minimaliste d'environ 1,75 s après chargement du document, Horloge. Adaptation clair/sombre et navigation.
- Montants signés avec virgule ou point, calculs en centimes, objectif de montant nul ou positif, nom libre.
- Historique filtrable, édition, encaissement, suppression annulable (dernière suppression seulement, jusqu'à la suivante ou la fermeture du bandeau).
- Outils : graphique, provenance des revenus, simulateur d'achat, projection mensuelle et versements programmés.
- Réglages, confidentialité visuelle, centre de notifications, historique des versions.
- Sauvegarde JSON, indicateur local, cache hors ligne.

## Données
La clé v2.0.0 "cagnotte.generic.v2" reste identique ; migration du format v1 "cagnotte.independent.data" et import des sauvegardes v1 et v2. La cagnotte vierge conserve un objectif nul et aucun nom. Les nouvelles métadonnées sont ajoutées sans effacer les anciennes opérations. Aucun montant ni donnée personnelle n'est inclus dans l'archive.
Le graphique prend le solde d'ouverture v3 comme point de départ ; les dates et soldes historiques inconnus ne sont pas inventés.
Les versements mensuels nécessitent une confirmation manuelle ; ils ne changent pas le solde d'eux-mêmes. Une échéance ignorée passe au mois suivant. Les mois plus courts utilisent leur dernier jour.
La confidentialité masque visuellement les montants ; ce n'est pas le chiffrement ni une protection par code.

## Hors ligne et notifications
Après une première ouverture en ligne et activation réussie du service worker, les ressources sont disponibles hors ligne. Les données restent locales au navigateur et à l'origine web. L'installation sur l'écran d'accueil peut avoir son propre stockage selon l'appareil : conserve le même raccourci et une sauvegarde.
Les notifications sont enregistrées dans le centre intégré. Les notifications système utilisent l'autorisation iPhone et un service worker actif ; l'OS décide de leur affichage. Pas de serveur push, pas d'envoi garanti en arrière-plan lorsque l'application est fermée.
Pas de mise à jour obligatoire.

## Vérification
Tests automatisés de la logique JavaScript (DOM simulé) : migration v1/v2, montants négatifs, modification, suppression/annulation, confirmation, simulation, planning, récurrence mensuelle, sauvegarde et import, données illisibles non écrasées. Tests de syntaxe du JavaScript et du service worker. Interface Safari/iPhone, notifications réelles et cache hors ligne non vérifiés sur un appareil physique.
