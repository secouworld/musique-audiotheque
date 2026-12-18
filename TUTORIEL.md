# Tutoriel : classer et étiqueter sa musique avec MusicBrainz Picard

MusicBrainz Picard est un outil libre de catalogage des fichiers audio. Il
compare les pistes avec la base MusicBrainz et peut écrire des balises dans
vos fichiers. Il ne fournit pas de musique et n’accorde aucun droit de copie,
de conversion ou de diffusion.

**Coût :** logiciel gratuit; une connexion Internet est nécessaire pour les
recherches de métadonnées et d’empreintes.  
**Vérification des liens et licence :** 2026-12-18.

## 1. Préparer une petite copie de test

1. Télécharger Picard uniquement depuis la [page officielle](https://picard.musicbrainz.org/downloads/).
2. Installer la version proposée pour votre système en suivant les
   instructions du site.
3. Créer une copie de sauvegarde de quelques pistes que vous êtes autorisé à
   gérer. Faire les premiers essais sur ces copies, pas sur toute la
   bibliothèque.
4. Dans Picard, vérifier les options d’écriture des balises et de déplacement
   ou renommage. Laisser désactivée l’option **Clear existing tags** pour
   éviter de supprimer des informations existantes. Ne pas activer un modèle
   de déplacement ou de renommage avant de l’avoir essayé sur les copies.

Picard écrit les balises dans les fichiers lorsque vous choisissez **File >
Save**. Un changement de nom ou de dossier peut aussi être configuré :
contrôlez ces réglages avant toute sauvegarde.

## 2. Reconnaître un album

1. Ajouter un seul album de fichiers de test dans Picard.
2. Si les pistes sont déjà groupées par album, sélectionner le groupe et
   lancer **Lookup**. Si les métadonnées sont absentes ou les pistes ne sont
   pas groupées, **Scan** peut tenter une identification par empreinte
   acoustique.
3. Choisir la bonne édition dans les résultats. Comparer le nombre de pistes,
   les durées, le pays et la date de sortie; des éditions différentes peuvent
   partager le même titre.
4. Faire correspondre les fichiers aux pistes, puis comparer les valeurs
   d’origine et les nouvelles métadonnées. Corriger chaque correspondance
   incertaine avant d’enregistrer.
5. Si Picard ne trouve pas le bon album, arrêter et rechercher l’édition
   manuellement plutôt que d’accepter un résultat approximatif.

Les recherches et empreintes en ligne transmettent des requêtes aux services
MusicBrainz et, selon l’action utilisée, AcoustID. N’envoyez que les fichiers
que vous pouvez légalement et personnellement traiter; pour un usage hors
ligne, ne lancez pas **Lookup** ni **Scan**.

## 3. Enregistrer et vérifier

1. Confirmer que l’album et toutes les pistes sont correctement associés.
2. Enregistrer uniquement les copies de test avec **File > Save**.
3. Relire les balises dans un lecteur ou un outil local et vérifier que les
   fichiers sont toujours présents à l’emplacement attendu.
4. Si les balises, les illustrations ou l’emplacement ne conviennent pas,
   restaurer la copie de sauvegarde. Ne pas lancer un enregistrement par lot
   tant que le test n’est pas concluant.
5. Une fois le flux validé, traiter la bibliothèque par petits lots et garder
   une sauvegarde indépendante.

## 4. Fiche de contrôle

Utiliser [la fiche de lot audio](docs/fiche-lot-audio.md) avant un traitement
par lot. Elle permet de noter la provenance, les droits, la version de
sauvegarde et les contrôles réalisés sans publier de musique ni de données
privées.

## Sources officielles

- [Téléchargement de MusicBrainz Picard](https://picard.musicbrainz.org/downloads/) — installateurs et plateformes, consulté le 2026-12-18.
- [Présentation officielle de Picard](https://picard.musicbrainz.org/) — fonctions, formats et licence GPL-2.0-or-later, consultée le 2026-12-18.
- [Guide utilisateur : utiliser Picard](https://picard-docs.musicbrainz.org/en/latest/usage/using.html) — étapes globales, consulté le 2026-12-18.
- [Récupérer les informations d’un album](https://picard-docs.musicbrainz.org/en/latest/usage/retrieve.html) — Lookup et Scan, consulté le 2026-12-18.
- [Associer les fichiers aux pistes](https://picard-docs.musicbrainz.org/en/latest/usage/match.html) — vérification des correspondances, consultée le 2026-12-18.
- [Enregistrer les fichiers](https://picard-docs.musicbrainz.org/en/latest/usage/save.html) et [options des balises](https://picard-docs.musicbrainz.org/en/latest/config/options_tags.html) — écriture et précautions, consultées le 2026-12-18.
- [Dépôt officiel Picard](https://github.com/musicbrainz/picard) — licence GitHub GPL-2.0, contrôlée le 2026-12-18.
