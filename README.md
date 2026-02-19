# Claude Skills

Een verzameling aangepaste skills voor gebruik van Claude Code binnen Odions.

## Wat zijn skills?

Skills breiden Claude Code uit met domeinspecifieke kennis, templates en instructies. Een skill is een map met daarin:

- `SKILL.md` — de skilldefinitie met een naam, beschrijving en instructies voor Claude
- `assets/` — templates en herbruikbare bestanden die Claude kan gebruiken
- `references/` — referentiemateriaal dat Claude kan raadplegen (richtlijnen, specificaties, documentatie)

Claude laadt geïnstalleerde skills automatisch en gebruikt ze wanneer ze relevant zijn voor de taak.

## Een skill installeren

### Via claude.ai (aanbevolen)

1. Pak de skillmap in als ZIP-bestand:
   ```bash
   cd skills && zip -r odion-brand.zip odion-brand/
   ```
2. Ga naar [claude.ai](https://claude.ai) → **Settings** → **Capabilities**
3. Scroll naar het onderdeel **Skills** en klik op **Upload skill**
4. Upload het ZIP-bestand
5. Zet de toggle aan om de skill te activeren

### Via Claude Code (terminal)

Kopieer de skillmap naar `~/.claude/skills/`:

```bash
cp -r skills/odion-brand ~/.claude/skills/
```

## Skills

| Skill | Beschrijving |
|-------|-------------|
| [odion-brand](skills/odion-brand/) | Maak websites en webapps in de huisstijl van Odion (kleuren, typografie, componenten) |

## Een skill maken

### Via claude.ai

1. Ga naar [claude.ai](https://claude.ai) → **Settings** → **Capabilities**
2. Zorg dat **Code execution** aanstaat
3. Scroll naar **Skills** en klik op **Add**
4. Kies een van de opties:
   - **Write skill instructions** — vul direct een naam, beschrijving en instructies in (snelste optie)
   - **Create with Claude** — Claude stelt vragen en bouwt de skill voor je
   - **Upload a skill** — upload een bestaand `.zip`- of `.skill`-bestand

### Via de terminal (voor dit project)

Kopieer de [template](template/) als startpunt en vul de `SKILL.md` in:

```bash
cp -r template skills/mijn-skill
```

Installeer de skill in Claude Code:

```bash
cp -r skills/mijn-skill ~/.claude/skills/
```
