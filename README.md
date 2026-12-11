# Cagnotte v2.0.1
Correctif des mises à jour obligatoires. Remplacer les dix fichiers à la racine du même dépôt GitHub. Attendre le déploiement Pages puis vérifier version.json. Ne pas supprimer les données Safari.
Le nouveau service worker renouvelle uniquement les caches applicatifs Cagnotte et tente de recharger les fenêtres existantes à son activation. Le bouton de mise à jour n'attend plus indéfiniment le service worker. Les erreurs de vérification sont affichées.
La récupération d'une ancienne installation dépend de la capacité du navigateur à récupérer le nouveau service worker. Si elle reste bloquée, fermer et rouvrir l'application en ligne après le déploiement. Ne pas désinstaller sans sauvegarde.
Les données et le format JSON restent inchangés. Tests iPhone réels nécessaires.
