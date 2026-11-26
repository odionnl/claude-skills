# Claude Skills

Aangepaste skills voor het gebruik van Claude binnen Odion. Een skill geeft Claude extra kennis en instructies voor een bepaald onderwerp. Claude gebruikt de skill automatisch zodra die relevant is voor je vraag.

## Skills

| Skill | Beschrijving | Documentatie | Download |
|-------|-------------|--------------|----------|
| odion-huisstijl | Websites en webapps in de huisstijl van Odion | [docs/odion-huisstijl.md](docs/odion-huisstijl.md) | [ZIP](skills/odion-huisstijl.zip) |
| odion-data-platform | De marts van het odion-data-platform: welke mart en kolom je nodig hebt, conventies voor nieuwe marts | [docs/odion-data-platform.md](docs/odion-data-platform.md) | [ZIP](skills/odion-data-platform.zip) |
| odion-powerbi-rapporten | Power BI-rapporten in de Odion-vormgeving (gebruikt odion-data-platform) | [docs/odion-powerbi-rapporten.md](docs/odion-powerbi-rapporten.md) | [ZIP](skills/odion-powerbi-rapporten.zip) |
| onsdb | T-SQL-queries en dbt-modellen voor OnsDB (Nedap Ons, schemaversie 4234) | [docs/onsdb.md](docs/onsdb.md) | [ZIP](skills/onsdb.zip) |

## Installeren en beheren

De skills zijn als organisatieskill beschikbaar voor iedereen bij Odion. Een beheerder (Owner) uploadt de ZIP via [claude.ai/admin-settings/skills](https://claude.ai/admin-settings/skills).

In [docs/beheer.md](docs/beheer.md) staan de volledige stappen voor installeren, bijwerken, aanpassen en nieuwe skills maken.

## Privacy

Zet nooit persoonsgegevens van cliënten of medewerkers in een skill, ook niet als voorbeeld. Gebruik fictieve voorbeelddata.
