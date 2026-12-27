# Keistad volleybalapp (proefversie)

**Proefversie, niet de officiële app van AVV Keistad.** Een kopie van een bestaande trainings- en wedstrijdapp, omgezet naar AVV Keistad (Amersfoort) om mee te proberen. De app staat niet in zoekmachines (`noindex`) en toont altijd de balk "Proefversie".

Statische webapp zonder bouwstap: open `index.html` via een webserver, of zet GitHub Pages aan op `main`.

## Wat van Keistad is

- `club-config.js`: alle clubgegevens op één plek (Nevobo-code, hallen, database). Laadt als eerste. Geeft alle opslag in de browser het voorvoegsel `ksd:`, omdat apps op hetzelfde webadres hun opslag delen.
- Programma, uitslagen, standen en live standen komen rechtstreeks uit de openbare gegevens van de Nevobo (code CKL7S2R).
- `historie-data.js`: eindstanden per seizoen, gemaakt met `node --use-env-proxy tools/historie.mjs` uit de Nevobo. Na elk seizoen in mei opnieuw draaien.
- Banner op Home: `CLUB.banner` in `club-config.js` met de bestanden in `img/`. De foto's komen van avvkeistad.nl (Heren 1: Melanie Barbie Fotografie). Gebruikt met akkoord van de club. Haal je een foto weg, dan verschijnt de eigen tekening.
- Beeld: `tools/beeld/maak.cjs` maakt de pictogrammen, de bal en de tekeningen. Het clublogo staat in `tools/beeld/logo.png` en in de kop van `index.html`; het is van AVV Keistad en wordt gebruikt met akkoord van de club.

## Database en Beheer

De app gebruikt een eigen, gratis Firebase-project (`keistad-volleybalapp`, Spark-plan, Firestore in `europe-west4`). `CLUB.fb` in `club-config.js` bevat de openbare gegevens daarvan; de beveiliging zit in `tools/firestore.rules`. Maak je `fb` leeg, dan belt de app geen enkele database.

- Er zijn twee beheerders met gelijke rechten. In `tools/firestore.rules` staan de plaatsaanduidingen `BEHEERDER_1` en `BEHEERDER_2`; de echte adressen staan alleen in de Firebase-console. **Zet de adressen nooit in deze repo.** Wijzig je de regels: plak het bestand in de console en vul daar de adressen weer in.
- Inloggen kan met Google of met e-mail en wachtwoord (adres eerst bevestigen). Daarna werkt Beheer via Meer of `#beheer`.
- `CLUB.vrij` in `club-config.js`: trainingen en Net-duik ook zonder inloggen. Op `false` zijn trainingen er alleen voor trainers.

## Wat nog niet werkt

Meldingen op de telefoon, mail vanuit de app, de AI-hulp bij oefeningen, de teamranglijst van Net-duik en de punten van de Club-Toto (die hebben een eigen taak op een server nodig). Goedgekeurde ideeën worden met de hand opgepakt.

## Vóór echt gebruik

Toestemming van AVV Keistad (naam, logo, foto's), de fotograaf en van de makers van de mini-oefeningen (VolleyWijzer, Nevobo).

## Controle

`node tools/controle.cjs` controleert de code en opent de app op telefoon en computer. Draait ook bij elke wijziging (`.github/workflows/controle.yml`).
