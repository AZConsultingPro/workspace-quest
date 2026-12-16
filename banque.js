// Par mission : terme, définition, situation de transfert.
const topics=['Gmail','Choisir son outil','Drive','Partager','Ressources','Docs','Sheets','Forms','Slides','Agenda','Défi final','Lexique numérique'];
const packs=`Destinataire|Personne à qui l’on adresse une demande principale|Tu veux que le responsable de stage réponde à ta demande. Dans quel champ principal indiquer son adresse ?
Copie (Cc)|Personne informée dont l’adresse reste visible|Ton tuteur doit suivre un échange avec un fournisseur, en toute transparence. Quel champ ajouter ?
Copie cachée (Cci)|Envoi à plusieurs personnes sans dévoiler leur adresse aux autres|Tu écris aux familles sans leur communiquer les adresses des autres. Quel champ choisir ?
Objet|Titre du courriel visible dans la liste des messages|Comment permettre aux RH de repérer « Candidature stage janvier » avant d’ouvrir le message ?
Brouillon|Message enregistré en attente d’envoi|Tu veux faire relire ta demande de PFMP demain avant de l’envoyer. Où la conserver ?
Pièce jointe|Fichier transmis avec un message|Le recruteur demande une copie PDF du CV consultable hors ligne. Que faut-il ajouter au mail ?
Répondre à tous|Fonction qui inclut les destinataires visibles de la conversation|Une nouvelle heure concerne l’expéditeur et tous les collègues en copie. Comment conserver cet échange ?
Transférer|Faire suivre un message reçu à un nouveau destinataire|Avec autorisation, tu dois transmettre le fil d’une commande à ton nouveau tuteur. Quelle action choisir ?
Libellé|Étiquette permettant de regrouper des courriels|Tu veux retrouver les messages « Stage » et marquer certains aussi « Urgent ». Quel outil de classement utiliser ?
Signature|Bloc de coordonnées placé en fin de message|Tu veux terminer tous tes mails par ton prénom, ta classe et une formule de politesse. Que configurer ?
#
Google Docs|Traitement de texte collaboratif, proche de Word|Le responsable veut un compte rendu en paragraphes, modifiable à plusieurs. Quel outil privilégier ?
Google Sheets|Tableur en ligne, proche d’Excel|Le Hanout veut recalculer la valeur du stock dès qu’une quantité change. Où travailler ?
Google Slides|Création de présentations, proche de PowerPoint|Tu dois projeter trois visuels pendant un entretien avec un client. Quel outil choisir ?
Google Forms|Collecte de réponses individuelles structurées, comme Microsoft Forms|Quel service permettra à 50 clients de voter pour un parfum sans voir les réponses des autres ?
Google Drive|Espace de classement et de partage comparable à OneDrive|Dans quel service organiser ton année en dossiers par matière ?
Gmail|Messagerie électronique comparable à celle d’Outlook|Tu écris une demande personnalisée de convention avec une pièce jointe. Quel service ouvrir ?
Google Agenda|Calendrier partagé comparable au calendrier Outlook|Les RH veulent des invitations avec date, heure et rappels. Quel outil privilégier ?
Google Meet|Service de visioconférence pour échanger en direct|Deux sites doivent se parler en vidéo et montrer un écran en direct. Quel service utiliser ?
Google Chat|Messagerie instantanée pour les conversations d’équipe|Ton groupe veut garder un fil de discussion écrit et rapide pendant une semaine. Quel service privilégier ?
Google Keep|Bloc-notes pour des idées et listes courtes|Sans créer de document formel, tu veux cocher une petite liste personnelle de fournitures. Quel service privilégier ?
#
Mon Drive|Espace personnel de classement des fichiers en ligne|Tu veux ouvrir la racine de ton espace de classement Google. Où aller ?
Partagés avec moi|Vue regroupant les éléments reçus d’autres personnes|Ton professeur t’a invité sur un dossier hier. Où chercher parmi les éléments qu’on t’a transmis ?
Récents|Vue des éléments récemment consultés ou modifiés|Tu as oublié le titre du tableau ouvert il y a deux minutes. Quelle vue chronologique utiliser ?
Suivis|Vue des fichiers que l’on a marqués d’une étoile|Tu as ajouté une étoile au planning pour le retrouver. Dans quelle vue le chercher ?
Corbeille|Emplacement temporaire des éléments supprimés|Tu viens de supprimer ta propre fiche par erreur. Où chercher pour la restaurer ?
Renommer|Modifier le titre sans dupliquer le fichier|Un fichier s’appelle « Sans titre ». Comment lui donner le nom du chapitre en gardant son lien ?
Déplacer|Changer le dossier de rangement du fichier original|Ton inventaire se trouve dans la mauvaise matière. Comment changer sa place sans le dupliquer ?
Créer une copie|Produire un fichier indépendant de l’original|Tu dois remplir ton propre exemplaire d’un modèle autorisé. Quelle action effectues-tu ?
Ajouter un raccourci|Créer un accès supplémentaire au même fichier|Deux dossiers doivent ouvrir le même planning, toujours à jour. Quel choix faire dans Drive ?
Importer un fichier|Envoyer un fichier de l’ordinateur vers Drive|Tu dois déposer dans Drive le PDF situé dans Téléchargements. Quelle action choisir ?
#
Lecteur|Rôle minimal pour consulter un fichier privé sans le commenter|Le professeur veut uniquement voir l’inventaire. Quel droit minimal lui donner ?
Commentateur|Rôle pour annoter sans modifier directement le texte|Un binôme doit suggérer des corrections dans Docs sans réécrire ta copie. Quel rôle lui donner ?
Éditeur|Rôle pour modifier directement le contenu|Le collègue du Hanout doit mettre à jour les quantités. Quel rôle minimal lui donner ?
Propriétaire|Statut du compte qui détient le fichier dans Mon Drive|Sur un fichier personnel, qui peut décider d’un transfert de propriété lorsque Google le permet ?
Accès limité|Accès général réservé aux personnes ou groupes autorisés|Un lien ne doit pas suffire pour accéder à ton compte rendu. Quel réglage général choisir ?
Tous les utilisateurs ayant le lien|Option donnant accès aux détenteurs du lien selon le rôle fixé|Pour une brochure publique sans données privées, les visiteurs doivent lire sans invitation individuelle. Quelle option large envisager ?
Demander l’accès|Solliciter une autorisation quand le fichier reste fermé|Tu es sur le bon compte, mais le classeur de ton équipe t’est refusé. Que faire auprès du propriétaire ?
Retirer l’accès|Supprimer une autorisation accordée directement|Un intervenant a fini sa mission. Il n’avait qu’un accès direct. Quelle action arrête sa consultation ?
Droits hérités|Autorisations obtenues grâce au dossier parent|Une collègue lit un fichier sans invitation directe parce qu’elle fait partie du dossier partagé. Quelle est l’explication ?
Copier le lien|Récupérer l’adresse de partage sans changer les permissions|Le groupe a déjà les droits. Comment récupérer l’adresse du document à mettre dans un message ?
#
Lien hypertexte|Texte ou élément cliquable qui ouvre une ressource|Tu veux rendre « Canaux de vente » cliquable dans ta fiche. Que créer ?
URL|Adresse web exacte d’une page|Quel élément de la barre d’adresse dois-tu copier pour retrouver l’exercice précis ?
Onglet|Page ouverte dans une fenêtre du navigateur|Tu veux garder la consigne visible en revenant facilement à ton cours dans la même fenêtre. Que peux-tu ouvrir en plus ?
Favori|Accès enregistré dans le navigateur pour revenir rapidement sur une page|Tu veux retrouver un site dans le menu du navigateur sans passer par Drive. Que créer ?
Historique de navigation|Liste de pages déjà visitées dans le navigateur|Tu as fermé un exercice non sauvegardé ce matin. Quelle liste du navigateur consulter ?
Document de révision|Fiche organisée par thème avec liens et explications|Quelle production permet d’associer deux applications, leurs liens et ce que tu dois y réviser ?
Barre de recherche Drive|Zone servant à retrouver des fichiers Google par mots-clés|Tu te souviens que le titre contenait « omnicanal », mais tu ignores son dossier. Où le saisir dans Drive ?
Presse-papiers|Mémoire temporaire utilisée entre la copie et le collage|Où passe une adresse entre Ctrl+C et Ctrl+V sur le PC ?
Téléchargement|Transfert d’un fichier en ligne vers l’ordinateur|Pour travailler dans le train sans connexion, tu veux une copie locale du PDF. Quelle action choisir ?
Source|Origine identifiable d’une ressource|Deux fiches donnent des conseils différents. Que faut-il identifier pour savoir qui a publié chacune ?
#
Style de titre|Mise en forme qui indique le niveau d’un titre dans le plan|Pour que « Bilan » apparaisse dans le plan du document, que faut-il appliquer ?
Gras|Mise en valeur par des caractères plus épais|Tu dois faire ressortir un montant sans en changer la taille. Quelle option d’épaisseur utiliser ?
Liste à puces|Énumération sans ordre imposé|Tu présentes cinq qualités du produit de même importance. Quelle liste choisir ?
Liste numérotée|Énumération indiquant une succession ordonnée|Le nouveau vendeur doit respecter quatre étapes dans un ordre précis. Quelle structure utiliser ?
Mode Suggestion|Mode de rédaction qui propose des modifications à accepter ou refuser|Tu veux montrer une reformulation exacte au rédacteur en le laissant décider. Quel mode utiliser ?
Commentaire|Remarque associée à un passage du document|Tu veux demander « Quelle est la source ? » près d’un chiffre sans l’intégrer au texte. Que déposer ?
Historique des versions|Liste des états antérieurs d’un même document|Après une modification collective, un paragraphe a disparu. Où vérifier sa dernière version ?
Saut de page|Commande qui fait commencer la suite sur une nouvelle page|Comment faire démarrer les annexes sur la page suivante, même si le texte précédent change ?
En-tête|Zone répétable en haut de page|Le nom du magasin doit apparaître en haut de chaque page du rapport. Quelle zone choisir ?
Exporter en PDF|Produire une copie à mise en page stable pour la diffusion|Le tuteur veut imprimer le compte rendu sans ouvrir l’éditeur. Quelle action choisir ?
#
Cellule|Intersection d’une ligne et d’une colonne|Dans l’inventaire, quel type d’élément porte l’adresse C4 ?
Colonne|Ensemble vertical identifié par une lettre|Tu dois appliquer le format euro à tous les prix de C. Quel ensemble vertical sélectionner ?
Ligne|Ensemble horizontal identifié par un numéro|Un nouveau produit doit occuper les cases A7 à D7. Quelle partie horizontale ajoute-t-on ?
Plage|Ensemble de cellules désigné par ses limites|Dans la formule du stock, comment nomme-t-on B2:B6 ?
=B2*C2|Valeur de stock pour quantité B2 et prix unitaire C2|B2 contient 8 unités et C2 vaut 3 €. Quelle formule donnera 24 € et suivra les changements ?
=SOMME(D2:D6)|Addition de toutes les valeurs de D2 à D6|Quelle formule additionne exactement les cinq valeurs de stock en colonne D ?
=MOYENNE(D2:D6)|Somme des valeurs numériques divisée par leur nombre|Tu veux la valeur moyenne des cinq lignes de stock en D2 à D6. Quelle formule choisir ?
Filtre|Affichage temporaire des seules lignes correspondant à un critère|Comment ne voir que les produits sous le seuil de 5 sans effacer les autres ?
Tri|Réorganisation des lignes selon un critère|Tu veux classer tous les produits par quantité croissante en gardant les prix associés. Quelle opération appliquer au tableau ?
Poignée de recopie|Petit repère à faire glisser pour étendre une formule|Tu veux adapter le calcul de D2 aux lignes suivantes en tirant le coin de la cellule. Que manipules-tu ?
#
Choix multiples|Type de question Forms à une réponse parmi plusieurs propositions|Le client doit choisir un seul créneau parmi trois boutons ronds. Quel type utiliser ?
Cases à cocher|Question autorisant plusieurs choix simultanés|Le salarié peut sélectionner plusieurs jours disponibles. Quel type choisir ?
Réponse courte|Saisie libre sur une seule ligne|Tu veux connaître le nom d’un produit absent de ta liste. Quel format libre sur une ligne convient ?
Paragraphe|Zone de texte libre sur plusieurs lignes|Le client doit expliquer en détail son expérience avec le service après-vente. Quel type convient ?
Échelle linéaire|Notation sur une suite de valeurs numériques bornées|Tu mesures la satisfaction de 1 à 5 avec une légende aux extrémités. Quel format choisir ?
Obligatoire|Réglage qui empêche de sauter une question|Le formulaire ne doit pas partir sans avis global. Quelle option activer sur cette question ?
Aperçu|Vue de contrôle du questionnaire côté participant|Comment vérifier le rendu des questions avant de diffuser le sondage ?
Lien répondant|Adresse à transmettre pour remplir le formulaire publié|Tu veux que les clients répondent sans changer les questions. Quelle adresse fournir ?
Onglet Réponses|Zone où consulter les envois et leur synthèse|Après la collecte, où vois-tu la répartition des votes dans Forms ?
Corrigé|Définition des réponses attendues et des points dans un questionnaire|Tu crées un contrôle autocorrigé. Où indiquer la bonne réponse et le barème ?
#
Diapositive|Une page écran dans une présentation|Tu dois ajouter une page entre le contexte et le bilan de ton exposé. Que crées-tu ?
Thème|Ensemble cohérent de polices et de couleurs|Toute la présentation doit adopter la même identité visuelle. Quel réglage global choisir ?
Mise en page|Disposition des emplacements sur une diapositive|Tu veux une diapositive avec un titre et deux colonnes déjà disposées. Quel réglage utiliser ?
Transition|Effet entre deux diapositives|Tu souhaites un fondu lors du passage de la première page à la deuxième. Que régler ?
Animation|Effet appliqué à un élément dans une diapositive|Tu veux faire apparaître les arguments un à un sur la même page. Que régler ?
Notes du présentateur|Texte d’aide destiné à la personne qui parle|Où conserver le détail de ton argumentaire sans surcharger l’écran projeté ?
Diaporama|Mode de projection des diapositives au public|Quelle commande lancer pour afficher les pages en grand sans outils d’édition ?
Graphique|Représentation visuelle de données chiffrées|Tu veux comparer d’un coup d’œil les ventes de trois rayons par des barres. Quel objet insérer ?
Dupliquer la diapositive|Reprendre à l’identique le contenu d’une page pour en faire une variante|Tu veux garder la page initiale et l’adapter pour un second produit. Quelle commande choisir ?
Zone de texte|Objet qui reçoit du texte à un endroit libre|Comment ajouter une légende indépendante sous une photo dans Slides ?
#
Événement|Entrée du calendrier avec heure de début et de fin|Tu réserves jeudi de 10 h à 10 h 20 pour un point d’équipe. Que créer dans Agenda ?
Invités|Personnes conviées à un événement précis|Où ajouter les collègues qui doivent recevoir l’invitation à la réunion ?
Notification|Alerte associée à une échéance|Tu veux être prévenu dix minutes avant l’entretien. Que programmer ?
Récurrence|Répétition automatique à intervalles choisis|Le point stock revient chaque lundi. Quel réglage évite de le recréer ?
Lieu|Champ indiquant où se rendre|Où noter « Salle 14, premier étage » pour que les participants sachent où aller ?
Description|Zone de détails et de consignes de l’événement|Où écrire les trois sujets à préparer et le lien du dossier avant la réunion ?
Vue Semaine|Affichage des événements sur plusieurs journées consécutives d’une même semaine|Tu veux comparer les cours du lundi au vendredi sur un seul écran détaillé. Quelle vue choisir ?
Disponibilité|Indication du caractère libre ou occupé d’un créneau|Tu crées un repère de révision qui doit laisser le créneau libre aux yeux des autres. Quel réglage changer ?
Fuseau horaire|Référence géographique pour l’heure locale|Deux agences à Paris et Montréal ont un décalage. Quel paramètre vérifier avant l’invitation ?
Réponse à l’invitation|Action pour accepter, refuser ou indiquer une présence incertaine|Tu ne peux pas assister au point de vendredi. Comment informer l’organisateur depuis l’événement reçu ?
#
Inventaire|Relevé des quantités réellement présentes|Avant l’ouverture du Hanout, il faut compter chaque référence et comparer les quantités. Quel document commencer ?
Compte rendu|Trace rédigée des échanges, décisions et suites|Après la réunion du personnel, quel écrit diffuser pour garder une trace des engagements ?
Questionnaire|Série de questions communes pour recueillir des réponses comparables|Les RH veulent recueillir séparément les préférences de 40 salariés. Quel support préparer ?
Tableau de bord|Vue synthétique de plusieurs indicateurs de suivi|Le responsable veut suivre chaque semaine ventes, retours et satisfaction sur un seul écran. Quel support construire ?
Planning|Répartition des personnes et des activités dans le temps|Le manager doit répartir les postes d’accueil entre les équipiers de la semaine. Quel document concevoir ?
Ordre du jour|Liste structurée des sujets à aborder en réunion|Avant une réunion, comment nommer la liste envoyée pour annoncer les décisions à préparer ?
Diaporama|Support visuel découpé en écrans pour accompagner la parole|Quel support projeter au comité pour présenter trois résultats en trois minutes ?
Dossier partagé|Emplacement commun à accès contrôlé regroupant plusieurs fichiers|Les équipes doivent retrouver au même endroit le compte rendu, le tableau et les affiches actualisées. Que créer ?
Fiche produit|Document regroupant caractéristiques et arguments pour une référence|Un client veut connaître les dimensions et les avantages d’un modèle précis. Quel document consulter ?
Feuille de présence|Relevé des participants effectivement présents à une séance|Les RH doivent distinguer les présents des simples invités après une formation. Quel support renseigner ?
#
Navigateur|Logiciel qui permet de consulter des sites web|Quelle catégorie de logiciel regroupe Chrome, Firefox et Edge ?
Moteur de recherche|Service qui propose des pages à partir de mots-clés|Tu ignores l’adresse d’un site et lances une requête sur le Web. Quel service classe les résultats ?
Cloud|Services distants accessibles en ligne|Tu retrouves ton document enregistré en ligne depuis un autre ordinateur. Sur quel principe repose ce stockage ?
Synchronisation|Mise en cohérence des versions d’un fichier entre appareils|Après reconnexion, une modification faite hors ligne apparaît sur ton autre appareil. Quel processus a eu lieu ?
Identifiant|Information utilisée pour désigner le compte de connexion|Quel terme désigne l’adresse saisie pour reconnaître ton compte avant la vérification du mot de passe ?
Authentification|Vérification que la personne est autorisée à se connecter au compte|Quelle opération sert à prouver ton identité lors de la connexion ?
Déconnexion|Action qui met fin à l’accès au compte sur cet appareil|Tu quittes le PC du lycée. Comment fermer la session Google avant de céder la place ?
Extension de fichier|Suffixe qui indique généralement le format d’un fichier|Comment appelle-t-on la terminaison .xlsx du classeur reçu ?
Tableur|Logiciel structuré en cellules, avec calculs et formules|À quelle famille appartiennent Excel, Calc et Sheets ?
Traitement de texte|Famille de logiciels de rédaction et de mise en forme de documents|Quelle famille regroupe Word, Writer et Docs ?`.split('\n#\n').map(s=>s.split('\n').map(r=>r.split('|')));
const multiple=`Pour demander deux cours au professeur, que doit contenir le message ?|Un objet qui indique la classe et le thème|Les titres des deux cours recherchés|Un renvoi à tous les élèves du groupe|Une demande d’accès Éditeur par défaut|Le destinataire doit identifier rapidement ta classe et les ressources attendues.
Quelles associations facilitent un passage de Microsoft 365 à Google ?|Excel et Sheets pour les calculs|PowerPoint et Slides pour un oral|Word et Forms pour un compte rendu|OneDrive et Gmail pour l’arborescence|Le tableur sert à calculer, le diaporama à présenter. Docs et Drive correspondent aux deux autres besoins.
Tu veux accéder à un seul original depuis deux dossiers. Que peux-tu faire ?|Conserver le fichier dans son dossier principal|Placer un raccourci dans le second|Dupliquer le fichier dans le second|Télécharger puis réimporter le document|Un raccourci pointe sur le même original. Une copie devient indépendante.
Le tuteur doit annoter sans réécrire. Quels réglages associer ?|Accès général limité|Invitation du tuteur comme Commentateur|Invitation du tuteur comme Lecteur seulement|Droit Éditeur sur le dossier parent|Le droit de commentaire suffit. Une autorisation plus large sur le dossier pourrait aussi permettre la modification.
Avant les vacances, comment vérifier ta fiche de révision ?|Tester les liens depuis ton compte|Nommer chaque activité par son thème|Conserver seulement les titres des onglets|Remplacer les liens par une capture de l’accueil|Il faut pouvoir identifier la ressource et la rouvrir.
Le rédacteur garde le dernier mot sur sa note. Comment faire relire son texte ?|Inviter les relecteurs comme Commentateurs|Demander des suggestions à accepter ou refuser|Envoyer à chacun une copie à modifier séparément|Donner un accès Éditeur à toute la classe|Les commentaires et suggestions gardent une seule version que le rédacteur peut arbitrer.
Quelles actions permettent de recalculer la valeur du stock de cinq articles ?|Saisir =B2*C2 en D2 et recopier jusqu’à D6|En D7 additionner D2 à D6|Saisir les cinq montants calculés à la main|Multiplier la somme des quantités par la somme des prix|Chaque prix est multiplié par sa propre quantité. On additionne ensuite les montants.
Pour sonder des clients sans leur montrer les avis des autres, quelles précautions prendre ?|Diffuser le lien répondant du formulaire publié|Désactiver la consultation du résumé par les répondants|Partager le classeur de réponses en lecture|Inviter les clients comme collaborateurs du formulaire|Les répondants remplissent le formulaire sans recevoir les données de l’enquête.
Tu dois comparer trois ventes en deux minutes à l’oral. Quels choix facilitent la lecture ?|Un graphique en barres légendé|Un titre annonçant le résultat clé|Un tableau des 200 tickets détaillés|Le texte intégral du discours projeté|Le public doit voir la comparaison pendant que tu en expliques les causes.
Une réunion change d’heure. Comment éviter deux rendez-vous concurrents ?|Modifier l’événement existant|Envoyer la mise à jour aux invités|Créer un second événement sans modifier le premier|Changer seulement l’heure écrite dans la description|Il faut modifier le créneau du calendrier et avertir les participants.
Le Hanout veut chiffrer ses stocks et connaître les goûts des clients. Que prévoir ?|Un tableur avec prix et quantités|Un questionnaire individuel à choix structurés|Une diapositive de prix calculés à la main|Un tableau des votes ouvert en modification à tous|Le tableur recalcule les montants et le questionnaire isole les réponses.
Quelles actions aident à protéger ton travail sur un poste partagé ?|Se déconnecter du compte Google en fin de séance|Vérifier qui peut ouvrir le dossier avant d’y déposer un travail|Fermer uniquement l’onglet du document|Partager le dossier complet pour transmettre un seul fichier|La session du compte et les autorisations du dossier se contrôlent séparément.`.split('\n').map(s=>s.split('|'));
function mix(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function card(m,i,k){
 let [term,def,story]=packs[m][i], opts,question,why=term+' • '+def+'.',correct;
 if(k===3){let [q,a,b,c,d,e]=multiple[m];question=q;opts=[a,b,c,d];correct=[a,b];why=e}
 else{
 let selector=k===2?1:0,others=packs[m].filter((_,j)=>j!==i);
 if(m===6&&i>=4&&i<=6)others=others.sort((a,b)=>Number(b[0].startsWith('='))-Number(a[0].startsWith('=')));
 else others=mix(others);
 opts=[packs[m][i],...others.slice(0,3)].map(r=>r[selector]);correct=[opts[0]];
 question=k===0?story:k===1?'Quelle notion correspond à cette définition ? « '+def+' »':'Que signifie « '+term+' » dans ce contexte ?';
 }
 return {id:[m,i,k].join('-'),m,question,why,choices:mix(opts).map(t=>[t,correct.includes(t)]),multi:k===3}
}
function deckFor(mode,s,n){
 const ms=mode==='all'?topics.map((_,i)=>i):mode==='one'?[s]:Array.from({length:s+1},(_,i)=>i);
 const streams=ms.map(m=>{let terms=mix([...Array(10).keys()]),start=terms.map((_,j)=>j%4===0?1:j%4===1?2:0),a=[];
 for(let j=0;j<3;j++)terms.forEach((v,i)=>a.push(card(m,v,(start[i]+j)%3)));
 a.splice(4,0,card(m,0,3));return a});
 const deck=[];let order=mix(streams);while(deck.length<n){for(let st of order){if(deck.length<n)deck.push(st.shift())}}
 if(!deck.some(q=>q.multi))deck[Math.floor(deck.length/2)]=card(deck[Math.floor(deck.length/2)].m,0,3);
 return deck
}
