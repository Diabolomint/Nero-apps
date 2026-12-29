---
layout: texte
app: family-plus
title: Règles de confidentialité de Family+
description: Les données que Family+ enregistre, pourquoi, combien de temps, et comment les supprimer.
permalink: /family-plus/confidentialite/
date_maj: true
---
Ces règles s’appliquent à l’application Android **Family+** (`fr.familyplus.app`), éditée par **{% include editeur.html %}** ({{ site.title }}), responsable du traitement des données. Contact : {% include contact.html sujet="Family+ : confidentialité" %}.

## Les données enregistrées

| Donnée | À quoi elle sert | Qui la voit |
|---|---|---|
| Le prénom ou pseudonyme que vous saisissez | Afficher les membres et l’auteur d’une modification | Les membres du groupe |
| Le nom du groupe | Reconnaître le groupe | Toute personne qui a le code du groupe |
| Le nom des compteurs et leurs totaux | Partager les compteurs | Les membres du groupe |
| L’image du groupe, si un administrateur en choisit une | Reconnaître le groupe | Toute personne qui a le code du groupe |
| L’historique : chaque clic, sa date et son auteur | Montrer qui a fait quoi et permettre d’annuler | Les membres du groupe |
| Le fuseau horaire du téléphone (par exemple Europe/Paris), si un administrateur programme une remise à zéro automatique | Remettre le compteur à zéro à minuit, heure de cet administrateur | Les membres du groupe, techniquement |
| Un identifiant anonyme créé au hasard pour votre téléphone | Reconnaître vos clics et protéger l’accès aux groupes | Les membres, techniquement ; il ne révèle pas votre identité |
| La date à laquelle vous avez rejoint un groupe | Trouver le prochain administrateur si le dernier s’en va | Les membres du groupe |

Toute personne qui a le code d’un groupe peut le rejoindre et voir son contenu. Donnez ce code comme vous donneriez une clé, et n’écrivez rien de sensible dans les noms de groupes ou de compteurs. L’usage de l’application est soumis à ses [conditions d’utilisation]({{ '/family-plus/conditions/' | relative_url }}).

L’application ne demande ni adresse e-mail, ni numéro de téléphone, ni mot de passe. Elle n’accède pas à votre position, à vos contacts ou à vos fichiers. Elle ne reçoit une photo que si vous la choisissez comme image du groupe : elle n’en garde qu’une vignette, sans le lieu de prise de vue. Elle ne contient ni publicité, ni outil de mesure d’audience.

## Les autorisations Android

- **Internet et état du réseau** : synchroniser les compteurs.
- **Notifications** : vous prévenir des changements. Vous pouvez les refuser ou les désactiver à tout moment.

## Où sont les données

Votre téléphone garde votre prénom, la liste de vos groupes avec leur image, vos réglages de notification et une copie des compteurs pour fonctionner hors ligne.

Les données partagées sont hébergées par Google, avec Firebase Authentication (identifiant anonyme) et Cloud Firestore (groupes et compteurs). Google agit comme sous-traitant. Pour assurer le service et sa sécurité, il traite aussi des données techniques comme l’adresse IP, et ce traitement peut avoir lieu hors de l’Union européenne. Voir [Confidentialité et sécurité dans Firebase](https://firebase.google.com/support/privacy?hl=fr).

Les données ne sont ni vendues, ni transmises à d’autres tiers.

## Sécurité

Les échanges sont chiffrés, et les données sont chiffrées sur les serveurs de Google. Des règles d’accès réservent les compteurs aux membres du groupe et empêchent de lister les groupes existants.

## Durée de conservation

Les données d’un groupe sont gardées tant que le groupe existe. Elles sont supprimées quand un administrateur supprime le groupe, ou quand son dernier membre le quitte. Quand vous quittez un groupe, votre prénom en est effacé. Si un administrateur vous retire du groupe, votre identifiant anonyme y est gardé pour empêcher votre retour, jusqu’à ce qu’un administrateur l’autorise ou que le groupe soit supprimé. Le code d’un groupe supprimé est conservé, sans autre donnée, pour ne jamais resservir.

Désinstaller l’application efface les données du téléphone, mais pas celles des groupes. Pour tout effacer, [supprimez vos données]({{ '/family-plus/supprimer-mes-donnees/' | relative_url }}) avant de désinstaller, ou demandez-le par e-mail.

Les e-mails reçus au contact ci-dessus servent uniquement à traiter votre demande.

## Vos droits

Le traitement est nécessaire au service que vous demandez en utilisant l’application. Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, leur limitation ou leur portabilité, en écrivant à {% include contact.html sujet="Family+ : mes données" %}. Vous recevrez une réponse sous un mois. Vous pouvez aussi adresser une réclamation à la [CNIL](https://www.cnil.fr/fr/plaintes).

## Modifications

Si ces règles changent, la nouvelle version est publiée sur cette page avec sa date.
