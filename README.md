# Cagnotte v3.0.0 améliorée — Apple Wallet

## Installation / mise à jour sur GitHub Pages
1. Dans ta version actuelle, exporte une sauvegarde JSON dans Fichiers.
2. Décompresse cette archive et transfère les huit fichiers à la racine du **même dépôt de Cagnotte classique**, sur la branche publiée par GitHub Pages. Remplace les anciens fichiers du même nom. Ne change pas l'URL de l'application.
3. Valide (Commit changes), attends la fin du déploiement Pages, puis ouvre l'application en ligne. Ferme et relance l'icône sur l'écran d'accueil si l'ancien affichage persiste. N'efface pas les données Safari.
4. Vérifie le numéro v3.0.0 et tes opérations. Si nécessaire, importe ta sauvegarde dans Réglages.

Le suivi local ne nécessite aucun compte ni serveur. Seul l’ajout réel à Wallet nécessite un compte WalletWallet. Ne publie pas ta sauvegarde personnelle sur GitHub.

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
Pas de mise à jour obligatoire. Réglages > Vérifier la mise à jour compare la version 3.0.0 et la révision 20261231-wallet-r1 au serveur. Un workflow GitHub en attente de runner n'est pas corrigé par l'archive.

## Vérification
Tests automatisés de la logique JavaScript (DOM simulé) : migration v1/v2, montants négatifs, modification, suppression/annulation, confirmation, simulation, planning, récurrence mensuelle, sauvegarde et import, données illisibles non écrasées. Tests de syntaxe du JavaScript et du service worker. Interface Safari/iPhone, notifications réelles et cache hors ligne non vérifiés sur un appareil physique.

## Apple Wallet (optionnel)

L'aperçu vert est utilisable sans configuration. Pour ajouter une vraie carte informative (pas un moyen de paiement) :
1. Crée un compte sur https://www.walletwallet.dev/signup/ et récupère la clé API.
2. Réglages > Apple Wallet > Configurer Wallet. Colle ta clé (jamais sur GitHub ni en chat). Teste la clé, puis enregistre.
3. Crée ta carte ou rattache une carte existante grâce à son identifiant de série.
4. Appuie sur Ouvrir dans Apple Cartes et suis le bouton d'ajout sur la page du fournisseur.
5. Le solde confirmé, le nom, l'objectif et la progression sont actualisés lorsque Cagnotte est ouverte et connectée. Tu peux aussi forcer une actualisation.
6. Si la création a un résultat incertain, vérifie le tableau de bord WalletWallet avant de recréer une carte.

La version reste 3.0.0 et ne reprend pas les fonctions multi-cagnottes de la v4. Le stockage v3 est conservé. Si tu as déjà modifié des données dans la v4, elles restent sur sa clé distincte ; elles ne sont pas automatiquement réintégrées à la v3.
La clé API est enregistrée localement en clair dans un stockage distinct ; ne la partage jamais. Elle n'est ni dans le code ni dans la sauvegarde JSON. WalletWallet reçoit le résumé de la cagnotte après confirmation de création/rattachement. Le mode confidentialité local ne masque pas les informations de la carte Apple déjà installée. Les notifications de nouveau solde sont facultatives. Déconnecter n'efface pas les cartes du fournisseur ou d'Apple Cartes. Le forfait gratuit n'offre pas toutes les options de design, et l'aperçu ne correspond pas exactement à la carte native Apple.
Aucun abonnement payant n'est activé par ce code. La création et la mise à jour sont testées avec des réponses API simulées ; une clé réelle, l'accès API depuis le navigateur et Apple Cartes sur iPhone restent à vérifier.
Documentation : https://www.walletwallet.dev/docs/

Tests supplémentaires : aperçu Wallet, identifiant persistant, rattachement, mise à jour sans doublon, gestion de quota, vérification de version et service worker simulé (repli hors ligne et priorité réseau).
