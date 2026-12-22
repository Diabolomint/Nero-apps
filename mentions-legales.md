---
layout: texte
title: Mentions légales
description: Éditeur, hébergeur et données personnelles du site de Nero.
permalink: /mentions-legales/
---
## Éditeur

Ce site est édité à titre non professionnel par un particulier, sous le nom **Nero**. Contact : {% include contact.html %}.

## Hébergeur

GitHub, Inc.<br>
88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis<br>
Téléphone : +1 877 448 4820<br>
[support.github.com](https://support.github.com)

## Données personnelles

Ce site n’utilise ni cookie, ni mesure d’audience, ni formulaire. Son hébergeur, GitHub, enregistre l’adresse IP des visiteurs pour des raisons de sécurité.

Chaque application a ses propres règles :
{% for a in site.data.applications %}
- [Règles de confidentialité de {{ a.nom }}]({{ a.slug | prepend: '/' | append: '/confidentialite/' | relative_url }}){% endfor %}

## Marques

Panoplie+ est une application non officielle, sans lien avec Ankama. DOFUS est une marque d’Ankama. Google Play et Android sont des marques de Google LLC.

La police Hanken Grotesk est distribuée sous licence SIL Open Font License.
