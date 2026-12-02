# Rundt meg

Kartapp som viser steder, adresser, stier og Wikipedia rundt deg.

## Slik henger det sammen

- `index.html` – selve appen (én fil). Endres her på grenen **main**.
- `verktoy/bygg_ruter.py` – lager kartruter av Norge-kartet fra OpenStreetMap (Geofabrik).
- `.github/workflows/kartdata.yml` – jobben som
  1. hver mandag natt laster ned Norge-kartet, lager rutene og lagrer dem som utgivelsen «kartdata», og
  2. hver gang appen endres, legger appen + siste ruter på grenen **publisert**.
- Cloudflare legger ut grenen **publisert** på https://rundt-meg.st-gjengaar.workers.dev

Rutene er små, kompakte JSON-filer (gzippet) i et kvadtre; tette områder har små ruter, glisne områder store.
Appen henter rutene rundt deg i stedet for å spørre OpenStreetMap-API-et. Finnes ikke rutene, brukes API-et som reserve.

Kartdata: © OpenStreetMap-bidragsytere, lisens ODbL.
