# Montpellier en 3D

[Visiter Montpellier sur GitHub Pages](https://rousseaddict.github.io/Montpellier/) · [Suivre le déploiement](https://github.com/RousseAddict/Montpellier/actions/workflows/pages.yml)

Chaque envoi sur `main` déclenche la construction et les contrôles sous Node.js 22. GitHub Actions publie uniquement le dossier `dist/` après validation. Pour reproduire ces étapes en local, lancer `npm ci`, puis `npm test`, `node tests/pages.js` et `npm run preview`. La visite est alors accessible sur [localhost:5173](http://localhost:5173/). Les données préparées et les rapports sont inclus dans le dépôt.

Ouvrir **Montpellier.html** dans un navigateur de bureau avec WebGL 2. La visite commence devant l’arche de l’Hôtel de Région. Le fichier est autonome, y compris les 388 vues, les polices, les textures et la recherche. **Montpellier-leger.html** omet les 38 dalles de détail destinées aux gros plans sur ordinateur. Les deux fichiers contiennent la même géométrie. En cas d’indisponibilité de WebGL, la galerie prend le relais.

**Montpellier-controles.html** rassemble les quatre contrôles par bâtiment. Cliquer sur une planche pour agrandir la photographie IGN, la carte des écarts et les trois vues isolées. Garder ce fichier, **Montpellier-controles.csv** et **Montpellier.html** dans le même dossier pour suivre les liens vers la maquette. La version web utilise les mêmes liens vers index.html. Le CSV est encodé en UTF-8, avec séparateur point-virgule, coordonnées en Lambert-93 et altitudes en mètres.

## Révision du 16 décembre 2026

### Visite guidée · 46 étapes

Dans [Montpellier.html](Montpellier.html), **Play tour** lance une boucle d’environ 6 min, hors temps de chargement, avec les déplacements de caméra activés. Le départ se fait à l’arche de l’Hôtel de Région. Le parcours passe par Port Marianne, Antigone, le Polygone, l’Esplanade, le Corum, l’Écusson, le Peyrou, la gare et la Comédie. La vue d’ensemble de l’Écusson termine la boucle.

- Le bandeau et les flèches suivent ces 46 étapes à l’ouverture. Pendant la lecture, les flèches changent d’étape et la visite continue. Le bouton **Pause** fige le déplacement ou le temps de contemplation restant. Masquer l’onglet suspend aussi la visite.
- **All views** ouvre les 388 cadrages, dont les gros plans. Le filtre **Tour** permet de choisir directement une des 46 étapes. Les autres filtres ouvrent le bandeau complet. **Play tour** depuis un détail ou une adresse rejoint l’étape la plus proche. **Home** ramène au début.
- Une interaction avec la carte ou le bandeau rend la main au visiteur. La molette, le glisser à la souris et le balayage tactile permettent de parcourir les vignettes.
- La préférence système de réduction du mouvement conserve les étapes et supprime les vols de caméra. La visite fonctionne aussi en mode photos.

L’ordre du parcours est défini par les identifiants de [src/tour.js](src/tour.js). La numérotation des 388 vues reste celle de la galerie complète et des archives. Les numéros des anciennes révisions ci-dessous suivent cette numérotation.

### Version 32 · De la station Du Guesclin au Pont Juvénal

[Vue d’ensemble](Montpellier-Du-Guesclin.html) · [Carrefour de Boussairolles](Montpellier-Pointe-Boussairolles.html) · [Balcons de la rue Du Guesclin](Montpellier-Facades-Du-Guesclin.html) · [Rue Campan](Montpellier-Campan.html) · [Passage sous le viaduc](Montpellier-Pont-Juvenal.html) · [Rue Cité-Benoît](Montpellier-Cite-Benoit-Sud.html) · [Vue du quai](Montpellier-Quai-Du-Guesclin.html) · [Avant et après](Montpellier-Du-Guesclin-Avant-Apres.jpg)

Depuis le viaduc, [Kaelis Comédie](https://fpifrance.fr/node/3537) masque désormais une partie des anciens immeubles. Les [volumes](scripts/kaelis.mjs) suivent l’emprise IGN BD TOPO `batiment.20487528`. Les photos du 5 juin 2025 montrent [le porte-à-faux au-dessus de la galerie](https://panoramax.fr/#pic=3db63052-c616-4d20-896e-0a876d0e8292) et [les vitrines du quai](https://panoramax.fr/#pic=8fa676a8-6c83-47dd-901b-520ec81d44a2). Les retraits supérieurs, les équipements de toiture et les aménagements des terrasses sont interprétés. Kaelis et les six maisons complémentaires rue Cité-Benoît sont hors du décompte des enveloppes contrôlées individuellement.

Les [façades anciennes](scripts/du-guesclin.mjs) suivent les murs et les toits du relevé municipal. Les vues du 2 novembre 2021 ont servi à restituer [la pointe de Boussairolles](https://panoramax.fr/#pic=4e093a3f-9527-4956-94fe-0d55e358bee0), [les balcons et les travées](https://panoramax.fr/#pic=93db036c-eda5-4930-8be1-0a3d2758dab3) et [les jardins de la rue Campan](https://panoramax.fr/#pic=04c07c0f-a5a3-4ff2-8fe6-0ab0947b2cf6). Les six immeubles du front sud présentent chacun un écart médian de toiture inférieur à 13 cm par rapport aux points LiDAR retenus. Dans une cour en retrait, la petite annexe B140200 conserve une incertitude de hauteur de 1,52 m sur seulement 19 points.

Les [profils du secteur](scripts/campan-levels.mjs) distinguent la rue, la dalle et la chaussée encaissée du Pont Juvénal. Le [test du relief et des voies](tests/pertuisanes.js) vérifie les chaussées et les trottoirs sur 56 540 points et compare les coordonnées de 6 951 sommets du tram à la version 31. Le garde-corps s’ouvre vers la galerie. Les voies, leurs altitudes et les lignes aériennes conservent leur géométrie.

### Version 31 · Le Polygone côté tour

[Vue depuis le viaduc](Montpellier-Polygone-Sud.html) · [Tour du Polygone](Montpellier-Tour-Polygone.html) · [Hôtel Pullman](Montpellier-Pullman.html) · [Rue des Pertuisanes](Montpellier-Pertuisanes.html) · [Rue Cité-Benoît](Montpellier-Cite-Benoit.html) · [Sous le viaduc](Montpellier-Viaduc-Polygone.html) · [Comparatif avant et après](Montpellier-Polygone-Sud-Avant-Apres.jpg)

Les [façades sud](scripts/polygone-sud.mjs) suivent les pans du relevé municipal. Les deux ailes de la tour gardent leurs hauteurs et leurs retraits respectifs. Les ouvertures ébrasées, le noyau brun, les meneaux du socle bancaire et la façade bombée du Pullman s’appuient sur les vues Panoramax de [la tour](https://panoramax.fr/#pic=bce595b7-c353-45dd-b815-ae4609c7e0b2), [la banque](https://panoramax.fr/#pic=36637276-4d70-41ce-ae7f-bdd0956953e6), [l’hôtel](https://panoramax.fr/#pic=48b7ae1d-9b1f-4f33-a58f-2b909a5f241b) et [la galerie](https://panoramax.fr/#pic=d38f4a55-413d-4e27-a534-6648c824ef39). L’orthophotographie IGN situe le bassin sur le toit. Les garde-corps, stores, équipements, plantations et le mobilier sont interprétés. Les photos de rue servent de références et ne sont pas embarquées.

En face, cinq immeubles du relevé ont reçu des menuiseries, des balcons et des toitures en tuiles. Neuf volumes complémentaires prolongent les deux files de la [rue Cité-Benoît](https://panoramax.fr/#pic=7f46747d-3efe-4b8d-8caa-95fe6bc9bd76) sur la base des contours BD TOPO. Ces volumes simplifiés font partie du décor de rue et sont hors du décompte des 4 465 bâtiments contrôlés individuellement.

Les [profils de chaussée](scripts/pertuisanes-levels.mjs) séparent la rue des Pertuisanes des voies de l’avenue des États du Languedoc. Le [sol visible](src/pertuisanes.js) passe sous le tablier, avec des [murs de soutènement](scripts/pertuisanes.mjs) indépendants. Le [contrôle géométrique](tests/pertuisanes.js) vérifie 41 445 positions du sol sous la chaussée et compare les coordonnées des 11 215 sommets du tram avec celles de la version 30. Le creux du profil existant au-dessus de la rue du Bastion Ventadour est conservé.

Le contrôle vertical donne un écart médian de 0,10 m pour l’ensemble Polygone et tour et de 0,19 m pour le Pullman. Pour l’hôtel, les écarts les plus élevés se concentrent sur le bassin et près de la marquise, où le LiDAR et les photos diffèrent. Le 90ᵉ centile de l’écart absolu y atteint 7,39 m. Ces mesures portent sur la surface vue du dessus. Elles ne vérifient pas les détails de façade.

### Version 30 · Du Polygone à l’ouest d’Antigone

[Vue d’ensemble](Montpellier-Antigone-Ouest.html) · [Paul-Bec](Montpellier-Paul-Bec.html) · [Corniches](Montpellier-Nombre-Corniches.html) · [Jets et terrasses](Montpellier-Nombre-Fontaine.html) · [Millénaire](Montpellier-Millenaire-Passage.html) · [Station Antigone](Montpellier-Quai-Antigone.html) · [Boulevard](Montpellier-Boulevard-Antigone.html) · [Bureaux](Montpellier-Antigone-Bureaux.html) · [Halles](Montpellier-Halles-Antigone.html) · [Léon-Blum](Montpellier-Quai-Blum.html) · [Cinq comparaisons avant et après](Montpellier-Antigone-Avant-Apres.jpg)

La place Paul-Bec relie les galeries des Échelles de la Ville au passage du Nombre d’Or. Le dallage suit la pente jusque sous le passage, rejoint les 25 jets puis descend vers le Millénaire. Les travées, les frontons et les poutres des corniches suivent les courbes du relevé municipal. Le double alignement de platanes conserve les arbres inventoriés et complète les rangs d’après l’orthophoto IGN.

Au nord, le boulevard d’Antigone se poursuit jusqu’à Léon-Blum. La contre-allée de stationnement rejoint le boulevard aux deux extrémités. Les deux quais de chaque station descendent vers les traversées. Les vitrages des halles sont en retrait sous les auvents. Les [immeubles et leurs terrasses](scripts/antigone-blocks.mjs) conservent les décrochements et les cours du modèle municipal.

Les [profils de terrain](scripts/antigone-levels.mjs) et les [façades du Nombre d’Or](scripts/bofill.mjs) s’appuient sur les relevés de la Ville, la BD TOPO et le LiDAR IGN. Les panoramas de Montpellier Méditerranée Métropole permettent de comparer [Paul-Bec](https://panoramax.fr/#pic=02774e97-0bf6-46a5-b61b-798efe301e20), [les quais](https://panoramax.fr/#pic=da07f3a2-9ec0-430b-8239-28883c815121), [les corniches et les commerces](https://panoramax.fr/#pic=53903927-873e-4238-8cde-ca9ebfc07246), [les façades extérieures](https://panoramax.fr/#pic=559d2766-a89c-4b9b-bd15-cee004913ae1), [le Millénaire](https://panoramax.fr/#pic=cc43829d-eb22-4189-938e-b15513729028), [les bureaux](https://panoramax.fr/#pic=7249d7bb-3251-4d04-8621-e4b8d8dd0af5) et [les halles](https://panoramax.fr/#pic=eddd9f7a-cdf8-4b47-83a1-9f88366b9404). Voir aussi la [notice du ministère de la Culture](https://pop.culture.gouv.fr/notice/merimee/ACR0001177). Les teintes, la division des vitrages, le mobilier et les plantations ajoutées restent des restitutions visuelles. Les panoramas servent de références et ne sont pas intégrés au modèle.

Le [contrôle routier](tests/vauban.js) couvre 122 172 points depuis Joffre. Le [contrôle d’Antigone](tests/antigone.js) suit trois profils sur 337 m, coupe les façades à 22 m NGF pour vérifier le passage piéton et vérifie les deux voies du tram sur 230 tronçons. Le [rapport](Montpellier-controles.html) compare les surfaces vues du dessus à 116 236 points LiDAR sur les 21 bâtiments repris. La médiane signée de l’écart de hauteur reste comprise entre −0,16 et +0,20 m par bâtiment. Le 90ᵉ centile de l’écart absolu atteint 0,13 et 0,26 m pour les deux halles, 1,29 m au Nombre d’Or et 2,78 m sur le corps central des Échelles. Ces chiffres ne mesurent ni la précision des façades ni celle des espaces sous les auvents.

### Version 29 · Le côté nord du Polygone

[Vue d’ensemble](Montpellier-Polygone-Nord.html) · [Avant et après](Montpellier-Polygone-Nord-Avant-Apres.jpg) · [Place Vauban](Montpellier-Place-Vauban.html) · [Depuis le boulevard](Montpellier-Vauban-Rue.html) · [Valençay](Montpellier-Valencay.html) · [Giratoire de Montmorency](Montpellier-Montmorency.html) · [Place d’Aguesseau](Montpellier-Aguesseau.html) · [Place Francis-Ponge](Montpellier-Francis-Ponge.html) · [Rue de la Spirale](Montpellier-Spirale.html) · [Cour du Mercure](Montpellier-Mercure-Cour.html)

Depuis le pont de Joffre, le boulevard d’Antigone traverse la place Vauban, franchit la rue de Valençay et rejoint la rue de la Spirale. La chaussée basse du Bastion Ventadour passe sous le virage. Les bordures, les culées, les trottoirs et les murs de soutènement suivent ces niveaux distincts. Le jardin de Valençay est découpé dans le dallage. Les neuf vues sont accessibles par lien, en complément des 46 étapes de la visite.

Sept volumes municipaux ont été repris, dont les ailes de l’hôtel ibis, le Mercure, le pavillon devant les Galeries Lafayette et la façade nord du Polygone. L’ancienne mairie conserve sa tour vitrée et ses 23 coupoles, d’après le relevé municipal de 2020, les [photographies de l’édifice](https://www.techno-science.net/glossaire-definition/Hotel-de-ville-de-Montpellier-page-2.html) et la [documentation du ministère de la Culture](https://www.culture.gouv.fr/content/download/275589/pdf_file/Duo%20Label%20ACR-3034-WEB.pdf?inLanguage=fre-FR&version=10#page=76). Les vues Panoramax [du boulevard](https://panoramax.fr/#pic=7fa7448e-6c6e-4b0c-b2ef-d2303cbd2868), [du côté de Vauban](https://panoramax.fr/#pic=6a33e874-7e20-492f-bacd-af6ef56e4a37) et [des abords de l’hôtel](https://panoramax.fr/#pic=e5d12efb-fdba-409d-8c87-b9a978f0490d) ont guidé le dessin. Les photos utilisées comme références datent principalement de 2021 et 2022. Les équipements en toiture, les parements, les plantations et le mobilier restent interprétés.

Le [contrôle de continuité](tests/vauban.js) sonde 59 258 points dans la géométrie exportée. Il vérifie le dégagement, la présence de la chaussée au niveau prévu et la position du terrain. Les profils s’appuient sur la BD TOPO, l’orthophotographie et le LiDAR de l’IGN. La cour hexagonale du Mercure est à 27,39 m NGF, sous la terrasse à 31,74 m. Sur les 8 668 points du bâtiment B106870, sa réouverture ramène le 90ᵉ centile des écarts absolus de 4,04 à 2,02 m. La médiane signée LiDAR moins maillage est de −0,09 m. Ces mesures portent sur les surfaces vues du dessus. L’emprise du petit pavillon B106855 reste signalée dans le [rapport de contrôle](Montpellier-controles.html).

### Version 28 · Derrière Sauramps, de la rue du Jeu de Ballon aux Galeries

[Vue d’ensemble](Montpellier-Jeu-de-Ballon.html) · [Cour et façades](Montpellier-Ballon-Cour.html) · [La montée](Montpellier-Ballon-Chaussee.html) · [Le pont](Montpellier-Ballon-Pont.html) · [Le passage couvert](Montpellier-Quai-Palladium.html) · [Côté voie ferrée](Montpellier-Ballon-Voies.html) · [Avant et après](Montpellier-Ballon-Avant-Apres.jpg)

La rue suit une montée d’environ 5 m entre le passage couvert de Sauramps et le pont, puis redescend vers l’avenue des États du Languedoc. Les trottoirs, les murs de soutènement et les garde-corps suivent le profil de la chaussée. Sous le pont, les voies ferrées et la voirie basse gardent leurs propres altitudes. L’impasse remonte jusqu’à la cour des immeubles de Mistral. Les six vues de détail sont accessibles par lien, sans rallonger la visite guidée.

Le [diagnostic patrimonial de Montpellier](https://www.geoportail-urbanisme.gouv.fr/api/document/bfe32cc4db25edd35a73dbd2f4d49cda/download-file/34172_info_surf_99_00_5_20230817.pdf#page=43) décrit l’îlot entre Mistral et le Jeu de Ballon. Une [délibération municipale sur les garages](https://www.montpellier.fr/include/viewFile.php?idtf=19761&path=52%2F19761_371_Tome-1.pdf#page=90) documente l’accès par l’impasse. Le tracé, les volumes et les pentes s’appuient sur la BD TOPO, l’orthophotographie, les relevés LiDAR de l’IGN et les enveloppes 3D municipales. Les façades arrière de sept immeubles ont été redessinées, ainsi que 24 lucarnes réparties entre rue et cour. Le détail des ouvertures côté cour, des verrières et du passage couvert, les matériaux, le mobilier et les véhicules sont des restitutions.

Le [contrôle des chaussées](tests/ballon.js) vérifie 39 983 points dans le modèle exporté. Il contrôle la présence de l’enrobé à la hauteur prévue, le dégagement au-dessus et la position du terrain sous la route. Ces tests portent sur la continuité du modèle. Pour l’aile le long du chemin de fer (B140275), le contrôle de l’emprise reste signalé. Sur les 7 400 échantillons du dessus de ce bâtiment, la médiane de l’écart LiDAR moins maillage est de +0,24 m et le 90ᵉ centile absolu de 2,92 m.

### Version 27 · Maison des relations internationales Nelson-Mandela et jardin de l’hôtel de Sully

[Entrée de la Maison](Montpellier-Maison-Mandela.html) · [Jardin](Montpellier-Sully.html) · [Passerelle Paul-Boulet](Montpellier-Sully-Passerelle.html) · [Fontaine](Montpellier-Sully-Fontaine.html) · [Colonnade](Montpellier-Sully-Colonnade.html) · [Mansarde](Montpellier-Sully-Mansarde.html) · [Terrasse](Montpellier-Sully-Terrasse.html) · [Avant et après](Montpellier-Sully-Avant-Apres.jpg)

Le volume municipal B140386 réunit la [Maison des relations internationales](https://www.montpellier.fr/territoire/lieux-equipements/maison-des-relations-internationales-nelson-mandela) et le rempart au nord. Le modèle reprend les pans mesurés du toit, l’aile basse, sa terrasse et le retour du bâtiment. Les [photos de Film France](https://locations.filmfrance.net/location/maison-des-relations-internationales-nelson-mandela-hotel-de-sully) ont guidé le dessin des baies, des chaînes de pierre, des briques, des garde-corps et des lucarnes. Le [reportage dans le jardin](https://www.beauxjardinsetpotagers.fr/galerie/1316) montre notamment la fontaine bleue contre le muret rouge, les pots et les colonnes sous la végétation. Les photos servent de références visuelles. Les éléments ont été redessinés en 3D.

Les deux vues Sully et Paul-Boulet sont recadrées sur la propriété et sa grille. La passerelle suit le dénivelé entre ses deux paliers. Le détail des faces peu photographiées, la grille, le tracé des allées sous la canopée et la position du mobilier sont des restitutions.

Sur les 1 952 échantillons intérieurs du lot, la médiane signée LiDAR moins maillage est de +0,22 m et le 90ᵉ centile absolu atteint 9,06 m. Les écarts importants se concentrent sur le mur nord, les parties basses et les lisières de la terrasse. Sur les 716 échantillons du haut du toit (altitude du maillage d’au moins 51,30 m), la médiane est de +0,18 m et le 90ᵉ centile absolu de 0,55 m. Ces comparaisons portent sur la surface supérieure du bâtiment et ne valident pas la précision des façades ou des plantations.

### Version 26 · Du boulevard Sarrail au Corum par le musée Fabre

[Voir le raccord rue Montpellieret](Montpellier-Fabre-Route.html) · [Longer le parvis du musée](Montpellier-Fabre-Chaussee.html) · [Suivre le virage du Corum](Montpellier-Corum-Virage.html) · [Comparer les deux versions](Montpellier-Fabre-Avant-Apres.jpg)

À hauteur de la rue Montpellieret, les deux chaussées se terminaient sur des axes décalés. Les voies contournent désormais les deux îlots plantés de Sarrail et se rejoignent devant la galerie Bruyas. La chaussée et les trottoirs suivent un profil commun jusqu’au virage du Corum. La bordure du parvis reprend les coordonnées du dallage du musée. Après le virage, la chaussée se resserre jusqu’à la descente en Barrat.

Le tracé s’appuie sur les données routières de l’IGN, l’inventaire des arbres et les panoramas de Sarrail. Les largeurs, la forme des îlots et le marquage au sol sont des estimations. Le [contrôle de continuité](tests/bonne-nouvelle.js) suit chaque voie au centre et sur deux lignes décalées de 82 cm. Il recherche, tous les 25 cm au maximum, les trous, les superpositions et les traversées du terrain dans les triangles exportés. Les trois vues de détail sont accessibles par lien et ne rallongent pas le circuit guidé.

### Version 25 · Le parvis du Gaumont

[Arriver depuis la Comédie](Montpellier-Gaumont-Parvis.html) · [Voir le pied du platane](Montpellier-Gaumont-Platane.html) · [Suivre la rampe](Montpellier-Gaumont-Acces.html) · [Comparer les deux versions](Montpellier-Gaumont-Avant-Apres.jpg)

Le passage Bruyas, la chaussée de Sarrail et le damier de la place partagent une même surface. Le profil choisi pour la maquette descend de 0,8 % vers la place. Les dalles se raccordent sur la dernière bande complète du damier. Au droit du platane, la grille suit la pente du pavage et les branches partent du tronc à la position de l’inventaire municipal.

Les vues Panoramax de 2023 et 2025 montrent deux états des travaux. La [Ville de Montpellier](https://www.montpellier.fr/vie-quotidienne/vivre-ici/se-deplacer/je-me-deplace-a-velo/stationner-a-velo) indique que l’accès direct depuis Sarrail dessert les vélos et deux-roues motorisés. La descente a donc son propre profil entre les murets, distinct du sol piéton. Seule la partie visible depuis la rue est modélisée. La grille, les bornes et les marquages sont des restitutions. L’enseigne du cinéma a été dégagée de la corniche.

Les trois cadrages sont accessibles par lien et la visite guidée conserve ses 46 étapes. Les contrôles de [tests/sarrail.js](tests/sarrail.js) vérifient le relief exporté, la jonction des bordures au passage piéton, les deux rives de la rampe et l’absence de l’ancienne chaussée sous le parvis.

### Version 24 · Du musée Fabre au Gaumont

[Ouvrir le centre Rabelais](Montpellier-Sarrail.html) ou [longer le boulevard depuis la rue des Augustins](Montpellier-Sarrail-Augustins.html). Les vues 387 et 388 rejoignent le filtre **Esplanade**. Les dix autres cadrages de détail s’ouvrent dans le [comparatif des douze vues](Montpellier-comparaison.html). Le bouton de feuillage agit sur les deux images et permet de comparer les façades à travers les platanes. La visite guidée garde ses 46 étapes.

Le projet suit les quatorze emprises municipales du 7 au 35 boulevard Sarrail. Les vues panoramiques de Montpellier Méditerranée Métropole du 11 avril 2023 ont servi à relever les rythmes des baies et les devantures depuis la rue. Les vues de qhess34 de juin 2025 sur Panoramax précisent les garde-corps, les stores et le bord de la rampe. Les commerces correspondent à plusieurs dates. Les couleurs de menuiseries, les ferronneries, certains détails des étages supérieurs et le mobilier restent des interprétations.

- **Du 35 au 31**. La [loggia de Cabrières-Sabatier d’Espeyran](Montpellier-Sarrail-Cabrieres.html) est ouverte sur deux côtés, avec six colonnes et une balustrade. La [vue de l’angle de Montpellieret](https://commons.wikimedia.org/wiki/File:Montpellier_Boulevard_Sarrail_3.jpg) et l’[élévation de l’immeuble Granier, page 28 imprimée](https://www.culture.gouv.fr/Media/Regions/Drac-Occitanie/Files/Doc-Ressources-documentaires/Doc-Publications/Doc-collection-DUO/Patrimoine-protege/Eglise-Saint-Roch-de-Montpellier#page=30) documentent les deux hôtels. [L’immeuble Granier](Montpellier-Sarrail-Granier.html) possède quatre travées et une porte cochère. Les consoles du 31 soutiennent trois balcons filants.
- **Du centre Rabelais aux Augustins**. Une seule façade relie les deux volumes de l’[ancien cinématographe Pathé](https://pop.culture.gouv.fr/notice/merimee/IA34000387) sur le boulevard. Le relief du [coq et de la frise](Montpellier-Sarrail-Coq.html) est texturé à partir de la [photographie de Chabe01 du 12 juillet 2021](https://commons.wikimedia.org/wiki/File:Centre_Rabelais_-_Montpellier_(FR34)_-_2021-07-12_-_3.jpg), Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). L’arc a été déroulé et les détails de pierre projetés sur des volumes distincts. Pour rééchantillonner les motifs à partir du fichier original, lancer `node scripts/sarrail-reliefs.mjs chemin/vers/photo.jpg`. La texture finale est incluse. Les deux petites boutiques décalées, les balcons arrondis du 23 et la couverture du café prolongent cet alignement.
- **Des Augustins au Gaumont**. Les balcons suivent les seize segments du virage du 19. Les [stores de Chez Boris](Montpellier-Sarrail-Boris.html), les arcades du 15, [les loggias puis le mur-rideau de l’office notarial](Montpellier-Sarrail-Loggias.html) et les trois arcs au-dessus de La Poste se succèdent jusqu’à la Comédie. Les [vues depuis la rue](https://panoramax.ign.fr/#focus=pic&pid=d57df2d6-0c89-46ff-a548-72b686c30610&yaw=279&pitch=15&fov=100) complètent l’orthophotographie IGN. Le profil de rue suit la pente du relevé. Le muret et la rambarde côté Esplanade bordent l’accès en contrebas.

Les 14 bâtiments totalisent 157 156 triangles hors voirie et 21 399 échantillons de contrôle sur l’enveloppe supérieure. Selon le bâtiment, la médiane signée LiDAR moins maillage va de +0,04 à +0,38 m. Ce contrôle ne mesure pas la précision des façades. Au 17, le 90ᵉ centile absolu reste à 8,55 m. Les écarts les plus importants sont concentrés derrière la maison, au droit des arbres et des constructions basses de la cour. Le relevé bâti est conservé dans cette cour. Les détails sur rue ont été privilégiés. Les parties arrière non documentées restent simplifiées.

### Version 23 · Musée Fabre

[Ouvrir le musée](Montpellier-Fabre.html) ou [faire glisser le curseur sur douze vues avant et après](Montpellier-comparaison-v23.html). L’étape existante du circuit arrive dans la cour Soulages. Deux cadrages supplémentaires montrent [la galerie Bruyas](Montpellier-Fabre-Bruyas.html) et [le mur de lumière dans la cour Bourdon](Montpellier-Fabre-Bourdon.html) aux numéros 385 et 386. Les neuf autres angles de détail restent accessibles depuis le comparatif. Le parcours guidé conserve ses 46 étapes.

- **Cour Soulages**. Le [portail](Montpellier-Fabre-Portail.html) s’ouvre en retrait sous les deux balcons du collège. Le tympan, le cadran et le timbre de la cloche sont distincts. Les cinq modules de sept mètres sur [le parvis](Montpellier-Fabre-Parvis.html) évoquent *La Portée*, œuvre de Daniel Buren réalisée en 2007. Le dessin et le pas des bandes s’appuient sur la [fiche pédagogique du musée](https://www.museefabre.fr/sites/default/files/2024-03/museefabre_fichepedago_buren.pdf) et les photos de la cour.
- **Boulevard Bonne-Nouvelle**. Les colonnes, les balustrades, les frontons et les groupes du couronnement suivent les travées de la galerie Bruyas. La terrasse du café rejoint le parvis. Le mur de la rue Girard est traité depuis le niveau de la rue.
- **Cours et verrières**. [La vue des toits](Montpellier-Fabre-Toits.html) situe le collège, l’hôtel de Massilian et la galerie Bruyas. Les [plans et coupes du CAUE de l’Hérault](https://www.les-caue-occitanie.fr/sites/default/files/le_musee_fabre_a_montpellier.pdf#page=6) distinguent les cours et les étages. La [double paroi du pavillon contemporain](https://www.les-caue-occitanie.fr/sites/default/files/le_musee_fabre_a_montpellier.pdf#page=24) comporte sept bandes de panneaux lumineux face à la cour Bourdon. Le vitrage de l’atrium couvre l’ancienne cour de l’hôtel.

Trois clichés de Chabe01 pris le 12 juillet 2021 fournissent des détails de texture. [La façade de l’ancien collège](https://commons.wikimedia.org/wiki/File:Ancien_Coll%C3%A8ge_J%C3%A9suites_-_Montpellier_(FR34)_-_2021-07-12_-_2.jpg), [la galerie Bruyas](https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Fabre_-_Montpellier_(FR34)_-_2021-07-12_-_3.jpg) et [la vigne sur la cour](https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Fabre_-_Montpellier_(FR34)_-_2021-07-12_-_1.jpg) ont été redressées et projetées par fragments. Crédits et adaptations sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). La [photo du café](https://commons.wikimedia.org/wiki/File:Montpellier,_France_-_panoramio_(154).jpg) sert de repère visuel. Les volumes reposent sur le relevé municipal et l’orthophotographie IGN.

| Ensemble municipal | Triangles du bâtiment | Écart médian de hauteur signé | P90 absolu |
|---|---:|---:|---:|
| B140350 · Collège et pavillon contemporain | 67 874 | +0,02 m | 0,36 m |
| B140364 · Hôtel de Massilian et galerie Bruyas | 82 790 | +0,01 m | 0,88 m |

Ces écarts comparent les points du LiDAR à la surface visible du dessus du modèle final. Les façades et les ornements ne sont pas mesurés ainsi. Les groupes sculptés ont des contours découpés, une épaisseur et une texture en façade. Les faces cachées, les plantations, les banderoles et la terrasse sont interprétées à partir de vues de dates différentes. Cette version couvre les extérieurs et les cours visibles. Les salles d’exposition ne sont pas aménagées.

### Version 22 · Les sept façades de Charles-Amans

Face à la Banque Populaire, suivre les rails sur la gauche depuis la rue Baudin. La rangée se termine par le retour vers le Triangle. [Ouvrir les douze comparaisons avec la version 21](Montpellier-comparaison-v22.html). La galerie ajoute [la rangée complète](Montpellier-Charles-Amans.html) en vue 383 et [les lucarnes](Montpellier-Amans-Lucarnes.html) en vue 384. Les dix autres cadrages sont des accès de détail, dont [le soir le long des rails](Montpellier.html#amans-soir). Le circuit guidé conserve ses 46 étapes.

| Façade et relevé municipal | Détail à observer | Écart médian de hauteur | P90 absolu |
|---|---|---:|---:|
| [1 rue Baudin](Montpellier-Amans-Baudin.html) · B140235 | Le retour des deux balcons, [l’entresol de la pharmacie](Montpellier.html#amans-pharmacie) et [la porte](Montpellier.html#amans-porte) | −0,05 m | 0,41 m |
| [2 rue Charles-Amans](Montpellier.html#amans-deux) · B140255 | Les cinq lucarnes et les balcons du deuxième étage | −0,03 m | 0,35 m |
| [Numéro 4](Montpellier.html#amans-quatre) · B140245 | Les cinq travées, les persiennes et le toit de tuiles | −0,09 m | 0,36 m |
| [Numéro 6](Montpellier.html#amans-six) · B140234 | Les deux travées et les balcons individuels | −0,15 m | 3,40 m |
| [Numéro 8](Montpellier-Amans-Huit.html) · B140240 | La frise, les consoles et le médaillon en ferronnerie | −0,05 m | 0,22 m |
| [Numéro 10](Montpellier.html#amans-dix) · B140246 | Le pan coupé et le pignon mitoyen | −0,04 m | 0,32 m |
| [Retour vers le Triangle](Montpellier-Amans-Retour.html) · B140259 | Les deux façades en pente et les souches de cheminée | −0,10 m | 0,43 m |

Le [relevé de la Métropole](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier) et les images aériennes de l’IGN donnent les volumes et les ruptures de pente. Depuis les rails, on voit cinq lucarnes par mansarde. Le retour arrondi en reçoit deux et la rue Baudin trois. Les brisis en ardoise restent distincts des pans supérieurs en tuiles. Les garde-corps, les vitrages, les vitrines et les couleurs sont reconstitués. Les commerces évoquent différentes dates de prise de vue.

La [vue depuis le tram](https://commons.wikimedia.org/wiki/File:Montpellier_-_Tramway_-_Centre_de_la_ville_(7902412418).jpg) montre le balcon courbe. Les détails de la [porte du 1 rue Baudin](https://commons.wikimedia.org/wiki/File:1_rue_Baudin,_porte_d%27entr%C3%A9e,_Montpellier_.jpg), la [vue de la Comédie en 2021](https://commons.wikimedia.org/wiki/File:Place_Com%C3%A9die_-_Montpellier_(FR34)_-_2021-07-12_-_1.jpg) et le [dossier de réhabilitation de Lhenry Architecture](https://lhenry-architecture.com/portfolio-item/immeuble-rue-charles-amans/) servent de références pour les impostes, les frontons et les façades des numéros 6 à 10.

Les écarts du tableau comparent le dessus du maillage final au LiDAR. Ils ne mesurent ni le dessin des façades ni la précision de chaque ornement. Au numéro 6, les mesures de la petite cour arrière divergent du relevé municipal. La cour reste ouverte et les volumes mesurés ont été conservés.

### Version 21 · De Pitot à la Comédie

[Comparer les neuf cadrages avec la version 20](Montpellier-comparaison-v21.html). Pour voir la toiture depuis la place, ouvrir directement [la Banque Populaire](Montpellier-Banque-Populaire.html). Dans la galerie, les vues 381 et 382 complètent le quartier sans allonger le circuit guidé.

| Accès direct | Détail à observer |
|---|---|
| [Du Peyrou au Jardin des plantes](Montpellier-Pitot.html) | La rue Pitot, les quatre ailes de l’espace Pitot et les maisons au nord de la promenade |
| [Place Jacques-Mirouze](Montpellier-Mirouze.html) | Les galeries en retrait, les deux pavillons, les palmiers et le [portique blanc](Montpellier.html#mirouze-portique) |
| [Le Jardin de la Reine](Montpellier.html#pitot-reine) | Les arbres au milieu des constructions et le [retour vers le Jardin des plantes](Montpellier.html#pitot-jardin) |
| [La pointe de la Banque Populaire](Montpellier-Banque-Populaire.html) | La pente jusqu’à la corniche, [les lucarnes](Montpellier.html#baudin-lucarnes) et [les raccords des versants](Montpellier.html#baudin-faitage) |

**Pitot.** Les 113 bâtiments supplémentaires reprennent les volumes du [relevé municipal](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier). La photographie aérienne et les mesures de hauteur de l’IGN situent les toitures, les plantations et les différences de niveau. Les [photos de la place du Doyen-Jacques-Mirouze](https://www.monnuage.fr/point-d-interet/place-doyen-jacques-mirouze-a88328) guident le dessin des colonnes, du portique et des baies. Les menuiseries de vingt immeubles voisins, le mobilier et les plantations sont des restitutions. Les arbres et les différences de date entre les relevés compliquent la lecture des petites cours.

**Banque Populaire.** Au [11 place de la Comédie](https://agences.banquepopulaire.fr/fr/bpbfc/agence/montpellier-comedie-1660700219), les pans en zinc du bâtiment B140230 se prolongent jusqu’à une ligne de gouttière commune entre Boussairolles et Baudin. Le débord choisi, environ 65 à 70 cm perpendiculairement aux façades, et les détails du pan coupé sont estimés. L’emprise au sol est conservée.

**Navigation.** La cible peut passer jusqu’à 110 m au-delà du contour des quartiers. En approchant d’un angle, on peut continuer à glisser le long du bord arrondi. L’échelle du zoom reste inchangée. Au-delà des dernières maisons modélisées, la photographie aérienne sert de fond.

### Version 20 · Jardin des plantes

[Ouvrir le jardin en 3D](Montpellier-Jardin-des-Plantes.html) ou [comparer les douze cadrages avec la version 19](Montpellier-comparaison-v20.html). Dans la recherche, « jardin botanique » mène aux parterres de l’École systématique. Le filtre **Jardin des plantes** rassemble les six vues de la galerie. Le circuit automatique passe une fois dans le jardin, après les Arceaux.

| Vue | Accès direct | Détail à observer |
|---|---|---|
| 375 | [Jardin des plantes](Montpellier-Jardin-des-Plantes.html) | Les planches de culture, les deux bassins et les serres latérales |
| 376 | [Orangerie](Montpellier-Orangerie.html) | Les treize baies, leurs impostes rayonnantes et les médaillons |
| 377 | [Noria sud](Montpellier-Noria.html) | Les trois arches, le puits, le soutènement et les plantes grimpantes |
| 378 | [Bassin aux nélombos](Montpellier-Lotus.html) | Les lotus et le pavillon astronomique |
| 379 | [Serre Martins](Montpellier-Serre-Martins.html) | La courbure des vitrages, les nervures et les rangs de cactus |
| 380 | [Portail d’honneur](Montpellier-Portail-Sud.html) | La grille, les lettres dorées et la perspective vers l’Orangerie |

Les six angles complémentaires montrent [l’ensemble du jardin](Montpellier.html#jardin-ensemble), [la Montagne de Richer](Montpellier.html#montagne-richer), [l’entrée Henri-IV](Montpellier.html#jardin-henri-iv), [l’École systématique](Montpellier.html#ecole-systematique), [l’observatoire](Montpellier.html#pavillon-astronomique) et [le profil de la serre](Montpellier.html#martins-verriere).

#### Sources et méthode

Le [plan de l’Université de Montpellier](https://facmedecine.umontpellier.fr/jardin-des-plantes/visiter-le-jardin/) et le [livret illustré de la DRAC Occitanie](https://www.culture.gouv.fr/content/download/203700/pdf_file/Duo_Jardin_des_plantes_2025_03.pdf?inLanguage=fre-FR&version=11) permettent de repérer les collections et d’interpréter les volumes du [relevé municipal](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier). Les photographies de [la noria](https://commons.wikimedia.org/wiki/File:Noria_du_jardin_des_plantes_de_Montpellier.jpg), du [bassin et de la coupole](https://commons.wikimedia.org/wiki/File:Jardin_des_plantes%2C_%C3%A9tang_et_observatoire%2C_Montpellier%2C_2025.jpg) et du [portail restauré](https://www.umontpellier.fr/articles/un-nouveau-regard-sur-le-jardin-des-plantes) ont servi de références visuelles. La maquette reconstruit ces éléments en géométrie. Les photographies ne servent pas de textures.

Les allées et les bordures sont tracées sur l’orthophotographie IGN, à partir de repères en Lambert-93. Les massifs, les points d’eau et les ouvrages du relief partagent le même repère que le plan de sol, calculé à 10 cm par pixel. Cette résolution décrit la texture. La grille de terrain conserve un pas de deux mètres.

Le modèle de surface et le modèle de terrain ont servi à détecter 178 sommets de couronnes hors des allées et des serres. Des branches voisines peuvent appartenir au même arbre. Les cyprès, les palmiers et le filaire sont construits séparément. Les 28 planches de culture, les 595 groupes de sous-bois, les fleurs, la statuaire et le mobilier sont des interprétations. Les végétaux représentés ne constituent pas un inventaire des espèces.

#### Contrôles des surfaces hautes

Quatre générations du maillage ont été comparées au LiDAR pour les 114 bâtiments ajoutés, abords compris. Voici les résultats du dernier passage en mètres. La médiane signée correspond au LiDAR moins le modèle. Le P90 porte sur les écarts absolus. Ces mesures renseignent la toiture et la coupole. Elles ne valident ni les détails des façades ni les plantations.

| Bâtiment | Identifiant | Médiane signée | P90 |
|---|---|---:|---:|
| Orangerie | B143644 | +0,02 | 0,23 |
| Serre Martins | B143650 | +0,15 | 1,09 |
| Pavillon astronomique | B143616 | −0,08 | 0,16 |
| Serres Planchon | B143648 | −0,09 | 0,42 |
| Institut de botanique | B143653 | +0,10 | 0,63 |

Dix des 114 bâtiments ont au moins un signalement dans le [rapport individuel](Montpellier-controles.html). Les points sous les arbres et les petites annexes sont particulièrement incertains. L’écart médian atteint notamment +10,65 m sur B143634 et +9,71 m sur B143655. Les volumes municipaux ont été conservés lorsque le relevé de surface ne permettait pas de distinguer la toiture de la végétation ou d’un ouvrage voisin.

### Version 19 · De Ledru-Rollin à Saint-Roch

[Comparer les quinze cadrages](Montpellier-comparaison-v19.html) en faisant glisser le séparateur. Le bouton de visite ouvre le lieu dans la maquette. Les cadrages de contrôle sont accessibles par lien sans rallonger la visite guidée ni le bandeau des 388 vues.

- [Boulevard Ledru-Rollin](Montpellier-Ledru-Rollin.html) et [boulevard Vialleton](Montpellier-Vialleton-Facades.html). Les arcades, les volets, les commerces et les balcons suivent les largeurs de façade. Des murs de jardin, des portails et les étages en retrait accompagnent le tram jusqu’au [pont du Peyrou](Montpellier-Vialleton-Pont.html).
- [Rue Poitevine](Montpellier-Poitevine.html). Le profil de la rue et les seuils montent vers [l’angle de la Valfère](Montpellier-Poitevine-Valfere.html). Le [jardin de Lunas](Montpellier-Lunas.html) est bordé de sa grille et d’un belvédère à porte cintrée.
- [Carrefour de la Babote](Montpellier-Babote-Carrefour.html) et [rue de la République](Montpellier-Republique-Trottoir.html). La chaussée, les bordures, le parvis, les passages piétons et le dallage entre les rails partagent le même tracé. Le trottoir longe les boutiques en direction de la gare.
- [Face au Belaroïa](Montpellier-Belaroia-Levat.html), [rue Pagézy](Montpellier-Rue-Pagezy.html) et [dépose-minute](Montpellier-Ferry-Pagezy.html). Les pans coupés, les devantures et les terrasses reprennent les volumes mesurés. Sur [l’angle arrondi côté gare](Montpellier-Jules-Ferry-Courbe.html), deux étages se retirent au-dessus de la corniche.

**Périmètre et sources.** Les 45 bâtiments proviennent du [relevé 3D de la Métropole](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier). Les 110 pans de façade indiqués dans [le module de construction](scripts/ledru-rollin.mjs) sont complétés par les surfaces courbes et les retraits. Les volumes manquant de détail à côté du Belaroïa ont été traités sur les emprises existantes. Les axes et les largeurs de la BD TOPO, les orthophotographies et le relief IGN complètent le modèle. Les photographies servent de repères visuels, sans intégration dans les textures.

Les références comprennent [les arcades du boulevard](https://commons.wikimedia.org/wiki/File:Montpellier%2C_bd_Ledru-Rollin_(4507259771).jpg), [le 9 rue Poitevine](https://commons.wikimedia.org/wiki/File:Edifici_rue_Poitevine_9%3B_rue_de_la_Valf%C3%A8re%2C_23_(Montpeller)_-_2.jpg), [l’angle de la Valfère](https://commons.wikimedia.org/wiki/File:Edifici_rue_Poitevine_9%3B_rue_de_la_Valf%C3%A8re%2C_23_(Montpeller)_-_6.jpg), [l’hôtel de Lunas](https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_Lunas_(Montpeller)_-_10.jpg), [la montée vers le pont](https://commons.wikimedia.org/wiki/File:Montpellier%2C_France_-_panoramio_(111).jpg), [la Babote vue de Laissac](https://tramwaydemontpellier.net/2016/02/19/19-fevrier-2016-des-photos-prises-depuis-le-parking-laissac-a-la-veille-de-sa-fermeture-definitive/026-laissac_190216-81846/), [la plateforme pendant les travaux](https://tramwaydemontpellier.net/2019/07/28/28-juillet-2019-entre-les-stations-observatoire-et-gare-saint-roch-rue-de-la-republique-les-paves-et-dalles-de-pierre-remplaces-par-du-vulgaire-beton-desactive/29944-13obs_28071939711/) et [le Belaroïa](https://www.enveovent.fr/chantiers-de-reference/construction-de-limmeuble-le-belaroia). Les clichés ont été pris à des dates différentes. Les enseignes, les teintes des volets, certaines ouvertures, les bordures et les plantations restent des restitutions.

**Vérifications.** Quatre générations ont été comparées au laser pour ces 45 bâtiments. Les vues isolées du rapport permettent de contrôler le volume, les rendus de rue permettent de contrôler les raccords. Les valeurs ci-dessous mesurent la hauteur au-dessus des bâtiments, sans évaluer les fenêtres ni les couleurs.

| Secteur | Identifiant | Triangles | Écart médian (m) | P90 absolu (m) |
| --- | --- | ---: | ---: | ---: |
| Arcades de Ledru-Rollin | B142951 | 18 884 | +0,14 | 1,29 |
| Angle Poitevine et Valfère | B136581 | 8 211 | +0,14 | 0,38 |
| Hôtel de Lunas | B137044 | 30 796 | +0,12 | 0,55 |
| Vialleton | B137059 | 12 781 | +0,06 | 0,94 |
| Angle Pagézy et Levat | B107502 | 24 619 | +0,11 | 0,22 |
| Angle Pagézy et Durand | B107529 | 13 868 | +0,17 | 0,47 |
| Rue Jules-Ferry, façade courbe | B107382 | 22 462 | +0,27 | 1,76 |

Les écarts les plus marqués concernent deux petites constructions sous couvert végétal. Le belvédère B137284 et la dépendance B142993 présentent des écarts médians de +3,40 m et +2,45 m. Les hauteurs du relevé 3D sont conservées. Un contrôle sur place serait nécessaire pour distinguer plus précisément les couronnes des arbres et les couvertures.

### Version 18 · République et Jeu de Paume

[Comparer douze vues avant et après](Montpellier-comparaison-v18.html) ou ouvrir directement [la rotonde du 16 rue de la République](Montpellier-Pagezy.html). Les deux rendus de chaque comparaison partagent le même cadrage, le même éclairage et la même définition. Les douze angles complémentaires restent accessibles par lien sans modifier le parcours guidé ni la numérotation des 388 vues.

- [Rue de la République](Montpellier-Republique.html), 20 bâtiments ont été repris entre [la brasserie de la gare](Montpellier-Republique-Gare.html) et [les angles de Laissac](Montpellier-Republique-Laissac.html). Le n° 16 conserve l’emprise mesurée et le volume de la mansarde. Les fenêtres de la rotonde, les deux balcons continus et les lucarnes suivent la courbe du relevé. La géométrie de la terrasse de la gare est distincte du mur de la brasserie.
- [Boulevard du Jeu de Paume](Montpellier-Jeu-de-Paume.html), 36 bâtiments associent des finitions de pierre appareillée, de soubassement à joints creux ou d’enduit à la chaux. Les persiennes, les ferronneries, le dessin des vitrines et les hauteurs d’étage changent selon les parcelles. Au [n° 28](Montpellier-Jeu-de-Paume-28.html), les deux triangles de la façade partagent un même rythme de neuf travées. Le portail en bois et les oculus s’inscrivent sous le balcon filant.
- Les identifiants des murs, les choix de matériaux et le nombre de travées figurent dans [republique.mjs](scripts/republique.mjs). Les matériaux sont définis dans [boulevard-materials.js](src/boulevard-materials.js). Le contrôle des vitrages de la rotonde et des matériaux du boulevard s’effectue sur la géométrie compressée, dans [republique.js](tests/republique.js).

#### Documents et limites

La [séquence 22 du règlement de l’AVAP](https://www.montpellier.fr/sites/default/files/2025-03/AVAP-Gambetta-Clemenceau-Figuerolles-Reglement.pdf#page=125) montre l’alignement des n° 4 à 16 et la rotonde à l’angle de la rue Pagezy. Les [photographies du n° 16](https://commons.wikimedia.org/wiki/File:Rame_Ligne_3_Tramway_Montpellier_Rue_R%C3%A9publique_-_Montpellier_%28FR34%29_-_2021-07-12_-_4.jpg) et [de l’alignement](https://commons.wikimedia.org/wiki/File:Rame_Ligne_4_Tramway_Montpellier_Rue_R%C3%A9publique_-_Montpellier_%28FR34%29_-_2021-07-12_-_1.jpg) complètent le relevé. L’enseigne et le store rouge de la brasserie s’appuient sur [la vue prise en 2012 depuis la gare](https://commons.wikimedia.org/wiki/File:Montpellier_T3_2012_Gare_Saint-Roch_II.JPG). Sur le boulevard, les références montrent [le fronton](https://commons.wikimedia.org/wiki/File:Montpellier_%2834%29_Boulevard_du_Jeu_de_Paume_971.jpg), [l’oculus et le numéro de rue](https://commons.wikimedia.org/wiki/File:Montpellier_%2834%29_Boulevard_du_Jeu_de_Paume_972.jpg), [les ferronneries](https://commons.wikimedia.org/wiki/File:Montpellier_%2834%29_Boulevard_du_Jeu_de_Paume_974.jpg) et [les variations de pierre et de volets](https://commons.wikimedia.org/wiki/File:Montpellier_%2834%29_Boulevard_du_Jeu_de_Paume_963.jpg). Ces images servent de références visuelles. Elles ne sont pas plaquées sur les façades.

Les emprises et les pentes de toit viennent du relevé municipal. Les 56 immeubles totalisent 74 776 points de contrôle sur le modèle final. La valeur absolue de l’écart médian par bâtiment atteint au plus 20 cm. Sur cinq bâtiments, le P90 dépasse 2 m et atteint 3,24 m pour B107282. Les écarts locaux restent visibles dans [le rapport](Montpellier-controles.html). Les photos couvrent différentes années. Les couleurs des enduits, les volets ouverts ou fermés, les commerces et les travées hors champ sont des estimations. Les mesures ci-dessous comparent le haut du maillage final au LiDAR. Elles ne mesurent pas la ressemblance des façades.

| Repère | Identifiant | Points LiDAR | Écart médian en m | P90 absolu en m |
|---|---|---:|---:|---:|
| Rotonde de la rue Pagezy | B107370 | 3 184 | +0,12 | 1,48 |
| Brasserie de la gare | B107513 | 938 | +0,18 | 2,25 |
| Angle de Laissac | B105500 | 1 901 | +0,05 | 0,21 |
| N° 1 rue de la République | B107452 | 162 | −0,05 | 0,19 |
| N° 28 et 30 du boulevard | B116377 | 3 959 | +0,15 | 0,78 |
| N° 24 du boulevard | B116116 | 1 532 | +0,04 | 0,91 |

### Version 17 · Lycée Joffre et église Saint-Roch

[Comparer onze vues avant et après](Montpellier-comparaison-v17.html). Le curseur partage deux rendus de la maquette au même angle et sous le même éclairage. Le lien vers la 3D reprend le cadrage choisi.

- [Les annexes nord de Joffre](Montpellier-Joffre-Nord.html) montrent le bâtiment à quatre toits, le réfectoire et le bâtiment longeant la passerelle. Devant celui-ci, [le bassin en demi-lune](Montpellier-Joffre-Bassin.html) reprend le contour hydrographique de l’IGN. L’enveloppe du bâtiment englobait une dalle à la cote 36,27 m qui recouvrait aussi l’eau. Le passage pavé, le bassin et sa margelle sont désormais séparés.
- [La cour d’honneur](Montpellier-Joffre-Cour.html) permet de voir les deux ailes et leurs pignons. [Le parvis du gymnase](Montpellier-Joffre-Arriere.html) donne sur les terrasses et l’escalier. Le [plan du lycée](https://lyceejoffre.net/ftp/plan-lycee.pdf), les [orthophotographies IGN](https://geoservices.ign.fr/bdortho), les [volumes de la Métropole](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier) et le [LiDAR](https://geoservices.ign.fr/lidarhd) ont servi à recaler les bâtiments et les différences de niveau. Le mobilier, les menuiseries, les véhicules et les plantations sont des restitutions.
- [L’église Saint-Roch](Montpellier-Eglise-Saint-Roch.html) et [son parvis](Montpellier-Saint-Roch-Parvis.html) reprennent les volumes mesurés, avec trois portails, une rosace à seize rayons, une horloge, une charpente ouverte et des baies en arc brisé. La [vue de face](https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Roch_-_Montpellier_%28FR34%29_-_2021-07-12_-_4.jpg), les [photos des élévations](https://commons.wikimedia.org/wiki/Category:%C3%89glise_Saint-Roch_de_Montpellier) et le [livret de la DRAC](https://www.culture.gouv.fr/content/download/124097/file/DUO%20Saint%20Roch%20WEB.pdf#page=3) servent de références visuelles. Les ornements et le dessin des vitraux sont interprétés.

| Repère | Identifiant | Mesures sur le maillage final | Écart médian en m | P90 absolu en m |
|---|---|---:|---:|---:|
| Corps principal | B106740 | 5 718 | −0,03 | 0,14 |
| Aile nord | B106735 | 6 902 | −0,02 | 0,17 |
| Aile sud | B106734 | 6 985 | −0,10 | 0,18 |
| Hall à quatre toits | B106755 | 3 154 | −0,03 | 0,11 |
| Annexe à deux niveaux | B106774 | 1 327 | +0,09 | 0,16 |
| Restauration | B106729 | 10 139 | +0,05 | 0,44 |
| Gymnase | B106726 | 19 883 | +0,03 | 0,24 |
| Immeuble du bassin | B106732 | 6 996 | +0,24 | 1,84 |
| Espace | B106746 | 4 831 | +0,25 | 1,90 |
| Église Saint-Roch | B137061 | 2 813 | +0,02 | 2,10 |

Les écarts portent sur les élévations visibles du dessus, en soustrayant la hauteur modélisée de la hauteur LiDAR. Le P90 donne le seuil sous lequel se trouvent 90 % des écarts absolus. Les détails de façade n’entrent pas dans cette mesure.

Les angles complémentaires de la comparaison figurent dans [closeups.js](src/closeups.js). Ils restent accessibles par lien direct sans allonger la visite. En mode photos, ces liens ouvrent la vue de la galerie associée. La lecture depuis les annexes reprend au lycée, même si le Corum est plus proche du bassin.

### Version 16 · Les deux voisins de la Rotonde

Ouvrir [Montpellier-Comedie-Duo.html](Montpellier-Comedie-Duo.html) pour regarder vers la rue de Maguelone. Le Monoprix est à gauche, la Rotonde au centre et le Grand Hôtel du Midi à droite. La Rotonde conserve sa position et son modèle de la version 15. La recherche accepte « Monoprix » et « Grand Hôtel du Midi ».

[Le comparatif de la version 16](Montpellier-comparaison-v16.html) présente douze couples de rendus avant et après à cadrage et lumière identiques. Les vues 363 à 374 figurent dans **Comédie** et **Monuments**. L’archive **Montpellier-384-vues.zip** contient les 374 rendus à 1 600 × 1 000 et leurs crédits.

| Vue | Sujet | Accès direct |
| --- | --- | --- |
| 363 | De part et d’autre de la Rotonde | [Comedie-Duo](Montpellier-Comedie-Duo.html) |
| 364 | Grand Hôtel du Midi | [Grand-Hotel](Montpellier-Grand-Hotel.html) |
| 365 | La mosaïque du Grand Hôtel du Midi | [Midi-Fronton](Montpellier-Midi-Fronton.html) |
| 366 | Les balustres du Grand Hôtel | [Midi-Balcons](Montpellier-Midi-Balcons.html) |
| 367 | L’hôtel sur le boulevard Victor Hugo | [Midi-Hugo](Montpellier-Midi-Hugo.html) |
| 368 | L’entrée du Grand Hôtel | [Midi-Entree](Montpellier-Midi-Entree.html) |
| 369 | Le retour du Midi sur la Maréchaussée | [Midi-Retour](Montpellier-Midi-Retour.html) |
| 370 | Monoprix • Place de la Comédie | [Monoprix](Montpellier-Monoprix.html) |
| 371 | Les arcades de Maguelone | [Monoprix-Arcades](Montpellier-Monoprix-Arcades.html) |
| 372 | Les balcons du Monoprix | [Monoprix-Balcons](Montpellier-Monoprix-Balcons.html) |
| 373 | Les toits du Monoprix | [Monoprix-Toit](Montpellier-Monoprix-Toit.html) |
| 374 | Les trois angles de la Comédie | [Comedie-Toits](Montpellier-Comedie-Toits.html) |

**Monoprix · B140080.** Le balcon filant relie cinq travées sur la place au retour rue de Maguelone. Les vitrines, le bandeau sombre, les lettres rouges, les baies cintrées et les frontons reprennent [la vue de la courbe du tramway en juillet 2023](https://tramwaydemontpellier.net/2023/07/08/8-juillet-2023-a-montpellier-la-station-comedie-commune-aux-lignes-1-et-2-de-tramway-est-temporairement-rayee-de-la-carte-cet-ete/). Les deux versants visibles partagent la même finition en terre cuite. Un châssis vitré occupe le petit pan relevé en toiture.

**Grand Hôtel du Midi · B140104.** La façade sur la Comédie associe une avancée à pans coupés, des balustres en pierre, des panneaux de fleurs et une mosaïque recomposée sur le fronton. Les ferronneries, l’entrée et les enseignes en saillie côté Victor-Hugo s’appuient sur [la galerie de l’hôtel](https://www.grandhoteldumidimontpellier.com/fr/photos) et [la vue de l’hôtel avec la Rotonde](https://commons.wikimedia.org/wiki/File:Grand_Hotel_du_Midi_Montpellier_centre_-_panoramio.jpg).

Les volumes proviennent du [relevé de la Métropole](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier) avec [l’orthophotographie IGN](https://geoservices.ign.fr/bdortho) pour la lecture des couvertures. Les photographies ont servi de références visuelles. Les motifs ont été redessinés pour le modèle. Les reliefs fins, les hauteurs des ouvertures, les parties masquées côté Maréchaussée et certains accessoires de toiture restent des estimations. Les enseignes s’inspirent de prises de vue de dates différentes.

| Contrôle des toitures sur le maillage exporté | Points LiDAR | Médiane LiDAR moins maillage | 90ᵉ centile des écarts absolus |
| --- | ---: | ---: | ---: |
| Monoprix | 2 040 | 0,00 m | 0,80 m |
| Grand Hôtel du Midi | 3 136 | +0,20 m | 0,89 m |

Ces écarts décrivent les hauteurs des surfaces visibles du dessus. Pour contrôler les ornements de façade, le comparatif permet d’ouvrir les photos de référence et de passer des vues de rue aux gros plans.

### Version 15 · L’ancien café de la Rotonde, face à l’Opéra

Ouvrir **Montpellier-Cafe-Rotonde.html** pour retrouver la perspective depuis la Comédie. Dans la maquette, la recherche « café de la Rotonde » mène au même point de vue. La galerie propose ces huit vues dans **Monuments** et **Comédie**. **Montpellier-comparaison-v15.html** présente les versions 14 et 15 avec la même caméra et le même éclairage. **Montpellier-362-vues.zip** rassemble tous les rendus de la visite en 1 600 × 1 000 et leurs crédits.

| Vue | Sujet | Fichier |
| --- | --- | --- |
| 355 | Vue d’ensemble de l’arrondi | Montpellier-Cafe-Rotonde.html |
| 356 | Portes et impostes depuis le parvis | Montpellier-Rotonde-Entree.html |
| 357 | Consoles et verrière de la marquise | Montpellier-Rotonde-Marquise.html |
| 358 | Façade le long des rails, rue de Maguelone | Montpellier-Rotonde-Tram.html |
| 359 | Ferronneries et consoles des deux balcons | Montpellier-Rotonde-Balcons.html |
| 360 | Façade rue de la Maréchaussée | Montpellier-Rotonde-Marechaussee.html |
| 361 | Frontons, colonnes, denticules et attique | Montpellier-Rotonde-Attique.html |
| 362 | Raccord des tuiles et du métal | Montpellier-Rotonde-Toit.html |

Le bâtiment B140076 conserve son implantation et les pans de toit du [relevé 3D de la Métropole](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier). La [photographie aérienne IGN](https://geoservices.ign.fr/bdortho) montre une couverture plus claire sur la partie arrondie. Un solin relie cette partie, interprétée en zinc à joints debout, aux versants en tuile. La pente et le faîtage du volume principal sont conservés.

Les [photographies publiées par Cédric Savy en 2024](https://fr.linkedin.com/posts/cedricsavy_le-centre-sg-private-banking-de-montpellier-activity-7247917862676238336-Zh7R) montrent l’ancien café de la Rotonde après transformation en agence. Elles guident les trois niveaux, les ouvertures, les deux dessins de garde-corps et le couronnement. Les vues [de la marquise](https://commons.wikimedia.org/wiki/File:Auvent_immeuble_1_rue_de_Maguelone,_Montpellier.jpg) et [de la rue de Maguelone](https://commons.wikimedia.org/wiki/File:Rue_de_Maguelone.jpg) complètent la façade côté tramway. Les photos sont des références visuelles. Les ornements, les plaques, les petites émergences de toiture et le rythme des baies moins visibles rue de la Maréchaussée sont des reconstitutions.

Pour les 1 369 mesures du maillage final, la médiane des différences de hauteur LiDAR moins modèle est de −0,03 m. Le 90ᵉ centile des écarts absolus atteint 1,58 m. Une seconde lecture limitée aux 842 points dont les quatre voisins à un mètre restent dans l’emprise du relevé donne 0,19 m à ce même centile. Parmi les 144 écarts de plus de 1,50 m, 126 se trouvent à l’extérieur du contour au sol, dont 86 au niveau des balcons. Les saillies et les détails de façade restent à apprécier sur les vues en perspective.

## Révision du 15 décembre 2026

### Version 14 · Au sud de la Comédie, rues Vanneau et de Verdun

**Montpellier-Entrecote.html** ouvre la vue du carrefour. Dans **Montpellier.html**, appuyer sur **G** et choisir **Verdun et Vanneau**. **Montpellier-comparaison-v14.html** contient les 30 paires de vues des versions 13 et 14 prises aux mêmes positions et sous les mêmes éclairages. La commande Source ouvre une référence documentaire en ligne. Les deux rendus restent disponibles hors ligne. **Montpellier-354-vues.zip** contient les images de la visite en 1 600 × 1 000 et les crédits.

| Vues | Parcours | Accès directs |
| --- | --- | --- |
| 325 à 331 | Rotonde, débouché de la rue de Verdun, terrasses et angle de L’Entrecôte | Montpellier-Verdun.html · Montpellier-Verdun-Pharmacie.html · Montpellier-Entrecote.html |
| 332 à 339 | Rue Vanneau, de Verdun à Baudin | Montpellier-Vanneau.html · Montpellier-Vanneau-Hotel.html · Montpellier-Vanneau-Toits.html |
| 340 à 343 | Baudin et Boussairolles, de la banque à l’immeuble Drapier | Montpellier-Baudin-Toits.html |
| 344 à 348 | Cinéma Diagonal, numéro 7 et toits de Verdun | Montpellier-Diagonal.html · Montpellier-Verdun-Sept.html · Montpellier-Verdun-Toits.html |
| 349 à 354 | Carrefour Ollivier et Clos René, numéros 19 et 33, rue Sérane | Montpellier-Verdun-Ollivier.html · Montpellier-Verdun-33.html |

Les façades sur rue de 62 immeubles et les couvertures de ces immeubles et de 26 volumes voisins ont été reprises. Le découpage des murs et de 1 168 pans provient du [modèle de la Métropole](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier). La [BD ORTHO de l’IGN](https://geoservices.ign.fr/bdortho) aide à distinguer les couvertures. Les pans inclinés en tuile reçoivent une teinte commune par bâtiment. Les terrasses, le dôme et les parties en zinc restent séparés. Les lucarnes côté Baudin, les faîtages et les souches de cheminée sont en relief.

La chaussée, les trottoirs, les caniveaux et le pavage partagent les axes des rues. Les profils de terrain se raccordent au droit des trois carrefours. Le tracé des rues, les points de commerce et des éléments de mobilier s’appuient sur [OpenStreetMap](https://www.openstreetmap.org/#map=19/43.6081/3.8806). La scène comprend des arceaux, des vélos, des bornes, des terrasses et des luminaires.

#### Références et limites

- Le [diagnostic patrimonial Sud-Gare](https://www.montpellier.fr/sites/default/files/2025-03/Diagnostic-AVAP-sud-gare.pdf#page=46) documente les perspectives des rues et, [page 86](https://www.montpellier.fr/sites/default/files/2025-03/Diagnostic-AVAP-sud-gare.pdf#page=86), les façades des numéros 7 et 19.
- Le règlement municipal montre [les devantures de Verdun](https://www.montpellier.fr/sites/default/files/2025-03/Reglement-AVAP-sud-gare.pdf#page=151), [le carrefour Ollivier](https://www.montpellier.fr/sites/default/files/2025-03/Reglement-AVAP-sud-gare.pdf#page=124), [le numéro 33](https://www.montpellier.fr/sites/default/files/2025-03/Reglement-AVAP-sud-gare.pdf#page=143) et [l’immeuble Drapier](https://www.montpellier.fr/sites/default/files/2025-03/Reglement-AVAP-sud-gare.pdf#page=144).
- Les [photographies de Patricia Puech](https://www.architectes-pour-tous.fr/sites/cnoa/files/2025-01/REFS%20PATRICIA%20PUECH%202025.pdf#page=13) illustrent le 7 rue Boussairolles. [Boxoffice Pro](https://www.boxofficepro.fr/le-diagonal-montpellier-cinema-reouverture/) documente le Diagonal.
- Les photographies guident la modélisation. Elles datent de plusieurs années différentes. Les ferronneries, portes, vitrines, affiches, enseignes et le mobilier sont des interprétations. La scène ne garantit pas l’occupation commerciale à une date précise.
- Le contrôle du dessus des 62 immeubles donne, par immeuble, un écart médian de hauteur compris entre −0,43 et +0,43 m par rapport au modèle de surface LiDAR. Des écarts locaux plus élevés restent visibles dans la colonne P90 du CSV. Ce contrôle ne mesure pas la fidélité des façades. Parmi les 26 volumes complémentaires, l’annexe B140075 (23 m²) conserve le signalement sur sa hauteur et son emprise. Une couronne d’arbre recouvre une partie de la cour sur la photo aérienne. Le toit reste à la cote du relevé municipal.

### Version 13 · Rue Foch, Babote, Victor-Hugo et jardins de la rue de l’École-de-Médecine

**Montpellier-Rue-Foch.html** ouvre la perspective vers l’Arc de Triomphe. Dans **Montpellier.html**, appuyer sur **G** puis choisir **Monuments**. Les vues 289 à 324 correspondent à la version 13. **Montpellier-comparaison-v13.html** propose les 36 paires avec un curseur et un lien vers la source de chaque vue. Les deux versions ont la même caméra et le même éclairage. **Montpellier-324-vues.zip** contient les 324 rendus en 1 600 × 1 000 et les crédits.

| Vues | Secteur | Raccourcis à conserver à côté de Montpellier.html |
| --- | --- | --- |
| 313 à 324 | Rue Foch, du Peyrou à la place des Martyrs de la Résistance | Montpellier-Rue-Foch.html · Montpellier-Foch-Sol.html · Montpellier-Foch-Dome.html |
| 289 à 301 | Tour de la Babote et bâtiments du square | Montpellier-Babote.html · Montpellier-Babote-Square.html |
| 302 à 306 | Boulevard Victor-Hugo et rue Diderot | Montpellier-Hugo-Diderot.html |
| 307 à 312 | Jardins en face de la faculté de médecine | Montpellier-Jardins.html · Montpellier-Petit-Jardin.html |

**Rue Foch.** Le profil de la chaussée prolonge celui du pont de la porte du Peyrou. Les [photos de la rue](https://commons.wikimedia.org/wiki/Category:Rue_Foch_(Montpellier)), le [projet de la Ville](https://www.montpellier.fr/actions/grands-projets/foch-prefecture) et les [plans de l’atelier Osty](https://www.osty.fr/download/projets/view/41/rue-foch-et-place-des-martyrs-de-la-resistance) guident le traitement des bordures, du séparateur central, des pieds d’arbres, des traversées et du raccord à la place. Les 36 pans de façade sélectionnés sur 22 immeubles ont des travées, des vitrines et des balcons adaptés à leurs largeurs. Sur [l’angle face au palais](https://commons.wikimedia.org/wiki/File:Montpellier_Rue_Foch_1.jpg), les ferronneries tournent avec le mur. Le dôme mesuré reçoit des nervures et les combles retrouvent leurs lucarnes.

**Babote.** Le volume fermé du relevé municipal est remplacé par [la porte côté boulevard](https://commons.wikimedia.org/wiki/File:Montpellier_Tour_de_la_Babotte_Face_Sud-Est_4.jpg), une voûte traversante et la [double arcade côté square](https://commons.wikimedia.org/wiki/File:Montpellier_Tour_de_la_Babotte_Face_Nord-Ouest_1.jpg). La [notice Mérimée](https://pop.culture.gouv.fr/notice/merimee/PA00103606) et les [Journées du patrimoine](https://jep.montpellier.fr/lieu/montpellier/tour-de-la-babote) documentent la balustrade et les deux escaliers. Des passerelles relient les tourelles à l’observatoire. Le square et les rues voisines reprennent les pans de huit bâtiments, ainsi que deux tronçons du rempart.

**Victor-Hugo.** Les revêtements se prolongent sur les 17 mètres qui manquaient entre la trémie et la rue Diderot. Le raccord reprend les axes du [plan des voies](https://www.openstreetmap.org/#map=19/43.6071/3.8771) et la séparation de la [galerie cyclable](https://encommun.montpellier.fr/index.php/articles/2025-11-29-sous-la-place-de-la-comedie-montpellier-ouvre-sa-premiere-galerie-cyclable). Les façades et les toitures de quatre immeubles au carrefour sont reprises.

**Jardins.** Le cœur d’îlot derrière les bâtiments qui font face à la faculté est aménagé en plusieurs niveaux. L’[orthophoto IGN](https://geoservices.ign.fr/bdortho) et les hauteurs de surface guident la distribution de 44 arbres. Les façades côté jardins, la verrière et les toits s’appuient sur onze bâtiments du [relevé métropolitain](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier). Les photos du [Petit Jardin](https://www.montpellier-tourisme.fr/sejourner/ou-manger/tous-les-restaurants/restaurant-le-petit-jardin-montpellier-fr-3835228/) servent de référence pour la terrasse.

**Limites du relevé.** Les sources couvrent plusieurs années. Le détail des menuiseries, les noms de commerces, le mobilier et les allées sous la végétation sont interprétés. Les contrôles LiDAR mesurent les surfaces supérieures. La précision de chaque ouverture ou ornement reste à vérifier sur place.

| Volume | Médiane signée V13 | P90 absolu V12 | P90 absolu V13 |
| --- | ---: | ---: | ---: |
| Dôme face au palais B137086 | +0,18 m | 0,96 m | 0,93 m |
| Tour de la Babote B140033 | −0,23 m | 6,76 m | 5,51 m |
| Immeuble à l’est du square B139984 | +0,11 m | 9,45 m | 9,51 m |
| Aile à verrière B138296 | −0,05 m | 0,28 m | 0,27 m |

Les écarts les plus marqués près de la tour se concentrent sur des bords de toiture et au contact des arbres. Le rapport conserve les mesures et le signalement du pan de rempart B139952 dont le relevé initial ne couvre que le contour.


### Version 12 · De l’Opéra à la faculté de médecine

Dans **Montpellier.html**, appuyer sur **G** et choisir **Monuments** pour parcourir les 44 nouveaux points de vue. **Montpellier-comparaison-v12.html** les propose aussi sous forme de paires avant et après. Le curseur compare le même angle et le même éclairage dans les versions 11 et 12. Le bouton **Source** ouvre une référence en ligne. Les deux rendus restent disponibles hors ligne. **Montpellier-288-vues.zip** contient les images en 1 600 × 1 000 et les crédits.

| Secteur | Raccourcis à conserver à côté de Montpellier.html |
| --- | --- |
| Faculté de médecine, jardin, cour et cathédrale | [Pont de la faculté](Montpellier-Medecine.html) · [Cour](Montpellier-Cloitre.html) · [Parvis](Montpellier-Saint-Pierre.html) |
| Palais de justice et ancienne prison | [Terrasse Vialleton](Montpellier-Vialleton.html) · [Arrière](Montpellier-Tribunal.html) |
| Préfecture | [Hôtel de Ganges](Montpellier-Prefecture-Portail.html) · [Rue Bonnier-d’Alco](Montpellier-Prefecture-Arriere.html) |
| Opéra Comédie et rues voisines | [Place Molière](Montpellier-Opera.html) · [Étuves](Montpellier-Etuves.html) · [Boulevard Victor-Hugo](Montpellier-Hugo.html) |

#### Terrain et façades

- **Faculté** · Les vues 280 à 288 relient le jardin bas à la promenade, au pont de l’entrée et aux marches de Saint-Pierre. La pente suit le boulevard Henri-IV. Trois immeubles voisins reçoivent des façades adaptées aux pans du relevé. La cour d’honneur retrouve son sol, ses arcades en périphérie, ses bancs et ses cyprès. Les références principales sont [la façade photographiée par PierreSelim](https://commons.wikimedia.org/wiki/File:Facult%C3%A9_de_m%C3%A9decine_de_Montpellier_-_2012-08-26_-_01.jpg) et [la cour dans la brochure de l’Université de Montpellier, page 23](https://facmedecine.umontpellier.fr/wp-content/uploads/2021/06/Brochure-commerciale-AG-V2-1.pdf#page=23).
- **Palais** · Les vues 273 à 279 suivent les deux côtés, les cours et le plan en croix de l’ancienne prison. La [vue du Peyrou de 1918](https://commons.wikimedia.org/wiki/File:1918._Vue_%C3%A0_Montpellier._P%C3%A9rou_et_Palais_de_justice_-_Fonds_Trutat_-_51Fi390.jpg) et une [photographie de la cour d’appel](https://commons.wikimedia.org/wiki/File:Cour_d%27Appel_de_Montpellier_-_52276166621.jpg) renseignent sur les assises et percements. Les travées intérieures sont estimées. Le toit principal garde la couleur de tuile unie choisie précédemment, même si des parties apparaissent gris clair en vue aérienne.
- **Préfecture** · Les vues 264 à 271 couvrent le portail et le balcon de [l’ancien hôtel de Ganges, rue Cambacérès](https://commons.wikimedia.org/wiki/Category:Rue_Cambac%C3%A9r%C3%A8s_%28Montpellier%29), le retour sur Chabaneau, les grilles côté Marché aux Fleurs, les bureaux et les cours arrière. Les volumes en retrait et les toits suivent le [relevé métropolitain](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier) et l’[orthophotographie IGN](https://geoservices.ign.fr/bdortho).
- **Opéra** · Les vues 245 à 263 et 272 montrent les deux ailes, la place Molière et les rues jusqu’à l’Observatoire. La rue des Étuves longe le théâtre. Le [dessin du CAUE de l’Hérault, pages 7 et 8](https://www.fncaue.com/wp-content/uploads/2015/10/doc_ped_opera_CAUE_34.pdf#page=7) et les [photographies de la salle Molière, pages 4 et 7](https://www.opera-orchestre-montpellier.fr/wp-content/uploads/2026/01/Guide-lieu_SalleMoliere_Light.pdf#page=4) documentent les ouvertures, les portes et la rampe des artistes. Les abords incluent les rues Diderot et Richelieu, le [Crédit Lyonnais](https://commons.wikimedia.org/wiki/File:Credit_Lyonnais_-_panoramio.jpg), la brasserie et la Caisse d’Épargne. Les accès à la [galerie cyclable de la Comédie](https://encommun.montpellier.fr/index.php/articles/2025-11-29-sous-la-place-de-la-comedie-montpellier-ouvre-sa-premiere-galerie-cyclable) et au parking se séparent sur le boulevard Victor-Hugo. La modélisation s’arrête après les premiers mètres couverts.

#### Vérifications de la version 12

Les écarts ci-dessous concernent les altitudes des surfaces vues du dessus. La dernière colonne donne le décalage médian signé par rapport au LiDAR. Les ouvertures, les décors sculptés, la végétation et certaines devantures sont des restitutions interprétées. Le contrôle des hauteurs ne permet pas d’en mesurer la fidélité.

| Enveloppe municipale | P90 V11 | P90 V12 | Médiane signée V12 |
| --- | ---: | ---: | ---: |
| Faculté B139043 | 0,65 m | 0,63 m | −0,02 m |
| Palais B139063 | 1,08 m | 1,11 m | +0,04 m |
| Préfecture B142758 | 2,36 m | 2,21 m | +0,12 m |
| Opéra B140050 | 0,69 m | 0,71 m | −0,10 m |

Les [tests des monuments](tests/monuments.js) contrôlent les sommets des baies sur huit pans, l’absence d’arcade suspendue au centre de la cour, les deux niveaux de la promenade et les deux voies de la trémie sur 62 profils espacés d’un mètre. Le [contrôle des places](Montpellier-Places.html) inclut les trois emprises de Molière, du Château et de Saint-Pierre.


### Version 11 · Préfecture et places de l’Écusson

Ouvrir **Montpellier-Places.html** pour parcourir les 37 lieux du contrôle, leurs interventions et les bâtiments signalés. **Montpellier-Prefecture.html** ouvre le toit vu de trois quarts et **Montpellier-Martyrs.html** donne une vue d’ensemble. **Montpellier-Foch.html**, **Montpellier-Chabaneau.html** et **Montpellier-Saint-Come.html** ouvrent les détails de ces trois sites. Garder ces fichiers à côté de **Montpellier.html**. Dans la maquette, **G** puis **Places** donne accès aux 30 nouvelles vues. Le curseur de **Montpellier-comparaison-v11.html** compare 36 cadrages identiques des versions 10 et 11. **Montpellier-244-vues.zip** rassemble les images en 1 600 × 1 000.

#### Le pavillon de l’horloge

L’enveloppe municipale et le décor de la grande lucarne se recouvraient. La sélection dans [prefecture-roof.mjs](scripts/prefecture-roof.mjs) retire les pans supérieurs du pavillon avant la construction de la couverture à quatre pans. La toiture s’interrompt autour de la lucarne centrale. Les joints en relief, deux œils-de-bœuf, les volutes, les balustres et le fronton cintré reprennent les silhouettes de la [photo de Jean-Louis Zimmermann](https://commons.wikimedia.org/wiki/File:(MONTPELLIER%2CFR84)_(14752821568).jpg) et des [photographies de l’atelier Osty](https://www.osty.fr/download/projets/view/41/rue-foch-et-place-des-martyrs-de-la-resistance). Les tuiles des ailes suivent les pans du relevé. Les petits volumes du toit s’appuient sur les points hauts du modèle de surface à 50 cm et la [BD ORTHO](https://geoservices.ign.fr/bdortho). Les sections des souches, l’aspect métallique et les motifs sculptés sont interprétés.

#### Les abords de la préfecture

Les vues 215 à 222 montrent le nouvel aménagement de la place, documenté par [la Ville](https://www.montpellier.fr/actions/grands-projets/foch-prefecture) et [En Commun, janvier 2026, p. 5](https://encommun.montpellier.fr/sites/default/files/magazines/en-commun-2026-01_0.pdf#page=5). Le bassin circulaire visible sur les photographies plus anciennes laisse la place à trois plateaux, à leurs assises de pierre et aux 145 jets. Le modèle représente 145 plaques sans inscriptions. La grille précise des jets, la hauteur de l’eau, les ressauts et les parties souterraines des accès sont indicatifs. Seules les entrées du parking sont modélisées.

Neuf bâtiments ont des [façades redessinées](scripts/martyrs-fronts.mjs) le long de leur tracé, y compris les angles courbes de la banque et de La Poste. Les enseignes et les stores évoquent les commerces repérés à différentes dates. Le Marché aux Fleurs retrouve le bassin à son emplacement dans la photographie aérienne. À Chabaneau, la statue et les ornements de la fontaine sont une évocation de la [fiche de la Ville](https://www.montpellier.fr/territoire/lieux-equipements/fontaine-chabaneau) et de la [photographie de la sculpture](https://commons.wikimedia.org/wiki/File:Fontaine_pr%C3%A9fecture_Montpellier.jpg).

#### Les places et les plans

Le [répertoire des places](src/square-sites.js) comprend les places nommées, des parvis, plusieurs plans et les abords immédiats de l’Écusson. Sur les 37 emprises examinées, 32 ont reçu une correction du terrain et 31 un nouveau pavage. Castellane conserve sa trame spécifique. Les cinq secteurs de la Comédie, de Giral, du Peyrou, de Laissac et d’Édouard Adam conservent leurs aménagements précédents. À la Canourgue, le belvédère suit le mur de soutènement qui domine la rue. La [coupe publiée par le CNFPT](https://www.cnfpt.fr/sites/default/files/urbpn_11_montpellier_etude-de-cas.pdf#page=12) et le terrain à 50 cm permettent de distinguer les niveaux. À Saint-Pierre, une volée de 14 marches longe le mur. Les largeurs, les paliers et les garde-corps sont reconstitués. La coupole de Saint-Côme garde les pans du relevé, avec des détails guidés par [la vue de la place](https://commons.wikimedia.org/wiki/File:Place_St_Come_Montpellier_(28157726248).jpg) et la [monographie de la DRAC](https://www.culture.gouv.fr/content/download/365703/pdf_file/Duo_St_Come_2024_12.pdf?inLanguage=fre-FR&version=1).

Les points de mobilier, fontaines, commerces, escaliers et murs intègrent les données © [contributeurs d’OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0, [extrait du centre](https://api.openstreetmap.org/api/0.6/map?bbox=3.8706,43.6052,3.8824,43.6164) en Lambert-93 après conversion. La sélection et les coordonnées utilisées sont dans les scripts de génération. Les petits bassins, les terrasses et les ornements courants des façades sont stylisés. Les références visuelles ne décrivent pas toutes la même année.

#### Contrôle de la version 11

**Montpellier-places.csv** détaille les 59 579 mesures de pente et les bâtiments par secteur. Chaque emprise est un rectangle orienté de recherche. Le contrôle inclut les bâtiments dont une limite passe dans ce rectangle ou à moins de quatre mètres, ainsi que les volumes traités directement. Les secteurs se chevauchent. Le total sans doublons est de 345 bâtiments contrôlés et 185 concernés par des travaux de façade ou de couverture, y compris des ajouts procéduraux. Les six signalements renvoient aux contrôles de la maquette complète. Le sol est échantillonné au pas d’un mètre hors emprises bâties, bassins et trémies modélisées. Les variations calculées sur deux mètres peuvent traverser un mur ou deux niveaux superposés. Ces mesures servent à repérer les transitions à examiner et ne donnent pas la pente accessible d’un itinéraire.

| Surface haute du bâtiment entier | P90 V10 | P90 V11 | Médiane signée V11 |
| --- | ---: | ---: | ---: |
| Préfecture B142758 | 2,46 m | 2,36 m | +0,13 m |
| Angle de la rue Foch B138293 | 1,20 m | 0,85 m | +0,04 m |
| La Poste B142760 | 2,74 m | 2,49 m | −0,02 m |
| Saint-Côme B137071 | 0,93 m | 0,97 m | +0,13 m |

Le contrôle de la préfecture porte sur 14 226 échantillons du modèle final. À Saint-Côme, les premières lucarnes dépassaient la courbure du dôme. Leur recul a réduit le P90 intermédiaire de 1,46 m à 0,97 m. La position des arêtes, les surplombs et l’ajout de détails modifient les points comparés. Ces écarts portent sur la géométrie haute et ne mesurent ni les couleurs ni la ressemblance d’une façade.

### Version 10 · De l’avenue Frédéric-Mistral au Corum

Ouvrir **Montpellier-Mistral.html** pour arriver au-dessus de l’office de tourisme, **Montpellier-Esplanade.html** pour le parvis du Corum ou **Montpellier-Mermoz.html** pour les maisons. Garder les raccourcis à côté de **Montpellier.html**. Dans la maquette, **G** puis **Esplanade** affiche les 26 nouvelles vues. Le curseur de **Montpellier-comparaison-v10.html** compare les versions 9 et 10 sous 34 angles, à cadrage et éclairage identiques. **Montpellier-214-vues.zip** réunit toutes les images en 1 600 × 1 000.

#### Entre l’office de tourisme et le boulevard d’Antigone

Les vues 201 à 206 commencent à `#mistral`. Le terrain à la maille de deux mètres reliait directement le fond de la trémie aux trottoirs. Ce raccord formait des triangles inclinés le long des deux rives. Le modèle sépare maintenant les deux promenades, les murs de soutènement, la rampe et la dalle au-dessus de l’entrée. La descente passe de 35,12 m à 30,12 m NGF sur environ 82 m. La courbe entre les hauteurs de référence est interpolée. Le passage piéton et les trottoirs se raccordent au tablier du pont. La bande devant les immeubles, classée comme toiture dans les volumes municipaux, reçoit un dallage.

Le partage des circulations s’appuie sur [le projet de traversée, page 39](https://participer.montpellier.fr/sites/default/files/2022-02/Pr%C3%A9sentation%20RP%232%20Com%C3%A9die%20Esplanade%2002%2002%202022.pdf#page=39) et [l’ouverture de la galerie cyclable](https://encommun.montpellier.fr/index.php/articles/2025-11-29-sous-la-place-de-la-comedie-montpellier-ouvre-sa-premiere-galerie-cyclable). Seuls les douze premiers mètres couverts sont représentés. Le portail, la signalétique, les couleurs de chaussée, les plantations et le mobilier sont des interprétations. Les tuiles sont calculées dans la direction de chaque pan pour éviter les images de toits décalées sur les façades.

Derrière le Pavillon populaire, `#monument-aux-morts` montre le perron et la colonnade. L’emprise et les niveaux s’appuient sur l’orthophoto et le modèle de surface. Les piliers et les pots à feu reprennent la [description de la DRAC Occitanie](https://www.culture.gouv.fr/Media/Regions/Drac-Occitanie/Files/Doc-Pat/MH/MAM-2018/Herault-Montpellier) et la [notice de la Ville](https://www.montpellier.fr/territoire/lieux-equipements/esplanade-charles-de-gaulle). Les ornements sont simplifiés. Les inscriptions et la crypte ne sont pas reproduites.

#### Parvis, terrasses et maisons

Les vues 181 à 200 couvrent le parvis et ses abords. À `#esplanade-corum`, l’entrée Berlioz et la promenade haute sont séparées par quatre mètres de dénivelé. Les paliers, les retours d’escalier, les deux passerelles et l’accès au tram ont chacun leur surface. Les murs suivent le jardin de Sully et la descente vers le boulevard de Bonnes Nouvelles. Les [accès](https://www.corum-montpellier.com/fr/acces), la [photothèque du Corum](https://www.corum-montpellier.com/fr/phototheque), le [projet de la Ville](https://www.montpellier.fr/actions/grands-projets/comedie-esplanade) et les [photographies du boulevard](https://commons.wikimedia.org/wiki/Category%3ABoulevard_Bonne_Nouvelle_%28Montpellier%29) donnent les principaux repères. Les pentes entre les points relevés, les détails des garde-corps et les plantations hors inventaire sont reconstitués.

Le périmètre englobe désormais 61 bâtiments supplémentaires. Les vues `#maisons-mermoz`, `#impasse-gelly` et `#jardins-mermoz` montrent les maisons des numéros impairs de 1 à 9 de l’avenue Jean-Mermoz et la rangée de l’impasse Cité Gelly. À l’ouest, la vue `#sully` montre les volumes bas du boulevard. Les contours et les toitures proviennent du [relevé 3D municipal](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier). L’aspect des baies, des clôtures et des jardinets reste approximatif.

Les contrôles de [Mistral](tests/mistral.js) et du [Corum](tests/corum.js) échantillonnent les triangles du terrain sous les cheminements et les chaussées. Ils vérifient aussi, dans les coordonnées centimétriques du fichier exporté, les quatre bords des deux voies de la rampe, les niveaux des marches du Corum et les rails du viaduc. Ces contrôles détectent des intersections et des ruptures de pente. Ils ne certifient pas les dimensions réelles de chaque ouvrage.

#### Gaumont et place Castellane

**Montpellier-Gaumont.html** mène à la vue 207, depuis le passage à gauche du cinéma. L’ancien modèle avait supprimé un mur de 70,49 m dans sa totalité lors de l’ajout des vitrines. Le mur suit à nouveau le tracé relevé, avec des baies aux deux extrémités. Les vues 208 à 210 montrent le lanternon, la verrière, les frontons arrondis et la couverture des deux grands pans. Le relief du toit et les sept trémies reprennent les polygones du relevé. Les matériaux, les châssis et les accessoires de couverture sont interprétés à partir de la photographie aérienne et de [la façade photographiée par Zairon](https://commons.wikimedia.org/wiki/File:Montpellier_Place_de_la_Com%C3%A9die_21.jpg). Les panneaux publicitaires et l’enseigne historique correspondent à des époques différentes.

**Montpellier-Castellane.html** commence sur la place, côté terrasses. Les vues 211 à 214 montrent les deux façades des Halles. La [vue des portes et du stationnement vélo](https://commons.wikimedia.org/wiki/File:Halles_Castellane_-_Montpellier_(FR34)_-_2021-07-12_-_1.jpg) et la [présentation municipale des aménagements](https://encommun.montpellier.fr/sites/default/files/magazines/en-commun-2019-07_0.pdf#page=27) guident le dessin du parvis, des grilles et des encadrements. Le fleuriste, les primeurs et les terrasses évoquent [l’activité du marché](https://www.montpellier-tourisme.fr/decouvrir/vins-et-gastronomie/ou-faire-son-marche/halles-et-marches-a-montpellier/). Les emplacements des stands, les devantures et le mobilier sont indicatifs.

Chaque bâtiment possède désormais sa propre [valeur initiale](scripts/palettes.json) pour le choix des teintes, des fenêtres et du décor. Les bâtiments déjà présents conservent les valeurs de la version 9. Cette séparation évite que la reconstruction d’une maison à l’est de l’Esplanade modifie les façades de la faculté de médecine et du palais de justice.

#### Navigation

Le curseur de saisie apparaît pendant le geste et disparaît au relâchement. La carte et la boussole interrompent le déplacement en cas de perte de capture, de changement de fenêtre ou d’annulation par **Échap**. Le déplacement suit la pente moyenne de la rue pour éviter un saut de caméra au passage d’une trémie. Le calcul ne modifie ni le terrain rendu, ni les mesures du rapport. Les petits ornements éloignés reviennent à l’arrêt du mouvement.

### Version 9 · De la gare au Peyrou, le Corum et la nouvelle mairie

Ouvrir **Montpellier.html** et appuyer sur **G**. Trois filtres donnent accès aux secteurs de cette révision. **Montpellier-comparaison-v9.html** présente 30 paires de rendus sous le même angle et le même éclairage. Le curseur permet de passer de la version 8 à la version 9. Le bouton **Ouvrir cette vue en 3D** ouvre la scène à cet endroit si les deux fichiers sont dans le même dossier. Les 180 vues en 1 600 × 1 000 sont réunies dans **Montpellier-180-vues.zip**.

#### Gare → Peyrou

Les vues 151 à 163 suivent les voies depuis la rue de la République et les halles Laissac jusqu’à l’arrêt Peyrou – Arc de Triomphe. La visite commence à `#republique-ouest`. Avancer avec la flèche de la galerie. Les vues de détail comprennent `#soleil` à Observatoire, `#jeu-paume`, `#courreau`, `#ledru-rollin`, `#arc-tram` et `#quai-peyrou`.

Les tracés municipaux par sens guident le pavage et les bordures. La rue monte de 26 à 45 m NGF sur ce parcours. Le modèle sépare la rue Foch et les rails sous le pont Vialleton. Les deux voies partagent le profil en travers. Dans les tronçons communs à plusieurs lignes, les rails coïncidents ne sont dessinés qu’une fois. Les positions des palmiers viennent de l’inventaire arboré. L’emprise de la maquette s’étend aux îlots qui bordent les boulevards et à la partie des Beaux-Arts face au Corum.

Les [photos des stations de la ligne 4](https://tramwaydemontpellier.net/ligne-4/) ont servi à dessiner les abris, les bordures de quai et les accès. Les décors des rames reprennent les motifs du [dossier des lignes 3 et 4](https://viamontpellier.fr/wp-content/uploads/2022/07/2012-04-Inauguration-ligne-3-et-4.pdf#page=25) et des [photographies de la ligne 5](https://encommun.montpellier.fr/articles/2025-11-16-ligne-5-stephane-poncet-de-tam-veille-sur-les-nouvelles-rames). Les livrées, les girouettes, les aiguillages, les équipements de quai et la position des voyageurs sont des évocations. La scène représente plusieurs rames à l’arrêt, sans simulation d’horaires.

#### Corum

Les vues 164 à 172 couvrent les [accès du palais](https://www.corum-montpellier.com/fr/acces) depuis l’Esplanade et l’allée des Républicains espagnols, puis les quais des lignes 1, 2 et 4. Les points de vue `#corum-entree`, `#corum-portes`, `#corum-drapeaux`, `#corum-ouest` et `#corum-auvent` montrent les deux volées décalées, le palier haut, les entrées vitrées, la passerelle et la charpente de la verrière. La [photothèque du Corum](https://www.corum-montpellier.com/fr/phototheque) donne les références de la façade courbe et du front sur l’Esplanade. Le relevé municipal distingue les quatre appuis de la couverture de 16 × 64 m. Les contreventements et la disposition des drapeaux sont interprétés.

#### Mairie de Montpellier

Les vues 173 à 180 font le tour de l’Hôtel de Ville. Commencer à `#georges-freche`, puis regarder `#mairie-entree` et `#mairie-soir` pour les brise-soleil et le porche. `#mairie-patios` montre la couverture et `#mairie-bassin` donne sur le volume suspendu. Le modèle s’appuie sur les [photos et la coupe des Ateliers Jean Nouvel](https://www.jeannouvel.com/projets/hotel-de-ville/), les [détails d’enveloppe de RFR](https://www.rfr.fr/projets/hotel-de-ville-de-montpellier) et les [vues des panneaux et des treillis d’Apex Energies](https://www.apexenergies.com/realisations/toitures/marie-montpellier/). Les clichés de cette révision ont servi au dessin. Les matériaux, les reflets du vitrage et les éclairages sont reconstitués.

#### Lecture des contrôles de la version 9

| Élément | Identifiant | Médiane LiDAR moins maillage | P90 absolu |
|---|---|---:|---:|
| Palais des congrès | B140475 | −0,03 m | 0,66 m |
| Verrière des quais | B140472 | +0,10 m | 0,20 m |
| Mairie, volume principal | B100663 | +0,05 m | 2,18 m |
| Mairie, partie centrale du second patio | batiment.20487492 | −8,72 m | 33,75 m |

Ces mesures concernent les surfaces supérieures. Elles ne permettent pas de qualifier la précision des façades. Les écarts d’emprise pour la mairie et la verrière sont conservés dans le rapport car les volumes surplombent largement les appuis. Le modèle de surface varie fortement sous la couverture ajourée du second patio. Les rangées voisines, l’orthophoto et les vues du fabricant guident la reconstitution des panneaux. Leur hauteur centrale reste incertaine. Le dessin des galeries, des berges et des espaces sous les surplombs est une interprétation. Les façades courantes des rues sont générées à partir des emprises, des hauteurs et de familles de fenêtres et de devantures.

### Version 8 · De Joffre à Saint-Roch

Ouvrir **Montpellier-comparaison-v8.html** pour comparer les versions 7 et 8 sous 32 angles identiques. La première vue montre **Paris-Montpellier**. Faire glisser le curseur, puis choisir **Ouvrir cette vue en 3D** pour visiter le lieu. Les deux fichiers HTML doivent rester dans le même dossier. La version 7 s’arrêtait avant Saint-Roch. Au-delà de cette limite, le côté gauche du comparatif montre la photographie aérienne sur le terrain.

Dans **Montpellier.html**, appuyer sur **G** pour ouvrir la galerie. Le filtre **Comédie** regroupe les nouvelles vues de Joffre, numérotées de 119 à 127. Le filtre **Saint-Roch** donne accès aux vues 128 à 150, du grand magasin jusqu’aux terrasses de Higher Roch. Les liens commençant par `#` s’ajoutent au nom du fichier ou à l’adresse du site. Les vues fixes sont réunies dans **Montpellier-150-vues.zip**.

#### Paris-Montpellier au 6 rue de Maguelone

- **Depuis la rue** · `#paris-montpellier` et `#paris-soir`. La silhouette du grand magasin s’appuie sur [la carte postale publiée par la Métropole](https://encommun.montpellier.fr/articles/2025-12-25-un-noel-1900) et les [photos du Capoulié](https://encommun.montpellier.fr/articles/2025-11-05-les-clefs-du-capoulie-confiees-sostrene-grene). L’enseigne ancienne et la coupole sont rétablies dans la rue contemporaine, avec le tram.
- **En toiture** · `#enseigne-paris`. Les lettres suivent la corniche au-dessus des trois frontons courbes. Les volutes, les cartouches et les nervures sont modélisés en relief. L’inscription NOUVEAUTÉS est conservée. La couleur des lettres et l’éclairage du soir relèvent d’une interprétation.
- **Sous la marquise** · `#marquise-paris`. Les nervures rayonnent au-dessus de la porte d’angle. Les consoles, les grandes verrières et le rythme des sept travées côté Maguelone suivent les [vues récentes de la façade](https://encommun.montpellier.fr/articles/2026-02-07-lenseigne-danoise-sostene-grene-ouvre-au-capoulie). La porte, les globes et les marchandises sont évocateurs de l’époque. L’intérieur du magasin n’est pas visité.

#### Lycée Joffre et espaces publics

- **Depuis le jardin** · `#passerelle-comte`, `#entree-joffre` et `#horloge-joffre`. Le tablier bombé de la [passerelle Auguste-Comte](https://www.massifcentralferroviaire.com/fiches/fichepas.php?VARpasserellesID=30) mène à la loge, au portail et à la pergola. La [vue du lycée](https://www.lyceejoffre.net/ftp/plan_climat.pdf#page=1) et [la photographie de la citadelle](https://commons.wikimedia.org/wiki/File:Citadelle_Joffre.JPG) guident les baies, la brique, la pierre et l’horloge.
- **De l’autre côté du porche** · `#passage-joffre`, `#cour-joffre` et `#bastions-joffre`. Les allées, les arbres, les pelouses et les soutènements rejoignent les ailes de la cité scolaire. Les plantations sont en partie déduites de la photographie aérienne.
- **Vers le Corum** · `#passerelle-citadelle`, `#tranchee-joffre`, `#champ-de-mars`. Le profil du terrain distingue les deux passerelles, les voies ferrées, la chaussée et le tram. Le bord du plan d’eau a été renivelé. Voir la [coupe des circulations du CAUE](https://www.les-caue-occitanie.fr/sites/default/files/De-memoire-de-ville2018.pdf#page=7).

#### De la Comédie aux quais

- **Rue de Maguelone** · `#maguelone`, `#temple-maguelone`, `#square-planchon`, `#tram-saint-roch` et `#place-gibert`. L’axe passe devant les commerces, [le temple](https://www.aotm.fr/wp-content/uploads/2017/07/2017-07-22-Plaquette-AOTM.pdf#page=2) et [le square Planchon](https://www.les-caue-occitanie.fr/sites/default/files/De-memoire-de-ville2018.pdf#page=31). Les quais de tram, le carrefour et la liaison vers le pont de Lattes ont leurs propres profils de pente.
- **Gare Saint-Roch** · `#gare-saint-roch`, `#portique-gare`, `#nef-saint-roch` et `#verriere-saint-roch`. Les huit colonnes, les portes, l’horloge et le bandeau vitré reprennent la [façade](https://commons.wikimedia.org/wiki/File:Gare_Saint_Roch_de_Montpellier.jpg). Les 61 arcs sur 192 m suivent la [description du constructeur](https://www.briand.fr/realisation/gare-saint-roch/). La lumière filtrée par la membrane et les aménagements du [hall](https://commons.wikimedia.org/wiki/File:La_gare_de_Montpellier_Saint-Roch_-_Le_hall_(Mai_2016).jpg) sont reconstitués.
- **Depuis les voies** · `#quais-saint-roch`, `#train-saint-roch`, `#pont-sete`, `#escalier-gare` et `#gare-sud`. Le hall surélevé franchit les six voies. Le dessin des équipements, les informations des écrans, les voyageurs et la rame régionale sont illustratifs. Voir [la gare et ses différents niveaux](https://www.les-caue-occitanie.fr/sites/default/files/De-memoire-de-ville2018.pdf#page=28).
- **Autour du pont de Sète** · `#belaroia`, `#higher-roch` et `#terrasses-roch`. Les repères comprennent le [Belaroïa](https://belaroiahotel.fr/wp-content/uploads/2024/10/Dossier-de-presse-Belaroia-Hotel.pdf#page=3), le [parking à résille de céramique](https://www.bazed.fr/wp-content/uploads/2015/11/evolutivite-parking-de-la-gare-saint-roch.pdf) et [City Roch](https://brenac-gonzalez.fr/projets/montpellier-saint-roch-lot-iii/). Les emprises de chantier de 2020 ont été réinterprétées à partir du LiDAR et des photographies. Les ondulations et les voiles des terrasses de Higher Roch sont approchées.

#### Vérification de la version 8

Les contrôles lisent la géométrie exportée. Ils vérifient entre autres la continuité du tablier Auguste-Comte, l’ouverture du porche, l’arc de l’enseigne, les pentes du tramway, les deux appuis de chacun des 61 arcs de la nef et les six paires de rails. Les comparaisons suivantes portent sur les hauteurs visibles du dessus. Le LiDAR a aussi guidé la construction. Ces chiffres ne mesurent ni la ressemblance des façades, ni la fidélité historique.

| Ensemble | Identifiant | Points | Médiane LiDAR moins maquette en m | P90 absolu en m |
| --- | --- | ---: | ---: | ---: |
| Paris-Montpellier | B140081 | 3 069 | +0,04 | 2,12 |
| Joffre, corps principal | B106740 | 5 718 | −0,03 | 0,14 |
| Joffre, aile nord | B106735 | 6 696 | −0,02 | 0,17 |
| Joffre, aile sud | B106734 | 6 739 | −0,10 | 0,17 |
| Joffre, cour circulaire | B106725 | 15 929 | +0,02 | 2,66 |
| Temple | B107474 | 3 468 | +0,15 | 0,84 |
| Gare Saint-Roch | B107476 | 46 249 | +0,04 | 0,80 |
| Belaroïa | B107472 | 5 919 | +0,27 | 3,14 |
| City Roch, ensemble de la tour | B115682 | 9 084 | +0,23 | 9,03 |

Les écarts sont plus marqués sur les terrasses, les vides et les changements de niveau. Le rapport conserve le signalement d’altitude d’origine pour les deux chantiers B115559 et B115682. Leurs médianes passent respectivement de +11,40 m et +25,05 m à +0,02 m et +0,23 m sur les nouvelles surfaces échantillonnées. Le P90 élevé de City Roch indique une incertitude locale importante. L’emprise de la petite loge B106803 reste aussi signalée. Les documents et clichés de cette révision servent de références visuelles sans être intégrés comme photographies à la maquette.

### Version 7 · De la sortie du Polygone au Corum

Ouvrir **Montpellier-comparaison-v7.html** dans le dossier de travail pour parcourir les 18 nouveaux cadrages. Le curseur sépare la version 6 à gauche de la version 7 à droite. **Ouvrir cette vue en 3D** mène au même endroit dans **Montpellier.html**. Garder ces deux fichiers ensemble. Les rendus sont disponibles hors ligne. Les liens vers les photos et les documents demandent une connexion.

Dans la maquette, ouvrir la galerie avec **G**, puis choisir **Comédie**. Les vues 101 à 118 couvrent les lieux suivants.

- **Office de tourisme** · `#office-tourisme` et `#mess`. La porte en plein cintre, les volets, la corniche et les pilastres reprennent la [photo du dossier de presse, page 59](https://www.presseotc3m-montpelliermediterranee.fr/wp-content/uploads/2018/04/dossierpresse2018-FR-LQ.pdf#page=59) et la [notice du CAUE, page 14](https://www.les-caue-occitanie.fr/sites/default/files/De-memoire-de-ville2018.pdf#page=14). L’enseigne et le mobilier correspondent à une interprétation de ces images.
- **À gauche en sortant du Polygone vers la Comédie** · `#passage-milhau`, `#patio-triangle` et `#escaliers-mecaniques`. La [vue depuis le Polygone](https://pop.culture.gouv.fr/notice/memoire/MHR76_20193401278) et la [galerie basse](https://pop.culture.gouv.fr/notice/memoire/MHR76_20193401299) guident le retour vitré, la marquise, les coursives et les escalators. Le palier est représenté à 29,81 m. Les vitrines et le contenu des magasins sont indicatifs.
- **À droite** · `#pagezy` et `#acces-triangle`. L’escalier change de direction entre la dalle à 35,39 m, le palier à 34,27 m et la liaison à 32,80 m. La rue passe sous la liaison. Voir [l’entrée de la tour](https://pop.culture.gouv.fr/notice/memoire/MHR76_20193401282) et [la passerelle latérale](https://pop.culture.gouv.fr/notice/memoire/MHR76_20193401292). Les hauteurs combinent les relevés avec une interpolation des transitions.
- **Jonction des pavages** · `#raccord` et `#raccord-haut`. Une dernière rangée de pierre claire ferme le quadrillage de la Comédie. Les sommets du terrain et le bord du tablier partagent la même altitude à l’ouest et au nord. Le contrôle lit 870 points sur les surfaces piétonnes du modèle exporté et vérifie la continuité sur les deux bords de la grille.
- **Pavillon populaire** · `#pavillon-populaire`. Le [relevé photographique du CAUE, page 13](https://www.les-caue-occitanie.fr/sites/default/files/De-memoire-de-ville2018.pdf#page=13) guide le portique, les arcs, les oculi, les baies et les moulures du fronton.
- **Joffre** · `#lycee-joffre`, `#citadelle` et `#cour-ronde`. La [photo de couverture du Plan climat du lycée](https://www.lyceejoffre.net/ftp/plan_climat.pdf#page=1) et la [vue latérale de la citadelle](https://commons.wikimedia.org/wiki/File:LyceeJoffre.jpg) guident la façade et les arceaux. La toiture de l’aile nord retrouve son pan sud. Le bâtiment en arc a été identifié visuellement comme celui à patio circulaire au sud de la citadelle. L’orthophoto et le modèle de surface guident les plantations et le tracé des vitrages. Leur découpe est approximative.
- **Corum** · `#corum-marches`, `#corum-berlioz`, `#corum-tram`, `#corum-nord` et `#corum-verriere`. Le modèle reprend les niveaux et les pans mesurés, le granit à joints horizontaux, la façade nord incurvée, les vitrages, le parvis, l’ascenseur et la verrière. Les [photographies du Corum](https://www.corum-montpellier.com/fr), la [vue côté ouest, page 5](https://sites.comncogroup.com/files/CONGRES/2023/JMO-2023.pdf#page=5) et la [perspective de projet de la Ville, page 26](https://participer.montpellier.fr/sites/default/files/2022-02/Pr%C3%A9sentation%20RP%232%20Com%C3%A9die%20Esplanade%2002%2002%202022.pdf#page=26) complètent les mesures. L’emblème et les aménagements des accès sont simplifiés.

Les photos ci-dessus ont servi de références de dessin. Elles ne sont pas intégrées aux textures de cette révision. Les archives et les relevés datent de périodes différentes. Les intérieurs et les enseignes actuelles ne sont pas vérifiés.

| Bâtiment | Points V7 | Écart médian signé en m | P90 V6 en m | P90 V7 en m |
|---|---:|---:|---:|---:|
| Office de tourisme, corps principal | 1 147 | −0,14 | 0,23 | 0,24 |
| Pavillon populaire | 2 736 | +0,26 | 0,36 | 0,36 |
| Lycée Joffre, corps principal | 5 494 | −0,03 | 0,14 | 0,13 |
| Joffre, aile nord | 6 696 | −0,02 | 2,38 | 0,17 |
| Joffre, aile sud | 6 739 | −0,10 | 0,18 | 0,17 |
| Bâtiment à cour circulaire | 15 929 | +0,02 | 2,91 | 2,66 |
| Corum | 44 310 | −0,03 | 0,54 | 0,64 |
| Triangle | 29 000 | +0,05 | 1,86 | 1,91 |

Le P90 porte sur la hauteur de la surface visible du dessus, avec les éléments ajoutés au bâtiment. L’écart augmente légèrement au Corum, au Triangle et à l’office. Pour la cour circulaire, les écarts les plus élevés se concentrent au sud-ouest, où le feuillage dépasse la terrasse. Les arbres sont modélisés séparément des bâtiments. Ces mesures ne quantifient ni la ressemblance des façades ni la précision des passages couverts.

### Version 6 · De la Comédie au Polygone par le Triangle

Le comparatif de cette édition reste consultable dans **Montpellier-comparaison-v6.html** dans le dossier de travail.

Dans la galerie, appuyer sur **G** et choisir **Comédie**. Les onze nouveaux angles incluent `#sauramps` pour la vue de la jonction côté place, `#escalier-sauramps` pour les deux niveaux du parvis, `#librairie` pour la porte latérale, `#galerie` pour la trémie, `#sortie-polygone` pour le retour vers la Comédie et `#tremie` pour les voies sous la dalle.

- Le plan de la dalle combine les contours du relevé municipal, les limites visibles sur l’orthophoto et le modèle de surface à 50 cm. Le tablier culmine à 35,39 m dans le modèle, la terrasse à 32,18 m et le palier de la galerie à 29,81 m. Les cheminements sont séparés du terrain bas. Les tests relisent la géométrie exportée sur 615 points du parcours, dix points du parvis et le palier inférieur. Ils vérifient aussi les deux voies du tram dans la trémie. La profondeur du tunnel est interpolée entre les raccordements connus. La partie souterraine ne se visite pas.
- La verrière de Sauramps, les refends, les balcons et les boutiques s’appuient sur les photographies du ministère de la Culture, notamment le [parvis](https://pop.culture.gouv.fr/notice/memoire/MHR76_20193401264), la [terrasse basse](https://pop.culture.gouv.fr/notice/memoire/MHR76_20193401265), le [pignon de la librairie](https://pop.culture.gouv.fr/notice/memoire/MHR76_20193401268), les [devantures](https://pop.culture.gouv.fr/notice/memoire/MHR76_20193401269) et les [balcons](https://pop.culture.gouv.fr/notice/memoire/MHR76_20193401270). Le [dossier de la DRAC, p. 80 et 81](https://www.culture.gouv.fr/mc/content/download/338102/file/Duo_Label_ACR_30_34_2020_07.pdf?inLanguage=fre-FR&version=2#page=42) décrit les onze travées et les six porte-à-faux centraux.
- Le panneau de la galerie, le revêtement et la bande de guidage reprennent les indications de la [présentation municipale de 2025, p. 45](https://participer.montpellier.fr/sites/default/files/2025-05/ppt-centre-mcav-2025.pdf#page=45) et du [dossier municipal de 2021, p. 20](https://encommun.montpellier.fr/sites/default/files/magazines/en-commun-2021-04.pdf#page=20). Les vues de référence ont servi à la modélisation et ne sont pas redistribuées. Les enseignes datent de différentes périodes. La répartition des produits, les menuiseries, les plantations, certains garde-corps, les lanterneaux et les équipements techniques sont interprétés. Les intérieurs des commerces ne sont pas modélisés.

| Ensemble | Points V6 | Médiane signée V6 en m | P90 V5 en m | P90 V6 en m |
|---|---:|---:|---:|---:|
| Triangle et galerie B106865 | 28 595 | +0,05 | 3,16 | 1,86 |
| Brasserie du parvis B106911 | 802 | +0,06 | 0,31 | 0,64 |

Le P90 mesure l’écart absolu de hauteur sous lequel se trouvent 90 % des échantillons. L’ajout des volumes en toiture de la brasserie augmente cet écart. Les points de comparaison évoluent légèrement avec les emprises. Cette mesure ne renseigne ni sur l’aspect des vitrines ni sur les volumes sous les dalles.

### Version 5 · De la préfecture au château d’eau du Peyrou

Le comparatif précédent reste consultable dans **Montpellier-comparaison-v5.html** dans le dossier de travail.

Dans la maquette, ouvrir la galerie avec **G** puis choisir **Écusson**. Les dix-sept vues supplémentaires comprennent notamment `#pont-vialleton`, `#arc-ouest`, `#sous-le-pont`, `#giral`, `#royale`, `#chateau`, `#arceaux`, `#toits-justice`, `#prefecture` et `#horloge`. Le comparateur archivé de la version 5 reprend les mêmes angles sur les deux maillages. L’ancienne version a été rendue à nouveau pour les cadrages ajoutés.

- **Rue Foch et pont Vialleton**. La rue franchit le boulevard et ses deux voies de tram sur un tablier indépendant. La géométrie suit l’axe de la BD TOPO. Les profils du terrain et de la surface restituent la différence de niveau. L’intrados du pont est interpolé. Les marquages, le mobilier et l’état de la chaussée reprennent des photographies de dates différentes. Le rendu décrit les formes des voies sans indiquer les règles de circulation actuelles.
- **Porte du Peyrou**. L’ouverture et les principaux niveaux reprennent le relevé B137169. Les deux faces emploient les photographies de [Biache Benoit](https://commons.wikimedia.org/wiki/File:Arc_triomphe_de_Montpellier.jpg) et de [Zairon](https://commons.wikimedia.org/wiki/File:Montpellier_Porte_du_Peyrou_Face_Est_3.jpg). Pour écarter les lampadaires en premier plan, certaines assises et parties latérales sont reprises de la face opposée. La balustrade, l’attique et les retours sont en volume.
- **Promenade royale**. La [description de la Ville](https://www.montpellier.fr/territoire/lieux-equipements/promenade-du-peyrou), les [photographies de la promenade](https://commons.wikimedia.org/wiki/Category:Promenade_du_Peyrou), le plan orthophotographique et les relevés de hauteur guident la reconstruction. Les alignements d’arbres sont tirés de l’inventaire municipal. Trois points situés dans l’entrée, dans les aménagements de voirie et dans le mur de la préfecture sont écartés. La taille des platanes, les groupes de pierre et le monument équestre restent interprétés.
- **Château d’eau**. Le pavillon hexagonal, les ouvertures, les deux volées de marches et le palier sont calés sur le relevé B145523. Les profils de marche interpolent les points des deux garde-corps. Le bassin réfléchit la scène en vue rapprochée une fois la caméra immobile. Le raccord jusqu’aux trois arches est inclus. Le prolongement de l’aqueduc vers l’ouest dépasse la zone traitée.
- **Tribunal et préfecture**. Les toitures du palais B139063 gardent leurs pentes mesurées sous une teinte commune de tuile, sans projection aérienne. Sur le corps central de la préfecture B142758, les quatre pentes de la mansarde et la coiffe rejoignent le sommet mesuré près de 73,7 m NGF. Les colonnes, le balcon, l’horloge, la lucarne et les œils-de-bœuf sont en volume. Le décor du cadran et des travées provient du [cliché de Jean-Louis Zimmermann](https://commons.wikimedia.org/wiki/File:(MONTPELLIER,FR84)_(14752821568).jpg).

Les contrôles du maillage décodé sondent 84 sections de la rue sur trois axes longitudinaux. Ils vérifient la présence de la chaussée, le dégagement du passage sous l’Arc et les hauteurs disponibles pour le tram. Le contrôle général d’emprise signale toujours l’Arc. La projection du couronnement vue du dessus inclut le vide entre les deux piles, contrairement à l’emprise au sol. Les seuils du rapport sont conservés.

| Surfaces hautes | Points | Médiane signée V5 en m | P90 V4 en m | P90 V5 en m |
|---|---:|---:|---:|---:|
| Arc de Triomphe | 312 | +0,27 | 1,00 | 1,21 |
| Château d’eau | 2 039 | +0,21 | 0,29 | 0,61 |
| Palais de justice | 17 124 | +0,04 | 1,12 | 1,09 |
| Préfecture | 14 092 | +0,12 | 2,41 | 2,46 |

Le P90 augmente sur trois des quatre édifices malgré l’ajout des détails. Les valeurs concernent la surface haute du bâtiment entier et dépendent des bords, des surplombs et de l’emprise modélisée. Les écarts de la préfecture incluent aussi les ailes et les bâtiments en retrait. Chaque planche du rapport associe trois vues isolées, la photographie aérienne et la carte des écarts.

### Version 4 · L’Écusson et les cheminements de la Comédie

La quatrième édition a ajouté vingt vues. Dans la maquette, ouvrir la galerie avec **G**, puis choisir **Écusson**. Les liens directs fonctionnent également en ajoutant `#castellane`, `#place-castellane`, `#rue-loge`, `#martyrs`, `#medecine` ou `#justice` au nom du fichier.

- **Halles et rues commerçantes**. Les [halles Castellane](https://inventaire.patrimoines.laregion.fr/dossier/IA34000334) reprennent les dimensions du relevé B137043, la double toiture, les lames des façades et les angles de pierre. La verrière verticale côté Jean-Jaurès reprend trois travées du cliché de Chabe01. Le périmètre élargi inclut les [halles Laissac](https://www.otce.fr/projets/halle-et-place-laissac-a-montpellier-34/) et leurs abords. Les mentions commerciales correspondent à des dates différentes. Pour les autres rues, 4 395 pans de façade ont reçu des détails de menuiserie ou de corniche et 372 devantures ont été générées à partir de l’orientation des rues et des places. Les 26 316 battants de persienne sont une restitution procédurale.
- **Places**. Deux arcades et un fronton reprennent les clichés de la pharmacie Gély face à Jean-Jaurès. La [place des Martyrs de la Résistance](https://www.montpellier.fr/actions/grands-projets/foch-prefecture) combine une référence photographique plus ancienne de la préfecture et la fontaine de 2025. Les 145 jets sont répartis selon un schéma estimé. Les bronzes, la fontaine du Marché aux Fleurs et les Licornes de la Canourgue sont stylisés.
- **Monuments**. Le portail, les statues et les fenêtres de la faculté reprennent des zones distinctes du cliché de Jorge Franganillo. La profondeur du portique du tribunal est déduite des pans de toiture. Les colonnes et les marches sont reconstruites. Les chapiteaux et le fronton reprennent le cliché de Finoskov.
- **Comédie**. La façade du Gaumont reprend l’enseigne historique et les affiches visibles sur le cliché de Zairon. Le cinéma a [changé de nom en 2024](https://claap.fr/montpellier-les-cinemas-gaumont-deviennent-pathe/). La recherche accepte Gaumont et Pathé, et les deux liens `#gaumont` et `#pathe` accèdent à la même vue. L’Opéra reprend les pentes relevées, avec une couverture à joints debout, une verrière, des évents et des couronnements interprétés à partir de l’orthophotographie.
- **Niveaux**. Les profils de [l’allée Jules-Milhau](https://participer.montpellier.fr/place-de-la-comedie/le-projet) et du [parvis du Corum](https://www.montpellier.fr/actions/grands-projets/comedie-esplanade) isolent les cheminements supérieurs des voies basses. Les tests échantillonnent trois lignes par parcours, avec un point par mètre. La forme des escaliers et le mobilier sont estimés. L’Esplanade comprend le kiosque Bosc ouvert, les pavillons et les terrasses.
- **Sols**. La grille des distances aux rues couvre 3 455 segments dans le centre avec un pas de 66 cm et 1 748 segments côté Lez avec un pas de 38 cm. Les surfaces des dalles ont un matériau de sol spécifique. Le relief utilise une grille de deux mètres, corrigée localement.

La troisième passe génère automatiquement trois angles isolés par bâtiment. L’examen visuel manuel porte sur des vues ciblées du quartier. L’ensemble des bâtiments n’a pas fait l’objet d’un relevé photographique individuel.

### Version 3, place de la Comédie et rives du Lez

- **Rotondes et façades.** Les emprises séparent les trois immeubles de la rangée nord. Les clichés frontaux permettent de compter cinq, six et cinq travées. Les lignes de contrôle passent par les étages, les balcons et la corniche. Les photos sont projetées sur les volumes, avec une précision de 1/16 384 pour les coordonnées de texture. Les deux dômes suivent des coupes radiales distinctes du relevé municipal. Le bulbe du CIC, ses œils-de-bœuf, les colonnes jumelles, les reliefs de pierre et les lucarnes remplacent la superposition de deux couvertures.
- **Opéra et cinéma.** Les trois baies, le perron, les menuiseries basses, les colonnes et les luminaires ont du relief. Les parties visibles de la façade de l’Opéra et le groupe sculpté de l’horloge proviennent de deux clichés distincts. Le cinéma associait verrière cintrée, fronton, oculi, colonnes et enseigne Pathé dans cette version. Les affiches de l’Opéra datent de la saison visible sur la photographie. Elles ne renseignent pas sur la programmation actuelle.
- **Rives.** Quatre ensembles résidentiels autour de l’arche, quatre guinguettes et six résidences plus au sud ont un traitement distinct. Les fenêtres, les retraits, les loggias, les devantures et les garde-corps sont reconstruits à partir des murs relevés, des vues du secteur et de proportions estimées. Voir [le ministère de la Culture](https://www.culture.gouv.fr/regions/drac-occitanie/actualites/actualite-a-la-une/Hommage-a-Ricardo-Bofill-architecte-du-quartier-Antigone-a-Montpellier) et [les vues du Lez](https://www.carnets-de-balades.com/montpellier-hotel-de-region/).
- **Terrain.** Deux grilles de 38 cm couvrent les abords de la Comédie et une section des rives. Elles utilisent 1 327 et 1 748 tronçons de la BD TOPO. Le revêtement suit la distance aux axes piétons et aux chaussées, avec des largeurs par défaut quand la donnée manque. Les joints, les caniveaux et les bordures sont des détails graphiques. Le relief de base reste celui de la grille d’altitude.

Les éléments masqués ou vus sur un seul cliché sont interpolés. Une travée photographiée peut se répéter autour d’une rotonde. Le rapprochement manuel des photographies et du relevé permet de contrôler la silhouette et les proportions. Il ne permet pas de restituer chaque relief de sculpture ni les faces cachées. Dans cette version, les détails photographiques portaient sur la rangée nord, l’Opéra et le cinéma. La plupart des autres immeubles gardent des façades procédurales.

### Autres secteurs de la maquette

- **Polygone** — La couverture relevée sous la nouvelle verrière a été retirée. La paroi vitrée, le treillis, la marquise, le bardage et les escaliers sont modelés séparément. Les [photos côté Triangle](https://tramwaydemontpellier.net/2021/02/13/13-fevrier-2021-a-montpellier-le-polygone-qui-pleure-et-odysseum-qui-rit/) et les [vues des Échelles côté Antigone](https://divisare.com/projects/258367-bofill-taller-de-arquitectura-les-echelles-de-la-ville) ont guidé la reconstitution.
- **Antigone** — Les arcs du relevé sont dépliés le long des arêtes verticales. Le traitement porte sur 644 surfaces courbes dans l’ensemble de la maquette. À Antigone, 294 façades bénéficient d’un traitement des travées et des corniches. Voir la [notice du ministère de la Culture](https://pop.culture.gouv.fr/notice/merimee/ACR0001177), les fiches de la Ville sur [Thessalie](https://www.montpellier.fr/territoire/lieux-equipements/fontaine-thessalie) et [le Nombre d’Or](https://www.montpellier.fr/en/territoire/lieux-equipements/golden-number-fountain).
- **Comédie et Écusson** — Le [plan de la Ville, page 6](https://www.montpellier.fr/sites/default/files/2025-01/Lettre%20du%20projet%20juillet%202022.pdf#page=6) a guidé la forme de l’Œuf, les terrasses et le mobilier. Les [photographies du cinéma](https://sallesdecinemas.blogspot.com/2019/12/gaumont-comedie-montpellier-34.html?m=0) servent de référence pour sa façade, avec l’enseigne [Pathé](https://www.pathe.fr/cinemas/cinema-pathe-comedie). Les [Trois Grâces](https://www.montpellier.fr/territoire/lieux-equipements/fontaine-les-trois-graces) et les [133 jets de l’Esplanade](https://www.montpellier.fr/actions/grands-projets/comedie-esplanade) sont des évocations fixes. Leurs sculptures et la position de chaque buse sont approximatives.
- **Détails des rues** — Des règles de proportions ajoutent 19 508 encadrements de fenêtres, 1 940 balcons ou garde-corps, 831 devantures ou stores et 4 048 descentes d’eau. Ces décomptes portent sur des éléments générés. Les adresses ne confirment ni chaque travée ni chaque enseigne. Les quais de Comédie suivent les voies recalées. Le mobilier des abris et les voyageurs sont une interprétation.
- **Port Marianne** — Les baies d’angle de l’arche, les joints de pierre, les vitrages et l’aménagement du parvis ont été repris. Les reflets dans les vitrages sont simulés.

## Se déplacer

| Geste ou touche | Effet |
|---|---|
| Glisser sur la carte ou utiliser les flèches | Déplacer la cible |
| Espace sur la carte ou sur le bouton de lecture | Lancer la visite, la suspendre ou la reprendre |
| Page précédente ou Page suivante | Reculer ou avancer d’une scène |
| Flèches gauche et droite dans le bandeau | Passer à la vignette précédente ou suivante |
| Début | Revenir à l’arche et au parcours guidé |
| Bouton droit, Maj + glisser ou boussole | Tourner et incliner la caméra |
| Molette, pincement, + ou − | Zoomer |
| Double-clic ou double appui | Recentrer sur la surface visée |
| Deux doigts | Tourner ou incliner la vue |
| G, puis choix du secteur | Parcourir les 388 vues |
| T | Afficher ou masquer le tramway, puis choisir la ligne et la station |
| / | Chercher une rue, une adresse, un lieu, une station ou un identifiant de bâtiment |
| L, M, N, R | Noms des rues, vue du dessus, nord, retour au cadrage |
| H, V, Échap | Aide, masquage des commandes, retour à l’affichage normal |

Le sélecteur d’éclairage propose quatre ambiances. Une sélection manuelle reste active entre les vues. Le fragment de l’URL permet de revenir sur une vue, par exemple #rotonde, #theatre, #facades, #rives, #guinguettes, #juvenal, #debouche, #oeils, #region, #comedie, #polygone, #verriere, #entree, #ecusson, #antigone, #marianne ou #tram-port.

## Périmètre et niveau de détail

La cible de navigation suit les boulevards de l’Écusson avec ses portes, la promenade du Peyrou, Pitot, le Jardin des plantes et l’esplanade, la Comédie, la rue de Maguelone jusqu’à la gare Saint-Roch et ses quais, le Polygone, le contour municipal d’Antigone et celui du sous-quartier Port Marianne. Ce dernier va jusqu’à Odysseum et la gare Sud de France. Le contour a été ajusté sur les quais en bordure et autour du parvis de l’Hôtel de Ville, inclus dans [la présentation du quartier par la Ville](https://www.montpellier.fr/territoire/les-communes/montpellier/quartier-port-marianne). La photographie aérienne se prolonge au-delà pour garder un horizon continu. Les bâtiments qui coupent la limite sont conservés en entier.

Le modèle comprend 4 452 enveloppes issues du relevé municipal de 2020 et 13 ajouts fondés sur la BD TOPO, soit 4 465 bâtiments. Il comporte 14 779 arbres positionnés, 633 voies nommées et 5 563 adresses. Les 13 657 430 triangles du fichier de géométrie incluent aussi les éléments de décor. Le terrain est généré séparément.

- **Hôtel de Région**. Le relevé B102810 donnait une enveloppe fermée. Le modèle reprend ses appuis, ses cotes extérieures et son orientation. Le passage central, l’atrium vitré, les travées, les baies d’angle, les corniches, les drapeaux et le parvis sont reconstruits. Les reflets du Lez sont calculés à partir de la scène aux points de vue proches et immobiles. Références de [la Région](https://www.laregion.fr/Venez-visiter-l-Hotel-de-Region-a-Montpellier) et [photographies sur le Lez](https://www.carnets-de-balades.com/montpellier-hotel-de-region/).
- **Le Polygone**. Les sections transversales du modèle de surface et la photographie aérienne guident la verrière, sa largeur variable et son treillis. Les entrées sur deux niveaux reprennent la liaison entre Comédie et Antigone. Références du [centre commercial](https://www.polygone.com/evenements/1959-etage-du-polygone.htm) et de [l’architecte](https://viguier.com/fr/projet/centre-commercial-polygone-montpellier/). Les galeries intérieures ne sont pas modélisées.
- **Comédie, Écusson et Antigone**. Détails spécifiques pour la façade de l’Opéra, les dômes, les terrasses, le dallage, les Trois Grâces, les églises et plusieurs fontaines. Références de [la Ville](https://www.montpellier.fr/actions/grands-projets/comedie-esplanade), de [l’Opéra](https://www.opera-orchestre-montpellier.fr/wp-content/uploads/2026/05/Doc-Opera-Comedie.pdf) et de [Montpellier Tourisme](https://www.montpellier-tourisme.fr/decouvrir/artistique-et-culturelle/architecture-contemporaine/places-du-quartier-antigone/).
- **Port Marianne**. Façades de l’Hôtel de Ville, balcons en porte-à-faux de [l’Arbre Blanc](https://www.montpellier-tourisme.fr/decouvrir/millenaire/les-incontournables/l-arbre-blanc/), passerelles, quais, bassin Jacques-Cœur et parc Georges-Charpak. Les balcons sont une interprétation de la silhouette.
- **Tramway**. Les tracés par sens et positions des quais proviennent de la Métropole. Le GTFS de TaM confirme la présence d’un arrêt de tram à moins de 20 m des 52 positions retenues. Les correspondances ne sont pas nécessairement bijectives. La carte réunit ces positions en 25 noms de stations pour les lignes 1 à 5. Les treize rames de tram et le train en gare sont statiques. Les poteaux, équipements et livrées sont illustratifs. Les voies sont découpées au périmètre de la visite.

Les sources décrivent des dates différentes. Le relevé de référence est de 2020. Les textures aériennes peuvent contenir des ombres, des travaux et des objets depuis déplacés. Les détails des façades, le mobilier et les personnages sont des reconstitutions. Les fenêtres, les enseignes et les hauteurs des arbres ne sont pas certifiées individuellement. Les effets de lumière sont artistiques. Cette maquette de visite ne convient pas à des mesures de chantier.

## Contrôles de géométrie

1. Comparaison des polygones au sol à la BD TOPO et au cadastre sur une grille de 50 cm. Une même entité du relevé peut recouvrir plusieurs parcelles. Parmi les 4 475 candidats, 10 ont été retirés, dont quatre superpositions de toiture. Le CSV en garde la trace.
2. Triangulation des pans de toiture, échantillonnage du modèle de surface LiDAR et comparaison des médianes. Les 4 465 bâtiments conservés représentent 5 058 929 points de comparaison. Quinze ajustements d’altitude sont documentés. Pour les 56 structures trop étroites, seuls les points en bordure ont pu servir. Sur les 4 409 autres bâtiments, 4 178 présentent un écart médian absolu au plus égal à 1 m après ajustement. Ce critère porte sur les toits et ne correspond pas à une précision générale de la scène. Les ajouts basés sur le LiDAR utilisent aussi cette source pour le contrôle.
3. Vérification des triangles du fichier final et production dans WebGL de trois vues isolées par bâtiment. Les 13 395 rendus ont des pixels visibles et un cadrage complet. Les vignettes isolées utilisent la couche de base et omettent les abords et certains détails décoratifs.
4. Un second échantillonnage LiDAR sur les triangles du fichier final compare cette fois la surface visible du dessus, y compris les ajouts rattachés à chaque bâtiment. Sur 5 411 944 points retenus, 53 bâtiments sont mesurés en bordure seulement. Sur les 4 412 autres, 4 182 ont un écart médian de hauteur compris entre −1 m et +1 m. Les cartes colorées montrent également les bords, plus sensibles aux surplombs, à la végétation et aux différences de date. La colonne P90 du CSV donne le 90ᵉ centile des écarts absolus.

Le rapport signale **456 cas**, représentant environ 2,09 % de la surface cumulée des emprises estimées. Un seul écart suffit pour attirer l’attention. Les seuils sont indiqués dans le rapport. Un débord de toit, un appui ponctuel, une cour et un arbre au-dessus du toit sont des causes possibles. Le filtre **Écusson et abords** regroupe les 1 872 bâtiments du périmètre historique dont le centre se trouve à l’ouest de la coordonnée Lambert-93 X = 771 075 m. Il inclut le Peyrou et Laissac. Parmi eux, 48 ont au moins un signalement, 6 n’ont que des mesures de bord et 1 845 sur les 1 866 autres ont un écart médian absolu inférieur ou égal à 1 m. Les adresses du rapport correspondent à un point de repère voisin dans un rayon de 35 m. Les contrôles sont automatisés, avec inspection visuelle ciblée des repères et des principaux écarts.

Les relevés de l’Hôtel de Région donnent une médiane de −0,02 m et un P90 de 4,50 m, ceux de l’Arbre Blanc +0,15 m et 5,46 m. Les bords des surplombs et des balcons restent incertains. Les valeurs sont calculées sur les surfaces hautes. Elles ne donnent pas la précision des façades.

### Historique des écarts V3 et V4 sur les surfaces hautes, en mètres

Le P90 désigne la valeur sous laquelle se situent 90 % des écarts absolus entre le modèle et les hauteurs LiDAR. Les échantillons sont recalculés pour chaque maillage. L’ajout de corniches et d’escaliers déplace les bords échantillonnés.

| Bâtiment ou ensemble | Identifiant | P90 v3 | P90 v4 | Médiane signée v4 |
|---|---|---:|---:|---:|
| Halles Castellane | B137043 | 0,48 | 0,43 | −0,17 |
| Halles Laissac | B107473 | hors périmètre | 0,40 | −0,27 |
| Îlot de la pharmacie Gély | B137060 | 0,87 | 0,87 | +0,06 |
| Faculté de médecine | B139043 | 0,65 | 0,65 | −0,03 |
| Palais de justice | B139063 | 1,00 | 1,12 | +0,04 |
| Préfecture | B142758 | 2,38 | 2,41 | +0,14 |
| Opéra | B140050 | 0,71 | 0,69 | −0,10 |
| Gaumont Comédie | B140306 | 1,31 | 1,33 | +0,17 |
| Kiosque Bosc | B145534 | 0,14 | 0,24 | −0,02 |
| Triangle | B106865 | 3,16 | 3,16 | +0,13 |
| Corum | B140475 | 0,54 | 0,54 | +0,00 |

Le P90 diminue aux halles Castellane et à l’Opéra. Il augmente notamment au tribunal et au kiosque Bosc, dont les anciennes parois pleines ont été ouvertes. Le Triangle regroupe plusieurs niveaux et des surplombs. Même avec une médiane proche de zéro, son P90 de 3,16 m appelle à la prudence. Ces mesures ne permettent pas de déduire une précision pour les ornements ou la position des commerces.

## Données, sources et attribution

Les 114 fichiers de référence ont été récupérés du 14 au 16 décembre 2026, selon le fuseau horaire du fournisseur. Les URL figurent dans [le manifeste](scripts/sources.json) et les empreintes SHA-256 dans [le registre](scripts/digests.json). Les fichiers bruts sont conservés localement dans .cache. Le dossier .cache/reference contient les photographies de façades. Le dossier web contient les scripts de transformation dans derivation.

- © Montpellier Méditerranée Métropole. [Bâtiments 3D CityGML LoD 2.2](https://data.montpellier3m.fr/dataset/batiments-3d-de-la-ville-et-metropole-de-montpellier), [arbres](https://data.montpellier3m.fr/dataset/arbres-dalignement-de-montpellier), [sous-quartiers](https://data.montpellier3m.fr/dataset/sous-quartiers-de-montpellier) et [corbeilles](https://data.montpellier3m.fr/dataset/corbeilles-de-rue-de-la-ville-montpellier), sous [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). [Abris JCDecaux](https://data.montpellier3m.fr/sites/default/files/ressources/JCDecaux_MMM_Abris.geojson).
- © Montpellier Méditerranée Métropole et TaM. [Tracés](https://data.montpellier3m.fr/dataset/reseau-de-tramway-de-montpellier-mediterranee-metropole) et [arrêts de tram](https://data.montpellier3m.fr/dataset/arrets-de-tramway-de-montpellier-mediterranee-metropole), publiés sous Licence Ouverte. [GTFS unifié](https://data.montpellier3m.fr/evolution-majeure-de-la-diffusion-des-donnees-de-transport-de-montpellier-mediterranee-metropole) utilisé pour le contrôle des arrêts.
- © IGN. [BD ORTHO](https://geoservices.ign.fr/bdortho), [BD TOPO](https://geoservices.ign.fr/bdtopo), [LiDAR HD](https://www.data.gouv.fr/datasets/nuages-de-points-lidar-hd) via Géoplateforme. [Base Adresse Nationale](https://adresse.data.gouv.fr/) et [cadastre DGFiP diffusé par Etalab](https://cadastre.data.gouv.fr/). [Licence Ouverte 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/).
- La base géographique dérivée et le tableau des contrôles sont mis à disposition sous [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Les scripts de dérivation sont fournis avec les sources.
- **Photographies de la Comédie** © Zairon, Wikimedia Commons. [Comédie 7](https://commons.wikimedia.org/wiki/File:Montpellier_Place_de_la_Com%C3%A9die_07.jpg), [Comédie 9](https://commons.wikimedia.org/wiki/File:Montpellier_Place_de_la_Com%C3%A9die_09.jpg), [Comédie 10](https://commons.wikimedia.org/wiki/File:Montpellier_Place_de_la_Com%C3%A9die_10.jpg), [Comédie 13](https://commons.wikimedia.org/wiki/File:Montpellier_Place_de_la_Com%C3%A9die_13.jpg), [Comédie 19](https://commons.wikimedia.org/wiki/File:Montpellier_Place_de_la_Com%C3%A9die_19.jpg), [Comédie 20](https://commons.wikimedia.org/wiki/File:Montpellier_Place_de_la_Com%C3%A9die_20.jpg), [Opéra 3](https://commons.wikimedia.org/wiki/File:Montpellier_Place_de_la_Com%C3%A9die_Op%C3%A9ra_3.jpg), [Opéra 4](https://commons.wikimedia.org/wiki/File:Montpellier_Place_de_la_Com%C3%A9die_Op%C3%A9ra_4.jpg). Recadrage par travée, redressement par étage, projection sur des surfaces en relief et adaptation des couleurs. Les textures photographiques adaptées et les rendus correspondants sont diffusés sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). L’atlas est conservé dans `assets/opera.webp`. Les contrôles de correspondance sont dans [plates-photo.mjs](scripts/plates-photo.mjs), la projection dans [photometry.mjs](scripts/photometry.mjs) et les volumes dans [photowalls.mjs](scripts/photowalls.mjs).
- **Photographies supplémentaires**. Les [crédits, liens et licences des photographies](scripts/photos-credit.txt) accompagnent les rendus et le comparateur. Les six références supplémentaires projetées en V4 sont signées Zairon, Finoskov, Jorge Franganillo, Jean-Louis Zimmermann et Chabe01. La V5 ajoute deux photos projetées de la porte et six autres références visuelles. Les contrôles et les volumes sont décrits dans [heritage.mjs](scripts/heritage.mjs), [roofscape.mjs](scripts/roofscape.mjs), [squares.mjs](scripts/squares.mjs), [ecusson.mjs](scripts/ecusson.mjs) et [walks.mjs](scripts/walks.mjs).
- Les autres planches de façades ont été générées pour cette reconstitution. Le ciel, les textures d’arbres et de surfaces et les polices sont repris du projet Lille du même espace de travail. Les avis de licence de Three.js, fflate, Lucide, DM Sans et Source Serif 4 sont dans dist/NOTICES.txt et dans les deux pages autonomes.

## Développement et vérification

Node.js 22, npm, unzip, zip et Python 3 pour le serveur local. Les ressources déjà préparées permettent de reconstruire la visite hors ligne une fois les dépendances installées.

| Commande | Résultat |
|---|---|
| npm ci | Installe les dépendances verrouillées |
| npm test | Reconstruit les deux HTML et dist, contrôle index de triangles, images, stations et rapports |
| npm run dev | Prépare le site et le sert sur http://127.0.0.1:5173 |
| npm run test:browser | Exécute les contrôles Chromium des deux fichiers autonomes |
| npm run package | Construit et archive le site statique |
| npm run download | Récupère les sources absentes et extrait quatre lots CityGML |
| npm run verify:sources | Vérifie les 114 empreintes du cache |
| npm run data | Découpe les sources, croise les transports et prépare orthophotos et altitudes |
| npm run model | Compare les emprises et les toitures, puis construit le maillage |
| npm run audit | Produit les planches, contrôle les géométries et écrit les deux rapports |
| npm run gallery | Recalcule les vues et assemble les livrables |

Les commandes nécessitant Chromium utilisent Playwright. Pour une régénération complète, utiliser download, data, model, audit puis gallery dans cet ordre. Les services publics mettent à jour les URL courantes. Les empreintes du cache local permettent de repérer une nouvelle version, et les tests contiennent les décomptes de cette édition. Pour héberger le site, décompresser Montpellier-site.zip à la racine d’un serveur statique. Servir les fichiers .bin sans leur attribuer manuellement l’en-tête Content-Encoding gzip.

Pour refaire le comparatif de cette édition, conserver les dossiers privés `.cache/sarrail/v23`, `.cache/sarrail/v24`, `.cache/sarrail/winter23` et `.cache/sarrail/winter24` avec les douze cadrages JPEG nommés par identifiant et rendus avec les caméras de la version 24. Les deux séries `winter` désactivent les fragments de feuillage du matériau 3 dans les deux versions. Conserver ces quatre séries, puis exécuter `node scripts/compare.mjs` après la galerie. La maquette et la galerie fonctionnent sans ces dossiers. Pour régénérer les aperçus et l’archive des 388 vues à partir des rendus, exécuter `node scripts/export.mjs`.
