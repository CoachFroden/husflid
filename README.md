# Samnanger husflidslag – Loddboktrekking

Enkel nettapp utan eksterne avhengnader. Opne `index.html`, eller publiser repoet som ei statisk nettside (til dømes Vercel).

- Før inn lodd per bok og tal på bøker. Alle bøker må ha same tal lodd, nummererte frå 1; alle lodda som er inkluderte, kan bli trekte.
- Trykk på syknappen for å trekkje ein vinnar. Kvart lodd har lik sjanse blant dei som står att. Eit lodd kan ikkje bli trekt to gonger i same trekning.
- Trykk på × ved eit lodd som ikkje er selt. Loddet blir merkt i lista, tel ikkje som vinnar og kan ikkje trekkjast på nytt. Trykk på angrepila dersom du merkte feil.
- Vinnarane og oppsettet blir lagra i nettlesaren. Bruk éi eining og éi fane under trekninga. Ny trekning slettar lista etter stadfesting.
- På iPhone: opne den publiserte appen i Safari, trykk Del, vel Legg til på Hjem-skjermen.
- Service worker støttar bruk utan nett etter fyrste fullstendige innlasting på HTTPS.

## Test

Køyr `node tests/draw.test.cjs` frå rotmappa til repoet. Testar alle lodd i ei lita trekning, duplikatvern, lagring, oppsett og nullstilling.
