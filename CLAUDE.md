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
3. Maak de ZIP opnieuw met de skillmap bovenaan (`<skill>/SKILL.md`, niet `SKILL.md` in de root). `zip` is niet geïnstalleerd; gebruik Python `zipfile`. Gebruik op Windows een `\\?\`-pad: de scratchpad plus diepe skillmappen komt boven 260 tekens.
4. Controleer met `unzip -l skills/<skill>.zip`. claude.ai weigert paden dieper dan 10 mappen (de skillmap telt mee): controleer met `unzip -Z1 skills/<skill>.zip | awk -F/ '{print NF-1}' | sort -n | tail -1`.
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

## odion-data-platform en odion-powerbi-rapporten

- De twee skills horen bij elkaar: odion-data-platform kent de marts (catalogus en conventies), odion-powerbi-rapporten bouwt de rapporten en verwijst voor marts naar odion-data-platform.
- odion-data-platform haalt bij gebruik zelf de nieuwste marts op van `main`. `references/marts-catalogus.md` is alleen een reservekopie. Ververs die met `scripts/genereer_marts_catalogus.py` op een verse clone (leest alleen YAML; PyYAML staat niet in de standaard-Python hier, gebruik een venv in de scratchpad).
- odion-powerbi-rapporten haalt bij gebruik zelf het sjabloon en de voorbeelden op uit de **besloten** repo odionnl/powerbi-rapporten. Pas script, specificaties, opmaakpatronen en huisstijl daar aan, niet hier. De map `sjabloon/` in de ZIP is alleen een reservekopie voor wie geen toegang heeft.
- Reservekopie verversen: verse `git clone --depth 1` van powerbi-rapporten in de scratchpad, `sjabloon/` in zijn geheel vervangen, `voorbeelden.md` weglaten en `VERSIE.txt` (commit en datum) opnieuw maken. Stappen: `docs/odion-powerbi-rapporten.md`. Wijzig de kopie niet met de hand.
- **Deze repo is openbaar.** Zet verder niets uit powerbi-rapporten in een skill of in de documentatie, en controleer een ververste kopie op servernamen, namen en andere interne informatie.
- odion-powerbi-rapporten is algemeen: zet geen rapportspecifieke inhoud in `SKILL.md`, `references/` of `assets/projectbestanden/`.
- Test `sjabloon/nieuw_rapport.py` in de scratchpad vanuit de uitgepakte ZIP met beide specificaties: sjabloon = 2 pagina's, 31 visuals, 3 tabellen; voorbeeld = 6 pagina's, 94 visuals, 8 tabellen. In beide projecten horen `CLAUDE.md`, `.gitignore` en `.claude/` te staan.
- Houd paden in de ZIP kort: de map waarin Claude Code een organisatieskill installeert is zelf al zo'n 175 tekens, en boven 260 kan Python op Windows een bestand niet openen. Zet er dus geen PBIP-project in.
- Zet nooit de servernaam van de database in een skill of in de documentatie. Gegenereerde projecten gebruiken de parameter `Server` met de waarde `<servernaam>`.

## Privacy (AVG)

- Lees nooit data uit een database: geen queries uitvoeren, geen `dbt show`. Alleen schema's en documentatie.
- Zet geen persoonsgegevens van cliënten of medewerkers in skills, documentatie of voorbeelden. Gebruik fictieve data.

## Schrijfstijl en git

- Documentatie is in het Nederlands, kort en voor collega's die geen ontwikkelaar hoeven te zijn.
- Werk op een eigen branch in deze map, zonder worktrees. Wijzigingen gaan via een pull request naar `main`.
- Push nooit direct naar `main`, ook niet als het account de branchregel op GitHub mag overslaan.
- Commit, push en een pull request openen of samenvoegen alleen als daarom gevraagd wordt.
