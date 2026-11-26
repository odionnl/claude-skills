# Skill: onsdb

Met deze skill schrijft Claude T-SQL-queries en dbt-modellen voor OnsDB, de database van Nedap Ons®. Claude kent hierdoor het volledige schema: tabellen, kolommen, datatypes, Nederlandse omschrijvingen en codewaarden.

- **Download:** [skills/onsdb.zip](../skills/onsdb.zip)
- **Schemaversie:** OnsDB-documentatie versie **4234** (november 2026)
- **Gebruik:** Claude gebruikt de skill automatisch bij vragen over OnsDB, Nedap Ons of zorgdata zoals cliënten, zorgtoewijzingen, afwezigheden of medewerkers. Bijvoorbeeld: *"Schrijf een dbt-stagingmodel voor de tabel absences"* of *"In welke tabel staan de zorgtoewijzingen?"*

## Wat zit erin?

```
onsdb.zip
└── onsdb/
    ├── SKILL.md
    ├── references/
    │   ├── onsdb_schema.json
    │   ├── onsdb_changelog.txt
    │   └── onsdb-4234.pdf
    └── scripts/
        └── extract_schema.py
```

| Onderdeel | Inhoud |
|-----------|--------|
| `SKILL.md` | Instructies voor Claude: conventies van het schema, werkwijze, T-SQL- en dbt-patronen, naamgeving en AVG-richtlijnen |
| `references/onsdb_schema.json` | Het schema, gehaald uit de PDF: 874 tabellen en 6435 kolommen met type en omschrijving. Voor 271 `lst_*`-tabellen staan ook de codes en hun betekenis erin. |
| `references/onsdb_changelog.txt` | De schemawijzigingen per versie (nieuwe en verwijderde tabellen en kolommen, gewijzigde types) |
| `references/onsdb-4234.pdf` | De originele documentatie van Nedap. Claude raadpleegt die alleen als het schema voor een tabel onduidelijk is. |
| `scripts/extract_schema.py` | Script dat het schema en de changelog uit een nieuwe PDF haalt |

## Wat doet Claude met deze skill?

- Tabellen en kolommen opzoeken in het schema, in plaats van te gokken
- T-SQL schrijven met de conventies van OnsDB: `objectId` als primaire sleutel, verwijzingen via `...ObjectId`, filteren op `deletedAt IS NULL`
- Codes in getalkolommen vertalen met de waarden uit de `lst_*`-tabellen
- dbt-brondefinities (`sources.yml`) en stagingmodellen maken volgens een vaste naamgeving (`stg_onsdb__<tabel>.sql`, `snake_case`)
- Uitleggen wat er in een nieuwe versie van OnsDB is veranderd

## Privacy en AVG

OnsDB bevat bijzondere persoonsgegevens van cliënten. Voor deze skill geldt daarom:

- **Claude leest geen data uit de database.** Claude schrijft en controleert queries en modellen, maar voert ze niet uit en bekijkt geen rijen (dus ook geen `dbt show`).
- **Plak geen echte cliëntgegevens in de chat**, zoals namen, BSN, geboortedatums, adressen of diagnoses. Gebruik fictieve voorbeelddata om te testen.
- De skill wijst actief op **dataminimalisatie** (alleen de nodige kolommen, waar mogelijk aggregeren), **doelbinding** en **toegangsbeperking** voor gevoelige tabellen zoals `client_bsns`.

## Installeren

Zie [Een skill installeren als organisatieskill](beheer.md#een-skill-installeren-als-organisatieskill). Gebruik `onsdb.zip` als bestand en test daarna met:

> Welke kolommen heeft de tabel absences in OnsDB?

## Bijwerken na een nieuwe OnsDB-versie

Nedap publiceert regelmatig een nieuwe versie van de OnsDB-documentatie (`onsdb-XXXX.pdf`). Werk de skill dan als volgt bij:

1. Pak `skills/onsdb.zip` uit in een werkmap.
2. Draai het script op de nieuwe PDF:
   ```bash
   python onsdb/scripts/extract_schema.py pad/naar/onsdb-XXXX.pdf
   ```
   Hiervoor is `pdftotext` (poppler of xpdf) nodig, of `pip install pypdf`. Het script overschrijft `references/onsdb_schema.json` en `references/onsdb_changelog.txt`.
3. Controleer de uitvoer van het script:
   - Het aantal tabellen moet overeenkomen met de inhoudsopgave van de PDF.
   - Het script mag maar een handvol `lst_*`-tabellen zonder kolommen melden.
4. Vervang `references/onsdb-XXXX.pdf` door de nieuwe PDF. Pas de bestandsnaam van de PDF en het versienummer aan in `SKILL.md`.
5. Maak een nieuwe ZIP (zie [Een skill aanpassen](beheer.md#een-skill-aanpassen)), commit die en werk de organisatieskill bij.

## Bekende beperkingen

- Bij een paar tabellen met een rommelige paginaopmaak in de PDF (bijvoorbeeld `emisexportentries`) staan de omschrijvingen van kolommen verschoven. De kolomnamen en types kloppen wel.
- Elf kleine `lst_*`-tabellen hebben geen kolommen in het schema. Claude kan dan de PDF raadplegen.
- Een kolom kan twee keer voorkomen als het type in een recente versie is veranderd. De oude staat dan als *vervallen* gemarkeerd.
