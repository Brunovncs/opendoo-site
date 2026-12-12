import type { HelpTexts } from "./index";

export const fr: HelpTexts<"fr"> = {
  "ai-that-controls-your-pc": {
    title: "Une IA qui agit sur votre PC : ce qu'elle peut faire sous Windows",
    metaTitle: "Une IA qui contrôle le PC sous Windows 11 ?",
    description: "Comment utiliser l'IA que vous avez déjà pour entretenir Windows 10 et 11 : ce qu'elle peut faire, ce qui demande votre accord et ce que ça coûte.",
    answer:
      "Oui : OpenDoo est une application gratuite et open source pour Windows 10 et 11 qui utilise l'IA que vous avez déjà (ChatGPT, Gemini, Claude et d'autres) pour lancer des actions toutes prêtes sur votre PC. Chaque action dit quels outils l'IA peut utiliser, et rien ne change sur l'ordinateur sans votre confirmation.",
    steps: [
      "Téléchargez OpenDoo sur le site et installez-le. Windows demande l'autorisation d'administrateur, parce que l'application s'installe pour tous les utilisateurs du PC.",
      "À la première ouverture, choisissez l'IA : celle que vous utilisez déjà (ChatGPT, Gemini, Claude, GitHub Copilot, Cursor ou OpenCode), une IA locale qui tourne sur votre PC (LM Studio ou Ollama), OpenRouter ou une clé d'API.",
      "Si vous voulez voir quelque chose avant de connecter une IA, cliquez sur Voir mon PC : OpenDoo montre la mémoire, les disques, les programmes qui s'ouvrent avec Windows et les arrêts inattendus, sans IA.",
      "Dans Accueil, décrivez ce qui se passe, ou ouvrez la Boutique, choisissez une action, cliquez sur Ajouter puis sur Commencer.",
      "Quand l'IA veut changer quelque chose, une carte ou un plan s'affiche avec ce qui va se passer. Le changement n'a lieu que lorsque vous cliquez sur Autoriser, ou lorsque vous cochez et confirmez les éléments du plan.",
    ],
    sections: [
      {
        heading: "Combien ça coûte",
        body: [
          "OpenDoo est gratuit et sous licence MIT : son code est public sur GitHub. Il ne fait rien payer et ne se place pas entre vous et l'IA.",
          "L'IA, c'est la vôtre. Si vous avez déjà un abonnement à ChatGPT, Claude ou une autre, OpenDoo l'utilise avec votre compte. Gemini a une offre gratuite avec un compte Google. Une IA locale, comme LM Studio ou Ollama, est gratuite et tourne sur votre PC, mais il faut un ordinateur avec beaucoup de mémoire pour qu'elle réponde bien.",
        ],
      },
      {
        heading: "Ce que l'IA peut faire et ce qu'elle ne peut pas faire",
        body: [
          "L'IA n'a pas un accès libre à l'ordinateur. Elle ne prend pas la main sur la souris et le clavier : elle travaille seulement avec les outils que chaque action liste, comme lire l'historique des erreurs de Windows, mesurer des dossiers ou analyser un lien.",
          "Lire peut se faire tout seul. Changer, non : avant tout changement, une carte ou un plan montre ce qui va se passer, et c'est vous qui confirmez. Les fichiers personnels retirés vont à la Corbeille, d'où vous pouvez les restaurer, et les changements dans Windows peuvent être défaits avec l'action Annuler une modification.",
          "Certaines actions utilisent des outils créés en dehors de l'équipe d'OpenDoo, qu'OpenDoo n'a pas encore examinés. La page de l'action indique lesquels, et la première fois, l'application vous demande si vous voulez les utiliser.",
        ],
      },
      {
        heading: "Ce qui sort de votre ordinateur",
        body: [
          "Ce que l'IA lit pour vous répondre part vers le service d'IA que vous avez choisi, comme lorsque vous discutez avec elle dans le navigateur. Avec une IA locale, cela reste sur le PC.",
          "Les clés d'API sont gardées dans le Gestionnaire d'identification de Windows. Une fois par jour, l'application envoie un signal d'usage anonyme (version, langue, Windows et combien d'actions ont tourné ou échoué), sans ce que vous avez demandé, les réponses ou vos fichiers. Vous pouvez le couper dans Paramètres, avec l'option Envoyer l'usage anonyme.",
        ],
      },
      {
        heading: "Quand ce n'est pas le bon outil",
        body: [
          "OpenDoo fonctionne seulement sur Windows 10 et 11. Il ne répare pas une pièce défectueuse : si le problème est matériel, comme un SSD qui lâche ou une surchauffe, il aide à le repérer, mais la réparation, c'est pour un technicien.",
        ],
      },
    ],
  },

  "slow-pc": {
    title: "PC lent : que faire pour rendre l'ordinateur plus rapide",
    metaTitle: "PC lent, que faire ? Comment l'accélérer",
    description: "Découvrez ce qui ralentit Windows (programmes au démarrage, disque plein, peu de mémoire) et quoi régler en premier, avec ou sans IA.",
    answer:
      "Un PC devient lent presque toujours pour trois raisons : trop de programmes qui s'ouvrent avec Windows, un disque presque plein ou trop peu de mémoire pour ce que vous faites. Commencez par le Gestionnaire des tâches (Ctrl + Maj + Échap) pour voir ce qui pèse, désactivez ce qui s'ouvre tout seul et libérez de l'espace avant de penser à tout réinstaller.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Analyser mon PC. Elle se contente de regarder : elle lit le processeur, la mémoire, les disques, les programmes qui s'ouvrent avec Windows et l'historique des plantages, puis donne les trois points les plus importants, sans termes techniques.",
      "Pour régler le problème, utilisez l'action Pourquoi mon PC est-il lent ?. L'IA montre ce qui pèse le plus, dans l'ordre, et prépare un plan.",
      "Dans le plan, cochez ce que vous voulez changer. Vous voyez l'aperçu avant, et seul ce que vous avez coché est appliqué quand vous cliquez sur Appliquer.",
      "Si quelque chose va moins bien ensuite, l'action Annuler une modification remet ce qui a été changé.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        body: [
          "Ouvrez le Gestionnaire des tâches avec Ctrl + Maj + Échap. Dans l'onglet Processus, cliquez sur la colonne Mémoire ou Processeur pour voir ce qui consomme le plus en ce moment.",
          "Dans l'onglet Applications de démarrage (sous Windows 10, Démarrage), faites un clic droit sur ce dont vous n'avez pas besoin dès l'allumage et choisissez Désactiver. Un programme désactivé à cet endroit reste installé et s'ouvre normalement quand vous le lancez.",
        ],
        list: [
          "Libérez de l'espace : quand le disque est presque plein, Windows ralentit. Regardez dans Paramètres > Système > Stockage.",
          "Redémarrez vraiment de temps en temps : un arrêt normal, avec le démarrage rapide de Windows, ne remet pas tout à zéro. Utilisez Redémarrer.",
          "Installez les mises à jour de Windows et redémarrez quand il le demande.",
          "Lancez une analyse complète dans Sécurité Windows si la lenteur est apparue d'un coup.",
        ],
      },
      {
        heading: "Quand la lenteur vient du matériel",
        body: [
          "Si l'ordinateur a un disque dur mécanique (pas un SSD) ou 4 Go de mémoire, les réglages aident peu. Remplacer le disque dur par un SSD ou ajouter de la mémoire fait en général plus de différence que n'importe quel nettoyage, et c'est un travail pour un technicien si vous n'avez pas l'habitude.",
          "Un ventilateur qui souffle fort en permanence et un PC qui chauffe peuvent venir de la poussière ou d'une pâte thermique trop vieille : là aussi, c'est un cas pour un technicien.",
        ],
      },
      {
        heading: "Ce que l'IA peut toucher et ce qu'elle ne touche pas",
        body: [
          "Dans l'action Analyser mon PC, l'IA ne change aucun réglage et ne supprime aucun fichier. Dans l'action Pourquoi mon PC est-il lent ?, elle peut désactiver des programmes qui s'ouvrent avec Windows et d'autres réglages qui ralentissent, mais seulement ce que vous cochez et confirmez, avec un aperçu. Cette action utilise agenticdisk, un outil créé en dehors de l'équipe d'OpenDoo qu'OpenDoo n'a pas encore examiné ; la première fois, l'application vous demande si vous voulez l'utiliser.",
        ],
      },
    ],
  },

  "clean-pc": {
    title: "Comment nettoyer son PC sans le réinitialiser et libérer de l'espace",
    metaTitle: "Nettoyer son PC sans réinitialiser : fichiers inutiles",
    description: "Supprimez fichiers temporaires, caches et installateurs oubliés sous Windows 10 et 11 sans réinstaller, en voyant ce qui part avant, avec ou sans IA.",
    answer:
      "Vous pouvez libérer beaucoup d'espace sans tout réinstaller : supprimez les fichiers temporaires et les caches de Windows, puis retirez les gros fichiers et les installateurs oubliés dans vos dossiers. Windows fait lui-même la première partie dans Paramètres > Système > Stockage > Fichiers temporaires.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Nettoyage sûr du disque. L'IA trouve les caches, les fichiers temporaires et les dossiers que les outils de programmation recréent tout seuls, avec la taille de chaque élément.",
      "Cochez ce qui peut partir et cliquez sur Libérer. Avant, vous voyez l'aperçu de tout.",
      "Ensuite, ouvrez l'action Libérer de l'espace dans mes dossiers. Elle mesure Téléchargements, Documents, Images, Vidéos, Musique et le Bureau, et montre les plus gros fichiers et les anciens installateurs.",
      "Cochez ce que vous ne voulez plus et cliquez sur Envoyer à la Corbeille. Si vous changez d'avis, restaurez les fichiers depuis la Corbeille.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        list: [
          "Paramètres > Système > Stockage > Fichiers temporaires : cochez ce que vous voulez effacer et cliquez sur Supprimer les fichiers.",
          "Activez l'Assistant Stockage sur le même écran, pour que Windows supprime les fichiers temporaires tout seul de temps en temps.",
          "Ouvrez le Nettoyage de disque (tapez nettoyage de disque dans le menu Démarrer) et cliquez sur Nettoyer les fichiers système pour inclure les restes de mises à jour.",
          "Dans le dossier Téléchargements, triez par taille et supprimez les installateurs (.exe et .msi) des programmes déjà installés.",
          "Ne videz la Corbeille que lorsque vous êtes sûr : après, les fichiers ne reviennent plus.",
        ],
        body: [],
      },
      {
        heading: "Ce qu'on peut supprimer sans risque",
        body: [
          "Les caches et les fichiers temporaires ne posent pas de problème : Windows et les programmes les recréent quand ils en ont besoin. Dans Nettoyage sûr du disque, ils sont supprimés définitivement, sans passer par la Corbeille. Les fichiers de vos dossiers, eux, vont à la Corbeille dans l'action Libérer de l'espace dans mes dossiers, d'où vous pouvez les restaurer.",
          "Ne supprimez pas à la main les dossiers de Windows, comme System32 ou WinSxS, ni les fichiers des programmes installés : cela peut empêcher Windows de démarrer.",
        ],
      },
      {
        heading: "Ce que l'IA peut toucher et ce qu'elle ne touche pas",
        body: [
          "Pendant le nettoyage, l'IA ne touche pas à vos documents, photos, musiques et vidéos, et ne vide pas la Corbeille ni ne nettoie Téléchargements sans que vous le choisissiez. Cette action utilise agenticdisk, un outil créé en dehors de l'équipe d'OpenDoo qu'OpenDoo n'a pas encore examiné ; la première fois, l'application vous demande si vous voulez l'utiliser.",
          "Dans Libérer de l'espace dans mes dossiers, elle voit la taille et la date des fichiers, mais n'ouvre pas leur contenu, et ne supprime rien définitivement.",
        ],
      },
      {
        heading: "Quand nettoyer ne suffit pas",
        body: [
          "Si le disque se remplit de nouveau en quelques jours, un programme écrit trop de données. Et si le disque est petit (128 Go ou moins), un SSD plus grand ou un disque dur externe pour les photos et les vidéos règle mieux le problème que n'importe quel nettoyage.",
        ],
      },
    ],
  },

  "duplicate-files": {
    title: "Comment trouver et supprimer les fichiers en double sur son PC",
    metaTitle: "Fichiers en double sur le PC : les trouver et supprimer",
    description: "Trouvez les copies de photos, vidéos et documents en comparant leur contenu, pas le nom, et n'envoyez à la Corbeille que ce que vous choisissez.",
    answer:
      "Windows n'a pas d'outil intégré pour trouver les doublons. La méthode fiable consiste à comparer le contenu des fichiers, pas leur nom, parce que les copies portent souvent des noms différents, comme photo (1).jpg. L'action Trouver les fichiers en double d'OpenDoo fait cette comparaison dans vos dossiers et n'envoie à la Corbeille que ce que vous cochez.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Trouver les fichiers en double.",
      "L'IA compare les fichiers de Téléchargements, Bureau, Documents, Images, Vidéos et Musique, même si ces dossiers sont dans OneDrive.",
      "Dans chaque groupe de copies, OpenDoo propose déjà celle à garder : la plus ancienne qui n'est ni dans Téléchargements ni sur le Bureau.",
      "Vérifiez les copies cochées et cliquez sur Envoyer à la Corbeille. Pour un autre dossier, comme un disque dur externe, demandez-le dans la conversation en donnant le chemin complet, comme D:\\Photos.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        body: [
          "Dans l'Explorateur de fichiers, ouvrez le dossier, passez l'affichage en Détails et triez par Taille. Les fichiers de même taille aux noms proches, comme rapport.pdf et rapport (1).pdf, sont probablement des copies.",
          "Avant de supprimer, ouvrez les deux et vérifiez qu'ils sont identiques. Cette méthode marche pour quelques dossiers, mais elle ne trouve pas les copies qui ont des noms différents et ne permet pas de comparer des milliers de photos.",
        ],
      },
      {
        heading: "D'où viennent toutes ces copies",
        body: [
          "Les copies apparaissent quand la même photo arrive par WhatsApp et par la sauvegarde du téléphone, quand un fichier est téléchargé deux fois (Windows l'enregistre sous le nom fichier (1)) ou quand un dossier est copié ailleurs et que l'original reste en place. Les photos et les vidéos sont ce qui prend le plus de place, alors c'est par elles qu'il vaut mieux commencer.",
        ],
      },
      {
        heading: "Les précautions avant de supprimer",
        list: [
          "Les photos retouchées ne sont pas des doublons : un recadrage ou un filtre modifie le fichier, et la comparaison par contenu ne met pas les deux ensemble.",
          "Les fichiers qui sont seulement dans le cloud OneDrive ne sont pas téléchargés pour la comparaison. OpenDoo vous prévient quand c'est le cas.",
          "Ne videz la Corbeille qu'après avoir vérifié que rien d'important n'est parti.",
        ],
        body: [],
      },
      {
        heading: "Ce que l'IA peut toucher et ce qu'elle ne touche pas",
        body: [
          "L'IA compare les fichiers des dossiers personnels et met à la Corbeille les copies que vous approuvez. Elle ne vide jamais la Corbeille et ne supprime jamais de fichiers définitivement. L'outil qui fait la comparaison est celui d'OpenDoo.",
        ],
      },
    ],
  },

  "organize-files-with-ai": {
    title: "Une IA pour ranger les fichiers du PC : comment trier ses dossiers",
    metaTitle: "Ranger ses fichiers avec une IA : trier ses dossiers",
    description: "Rangez Documents et Téléchargements avec une IA : factures, contrats et reçus, ou installateurs et médias, en voyant tout avant le déplacement.",
    answer:
      "Une IA peut lire ce qui traîne en vrac dans vos dossiers et proposer un rangement, mais c'est vous qui décidez. Dans OpenDoo, l'action Ranger mes documents classe factures, contrats, reçus et papiers personnels, et l'action Ranger mes Téléchargements trie les fichiers par type. Rien n'est supprimé, et rien n'est déplacé avant votre confirmation.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Ranger mes documents. L'IA lit les documents en vrac du dossier Documents, comprend ce qu'est chacun et montre le rangement proposé, avec le nombre de fichiers qui vont dans chaque groupe.",
      "Si vous êtes d'accord, confirmez. Elle crée les dossiers et y déplace les fichiers, à l'intérieur de Documents.",
      "Pour le dossier Téléchargements, ouvrez l'action Ranger mes Téléchargements. Elle regroupe les fichiers en vrac par type : documents, images, vidéos, musique, archives et installateurs.",
      "Cochez les types que vous voulez ranger et cliquez sur Ranger les fichiers dans leurs dossiers. Les installateurs ne sont pas cochés au départ. Si le résultat ne vous plaît pas, cliquez sur Annuler.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        body: [
          "Créez peu de dossiers, avec des noms clairs, comme Factures, Contrats, Reçus et Personnel. Trop de dossiers finit en un autre désordre.",
          "Dans l'Explorateur de fichiers, faites un clic droit dans un espace vide, puis Regrouper par > Type : les fichiers semblables se retrouvent ensemble et vous pouvez les sélectionner et les glisser d'un coup. Dans Téléchargements, faites-le une fois par mois.",
        ],
      },
      {
        heading: "Ce que l'IA peut toucher et ce qu'elle ne touche pas",
        body: [
          "Dans Ranger mes documents, l'IA lit les documents du dossier Documents, crée des dossiers et y déplace des fichiers, seulement avec votre confirmation. Elle ne touche pas aux dossiers hors de Documents et ne supprime aucun fichier.",
          "Dans Ranger mes Téléchargements, elle voit les fichiers en vrac et range dans des dossiers à l'intérieur de Téléchargements les types que vous cochez. Elle ne supprime ni n'écrase aucun fichier.",
          "Les outils de ces deux actions viennent d'OpenDoo et du projet officiel Model Context Protocol.",
        ],
      },
      {
        heading: "Ce qu'il faut savoir avant",
        body: [
          "Pour comprendre un document, l'IA en lit le texte. Ce texte part vers le service d'IA que vous avez connecté, comme si vous colliez le document dans une conversation. Si le dossier contient des documents sensibles, utilisez une IA locale, qui tourne sur le PC, ou rangez cette partie à la main.",
          "L'IA ne classe pas les photos par visage ou par lieu et ne renomme pas les fichiers. Pour les copies, utilisez l'action Trouver les fichiers en double avant de ranger.",
        ],
      },
    ],
  },

  "remove-bloatware": {
    title: "Comment supprimer les bloatwares de Windows 11 sans risque",
    metaTitle: "Supprimer les bloatwares de Windows 11 sans risque",
    description: "Retirez les versions d'essai, les jeux et les pubs livrés avec le PC sous Windows 10 et 11, en sachant ce qu'est chaque élément avant de le retirer.",
    answer:
      "Les bloatwares sont les programmes installés sans que vous les ayez demandés : antivirus en version d'essai, jeux, applications du fabricant et publicités dans le menu Démarrer. Vous pouvez retirer la plupart dans Paramètres > Applications > Applications installées, et couper les pubs dans Personnalisation. La précaution : savoir à quoi sert chaque élément avant de le retirer.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Retirer les programmes livrés avec le PC.",
      "L'IA liste ce qui a été préinstallé en usine, les applications que Windows installe tout seul et les pubs du menu Démarrer et de l'écran de verrouillage, et vous dit ce qu'est chaque élément.",
      "Cochez seulement ce que vous voulez retirer. Vous voyez l'aperçu avant tout changement.",
      "Cliquez sur Appliquer. Si un élément demande les droits d'administrateur, le bouton Exécuter en tant qu'administrateur apparaît, et Windows vous demande de confirmer.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        list: [
          "Paramètres > Applications > Applications installées : cliquez sur les trois points à côté du programme, puis sur Désinstaller.",
          "Paramètres > Personnalisation > Démarrer : désactivez les recommandations et les suggestions d'applications.",
          "Paramètres > Personnalisation > Écran de verrouillage : désactivez les anecdotes et les conseils.",
          "Paramètres > Confidentialité et sécurité > Général : désactivez l'identifiant de publicité.",
          "Avant de retirer beaucoup de choses, créez un point de restauration : tapez créer un point de restauration dans le menu Démarrer et cliquez sur Créer.",
        ],
        body: ["Si vous ne savez pas à quoi sert un programme, cherchez son nom avant de le désinstaller."],
      },
      {
        heading: "Ce qu'il ne faut pas retirer",
        body: [
          "Les pilotes et les utilitaires du fabricant que vous utilisez, comme ceux du pavé tactile, du son ou des touches de fonction des portables, peuvent sembler inutiles et vous manquer ensuite. C'est pareil pour Microsoft Visual C++ et .NET : beaucoup de programmes en ont besoin.",
          "Dans le doute, gardez-le : un programme qui ne s'ouvre pas tout seul prend de la place, mais ne ralentit pas le PC. Certaines grosses mises à jour de Windows peuvent réinstaller des applications que vous avez retirées. Il suffit de les retirer de nouveau.",
        ],
      },
      {
        heading: "Ce que l'IA peut toucher et ce qu'elle ne touche pas",
        body: [
          "L'IA voit les programmes installés et les réglages de publicité de Windows, et ne retire que ce que vous cochez et confirmez. Cette action utilise agenticdisk, un outil créé en dehors de l'équipe d'OpenDoo qu'OpenDoo n'a pas encore examiné ; la première fois, l'application vous demande si vous voulez l'utiliser.",
        ],
      },
    ],
  },

  "blue-screen": {
    title: "Écran bleu sous Windows 11 : trouver la cause et le résoudre",
    metaTitle: "Écran bleu sous Windows 11 : comment le résoudre",
    description: "Trouvez la cause des écrans bleus et des plantages sous Windows 10 et 11 dans l'historique des erreurs, quoi essayer d'abord et quand c'est une pièce.",
    answer:
      "L'écran bleu, c'est Windows qui s'arrête pour ne rien abîmer, et son code d'erreur indique par où commencer. Consultez l'historique dans l'Analyseur de fiabilité, mettez à jour Windows et les pilotes, et annulez ce qui a changé juste avant les plantages. S'ils continuent après ça, il peut s'agir d'un défaut de la mémoire, du disque ou d'une surchauffe.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Écrans bleus et plantages.",
      "L'IA lit l'historique des écrans bleus avec le code de chaque erreur, les arrêts inattendus, les erreurs matérielles que Windows enregistre et les services qui échouent au démarrage.",
      "Elle explique le schéma des plantages (quand, à quelle fréquence, avec quel code) et la cause la plus probable.",
      "S'il y a quelque chose à faire de votre côté, les étapes s'affichent à l'écran, avec la question Les plantages ont-ils cessé ? pour avancer jusqu'à ce que ce soit réglé.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        list: [
          "Tapez fiabilité dans le menu Démarrer et ouvrez Afficher l'historique de fiabilité. Chaque croix rouge est une panne ; cliquez dessus pour voir les détails et le code.",
          "Notez le code de l'écran bleu, comme MEMORY_MANAGEMENT ou IRQL_NOT_LESS_OR_EQUAL, et cherchez-le avec le modèle de votre PC.",
          "Installez les mises à jour de Windows et téléchargez les pilotes vidéo et du chipset sur le site du fabricant.",
          "Si les plantages ont commencé après l'installation d'un pilote ou d'un programme, désinstallez-le, ou revenez à la version précédente du pilote dans le Gestionnaire de périphériques.",
          "Lancez le Diagnostic de mémoire Windows (tapez mdsched dans le menu Démarrer) pour tester la mémoire.",
        ],
        body: [],
      },
      {
        heading: "Quand il faut un technicien",
        body: [
          "Des plantages avec des codes toujours différents, des erreurs matérielles dans l'historique ou un PC qui s'éteint tout seul quand il chauffe viennent souvent d'une pièce : mémoire, SSD, alimentation ou refroidissement. Dans ces cas, apportez-le à un technicien et montrez-lui l'historique.",
          "Ne supprimez pas les fichiers de vidage mémoire, que Windows enregistre quand il plante : ils aident le technicien à trouver la cause.",
        ],
      },
      {
        heading: "Ce que l'IA peut toucher et ce qu'elle ne touche pas",
        body: [
          "L'IA lit l'historique des erreurs de Windows et la liste des pilotes. Elle ne touche pas aux pilotes d'elle-même. Cette action utilise agenticdisk, un outil créé en dehors de l'équipe d'OpenDoo qu'OpenDoo n'a pas encore examiné ; la première fois, l'application vous demande si vous voulez l'utiliser. Pour les programmes qui se ferment tout seuls sur une erreur, utilisez l'action Analyser mon PC.",
        ],
      },
    ],
  },

  "can-my-pc-run-it": {
    title: "Mon PC peut-il faire tourner ce jeu ? Comparer avec la configuration requise",
    metaTitle: "Mon PC peut-il faire tourner ce jeu ? Comparez",
    description: "Comparez le processeur, la mémoire et la carte graphique de votre PC à la configuration minimale et recommandée d'un jeu ou d'un programme avant d'acheter.",
    answer:
      "Pour savoir si votre PC peut faire tourner un jeu, comparez quatre éléments avec la configuration officielle : processeur, mémoire, carte graphique et espace libre, plus la version de Windows. Vous trouvez les vôtres dans le Gestionnaire des tâches, onglet Performances, et ceux du jeu sur sa page officielle ou dans la boutique, à la rubrique configuration requise.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Mon PC peut-il faire tourner ce jeu ou ce programme ? et donnez le nom du jeu ou du programme.",
      "L'IA lit le processeur, la mémoire, l'espace libre, la version de Windows et les cartes graphiques de cet ordinateur.",
      "Elle cherche la configuration minimale et recommandée. Avant d'ouvrir chaque page, OpenDoo montre l'adresse et vous demande l'autorisation.",
      "Vous obtenez la comparaison point par point et le verdict : tourne bien, tourne au minimum ou ne tourne pas, avec ce qui limite le plus et la page d'où vient la configuration.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        list: [
          "Ouvrez le Gestionnaire des tâches (Ctrl + Maj + Échap), onglet Performances : vous y trouvez le processeur, la mémoire et le GPU, c'est-à-dire la carte graphique.",
          "Dans Paramètres > Système > Informations système, regardez la version de Windows.",
          "Dans l'Explorateur de fichiers, sous Ce PC, regardez l'espace libre sur le disque.",
          "Ouvrez la page du jeu dans la boutique (Steam, Epic, Microsoft Store) et comparez avec la configuration requise, minimale et recommandée.",
        ],
        body: [
          "Si le PC a deux cartes graphiques, une intégrée et une dédiée, comparez avec la dédiée, c'est elle qui fait tourner les jeux.",
        ],
      },
      {
        heading: "Les limites de la comparaison",
        body: [
          "Comparer des processeurs et des cartes de générations différentes reste approximatif. L'IA dit quand elle n'est pas sûre au lieu de deviner, et n'invente pas de chiffres de performance. Tourner au minimum veut souvent dire graphismes au plus bas et résolution réduite.",
          "Un portable en mode économie d'énergie est moins performant : jouez branché sur le secteur.",
        ],
      },
      {
        heading: "Ce que l'IA peut faire et ce qu'elle ne peut pas faire",
        body: [
          "L'IA voit le processeur, la mémoire, les disques et la carte graphique, et cherche la configuration requise sur Internet. Elle n'installe ni ne télécharge le jeu ou le programme. La recherche utilise DuckDuckGo Search, un outil de la communauté qu'OpenDoo n'a pas encore examiné ; la première fois, l'application vous demande si vous voulez l'utiliser.",
        ],
      },
    ],
  },

  "slow-wifi": {
    title: "Wi-Fi lent sur le PC : trouver la cause et y remédier",
    metaTitle: "Wi-Fi lent sur le PC ? Comment trouver la cause",
    description: "Découvrez si votre Wi-Fi lent vient d'un signal faible, de la mauvaise bande, de la box ou du fournisseur, et quoi tester d'abord sous Windows 10 et 11.",
    answer:
      "Un Wi-Fi lent a trois causes courantes : un signal faible, la bande 2,4 GHz encombrée ou un fournisseur d'accès qui livre moins que le débit que vous payez. Testez près de la box et, si possible, avec un câble : si c'est lent aussi par câble, le problème vient du fournisseur ; si seul le Wi-Fi est lent, c'est le signal ou la box.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Comprendre pourquoi le Wi-Fi est lent. Si vous le savez, indiquez le débit que vous payez.",
      "L'IA lit le signal du Wi-Fi, la bande (2,4, 5 ou 6 GHz) et le canal, mesure le temps de réponse et le débit, et les compare avec ce que vous payez.",
      "Vous obtenez la cause la plus probable et quoi tester d'abord, avec les étapes à l'écran et la question Ça a marché ?.",
      "Si la connexion coupe complètement ou si plus rien ne s'ouvre, utilisez l'action Diagnostiquer ma connexion, qui vérifie la carte réseau, la box, le DNS et le débit.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        list: [
          "Redémarrez la box : débranchez-la, attendez 30 secondes et rebranchez-la.",
          "Rapprochez-vous de la box et refaites le test. Les murs, les miroirs et le micro-ondes gênent le signal.",
          "Si votre réseau a un nom avec 5G ou 5 GHz, connectez-vous dessus quand vous êtes près de la box : il est plus rapide, mais porte moins loin.",
          "Faites un test de débit avec le PC branché par câble et un autre en Wi-Fi, et comparez avec l'offre indiquée sur votre facture Internet.",
          "Vérifiez si un autre appareil télécharge quelque chose de lourd en même temps.",
        ],
        body: [],
      },
      {
        heading: "Quand il faut appeler le fournisseur ou un technicien",
        body: [
          "Si, par câble, le débit reste bien en dessous de ce que vous payez à différentes heures, appelez votre fournisseur d'accès avec les résultats des tests. Si la box est ancienne et n'a pas la bande 5 GHz, la remplacer règle souvent plus de choses que n'importe quel réglage sur le PC.",
        ],
      },
      {
        heading: "Ce que l'IA peut toucher et ce qu'elle ne touche pas",
        body: [
          "L'IA voit le signal, la bande et le canal du Wi-Fi, et mesure le temps de réponse et le débit d'Internet. Elle ne modifie pas les réglages du réseau ni ceux de la box. Les outils de cette action sont ceux d'OpenDoo.",
          "Si vous ne dites pas ce que vous payez, elle ne devine pas : elle vous dit où trouver ce chiffre et compare seulement avec la vitesse de la liaison avec la box.",
        ],
      },
    ],
  },

  "scam-message": {
    title: "Comment savoir si un message est une arnaque (WhatsApp, SMS, e-mail)",
    metaTitle: "Comment savoir si un message est une arnaque",
    description: "Les signes d'arnaque dans un message WhatsApp, un SMS ou un e-mail, comment vérifier sans cliquer sur le lien et que faire si vous vous êtes fait avoir.",
    answer:
      "Méfiez-vous de tout message qui vous presse, qui demande un virement ou un code, ou de quelqu'un qui dit avoir changé de numéro. Ne cliquez pas sur le lien et ne répondez pas : vérifiez en appelant la personne ou l'entreprise à un numéro que vous aviez déjà. Une arnaque bien faite a l'air vraie, alors la règle est de vérifier par un autre moyen.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Vérifier si un message est une arnaque et collez le message en entier.",
      "L'IA cherche les signes d'arnaque dans le texte : urgence, demande de virement instantané ou de code, expéditeur vague, fautes d'écriture.",
      "Elle analyse chaque lien sans contacter le site : le vrai nom du site, les lettres échangées qui imitent une banque ou une boutique, les raccourcisseurs de liens et l'âge du domaine.",
      "Si le message cite une entreprise, elle cherche si cette arnaque a déjà été signalée. À la fin, vous obtenez le niveau de risque et quoi faire.",
    ],
    sections: [
      {
        heading: "Les signes les plus courants",
        list: [
          "L'urgence : votre compte sera bloqué aujourd'hui, dernière chance, payez maintenant.",
          "Une demande de virement instantané, d'un code reçu par SMS ou d'une photo de pièce d'identité.",
          "J'ai changé de numéro, enregistre celui-ci : l'arnaque du faux proche.",
          "Un lien avec des lettres échangées ou des mots en trop, comme banque-securite-app.",
          "Une offre trop belle : emploi facile, gain à un concours, produit très bon marché.",
        ],
        body: [],
      },
      {
        heading: "Comment vérifier sans OpenDoo",
        body: [
          "Appelez la personne à son ancien numéro, ou contactez l'entreprise par l'application ou le site officiel que vous ouvrez vous-même. Ne donnez jamais le code à six chiffres de WhatsApp : avec lui, l'escroc prend le contrôle de votre compte. Dans WhatsApp, activez la validation en deux étapes dans Paramètres > Compte.",
        ],
      },
      {
        heading: "Si vous vous êtes fait avoir",
        body: [
          "Si vous avez fait un virement, appelez votre banque tout de suite et demandez si le virement peut être bloqué ou annulé : plus vous agissez vite, plus les chances sont bonnes. Signalez l'arnaque à la police. Si vous avez donné un mot de passe ou un code, changez le mot de passe et prévenez vos contacts.",
        ],
      },
      {
        heading: "Ce que l'IA peut faire et ce qu'elle ne peut pas faire",
        body: [
          "L'IA lit le texte que vous collez, analyse les liens sans toucher au site et cherche si l'arnaque a déjà été signalée. Elle ne visite pas les liens sans votre accord : une visite prévient le propriétaire du site, et dans une arnaque, cela peut confirmer que le message a atteint une vraie personne. Elle ne dit jamais que quelque chose est sûr à 100 %.",
          "La recherche utilise DuckDuckGo Search, un outil de la communauté qu'OpenDoo n'a pas encore examiné ; la première fois, l'application vous demande si vous voulez l'utiliser. Le texte que vous collez part vers l'IA que vous avez connectée.",
        ],
      },
    ],
  },

  "safe-link": {
    title: "Comment savoir si un lien est sûr avant de cliquer",
    metaTitle: "Comment savoir si un lien est sûr avant de cliquer",
    description: "Comment lire une adresse pour savoir si un lien est fiable : le vrai domaine, les lettres échangées, les raccourcisseurs et les sites créés récemment.",
    answer:
      "Regardez le nom du site juste avant le premier / et vérifiez que c'est exactement celui de l'entreprise, sans lettres échangées ni mots en trop. Les raccourcisseurs cachent la destination, et le cadenas dit seulement que la connexion est chiffrée, pas que le site est honnête. Dans le doute, tapez vous-même l'adresse de l'entreprise.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Vérifier un lien avant de cliquer et collez le lien.",
      "L'IA analyse l'adresse sans contacter le site.",
      "Elle explique quel est le vrai site derrière le lien, si son nom en imite un autre, s'il s'agit d'un raccourcisseur et si le domaine a été créé récemment.",
      "Vous obtenez le verdict : semble fiable, présente des signes d'alerte ou ressemble à une arnaque. Si vous voulez savoir où mène le lien, elle ne visite le site qu'après votre accord.",
    ],
    sections: [
      {
        heading: "Comment vérifier sans OpenDoo",
        list: [
          "Trouvez le domaine : dans https://www.banque.fr.paiement-securise.net/login, le vrai site est paiement-securise.net, pas la banque.",
          "Cherchez les lettres échangées : rn à la place de m, 1 à la place de l, 0 à la place de o.",
          "Méfiez-vous des mots en trop collés au nom, comme securite, app, mise-a-jour ou support.",
          "Les raccourcisseurs (bit.ly et autres) cachent la destination : n'ouvrez pas le lien si vous ne savez pas qui l'a envoyé.",
          "Pour un domaine national, comme .fr, .be ou .ch, l'outil de recherche du registre du pays montre en général la date de création ; sinon, un service WHOIS en ligne l'indique. Un site de banque ou de boutique créé il y a quelques jours est un signe d'arnaque.",
        ],
        body: [],
      },
      {
        heading: "Pourquoi il ne suffit pas d'ouvrir pour voir",
        body: [
          "Ouvrir le lien prévient déjà le propriétaire du site que quelqu'un a cliqué. Dans une arnaque, cela confirme que le numéro ou l'e-mail appartient à une vraie personne. C'est pourquoi l'action analyse l'adresse sans visiter le site et explique le risque avant toute visite.",
          "Aucune analyse ne garantit qu'un site est sûr. Un site honnête peut aussi être piraté. Pour la banque et les achats, préférez l'application officielle.",
        ],
      },
      {
        heading: "Ce que l'IA peut faire et ce qu'elle ne peut pas faire",
        body: [
          "L'IA analyse l'adresse sans toucher au site et ne visite le site que si vous l'acceptez. Elle ne remplit et n'envoie jamais rien sur le site. L'outil est celui d'OpenDoo.",
        ],
      },
    ],
  },

  "password-leaked": {
    title: "Comment savoir si mon mot de passe a fuité",
    metaTitle: "Mon mot de passe a-t-il fuité ? (sans l'exposer)",
    description: "Vérifiez si un mot de passe apparaît dans des fuites connues sans l'envoyer à personne, et ce qu'il faut changer en premier s'il apparaît.",
    answer:
      "Vous pouvez vérifier si un mot de passe apparaît dans des fuites connues, dans la base de Have I Been Pwned, sans l'envoyer : seuls les 5 premiers caractères d'un code calculé à partir de lui quittent l'ordinateur. Si le mot de passe apparaît, changez-le partout où vous l'utilisez.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Vérifier si mes mots de passe ont fuité.",
      "Tapez le mot de passe dans la case protégée d'OpenDoo. Ne tapez jamais le mot de passe dans la conversation.",
      "OpenDoo calcule un code à partir du mot de passe et ne cherche que les 5 premiers caractères de ce code. Le mot de passe ne va ni à l'IA ni sur Internet.",
      "Vous voyez combien de fois il est apparu dans des fuites, et l'IA explique ce qu'il faut changer en premier.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        body: [
          "Sur le site haveibeenpwned.com, la page Passwords fait la même recherche depuis le navigateur, elle aussi avec seulement le début du code. Sur la page d'accueil, vous pouvez voir si votre adresse e-mail est apparue dans une fuite.",
          "Le gestionnaire de mots de passe de Google Chrome, celui de Microsoft Edge et des applications comme Bitwarden préviennent aussi quand un mot de passe enregistré apparaît dans des fuites.",
        ],
      },
      {
        heading: "Comment vérifier sans envoyer le mot de passe",
        body: [
          "L'ordinateur transforme le mot de passe en un code de 40 caractères, et ce code ne permet pas de retrouver le mot de passe. Seuls les 5 premiers caractères partent vers la base, qui renvoie tous les codes ayant fuité qui commencent de la même façon, des centaines. La comparaison finale se fait sur votre PC, donc la base ne sait jamais quel mot de passe vous avez vérifié.",
        ],
      },
      {
        heading: "Si le mot de passe est apparu",
        list: [
          "Changez d'abord celui de votre e-mail principal : qui y entre peut changer tous les autres.",
          "Ensuite, ceux de la banque et des boutiques, et de tous les comptes où vous avez réutilisé ce mot de passe.",
          "Utilisez un mot de passe différent pour chaque compte, gardé dans un gestionnaire de mots de passe.",
          "Activez la validation en deux étapes partout où c'est possible.",
        ],
        body: [],
      },
      {
        heading: "Les limites",
        body: [
          "Ne pas apparaître ne veut pas dire que le mot de passe est solide ni qu'il n'a jamais fuité : cela veut dire qu'il n'est pas dans les fuites que la base connaît. L'action vérifie un mot de passe, pas votre adresse e-mail. Et si quelqu'un est déjà entré dans l'un de vos comptes, changez le mot de passe et fermez les autres sessions dans les réglages de ce compte.",
        ],
      },
      {
        heading: "Ce que l'IA peut faire et ce qu'elle ne peut pas faire",
        body: [
          "L'IA ne voit pas votre mot de passe : elle reçoit seulement le nombre de fois où il est apparu. La recherche utilise les 5 premiers caractères d'un code calculé à partir du mot de passe, et le mot de passe ne quitte pas l'ordinateur.",
        ],
      },
    ],
  },

  "summarize-youtube-video": {
    title: "Comment résumer une vidéo YouTube avec une IA, gratuitement",
    metaTitle: "Résumer une vidéo YouTube avec une IA gratuitement",
    description: "Résumez une vidéo YouTube à partir de ses sous-titres, avec les points principaux dans l'ordre, grâce à l'IA que vous avez déjà ou à une IA gratuite.",
    answer:
      "Une IA résume une vidéo YouTube en lisant ses sous-titres, même automatiques. Vous pouvez ouvrir la transcription sur YouTube et la coller dans une IA, ou utiliser l'action Résumer une vidéo YouTube d'OpenDoo, qui récupère les sous-titres et donne les points principaux dans l'ordre. C'est gratuit si vous utilisez une IA gratuite.",
    steps: [
      "Dans OpenDoo, ouvrez l'action Résumer une vidéo YouTube et collez le lien de la vidéo.",
      "OpenDoo montre l'adresse et vous demande l'autorisation avant de récupérer les sous-titres.",
      "L'IA résume en 6 points principaux au maximum, dans l'ordre où ils apparaissent, et dit à qui la vidéo peut être utile.",
      "Pour les longues vidéos, elle indique jusqu'où va le résumé.",
    ],
    sections: [
      {
        heading: "Comment faire sans OpenDoo",
        body: [
          "Sur YouTube, depuis un ordinateur, ouvrez la description de la vidéo, cliquez sur plus puis sur Afficher la transcription. Copiez le texte, collez-le dans une IA et demandez un résumé en points. Pour les longues vidéos, collez-le en plusieurs fois.",
        ],
      },
      {
        heading: "Quand ça vaut le coup",
        body: [
          "Le résumé marche mieux sur les vidéos où c'est la parole qui porte le contenu : cours, conférences, tutoriels, actualités et tests de produits. Sur une vidéo de musique, de jeu ou un vlog où l'on parle peu, le résumé dit peu de choses, parce que les sous-titres ont peu à résumer.",
        ],
      },
      {
        heading: "Combien ça coûte",
        body: [
          "OpenDoo est gratuit. Le résumé est fait par l'IA que vous connectez : avec une IA locale, comme LM Studio ou Ollama, ou avec l'offre gratuite de Gemini, il n'y a rien à payer. Avec un abonnement, OpenDoo utilise votre compte.",
        ],
      },
      {
        heading: "Les limites",
        list: [
          "Cela ne marche qu'avec les vidéos qui ont des sous-titres, même automatiques. Sans sous-titres, l'IA vous prévient et n'invente pas le contenu.",
          "Le résumé vient de ce qui est dit. Ce qui apparaît seulement à l'image, comme un graphique, n'y figure pas.",
          "Pour les très longues vidéos, elle lit une partie et dit jusqu'où va le résumé.",
          "Les sous-titres viennent d'un accès interne de YouTube, qui peut changer. S'il change, l'action peut cesser de fonctionner jusqu'à une mise à jour d'OpenDoo.",
        ],
        body: [],
      },
      {
        heading: "Ce que l'IA peut faire et ce qu'elle ne peut pas faire",
        body: [
          "L'IA récupère les sous-titres de la vidéo sur Internet et n'envoie rien d'autre que l'adresse de la vidéo. L'outil qui récupère les sous-titres est celui d'OpenDoo.",
        ],
      },
    ],
  },
};
