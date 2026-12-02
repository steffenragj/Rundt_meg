#!/usr/bin/env python3
"""
Lager kartruter for Rundt meg fra en OpenStreetMap-fil (.osm.pbf).

Hver rute er en liten, kompakt JSON-fil (gzippet):
  ruter/<nøkkel>.json.gz
  {"v":2, "n":[[id, lat, lon, {tagger}, "dato"?]],          lat/lon i milliontedels grader (heltall)
          "w":[[id, {tagger}, "dato"|0, [lat0, lon0, dlat1, dlon1, ...]]],   koordinater som differanser
          "r":[[id, lat, lon, {tagger}, "dato"?]]}           relasjoner som ett midtpunkt
Veipunktene har ingen id: appen kjenner dem igjen på koordinatene (felles punkt = samme koordinater),
slik at veier som møtes, fortsatt henger sammen i veinettet.
Rutene er et kvadtre over lat 56–72, lon 0–32: en rute deles i fire så lenge den er større enn GRENSE byte,
ned til nivå MAKS_NIVA (ca. 220 × 220 m). Oversikten over alle ruter ligger i ruter/indeks.json.

Med i rutene: steder (samme nøkler som appen bruker), adresser, bygninger, alle veier og stier,
og relasjoner (multipolygon/site) med steds-nøkler – relasjonene som ett midtpunkt (lat/lon), uten medlemmer.

Bruk: python3 bygg_ruter.py inn.osm.pbf ut-mappe
"""
import gzip, json, os, sys, time, subprocess, tempfile
import osmium

ROT = (56.0, 0.0, 72.0, 32.0)      # sør, vest, nord, øst
MAKS_NIVA = 13                     # 16° / 2^13 ≈ 0,002° breddegrad ≈ 217 m
GRENSE = int(os.environ.get("RUTE_GRENSE", "400000"))   # maks ukomprimert størrelse per rute (byte), før den deles

STED_NOKLER = ("amenity", "shop", "tourism", "leisure", "historic", "office", "craft", "healthcare",
               "natural", "man_made", "place", "landuse", "railway", "public_transport", "emergency",
               "aeroway", "aerialway", "barrier", "mountain_pass", "piste:type", "wikipedia", "wikidata")
LANDUSE_OK = {"allotments", "cemetery"}
NATURAL_OK = {"peak", "hill", "spring", "waterfall", "cave_entrance", "rock", "stone", "beach", "cape", "saddle", "arch", "scree"}


def relevant(tags):
    """Har objektet noe appen bruker?"""
    for k, v in tags.items():
        if k.startswith("addr:"):
            return True
        if k in ("building", "highway"):
            return True
        if k in STED_NOKLER:
            if k == "landuse" and v not in LANDUSE_OK:
                continue
            if k == "natural" and v not in NATURAL_OK:
                continue
            return True
    return False


def quadkey(lat, lon, niva=MAKS_NIVA):
    s, w, n, e = ROT
    if not (s <= lat < n and w <= lon < e):
        return None
    y = int((n - lat) / (n - s) * (1 << niva))
    x = int((lon - w) / (e - w) * (1 << niva))
    k = []
    for i in range(niva - 1, -1, -1):
        k.append(str(((y >> i) & 1) * 2 + ((x >> i) & 1)))
    return "".join(k)


# tagger appen aldri bruker (samme som appen selv ser bort fra), tas ikke med
UNYTTIG = ("source", "check_date", "survey", "fixme", "FIXME", "note", "created_by", "addr:country", "import", "nvdb:")


def jtags(tags):
    return json.dumps({k: v for k, v in tags.items() if not k.startswith(UNYTTIG)}, ensure_ascii=False, separators=(",", ":"))


E6 = 1_000_000


def steds_tagger(t):
    """Har objektet noe mer enn bygning/vei/adresse? (da tas endringsdatoen med)"""
    return any(k in STED_NOKLER for k in t)


def ts(o):
    try:
        return o.timestamp.strftime("%Y-%m-%dT%H:%M:%SZ")
    except Exception:
        return None


class Relasjoner(osmium.SimpleHandler):
    """Pass 1: hvilke relasjoner trengs, og hvilke veier/noder de består av."""
    def __init__(self):
        super().__init__()
        self.rel = {}        # rid -> {tags, ts, veier:[], noder:[]}
        self.vei_til = {}    # wid -> [rid]
        self.node_til = {}

    def relation(self, r):
        t = {x.k: x.v for x in r.tags}
        if t.get("type") not in ("multipolygon", "site"):
            return
        if not any(k in STED_NOKLER and not (k == "landuse" and t[k] not in LANDUSE_OK)
                   and not (k == "natural" and t[k] not in NATURAL_OK) for k in t):
            return
        d = {"tags": t, "ts": ts(r), "sum": [0.0, 0.0, 0]}
        self.rel[r.id] = d
        for m in r.members:
            if m.type == "w":
                self.vei_til.setdefault(m.ref, []).append(r.id)
            elif m.type == "n":
                self.node_til.setdefault(m.ref, []).append(r.id)


class Ruter(osmium.SimpleHandler):
    """Pass 2: skriv hver bit som én linje «quadkey<TAB>xml» til en midlertidig fil."""
    def __init__(self, ut, rel):
        super().__init__()
        self.ut = ut
        self.rel = rel
        self.antall = {"n": 0, "w": 0, "r": 0}

    def skriv(self, qk, xml):
        self.ut.write(qk + "\t" + xml + "\n")

    def node(self, n):
        if n.id in self.rel.node_til:
            for rid in self.rel.node_til[n.id]:
                s = self.rel.rel[rid]["sum"]; s[0] += n.location.lat; s[1] += n.location.lon; s[2] += 1
        if not n.tags:
            return
        t = {x.k: x.v for x in n.tags}
        if not relevant(t):
            return
        lat, lon = n.location.lat, n.location.lon
        qk = quadkey(lat, lon)
        if qk is None:
            return
        tid = ts(n) if steds_tagger(t) else None
        self.skriv(qk, "n[%d,%d,%d,%s%s]" % (n.id, round(lat * E6), round(lon * E6), jtags(t),
                                             ',"%s"' % tid[:10] if tid else ""))
        self.antall["n"] += 1

    def way(self, w):
        brukt_rel = w.id in self.rel.vei_til
        t = {x.k: x.v for x in w.tags}
        rel_vei = relevant(t)
        if not rel_vei and not brukt_rel:
            return
        pkt = []
        for nd in w.nodes:
            if nd.location.valid():
                pkt.append((nd.ref, nd.location.lat, nd.location.lon))
        if brukt_rel:
            for rid in self.rel.vei_til[w.id]:
                s = self.rel.rel[rid]["sum"]
                for _, la, lo in pkt:
                    s[0] += la; s[1] += lo; s[2] += 1
        if not rel_vei or not pkt:
            return
        celler = {q for q in (quadkey(la, lo) for _, la, lo in pkt) if q}
        if not celler:
            return
        tid = ts(w) if steds_tagger(t) else None
        k, fy, fx = [], 0, 0
        for _, la, lo in pkt:
            y, x = round(la * E6), round(lo * E6)
            k.append(y - fy); k.append(x - fx); fy, fx = y, x
        vei = 'w[%d,%s,%s,[%s]]' % (w.id, jtags(t), '"%s"' % tid[:10] if tid else "0", ",".join(map(str, k)))
        for q in celler:
            self.skriv(q, vei)
        self.antall["w"] += 1

    def ferdig_relasjoner(self):
        for rid, d in self.rel.rel.items():
            s = d["sum"]
            if not s[2]:
                continue
            lat, lon = s[0] / s[2], s[1] / s[2]
            qk = quadkey(lat, lon)
            if qk is None:
                continue
            self.skriv(qk, "r[%d,%d,%d,%s%s]" % (rid, round(lat * E6), round(lon * E6), jtags(d["tags"]),
                                                 ',"%s"' % d["ts"][:10] if d["ts"] else ""))
            self.antall["r"] += 1


MAKS_FILER = 19_000                # Cloudflare (gratis): 20 000 filer per versjon, inkl. appen

def velg_blader(storrelse, grense):
    """Kvadtre ovenfra og ned: en rute blir et blad når den er liten nok eller på maks nivå."""
    sum_pref = {}
    for q, b in storrelse.items():
        for i in range(0, len(q) + 1):
            p = q[:i]
            sum_pref[p] = sum_pref.get(p, 0) + b
    blader = []
    stakk = [""]
    while stakk:
        p = stakk.pop()
        b = sum_pref.get(p, 0)
        if not b:
            continue
        if b <= grense or len(p) >= MAKS_NIVA:
            blader.append(p)
        else:
            stakk.extend(p + c for c in "0123")
    return sorted(blader)


def main(inn, utmappe):
    t0 = time.time()
    rel = Relasjoner()
    rel.apply_file(inn)
    print("relasjoner som trengs:", len(rel.rel), f"({time.time()-t0:.0f} s)", flush=True)

    tmp = tempfile.mkdtemp()
    linjer = os.path.join(tmp, "linjer.tsv")
    with open(linjer, "w", encoding="utf-8") as f:
        h = Ruter(f, rel)
        h.apply_file(inn, locations=True, idx="flex_mem")
        h.ferdig_relasjoner()
    print("skrevet:", h.antall, f"({time.time()-t0:.0f} s)", flush=True)

    # sorter på quadkey, så hver rute ligger samlet
    sortert = os.path.join(tmp, "sortert.tsv")
    subprocess.run(["sort", "-t", "\t", "-k1,1", "-S", "50%", "-T", tmp, "-o", sortert, linjer], check=True,
                   env=dict(os.environ, LC_ALL="C"))
    os.remove(linjer)

    storrelse = {}
    with open(sortert, encoding="utf-8") as f:
        for l in f:
            q = l[:MAKS_NIVA]
            storrelse[q] = storrelse.get(q, 0) + len(l) - MAKS_NIVA
    grense = GRENSE
    blader = velg_blader(storrelse, grense)
    while len(blader) > MAKS_FILER:       # for mange filer: større ruter
        grense = int(grense * 1.3)
        blader = velg_blader(storrelse, grense)
    print("ruter:", len(blader), "grense:", grense, f"({time.time()-t0:.0f} s)", flush=True)

    rutemappe = os.path.join(utmappe, "ruter")
    os.makedirs(rutemappe, exist_ok=True)
    bladsett = set(blader)
    def blad_for(q):
        for i in range(len(q), -1, -1):
            if q[:i] in bladsett:
                return q[:i]
        return None
    def skriv_rute(b, deler):
        with gzip.open(os.path.join(rutemappe, (b or "rot") + ".json.gz"), "wt", encoding="utf-8", compresslevel=9) as ut:
            ut.write('{"v":2,"n":[' + ",".join(deler["n"]) + '],"w":[' + ",".join(deler["w"]) + '],"r":[' + ",".join(deler["r"]) + ']}')
    naa, deler, sett = None, None, None
    with open(sortert, encoding="utf-8") as f:
        for l in f:
            q, x = l.rstrip("\n").split("\t", 1)
            b = blad_for(q)
            if b != naa:
                if deler is not None:
                    skriv_rute(naa, deler)
                naa, deler, sett = b, {"n": [], "w": [], "r": []}, set()
            if x in sett:        # samme vei skrevet fra flere celler i samme rute
                continue
            sett.add(x)
            deler[x[0]].append(x[1:])
    if deler is not None:
        skriv_rute(naa, deler)
    os.remove(sortert)

    with open(os.path.join(rutemappe, "indeks.json"), "w") as f:
        json.dump({"versjon": 2, "format": "json", "laget": time.strftime("%Y-%m-%d"), "rot": ROT, "maksNiva": MAKS_NIVA,
                   "blader": blader}, f, separators=(",", ":"))
    print("ferdig", f"({time.time()-t0:.0f} s)")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
