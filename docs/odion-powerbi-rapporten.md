# Skill: odion-powerbi-rapporten

Met deze skill ontwerpt en bouwt Claude Power BI-rapporten op de marts van het odion-data-platform. Claude ontwerpt het datamodel, schrijft DAX-measures en maakt een PBIP-project in de vaste Odion-vormgeving.

De skill werkt samen met twee andere onderdelen:

- **[odion-data-platform](odion-data-platform.md)** (skill): voor de keuze van marts en kolommen. Installeer altijd beide skills.
- **powerbi-rapporten** (besloten repository op GitHub): daar staan het sjabloon en de echte rapporten. Claude haalt die zelf op, zie [Altijd het nieuwste sjabloon](#altijd-het-nieuwste-sjabloon).

- **Download:** [skills/odion-powerbi-rapporten.zip](../skills/odion-powerbi-rapporten.zip)
- **Gebruik:** Claude gebruikt de skill automatisch bij vragen over Power BI, rapporten, dashboards, KPI's of DAX. Bijvoorbeeld: *"Maak een rapport over de kamerbezetting per cluster"* of *"Schrijf een measure voor het percentage cliënten met een actueel zorgplan"*.

## Wat zit erin?

```
odion-powerbi-rapporten.zip
└── odion-powerbi-rapporten/
    ├── SKILL.md
    ├── references/
    │   ├── datamodel-en-relaties.md
    │   ├── dax-patronen.md
    │   └── privacy-en-avg.md
    ├── assets/
    │   └── projectbestanden/    (CLAUDE.md, .claude/ en .gitignore voor een los project)
    └── sjabloon/                (reservekopie uit powerbi-rapporten)
        ├── VERSIE.txt
        ├── nieuw_rapport.py
        ├── rapportspecificatie.md
        ├── pbip-opmaakpatronen.md
        ├── sjabloon-specificatie.json
        ├── voorbeeld-specificatie.json
        ├── rapport-CLAUDE.md en rapport-LEESMIJ.md
        └── huisstijl/           (thema Odion.json, logo en vormen)
```

| Onderdeel | Inhoud |
|-----------|--------|
| `SKILL.md` | Instructies voor Claude: verbinding, privacyregels, het sjabloon ophalen en de werkwijze in zes stappen |
| `references/datamodel-en-relaties.md` | Stermodel, standaardrelaties en valkuilen (zoals dubbeltelling en rollenspelende datums) |
| `references/dax-patronen.md` | Vaste DAX-patronen, waaronder het afschermen van kleine aantallen |
| `references/privacy-en-avg.md` | Dataminimalisatie, doelbinding, toegangsbeperking en een privacychecklist per rapport |
| `assets/projectbestanden/` | Wat een los project (buiten powerbi-rapporten) meekrijgt: een `CLAUDE.md` met de privacyregels, privacyblokkades in `.claude/` en een `.gitignore` |
| `sjabloon/VERSIE.txt` | Van welke commit en datum de reservekopie is |
| `sjabloon/nieuw_rapport.py` | Maakt een compleet PBIP-project uit een specificatie |
| `sjabloon/rapportspecificatie.md` | Hoe je een rapport beschrijft in een JSON-specificatie voor `nieuw_rapport.py` |
| `sjabloon/pbip-opmaakpatronen.md` | Hoe Power BI instellingen opslaat in de bestanden, voor handmatige aanpassingen |
| `sjabloon/sjabloon-specificatie.json` | Vertrekpunt voor elk nieuw rapport: een eenvoudig rapport over cliënten in zorg (2 pagina's) met de vaste onderdelen |
| `sjabloon/voorbeeld-specificatie.json` | Uitgebreid voorbeeld van een specificatie, met alle soorten visuals. Alleen voor de patronen: twee marts daarin bestaan niet meer |
| `sjabloon/rapport-CLAUDE.md`, `sjabloon/rapport-LEESMIJ.md` | Invulsjablonen voor de uitleg bij een rapport in powerbi-rapporten |
| `sjabloon/huisstijl/` | Power BI-thema in de Odion-kleuren (`Odion.json`, ook te importeren in een `.pbix`), het logo en de cirkelvormen |

## Altijd het nieuwste sjabloon

Het sjabloon wordt regelmatig verbeterd. Daarom haalt Claude het op uit de besloten repository [powerbi-rapporten](https://github.com/odionnl/powerbi-rapporten) voordat het een rapport bouwt of aanpast. Een verbetering geldt dus meteen nadat ze daar op `main` staat, zonder nieuwe ZIP. Claude leest alleen code en opmaak, geen data.

| Situatie | Wat Claude gebruikt | Waar het nieuwe rapport komt |
|---|---|---|
| Je werkt met Claude Code in je eigen kloon van powerbi-rapporten | Het sjabloon en de voorbeelden uit die kloon. Claude controleert of je achterloopt, en haalt niets op als je nog openstaande wijzigingen hebt. | In `rapporten/` van je kloon |
| Je werkt ergens anders, maar hebt wel toegang | Een tijdelijke kloon, alleen om te lezen | Bij voorkeur in je eigen kloon, anders een los project |
| Je hebt geen toegang, of je werkt in claude.ai | De reservekopie uit de skill. Claude zegt erbij van welke datum die is. De voorbeelden uit echte rapporten ontbreken dan. | Een los project |

**Toegang:** om de nieuwste versie en de voorbeelden te krijgen, heeft een collega leesrechten nodig op powerbi-rapporten. De beheerder van die repository geeft ze. Geef ze alleen aan mensen die rapporten maken. Wie rapporten in de repository wil zetten, heeft schrijfrechten nodig.

**Besloten blijft besloten:** inhoud uit powerbi-rapporten komt nooit in een openbare repository, zoals deze. De enige uitzondering is de reservekopie van `sjabloon/`.

## Wat doet Claude met deze skill?

- Vragen naar het doel van het rapport en of cliëntniveau echt nodig is. Voor de doelgroep kies je uit **management**, **teamleiders van een zorglocatie**, **ondersteunende diensten** of **zorgmedewerker(s)**. Voor management en ondersteunende diensten maakt Claude aantallen en percentages, zonder cliëntniveau. Voor teamleiders kan het rapport ook cliëntniveau hebben, en voor zorgmedewerkers wordt het een werklijst voor de eigen cliënten; beide dan met rijbeveiliging op de eigen locatie of het eigen team. Typ je zelf een andere doelgroep, dan vraagt Claude door voor wie het precies is.
- Een datamodel ontwerpen (altijd Import-modus) en DAX-measures schrijven
- Een PBIP-project maken in de Odion-vormgeving: logo, titel, ronde navigatieknoppen, paarse filterband, KPI-kaarten, cirkelvormen en voettekst
- Een **mart-aanvraag** schrijven als er iets ontbreekt, in plaats van de logica in Power Query of DAX na te bouwen. Die dien je in bij de beheerder van het dataplatform. Zie [Rapportmakers en beheerder](odion-data-platform.md#rapportmakers-en-beheerder).
- Voor `.pbix`-gebruikers: measures om te plakken, relaties als tabel en het thema om te importeren

Claude kan Power BI Desktop niet openen. Je opent het project zelf en vult de eerste keer de servernaam in (zie hieronder). Daarna klik je op *Vernieuwen*. Krijg je een fout, stuur dan alleen de foutmelding terug.

## De servernaam invullen

De servernaam van de database staat bewust niet in de skill. Een gegenereerd project heeft daarom de parameter `Server` met de waarde `<servernaam>`. Werk je in powerbi-rapporten, dan vult het script `scripts\instellen.ps1` uit die repository de naam in (zie de `README.md` daar). Bij een los project vul je hem de eerste keer zelf in:

1. Open het `.pbip`-bestand in Power BI Desktop.
2. Kies **Transformeren** → **Parameters bewerken**.
3. Vul bij **Server** de servernaam van het dataplatform in en klik op **OK**.

Na het opslaan staat de servernaam in het project. Zet het project daarom nooit in een openbare repository.

## Privacy en AVG

- **Claude leest geen data**: geen queries, geen `dbt show`, geen databaseverbinding en niet de datacache en bestanden van Power BI waar data in kan zitten (`.pbi/`, `.abf`, `.pbix`, `.pbit`). Een hook blokkeert zulke commando's in Claude Code: een los project krijgt die mee, en in powerbi-rapporten is dat centraal geregeld.
- **Plak geen echte cliëntgegevens in de chat**, ook niet in een screenshot. Deel alleen screenshots van geaggregeerde pagina's.
- Elk ontwerp eindigt met de privacychecklist: welke persoonsgegevens geladen worden en waarom, welke pagina's op cliëntniveau zijn, of er rijbeveiliging is en hoe het rapport gedeeld mag worden.

## Installeren

Zie [Een skill installeren als organisatieskill](beheer.md#een-skill-installeren-als-organisatieskill). Installeer eerst `odion-data-platform.zip` en daarna `odion-powerbi-rapporten.zip`. Test met:

> Maak een eenvoudig Power BI-rapport met het aantal cliënten in zorg per cluster.

## Bijwerken

**Nieuwe marts of kolommen** werk je bij in de skill [odion-data-platform](odion-data-platform.md#bijwerken), niet hier.

**Andere vormgeving of nieuwe patronen** (huisstijlkleuren, logo, indeling, script): pas die aan in de map `sjabloon/` van powerbi-rapporten, niet hier. Iedereen met toegang heeft de wijziging zodra ze op `main` staat.

**Een andere werkwijze** (de stappen, doelgroepen, datamodel, DAX of privacyregels): pas `SKILL.md` of `references/` aan en maak een nieuwe ZIP.

### De reservekopie verversen

Doe dit af en toe, of na een grote verbetering van het sjabloon. Je hebt leesrechten op powerbi-rapporten nodig.

1. Pak `skills/odion-powerbi-rapporten.zip` uit in een werkmap buiten deze repository.
2. Vervang in die werkmap `sjabloon/` door de nieuwste versie, zonder `voorbeelden.md` (dat bestand verwijst naar de besloten rapporten):
   ```bash
   git clone --depth 1 https://github.com/odionnl/powerbi-rapporten.git pbr
   rm -r odion-powerbi-rapporten/sjabloon
   cp -r pbr/sjabloon odion-powerbi-rapporten/
   rm odion-powerbi-rapporten/sjabloon/voorbeelden.md
   git -C pbr log -1 --format='Reservekopie van de map sjabloon/ uit de besloten repository odionnl/powerbi-rapporten.%n%nCommit: %h%nDatum:  %cs%n%nvoorbeelden.md ontbreekt bewust: dat bestand verwijst naar rapporten die niet openbaar zijn.' > odion-powerbi-rapporten/sjabloon/VERSIE.txt
   ```
3. **Controleer wat er nieuw is.** Deze repository is openbaar. Er mag geen servernaam, naam, cliëntnummer of andere interne informatie in staan.
4. Test het script met beide specificaties:
   ```bash
   python odion-powerbi-rapporten/sjabloon/nieuw_rapport.py odion-powerbi-rapporten/sjabloon/sjabloon-specificatie.json testuitvoer
   python odion-powerbi-rapporten/sjabloon/nieuw_rapport.py odion-powerbi-rapporten/sjabloon/voorbeeld-specificatie.json testuitvoer
   ```
   Het sjabloon moet 2 pagina's, 31 visuals en 3 tabellen opleveren, het voorbeeld 6 pagina's, 94 visuals en 8 tabellen. In beide projecten staan `CLAUDE.md`, `.gitignore` en `.claude/`.
5. Maak een nieuwe ZIP (zie [Een skill aanpassen](beheer.md#een-skill-aanpassen)), commit die en werk de organisatieskill bij.

## Bekende beperkingen

- Het script kent vier soorten inhoud: KPI-kaarten, staafdiagram, matrix en tabel. Een staafdiagram kan ook een verdeling tonen (gestapeld of 100%-gestapeld, met een paarse kleurschaal per categorie), en een matrix een heatmap (via kleurmeasures, zie `references/dax-patronen.md`). Andere visuals, rijbeveiliging (RLS) en normlijnen voegt Claude met de hand toe.
- Bestanden waarvan de naam met een punt begint (`.gitignore` en `.claude/` in `assets/projectbestanden/`) kunnen ontbreken in een geïnstalleerde skill. Het script schrijft de `.gitignore` dan zelf en meldt dat `.claude/` ontbreekt; kopieer die map uit de ZIP in deze repository naar de projectmap.
- De reservekopie van het sjabloon kan verouderd zijn. Claude noemt de datum.
- Maximaal 6 pagina's per rapport.
- Het voorbeeld in `voorbeeld-specificatie.json` heeft geen rijbeveiliging, terwijl de pagina's Locaties en Cliënten op cliëntniveau zijn. Neem dat niet zo over.
- Zonder de skill odion-data-platform kent Claude de marts niet en vraagt Claude je om de kolomnamen.
