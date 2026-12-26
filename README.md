# Everlong v3: responsiv animasjonsprototype

Selvstendig, avhengighetsfri prototype med tre presentasjonsprofiler og én felles 14-sekunders fortelling. Godkjent kunstverk er låst som PNG 2048 x 1024 (2:1).

## Starte i VS Code + WSL2
1. Pakk ut til egen mappe (ikke overskriv v2).
2. `cd ~/projects/everlong-v3 && code .` (tilpass banen).
3. `python3 -m http.server 8000`
4. Åpne `http://localhost:8000`.

## Visningsmoduser
- **Liggende mobil:** Hele bildet som hovedkomposisjon, forsiktig kamerabevegelse og to lyspulser.
- **Stående mobil:** Filmatisk nærutsnitt som panorerer fra venstre gjennom første og andre høydepunkt, deretter overgang til hele kunstverket (med luft over og under).
- **PC:** Hele bildet, roligere zoom og samme fortellingsrytme.

## Felles tidslinje (14 sekunder)
0-3 s: mørke og antydning til kobbertråder; 3-7 s: første høydepunkt; 7-11 s: andre høydepunkt; 11-14 s: hele kunstverket avdekkes. Dette er en **første prototype**, ikke separat animasjon av individuelle kobbertråder. Lyspulsene er CSS-overlegg; det godkjente bildet endres aldri.

## Viktige rammer
- Begin starter animasjonen og forsøker valgfritt fullskjerm. iOS Safari kan avvise dette.
- Ingen lyd spilles automatisk. Spotify-lenken åpner et søk etter Foo Fighters Everlong, og kan senere erstattes av eksakt låtlenke.
- Replay starter kun animasjonen, ikke musikk.
- prefers-reduced-motion viser straks det endelige bildet.
- Test portrett og landskap på faktisk mobil; PC-emulering alene er ikke nok.
- Ikke slett gamle lokale prosjekter før denne er verifisert.
