# Fjernede kort

Kort som er tatt ut av spillet. De ligger her i tilfelle vi vil ha dem tilbake.

For å ta et kort inn igjen: legg det tilbake i `POWER_UP_CARDS` i `src/lib/cards.ts` med samme `id`.

| Kort       | Bunke   | Tekst                                                                                      | `id`               |
| ---------- | ------- | ------------------------------------------------------------------------------------------ | ------------------ |
| Duo        | Angrep  | To på laget ditt kaster samtidig. Begge ballene teller.                                    | `duo`              |
| Rekke      | Angrep  | Treffer du, fjerner du hele rekken koppen står i, på tvers av bordet.                      | `row`              |
| Lokket     | Forsvar | Legg et lokk eller en serviett over en av koppene dine. Første treff tar bare lokket.      | `lid`              |
| Målvakt    | Forsvar | Du får slå bort én ball med hånden.                                                        | `goalkeeper`       |
| Fargekast  | Kaos    | Si en farge og kast. Treffer du den fargen, fjerner du alle koppene i den fargen.          | `colors`           |
| Utfordre   | Kaos    | Velg én på det andre laget. Dere kaster annenhver ball til én treffer. Det treffet teller. | `challenge-leader` |
| Formasjon  | Kaos    | Flytt om på koppene dine. Alle må stå inntil en annen kopp.                                | `formation`        |
| Blindflytt | Kaos    | Motstanderen lukker øynene. Flytt én av koppene deres. Så kaster du.                       | `blind-move`       |
| Dukkefører | Kaos    | To på motstanderlaget kaster neste ball sammen. Én holder ballen, én styrer armen.         | `puppet`           |
| Kun farge  | Ulempe  | Velg en farge. Neste gang motstanderen kaster, teller bare treff i den fargen.             | `color-only`       |
| Elbilmerke | Ulempe  | Motstanderen må rope et elbilmerke før hvert kast neste gang. Ingen rop, ingen treff.      | `brand-shout`      |
