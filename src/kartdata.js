// Kartdata: tolking av OpenStreetMap-data til stedene, byggene, stiene og gangnettet appen viser. Ren kode uten skjerm (DOM),
// så den kan kjøres både i appen og i bakgrunnstråden (kartdata-arbeider.js).
export function avstand(a, b) {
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
const HOPP = new Set(["waste_basket", "street_lamp", "traffic_signals", "crossing", "give_way", "stop", "street_cabinet", "surveillance", "parking_space", "parking_entrance", "grit_bin", "waste_disposal", "loading_dock", "vacuum_cleaner", "payment_terminal", "trolley_bay", "ticket_validator", "lounger", "table", "vacant", "charcoal_pile", "district", "hunting_stand", "dog_toilet", "watering_place", "sanitary_dump_station", "smoking_area", "bleachers", "outdoor_seating", "letter_box", "mailroom", "camp_pitch"]);
export const PREFIKS_KAT = { office: "Kontor", craft: "Håndverk", healthcare: "Helse", natural: "Natur", sted: "Stedsnavn" };
// ukjente verdier får kategori etter hvilken OSM-nøkkel de kom fra, så de ikke havner i «Annet»
export const TYPE_NOKKEL = Object.create(null);
export function kategoriRaa(type) {
  if (KATEGORI[type]) return KATEGORI[type];
  if (!type) return "Annet";
  const del = type.split(":");
  if (del.length > 1 && PREFIKS_KAT[del[0]]) return PREFIKS_KAT[del[0]];
  return "Annet";
}
export function meterTilGrader(lat, meter) {
  return { dLat: meter / 111320, dLon: meter / (111320 * Math.cos(lat * Math.PI / 180)) };
}
export const TYPE_NAVN = {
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
export const INFO_TYPE = { board: "Informasjonstavle", map: "Kart", guidepost: "Veiviser", office: "Turistkontor", terminal: "Infoskjerm", visitor_centre: "Besøkssenter", tactile_map: "Taktilt kart", tactile_model: "Taktil modell", route_marker: "Rutemerke", audioguide: "Lydguide" };
export const BANE = { soccer: "Fotballbane", basketball: "Basketballbane", tennis: "Tennisbane", volleyball: "Volleyballbane", beachvolleyball: "Sandvolleyballbane", handball: "Håndballbane", athletics: "Friidrettsbane", running: "Løpebane", skateboard: "Skatepark", ice_skating: "Skøytebane", ice_hockey: "Ishockeybane", bandy: "Bandybane", golf: "Golfbane", multi: "Flerbruksbane", table_tennis: "Bordtennisbord", boules: "Boulebane", climbing: "Klatrevegg", padel: "Padelbane", american_football: "Amerikansk fotballbane", equestrian: "Ridebane", shooting: "Skytebane", basketball_hoop: "Basketkurv", bmx: "BMX-bane", cycling: "Sykkelbane", pump_track: "Pumptrack", rugby_union: "Rugbybane", cricket: "Cricketbane", baseball: "Baseballbane", floorball: "Innebandybane", swimming: "Svømmebasseng", fitness: "Treningsapparater", calisthenics: "Treningspark", disc_golf: "Frisbeegolf", futsal: "Futsalbane" };
export const PARK_TYPE = { "multi-storey": "Parkeringshus", underground: "Parkeringskjeller", surface: "Parkeringsplass", street_side: "Gateparkering", lane: "Gateparkering", on_kerb: "Gateparkering", half_on_kerb: "Gateparkering", garage_boxes: "Garasjeanlegg", carports: "Carport", rooftop: "Takparkering", layby: "Lomme" };
export const PARK_ADG = { private: "privat", customers: "kun kunder", residents: "kun beboere", permit: "med tillatelse", destination: "kun til mål", delivery: "kun levering" };
export const KUNST_TYPE = { sculpture: "Skulptur", statue: "Statue", bust: "Byste", mural: "Veggmaleri", painting: "Maleri", installation: "Installasjon", relief: "Relieff", graffiti: "Graffiti", stone: "Steinskulptur", mosaic: "Mosaikk", fountain: "Fontene", architecture: "Arkitektur", street_art: "Gatekunst", land_art: "Landskapskunst", photograph: "Fotografi", tile: "Flisekunst" };
export const MINNE_TYPE = { plaque: "Minneplate", blue_plaque: "Minneplate", stolperstein: "Snublestein", war_memorial: "Krigsminne", statue: "Statue", bust: "Byste", stone: "Minnestein", obelisk: "Obelisk", cross: "Minnekors", sculpture: "Skulptur", bench: "Minnebenk", tree: "Minnetre", stele: "Bautastein", ghost_bike: "Minnesykkel" };
export const LE_TYPE = { lean_to: "Gapahuk", picnic_shelter: "Rasteskur", public_transport: "Busskur", basic_hut: "Enkel hytte", weather_shelter: "Værskur", rock_shelter: "Heller", gazebo: "Paviljong", sun_shelter: "Solskjerm", field_shelter: "Dyreskur" };
// presis type ut fra OSM-undertagger (null = ingen bedre enn kategorien)
export function detaljType(s) {
  const t = s.tags || {}, f = v => String(v || "").split(";")[0].trim();
  if ((s.type === "pitch" || s.type === "track") && BANE[f(t.sport)]) return BANE[f(t.sport)];
  if (s.type === "parking") { const b = PARK_TYPE[t.parking] || "Parkeringsplass", a = PARK_ADG[t.access]; return a ? b + " (" + a + ")" : b; }
  if (s.type === "artwork" && KUNST_TYPE[f(t.artwork_type)]) return KUNST_TYPE[f(t.artwork_type)];
  if ((s.type === "memorial" || s.type === "monument") && MINNE_TYPE[f(t.memorial)]) return MINNE_TYPE[f(t.memorial)];
  if (s.type === "shelter" && LE_TYPE[t.shelter_type]) return LE_TYPE[t.shelter_type];
  if (s.type === "information" && INFO_TYPE[t.information]) return INFO_TYPE[t.information];
  return null;
}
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
// Gangnettet lages pakket (tallrekker): det er stort, og i denne formen går det raskt å sende fra bakgrunnstråden til appen.
// veinettFra pakker det ut til formen appen bruker ({ naboer, pos }).
function byggVeinett(doc, noder) {
  const nr = new Map(), ids = [], xy = [], fra = [], til = [], len = [], inf = [], infos = [];
  const punkt = (id, n) => { let i = nr.get(id); if (i === undefined) { i = ids.length; nr.set(id, i); ids.push(id); xy.push(n.lat, n.lon); } return i; };
  for (const el of doc.getElementsByTagName("way")) {
    const t = lesTags(el);
    if (!t.highway || !GA_OK.test(t.highway)) continue;
    if (t.foot === "no" || t.access === "no" && t.foot !== "yes") continue;
    const straff = t.highway === "steps" ? 1.3 : 1;
    const ii = infos.push({ navn: veiNavn(t), hw: t.highway, kryss: t.footway === "crossing" || t.highway === "crossing", fortau: t.footway === "sidewalk", harNavn: !!t.name, wid: el.getAttribute("id"), sf: t.surface || null, tt: t.tracktype || null }) - 1;
    let forrige = null;
    for (const barn of el.children) {
      if (barn.tagName !== "nd") continue;
      const id = barn.getAttribute("ref");
      const n = noder.get(id);
      if (!n) { forrige = null; continue; }
      const i = punkt(id, n);
      if (forrige !== null) {
        const l = avstandPresis(noder.get(ids[forrige]), n) * straff;
        fra.push(forrige, i); til.push(i, forrige); len.push(l, l); inf.push(ii, ii);
      }
      forrige = i;
    }
  }
  return { ids, xy: new Float64Array(xy), fra: new Int32Array(fra), til: new Int32Array(til), len: new Float64Array(len), inf: new Int32Array(inf), infos };
}
export function veinettFra(p) {
  if (!p) return null;
  const pos = new Map(), naboer = new Map();
  for (let i = 0; i < p.ids.length; i++) pos.set(p.ids[i], { lat: p.xy[2 * i], lon: p.xy[2 * i + 1] });
  for (let k = 0; k < p.fra.length; k++) {
    const a = p.ids[p.fra[k]];
    let liste = naboer.get(a); if (!liste) naboer.set(a, liste = []);
    liste.push({ til: p.ids[p.til[k]], len: p.len[k], ...p.infos[p.inf[k]] });
  }
  return { naboer, pos };
}
export function avstandPresis(a, b) {
  const cos = Math.cos(((a.lat + b.lat) / 2) * Math.PI / 180);
  return Math.hypot((b.lon - a.lon) * 111320 * cos, (b.lat - a.lat) * 111320);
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
export function tolk(tags, lat, lon, ut, poly, omr, oid) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
  const type = typeAv(tags);
  if (type === "information" && !tags.name && !INFO_TYPE[tags.information] && !tags.description && !tags.inscription && !tags.board_type) return;
  if (type && type !== "information" && !tags.name && !TYPE_NAVN[type] && !tags.description && !detaljType({ type, tags })) return;
  if (type && !HOPP.has(type) && !privatHage(tags) && (tags.name || kategoriRaa(type) !== "Annet" || TYPE_NAVN[type])) ut.push({ name: tags.name || "", type, lat, lon, tags, omr: omr || poly || null, oid: oid || null });
  const adr = adresseAv(tags);
  if (adr) ut.push({ name: adr, type: "adresse", lat, lon, poly: poly || null });
}
function lagBygg(ring) {
  let w = Infinity, e = -Infinity, s = Infinity, n = -Infinity;
  for (const [x, y] of ring) { if (x < w) w = x; if (x > e) e = x; if (y < s) s = y; if (y > n) n = y; }
  return { ring, w, e, s, n };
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
export function osmJsonTilDok(j) {
  const d = new OsmDok();
  for (const e of j.elements || []) {
    if (e.type === "node") d._t.node.push(new OsmEl("node", { id: e.id, lat: e.lat, lon: e.lon, timestamp: e.timestamp }, e.tags));
    else if (e.type === "way") d._t.way.push(new OsmEl("way", { id: e.id, timestamp: e.timestamp }, e.tags, (e.nodes || []).map(osmNd)));
    else if (e.type === "relation") d._t.relation.push(new OsmEl("relation", { id: e.id, timestamp: e.timestamp }, e.tags, (e.members || []).map(m => new OsmEl("member", { type: m.type, ref: m.ref, role: m.role }))));
  }
  return d;
}
export function navnNokkel(x) { return String(x || "").toLowerCase().replace(/[\u2018\u2019\u02bc`\u00b4]/g, "'").replace(/\s+/g, " ").trim(); }
// ---- TEST: stier og turveier ----
export const STI_TYPE = { path: "Sti", track: "Traktorvei", footway: "Turvei" };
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

// ===== Henting av kartruter (eget kompakt JSON-format, gzippet). Brukes av bakgrunnstråden – og av appen hvis tråden ikke virker. =====
export function lagRuteHenter(maks = 400) {
  const cache = new Map();
  return url => {
    if (cache.has(url)) { const p = cache.get(url); cache.delete(url); cache.set(url, p); return p; }
    const p = (async () => {
      const r = await fetch(url);
      if (!r.ok) throw new Error("HTTP " + r.status);
      const buf = await r.arrayBuffer(), b = new Uint8Array(buf);
      // gzippet fil (vanlig), eller allerede pakket ut av nettleseren
      const tekst = b[0] === 0x1f && b[1] === 0x8b
        ? await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).text()
        : new TextDecoder().decode(buf);
      return JSON.parse(tekst);
    })();
    p.catch(() => cache.delete(url));
    cache.set(url, p);
    while (cache.size > maks) cache.delete(cache.keys().next().value);
    return p;
  };
}
// rutene slått sammen til ett dokument; null hvis noen mangler (uten nett holder det med de som er lastet ned)
export async function ruteDok(hent, urler, avNett) {
  const svar = await Promise.allSettled(urler.map(hent));
  const docs = svar.filter(x => x.status === "fulfilled").map(x => x.value);
  if (docs.length < svar.length && (!avNett || !docs.length)) return null;
  return jsonRuterTilDok(docs);
}
// ===== Kartdata → steder (med adresser og stier), bygg, gatenes Wikipedia-merker og gangnettet =====
export function tolkKart(doc, lat, lon, meter, lokal) {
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
  lagStier(doc, noder, lat, lon, meter, steder);
  const veinett = lokal ? null : byggVeinett(doc, noder);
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
  return { steder, bygg, gater: gaterNy, veinett };
}
