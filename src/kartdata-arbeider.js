// Bakgrunnstråd for kartdata: henter og leser kartrutene (eller et ferdig hentet svar fra OpenStreetMap-API-et) og regner ut
// steder, bygg, stier og gangnett med samme kode som appen (kartdata.js). Svaret sendes tilbake til appen i én melding.
import { TYPE_NOKKEL, lagRuteHenter, ruteDok, osmJsonTilDok, tolkKart } from "./kartdata.js";

const hent = lagRuteHenter();
self.onmessage = async e => {
  const { nr, jobb } = e.data;
  try {
    let svar = null;
    if (jobb.ruter) {
      const doc = await ruteDok(hent, jobb.ruter, jobb.avNett);
      if (doc) svar = tolkKart(doc, jobb.lat, jobb.lon, jobb.meter, jobb.lokal);
    } else svar = tolkKart(osmJsonTilDok(JSON.parse(jobb.tekst)), jobb.lat, jobb.lon, jobb.meter, jobb.lokal);
    // typeAv husker hvilken OSM-nøkkel ukjente typer kom fra (brukes til kategorien); appen får med det tråden har lært
    const v = svar && svar.veinett;   // tallrekkene i gangnettet flyttes (kopieres ikke)
    self.postMessage({ nr, svar, nokler: { ...TYPE_NOKKEL } }, v ? [v.xy.buffer, v.fra.buffer, v.til.buffer, v.len.buffer, v.inf.buffer] : []);
  } catch (err) { self.postMessage({ nr, feil: String((err && err.message) || err) }); }
};
