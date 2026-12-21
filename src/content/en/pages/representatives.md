---
title: Write to your representatives
lead: Belgian politicians at every level, from your regional parliament to the European Parliament, rarely hear from voters about AI. A short personal email is enough to start.
description: How to write to Belgian members of the European, federal and regional parliaments about the risks of advanced AI, with an example email.
email:
  heading: An example email to start from
  body: 'Choose who you are writing to, then open the email in your email app and make it your own. Each version is put together from different wordings, and a personal email from a voter carries far more weight than a copied one, so rewrite at least the part in brackets.'
  slots:
    - key: greeting
      variants:
        - body: 'Dear [name of the representative],'
        - body: 'Good day [name of the representative],'
        - body: 'Dear [name of the representative], I hope this message finds you well.'
    - key: intro
      variants:
        - body: 'My name is [your name] and I live in [your town]. I am writing to you as a voter, because I am worried about where artificial intelligence is heading.'
        - body: 'I am [your name], a voter from [your town]. I am writing because the direction of artificial intelligence worries me.'
        - body: 'My name is [your name]. I live in [your town] and I am writing to you as one of the people you represent, about a risk from artificial intelligence that worries me.'
        - body: 'I live in [your town] and my name is [your name]. As a voter, I would like to bring a concern about artificial intelligence to your attention.'
    - key: concern
      variants:
        - body: 'Nobel Prize winners, leading AI scientists and the heads of the main AI companies have said that reducing the risk of extinction from AI should be a global priority, alongside pandemics and nuclear war. These companies are racing to build AI that is smarter than us, and nobody yet knows how to keep such a system under control.'
        - body: 'Nobel Prize winners, leading AI scientists and the heads of the main AI companies themselves warn that AI could cause human extinction, and say that preventing it should be a global priority, as with pandemics and nuclear war. Yet these companies keep racing to build AI that is smarter than us, and nobody knows how to keep it under control.'
        - body: 'The people who know AI best are alarmed. Nobel Prize winners, leading AI scientists and the heads of the main AI companies have said that the risk of extinction from AI should be a global priority, like pandemics and nuclear war. The race to build AI smarter than us goes on, although nobody yet knows how to control such a system.'
        - body: 'Leading AI scientists, Nobel Prize winners and the heads of the main AI companies have warned that AI could lead to human extinction, and that this risk deserves the same priority as pandemics and nuclear war. The companies are nonetheless racing to build AI that is smarter than us, with no known way to keep it under control.'
    - key: benefit
      variants:
        - body: 'Specialised AI, in health, science or energy, can help us. Superintelligent AI that escapes human control would put all of us at risk. Seven in ten Belgians want strict rules for AI.'
        - body: 'I am not against AI. Specialised AI, in health, science or energy, can help us a great deal. It is superintelligent AI that escapes human control which would put all of us at risk, and seven in ten Belgians want strict rules for AI.'
        - body: 'There is a difference between specialised AI, which can help us in health, science or energy, and superintelligent AI, which would put all of us at risk if it escaped human control. Seven in ten Belgians want strict rules for AI.'
        - body: 'Specialised AI can help us in health, science and energy, and we can keep those benefits. Superintelligent AI that escapes human control is another matter: it would threaten everyone. Seven in ten Belgians want strict rules for AI.'
    - key: role
    - key: personal
      variants:
        - body: '[One or two sentences in your own words: why this matters to you.]'
        - body: '[One or two sentences in your own words: what worries you, or who you are thinking of.]'
        - body: '[One or two sentences in your own words: what this means for you, your family or your work.]'
    - key: ask
    - key: reply
      variants:
        - body: 'I would be glad to hear your view.'
        - body: 'I would be grateful to know your view, and whether you could support this.'
        - body: 'I would be glad to hear what you think, and I thank you for your time.'
    - key: signoff
      variants:
        - body: "Kind regards,\n[your name]"
        - body: "Yours sincerely,\n[your name]"
        - body: "With thanks,\n[your name]"
  audiences:
    - id: mep
      label: European Parliament
      subjects:
        - body: 'Will you support a pause on superintelligent AI?'
        - body: 'Will the EU lead on prohibiting superintelligence?'
        - body: 'A request about the AI Act and superintelligence'
        - body: 'Superintelligent AI: a question from a Belgian voter'
      slots:
        - key: role
          variants:
            - body: 'The European Parliament votes on EU law on AI and questions the European Commission, so the EU is where much of this will be decided.'
            - body: 'As a Member of the European Parliament, you vote on the EU rules for AI and can push the Union to take the lead on this question.'
            - body: 'The EU writes the rules for AI in Europe, and you are one of the people who vote on them. That is why I am writing to you.'
        - key: ask
          variants:
            - body: 'I ask you to sign the Statement on Superintelligence (superintelligence-statement.org). I also ask you to press for the AI Act to be fully enforced on the most powerful AI systems, for the AI Office to have real powers to verify what the companies do, and for the EU to lead an international initiative to prohibit the development of superintelligence until there is scientific consensus that it can be done safely and controllably.'
            - body: 'First, I ask you to sign the Statement on Superintelligence (superintelligence-statement.org). Beyond that, please push for full enforcement of the AI Act on the most powerful systems, for real verification powers for the AI Office, and for the EU to lead an international initiative that prohibits the development of superintelligence until scientists agree that it can be done safely and controllably.'
            - body: 'I ask three things of you: that you sign the Statement on Superintelligence (superintelligence-statement.org); that the AI Act is fully enforced on the most powerful AI systems, with an AI Office that can truly verify what the companies do; and that the EU leads an international initiative to prohibit the development of superintelligence until there is scientific consensus that it can be done safely and controllably.'
    - id: federal
      label: Federal Chamber
      subjects:
        - body: 'Will you support a pause on superintelligent AI?'
        - body: 'Will Belgium back an international ban on superintelligence?'
        - body: "Belgium's position on superintelligent AI"
        - body: 'A request about superintelligence from a voter'
      slots:
        - key: role
          variants:
            - body: 'The Chamber of Representatives makes federal law and questions the federal government, which speaks for Belgium in the Council of the EU and at the United Nations.'
            - body: 'As a member of the Chamber, you question the federal government, and it is the federal government that speaks for Belgium in the Council of the EU and at the United Nations.'
            - body: "Belgium's position in the Council of the EU and at the United Nations is set by the federal government, which answers to the Chamber. That is why I am writing to you."
        - key: ask
          variants:
            - body: 'I ask you to sign the Statement on Superintelligence (superintelligence-statement.org), and to ask the government to support, in the Council of the EU and at the United Nations, an international initiative to prohibit the development of superintelligence until there is scientific consensus that it can be done safely and controllably.'
            - body: 'First, please sign the Statement on Superintelligence (superintelligence-statement.org). Then I ask you to call on the government to back, in the Council of the EU and at the United Nations, an international agreement that prohibits the development of superintelligence until there is a scientific consensus that it can be done safely and controllably.'
            - body: 'I ask you to sign the Statement on Superintelligence (superintelligence-statement.org), and to urge the federal government to support an international initiative, in the Council of the EU and at the United Nations, that prohibits the development of superintelligence until it is scientifically agreed that it can be done safely and controllably.'
    - id: regional
      label: Regional parliament
      subjects:
        - body: 'Will you ask the federal government to act on superintelligent AI?'
        - body: 'A resolution on superintelligent AI'
        - body: 'Will you support a pause on superintelligent AI?'
        - body: 'A request about superintelligence from a voter'
      slots:
        - key: role
          variants:
            - body: 'Our regions and communities are responsible for the economy, innovation, education and media policy, and your parliament can adopt resolutions that ask the federal government to act.'
            - body: 'Your parliament is responsible for matters such as the economy, innovation and education, and it can adopt a resolution asking the federal government to act. That is why I am writing to you.'
            - body: 'As a member of a regional parliament, you work on the economy, innovation and education, and you can ask the federal government to act through a resolution.'
        - key: ask
          variants:
            - body: 'I ask you to sign the Statement on Superintelligence (superintelligence-statement.org), and to propose a resolution asking the federal government to support an international agreement that prohibits the development of superintelligence until there is scientific consensus that it can be done safely and controllably.'
            - body: 'First, please sign the Statement on Superintelligence (superintelligence-statement.org). Then I ask you to put forward a resolution that asks the federal government to support an international initiative to prohibit the development of superintelligence until it is scientifically agreed that it can be done safely and controllably.'
            - body: 'I ask you to sign the Statement on Superintelligence (superintelligence-statement.org), and to support a resolution calling on the federal government to back an international agreement that prohibits the development of superintelligence until there is a scientific consensus that it can be done safely and controllably.'
---

## Who to write to

Write to one or two people, not to everyone: someone who sits on a committee for digital affairs, the economy, security or foreign affairs, or who has spoken about AI before, is more likely to listen.

- **The European Parliament.** Belgium elects 22 of its 720 members. They vote on EU AI law, question the European Commission, and can push the EU to lead an international agreement. [Belgian MEPs](https://www.europarl.europa.eu/meps/en/search/advanced?countryCode=BE).
- **The Chamber of Representatives.** Its 150 members make federal law and question the federal government, which speaks for Belgium in the Council of the EU and at the United Nations. [Members of the Chamber](https://www.dekamer.be/kvvcr/showpage.cfm?section=/depute&language=en&cfm=/site/wwwcfm/depute/cvlist54.cfm).
- **Your regional parliament.** Regions and communities run the economy, innovation, education and media policy, and can adopt resolutions that ask the federal government to act. The [Flemish Parliament](https://www.vlaamsparlement.be/nl/vlaamse-volksvertegenwoordigers), the [Parliament of Wallonia](https://www.parlement-wallonie.be/pwpages?p=composition_dep), the [Brussels Parliament](https://www.parlement.brussels/deputes/), the [Parliament of the Fédération Wallonie-Bruxelles](https://www.pfwb.be/le-parlement/composition) and the [Parliament of the German-speaking Community](https://pdg.be).

## What we ask

Our message stays the same from one email to the next, and fits in four sentences:

1. Nobel Prize winners, leading AI scientists and the heads of the main AI companies have said that reducing the risk of extinction from AI should be a global priority.
2. Specialised AI, in science, energy and health, can strengthen Europe. Superintelligent AI that escapes human control would threaten the security of the Union.
3. The EU can keep the benefits and reduce the risks by fully enforcing the AI Act on the most powerful systems, and by giving the AI Office real powers to verify what the companies do.
4. The EU should lead an international initiative to prohibit the development of superintelligence until there is scientific consensus that it can be done safely and controllably.

In the Belgian parliaments, the same ask becomes: Belgium should support that international initiative in the Council of the EU and at the United Nations.

The simplest concrete step we ask of any politician is to sign the [Statement on Superintelligence](https://superintelligence-statement.org/), which a few sitting MEPs have already signed.

![A volunteer holds a purple sign reading “60,000 Europeans say AI should serve us, not tech billionaires”.](/images/demo-2026-09-21-wemove-sign.jpg)
_With WeMove Europe, 60,000 Europeans say AI should serve us, not tech billionaires._

## How to write

1. **Write in your own words and your own language**, Dutch, French, German or English. Start from the example above, but change it: a personal email from a voter carries far more weight than a copied template.
2. **Keep it short.** Say who you are and where you live, why you care, and one clear ask. Link to a source instead of pasting long arguments.
3. **Speak their language.** A politician who works on security, the economy or workers' rights hears this best through that lens: security, Europe's independence from a handful of foreign companies, or jobs.
4. **Follow up.** Replies often come after the second or third message. Stay polite and patient.
5. **Tell us.** Forward the reply to [alexandre@pauseai.info](mailto:alexandre@pauseai.info). Knowing who answered, and how, lets us follow up together instead of sending the same politician five unrelated emails.

## Join the working group

A few of us coordinate this work: we track which politicians have been contacted, prepare short briefings, follow the AI Act and the AI Office, and plan meetings. We learn from campaigns that have already done this with the British and Canadian parliaments.

No experience in politics is needed. If you can write a clear email, read a policy document, or know someone working in a parliament, you can help.

Write to [alexandre@pauseai.info](mailto:alexandre@pauseai.info) and [sign up as a PauseAI member](https://pauseai.info/join), choosing Belgium. We will onboard you on a call and introduce you to the group.
