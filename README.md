# Cagnotte v4.0.0 — GitHub Pages

Application web progressive autonome. Aucun compte bancaire, aucune connexion à Apple requise pour le suivi de l'épargne.

## Installation / mise à jour
1. Dans la v3, Réglages > Exporter JSON. Garder la copie hors du navigateur.
2. Extraire ce ZIP. Remplacer les fichiers de la racine du dépôt GitHub Pages existant par ceux de ce dossier. Ne pas changer le domaine ni le chemin.
3. Attendre la publication GitHub Pages. Ouvrir la cagnotte en ligne, puis fermer et rouvrir l'application sur l'écran d'accueil. Vérifier v4.0.0 dans Réglages et les montants.
4. Si nécessaire, importer la sauvegarde v3. Ne pas supprimer l'application ni effacer les données Safari avant d'avoir vérifié la migration.

Les anciennes clés de stockage sont conservées; les nouvelles écritures utilisent un coffre v4 distinct. Revenir à la v3 ne reflète donc pas les modifications effectuées en v4.
Le stockage local dépend du navigateur et de l'origine; une réinstallation ou un effacement peut le supprimer. Faire régulièrement un export JSON.

## Fonctionnalités
- Design vert, anneau et 4 paliers, surplus rouge, opérations négatives et ventes en attente.
- Plusieurs cagnottes, archives réactivables (encore consultables et modifiables), transferts internes à deux écritures, annulables ensemble.
- Corbeille par cagnotte et restauration, catégories personnalisées, bilan mensuel/annuel/global sans transferts, export CSV et sauvegarde JSON.
- Suivi historique de solde, objectifs, versements programmés à confirmer, notifications locales à l'action (pas d'alarme garantie si l'app est fermée), thème automatique, mode confidentialité.
- Mode hors ligne après chargement et mise en cache initiale; démarrage prévu 1,75 s. Aucune mise à jour obligatoire.
- Aperçu Wallet dynamique, dans Réglages. Carte d'information, pas de paiement.

## Wallet
Le ZIP web ne contient aucun certificat ni clé. En l'état, l'aperçu fonctionne; l'ajout à Apple Cartes et l'actualisation réelle nécessitent le serveur complémentaire HTTPS et un certificat Pass Type ID Apple valide.
Installer le serveur séparément, puis saisir son URL et sa clé secrète dans Réglages > Apple Wallet. La carte transmet uniquement le nom, le solde confirmé, l'objectif, l'état archivé et son identifiant. Le serveur stocke ces données. La clé de connexion est enregistrée localement dans le navigateur, et n'est pas incluse dans l'export.
L'envoi se fait lors des changements lorsque l'application est ouverte et connectée, ou manuellement. En cas de panne, réessayer une fois en ligne. L'interface Apple Wallet impose sa mise en page : la barre graphique de l'aperçu local n'est pas garantie sur la vraie carte. Désactiver la connexion n'enlève pas une carte existante de Wallet; il faut la supprimer dans Cartes.
Ne jamais déposer les certificats privés ni la clé d'accès sur GitHub Pages.

Sources Apple : https://developer.apple.com/help/account/capabilities/create-wallet-identifiers-and-certificates/
https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes

## Vérifications
Tests locaux de logique JavaScript : migration v1–v3, montants, progressions, édition, corbeille, import, transferts, rechargement, aperçu.
Pas de validation sur iPhone réel ni de carte Apple signée avec un certificat Apple; la mise en service nécessitera ces essais.
