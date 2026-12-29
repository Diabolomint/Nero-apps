# Site de Nero Apps Studio

Site public : https://diabolomint.github.io/Nero-apps/

GitHub Pages reconstruit le site à chaque envoi sur `main`. Il n'y a rien à installer : tout se modifie depuis GitHub (ouvrir le fichier, puis l'icône crayon).

## Mettre le site en ligne (une seule fois)

*Settings* → *Pages* → *Source* : **Deploy from a branch** → branche **main**, dossier **/ (root)** → *Save*.

## Adresses à donner à Google Play

| Champ de la Play Console | Family+ | Panoplie+ |
|---|---|---|
| Site web | `…/Nero-apps/family-plus/` | `…/Nero-apps/panoplie-plus/` |
| Règles de confidentialité | `…/Nero-apps/family-plus/confidentialite/` | `…/Nero-apps/panoplie-plus/confidentialite/` |
| Conditions d’utilisation | `…/Nero-apps/family-plus/conditions/` | sans objet |
| Suppression des données | `…/Nero-apps/family-plus/supprimer-mes-donnees/` | sans objet |

`…` = `https://diabolomint.github.io`. Ne pas renommer le dépôt ensuite : ces adresses changeraient.

## Modifier le site

| Pour changer | Fichier |
|---|---|
| L'adresse e-mail, la date des règles de confidentialité | `_config.yml` |
| Le nom de l'organisation, son adresse, son SIREN, la balise de la Search Console | `_config.yml` |
| Une application (résumé, publiée ou non) | `_data/applications.yml` |
| La page d'une application | `family-plus/index.html`, `panoplie-plus/index.html` |
| Les règles de confidentialité | `*/confidentialite.md` |
| Les couleurs et la mise en page | `assets/style.css` |

Quand une application est en ligne sur Google Play, passer `publiee` à `true` dans `_data/applications.yml` : le lien apparaît partout.

## Ajouter une application

1. Ajouter son entrée dans `_data/applications.yml`.
2. Copier le dossier `panoplie-plus/` et adapter ses deux pages.
3. Créer `_includes/icone-<slug>.html` et `_includes/illustrations/<slug>.html`.
4. Ajouter ses couleurs au début de `assets/style.css`.

## Essayer sur son ordinateur

    gem install jekyll -v 3.10.0
    jekyll serve
