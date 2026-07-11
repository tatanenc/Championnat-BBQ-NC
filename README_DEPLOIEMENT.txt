APPLICATION CHAMPIONNAT BBQ NC — VERSION NETLIFY PRODUCTION

Cette version utilise Netlify Forms. Elle enregistre réellement les inscriptions dans le tableau de bord Netlify.

DÉPLOIEMENT
1. Décompresser ce ZIP.
2. Dans Netlify, ouvrir le projet à conserver.
3. Aller dans Deploys.
4. Glisser-déposer le DOSSIER DÉCOMPRESSÉ complet dans la zone de déploiement.
5. Attendre la publication.
6. Aller dans Forms : le formulaire "inscriptions-bbq-nc" doit apparaître.
7. Faire une inscription test depuis le site public.

NOTIFICATION EMAIL ORGANISATEUR
Dans le projet Netlify :
- ouvrir Deploys puis le bouton Notifications, ou Project configuration > Notifications ;
- ajouter une notification "Form submission";
- destinataire : tatanenc@hotmail.com ;
- formulaire : inscriptions-bbq-nc.

IMPORTANT
- Le formulaire est bien présent dans le HTML statique : Netlify peut donc le détecter au déploiement.
- Ne pas déployer uniquement index.html : déposer tout le dossier.
- Cette version enregistre les inscriptions et affiche une vraie page de confirmation.
- L'email automatique au capitaine nécessite une fonction serveur ou un service d'email séparé. La priorité urgente — ne plus perdre aucune inscription — est couverte par Netlify Forms.
