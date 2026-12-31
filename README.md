# Cagnotte v4.0.0 (révision r5) — GitHub Pages

L’accueil contient un widget de suivi. Les fiches affichent les drapeaux des pays reconnus. Quand le navigateur signale une perte de connexion, l’ajout est bloqué et le formulaire reste ouvert. Une fois la connexion rétablie, touche Enregistrer. Fermer le formulaire ou recharger la page peut faire perdre une saisie non enregistrée. Les fiches existantes restent consultables.

Application web progressive autonome. Aucun compte bancaire, aucune connexion à Apple requise pour le suivi de l'épargne.

## Suivi colis

Dans Colis, touche Ajouter, puis indique le transporteur et le numéro. Les deux pays, l’expéditeur et la destination sont facultatifs. Choisis une étape pour déplier les lieux et heures à saisir. Détails du colis permet de modifier la fiche.

Suivre envoie le numéro sélectionné à 17TRACK sur demande. Le service affiche ses résultats séparément. La barre locale reste manuelle. Si le widget ne répond pas, utilise le lien externe ou le site du transporteur. Aucune notification de livraison en arrière-plan.

La liste est commune aux cagnottes de cet appareil. Elle est conservée séparément de la sauvegarde JSON. Garde tes numéros de suivi. Tests simulés, sans requête réelle au transporteur ni validation du rendu mobile.

## Installation / mise à jour
1. Dans ta version actuelle, Réglages > Exporter JSON. Garder la copie hors du navigateur.
2. Extraire ce ZIP. Dans le dépôt GitHub Pages existant, branche main, utiliser Add file > Upload files. Envoyer les fichiers extraits (pas le ZIP lui-même), puis Commit changes. Ne pas changer le domaine ni le chemin. Les anciens app.js et style.css ne sont plus nécessaires : index.html contient l'application entière.
3. Dans Actions, attendre la coche verte du dernier déploiement. Un workflow en attente de runner est un problème de disponibilité GitHub, non corrigé par ce ZIP : ne pas multiplier les commits pendant l'attente. Ouvrir la cagnotte en ligne, puis fermer et rouvrir l'application sur l'écran d'accueil. Vérifier v4.0.0 (révision r5) dans Réglages et les montants.
4. Dans Réglages, Vérifier la mise à jour compare la version et la révision publiées. La révision attendue est 20261231-colis-r5. Si nécessaire, importer la sauvegarde. Ne pas supprimer l'application ni effacer les données Safari avant d'avoir vérifié la migration.

Les anciennes clés de stockage sont conservées; les nouvelles écritures utilisent un coffre v4 distinct. Revenir à la v3 ne reflète donc pas les modifications effectuées en v4.
Le stockage local dépend du navigateur et de l'origine; une réinstallation ou un effacement peut le supprimer. Faire régulièrement un export JSON.

## Fonctionnalités
- Design vert, anneau et 4 paliers, surplus rouge, opérations négatives et ventes en attente.
- Plusieurs cagnottes, archives réactivables (encore consultables et modifiables), transferts internes à deux écritures, annulables ensemble.
- Corbeille par cagnotte et restauration, catégories personnalisées, bilan mensuel/annuel/global sans transferts, export CSV et sauvegarde JSON.
- Suivi historique de solde, objectifs, versements programmés à confirmer, notifications locales à l'action (pas d'alarme garantie si l'app est fermée), thème automatique, mode confidentialité.
- Mode hors ligne après chargement et mise en cache initiale; démarrage prévu 1,75 s. Aucune mise à jour obligatoire.
- Aperçu Wallet dynamique, dans Réglages. Carte d'information, pas de paiement.

## WalletWallet (gratuit)
1. Créer un compte sur https://www.walletwallet.dev/signup/ et récupérer la clé API (ww_live_…).
2. Ouvrir Cagnotte > Réglages > Apple Wallet > Configurer Wallet.
3. Coller la clé dans ce formulaire (jamais sur GitHub ni en chat). Tester la clé, puis enregistrer.
4. Appuyer sur Créer ma carte et accepter l'envoi du nom, solde confirmé, objectif, progression et statut. Ensuite Ouvrir dans Apple Cartes et suivre le bouton d'ajout de WalletWallet.
5. Les changements sont envoyés lorsque l'app est ouverte et connectée. Le bouton Actualiser ma carte permet un essai manuel. Aucune nouvelle carte n'est créée à chaque modification.
6. Pour rattacher une carte existante, choisir Rattacher une carte existante et saisir son serialNumber depuis le tableau de bord.
7. Si un envoi est incertain, consulter le tableau de bord WalletWallet avant de réessayer la création. Si la connexion API directe est bloquée par le navigateur, un relais HTTPS privé pourra être nécessaire. Pas de serveur personnel requis si l'accès API direct fonctionne.

La clé est stockée en clair dans le stockage local du navigateur pour l'usage personnel sur un appareil de confiance. Elle n'est ni dans le code public, ni dans l'export JSON. Elle autorise l'accès à toutes les cartes du compte WalletWallet : ne pas la partager, et la renouveler en cas de fuite. Le lien d'installation doit rester privé. Les données de la carte sont conservées par WalletWallet. Le mode confidentialité de Cagnotte n'efface pas les montants visibles dans Apple Cartes. Déconnecter supprime la clé et les liens de cet appareil, mais ne révoque pas les cartes déjà installées. Gérer les cartes dans le tableau de bord WalletWallet puis les supprimer dans Cartes si besoin.

Selon la documentation WalletWallet, le plan gratuit permet 1 000 créations et mises à jour par mois. Le logo personnalisé, les images et la couleur hexadécimale sont payants, donc seuls les champs gratuits et le thème vert prédéfini sont utilisés. L'aperçu local reste fidèle à la maquette, tandis qu'Apple impose son rendu natif. Aucun abonnement ni paiement n'est déclenché par le code. L'option de notification du nouveau solde est désactivée par défaut pour éviter de l'afficher sur l'écran verrouillé.

Sources : https://www.walletwallet.dev/docs/ ; https://www.walletwallet.dev/llms.txt

## Vérifications
Tests locaux de logique JavaScript : migration v1–v3, montants, progressions, édition, corbeille, import, transferts, rechargement, aperçu.
Tests HTTP simulés : création, actualisation, absence de doublons, gestion du quota, conservation de l’identifiant. Pas de clé réelle, de test API authentifié ni de validation sur iPhone réel.

Tests unitaires simulés supplémentaires : rattachement GET puis PUT, refus des transferts incomplets, protection contre écrasement par une autre fenêtre, cache isolé par chemin GitHub Pages, priorité réseau, repli hors ligne, vérification de version non mise en cache. Pas de test de rendu Safari réel.
