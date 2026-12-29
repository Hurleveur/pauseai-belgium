---
title: "Schrijf naar uw volks\u00ADvertegen\u00ADwoordigers"
lead: Belgische politici op elk niveau, van uw regionaal parlement tot het Europees Parlement, krijgen zelden reacties van kiezers over AI. Een kort persoonlijk e-mailtje is al voldoende om een begin te maken.
description: Hoe u Belgische leden van het Europees Parlement, het federaal parlement en de gewestparlementen kunt aanschrijven over de risico’s van geavanceerde AI, met een voorbeeld van een e-mail.
email:
  heading: Een voorbeeld van een e-mail om mee te beginnen
  body: 'Kies aan wie u schrijft, open vervolgens de e-mail in uw e-mailprogramma en pas deze aan uw eigen situatie aan. Elke versie is samengesteld uit verschillende formuleringen, en een persoonlijke e-mail van een kiezer heeft veel meer gewicht dan een gekopieerde e-mail; herschrijf daarom ten minste het gedeelte tussen haakjes.'
  slots:
    - key: greeting
      variants:
        - body: 'Geachte [naam van de vertegenwoordiger],'
        - body: 'Geachte [naam van de vertegenwoordiger],'
        - body: 'Geachte heer of mevrouw [naam van de vertegenwoordiger],'
    - key: intro
      variants:
        - body: 'Mijn naam is [uw naam] en ik woon in [uw woonplaats]. Ik schrijf u als kiezer, omdat ik mij zorgen maak over de richting waarin kunstmatige intelligentie zich ontwikkelt.'
        - body: 'Ik ben [uw naam], een kiezer uit [uw woonplaats]. Ik schrijf u omdat de ontwikkeling van kunstmatige intelligentie mij zorgen baart.'
        - body: 'Mijn naam is [uw naam]. Ik woon in [uw woonplaats] en ik schrijf u als een van de mensen die u vertegenwoordigt, over een risico van kunstmatige intelligentie dat mij zorgen baart.'
        - body: 'Ik woon in [uw woonplaats] en mijn naam is [uw naam]. Als kiezer wil ik een punt van zorg met betrekking tot kunstmatige intelligentie onder uw aandacht brengen.'
    - key: concern
      variants:
        - body: 'Nobelprijswinnaars, vooraanstaande AI-wetenschappers en de leidinggevenden van de belangrijkste AI-bedrijven hebben verklaard dat het verminderen van het risico op uitsterven als gevolg van AI een wereldwijde prioriteit moet zijn, net als pandemieën en een nucleaire oorlog. Deze bedrijven zijn in een race verwikkeld om AI te ontwikkelen die slimmer is dan wij, en niemand weet tot nu toe hoe een dergelijk systeem onder controle kan worden gehouden.'
        - body: 'Nobelprijswinnaars, vooraanstaande AI-wetenschappers en de leiders van de belangrijkste AI-bedrijven waarschuwen zelf dat AI tot de uitsterving van de mensheid zou kunnen leiden, en stellen dat het voorkomen hiervan een wereldwijde prioriteit moet zijn, net als bij pandemieën en een nucleaire oorlog. Toch blijven deze bedrijven in een race verwikkeld om AI te ontwikkelen die slimmer is dan wij, en niemand weet hoe men dit onder controle kan houden.'
        - body: 'De mensen die het meest verstand hebben van AI zijn gealarmeerd. Nobelprijswinnaars, vooraanstaande AI-wetenschappers en de leiders van de belangrijkste AI-bedrijven hebben verklaard dat het risico op uitsterven als gevolg van AI een wereldwijde prioriteit moet zijn, net als pandemieën en een nucleaire oorlog. De wedloop om AI te ontwikkelen die slimmer is dan wij gaat door, hoewel nog niemand weet hoe een dergelijk systeem onder controle kan worden gehouden.'
        - body: 'Vooraanstaande AI-wetenschappers, Nobelprijswinnaars en de leidinggevenden van de belangrijkste AI-bedrijven hebben gewaarschuwd dat AI zou kunnen leiden tot het uitsterven van de mensheid, en dat dit risico dezelfde prioriteit verdient als pandemieën en een nucleaire oorlog. Desondanks haasten de bedrijven zich om AI te ontwikkelen die slimmer is dan wij, zonder dat er een bekende manier is om deze onder controle te houden.'
    - key: benefit
      variants:
        - body: 'Gespecialiseerde AI, bijvoorbeeld op het gebied van gezondheidszorg, wetenschap of energie, kan ons helpen. Superintelligente AI die aan menselijke controle ontsnapt, zou ons allemaal in gevaar brengen. Zeven op de tien Belgen willen strenge regels voor AI.'
        - body: 'Ik ben niet tegen AI. Gespecialiseerde AI, op het gebied van gezondheidszorg, wetenschap of energie, kan ons enorm helpen. Het is superintelligente AI die aan menselijke controle ontsnapt die ons allemaal in gevaar zou brengen, en zeven op de tien Belgen willen strenge regels voor AI.'
        - body: 'Er is een verschil tussen gespecialiseerde AI, die ons kan helpen op het gebied van gezondheidszorg, wetenschap of energie, en superintelligente AI, die ons allemaal in gevaar zou brengen als deze aan menselijke controle zou ontsnappen. Zeven op de tien Belgen willen strenge regels voor AI.'
        - body: 'Gespecialiseerde AI kan ons helpen op het gebied van gezondheidszorg, wetenschap en energie, en die voordelen kunnen we behouden. Superintelligente AI die aan menselijke controle ontsnapt, is een heel ander verhaal: die zou een bedreiging vormen voor iedereen. Zeven op de tien Belgen willen strenge regels voor AI.'
    - key: role
    - key: personal
      variants:
        - body: '[Eén of twee zinnen in uw eigen woorden: waarom dit voor u belangrijk is.]'
        - body: '[Een of twee zinnen in uw eigen woorden: wat baart u zorgen, of aan wie denkt u?]'
        - body: '[Eén of twee zinnen in uw eigen woorden: wat dit voor u, uw gezin of uw werk betekent.]'
    - key: ask
    - key: reply
      variants:
        - body: 'Ik zou graag uw mening hierover vernemen.'
        - body: 'Ik zou het op prijs stellen als u mij uw mening zou laten weten en of u dit zou kunnen steunen.'
        - body: 'Ik hoor graag wat u hiervan vindt en dank u voor uw tijd.'
    - key: signoff
      variants:
        - body: "Met vriendelijke groeten,\n[uw naam]"
        - body: "Met vriendelijke groet,\n[uw naam]"
        - body: "Met dank,\n[uw naam]"
  audiences:
    - id: mep
      label: Europees Parlement
      subjects:
        - body: 'Wilt u een pauze voor superintelligente AI steunen?'
        - body: 'Zal de EU het voortouw nemen bij het verbieden van superintelligentie?'
        - body: 'Een verzoek met betrekking tot de AI-wet en superintelligentie'
        - body: 'Superintelligente AI: een vraag van een Belgische kiezer'
      slots:
        - key: role
          variants:
            - body: 'Het Europees Parlement stemt over EU-wetgeving inzake AI en stelt vragen aan de Europese Commissie; veel van deze zaken zullen dus op EU-niveau worden beslist.'
            - body: 'Als lid van het Europees Parlement stemt u over de EU-regels voor AI en kunt u erop aandringen dat de Unie op dit gebied het voortouw neemt.'
            - body: 'De EU stelt de regels voor AI in Europa vast, en u bent een van de mensen die hierover stemmen. Daarom schrijf ik u deze brief.'
        - key: ask
          variants:
            - body: 'Ik verzoek u de Verklaring over superintelligentie (superintelligence-statement.org) te ondertekenen. Ik verzoek u tevens aan te dringen op de volledige handhaving van de AI-wet ten aanzien van de krachtigste AI-systemen, erop toe te werken dat het AI-bureau daadwerkelijke bevoegdheden krijgt om te controleren wat de bedrijven doen, en ervoor te zorgen dat de EU het voortouw neemt in een internationaal initiatief om de ontwikkeling van superintelligentie te verbieden totdat er wetenschappelijke consensus bestaat dat dit op een veilige en beheersbare manier kan worden gerealiseerd.'
            - body: 'Allereerst verzoek ik u de Verklaring over superintelligentie (superintelligence-statement.org) te ondertekenen. Daarnaast verzoek ik u aan te dringen op volledige handhaving van de AI-wet met betrekking tot de krachtigste systemen, op daadwerkelijke controlebevoegdheden voor het AI-bureau, en erop dat de EU het voortouw neemt in een internationaal initiatief dat de ontwikkeling van superintelligentie verbiedt totdat wetenschappers het erover eens zijn dat dit op een veilige en beheersbare manier kan worden gerealiseerd.'
            - body: 'Ik vraag u drie dingen: dat u de Verklaring inzake superintelligentie (superintelligence-statement.org) ondertekent; dat de AI-wet volledig wordt gehandhaafd ten aanzien van de krachtigste AI-systemen, met een AI-bureau dat daadwerkelijk kan controleren wat de bedrijven doen; en dat de EU het voortouw neemt in een internationaal initiatief om de ontwikkeling van superintelligentie te verbieden totdat er wetenschappelijke consensus bestaat dat dit op een veilige en beheersbare manier kan worden gerealiseerd.'
    - id: federal
      label: Federale Kamer
      subjects:
        - body: 'Wilt u een pauze voor superintelligente AI steunen?'
        - body: 'Zal België een internationaal verbod op superintelligentie steunen?'
        - body: 'Het standpunt van België inzake superintelligente AI'
        - body: 'Een verzoek van een kiezer met betrekking tot superintelligentie'
      slots:
        - key: role
          variants:
            - body: 'De Kamer van Volksvertegenwoordigers stelt federale wetten vast en stelt vragen aan de federale regering, die België vertegenwoordigt in de Raad van de EU en bij de Verenigde Naties.'
            - body: 'Als lid van de Kamer stelt u vragen aan de federale regering, en het is de federale regering die namens België het woord voert in de Raad van de EU en bij de Verenigde Naties.'
            - body: 'Het standpunt van België in de Raad van de EU en bij de Verenigde Naties wordt bepaald door de federale regering, die verantwoording aflegt aan de Kamer. Daarom schrijf ik u deze brief.'
        - key: ask
          variants:
            - body: 'Ik verzoek u de Verklaring inzake superintelligentie (superintelligence-statement.org) te ondertekenen en de regering te vragen om, in de Raad van de EU en bij de Verenigde Naties, steun te verlenen aan een internationaal initiatief om de ontwikkeling van superintelligentie te verbieden totdat er wetenschappelijke consensus bestaat dat dit op een veilige en beheersbare manier kan worden gerealiseerd.'
            - body: 'Teken alstublieft eerst de Verklaring inzake superintelligentie (superintelligence-statement.org). Vervolgens verzoek ik u de regering op te roepen om, in de Raad van de EU en bij de Verenigde Naties, steun te verlenen aan een internationale overeenkomst die de ontwikkeling van superintelligentie verbiedt totdat er wetenschappelijke consensus bestaat dat dit op een veilige en beheersbare manier kan worden gerealiseerd.'
            - body: 'Ik verzoek u de Verklaring inzake superintelligentie (superintelligence-statement.org) te ondertekenen en er bij de federale regering op aan te dringen om, in de Raad van de EU en bij de Verenigde Naties, steun te verlenen aan een internationaal initiatief dat de ontwikkeling van superintelligentie verbiedt totdat wetenschappelijk is vastgesteld dat dit op een veilige en beheersbare wijze kan gebeuren.'
    - id: regional
      label: Regionaal parlement
      subjects:
        - body: 'Zult u de federale regering vragen om maatregelen te nemen met betrekking tot superintelligente AI?'
        - body: 'Een resolutie over superintelligente AI'
        - body: 'Wilt u een pauze voor superintelligente AI steunen?'
        - body: 'Een verzoek van een kiezer met betrekking tot superintelligentie'
      slots:
        - key: role
          variants:
            - body: 'Onze regio’s en gemeenschappen zijn verantwoordelijk voor het economisch beleid, innovatiebeleid, onderwijsbeleid en mediabeleid, en uw parlement kan resoluties aannemen waarin de federale regering wordt verzocht actie te ondernemen.'
            - body: 'Uw parlement is verantwoordelijk voor zaken als economie, innovatie en onderwijs, en het kan een resolutie aannemen waarin de federale regering wordt verzocht actie te ondernemen. Daarom schrijf ik u deze brief.'
            - body: 'Als lid van een regionaal parlement houdt u zich bezig met economie, innovatie en onderwijs, en kunt u de federale regering via een resolutie verzoeken om actie te ondernemen.'
        - key: ask
          variants:
            - body: 'Ik verzoek u de Verklaring inzake superintelligentie (superintelligence-statement.org) te ondertekenen en een motie in te dienen waarin de federale regering wordt verzocht een internationale overeenkomst te steunen die de ontwikkeling van superintelligentie verbiedt totdat er wetenschappelijke consensus bestaat dat dit op een veilige en beheersbare manier kan worden gerealiseerd.'
            - body: 'Teken alstublieft eerst de Verklaring over superintelligentie (superintelligence-statement.org). Vervolgens verzoek ik u een motie in te dienen waarin de federale regering wordt verzocht een internationaal initiatief te steunen om de ontwikkeling van superintelligentie te verbieden totdat er wetenschappelijke overeenstemming bestaat dat dit op een veilige en beheersbare manier kan worden gerealiseerd.'
            - body: 'Ik verzoek u de Verklaring inzake superintelligentie (superintelligence-statement.org) te ondertekenen en uw steun te betuigen aan een resolutie waarin de federale regering wordt opgeroepen een internationale overeenkomst te ondersteunen die de ontwikkeling van superintelligentie verbiedt totdat er wetenschappelijke consensus bestaat dat dit op een veilige en beheersbare manier kan worden gerealiseerd.'
machine_translated: true
translated_from: f21f43227a6c
---

## Aan wie kunt u schrijven?

Schrijf aan één of twee personen, niet aan iedereen: iemand die zitting heeft in een commissie voor digitale zaken, economie, veiligheid of buitenlandse zaken, of die zich eerder over AI heeft uitgelaten, zal eerder geneigd zijn om te luisteren.

- **Het Europees Parlement.** België kiest 22 van de 720 leden. Zij stemmen over de EU-wetgeving inzake AI, stellen vragen aan de Europese Commissie en kunnen er bij de EU op aandringen het voortouw te nemen bij het sluiten van een internationale overeenkomst. [Belgische leden van het Europees Parlement](https://www.europarl.europa.eu/meps/en/search/advanced?countryCode=BE).
- **De Kamer van Volksvertegenwoordigers.** Haar 150 leden stellen federale wetten vast en stellen vragen aan de federale regering, die België vertegenwoordigt in de Raad van de EU en bij de Verenigde Naties. [Leden van de Kamer](https://www.dekamer.be/kvvcr/showpage.cfm?section=/depute&language=en&cfm=/site/wwwcfm/depute/cvlist54.cfm).
- **Uw regionaal parlement.** De gewesten en gemeenschappen zijn bevoegd voor het economisch, innovatie-, onderwijs- en mediabeleid en kunnen resoluties aannemen waarin de federale regering wordt verzocht maatregelen te nemen. Het [Vlaams Parlement](https://www.vlaamsparlement.be/nl/vlaamse-volksvertegenwoordigers), het [Parlement van Wallonië](https://www.parlement-wallonie.be/pwpages?p=composition_dep), het [Brussels Parlement](https://www.parlement.brussels/deputes/), het [Parlement van de Federatie Wallonië-Brussel](https://www.pfwb.be/le-parlement/composition) en het [Parlement van de Duitstalige Gemeenschap](https://pdg.be).

## Wat wij vragen

Onze boodschap blijft in elke e-mail hetzelfde en kan in vier zinnen worden samengevat:

1. Nobelprijswinnaars, vooraanstaande AI-wetenschappers en de leidinggevenden van de belangrijkste AI-bedrijven hebben verklaard dat het verminderen van het risico op uitsterven als gevolg van AI een wereldwijde prioriteit moet zijn.
2. Gespecialiseerde AI op het gebied van wetenschap, energie en gezondheidszorg kan Europa versterken. Superintelligente AI die aan menselijke controle ontsnapt, zou de veiligheid van de Unie in gevaar brengen.
3. De EU kan de voordelen behouden en de risico’s beperken door de AI-wet volledig te handhaven voor de krachtigste systemen en door het AI-bureau daadwerkelijke bevoegdheden te verlenen om te controleren wat de bedrijven doen.
4. De EU zou het voortouw moeten nemen bij een internationaal initiatief om de ontwikkeling van superintelligentie te verbieden totdat er wetenschappelijke consensus bestaat dat dit op een veilige en beheersbare manier kan worden gerealiseerd.

In de Belgische parlementen luidt dezelfde oproep als volgt: België dient dit internationale initiatief te steunen in de Raad van de EU en bij de Verenigde Naties.

De eenvoudigste concrete stap die wij van elke politicus vragen, is het ondertekenen van de [Verklaring inzake superintelligentie](https://superintelligence-statement.org/), die enkele zittende leden van het Europees Parlement reeds hebben ondertekend.

![Een vrijwilliger houdt een paars bord omhoog met de tekst „60.000 Europeanen vinden dat AI ons moet dienen, niet de techmiljardairs“.](/images/demo-2026-09-21-wemove-sign.jpg)
_Via WeMove Europe laten 60.000 Europeanen weten dat AI ons ten dienste moet staan, en niet de techmiljardairs._

## Hoe schrijft u

1. **Schrijf in uw eigen woorden en** in **uw eigen taal**: Nederlands, Frans, Duits of Engels. Gebruik het bovenstaande voorbeeld als uitgangspunt, maar pas het aan: een persoonlijke e-mail van een kiezer heeft veel meer gewicht dan een gekopieerd sjabloon.
2. **Houd het kort.** Geef aan wie u bent en waar u woont, waarom dit u na aan het hart ligt, en stel één duidelijk verzoek. Verwijs naar een bron in plaats van lange betogen te plakken.
3. **Spreek hun taal.** Een politicus die zich bezighoudt met veiligheid, de economie of werknemersrechten, begrijpt dit het beste vanuit die invalshoek: veiligheid, de onafhankelijkheid van Europa ten opzichte van een handvol buitenlandse bedrijven, of werkgelegenheid.
4. **Volg dit op.** Antwoorden komen vaak pas na het tweede of derde bericht. Blijf beleefd en geduldig.
5. **Laat het ons weten.** Stuur het antwoord door naar [belgium@pauseai.info](mailto:belgium@pauseai.info). Als wij weten wie er heeft gereageerd en hoe, kunnen wij gezamenlijk opvolging geven in plaats van dezelfde politicus vijf e-mails te sturen die niets met elkaar te maken hebben.

## Sluit u aan bij de werkgroep

Een aantal van ons coördineert dit werk: wij houden bij met welke politici contact is opgenomen, stellen korte informatieoverzichten op, volgen de AI-wet en het AI-bureau op de voet en plannen bijeenkomsten. Wij leren van campagnes die dit al hebben gedaan bij het Britse en het Canadese parlement.

Ervaring in de politiek is niet vereist. Als u een duidelijke e-mail kunt schrijven, een beleidsdocument kunt lezen of iemand kent die in een parlement werkt, kunt u helpen.

Stuur een e-mail naar [belgium@pauseai.info](mailto:belgium@pauseai.info) en [meld u aan als lid van PauseAI](https://pauseai.info/join), waarbij u België selecteert. Neem vervolgens deel aan een van onze [wekelijkse online bijeenkomsten](https://luma.com/PauseAI.be) om de groep te leren kennen.
