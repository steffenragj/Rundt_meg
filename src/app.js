  // verktøyene menyen styrer (mørk modus, karttype, helt kart, fotspor, linjal, lagret, språk, uten nett): knappene er ikke på siden,
  // de tas ut her og brukes bare som brytere – menyen trykker på dem og leser tilstanden (tittel, På/Av, ikon) fra dem
  const VK = {};
  for (const id of ["fotsporKnapp", "morkKnapp", "kartKnapp", "heltKartKnapp", "linjalKnapp", "huskKnapp", "sprakKnapp"]) { const b = document.getElementById(id); if (b) { VK[id] = b; b.remove(); } }
  window.VK = VK;
{
  // ---- Språk: NO (norsk tekst og norsk Wikipedia) eller EN (engelsk tekst og engelsk Wikipedia). Knappen i verktøylinjen bytter og laster appen på nytt. ----
  var SPRAK = localStorage.getItem("rundt-meg-sprak") === "en" ? "en" : "no";
  var EN = SPRAK === "en";
  document.documentElement.lang = EN ? "en" : "no";
  // EN: all synlig tekst oversettes der den vises (selve dataene og logikken er uendret)
  var I18N_EKSAKT = new Map(), I18N_RE = null, I18N_ORD = new Map();
  function i18nStart() {
    if (!EN) return;
    const E = {
      // kategorier og grupper
      "Adresse": "Address", "Apotek": "Pharmacy", "Automat": "Vending machine", "Badeplass": "Swimming spot", "Bakeri": "Bakery", "Bank": "Bank", "Bar og pub": "Bar and pub", "Barnehage": "Kindergarten", "Bensinstasjon": "Petrol station", "Bibliotek": "Library", "Bil": "Car", "Billettsalg": "Tickets", "Blomster": "Flowers", "Brannstasjon": "Fire station", "Bruktbutikk": "Second-hand shop", "Butikk": "Shop", "Butikker": "Shops", "Byggevare": "Hardware", "Båthavn": "Marina", "Bøker": "Books", "Dagligvare": "Groceries", "Diverse": "Miscellaneous", "Kultur": "Culture", "Historie": "History", "Bilder": "Photos",  "Varde": "Cairn", "Brønn": "Well", "Ur": "Scree", "Skar": "Pass", "Torg": "Square", "Parsellhage": "Allotment", "Skiløype": "Ski trail", "Drikkevann": "Drinking water", "Dyr": "Pets", "Elektronikk": "Electronics", "Fjelltopp": "Summit", "Fontene": "Fountain", "Foss": "Waterfall", "Frisør": "Hairdresser", "Fritid og natur": "Leisure and nature", "Offentlig": "Public", "Tjenester": "Services", "Gave": "Gifts", "Gjenvinning": "Recycling", "Godteri": "Sweets", "Gravplass": "Cemetery", "Grillplass": "Barbecue spot", "Gudshus": "Place of worship", "Helse": "Health", "Hjertestarter": "Defibrillator", "Hurtigmat": "Fast food", "Håndverk": "Crafts", "Idrett": "Sports", "Informasjon": "Information", "Iskrem": "Ice cream", "Kafé": "Café", "Kilde": "Spring", "Kino": "Cinema", "Kiosk": "Kiosk", "Kjøpesenter": "Shopping centre", "Klær": "Clothes", "Kollektiv": "Public transport", "Kontor": "Office", "Kulturminne": "Heritage site", "Kunst": "Art", "Lading": "Charging", "Lekeplass": "Playground", "Leker": "Toys", "Leskur": "Shelter", "Mat": "Food", "Mat og drikke": "Food and drink", "Minibank": "ATM", "Minnesmerke": "Memorial", "Museum": "Museum", "Møbler": "Furniture", "Natur": "Nature", "Optiker": "Optician", "Overnatting": "Accommodation", "Parfymeri": "Perfumery", "Park": "Park", "Parkering": "Parking", "Politi": "Police", "Post": "Post", "Rasteplass": "Rest area", "Reisebyrå": "Travel agency", "Rens": "Dry cleaning", "Restaurant": "Restaurant", "Rådhus": "Town hall", "Samfunn": "Public services", "Service": "Services", "Severdighet": "Attraction", "Skole": "School", "Smykker": "Jewellery", "Sport": "Sports", "Stedsnavn": "Place name", "Sti": "Path", "Svømmehall": "Swimming pool", "Sykkel": "Bicycle", "Teater": "Theatre", "Toalett": "Toilet", "Transport": "Transport", "Trening": "Fitness", "Utsikt": "Viewpoint", "Vinmonopol": "Liquor store", "Annet": "Other", "Wikipedia": "Wikipedia",
      // faner, knapper og titler
      "Steder": "Places", "Adresser": "Addresses", "Tog": "Train", "T-bane": "Metro", "Bybane/trikk": "Light rail/tram", "Ferje": "Ferry", "Taubane": "Cable car", "Sykkel og sparkesykkel": "Bike and scooter", "Bysykkel": "City bike", "Sparkesykkel": "E-scooter", "Sykkelverksted": "Bike repair", "Sykkelbutikk": "Bike shop", "Bil og MC": "Car and motorbike", "MC-parkering": "Motorbike parking", "Parkeringsautomat": "Parking meter", "Billettautomat": "Ticket machine", "HC-parkering": "Disabled parking", "Bilutleie": "Car rental", "Bildeling": "Car sharing", "Bilvask": "Car wash", "Bilverksted": "Car repair", "Bomstasjon": "Toll station", "Veirasteplass": "Rest area", "Båt og fly": "Boat and air", "Brygge": "Pier", "Slipp": "Slipway", "Flyplass": "Airport", "Helikopterplass": "Helipad", "Til fots": "On foot", "Fotgjengerfelt": "Crossing", "Lyskryss": "Traffic lights", "Heis": "Lift", "Trapp": "Stairs", "Gangbru": "Footbridge", "Undergang": "Underpass", "Bru": "Bridge", "Tunnel": "Tunnel", "Nødhjelp": "Emergency", "Brannhydrant": "Fire hydrant", "Nødtelefon": "Emergency phone", "Livbøye": "Life ring", "Benk": "Bench", "Utsiktstårn": "Observation tower", "Fyr": "Lighthouse", "Stier": "Paths", "Les": "Read", "Treff": "Hits", "Søk": "Search", "Lagret": "Saved", "Linjal": "Ruler", "Fotspor": "Footprints", "Fullskjerm": "Full screen", "Avslutt fullskjerm": "Exit full screen", "Mørk modus": "Dark mode", "Lys modus": "Light mode", "Visningsmodus": "Map style", "Karttype": "Map type", "Min posisjon": "My location", "Navn, type eller adresse": "Name, type or address", "søk": "search", "Zoom inn": "Zoom in", "Zoom ut": "Zoom out", "Lukk": "Close", "Fjern": "Remove", "Prøv igjen": "Try again", "Vis mer": "Show more", "Vis mindre": "Show less", "Les hele artikkelen": "Read the full article", "Vis bare innledningen": "Show only the introduction", "Les på Wikipedia": "Read on Wikipedia", "Åpne på Wikipedia": "Open on Wikipedia", "← Tilbake": "← Back", "Lagre min posisjon": "Save my location", "Lagret posisjon": "Saved location", "Mine posisjoner": "My locations", "Turer": "Trips", "● Start tur": "● Start trip", "■ Stopp tur": "■ Stop trip", "Slett turen": "Delete the trip", "Opptaket er i gang.": "Recording.", "Trykk «Start tur» for å ta opp en tur.": "Press «Start trip» to record a trip.", "Ingen turer ennå. Turen logges mens appen er åpen.": "No trips yet. Trips are logged while the app is open.", "Start/stopp selv": "Start/stop manually", "Automatisk": "Automatic", "Fest zoom på meg": "Keep zoom on me", "Vis gjeldende": "Show current", "Vis hele ruten": "Show the whole route", "Vis veibeskrivelse": "Show directions", "Skjul veibeskrivelse": "Hide directions", "Gå hele stien": "Walk the whole path", "Skjul turen langs stien": "Hide the walk along the path", "Gå": "Walk", "Standard": "Standard", "Detaljert": "Detailed", "Tur": "Hiking", "By": "City", "3D": "3D", "Av": "Off", "Terrengrute": "Terrain route", "Helt kart": "Full map", "Raskest": "Fastest", "Slakest": "Gentlest", "Unngå": "Avoid", "Vann": "Water", "Stup": "Cliffs", "Myr": "Bog", 
      "TEST · dra jeg-ikonet": "TEST · drag the me icon", "Dra jeg-ikonet for å flytte posisjonen": "Drag the me icon to move the position", "Ingen nett – data kan være gamle": "No connection – data may be old", "Appen er ikke tilgjengelig i denne farten.": "The app is not available at this speed.",
      "Fikk ikke hentet artikkelen.": "Could not fetch the article.", "Fikk ikke hentet artikkelen nå. Bruk «Åpne på Wikipedia» øverst.": "Could not fetch the article. Use «Open on Wikipedia» at the top.", "Klarte ikke å hente steder.": "Could not fetch places.", "Fikk ikke hentet steder.": "Could not fetch places.", "Søket feilet.": "The search failed.", "Søkeresultat": "Search result", "Finn posisjonen din først.": "Find your location first.", "Nettleseren støtter ikke posisjon.": "The browser does not support location.", "ingen GPS-signal": "no GPS signal", "siste kjente posisjon.": "last known position.", "et sted i Bergen.": "a place in Bergen.",
      "Neste avganger": "Next departures", "Ingen avganger funnet.": "No departures found.", "Fikk ikke hentet sanntid fra Entur.": "Could not fetch real-time data from Entur.", "Fant ikke stoppestedet hos Entur.": "Could not find the stop at Entur.", "Avviksmelding": "Service alert", "Fikk ikke hentet data fra Bergen Bysykkel.": "Could not fetch data from Bergen Bysykkel.", "Dette er ikke en Bergen Bysykkel-stasjon.": "This is not a Bergen Bysykkel station.", "Stasjonen er stengt nå.": "The station is closed now.", "ledige sykler": "bikes available", "ledige låser": "free docks", 
      "Åpningstider": "Opening hours", "I dag": "Today", "Operatør": "Operator", "Også kalt": "Also known as", "Tidligere navn": "Former name", "Sist endret i kartet": "Last edited on the map", "Sist kontrollert": "Last checked", "Om tilgjengelighet": "Accessibility", "Høyde": "Elevation", "Stigning": "Climb", "Fall": "Descent", "Bratteste stigning": "Steepest climb", "Ingen høydedata": "No elevation data", "Avstand nå": "Distance now", "Fredet bygning": "Listed building", "Fredet kulturminne": "Protected heritage site", "Vernet objekt": "Protected object", "Automatisk fredet": "Automatically protected", "Midlertidig fredet": "Temporarily protected", "Områdefredet": "Area protected", "Vedtaksfredet": "Protected by decision", "Forskriftsfredet": "Protected by regulation", "Kulturminner": "Heritage sites", "Har Wikipedia-artikkel": "Has a Wikipedia article", "Gata har Wikipedia-artikkel": "The street has a Wikipedia article", "Merket sti": "Marked trail", "Ingen synlig sti": "No visible path", "Del av turrute": "Part of a hiking route", "Sti eller turvei": "Path or footway", "Ukjent underlag": "Unknown surface", "Uten fast dekke": "Unpaved", "Fast dekke": "Paved", "Starter ved": "Starts at", "Langs veien": "Along the road", "Ved veien": "By the road", "Kryss veien": "Cross the road", "Kryss veien i fotgjengerfeltet": "Cross at the pedestrian crossing", "Fortsett rett fram": "Continue straight ahead", "Mørketid": "Polar night", "Ikke tillatt": "Not allowed", "ikke tillatt": "not allowed", "Tillatt": "Allowed", "Åpen for alle": "Open to all", "Kun kunder": "Customers only", "Kun beboere": "Residents only", "Kun til mål": "Destination only", "Med tillatelse": "With permit", "Privat": "Private", "Ja": "Yes", "Nei": "No", "Delvis": "Partly", "Turvei": "Footway", "Traktorvei": "Track", "Enkel": "Easy", "Middels": "Moderate", "Krevende": "Demanding", "Krevende alpin": "Demanding alpine", "Svært krevende alpin": "Very demanding alpine", "Utmerket": "Excellent", "God": "Good", "Dårlig": "Poor", "Svært dårlig": "Very poor", "Kilde: OpenStreetMap": "Source: OpenStreetMap", "Høydekurver ©": "Contours ©", "Data from": "Data from", "Kart": "Map", "Bydel": "District", "Tettsted": "Town", "Bygd": "Village", "Grend": "Hamlet", "Strøk": "Neighbourhood", "Område": "Area", "Øy": "Island",
      "Lengde": "Length", "Vanskelighetsgrad": "Difficulty", "Underlag": "Surface", "Belysning": "Lighting", "Hest": "Horse", "Merking": "Waymarking", "Nettside": "Website", "Telefon": "Phone", "Synlighet": "Visibility", "Kobler sammen": "Connects", "Antall": "Count", "Koordinater": "Coordinates", "Navn": "Name", "Artikkel": "Article", "Type": "Type", "Status": "Status", "Alpin": "Alpine", "Sted": "Place", "Ved": "Near", "Rullestol": "Wheelchair", "Uteservering": "Outdoor seating", "Avgift": "Fee", "Merke": "Brand", "Selger": "Sells", "Plasser": "Capacity", "Internett": "Internet", "Avgangstavle": "Departure board"
    };
    for (const k in E) I18N_EKSAKT.set(k, E[k]);
    // ord og uttrykk inne i lengre tekster (lengste først)
    const O = {
      "trykk på en rad for å vise den": "tap a row to show it", "Fant ingen": "Found no", "Fikk ikke hentet steder innen": "Could not fetch places within", "Få steder her – utvider til": "Few places here – expanding to", "I fart – henter innen": "Moving – fetching within", "– viser innen": "– showing within", "fikk ikke utvidet til": "could not expand to", "fikk ikke hentet steder foran": "could not fetch places ahead", "Posisjon er blokkert i nettleseren. Viser": "Location is blocked in the browser. Showing", "Posisjon ikke tillatt. Viser": "Location not allowed. Showing", "Søker etter": "Searching for", "ikke funnet": "not found", "sammenslåtte punkter": "merged points", "Vis": "Show", "til": "to", "henter": "fetching", "hentet kl.": "fetched at", "Oppdatert": "Updated", "Retning": "Heading", "Soloppgang": "Sunrise", "Solnedgang": "Sunset", "Radius": "Radius", "Ramme": "Frame", "Posisjon": "Location", "nå": "now", "kl.": "at", "Åpen nå · døgnåpent": "Open now · 24/7", "Åpen nå · stenger kl.": "Open now · closes at", "Stengt · åpner": "Closed · opens", "i morgen kl.": "tomorrow at", "døgnåpent": "24/7", "Pågår": "In progress", "Tur som pågår": "Trip in progress", "Fjern fra Lagret": "Remove from Saved", "Lagre": "Save", "min å gå hit": "min walk", "min å gå": "min walk", "m unna i luftlinje": "m away in a straight line", "Du er fremme ved": "You have arrived at", "Du er ved den andre enden av": "You are at the other end of", "fra enden nærmest deg": "from the end nearest you", "og følg ruten i": "and follow the route on", "og kryss veien i fotgjengerfeltet": "and cross at the pedestrian crossing", "Gå rett mot": "Walk straight towards", "Gå mot": "Walk towards", "Ta skarpt til": "Turn sharply", "Ta til": "Turn", "høyre": "right", "venstre": "left", "Følg": "Follow", "Hold": "Keep", "videre": "on", "og straks": "and then", "herfra": "from here", "her du står": "where you stand", "fra deg": "from you", "Ca.": "About", "min siden": "min ago", "mnd. siden": "months ago", "år siden": "years ago", "nærmest": "nearest", "nærmeste": "nearest",
      "steder": "places", "sted": "place", "adresser": "addresses", "adresse": "address", "stier": "paths", "sti": "path", "stibiter": "path segments", "stibit": "path segment", "treff": "hits", "artikler": "articles", "artikkel": "article", "innen": "within", "ved": "near", "fra": "from", "langs": "along", "ut til": "out to", "og": "and", "av": "of", "uten navn": "unnamed", "ukjent sted": "unknown place", "flyttet": "moved", "(uten navn)": "(unnamed)", "flest": "most", "mest": "most", "nær": "near", "ennå": "yet", "bygget": "built", "moh.": "m a.s.l.",
      "nord": "north", "nordøst": "northeast", "øst": "east", "sørøst": "southeast", "sør": "south", "sørvest": "southwest", "vest": "west", "nordvest": "northwest",
      "mandag": "Monday", "tirsdag": "Tuesday", "onsdag": "Wednesday", "torsdag": "Thursday", "fredag": "Friday", "lørdag": "Saturday", "søndag": "Sunday", "man": "Mon", "tir": "Tue", "ons": "Wed", "tor": "Thu", "fre": "Fri", "lør": "Sat", "søn": "Sun",
      "kun kunder": "customers only", "kun beboere": "residents only", "med tillatelse": "with permit", "privat": "private", "kontant": "cash", "kort": "card", "kontaktløs": "contactless", "fast dekke": "paved", "grus": "gravel", "asfalt": "asphalt", "betong": "concrete", "uten fast dekke": "unpaved", "ukjent underlag": "unknown surface", "delvis": "partly", "gammel": "old", "sjekket": "checked"
    };
    for (const k in O) I18N_ORD.set(k, O[k]);
    // kategorier, grupper og fanenavn kan stå med antall etter seg, f.eks. «Helse (1)» eller «Steder (6)»
    for (const k of ["Steder", "Adresser", "Transport", "Stier", "Les", "Treff", "Kultur", "Historie", "Tur", "Diverse", "Annet", "Lagret", "Turer"]) I18N_ORD.set(k, E[k] || k);
    i18nKat = hoved => { for (const [g, kats] of hoved) { I18N_ORD.set(g, E[g] || g); for (const k of kats) if (E[k]) I18N_ORD.set(k, E[k]); } };
    i18nRe();
  }
  var i18nKat = () => {};
  function i18nRe() {
    if (!EN) return;
    const flukt = t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    I18N_RE = new RegExp("(?<![\\p{L}\\d])(" + [...I18N_ORD.keys()].sort((a, b) => b.length - a.length).map(flukt).join("|") + ")(?![\\p{L}])", "gu");
  }
  // oppslagstabeller fra OSM-nøkler (engelsk) til norsk: i EN brukes nøkkelen som engelsk tekst
  function i18nFraNokler(...tabeller) {
    if (!EN) return;
    const pen = k => { const t = String(k).split(":").pop().replace(/[_-]+/g, " ").trim(); return t.charAt(0).toUpperCase() + t.slice(1); };
    for (const tab of tabeller) for (const [k, v] of Object.entries(tab || {})) {
      if (typeof v === "string") { if (!I18N_EKSAKT.has(v)) I18N_EKSAKT.set(v, pen(k)); }
      else if (v && typeof v === "object" && !Array.isArray(v)) i18nFraNokler(v);
    }
  }
  function i18nTekst(t) {
    if (!EN || !t || !/[A-Za-zÆØÅæøå]/.test(t)) return t;
    const r = t.trim();
    if (I18N_EKSAKT.has(r)) return t.replace(r, I18N_EKSAKT.get(r));
    const vm = r.match(/^Vis (\d+) til$/); if (vm) return t.replace(r, "Show " + vm[1] + " more");
    return t.replace(I18N_RE, m => I18N_ORD.get(m));
  }
  var i18nFerdig = new WeakMap();
  function i18nNode(n) {
    if (n.nodeType === 3) {
      if (i18nFerdig.get(n) === n.data) return;
      const p = n.parentElement; if (!p || p.closest(".leserInnhold, script, style, textarea, .maplibregl-canvas-container")) return;
      const ny = i18nTekst(n.data); if (ny !== n.data) n.data = ny; i18nFerdig.set(n, n.data); return;
    }
    if (n.nodeType !== 1 || n.closest(".leserInnhold, script, style")) return;
    i18nAttr(n);
    for (const c of n.childNodes) i18nNode(c);
  }
  function i18nAttr(n) {
    if (n.nodeType !== 1) return;
    for (const a of ["title", "aria-label", "placeholder"]) { const v = n.getAttribute(a); if (v) { const ny = i18nTekst(v); if (ny !== v) n.setAttribute(a, ny); } }
  }
  function i18nObserver() {
    if (!EN) return;
    i18nNode(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === "childList") m.addedNodes.forEach(i18nNode); else if (m.type === "characterData") i18nNode(m.target); else i18nAttr(m.target); } })
      .observe(document.body, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ["title", "aria-label", "placeholder"] });
  }
  i18nStart();
  {
    const k = VK.sprakKnapp;
    // knappen viser språket du bytter til
    k.textContent = EN ? "NO" : "EN"; k.title = EN ? "Bytt til norsk" : "Switch to English";
    k.addEventListener("click", () => { try { localStorage.setItem("rundt-meg-sprak", EN ? "no" : "en"); } catch (e) {} location.reload(); });
  }
  // ?-knappen i statuslinjen viser og skjuler kildene
  document.getElementById("kildeKnapp").addEventListener("click", () => {
    const k = document.getElementById("kilder"), b = document.getElementById("kildeKnapp");
    k.hidden = !k.hidden; b.classList.toggle("paa", !k.hidden); document.body.classList.toggle("kilderApen", !k.hidden); b.setAttribute("aria-expanded", String(!k.hidden));
  });
  let HALF = 100;
  // høyreklikk (nettleserens egen meny) er slått av i appen; i tekstfelt virker det fortsatt (lim inn, stavekontroll)
  document.addEventListener("contextmenu", e => { if (!e.target.closest || !e.target.closest("input, textarea, [contenteditable]")) e.preventDefault(); });
  // service worker (sw.js): appen starter uten nett, og nedlastede områder («Uten nett» i menyen) brukes før nettet
  try { if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {}
  // «Husk områder» (stedsdata lagret i nettleseren) er fjernet: den ble bare brukt uten nett, og skrev mye data ved hver henting.
  // Det som allerede er lagret på telefonen, slettes ved oppstart, så plassen frigjøres (koster ingenting når det ikke finnes).
  try { for (const s of ["", "-en"]) indexedDB.deleteDatabase("rundt-meg-omrader" + s); } catch (e) {}
  // Over ca. 200 km/t sperres appen: all henting stopper (også kartfliser) til farten går ned igjen
  let sperret = false;
  const ekteFetch = window.fetch.bind(window);
  // tilkoblingsfeil huskes per tjeneste og vises som rød brikke i statusmenyen til tjenesten svarer igjen (eller etter 3 min)
  const nettFeil = new Map();
  const NETT_NAVN = [[/openstreetmap\.org/, "OpenStreetMap"], [/overpass|kumi\.systems|private\.coffee|maps\.mail\.ru/, "Overpass"], [/entur\.io/, "Entur"], [/api\.met\.no/, "Yr"], [/wikipedia\.org|wikimedia\.org|wikidata\.org/, "Wikipedia"], [/api\.ra\.no/, "Kulturminner"], [/geonorge\.no|kartverket/, "Kartverket"], [/gbfs|urbansharing|bysykkel/, "Bysykkel"]];
  function nettNavn(u) { for (const [r, n] of NETT_NAVN) if (r.test(u)) return n; try { const v = new URL(u).hostname; return v && v !== location.hostname ? v : null; } catch (e) { return null; } }
  // andre feil (feil i appen, kart, kilder som svarer med feil): vises som egne røde rader i status, i 10 minutter
  const appFeil = new Map();
  function appFeilSett(hva) {
    if (!hva) return;
    hva = String(hva).slice(0, 160);
    if (!appFeil.has(hva)) logg(hva, true);
    appFeil.set(hva, Date.now());
    try { nettFeilVis(); } catch (e) {}
  }
  function appFeilListe() { const naa = Date.now(); for (const [h, t] of appFeil) if (naa - t > 600000) appFeil.delete(h); return [...appFeil.keys()]; }
  window.appFeilListe = appFeilListe;
  // forventede avbrudd (ny posisjon, frist, pause hos Overpass) er ikke feil
  const forventet = e => !e || e.name === "AbortError" || /^(sperret|overpass-pause)$/.test(e.message || "");
  addEventListener("error", e => { if (e.message) appFeilSett("Feil i appen: " + e.message); });
  addEventListener("unhandledrejection", e => { const r = e.reason; if (!forventet(r) && !(r instanceof TypeError)) appFeilSett("Feil i appen: " + ((r && r.message) || r)); });
  // ===== LOGG (vises i status): hva appen gjør – posisjon, radius, antall, hver henting fra nettet (svar og tid) og feil. Høyst 400 linjer. =====
  const LOGG = [];
  const LOGG_KL = new Intl.DateTimeFormat("no", { hour: "2-digit", minute: "2-digit", second: "2-digit" });   // lages én gang (toLocaleTimeString per linje var tregt)
  function logg(tekst, feil) {
    const kl = LOGG_KL.format(new Date());
    LOGG.push({ kl, tekst: String(tekst).slice(0, 240), feil: !!feil });
    if (LOGG.length > 400) LOGG.splice(0, LOGG.length - 400);
    if (window.loggVis) try { window.loggVis("logg"); } catch (e) {}
  }
  window.logg = logg; window.loggListe = () => LOGG;
  // ===== SYSTEMLOGG (vises i status): bare det som ser unormalt ut. Samme melding skrives høyst hvert 30. sekund.
  // Hakking (siden låst over 200 ms), endringer i siden som aldri stopper (slik løkkene i Lagret og statuslyset var), endringsstorm,
  // samme adresse hentet mange ganger på kort tid, og minne som vokser (Chrome/Edge). Den ser virkningen, ikke selve koden. =====
  const SYSLOGG = [], sysSist = new Map();
  function syslogg(nokkel, tekst, feil) {
    const t = Date.now(); if (t - (sysSist.get(nokkel) || 0) < 30000) return; sysSist.set(nokkel, t);
    const kl = new Date().toLocaleTimeString("no", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    SYSLOGG.push({ kl, tekst: String(tekst).slice(0, 240), feil: !!feil });
    if (SYSLOGG.length > 400) SYSLOGG.splice(0, SYSLOGG.length - 400);
    if (window.loggVis) try { window.loggVis("sys"); } catch (e) {}
  }
  window.syslogg = syslogg; window.sysLoggListe = () => SYSLOGG;
  // navn på et element i loggen: nærmeste id, ellers første klasse
  const elNavn = n => { let e = n && (n.nodeType === 1 ? n : n.parentElement); while (e && e !== document.body && !e.id) e = e.parentElement; const x = n && (n.nodeType === 1 ? n : n.parentElement);
    return (e && e.id ? "#" + e.id : "") + (x && x !== e && typeof x.className === "string" && x.className.trim() ? " ." + x.className.trim().split(/\s+/)[0] : "") || (x ? x.tagName.toLowerCase() : "?"); };
  // hakking
  try {
    if (PerformanceObserver.supportedEntryTypes && PerformanceObserver.supportedEntryTypes.includes("longtask"))
      new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.duration >= 200) syslogg("hakk" + Math.floor(e.duration / 500), "Hakk " + Math.round(e.duration) + " ms (siden var låst)", e.duration >= 1000); }).observe({ type: "longtask", buffered: true });
    else { let sist = 0; const f = t => { if (sist && document.visibilityState === "visible" && t - sist >= 300) syslogg("hakk" + Math.floor((t - sist) / 500), "Hakk " + Math.round(t - sist) + " ms (siden var låst)", t - sist >= 1000); sist = t; requestAnimationFrame(f); }; requestAnimationFrame(f); }
  } catch (e) {}
  // endringer i siden: teller per element hvert sekund (kartet og markørene på kartet regnes ikke med)
  { const per = new Map(); let sum = 0; const lenge = new Map();
    const mo = new MutationObserver(ms => { for (const m of ms) { const t = m.target; if (t.closest && t.closest("#kart, .maplibregl-marker, .loggBoks")) continue; if (t.parentElement && t.parentElement.closest && t.parentElement.closest(".loggBoks")) continue; sum++; const n = elNavn(t); per.set(n, (per.get(n) || 0) + 1); } });
    const start = () => { try { mo.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true }); } catch (e) {} };
    if (document.body) start(); else addEventListener("DOMContentLoaded", start);
    setInterval(() => {
      if (sum >= 3000) { const topp = [...per].sort((a, b) => b[1] - a[1])[0]; syslogg("storm", "Endringsstorm: " + sum.toLocaleString("no") + " endringer/s, mest i " + (topp ? topp[0] + " (" + topp[1].toLocaleString("no") + ")" : "?"), true); }
      // samme element endret minst 20 ganger i sekundet i 10 sekunder: trolig en løkke
      for (const [n, a] of per) { if (a >= 20) { const k = (lenge.get(n) || 0) + 1; lenge.set(n, k); if (k === 10 || k % 60 === 0) syslogg("løkke " + n, "Endres hele tiden: " + n + " – " + a + " ganger/s i " + k + " s (mulig løkke)", true); } }
      for (const n of [...lenge.keys()]) if (!(per.get(n) >= 20)) lenge.delete(n);
      per.clear(); sum = 0;
    }, 1000); }
  // minne (bare Chrome/Edge): skriver når bruken har vokst over 50 MB på 5 minutter
  { const mål = []; setInterval(() => { const m = performance.memory; if (!m) return; const t = Date.now(); mål.push([t, m.usedJSHeapSize]); while (mål.length && t - mål[0][0] > 300000) mål.shift();
      const v = m.usedJSHeapSize - mål[0][1]; if (v > 50e6) syslogg("minne", "Minne " + Math.round(m.usedJSHeapSize / 1e6) + " MB (+" + Math.round(v / 1e6) + " MB på " + Math.round((t - mål[0][0]) / 60000) + " min)", true); }, 30000); }
  logg("Appen startet (" + (navigator.onLine === false ? "uten nett" : "på nett") + ", " + innerWidth + "×" + innerHeight + ")");
  const sekTekst = ms => (ms / 1000).toFixed(1).replace(".", EN ? "." : ",") + " s";
  // kartfliser (bilder og vektorfliser) logges ikke: det er hundrevis av dem
  const ER_FLIS = /\/\d+\/\d+\/\d+(@\dx)?\.(png|jpe?g|webp|pbf|mvt)(\?|$)|elevation-tiles|tile\.openstreetmap|tiles\.openfreemap/;
  const kortUrl = u => { try { const x = new URL(u); let t = x.hostname.replace(/^www\./, "") + x.pathname; const q = x.searchParams.get("action") || x.searchParams.get("list") || x.searchParams.get("generator"); if (q) t += " (" + q + ")"; return t.length > 70 ? t.slice(0, 69) + "…" : t; } catch (e) { return String(u).slice(0, 70); } };
  const hentTider = new Map();
  function loggHenting(n, u, p) {
    if (!n || ER_FLIS.test(u)) return p;
    // systemloggen: samme adresse hentet minst 8 ganger på 10 s
    { const k = kortUrl(u), t = Date.now(), a = (hentTider.get(k) || []).filter(x => t - x < 10000); a.push(t); hentTider.set(k, a); if (a.length >= 8) syslogg("hent " + k, n + " hentet " + a.length + " ganger på 10 s: " + k, true); if (hentTider.size > 300) hentTider.clear(); }
    const t0 = performance.now();
    return p.then(r => { logg(n + ": " + r.status + (r.ok ? " OK" : "") + " (" + sekTekst(performance.now() - t0) + ")  " + kortUrl(u), !r.ok); return r; },
      e => {
        const m = e && e.message;
        if (m === "sperret") throw e;
        if (m === "overpass-pause") { logg(n + ": venter (pause hos Overpass)  " + kortUrl(u)); throw e; }
        if (e && e.name === "AbortError") logg(n + ": avbrutt (" + sekTekst(performance.now() - t0) + ")  " + kortUrl(u));
        else logg(n + ": " + (navigator.onLine === false ? "ingen nett" : "fikk ikke kontakt") + " (" + sekTekst(performance.now() - t0) + ")  " + kortUrl(u), true);
        throw e;
      });
  }
  function nettFeilSett(n, hva) {
    if (!n) return;
    const had = nettFeil.has(n);
    if (hva) nettFeil.set(n, { hva, t: Date.now() }); else if (had) nettFeil.delete(n); else return;
    try { nettFeilVis(); } catch (e) {}
  }
  window.fetch = (...a) => {
    if (sperret) return Promise.reject(new Error("sperret"));
    const u = String((a[0] && a[0].url) || a[0] || ""), n = /^https?:/.test(u) ? nettNavn(u) : null;
    if (n === "Overpass") return loggHenting(n, u, opFetch(a, u));
    const p = loggHenting(n, u, ekteFetch(...a));
    if (!n) return p;
    return p.then(r => { nettFeilSett(n, r.status >= 500 || r.status === 429 ? (r.status === 429 ? "for mange forespørsler" : "feil hos tjenesten (" + r.status + ")") : null); return r; },
      e => { nettFeilSett(n, navigator.onLine === false ? "ingen nett" : e && e.name === "AbortError" ? "svarte ikke i tide" : "fikk ikke kontakt"); throw e; });
  };
  // Overpass: maks 2 samtidige forespørsler (serveren gir 2 plasser per bruker, flere gir «for mange forespørsler»).
  // Feil vises først når alle Overpass-serverne har feilet siden forrige vellykkede svar.
  // Skånsom bruk: én Overpass-forespørsel om gangen. Feiler alle serverne, eller svarer en med «for mange forespørsler»,
  // tar appen pause fra Overpass (10 min / 2 min), så den ikke fortsetter å sende og blir sperret.
  let opAktive = 0; const opKo = [], opFeil = new Set();
  let opPauseTil = 0;
  function opPause(ms) { opPauseTil = Math.max(opPauseTil, Date.now() + ms); }
  function opSlot() { return new Promise(r => { if (opAktive < 1) { opAktive++; r(); } else opKo.push(r); }); }
  function opFri() { const neste = opKo.shift(); if (neste) neste(); else opAktive--; }
  function opFeilet(u, hva) {
    let vert = u; try { vert = new URL(u).host; } catch (e) {}
    opFeil.add(vert);
    let antall = 3; try { antall = OVERPASS.length; } catch (e) {}
    if (opFeil.size >= antall) { opPause(10 * 60000); opFeil.clear(); nettFeilSett("Overpass", hva + " – pause til kl. " + new Date(opPauseTil).toLocaleTimeString("no", { hour: "2-digit", minute: "2-digit" })); }
  }
  function opFetch(a, u) {
    const sig = a[1] && a[1].signal;
    if (Date.now() < opPauseTil) return Promise.reject(new Error("overpass-pause"));
    return opSlot().then(() => {
      if (Date.now() < opPauseTil) { opFri(); throw new Error("overpass-pause"); }
      if (sig && sig.aborted) { opFri(); throw new DOMException("Avbrutt i kø", "AbortError"); }
      if (a[1] && typeof a[1].startFrist === "function") a[1].startFrist();
      return ekteFetch(...a).then(r => {
        opFri();
        if (r.ok) { opFeil.clear(); nettFeilSett("Overpass", null); }
        else if (r.status === 429) { opPause(2 * 60000); opFeilet(u, "for mange forespørsler"); }
        else if (r.status >= 500) opFeilet(u, "feil hos tjenesten (" + r.status + ")");
        return r;
      }, e => {
        opFri();
        opFeilet(u, navigator.onLine === false ? "ingen nett" : e && e.name === "AbortError" ? "svarte ikke i tide" : "fikk ikke kontakt");
        throw e;
      });
    });
  }
  function nettFeilListe() {
    const naa = Date.now(), ut = [];
    for (const [n, f] of nettFeil) { if (naa - f.t > 180000) nettFeil.delete(n); else ut.push(n + ": " + f.hva); }
    return ut;
  }
  let SOK_RADIUS = 500;
  let SKALA = 1;
  // start med radiusen fra forrige gang, så kartrammen og lista vanligvis ikke bytter radius når dataene kommer
  try { const sk = +localStorage.getItem("rundt-meg-skala"); if (sk >= 0.3 && sk <= 20) { SKALA = sk; HALF = Math.max(100 * sk, 50); SOK_RADIUS = Math.max(500 * sk, HALF); const ri = document.getElementById("radInfo"); if (ri) ri.textContent = avstTekst(SOK_RADIUS) + " / " + avstTekst(HALF); } } catch (e) {}
  // søkeradius: minst 150 m, høyst 10 km; kartrammen er alltid 1/5 (50 m – 2 km)
  const SOK_MIN = 150, SOK_MAKS = 10000;  // maks 10 km der kartrutene finnes; 2 km med OpenStreetMap-API-et (OSM_MAKS)
  const OSM_MAKS = 2000;
  function avstTekst(m) { if (m >= 100000) return Math.round(m / 1000).toLocaleString(EN ? "en" : "nb").replace(/\u00a0/g, " ") + " km"; return m >= 1000 ? String(+(m / 1000).toFixed(1)).replace(".", EN ? "." : ",") + " km" : Math.round(m) + " m"; }
  const FALLBACK = { lat: 60.392, lon: 5.325 };
  // kartet starter der du var sist (ikke et fast punkt i Bergen sentrum), og er skjult til første posisjon hvis den ikke finnes
  const SIST_POS = (() => { try { const p = JSON.parse(localStorage.getItem("rundt-meg-sist-pos-2") || "null"); return p && Number.isFinite(p.lat) && Number.isFinite(p.lon) ? p : null; } catch (e) { return null; } })();
  if (!SIST_POS) document.body.classList.add("utenPos");
  let sist = null;
  try { const v = JSON.parse(localStorage.getItem("rundt-meg-sist") || "null"); if (v && Number.isFinite(v.lat) && Number.isFinite(v.lon)) sist = v; } catch (e) {}
  const LAG_STANDARD = { vann: true, gront: true, bygg: true, veier: true, stier: true, navn: true, hoyde: true, turX: false, byX: false, trX: false, detV: false, syX: false };
  const FARGE_STANDARD = { bakgrunn: "#f5f5f5", vann: "#f0f2ff", gront: "#ffffff", bygg: "#ffffff", vei: "#ffffff", sti: "#d4d4d4", tekst: "#636363", hoyde: "#dedede", adresse: "#fed681" };
      const LAG_IDS = {
    vann: ["vann", "elv"],
    gront: ["gront", "gront-park", "gront-skog"],
    bygg: ["bygg", "bygg-linje"],
    veier: ["vei-kant", "vei"],
    stier: ["sti"],
    navn: ["veinavn"],
    hoyde: ["hoyde-linje", "hoyde-tall"],
    // ekstra innhold fra de samme vektorkartene, ulikt per visningsmodus (Standard viser ingenting av dette)
    turX: ["x-terreng", "x-ur", "x-taubane", "x-taubane-prikk", "x-elvnavn", "x-vannnavn", "x-vannnavn-linje", "x-parknavn-tur", "x-topp", "x-topp-trekant", "x-topper"],
    byX: ["x-husnr", "x-parknavn-by", "x-sted-by"],
    syX: ["x-s-sykkel-kant", "x-s-sykkel", "x-s-terrengsykkel", "x-s-poi-prikk", "x-s-poi"],
    detV: ["x-v-landdekke", "x-v-arealbruk", "x-v-park", "x-v-skogmonster", "x-v-vann", "x-v-elv", "x-v-bygg", "x-v-bygg-linje", "x-v-sti", "x-v-trapp", "x-v-gangomrade", "x-v-vei-kant", "x-v-vei", "x-v-bane", "x-v-bane-prikk", "x-v-ferje", "x-v-taubane", "x-v-vannnavn", "x-v-elvnavn", "x-v-parknavn", "x-v-veinavn", "x-v-husnr", "x-v-parkering", "x-v-sted"],
    trX: ["x-flyplass", "x-rullebane", "x-tunnel", "x-ferje", "x-bane-kant", "x-bane", "x-taubane-tr", "x-taubane-prikk-tr", "x-flynavn", "x-sted-tr"]
  };

  const status = document.getElementById("status");
  const liste = document.getElementById("liste");
  const sokRad = document.getElementById("sokRad");
  const sokStatus = document.getElementById("sokStatus");
  const sokInput = document.getElementById("sok");
  window.sokBarEl = document.getElementById("sokBar");
  window.forslagEl = document.getElementById("forslag"); // flyttes inn i kortet (som menyen); holdes her // holdes her: feltet flyttes inn i kortoverskriften, som bygges på nytt
  let minPos = null;
  let posTid = null, stederTid = null;
  let osmGater = new Map(), gateWiki = new Map(), adrWiki = new Map(), wikiStat = null;
  let testPos = null;
  try { localStorage.removeItem("rundt-meg-mapillary"); } catch (e) {}
  let retning = 0;
  var sporPunkter = [];
  function megPaaSpor() {
    if (!minPos || !sporPunkter.length || typeof fotValg === "undefined" || !fotValg) return false;
    const q = kart.project([minPos.lon, minPos.lat]);
    for (const f of sporPunkter) { const c = kart.project(f.geometry.coordinates); if (Math.hypot(c.x - q.x, c.y - q.y) < 13) return true; }
    return false;
  }
  function oppdaterMeg() {
    if (typeof utsnittMeg === "function") utsnittMeg();
    settMegMarkor(kart, minPos, minPos ? megPaaSpor() : false);
    if (window.himmelTegn) window.himmelTegn();
    if (window.dreiKart) window.dreiKart();
  }
  // jeg-ikonet er en HTML-markør over alt annet (andre markører og kartlag ligger under). Den roteres direkte, uten å gå via kartets
  // datalag, så den følger kompasset uten forsinkelse. Den slipper musen gjennom.
  var megMarkorer = new WeakMap();
  // retning (huskes): kjegle eller av
  var megRetning = "kjegle";
  try { megRetning = localStorage.getItem("rundt-meg-retning") === "av" ? "av" : "kjegle"; localStorage.removeItem("rundt-meg-ikon"); } catch (e) {}
  const V_IK = {
    kjegle: '<svg class="vIk" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 13 L1 2 A12 12 0 0 1 13 2 Z" fill="currentColor" opacity=".55"/></svg>'
  };
  function visPekerKnapp() {
    const b = document.getElementById("pekerKnapp");
    if (b) { b.innerHTML = V_IK.kjegle + (megRetning === "kjegle" ? (EN ? "Cone" : "Kjegle") : (EN ? "Off" : "Av")); b.classList.toggle("paa", megRetning !== "av"); b.setAttribute("aria-pressed", String(megRetning !== "av")); b.title = EN ? "Direction: cone or off" : "Retning: kjegle eller av"; }
  }
  visPekerKnapp();
  document.getElementById("pekerKnapp").addEventListener("click", () => {
    megRetning = megRetning === "kjegle" ? "av" : "kjegle";
    try { localStorage.setItem("rundt-meg-retning", megRetning); } catch (e) {}
    visPekerKnapp(); oppdaterMeg();
  });
  // TEST «Flytt meg»: jeg-ikonet kan dras til et annet sted. GPS ignoreres så lenge testen er på; appen henter alt på nytt der ikonet slippes.
  let flyttPaa = false;
  function flyttOppsett() {
    const m = megMarkorer.get(kart); if (!m) return;
    const el = m.getElement();
    el.classList.toggle("flyttbar", flyttPaa);
    m.setDraggable(flyttPaa);
    if (!el.dataset.flytt) {
      el.dataset.flytt = "1";
      m.on("dragstart", () => { el.dataset.drar = "1"; });
      m.on("dragend", () => {
        delete el.dataset.drar;
        if (!flyttPaa) return;
        const ll = m.getLngLat();
        testPos = { lat: ll.lat, lon: ll.lng };
        visRundt(testPos.lat, testPos.lon, true);
        oppdaterFersk();
      });
    }
  }
  document.getElementById("flyttKnapp").addEventListener("click", () => {
    flyttPaa = !flyttPaa;
    const b = document.getElementById("flyttKnapp");
    b.classList.toggle("paa", flyttPaa); b.setAttribute("aria-pressed", String(flyttPaa));
    b.textContent = flyttPaa ? (EN ? "Moving – tap to stop" : "Flytt meg – på") : (EN ? "Move me" : "Flytt meg");
    flyttOppsett();
    if (flyttPaa) { status.textContent = EN ? "Test: drag the me icon to a new place." : "Test: dra jeg-ikonet dit du vil."; return; }
    // av: tilbake til ekte posisjon
    if (testPos) { testPos = null; finnMeg(); oppdaterFersk(); const pf = document.getElementById("posFersk"); if (pf && !posTid) pf.textContent = EN ? "no GPS position" : "ingen GPS-posisjon"; }
  });
  function settMegMarkor(k, pos, kant) {
    if (!k) return;
    let m = megMarkorer.get(k);
    if (!pos) { if (m) { m.remove(); megMarkorer.delete(k); } return; }
    if (!m) {
      const el = document.createElement("div"); el.className = "megMarkor";
      el.style.cssText = "width:32px;height:32px;z-index:5;pointer-events:none";
      // selve ikonet ligger i et eget lag, så det kan vippe med telefonen (se vippIkon)
      el.insertAdjacentHTML("beforeend", '<div class="megIkon"><i class="megLiten"></i></div>');
      // retningskjegle foran ikonet (bare i hovedkartet), roterer med ikonet; 50 % som jeg-ikonet (45 px lang, 60° bred)
      if (k === kart) {
        el.style.overflow = "visible";
        el.insertAdjacentHTML("beforeend", '<svg class="megKjegle" width="180" height="180" viewBox="0 0 180 180" aria-hidden="true" style="position:absolute;left:-74px;top:-74px;overflow:visible;display:none;z-index:-1;transform:scale(.5)"><defs><radialGradient id="megKjegleG" cx="90" cy="90" r="90" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7C4DFF" stop-opacity=".55"/><stop offset="1" stop-color="#7C4DFF" stop-opacity="0"/></radialGradient></defs><path d="M90 90 L45 12.06 A90 90 0 0 1 135 12.06 Z" fill="url(#megKjegleG)"/></svg>');
      }
      m = new maplibregl.Marker({ element: el, anchor: "center", rotationAlignment: "map", pitchAlignment: "map" }).setLngLat([pos.lon, pos.lat]).addTo(k);
      megMarkorer.set(k, m);
      if (k === kart && typeof flyttPaa !== "undefined" && flyttPaa) setTimeout(flyttOppsett, 0);
    }
    const el = m.getElement();
    if (!el.dataset.b) { el.dataset.b = "1"; el.querySelector(".megIkon").style.backgroundImage = jegSvg("stor"); el.querySelector(".megLiten").style.backgroundImage = jegSvg("liten"); }
    // fri retning i Nært 3D (dra sidelengs i bildet): ikonet i hovedkartet peker samme vei som visningen
    const fri = k === kart && window.naerFriRetning ? window.naerFriRetning() : null;
    if (!el.dataset.drar) m.setLngLat([pos.lon, pos.lat]); m.setRotation(fri ?? (retning || 0));
    // kjeglen vises bare når appen vet hvilken vei du går (kompass eller GPS-retning), eller ser (fri retning)
    const kj = el.querySelector(".megKjegle"); if (kj) kj.style.display = (retningHarVerdi || fri != null) && megRetning === "kjegle" ? "block" : "none";
  }
  // jeg-ikonet: en stor sirkel (der du er, midt i bildet) og en liten foran den (retningen du ser/går), lilla med like tynn hvit kant, uten skygge
  // del: "stor" = bare den store sirkelen, "liten" = bare den lille (jeg-markøren legger dem i hvert sitt lag); ellers hele ikonet
  // samme ikon som SVG (skarpt på alle skjermer); brukes av HTML-markøren og i lister. Kartlagene trenger punktgrafikk og bruker jegLerret.
  function jegSvg(del) {
    let x = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">';
    if (del !== "liten") x += '<circle cx="32" cy="32" r="13.65" fill="#fff"/><circle cx="32" cy="32" r="12" fill="#7C4DFF"/>';
    if (del !== "stor") x += '<circle cx="32" cy="9.5" r="8.25" fill="#fff"/><circle cx="32" cy="9.5" r="6.6" fill="#7C4DFF"/>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(x + "</svg>") + '")';
  }
  // skala: tegnes i skala × 64 px, så kartlag kan bruke høyere pixelRatio og bli skarpe
  function jegLerret(del, skala) {
    skala = skala || 1;
    const c = document.createElement("canvas");
    c.width = c.height = 64 * skala;
    const g = c.getContext("2d"); g.scale(skala, skala);
    g.fillStyle = "#7C4DFF"; g.strokeStyle = "#ffffff";
    if (del !== "liten") {
      g.beginPath(); g.arc(32, 32, 13.65, 0, 2 * Math.PI); g.fillStyle = "#ffffff"; g.fill();
      g.beginPath(); g.arc(32, 32, 12, 0, 2 * Math.PI); g.fillStyle = "#7C4DFF"; g.fill();
    }
    if (del !== "stor") {
      g.beginPath(); g.arc(32, 9.5, 8.25, 0, 2 * Math.PI); g.fillStyle = "#ffffff"; g.fill();
      g.beginPath(); g.arc(32, 9.5, 6.6, 0, 2 * Math.PI); g.fillStyle = "#7C4DFF"; g.fill();
    }
    return c;
  }
  let valgt = null;
  // bildefanen (Wikimedia Commons): deklarert tidlig, siden fanetellingen og kartet leser den fra oppstart
  let bilder = [], bilderTur = 0, bildeApen = -1, bilderFeil = false, bilderHentet = false;
  // guidemodus (Wikivoyage): egen modus; rammen på kartet følger guidens radius så lenge den er på
  let guide = null, guideR = 0;
  // kategorisøk fra menyen: rammen som viser alle treffene (gjelder så lenge søket er aktivt)
  let katR = 0;
  let stederNaa = [];
  let senter = null;
  let sokAktiv = false;
  let fargeNaa = "#d93025";
  let boks = null;
  const MODUS = {
    standard: { lag: {}, farge: {}, k: 1, sti: 1.5, byggLinje: "#d0d0d0", veiKant: "#d4d4d4", hoydeBredde: 1, navnStr: 12 },
    // Detaljert: OpenStreetMap-innholdet tegnet som vektor med OSM-kartets farger (arealbruk, skogmønster, stier, husnumre, P, navn). Appens egne vektorlag skjules;
    // byggene beholdes usynlige, så adressebygg og høyder fortsatt kan slås opp.
    detaljert: { lag: { detV: true, vann: false, gront: false, veier: false, stier: false, navn: false, hoyde: false }, farge: { bakgrunn: "#f2efe9" }, k: 1, sti: 1.5, byggLinje: "#c4c4c4", veiKant: "#d4d4d4", hoydeBredde: 1, navnStr: 12 },
    tur: { lag: { turX: true }, farge: { bakgrunn: "#f4f1e8", vann: "#a8d4f5", gront: "#cfe8c0", bygg: "#ebe8e2", vei: "#ffffff", sti: "#a0522d", tekst: "#6b5b45", hoyde: "#b08458" }, k: 0.9, sti: 2.6, byggLinje: "#dcd8d0", veiKant: "#cfc9bd", hoydeBredde: 1.5, navnStr: 12 },
    by: { lag: { hoyde: false, byX: true }, farge: { bakgrunn: "#eeeeee", vann: "#cfe0f2", gront: "#e3efdc", bygg: "#ffffff", vei: "#ffffff", sti: "#c4c4c4", tekst: "#303030" }, k: 1.3, sti: 1.2, byggLinje: "#9e9e9e", veiKant: "#bdbdbd", hoydeBredde: 1, navnStr: 12 },
    // Sykkel: dempet kart der alt for syklister springer fram – sykkelveier (og veier/stier merket for sykkel) i sterk grønn,
    // terrengsykkelstier stiplet, sykkelparkering, bysykler og sykkelbutikker/-verksteder med navn
    sykkel: { lag: { hoyde: false, syX: true }, farge: { bakgrunn: "#f6f6f4", vann: "#e3ecf5", gront: "#eef3ea", bygg: "#efefef", vei: "#ffffff", sti: "#d6d6d6", tekst: "#5f6368" }, k: 1.4, sti: 1.2, byggLinje: "#e2e2e2", veiKant: "#dcdcdc", hoydeBredde: 1, navnStr: 12.5 },
    transport: { lag: { hoyde: false, trX: true }, farge: { bakgrunn: "#f7f7f7", vann: "#e6eef8", gront: "#f2f6ef", bygg: "#f0f0f0", vei: "#ffd66b", sti: "#dddddd", tekst: "#202124" }, k: 1.7, sti: 1.2, byggLinje: "#e0e0e0", veiKant: "#e0a800", hoydeBredde: 1, navnStr: 13.5 }
  };
  let modus = "standard";
  try { const m = localStorage.getItem("rundt-meg-modus"); if (MODUS[m]) modus = m; } catch (e) {}
  function lesInn() {
    const m = MODUS[modus];
    return { lag: Object.assign({}, LAG_STANDARD, m.lag), farge: Object.assign({}, FARGE_STANDARD, m.farge), m };
  }
  let inn = lesInn();
  // ---- mørk modus for kartet: nøytral mørkegrå. Standardfargene har skreddersydde mørke verdier; farger en karttype setter selv
  // (og alle andre kartlag) gjøres mørke med samme fargetone, slik at lyst-mot-lyst-forhold beholdes (veier lysere enn bakgrunnen osv.).
  const MORK_STANDARD = { bakgrunn: "#161616", vann: "#14263a", gront: "#15231a", bygg: "#242424", vei: "#2f2f2f", sti: "#505050", tekst: "#adadad", hoyde: "#2c2c2c", adresse: "#8a6d1f" };
  const MORK_M = { byggLinje: "#333333", veiKant: "#1e1e1e" };
  const erMork = () => document.body.classList.contains("mork");
  function hexRgb(c) {
    if (typeof c !== "string") return null;
    let m = c.trim().toLowerCase();
    if (m === "white") m = "#ffffff"; else if (m === "black") m = "#000000";
    let r;
    if ((r = /^#([0-9a-f]{3})$/.exec(m))) { const h = r[1]; return [parseInt(h[0] + h[0], 16), parseInt(h[1] + h[1], 16), parseInt(h[2] + h[2], 16), 1]; }
    if ((r = /^#([0-9a-f]{6})([0-9a-f]{2})?$/.exec(m))) return [parseInt(r[1].slice(0, 2), 16), parseInt(r[1].slice(2, 4), 16), parseInt(r[1].slice(4, 6), 16), r[2] ? parseInt(r[2], 16) / 255 : 1];
    if ((r = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)$/.exec(m))) return [+r[1], +r[2], +r[3], r[4] != null ? +r[4] : 1];
    return null;
  }
  function hsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, s, l]; }
  function rgbFra(h, s, l, a) {
    const f = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    let r, g, b; if (!s) r = g = b = l; else { const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; r = f(p, q, h + 1 / 3); g = f(p, q, h); b = f(p, q, h - 1 / 3); }
    const x = v => Math.round(Math.max(0, Math.min(1, v)) * 255);
    return a < 1 ? "rgba(" + x(r) + ", " + x(g) + ", " + x(b) + ", " + +a.toFixed(2) + ")" : "#" + [r, g, b].map(v => x(v).toString(16).padStart(2, "0")).join("");
  }
  // rolle: "flate" (fyll, linjer, bakgrunn: lyst blir mørkt, rekkefølgen beholdes) eller "tekst" (mørk tekst blir lys)
  function morkKartFarge(c, rolle) {
    const v = hexRgb(c); if (!v) return c;
    const [h, s, l] = hsl(v[0], v[1], v[2]);
    if (rolle === "tekst") {
      if (l >= 0.6) return c;
      return rgbFra(h, s * 0.6, s < 0.2 ? 0.86 - l * 0.5 : 0.72, v[3]);
    }
    // lyse flater blir mørke (hvitt → ca. #404040, nesten hvitt → ca. #2f2f2f); sterke farger beholder mer farge og lyshet så de skiller seg ut
    if (l >= 0.6) return s > 0.4 ? rgbFra(h, s * 0.6, 0.2 + (l - 0.6) * 0.3, v[3]) : rgbFra(h, s * 0.4, 0.09 + Math.pow((l - 0.6) / 0.4, 5) * 0.16, v[3]);
    return rgbFra(h, s * 0.85, l * 0.75, v[3]);
  }
  // linjer som er mørkere enn bakgrunnen på det lyse kartet (stier, kanter, høydekurver) blir lysere enn bakgrunnen på det mørke,
  // med samme avstand i lyshet: det som stod tydelig fram, gjør det fortsatt
  function morkLinje(c, lysBak) {
    const v = hexRgb(c), b = hexRgb(lysBak); if (!v || !b) return morkKartFarge(c, "flate");
    const [h, s, l] = hsl(v[0], v[1], v[2]), lb = hsl(b[0], b[1], b[2])[2];
    if (l >= lb || s > 0.4) return morkKartFarge(c, "flate");
    const mb = hsl(...hexRgb(morkKartFarge(lysBak, "flate")).slice(0, 3))[2];
    return rgbFra(h, s * 0.8, Math.min(0.6, mb + (lb - l) * 0.9), v[3]);
  }
  // gjør alle farger i en verdi (også inni uttrykk) mørke
  const morkVerdi = (v, rolle) => typeof v === "string" ? morkKartFarge(v, rolle) : Array.isArray(v) ? v.map(x => morkVerdi(x, rolle)) : v;
  // fargene karttypen bruker nå (mørke i mørk modus)
  function kartFarger() {
    if (!erMork()) return { f: inn.farge, m: inn.m };
    const egen = inn.m.farge || {}, f = {};
    const lysBak = inn.farge.bakgrunn;
    for (const k in inn.farge) f[k] = k in egen ? (k === "tekst" ? morkKartFarge(inn.farge[k], "tekst") : (k === "sti" || k === "hoyde") ? morkLinje(inn.farge[k], lysBak) : morkKartFarge(inn.farge[k], "flate")) : (MORK_STANDARD[k] || morkKartFarge(inn.farge[k], "flate"));
    const m = Object.assign({}, inn.m);
    // standardkartet får de skreddersydde kantene; andre karttyper får sine egne gjort mørke
    for (const k of ["byggLinje", "veiKant"]) m[k] = modus === "standard" ? MORK_M[k] : morkLinje(inn.m[k], inn.farge.bakgrunn);
    return { f, m };
  }
  // alle andre kartlag (fra kartflisene og høydekurvene): originalfargene huskes første gang, og byttes til mørke i mørk modus
  const KART_ORIG = new Map();
  const STYRT = new Set(["bakgrunn|background-color", "vann|fill-color", "elv|line-color", "gront|fill-color", "gront-park|fill-color", "gront-skog|fill-color", "bygg|fill-color", "vei|line-color", "sti|line-color", "bygg-linje|line-color", "vei-kant|line-color", "veinavn|text-color", "veinavn|text-halo-color", "hoyde-linje|line-color", "hoyde-tall|text-color", "hoyde-tall|text-halo-color"]);
  const FARGE_EGENSKAPER = ["background-color", "fill-color", "fill-outline-color", "line-color", "fill-extrusion-color", "text-color", "text-halo-color"];
  function morkeKartlag(bak, k = kart) {
    const mk = erMork(), st = k.getStyle();
    if (!st || !st.layers) return;
    for (const L of st.layers) {
      if (!(L.source === "openmaptiles" || L.source === "hoyde")) continue;
      for (const e of FARGE_EGENSKAPER) {
        const nokkel = L.id + "|" + e;
        if (STYRT.has(nokkel)) continue;
        if (!KART_ORIG.has(nokkel)) { if (!L.paint || L.paint[e] == null) continue; KART_ORIG.set(nokkel, L.paint[e]); }
        const o = KART_ORIG.get(nokkel);
        const ny = !mk ? o : e === "text-halo-color" ? bak : morkVerdi(o, e === "text-color" ? "tekst" : "flate");
        try { k.setPaintProperty(L.id, e, ny); } catch (err) {}
      }
    }
    // Detaljert: skogmønsteret dempes i mørk modus
    if (k.getLayer("x-v-skogmonster")) k.setPaintProperty("x-v-skogmonster", "fill-opacity", mk ? 0.3 : 1);
  }
  function lagre() { try { localStorage.setItem("rundt-meg-modus", modus); } catch (e) {} }
  function vis(gruppe) { return inn.lag[gruppe] ? "visible" : "none"; }
  function lagStil() {
    const f = kartFarger().f;
    return {
      version: 8,
      glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
      sources: { openmaptiles: { type: "vector", url: "https://tiles.openfreemap.org/backup_planet" } },
      layers: [
        { id: "bakgrunn", type: "background", paint: { "background-color": f.bakgrunn } },
        // Detaljert: samme innhold og farger som OpenStreetMaps standardkart, men tegnet skarpt av appen
        { id: "x-v-landdekke", type: "fill", source: "openmaptiles", "source-layer": "landcover", layout: { visibility: vis("detV") }, paint: { "fill-color": ["match", ["get", "subclass"], "scrub", "#c8d7ab", "heath", "#d6d99f", "meadow", "#cdebb0", "grassland", "#cdebb0", "bare_rock", "#eee5dc", "scree", "#ede4dc", "beach", "#fff1ba", "sand", "#f5e9c6", "wetland", "#d6e5dc", "bog", "#d6e5dc", "marsh", "#d6e5dc",
            ["match", ["get", "class"], "wood", "#add19e", "grass", "#cdebb0", "farmland", "#eef0d5", "wetland", "#d6e5dc", "sand", "#f5e9c6", "rock", "#eee5dc", "ice", "#ddecec", "rgba(0,0,0,0)"]] } },
        { id: "x-v-arealbruk", type: "fill", source: "openmaptiles", "source-layer": "landuse", layout: { visibility: vis("detV") }, paint: { "fill-color": ["match", ["get", "class"], "residential", "#e0dfdf", "suburb", "#e0dfdf", "neighbourhood", "#e0dfdf", "commercial", "#f2dad9", "retail", "#ffd6d1", "industrial", "#ebdbe8", "railway", "#ebdbe8", "garages", "#dfddce",
            ["school", "university", "college", "kindergarten", "hospital"], "#ffffe5", "cemetery", "#aacbaf", "military", "#f3e3dd", ["pitch", "playground", "stadium", "track"], "#aae0cb", "zoo", "#c8facc", "theme_park", "#c8facc", "bus_station", "#e9e7e2", "rgba(0,0,0,0)"],
            "fill-outline-color": ["match", ["get", "class"], ["school", "university", "college", "kindergarten", "hospital"], "#d8c9a8", ["pitch", "playground", "stadium", "track"], "#88b8a8", "rgba(0,0,0,0)"] } },
        { id: "x-v-park", type: "fill", source: "openmaptiles", "source-layer": "park", filter: ["==", ["geometry-type"], "Polygon"], layout: { visibility: vis("detV") }, paint: { "fill-color": ["match", ["get", "class"], "park", "#c8facc", "rgba(0,0,0,0)"], "fill-outline-color": ["match", ["get", "class"], "park", "#a6dbab", "rgba(0,128,0,.35)"] } },
        { id: "x-v-skogmonster", type: "fill", source: "openmaptiles", "source-layer": "landcover", minzoom: 13, filter: ["==", ["get", "class"], "wood"], layout: { visibility: vis("detV") }, paint: { "fill-pattern": "x-v-traer" } },
        { id: "x-v-vann", type: "fill", source: "openmaptiles", "source-layer": "water", layout: { visibility: vis("detV") }, paint: { "fill-color": "#aad3df" } },
        { id: "x-v-elv", type: "line", source: "openmaptiles", "source-layer": "waterway", layout: { visibility: vis("detV"), "line-cap": "round" }, paint: { "line-color": "#aad3df", "line-width": ["interpolate", ["exponential", 1.4], ["zoom"], 12, ["match", ["get", "class"], ["river", "canal"], 2, 0.6], 18, ["match", ["get", "class"], ["river", "canal"], 14, 3]] } },
        { id: "x-v-bygg", type: "fill", source: "openmaptiles", "source-layer": "building", minzoom: 13, layout: { visibility: vis("detV") }, paint: { "fill-color": "#d9d0c9" } },
        { id: "x-v-bygg-linje", type: "line", source: "openmaptiles", "source-layer": "building", minzoom: 15, layout: { visibility: vis("detV") }, paint: { "line-color": "#c4b6ab", "line-width": 0.7 } },
        // gangveier og stier som OSM: laksrød stiplet (gangvei/sti), blå (sykkelvei), brun (traktorvei), trapper tett stiplet
        { id: "x-v-sti", type: "line", source: "openmaptiles", "source-layer": "transportation", minzoom: 13, filter: ["all", ["match", ["get", "class"], ["path", "track"], true, false], ["!=", ["get", "subclass"], "steps"]], layout: { visibility: vis("detV") },
          paint: { "line-color": ["match", ["get", "subclass"], "cycleway", "#0000ff", "bridleway", "#008000", ["match", ["get", "class"], "track", "#996600", "#fa8072"]], "line-width": ["interpolate", ["linear"], ["zoom"], 14, 1, 18, 2], "line-dasharray": [2, 1.5], "line-opacity": ["match", ["get", "brunnel"], "tunnel", 0.5, 1] } },
        { id: "x-v-trapp", type: "line", source: "openmaptiles", "source-layer": "transportation", minzoom: 15, filter: ["==", ["get", "subclass"], "steps"], layout: { visibility: vis("detV") }, paint: { "line-color": "#fa8072", "line-width": ["interpolate", ["linear"], ["zoom"], 15, 2, 18, 5], "line-dasharray": [0.5, 0.4] } },
        { id: "x-v-gangomrade", type: "fill", source: "openmaptiles", "source-layer": "transportation", filter: ["all", ["==", ["geometry-type"], "Polygon"], ["match", ["get", "class"], ["pedestrian", "path"], true, false]], layout: { visibility: vis("detV") }, paint: { "fill-color": "#dddde8", "fill-outline-color": "#c4c4d0" } },
        { id: "x-v-vei-kant", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["all", ["==", ["geometry-type"], "LineString"], ["match", ["get", "class"], ["motorway", "trunk", "primary", "secondary", "tertiary", "minor", "service", "pedestrian", "busway", "raceway"], true, false]],
          layout: { visibility: vis("detV"), "line-cap": "round", "line-join": "round" },
          paint: { "line-color": ["match", ["get", "class"], "motorway", "#dc2a67", "trunk", "#c84e2f", "primary", "#a06b00", "secondary", "#707d05", "pedestrian", "#999999", "#bbbbbb"],
            "line-width": ["interpolate", ["exponential", 1.5], ["zoom"], 10, ["match", ["get", "class"], ["motorway", "trunk"], 2.5, ["primary", "secondary"], 1.8, 0], 13, ["match", ["get", "class"], ["motorway", "trunk"], 5, ["primary", "secondary"], 4, "tertiary", 3, ["minor", "pedestrian", "busway"], 2, 0], 18, ["match", ["get", "class"], ["motorway", "trunk"], 26, "primary", 24, "secondary", 22, "tertiary", 20, ["minor", "pedestrian", "busway", "raceway"], 17, 9]],
            "line-opacity": ["match", ["get", "brunnel"], "tunnel", 0.4, 1] } },
        { id: "x-v-vei", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["all", ["==", ["geometry-type"], "LineString"], ["match", ["get", "class"], ["motorway", "trunk", "primary", "secondary", "tertiary", "minor", "service", "pedestrian", "busway", "raceway"], true, false]],
          layout: { visibility: vis("detV"), "line-cap": "round", "line-join": "round" },
          paint: { "line-color": ["match", ["get", "brunnel"], "tunnel", ["match", ["get", "class"], "motorway", "#f2c0ca", "trunk", "#fbd5c9", "primary", "#fde8cb", "secondary", "#fafcdd", "#ffffff"], ["match", ["get", "class"], "motorway", "#e892a2", "trunk", "#f9b29c", "primary", "#fcd6a4", "secondary", "#f7fabf", "pedestrian", "#dddde8", "#ffffff"]],
            "line-width": ["interpolate", ["exponential", 1.5], ["zoom"], 10, ["match", ["get", "class"], ["motorway", "trunk"], 1.5, ["primary", "secondary"], 1, 0], 13, ["match", ["get", "class"], ["motorway", "trunk"], 3.5, ["primary", "secondary"], 2.8, "tertiary", 2, ["minor", "pedestrian", "busway"], 1.2, 0.5], 18, ["match", ["get", "class"], ["motorway", "trunk"], 24, "primary", 22, "secondary", 20, "tertiary", 18, ["minor", "pedestrian", "busway", "raceway"], 15, 7]] } },
        { id: "x-v-bane", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["match", ["get", "class"], ["rail", "transit"], true, false], layout: { visibility: vis("detV") }, paint: { "line-color": "#707070", "line-width": ["interpolate", ["linear"], ["zoom"], 12, 1.5, 18, 3.5], "line-opacity": ["match", ["get", "brunnel"], "tunnel", 0.4, 1] } },
        { id: "x-v-bane-prikk", type: "line", source: "openmaptiles", "source-layer": "transportation", minzoom: 13, filter: ["all", ["match", ["get", "class"], ["rail", "transit"], true, false], ["!=", ["get", "brunnel"], "tunnel"]], layout: { visibility: vis("detV") }, paint: { "line-color": "#ffffff", "line-width": ["interpolate", ["linear"], ["zoom"], 12, 0.6, 18, 1.8], "line-dasharray": [3, 3] } },
        { id: "x-v-ferje", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["==", ["get", "class"], "ferry"], layout: { visibility: vis("detV") }, paint: { "line-color": "#6666ff", "line-width": 1.2, "line-dasharray": [6, 4] } },
        { id: "x-v-taubane", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["==", ["get", "class"], "aerialway"], layout: { visibility: vis("detV") }, paint: { "line-color": "#606060", "line-width": 1.2 } },
        // Tur: terreng i farger
        { id: "x-terreng", type: "fill", source: "openmaptiles", "source-layer": "landcover", filter: ["match", ["get", "class"], ["wetland", "rock", "sand", "ice"], true, false], layout: { visibility: vis("turX") }, paint: { "fill-color": ["match", ["get", "class"], "wetland", "#c9e3dc", "rock", "#dcd9d3", "sand", "#f1e6c8", "ice", "#f4fbff", "#dddddd"], "fill-opacity": 0.9 } },
        { id: "x-ur", type: "fill", source: "openmaptiles", "source-layer": "landcover", filter: ["match", ["get", "subclass"], ["scree", "bare_rock"], true, false], layout: { visibility: vis("turX") }, paint: { "fill-color": "#d2cfc8" } },
        { id: "vann", type: "fill", source: "openmaptiles", "source-layer": "water", layout: { visibility: vis("vann") }, paint: { "fill-color": f.vann } },
        { id: "elv", type: "line", source: "openmaptiles", "source-layer": "waterway", layout: { visibility: vis("vann") }, paint: { "line-color": f.vann, "line-width": 1.6 } },
        { id: "gront", type: "fill", source: "openmaptiles", "source-layer": "landuse", filter: ["match", ["get", "class"], ["park","grass","cemetery","garden","wood","forest","recreation_ground"], true, false], layout: { visibility: vis("gront") }, paint: { "fill-color": f.gront } },
        { id: "gront-park", type: "fill", source: "openmaptiles", "source-layer": "park", layout: { visibility: vis("gront") }, paint: { "fill-color": f.gront } },
        { id: "gront-skog", type: "fill", source: "openmaptiles", "source-layer": "landcover", filter: ["match", ["get", "class"], ["wood","grass"], true, false], layout: { visibility: vis("gront") }, paint: { "fill-color": f.gront } },
        // Transport: flyplasser
        { id: "x-flyplass", type: "fill", source: "openmaptiles", "source-layer": "aeroway", filter: ["==", ["geometry-type"], "Polygon"], layout: { visibility: vis("trX") }, paint: { "fill-color": "#e4e1ec" } },
        { id: "x-rullebane", type: "line", source: "openmaptiles", "source-layer": "aeroway", filter: ["match", ["get", "class"], ["runway", "taxiway"], true, false], layout: { visibility: vis("trX") }, paint: { "line-color": "#b6b0c8", "line-width": ["interpolate", ["linear"], ["zoom"], 11, ["match", ["get", "class"], "runway", 2, 0.5], 16, ["match", ["get", "class"], "runway", 30, 6]] } },
        { id: "bygg", type: "fill", source: "openmaptiles", "source-layer": "building", layout: { visibility: vis("bygg") }, paint: { "fill-color": f.bygg } },
        { id: "bygg-linje", type: "line", source: "openmaptiles", "source-layer": "building", layout: { visibility: vis("bygg") }, paint: { "line-color": inn.m.byggLinje, "line-width": 0.8 } },
        { id: "vei-kant", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["match", ["get", "class"], ["motorway","trunk","primary","secondary","tertiary","minor","service"], true, false], layout: { visibility: vis("veier"), "line-cap": "round", "line-join": "round" }, paint: { "line-color": inn.m.veiKant, "line-width": ["interpolate", ["linear"], ["zoom"], 15, 1.2 * inn.m.k, 19, 8 * inn.m.k] } },
        { id: "vei", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["match", ["get", "class"], ["motorway","trunk","primary","secondary","tertiary","minor","service"], true, false], layout: { visibility: vis("veier"), "line-cap": "round", "line-join": "round" }, paint: { "line-color": f.vei, "line-width": ["interpolate", ["linear"], ["zoom"], 15, 0.6 * inn.m.k, 19, 5.5 * inn.m.k] } },
        { id: "sti", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["match", ["get", "class"], ["path","track","pedestrian"], true, false], layout: { visibility: vis("stier"), "line-cap": "round", "line-join": "round" }, paint: { "line-color": f.sti, "line-width": inn.m.sti, "line-dasharray": [1.2, 1] } },
        // Transport: tunneler stiplet, bane/Bybanen/ferje sterkt; Tur og Transport: taubaner
        { id: "x-tunnel", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["all", ["match", ["get", "class"], ["motorway","trunk","primary","secondary","tertiary","minor","service"], true, false], ["==", ["get", "brunnel"], "tunnel"]], layout: { visibility: vis("trX") }, paint: { "line-color": "#e0a800", "line-width": ["interpolate", ["linear"], ["zoom"], 12, 1.2, 18, 5], "line-dasharray": [2, 1.5] } },
        { id: "x-ferje", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["==", ["get", "class"], "ferry"], layout: { visibility: vis("trX") }, paint: { "line-color": "#0b6e99", "line-width": 2.5, "line-dasharray": [3, 2] } },
        { id: "x-bane-kant", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["match", ["get", "class"], ["rail", "transit"], true, false], layout: { visibility: vis("trX") }, paint: { "line-color": "#ffffff", "line-width": ["interpolate", ["linear"], ["zoom"], 11, 3, 17, 8] } },
        { id: "x-bane", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["match", ["get", "class"], ["rail", "transit"], true, false], layout: { visibility: vis("trX") }, paint: { "line-color": ["match", ["get", "subclass"], ["light_rail", "tram"], "#c5221f", "subway", "#e8710a", "funicular", "#795548", "#5f2a8c"], "line-width": ["interpolate", ["linear"], ["zoom"], 11, 1.8, 17, 5], "line-opacity": ["case", ["==", ["get", "brunnel"], "tunnel"], 0.5, 1] } },
        { id: "x-taubane", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["==", ["get", "class"], "aerialway"], layout: { visibility: vis("turX") }, paint: { "line-color": "#795548", "line-width": 2.5 } },
        { id: "x-taubane-prikk", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["==", ["get", "class"], "aerialway"], layout: { visibility: vis("turX") }, paint: { "line-color": "#795548", "line-width": 7, "line-dasharray": [0.3, 6] } },
        { id: "x-taubane-tr", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["==", ["get", "class"], "aerialway"], layout: { visibility: vis("trX") }, paint: { "line-color": "#795548", "line-width": 2.5 } },
        { id: "x-taubane-prikk-tr", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["==", ["get", "class"], "aerialway"], layout: { visibility: vis("trX") }, paint: { "line-color": "#795548", "line-width": 7, "line-dasharray": [0.3, 6] } },
        // Sykkel: sykkelveier og alt merket for sykkel i sterk grønn (med lys kant), terrengsykkelstier stiplet
        { id: "x-s-sykkel-kant", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["any", ["==", ["get", "subclass"], "cycleway"], ["==", ["get", "class"], "cycleway"], ["==", ["get", "bicycle"], "designated"]], layout: { visibility: vis("syX"), "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#ffffff", "line-width": ["interpolate", ["linear"], ["zoom"], 12, 3, 17, 7] } },
        { id: "x-s-sykkel", type: "line", source: "openmaptiles", "source-layer": "transportation", filter: ["any", ["==", ["get", "subclass"], "cycleway"], ["==", ["get", "class"], "cycleway"], ["==", ["get", "bicycle"], "designated"]], layout: { visibility: vis("syX"), "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#1b8a3a", "line-width": ["interpolate", ["linear"], ["zoom"], 12, 1.6, 17, 4] } },
        { id: "x-s-terrengsykkel", type: "line", source: "openmaptiles", "source-layer": "transportation", minzoom: 12, filter: ["has", "mtb_scale"], layout: { visibility: vis("syX"), "line-cap": "round" }, paint: { "line-color": "#6b8e23", "line-width": 2, "line-dasharray": [2, 1.5] } },
        { id: "veinavn", type: "symbol", source: "openmaptiles", "source-layer": "transportation_name", layout: { visibility: vis("navn"), "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Regular"], "text-size": inn.m.navnStr, "symbol-placement": "line" }, paint: { "text-color": f.tekst, "text-halo-color": f.bakgrunn, "text-halo-width": 1.2 } },
        // By: husnummer fra zoom 17
        { id: "x-husnr", type: "symbol", source: "openmaptiles", "source-layer": "housenumber", minzoom: 17, layout: { visibility: vis("byX"), "text-field": ["get", "housenumber"], "text-font": ["Noto Sans Regular"], "text-size": 10.5 }, paint: { "text-color": "#8a8a8a", "text-halo-color": "#ffffff", "text-halo-width": 1 } },
        // Tur: blå navn på vann og elver
        { id: "x-elvnavn", type: "symbol", source: "openmaptiles", "source-layer": "waterway", minzoom: 13, layout: { visibility: vis("turX"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Italic"], "text-size": 11, "symbol-placement": "line" }, paint: { "text-color": "#2f6fa8", "text-halo-color": f.bakgrunn, "text-halo-width": 1.4 } },
        { id: "x-vannnavn", type: "symbol", source: "openmaptiles", "source-layer": "water_name", filter: ["==", ["geometry-type"], "Point"], layout: { visibility: vis("turX"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Italic"], "text-size": ["match", ["get", "class"], ["ocean", "sea", "bay", "strait"], 14, 12] }, paint: { "text-color": "#2f6fa8", "text-halo-color": f.bakgrunn, "text-halo-width": 1.4 } },
        { id: "x-vannnavn-linje", type: "symbol", source: "openmaptiles", "source-layer": "water_name", filter: ["==", ["geometry-type"], "LineString"], layout: { visibility: vis("turX"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Italic"], "text-size": ["match", ["get", "class"], ["ocean", "sea", "bay", "strait"], 14, 12], "symbol-placement": "line" }, paint: { "text-color": "#2f6fa8", "text-halo-color": f.bakgrunn, "text-halo-width": 1.4 } },
        { id: "x-parknavn-tur", type: "symbol", source: "openmaptiles", "source-layer": "park", filter: ["==", ["geometry-type"], "Point"], layout: { visibility: vis("turX"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Italic"], "text-size": 11.5, "text-max-width": 8 }, paint: { "text-color": "#3c7a3a", "text-halo-color": f.bakgrunn, "text-halo-width": 1.4 } },
        { id: "x-parknavn-by", type: "symbol", source: "openmaptiles", "source-layer": "park", filter: ["==", ["geometry-type"], "Point"], layout: { visibility: vis("byX"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Italic"], "text-size": 11.5, "text-max-width": 8 }, paint: { "text-color": "#3c7a3a", "text-halo-color": f.bakgrunn, "text-halo-width": 1.4 } },
        // Tur: fjelltopper med høyde fra zoom 11
        { id: "x-topp", type: "symbol", source: "openmaptiles", "source-layer": "mountain_peak", minzoom: 11, layout: { visibility: vis("turX"), "text-field": ["format", ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], {}, "\n", {}, ["concat", ["to-string", ["get", "ele"]], " moh."], { "font-scale": 0.85, "text-font": ["literal", ["Noto Sans Regular"]] }], "text-font": ["Noto Sans Bold"], "text-size": 12.5, "text-anchor": "top", "text-offset": [0, 0.4] }, paint: { "text-color": "#5a3e22", "text-halo-color": f.bakgrunn, "text-halo-width": 1.4 } },
        { id: "x-topp-trekant", type: "symbol", source: "openmaptiles", "source-layer": "mountain_peak", minzoom: 11, layout: { visibility: vis("turX"), "text-field": "▲", "text-font": ["Noto Sans Regular"], "text-size": 11, "text-anchor": "bottom", "text-allow-overlap": true }, paint: { "text-color": "#5a3e22" } },
        // Transport: flyplassnavn
        { id: "x-flynavn", type: "symbol", source: "openmaptiles", "source-layer": "aerodrome_label", layout: { visibility: vis("trX"), "text-field": ["concat", "✈ ", ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]]], "text-font": ["Noto Sans Bold"], "text-size": 13 }, paint: { "text-color": "#5f6368", "text-halo-color": f.bakgrunn, "text-halo-width": 1.4 } },
        // stedsnavn i Tur, By og Transport
        { id: "x-sted-tur", type: "symbol", source: "openmaptiles", "source-layer": "place", filter: ["match", ["get", "class"], ["city", "town", "village", "hamlet", "suburb", "quarter", "neighbourhood", "locality", "isolated_dwelling"], true, false], layout: { visibility: "none", "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Bold"], "text-transform": "none", "text-letter-spacing": 0, "text-size": ["match", ["get", "class"], ["city", "town"], 16, ["village", "suburb"], 14, ["quarter", "neighbourhood"], 12.5, 11], "text-max-width": 8 }, paint: { "text-color": "#4a3b2a", "text-halo-color": f.bakgrunn, "text-halo-width": 1.8 } },
        { id: "x-sted-by", type: "symbol", source: "openmaptiles", "source-layer": "place", filter: ["match", ["get", "class"], ["city", "town", "village", "hamlet", "suburb", "quarter", "neighbourhood", "locality", "isolated_dwelling"], true, false], layout: { visibility: vis("byX"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Bold"], "text-transform": "uppercase", "text-letter-spacing": 0.12, "text-size": ["match", ["get", "class"], ["city", "town"], 16, ["village", "suburb"], 13, ["quarter", "neighbourhood"], 12, 11], "text-max-width": 8 }, paint: { "text-color": "#555555", "text-halo-color": f.bakgrunn, "text-halo-width": 1.8 } },
        // Sykkel: sykkelparkering, bysykler og sykkelbutikker/-verksteder fra kartet, som grønn prikk med navn
        { id: "x-s-poi-prikk", type: "circle", source: "openmaptiles", "source-layer": "poi", minzoom: 14, filter: ["any", ["==", ["get", "class"], "bicycle"], ["match", ["get", "subclass"], ["bicycle_parking", "bicycle_rental", "bicycle_repair_station", "bicycle"], true, false]], layout: { visibility: vis("syX") }, paint: { "circle-radius": 4, "circle-color": "#1b8a3a", "circle-stroke-color": "#ffffff", "circle-stroke-width": 1.5 } },
        { id: "x-s-poi", type: "symbol", source: "openmaptiles", "source-layer": "poi", minzoom: 15, filter: ["any", ["==", ["get", "class"], "bicycle"], ["match", ["get", "subclass"], ["bicycle_parking", "bicycle_rental", "bicycle_repair_station", "bicycle"], true, false]], layout: { visibility: vis("syX"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name"], ["match", ["get", "subclass"], "bicycle_parking", "Sykkelparkering", "bicycle_rental", "Bysykkel", "bicycle_repair_station", "Sykkelreparasjon", "Sykkel"]], "text-font": ["Noto Sans Bold"], "text-size": 10.5, "text-offset": [0, 0.9], "text-anchor": "top", "text-max-width": 8 }, paint: { "text-color": "#1b6b30", "text-halo-color": "#ffffff", "text-halo-width": 1.3 } },
        { id: "x-sted-tr", type: "symbol", source: "openmaptiles", "source-layer": "place", filter: ["match", ["get", "class"], ["city", "town", "village", "hamlet", "suburb", "quarter", "neighbourhood", "locality", "isolated_dwelling"], true, false], layout: { visibility: vis("trX"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Bold"], "text-transform": "none", "text-letter-spacing": 0, "text-size": ["match", ["get", "class"], ["city", "town"], 16, ["village", "suburb"], 14, ["quarter", "neighbourhood"], 12.5, 11], "text-max-width": 8 }, paint: { "text-color": "#202124", "text-halo-color": f.bakgrunn, "text-halo-width": 1.8 } },
        // navn: veinavn langs veien, husnumre, stedsnavn, vann, parker og P for parkering, med OSM-kartets farger
        { id: "x-v-vannnavn", type: "symbol", source: "openmaptiles", "source-layer": "water_name", filter: ["==", ["geometry-type"], "Point"], layout: { visibility: vis("detV"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Italic"], "text-size": 12 }, paint: { "text-color": "#4d80b3", "text-halo-color": "#ffffff", "text-halo-width": 1.2 } },
        { id: "x-v-elvnavn", type: "symbol", source: "openmaptiles", "source-layer": "waterway", minzoom: 13, layout: { visibility: vis("detV"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Italic"], "text-size": 11, "symbol-placement": "line" }, paint: { "text-color": "#4d80b3", "text-halo-color": "#ffffff", "text-halo-width": 1.2 } },
        { id: "x-v-parknavn", type: "symbol", source: "openmaptiles", "source-layer": "park", minzoom: 14, filter: ["==", ["geometry-type"], "Point"], layout: { visibility: vis("detV"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Italic"], "text-size": 11.5, "text-max-width": 8 }, paint: { "text-color": "#297d29", "text-halo-color": "#ffffff", "text-halo-width": 1.2 } },
        { id: "x-v-veinavn", type: "symbol", source: "openmaptiles", "source-layer": "transportation_name", minzoom: 13, layout: { visibility: vis("detV"), "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Regular"], "text-size": ["interpolate", ["linear"], ["zoom"], 13, 10, 18, 13], "symbol-placement": "line", "text-max-angle": 30 }, paint: { "text-color": "#222222", "text-halo-color": "#ffffff", "text-halo-width": 1.5 } },
        { id: "x-v-husnr", type: "symbol", source: "openmaptiles", "source-layer": "housenumber", minzoom: 17, layout: { visibility: vis("detV"), "text-field": ["get", "housenumber"], "text-font": ["Noto Sans Regular"], "text-size": 10 }, paint: { "text-color": "#666666", "text-halo-color": "#ffffff", "text-halo-width": 1 } },
        { id: "x-v-parkering", type: "symbol", source: "openmaptiles", "source-layer": "poi", minzoom: 16, filter: ["==", ["get", "class"], "parking"], layout: { visibility: vis("detV"), "text-field": "P", "text-font": ["Noto Sans Bold"], "text-size": 15 }, paint: { "text-color": "#0092da", "text-halo-color": "#ffffff", "text-halo-width": 1 } },
        { id: "x-v-sted", type: "symbol", source: "openmaptiles", "source-layer": "place", filter: ["match", ["get", "class"], ["city", "town", "village", "hamlet", "suburb", "quarter", "neighbourhood", "locality", "isolated_dwelling"], true, false],
          layout: { visibility: vis("detV"), "text-field": ["coalesce", ["get", "name:nor"], ["get", "name:latin"], ["get", "name"]], "text-font": ["Noto Sans Regular"], "text-size": ["match", ["get", "class"], "city", 18, "town", 16, ["village", "suburb"], 14, 12], "text-max-width": 8 },
          paint: { "text-color": ["match", ["get", "class"], ["suburb", "quarter", "neighbourhood"], "#555555", "#222222"], "text-halo-color": "#ffffff", "text-halo-width": 1.5 } },
      ]
    };
  }

  const demKilde = new mlcontour.DemSource({
    url: "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",
    encoding: "terrarium", maxzoom: 15, worker: false
  });
  demKilde.setupMaplibre(maplibregl);

  const kart = new maplibregl.Map({
    container: "kart", style: lagStil(), center: [(SIST_POS || FALLBACK).lon, (SIST_POS || FALLBACK).lat], zoom: 17, maxZoom: 22,
    attributionControl: false, dragRotate: false, pitchWithRotate: false, fadeDuration: 0
  });
  // brukeren kan ikke vippe eller rotere kartet
  kart.touchPitch.disable(); kart.keyboard.disableRotation();
  // INNLASTINGS-HIERARKIET: det som ligger oppå noe, tegnes først når det under er ferdig. Nederst er kartet: etterKart(nøkkel, fn)
  // kjører fn når kartet er ferdig flyttet og alt er tegnet. Står flere i kø med samme nøkkel, kjøres bare den siste.
  // Første sjekk er etter 100 ms, så en flytting som akkurat er startet (fitBounds/jumpTo) rekker å telle med. Høyst 8 sekunders venting.
  const kartKo = new Map(); let kartVenter = false;
  function etterKart(nokkel, fn) {
    kartKo.set(nokkel, fn);
    if (kartVenter) return;
    kartVenter = true;
    // øvre grense: en kartflis som aldri blir ferdig (dårlig nett) skal ikke holde igjen alt som ligger oppå i det uendelige
    // MapLibre sender ikke alltid «idle» når den siste flisen blir ferdig, så tilstanden sjekkes hver 100. ms (leser bare, endrer ingenting)
    const start = performance.now();
    const klar = () => kart.loaded() && !kart.isMoving() && kart.areTilesLoaded();
    const kjor = () => { clearInterval(vakt); kartVenter = false; const ko = [...kartKo.values()]; kartKo.clear(); ko.forEach(f => f()); };
    const vakt = setInterval(() => { if (klar() || performance.now() - start > 8000) kjor(); }, 100);
  }
  // skogmønsteret i Detaljert (vektor): små trær som i OpenStreetMaps kart, tegnet første gang kartet ber om det
  function traerMonster(k) {
    k.on("styleimagemissing", e => {
      if (e.id !== "x-v-traer" || k.hasImage(e.id)) return;
      const c = document.createElement("canvas"); c.width = c.height = 128;
      const g = c.getContext("2d"); g.scale(4, 4);
      g.strokeStyle = "rgba(70,120,60,.55)"; g.lineWidth = 0.8; g.lineCap = "round";
      const tre = (x, y) => { g.beginPath(); g.arc(x, y, 2.2, 0, 2 * Math.PI); g.moveTo(x, y + 2.2); g.lineTo(x, y + 4.4); g.stroke(); };
      tre(7, 6); tre(11.5, 7); tre(23, 21); tre(27.5, 22);
      k.addImage(e.id, g.getImageData(0, 0, 128, 128), { pixelRatio: 4 });
    });
  }
  traerMonster(kart);
  let kartLastet = false; kart.once("load", () => { kartLastet = true; if (document.body.classList.contains("mork")) setTimeout(() => { try { brukUtseende(); } catch (e) {} }, 0); });
  ["scrollZoom", "boxZoom", "doubleClickZoom", "touchZoomRotate", "dragPan", "keyboard"].forEach(n => kart[n].disable());

  // ikonfargene følger prinsippene i regelboka: hver gruppe har én fargefamilie, og kategoriene i den har nyanser av den
  // (Fritid og natur: grønn for natur, blå for vann, brun for kultur); rødt bare for helse og nødhjelp; faner med én slags ting bruker
  // fanefargen (Stier grønn, Kultur brun, Historie lilla), Adresser grå
  const KAT_IKON = {
    "Wikipedia": ["#6d4c41", "brand-wikipedia"],
    "Kultur": ["#8d5a2b", "masks-theater"],
    "Historie": ["#7b1fa2", "history"],
    "Sti": ["#558b2f", "trekking"],
    "Dagligvare": ["#9a4a00", "shopping-cart"], "Bakeri": ["#b35900", "bread"], "Mat": ["#d26a00", "tools-kitchen-2"],
    "Godteri": ["#db6a2a", "candy"], "Iskrem": ["#e8710a", "ice-cream"], "Vinmonopol": ["#7a3a12", "bottle"],
    "Kafé": ["#8a4b1f", "coffee"], "Restaurant": ["#c0501a", "tools-kitchen-2"], "Hurtigmat": ["#e37400", "burger"],
    "Bar og pub": ["#a3401a", "beer"], "Kiosk": ["#c96a00", "building-store"], "Apotek": ["#e53935", "pill"],
    "Helse": ["#c62828", "stethoscope"], "Bank": ["#283593", "building-bank"], "Minibank": ["#3949ab", "cash"],
    "Bensinstasjon": ["#303f9f", "gas-station"], "Lading": ["#3949ab", "charging-pile"], "Parkering": ["#1a4f9c", "parking"],
    "Sykkel": ["#137a45", "bike"], "Kollektiv": ["#1a73e8", "bus"], "Skole": ["#00606b", "school"],
    "Barnehage": ["#00897b", "baby-carriage"], "Overnatting": ["#6f4f3a", "bed"], "Lekeplass": ["#43a047", "horse-toy"],
    "Park": ["#188038", "trees"], "Utsikt": ["#4e7d3a", "binoculars"], "Rasteplass": ["#5b7f2b", "armchair"],
    "Gudshus": ["#6b4a3a", "building-church"], "Bibliotek": ["#00666e", "bibliotek"], "Samfunn": ["#00776a", "users-group"],
    "Rådhus": ["#005b63", "building-community"], "Museum": ["#8d6e63", "building-monument"], "Kunst": ["#795548", "palette"],
    "Kino": ["#6d4c41", "movie"], "Teater": ["#5d4037", "masks-theater"], "Idrett": ["#1b7a3a", "ball-football"],
    "Trening": ["#33691e", "barbell"], "Svømmehall": ["#1967d2", "svommehall"], "Klær": ["#8e24aa", "shirt"],
    "Frisør": ["#5c6bc0", "scissors"], "Bil": ["#5b3f80", "car"], "Byggevare": ["#5e2a84", "hammer"],
    "Møbler": ["#7b3f8f", "sofa"], "Elektronikk": ["#5e35b1", "device-desktop"], "Bøker": ["#7b1fa2", "book"],
    "Blomster": ["#ad3fb5", "flower"], "Gave": ["#9c3fa0", "gift"], "Smykker": ["#82307a", "diamond"],
    "Optiker": ["#6d3fa8", "eyeglass"], "Post": ["#303f9f", "mail"], "Toalett": ["#456b68", "wc"],
    "Politi": ["#7a1616", "shield"], "Brannstasjon": ["#9b1c1c", "flame"], "Gjenvinning": ["#00796b", "recycle"],
    "Automat": ["#757575", "coin"], "Informasjon": ["#00838f", "info-circle"], "Adresse": ["#fbbc04", "home"], "Kontor": ["#37438f", "briefcase"], "Håndverk": ["#4a55a2", "tool"],
    "Hjertestarter": ["#d93025", "heartbeat"], "Natur": ["#2e7d32", "leaf"], "Fjelltopp": ["#2f5d2a", "mountain"],
    "Varde": ["#4f6f3f", "varde"], "Brønn": ["#0d47a1", "bronn"], "Ur": ["#5d6b4a", "ur"], "Skar": ["#4a6b3a", "skar"], "Torg": ["#8a6a55", "torg"], "Parsellhage": ["#388e3c", "parsell"], "Skiløype": ["#2e7d5b", "snowflake"],
    "Kilde": ["#1e88e5", "droplet"], "Foss": ["#1565c0", "ripple"],
    "Grillplass": ["#558b2f", "grill"], "Leskur": ["#3d7a46", "bus-stop"], "Drikkevann": ["#1e88e5", "droplet"], "Fontene": ["#1976d2", "fountain"],
    "Båthavn": ["#0b6e99", "anchor"], "Badeplass": ["#1a73e8", "swimming"], "Minnesmerke": ["#6d4c41", "building-monument"], "Kulturminne": ["#8d6e63", "building-castle"],
    "Severdighet": ["#8d5a2b", "star"], "Rens": ["#3f51b5", "wash-machine"], "Gravplass": ["#7a5b4b", "grave-2"], "Butikk": ["#9c27b0", "shopping-bag"],
    "Kjøpesenter": ["#6a1b9a", "building-store"], "Sport": ["#7e57c2", "ball-basketball"], "Dyr": ["#7b4a8c", "paw"], "Leker": ["#a53fb0", "puzzle"],
    "Parfymeri": ["#a0409e", "perfume"], "Bruktbutikk": ["#74528a", "hanger"], "Reisebyrå": ["#1a237e", "plane"], "Service": ["#3f4f9f", "lifebuoy"],
    "Billettsalg": ["#3f6fd1", "ticket"],
    "Tog": ["#174ea6", "train"], "T-bane": ["#1967d2", "train"], "Bybane/trikk": ["#1565c0", "train"], "Ferje": ["#0b6e99", "ship"], "Taxi": ["#0d47a1", "car"], "Taubane": ["#2b5fc4", "aerial-lift"],
    "Bysykkel": ["#0f9d58", "bike"], "Sparkesykkel": ["#2e7d32", "scooter"], "Sykkelverksted": ["#1e7e4a", "tool"], "Sykkelbutikk": ["#8a3fb0", "bike"],
    "MC-parkering": ["#1a3a6b", "motorbike"], "Parkeringsautomat": ["#4a4f55", "parking-circle"], "Billettautomat": ["#5f6368", "ticket"], "HC-parkering": ["#283593", "disabled"], "Bilutleie": ["#2b3a86", "car-suv"], "Bildeling": ["#24357a", "car-suv"], "Bilvask": ["#1e3a8a", "wash"], "Bilverksted": ["#2c3e7a", "car-garage"], "Bomstasjon": ["#1f2f6b", "road"], "Veirasteplass": ["#34518f", "road"],
    "Brygge": ["#174ea6", "anchor"], "Slipp": ["#0a5f84", "sailboat"], "Flyplass": ["#0e7fa8", "plane-departure"], "Helikopterplass": ["#075570", "helicopter-landing"],
    "Fotgjengerfelt": ["#3c4043", "walk"], "Lyskryss": ["#45494e", "traffic-lights"], "Heis": ["#50555b", "elevator"], "Trapp": ["#3c4043", "stairs"], "Gangbru": ["#5f6368", "building-bridge"], "Undergang": ["#4a4e53", "building-tunnel"], "Bru": ["#5f6368", "building-bridge"], "Tunnel": ["#55595e", "building-tunnel"],
    "Benk": ["#4f7a2a", "armchair"], "Utsiktstårn": ["#3e6b2e", "tower"], "Fyr": ["#7b5a3c", "building-lighthouse"], "Brannhydrant": ["#b71c1c", "fire-hydrant"], "Nødtelefon": ["#8e1b1b", "phone"], "Livbøye": ["#a52714", "lifebuoy"], "Stedsnavn": ["#3f6b3a", "map-pin"], "Vei": ["#5f6368", "road"], "Vann": ["#1a73e8", "ripple"], "Annet": ["#5f6368", "point"]
  };
  const ikonUrl = {};
  const ikonLerret = {};
  function ikonSlug(kat) {
    return "i-" + String(kat).toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "o").replace(/å/g, "a").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  // Wikipedia-merket: egentegnet vektor etter app-logoen (svart W med kryssende V-er) på hvit flate uten ramme, virker uten nett
  const W_IKON = '<svg width="14" height="14" viewBox="0 0 24 24" style="display:block"><rect x="0" y="0" width="24" height="24" rx="4" fill="#fff"/><g stroke="#000" fill="none"><path d="M3.4 6L8.2 18.6" stroke-width="2.1"/><path d="M8.2 18.6L12.9 6" stroke-width="0.8"/><path d="M10.6 6L15.6 18.6" stroke-width="2.1"/><path d="M15.6 18.6L20.6 6" stroke-width="0.8"/><path d="M1.8 6H5.6M9.2 6H14.2M19 6H22.2" stroke-width="0.8"/></g></svg>';
  // kulturminnemerket: ⌘-sløyfen fra kulturminneskiltene, tegnet selv i brunt på hvit flate uten ramme
  const K_IKON = '<svg width="14" height="14" viewBox="0 0 24 24" style="display:block"><rect x="0" y="0" width="24" height="24" rx="4" fill="#fff"/><g fill="none" stroke="#7b4a2a" stroke-width="2.2"><path d="M9 6.5V17.5M15 6.5V17.5M6.5 9H17.5M6.5 15H17.5"/><circle cx="6.75" cy="6.75" r="2.25"/><circle cx="17.25" cy="6.75" r="2.25"/><circle cx="6.75" cy="17.25" r="2.25"/><circle cx="17.25" cy="17.25" r="2.25"/></g></svg>';
  // Entur-merket: stoppested med sanntid fra Entur (Skyss m.fl.), tegnet selv: hvit E på marineblå flate
  const EN_IKON = '<svg width="14" height="14" viewBox="0 0 24 24" style="display:block"><rect x="0" y="0" width="24" height="24" rx="4" fill="#181c56"/><path d="M8 6.5H16.5M8 12H15M8 17.5H16.5M8 6.5V17.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="square"/></svg>';
  // valgt sted: samme firkant og størrelse, men hvit flate med ramme og symbol i kategorifargen
  // kartikonene tegnes i dobbel størrelse (128 px) og legges inn med pixelRatio 4, så de er skarpe også på telefoner med 3x-skjerm
  function ikonBilde(farge, form, valgtIkon) {
    const c = document.createElement("canvas");
    c.width = 128; c.height = 128;
    const g = c.getContext("2d"); g.scale(2, 2);
    g.fillStyle = valgtIkon ? "#fff" : farge;
    // avrundede hjørner, som resten av appen; et valgt ikon er rundt (og hvitt med fargen som kant og tegn)
    g.beginPath();
    if (valgtIkon) g.arc(32, 32, 27, 0, 2 * Math.PI);
    else if (g.roundRect) g.roundRect(7, 7, 50, 50, 10); else g.rect(7, 7, 50, 50);
    g.fill();
    g.lineWidth = valgtIkon ? 4 : 2.5;
    g.strokeStyle = valgtIkon ? farge : "rgba(255,255,255,.85)";
    g.stroke();
    tegnForm(g, form, valgtIkon ? farge : "#fff");
    return c;
  }
  /* Ikoner: Tabler Icons 3.53.0 (https://tabler.io/icons), innebygd som SVG-stier.
     MIT License. Copyright (c) 2020-2026 Paweł Kuna.
     Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
     documentation files (the "Software"), to deal in the Software without restriction, including without limitation
     the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
     permit persons to whom the Software is furnished to do so, subject to the following conditions:
     The above copyright notice and this permission notice shall be included in all copies or substantial portions of
     the Software.
     THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
     WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
     COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
     OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE. */
  const TABLER = {"camera":["SM5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2","SM9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"],"varde":["SM7 20h10a2 2 0 0 0 0-4H7a2 2 0 0 0 0 4z","SM8.5 16h7a2 2 0 0 0 0-4h-7a2 2 0 0 0 0 4z","SM10 12h4a2 2 0 0 0 0-4h-4a2 2 0 0 0 0 4z"],"bronn":["SM4 9l8-5 8 5","SM6 9v11","SM18 9v11","SM6 14h12","SM12 9v3","SM6 20h12"],"ur":["SM3 20h18","SM4 20l3-5 3 5","SM10 20l4-7 4 7","SM8 13l2-3 2 3"],"skar":["SM3 19l5-10 4 6 4-6 5 10"],"torg":["SM4 4h16v16H4z","SM4 12h16","SM12 4v16"],"parsell":["SM12 20v-8","SM12 12c0-4 3-6 7-6 0 4-3 6-7 6","SM12 14c0-3-2-5-6-5 0 3 2 5 6 5","SM5 20h14"],"ski":["SM12 3v18","SM4.2 7.5l15.6 9","SM19.8 7.5l-15.6 9"],"history":["SM12 8l0 4l2 2","SM3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"],"map":["SM3 7l6 -3l6 3l6 -3v13l-6 3l-6 -3l-6 3v-13","SM9 4v13","SM15 7v13"],"anchor":["SM12 9v12m-8 -8a8 8 0 0 0 16 0m1 0h-2m-14 0h-2","SM9 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"],
    "armchair":["SM5 11a2 2 0 0 1 2 2v2h10v-2a2 2 0 1 1 4 0v4a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2","SM5 11v-5a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v5","SM6 19v2","SM18 19v2"],
    "baby-carriage":["SM6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM16 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM2 5h2.5l1.632 4.897a6 6 0 0 0 5.693 4.103h2.675a5.5 5.5 0 0 0 0 -11h-.5v6","SM6 9h14","SM9 17l1 -3","SM16 14l1 3"],
    "ball-basketball":["SM3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0","SM5.65 5.65l12.7 12.7","SM5.65 18.35l12.7 -12.7","SM12 3a9 9 0 0 0 9 9","SM3 12a9 9 0 0 1 9 9"],
    "ball-football":["SM3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0","SM12 7l4.76 3.45l-1.76 5.55h-6l-1.76 -5.55l4.76 -3.45","SM12 7v-4m3 13l2.5 3m-.74 -8.55l3.74 -1.45m-11.44 7.05l-2.56 2.95m.74 -8.55l-3.74 -1.45"],
    "barbell":["SM2 12h1","SM6 8h-2a1 1 0 0 0 -1 1v6a1 1 0 0 0 1 1h2","SM6 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1","SM9 12h6","SM15 7v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-10a1 1 0 0 0 -1 -1h-1a1 1 0 0 0 -1 1","SM18 8h2a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-2","SM22 12h-1"],
    "bed":["SM5 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM22 17v-3h-20","SM2 8v9","SM12 14h10v-2a3 3 0 0 0 -3 -3h-7v5"],
    "beer":["SM9 21h6a1 1 0 0 0 1 -1v-3.625c0 -1.397 .29 -2.775 .845 -4.025l.31 -.7c.556 -1.25 .845 -2.253 .845 -3.65v-4a1 1 0 0 0 -1 -1h-10a1 1 0 0 0 -1 1v4c0 1.397 .29 2.4 .845 3.65l.31 .7a9.931 9.931 0 0 1 .845 4.025v3.625a1 1 0 0 0 1 1","SM6 8h12"],
    "train":["SM21 13c0 -3.87 -3.37 -7 -10 -7h-8", "SM3 15h16a2 2 0 0 0 2 -2", "SM3 6v5h17.5", "SM3 11v4", "SM8 11v-5", "SM13 11v-4.5", "SM3 19h18"],
    "ship":["SM2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1", "SM4 18l-1 -5h18l-2 4", "SM5 13v-6h8l4 6", "SM7 7v-4h-1"],
    "helicopter":["SM3 10l1 2h6", "SM12 9a2 2 0 0 0 -2 2v3c0 1.1 .9 2 2 2h7a2 2 0 0 0 2 -2c0 -3.31 -3.13 -5 -7 -5h-2", "SM13 9l0 -3", "SM5 6l15 0", "SM15 9.1v3.9h5.5", "SM15 19l0 -3", "SM19 19l-8 0"],
    "scooter":["SM16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "SM4 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "SM8 17h5a6 6 0 0 1 5 -5v-5a2 2 0 0 0 -2 -2h-1"],
    "motorbike":["SM2 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", "SM16 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", "SM7.5 14h5l4 -4h-10.5m1.5 4l4 -4", "SM13 6h2l1.5 3l2 4"],
    "wheelchair":["SM3 16a5 5 0 1 0 10 0a5 5 0 1 0 -10 0", "SM17 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "SM19 17a3 3 0 0 0 -3 -3h-3.4", "SM3 3h1a2 2 0 0 1 2 2v6", "SM6 8h11", "SM15 8v6"],
    "elevator":["SM5 5a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -14", "SM10 10l2 -2l2 2", "SM10 14l2 2l2 -2"],
    "stairs":["SM22 5h-5v5h-5v5h-5v5h-5"],
    "traffic-lights":["SM7 7a5 5 0 0 1 5 -5a5 5 0 0 1 5 5v10a5 5 0 0 1 -5 5a5 5 0 0 1 -5 -5l0 -10", "SM11 7a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", "SM11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", "SM11 17a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"],
    "walk":["SM12 4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", "SM7 21l3 -4", "SM16 21l-2 -4l-3 -3l1 -6", "SM6 12l2 -3l4 -1l3 3l3 1"],
    "building-bridge":["SM6 5l0 14", "SM18 5l0 14", "SM2 15l20 0", "SM3 8a7.5 7.5 0 0 0 3 -2a6.5 6.5 0 0 0 12 0a7.5 7.5 0 0 0 3 2", "SM12 10l0 5"],
    "road":["SM4 19l4 -14", "SM16 5l4 14", "SM12 8v-2", "SM12 13v-2", "SM12 18v-2"],
    "car-garage":["SM5 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", "SM15 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", "SM5 20h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5", "SM3 6l9 -4l9 4"],
    "sailboat":["SM2 20a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1", "SM4 18l-1 -3h18l-1 3", "SM11 12h7l-7 -9v9", "SM8 7l-2 5"],
    "car-suv":["SM5 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", "SM16 17a2 2 0 1 0 4 0a2 2 0 0 0 -4 0", "SM5 9l2 -4h7.438a2 2 0 0 1 1.94 1.515l.622 2.485h3a2 2 0 0 1 2 2v3", "SM10 9v-4", "SM2 7v4", "SM22.001 14.001a4.992 4.992 0 0 0 -4.001 -2.001a4.992 4.992 0 0 0 -4 2h-3a4.998 4.998 0 0 0 -8.003 .003", "SM5 12v-3h13"],
    "fire-hydrant":["SM5 21h14", "SM17 21v-5h1a1 1 0 0 0 1 -1v-2a1 1 0 0 0 -1 -1h-1v-4a5 5 0 0 0 -10 0v4h-1a1 1 0 0 0 -1 1v2a1 1 0 0 0 1 1h1v5", "SM10 14a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "SM6 8h12"],
    "phone":["SM5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2"],
    "building-lighthouse":["SM12 3l2 3l2 15h-8l2 -15l2 -3", "SM8 9l8 0", "SM3 11l2 -2l-2 -2", "SM21 11l-2 -2l2 -2"],
    "aerial-lift":["SM4 5l16 -2", "SM12 4v10", "SM6.894 8h10.306c2.45 3 2.45 9 -.2 12h-10.106c-2.544 -3 -2.544 -9 0 -12", "SM5 14h14"],
    "plane-departure":["SM14.639 10.258l4.83 -1.294a2 2 0 1 1 1.035 3.863l-14.489 3.883l-4.45 -5.02l2.897 -.776l2.45 1.414l2.897 -.776l-3.743 -6.244l2.898 -.777l5.675 5.727", "SM3 21h18"],
    "helicopter-landing":["SM3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14", "SM9 8l0 8", "SM9 12l6 0", "SM15 8l0 8"],
    "building-tunnel":["SM5 21h14a2 2 0 0 0 2 -2v-7a9 9 0 0 0 -18 0v7a2 2 0 0 0 2 2", "SM8 21v-9a4 4 0 1 1 8 0v9", "SM3 17h4", "SM17 17h4", "SM21 12h-4", "SM7 12h-4", "SM12 3v5", "SM6 6l3 3", "SM15 9l3 -3l-3 3"],
    "wash":["SM3.486 8.965c.168 .02 .34 .033 .514 .035c.79 .009 1.539 -.178 2 -.5c.461 -.32 1.21 -.507 2 -.5c.79 -.007 1.539 .18 2 .5c.461 .322 1.21 .509 2 .5c.79 .009 1.539 -.178 2 -.5c.461 -.32 1.21 -.507 2 -.5c.79 -.007 1.539 .18 2 .5c.461 .322 1.21 .509 2 .5c.17 0 .339 -.014 .503 -.034", "SM3 6l1.721 10.329a2 2 0 0 0 1.973 1.671h10.612a2 2 0 0 0 1.973 -1.671l1.721 -10.329"],
    "steering-wheel":["SM3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", "SM10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "SM12 14l0 7", "SM10 12l-6.75 -2", "SM14 12l6.75 -2"],
    "disabled":["SM9 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "SM11 7l0 8l4 0l4 5", "SM11 11l5 0", "SM7 11.5a5 5 0 1 0 6 7.5"],
    "tower":["SM5 3h1a1 1 0 0 1 1 1v2h3v-2a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v2h3v-2a1 1 0 0 1 1 -1h1a1 1 0 0 1 1 1v4.394a2 2 0 0 1 -.336 1.11l-1.328 1.992a2 2 0 0 0 -.336 1.11v7.394a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-7.394a2 2 0 0 0 -.336 -1.11l-1.328 -1.992a2 2 0 0 1 -.336 -1.11v-4.394a1 1 0 0 1 1 -1", "SM10 21v-5a2 2 0 1 1 4 0v5"],
    "parking-circle":["SM10 16v-8h3.334c.92 0 1.666 .895 1.666 2s-.746 2 -1.666 2h-3.334", "SM3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"],
    "bike":["SM2 18a3 3 0 1 0 6 0a3 3 0 0 0 -6 0","SM16 18a3 3 0 1 0 6 0a3 3 0 0 0 -6 0","SM12 19v-4l-3 -3l5 -4l2 3h3","SM13.007 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"],
    "binoculars":["SM4 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0","SM14 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0","SM16.346 9.17l-.729 -1.261c-.16 -.248 -1.056 -.203 -1.117 .091l-.177 1.38","SM19.761 14.813l-2.84 -5.133c-.189 -.31 -.592 -.68 -1.421 -.68c-.828 0 -1.5 .448 -1.5 1v6","SM7.654 9.17l.729 -1.261c.16 -.249 1.056 -.203 1.117 .091l.177 1.38","SM4.239 14.813l2.84 -5.133c.189 -.31 .592 -.68 1.421 -.68c.828 0 1.5 .448 1.5 1v6","SM10 12h4v2h-4l0 -2"],
    "book":["SM3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0","SM3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0","SM3 6l0 13","SM12 6l0 13","SM21 6l0 13"],
    "books":["SM5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14","SM9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14","SM5 8h4","SM9 16h4","SM13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041","SM14 9l4 -1","SM16 16l3.923 -.98"],
    "bottle":["SM10 5h4v-2a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v2","SM14 3.5c0 1.626 .507 3.212 1.45 4.537l.05 .07a8.093 8.093 0 0 1 1.5 4.694v6.199a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2v-6.2c0 -1.682 .524 -3.322 1.5 -4.693l.05 -.07a7.823 7.823 0 0 0 1.45 -4.537","SM7 14.803a2.4 2.4 0 0 0 1 -.803a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 1 -.805"],
    "brand-wikipedia":["SM3 4.984h2","SM8 4.984h2.5","SM14.5 4.984h2.5","SM22 4.984h-2","SM4 4.984l5.455 14.516l6.545 -14.516","SM9 4.984l6 14.516l6 -14.516"],
    "bread":["SM18 4a3 3 0 0 1 2 5.235v8.765a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-8.764a3 3 0 0 1 1.824 -5.231h12.176v-.005"],
    "briefcase":["SM3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9","SM8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2","SM12 12l0 .01","SM3 13a20 20 0 0 0 18 0"],
    "building-bank":["SM3 21l18 0","SM3 10l18 0","SM5 6l7 -3l7 3","SM4 10l0 11","SM20 10l0 11","SM8 14l0 3","SM12 14l0 3","SM16 14l0 3"],
    "building-castle":["SM15 19v-2a3 3 0 0 0 -6 0v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-14h4v3h3v-3h4v3h3v-3h4v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1","SM3 11l18 0"],
    "building-church":["SM3 21l18 0","SM10 21v-4a2 2 0 0 1 4 0v4","SM10 5l4 0","SM12 3l0 5","SM6 21v-7m-2 2l8 -8l8 8m-2 -2v7"],
    "building-community":["SM8 9l5 5v7h-5v-4m0 4h-5v-7l5 -5m1 1v-6a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v17h-8","SM13 7l0 .01","SM17 7l0 .01","SM17 11l0 .01","SM17 15l0 .01"],
    "building-monument":["SM8 18l2 -13l2 -2l2 2l2 13","SM5 21v-3h14v3","SM3 21l18 0"],
    "building-store":["SM3 21l18 0","SM3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4","SM5 21l0 -10.15","SM19 21l0 -10.15","SM9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4"],
    "burger":["SM4 15h16a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4","SM12 4c3.783 0 6.953 2.133 7.786 5h-15.572c.833 -2.867 4.003 -5 7.786 -5","SM5 12h14"],
    "bus":["SM4 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM4 17h-2v-11a1 1 0 0 1 1 -1h14a5 7 0 0 1 5 7v5h-2m-4 0h-8","SM16 5l1.5 7l4.5 0","SM2 10l15 0","SM7 5l0 5","SM12 5l0 5"],
    "bus-stop":["SM3 4a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -4","SM16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM10 5h7c2.761 0 5 3.134 5 7v5h-2","SM16 17h-8","SM16 5l1.5 7h4.5","SM9.5 10h7.5","SM12 5v5","SM5 9v11"],
    "candy":["SM7.05 11.293l4.243 -4.243a2 2 0 0 1 2.828 0l2.829 2.83a2 2 0 0 1 0 2.828l-4.243 4.243a2 2 0 0 1 -2.828 0l-2.829 -2.831a2 2 0 0 1 0 -2.828","SM16.243 9.172l3.086 -.772a1.5 1.5 0 0 0 .697 -2.516l-2.216 -2.217a1.5 1.5 0 0 0 -2.44 .47l-1.248 2.913","SM9.172 16.243l-.772 3.086a1.5 1.5 0 0 1 -2.516 .697l-2.217 -2.216a1.5 1.5 0 0 1 .47 -2.44l2.913 -1.248"],
    "car":["SM5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5"],
    "cash":["SM7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3","SM7 10a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -8","SM12 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"],
    "category":["SM4 4h6v6h-6l0 -6","SM14 4h6v6h-6l0 -6","SM4 14h6v6h-6l0 -6","SM14 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"],
    "charging-pile":["SM18 7l-1 1","SM14 11h1a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0v-7l-3 -3","SM4 20v-14a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v14","SM9 11.5l-1.5 2.5h3l-1.5 2.5","SM3 20l12 0","SM4 8l10 0"],
    "coffee":["SM3 14c.83 .642 2.077 1.017 3.5 1c1.423 .017 2.67 -.358 3.5 -1c.83 -.642 2.077 -1.017 3.5 -1c1.423 -.017 2.67 .358 3.5 1","SM8 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2","SM12 3a2.4 2.4 0 0 0 -1 2a2.4 2.4 0 0 0 1 2","SM3 10h14v5a6 6 0 0 1 -6 6h-2a6 6 0 0 1 -6 -6v-5","SM16.746 16.726a3 3 0 1 0 .252 -5.555"],
    "coin":["SM3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0","SM14.8 9a2 2 0 0 0 -1.8 -1h-2a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4h-2a2 2 0 0 1 -1.8 -1","SM12 7v10"],
    "device-desktop":["SM3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10","SM7 20h10","SM9 16v4","SM15 16v4"],
    "diamond":["SM6 5h12l3 5l-8.5 9.5a.7 .7 0 0 1 -1 0l-8.5 -9.5l3 -5","SM10 12l-2 -2.2l.6 -1"],
    "droplet":["SM7.502 19.423c2.602 2.105 6.395 2.105 8.996 0c2.602 -2.105 3.262 -5.708 1.566 -8.546l-4.89 -7.26c-.42 -.625 -1.287 -.803 -1.936 -.397a1.376 1.376 0 0 0 -.41 .397l-4.893 7.26c-1.695 2.838 -1.035 6.441 1.567 8.546"],
    "eyeglass":["SM8 4h-2l-3 10","SM16 4h2l3 10","SM10 16l4 0","SM21 16.5a3.5 3.5 0 0 1 -7 0v-2.5h7v2.5","SM10 16.5a3.5 3.5 0 0 1 -7 0v-2.5h7v2.5"],
    "flame":["SM12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235"],
    "flower":["SM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0","SM12 2a3 3 0 0 1 3 3c0 .562 -.259 1.442 -.776 2.64l-.724 1.36l1.76 -1.893c.499 -.6 .922 -1 1.27 -1.205a2.968 2.968 0 0 1 4.07 1.099a3.011 3.011 0 0 1 -1.09 4.098c-.374 .217 -.99 .396 -1.846 .535l-2.664 .366l2.4 .326c1 .145 1.698 .337 2.11 .576a3.011 3.011 0 0 1 1.09 4.098a2.968 2.968 0 0 1 -4.07 1.098c-.348 -.202 -.771 -.604 -1.27 -1.205l-1.76 -1.893l.724 1.36c.516 1.199 .776 2.079 .776 2.64a3 3 0 0 1 -6 0c0 -.562 .259 -1.442 .776 -2.64l.724 -1.36l-1.76 1.893c-.499 .601 -.922 1 -1.27 1.205a2.968 2.968 0 0 1 -4.07 -1.098a3.011 3.011 0 0 1 1.09 -4.098c.374 -.218 .99 -.396 1.846 -.536l2.664 -.366l-2.4 -.325c-1 -.145 -1.698 -.337 -2.11 -.576a3.011 3.011 0 0 1 -1.09 -4.099a2.968 2.968 0 0 1 4.07 -1.099c.348 .203 .771 .604 1.27 1.205l1.76 1.894c-1 -2.292 -1.5 -3.625 -1.5 -4a3 3 0 0 1 3 -3"],
    "fountain":["SM9 16v-5a2 2 0 1 0 -4 0","SM15 16v-5a2 2 0 1 1 4 0","SM12 16v-10a3 3 0 0 1 6 0","SM6 6a3 3 0 0 1 6 0","SM3 16h18v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-2"],
    "gas-station":["SM14 11h1a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0v-7l-3 -3","SM4 20v-14a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v14","SM3 20l12 0","SM18 7v1a1 1 0 0 0 1 1h1","SM4 11l10 0"],
    "gift":["SM3 9a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1l0 -2","SM12 8l0 13","SM19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7","SM7.5 8a2.5 2.5 0 0 1 0 -5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5 -5a2.5 2.5 0 0 1 0 5"],
    "grave-2":["SM7 16.17v-9.17a3 3 0 0 1 3 -3h4a3 3 0 0 1 3 3v9.171","SM12 7v5","SM10 9h4","SM5 21v-2a3 3 0 0 1 3 -3h8a3 3 0 0 1 3 3v2h-14"],
    "grill":["SM19 8h-14a6 6 0 0 0 6 6h2a6 6 0 0 0 6 -5.775l0 -.225","SM17 20a2 2 0 1 1 0 -4a2 2 0 0 1 0 4","SM15 14l1 2","SM9 14l-3 6","SM15 18h-8","SM15 5v-1","SM12 5v-1","SM9 5v-1"],
    "hammer":["SM11.414 10l-7.383 7.418a2.091 2.091 0 0 0 0 2.967a2.11 2.11 0 0 0 2.976 0l7.407 -7.385","SM18.121 15.293l2.586 -2.586a1 1 0 0 0 0 -1.414l-7.586 -7.586a1 1 0 0 0 -1.414 0l-2.586 2.586a1 1 0 0 0 0 1.414l7.586 7.586a1 1 0 0 0 1.414 0"],
    "hanger":["SM14 6a2 2 0 1 0 -4 0c0 1.667 .67 3 2 4h-.008l7.971 4.428a2 2 0 0 1 1.029 1.749v.823a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-.823a2 2 0 0 1 1.029 -1.749l7.971 -4.428"],
    "heartbeat":["SM19.5 13.572l-7.5 7.428l-2.896 -2.868m-6.117 -8.104a5 5 0 0 1 9.013 -3.022a5 5 0 1 1 7.5 6.572","SM3 13h2l2 3l2 -6l1 3h3"],
    "home":["SM5 12l-2 0l9 -9l9 9l-2 0","SM5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7","SM9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"],
    "horse-toy":["SM3.5 17.5c5.667 4.667 11.333 4.667 17 0","SM19 18.5l-2 -8.5l1 -2l2 1l1.5 -1.5l-2.5 -4.5c-5.052 .218 -5.99 3.133 -7 6h-6a3 3 0 0 0 -3 3","SM5 18.5l2 -9.5","SM8 20l2 -5h4l2 5"],
    "ice-cream":["SM12 21.5v-4.5","SM8 17h8v-10a4 4 0 1 0 -8 0v10","SM8 10.5l8 -3.5","SM8 14.5l8 -3.5"],
    "info-circle":["SM3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0","SM12 9h.01","SM11 12h1v4h1"],
    "leaf":["SM5 21c.5 -4.5 2.5 -8 7 -10","SM9 18c6.218 0 10.5 -3.288 11 -12v-2h-4.014c-9 0 -11.986 4 -12 9c0 1 0 3 2 5h3l.014 0"],
    "lifebuoy":["SM8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0","SM3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0","SM15 15l3.35 3.35","SM9 15l-3.35 3.35","SM5.65 5.65l3.35 3.35","SM18.35 5.65l-3.35 3.35"],
    "mail":["SM3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10","SM3 7l9 6l9 -6"],
    "masks-theater":["SM13.192 9h6.616a2 2 0 0 1 1.992 2.183l-.567 6.182a4 4 0 0 1 -3.983 3.635h-1.5a4 4 0 0 1 -3.983 -3.635l-.567 -6.182a2 2 0 0 1 1.992 -2.183","SM15 13h.01","SM18 13h.01","SM15 16.5c1 .667 2 .667 3 0","SM8.632 15.982a4.037 4.037 0 0 1 -.382 .018h-1.5a4 4 0 0 1 -3.983 -3.635l-.567 -6.182a2 2 0 0 1 1.992 -2.183h6.616a2 2 0 0 1 2 2","SM6 8h.01","SM9 8h.01","SM6 12c.764 -.51 1.528 -.63 2.291 -.36"],
    "mountain":["SM3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612","SM7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2"],
    "movie":["SM4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12","SM8 4l0 16","SM16 4l0 16","SM4 8l4 0","SM4 16l4 0","SM4 12l16 0","SM16 8l4 0","SM16 16l4 0"],
    "palette":["SM12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25","SM7.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","SM11.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","SM15.5 10.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"],
    "parking":["SM3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14","SM10 16v-8h2.667c.736 0 1.333 .895 1.333 2s-.597 2 -1.333 2h-2.667"],
    "paw":["SM14.7 13.5c-1.1 -2 -1.441 -2.5 -2.7 -2.5c-1.259 0 -1.736 .755 -2.836 2.747c-.942 1.703 -2.846 1.845 -3.321 3.291c-.097 .265 -.145 .677 -.143 .962c0 1.176 .787 2 1.8 2c1.259 0 3 -1 4.5 -1s3.241 1 4.5 1c1.013 0 1.8 -.823 1.8 -2c0 -.285 -.049 -.697 -.146 -.962c-.475 -1.451 -2.512 -1.835 -3.454 -3.538","SM20.188 8.082a1.039 1.039 0 0 0 -.406 -.082h-.015c-.735 .012 -1.56 .75 -1.993 1.866c-.519 1.335 -.28 2.7 .538 3.052c.129 .055 .267 .082 .406 .082c.739 0 1.575 -.742 2.011 -1.866c.516 -1.335 .273 -2.7 -.54 -3.052l-.001 0","SM9.474 9c.055 0 .109 0 .163 -.011c.944 -.128 1.533 -1.346 1.32 -2.722c-.203 -1.297 -1.047 -2.267 -1.932 -2.267c-.055 0 -.109 0 -.163 .011c-.944 .128 -1.533 1.346 -1.32 2.722c.204 1.293 1.048 2.267 1.933 2.267","SM16.456 6.733c.214 -1.376 -.375 -2.594 -1.32 -2.722a1.164 1.164 0 0 0 -.162 -.011c-.885 0 -1.728 .97 -1.93 2.267c-.214 1.376 .375 2.594 1.32 2.722c.054 .007 .108 .011 .162 .011c.885 0 1.73 -.974 1.93 -2.267","SM5.69 12.918c.816 -.352 1.054 -1.719 .536 -3.052c-.436 -1.124 -1.271 -1.866 -2.009 -1.866c-.14 0 -.277 .027 -.407 .082c-.816 .352 -1.054 1.719 -.536 3.052c.436 1.124 1.271 1.866 2.009 1.866c.14 0 .277 -.027 .407 -.082"],
    "perfume":["SM10 6v3","SM14 6v3","SM5 11a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -8","SM10 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM9 3h6v3h-6l0 -3"],
    "pill":["SM4.5 12.5l8 -8a4.94 4.94 0 0 1 7 7l-8 8a4.94 4.94 0 0 1 -7 -7","SM8.5 8.5l7 7"],
    "plane":["SM16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3l4 7"],
    "point":["SM8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"],
    "map-pin":["SM9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0","SM17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0"],
    "puzzle":["SM4 7h3a1 1 0 0 0 1 -1v-1a2 2 0 0 1 4 0v1a1 1 0 0 0 1 1h3a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1h1a2 2 0 0 1 0 4h-1a1 1 0 0 0 -1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-1a2 2 0 0 0 -4 0v1a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h1a2 2 0 0 0 0 -4h-1a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1"],
    "recycle":["SM12 17l-2 2l2 2","SM10 19h9a2 2 0 0 0 1.75 -2.75l-.55 -1","SM8.536 11l-.732 -2.732l-2.732 .732","SM7.804 8.268l-4.5 7.794a2 2 0 0 0 1.506 2.89l1.141 .024","SM15.464 11l2.732 .732l.732 -2.732","SM18.196 11.732l-4.5 -7.794a2 2 0 0 0 -3.256 -.14l-.591 .976"],
    "ripple":["SM3 7c3 -2 6 -2 9 0s6 2 9 0","SM3 17c3 -2 6 -2 9 0s6 2 9 0","SM3 12c3 -2 6 -2 9 0s6 2 9 0"],
    "school":["SM22 9l-10 -4l-10 4l10 4l10 -4v6","SM6 10.6v5.4a6 3 0 0 0 12 0v-5.4"],
    "scissors":["SM3 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0","SM3 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0","SM8.6 8.6l10.4 10.4","SM8.6 15.4l10.4 -10.4"],
    "shield":["SM12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"],
    "shirt":["SM15 4l6 2v5h-3v8a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-8h-3v-5l6 -2a3 3 0 0 0 6 0"],
    "shopping-bag":["SM6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304","SM9 11v-5a3 3 0 0 1 6 0v5"],
    "shopping-cart":["SM4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM15 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","SM17 17h-11v-14h-2","SM6 5l14 1l-1 7h-13"],
    "sofa":["SM4 11a2 2 0 0 1 2 2v1h12v-1a2 2 0 1 1 4 0v5a1 1 0 0 1 -1 1h-18a1 1 0 0 1 -1 -1v-5a2 2 0 0 1 2 -2","SM4 11v-3a3 3 0 0 1 3 -3h10a3 3 0 0 1 3 3v3","SM12 5v9"],
    "star":["SM12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245"],
    "stethoscope":["SM6 4h-1a2 2 0 0 0 -2 2v3.5a5.5 5.5 0 0 0 11 0v-3.5a2 2 0 0 0 -2 -2h-1","SM8 15a6 6 0 1 0 12 0v-3","SM11 3v2","SM6 3v2","SM18 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"],
    "swimming":["SM15 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","SM6 11l4 -2l3.5 3l-1.5 2","SM3 16.75a2.4 2.4 0 0 0 1 .25a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 1 -.25"],
    "ticket":["SM15 5l0 2","SM15 11l0 2","SM15 17l0 2","SM5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2"],
    "toilet-paper":["SM3 10a3 7 0 1 0 6 0a3 7 0 1 0 -6 0","SM21 10c0 -3.866 -1.343 -7 -3 -7","SM6 3h12","SM21 10v10l-3 -1l-3 2l-3 -3l-3 2v-10","SM6 10h.01"],
    "tool":["SM7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5"],
    "tools-kitchen-2":["SM19 3v12h-5c-.023 -3.681 .184 -7.406 5 -12m0 12v6h-1v-3m-10 -14v17m-3 -17v3a3 3 0 1 0 6 0v-3"],
    "trees":["SM16 5l3 3l-2 1l4 4l-3 1l4 4h-9","SM15 21l0 -3","SM8 13l-2 -2","SM8 12l2 -2","SM8 21v-13","SM5.824 16a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.707a3 3 0 0 1 4.614 3.707a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.919 3.695h-4l-.176 -.005"],
    "trekking":["SM11 4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","SM7 21l2 -4","SM13 21v-4l-3 -3l1 -6l3 4l3 2","SM10 14l-1.827 -1.218a2 2 0 0 1 -.831 -2.15l.28 -1.117a2 2 0 0 1 1.939 -1.515h1.439l4 1l3 -2","SM17 12v9","SM16 20h2"],
    "users-group":["SM10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0","SM8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1","SM15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0","SM17 10h2a2 2 0 0 1 2 2v1","SM5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0","SM3 13v-1a2 2 0 0 1 2 -2h2"],
    "wash-machine":["SM5 5a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -14","SM8 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0","SM8 6h.01","SM11 6h.01","SM14 6h2","SM8 14c1.333 -.667 2.667 -.667 4 0c1.333 .667 2.667 .667 4 0"],
    "snowflake":["SM10 4l2 1l2 -1", "SM12 2v6.5l3 1.72", "SM17.928 6.268l.134 2.232l1.866 1.232", "SM20.66 7l-5.629 3.25l.01 3.458", "SM19.928 14.268l-1.866 1.232l-.134 2.232", "SM20.66 17l-5.629 -3.25l-2.99 1.738", "SM14 20l-2 -1l-2 1", "SM12 22v-6.5l-3 -1.72", "SM6.072 17.732l-.134 -2.232l-1.866 -1.232", "SM3.34 17l5.629 -3.25l-.01 -3.458", "SM4.072 9.732l1.866 -1.232l.134 -2.232", "SM3.34 7l5.629 3.25l2.99 -1.738"],
    "wc":["SM2 8.5L4.6 16L7.2 10.5L9.8 16L12.4 8.5", "SM21.4 9.6A4 4 0 1 0 21.4 14.9"],
    "bibliotek":["SM3 8.2L12 2.6L21 8.2", "SM4.8 21.6 a7.2 7.2 0 0 1 7.2 0 a7.2 7.2 0 0 1 7.2 0", "SM4.8 11.2 a7.2 7.2 0 0 1 7.2 0 a7.2 7.2 0 0 1 7.2 0", "SM4.8 11.2 l0 10.4", "SM12 11.2 l0 10.4", "SM19.2 11.2 l0 10.4"],
    "svommehall":["SM3 8.2L12 2.6L21 8.2", "SM14.85 13.75 a0.95 0.95 0 1 0 1.9 0 a0.95 0.95 0 1 0 -1.9 0", "SM6.3 15.65 l3.8 -1.9 l3.325 2.85 l-1.425 1.9", "SM3.45 21.113 a2.28 2.28 0 0 0 0.95 0.237 a2.28 2.28 0 0 0 1.9 -0.95 a2.28 2.28 0 0 1 1.9 -0.95 a2.28 2.28 0 0 1 1.9 0.95 a2.28 2.28 0 0 0 1.9 0.95 a2.28 2.28 0 0 0 1.9 -0.95 a2.28 2.28 0 0 1 1.9 -0.95 a2.28 2.28 0 0 1 1.9 0.95 a2.28 2.28 0 0 0 1.9 0.95 a2.28 2.28 0 0 0 0.95 -0.237"]
  };
  const tablerSti = {};
  function tegnForm(g, form, farge) {
    const deler = TABLER[form] || TABLER.point;
    if (!tablerSti[form]) tablerSti[form] = deler.map(d => [d[0], new Path2D(d.slice(1))]);
    g.save();
    g.translate(15, 15); g.scale(34 / 24, 34 / 24);
    g.lineWidth = 2; g.lineCap = "round"; g.lineJoin = "round";
    g.strokeStyle = farge || "#fff"; g.fillStyle = farge || "#fff";
    for (const [t, p] of tablerSti[form]) { if (t === "F") g.fill(p); g.stroke(p); }
    g.restore();
  }
  // samme ikon som SVG (til lister og andre HTML-steder, skarpt på alle skjermer)
  function ikonSvg(farge, form) {
    const deler = TABLER[form] || TABLER.point;
    let x = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="7" y="7" width="50" height="50" rx="10" fill="' + farge + '" stroke="rgba(255,255,255,.85)" stroke-width="2.5"/>'
      + '<g transform="translate(15 15) scale(' + (34 / 24) + ')" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
    for (const d of deler) x += '<path d="' + d.slice(1) + '" fill="' + (d[0] === "F" ? "#fff" : "none") + '"/>';
    return "data:image/svg+xml," + encodeURIComponent(x + "</g></svg>");
  }
  // ikonene lages først når de trengs: SVG-adressen til lista ved første bruk, bildene til kartet først når ikonet skal på kartet
  // (å tegne alle kategoriene ved oppstart tok rundt 0,3 s på en eldre telefon)
  const ikonSpec = {};
  function sikreIkon(kat) {
    const kjent = Object.prototype.hasOwnProperty.call(KAT_IKON, kat) ? kat : "Annet";
    const slug = ikonSlug(kjent);
    if (!ikonUrl[slug]) { const spec = KAT_IKON[kjent]; ikonSpec[slug] = spec; ikonUrl[slug] = ikonSvg(spec[0], spec[1]); }
    return slug;
  }
  function registrerIkon(slug) {
    const legg = (id, valgtIkon) => {
      if (kart.hasImage(id)) return;
      if (!ikonLerret[id]) { const spec = ikonSpec[slug]; ikonLerret[id] = ikonBilde(spec[0], spec[1], valgtIkon); }
      const l = ikonLerret[id];
      kart.addImage(id, l.getContext("2d").getImageData(0, 0, l.width, l.height), { pixelRatio: 4 });
    };
    legg(slug, false);
    legg(slug + "-v", true);
  }
  // kartet ber om et stedsikon som ikke er lagt inn ennå (f.eks. rett etter bytte av karttype): legg det inn da
  kart.on("styleimagemissing", e => { const slug = e.id.replace(/-v$/, ""); if (ikonSpec[slug]) registrerIkon(slug); });
  function ikonHtml(kat, size) {
    return '<img class="kurv" width="' + size + '" height="' + size + '" alt="" src="' + ikonUrl[sikreIkon(kat)] + '">';
  }
  function leggKilder() {
    if (kart.getSource("steder")) return;
    if (!kart.getSource("hoyde")) {
      kart.addSource("hoyde", {
        type: "vector", maxzoom: 15, attribution: "Høydekurver © Mapzen, AWS Terrain Tiles",
        tiles: [demKilde.contourProtocolUrl({ multiplier: 1, overzoom: 1, thresholds: { 12: [20, 100], 13: [10, 50], 14: [10, 50], 15: [5, 25] }, contourLayer: "contours", elevationKey: "ele", levelKey: "level" })]
      });
      // Tur: toppene fargelagt – den innerste lukkede høydekurven rundt hver topp fylles (regnes ut fra høydedataene, se oppdaterTopper)
      kart.addSource("topper", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      // under alle navn og etiketter i kartet (og under høydekurvene), så navnene ikke dekkes
      const forsteEtikett = (kart.getStyle().layers.find(l => l.type === "symbol") || {}).id;
      kart.addLayer({ id: "x-topper", type: "fill", source: "topper", layout: { visibility: vis("turX") }, paint: { "fill-color": "#c8a27a", "fill-opacity": 0.45 } }, forsteEtikett);
      kart.addLayer({ id: "hoyde-linje", type: "line", source: "hoyde", "source-layer": "contours", layout: { visibility: vis("hoyde"), "line-cap": "round", "line-join": "round" }, paint: { "line-color": inn.farge.hoyde, "line-opacity": 0.85, "line-width": ["match", ["get", "level"], 1, 1.3 * inn.m.hoydeBredde, 0.6 * inn.m.hoydeBredde] } });
      kart.addLayer({ id: "hoyde-tall", type: "symbol", source: "hoyde", "source-layer": "contours", filter: [">", ["get", "level"], 0], layout: { visibility: vis("hoyde"), "symbol-placement": "line", "text-field": ["to-string", ["get", "ele"]], "text-font": ["Noto Sans Regular"], "text-size": 11 }, paint: { "text-color": inn.farge.hoyde, "text-halo-color": inn.farge.bakgrunn, "text-halo-width": 1.2 } });
    }
    kart.addSource("boks", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    kart.addSource("steder", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    kart.addSource("valgt-bygg", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    // markeringen legges under alle navn/etiketter i kartet, så navnene vises oppå
    const forsteNavn = (kart.getStyle().layers.find(l => l.type === "symbol") || {}).id;
    kart.addLayer({ id: "valgt-bygg", type: "fill", source: "valgt-bygg", paint: { "fill-color": inn.farge.adresse, "fill-opacity": 0.85 } }, forsteNavn);
    kart.addLayer({ id: "valgt-bygg-linje", type: "line", source: "valgt-bygg", paint: { "line-color": inn.farge.adresse, "line-width": 2 } }, forsteNavn);
    // fotsporene har jeg-ikonets form, snudd: stor sirkel foran (gangretningen), liten bak, hvit kant; venstre/høyre fot
    // forskyves sidelengs av laget (icon-offset), så begge bruker samme bilde
    for (const navn of ["spor-sko-v", "spor-sko-h"]) {
      if (kart.hasImage(navn)) continue;
      const fl = document.createElement("canvas"); fl.width = 64; fl.height = 96;
      const fg = fl.getContext("2d"); fg.scale(2, 2);
      fg.fillStyle = "#7C4DFF"; fg.strokeStyle = "#ffffff";
      for (const [y, r, lw] of [[15, 12, 4], [34, 5.5, 3.2]]) { fg.beginPath(); fg.arc(16, y, r, 0, 2 * Math.PI); fg.lineWidth = lw; fg.stroke(); fg.fill(); }
      kart.addImage(navn, fg.getImageData(0, 0, 64, 96), { pixelRatio: 4 });
    }
    kart.addSource("fotspor", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    kart.addLayer({
      id: "fotspor", type: "symbol", source: "fotspor",
      layout: { "icon-image": ["case", ["<", ["get", "side"], 0], "spor-sko-v", "spor-sko-h"], "icon-offset": ["case", ["<", ["get", "side"], 0], ["literal", [-4, 0]], ["literal", [4, 0]]], "icon-size": 0.33, "icon-rotate": ["get", "retning"], "icon-rotation-alignment": "map", "icon-allow-overlap": true, "icon-ignore-placement": true },
      paint: { "icon-opacity": ["interpolate", ["linear"], ["get", "alder"], 0, 0.9, 1, 0.12] }
    });
    tegnSpor();
    if (!kart._kantLytter) { kart._kantLytter = true; kart.on("zoomend", oppdaterMeg); }
    kart.addLayer({
      id: "steder-ikon", type: "symbol", source: "steder",
      layout: {
        "icon-image": ["case", ["==", ["get", "valgt"], true], ["concat", ["get", "ikon"], "-v"], ["get", "ikon"]],
        "icon-size": 0.82,
        "icon-allow-overlap": true, "icon-ignore-placement": true,
        "symbol-sort-key": ["case", ["==", ["get", "valgt"], true], 2, ["==", ["get", "aktiv"], true], 1, 0]
      },
      paint: { "icon-opacity": KART_OPAS() }
    });
    // W-merke på kartikonene er fjernet (unødvendig)
    kart.on("click", "steder-ikon", e => { if (ruteVelger || pxTreff(e.point)) return; const f = e.features[0]; bobleLL = f.geometry.coordinates.slice(); bobleFor = f.properties.pid; velgFraKart(f.properties.pid); });
    // bilder: kamera-ikon der hvert bilde ble tatt; det åpne bildet med valgt-ramme
    if (!kart.hasImage("bilde")) { for (const v of [false, true]) { const l = ikonBilde("#d81b60", "camera", v); kart.addImage(v ? "bilde-v" : "bilde", l.getContext("2d").getImageData(0, 0, l.width, l.height), { pixelRatio: 4 }); } }
    kart.addSource("bilder", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    kart.addLayer({ id: "bilder-ikon", type: "symbol", source: "bilder", layout: { "icon-image": ["case", ["==", ["get", "valgt"], true], "bilde-v", "bilde"], "icon-size": 0.82, "icon-allow-overlap": true, "icon-ignore-placement": true, "symbol-sort-key": ["case", ["==", ["get", "valgt"], true], 1, 0] }, paint: { "icon-opacity": KART_OPAS() } });
    kart.on("click", "bilder-ikon", e => ruteVelger || apneBilde(+e.features[0].properties.i));
    // guidemodus: stedene i guiden, farget etter type som på Wikivoyage
    kart.addSource("guide", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    kart.addLayer({ id: "guide-punkt", type: "circle", source: "guide", paint: { "circle-radius": ["case", ["==", ["get", "valgt"], true], 10, 7], "circle-color": ["get", "farge"], "circle-stroke-color": ["case", ["==", ["get", "valgt"], true], "#7C4DFF", "#fff"], "circle-stroke-width": ["case", ["==", ["get", "valgt"], true], 3, 2] } });
    kart.on("click", "guide-punkt", e => ruteVelger || guideVisSted(+e.features[0].properties.i));
    kart.on("mouseenter", "guide-punkt", () => { kart.getCanvas().style.cursor = "pointer"; });
    kart.on("mouseleave", "guide-punkt", () => { kart.getCanvas().style.cursor = ""; });
    kart.on("mouseenter", "bilder-ikon", () => { kart.getCanvas().style.cursor = "pointer"; });
    kart.on("mouseleave", "bilder-ikon", () => { kart.getCanvas().style.cursor = ""; });
    kart.on("mouseenter", "steder-ikon", () => { kart.getCanvas().style.cursor = "pointer"; });
    kart.on("mouseleave", "steder-ikon", () => { kart.getCanvas().style.cursor = ""; });
    oppdaterSteder();
    if (minPos) oppdaterMeg();
    if (!kart._etikettLytter) { kart._etikettLytter = true; kart.on("moveend", oppdaterSteder); kart.once("idle", oppdaterSteder); }
  }
  kart.on("load", leggKilder);
  // feil i kartet (kartfliser, høydedata, stil) vises i status; avbrutte fliser (du flyttet kartet) er ikke feil
  kart.on("error", e => { const m = (e && e.error && e.error.message) || ""; if (m && !/abort/i.test(m)) appFeilSett("Kart: " + m); });
  // målestokk nede til høyre: en strek med rund lengde (1, 2 eller 5 × 10ⁿ m) som følger zoomen
  // teksten står i et eget felt i merket og skrives bare ved endring
  function settMerkeTekst(el, t) {
    let sp = el.querySelector(":scope > .rmTekst"); if (!sp) { sp = document.createElement("span"); sp.className = "rmTekst"; el.appendChild(sp); }
    for (const n of [...el.childNodes]) if (n.nodeType === 3) n.remove();
    if (sp.textContent !== t) { sp.textContent = t; document.documentElement.style.setProperty("--maalB", el.offsetWidth + "px"); }   // kompassnåla står rett til venstre for teksten
  }
  function oppdaterMalestokk() {
    const el = document.getElementById("radiusMerke"); if (!el) return;
    const c = kart.getCenter(), mpp = 40075016.686 * Math.cos(c.lat * Math.PI / 180) / (512 * Math.pow(2, kart.getZoom()));
    const maks = mpp * 100; let m = Math.pow(10, Math.floor(Math.log10(maks)));
    if (maks >= 5 * m) m *= 5; else if (maks >= 2 * m) m *= 2;
    // under målestokken: kartramme / søkeradius i samme stil
    // ingen målestokk: bare radius, kartramme / søkeradius
    const iM = v => Math.round(v).toLocaleString("nb-NO") + " m";
    // guidemodus: rammen er guidens egen, så merket viser hva kartet faktisk dekker (halve den korteste siden, i meter)
    if (guide) {
      const b = synligeGrenser(), sor = b.getSouth(), nor = b.getNorth(), mid = (sor + nor) / 2;
      const hoy = (nor - sor) * 111320, bre = (b.getEast() - b.getWest()) * 111320 * Math.cos(mid * Math.PI / 180);
      settMerkeTekst(el, iM(Math.round(Math.min(hoy, bre) / 2 / 10) * 10));
      return;
    }
    settMerkeTekst(el, iM(HALF) + " / " + iM(SOK_RADIUS));
  }
  kart.on("move", oppdaterMalestokk); kart.on("load", oppdaterMalestokk); oppdaterMalestokk();

  // ===== TOPPER (karttypen Tur): innenfor kartutsnittet finnes toppene i høydedataene (samme Terrarium-data som høydekurvene).
  // For hver topp fylles området innenfor den innerste lukkede høydekurven (kurvenivået rett under toppen, med samme avstand mellom
  // kurvene som kartet viser: 20 m på zoom 12, 10 m på 13–14, 5 m fra 15). Omrisset regnes med «marching squares», så det følger kurven.
  // Topper som går ut over utsnittet (ringen er ikke lukket innenfor), fylles ikke. =====
  let topperJobb = 0, topperVent = 0;
  const topperHentBilde = url => new Promise(ok => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => ok(im); im.onerror = () => ok(null); im.src = url; });
  function oppdaterTopperSnart() { clearTimeout(topperVent); topperVent = setTimeout(oppdaterTopper, 250); }
  async function oppdaterTopper() {
    const src = kart.getSource("topper"); if (!src) return;
    const nr = ++topperJobb;
    if (vis("turX") !== "visible" || kart.getZoom() < 11.5) { src.setData({ type: "FeatureCollection", features: [] }); return; }
    // samme data som høydekurvene: kurveflisen på zoom zt (høyst 15) bygger på høydeflisen ett nivå under (overzoom 1), forstørret 2 × med
    // jevn overgang mellom pikslene (verdier i pikselsentrum). Gjør vi likt, havner fyllingen oppå kurven.
    const zk = kart.getZoom(), zt = Math.min(15, Math.max(12, Math.floor(zk))), I = zt < 13 ? 20 : zt < 15 ? 10 : 5;
    const b = kart.getBounds(), dx = (b.getEast() - b.getWest()) * 0.3, dy = (b.getNorth() - b.getSouth()) * 0.3;
    const w = b.getWest() - dx, e = b.getEast() + dx, n = b.getNorth() + dy, so = b.getSouth() - dy;
    const lx = (lon, z) => (lon + 180) / 360 * 256 * 2 ** z, ly = (lat, z) => { const t = Math.sin(lat * Math.PI / 180); return (0.5 - Math.log((1 + t) / (1 - t)) / (4 * Math.PI)) * 256 * 2 ** z; };
    const z = zt - 1; let tx0, tx1, ty0, ty1;
    const ramme = () => { tx0 = Math.floor(lx(w, z) / 256); tx1 = Math.floor(lx(e, z) / 256); ty0 = Math.floor(ly(n, z) / 256); ty1 = Math.floor(ly(so, z) / 256); };
    ramme(); if ((tx1 - tx0 + 1) * (ty1 - ty0 + 1) > 16) { src.setData({ type: "FeatureCollection", features: [] }); return; }
    const W0 = (tx1 - tx0 + 1) * 256, H0 = (ty1 - ty0 + 1) * 256, c = document.createElement("canvas"); c.width = W0; c.height = H0;
    const g = c.getContext("2d", { willReadFrequently: true }), jobber = [];
    for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++)
      jobber.push(topperHentBilde("https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" + z + "/" + tx + "/" + ty + ".png").then(im => { if (im) g.drawImage(im, (tx - tx0) * 256, (ty - ty0) * 256); }));
    await Promise.all(jobber);
    if (nr !== topperJobb) return;
    const d = g.getImageData(0, 0, W0, H0).data, h0 = new Float32Array(W0 * H0);
    for (let i = 0; i < W0 * H0; i++) { const j = i * 4; h0[i] = d[j + 3] ? d[j] * 256 + d[j + 1] + d[j + 2] / 256 - 32768 : -1e4; }
    // forstørring 2 × (bilineær, pikselsentrum mot pikselsentrum) til kurveflisens oppløsning
    const W = W0 * 2, H = H0 * 2, N = W * H, h = new Float32Array(N);
    for (let y = 0; y < H; y++) { const fy = Math.max(0, Math.min(H0 - 1.0001, (y + 0.5) / 2 - 0.5)), y0 = Math.floor(fy), v = fy - y0;
      for (let x = 0; x < W; x++) { const fx = Math.max(0, Math.min(W0 - 1.0001, (x + 0.5) / 2 - 0.5)), x0 = Math.floor(fx), u = fx - x0, i0 = y0 * W0 + x0;
        h[y * W + x] = (h0[i0] * (1 - u) + h0[i0 + 1] * u) * (1 - v) + (h0[i0 + W0] * (1 - u) + h0[i0 + W0 + 1] * u) * v; } }
    const tilLL = (px, py) => { const X = tx0 * 512 + px, Y = ty0 * 512 + py, nn = 512 * 2 ** z; return [X / nn * 360 - 180, 180 / Math.PI * Math.atan(Math.sinh(Math.PI - 2 * Math.PI * Y / nn))]; };
    // tatt = piksler i en topp som allerede er fylt; sett = stempel for hver fylling (hvilke piksler den har vært innom)
    const tatt = new Uint8Array(N), merket = new Int32Array(N), features = [];
    let stempel = 0;
    // toppkandidater: høyeste punkt i et 7 × 7-vindu, sortert høyest først
    const kand = [];
    for (let y = 3; y < H - 3; y++) for (let x = 3; x < W - 3; x++) {
      const i = y * W + x, v = h[i]; if (v < 1) continue;
      let topp = true; for (let yy = -3; yy <= 3 && topp; yy++) for (let xx = -3; xx <= 3; xx++) { if (!xx && !yy) continue; if (h[i + yy * W + xx] > v) { topp = false; break; } }
      if (topp) kand.push(i);
    }
    kand.sort((a, bb) => h[bb] - h[a]);
    const ko = new Int32Array(N);
    for (const p0 of kand) {
      if (tatt[p0] || features.length >= 300) continue;
      const L = Math.floor(h[p0] / I) * I; if (h[p0] - L < 0.01 || L <= 0) continue;
      // område over kurvenivået rundt toppen (fylling). Bare den innerste ringen fylles: når området når en høyere topp eller en topp som
      // allerede er fylt, er dette ikke en egen topp (det er en lavere ring rundt flere topper). Berører det kanten, er ringen ikke lukket innenfor utsnittet.
      stempel++;
      let a = 0, b2 = 0, kant = false, ikkeInnerst = false; ko[b2++] = p0; merket[p0] = stempel; const omr = [p0];
      while (a < b2 && !ikkeInnerst) { const i = ko[a++], x = i % W, y = (i / W) | 0; if (x === 0 || y === 0 || x === W - 1 || y === H - 1) kant = true;
        for (const j of [i - 1, i + 1, i - W, i + W]) { if (j < 0 || j >= N || merket[j] === stempel || h[j] < L) continue; if ((j % W === 0 && i % W === W - 1) || (i % W === 0 && j % W === W - 1)) continue;
          if (tatt[j] || h[j] > h[p0]) { ikkeInnerst = true; break; }
          merket[j] = stempel; ko[b2++] = j; omr.push(j); } }
      if (ikkeInnerst || kant || omr.length < 6) continue;
      for (const i of omr) tatt[i] = 1;
      // marching squares på feltet (h − L), bare innenfor området: gir den lukkede kurven rundt toppen
      let minx = W, miny = H, maxx = 0, maxy = 0; for (const i of omr) { const x = i % W, y = (i / W) | 0; if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; }
      // feltet utenfor området har sin ekte verdi (under kurven), så kanten legges der kurven faktisk går mellom pikslene – ikke langs pikselkantene.
      // Piksler utenfor området som likevel er over kurven (bare hjørne mot hjørne), regnes som så vidt under.
      const inn = new Set(omr), f = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return -1; const i = y * W + x, v = h[i] - L; return inn.has(i) ? v : Math.min(v, -0.001); };
      const segs = new Map(), nk = (x, y) => x.toFixed(3) + "," + y.toFixed(3);
      const leggTil = (p, q) => { const a1 = nk(p[0], p[1]), b1 = nk(q[0], q[1]); (segs.get(a1) || segs.set(a1, []).get(a1)).push(q); (segs.get(b1) || segs.set(b1, []).get(b1)).push(p); };
      for (let y = miny - 1; y <= maxy; y++) for (let x = minx - 1; x <= maxx; x++) {
        const v0 = f(x, y), v1 = f(x + 1, y), v2 = f(x + 1, y + 1), v3 = f(x, y + 1);
        const k = (v0 > 0 ? 8 : 0) | (v1 > 0 ? 4 : 0) | (v2 > 0 ? 2 : 0) | (v3 > 0 ? 1 : 0); if (!k || k === 15) continue;
        const t = (va, vb) => va / (va - vb);
        const T = [x + t(v0, v1), y], R2 = [x + 1, y + t(v1, v2)], B = [x + t(v3, v2), y + 1], Lp = [x, y + t(v0, v3)];
        const tab = { 1: [[Lp, B]], 2: [[B, R2]], 3: [[Lp, R2]], 4: [[T, R2]], 5: [[Lp, T], [B, R2]], 6: [[T, B]], 7: [[Lp, T]], 8: [[Lp, T]], 9: [[T, B]], 10: [[T, R2], [Lp, B]], 11: [[T, R2]], 12: [[Lp, R2]], 13: [[B, R2]], 14: [[Lp, B]] };
        for (const [p, q] of tab[k]) leggTil(p, q);
      }
      // segmentene settes sammen til ringer; den lengste ringen er omrisset
      const sett = new Set(); let best = null;
      for (const [start] of segs) {
        if (sett.has(start)) continue;
        const ring = []; let cur = start, prev = null;
        for (let s2 = 0; s2 < 200000; s2++) {
          sett.add(cur); const [cx, cy] = cur.split(",").map(Number); ring.push([cx, cy]);
          const nb = (segs.get(cur) || []).map(q => nk(q[0], q[1])).find(q => q !== prev && !sett.has(q)) || null;
          if (!nb) break; prev = cur; cur = nb;
        }
        if (ring.length > 3 && (!best || ring.length > best.length)) best = ring;
      }
      if (!best) continue;
      const ring = best.map(([x, y]) => tilLL(x + 0.5, y + 0.5)); ring.push(ring[0]);
      features.push({ type: "Feature", properties: { hoyde: L }, geometry: { type: "Polygon", coordinates: [ring] } });
    }
    if (nr !== topperJobb) return;
    src.setData({ type: "FeatureCollection", features });
  }
  kart.on("moveend", oppdaterTopperSnart);
  // kartets farger (også mørk modus) på ett kart: hovedkartet eller et minikart. Lag som ikke finnes i kartet, hoppes over.
  const sp = (k, id, e, v) => { if (k.getLayer(id)) k.setPaintProperty(id, e, v); };
  const sl = (k, id, e, v) => { if (k.getLayer(id)) k.setLayoutProperty(id, e, v); };
  const sf = (k, id, v) => { if (k.getLayer(id)) k.setFilter(id, v); };
  function fargeKart(k) {
    const { f, m: mF } = kartFarger();
    const veiKl = ["match", ["get", "class"], ["motorway","trunk","primary","secondary","tertiary","minor","service"], true, false];
    for (const id of ["vei-kant", "vei"]) sf(k, id, modus === "transport" ? ["all", veiKl, ["!=", ["get", "brunnel"], "tunnel"]] : veiKl);
    for (const id of ["x-sted-tur", "x-sted-by", "x-sted-tr", "x-vannnavn", "x-vannnavn-linje", "x-elvnavn", "x-parknavn-tur", "x-parknavn-by", "x-topp", "x-flynavn"]) if (k.getLayer(id)) sp(k, id, "text-halo-color", f.bakgrunn);
    sp(k, "bakgrunn", "background-color", f.bakgrunn);
    sp(k, "vann", "fill-color", f.vann);
    sp(k, "elv", "line-color", f.vann);
    for (const id of ["gront", "gront-park", "gront-skog"]) sp(k, id, "fill-color", f.gront);
    sp(k, "bygg", "fill-color", f.bygg);
    sp(k, "bygg", "fill-opacity", modus === "detaljert" ? 0 : 1);
    if (k.getLayer("bygg-linje")) sl(k, "bygg-linje", "visibility", modus === "detaljert" ? "none" : vis("bygg"));
    sp(k, "vei", "line-color", f.vei);
    sp(k, "sti", "line-color", f.sti);
    const m = mF;
    sp(k, "sti", "line-width", m.sti);
    sp(k, "bygg-linje", "line-color", m.byggLinje);
    sp(k, "vei-kant", "line-color", m.veiKant);
    sp(k, "vei-kant", "line-width", ["interpolate", ["linear"], ["zoom"], 15, 1.2 * m.k, 19, 8 * m.k]);
    sp(k, "vei", "line-width", ["interpolate", ["linear"], ["zoom"], 15, 0.6 * m.k, 19, 5.5 * m.k]);
    sl(k, "veinavn", "text-size", m.navnStr);
    sp(k, "veinavn", "text-color", f.tekst);
    sp(k, "veinavn", "text-halo-color", f.bakgrunn);
    if (k.getLayer("valgt-bygg")) {
      sp(k, "valgt-bygg", "fill-color", f.adresse);
      sp(k, "valgt-bygg-linje", "line-color", f.adresse);
    }
    if (k.getLayer("hoyde-linje")) {
      sp(k, "hoyde-linje", "line-color", f.hoyde);
      sp(k, "hoyde-tall", "text-color", f.hoyde);
      sp(k, "hoyde-tall", "text-halo-color", f.bakgrunn);
      sp(k, "hoyde-linje", "line-width", ["match", ["get", "level"], 1, 1.3 * m.hoydeBredde, 0.6 * m.hoydeBredde]);
    }
    morkeKartlag(f.bakgrunn, k);
    if (k === kart && window.solSkygge) window.solSkygge();   // skyggefargen følger bakgrunnen, og skyggene skjules i «Detaljert»
  }
  function brukUtseende() {
    // stilen er lastet når kartet først har lastet; isStyleLoaded() er false mens fliser lastes, og da ble kartbyttet ikke brukt
    if (!kartLastet && !kart.isStyleLoaded()) return;
    for (const key of Object.keys(LAG_IDS)) {
      const v = vis(key);
      for (const id of LAG_IDS[key]) if (kart.getLayer(id)) kart.setLayoutProperty(id, "visibility", v);
    }
    fargeKart(kart);
    // minikartene (veibeskrivelse/«Gå» og infokortet) følger samme farger og mørk modus som hovedkartet
    try { for (const m of [miniKart, utsnittKart]) if (m && m.isStyleLoaded()) fargeKart(m); } catch (e) {}
    lagre();
    oppdaterTopperSnart();
  }
  const MODUS_REKKE = ["standard", "detaljert", "tur", "by", "transport", "sykkel"];
  const MODUS_NAVN = { standard: "Standard", detaljert: "Detaljert", tur: "Tur", by: "By", transport: "Transport", sykkel: "Sykkel" };
  const MODUS_IKON = {
    sykkel: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M16 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M12 19v-4l-3 -3l5 -4l2 3h3"/><path d="M16 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg>',
    detaljert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17l-1 -.5l-6 3v-13l6 -3l6 3l6 -3v7.5"/><path d="M9 4v13"/><path d="M15 7v4"/><path d="M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M20.2 20.2l1.8 1.8"/></svg>',
    standard: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l6 -3l6 3l6 -3v13l-6 3l-6 -3l-6 3v-13"/><path d="M9 4v13"/><path d="M15 7v13"/></svg>',
    tur: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612"/><path d="M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2"/></svg>',
    by: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l18 0"/><path d="M5 21v-14l8 -4v18"/><path d="M19 21v-10l-6 -4"/><path d="M9 9l0 .01"/><path d="M9 12l0 .01"/><path d="M9 15l0 .01"/><path d="M9 18l0 .01"/></svg>',
    transport: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 17h-2v-11a1 1 0 0 1 1 -1h14a5 7 0 0 1 5 7v5h-2m-4 0h-8"/><path d="M16 5l1.5 7l4.5 0"/><path d="M2 10l15 0"/><path d="M7 5l0 5"/><path d="M12 5l0 5"/></svg>'
  };
  function visModusKnapper() {
    const b = VK.kartKnapp;
    b.innerHTML = MODUS_IKON[modus];
    b.title = "Karttype: " + MODUS_NAVN[modus] + " (trykk for å bytte)";
    b.setAttribute("aria-label", b.title);
  }
  visModusKnapper();
  VK.kartKnapp.addEventListener("click", () => {
    modus = MODUS_REKKE[(MODUS_REKKE.indexOf(modus) + 1) % MODUS_REKKE.length];
    inn = lesInn();
    visModusKnapper();
    brukUtseende();
    if (miniKart) miniKart.setStyle(lagStil(), { diff: false });
  });

  function avstand(a, b) {
    const cos = Math.cos(a.lat * Math.PI / 180);
    return Math.round(Math.hypot((b.lon - a.lon) * 111320 * cos, (b.lat - a.lat) * 111320));
  }
  const KATEGORI = {
    "telephone": "Service",
    "clock": "Service",
    "prison": "Samfunn",
    "courthouse": "Samfunn",
    "studio": "Service",
    
    "photo_booth": "Automat",
    "give_box": "Service",
    "shower": "Toalett",
    "device_charging_station": "Lading",
    "monastery": "Gudshus",
    "internet_cafe": "Kafé",
    "coworking_space": "Kontor",
    "fitness_station": "Trening",
    "bandstand": "Severdighet",
    "horse_riding": "Idrett",
    "escape_game": "Severdighet",
    "amusement_arcade": "Severdighet",
    "dance": "Trening",
    "hackerspace": "Samfunn",
    "schoolyard": "Lekeplass",
    "bowling_alley": "Idrett",
    "water_park": "Svømmehall",
    "miniature_golf": "Idrett",
    "bird_hide": "Utsikt",
    "fishing": "Natur",
    "resort": "Overnatting",
    "wayside_cross": "Minnesmerke",
    "boundary_stone": "Kulturminne",
    "castle": "Kulturminne",
    "fort": "Kulturminne",
    "manor": "Kulturminne",
    "milestone": "Kulturminne",
    "tomb": "Kulturminne",
    "wreck": "Kulturminne",
    "ship": "Kulturminne",
    "cannon": "Kulturminne",
    "citywalls": "Kulturminne",
    "locomotive": "Kulturminne",
    "aircraft": "Kulturminne",
    "photo": "Butikk",
    "craft": "Butikk",
    "fabric": "Butikk",
    "frame": "Butikk",
    "garden_centre": "Butikk",
    "curtain": "Butikk",
    "nutrition_supplements": "Butikk",
    "health_food": "Butikk",
    "wine": "Butikk",
    "coffee": "Butikk",
    "tea": "Butikk",
    "musical_instrument": "Butikk",
    "video_games": "Butikk",
    "hunting": "Butikk",
    "weapons": "Butikk",
    "boat": "Butikk",
    "motorcycle": "Butikk",
    "wholesale": "Butikk",
    "pawnbroker": "Butikk",
    "bookmaker": "Butikk",
    "e-cigarette": "Butikk",
    "stationery": "Butikk",
    "storage_rental": "Service",
    "marketplace": "Butikk",
    wikipedia: "Kultur", kulturminne: "Kultur", lhw: "Historie", sti: "Sti",
    supermarket: "Dagligvare", convenience: "Dagligvare", greengrocer: "Dagligvare", general: "Dagligvare",
    bakery: "Bakeri", butcher: "Mat", seafood: "Mat", confectionery: "Godteri", ice_cream: "Iskrem", alcohol: "Vinmonopol",
    cafe: "Kafé", restaurant: "Restaurant", fast_food: "Hurtigmat", bar: "Bar og pub", pub: "Bar og pub", food_court: "Restaurant",
    kiosk: "Kiosk", newsagent: "Kiosk",
    pharmacy: "Apotek", hospital: "Helse", clinic: "Helse", doctors: "Helse", dentist: "Helse", veterinary: "Helse",
    bank: "Bank", atm: "Minibank",
    fuel: "Bensinstasjon", charging_station: "Lading", parking: "Parkering", bicycle_parking: "Sykkel", 
    bus_stop: "Kollektiv", 
    school: "Skole", kindergarten: "Barnehage", university: "Skole", college: "Skole",
    hotel: "Overnatting", hostel: "Overnatting", guest_house: "Overnatting", apartment: "Overnatting",
    playground: "Lekeplass", park: "Park", garden: "Park", viewpoint: "Utsikt", picnic_site: "Rasteplass",
    place_of_worship: "Gudshus", library: "Bibliotek", community_centre: "Samfunn", social_facility: "Samfunn", townhall: "Rådhus",
    museum: "Museum", artwork: "Kunst", gallery: "Kunst", cinema: "Kino", theatre: "Teater",
    sports_centre: "Idrett", pitch: "Idrett", fitness_centre: "Trening", swimming_pool: "Svømmehall",
    clothes: "Klær", shoes: "Klær", hairdresser: "Frisør", beauty: "Frisør",
    car: "Bil", 
    doityourself: "Byggevare", hardware: "Byggevare", furniture: "Møbler", electronics: "Elektronikk", mobile_phone: "Elektronikk",
    books: "Bøker", florist: "Blomster", gift: "Gave", jewelry: "Smykker", optician: "Optiker",
    post_office: "Post", post_box: "Post", toilets: "Toalett", police: "Politi", fire_station: "Brannstasjon",
    recycling: "Gjenvinning", vending_machine: "Automat", information: "Informasjon", adresse: "Adresse",
    platform: "Kollektiv", bus_station: "Kollektiv", defibrillator: "Hjertestarter", "healthcare:pharmacy": "Apotek",
    "natural:peak": "Fjelltopp", "natural:hill": "Fjelltopp", "natural:spring": "Kilde", "natural:waterfall": "Foss",
    picnic_table: "Rasteplass", bbq: "Grillplass", firepit: "Grillplass", shelter: "Leskur", drinking_water: "Drikkevann", water_point: "Drikkevann",
    fountain: "Fontene", nature_reserve: "Park", dog_park: "Park", common: "Park", track: "Idrett", stadium: "Idrett", golf_course: "Idrett",
    ice_rink: "Idrett", sports_hall: "Idrett", boat_rental: "Båthavn", swimming_area: "Badeplass",
    beach_resort: "Badeplass", "natural:beach": "Badeplass", sauna: "Trening", memorial: "Minnesmerke", monument: "Minnesmerke",
    archaeological_site: "Kulturminne", ruins: "Kulturminne", building: "Kulturminne", heritage: "Kulturminne", church: "Gudshus",
    attraction: "Severdighet", zoo: "Severdighet", aquarium: "Severdighet", theme_park: "Severdighet",
    camp_site: "Overnatting", caravan_site: "Overnatting", chalet: "Overnatting", motel: "Overnatting", alpine_hut: "Overnatting", wilderness_hut: "Overnatting",
    laundry: "Rens", dry_cleaning: "Rens", tailor: "Rens", compressed_air: "Bil",
    parcel_locker: "Post", public_bookcase: "Bibliotek",
    events_venue: "Samfunn", arts_centre: "Kunst", music_school: "Skole", driving_school: "Skole", language_school: "Skole", childcare: "Barnehage",
    nursing_home: "Helse", grave_yard: "Gravplass", funeral_hall: "Gravplass", funeral_directors: "Gravplass",
    department_store: "Butikk", variety_store: "Butikk", mall: "Kjøpesenter", sports: "Sport", outdoor: "Sport", pet: "Dyr", toys: "Leker",
    beverages: "Dagligvare", deli: "Mat", farm: "Mat", chemist: "Parfymeri", cosmetics: "Parfymeri", perfumery: "Parfymeri", tobacco: "Kiosk",
    second_hand: "Bruktbutikk", charity: "Bruktbutikk", interior_decoration: "Møbler", houseware: "Møbler", kitchen: "Møbler", bed: "Møbler",
    paint: "Byggevare", trade: "Byggevare", computer: "Elektronikk", copyshop: "Service", travel_agency: "Reisebyrå",
    massage: "Frisør", tattoo: "Frisør", nails: "Frisør", ticket: "Billettsalg", lottery: "Kiosk", music: "Butikk", art: "Kunst",
    nightclub: "Bar og pub", biergarten: "Bar og pub", 
    dentist_clinic: "Helse", physiotherapist: "Helse", "healthcare:alternative": "Helse", hairdresser_supply: "Frisør",
    "natural:cave_entrance": "Natur", "natural:rock": "Natur", "natural:stone": "Natur", "natural:cape": "Natur", "natural:saddle": "Skar", "natural:arch": "Natur", "natural:scree": "Ur",
    "mm:cairn": "Varde", "mm:water_well": "Brønn", "pl:square": "Torg", "lu:allotments": "Parsellhage", "piste:nordic": "Skiløype",
    station: "Tog", halt: "Tog", tram_stop: "Bybane/trikk", ferry_terminal: "Ferje", ferry: "Ferje", taxi: "Taxi", taxi_stand: "Taxi",
    bicycle_rental: "Bysykkel", "kick-scooter_rental": "Sparkesykkel", bicycle_repair_station: "Sykkelverksted", bicycle: "Sykkelbutikk",
    motorcycle_parking: "MC-parkering", car_rental: "Bilutleie", car_sharing: "Bildeling", car_wash: "Bilvask", car_repair: "Bilverksted", tyres: "Bilverksted", car_parts: "Bilverksted",
    marina: "Båthavn", slipway: "Slipp", bench: "Benk",
    "tr:subway": "T-bane", "tr:ticket_machine": "Billettautomat", "tr:parking_machine": "Parkeringsautomat", "tr:aerialway": "Taubane", "tr:aerialway_station": "Taubane", "tr:aerodrome": "Flyplass", "tr:helipad": "Helikopterplass", "tr:toll": "Bomstasjon", "tr:rest_area": "Veirasteplass",
    "tr:disabled_parking": "HC-parkering", "tr:pier": "Brygge", "tr:crossing": "Fotgjengerfelt", "tr:traffic_signals": "Lyskryss", "tr:elevator": "Heis", "tr:steps": "Trapp",
    "tr:footbridge": "Gangbru", "tr:bridge": "Bru", "tr:underpass": "Undergang", "tr:tunnel": "Tunnel",
    "mm:observation_tower": "Utsiktstårn", "mm:lighthouse": "Fyr", "em:fire_hydrant": "Brannhydrant", "em:phone": "Nødtelefon", "em:life_ring": "Livbøye"
  };
  const HOVED = [
    ["Mat og drikke", ["Dagligvare", "Bakeri", "Mat", "Godteri", "Iskrem", "Vinmonopol", "Kafé", "Restaurant", "Hurtigmat", "Bar og pub", "Kiosk", "Drikkevann"]],
    ["Butikker", ["Butikk", "Kjøpesenter", "Klær", "Byggevare", "Møbler", "Elektronikk", "Bøker", "Blomster", "Gave", "Smykker", "Optiker", "Sport", "Dyr", "Leker", "Parfymeri", "Bruktbutikk", "Sykkelbutikk", "Bil"]],
    ["Helse", ["Apotek", "Helse", "Hjertestarter"]],
    ["Nødhjelp", ["Brannhydrant", "Nødtelefon", "Livbøye", "Brannstasjon", "Politi"]],
    ["Fritid og natur", ["Park", "Lekeplass", "Utsikt", "Rasteplass", "Leskur", "Grillplass", "Idrett", "Trening", "Svømmehall", "Badeplass", "Natur", "Benk", "Utsiktstårn", "Fyr", "Fjelltopp", "Kilde", "Foss", "Varde", "Brønn", "Ur", "Skar", "Torg", "Parsellhage", "Skiløype", "Fontene", "Brygge", "Museum", "Kunst", "Kino", "Teater", "Severdighet", "Minnesmerke", "Kulturminne", "Sti", "Overnatting", "Gudshus", "Gravplass", "Stedsnavn"]],
    ["Offentlig", ["Skole", "Barnehage", "Bibliotek", "Rådhus", "Samfunn", "Informasjon", "Toalett", "Gjenvinning"]],
    ["Tjenester", ["Bank", "Minibank", "Post", "Frisør", "Rens", "Reisebyrå", "Kontor", "Håndverk", "Service"]],
    // Transport-fanen
    ["Kollektiv", ["Kollektiv", "Tog", "T-bane", "Bybane/trikk", "Ferje", "Taubane", "Taxi", "Billettsalg"]],
    ["Sykkel og sparkesykkel", ["Sykkel", "Bysykkel", "Sparkesykkel", "Sykkelverksted"]],
    ["Bil og MC", ["Parkering", "MC-parkering", "HC-parkering", "Bensinstasjon", "Lading", "Bilvask", "Bilverksted", "Bomstasjon", "Veirasteplass", "Bilutleie", "Bildeling"]],
    ["Automat", ["Billettautomat", "Parkeringsautomat", "Automat"]],
    ["Båt og fly", ["Båthavn", "Slipp", "Flyplass", "Helikopterplass"]],
    ["Til fots", ["Fotgjengerfelt", "Lyskryss", "Heis", "Trapp", "Gangbru", "Undergang", "Bru", "Tunnel"]]
  ];
  // ===== SYNONYMER i søket: vanlige ord folk skriver, koblet til appens kategorier («buss» → Kollektiv). Mens du skriver, gir et ord som
  // passer kategorien som forslag; ved søk (Enter) teller ordene som om de sto på hvert sted i kategorien. Bare små bokstaver. =====
  const SYNONYMER = {
    "Kollektiv": "buss bussholdeplass busstopp holdeplass stoppested kollektivtransport rutebil",
    "Tog": "jernbane jernbanestasjon togstasjon stasjon",
    "T-bane": "tbane undergrunn metro",
    "Bybane/trikk": "bybane trikk sporvogn",
    "Ferje": "ferge ferjekai fergekai hurtigbåt",
    "Taxi": "drosje taxiholdeplass",
    "Taubane": "gondol kabelbane stolheis",
    "Dagligvare": "matbutikk dagligvarebutikk nærbutikk supermarked kolonial",
    "Bakeri": "baker bakst brød konditori",
    "Kafé": "kafe cafe kaffe kaffebar",
    "Restaurant": "spisested middag lunsj",
    "Hurtigmat": "gatekjøkken burger pizza kebab fastfood",
    "Bar og pub": "pub øl utested nattklubb",
    "Kiosk": "aviser tobakk",
    "Vinmonopol": "polet vin brennevin",
    "Godteri": "godis smågodt sjokolade",
    "Iskrem": "is",
    "Apotek": "medisin legemidler",
    "Helse": "lege legevakt legekontor sykehus tannlege helsestasjon fysioterapeut",
    "Hjertestarter": "defibrillator",
    "Minibank": "kontanter atm",
    "Bensinstasjon": "bensin diesel drivstoff",
    "Lading": "ladestasjon lader hurtiglader elbil",
    "Parkering": "parkere parkeringsplass p-plass",
    "HC-parkering": "handikapparkering",
    "Toalett": "do wc",
    "Post": "postkontor postkasse pakke pakkeautomat",
    "Lekeplass": "lek huske sklie",
    "Park": "grøntområde friområde",
    "Badeplass": "bade bading strand",
    "Svømmehall": "svømming basseng",
    "Trening": "treningssenter gym helsestudio",
    "Idrett": "fotball fotballbane idrettsplass ballbane",
    "Overnatting": "hotell hostel camping",
    "Gudshus": "kirke moské tempel synagoge",
    "Kunst": "galleri skulptur",
    "Utsikt": "utsiktspunkt",
    "Rasteplass": "piknik piknikbord",
    "Grillplass": "grill bålplass",
    "Drikkevann": "vannpost",
    "Sykkel": "sykkelparkering sykkelstativ",
    "Bysykkel": "sykkelutleie",
    "Sparkesykkel": "elsparkesykkel",
    "Gjenvinning": "resirkulering pant søppel avfall",
    "Politi": "politistasjon lensmann",
    "Brannstasjon": "brannvesen",
    "Frisør": "frisørsalong hårklipp barber",
    "Klær": "klesbutikk",
    "Bilverksted": "verksted dekk",
    "Skole": "grunnskole videregående universitet",
    "Fjelltopp": "topp fjell",
    "Benk": "sitteplass",
    "Kulturminne": "fornminne",
    "Brannhydrant": "hydrant",
    "Flyplass": "fly lufthavn",
    "Kjøpesenter": "senter storsenter"
  };
  const SYN_ORD = {};
  for (const [k, ord] of Object.entries(SYNONYMER)) SYN_ORD[k] = ord.split(" ");
  // ordet brukeren skriver: passer et synonym (fra 3 bokstaver: begynnelsen av ordet; kortere: hele ordet), gis ordet tilbake
  const synonymFor = (kat, q) => (SYN_ORD[kat] || []).find(o => q.length >= 3 ? o.startsWith(q) : o === q);
  const TRANSPORT_GRUPPER = new Set(["Kollektiv", "Sykkel og sparkesykkel", "Bil og MC", "Automat", "Båt og fly", "Til fots"]);
  // kategorier med svært mange punkter: vises på kartet bare når kategorien er valgt
  const MANGE_KAT = new Set(["Benk", "Brannhydrant", "Fotgjengerfelt", "Lyskryss", "Trapp", "Gangbru", "Undergang"]);
  const HOVED_AV = {};
  for (const [g, kats] of HOVED) for (const k of kats) HOVED_AV[k] = g;
  const HOPP = new Set(["waste_basket", "street_lamp", "traffic_signals", "crossing", "give_way", "stop", "street_cabinet", "surveillance", "parking_space", "parking_entrance", "grit_bin", "waste_disposal", "loading_dock", "vacuum_cleaner", "payment_terminal", "trolley_bay", "ticket_validator", "lounger", "table", "vacant", "charcoal_pile", "district", "hunting_stand", "dog_toilet", "watering_place", "sanitary_dump_station", "smoking_area", "bleachers", "outdoor_seating", "letter_box", "mailroom", "camp_pitch"]);
  const PREFIKS_KAT = { office: "Kontor", craft: "Håndverk", healthcare: "Helse", natural: "Natur", sted: "Stedsnavn" };
  // stedsnavn fra OSM (place=*) med norsk betegnelse
  const STED_TYPE = { city: "By", town: "Tettsted", village: "Bygd", hamlet: "Grend", suburb: "Bydel", quarter: "Bydel", borough: "Bydel", neighbourhood: "Strøk", city_block: "Kvartal", locality: "Stedsnavn", isolated_dwelling: "Gård", farm: "Gård", island: "Øy", islet: "Holme", square: "Plass", plot: "Område" };
  // ukjente verdier får kategori etter hvilken OSM-nøkkel de kom fra, så de ikke havner i «Annet»
  const TYPE_NOKKEL = Object.create(null);
  const NOKKEL_KAT = { shop: "Butikk", amenity: "Service", tourism: "Severdighet", leisure: "Park", historic: "Kulturminne" };
  function kategoriAv(type) {
    const k = kategoriRaa(type);
    return k === "Annet" && NOKKEL_KAT[TYPE_NOKKEL[type]] || k;
  }
  function kategoriRaa(type) {
    if (KATEGORI[type]) return KATEGORI[type];
    if (!type) return "Annet";
    const del = type.split(":");
    if (del.length > 1 && PREFIKS_KAT[del[0]]) return PREFIKS_KAT[del[0]];
    return "Annet";
  }
  var klassDreid = 0, kantInnM = 0;
  function tilKant(senter, punkt, radius) {
    const rx = typeof radius === "object" ? radius.x : radius;
    const ry = typeof radius === "object" ? radius.y : radius;
    const cos = Math.cos(senter.lat * Math.PI / 180);
    const dx = (punkt.lon - senter.lon) * 111320 * cos;
    const dy = (punkt.lat - senter.lat) * 111320;
    // «Retning opp»: rammen står dreid på skjermen, så «på kartet» regnes i skjermens retning (klassDreid, grader)
    const b = (typeof klassDreid === "number" ? klassDreid : 0) * Math.PI / 180, cb = Math.cos(b), sb = Math.sin(b);
    const sx = dx * cb - dy * sb, sy = dx * sb + dy * cb;
    const ax = Math.abs(sx), ay = Math.abs(sy);
    if (ax <= rx && ay <= ry) return { lat: punkt.lat, lon: punkt.lon, outside: false };
    // «Retning opp»: ikonet legges et halvt ikon innenfor kanten her (i meter), ikke i skjermpunkter etterpå, så det ligger fast når kartet dreier
    const inn = kantInnM;
    const scale = Math.min(ax ? (rx - inn) / ax : Infinity, ay ? (ry - inn) / ay : Infinity);
    return { lat: senter.lat + (dy * scale) / 111320, lon: senter.lon + (dx * scale) / (111320 * cos), outside: true };
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function meterTilGrader(lat, meter) {
    return { dLat: meter / 111320, dLon: meter / (111320 * Math.cos(lat * Math.PI / 180)) };
  }
  const TYPE_NAVN = {
    "tr:subway": "T-banestasjon", "tr:ticket_machine": "Billettautomat", "tr:parking_machine": "Parkeringsautomat", "tr:aerialway": "Taubane", "tr:aerialway_station": "Taubanestasjon", "tr:aerodrome": "Flyplass", "tr:helipad": "Helikopterplass", "tr:toll": "Bomstasjon", "tr:rest_area": "Rasteplass",
    "tr:disabled_parking": "HC-parkering", "tr:pier": "Brygge", "tr:crossing": "Fotgjengerfelt", "tr:traffic_signals": "Lyskryss", "tr:elevator": "Heis", "tr:steps": "Trapp",
    "tr:footbridge": "Gangbru", "tr:bridge": "Bru", "tr:underpass": "Undergang", "tr:tunnel": "Tunnel",
    "mm:observation_tower": "Utsiktstårn", "mm:lighthouse": "Fyr", "em:fire_hydrant": "Brannhydrant", "em:phone": "Nødtelefon", "em:life_ring": "Livbøye",
    supermarket: "Matbutikk", convenience: "Nærbutikk", greengrocer: "Frukt og grønt", general: "Landhandel", beverages: "Drikkevarer", bakery: "Bakeri", butcher: "Slakter", seafood: "Fiskebutikk", deli: "Delikatesse", farm: "Gårdsbutikk", confectionery: "Godtebutikk", ice_cream: "Iskrembar", alcohol: "Vinmonopol",
    cafe: "Kafé", restaurant: "Restaurant", food_court: "Matsal", fast_food: "Gatekjøkken", bar: "Bar", pub: "Pub", nightclub: "Nattklubb", biergarten: "Ølhage", kiosk: "Kiosk", newsagent: "Aviskiosk", tobacco: "Tobakksbutikk", lottery: "Lotteri", pharmacy: "Apotek", "healthcare:pharmacy": "Apotek", bank: "Bank",
    university: "Universitet", college: "Høgskole", music_school: "Musikkskole", driving_school: "Trafikkskole", language_school: "Språkskole", park: "Park", garden: "Hage", nature_reserve: "Naturreservat", dog_park: "Hundepark", common: "Allmenning", viewpoint: "Utsiktspunkt", picnic_site: "Rasteplass",
    place_of_worship: "Gudshus", church: "Kirke", library: "Bibliotek", public_bookcase: "Bokskap", community_centre: "Samfunnshus", social_facility: "Sosialtjeneste", events_venue: "Selskapslokale", townhall: "Rådhus", museum: "Museum", artwork: "Kunstverk", gallery: "Galleri", arts_centre: "Kultursenter", art: "Kunstbutikk", cinema: "Kino", theatre: "Teater",
    sports_centre: "Idrettsanlegg", pitch: "Bane", track: "Bane", stadium: "Stadion", golf_course: "Golfbane", ice_rink: "Skøytebane", sports_hall: "Idrettshall", fitness_centre: "Treningssenter", sauna: "Badstue", swimming_pool: "Svømmebasseng",
    clothes: "Klesbutikk", shoes: "Skobutikk", hairdresser: "Frisør", beauty: "Skjønnhetssalong", massage: "Massasje", tattoo: "Tatovør", nails: "Neglsalong", hairdresser_supply: "Frisørutstyr",
    car: "Bilforhandler", car_repair: "Bilverksted", car_wash: "Bilvask", car_rental: "Bilutleie", car_sharing: "Bildeling", car_parts: "Bildeler", tyres: "Dekkforhandler", compressed_air: "Luftpumpe",
    doityourself: "Byggevarehus", hardware: "Jernvarehandel", paint: "Fargehandel", trade: "Byggevarer", furniture: "Møbelbutikk", interior_decoration: "Interiørbutikk", houseware: "Kjøkkenutstyr", kitchen: "Kjøkkenbutikk", bed: "Sengebutikk",
    electronics: "Elektronikkbutikk", mobile_phone: "Mobilbutikk", computer: "Databutikk", books: "Bokhandel", florist: "Blomsterbutikk", gift: "Gavebutikk", jewelry: "Gullsmed", optician: "Optiker", police: "Politistasjon", fire_station: "Brannstasjon",
    bus_station: "Busstasjon", ferry: "Ferje", halt: "Stoppested", taxi_stand: "Taxiholdeplass", bbq: "Grill", firepit: "Bålplass", water_point: "Vannpost", fountain: "Fontene", marina: "Båthavn", slipway: "Båtslipp", boat_rental: "Båtutleie", swimming_area: "Badeplass", beach_resort: "Badeplass",
    memorial: "Minnesmerke", monument: "Monument", archaeological_site: "Fornminne", ruins: "Ruin", building: "Historisk bygning", heritage: "Vernet objekt", attraction: "Attraksjon", zoo: "Dyrepark", aquarium: "Akvarium", theme_park: "Fornøyelsespark",
    laundry: "Vaskeri", dry_cleaning: "Renseri", tailor: "Skredder", motorcycle_parking: "Motorsykkelparkering", parcel_locker: "Pakkeautomat", childcare: "Barnepass", nursing_home: "Sykehjem", dentist_clinic: "Tannklinikk", physiotherapist: "Fysioterapeut",
    grave_yard: "Gravplass", funeral_hall: "Gravkapell", funeral_directors: "Begravelsesbyrå", department_store: "Varehus", variety_store: "Lavprisbutikk", music: "Musikkbutikk", mall: "Kjøpesenter", sports: "Sportsbutikk", outdoor: "Friluftsbutikk", pet: "Dyrebutikk", toys: "Lekebutikk",
    chemist: "Parfymeri", cosmetics: "Kosmetikk", perfumery: "Parfymeri", second_hand: "Bruktbutikk", charity: "Gjenbruksbutikk", copyshop: "Kopisenter", travel_agency: "Reisebyrå",
    hospital: "Sykehus", clinic: "Legesenter", doctors: "Legekontor", dentist: "Tannlege", veterinary: "Dyrlege",
    "healthcare:physiotherapist": "Fysioterapeut", "healthcare:psychotherapist": "Psykolog", "healthcare:optometrist": "Optiker", "healthcare:laboratory": "Laboratorium", "healthcare:rehabilitation": "Rehabilitering", "healthcare:centre": "Helsesenter", "healthcare:alternative": "Alternativ behandling", "healthcare:podiatrist": "Fotterapeut", "healthcare:audiologist": "Hørselssenter", "healthcare:midwife": "Jordmor", "healthcare:nurse": "Helsesykepleier", "healthcare:blood_donation": "Blodbank", "healthcare:dialysis": "Dialyse", "healthcare:counselling": "Samtaletilbud", "healthcare:vaccination_centre": "Vaksinesenter",
    hotel: "Hotell", hostel: "Vandrerhjem", guest_house: "Gjestehus", motel: "Motell", apartment: "Ferieleilighet", camp_site: "Campingplass", caravan_site: "Bobilplass", chalet: "Hytte", alpine_hut: "Fjellhytte", wilderness_hut: "Ubetjent hytte",
    "telephone": "Telefonkiosk",
    "clock": "Klokke",
    "prison": "Fengsel",
    "courthouse": "Tinghus",
    "studio": "Studio",
    "kick-scooter_rental": "Sparkesykkelutleie",
    "photo_booth": "Fotoautomat",
    "give_box": "Gibod",
    "shower": "Dusj",
    "device_charging_station": "Mobillading",
    "monastery": "Kloster",
    "internet_cafe": "Internettkafé",
    "coworking_space": "Kontorfellesskap",
    "fitness_station": "Treningsapparat",
    "bandstand": "Musikkpaviljong",
    "horse_riding": "Ridesenter",
    "escape_game": "Escape room",
    "amusement_arcade": "Spillehall",
    "dance": "Dansested",
    "hackerspace": "Hackerspace",
    "schoolyard": "Skolegård",
    "bowling_alley": "Bowling",
    "water_park": "Badeland",
    "miniature_golf": "Minigolf",
    "bird_hide": "Fugletårn",
    "fishing": "Fiskeplass",
    "resort": "Feriested",
    "wayside_cross": "Kors",
    "boundary_stone": "Grensestein",
    "castle": "Borg",
    "fort": "Festning",
    "manor": "Herregård",
    "milestone": "Milestein",
    "tomb": "Grav",
    "wreck": "Vrak",
    "ship": "Historisk skip",
    "cannon": "Kanon",
    "citywalls": "Bymur",
    "locomotive": "Lokomotiv",
    "aircraft": "Historisk fly",
    "photo": "Fotobutikk",
    "craft": "Hobbybutikk",
    "fabric": "Stoffbutikk",
    "frame": "Rammeverksted",
    "garden_centre": "Hagesenter",
    "curtain": "Gardinbutikk",
    "nutrition_supplements": "Kosttilskudd",
    "health_food": "Helsekost",
    "wine": "Vinbutikk",
    "coffee": "Kaffebutikk",
    "tea": "Tebutikk",
    "musical_instrument": "Musikkinstrumenter",
    "video_games": "Dataspill",
    "hunting": "Jaktbutikk",
    "weapons": "Våpenbutikk",
    "boat": "Båtbutikk",
    "motorcycle": "Motorsykkelbutikk",
    "wholesale": "Engros",
    "pawnbroker": "Pantelåner",
    "bookmaker": "Spill og tipping",
    "e-cigarette": "E-sigaretter",
    "stationery": "Papirhandel",
    "storage_rental": "Lagerutleie",
    "marketplace": "Torg",
    wikipedia: "Wikipedia-artikkel", kulturminne: "Fredet bygning", sti: "Sti eller turvei",
    bicycle_parking: "Sykkelparkering", bicycle_rental: "Sykkelutleie", bicycle_repair_station: "Sykkelverksted (selvbetjent)", "shop:bicycle": "Sykkelbutikk", bicycle: "Sykkelbutikk",
    parking: "Parkeringsplass", parking_space: "Parkeringsplass", parking_entrance: "Innkjøring til parkering", charging_station: "Ladestasjon", fuel: "Bensinstasjon",
    bus_stop: "Busstopp", platform: "Holdeplass", station: "Stasjon", tram_stop: "Bybanestopp", ferry_terminal: "Fergeleie", taxi: "Taxiholdeplass", shelter: "Leskur",
    bench: "Benk", picnic_table: "Bord og benk", waste_basket: "Søppelkasse", recycling: "Gjenvinningsstasjon", toilets: "Toalett", drinking_water: "Drikkevann",
    post_box: "Postkasse", post_office: "Postkontor", atm: "Minibank", vending_machine: "Automat", defibrillator: "Hjertestarter", playground: "Lekeplass",
    "natural:rock": "Stein", "natural:stone": "Stein", "natural:cave_entrance": "Hule", "natural:cape": "Odde", "natural:saddle": "Skar", "natural:arch": "Steinbue", "natural:scree": "Ur",
    "mm:cairn": "Varde", "mm:water_well": "Brønn", "pl:square": "Torg", "lu:allotments": "Parsellhage", "piste:nordic": "Skiløype",
    "natural:peak": "Fjelltopp", "natural:hill": "Haug", "natural:spring": "Kilde", "natural:waterfall": "Foss", "natural:beach": "Strand",
    information: "Informasjon", ticket: "Billettautomat", "shop:ticket": "Billettsalg", kindergarten: "Barnehage", school: "Skole"
  };
  const INFO_TYPE = { board: "Informasjonstavle", map: "Kart", guidepost: "Veiviser", office: "Turistkontor", terminal: "Infoskjerm", visitor_centre: "Besøkssenter", tactile_map: "Taktilt kart", tactile_model: "Taktil modell", route_marker: "Rutemerke", audioguide: "Lydguide" };
  const TAVLE_TYPE = { history: "Historie", nature: "Natur", wildlife: "Dyreliv", plants: "Planter", geology: "Geologi", notice: "Oppslag", public_transport: "Kollektivtrafikk", sport: "Idrett", tourism: "Turisme", welcome: "Velkomst", rules: "Regler", map: "Kart", hiking: "Turer", forestry: "Skogbruk", archaeology: "Arkeologi", memorial: "Minne" };
  const BANE = { soccer: "Fotballbane", basketball: "Basketballbane", tennis: "Tennisbane", volleyball: "Volleyballbane", beachvolleyball: "Sandvolleyballbane", handball: "Håndballbane", athletics: "Friidrettsbane", running: "Løpebane", skateboard: "Skatepark", ice_skating: "Skøytebane", ice_hockey: "Ishockeybane", bandy: "Bandybane", golf: "Golfbane", multi: "Flerbruksbane", table_tennis: "Bordtennisbord", boules: "Boulebane", climbing: "Klatrevegg", padel: "Padelbane", american_football: "Amerikansk fotballbane", equestrian: "Ridebane", shooting: "Skytebane", basketball_hoop: "Basketkurv", bmx: "BMX-bane", cycling: "Sykkelbane", pump_track: "Pumptrack", rugby_union: "Rugbybane", cricket: "Cricketbane", baseball: "Baseballbane", floorball: "Innebandybane", swimming: "Svømmebasseng", fitness: "Treningsapparater", calisthenics: "Treningspark", disc_golf: "Frisbeegolf", futsal: "Futsalbane" };
  const PARK_TYPE = { "multi-storey": "Parkeringshus", underground: "Parkeringskjeller", surface: "Parkeringsplass", street_side: "Gateparkering", lane: "Gateparkering", on_kerb: "Gateparkering", half_on_kerb: "Gateparkering", garage_boxes: "Garasjeanlegg", carports: "Carport", rooftop: "Takparkering", layby: "Lomme" };
  const PARK_ADG = { private: "privat", customers: "kun kunder", residents: "kun beboere", permit: "med tillatelse", destination: "kun til mål", delivery: "kun levering" };
  const KUNST_TYPE = { sculpture: "Skulptur", statue: "Statue", bust: "Byste", mural: "Veggmaleri", painting: "Maleri", installation: "Installasjon", relief: "Relieff", graffiti: "Graffiti", stone: "Steinskulptur", mosaic: "Mosaikk", fountain: "Fontene", architecture: "Arkitektur", street_art: "Gatekunst", land_art: "Landskapskunst", photograph: "Fotografi", tile: "Flisekunst" };
  const MINNE_TYPE = { plaque: "Minneplate", blue_plaque: "Minneplate", stolperstein: "Snublestein", war_memorial: "Krigsminne", statue: "Statue", bust: "Byste", stone: "Minnestein", obelisk: "Obelisk", cross: "Minnekors", sculpture: "Skulptur", bench: "Minnebenk", tree: "Minnetre", stele: "Bautastein", ghost_bike: "Minnesykkel" };
  const LE_TYPE = { lean_to: "Gapahuk", picnic_shelter: "Rasteskur", public_transport: "Busskur", basic_hut: "Enkel hytte", weather_shelter: "Værskur", rock_shelter: "Heller", gazebo: "Paviljong", sun_shelter: "Solskjerm", field_shelter: "Dyreskur" };
  // presis type ut fra OSM-undertagger (null = ingen bedre enn kategorien)
  function detaljType(s) {
    const t = s.tags || {}, f = v => String(v || "").split(";")[0].trim();
    if ((s.type === "pitch" || s.type === "track") && BANE[f(t.sport)]) return BANE[f(t.sport)];
    if (s.type === "parking") { const b = PARK_TYPE[t.parking] || "Parkeringsplass", a = PARK_ADG[t.access]; return a ? b + " (" + a + ")" : b; }
    if (s.type === "artwork" && KUNST_TYPE[f(t.artwork_type)]) return KUNST_TYPE[f(t.artwork_type)];
    if ((s.type === "memorial" || s.type === "monument") && MINNE_TYPE[f(t.memorial)]) return MINNE_TYPE[f(t.memorial)];
    if (s.type === "shelter" && LE_TYPE[t.shelter_type]) return LE_TYPE[t.shelter_type];
    if (s.type === "information" && INFO_TYPE[t.information]) return INFO_TYPE[t.information];
    return null;
  }
  function visningsnavn(s) {
    if (s.name) return s.name + (s.antall > 1 ? " (" + s.antall + ")" : "");
    const t = s.tags || {};
    if (s.type === "bicycle_rental" && /bysykkel/i.test((t.network || "") + " " + (t.operator || "") + " " + (t.brand || ""))) return "Bysykkelstasjon";
    if (s.type === "bicycle_parking" && t.bicycle_parking === "shed") return "Sykkelskur";
    if (s.type === "recycling" && t.recycling_type === "container") return "Gjenvinningscontainer";
    if (s.type === "artwork" && t.artist_name && !t.name) return (detaljType(s) || "Kunstverk") + " av " + t.artist_name;
    if (s.type !== "information" && detaljType(s)) return detaljType(s);
    if (s.type === "information") { const b = String(t.description || t.inscription || "").trim(); const n = INFO_TYPE[t.information] || (b ? (b.length > 40 ? b.slice(0, 38).trim() + " …" : b) : t.board_type ? "Tavle" : "Infopunkt"); return n + (s.antall > 1 ? " (" + s.antall + ")" : ""); }
    return TYPE_NAVN[s.type] || OSM_TYPE_NAVN(s.type) || "";
  }
  // undertype som ikke har norsk navn: bruk OSM-verdien (office:law_firm -> «Law firm») heller enn kategorinavnet
  function OSM_TYPE_NAVN(type) { const v = String(type || "").split(":").pop().replace(/_/g, " "); return v ? v[0].toUpperCase() + v.slice(1) : ""; }
  const JA_NEI = { yes: "Ja", no: "Nei", limited: "Delvis", only: "Ja" };
  const STATIV = { stands: "Bøylestativ", wall_loops: "Hjulholdere", rack: "Stativ", shed: "Skur", building: "I bygning", lockers: "Skap", bollards: "Pullerter", ground_slots: "Hjulspor", anchors: "Forankring", two_tier: "To etasjer", informal: "Uformell" };
  const OSM_ORD = {
    access: { yes: "Åpen for alle", public: "Åpen for alle", permissive: "Tillatt", private: "Privat", customers: "Kun kunder", no: "Ikke tillatt", destination: "Kun til mål", residents: "Kun beboere", permit: "Med tillatelse" },
    building: { house: "Enebolig", detached: "Enebolig", semidetached_house: "Tomannsbolig", terrace: "Rekkehus", apartments: "Boligblokk", residential: "Bolig", dormitory: "Studentbolig", commercial: "Næringsbygg", retail: "Forretningsbygg", office: "Kontorbygg", industrial: "Industribygg", warehouse: "Lager", school: "Skole", kindergarten: "Barnehage", university: "Universitet", college: "Høyskole", hospital: "Sykehus", church: "Kirke", chapel: "Kapell", garage: "Garasje", garages: "Garasjer", shed: "Bod", cabin: "Hytte", hotel: "Hotell", public: "Offentlig bygg", civic: "Offentlig bygg", train_station: "Stasjon", sports_hall: "Idrettshall", parking: "Parkeringshus", farm: "Gårdsbygning", barn: "Låve", roof: "Tak", hut: "Hytte", service: "Teknisk bygg", construction: "Under bygging" },
    material: { wood: "Tre", brick: "Murstein", concrete: "Betong", stone: "Stein", glass: "Glass", steel: "Stål", metal: "Metall", plaster: "Puss", timber_framing: "Bindingsverk", reinforced_concrete: "Armert betong", granite: "Granitt", plastic: "Plast" },
    surface: { asphalt: "Asfalt", paved: "Fast dekke", gravel: "Grus", fine_gravel: "Fin grus", grass: "Gress", sand: "Sand", dirt: "Jord", ground: "Jord", wood: "Tre", concrete: "Betong", paving_stones: "Belegningsstein", sett: "Brostein", artificial_turf: "Kunstgress", rubber: "Gummi", compacted: "Komprimert grus", unpaved: "Uten fast dekke", tartan: "Tartan" },
    parking: { surface: "På bakken", underground: "Under bakken", "multi-storey": "Parkeringshus", street_side: "Ved veien", lane: "Langs veien", rooftop: "På taket", carports: "Carport" },
    dog: { yes: "Tillatt", no: "Ikke tillatt", leashed: "I bånd", unleashed: "Uten bånd" },
    takeaway: { yes: "Ja", no: "Nei", only: "Kun takeaway" },
    sport: { soccer: "Fotball", basketball: "Basketball", tennis: "Tennis", volleyball: "Volleyball", beachvolleyball: "Sandvolleyball", handball: "Håndball", swimming: "Svømming", running: "Løping", athletics: "Friidrett", skiing: "Ski", climbing: "Klatring", fitness: "Trening", multi: "Flere idretter", table_tennis: "Bordtennis", skateboard: "Skateboard", ice_skating: "Skøyter", golf: "Golf", boules: "Boule", equestrian: "Ridning", bmx: "BMX", padel: "Padel" },
    religion: { christian: "Kristen", muslim: "Muslimsk", jewish: "Jødisk", buddhist: "Buddhistisk", hindu: "Hinduistisk" },
    denomination: { lutheran: "Luthersk", catholic: "Katolsk", roman_catholic: "Romersk-katolsk", pentecostal: "Pinsebevegelsen", baptist: "Baptist", methodist: "Metodist", orthodox: "Ortodoks", evangelical: "Evangelisk" }
  };
  // lister: bare første ord med stor forbokstav (forkortelser som «WC» og egennavn som «Vipps» står urørt)
  const EGENNAVN = /^(Visa|Mastercard|Amex|Vipps|Apple Pay|Google Pay|Wi-Fi)$/;
  function smaaEtter(liste) { return liste.map((x, i) => i && !EGENNAVN.test(x) && /^[A-ZÆØÅ][a-zæøåé]/.test(x) ? x[0].toLowerCase() + x.slice(1) : x).join(", "); }
  const BETALING = { cash: "kontant", coins: "mynter", notes: "sedler", cards: "kort", debit_cards: "bankkort", credit_cards: "kredittkort", visa: "Visa", mastercard: "Mastercard", american_express: "Amex", contactless: "kontaktløs", vipps: "Vipps", apple_pay: "Apple Pay", google_pay: "Google Pay", app: "app", invoice: "faktura" };
  const KOST = { vegetarian: "vegetar", vegan: "vegansk", gluten_free: "glutenfri", lactose_free: "laktosefri", halal: "halal", kosher: "kosher" };
  const RESIRK = { glass: "glass", glass_bottles: "glassflasker", cans: "bokser", paper: "papir", cardboard: "papp", plastic: "plast", plastic_packaging: "plastemballasje", clothes: "klær", shoes: "sko", batteries: "batterier", metal: "metall", scrap_metal: "metall", electrical_items: "elektrisk avfall", small_appliances: "småelektronikk", wood: "trevirke", green_waste: "hageavfall", organic: "matavfall", beverage_cartons: "drikkekartonger" };
  const SALG = { drinks: "drikke", sweets: "godteri", food: "mat", cigarettes: "sigaretter", parking_tickets: "parkeringsbilletter", public_transport_tickets: "billetter", coffee: "kaffe", water: "vann", newspapers: "aviser", bread: "brød", milk: "melk", ice_cream: "is", condoms: "kondomer", excrement_bags: "hundeposer" };
  const KJOKKEN = { coffee_shop: "kaffebar", cake: "kaker", pizza: "pizza", burger: "burger", sushi: "sushi", kebab: "kebab", indian: "indisk", chinese: "kinesisk", thai: "thai", italian: "italiensk", japanese: "japansk", mexican: "meksikansk", vietnamese: "vietnamesisk", korean: "koreansk", lebanese: "libanesisk", turkish: "tyrkisk", greek: "gresk", french: "fransk", american: "amerikansk", asian: "asiatisk", regional: "lokal", norwegian: "norsk", seafood: "sjømat", fish: "fisk", fish_and_chips: "fisk og chips", chicken: "kylling", sandwich: "sandwich", ice_cream: "is", steak_house: "biff", noodle: "nudler", ramen: "ramen", bagel: "bagel", donut: "smultringer", crepe: "crêpes", tapas: "tapas", vegetarian: "vegetar", vegan: "vegansk", breakfast: "frokost", hot_dog: "pølser", juice: "juice", tea: "te", bubble_tea: "bubble tea", international: "internasjonal", mediterranean: "middelhavsmat", spanish: "spansk", ethiopian: "etiopisk", nepalese: "nepalsk", pakistani: "pakistansk", persian: "persisk", middle_eastern: "midtøsten" };
  const KONTAKT = { type2: "Type 2", type2_combo: "CCS", chademo: "CHAdeMO", tesla_supercharger: "Tesla", schuko: "Schuko", type1: "Type 1" };
  function aapningNorsk(v) {
    return v.replace(/\bMo\b/g, "man").replace(/\bTu\b/g, "tir").replace(/\bWe\b/g, "ons").replace(/\bTh\b/g, "tor").replace(/\bFr\b/g, "fre").replace(/\bSa\b/g, "lør").replace(/\bSu\b/g, "søn").replace(/\bPH\b/g, "helligdager").replace(/\boff\b/g, "stengt").replace(/\bclosed\b/g, "stengt").replace(/24\/7/g, "døgnåpent").replace(/;\s*/g, "; ");
  }
  const SJEKK_FELT = { opening_hours: "Åpningstider", wheelchair: "Rullestol", "toilets:wheelchair": "HC-toalett", capacity: "Plasser", shelter: "Leskur", bench: "Benk", toilets: "Toalett", outdoor_seating: "Uteservering", cuisine: "Kjøkken", internet_access: "Internett", fee: "Avgift", lit: "Belysning", operator: "Operatør", brand: "Merke", departures_board: "Avgangstavle", vending: "Selger", atm: "Minibank" };
  const UTSATT_AMENITY = new Set(["restaurant", "cafe", "fast_food", "bar", "pub", "ice_cream", "food_court", "biergarten", "nightclub", "pharmacy", "bank", "atm", "post_office", "fuel", "charging_station", "vending_machine", "bicycle_rental", "car_rental", "dentist", "doctors", "clinic", "veterinary", "cinema", "theatre", "library", "marketplace", "car_wash", "internet_cafe"]);
  function endringsUtsatt(t) { return !!(t.shop || t.craft || t.office || t.healthcare || UTSATT_AMENITY.has(t.amenity) || /^(hotel|hostel|guest_house|motel)$/.test(t.tourism || "") || /^(fitness_centre|sports_centre)$/.test(t.leisure || "")); }
  function aarSiden(d) { const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(d || ""); if (!m) return 0; return (Date.now() - Date.UTC(+m[1], (+m[2] || 1) - 1, +m[3] || 1)) / 31557600000; }
  function datoTekst(d) {
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(d || "");
    if (!m) return null;
    const MND = ["jan.", "feb.", "mars", "apr.", "mai", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "des."];
    const tekst = m[3] ? (+m[3]) + ". " + MND[+m[2] - 1] + " " + m[1] : m[2] ? MND[+m[2] - 1] + " " + m[1] : m[1];
    const a = aarSiden(d);
    return tekst + (a >= 1 ? ", " + Math.floor(a) + " år siden" : a >= 1 / 12 ? ", " + Math.floor(a * 12) + " mnd. siden" : "");
  }
  // enkel tolkning av opening_hours: «Mo-Fr 09:00-20:00; Sa 10:00-18:00; Su off», «24/7»
  // gir null hvis noe ikke kan tolkes, da vises ingen status
  function aapenNaa(oh, naa) {
    naa = naa || new Date();
    const v = String(oh).trim();
    if (v === "24/7") return { aapen: true, tekst: "Åpen nå · døgnåpent" };
    const DG = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    const uke = [[], [], [], [], [], [], []];
    for (let del of v.split(";")) {
      del = del.trim(); if (!del) continue;
      if (/^PH\b/.test(del)) continue;
      const m = del.match(/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?)+)?\s*(.*)$/);
      if (!m) return null;
      let dager = [0, 1, 2, 3, 4, 5, 6];
      if (m[1]) { dager = []; for (const d of m[1].split(",").filter(Boolean)) { const [x, y] = d.split("-").map(k => DG.indexOf(k)); if (y == null) dager.push(x); else for (let i = x; ; i = (i + 1) % 7) { dager.push(i); if (i === y) break; } } }
      const rest = m[2].trim();
      if (/^(off|closed)$/i.test(rest)) { for (const d of dager) uke[d] = []; continue; }
      const tider = [];
      for (const r of rest.split(",")) { const q = r.trim().match(/^(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/); if (!q) return null; tider.push([+q[1] * 60 + +q[2], +q[3] * 60 + +q[4]]); }
      if (!tider.length) return null;
      for (const d of dager) uke[d] = tider;
    }
    const kl = x => String(Math.floor(x / 60) % 24).padStart(2, "0") + ":" + String(x % 60).padStart(2, "0");
    const dag = naa.getDay(), min = naa.getHours() * 60 + naa.getMinutes();
    // åpent over midnatt fra i går
    for (const [a, b] of uke[(dag + 6) % 7]) if (b <= a && min < b) return { aapen: true, tekst: "Åpen nå · stenger kl. " + kl(b) };
    for (const [a, b] of uke[dag]) { const slutt = b <= a ? b + 1440 : b; if (min >= a && min < slutt) return { aapen: true, tekst: "Åpen nå · stenger kl. " + kl(slutt) }; }
    const NAVN = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];
    for (let i = 0; i < 7; i++) {
      const d = (dag + i) % 7, neste = uke[d].map(x => x[0]).filter(a => i > 0 || a > min).sort((x, y) => x - y)[0];
      if (neste != null) return { aapen: false, tekst: "Stengt · åpner " + (i === 0 ? "kl. " : i === 1 ? "i morgen kl. " : NAVN[d] + " kl. ") + kl(neste) };
    }
    return null;
  }
  function infoFelt(s) {
    const t = s.tags || {};
    const f = [];
    const legg = (navn, v, kl) => { if (v !== undefined && v !== null && String(v).trim()) { const x = String(v).trim(); f.push([navn, /^[a-zæøåé]/.test(x) && !/^(www\.|e-?post|https?:)/i.test(x) ? x[0].toUpperCase() + x.slice(1) : x, kl || ""]); } };
    const jn = v => v == null ? null : JA_NEI[v] || v;
    const ord = (gruppe, v) => v == null ? null : smaaEtter(String(v).split(";").map(x => (OSM_ORD[gruppe][x.trim()] || x.trim().replace(/_/g, " "))));
    const liste = (prefiks, kart) => { const ja = [], nei = []; for (const k in t) if (k.startsWith(prefiks)) { const n = kart[k.slice(prefiks.length)]; if (!n) continue; if (/^(yes|only)$/.test(t[k])) ja.push(n); else if (t[k] === "limited") ja.push(n + " (delvis)"); else if (t[k] === "no") nei.push(n); } return [ja, nei]; };
    legg("Type", !s.name ? null : (detaljType(s) || TYPE_NAVN[s.type] || null));
    legg("Også kalt", t.alt_name || t.official_name);
    legg("Tidligere navn", t.old_name);
    if (t.bicycle_parking) legg("Stativ", STATIV[t.bicycle_parking] || t.bicycle_parking);
    legg("Plasser", t.capacity);
    legg("HC-plasser", t["capacity:disabled"]);
    legg("Ladeplasser", t["capacity:charging"]);
    const kont = Object.keys(t).filter(k => k.startsWith("socket:") && !k.includes(":", 7) && t[k] !== "no").map(k => (KONTAKT[k.slice(7)] || k.slice(7)) + (/^\d+$/.test(t[k]) ? " × " + t[k] : ""));
    legg("Ladekontakter", kont.join(", "));
    if (t.parking) legg("Parkering", ord("parking", t.parking));
    legg("Maks parkeringstid", t.maxstay);
    if (t.covered) legg("Overbygd", jn(t.covered));
    if (t.fee) legg("Avgift", jn(t.fee));
    legg("Linjer", t.route_ref && t.route_ref.replace(/;/g, ", "));
    legg("Plattform", t.local_ref);
    legg("Nummer", t.ref);
    if (t.shelter) legg("Leskur", jn(t.shelter));
    if (t.bench) legg("Benk", jn(t.bench));
    if (t.departures_board) legg("Avgangstavle", t.departures_board === "realtime" ? "Sanntid" : jn(t.departures_board));
    if (t.tactile_paving) legg("Ledelinje for blinde", jn(t.tactile_paving));
    if (t.lit) legg("Belysning", jn(t.lit));
    if (t.bin) legg("Søppelkasse", jn(t.bin));
    const adr = [t["addr:street"], t["addr:housenumber"]].filter(Boolean).join(" ");
    legg("Adresse", adr);
    // oppslag: telefon som lenke (4. element = href)
    const tlf = t.phone || t["contact:phone"] || t["contact:mobile"];
    if (tlf) { const n = tlf.split(";")[0].trim(); f.push(["Telefon", n, "", "tel:" + n.replace(/[^\d+]/g, "")]); }
    legg("E-post", t.email || t["contact:email"]);
    // nettside som lenke: vis domenet (uten https:// og www.)
    const web = (t.website || t["contact:website"] || t.url || "").split(";")[0].trim();
    if (/^(https?:\/\/)?[\w-]+(\.[\w-]+)+/i.test(web)) {
      const href = /^https?:\/\//i.test(web) ? web : "https://" + web;
      f.push(["Nettside", href.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, ""), "", href]);
    }
    legg("Etasje", t.level != null ? (t.level === "0" ? "Gateplan" : t.level) : null);
    if (t.access) legg("Adgang", ord("access", t.access));
    legg("Operatør", t.operator);
    legg("Nettverk", t.network);
    legg("Merke", t.brand);
    legg("Kjøkken", t.cuisine && t.cuisine.split(";").map(x => KJOKKEN[x.trim()] || x.trim().replace(/_/g, " ")).join(", "));
    const [kost] = liste("diet:", KOST);
    legg("Kosthold", kost.join(", "));
    if (t.outdoor_seating) legg("Uteservering", jn(t.outdoor_seating));
    if (t.indoor_seating) legg("Sitteplasser inne", jn(t.indoor_seating));
    legg("Sitteplasser", t.seats);
    if (t.takeaway) legg("Takeaway", ord("takeaway", t.takeaway));
    if (t.delivery) legg("Levering", jn(t.delivery));
    if (t.drive_through) legg("Drive-in", jn(t.drive_through));
    if (t.reservation) legg("Bordbestilling", { yes: "Mulig", no: "Nei", required: "Påkrevd", recommended: "Anbefalt" }[t.reservation] || t.reservation);
    if (t.organic) legg("Økologisk", jn(t.organic));
    if (t.second_hand) legg("Brukt", jn(t.second_hand));
    if (t.self_service) legg("Selvbetjent", jn(t.self_service));
    const [bet, ikkeBet] = liste("payment:", BETALING);
    legg("Betaling", bet.join(", "));
    legg("Tar ikke", ikkeBet.join(", "));
    if (t.internet_access) legg("Internett", { wlan: "Wi-Fi", yes: "Ja", no: "Nei", terminal: "PC", wired: "Kabel" }[t.internet_access] || t.internet_access);
    if (t["internet_access:fee"]) legg("Internett koster", jn(t["internet_access:fee"]));
    if (t.atm) legg("Minibank", jn(t.atm));
    if (t.vending) legg("Selger", t.vending.split(";").map(x => SALG[x.trim()] || x.trim().replace(/_/g, " ")).join(", "));
    const [res] = liste("recycling:", RESIRK);
    legg("Tar imot", res.join(", "));
    if (t.toilets) legg("Toalett", jn(t.toilets));
    if (t.changing_table) legg("Stellebord", jn(t.changing_table));
    if (t.drinking_water) legg("Drikkevann", jn(t.drinking_water));
    if (t.dog) legg("Hund", ord("dog", t.dog));
    if (t.wheelchair) legg("Rullestol", jn(t.wheelchair));
    if (t["toilets:wheelchair"]) legg("HC-toalett", jn(t["toilets:wheelchair"]));
    legg("Om tilgjengelighet", t["wheelchair:description"]);
    if (t.smoking) legg("Røyking", { yes: "Tillatt", no: "Ikke tillatt", outside: "Kun ute", separated: "Eget område", isolated: "Eget rom" }[t.smoking] || t.smoking);
    if (t.sport) legg("Idrett", ord("sport", t.sport));
    if (t.surface) legg("Underlag", ord("surface", t.surface));
    if (t.religion) legg("Religion", ord("religion", t.religion));
    if (t.denomination) legg("Retning", ord("denomination", t.denomination));
    legg("Rom", t.rooms);
    legg("Stjerner", t.stars);
    legg("Moh.", t.ele);
    if (t.building && t.building !== "yes") legg("Bygning", ord("building", t.building));
    legg("Etasjer", t["building:levels"]);
    legg("Høyde", t.height && (/^[\d.]+$/.test(t.height) ? t.height + " m" : t.height));
    legg("Bygget", t.start_date);
    if (t["building:material"] || t.material) legg("Materiale", ord("material", t["building:material"] || t.material));
    if (t.heritage) legg("Kulturminne", "Ja");
    legg("Kunstner", t.artist_name);
    if (s.type === "information") { if (t.board_type) legg("Tema", t.board_type.split(";").map(x => TAVLE_TYPE[x.trim()] || x.trim().replace(/_/g, " ")).join(", ")); if (s.antall > 1) legg("Antall", s.antall + " like punkter i nærheten"); }
    legg("Inskripsjon", t.inscription);
    legg("Beskrivelse", t.description);
    legg("Merknad", t.note && t.note.length < 200 ? t.note : null);
    if (t.opening_hours) { const st = aapenNaa(t.opening_hours); if (st) f.push(["Status", st.tekst, st.aapen ? "aapen" : "stengt"]); legg("Åpningstider", aapningNorsk(t.opening_hours), "diskret"); }
    const utsatt = endringsUtsatt(t);
    for (const k in t) {
      if (!k.startsWith("check_date:")) continue;
      const felt = f.find(x => x[0] === SJEKK_FELT[k.slice(11)]);
      const d = datoTekst(t[k]);
      if (!felt || !d) continue;
      felt[1] += " (sjekket " + d + ")";
      if (utsatt && aarSiden(t[k]) >= 2) felt[2] = (felt[2] + " gammel").trim();
    }
    const kd = datoTekst(t.check_date), ed = datoTekst(t["@endret"]);
    if (kd) legg("Sist kontrollert", kd, "diskret" + (utsatt && aarSiden(t.check_date) >= 2 ? " gammel" : ""));
    else if (ed) legg("Sist endret i kartet", ed, "diskret" + (utsatt && aarSiden(t["@endret"]) >= 2 ? " gammel" : ""));
    return f;
  }
  function kortFor(s, etikett, utenGateW) {
    const li = document.createElement("div");
    li.dataset.id = s.id;
    const btn = document.createElement("button");
    btn.type = "button";
    const kat = kategoriAv(s.type);
    const tittelKort = visningsnavn(s);
    btn.title = tittelKort + " · " + kat + " · " + s.meter + " m";
    const harW = utenGateW ? ((s.tags && s.tags["@wiki"]) || adrWiki.get(navnNokkel(s.name.split(",")[0]))) : wikiAv(s);
    // merkene (W, kulturminne, Entur) rett bak navnet; avstanden helt til slutt
    // mobil: merkene (E, W, K) har faste plasser helt til høyre, til høyre for avstanden: E – W – K (tom plass når merket mangler)
    const mE = erKollektiv(s) ? '<span class="wikiW enturE" title="Sanntid fra Entur (Skyss m.fl.)">' + EN_IKON + '</span>' : '<span class="tomMerke"></span>';
    const mW = harW ? '<span class="wikiW" title="Har Wikipedia-artikkel">' + W_IKON + '</span>' : '<span class="tomMerke"></span>';
    const mK = kmAv(s) ? '<span class="kmK" title="Fredet kulturminne">' + K_IKON + '</span>' : '<span class="tomMerke"></span>';
    btn.innerHTML = '<span class="merke">' + ikonHtml(kat, 48) + '</span><span class="navnMerk"><b>' + esc(etikett || tittelKort) + "</b></span><span class=\"meter\">" + avstTekst(s.meter) + (s.type === "sti" && s.tags && s.tags["@hoved"] ? " (" + avstTekst(Math.round(s.tags["@hoved"] / 10) * 10) + ")" : "") + '</span><span class="merkeKol">' + mW + mE + mK + "</span>";
    btn.addEventListener("click", () => { sistKlikket = li; velg(s.id); });
    li.appendChild(btn);
    return li;
  }
  let aktivKat = null;
  let aktivIds = null;
  let fane = "steder";
  // alle kategorier starter lukket (ingen er åpne fra før) – også etter at brukeren har åpnet og lukket noe tidligere
  const apneHoved = new Set();
  const felter = [];
  function nearmest(items) { let m = Infinity; for (const s of items) if (s.meter < m) m = s.meter; return m; }
  function merkValgt() {
    document.querySelectorAll("#liste [data-id], #sokFlate [data-id], #hotspots [data-id]").forEach(li => li.classList.toggle("valgt", li.dataset.id === valgt));
    plasserRute(sistKlikket);
    plasserAvganger();
    plasserInfo();
  }
  let sistKlikket = null;
  function byggIkonFelt(mål, steder, kilde) {
    const grupper = new Map();
    for (const s of steder) {
      const kat = kategoriAv(s.type);
      if (!grupper.has(kat)) grupper.set(kat, []);
      grupper.get(kat).push(s);
    }
    const navn = [...grupper.keys()].sort((a, b) => nearmest(grupper.get(a)) - nearmest(grupper.get(b)) || a.localeCompare(b, "no"));
    const rad = document.createElement("div");
    rad.className = "samlere";
    const under = document.createElement("div");
    under.className = "under";
    under.hidden = true;
    let apen = "";
    function tegn() {
      under.replaceChildren();
      if (apen) {
        for (const s of grupper.get(apen).slice().sort((a, b) => a.meter - b.meter)) under.appendChild(kortFor(s));
        under.hidden = false;
        // lista åpnes rett under raden til kategorien (ikke nederst etter alle kategoriene)
        const kb = [...rad.children].find(x => x.dataset && x.dataset.kat === apen);
        if (kb && kb.nextElementSibling !== under) kb.after(under);
      } else under.hidden = true;
      rad.querySelectorAll(":scope > button").forEach(b => {
        const er = !!apen && b.dataset.kat === apen;
        b.classList.toggle("paa", er);
        b.classList.toggle("dempet", !!apen && !er);
      });
      merkValgt();
    }
    const felt = { kilde: kilde || "liste", finn(id) { for (const [k, l] of grupper) if (l.some(s => s.id === id)) return k; return null; }, apenKat() { return apen; }, velgKat(k) { if (apen !== k) vis(k); }, lukk() { if (apen) { apen = ""; tegn(); } }, apne(kat) { if (!grupper.has(kat)) return false; apen = kat; tegn(); aktivIds = new Set(grupper.get(kat).map(s => s.id)); return true; } };
    felt.rad = rad;
    felter.push(felt);
    function vis(kat) {
      apen = apen === kat ? "" : kat;
      for (const f of felter) if (f !== felt) f.lukk();
      tegn();
      aktivKat = apen || null;
      aktivKilde = kilde || "liste";
      aktivIds = apen ? new Set(grupper.get(apen).map(s => s.id)) : null;
      // i «Gå» er det stien som er valgt (kortet hører til den): den blir stående
      if (kilde !== "ga" && valgt && !(apen && grupper.get(apen).some(s => s.id === valgt))) valgt = null;
      oppdaterSteder();
      merkValgt();
    }
    for (const kat of navn) {
      const items = grupper.get(kat);
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.kat = kat;
      b.title = kat + " (" + items.length + ")";
      b.innerHTML = '<span class="merke">' + ikonHtml(kat, 48) + "</span><b>" + esc(kat) + '</b><span class="antall">' + items.length + "</span>";
      b.addEventListener("click", () => vis(kat));
      rad.appendChild(b);
    }
    mål.append(rad, under);
    return felt;
  }
  // gruppenes ikon: strektegning (24×24) i fanefargen
  const HOVED_IKON = {
    "Mat og drikke": "M7 3v8a2 2 0 0 0 2 2v8M5 3v5a2 2 0 0 0 4 0V3M17 21V3c-2 1-3 4-3 7a3 3 0 0 0 3 3",
    "Butikker": "M6 8h12l-1 13H7L6 8zM9 8V6a3 3 0 0 1 6 0v2",
    "Helse": "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10zM12 9v5M9.5 11.5h5",
    "Nødhjelp": "M12 3l9 16H3L12 3zM12 9v5M12 17h.01",
    "Fritid og natur": "M12 21v-5M8 16h8l-3-4h2l-3-5h1.5L12 3 8.5 7H10l-3 5h2l-3 4z",
    "Offentlig": "M3 21h18M4 10h16M12 3l8 5H4zM6 10v8M10 10v8M14 10v8M18 10v8",
    "Tjenester": "M4 10l1.5-5h13L20 10M4 10h16v10H4zM4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M10 20v-5h4v5",
    "Kollektiv": "M6 17V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v11zM6 11h12M8 20v-3M16 20v-3M9 14h.01M15 14h.01",
    "Sykkel og sparkesykkel": "M6 17.5a3.5 3.5 0 1 0 0-.01M18 17.5a3.5 3.5 0 1 0 0-.01M6 17.5l3-7h6l3 7M9 10.5L8 7H6M15 10.5l-2-4h2",
    "Bil og MC": "M5 16v-4l2-5h10l2 5v4zM5 16v3M19 16v3M5 12h14M8 14h.01M16 14h.01",
    "Automat": "M7 3h10v18H7zM10 7h4M10 11h4M10 17h4",
    "Båt og fly": "M12 4v14M8 8h8M5 13a7 7 0 0 0 14 0M12 4a1.5 1.5 0 1 0 0-.01",
    "Til fots": "M13 4a1.5 1.5 0 1 0 0-.01M10 21l2-6 3 3v3M9 12l2-4 3 1 2 3M11 8l-1 5",
    "Annet": "M6 12h.01M12 12h.01M18 12h.01"
  };
  const hovedIkon = g => '<svg class="hIkon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (HOVED_IKON[g] || HOVED_IKON.Annet) + '"/></svg>';
  function byggHovedgrupper(mål, items, klasse) {
    const etter = new Map();
    for (const s of items) {
      const g = HOVED_AV[kategoriAv(s.type)] || "Annet";
      if (!etter.has(g)) etter.set(g, []);
      etter.get(g).push(s);
    }
    const rekke = HOVED.map(x => x[0]).concat("Annet").filter(g => etter.has(g));
    for (const g of rekke) {
      const del = etter.get(g);
      const d = document.createElement("details");
      d.className = "hoved";
      const nokkel = klasse + "|" + g;
      d.open = apneHoved.has(nokkel);
      d.dataset.g = g; d.dataset.klasse = klasse;
      const s = document.createElement("summary");
      // «Langs ruten» i «Gå»: meter er hvor langt ut på turen stedet ligger
      s.innerHTML = hovedIkon(g) + "<span>" + esc(g) + " (" + del.length + ")</span><small>" + (klasse === "ga" ? "først etter " : "nærmest ") + avstTekst(nearmest(del)) + "</small>";
      d.appendChild(s);
      const innhold = document.createElement("div");
      d.appendChild(innhold);
      const felt = byggIkonFelt(innhold, del, klasse);
      if (aktivKat && aktivKilde === klasse && felt.apne(aktivKat)) aktivFunnet = true;
      // åpen kategori viser også sine «mange»-typer (benker, hydranter …) på kartet
      d.addEventListener("toggle", () => { if (d.open) apneHoved.add(nokkel); else { apneHoved.delete(nokkel); lukkValgInni(d); } kartEtterToggle(); });
      mål.appendChild(d);
    }
  }
  // Kultur og Stier: grupper der den åpne gruppen viser radene rett under seg (ikke kategori-ikoner som i Steder).
  // grupper: [nøkkel, navn, svg-innhold] i fast rekkefølge; gruppeAv(s) gir nøkkelen. Tomme grupper hoppes over.
  const svgSti = d => '<path d="' + d + '"/>';
  // avstandsbånd (Adresser med «⇅ m», Historie): gruppens navn etter nærmeste avstand; ikonet er ringer
  const BAAND = [50, 100, 200, 400, 800, 1600, Infinity];
  const baandAv = m => BAAND.findIndex(b => m < b);
  const baandNavn = i => i === 0 ? "Under 50 m" : BAAND[i] === Infinity ? "Over " + avstTekst(BAAND[i - 1]) : avstTekst(BAAND[i - 1]).replace(/ m$/, "") + "–" + avstTekst(BAAND[i]);
  const IK_BAAND = '<circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="10" opacity=".45"/>';
  // hintAv(del) gir den grå teksten bak navnet (ellers «nærmest … m»)
  // fyll(div, del) fyller den åpne gruppen selv (Bilder: mosaikk eller kolonne); ellers vanlige rader
  // retning fra deg til stedet i grader (0 = nord), regnet fra samme posisjon som avstanden
  function kurs(a, b) { const cos = Math.cos(a.lat * Math.PI / 180); return (Math.atan2((b.lon - a.lon) * cos, b.lat - a.lat) * 180 / Math.PI + 360) % 360; }
  // «Relativ»: retningen lista er delt etter; byttes først når du har snudd deg mer enn 45° og holdt det i 2 s (sjekkRelativ)
  let relRetning = null, relVent = 0;
  function retnIndeks(s, modus) {
    const k = Number.isFinite(s.kurs) ? s.kurs : 0, d = modus === "relativ" ? k - (relRetning || 0) : k;
    return Math.round((((d % 360) + 360) % 360) / 90) % 4;
  }
  const RETN_NAVN = { kompass: EN ? ["North", "East", "South", "West"] : ["Nord", "Øst", "Sør", "Vest"], relativ: EN ? ["Ahead", "Right", "Behind", "Left"] : ["Foran", "Til høyre", "Bak", "Til venstre"] };
  const retnNavn = (i, modus) => RETN_NAVN[modus][i];
  // kompass: pil i ring; relativ: bare en pil (så de to ikke forveksles)
  const retnIkon = (i, modus) => modus === "relativ" ? '<path d="M12 20V5M6 11l6-6 6 6" stroke-width="2.4" transform="rotate(' + i * 90 + ' 12 12)"/>'
    : '<circle cx="12" cy="12" r="10" opacity=".45"/><path d="M12 5l3 8h-6z" fill="currentColor" transform="rotate(' + i * 90 + ' 12 12)"/>';
  // sorteringen i hver fane: valgt med et lite ikon i undertittelen («innen 650 m · m»), huskes per fane
  const SORT_NAVN = EN ? { type: "by type", avstand: "by distance", alfa: "alphabetical", kompass: "by compass", relativ: "relative" } : { type: "etter type", avstand: "etter avstand", alfa: "etter alfabet", kompass: "etter kompass", relativ: "relativ" };
  // ikonet for valget som gjelder står i lenken (teksten står i menyen og i lenkens title)
  // avstand og alfabet har tekst («m», «a»); de andre er strektegninger
  const SORT_IKON = { type: '<path d="M4 6h16M4 12h16M4 18h10"/>', kompass: '<circle cx="12" cy="12" r="9"/><path d="M12 5.5l3 7h-6z" fill="currentColor"/>',
    relativ: '<circle cx="12" cy="4.6" r="2.6" fill="currentColor"/><path d="M12 9v6.5M7 12l5-3 5 3M8.8 21.5l3.2-6 3.2 6" stroke-width="3"/>' };
  const SORT_TEKST = { avstand: "m", alfa: "a" };
  const sortIkon = v => SORT_TEKST[v] ? '<b class="sortTx" aria-hidden="true">' + SORT_TEKST[v] + "</b>" : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + SORT_IKON[v] + "</svg>";
  const sortValg = f => f === "adresser" ? ["avstand", "alfa", "kompass", "relativ"] : f === "historie" || f === "bilder" ? ["avstand", "kompass", "relativ"] : ["type", "avstand", "kompass", "relativ"];
  // «På kartet» (inne) og «Utenfor kartet» (ute) sorteres hver for seg. Valget gjelder bare mens du er i fanen: bytter du fane,
  // er alt tilbake til standard (ingenting huskes fra før). Gamle lagrede valg slettes.
  const sortValgt = new Map();
  try { for (const k of Object.keys(localStorage)) if (k.startsWith("rundt-meg-sort-")) localStorage.removeItem(k); localStorage.removeItem("rundt-meg-adr-sort"); } catch (e) {}
  function sortNaa(f, klasse) { const v = sortValgt.get(f + "-" + klasse), valg = sortValg(f); return valg.includes(v) ? v : valg[0]; }
  // [grupper, gruppeAv, hintAv] for byggRadgrupper; Historie viser titlene i grått på lukket gruppe
  function grupperFor(modus) {
    const hint = fane === "historie" ? del => del.map(visningsnavn).join(", ") : undefined;
    if (modus === "avstand") return [BAAND.map((_, i) => [i, baandNavn(i), IK_BAAND]), s => baandAv(s.meter), hint];
    return [[0, 1, 2, 3].map(i => [i, retnNavn(i, modus), retnIkon(i, modus)]), s => retnIndeks(s, modus), hint];
  }
  // i et søk tegnes søketreffene på nytt (ikke den vanlige lista), ellers går sortering rett ut av søket
  const byggListePaaNytt = () => fane === "bilder" ? byggBilder() : sokAktiv ? visSokFane() : visListe(listeData);
  function sortLenke(h2, klasse) {
    const sub = h2.querySelector(".sekSub");
    if (!sub) return;
    const k = document.createElement("button");
    k.type = "button"; k.className = "sortLenke"; k.setAttribute("aria-haspopup", "menu");
    const v = sortNaa(fane, klasse), navn = SORT_NAVN[v].replace(/^./, c => c.toUpperCase());
    k.dataset.klasse = klasse;
    k.title = navn; k.setAttribute("aria-label", (EN ? "Sorting: " : "Sortering: ") + navn);
    k.innerHTML = sortIkon(v);
    sub.append(" · ", k);
  }
  function lukkSortMeny() { document.querySelector(".sortMeny")?.remove(); }
  document.addEventListener("click", e => {
    const valgt = e.target.closest(".sortMeny button");
    if (valgt) {
      e.preventDefault(); e.stopPropagation();
      sortValgt.set(fane + "-" + valgt.parentElement.dataset.klasse, valgt.dataset.sort);
      if (valgt.dataset.sort === "relativ") relRetning = retningHarVerdi ? retning : 0;
      lukkSortMeny(); byggListePaaNytt(); return;
    }
    const lenke = e.target.closest(".sortLenke");
    if (!lenke) { if (!e.target.closest(".sortMeny")) lukkSortMeny(); return; }
    e.preventDefault(); e.stopPropagation();
    if (document.querySelector(".sortMeny")) { lukkSortMeny(); return; }
    const naa = sortNaa(fane, lenke.dataset.klasse), r = lenke.getBoundingClientRect(), m = document.createElement("div");
    m.dataset.klasse = lenke.dataset.klasse;
    m.className = "sortMeny"; m.setAttribute("role", "menu");
    m.innerHTML = sortValg(fane).map(v => '<button type="button" role="menuitem" data-sort="' + v + '"' + (v === naa ? ' class="paa"' : "") + ">" + sortIkon(v) + esc(SORT_NAVN[v].replace(/^./, c => c.toUpperCase())) + "</button>").join("");
    m.style.left = Math.round(r.left) + "px"; m.style.top = Math.round(r.bottom + 4) + "px";
    document.body.appendChild(m);
  }, true);
  addEventListener("scroll", lukkSortMeny, true);
  function sjekkRelativ() {
    const erRelativ = () => ["inne", "ute"].some(k => sortNaa(fane, k) === "relativ");
    if (!retningHarVerdi || !erRelativ()) return;
    const avvik = () => Math.abs(((retning - (relRetning || 0)) % 360 + 540) % 360 - 180);
    if (relRetning == null) { relRetning = retning; byggListePaaNytt(); return; }
    if (avvik() <= 45) { if (relVent) { clearTimeout(relVent); relVent = 0; } return; }
    if (!relVent) relVent = setTimeout(() => { relVent = 0; if (erRelativ() && avvik() > 45) { relRetning = retning; byggListePaaNytt(); } }, 2000);
  }
  function byggRadgrupper(mål, items, klasse, grupper, gruppeAv, hintAv, fyll) {
    const etter = new Map(), dEtter = new Map();
    for (const s of items) { const g = gruppeAv(s); if (!etter.has(g)) etter.set(g, []); etter.get(g).push(s); }
    // som kategoriene: åpen gruppe gir stedene sine full styrke på kartet (oppdaterSteder leser d.ids),
    // og trykk på et sted på kartet åpner gruppen det ligger i (felt.finn / velgKat)
    if (items.some(s => s.id)) felter.push({ kilde: klasse === "hs" ? "hs" : "liste", rad: mål,
      finn(id) { for (const [g, del] of etter) if (del.some(x => x.id === id)) return g; return null; },
      apenKat() { return null; }, lukk() {},
      velgKat(g) {
        const d = dEtter.get(g);
        if (!d || d.open) return;
        const rot = mål.closest("#liste, #hotspots") || mål;
        rot.querySelectorAll("details.hoved[open]").forEach(x => { if (!x.contains(d)) x.open = false; });
        d.open = true;
      } });
    for (const [g, navn, ikon] of grupper) {
      const del = etter.get(g);
      if (!del) continue;
      const d = document.createElement("details");
      d.className = "hoved radGruppe";
      d.ids = del.map(x => x.id).filter(Boolean);
      dEtter.set(g, d);
      const nokkel = klasse + "|" + fane + "|" + g;
      d.open = apneHoved.has(nokkel);
      const sm = document.createElement("summary");
      sm.innerHTML = '<svg class="hIkon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ikon + '</svg><span>' + esc(navn) + " (" + del.length + ")</span><small>" + esc(hintAv ? hintAv(del) : (EN ? "nearest " : "nærmest ") + avstTekst(nearmest(del))) + "</small>";
      d.appendChild(sm);
      const grid = document.createElement("div");
      if (fyll) fyll(grid, del);
      else { grid.className = "under"; grid.style.marginTop = "0"; for (const s of del) grid.appendChild(kortFor(s)); }
      d.appendChild(grid);
      d.addEventListener("toggle", () => { if (d.open) apneHoved.add(nokkel); else { apneHoved.delete(nokkel); lukkValgInni(d); } kartEtterToggle(); });
      mål.appendChild(d);
    }
  }
  // Kultur: Riksantikvarens kulturminner (og OSM-kulturminner, fredede adresser) samles; rene Wikipedia-artikler for seg;
  // OSM-steder med artikkel i sin Steder-gruppe; det appen ikke kjenner i «Annet» nederst
  const IK_MINNE = "M8 18l2-13 2-2 2 2 2 13M5 21v-3h14v3M3 21h18", IK_ARTIKKEL = "M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6v13M12 6v13M21 6v13";
  function kulturGruppe(s) {
    if (s.type === "kulturminne" || kategoriAv(s.type) === "Kulturminne") return "minne";
    if (s.type === "wikipedia") return "artikkel";
    if (s.type === "adresse") return (s.tags && s.tags["@km"]) || adrKm.has(navnNokkel((s.name || "").split(",")[0])) ? "minne" : "artikkel";
    return HOVED_AV[kategoriAv(s.type)] || "Annet";
  }
  function byggKulturgrupper(mål, items, klasse) {
    byggRadgrupper(mål, items, klasse, [["minne", EN ? "Heritage" : "Kulturminner", svgSti(IK_MINNE)]].concat(HOVED.map(([g]) => [g, g, svgSti(HOVED_IKON[g])]), [["artikkel", EN ? "Articles" : "Artikler", svgSti(IK_ARTIKKEL)], ["Annet", "Annet", svgSti(HOVED_IKON.Annet)]]), kulturGruppe);
  }
  // Stier: etter type (Turvei, Sti, Traktorvei)
  const STI_IKON = { footway: "M3 19a2 2 0 1 0 4 0a2 2 0 0 0-4 0M19 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4zM11 19h5.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7h4.5", path: "M3 20h18L14.5 8 11 14 8.5 10.5z", track: "M8 17a2 2 0 1 0 0-.01M20 16a3 3 0 1 0 0-.01M8 17h6M4 17v-6h7l2 3h5M11 11V6h3" };
  function byggStigrupper(mål, items, klasse) {
    const nokkelAv = s => Object.keys(STI_TYPE).find(k => STI_TYPE[k] === (s.tags && s.tags["@stitype"])) || "path";
    byggRadgrupper(mål, items, klasse, ["footway", "path", "track"].map(k => [k, STI_TYPE[k], svgSti(STI_IKON[k])]), nokkelAv);
  }
  function gateNavn(s) { return (s.name || "").split(",")[0].replace(/\s+\d+\s*[A-Za-z]?$/, "").trim() || "Uten gatenavn"; }
  function husNr(s) { const m = (s.name || "").split(",")[0].match(/\s(\d+\s*[A-Za-z]?)$/); return m ? m[1].replace(/\s+/g, "") : visningsnavn(s); }
  const ADR_SORTER = new Intl.Collator("nb", { numeric: true, sensitivity: "base" });
  let adrSort = "avstand";
  // veiruten: høyst så mange adresser per seksjon. Målt: i det smaleste rutekortet (høydeprofilen ca. 250 px bred) får A + 14 nummer
  // plass over profilen uten å slås sammen når de står jevnt; flere enn det, og nummerne må slås sammen.
  const VEI_MAKS = 15;
  let gateSeksFor = null;   // veien der seksjonsknappene vises
  // lukker du en gruppe, lukkes også alt som er åpent inni den (bånd → gate), så den er lukket helt neste gang du åpner den
  document.getElementById("liste").addEventListener("toggle", e => { const d = e.target; if (d && d.tagName === "DETAILS" && !d.open) d.querySelectorAll("details[open]").forEach(x => { x.open = false; }); }, true);
  // modus: «avstand» (bånd), «alfa» (forbokstav), «kompass» eller «relativ» (retningen til gatas nærmeste adresse)
  function byggGategrupper(mål, items, klasse, modus) {
    const etter = new Map();
    for (const s of items) { const g = gateNavn(s); if (!etter.has(g)) etter.set(g, []); etter.get(g).push(s); }
    // gatene står alltid etter avstand; husnumrene i gata etter avstand eller nummer (1, 2, 10, 10A …)
    const alfa = modus === "alfa", retnM = modus === "kompass" || modus === "relativ";
    const rekke = [...etter.keys()].sort(alfa ? (a, b) => ADR_SORTER.compare(a, b) : (a, b) => nearmest(etter.get(a)) - nearmest(etter.get(b)) || a.localeCompare(b, "nb"));
    // gatene samles i grupper, som stedene: etter forbokstav (abc) eller i avstandsbånd (m). Gruppen er én linje med bokstaven eller et
    // avstandsikon i fanefargen; åpen gruppe viser gatene innrykket. En gruppe med bare én gate viser gata åpen med en gang.
    const grupper = new Map();
    const nest = g => etter.get(g).reduce((a, b) => b.meter < a.meter ? b : a);
    for (const g of rekke) {
      const n = alfa ? (g[0] || "#").toLocaleUpperCase("nb") : retnM ? retnIndeks(nest(g), modus) : baandAv(nearmest(etter.get(g)));
      if (!grupper.has(n)) grupper.set(n, []);
      grupper.get(n).push(g);
    }
    // bånd og retninger i fast rekkefølge (nærmest først / nord, øst, sør, vest); bokstavene alfabetisk
    for (const [gk, gater] of [...grupper].sort(alfa ? (a, b) => ADR_SORTER.compare(a[0], b[0]) : (a, b) => a[0] - b[0])) {
      const gn = alfa ? gk : retnM ? retnNavn(gk, modus) : baandNavn(gk);
      const gd = document.createElement("details");
      gd.className = "hoved adrGruppe";
      const gnokkel = klasse + "|adrg|" + gn;
      gd.open = apneHoved.has(gnokkel);
      const gs = document.createElement("summary");
      const antall = gater.reduce((a, g) => a + etter.get(g).length, 0);
      const ikon = alfa ? '<span class="hIkon hBokstav" aria-hidden="true">' + esc(gn) + "</span>" : '<svg class="hIkon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' + (retnM ? retnIkon(gk, modus) : IK_BAAND) + "</svg>";
      const hint = alfa ? gater.join(", ") : gater.length + (gater.length === 1 ? " gate" : " gater");
      gs.innerHTML = ikon + "<span>" + esc(gn) + " (" + antall + ")</span><small>" + esc(hint) + "</small>";
      gd.appendChild(gs);
      const gInn = document.createElement("div");
      gd.appendChild(gInn);
      gd.addEventListener("toggle", () => {
        if (gd.open) { apneHoved.add(gnokkel); if (gater.length === 1) { const inn = gInn.querySelector("details.hoved"); if (inn && !inn.open) inn.open = true; } }
        else { apneHoved.delete(gnokkel); lukkValgInni(gd); }
        kartEtterToggle();
      });
      mål.appendChild(gd);
      // gata i en gruppe med én gate åpnes først når gruppen åpnes (en åpen gate i en lukket gruppe toner ut hele lista)
      byggGater(gInn, gater, gater.length === 1 && gd.open);
    }
    function byggGater(mål, gater, enAapen) {
    for (const g of gater) {
      const del = etter.get(g).slice().sort(adrSort === "alfa" ? (a, b) => ADR_SORTER.compare(husNr(a), husNr(b)) || a.meter - b.meter : (a, b) => a.meter - b.meter);
      const d = document.createElement("details");
      d.className = "hoved";
      d.dataset.gate = g; d.dataset.m = String(Math.round(Math.min(...del.map(x => x.meter))));   // brukes av gatelista i menyen
      const nokkel = klasse + "|adr|" + g;
      d.open = enAapen || apneHoved.has(nokkel);
      const sm = document.createElement("summary");
      const gw = gateAv(del[0]);
      // W til slutt, rett etter «nærmest … m» (ikke helt ute til høyre)
      sm.innerHTML = "<span>" + esc(g) + " (" + del.length + ")</span>" + (gw ? '<span class="wikiW" style="align-self:center;font-size:12px;margin-left:-2px" title="Gata har Wikipedia-artikkel">' + W_IKON + '</span>' : "") + "<small>nærmest " + avstTekst(nearmest(del)) + "</small>";
      // Piler + m / Piler + abc i raden til første gate
      // Piler + m / Piler + 123 i gateraden; synes bare når gata er åpen
      let seksjoner = null;
      if (del.length > 1) {
        const k = document.createElement("button");
        k.type = "button"; k.className = "sortKnapp husSortKnapp";
        k.title = adrSort === "alfa" ? (EN ? "House numbers in order – tap for distance" : "Husnumrene står i rekkefølge – trykk for avstand") : (EN ? "Houses by distance – tap for number order" : "Husene står etter avstand – trykk for husnummer");
        k.innerHTML = '<span aria-hidden="true">⇅</span>' + (adrSort === "alfa" ? "123" : "m");
        k.addEventListener("click", e => {
          e.preventDefault(); e.stopPropagation();
          adrSort = adrSort === "alfa" ? "avstand" : "alfa";
          byggListePaaNytt();
        });
        sm.appendChild(k);
        // rute langs veien: innom alle adressene, fra laveste til høyeste husnummer (som Krets-ruten: rutekort under høyeste adresse,
        // ruten også på kartet). Lange veier deles i like store seksjoner på høyst VEI_MAKS adresser; seksjonene velges en og en.
        const sortert = del.slice().sort((a, b) => ADR_SORTER.compare(husNr(a), husNr(b)) || a.meter - b.meter);
        const deler = [], antDel = Math.ceil(sortert.length / VEI_MAKS);
        for (let i = 0, fra = 0; i < antDel; i++) { const n = Math.floor(sortert.length / antDel) + (i < sortert.length % antDel ? 1 : 0); deler.push(sortert.slice(fra, fra + n)); fra += n; }
        const ruteHer = pxModus && pxRuteFor && del.some(x => x.id === pxRuteFor);
        const seksApen = deler.length > 1 && gateSeksFor === g;
        const rk = document.createElement("button");
        rk.type = "button"; rk.className = "sortKnapp husSortKnapp gateRuteKnapp";
        rk.classList.toggle("paa", !!(ruteHer || seksApen));
        rk.title = ruteHer || seksApen ? (EN ? "Hide the route along the street" : "Skjul ruten langs veien") : deler.length > 1 ? (EN ? "Route past the addresses, one section at a time" : "Rute innom adressene, én seksjon om gangen") : (EN ? "Route past every address, lowest to highest number" : "Rute innom alle adressene, fra laveste til høyeste nummer");
        rk.setAttribute("aria-label", rk.title);
        rk.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6"/></svg>';
        rk.addEventListener("click", e => {
          e.preventDefault(); e.stopPropagation();
          if (ruteHer || seksApen) { gateSeksFor = null; if (ruteHer) { pxAv(); plasserRute(); } byggListePaaNytt(); return; }
          if (deler.length > 1) { gateSeksFor = g; byggListePaaNytt(); return; }
          gateRute(sortert);
        });
        seksjoner = seksApen ? deler : null;
        sm.appendChild(rk);
      }
      d.appendChild(sm);
      // seksjonene av en lang vei: én knapp per seksjon («1–14»), den som vises er fylt; trykk igjen skjuler ruten
      if (seksjoner) {
        const rad = document.createElement("div"); rad.className = "gateSeks";
        for (const del2 of seksjoner) {
          const b = document.createElement("button"); b.type = "button";
          const her = pxModus && pxRuteFor === del2[del2.length - 1].id;
          b.className = her ? "paa" : ""; b.textContent = husNr(del2[0]) + "–" + husNr(del2[del2.length - 1]);
          b.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); if (her) { pxAv(); plasserRute(); byggListePaaNytt(); } else gateRute(del2); });
          rad.appendChild(b);
        }
        d.appendChild(rad);
      }
      const grid = document.createElement("div");
      grid.className = "under adrGrid";
      grid.style.marginTop = "0";
      for (const s of del) grid.appendChild(kortFor(s, husNr(s), true));
      d.appendChild(grid);
      // åpen kategori viser også sine «mange»-typer (benker, hydranter …) på kartet
      d.addEventListener("toggle", () => { if (d.open) apneHoved.add(nokkel); else { apneHoved.delete(nokkel); lukkValgInni(d); } kartEtterToggle(); });
      mål.appendChild(d);
    }
    }
  }
  // mens det søkes: plassholderrader som glimter der treffene kommer. Egen flate foran lista (lista skjules), så ingenting som
  // tegner lista på nytt underveis kan ta dem bort; borte når treffene (visSok) eller «ingen treff» kommer, ellers etter 25 s.
  let sokVentTid = 0;
  function sokVenter(tekst) {
    sokStatus.textContent = tekst; sokRad.replaceChildren();
    let v = document.getElementById("sokVent");
    if (!v) {
      v = document.createElement("section"); v.id = "sokVent"; v.setAttribute("role", "status"); v.setAttribute("aria-label", "Søker");
      v.innerHTML = '<div class="sokPrikker" aria-hidden="true"><i></i><i></i><i></i></div><p class="sokVentTekst"></p>';
      const l = document.getElementById("liste"); l.parentNode.insertBefore(v, l);
    }
    const vt = v.querySelector(".sokVentTekst"); if (vt) vt.textContent = tekst.replace(/\s*…$/, "");
    document.body.classList.add("soker"); sokVentStart = Date.now();
    clearTimeout(sokVentTid); sokVentTid = setTimeout(sokFerdig, 25000);
    // la nettleseren tegne radene før det tunge arbeidet (tolking av kartdata) begynner
    return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 0))));
  }
  // radene står minst 0,5 s, så de synes også når treffene kommer fort (fra lagrede kartdata)
  let sokVentStart = 0;
  function sokFerdig() { clearTimeout(sokVentTid); const rest = 500 - (Date.now() - sokVentStart); if (rest > 0) sokVentTid = setTimeout(() => document.body.classList.remove("soker"), rest); else document.body.classList.remove("soker"); }
  function visSok(steder, tekst) {
    sokFerdig();
    sokRad.replaceChildren();
    const flate = document.getElementById("sokFlate");
    if (!tekst) { sokStatus.textContent = "Søkeresultat"; flate.classList.add("skjult"); return; }
    flate.classList.remove("skjult");
    sokStatus.textContent = tekst;
    if (steder.length) byggIkonFelt(sokRad, steder, "sok");
  }
  let listeData = [];
  function faneAv(s) { return s.type === "lhw" ? "historie" : s.type === "adresse" ? "adresser" : s.type === "sti" ? "stier" : (s.type === "wikipedia" || s.type === "kulturminne") ? "lokalhistorie" : TRANSPORT_GRUPPER.has(HOVED_AV[kategoriAv(s.type)]) ? "transport" : "steder"; }
  const mangeKat = s => MANGE_KAT.has(kategoriAv(s.type));
  function harHistorie(s) {
    if (!s) return false;
    if (s.type === "wikipedia" || s.type === "kulturminne") return true;
    if (s.tags && (s.tags["@wiki"] || s.tags["@km"])) return true;
    if (s.type === "adresse" && s.name) { const k = navnNokkel(s.name.split(",")[0]); return adrWiki.has(k) || adrKm.has(k); }
    return false;
  }
  // Hver ting hører til én fane (faneAv); i tillegg vises alt med Wikipedia-artikkel eller kulturminne i Kultur
  function fanerAv(s) {
    const f = new Set([faneAv(s)]);
    if (harHistorie(s)) f.add("lokalhistorie");
    return f;
  }
  function iFane(s, f) { return fanerAv(s).has(f); }
  function oppdaterFaner(kilde) {
    const ant = { steder: 0, adresser: 0, transport: 0, stier: 0, lokalhistorie: 0, historie: 0, bilder: bilder.length };
    for (const s of kilde || listeData) for (const f of fanerAv(s)) if (f in ant && f !== "bilder") ant[f]++;
    for (const b of document.querySelectorAll("#faner button")) {
      b.classList.toggle("paa", b.dataset.fane === fane);
      const navn = ({ steder: "Steder", adresser: "Adresser", transport: "Transport", stier: "Stier", lokalhistorie: "Kultur", historie: "Historie", bilder: "Bilder" })[b.dataset.fane];
      b.innerHTML = '<span class="fnavn">' + navn + '</span><span class="tall">' + ant[b.dataset.fane] + "</span>";
      b.title = navn + " (" + ant[b.dataset.fane] + ")";
      const [fk, ft] = FANE_FARGE[b.dataset.fane] || ["#5f6368", "#fff"];
      b.style.setProperty("--fk", fk); b.style.setProperty("--ft", ft);
    }
    requestAnimationFrame(faneKutt);
    // antall per fane i loggen, når det endres
    if (!kilde) { const t = "Antall: Steder " + ant.steder + " · Adresser " + ant.adresser + " · Transport " + ant.transport + " · Stier " + ant.stier + " · Kultur " + ant.lokalhistorie + " · Historie " + ant.historie + " · Bilder " + ant.bilder; if (t !== sisteAntLogg) { sisteAntLogg = t; logg(t); } }
  }
  var sisteAntLogg = "";
  const FANE_FARGE = { steder: ["#f4511e", "#fff"], adresser: ["#fbbc04", "#fff"], stier: ["#2e7d32", "#fff"], transport: ["#00897b", "#fff"], lokalhistorie: ["#8d5a2b", "#fff"], historie: ["#7b1fa2", "#fff"], bilder: ["#d81b60", "#fff"] };
  // minstebredde = tallboksen; merk faner der navnet er kuttet
  // desktop: fanene ser alltid like ut (én rad, hele navn og tall); ingen kutting, stabling eller to rader
  function faneKutt() {
    const rad = document.getElementById("faner"); if (!rad) return;
    rad.classList.remove("stablet", "torader", "farget");
    rad.querySelectorAll("button").forEach(b => { b.style.marginLeft = ""; b.style.zIndex = ""; b.style.width = ""; b.style.flexGrow = ""; b.style.minWidth = ""; b.classList.remove("bareTall", "kuttet"); });
  }
  try { new ResizeObserver(() => faneKutt()).observe(document.getElementById("faner")); } catch (e) {}
  let aktivFunnet = false;
  // seksjonsoverskrift: ikon + «Utenfor kartet (110)» + «innen 500 m» under. På kartet: én ramme. Utenfor kartet: to rammer inni hverandre.
  // ===== MOBIL: radiusikonene viser hvilken fane som er valgt (fanens farge og ikon) =====
  // ingen fane valgt: alt som følger fanen, blir nøytralt grått
  const FANE_STREK = { steder: "#f4511e", adresser: "#e8a600", stier: "#2e7d32", transport: "#00897b", lokalhistorie: "#8d5a2b", historie: "#7b1fa2", bilder: "#d81b60", ingen: "#5f6368" };
  function faneNaa() { if (document.body.classList.contains("ingenFane")) return "ingen"; const b = document.querySelector("#faner button.paa"); return (b && b.dataset.fane) || "steder"; }
  try { document.body.style.setProperty("--faneFarge", FANE_STREK[faneNaa()] || "#1a73e8"); } catch (e) {}
  function sekIkonFor(klasse) {
    try { document.body.style.setProperty("--faneFarge", FANE_STREK[faneNaa()] || "#1a73e8"); } catch (e) {}
    if (klasse !== "inne" && klasse !== "ute") return "";
    // «utenfor kartet»: ramme og ikon i fanens farge; luften inni er gjennomsiktig, så kortets blå bakgrunn synes
    const f = faneNaa(), farge = FANE_STREK[f] || "#1a73e8";
    // som PC-versjonen: «på kartet» = tom ramme, «utenfor kartet» = ramme med fylt firkant inni
    // «på kartet»: den valgte fanens ikon inni rammen
    const ik = klasse === "inne" && window.faneIkonSti && window.faneIkonSti[f];
    return '<svg viewBox="0 0 30 30" aria-hidden="true"><rect x="1.5" y="1.5" width="27" height="27" rx="5" fill="none" stroke="' + farge + '" stroke-width="3"/>' + (ik ? '<g transform="translate(7 7) scale(.6667)" fill="none" stroke="' + farge + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + ik + "</g>" : "") + (klasse === "ute" ? '<rect x="10.5" y="10.5" width="9" height="9" rx="2" fill="none" stroke="' + farge + '" stroke-width="3"/>' : "") + "</svg>";
  }
  function sekTittel(h2, tittel, under, klasse) {
    h2.className = "sek";
    h2.innerHTML = (sekIkonFor(klasse) ? '<span class="sekIkon">' + sekIkonFor(klasse) + "</span>" : "") + '<span class="sekTekst"><span class="sekTit">' + esc(tittel) + "</span>" + (under ? '<span class="sekSub">' + esc(under) + "</span>" : "") + "</span>";
  }
  // erSok: vis søketreffene i fanene (vanlig listeoppsett), uten å erstatte den vanlige lista
  // seksjonen som bærer menylinjen (søkefelt, meny, forslag, funksjonskort) tas ikke ut av siden når lista bygges på nytt:
  // da mistet søkefeltet fokus, en åpen meny ble lukket, og siden hoppet til toppen (målt: fra 267 til 0 px med hotspots åpne).
  // Den tømmes for sitt eget innhold og får innholdet til den første nye seksjonen.
  function holdSeksjon() {
    const sb = document.getElementById("sokBar"), sek = sb && sb.closest("#liste > section"), h2 = sek && sek.querySelector(":scope > h2");
    if (!h2 || !h2.contains(sb)) return null;
    for (const c of [...liste.children]) if (c !== sek) c.remove();
    for (const c of [...sek.children]) if (c !== h2) c.remove();
    for (const c of [...h2.childNodes]) if (c.nodeType !== 1 || c.matches(".sekIkon, .sekTekst, .hTekst, .hHode")) c.remove();
    return sek;
  }
  function flettInn(hold, sek) {
    const h2 = hold.querySelector(":scope > h2"), ny = sek.querySelector(":scope > h2");
    if (hold.className !== sek.className) hold.className = sek.className;
    if (ny) { if (h2.className !== ny.className) h2.className = ny.className; h2.append(...ny.childNodes); ny.remove(); }
    hold.append(...sek.childNodes);
  }
  function visListe(steder, erSok) {
    aktivFunnet = false;
    if (!erSok) { listeData = steder; settSokNavn(); }
    // Lagret bygges ikke på nytt ved hver oppdatering av posisjon/data: åpent kort og kartutsnitt står i ro
    if (fane === "huske" && document.getElementById("huskRad")) { oppdaterFaner(steder); return; }
    let hold = holdSeksjon();
    if (!hold) liste.replaceChildren();
    const leggTil = sek => { if (hold) { flettInn(hold, sek); hold = null; } else liste.appendChild(sek); };
    // lista bygges på nytt: dens grupper glemmes, men hotspot-kortets grupper (kilde «hs») står fortsatt og må kunne finnes fra kartet
    for (let i = felter.length - 1; i >= 0; i--) if (felter[i].kilde !== "hs" && felter[i].kilde !== "ga") felter.splice(i, 1);
    oppdaterFaner(steder);
    if (fane === "huske") { byggHuskeliste(); return; }
    if (fane === "bilder") { byggBilder(); oppdaterSteder(); return; }
    if (document.body.classList.contains("bildeFull")) { document.body.classList.remove("bildeFull"); setTimeout(() => { try { kart.resize(); } catch (e) {} }, 50); }
    const utvalg = steder.filter(s => iFane(s, fane));
    for (const [tittel, under, items, klasse] of [
      ["På kartet", "innen " + avstTekst(sokAktiv && katR ? katR : HALF), utvalg.filter(s => !s.outside).sort((a, b) => a.meter - b.meter), "inne"],
      ["Utenfor kartet", "innen " + avstTekst(SOK_RADIUS), utvalg.filter(s => s.outside).sort((a, b) => a.meter - b.meter), "ute"]
    ]) {
      if (!items.length && fane !== "ingen") continue;
      const seksjon = document.createElement("section");
      seksjon.className = klasse;
      const h2 = document.createElement("h2");
      sekTittel(h2, fane === "ingen" ? tittel : tittel + " (" + items.length + ")", under, klasse);
      seksjon.appendChild(h2);
      if (fane === "ingen") { leggTil(seksjon); continue; }
      sortLenke(h2, klasse);
      const modus = sortNaa(fane, klasse);
      if (fane === "adresser") byggGategrupper(seksjon, items, klasse, modus);
      else if (modus !== "type") byggRadgrupper(seksjon, items, klasse, ...grupperFor(modus));
      else if (fane === "stier") {
        const stiL = items.filter(s => s.type === "sti"), andre = items.filter(s => s.type !== "sti");
        if (stiL.length) byggStigrupper(seksjon, stiL, klasse);
        if (andre.length) byggHovedgrupper(seksjon, andre, klasse);
      }
      else if (fane === "lokalhistorie") byggKulturgrupper(seksjon, items, klasse);
      else byggHovedgrupper(seksjon, items, klasse);
      leggTil(seksjon);
    }
    // ingen seksjoner bygd: den gamle tas ut (menylinjen flyttes da til toppen som før)
    if (hold) hold.remove();
    // en kategori åpnet i hotspot-kortet («hs») står i ro når lista under bygges på nytt
    if (aktivKat && aktivKilde !== "sok" && aktivKilde !== "hs" && aktivKilde !== "ga" && !aktivFunnet) { aktivKat = null; aktivIds = null; }
    merkValgt();
    if (!erSok && window.hotspotNyeData) window.hotspotNyeData();
    oppdaterSteder();
  }
  let sokAlle = [];
  // ingen treff innen søkeradien: si det tydelig
  function visIngenTreff(q, feil) {
    const liste = document.getElementById("liste");
    sokFerdig();   // plassholderradene (søk pågår) bort
    const sek = document.createElement("section"); sek.className = "inne ingenTreff";
    sek.innerHTML = '<h2 class="sek"><span class="sekTekst"><span class="sekTit">' + (feil ? (EN ? "Search failed" : "Søket feilet") : (EN ? "No results" : "Ingen treff")) + '</span><span class="sekSub">«' + esc(q) + "» " + (EN ? "within " : "innen ") + avstTekst(SOK_RADIUS) + '</span></span></h2>';
    liste.replaceChildren(sek);
  }
  function visSokFane() {
    const steder = sokAlle.filter(s => iFane(s, fane));
    stederNaa = steder;
    oppdaterSteder();
    const hva = fane;
    visListe(sokAlle, true);
    visSok(steder, steder.length ? steder.length + " " + (steder.length === 1 ? ({ adresser: "adresse", steder: "sted", transport: "sted", stier: "sti", lokalhistorie: "treff", historie: "artikkel" })[fane] : (fane === "lokalhistorie" ? "treff" : fane === "historie" ? "artikler" : fane === "transport" ? "steder" : hva)) + " innen " + avstTekst(SOK_RADIUS) + "" : "Ingen " + hva + " innen " + avstTekst(SOK_RADIUS) + "");
  }
  // ---- Huskeliste: stjernemerk steder, adresser, stier og Wikipedia-artikler. Lagres i nettleseren. ----
  const HUSK_LAGER = "rundt-meg-huskeliste-v1";
  // Lagret: «Vis» viser bare det åpne stedet på kartet, «Vis alle» viser alle lagrede
  let huskVis = "en";
  try { if (localStorage.getItem("rundt-meg-huskvis") === "alle") huskVis = "alle"; } catch (e) {}
  let huskeliste = [];
  try { huskeliste = JSON.parse(localStorage.getItem(HUSK_LAGER) || "[]") || []; } catch (e) { huskeliste = []; }
  const huskKandidat = new Map();
  const HUSK_ART = { sted: ["Sted", "#f4511e"], adresse: ["Adresse", "#b06000"], sti: ["Sti", "#2e7d32"], wiki: ["Wikipedia", "#5f6368"], pos: ["Min posisjon", "#0b8043"] };
  // elementer av en art appen ikke har lenger, tas ut
  if (huskeliste.some(x => !HUSK_ART[x.art])) { huskeliste = huskeliste.filter(x => HUSK_ART[x.art]); try { localStorage.setItem(HUSK_LAGER, JSON.stringify(huskeliste)); } catch (e) {} }
  const huskHar = id => huskeliste.some(x => x.id === id);
  function huskLagre() { try { localStorage.setItem(HUSK_LAGER, JSON.stringify(huskeliste)); } catch (e) {} }
  // stjerne til en rad; dataene huskes så klikket vet hva som skal lagres
  // lagre-merket: i-en fra Splil-logoen, liten (som stjerna) og med tykkere strek så den synes. Grå = ikke lagret, blå = lagret.
  function lagreIkon(paa) {
    return '<svg class="lagreI" viewBox="-10 -38 190 120" width="0.85em" height="0.54em" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="14" stroke-linejoin="miter"><path d="M80.35 0H89.65V60.7H170V70H0V60.7H80.35Z"/><circle cx="85" cy="-21" r="7"/></g></svg>';
  }
  function huskStjerne(obj) {
    huskKandidat.set(obj.id, obj);
    const paa = huskHar(obj.id);
    return '<span class="husk' + (paa ? " paa" : "") + '" role="button" tabindex="0" data-husk="' + esc(obj.id) + '" title="' + (paa ? "Fjern fra Lagret" : "Lagre") + '">' + lagreIkon(paa) + "</span>";
  }
  function huskToggle(id) {
    if (huskHar(id)) huskeliste = huskeliste.filter(x => x.id !== id);
    else { const o = huskKandidat.get(id); if (!o) return; huskeliste.unshift(Object.assign({ t: Date.now() }, o)); }
    huskLagre();
    const paa = huskHar(id);
    document.querySelectorAll(".husk[data-husk]").forEach(el => { if (el.dataset.husk !== id) return; el.classList.toggle("paa", paa); el.innerHTML = lagreIkon(paa); el.title = paa ? "Fjern fra Lagret" : "Lagre"; });
    oppdaterFaner();
    if (fane === "huske") byggHuskeliste();
  }
  // klikk på en stjerne hvor som helst
  document.addEventListener("click", e => {
    const st = e.target.closest(".husk[data-husk]");
    if (!st) return;
    e.preventDefault(); e.stopPropagation();
    huskToggle(st.dataset.husk);
  }, true);
  let huskMarkor = null;
  function huskFjernMarkor() { if (huskMarkor) { huskMarkor.remove(); huskMarkor = null; } }
  // Lagret: hovedkartet viser alle lagrede (samme ikon som ellers); det åpne er uthevet
  let huskMarkorer = [];
  function huskKartTom() {
    huskMarkorer.forEach(m => m.remove()); huskMarkorer = [];
  }
  function huskKart() {
    huskKartTom();
    if (fane !== "huske") return;
    if (!kartLastet && !kart.isStyleLoaded()) { kart.once("load", huskKart); return; }
    for (const x of huskeliste) {
      if (!Number.isFinite(x.lat) || !Number.isFinite(x.lon)) continue;
      const valgtX = x.id === huskApen;
      if (huskVis === "en" && !valgtX) continue;
      let el = utsnittIkon(x);
      if (el) { el.className = ""; el.style.cursor = "pointer"; el.style.lineHeight = "0"; }
      else {
        el = document.createElement("div");
        const ik = x.art === "adresse" || x.art === "sti" || (x.sted && (x.sted.type === "adresse" || x.sted.type === "sti")) ? radIkon(x, "") : "";
        if (ik) { el.innerHTML = ik; el.style.lineHeight = "0"; }
        else el.style.cssText = "width:16px;height:16px;border-radius:50%;box-sizing:border-box;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4);background:" + ((HUSK_ART[x.art] || [])[1] || "#1a73e8");
        el.style.cursor = "pointer";
      }
      el.title = x.navn || (HUSK_ART[x.art] || [""])[0];
      // det åpne: litt større ikon (ingen blå glød)
      if (valgtX) el.style.transform = "scale(1.3)";
      const box = document.createElement("div"); box.appendChild(el); box.style.zIndex = valgtX ? "4" : "3";
      // trykk på ikonet: åpne/lukk det i lista (som å trykke på raden)
      box.addEventListener("click", ev => { ev.stopPropagation(); const li = [...document.querySelectorAll("#huskRad > li, #posRad > li")].find(y => y.dataset.id === x.id); if (li) li.querySelector(".huskNavn")?.click(); });
      huskMarkorer.push(new maplibregl.Marker({ element: box, anchor: "center" }).setLngLat([x.lon, x.lat]).addTo(kart));
    }
  }
  // ---- Turer: du starter og stopper turen selv. Hele turen logges og kan vises på kartet. ----
  const TUR_LAGER = "rundt-meg-turer-v1", TUR_MAKS = 30;
  let turer = { modus: "manuell", opptak: false, aktiv: null, liste: [] };
  try { const v = JSON.parse(localStorage.getItem(TUR_LAGER) || "null"); if (v && Array.isArray(v.liste)) turer = Object.assign(turer, v); } catch (e) {}
  // automatisk logging er fjernet: en automatisk tur som pågikk lagres som ferdig tur
  if (turer.modus === "auto") { turer.modus = "manuell"; if (!turer.opptak && turer.aktiv) { const a = turer.aktiv; turer.aktiv = null; if (a.len >= 50 && a.pkt.length > 1) { turer.liste.unshift(a); turer.liste = turer.liste.slice(0, TUR_MAKS); } } try { localStorage.setItem(TUR_LAGER, JSON.stringify(turer)); } catch (e) {} }
  let turLagretT = 0, turVist = null;
  function turLagre(tving) {
    if (!tving && Date.now() - turLagretT < 10000) return;
    turLagretT = Date.now();
    try { localStorage.setItem(TUR_LAGER, JSON.stringify(turer)); } catch (e) {}
  }
  // avslutter aktiv tur; korte turer (under 50 m) kastes
  function turAvslutt() {
    const a = turer.aktiv; turer.aktiv = null;
    if (a && a.len >= 50 && a.pkt.length > 1) { turer.liste.unshift(a); turer.liste = turer.liste.slice(0, TUR_MAKS); }
    turLagre(true);
  }
  function turPunkt(ny) {
    const logg = turer.opptak;
    let a = turer.aktiv;
    if (a) {
      const [lon, lat] = a.pkt[a.pkt.length - 1], d = avstandPresis({ lat, lon }, ny);
      if (d < 5) return;
      else if (logg) { a.pkt.push([+ny.lon.toFixed(6), +ny.lat.toFixed(6), ny.t]); a.len += d; a.slutt = ny.t; }
    }
    if (!a && logg) turer.aktiv = { id: "tur:" + ny.t, start: ny.t, slutt: ny.t, len: 0, pkt: [[+ny.lon.toFixed(6), +ny.lat.toFixed(6), ny.t]] };
    turLagre(false);
    if (fane === "huske" && document.getElementById("turRad")) byggTurer();
  }
  window.addEventListener("pagehide", () => turLagre(true));
  const turTid = t => { const d = new Date(t), i = new Date(); return (d.toDateString() === i.toDateString() ? "I dag" : d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear()) + " kl. " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
  const turVarighet = ms => { const m = Math.round(ms / 60000); return m < 60 ? m + " min" : Math.floor(m / 60) + " t " + (m % 60) + " min"; };
  function turTegn(tur) {
    turVist = tur ? tur.id : null;
    const data = { type: "FeatureCollection", features: tur && tur.pkt.length > 1 ? [{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: tur.pkt.map(p => [p[0], p[1]]) } }] : [] };
    if (!kart.isStyleLoaded()) { kart.once("idle", () => turTegn(tur)); return; }
    if (!kart.getSource("tur")) {
      kart.addSource("tur", { type: "geojson", data });
      const forsteNavn = (kart.getStyle().layers.find(l => l.type === "symbol") || {}).id;
      // alle ruter i appen er like tykke: 3 px linje med 5 px hvit kant
      kart.addLayer({ id: "tur-kant", type: "line", source: "tur", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff", "line-width": 5 } }, forsteNavn);
      kart.addLayer({ id: "tur-linje", type: "line", source: "tur", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#e8710a", "line-width": 3 } }, forsteNavn);
    } else kart.getSource("tur").setData(data);
    if (tur && tur.pkt.length > 1) {
      let w = 180, e = -180, s = 90, n = -90; for (const [lo, la] of tur.pkt) { w = Math.min(w, lo); e = Math.max(e, lo); s = Math.min(s, la); n = Math.max(n, la); }
      settFri(true);
      kart.fitBounds([[w, s], [e, n]], { padding: 40, maxZoom: 18, duration: 0 });
    }
  }
  function lagreMinPosisjon() {
    if (!minPos) return;
    const p = { lat: minPos.lat, lon: minPos.lon };
    // nærmeste adresse (innen 40 m), ellers nærmeste navngitte sted (innen 60 m)
    const naer = (filter, maks) => { let best = null, bm = maks; for (const q of listeData) { if (!filter(q) || !Number.isFinite(q.lat)) continue; const d = avstand(p, q); if (d < bm) { bm = d; best = q; } } return best; };
    const adr = naer(q => q.type === "adresse" && q.name, 40), sted = naer(q => q.type !== "adresse" && q.name, 60);
    const t = Date.now();
    const navn = adr ? adr.name.split(",")[0] : sted ? "Ved " + sted.name : "Min posisjon";
    huskeliste.unshift({ id: "pos:" + t, art: "pos", navn, info: turTid(t), lat: +p.lat.toFixed(6), lon: +p.lon.toFixed(6), t, pos: { adresse: adr ? adr.name : "", ved: sted ? sted.name : "" } });
    huskLagre();
    byggHuskeliste();
  }
  function byggTurer() {
    const boks = document.getElementById("turRad"); if (!boks) return;
    const alle = (turer.aktiv && turer.aktiv.pkt.length > 1 ? [Object.assign({ paagaar: true }, turer.aktiv)] : []).concat(turer.liste);
    boks.innerHTML = '<div class="turValg"><button type="button" data-tur="opptak" class="turOpptak' + (turer.opptak ? " paa" : "") + '">' + (turer.opptak ? "■ Stopp tur" : "● Start tur") + "</button></div>"
      + (alle.length ? "<ol>" + alle.map(t => '<li data-turid="' + esc(t.id) + '"' + (t.id === turVist ? ' class="valgt"' : "") + '><span class="huskArt" title="' + (t.paagaar ? "Tur som pågår" : "Tur") + '">' + TUR_IKON + '</span><span class="huskNavn"><b>' + esc(turTid(t.start)) + "</b><span>" + (t.paagaar ? "Pågår · " : "") + avstTekst(Math.round(t.len / 10) * 10) + " · " + turVarighet(t.slutt - t.start) + "</span></span>" + (t.paagaar ? "" : '<span class="huskFjern" role="button" tabindex="0" title="Slett turen">✕</span>') + "</li>").join("") + "</ol>"
        : '<p class="tom">' + (turer.opptak ? "Opptaket er i gang." : "Trykk «Start tur» for å ta opp en tur.") + "</p>");
  }
  liste.addEventListener("click", e => {
    if (fane !== "huske") return;
    if (e.target.closest(".lagrePos")) { lagreMinPosisjon(); return; }
    const k = e.target.closest("[data-tur]");
    if (k) {
      const v = k.dataset.tur;
      if (v === "opptak") { if (turer.opptak) { turer.opptak = false; turAvslutt(); } else { turer.opptak = true; turer.aktiv = null; } }
      turLagre(true); byggTurer(); return;
    }
    const li = e.target.closest("#turRad li[data-turid]"); if (!li) return;
    const id = li.dataset.turid;
    if (e.target.closest(".huskFjern")) { turer.liste = turer.liste.filter(t => t.id !== id); if (turVist === id) turTegn(null); turLagre(true); byggTurer(); return; }
    const tur = turer.aktiv && turer.aktiv.id === id ? turer.aktiv : turer.liste.find(t => t.id === id);
    huskFjernMarkor();
    turTegn(turVist === id ? null : tur);
    byggTurer();
  });
  function byggHuskeliste() {
    liste.replaceChildren();
    const turS = document.createElement("section"); turS.className = "inne";
    turS.innerHTML = "<h2>Turer</h2>"; const tr = document.createElement("div"); tr.id = "turRad"; turS.appendChild(tr);
    liste.appendChild(turS); byggTurer();
    const fra = minPos || senter;
    const rad = x => {
      const [artNavn, farge] = HUSK_ART[x.art] || ["", "#5f6368"];
      const li = document.createElement("li"); li.dataset.id = x.id;
      li.innerHTML = '<span class="huskArt" title="' + esc(artNavn) + '" style="color:' + farge + '">' + radIkon(x, artNavn) + "</span><span class=\"huskNavn\"><b>" + esc(x.navn || artNavn) + "</b>" + (x.info ? "<span>" + esc(x.info) + "</span>" : "") + "</span>"
        + (fra && Number.isFinite(x.lat) ? '<span class="hvor">' + avstTekst(Math.round(avstand(fra, x) / 10) * 10) + "</span>" : "")
        + (x.url ? '<a class="huskLes" href="' + esc(x.url) + '" target="_blank" rel="noopener">Les</a>' : "")
        + '<span class="huskFjern" role="button" tabindex="0" title="Fjern">✕</span>';
      return li;
    };
    // egen boks: lagre stedet der jeg står, og mine lagrede posisjoner
    const poser = huskeliste.filter(x => x.art === "pos"), andre = huskeliste.filter(x => x.art !== "pos");
    const posS = document.createElement("section"); posS.className = "inne";
    posS.innerHTML = "<h2>Mine posisjoner" + (poser.length ? " (" + poser.length + ")" : "") + '</h2><button type="button" class="lagrePos"' + (minPos ? "" : " disabled") + ">Lagre min posisjon</button>";
    const pol = document.createElement("ol"); pol.id = "posRad";
    for (const x of poser) pol.appendChild(rad(x));
    posS.appendChild(pol);
    liste.appendChild(posS);
    const seksjon = document.createElement("section"); seksjon.className = "inne";
    const h2 = document.createElement("h2");
    if (andre.length) {
      h2.className = "huskH";
      h2.innerHTML = '<span class="huskHT">' + (EN ? "Saved" : "Lagret") + " (" + andre.length + ')</span><span class="visSeg"><button type="button" data-vis="en"' + (huskVis === "en" ? ' class="paa"' : "") + ">" + (EN ? "Show" : "Vis") + '</button><button type="button" data-vis="alle"' + (huskVis === "alle" ? ' class="paa"' : "") + ">" + (EN ? "Show all" : "Vis alle") + "</button></span>";
    } else h2.innerHTML = (EN ? "Nothing saved yet. Tap " : "Ingen lagrede ennå. Trykk ") + '<span class="husk" style="cursor:default;padding:0 2px">' + lagreIkon(false) + "</span>" + (EN ? " to save." : " for å lagre.");
    seksjon.appendChild(h2);
    const ol = document.createElement("ol"); ol.id = "huskRad";
    for (const x of andre) ol.appendChild(rad(x));
    seksjon.appendChild(ol);
    liste.appendChild(seksjon);
    // åpent kort beholdes når lista bygges på nytt
    if (huskApen && !huskeliste.some(y => y.id === huskApen)) { huskApen = null; valgt = null; ruteApen = false; }
    if (huskApen) {
      const li = [...ol.children, ...pol.children].find(y => y.dataset.id === huskApen);
      if (li) { li.classList.add("valgt"); plasserRute(li); }
      huskKortOppdater();
    }
    huskKart();
  }
  liste.addEventListener("click", e => {
    if (fane !== "huske") return;
    const vb = e.target.closest(".visSeg button");
    if (vb) {
      huskVis = vb.dataset.vis;
      try { localStorage.setItem("rundt-meg-huskvis", huskVis); } catch (er) {}
      document.querySelectorAll(".visSeg button").forEach(b => b.classList.toggle("paa", b.dataset.vis === huskVis));
      huskKart(); huskRamme();
      return;
    }
    const li = e.target.closest("#huskRad > li, #posRad > li"); if (!li) return;
    if (e.target.closest(".huskLes")) return;
    const x = huskeliste.find(y => y.id === li.dataset.id); if (!x) return;
    if (e.target.closest(".huskFjern")) { huskeliste = huskeliste.filter(y => y.id !== x.id); huskLagre(); huskFjernMarkor(); byggHuskeliste(); oppdaterFaner(); return; }
    // kortet åpnes under raden; kartet flyttes ikke. Veibeskrivelse via pilknappen i raden.
    const apne = huskApen !== x.id;
    huskApen = apne ? x.id : null;
    document.querySelectorAll("#huskRad > li, #posRad > li").forEach(y => y.classList.toggle("valgt", apne && y === li));
    ruteApen = false; gaModus = false; tilStart = false;
    valgt = apne && Number.isFinite(x.lat) ? x.id : null;
    plasserRute(apne ? li : null);
    huskKortOppdater();
    huskKart();
    if (apne && huskVis === "en") huskRamme();
  });
  let huskApen = null;
  // flytter kartet slik at det som vises (det åpne, eller alle lagrede) får plass
  function huskRamme() {
    const pkt = huskeliste.filter(x => Number.isFinite(x.lat) && Number.isFinite(x.lon) && (huskVis === "alle" || x.id === huskApen));
    if (!pkt.length) return;
    settFri(true);
    if (pkt.length === 1) { kart.easeTo({ center: [pkt[0].lon, pkt[0].lat], zoom: Math.max(kart.getZoom(), 16), duration: 0 }); return; }
    let w = 180, e = -180, s = 90, n = -90;
    for (const x of pkt) { w = Math.min(w, x.lon); e = Math.max(e, x.lon); s = Math.min(s, x.lat); n = Math.max(n, x.lat); }
    kart.fitBounds([[w, s], [e, n]], { padding: 50, maxZoom: 17, duration: 0 });
  }
  // lagrede elementer som mål for veibeskrivelse
  function huskSteder() { return huskeliste.filter(x => Number.isFinite(x.lat)).map(x => ({ id: x.id, name: x.navn, type: (x.sted && x.sted.type) || "pos", tags: (x.sted && x.sted.tags) || {}, lat: x.lat, lon: x.lon })); }
  function huskKortOppdater() {
    const x = huskApen && huskeliste.find(y => y.id === huskApen);
    const li = x && [...document.querySelectorAll("#huskRad > li, #posRad > li")].find(y => y.dataset.id === x.id);
    if (!x || !li) { infoBoks.remove(); fjernUtsnitt(); return; }
    // sted, adresse og sti: alt appen vet, fra lagringen eller fra dagens data
    let st = x.sted;
    if (!st && x.id.startsWith("s:")) st = kjente().find(y => "s:" + y.id === x.id) || null;
    let felt = [], ekstra = "";
    if (st) {
      felt = st.type === "sti" ? stiKortFelt(st) : st.type !== "adresse" ? infoFelt(st) : [];
      ekstra = wikiHtml(st) + lhwHtml(st) + kmHtml(st);
    } else if (x.art === "pos") {
      felt = [["Type", "Lagret posisjon"], ["Adresse", x.pos && x.pos.adresse], ["Ved", x.pos && x.pos.ved], ["Koordinater", x.lat.toFixed(5) + ", " + x.lon.toFixed(5)]].filter(f => f[1]);
    } else if (x.art === "wiki") {
      felt = [["Type", "Wikipedia-artikkel"]];
      if (x.info) ekstra = '<div class="wikiBoks"><h4>Wikipedia</h4><p class="wikiKort">' + esc(x.info) + "</p></div>";
      if (x.url) felt.push(["Artikkel", "Les på Wikipedia", "", x.url]);
    } else if (x.info) felt = [["Info", x.info]];
    felt = felt.filter(f => f[0] !== "Navn");
    felt.unshift(["Navn", x.navn || ""]);
    const her = minPos || senter;
    if (her && Number.isFinite(x.lat)) felt.push(["Avstand nå", avstTekst(Math.round(avstand(her, x) / 10) * 10) + " " + KOMPASS[Math.round(retningMellom(her, x) / 45) % 8]]);
    if (x.t) { const d = new Date(x.t); felt.push(["Lagret", d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear() + " kl. " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"), "diskret"]); }
    const innhold = "<dl>" + felt.map(([k, v, kl, href]) => "<dt" + (kl ? ' class="' + kl + '"' : "") + ">" + esc(k) + "</dt><dd" + (kl ? ' class="' + kl + '"' : "") + ">" + (href ? '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(v) + "</a>" : esc(v)) + "</dd>").join("") + "</dl>" + ekstra + lese
      + '<p class="kilde">Kilde: ' + (x.art === "wiki" ? "Wikipedia" : x.art === "pos" ? "din posisjon (GPS), adresse fra OSM" : "OSM") + "</p>";
    // samme kort på samme rad: bare teksten oppdateres, kartutsnittet står i ro
    if (utsnittKart && utsnittFor && utsnittFor.id === x.id && infoBoks.previousElementSibling === li && infoBoks.contains(utsnittKart.getContainer()) && infoBoks.querySelector(".huskInnhold")) {
      infoBoks.querySelector(".huskInnhold").innerHTML = innhold; utsnittFor = x;
      return;
    }
    // nytt kort: levende kartutsnitt til høyre (samme kartmotor og stil som hovedkartet), ingen bilder
    fjernUtsnitt();
    infoBoks.classList.add("huskKort");
    infoBoks.innerHTML = '<div class="huskKart"></div><div class="huskInnhold">' + innhold + "</div>";
    li.after(infoBoks);
    lagUtsnitt(x, infoBoks.querySelector(".huskKart"));
  }
  // kartutsnitt i vektor (samme kartstil som appen), med punktet
  var utsnittKart = null, utsnittFor = null, utsnittMarkor = null;
  // ikonet i venstre kolonne i Lagret: samme ikon som på kartet
  const TUR_IKON = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 19c3-1 3-6 7-7s4-6 9-8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M4 19c3-1 3-6 7-7s4-6 9-8" fill="none" stroke="#e8710a" stroke-width="3" stroke-linecap="round"/></svg>';
  let jegUrl = null;
  function radIkon(x, artNavn) {
    if (x.art === "pos") { if (!jegUrl) jegUrl = jegSvg().slice(5, -2); return '<img width="28" height="28" alt="" src="' + jegUrl + '">'; }
    const el = utsnittIkon(x);
    if (el) { el.className = ""; el.style.cursor = ""; return el.outerHTML; }
    if (x.art === "adresse" || (x.sted && x.sted.type === "adresse")) return '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M4 11 12 4l8 7v9H4z" fill="#fbbc04" stroke="#b06000" stroke-width="1.5" stroke-linejoin="round"/></svg>';
    if (x.art === "sti" || (x.sted && x.sted.type === "sti")) return '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 19c3-1 3-6 7-7s4-6 9-8" fill="none" stroke="#2e7d32" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/></svg>';
    return '<span style="line-height:1.2">' + esc(artNavn) + "</span>";
  }
  function utsnittIkon(x) {
    const el = document.createElement("div");
    const st = x.sted;
    const kat = st && st.type !== "adresse" && st.type !== "sti" ? kategoriAv(st.type) : x.art === "wiki" ? "Wikipedia" : null;
    if (kat) { el.innerHTML = ikonHtml(kat, 26); el.style.lineHeight = "0"; return el; }
    return null;
  }
  function fjernUtsnitt() { utsnittMarkor = null; if (utsnittKart) { utsnittKart.remove(); utsnittKart = null; } utsnittFor = null; }
  // kartet lages først når elementet står i siden, så det får riktig størrelse og tegnes
  function lagUtsnitt(x, el) {
    utsnittFor = x;
    utsnittKart = new maplibregl.Map({ container: el, style: lagStil(), center: [Number.isFinite(x.lon) ? x.lon : FALLBACK.lon, Number.isFinite(x.lat) ? x.lat : FALLBACK.lat], zoom: 16.5, interactive: false, attributionControl: false, fadeDuration: 0 });
    traerMonster(utsnittKart);
    utsnittKart.on("load", tegnUtsnitt);
    utsnittKart.on("load", () => fargeKart(utsnittKart));
    utsnittKart.on("styledata", () => { if (utsnittKart && !utsnittKart.getSource("utsnitt")) tegnUtsnitt(); });
    // sikkerhetsnett: tegn så snart stilen er klar, selv om load-hendelsen uteblir
    const k = utsnittKart, t0 = Date.now();
    const sjekk = setInterval(() => {
      if (utsnittKart !== k || Date.now() - t0 > 15000) { clearInterval(sjekk); return; }
      if (k.isStyleLoaded() && !k.getSource("utsnitt")) tegnUtsnitt();
      if (k.getSource("utsnitt")) { clearInterval(sjekk); k.triggerRepaint(); }
    }, 200);
  }
  // jeg-ikonet i utsnittet følger posisjonen (synes når du står innenfor utsnittet)
  function utsnittMeg() {
    const k = utsnittKart;
    if (!k || !k.getSource("utsnitt-meg")) return;
    k.getSource("utsnitt-meg").setData({ type: "FeatureCollection", features: minPos ? [{ type: "Feature", properties: { retning }, geometry: { type: "Point", coordinates: [minPos.lon, minPos.lat] } }] : [] });
    settMegMarkor(k, minPos, false);
  }
  function tegnUtsnitt() {
    const k = utsnittKart, x = utsnittFor;
    if (!k || !x || !Number.isFinite(x.lat)) return;
    if (!k.isStyleLoaded()) { k.once("styledata", tegnUtsnitt); return; }
    const farge = (HUSK_ART[x.art] || [])[1] || "#1a73e8";
    const data = { type: "FeatureCollection", features: [{ type: "Feature", properties: {}, geometry: { type: "Point", coordinates: [x.lon, x.lat] } }] };
    if (!k.getSource("utsnitt")) {
      k.addSource("utsnitt", { type: "geojson", data });
      k.addLayer({ id: "utsnitt-punkt", type: "circle", source: "utsnitt", filter: ["==", ["geometry-type"], "Point"], paint: { "circle-radius": 7, "circle-color": farge, "circle-stroke-color": "#fff", "circle-stroke-width": 2 } });
    } else k.getSource("utsnitt").setData(data);
    if (!k.getSource("utsnitt-meg")) {
      if (!k.hasImage("jeg")) { const l = jegLerret(0, 4); k.addImage("jeg", l.getContext("2d").getImageData(0, 0, l.width, l.height), { pixelRatio: 16 }); }   // samme 50 % som jeg-ikonet i hovedkartet
      k.addSource("utsnitt-meg", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      k.addLayer({ id: "utsnitt-meg", type: "symbol", source: "utsnitt-meg", layout: { "icon-image": "jeg", "icon-rotate": ["coalesce", ["get", "retning"], 0], "icon-rotation-alignment": "map", "icon-allow-overlap": true, "icon-ignore-placement": true } });
    }
    utsnittMeg();
    k.setPaintProperty("utsnitt-punkt", "circle-color", farge);
    // samme ikon som i hovedkartet (kategori-ikon)
    const el = utsnittIkon(x);
    k.setPaintProperty("utsnitt-punkt", "circle-opacity", el ? 0 : 1);
    k.setPaintProperty("utsnitt-punkt", "circle-stroke-opacity", el ? 0 : 1);
    if (utsnittMarkor) { utsnittMarkor.remove(); utsnittMarkor = null; }
    if (el) utsnittMarkor = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([x.lon, x.lat]).addTo(k);
    k.jumpTo({ center: [x.lon, x.lat], zoom: 16.5 });
    k.resize(); k.triggerRepaint();
  }
  // Huskeliste er en egen knapp i verktøylinjen; den bruker samme visning som en fane
  let forFane = "steder";
  VK.huskKnapp.addEventListener("click", () => { if (fane !== "huske") slaaAvAndre("huske"); byttFane(fane === "huske" ? forFane : "huske"); });
  document.getElementById("faner").addEventListener("click", e => {
    const b = e.target.closest("button[data-fane]");
    // trykk på fanen som allerede er valgt, velger den bort: ingen fane (rent kart, kortene uten innhold)
    if (b) byttFane(b.dataset.fane === fane ? "ingen" : b.dataset.fane);
  });
  function byttFane(ny) {
    if (!ny || ny === fane) return;
    const fraHuske = fane === "huske";
    if (ny === "huske") forFane = fane;
    fane = ny;
    setTimeout(settSokNavn, 0);   // «Fane: sted» i søkefeltet
    // ny fane: sorteringen og rekkefølgen i lista er tilbake til standard
    sortValgt.clear(); adrSort = "avstand";
    document.body.classList.toggle("ingenFane", fane === "ingen");
    setTimeout(oppdaterSteder, 0);
    const hk = VK.huskKnapp; hk.classList.toggle("paa", fane === "huske"); document.body.classList.toggle("huskPaa", fane === "huske"); hk.setAttribute("aria-pressed", String(fane === "huske"));
    if (fane !== "huske") { huskFjernMarkor(); huskKartTom(); if (turVist) turTegn(null); if (huskApen) { huskApen = null; infoBoks.remove(); fjernUtsnitt(); ruteApen = false; gaModus = false; tilStart = false; } }
    // huskelisten: fritt kart. Tilbake til fast visning når du går ut av den.
    if (fane === "huske") settFri(true);
    else if (fraHuske) { settFri(false); const p = senter || minPos; if (p && !sokAktiv) tegnBoks(p, true); else if (boks) lasTilBoks(boks, true); }
    if (fane === "huske") { oppdaterFaner(); byggHuskeliste(); oppdaterSteder(); return; }
    aktivKat = null;
    aktivIds = null;
    valgt = null;
    const sokVises = sokAktiv && !document.getElementById("sokFlate").classList.contains("skjult");
    visListe(sokVises ? sokAlle : listeData, sokVises);
    if (sokAktiv) visSokFane(); else oppdaterSteder();
  }
  let aktivKilde = "liste";
  // målene for kanten regnes én gang per runde (ikke for hvert sted): kartets størrelse, rammen og et indre område i grader.
  // Et sted inne i det indre området (der selv et stort ikon er helt inne) beholder plassen sin uten omregning til skjermpunkt.
  let kantMal = null;
  function lagKantMal() {
    const c = kart.getCanvas(), w = c.clientWidth, hh = c.clientHeight, V = kartV(), B = kartB(), m = 32 * 1.08 / 2 + 2;
    let inne = null;
    if (w && hh && !kart.getPitch() && !kart.getBearing()) { const a = kart.unproject([V + m, m]), b = kart.unproject([w - m, hh - B - m]); inne = { w: a.lng, n: a.lat, e: b.lng, s: b.lat }; }
    kantMal = { w, hh, V, B, inne };
    queueMicrotask(() => { kantMal = null; });
    return kantMal;
  }
  function innenforKant(p, stor) {
    const k = kantMal || lagKantMal(), w = k.w, hh = k.hh;
    if (!w || !hh) return p;
    if (k.inne && p.lon > k.inne.w && p.lon < k.inne.e && p.lat < k.inne.n && p.lat > k.inne.s) return p;
    const halvIkon = (stor ? 32 * 1.08 : 32 * 0.82) / 2 + 2;
    const pt = kart.project([p.lon, p.lat]);
    const x = Math.min(Math.max(pt.x, k.V + halvIkon), w - halvIkon);
    const y = Math.min(Math.max(pt.y, halvIkon), hh - k.B - halvIkon);
    if (x === pt.x && y === pt.y) return p;
    const ll = kart.unproject([x, y]);
    return { lat: ll.lat, lon: ll.lng };
  }
  // Ikke legg appens ikoner over navn i kartet: flytt ikonet til et ledig punkt (sti: et annet punkt langs stien)
  // svaret huskes så lenge kartet står likt (samme midtpunkt, zoom og størrelse): ellers ble det spurt kartet om veinavn opptil
  // 37 ganger per sted hver gang ikonene ble tegnet på nytt (f.eks. ved valg i lista). Glemmes når kartet er ferdig tegnet.
  let unngaVis = "", unngaHusk = new Map();
  kart.on("idle", () => { unngaHusk.clear(); });
  function unngaEtikett(p, s, stor) {
    if (!kart.getLayer("veinavn") || kart.getLayoutProperty("veinavn", "visibility") === "none") return p;
    const c = kart.getCanvas(), w = c.clientWidth, hh = c.clientHeight;
    if (!w || !hh) return p;
    const m = kart.getCenter(), vis = m.lng.toFixed(6) + "," + m.lat.toFixed(6) + "," + kart.getZoom().toFixed(3) + "," + w + "x" + hh + "," + kartV() + "," + kartB();
    if (vis !== unngaVis) { unngaVis = vis; unngaHusk.clear(); }
    const nokkel = (s && s.id) + "|" + p.lat.toFixed(7) + "," + p.lon.toFixed(7) + "|" + (stor ? 1 : 0);
    const husket = unngaHusk.get(nokkel);
    if (husket) return husket;
    const svar = unngaEtikettRegn(p, s, stor, w, hh);
    unngaHusk.set(nokkel, svar);
    return svar;
  }
  function unngaEtikettRegn(p, s, stor, w, hh) {
    const half = (stor ? 32 * 1.08 : 32 * 0.82) / 2 + 1;
    const V = kartV(), Bn = kartB(), ledig = q => q.x >= V + half && q.y >= half && q.x <= w - half && q.y <= hh - Bn - half && !kart.queryRenderedFeatures([[q.x - half, q.y - half], [q.x + half, q.y + half]], { layers: ["veinavn"] }).length;
    const p0 = kart.project([p.lon, p.lat]);
    if (ledig(p0)) return p;
    const L = s && s.type === "sti" && s.tags && s.tags["@linje"];
    if (L && L.length > 1) {
      const kand = [];
      for (let i = 1; i < L.length; i++) {
        const a = kart.project(L[i - 1]), b = kart.project(L[i]);
        const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 6));
        for (let j = 0; j <= n; j++) { const f = j / n; kand.push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }); }
      }
      kand.sort((u, v) => Math.hypot(u.x - p0.x, u.y - p0.y) - Math.hypot(v.x - p0.x, v.y - p0.y));
      for (const q of kand) if (ledig(q)) { const ll = kart.unproject([q.x, q.y]); return { lat: ll.lat, lon: ll.lng }; }
    }
    for (const r of [half * 1.2, half * 1.8, half * 2.6]) {
      for (let k = 0; k < 12; k++) {
        const v = k * Math.PI / 6, q = { x: p0.x + Math.cos(v) * r, y: p0.y + Math.sin(v) * r };
        if (ledig(q)) { const ll = kart.unproject([q.x, q.y]); return { lat: ll.lat, lon: ll.lng }; }
      }
    }
    return p;
  }
  // åpne kategorier under «På kartet», lest fra lista slik den faktisk står (ikke fra huskede valg)
  // lukkes en kategori/gate, lukkes også det som er valgt inni den (flis, sted og åpent kort), så kartet går tilbake til normal visning
  function lukkValgInni(d) {
    let endret = false;
    for (const f of felter) if (f.rad && d.contains(f.rad) && f.apenKat && f.apenKat()) { f.lukk(); endret = true; }
    if (endret) { aktivKat = null; aktivIds = null; }
    const v = valgt && [...d.querySelectorAll("[data-id]")].some(x => x.dataset.id === valgt);
    if (v || (endret && valgt)) { valgt = null; ruteApen = false; endret = true; }
    if (endret) { try { merkValgt(); } catch (e) {} }
  }
  let kartToggleVent = false;
  function kartEtterToggle() { if (kartToggleVent) return; kartToggleVent = true; requestAnimationFrame(() => { kartToggleVent = false; try { oppdaterSteder(); } catch (e) {} }); }
  function apneInneGrupper() { return new Set([...document.querySelectorAll('#liste details.hoved[data-klasse="inne"][open]')].map(d => d.dataset.g)); }
  // kartikonene vises med en gang (ingen inntoning)
  const kartNy = () => false;
  const KART_OPAS = () => ["case", ["==", ["get", "aktiv"], false], 0.18, 1];
  // hotspots åpne: oversikten viser bare rammene; er en hotspot valgt, vises stedene i den (på sin ekte plass, i full styrke)
  var hotspotVis = null;
  // hotspots i 2× og 3× dekker mer enn søkeradien: stedene der er ikke i lista, men skal kunne vises og velges
  var hotspotSteder = [];
  const kjente = () => stederNaa.concat(listeData, hotspotSteder, langsSteder);
  function oppdaterSteder() {
    if (typeof kameraPaa !== "undefined" && kameraPaa) kameraTegn();
    const src = kart.getSource("steder");
    if (!src) return;
    tegnBilderKart();
    // huskeliste, bilder, ingen fane og guidemodus: ikonene fra min posisjon skjules
    if (fane === "huske" || fane === "bilder" || fane === "ingen" || guide) { src.setData({ type: "FeatureCollection", features: [] }); if (fane === "bilder") tegnBilderKart(); return; }
    const sok = sokAktiv;
    const iSok = new Set(sok ? stederNaa.map(s => s.id) : []);
    const pool = hotspotVis ? hotspotSteder : sok ? stederNaa.concat(listeData.filter(s => !iSok.has(s.id))) : stederNaa;
    // Vipp kart (kartet krympet): stedene utenfor kartrammen vises også, på sin ekte plass …
    const vippAktiv = typeof vippPaa !== "undefined" && vippPaa && vippZoom != null;
    const utvidet = vippAktiv && kart.getZoom() < vippZoom - 0.2;
    const fastPlass = vippAktiv || !!(window.retningOppPaa && window.retningOppPaa() && !fri);
    // … men bare de som ligger i kjegle-retningen (innenfor ±30° av retningen du peker)
    const iKjegle = s => {
      if (!minPos || s.olat == null) return false;
      const d = Math.PI / 180, a = minPos, y = Math.sin((s.olon - a.lon) * d) * Math.cos(s.olat * d), x = Math.cos(a.lat * d) * Math.sin(s.olat * d) - Math.sin(a.lat * d) * Math.cos(s.olat * d) * Math.cos((s.olon - a.lon) * d);
      const rel = ((Math.atan2(y, x) / d - (vippDreid ?? 0)) % 360 + 540) % 360 - 180;
      return Math.abs(rel) <= 30;
    };
    const hot = hotspotVis;
    // armene på kartet (proxy-nettet): ikonene på sin ekte plass, ellers står stedet et annet sted enn A-ringen
    const ekte = s => (sok || utvidet || hot || pxNett) && s.olat != null ? { lat: s.olat, lon: s.olon } : { lat: s.lat, lon: s.lon };
    const iKat = s => !!aktivKat && !!aktivIds && aktivIds.has(s.id);
    // åpne grupper sortert etter avstand, kompass, relativ (og Kultur, Stier, Historie): stedene i dem vises og får full styrke
    const apneRad = new Set([...document.querySelectorAll("#liste details.radGruppe[open]")].flatMap(d => d.ids || []));
    const valgtS = valgt ? pool.find(s => s.id === valgt) : null;
    const ring = valgtS && valgtS.type === "adresse" ? byggFor(valgtS) : null;
    // ved søk: marker bygningene til adressetreff, maks 300
    const ringer = ring ? [ring] : [];
    // flere adressetreff: bare fargelegg byggene (ingen ikon); én adresse: både farge og ikon
    const adrTreff = sok ? stederNaa.filter(s => s.type === "adresse") : [];
    const skjulAdr = new Set();
    if (sok && stederNaa.length <= 300) for (const s of adrTreff) { const r = byggFor(s, true); if (!r) continue; if (!ringer.includes(r)) ringer.push(r); if (adrTreff.length > 1 && s.id !== valgt) skjulAdr.add(s.id); }
    const bsrc = kart.getSource("valgt-bygg");
    if (bsrc) bsrc.setData({ type: "FeatureCollection", features: ringer.map(r => ({ type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [r] } })) });
    // valgt adresse (klikk eller søk på én adresse): alltid farge + ikon
    const skjulMerke = null;
    const apneInne = apneInneGrupper();
    const synlige = pool.filter(s => s.id !== skjulMerke && !skjulAdr.has(s.id)).filter(s => fane !== "adresser" || sok || s.type === "adresse" || s.id === valgt).filter(s => s.id === valgt || iKat(s) || ((sok ? iSok.has(s.id) : (!s.outside || hot || (utvidet && iKjegle(s))) && (fane === "stier" ? iFane(s, "stier") : (fane === "lokalhistorie" || fane === "historie") ? iFane(s, fane) : (iFane(s, fane === "transport" ? "transport" : "steder") && (!mangeKat(s) || kategoriAv(s.type) === "Benk" || apneRad.has(s.id) || apneInne.has(HOVED_AV[kategoriAv(s.type)] || "Annet"))))))).filter(s => !hot || hot.ids.has(s.id) || s.id === valgt).filter(s => !pxNett || s.id === valgt);   // armene på kartet: bare det valgte stedet, ingen uttonede ikoner
    const fokus = !!(valgt || aktivKat);
    // åpen kategori i lista (Steder/Transport): kategoriens ikoner i full styrke, resten tones ut på kartet
    // søk: treffene tones også ut til en kategori åpnes (da gjelder åpne kategorier både på og utenfor kartet)
    const apneG = (!fokus && (fane === "steder" || fane === "transport")) ? (sok ? new Set([...document.querySelectorAll("#liste details.hoved[open]")].map(d => d.dataset.g)) : apneInne) : null;
    const iApen = s => apneG.has(HOVED_AV[kategoriAv(s.type)] || "Annet");
    for (const s of synlige) registrerIkon(sikreIkon(kategoriAv(s.type)));
    src.setData({
      type: "FeatureCollection",
      features: synlige.map(s => {
        // Steder/Transport uten noe valgt: alle ikonene tones ut; åpen kategori: dens ikoner i full styrke
        // uten noe valgt tones alle ikonene ut i alle faner (ikke ved søk); åpen kategori (Steder/Transport) eller valg gir full styrke
        // inne i en valgt hotspot er stedene tonet ut, til du velger ett
        const aktiv = fokus ? (valgt ? s.id === valgt : iKat(s)) : hot ? false : apneRad.size ? apneRad.has(s.id) : apneG ? (apneG.size ? iApen(s) : false) : false;
        // Vipp kart og «Retning opp»: kartet zoomes eller dreies hele tiden, så ikonene står fast på sin plass på kartet (ingen flytting bort
        // fra navn eller inn mot rammen, som regnes i skjermpunkter og ville få ikonene til å hoppe når kartet beveger seg)
        const e0 = ekte(s), pk = fastPlass ? e0 : innenforKant(e0, s.id === valgt), p = fastPlass ? e0 : pk === e0 ? unngaEtikett(e0, s, s.id === valgt) : pk;
        return {
          type: "Feature",
          properties: { pid: s.id, wiki: !!wikiAv(s) && s.type !== "wikipedia" && pk === e0 && (sok || !s.outside), type: s.type, ikon: sikreIkon(kategoriAv(s.type)), farge: fargeNaa, valgt: s.id === valgt, aktiv, ny: kartNy(s.id) },
          geometry: { type: "Point", coordinates: [p.lon, p.lat] }
        };
      })
    });
  }
  let veinett = null;
  const GA_OK = /^(footway|path|steps|pedestrian|residential|service|living_street|unclassified|tertiary|tertiary_link|secondary|secondary_link|primary|primary_link|track|cycleway|corridor|road|bridleway|trunk_link)$/;
  function veiNavn(t) {
    if (t.name) return t.name;
    if (t.highway === "steps") return "trappen";
    if (t.footway === "sidewalk") return "fortauet";
    if (t.footway === "crossing" || t.highway === "crossing") return "fotgjengerfeltet";
    if (t.highway === "footway" || t.highway === "pedestrian" || t.highway === "cycleway") return "gangveien";
    if (t.highway === "path" || t.highway === "track" || t.highway === "bridleway") return "stien";
    if (t.highway === "service") return "atkomstveien";
    return "veien";
  }
  function byggVeinett(doc, noder) {
    const naboer = new Map();
    const pos = new Map();
    const legg = (a, b, len, navn, info) => { if (!naboer.has(a)) naboer.set(a, []); naboer.get(a).push({ til: b, len, navn, ...info }); };
    for (const el of doc.getElementsByTagName("way")) {
      const t = lesTags(el);
      if (!t.highway || !GA_OK.test(t.highway)) continue;
      if (t.foot === "no" || t.access === "no" && t.foot !== "yes") continue;
      const navn = veiNavn(t);
      const straff = t.highway === "steps" ? 1.3 : 1;
      const info = { hw: t.highway, kryss: t.footway === "crossing" || t.highway === "crossing", fortau: t.footway === "sidewalk", harNavn: !!t.name, wid: el.getAttribute("id"), sf: t.surface || null, tt: t.tracktype || null };
      let forrige = null;
      for (const barn of el.children) {
        if (barn.tagName !== "nd") continue;
        const id = barn.getAttribute("ref");
        const n = noder.get(id);
        if (!n) { forrige = null; continue; }
        pos.set(id, n);
        if (forrige) {
          const len = avstandPresis(noder.get(forrige), n);
          legg(forrige, id, len * straff, navn, info);
          legg(id, forrige, len * straff, navn, info);
        }
        forrige = id;
      }
    }
    return { naboer, pos };
  }
  // ---- Underlag (kun fra OSM: surface, ellers tracktype; ingen gjetting) ----
  const UNDERLAG_ORD = { asphalt: "asfalt", paved: "fast dekke", concrete: "betong", "concrete:plates": "betong", "concrete:lanes": "betong", chipseal: "asfalt", paving_stones: "belegningsstein", sett: "brostein", cobblestone: "brostein", unhewn_cobblestone: "kuppelstein", metal: "metall", wood: "tre", compacted: "grus", fine_gravel: "grus", gravel: "grus", pebblestone: "småstein", unpaved: "uten fast dekke", ground: "jord", dirt: "jord", earth: "jord", grass: "gress", grass_paver: "gressarmering", woodchips: "flis", sand: "sand", mud: "gjørme", rock: "fjell", stone: "stein", artificial_turf: "kunstgress", tartan: "tartan", rubber: "gummi" };
  const TRACKTYPE_ORD = { grade1: "fast dekke", grade2: "grus", grade3: "blandet grus og jord", grade4: "mykt underlag", grade5: "mykt underlag" };
  const UNDERLAG_FAKTOR = { asfalt: 1, "fast dekke": 1, betong: 1, belegningsstein: 1, metall: 1, tre: 1, tartan: 1, gummi: 1, kunstgress: 1, brostein: 1.05, gressarmering: 1.1, grus: 1.1, "uten fast dekke": 1.15, småstein: 1.2, "blandet grus og jord": 1.15, jord: 1.2, gress: 1.2, flis: 1.2, kuppelstein: 1.2, "mykt underlag": 1.25, sand: 1.4, gjørme: 1.4, fjell: 1.4, stein: 1.4 };
  function underlagAv(k) {
    if (!k) return null;
    if (k.sf) { const f = k.sf.split(";")[0].trim(); return UNDERLAG_ORD[f] || f.replace(/_/g, " "); }
    if (k.tt && TRACKTYPE_ORD[k.tt]) return TRACKTYPE_ORD[k.tt];
    return null;
  }
  // tidsfaktor: trapp alltid tregere; ellers underlag; mangler underlag brukes bare vegtypen (sti/traktorvei litt tregere)
  function tidFaktor(k) {
    if (!k) return 1;
    if (k.hw === "steps") return 1.8;
    const u = underlagAv(k);
    if (u) return UNDERLAG_FAKTOR[u] || 1.1;
    if (k.hw === "path" || k.hw === "track" || k.hw === "bridleway") return 1.15;
    return 1;
  }
  const STREK = {
    fast: { navn: "Fast dekke", dash: "", w: 2 },
    grus: { navn: "Grus", dash: "6 3", w: 2 },
    natur: { navn: "Naturunderlag", dash: "0.1 3.5", w: 2.4 },
    trapp: { navn: "Trapp", dash: "", w: 1.6 },
    ukjent: { navn: "Ukjent underlag", dash: "", w: 0.8 }
  };
  const STREK_REKKE = ["fast", "grus", "natur", "trapp", "ukjent"];
  function strekAv(k) {
    if (!k) return "ukjent";
    if (k.hw === "steps") return "trapp";
    const u = underlagAv(k);
    if (!u) return "ukjent";
    if (/^(asfalt|fast dekke|betong|belegningsstein|brostein|metall|tre|tartan|gummi|kunstgress)$/.test(u)) return "fast";
    if (/^(grus|gressarmering|småstein|blandet grus og jord)$/.test(u)) return "grus";
    return "natur";
  }
  let kantVedPos = null, kantVedFor = null;
  function stiDeler(linje) {
    if (!veinett) return linje.slice(1).map((c, i) => ({ l: avstandPresis({ lat: linje[i][1], lon: linje[i][0] }, { lat: c[1], lon: c[0] }), k: null }));
    if (kantVedFor !== veinett) { kantVedFor = veinett; kantVedPos = new Map(); for (const [id, q] of veinett.pos) kantVedPos.set(q.lon.toFixed(7) + "," + q.lat.toFixed(7), id); }
    const ut = [];
    for (let i = 1; i < linje.length; i++) {
      const a = linje[i - 1], b = linje[i];
      const ia = kantVedPos.get(a[0].toFixed(7) + "," + a[1].toFixed(7)), ib = kantVedPos.get(b[0].toFixed(7) + "," + b[1].toFixed(7));
      const k = ia && ib ? (veinett.naboer.get(ia) || []).find(x => x.til === ib) || null : null;
      ut.push({ l: avstandPresis({ lat: a[1], lon: a[0] }, { lat: b[1], lon: b[0] }), k });
    }
    return ut;
  }
  function avstandPresis(a, b) {
    const cos = Math.cos(((a.lat + b.lat) / 2) * Math.PI / 180);
    return Math.hypot((b.lon - a.lon) * 111320 * cos, (b.lat - a.lat) * 111320);
  }
  function retningMellom(a, b) {
    const cos = Math.cos(a.lat * Math.PI / 180);
    return (Math.atan2((b.lon - a.lon) * cos, b.lat - a.lat) * 180 / Math.PI + 360) % 360;
  }
  function kryssesBygg(p, q) {
    const w = Math.min(p.lon, q.lon), e = Math.max(p.lon, q.lon), s = Math.min(p.lat, q.lat), n = Math.max(p.lat, q.lat);
    const kryss = (ax, ay, bx, by, cx, cy, dx, dy) => {
      const d1 = (dx - cx) * (ay - cy) - (dy - cy) * (ax - cx), d2 = (dx - cx) * (by - cy) - (dy - cy) * (bx - cx);
      const d3 = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax), d4 = (bx - ax) * (dy - ay) - (by - ay) * (dx - ax);
      return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0));
    };
    for (const b of byggListe) {
      if (b.e < w || b.w > e || b.n < s || b.s > n) continue;
      if (inniRing(p.lon, p.lat, b.ring) || inniRing(q.lon, q.lat, b.ring)) continue;
      const R = b.ring;
      for (let i = 1; i < R.length; i++) if (kryss(p.lon, p.lat, q.lon, q.lat, R[i - 1][0], R[i - 1][1], R[i][0], R[i][1])) return true;
    }
    return false;
  }
  function snapTilVei(p) {
    const cos = Math.cos(p.lat * Math.PI / 180);
    const X = q => q.lon * 111320 * cos, Y = q => q.lat * 111320;
    const px = X(p), py = Y(p);
    const kandidater = [];
    for (const [aid, liste] of veinett.naboer) {
      const a = veinett.pos.get(aid);
      const ax = X(a), ay = Y(a);
      for (const k of liste) {
        if (aid > k.til) continue;
        const b = veinett.pos.get(k.til);
        const bx = X(b), by = Y(b);
        const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
        const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
        const qx = ax + t * dx, qy = ay + t * dy;
        const d = Math.hypot(px - qx, py - qy);
        if (d > 150) continue;
        const seg = Math.sqrt(l2);
        kandidater.push({ a: aid, b: k.til, d, tA: t * seg * (k.len / (seg || 1)), tB: (1 - t) * seg * (k.len / (seg || 1)), navn: k.navn, kant: k, p: { lat: qy / 111320, lon: qx / (111320 * cos) } });
      }
    }
    kandidater.sort((x, y) => x.d - y.d);
    for (const k of kandidater.slice(0, 60)) if (!kryssesBygg(p, k.p)) return k;
    return kandidater[0] || null;
  }
  function finnRute(fra, til) {
    const luft = avstandPresis(fra, til);
    const direkteOk = luft <= 40 && !kryssesBygg(fra, til);
    const direkte = direkteOk ? { punkter: [fra, til], navn: ["direkte"], startGap: 0, sluttGap: 0, direkte: true } : null;
    if (!veinett || !veinett.pos.size) return direkte;
    const s = snapTilVei(fra), m = snapTilVei(til);
    if (!s || !m || s.d > 150 || m.d > 150) return direkte;
    const ekstra = new Map();
    const kobl = (u, v, len, navn, kant) => { if (!ekstra.has(u)) ekstra.set(u, []); ekstra.get(u).push({ ...kant, til: v, len, navn }); };
    for (const [vid, sn] of [["S", s], ["M", m]]) {
      kobl(vid, sn.a, sn.tA, sn.navn, sn.kant); kobl(sn.a, vid, sn.tA, sn.navn, sn.kant);
      kobl(vid, sn.b, sn.tB, sn.navn, sn.kant); kobl(sn.b, vid, sn.tB, sn.navn, sn.kant);
    }
    if (s.a === m.a && s.b === m.b) { const l = Math.abs(s.tA - m.tA); kobl("S", "M", l, s.navn, s.kant); kobl("M", "S", l, s.navn, s.kant); }
    const pos = id => id === "S" ? s.p : id === "M" ? m.p : veinett.pos.get(id);
    const kanter = id => (veinett.naboer.get(id) || []).concat(ekstra.get(id) || []);
    const mal = m.p;
    const g = new Map([["S", 0]]), fraNode = new Map(), fraNavn = new Map(), ferdig = new Set();
    const heap = [[avstandPresis(s.p, mal), "S"]];
    const opp = i => { while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const ned = i => { for (;;) { const l = 2 * i + 1, r = l + 1; let m2 = i; if (l < heap.length && heap[l][0] < heap[m2][0]) m2 = l; if (r < heap.length && heap[r][0] < heap[m2][0]) m2 = r; if (m2 === i) break; [heap[m2], heap[i]] = [heap[i], heap[m2]]; i = m2; } };
    while (heap.length) {
      const [, u] = heap[0];
      const sist = heap.pop();
      if (heap.length) { heap[0] = sist; ned(0); }
      if (ferdig.has(u)) continue;
      ferdig.add(u);
      if (u === "M") break;
      for (const k of kanter(u)) {
        if (ferdig.has(k.til)) continue;
        const ng = g.get(u) + k.len;
        if (ng < (g.has(k.til) ? g.get(k.til) : Infinity)) {
          g.set(k.til, ng); fraNode.set(k.til, u); fraNavn.set(k.til, k);
          heap.push([ng + avstandPresis(pos(k.til), mal), k.til]); opp(heap.length - 1);
        }
      }
    }
    if (!ferdig.has("M")) return direkte;
    const ids = ["M"];
    while (ids[0] !== "S") ids.unshift(fraNode.get(ids[0]));
    const kantListe = ids.slice(1).map(id => fraNavn.get(id));
    const rute = { punkter: ids.map(pos), ids, kanter: kantListe, navn: kantListe.map(k => k.navn), startGap: s.d, sluttGap: m.d };
    const total = g.get("M") + s.d + m.d;
    if (direkte && total > luft * 2 + 15) return direkte;
    return rute;
  }
  const HIMMEL = ["nord", "nordøst", "øst", "sørøst", "sør", "sørvest", "vest", "nordvest"];
  // ruta og høydeprofilen har fanens farge (Steder rød, Adresser gul, Stier grønn …)
  const fargeFane = () => getComputedStyle(document.body).getPropertyValue("--faneFarge").trim() || "#1a73e8";
  const GENERISK = new Set(["gangveien", "fortauet", "stien", "trappen", "veien", "atkomstveien", "fotgjengerfeltet", "direkte"]);
  const BILVEI = /^(residential|living_street|unclassified|tertiary|tertiary_link|secondary|secondary_link|primary|primary_link|service|road|pedestrian)$/;
  function veiLangs(p) {
    if (!veinett) return null;
    const cos = Math.cos(p.lat * Math.PI / 180), px = p.lon * 111320 * cos, py = p.lat * 111320;
    let best = null, bd = 22;
    for (const [aid, liste] of veinett.naboer) {
      const a = veinett.pos.get(aid); const ax = a.lon * 111320 * cos, ay = a.lat * 111320;
      if (Math.abs(ax - px) > 300 || Math.abs(ay - py) > 300) continue;
      for (const k of liste) {
        if (!k.harNavn || !BILVEI.test(k.hw || "") || aid > k.til) continue;
        const b = veinett.pos.get(k.til); const bx = b.lon * 111320 * cos, by = b.lat * 111320;
        const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
        const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2));
        const d = Math.hypot(px - ax - t * dx, py - ay - t * dy);
        if (d < bd) { bd = d; best = k.navn; }
      }
    }
    return best;
  }
  function lagSteg(rute, fra, til, tilNavn) {
    const rund = m => m < 50 ? Math.max(5, Math.round(m / 5) * 5) : Math.round(m / 10) * 10;
    const P = [fra].concat(rute.punkter).concat([til]);
    const L = [];
    let total = 0;
    for (let i = 1; i < P.length; i++) { const l = avstandPresis(P[i - 1], P[i]); L.push(l); total += l; }
    if (rute.direkte) return { steg: ["Gå rett mot " + tilNavn + " i " + rund(total) + " m", "Du er fremme ved " + tilNavn], total, tid: total / 80, deler: [{ l: total, k: null }], starter: [[fra.lon, fra.lat]] };
    // kantinfo per segment i (P[i] -> P[i+1])
    const K0 = rute.kanter || rute.navn.map(n => ({ navn: n }));
    const E = [K0[0] || { navn: "veien" }].concat(K0).concat([K0[K0.length - 1] || { navn: "veien" }]);
    const ID = [null].concat(rute.ids || []).concat([null]);
    const kum = [0];
    for (let i = 0; i < L.length; i++) kum.push(kum[i] + L[i]);
    let tid = 0;
    for (let i = 0; i < L.length; i++) tid += L[i] * tidFaktor(E[i]) / 80;
    const punktVed = d => { d = Math.max(0, Math.min(total, d)); let i = 1; while (i < kum.length - 1 && kum[i] < d) i++; const f = L[i - 1] ? (d - kum[i - 1]) / L[i - 1] : 0; return { lat: P[i - 1].lat + (P[i].lat - P[i - 1].lat) * f, lon: P[i - 1].lon + (P[i].lon - P[i - 1].lon) * f }; };
    const vinkel = (a, b) => ((b - a + 540) % 360) - 180;
    const navngitt = k => k && k.harNavn !== false && !GENERISK.has(k.navn);
    const nokkel = k => navngitt(k) ? "n:" + k.navn : "g:" + (k.kryss ? "kryss" : k.navn);
    // kandidater
    const man = [];
    for (let v = 1; v < P.length - 1; v++) {
      if (kum[v] < 8 || total - kum[v] < 8) continue;
      const inn = retningMellom(punktVed(kum[v] - 15), P[v]), ut = retningMellom(P[v], punktVed(kum[v] + 15));
      const a = vinkel(inn, ut);
      const id = ID[v];
      const nab = id && veinett && veinett.naboer.get(id) ? [...new Set(veinett.naboer.get(id).map(k => k.til))] : [];
      const grad = nab.length;
      const andre = nab.filter(n => n !== ID[v - 1] && n !== ID[v + 1]).map(n => { const k = veinett.naboer.get(id).find(x => x.til === n); return { a: vinkel(inn, retningMellom(P[v], veinett.pos.get(n))), navn: k && navngitt(k) ? k.navn : null }; });
      const skifte = nokkel(E[v - 1]) !== nokkel(E[v]);
      const tvetydig = andre.some(o => Math.abs(o.a) <= Math.abs(a) + 30 && Math.abs(o.a) < 75);
      const kryssStart = E[v].kryss && !E[v - 1].kryss;
      let ja = false;
      if (kryssStart) ja = true;
      else if (grad >= 3) ja = Math.abs(a) >= 40 || (skifte && (navngitt(E[v - 1]) || navngitt(E[v]))) || (tvetydig && Math.abs(a) >= 12) || (skifte && Math.abs(a) >= 25);
      else ja = skifte && navngitt(E[v - 1]) && navngitt(E[v]);
      if (E[v - 1].kryss && !E[v].kryss && Math.abs(a) < 40) ja = false;
      const tverr = andre.map(o => o.navn).find(n => n && n !== E[v - 1].navn && n !== E[v].navn) || null;
      if (ja) man.push({ v, a, skifte, kryss: kryssStart, tverr, samme: !skifte, tvetydig, grad });
      else if (grad >= 3) man.push({ v, forbi: true });
    }
    // grupper: start + manøvrer
    const ekte = man.filter(m => !m.forbi);
    const punkter = [{ v: 0 }].concat(ekte);
    // slå sammen manøvrer svært tett etter hverandre
    const sammen = [];
    for (const m of punkter) {
      const forrige = sammen[sammen.length - 1];
      if (forrige && forrige.v !== 0 && kum[m.v] - kum[forrige.v] < (forrige.kryss ? 30 : 15)) { (forrige.etter = forrige.etter || []).push(m); continue; }
      sammen.push(m);
    }
    const svingOrd = a => { const b = Math.abs(a), side = a > 0 ? "høyre" : "venstre"; if (b < 20) return "Fortsett rett fram"; if (b < 45) return "Hold " + side; if (b < 135) return "Ta til " + side; return "Ta skarpt til " + side; };
    const veiTekst = (a, b) => {
      const lengde = new Map();
      for (let i = a; i < b; i++) { const k = E[i]; if (k.kryss) continue; const n = navngitt(k) ? k.navn : "~" + k.navn; lengde.set(n, (lengde.get(n) || 0) + L[i] * (navngitt(k) ? 1.6 : 1)); }
      let navn = null, best = -1;
      for (const [n, l] of lengde) if (l > best) { best = l; navn = n; }
      if (!navn) return "veien";
      if (navn[0] !== "~") return navn;
      const generisk = navn.slice(1);
      if (/gangveien|fortauet|stien|atkomstveien/.test(generisk)) { const langs = veiLangs(punktVed((kum[a] + kum[b]) / 2)); if (langs) return (generisk === "fortauet" ? "fortauet" : generisk) + " langs " + langs; }
      return generisk;
    };
    // velg hoveddeler: maks 4 (ca. én per 130 m). Nummer legges der ruten er vanskeligst, med passe avstand.
    const K = Math.max(1, Math.min(4, Math.round(total / 130)));
    const ekteSving = x => !(x.samme && navngitt(E[x.v]) && Math.abs(x.a) < 60) && (Math.abs(x.a) >= 25 || x.skifte || x.kryss || (x.tvetydig && Math.abs(x.a) >= 12));
    const kand = sammen.slice(1).map((m, idx) => {
      const sis = m.etter ? m.etter[m.etter.length - 1] : m;
      const d = kum[m.v];
      const naboer = sammen.slice(1).filter(o => o !== m && Math.abs(kum[o.v] - d) <= 60 && ekteSving(o.etter ? o.etter[o.etter.length - 1] : o)).length;
      let viktig = Math.min(120, Math.abs(sis.a || 0)) + (sis.skifte && (navngitt(E[sis.v]) || navngitt(E[sis.v - 1])) ? (Math.abs(sis.a || 0) >= 20 ? 40 : 20) : sis.skifte ? 10 : 0) + (sis.tvetydig ? 30 : 0) + (m.etter ? 25 : 0) + naboer * 20;
      if (!ekteSving(sis)) viktig = Math.min(viktig, 20);
      return { m, idx: idx + 1, viktig, d };
    }).filter(c => c.viktig >= 35 && total - c.d >= 25 && c.d >= 25);
    // dynamisk programmering: maks sum viktighet minus straff for for tette nummer
    const MIN = Math.max(40, total / (K * 2.5));
    const IDEAL = total / K;
    const straff = g => (g < MIN ? (MIN - g) * 3 : 0) + (g > IDEAL * 1.5 ? (g - IDEAL * 1.5) * 0.4 : 0);
    const n = kand.length;
    const best = Array.from({ length: n }, () => new Array(K).fill(-Infinity)), forr = Array.from({ length: n }, () => new Array(K).fill(-1));
    for (let i = 0; i < n; i++) {
      best[i][1] = kand[i].viktig - straff(kand[i].d);
      for (let k = 2; k < K; k++) for (let j = 0; j < i; j++) {
        if (best[j][k - 1] === -Infinity) continue;
        const v = best[j][k - 1] + kand[i].viktig - straff(kand[i].d - kand[j].d);
        if (v > best[i][k]) { best[i][k] = v; forr[i][k] = j; }
      }
    }
    let bi = -1, bk = 0, bv = -straff(total);
    for (let i = 0; i < n; i++) for (let k = 1; k < K; k++) { const v = best[i][k] - straff(total - kand[i].d); if (v > bv) { bv = v; bi = i; bk = k; } }
    const valgte = [];
    while (bi >= 0 && bk >= 1) { valgte.unshift(kand[bi]); const f = forr[bi][bk]; bi = f; bk--; }
    const hoved = new Set([0].concat(valgte.map(c => c.idx)));
    const steg = [], starter = [];
    const enkelVei = (a, b) => veiTekst(a, b).replace(/ langs .*/, "");
    for (let s = 0; s < sammen.length; s++) {
      if (!hoved.has(s)) continue;
      let e = s + 1; while (e < sammen.length && !hoved.has(e)) e++;
      const slutt = e < sammen.length ? sammen[e].v : P.length - 1;
      const m = sammen[s];
      starter.push([P[m.v].lon, P[m.v].lat]);
      const len = rund(kum[slutt] - kum[m.v]);
      let skjult = false;
      for (let u = s + 1; u < e; u++) { const o = sammen[u], sis = o.etter ? o.etter[o.etter.length - 1] : o; if (ekteSving(sis)) skjult = true; }
      const gå = skjult ? " og følg ruten i " + len + " m" : null;
      if (m.v === 0) {
        let ut = slutt; for (let i = 1; i <= slutt; i++) if (kum[i] >= 25) { ut = i; break; }
        steg.push("Gå mot " + HIMMEL[Math.round(retningMellom(P[0], P[ut]) / 45) % 8] + " langs " + enkelVei(0, sammen.length > 1 ? sammen[1].v : P.length - 1) + (gå || " i " + len + " m"));
        continue;
      }
      const x = m.etter ? m.etter[m.etter.length - 1] : m;
      const vei = enkelVei(x.v, s + 1 < sammen.length ? sammen[s + 1].v : P.length - 1);
      let tekst;
      if (x.kryss) tekst = "Kryss veien";
      else if (x.samme && navngitt(E[x.v])) tekst = "Følg " + E[x.v].navn + (Math.abs(x.a) >= 40 ? " til " + (x.a > 0 ? "høyre" : "venstre") : "");
      else { const netto = m.etter ? vinkel(retningMellom(punktVed(kum[m.v] - 15), P[m.v]), retningMellom(P[x.v], punktVed(kum[x.v] + 15))) : x.a; tekst = svingOrd(netto) + " inn på " + vei; }
      steg.push(tekst + (gå || " og gå " + len + " m"));
    }
    steg.push("Du er fremme ved " + tilNavn);
    return { steg, total, tid, deler: L.map((l, i) => ({ l, k: E[i] })), starter };
  }
  const ruteBoks = document.createElement("div");
  ruteBoks.className = "ruteBoks";
  ruteBoks.innerHTML = '<div class="miniKart"></div><div class="ruteBunn"><div class="ruteTekst"></div><div class="hoydeProfil"></div><div class="miniKnapper">'
    + '<button type="button" class="miniInn" title="Zoom inn" aria-label="Zoom inn"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 2v9M2 6.5h9"/></svg></button>'
    + '<button type="button" class="miniUt" title="Zoom ut" aria-label="Zoom ut"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6.5h9"/></svg></button>'
    + '<button type="button" class="miniHele" title="Vis hele ruten" aria-label="Vis hele ruten"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 4.5v-3h3M8.5 1.5h3v3M11.5 8.5v3h-3M4.5 11.5h-3v-3"/></svg></button>'
    + '<button type="button" class="miniFolg" title="Fest zoom på meg" aria-label="Fest zoom på meg"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 1.5l5 7v3h-10V8.5z"/></svg></button>'
    + '<button type="button" class="miniPaKart" title="Vis på kartet" aria-label="Vis på kartet"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 1.5h4v4M11.5 1.5L6 7M10 8v3.5H1.5V3H5"/></svg></button>'
    + '</div></div>';
  ruteBoks.appendChild(ruteBoks.querySelector(".miniKnapper"));
  let miniFolg = false, miniTilpassetFor = null;
  function miniKnappStatus() { ruteBoks.querySelector(".miniFolg").classList.toggle("paa", miniFolg); ruteBoks.querySelector(".miniPaKart").classList.toggle("paa", paKart); }
  // «Vis på kartet»: ruta (bare linjene) tegnes også på hovedkartet, til knappen trykkes igjen eller krysset i rutestripa trykkes.
  // Den blir liggende når kortet lukkes: poenget er å lukke kortet, gå ruta og klikke den bort når du er fremme. Så lenge den vises, står en hvit stripe nederst på kartet: navn · lengde · tid, og et kryss til slutt.
  let paKart = false, ruteKortTekst = null;
  const ruteStripe = document.createElement("div"); ruteStripe.id = "ruteStripe"; ruteStripe.hidden = true;
  ruteStripe.innerHTML = '<span class="rsTekst"><b></b><span></span></span><button type="button" class="rsLukk" title="Fjern ruta fra kartet" aria-label="Fjern ruta fra kartet"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l8 8M11 3l-8 8"/></svg></button>';
  kart.getContainer().appendChild(ruteStripe);
  ruteStripe.querySelector(".rsLukk").addEventListener("click", e => { e.stopPropagation(); slippPaKart(); });
  function tegnRuteStripe() {
    const vis = paKart && !!ruteData && !!ruteKortTekst;
    if (ruteStripe.hidden !== !vis) ruteStripe.hidden = !vis;
    document.body.classList.toggle("ruteStripe", vis);
    if (!vis) return;
    const b = ruteStripe.querySelector("b"), t = ruteStripe.querySelector(".rsTekst > span"), tt = " · " + ruteKortTekst.tall;
    if (b.textContent !== ruteKortTekst.navn) b.textContent = ruteKortTekst.navn;
    if (t.textContent !== tt) t.textContent = tt;
  }
  function tegnHovedRute() {
    tegnRuteStripe();
    // finnes ruta på kartet fra før, oppdateres (eller tømmes) den alltid: kartet kan si «ikke ferdig lastet» et øyeblikk mens fliser
    // eller ikoner kommer inn, og da ble ruta liggende igjen på kartet etter at kortet var lukket og stripa borte
    if (!kart.getSource("hoved-rute")) {
      if (!paKart || !kart.isStyleLoaded()) return;
      const forsteTekst = (kart.getStyle().layers.find(l => l.type === "symbol") || {}).id;
      kart.addSource("hoved-rute", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      kart.addLayer({ id: "hoved-rute-kant", type: "line", source: "hoved-rute", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff", "line-width": 5 } }, forsteTekst);
      kart.addLayer({ id: "hoved-rute-linje", type: "line", source: "hoved-rute", filter: ["!", ["has", "stiplet"]], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["get", "farge"], "line-width": 3 } }, forsteTekst);
      kart.addLayer({ id: "hoved-rute-stiplet", type: "line", source: "hoved-rute", filter: ["has", "stiplet"], layout: { "line-join": "round" }, paint: { "line-color": ["get", "farge"], "line-width": 3, "line-dasharray": [1.5, 1.2] } }, forsteTekst);
    }
    const linjer = paKart && ruteData ? ruteData.geo.features.filter(f => f.geometry.type === "LineString") : [];
    kart.getSource("hoved-rute").setData({ type: "FeatureCollection", features: linjer });
  }
  function slippPaKart() { if (paKart) { paKart = false; if (ruteBoks.isConnected) miniKnappStatus(); tegnHovedRute(); } }
  kart.on("styledata", () => { if (paKart && !kart.getSource("hoved-rute")) tegnHovedRute(); });
  function miniTilMeg(anim) { if (miniKart && minPos) miniKart.easeTo({ center: [minPos.lon, minPos.lat], duration: 0 }); }
  function miniHele() {
    if (!miniKart || !ruteData) return;
    miniKart.fitBounds(ruteData.bbox, { padding: 30, maxZoom: 18, duration: 0 });
  }
  const miniKlikk = (kl, fn) => ruteBoks.querySelector(kl).addEventListener("click", e => { e.stopPropagation(); e.preventDefault(); if (miniKart) fn(); });
  miniKlikk(".miniPaKart", () => { paKart = !paKart; miniKnappStatus(); tegnHovedRute(); });
  miniKlikk(".miniInn", () => miniKart.zoomIn({ duration: 0 }));
  miniKlikk(".miniUt", () => miniKart.zoomOut({ duration: 0 }));
  miniKlikk(".miniHele", () => { miniFolg = false; miniKnappStatus(); miniHele(); });
  miniKlikk(".miniFolg", () => {
    miniFolg = !miniFolg; miniKnappStatus();
    if (miniFolg) { if (miniKart.getZoom() < 17.5) miniKart.easeTo({ center: [minPos.lon, minPos.lat], zoom: 18, duration: 0 }); else miniTilMeg(true); }
  });
  let miniKart = null;
  let ruteFor = null;
  let ruteFra = null;
  function sikreMiniKart() {
    if (miniKart) return;
    miniKart = new maplibregl.Map({
      container: ruteBoks.querySelector(".miniKart"), style: lagStil(), center: [FALLBACK.lon, FALLBACK.lat], zoom: 16,
      attributionControl: false, fadeDuration: 0, dragRotate: false, pitchWithRotate: false, touchPitch: false, maxZoom: 19.5
    });
    traerMonster(miniKart);
    miniKart.touchZoomRotate.disableRotation();
    miniKart.on("load", () => fargeKart(miniKart));
    miniKart.keyboard.disableRotation();
    miniKart.on("dragstart", e => { if (e.originalEvent && miniFolg) { miniFolg = false; miniKnappStatus(); } });
    miniKart.on("style.load", leggRuteLag);
  }
  let ruteData = null;
  function leggRuteLag() {
    if (!miniKart.getSource("rute")) {
      const forsteTekst = (miniKart.getStyle().layers.find(l => l.type === "symbol") || {}).id;
      miniKart.addSource("rute", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      // «liten»: veiruten i Adresser (kan ha mange stopp) – tynnere strek og mindre lapper
      miniKart.addLayer({ id: "rute-kant", type: "line", source: "rute", filter: ["==", ["geometry-type"], "LineString"], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff", "line-width": ["case", ["has", "liten"], 3, 5] } }, forsteTekst);
      miniKart.addLayer({ id: "rute-linje", type: "line", source: "rute", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["get", "farge"], "line-width": ["case", ["has", "liten"], 1.5, 3] }, filter: ["all", ["==", ["geometry-type"], "LineString"], ["!", ["has", "stiplet"]]] }, forsteTekst);
      miniKart.addLayer({ id: "rute-linje-stiplet", type: "line", source: "rute", filter: ["all", ["==", ["geometry-type"], "LineString"], ["has", "stiplet"]], layout: { "line-join": "round" }, paint: { "line-color": ["get", "farge"], "line-width": ["case", ["has", "liten"], 1.5, 3], "line-dasharray": [1.5, 1.2] } }, forsteTekst);
      const kv = (id, farge, str) => {
        if (miniKart.hasImage(id)) return;
        const c = document.createElement("canvas"); c.width = c.height = (str * 2 + 8) * 2;
        const g = c.getContext("2d");
        g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
        g.fillStyle = farge; g.fillRect(8, 8, str * 4, str * 4);
        miniKart.addImage(id, g.getImageData(0, 0, c.width, c.height), { pixelRatio: 4 });
      };
      kv("kv-start", "#7C4DFF", 11); kv("kv-mal", "#d93025", 11); kv("kv-nr", "#1a73e8", 15);
      // veiruten: små sirkler (hvit kant) i stedet for firkanter
      const ring = (id, farge) => {
        if (miniKart.hasImage(id)) return;
        const c = document.createElement("canvas"); c.width = c.height = 48; const g = c.getContext("2d");
        g.beginPath(); g.arc(24, 24, 23, 0, 2 * Math.PI); g.fillStyle = "#fff"; g.fill();
        g.beginPath(); g.arc(24, 24, 19, 0, 2 * Math.PI); g.fillStyle = farge; g.fill();
        miniKart.addImage(id, g.getImageData(0, 0, 48, 48), { pixelRatio: 4 });
      };
      ring("kv-nr-liten", "#1a73e8"); ring("kv-startnr-liten", "#7C4DFF"); kv("kv-nr-gronn", "#2e7d32", 15); kv("kv-malnr", "#d93025", 15); kv("kv-startnr", "#7C4DFF", 15);
      miniKart.addLayer({ id: "rute-punkt", type: "symbol", source: "rute", filter: ["all", ["==", ["geometry-type"], "Point"], ["!", ["has", "nr"]]], layout: { "icon-image": ["match", ["get", "rolle"], "start", "kv-start", "kv-mal"], "icon-allow-overlap": true, "icon-ignore-placement": true } });
      miniKart.addLayer({ id: "rute-nr", type: "symbol", source: "rute", filter: ["has", "nr"], layout: { "icon-image": ["case", ["has", "liten"], ["match", ["get", "rolle"], "start", "kv-startnr-liten", "kv-nr-liten"], ["match", ["get", "rolle"], "mal", "kv-malnr", "start", "kv-startnr", ["case", ["==", ["get", "farge"], "#2e7d32"], "kv-nr-gronn", "kv-nr"]]], "icon-allow-overlap": true, "icon-ignore-placement": true } });
      if (!miniKart.hasImage("jeg")) {
        const lerret = jegLerret(0, 4);
        miniKart.addImage("jeg", lerret.getContext("2d").getImageData(0, 0, lerret.width, lerret.height), { pixelRatio: 16 / 3 });   // samme størrelse som jeg-ikonet hadde i hovedkartet før det ble krympet (48 px, stor sirkel ca. 20 px); hovedkartet har nå 50 %
      }
      miniKart.addSource("mini-meg", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      if (!miniKart.hasImage("kv-hus")) {
        const c = document.createElement("canvas"); c.width = c.height = 88;
        const g = c.getContext("2d"); g.scale(2, 2);
        const hus = (a) => { g.beginPath(); g.moveTo(22, 2 + a); g.lineTo(42 - a, 29.5 - 0.375 * a); g.lineTo(42 - a, 42 - a); g.lineTo(2 + a, 42 - a); g.lineTo(2 + a, 29.5 - 0.375 * a); g.closePath(); };
        hus(0); g.fillStyle = "#fff"; g.fill();
        hus(4); g.fillStyle = "#7C4DFF"; g.fill();
        miniKart.addImage("kv-hus", g.getImageData(0, 0, 88, 88), { pixelRatio: 4 });
      }
      // samme jeg-ikon som i hovedkartet, også rotert etter retningen
      miniKart.addLayer({ id: "mini-meg", type: "symbol", source: "mini-meg", layout: { "icon-image": "jeg", "icon-rotate": ["coalesce", ["get", "retning"], 0], "icon-rotation-alignment": "map", "icon-allow-overlap": true, "icon-ignore-placement": true, "text-field": ["coalesce", ["get", "nr"], ""], "text-font": ["Noto Sans Bold"], "text-size": 11.5, "text-offset": [0, 0], "text-allow-overlap": true, "text-ignore-placement": true }, paint: { "text-color": "#fff" } });
      miniKart.addSource("rute-nr", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      miniKart.addLayer({ id: "rute-nr-tekst", type: "symbol", source: "rute-nr", layout: { "text-field": ["to-string", ["get", "nr"]], "text-font": ["Noto Sans Bold"], "text-size": ["case", ["has", "liten"], 7.5, 11.5], "text-offset": ["case", ["has", "hus"], ["literal", [0, 0.4]], ["literal", [0, 0]]], "text-allow-overlap": true, "text-ignore-placement": true }, paint: { "text-color": "#fff" } });
    }
    tegnMiniRute();
  }
  function tegnMiniRute() {
    if (!miniKart || !ruteData || !miniKart.getSource("rute")) return;
    miniKart.resize();
    // ruten starter der jeg er: startruten (lilla firkant med 1) vises ikke når jeg-ikonet står der
    const st = minPos;
    const vedMeg = f => f.properties.rolle === "start" && st && avstand({ lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0] }, st) < 25;
    const feats = ruteData.geo.features.filter(f => !vedMeg(f));
    // jeg-ikonet er start: det får startens nummer (1) når startpunktet er skjult
    const startNr = (ruteData.geo.features.find(f => vedMeg(f) && f.properties.nr) || {}).properties;
    miniKart.getSource("rute").setData({ type: "FeatureCollection", features: feats });
    if (paKart) tegnHovedRute();
    if (miniKart.getSource("rute-nr")) miniKart.getSource("rute-nr").setData({ type: "FeatureCollection", features: feats.filter(f => f.properties.nr) });
    if (miniKart.getSource("mini-meg")) miniKart.getSource("mini-meg").setData({ type: "FeatureCollection", features: minPos ? [{ type: "Feature", properties: startNr ? { retning, nr: String(startNr.nr) } : { retning }, geometry: { type: "Point", coordinates: [minPos.lon, minPos.lat] } }] : [] });
    if (miniTilpassetFor !== ruteFor) {
      miniTilpassetFor = ruteFor;
      miniFolg = false; miniKnappStatus();
      miniKart.fitBounds(ruteData.bbox, { padding: 30, maxZoom: 18, animate: false });
    } else if (miniFolg) miniTilMeg(true);
  }
  const hoydeFliser = new Map();
  function hentHoydeFlis(z, x, y) {
    const k = z + "/" + x + "/" + y;
    if (!hoydeFliser.has(k)) hoydeFliser.set(k, new Promise((ok, feil) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0); ok(g.getImageData(0, 0, 256, 256).data); };
      img.onerror = () => { hoydeFliser.delete(k); feil(new Error("flis")); };
      img.src = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" + k + ".png";
    }));
    return hoydeFliser.get(k);
  }
  async function hoydeVed(lon, lat) {
    const z = 14, n = 2 ** z;
    const fx = (lon + 180) / 360 * n * 256;
    const r = lat * Math.PI / 180;
    const fy = (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n * 256;
    const px = async (X, Y) => {
      const d = await hentHoydeFlis(z, Math.floor(X / 256), Math.floor(Y / 256));
      const i = ((Y % 256) * 256 + (X % 256)) * 4;
      return d[i] * 256 + d[i + 1] + d[i + 2] / 256 - 32768;
    };
    const x0 = Math.floor(fx - 0.5), y0 = Math.floor(fy - 0.5), tx = fx - 0.5 - x0, ty = fy - 0.5 - y0;
    const [a, b, c, d] = await Promise.all([px(x0, y0), px(x0 + 1, y0), px(x0, y0 + 1), px(x0 + 1, y0 + 1)]);
    return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
  }
  // «Gå»-turen langs en sti: hele stiens hovedlinje, fra den enden som er nærmest fra-punktet. Kortet og hotspotene bruker den samme.
  function gaaLinje(s, fra) {
    const L = s.tags && s.tags["@linje"];
    if (!L || L.length < 2) return null;
    const A = { lat: L[0][1], lon: L[0][0] }, B = { lat: L[L.length - 1][1], lon: L[L.length - 1][0] };
    return fra && avstandPresis(fra, B) < avstandPresis(fra, A) ? L.slice().reverse() : L;
  }
  function linjeLengde(k) { let t = 0; for (let i = 1; i < k.length; i++) t += avstandPresis({ lat: k[i - 1][1], lon: k[i - 1][0] }, { lat: k[i][1], lon: k[i][0] }); return t; }
  // høyden langs en linje (hver 5. meter, høyst 150 punkter, glattet over 5 punkter) med stigning og fall regnet i linjas retning.
  // Én utregning for høydeprofilen i kortet og for kaloriene i hotspotene; samme linje gir samme svar (de siste 300 lagres).
  const hoydeLager = new Map();
  function hoydeLangs(k) {
    const nokkel = k.map(p => p[0].toFixed(5) + "," + p[1].toFixed(5)).join(";");
    if (hoydeLager.has(nokkel)) return hoydeLager.get(nokkel);
    const svar = (async () => {
      const seg = [0];
      for (let i = 1; i < k.length; i++) seg.push(seg[i - 1] + avstandPresis({ lat: k[i - 1][1], lon: k[i - 1][0] }, { lat: k[i][1], lon: k[i][0] }));
      const total = seg[seg.length - 1];
      if (total < 5) return { total, g: null };
      const N = Math.max(2, Math.min(150, Math.round(total / 5) + 1));
      const punkt = [];
      for (let j = 0, i = 1; j < N; j++) {
        const d = total * j / (N - 1);
        while (i < seg.length - 1 && seg[i] < d) i++;
        const f = seg[i] > seg[i - 1] ? (d - seg[i - 1]) / (seg[i] - seg[i - 1]) : 0;
        punkt.push({ d, lon: k[i - 1][0] + (k[i][0] - k[i - 1][0]) * f, lat: k[i - 1][1] + (k[i][1] - k[i - 1][1]) * f });
      }
      const h = await Promise.all(punkt.map(p => hoydeVed(p.lon, p.lat)));
      const g = h.map((v, i) => { let s = 0, n = 0; for (let j = Math.max(0, i - 2); j <= Math.min(h.length - 1, i + 2); j++) { s += h[j]; n++; } return s / n; });
      let opp = 0, ned = 0, ref = g[0];
      for (const v of g) { if (v - ref >= 1) { opp += v - ref; ref = v; } else if (ref - v >= 1) { ned += ref - v; ref = v; } }
      return { seg, total, punkt, h, g, opp, ned, min: Math.min(...g), maks: Math.max(...g) };
    })();
    svar.catch(() => hoydeLager.delete(nokkel));
    hoydeLager.set(nokkel, svar);
    if (hoydeLager.size > 300) hoydeLager.delete(hoydeLager.keys().next().value);
    return svar;
  }
  // kalorier for en gåtur (75 kg): ca. 55 kcal per km og 0,7 kcal per høydemeter opp. Høydedata som ikke kan stemme
  // (over 2500 moh., under −50 moh. eller mer enn 1 m opp per meter) gir ingen stigning, og da teller bare lengden.
  const mellomrom = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const gyldigOpp = p => p && p.g && p.maks < 2500 && p.min > -50 && p.opp <= p.total ? p.opp : null;
  const kcalFor = (m, opp) => Math.round(55 * m / 1000 + 0.7 * (opp || 0));
  // bratteste stigning over minst 40 m (ujevnet høyde)
  function brattest(p) {
    let b = 0;
    for (let i = 0; i < p.punkt.length; i++) for (let q = i + 1; q < p.punkt.length; q++) { const dd = p.punkt[q].d - p.punkt[i].d; if (dd >= 40) { b = Math.max(b, Math.abs(p.h[q] - p.h[i]) / dd); break; } }
    return b;
  }
  // ELEMENTER LANGS RUTEN («Gå»): alt appen har lastet (unntatt adresser og stier) som ligger høyst 50 m fra turen, med hvor langt ut
  // på turen det ligger (meter fra start). Bare det som er hentet i området rundt deg kommer med.
  var langsSteder = [];
  function langsRuten(linje) {
    const alle = (hurtig && hurtig.steder) || [], ut = [], sett = new Set();
    if (linje.length < 2 || !alle.length) return ut;
    const k = 111320, c = Math.cos(linje[0][1] * Math.PI / 180), xy = p => [(p[0] - linje[0][0]) * k * c, (p[1] - linje[0][1]) * k];
    const P = linje.map(xy), cum = [0];
    for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (const s of alle) {
      if (s.type === "adresse" || s.type === "sti" || s.type === "lhw") continue;
      const [px, py] = xy([s.lon, s.lat]);
      if (px < x0 - 50 || px > x1 + 50 || py < y0 - 50 || py > y1 + 50) continue;
      let best = Infinity, langs = 0;
      for (let i = 1; i < P.length; i++) {
        const ax = P[i - 1][0], ay = P[i - 1][1], dx = P[i][0] - ax, dy = P[i][1] - ay, L2 = dx * dx + dy * dy;
        const t = L2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L2)) : 0;
        const d = Math.hypot(px - ax - t * dx, py - ay - t * dy);
        if (d < best) { best = d; langs = cum[i - 1] + t * Math.sqrt(L2); }
      }
      if (best > 50) continue;
      const id = (s.name || s.type) + s.lat.toFixed(5) + s.lon.toFixed(5);
      if (sett.has(id)) continue;
      sett.add(id);
      ut.push({ id, name: s.name, type: s.type, lat: s.lat, lon: s.lon, olat: s.lat, olon: s.lon, outside: false, meter: Math.round(langs), tags: s.tags });
    }
    return ut;
  }
  // seksjonen beholdes så lenge det er samme tur i samme retning (en åpen gruppe lukkes ikke når du går og kortet tegnes på nytt)
  let langsEl = null, langsNokkel = "";
  function langsSeksjon(s, linje) {
    const nokkel = s.id + "|" + linje[0].join(",") + "|" + linje.length + "|" + ((hurtig && hurtig.steder) || []).length;
    if (nokkel === langsNokkel && langsEl) return langsEl;
    langsNokkel = nokkel;
    langsSteder = langsRuten(linje);
    for (let i = felter.length - 1; i >= 0; i--) if (felter[i].kilde === "ga") felter.splice(i, 1);
    langsEl = document.createElement("div"); langsEl.className = "langsRuten";
    // trykk på et element: infoen vises rett under det, inne i «Gå»-kortet. Stien blir stående som valgt (ellers lukkes kortet).
    // Trykk igjen lukker; bare én om gangen.
    const el = langsEl;
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-id] > button");
      if (!b || !el.contains(b)) return;
      e.stopPropagation(); e.preventDefault();
      const li = b.parentElement, st = langsSteder.find(x => x.id === li.dataset.id);
      const varApen = li.classList.contains("langsValgt");
      el.querySelectorAll(".langsInfo").forEach(x => x.remove());
      el.querySelectorAll(".langsValgt").forEach(x => x.classList.remove("langsValgt"));
      if (varApen || !st) return;
      const felt = infoFelt(st);
      if (!felt.some(f => f[0] === "Navn")) felt.unshift(["Navn", visningsnavn(st)]);
      felt.push(["Langs turen", "etter " + avstTekst(st.meter)]);
      const boks = document.createElement("div"); boks.className = "infoBoks langsInfo";
      boks.innerHTML = faktaHtml(felt) + wikiHtml(st) + lhwHtml(st) + kmHtml(st);
      li.classList.add("langsValgt"); li.after(boks);
    }, true);
    if (langsSteder.length) {
      langsEl.innerHTML = '<div class="langsTittel">Langs ruten (' + langsSteder.length + ")</div>";
      byggHovedgrupper(langsEl, langsSteder, "ga");
    }
    return langsEl;
  }
  let hoydeNokkel = "", hoydeTur = 0;
  function hpMerker(starter, malNr, k, seg, total, punkt, g, y, H, yD, bokstavA) {
    const hoydePaa = d => { let i = 1; while (i < punkt.length - 1 && punkt[i].d < d) i++; const a = punkt[i - 1], b = punkt[i]; const f = b.d > a.d ? (d - a.d) / (b.d - a.d) : 0; return g[i - 1] + (g[i] - g[i - 1]) * f; };
    const merke = (d, html, kl) => { const pos = "left:" + (d / total * 100).toFixed(2) + "%;top:" + ((yD ? yD(d) : y(hoydePaa(d))) / H * 100).toFixed(2) + "%"; return '<div class="hp-stav' + kl + '" style="' + pos + '"></div><div class="hp-m' + kl + '" style="' + pos + '">' + html + '</div>'; };
    let ut = merke(0, bokstavA ? "A" : "1", " forste");
    let j = 0;
    starter.forEach((c, n) => {
      if (n === 0) return;
      let best = j, bd = Infinity;
      for (let i = j; i < k.length; i++) { const dd = Math.abs(k[i][0] - c[0]) + Math.abs(k[i][1] - c[1]); if (dd < bd) { bd = dd; best = i; } if (dd === 0) break; }
      j = best;
      ut += merke(seg[best], String(bokstavA ? n : n + 1), "");
    });
    if (malNr) ut += merke(total, String(malNr), " mal");
    return ut;
  }
  // nummerne over høydeprofilen skal aldri ligge oppå hverandre: et nummer som ville truffet et annet nummer, løftes opp i neste
  // høyde, og staven forlenges så den fortsatt peker på stedet. En stav som går forbi et lavere nummer, skjules bak det
  // (nummeret har kortets bakgrunn), så den aldri går gjennom tallet.
  // Profilen får mer luft over seg når nummer er løftet. Regnes på nytt når profilen får ny bredde.
  function hpSpre(flate) {
    const m = [...flate.querySelectorAll(".hp-m")];
    flate.style.marginTop = "";
    for (const e of m) { e.style.marginTop = ""; const st = e.previousElementSibling; st.style.height = ""; st.style.marginTop = ""; }
    const r = m.map(e => ({ e, b: e.getBoundingClientRect() })).sort((a, b) => a.b.left - b.b.left);
    const treff = (a, b) => a.l < b.r + 2 && a.r > b.l - 2 && a.t < b.b + 1 && a.b > b.t - 1;
    const lapper = [];
    let maks = 0;
    for (const x of r) {
      const H = x.b.height + 2;
      let loft = 0;
      for (let n = 0; n < 8; n++, loft += H) {
        const lapp = { l: x.b.left, r: x.b.right, t: x.b.top - loft, b: x.b.bottom - loft };
        if (!lapper.some(o => treff(lapp, o))) { lapper.push(lapp); break; }
      }
      if (loft) { x.e.style.marginTop = (-10 - loft) + "px"; const st = x.e.previousElementSibling; st.style.height = (9 + loft) + "px"; st.style.marginTop = (-9 - loft) + "px"; maks = Math.max(maks, loft); }
    }
    if (maks) flate.style.marginTop = (26 + maks) + "px";
  }
  const hpRO = new ResizeObserver(es => { for (const e of es) if (e.target.isConnected) hpSpre(e.target); });
  async function tegnHoyde(k, starter, malNr, deler, bokstavA) {
    const boksEl = ruteBoks.querySelector(".hoydeProfil");
    if (!k || k.length < 2) { boksEl.innerHTML = ""; hoydeNokkel = ""; return; }
    const nokkel = k.map(p => p[0].toFixed(5) + "," + p[1].toFixed(5)).join(";") + "|" + (starter || []).length + (bokstavA ? "A" : "");
    if (nokkel === hoydeNokkel) return;
    hoydeNokkel = nokkel;
    const tur = ++hoydeTur;
    let p;
    try { p = await hoydeLangs(k); }
    catch (e) { if (tur === hoydeTur) boksEl.innerHTML = '<div class="hp-topp"><span>Ingen høydedata</span></div>'; return; }
    if (tur !== hoydeTur) return;
    if (!p.g) { boksEl.innerHTML = ""; return; }
    const { seg, total, punkt, g, opp, ned, min, maks } = p;
    const span = Math.max(10, maks - min);
    const B = 300, H = 64, y = v => H - 4 - (v - min) / span * (H - 10);
    // strektype per bit etter underlag
    const dTot = deler && deler.length ? deler.reduce((a, x) => a + x.l, 0) : 0;
    const katVed = d => { if (!dTot) return "ukjent"; const m = d / total * dTot; let s = 0; for (const x of deler) { s += x.l; if (m <= s) return strekAv(x.k); } return strekAv(deler[deler.length - 1].k); };
    const xs = punkt.map(p => p.d / total * B), ys0 = g.map(v => y(v));
    const katS = [null];
    for (let i = 1; i < punkt.length; i++) katS.push(katVed((punkt[i - 1].d + punkt[i].d) / 2));
    const yOrig = x => { let i = 1; while (i < xs.length - 1 && xs[i] < x) i++; const f = xs[i] > xs[i - 1] ? Math.min(1, Math.max(0, (x - xs[i - 1]) / (xs[i] - xs[i - 1]))) : 0; return ys0[i - 1] + (ys0[i] - ys0[i - 1]) * f; };
    // trapp: symbolet prioriteres foran nøyaktig lengde – alltid minst 4 tydelige trinn, kurven rundt justeres
    const TRINN_MIN = 4, TRINN_MAKS = 7, TRINN_B = 8, TRINN_H = 5;
    let trapper = [];
    for (let i = 1; i < punkt.length; i++) {
      if (katS[i] !== "trapp") continue;
      const t = trapper[trapper.length - 1];
      if (t && t.i1 === i - 1) t.i1 = i; else trapper.push({ i0: i - 1, i1: i });
    }
    // trapper som ligger nær hverandre (under 40 m mellom) blir ett symbol
    const SLAA_M = 40, LUFT = 4;
    trapper = trapper.reduce((ut, t) => { const p = ut[ut.length - 1]; if (p && punkt[t.i0].d - punkt[p.i1].d < SLAA_M) p.i1 = t.i1; else ut.push(t); return ut; }, []);
    const plasser = t => {
      const x0 = xs[t.i0], x1 = xs[t.i1], dy = ys0[t.i1] - ys0[t.i0];
      t.s = dy >= 0 ? 1 : -1;
      t.n = Math.max(TRINN_MIN, Math.min(TRINN_MAKS, Math.round(Math.abs(dy) / TRINN_H)));
      t.D = Math.max(Math.abs(dy), t.n * TRINN_H);
      const W = Math.max(x1 - x0, t.n * TRINN_B);
      t.xa = Math.max(0, Math.min(B - W, (x0 + x1) / 2 - W / 2)); t.xb = t.xa + W;
    };
    // symbolene skal aldri overlappe: skyv til høyre om det er plass, ellers slå sammen
    for (let k = 0; k < trapper.length; k++) {
      const t = trapper[k];
      plasser(t);
      const p = trapper[k - 1];
      if (p && t.xa < p.xb + LUFT) {
        const W = t.xb - t.xa;
        if (t.xa > p.xb - W / 2 && p.xb + LUFT + W <= B && (k + 1 >= trapper.length || p.xb + 2 * LUFT + W <= xs[trapper[k + 1].i0])) { t.xa = p.xb + LUFT; t.xb = t.xa + W; }
        else { p.i1 = t.i1; trapper.splice(k, 1); k -= 2; continue; }
      }
    }
    // trappen starter på kurven; den ekstra høyden den får, tas med videre så kurven ellers bare forskyves (ingen hakk)
    const anker = [[0, 0]];
    let forsk = 0;
    for (const t of trapper) {
      t.yA = yOrig(t.xa) + forsk; t.yB = t.yA + t.s * t.D;
      anker.push([t.xa, forsk]);
      forsk = t.yB - yOrig(t.xb);
      anker.push([t.xb, forsk]);
    }
    anker.push([B, forsk]);
    const offVed = x => { for (let j = 1; j < anker.length; j++) if (x <= anker[j][0]) { const [xa, oa] = anker[j - 1], [xb, ob] = anker[j]; return xb > xa ? oa + (ob - oa) * (x - xa) / (xb - xa) : ob; } return forsk; };
    const ys = ys0.map((v, i) => v + offVed(xs[i]));
    // punktrekke med trappene satt inn
    const Q = [{ x: xs[0], y: ys[0], kat: null }];
    let tNr = 0, forrigeKat = katS[1] && katS[1] !== "trapp" ? katS[1] : "ukjent";
    if (trapper.length && trapper[0].xa <= xs[0]) Q.length = 0;
    for (let i = 1; i <= punkt.length; i++) {
      const t = trapper[tNr];
      if (t && (i === punkt.length || xs[i] >= t.xa)) {
        Q.push({ x: t.xa, y: t.yA, kat: Q.length ? forrigeKat : null });
        const Wt = t.xb - t.xa, Dt = (t.yB - t.yA) / t.n;
        let yy = t.yA;
        for (let k = 1; k <= t.n; k++) { const xk = t.xa + Wt * k / t.n; Q.push({ x: xk, y: yy, kat: "trapp" }); yy += Dt; Q.push({ x: xk, y: yy, kat: "trapp" }); }
        while (i < punkt.length && xs[i] <= t.xb) i++;
        tNr++; i--; continue;
      }
      if (i === punkt.length) break;
      let kat = katS[i];
      if (kat === "trapp") kat = forrigeKat; else forrigeKat = kat;
      Q.push({ x: xs[i], y: ys[i], kat });
    }
    // hvis trappene har gjort profilen høyere enn flaten, skaleres alt ned så det får plass
    { const lo = Math.min(...Q.map(p => p.y)), hi = Math.max(...Q.map(p => p.y)), A = 3, Z = H - 1;
      if (lo < A || hi > Z) { const k = (Z - A) / Math.max(1e-6, hi - lo); for (const p of Q) p.y = A + (p.y - lo) * k; } }
    const f1 = v => v.toFixed(1);
    const linje = Q.map((p, i) => (i ? "L" : "M") + f1(p.x) + " " + f1(p.y)).join("");
    const biter = [];
    for (let i = 1; i < Q.length; i++) {
      const kat = Q[i].kat || "ukjent", sist = biter[biter.length - 1];
      if (sist && sist.kat === kat) sist.d += "L" + f1(Q[i].x) + " " + f1(Q[i].y);
      else biter.push({ kat, d: "M" + f1(Q[i - 1].x) + " " + f1(Q[i - 1].y) + "L" + f1(Q[i].x) + " " + f1(Q[i].y) });
    }
    const yProfil = x => { let i = 1; while (i < Q.length - 1 && Q[i].x < x) i++; const p = Q[i - 1], q = Q[i]; const f = q.x > p.x ? Math.min(1, Math.max(0, (x - p.x) / (q.x - p.x))) : 1; return p.y + (q.y - p.y) * f; };
    const brukt = STREK_REKKE.filter(x => biter.some(b => b.kat === x));
    const streker = biter.map(b => { const S = STREK[b.kat]; return '<path class="hp-strek" d="' + b.d + '" fill="none" stroke-width="' + S.w + '"' + (S.dash ? ' stroke-dasharray="' + S.dash + '"' : "") + ' stroke-linecap="' + (b.kat === "natur" ? "round" : "butt") + '" vector-effect="non-scaling-stroke"/>'; }).join("");
    const forkl = brukt.length && !(brukt.length === 1 && brukt[0] === "ukjent" && !dTot) ? '<div class="hp-forkl">' + brukt.map(x => { const S = STREK[x]; return '<span><svg width="22" height="8"><path d="' + (x === "trapp" ? "M1 1.5H7V4H14V6.5H21" : "M1 4H21") + '" fill="none" stroke-width="' + S.w + '"' + (S.dash ? ' stroke-dasharray="' + S.dash + '"' : "") + ' stroke-linecap="' + (x === "natur" ? "round" : "butt") + '"/></svg>' + S.navn + "</span>"; }).join("") + "</div>" : "";
    boksEl.innerHTML = '<div class="hp-topp">' + (Math.round(opp) ? '<span>Stigning <b>' + Math.round(opp) + ' m</b></span>' : "") + (Math.round(ned) ? '<span>Fall <b>' + Math.round(ned) + ' m</b></span>' : "") + '<span>' + Math.round(min) + '–' + Math.round(maks) + ' moh.</span></div>'
      + '<div class="hp-flate"><svg viewBox="0 0 ' + B + ' ' + H + '" preserveAspectRatio="none"><path d="' + linje + 'L' + B + ' ' + H + 'L0 ' + H + 'Z"/>' + streker + '</svg>' + hpMerker(starter || [], malNr, k, seg, total, punkt, g, y, H, d => yProfil(d / total * B), bokstavA) + '</div>' + forkl;
    const flate = boksEl.querySelector(".hp-flate"); if (flate) { hpSpre(flate); hpRO.observe(flate); }
  }
  let ruteApen = false;
  const ruteKnapp = document.createElement("span");
  ruteKnapp.className = "ruteKnapp";
  ruteKnapp.setAttribute("role", "button");
  ruteKnapp.tabIndex = 0;
  ruteKnapp.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19V13a4 4 0 0 1 4-4h10"/><path d="M15 5l4 4-4 4"/></svg>';
  // veibeskrivelse og «Gå» kan være på hver for seg eller sammen (tilStart: veibeskrivelsen til turens start vises sammen med turen)
  const vekslRute = e => { e.stopPropagation(); e.preventDefault(); if (pxNett || pxModus) { pxAv(); ruteApen = true; } else if (gaModus && ruteApen) tilStart = !tilStart; else ruteApen = !ruteApen; plasserRute(ruteKnapp.parentElement); };
  let gaModus = false, tilStart = false;
  const gaKnapp = document.createElement("span");
  gaKnapp.className = "ruteKnapp gaKnapp";
  gaKnapp.setAttribute("role", "button");
  gaKnapp.tabIndex = 0;
  gaKnapp.textContent = "Gå";
  const vekslGa = e => { e.stopPropagation(); e.preventDefault(); if (gaModus && ruteApen) { ruteApen = tilStart; gaModus = false; } else { tilStart = ruteApen; ruteApen = true; gaModus = true; } plasserRute(gaKnapp.parentElement); };
  // «Armer på kartet» (proxy-nettet på hovedkartet): vises aldri samtidig med veibeskrivelsen – den ene slår av den andre
  var pxNett = null, pxRute = null, pxModus = false, pxRuteFor = null;   // pxRuteFor: raden rutekortet hører til (veiruten i Adresser)   // pxNett: nettet som vises; pxRute: stoppene (A først) når en prikk er valgt; pxModus: rutekortet viser proxy-ruten
  const pxKnapp = document.createElement("span");
  pxKnapp.className = "ruteKnapp pxKnapp";
  pxKnapp.setAttribute("role", "button");
  pxKnapp.tabIndex = 0;
  pxKnapp.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="2"/><path d="M7 12h5M12 12l5-5M12 12l5 5M12 12h7"/></svg>';
  const vekslPx = e => {
    e.stopPropagation(); e.preventDefault();
    if (pxNett) pxAv();
    else { const sv = kjente().find(x => x.id === valgt), n = sv && proxyNett(sv); if (!n) return; ruteApen = false; gaModus = false; tilStart = false; pxNett = n; pxTegnKart(); pxTilpass(); oppdaterSteder(); }
    plasserRute(pxKnapp.parentElement);
  };
  pxKnapp.addEventListener("click", vekslPx);
  pxKnapp.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") vekslPx(e); });
  gaKnapp.addEventListener("click", vekslGa);
  gaKnapp.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") vekslGa(e); });
  ruteKnapp.addEventListener("click", vekslRute);
  ruteKnapp.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") vekslRute(e); });
  function plasserRute(klikket) {
    if (ruteKnapp.parentElement) ruteKnapp.parentElement.classList.remove("harRute", "harGa", "harPx");
    if (gaKnapp.parentElement) gaKnapp.parentElement.classList.remove("harGa");
    if (pxKnapp.parentElement) pxKnapp.parentElement.classList.remove("harPx");
    gaKnapp.remove(); pxKnapp.remove();
    if ((pxNett && pxNett.s.id !== valgt) || (pxModus && pxRuteFor && pxRuteFor !== valgt)) pxAv();
    if (!valgt) { ruteBoks.remove(); ruteKnapp.remove(); ruteFor = null; ruteApen = false; gaModus = false; tilStart = false; return; }
    let mål = klikket && klikket.isConnected && klikket.dataset.id === valgt ? klikket : null;
    if (!mål) mål = [...document.querySelectorAll("#hotspots [data-id], #sokFlate [data-id], #liste [data-id]")].find(li => li.dataset.id === valgt && li.offsetParent !== null) || null;
    // raden finnes ikke fordi lista er skjult (Helt kart): ruta på kartet blir liggende; den tas bare bort når veibeskrivelsen lukkes
    if (!mål) { ruteBoks.remove(); ruteKnapp.remove(); return; }
    if (ruteKnapp.parentElement !== mål) mål.appendChild(ruteKnapp); mål.classList.add("harRute");
    const sv = kjente().find(x => x.id === valgt);
    if (sv && sv.type === "sti" && sv.tags && sv.tags["@linje"]) { mål.appendChild(gaKnapp); mål.classList.add("harGa"); } else { if (gaModus) ruteApen = tilStart; gaModus = false; tilStart = false; }
    if (sv && proxyNett(sv)) { mål.insertBefore(pxKnapp, ruteKnapp); mål.classList.add("harPx"); }
    pxKnapp.classList.toggle("apen", !!pxNett);
    pxKnapp.title = pxNett ? "Fjern armene fra kartet" : "Vis armene på kartet"; pxKnapp.setAttribute("aria-label", pxKnapp.title);
    ruteKnapp.classList.toggle("apen", ruteApen && !pxModus && (!gaModus || tilStart));
    gaKnapp.classList.toggle("apen", ruteApen && gaModus);
    gaKnapp.title = ruteApen && gaModus ? "Skjul turen langs stien" : "Gå hele stien";
    ruteKnapp.title = ruteApen && !pxModus && (!gaModus || tilStart) ? "Skjul veibeskrivelse" : "Vis veibeskrivelse";
    ruteKnapp.setAttribute("aria-label", ruteKnapp.title);
    plasserInfo();
    if (!ruteApen) { ruteBoks.remove(); miniTilpassetFor = null; return; }
    let forran = ruteBoks.previousElementSibling;
    while (forran && (forran === avgangBoks || forran === infoBoks)) forran = forran.previousElementSibling;
    if (forran !== mål) { mål.after(ruteBoks); if (avgangBoks.isConnected) mål.after(avgangBoks); if (infoBoks.isConnected) mål.after(infoBoks); }
    oppdaterRute(false);
  }
  function oppdaterRute(tving) {
    ruteBoks.classList.toggle("vei", !!(pxModus && pxRute && pxRute.every(x => x.type === "adresse")));
    if (pxModus) { if (valgt && ruteBoks.isConnected) pxRuteKort(tving); return; }
    const start = minPos;
    if (!valgt || !ruteBoks.isConnected || !start) return;
    const pool = kjente().concat(fane === "huske" ? huskSteder() : []);
    const s = pool.find(x => x.id === valgt);
    if (!s) return;
    const ruteNokkel = valgt + (gaModus ? "|ga" : "") + (gaModus && tilStart ? "|start" : "");
    if (!tving && ruteFor === ruteNokkel && ruteFra && avstandPresis(ruteFra, start) < 8) { tegnMiniRute(); return; }
    ruteFor = ruteNokkel; ruteFra = { lat: start.lat, lon: start.lon };
    let til = { lat: s.olat != null ? s.olat : s.lat, lon: s.olon != null ? s.olon : s.lon };
    const navn = s.name || visningsnavn(s).toLowerCase();
    const tekst = ruteBoks.querySelector(".ruteTekst");
    let stiLinje = null;
    if (s.type === "sti" && s.tags && s.tags["@linje"]) {
      const linje = gaaLinje(s, ruteFra);
      if (gaModus) { stiLinje = linje; til = { lat: linje[linje.length - 1][1], lon: linje[linje.length - 1][0] }; }
      else til = { lat: linje[0][1], lon: linje[0][0] };
    }
    if (!stiLinje && langsEl && langsEl.parentElement === ruteBoks) langsEl.remove();
    const rute = stiLinje ? { sti: true } : finnRute(ruteFra, til);
    // begge på: veibeskrivelsen fra deg til turens start (stiplet i kartet) og turen slås sammen til én rute – én lengde, tid,
    // høydeprofil og kaloritall for hele veien. Uten gangvei til start: luftlinje.
    let tilStartLinje = null, tilStartM = 0, tilStartTid = 0, tilStartDeler = null;
    if (stiLinje && tilStart) {
      const st = { lat: stiLinje[0][1], lon: stiLinje[0][0] }, vr = finnRute(ruteFra, st);
      if (vr) { const v = lagSteg(vr, ruteFra, st, navn); tilStartM = v.total; tilStartTid = v.tid != null ? v.tid : v.total / 80; tilStartDeler = v.deler; tilStartLinje = [[ruteFra.lon, ruteFra.lat]].concat(vr.punkter.map(q => [q.lon, q.lat])).concat([stiLinje[0]]); }
      else { tilStartLinje = [[ruteFra.lon, ruteFra.lat], stiLinje[0]]; tilStartM = linjeLengde(tilStartLinje); tilStartTid = tilStartM / 80; tilStartDeler = [{ l: tilStartM, k: null }]; }
    }
    const feats = [];
    const nummer = [];
    let alle, malNr = 0, hpStarter = null, deler = null, ruteM = 0;
    if (!rute) {
      tekst.innerHTML = "<p class=\"ruteIngen\">Fant ingen gangvei hit. Stedet ligger " + avstand(ruteFra, til) + " m unna i luftlinje.</p>";
      alle = [[ruteFra.lon, ruteFra.lat], [til.lon, til.lat]];
      feats.push({ type: "Feature", properties: { farge: "#9aa0a6" }, geometry: { type: "LineString", coordinates: alle } });
    } else {
      let steg, total, starter, tid = null;
      deler = null;
      if (stiLinje) {
        total = linjeLengde(stiLinje);
        steg = ["Følg " + navn + " fra enden nærmest deg", "Du er ved den andre enden av " + navn];
        starter = [stiLinje[0]];
        deler = stiDeler(stiLinje);
        tid = deler.reduce((a, x) => a + x.l * (x.k ? tidFaktor(x.k) : 1.15), 0) / 80;
        if (tilStartLinje) { total += tilStartM; tid += tilStartTid; deler = tilStartDeler.concat(deler); starter = [tilStartLinje[0], stiLinje[0]]; steg.unshift("Gå til starten av " + navn); }
      } else ({ steg, total, starter, tid, deler } = lagSteg(rute, ruteFra, til, navn));
      malNr = steg.length; ruteM = total;
      const min = Math.max(1, Math.round(tid != null ? tid : total / 80));
      ruteKortTekst = { navn, tall: avstTekst(total) + " · ca. " + min + " min" };
      if (paKart) tegnHovedRute();
      const stiFakta = stiLinje ? '<dl class="stiFakta" style="display:grid;grid-template-columns:auto 1fr;gap:2px 12px;margin:4px 0 0;font-size:13px">' + stiFelt(s).map(([k, v]) => "<dt style=\"color:#5f6368\">" + esc(k) + "</dt><dd style=\"margin:0\">" + esc(v) + "</dd>").join("") + "</dl>" : "";
      tekst.innerHTML = stiLinje ? "<p class=\"ruteSum\"><b>" + avstTekst(total) + "</b> · ca. " + min + " min å gå" + (tilStartLinje ? '<span class="ruteKcal"></span>' : "") + "</p>" + stiFakta : "<p class=\"ruteSum\"><b>" + avstTekst(total) + "</b> · ca. " + min + " min å gå</p><ol>" +
        steg.map((x, i) => "<li" + (i === steg.length - 1 ? " class=\"fremme\" data-nr=\"" + steg.length + "\"" : i === 0 ? " class=\"forste\"" : "") + " style=\"--f:" + fargeFane() + "\">" + esc(x) + "</li>").join("") + "</ol>";
      // «Langs ruten» står nederst i kortet, under høydeprofilen, i full bredde (bare i «Gå»)
      if (stiLinje) { const l = langsSeksjon(s, stiLinje), bunn = ruteBoks.querySelector(".ruteBunn"); if (bunn && bunn.nextElementSibling !== l) bunn.after(l); }
      alle = stiLinje ? (tilStartLinje ? tilStartLinje.concat(stiLinje.slice(1)) : stiLinje.slice()) : [[ruteFra.lon, ruteFra.lat]].concat(rute.punkter.map(p => [p.lon, p.lat])).concat([[til.lon, til.lat]]);
      const rf = stiLinje ? "#2e7d32" : fargeFane();
      feats.push({ type: "Feature", properties: { farge: rf }, geometry: { type: "LineString", coordinates: stiLinje || alle } });
      if (tilStartLinje) feats.push({ type: "Feature", properties: { farge: fargeFane(), stiplet: true }, geometry: { type: "LineString", coordinates: tilStartLinje } });
      hpStarter = starter;
      starter.forEach((c, i) => i > 0 && nummer.push({ type: "Feature", properties: { nr: i + 1, farge: rf }, geometry: { type: "Point", coordinates: c } }));
    }
    feats.push({ type: "Feature", properties: malNr ? { rolle: "mal", nr: malNr } : { rolle: "mal" }, geometry: { type: "Point", coordinates: [til.lon, til.lat] } });
    for (const x of nummer) feats.push(x);
    // grønn 1 der ruten starter (ved begge på: der du står, og turens start blir 2)
    if (rute) feats.push({ type: "Feature", properties: { rolle: "start", nr: 1 }, geometry: { type: "Point", coordinates: alle[0] } });
    let w = Infinity, e = -Infinity, so = Infinity, n = -Infinity;
    for (const [x, y] of alle) { w = Math.min(w, x); e = Math.max(e, x); so = Math.min(so, y); n = Math.max(n, y); }
    ruteData = { bbox: [[w, so], [e, n]], geo: { type: "FeatureCollection", features: feats } };
    ruteBoks.classList.toggle("ga", !!stiLinje);
    tegnHoyde(rute ? alle : null, hpStarter, malNr, deler);
    // kaloriene for hele den sammenslåtte ruten: samme formel som hotspotene, på samme linje som høydeprofilen
    if (tilStartLinje) hoydeLangs(alle).then(p => {
      const c = ruteFor === ruteNokkel && tekst.querySelector(".ruteKcal"), t = " · " + mellomrom(kcalFor(ruteM, gyldigOpp(p))) + " kcal";
      if (c && c.textContent !== t) c.textContent = t;
    }).catch(() => {});
    if (stiLinje) hoydeLangs(stiLinje).then(prof => { const dl = tekst.querySelector(".stiFakta"); if (prof.g && dl && !dl.querySelector(".anslag")) dl.insertAdjacentHTML("beforeend", "<dt class=\"anslag\" style=\"color:#5f6368\">Bratteste stigning</dt><dd style=\"margin:0\">" + Math.round(brattest(prof) * 100) + " % (over 40 m)</dd>"); }).catch(() => {});
    sikreMiniKart();
    requestAnimationFrame(tegnMiniRute);
  }
  const FOT_LENGDER = [0, 50, 100];
  const FOT_NAVN = ["Av", "50 m", "100 m"];
  let fotValg = 0;
  try { const v = +localStorage.getItem("rundt-meg-fotspor-valg"); if (v > 0) fotValg = Math.min(v, 2); } catch (e) {}
  let spor = [];
  try { const v = JSON.parse(localStorage.getItem("rundt-meg-fotspor") || "[]"); if (Array.isArray(v)) spor = v.filter(p => Number.isFinite(p.lat) && Number.isFinite(p.lon)); } catch (e) {}
  let sporLagret = 0;
  function lagreSpor(tving) {
    if (!tving && Date.now() - sporLagret < 5000) return;
    sporLagret = Date.now();
    try { localStorage.setItem("rundt-meg-fotspor", JSON.stringify(spor)); } catch (e) {}
  }
  function registrerSpor(p) {
    const c = p.coords;
    if (c.accuracy > 30) return;
    const ny = { lat: c.latitude, lon: c.longitude, t: Date.now() };
    turPunkt(ny);
    const sist = spor[spor.length - 1];
    if (sist && avstandPresis(sist, ny) < 3) return;
    if (sist && avstandPresis(sist, ny) > 300) spor = [];
    spor.push(ny);
    let len = 0;
    for (let i = spor.length - 1; i > 0; i--) {
      len += avstandPresis(spor[i], spor[i - 1]);
      if (len > 600) { spor = spor.slice(i - 1); break; }
    }
    lagreSpor(false);
    tegnSpor();
    oppdaterRetnInfo();
  }
  function tegnSpor() {
    const src = kart.getSource("fotspor");
    if (!src) return;
    const maks = FOT_LENGDER[fotValg];
    const feats = [];
    if (maks && spor.length > 1) {
      const STEG = 6;
      let igjen = STEG, gatt = 0, venstre = false;
      for (let i = spor.length - 1; i > 0 && gatt < maks; i--) {
        const a = spor[i], b = spor[i - 1];
        const len = avstandPresis(a, b);
        const retn = retningMellom(b, a);
        let pos = igjen;
        while (pos <= len && gatt + pos <= maks) {
          const f = pos / len;
          venstre = !venstre;
          feats.push({ type: "Feature", properties: { retning: retn, alder: (gatt + pos) / maks, side: venstre ? -1 : 1 },
            geometry: { type: "Point", coordinates: [a.lon + (b.lon - a.lon) * f, a.lat + (b.lat - a.lat) * f] } });
          pos += STEG;
        }
        igjen = pos - len;
        gatt += len;
      }
    }
    src.setData({ type: "FeatureCollection", features: feats });
    sporPunkter = feats;
    oppdaterMeg();
  }
  // ---- Gjennomsnittlig bevegelsesretning de siste 50 m og 100 m, fra GPS-sporet (= retningen fra punktet så langt bak til der du er nå) ----
  const RETN_KORT = EN ? ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] : ["N", "NØ", "Ø", "SØ", "S", "SV", "V", "NV"];
  function snittRetning(meter) {
    if (spor.length < 2) return null;
    const naa = spor[spor.length - 1];
    if (Date.now() - naa.t > 5 * 60000) return null;
    let gatt = 0;
    for (let i = spor.length - 1; i > 0; i--) {
      const a = spor[i], b = spor[i - 1];
      if (a.t - b.t > 5 * 60000) return null; // opphold i sporet: for gammelt til å si noe om retningen nå
      const l = avstandPresis(a, b);
      if (gatt + l >= meter) {
        const f = l ? (meter - gatt) / l : 0, bak = { lat: a.lat + (b.lat - a.lat) * f, lon: a.lon + (b.lon - a.lon) * f };
        if (avstandPresis(bak, naa) < meter * 0.3) return null; // gått frem og tilbake: ingen tydelig retning
        return retningMellom(bak, naa);
      }
      gatt += l;
    }
    return null;
  }
  // skriv bare når verdien faktisk endres (regelboka: samme verdi på nytt teller også som endring og vekker alt som følger med).
  // HTML sammenlignes med det vi skrev sist (data-h), fordi nettleseren skriver HTML-en sin litt annerledes enn vi gjør.
  const settHtml = (el, h) => { if (el.dataset.h !== h) { el.innerHTML = h; el.dataset.h = h; } };
  const settSkjult = (el, v) => { if (el.hidden !== v) el.hidden = v; };
  function oppdaterRetnInfo() {
    if (window.himmelTegn) window.himmelTegn();
    const el = document.getElementById("retnInfo"); if (!el) return;
    // brikke: retningen de siste 50 m (ellers 100 m); skjult når appen ikke vet retningen
    const r50 = snittRetning(50), r100 = snittRetning(100), g = r50 != null ? r50 : r100;
    settSkjult(el, g == null); if (g == null) return;
    const t = x => x == null ? "–" : RETN_KORT[Math.round(x / 45) % 8] + " " + Math.round(x) + "°";
    const tittel = "Retning siste 50 m: " + t(r50) + " · 100 m: " + t(r100); if (el.title !== tittel) el.title = tittel;
    settHtml(el, '<svg class="sIk" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" style="transform:rotate(' + Math.round(g) + 'deg)"><path d="M12 3l5 16-5-3-5 3z" fill="currentColor"/></svg><b>' + t(g) + "</b>");
  }
  function visFotKnapp() {
    const b = VK.fotsporKnapp;
    b.title = "Fotspor: " + FOT_NAVN[fotValg];
    b.setAttribute("aria-label", b.title);
    b.classList.toggle("paa", fotValg > 0);
  }
  function velg(id) {
    ruteApen = false;
    valgt = valgt === id ? null : id;
    oppdaterSteder();
    merkValgt();
  }
  function velgFraKart(id) {
    // klikk igjen på samme ikon: alt lukkes – kortet, flisen og kategorien – og kartet går tilbake til vanlig visning
    if (valgt === id) {
      const li = [...document.querySelectorAll("#liste [data-id]")].find(x => x.dataset.id === id);
      const d = li && li.closest("details.hoved");
      for (const f of felter) if (f.apenKat && f.apenKat()) f.lukk();
      aktivKat = null; aktivIds = null; valgt = null; ruteApen = false;
      if (d) d.open = false;
      oppdaterSteder(); merkValgt();
      return;
    }
    // gruppen åpnes i det du ser: søket først, så hotspot-kortet, ellers lista (aldri i en liste som er skjult)
    let funnet = null;
    const synligRot = el => { const r = el.isConnected && el.closest("#hotspots, #sokFlate, #liste"); return !!r && !r.hidden && r.getClientRects().length > 0; };
    const rang = f => f.kilde === "sok" ? 2 : f.kilde === "hs" ? 1 : 0;
    for (const f of felter) {
      if (!f.finn || !f.rad || !synligRot(f.rad)) continue;
      const k = f.finn(id);
      if (k && (!funnet || rang(f) > rang(funnet.f))) funnet = { f, k };
    }
    if (funnet) funnet.f.velgKat(funnet.k);
    ruteApen = false;
    valgt = id;
    oppdaterSteder();
    merkValgt();
    const li = ["#sokFlate", "#hotspots", "#liste"].map(k => [...document.querySelectorAll(k + " [data-id]")].find(x => x.dataset.id === id && synligRot(x))).find(Boolean)
      || [...document.querySelectorAll("#hotspots [data-id], #sokFlate [data-id], #liste [data-id]")].find(x => x.dataset.id === id);
    if (!li) return;
    for (let d = li.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
    // klikk på kartet teller som brukerens valg: kategorien med stedet åpnes, de andre lukkes, og ingenting lukker den igjen automatisk
    try { const d = li.closest("details.hoved"); if (d && window.brukerApnetHoved) window.brukerApnetHoved(d); } catch (e) {}
    sistKlikket = li;
    merkValgt();
    requestAnimationFrame(() => li.scrollIntoView({ block: "center", behavior: "auto" }));
  }
  const avgangBoks = document.createElement("div");
  avgangBoks.className = "avgangBoks";
  let avgangFor = null, avgangTimer = 0, avgangTur = 0;
  const avgangApne = new Set();
  avgangBoks.addEventListener("click", e => {
    const li = e.target.closest("li[data-nk]");
    if (!li) return;
    e.stopPropagation();
    li.classList.toggle("apen");
    if (li.classList.contains("apen")) avgangApne.add(li.dataset.nk); else avgangApne.delete(li.dataset.nk);
  });
  const MODUS_FARGE = { bus: "#1a73e8", coach: "#1a73e8", tram: "#c5221f", metro: "#e8710a", rail: "#5f2a8c", water: "#0b6e99", air: "#5f6368", cableway: "#795548", funicular: "#795548" };
  const SANNTID_KAT = new Set(["Kollektiv", "Tog", "T-bane", "Bybane/trikk", "Ferje", "Taubane"]);
  function erKollektiv(s) { return s && SANNTID_KAT.has(kategoriAv(s.type)) && !/taxi/.test(s.type || ""); }
  const infoBoks = document.createElement("div");
  infoBoks.className = "infoBoks";
  // faktalisten i et infokort (Navn, Type …): felles for infokortet og infoen under et element langs ruten
  function faktaHtml(felt) {
    return felt.length ? "<dl>" + felt.map(([k, v, kl, href]) => "<dt" + (kl ? ' class="' + kl + '"' : "") + ">" + esc(k) + "</dt><dd" + (kl ? ' class="' + kl + '"' : "") + ">" + (href ? '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(v) + "</a>" : esc(v)) + "</dd>").join("") + "</dl>" : "";
  }
  // ===== NYTT INFOKORT: samme OSM-fakta, men oppsettet tilpasser seg hvor mye som finnes =====
  // 1–3 opplysninger: én linje. Ellers: navn, hovedlinje (type · kjøkken · åpent/stengt), knapper bare for det
  // som finnes, ja/nei som stikkord, åpningstider, kontakt – og resten etter viktighet til kortet er «fullt»
  // (NK_TAK linjer). Det som ikke får plass, ligger bak «Flere detaljer (n)». Bilder fra OSM (image /
  // wikimedia_commons) øverst når de finnes. Tomme deler vises aldri.
  const NK_TAK = 12;
  const NK_KONTAKT = ["Telefon", "E-post", "Nettside", "Adresse"];
  const NK_META = ["Type", "Kjøkken", "Status"];
  function nkBilder(t) {
    const ut = [];
    const fil = v => {
      v = String(v || "").trim();
      let m = v.match(/^(?:File|Fil):(.+)$/i) || v.match(/commons\.wikimedia\.org\/wiki\/(?:File|Fil):([^?#]+)/i);
      if (m) return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(decodeURIComponent(m[1]).replace(/ /g, "_")) + "?width=640";
      if (/^https:\/\/.+\.(jpe?g|png|webp)(\?.*)?$/i.test(v)) return v;
      return null;
    };
    for (const v of String(t.image || "").split(";").concat(String(t.wikimedia_commons || "").split(";"))) {
      const u = fil(v);
      if (u && !ut.includes(u)) ut.push(u);
    }
    return ut.slice(0, 3);
  }
  function nkTider(v) {
    return String(v).split(/;\s*/).filter(Boolean).map(d => {
      const m = d.match(/^(.*?)\s+((?:\d{1,2}:\d{2}.*)|stengt|døgnåpent)$/i);
      const a = m ? m[1] : d, b = m ? m[2] : "";
      return [a ? (a[0].toUpperCase() + a.slice(1)).replace(/-/g, "–") : "", b.replace(/(\d{2}):00/g, "$1").replace(/-/g, "–")];
    });
  }
  // e-post og nettadresser brytes bare etter @, / og . – aldri midt i et ord
  const nkBryt = x => esc(x).replace(/([@/])/g, "$1<wbr>").replace(/\.(?=[^.]*$)/, "<wbr>.");
  // ===== BILDER OG TEKST FRA NETTSIDEN (via hentingen på Cloudflare, /api/nettside og /api/bilde) =====
  // Kortet vises straks med OSM-dataene; det som kommer fra nettsiden fylles inn når det er klart.
  // Bildene sjekkes her i nettleseren: bare foto slipper gjennom (ikke logoer, reklame eller grafikk), maks 3.
  const NK_API = /(^|\.)workers\.dev$/.test(location.hostname) ? "" : "https://rundt-meg.st-gjengaar.workers.dev";
  // øk når hentingen på Cloudflare endres, så gamle svar (huskes et døgn) ikke brukes
  const NK_API_V = 2;
  const nkWeb = new Map();   // nettadresse → { status, data, foto, bilderFerdig }
  // merkeikonene for sosiale medier (Simple Icons); laster et ikon ikke, vises navnet
  const NK_SOME_IKON = { Facebook: "facebook", Instagram: "instagram", YouTube: "youtube", TikTok: "tiktok", LinkedIn: "linkedin", X: "x" };
  const nkProxy = u => NK_API + "/api/bilde?url=" + encodeURIComponent(u);
  function nkOppdater(url) {
    const el = infoBoks.querySelector(".nk");
    if (el && el.dataset.web === url && infoBoks.isConnected) plasserInfo();
  }
  // nettsidene har ofte HTML-koder i teksten (&#xE5; = å, &quot; = "): gjøres om til vanlig tekst
  function nkTekst(t) {
    let x = String(t || "");
    for (let i = 0; i < 2 && /&(#x?[0-9a-f]+|[a-z]+);/i.test(x); i++) x = new DOMParser().parseFromString("<!doctype html><body>" + x, "text/html").body.textContent || "";
    return x.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  }
  // fingeravtrykk av et bilde (8 × 8 gråtoner): samme bilde i to størrelser/adresser gir nesten likt avtrykk
  function nkAvtrykk(img) {
    try {
      const c = document.createElement("canvas"); c.width = c.height = 8;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0, 8, 8);
      const d = g.getImageData(0, 0, 8, 8).data, gr = [];
      for (let i = 0; i < d.length; i += 4) gr.push(d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11);
      const snitt = gr.reduce((a, x) => a + x, 0) / 64;
      return gr.map(x => x > snitt ? 1 : 0);
    } catch (e) { return null; }
  }
  const nkLikt = (a, b) => a && b && a.reduce((n, x, i) => n + (x !== b[i] ? 1 : 0), 0) <= 6;
  function nkErFoto(img) {
    const b = img.naturalWidth, h = img.naturalHeight;
    if (b < 240 || h < 160 || b / h > 2.6 || b / h < 0.5) return false;
    try {
      const c = document.createElement("canvas"); c.width = c.height = 64;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0, 64, 64);
      const d = g.getImageData(0, 0, 64, 64).data;
      const telle = new Map(); let gjennom = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 250) gjennom++;
        const k = (d[i] >> 4) << 8 | (d[i + 1] >> 4) << 4 | (d[i + 2] >> 4);
        telle.set(k, (telle.get(k) || 0) + 1);
      }
      if (gjennom > 82) return false;                       // gjennomsiktig bunn = logo/ikon
      const topp = [...telle.values()].sort((x, y) => y - x);
      const andel = topp.slice(0, 6).reduce((a, x) => a + x, 0) / 4096;
      return !(andel > 0.45 || telle.size < 90);             // få, flate farger = grafikk/reklame
    } catch (e) { return false; }
  }
  function nkBerik(url) {
    if (nkWeb.has(url)) return;
    const st = { status: "henter", data: null, foto: [], avtrykk: [], bilderFerdig: false };
    nkWeb.set(url, st);
    fetch(NK_API + "/api/nettside?v=" + NK_API_V + "&url=" + encodeURIComponent(url)).then(r => r.ok ? r.json() : Promise.reject()).then(data => {
      st.status = "ferdig"; st.data = data;
      nkOppdater(url);
      // bare bilder med unike filnavn: samme fil i flere utgaver (størrelse/beskjæring/mappe) = ett bilde
      const sett = new Set();
      const kø = (data.bilder || []).filter(u => {
        let k;
        try { k = decodeURIComponent(new URL(u).pathname.split("/").pop()).toLowerCase().replace(/\.\w+$/, "").replace(/[-_](\d{2,4})x(\d{2,4})$/, "").replace(/[-_]scaled$|@\dx$/, ""); } catch (e) { k = u; }
        if (!k || sett.has(k)) return false;
        sett.add(k); return true;
      });
      let igang = 0;
      const neste = () => {
        if (st.foto.length >= 3 || (!kø.length && !igang)) { if (!st.bilderFerdig) { st.bilderFerdig = true; nkOppdater(url); } return; }
        while (igang < 4 && kø.length && st.foto.length < 3) {
          const src = nkProxy(kø.shift());
          igang++;
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => {
            igang--;
            if (st.foto.length < 3 && nkErFoto(img)) {
              const a = nkAvtrykk(img);
              if (!st.avtrykk.some(b => nkLikt(a, b))) { st.avtrykk.push(a); st.foto.push(src); nkOppdater(url); }
            }
            neste();
          };
          img.onerror = () => { igang--; neste(); };
          img.src = src;
        }
      };
      neste();
    }).catch(() => { st.status = "feil"; st.bilderFerdig = true; nkOppdater(url); });
  }
  function nyttKort(s, felt, navn, stjerne) {
    const t = s.tags || {};
    const f = felt.filter(x => x[0] !== "Navn");
    const hent = n => f.find(x => x[0] === n);
    const bilder = nkBilder(t);
    const webF = f.find(x => x[0] === "Nettside");
    const webUrl = webF && webF[3];
    if (webUrl && !nkWeb.has(webUrl)) setTimeout(() => nkBerik(webUrl), 0);
    const ws = webUrl ? nkWeb.get(webUrl) || { status: "henter", foto: [], bilderFerdig: false } : null;
    const wd = ws && ws.data;
    const wVert = webUrl ? webUrl.replace(/^https?:\/\/(www\.)?/i, "").split(/[/?#]/)[0] : "";
    const diskret = f.filter(x => /\bdiskret\b/.test(x[2] || "") && /^Sist /.test(x[0]));
    const kilde = '<p class="kilde">Fra OSM' + (t["@wiki"] ? " · Wikipedia" : "") + (bilder.length ? " · bilder: Wikimedia Commons" : "")
      + (ws && ws.status === "henter" ? " · henter fra " + esc(wVert) + " …" : wd && (wd.beskrivelse || ws.foto.length || (wd.some || []).length) ? " · " + (ws.foto.length ? "bilder og tekst" : "tekst") + " fra " + esc(wVert) : "")
      + diskret.map(x => " · " + esc(x[0].replace(/^Sist endret i kartet$/, "sist endret").replace(/^Sist kontrollert$/, "sist kontrollert").toLowerCase()) + " " + esc(x[1])).join("") + "</p>";
    const rest = f.filter(x => !diskret.includes(x));

    // hovedlinje: type · kjøkken · status
    const type = hent("Type"), kj = hent("Kjøkken"), st = hent("Status");
    const meta = [];
    if (type) meta.push(esc(type[1]));
    if (kj) meta.push(esc(kj[1].split(", ").slice(0, 2).join(", ")));
    if (st) { const [a, ...b] = st[1].split(" · "); meta.push('<span class="' + (st[2] || "") + '">' + esc(a) + "</span>" + (b.length ? " · " + esc(b.join(" · ")) : "")); }

    const tlf = hent("Telefon"), web = hent("Nettside");

    // ja/nei → stikkord
    const jaNei = rest.filter(x => /^(Ja|Nei|Delvis)( \(sjekket .*\))?$/.test(x[1]) && !NK_META.includes(x[0]));
    // Avgift: bare «Gratis» er verdt å vise (at et sted tar betalt, er det vanlige)
    const chips = jaNei.filter(x => !(x[0] === "Avgift" && /^Ja/.test(x[1]))).map(x => x[0] === "Avgift" ? "<span>Gratis</span>" : '<span class="' + (/^Nei/.test(x[1]) ? "nei" : "") + '">' + esc(x[0]) + (/^Delvis/.test(x[1]) ? " (delvis)" : "") + "</span>");

    const tider = hent("Åpningstider");
    const kontakt = NK_KONTAKT.map(hent).filter(Boolean);
    const brukt = new Set([...NK_META, "Åpningstider", ...NK_KONTAKT]);
    const detaljer = rest.filter(x => !brukt.has(x[0]) && !jaNei.includes(x));

    // 1–3 opplysninger: alt på én linje
    if (rest.length <= 3 && !bilder.length && !tlf && !web && !tider) {
      const deler = rest.map(x => /^Ja/.test(x[1]) ? x[0] : /^Nei/.test(x[1]) ? "ikke " + x[0].toLowerCase() : /^\d+([.,]\d+)?$/.test(x[1]) ? x[1] + " " + x[0].toLowerCase() : x[0] === "Type" ? x[1] : x[0] + ": " + x[1]);
      return '<div class="nk nkMinimal"><p class="nkMeta">' + (deler.length ? deler.map(esc).join(" · ") : esc(navn)) + " " + stjerne + "</p>" + kilde + "</div>";
    }

    let linjer = 1;
    let html = '<div class="nk"' + (webUrl ? ' data-web="' + esc(webUrl) + '"' : "") + ">";
    if (bilder.length) html += '<div class="nkBilder n' + bilder.length + '">' + bilder.map(u => '<img src="' + esc(u) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="var p=this.parentNode;this.remove();if(p&&!p.querySelector(\'img\'))p.remove()">').join("") + "</div>";
    else if (ws && (ws.foto.length || !ws.bilderFerdig)) {
      // bilder fra nettsiden: de som er godkjent, og grå plassholdere til sjekken er ferdig
      const n = ws.bilderFerdig ? ws.foto.length : 3;
      html += '<div class="nkBilder n' + n + '">' + ws.foto.map(u => '<img src="' + esc(u) + '" alt="">').join("") + (ws.bilderFerdig ? "" : '<div class="nkPlass"></div>'.repeat(3 - ws.foto.length)) + "</div>";
    }
    html += '<h3 class="nkNavn">' + esc(navn) + " " + stjerne + "</h3>";
    if (meta.length) html += '<p class="nkMeta">' + meta.join(" · ") + "</p>";
    if (wd && wd.beskrivelse) html += '<p class="nkBesk">' + esc(nkTekst(wd.beskrivelse)) + "</p>";
    else if (ws && ws.status === "henter") html += '<div class="nkPlass nkTekstV"></div><div class="nkPlass nkTekstV kort"></div>';
    if (chips.length) {
      const vis = chips.slice(0, 5), mer = chips.length - vis.length;
      html += '<div class="nkStikk">' + vis.join("") + (mer > 0 ? '<span class="mer">+' + mer + "</span>" : "") + "</div>";
      linjer += Math.ceil(vis.length / 3);
    }
    const dogn = tider && /^døgnåpent$/i.test(tider[1].replace(/\s*\(sjekket.*\)$/, "").trim());
    if (tider && !dogn) {
      const rader = nkTider(tider[1]);
      html += '<div class="nkSek">' + rader.map(([a, b]) => '<div class="nkRad' + (tider[2] && /gammel/.test(tider[2]) ? " gammel" : "") + '"><span>' + esc(a) + "</span><span>" + esc(b) + "</span></div>").join("") + "</div>";
      linjer += rader.length;
    }
    if (kontakt.length) {
      html += '<div class="nkSek">' + kontakt.map(([k, v, kl, href]) => {
        const verdier = k === "E-post" ? v.split(/\s*;\s*/) : [v];
        return verdier.map(x => '<div class="nkLinje"><span class="k">' + esc(k) + "</span><span>" + (href ? '<a href="' + esc(href) + '"' + (k === "Nettside" ? ' target="_blank" rel="noopener"' : "") + ">" + nkBryt(x) + "</a>" : k === "E-post" ? '<a href="mailto:' + esc(x) + '">' + nkBryt(x) + "</a>" : esc(x)) + "</span></div>").join("");
      }).join("") + (wd && (wd.some || []).length ? '<div class="nkLinje"><span class="k">Følg</span><span class="nkSome">' + wd.some.map(x => '<a href="' + esc(x.url) + '" target="_blank" rel="noopener" title="' + esc(x.navn) + '" aria-label="' + esc(x.navn) + '">' + (NK_SOME_IKON[x.navn] ? '<img src="https://cdn.jsdelivr.net/npm/simple-icons@11.14.0/icons/' + NK_SOME_IKON[x.navn] + '.svg" alt="' + esc(x.navn) + '" onerror="this.replaceWith(this.alt)">' : esc(x.navn)) + "</a>").join(" ") + "</span></div>" : "") + "</div>";
      linjer += kontakt.length;
    }
    if (detaljer.length) {
      const plass = Math.max(0, NK_TAK - linjer - 1);
      const synlig = detaljer.length - plass <= 1 ? detaljer : detaljer.slice(0, plass);
      const skjult = detaljer.slice(synlig.length);
      if (synlig.length) html += '<div class="nkSek">' + faktaHtml(synlig) + "</div>";
      if (skjult.length) html += '<details class="nkMer"><summary>Flere detaljer (' + skjult.length + ")</summary>" + faktaHtml(skjult) + "</details>";
    }
    return html + kilde + "</div>";
  }
  // ===== BILDENE I INFOKORTET: trykk = bildet vokser ut fra der det sto – bredere enn kortet og inn over
  // kartet, uten å dekke hele skjermen (resten av appen synes rundt). Piler/sveip for neste, lukk med krysset,
  // trykk utenfor, Esc eller telefonens tilbakeknapp =====
  const nkVis = { el: null, bilder: [], i: 0, fra: null };
  function nkVisTegn() {
    const v = nkVis.el;
    v.querySelector("img").src = nkVis.bilder[nkVis.i];
    v.querySelector(".nkVisTall").textContent = nkVis.bilder.length > 1 ? (nkVis.i + 1) + " / " + nkVis.bilder.length : "";
    v.querySelectorAll(".nkVisPil").forEach(p => { p.hidden = nkVis.bilder.length < 2; });
  }
  function nkVisFlytt(d) { if (nkVis.bilder.length < 2) return; nkVis.i = (nkVis.i + d + nkVis.bilder.length) % nkVis.bilder.length; nkVisTegn(); }
  // målet: start i bildets venstre kant og topp, 1,6 × kortets bredde (minst 420 px), 4:3, innenfor skjermen
  function nkVisMaal(r, kort) {
    const m = 12, B = innerWidth, H = innerHeight;
    let w = Math.min(B - 2 * m, Math.max(420, kort.width * 1.6));
    let h = Math.min(H - 2 * m, w * 0.72);
    w = Math.min(w, h / 0.72 > w ? w : h / 0.72);
    const left = Math.max(m, Math.min(r.left, B - w - m));
    const top = Math.max(m, Math.min(r.top - (h - r.height) / 3, H - h - m));
    return { left, top, w, h };
  }
  function nkVisLukk(fraHistorikk) {
    const v = nkVis.el;
    if (!v) return;
    nkVis.el = null;
    const f = nkVis.fra;
    if (f && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      Object.assign(v.style, { left: f.left + "px", top: f.top + "px", width: f.width + "px", height: f.height + "px", opacity: "0" });
      setTimeout(() => v.remove(), 200);
    } else v.remove();
    document.removeEventListener("pointerdown", nkVisUtenfor, true);
    if (!fraHistorikk && history.state && history.state.nkVis) history.back();
  }
  function nkVisUtenfor(e) { if (nkVis.el && !nkVis.el.contains(e.target)) { e.stopPropagation(); e.preventDefault(); nkVisLukk(); } }
  function nkVisApne(bilder, i, img) {
    nkVisLukk(true);
    const r = img.getBoundingClientRect(), kort = infoBoks.getBoundingClientRect();
    const mål = nkVisMaal(r, kort);
    const v = document.createElement("div");
    v.className = "nkVis";
    v.setAttribute("role", "dialog");
    v.innerHTML = '<img alt=""><button type="button" class="nkVisLukk" aria-label="Lukk">✕</button><button type="button" class="nkVisPil venstre" aria-label="Forrige">‹</button><button type="button" class="nkVisPil hoyre" aria-label="Neste">›</button><span class="nkVisTall"></span>';
    // starter der det lille bildet står, og vokser ut
    Object.assign(v.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
    document.body.appendChild(v);
    nkVis.el = v; nkVis.bilder = bilder; nkVis.i = i; nkVis.fra = r;
    nkVisTegn();
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(v.style, { left: mål.left + "px", top: mål.top + "px", width: mål.w + "px", height: mål.h + "px" })));
    v.addEventListener("click", e => {
      if (e.target.closest(".nkVisPil")) { nkVisFlytt(e.target.closest(".venstre") ? -1 : 1); return; }
      if (e.target.closest(".nkVisLukk")) nkVisLukk();
    });
    let x0 = null;
    v.addEventListener("pointerdown", e => { x0 = e.clientX; });
    v.addEventListener("pointerup", e => { if (x0 != null && Math.abs(e.clientX - x0) > 50) { nkVisFlytt(e.clientX < x0 ? 1 : -1); v.addEventListener("click", ev => ev.stopPropagation(), { capture: true, once: true }); } x0 = null; });
    setTimeout(() => document.addEventListener("pointerdown", nkVisUtenfor, true), 0);
    history.pushState({ nkVis: true }, "");
  }
  addEventListener("popstate", () => { if (nkVis.el) nkVisLukk(true); });
  addEventListener("resize", () => { if (nkVis.el) nkVisLukk(); });
  addEventListener("keydown", e => {
    if (!nkVis.el) return;
    if (e.key === "Escape") nkVisLukk();
    else if (e.key === "ArrowRight") nkVisFlytt(1);
    else if (e.key === "ArrowLeft") nkVisFlytt(-1);
  });
  infoBoks.addEventListener("click", e => {
    const img = e.target.closest(".nkBilder img");
    if (!img) return;
    e.stopPropagation();
    const alle = [...img.parentNode.querySelectorAll("img")];
    nkVisApne(alle.map(x => x.currentSrc || x.src), alle.indexOf(img), img);
  });
  // ===== PROXY-NETTET: hvordan stedene av samme type (f.eks. supermarked) ligger rundt dette stedet.
  // Kjeden (trinn 1–5) går ut fra stedet: trinn 1 er nærmeste til stedet, trinn 2 nærmeste til trinn 1 osv.
  // Fra hvert trinn går en gren: nærmeste ubrukte til trinnet (i praksis nest-nærmeste), så nærmeste ubrukte til forrige, fire steg.
  // Ingen steder gjentas. Stedene hentes fra samme store område som hotspots på høyeste rekkevidde (3 × søkeradiusen).
  // Vises som linjer nederst i kortet, og som armer på hovedkartet (knappen ved veibeskrivelse-pilen). =====
  const PX_GANG = 3;
  let pxVidt = null;   // { nokkel, steder }: stedene i det store området, regnet ut én gang per henting og posisjon
  function proxySteder() {
    const midt = senter || minPos;
    if (!hurtig || !hurtig.steder || !midt) return kjente();
    const nokkel = hurtig.steder.length + "|" + SOK_RADIUS + "|" + midt.lat.toFixed(3) + "|" + midt.lon.toFixed(3);
    if (pxVidt && pxVidt.h === hurtig && pxVidt.nokkel === nokkel) return pxVidt.steder;
    const forR = SOK_RADIUS, forHalv = halv; let ut;
    try { SOK_RADIUS = forR * PX_GANG; halv = { x: halv.x * PX_GANG, y: halv.y * PX_GANG }; ut = samleSteder(midt, hurtig.steder, false); }
    catch (e) { ut = []; } finally { SOK_RADIUS = forR; halv = forHalv; }
    pxVidt = { h: hurtig, nokkel, steder: ut.concat(kjente()) };
    return pxVidt.steder;
  }
  const pxLL = x => ({ lat: x.olat ?? x.lat, lon: x.olon ?? x.lon });
  // nettet for stedet: { s, rader, farge } – hver rad er [sted, avstand, fra-sted]; rad[0] er trinnet. Huskes per sted og stedsutvalg.
  let pxNettHusk = null;
  function proxyNett(s) {
    if (!s || !s.type || s.type === "adresse" || s.type === "sti") return null;
    const steder = proxySteder();
    if (pxNettHusk && pxNettHusk.id === s.id && pxNettHusk.steder === steder) return pxNettHusk.nett;
    const sett = new Set([s.id]), pool = [];
    for (const x of steder) if (x.type === s.type && !sett.has(x.id) && Number.isFinite(x.lat)) { sett.add(x.id); pool.push(x); }
    let nett = null;
    if (pool.length >= 2) {
      const brukt = new Set([s.id]);
      const naermest = fra => { let m = null; for (const x of pool) if (!brukt.has(x.id)) { const d = avstand(pxLL(fra), pxLL(x)); if (!m || d < m[1]) m = [x, d]; } if (m) brukt.add(m[0].id); return m; };
      const trinn = []; for (let i = 0, forr = s; i < 5; i++) { const n = naermest(forr); if (!n) break; trinn.push(n); forr = n[0]; }
      // kjeden bygges først, så grenene i trinnrekkefølge
      const rader = trinn.map(([x, d], i) => [[x, d, i ? trinn[i - 1][0] : s]]);
      for (const r of rader) for (let j = 1; j < 5; j++) { const forr = r[j - 1][0], n = naermest(forr); if (!n) break; r.push([n[0], n[1], forr]); }
      // armenes farge følger rekkefølgen: like avstander får samme nyanse, ellers jevne steg fra kortest (rød) til lengst (lys)
      const ds = [...new Set(rader.flat().map(c => c[1]))].sort((a, b) => a - b), plass = d => ds.length > 1 ? ds.indexOf(d) / (ds.length - 1) : 0;
      const farge = d => { const p = plass(d), a = [226, 75, 74], b = [247, 193, 193]; return "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * p)).join(",") + ")"; };
      nett = { s, rader, farge };
    }
    pxNettHusk = { id: s.id, steder, nett };
    return nett;
  }
  function proxyKart(s) {
    pxSiste = proxyNett(s);
    if (!pxSiste) return "";
    return '<div class="pxKart"><div class="pxTit">' + (EN ? "Cluster (" : "Krets (") + esc(kategoriAv(s.type).toLowerCase()) + ')</div><svg class="pxSvg"></svg><div class="pxInfo">' + (EN ? "Tap a stop" : "Trykk på et stopp") + "</div></div>";
  }
  // Linjene tegnes i virkelige piksler etter kortets bredde. A øverst; kjeden går ned (rød), avstanden mellom trinnene følger
  // avstanden (med grense); fra hvert trinn går en grå linje bortover der hver strek er √avstand lang. Avstanden i kjeden står til venstre.
  let pxSiste = null;
  const pxRO = new ResizeObserver(es => { for (const e of es) pxTegn(e.target); });
  function pxTegn(k) {
    const Wp = Math.round(k.clientWidth), nett = k._px, svg = k.querySelector(".pxSvg");
    if (!nett || !svg || Wp < 120 || k._w === Wp) return; k._w = Wp;
    const lx = 46, rader = nett.rader, sq = Math.sqrt;
    const maks = Math.max(1, ...rader.map(r => r.slice(1).reduce((a, c) => a + sq(c[1]), 0))), kx = (Wp - lx - 12) / maks;
    const stopp = (x, d, fra, kl, cx, cy, r) => '<g class="pxPkt" data-id="' + esc(x.id) + '" data-d="' + d + '" data-fra="' + esc(visningsnavn(fra)) + '"><circle cx="' + cx + '" cy="' + cy + '" r="11" fill="transparent"/><circle class="' + kl + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></g>';
    let y = 10, kjede = "", grener = "", tekst = "", prikker = "";
    rader.forEach(r => {
      const [x, d, fra] = r[0], ny = y + Math.round(Math.max(22, Math.min(52, 14 + sq(d) * 2.2)));
      kjede += '<line class="pxKjede" x1="' + lx + '" y1="' + y + '" x2="' + lx + '" y2="' + ny + '"/>';
      tekst += '<text x="' + (lx - 9) + '" y="' + ((y + ny) / 2 + 4).toFixed(1) + '" text-anchor="end">' + avstTekst(d) + "</text>";
      y = ny;
      let gx = lx;
      r.slice(1).forEach(([gs, gd, gfra]) => {
        const nx = gx + sq(gd) * kx;
        grener += '<line class="pxGren" x1="' + gx.toFixed(1) + '" y1="' + y + '" x2="' + nx.toFixed(1) + '" y2="' + y + '"/>';
        prikker += stopp(gs, gd, gfra, "pxStasjon", nx.toFixed(1), y, 4);
        gx = nx;
      });
      prikker += stopp(x, d, fra, "pxTrinn", lx, y, 5);
    });
    const Hp = y + 12;
    svg.setAttribute("viewBox", "0 0 " + Wp + " " + Hp); svg.setAttribute("width", Wp); svg.setAttribute("height", Hp);
    svg.innerHTML = grener + kjede + tekst + '<circle class="pxA" cx="' + lx + '" cy="10" r="5.5"/>' + prikker;
  }

  // ---- Armene på hovedkartet: tynne, fargede streker med hvit kant (kjeden litt tykkere), fylte prikker, stedet (A) som ring.
  // Trykk på en prikk lager en gårute fra A langs nettet (kjeden ned til trinnet, så ut grenen); da tones armene ut. ----
  function pxKartLag() {
    if (kart.getSource("px-nett") || !kart.isStyleLoaded()) return !!kart.getSource("px-nett");
    const forsteTekst = (kart.getStyle().layers.find(l => l.type === "symbol") || {}).id;
    kart.addSource("px-nett", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    kart.addLayer({ id: "px-kant", type: "line", source: "px-nett", filter: ["==", ["get", "del"], "arm"], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff", "line-width": ["case", ["get", "kjede"], 4.5, 3.5] } }, forsteTekst);
    kart.addLayer({ id: "px-arm", type: "line", source: "px-nett", filter: ["==", ["get", "del"], "arm"], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["get", "farge"], "line-width": ["case", ["get", "kjede"], 2, 1.5] } }, forsteTekst);
    // rutestrekene ligger under gatenavn og annen tekst; stoppene (sirklene med nummer) ligger øverst
    kart.addLayer({ id: "px-rute-kant", type: "line", source: "px-nett", filter: ["==", ["get", "del"], "rute"], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff", "line-width": ["case", ["has", "liten"], 3, 5] } }, forsteTekst);
    kart.addLayer({ id: "px-rute", type: "line", source: "px-nett", filter: ["all", ["==", ["get", "del"], "rute"], ["!", ["has", "stiplet"]]], layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": ["get", "farge"], "line-width": ["case", ["has", "liten"], 1.5, 3] } }, forsteTekst);
    kart.addLayer({ id: "px-rute-stiplet", type: "line", source: "px-nett", filter: ["all", ["==", ["get", "del"], "rute"], ["has", "stiplet"]], layout: { "line-join": "round" }, paint: { "line-color": ["get", "farge"], "line-width": ["case", ["has", "liten"], 1.5, 3], "line-dasharray": [1.5, 1.2] } }, forsteTekst);
    kart.addLayer({ id: "px-prikk", type: "circle", source: "px-nett", filter: ["==", ["get", "del"], "prikk"], paint: { "circle-radius": 4.5, "circle-color": ["get", "farge"], "circle-stroke-color": "#fff", "circle-stroke-width": 1.5 } });
    kart.addLayer({ id: "px-a", type: "circle", source: "px-nett", filter: ["==", ["get", "del"], "a"], paint: { "circle-radius": 6, "circle-color": "#fff", "circle-stroke-color": "#444", "circle-stroke-width": 2.5 } });
    kart.addLayer({ id: "px-stopp", type: "circle", source: "px-nett", filter: ["==", ["get", "del"], "stopp"], paint: { "circle-radius": ["case", ["has", "liten"], 5, 8], "circle-color": ["get", "farge"], "circle-stroke-color": "#fff", "circle-stroke-width": ["case", ["has", "liten"], 1, 2] } });
    kart.addLayer({ id: "px-stopp-nr", type: "symbol", source: "px-nett", filter: ["==", ["get", "del"], "stopp"], layout: { "text-field": ["get", "nr"], "text-font": ["Noto Sans Bold"], "text-size": ["case", ["has", "liten"], 7.5, 11.5], "text-allow-overlap": true, "text-ignore-placement": true }, paint: { "text-color": "#fff" } });
    kart.on("click", "px-prikk", e => { const f = e.features[0]; if (f) pxVelgRute(f.properties.i, f.properties.j); });
    kart.on("mouseenter", "px-prikk", () => { kart.getCanvas().style.cursor = "pointer"; });
    kart.on("mouseleave", "px-prikk", () => { kart.getCanvas().style.cursor = ""; });
    return true;
  }
  kart.on("styledata", () => { if ((pxNett || pxRute) && !kart.getSource("px-nett")) pxTegnKart(); });
  const pxTreff = pt => { try { return !!pxNett && !!kart.getLayer("px-prikk") && kart.queryRenderedFeatures(pt, { layers: ["px-prikk"] }).length > 0; } catch (e) { return false; } };
  let pxRuteGeo = null, pxVenter = false;   // ruten på hovedkartet: linjer og nummererte stopp
  function pxTegnKart() {
    if (!pxNett && !pxRute && !kart.getSource("px-nett")) return;
    // kartet er ikke ferdig lastet (f.eks. rett etter zoom): tegnes når det er klart
    if (!pxKartLag()) { if (!pxVenter) { pxVenter = true; kart.once("idle", () => { pxVenter = false; pxTegnKart(); }); } return; }
    const f = [], c = x => { const q = pxLL(x); return [q.lon, q.lat]; };
    if (pxNett && !document.body.classList.contains("kameraModus")) {
      const { s, rader, farge } = pxNett;
      rader.forEach((r, i) => r.forEach(([x, d, fra], j) => {
        f.push({ type: "Feature", properties: { del: "arm", kjede: j === 0, farge: farge(d) }, geometry: { type: "LineString", coordinates: [c(fra), c(x)] } });
        f.push({ type: "Feature", properties: { del: "prikk", farge: farge(d), i, j }, geometry: { type: "Point", coordinates: c(x) } });
      }));
      f.push({ type: "Feature", properties: { del: "a" }, geometry: { type: "Point", coordinates: c(s) } });
    }
    if (pxRute && pxRuteGeo && !document.body.classList.contains("kameraModus")) for (const g of pxRuteGeo) f.push(g);
    kart.getSource("px-nett").setData({ type: "FeatureCollection", features: f });
    // armene tones ut mens en rute vises
    const op = pxRute ? .3 : 1;
    if (kart.getPaintProperty("px-arm", "line-opacity") !== op) { for (const l of ["px-kant", "px-arm"]) kart.setPaintProperty(l, "line-opacity", op); kart.setPaintProperty("px-prikk", "circle-opacity", op); kart.setPaintProperty("px-prikk", "circle-stroke-opacity", op); }
  }
  // kartet zoomes ut så alle prikkene (og A) får plass
  function pxTilpass() {
    if (!pxNett) return;
    const pkt = [pxNett.s, ...pxNett.rader.flat().map(c => c[0])].map(pxLL);
    let w = 180, e = -180, so = 90, n = -90;
    for (const q of pkt) { w = Math.min(w, q.lon); e = Math.max(e, q.lon); so = Math.min(so, q.lat); n = Math.max(n, q.lat); }
    settFri(true);
    kart.fitBounds([[w, so], [e, n]], { padding: 40, maxZoom: 17, duration: 0 });
  }
  function pxAv() {
    if (!pxNett && !pxModus) return;
    pxNett = null; pxRute = null; pxRuteGeo = null; pxRuteFor = null;
    if (pxModus) { pxModus = false; ruteApen = false; ruteFor = null; }
    pxTegnKart();
    kartModus();
    oppdaterSteder();
  }
  // trykk på prikk (rad i, plass j i raden): stoppene er A, trinn 1 … trinn i, og så grenen ut til prikken
  function pxVelgRute(i, j) {
    if (!pxNett) return;
    const r = pxNett.rader;
    pxRute = [pxNett.s].concat(r.slice(0, i + 1).map(x => x[0][0])).concat(r[i].slice(1, j + 1).map(x => x[0]));
    pxRuteFor = pxNett.s.id; pxModus = true; ruteApen = true; gaModus = false; tilStart = false; ruteFor = null;
    pxBeregn();
    plasserRute(pxKnapp.parentElement);
  }
  // Adresser: rute langs veien innom alle adressene, fra laveste til høyeste husnummer. Rutekortet legges under høyeste adresse (den velges).
  function gateRute(stopp) {
    if (!stopp || stopp.length < 2) return;
    const til = stopp[stopp.length - 1];
    pxAv();
    if (valgt !== til.id) velgFraKart(til.id);
    pxRute = stopp.slice(); pxRuteFor = til.id; pxModus = true; ruteApen = true; gaModus = false; tilStart = false; ruteFor = null;
    pxBeregn();
    const rad = [...document.querySelectorAll("#sokFlate [data-id], #liste [data-id]")].find(x => x.dataset.id === til.id && x.offsetParent !== null);
    plasserRute(rad || null);
    byggListePaaNytt();
  }
  // gåruten etappe for etappe langs gangveiene; finnes ingen gangvei (utenfor området som er lastet inn), blir etappen luftlinje (stiplet)
  let pxBeregnet = null;
  function pxBeregn() {
    if (!pxRute) { pxBeregnet = null; return; }
    const nokkel = pxRute.map(x => x.id).join("|");
    // samme rute som sist: bruk utregningen igjen, men legg den alltid på hovedkartet på nytt (den ble tatt bort da ruten ble lukket)
    if (pxBeregnet && pxBeregnet.nokkel === nokkel) { pxRuteGeo = pxBeregnet.linjer.concat(pxBeregnet.stopp); pxTegnKart(); return; }
    const rf = fargeFane(), linjer = [], etapper = [], liten = pxRute.every(x => x.type === "adresse") ? { liten: true } : {};
    let alle = [], total = 0, tid = 0, deler = [], luft = false;
    for (let k = 1; k < pxRute.length; k++) {
      const fra = pxLL(pxRute[k - 1]), til = pxLL(pxRute[k]), navn = visningsnavn(pxRute[k]);
      const rute = finnRute(fra, til);
      let koord, m, t, dl;
      if (rute && !rute.direkte) { const v = lagSteg(rute, fra, til, navn); koord = [[fra.lon, fra.lat]].concat(rute.punkter.map(q => [q.lon, q.lat])).concat([[til.lon, til.lat]]); m = v.total; t = v.tid != null ? v.tid : m / 80; dl = v.deler; }
      else { koord = [[fra.lon, fra.lat], [til.lon, til.lat]]; m = linjeLengde(koord); t = m / 80; dl = [{ l: m, k: null }]; luft = true; }
      linjer.push({ type: "Feature", properties: Object.assign(rute && !rute.direkte ? { del: "rute", farge: rf } : { del: "rute", farge: rf, stiplet: true }, liten), geometry: { type: "LineString", coordinates: koord } });
      etapper.push({ navn, s: pxRute[k], m, luft: !(rute && !rute.direkte) });
      alle = alle.concat(k > 1 ? koord.slice(1) : koord); total += m; tid += t; deler = deler.concat(dl);
    }
    const stopp = pxRute.map((x, k) => { const q = pxLL(x); return { type: "Feature", properties: Object.assign({ del: "stopp", nr: k ? String(k) : "A", farge: k ? "#1a73e8" : "#7C4DFF" }, liten), geometry: { type: "Point", coordinates: [q.lon, q.lat] } }; });
    pxBeregnet = { nokkel, linjer, stopp, etapper, alle, total, tid, deler, luft, liten };
    pxRuteGeo = linjer.concat(stopp);
    pxTegnKart();
  }
  // rutekortet for proxy-ruten: samme kort som veibeskrivelsen (minikart, tekst, høydeprofil), men fra A, med stopp i stedet for mål
  function pxRuteKort(tving) {
    pxBeregn();
    const b = pxBeregnet; if (!b) return;
    const nokkel = "px|" + b.nokkel;
    if (!tving && ruteFor === nokkel) { tegnMiniRute(); return; }
    ruteFor = nokkel;
    const tekst = ruteBoks.querySelector(".ruteTekst"), min = Math.max(1, Math.round(b.tid));
    const antall = b.etapper.length;
    ruteKortTekst = { navn: visningsnavn(pxRute[0]), tall: avstTekst(b.total) + " · ca. " + min + " min" };
    const vei = pxRute.every(x => x.type === "adresse");   // veiruten i Adresser: ingen stopptelling
    tekst.innerHTML = '<p class="ruteSum"><b>' + (vei ? "" : antall + (EN ? (antall === 1 ? " stop" : " stops") : " stopp") + " · ") + avstTekst(b.total) + "</b> · ca. " + min + (EN ? " min walk" : " min å gå") + "</p>"
      + '<p class="pxStart"><b>A</b> ' + (EN ? "Start at " : "Start ved ") + esc(visningsnavn(pxRute[0])) + "</p><ol>"
      // veiruten: bare husnummeret («Gå til nr. 14A»), veinavnet står alt i starten
      + b.etapper.map(x => "<li>" + (EN ? "Walk to " : "Gå til ") + esc(vei ? (EN ? "no. " : "nr. ") + husNr(x.s) : x.navn) + " · " + avstTekst(x.m) + (x.luft ? (EN ? " (straight line)" : " (luftlinje)") : "") + "</li>").join("") + "</ol>"
      + (b.luft ? '<p class="pxLuft">' + (EN ? "Dashed: straight line, outside the area with footpaths." : "Stiplet: luftlinje, utenfor området med gangveier.") + "</p>" : "");
    const st = b.stopp[0].geometry.coordinates, mini = b.linjer.map(l => ({ type: "Feature", properties: Object.assign(l.properties.stiplet ? { farge: l.properties.farge, stiplet: true } : { farge: l.properties.farge }, b.liten), geometry: l.geometry }))
      .concat([{ type: "Feature", properties: Object.assign({ rolle: "start", nr: "A" }, b.liten), geometry: { type: "Point", coordinates: st } }])
      .concat(b.stopp.slice(1).map(x => ({ type: "Feature", properties: Object.assign({ nr: +x.properties.nr, farge: "#1a73e8" }, b.liten), geometry: x.geometry })));
    let w = Infinity, e = -Infinity, so = Infinity, n = -Infinity;
    for (const [x, y] of b.alle) { w = Math.min(w, x); e = Math.max(e, x); so = Math.min(so, y); n = Math.max(n, y); }
    ruteData = { bbox: [[w, so], [e, n]], geo: { type: "FeatureCollection", features: mini } };
    ruteBoks.classList.remove("ga");
    if (langsEl && langsEl.parentElement === ruteBoks) langsEl.remove();
    tegnHoyde(b.alle, b.stopp.map(x => x.geometry.coordinates), 0, b.deler, true);
    sikreMiniKart();
    requestAnimationFrame(tegnMiniRute);
  }
  infoBoks.addEventListener("click", e => {
    const c = e.target.closest(".pxPkt"); if (!c) { const v = e.target.closest(".pxVis"); if (v) { e.stopPropagation(); velgFraKart(v.dataset.id); } return; }
    e.stopPropagation();
    const x = proxySteder().find(y => y.id === c.dataset.id); if (!x) return;
    infoBoks.querySelectorAll(".pxPkt .paa").forEach(b => b.classList.remove("paa")); c.lastElementChild.classList.add("paa");
    const info = infoBoks.querySelector(".pxInfo");
    if (info) info.innerHTML = "<b>" + esc(visningsnavn(x)) + "</b> · " + avstTekst(+c.dataset.d) + (EN ? " from " : " fra ") + esc(c.dataset.fra)
      // «Vis» velger stedet når det finnes i lista; steder lenger ute (bare i proxy-kartet) får avstanden fra deg i stedet
      + (kjente().some(y => y.id === x.id) ? ' <button type="button" class="pxVis" data-id="' + esc(x.id) + '">' + (EN ? "Show" : "Vis") + "</button>" : minPos ? " · " + avstTekst(avstand(minPos, { lat: x.olat ?? x.lat, lon: x.olon ?? x.lon })) + (EN ? " from you" : " fra deg") : "");
  });
  function plasserInfo() {
    if (fane === "huske") { huskKortOppdater(); return; }
    if (infoBoks.classList.contains("huskKort")) { fjernUtsnitt(); infoBoks.classList.remove("huskKort"); }
    const s = valgt ? kjente().find(x => x.id === valgt) : null;
    // Helt kart: lista (også søketreffene) kan være skjult – kortet vises likevel, som boble
    const helt = document.body.classList.contains("heltKart");
    const li = s ? [...document.querySelectorAll("#hotspots [data-id], #sokFlate [data-id], #liste [data-id]")].find(x => x.dataset.id === valgt && (x.offsetParent !== null || helt)) : null;
    const felt = s && s.type === "sti" ? stiKortFelt(s) : s && s.type !== "adresse" ? infoFelt(s) : [];
    const wiki = s ? wikiHtml(s) + lhwHtml(s) : "", km = s ? kmHtml(s) : "";
    if (!li || (ruteApen && valgt)) { infoBoks.remove(); boblePlasser(); return; }
    // faktalisten står alltid øverst, deretter Wikipedia og kulturminne
    // fullt navn som første rad, siden det kan bli kuttet i ruten
    const nb = li.querySelector("b"), navn = (nb && nb.textContent) || visningsnavn(s);
    if (navn && !felt.some(f => f[0] === "Navn")) felt.unshift(["Navn", navn]);
    const fakta = faktaHtml(felt);
    const art = s.type === "adresse" ? "adresse" : s.type === "sti" ? "sti" : "sted";
    const stjerne = huskStjerne({ id: "s:" + s.id, art, navn, info: art === "sted" ? kategoriAv(s.type) : art === "sti" && s.tags && s.tags["@hoved"] ? avstTekst(s.tags["@hoved"]) + " sti" : "", lat: s.olat != null ? s.olat : s.lat, lon: s.olon != null ? s.olon : s.lon, sted: { id: s.id, type: s.type, name: s.name, tags: s.tags, lat: s.lat, lon: s.lon, olat: s.olat, olon: s.olon } });
    if (art === "sted" && s.type !== "lhw") {
      // nytt kort: oppsettet tilpasser seg mengden informasjon
      infoBoks.innerHTML = nyttKort(s, felt, navn, stjerne) + wiki + km + proxyKart(s);
      { const k = infoBoks.querySelector(".pxKart"); if (k) { k._px = pxSiste; pxRO.observe(k); } }
    } else {
      // stjernen står rett etter navnet i Navn-raden
      const i = fakta.indexOf("</dd>");
      infoBoks.innerHTML = (i >= 0 ? fakta.slice(0, i) + " " + stjerne + fakta.slice(i) : stjerne + fakta) + wiki + km;
    }
    // i Helt kart ligger boblen rett i kortet (lista den hører til kan være skjult), ellers rett under raden i lista
    if (helt) { const k = document.getElementById("kort"); if (infoBoks.parentElement !== k) k.appendChild(infoBoks); }
    else if (infoBoks.previousElementSibling !== li) li.after(infoBoks);
    boblePlasser();
  }
  // ===== HELT KART: kortet for stedet vises som en boble ved ikonet. Boblen har alltid samme størrelse;
  // blir innholdet for stort, vises det som står øverst (sammendrag), og resten kan rulles fram (ingen utoning). Lukkes ved trykk på samme ikon
  // eller hvor som helst ellers på kartet. =====
  let bobleLL = null, bobleFor = null, bobleFast = null;
  // trykk og hold på kortet (ca. 0,35 s uten å flytte fingeren), og dra: kortet flyttes dit du vil. Vanlig sveip ruller som før.
  { let h = null;
    const slutt = () => { if (!h) return; clearTimeout(h.t); if (h.flytter) infoBoks.classList.remove("flyttes"); h = null; };
    infoBoks.addEventListener("pointerdown", e => {
      if (!infoBoks.classList.contains("boble") || e.button) return;
      const r = infoBoks.getBoundingClientRect();
      h = { x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId, flytter: false };
      h.t = setTimeout(() => { if (!h) return; h.flytter = true; infoBoks.classList.add("flyttes"); try { infoBoks.setPointerCapture(h.id); } catch (err) {} if (navigator.vibrate) try { navigator.vibrate(15); } catch (err) {} }, 350);
    });
    addEventListener("pointermove", e => {
      if (!h || e.pointerId !== h.id) return;
      if (!h.flytter) { if (Math.hypot(e.clientX - h.x, e.clientY - h.y) > 8) slutt(); return; }
      bobleFast = { id: valgt, x: e.clientX - h.dx, y: e.clientY - h.dy };
      boblePlasser();
    });
    // mens kortet flyttes, ruller verken kortet eller siden
    infoBoks.addEventListener("touchmove", e => { if (h && h.flytter) e.preventDefault(); }, { passive: false });
    addEventListener("pointerup", e => { if (h && e.pointerId === h.id) { const f = h.flytter; slutt(); if (f) { const stopp = ev => { ev.stopPropagation(); ev.preventDefault(); }; infoBoks.addEventListener("click", stopp, { capture: true, once: true }); setTimeout(() => infoBoks.removeEventListener("click", stopp, { capture: true }), 300); } } });
    addEventListener("pointercancel", e => { if (h && e.pointerId === h.id) slutt(); });
  }
  function boblePlasser() {
    const paa = document.body.classList.contains("heltKart") && valgt && infoBoks.isConnected && infoBoks.innerHTML && fane !== "huske";
    infoBoks.classList.toggle("boble", !!paa);
    if (!paa) { infoBoks.style.left = infoBoks.style.top = ""; infoBoks.classList.remove("lang"); return; }
    const s = kjente().find(x => x.id === valgt);
    const ll = bobleFor === valgt && bobleLL ? bobleLL : s ? [s.lon, s.lat] : null;
    if (!ll) return;
    const B = infoBoks.offsetWidth, H = infoBoks.offsetHeight;
    // flyttet av deg (trykk, hold og dra): kortet blir stående der du la det, til et annet sted velges
    if (bobleFast && bobleFast.id === valgt) {
      infoBoks.style.left = Math.round(Math.max(8, Math.min(bobleFast.x, innerWidth - B - 8))) + "px";
      infoBoks.style.top = Math.round(Math.max(8, Math.min(bobleFast.y, innerHeight - H - 8))) + "px";
      bobleLang(); return;
    }
    const p = kart.project(ll), r = kart.getContainer().getBoundingClientRect();
    const x = r.left + p.x, y = r.top + p.y;
    let left = x + 24; if (left + B > innerWidth - 8) left = x - 24 - B;
    left = Math.max(8, Math.min(left, innerWidth - B - 8));
    const top = Math.max(8, Math.min(y - H / 2, innerHeight - H - 8));
    infoBoks.style.left = Math.round(left) + "px"; infoBoks.style.top = Math.round(top) + "px";
    bobleLang();
  }
  const bobleLang = () => infoBoks.classList.toggle("lang", infoBoks.classList.contains("boble") && infoBoks.scrollTop + infoBoks.clientHeight < infoBoks.scrollHeight - 2);
  infoBoks.addEventListener("scroll", bobleLang, { passive: true });
  // mus: trykk, hold og dra for å rulle (fingre ruller av seg selv); et kort trykk virker som vanlig (lenker, stjerne)
  { let d = null;
    infoBoks.addEventListener("pointerdown", e => { if (!infoBoks.classList.contains("boble") || e.pointerType !== "mouse" || e.button) return; d = { y: e.clientY, top: infoBoks.scrollTop, id: e.pointerId, flyttet: false }; });
    addEventListener("pointermove", e => {
      if (!d || e.pointerId !== d.id || infoBoks.classList.contains("flyttes")) return;
      const dy = e.clientY - d.y;
      if (!d.flyttet && Math.abs(dy) < 4) return;
      if (!d.flyttet) { d.flyttet = true; infoBoks.classList.add("dras"); try { infoBoks.setPointerCapture(d.id); } catch (err) {} }
      infoBoks.scrollTop = d.top - dy;
    });
    const slipp = e => { if (!d || e.pointerId !== d.id) return; const f = d.flyttet; d = null; infoBoks.classList.remove("dras"); if (f) { const stopp = ev => { ev.stopPropagation(); ev.preventDefault(); }; infoBoks.addEventListener("click", stopp, { capture: true, once: true }); setTimeout(() => infoBoks.removeEventListener("click", stopp, true), 0); } };
    addEventListener("pointerup", slipp); addEventListener("pointercancel", slipp);
  }
  kart.on("move", () => { if (infoBoks.classList.contains("boble")) boblePlasser(); });
  addEventListener("resize", () => setTimeout(boblePlasser, 0));
  // trykk på kartet utenfor et ikon lukker boblen
  kart.on("click", e => {
    if (!document.body.classList.contains("heltKart") || !valgt || ruteVelger || fane === "adresser" || pxTreff(e.point)) return;
    let f = []; try { f = kart.queryRenderedFeatures(e.point, { layers: ["steder-ikon"].filter(l => kart.getLayer(l)) }); } catch (err) {}
    if (!f.length) velgFraKart(valgt);
  });
  function plasserAvganger() {
    const s = valgt ? kjente().find(x => x.id === valgt) : null;
    const li = s ? [...document.querySelectorAll("#hotspots [data-id], #sokFlate [data-id], #liste [data-id]")].find(x => x.dataset.id === valgt && x.offsetParent !== null) : null;
    if (!(erKollektiv(s) || erBysykkel(s)) || !li) { avgangBoks.remove(); clearInterval(avgangTimer); avgangFor = null; return; }
    if (avgangBoks.previousElementSibling !== li) li.after(avgangBoks);
    if (avgangFor === valgt) return;
    avgangFor = valgt;
    avgangBoks.innerHTML = erBysykkel(s) ? '<h3>Bysykkel</h3><p class="tom"></p>' : '<h3>Neste avganger</h3><p class="tom"></p>';
    clearInterval(avgangTimer);
    const hent = erBysykkel(s) ? hentBysykkel : hentAvganger;
    hent(s);
    avgangTimer = setInterval(() => { if (avgangFor === s.id && avgangBoks.isConnected) hent(s); else clearInterval(avgangTimer); }, 30000);
  }
  function erBysykkel(s) { return s && s.type === "bicycle_rental"; }
  const GBFS = "https://gbfs.urbansharing.com/bergenbysykkel.no/";
  let bysykkelInfo = null;
  async function hentGbfs(navn) {
    const svar = await fetch(GBFS + navn + ".json", { headers: { "Client-Identifier": "rundtmeg-app" } });
    if (!svar.ok) throw new Error(svar.status);
    return (await svar.json()).data.stations;
  }
  const klokke = t => new Date(t).toLocaleTimeString("no", { hour: "2-digit", minute: "2-digit" });
  const alder = t => { const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? "nå" : "for " + m + " min siden"; };
  function fersk(t, grense) { queueMicrotask(oppdaterFersk); return '<span class="fersk" data-t="' + t + '" data-grense="' + grense + '"></span>'; }
  function ferskFeil(el) { const f = el.querySelector(".fersk"); if (f) { f.dataset.feil = "1"; oppdaterFersk(); } }
  function solTid(dato, lat, lon, h0) {
    const rad = Math.PI / 180, d0 = Date.UTC(dato.getFullYear(), dato.getMonth(), dato.getDate(), 12) / 86400000 + 2440587.5 - 2451545;
    const n = Math.round(d0 - 0.0009 + lon / 360);
    const J = 2451545 + 0.0009 - lon / 360 + n;
    const M = (357.5291 + 0.98560028 * (J - 2451545)) % 360;
    const C = 1.9148 * Math.sin(M * rad) + 0.02 * Math.sin(2 * M * rad) + 0.0003 * Math.sin(3 * M * rad);
    const L = (M + C + 180 + 102.9372) % 360;
    const Jt = J + 0.0053 * Math.sin(M * rad) - 0.0069 * Math.sin(2 * L * rad);
    const dek = Math.asin(Math.sin(L * rad) * Math.sin(23.4397 * rad));
    const c = (Math.sin(h0 * rad) - Math.sin(lat * rad) * Math.sin(dek)) / (Math.cos(lat * rad) * Math.cos(dek));
    if (c > 1) return { alltid: "under" }; if (c < -1) return { alltid: "over" };
    const w = Math.acos(c) / rad / 360;
    const tilDato = j => new Date((j - 2440587.5) * 86400000);
    return { opp: tilDato(Jt - w), ned: tilDato(Jt + w) };
  }
  function oppdaterSol() {
    const el = document.getElementById("solInfo"), p = minPos || senter;
    if (!el || !p) return;
    const sol = solTid(new Date(), p.lat, p.lon, -0.833);
    const t = sol.alltid === "over" ? "Midnattssol" : sol.alltid === "under" ? "Mørketid" : // gul sirkel = soloppgang, svart sirkel = solnedgang
      '<span class="solIkon opp" title="Soloppgang" aria-label="Soloppgang"></span><b>' + klokke(sol.opp) + '</b> <span class="solIkon ned" title="Solnedgang" aria-label="Solnedgang"></span><b>' + klokke(sol.ned) + "</b>";
    el.innerHTML = t;
  }
  // stedsnavn for posisjonen: nærmeste adresse (innen 40 m), ellers nærmeste navngitte sted (innen 80 m), fra stedene som allerede er hentet
  function posNavn() {
    const p = minPos; if (!p) return "ukjent";
    if (!listeData || !listeData.length) return "";
    let adr = null, am = 40, sted = null, sm = 80;
    for (const q of listeData || []) {
      if (!q.name || !Number.isFinite(q.lat)) continue;
      const d = avstand(p, q);
      if (q.type === "adresse") { if (d < am) { am = d; adr = q; } }
      else if (q.type !== "sti" && d < sm) { sm = d; sted = q; }
    }
    return adr ? adr.name.split(",")[0] : sted ? "ved " + sted.name : "ukjent sted";
  }
  // stedsnavnet der du er, grått i søkefeltet: nærmeste bydel, strøk eller bygd fra Kartverkets stedsnavn (innen 1,5 km, hentes på nytt
  // når du har flyttet deg 300 m), ellers gata du står i, ellers «søk»
  const OMRADE_TYPER = /^(Bydel|Tettsteddel|Tettbebyggelse|Tettsted|By|Boligfelt|Grend|Bygd)$/i;
  let omrNavn = "", omrPos = null, omrHenter = false;
  function hentOmrNavn() {
    if (!minPos || omrHenter || (omrPos && avstand(omrPos, minPos) < 300)) return;
    const p = { lat: minPos.lat, lon: minPos.lon }; omrHenter = true;
    hentMedTid("https://ws.geonorge.no/stedsnavn/v1/punkt?nord=" + p.lat + "&ost=" + p.lon + "&koordsys=4258&radius=1500&utkoordsys=4258&treffPerSide=500", {}, 10000)
      .then(r => r.json()).then(d => {
        let best = "", bm = Infinity;
        for (const n of d.navn || []) {
          if (!OMRADE_TYPER.test(n.navneobjekttype || "")) continue;
          const sn = (n.stedsnavn || [])[0] || {}, m = +n.meterFraPunkt;
          if (sn["skrivemåte"] && m < bm) { bm = m; best = sn["skrivemåte"]; }
        }
        omrNavn = best; omrPos = p; settSokNavn();
      }).catch(() => {}).finally(() => { omrHenter = false; });
  }
  function settSokNavn() {
    const i = document.getElementById("sok"); if (!i) return;
    hentOmrNavn();
    let navn = omrNavn;
    if (!navn && minPos && listeData && listeData.length) { const a = posNavn(); if (a && !/^ved |ukjent/.test(a)) navn = a.replace(/\s+\d+\s*[A-Za-z]?$/, ""); }
    // fanen først: «Steder: Årstad» (fanene byttes med sveip, så feltet viser hvilken du er i)
    const fb = document.querySelector("#faner button.paa"), fn = fb && (fb.title || fb.getAttribute("aria-label") || "").replace(/\s*\(.*$/, "").trim();
    const t = (fn ? fn + ": " : "") + (navn || (EN ? "search" : "søk"));
    if (i.placeholder !== t) i.placeholder = t;
  }
  function oppdaterFersk() {
    settSokNavn();
    oppdaterSol();
    if (typeof oppdaterRetnInfo === "function") oppdaterRetnInfo();
    const naa = Date.now();
    document.querySelectorAll(".fersk").forEach(f => {
      const t = +f.dataset.t, gammel = naa - t > +f.dataset.grense || f.dataset.feil;
      f.textContent = "Oppdatert " + alder(t) + " (kl. " + klokke(t) + ")" + (f.dataset.feil ? " – fikk ikke hentet nye data" : gammel ? " – kan være utdatert" : "");
      f.classList.toggle("gammel", !!gammel);
    });
    document.querySelectorAll(".avgangBoks li[data-t]").forEach(li => {
      const t = +li.dataset.t, min = Math.round((t - naa) / 60000), tid = li.querySelector(".tid");
      if (tid) tid.textContent = min <= 0 ? "nå" : min < 60 ? min + " min" : klokke(t);
      if (li.dataset.gang) { const ig = min - +li.dataset.gang; li.classList.toggle("rekkerIkke", ig < 0); }
      if (t < naa - 60000) li.remove();
    });
    const pf = document.getElementById("posFersk"), sf = document.getElementById("stedFersk");
    if (pf && testPos) { pf.textContent = posNavn() + " (flyttet)"; pf.classList.remove("gammel"); }
    else if (pf && posTid) { pf.textContent = posNavn() + " (kl. " + klokke(posTid) + ")"; pf.classList.toggle("gammel", naa - posTid > 120000); }
    if (sf && stederTid) sf.textContent = "Steder " + klokke(stederTid);
    const nv = document.getElementById("nettVarsel"); if (nv) nv.hidden = navigator.onLine !== false;
  }
  setInterval(oppdaterFersk, 15000);
  // ---- Statuslys: grønt når alt virker, rødt når noe ikke virker. Trykk for å vise detaljene på linjen under menyen. ----
  const statusKnapp = document.getElementById("statusKnapp");
  // mobil: status ligger i menyen; en husket «åpen statuslinje» fra eldre versjoner skal ikke lenger vises øverst
  try { localStorage.removeItem("rundt-meg-status-apen"); } catch (e) {}
  statusKnapp.addEventListener("click", () => {
    const apen = document.body.classList.toggle("statusApen");
    statusKnapp.classList.toggle("paa", apen); statusKnapp.setAttribute("aria-expanded", String(apen));
    try { localStorage.setItem("rundt-meg-status-apen", apen ? "1" : "0"); } catch (e) {}
  });
  function nettFeilVis() { oppdaterStatusLys(); }
  setInterval(() => { try { oppdaterStatusLys(); } catch (e) {} }, 15000);
  function oppdaterStatusLys() {
    const feil = [];
    if (navigator.onLine === false) feil.push(EN ? "no connection" : "ingen nett");
    const pf = document.getElementById("posFersk");
    if (pf && pf.classList.contains("gammel")) feil.push((EN ? "location: " : "posisjon: ") + pf.textContent);
    const rv = document.getElementById("radVarsel");
    if (rv && !rv.hidden && rv.textContent.trim()) feil.push((EN ? "places: " : "steder: ") + rv.textContent);
    if (/Klarte ikke|Fikk ikke|ikke tillatt|blokkert|Could not|not allowed|blocked/i.test(status.textContent)) feil.push(status.textContent.trim());
    // tilkoblingsfeil (tjenester som ikke svarer) får egen rød brikke i statusmenyen
    const nf = nettFeilListe();
    for (const x of nf) feil.push(x);
    for (const x of appFeilListe()) feil.push(x);
    const fi = document.getElementById("feilInfo");
    // skriv bare når teksten faktisk endres: hver skriving utløser observatøren under, som ellers kaller denne igjen i det uendelige
    // tilkoblingsproblemer står i loggen i status; brikken vises ikke lenger
    if (fi) { if (!fi.hidden) fi.hidden = true; const t = nf.length ? (EN ? "Connection problem – " : "Problem med tilkoblingen – ") + nf.join(" · ") : ""; if (fi.firstChild.textContent !== t) fi.firstChild.textContent = t; }
    statusKnapp.classList.toggle("feil", feil.length > 0);
    const tittel = "Status";
    if (statusKnapp.title !== tittel) statusKnapp.title = tittel;
  }
  new MutationObserver(() => requestAnimationFrame(oppdaterStatusLys)).observe(document.getElementById("ferskRad"), { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "hidden"] });
  new MutationObserver(() => requestAnimationFrame(oppdaterStatusLys)).observe(status, { subtree: true, childList: true, characterData: true });
  addEventListener("online", oppdaterStatusLys); addEventListener("offline", oppdaterStatusLys);
  // loggen: søkeradius / kartramme når den endres, og nett av/på
  { const ri = document.getElementById("radInfo"); let sist = "";
    const lr = () => { const t = (ri.textContent || "").replace(/\s+/g, " ").trim(); if (t && t !== sist) { sist = t; logg("Radius " + t.replace(" / ", ", ramme ")); } };
    if (ri) { new MutationObserver(lr).observe(ri, { subtree: true, childList: true, characterData: true }); lr(); } }
  addEventListener("online", () => logg("Nett: tilkoblet")); addEventListener("offline", () => logg("Nett: frakoblet", true));
  oppdaterStatusLys();
  addEventListener("online", oppdaterFersk); addEventListener("offline", oppdaterFersk);
  async function hentBysykkel(s) {
    const tur = ++avgangTur;
    try {
      if (!bysykkelInfo) bysykkelInfo = await hentGbfs("station_information");
      // ekte posisjon (steder utenfor kartet er flyttet inn til kanten i lista/kartet)
      const pos = { lat: s.olat != null ? s.olat : s.lat, lon: s.olon != null ? s.olon : s.lon };
      let best = null, bestD = Infinity;
      for (const st of bysykkelInfo) { const d = avstandPresis(pos, { lat: st.lat, lon: st.lon }); if (d < bestD) { bestD = d; best = st; } }
      // samme navn eller stasjonsnummer teller også om punktene ligger litt fra hverandre
      const nk = t => String(t || "").toLowerCase().replace(/[^a-zæøå0-9]/g, "");
      const tg = s.tags || {};
      const navnLik = bysykkelInfo.find(st => (s.name && nk(st.name) === nk(s.name)) || (tg.ref && String(st.station_id) === String(tg.ref)) || (tg.ref && nk(st.name).startsWith(nk(tg.ref))));
      if (navnLik && avstandPresis(pos, { lat: navnLik.lat, lon: navnLik.lon }) < 500) { best = navnLik; bestD = 0; }
      if (!best || bestD > 80) { if (tur === avgangTur) avgangBoks.innerHTML = '<h3>Bysykkel</h3><p class="tom">Dette er ikke en Bergen Bysykkel-stasjon.</p>'; return; }
      const status = await hentGbfs("station_status");
      if (tur !== avgangTur || avgangFor !== s.id) return;
      const st = status.find(x => x.station_id === best.station_id) || {};
      const sykler = st.num_bikes_available ?? "?", laser = st.num_docks_available ?? "?";
      const apen = st.is_renting !== false && st.is_installed !== false;
      avgangBoks.innerHTML = "<h3>" + esc(best.name) + "</h3>" + fersk(Date.now(), 90000)
        + (apen ? '<ul><li><span class="linje" style="background:#137a45">' + sykler + '</span><span class="mot" style="visibility:visible">ledige sykler</span></li><li><span class="linje" style="background:#5f6368">' + laser + '</span><span class="mot" style="visibility:visible">ledige låser</span></li></ul>' : '<p class="tom">Stasjonen er stengt nå.</p>');
    } catch (e) {
      if (tur !== avgangTur) return;
      if (!avgangBoks.querySelector("ul")) avgangBoks.innerHTML = '<h3>Bysykkel</h3><p class="tom">Fikk ikke hentet data fra Bergen Bysykkel.</p>'; else ferskFeil(avgangBoks);
    }
  }
  async function hentAvganger(s) {
    const tur = ++avgangTur;
    const q = "{ nearest(latitude: " + (s.olat != null ? s.olat : s.lat) + ", longitude: " + (s.olon != null ? s.olon : s.lon) + ", maximumDistance: 500, filterByPlaceTypes: [stopPlace], filterByInUse: true, first: 6) { edges { node { distance place { ... on StopPlace { id name quays { id } situations { id summary { value language } description { value language } } estimatedCalls(numberOfDepartures: 12, timeRange: 172800) { forBoarding situations { id summary { value language } description { value language } } realtime aimedDepartureTime expectedDepartureTime cancellation destinationDisplay { frontText } serviceJourney { id line { publicCode transportMode } } } } } } } } }";
    try {
      const svar = await fetch("https://api.entur.io/journey-planner/v3/graphql", { method: "POST", headers: { "Content-Type": "application/json", "ET-Client-Name": "rundtmeg-app" }, body: JSON.stringify({ query: q }) });
      if (!svar.ok) throw new Error(svar.status);
      let data = await svar.json();
      const SIT = "situations { id summary { value language } description { value language } } ";
      for (const variant of [q.split(SIT).join(""), q.split(SIT).join("").replace(" filterByInUse: true,", ""), q.split(SIT).join("").replace(" filterByInUse: true,", "").replace("{ forBoarding ", "{ ")]) {
        if (!(data && data.errors && !(data.data && data.data.nearest))) break;
        const svar2 = await fetch("https://api.entur.io/journey-planner/v3/graphql", { method: "POST", headers: { "Content-Type": "application/json", "ET-Client-Name": "rundtmeg-app" }, body: JSON.stringify({ query: variant }) });
        if (svar2.ok) data = await svar2.json();
      }
      if (tur !== avgangTur || avgangFor !== s.id) return;
      const kanter = (data && data.data && data.data.nearest && data.data.nearest.edges || []).map(e => e.node).filter(n => n && n.place && n.place.name);
      const harAvg = n => (n.place.estimatedCalls || []).some(c => !c.cancellation);
      const norm = t => String(t || "").toLowerCase().normalize("NFKD").replace(/[^a-zæøå0-9]/g, "").replace(/(.)\1+/g, "$1");
      const likt = kanter.filter(n => norm(n.place.name) === norm(s.name));
      const navnTreff = likt.find(harAvg) || kanter.filter(n => n.distance <= 75).find(harAvg) || likt[0];
      const forste = navnTreff || kanter[0];
      const sted = forste && forste.place;
      if (!sted) { avgangBoks.innerHTML = '<h3>Neste avganger</h3><p class="tom">Fant ikke stoppestedet hos Entur.</p>'; return; }
      const naa = Date.now();
      let gangMin = null, gangM = null;
      if (minPos) { const til = { lat: s.olat != null ? s.olat : s.lat, lon: s.olon != null ? s.olon : s.lon }; const r = finnRute(minPos, til); if (r) { const ls = lagSteg(r, minPos, til, ""); gangM = ls.total; gangMin = Math.max(1, Math.round(ls.tid)); } }
      const kall = (sted.estimatedCalls || []).filter(c => !c.cancellation && c.forBoarding !== false).slice(0, 8);
      const tidTekst = t => { const min = Math.round((t - naa) / 60000); return min <= 0 ? "nå" : min < 60 ? min + " min" : t.toLocaleTimeString("no", { hour: "2-digit", minute: "2-digit" }); };
      const tekstAv = liste => { const l = liste || []; const v = l.find(x => /^(no|nb|nob|nor)$/i.test(x.language || "")) || l.find(x => !x.language) || l[0]; return v ? String(v.value || "").trim() : ""; };
      const meldinger = new Map();
      const leggMelding = m => { if (!m) return; const sum = tekstAv(m.summary), bes = tekstAv(m.description); if (!sum && !bes) return; const k = m.id || sum + bes; if (!meldinger.has(k)) meldinger.set(k, { sum, bes }); return k; };
      (sted.situations || []).forEach(leggMelding);
      const avg = kall.map(c => ({ varsel: (c.situations || []).map(leggMelding).filter(Boolean).length > 0, c, t: new Date(c.expectedDepartureTime || c.aimedDepartureTime), linje: c.serviceJourney && c.serviceJourney.line || {}, mot: c.destinationDisplay && c.destinationDisplay.frontText || "" }));
      const sammen = new Map();
      for (const a of avg) { const id = a.c.serviceJourney && a.c.serviceJourney.id; if (!id) continue; const f = sammen.get(id); if (f) { if (a.mot && a.mot !== f.mot && !f.ogsa.includes(a.mot)) f.ogsa.push(a.mot); f.varsel = f.varsel || a.varsel; a.skjul = true; } else { a.ogsa = []; sammen.set(id, a); } }
      const rader = avg.filter(a => !a.skjul).map(a => {
        const farge = MODUS_FARGE[a.linje.transportMode] || "#1a73e8";
        const sann = c => c.realtime ? ' sanntid" title="Sanntid' : '" title="Rutetid';
        const igjen = gangMin == null ? null : Math.round((a.t - naa) / 60000) - gangMin;
        const gaa = "";
        return '<li data-t="' + a.t.getTime() + '"' + (gangMin != null ? ' data-gang="' + gangMin + '"' : "") + (igjen != null && igjen < 0 ? ' class="rekkerIkke"' : "") + '><span class="linje" style="background:' + farge + '">' + esc(a.linje.publicCode || "–") + '</span><span class="mot"><span class="dest">' + esc(a.mot) + '</span>' + (a.ogsa && a.ogsa.length ? " (" + a.ogsa.map(esc).join(", ") + ")" : "") + (a.varsel ? ' <span class="varsel" title="Avviksmelding">!</span>' : "") + '</span>' + gaa + '<span class="tid' + sann(a.c) + '">' + tidTekst(a.t) + "</span></li>";
      }).join("");
      const info = "Entur-stopp " + esc(sted.id) + " · " + Math.round(forste.distance) + " m fra punktet · " + (sted.quays ? sted.quays.length : "?") + " plattformer"
        + (navnTreff ? "" : " · «" + esc(s.name || "") + "» fantes ikke hos Entur, bruker nærmeste")
        + " · nær: " + kanter.map(n => esc(n.place.name) + " (" + Math.round(n.distance) + " m)").join(", ");
      const avvik = [...meldinger.values()].slice(0, 4).map(m => '<div class="avvik"><b>' + esc(m.sum || m.bes) + "</b>" + (m.sum && m.bes && m.bes !== m.sum ? "<span>" + esc(m.bes) + "</span>" : "") + "</div>").join("");
      avgangBoks.innerHTML = "<h3>" + esc(sted.name) + "</h3>" + fersk(Date.now(), 90000) + (gangMin != null ? '<p class="gangtid">Ca. ' + gangMin + " min å gå hit (" + Math.round(gangM) + " m)</p>" : "") + avvik + (rader ? "<ul>" + rader + "</ul>" : '<p class="tom">Ingen avganger funnet.</p>')
        + '<p class="feilsok">' + info + "</p>";
    } catch (e) {
      if (tur !== avgangTur) return;
      if (!avgangBoks.querySelector("ul")) avgangBoks.innerHTML = '<h3>Neste avganger</h3><p class="tom">Fikk ikke hentet sanntid fra Entur.</p>'; else ferskFeil(avgangBoks);
    }
  }
  let ventKjor = null;
  // kartUnder: hvor mye av kartets venstre side som ligger under lista (0 når kartet har sin egen halvdel eller fyller skjermen)
  function kartV() { return kart.getPadding().left || 0; }
  // det som ruller lista: stående er det lista selv (#kort), ellers hele siden. Brukes også av menyen og hotspots (egne skript), derfor på window
  // stående: lista ruller i sin egen boks – unntatt når begge listene er oppe (enSide), da ruller hele siden
  window.listeRuller = () => { const B = document.body.classList; return (B.contains("staaende") && !B.contains("enSide")) || (B.contains("kartUnder") && !B.contains("listeLiten")) ? document.getElementById("kort") : document.scrollingElement; };
  // stående: hvor mye av kartets nederste del som ligger under lista-arket
  function kartB() { return kart.getPadding().bottom || 0; }
  // det synlige kartet (uten delen under lista), i flat visning
  function synligeGrenser() {
    const c = kart.getCanvas(), a = kart.unproject([kartV(), 0]), b = kart.unproject([c.clientWidth, c.clientHeight - kartB()]);
    return new maplibregl.LngLatBounds([Math.min(a.lng, b.lng), Math.min(a.lat, b.lat)], [Math.max(a.lng, b.lng), Math.max(a.lat, b.lat)]);
  }
  (() => {
    const kortEl = document.getElementById("kort"), hoyreEl = document.getElementById("hoyre"), B = document.body.classList;
    let vent = 0;
    // stående: lista ruller i sin egen boks; body.listeRullet gjør stripen øverst til en myk uttoning (skrives bare når det endres)
    kortEl.addEventListener("scroll", () => { const r = kortEl.scrollTop > 0; if (B.contains("listeRullet") !== r) B.toggle("listeRullet", r); }, { passive: true });
    // stående: lista er et ark med tre stopp – lav (bare søkefeltet), halv og høy. arkH = arkets høyde; kartet er det over.
    let stopp = "halv", draH = null;
    // raden med søkefeltet (den flyttes rundt av menyen; finnes ved søkefeltet)
    // raden arket dras i: søkefeltets rad, eller leserens topplinje når en artikkel er åpen
    const sokRad = () => { if (B.contains("leserApen")) { const l = document.querySelector("#leser .leserTopp"); if (l) return l; } const i = document.getElementById("sok"); return (i && i.closest("h2, #topp")) || document.getElementById("topp"); };
    // lav: arket slutter like under søkefeltet (raden med søkefeltet kan også ha overskriften under seg)
    const lavH = () => { const r = document.getElementById("sokBar") || sokRad(); if (!r) return 80; const k = kortEl.getBoundingClientRect(), b = r.getBoundingClientRect(); const sab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sab")) || 0; return Math.round(Math.max(56, b.bottom - k.top + kortEl.scrollTop + 6 + sab)); };
    const arkHFor = st => st === "lav" ? lavH() : st === "hoy" ? Math.round(innerHeight * 0.9) : Math.round(innerHeight * 0.5);
    const arkH = () => draH != null ? draH : arkHFor(stopp);
    const settKartH = () => {
      const h = arkH(), t = (innerHeight - h) + "px", a = h + "px";
      if (document.body.style.getPropertyValue("--kartH") !== t) document.body.style.setProperty("--kartH", t);
      if (document.body.style.getPropertyValue("--arkH") !== a) document.body.style.setProperty("--arkH", a);
      if (B.contains("arkLav") !== (stopp === "lav" && draH == null)) B.toggle("arkLav", stopp === "lav" && draH == null);
    };
    const tilStopp = st => { stopp = st; draH = null; kortEl.classList.add("arkGlir"); settKartH(); setTimeout(() => kortEl.classList.remove("arkGlir"), 300); if (st === "lav") kortEl.scrollTop = 0; planlegg(); };
    window.arkStopp = tilStopp; window.arkStoppNaa = () => draH != null ? "dras" : stopp;
    // dra eller sveip i søkefeltets rad: arket følger fingeren; slippes det, går det til nærmeste stopp – eller videre i retningen ved et raskt sveip
    let sistDrag = 0;
    // arket flyttes opp og ned BARE ved å dra i menylinja (søkefeltets rad). Et drag i lista eller på kartet ruller lista, aldri arket.
    // Fingeren (touch) og musa følges hver for seg.
    { let st0 = null, modus = null;
      const iTopp = (t, y) => { const r = sokRad(), k = kortEl.getBoundingClientRect(); return !!(r && r.contains(t)) || y - k.top <= 28; };
      const egenRull = t => { const m = t && t.closest && t.closest("#menyListe"); return m && m.scrollHeight > m.clientHeight + 2 ? m : null; };
      const start = (x, y, t, id) => {
        stoppGlid();
        if (t && t.closest && t.closest("#kameraVis")) { st0 = null; return; }   // Nært 3D har egne drag
        // på kartet (når det står låst): et loddrett drag ruller lista, akkurat som på lista
        const paaKart = !!(t && t.closest && t.closest("#hoyre"));
        if (paaKart && (typeof fri !== "undefined" && fri)) { st0 = null; return; }
        // utenom arket (liggende, og én side i stående) er det bare draget på kartet som håndteres her: det ruller lista, som musehjulet
        const ark = B.contains("staaende") && !B.contains("enSide");
        if (!ark && (!paaKart || B.contains("listeLiten") || B.contains("heltKart"))) { st0 = null; return; }
        const iMeny = !!(t && t.closest && t.closest("#menyListe"));   // i den åpne menyen ruller menyen (den er ikke søkefeltets rad)
        const ruller = ark ? kortEl : (window.listeRuller ? window.listeRuller() : kortEl);
        st0 = { x, y, h: arkH(), id, topp: ark && !paaKart && !iMeny && iTopp(t, y), kart: paaKart, rull: paaKart ? null : egenRull(t), sistY: y, sistT: performance.now(), v: 0, ruller, s0: ruller.scrollTop }; modus = null;
      };
      const flytt = (x, y, touch) => {
        if (!st0) return false;
        const dy = y - st0.y;
        if (!modus) {
          if (Math.abs(dy) < (touch ? 4 : 8) || Math.abs(dy) < Math.abs(x - st0.x)) return false;
          modus = st0.topp ? "ark" : "rull";
          if (modus === "ark") {
            B.add("arkDras"); try { getSelection().removeAllRanges(); } catch (err) {}
            // et drag i søkefeltets rad er ikke et trykk i søkefeltet: menyen og tastaturet lukkes
            if (B.contains("menyApen") && window.lukkMenyNaa) window.lukkMenyNaa(); else { const i = document.getElementById("sok"); if (document.activeElement === i) i.blur(); }
          }
        }
        const naa = performance.now(), vNy = (y - st0.sistY) / Math.max(1, naa - st0.sistT); st0.v = st0.v ? st0.v * .3 + vNy * .7 : vNy; st0.sistY = y; st0.sistT = naa;
        if (modus === "rull") { if ((!touch || st0.kart) && !st0.rull) st0.ruller.scrollTop = st0.s0 - dy; return !touch || st0.kart; }   // musa (og drag på kartet) ruller lista
        draH = Math.max(arkHFor("lav"), Math.min(arkHFor("hoy"), st0.h - dy)); settKartH();
        return true;
      };
      // fart etter at fingeren slippes (som lista selv): lista glir videre og bremser jevnt ned
      let glid = 0;
      const stoppGlid = () => { cancelAnimationFrame(glid); glid = 0; };
      const gli = (el, v) => {
        stoppGlid(); if (Math.abs(v) < .05) return;
        let sist = performance.now();
        const steg = naa => { const dt = Math.min(40, naa - sist); sist = naa; v *= Math.exp(-dt / 325); const for_ = el.scrollTop; el.scrollTop -= v * dt; if (Math.abs(v) < .02 || el.scrollTop === for_) { glid = 0; return; } glid = requestAnimationFrame(steg); };
        glid = requestAnimationFrame(steg);
      };
      const slipp = () => {
        if (!st0) return;
        const v = st0.v || 0, varArk = modus === "ark", varDrag = !!modus, s = st0;
        // sluppet etter en pause (fingeren står stille før den slippes): ingen glid
        const stille = performance.now() - s.sistT > 80;
        st0 = null; modus = null; B.remove("arkDras");
        if (varDrag) sistDrag = Date.now();
        if (varDrag && !varArk && !s.rull && (s.kart || s.id !== "touch") && !stille) gli(s.ruller, v);
        if (!varArk) return;
        const rekke = ["lav", "halv", "hoy"], h = draH, naer = rekke.reduce((a, b) => Math.abs(arkHFor(b) - h) < Math.abs(arkHFor(a) - h) ? b : a);
        let ny = naer;
        if (v > 0.5) ny = rekke.slice().reverse().find(x => arkHFor(x) < h - 4) || "lav";
        else if (v < -0.5) ny = rekke.find(x => arkHFor(x) > h + 4) || "hoy";
        tilStopp(ny);
      };
      // kartet fanges før kartets egne håndterere (som kan stoppe hendelsen)
      for (const [el, fang] of [[kortEl, false], [hoyreEl, true]]) {
        el.addEventListener("touchstart", e => { if (e.touches.length !== 1) { st0 = null; return; } const t = e.touches[0]; start(t.clientX, t.clientY, e.target, "touch"); }, { passive: true, capture: fang });
        el.addEventListener("touchmove", e => { if (!st0 || st0.id !== "touch" || e.touches.length !== 1) return; const t = e.touches[0]; if (flytt(t.clientX, t.clientY, true) && e.cancelable) e.preventDefault(); }, { passive: false, capture: fang });
        el.addEventListener("touchend", () => { if (st0 && st0.id === "touch") slipp(); }, { capture: fang });
        el.addEventListener("touchcancel", () => { if (st0 && st0.id === "touch") slipp(); }, { capture: fang });
        el.addEventListener("pointerdown", e => { if (e.pointerType === "touch" || e.button > 0) return; start(e.clientX, e.clientY, e.target, e.pointerId); }, { capture: fang });
      }
      // styreplate/rullehjul over kartet (stående og liggende, kartet låst): ruller lista, som et drag på kartet. Knipe (ctrl) røres ikke.
      hoyreEl.addEventListener("wheel", e => {
        if (e.ctrlKey || (typeof fri !== "undefined" && fri) || B.contains("listeLiten") || B.contains("heltKart")) return;
        if (e.target && e.target.closest && e.target.closest("#kameraVis")) return;
        const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
        if (!d) return;
        // musehjul (store hakk) glir mykt som over lista; styreplata (små steg) følges direkte
        stoppGlid();
        const r = window.listeRuller ? window.listeRuller() : kortEl;
        if (r) { if (Math.abs(d) >= 40 && e.deltaMode === 0 && Number.isInteger(e.deltaY)) r.scrollBy({ top: d, behavior: "smooth" }); else r.scrollTop += d; }
        e.preventDefault(); e.stopPropagation();
      }, { passive: false, capture: true });
      // klikket etter et drag på kartet skal heller ikke velge noe
      hoyreEl.addEventListener("click", e => { if (Date.now() - sistDrag < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
      // musa følges på hele vinduet (pekeren kan gå utenfor det lave arket før draget er i gang)
      addEventListener("pointermove", e => { if (!st0 || st0.id !== e.pointerId) return; if (flytt(e.clientX, e.clientY, false)) e.preventDefault(); });
      addEventListener("pointerup", e => { if (st0 && st0.id === e.pointerId) slipp(); });
      addEventListener("pointercancel", e => { if (st0 && st0.id === e.pointerId) slipp(); });
      // klikket etter et drag skal ikke velge noe, åpne menyen eller trykke på en knapp
      kortEl.addEventListener("click", e => { if (Date.now() - sistDrag < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
      document.getElementById("sok").addEventListener("focus", () => { if (stopp === "lav" && B.contains("staaende") && Date.now() - sistDrag > 1000) tilStopp("halv"); });
    }
    const sjekk = () => {
      vent = 0;
      const ute = B.contains("heltKart") || B.contains("bildeFull") || B.contains("guideFull") || B.contains("panel");   // leseren ligger i arket i stående, som lista
      const staa = !ute && innerHeight > innerWidth;
      if (B.contains("staaende") !== staa) { B.toggle("staaende", staa); if (staa && B.contains("leserApen") && stopp !== "hoy") tilStopp("hoy"); }   // en åpen artikkel leses i helt opptrukket ark
      if (staa) settKartH();
      const r = kortEl.getBoundingClientRect(), V = !staa && !ute && !B.contains("listeLiten") && r.width > 50 && r.right < innerWidth - 50 && getComputedStyle(hoyreEl).display !== "none" ? Math.round(r.right) : 0;
      const Bn = staa ? (draH != null ? Math.round(arkHFor(stopp)) : Math.round(arkH())) : 0;
      if (B.contains("kartUnder") !== V > 0) B.toggle("kartUnder", V > 0);
      const t = V + "px"; if (hoyreEl.style.getPropertyValue("--kartV") !== t) hoyreEl.style.setProperty("--kartV", t);
      const tb = Bn + "px"; if (hoyreEl.style.getPropertyValue("--kartB") !== tb) hoyreEl.style.setProperty("--kartB", tb);
      if (kartV() !== V || kartB() !== Bn) { kart.resize(); kart.setPadding({ top: 0, right: 0, bottom: Bn, left: V }); if (typeof tilpassIgjen === "function") tilpassIgjen(); }
    };
    const planlegg = () => { if (!vent) vent = requestAnimationFrame(sjekk); };
    new ResizeObserver(planlegg).observe(kortEl);
    new MutationObserver(planlegg).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    // når skjermen snus: stående/liggende settes med en gang (i samme bilde), ikke i neste – ellers vises ett bilde med feil oppsett
    // (lista som halv bredde i stående, med søkefeltet skjøvet ned)
    addEventListener("resize", () => { if (vent) { cancelAnimationFrame(vent); vent = 0; } sjekk(); });
    planlegg();
  })();
  function lasTilBoks(bounds, flytt) {
    boks = bounds;
    // Vipp kart styrer utsnittet selv når det er i gang; rammen settes på igjen når det slås av
    if (vippPaa && vippZoom != null) return;
    const kjor = () => {
      const rect = document.getElementById("kart").getBoundingClientRect();
      // kartet er skjult (høyre meny som ikke er åpnet, kartet lukket): vent til det får størrelse i stedet for å sjekke hvert skjermbilde.
      // Bare den siste ventende tilpasningen kjøres.
      if (rect.width < 20 || rect.height < 20) { if (!ventKjor) kart.once("resize", () => { const f = ventKjor; ventKjor = null; if (f) f(); }); ventKjor = kjor; return; }
      kart.resize();
      // vinkel og dreiing (Vipp kart) tas av mens rammen regnes, og settes på igjen etterpå
      const p0 = kart.getPitch(), b0 = kart.getBearing();
      if (p0 || b0) kart.jumpTo({ pitch: 0, bearing: 0 });
      try { kjorFlat(); } finally { if (p0 || b0) kart.jumpTo({ pitch: p0, bearing: b0 }); }
    };
    const kjorFlat = () => {
      // fritt kart (Lagret, terrengrute, hotspots): ny størrelse låser ikke kartet til rammen
      if (flytt && !fri) {
        kart.setMinZoom(0); kart.setMaxZoom(22);
        kart.fitBounds([[bounds.w, bounds.s], [bounds.e, bounds.n]], { padding: 0, animate: false, maxZoom: 22 });
        const z = kart.getZoom();
        kart.setMinZoom(z); kart.setMaxZoom(z);
      }
      const c = kart.getCanvas();
      const V = kartV(), bw = c.clientWidth, bh = c.clientHeight - kartB(), inn = 1.5;
      const nv = kart.unproject([V + inn, inn]), so = kart.unproject([bw - inn, bh - inn]);
      const src = kart.getSource("boks");
      // rammen følger kartets avrundede hjørner (12 px): buer i skjermkoordinater, gjort om til kartkoordinater
      const RH = 12, ring = [];
      for (const [cx, cy, a0] of [[V + RH, RH, 180], [bw - RH, RH, 270], [bw - RH, bh - RH, 0], [V + RH, bh - RH, 90]])
        for (let g = 0; g <= 90; g += 15) { const v = (a0 + g) * Math.PI / 180, q = kart.unproject([cx + (RH - inn) * Math.cos(v), cy + (RH - inn) * Math.sin(v)]); ring.push([q.lng, q.lat]); }
      ring.push(ring[0]);
      if (src) src.setData({ type: "FeatureCollection", features: [{ type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [ring] } }] });
      // fritt kart (Lagret): zoom og flytting endrer bare visningen, ikke hva som telles «innen 100 m»
      // stående: hva som er «på kartet» regnes med arket i halv høyde, så antallet ikke endrer seg når arket dras opp eller ned
      const arkFast = document.body.classList.contains("staaende") && window.arkStoppNaa && window.arkStoppNaa() !== "halv";
      if (boksRadius === HALF && minPos && !fri && !arkFast) {
        const midt = kart.getCenter();
        const cos = Math.cos(midt.lat * Math.PI / 180);
        const ny = { x: Math.abs(so.lng - nv.lng) / 2 * 111320 * cos, y: Math.abs(nv.lat - so.lat) / 2 * 111320 };
        if (Math.abs(ny.x - halv.x) > 0.5 || Math.abs(ny.y - halv.y) > 0.5) { halv = ny; klassifiserPaNytt(); }
      }
      oppdaterSteder();
    };
    if (kartLastet || kart.isStyleLoaded()) kjor(); else kart.once("load", kjor);
  }
  let tilpassTimer = 0;
  // ny størrelse (snudd telefon, fullskjerm): kartet tilpasses rammen igjen. Flere signaler samme øyeblikk (resize + ResizeObserver) gir
  // én tilpasning, og den venter to skjermbilder, så nettleseren først rekker å vise den nye skjermen.
  let tilpassVent = 0;
  function tilpassIgjen() {
    if (!boks) return;
    if (tilpassVent) return;
    tilpassVent = requestAnimationFrame(() => requestAnimationFrame(() => {
      tilpassVent = 0;
      if (!boks) return;
      lasTilBoks(boks, true);
      // ny sjekk etter 350 ms (telefonen kan endre størrelsen i flere steg), men kartet tilpasses bare igjen hvis størrelsen faktisk er endret:
      // en tilpasning regner om rammen, hva som er «på kartet», lista og ikonene, og opptar telefonen (jeg-ikonet står stille så lenge)
      const str = () => { const c = kart.getCanvas(); return c.clientWidth + "x" + c.clientHeight; }, storrelse = str();
      clearTimeout(tilpassTimer);
      tilpassTimer = setTimeout(() => { if (boks && str() !== storrelse) lasTilBoks(boks, true); }, 350);
    }));
  }
  new ResizeObserver(tilpassIgjen).observe(document.getElementById("hoyre"));
  window.addEventListener("resize", tilpassIgjen);
  document.addEventListener("fullscreenchange", tilpassIgjen);
  document.addEventListener("webkitfullscreenchange", tilpassIgjen);
  let halv = { x: HALF, y: HALF };
  let boksRadius = HALF;
  function klassifiserPaNytt() {
    if (sokAktiv || !senter || !stederNaa.length) return;
    stederNaa = stederNaa.map(s => {
      if (s.olat == null) return s;
      const kant = tilKant(senter, { lat: s.olat, lon: s.olon }, halv);
      return Object.assign({}, s, { lat: kant.lat, lon: kant.lon, outside: kant.outside });
    });
    oppdaterSteder();
    visListe(stederNaa);
  }
  function tegnBoks(pos, flytt, radius) {
    radius = radius || guideR || (sokAktiv && katR) || 0;
    boksRadius = radius || HALF;
    // kartet vises når det har et sted å stå, og stedet huskes til neste oppstart
    document.body.classList.remove("utenPos");
    // bare ekte posisjoner huskes (ikke test-flytting), så neste oppstart kan gå tilbake dit
    if (!testPos) try { localStorage.setItem("rundt-meg-sist-pos-2", JSON.stringify({ lat: +pos.lat.toFixed(5), lon: +pos.lon.toFixed(5) })); } catch (e) {}
    if (typeof linjalNullstill === "function") linjalNullstill();
    minPos = pos;
    const { dLat, dLon } = meterTilGrader(pos.lat, radius || HALF);
    lasTilBoks({ w: pos.lon - dLon, s: pos.lat - dLat, e: pos.lon + dLon, n: pos.lat + dLat }, flytt);
    oppdaterMeg();
  }
  function lesTags(el) {
    const t = {};
    if (el._tags !== undefined) { if (el._tags) Object.assign(t, el._tags); }
    else for (const barn of el.children) if (barn.tagName === "tag") t[barn.getAttribute("k")] = barn.getAttribute("v");
    const ts = el.getAttribute("timestamp");
    if (ts && Object.keys(t).length) t["@endret"] = ts.slice(0, 10);
    return t;
  }
  const NATUR_SMAA = /^(rock|stone|cape)$/;
  const NATUR_OK = /^(peak|hill|spring|waterfall|cave_entrance|rock|stone|beach|cape|saddle|arch|scree)$/;
  function typeAv(t) {
    if (t.man_made === "lighthouse") return "mm:lighthouse";
    if (t.man_made === "cairn") return "mm:cairn";
    if (t["piste:type"] === "nordic" && (t.name || t["piste:name"])) return "piste:nordic";
    if (t.man_made === "water_well") return "mm:water_well";
    if (t.place === "square" && t.name) return "pl:square";
    if (t.landuse === "allotments") return "lu:allotments";
    if (t.landuse === "cemetery" && !t.amenity) return "grave_yard";
    if (t.mountain_pass === "yes" && !t.natural) return "natural:saddle";
    if (t.man_made === "tower" && t["tower:type"] === "observation") return "mm:observation_tower";
    if (t.amenity === "parking_space" && (t.parking_space === "disabled" || +t["capacity:disabled"] > 0)) return "tr:disabled_parking";
    if (t.railway === "subway_entrance" || (t.railway === "station" && t.station === "subway")) return "tr:subway";
    if (t.aerialway === "station") return "tr:aerialway_station";
    if (t.amenity === "vending_machine" && /(^|;)\s*(public_transport_tickets|tickets|fares)\b/.test(t.vending || "")) return "tr:ticket_machine";
    if (t.amenity === "vending_machine" && /(^|;)\s*parking_tickets\b/.test(t.vending || "")) return "tr:parking_machine";
    const nokkel = ["amenity", "shop", "tourism", "leisure", "historic"].find(k => t[k] && t[k] !== "yes" && t[k] !== "no");
    if (nokkel) { const v = t[nokkel]; if (!(v in TYPE_NOKKEL)) TYPE_NOKKEL[v] = nokkel; return v; }
    if (t.office) return "office:" + t.office;
    if (t.craft) return "craft:" + t.craft;
    if (t.healthcare) return "healthcare:" + t.healthcare;
    if (t.highway === "bus_stop") return "bus_stop";
    if (t.railway === "station" || t.railway === "halt") return "station";
    if (t.railway === "tram_stop") return "tram_stop";
    if (t.public_transport === "station") return "station";
    if (t.public_transport === "platform") return "platform";
    if (t.emergency === "defibrillator") return "defibrillator";
    if (t.emergency === "fire_hydrant") return "em:fire_hydrant";
    if (t.emergency === "phone") return "em:phone";
    if (t.emergency === "life_ring") return "em:life_ring";
    if (t.aerialway && t.name && /^(cable_car|gondola|mixed_lift|chair_lift|funicular)$/.test(t.aerialway)) return "tr:aerialway";
    if (t.railway === "funicular" && t.name) return "tr:aerialway";
    if (t.aeroway === "aerodrome" || t.aeroway === "airport") return "tr:aerodrome";
    if (t.aeroway === "helipad" || t.aeroway === "heliport") return "tr:helipad";
    if (t.barrier === "toll_booth" || t.highway === "toll_gantry") return "tr:toll";
    if (t.highway === "rest_area" || t.highway === "services") return "tr:rest_area";
    if (t.man_made === "pier") return "tr:pier";
    if (t.highway === "crossing") return "tr:crossing";
    if (t.highway === "traffic_signals") return "tr:traffic_signals";
    if (t.highway === "elevator") return "tr:elevator";
    if (t.highway === "steps") return "tr:steps";
    const fot = /^(footway|path|cycleway|pedestrian|steps)$/.test(t.highway || "");
    if (t.bridge && t.bridge !== "no" && t.highway) { if (fot) return "tr:footbridge"; if (t.name || t["bridge:name"]) return "tr:bridge"; }
    if (t.tunnel && t.tunnel !== "no" && t.highway) { if (fot) return "tr:underpass"; if (t.name || t["tunnel:name"]) return "tr:tunnel"; }
    if (t.natural && NATUR_OK.test(t.natural) && (t.name || !NATUR_SMAA.test(t.natural))) return "natural:" + t.natural;
    return "";
  }
  function adresseAv(t) {
    const gate = t["addr:street"] || t["addr:place"];
    const nr = t["addr:housenumber"];
    return gate && nr ? gate + " " + nr : "";
  }
  function privatHage(t) {
    if (t.leisure !== "garden" || t.amenity || t.shop || t.tourism) return false;
    const gt = t["garden:type"] || "", adg = t.access || "";
    if (/^(residential|private)$/.test(gt) || /^(private|no|residents|customers)$/.test(adg)) return true;
    if (/^(botanical|community|public|zoological|rose|japanese)$/.test(gt) || /^(yes|public|permissive)$/.test(adg)) return false;
    return !t.name;
  }
  function tolk(tags, lat, lon, ut, poly, omr, oid) {
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
    const type = typeAv(tags);
    if (type === "information" && !tags.name && !INFO_TYPE[tags.information] && !tags.description && !tags.inscription && !tags.board_type) return;
    if (type && type !== "information" && !tags.name && !TYPE_NAVN[type] && !tags.description && !detaljType({ type, tags })) return;
    if (type && !HOPP.has(type) && !privatHage(tags) && (tags.name || kategoriRaa(type) !== "Annet" || TYPE_NAVN[type])) ut.push({ name: tags.name || "", type, lat, lon, tags, omr: omr || poly || null, oid: oid || null });
    const adr = adresseAv(tags);
    if (adr) ut.push({ name: adr, type: "adresse", lat, lon, poly: poly || null });
  }
  async function hentMedTid(url, valg, ms) {
    const ctrl = new AbortController();
    // for Overpass starter fristen først når forespørselen slipper ut av køen (ellers går tiden ut mens den venter)
    let timer = null; const startFrist = () => { if (timer === null) timer = setTimeout(() => ctrl.abort(), ms); };
    if (nettNavn(String(url)) !== "Overpass") startFrist();
    try {
      const svar = await fetch(url, Object.assign({ signal: ctrl.signal, startFrist }, valg));
      if (!svar.ok) throw new Error("HTTP " + svar.status);
      return svar;
    } finally { clearTimeout(timer); }
  }
  let byggListe = [], byggEkstra = [];
  // byggtype, etasjer og byggeår fra OSM-merkene til bygget (brukes av kameravisningen)
  const BYGG_TYPE = { house: "Hus", detached: "Enebolig", semidetached_house: "Tomannsbolig", terrace: "Rekkehus", apartments: "Leilighetsbygg", residential: "Bolig", commercial: "Næringsbygg", retail: "Forretning", office: "Kontorbygg", industrial: "Industribygg", school: "Skole", church: "Kirke", garage: "Garasje", garages: "Garasjer", cabin: "Hytte", farm: "Gårdsbygg", barn: "Låve", hospital: "Sykehus", university: "Universitet", kindergarten: "Barnehage", hotel: "Hotell", public: "Offentlig bygg", civic: "Offentlig bygg", warehouse: "Lager", shed: "Bod" };
  function byggInfo(ring) {
    const b = byggListe.find(x => x.ring === ring), t = b && b.tags; if (!t) return null;
    const aar = String(t.start_date || t.construction_date || "").match(/\d{4}/);
    return { type: BYGG_TYPE[t.building] || "", etasjer: t["building:levels"] || "", aar: aar ? aar[0] : "" };
  }
  function lagBygg(ring) {
    let w = Infinity, e = -Infinity, s = Infinity, n = -Infinity;
    for (const [x, y] of ring) { if (x < w) w = x; if (x > e) e = x; if (y < s) s = y; if (y > n) n = y; }
    return { ring, w, e, s, n };
  }
  function inniRing(x, y, ring) {
    let inne = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inne = !inne;
    }
    return inne;
  }
  function byggFor(s, naer) {
    if (s.poly) return s.poly;
    const x = s.olon != null ? s.olon : s.lon, y = s.olat != null ? s.olat : s.lat;
    for (const liste of [byggListe, byggEkstra]) for (const b of liste) if (x >= b.w && x <= b.e && y >= b.s && y <= b.n && inniRing(x, y, b.ring)) return b.ring;
    if (!naer) return null;
    // punktet ligger ofte på inngangen/veggen: ta nærmeste bygg innen ca. 10 m
    let best = null, bd = 10;
    for (const b of byggListe.concat(byggEkstra)) {
      if (x < b.w - 0.0004 || x > b.e + 0.0004 || y < b.s - 0.0002 || y > b.n + 0.0002) continue;   // langt unna: hoppes over (raskt)
      const cx = Math.max(b.w, Math.min(b.e, x)), cy = Math.max(b.s, Math.min(b.n, y));
      const d = avstand({ lat: y, lon: x }, { lat: cy, lon: cx });
      if (d < bd) { bd = d; best = b.ring; }
    }
    return best;
  }
  // Adresser: trykk på en bygning på kartet – adressen i bygget markeres (bygget fargelegges) og åpnes i kortet til venstre
  function byggVedPunkt(x, y) {
    let best = null;
    for (const b of byggListe) if (x >= b.w && x <= b.e && y >= b.s && y <= b.n && inniRing(x, y, b.ring)) { const a = (b.e - b.w) * (b.n - b.s); if (!best || a < best.a) best = { ring: b.ring, a }; }
    return best && best.ring;
  }
  kart.on("click", e => {
    if (fane !== "adresser" || ruteVelger) return;
    // trykk på et ikon håndteres av ikonet selv
    try { if (kart.getLayer("steder-ikon") && kart.queryRenderedFeatures(e.point, { layers: ["steder-ikon"] }).length) return; } catch (err) {}
    const x = e.lngLat.lng, y = e.lngLat.lat;
    const ring = byggVedPunkt(x, y); if (!ring) return;
    const kandidater = (stederNaa || []).filter(s => s.type === "adresse" && byggFor(s, true) === ring);
    if (!kandidater.length) return;
    const p = { lat: y, lon: x };
    const ekte = s => ({ lat: s.olat != null ? s.olat : s.lat, lon: s.olon != null ? s.olon : s.lon });
    const s = kandidater.sort((a, b) => avstand(p, ekte(a)) - avstand(p, ekte(b)))[0];
    // samme bygg igjen: lukk (som ved ikonene); flere adresser i bygget: neste trykk går til neste adresse
    if (valgt && kandidater.some(k => k.id === valgt)) {
      if (kandidater.length > 1) { const i = kandidater.findIndex(k => k.id === valgt); if (i < kandidater.length - 1) { velgFraKart(kandidater[i + 1].id); return; } }
      velgFraKart(valgt); return;
    }
    velgFraKart(s.id);
  });
  // ===== KARTRUTER: ferdige ruter (OSM-XML, gzippet) som lages hver uke på GitHub og ligger ved siden av appen på Cloudflare.
  // Kvadtre over lat 56–72 / lon 0–32 (se verktoy/bygg_ruter.py). Finnes ikke rutene (f.eks. appen åpnet som fil),
  // brukes OpenStreetMap-API-et som før.
  const RUTE_BASE = location.protocol === "file:" ? null : new URL("ruter/", location.href).href;
  let ruteIndeksP = null;
  const kartRuteCache = new Map();
  function lesRuteIndeks() {
    if (!ruteIndeksP) ruteIndeksP = (async () => {
      if (!RUTE_BASE) return null;
      try {
        const r = await fetch(RUTE_BASE + "indeks.json", { cache: "no-cache" });
        if (!r.ok) return null;
        const d = await r.json();
        if (!d || !Array.isArray(d.blader)) return null;
        d.sett = new Set(d.blader);
        return d;
      } catch (e) { return null; }
    })();
    return ruteIndeksP;
  }
  function kartRuteNokkel(idx, lat, lon) {
    const [s, w, n, e] = idx.rot, L = idx.maksNiva;
    if (!(lat >= s && lat < n && lon >= w && lon < e)) return null;
    const y = Math.floor((n - lat) / (n - s) * 2 ** L), x = Math.floor((lon - w) / (e - w) * 2 ** L);
    let k = "";
    for (let i = L - 1; i >= 0; i--) k += ((y >> i) & 1) * 2 + ((x >> i) & 1);
    for (let i = k.length; i >= 0; i--) if (idx.sett.has(k.slice(0, i))) return k.slice(0, i);
    return null;   // ingen data her (hav, utlandet)
  }
  async function harKartRuter(lat, lon) { const idx = await lesRuteIndeks(); return !!idx && kartRuteNokkel(idx, lat, lon) !== null; }
  // rutene som dekker firkanten rundt punktet (samme firkant som OpenStreetMap-API-et ville fått)
  function kartRuterFor(idx, lat, lon, meter) {
    const { dLat, dLon } = meterTilGrader(lat, meter);
    const [s, w, n, e] = idx.rot, L = idx.maksNiva, dy = (n - s) / 2 ** L, dx = (e - w) / 2 ** L;
    const ut = new Set();
    for (let la = lat - dLat; la < lat + dLat + dy; la += dy)
      for (let lo = lon - dLon; lo < lon + dLon + dx; lo += dx) {
        const k = kartRuteNokkel(idx, Math.min(la, lat + dLat), Math.min(lo, lon + dLon));
        if (k !== null) ut.add(k);
      }
    return [...ut];
  }
  function hentKartRute(k) {
    if (kartRuteCache.has(k)) { const p = kartRuteCache.get(k); kartRuteCache.delete(k); kartRuteCache.set(k, p); return p; }
    const p = (async () => {
      const idx = await lesRuteIndeks(), json = idx && idx.format === "json";
      const r = await fetch(RUTE_BASE + (k || "rot") + (json ? ".json.gz" : ".xml.gz"));
      if (!r.ok) throw new Error("HTTP " + r.status);
      const buf = await r.arrayBuffer(), b = new Uint8Array(buf);
      // gzippet fil (vanlig), eller allerede pakket ut av nettleseren
      const tekst = b[0] === 0x1f && b[1] === 0x8b
        ? await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).text()
        : new TextDecoder().decode(buf);
      return json ? JSON.parse(tekst) : new DOMParser().parseFromString(tekst, "text/xml");
    })();
    p.catch(() => kartRuteCache.delete(k));
    kartRuteCache.set(k, p);
    while (kartRuteCache.size > 400) kartRuteCache.delete(kartRuteCache.keys().next().value);
    return p;
  }
  // slå sammen rutene til ett OSM-dokument (hver node/vei/relasjon én gang), så resten av appen leser det som før
  async function hentRuteDoc(lat, lon, meter) {
    const idx = await lesRuteIndeks();
    if (!idx || kartRuteNokkel(idx, lat, lon) === null) return null;   // utenfor rutene: OpenStreetMap-API-et
    try {
      // uten nett: rutene som er lastet ned, brukes selv om noen rundt mangler (kanten av et nedlastet område)
      const svar = await Promise.allSettled(kartRuterFor(idx, lat, lon, meter).map(hentKartRute));
      const docs = svar.filter(x => x.status === "fulfilled").map(x => x.value);
      if (docs.length < svar.length && (navigator.onLine !== false || !docs.length)) throw new Error("rute mangler");
      if (idx.format === "json") return jsonRuterTilDok(docs);
      const ut = document.implementation.createDocument(null, "osm", null), rot = ut.documentElement, sett = new Set();
      for (const d of docs) for (const el of d.documentElement.children) {
        const k = el.tagName[0] + el.getAttribute("id");
        if (sett.has(k)) continue;
        sett.add(k); rot.appendChild(ut.importNode(el, true));
      }
      return ut;
    } catch (e) { return null; }   // ruter utilgjengelige: OpenStreetMap-API-et som reserve
  }
  // kompakte ruter (v2) → OSM-XML som resten av appen leser. Veipunkter har ingen id i rutene: de får id etter koordinatene,
  // så veier som deler et punkt, henger sammen (også på tvers av ruter). Hver node/vei/relasjon tas med én gang.
  // ===== Lett OSM-dokument: kartdata som vanlige JavaScript-objekter i stedet for et XML-dokument. Har akkurat det koden som leser
  // kartdata bruker (getElementsByTagName, getAttribute, hasAttribute, children, tagName), så den leses som før – men uten å lage
  // XML-tekst og tolke den igjen (det tok ofte flere tiendedels sekunder på en telefon). Taggene ligger ferdig som et objekt (_tags). =====
  class OsmEl {
    constructor(tagName, attrs, tags, barn) { this.tagName = tagName; this._a = attrs; this._tags = tags || null; this.children = barn || []; }
    getAttribute(n) { const v = this._a[n]; return v == null ? null : String(v); }
    hasAttribute(n) { return this._a[n] != null; }
  }
  class OsmDok {
    constructor() { this._t = { node: [], way: [], relation: [] }; }
    getElementsByTagName(t) { return this._t[t] || []; }
  }
  const osmNd = ref => new OsmEl("nd", { ref });
  // kartrutene (eget kompakt JSON-format) → lett dokument; hver node/vei/relasjon én gang
  function jsonRuterTilDok(ruter) {
    const d = new OsmDok(), sett = new Set(), punkt = new Set();
    for (const r of ruter) {
      for (const n of r.n || []) { const k = "n" + n[0]; if (sett.has(k)) continue; sett.add(k);
        d._t.node.push(new OsmEl("node", { id: n[0], lat: n[1] / 1e6, lon: n[2] / 1e6, timestamp: n[4] }, n[3])); }
      for (const w of r.w || []) { const k = "w" + w[0]; if (sett.has(k)) continue; sett.add(k);
        const c = w[3], nd = []; let y = 0, xx = 0;
        for (let i = 0; i < c.length; i += 2) {
          y += c[i]; xx += c[i + 1];
          const id = "k" + y + "_" + xx;
          if (!punkt.has(id)) { punkt.add(id); d._t.node.push(new OsmEl("node", { id, lat: y / 1e6, lon: xx / 1e6 }, null)); }
          nd.push(osmNd(id));
        }
        d._t.way.push(new OsmEl("way", { id: w[0], timestamp: w[2] }, w[1], nd)); }
      for (const q of r.r || []) { const k = "r" + q[0]; if (sett.has(k)) continue; sett.add(k);
        d._t.relation.push(new OsmEl("relation", { id: q[0], lat: q[1] / 1e6, lon: q[2] / 1e6, timestamp: q[4] }, q[3])); }
    }
    return d;
  }
  // svar fra OpenStreetMap-API-et i JSON-format → lett dokument
  function osmJsonTilDok(j) {
    const d = new OsmDok();
    for (const e of j.elements || []) {
      if (e.type === "node") d._t.node.push(new OsmEl("node", { id: e.id, lat: e.lat, lon: e.lon, timestamp: e.timestamp }, e.tags));
      else if (e.type === "way") d._t.way.push(new OsmEl("way", { id: e.id, timestamp: e.timestamp }, e.tags, (e.nodes || []).map(osmNd)));
      else if (e.type === "relation") d._t.relation.push(new OsmEl("relation", { id: e.id, timestamp: e.timestamp }, e.tags, (e.members || []).map(m => new OsmEl("member", { type: m.type, ref: m.ref, role: m.role }))));
    }
    return d;
  }
  async function hentOsmApi(lat, lon, meter, lokal) {
    let doc = await hentRuteDoc(lat, lon, meter);
    if (!doc) {
      // OpenStreetMap-API-et tåler ikke mer enn ca. 2 km (grensen på 50 000 punkter)
      if (meter > OSM_MAKS) throw new Error("for stort for OpenStreetMap-API-et");
      const { dLat, dLon } = meterTilGrader(lat, meter);
      const url = "https://www.openstreetmap.org/api/0.6/map.json?bbox=" + (lon - dLon) + "," + (lat - dLat) + "," + (lon + dLon) + "," + (lat + dLat);
      const svar = await hentMedTid(url, {}, 20000);
      // for stort område («too many nodes») gir feilsvar, ikke tomt kart
      if (!svar.ok) throw new Error("HTTP " + svar.status);
      const tekst = await svar.text();
      // JSON (raskt å lese); kommer det XML (eldre svar, testene), tolkes det som før
      doc = /^\s*</.test(tekst) ? new DOMParser().parseFromString(tekst, "text/xml") : osmJsonTilDok(JSON.parse(tekst));
    }
    if (!lokal) { stederTid = Date.now(); oppdaterFersk(); }
    const noder = new Map();
    for (const el of doc.getElementsByTagName("node")) noder.set(el.getAttribute("id"), { lat: +el.getAttribute("lat"), lon: +el.getAttribute("lon"), tags: lesTags(el) });
    const steder = [];
    for (const [nid, n] of noder) tolk(n.tags, n.lat, n.lon, steder, null, null, "n" + nid);
    const bygg = [];
    const gaterNy = new Map();
    for (const el of doc.getElementsByTagName("way")) {
      let slat = 0, slon = 0, c = 0;
      const ring = [];
      let komplett = true;
      for (const barn of el.children) {
        if (barn.tagName !== "nd") continue;
        const n = noder.get(barn.getAttribute("ref"));
        if (!n) { komplett = false; continue; }
        slat += n.lat; slon += n.lon; c++;
        ring.push([n.lon, n.lat]);
      }
      if (!c) continue;
      const tags = lesTags(el);
      if (tags.highway && tags.name) { const gk = navnNokkel(tags.name), g = gaterNy.get(gk) || {}; if (tags.wikipedia) g.wikipedia = tags.wikipedia; if (tags.wikidata) g.wikidata = tags.wikidata; gaterNy.set(gk, g); }
      let poly = null;
      if (tags.building && komplett && ring.length >= 4) {
        poly = ring;
        bygg.push(Object.assign(lagBygg(ring), { tags }));
      }
      const lukket = komplett && ring.length >= 4 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1];
      tolk(tags, slat / c, slon / c, steder, poly, lukket ? ring : null, "w" + el.getAttribute("id"));
    }
    if (!lokal) { byggListe = bygg; osmGater = gaterNy; } else byggEkstra = bygg;   // byggene fra et større søk (f.eks. en hel vei): adressene der får også bygget sitt farget
    lagStier(doc, noder, lat, lon, meter, steder);
    if (!lokal) veinett = byggVeinett(doc, noder);
    const veier = new Map();
    for (const el of doc.getElementsByTagName("way")) veier.set(el.getAttribute("id"), el);
    for (const el of doc.getElementsByTagName("relation")) {
      const tags = lesTags(el);
      if (tags.type !== "multipolygon" && tags.type !== "site") continue;
      // fra kartrutene: midtpunktet er regnet ut på forhånd
      if (el.hasAttribute("lat")) { tolk(tags, +el.getAttribute("lat"), +el.getAttribute("lon"), steder, null, null, "r" + el.getAttribute("id")); continue; }
      let slat = 0, slon = 0, c = 0;
      for (const m of el.children) {
        if (m.tagName !== "member") continue;
        const ref = m.getAttribute("ref");
        if (m.getAttribute("type") === "node") {
          const n = noder.get(ref);
          if (n) { slat += n.lat; slon += n.lon; c++; }
        } else if (m.getAttribute("type") === "way" && veier.has(ref)) {
          for (const nd of veier.get(ref).children) {
            if (nd.tagName !== "nd") continue;
            const n = noder.get(nd.getAttribute("ref"));
            if (n) { slat += n.lat; slon += n.lon; c++; }
          }
        }
      }
      if (c) tolk(tags, slat / c, slon / c, steder, null, null, "r" + el.getAttribute("id"));
    }
    return steder;
  }
  // Steder (ikke adresser/stier/bygg) for store radier: OSM-API-et gir maks 50 000 punkter, så da brukes Overpass
  // private.coffee og maps.mail.ru er nedlagt (OSM-forumet, 2026) og er fjernet
  const OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
  // stedene appen henter fra Overpass (samme liste brukes av tellesøket for radius)
  const OP_STEDER = ""
      + 'nwr["amenity"];nwr["shop"];nwr["tourism"];nwr["leisure"];nwr["historic"];nwr["office"];nwr["craft"];nwr["healthcare"];'
      + 'nwr["natural"~"^(peak|hill|spring|waterfall|cave_entrance|rock|stone|beach|cape|saddle|arch|scree)$"];nwr["man_made"~"^(cairn|water_well)$"];nwr["place"="square"];nwr["landuse"~"^(allotments|cemetery)$"];node["mountain_pass"="yes"];way["piste:type"="nordic"];'
      + 'node["highway"="bus_stop"];nwr["railway"~"^(station|halt|tram_stop)$"];nwr["public_transport"~"^(station|platform)$"];node["emergency"~"^(defibrillator|fire_hydrant|phone|life_ring)$"];'
      + 'nwr["railway"="subway_entrance"];nwr["aeroway"~"^(aerodrome|airport|helipad|heliport)$"];nwr["aerialway"];nwr["man_made"~"^(pier|lighthouse)$"];nwr["man_made"="tower"]["tower:type"="observation"];'
      + 'node["barrier"="toll_booth"];nwr["highway"~"^(toll_gantry|rest_area|services|crossing|traffic_signals|elevator|steps)$"];way["bridge"]["highway"];way["tunnel"]["highway"];';
  async function hentOverpassSteder(lat, lon, meter) {
    const { dLat, dLon } = meterTilGrader(lat, meter);
    const bb = (lat - dLat) + "," + (lon - dLon) + "," + (lat + dLat) + "," + (lon + dLon);
    const q = "[out:json][timeout:40][bbox:" + bb + "];(" + OP_STEDER
      + ");out meta center qt;";
    let sisteFeil;
    for (const ende of OVERPASS) {
      try {
        const svar = await hentMedTid(ende, { method: "POST", body: "data=" + encodeURIComponent(q), headers: { "Content-Type": "application/x-www-form-urlencoded" } }, 45000);
        const data = await svar.json();
        const steder = [];
        for (const el of data.elements || []) {
          const la = el.type === "node" ? el.lat : el.center && el.center.lat, lo = el.type === "node" ? el.lon : el.center && el.center.lon;
          const tg = Object.assign({}, el.tags || {});
          if (el.type === "relation" && tg.type !== "multipolygon" && tg.type !== "site") continue;
          if (el.timestamp && Object.keys(tg).length) tg["@endret"] = el.timestamp.slice(0, 10);
          const fr = steder.length;
          tolk(tg, la, lo, steder, null, null, el.type[0] + el.id);
          for (let i = steder.length - 1; i >= fr; i--) if (steder[i].type === "adresse") steder.splice(i, 1);
        }
        return steder;
      } catch (e) { sisteFeil = e; }
    }
    throw sisteFeil || new Error("overpass");
  }
  function visRadVarsel(tekst) {
    const el = document.getElementById("radVarsel");
    if (!el) return;
    el.hidden = !tekst; el.textContent = tekst || "";
  }
  let hurtig = null;
  // ---- I fart: hent steder i en ramme foran deg (bare steder, fra Overpass) ----
  let kjoreFilter = null, kjoreHent = null, kjoreVist = 0, svingFra = 0;
  const kjoreSteder = [];
  const flyttPunkt = (p, grad, m) => { const r = grad * Math.PI / 180; return { lat: p.lat + m * Math.cos(r) / 111320, lon: p.lon + m * Math.sin(r) / (111320 * Math.cos(p.lat * Math.PI / 180)) }; };
  function langs(p, s, grad) {
    if (grad == null) return 0;
    const r = grad * Math.PI / 180, dx = (s.lon - p.lon) * 111320 * Math.cos(p.lat * Math.PI / 180), dy = (s.lat - p.lat) * 111320;
    return dx * Math.sin(r) + dy * Math.cos(r);
  }
  const stedNokkel = s => s.oid || (s.name || s.type) + s.lat.toFixed(5) + s.lon.toFixed(5);
  async function hentFremover(lat, lon, sk) {
    const R = 500 * sk, th = kjoreRetning, pos = { lat, lon };
    // rammen flyttes en halv radius fram: dekker litt bak deg og 1,5 × radius foran
    const A = th == null ? pos : flyttPunkt(pos, th, R / 2);
    let nye = [];
    try { nye = await hentOverpassSteder(A.lat, A.lon, R); stederTid = Date.now(); oppdaterFersk(); visRadVarsel(""); }
    catch (e) { visRadVarsel("fikk ikke hentet steder foran"); if (!kjoreSteder.length) throw e; }
    const behold = kjoreSteder.filter(s => langs(pos, s, th) >= -R && avstand(pos, s) <= 3 * R);
    const har = new Set(behold.map(stedNokkel));
    for (const s of nye) { const k = stedNokkel(s); if (!har.has(k)) { har.add(k); behold.push(s); } }
    kjoreSteder.length = 0; kjoreSteder.push(...behold);
    kjoreHent = { pos, A, R, retning: th, t: Date.now() };
    svingFra = 0;
    settSkala(sk);
    // vis steder innen 1,6 × radius som ikke er passert (mer enn 150 m bak deg)
    kjoreFilter = (s, meter, p) => meter <= 1.6 * SOK_RADIUS && langs(p, s, kjoreRetning) >= -150;
    hurtig = { pos: A, steder: kjoreSteder, skala: sk, fullSkala: sk, beriket: false, kjor: true };
    berik(hurtig);
    return kjoreSteder;
  }
  // skal vi hente ny ramme? Når det er under 1 min til kanten foran, eller etter en varig sving (> 45° i 10 s)
  function trengerKjoreHenting(naa) {
    const h = kjoreHent;
    if (!h) return true;
    if (Date.now() - h.t < 20000) return false;
    if (h.retning == null) return kjoreRetning != null || avstand(h.pos, naa) > h.R / 2;
    if (kjoreRetning != null) {
      const dv = Math.abs(((kjoreRetning - h.retning + 540) % 360) - 180);
      if (dv > 45) { if (!svingFra) svingFra = Date.now(); else if (Date.now() - svingFra > 10000) return true; } else svingFra = 0;
    }
    const igjen = langs(naa, flyttPunkt(h.A, h.retning, h.R), h.retning);
    return igjen / Math.max(fart, KJORE_FART) < 60;
  }
  // mellom hentingene: oppdater lista hvert 10. sekund så passerte steder forsvinner
  function kjoreOppdater(naa) {
    if (!kjoreSteder.length || Date.now() - kjoreVist < 10000) return;
    kjoreVist = Date.now();
    senter = naa;
    tegnBoks(naa, true);
    const steder = samleSteder(naa, kjoreSteder, true);
    if (valgt && !steder.some(s => s.id === valgt)) valgt = null;
    stederNaa = steder;
    oppdaterSteder();
    visListe(steder);
  }
  // teller det lista faktisk viser i Steder-fanen ved søkeradius R: samme sammenslåing og samme kartramme.
  // N = totalt, K = på kartet
  function tellVist(lat, lon, steder, R) {
    const forR = SOK_RADIUS, forHalv = halv, h = Math.max(R / 5, RAMME_M[rammeTrinn]);
    let vist;
    try { halv = { x: h, y: h }; SOK_RADIUS = Math.max(R, h); vist = samleSteder({ lat, lon }, steder, false).filter(s => iFane(s, "steder")); }
    finally { SOK_RADIUS = forR; halv = forHalv; }
    return { R, N: vist.length, K: vist.filter(s => !s.outside).length };
  }
  function settSkala(sk) {
    sk = Math.min(Math.max(sk, SOK_MIN / 500), SOK_MAKS / 500);
    const nyHalf = Math.max(100 * sk, RAMME_M[rammeTrinn]);
    if (sk === SKALA && nyHalf === HALF) return;
    const varSok = boksRadius === SOK_RADIUS;
    SKALA = sk; HALF = nyHalf; SOK_RADIUS = Math.max(500 * sk, HALF); halv = { x: HALF, y: HALF };
    try { localStorage.setItem("rundt-meg-skala", String(sk)); } catch (e) {}
    const ri = document.getElementById("radInfo"); if (ri) ri.textContent = avstTekst(SOK_RADIUS) + " / " + avstTekst(HALF);
    oppdaterRammeInfo();
    if (senter) tegnBoks(senter, true, varSok ? SOK_RADIUS : undefined);
  }
  // test: utvid kartrammen trinnvis. Over 500 m følger søkeradiusen rammen, og steder hentes på nytt.
  const RAMME_M = [50, 100, 150, 200, 300, 400, 500, 750, 1000, 1500, 2000];
  let rammeTrinn = 0, rammeTimer = 0;
  function oppdaterRammeInfo() {
    try { oppdaterMalestokk(); } catch (e) {}
    const ri = document.getElementById("rammeInfo"); if (ri) ri.textContent = avstTekst(RAMME_M[rammeTrinn]);
    const ra = document.getElementById("radInfo"); if (ra) ra.textContent = avstTekst(SOK_RADIUS) + " / " + avstTekst(HALF);
    const m = document.getElementById("rammeMindre"), st = document.getElementById("rammeStorre");
    if (m) m.disabled = rammeTrinn === 0; if (st) st.disabled = rammeTrinn === RAMME_M.length - 1;
  }
  function endreRamme(d) {
    const ny = Math.max(0, Math.min(RAMME_M.length - 1, rammeTrinn + d));
    if (ny === rammeTrinn) return;
    rammeTrinn = ny;
    HALF = Math.max(100 * SKALA, RAMME_M[rammeTrinn]); SOK_RADIUS = Math.max(500 * SKALA, HALF); halv = { x: HALF, y: HALF };
    oppdaterRammeInfo();
    if (!senter || sokAktiv) return;
    tegnBoks(senter, true);
    // vent til klikkingen stopper, så blir det bare én henting (unngår 429)
    clearTimeout(rammeTimer);
    rammeTimer = setTimeout(() => visRundt(senter.lat, senter.lon, true, true), 600);
  }
  document.getElementById("rammeMindre").addEventListener("click", () => endreRamme(-1));
  document.getElementById("rammeStorre").addEventListener("click", () => endreRamme(1));
  oppdaterRammeInfo();
  // ===== RADIUS: appen henter UTOVER fra OpenStreetMap-kartet og teller de ekte stedene. Optimalt: 20–40 steder på kartet
  // og 80–100 utenfor. Den velger trinnet som avviker minst fra de to intervallene, aldri over 40 på kartet (finnes
  // ingen: minste trinn). Adresser og stier telles ikke. Kartrammen er en femtedel av søkeradiusen.
  const RAD_TRINN = [250, 500, 1000, 2000, 4000, 8000, 10000], KART_MIN = 20, KART_MAKS = 40, UTE_MIN = 80, UTE_MAKS = 100;
  // finere trinn å velge mellom (hentingen går fortsatt i RAD_TRINN)
  const RAD_VALG = [150, 200, 250, 300, 350, 400, 500, 650, 800, 1000, 1300, 1600, 2000, 2500, 3200, 4000, 5000, 6500, 8000, 10000];
  const avvik = (n, min, maks) => Math.max(0, min - n, n - maks);
  const velgRadius = telling => {
    let best = null, minst = Infinity;
    for (const t of telling) {
      if (t.K > KART_MAKS) continue;
      const a = avvik(t.K, KART_MIN, KART_MAKS) + avvik(t.N - t.K, UTE_MIN, UTE_MAKS);
      if (a < minst) { minst = a; best = t; }
    }
    return best ? best.R : telling[0].R;
  };
  try { localStorage.removeItem("rundt-meg-radius-laering"); localStorage.removeItem("rundt-meg-trening"); } catch (e) {}   // gammel læring/trening
  let radSist = null;
  // radiusvalget (hvor mange steder per trinn) står i loggen, ikke som egen rad i status; skrives når det endres
  let radLoggSist = "";
  function radVis() {
    const gml = document.getElementById("radGjett"); if (gml) gml.remove();
    if (!radSist) return;
    const ok = !avvik(radSist.K, KART_MIN, KART_MAKS) && !avvik(radSist.N - radSist.K, UTE_MIN, UTE_MAKS) ? " ✓" : "";
    const t = "Radius " + avstTekst(radSist.r) + " valgt: " + radSist.K + " på kartet, " + (radSist.N - radSist.K) + " utenfor" + ok + " · telt: " + radSist.telling.map(t => avstTekst(t.R) + " " + t.K + "+" + (t.N - t.K)).join(", ") + (radSist.feil ? " · fikk ikke hentet " + avstTekst(radSist.feil) : "");
    if (t !== radLoggSist) { radLoggSist = t; logg(t, !!radSist.feil); }
  }
  let hentPagar = null, hentNr = 0;
  function hentOmrade(lat, lon, delVis) {
    const h = hentPagar;
    if (h && avstand(h.pos, { lat, lon }) <= 30 && h.ramme === rammeTrinn && h.fart === !!(testPos ? 0 : fartSkala())) { if (delVis) h.lyttere.push(delVis); return h.p; }
    const ny = { pos: { lat, lon }, ramme: rammeTrinn, fart: !!(testPos ? 0 : fartSkala()), lyttere: delVis ? [delVis] : [] };
    const nr = ++hentNr;
    ny.p = hentOmradeEn(lat, lon, del => { for (const f of ny.lyttere) f(del); }, () => nr === hentNr);
    hentPagar = ny;
    ny.p.finally(() => { if (hentPagar === ny) hentPagar = null; }).catch(() => {});
    return ny.p;
  }
  // aktuell(): false når en nyere henting er startet – da får denne ikke endre radiusen eller radius-brikken
  async function hentOmradeEn(lat, lon, delVis, aktuell = () => true) {
    const kSk = testPos ? 0 : fartSkala();
    if (kSk) return await hentFremover(lat, lon, kSk);
    kjoreFilter = null;
    if (hurtig && !hurtig.kjor && avstand(hurtig.pos, { lat, lon }) <= 30 && 500 * hurtig.skala >= RAMME_M[rammeTrinn]) { settSkala(hurtig.skala); return hurtig.steder; }
    visRadVarsel("");
    let best = null, rH = 0, valgt = RAD_TRINN[0], feilR = null;
    const telling = [];
    const rm = RAMME_M[rammeTrinn];
    if (rm > 500) {
      // stor testramme: hent rett på rammen
      best = await hentOsmApi(lat, lon, rm); rH = valgt = rm;
    } else {
      // UTOVER: 500 m (dekker også 250 m), 1 km, 2 km. Stopp når et trinn har over 500 steder, eller ved maks.
      // med kartruter her: inntil 10 km; ellers (OpenStreetMap-API-et som reserve) inntil 2 km
      const maks = (await harKartRuter(lat, lon)) ? SOK_MAKS : OSM_MAKS;
      for (const R of RAD_TRINN.filter(x => x >= 500 && x <= maks)) {
        let st;
        try { st = await hentOsmApi(lat, lon, R); }
        catch (e) { if (!best) throw e; feilR = R; visRadVarsel("fikk ikke utvidet til " + avstTekst(R)); break; }
        best = st; rH = R;
        // vis det som er hentet så langt mens appen henter videre utover
        if (delVis) { try { delVis(best); } catch (e) {} }
        const t = tellVist(lat, lon, best, R); if (t.K > KART_MAKS || t.N - t.K > UTE_MAKS) break;
      }
      // velg trinnet nærmest intervallene (alle trinn opp til rH er dekket av dataene)
      for (const R of RAD_VALG) if (R <= rH) telling.push(tellVist(lat, lon, best, R));
      valgt = velgRadius(telling);
      if (aktuell()) { const v = tellVist(lat, lon, best, valgt); radSist = { r: valgt, N: v.N, K: v.K, telling, feil: feilR }; radVis(); }
    }
    hurtig = { pos: { lat, lon }, steder: best, skala: valgt / 500, fullSkala: rH / 500, beriket: false };
    if (aktuell()) settSkala(valgt / 500);
    const bp = berik(hurtig);
    if (!oppstartBerik) oppstartBerik = bp;
    return best;
  }
  // oppstart: appen vises samlet når lista er tegnet, kartet har lastet og første berikelse er ferdig (høyst 4 s etter lista)
  let oppstartBerik = null, appVist = false;
  function appKlar() {
    if (appVist) return; appVist = true;
    const kartFerdig = new Promise(ok => { try { if (kart.loaded() && kart.areTilesLoaded()) ok(); else kart.once("idle", ok); } catch (e) { ok(); } });
    Promise.race([Promise.all([oppstartBerik || null, kartFerdig]), new Promise(ok => setTimeout(ok, 4000))])
      .then(() => document.body.classList.add("klar"));
  }
  // fanene som fortsatt hentes: fanebytte (sveip) virker først når alle fanene har fått innhold første gang;
  // som sikring blir det aktivt uansett etter 45 s, i tilfelle en kilde henger.
  const fanerLaster = new Set(["steder", "adresser", "stier", "transport", "lokalhistorie", "historie", "bilder"]);
  function laster(f, paa) {
    if (paa) fanerLaster.add(f); else fanerLaster.delete(f);
    if (!fanerLaster.size) document.body.classList.add("fanerKlar");
  }
  window.fanerLaster = fanerLaster;
  setTimeout(() => document.body.classList.add("fanerKlar"), 45000);
  async function berik(h) {
    wikiStat = null; kmStat = null;
    const { lat, lon } = h.pos, r = 500 * (h.fullSkala || h.skala);
    laster("lokalhistorie", true); laster("historie", true);
    // én om gangen, viktigst først: Wikipedia (med Wikidata), Kulturminner (Kultur er da ferdig), Lokalhistoriewiki (Historie). Ny posisjon underveis: resten droppes.
    for (const [steg, ferdig] of [[() => hentWiki(lat, lon, r, h.steder), null], [() => hentKulturminner(lat, lon, r, h.steder), "lokalhistorie"], [() => hentLokalhistorie(lat, lon, r, h.steder), "historie"]]) {
      if (hurtig !== h) break;
      try { await steg(); } catch (e) { if (!forventet(e) && !(e instanceof TypeError)) appFeilSett((ferdig === "historie" ? "Historie" : "Kultur") + ": " + (e.message || e)); }
      if (hurtig === h) { etterBerik(); if (ferdig) laster(ferdig, false); }
    }
    h.beriket = true;
  }
  function etterBerik() {
    if (!hurtig || !senter || sokAktiv || avstand(hurtig.pos, senter) > 30 || !status.dataset.klar) { plasserInfo(); return; }
    const steder = samleSteder(senter, hurtig.steder, true);
    stederNaa = steder;
    visListe(steder);
    oppdaterSteder();
    merkValgt();
    wikiDekning(steder);
    kmDekning(steder);
    plasserInfo();
  }
  // adresser kan søkes opp inntil 20 km unna (Kartverkets adresseregister); andre steder som før
  const ADR_MAKS = 20000;
  const adrTittel = t => String(t || "").toLowerCase().replace(/(^|[\s\-\/])([a-zæøå])/g, (m, a, b) => a + b.toUpperCase());
  const adrKommuneCache = new Map();
  async function minKommune(lat, lon) {
    const k = lat.toFixed(2) + "," + lon.toFixed(2);
    if (adrKommuneCache.has(k)) return adrKommuneCache.get(k);
    try {
      const d = await (await hentMedTid("https://ws.geonorge.no/adresser/v1/punktsok?lat=" + lat + "&lon=" + lon + "&radius=1000&treffPerSide=1&koordsys=4258&utkoordsys=4258&filtrer=adresser.kommunenummer", {}, 8000)).json();
      const n = d && d.adresser && d.adresser[0] && d.adresser[0].kommunenummer || null;
      adrKommuneCache.set(k, n); return n;
    } catch (e) { return null; }
  }
  async function hentKartverket(lat, lon, tekst) {
    const fra = { lat, lon };
    const felt = "&utkoordsys=4258&asciiKompatibel=false&treffPerSide=1000&filtrer=adresser.adressetekst,adresser.poststed,adresser.representasjonspunkt";
    const q = "https://ws.geonorge.no/adresser/v1/sok?sok=" + encodeURIComponent(tekst);
    const hent = async url => { try { const d = await (await hentMedTid(url, {}, 9000)).json(); return (d && d.adresser) || []; } catch (e) { return []; } };
    // hele landet + egen kommune (vanlige gatenavn finnes mange steder; da kan den nærmeste falle utenfor de første 1000 på landsbasis)
    const kn = await minKommune(lat, lon);
    const lister = await Promise.all([hent(q + felt), kn ? hent(q + "&kommunenummer=" + kn + felt) : Promise.resolve([])]);
    let rader = lister[0].concat(lister[1]);
    // ingen eksakte treff: prøv med skrivefeil-toleranse
    if (!rader.length) rader = await hent(q + "&fuzzy=true" + felt);
    const ut = [], sett = new Set();
    for (const a of rader) {
      const p = a.representasjonspunkt; if (!p || !a.adressetekst) continue;
      const s = { name: a.adressetekst + (a.poststed ? ", " + adrTittel(a.poststed) : ""), type: "adresse", lat: +p.lat, lon: +p.lon };
      if (!Number.isFinite(s.lat) || !Number.isFinite(s.lon) || avstand(fra, s) > ADR_MAKS) continue;
      const n = a.adressetekst.toLowerCase(); if (sett.has(n)) continue; sett.add(n);
      ut.push(s);
    }
    return ut.sort((a, b) => avstand(fra, a) - avstand(fra, b)).slice(0, 200);
  }
  async function hentAdresser(lat, lon, tekst) {
    const [kv, nomi] = await Promise.all([hentKartverket(lat, lon, tekst), hentNominatim(lat, lon, tekst)]);
    // Kartverket først (offisielle adresser); OSM-treff som ikke finnes der, beholdes
    const har = new Set(kv.map(x => x.name.split(",")[0].trim().toLowerCase()));
    return kv.concat(nomi.filter(x => x.type !== "adresse" || !har.has(x.name.split(",")[0].trim().toLowerCase())));
  }
  async function hentNominatim(lat, lon, tekst) {
    const { dLat, dLon } = meterTilGrader(lat, 2000);
    const viewbox = (lon - dLon) + "," + (lat + dLat) + "," + (lon + dLon) + "," + (lat - dLat);
    const url = "https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&countrycodes=no&limit=10&viewbox=" + encodeURIComponent(viewbox) + "&q=" + encodeURIComponent(tekst);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const svar = await fetch(url, { signal: ctrl.signal, headers: { "Accept-Language": "no" } });
      if (!svar.ok) return [];
      const data = await svar.json();
      const POI = /^(amenity|shop|tourism|leisure|historic|office|craft|healthcare|public_transport|railway|emergency|man_made|club|aeroway)$/;
      return data.filter(x => !x.address || !x.address.country_code || x.address.country_code === "no").filter(x => !POI.test(x.category || "") && !(x.category === "highway" && x.type === "bus_stop")).map(x => {
        if (x.category === "place" && STED_TYPE[x.type]) return { name: x.name || String(x.display_name || "").split(",")[0].trim(), type: "sted:" + x.type, hva: STED_TYPE[x.type], lat: +x.lat, lon: +x.lon };
        const a = x.address || {};
        const gate = [a.road || a.pedestrian || a.footway || a.residential || "", a.house_number || ""].filter(Boolean).join(" ");
        const sted = a.suburb || a.neighbourhood || a.city || a.town || a.village || "";
        const name = gate ? (sted ? gate + ", " + sted : gate) : String(x.display_name || "").split(",").slice(0, 2).join(",").trim();
        return { name, type: "adresse", lat: +x.lat, lon: +x.lon };
      }).filter(s => s.name && Number.isFinite(s.lat) && Number.isFinite(s.lon));
    } catch (e) { return []; } finally { clearTimeout(timer); }
  }
  // rene duplikater: samme type, navn og samme data (posisjon og kartmetadata teller ikke)
  function likData(s) {
    const t = s.tags || {};
    return s.type + "|" + (s.name || "") + "|" + Object.keys(t).filter(k => !/^(@|check_date|survey|source|fixme|note)/.test(k)).sort().map(k => k + "=" + t[k]).join(";");
  }
  function samleSteder(pos, alle, plasser) {
    const steder = [];
    const like = new Map();
    const sett = new Set();
    const adr = new Map();
    for (const s of alle) {
      const meter = avstand(pos, s);
      if (kjoreFilter ? !kjoreFilter(s, meter, pos) : meter > SOK_RADIUS) continue;
      if (s.type === "adresse") {
        const nokkel = s.name.split(",")[0].trim().toLowerCase();
        const fra = adr.get(nokkel);
        if (fra && fra.meter <= meter) { if (!fra.poly && s.poly) fra.poly = s.poly; continue; }
        if (fra) steder.splice(steder.indexOf(fra), 1);
        const id = "adr:" + nokkel;
        const kant = tilKant(pos, s, halv);
        const ny = { id, name: s.name, type: s.type, lat: plasser ? kant.lat : s.lat, lon: plasser ? kant.lon : s.lon, outside: kant.outside, meter, olat: s.lat, olon: s.lon, poly: s.poly || (fra && fra.poly) || null };
        adr.set(nokkel, ny);
        steder.push(ny);
        continue;
      }
      const id = (s.name || s.type) + s.lat.toFixed(5) + s.lon.toFixed(5);
      if (sett.has(id)) continue;
      sett.add(id);
      if (s.type === "information") {
        const t = s.tags || {}, lik = s.name + "|" + (t.information || "") + "|" + (t.description || "") + "|" + (t.board_type || "");
        const f = steder.find(x => x.type === "information" && x.likNokkel === lik && avstand({ lat: x.olat, lon: x.olon }, s) <= 150);
        if (f) { f.antall = (f.antall || 1) + 1; if (meter < f.meter) { const k2 = tilKant(pos, s, halv); Object.assign(f, { lat: plasser ? k2.lat : s.lat, lon: plasser ? k2.lon : s.lon, outside: k2.outside, meter, olat: s.lat, olon: s.lon }); } continue; }
      }
      // samme sted flere ganger med helt like data: vis én gang (den nærmeste), med antall
      const lik = s.type !== "information" && s.type !== "sti" ? likData(s) : null;
      const f2 = lik && like.get(lik);
      if (f2) { f2.antall = (f2.antall || 1) + 1; if (meter < f2.meter) { const k2 = tilKant(pos, s, halv); Object.assign(f2, { lat: plasser ? k2.lat : s.lat, lon: plasser ? k2.lon : s.lon, outside: k2.outside, meter, olat: s.lat, olon: s.lon }); } continue; }
      const kant = tilKant(pos, s, halv);
      steder.push({ id, name: s.name, type: s.type, tags: s.tags || null, lat: plasser ? kant.lat : s.lat, lon: plasser ? kant.lon : s.lon, outside: kant.outside, meter, olat: s.lat, olon: s.lon });
      if (lik) like.set(lik, steder[steder.length - 1]);
      if (s.type === "information") { const t = s.tags || {}; steder[steder.length - 1].likNokkel = s.name + "|" + (t.information || "") + "|" + (t.description || "") + "|" + (t.board_type || ""); }
    }
    for (const st of steder) st.kurs = kurs(pos, { lat: st.olat ?? st.lat, lon: st.olon ?? st.lon });
    return steder;
  }
  let henter = 0;
  async function visRundt(lat, lon, flytt, stille) {
    const pos = { lat, lon };
    const tur = ++henter;
    senter = pos;
    sokAktiv = false;
    document.getElementById("sokFlate").classList.add("skjult");
    tegnBoks(pos, flytt);
    if (!stille) {
      valgt = null;
      aktivKat = null;
    aktivIds = null;
      visSok([], "");
      visListe([]);
      stederNaa = [];
      oppdaterSteder();
    }
    // lista tegnes én gang, når radiusen er valgt (ingen foreløpige utgaver som byttes ut etterpå)
    try {
      let alle;
      alle = await hentOmrade(lat, lon, null);
      if (tur !== henter) return;
      const steder = samleSteder(pos, alle, true);
      if (valgt && !steder.some(s => s.id === valgt)) valgt = null;
      fargeNaa = "#d93025";
      stederNaa = steder;
      oppdaterSteder();
      visListe(steder);
      wikiDekning(steder);
      kmDekning(steder);
      const bt = bilderTur + 1; laster("bilder", true); hentBilder(lat, lon).finally(() => { if (bilderTur === bt) laster("bilder", false); });
      status.textContent = "";
      status.dataset.klar = "1";
      for (const f of ["steder", "adresser", "stier", "transport"]) laster(f, false);
      appKlar();
    } catch (err) {
      // ingen nett: ingenting hentes lenger, så ingen fane skal vise hjul
      for (const f of [...fanerLaster]) laster(f, false);
      appKlar();
      if (tur !== henter) return;
      if (!stille) status.textContent = "Klarte ikke å hente steder.";
    }
  }
  // ---- Bilder: fotografier fra Wikimedia Commons som er tatt innenfor søkeradien (uten 360°-bilder, portretter og nesten like bilder), som rutenett (tre per rad; ett per rad på mobil). ----
  // Trykk på et bilde: stort øverst i lista (tittel, fotograf, lisens; fullskjerm-knapp i hjørnet) og markert på kartet; nytt trykk gjør det lite igjen. Kartet viser alle som kamera-ikoner.
  const bildeTekst = h => { const d = document.createElement("div"); d.innerHTML = h || ""; return (d.textContent || "").replace(/\s+/g, " ").trim(); };
  async function hentBilder(lat, lon) {
    const tur = ++bilderTur, fra = { lat, lon }, r = Math.max(10, Math.min(10000, Math.round(SOK_RADIUS)));
    const sider = new Map(); let fort = null;
    // hver forespørsel prøves opptil tre ganger (Commons svarer av og til tregt, med feil eller «for travel»)
    const hentJson = async u => {
      for (let f = 0; ; f++) {
        try { const d = await jsonLagret(u, 20000); if (d.error) throw new Error(d.error.code || "feil"); return d; }
        catch (e) { if (f >= 2 || tur !== bilderTur) throw e; await new Promise(ok => setTimeout(ok, f ? 4000 : 1500)); }
      }
    };
    try {
      for (let n = 0; n < 60; n++) {
        const u = "https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&generator=geosearch&ggsnamespace=6&ggslimit=100&ggscoord=" + lat.toFixed(6) + "%7C" + lon.toFixed(6) + "&ggsradius=" + r +
          "&prop=imageinfo%7Ccoordinates&iiprop=url%7Cmime%7Csize%7Cextmetadata&iiurlwidth=640&iiextmetadatafilter=Artist%7CLicenseShortName%7CObjectName%7CCategories%7CDateTimeOriginal" + (fort ? Object.entries(fort).map(([k, v]) => "&" + k + "=" + encodeURIComponent(v)).join("") : "");
        const d = await hentJson(u);
        if (tur !== bilderTur) return;
        for (const p of (d.query && d.query.pages) || []) { const x = sider.get(p.pageid) || {}; sider.set(p.pageid, Object.assign(x, p, { imageinfo: p.imageinfo || x.imageinfo, coordinates: p.coordinates || x.coordinates })); }
        if (!d.continue) break;
        fort = d.continue;
      }
      bilderFeil = false;
    } catch (e) {
      if (tur !== bilderTur) return; bilderFeil = true;
      if (!forventet(e)) appFeilSett("Bilder: fikk ikke hentet bilder fra Commons (" + (e.message || e) + ")" + (sider.size ? "" : " – prøver igjen om 30 s"));
      // fikk ingen bilder i det hele tatt: ett nytt forsøk om 30 s, hvis du fortsatt er på samme sted
      if (!sider.size) setTimeout(() => { if (tur === bilderTur) hentBilder(lat, lon); }, 30000);
    }
    const ut = [];
    for (const p of sider.values()) {
      const ii = p.imageinfo && p.imageinfo[0], k = p.coordinates && p.coordinates[0];
      if (!ii || !k || !/^image\//.test(ii.mime || "") || !ii.thumburl) continue;
      const md = ii.extmetadata || {}, v = f => md[f] && md[f].value;
      // faste filtre: 360°-bilder (dobbelt så brede som høye, eller kategorisert som 360°) og portretter/personbilder bort
      const kat = String(v("Categories") || ""), forhold = ii.width && ii.height ? ii.width / ii.height : 0;
      if ((forhold > 1.95 && forhold < 2.05) || /360°|360 degree|equirectangular|spherical panoram/i.test(kat)) continue;
      // personer: Commons-kategorier som «Portrait photographs», «1 man», «2 women», «Men of Norway», «Children», «Groups of people»
      if (/portrait|selfie|headshot|mugshot|\bpeople\b|\bpersons?\b|\b(?:wo)?m[ae]n\b|\bboys?\b|\bgirls?\b|\bchild(?:ren)?\b|\bfaces?\b|\bgroup photographs?\b|\bgroups of people\b/i.test(kat)) continue;
      const b = { id: "b:" + p.pageid, lat: k.lat, lon: k.lon, liten: ii.thumburl, stor: (ii.width || 0) > 1280 ? ii.thumburl.replace(/\/\d+px-/, "/1280px-") : /^image\/(jpeg|png|gif|webp)$/.test(ii.mime) && ii.url ? ii.url : ii.thumburl, side: ii.descriptionurl,
        tittel: bildeTekst(v("ObjectName")) || String(p.title || "").replace(/^File:/, "").replace(/\.[a-z0-9]+$/i, "").replace(/_/g, " "), fotograf: bildeTekst(v("Artist")), lisens: bildeTekst(v("LicenseShortName")) };
      b.pageid = p.pageid;
      b.forhold = ii.width && ii.height ? Math.round(ii.width / ii.height * 1000) / 1000 : 1.33;
      b.dag = String(bildeTekst(v("DateTimeOriginal")) || "").replace(/[^0-9]/g, "").slice(0, 8);
      b.meter = avstand(fra, b); b.kurs = kurs(fra, b);
      if (b.meter > SOK_RADIUS) continue;
      b.outside = tilKant(fra, b, halv).outside;
      ut.push(b);
    }
    ut.sort((a, b) => a.meter - b.meter);
    // nesten like bilder: samme fotograf, samme dag og under 30 m fra hverandre (uten dato: under 5 m) – bare det nærmeste beholdes
    const beholdt = [];
    for (const b of ut) if (!beholdt.some(x => b.fotograf && x.fotograf === b.fotograf && x.dag === b.dag && avstand(x, b) < (b.dag ? 30 : 5))) beholdt.push(b);
    ut.length = 0; ut.push(...beholdt);
    bilder = ut; bildeApen = -1; bilderHentet = true;
    oppdaterFaner();
    if (fane === "bilder") { byggBilder(); oppdaterSteder(); }
    // deretter, i bakgrunnen: bilder som «viser» et menneske (strukturerte data på Commons: P180 → Wikidata-element som er et menneske, Q5) tas bort
    try {
      const viser = new Map(); // pageid → Q-id-er
      for (let i = 0; i < ut.length; i += 50) {
        const ids = ut.slice(i, i + 50).map(b => "M" + b.pageid).join("%7C");
        const d = await (await hentMedTid("https://commons.wikimedia.org/w/api.php?action=wbgetentities&format=json&origin=*&props=claims&ids=" + ids, {}, 12000)).json();
        if (tur !== bilderTur) return;
        for (const [id, e] of Object.entries(d.entities || {})) { const st = (e.statements || e.claims || {}).P180 || []; const q = st.map(x => x.mainsnak && x.mainsnak.datavalue && x.mainsnak.datavalue.value && x.mainsnak.datavalue.value.id).filter(Boolean); if (q.length) viser.set(+id.slice(1), q); }
      }
      const alleQ = [...new Set([...viser.values()].flat())], menneske = new Set(["Q5"]);
      for (let i = 0; i < alleQ.length; i += 50) {
        const d = await (await hentMedTid("https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&origin=*&props=claims&ids=" + alleQ.slice(i, i + 50).join("%7C"), {}, 12000)).json();
        if (tur !== bilderTur) return;
        for (const [q, e] of Object.entries(d.entities || {})) if (((e.claims || {}).P31 || []).some(x => x.mainsnak && x.mainsnak.datavalue && x.mainsnak.datavalue.value && x.mainsnak.datavalue.value.id === "Q5")) menneske.add(q);
      }
      const for0 = bilder.length, apenId = bilder[bildeApen] && bilder[bildeApen].id;
      bilder = bilder.filter(b => !(viser.get(b.pageid) || []).some(q => menneske.has(q)));
      if (bilder.length !== for0) {
        bildeApen = apenId ? bilder.findIndex(b => b.id === apenId) : -1;
        if (bildeVisning === "kolonne" && bildeApen < 0) bildeVisning = "mosaikk";
        oppdaterFaner();
        if (fane === "bilder") { const r = listeRuller(), y = r.scrollTop; bildeRoTil = Date.now() + 800; byggBilder(); oppdaterSteder(); r.scrollTop = y; }
      }
    } catch (e) { if (tur !== bilderTur) return; }
  }
  function tegnBilderKart() {
    const src = kart.getSource && kart.getSource("bilder"); if (!src) return;
    // som ellers i appen: er ingenting valgt, er ikonene tonet ut; bildene i en åpen gruppe og bildet du ser på har full styrke
    const apne = new Set([...liste.querySelectorAll("details.radGruppe[open] [data-bilde]")].map(e => +e.dataset.bilde));
    src.setData({ type: "FeatureCollection", features: fane !== "bilder" || guide ? [] : bilder.map((b, i) => {
      // som ellers i appen: et valgt bilde utenfor kartet legges inn ved kartkanten, i retningen der det ble tatt
      const pk = i === bildeApen ? innenforKant(b, true) : b;
      return { type: "Feature", properties: { i, valgt: i === bildeApen, aktiv: i === bildeApen || apne.has(i) }, geometry: { type: "Point", coordinates: [pk.lon, pk.lat] } };
    }) });
  }
  // visning: «mosaikk» (tre spalter, bildene i sin egen form) eller «kolonne» (ett og ett helt bilde med tekst, fra bildet du trykket på).
  // Begge kan vises i fullskjerm (bildene over hele skjermen, kartet skjult). I kolonnen markeres bildet du ser på, på kartet.
  let bildeVisning = "mosaikk", bildeObs = null, bildeRoTil = 0;
  const FS_IKON = paa => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (paa ? '<path d="M15 19v-2a2 2 0 0 1 2 -2h2"/><path d="M15 5v2a2 2 0 0 0 2 2h2"/><path d="M5 15h2a2 2 0 0 1 2 2v2"/><path d="M5 9h2a2 2 0 0 0 2 -2v-2"/>' : '<path d="M4 8v-2a2 2 0 0 1 2 -2h2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2"/>') + "</svg>";
  function apneBilde(i) {
    if (!(i >= 0 && i < bilder.length)) return;
    bildeApen = i; bildeVisning = "kolonne"; bildeRoTil = Date.now() + 800; // bildet du trykket på står markert til du ruller selv
    if (fane !== "bilder") { const k = document.querySelector('#faner button[data-fane="bilder"]'); if (k) k.click(); }
    byggBilder(); tegnBilderKart();
    const el = liste.querySelector('.bildeKol [data-bilde="' + i + '"]'); if (!el) return;
    // avstandsgruppen bildet ligger i, åpnes (de andre lukkes), så bildet faktisk synes i lista
    const d = el.closest("details.hoved");
    if (d && !d.open) { liste.querySelectorAll("details.hoved[open]").forEach(x => { if (x !== d) x.open = false; }); d.open = true; if (window.brukerApnetHoved) window.brukerApnetHoved(d); }
    requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  }
  function byggBilder() {
    if (bildeObs) { bildeObs.disconnect(); bildeObs = null; }
    liste.replaceChildren(); felter.length = 0;
    const sek = document.createElement("section"); sek.className = "inne bildeSek";
    const h2 = document.createElement("h2"); sekTittel(h2, "Bilder" + (bilder.length ? " (" + bilder.length + ")" : ""), "innen " + avstTekst(SOK_RADIUS), "inne"); sortLenke(h2, "inne"); sek.appendChild(h2);
    liste.appendChild(sek);
    if (fane === "bilder" && bilderHentet && !bilder.length) {
      const p = document.createElement("p"); p.className = "tom"; p.textContent = bilderFeil ? "Fikk ikke hentet bilder fra Wikimedia Commons." : "Ingen bilder fra Wikimedia Commons innen " + avstTekst(SOK_RADIUS) + "."; sek.appendChild(p);
    }
    if (!bilder.length) return;
    // fullskjerm: gjennomsiktig ikon oppå hvert bilde i kolonnen (øverst til høyre), ingen egen knapp
    const full = document.body.classList.contains("bildeFull");
    const fsIk = '<span role="button" tabindex="0" class="bildeFullKnapp" title="' + (full ? "Vis kartet igjen" : "Bildene i fullskjerm") + '" aria-label="' + (full ? "Vis kartet igjen" : "Bildene i fullskjerm") + '">' + FS_IKON(full) + "</span>";
    // bildene samles i avstandsbånd som Historie; åpen gruppe viser mosaikken (ingen fullskjerm-ikon) eller kolonnen.
    // data-bilde er nummeret i hele lista, så trykk, kart og fullskjerm virker som før
    const mosaikk = bildeVisning === "mosaikk";
    const BILDE_HTML = mosaikk ? (b, i) => '<button type="button" data-bilde="' + i + '" title="' + esc(b.tittel) + '"><img loading="lazy" src="' + esc(b.liten) + '" alt=""></button>' : (b, i) => '<figure data-bilde="' + i + '">' + fsIk + '<img loading="lazy" src="' + esc(b.stor) + '" data-liten="' + esc(b.liten) + '" alt="' + esc(b.tittel) + '" style="aspect-ratio:' + (b.forhold || 1.33) + '">' +
      '<figcaption><b>' + esc(b.tittel) + '</b><span>' + esc([b.fotograf && "Foto: " + b.fotograf, b.lisens, avstTekst(Math.round(b.meter / 10) * 10)].filter(Boolean).join(" · ")) + "</span>" +
      (b.side ? '<a href="' + esc(b.side) + '" target="_blank" rel="noopener">Åpne på Wikimedia Commons ↗</a>' : "") + "</figcaption></figure>";
    const [bGrupper, bGruppeAv] = grupperFor(sortNaa("bilder", "inne"));
    byggRadgrupper(sek, bilder.map((b, i) => ({ b, i, meter: b.meter, kurs: b.kurs })), "inne", bGrupper, bGruppeAv, null, (div, del) => {
      div.className = mosaikk ? "bildeMosaikk" : "bildeKol";
      // mosaikk: blokker på fire (ett stort, to små, ett bredt; annenhver speilet), resten i en mindre blokk – flaten fylles alltid
      if (!mosaikk) { div.innerHTML = del.map(x => BILDE_HTML(x.b, x.i)).join(""); return; }
      let h = "";
      for (let k = 0; k < del.length; k += 4) {
        const bit = del.slice(k, k + 4);
        h += '<div class="bBlokk b' + bit.length + (bit.length === 4 && (k / 4) % 2 ? " speil" : "") + '">' + bit.map(x => BILDE_HTML(x.b, x.i)).join("") + "</div>";
      }
      div.innerHTML = h;
    });
    if (mosaikk) return;
    // stort bilde som ikke lastes: miniatyren brukes i stedet
    sek.querySelectorAll("img").forEach(im => im.addEventListener("error", () => { if (im.src !== im.dataset.liten) im.src = im.dataset.liten; }));
    // bildet du ser på (øverst i synsfeltet) markeres på kartet
    bildeObs = new IntersectionObserver(inn => {
      if (Date.now() < bildeRoTil) return;
      const synlige = inn.filter(x => x.isIntersecting).map(x => +x.target.dataset.bilde);
      if (synlige.length) { const i = Math.min(...synlige); if (i !== bildeApen) { bildeApen = i; tegnBilderKart(); } }
    }, { rootMargin: "0px 0px -60% 0px" });
    sek.querySelectorAll("figure").forEach(f => bildeObs.observe(f));
  }
  function bildeFullSett(paa) {
    document.body.classList.toggle("bildeFull", paa);
    const i = bildeApen; bildeRoTil = Date.now() + 800; byggBilder();
    if (bildeVisning === "kolonne") { const el = liste.querySelector('.bildeKol [data-bilde="' + i + '"]'); if (el) el.scrollIntoView({ block: "start" }); }
    if (!paa) setTimeout(() => { try { kart.resize(); } catch (e) {} const p = minPos || senter; if (p) tegnBoks(p, true); }, 50);
  }
  liste.addEventListener("click", e => {
    if (fane !== "bilder") return;
    if (e.target.closest(".bildeFullKnapp")) { bildeFullSett(!document.body.classList.contains("bildeFull")); return; }
    if (e.target.closest(".bildeKol a")) return;
    // trykk på et bilde i kolonnen: tilbake til mosaikken, med det bildet i syne
    const k = e.target.closest(".bildeKol [data-bilde]");
    if (k) { const i = +k.dataset.bilde; bildeVisning = "mosaikk"; bildeApen = -1; byggBilder(); tegnBilderKart(); const el = liste.querySelector('.bildeMosaikk [data-bilde="' + i + '"]'); if (el) el.scrollIntoView({ block: "center" }); return; }
    const t = e.target.closest(".bildeMosaikk [data-bilde]"); if (t) apneBilde(+t.dataset.bilde);
  });
  // ---- Tabeller i artikler (reiseguide, Wikipedia, Lokalhistoriewiki): vanlige datatabeller (wikitable) viser én linje per celle med «…».
  // Kolonnene deler bredden etter hvor mye tekst de har, og tabellen passer alltid i bredden. Trykk på en kuttet celle åpner hele teksten
  // i et kort (som lenkekortet) med kolonnens overskrift som tittel. Faktabokser og diagramtabeller (klimaboks o.l.) røres ikke. ----
  const KORT_TAB_CSS = `
    table.kTab { display: table !important; table-layout: fixed !important; width: 100% !important; max-width: 100% !important; overflow: visible !important; }
    table.kTab :is(td, th) { white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }
    table.kTab :is(td, th) :is(p, div, ul, ol, li, dl, dd, dt, span, small) { display: inline !important; margin: 0 !important; padding: 0 !important; }
    table.kTab :is(td, th) br { display: none; }
    table.kTab :is(td, th) img { max-height: 1.3em; width: auto; vertical-align: middle; }
    table.kTab .kKutt { cursor: pointer; }`;
  document.head.insertAdjacentHTML("beforeend", "<style>" + KORT_TAB_CSS + "</style>");
  // bilder som bare lenker til sin egen bildefil (veiskilt, flagg, ikoner) er ikke lenker: lenken fjernes, bildet blir stående
  function fjernFillenker(rot) {
    if (!rot) return;
    rot.querySelectorAll("a[href]").forEach(a => {
      if (!a.querySelector("img") || a.textContent.trim()) return;
      let side = ""; try { side = decodeURIComponent(new URL(a.getAttribute("href"), "https://x.org/").pathname.split("/").pop()); } catch (e) { return; }
      if (/^(File|Fil|Image|Bilde|Datei)\s*:/i.test(side) || a.classList.contains("mw-file-description") || a.classList.contains("image")) a.replaceWith(...a.childNodes);
    });
  }
  function kortTabeller(rot) {
    if (!rot) return;
    rot.querySelectorAll("table.wikitable").forEach(t => {
      if (t.querySelector("table, [style*='height']") || t.classList.contains("kTab")) return;
      const rader = [...t.rows]; if (!rader.length) return;
      // rutenett: hvilken kolonne hver celle står i (celler over flere rader regnes med)
      const opptatt = [], kol = new Map(); let antall = 0;
      for (const r of rader) {
        let i = 0;
        for (const c of r.cells) {
          while (opptatt[i] > 0) i++;
          kol.set(c, i);
          if (c.rowSpan > 1) for (let k = 0; k < c.colSpan; k++) opptatt[i + k] = c.rowSpan;
          i += c.colSpan;
        }
        antall = Math.max(antall, i);
        for (let k = 0; k < opptatt.length; k++) if (opptatt[k] > 0) opptatt[k]--;
      }
      if (antall < 2) return;
      // overskrift per kolonne: første rad med minst to overskriftsceller
      const hode = rader.find(r => r.cells.length >= 2 && [...r.cells].every(c => c.tagName === "TH"));
      const navn = [];
      if (hode) for (const c of hode.cells) for (let k = 0; k < c.colSpan; k++) navn[kol.get(c) + k] = c.textContent.replace(/\s+/g, " ").trim();
      // bredde etter innhold: snittlengden på teksten i kolonnen (minst 4, høyst 60 tegn)
      const sum = Array(antall).fill(0), n = Array(antall).fill(0);
      for (const r of rader) for (const c of r.cells) if (c.colSpan === 1) { const i = kol.get(c), l = c.textContent.trim().length; if (l) { sum[i] += l; n[i]++; } }
      const vekt = sum.map((v, i) => Math.min(60, Math.max(4, n[i] ? v / n[i] : 4))), tot = vekt.reduce((a, b) => a + b, 0);
      t.querySelectorAll("colgroup").forEach(g => g.remove());
      const cg = document.createElement("colgroup");
      for (const v of vekt) { const col = document.createElement("col"); col.style.width = (100 * v / tot).toFixed(2) + "%"; cg.appendChild(col); }
      t.prepend(cg);
      t.classList.add("kTab");
      const merk = () => t.querySelectorAll("td, th").forEach(c => c.classList.toggle("kKutt", c.scrollWidth > c.clientWidth + 1));
      try { new ResizeObserver(merk).observe(t); } catch (e) { merk(); }
      t.addEventListener("click", e => {
        if (e.target.closest("a")) return;
        const c = e.target.closest("td, th"); if (!c || !t.contains(c) || c.scrollWidth <= c.clientWidth + 1) return;
        e.preventDefault(); e.stopPropagation();
        const cap = t.caption ? t.caption.textContent.trim() : "";
        visTekstKort(navn[kol.get(c)] || cap || "Tabell", c.innerHTML);
      });
    });
  }
  // ---- Guide (Wikivoyage, engelsk): egen modus. Ikonet i skuffen åpner et lite kort med de tre nærmeste guidene;
  // valgt guide leses til venstre, og stedene i den (med koordinater) vises på kartet til høyre. Krysset i menylinjen avslutter.
  // Kartrammen følger samme metode som ellers: rundt deg, så stor at omtrent 20–40 av stedene kommer innenfor. ----
  const WV_API = "https://en.wikivoyage.org/w/api.php";
  const PRIKKER_TEKST = "· · ·";
  const GUIDE_FARGE = { see: "#4682b4", do: "#808080", buy: "#008080", eat: "#d2691e", drink: "#000000", sleep: "#000080", go: "#a52a2a" };
  const guideEl = document.createElement("section"); guideEl.id = "guide"; guideEl.hidden = true; liste.after(guideEl);
  const guideValg = document.createElement("div"); guideValg.id = "guideValg"; guideValg.hidden = true; document.body.appendChild(guideValg);
  let guideTur = 0;
  async function apneGuideValg() {
    const fra = minPos || senter; if (!fra) return;
    const tur = ++guideTur;
    let liste3 = null, feil = false;
    try {
      const d = await (await hentMedTid(WV_API + "?action=query&format=json&formatversion=2&origin=*&list=geosearch&gsnamespace=0&gslimit=3&gsradius=10000&gscoord=" + fra.lat.toFixed(6) + "%7C" + fra.lon.toFixed(6), {}, 12000)).json();
      liste3 = ((d.query && d.query.geosearch) || []).slice(0, 3);
    } catch (e) { feil = true; }
    if (tur !== guideTur) return;
    guideValg.innerHTML = '<div class="gvKort" role="dialog" aria-label="Velg guide"><p class="gvTit">Wikivoyage</p>' +
      (feil ? '<p class="gvTom">Fikk ikke hentet guider fra Wikivoyage.</p>' : !liste3.length ? '<p class="gvTom">Ingen guider innen 10 km.</p>' :
        liste3.map(g => '<button type="button" data-guide="' + esc(g.title) + '"><b>' + esc(g.title) + "</b><small>" + avstTekst(Math.round(g.dist / 10) * 10) + "</small></button>").join("")) + "</div>";
    guideValg.hidden = false;
  }
  window.apneGuideValg = apneGuideValg; // skuffen ligger i menykoden
  guideValg.addEventListener("click", e => {
    const b = e.target.closest("[data-guide]");
    if (b) { guideValg.hidden = true; startGuide(b.dataset.guide); return; }
    if (!e.target.closest(".gvKort")) guideValg.hidden = true; // trykk utenfor kortet lukker det
  });
  // stedene i guiden: listing-malene i wikiteksten (see, do, eat … og listing/marker) som har koordinater
  function guideSteder(wt) {
    const ut = [], re = /\{\{\s*(see|do|buy|eat|drink|sleep|go|listing|vcard|marker)\s*\|/gi;
    const rens = t => String(t || "").replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, "$1").replace(/'{2,}/g, "").replace(/<[^>]*>/g, "").trim();
    let m;
    while ((m = re.exec(wt))) {
      let d = 0, k = m.index;
      for (; k < wt.length; k++) { if (wt.startsWith("{{", k)) { d++; k++; } else if (wt.startsWith("}}", k)) { d--; k++; if (!d) break; } }
      const indre = wt.slice(m.index + 2, k - 1), deler = []; let dd = 0, cur = "";
      for (let q = 0; q < indre.length; q++) {
        const to = indre.substr(q, 2);
        if (to === "{{" || to === "[[") { dd++; cur += to; q++; continue; }
        if (to === "}}" || to === "]]") { dd--; cur += to; q++; continue; }
        if (indre[q] === "|" && !dd) { deler.push(cur); cur = ""; } else cur += indre[q];
      }
      deler.push(cur);
      const mal = deler[0].trim().toLowerCase(), p = {};
      for (const x of deler.slice(1)) { const e = x.indexOf("="); if (e > 0) p[x.slice(0, e).trim().toLowerCase()] = x.slice(e + 1).trim(); }
      const lat = parseFloat(p.lat), lon = parseFloat(p.long || p.lon);
      re.lastIndex = Math.max(re.lastIndex, k);
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || !rens(p.name)) continue;
      const type = (/^(listing|vcard|marker)$/.test(mal) ? p.type || "" : mal).toLowerCase();
      ut.push({ type, navn: rens(p.name), lat, lon });
    }
    return ut;
  }
  async function startGuide(tittel) {
    const fra = minPos || senter; if (!fra) return;
    const tur = ++guideTur;
    slaaAvAndre("guide");
    guide = { tittel, steder: [], valgt: -1 };
    document.body.classList.add("guideModus");
    guideEl.hidden = false;
    guideEl.innerHTML = '<div class="gHode"><h2 class="gTit">' + esc(tittel) + '</h2><button type="button" class="gFull" title="Guiden i fullskjerm" aria-label="Guiden i fullskjerm">' + guideFsHtml(false) + '</button></div><p class="gUnder">Wikivoyage</p>';
    oppdaterSteder();
    let d;
    try { d = await (await hentMedTid(WV_API + "?action=parse&format=json&formatversion=2&origin=*&redirects=1&disableeditsection=1&disabletoc=1&prop=text%7Cwikitext&page=" + encodeURIComponent(tittel), {}, 20000)).json(); }
    catch (e) { d = null; }
    if (tur !== guideTur || !guide) return;
    if (!d || !d.parse) { guideEl.insertAdjacentHTML("beforeend", '<p class="tom">Fikk ikke hentet guiden fra Wikivoyage.</p>'); return; }
    const steder = guideSteder(d.parse.wikitext || "");
    for (const s of steder) s.meter = avstand(fra, s);
    guide.steder = steder;
    // rammen: rundt deg, så stor at omtrent 20–40 av stedene er innenfor (minst den vanlige rammen, høyst 20 km)
    const sortert = steder.map(s => s.meter).sort((a, b) => a - b);
    const nte = sortert.length ? sortert[Math.min(sortert.length, 30) - 1] : HALF;
    guideR = Math.min(20000, Math.max(HALF, nte * 1.1));
    tegnBoks(fra, true, guideR);
    const side = "https://en.wikivoyage.org/wiki/" + encodeURIComponent(String(d.parse.title || tittel).replace(/ /g, "_"));
    const inn = document.createElement("div"); inn.className = "gInnhold"; inn.innerHTML = d.parse.text || "";
    inn.querySelectorAll("script, style, link, .mw-editsection, .noprint, .mbox, .navbox, .metadata").forEach(x => x.remove());
    inn.querySelectorAll("img").forEach(im => { for (const a of ["src", "srcset"]) { const v = im.getAttribute(a); if (v) im.setAttribute(a, v.replace(/(^|,\s*)\/\//g, "$1https://")); } im.loading = "lazy"; });
    inn.querySelectorAll("a[href]").forEach(a => { const h = a.getAttribute("href"); if (h.startsWith("/")) a.setAttribute("href", "https://en.wikivoyage.org" + h); if (!h.startsWith("#")) { a.target = "_blank"; a.rel = "noopener"; } });
    fjernFillenker(inn); kortTabeller(inn);
    guideEl.querySelector(".gUnder").textContent = "Wikivoyage · " + steder.length + (steder.length === 1 ? " sted" : " steder") + " på kartet";
    guideEl.appendChild(inn);
    guide.steder.forEach((s, i) => { const el = guideNavnEl(i); if (el) { el.dataset.gi = i; el.classList.add("gSted"); } });
    guideEl.insertAdjacentHTML("beforeend", '<p class="gKilde">Fra Wikivoyage: <a href="' + esc(side) + '" target="_blank" rel="noopener">«' + esc(d.parse.title || tittel) + '»</a>. Tekst under CC BY-SA 4.0.</p>');
    tegnGuideKart();
  }
  function tegnGuideKart() {
    const src = kart.getSource && kart.getSource("guide"); if (!src) return;
    src.setData({ type: "FeatureCollection", features: !guide ? [] : guide.steder.map((s, i) => ({ type: "Feature", properties: { i, farge: GUIDE_FARGE[s.type] || "#228b22", valgt: i === guide.valgt }, geometry: { type: "Point", coordinates: [s.lon, s.lat] } })) });
  }
  // trykk på et sted på kartet: markeres, og guiden blar dit stedet er omtalt
  // stedsnavnet i guiden som hører til sted i (merket med data-gi når guiden tegnes)
  function guideNavnEl(i) {
    const navn = guide.steder[i].navn.toLowerCase();
    return [...guideEl.querySelectorAll(".listing-name, .vcard b, .vcard strong, b, strong")].find(x => !x.dataset.gi && x.textContent.trim().toLowerCase().startsWith(navn));
  }
  function guideMerk(i, rull) {
    guide.valgt = i; tegnGuideKart();
    guideEl.querySelectorAll(".gTreff").forEach(x => x.classList.remove("gTreff"));
    const el = guideEl.querySelector('[data-gi="' + i + '"]');
    if (el) { el.classList.add("gTreff"); if (rull) el.scrollIntoView({ block: "center" }); }
  }
  // trykk på et sted på kartet: guiden blar dit
  function guideVisSted(i) { if (guide && guide.steder[i]) guideMerk(i, true); }
  // trykk på et sted i guiden: det markeres på kartet (lenken til stedets nettside åpnes ikke)
  guideEl.addEventListener("click", e => {
    if (!guide) return;
    const el = e.target.closest("[data-gi]");
    if (el) { e.preventDefault(); e.stopPropagation(); guideMerk(+el.dataset.gi, false); return; }
    // alle andre lenker i teksten vises i et kort på siden; ingenting leder ut av guiden
    const a = e.target.closest(".gInnhold a[href], .gKilde a[href]"); if (!a) return;
    const h = a.getAttribute("href"); if (h.startsWith("#")) return;
    e.preventDefault(); e.stopPropagation();
    lenkeKort(a.href, a.textContent.trim());
  });
  // lenkekortet: midt på skjermen, lukkes ved trykk utenfor
  const lenkeEl = document.createElement("div"); lenkeEl.id = "guideLenke"; lenkeEl.hidden = true; document.body.appendChild(lenkeEl);
  lenkeEl.addEventListener("click", e => {
    const g = e.target.closest("[data-guide-apne]");
    if (g) { lenkeEl.hidden = true; startGuide(g.dataset.guideApne); return; }
    if (!e.target.closest(".gvKort")) lenkeEl.hidden = true;
  });
  let lenkeTur = 0;
  async function lenkeKort(url, tekst) {
    const tur = ++lenkeTur, kort = inn => { lenkeEl.innerHTML = '<div class="gvKort glKort" role="dialog">' + inn + "</div>"; lenkeEl.hidden = false; };
    const tit = '<p class="gvTit">' + esc(tekst || url) + "</p>";
    let m = String(url).match(/^tel:(.+)$/i);
    if (m) { const n = decodeURIComponent(m[1]); kort(tit + '<p class="glTekst">' + esc(n) + '</p><a class="glKnapp" href="' + esc(url) + '">Ring</a>'); return; }
    m = String(url).match(/^mailto:(.+)$/i);
    if (m) { const n = decodeURIComponent(m[1].split("?")[0]); kort(tit + '<p class="glTekst">' + esc(n) + '</p><a class="glKnapp" href="' + esc(url) + '">Skriv e-post</a>'); return; }
    m = String(url).match(/^https?:\/\/([a-z-]+)\.(wikivoyage|wikipedia)\.org\/wiki\/([^#?]+)/i);
    if (m && !/^(File|Special|Help|Category|Template|Wikivoyage|Wikipedia):/i.test(decodeURIComponent(m[3]))) {
      const [, sp, wiki, side] = m, navn = decodeURIComponent(side).replace(/_/g, " ");
      kort(tit + '<p class="glTekst">' + PRIKKER_TEKST + "</p>");
      let d = null;
      try { d = await (await hentMedTid("https://" + sp + "." + wiki + ".org/api/rest_v1/page/summary/" + side, {}, 10000)).json(); } catch (err) {}
      if (tur !== lenkeTur) return;
      const bilde = d && d.thumbnail && d.thumbnail.source;
      kort('<p class="gvTit">' + esc((d && d.title) || navn) + '</p>' + '<div class="glRad">' + (bilde ? '<img class="glBilde" src="' + esc(bilde) + '" alt="">' : "") +
        '<p class="glTekst">' + esc((d && d.extract) || "Fikk ikke hentet innledningen.") + "</p></div>" +
        (wiki === "wikivoyage" && sp === "en" ? '<button type="button" class="glKnapp" data-guide-apne="' + esc((d && d.title) || navn) + '">Åpne guiden</button>' : "") +
        '<p class="glKilde">Fra ' + (wiki === "wikivoyage" ? "Wikivoyage" : "Wikipedia") + ' · <a href="' + esc(url) + '" target="_blank" rel="noopener">åpne nettsiden ↗</a></p>');
      return;
    }
    kort(tit + '<p class="glTekst glUrl">' + esc(url) + '</p><a class="glKnapp" href="' + esc(url) + '" target="_blank" rel="noopener">Åpne nettsiden ↗</a>');
  }
  // hele teksten fra en tabellcelle i lenkekortet; lenker inni åpnes i ny fane
  function visTekstKort(tittel, html) {
    lenkeTur++;
    lenkeEl.innerHTML = '<div class="gvKort glKort" role="dialog"><p class="gvTit">' + esc(tittel) + '</p><div class="glTekst glCelle"></div></div>';
    const t = lenkeEl.querySelector(".glCelle"); t.innerHTML = html;
    t.querySelectorAll("a[href]").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
    lenkeEl.hidden = false;
  }
  function avsluttGuide() {
    if (!guide) return;
    guideTur++; guide = null; guideR = 0;
    document.body.classList.remove("guideModus", "guideFull");
    guideEl.hidden = true; guideEl.replaceChildren();
    tegnGuideKart(); oppdaterMalestokk();
    const p = minPos || senter; if (p) tegnBoks(p, true);
    oppdaterSteder();
    try { kart.resize(); } catch (e) {}
  }
  window.avsluttGuide = avsluttGuide;
  // krysset i menylinjen avslutter guidemodus (når menyen ikke er åpen)
  document.addEventListener("click", e => {
    if (!guide || !e.target.closest("#sokLukk") || document.body.classList.contains("menyApen")) return;
    e.preventDefault(); e.stopImmediatePropagation(); avsluttGuide();
  }, true);
  // guidens egen fullskjerm (knappen ved tittelen): guiden legger seg over kartet, også stående; nytt trykk gir kartet tilbake
  const GFS_UT = '<path d="M4 8v-2a2 2 0 0 1 2 -2h2"/><path d="M4 16v2a2 2 0 0 0 2 2h2"/><path d="M16 4h2a2 2 0 0 1 2 2v2"/><path d="M16 20h2a2 2 0 0 0 2 -2v-2"/>';
  const GFS_INN = '<path d="M15 19v-2a2 2 0 0 1 2 -2h2"/><path d="M15 5v2a2 2 0 0 0 2 2h2"/><path d="M5 15h2a2 2 0 0 1 2 2v2"/><path d="M5 9h2a2 2 0 0 0 2 -2v-2"/>';
  const guideFsHtml = paa => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + (paa ? GFS_INN : GFS_UT) + "</svg>";
  guideEl.addEventListener("click", e => {
    const b = e.target.closest(".gFull"); if (!b) return;
    const paa = !document.body.classList.contains("guideFull");
    document.body.classList.toggle("guideFull", paa);
    b.innerHTML = guideFsHtml(paa); b.title = paa ? "Vis kartet igjen" : "Guiden i fullskjerm"; b.setAttribute("aria-label", b.title);
    if (!paa) setTimeout(() => { try { kart.resize(); } catch (err) {} const p = minPos || senter; if (p && guide) tegnBoks(p, true, guideR); }, 50);
  });
  // ---- Wikipedia-søk (norsk): ikon 2 i skuffen åpner et kort midt på skjermen med søkefelt; treffene kommer mens du skriver,
  // og et treff åpnes i appens Wikipedia-leser. Trykk utenfor kortet lukker det. ----
  const wikiSokEl = document.createElement("div"); wikiSokEl.id = "wikiSok"; wikiSokEl.hidden = true; document.body.appendChild(wikiSokEl);
  wikiSokEl.innerHTML = '<div class="gvKort wsKort" role="dialog" aria-label="Søk i Wikipedia"><p class="gvTit">Wikipedia</p><input type="search" class="wsFelt" placeholder="Søk i norsk Wikipedia" autocomplete="off"><div class="wsTreff"></div></div>';
  const wsFelt = wikiSokEl.querySelector(".wsFelt"), wsTreff = wikiSokEl.querySelector(".wsTreff");
  let wsTur = 0, wsTimer = null;
  window.apneWikiSok = () => { wikiSokEl.hidden = false; wsFelt.focus(); wsFelt.select(); };
  wikiSokEl.addEventListener("click", e => {
    const b = e.target.closest("[data-ws]");
    if (b) { wikiSokEl.hidden = true; leserApne("https://no.wikipedia.org/wiki/" + encodeURIComponent(b.dataset.ws.replace(/ /g, "_")), true); return; }
    if (!e.target.closest(".gvKort")) wikiSokEl.hidden = true;
  });
  wsFelt.addEventListener("keydown", e => { if (e.key === "Escape") wikiSokEl.hidden = true; if (e.key === "Enter") { e.preventDefault(); const f = wsTreff.querySelector("[data-ws]"); if (f) f.click(); } });
  wsFelt.addEventListener("input", () => {
    clearTimeout(wsTimer);
    const q = wsFelt.value.trim(), tur = ++wsTur;
    if (!q) { wsTreff.replaceChildren(); return; }
    wsTimer = setTimeout(async () => {
      let sider = null;
      try {
        const d = await (await hentMedTid("https://no.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&generator=prefixsearch&gpslimit=8&prop=description%7Cpageimages&piprop=thumbnail&pithumbsize=80&gpssearch=" + encodeURIComponent(q), {}, 8000)).json();
        sider = ((d.query && d.query.pages) || []).sort((a, b) => (a.index || 0) - (b.index || 0));
        // ingen treff på begynnelsen av titler: vanlig fritekstsøk
        if (!sider.length) {
          const d2 = await (await hentMedTid("https://no.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&list=search&srlimit=8&srprop=&srsearch=" + encodeURIComponent(q), {}, 8000)).json();
          sider = ((d2.query && d2.query.search) || []).map(x => ({ title: x.title }));
        }
      } catch (e) {}
      if (tur !== wsTur) return;
      wsTreff.innerHTML = sider === null ? '<p class="gvTom">Fikk ikke søkt i Wikipedia nå.</p>' : !sider.length ? '<p class="gvTom">Ingen treff.</p>' :
        sider.map(x => '<button type="button" data-ws="' + esc(x.title) + '">' + (x.thumbnail ? '<img src="' + esc(x.thumbnail.source) + '" alt="">' : '<span class="wsTom"></span>') + '<span class="wsTekst"><b>' + esc(x.title) + "</b>" + (x.description ? "<small>" + esc(x.description) + "</small>" : "") + "</span></button>").join("");
    }, 250);
  });
  // Bare én verktøyfunksjon om gangen (huskeliste, linjal).
  // Unntak som kan kombineres med alt: fotspor, fullskjerm, mørk modus (og visningsmodus, som er et kartvalg).
  function slaaAvAndre(unntatt) {
    setTimeout(oppdaterSteder, 0);
    if (unntatt !== "huske" && fane === "huske") byttFane(forFane);
    if (unntatt !== "guide" && guide) avsluttGuide();
  }
  // ---- Leser: Wikipedia-artikler leses i appen (venstre panel). Kartet står i ro. ----
  const leser = document.getElementById("leser"), leserInnhold = leser.querySelector(".leserInnhold"), leserWiki = leser.querySelector(".leserWiki");
  // Artikkelen vises i en egen shadow DOM med Wikipedias egen CSS (wikiens felles stilark + malenes egne stiler i artikkelen).
  // Da tegner faktabokser og tabeller seg slik Wikipedia mener, og stilene lekker verken inn i eller ut av appen.
  const leserRot = leserInnhold.attachShadow({ mode: "open" });
  const LESER_CSS = `
    :host { display: block; }
    /* mørk modus i artikkelen (Wikipedias egne farger): lysheten snus med fargetonen beholdt; bilder snus tilbake */
    :host(.mork) { filter: invert(.88) hue-rotate(180deg); }
    :host(.mork) img, :host(.mork) video, :host(.mork) picture { filter: hue-rotate(180deg) invert(1); }
    .wp-tittel { font: 1.8em/1.375 "Linux Libertine", Georgia, Times, serif; margin: 16px 0 .25em; padding-bottom: 2px; border-bottom: 1px solid #a2a9b1; color: #202122; }
    .tom { color: #5f6368; }
    .mw-parser-output { font-size: 16px; line-height: 1.6; color: #202122; }
    .mw-parser-output::after { content: ""; display: block; clear: both; }
    .mw-parser-output h2 { font: 1.5em/1.375 "Linux Libertine", Georgia, Times, serif; margin: 1em 0 .25em; padding-bottom: 2px; border-bottom: 1px solid #a2a9b1; overflow: hidden; }
    .mw-parser-output h3 { font-size: 1.2em; font-weight: bold; line-height: 1.6; margin: .3em 0 0; padding-top: .5em; overflow: hidden; }
    .mw-parser-output h4 { font-size: 1em; font-weight: bold; margin: .3em 0 0; }
    .mw-parser-output p { margin: .5em 0 1em; }
    .mw-parser-output ul, .mw-parser-output ol { margin: .3em 0 0; padding: 0 0 0 1.6em; }
    .mw-parser-output > ul, .mw-parser-output > ol, .mw-parser-output section > ul, .mw-parser-output section > ol { display: flow-root; }
    .mw-parser-output img { max-width: 100%; height: auto; vertical-align: middle; }
    .mw-parser-output a { color: var(--faneFarge, #3366cc); text-decoration: none; font-weight: 500; }
    .mw-parser-output a:hover { text-decoration: underline; }
    /* reserve hvis wikiens stilark ikke laster: :where gir null spesifisitet, så Wikipedias egne regler vinner */
    :where(.mw-parser-output) :where(table.infobox, table.infoboks) { width: 22em; padding: .2em; background: #f8f9fa; border: 1px solid #a2a9b1; font-size: 88%; line-height: 1.5em; border-spacing: 3px; }
    :where(.mw-parser-output) :where(table.infobox, table.infoboks) :where(th) { text-align: left; }
    :where(.mw-parser-output) :where(figure[typeof*="mw:File/Thumb"], figure[typeof*="mw:File/Frame"]) { border: 1px solid #c8ccd1; background: #f8f9fa; padding: 3px; width: min-content; max-width: 100%; box-sizing: border-box; }
    :where(.mw-parser-output) :where(figcaption) { font-size: 88%; line-height: 1.4; padding: 3px; min-width: 160px; }
    :where(.mw-parser-output) :where(table.wikitable) { background: #f8f9fa; border: 1px solid #a2a9b1; border-collapse: collapse; }
    :where(.mw-parser-output) :where(.wikitable td, .wikitable th) { border: 1px solid #a2a9b1; padding: .2em .4em; }
    /* speilvendt: faktaboks og bilder til venstre, teksten flyter til høyre */
    .mw-parser-output table.infobox, .mw-parser-output table.infoboks, .mw-parser-output table[class*="infobox"] { float: left !important; clear: left !important; margin: .5em 1.2em .5em 0 !important; max-width: 100%; }
    .mw-parser-output figure[typeof*="mw:File/Thumb"], .mw-parser-output figure[typeof*="mw:File/Frame"], .mw-parser-output .thumb.tright { float: left !important; clear: left !important; margin: .5em 1.4em 1.3em 0 !important; }
    .mw-parser-output figure.mw-halign-center, .mw-parser-output figure.mw-halign-none { float: none !important; margin: .5em auto 1.3em !important; }
    /* D: én spalte, Manrope, stor tittel, ingress, bilder og faktabokser i full bredde */
    .lMeta { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin: -8px 0 14px; font: 600 12px/1.4 Manrope, Arial, sans-serif; color: #3c4043; }
    .lChip { background: #f1f3f4; border-radius: 12px; padding: 3px 10px; white-space: nowrap; }
    .lMeta .kMerke { width: 16px; height: 16px; font-size: 10px; }
    .lMeta span:last-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .lAapne { margin: 24px 0 0; font: 700 14px Manrope, Arial, sans-serif; }
    .lAapne a { color: var(--faneFarge, #1a73e8); text-decoration: none; }
    .lFakta { width: 100%; margin: 0 0 1.2em; font-size: 14px; }
    .lFakta th { width: 38%; text-align: left; font-weight: 600; color: #5f6368; }
    .lKred { margin: 4px 0 0; font: 12px/1.4 Manrope, Arial, sans-serif; color: #80868b; }
    /* tittelen krymper med leserens bredde (34 px på bred skjerm, ned til 22 px), og lange ord deles med bindestrek */
    .wp-tittel { hyphens: auto; overflow-wrap: anywhere; font: 800 clamp(20px, 4.2cqi, 28px)/1.2 Manrope, Arial, sans-serif !important; letter-spacing: -.01em; margin: 14px 0 16px !important; padding: 0 !important; border: 0 !important; color: #202124; }
    .mw-parser-output { font-family: Manrope, Arial, sans-serif !important; font-size: 15px; line-height: 1.65; color: #202124; }
    .mw-parser-output, .lNevnt { hyphens: auto; overflow-wrap: break-word; }
    .mw-parser-output p.ingress { font-size: clamp(16px, 2.8cqi, 18px); line-height: 1.55; font-weight: 500; margin-top: 0; }
    .mw-parser-output h2 { font: 800 19px/1.3 Manrope, Arial, sans-serif !important; border: 0 !important; margin: 1.5em 0 .4em !important; }
    .mw-parser-output h3 { font: 800 17px/1.35 Manrope, Arial, sans-serif !important; margin: 1.2em 0 .3em !important; }
    .mw-parser-output table.infobox, .mw-parser-output table.infoboks, .mw-parser-output table[class*="infobox"] { float: none !important; clear: both !important; width: 100% !important; margin: .5em 0 1.4em !important; }
    .mw-parser-output figure, .mw-parser-output .thumb, .mw-parser-output .thumb.tright { float: none !important; clear: both !important; margin: .5em 0 1.4em !important; }
    /* enkelt: bilder i teksten står alene i full bredde i sine egne proporsjoner, med bildeteksten under – teksten flyter aldri rundt */
    .mw-parser-output :is(figure, figure[typeof], .thumb, .thumb.tright, .thumb.tleft) { float: none !important; clear: both !important; width: auto !important; max-width: 100% !important; margin: .4em 0 1.3em !important; padding: 0 !important; border: 0 !important; background: none !important; }
    .mw-parser-output :is(figure, .thumb) .thumbinner { width: auto !important; max-width: 100% !important; border: 0 !important; }
    .mw-parser-output :is(figure, .thumb) img { display: block; width: auto !important; max-width: 100% !important; height: auto !important; max-height: min(55vh, 420px) !important; border: 0 !important; }
    .mw-parser-output :is(figure, .thumb) img { border-radius: 10px; }
    .mw-parser-output :is(figcaption, .thumbcaption) { padding: 6px 0 0 !important; min-width: 0 !important; font-size: 12.5px !important; line-height: 1.4; color: #5f6368; }
    .lHero { display: block; width: 100%; height: auto; margin: 0 0 2px; border-radius: 12px; }   /* bredt hovedbilde over tittelen, egne proporsjoner */
    .lVed { display: flex; gap: 14px; align-items: flex-start; margin: 0 0 14px; }
    .lVedBilde { width: clamp(96px, 32%, 160px) !important; height: auto !important; max-height: 240px; object-fit: cover; object-position: 50% 15%; border-radius: 12px; flex: none; display: block; }
    .lVed p.ingress { margin: 0 !important; flex: 1; min-width: 0; font: 500 clamp(15px, 2.6cqi, 17px)/1.55 Manrope, Arial, sans-serif; color: #202124; hyphens: auto; overflow-wrap: break-word; }
    .lVed p.ingress a { color: var(--faneFarge, #3366cc); text-decoration: none; font-weight: 500; }
    .lNevnt { margin: 36px 0 0; padding: 18px 0 0; border-top: 2px solid #202124; font-family: Manrope, Arial, sans-serif; }
    .lNevnt h2 { margin: 0 0 2px; font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: .04em; }
    .lNevnt .lnUnder { margin: 0; font-size: 13px; color: #5f6368; }
    .lNevnt ul { list-style: none; margin: 0; padding: 0; }
    .lNevnt li { padding: 16px 0; border-bottom: 1px solid #eceff1; }
    .lnKilde { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; color: #5f6368; }
    .lNevnt h3 { margin: 6px 0; font-size: 18px; font-weight: 800; }
    .lNevnt p { margin: 0; font-size: 15px; line-height: 1.65; color: #3c4043; }
    .lNevnt p b { background: #fef7e0; font-weight: 700; color: #202124; }
    .lNevnt p.venter { color: #80868b; }
    .lNevnt a.lnLes { text-decoration: none; display: inline-block; margin-top: 8px; font-size: 14px; font-weight: 700; color: #1a73e8; }
    .lnMer { margin-top: 12px; padding: 0; border: 0; background: none; color: #1a73e8; font: 700 14px Manrope, Arial, sans-serif; cursor: pointer; }
    .lnMer:hover { text-decoration: underline; }
    .kMerke { width: 22px; height: 22px; flex: none; display: inline-flex; align-items: center; justify-content: center; color: #fff; }
    .kMerke.w { background: #fff; color: #202124; box-shadow: inset 0 0 0 1px #c8ccd1; font: 700 13px/1 Georgia, serif; }
    .kMerke.l { background: #7b1fa2; }
    .kMerke.k { background: #8d5a2b; }
    /* minste visning (halv skjerm på telefon): bilder skaleres ned med riktige proporsjoner (aldri strukket) */
    @container (max-width: 520px) {
      .mw-parser-output img { width: auto !important; height: auto !important; max-width: 100% !important; max-height: 180px !important; }
      .mw-parser-output figure, .mw-parser-output .thumbinner { width: auto !important; }
    }
    @container (max-width: 560px) {
      .mw-parser-output table.infobox, .mw-parser-output table.infoboks, .mw-parser-output table[class*="infobox"] { float: none !important; width: 100% !important; margin: .5em 0 1em !important; }
      .mw-parser-output figure, .mw-parser-output .thumb { float: none !important; margin: .5em auto 1em !important; }
    }`;
  const LHW_MERKE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8v4l2 2"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>';
  const KM_MERKE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10l10-6 10 6"/></svg>';
  // kildemerke: true = Lokalhistoriewiki, "km" = Riksantikvaren (kulturminne), ellers Wikipedia
  function kildeMerke(lhw) { return lhw === "km" ? '<span class="kMerke k">' + KM_MERKE + "</span>" : lhw ? '<span class="kMerke l">' + LHW_MERKE + "</span>" : '<span class="kMerke w" aria-hidden="true">W</span>'; }
  function leserSett(tittel, kropp, sp) {
    const css = sp ? '<link rel="stylesheet" href="https://' + sp + '.wikipedia.org/w/load.php?lang=' + sp + '&modules=site.styles%7Cext.cite.styles%7Cmediawiki.page.gallery.styles&only=styles&skin=vector">' : "";
    leserRot.innerHTML = css + "<style>" + LESER_CSS + KORT_TAB_CSS + "</style>" + (tittel ? '<h1 class="wp-tittel">' + esc(tittel) + '</h1><p class="lMeta">' + String(leserMeta || "").split(" · ").concat(leserKildeNavn).filter(Boolean).map(x => '<span class="lChip">' + esc(x) + "</span>").join("") + "</p>" : "") + '<div class="mw-parser-output">' + (kropp || "") + "</div>" +
      (tittel && leserUrl ? '<p class="lAapne"><a href="' + esc(leserUrl) + '" target="_blank" rel="noopener">Åpne på ' + esc(leserAapne) + " ↗</a></p>" : "") + (tittel && leserLisens ? '<p class="lKred">' + esc(leserLisens) + "</p>" : "");
    const artikkel = leserRot.querySelector(".mw-parser-output"); fjernFillenker(artikkel); kortTabeller(artikkel);
    if (tittel) leserHero(artikkel);
  }
  // bredt hovedbilde (minst 1,3 : 1; faktaboksens, ellers det første bildet med tekst) løftes opp over tittelen i hele bredden.
  // Høye og kvadratiske bilder står til venstre for ingressen.
  function leserHero(artikkel) {
    const stor = im => (+im.getAttribute("width") || 0) >= 120 && !/\.svg/i.test(im.getAttribute("src") || "");
    const boks = artikkel.querySelector("table.infobox, table.infoboks, table[class*='infobox']");
    const boksIm = boks ? [...boks.querySelectorAll("img")].find(stor) : null;
    const im = boksIm || [...artikkel.querySelectorAll("figure img, .thumb img")].find(stor);
    const t = leserRot.querySelector(".wp-tittel");
    if (!im || !t) return;
    const fjern = () => { if (im === boksIm) { const tr = im.closest("tr"); if (tr && !tr.textContent.trim()) tr.remove(); else im.remove(); } else (im.closest("figure, .thumb") || im).remove(); };
    // høyt eller kvadratisk bilde: til venstre for ingressen (bildet tas ut av faktaboksen, faktaene blir stående)
    if ((+im.getAttribute("width") || 0) / (+im.getAttribute("height") || 1) < 1.3) {
      const ing = artikkel.querySelector("p.ingress") || [...artikkel.querySelectorAll("p")].find(p => p.textContent.trim().length > 40);
      if (!ing) return;
      const rad = document.createElement("div"), b = document.createElement("img");
      rad.className = "lVed"; b.className = "lVedBilde"; b.alt = im.alt || ""; b.src = im.getAttribute("src") || "";
      ing.classList.add("ingress"); rad.append(b, ing);
      (leserRot.querySelector(".lMeta") || t).after(rad); fjern();
      return;
    }
    const src = im.getAttribute("src") || "", h = document.createElement("img");
    h.className = "lHero"; h.alt = im.alt || "";
    h.src = /\/thumb\//.test(src) ? src.replace(/\/(\d+)px-([^/]+)$/, (m, b, f) => "/" + Math.max(+b, 960) + "px-" + f) : src;
    h.onerror = () => { h.onerror = null; h.src = src; };
    t.before(h); fjern();
  }
  let leserListeY = 0;
  document.getElementById("kort").appendChild(leser);
  let leserStabel = [], leserTur = 0, leserMeta = "", leserMetaUrl = "", leserMetaLagret = "", leserNevnt = null, leserKildeNavn = "", leserUrl = "", leserAapne = "", leserLisens = "";
  function leserDel(url) {
    const km = String(url).match(/#km:(.+)$/);
    if (km) { const id = decodeURIComponent(km[1]), k = kmLeser.get(id); return { km: true, id, tittel: (k && k.navn) || "Fredet bygning" }; }
    const l = String(url).match(/^https?:\/\/(?:www\.)?lokalhistoriewiki\.no\/wiki\/([^#?]+)/i);
    if (l) return { lhw: true, tittel: decodeURIComponent(l[1]) };
    const m = String(url).match(/^https?:\/\/([a-z-]+)\.(?:m\.)?wikipedia\.org\/wiki\/([^#?]+)/i);
    return m ? { sp: m[1], tittel: decodeURIComponent(m[2]) } : null;
  }
  let leserStoppFor = null;   // arkets stilling før artikkelen ble åpnet (stående); settes tilbake når leseren lukkes
  async function leserApne(url, nyStabel) {
    const w = leserDel(url); if (!w) { window.open(url, "_blank", "noopener"); return; }
    if (nyStabel) leserStabel = []; leserStabel.push(url);
    const tur = ++leserTur;
    if (leser.hidden) { leserListeY = window.scrollY; leser.hidden = false; document.body.classList.add("leserApen"); }
    if (leser.classList.contains("full")) leser.scrollTop = 0; else { window.scrollTo(0, 0); document.getElementById("kort").scrollTop = 0; }
    // stående: artikkelen leses i arket, som trekkes helt opp (kan dras ned i topplinja)
    if (nyStabel && document.body.classList.contains("staaende") && window.arkStopp && window.arkStoppNaa && window.arkStoppNaa() !== "hoy") { leserStoppFor = window.arkStoppNaa(); window.arkStopp("hoy"); }
    leserWiki.href = url;
    leserWiki.textContent = "Åpne på nettsiden ↗";
    leser.querySelector(".leserTittel").textContent = w.tittel.replace(/_/g, " ").replace(/\s*\(.*\)$/, "");
    leserKildeNavn = w.km ? "Riksantikvaren" : w.lhw ? "Lokalhistoriewiki" : "Wikipedia" + (w.sp && w.sp !== "no" ? " (" + (WIKI_NAVN[w.sp] || w.sp) + ")" : ""); leserUrl = url;
    leserAapne = w.lhw ? "Lokalhistoriewiki" : "Wikipedia"; leserLisens = "Fra " + leserKildeNavn + ". Tekst under CC BY-SA 4.0.";
    // brikkene under tittelen: hva stedet er og hvor langt unna – bare for artikkelen som ble åpnet fra stedet, ikke for lenker videre
    if (nyStabel) {
      leserMetaUrl = url;
      const st = valgt ? kjente().find(x => x.id === valgt) : null;
      leserMeta = st && Number.isFinite(st.meter) ? [st.type === "adresse" ? "Adresse" : st.type === "lhw" || st.type === "wikipedia" ? "" : kategoriAv(st.type), avstTekst(Math.round(st.meter)) + " fra deg"].filter(Boolean).join(" · ") : "";
      leserMetaLagret = leserMeta;
    } else leserMeta = url === leserMetaUrl ? leserMetaLagret : "";

    leserNevnt = null;
    if (w.km) {
      const k = kmLeser.get(w.id);
      if (!k) { leserUrl = ""; leserLisens = ""; leserSett(w.tittel, '<p class="tom">Fant ikke kulturminnet.</p>'); return; }
      leserUrl = Object.values(k).find(v => typeof v === "string" && /^https?:\/\/(www\.)?kulturminnesok\.no\//.test(v)) || "";
      leserAapne = "Kulturminnesøk"; leserLisens = "Fra Riksantikvaren, Freda bygninger. Norsk lisens for offentlige data (NLOD).";
      const deler = kmTekst(k).split(/\n+/).map(x => x.trim()).filter(Boolean);
      const fakta = [["Vern", (VERNETYPE[k.vernetype] || "Fredet") + (k.vernedato ? " " + String(k.vernedato).slice(0, 4) : "")], ["Bygget", k.kulturminneDateringEksakt], ["Bygningsnummer", k.bygningsnummer]].filter(f => f[1]);
      leserSett(k.navn || "Fredet bygning",
        (deler[0] ? '<p class="ingress">' + esc(deler[0]) + "</p>" : "") +
        (fakta.length ? '<table class="wikitable lFakta">' + fakta.map(([a, b]) => "<tr><th>" + esc(a) + "</th><td>" + esc(String(b)) + "</td></tr>").join("") + "</table>" : "") +
        deler.slice(1).map(x => "<p>" + esc(x) + "</p>").join(""));
      const nn = String(k.navn || "").replace(/\s*\(.*\)$/, "").trim();
      if (nn.length >= 4 && !NEVNT_GENERELL.has(nn.toLowerCase())) leserNevntLast(nn, tur);
      return;
    }
    leserSett(w.tittel.replace(/_/g, " "), '<p class="tom"></p>', w.sp);
    try {
      let html;
      if (w.lhw) {
        const d = await (await fetch(LHW_API + "?action=parse&format=json&origin=*&prop=text&redirects=1&disableeditsection=1&disabletoc=1&page=" + encodeURIComponent(w.tittel.replace(/_/g, " ")))).json();
        html = d.parse && d.parse.text && d.parse.text["*"];
        if (!html) throw new Error("tom");
      } else {
        const svar = await fetch("https://" + w.sp + ".wikipedia.org/api/rest_v1/page/html/" + encodeURIComponent(w.tittel.replace(/ /g, "_")));
        if (!svar.ok) throw new Error("HTTP " + svar.status);
        html = await svar.text();
      }
      if (tur !== leserTur) return;
      const doc = new DOMParser().parseFromString(html, "text/html");
      doc.querySelectorAll("#toc, .toc, .mw-editsection, .catlinks, .printfooter").forEach(n => n.remove());
      doc.querySelectorAll("script, link, meta, iframe, object, embed, form, input, button, .mw-editsection, .navbox, .metadata, .noprint, .mw-empty-elt, sup.mw-ref, .mw-references-wrap, [role=navigation], .hatnote").forEach(n => n.remove());
      // kart fra Wikipedia (Kartographer) kan ikke vises utenfor Wikipedia: fjernes helt, med tilhørende «Kart»-rad i faktaboksen
      for (const m of doc.body.querySelectorAll('.mw-kartographer-map, .mw-kartographer-container, [typeof*="mw:Extension/mapframe"], [typeof*="mw:Extension/maplink"], img[src*="maps.wikimedia.org"]')) {
        if (!m.isConnected) continue;
        const tr = m.closest("tr");
        if (tr) { const f = tr.previousElementSibling; if (f && /^\s*(kart|map|plassering|beliggenhet)\s*$/i.test(f.textContent)) f.remove(); tr.remove(); }
        else (m.closest(".mw-kartographer-container, figure, [typeof*=\"mw:File\"]") || m).remove();
      }
      for (const el of doc.body.querySelectorAll("*")) for (const at of [...el.attributes]) { if (/^on/i.test(at.name) || (/^(href|src|xlink:href|action|formaction)$/i.test(at.name) && /^\s*javascript:/i.test(at.value))) el.removeAttribute(at.name); }
      for (const img of doc.body.querySelectorAll("img")) {
        for (const a of ["src", "srcset"]) { let v = img.getAttribute(a); if (!v) continue; v = v.replace(/(^|,\s*)\/\//g, "$1https://"); if (w.lhw) v = v.replace(/(^|,\s*)\/(?!\/)/g, "$1https://lokalhistoriewiki.no/"); img.setAttribute(a, v); }
        img.loading = "lazy";
      }
      for (const a of doc.body.querySelectorAll("a[href]")) {
        const h = a.getAttribute("href");
        if (w.lhw && /^\/wiki\//.test(h)) { a.setAttribute("href", "https://lokalhistoriewiki.no" + h); a.classList.add("leserIntern"); }
        else if (w.lhw && /^\//.test(h)) { a.setAttribute("href", "https://lokalhistoriewiki.no" + h); a.target = "_blank"; a.rel = "noopener"; }
        else if (/^\.\//.test(h)) { a.setAttribute("href", "https://" + w.sp + ".wikipedia.org/wiki/" + h.slice(2)); a.classList.add("leserIntern"); }
        else if (/^javascript:/i.test(h)) a.removeAttribute("href");
        else { a.target = "_blank"; a.rel = "noopener"; }
      }
      // første avsnitt med tekst blir ingress
      const ing = [...doc.body.querySelectorAll("p")].find(p => p.textContent.trim().length > 40 && !p.closest("table, figure, .infobox, .infoboks"));
      if (ing) { ing.classList.add("ingress"); const rot = doc.body.querySelector(".mw-parser-output") || doc.body; const forst = rot.querySelector("section") || rot; forst.insertBefore(ing, forst.firstChild); }
      leserSett(w.tittel.replace(/_/g, " "), doc.body.innerHTML, w.sp);
      // «… er også nevnt i» nederst: hele avsnittet der navnet står
      const nn = w.tittel.replace(/_/g, " ").replace(/\s*\(.*\)$/, "").trim();
      if (nn.length >= 4 && !NEVNT_GENERELL.has(nn.toLowerCase())) leserNevntLast(nn, tur);
      for (const tr of leserRot.querySelectorAll("tr")) if (!tr.textContent.trim() && !tr.querySelector("img")) tr.remove();
    } catch (e) {
      if (tur !== leserTur) return;
      leserSett(w.tittel.replace(/_/g, " "), '<p class="tom">Fikk ikke hentet artikkelen nå. Bruk «Åpne på nettsiden» øverst.</p>', w.sp);
    }
  }
  // Artikkel i fullskjerm
  function leserRetning(fri) {
    document.body.classList.toggle("leserFull", fri);
  }
  function leserTilbake() {
    leserStabel.pop();
    if (leserStabel.length) { const u = leserStabel.pop(); leserApne(u, false); }
    else { leserTur++; leser.hidden = true; leserRot.replaceChildren(); document.body.classList.remove("leserApen"); if (leserStoppFor && window.arkStopp && document.body.classList.contains("staaende")) window.arkStopp(leserStoppFor); leserStoppFor = null; if (leser.classList.contains("full")) { leser.classList.remove("full"); leserRetning(false); } window.scrollTo(0, leserListeY); }
  }
  // bilder som ikke lar seg laste fjernes, så det ikke står tomme bokser igjen
  leserRot.addEventListener("error", e => {
    const img = e.target; if (!img || img.tagName !== "IMG") return;
    const tr = img.closest("tr");
    if (tr && !tr.textContent.trim()) tr.remove();
    else (img.closest("figure, [typeof*=\"mw:File\"]") || img).remove();
  }, true);
  leser.addEventListener("click", e => {
    if (e.target.closest(".leserTilbake")) { leserTilbake(); return; }
    const fk = e.target.closest(".leserFull");
    if (fk) { const y = leser.classList.contains("full") ? leser.scrollTop : window.scrollY; const p = leser.classList.toggle("full"); if (p) leser.scrollTop = y; else window.scrollTo(0, y); fk.setAttribute("aria-pressed", String(p)); fk.setAttribute("aria-label", p ? "Avslutt fullskjerm" : "Fullskjerm"); leserRetning(p); return; }
    // klikk inne i artikkelen kommer fra shadow DOM: bruk det egentlige målet
    const mal = e.composedPath()[0], a = mal && mal.closest ? mal.closest("a.leserIntern") : null;
    if (mal && mal.closest && mal.closest(".lnMer") && leserNevnt) { leserNevnt.vist += 3; leserNevntTegn(leserTur); return; }
    if (a && !/[?&]action=|\/wiki\/(Fil|File|Spesial|Special|Kategori|Category):/i.test(a.href)) { e.preventDefault(); leserApne(a.href, false); }
  });
  // Wikipedia-artikler (og Les-lenken i Lagret) åpnes i leseren
  document.addEventListener("click", e => {
    const a = e.target.closest("a.leseArt, a.huskLes, .nevntListe a"); if (!a || !leserDel(a.href)) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
    e.preventDefault(); e.stopPropagation();
    leserApne(a.href, true);
  }, true);
  // rydd bort mellomlageret fra den fjernede Områder-fanen
  try { ["v1", "v2", "v3", "v4", "v5"].forEach(v => localStorage.removeItem("rundt-meg-omrader-" + v)); } catch (e) {}
  const KOMPASS = ["nord", "nordøst", "øst", "sørøst", "sør", "sørvest", "vest", "nordvest"];
  async function sokEtter(tekst, valgtSted) {
    katR = 0;
    // søk fra Lagret (⊥): gå tilbake til vanlig visning, ellers skjules treffene på kartet
    if (fane === "huske") byttFane(forFane || "steder");
    const flate = document.getElementById("sokFlate");
    if (!minPos) { sokStatus.textContent = "Finn posisjonen din først."; flate.classList.remove("skjult"); return; }
    // tomt søkefelt + Søk: avslutt søket og gå tilbake til min posisjon
    if (!tekst.trim()) { flate.classList.add("skjult"); sokAktiv = false; finnMeg(); return; }
    const pos = { lat: minPos.lat, lon: minPos.lon };
    const tur = ++henter;
    sokAktiv = true;
    senter = pos;
    tegnBoks(pos, true);
    valgt = null;
    aktivKat = null;
    aktivIds = null;
    stederNaa = [];
    oppdaterSteder();
    await sokVenter("Søker etter «" + tekst + "» …");
    const ord = tekst.trim().toLowerCase().split(/\s+/);
    const joker = tekst.includes("*");
    try {
      // med * (jokertegn) holder det med lokale data; navnesøket forstår ikke *
      const [r1, r2] = await Promise.allSettled([hentOmrade(pos.lat, pos.lon), joker ? Promise.resolve([]) : hentAdresser(pos.lat, pos.lon, tekst.trim())]);
      if (tur !== henter) return;
      const alle = r1.status === "fulfilled" ? r1.value : [];
      const adresser = r2.status === "fulfilled" ? r2.value : [];
      if (r1.status !== "fulfilled" && !adresser.length) throw r1.reason;
      const treff = alle.filter(s => {
        const kat = kategoriAv(s.type), hay = (s.name + " " + s.type.replace(/[:_]/g, " ") + " " + kat + " " + (SYNONYMER[kat] || "")).toLowerCase();
        return ord.every(o => ordPasser(hay, o));
      });
      const steder = samleSteder(pos, treff.concat(adresser), false);
      // adresser lenger unna enn søkeradien (inntil 20 km) vises også, utenfor kartet, nærmeste først
      { const har = new Set(steder.filter(x => x.type === "adresse").map(x => x.name.split(",")[0].trim().toLowerCase()));
        for (const a of adresser) {
          if (a.type !== "adresse") continue;
          const m = avstand(pos, a), n = a.name.split(",")[0].trim().toLowerCase();
          if (m <= SOK_RADIUS || m > ADR_MAKS || har.has(n)) continue; har.add(n);
          steder.push({ id: "adr:" + n, name: a.name, type: "adresse", tags: null, lat: a.lat, lon: a.lon, outside: true, meter: m, olat: a.lat, olon: a.lon, fjern: true });
        } }
      // valgt stedsnavn vises alltid, også utenfor radiusen
      if (valgtSted && !steder.some(x => x.name === valgtSted.name && x.type === valgtSted.type)) {
        const kant = tilKant(pos, valgtSted, halv);
        steder.unshift({ id: "sted:" + valgtSted.name + valgtSted.lat.toFixed(5) + valgtSted.lon.toFixed(5), name: valgtSted.name, type: valgtSted.type, tags: null, lat: valgtSted.lat, lon: valgtSted.lon, outside: kant.outside, meter: avstand(pos, valgtSted), olat: valgtSted.lat, olon: valgtSted.lon });
      }
      fargeNaa = "#0b8043";
      sokAlle = steder;
      // bytt automatisk til fanen med flest treff (beholder fanen ved likt antall)
      const FANER = ["steder", "adresser", "stier", "transport", "lokalhistorie", "historie"], ant = {};
      for (const f of FANER) ant[f] = steder.filter(x => iFane(x, f)).length;
      const best = FANER.reduce((a, f) => ant[f] > ant[a] ? f : a, fane in ant ? fane : "steder");
      const knapp = best !== fane && document.querySelector('#faner button[data-fane="' + best + '"]');
      if (knapp) knapp.click(); else visSokFane();
      listeRuller().scrollTop = 0;
      if (!steder.length && !valgtSted) visIngenTreff(tekst.trim());
    } catch (err) { if (tur === henter) { sokStatus.textContent = "Søket feilet."; visIngenTreff(tekst.trim(), true); } }
  }
  // ===== KATEGORISØK (andre trykk i søkefeltet viser alle underkategoriene): alle steder i kategorien innen største
  // hotspot-radius (3 × søkeradiusen; høyst 10 km med kartruter, 2 km uten), og kartet zoomer ut så alle treffene står på kartet. =====
  // menyen ligger utenfor denne blokken: kategoriene og ikonene gjøres tilgjengelige for den
  window.katGrupper = HOVED; window.katIkon = ikonHtml;
  // underkategoriene per fane (andre trykk i søkefeltet): Steder og Transport har hver sine; de andre fanene har ingen
  window.katGrupperFor = f => f === "transport" ? HOVED.filter(([h]) => TRANSPORT_GRUPPER.has(h)) : f === "steder" ? HOVED.filter(([h]) => !TRANSPORT_GRUPPER.has(h)) : null;
  // Stier: alle stitypene; trykk søker som kategorisøket (samme radius). Kultur: typer laget av det som finnes i lista nå (med antall);
  // trykk viser bare dem (som et søk; krysset tar deg tilbake).
  const STI_KAT = [["Sti", s => s.tags["@stitype"] === "Sti"], ["Turvei", s => s.tags["@stitype"] === "Turvei"], ["Traktorvei", s => s.tags["@stitype"] === "Traktorvei"],
    ["Merket sti", s => s.tags["@merket"] === "yes" || !!s.tags["@osmc"]], ["Del av turrute", s => !!s.tags["@ruter"]], ["Lyssatt", s => s.tags["@lit"] === "yes"],
    ["Sykkel tillatt", s => /^(yes|designated|permissive)$/.test(s.tags["@sykkel"] || "")]];
  const filterKat = f => {
    const i = listeData.filter(s => s && s.tags && iFane(s, f));
    if (f === "stier") return STI_KAT.map(([n, t]) => [n, i.filter(s => s.type === "sti" && t(s))]).filter(x => x[1].length);
    if (f === "lokalhistorie") {
      const m = new Map(), legg = (n, s) => { if (!m.has(n)) m.set(n, []); m.get(n).push(s); };
      for (const s of i) legg(s.type === "kulturminne" ? "Fredet bygning" : s.type === "wikipedia" ? "Wikipedia-artikkel" : kategoriAv(s.type), s);
      return [...m].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], "nb"));
    }
    return null;
  };
  window.filterKatFor = f => {
    if (f === "stier") return STI_KAT.map(([n]) => [n, null, ikonHtml(kategoriAv("sti"), 20)]);
    // Kultur: fredede bygg og Wikipedia-artikler, og stedstypene som finnes i lista nå
    if (f === "lokalhistorie") { const typer = (filterKat(f) || []).map(x => x[0]).filter(n => n !== "Fredet bygning" && n !== "Wikipedia-artikkel"); return [["Fredet bygning", null, ikonHtml(kategoriAv("kulturminne"), 20)], ["Wikipedia-artikkel", null, ikonHtml(kategoriAv("wikipedia"), 20)]].concat(typer.map(n => [n, null, ikonHtml(n, 20)])); }
    const k = filterKat(f); return k ? k.map(([n, l]) => [n, l.length, ikonHtml(kategoriAv(l[0].type), 20)]) : null; };
  window.visFilterKat = (f, navn) => {
    // Stier: som kategorisøket – alle stier av typen innen samme radius (3 × søkeradiusen), og kartet zoomer så alle kommer med
    if (f === "stier") { const t = STI_KAT.find(x => x[0] === navn); if (t) window.katSok(navn, s => s.type === "sti" && !!s.tags && t[1](s)); return; }
    // Kultur: samme søk og radius; fredede bygg, Wikipedia-artikler eller steder av typen som har artikkel/kulturminne
    if (f === "lokalhistorie") { window.katSok(navn, navn === "Fredet bygning" ? (s => s.type === "kulturminne") : navn === "Wikipedia-artikkel" ? (s => s.type === "wikipedia") : (s => s.type !== "kulturminne" && s.type !== "wikipedia" && harHistorie(s) && kategoriAv(s.type) === navn), true); return; }
    const k = (filterKat(f) || []).find(x => x[0] === navn); if (!k) return;
    sokInput.value = navn; sokAktiv = true; valgt = null; aktivKat = null; aktivIds = null;
    sokAlle = k[1].slice().sort((a, b) => a.meter - b.meter);
    visSokFane(); listeRuller().scrollTop = 0;
  };
  // Adresser: alle veiene innen samme radius som kategorisøket (3 × søkeradiusen), alfabetisk med avstand til nærmeste adresse.
  // Trykk på en vei lyser opp hele veien: alle adressene på den vises (lista og kartet), og kartet zoomer så alle kommer med.
  window.gateListeOmrade = async () => {
    if (!minPos) return [];
    const pos = { lat: minPos.lat, lon: minPos.lon };
    const R = Math.min(3 * SOK_RADIUS, (await harKartRuter(pos.lat, pos.lon)) ? SOK_MAKS : OSM_MAKS);
    const alle = await hentOsmApi(pos.lat, pos.lon, R, true), m = new Map();
    for (const s of alle) { if (s.type !== "adresse") continue; const g = gateNavn(s); if (g === "Uten gatenavn") continue; const d = avstand(pos, s); if (!m.has(g) || d < m.get(g)) m.set(g, d); }
    return [...m].map(([g, d]) => [g, Math.round(d)]).sort((a, b) => a[0].localeCompare(b[0], "nb"));
  };
  // Adresser: valgt vei – kartet zoomer inn på veien (alle adressene på den, med litt luft rundt), ikke på hele området rundt deg
  window.visGate = async g => {
    await window.katSok(g, s => s.type === "adresse" && gateNavn(s) === g);
    if (!sokAktiv || sokInput.value !== g) return;
    const pkt = stederNaa.filter(s => s.type === "adresse" && gateNavn(s) === g).map(s => ({ lat: s.olat ?? s.lat, lon: s.olon ?? s.lon }));
    if (!pkt.length) return;
    let w = 180, e = -180, so = 90, n = -90;
    for (const q of pkt) { w = Math.min(w, q.lon); e = Math.max(e, q.lon); so = Math.min(so, q.lat); n = Math.max(n, q.lat); }
    // minst 80 m til hver side fra midten, og 15 % luft rundt
    const mLat = (so + n) / 2, mLon = (w + e) / 2, { dLat, dLon } = meterTilGrader(mLat, 80);
    const hLat = Math.max(dLat, (n - so) * 0.65), hLon = Math.max(dLon, (e - w) * 0.65);
    lasTilBoks({ w: mLon - hLon, s: mLat - hLat, e: mLon + hLon, n: mLat + hLat }, true);
  };
  window.katSok = async (kat, pred, kultur) => {
    if (fane === "huske") byttFane(forFane || "steder");
    // valgt fra menyen: ingen søkeforslag (de skjuler lista) og ikke tastatur
    skjulForslag(); if (document.activeElement === sokInput) sokInput.blur();
    const flate = document.getElementById("sokFlate");
    if (!minPos) { sokStatus.textContent = "Finn posisjonen din først."; flate.classList.remove("skjult"); return; }
    sokInput.value = kat;
    const pos = { lat: minPos.lat, lon: minPos.lon }, tur = ++henter;
    katR = 0; sokAktiv = true; senter = pos; valgt = null; aktivKat = null; aktivIds = null;
    stederNaa = []; oppdaterSteder(); await sokVenter("Søker etter «" + kat + "» …");
    try {
      const R = Math.min(3 * SOK_RADIUS, (await harKartRuter(pos.lat, pos.lon)) ? SOK_MAKS : OSM_MAKS);
      const alle = await hentOsmApi(pos.lat, pos.lon, R, true);
      // Kultur: Wikipedia-artikler og fredede bygg for det samme området legges til (og knyttes til stedene) før det filtreres
      if (kultur) { try { await hentWiki(pos.lat, pos.lon, R, alle); } catch (e) {} if (tur !== henter) return; try { await hentKulturminner(pos.lat, pos.lon, R, alle); } catch (e) {} }
      if (tur !== henter) return;
      const treff = alle.filter(pred || (s => kategoriAv(s.type) === kat));
      const lengst = treff.reduce((m, s) => Math.max(m, avstand(pos, s)), 0);
      const D = Math.max(HALF, Math.min(R, lengst) * 1.1);
      const forR = SOK_RADIUS, forHalv = halv; let steder;
      try { SOK_RADIUS = R; halv = { x: D, y: D }; steder = samleSteder(pos, treff, false); } finally { SOK_RADIUS = forR; halv = forHalv; }
      fargeNaa = "#0b8043"; sokAlle = steder;
      katR = D; tegnBoks(pos, true, D);
      const FANER = ["steder", "adresser", "stier", "transport", "lokalhistorie", "historie"], ant = {};
      for (const f of FANER) ant[f] = steder.filter(x => iFane(x, f)).length;
      const best = FANER.reduce((a, f) => ant[f] > ant[a] ? f : a, fane in ant ? fane : "steder");
      const knapp = best !== fane && document.querySelector('#faner button[data-fane="' + best + '"]');
      if (knapp) knapp.click(); else visSokFane();
      listeRuller().scrollTop = 0;
      if (!steder.length) visIngenTreff(kat);
    } catch (err) { if (tur === henter) { sokStatus.textContent = "Søket feilet."; visIngenTreff(kat, true); } }
  };
  const FLYTT_GRENSE = 35;
  // fart (m/s) fra GPS, eller regnet ut fra de to siste posisjonene.
  // Kjøring slås på etter 2 målinger på rad over 15 km/t og av etter 2 under 10 km/t (eller 15 s uten måling).
  const KJORE_FART = 15 / 3.6, STOPP_FART = 10 / 3.6;
  let fart = 0, fartTid = 0, kjorer = false, fartRad = 0;
  function maalFart(p) {
    let v = p.coords.speed;
    if (!(v >= 0) && sisteFix) { const dt = (Date.now() - sisteFix.t) / 1000; if (dt >= 0.5) v = avstand(sisteFix, { lat: p.coords.latitude, lon: p.coords.longitude }) / dt; }
    if (!(v >= 0)) return false;
    fart = v; fartTid = Date.now();
    const for_ = kjorer;
    if (!kjorer) { fartRad = v >= KJORE_FART ? fartRad + 1 : 0; if (fartRad >= 2) { kjorer = true; fartRad = 0; } }
    else { fartRad = v < STOPP_FART ? fartRad + 1 : 0; if (fartRad >= 2) { kjorer = false; fartRad = 0; } }
    return kjorer !== for_;
  }
  let kjoreRetning = null, retningFra = null;
  function maalRetning(p) {
    const naa = { lat: p.coords.latitude, lon: p.coords.longitude }, h = p.coords.heading;
    if (h >= 0 && p.coords.speed > 2) { kjoreRetning = h; retningFra = naa; return; }
    if (!retningFra) { retningFra = naa; return; }
    const d = avstand(retningFra, naa);
    if (d >= 25) {
      const dx = (naa.lon - retningFra.lon) * Math.cos(naa.lat * Math.PI / 180), dy = naa.lat - retningFra.lat;
      kjoreRetning = (Math.atan2(dx, dy) * 180 / Math.PI + 360) % 360; retningFra = naa;
    }
  }
  const SPERR_FART = 200 / 3.6, LOS_FART = 180 / 3.6;
  let sperrRad = 0;
  function sjekkSperre(p) {
    let v = p.coords.speed;
    if (!(v >= 0) && sisteFix) { const dt = (Date.now() - sisteFix.t) / 1000; if (dt >= 0.5) v = avstand(sisteFix, { lat: p.coords.latitude, lon: p.coords.longitude }) / dt; }
    if (v >= 0) {
      if (!sperret) { sperrRad = v > SPERR_FART ? sperrRad + 1 : 0; if (sperrRad >= 2) { sperret = true; sperrRad = 0; visSperre(true); } }
      else { sperrRad = v < LOS_FART ? sperrRad + 1 : 0; if (sperrRad >= 2) { sperret = false; sperrRad = 0; visSperre(false); hurtig = null; kjoreHent = null; } }
    }
    if (sperret) sisteFix = { lat: p.coords.latitude, lon: p.coords.longitude, t: Date.now() };
    return sperret;
  }
  function visSperre(paa) {
    let el = document.getElementById("sperre");
    if (!el) {
      el = document.createElement("div");
      el.id = "sperre";
      el.style.cssText = "position:fixed;inset:0;z-index:100;display:none;place-items:center;padding:24px;text-align:center;background:#fff;color:#202124;font-size:18px;font-weight:650";
      el.textContent = "Appen er ikke tilgjengelig i denne farten.";
      document.body.appendChild(el);
    }
    el.style.display = paa ? "grid" : "none";
  }
  // i fart (over 15 km/t, på igjen under 10 km/t) blir rammen større
  function iFart() { if (kjorer && Date.now() - fartTid > 15000) kjorer = false; return kjorer; }
  function naaFart() { return iFart() ? Math.max(fart, KJORE_FART) : 0; }
  // ramme ≈ 2 min kjøring, minst 1 km, maks 8 km, i doblingstrinn
  function fartSkala() {
    const v = testPos ? 0 : naaFart();
    if (!v) return 0;
    const r = Math.max(1000, Math.min(8000, v * 120));
    return 2 ** Math.ceil(Math.log2(r / 500));
  }
  let vakt = null;
  let forsteFix = true;
  function husk(naa) { try { localStorage.setItem("rundt-meg-sist", JSON.stringify(naa)); } catch (e) {} }
  let sisteFix = null;
  // antennen i status: buene lyser etter nøyaktigheten (m). Skriver bare når nivået faktisk endres.
  function settGpsNivaa(m) {
    const ik = document.querySelector("#statusKnapp .antIk"); if (!ik) return;
    const niva = !(m >= 0) ? "" : m <= 10 ? "god" : m <= 30 ? "ok" : "";
    if (ik.dataset.gps !== niva) ik.dataset.gps = niva;
  }
  // posisjon i loggen: første gang, når du har flyttet deg minst 10 m, eller hvert minutt
  let loggPos = null;
  function loggPosisjon(p) {
    const c = p.coords, naa = { lat: c.latitude, lon: c.longitude }, t = Date.now();
    const d = loggPos ? avstandPresis(loggPos, naa) : null;
    if (loggPos && d < 10 && t - loggPos.t < 60000) return;
    logg("Posisjon " + naa.lat.toFixed(5) + ", " + naa.lon.toFixed(5) + " (±" + Math.round(c.accuracy || 0) + " m" + (c.speed > 0.3 ? ", " + (c.speed * 3.6).toFixed(1).replace(".", ",") + " km/t" : "") + (d != null && d >= 1 ? ", flyttet " + Math.round(d) + " m" : "") + ")");
    loggPos = { lat: naa.lat, lon: naa.lon, t };
  }
  const loggPosFeil = e => { settGpsNivaa(null); logg("Posisjon: " + (e && e.code === 1 ? "ikke tillatt" : e && e.code === 3 ? "tidsavbrudd" : "ingen GPS-signal"), true); };
  // «Følg meg» (menyen): jeg-ikonet står midt i kartet hele tiden – kartrammen flyttes med deg ved hver ny posisjon, samme størrelse
  // og zoom. Lista oppdateres som før (når du har flyttet deg et stykke). Står på pause når kartet er fritt (Lagret, armer, terrengrute),
  // under søk (f.eks. valgt vei), Vipp kart og andre rammer enn den vanlige; fortsetter når det er lukket. Valget huskes.
  var folgPaa = false;
  try { folgPaa = localStorage.getItem("rundt-meg-folg") === "1"; } catch (e) {}
  function folgMeg() {
    if (!folgPaa || !minPos || !boks || fri || sokAktiv || vippPaa || boksRadius !== HALF) return;
    const hx = (boks.e - boks.w) / 2, hy = (boks.n - boks.s) / 2, cx = (boks.e + boks.w) / 2, cy = (boks.n + boks.s) / 2;
    if (Math.abs(cx - minPos.lon) < 1e-7 && Math.abs(cy - minPos.lat) < 1e-7) return;
    lasTilBoks({ w: minPos.lon - hx, s: minPos.lat - hy, e: minPos.lon + hx, n: minPos.lat + hy }, true);
  }
  window.folgErPaa = () => folgPaa;
  window.folgBytt = () => { folgPaa = !folgPaa; try { localStorage.setItem("rundt-meg-folg", folgPaa ? "1" : "0"); } catch (e) {} folgMeg(); };
  function fraPosisjon(p) {
    if (testPos) return;
    settGpsNivaa(p.coords.accuracy);
    if (sjekkSperre(p)) return;
    const fartByttet = maalFart(p);
    maalRetning(p);
    sisteFix = { lat: p.coords.latitude, lon: p.coords.longitude, t: Date.now() };
    loggPosisjon(p);
    posTid = sisteFix.t; oppdaterFersk();
    registrerSpor(p);
    fraGps(p);
    const naa = { lat: p.coords.latitude, lon: p.coords.longitude };
    if (forsteFix || !senter) {
      forsteFix = false;
      husk(naa);
      // første posisjon før appen har hentet noe: vanlig første henting her (ikke stille)
      if (startVent) { clearTimeout(startVent); startVent = null; visRundt(naa.lat, naa.lon, true); }
      else visRundt(naa.lat, naa.lon, true, !!sist && avstand(sist, naa) < 300);
      return;
    }
    minPos = naa;
    oppdaterMeg();
    folgMeg();
    oppdaterRute(false);
    const presis = !(p.coords.accuracy > 80);
    // ny henting når du har flyttet deg like langt som kartrammen (laveste radius, f.eks. 100 m) i luftlinje fra forrige henteposisjon
    const grense = iFart() ? Math.max(FLYTT_GRENSE, SOK_RADIUS / 4) : HALF;
    // når kjøring starter eller stopper, hentes rammen på nytt med en gang
    if (fartByttet) { hurtig = null; kjoreHent = null; if (!kjorer) { kjoreFilter = null; kjoreSteder.length = 0; } }
    if (!sokAktiv && iFart()) {
      if (fartByttet || trengerKjoreHenting(naa)) { husk(naa); visRundt(naa.lat, naa.lon, true, true); }
      else kjoreOppdater(naa);
    } else if (!sokAktiv && (fartByttet || (presis && avstand(senter, naa) > grense))) { husk(naa); visRundt(naa.lat, naa.lon, true, true); }
  }
  function startVakt() {
    if (!navigator.geolocation || vakt !== null) return;
    vakt = navigator.geolocation.watchPosition(
      fraPosisjon,
      e => {
        loggPosFeil(e);
        if (e && e.code === 1) { navigator.geolocation.clearWatch(vakt); vakt = null; }
        if (typeof startUtenGps === "function") startUtenGps();
        const pf = document.getElementById("posFersk"); if (pf && !posTid) { pf.textContent = e && e.code === 1 ? "ikke tillatt" : "ingen GPS-signal"; pf.classList.add("gammel"); }
        if (forsteFix) status.textContent = e && e.code === 1 ? "Posisjon ikke tillatt. Viser " + (sist ? "siste kjente posisjon." : "et sted i Bergen.") + "" : "Fikk ikke posisjon."; },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 }
    );
  }
  // trykk på «Posisjon: …» for å hente posisjonen på nytt (ny GPS-måling, ikke en lagret)
  (() => {
    const ps = document.getElementById("posFersk").parentElement;
    ps.id = "posKlikk"; ps.title = "Trykk for å hente posisjonen din på nytt"; ps.setAttribute("role", "button"); ps.tabIndex = 0;
    let henterPos = false;
    const hent = () => {
      const pf = document.getElementById("posFersk");
      if (henterPos) return;
      if (!navigator.geolocation) { pf.textContent = "ikke støttet"; return; }
      henterPos = true;
      navigator.geolocation.getCurrentPosition(
        p => { henterPos = false; fraPosisjon(p); oppdaterFersk(); startVakt(); },
        e => { henterPos = false; loggPosFeil(e); pf.textContent = e && e.code === 1 ? "ikke tillatt" : "fikk ikke posisjon"; pf.classList.add("gammel"); },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    };
    ps.addEventListener("click", hent);
    ps.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hent(); } });
  })();
  function finnMeg() {
    if (!navigator.geolocation) { status.textContent = "Nettleseren støtter ikke posisjon."; return; }
    if (sisteFix) {
      forsteFix = false;
      visRundt(sisteFix.lat, sisteFix.lon, true);
      return;
    }
    if (minPos) { visRundt(minPos.lat, minPos.lon, true); return; }
    startVakt();
  }
  const mobil = (navigator.maxTouchPoints > 0 && matchMedia("(pointer: coarse)").matches) || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  let kompassLytter = false;
  var retningHarVerdi = false;
  // kompasset kan sende langt flere målinger enn skjermen tegner: bare den siste per skjermbilde brukes
  let retningMaal = null, retningVent = 0;
  // loggen: er kompassmålingene urolige (spredning over 15° de siste 2 s), skrives det i Loggen, høyst hvert 10. s, med skjermvinkel og helning
  const retningMalt = []; let retningUroLogg = 0, sistOrientering = null;
  function settRetning(deg) {
    if (!Number.isFinite(deg)) return;
    retningMaal = ((deg % 360) + 360) % 360;
    const na = performance.now();
    retningMalt.push([na, retningMaal]);
    while (retningMalt.length && na - retningMalt[0][0] > 2000) retningMalt.shift();
    if (retningMalt.length > 20 && na - retningUroLogg > 10000) {
      let x = 0, y = 0; for (const [, v] of retningMalt) { x += Math.cos(v * Math.PI / 180); y += Math.sin(v * Math.PI / 180); }
      const R = Math.hypot(x, y) / retningMalt.length, spredning = Math.sqrt(-2 * Math.log(Math.max(R, 1e-9))) * 180 / Math.PI;
      if (spredning > 15) { retningUroLogg = na; const o = sistOrientering; logg("Kompass urolig: ±" + Math.round(spredning) + "° siste 2 s (skjerm " + skjermVinkel() + "°" + (o ? ", helning " + Math.round(o.beta) + "°/" + Math.round(o.gamma) + "°" : "") + ")"); }
    }
    if (!retningVent) retningVent = requestAnimationFrame(retningTegn);
  }
  function retningTegn() {
    retningVent = 0;
    const deg = retningMaal;
    if (!retningHarVerdi) {
      retning = deg;
      retningHarVerdi = true;
      oppdaterMeg();
      return;
    }
    let delta = deg - retning;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    if (Math.abs(delta) < 1.2) return;
    retning = (retning + delta * 0.45 + 360) % 360;
    oppdaterMeg();
    sjekkRelativ();
  }
  function skjermVinkel() {
    const so = screen.orientation;
    if (so && Number.isFinite(so.angle)) return so.angle;
    const w = window.orientation;
    return Number.isFinite(+w) ? +w : 0;
  }
  let kompassData = false;
  // loggen: hvilke kompassmålinger telefonen sender (første av hver slag), og om ingen brukbare kommer
  const kompassSett = new Set();
  // jeg-ikonet vipper med telefonen: vinkelen mellom skjermen og bakken (0° flat, 90° oppreist), jevnet ut så hånden ikke får det til å riste.
  // Bare med «Vipp kart» på: flat telefon → vanlig ikon; oppreist → den lille sirkelen kommer nærmere (se .megLiten).
  var vippJevn = null, vippSatt = null;   // var: kan leses før denne linjen er kjørt
  function vippIkon(e) {
    if (e.beta == null || e.gamma == null) return;
    const d = Math.PI / 180, hold = Math.acos(Math.max(-1, Math.min(1, Math.cos(e.beta * d) * Math.cos(e.gamma * d)))) / d;
    vippJevn = vippJevn == null ? hold : vippJevn + (hold - vippJevn) * 0.15;
    const v = vippPaa ? Math.round(50 * Math.min(90, vippJevn) / 90) / 50 : 0;
    if (v !== vippSatt) { vippSatt = v; document.documentElement.style.setProperty("--megT", String(v)); }
    if (vippPaa) vippKart();
    if (typeof kameraPaa !== "undefined" && kameraPaa) kameraTegn();
  }
  // Vipp kart (valg i menyen, huskes): kartet holdes flatt (2D) og følger kompass-modusen (nord opp, eller retning opp når den er valgt). Jo mer telefonen vippes opp (0–75°), jo mer krymper kartet
  // (opptil 2 zoomnivåer ut), og du skyves bakover: utsnittet utvides i kjegle-retningen, så det foran deg kommer inn.
  var vippPaa = false;
  try { vippPaa = localStorage.getItem("rundt-meg-vipp") === "1"; } catch (e) {}
  // var (ikke let): lasTilBoks leser vippZoom og kan kjøre før denne linja
  var vippRamme = 0, vippDreid = null, vippZoom = null;
  const VIPP_UT = 2;
  // flere steder når kartet krymper: stedene utenfor rammen tegnes (høyst to ganger i sekundet)
  let vippStederTid = 0, vippStederUt = false;
  function vippSteder() {
    const ut = vippPaa && vippZoom != null && kart.getZoom() < vippZoom - 0.2, na = Date.now();
    if (ut === vippStederUt && (!ut || na - vippStederTid < 500)) return;
    vippStederUt = ut; vippStederTid = na;
    try { oppdaterSteder(); } catch (e) {}
  }
  function vippKart() {
    if (vippRamme) return;
    vippRamme = requestAnimationFrame(() => {
      vippRamme = 0;
      if (!vippPaa) return;
      if (vippZoom == null) { vippZoom = kart.getZoom(); kart.setMinZoom(0); kart.setMaxZoom(22); try { oppdaterSteder(); } catch (e) {} }
      const f = Math.min(75, vippJevn || 0) / 75;
      if (retningHarVerdi && Number.isFinite(retning)) { const d = ((retning - (vippDreid ?? retning)) % 360 + 540) % 360 - 180; vippDreid = (vippDreid ?? retning) + d * 0.2; }
      const g = (vippDreid ?? 0) * Math.PI / 180, z = vippZoom - VIPP_UT * f;
      const c = kart.getCanvas(), w = c.clientWidth - kartV(), h = c.clientHeight - kartB();
      const meg = minPos ? [minPos.lon, minPos.lat] : null;
      if (!meg) { if (Math.abs(kart.getZoom() - z) > 0.01) kart.jumpTo({ zoom: z }); return; }
      // midten av kartet flyttes foran deg i kjegle-retningen (opptil 40 % av bredden/høyden), så du havner mot motsatt kant
      const mpp = 40075016.686 * Math.cos(meg[1] * Math.PI / 180) / (512 * Math.pow(2, z));
      // nord opp: forover kan peke hvor som helst på skjermen (bredde og høyde hver for seg); retning opp: forover er alltid opp (høyden)
      const opp = !!(window.retningOppPaa && window.retningOppPaa()) && !fri;
      const dx = Math.sin(g) * f * 0.4 * (opp ? h : w) * mpp, dy = Math.cos(g) * f * 0.4 * h * mpp;
      const b = opp ? ((window.holdtRetning && window.holdtRetning()) ?? vippDreid ?? 0) : 0;
      const sentrum = [meg[0] + dx / (111320 * Math.cos(meg[1] * Math.PI / 180)), meg[1] + dy / 110540];
      const n = kart.getCenter();
      if (Math.abs(kart.getZoom() - z) > 0.01 || Math.abs(n.lng - sentrum[0]) > 1e-7 || Math.abs(n.lat - sentrum[1]) > 1e-7 || Math.abs(((kart.getBearing() - b) % 360 + 540) % 360 - 180) > 0.5) kart.jumpTo({ zoom: z, center: sentrum, bearing: b, pitch: 0 });
      vippSteder();
    });
  }
  // ---- Kameravisning (tredje valg i «Vipp kart»): kamerabildet står på venstre side (der lista er), i en tykk svart ramme; kartet er urørt.
  // Bildet tegnes i standard-kartets stil (lyst, flate gråtoner, grå konturer, svakt grønt). Stedene fra fanene svever som lapper
  // der de ligger (ut fra GPS og kompass), med navn og avstand; kompasstripe øverst.
  var kameraPaa = false;
  // true: «Kamera» viser Nært 3D (ingen kamera, hvit flate, det som er innen 10 m). Kamerakoden ligger igjen, men brukes ikke.
  const KV_NAER = true;
  // Nært 3D, minimal: bare horisont, ringer, bygg (som i Adresser) og ikoner på stang. Ting som aldri står inne i et bygg, får alltid stang.
  const NR_MIN = true;
  const NR_FRITT = /^(Benk|Kollektiv|Tog|T-bane|Bybane\/trikk|Ferje|Taubane|Taxi|Hjertestarter|Brannhydrant|Nødtelefon|Livbøye|Utsikt|Utsiktstårn|Fjelltopp|Kilde|Foss|Varde|Brønn|Ur|Skar|Rasteplass|Leskur|Grillplass|Lekeplass|Badeplass|Park|Natur|Fontene|Brygge|Drikkevann|Parkering|MC-parkering|HC-parkering|Sykkel|Bysykkel|Sparkesykkel|Lading|Billettautomat|Parkeringsautomat|Automat|Minibank|Fotgjengerfelt|Lyskryss|Trapp|Gangbru|Undergang|Bru|Tunnel|Bomstasjon|Gjenvinning|Informasjon|Minnesmerke|Kunst|Torg|Skiløype|Sti)$/;
  // knappene oppe til høyre: kamerabildet bak tegningen, og ruten på bakken til stedet visningen er låst mot (huskes)
  let nrKamera = false, nrRute = true, nrLaas = null, nrSistValgt = null, nrRuteC = null;
  // fri retning: dra sidelengs i 3D-bildet for å se en annen vei enn telefonen peker (× i merkelappen går tilbake til kompasset)
  let nrFri = null, nrGradPerPx = 0.15, nrFriVist = false;
  const nrApneBygg = new Set();   // bygg der «og n til» er trykket (alle stedene vises)
  window.naerFriRetning = () => kameraPaa && KV_NAER && nrFri != null && !nrMaal() ? ((nrFri % 360) + 360) % 360 : null;
  try { nrKamera = localStorage.getItem("rundt-meg-naer-kamera") === "1"; nrRute = localStorage.getItem("rundt-meg-naer-rute") !== "0"; } catch (e) {}
  // stedet Nært 3D er låst mot (valgt sted eller adresse): posisjon og navn
  function nrMaal() {
    if (!nrLaas) return null;
    const st = (typeof stederNaa !== "undefined" ? stederNaa : []).concat(typeof listeData !== "undefined" ? listeData : []).find(x => x && x.id === nrLaas);
    return st ? { lat: st.olat ?? st.lat, lon: st.olon ?? st.lon, navn: visningsnavn(st) } : null;
  }
  try { kameraPaa = localStorage.getItem("rundt-meg-kamera") === "1" || localStorage.getItem("rundt-meg-vipp") === "k"; } catch (e) {}
  const kv = document.createElement("div"); kv.id = "kameraVis"; kv.hidden = true;
  kv.innerHTML = '<button type="button" class="kvFilterKnapp"></button><label class="kvFolsom" hidden>Følsomhet <input type="range" min="0" max="100" step="1"></label><div class="kvFilterListe" hidden></div><video playsinline muted autoplay></video><canvas class="kvBilde"></canvas><div class="kv3d"></div><div class="kvGater"></div><div class="kvBygg"></div><div class="kvLapper"></div><div class="kvKomp"></div><div class="kvMelding" hidden></div><div class="nrLaas" hidden></div><div class="nrKnapper"><button type="button" class="nrKnapp" data-nr="fane" aria-label="Bytt fane" title="Bytt fane"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg></button><button type="button" class="nrKnapp" data-nr="kamera" aria-label="Kamera" title="Kamera"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></button><button type="button" class="nrKnapp" data-nr="rute" aria-label="Rute" title="Rute"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M12 19h4.5a3.5 3.5 0 0 0 0-7h-8a3.5 3.5 0 0 1 0-7H12"/></svg></button></div>';
  document.getElementById("liste").before(kv);
  const kvLerret = kv.querySelector(".kvBilde");
  // 3D-filtrene (velges i lista bak knappen oppe til venstre i rammen, huskes). Bildet tegnes med WebGL (skjermkortet):
  //  Anaglyf: rød/cyan-forskjøvet bilde (3D med rød/cyan-briller).  Trådmodell: hvit flate der alle kanter i kamerabildet blir blå tråder
  //  (følsomheten kan stilles), med byggene i nærheten fra kartet som
  //  3D-rammer og et rutenett på bakken (tegnet i kameraTegn).  3D-kart: kamerabildet byttes ut med kartet sett fra der du står –
  //  himmel, bakke, veier og bygg i standard-kartets farger (tegnet i kameraTegn).  Dybdetåke: det som er langt unna (oppover mot
  //  horisonten) blir gradvis tåkete og lyst. Uten WebGL: vanlig bilde.
  const KV_FILTRE = [["anaglyf", "Anaglyf"], ["trad", "Trådmodell"], ["kart3d", "3D-kart"], ["taake", "Dybdetåke"]];
  let kvFilterNavn = "anaglyf";
  try { const f = localStorage.getItem("rundt-meg-kamerafilter"); if (KV_FILTRE.some(([k]) => k === f)) kvFilterNavn = f; } catch (e) {}
  let kvModusLoc = null, kvPxLoc = null, kvHzLoc = null, kvFsLoc = null;
  // følsomhet for Trådmodell (0–100, huskes): høy følsomhet gir flere tråder (lavere terskel for hva som regnes som en kant)
  let kvFolsom = 50;
  try { const f = +localStorage.getItem("rundt-meg-kamera-folsomhet"); if (f >= 0 && f <= 100 && localStorage.getItem("rundt-meg-kamera-folsomhet") !== null) kvFolsom = f; } catch (e) {}
  let kvGl = null, kvTekstur = null;
  function kvGlOppsett() {
    if (kvGl !== null) return kvGl;
    const gl = kvLerret.getContext("webgl", { premultipliedAlpha: false, antialias: false });
    if (!gl) { kvGl = false; kv.classList.add("utenGl"); return false; }
    const sh = (type, kode) => { const x = gl.createShader(type); gl.shaderSource(x, kode); gl.compileShader(x); return x; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 p;varying vec2 t;void main(){t=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, [
      "precision mediump float;varying vec2 t;uniform sampler2D v;uniform float m;uniform vec2 px;uniform float hz;uniform float fs;",
      "const vec3 W=vec3(.299,.587,.114);vec3 C(vec2 q){return texture2D(v,q).rgb;}float L(vec2 q){return dot(C(q),W);}",
      "void main(){vec3 o=C(t);vec3 c=o;",
      " if(m<.5){vec2 d=vec2(px.x*5.,0.);c=vec3(L(t+d),L(t-d),L(t-d));}",
      " else if(m<1.5){vec2 a=px*1.2;float gx=L(t+vec2(a.x,-a.y))+2.*L(t+vec2(a.x,0.))+L(t+a)-L(t-a)-2.*L(t-vec2(a.x,0.))-L(t+vec2(-a.x,a.y));",
      "  float gy=L(t+vec2(-a.x,a.y))+2.*L(t+vec2(0.,a.y))+L(t+a)-L(t-a)-2.*L(t-vec2(0.,a.y))-L(t+vec2(a.x,-a.y));",
      "  c=mix(vec3(1.),vec3(26.,115.,232.)/255.,clamp((length(vec2(gx,gy))-fs)/.3,0.,1.));}",
      " else if(m<2.5){c=t.y<hz?mix(vec3(.87,.91,.96),vec3(.96,.97,.98),clamp(t.y/max(hz,.01),0.,1.)):mix(vec3(.93,.94,.92),vec3(.89,.9,.88),clamp((t.y-hz)/max(1.-hz,.01),0.,1.));}",
      " else{float f=t.y<hz?.78:clamp(1.-(t.y-hz)/max(1.-hz,.01),0.,1.)*.78;c=mix(o,vec3(.88,.9,.93),f);}",
      " gl_FragColor=vec4(clamp(c,0.,1.),1.);}"].join("\n")));
    gl.linkProgram(pr); gl.useProgram(pr);
    kvModusLoc = gl.getUniformLocation(pr, "m"); kvPxLoc = gl.getUniformLocation(pr, "px"); kvHzLoc = gl.getUniformLocation(pr, "hz"); kvFsLoc = gl.getUniformLocation(pr, "fs");
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    kvTekstur = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, kvTekstur);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    kvGl = gl; return gl;
  }
  function kvFilter() {
    if (!kvStrom) return;
    const neste = () => { if (kvVideo.requestVideoFrameCallback) kvVideo.requestVideoFrameCallback(kvFilter); else requestAnimationFrame(kvFilter); };
    const gl = kvGlOppsett();
    if (!gl) return;
    if (kvVideo.readyState >= 2 && kvVideo.videoWidth) {
      // halv oppløsning er nok og sparer telefonen
      const B = Math.min(720, kvVideo.videoWidth), Hh = Math.round(B * kvVideo.videoHeight / kvVideo.videoWidth);
      if (kvLerret.width !== B || kvLerret.height !== Hh) { kvLerret.width = B; kvLerret.height = Hh; gl.viewport(0, 0, B, Hh); }
      try {
        gl.uniform1f(kvModusLoc, Math.max(0, KV_FILTRE.findIndex(([k]) => k === kvFilterNavn)));
        gl.uniform2f(kvPxLoc, 1.5 / kvVideo.videoWidth, 1.5 / kvVideo.videoHeight); gl.uniform1f(kvFsLoc, 0.5 - kvFolsom / 100 * 0.44); gl.uniform1f(kvHzLoc, kv.clientHeight && kvHorisont != null ? Math.max(0, Math.min(1, kvHorisont / kv.clientHeight)) : .5);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, kvVideo); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } catch (e) {}
    }
    neste();
  }
  // Nært 3D-knappene (bytt fane, kamera, rute) står i menylinjen mens Nært 3D er på (plasseres av koden for menylinjen)
  const nrKnapper = kv.querySelector(".nrKnapper"); nrKnapper.remove(); window.nrKnapperEl = nrKnapper;
  const kvVideo = kv.querySelector("video"), kvLapper = kv.querySelector(".kvLapper"), kvKomp = kv.querySelector(".kvKomp"), kvMeld = kv.querySelector(".kvMelding");
  let kvStrom = null, kvRamme = 0, kvDreid = null, kvHorisont = null, kvVist = new Map(), kvGater = [], kvGaterTid = 0;
  const kvGateLag = kv.querySelector(".kvGater"), kv3dLag = kv.querySelector(".kv3d"), kvByggH = new WeakMap();
  let kvVeier = [], kvVeierTid = 0;
  const kvRing = new Map(), kvRingH = new Map();
  let kvWiki = null, kvForNaSterk = false, kvUtvalg = {}, kvNaerBygg = [], kvNaerByggTid = 0;
  // ekstra tekst på lappene, etter fane: Steder – åpent/stengt nå (stengte tones ned); Transport – neste avganger; Stier – lengde;
  // Kultur/Historie – årstall
  const KV_STOPP = /^(bus_stop|platform|station|tram_stop|ferry_terminal|halt|subway_entrance|stop_position)$/;
  function kvEkstra(st) {
    const t = st.tags || {}, ut = {};
    if (fane === "steder" && t.opening_hours) { try { const a = aapenNaa(t.opening_hours); if (a) { ut.info = a.aapen ? "Åpent" : "Stengt"; ut.stengt = !a.aapen; } } catch (e) {} }
    else if (fane === "transport" && KV_STOPP.test(st.type)) ut.avg = true;
    else if (fane === "stier" && t["@lengde"]) ut.info = kvAvst(t["@lengde"]) + " sti";
    else if (fane === "lokalhistorie" || fane === "historie") { const aar = String(t.start_date || t.construction_date || t["heritage:date"] || t.year || "").match(/\d{4}/); if (aar) ut.info = aar[0]; }
    return ut;
  }
  // neste avganger for holdeplasser i bildet (Entur), høyst 3 samtidig, husket i 60 sekunder
  const kvAvg = new Map(); let kvAvgHenter = 0;
  async function kvHentAvg(e) {
    const f = kvAvg.get(e.id); if ((f && Date.now() - f.tid < 60000) || kvAvgHenter >= 3) return;
    kvAvg.set(e.id, { tekst: f ? f.tekst : "", tid: Date.now() }); kvAvgHenter++;
    try {
      const q = "{ nearest(latitude: " + e.lat + ", longitude: " + e.lon + ", maximumDistance: 80, filterByPlaceTypes: [stopPlace], first: 1) { edges { node { place { ... on StopPlace { estimatedCalls(numberOfDepartures: 3) { expectedDepartureTime cancellation serviceJourney { line { publicCode } } } } } } } } }";
      const svar = await fetch("https://api.entur.io/journey-planner/v3/graphql", { method: "POST", headers: { "Content-Type": "application/json", "ET-Client-Name": "rundtmeg-app" }, body: JSON.stringify({ query: q }) });
      const d = await svar.json(), kall = (((d.data || {}).nearest || {}).edges || [])[0];
      const liste = kall && kall.node.place && kall.node.place.estimatedCalls || [];
      const tekst = liste.filter(c => !c.cancellation).slice(0, 2).map(c => { const min = Math.max(0, Math.round((new Date(c.expectedDepartureTime) - Date.now()) / 60000)); return ((c.serviceJourney && c.serviceJourney.line && c.serviceJourney.line.publicCode) || "") + " " + (min ? min + " min" : "nå"); }).join(", ");
      kvAvg.set(e.id, { tekst, tid: Date.now() });
    } catch (err) {} finally { kvAvgHenter--; }
  }
  // ---- Nært 3D: det som er rundt deg, sett fra øyehøyde (1,6 m), på hvitt. Ekte perspektiv: alt gjøres om til meter rundt deg,
  // dreies etter kompasset og klippes mot et plan like foran øyet.
  //  · bakken du står på: underlagets farge, tonet ut mot 10 m, med antydning av vei/sti (fast dekke eller grus) og «Du står på: …»
  //  · fanens elementer: enkle 3D-modeller der de står, med kort over (navn, avstand, ekstra info)
  //  · Adresser og Kultur/Historie: byggene i 3D (gult/brunt) innen 150 m, valgt sterkere, med infokort
  const NAER_R = 10, OYE = 1.6;
  let naerUtvalg = new Set(), naerVeier = [], naerVeierTid = 0, naerHz = null, naerUnderlag = "#eceff1", naerType = "fast";
  const VEI_BREDDE = { motorway: 10, trunk: 9, primary: 8, secondary: 7, tertiary: 6.5, minor: 5, service: 4, track: 2.5, path: 1.6 };
  function kvNaerTegn(W, H, h, HFgr) {
    const lat0 = minPos.lat, lon0 = minPos.lon, kx = 111320 * Math.cos(lat0 * Math.PI / 180), ky = 110540;
    const sa = Math.sin(h * Math.PI / 180), ca = Math.cos(h * Math.PI / 180), f = (W / 2) / Math.tan(HFgr / 2 * Math.PI / 180), NEAR = 0.3;
    // horisonten etter hvor mye telefonen vippes (uten vippedata: som om du ser litt ned, 25°), jevnet ut
    const ned = Math.max(-20, Math.min(70, 90 - (vippJevn == null ? 65 : Math.min(120, vippJevn)))), hzMaal = Math.max(H * 0.3, H / 2 - Math.tan(ned * Math.PI / 180) * f); // aldri høyere enn 30 % fra toppen (bredt bilde / hel skjerm)
    naerHz = naerHz == null ? hzMaal : naerHz + (hzMaal - naerHz) * 0.15;
    const lok = (lon, lat) => { const dx = (lon - lon0) * kx, dy = (lat - lat0) * ky; return [dx * ca - dy * sa, dx * sa + dy * ca]; }; // [høyre, fram]
    const P = (x, y, z) => [W / 2 + x / y * f, naerHz - (z - OYE) / y * f];
    // klipp et polygon (punkter [x, y, z] i meter) mot planet like foran øyet, og gjør det om til skjermpunkter
    const klipp = poly => {
      const ut = [];
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i], b = poly[(i + 1) % poly.length], ia = a[1] >= NEAR, ib = b[1] >= NEAR;
        if (ia) ut.push(a);
        if (ia !== ib) { const t = (NEAR - a[1]) / (b[1] - a[1]); ut.push([a[0] + (b[0] - a[0]) * t, NEAR, a[2] + (b[2] - a[2]) * t]); }
      }
      return ut.map(q => P(q[0], q[1], q[2]));
    };
    const linje = (a, b) => { const p = klipp([a, b]); return p.length >= 2 ? p : null; };
    const pts = q => q.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
    // del av en strekning a–b (i meter) som ligger innenfor sirkelen
    const iSirkel = (a, b, r) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], A = dx * dx + dy * dy, B = 2 * (a[0] * dx + a[1] * dy), C = a[0] * a[0] + a[1] * a[1] - r * r, D = B * B - 4 * A * C;
      if (A < 1e-9 || D <= 0) return null;
      const t0 = Math.max(0, (-B - Math.sqrt(D)) / (2 * A)), t1 = Math.min(1, (-B + Math.sqrt(D)) / (2 * A)); if (t1 <= t0) return null;
      return [[a[0] + dx * t0, a[1] + dy * t0], [a[0] + dx * t1, a[1] + dy * t1]];
    };
    let svg = "";
    // bakken du står på: en flate i underlagets farge som toner ut mot 10 m (maske av ringer), med antydning av vei eller sti der den går,
    // i veiens underlag (fast dekke / grus) – fra kartdataene. Ingen vegg- eller kantlinjer.
    const sirkel = r => { const p = []; for (let g = 0; g < 360; g += 8) { const v = g * Math.PI / 180; p.push([Math.sin(v) * r, Math.cos(v) * r, 0]); } return p; };
    let maske = "";
    for (let r = NAER_R; r >= 1; r -= 1) { const p = klipp(sirkel(r)); if (p.length >= 3) maske += '<polygon points="' + pts(p) + '" fill="#fff" fill-opacity="0.22"/>'; }
    // underlaget der du står (landdekke i kartet), og veien/stien du står på eller ved – hvert 2. sekund
    if (!NR_MIN && performance.now() - naerVeierTid > 2000) {
      naerVeierTid = performance.now(); naerVeier = [];
      try {
        for (const ft of kart.querySourceFeatures("openmaptiles", { sourceLayer: "transportation" })) {
          const g = ft.geometry; if (!g) continue;
          const lin = g.type === "LineString" ? [g.coordinates] : g.type === "MultiLineString" ? g.coordinates : [];
          const pr = ft.properties || {};
          for (const l of lin) if (l.some(([x, y]) => avstand(minPos, { lat: y, lon: x }) < 40)) naerVeier.push({ l, b: VEI_BREDDE[pr.class] || 4, kl: pr.class || "", under: pr.surface || "", sub: pr.subclass || "" });
        }
      } catch (e) {}
      naerUnderlag = "#eceff1"; naerType = "fast";
      try {
        const p0 = kart.project([lon0, lat0]);
        for (const ft of kart.queryRenderedFeatures(p0)) {
          const sl = ft.sourceLayer, kl = ft.properties && (ft.properties.class || ft.properties.subclass) || "";
          if (sl === "water") { naerUnderlag = "#d2e3fc"; naerType = "vann"; break; }
          if (sl === "park" || /grass|park|meadow|garden|recreation|pitch|playground/.test(kl)) { naerUnderlag = "#e6f4ea"; naerType = "gress"; break; }
          if (/wood|forest|scrub/.test(kl)) { naerUnderlag = "#d7ecd9"; naerType = "skog"; break; }
          if (/sand|beach/.test(kl)) { naerUnderlag = "#f6efd8"; naerType = "sand"; break; }
          if (/farmland|farm/.test(kl)) { naerUnderlag = "#eef2dc"; naerType = "gress"; break; }
          if (/rock|bare_rock|scree/.test(kl)) { naerUnderlag = "#e8e6e3"; naerType = "stein"; break; }
        }
      } catch (e) {}
    }
    // ---- bakken under og rundt deg, tegnet med overflate: grunnen (fast grunn, gress, skog, sand …) og veier/stier oppå, hver med sitt
    // mønster festet til bakken (står stille når du snur deg, glir forbi når du går): asfalt med kantlinjer, heller/brostein som fliser,
    // grus som korn, gress som strå. Alt tones ut mot 10 m.
    if (!NR_MIN) {
    const E0 = lon0 * kx, N0 = lat0 * ky; // absolutte meter, så mønsteret står fast i verden
    const hash = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
    const tilK = (e, n) => [e * ca - n * sa, e * sa + n * ca]; // øst/nord (meter fra deg) → kamerarommet
    const prikker = (r0, steg, tetthet, lag) => { // punkter i et fast rutenett med tilfeldig forskyvning, innen r0 og foran deg
      let ut = ""; const i0 = Math.floor((E0 - r0) / steg), i1 = Math.ceil((E0 + r0) / steg), j0 = Math.floor((N0 - r0) / steg), j1 = Math.ceil((N0 + r0) / steg);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        if (hash(i, j) > tetthet) continue;
        const e = i * steg + hash(j, i) * steg - E0, n = j * steg + hash(i + 7, j + 3) * steg - N0; if (e * e + n * n > r0 * r0) continue;
        const [x, y] = tilK(e, n); if (y < 0.9) continue; ut += lag(x, y, hash(i + 3, j + 9));
      }
      return ut;
    };
    const flisLinjer = (r0, steg) => { // rutenett av linjer festet i verden (fliser/heller)
      let ut = "";
      for (const akse of [0, 1]) {
        const o0 = akse ? N0 : E0, k0 = Math.ceil((o0 - r0) / steg), k1 = Math.floor((o0 + r0) / steg);
        for (let k = k0; k <= k1; k++) {
          const c = k * steg - o0, h2 = Math.sqrt(Math.max(0, r0 * r0 - c * c));
          const A = akse ? tilK(-h2, c) : tilK(c, -h2), B = akse ? tilK(h2, c) : tilK(c, h2);
          const p = klipp([[A[0], A[1], 0], [B[0], B[1], 0]]); if (p.length >= 2) ut += '<polyline points="' + pts(p) + '"/>';
        }
      }
      return ut;
    };
    const grunnMonster = () => {
      if (naerType === "gress" || naerType === "skog") return '<g class="nrStraa">' + prikker(NAER_R, 0.45, 0.55, (x, y, r) => { const a = P(x, y, 0), b = P(x + (r - 0.5) * 0.05, y, 0.06 + r * 0.06); return '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '"/>'; }) + "</g>";
      if (naerType === "sand" || naerType === "stein") return '<g class="nrKorn">' + prikker(NAER_R, 0.5, 0.35, (x, y) => { const a = P(x, y, 0), rr = Math.max(0.6, 0.035 * f / y); return '<ellipse cx="' + a[0].toFixed(1) + '" cy="' + a[1].toFixed(1) + '" rx="' + rr.toFixed(1) + '" ry="' + (rr * 0.45).toFixed(1) + '"/>'; }) + "</g>";
      return '<g class="nrFlis">' + flisLinjer(NAER_R, 1) + "</g>";
    };
    // mørk modus: underlagets farge dempes mot mørkegrått
    const morkM = document.body.classList.contains("mork"), grunnFarge = morkM ? (() => { const n = parseInt(naerUnderlag.slice(1), 16); return "rgb(" + [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => Math.round(32 + (v - 32) * 0.22)).join(",") + ")"; })() : naerUnderlag;
    let grunn = '<polygon points="' + pts(klipp(sirkel(NAER_R + 1))) + '" fill="' + grunnFarge + '"/>' + grunnMonster();
    const veiKlipp = { asfalt: "", heller: "", grus: "" };
    let veiFyll = "";
    for (const v of naerVeier) for (let i = 0; i < v.l.length - 1; i++) {
      const a = lok(v.l[i][0], v.l[i][1]), b = lok(v.l[i + 1][0], v.l[i + 1][1]), d = iSirkel(a, b, NAER_R + v.b); if (!d) continue;
      const lx = d[1][0] - d[0][0], ly = d[1][1] - d[0][1], L = Math.hypot(lx, ly) || 1, nx = -ly / L * v.b / 2, ny = lx / L * v.b / 2;
      const p = klipp([[d[0][0] + nx, d[0][1] + ny, 0], [d[1][0] + nx, d[1][1] + ny, 0], [d[1][0] - nx, d[1][1] - ny, 0], [d[0][0] - nx, d[0][1] - ny, 0]]);
      if (p.length < 3) continue;
      // dekke: grus/jord (umerket sti, traktorvei, «unpaved»), heller (gangvei, gågate, fortau), ellers asfalt
      const type = v.under === "unpaved" || v.kl === "track" || (v.kl === "path" && v.under !== "paved") ? "grus" : /footway|pedestrian|steps|platform/.test(v.sub) || v.kl === "path" ? "heller" : "asfalt";
      veiFyll += '<polygon class="nrVei ' + type + '" points="' + pts(p) + '"/>';
      veiKlipp[type] += '<polygon points="' + pts(p) + '"/>';
      // kantlinjer på asfalt
      if (type === "asfalt") for (const s0 of [1, -1]) { const q = klipp([[d[0][0] + nx * s0 * 0.85, d[0][1] + ny * s0 * 0.85, 0], [d[1][0] + nx * s0 * 0.85, d[1][1] + ny * s0 * 0.85, 0]]); if (q.length >= 2) veiFyll += '<polyline class="nrVeiKant" points="' + pts(q) + '"/>'; }
    }
    let veiMonster = "";
    if (veiKlipp.heller) veiMonster += '<clipPath id="nrKlH">' + veiKlipp.heller + '</clipPath><g class="nrFlis tett" clip-path="url(#nrKlH)">' + flisLinjer(NAER_R + 2, 0.5) + "</g>";
    if (veiKlipp.grus) veiMonster += '<clipPath id="nrKlG">' + veiKlipp.grus + '</clipPath><g class="nrKorn" clip-path="url(#nrKlG)">' + prikker(NAER_R + 2, 0.3, 0.5, (x, y) => { const a = P(x, y, 0), rr = Math.max(0.6, 0.03 * f / y); return '<ellipse cx="' + a[0].toFixed(1) + '" cy="' + a[1].toFixed(1) + '" rx="' + rr.toFixed(1) + '" ry="' + (rr * 0.45).toFixed(1) + '"/>'; }) + "</g>";
    if (veiKlipp.asfalt) veiMonster += '<clipPath id="nrKlA">' + veiKlipp.asfalt + '</clipPath><g class="nrKorn asfalt" clip-path="url(#nrKlA)">' + prikker(NAER_R + 2, 0.4, 0.25, (x, y) => { const a = P(x, y, 0), rr = Math.max(0.5, 0.02 * f / y); return '<ellipse cx="' + a[0].toFixed(1) + '" cy="' + a[1].toFixed(1) + '" rx="' + rr.toFixed(1) + '" ry="' + (rr * 0.45).toFixed(1) + '"/>'; }) + "</g>";
    grunn += veiFyll + veiMonster;
    svg += '<mask id="nrMaske">' + maske + '</mask><g mask="url(#nrMaske)">' + grunn + "</g>";
    }
    // minimal: horisonten og to svake ringer (5 og 10 m)
    svg += '<line class="nrHz" x1="0" y1="' + naerHz.toFixed(1) + '" x2="' + W + '" y2="' + naerHz.toFixed(1) + '"/>';
    { const r5 = klipp(sirkel(5)); if (r5.length >= 3) svg += '<polygon class="nrMerke" points="' + pts(r5) + '"/>'; }
    // rute på bakken til stedet Nært 3D er låst mot (Rute-knappen)
    const maalR = nrRute ? nrMaal() : null;
    nrKartRute(maalR ? (nrRuteC && nrRuteC.id === nrLaas ? nrRuteC : null) : null);
    if (maalR) {
      if (!nrRuteC || nrRuteC.id !== nrLaas || performance.now() - nrRuteC.t > 3000) {
        let r = null; try { r = finnRute(minPos, maalR); } catch (e) {}
        const pk = [minPos].concat(r && r.punkter ? r.punkter : []).concat([maalR]);
        let len = 0; for (let i = 1; i < pk.length; i++) len += avstand(pk[i - 1], pk[i]);
        nrRuteC = { id: nrLaas, t: performance.now(), pk, len };
        nrKartRute(nrRuteC);
      }
      let d = "";
      for (let i = 1; i < nrRuteC.pk.length; i++) {
        const a = lok(nrRuteC.pk[i - 1].lon, nrRuteC.pk[i - 1].lat), b = lok(nrRuteC.pk[i].lon, nrRuteC.pk[i].lat), q = linje([a[0], a[1], 0], [b[0], b[1], 0]);
        if (q) d += "M" + q[0][0].toFixed(1) + " " + q[0][1].toFixed(1) + "L" + q[1][0].toFixed(1) + " " + q[1][1].toFixed(1);
      }
      if (d) svg += '<path class="nrRute" d="' + d + '"/><path class="nrRuteP" d="' + d + '"/>';
    }
    const r10 = klipp(sirkel(NAER_R)); if (r10.length >= 3) svg += '<polygon class="nrMerke" points="' + pts(r10) + '"/>';
    // Adresser (gult) og Kultur/Historie (brunt, vernede og historiske bygg): hele bygget i 3D innen 150 m – vegger og tak i ekte perspektiv,
    // fjernest først; husnummer på fasaden; valgt sterkere, med infokort. Trykk velger bygget.
    const kulturF = fane === "lokalhistorie" || fane === "historie";
    let kortNaer = "";
    // stedene i byggene får samme lapp på stang som alt annet (én linje per sted i bygget); de samles her og plasseres sammen med de andre lappene
    const byggEl = [];
    const nrIBygg = new Set();
    if (fane !== "bilder" && fane !== "huske") {
      const byKand = [];
      for (const st of (typeof stederNaa !== "undefined" ? stederNaa : []).concat(typeof listeData !== "undefined" ? listeData : [])) {
        if (!st || (fane === "adresser" ? st.type !== "adresse" : !iFane(st, fane) || NR_FRITT.test(kategoriAv(st.type)))) continue;
        const m = avstand(minPos, st); if (m > 150) continue;
        // bygget stedet står i: adresser og ting merket som bygg kan stå like ved veggen (inngangen); andre må stå inne i bygget
        const naerBygg = fane === "adresser" || !!(st.tags && (st.tags.building || st.tags.heritage || st.tags.historic === "building"));
        let ring = kvRing.get(st.id);
        if (ring === undefined) { ring = null; try { ring = byggFor(st, naerBygg); } catch (e) {} kvRing.set(st.id, ring); if (ring) kvRingH.set(st.id, byggHoyde(ring)); }
        if (!ring || ring.length < 3) continue;
        nrIBygg.add(st.id);
        const fra = byKand.find(b => b.ring === ring); if (fra) { fra.flere.push(st); if (st.id === valgt) fra.st = st; continue; }
        const loc = ring.map(([x, y]) => lok(x, y));
        if (!loc.some(q => q[1] > NEAR && Math.abs(q[0] / q[1]) * f < W / 2 + 60)) continue;
        byKand.push({ st, ring, loc, m, flere: [] });
      }
      byKand.sort((a, b) => (a.st.id === valgt) - (b.st.id === valgt) || b.m - a.m);
      for (const b of byKand.slice(-12)) {
        const topp = Math.max(3, (kvRingH.get(b.st.id) || { h: 8 }).h), erV = b.st.id === valgt || b.flere.some(x => x.id === valgt), kl = "nrBy f-" + fane + (kulturF ? " kultur" : "") + (erV ? " valgt" : "");
        const flater = [];
        for (let i = 0; i < b.loc.length - 1; i++) { const a = b.loc[i], c = b.loc[i + 1]; flater.push({ d: Math.hypot((a[0] + c[0]) / 2, (a[1] + c[1]) / 2), poly: [[a[0], a[1], 0], [c[0], c[1], 0], [c[0], c[1], topp], [a[0], a[1], topp]] }); }
        flater.sort((x, y) => y.d - x.d);
        let g = "";
        for (const fl of flater) { const p = klipp(fl.poly); if (p.length >= 3) g += '<polygon points="' + pts(p) + '"/>'; }
        const tak = klipp(b.loc.map(q => [q[0], q[1], topp])); if (tak.length >= 3) g += '<polygon class="tak" points="' + pts(tak) + '"/>';
        if (!g) continue;
        const nr = fane !== "adresser" ? "" : (visningsnavn(b.st).match(/\d+\s*[A-Za-z]?$/) || [""])[0];
        const [ix, iy] = lok(b.st.olon ?? b.st.lon, b.st.olat ?? b.st.lat);
        // andre faner enn Adresser: stedene i bygget får én lapp på stang fra taket, med én linje per sted
        if (fane !== "adresser" && iy > NEAR) {
          const sett1 = new Set(), rader = [b.st].concat(b.flere).filter(x => !sett1.has(x.id) && sett1.add(x.id)).map(x => ({ id: x.id, navn: visningsnavn(x), ikon: ikonHtml(kategoriAv(x.type), 22), valgt: x.id === valgt }));   // samme sted kan finnes i to lister
          // fast nøkkel for bygget (lappen og «og n til» beholdes når et annet sted i bygget velges)
          byggEl.push({ e: { id: "bygg:" + rader.map(r => r.id).sort()[0], lat: b.st.olat ?? b.st.lat, lon: b.st.olon ?? b.st.lon, navn: rader[0].navn, ikon: rader[0].ikon, valgt: erV, rader }, topp });
        }
        if (nr && iy > NEAR) { const q = P(ix, iy, Math.min(topp * 0.55, 4)); g += '<text x="' + q[0].toFixed(1) + '" y="' + q[1].toFixed(1) + '" font-size="' + Math.max(10, Math.min(22, 0.9 * f / iy)).toFixed(0) + '">' + esc(nr) + "</text>"; }
        svg += '<g class="' + kl + '" data-id="' + esc(b.st.id) + '">' + g + "</g>";
      }
      // infokort for valgt adresse
      const va = fane === "adresser" && valgt ? byKand.find(b => b.st.id === valgt) : null;
      if (va) {
        const info = byggInfo(va.ring), linje = [];
        if (info) { if (info.type) linje.push(info.type); if (info.etasjer) linje.push(info.etasjer + (info.etasjer === "1" ? " etasje" : " etasjer")); if (info.aar) linje.push("bygd " + info.aar); }
        kortNaer = '<div class="kvInfo" data-id="' + esc(va.st.id) + '"><b>' + esc(visningsnavn(va.st)) + "</b> · " + kvAvst(va.m) + (linje.length ? "<small>" + esc(linje.join(" · ")) + "</small>" : "") + "</div>";
      }
    }
    // 3D-modeller og kort: hver ting får en enkel modell der den står – hus i kategoriens farge, tre, benk, holdeplass-skilt, stiskilt
    // eller bilderamme – med skygge, og kortet over. Ekte perspektiv (minst 10 px per meter, så fjerne modeller fortsatt synes).
    if (!kvUtvalg.naerTid || performance.now() - kvUtvalg.naerTid > 1000 || kvUtvalg.naerNokkel !== fane + "|" + valgt + "|" + bildeApen) {
      const pool0 = (typeof stederNaa !== "undefined" ? stederNaa : []).concat(typeof listeData !== "undefined" ? listeData : []);
      kvUtvalg.naerEl = kvLagElementer(pool0); kvUtvalg.naerTid = performance.now(); kvUtvalg.naerNokkel = fane + "|" + valgt + "|" + bildeApen;
    }
    const modellAv = e => e.bilde != null ? "bilde" : e.avg ? "stopp" : fane === "stier" ? "sti" : /benk/i.test(e.kat || "") ? "benk" : /park|natur|tre\b|skog|utsikt|topp|friluft|lekeplass|badeplass/i.test(e.kat || "") ? "tre" : "hus";
    // ROMLIG: et fast utvalg av de nærmeste tingene rundt deg (360°, høyst 12, med treghet så utvalget ikke bytter hele tiden) står på
    // sin plass i rommet. Det som er bak eller ved siden av deg er der fortsatt – det kommer til syne når du snur deg. Det du nærmer deg,
    // blir større (ekte perspektiv). Kortene er faste elementer som glir og tones inn/ut i stedet for å blinke, og beholder høyden sin.
    const alle = [], sett = new Set();
    for (const e of kvUtvalg.naerEl || []) {
      if (!Number.isFinite(e.lat) || sett.has(e.id) || nrIBygg.has(e.id)) continue; sett.add(e.id);
      const [x, y] = lok(e.lon, e.lat), d = Math.hypot(x, y); if (d > 1500) continue;
      alle.push({ e, x, y, d, ex: (e.lon - lon0) * kx, ny: (e.lat - lat0) * ky });
    }
    for (const be of byggEl) { if (sett.has(be.e.id)) continue; sett.add(be.e.id); const [x, y] = lok(be.e.lon, be.e.lat), d = Math.hypot(x, y); alle.push({ e: be.e, x, y, d, topp: be.topp }); }
    alle.sort((a, b) => (b.e.valgt - a.e.valgt) || a.d - b.d);
    const rang = new Map(alle.map((t, i) => [t.e.id, i]));
    const utvalg = new Set(alle.slice(0, 12).map(t => t.e.id));
    for (const id of naerUtvalg) if (rang.has(id) && rang.get(id) < 16) utvalg.add(id); // treghet: blir med til den er godt ute av topp 12
    naerUtvalg = utvalg;
    const vis = alle.filter(t => utvalg.has(t.e.id)), plassert = [], ny = new Map(), flater = [];
    // nærmest først ved plassering (de nære får ønsket plass), men tegnes fjernest først
    const tegn = [];
    // størrelsen følger rekkefølgen etter avstand: nærmeste lapp størst (1,25), hver neste 7 % mindre, minst 0,65
    const nr = new Map(vis.slice().sort((a, b) => a.d - b.d).map((t, i) => [t.e.id, i]));
    for (const t of vis) {
      const synlig = t.y > 0.25 && Math.abs(t.x / t.y) * f < W / 2 + 80;
      const k = Math.max(0, Math.min(1, Math.log(Math.max(t.d, 2) / 2) / Math.log(750)));
      const sk = Math.max(0.65, 1.25 - 0.07 * nr.get(t.e.id));
      const før = kvVist.get(t.e.id);
      if (!synlig) { tegn.push({ t, synlig, før, k, sk }); continue; }
      const m = modellAv(t.e), skal = Math.max(1, 10 * t.y / f), bunn = P(t.x, t.y, 0), ppm = f / t.y * skal, mTopp = P(t.x, t.y, t.topp != null ? t.topp + 1 : (t.d < 5 ? 1.2 : 2) * skal)[1];   // steder i bygg: stanga står opp fra taket
      // lappens faktiske størrelse (målt når teksten sist ble endret); første gang et anslag
      const mal = før && før.el && før.el._str, bw = (mal ? mal[0] : 44 + 7.5 * t.e.navn.length) * sk + 6, bh = (mal ? mal[1] : 46) * sk + 8;
      const yAv = l => Math.max(34 + l * (bh + 4), mTopp - 6 - l * (bh + 4));
      const fri = l => !plassert.some(p => Math.abs(p.x - bunn[0]) < (p.w + bw) / 2 && Math.abs(p.y - yAv(l)) < (p.h + bh) / 2);
      let lvl = før && før.lvl != null && fri(før.lvl) ? før.lvl : -1;
      if (lvl < 0) for (let l = 0; l < 5; l++) if (fri(l)) { lvl = l; break; }
      // ingen ledig plass: lappen skjules (de nærmeste er plassert først, så det er en av de fjerneste); den valgte vises alltid
      if (lvl < 0 && !t.e.valgt) { tegn.push({ t, synlig: false, før, k, sk }); continue; }
      if (lvl < 0) lvl = 0;
      const yTopp = yAv(lvl);
      plassert.push({ x: bunn[0], y: yTopp, w: bw, h: bh });
      tegn.push({ t, synlig, før, k, sk, bunn, m, ppm, mTopp, yTopp, lvl, bh });
    }
    for (const o of tegn.slice().reverse()) {
      const { t, synlig, k, sk } = o;
      let el = o.før && o.før.el;
      if (!el) {
        el = document.createElement("div"); el.className = "kvLapp nr"; el.dataset.id = t.e.id; el.style.opacity = "0";
        if (t.e.bilde != null) el.dataset.bilde = t.e.bilde;
        kvLapper.appendChild(el);
      }
      ny.set(t.e.id, { el, lvl: synlig ? o.lvl : o.før && o.før.lvl });
      const op = !synlig ? 0 : t.e.valgt ? 1 : (1 - 0.45 * k) * (t.e.stengt ? 0.55 : 1);
      if (el.style.opacity !== op.toFixed(2)) el.style.opacity = op.toFixed(2);
      el.style.pointerEvents = synlig ? "" : "none";
      if (!synlig) continue;
      const { bunn, yTopp } = o;
      // lappen kan måtte stå under bakkepunktet (fullt over): da går stanga ned til lappens overkant, ikke gjennom den
      const yStang = yTopp > bunn[1] ? yTopp - o.bh + 8 : yTopp;
      // ekte 3D-modell: flatene legges i felles liste og tegnes fjernest først etter løkka
      // ikon på stang: stang fra bakken opp til ikonet, og en svak prikk på bakken
      svg += '<ellipse class="nrFot" cx="' + bunn[0].toFixed(1) + '" cy="' + bunn[1].toFixed(1) + '" rx="' + Math.max(2, 0.35 * f / t.y).toFixed(1) + '" ry="' + Math.max(1, 0.1 * f / t.y).toFixed(1) + '" opacity="' + op.toFixed(2) + '"/>'
        + '<line class="nrStang" x1="' + bunn[0].toFixed(1) + '" y1="' + bunn[1].toFixed(1) + '" x2="' + bunn[0].toFixed(1) + '" y2="' + yStang.toFixed(1) + '" opacity="' + (op * 0.7).toFixed(2) + '"/>';
      const tf = "translate(" + Math.round(bunn[0]) + "px," + Math.round(yTopp) + "px) translate(-50%,-100%) scale(" + sk.toFixed(2) + ")";
      if (el.style.transform !== tf) el.style.transform = tf;
      const zi = String(t.e.valgt ? 1000 : Math.round(900 - k * 800)); if (el.style.zIndex !== zi) el.style.zIndex = zi;
      const at = kvAvst(t.d) + (t.e.info ? " · " + t.e.info : "") + (t.e.avg && kvAvg.has(t.e.id) && kvAvg.get(t.e.id).tekst ? " · " + kvAvg.get(t.e.id).tekst : "");
      // én linje per sted (ikon, navn; avstanden på første linje); flere enn tre steder i et bygg: to linjer og «og n til» (trykk viser alle)
      const rader = t.e.rader || [{ id: t.e.id, navn: t.e.navn, ikon: t.e.ikon, valgt: t.e.valgt }];
      const viste = rader.length > 3 && !nrApneBygg.has(t.e.id) ? rader.slice(0, 2) : rader;
      let lh = viste.map((r, i) => '<div class="nrRad' + (r.valgt ? " valgt" : "") + '" data-id="' + esc(r.id) + '"><span class="kvIk">' + r.ikon + "</span><b>" + esc(r.navn) + "</b>" + (i === 0 ? "<small>" + esc(at) + "</small>" : "") + "</div>").join("");
      if (viste.length < rader.length) lh += '<div class="nrRad nrFler" data-fler="' + esc(t.e.id) + '">' + (EN ? "and " + (rader.length - viste.length) + " more" : "og " + (rader.length - viste.length) + " til") + "</div>";
      if (el._h !== lh) { el._h = lh; el.innerHTML = lh; el._str = null; }
      if (!el._str) el._str = [el.offsetWidth, el.offsetHeight];   // måles bare når teksten er ny (uten skalering)
      if (t.e.avg) kvHentAvg(t.e);
      el.classList.toggle("valgt", !!t.e.valgt); el.classList.toggle("vindu", t.e.bilde != null);
    }
    // modellenes flater, fjernest først (malerens metode), med lys fra sørøst og ovenfra
    flater.sort((a, b) => b.d - a.d);
    for (const fl of flater) svg += '<polygon class="nrFlate' + (fl.valgt ? " valgt" : "") + '" points="' + pts(fl.p) + '" fill="' + fl.farge + '" opacity="' + fl.op + '"/>';
    for (const [id, v] of kvVist) if (!ny.has(id)) { v.el.style.opacity = "0"; setTimeout(() => v.el.remove(), 300); }
    kvVist = ny;
    // Kompass (slås på i menyen): N, Ø, S og V i blå kort på horisonten,
    // og retningen du har gått som en stiplet blå strek på bakken bak deg, fram til deg
    const kompPaa = !!(window.himmelPaa && window.himmelPaa());
    if (!kompPaa) { const x = -5000 * sa, y = 5000 * ca; if (y > 0) { const sx = W / 2 + x / y * f; if (sx > 8 && sx < W - 8) kortNaer += '<span class="nrN" style="left:' + Math.round(sx) + "px;top:" + Math.round(naerHz) + 'px">N</span>'; } }
    if (kompPaa) {
      for (const [g, b] of [[0, "N"], [90, EN ? "E" : "Ø"], [180, "S"], [270, EN ? "W" : "V"]]) {
        const dx = Math.sin(g * Math.PI / 180) * 5000, dy = Math.cos(g * Math.PI / 180) * 5000, x = dx * ca - dy * sa, y = dx * sa + dy * ca;
        if (y <= 0) continue; const sx = W / 2 + x / y * f; if (sx < -20 || sx > W + 20) continue;
        kortNaer += '<span class="nrHim" style="left:' + Math.round(sx) + "px;top:" + Math.round(naerHz) + 'px">' + b + "</span>";
      }
      let g = null; try { g = typeof snittRetning === "function" ? snittRetning(boksRadius) : null; } catch (e) {}
      if (g != null) {
        const bak = (g + 180) * Math.PI / 180, ende = [Math.sin(bak), Math.cos(bak)];
        const p = klipp([[ende[0] * NAER_R * ca - ende[1] * NAER_R * sa, ende[0] * NAER_R * sa + ende[1] * NAER_R * ca, 0], [ende[0] * 1.2 * ca - ende[1] * 1.2 * sa, ende[0] * 1.2 * sa + ende[1] * 1.2 * ca, 0]]);
        if (p.length >= 2) svg += '<polyline class="nrGatt" points="' + pts(p) + '"/>';
        kortNaer += '<span class="nrGattT">' + esc((EN ? "Walked " : "Gått ") + RETN_KORT[Math.round(g / 45) % 8] + " " + Math.round(g) + "°") + "</span>";
      }
    }
    const helt = '<svg class="kv3dSvg" width="' + W + '" height="' + H + '">' + svg + "</svg>";
    if (kv3dLag.dataset.h !== helt) { kv3dLag.dataset.h = helt; kv3dLag.innerHTML = helt; }
    if (kvByggLag.dataset.h !== kortNaer) { kvByggLag.dataset.h = kortNaer; kvByggLag.innerHTML = kortNaer; }
    if (kvGateLag.innerHTML) { kvGateLag.innerHTML = ""; kvGateLag.dataset.h = ""; }
  }
  // fanens elementer som kan få lapp (Bilder: bildene; Adresser: ingen lapper)
  function kvLagElementer(pool) {
    return fane === "bilder" ? bilder.map((b, i) => ({ id: b.id, lat: b.lat, lon: b.lon, navn: b.tittel || "Bilde", ikon: '<img class="kvBildeIk" src="' + esc(b.liten || "") + '" alt="">', valgt: i === bildeApen, bilde: i, info: b.dag ? b.dag.slice(0, 4) : "" }))
      : fane === "huske" || fane === "adresser" ? [] : pool.filter(st => st && iFane(st, fane)).map(st => ({ id: st.id, lat: st.olat ?? st.lat, lon: st.olon ?? st.lon, navn: visningsnavn(st), ikon: ikonHtml(kategoriAv(st.type), 22), kat: kategoriAv(st.type), valgt: st.id === valgt, ...kvEkstra(st) }));
  }
  // Wikipedia-innledning for kulturminner og historie (ved trykk)
  async function kvHentWiki(id) {
    const st = (typeof stederNaa !== "undefined" ? stederNaa : []).concat(typeof listeData !== "undefined" ? listeData : []).find(x => x && x.id === id);
    const w = st && wikiAv(st), m = typeof w === "string" && w.match(/^([a-z]{2,3}):(.+)$/);
    if (!m) { kvWiki = { id, tekst: "Ingen Wikipedia-artikkel." }; kameraTegn(); return; }
    kvWiki = { id, tekst: "Henter …" }; kameraTegn();
    try {
      const d = await (await fetch("https://" + m[1] + ".wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(m[2].replace(/ /g, "_")))).json();
      if (kvWiki && kvWiki.id === id) { const tx = String(d.extract || "").trim(); kvWiki.tekst = tx.length > 260 ? tx.slice(0, 257).replace(/\s+\S*$/, "") + " …" : tx || "Fant ingen innledning."; kameraTegn(); }
    } catch (e) { if (kvWiki && kvWiki.id === id) { kvWiki.tekst = "Fikk ikke hentet artikkelen."; kameraTegn(); } }
  }
  const kvByggLag = kv.querySelector(".kvBygg");
  // høyder (moh.) for deg og stedene med lapp, hentet fra høydedataene i bakgrunnen (høyst hvert 3. sekund) og husket
  const kvHoyde = new Map(); let kvMegH = null, kvMegPos = null, kvMangler = [], kvHenterH = false, kvHentetTid = 0;
  async function kvHentHoyder() {
    if (kvHenterH || !minPos || !window.hoyderFor || Date.now() - kvHentetTid < 3000) return;
    const megFlyttet = !kvMegPos || avstand(kvMegPos, minPos) > 20;
    if (!megFlyttet && !kvMangler.length) return;
    kvHenterH = true; kvHentetTid = Date.now();
    const st = kvMangler.slice(0, 12), pos = { lat: minPos.lat, lon: minPos.lon };
    try {
      const h = await window.hoyderFor([[pos.lon, pos.lat]].concat(st.map(x => [x.lon, x.lat])));
      if (Number.isFinite(h[0])) { kvMegH = h[0]; kvMegPos = pos; }
      st.forEach((x, i) => { if (Number.isFinite(h[i + 1])) kvHoyde.set(x.id, h[i + 1]); });
      kameraTegn();
    } catch (e) {} finally { kvHenterH = false; }
  }
  async function startKamera() {
    kv.hidden = false; kvMeld.hidden = true; document.body.classList.add("kameraModus"); pxTegnKart();   // armene vises ikke i Nært 3D
    // kameraet er lagt bort: visningen er en minimal 3D-gjengivelse av det som er rundt deg (innen 10 m), tegnet fra kartdataene
    if (KV_NAER) { kv.classList.add("naer3d"); nrSistValgt = valgt; nrLaas = null; nrKnapperVis(); if (nrKamera) nrKameraStart(); return; }
    if (kvStrom) return;
    try {
      kvStrom = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      if (!kameraPaa) { stoppKamera(); return; }
      kvVideo.srcObject = kvStrom; kvVideo.play().catch(() => {});
      kvFilter();
      logg("Kamera: på");
    } catch (e) {
      kvMeld.hidden = false; kvMeld.textContent = EN ? "No access to the camera" : "Fikk ikke tilgang til kameraet";
      logg("Kamera: " + (e && e.name || "feil"), true);
    }
  }
  // kamerabildet bak Nært 3D (uten filtre)
  async function nrKameraStart() {
    kv.classList.add("medKamera");
    if (kvStrom) return;
    try {
      kvStrom = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      if (!kameraPaa || !nrKamera) { nrKameraStopp(); return; }
      kvVideo.srcObject = kvStrom; kvVideo.play().catch(() => {});
    } catch (e) {
      nrKamera = false; nrKnapperVis(); kv.classList.remove("medKamera");
      kvMeld.hidden = false; kvMeld.textContent = EN ? "No access to the camera" : "Fikk ikke tilgang til kameraet"; setTimeout(() => { kvMeld.hidden = true; }, 3000);
    }
  }
  function nrKameraStopp() {
    kv.classList.remove("medKamera");
    if (kvStrom) { kvStrom.getTracks().forEach(t => t.stop()); kvStrom = null; kvVideo.srcObject = null; }
  }
  // ruten vises også på kartet (samme blå linje med hvite prikker), så lenge Nært 3D er låst mot et sted og Rute er på
  let nrKartSist = null;
  function nrKartRute(r) {
    if (r === nrKartSist) return; nrKartSist = r;
    try {
      const data = { type: "FeatureCollection", features: r ? [{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: r.pk.map(q => [q.lon, q.lat]) } }] : [] };
      const k = kart.getSource("naer-rute");
      if (k) { k.setData(data); return; }
      if (!r) return;
      kart.addSource("naer-rute", { type: "geojson", data });
      const under = kart.getLayer("steder-ikon") ? "steder-ikon" : undefined;
      kart.addLayer({ id: "naer-rute", type: "line", source: "naer-rute", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#1a73e8", "line-width": 3, "line-opacity": 0.9 } }, under);
      kart.addLayer({ id: "naer-rute-prikk", type: "line", source: "naer-rute", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff", "line-width": 1.5, "line-dasharray": [0.1, 3] } }, under);
    } catch (e) {}
  }
  function nrKnapperVis() {
    for (const b of nrKnapper.querySelectorAll(".nrKnapp")) if (b.dataset.nr !== "fane") b.classList.toggle("paa", b.dataset.nr === "kamera" ? nrKamera : nrRute);
  }
  function stoppKamera() {
    try { nrKartRute(null); } catch (e) {}
    kv.hidden = true; document.body.classList.remove("kameraModus"); pxTegnKart();
    if (kvStrom) { kvStrom.getTracks().forEach(t => t.stop()); kvStrom = null; kvVideo.srcObject = null; }
  }
  const peiling = (a, b) => { const d = Math.PI / 180, y = Math.sin((b.lon - a.lon) * d) * Math.cos(b.lat * d), x = Math.cos(a.lat * d) * Math.sin(b.lat * d) - Math.sin(a.lat * d) * Math.cos(b.lat * d) * Math.cos((b.lon - a.lon) * d); return (Math.atan2(y, x) / d + 360) % 360; };
  const kvAvst = m => m >= 1000 ? (m / 1000).toFixed(1).replace(".", ",") + " km" : Math.round(m / 10) * 10 + " m";
  // høyst ca. 15 ganger i sekundet (lappene glir mykt mellom oppdateringene), så kameraet ikke tar hovedtråden fra resten av appen
  let kvSistTegnet = 0;
  function kameraTegn() {
    if (kvRamme) return;
    kvRamme = -1;
    setTimeout(() => { kvRamme = requestAnimationFrame(kameraTegnNaa); }, Math.max(0, (KV_NAER ? 33 : 66) - (performance.now() - kvSistTegnet)));
  }
  // merkelappen oppe til venstre: stedet visningen er låst mot, avstand (langs ruten når den finnes) og gangtid
  function nrLaasVis(maal) {
    const el = kv.querySelector(".nrLaas"); if (!el) return;
    if (!maal && nrFri != null) {
      const g = ((Math.round(nrFri) % 360) + 360) % 360;
      const h = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-4 5 4 5M16 7l4 5-4 5"/></svg><b>' + (EN ? "Free direction" : "Fri retning") + "</b><span>" + RETN_KORT[Math.round(g / 45) % 8] + " " + g + "°</span>" + '<button type="button" class="nrLaasX" aria-label="' + (EN ? "Back to compass" : "Tilbake til kompasset") + '">×</button>';
      if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; }
      el.hidden = false; return;
    }
    if (!maal) { if (!el.hidden) { el.hidden = true; el.dataset.h = ""; } return; }
    const m = nrRute && nrRuteC && nrRuteC.id === nrLaas ? nrRuteC.len : avstand(minPos, maal), min = Math.max(1, Math.round(m / 80));
    const h = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><b>' + esc(maal.navn) + "</b><span>" + kvAvst(m) + " · " + min + " min</span>" + '<button type="button" class="nrLaasX" aria-label="' + (EN ? "Unlock" : "Lås opp") + '">×</button>';
    if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; }
    el.hidden = false;
  }
  nrKnapper.addEventListener("click", e => {
    const k = e.target.closest(".nrKnapp"); if (!k) return;
    if (k.dataset.nr === "fane") { if (window.nesteFane) window.nesteFane(1); return; }
    {
      if (k.dataset.nr === "kamera") { nrKamera = !nrKamera; try { localStorage.setItem("rundt-meg-naer-kamera", nrKamera ? "1" : "0"); } catch (err) {} if (nrKamera) nrKameraStart(); else nrKameraStopp(); }
      else { nrRute = !nrRute; nrRuteC = null; try { localStorage.setItem("rundt-meg-naer-rute", nrRute ? "1" : "0"); } catch (err) {} }
      nrKnapperVis(); kameraTegn();
    }
  });
  kv.addEventListener("click", e => {
    if (e.target.closest(".nrLaasX")) { if (nrLaas) { nrLaas = null; nrRuteC = null; } else nrFri = null; kameraTegn(); }
  });
  // dra sidelengs i 3D-bildet: fri retning (låsen slippes). Et trykk uten å dra velger fortsatt det du trykker på.
  { let start = null, dratt = false;
    kv.addEventListener("pointerdown", e => {
      dratt = false;   // et nytt trykk: et drag som sluttet uten klikk, skal ikke spise neste trykk (f.eks. på en knapp)
      if (!KV_NAER || e.button > 0 || e.target.closest(".nrLaas")) return;
      start = { x: e.clientX, y: e.clientY, g: kvDreid ?? 0, id: e.pointerId }; dratt = false;
    });
    kv.addEventListener("pointermove", e => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x;
      if (!dratt) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - start.y)) return; dratt = true; try { kv.setPointerCapture(e.pointerId); } catch (err) {} if (nrLaas) { nrLaas = null; nrRuteC = null; } }
      nrFri = start.g - dx * nrGradPerPx; kameraTegn();
    });
    const slutt = () => { start = null; };
    kv.addEventListener("pointerup", slutt); kv.addEventListener("pointercancel", slutt);
    // klikket som kommer etter et drag, skal ikke velge noe
    kv.addEventListener("click", e => { if (dratt) { dratt = false; e.stopPropagation(); e.preventDefault(); } }, true);
  }
  // Nært 3D tegnes på nytt to ganger i sekundet (nytt valgt sted, ny posisjon), i tillegg til når kompasset endrer seg
  setInterval(() => { if (kameraPaa && KV_NAER) kameraTegn(); }, 500);
  function kameraTegnNaa() {
    {
      kvRamme = 0; kvSistTegnet = performance.now();
      if (!kameraPaa) return;
      const W = kv.clientWidth, H = kv.clientHeight; if (!W || !H) return;
      // retningen kameraet ser (kompasset), jevnet ut
      // Nært 3D: et nytt valgt sted (på kartet, i lista eller her) låser visningen mot stedet; × låser opp
      if (KV_NAER && valgt !== nrSistValgt) { nrSistValgt = valgt; nrLaas = valgt || null; nrRuteC = null; if (nrLaas) nrFri = null; }
      const maal = KV_NAER && minPos ? nrMaal() : null, mot = maal ? peiling(minPos, maal) : (retningHarVerdi && Number.isFinite(retning) ? retning : null);
      let rest = 0;
      if (KV_NAER && nrFri != null && !maal) kvDreid = nrFri;
      else if (mot != null) { const d = ((mot - (kvDreid ?? mot)) % 360 + 540) % 360 - 180; kvDreid = (kvDreid ?? mot) + d * (maal ? 0.18 : 0.1); rest = Math.abs(d); }
      if (KV_NAER) nrLaasVis(maal);
      // jeg-ikonet på kartet følger den frie retningen (og går tilbake til kompasset når den slippes)
      { const fri = KV_NAER && nrFri != null && !maal; if (fri || nrFriVist) { nrFriVist = fri; try { oppdaterMeg(); } catch (e) {} } }
      if (maal && rest > 0.5) setTimeout(kameraTegn, 0);
      const h = ((kvDreid ?? 0) % 360 + 360) % 360;
      const ret = g => RETN_KORT[Math.round(((g % 360) + 360) % 360 / 45) % 8];
      const kt = "<span>" + ret(h - 45) + "</span><b>" + ret(h) + " " + Math.round(h) + "°</b><span>" + ret(h + 45) + "</span>";
      if (kvKomp.dataset.h !== kt) { kvKomp.dataset.h = kt; kvKomp.innerHTML = kt; }
      if (!minPos) { kvLapper.textContent = ""; kvVist.clear(); return; }
      // synsfelt: stående telefon ca. 50° bredt / 65° høyt (liggende omvendt). Horisonten flytter seg når telefonen vippes (jevnet ut).
      const staaende = W < H, HF = staaende ? 50 : 65, VF = staaende ? 65 : 50;
      const hold = vippJevn == null ? 90 : Math.min(120, vippJevn), yMaal = H / 2 - (90 - hold) / VF * H;
      kvHorisont = kvHorisont == null ? yMaal : kvHorisont + (yMaal - kvHorisont) * 0.15;
      if (KV_NAER) { nrGradPerPx = (staaende ? 60 : 75) / W; kvNaerTegn(W, H, h, staaende ? 60 : 75); return; }
      // mellomting: lappene følger horisonten bare litt (35 %, høyst 15 % av bildet), og stables etter høyde i terrenget:
      // et sted som ligger høyere enn deg (sett fra der du står), havner høyere opp; lavere steder lenger ned
      const yBase = H / 2 + Math.max(-0.15 * H, Math.min(0.15 * H, (kvHorisont - H / 2) * 0.35));
      // roligere lapper: de som allerede vises, beholdes til de er godt utenfor bildet (hysterese), får forrang og beholder høyden sin
      // bare elementene i fanen som er valgt (Bilder: bildene med et lite bilde som ikon; Adresser: ingen lapper, bare de gule byggfeltene). Ekte plass, også for steder utenfor kartrammen.
      // utvalget (fanens elementer med ekstra tekst) bygges på nytt høyst én gang i sekundet, eller når fane eller valg endres
      const nokkel = fane + "|" + valgt + "|" + bildeApen + "|" + (typeof stederNaa !== "undefined" ? stederNaa.length : 0) + "|" + (typeof listeData !== "undefined" ? listeData.length : 0) + "|" + bilder.length;
      if (kvUtvalg.nokkel !== nokkel || performance.now() - kvUtvalg.tid > 1000) {
        const pool0 = (typeof stederNaa !== "undefined" ? stederNaa : []).concat(typeof listeData !== "undefined" ? listeData : []);
        kvUtvalg = { nokkel, tid: performance.now(), pool: pool0, elementer: kvLagElementer(pool0), naer: pool0.filter(st => st && avstand(minPos, st) < 320) };
      }
      const pool = kvUtvalg.naer, sett = new Set(), kand = [];
      const elementer = kvUtvalg.elementer;
      for (const st of elementer) {
        if (!Number.isFinite(st.lat) || sett.has(st.id)) continue; sett.add(st.id);
        const m = avstand(minPos, st); if (m > 3000 || m < 5) continue;
        const rel = ((peiling(minPos, st) - h) % 360 + 540) % 360 - 180, var0 = kvVist.has(st.id);
        if (Math.abs(rel) > HF / 2 + (var0 ? 12 : 0)) continue;
        kand.push({ st, m, rel, var0 });
      }
      // valgt sted (klikket på kartet eller her) først, så de som allerede vises, så nærmest
      kand.sort((a, b) => (b.st.valgt - a.st.valgt) || (b.var0 - a.var0) || a.m - b.m);
      const plassert = [], ny = new Map(); kvMangler = [];
      for (const k of kand) {
        if (plassert.length >= 8) break;
        // alt etter avstand: nære lapper store, tydelige og nederst/foran; fjerne små, svakere og høyere opp (t: 0 ved 15 m, 1 ved 1,5 km)
        const t = Math.max(0, Math.min(1, Math.log(k.m / 15) / Math.log(100))), sk = 1.2 - 0.7 * t;
        const hp = kvHoyde.get(k.st.id), vinkel = hp != null && kvMegH != null ? Math.atan2(hp - kvMegH, k.m) * 180 / Math.PI : 0;
        const før0 = kvVist.get(k.st.id), x = W / 2 + k.rel / (HF / 2) * W / 2, bw = ((før0 && før0.el.offsetWidth) || 44 + 7.5 * k.st.navn.length) * sk + 6, bh = 34 * sk;
        const y0 = Math.max(70, Math.min(H - 60, yBase + 20 - t * 70 - vinkel / VF * H * 2.5));
        const fri = lvl => { const y = y0 - lvl * (bh + 4); return !plassert.some(p => Math.abs(p.x - x) < (p.w + bw) / 2 && Math.abs(p.y - y) < (p.h + bh) / 2); };
        const før = kvVist.get(k.st.id);
        let lvl = før && fri(før.lvl) ? før.lvl : -1;
        if (lvl < 0) for (let l = 0; l < 5; l++) if (fri(l)) { lvl = l; break; }
        if (lvl < 0) continue;
        const y = y0 - lvl * (bh + 4); if (y < 20 || y > H - 50) continue;
        if (!kvHoyde.has(k.st.id)) kvMangler.push(k.st);
        plassert.push({ x, y, w: bw, h: bh });
        let el = før && før.el;
        if (!el) {
          el = document.createElement("div"); el.className = "kvLapp"; el.dataset.id = k.st.id;
          if (k.st.bilde != null) el.dataset.bilde = k.st.bilde;
          el.innerHTML = '<span class="kvIk">' + k.st.ikon + '</span><span><b>' + esc(k.st.navn) + "</b><small></small></span>";
          kvLapper.appendChild(el);
        }
        const tf = "translate(" + Math.round(x) + "px," + Math.round(y) + "px) translate(-50%,-100%) scale(" + sk.toFixed(2) + ")";
        if (el.style.transform !== tf) el.style.transform = tf;
        const op = (k.st.valgt ? 1 : (1 - 0.45 * t) * (k.st.stengt ? 0.55 : 1)).toFixed(2), zi = String(k.st.valgt ? 1000 : Math.round(900 - t * 800));
        if (el.style.opacity !== op) el.style.opacity = op; if (el.style.zIndex !== zi) el.style.zIndex = zi;
        const at = kvAvst(k.m) + (k.st.info ? " · " + k.st.info : "") + (k.st.avg && kvAvg.has(k.st.id) && kvAvg.get(k.st.id).tekst ? " · " + kvAvg.get(k.st.id).tekst : ""), sm = el.querySelector("small"); if (sm.textContent !== at) sm.textContent = at;
        if (k.st.avg) kvHentAvg(k.st);
        el.classList.toggle("valgt", k.st.valgt); el.classList.toggle("stengt", !!k.st.stengt); el.classList.toggle("vindu", k.st.bilde != null);
        ny.set(k.st.id, { el, lvl });
      }
      for (const [id, v] of kvVist) if (!ny.has(id)) v.el.remove();
      kvVist = ny;
      kvHentHoyder();
      // ---- Adresser i kameraet (bare når Adresser-fanen er valgt), innen 150 m:
      //  · ekte byggform: hvert hjørne i omrisset, ved bakken og på taket, regnes over til bildet (vinkel sideveis og opp/ned fra øyehøyde 1,6 m),
      //    og byggets omriss i bildet (konveks hylse) fylles i adressefargen, med takkanten og hjørnene som streker
      //  · terreng: bunnen legges på byggets egen bakkehøyde (høydedata), målt mot din
      //  · skjuling: nærmere bygg skjuler det som ligger bak (maske), og bygg som er nesten helt skjult tegnes ikke
      //  · husnummer på fasaden og en prikk ved inngangen (adressepunktet)
      //  · valgt adresse sterkere, med infokort (adresse, avstand, byggtype, etasjer, byggeår); utenfor bildet: pil i kanten som peker dit
      const grad = 180 / Math.PI, megG = kvMegH ?? 0;
      const proj = (lon, lat, z) => {
        const q = { lat, lon }, r = ((peiling(minPos, q) - h) % 360 + 540) % 360 - 180, d = Math.max(1, avstand(minPos, q));
        return { x: W / 2 + r / (HF / 2) * W / 2, y: kvHorisont - Math.atan2(z - 1.6, d) * grad / VF * H, r, d };
      };
      const hylse = pts => {
        const p = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y), kryss = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x), lo = [], hi = [];
        for (const q of p) { while (lo.length >= 2 && kryss(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
        for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (hi.length >= 2 && kryss(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
        return lo.slice(0, -1).concat(hi.slice(0, -1));
      };
      const byggKand = [];
      let valgtAdr = null;
      // Kultur og Historie: vernede/historiske bygg tegnes på samme måte, i brunt
      const kulturFane = fane === "lokalhistorie" || fane === "historie";
      if (fane === "adresser" || kulturFane) for (const st of pool) {
        if (!st || (fane === "adresser" ? st.type !== "adresse" : !(iFane(st, fane) && st.tags && (st.tags.heritage || st.tags.building || st.tags.historic === "building")))) continue;
        if (st.id === valgt && fane === "adresser") valgtAdr = st;
        const m = avstand(minPos, st); if (m > 150) continue;
        // omriss, høyde og bygginfo slås opp én gang per adresse og huskes (oppslaget er tungt, og dette kjøres mange ganger i sekundet)
        let ring = kvRing.get(st.id);
        if (ring === undefined) { ring = null; try { ring = byggFor(st, true); } catch (e) {} kvRing.set(st.id, ring); if (ring) kvRingH.set(st.id, byggHoyde(ring)); }
        if (!ring || ring.length < 3 || byggKand.some(b => b.ring === ring)) continue;
        let lo = Infinity, hi2 = -Infinity, dn = Infinity, cx = 0, cy = 0;
        for (const [lo0, la0] of ring) {
          const q = { lat: la0, lon: lo0 }, r = ((peiling(minPos, q) - h) % 360 + 540) % 360 - 180;
          lo = Math.min(lo, r); hi2 = Math.max(hi2, r); dn = Math.min(dn, avstand(minPos, q)); cx += lo0; cy += la0;
        }
        if (hi2 - lo > 170 || hi2 < -HF / 2 - 5 || lo > HF / 2 + 5 || Math.abs(lo) > 85 || Math.abs(hi2) > 85) continue;
        // bygg du står inntil eller i (nærmere enn 15 m) dekker hele bildet: de tegnes ikke (unntatt valgt adresse)
        if (dn < 15 && st.id !== valgt) continue;
        byggKand.push({ st, ring, dn, senter: { id: "bygg:" + st.id, lat: cy / ring.length, lon: cx / ring.length } });
      }
      byggKand.sort((a, b) => a.dn - b.dn);
      const tegnet = [];
      let svg = "", valgtVist = false;
      for (const b of byggKand.slice(0, 6)) {
        const hb = kvRingH.get(b.st.id) || { h: 8 }, bakke = kvHoyde.has(b.senter.id) && kvMegH != null ? kvHoyde.get(b.senter.id) - megG : 0;
        if (!kvHoyde.has(b.senter.id)) kvMangler.push(b.senter);
        const bunn = b.ring.map(([x, y]) => proj(x, y, bakke)), topp = b.ring.map(([x, y]) => proj(x, y, bakke + Math.max(3, hb.h)));
        const omr = hylse(bunn.concat(topp)); if (omr.length < 3) continue;
        const bx = [Math.min(...omr.map(q => q.x)), Math.max(...omr.map(q => q.x)), Math.min(...omr.map(q => q.y)), Math.max(...omr.map(q => q.y))];
        if (bx[1] - bx[0] < 6 || bx[1] < 0 || bx[0] > W) continue;
        // nesten helt skjult bak et nærmere bygg: hoppes over (unntatt valgt)
        const flate = (bx[1] - bx[0]) * (bx[3] - bx[2]);
        const skjult = tegnet.some(t => Math.max(0, Math.min(bx[1], t.bx[1]) - Math.max(bx[0], t.bx[0])) * Math.max(0, Math.min(bx[3], t.bx[3]) - Math.max(bx[2], t.bx[2])) > flate * 0.85);
        if (skjult && b.st.id !== valgt) continue;
        if (tegnet.length >= 5 && b.st.id !== valgt) continue;
        const pts = q => q.map(p => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ");
        const mid = "kvm" + tegnet.length, erValgt = b.st.id === valgt; if (erValgt) valgtVist = true;
        // masken skjuler det som ligger bak de nærmere byggene
        svg += '<mask id="' + mid + '"><rect x="-50" y="-50" width="' + (W + 100) + '" height="' + (H + 100) + '" fill="#fff"/>' + tegnet.map(t => '<polygon points="' + t.omr + '" fill="#000"/>').join("") + "</mask>";
        let kanter = '<polyline points="' + pts(topp.concat([topp[0]])) + '"/>';
        for (let i = 0; i < bunn.length - 1; i++) kanter += '<line x1="' + bunn[i].x.toFixed(1) + '" y1="' + bunn[i].y.toFixed(1) + '" x2="' + topp[i].x.toFixed(1) + '" y2="' + topp[i].y.toFixed(1) + '"/>';
        // husnummer midt på fasaden, inngangen som prikk
        const nr = kulturFane ? "" : (visningsnavn(b.st).match(/\d+\s*[A-Za-z]?$/) || [""])[0], sx = (bx[0] + bx[1]) / 2, sy = (bx[2] + bx[3]) / 2, fs = Math.max(10, Math.min(20, 400 / b.dn));
        const inng = proj(b.st.olon ?? b.st.lon, b.st.olat ?? b.st.lat, bakke + 1);
        svg += '<g class="kvBy' + (erValgt ? " valgt" : "") + (kulturFane ? " kultur" : "") + '" data-id="' + b.st.id + '" mask="url(#' + mid + ')"><polygon class="kvByF" points="' + pts(omr) + '"/><g class="kvByK">' + kanter + "</g>" +
          (nr ? '<text x="' + sx.toFixed(1) + '" y="' + sy.toFixed(1) + '" font-size="' + fs.toFixed(0) + '">' + esc(nr) + "</text>" : "") +
          '<circle cx="' + inng.x.toFixed(1) + '" cy="' + inng.y.toFixed(1) + '" r="4"/></g>';
        tegnet.push({ omr: pts(omr), bx });
      }
      // valgt adresse utenfor bildet: pil i kanten som peker dit, med husnummer og avstand
      let pil = "";
      if (valgtAdr && !valgtVist) {
        const q = { lat: valgtAdr.olat ?? valgtAdr.lat, lon: valgtAdr.olon ?? valgtAdr.lon }, r = ((peiling(minPos, q) - h) % 360 + 540) % 360 - 180;
        pil = '<div class="kvPil ' + (r < 0 ? "v" : "h") + '"><b>' + (r < 0 ? "◀ " : "") + esc(visningsnavn(valgtAdr)) + (r < 0 ? "" : " ▶") + "</b><small>" + kvAvst(avstand(minPos, q)) + "</small></div>";
      }
      // valgt element i andre faner (sted, holdeplass, sti, kulturminne, bilde) utenfor bildet: samme pil i kanten
      const valgtEl = elementer.find(e => e.valgt);
      if (!pil && valgtEl && !ny.has(valgtEl.id)) {
        const r = ((peiling(minPos, valgtEl) - h) % 360 + 540) % 360 - 180;
        pil = '<div class="kvPil ' + (r < 0 ? "v" : "h") + '"><b>' + (r < 0 ? "◀ " : "") + esc(valgtEl.navn) + (r < 0 ? "" : " ▶") + "</b><small>" + kvAvst(avstand(minPos, valgtEl)) + "</small></div>";
      }
      // Transport uten noe valgt og ingen holdeplass i bildet: pil til nærmeste holdeplass
      if (!pil && fane === "transport" && !valgtEl && !kand.some(k => k.st.avg)) {
        let best = null; for (const e of elementer) if (e.avg) { const m = avstand(minPos, e); if (!best || m < best.m) best = { e, m }; }
        if (best) { const r = ((peiling(minPos, best.e) - h) % 360 + 540) % 360 - 180; pil = '<div class="kvPil ' + (r < 0 ? "v" : "h") + '"><b>' + (r < 0 ? "◀ " : "") + esc(best.e.navn) + (r < 0 ? "" : " ▶") + "</b><small>nærmeste holdeplass · " + kvAvst(best.m) + "</small></div>"; }
      }
      // infokort for valgt adresse
      let kort = "";
      if (valgtAdr) {
        const ring = kvRing.get(valgtAdr.id), info = ring ? byggInfo(ring) : null, linje = [];
        if (info) { if (info.type) linje.push(info.type); if (info.etasjer) linje.push(info.etasjer + (info.etasjer === "1" ? " etasje" : " etasjer")); if (info.aar) linje.push("bygd " + info.aar); }
        const hb = ring ? kvRingH.get(valgtAdr.id) : null; if (!info?.etasjer && hb && hb.h > 3) linje.push("ca. " + Math.round(hb.h) + " m høyt");
        kort = '<div class="kvInfo"><b>' + esc(visningsnavn(valgtAdr)) + "</b> · " + kvAvst(avstand(minPos, { lat: valgtAdr.olat ?? valgtAdr.lat, lon: valgtAdr.olon ?? valgtAdr.lon })) + (linje.length ? "<small>" + esc(linje.join(" · ")) + "</small>" : "") + "</div>";
      }
      // Kultur og Historie: valgt element får et kort med innledningen fra Wikipedia (hentes ved første trykk)
      if (!kort && valgtEl && (kulturFane) && kvWiki && kvWiki.id === valgtEl.id)
        kort = '<div class="kvInfo kvWiki"><b>' + esc(valgtEl.navn) + "</b>" + (valgtEl.info ? " · " + esc(valgtEl.info) : "") + "<small>" + esc(kvWiki.tekst) + "</small></div>";
      // Stier: stien tegnes på bakken som en grønn linje (de innen 300 m)
      let stiSvg = "";
      if (fane === "stier") for (const st of pool) {
        if (!st || st.type !== "sti" || !st.tags || !Array.isArray(st.tags["@linje"])) continue;
        const lin = st.tags["@linje"]; if (!lin.some(([x, y]) => avstand(minPos, { lat: y, lon: x }) < 300)) continue;
        let p = [];
        const ut = () => { if (p.length > 1) stiSvg += '<polyline class="kvSti' + (st.id === valgt ? " valgt" : "") + '" points="' + p.map(q => q.x.toFixed(1) + "," + q.y.toFixed(1)).join(" ") + '"/>'; p = []; };
        for (const [x, y] of lin) { const q = proj(x, y, 0); if (Math.abs(q.r) < 80 && q.d > 1.5) p.push(q); else ut(); }
        ut();
      }
      // avstandsringer på bakken (alle faner): 50, 100 og 200 m
      let ringer = "";
      for (const dm of [50, 100, 200]) { const y = kvHorisont + Math.atan2(1.6, dm) * grad / VF * H; if (y > 0 && y < H - 40) ringer += '<line class="kvRing" x1="0" x2="' + W + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '"/><text class="kvRingT" x="' + (W - 6) + '" y="' + (y - 3).toFixed(1) + '">' + dm + " m</text>"; }
      // Bilder: valgt bilde legges halvgjennomsiktig over kamerabildet når du peker omtrent dit det ble tatt («før og nå»)
      let forNa = "";
      if (fane === "bilder" && bildeApen >= 0 && bilder[bildeApen]) {
        const b = bilder[bildeApen], r = ((peiling(minPos, b) - h) % 360 + 540) % 360 - 180;
        if (Math.abs(r) < 20 && avstand(minPos, b) < 300) forNa = '<img class="kvForNa' + (kvForNaSterk ? " sterk" : "") + '" src="' + esc(b.stor || b.liten || "") + '" alt="">';
      }
      const helt = forNa + '<svg class="kvByggSvg" width="' + W + '" height="' + H + '">' + ringer + stiSvg + svg + "</svg>" + pil + kort;
      if (kvByggLag.dataset.h !== helt) { kvByggLag.dataset.h = helt; kvByggLag.innerHTML = helt; }
      // gatenavn langs veiene (Adresser-fanen): nærmeste punkt på hver navngitte vei innen 150 m, lagt på bakken (oppdateres hvert 2. sekund fra kartdataene)
      if (fane !== "adresser") kvGater = [];
      else if (Date.now() - kvGaterTid > 2000) {
        kvGaterTid = Date.now(); const m = new Map();
        try {
          for (const f of kart.querySourceFeatures("openmaptiles", { sourceLayer: "transportation_name" })) {
            const nv = f.properties && (f.properties["name:nb"] || f.properties["name:no"] || f.properties.name); if (!nv || !f.geometry) continue;
            const lin = f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.type === "MultiLineString" ? f.geometry.coordinates : [];
            for (const l of lin) for (const [x, y] of l) { const d = avstand(minPos, { lat: y, lon: x }); if (d < 150 && (!m.has(nv) || d < m.get(nv).d)) m.set(nv, { navn: nv, lat: y, lon: x, d }); }
          }
        } catch (e) {}
        kvGater = [...m.values()];
      }
      let gh = "";
      for (const g of kvGater) {
        const p = proj(g.lon, g.lat, 0); if (Math.abs(p.r) > HF / 2 || g.d < 8 || p.y > H - 50) continue;
        gh += '<span class="kvGate" style="transform:translate(' + Math.round(p.x) + "px," + Math.round(p.y) + 'px) translate(-50%,-50%)">' + esc(g.navn) + "</span>";
      }
      if (kvGateLag.dataset.h !== gh) { kvGateLag.dataset.h = gh; kvGateLag.innerHTML = gh; }
      // ---- Trådmodell og 3D-kart: alle bygg innen 120 m (ikke bare adresser), og for 3D-kart også veiene innen 150 m
      let d3 = "";
      if (kvFilterNavn === "trad" || kvFilterNavn === "kart3d") {
        const kart3d = kvFilterNavn === "kart3d", nb = [];
        // byggene innen 120 m finnes på nytt hvert 2. sekund (hele bygglista er stor); retningen sjekkes hver gang
        if (performance.now() - kvNaerByggTid > 2000) {
          kvNaerByggTid = performance.now(); kvNaerBygg = [];
          for (const b of byggListe) { const cx = (b.w + b.e) / 2, cy = (b.s + b.n) / 2, d = avstand(minPos, { lat: cy, lon: cx }); if (d <= 120 && d >= 4) kvNaerBygg.push({ b, d, q: { lat: cy, lon: cx } }); }
        }
        for (const x of kvNaerBygg) { const r = ((peiling(minPos, x.q) - h) % 360 + 540) % 360 - 180; if (Math.abs(r) <= HF / 2 + 25) nb.push(x); }
        nb.sort((a, b) => a.d - b.d);
        const valgte = nb.slice(0, kart3d ? 25 : 15).reverse(); // fjernest først, så de nære males over
        const pts = q => q.map(p => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ");
        if (kart3d) {
          // veier: hvite streker på bakken (fra kartdataene, hvert 2. sekund)
          if (Date.now() - kvVeierTid > 2000) {
            kvVeierTid = Date.now(); kvVeier = [];
            try {
              for (const f of kart.querySourceFeatures("openmaptiles", { sourceLayer: "transportation" })) {
                const lin = f.geometry && (f.geometry.type === "LineString" ? [f.geometry.coordinates] : f.geometry.type === "MultiLineString" ? f.geometry.coordinates : []);
                for (const l of lin || []) if (l.some(([x, y]) => avstand(minPos, { lat: y, lon: x }) < 150)) kvVeier.push(l);
              }
            } catch (e) {}
          }
          for (const l of kvVeier) {
            const p = []; for (const [x, y] of l) { const q = proj(x, y, 0); if (Math.abs(q.r) < 80 && q.d > 2) p.push(q); else if (p.length) break; }
            if (p.length > 1) d3 += '<polyline class="k3Vei" points="' + pts(p) + '"/>';
          }
        } else {
          // rutenett på bakken: ringer på 10, 20, 40 og 80 m og stråler hver 10. grad
          for (const dm of [10, 20, 40, 80]) { const y = kvHorisont + Math.atan2(1.6, dm) * grad / VF * H; if (y < H) d3 += '<line class="trNett" x1="0" x2="' + W + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '"/>'; }
          for (let g = -60; g <= 60; g += 10) { const y0 = kvHorisont + Math.atan2(1.6, 80) * grad / VF * H; d3 += '<line class="trNett" x1="' + (W / 2 + g / (HF / 2) * W / 2 * 0.15).toFixed(1) + '" y1="' + y0.toFixed(1) + '" x2="' + (W / 2 + g * W / 4).toFixed(1) + '" y2="' + (H + 200) + '"/>'; }
        }
        for (const { b } of valgte) {
          let hb = kvByggH.get(b.ring); if (!hb) { hb = byggHoyde(b.ring); kvByggH.set(b.ring, hb); }
          const bunn = b.ring.map(([x, y]) => proj(x, y, 0)), topp = b.ring.map(([x, y]) => proj(x, y, Math.max(3, hb.h)));
          if (bunn.some(q => Math.abs(q.r) > 85)) continue;
          if (kart3d) {
            const omr = hylse(bunn.concat(topp)); if (omr.length < 3) continue;
            d3 += '<polygon class="k3Vegg" points="' + pts(omr) + '"/><polygon class="k3Tak" points="' + pts(topp) + '"/>';
          } else {
            let k = '<polyline points="' + pts(topp) + '"/><polyline points="' + pts(bunn) + '"/>';
            for (let i = 0; i < bunn.length - 1; i++) k += '<line x1="' + bunn[i].x.toFixed(1) + '" y1="' + bunn[i].y.toFixed(1) + '" x2="' + topp[i].x.toFixed(1) + '" y2="' + topp[i].y.toFixed(1) + '"/>';
            d3 += '<g class="trBy">' + k + "</g>";
          }
        }
      }
      const d3h = d3 ? '<svg class="kv3dSvg" width="' + W + '" height="' + H + '">' + d3 + "</svg>" : "";
      if (kv3dLag.dataset.h !== d3h) { kv3dLag.dataset.h = d3h; kv3dLag.innerHTML = d3h; }
    }
  }
  setInterval(() => { if (kameraPaa) kameraTegn(); }, 1000);
  // filterknappen: viser filteret som brukes; trykk åpner lista med alle filtrene (trykk på et navn velger det og lukker lista)
  const kvFilterKn = kv.querySelector(".kvFilterKnapp"), kvFilterListe = kv.querySelector(".kvFilterListe");
  const kvFilterVis = () => {
    kvFilterKn.textContent = "Filter: " + KV_FILTRE.find(([k]) => k === kvFilterNavn)[1] + (kvFilterListe.hidden ? " ▾" : " ▴");
    kvFilterListe.innerHTML = KV_FILTRE.map(([k, n]) => '<button type="button" data-f="' + k + '"' + (k === kvFilterNavn ? ' class="paa"' : "") + ">" + n + "</button>").join("");
  };
  // følsomhetsglideren vises bare for Trådmodell
  const kvFolsomEl = kv.querySelector(".kvFolsom"), kvFolsomInn = kvFolsomEl.querySelector("input");
  kvFolsomInn.value = kvFolsom;
  kvFolsomInn.addEventListener("input", () => { kvFolsom = +kvFolsomInn.value; try { localStorage.setItem("rundt-meg-kamera-folsomhet", String(kvFolsom)); } catch (e) {} });
  const kvFolsomVis = () => { kvFolsomEl.hidden = kvFilterNavn !== "trad"; };
  kvFilterVis(); kvFolsomVis();
  kvFilterKn.addEventListener("click", () => { kvFilterListe.hidden = !kvFilterListe.hidden; kvFilterVis(); if (!kvFilterListe.hidden) { const p = kvFilterListe.querySelector(".paa"); if (p) p.scrollIntoView({ block: "center" }); } });
  kvFilterListe.addEventListener("click", e => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    kvFilterNavn = b.dataset.f; kvFilterListe.hidden = true;
    try { localStorage.setItem("rundt-meg-kamerafilter", kvFilterNavn); } catch (e) {}
    kvFilterVis(); kvFolsomVis(); logg("Kamerafilter: " + kvFilterNavn);
  });
  // trykk på en lapp velger stedet, som et trykk på ikonet i kartet (og omvendt: valgt sted på kartet markeres her)
  // krysset i søkefeltet slår av Nært 3D (standard avslutning for en funksjon), når det ikke er tekst å tømme eller meny å lukke
  document.addEventListener("click", e => {
    if (!kameraPaa || !e.target.closest || !e.target.closest("#sokLukk") || document.body.classList.contains("menyApen")) return;
    const inp = document.getElementById("sok"); if (inp && inp.value) return;
    e.preventDefault(); e.stopImmediatePropagation(); window.kameraBytt();
  }, true);
  kvLapper.addEventListener("click", e => {
    const l = e.target.closest(".kvLapp"); if (!l) return;
    const fler = e.target.closest("[data-fler]"); if (fler) { nrApneBygg.add(fler.dataset.fler); kameraTegn(); return; }
    // en linje i lappen: det stedet (steder i samme bygg har hver sin linje)
    const id = (e.target.closest(".nrRad[data-id]") || l.querySelector(".nrRad[data-id]") || l).dataset.id;
    if (l.dataset.bilde != null) { const i = bilder.findIndex(b => b.id === l.dataset.id); if (i >= 0) apneBilde(i); } else velgFraKart(id);
    if ((fane === "lokalhistorie" || fane === "historie") && valgt === id) kvHentWiki(id);
    kameraTegn();
  });
  kv3dLag.addEventListener("click", e => { const g = e.target.closest(".nrBy"); if (!g) return; velgFraKart(g.dataset.id); if ((fane === "lokalhistorie" || fane === "historie") && valgt) kvHentWiki(valgt); kameraTegn(); });
  kvByggLag.addEventListener("click", e => {
    if (e.target.closest(".kvForNa")) { kvForNaSterk = !kvForNaSterk; kameraTegn(); return; }
    const l = e.target.closest(".kvBy, .kvInfo"); if (!l) return; velgFraKart(l.dataset.id || valgt);
    if ((fane === "lokalhistorie" || fane === "historie") && valgt) kvHentWiki(valgt);
    kameraTegn();
  });
  // to egne valg i menyen (huskes hver for seg, kan være på samtidig): Vipp kart og Kamera
  window.vippKartPaa = () => vippPaa;
  window.vippKartBytt = () => {
    vippPaa = !vippPaa; vippDreid = null; vippZoom = null; if (!vippPaa) { vippSatt = 0; document.documentElement.style.setProperty("--megT", "0"); }
    try { localStorage.setItem("rundt-meg-vipp", vippPaa ? "1" : "0"); } catch (e) {}
    logg("Vipp kart: " + (vippPaa ? "på" : "av"));
    if (vippPaa) { lyttKompass(); if (typeof beOmKompass === "function") beOmKompass(); vippKart(); }
    else if (boks) lasTilBoks(boks, true);
    try { oppdaterMeg(); vippSteder(); } catch (e) {}
  };
  window.kameraErPaa = () => kameraPaa;
  window.kameraBytt = () => {
    kameraPaa = !kameraPaa; kvDreid = null;
    try { localStorage.setItem("rundt-meg-kamera", kameraPaa ? "1" : "0"); } catch (e) {}
    logg("Kamera: " + (kameraPaa ? "på" : "av"));
    if (kameraPaa) { lyttKompass(); if (typeof beOmKompass === "function") beOmKompass(); startKamera(); kameraTegn(); }
    else stoppKamera();
  };
  if (kameraPaa) setTimeout(() => { startKamera(); kameraTegn(); }, 0);
  function fraOrientering(e) {
    vippIkon(e);
    if (e.beta != null && e.gamma != null) sistOrientering = { beta: +e.beta, gamma: +e.gamma };
    const slag = e.type + (e.webkitCompassHeading != null ? " (iOS)" : e.absolute === true ? " (absolutt)" : " (relativ)") + (e.alpha == null && e.webkitCompassHeading == null ? " uten verdi" : "");
    if (!kompassSett.has(slag)) { kompassSett.add(slag); logg("Kompass: " + slag); }
    if (e.webkitCompassHeading != null || (e.absolute === true && e.alpha != null)) kompassData = true;
    if (e.webkitCompassHeading != null && Number.isFinite(+e.webkitCompassHeading)) {
      settRetning(+e.webkitCompassHeading + skjermVinkel());
      return;
    }
    // Android: bruk bare den absolutte (nord-baserte) hendelsen når den finnes; den vanlige kan være relativ og trekke pekeren feil vei
    if (e.type === "deviceorientationabsolute") harAbsoluttKompass = true;
    else if (harAbsoluttKompass) return;
    if (e.absolute === true && e.alpha != null && Number.isFinite(+e.alpha)) settRetning(kompassRetning(+e.alpha, +e.beta || 0, +e.gamma || 0));
  }
  let harAbsoluttKompass = false;
  // retningen spissen peker: mot skjermkanten lengst fra deg, bestemt av hvordan du holder telefonen (ikke av hvilken vei skjermbildet er snudd).
  // Holder du telefonen skrått eller oppreist, er det dit baksiden (kameraet) peker, projisert ned i horisontalplanet: det er samme retning
  // som kanten som heller oppover, uansett om skjermen står eller ligger. Bare når telefonen ligger nesten helt flatt (under ca. 8°) finnes
  // ingen slik kant; da brukes toppen av skjermbildet, med en jevn overgang. (Før veide toppen av skjermbildet tyngst helt opp til ca. 45°,
  // så spissen fulgte skjermbildets retning og ble feil når telefonen ble holdt på tvers av den.)
  // alpha alene blir ustabil og kan snu 180° når telefonen holdes nesten loddrett (da hang pekeren fast mot sør).
  function kompassRetning(alpha, beta, gamma) {
    const d = Math.PI / 180, a = alpha * d, b = beta * d, g = gamma * d;
    const cA = Math.cos(a), sA = Math.sin(a), sB = Math.sin(b), cG = Math.cos(g), sG = Math.sin(g);
    // baksiden (kameraretningen) projisert ned i horisontalplanet: øst- og nordkomponent; lengden er sinus av helningen
    const bOst = -cA * sG - sA * sB * cG, bNord = -sA * sG + cA * sB * cG, h = Math.hypot(bOst, bNord);
    const topp = (360 - alpha + skjermVinkel()) * d;
    // vekt for baksiden: 0 under ca. 3° helning, 1 over ca. 11°
    const k = Math.min(1, Math.max(0, (h - 0.05) / 0.14));
    const ost = (h > 1e-6 ? k * bOst / h : 0) + (1 - k) * Math.sin(topp), nord = (h > 1e-6 ? k * bNord / h : 0) + (1 - k) * Math.cos(topp);
    if (Math.hypot(ost, nord) < 1e-6) return 360 - alpha + skjermVinkel();
    return Math.atan2(ost, nord) / d;
  }
  function lyttKompass() {
    if (kompassLytter || !mobil) return;
    kompassLytter = true;
    setTimeout(() => { if (!kompassData) logg("Kompass: ingen brukbare målinger etter 10 s" + (kompassSett.size ? "" : " (telefonen sender ingen)"), true); }, 10000);
    window.addEventListener("deviceorientationabsolute", fraOrientering);
    window.addEventListener("deviceorientation", fraOrientering);
  }
  let kompassSpurt = false;
  function beOmKompass() {
    if (!mobil || kompassData || kompassSpurt) return;
    const Ev = window.DeviceOrientationEvent;
    if (Ev && typeof Ev.requestPermission === "function") {
      kompassSpurt = true;
      Ev.requestPermission().then(s => { if (s === "granted") lyttKompass(); }).catch(() => {});
    } else lyttKompass();
  }
  // GPS-retningen er retningen du beveger deg, ikke dit telefonen peker. Den brukes bare når telefonen ikke har kompass:
  // ellers hoppet spissen mellom de to (også når du står i ro, når GPS-farten tilfeldig går over 1 m/s)
  function fraGps(pos) {
    const c = pos && pos.coords;
    if (!c || !mobil || kompassData) return;
    const h = c.heading, v = c.speed;
    if (h != null && Number.isFinite(h) && v != null && v > 1) settRetning(h);
  }
  lyttKompass();
  // forhåndsvisning av retningspekeren på PC: legg til #peker bak adressen og last inn på nytt. Ikonet snurrer sakte rundt.
  if (location.hash === "#peker") { retningHarVerdi = true; setInterval(() => { retning = (retning + 1.5) % 360; oppdaterMeg(); }, 40); }
  window.addEventListener("pointerdown", beOmKompass, { once: true });
  const linjalKnapp = VK.linjalKnapp, linjalFlate = document.getElementById("linjalFlate");
  const lLinje = document.getElementById("linjalLinje"), lA = document.getElementById("linjalA"), lB = document.getElementById("linjalB"), lTekst = document.getElementById("linjalTekst");
  let linjalA = null, linjalB = null, linjalDrar = false;
  function linjalPunkt(e) {
    const r = kart.getContainer().getBoundingClientRect();
    const x = Math.min(r.width - 1, Math.max(1, e.clientX - r.left)), y = Math.min(r.height - 1, Math.max(1, e.clientY - r.top));
    return kart.unproject([x, y]);
  }
  function linjalTegn() {
    const vis = !!(linjalA && linjalB);
    [lLinje, lA, lB].forEach(el => el.setAttribute("visibility", vis ? "visible" : "hidden"));
    lTekst.style.display = vis ? "block" : "none";
    if (!vis) return;
    const r = kart.getContainer().getBoundingClientRect(), f = linjalFlate.getBoundingClientRect();
    const dx = r.left - f.left, dy = r.top - f.top;
    const a = kart.project(linjalA), b = kart.project(linjalB);
    lLinje.setAttribute("x1", a.x + dx); lLinje.setAttribute("y1", a.y + dy); lLinje.setAttribute("x2", b.x + dx); lLinje.setAttribute("y2", b.y + dy);
    lA.setAttribute("x", a.x + dx - 5); lA.setAttribute("y", a.y + dy - 5);
    lB.setAttribute("x", b.x + dx - 5); lB.setAttribute("y", b.y + dy - 5);
    const m = avstandPresis({ lat: linjalA.lat, lon: linjalA.lng }, { lat: linjalB.lat, lon: linjalB.lng });
    lTekst.textContent = m < 1000 ? Math.round(m) + " m" : (m / 1000).toFixed(2).replace(".", ",") + " km";
    lTekst.style.left = (b.x + dx) + "px"; lTekst.style.top = (b.y + dy) + "px";
    const w = lTekst.offsetWidth, h = lTekst.offsetHeight;
    const venstre = b.x + dx + 10 + w > dx + r.width - 4;
    let lx = venstre ? b.x + dx - 10 - w : b.x + dx + 10;
    let ly = b.y + dy - h / 2;
    lx = Math.max(dx + 4, Math.min(dx + r.width - w - 4, lx));
    ly = Math.max(dy + 4, Math.min(dy + r.height - h - 4, ly));
    lTekst.style.left = lx + "px"; lTekst.style.top = ly + "px"; lTekst.style.transform = "none";
  }
  function linjalNullstill() { linjalA = linjalB = null; linjalDrar = false; linjalTegn(); }
  linjalKnapp.addEventListener("click", () => {
    const paa = !linjalKnapp.classList.contains("paa");
    // linjalen er et unntak (som spor, fullskjerm og mørk modus): den slår ikke av andre funksjoner
    linjalKnapp.classList.toggle("paa", paa); linjalFlate.classList.toggle("paa", paa);
    linjalKnapp.setAttribute("aria-pressed", String(paa));
    linjalNullstill();
  });
  // ===== KOMPASS (verktøy i menyen, slås av/på og huskes): N, S, Ø og V midt på hver kartkant, i blå kort med hvit skrift. I tillegg snittretningen du har
  // gått over den siste strekningen like lang som radius-rammen (fra GPS-sporet): stiplet linje bak jeg-ikonet, fra kanten du kom fra og
  // fram til ikonet, med en pil rett bak ikonet som peker dit du gikk, og himmelretning og grader («NØ 45°») ved enden av linja. Vises ikke når appen ikke vet retningen (står stille, for kort spor). =====
  const himmel = document.createElement("div"); himmel.id = "himmel"; himmel.hidden = true;
  // kompasset: fire korte, tynne streker rundt jeg-ikonet og bokstavene utenfor dem (N i samme lilla som jeg-ikonet), dreid etter kartets nord
  himmel.innerHTML = '<div class="hKors"><svg class="hKorsSvg" viewBox="-70 -70 140 140" aria-hidden="true"><g class="hStreker"><line y1="-42" y2="-30"/><line y1="42" y2="30"/><line x1="42" x2="30"/><line x1="-42" x2="-30"/></g></svg>'
    + '<span class="hN">N</span><span class="hS">S</span><span class="hO">' + (EN ? "E" : "Ø") + '</span><span class="hV">' + (EN ? "W" : "V") + '</span></div>' +
    '<svg class="hSvg" aria-hidden="true"><line class="hLinje"/><polygon class="hPil" points="0,-7 6,6 0,3 -6,6"/></svg><b class="hTekst"></b>';
  kart.getContainer().appendChild(himmel);
  let himmelPaa = false;
  try { himmelPaa = localStorage.getItem("rundt-meg-himmel") === "1"; } catch (e) {}
  // regelboka (Ytelse): skriv bare til siden når verdien faktisk endres – himmelTegn kalles for hver kompassmåling og hver kartbevegelse
  const nyAttr = (el, k, v) => { v = String(v); if (el.getAttribute(k) !== v) el.setAttribute(k, v); };
  const nyStil = (el, k, v) => { if (el.style[k] !== v) el.style[k] = v; };
  function himmelTegn() {
    if (himmel.hidden !== !himmelPaa) himmel.hidden = !himmelPaa;
    if (!himmelPaa) return;
    const svg = himmel.querySelector(".hSvg"), linje = himmel.querySelector(".hLinje"), pil = himmel.querySelector(".hPil"), tekst = himmel.querySelector(".hTekst");
    // korset står på jeg-ikonet og dreies med kartet (nord er alltid kartets nord); bokstavene står rett
    { const kors = himmel.querySelector(".hKors"), q0 = minPos ? kart.project([minPos.lon, minPos.lat]) : null, q = q0 && { x: q0.x - kartV(), y: q0.y };
      // lite kart (arket høyt oppe): korset krymper så det får plass; blir det for lite, skjules det
      const L = Math.min(62, Math.floor(Math.min(himmel.clientWidth, himmel.clientHeight) / 2 - 4));
      const vis = !!q && L >= 36 && q.x > -40 && q.y > -40 && q.x < himmel.clientWidth + 40 && q.y < himmel.clientHeight + 40;
      nyStil(kors, "display", vis ? "" : "none");
      if (vis && kors.style.getPropertyValue("--hL") !== L + "px") { kors.style.setProperty("--hL", (L - 7) + "px"); kors.style.setProperty("--hS", (L / 62).toFixed(3)); }
      if (vis) { const b = Math.round(kart.getBearing()); nyStil(kors, "transform", "translate(" + Math.round(q.x) + "px," + Math.round(q.y) + "px) rotate(" + -b + "deg)"); if (kors.style.getPropertyValue("--hB") !== b + "deg") kors.style.setProperty("--hB", b + "deg"); } }
    const g = minPos ? snittRetning(boksRadius) : null, W = himmel.clientWidth, H = himmel.clientHeight;
    const p0 = g != null ? kart.project([minPos.lon, minPos.lat]) : null, p = p0 && { x: p0.x - kartV(), y: p0.y };
    const inne = p && p.x > 0 && p.y > 0 && p.x < W && p.y < H;
    nyStil(svg, "display", inne ? "" : "none"); nyStil(tekst, "display", inne ? "" : "none");
    if (!inne) return;
    // retningen du HAR gått: linja ligger bak deg, fra kanten der du kom fra og fram til jeg-ikonet, med pila rett bak ikonet (peker dit du gikk)
    const m = 14, dx = -Math.sin(g * Math.PI / 180), dy = Math.cos(g * Math.PI / 180);
    let t = Infinity;
    if (dx > 1e-6) t = Math.min(t, (W - m - p.x) / dx); if (dx < -1e-6) t = Math.min(t, (m - p.x) / dx);
    if (dy > 1e-6) t = Math.min(t, (H - m - p.y) / dy); if (dy < -1e-6) t = Math.min(t, (m - p.y) / dy);
    const r = v => v.toFixed(1), ex = p.x + dx * t, ey = p.y + dy * t, ax = p.x + dx * 22, ay = p.y + dy * 22;
    nyAttr(linje, "x1", r(ex)); nyAttr(linje, "y1", r(ey)); nyAttr(linje, "x2", r(ax)); nyAttr(linje, "y2", r(ay));
    nyAttr(pil, "transform", "translate(" + r(ax) + " " + r(ay) + ") rotate(" + Math.round(g) + ")");
    // forklaringen står under: hva linja betyr og hvor lang strekning den gjelder
    const html = esc(RETN_KORT[Math.round(g / 45) % 8] + " " + Math.round(g) + "°") + "<small>" + esc((EN ? "walked, last " : "gått, siste ") + avstTekst(boksRadius)) + "</small>";
    if (tekst.dataset.h !== html) { tekst.dataset.h = html; tekst.innerHTML = html; }
    // teksten står ved siden av linja, midt på (ikke ved kanten, der målestokken og bokstavene står)
    const mx = (ex + ax) / 2 - dy * 46, my = (ey + ay) / 2 + dx * 46;
    nyStil(tekst, "left", Math.round(Math.max(50, Math.min(W - 50, mx))) + "px"); nyStil(tekst, "top", Math.round(Math.max(30, Math.min(H - 40, my))) + "px");
  }
  // ===== KURSRUTE (en kuriositet): trykk på N, S, Ø eller V, så lager appen en gårute langs veier og stier den veien, helt ut forbi
  // skjermkanten. Ruten regnes alltid 2 × den innerste rammen fram, så det ligger en rute klar når den oppdateres mens du går.
  // Trykk på samme bokstav igjen: ruten forsvinner. Bare én retning om gangen. =====
  const KURS = { hN: 0, hO: 90, hS: 180, hV: 270 };
  let kursV = null, kursFra = null, kursTimer = 0;
  function kursKilde() {
    if (!kart.getSource("kurs")) {
      kart.addSource("kurs", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      kart.addLayer({ id: "kurs-kant", type: "line", source: "kurs", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#fff", "line-width": 7 } });
      kart.addLayer({ id: "kurs-linje", type: "line", source: "kurs", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#1a73e8", "line-width": 4 } });
    }
    return kart.getSource("kurs");
  }
  function kursTegn() {
    if (kursV == null || !minPos) { if (kart.getSource("kurs")) kart.getSource("kurs").setData({ type: "FeatureCollection", features: [] }); return; }
    const cos = Math.cos(minPos.lat * Math.PI / 180), D = 2 * (kursV % 180 === 0 ? halv.y : halv.x);
    const mot = v => { const b = (kursV + v) * Math.PI / 180; return { lat: minPos.lat + Math.cos(b) * D / 111320, lon: minPos.lon + Math.sin(b) * D / (111320 * cos) }; };
    // fram = hvor langt ruten kommer i retningen; prøver rett fram og litt til sidene, og velger den som kommer lengst
    const fram = q => { const b = kursV * Math.PI / 180; return (q.lat - minPos.lat) * 111320 * Math.cos(b) + (q.lon - minPos.lon) * 111320 * cos * Math.sin(b); };
    let best = null;
    for (const v of [0, -25, 25, -50, 50]) {
      let r = null; try { r = finnRute(minPos, mot(v)); } catch (e) {}
      if (!r || !r.punkter || r.punkter.length < 2) continue;
      const f = fram(r.punkter[r.punkter.length - 1]); if (!best || f > best.f + 5) best = { r, f };
    }
    kursFra = { lat: minPos.lat, lon: minPos.lon };
    kursKilde().setData({ type: "FeatureCollection", features: best ? [{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: best.r.punkter.map(q => [q.lon, q.lat]) } }] : [] });
  }
  function kursSett(ny) {
    kursV = ny;
    himmel.querySelectorAll(".hKors > span").forEach(sp => { const paa = KURS[sp.className.split(" ")[0]] === kursV; if (sp.classList.contains("kurs") !== paa) sp.classList.toggle("kurs", paa); });
    clearInterval(kursTimer); kursTimer = 0;
    // mens du går: ny rute når du har flyttet deg 15 m fra der den sist ble regnet
    if (kursV != null) kursTimer = setInterval(() => { if (minPos && (!kursFra || avstand(kursFra, minPos) > 15)) kursTegn(); }, 2000);
    kursTegn();
  }
  himmel.addEventListener("click", e => {
    const sp = e.target.closest("#himmel .hKors > span"); if (!sp) return;
    const v = KURS[sp.className.split(" ")[0]]; if (v == null) return;
    kursSett(kursV === v ? null : v);
  });
  // av/på fra menyen (Verktøy, ved Helt kart); valget huskes
  window.himmelPaa = () => himmelPaa;
  // «Retning opp» (tredje trinn i Kompass): kartet dreies etter kompasset, så kjeglen fra jeg-ikonet alltid peker rett opp (utover foran deg).
  // Du står midt i rammen med samme zoom. N, S, Ø og V byttes med en kompassnål (som i Google Maps) som viser hvor nord er; trykk på nåla
  // går tilbake til nord opp. «På kartet» regnes i skjermens retning, men først når retningen har ligget i ro (½ s) og er endret mer enn 10°.
  let retningOpp = false;
  try { retningOpp = himmelPaa && localStorage.getItem("rundt-meg-retningopp") === "1"; } catch (e) {}
  const nal = document.createElement("button"); nal.type = "button"; nal.id = "kompassNal"; nal.hidden = true; nal.title = "Nord opp"; nal.setAttribute("aria-label", "Nord opp");
  nal.innerHTML = '<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="18.7" r="7.2" fill="#fff"/><circle cx="13" cy="18.7" r="6" fill="#7C4DFF"/><text x="13" y="8" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">N</text></svg>';
  kart.getContainer().appendChild(nal);
  // Vipp kart dreier selv (og flytter deg bakover i kjegle-retningen); da styrer dreiKart bare nåla og «på kartet»
  const aktivDreiing = () => retningOpp && himmelPaa && !fri;
  const vippStyrer = () => typeof vippPaa !== "undefined" && vippPaa;
  let dreiVent = 0;
  // let (ikke var): en var her blir en global variabel med samme navn som window-funksjonen, og overskrives
  let holdtRetning = null, glirMot = null;
  window.holdtRetning = () => holdtRetning;
  window.dreiKart = () => {
    if (dreiVent) return;
    dreiVent = requestAnimationFrame(() => {
      dreiVent = 0;
      const paa = aktivDreiing() && retningHarVerdi && Number.isFinite(retning);
      if (nal.hidden !== !(retningOpp && himmelPaa)) nal.hidden = !(retningOpp && himmelPaa);
      // dødsone: kartet ligger stille til retningen har endret seg mer enn 12° fra der kartet står, og glir da rolig dit (0,4 s).
      // Ellers dreier skjelving i hånden kartet hele tiden, og alt på kartet flytter seg.
      const vri = x => ((x % 360) + 540) % 360 - 180;
      if (!paa) holdtRetning = 0;
      else if (holdtRetning == null || Math.abs(vri(retning - holdtRetning)) > 12) holdtRetning = retning;
      const mal = holdtRetning || 0, naa = kart.getBearing();
      const d = vri(mal - naa);
      // ny glidning bare når målet er nytt (en glidning som startes på nytt hvert skjermbilde, kommer aldri fram)
      if (!vippStyrer() && Math.abs(d) > 0.5 && mal !== glirMot) { glirMot = mal; kart.easeTo({ bearing: mal, duration: 400 }); }
      else if (Math.abs(d) <= 0.5) glirMot = null;
      else if (vippStyrer() && paa) vippKart(); // Vipp kart dreier etter samme retning
      const t = "rotate(" + Math.round(-kart.getBearing()) + "deg)", sv = nal.querySelector("svg"); if (sv.style.transform !== t) sv.style.transform = t;
      // «på kartet» og stedene som ligger inn til kanten regnes om i samme øyeblikk som kartet begynner å gli til ny retning, så ikonene
      // glir på plass sammen med kartet i stedet for å hoppe etterpå. Skjer bare når retningen tar et nytt steg (dødsonen), ikke hvert bilde.
      const ny = paa ? Math.round(mal) : 0;
      const inn = paa ? 14 * 40075016.686 * Math.cos(kart.getCenter().lat * Math.PI / 180) / (512 * Math.pow(2, kart.getZoom())) : 0;
      if (ny !== klassDreid || (inn > 0) !== (kantInnM > 0)) { kantInnM = inn; klassDreid = ny; try { klassifiserPaNytt(); } catch (e) {} }
    });
  };
  const settRetningOpp = v => {
    retningOpp = v;
    try { localStorage.setItem("rundt-meg-retningopp", v ? "1" : "0"); } catch (e) {}
    document.body.classList.toggle("retningOpp", v && himmelPaa);
    if (v) { lyttKompass(); if (typeof beOmKompass === "function") beOmKompass(); }
    window.dreiKart();
    if (typeof vippPaa !== "undefined" && vippPaa) vippKart();
  };
  nal.addEventListener("click", e => { e.stopPropagation(); settRetningOpp(false); if (window.tegnMenyIgjen) window.tegnMenyIgjen(); });
  window.retningOppPaa = () => retningOpp && himmelPaa;
  // menyvalget går i tre trinn: av → nord opp → retning opp → av
  window.himmelBytt = () => {
    if (!himmelPaa) himmelPaa = true;
    else if (!retningOpp) { settRetningOpp(true); himmelTegn(); return; }
    else { himmelPaa = false; if (kursV != null) kursSett(null); }
    try { localStorage.setItem("rundt-meg-himmel", himmelPaa ? "1" : "0"); } catch (e) {}
    settRetningOpp(false);
    himmelTegn();
  };
  if (retningOpp) settRetningOpp(true);
  kart.on("move", () => { if (himmelPaa) himmelTegn(); }); kart.on("resize", () => { if (himmelPaa) himmelTegn(); });
  window.himmelTegn = himmelTegn;
  himmelTegn();
  linjalFlate.addEventListener("pointerdown", e => {
    e.preventDefault();
    linjalFlate.setPointerCapture(e.pointerId);
    linjalA = linjalPunkt(e); linjalB = null; linjalDrar = true; linjalTegn();
  });
  linjalFlate.addEventListener("pointermove", e => { if (!linjalDrar) return; linjalB = linjalPunkt(e); linjalTegn(); });
  const linjalSlipp = e => {
    if (!linjalDrar) return;
    linjalDrar = false;
    if (linjalA && linjalB && kart.project(linjalA).dist(kart.project(linjalB)) < 4) linjalNullstill();
  };
  linjalFlate.addEventListener("pointerup", linjalSlipp);
  linjalFlate.addEventListener("pointercancel", linjalSlipp);
  kart.on("move", linjalTegn); kart.on("resize", linjalTegn);
  // ↻ i søkeboksen: nullstill søket og gå tilbake til min posisjon
  document.getElementById("sokBar").addEventListener("submit", e => { e.preventDefault(); skjulForslag(); if (window.menyFiltrerer && window.menyFiltrerer()) { window.menyVelgForste(); return; } sokEtter(sokInput.value); });
  const forslagListe = document.getElementById("forslag");
  let forslagAktiv = -1, forslagTimer = null, forslagTur = 0, nomiForslag = [];
  sokInput.setAttribute("autocomplete", "off");
  function skjulForslag() { forslagListe.replaceChildren(); forslagAktiv = -1; clearTimeout(forslagTimer); forslagTur++; document.body.classList.remove("forslagApen"); }
  // søkeord med * : «4*» passer 40–49, 45A osv. (minst ett tegn etter); ellers vanlig «inneholder»
  function ordPasser(hay, o) {
    if (!o.includes("*")) return hay.includes(o);
    // etter et tall betyr * flere sifre (+ ev. bokstav): «4*» = 40–49, 45A, men ikke 4B
    const m = o.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/(\d?)\*/g, (_, d) => d ? d + "\\d+\\p{L}?" : "[\\d\\p{L}]+");
    return new RegExp("(^|[\\s,])" + m + "(?=$|[\\s,])", "u").test(hay);
  }
  // områdenavn i nærheten (Kartverkets stedsnavn + OSM place=*) som søkeforslag; hentes når søkefeltet åpnes
  let omradeForslag = [], omradeNokkel = "";
  async function hentOmrader() {
    const pos = minPos || senter;
    if (!pos) return;
    const R = Math.round(SOK_RADIUS), nokkel = pos.lat.toFixed(3) + "," + pos.lon.toFixed(3) + "," + R;
    if (nokkel === omradeNokkel) return;
    omradeNokkel = nokkel;
    const ut = new Map();
    const legg = (navn, hva, lat, lon) => {
      if (!navn || !Number.isFinite(lat) || !Number.isFinite(lon)) return;
      const m = avstand(pos, { lat, lon }), k = navn.toLowerCase(), f = ut.get(k);
      if (!f || m < f.m) ut.set(k, { navn, hva, poeng: 0, kat: "Stedsnavn", m });
    };
    const kv = hentMedTid("https://ws.geonorge.no/stedsnavn/v1/punkt?nord=" + pos.lat + "&ost=" + pos.lon + "&koordsys=4258&radius=" + R + "&utkoordsys=4258&treffPerSide=500", {}, 10000)
      .then(r => r.json()).then(d => { for (const n of d.navn || []) { if (/^Adressenavn$|administrativ|fylke|kommune|bolig|bygg/i.test(n.navneobjekttype || "")) continue; const sn = (n.stedsnavn || [])[0] || {}, p = n.representasjonspunkt || {}; legg(sn["skrivemåte"], n.navneobjekttype || "Stedsnavn", +p.nord, +p["øst"]); } }).catch(() => {});
    const { dLat, dLon } = meterTilGrader(pos.lat, R);
    const q = "[out:json][timeout:20];node[place~\"^(city|town|village|hamlet|suburb|quarter|borough|neighbourhood|city_block|locality|isolated_dwelling|farm|island|islet|square)$\"][name](" + (pos.lat - dLat) + "," + (pos.lon - dLon) + "," + (pos.lat + dLat) + "," + (pos.lon + dLon) + ");out tags;";
    const osm = hentMedTid(OVERPASS[0], { method: "POST", body: "data=" + encodeURIComponent(q), headers: { "Content-Type": "application/x-www-form-urlencoded" } }, 20000)
      .then(r => r.json()).then(d => { for (const e of d.elements || []) legg(e.tags.name, STED_TYPE[e.tags.place] || "Stedsnavn", e.lat, e.lon); }).catch(() => {});
    await Promise.all([kv, osm]);
    if (nokkel !== omradeNokkel) return;
    omradeForslag = [...ut.values()];
    if (document.activeElement === sokInput) tegnForslag();
  }
  // alt som kan søkes på (steder, adresser, stier, diverse), sortert etter avstand; tom tekst gir hele lista
  function lokaleForslag(tekst) {
    const q = tekst.trim().toLowerCase();
    const fra = senter || minPos;
    const ut = new Map();
    const legg = (navn, hva, poeng, kat, m) => { const k = navn.toLowerCase() + "|" + hva, f = ut.get(k); if (!f || f.poeng < poeng || (f.poeng === poeng && m < f.m)) ut.set(k, { navn, hva, poeng, kat, m }); };
    const pool = (hurtig ? hurtig.steder : []).concat(listeData || []);
    for (const s of pool) {
      if (!s || !s.name) continue;
      const kat = kategoriAv(s.type);
      const n = s.name.toLowerCase();
      const m = fra ? avstand(fra, { lat: s.olat != null ? s.olat : s.lat, lon: s.olon != null ? s.olon : s.lon }) : Infinity;
      if (m > SOK_RADIUS) continue; // bare innenfor radiusen
      if (!q || (q.includes("*") ? q.split(/\s+/).every(o => ordPasser(n, o)) : n.includes(q))) legg(s.name, s.type === "adresse" ? "Adresse" : kat, 0, kat, m);
      const k = kat.toLowerCase();
      if (q && k.includes(q)) legg(kat, "Kategori", 1, kat, Infinity);
      else if (q) { const syn = synonymFor(kat, q); if (syn) legg(kat, "Kategori · «" + syn + "»", 1, kat, Infinity); }
    }
    for (const o of omradeForslag) if (o.m <= SOK_RADIUS && (!q || o.navn.toLowerCase().includes(q))) legg(o.navn, o.hva, 0, o.kat, o.m);
    return [...ut.values()].sort((a, b) => b.poeng - a.poeng || a.m - b.m || a.navn.localeCompare(b.navn, "no")).slice(0, 500);
  }
  function markerTreff(navn, q) {
    const i = navn.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0 || !q) return esc(navn);
    return esc(navn.slice(0, i)) + "<b>" + esc(navn.slice(i, i + q.length)) + "</b>" + esc(navn.slice(i + q.length));
  }
  function tegnForslag() {
    const q = sokInput.value.trim();
    const lok = lokaleForslag(q);
    const sett = new Set(lok.map(x => x.navn.toLowerCase() + "|" + x.hva));
    const nomi = nomiForslag.filter(x => !sett.has(x.navn.toLowerCase() + "|" + x.hva));
    // stedsnavn som passer godt, kommer først
    const ql = q.toLowerCase(), godeSteder = nomi.filter(x => x.sted && x.navn.toLowerCase().startsWith(ql));
    const alle = godeSteder.concat(lok, nomi.filter(x => !godeSteder.includes(x)));
    forslagAktiv = -1;
    forslagListe.replaceChildren(...alle.map(x => {
      const li = document.createElement("li");
      li.setAttribute("role", "option");
      li.dataset.navn = x.navn;
      if (x.sted) li._sted = x.sted;
      // to linjer: navnet øverst, type · avstand under (ingenting kuttes bort i smal søkeboks)
      const ik = ikonHtml(x.kat || "Annet", 20);
      li.innerHTML = ik + '<span class="fTekst"><span class="fNavn">' + markerTreff(x.navn, q) + '</span><small>' + esc(x.hva) + (Number.isFinite(x.m) ? " · " + avstTekst(x.m) : "") + "</small></span>";
      return li;
    }));
    document.body.classList.toggle("forslagApen", forslagListe.children.length > 0);
  }
  // ingen forslag: én rad som sier at Enter søker (så det ikke bare blir tomt)
  const forslagTomSjekk = () => {
    const q = sokInput.value.trim();
    if (q && !forslagListe.children.length && document.activeElement === sokInput && !(window.menyFiltrerer && window.menyFiltrerer())) {
      const li = document.createElement("li"); li.className = "forslagTom"; li.dataset.navn = q;
      li.innerHTML = '<span class="fTekst"><span class="fNavn">Søk etter «' + esc(q) + '»</span><small>Ingen forslag ennå – trykk Enter eller her</small></span>';
      forslagListe.appendChild(li);
    }
  };
  new MutationObserver(forslagTomSjekk).observe(forslagListe, { childList: true });
  sokInput.addEventListener("input", () => setTimeout(forslagTomSjekk, 0));
  function heltKartMelding(tekst) {
    let m = document.getElementById("heltMelding");
    if (!m) { m = document.createElement("div"); m.id = "heltMelding"; document.body.appendChild(m); }
    m.textContent = tekst; m.classList.add("vis"); clearTimeout(m._t); m._t = setTimeout(() => m.classList.remove("vis"), 3000);
  }
  // Helt kart: lista med søketreff er skjult, så treffet som passer best (samme navn, ellers det første) velges og vises som boble på kartet
  async function velgForslag(navn, sted) {
    // valget er gjort: søkefeltet slippes (tastaturet lukkes), ellers fikk feltet fokus igjen og viste forslaget på nytt
    sokInput.value = navn; skjulForslag(); sokInput.blur();
    await sokEtter(navn, sted);
    if (!document.body.classList.contains("heltKart")) return;
    // ingen treff: søkestatusen (f.eks. «Ingen steder innen 150 m») vises kort over kartet, siden søkeflaten er skjult
    if (!sokAktiv || !stederNaa.length) { heltKartMelding(document.getElementById("sokStatus").textContent || "Ingen treff"); return; }
    const n = navn.trim().toLowerCase(), treff = stederNaa.find(x => (visningsnavn(x) || "").toLowerCase() === n) || stederNaa.find(x => (x.name || "").toLowerCase() === n) || stederNaa[0];
    if (treff && valgt !== treff.id) { bobleFor = null; velgFraKart(treff.id); }
  }
  sokInput.addEventListener("input", () => {
    nomiForslag = [];
    // lista i menyen er åpen (veier, kategorier …): skrivingen filtrerer bare den lista – ingen forslag og ikke noe vanlig søk
    if (window.menyFiltrerer && window.menyFiltrerer()) { skjulForslag(); return; }
    const q = sokInput.value.trim();
    tegnForslag();
    // tømt søkefelt: søket avsluttes og appen går tilbake til min posisjon
    if (!q) { if (sokAktiv) sokEtter(""); return; }
    clearTimeout(forslagTimer);
    if (q.length < 3 || !minPos) return;
    const tur = ++forslagTur;
    forslagTimer = setTimeout(async () => {
      const r = await hentAdresser(minPos.lat, minPos.lon, q);
      if (tur !== forslagTur || sokInput.value.trim() !== q) return;
      const fra = senter || minPos;
      nomiForslag = r.map(x => { const m = avstand(fra, x); return x.type === "adresse" ? { navn: x.name, hva: "Adresse", poeng: 0, kat: kategoriAv("adresse"), m } : { navn: x.name, hva: x.hva, poeng: 0, kat: kategoriAv(x.type), sted: x, m }; }).filter(x => x.m <= (x.hva === "Adresse" ? ADR_MAKS : SOK_RADIUS)).sort((a, b) => a.m - b.m).slice(0, 10);
      tegnForslag();
    }, 600);
  });
  sokInput.addEventListener("keydown", e => {
    const li = [...forslagListe.children];
    if (!li.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      forslagAktiv = (forslagAktiv + (e.key === "ArrowDown" ? 1 : -1) + li.length + 1) % (li.length + 1) - (0);
      if (forslagAktiv >= li.length) forslagAktiv = -1;
      li.forEach((x, i) => x.classList.toggle("aktiv", i === forslagAktiv));
      if (forslagAktiv >= 0) forslagSynlig(li[forslagAktiv]);
    } else if (e.key === "Enter" && forslagAktiv >= 0) {
      e.preventDefault(); velgForslag(li[forslagAktiv].dataset.navn, li[forslagAktiv]._sted);
    } else if (e.key === "Escape") skjulForslag();
  });
  forslagListe.addEventListener("pointerdown", e => {
    const li = e.target.closest("li");
    if (!li) return;
    e.preventDefault();
    velgForslag(li.dataset.navn, li._sted);
  });
  // markert forslag holdes synlig ved å rulle bare inne i forslagslista – aldri hele siden (da forsvant menylinja og knappen ut av skjermen)
  function forslagSynlig(el) {
    const b = forslagListe;
    if (b.scrollHeight <= b.clientHeight + 1) return;
    const rb = b.getBoundingClientRect(), re = el.getBoundingClientRect();
    if (re.top < rb.top) b.scrollTop -= rb.top - re.top; else if (re.bottom > rb.bottom) b.scrollTop += re.bottom - rb.bottom;
  }
  sokInput.addEventListener("blur", () => setTimeout(skjulForslag, 150));
  // klikk i søkefeltet: vis alt som kan søkes på, nærmest først
  sokInput.addEventListener("focus", () => { if (!forslagListe.children.length) tegnForslag(); hentOmrader(); });
  sokInput.addEventListener("click", () => { if (!forslagListe.children.length) tegnForslag(); });
  // OPPSTART i rekkefølge: 1) posisjon (vent inntil 3 s på GPS), 2) steder (én runde), 3) berikelse etterpå, én kilde om gangen (se berik)
  const start = sist || FALLBACK;
  let startVent = setTimeout(startUtenGps, 3000);
  function startUtenGps() {
    if (!startVent) return;
    clearTimeout(startVent); startVent = null;
    if (!senter) visRundt(start.lat, start.lon, true);
  }
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: "geolocation" }).then(p => {
      if (p.state === "denied") startUtenGps();
      if (p.state === "denied") status.textContent = "Posisjon er blokkert i nettleseren. Viser " + (sist ? "siste kjente posisjon." : "et sted i Bergen.");
      else startVakt();
    }, () => startVakt());
  } else startVakt();
  if (!navigator.geolocation) startUtenGps();
  visFotKnapp();
  VK.fotsporKnapp.addEventListener("click", () => {
    fotValg = (fotValg + 1) % FOT_LENGDER.length;
    try { localStorage.setItem("rundt-meg-fotspor-valg", String(fotValg)); } catch (e) {}
    visFotKnapp();
    tegnSpor();
  });
  window.addEventListener("pagehide", () => lagreSpor(true));
  // høyden på et bygg (fra kartflisenes bygg som dekker midten av bygget); brukes av Nært 3D.
  // Kartflisenes bygg hentes én gang (med omriss og høyde) og brukes på nytt i 30 s: å hente dem for hvert bygg gjorde
  // Adresser i Nært 3D svært tregt (hundrevis av adresser × alle byggene i flisene)
  let hoydeIdx = null, hoydeIdxT = 0;
  function hoydeIndeks() {
    if (hoydeIdx && performance.now() - hoydeIdxT < 30000) return hoydeIdx;
    const ut = [];
    try {
      for (const f of kart.querySourceFeatures("openmaptiles", { sourceLayer: "building" })) {
        const g = f.geometry; if (!g) continue;
        const h = +f.properties.render_height || 0, bb = +f.properties.render_min_height || 0;
        for (const pl of g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : []) {
          const r = pl[0]; if (!r || r.length < 3) continue;
          let w = Infinity, e = -Infinity, so = Infinity, n = -Infinity;
          for (const [x, y] of r) { if (x < w) w = x; if (x > e) e = x; if (y < so) so = y; if (y > n) n = y; }
          ut.push({ w, e, s: so, n, r, h, b: bb });
        }
      }
    } catch (e) {}
    // tomt (flisene er ikke lastet ennå): prøves igjen neste gang
    if (ut.length) { hoydeIdx = ut; hoydeIdxT = performance.now(); }
    return ut;
  }
  function byggHoyde(ring) {
    const std = { h: 8, b: 0 };
    if (!ring || !ring.length) return std;
    let x = 0, y = 0; for (const [a, b] of ring) { x += a; y += b; } x /= ring.length; y /= ring.length;
    let best = null;
    for (const o of hoydeIndeks()) if (x >= o.w && x <= o.e && y >= o.s && y <= o.n && inniRing(x, y, o.r) && (!best || o.h > best.h)) best = { h: Math.max(3, o.h), b: o.b };
    return best ? { h: best.h + 0.3, b: best.b } : std;
  }
  // ===== SOLSKYGGER: byggene kaster skygge bort fra sola, med retning etter solas stilling her og nå (ingen skygge når sola er nede):
  // en forskjøvet kopi av byggene, like lang for alle (kartet tegner den selv, så det koster nesten ingenting). =====
  function solStilling(t, lat, lon) {
    const r = Math.PI / 180, d = t / 864e5 - 10957.5, e = r * 23.4397;
    const M = r * (357.5291 + 0.98560028 * d), C = r * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
    const L = M + C + r * 102.9372 + Math.PI, dek = Math.asin(Math.sin(L) * Math.sin(e)), ra = Math.atan2(Math.sin(L) * Math.cos(e), Math.cos(L));
    const H = r * (280.16 + 360.9856235 * d) + r * lon - ra, f = r * lat;
    const hoyde = Math.asin(Math.sin(f) * Math.sin(dek) + Math.cos(f) * Math.cos(dek) * Math.cos(H));
    const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(f) - Math.tan(dek) * Math.cos(f));
    return { hoyde: hoyde / r, retning: (az / r + 180 + 360) % 360 };   // grader over horisonten; kompassretning til sola
  }
  {
    // dekkende farge: bakgrunnen gjort litt mørkere, så skygger som overlapper hverandre ikke blir mørkere der de møtes.
    // Skyggene ligger rett over bakken (under vann, grøntområder, veier og bygg), så de vises bare på bar bakke.
    const farge = () => {
      const b = String(kart.getLayer("bakgrunn") ? kart.getPaintProperty("bakgrunn", "background-color") : "#f2f2f2"), m = document.body.classList.contains("mork") ? .35 : .13;
      let r = 242, g = 242, bl = 242, x;
      if ((x = b.match(/^#([0-9a-f]{6})$/i))) { r = parseInt(x[1].slice(0, 2), 16); g = parseInt(x[1].slice(2, 4), 16); bl = parseInt(x[1].slice(4), 16); }
      else if ((x = b.match(/^#([0-9a-f]{3})$/i))) { [r, g, bl] = [...x[1]].map(c => parseInt(c + c, 16)); }
      else if ((x = b.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/))) { r = +x[1]; g = +x[2]; bl = +x[3]; }
      return "rgb(" + [r, g, bl].map(v => Math.round(v * (1 - m))).join(",") + ")";
    };
    let sist2D = "";
    const sol = () => { const c = kart.getCenter(), s = solStilling(Date.now(), c.lat, c.lng); return { hoyde: Math.round(s.hoyde * 2) / 2, retning: Math.round(s.retning), lat: Math.round(c.lat * 10) / 10 }; };
    // skyggens retning (bort fra sola) i meter øst/nord per meter lengde
    const bort = s => ({ o: -Math.sin(s.retning * Math.PI / 180), n: -Math.cos(s.retning * Math.PI / 180) });
    function leggTil() {
      if (!kart.getLayer("bygg") || kart.getLayer("bygg-skygge")) return;
      const under = kart.getLayer("x-terreng") ? "x-terreng" : "vann";   // rett over bakgrunnen
      kart.addLayer({ id: "bygg-skygge", type: "fill", source: "openmaptiles", "source-layer": "building", minzoom: 14, layout: { visibility: "none" }, paint: { "fill-color": farge(), "fill-translate-anchor": "map", "fill-antialias": false } }, under);
      sist2D = ""; oppdater();
    }
    function oppdater() {
      if (!kart.getLayer("bygg-skygge")) return;
      // ikke i «Detaljert»: der tegnes byggene i OSM-stil av egne lag, og appens vanlige bygg er usynlige
      const s = sol(), oppe = s.hoyde > 0.5, bygg = kart.getLayoutProperty("bygg", "visibility") !== "none" && modus !== "detaljert";
      const vis2 = oppe && bygg;
      const fa = farge();
      if (kart.getPaintProperty("bygg-skygge", "fill-color") !== fa) kart.setPaintProperty("bygg-skygge", "fill-color", fa);
      if (kart.getLayoutProperty("bygg-skygge", "visibility") !== (vis2 ? "visible" : "none")) kart.setLayoutProperty("bygg-skygge", "visibility", vis2 ? "visible" : "none");
      if (vis2) {
        // like lang for alle bygg: som et 2,5 m høyt bygg, mellom 1 og 4 m (lengre gir en løsrevet kopi av bygget i stedet for en skygge);
        // i piksler ved hver zoom (kartet skalerer mellom 14 og 22)
        const v = bort(s), m = Math.max(1, Math.min(4, 2.5 / Math.tan(s.hoyde * Math.PI / 180)));
        const px = z => { const mpp = 40075016.7 * Math.cos(s.lat * Math.PI / 180) / (512 * 2 ** z); return [+(v.o * m / mpp).toFixed(2), +(-v.n * m / mpp).toFixed(2)]; };
        const n = px(14).join() + "|" + px(22).join();   // settes bare når den er endret (ellers tegnes kartet på nytt for ingenting)
        if (n !== sist2D) { sist2D = n; kart.setPaintProperty("bygg-skygge", "fill-translate", ["interpolate", ["exponential", 2], ["zoom"], 14, ["literal", px(14)], 22, ["literal", px(22)]]); }
      }
    }
    kart.on("styledata", leggTil);
    setInterval(oppdater, 5 * 60000);
    { let mork = document.body.classList.contains("mork"); new MutationObserver(() => { const m = document.body.classList.contains("mork"); if (m !== mork) { mork = m; oppdater(); } }).observe(document.body, { attributes: true, attributeFilter: ["class"] }); }
    window.solSkygge = oppdater;
  }
  try { localStorage.removeItem("rundt-meg-3d"); } catch (e) {}
  const morkKnapp = VK.morkKnapp;
  function settMork(paa) {
    document.body.classList.toggle("mork", paa);
    try { brukUtseende(); } catch (e) {}
    { const li = document.querySelector("#leser .leserInnhold"); if (li) li.classList.toggle("mork", paa); }
    morkKnapp.setAttribute("aria-pressed", String(paa));
    morkKnapp.title = paa ? "Lys modus" : "Mørk modus";
    try { localStorage.setItem("rundt-meg-mork", paa ? "1" : "0"); } catch (e) {}
  }
  try { if (localStorage.getItem("rundt-meg-mork") === "1") settMork(true); } catch (e) {}
  morkKnapp.addEventListener("click", () => settMork(!document.body.classList.contains("mork")));
  // nettleseren i fullskjerm (brukes av «Lås skjermretning»)
  function fsAktiv() { return document.fullscreenElement || document.webkitFullscreenElement; }
  // ===== LÅS SKJERMRETNING (menyen, Verktøy): skjermen låses i retningen den har nå (stående eller liggende). Chrome på Android låser
  // bare i fullskjerm, så appen går i fullskjerm først; går du ut av fullskjerm, slipper nettleseren låsen og valget står som av.
  // iPhone og PC kan ikke låse skjermretningen. Huskes ikke mellom oppstarter (fullskjerm krever et trykk). =====
  {
    const kan = !!(screen.orientation && screen.orientation.lock) && navigator.maxTouchPoints > 0;
    let last = false, feilet = false;
    const tegn = () => { if (window.tegnMenyIgjen) window.tegnMenyIgjen(); };
    window.retningLaas = () => ({ kan: kan && !feilet, paa: last });
    window.retningLaasBytt = async () => {
      if (!kan || feilet) return;
      if (last) { try { screen.orientation.unlock(); } catch (e) {} last = false; tegn(); return; }
      const type = screen.orientation.type.startsWith("portrait") ? "portrait" : "landscape", el = document.documentElement;
      try {
        if (!fsAktiv()) await (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
        await screen.orientation.lock(type); last = true;
      } catch (e) { last = false; feilet = true; logg("Lås skjermretning: " + ((e && e.message) || e), true); }
      tegn();
    };
    const ut = () => { if (last && !fsAktiv()) { last = false; tegn(); } };
    document.addEventListener("fullscreenchange", ut);
    document.addEventListener("webkitfullscreenchange", ut);
  }

  var fri = false;
  const INTER = ["scrollZoom", "dragPan", "touchZoomRotate", "doubleClickZoom"];
  // én regel for zoom og flytting: bare Lagret (og armene på kartet) er fri. Alt annet er låst.
  function friTillatt() { return fane === "huske" || !!pxNett; }   // armene på kartet: kartet er fritt så hele nettet får plass
  // ut av en fri modus: lås kartet og sett tilbake modusens faste visning
  function kartModus() {
    if (fri && !friTillatt()) {
      settFri(false); if (boks) lasTilBoks(boks, true);
    }
  }
  function settFri(paa) {
    fri = paa;
    if (paa) { kart.setMinZoom(0); kart.setMaxZoom(22); INTER.forEach(n => kart[n].enable()); kart.touchZoomRotate.disableRotation(); }
    else INTER.forEach(n => kart[n].disable());
    tilbakeKnapp.hidden = !paa;
  }
  const zoomPanel = document.createElement("div"); zoomPanel.id = "zoomPanel";
  zoomPanel.style.cssText = "position:absolute;top:10px;right:10px;z-index:5;display:flex;flex-direction:column;gap:4px";
  const zk = (txt, tittel, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.title = tittel; b.style.cssText = "width:36px;height:36px;border:0;font:700 20px Manrope, Arial, sans-serif;cursor:pointer"; b.addEventListener("click", e => { e.stopPropagation(); fn(); }); zoomPanel.appendChild(b); return b; };
  zk("+", "Zoom inn", () => { settFri(true); kart.zoomIn(); });
  zk("−", "Zoom ut", () => { settFri(true); kart.zoomOut(); });
  // knappen «Tilbake til vanlig visning» er fjernet
  const tilbakeKnapp = { hidden: true };
  document.getElementById("kart").appendChild(zoomPanel);

  // ---- TEST: Wikipedia ----
  // bare norsk Wikipedia (bokmål og nynorsk). Engelske artikler byttes til norsk via språklenker, ellers droppes de.
  var WIKI_SPRAK = EN ? ["en"] : ["no", "nn"];
  const WIKI_NAVN = { no: "bokmål", nn: "nynorsk", en: "engelsk", es: "spansk", fr: "fransk", de: "tysk", it: "italiensk", nl: "nederlandsk", sv: "svensk", da: "dansk", fi: "finsk", is: "islandsk", pt: "portugisisk", cs: "tsjekkisk", pl: "polsk", hu: "ungarsk", el: "gresk", et: "estisk", lv: "latvisk", lt: "litauisk", sk: "slovakisk", sl: "slovensk", hr: "kroatisk", sr: "serbisk", bs: "bosnisk", bg: "bulgarsk", ro: "rumensk", uk: "ukrainsk", tr: "tyrkisk", mt: "maltesisk", ru: "russisk", be: "belarusisk", fo: "færøysk", ca: "katalansk", ja: "japansk", zh: "kinesisk", ko: "koreansk", ar: "arabisk" };
  const wikiCache = new Map();
  // ===== LAGRET DATA: svar fra Wikipedia, Wikidata, Kulturminner, Lokalhistoriewiki og Commons huskes i nettleseren i 7 dager.
  // Neste oppstart samme sted bruker det lagrede straks (uten å vente på nettet); eldre svar hentes på nytt, og uten nett brukes
  // det lagrede uansett alder. Posisjonen i adressen rundes til ca. 100 m i nøkkelen, så små flytt også treffer. Høyst 2000 svar. =====
  const DATA_LAGER = "rm-data", DATA_UKE = 7 * 864e5;
  let dataLagt = 0;
  const dataNokkel = url => "https://rundt-meg.lokal/data?" + encodeURIComponent(url.replace(/(\d+\.\d{3})\d+/g, "$1"));
  // Wikipedia lastet ned med et område («Uten nett»): artiklene med posisjon per z12-flis, innledningene og det appen bruker fra
  // Wikidata ligger i «rm-ned». Spørsmål som området dekker helt, besvares derfra (uansett hvor du står); ellers brukes det som reserve.
  const OMR_LAGER = "rm-ned", OMR = "https://rundt-meg.lokal/";
  const z12x = lon => Math.floor((lon + 180) / 360 * 4096);
  const z12y = lat => { const r = lat * Math.PI / 180; return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * 4096); };
  async function fraOmrade(url) {
    const c = await caches.open(OMR_LAGER);
    let m = /^https:\/\/(\w+)\.wikipedia\.org\/w\/api\.php\?.*generator=geosearch&.*ggsradius=(\d+)&ggscoord=(-?[\d.]+)\|(-?[\d.]+)/.exec(url);
    if (m) {
      const l = m[1], r = +m[2], lat = +m[3], lon = +m[4], { dLat, dLon } = meterTilGrader(lat, r), pages = {};
      let mangler = 0, funnet = 0;
      for (let x = z12x(lon - dLon); x <= z12x(lon + dLon); x++) for (let y = z12y(lat + dLat); y <= z12y(lat - dLat); y++) {
        const h = await c.match(OMR + "wgeo/" + l + "/" + x + "/" + y);
        if (!h) { mangler++; continue; }
        funnet++;
        for (const pg of (await h.json()).pages || []) { const k = pg.coordinates && pg.coordinates[0]; if (k && avstand({ lat, lon }, { lat: k.lat, lon: k.lon }) <= r) pages[pg.pageid] = pg; }
      }
      return funnet ? { komplett: !mangler, d: { query: { pages } } } : null;
    }
    m = /^https:\/\/www\.wikidata\.org\/w\/api\.php\?.*props=claims&ids=([Q\d|%7C]+)$/.exec(url);
    if (m) {
      const entities = {}; let mangler = 0;
      for (const id of decodeURIComponent(m[1]).split("|")) { const h = await c.match(OMR + "wd/" + id); if (h) entities[id] = await h.json(); else mangler++; }
      return Object.keys(entities).length ? { komplett: !mangler, d: { entities } } : null;
    }
    const h = await c.match(dataNokkel(url));
    return h ? { komplett: true, d: await h.json() } : null;
  }
  async function jsonLagret(url, ms) {
    let c = null, har = null, omr = null;
    try { c = await caches.open(DATA_LAGER); har = await c.match(dataNokkel(url)); } catch (e) {}
    if (har && Date.now() - (+har.headers.get("x-lagret") || 0) < DATA_UKE) { try { return await har.json(); } catch (e) {} }
    try { omr = await fraOmrade(url); } catch (e) {}
    if (omr && omr.komplett) return omr.d;
    try {
      if (navigator.onLine === false) throw new Error("uten nett");
      const svar = await hentMedTid(url, {}, ms);
      if (!svar.ok) throw new Error("HTTP " + svar.status);
      const tekst = await svar.text(), d = JSON.parse(tekst);
      if (c && !d.error) {
        c.put(dataNokkel(url), new Response(tekst, { headers: { "content-type": "application/json", "x-lagret": String(Date.now()) } })).catch(() => {});
        if (++dataLagt % 50 === 0) c.keys().then(k => { for (const x of k.slice(0, Math.max(0, k.length - 2000))) c.delete(x); }).catch(() => {});
      }
      return d;
    } catch (e) {
      if (har) { try { return await har.json(); } catch (e2) {} }
      if (omr) return omr.d;
      throw e;
    }
  }
  async function wikiJson(url) { return jsonLagret(url, 12000); }
  function navnNokkel(x) { return String(x || "").toLowerCase().replace(/[\u2018\u2019\u02bc`\u00b4]/g, "'").replace(/\s+/g, " ").trim(); }
  const IKKE_STED = new Set(["Q123705", "Q2983893", "Q188509", "Q486972", "Q532", "Q3957", "Q515", "Q15284", "Q755707", "Q1500350", "Q17468533", "Q1907114", "Q5084", "Q12813115", "Q1549591", "Q15640612", "Q82794", "Q35657", "Q1637706", "Q3191695", "Q1656682", "Q1190554", "Q3839081", "Q171558", "Q1078765", "Q744913", "Q8065", "Q3241045", "Q2425052", "Q350604", "Q1371849", "Q43229", "Q4830453", "Q163740", "Q7278", "Q15911314", "Q48204", "Q11032", "Q41298", "Q1002697", "Q14350", "Q476028", "Q847017", "Q215380", "Q2088357", "Q18127", "Q783794", "Q6881511", "Q891723", "Q21980538", "Q7210356", "Q2659904", "Q327333", "Q1785733", "Q13406554", "Q132241", "Q27020041", "Q178561", "Q645883", "Q11483816", "Q2401485"]);
  function wikiDel(k) { const i = k.indexOf(":"); return [k.slice(0, i), k.slice(i + 1)]; }
  async function hentWiki(lat, lon, radius, steder) {
    const r = Math.max(10, Math.min(10000, Math.round(radius)));
    const gatePs = [...osmGater].map(([k, g]) => ({ type: "gate", name: k, tags: Object.assign({}, g) }));
    const osm = steder.filter(s => s.type !== "adresse" && s.tags).concat(gatePs);
    for (const s of osm) { const w = s.tags.wikipedia; if (w && /^(no|nb|nn|en):./.test(w)) s.tags["@wiki"] = w.replace(/^nb:/, "no:"); }
    const medWd = osm.filter(s => /^Q\d+$/.test(s.tags.wikidata || "") && !/^no:/.test(s.tags["@wiki"] || ""));
    const ids = [...new Set(medWd.map(s => s.tags.wikidata))].slice(0, 500);
    for (let i = 0; i < ids.length; i += 50) {
      try {
        const d = await wikiJson("https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&origin=*&props=sitelinks&sitefilter=nowiki|nnwiki|enwiki&ids=" + ids.slice(i, i + 50).join("|"));
        for (const s of medWd) {
          const e = d.entities && d.entities[s.tags.wikidata];
          if (!e || !e.sitelinks) continue;
          for (const l of WIKI_SPRAK) { const sl = e.sitelinks[l + "wiki"]; if (sl) { s.tags["@wiki"] = l + ":" + sl.title; break; } }
        }
      } catch (e) {}
    }
    for (const l of EN ? ["no", "nn"] : ["en", "nn"]) {
      const mange = osm.filter(s => (s.tags["@wiki"] || "").startsWith(l + ":"));
      for (let i = 0; i < mange.length && i < 500; i += 50) {
        const del = mange.slice(i, i + 50);
        try {
          const d = await wikiJson("https://" + l + ".wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=langlinks&lllimit=500&titles=" + encodeURIComponent(del.map(s => wikiDel(s.tags["@wiki"])[1]).join("|")));
          const navn = new Map();
          for (const x of (d.query && d.query.normalized) || []) navn.set(x.to, x.from);
          for (const x of (d.query && d.query.redirects) || []) navn.set(x.to, navn.get(x.from) || x.from);
          for (const pg of Object.values((d.query && d.query.pages) || {})) {
            const ll = pg.langlinks || [];
            const best = (WIKI_SPRAK.indexOf(l) < 0 ? WIKI_SPRAK : WIKI_SPRAK.slice(0, WIKI_SPRAK.indexOf(l))).map(x => ll.find(y => y.lang === x || (x === "no" && y.lang === "nb"))).find(Boolean);
            if (!best) continue;
            const fra = l + ":" + (navn.get(pg.title) || pg.title);
            for (const s of del) if (s.tags["@wiki"] === fra || s.tags["@wiki"] === l + ":" + pg.title) s.tags["@wiki"] = (best.lang === "nb" ? "no" : best.lang) + ":" + best["*"];
          }
        } catch (e) {}
      }
    }
    for (const s of osm) if (s.tags["@wiki"] && !WIKI_SPRAK.includes(String(s.tags["@wiki"]).split(":")[0])) delete s.tags["@wiki"];
    const qBrukt = new Set(osm.map(s => s.tags.wikidata).filter(Boolean));
    const egne = [], adrWikiNy = new Map();
    const stat = { tagg: osm.filter(s => s.type !== "gate" && s.tags["@wiki"]).length, wikidata: 0, posisjon: 0, navn: 0, utenFeste: 0, bort: 0 };
    const tittelBrukt = new Set(osm.map(s => s.tags["@wiki"]).filter(Boolean));
    const geo = await Promise.all(WIKI_SPRAK.map(l => wikiJson("https://" + l + ".wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=geosearch&ggslimit=500&ggsradius=" + r + "&ggscoord=" + lat + "|" + lon + "&prop=coordinates|pageprops&ppprop=wikibase_item&colimit=500&coprop=type|dim").catch(() => null)));
    for (const [li, l] of WIKI_SPRAK.entries()) {
      const d = geo[li];
      if (!d) continue;
      for (const pg of Object.values((d.query && d.query.pages) || {})) {
        const c = pg.coordinates && pg.coordinates[0];
        if (!c) continue;
        if (/^(city|adm1st|adm2nd|adm3rd|country|state|region|event)$/.test(c.type || "") || +c.dim > 5000) continue;
        const q = pg.pageprops && pg.pageprops.wikibase_item;
        const nokkel = l + ":" + pg.title;
        if ((q && qBrukt.has(q)) || tittelBrukt.has(nokkel)) continue;
        const navn = navnNokkel(pg.title.replace(/\s*\(.*\)$/, ""));
        const rang = k => k ? WIKI_SPRAK.indexOf(wikiDel(k)[0]) : 99;
        const gate = gatePs.find(g => g.name === navn && rang(g.tags["@wiki"]) > WIKI_SPRAK.indexOf(l));
        if (gate) { gate.tags["@wiki"] = nokkel; if (q) qBrukt.add(q); tittelBrukt.add(nokkel); stat.gate = (stat.gate || 0) + 1; continue; }
        const treff = osm.find(s => s.type !== "gate" && rang(s.tags["@wiki"]) > WIKI_SPRAK.indexOf(l) && s.name && navnNokkel(s.name) === navn && avstand(s, { lat: c.lat, lon: c.lon }) < 150);
        if (q) qBrukt.add(q);
        tittelBrukt.add(nokkel);
        if (treff) { treff.tags["@wiki"] = nokkel; stat.navn++; continue; }
        egne.push({ name: pg.title, type: "wikipedia", lat: c.lat, lon: c.lon, tags: { "@wiki": nokkel }, q, en: l === "en" });
      }
    }
    const qs = [...new Set(egne.map(e => e.q).filter(Boolean))];
    const ikkeSted = new Set(), wd = new Map();
    const verdi = (e, p) => ((e.claims && e.claims[p]) || []).map(c => c.mainsnak && c.mainsnak.datavalue && c.mainsnak.datavalue.value).filter(Boolean);
    for (let i = 0; i < qs.length; i += 50) {
      try {
        const d = await wikiJson("https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&origin=*&props=claims&ids=" + qs.slice(i, i + 50).join("|"));
        for (const [id, e] of Object.entries(d.entities || {})) {
          if (verdi(e, "P31").some(v => IKKE_STED.has(v.id))) ikkeSted.add(id);
          wd.set(id, {
            osm: [...verdi(e, "P11693").map(v => "n" + v), ...verdi(e, "P10689").map(v => "w" + v), ...verdi(e, "P402").map(v => "r" + v)],
            adr: verdi(e, "P6375").map(v => navnNokkel(v.text || v))
          });
        }
      } catch (e) {}
    }
    const plasser = steder.filter(s => s.type !== "adresse" && s.type !== "wikipedia" && s.tags);
    const adresser = steder.filter(s => s.type === "adresse");
    const ledig = s => !s.tags["@wiki"];
    const kobleAdr = (a, k) => { const n = navnNokkel(a.name.split(",")[0]); if (!adrWikiNy.has(n)) adrWikiNy.set(n, k); };
    const ord = x => navnNokkel(x).replace(/\s*\(.*\)$/, "").split(/[^a-zæøåäöüé0-9]+/).filter(w => w.length >= 4);
    for (const e of egne) {
      if (e.q && ikkeSted.has(e.q)) { stat.bort++; continue; }
      const k = e.tags["@wiki"], info = e.q ? wd.get(e.q) : null;
      // 1) Wikidata: OSM-id eller gateadresse
      let m = info && info.osm.length ? plasser.find(s => ledig(s) && info.osm.includes(s.oid)) : null;
      if (m) { m.tags["@wiki"] = k; stat.wikidata++; continue; }
      const a0 = info && info.adr.length ? adresser.find(a => info.adr.includes(navnNokkel(a.name.split(",")[0]))) : null;
      if (a0) { kobleAdr(a0, k); stat.wikidata++; continue; }
      // 2) Romlig: inni et område eller en bygning
      const inni = plasser.filter(s => ledig(s) && s.omr && inniRing(e.lon, e.lat, s.omr));
      if (inni.length) { inni.sort((x, y) => ringAreal(x.omr) - ringAreal(y.omr))[0].tags["@wiki"] = k; stat.posisjon++; continue; }
      const b = byggListe.find(b => e.lon >= b.w && e.lon <= b.e && e.lat >= b.s && e.lat <= b.n && inniRing(e.lon, e.lat, b.ring));
      if (b) {
        m = plasser.find(s => ledig(s) && inniRing(s.lon, s.lat, b.ring));
        if (m) { m.tags["@wiki"] = k; stat.posisjon++; continue; }
        const a = adresser.find(a => a.poly === b.ring || inniRing(a.lon, a.lat, b.ring));
        if (a) { kobleAdr(a, k); stat.posisjon++; continue; }
      }
      // 3) Delvis navnelikhet i nærheten
      const tw = ord(e.name);
      let best = null, bs = 0;
      for (const s of plasser) {
        if (!ledig(s) || !s.name) continue;
        const d = avstand(s, e);
        if (d > 250) continue;
        const sw = ord(s.name);
        const felles = tw.filter(w => sw.includes(w)).length;
        if (!felles) continue;
        const score = felles / Math.max(tw.length, sw.length);
        if ((score >= 0.99 && d <= 250) || (score >= 0.5 && d <= 120)) { if (score - d / 1000 > bs) { bs = score - d / 1000; best = s; } }
      }
      if (best) { best.tags["@wiki"] = k; stat.navn++; continue; }
      if (e.en) { stat.bort++; continue; }
      stat.utenFeste++;
      stat.liste = stat.liste || [];
      steder.push(e);
      stat.liste.push(Object.assign(forkastDiag(e, plasser, adresser), { kilde: "wiki", navn: e.name, sprak: wikiDel(k)[0], q: e.q || "", wdOsm: info ? info.osm.join(" ") : "", wdAdr: info ? info.adr.join(" ") : "" }));
    }
    adrWiki = adrWikiNy;
    wikiStat = stat;
    gateWiki = new Map(gatePs.filter(g => g.tags["@wiki"]).map(g => [g.name, g.tags["@wiki"]]));
  }
  function wikiDekning(steder) {
    const el = document.getElementById("wikiInfo");
    if (!el) return;
    const osm = steder.filter(s => s.type !== "adresse" && s.type !== "wikipedia" && s.type !== "kulturminne" && s.type !== "sti");
    const med = osm.filter(s => s.tags && s.tags["@wiki"]).length;
    const navngitt = osm.filter(s => s.name), navnMed = navngitt.filter(s => s.tags && s.tags["@wiki"]).length;
    const pst = (a, b) => b ? Math.round(a / b * 100) + " %" : "–";
    el.innerHTML = "Wikipedia: <b>" + pst(med, osm.length) + "</b> av steder (" + med + "/" + osm.length + "), <b>" + pst(navnMed, navngitt.length) + "</b> av navngitte (" + navnMed + "/" + navngitt.length + ")" + (wikiStat ? " · koblet: tagg " + wikiStat.tagg + ", Wikidata " + wikiStat.wikidata + ", posisjon " + wikiStat.posisjon + ", navn " + wikiStat.navn + ", gate " + (wikiStat.gate || 0) + " · " + forkastLenke("wiki", wikiStat.utenFeste) + ", " + wikiStat.bort + " ikke steder" : "");
  }
  // Felles artikkelkort for Wikipedia og Lokalhistoriewiki: kildemerke, bilde i full bredde, tittel, ingress og «Les hele artikkelen» (åpner leseren)
  function artKort(lhw, tittel, bilde, tekst, url, kred, status) {
    kred = ""; // kildelinja trengs ikke: kildemerket og lenken til artikkelen viser kilden
    const kilde = '<span class="artKilde">' + kildeMerke(lhw) + (lhw === "km" ? "Riksantikvaren" : lhw ? "Lokalhistoriewiki" : "Wikipedia") + "</span>";
    const navn = esc(String(tittel).replace(/\s*\(.*\)$/, ""));
    if (status) return '<div class="wikiBoks artKort"><div class="artRadB">' + '<span class="artTekst">' + kilde + '<span class="artTittel">' + navn + '</span><span class="artIngress tom">' + status + "</span></span></div>" + (kred || "") + "</div>";
    return '<div class="wikiBoks artKort"><a class="leseArt artRadB" href="' + esc(url) + '">' +
      (bilde ? '<img class="artBilde" src="' + esc(bilde) + '" alt="">' : "") +
      '<span class="artTekst">' + kilde + '<span class="artTittel">' + navn + "</span>" + (tekst ? '<span class="artIngress">' + esc(tekst) + "</span>" : "") + "</span>" +
      '<span class="artPil" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></a>' + (kred || "") + "</div>";
  }
  function wikiHtml(s) {
    const k = wikiAv(s);
    if (!k) return "";
    const [l, tittel] = wikiDel(k);
    const sum = wikiCache.get(k);
    const kred = '<small class="wikiKred">Fra Wikipedia (' + (WIKI_NAVN[l] || l) + "): «" + esc(tittel) + "». Tekst under CC BY-SA 4.0.</small>";
    const url = "https://" + l + ".wikipedia.org/wiki/" + encodeURIComponent(String(tittel).replace(/ /g, "_"));
    if (!sum) { wikiHent(k); return artKort(false, tittel, null, "", "", "", ""); }
    if (sum.feil) return artKort(false, tittel, null, "", url, kred, "Fikk ikke hentet innledningen.");
    return artKort(false, tittel, sum.bilde, (sum.extract || "").replace(/\s*\n+\s*/g, " ").trim(), url, kred);
  }
  async function wikiHent(k) {
    if (wikiCache.has(k)) return;
    wikiCache.set(k, null);
    const [l, tittel] = wikiDel(k);
    try {
      const d = await wikiJson("https://" + l + ".wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=extracts|pageimages&exintro=1&explaintext=1&pithumbsize=640&titles=" + encodeURIComponent(tittel));
      const pg = Object.values((d.query && d.query.pages) || {})[0] || {};
      if (!pg.extract) throw new Error("tom");
      wikiCache.set(k, { extract: pg.extract, bilde: pg.thumbnail && pg.thumbnail.source });
    } catch (e) { wikiCache.set(k, { feil: true }); }
    plasserInfo();
  }
  infoBoks.addEventListener("click", e => {
    // kulturminne: «Vis mer» viser resten av teksten
    const nm = e.target.closest(".nevntMer");
    if (nm) { e.stopPropagation(); const k = nm.dataset.k; if (nevntAlle.has(k)) nevntAlle.delete(k); else nevntAlle.add(k); plasserInfo(); return; }
    const km = e.target.closest(".kmMer");
    if (km) {
      e.stopPropagation();
      const p = km.previousElementSibling, apen = p.classList.toggle("apen");
      if (apen) kmApen.add(p.textContent); else kmApen.delete(p.textContent);
      km.textContent = apen ? "Vis mindre" : "Vis mer";
      plasserInfo();
      return;
    }
  });

  // ---- Wikipedia: område og gater ----
  function gateAv(s) {
    if (!s || s.type !== "adresse" || !s.name) return null;
    const g = navnNokkel(s.name.split(",")[0].replace(/\s+\d+\s*[A-Za-z]?$/, ""));
    return gateWiki.get(g) || null;
  }
  function wikiAv(s) { return (s && s.tags && s.tags["@wiki"]) || (s && s.type === "adresse" && s.name && adrWiki.get(navnNokkel(s.name.split(",")[0]))) || gateAv(s) || null; }
  function ringAreal(r) { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return Math.abs(a); }

  // ---- Historie: Lokalhistoriewiki (CC BY-SA). Artikler med koordinater rundt deg; de som også finnes på Wikipedia vises bare under Kultur. ----
  const LHW_API = "https://lokalhistoriewiki.no/api.php";
  const lhwCache = new Map();
  async function hentLokalhistorie(lat, lon, radius, steder) {
    const r = Math.max(10, Math.min(10000, Math.round(radius * 1.42)));
    let d;
    try { d = await jsonLagret(LHW_API + "?action=query&format=json&origin=*&list=geosearch&gsnamespace=0&gslimit=500&gsradius=" + r + "&gscoord=" + lat + "|" + lon, 15000); }
    catch (e) { return; }
    const utenParentes = t => String(t).replace(/\s*\(.*\)$/, "");
    const wikiNavn = steder.filter(s => s.tags && s.tags["@wiki"]).map(s => ({ n: navnNokkel(utenParentes(wikiDel(s.tags["@wiki"])[1] || "")), s }));
    const har = new Set(steder.filter(s => s.type === "lhw").map(s => s.tags["@lhw"]));
    for (const g of (d.query && d.query.geosearch) || []) {
      if (har.has(g.title)) continue;
      const n = navnNokkel(utenParentes(g.title));
      if (wikiNavn.some(w => w.n === n && avstand(w.s, g) < 300)) continue;
      har.add(g.title);
      steder.push({ name: utenParentes(g.title), type: "lhw", lat: g.lat, lon: g.lon, tags: { "@lhw": g.title } });
    }
  }
  function lhwHtml(s) {
    const t = s && s.tags && s.tags["@lhw"];
    if (!t) return "";
    const url = "https://lokalhistoriewiki.no/wiki/" + encodeURIComponent(t.replace(/ /g, "_"));
    const kred = '<small class="wikiKred">Fra Lokalhistoriewiki: «' + esc(t) + '». Tekst under CC BY-SA.</small>';
    const sum = lhwCache.get(t);
    if (sum === undefined) lhwHent(t);
    if (!sum) return artKort(true, t, null, "", "", "", "");
    if (sum.feil) return artKort(true, t, null, "", url, kred, "Fikk ikke hentet innledningen.");
    return artKort(true, t, sum.bilde, sum.tekst || "", url, kred);
  }
  async function lhwHent(t) {
    lhwCache.set(t, null);
    try {
      const d = await jsonLagret(LHW_API + "?action=parse&format=json&origin=*&prop=text&section=0&disabletoc=1&disableeditsection=1&redirects=1&page=" + encodeURIComponent(t), 12000);
      const html = d.parse && d.parse.text && d.parse.text["*"];
      if (!html) throw new Error("tom");
      const doc = new DOMParser().parseFromString(html, "text/html");
      let bilde = null;
      for (const im of doc.querySelectorAll("img")) { if ((+im.getAttribute("width") || 0) >= 120) { bilde = new URL(im.getAttribute("src"), "https://lokalhistoriewiki.no/").href; break; } }
      doc.querySelectorAll("table, sup, style, script, .thumb, figure, .mw-references-wrap").forEach(x => x.remove());
      let tekst = [...doc.querySelectorAll("p")].map(p => p.textContent.replace(/\s+/g, " ").trim()).filter(Boolean).join(" ");
      if (tekst.length > 700) tekst = tekst.slice(0, 700).replace(/\s+\S*$/, "") + " …";
      lhwCache.set(t, { tekst, bilde });
    } catch (e) { lhwCache.set(t, { feil: true }); }
    plasserInfo();
  }

  // ---- «Nevnt i»: fritekstsøk etter stedsnavnet i Wikipedia og Lokalhistoriewiki, med kort utdrag. Kommunen må også nevnes, så støy fra like navn andre steder forsvinner. Hentes bare når et sted åpnes. ----
  const nevntAlle = new Set(), kommuneCache = new Map();
  const NEVNT_GENERELL = new Set(["torget", "parken", "kirken", "kirka", "skolen", "skulen", "stasjonen", "kaien", "brygga", "senteret", "sentrum", "hallen", "banen", "plassen", "gata", "veien", "vegen", "butikken", "kiosken"]);
  // oversikts- og listeartikler («Liste over Bergens gater») nevner alt og gir bare støy
  const NEVNT_LISTE = /^(liste over|lister over|oversikt over|gater og veier|gatenavn i|stedsnavn i|register)\b|\b(liste|oversikt)$/i;
  // utdraget må vise selve stedsnavnet, ikke bare kommunen
  function nevntRe(navn, flagg) { return new RegExp("(^|[^\\p{L}\\p{N}])(" + navn.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=$|[^\\p{L}\\p{N}])", "u" + (flagg || "")); }
  function nevntTekst(html) { return new DOMParser().parseFromString(String(html || ""), "text/html").body.textContent.replace(/\s+/g, " ").trim(); }
  function nevntHarNavn(snippet, navn) { return nevntRe(navn).test(nevntTekst(snippet)); }
  async function kommuneFor(lat, lon) {
    const k = lat.toFixed(2) + "," + lon.toFixed(2);
    if (kommuneCache.has(k)) return kommuneCache.get(k);
    let navn = "";
    try { const d = await (await hentMedTid("https://api.kartverket.no/kommuneinfo/v1/punkt?nord=" + lat + "&ost=" + lon + "&koordsys=4258", {}, 8000)).json(); navn = d.kommunenavn || ""; } catch (e) {}
    kommuneCache.set(k, navn);
    return navn;
  }
  // bare stedsnavnet utheves (ikke kommunen eller andre søkeord)
  function nevntUtdrag(html, navn) { return nevntUthev(nevntTekst(html), navn); }
  // felles fritekstsøk (Wikipedia + Lokalhistoriewiki), huskes per navn
  const nevntSokCache = new Map();
  // Søket krever at artikkelen også nevner kommunen du er i (bare som filter, det utheves ikke).
  // Da forsvinner like navn andre steder i landet, og vanlige ord som «marken».
  async function nevntSok(navn) {
    const pos = senter || minPos;
    const kommune = pos ? await kommuneFor(pos.lat, pos.lon) : "";
    const k = navn + "|" + kommune;
    if (nevntSokCache.has(k)) return nevntSokCache.get(k);
    const sok = '"' + navn + '"' + (kommune && kommune.toLowerCase() !== navn.toLowerCase() ? ' "' + kommune + '"' : "");
    const kilder = [
      ["Wikipedia", "https://" + WIKI_SPRAK[0] + ".wikipedia.org/w/api.php", t => "https://" + WIKI_SPRAK[0] + ".wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))],
      ["Lokalhistoriewiki", LHW_API, t => "https://lokalhistoriewiki.no/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))]
    ];
    const p = Promise.all(kilder.map(([kilde, api, lenke]) =>
      hentMedTid(api + "?action=query&format=json&origin=*&list=search&srnamespace=0&srlimit=30&srprop=snippet&srsearch=" + encodeURIComponent(sok), {}, 12000)
        .then(r => r.json())
        .then(d => ((d.query && d.query.search) || []).filter(x => x.snippet && !NEVNT_LISTE.test(x.title) && nevntHarNavn(x.snippet, navn)).map(x => ({ kilde, api, tittel: x.title, url: lenke(x.title), utdrag: nevntUtdrag(x.snippet, navn) })))
        .catch(() => null)))
      .then(svar => {
        const treff = [], a = svar[0] || [], b = svar[1] || [];
        for (let i = 0; i < Math.max(a.length, b.length); i++) { if (b[i]) treff.push(b[i]); if (a[i]) treff.push(a[i]); }
        if (!svar[0] && !svar[1]) { nevntSokCache.delete(k); return null; }
        return treff;
      });
    nevntSokCache.set(k, p);
    return p;
  }
  // hele avsnittet der navnet står (ett ekstra oppslag per treff; huskes)
  const avsnittCache = new Map();
  async function nevntAvsnitt(t, navn) {
    const k = t.url;
    if (avsnittCache.has(k)) return avsnittCache.get(k);
    let tekst = "";
    try {
      const d = await (await hentMedTid(t.api + "?action=parse&format=json&origin=*&prop=text&redirects=1&disableeditsection=1&disabletoc=1&page=" + encodeURIComponent(t.tittel), {}, 12000)).json();
      const doc = new DOMParser().parseFromString((d.parse && d.parse.text && d.parse.text["*"]) || "", "text/html");
      doc.querySelectorAll("sup, style, script, .mw-references-wrap, .reflist").forEach(x => x.remove());
      const re = nevntRe(navn), kand = [...doc.querySelectorAll("p, li, dd")];
      const el = kand.find(p => re.test(p.textContent) && p.textContent.trim().length > 60) || kand.find(p => re.test(p.textContent));
      if (el) {
        tekst = el.textContent.replace(/\s+/g, " ").trim();
        if (tekst.length > 700) { const m = re.exec(tekst), i = m ? m.index : 0, fra = Math.max(0, i - 330); tekst = (fra ? "… " : "") + tekst.slice(fra, fra + 660).replace(/^\S*\s/, fra ? "" : "$&").replace(/\s+\S*$/, "") + " …"; }
      }
    } catch (e) {}
    avsnittCache.set(k, tekst);
    return tekst;
  }
  function nevntUthev(tekst, navn) {
    // uthev på råteksten (før esc), med samme regel: hele ord, samme store/små bokstaver
    const re = nevntRe(navn, "g");
    let ut = "", sist = 0, m;
    while ((m = re.exec(tekst))) { const fra = m.index + m[1].length; ut += esc(tekst.slice(sist, fra)) + "<b>" + esc(m[2]) + "</b>"; sist = fra + m[2].length; re.lastIndex = sist; }
    return ut + esc(tekst.slice(sist));
  }
  async function leserNevntLast(navn, tur) {
    const treff = await nevntSok(navn);
    if (tur !== leserTur || !treff) return;
    const egen = navn.toLowerCase();
    leserNevnt = { navn, treff: treff.filter(t => t.tittel.replace(/\s*\(.*\)$/, "").toLowerCase() !== egen), vist: 3 };
    leserNevntTegn(tur);
  }
  function leserNevntTegn(tur) {
    if (tur !== leserTur || !leserNevnt) return;
    const { navn, treff, vist } = leserNevnt;
    let sek = leserRot.querySelector(".lNevnt");
    if (!treff.length) { if (sek) sek.remove(); return; }
    if (!sek) { sek = document.createElement("section"); sek.className = "lNevnt"; leserRot.appendChild(sek); }
    const ant = { w: treff.some(t => t.kilde === "Wikipedia"), l: treff.some(t => t.kilde === "Lokalhistoriewiki") };
    const deler = treff.slice(0, vist), rest = treff.length - deler.length;
    sek.innerHTML = "<h2>" + esc(navn) + " er også nevnt i</h2>" +
      '<p class="lnUnder">' + treff.length + (treff.length === 1 ? " artikkel" : " artikler") + " · " + [ant.w && "Wikipedia", ant.l && "Lokalhistoriewiki"].filter(Boolean).join(" og ") + "</p><ul>" +
      deler.map(t => '<li><div class="lnKilde">' + kildeMerke(t.kilde === "Lokalhistoriewiki") + esc(t.kilde) + "</div><h3>" + esc(t.tittel) + "</h3>" +
        (t.avsnitt ? "<p>" + nevntUthev(t.avsnitt, navn) + "</p>" : '<p class="' + (t.avsnitt === "" ? "" : "venter") + '">… ' + t.utdrag + " …</p>") +
        '<a class="leserIntern lnLes" href="' + esc(t.url) + '">Les hele «' + esc(t.tittel) + "» →</a></li>").join("") + "</ul>" +
      (rest > 0 ? '<button type="button" class="lnMer">' + rest + (rest === 1 ? " artikkel" : " artikler") + " til ↓</button>" : "");
    for (const t of deler) if (t.avsnitt === undefined) { t.avsnitt = null; nevntAvsnitt(t, navn).then(a => { t.avsnitt = a || ""; leserNevntTegn(tur); }); }
  }

  // ---- TEST: Kulturminner (Riksantikvaren, NLOD) ----
  const VERNETYPE = { VED: "Vedtaksfredet", FOR: "Forskriftsfredet", AUT: "Automatisk fredet", MID: "Midlertidig fredet", OMR: "Områdefredet" };
  let kmStat = null, adrKm = new Map();
  async function hentKulturminner(lat, lon, radius, steder) {
    const { dLat, dLon } = meterTilGrader(lat, radius);
    let url = "https://api.ra.no/KulturminnerFredaBygninger/collections/fredabygninger/items?f=json&limit=1000&bbox=" + [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map(x => x.toFixed(6)).join(",");
    const km = [];
    for (let side = 0; url && side < 5; side++) {
      let d;
      try { d = await jsonLagret(url, 15000); } catch (e) { break; }
      for (const f of d.features || []) {
        const g = f.geometry && f.geometry.coordinates;
        if (!g || f.geometry.type !== "Point") continue;
        km.push(Object.assign({ lon: g[0], lat: g[1] }, f.properties));
      }
      const neste = (d.links || []).find(l => l.rel === "next");
      url = neste && neste.href;
    }
    const plasser = steder.filter(s => s.type !== "adresse" && s.type !== "kulturminne" && s.tags);
    const adresser = steder.filter(s => s.type === "adresse");
    const stat = { hentet: km.length, bygningsnr: 0, bygning: 0, navn: 0, utenFeste: 0 };
    const nyAdr = new Map();
    const fest = (s, k) => { (s.tags["@km"] = s.tags["@km"] || []).push(k); };
    const festAdr = (a, k) => { const n = navnNokkel(a.name.split(",")[0]); if (!nyAdr.has(n)) nyAdr.set(n, []); nyAdr.get(n).push(k); };
    for (const s of plasser) delete s.tags["@km"];
    for (const k of km) {
      const bnr = k.bygningsnummer && String(k.bygningsnummer);
      let m = bnr ? plasser.find(s => s.tags["ref:bygningsnr"] && s.tags["ref:bygningsnr"].split(";").includes(bnr)) : null;
      if (m) { fest(m, k); stat.bygningsnr++; continue; }
      const b = byggListe.find(b => k.lon >= b.w && k.lon <= b.e && k.lat >= b.s && k.lat <= b.n && inniRing(k.lon, k.lat, b.ring));
      if (b) {
        m = plasser.find(s => inniRing(s.lon, s.lat, b.ring));
        if (m) { fest(m, k); stat.bygning++; continue; }
        const a = adresser.find(a => a.poly === b.ring || inniRing(a.lon, a.lat, b.ring));
        if (a) { festAdr(a, k); stat.bygning++; continue; }
      }
      const kn = navnNokkel(k.navn || "");
      if (kn.length >= 4) {
        m = plasser.find(s => s.name && avstand(s, k) <= 60 && (navnNokkel(s.name) === kn || kn.includes(navnNokkel(s.name)) || navnNokkel(s.name).includes(kn)));
        if (m) { fest(m, k); stat.navn++; continue; }
      }
      stat.utenFeste++;
      stat.liste = stat.liste || [];
      steder.push({ name: k.navn || "Fredet bygning", type: "kulturminne", lat: k.lat, lon: k.lon, tags: { "@km": [k] } });
      stat.liste.push(Object.assign(forkastDiag(k, plasser, adresser), { kilde: "km", navn: k.navn || "(uten navn)", bnr: bnr || "", inniBygg: !!b, dato: k.kulturminneDateringEksakt || "" }));
    }
    adrKm = nyAdr;
    kmStat = stat;
  }
  function kmAv(s) {
    if (!s) return null;
    if (s.tags && s.tags["@km"]) return s.tags["@km"];
    if (s.type === "adresse" && s.name) return adrKm.get(navnNokkel(s.name.split(",")[0])) || null;
    return null;
  }
  const kmApen = new Set();
  // ---- Yr: værvarsel (MET Norway) – tabell (variant B) ----
  const yrCache = new Map();
  function yrNokkel(s) { return (+s.lat).toFixed(2) + "," + (+s.lon).toFixed(2); }
  function yrSymbol(kode) {
    const k = String(kode || "");
    const sol = '<circle cx="9" cy="9" r="4.2" fill="#f4b400"/>', sky = (f) => '<path d="M7 18h10a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.6 1.5A3 3 0 0 0 7 18z" fill="' + f + '"/>';
    let g;
    if (/snow|sleet/.test(k)) g = sky("#90a4ae") + '<path d="M8 20.5h.01M12 21.5h.01M16 20.5h.01" stroke="#5f6368" stroke-width="2.4" stroke-linecap="round"/>';
    else if (/rain|showers/.test(k)) g = sky("#90a4ae") + '<path d="M8 19.5l-1 3M12 19.5l-1 3M16 19.5l-1 3" stroke="#1a73e8" stroke-width="1.6"/>';
    else if (/partlycloudy|fair/.test(k)) g = sol + sky("#b0bec5");
    else if (/clearsky/.test(k)) g = '<circle cx="12" cy="12" r="5.5" fill="#f4b400"/>';
    else g = sky("#90a4ae");
    return '<svg width="22" height="22" viewBox="0 0 24 24">' + g + "</svg>";
  }
  function yrLenke(s) {
    const ll = (+s.lat).toFixed(4) + "," + (+s.lon).toFixed(4);
    return EN ? "https://www.yr.no/en/forecast/daily-table/" + ll : "https://www.yr.no/nb/v%C3%A6rvarsel/daglig-tabell/" + ll;
  }
  // føles som: vindavkjøling (samme formel som Yr bruker, vind i km/t) når det er kaldt og blåser
  function yrFoles(t, vind) {
    if (!Number.isFinite(t)) return NaN;
    const v = (vind || 0) * 3.6;
    if (t <= 10 && v > 4.8) return 13.12 + 0.6215 * t - 11.37 * Math.pow(v, 0.16) + 0.3965 * t * Math.pow(v, 0.16);
    return t;
  }
  const yrTall = (x, d) => String(Math.round(x * (d || 1)) / (d || 1)).replace(".", ",");
  function yrNaaTekst(nc) {
    if (!nc) return "";
    const r = nc.rater, G = 0.1, start = r.findIndex(x => x > G);
    if (start < 0) return EN ? "Dry next 90 min" : "Opphold neste 90 min";
    let slutt = r.slice(start).findIndex(x => x <= G); slutt = slutt < 0 ? -1 : start + slutt;
    if (start === 0) return slutt < 0 ? (EN ? "Precipitation now, all next 90 min" : "Nedbør nå, hele neste 90 min") : (EN ? "Precipitation now, dry in " + slutt * 5 + " min" : "Nedbør nå, opphold om " + slutt * 5 + " min");
    return (EN ? "Precipitation in " : "Nedbør om ") + start * 5 + " min" + (slutt > 0 ? (EN ? ", lasts approx. " : ", varer ca. ") + (slutt - start) * 5 + " min" : "");
  }

  // ===== MOBIL: været er lukket som standard – trykk «Vær (Yr)» for å se det. Hvilke som er åpne, huskes mens appen er åpen. =====
  const yrApne = new Set();
  document.addEventListener("toggle", e => { const d = e.target; if (d.matches && d.matches("details.yrValg")) { if (d.open) yrApne.add(d.dataset.k); else yrApne.delete(d.dataset.k); } }, true);
  function yrHtml(s, vis) {
    const inn = yrHtmlInnhold(s, vis); if (!inn) return "";
    const k = yrNokkel(s);
    return '<details class="yrValg" data-k="' + k + '"' + (yrApne.has(k) ? " open" : "") + '><summary>' + (EN ? "Weather (Yr)" : "Vær (Yr)") + "</summary>" + inn + "</details>";
  }
  function yrHtmlInnhold(s, vis) {
    if (!s || !vis || !Number.isFinite(+s.lat) || !Number.isFinite(+s.lon)) return "";
    const k = yrNokkel(s), d = yrCache.get(k);
    const lenke = '<a href="' + yrLenke(s) + '" target="_blank" rel="noopener">' + (EN ? "Full forecast on Yr" : "Se hele varselet på Yr") + "</a>";
    if (d === undefined) yrHent(s);
    if (!d) return '<div class="yrBoks">' + '<p class="tom">' + "" + "</p></div>";
    if (d.feil) return '<div class="yrBoks">' + '<p class="tom">' + (EN ? "Could not fetch the forecast." : "Fikk ikke hentet værvarselet.") + "</p>" + lenke + "</div>";
    // tre tider: nå, +3 t og +6 t
    const T = d.timer || [];
    const ant = 3, steg = 3; // nå, om 3 timer og om 6 timer
    const tider = [];
    for (let i = 0; i < T.length && tider.length < ant; i += steg) {
      const del = T.slice(i, i + steg);
      tider.push({ navn: i === 0 ? (EN ? "now" : "nå") : String(T[i].tid.getHours()).padStart(2, "0"), x: T[i], ned: del.reduce((a, y) => a + y.ned, 0), sjanse: del.some(y => y.sjanse != null) ? Math.max(...del.map(y => y.sjanse || 0)) : null });
    }
    const naaT = yrNaaTekst(d.nc);
    let kropp = "";
    kropp += '<table class="yrLinjer">' + tider.map(y => {
      const ned = y.ned >= 0.05, sj = y.sjanse != null ? Math.round(y.sjanse) : null;
      return "<tr><td class=\"yrKl\">" + y.navn + "</td><td>" + yrSymbol(y.x.sym) + "</td><td><b>" + Math.round(y.x.t) + "°</b></td>"
        + '<td class="yrSvak">' + (EN ? "feels " : "føles ") + Math.round(y.x.foles) + "°</td>"
        + "<td" + (ned ? "" : ' class="yrNull"') + ">" + (ned ? yrTall(y.ned, 10) + " mm" : "0 mm") + "</td>"
        + "<td" + (sj != null && sj >= 20 ? "" : ' class="yrNull"') + ">" + (sj != null ? sj + " %" : "") + "</td></tr>";
    }).join("") + "</table>";
    return '<div class="yrBoks yrMin"><div class="yrTopp">' + (naaT ? '<span class="yrNaa">' + naaT + "</span> " : "") + '<a href="' + yrLenke(s) + '" target="_blank" rel="noopener" title="' + (EN ? "Data from MET Norway (Yr), CC BY 4.0" : "Data fra Meteorologisk institutt (Yr), CC BY 4.0") + '">Yr ↗</a></div>' + kropp + "</div>";
  }
  function yrBygg(ts, rater) {
    const dag = new Map(), naa = Date.now();
    let folesNaa = NaN;
    const timer = [];
    for (const t of ts) {
      const tid = new Date(t.time); if (tid.getTime() < naa - 3600e3) continue;
      const nk = tid.getFullYear() + "-" + tid.getMonth() + "-" + tid.getDate();
      if (!dag.has(nk)) { if (dag.size >= 3) break; dag.set(nk, { tid, min: Infinity, max: -Infinity, ned: 0, sym: null, symAvst: Infinity, foles: NaN, sjanse: null }); }
      const x = dag.get(nk), dt = t.data || {}, ins = (dt.instant && dt.instant.details) || {}, tmp = ins.air_temperature;
      const f = yrFoles(tmp, ins.wind_speed);
      if (!Number.isFinite(folesNaa)) folesNaa = f;
      if (Number.isFinite(tmp)) { x.min = Math.min(x.min, tmp); x.max = Math.max(x.max, tmp); }
      const n1 = dt.next_1_hours, n6 = dt.next_6_hours, nd = (n1 && n1.details) || (n6 && n6.details);
      if (n1 && timer.length < 30) timer.push({ tid, t: tmp, foles: f, ned: (n1.details && n1.details.precipitation_amount) || 0, sjanse: n1.details && Number.isFinite(n1.details.probability_of_precipitation) ? n1.details.probability_of_precipitation : null, sym: n1.summary && n1.summary.symbol_code });
      if (nd) { x.ned += nd.precipitation_amount || 0; if (Number.isFinite(nd.probability_of_precipitation)) x.sjanse = Math.max(x.sjanse || 0, nd.probability_of_precipitation); }
      const sk = (n6 && n6.summary && n6.summary.symbol_code) || (n1 && n1.summary && n1.summary.symbol_code);
      const av = Math.abs(tid.getHours() - 12);
      if (sk && av < x.symAvst) { x.sym = sk; x.symAvst = av; if (Number.isFinite(f)) x.foles = f; }
      if (!Number.isFinite(x.foles) && Number.isFinite(f)) x.foles = f;
    }
    const UKE = EN ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] : ["søn.", "man.", "tir.", "ons.", "tor.", "fre.", "lør."];
    const dager = [...dag.values()].filter(x => Number.isFinite(x.min)).map((x, i) => ({ navn: i === 0 ? (EN ? "Today" : "I dag") : i === 1 ? (EN ? "Tomorrow" : "I morgen") : UKE[x.tid.getDay()], min: x.min, max: x.max, ned: x.ned, sym: x.sym, foles: x.foles, sjanse: x.sjanse }));
    return { dager, timer, folesNaa, nc: rater && rater.length ? { rater: rater.slice(0, 18) } : null };
  }
  async function yrHent(s) {
    const k = yrNokkel(s);
    if (yrCache.has(k)) return;
    yrCache.set(k, null);
    const q = "?lat=" + (+s.lat).toFixed(2) + "&lon=" + (+s.lon).toFixed(2);
    let res = null;
    try {
      const r = await fetch("https://api.met.no/weatherapi/locationforecast/2.0/complete" + q);
      if (!r.ok) throw new Error(r.status);
      const ts = ((await r.json()).properties || {}).timeseries || [];
      let rater = null;
      try {
        const rn = await fetch("https://api.met.no/weatherapi/nowcast/2.0/complete" + q);
        if (rn.ok) { const nts = ((await rn.json()).properties || {}).timeseries || []; rater = nts.map(t => (t.data && t.data.instant && t.data.instant.details && t.data.instant.details.precipitation_rate) || 0); if (!nts.length) rater = null; }
      } catch (e) {}
      res = yrBygg(ts, rater);
      if (!res.dager.length) throw new Error("tom");
    } catch (e) { res = { feil: true }; }
    yrCache.set(k, res);
    document.querySelectorAll(".yrGate").forEach(el => { if (el.dataset.yr === k && el._s) el.innerHTML = yrHtml(el._s, true); });
    plasserInfo();
  }
  // kulturminner: samme forside som artiklene; teksten leses i leseren
  const kmLeser = new Map();
  function kmTekst(k) { return String(k.informasjon || "").replace(/^\s*Beskrivelse fra lokalitet:\s*/i, "").trim(); }
  function kmHtml(s) {
    const liste = kmAv(s);
    if (!liste || !liste.length) return "";
    return liste.map(k => {
      const id = String(k.bygningsnummer || (k.navn || "") + "|" + (+k.lat).toFixed(5) + "," + (+k.lon).toFixed(5));
      kmLeser.set(id, k);
      const fredet = (VERNETYPE[k.vernetype] || "Fredet") + (k.vernedato ? " " + String(k.vernedato).slice(0, 4) : "") + (k.kulturminneDateringEksakt ? " · bygget " + k.kulturminneDateringEksakt : "");
      return artKort("km", k.navn || "Fredet bygning", null, fredet + (kmTekst(k) ? ". " + kmTekst(k) : ""), "#km:" + encodeURIComponent(id), "");
    }).join("");
  }
  function kmDekning(steder) {
    const el = document.getElementById("kmInfo");
    if (el && !kmStat) el.textContent = "";
    if (!el || !kmStat) return;
    const pl = steder.filter(s => s.type !== "adresse" && s.type !== "kulturminne" && s.type !== "wikipedia" && s.type !== "sti"), ad = steder.filter(s => s.type === "adresse");
    const mp = pl.filter(s => kmAv(s)).length, ma = ad.filter(s => kmAv(s)).length;
    const pst = (a, b) => b ? Math.round(a / b * 100) + " %" : "–";
    el.innerHTML = "Kulturminner: " + kmStat.hentet + " fredete bygg hentet · koblet: bygningsnr " + kmStat.bygningsnr + ", bygning " + kmStat.bygning + ", navn " + kmStat.navn +
      " · " + forkastLenke("km", kmStat.utenFeste) + " · " + pst(mp, pl.length) + " av steder, " + pst(ma, ad.length) + " av adresser";
  }

  // ---- TEST: vis forkastede (Wikipedia og kulturminner) ----
  function forkastDiag(p, plasser, adresser) {
    const ut = { lat: p.lat, lon: p.lon, fraMeg: minPos ? avstand(minPos, p) : null };
    let bp = null, bd = Infinity;
    for (const s of plasser) { if (!s.name || s.type === "wikipedia" || s.type === "kulturminne") continue; const d = avstand(s, p); if (d < bd) { bd = d; bp = s; } }
    if (bp) { ut.nSted = bp.name; ut.nStedType = bp.type; ut.nStedD = bd; }
    let ba = null, ad = Infinity;
    for (const a of adresser) { const d = avstand(a, p); if (d < ad) { ad = d; ba = a; } }
    if (ba) { ut.nAdr = ba.name.split(",")[0]; ut.nAdrD = ad; }
    let byd = Infinity;
    for (const b of byggListe) {
      const cx = Math.max(b.w, Math.min(b.e, p.lon)), cy = Math.max(b.s, Math.min(b.n, p.lat));
      const d = avstand(p, { lat: cy, lon: cx });
      if (d < byd) byd = d;
    }
    if (byd < Infinity) ut.nByggD = byd;
    return ut;
  }
  function forkastLenke(kilde, n) {
    if (!n) return "<b>0</b> frittstående";
    return '<a href="#" class="forkastLenke" data-kilde="' + kilde + '" style="color:#1a73e8;text-decoration:underline"><b style="color:#1a73e8">' + n + "</b> frittstående</a>";
  }
  const forkastPanel = document.createElement("div");
  forkastPanel.id = "forkastPanel";
  forkastPanel.hidden = true;
  forkastPanel.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;max-height:55vh;overflow:auto;z-index:9999;background:#fff;border-radius:10px;box-shadow:0 2px 12px rgba(0,0,0,.35);padding:10px 12px;font-size:13px;color:#202124";
  document.body.appendChild(forkastPanel);
  function forkastKart(liste, farge) {
    const data = { type: "FeatureCollection", features: liste.map((f, i) => ({ type: "Feature", geometry: { type: "Point", coordinates: [f.lon, f.lat] }, properties: { nr: String(i + 1) } })) };
    if (!kart.getSource("forkastet")) {
      kart.addSource("forkastet", { type: "geojson", data });
      kart.addLayer({ id: "forkastet-punkt", type: "circle", source: "forkastet", paint: { "circle-radius": 9, "circle-color": farge, "circle-opacity": 0.35, "circle-stroke-color": farge, "circle-stroke-width": 1.5, "circle-stroke-opacity": 0.7 } });
      kart.addLayer({ id: "forkastet-nr", type: "symbol", source: "forkastet", layout: { "text-field": ["get", "nr"], "text-font": ["Noto Sans Regular"], "text-size": 10, "text-allow-overlap": true, "text-ignore-placement": true }, paint: { "text-color": "#202124" } });
    } else {
      kart.getSource("forkastet").setData(data);
      kart.setPaintProperty("forkastet-punkt", "circle-color", farge);
      kart.setPaintProperty("forkastet-punkt", "circle-stroke-color", farge);
    }
  }
  function visForkastet(kilde) {
    const st = kilde === "km" ? kmStat : wikiStat;
    const liste = ((st && st.liste) || []).slice().sort((a, b) => (a.fraMeg || 0) - (b.fraMeg || 0));
    const farge = kilde === "km" ? "#8d5a2b" : "#5f6368";
    const m = x => x == null ? "–" : x + " m";
    const rad = (f, i) => {
      const linjer = [];
      if (f.nByggD != null) linjer.push("nærmeste bygning " + (f.nByggD === 0 ? "rett ved (bbox)" : m(f.nByggD)));
      if (f.nSted) linjer.push("nærmeste sted «" + esc(f.nSted) + "» (" + esc(kategoriAv(f.nStedType)) + ") " + m(f.nStedD));
      if (f.nAdr) linjer.push("nærmeste adresse " + esc(f.nAdr) + " " + m(f.nAdrD));
      if (kilde === "km") {
        linjer.push(f.inniBygg ? "ligger inni en OSM-bygning uten sted/adresse" : "ligger ikke inni noen OSM-bygning");
        if (f.bnr) linjer.push("bygningsnr " + esc(f.bnr) + " finnes ikke i OSM");
        if (f.dato) linjer.push("bygget " + esc(f.dato));
      } else {
        linjer.push(f.sprak + "wiki" + (f.q ? " · " + esc(f.q) : " · ingen Wikidata"));
        if (f.wdOsm) linjer.push("Wikidata OSM-id " + esc(f.wdOsm) + " ikke funnet blant stedene");
        if (f.wdAdr) linjer.push("Wikidata-adresse «" + esc(f.wdAdr) + "» ikke funnet");
      }
      return '<div class="forkastRad" data-i="' + i + '" style="padding:6px 0;border-top:1px solid #eee;cursor:pointer"><b>' + (i + 1) + ". " + esc(f.navn) + "</b> <span style=\"color:#5f6368\">" + m(f.fraMeg) + " fra deg</span><div style=\"color:#5f6368;font-size:12px\">" + linjer.join(" · ") + "</div></div>";
    };
    forkastPanel.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><b>' + (kilde === "km" ? "Kulturminner" : "Wikipedia-artikler") + " uten fast sted, vist som Kultur (" + liste.length + ')</b><button id="forkastLukk" style="border:0;background:#eee;border-radius:6px;padding:4px 10px;cursor:pointer">Lukk</button></div>' + liste.map(rad).join("");
    forkastPanel.hidden = false;
    forkastPanel._liste = liste;
    try { forkastKart(liste, farge); } catch (e) {}
  }
  document.addEventListener("click", e => {
    const a = e.target.closest(".forkastLenke");
    if (a) { e.preventDefault(); visForkastet(a.dataset.kilde); return; }
    if (e.target.id === "forkastLukk") {
      forkastPanel.hidden = true;
      if (kart.getSource("forkastet")) kart.getSource("forkastet").setData({ type: "FeatureCollection", features: [] });
      kartModus();
      return;
    }
    const rd = e.target.closest(".forkastRad");
    if (rd && forkastPanel._liste) { const f = forkastPanel._liste[+rd.dataset.i]; if (f) { if (!fri) settFri(true); kart.jumpTo({ center: [f.lon, f.lat], zoom: Math.max(kart.getZoom(), 17) }); } }
  });

  // ---- TEST: stier og turveier ----
  const STI_TYPE = { path: "Sti", track: "Traktorvei", footway: "Turvei" };
  function erSti(t) {
    if (!t.highway || !STI_TYPE[t.highway]) return false;
    if (t.access === "private" || t.access === "no" || t.foot === "no" || t.foot === "private") return false;
    const fast = /^(asphalt|paved|concrete|concrete:plates|paving_stones|sett|chipseal)$/.test(t.surface || "");
    const ufast = /^(gravel|fine_gravel|compacted|ground|dirt|earth|grass|unpaved|wood|woodchips|rock|pebblestone|sand|mud)$/.test(t.surface || "");
    if (t.highway === "track") return true;
    if (t.highway === "path") return !fast;
    if (t.highway === "footway") return ufast && !/^(sidewalk|crossing|access_aisle|traffic_island)$/.test(t.footway || "");
    return false;
  }
  function lagStier(doc, noder, lat, lon, meter, steder) {
    const pkt = [];
    const { dLat, dLon } = meterTilGrader(lat, meter);
    const inne = n => Math.abs(n.lat - lat) <= dLat && Math.abs(n.lon - lon) <= dLon;
    const veier = [];
    for (const el of doc.getElementsByTagName("way")) {
      const t = lesTags(el);
      if (!erSti(t)) continue;
      const ids = [];
      for (const barn of el.children) { if (barn.tagName !== "nd") continue; const id = barn.getAttribute("ref"); if (noder.has(id)) ids.push(id); }
      if (ids.length >= 2) veier.push({ t, ids, wid: el.getAttribute("id") });
    }
    // sammenhengende biter uten navn: union-find på felles noder
    const far = veier.map((_, i) => i);
    const rot = i => { while (far[i] !== i) { far[i] = far[far[i]]; i = far[i]; } return i; };
    const nodeVei = new Map();
    veier.forEach((v, i) => { if (v.t.name) return; for (const id of [v.ids[0], v.ids[v.ids.length - 1]].concat(v.ids)) { if (nodeVei.has(id)) far[rot(i)] = rot(nodeVei.get(id)); else nodeVei.set(id, i); } });
    const grupper = new Map();
    const navnVed = new Map(), ruterPaa = new Map();
    for (const el of doc.getElementsByTagName("way")) {
      const t = lesTags(el);
      if (!t.highway || !t.name) continue;
      for (const barn of el.children) if (barn.tagName === "nd") { const id = barn.getAttribute("ref"); if (!navnVed.has(id)) navnVed.set(id, new Set()); navnVed.get(id).add(t.name); }
    }
    for (const el of doc.getElementsByTagName("relation")) {
      const t = lesTags(el);
      if (t.type !== "route" || !/^(hiking|foot|walking|bicycle|mtb|horse|ski|running|fitness_trail)$/.test(t.route || "")) continue;
      const navn = t.name || t.ref || null;
      if (!navn) continue;
      for (const m of el.children) if (m.tagName === "member" && m.getAttribute("type") === "way") { const w = m.getAttribute("ref"); if (!ruterPaa.has(w)) ruterPaa.set(w, new Set()); ruterPaa.get(w).add(navn + (t.operator ? " (" + t.operator + ")" : "")); }
    }
    veier.forEach((v, i) => {
      const nokkel = v.t.name ? "n:" + navnNokkel(v.t.name) : "u:" + rot(i);
      let g = grupper.get(nokkel);
      if (!g) { g = { nokkel, navn: v.t.name || null, hw: new Map(), total: 0, inneLengde: 0, best: null, bestD: Infinity, underlag: new Set(), sac: new Map(), id: "w" + v.wid, nab: new Map() }; grupper.set(nokkel, g); }
      if (v.t.surface) g.underlag.add(v.t.surface);
      (g.veiTags = g.veiTags || []).push(v.t);
      for (const rn of ruterPaa.get(v.wid) || []) (g.ruter = g.ruter || new Set()).add(rn);
      for (let k = 1; k < v.ids.length; k++) {
        const ia = v.ids[k - 1], ib = v.ids[k], a = noder.get(ia), b = noder.get(ib);
        const len = avstandPresis(a, b);
        g.total += len;
        g.hw.set(v.t.highway, (g.hw.get(v.t.highway) || 0) + len);
        if (v.t.sac_scale) g.sac.set(v.t.sac_scale, (g.sac.get(v.t.sac_scale) || 0) + len);
        if (!g.nab.has(ia)) g.nab.set(ia, []); if (!g.nab.has(ib)) g.nab.set(ib, []);
        g.nab.get(ia).push([ib, len]); g.nab.get(ib).push([ia, len]);
        if (!inne(a) && !inne(b)) continue;
        g.inneLengde += len;
        const deler = Math.max(1, Math.ceil(len / 20));
        for (let q = 0; q < deler; q++) { const f = (q + 0.5) / deler; pkt.push({ lat: a.lat + (b.lat - a.lat) * f, lon: a.lon + (b.lon - a.lon) * f, m: len / deler, navn: v.t.name || null }); }
        for (const n of [a, b]) { const d = avstand({ lat, lon }, n); if (d < g.bestD && inne(n)) { g.bestD = d; g.best = n; } }
      }
    });
    // hovedlinje: lengste vei gjennom nettet av biter (to runder med Dijkstra)
    const lengst = (nab, fra) => {
      const dist = new Map([[fra, 0]]), forrige = new Map(), ferdig = new Set();
      let kø = [fra];
      while (kø.length) {
        let bi = 0; for (let i = 1; i < kø.length; i++) if (dist.get(kø[i]) < dist.get(kø[bi])) bi = i;
        const u = kø.splice(bi, 1)[0];
        if (ferdig.has(u)) continue; ferdig.add(u);
        for (const [w, l] of nab.get(u) || []) { const nd = dist.get(u) + l; if (!dist.has(w) || nd < dist.get(w)) { dist.set(w, nd); forrige.set(w, u); kø.push(w); } }
      }
      let lang = fra; for (const [k, d] of dist) if (d > dist.get(lang)) lang = k;
      return { lang, d: dist.get(lang), forrige };
    };
    for (const g of grupper.values()) {
      if (!g.best || g.inneLengde < (g.navn ? 1 : 40)) continue;
      const hw = [...g.hw].sort((a, b) => b[1] - a[1])[0][0];
      const a = lengst(g.nab, g.nab.keys().next().value);
      const b = lengst(g.nab, a.lang);
      const linje = [];
      for (let u = b.lang; u !== undefined; u = b.forrige.get(u)) { const n = noder.get(u); linje.push([n.lon, n.lat]); if (u === a.lang) break; }
      const sac = [...g.sac].sort((x, y) => y[1] - x[1])[0];
      const ender = [b.lang, a.lang].map(id => [...(navnVed.get(id) || [])].filter(n => !g.navn || navnNokkel(n) !== navnNokkel(g.navn))[0] || null);
      const vt = g.veiTags || [];
      const forste = k => { for (const t of vt) if (t[k]) return t[k]; return ""; };
      const endret = vt.map(t => t["@endret"] || "").sort().pop() || "";
      steder.push({ name: g.navn || STI_TYPE[hw], type: "sti", lat: g.best.lat, lon: g.best.lon, oid: g.id,
        tags: { "@gruppe": g.nokkel, "@lengde": Math.round(g.total), "@hoved": Math.round(b.d), "@linje": linje, "@stitype": STI_TYPE[hw], "@underlag": [...g.underlag].join(";"), "@sac": sac ? sac[0] : "",
          "@fra": ender[0] || "", "@til": ender[1] || "", "@osmc": forste("osmc:symbol"), "@merket": forste("marked_trail"), "@synlig": forste("trail_visibility"),
          "@lit": vt.some(t => t.lit === "yes") ? "yes" : forste("lit"), "@sykkel": forste("bicycle"), "@hest": forste("horse"), "@ruter": [...(g.ruter || [])].join(";"), "@endret": endret } });
    }

  }
  const SAC = { hiking: ["Enkel", "T1"], mountain_hiking: ["Middels", "T2"], demanding_mountain_hiking: ["Krevende", "T3"], alpine_hiking: ["Alpin", "T4"], demanding_alpine_hiking: ["Krevende alpin", "T5"], difficult_alpine_hiking: ["Svært krevende alpin", "T6"] };
  function stiGrad(s) {
    const t = s.tags || {};
    return SAC[t["@sac"]] ? SAC[t["@sac"]][0] + " (" + SAC[t["@sac"]][1] + ", fra OSM)" : null;
  }

  const SYNLIG = { excellent: "Utmerket", good: "God", intermediate: "Middels", bad: "Dårlig", horrible: "Svært dårlig", no: "Ingen synlig sti" };
  const TILLAT = { yes: "Tillatt", designated: "Tillatt (skiltet)", permissive: "Tillatt", no: "Ikke tillatt", dismount: "Må leies", private: "Privat" };
  function stiKortFelt(s) {
    const t = s.tags || {}, f = [];
    if (t["@hoved"]) f.push(["Lengde", avstTekst(Math.round(t["@hoved"] / 10) * 10) + (t["@lengde"] > t["@hoved"] * 1.2 ? " (" + avstTekst(Math.round(t["@lengde"] / 10) * 10) + " med sidegreiner)" : ""), ""]);
    const fra = t["@fra"], til = t["@til"];
    if (fra && til && fra !== til) f.push(["Kobler sammen", fra + " og " + til, ""]);
    else if (fra || til) f.push(["Starter ved", fra || til, ""]);
    if (t["@ruter"]) f.push(["Del av turrute", t["@ruter"].split(";").join(", "), ""]);
    if (t["@osmc"] || t["@merket"] === "yes") f.push(["Merking", "Merket sti", ""]);
    else if (t["@merket"] === "no") f.push(["Merking", "Umerket", ""]);
    if (SYNLIG[t["@synlig"]]) f.push(["Synlighet", SYNLIG[t["@synlig"]], ""]);
    if (t["@lit"] === "yes") f.push(["Belysning", "Ja", ""]); else if (t["@lit"] === "no") f.push(["Belysning", "Nei", ""]);
    if (TILLAT[t["@sykkel"]]) f.push(["Sykkel", TILLAT[t["@sykkel"]], ""]);
    if (TILLAT[t["@hest"]]) f.push(["Hest", TILLAT[t["@hest"]], ""]);
    const ed = datoTekst(t["@endret"]);
    if (ed) f.push(["Sist endret i kartet", ed, "diskret"]);
    return f;
  }
  function stiFelt(s) {
    const t = s.tags || {}, f = [];
    f.push(["Type", t["@stitype"] || "Sti", ""]);
    if (t["@hoved"]) f.push(["Lengde", avstTekst(Math.round(t["@hoved"] / 10) * 10) + (t["@lengde"] > t["@hoved"] * 1.2 ? " (" + avstTekst(Math.round(t["@lengde"] / 10) * 10) + " med sidegreiner)" : ""), ""]);
    if (SAC[t["@sac"]]) f.push(["Vanskelighetsgrad", stiGrad(s, null), ""]);
    if (t["@underlag"]) f.push(["Underlag", smaaEtter(t["@underlag"].split(";").map(x => (OSM_ORD.surface && OSM_ORD.surface[x]) || x.replace(/_/g, " "))), ""]);
    return f;
  }
  i18nFraNokler(TYPE_NAVN, OSM_ORD, INFO_TYPE, TAVLE_TYPE, BANE, PARK_TYPE, PARK_ADG, KUNST_TYPE, MINNE_TYPE, LE_TYPE, STATIV, BETALING, KOST, RESIRK, SALG, KJOKKEN, SJEKK_FELT, UNDERLAG_ORD, STED_TYPE, NOKKEL_KAT, PREFIKS_KAT, STI_TYPE, SYNLIG, TILLAT);
  i18nKat(HOVED); i18nRe();
  i18nObserver();
  // ---- Lese nedover: rutenett (husnumre, stier, kategorier) fylles kolonne for kolonne, ikke rad for rad.
  // Kortene som åpnes under et valg (info, rute, avganger) legges inn som hel rad rett under raden til det valgte.
  const NED_GRID = ".under, .samlere", NED_FULL = ".infoBoks, .ruteBoks, .avgangBoks, .samlere > .under";
  // ytelse: signaturen sjekkes før noe måles, og bredden kommer fra ResizeObserver når den finnes, så det ikke tvinges fram
  // en ny utregning av siden for hvert rutenett når ingenting er endret.
  function ordneNedover(g, maltBredde) {
    const barn = [...g.children];
    const nullstill = () => barn.forEach(x => { x.style.gridRow = ""; if (!x.matches(NED_FULL)) x.style.gridColumn = ""; });
    // ingen ny utregning når ingenting som betyr noe er endret (samme elementer, samme valgte, bredden endret under 20 px):
    // hindrer at plasseringen og rullefeltet går i ring (bredde ↔ kolonner ↔ høyde ↔ rullefelt), som kan låse appen med lange lister
    // plassen til det valgte og til kortet er med i signaturen: ellers ble bytte fra ett valgt element til et annet ikke oppdaget
    const sig = barn.length + "|" + barn.map((x, i) => (x.classList.contains("valgt") ? i + "v" : "") + (x.matches(NED_FULL) ? i + "f" : "")).join("");
    if (g._ordSig === sig && (maltBredde == null || Math.abs((g._ordB || 0) - maltBredde) < 20)) return;
    if (getComputedStyle(g).display !== "grid") return;
    const bredde = maltBredde != null ? maltBredde : g.clientWidth;
    g._ordSig = sig; g._ordB = bredde;
    // gamle plasseringer fjernes FØR antall kolonner måles: ellers teller de med som ekstra (implisitte) kolonner,
    // og en tredje kolonne blir hengende igjen når kortet blir smalere (flisene havner utenfor kortet)
    nullstill();
    const cols = getComputedStyle(g).gridTemplateColumns.split(" ").filter(Boolean).length;
    // valgt element med åpent kort under: får egen hel rad rett over kortet, så de blir ett kort
    const hoder = new Set(barn.filter(x => !x.matches(NED_FULL) && x.classList.contains("valgt") && x.nextElementSibling && x.nextElementSibling.matches(NED_FULL)));
    const hel = x => x.matches(NED_FULL) || hoder.has(x);
    const items = barn.filter(x => !hel(x));
    if (cols <= 1 || items.length <= 1) { nullstill(); if (cols > 1) hoder.forEach(x => { x.style.gridColumn = "1 / -1"; }); return; }
    const rader = Math.ceil(items.length / cols);
    const pos = new Map();
    items.forEach((x, i) => pos.set(x, { r: i % rader, c: Math.floor(i / rader) }));
    // hel-rad-kort: under raden til elementet foran (eller øverst)
    const bokser = barn.filter(hel).map(b => {
      let p = b.previousElementSibling;
      while (p && hel(p)) p = p.previousElementSibling;
      return { b, r: p && pos.has(p) ? pos.get(p).r : -1 };
    });
    const foran = r => bokser.filter(x => x.r < r).length;
    items.forEach(x => { const { r, c } = pos.get(x); x.style.gridRow = String(r + foran(r) + 1); x.style.gridColumn = String(c + 1); });
    const sett = new Map();
    for (const x of bokser) { const j = sett.get(x.r) || 0; sett.set(x.r, j + 1); x.b.style.gridRow = String(x.r + foran(x.r) + 2 + j); if (hoder.has(x.b)) x.b.style.gridColumn = "1 / -1"; /* r = -1 (først i lista): rad 1, 2 … – ikke 0, som er ugyldig og sendte kortet øverst og raden bakerst */ if (hoder.has(x.b)) x.b.style.gridColumn = "1 / -1"; }
  }
  const nedRO = new ResizeObserver(es => es.forEach(e => { if (e.contentRect.width) ordneNedover(e.target, e.contentRect.width); }));
  const nedSett = new WeakSet();
  function nedFinn(rot) {
    if (rot.nodeType !== 1 || rot.closest("#kart")) return;
    const gs = rot.matches(NED_GRID) ? [rot] : [];
    rot.querySelectorAll(NED_GRID).forEach(g => gs.push(g));
    for (const g of gs) { if (!nedSett.has(g)) { nedSett.add(g); nedRO.observe(g); } ordneNedover(g); }
  }
  new MutationObserver(ms => {
    const berort = new Set();
    for (const m of ms) {
      if (m.target.nodeType === 1 && m.target.matches(NED_GRID)) berort.add(m.target);
      m.addedNodes.forEach(nedFinn);
    }
    berort.forEach(ordneNedover);
  }).observe(document.body, { childList: true, subtree: true });
  nedFinn(document.body);

  // ===== TERRENGRUTE (skuff 2 på kartets høyre kant): rute fra din posisjon til et punkt du trykker på i kartet, eller et sted du velger fra lista
  // over det nærmeste med navn på kartet. Utregning: ruta ut fra høydedataene alene (A* på et rutenett, stier og veier ses bort fra), med
  // gangtid og tillegg for bratthet og sidehelling; terreng over 25° og det du velger å unngå er sperret (tillates bare som siste utvei).
  // Kortet viser lengde, tid, stigning og fall, varsel over 20°, og grafene Høyde og Helling. Høydedata: Terrarium-fliser (AWS, åpne).
  // Kortet har fast lysegrå farge. =====
  var ruteVelger = false;
  // funksjonskort (terrengrute, hotspots): står rett under menylinjen og over overskriften («På kartet»), i kortet der menylinjen er;
  // finnes ikke et slikt kort, øverst over lista. Inne i overskriften står det foran overskriftens egen tittel (ikon/tekst), så kortet aldri
  // deler opp innholdet under (som «Turer»). Bare ett funksjonskort er åpent om gangen (ellers ville de flyttet hverandre i det uendelige).
  function funkKort(panel) {
    panel.classList.add("funkKort");
    const liste = document.getElementById("liste");
    liste.before(panel);
    const plasser = () => {
      if (panel.hidden) return;
      const sb = document.getElementById("sokBar"), h2 = sb && sb.closest("#liste h2, #sokFlate h2");
      if (h2) { const tittel = h2.querySelector(":scope > :is(.sekIkon, .sekTekst, .hHode, .hTekst)"); if (panel.parentElement !== h2 || (tittel && panel.nextElementSibling !== tittel)) h2.insertBefore(panel, tittel || null); }
      else if (panel.nextElementSibling !== liste) liste.before(panel);
    };
    let vent = 0;
    new MutationObserver(() => { if (!panel.hidden && !vent) vent = requestAnimationFrame(() => { vent = 0; plasser(); }); }).observe(document.getElementById("kort"), { childList: true, subtree: true });
    return plasser;
  }
  (function () {
    const panel = document.createElement("div"); panel.id = "terrengRute"; panel.hidden = true;
    const plasser = funkKort(panel);
    let til = "punkt";
    // brukerens valg: hva ruta skal unngå
    const UNNGA = [["vann", "Vann"], ["myr", "Myr"], ["ur", "Ur og berg"], ["bre", "Bre"], ["skog", "Skog"], ["dyrket", "Dyrket mark"], ["bygg", "Bygninger"]];
    const valg = { unnga: ["vann", "myr"] };
    try { const v = JSON.parse(localStorage.getItem("rundt-meg-terrengrute") || "{}"); if (Array.isArray(v.unnga)) valg.unnga = v.unnga; } catch (e) {}
    try { if (JSON.parse(localStorage.getItem("rundt-meg-terrengrute") || "{}").til === "naer") til = "naer"; } catch (e) {}
    // «Sted»: alt med navn som er tegnet på kartet (appens steder og kartets egne navn), sortert etter avstand fra deg
    let naere = [], naerVis = 5, naerValgt = null;
    const KART_TYPE = { mountain_peak: "Fjelltopp", water_name: "Vann", place: "Stedsnavn", transportation_name: "Vei", poi: "Sted", park: "Park", aerodrome_label: "Flyplass" };
    // ikonet i lista: appens egne steder bruker kategoriens ikon (som i lista), kartets egne navn et ikon for typen
    const KART_IKON = { mountain_peak: "Fjelltopp", water_name: "Vann", place: "Stedsnavn", transportation_name: "Vei", park: "Park", aerodrome_label: "Flyplass" };
    const finnNaere = () => {
      naere = []; naerVis = 5; naerValgt = null;
      if (!minPos) return;
      const sett = new Map(), pool = (typeof stederNaa !== "undefined" ? stederNaa : []).concat(typeof listeData !== "undefined" ? listeData : []);
      let f = [];
      try { f = kart.queryRenderedFeatures(); } catch (e) {}
      for (const x of f) {
        if (!x.geometry || (x.source && /^(meg|mini-meg|utsnitt|utsnitt-meg|terrengrute|boks|fotspor|tur|rute|rute-nr|hoyde|valgt-bygg)$/.test(x.source))) continue;
        let navn = "", type = "", ikon = "Annet", lat, lon;
        const pr = x.properties || {};
        if (pr.pid != null) { const st = pool.find(q => q.id === pr.pid); if (!st) continue; navn = visningsnavn(st); type = st.type === "adresse" ? "Adresse" : kategoriAv(st.type); ikon = type; lat = st.lat; lon = st.lon; }
        else {
          navn = pr["name:nb"] || pr["name:no"] || pr.name || ""; if (!navn) continue;
          ikon = KART_IKON[x.sourceLayer] || "Annet";
          type = (KART_TYPE[x.sourceLayer] || "Kart") + (x.sourceLayer === "mountain_peak" && pr.ele ? " · " + Math.round(pr.ele) + " moh." : "");
          // linjer og flater: punktet nærmest deg
          let best = null, bm = Infinity;
          const sjekk = c => { const d = avstand(minPos, { lat: c[1], lon: c[0] }); if (d < bm) { bm = d; best = c; } };
          const gaa = c => typeof c[0] === "number" ? sjekk(c) : c.forEach(gaa);
          gaa(x.geometry.coordinates); if (!best) continue; lon = best[0]; lat = best[1];
        }
        const m = avstand(minPos, { lat, lon }), nokkel = navn.toLowerCase() + "|" + type;
        const før = sett.get(nokkel); if (!før || m < før.m) sett.set(nokkel, { navn, type, ikon, lat, lon, m });
      }
      naere = [...sett.values()].sort((a, b) => a.m - b.m);
    };
    const lagre = () => { try { localStorage.setItem("rundt-meg-terrengrute", JSON.stringify({ til, unnga: valg.unnga })); } catch (e) {} };
    let punkter = [], resultat = null, feil = "", jobb = 0, regner = false;
    // grafen som vises: «hoyde» (høyde, rød opp / blå ned) eller «side» (helling til siden); ruta på kartet følger grafen
    let profVis = "hoyde", unngaApen = false;
    const chip = (v, tekst, paa) => '<button type="button" class="trChip' + (paa ? " paa" : "") + '" data-v="' + v + '">' + tekst + '</button>';
    const IKON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20l6 -11l4 6l3 -4l5 9z"/></svg>';
    const km = m => m >= 1000 ? (m / 1000).toFixed(1).replace(".", ",") + " km" : Math.round(m) + " m";
    const varighet = min => { const m = Math.max(1, Math.round(min)); return m < 60 ? m + " min" : Math.floor(m / 60) + " t" + (m % 60 ? " " + (m % 60) + " min" : ""); };
    const grader = st => Math.round(Math.atan(st) * 180 / Math.PI);
    // tallene: lengde · tid · ↑ stigning ↓ fall; en kort rød merkelapp når noe er brattere enn 20°
    const svarLinje = r => '<div class="trTall"><b>' + km(r.m) + "</b> " + varighet(r.min) +
      (Math.round(r.opp) || Math.round(r.ned) ? ' · ↑ ' + Math.round(r.opp) + " m ↓ " + Math.round(r.ned) + " m" : "") + "</div>" +
      (r.over20m ? '<div><span class="trMerke">' + km(r.over20m) + " brattere enn 20°</span></div>" : "");
    // ---- farger etter hvor bratt terrenget er der du går (samme i begge grafene og på kartet): under 10° grønn, 10–20° gul, over 20° rød
    const KL_FARGE = { lav: "#639922", mid: "#EF9F27", hoy: "#E24B4A" };
    const klasse = g => g > 20 ? "hoy" : g >= 10 ? "mid" : "lav";
    // sammenhengende stykker med samme klasse: [fra, til, klasse] (indekser i profilen; nabostykker deler endepunkt)
    const stykker = r => { const v = r.helling || [], ut = []; for (let a = 0; a < v.length - 1;) { const k = klasse(v[a] || 0); let b = a + 1; while (b < v.length - 1 && klasse(v[b] || 0) === k) b++; ut.push([a, b, k]); a = b; } return ut; };
    // grafene: Høyde – høydeprofilen som flate (ingen strek), farget etter hellingen; Helling – hellingen i grader som flate i de samme fargene,
    // med stiplede streker ved 10° og 20°
    const B = 300, H = 96;
    const graf = r => {
      const P = r.prof, S = P[P.length - 1].s || 1, X = s => (s / S * B).toFixed(1), del = stykker(r);
      let svg = "", ekstra = "", tekst = "";
      const flate = (a, b, Y, k) => { let d = "M" + X(P[a].s) + " " + H; for (let q = a; q <= b; q++) d += " L" + X(P[q].s) + " " + Y(q); return '<path fill="' + KL_FARGE[k] + '" d="' + d + " L" + X(P[b].s) + " " + H + 'Z"/>'; };
      if (profVis === "side") {
        const v = r.helling || [], maks = Math.max(25, ...v), Y = q => (H - Math.min(maks, v[q] || 0) / maks * (H - 6)).toFixed(1), Yg = g => (H - g / maks * (H - 6)).toFixed(1);
        for (const [a, b, k] of del) svg += flate(a, b, Y, k);
        for (const g of [10, 20]) { svg += '<line class="trStrek" x1="0" x2="' + B + '" y1="' + Yg(g) + '" y2="' + Yg(g) + '"/>'; ekstra += '<span class="trStrekT" style="top:' + (Yg(g) / H * 100).toFixed(1) + '%">' + g + "°</span>"; }
        const bratt = Math.round(Math.max(0, ...v));
        tekst = "Terrenget: brattest " + bratt + "°" + (r.over20m ? " · " + km(r.over20m) + " over 20°" : "");
      } else {
        const hs = P.map(x => x.h).filter(h => h === h); if (!hs.length) return "";
        const lo = Math.min(...hs), hi = Math.max(...hs), sp = Math.max(1, hi - lo), Y = q => (H - 2 - (P[q].h - lo) / sp * (H - 8)).toFixed(1);
        for (const [a, b, k] of del) svg += flate(a, b, Y, k);
        const bo = r.brattOpp ? grader(r.brattOpp.st) : 0, bn = r.brattNed ? grader(r.brattNed.st) : 0;
        tekst = (bo || bn ? "Brattest stigning " + (bo >= bn ? bo + "° opp" : bn + "° ned") + " · " : "") + Math.round(lo) + "–" + Math.round(hi) + " moh.";
      }
      const faner = '<div class="trFaner">' + [["hoyde", "Høyde"], ["side", "Helling"]].map(([k, t]) => '<button type="button" class="trFane' + (profVis === k ? " paa" : "") + '" data-prof="' + k + '">' + t + "</button>").join("") + "</div>";
      const forkl = '<div class="trFarger"><span><i style="background:' + KL_FARGE.lav + '"></i>under 10°</span><span><i style="background:' + KL_FARGE.mid + '"></i>10–20°</span><span><i style="background:' + KL_FARGE.hoy + '"></i>over 20°</span></div>';
      return faner + '<div class="trGraf"><svg class="trProfil" viewBox="0 0 ' + B + " " + H + '" preserveAspectRatio="none" aria-hidden="true">' + svg + "</svg>" + ekstra + "</div>" + '<div class="trForkl">' + tekst + "</div>" + forkl;
    };
    const tegnPanel = () => {
      let info = "";
      if (feil) info = '<div class="trFeil">' + esc(feil) + '</div>';
      else if (regner) info = '<div class="trHint">Regner ut ruta …</div>';
      else if (resultat) info = svarLinje(resultat) + (resultat.nod ? '<div class="trNod">Fant ingen rute under 25° utenom det du vil unngå, så denne går gjennom bratt terreng eller noe du ville unngå.</div>' : "") + graf(resultat);
      let liste = "";
      if (til === "naer") {
        liste = !minPos ? '<div class="trHint">Din posisjon er ikke kjent ennå.</div>' : !naere.length ? '<div class="trHint">Fant ingenting med navn på kartet.</div>' :
          '<div class="trHint">Velg hvor du vil gå:</div><div class="trNaer">' + naere.slice(0, naerVis).map((o, i) => '<button type="button" class="trObj' + (naerValgt === i ? " paa" : "") + '" data-i="' + i + '"><span class="merke">' + ikonHtml(o.ikon, 28) + '</span><span class="trObjN"><span>' + esc(o.navn) + "</span><small>" + esc(o.type) + '</small></span><span class="trObjM">' + km(o.m) + "</span></button>").join("") +
          (naere.length > naerVis ? '<button type="button" class="trFlere">Vis flere</button>' : "") + "</div>";
      }
      // Unngå: én linje med det som er valgt; «Endre» viser valgene
      const valgte = UNNGA.filter(([k]) => valg.unnga.includes(k)).map(([, n]) => n);
      const unnga = '<div class="trRad"><span class="trT">Unngå</span><span class="trUnngaTekst">' + (valgte.length ? esc(valgte.join(", ").toLowerCase().replace(/^./, c => c.toUpperCase())) : "Ingenting") +
        ' <button type="button" class="trEndre">' + (unngaApen ? "Ferdig" : "Endre") + "</button></span></div>" +
        (unngaApen ? '<div class="trUnnga">' + UNNGA.map(([k, n]) => '<button type="button" class="trU' + (valg.unnga.includes(k) ? " paa" : "") + '" data-unnga="' + k + '">' + n + "</button>").join("") + "</div>" : "");
      panel.innerHTML = '<div class="trHode"><span class="trIk">' + IKON + '</span><b>Terrengrute</b></div>' + info +
        '<div class="trRad"><span class="trT">Mål</span><span class="trSeg">' + chip("punkt", "Kart", til === "punkt") + chip("naer", "Sted", til === "naer") + "</span></div>" + unnga + liste;
    };
    // ---- kartlag: én heltrukken strek med hvit kant, farget etter hellingen (samme farger som grafene); start blått punkt, mål mørkt punkt
    const tom = { type: "FeatureCollection", features: [] };
    const sikreLag = () => {
      if (kart.getSource("terrengrute")) return;
      kart.addSource("terrengrute", { type: "geojson", data: tom });
      const linje = ["==", ["geometry-type"], "LineString"], rund = { "line-cap": "round", "line-join": "round" };
      kart.addLayer({ id: "terrengrute-kant", type: "line", source: "terrengrute", filter: linje, layout: rund, paint: { "line-color": "#ffffff", "line-width": 5 } });
      kart.addLayer({ id: "terrengrute-linje", type: "line", source: "terrengrute", filter: linje, layout: rund, paint: { "line-color": ["match", ["get", "kl"], "hoy", KL_FARGE.hoy, "mid", KL_FARGE.mid, KL_FARGE.lav], "line-width": 3 } });
      kart.addLayer({ id: "terrengrute-punkt", type: "circle", source: "terrengrute", filter: ["==", ["geometry-type"], "Point"], paint: { "circle-radius": ["case", ["==", ["get", "start"], true], 7, 8], "circle-color": ["case", ["==", ["get", "start"], true], "#1a73e8", "#2c2c2c"], "circle-stroke-color": "#fff", "circle-stroke-width": 3 } });
    };
    const tegnKart = () => {
      if (!kart.isStyleLoaded() && !kart.getSource("terrengrute")) { kart.once("idle", tegnKart); return; }
      sikreLag();
      const f = [], r = resultat;
      if (r) for (const x of r.fargeBiter) if (x.linje.length > 1) f.push({ type: "Feature", properties: { kl: x.k }, geometry: { type: "LineString", coordinates: x.linje } });
      punkter.forEach((p, i) => { if (p) f.push({ type: "Feature", properties: { start: i === 0 }, geometry: { type: "Point", coordinates: [p.lon, p.lat] } }); });
      kart.getSource("terrengrute").setData({ type: "FeatureCollection", features: f });
    };
    const lukk = () => { document.body.classList.remove("terrengModus"); panel.hidden = true; ruteVelger = false; punkter = []; resultat = null; feil = ""; regner = false; jobb++; if (kart.getSource("terrengrute")) tegnKart(); kartModus(); };
    window.lukkTerrengRute = () => { if (!panel.hidden) lukk(); };
    window.apneTerrengRute = () => { if (window.lukkHotspots) window.lukkHotspots(); if (window.lukkUtenNett) window.lukkUtenNett(); document.body.classList.add("terrengModus"); panel.hidden = false; ruteVelger = true; feil = ""; if (til === "naer") finnNaere(); tegnPanel(); plasser(); window.scrollTo(0, 0); };
    panel.addEventListener("click", e => {
      const pv = e.target.closest("[data-prof]"); if (pv) { profVis = pv.dataset.prof; tegnPanel(); tegnKart(); return; }
      if (e.target.closest(".trEndre")) { unngaApen = !unngaApen; tegnPanel(); return; }
      // nytt unngå-valg: ruta regnes ut på nytt
      const vb = e.target.closest("[data-unnga]");
      if (vb) { const k = vb.dataset.unnga; valg.unnga = valg.unnga.includes(k) ? valg.unnga.filter(x => x !== k) : valg.unnga.concat(k); lagre(); tegnPanel(); if (punkter[0] && punkter[1]) beregn(); return; }
      if (e.target.closest(".trFlere")) { naerVis += 5; tegnPanel(); return; }
      const o = e.target.closest(".trObj");
      if (o) {
        const x = naere[+o.dataset.i]; if (!x || !minPos) return;
        naerValgt = +o.dataset.i; punkter = [{ lat: minPos.lat, lon: minPos.lon }, { lat: x.lat, lon: x.lon }];
        tegnKart(); beregn(); return;
      }
      const b = e.target.closest(".trChip[data-v]"); if (!b || til === b.dataset.v) return;
      til = b.dataset.v; punkter = []; resultat = null; feil = ""; jobb++; regner = false;
      if (til === "naer") finnNaere();
      lagre(); tegnPanel(); tegnKart();
    });
    // krysset i søkefeltet avslutter terrengruta (standard avslutning for en funksjon), når det ikke er tekst å tømme eller meny å lukke
    document.addEventListener("click", e => {
      if (panel.hidden || !e.target.closest || !e.target.closest("#sokLukk") || document.body.classList.contains("menyApen")) return;
      const inp = document.getElementById("sok"); if (inp && inp.value) return;
      e.preventDefault(); e.stopImmediatePropagation(); lukk();
    }, true);
    // ---- trykk i kartet: ruta går fra din posisjon til punktet (ikonenes vanlige trykk er slått av så lenge kortet er åpent)
    kart.on("click", e => {
      if (!ruteVelger || til !== "punkt") return;
      if (!minPos) { feil = "Din posisjon er ikke kjent ennå."; tegnPanel(); return; }
      punkter = [{ lat: minPos.lat, lon: minPos.lon }, { lat: e.lngLat.lat, lon: e.lngLat.lng }];
      tegnKart(); beregn();
    });
    // ---- høyder fra Terrarium-flisene (AWS, åpne) for en liste punkter [lon, lat]: høyeste zoom (maks 14) med høyst 16 fliser, høyden mellom pikslene
    const lon2x = (lon, z) => (lon + 180) / 360 * 256 * Math.pow(2, z);
    const lat2y = (lat, z) => { const s = Math.sin(lat * Math.PI / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * 256 * Math.pow(2, z); };
    const hentBilde = url => new Promise(ok => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => ok(im); im.onerror = () => ok(null); im.src = url; });
    // høydeoppslag brukes også av kameravisningen (lappene stables etter høyde)
    window.hoyderFor = pts => hoyder(pts);
    async function hoyder(pts) {
      const lons = pts.map(p => p[0]), lats = pts.map(p => p[1]);
      let z = 14, tx0, ty0, tx1, ty1;
      const ramme = () => { tx0 = Math.floor(lon2x(Math.min(...lons), z) / 256); tx1 = Math.floor(lon2x(Math.max(...lons), z) / 256); ty0 = Math.floor(lat2y(Math.max(...lats), z) / 256); ty1 = Math.floor(lat2y(Math.min(...lats), z) / 256); };
      ramme(); while (z > 8 && (tx1 - tx0 + 1) * (ty1 - ty0 + 1) > 16) { z--; ramme(); }
      const W = (tx1 - tx0 + 1) * 256, H = (ty1 - ty0 + 1) * 256, c = document.createElement("canvas"); c.width = W; c.height = H;
      const g = c.getContext("2d", { willReadFrequently: true }), jobber = [];
      for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++)
        jobber.push(hentBilde("https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" + z + "/" + tx + "/" + ty + ".png").then(im => { if (im) g.drawImage(im, (tx - tx0) * 256, (ty - ty0) * 256); }));
      await Promise.all(jobber);
      const d = g.getImageData(0, 0, W, H).data;
      const h = (x, y) => { const j = (y * W + x) * 4; return d[j + 3] ? d[j] * 256 + d[j + 1] + d[j + 2] / 256 - 32768 : NaN; };
      return pts.map(([lo, la]) => {
        const fx = Math.max(0, Math.min(W - 1.001, lon2x(lo, z) - tx0 * 256 - 0.5)), fy = Math.max(0, Math.min(H - 1.001, lat2y(la, z) - ty0 * 256 - 0.5));
        const x = Math.floor(fx), y = Math.floor(fy), u = fx - x, v = fy - y;
        return (h(x, y) * (1 - u) + h(x + 1, y) * u) * (1 - v) + (h(x, y + 1) * (1 - u) + h(x + 1, y + 1) * u) * v;
      });
    }
    // ---- ruta ut fra høydekurvene alene (stier, veier, vann og annet ses bort fra): A* på et rutenett av høydedata.
    // Kostnad = gangtid etter Toblers gangfunksjon (raskest på svakt nedover, mye tregere i bratt terreng), så ruta tar slake omveier
    // og sikk-sakk der det lønner seg. 16 retninger per celle (også «springerhopp»), så ruta ikke låses til 45°-vinkler.
    const x2lon = (x, z) => x / (256 * Math.pow(2, z)) * 360 - 180;
    const y2lat = (y, z) => { const n = Math.PI - 2 * Math.PI * y / (256 * Math.pow(2, z)); return 180 / Math.PI * Math.atan(Math.sinh(n)); };
    function mvt(buf) {
      const u = new Uint8Array(buf); let pos = 0;
      const varint = () => { let r = 0, s = 0, b; do { b = u[pos++]; r += (b & 0x7f) * Math.pow(2, s); s += 7; } while (b & 0x80); return r; };
      const hopp = t => { if (t === 0) varint(); else if (t === 1) pos += 8; else if (t === 2) { const l = varint(); pos += l; } else if (t === 5) pos += 4; };
      const lag = {};
      while (pos < u.length) {
        const tag = varint(), f = tag >> 3, t = tag & 7;
        if (f !== 3 || t !== 2) { hopp(t); continue; }
        const slutt = varint() + pos;
        let navn = "", ext = 4096; const nokler = [], verdier = [], feat = [];
        while (pos < slutt) {
          const tg = varint(), ff = tg >> 3, tt = tg & 7;
          if (ff === 1 && tt === 2) { const l = varint(); navn = new TextDecoder().decode(u.subarray(pos, pos + l)); pos += l; }
          else if (ff === 3 && tt === 2) { const l = varint(); nokler.push(new TextDecoder().decode(u.subarray(pos, pos + l))); pos += l; }
          else if (ff === 4 && tt === 2) {
            const e = varint() + pos; let v = null;
            while (pos < e) { const vt = varint(), vf = vt >> 3, vty = vt & 7; if (vf === 1 && vty === 2) { const l = varint(); v = new TextDecoder().decode(u.subarray(pos, pos + l)); pos += l; } else hopp(vty); }
            verdier.push(v);
          }
          else if (ff === 5 && tt === 0) ext = varint();
          else if (ff === 2 && tt === 2) {
            const e = varint() + pos; let type = 0, tags = [], geo = [];
            while (pos < e) {
              const ft = varint(), fff = ft >> 3, fty = ft & 7;
              if (fff === 2 && fty === 2) { const e2 = varint() + pos; while (pos < e2) tags.push(varint()); }
              else if (fff === 3 && fty === 0) type = varint();
              else if (fff === 4 && fty === 2) { const e2 = varint() + pos; while (pos < e2) geo.push(varint()); }
              else hopp(fty);
            }
            feat.push({ type, tags, geo });
          }
          else hopp(tt);
        }
        lag[navn] = { ext, feat: feat.map(x => { const p = {}; for (let i = 0; i + 1 < x.tags.length; i += 2) p[nokler[x.tags[i]]] = verdier[x.tags[i + 1]]; return { type: x.type, p, geo: x.geo }; }) };
      }
      return lag;
    }
    // geometri → ringer/linjer i flisens koordinater
    function ringer(geo) {
      const ut = []; let x = 0, y = 0, cur = null, i = 0;
      const zz = n => (n >> 1) ^ -(n & 1);
      while (i < geo.length) {
        const c = geo[i++], id = c & 7, n = c >> 3;
        if (id === 7) { if (cur) cur.lukket = true; continue; }
        for (let k = 0; k < n; k++) {
          x += zz(geo[i++]); y += zz(geo[i++]);
          if (id === 1) { cur = [[x, y]]; ut.push(cur); } else cur.push([x, y]);
        }
      }
      return ut;
    }
    // myk: siste forsøk – det som ellers er sperret (over 25°, Unngå), blir svært dyrt i stedet, så det alltid finnes en rute
    async function terrengSti(A, B, nr, bredde = 1.5, myk = false) {
      const D = avstandPresis(A, B), cos = Math.cos((A.lat + B.lat) / 2 * Math.PI / 180), OMK = 40075016.686;
      const cell = Math.max(4, Math.min(30, D / 200)), pad = Math.max(500, D * bredde);   // søkeområdet: like langt ut til hver side som avstanden mellom start og mål, så store omveier kommer med
      let z = Math.max(9, Math.min(15, Math.round(Math.log2(OMK * cos / (256 * cell))))), x0, y0, W, H;
      const ramme = () => { const pp = pad / (OMK * cos / (256 * Math.pow(2, z))), xs = [lon2x(A.lon, z), lon2x(B.lon, z)], ys = [lat2y(A.lat, z), lat2y(B.lat, z)];
        x0 = Math.floor(Math.min(...xs) - pp); y0 = Math.floor(Math.min(...ys) - pp); W = Math.ceil(Math.max(...xs) + pp) - x0; H = Math.ceil(Math.max(...ys) + pp) - y0; };
      ramme(); while (W * H > 500000 && z > 9) { z--; ramme(); }
      const cm = OMK * cos / (256 * Math.pow(2, z));
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const g = c.getContext("2d", { willReadFrequently: true }), jobber = [];
      for (let ty = Math.floor(y0 / 256); ty <= Math.floor((y0 + H) / 256); ty++) for (let tx = Math.floor(x0 / 256); tx <= Math.floor((x0 + W) / 256); tx++)
        jobber.push(hentBilde("https://s3.amazonaws.com/elevation-tiles-prod/terrarium/" + z + "/" + tx + "/" + ty + ".png").then(im => { if (im) g.drawImage(im, tx * 256 - x0, ty * 256 - y0); }));
      await Promise.all(jobber);
      if (nr !== jobb) return null;
      const d = g.getImageData(0, 0, W, H).data, N = W * H, rå = new Float32Array(N);
      let har = false;
      for (let i = 0; i < N; i++) { const j = i * 4; if (d[j + 3]) { rå[i] = d[j] * 256 + d[j + 1] + d[j + 2] / 256 - 32768; har = true; } else rå[i] = NaN; }
      if (!har) return null;
      // glatting (3 × 3) mot trappetrinn og støy i høydedataene
      const h = new Float32Array(N);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let sum = 0, ant = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const v = rå[yy * W + xx]; if (v === v) { sum += v; ant++; } } h[y * W + x] = ant ? sum / ant : NaN; }
      // ---- unngå: vann, myr, ur og berg, bre, skog, dyrket mark og bygninger fra kartflisene (OpenFreeMap) tegnes inn som sperrede celler
      const sperr = new Uint8Array(N);
      if (valg.unnga.length) {
        const mal = (kart.getSource("openmaptiles") || {}).tiles && kart.getSource("openmaptiles").tiles[0];
        if (mal) {
          let vz = 14; const tell = zz => { const k = 2 ** (zz - z); return (Math.floor((x0 + W) * k / 256) - Math.floor(x0 * k / 256) + 1) * (Math.floor((y0 + H) * k / 256) - Math.floor(y0 * k / 256) + 1); };
          while (vz > 10 && tell(vz) > 36) vz--;
          const k = 2 ** (vz - z), fl = [];
          await Promise.all([...Array(Math.floor((y0 + H) * k / 256) - Math.floor(y0 * k / 256) + 1).keys()].flatMap(yy => [...Array(Math.floor((x0 + W) * k / 256) - Math.floor(x0 * k / 256) + 1).keys()].map(xx => {
            const tx = Math.floor(x0 * k / 256) + xx, ty = Math.floor(y0 * k / 256) + yy;
            return fetch(mal.replace("{z}", vz).replace("{x}", tx).replace("{y}", ty)).then(r => r.ok ? r.arrayBuffer() : null).then(b => { if (b) try { fl.push({ tx, ty, lag: mvt(b) }); } catch (e) {} }, () => {});
          })));
          if (nr !== jobb) return null;
          const sc = document.createElement("canvas"); sc.width = W; sc.height = H; const sg = sc.getContext("2d", { willReadFrequently: true });
          sg.fillStyle = "#000"; sg.strokeStyle = "#000"; sg.lineWidth = 2;
          const U = new Set(valg.unnga);
          const treff = (lag, p) => (lag === "water" && U.has("vann")) || (lag === "landcover" && ((U.has("myr") && p.class === "wetland") || (U.has("ur") && (p.class === "rock" || p.subclass === "scree" || p.subclass === "bare_rock")) || (U.has("bre") && (p.class === "ice" || p.subclass === "glacier")) || (U.has("skog") && p.class === "wood") || (U.has("dyrket") && p.class === "farmland"))) || (lag === "landuse" && U.has("dyrket") && /^(farmland|farmyard|orchard|vineyard|allotments)$/.test(p.class || "")) || (lag === "building" && U.has("bygg"));
          for (const v of fl) for (const lag of ["water", "landcover", "landuse", "building"]) {
            const L = v.lag[lag]; if (!L) continue;
            const sk = 256 / k / L.ext, ox = v.tx * 256 / k - x0, oy = v.ty * 256 / k - y0;
            for (const f of L.feat) {
              if (f.type !== 3 || !treff(lag, f.p)) continue;
              sg.beginPath(); for (const r of ringer(f.geo)) { r.forEach(([x, y], i) => i ? sg.lineTo(ox + x * sk, oy + y * sk) : sg.moveTo(ox + x * sk, oy + y * sk)); sg.closePath(); } sg.fill("evenodd");
            }
          }
          // elver og bekker (kartets streker, uten bredde) hører til «Vann»: de tegnes minst 3 celler brede, så ruta ikke smetter over på skrå.
          // Bekker i rør eller kulvert (under vei) er ikke med, så ruta kan krysse der.
          if (U.has("vann")) {
            sg.lineWidth = 3; sg.lineCap = "round"; sg.lineJoin = "round";
            for (const v of fl) { const L = v.lag.waterway; if (!L) continue;
              const sk = 256 / k / L.ext, ox = v.tx * 256 / k - x0, oy = v.ty * 256 / k - y0;
              for (const f of L.feat) { if (f.type !== 2 || !/^(river|stream|canal)$/.test(f.p.class || "") || f.p.brunnel === "tunnel") continue;
                sg.beginPath(); for (const r of ringer(f.geo)) r.forEach(([x, y], i) => i ? sg.lineTo(ox + x * sk, oy + y * sk) : sg.moveTo(ox + x * sk, oy + y * sk)); sg.stroke(); } }
          }
          const sd = sg.getImageData(0, 0, W, H).data; for (let i = 0; i < N; i++) sperr[i] = sd[i * 4 + 3] > 60 ? 1 : 0;
        }
      }
      // helningen (gradienten) i hver celle regnes fra nabocellene; brukes til sidehellingen
      const gx = new Float32Array(N), gy = new Float32Array(N);
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; gx[i] = (h[i + 1] - h[i - 1]) / (2 * cm); gy[i] = (h[i + W] - h[i - W]) / (2 * cm); if (gx[i] !== gx[i]) gx[i] = 0; if (gy[i] !== gy[i]) gy[i] = 0; }
      // terreng brattere enn 25° (nivå: hellingen uansett retning) er sperret; nærmeste 30 m rundt start og mål er unntatt (se under)
      { const T25 = Math.tan(25 * Math.PI / 180) ** 2; for (let i = 0; i < N; i++) if (gx[i] * gx[i] + gy[i] * gy[i] > T25) sperr[i] = 1; }
      // kostnad: gangtid etter Toblers gangfunksjon (6 km/t på flatt, mye tregere i bratt terreng), med tillegg for bratthet og sidehelling over 12°, som vokser raskt (20° gir 2 ×, 28° 5 × tiden), så ruta går utenom
      // bratte partier og sidebakker når det finnes en omvei – uten at helt slake bakker straffes (da blir lange slake omveier for dyre).
      const tillegg = t => { const g = Math.atan(t) * 180 / Math.PI; return g <= 12 ? 1 : 1 + ((g - 12) / 8) ** 2; };
      const sideFaktor = (i, dx, dy) => { const L = Math.hypot(dx, dy), al = (dx * gx[i] + dy * gy[i]) / L, s2 = gx[i] * gx[i] + gy[i] * gy[i], side = Math.sqrt(Math.max(0, s2 - al * al)); return tillegg(side); };
      const VMAKS = 6 / 3.6;   // høyeste fart (Tobler), nedre grense for tiden per meter, til A*-anslaget
      const kost = (a, b, dist) => { if (sperr[b] && !myk) return Infinity; const straff = sperr[b] ? 50 : 1; const ha = h[a], hb = h[b]; const dh = ha === ha && hb === hb ? hb - ha : 0, sl = dh / dist;
        const tid = Math.hypot(dist, dh) / (6 / 3.6 * Math.exp(-3.5 * Math.abs(sl + 0.05))) * straff; return tid * tillegg(Math.abs(sl)); };
      const cx = p => Math.max(0, Math.min(W - 1, Math.floor(lon2x(p.lon, z) - x0))), cy = p => Math.max(0, Math.min(H - 1, Math.floor(lat2y(p.lat, z) - y0)));
      const s0 = cy(A) * W + cx(A), m0 = cy(B) * W + cx(B), mx = m0 % W, my = (m0 / W) | 0;
      // start og mål kan ligge i noe som skal unngås eller i bratt terreng (du står i et bygg, målet er en holme): innenfor 30 m fra dem gjelder ikke sperrene
      { const r = Math.ceil(30 / cm); for (const c of [s0, m0]) { const cx0 = c % W, cy0 = (c / W) | 0; for (let y = Math.max(0, cy0 - r); y <= Math.min(H - 1, cy0 + r); y++) for (let x = Math.max(0, cx0 - r); x <= Math.min(W - 1, cx0 + r); x++) if ((x - cx0) ** 2 + (y - cy0) ** 2 <= r * r) sperr[y * W + x] = 0; } }
      const gk = new Float64Array(N).fill(Infinity), fra = new Int32Array(N).fill(-1), lukket = new Uint8Array(N), hp = [], hk = [];
      const push = (i, k) => { let n = hp.length; hp.push(i); hk.push(k); while (n) { const q = (n - 1) >> 1; if (hk[q] <= k) break; hp[n] = hp[q]; hk[n] = hk[q]; n = q; } hp[n] = i; hk[n] = k; };
      const pop = () => { const top = hp[0], li = hp.pop(), lk = hk.pop(); if (hp.length) { let n = 0; const L = hp.length; for (;;) { let c2 = 2 * n + 1; if (c2 >= L) break; if (c2 + 1 < L && hk[c2 + 1] < hk[c2]) c2++; if (hk[c2] >= lk) break; hp[n] = hp[c2]; hk[n] = hk[c2]; n = c2; } hp[n] = li; hk[n] = lk; } return top; };
      const heur = i => Math.hypot(i % W - mx, ((i / W) | 0) - my) * cm / VMAKS;
      const NB = []; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { if (!dx && !dy) continue; if (Math.abs(dx) === 2 && Math.abs(dy) !== 1 || Math.abs(dy) === 2 && Math.abs(dx) !== 1) continue; NB.push([dx, dy, Math.hypot(dx, dy)]); }
      gk[s0] = 0; push(s0, heur(s0));
      let funnet = false, teller = 0;
      while (hp.length) {
        const i = pop(); if (lukket[i]) continue; lukket[i] = 1;
        if (i === m0) { funnet = true; break; }
        if (++teller % 50000 === 0) { await new Promise(r => setTimeout(r, 0)); if (nr !== jobb) return null; }
        const x = i % W, y = (i / W) | 0;
        for (const [dx, dy, l] of NB) {
          const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const j = ny * W + nx; if (lukket[j]) continue;
          // springerhopp: høyden midt mellom teller også, så hoppet ikke går over en kam eller et søkk
          let cst;
          if (l > 2) { const mid = (y + Math.round(dy / 2)) * W + (x + Math.round(dx / 2)); cst = kost(i, mid, l * cm / 2) + kost(mid, j, l * cm / 2); }
          else cst = kost(i, j, l * cm);
          cst *= (sideFaktor(i, dx, dy) + sideFaktor(j, dx, dy)) / 2;
          if (cst === Infinity) continue;
          const ng = gk[i] + cst; if (ng < gk[j]) { gk[j] = ng; fra[j] = i; push(j, ng + heur(j)); }
        }
      }
      if (!funnet) return "ingen";
      const celler = []; for (let i = m0; i !== -1; i = fra[i]) celler.push(i); celler.reverse();
      const pts = celler.map(i => [i % W + 0.5, ((i / W) | 0) + 0.5]);
      // forenkling (Douglas–Peucker, 0,6 celle) uten å flytte ruta merkbart
      const idx = [0];
      const dp = (a, b) => { let mxd = 0, mi = -1; const [x1, y1] = pts[a], [x2, y2] = pts[b], L = Math.hypot(x2 - x1, y2 - y1) || 1; for (let k = a + 1; k < b; k++) { const dd = Math.abs((x2 - x1) * (y1 - pts[k][1]) - (x1 - pts[k][0]) * (y2 - y1)) / L; if (dd > mxd) { mxd = dd; mi = k; } } if (mxd > 0.6) { dp(a, mi); dp(mi, b); } else idx.push(b); };
      if (pts.length > 1) dp(0, pts.length - 1);
      return [[A.lon, A.lat]].concat(idx.slice(1, -1).map(k => [x2lon(pts[k][0] + x0, z), y2lat(pts[k][1] + y0, z)])).concat([[B.lon, B.lat]]);
    }
    // ---- utregning av en ferdig rute (biter med linje): lengde, gangtid, stigning, fall, høydeprofil, retning og bratteste stykke.
    // Brukes både for appens rute og for ruta du tegner, så tallene kan sammenlignes direkte.
    async function analyser(biter) {
      const lm = (a, b) => avstandPresis({ lon: a[0], lat: a[1] }, { lon: b[0], lat: b[1] });
      // 2) ruta som én linje; vAkk = avstand fram til hvert punkt, vSti = om stykket inn til punktet er sti/vei
      const linje = [], vAkk = [0], vSti = [false];
      for (const b of biter) for (const q of b.linje) {
        if (!linje.length) { linje.push(q); continue; }
        const d = lm(linje[linje.length - 1], q); if (d < 0.5) continue;
        linje.push(q); vAkk.push(vAkk[vAkk.length - 1] + d); vSti.push(b.sti);
      }
      if (linje.length < 2) return { feil: "Du er allerede der." };
      const L = vAkk[vAkk.length - 1];
      const punktVed = s => { let k = 1; while (k < vAkk.length - 1 && vAkk[k] < s) k++; const a = linje[k - 1], b = linje[k], f = Math.max(0, Math.min(1, (s - vAkk[k - 1]) / (vAkk[k] - vAkk[k - 1]))); return { p: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], k }; };
      // 3) høydeprofil med jevne steg (10 m, færre på lange ruter)
      const steg = Math.max(10, L / 500), n = Math.max(2, Math.ceil(L / steg) + 1);
      const ss = Array.from({ length: n }, (_, i) => L * i / (n - 1));
      const hs = await hoyder(ss.map(s => punktVed(s).p));
      if (!hs.some(h => h === h)) return { feil: "Fant ikke høydedata for området." };
      const forste = hs.find(h => h === h); let hf = forste;
      const prof = ss.map((s, i) => { if (hs[i] === hs[i]) hf = hs[i]; return { s, h: hf }; });
      const paSti = ss.map((s, i) => i ? !!vSti[punktVed(s - (s - ss[i - 1]) / 2).k] : !!vSti[1]);
      // glattet høyde (ca. 30 m) til stigning, fall og retning, så små humper i høydedataene ikke teller
      const r0 = Math.max(1, Math.round(15 / steg)), glatt = prof.map((x, i) => { let sum = 0, ant = 0; for (let k = Math.max(0, i - r0); k <= Math.min(n - 1, i + r0); k++) { sum += prof[k].h; ant++; } return sum / ant; });
      let opp = 0, ned = 0, sek = 0;
      for (let i = 1; i < n; i++) {
        const d = ss[i] - ss[i - 1], dh = glatt[i] - glatt[i - 1];
        if (dh > 0) opp += dh; else ned -= dh;
        // tid: Toblers gangfunksjon (6 km/t på flatt), 60 % fart i terrenget
        sek += Math.hypot(d, dh) / (6 / 3.6 * Math.exp(-3.5 * Math.abs(dh / d + 0.05)) * (paSti[i] ? 1 : 0.6));
      }
      // brattest opp og ned: den bratteste strekningen hver vei på minst 10 % av ruta (minst 40 m), bare når helningen er minst 3 %
      let brattOpp = null, brattNed = null;
      const vindu = Math.max(40, L * 0.1);
      for (let i = 0, j = 0; i < n; i++) {
        while (j < n && ss[j] - ss[i] < vindu) j++;
        if (j >= n) break;
        const st = (glatt[j] - glatt[i]) / (ss[j] - ss[i]);
        if (st > 0 && (!brattOpp || st > brattOpp.st)) brattOpp = { st, i, j };
        if (st < 0 && (!brattNed || -st > brattNed.st)) brattNed = { st: -st, i, j };
      }
      if (brattOpp && brattOpp.st < 0.03) brattOpp = null;
      if (brattNed && brattNed.st < 0.03) brattNed = null;
      // 4) bitene på kartet klippes ut av linja etter avstand (punktene på sti/vei uendret), så de ligger nøyaktig oppå hverandre
      const bit = (a, b) => { const ut = [punktVed(ss[a]).p]; for (let k = 0; k < linje.length; k++) if (vAkk[k] > ss[a] && vAkk[k] < ss[b]) ut.push(linje[k]); ut.push(punktVed(ss[b]).p); return ut; };
      // sidehelling langs ruta: høyden 6 m til venstre og 6 m til høyre for hvert punkt i profilen (på tvers av gangretningen)
      const side = new Array(n).fill(0);
      { const OFF = 6, venstre = [], hoyre = [], m2 = 111320;
        for (let i = 0; i < n; i++) {
          const p = punktVed(ss[i]).p, a2 = punktVed(ss[Math.max(0, i - 1)]).p, b3 = punktVed(ss[Math.min(n - 1, i + 1)]).p, c2 = Math.cos(p[1] * Math.PI / 180);
          let ex = (b3[0] - a2[0]) * m2 * c2, ey = (b3[1] - a2[1]) * m2; const l2 = Math.hypot(ex, ey) || 1; ex /= l2; ey /= l2;
          venstre.push([p[0] - ey * OFF / (m2 * c2), p[1] + ex * OFF / m2]); hoyre.push([p[0] + ey * OFF / (m2 * c2), p[1] - ex * OFF / m2]);
        }
        const hh = await hoyder(venstre.concat(hoyre));
        for (let i = 0; i < n; i++) { const a3 = hh[i], b4 = hh[n + i]; side[i] = a3 === a3 && b4 === b4 ? Math.atan(Math.abs(a3 - b4) / (2 * OFF)) * 180 / Math.PI : 0; }
        // jevnes over ca. 20 m så enkeltpunkter ikke slår ut
        const r1 = Math.max(1, Math.round(10 / steg)), raa = side.slice(); for (let i = 0; i < n; i++) { let sm = 0, an = 0; for (let k = Math.max(0, i - r1); k <= Math.min(n - 1, i + r1); k++) { sm += raa[k]; an++; } side[i] = sm / an; } }
      // bratthet i gangretningen per punkt (grader, + opp, − ned), fra den glattede høyden
      const bratt = glatt.map((g, i) => { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), ds = ss[b] - ss[a]; return ds > 0 ? Math.atan((glatt[b] - glatt[a]) / ds) * 180 / Math.PI : 0; });
      const res = { m: L, min: sek / 60, opp, ned, prof, brattOpp, brattNed, linje,
        // helling: hvor bratt terrenget er der du går – bratthet i gangretningen og sidehelling slått sammen
        helling: bratt.map((b, i) => Math.atan(Math.hypot(Math.tan(b * Math.PI / 180), Math.tan((side[i] || 0) * Math.PI / 180))) * 180 / Math.PI) };
      // lengden over 20° (svært krevende), og ruta delt i fargestykker etter hellingen (kartet bruker de ekte punktene langs stien)
      res.over20m = 0;
      for (let a = 0; a < n; a++) { if (!(res.helling[a] > 20)) continue; let b = a; while (b + 1 < n && res.helling[b + 1] > 20) b++; res.over20m += ss[b] - ss[a] + steg; a = b; }
      res.fargeBiter = stykker(res).map(([a, b, k]) => ({ k, linje: bit(a, b) }));
      return res;
    }
    // ---- utregningen
    async function beregn() {
      const nr = ++jobb; feil = ""; resultat = null; regner = true; tegnPanel();
      const [A, B] = punkter;
      // 1) ruta ut fra høydekurvene alene (stier og veier ses bort fra)
      if (avstandPresis(A, B) > 10000) { feil = "For langt – høyst 10 km i luftlinje."; regner = false; tegnPanel(); tegnKart(); return; }
      // søker først 1,5 × avstanden ut til hver side; finnes ingen rute (for bratt eller sperret), søkes det 3 × så bredt
      let tl = await terrengSti(A, B, nr, 1.5);
      if (tl === "ingen" && nr === jobb) tl = await terrengSti(A, B, nr, 3);
      // appen skal alltid finne en rute: til slutt tillates det sperrede (over 25° og Unngå), men bare der det ikke finnes annen vei
      let nodRute = false;
      if (tl === "ingen" && nr === jobb) { tl = await terrengSti(A, B, nr, 3, true); nodRute = Array.isArray(tl); }
      if (tl === "ingen" && nr === jobb) { tl = [[A.lon, A.lat], [B.lon, B.lat]]; nodRute = true; }
      if (nr !== jobb) return;
      if (!tl || tl === "ingen") { feil = tl ? "Fant ingen rute under 25° utenom det du vil unngå." : "Fant ikke høydedata for området."; regner = false; tegnPanel(); tegnKart(); return; }
      const biter = [{ sti: false, linje: tl }];
      const r = await analyser(biter);
      if (nr !== jobb) return;
      if (r.feil) { feil = r.feil; regner = false; tegnPanel(); tegnKart(); return; }
      r.nod = nodRute; resultat = r; regner = false;
      const linje = r.linje;
      // går ruta utenfor kartet, blir kartet fritt (rammen skjules, zoomknappene vises) så hele ruta får plass; låses igjen når kortet lukkes.
      // Kartet flyttes først; ruta og kortet tegnes når kartet er ferdig (innlastings-hierarkiet)
      const bb = synligeGrenser(); if (!linje.every(p => bb.contains(p))) { const xs = linje.map(p => p[0]), ys = linje.map(p => p[1]); if (!fri) settFri(true); kart.fitBounds([[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)]], { padding: 60, duration: 0 }); }
      etterKart("terreng", () => { if (nr === jobb && resultat === r) { tegnKart(); tegnPanel(); } });
    }
  })();
  // ===== HOTSPOTS (skuff 1, ikon 3): de stedene innenfor den største rammen («Utenfor kartet») der det er tettest med det fanen inneholder.
  // I kortets overskrift: type (sted: hotspoten er like stor som den minste rammen; område: den vokser med rekkevidden) og rekkevidde 1×, 2×, 3×
  // (den største rammen ganges med tallet). Erstatter de gamle Interessepunktene.
  // Inntil 3 hotspots, rangert etter hvor mange de har. Hver er en firkant like stor som den minste rammen, i fanens farge med nummer. Kartet blir fritt
  // og viser hele området med bare rammene (ingen ikoner). Trykk på en sone eller rad: den velges, og stedene i den vises på kartet og
  // listes som vanlige rader; trykk igjen: tilbake til oversikten. Avsluttes med krysset i søkefeltet. =====
  (function () {
    const panel = document.createElement("div"); panel.id = "hotspots"; panel.hidden = true;
    const plasser = funkKort(panel);
    const FLAMME = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.621 -2.333 5.588c0 3.704 3.134 6.706 7 6.706s7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235"/></svg>';
    const FANENAVN = { steder: "Steder", adresser: "Adresser", stier: "Stier", transport: "Transport", lokalhistorie: "Kultur", historie: "Historie" };
    const ORD = { steder: ["sted", "steder"], adresser: ["adresse", "adresser"], stier: ["sti", "stier"], transport: ["sted", "steder"], lokalhistorie: ["treff", "treff"], historie: ["artikkel", "artikler"] };
    // type: «sted» (hotspoten er like stor som den minste rammen; bare området det letes i vokser) eller «omrade» (begge rammene vokser).
    // rekkevidde: 1×, 2× eller 3× – den største rammen ganges med tallet. Starter alltid på «sted» og 1×.
    let soner = [], valgtSone = -1, signatur = "", merker = [], panelNokkel = "", gang = 1, type = "sted", maal = "antall";
    // Stier: én måling om gangen – antall stier, samlet lengde eller kalorier – avgjør rangeringen og er det som vises. Starter på antall.
    const MAAL = [["antall", "Antall"], ["lengde", "Lengde"], ["kcal", "Kalorier"]];
    const maalAv = s => maal === "lengde" ? stiKcal(s).m : maal === "kcal" ? stiKcal(s).kcal : 1;
    const maalTekst = (v, n) => maal === "lengde" ? avstTekst(v) : maal === "kcal" ? mellomrom(v) + " kcal" : n + (n === 1 ? " sti" : " stier");
    const SVG = d => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>";
    const TYPER = [["sted", "Steder å gå til: hotspoten er like stor som den minste rammen", SVG('<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>')],
      ["omrade", "Områder: hotspoten vokser med rekkevidden", SVG('<path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3z"/><path d="M9 4v13M15 7v13"/>')]];
    const GANGER = [[1, SVG('<rect x="8" y="8" width="8" height="8" rx="1"/>')], [2, SVG('<rect x="9" y="9" width="6" height="6" rx="1"/><rect x="4" y="4" width="16" height="16" rx="2"/>')],
      [3, SVG('<rect x="10" y="10" width="4" height="4" rx="1"/><rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="2" y="2" width="20" height="20" rx="2"/>')]];
    // meter mellom to punkter (flat tilnærming, godt nok innen noen kilometer)
    const meter = (a, b) => { const k = 111320, c = Math.cos((a.lat + b.lat) / 2 * Math.PI / 180); return Math.hypot((a.lat - b.lat) * k, (a.lon - b.lon) * k * c); };
    const ekte = s => s.olat != null ? { lat: s.olat, lon: s.olon } : { lat: s.lat, lon: s.lon };
    // formelen: et utsnitt like stort som den minste rammen («På kartet») legges over hele området innenfor den største rammen («Utenfor kartet»);
    // hotspotene er de plasseringene der utsnittet får med seg flest av det fanen inneholder. Utsnittet flyttes i steg på en sjettedel av
    // rammens bredde, og ligger alltid helt innenfor den største rammen. Ved likt antall vinner plasseringen der stedene ligger mest midt i.
    // De neste hotspotene kan ikke overlappe dem som allerede er funnet. Minst 3 steder i en hotspot.
    // kaloriene for en sti regnes med kcalFor (samme som kortet). Uten høydedata (ennå): bare lengden.
    // Turen er den samme som «Gå» i kortet: hele hovedlinja, fra enden nærmest deg – lengde og stigning blir dermed de samme tallene.
    const stiHoyde = new Map();
    let stiVent = "", stiKlar = 0, stiTur = 0;
    const lengdeAv = new Map();
    function gaaTurFor(s) {
      const linje = gaaLinje(s, minPos);
      return linje && { linje, nokkel: s.id + (linje === s.tags["@linje"] ? "" : "|motsatt") };
    }
    function stiKcal(s) {
      const tur = gaaTurFor(s);
      if (!tur) return { m: 0, opp: null, kcal: 0 };
      if (!lengdeAv.has(s.id)) lengdeAv.set(s.id, linjeLengde(tur.linje));
      const m = lengdeAv.get(s.id), p = stiHoyde.get(tur.nokkel);
      const opp = gyldigOpp(p);
      return { m, opp: opp != null ? Math.round(opp) : null, kcal: kcalFor(m, opp) };
    }
    // høydedataene for stiene i området hentes én gang (fire om gangen); deretter regnes hotspotene på nytt med kaloriene
    async function hentStiHoyder(liste) {
      const tur = ++stiTur, mangler = liste.filter(s => s.type === "sti").map(gaaTurFor).filter(t => t && !stiHoyde.has(t.nokkel));
      if (!mangler.length) return;
      let ferdig = 0;
      const vis = () => { stiVent = ferdig + " av " + mangler.length; tegnPanel(); };
      vis();
      for (let i = 0; i < mangler.length; i += 4) {
        await Promise.all(mangler.slice(i, i + 4).map(async t => { const p = await hoydeLangs(t.linje).catch(() => null); stiHoyde.set(t.nokkel, p); }));
        if (tur !== stiTur || panel.hidden || fane !== "stier" || maal !== "kcal") { stiVent = ""; return; }
        ferdig = Math.min(mangler.length, i + 4); vis();
      }
      stiVent = ""; stiKlar++;
      beregn(true);
    }
    function finnSoner() {
      const f = fane, midt = senter || minPos;
      if (!FANENAVN[f] || !midt) return [];
      const k = 111320, c = Math.cos(midt.lat * Math.PI / 180), RR = SOK_RADIUS * gang, hg = type === "omrade" ? gang : 1, hx = halv.x * hg, hy = halv.y * hg;
      // stedene samles på samme måte som lista, men innenfor det forstørrede søkeområdet (fra alt som er hentet)
      hotspotSteder = listeData;
      if (hurtig && hurtig.steder) {
        const forR = SOK_RADIUS, forHalv = halv;
        try { SOK_RADIUS = RR; halv = { x: hx, y: hy }; hotspotSteder = samleSteder(midt, hurtig.steder, false); }
        finally { SOK_RADIUS = forR; halv = forHalv; }
      }
      // kategoriene med svært mange punkter (benker, hydranter, fotgjengerfelt, lyskryss, trapper …) teller ikke: de vises bare når kategorien er åpen
      const pkt = hotspotSteder.filter(s => iFane(s, f) && !mangeKat(s)).map(s => { const p = ekte(s); return { s, x: (p.lon - midt.lon) * k * c, y: (p.lat - midt.lat) * k }; }).filter(q => Math.hypot(q.x, q.y) <= RR);
      // telles med summetabeller på et rutenett der hver celle er en tredjedel av utsnittets halve bredde og høyde: utsnittet dekker da
      // nøyaktig 6 × 6 celler, og hver plassering telles på et øyeblikk (også med over tusen adresser)
      const sx = hx / 3, sy = hy / 3, ut = [];
      const NX = Math.ceil(2 * RR / sx), NY = Math.ceil(2 * RR / sy), W = NX + 1;
      // vekt: 1 per sted; i Stier den valgte målingen (antall, lengde eller kalorier)
      const vektAv = f === "stier" ? q => maalAv(q.s) : () => 1;
      const tall = new Float64Array(W * (NY + 1)), sumX = new Float64Array(W * (NY + 1)), sumY = new Float64Array(W * (NY + 1)), vekt = new Float64Array(W * (NY + 1));
      for (const q of pkt) {
        const i = Math.min(NX - 1, Math.max(0, Math.floor((q.x + RR) / sx))), j = Math.min(NY - 1, Math.max(0, Math.floor((q.y + RR) / sy)));
        const o = (j + 1) * W + i + 1; tall[o]++; sumX[o] += q.x; sumY[o] += q.y; vekt[o] += vektAv(q);
      }
      for (const t of [tall, sumX, sumY, vekt]) for (let j = 1; j <= NY; j++) for (let i = 1; i <= NX; i++) t[j * W + i] += t[(j - 1) * W + i] + t[j * W + i - 1] - t[(j - 1) * W + i - 1];
      const sum = (t, i0, j0) => t[(j0 + 6) * W + i0 + 6] - t[j0 * W + i0 + 6] - t[(j0 + 6) * W + i0] + t[j0 * W + i0];
      while (ut.length < 3) {
        let best = null;
        // utsnittet ligger helt innenfor den største rammen
        for (let j0 = 0; j0 + 6 <= NY; j0++) for (let i0 = 0; i0 + 6 <= NX; i0++) {
          const x = -RR + (i0 + 3) * sx, y = -RR + (j0 + 3) * sy;
          if (Math.abs(x) + hx > RR + 1e-6 || Math.abs(y) + hy > RR + 1e-6) continue;
          if (ut.some(z => Math.abs(z.x - x) < 2 * hx - 1e-6 && Math.abs(z.y - y) < 2 * hy - 1e-6)) continue;
          const n = sum(tall, i0, j0), v = sum(vekt, i0, j0);
          if (n < 3) continue;
          const skjev = Math.hypot(sum(sumX, i0, j0) / n - x, sum(sumY, i0, j0) / n - y);
          if (!best || v > best.v + 1e-9 || (Math.abs(v - best.v) <= 1e-9 && skjev < best.skjev)) best = { x, y, n, v, skjev };
        }
        if (!best) break;
        const med = pkt.filter(q => Math.abs(q.x - best.x) <= hx && Math.abs(q.y - best.y) <= hy);
        const m = { lat: midt.lat + best.y / k, lon: midt.lon + best.x / (k * c) };
        // det som dominerer: gatene (Adresser), stiene med navn (Stier), hovedgruppen (Steder/Transport) eller kategorien
        const tell = new Map(), navn = x => f === "adresser" ? String(x.name || "").replace(/\s+\d.*$/, "") : f === "stier" ? (x.name || "") : "";
        for (const q of med) { const x = q.s, kat = kategoriAv(x.type), g = navn(x) || ((f === "steder" || f === "transport") ? (HOVED_AV[kat] || kat) : kat); tell.set(g, (tell.get(g) || 0) + 1); }
        const topp = [...tell.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0]);
        ut.push({ x: best.x, y: best.y, m, hx, hy, steder: med.map(q => q.s).sort((a, b) => meter(ekte(a), m) - meter(ekte(b), m)), topp, avst: meter(m, minPos || midt) });
      }
      return ut;
    }
    const tom = { type: "FeatureCollection", features: [] };
    const sikreLag = () => {
      if (kart.getSource("hotspots")) return;
      kart.addSource("hotspots", { type: "geojson", data: tom });
      // under ikonene, så de kan trykkes på som vanlig
      kart.addLayer({ id: "hotspot-flate", type: "fill", source: "hotspots", paint: { "fill-color": ["get", "farge"], "fill-opacity": ["get", "fyll"] } }, "steder-ikon");
      // rammen: heltrukket i oversikten; stiplet når du er inne i hotspoten (valgt)
      kart.addLayer({ id: "hotspot-kant", type: "line", source: "hotspots", filter: ["!", ["get", "valgt"]], paint: { "line-color": ["get", "farge"], "line-width": ["get", "kant"] } }, "steder-ikon");
      kart.addLayer({ id: "hotspot-kant-stiplet", type: "line", source: "hotspots", filter: ["get", "valgt"], paint: { "line-color": ["get", "farge"], "line-width": ["get", "kant"], "line-dasharray": [3, 2] } }, "steder-ikon");
      kart.on("click", "hotspot-flate", e => {
        if (panel.hidden || kart.queryRenderedFeatures(e.point, { layers: ["steder-ikon"] }).length) return;
        const f = e.features && e.features[0]; if (f) velg(f.properties.i);
      });
    };
    // hotspoten er en firkant like stor som den minste rammen, med avrundede hjørner (radius 15 % av den korteste halve siden)
    const firkant = z => {
      const c = Math.cos(z.m.lat * Math.PI / 180), rr = Math.min(z.hx, z.hy) * 0.15, ring = [];
      const hj = [[z.hx - rr, z.hy - rr, 0], [-(z.hx - rr), z.hy - rr, 90], [-(z.hx - rr), -(z.hy - rr), 180], [z.hx - rr, -(z.hy - rr), 270]];
      for (const [cx, cy, start] of hj) for (let g = 0; g <= 16; g++) {
        const v = (start + g * 90 / 16) * Math.PI / 180, x = cx + rr * Math.cos(v), y = cy + rr * Math.sin(v);
        ring.push([z.m.lon + x / (111320 * c), z.m.lat + y / 111320]);
      }
      ring.push(ring[0]);
      return ring;
    };
    function fjernRammer() {
      merker.forEach(x => x.remove()); merker = [];
      if (kart.getSource("hotspots")) kart.getSource("hotspots").setData(tom);
    }
    function tegnKart() {
      if (!kart.isStyleLoaded() && !kart.getSource("hotspots")) { kart.once("idle", tegnKart); return; }
      sikreLag();
      const farge = getComputedStyle(document.body).getPropertyValue("--faneFarge").trim() || "#1a73e8";
      kart.getSource("hotspots").setData(panel.hidden ? tom : { type: "FeatureCollection", features: soner.map((z, i) => ({ type: "Feature",
        properties: { i, farge, valgt: valgtSone === i, fyll: valgtSone === i ? 0.08 : [0.2, 0.15, 0.11][i], kant: valgtSone === i ? 2 : [2, 1.5, 1.2][i] },
        geometry: { type: "Polygon", coordinates: [firkant(z)] } })) });
      // nummer: på kanten øverst i hver hotspot
      merker.forEach(x => x.remove()); merker = [];
      if (panel.hidden) return;
      soner.forEach((z, i) => {
        const el = document.createElement("div"); el.className = "hsMerke"; el.textContent = String(i + 1);
        el.addEventListener("click", e => { e.stopPropagation(); velg(i); });
        merker.push(new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([z.m.lon, z.m.lat + z.hy / 111320]).addTo(kart));
      });
    }
    // kartet viser hele søkeområdet, eller den valgte sonen
    function visOmrade() {
      const midt = senter || minPos; if (!midt) return;
      const z = soner[valgtSone], m = z ? z.m : midt, rx = z ? z.hx * 1.3 : SOK_RADIUS * gang, ry = z ? z.hy * 1.3 : SOK_RADIUS * gang;
      const c = Math.cos(m.lat * Math.PI / 180), dLat = ry / 111320, dLon = rx / (111320 * c);
      if (!fri) settFri(true);
      const for_ = kart.getCenter(), forZ = kart.getZoom();
      kart.fitBounds([[m.lon - dLon, m.lat - dLat], [m.lon + dLon, m.lat + dLat]], { padding: 20, duration: 0 });
      const na = kart.getCenter();
      return Math.abs(na.lng - for_.lng) > 1e-7 || Math.abs(na.lat - for_.lat) > 1e-7 || Math.abs(kart.getZoom() - forZ) > 1e-4;
    }
    function settVis() {
      const ids = new Set();
      if (soner[valgtSone]) soner[valgtSone].steder.forEach(s => ids.add(s.id));
      hotspotVis = panel.hidden ? null : { ids };
      oppdaterSteder();
    }
    function tegnPanel() {
      const f = fane, ord = ORD[f];
      let h = '<div class="hsHode"><span class="hsIk">' + FLAMME + '</span><b>Hotspots</b>' + (FANENAVN[f] ? '<span class="hsUnder">' + FANENAVN[f] + " · " + avstTekst(SOK_RADIUS * gang) + "</span>" : "") + "</div>"
        // knappene på én rad under tittelen: typen, en skillevegg, og rekkevidden (litt mindre)
        + '<div class="hsGang">' + TYPER.map(([t, navn, ik]) => '<button type="button" data-type="' + t + '" title="' + navn + '" aria-label="' + navn + '"' + (t === type ? ' class="paa"' : "") + ">" + ik + "</button>").join("")
        + '<span class="hsSkille"></span>' + GANGER.map(([g, ik]) => '<button type="button" class="hsLiten' + (g === gang ? " paa" : "") + '" data-gang="' + g + '" title="Rekkevidde ' + g + '×" aria-label="Rekkevidde ' + g + '×">' + ik + "</button>").join("") + "</div>"
        + (f === "stier" ? '<div class="hsGang">' + MAAL.map(([m, navn]) => '<button type="button" class="hsOrd' + (m === maal ? " paa" : "") + '" data-maal="' + m + '">' + navn + "</button>").join("") + "</div>" : "");
      if (!FANENAVN[f]) h += '<p class="hsHint">Velg en fane med steder for å finne hotspots.</p>';
      else if (f === "stier" && maal === "kcal" && stiVent) h += '<p class="hsHint">Henter høydedata for kaloriene … ' + stiVent + "</p>";
      else if (!soner.length) h += '<p class="hsHint">Ingen tydelige hotspots for ' + esc(FANENAVN[f]) + " innen " + avstTekst(SOK_RADIUS * gang) + ".</p>";
      else {
        h += '<div class="hsListe">';
        soner.forEach((z, i) => {
          // Stier: én linje med den valgte målingen og avstanden. Ellers to faste linjer: antall og avstand øverst; under, i grått,
          // det som dominerer (avsluttes med «…»)
          const hoved = f === "stier" ? maalTekst(z.steder.reduce((t, x) => t + maalAv(x), 0), z.steder.length) : z.steder.length + " " + ord[z.steder.length === 1 ? 0 : 1];
          h += '<button type="button" class="hsRad' + (valgtSone === i ? " paa" : "") + '" data-i="' + i + '"><span class="hsNr">' + (i + 1) + '</span><b class="hsTekst">' + hoved + '</b><span class="hsAvst">' + avstTekst(z.avst) + "</span>" + (f === "stier" ? "" : '<span class="hsDetalj">' + esc(z.topp.join(", ")) + "</span>") + "</button>";
          if (valgtSone === i) h += '<div class="hsSteder"></div>';
        });
        h += "</div>";
      }
      // bygges bare på nytt når innholdet er endret (ellers forsvinner infokortet til det valgte stedet)
      const nokkel = h + "|" + stiKlar + "|" + maal + "|" + (soner[valgtSone] ? soner[valgtSone].steder.map(s => s.id).join(",") : "");
      if (nokkel !== panelNokkel) {
        panelNokkel = nokkel; panel.innerHTML = h;
        for (let i = felter.length - 1; i >= 0; i--) if (felter[i].kilde === "hs") felter.splice(i, 1);
        const ut = panel.querySelector(".hsSteder");
        const stier = fane === "stier";
        if (ut) {
          // stedene grupperes som i lista: hovedgrupper med kategorier (Steder, Transport), gater (Adresser), ellers rader.
          // Stier: én kolonne. Antall: vanlige rader. Lengde/kalorier: størst først, målingen på linja under navnet, avstanden til høyre
          const liste = soner[valgtSone].steder.slice();
          if (fane === "steder" || fane === "transport") byggHovedgrupper(ut, liste, "hs");
          else if (fane === "adresser") byggGategrupper(ut, liste, "hs", "avstand");
          else if (fane === "lokalhistorie") byggKulturgrupper(ut, liste, "hs");
          else if (fane === "historie") byggRadgrupper(ut, liste.sort((a, b) => a.meter - b.meter), "hs", ...grupperFor("avstand"));
          else {
            const grid = document.createElement("div"); grid.className = "under" + (stier ? " hsStier" : ""); ut.appendChild(grid);
            if (stier && maal !== "antall") liste.sort((a, b) => maalAv(b) - maalAv(a));
            for (const s of liste) {
              const rad = kortFor(s);
              if (stier && maal !== "antall") {
                const b = rad.querySelector(".navnMerk > b"), mt = rad.querySelector(".meter");
                if (mt) mt.textContent = avstTekst(s.meter);
                if (b) b.insertAdjacentHTML("afterend", '<small class="hsInfo">' + maalTekst(maalAv(s), 1) + "</small>");
              }
              grid.appendChild(rad);
            }
          }
        }
        merkValgt();
      }
      plasser();
    }
    // en kategori åpnet inne i hotspot-kortet lukkes når du bytter hotspot eller lukker kortet
    const lukkHsKat = () => { if (aktivKilde === "hs") { aktivKat = null; aktivIds = null; } };
    // innlastings-hierarkiet: kartet flyttes først; når det er ferdig tegnet kommer stedene, så hotspot-rammene, og til slutt kortet.
    // De gamle rammene tas bort med en gang, så det aldri står en hotspot oppå et kart som ikke er klart.
    function tegnEtterKart(flyttet) {
      if (flyttet) fjernRammer();
      etterKart("hotspot", () => { if (panel.hidden) return; settVis(); tegnKart(); tegnPanel(); });
    }
    function velg(i) { lukkHsKat(); valgtSone = valgtSone === i ? -1 : i; tegnEtterKart(visOmrade()); }
    // regnes på nytt når fanen eller dataene endres (ikke når ingenting er nytt)
    function beregn(tving) {
      const sig = fane + "|" + SOK_RADIUS + "|" + gang + "|" + type + "|" + maal + "|" + listeData.length + "|" + (listeData[0] && listeData[0].id) + "|" + (listeData[listeData.length - 1] && listeData[listeData.length - 1].id);
      if (!tving && sig === signatur) return;
      signatur = sig;
      // samme soner som før (du har flyttet deg litt, eller lista er bygd på nytt): stedene oppdateres, men kartet og valget står i ro
      const ny = finnSoner(), nokkel = z => z.map(x => x.steder.length + ":" + x.m.lat.toFixed(4) + "," + x.m.lon.toFixed(4)).join("|");
      if (!tving && nokkel(ny) === nokkel(soner)) { soner = ny; tegnPanel(); settVis(); return; }
      soner = ny; valgtSone = -1;
      tegnEtterKart(visOmrade());
      if (fane === "stier" && maal === "kcal" && !stiVent) hentStiHoyder(hotspotSteder.filter(s => iFane(s, "stier")));
    }
    // ny skjermstørrelse (snudd telefon): området tilpasses på nytt
    let snuVent = 0;
    window.addEventListener("resize", () => { if (!panel.hidden && !snuVent) snuVent = requestAnimationFrame(() => requestAnimationFrame(() => { snuVent = 0; if (!panel.hidden) tegnEtterKart(visOmrade()); })); });
    window.hotspotNyeData = () => { if (!panel.hidden) beregn(false); };
    document.getElementById("faner").addEventListener("click", () => setTimeout(() => { if (!panel.hidden) beregn(false); }, 0));
    const lukk = () => { lukkHsKat(); document.body.classList.remove("hotspotModus"); panel.hidden = true; soner = []; valgtSone = -1; signatur = ""; panelNokkel = ""; hotspotSteder = []; panel.replaceChildren(); merkValgt(); hotspotVis = null; tegnKart(); oppdaterSteder(); kartModus(); };
    window.lukkHotspots = () => { if (!panel.hidden) lukk(); };
    window.apneHotspots = () => {
      if (window.lukkTerrengRute) window.lukkTerrengRute();
      if (window.lukkUtenNett) window.lukkUtenNett();
      gang = 1; type = "sted"; maal = "antall"; document.body.classList.add("hotspotModus"); panel.hidden = false; listeRuller().scrollTop = 0; beregn(true);
    };
    panel.addEventListener("click", e => {
      const g = e.target.closest("[data-gang]"); if (g) { if (+g.dataset.gang !== gang) { gang = +g.dataset.gang; beregn(true); } return; }
      const mv = e.target.closest("[data-maal]"); if (mv) { if (mv.dataset.maal !== maal) { maal = mv.dataset.maal; beregn(true); } return; }
      const t = e.target.closest("[data-type]"); if (t) { if (t.dataset.type !== type) { type = t.dataset.type; beregn(true); } return; }
      const rad = e.target.closest(".hsRad"); if (rad) velg(+rad.dataset.i);
    });
    // krysset i søkefeltet avslutter hotspots (standard avslutning for en funksjon), når det ikke er tekst å tømme eller meny å lukke
    document.addEventListener("click", e => {
      if (panel.hidden || !e.target.closest || !e.target.closest("#sokLukk") || document.body.classList.contains("menyApen")) return;
      const inp = document.getElementById("sok"); if (inp && inp.value) return;
      e.preventDefault(); e.stopImmediatePropagation(); lukk();
    }, true);
  })();
  // ===== UTEN NETT: brukeren laster ned et område (radius rundt kartets midtpunkt, en kommune eller et fylke) mens det er nett,
  // f.eks. hjemme før en tur. Kartfliser (OpenFreeMap) og kartruter (steder, adresser, stier) lagres i cachen «rm-ned», og
  // service workeren (sw.js) bruker dem før nettet. Områdene står i localStorage; lista over hva hvert område lastet ned, står
  // i cachen (så sletting bare fjerner det ingen andre områder bruker). Åpnes fra menyen (Verktøy → Uten nett) eller ved å
  // trykke på «Ingen nett». =====
  (function () {
    const NED = "rm-ned", LAGER = "rundt-meg-uten-nett", LISTE_URL = "https://rundt-meg.lokal/omrade/";
    const T = (no, en) => EN ? en : no;
    const panel = document.createElement("div"); panel.id = "utenNett"; panel.hidden = true;
    const plasser = funkKort(panel);
    // detaljnivå i kartet: høyeste zoom som lastes ned (OpenFreeMap har fliser til zoom 14; kartet forstørrer derfra)
    const NIVA = [["oversikt", T("Oversikt", "Overview"), 10], ["by", T("By", "Town"), 12], ["gate", T("Gate", "Street"), 14]];
    // omtrentlig størrelse per flis og rute (gzippet), for anslaget før nedlasting
    const FLIS_KB = z => z <= 8 ? 40 : z <= 11 ? 30 : z <= 13 ? 22 : 14, RUTE_KB = 45, WIKI_KB_KM2 = 100;
    const GN = "https://ws.geonorge.no/kommuneinfo/v1/";
    const IKON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 18a3.5 3.5 0 0 0 0 -7h-1a5 4.5 0 0 0 -11 -2a4.6 4.4 0 0 0 -2.1 8.4"/><path d="M12 13l0 9"/><path d="M9 19l3 3l3 -3"/></svg>';
    let lager = { omrader: [], wifi: true, auto: true };
    try { const v = JSON.parse(localStorage.getItem(LAGER) || "null"); if (v && Array.isArray(v.omrader)) lager = Object.assign(lager, v); } catch (e) {}
    lager.kart = lager.data = true;   // kart, steder, adresser og stier lastes alltid ned
    // en nedlasting som ble avbrutt da appen ble lukket, kan fortsettes
    for (const o of lager.omrader) if (o.status === "pagar") o.status = "avbrutt";
    const lagre = () => { try { localStorage.setItem(LAGER, JSON.stringify(lager)); } catch (e) {} };
    // valgene i kortet
    const v = { modus: "radius", r: 5, nr: { kommune: "", fylke: "" }, niva: "by" };
    let lister = { kommune: null, fylke: null }, flate = null, anslag = null, feil = "", jobb = null, minKom = null;
    try { const l = JSON.parse(localStorage.getItem(LAGER + "-lister") || "null"); if (l) lister = l; } catch (e) {}

    // ---- bryteren menyen bruker (ikke på siden; menyraden «Uten nett» trykker på den). Under navnet: hva som er lastet ned.
    const knapp = document.createElement("button"); knapp.type = "button"; knapp.id = "utenNettKnapp";
    knapp.innerHTML = IKON.replace(/width="18" height="18"/, 'width="20" height="20"');
    VK.utenNettKnapp = knapp;
    const mb = b => { const m = b / 1048576; return m >= 1000 ? String(+(m / 1024).toFixed(1)).replace(".", EN ? "." : ",") + " GB" : (m < 10 ? String(+m.toFixed(1)).replace(".", EN ? "." : ",") : Math.round(m)) + " MB"; };
    function knappTittel() {
      const o = lager.omrader, b = o.reduce((s, x) => s + (x.bytes || 0), 0);
      const t = jobb ? T("Laster ned … ", "Downloading … ") + jobb.pst + " %" : o.length ? o.length + " " + (o.length === 1 ? T("område", "area") : T("områder", "areas")) + ", " + mb(b) : T("Ingen områder", "No areas");
      knapp.title = T("Uten nett", "Offline") + ": " + t;
    }
    knappTittel();
    knapp.addEventListener("click", () => apne());
    { const nv = document.getElementById("nettVarsel"); if (nv) { nv.style.cursor = "pointer"; nv.addEventListener("click", () => apne()); } }

    // ---- geometri: fliser (x, y) i Web Mercator
    const lon2x = (lon, z) => Math.floor((lon + 180) / 360 * 2 ** z);
    const lat2y = (lat, z) => { const r = lat * Math.PI / 180; return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * 2 ** z); };
    const x2lon = (x, z) => x / 2 ** z * 360 - 180;
    const y2lat = (y, z) => { const n = Math.PI - 2 * Math.PI * y / 2 ** z; return 180 / Math.PI * Math.atan(Math.sinh(n)); };
    const Z = 14;
    // området som et sett med zoom 14-fliser («x,y»)
    function cellerSirkel(lat, lon, m) {
      const { dLat, dLon } = meterTilGrader(lat, m), ut = new Set();
      const x0 = lon2x(lon - dLon, Z), x1 = lon2x(lon + dLon, Z), y0 = lat2y(lat + dLat, Z), y1 = lat2y(lat - dLat, Z);
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
        // nærmeste punkt i flisen
        const la = Math.max(y2lat(y + 1, Z), Math.min(lat, y2lat(y, Z))), lo = Math.max(x2lon(x, Z), Math.min(lon, x2lon(x + 1, Z)));
        if (avstand({ lat, lon }, { lat: la, lon: lo }) <= m) ut.add(x + "," + y);
      }
      return ut;
    }
    // polygon (ringer med [lon, lat]): radvis skjæring (partall/oddetall), så én flis rundt kanten for å få med smale deler
    function cellerFlate(ringer) {
      let s = 90, n = -90, w = 180, e = -180;
      for (const r of ringer) for (const [lo, la] of r) { if (la < s) s = la; if (la > n) n = la; if (lo < w) w = lo; if (lo > e) e = lo; }
      const inne = new Set(), y0 = lat2y(n, Z), y1 = lat2y(s, Z);
      for (let y = y0; y <= y1; y++) {
        const la = y2lat(y + .5, Z), xs = [];
        for (const r of ringer) for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
          const [ax, ay] = r[i], [bx, by] = r[j];
          if ((ay > la) !== (by > la)) xs.push(ax + (la - ay) / (by - ay) * (bx - ax));
        }
        xs.sort((a, b) => a - b);
        for (let i = 0; i + 1 < xs.length; i += 2) for (let x = lon2x(xs[i], Z); x <= lon2x(xs[i + 1], Z); x++) inne.add(x + "," + y);
      }
      // kantene: hver kantlinje legges inn flis for flis (fanger også øyer og nes smalere enn en flis)
      for (const r of ringer) for (let i = 1; i < r.length; i++) {
        const [ax, ay] = r[i - 1], [bx, by] = r[i], steg = Math.max(1, Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)) / 0.005));
        for (let k = 0; k <= steg; k++) inne.add(lon2x(ax + (bx - ax) * k / steg, Z) + "," + lat2y(ay + (by - ay) * k / steg, Z));
      }
      const ut = new Set(inne);
      for (const c of inne) { const [x, y] = c.split(",").map(Number); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) ut.add((x + dx) + "," + (y + dy)); }
      return ut;
    }
    // flisene for alle zoomnivåer opp til zmax: foreldrene til cellene
    function fliser(celler, zmax) {
      const ut = [];
      for (let z = 0; z <= Math.min(zmax, Z); z++) {
        const sk = Z - z, sett = new Set();
        for (const c of celler) { const i = c.indexOf(","); sett.add(z + "/" + (+c.slice(0, i) >> sk) + "/" + (+c.slice(i + 1) >> sk)); }
        for (const f of sett) ut.push(f);
      }
      return ut;
    }
    // kartrutene (kvadtre) som overlapper området: ned gjennom treet, bare der det finnes ruter
    function ruterI(idx, celler) {
      const [S, W, N, E] = idx.rot, L = idx.maksNiva, blader = idx.blader, ut = [];
      const harUnder = p => { let lo = 0, hi = blader.length; while (lo < hi) { const m = (lo + hi) >> 1; if (blader[m] < p) lo = m + 1; else hi = m; } return lo < blader.length && blader[lo].startsWith(p); };
      const treffer = (s, w, n, e) => {
        const x0 = lon2x(w, Z), x1 = lon2x(e, Z), y0 = lat2y(n, Z), y1 = lat2y(s, Z);
        if ((x1 - x0 + 1) * (y1 - y0 + 1) > 400) return true;   // stor rute: barna sjekkes
        for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) if (celler.has(x + "," + y)) return true;
        return false;
      };
      const gaa = (p, s, w, n, e) => {
        if (!harUnder(p) || !treffer(s, w, n, e)) return;
        if (idx.sett.has(p)) { ut.push(p); return; }
        if (p.length >= L) return;
        const mLat = (s + n) / 2, mLon = (w + e) / 2;
        gaa(p + "0", mLat, w, n, mLon); gaa(p + "1", mLat, mLon, n, e); gaa(p + "2", s, w, mLat, mLon); gaa(p + "3", s, mLon, mLat, e);
      };
      gaa("", S, W, N, E);
      return ut;
    }

    // ---- kommuner og fylker (Kartverket)
    const navnAv = o => o.kommunenavnNorsk || o.kommunenavn || o.fylkesnavn || o.navn || "";
    const nrAv = o => String(o.kommunenummer || o.fylkesnummer || o.nummer || "");
    async function hentListe(type) {
      if (lister[type] && lister[type].length) return lister[type];
      const d = await (await hentMedTid(GN + (type === "kommune" ? "kommuner" : "fylker"), {}, 10000)).json();
      const l = (Array.isArray(d) ? d : []).map(o => [nrAv(o), navnAv(o)]).filter(x => x[0] && x[1]).sort((a, b) => a[1].localeCompare(b[1], "nb"));
      if (l.length) { lister[type] = l; try { localStorage.setItem(LAGER + "-lister", JSON.stringify(lister)); } catch (e) {} }
      return l;
    }
    // ringene i svaret (MultiPolygon/Polygon, hvor i svaret de enn står), som [lon, lat]
    function ringerAv(d) {
      const ut = [];
      const er = a => Array.isArray(a) && a.length > 2 && Array.isArray(a[0]) && typeof a[0][0] === "number";
      const gaa = a => { if (!Array.isArray(a)) return; if (er(a)) { ut.push(a); return; } for (const b of a) gaa(b); };
      const finn = o => { if (!o || typeof o !== "object") return; if (o.coordinates) { gaa(o.coordinates); return; } for (const k in o) finn(o[k]); };
      finn(d);
      // lat først (EPSG:4258 som lat/lon): bytt
      return ut.map(r => r.map(p => p[0] > 50 && p[1] < 45 ? [p[1], p[0]] : [p[0], p[1]]));
    }
    async function hentFlate(type, nr) {
      const d = await (await hentMedTid(GN + (type === "kommune" ? "kommuner/" : "fylker/") + nr + "/omrade?utkoordsys=4258", {}, 30000)).json();
      const r = ringerAv(d.omrade || d);
      if (!r.length || !r[0].every(p => p[0] > -20 && p[0] < 45 && p[1] > 50 && p[1] < 82)) throw new Error(T("fant ikke grensen", "no boundary found"));
      return r;
    }

    // ---- hva et område består av: liste med { url, nokkel }
    async function flisMal() {
      let t = null;
      try { const s = kart.getSource("openmaptiles"); t = s && s.tiles && s.tiles[0]; } catch (e) {}
      if (!t) { const d = await (await hentMedTid("https://tiles.openfreemap.org/backup_planet", {}, 10000)).json(); t = d.tiles && d.tiles[0]; }
      if (!t) throw new Error(T("fant ikke kartflisene", "map tiles not found"));
      return t;
    }
    const flisNokkel = u => { const m = /^(https:\/\/tiles\.openfreemap\.org\/[^/]+)\/[^/]+\/(\d+\/\d+\/\d+\.pbf)$/.exec(u); return m ? m[1] + "/_/" + m[2] : u; };
    async function omradeCeller(o) {
      if (o.type === "radius") return cellerSirkel(o.lat, o.lon, o.r);
      return cellerFlate(await hentFlate(o.type, o.nr));
    }
    async function innhold(o, celler) {
      const ut = [];
      if (o.kart) {
        const mal = await flisMal();
        for (const f of fliser(celler, o.zmax)) { const [z, x, y] = f.split("/"); const u = mal.replace("{z}", z).replace("{x}", x).replace("{y}", y); ut.push({ url: u, nokkel: flisNokkel(u) }); }
        ut.push({ url: "https://tiles.openfreemap.org/backup_planet", nokkel: "https://tiles.openfreemap.org/backup_planet" });
        for (const f of ["Noto Sans Regular", "Noto Sans Bold", "Noto Sans Italic"]) for (const r of ["0-255", "256-511", "8192-8447"]) {
          const u = "https://tiles.openfreemap.org/fonts/" + encodeURIComponent(f) + "/" + r + ".pbf"; ut.push({ url: u, nokkel: u });
        }
      }
      if (o.data && RUTE_BASE) {
        const idx = await lesRuteIndeks();
        if (idx) {
          o.laget = idx.laget || "";
          const json = idx.format === "json";
          for (const k of ruterI(idx, celler)) { const u = RUTE_BASE + (k || "rot") + (json ? ".json.gz" : ".xml.gz"); ut.push({ url: u, nokkel: u, rute: true }); }
          ut.push({ url: RUTE_BASE + "indeks.json", nokkel: RUTE_BASE + "indeks.json", alltid: true });
        }
      }
      return ut;
    }

    // ---- anslag (før nedlasting) og ledig plass
    let anslagNr = 0;
    async function regnAnslag() {
      const nr = ++anslagNr; anslag = null; feil = ""; tegn();
      try {
        let celler;
        if (v.modus === "radius") { const c = kart.getCenter(); celler = cellerSirkel(c.lat, c.lng, v.r * 1000); flate = null; }
        else {
          const n = v.nr[v.modus]; if (!n) { anslag = null; tegn(); return; }
          const r = await hentFlate(v.modus, n); if (nr !== anslagNr) return;
          flate = r; celler = cellerFlate(r);
          visFlate(true);
        }
        const zmax = v.modus === "radius" ? 14 : NIVA.find(x => x[0] === v.niva)[2];
        let b = 0;
        if (lager.kart) { const per = new Map(); for (const f of fliser(celler, zmax)) { const z = +f.split("/")[0]; per.set(z, (per.get(z) || 0) + 1); } for (const [z, n] of per) b += n * FLIS_KB(z) * 1024; }
        if (lager.data && RUTE_BASE) { const idx = await lesRuteIndeks(); if (idx) b += ruterI(idx, celler).length * RUTE_KB * 1024; }
        // Wikipedia (tekst og bilder): grovt anslag per km² (flisens side regnes fra breddegraden)
        { const c0 = celler.values().next().value; if (c0) { const la = y2lat(+c0.split(",")[1] + .5, Z), km = 40075 / 2 ** Z * Math.cos(la * Math.PI / 180); b += celler.size * km * km * WIKI_KB_KM2 * 1024; } }
        if (nr !== anslagNr) return;
        // gate-nivå til sammenligning (kommune/fylke)
        let gate = null;
        if (v.modus !== "radius" && v.niva !== "gate" && lager.kart) { gate = b; for (const f of fliser(celler, 14)) { const z = +f.split("/")[0]; if (z > zmax) gate += FLIS_KB(z) * 1024; } }
        anslag = { b, gate };
      } catch (e) { if (nr === anslagNr) feil = (e && e.message) || String(e); }
      if (nr === anslagNr) tegn();
    }
    async function plass() {
    }

    // ---- nedlasting
    const nettType = () => { const c = navigator.connection; return c && c.type; };
    const paaWifi = () => { const t = nettType(); return !t || t === "wifi" || t === "ethernet"; };
    // ---- Wikipedia for området: artiklene med posisjon (per z12-flis, delt opp der det er over 500), innledningen og bildet til
    // hver artikkel, og det appen bruker fra Wikidata. Lagres i «rm-ned» med nøkler appen (jsonLagret) og service workeren slår opp.
    const WGEO = "https://rundt-meg.lokal/wgeo/", WD = "https://rundt-meg.lokal/wd/", WD_EGENSKAPER = ["P31", "P11693", "P10689", "P402", "P6375"];
    const IKKE_ART = /^(city|adm1st|adm2nd|adm3rd|country|state|region|event)$/;
    const geoUrl = (l, lat, lon, r) => "https://" + l + ".wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=geosearch&ggslimit=500&ggsradius=" + r + "&ggscoord=" + lat + "|" + lon + "&prop=coordinates|pageprops&ppprop=wikibase_item&colimit=500&coprop=type|dim";
    const introUrl = (l, t) => "https://" + l + ".wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=extracts|pageimages&exintro=1&explaintext=1&pithumbsize=640&titles=" + encodeURIComponent(t);
    async function hentJ(u) {
      let siste = null;
      for (let forsok = 0; forsok < 3; forsok++) {
        try { const r = await hentMedTid(u, {}, 20000); if (r.ok) return await r.json(); siste = new Error("HTTP " + r.status); if (r.status === 404) break; }
        catch (e) { siste = e; if (navigator.onLine === false) throw e; }
        await new Promise(ok => setTimeout(ok, 800 * (forsok + 1)));
      }
      throw siste;
    }
    async function geoFlis(l, z, x, y) {
      const n = y2lat(y, z), s = y2lat(y + 1, z), w = x2lon(x, z), e = x2lon(x + 1, z), lat = (n + s) / 2, lon = (w + e) / 2;
      const r = Math.min(10000, Math.ceil(avstand({ lat, lon }, { lat: n, lon: w }) + 50));
      const d = await hentJ(geoUrl(l, lat.toFixed(5), lon.toFixed(5), r));
      const pages = Object.values((d.query && d.query.pages) || {});
      if (pages.length >= 500 && z < 15) { const ut = []; for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) ut.push(...await geoFlis(l, z + 1, 2 * x + dx, 2 * y + dy)); return ut; }
      return pages.filter(pg => { const k = pg.coordinates && pg.coordinates[0]; return k && k.lat <= n && k.lat > s && k.lon >= w && k.lon < e; });
    }
    async function lastNedWiki(c, celler, j, dato, tving, nokler) {
      const hode = n => ({ headers: { "content-type": "application/json", "x-lagret": dato, "x-storrelse": String(n) } });
      // hvert steg har sin faste del av fremdriftslinja (fra–til %), så prosenten bare går oppover selv om stegene legger til nye deler
      const kjor = async (liste, fn, fra, til) => {
        j.totalt += liste.length; let i = 0, sistTegnet = 0, gjort = 0;
        await Promise.all(Array.from({ length: 4 }, async () => {
          while (!j.stopp && i < liste.length) {
            const x = liste[i++];
            if (lager.wifi && !paaWifi()) { j.stopp = true; feil = T("Stoppet – ikke på Wi-Fi", "Stopped – not on Wi-Fi"); break; }
            try { await fn(x); } catch (e) { if (navigator.onLine === false) { j.stopp = true; feil = T("Mistet nettet", "Connection lost"); } }
            j.ferdige++; gjort++; j.pst = Math.max(j.pst, Math.floor(fra + (til - fra) * gjort / liste.length));
            if (Date.now() - sistTegnet > 400) { sistTegnet = Date.now(); j.o.bytes = j.bytes; tegnFremdrift(); }
          }
        }));
        j.pst = Math.max(j.pst, til);
      };
      // 1) artiklene med posisjon, per z12-flis og språk
      const t12 = new Set(); for (const k of celler) { const i = k.indexOf(","); t12.add((+k.slice(0, i) >> 2) + "," + (+k.slice(i + 1) >> 2)); }
      const artikler = new Map();
      await kjor(WIKI_SPRAK.flatMap(l => [...t12].map(t => [l, t])), async ([l, t]) => {
        const [x, y] = t.split(",").map(Number), key = WGEO + l + "/" + x + "/" + y; nokler.push(key);
        let pages = null;
        const har = !tving && await c.match(key);
        if (har) pages = (await har.json()).pages || [];
        else { pages = await geoFlis(l, 12, x, y); const tekst = JSON.stringify({ pages }); await c.put(key, new Response(tekst, hode(tekst.length))); j.bytes += tekst.length; }
        const m = artikler.get(l) || new Map(); artikler.set(l, m);
        for (const pg of pages) { const k = pg.coordinates[0]; if (IKKE_ART.test(k.type || "") || +k.dim > 5000) continue; m.set(pg.title, pg.pageprops && pg.pageprops.wikibase_item); }
      }, 80, 85);
      if (j.stopp) return;
      // 2) innledning og bilde, 20 artikler per spørring; lagres under adressen appen bruker for én artikkel
      const bilder = new Set(), qs = new Set(), intro = [];
      for (const [l, m] of artikler) {
        const mangler = [];
        for (const [t, q] of m) {
          if (q) qs.add(q);
          const k = dataNokkel(introUrl(l, t)); nokler.push(k);
          const h = !tving && await c.match(k);
          if (h) { try { const pg = Object.values((await h.json()).query.pages)[0]; if (pg && pg.thumbnail) bilder.add(pg.thumbnail.source); } catch (e) {} continue; }
          mangler.push(t);
        }
        for (let i = 0; i < mangler.length; i += 20) intro.push([l, mangler.slice(i, i + 20)]);
      }
      await kjor(intro, async ([l, tt]) => {
        const d = await hentJ("https://" + l + ".wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=extracts|pageimages&exintro=1&explaintext=1&exlimit=20&pithumbsize=640&pilimit=20&titles=" + encodeURIComponent(tt.join("|")));
        const q = d.query || {}, norm = new Map(), red = new Map();
        for (const x of q.normalized || []) norm.set(x.from, x.to);
        for (const x of q.redirects || []) red.set(x.from, x.to);
        const avTittel = new Map(Object.values(q.pages || {}).map(pg => [pg.title, pg]));
        for (const t of tt) {
          let f = norm.get(t) || t; f = red.get(f) || f;
          const pg = avTittel.get(f); if (!pg || !pg.extract) continue;
          const tekst = JSON.stringify({ query: { pages: { [pg.pageid]: pg } } });
          await c.put(dataNokkel(introUrl(l, t)), new Response(tekst, hode(tekst.length))); j.bytes += tekst.length;
          if (pg.thumbnail) bilder.add(pg.thumbnail.source);
        }
      }, 85, 93);
      if (j.stopp) return;
      // 3) Wikidata: bare egenskapene appen bruker (hva artikkelen er, OSM-id, adresse)
      const qMangler = [];
      for (const q of qs) { const k = WD + q; nokler.push(k); if (!tving && await c.match(k)) continue; qMangler.push(q); }
      const qBiter = []; for (let i = 0; i < qMangler.length; i += 50) qBiter.push(qMangler.slice(i, i + 50));
      await kjor(qBiter, async ids => {
        const d = await hentJ("https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&origin=*&props=claims&ids=" + ids.join("|"));
        for (const [id, e] of Object.entries(d.entities || {})) {
          const claims = {};
          for (const p of WD_EGENSKAPER) if (e.claims && e.claims[p]) claims[p] = e.claims[p].map(x => ({ mainsnak: { datavalue: x.mainsnak && x.mainsnak.datavalue } }));
          const tekst = JSON.stringify({ id, claims }); await c.put(WD + id, new Response(tekst, hode(tekst.length))); j.bytes += tekst.length;
        }
      }, 93, 95);
      if (j.stopp) return;
      // 4) bildene (service workeren ser i «rm-ned» før nettet)
      const bl = [];
      for (const u of bilder) { nokler.push(u); if (!tving && await c.match(u)) continue; bl.push(u); }
      await kjor(bl, async u => {
        const r = await ekteFetch(u, { mode: "cors", credentials: "omit", cache: "reload" }); if (!r.ok) return;
        const blob = await r.blob();
        await c.put(u, new Response(blob, { headers: { "content-type": r.headers.get("content-type") || "image/jpeg", "x-lagret": dato, "x-storrelse": String(blob.size) } })); j.bytes += blob.size;
      }, 95, 100);
    }
    async function lastNed(o, tving) {
      if (jobb) return;
      if (navigator.onLine === false) { feil = T("Ingen nett nå", "No connection now"); tegn(); return; }
      if (lager.wifi && !paaWifi()) { feil = T("Ikke på Wi-Fi", "Not on Wi-Fi"); tegn(); return; }
      feil = "";
      const j = jobb = { o, ferdige: 0, totalt: 0, pst: 0, stopp: false, bytes: 0 };
      o.status = "pagar"; lagre(); tegn(); knappTittel();
      let las = null;
      try { las = await navigator.wakeLock.request("screen"); } catch (e) {}
      try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
      try {
        const c = await caches.open(NED);
        const celler = await omradeCeller(o);
        const liste = await innhold(o, celler);
        // lista over hva området består av, lagres først (sletting fungerer også for et avbrutt område)
        await c.put(LISTE_URL + o.id + ".json", new Response(JSON.stringify(liste.map(x => x.nokkel)), { headers: { "content-type": "application/json" } }));
        j.totalt = liste.length;
        const dato = String(Date.now());
        let i = 0, sistTegnet = 0, feilet = 0;
        const arbeider = async () => {
          while (!j.stopp && i < liste.length) {
            const x = liste[i++];
            if (lager.wifi && !paaWifi()) { j.stopp = true; feil = T("Stoppet – ikke på Wi-Fi", "Stopped – not on Wi-Fi"); break; }
            try {
              if (!tving && !x.alltid) { const har = await c.match(x.nokkel); if (har) { j.bytes += +(har.headers.get("x-storrelse") || 0); j.ferdige++; continue; } }
              let svar = null;
              for (let forsok = 0; forsok < 3 && !svar; forsok++) {
                try { const r = await ekteFetch(x.url, tving ? { cache: "reload" } : {}); if (r.ok) svar = r; else if (r.status === 404) break; } catch (e) { if (navigator.onLine === false) throw e; }
                if (!svar) await new Promise(ok => setTimeout(ok, 800 * (forsok + 1)));
              }
              if (!svar) { feilet++; j.ferdige++; continue; }
              const blob = await svar.blob();
              await c.put(x.nokkel, new Response(blob, { headers: { "content-type": svar.headers.get("content-type") || "application/octet-stream", "x-lagret": dato, "x-storrelse": String(blob.size) } }));
              j.bytes += blob.size; j.ferdige++;
            } catch (e) { j.stopp = true; feil = navigator.onLine === false ? T("Mistet nettet", "Connection lost") : (e && e.message) || String(e); }
            j.pst = Math.max(j.pst, Math.floor(80 * j.ferdige / j.totalt)); // kartet og rutene er 0–80 %, Wikipedia resten
            if (Date.now() - sistTegnet > 400) { sistTegnet = Date.now(); o.bytes = j.bytes; tegnFremdrift(); }
          }
        };
        await Promise.all(Array.from({ length: 6 }, arbeider));
        // Wikipedia for området; lista over hva området består av, får med de nye delene (også når det avbrytes underveis)
        if (!j.stopp) {
          const nokler = [];
          try { await lastNedWiki(c, celler, j, dato, tving, nokler); }
          finally { await c.put(LISTE_URL + o.id + ".json", new Response(JSON.stringify([...new Set(liste.map(x => x.nokkel).concat(nokler))]), { headers: { "content-type": "application/json" } })); }
        }
        o.bytes = j.bytes;
        if (j.ferdige >= j.totalt && !j.stopp) { o.status = "ferdig"; o.dato = Date.now(); if (feilet) feil = feilet + " " + T("deler kunne ikke hentes", "parts could not be fetched"); }
        else { o.status = "avbrutt"; o.ferdige = j.ferdige; o.totalt = j.totalt; }
      } catch (e) { o.status = "avbrutt"; feil = (e && e.message) || String(e); }
      try { if (las) las.release(); } catch (e) {}
      jobb = null; lagre(); knappTittel(); await plass(); tegn();
    }
    async function slett(o) {
      const c = await caches.open(NED);
      const les = async x => { try { const r = await c.match(LISTE_URL + x.id + ".json"); return r ? await r.json() : []; } catch (e) { return []; } };
      const mine = await les(o), andre = new Set();
      for (const x of lager.omrader) if (x !== o) for (const k of await les(x)) andre.add(k);
      for (const k of mine) if (!andre.has(k)) await c.delete(k);
      await c.delete(LISTE_URL + o.id + ".json");
      lager.omrader = lager.omrader.filter(x => x !== o); lagre(); knappTittel(); await plass(); tegn();
    }
    // automatisk oppdatering: områder eldre enn en uke, når telefonen sier at den er på Wi-Fi (ukjent nettype: ikke automatisk)
    const gammel = o => o.status === "ferdig" && Date.now() - (o.dato || 0) > 7 * 864e5;
    setTimeout(async () => {
      if (!lager.auto || navigator.onLine === false || !["wifi", "ethernet"].includes(nettType())) return;
      for (const o of lager.omrader.slice()) if (gammel(o) && !jobb) await lastNed(o, true);
    }, 30000);

    // ---- kartet: området tegnes mens kortet er åpent
    function sirkel(lat, lon, m) {
      const { dLat, dLon } = meterTilGrader(lat, m), p = [];
      for (let i = 0; i <= 64; i++) { const a = i / 64 * 2 * Math.PI; p.push([lon + Math.cos(a) * dLon, lat + Math.sin(a) * dLat]); }
      return [p];
    }
    function settKart(ringer) {
      try {
        const data = { type: "FeatureCollection", features: ringer ? [{ type: "Feature", properties: {}, geometry: { type: "MultiPolygon", coordinates: ringer.map(r => [r]) } }] : [] };
        const s = kart.getSource("uten-nett");
        if (s) { s.setData(data); return; }
        if (!ringer) return;
        kart.addSource("uten-nett", { type: "geojson", data });
        kart.addLayer({ id: "uten-nett-flate", type: "fill", source: "uten-nett", paint: { "fill-color": "#1a73e8", "fill-opacity": .1 } });
        kart.addLayer({ id: "uten-nett-kant", type: "line", source: "uten-nett", paint: { "line-color": "#1a73e8", "line-width": 2 } });
      } catch (e) {}
    }
    // kartet tilpasses området uten å røre appens padding (den holder jeg-ikonet i den synlige delen av kartet)
    function tilpass(w, s, e, n) {
      try {
        const p = kart.getPadding(), x = 24;
        const cam = kart.cameraForBounds([[w, s], [e, n]], { padding: { top: p.top + x, bottom: p.bottom + x, left: p.left + x, right: p.right + x } });
        if (cam) kart.easeTo({ center: [(w + e) / 2, (s + n) / 2], zoom: cam.zoom, duration: 400 });
      } catch (err) {}
    }
    function visSirkel(tilpass_) {
      if (panel.hidden || v.modus !== "radius") return;
      const c = kart.getCenter(); settKart(sirkel(c.lat, c.lng, v.r * 1000));
      if (tilpass_) { const { dLat, dLon } = meterTilGrader(c.lat, v.r * 1000); tilpass(c.lng - dLon, c.lat - dLat, c.lng + dLon, c.lat + dLat); }
    }
    function visFlate(tilpass_) {
      if (panel.hidden || v.modus === "radius" || !flate) return;
      settKart(flate);
      if (tilpass_) {
        let s = 90, n = -90, w = 180, e = -180;
        for (const r of flate) for (const [lo, la] of r) { if (la < s) s = la; if (la > n) n = la; if (lo < w) w = lo; if (lo > e) e = lo; }
        tilpass(w, s, e, n);
      }
    }
    let flyttVent = 0;
    kart.on("move", () => { if (!panel.hidden && v.modus === "radius") visSirkel(false); });
    kart.on("moveend", () => { if (panel.hidden || v.modus !== "radius" || jobb) return; clearTimeout(flyttVent); flyttVent = setTimeout(regnAnslag, 300); });

    // ---- kortet
    const dag = t => new Date(t).toLocaleDateString(EN ? "en-GB" : "nb-NO", { day: "numeric", month: "short" });
    const seg = (navn, liste, valgt, kl) => '<div class="' + (kl || "unSeg") + '">' + liste.map(([k, t]) => '<button type="button" data-' + navn + '="' + k + '"' + (k === valgt ? ' class="paa"' : "") + ">" + esc(t) + "</button>").join("") + "</div>";
    const bryter = (k, paa, t) => '<label class="unBr"><input type="checkbox" data-innst="' + k + '"' + (paa ? " checked" : "") + "><span>" + esc(t) + "</span></label>";
    let apenMeny = null;   // området der «···» er åpnet
    function omradeRad(o) {
      const her = jobb && jobb.o === o, g = gammel(o);
      const farge = her ? "blaa" : o.status === "avbrutt" ? "graa" : g ? "gul" : "gronn";
      let under;
      if (her) under = jobb.pst + " % · " + mb(jobb.bytes) + '<span class="unFrem"><i style="width:' + jobb.pst + '%"></i></span>';
      else if (o.status === "avbrutt") under = T("Avbrutt", "Interrupted") + " · " + mb(o.bytes || 0);
      else under = mb(o.bytes || 0) + " · " + dag(o.dato) + (g ? " · " + T("gammel", "old") : "");
      const hoyre = her ? '<button type="button" class="unX" data-stopp="' + o.id + '" aria-label="' + T("Stopp", "Stop") + '">×</button>'
        : '<button type="button" class="unMer" data-mer="' + o.id + '" aria-label="' + T("Mer", "More") + '">···</button>';
      const meny = !her && apenMeny === o.id ? '<div class="unValg">' + (o.status === "avbrutt" ? '<button type="button" data-fortsett="' + o.id + '">' + T("Fortsett", "Continue") + "</button>"
        : '<button type="button" data-oppdater="' + o.id + '">' + T("Oppdater", "Update") + "</button>") + '<button type="button" class="unRod" data-slett="' + o.id + '">' + T("Slett", "Delete") + "</button></div>" : "";
      return '<div class="unOmr" data-omr="' + o.id + '"><span class="unPrikk ' + farge + '"></span><div class="unOmrTekst"><b>' + esc(o.navn) + "</b><small>" + under + "</small></div>" + hoyre + "</div>" + meny;
    }
    function tegnFremdrift() {
      knappTittel();
      if (panel.hidden || !jobb) return;
      const el = panel.querySelector('[data-omr="' + jobb.o.id + '"] small');
      if (el) el.innerHTML = jobb.pst + " % · " + mb(jobb.bytes) + '<span class="unFrem"><i style="width:' + jobb.pst + '%"></i></span>';
    }
    function tegn() {
      if (panel.hidden) return;
      const ca = anslag ? "≈ " + mb(anslag.b) : (v.modus !== "radius" && !v.nr[v.modus]) ? "" : "…";
      const knapp = '<button type="button" class="unLast"' + (!jobb && anslag ? "" : " disabled") + ">" + T("Last ned", "Download") + "</button>";
      let h = '<div class="unHode"><span class="unIk">' + IKON + "</span><b>" + T("Uten nett", "Offline") + '</b><button type="button" class="unLukk" aria-label="' + T("Lukk", "Close") + '">×</button></div>';
      h += seg("modus", [["radius", "Radius"], ["kommune", T("Kommune", "Municipality")], ["fylke", T("Fylke", "County")]], v.modus);
      if (v.modus === "radius") {
        h += '<div class="unStor"><b>' + v.r + "<small>km</small></b><span>" + ca + "</span></div>";
        h += '<input type="range" min="1" max="25" step="1" value="' + v.r + '" class="unRadius" aria-label="Radius" style="--p:' + ((v.r - 1) / 24 * 100) + '%">';
        h += knapp;
      } else {
        const l = lister[v.modus];
        h += '<select class="unVelg">' + (l ? '<option value="">' + T("Velg …", "Choose …") + "</option>" + l.map(([n, t]) => '<option value="' + esc(n) + '"' + (n === v.nr[v.modus] ? " selected" : "") + ">" + esc(t) + "</option>").join("") : '<option value="">…</option>') + "</select>";
        h += seg("niva", NIVA.map(x => [x[0], x[1]]), v.niva, "unBrikker");
        h += '<div class="unLinje"><span>' + ca + "</span>" + knapp + "</div>";
      }
      if (feil) h += '<div class="unFeil">' + esc(feil) + "</div>";
      if (lager.omrader.length) h += '<div class="unOmrader">' + lager.omrader.map(omradeRad).join("") + "</div>";
      h += '<div class="unFot">' + bryter("wifi", lager.wifi, T("Bare Wi-Fi", "Wi-Fi only")) + bryter("auto", lager.auto, T("Oppdater selv", "Auto-update")) + "</div>";
      panel.innerHTML = h;
      plasser();
    }
    async function velgModus(m) {
      v.modus = m; anslag = null; flate = null; settKart(null); tegn();
      if (m === "radius") { visSirkel(true); regnAnslag(); return; }
      try { await hentListe(m); } catch (e) { feil = T("Fikk ikke hentet lista", "Could not load the list"); }
      // forhåndsvalg: kommunen/fylket der kartets midtpunkt er
      if (!v.nr[m]) {
        try {
          const c = kart.getCenter();
          if (!minKom || avstand(minKom.pos, { lat: c.lat, lon: c.lng }) > 5000) minKom = { pos: { lat: c.lat, lon: c.lng }, d: await (await hentMedTid(GN + "punkt?nord=" + c.lat + "&ost=" + c.lng + "&koordsys=4258", {}, 8000)).json() };
          v.nr[m] = String((m === "kommune" ? minKom.d.kommunenummer : minKom.d.fylkesnummer) || "");
        } catch (e) {}
      }
      if (v.modus !== m) return;
      tegn(); regnAnslag();
    }
    async function nyttOmrade() {
      const c = kart.getCenter(), id = Date.now().toString(36);
      let navn;
      if (v.modus === "radius") {
        let sted = "";
        try { const d = await (await hentMedTid(GN + "punkt?nord=" + c.lat + "&ost=" + c.lng + "&koordsys=4258", {}, 6000)).json(); sted = d.kommunenavn || ""; } catch (e) {}
        navn = (sted || T("Område", "Area")) + " · " + v.r + " km";
        return { id, navn, type: "radius", lat: c.lat, lon: c.lng, r: v.r * 1000, zmax: 14, kart: lager.kart, data: lager.data, bytes: 0 };
      }
      const t = (lister[v.modus] || []).find(x => x[0] === v.nr[v.modus]);
      navn = (t ? t[1] : v.nr[v.modus]) + " · " + NIVA.find(x => x[0] === v.niva)[1].toLowerCase() + T("-nivå", " level");
      return { id, navn, type: v.modus, nr: v.nr[v.modus], zmax: NIVA.find(x => x[0] === v.niva)[2], kart: lager.kart, data: lager.data, bytes: 0 };
    }
    panel.addEventListener("input", e => {
      const r = e.target.closest(".unRadius"); if (!r) return;
      v.r = +r.value; r.style.setProperty("--p", ((v.r - 1) / 24 * 100) + "%");
      const b = panel.querySelector(".unStor b"); if (b) b.innerHTML = v.r + "<small>km</small>";
      visSirkel(false);
    });
    panel.addEventListener("change", async e => {
      const t = e.target;
      if (t.closest(".unRadius")) { visSirkel(true); regnAnslag(); return; }
      if (t.closest(".unVelg")) { v.nr[v.modus] = t.value; flate = null; settKart(null); regnAnslag(); return; }
      if (t.dataset.innst) { lager[t.dataset.innst] = t.checked; lagre(); }
    });
    panel.addEventListener("click", async e => {
      const t = e.target;
      if (t.closest(".unLukk")) { lukk(); return; }
      const m = t.closest("[data-modus]"); if (m) { if (m.dataset.modus !== v.modus) velgModus(m.dataset.modus); return; }
      const n = t.closest("[data-niva]"); if (n) { if (n.dataset.niva !== v.niva) { v.niva = n.dataset.niva; regnAnslag(); } return; }
      if (t.closest(".unLast")) { if (jobb || !anslag) return; const o = await nyttOmrade(); lager.omrader.unshift(o); lagre(); lastNed(o, false); return; }
      const finn = k => lager.omrader.find(x => x.id === t.closest("[data-" + k + "]").dataset[k]);
      if (t.closest("[data-stopp]")) { if (jobb) jobb.stopp = true; return; }
      if (t.closest("[data-mer]")) { const id = t.closest("[data-mer]").dataset.mer; apenMeny = apenMeny === id ? null : id; tegn(); return; }
      if (t.closest("[data-fortsett]")) { const o = finn("fortsett"); apenMeny = null; if (o) lastNed(o, false); return; }
      if (t.closest("[data-oppdater]")) { const o = finn("oppdater"); apenMeny = null; if (o) lastNed(o, true); return; }
      if (t.closest("[data-slett]")) { const o = finn("slett"); if (o && !(jobb && jobb.o === o)) slett(o); return; }
    });
    function apne() {
      try { if (window.lukkMenyNaa) window.lukkMenyNaa(); } catch (e) {}
      if (window.lukkHotspots) window.lukkHotspots();
      if (window.lukkTerrengRute) window.lukkTerrengRute();
      panel.hidden = false; document.body.classList.add("utenNettModus"); feil = "";
      tegn(); plasser(); window.scrollTo(0, 0);
      plass().then(tegn);
      if (v.modus === "radius") { visSirkel(true); regnAnslag(); } else velgModus(v.modus);
    }
    function lukk() { panel.hidden = true; document.body.classList.remove("utenNettModus"); settKart(null); anslagNr++; }
    window.apneUtenNett = apne; window.lukkUtenNett = () => { if (!panel.hidden) lukk(); };
    // krysset i søkefeltet lukker kortet (som for de andre funksjonene)
    document.addEventListener("click", e => {
      if (panel.hidden || !e.target.closest || !e.target.closest("#sokLukk") || document.body.classList.contains("menyApen")) return;
      const inp = document.getElementById("sok"); if (inp && inp.value) return;
      e.preventDefault(); e.stopImmediatePropagation(); lukk();
    }, true);
  })();
}

  // ===== HELT KART: kartet dekker hele skjermen (ett sammenhengende kart), kortet skjules; menylinjen og alle ikonene ligger gjennomsiktig oppå.
  // Slås av og på med samme valg i menyen. Huskes ikke mellom lasting. =====
  (function () {
    const b = VK.heltKartKnapp; if (!b) return;
    b.addEventListener("click", () => {
      if (document.body.classList.contains("panel")) return;   // ikke inne i høyre meny
      const paa = !document.body.classList.contains("heltKart");
      document.body.classList.toggle("heltKart", paa);
      b.setAttribute("aria-pressed", String(paa)); b.classList.toggle("paa", paa);
      if (paa) window.scrollTo(0, 0);
      window.dispatchEvent(new Event("resize"));
    });
  })();
  // ===== MOBIL: menylinje. Fullskjerm fast til venstre; søkefeltet er menyen (ingen egen menyknapp). Fanene og verktøyknappene i #topp
  // vises ikke: de er bryterne menyen trykker på og leser tilstanden fra. =====
  (function () {
    const topp = document.getElementById("topp");
    const lag = (id, tittel, html) => { const b = document.createElement("button"); b.type = "button"; b.id = id; b.title = tittel; b.setAttribute("aria-label", tittel); b.innerHTML = html; return b; };
    // fanens farge (rammer, valg) følger fanen som er valgt
    document.getElementById("faner").addEventListener("click", () => setTimeout(() => { const b = document.querySelector("#faner button.paa"); const F = { steder: "#f4511e", adresser: "#e8a600", stier: "#2e7d32", transport: "#00897b", lokalhistorie: "#8d5a2b", historie: "#7b1fa2", bilder: "#d81b60" }; document.body.style.setProperty("--faneFarge", document.body.classList.contains("ingenFane") ? "#5f6368" : F[b && b.dataset.fane] || "#1a73e8"); }, 0));
    const lukk = lag("sokLukk", "Lukk søket", '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>');
    const faner = document.getElementById("faner"); if (faner) topp.appendChild(faner);
    // navnet vises ikke på fanen, men som verktøytips og for skjermlesere
    const FN = { steder: "Steder", adresser: "Adresser", stier: "Stier", transport: "Transport", lokalhistorie: "Kultur", historie: "Historie", bilder: "Bilder" };
    if (faner) faner.querySelectorAll("button[data-fane]").forEach(b => { b.title = FN[b.dataset.fane] || ""; b.setAttribute("aria-label", b.title); });
    const inp = document.getElementById("sok");
    // X: tømmer søket (avslutter det, tilbake til min posisjon) og lukker feltet
    // X: står det noe i søkefeltet, tømmes det og menyen kommer tilbake; er feltet tomt, lukkes alt
    // X: står det noe i feltet, tømmes det (menyen kommer tilbake); er feltet tomt, lukkes menyen
    lukk.addEventListener("pointerdown", e => e.preventDefault()); // tar ikke fokus fra feltet
    lukk.addEventListener("click", e => {
      e.preventDefault();
      try { skjulForslag(); } catch (err) {}
      if (inp.value) { inp.value = ""; inp.dispatchEvent(new Event("input")); tomt(); inp.focus(); return; }
      if (document.body.classList.contains("menyApen")) lukkMeny();
      inp.blur();
    });
    // ---- nedtrekksmenyen ----
    const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const bar = document.getElementById("sokBar");
    const liste = document.createElement("ul"); liste.id = "menyListe"; liste.setAttribute("role", "menu");
    topp.appendChild(liste);
    bar.appendChild(lukk); // X inne i søkefeltet (vises når det står noe der)
    { const st = document.getElementById("statusKnapp"); if (st) bar.prepend(st); } // status-pæren inne i søkefeltet, til venstre
    const FANE_IK = {
      steder: '<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"/>',
      adresser: '<path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"/>',
      stier: '<path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4z"/><path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5"/>',
      transport: '<path d="M4 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M16 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 17h-2v-11a1 1 0 0 1 1 -1h14a5 7 0 0 1 5 7v5h-2m-4 0h-8"/><path d="M16 5l1.5 7l4.5 0"/><path d="M2 10l15 0"/><path d="M7 5l0 5"/><path d="M12 5l0 5"/>',
      lokalhistorie: '<path d="M3 21l18 0"/><path d="M3 10l18 0"/><path d="M5 6l7 -3l7 3"/><path d="M4 10l0 11"/><path d="M20 10l0 11"/><path d="M8 14l0 3"/><path d="M12 14l0 3"/><path d="M16 14l0 3"/>',
      historie: '<path d="M12 8l0 4l2 2"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/>',
      bilder: '<path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2"/><path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>' };
    window.faneIkonSti = FANE_IK;   // fanens ikon i «På kartet»-rammen
    const firkant = (bg, fg, inni) => '<span class="mIk" style="background:' + bg + ";color:" + fg + '">' + inni + "</span>";
    const rad = (ik, navn, under, data, tall, farge) => '<li role="menuitem" ' + data + ">" + ik + '<span class="fTekst"><span class="fNavn">' + esc(navn) + "</span>" + (under ? "<small>" + esc(under) + "</small>" : "") + "</span>" + (tall != null ? '<span class="mTall" style="background:' + farge[0] + ";color:" + farge[1] + '">' + esc(tall) + "</span>" : "") + "</li>";
    const VERKTOY_MENY = [["utenNettKnapp", EN ? "Offline" : "Uten nett"]];
    // trippelknapp (én rad, tre deler): jeg-ikonet, fotspor og retning
    function trippelRad() {
      const del = (id, navn) => {
        const b = VK[id] || document.getElementById(id); if (!b) return "";
        let under = "";
        if (id === "pekerKnapp") under = b.textContent.trim();
        else { const tt = b.getAttribute("title") || "", k = tt.indexOf(":"), tr = b.getAttribute("aria-pressed"); under = k > 0 ? tt.slice(k + 1).split(" (")[0].trim() : tr === "true" ? "På" : tr === "false" ? "Av" : ""; }
        const paa = (b.classList.contains("paa") || b.getAttribute("aria-pressed") === "true");
        // fargen bak hullene i ikonet følger knappen
        const sv = b.querySelector("svg"); let inni = "";
        if (sv) { const c = sv.cloneNode(true); c.setAttribute("width", "14"); c.setAttribute("height", "14"); c.removeAttribute("class"); inni = c.outerHTML.replace(/#f1f3f4/gi, paa ? "#1a73e8" : "#5f6368"); }
        return '<span class="mDel' + (paa ? " paa" : "") + '" role="menuitem" data-verktoy="' + id + '">' + firkant(paa ? "#1a73e8" : "#5f6368", "#fff", inni) + '<span class="fTekst"><span class="fNavn">' + esc(navn) + "</span><small>" + esc(under) + "</small></span></span>";
      };
      // Kompass har ingen knapp utenfor menyen: menyvalget slår laget av/på direkte
    const himmelDel = () => { const paa = window.himmelPaa && window.himmelPaa();
      return '<span class="mDel' + (paa ? " paa" : "") + '" role="menuitem" data-himmel="1">' + firkant(paa ? "#1a73e8" : "#5f6368", "#fff", '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><path d="M14.5 9.5l-4 1.5l-1.5 4l4 -1.5z"/></svg>') + '<span class="fTekst"><span class="fNavn">' + esc(EN ? "Compass" : "Kompass") + "</span><small>" + esc(!paa ? (EN ? "Off" : "Av") : window.retningOppPaa && window.retningOppPaa() ? (EN ? "Heading up" : "Retning opp") : (EN ? "North up" : "Nord opp")) + "</small></span></span>"; };
    const bryterDel = (paa, data, navn, ik, under, ute) => '<span class="mDel' + (paa ? " paa" : "") + (ute ? " ute" : "") + '" role="menuitem" ' + data + ">" + firkant(paa ? "#1a73e8" : "#5f6368", "#fff", '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">' + ik + "</svg>") +
      '<span class="fTekst"><span class="fNavn">' + navn + "</span><small>" + (under || (paa ? "På" : "Av")) + "</small></span></span>";
    const vippDel = () => bryterDel(window.vippKartPaa && window.vippKartPaa(), 'data-vipp="1"', "Vipp kart", '<path d="M6 7h12l4 11H2z"/><path d="M12 7v11M4 12.5h16"/>');
    const laasDel = () => { const r = window.retningLaas ? window.retningLaas() : { kan: false, paa: false };
      return bryterDel(r.paa, 'data-laas="1"', "Lås skjermretning", '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', r.kan ? "" : "Støttes ikke her", !r.kan); };
    const folgDel = () => bryterDel(window.folgErPaa && window.folgErPaa(), 'data-folg="1"', "Følg meg", '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="7"/>');
    const kameraDel = () => bryterDel(window.kameraErPaa && window.kameraErPaa(), 'data-kamera="1"', "Nært 3D", '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>');
    // dobbeltknapp: jeg-ikonet og retningen hører sammen; fotspor har egen rad
      return '<li class="mTrippel" role="presentation">' + del("huskKnapp", "Lagret") + del("pekerKnapp", "Retning") + "</li>" +
        '<li class="mTrippel" role="presentation">' + del("fotsporKnapp", "Fotspor") + del("linjalKnapp", "Linjal") + "</li>" +
        '<li class="mTrippel" role="presentation">' + del("morkKnapp", "Mørk") + del("kartKnapp", "Karttype") + "</li>" +
        '<li class="mTrippel" role="presentation">' + del("heltKartKnapp", "Helt kart") + himmelDel() + "</li>" +
        '<li class="mTrippel" role="presentation">' + vippDel() + kameraDel() + "</li>" +
        '<li class="mTrippel" role="presentation">' + laasDel() + folgDel() + "</li>";
    }
    // status: øverst i menyen; trykk viser statusdetaljene inne i menyen (ikke i en linje utenfor)
    const fersk = document.getElementById("ferskRad");
    let statusVis = false;
    const ferskHjem = () => {};
    // to atskilte menyer: status-pæren åpner bare status, søkefeltet åpner faner og verktøy
    let statusModus = false;
    // kategorier: andre trykk i søkefeltet mens menyen er åpen viser alle underkategoriene (gruppert); trykk på en søker etter den
    let katModus = false;
    let gaterOmr = null, gaterHentes = false;   // veiene i området (Adresser), hentet når lista vises; glemmes etter ett minutt
    const aktivFane = () => { const b = document.querySelector("#faner button.paa"); return (b && b.dataset.fane) || "steder"; };
    // menyen tegnes på nytt når en fane er ferdig hentet (bare mens fanelista vises)
    // menyen tegnes på nytt når noe endrer seg (f.eks. når en fane er ferdig hentet); rulleposisjonen beholdes, så menyen aldri hopper
    // til toppen mens du ruller (apneMeny setter den selv til toppen)
    function tegnMeny() {
      const y = liste.scrollTop, r = listeRuller(), yS = r.scrollTop;
      tegnMenyInn();
      if (liste.scrollTop !== y) liste.scrollTop = y;
      if (r.scrollTop !== yS) r.scrollTop = yS;
    }
    // lista under andre trykk (veier, kategorier, stityper, kultur): det du skriver, filtrerer bare denne lista
    const menyQ = () => katModus ? inp.value.trim().toLocaleLowerCase("nb") : "";
    const passer = n => { const q = menyQ(); return !q || String(n).toLocaleLowerCase("nb").includes(q); };
    window.menyFiltrerer = () => apen() && katModus;
    window.menyVelgForste = () => { const li = liste.querySelector("li[data-gate], li[data-fkat], li[data-kat]"); if (li) li.click(); };
    const ingenTreff = () => '<li class="mSek" role="presentation">' + (EN ? "Nothing in the list matches" : "Ingenting i lista passer") + "</li>";
    function tegnMenyInn() {
      ferskHjem();
      let h = "";
      if (statusModus) { const b = document.getElementById("statusKnapp");
        if (b) {
          h += statusRader();
        }
        liste.innerHTML = h; liste.querySelectorAll(".loggBoks").forEach(lb => { lb.scrollTop = lb.scrollHeight; }); return; }
      if (katModus) {
        const f = aktivFane();
        if (f === "adresser") {
          // alle veiene i området, alfabetisk under forbokstaven, med avstanden til nærmeste hus (hentes første gang)
          if (!gaterOmr) {
            h = '<li class="mSek" role="presentation">Henter veier …</li>';
            if (!gaterHentes) { gaterHentes = true; Promise.resolve(window.gateListeOmrade ? window.gateListeOmrade() : []).then(l => { gaterOmr = l; }, () => { gaterOmr = []; }).finally(() => { gaterHentes = false; setTimeout(() => { gaterOmr = null; }, 60000); if (katModus && apen()) tegnMeny(); }); }
            liste.innerHTML = h; return;
          }
          let sist = "";
          for (const [g, m] of gaterOmr) {
            if (!passer(g)) continue;
            const b = (g[0] || "#").toLocaleUpperCase("nb");
            if (b !== sist) { h += '<li class="mSek" role="presentation">' + esc(b) + "</li>"; sist = b; }
            const at = m < 1000 ? m + " m" : (m / 1000).toFixed(1).replace(".", ",") + " km";
            h += '<li role="menuitem" data-gate="' + esc(g) + '"><span class="fTekst"><span class="fNavn">' + esc(g) + "</span><small>nærmest " + at + "</small></span></li>";
          }
          if (!h) h = menyQ() ? ingenTreff() : '<li class="mSek" role="presentation">Fant ingen veier</li>';
          liste.innerHTML = h; return;
        }
        const fk = window.filterKatFor && window.filterKatFor(f);
        if (fk) {
          h += '<li class="mSek" role="presentation">' + esc(f === "stier" ? "Stier" : "Kultur") + "</li>";
          const fkV = fk.filter(([n]) => passer(n));
          h += fkV.map(([n, a, ik]) => '<li role="menuitem" data-fkat="' + esc(n) + '">' + ik + '<span class="fTekst"><span class="fNavn">' + esc(n) + "</span>" + (a == null ? "" : "<small>" + a + " treff i lista</small>") + "</span></li>").join("");
          if (!fkV.length) h += fk.length ? ingenTreff() : '<li class="mSek" role="presentation">Ingenting i lista</li>';
          liste.innerHTML = h; return;
        }
        for (const [hov, katA] of (window.katGrupperFor && window.katGrupperFor(f)) || []) { const kat = katA.filter(passer); if (kat.length) h += '<li class="mSek" role="presentation">' + esc(hov) + "</li>" + kat.map(k => '<li role="menuitem" data-kat="' + esc(k) + '">' + window.katIkon(k, 20) + '<span class="fTekst"><span class="fNavn">' + esc(k) + "</span></span></li>").join(""); }
        if (!h && menyQ()) h = ingenTreff();
        liste.innerHTML = h; return;
      }
      // fanene står ikke i menyen: fanen vises i søkefeltet («Steder: Årstad») og byttes med sveip i lista
      // verktøyene uten overskrift: Uten nett først, så dobbeltradene
      for (const [id, navn] of VERKTOY_MENY) {
        const b = VK[id] || document.getElementById(id); if (!b) continue;
        let inni = "";
        if (id === "pekerKnapp") inni = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3l7 18l-7 -4l-7 4z"/></svg>';
        else if (id === "sprakKnapp") inni = '<b style="font-size:10px">' + esc(b.textContent.trim()) + "</b>";
        else if (id === "statusKnapp") inni = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 10 L12 22" stroke-width="2"/><circle cx="12" cy="8.5" r="2.3" fill="#fff" stroke="none"/><path d="M8.3 5a5.2 5.2 0 0 0 0 7"/><path d="M15.7 5a5.2 5.2 0 0 1 0 7" opacity=".55"/><path d="M5.3 2.3a9 9 0 0 0 0 12.4" opacity=".55"/><path d="M18.7 2.3a9 9 0 0 1 0 12.4" opacity=".25"/></svg>';
        else {
          const sv = b.querySelector("svg");
          const bg = b.classList.contains("paa") || b.getAttribute("aria-pressed") === "true" ? "#1a73e8" : "#5f6368";
          if (sv) { const c = sv.cloneNode(true); c.setAttribute("width", "14"); c.setAttribute("height", "14"); c.removeAttribute("class"); inni = c.outerHTML.replace(/#f1f3f4/gi, bg); }
        }
        const trykket = b.getAttribute("aria-pressed");
        // valgt innstilling: det knappen selv sier etter «:» (f.eks. «Visningsmodus: Tur (trykk for å bytte)» → «Tur»), ellers På/Av
        const tt = b.getAttribute("title") || "", kolon = tt.indexOf(":");
        const fraTittel = id === "pekerKnapp" ? b.textContent.trim() : id === "sprakKnapp" ? (b.textContent.trim() === "EN" ? "Norsk" : "English") : kolon > 0 ? tt.slice(kolon + 1).split(" (")[0].split(". ")[0].split(" · ")[0].trim() : "";
        const under = fraTittel ? fraTittel.charAt(0).toUpperCase() + fraTittel.slice(1) : trykket === "true" ? "På" : trykket === "false" ? "Av" : (b.classList.contains("paa") ? "På" : "Av");
        // peker og ikon er valg mellom to varianter, ikke av/på: aldri blå
        const aktiv = (b.classList.contains("paa") || trykket === "true" || under === "På");
        h += rad(firkant(aktiv ? "#1a73e8" : "#5f6368", "#fff", inni), navn, under, 'data-verktoy="' + id + '"', null, null);
      }
      h += trippelRad();
      liste.innerHTML = h;
    }
    // statusdetaljene som egne rader (samme stil som fanene), i statusfargen; peker og ikon ligger under Verktøy
    const STATUS_F = ["#455a64", "#fff"], FEIL_F = ["#d93025", "#fff"];
    const statusKilde = [];
    // ---- loggene (som CMD): én linje per hendelse med klokkeslett; feil i rødt. Nye linjer nederst, rullet helt ned.
    // «Logg»: hva appen gjør. «Systemlogg»: bare det som ser unormalt ut (hakking, endringer som aldri stopper, gjentatt henting, minne).
    // Begge er egne rader som åpnes og lukkes (husket mens appen er åpen).
    const LOGGER = {
      logg: { navn: "Logg", liste: () => window.loggListe ? window.loggListe() : [], apen: false, ik: '<path d="M4 6l4 4l-4 4"/><path d="M11 17h8"/>' },
      sys: { navn: "Systemlogg", liste: () => window.sysLoggListe ? window.sysLoggListe() : [], apen: false, ik: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M7 11l2.5 -3l2.5 4l2 -2.5l3 1.5"/>' }
    };
    const loggLinjer = L => L.liste().map(l => '<span class="lK">' + l.kl + "</span>  " + (l.feil ? '<span class="lF">' + esc(l.tekst) + "</span>" : esc(l.tekst))).join("\n");
    const antLinjer = n => n + (n === 1 ? " linje" : " linjer");
    function loggRad() {
      let h = "";
      for (const k in LOGGER) {
        const L = LOGGER[k], ik = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + L.ik + "</svg>";
        h += rad(firkant(STATUS_F[0], "#fff", ik), L.navn, antLinjer(L.liste().length), 'data-logg="' + k + '" class="mUnder" aria-expanded="' + L.apen + '"', null, null)
          + (L.apen ? '<li role="presentation" class="mLogg"><div class="loggBoks" data-loggboks="' + k + '">' + loggLinjer(L) + "</div></li>" : "");
      }
      return h;
    }
    // ny linje mens status er åpen: bare den loggen tegnes på nytt; står den nederst, følger den med nedover
    window.loggVis = k => {
      const L = LOGGER[k]; if (!L) return;
      const lr = liste.querySelector('li[data-logg="' + k + '"] small'); if (lr) lr.textContent = antLinjer(L.liste().length);
      const b = liste.querySelector('.loggBoks[data-loggboks="' + k + '"]'); if (!b) return;
      const nederst = b.scrollTop + b.clientHeight >= b.scrollHeight - 4;
      b.innerHTML = loggLinjer(L);
      if (nederst) b.scrollTop = b.scrollHeight;
    };
    function statusRader() {
      statusKilde.length = 0;
      let h = "";
      if (!fersk) return h;
      for (const c of fersk.children) {
        // radius står i loggen (logges når den endres), ikke som egen rad
        if (["pekerKnapp", "kilder", "solInfo", "feilInfo", "nettVarsel"].includes(c.id) || c.querySelector("#radInfo") || c.id === "radInfo" || c.hidden || getComputedStyle(c).display === "none") continue;
        const tekst = c.textContent.replace(/\s+/g, " ").trim(); if (!tekst) continue;
        const tt = c.getAttribute("title") || "";
        // statusbrikker (span med tittel): tittelen er navnet, verdien står under. Knapper: teksten er navnet, På/Av under.
        let navn = tekst, under = "";
        if (c.tagName !== "BUTTON" && tt) { navn = tt.split(" – ")[0]; under = tekst; }
        if (c.classList.contains("sPos")) navn = "Posisjon";
        else if (c.getAttribute("aria-pressed")) under = c.getAttribute("aria-pressed") === "true" ? "På" : "Av";
        if (c.id === "kildeKnapp") { navn = "Kilder"; under = "Kart og data"; }
        // korte navn i status
        navn = ({ "Når stedene ble hentet": "Hentet", "Områder appen husker i denne nettleseren": "Områder" })[navn] || navn;
        const feil = c.id === "feilInfo" || /problem|feil/i.test(tekst);
        const sv = c.querySelector("svg");
        let inni = '<span style="width:7px;height:7px;border-radius:50%;background:#fff"></span>';
        if (sv) { const k = sv.cloneNode(true); k.setAttribute("width", "14"); k.setAttribute("height", "14"); k.removeAttribute("class"); k.setAttribute("stroke", "#fff"); inni = k.outerHTML; }
        if (c.id === "kildeKnapp") inni = '<b style="font-size:12px">?</b>';
        const i = statusKilde.push(c) - 1;
        h += rad(firkant((feil ? FEIL_F : STATUS_F)[0], "#fff", inni), navn, under, 'data-statusdel="' + i + '" class="mUnder"', null, null);
        // kildene vises som egne rader når «Kilder» er åpnet
        if (c.id === "kildeKnapp" && c.getAttribute("aria-expanded") === "true") {
          for (const a of document.querySelectorAll("#kilder a.kFlis")) h += '<li role="menuitem" class="mUnder mUnder2" data-lenke="' + esc(a.href) + '">' + firkant(STATUS_F[0], "#fff", '<span style="width:5px;height:5px;background:#fff"></span>') + '<span class="fTekst"><span class="fNavn">' + esc((a.querySelector("b") || a).textContent.trim()) + "</span><small>" + esc((a.querySelector("span") || {}).textContent || "") + "</small></span></li>";
        }
      }
      // språk ligger under status
      const sp = VK.sprakKnapp;
      if (sp) { const i = statusKilde.push(sp) - 1; h += rad(firkant(STATUS_F[0], "#fff", '<b style="font-size:10px">' + esc(sp.textContent.trim()) + "</b>"), "Språk", sp.textContent.trim() === "EN" ? "Norsk" : "English", 'data-statusdel="' + i + '" class="mUnder"', null, null); }
      // Logg og Systemlogg står nederst
      h += loggRad();
      return h;
    }
    const tomt = () => document.body.classList.toggle("tomtSok", !inp.value.trim());
    inp.addEventListener("input", tomt);
    // søkefeltet legger seg på samme linje som menyikonet (til høyre for det), ikke som en ny linje øverst
    // åpen meny dekker hele venstre panel: søkelinjen øverst, menylista fyller resten av høyden (rulles om den er lengre)
    // åpen meny: arket legger seg rett under meny-linjen (meny, piler, søk, fullskjerm står synlige) og dekker resten av venstre panel
    // åpen meny ligger INNE i kortet, rett under menylinjen, som vanlig innhold: kortets egen kant går rundt den,
    // og resten av lista skjules så lenge menyen er åpen. Ingen flytende ark, ingenting som henger fast ved rulling.
    let menyValgTid = 0;
    function plasserLinje() {
      const ap = document.body.classList.contains("menyApen");
      if (!ap) { if (liste.parentNode !== topp) topp.appendChild(liste); return; }
      const h2 = bar.closest("h2");
      // lista ligger i selve menylinjen (overskrifts-elementet), rett under knappene og søket, over tittelen
      if (h2) { if (liste.parentNode !== h2) h2.appendChild(liste); }
      else if (liste.parentNode !== topp) topp.appendChild(liste);
      if (inp.isConnected && document.activeElement !== inp && Date.now() - menyValgTid < 800) inp.focus({ preventScroll: true });
      const kortet = h2 ? h2.parentElement : null;
      document.querySelectorAll(".harMeny").forEach(e => { if (e !== kortet) e.classList.remove("harMeny"); });
      if (kortet && !kortet.classList.contains("harMeny")) kortet.classList.add("harMeny");
    }
    window.addEventListener("resize", plasserLinje);
    window.menyPlasserLinje = plasserLinje;
    // menyen tegnes på nytt (rulleposisjonen beholdes) når noe utenfor den har endret et valg som vises i den
    window.tegnMenyIgjen = () => { if (!apen()) return; const yh = liste.scrollTop; tegnMeny(); liste.scrollTop = yh; };
    // menyen bruker all høyden den har: fra toppen av menylista og ned til bunnen av skjermen (eller arket)
    // menyen går helt ned: høyden regnes i CSS fra skjermhøyden (100dvh) minus der menyen starter, så den følger vinduet med en gang
    // (etter minimert → maksimert vindu ble en gammel pikselhøyde stående; da var menyen bare et par linjer høy)
    const menyMaks = () => { if (!apen() || !liste.isConnected) return; const t = Math.round(liste.getBoundingClientRect().top), h = "max(120px, calc(100dvh - " + (t + 8) + "px))"; if (document.body.style.getPropertyValue("--menyMaks") !== h) document.body.style.setProperty("--menyMaks", h); };
    window.menyMaksOppdater = () => requestAnimationFrame(menyMaks);
    window.addEventListener("resize", window.menyMaksOppdater);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) window.menyMaksOppdater(); });
    new ResizeObserver(() => window.menyMaksOppdater()).observe(document.getElementById("kort"));
    function apneMeny() { katModus = false; tomt(); try { skjulForslag(); } catch (e) {} tegnMeny(); document.body.classList.add("menyApen"); plasserLinje(); liste.scrollTop = 0; window.menyMaksOppdater(); }
    // søkefeltet ER menyen: tomt felt i fokus → menylista under; skriver man, vises søkeforslagene i stedet; tømmes feltet, kommer menyen tilbake
    const apen = () => document.body.classList.contains("menyApen");
    const visMenyHvisTomt = () => { if (document.activeElement !== inp) return; if (katModus && apen()) { tegnMeny(); liste.scrollTop = 0; return; } if (!inp.value.trim()) { if (!apen()) apneMeny(); } else if (apen()) lukkMeny(); };
    inp.addEventListener("focus", visMenyHvisTomt);
    inp.addEventListener("click", visMenyHvisTomt);
    // trykk i søkefeltet mens statusmenyen er åpen: bytt til den vanlige menyen
    inp.addEventListener("click", () => { if (apen() && statusModus) { statusModus = false; tegnMeny(); } });
    inp.addEventListener("input", visMenyHvisTomt);
    // telefon: første trykk i feltet åpner bare menyen (uten tastatur); trykk i feltet igjen mens menyen er åpen gir tastaturet.
    // Velger du noe i menyen eller blar i den, forsvinner tastaturet (feltet beholder fokus, så menyen blir stående).
    const utenTastatur = () => { if (inp.inputMode === "none" || document.activeElement !== inp) return; menyValgTid = Date.now(); inp.inputMode = "none"; inp.blur(); inp.focus({ preventScroll: true }); };
    let apenVedTrykk = false;
    inp.addEventListener("pointerdown", e => {
      apenVedTrykk = apen() && document.activeElement === inp;
      if (e.pointerType !== "touch") { inp.inputMode = ""; return; }
      // menyen lukket: tomt felt → bare menyen; står det tekst der, kommer tastaturet med en gang
      if (!apen()) inp.inputMode = inp.value.trim() ? "" : "none";
    });
    inp.addEventListener("click", () => {
      if (!apenVedTrykk || inp.inputMode !== "none" || !apen() || document.activeElement !== inp || !katModus) return;
      menyValgTid = Date.now(); inp.inputMode = ""; inp.blur(); inp.focus({ preventScroll: true });
    });
    // andre trykk i feltet (menyen åpen, feltet tomt): kategoriene. Tredje trykk gir tastaturet (telefon).
    inp.addEventListener("click", () => {
      if (!apenVedTrykk || !apen() || statusModus || katModus || inp.value.trim() || document.activeElement !== inp) return;
      const f = aktivFane();
      // faner uten liste (Historie, Bilder): andre trykk gir tastaturet med en gang
      if (f !== "adresser" && !(window.katGrupperFor && window.katGrupperFor(f)) && !(window.filterKatFor && window.filterKatFor(f))) { menyValgTid = Date.now(); inp.inputMode = ""; inp.blur(); inp.focus({ preventScroll: true }); return; }
      katModus = true; tegnMeny(); liste.scrollTop = 0;
    });
    liste.addEventListener("click", e => {
      const fkl = e.target.closest("li[data-fkat]");
      if (fkl) { e.stopPropagation(); const f = aktivFane(); menyValgTid = 0; lukkMeny(); inp.blur(); if (window.visFilterKat) window.visFilterKat(f, fkl.dataset.fkat); return; }
      const gt = e.target.closest("li[data-gate]");
      if (gt) { e.stopPropagation(); menyValgTid = 0; lukkMeny(); inp.blur(); if (window.visGate) window.visGate(gt.dataset.gate); return; }
      const k = e.target.closest("li[data-kat]"); if (!k) return;
      e.stopPropagation(); menyValgTid = 0; lukkMeny(); inp.blur(); window.katSok(k.dataset.kat);
    });
    liste.addEventListener("click", utenTastatur);
    liste.addEventListener("touchmove", utenTastatur, { passive: true });
    // ut av feltet (trykk på kartet, kortet, knapper …): menyen lukkes. Valg i menylista tar ikke fokus fra feltet, så den blir stående.
    // valg i menyen kan bygge lista på nytt (f.eks. fanebytte); da flyttes feltet og mister fokus et øyeblikk – menyen skal ikke lukkes av det
    liste.addEventListener("pointerdown", () => { menyValgTid = Date.now(); }, true);
    inp.addEventListener("blur", () => setTimeout(() => {
      if (document.activeElement === inp || !apen()) return;
      if (Date.now() - menyValgTid < 800 || !inp.isConnected) { plasserLinje(); inp.focus({ preventScroll: true }); return; }
      lukkMeny();
    }, 0));
    tomt();
    // søk sendt (Enter eller valgt forslag): menyarket lukkes, så trefflista under synes
    bar.addEventListener("submit", () => setTimeout(lukkMeny, 0));
    document.getElementById("forslag").addEventListener("pointerdown", e => { if (e.target.closest("li")) setTimeout(lukkMeny, 0); });
    window.lukkMenyNaa = () => { lukkMeny(); inp.blur(); };
    function lukkMeny() { ferskHjem(); statusVis = false; statusModus = false; katModus = false; document.body.classList.remove("menyApen"); liste.replaceChildren(); plasserLinje(); document.querySelectorAll(".harMeny").forEach(e => e.classList.remove("harMeny")); }
    // status-pæren i menylinjen: åpner menyen med statusdelen utfoldet
    window.apneMenyStatus = () => { statusModus = true; statusVis = true; if (apen()) { tegnMeny(); return; } inp.focus(); if (!apen()) apneMeny(); statusModus = true; tegnMeny(); };
    { const sk = document.getElementById("statusKnapp");
      if (sk) {
        sk.addEventListener("pointerdown", e => e.preventDefault()); // tar ikke fokus fra søkefeltet
        // trykk: åpner menyen med status utfoldet; trykk igjen (status vises) lukker menyen
        sk.addEventListener("click", e => { e.preventDefault(); e.stopImmediatePropagation(); if (apen() && statusModus) { lukkMeny(); inp.blur(); } else window.apneMenyStatus(); }, true);
      } }
    liste.addEventListener("pointerdown", e => e.preventDefault());
    liste.addEventListener("click", e => {
      const del = e.target.closest("li[data-statusdel]");
      if (del) { const c = statusKilde[+del.dataset.statusdel]; if (c) c.click(); const y1 = liste.scrollTop; setTimeout(() => { if (document.body.classList.contains("menyApen")) { tegnMeny(); liste.scrollTop = y1; } }, 150); return; }
      const lenke = e.target.closest("li[data-lenke]"); if (lenke) { window.open(lenke.dataset.lenke, "_blank", "noopener"); return; }
      const lg = e.target.closest("li[data-logg]");
      if (lg) { const L = LOGGER[lg.dataset.logg]; if (L) L.apen = !L.apen; const y2 = liste.scrollTop; tegnMeny(); liste.scrollTop = y2; return; }
      const st = e.target.closest("li[data-status]");
      if (st) { statusVis = !statusVis; const y0 = liste.scrollTop; tegnMeny(); liste.scrollTop = y0; return; }
      if (e.target.closest("[data-kamera]")) { window.kameraBytt(); const yh = liste.scrollTop; tegnMeny(); liste.scrollTop = yh; return; }
      if (e.target.closest("[data-folg]")) { window.folgBytt(); const yh = liste.scrollTop; tegnMeny(); liste.scrollTop = yh; return; }
      if (e.target.closest("[data-vipp]")) { window.vippKartBytt(); const yh = liste.scrollTop; tegnMeny(); liste.scrollTop = yh; return; }
      if (e.target.closest("[data-laas]")) { if (window.retningLaasBytt) window.retningLaasBytt(); return; }   // menyen tegnes på nytt når låsen er satt
      if (e.target.closest("[data-himmel]")) { window.himmelBytt(); const yh = liste.scrollTop; tegnMeny(); liste.scrollTop = yh; return; }
      const li = e.target.closest("[data-verktoy]"); if (!li) return;
      // menyen blir stående åpen etter et valg; den tegnes på nytt så «På/Av» stemmer
      const y = liste.scrollTop;
      (VK[li.dataset.verktoy] || document.getElementById(li.dataset.verktoy))?.click();
      const oppdater = () => { if (document.body.classList.contains("menyApen")) { tegnMeny(); liste.scrollTop = y; } };
      oppdater(); setTimeout(oppdater, 300);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menyApen")) { lukkMeny(); inp.blur(); } });
  })();

  // fanens farge (brukes av menylinjen, bl.a. skuffknappen når en skuff er ute)
  const FANE_FYLL = { steder: "#f4511e", adresser: "#fbbc04", stier: "#2e7d32", transport: "#00897b", lokalhistorie: "#8d5a2b", historie: "#7b1fa2", bilder: "#d81b60", ingen: "#5f6368" };
  // ===== bytt fane: sveip sidelengs i lista (mot venstre: neste fane med innhold, mot høyre: forrige). Menylinja har egne sveip
  // (ekstralista, liten meny), og loddrette drag ruller som før. Fanens farge settes som --faneFyll (understreken i søkefeltet, skuffknappen). =====
  (function () {
    const tegn = () => { const f = FANE_FYLL[faneNaa()] || "#1a73e8"; if (document.body.style.getPropertyValue("--faneFyll") !== f) document.body.style.setProperty("--faneFyll", f); };
    const faner = () => [...document.querySelectorAll("#faner button[data-fane]")];
    document.getElementById("faner").addEventListener("click", () => setTimeout(tegn, 0));
    // tomme faner hoppes over
    const tom = b => { const t = b.querySelector(".tall"); return !!t && t.textContent.trim() === "0"; };
    const nesteFane = window.nesteFane = retning => { const l = faner(), i = l.findIndex(b => b.classList.contains("paa")); for (let k = 1; k < l.length; k++) { const n = l[(i + retning * k + l.length * k) % l.length]; if (!tom(n)) { n.click(); glidFane(retning); return; } } };
    // fanebytte: den nye lista glir inn fra siden du sveiper mot (neste fane fra høyre, forrige fra venstre)
    const glidFane = retning => {
      const l = document.getElementById("liste"); if (!l || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      l.classList.remove("glirH", "glirV"); void l.offsetWidth;
      l.classList.add(retning > 0 ? "glirH" : "glirV");
      setTimeout(() => l.classList.remove("glirH", "glirV"), 300);
    };
    // trykk på fane-ikonet i «På kartet»-rammen: neste fane med innhold (som et sveip mot venstre)
    document.addEventListener("click", e => {
      const ik = e.target.closest && e.target.closest("#liste h2.sek .sekIkon"); if (!ik) return;
      e.preventDefault(); e.stopPropagation(); nesteFane(1);
    }, true);
    // et sveip som starter i noe som selv ruller sidelengs (bildestriper o.l.), i menylinja eller i en åpen meny, er ikke et fanebytte
    const sidelengsRull = t => { for (let e = t; e && e.id !== "kort"; e = e.parentElement) { if (e.scrollWidth > e.clientWidth + 2) { const o = getComputedStyle(e).overflowX; if (o === "auto" || o === "scroll") return true; } } return false; };
    let st = null;
    const start = (x, y, t, id) => {
      st = null;
      if (!document.body.classList.contains("fanerKlar") || !t || !t.closest || !t.closest("#kort") || t.closest("#topp, #faner, #terrengRute, #kameraVis, h2 > #sokBar, #menyListe, #forslag, input, textarea") || sidelengsRull(t)) return;
      st = { x, y, id };
    };
    const slutt = (x, y, id) => {
      if (!st || st.id !== id) return; const dx = x - st.x, dy = y - st.y; st = null;
      if (Math.abs(dx) >= 60 && Math.abs(dx) > 2 * Math.abs(dy)) nesteFane(dx < 0 ? 1 : -1);
    };
    const kort = document.getElementById("kort");
    kort.addEventListener("touchstart", e => { if (e.touches.length !== 1) { st = null; return; } const t = e.touches[0]; start(t.clientX, t.clientY, e.target, "touch"); }, { passive: true });
    kort.addEventListener("touchend", e => { const t = e.changedTouches[0]; if (t) slutt(t.clientX, t.clientY, "touch"); }, { passive: true });
    kort.addEventListener("touchcancel", () => { st = null; }, { passive: true });
    kort.addEventListener("pointerdown", e => { if (e.pointerType !== "touch" && e.button === 0) start(e.clientX, e.clientY, e.target, e.pointerId); });
    addEventListener("pointerup", e => { if (e.pointerType !== "touch") slutt(e.clientX, e.clientY, e.pointerId); });
    tegn();
  })();
  // ===== MOBIL: skuffer. Knappen i menylinja åpner skuffene én om gangen: første trykk skuff 1 (venstre kant),
  // neste trykk skuff 2 (høyre kant), tredje trykk lukker (grå = av, svak rund flate i fanefargen = en skuff er ute; alltid av ved oppstart).
  // Skuffen glir ut av seg selv; den lukkes også ved trykk utenfor, når en funksjon i den velges, og etter 10 sekunder uten berøring.
  // Skuff 1: venstre kant, én kolonne med tre ikoner (1 = reiseguide, 2 = Wikipedia-søk, 3 = hotspots), ikke høyere enn ikonene trenger. Bare på berøringsskjerm. =====
  (function () {
    const mobil = (navigator.maxTouchPoints > 0 && matchMedia("(pointer: coarse)").matches) || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    // testsiden (github.io) viser skuffene også på PC, så de kan prøves med mus
    if (!mobil && !/\.github\.io$/.test(location.hostname)) return;
    // kopien inne i høyre meny har ingen skuffer
    if (document.body.classList.contains("panel")) return;
    // skuffene er alltid av ved oppstart (huskes ikke mellom lasting)
    let paa = false;
    try { localStorage.removeItem("rundt-meg-skuffer"); } catch (e) {}
    const knapp = document.createElement("button"); knapp.type = "button"; knapp.id = "skuffKnapp"; knapp.className = "pilKnapp"; knapp.title = "Skuffer"; knapp.setAttribute("aria-label", "Skuffer");
    window.skuffEl = knapp; // plasseres i menylinjen av koden som flytter knappene inn i kortet
    const skuff = document.createElement("div"); skuff.id = "skuff1"; skuff.className = "skuff"; skuff.hidden = true;
    // 1: reiseguide (Wikivoyage); 2: Wikipedia-søk
    skuff.innerHTML = '<button type="button" class="skuffIk skuffGuide" data-skuff="guide" title="Reiseguide (Wikivoyage)" aria-label="Reiseguide (Wikivoyage)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16l2 -6l6 -2l-2 6l-6 2"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/></svg></button><button type="button" class="skuffIk skuffGuide" data-skuff="wiki" title="Søk i Wikipedia" aria-label="Søk i Wikipedia"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/></svg></button>';
    skuff.addEventListener("click", e => {
      // en funksjon er valgt: skuffknappen slår seg av, og alle skuffene lukkes
      if (e.target.closest('[data-skuff="guide"]')) { trinn = 0; tegn(); if (window.apneGuideValg) window.apneGuideValg(); }
      else if (e.target.closest('[data-skuff="wiki"]')) { trinn = 0; tegn(); if (window.apneWikiSok) window.apneWikiSok(); }
    });
    // når en skuff er ute, tones alt annet på flaten ut (et lyst slør over alt, unntatt skuffen)
    const slor = document.createElement("div"); slor.className = "skuffSlor"; slor.hidden = true;
    document.body.append(slor, skuff);
    // skuff 2: kartets høyre kant: terrengrute og hotspots
    const skuff2 = document.createElement("div"); skuff2.id = "skuff2"; skuff2.className = "skuff"; skuff2.hidden = true;
    skuff2.innerHTML = '<button type="button" class="skuffIk skuffGuide" data-skuff="terreng" title="Terrengrute" aria-label="Terrengrute"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20l6 -11l4 6l3 -4l5 9z"/><path d="M5 7c3 -1 5 -4 9 -3s4 3 7 2" stroke-dasharray="2 2.5"/></svg></button><button type="button" class="skuffIk skuffGuide" data-skuff="hotspot" title="Hotspots" aria-label="Hotspots"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.621 -2.333 5.588c0 3.704 3.134 6.706 7 6.706s7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235"/></svg></button>';
    skuff2.addEventListener("click", e => {
      if (e.target.closest('[data-skuff="terreng"]')) { trinn = 0; tegn(); if (window.apneTerrengRute) window.apneTerrengRute(); }
      else if (e.target.closest('[data-skuff="hotspot"]')) { trinn = 0; tegn(); if (window.apneHotspots) window.apneHotspots(); }
    });
    document.body.append(skuff2);
    // trinn: 0 = lukket, 1 = skuff 1 ute, 2 = skuff 2 ute. Skuff 2 hoppes over når kartet er skjult (bilder/guide i fullskjerm).
    let trinn = 0, lukkTid = 0;
    const SKUFFER = [skuff, skuff2];
    const kartSkjult = () => document.body.classList.contains("bildeFull") || document.body.classList.contains("guideFull");
    // skuffen glir ut av kanten sin (klassen «inne» er lukket stilling) og inn igjen før den skjules
    const vis = (el, ut) => {
      if (ut) { if (!el.hidden && !el.classList.contains("inne")) return; el.hidden = false; el.classList.add("inne"); void el.offsetWidth; el.classList.remove("inne"); }
      else if (!el.hidden && !el.classList.contains("inne")) { el.classList.add("inne"); setTimeout(() => { if (el.classList.contains("inne")) el.hidden = true; }, 220); }
    };
    const tegn = () => {
      paa = trinn > 0;
      const html = '<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect x="7" y="9" width="16" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 15h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
      // tegnes bare én gang (ellers forsvinner det som ble trykket på, og klikket når ikke fram); «på» vises med CSS (aria-pressed)
      if (!knapp.firstChild) knapp.innerHTML = html;
      if (knapp.getAttribute("aria-pressed") !== String(paa)) knapp.setAttribute("aria-pressed", String(paa));
      SKUFFER.forEach((el, i) => vis(el, trinn === i + 1));
      slor.hidden = !paa; hull();
      // skuffen lukker seg selv etter 10 sekunder uten berøring (hver berøring av knappen eller skuffen starter klokka på nytt)
      if (!paa) { clearTimeout(lukkTid); lukkTid = 0; }
      else if (!lukkTid) rorSkuff();
    };
    // sløret har et hull der skuffknappen står, så knappen ikke tones ut (den ligger i lista, under sløret)
    const hull = () => {
      if (!paa) { if (slor.style.clipPath) slor.style.clipPath = ""; return; }
      const r = knapp.getBoundingClientRect(), W = innerWidth, H = innerHeight;
      const cp = r.width ? `path(evenodd, "M0 0H${W}V${H}H0Z M${r.left} ${r.top}h${r.width}v${r.height}h${-r.width}Z")` : "";
      if (slor.style.clipPath !== cp) slor.style.clipPath = cp;
    };
    addEventListener("resize", () => { if (paa) hull(); });
    addEventListener("scroll", () => { if (paa) hull(); }, true);
    function rorSkuff() {
      clearTimeout(lukkTid);
      lukkTid = setTimeout(() => { lukkTid = 0; trinn = 0; tegn(); }, 10000);
    }
    knapp.addEventListener("click", () => { trinn = trinn === 0 ? 1 : trinn === 1 && !kartSkjult() ? 2 : 0; tegn(); });
    document.getElementById("faner").addEventListener("click", () => setTimeout(tegn, 0));
    for (const el of [knapp, ...SKUFFER]) el.addEventListener("pointerdown", () => { if (paa) rorSkuff(); });
    // trykk utenfor skuffen lukker den (trykk på skuffknappen håndteres av knappen selv: den går videre til neste skuff)
    document.addEventListener("pointerdown", e => { if (trinn && !SKUFFER[trinn - 1].contains(e.target) && !knapp.contains(e.target)) { trinn = 0; tegn(); } }, true);
    // kartet skjules mens skuff 2 er ute: den lukkes
    new MutationObserver(() => { if (trinn === 2 && kartSkjult()) { trinn = 0; tegn(); } }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    tegn();
    document.getElementById("topp").appendChild(knapp);
  })();
  // ===== MOBIL: menylinjen (skuffknappen, søkefeltet, og Nært 3D-knappene mens Nært 3D er på) står i #topp, eller i overskriften til første kort når listene vises som én side. =====
  (function () {
    const topp = document.getElementById("topp");
    const synlig = e => e && e.offsetParent !== null && e.offsetHeight > 0;
    const finnKort = () => {
      const l = document.getElementById("liste");
      if (l) for (const e of l.children) if (synlig(e) && e.offsetHeight > 30) return e;
      return null;
    };
    let ventet = false;
    const plasser = () => {
      ventet = false;
      // kortet finnes som om menyen var lukket (åpen meny skjuler de andre kortene, og det nye kortet kan være blant dem)
      // (bare når noe faktisk skjuler kortene: åpen meny, søkeforslag eller hotspots – ellers ville klassene endres hvert 1,5 sekund
      // for ingenting, og alt som følger med på klassene, også kartet, ble vekket hver gang)
      const B = document.body.classList, fo0 = window.forslagEl;
      const mApen = B.contains("menyApen"), skjuler = mApen || B.contains("hotspotModus") || (B.contains("forslagApen") && !B.contains("tomtSok"));
      if (mApen) B.remove("menyApen");
      if (skjuler) B.add("finnKort");
      // søkefeltet står fast øverst i lista (som i Google Maps), ikke i det første kortet – lista ruller under det (stående og liggende)
      // (et kort uten overskrift kan ikke bære menylinjen; da står den i #topp)
      const forsteKort = finnKort(), k = document.body.classList.contains("enSide") && forsteKort && forsteKort.querySelector(":scope > h2") ? forsteKort : null;
      // det første kortet under søkefeltet henger sammen med det (liggende: ett kort med søkefeltet øverst)
      let under = null;
      for (const e of document.getElementById("kort").children) { if (e.id === "liste") { under = forsteKort; break; } if (e.id === "topp" || e.id === "faner" || e.classList.contains("skjult") || e.hidden) continue; if (e.offsetHeight > 20 && getComputedStyle(e).display !== "none") { under = e; break; } }
      document.querySelectorAll(".underTopp").forEach(e => { if (e !== under) e.classList.remove("underTopp"); });
      if (under && !k && !under.classList.contains("underTopp")) under.classList.add("underTopp");
      if (skjuler) B.remove("finnKort");
      if (mApen) B.add("menyApen");
      // søkeforslagene ligger i kortet under knappelinjen, akkurat som menyen (samme bredde og oppsett)
      const fo = window.forslagEl, h2k = k && k.querySelector("h2");
      // uten kort: forslagene ligger i menylinja rett etter søkefeltet, med samme oppsett som menyen (full bredde, helt ned, lista skjules)
      if (fo) { if (h2k) { if (fo.parentNode !== h2k) h2k.appendChild(fo); } else if (fo.parentNode !== topp) topp.appendChild(fo); }
      document.querySelectorAll(".fsHer").forEach(e => { if (e !== k) e.classList.remove("fsHer"); });
      const sk = window.skuffEl, sb = window.sokBarEl, nk = window.nrKnapperEl, nkMed = !!nk && document.body.classList.contains("kameraModus");
      if (nk && !nkMed && nk.parentNode) nk.remove();
      const linje = [sk, sb, nkMed ? nk : null].filter(Boolean);
      const h2 = k && k.querySelector(":scope > h2");
      if (h2) {
        // menylinjen først i kortets overskrift
        if (!k.classList.contains("fsHer")) k.classList.add("fsHer");
        if (linje.some((el, i) => h2.children[i] !== el)) h2.prepend(...linje);
        linje.forEach(el => { if (!el.classList.contains("iKort")) el.classList.add("iKort"); });
        // overskrifter uten egen struktur: resten av innholdet samles i én blokk under knappene. Søkeforslagene (#forslag) står fast rett
        // i overskriften (lagt der over); ble de samlet inn her, flyttet de to stedene dem fram og tilbake i det uendelige (Lagret hakket)
        if (!h2.classList.contains("sek") && !h2.querySelector(":scope > .hTekst")) {
          const rest = [...h2.childNodes].filter(n => !linje.includes(n) && !(n.nodeType === 1 && (n.classList.contains("hHode") || n.id === "menyListe" || n.id === "forslag" || n.classList.contains("funkKort"))));
          if (rest.length && rest.some(n => n.nodeType !== 3 || n.textContent.trim())) {
            let blokk = h2.querySelector(":scope > .hHode");
            if (!blokk) { blokk = document.createElement("span"); blokk.className = "hHode"; h2.appendChild(blokk); }
            rest.forEach(n => blokk.appendChild(n));
          }
          if (!h2.classList.contains("medKnapper")) h2.classList.add("medKnapper");
        }
      } else {
        // uten kort: menylinjen i #topp (rekkefølgen settes i CSS)
        for (const el of linje) if (el.parentNode !== topp) { el.classList.remove("iKort"); topp.prepend(el); }
      }
      // åpen meny følger menyikonet dit det flyttes (f.eks. når lista bygges på nytt etter fanebytte)
      if (window.menyPlasserLinje) window.menyPlasserLinje();
    };
    const planlegg = () => { if (!ventet) { ventet = true; requestAnimationFrame(plasser); } };
    // snudd telefon, og Nært 3D av/på (knappene legges i menylinjen eller tas ut)
    { const tilst = () => document.body.classList.contains("staaende") + "|" + document.body.classList.contains("kameraModus"); let t0 = tilst(); new MutationObserver(() => { const n = tilst(); if (n !== t0) { t0 = n; planlegg(); } }).observe(document.body, { attributes: true, attributeFilter: ["class"] }); }
    // når lista bygges på nytt, settes søkefeltet tilbake med en gang, og fokus/markør beholdes (man kan skrive uforstyrret)
    try {
      const inp = document.getElementById("sok"), vl0 = visListe;
      visListe = function () {
        const fokus = document.activeElement === inp, a = inp.selectionStart, e = inp.selectionEnd;
        const r = vl0.apply(this, arguments);
        try { plasser(); if (fokus && document.activeElement !== inp) { inp.focus({ preventScroll: true }); try { inp.setSelectionRange(a, e); } catch (x) {} } } catch (x) {}
        return r;
      };
    } catch (x) {}
    // statuslinjen og knappene vi selv flytter endrer seg hele tiden; de skal ikke utløse ny plassering (ellers går det i ring og appen blir treg)
    const egen = n => { const e = n.nodeType === 1 ? n : n.parentElement; return !e || !!e.closest("#ferskRad, #statusKnapp, #sokBar, .nrKnapper, #menyListe, #forslag, .sekIkon"); };
    new MutationObserver(ms => { if (ms.some(m => !(m.type === "attributes" && egen(m.target)) && !(m.type === "childList" && egen(m.target)))) planlegg(); }).observe(document.getElementById("kort"), { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
    plasser();
    // sikkerhet: også når fanen i nettleseren hentes fram igjen, vinduet endrer størrelse, og jevnlig (billig sjekk),
    // så menylinjen aldri blir stående igjen på feil sted
    const igjen = () => { ventet = false; plasser(); };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) igjen(); });
    window.addEventListener("pageshow", igjen); window.addEventListener("focus", igjen); window.addEventListener("resize", igjen);
    setInterval(() => { if (!document.hidden) plasser(); }, 1500);
  })();

  // ===== HØYRE MENY / EKSTRALISTA (se CSS). Åpnes med sveip mot høyre i menylinja (liggende) og blir værende når telefonen snus
  // (stående: begge listene som én side). Lukkes med sveip mot venstre i dens menylinje (liggende) eller krysset i søkefeltet på høyre side.
  // Inni ligger en egen kopi av appen (?panel=1) med egen fane, eget søk og egen veibeskrivelse. =====
  (function () {
    const PANEL = document.body.classList.contains("panel");
    const faneI = doc => { const b = doc && doc.querySelector("#faner button.paa"); return (b && b.dataset.fane) || "steder"; };
    if (PANEL) {
      // ---- kopien inne i høyre meny
      const P = window.parent.document;
      // krysset: tømmer og lukker som på venstre side; er det ingenting å tømme eller lukke, glir høyre meny opp
      document.addEventListener("click", e => {
        const x = e.target.closest && e.target.closest("#sokLukk"); if (!x) return;
        const inp = document.getElementById("sok");
        if ((!inp || !inp.value) && !document.body.classList.contains("menyApen") && !document.body.classList.contains("guideModus")) {
          e.preventDefault(); e.stopImmediatePropagation();
          try { window.parent.lukkHoyreMeny(); } catch (err) {}
        }
      }, true);
      return;
    }
    // ---- hovedappen: håndtak og meny
    const meny = document.createElement("div"); meny.id = "hoyreMeny"; meny.hidden = true;
    document.body.append(meny);
    let ramme = null, apen = false;
    const barnDok = () => { try { return ramme && ramme.contentDocument && ramme.contentDocument.body && ramme.contentDocument.getElementById("faner") ? ramme.contentDocument : null; } catch (e) { return null; } };
    const lag = () => {
      if (ramme) return;
      ramme = document.createElement("iframe");
      ramme.title = "Høyre meny"; ramme.setAttribute("allow", "geolocation; fullscreen");
      // mens høyre meny lastes, er søkefeltet tonet ut (appen er opptatt i et par sekunder og ville svart tregt)
      document.body.classList.add("forhandsLaster");
      ramme.src = location.pathname + "?panel=1";
      ramme.addEventListener("load", () => {
        koble(); synk(true);
        // ferdig først når kopien selv er klar (lista tegnet, kartet lastet): da er det tunge arbeidet over (høyst 15 s)
        let gjort = false;
        const ferdig = () => { if (gjort) return; gjort = true; document.body.classList.remove("forhandsLaster"); };
        const d = barnDok();
        if (!d || d.body.classList.contains("klar")) ferdig();
        else { new MutationObserver((m, o) => { if (d.body.classList.contains("klar")) { o.disconnect(); ferdig(); } }).observe(d.body, { attributes: true, attributeFilter: ["class"] }); setTimeout(ferdig, 15000); }
      });
      meny.appendChild(ramme);
    };
    const hoyde = () => meny.getBoundingClientRect().height || window.innerHeight;
    const staar = () => document.body.classList.contains("staaende");
    const kortEl = document.getElementById("kort");
    // y = hvor langt menyen er ute (0 = lukket, h = helt ute). Liggende glir den ned fra toppen; stående glir den opp fra bunnen
    // og løfter liste 1 like mye, så liste 1 havner i øvre halvdel og liste 2 i nedre
    const sett = (y, glir, h) => {
      h = h || hoyde(); const st = staar();
      meny.classList.toggle("glir", !!glir); kortEl.classList.toggle("glir", !!glir && st);
      meny.style.transform = "translateY(" + (st ? h - y : y - h) + "px)";
      const loft = st && y > 0; kortEl.style.transform = loft ? "translateY(" + -y + "px)" : "";
      if (document.body.classList.contains("hoyreLoft") !== loft) document.body.classList.toggle("hoyreLoft", loft);
    };
    let sistRort = 0, venter = false;
    document.addEventListener("pointerdown", () => { sistRort = Date.now(); }, true);
    document.addEventListener("pointermove", e => { if (e.buttons) sistRort = Date.now(); }, true);
    document.addEventListener("keydown", () => { sistRort = Date.now(); }, true);
    // å snu telefonen teller som aktivitet: lastingen venter til 2 s etter at skjermen har lagt seg
    addEventListener("resize", () => { sistRort = Date.now(); });
    const forhand = () => {
      if (venter || ramme) return; venter = true;
      const prov = () => {
        if (ramme) { venter = false; return; }
        // ikke mens fanen er skjult
        if (document.hidden) { setTimeout(prov, 1000); return; }
        if (Date.now() - sistRort < 2000) { setTimeout(prov, 2000 - (Date.now() - sistRort) + 50); return; }
        const ledig = window.requestIdleCallback || (f => setTimeout(f, 200));
        ledig(() => { if (Date.now() - sistRort < 2000) { prov(); return; } venter = false; lag(); });
      };
      setTimeout(prov, 2000);
    };
    // kopien lastes av seg selv etter at appen er klar, når nettleseren er ledig og du ikke har rørt skjermen eller tastaturet på 2 sekunder,
    // så den ikke stjeler tid mens du bruker appen
    if (document.body.classList.contains("klar")) forhand();
    else { const mo = new MutationObserver(() => { if (document.body.classList.contains("klar")) { mo.disconnect(); forhand(); } }); mo.observe(document.body, { attributes: true, attributeFilter: ["class"] }); }
    // liste 2 er en liste, ikke en skuff: den lukker seg aldri av seg selv, bare når du lukker den
    // stående og helt oppe: listene blir én side (rulleposisjonen i liste 1 tas med)
    const settEnSide = paa => {
      const B = document.body.classList; if (B.contains("enSide") === paa) return;
      if (paa) { const y = kortEl.scrollTop; B.add("enSide"); malSide(); window.scrollTo(0, y); }
      else { const y = window.scrollY; B.remove("enSide"); window.scrollTo(0, 0); kortEl.scrollTop = y; }
    };
    // liste 2 står der liste 1 slutter og er like høy som innholdet sitt (skrives bare ved endring)
    const settVar = (navn, v) => { v += "px"; if (document.body.style.getPropertyValue(navn) !== v) document.body.style.setProperty(navn, v); };
    function malSide() {
      const d = barnDok(), en = document.body.classList.contains("enSide");
      const topp = kortEl.offsetTop + kortEl.offsetHeight; settVar("--dobTopp", topp);
      // liste 2 fyller minst resten av skjermen, så kartet aldri synes under den
      if (d) { const k = d.getElementById("kort"); if (k) { settVar("--dobH", Math.max(k.offsetTop + k.offsetHeight, innerHeight - topp));
          if (!k.__malt) { k.__malt = true; new ResizeObserver(() => { if (document.body.classList.contains("enSide")) malSide(); }).observe(k); } }
        if (d.documentElement.classList.contains("stablet") !== en) d.documentElement.classList.toggle("stablet", en); }
    }
    new ResizeObserver(() => { if (document.body.classList.contains("enSide")) malSide(); }).observe(kortEl);
    function apne() {
      apen = true; meny.hidden = false; document.body.classList.add("hoyreApen"); sett(hoyde(), true); synk(true);
      if (staar()) setTimeout(() => { if (apen && staar()) settEnSide(true); }, 240);
    }
    function lukk() {
      settEnSide(false);
      apen = false; document.body.classList.remove("hoyreApen", "dobbel");
      const d = barnDok(); if (d) d.body.classList.remove("dobbel");
      sett(0, true); setTimeout(() => { if (!apen) meny.hidden = true; }, 240);
    }
    window.lukkHoyreMeny = lukk; window.apneHoyreMeny = () => { lag(); apne(); }; window.hoyreMenyApen = () => apen;
    // samme fane på begge sider = «dobbel»; når menyen åpnes, får høyre side samme fane som venstre
    function synk(apning) {
      const d = barnDok(); if (!d) return;
      if (apning) { const ingen = document.body.classList.contains("ingenFane"), f = faneI(document);
        // ingen fane til venstre: høyre side velger også bort sin (trykk på den valgte)
        if (ingen) { if (!d.body.classList.contains("ingenFane")) d.querySelector("#faner button.paa")?.click(); }
        else if (faneI(d) !== f || d.body.classList.contains("ingenFane")) { const b = d.querySelector('#faner button[data-fane="' + f + '"]'); if (b) b.click(); } }
      const mork = document.body.classList.contains("mork");
      if (d.body.classList.contains("mork") !== mork) { const m = d.defaultView && d.defaultView.VK && d.defaultView.VK.morkKnapp; if (m) m.click(); }
      const dob = apen && faneI(document) === faneI(d) && !document.body.classList.contains("huskPaa") && !d.body.classList.contains("huskPaa");
      document.body.classList.toggle("dobbel", dob); d.body.classList.toggle("dobbel", dob);
    }
    // følg med på faner, Lagret og mørk modus på begge sider; bare én veibeskrivelse om gangen
    function koble() {
      const d = barnDok(); if (!d) return;
      // venstre fane styrer begge listene: bytter du fane til venstre, får høyre liste samme fane. Høyre fane styrer bare seg selv.
      let sistVenstre = faneI(document);
      const obs = () => setTimeout(() => { const f = faneI(document); if (f !== sistVenstre) { sistVenstre = f; if (apen) { synk(true); return; } } synk(false); }, 0);
      const mo = new MutationObserver(obs);
      for (const doc of [document, d]) {
        const f = doc.getElementById("faner"); if (f) mo.observe(f, { attributes: true, subtree: true, attributeFilter: ["class"] });
        mo.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
      }
      // mørk modus valgt inne i høyre meny gjelder hele appen
      new MutationObserver(() => { const m = d.body.classList.contains("mork"); if (m !== document.body.classList.contains("mork")) { const k = VK.morkKnapp; if (k) k.click(); } }).observe(d.body, { attributes: true, attributeFilter: ["class"] });
      const enRute = (fra, til) => fra.addEventListener("click", e => {
        const k = e.target.closest && e.target.closest(".ruteKnapp"); if (!k || k.classList.contains("apen")) return;
        const annen = til.querySelector(".ruteKnapp.apen"); if (annen) setTimeout(() => annen.click(), 0);
      }, true);
      enRute(document, d); enRute(d, document);
      if (window.liggSveip) window.liggSveip(d, "hoyre");
      // liggende: liste 2 er bare så høy som innholdet (resten er kart, som under liste 1); med menyen åpen får den hele høyden
      const tilpassH = () => {
        const ligg = !staar(); d.documentElement.classList.toggle("liggende", ligg);
        if (!ligg) { if (meny.style.height) meny.style.height = ""; return; }
        const k = d.getElementById("kort"); if (!k) return;
        let bunn = 0;
        if (d.body.classList.contains("menyApen")) bunn = innerHeight;
        else for (const c of k.children) { if (c.offsetHeight && getComputedStyle(c).display !== "none") bunn = Math.max(bunn, c.getBoundingClientRect().bottom); }
        const h = Math.max(80, Math.min(innerHeight, Math.ceil(bunn + 10))) + "px";
        if (meny.style.height !== h) meny.style.height = h;
      };
      let tv = 0; const planH = () => { if (!tv) tv = requestAnimationFrame(() => { tv = 0; tilpassH(); }); };
      { const k = d.getElementById("kort"); if (k) { new ResizeObserver(planH).observe(k); new MutationObserver(planH).observe(k, { childList: true, subtree: true }); } }
      new MutationObserver(planH).observe(d.body, { attributes: true, attributeFilter: ["class"] });
      addEventListener("resize", planH); planH();
    }
    // «Helt kart» slått på mens menyen er nede: menyen lukkes
    new MutationObserver(() => { if (apen && document.body.classList.contains("heltKart")) lukk(); }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", () => { if (apen) { if (!staar()) settEnSide(false); sett(hoyde(), false); synk(false); if (staar()) setTimeout(() => { if (apen && staar()) settEnSide(true); }, 240); } });
  })();
  // ===== LIGGENDE: sveip mellom liten meny, én liste + kart og to lister =====
  // Én liste + kart: sveip mot høyre på lista gir to lister (liste 2 til høyre), mot venstre gir liten meny (bare søkefeltet).
  // Liten meny: sveip mot høyre (eller ned) gir lista tilbake (et trykk i søkefeltet åpner bare menyen). To lister: sveip mot venstre gir én liste + kart.
  (function () {
    const B = document.body.classList;
    if (B.contains("panel")) return;   // liste 2 (kopien i høyre meny) styres av hovedappen, ellers ble den selv «liten meny»
    const aktiv = () => !B.contains("staaende") && !B.contains("heltKart") && !B.contains("enSide") && !B.contains("bildeFull") && !B.contains("guideFull");
    const liten = paa => { if (B.contains("listeLiten") !== paa) B.toggle("listeLiten", paa); if (paa && window.lukkMenyNaa && B.contains("menyApen")) window.lukkMenyNaa(); };
    function gjor(hvor, retn) {
      if (!aktiv()) return;
      const to = window.hoyreMenyApen && window.hoyreMenyApen();
      if (hvor === "hoyre") { if (retn === "v" && to) window.lukkHoyreMeny(); return; }
      // (sveip i menylinja) liten meny: sveip til høyre (eller ned) gir lista tilbake; én liste: venstre gir liten meny, høyre gir to lister; to lister: venstre gir én
      if (B.contains("listeLiten")) { if (retn === "h" || retn === "ned") liten(false); return; }
      if (retn === "h" && !to && window.apneHoyreMeny) window.apneHoyreMeny();
      else if (retn === "v") { if (to) window.lukkHoyreMeny(); else liten(true); }
    }
    window.liggSveip = (rot, hvor) => {
      let s = null;
      // som stående: sveipene virker bare i menylinja (raden med søkefeltet); i lista og på kartet ruller man bare
      const iMenylinja = t => { if (!t || !t.closest) return false; const i = rot.getElementById("sok"), rad = i && i.closest("h2, #topp"); return !!t.closest("#topp") || !!(rad && rad.contains(t)); };
      const start = (x, y, t) => { s = null; if (!aktiv() || !iMenylinja(t) || t.closest("#kameraVis, input[type=range], .sortMeny")) return; s = { x, y, t: performance.now(), st: window.listeRuller ? window.listeRuller().scrollTop : 0 }; };
      // et sveip: minst 40 px i én retning og tydelig mer enn i den andre (raskt), eller minst 90 px (rolig)
      const slutt = (x, y) => {
        if (!s) return; const dx = x - s.x, dy = y - s.y, dt = performance.now() - s.t, st = s.st; s = null;
        const langt = d => Math.abs(d) > 90 || (Math.abs(d) > 40 && dt < 700);
        if (langt(dx) && Math.abs(dx) > 1.4 * Math.abs(dy)) gjor(hvor, dx > 0 ? "h" : "v");
        else if (langt(dy) && Math.abs(dy) > 1.4 * Math.abs(dx)) {
          // loddrett er vanlig rulling; bare ned i liten meny (der det ikke er noen liste å rulle) betyr noe
          if (dy > 0 && st <= 2) gjor(hvor, "ned");
        }
      };
      const el = hvor === "venstre" ? rot.getElementById("kort") : rot;
      if (!el) return;
      // et langt sveip kan ende utenfor lista (over kartet): musa følges på hele vinduet, og fingeren huskes til den slippes
      // (avbryter nettleseren berøringen, regnes sveipet fra siste kjente punkt)
      let sist = null;
      el.addEventListener("touchstart", e => { if (e.touches.length === 1) { start(e.touches[0].clientX, e.touches[0].clientY, e.target); sist = [e.touches[0].clientX, e.touches[0].clientY]; } else s = null; }, { passive: true });
      el.addEventListener("touchmove", e => { const t = e.touches[0]; if (t) sist = [t.clientX, t.clientY]; }, { passive: true });
      el.addEventListener("touchend", e => { const t = e.changedTouches[0]; if (t) slutt(t.clientX, t.clientY); }, { passive: true });
      el.addEventListener("touchcancel", () => { if (sist) slutt(sist[0], sist[1]); }, { passive: true });
      el.addEventListener("pointerdown", e => { if (e.pointerType !== "touch" && e.button === 0) start(e.clientX, e.clientY, e.target); });
      (rot.defaultView || window).addEventListener("pointerup", e => { if (e.pointerType !== "touch") slutt(e.clientX, e.clientY); });
    };
    window.liggSveip(document, "venstre");
    // snus telefonen til stående, nullstilles liten meny
    new MutationObserver(() => { if (B.contains("listeLiten") && B.contains("staaende")) liten(false); }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  })();
  // ===== MOBIL: åpner du en kategori eller gate, lukkes de andre (bare én åpen om gangen) =====
  // start: ingen kategorier åpne, til brukeren selv åpner eller lukker noe
  let hovedRort = false;
  const forsteApen = () => {
    if (hovedRort) return;
    const alle = [...document.querySelectorAll("#liste details.hoved")].filter(x => x.getClientRects().length > 0); if (!alle.length) return;
    // start: alle kategorier lukket (også den nærmeste), til brukeren selv åpner noe
    alle.forEach(x => { if (x.open) x.open = false; });
  };
  window.brukerApnetHoved = d => { hovedRort = true; document.querySelectorAll("#liste details.hoved[open]").forEach(x => { if (x !== d && !x.contains(d) && !d.contains(x)) x.open = false; }); };
  new MutationObserver(forsteApen).observe(document.getElementById("liste"), { childList: true, subtree: true });
  forsteApen();
  const forsteTimer = setInterval(() => { if (hovedRort) clearInterval(forsteTimer); else forsteApen(); }, 1000);
  // også rett etter hver gang lista bygges
  try { if (typeof visListe === "function") { const vl = visListe; visListe = function () { const r = vl.apply(this, arguments); try { forsteApen(); } catch (e) {} return r; }; } } catch (e) {}
  document.getElementById("liste").addEventListener("click", e => {
    const sm = e.target.closest("details.hoved > summary"); if (!sm) return;
    hovedRort = true;
    const d = sm.parentElement; if (d.open) return; // lukkes: ingenting å gjøre
    // gatene inne i en adressegruppe er også grupper: de lukkes ikke når gruppen de ligger i åpnes
    document.querySelectorAll("#liste details.hoved[open]").forEach(x => { if (x !== d && !x.contains(d) && !d.contains(x)) x.open = false; });
  }, true);
