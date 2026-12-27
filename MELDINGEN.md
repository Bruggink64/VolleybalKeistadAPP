# Meldingen en taken aanzetten

De taken draaien gratis op GitHub (Actions). Zolang `vapid` in `club-config.js` leeg is of een geheim ontbreekt, versturen ze niets.
Zet een wachtwoord of geheime sleutel nooit in deze repo, in een bericht of in een schermafdruk.

## Eenmalig instellen

1. **Account voor de taken.** Firebase > Authentication > Users > Add user, met het adres `meldingen@keistad-volleybalapp.firebaseapp.com` (geen echte postbus) en een lang, nieuw wachtwoord uit je wachtwoordkluis.
2. **Sleutels voor meldingen.** Open `tools/sleutels.html` in de app en tik op Maak sleutels. Ze worden in je eigen browser gemaakt en nergens heen gestuurd.
3. **Twee geheimen op GitHub.** Settings > Secrets and variables > Actions > New repository secret:
   - `PUSH_WACHTWOORD`: het wachtwoord van stap 1
   - `PUSH_VAPID_PRIVATE`: de geheime sleutel van stap 2
4. **Openbare sleutel** van stap 2 in `club-config.js` bij `vapid`.
5. **Regels.** Plak `tools/firestore.rules` in de Firebase-console met de adressen van de beheerders en, op de plek van `PUSH_UID`, de User UID van het account van stap 1. Publiceer.
6. Zet `taken` in `club-config.js` op `true`. Test met Actions > Melding beheer en inzenders > Run workflow, met test op 1.

Maak de sleutels daarna niet opnieuw: dan moet iedereen zijn meldingen opnieuw aanzetten.

## De taken

| Taak | Wat |
| --- | --- |
| `push-beheer.yml` | ideeën en aanmeldingen voor beheerders, akkoord, prikbord, complimenten, Wie van ons? (tellen om 16:00), duel |
| `push-wedstrijd.yml` | avond voor een wedstrijd, clubnieuws op maandag, kans van je team |
| `push-opkomst.yml` | kom je naar de training? |
| `spel-teams.yml` | teamranglijst van Net-duik en punten van de Club-Toto |
| `live-verloop.yml` | puntenverloop van live wedstrijden, werkt zonder geheimen |

GitHub start geplande taken vaak uren te laat. Voor meldingen op tijd is er een gratis wekker bij Cloudflare: `tools/planner/README.md`.
