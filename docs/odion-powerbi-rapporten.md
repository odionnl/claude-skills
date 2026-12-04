# Skill: odion-powerbi-rapporten

Met deze skill ontwerpt en bouwt Claude Power BI-rapporten op de marts van het odion-data-platform. Claude ontwerpt het datamodel, schrijft DAX-measures en maakt een PBIP-project in de vaste Odion-vormgeving.

Voor de keuze van marts en kolommen gebruikt Claude de skill [odion-data-platform](odion-data-platform.md). Installeer daarom altijd beide skills.

- **Download:** [skills/odion-powerbi-rapporten.zip](../skills/odion-powerbi-rapporten.zip)
- **Gebruik:** Claude gebruikt de skill automatisch bij vragen over Power BI, rapporten, dashboards, KPI's of DAX. Bijvoorbeeld: *"Maak een rapport over de kamerbezetting per cluster"* of *"Schrijf een measure voor het percentage cliënten met een actueel zorgplan"*.

## Wat zit erin?

```
odion-powerbi-rapporten.zip
└── odion-powerbi-rapporten/
    ├── SKILL.md
    ├── references/
    │   ├── rapportspecificatie.md
    │   ├── datamodel-en-relaties.md
    │   ├── dax-patronen.md
    │   ├── privacy-en-avg.md
    │   └── pbip-opmaakpatronen.md
    ├── assets/
    │   ├── sjabloon-specificatie.json
    │   ├── huisstijl/           (thema Odion.json, logo en vormen)
    │   ├── projectbestanden/    (CLAUDE.md, .claude/ en .gitignore voor elk project)
    │   └── voorbeeld-feitelijk-geleverde-zorg/
    │       ├── specificatie.json
    │       └── …                (het project zoals opgeslagen in Power BI Desktop)
    └── scripts/
        └── nieuw_rapport.py
```

| Onderdeel | Inhoud |
|-----------|--------|
| `SKILL.md` | Instructies voor Claude: verbinding, privacyregels en de werkwijze in zes stappen |
| `references/rapportspecificatie.md` | Hoe je een rapport beschrijft in een JSON-specificatie voor `nieuw_rapport.py` |
| `references/datamodel-en-relaties.md` | Stermodel, standaardrelaties en valkuilen (zoals dubbeltelling en rollenspelende datums) |
| `references/dax-patronen.md` | Vaste DAX-patronen, waaronder het afschermen van kleine aantallen |
| `references/privacy-en-avg.md` | Dataminimalisatie, doelbinding, toegangsbeperking en een privacychecklist per rapport |
| `references/pbip-opmaakpatronen.md` | Hoe Power BI instellingen opslaat in de bestanden, voor handmatige aanpassingen |
| `assets/sjabloon-specificatie.json` | Vertrekpunt voor elk nieuw rapport: een eenvoudig rapport over cliënten in zorg (2 pagina's) met de vaste onderdelen |
| `assets/huisstijl/` | Power BI-thema in de Odion-kleuren (`Odion.json`, ook te importeren in een `.pbix`), het logo en de cirkelvormen |
| `assets/projectbestanden/` | Wat elk nieuw project meekrijgt: een `CLAUDE.md` met de privacyregels, privacyblokkades in `.claude/` en een `.gitignore` |
| `assets/voorbeeld-feitelijk-geleverde-zorg/` | Uitgebreid voorbeeld met alle soorten visuals: de specificatie en het project zoals Power BI Desktop het opslaat |
| `scripts/nieuw_rapport.py` | Maakt een compleet PBIP-project uit een specificatie |

## Wat doet Claude met deze skill?

- Vragen naar het doel van het rapport en of cliëntniveau echt nodig is. Voor de doelgroep kies je uit **management**, **teamleiders van een zorglocatie**, **ondersteunende diensten** of **zorgmedewerker(s)**. Voor management en ondersteunende diensten maakt Claude aantallen en percentages, zonder cliëntniveau. Voor teamleiders kan het rapport ook cliëntniveau hebben, en voor zorgmedewerkers wordt het een werklijst voor de eigen cliënten; beide dan met rijbeveiliging op de eigen locatie of het eigen team. Typ je zelf een andere doelgroep, dan vraagt Claude door voor wie het precies is.
- Een datamodel ontwerpen (altijd Import-modus) en DAX-measures schrijven
- Een PBIP-project maken in de Odion-vormgeving: logo, titel, ronde navigatieknoppen, paarse filterband, KPI-kaarten, cirkelvormen en voettekst
- Een **mart-aanvraag** schrijven als er iets ontbreekt, in plaats van de logica in Power Query of DAX na te bouwen. Die dien je in bij de beheerder van het dataplatform. Zie [Rapportmakers en beheerder](odion-data-platform.md#rapportmakers-en-beheerder).
- Voor `.pbix`-gebruikers: measures om te plakken, relaties als tabel en het thema om te importeren

Claude kan Power BI Desktop niet openen. Je opent het project zelf en vult de eerste keer de servernaam in (zie hieronder). Daarna klik je op *Vernieuwen*. Krijg je een fout, stuur dan alleen de foutmelding terug.

## De servernaam invullen

De servernaam van de database staat bewust niet in de skill. Een gegenereerd project heeft daarom de parameter `Server` met de waarde `<servernaam>`. Vul die de eerste keer zelf in:

1. Open het `.pbip`-bestand in Power BI Desktop.
2. Kies **Transformeren** → **Parameters bewerken**.
3. Vul bij **Server** de servernaam van het dataplatform in en klik op **OK**.

Na het opslaan staat de servernaam in het project. Zet het project daarom nooit in een openbare repository.

## Privacy en AVG

- **Claude leest geen data**: geen queries, geen `dbt show`, geen databaseverbinding en niet de datacache van Power BI (`.pbi/`, `.abf`, `.pbix`). Elk nieuw project krijgt een hook die zulke commando's in Claude Code blokkeert.
- **Plak geen echte cliëntgegevens in de chat**, ook niet in een screenshot. Deel alleen screenshots van geaggregeerde pagina's.
- Elk ontwerp eindigt met de privacychecklist: welke persoonsgegevens geladen worden en waarom, welke pagina's op cliëntniveau zijn, of er rijbeveiliging is en hoe het rapport gedeeld mag worden.

## Installeren

Zie [Een skill installeren als organisatieskill](beheer.md#een-skill-installeren-als-organisatieskill). Installeer eerst `odion-data-platform.zip` en daarna `odion-powerbi-rapporten.zip`. Test met:

> Maak een eenvoudig Power BI-rapport met het aantal cliënten in zorg per cluster.

## Bijwerken

**Nieuwe marts of kolommen** werk je bij in de skill [odion-data-platform](odion-data-platform.md#bijwerken), niet hier.

**Andere vormgeving** (nieuwe huisstijlkleuren, logo of indeling): pas `scripts/nieuw_rapport.py` en de bestanden in `assets/huisstijl/` aan. Test met het sjabloon en het uitgebreide voorbeeld, en open de uitkomst in Power BI Desktop:

```bash
python odion-powerbi-rapporten/scripts/nieuw_rapport.py odion-powerbi-rapporten/assets/sjabloon-specificatie.json testuitvoer
python odion-powerbi-rapporten/scripts/nieuw_rapport.py odion-powerbi-rapporten/assets/voorbeeld-feitelijk-geleverde-zorg/specificatie.json testuitvoer
```

Het sjabloon moet 2 pagina's, 31 visuals en 3 tabellen opleveren, het voorbeeld 6 pagina's, 94 visuals en 8 tabellen. Maak daarna een nieuwe ZIP (zie [Een skill aanpassen](beheer.md#een-skill-aanpassen)), commit die en werk de organisatieskill bij.

## Bekende beperkingen

- Het script kent vier soorten inhoud: KPI-kaarten, staafdiagram, matrix en tabel. Een staafdiagram kan ook een verdeling tonen (gestapeld of 100%-gestapeld, met een paarse kleurschaal per categorie), en een matrix een heatmap (via kleurmeasures, zie `references/dax-patronen.md`). Andere visuals, rijbeveiliging (RLS) en normlijnen voegt Claude met de hand toe.
- In Claude Code (organisatieskill, automatisch gesynchroniseerd) ontbreken bestanden waarvan de naam met een punt begint, zoals `assets/projectbestanden/.gitignore` en `.claude/`. Het script schrijft de `.gitignore` dan zelf en meldt dat `.claude/` ontbreekt; kopieer die map uit de ZIP in deze repository naar de projectmap.
- Maximaal 6 pagina's per rapport.
- Het sjabloon is nog niet geopend in Power BI Desktop. Het gebruikt dezelfde opmaak als het voorbeeld, maar controleer het één keer: openen, servernaam invullen, vernieuwen.
- Het voorbeeld Feitelijk geleverde zorg heeft geen rijbeveiliging, terwijl de pagina's Locaties en Cliënten op cliëntniveau zijn. Neem dat niet zo over.
- Zonder de skill odion-data-platform kent Claude de marts niet en vraagt Claude je om de kolomnamen.
