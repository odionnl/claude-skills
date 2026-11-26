# Skill: odion-huisstijl

Met deze skill maakt Claude websites, webapplicaties en andere digitale tools in de huisstijl van Odion.

- **Download:** [skills/odion-huisstijl.zip](../skills/odion-huisstijl.zip)
- **Gebruik:** Claude gebruikt de skill automatisch bij vragen als *"Maak een intranetpagina in de huisstijl van Odion"* of *"Bouw een dashboard in Odion-stijl"*.

## Wat zit erin?

De ZIP bevat één map met de naam van de skill. Die map staat bovenaan in de ZIP:

```
odion-huisstijl.zip
└── odion-huisstijl/
    ├── SKILL.md
    └── assets/
        ├── odion-logo.svg
        ├── odion-logo.png
        ├── Huisstijlkleuren Odion.PNG
        ├── ODION-huisstijl-inspiratieboek-4mrt2019 (1).pdf
        ├── vormelementen_odion-01.png … -36.png
        └── resized/          (vergrote versies van de vormelementen)
```

| Onderdeel | Inhoud |
|-----------|--------|
| `SKILL.md` | Instructies voor Claude: merkkleuren, typografie, logo, vormelementen, ontwerpregels, stijl van componenten en een HTML-template |
| `assets/odion-logo.*` | Het Odion-logo als SVG en PNG |
| `assets/vormelementen_odion-*.png` | De 36 vormelementen, het kenmerkende beeldsysteem van cirkels en bogen |
| `assets/*.pdf` | Het huisstijl-inspiratieboek (maart 2019) als bron |

## Hoe werkt de SKILL.md?

`SKILL.md` begint met een kop (frontmatter) met de naam en de beschrijving. Aan de hand van de beschrijving bepaalt Claude wanneer de skill gebruikt wordt:

```markdown
---
name: odion-huisstijl
description: Create websites, web applications, and digital tools using Odion's
  brand identity, visual style, and signature vormelementen (geometric design
  elements). Use this skill when building any web-based interface that should
  follow Odion's branding ...
---
```

Daaronder staan de instructies voor Claude.

## De huisstijl in het kort

**Kleuren**

| Kleur | Hex | Gebruik |
|-------|-----|---------|
| Paars | `#6A167A` | Primair: headers, navigatie, hoofdelementen |
| Rood | `#EA5045` | Accent: knoppen, highlights |
| Donkerrood | `#B33556` | Secundair: diepte en variatie |
| Geel | `#FFFF64` | Highlight: speelse accenten |
| Wit | `#FFFFFF` | Achtergrond: altijd als basis |

**Typografie:** Montserrat (Google Fonts), in de gewichten 400, 600 en 700.

**Vormelementen:** 36 vormen in acht groepen: volle cirkels, ringen, halve ringen, kwartbogen, halve cirkels, kwartcirkels en twee soorten samengestelde vormen. Claude tekent ze als SVG in de merkkleuren en gebruikt ze als decoratie, bijvoorbeeld in de hoeken van een pagina of naast een kop.

**Sfeer:** warm, vriendelijk, optimistisch en speels, met veel wit.

## Installeren

Zie [Een skill installeren als organisatieskill](beheer.md#een-skill-installeren-als-organisatieskill). Gebruik `odion-huisstijl.zip` als bestand en test daarna met:

> Maak een eenvoudige webpagina in de huisstijl van Odion.

## Bijwerken

Pas de skill aan wanneer de huisstijl verandert, bijvoorbeeld bij nieuwe kleuren, een nieuw logo of nieuwe vormelementen:

1. Pak de ZIP uit, pas `SKILL.md` en/of de bestanden in `assets/` aan en maak een nieuwe ZIP. Zie [Een skill aanpassen](beheer.md#een-skill-aanpassen).
2. Commit de nieuwe ZIP en werk de organisatieskill bij.
