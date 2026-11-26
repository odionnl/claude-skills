# CLAUDE.md

Deze repository bevat de Claude-skills van Odion (zorgorganisatie, gehandicaptenzorg). De skills worden als organisatieskill op claude.ai uitgerold.

## Structuur

- `skills/*.zip`: de skills, **alleen als ZIP**. Er staan geen uitgepakte skillmappen in de repo.
- `docs/<skill>.md`: documentatie per skill (wat hij doet, inhoud van de ZIP, testvraag, bijwerken, beperkingen).
- `docs/beheer.md`: installeren als organisatieskill, aanpassen en nieuwe skills maken.
- `template/SKILL.md`: startpunt voor een nieuwe skill.
- `README.md`: bewust kort (± 20 regels): uitleg, tabel met skills, link naar `docs/beheer.md`, privacyregel. Details horen in `docs/`, niet in de README.

## Een skill aanpassen

1. Pak de ZIP uit in de scratchpad, niet in de repo.
2. Pas de bestanden aan.
3. Maak de ZIP opnieuw met de skillmap bovenaan (`<skill>/SKILL.md`, niet `SKILL.md` in de root). `zip` is niet geïnstalleerd; gebruik Python `zipfile`.
4. Controleer met `unzip -l skills/<skill>.zip`.
5. Werk `docs/<skill>.md` bij, en de tabel in `README.md` als naam, beschrijving of versie verandert.

Bij een nieuwe skill: ZIP in `skills/`, documentatie in `docs/<skill>.md` (met `docs/odion-huisstijl.md` als voorbeeld) en een regel in de tabel in de README.

## onsdb bijwerken

Bij een nieuwe OnsDB-documentatie (`onsdb-XXXX.pdf` van Nedap):

```bash
python -I onsdb/scripts/extract_schema.py pad/naar/onsdb-XXXX.pdf
```

- `pdftotext` is beschikbaar. Het script gebruikt `-layout`-modus en schrijft `references/onsdb_schema.json` en `references/onsdb_changelog.txt`.
- Controleer of het aantal tabellen overeenkomt met de inhoudsopgave van de PDF. Slechts een handvol `lst_*`-tabellen mag zonder kolommen zijn.
- Vervang de PDF in `references/` en werk het versienummer bij in `SKILL.md`, `docs/onsdb.md` en `README.md`.

## Privacy (AVG)

- Lees nooit data uit een database: geen queries uitvoeren, geen `dbt show`. Alleen schema's en documentatie.
- Zet geen persoonsgegevens van cliënten of medewerkers in skills, documentatie of voorbeelden. Gebruik fictieve data.

## Schrijfstijl en git

- Documentatie is in het Nederlands, kort en voor collega's die geen ontwikkelaar hoeven te zijn.
- Werk direct op `main`, zonder worktrees. Commit en push alleen als daarom gevraagd wordt.
