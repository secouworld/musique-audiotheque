# Contrôler un lot audio avant classement

`examples/controle-lot/` prépare un inventaire local avant de modifier des balises avec MusicBrainz Picard ou un autre outil. Il ne traite pas de fichiers audio et n’en lit ni n’envoie le contenu.

## Utilisation

1. Ouvrir `examples/controle-lot/index.html` dans un navigateur moderne, ou depuis la racine du dépôt lancer `python src/main.py`.
2. Visiter `http://127.0.0.1:8000/examples/controle-lot/` si le serveur local est utilisé; il n’écoute que sur l’interface de boucle locale.
3. Sélectionner des fichiers appartenant à l’utilisateur. Le navigateur expose leur nom et leur taille; l’extension affichée est seulement indicative.
4. Vérifier soi-même l’existence d’une sauvegarde indépendante et les droits des fichiers avant toute modification ou diffusion, puis cocher les confirmations correspondantes.
5. Exporter le rapport CSV local pour conserver la checklist si souhaité. Les valeurs ressemblant à des formules sont neutralisées.

La liste reste en mémoire et sera perdue à l’actualisation ou à la fermeture. L’outil ne prouve pas qu’une sauvegarde ou autorisation existe; les cases ne sont que des confirmations saisies par l’utilisateur.

## Étape suivante avec MusicBrainz Picard

Télécharger Picard uniquement depuis la [page officielle](https://picard.musicbrainz.org/downloads/), consulter son [guide utilisateur officiel](https://picard-docs.musicbrainz.org/en/latest/usage/using.html), faire une copie de sauvegarde et vérifier manuellement les correspondances avant d’enregistrer des balises. Les recherches de métadonnées nécessitent un accès réseau; les fichiers, illustrations et droits restent distincts. Voir [`TUTORIEL.md`](../TUTORIEL.md) et [`RESSOURCES.md`](../RESSOURCES.md).

## Vérification

Depuis la racine du dépôt : `node --test tests/batch.test.cjs` et `python src/main.py --help`.
