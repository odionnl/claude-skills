# Skill: odion-data-platform

Met deze skill kent Claude de marts van het odion-data-platform: het dbt-project dat data uit Nedap Ons, ORTEC en RPA-audits omzet naar marts in de database `OdionDataPlatform` (schema `dbo_marts`). Claude weet welke marts er zijn, wat de grain en de kolommen zijn en welke kolommen persoonsgegevens bevatten.

- **Download:** [skills/odion-data-platform.zip](../skills/odion-data-platform.zip)
- **Gebruik:** Claude gebruikt de skill automatisch bij vragen over marts en kolommen, en bij het ontwerpen van een nieuwe mart. Bijvoorbeeld: *"Welke mart gebruik ik voor zorglegitimaties?"* of *"Ontwerp een mart voor het aantal verlopen zorgplannen per locatie"*.

## Wat zit erin?

```
odion-data-platform.zip
└── odion-data-platform/
    ├── SKILL.md
    ├── references/
    │   └── marts-catalogus.md
    └── scripts/
        └── genereer_marts_catalogus.py
```

| Onderdeel | Inhoud |
|-----------|--------|
| `SKILL.md` | Instructies voor Claude: database en schema, privacyregels en -labels, hoe je marts kiest en de conventies voor nieuwe marts |
| `scripts/genereer_marts_catalogus.py` | Maakt de catalogus (alle marts met grain, kolommen, beschrijving en een privacylabel per kolom) uit de YAML van het odion-data-platform |
| `references/marts-catalogus.md` | Reservekopie van de catalogus, met bovenaan de commit en datum waar hij van komt |

## Altijd de nieuwste versie

De marts veranderen regelmatig. Daarom haalt Claude bij de eerste vraag over marts in een gesprek de nieuwste versie van `main` op van GitHub en maakt daar de catalogus van. Dat kost een paar seconden en leest alleen code, geen data.

Lukt dat niet, bijvoorbeeld omdat Claude geen internettoegang heeft, dan gebruikt Claude de reservekopie uit de ZIP. Claude zegt er dan bij van welke datum die is en dat recente wijzigingen kunnen ontbreken.

- **Claude Code**: ophalen werkt als `git` en internet beschikbaar zijn.
- **claude.ai**: ophalen werkt alleen als de code-omgeving GitHub mag bereiken. Een beheerder stelt dat in onder **Admin settings** → **Capabilities** (netwerktoegang van *Code execution*). Staat dat uit, dan werkt Claude altijd met de reservekopie.

## Wat doet Claude met deze skill?

- Marts en kolommen opzoeken in de actuele catalogus, in plaats van te gokken
- Kiezen tussen een momentopname (`mart_*_actueel`, `mart_*_per_client`) en een trend over tijd
- De mart met de minste persoonsgegevens kiezen
- Een nieuwe of uitgebreide mart voorstellen volgens de conventies van het project (naamgeving, sleutels, `is_*`-kolommen, tests in YAML, testcliënten uitsluiten)

## Samenhang met andere skills

- **odion-powerbi-rapporten** gebruikt deze skill om marts en kolommen te kiezen. Installeer daarom altijd beide skills.
- **onsdb** beschrijft de Ons-brondatabase. Die gebruik je voor stagingmodellen; deze skill voor alles vanaf de marts.

## Privacy en AVG

- **Claude leest geen data**: geen queries, geen `dbt show`, geen databaseverbinding. Alleen de code (SQL en YAML) en de catalogus.
- **Plak geen echte cliëntgegevens in de chat.** Kolomnamen, datatypes, rijaantallen en foutmeldingen mag je wel delen.
- Elke kolom in de catalogus heeft een label: 🔴 direct identificerend (zoals namen en cliëntnummer), 🟠 vrije tekst die gezondheidsinformatie kan bevatten, 🟡 pseudoniem (id of link naar ONS).
- De servernaam staat bewust niet in de skill.

## Installeren

Zie [Een skill installeren als organisatieskill](beheer.md#een-skill-installeren-als-organisatieskill). Gebruik `odion-data-platform.zip` als bestand en test daarna met:

> Welke mart gebruik ik voor de kamerbezetting, en welke kolommen heb ik nodig voor een bezettingspercentage per cluster?

## Bijwerken

Claude haalt de marts zelf op, dus de skill hoeft niet na elke wijziging bijgewerkt te worden. Ververs de reservekopie af en toe, of als er veel veranderd is:

1. Pak `skills/odion-data-platform.zip` uit in een werkmap.
2. Haal de actuele code op en maak de catalogus opnieuw. Het script leest alleen YAML, geen data. Het heeft `pyyaml` nodig.
   ```bash
   git clone --depth 1 https://github.com/odionnl/odion-data-platform.git odp
   python odion-data-platform/scripts/genereer_marts_catalogus.py odp odion-data-platform/references/marts-catalogus.md
   ```
3. Controleer of het aantal marts in de inhoudsopgave van de catalogus klopt, en of de regel *Versie* bovenaan de juiste commit noemt.
4. Maak een nieuwe ZIP (zie [Een skill aanpassen](beheer.md#een-skill-aanpassen)), commit die en werk de organisatieskill bij.

## Bekende beperkingen

- Zonder internettoegang werkt Claude met de reservekopie, die verouderd kan zijn.
- Claude haalt altijd `main` op. Wijzigingen op een andere branch of in een open pull request ziet Claude niet, tenzij je daarom vraagt.
- Het privacylabel komt uit een vaste lijst met kolomnamen in het script. Een nieuwe kolom met persoonsgegevens en een andere naam krijgt geen label: voeg die naam dan toe aan het script.
