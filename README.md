# The Operator

Vitrine statique en français, compatible avec GitHub Pages. Le contenu du jeu et les points de la carte sont des exemples personnalisables.

## Aperçu local

Ouvrir index.html dans un navigateur, ou lancer depuis ce dossier :

    python -m http.server 8000

Puis ouvrir http://localhost:8000.

## Publication sur GitHub Pages

1. Créer un dépôt GitHub. Pour une adresse à la racine, nommer le dépôt NOMUTILISATEUR.github.io.
2. Ajouter les fichiers de ce dossier à la racine du dépôt.
3. Dans Settings > Pages, choisir Deploy from a branch, puis la branche main et le dossier / (root).
4. Après publication, le site sera disponible à https://NOMUTILISATEUR.github.io/ . Pour un dépôt de projet, l’adresse sera https://NOMUTILISATEUR.github.io/NOMDUDÉPÔT/ .

## Personnalisation

- index.html contient les textes, la navigation et le briefing.
- style.css contient les couleurs et la mise en page responsive.
- app.js contient les interactions et les données des marqueurs.
- map.svg et icon.svg contiennent la carte et le logo.

## Site en ligne

https://testcastelo2-lgtm.github.io/the-operator-site/
