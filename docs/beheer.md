# Skills beheren

Hoe je skills uit deze repository installeert, bijwerkt, aanpast en nieuwe skills maakt. De namen van menu's in claude.ai kunnen iets afwijken als de interface verandert.

## Een skill installeren als organisatieskill

Een organisatieskill wordt één keer door een beheerder geüpload en is daarna beschikbaar voor iedereen in de Odion-organisatie. Je hebt hiervoor de rol **Owner** of **Primary Owner** in de Claude-organisatie nodig.

Hieronder staan de stappen, met odion-huisstijl als voorbeeld:

1. **Download de ZIP** uit deze repository: [skills/odion-huisstijl.zip](../skills/odion-huisstijl.zip).
2. Ga naar [claude.ai/admin-settings/skills](https://claude.ai/admin-settings/skills).
3. Controleer dat skills aanstaan voor de organisatie, en dat **Code execution and file creation** aanstaat onder **Admin settings** → **Capabilities**. Skills werken niet zonder deze optie.
4. Klik op **Upload skill** en kies `odion-huisstijl.zip`.
5. Controleer dat de skill in de lijst staat onder **Organization library**, met de juiste naam en beschrijving.
6. Stel via het **⋯**-menu → **Default access** in wie de skill krijgt. Kies **Installed by default** als de skill voor iedereen automatisch aan moet staan. In de lijst staat dan *Everyone · installed by default*.
7. Test de skill met de testvraag uit de documentatie van de skill.

### Een organisatieskill bijwerken

1. Pas de skill aan (zie [Een skill aanpassen](#een-skill-aanpassen)) en zet de nieuwe ZIP via een pull request op `main`.
2. Ga naar [claude.ai/admin-settings/skills](https://claude.ai/admin-settings/skills) en klik bij de skill op het **⋯**-menu.
3. Kies **Upload new version** en upload de nieuwe ZIP. Het versienummer in de lijst gaat dan omhoog (bijvoorbeeld van v1 naar v2).
4. Test de skill opnieuw.

![Het ⋯-menu van een organisatieskill op de beheerpagina](images/admin-skills-menu.png)

Andere handige opties in dit menu:

- **Version history**: eerdere versies bekijken
- **View files**: controleren welke bestanden er in de geüploade skill zitten
- **Copy link for members**: een link naar de skill delen met collega's
- **Remove from library**: de skill voor de hele organisatie verwijderen

## Een skill voor jezelf installeren

Wil je een skill eerst zelf testen voordat hij organisatiebreed wordt uitgerold:

- **claude.ai**: ga naar **Settings** → **Capabilities** → **Skills**, klik op **Upload skill** en kies de ZIP.
- **Claude Code**: pak de ZIP uit in `~/.claude/skills/`:
  ```bash
  unzip skills/odion-huisstijl.zip -d ~/.claude/skills/
  ```

Verwijder je persoonlijke kopie zodra de skill als organisatieskill beschikbaar is. Dan gebruik je niet per ongeluk een verouderde versie.

## Een skill aanpassen

1. Pak de ZIP uit:
   ```bash
   unzip skills/odion-huisstijl.zip -d werkmap/
   ```
2. Pas de bestanden in `werkmap/odion-huisstijl/` aan.
3. Pak de map weer in. De skillmap moet bovenaan in de ZIP staan, dus zip vanuit de bovenliggende map:
   ```bash
   cd werkmap && zip -r ../skills/odion-huisstijl.zip odion-huisstijl/
   ```
   Op Windows kan dat ook via de Verkenner: klik met de rechtermuisknop op de map `odion-huisstijl` → **Comprimeren naar ZIP-bestand**.

   Let op: claude.ai weigert een ZIP met mappen die meer dan 10 niveaus diep liggen. De skillmap zelf telt mee. Je krijgt dan de melding *Zip file contains path more than 10 folders deep*.
4. Commit de nieuwe ZIP op een eigen branch en open een pull request. Wijzigingen gaan nooit direct naar `main`.
5. Werk de organisatieskill bij zodra de pull request is samengevoegd.

Sommige skills hebben een eigen manier van bijwerken, zoals onsdb na een nieuwe OnsDB-versie. Zie daarvoor de documentatie van de skill.

## Een nieuwe skill maken

### Via claude.ai

1. Ga naar [claude.ai](https://claude.ai) → **Settings** → **Capabilities** → **Skills**.
2. Klik op **Add** en kies een van de opties:
   - **Write skill instructions**: vul direct een naam, beschrijving en instructies in (snelste optie)
   - **Create with Claude**: Claude stelt vragen en bouwt de skill voor je
   - **Upload a skill**: upload een bestaand `.zip`- of `.skill`-bestand

### Via deze repository

1. Kopieer de [template](../template/) als startpunt:
   ```bash
   cp -r template mijn-skill
   ```
2. Vul in `mijn-skill/SKILL.md` de `name` (gelijk aan de mapnaam), de `description` en de instructies in.
3. Voeg eventueel `assets/`, `references/` of `scripts/` toe.
4. Maak er een ZIP van en zet die in `skills/`:
   ```bash
   zip -r skills/mijn-skill.zip mijn-skill/
   ```
5. Schrijf de documentatie in `docs/mijn-skill.md`. Gebruik [odion-huisstijl.md](odion-huisstijl.md) als voorbeeld.
6. Voeg de skill toe aan de tabel in de [README](../README.md).
