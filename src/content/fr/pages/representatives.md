---
title: Écrivez à vos élus
lead: Les responsables politiques belges, à tous les niveaux, du parlement régional au Parlement européen, reçoivent rarement des messages de la part des électeurs au sujet de l'IA. Un bref e-mail personnel suffit pour commencer.
description: Comment écrire aux députés belges du Parlement européen, du Parlement fédéral et des parlements régionaux au sujet des risques liés à l'IA avancée, avec un exemple d'e-mail.
email:
  heading: Un exemple d'e-mail pour commencer
  body: "Choisissez le destinataire de votre message, puis ouvrez l'e-mail dans votre application de messagerie et personnalisez-le. Chaque version est composée de formulations différentes, et un e-mail personnel envoyé par un électeur a bien plus de poids qu'un message copié-collé ; veillez donc à réécrire au moins la partie entre parenthèses."
  slots:
    - key: greeting
      variants:
        - body: 'Cher [nom du représentant],'
        - body: 'Bonjour [nom du représentant],'
        - body: 'Cher Monsieur ou Madame [nom du représentant],'
    - key: intro
      variants:
        - body: "Je m'appelle [votre nom] et j'habite à [votre ville]. Je vous écris en tant qu'électeur, car je m'inquiète de la direction que prend l'intelligence artificielle."
        - body: 'Je m’appelle [votre nom] et je suis un électeur de [votre ville]. Je vous écris car l’évolution de l’intelligence artificielle m’inquiète.'
        - body: 'Je m’appelle [votre nom]. J’habite à [votre ville] et je vous écris en tant que l’une des personnes que vous représentez, au sujet d’un risque lié à l’intelligence artificielle qui m’inquiète.'
        - body: "J'habite à [votre ville] et je m'appelle [votre nom]. En tant qu'électeur, je souhaiterais porter à votre attention une préoccupation concernant l'intelligence artificielle."
    - key: concern
      variants:
        - body: 'Des lauréats du prix Nobel, des scientifiques de premier plan spécialisés dans l’IA et les dirigeants des principales entreprises du secteur ont déclaré que la réduction du risque d’extinction lié à l’IA devait constituer une priorité mondiale, au même titre que les pandémies et la guerre nucléaire. Ces entreprises se livrent à une course effrénée pour mettre au point une IA plus intelligente que nous, et personne ne sait encore comment garder un tel système sous contrôle.'
        - body: 'Des lauréats du prix Nobel, des scientifiques de premier plan spécialisés dans l’IA et les dirigeants des principales entreprises du secteur de l’IA eux-mêmes avertissent que l’IA pourrait entraîner l’extinction de l’humanité, et affirment que la prévention de ce risque devrait constituer une priorité mondiale, au même titre que les pandémies et la guerre nucléaire. Pourtant, ces entreprises continuent de se livrer à une course effrénée pour développer une IA plus intelligente que nous, et personne ne sait comment la maîtriser.'
        - body: 'Les meilleurs spécialistes de l’IA sont alarmés. Des lauréats du prix Nobel, des scientifiques de premier plan dans le domaine de l’IA et les dirigeants des principales entreprises du secteur ont déclaré que le risque d’extinction lié à l’IA devrait constituer une priorité mondiale, au même titre que les pandémies et la guerre nucléaire. La course à la création d’une IA plus intelligente que nous se poursuit, bien que personne ne sache encore comment contrôler un tel système.'
        - body: 'Des scientifiques de premier plan spécialisés dans l’IA, des lauréats du prix Nobel et les dirigeants des principales entreprises du secteur ont averti que l’IA pourrait entraîner l’extinction de l’humanité, et que ce risque mérite la même priorité que les pandémies et la guerre nucléaire. Les entreprises se livrent néanmoins à une course effrénée pour développer une IA plus intelligente que nous, sans qu’il n’existe de moyen connu de la maîtriser.'
    - key: benefit
      variants:
        - body: "Une IA spécialisée, dans les domaines de la santé, des sciences ou de l'énergie, peut nous être utile. En revanche, une IA superintelligente qui échapperait au contrôle humain nous mettrait tous en danger. Sept Belges sur dix souhaitent que des règles strictes soient mises en place concernant l'IA."
        - body: 'Je ne suis pas contre l’IA. Une IA spécialisée, dans les domaines de la santé, des sciences ou de l’énergie, peut nous être d’une grande aide. C’est l’IA superintelligente, qui échappe au contrôle humain, qui nous mettrait tous en danger, et sept Belges sur dix souhaitent des règles strictes en matière d’IA.'
        - body: 'Il existe une différence entre l’IA spécialisée, qui peut nous aider dans les domaines de la santé, des sciences ou de l’énergie, et l’IA superintelligente, qui nous mettrait tous en danger si elle échappait au contrôle humain. Sept Belges sur dix souhaitent des règles strictes en matière d’IA.'
        - body: 'Une IA spécialisée peut nous aider dans les domaines de la santé, des sciences et de l’énergie, et nous pouvons conserver ces avantages. Une IA superintelligente qui échapperait au contrôle humain est une tout autre affaire : elle constituerait une menace pour tout le monde. Sept Belges sur dix souhaitent des règles strictes en matière d’IA.'
    - key: role
    - key: personal
      variants:
        - body: '[Une ou deux phrases dans vos propres mots : pourquoi cette question vous tient à cœur.]'
        - body: '[Une ou deux phrases dans vos propres mots : ce qui vous inquiète, ou à qui vous pensez.]'
        - body: '[Une ou deux phrases dans vos propres mots : ce que cela signifie pour vous, votre famille ou votre travail.]'
    - key: ask
    - key: reply
      variants:
        - body: 'Je serais ravi de connaître votre avis.'
        - body: "Je vous serais reconnaissant de me faire part de votre avis et de m'indiquer si vous pourriez soutenir cette initiative."
        - body: 'Je serais ravi de connaître votre avis et je vous remercie de votre attention.'
    - key: signoff
      variants:
        - body: "Cordialement,\n[votre nom]"
        - body: "Cordialement,\n[votre nom]"
        - body: "Cordialement,\n[votre nom]"
  audiences:
    - id: mep
      label: Parlement européen
      subjects:
        - body: "Serez-vous favorable à une pause concernant l'IA superintelligente ?"
        - body: "L'UE prendra-t-elle l'initiative d'interdire la superintelligence ?"
        - body: 'Une demande concernant la loi sur l’IA et la superintelligence'
        - body: 'IA superintelligente : une question posée par un électeur belge'
      slots:
        - key: role
          variants:
            - body: 'Le Parlement européen vote sur la législation européenne relative à l’IA et interroge la Commission européenne ; c’est donc au sein de l’UE que la plupart de ces décisions seront prises.'
            - body: "En tant que député européen, vous votez sur les règles de l'UE en matière d'IA et pouvez inciter l'Union à jouer un rôle de premier plan sur cette question."
            - body: "L'Union européenne définit les règles relatives à l'IA en Europe, et vous faites partie des personnes appelées à se prononcer sur ces règles. C'est la raison pour laquelle je vous écris."
        - key: ask
          variants:
            - body: 'Je vous invite à signer la Déclaration sur la superintelligence (superintelligence-statement.org). Je vous invite également à faire pression pour que la loi sur l’IA soit pleinement appliquée aux systèmes d’IA les plus puissants, pour que l’Office de l’IA dispose de pouvoirs réels lui permettant de contrôler les activités des entreprises, et pour que l’Union européenne prenne la tête d’une initiative internationale visant à interdire le développement de la superintelligence jusqu’à ce qu’un consensus scientifique s’établisse quant à la possibilité de le faire de manière sûre et contrôlée.'
            - body: 'Tout d’abord, je vous invite à signer la Déclaration sur la superintelligence (superintelligence-statement.org). Par ailleurs, je vous invite à militer pour que la loi sur l’IA soit pleinement appliquée aux systèmes les plus puissants, pour que l’Office de l’IA dispose de véritables pouvoirs de contrôle, et pour que l’UE prenne la tête d’une initiative internationale visant à interdire le développement de la superintelligence jusqu’à ce que les scientifiques s’accordent sur le fait qu’il est possible de le faire de manière sûre et contrôlée.'
            - body: 'Je vous demande trois choses : que vous signiez la Déclaration sur la superintelligence (superintelligence-statement.org) ; que la loi sur l’IA soit pleinement appliquée aux systèmes d’IA les plus puissants, avec un Bureau de l’IA capable de vérifier réellement les activités des entreprises ; et que l’Union européenne prenne la tête d’une initiative internationale visant à interdire le développement de la superintelligence jusqu’à ce qu’un consensus scientifique s’établisse quant à la possibilité de le faire de manière sûre et contrôlable.'
    - id: federal
      label: Chambre fédérale
      subjects:
        - body: "Serez-vous favorable à une pause concernant l'IA superintelligente ?"
        - body: 'La Belgique soutiendra-t-elle une interdiction internationale de la superintelligence ?'
        - body: "Position de la Belgique sur l'IA superintelligente"
        - body: 'Une question d’un électeur concernant la superintelligence'
      slots:
        - key: role
          variants:
            - body: "La Chambre des représentants élabore la législation fédérale et interroge le gouvernement fédéral, qui représente la Belgique au Conseil de l'UE et aux Nations unies."
            - body: 'En tant que membre de la Chambre, vous interrogez le gouvernement fédéral, et c’est ce dernier qui représente la Belgique au Conseil de l’UE et aux Nations unies.'
            - body: "La position de la Belgique au sein du Conseil de l'UE et aux Nations unies est définie par le gouvernement fédéral, qui rend compte à la Chambre. C'est la raison pour laquelle je m'adresse à vous."
        - key: ask
          variants:
            - body: 'Je vous invite à signer la Déclaration sur la superintelligence (superintelligence-statement.org) et à demander au gouvernement de soutenir, au sein du Conseil de l’UE et aux Nations unies, une initiative internationale visant à interdire le développement de la superintelligence jusqu’à ce qu’un consensus scientifique s’établisse quant à la possibilité de la mettre en œuvre de manière sûre et contrôlable.'
            - body: 'Tout d’abord, veuillez signer la Déclaration sur la superintelligence (superintelligence-statement.org). Ensuite, je vous invite à demander au gouvernement de soutenir, au sein du Conseil de l’UE et aux Nations unies, un accord international interdisant le développement de la superintelligence jusqu’à ce qu’un consensus scientifique s’établisse quant à la possibilité de la mettre en œuvre de manière sûre et contrôlable.'
            - body: 'Je vous invite à signer la Déclaration sur la superintelligence (superintelligence-statement.org) et à exhorter le gouvernement fédéral à soutenir, au sein du Conseil de l’UE et aux Nations unies, une initiative internationale visant à interdire le développement de la superintelligence jusqu’à ce qu’il soit scientifiquement établi qu’elle peut être mise au point de manière sûre et contrôlable.'
    - id: regional
      label: Parlement régional
      subjects:
        - body: "Allez-vous demander au gouvernement fédéral de prendre des mesures concernant l'IA superintelligente ?"
        - body: "Une résolution sur l'IA superintelligente"
        - body: "Serez-vous favorable à une pause concernant l'IA superintelligente ?"
        - body: 'Une question d’un électeur concernant la superintelligence'
      slots:
        - key: role
          variants:
            - body: "Nos régions et nos collectivités locales sont compétentes en matière d'économie, d'innovation, d'éducation et de politique des médias, et votre parlement peut adopter des résolutions demandant au gouvernement fédéral d'agir."
            - body: "Votre parlement est compétent en matière d'économie, d'innovation et d'éducation, et il peut adopter une résolution demandant au gouvernement fédéral d'agir. C'est la raison pour laquelle je vous écris."
            - body: "En tant que membre d'un parlement régional, vous travaillez sur les questions d'économie, d'innovation et d'éducation, et vous pouvez demander au gouvernement fédéral d'agir par le biais d'une résolution."
        - key: ask
          variants:
            - body: 'Je vous invite à signer la Déclaration sur la superintelligence (superintelligence-statement.org) et à proposer une résolution demandant au gouvernement fédéral de soutenir un accord international interdisant le développement de la superintelligence jusqu’à ce qu’un consensus scientifique s’établisse quant à la possibilité de la mettre en œuvre de manière sûre et contrôlée.'
            - body: 'Tout d’abord, veuillez signer la Déclaration sur la superintelligence (superintelligence-statement.org). Ensuite, je vous invite à présenter une résolution demandant au gouvernement fédéral de soutenir une initiative internationale visant à interdire le développement de la superintelligence jusqu’à ce qu’il soit scientifiquement établi qu’elle peut être mise en œuvre de manière sûre et contrôlable.'
            - body: 'Je vous invite à signer la Déclaration sur la superintelligence (superintelligence-statement.org) et à soutenir une résolution appelant le gouvernement fédéral à appuyer un accord international interdisant le développement de la superintelligence jusqu’à ce qu’un consensus scientifique s’établisse quant à la possibilité de la mettre en œuvre de manière sûre et contrôlée.'
machine_translated: true
translated_from: f21f43227a6c
---

## À qui écrire

Écrivez à une ou deux personnes, et non à tout le monde : une personne siégeant au sein d’une commission chargée des affaires numériques, de l’économie, de la sécurité ou des affaires étrangères, ou qui s’est déjà exprimée sur l’IA, sera plus encline à vous écouter.

- **Le Parlement européen.** La Belgique élit 22 de ses 720 députés. Ceux-ci votent sur la législation européenne relative à l’IA, interrogent la Commission européenne et peuvent inciter l’UE à prendre l’initiative d’un accord international. [Les députés européens belges](https://www.europarl.europa.eu/meps/en/search/advanced?countryCode=BE).
- **La Chambre des représentants.** Ses 150 membres votent les lois fédérales et interrogent le gouvernement fédéral, qui représente la Belgique au Conseil de l'UE et aux Nations unies. [Les membres de la Chambre](https://www.dekamer.be/kvvcr/showpage.cfm?section=/depute&language=en&cfm=/site/wwwcfm/depute/cvlist54.cfm).
- **Votre parlement régional.** Les régions et les communautés gèrent l'économie, l'innovation, l'éducation et la politique des médias, et peuvent adopter des résolutions demandant au gouvernement fédéral d'agir. Le [Parlement flamand](https://www.vlaamsparlement.be/nl/vlaamse-volksvertegenwoordigers), le [Parlement wallon](https://www.parlement-wallonie.be/pwpages?p=composition_dep), le [Parlement bruxellois](https://www.parlement.brussels/deputes/), le [Parlement de la Fédération Wallonie-Bruxelles](https://www.pfwb.be/le-parlement/composition) et le [Parlement de la Communauté germanophone](https://pdg.be).

## Ce que nous demandons

Notre message reste le même d'un e-mail à l'autre et tient en quatre phrases :

1. Des lauréats du prix Nobel, des scientifiques de premier plan spécialisés dans l’IA et les dirigeants des principales entreprises du secteur ont déclaré que la réduction du risque d’extinction lié à l’IA devait constituer une priorité mondiale.
2. Une IA spécialisée, dans les domaines de la science, de l'énergie et de la santé, peut renforcer l'Europe. Une IA superintelligente échappant au contrôle humain menacerait la sécurité de l'Union.
3. L’UE peut préserver les avantages tout en réduisant les risques en appliquant pleinement la loi sur l’IA aux systèmes les plus puissants et en dotant l’Office de l’IA de pouvoirs réels pour contrôler les activités des entreprises.
4. L'Union européenne devrait prendre l'initiative d'une action internationale visant à interdire le développement de l'intelligence superhumaine jusqu'à ce qu'un consensus scientifique s'établisse quant à la possibilité de la mettre en œuvre de manière sûre et contrôlée.

Au sein des parlements belges, cette demande se formule ainsi : la Belgique devrait soutenir cette initiative internationale au sein du Conseil de l'UE et aux Nations unies.

La mesure concrète la plus simple que nous demandons à tout responsable politique est de signer la [Déclaration sur la superintelligence](https://superintelligence-statement.org/), que quelques députés européens en exercice ont déjà signée.

![Un bénévole tient une pancarte violette sur laquelle on peut lire : « 60 000 Européens affirment que l’IA doit être au service de la population, et non des milliardaires du secteur technologique ».](/images/demo-2026-09-21-wemove-sign.jpg)
_Avec WeMove Europe, 60 000 Européens affirment que l'IA doit être au service de la population, et non des milliardaires du secteur technologique._

## Comment rédiger

1. **Écrivez avec vos propres mots et dans votre propre langue** : néerlandais, français, allemand ou anglais. Inspirez-vous de l'exemple ci-dessus, mais adaptez-le : un e-mail personnel envoyé par un électeur a bien plus de poids qu'un modèle copié-collé.
2. **Soyez concis.** Précisez qui vous êtes et où vous habitez, expliquez pourquoi cette question vous tient à cœur et formulez une demande claire. Insérez un lien vers une source plutôt que de copier-coller de longs arguments.
3. **Parlez leur langage.** Un responsable politique chargé des questions de sécurité, d’économie ou des droits des travailleurs sera plus réceptif s’il aborde le sujet sous cet angle : la sécurité, l’indépendance de l’Europe vis-à-vis d’une poignée d’entreprises étrangères, ou l’emploi.
4. **Faites le suivi.** Les réponses arrivent souvent après le deuxième ou le troisième message. Restez poli et patient.
5. **Faites-le-nous savoir.** Transférez la réponse à [belgium@pauseai.info](mailto:belgium@pauseai.info). Savoir qui a répondu et comment nous permet d'assurer ensemble le suivi, plutôt que d'envoyer au même élu cinq e-mails sans rapport les uns avec les autres.

## Rejoignez le groupe de travail

Nous sommes quelques-uns à coordonner ce travail : nous recensons les responsables politiques qui ont été contactés, préparons de brèves notes d’information, suivons l’évolution de la loi sur l’IA et des activités du Bureau de l’IA, et organisons des réunions. Nous nous inspirons des campagnes menées précédemment auprès des parlements britannique et canadien.

Aucune expérience en politique n'est requise. Si vous êtes capable de rédiger un e-mail clair, de lire un document politique ou si vous connaissez quelqu'un qui travaille au sein d'un parlement, vous pouvez apporter votre aide.

Écrivez à [belgium@pauseai.info](mailto:belgium@pauseai.info) et [inscrivez-vous en tant que membre de PauseAI](https://pauseai.info/join), en sélectionnant la Belgique. Participez ensuite à l'une de nos [réunions hebdomadaires en ligne](https://luma.com/PauseAI.be) pour faire connaissance avec le groupe.
