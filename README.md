# Keistad volleybalapp (proefversie)

**Proefversie, niet de officiële app van AVV Keistad.** Een kopie van een bestaande trainings- en wedstrijdapp, omgezet naar AVV Keistad (Amersfoort) om mee te proberen. De app staat niet in zoekmachines (`noindex`) en toont altijd de balk "Proefversie".

Statische webapp zonder bouwstap: open `index.html` via een webserver, of zet GitHub Pages aan op `main`.

## Wat van Keistad is

- `club-config.js`: alle clubgegevens op één plek (Nevobo-code, hallen, database). Laadt als eerste. Geeft alle opslag in de browser het voorvoegsel `ksd:`, omdat apps op hetzelfde webadres hun opslag delen.
- Programma, uitslagen, standen en live standen komen rechtstreeks uit de openbare gegevens van de Nevobo (code CKL7S2R).
- `historie-data.js`: eindstanden per seizoen, gemaakt met `node --use-env-proxy tools/historie.mjs` uit de Nevobo. Na elk seizoen in mei opnieuw draaien.
- Banner op Home: `CLUB.banner` in `club-config.js` met de bestanden in `img/`. De foto's komen van avvkeistad.nl (Heren 1: Melanie Barbie Fotografie). **Pas openbaar maken met akkoord van de club, de fotograaf en de teams.** Haal je een foto weg, dan verschijnt de eigen tekening.
- Beeld: `tools/beeld/maak.cjs` maakt de pictogrammen, de bal en de tekeningen. Het clublogo staat in `tools/beeld/logo.png` en in de kop van `index.html`; het is van AVV Keistad en mag pas openbaar met akkoord van de club.

## Wat nog niet werkt

Zonder eigen Firebase-project staan inloggen, Beheer, ideeën sturen, meldingen, delen met een team en online ranglijsten uit. De app belt dan geen enkele database.

## Beheer aanzetten (twee beheerders met gelijke rechten)

1. Maak een **eigen** Firebase-project (gratis Spark-plan) met Firestore in `europe-west4`. Gebruik nooit een project van een andere app.
2. Zet bij Authentication aan: Google, E-mail/wachtwoord en Anoniem. Voeg het webadres van de app toe aan de toegestane domeinen.
3. Plak `tools/firestore.rules` in de console en vervang daar `BEHEERDER_1` en `BEHEERDER_2` door de twee e-mailadressen. **Zet de adressen nooit in deze repo.**
4. Schrijf eerst een volledige privacyverklaring (`PRIV` in `meer.js`), samen met de club.
5. Vul `fb` in `club-config.js`.

Een beheerder zonder Google-account maakt een account met e-mail en wachtwoord en bevestigt het adres met de link in de mail. Daarna werkt `#beheer` op dezelfde manier.

## Vóór echt gebruik

Toestemming van AVV Keistad (naam, logo, foto's), de fotograaf en van de makers van de mini-oefeningen (VolleyWijzer, Nevobo).

## Controle

`node tools/controle.cjs` controleert de code en opent de app op telefoon en computer. Draait ook bij elke wijziging (`.github/workflows/controle.yml`).
