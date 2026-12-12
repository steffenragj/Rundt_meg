// Rundt meg – henter på Cloudflare (ligger ved siden av appen på samme nettsted).
//
//   /api/nettside?url=…  leser forsiden og gir det bedriften selv har lagt inn:
//                        navn, beskrivelse, bildekandidater, sosiale medier.
//   /api/bilde?url=…     videresender ett bilde (så appen kan sjekke det: foto eller
//                        logo/reklame) – bare bilder, maks 4 MB.
//
// Alt annet er selve appen (filene i ./public).
// Sikring: bare http/https, ingen lokale/private adresser, høyst 5 omdirigeringer,
// HTML høyst 1,5 MB. Svar huskes i et døgn.

const UA = "Mozilla/5.0 (compatible; RundtMeg/1.0; +https://rundt-meg.st-gjengaar.workers.dev)";
const MAKS_HTML = 1_500_000;
const MAKS_BILDE = 4_000_000;
const KANDIDATER = 12;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (!u.pathname.startsWith("/api/")) return env.ASSETS.fetch(req);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (req.method !== "GET") return json({ feil: "Bare GET." }, 405);

    // svar huskes et døgn (samme adresse = samme svar)
    const cache = caches.default;
    const husket = await cache.match(req);
    if (husket) return husket;

    let svar;
    try {
      if (u.pathname === "/api/nettside") svar = json(await nettside(u.searchParams.get("url")), 200, 86400);
      else if (u.pathname === "/api/bilde") svar = await bilde(u.searchParams.get("url"));
      else svar = json({ feil: "Ukjent." }, 404);
    } catch (e) {
      svar = json({ feil: String(e && e.message || e) }, 502, 600);
    }
    if (svar.ok) ctx.waitUntil(cache.put(req, svar.clone()));
    return svar;
  }
};

function json(data, status = 200, maksAlder = 0) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, "Content-Type": "application/json; charset=utf-8", "Cache-Control": maksAlder ? "public, max-age=" + maksAlder : "no-store" }
  });
}

// ---------- sikring ----------

function trygg(adresse) {
  let u;
  try { u = new URL(adresse); } catch { throw new Error("Ugyldig nettadresse."); }
  if (!/^https?:$/.test(u.protocol)) throw new Error("Bare http og https.");
  if (u.username || u.password) throw new Error("Ugyldig nettadresse.");
  const h = u.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal")) throw new Error("Lokal adresse.");
  if (/^(127\.|10\.|0\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/.test(h)) throw new Error("Privat adresse.");
  if (h.includes(":") && /^(::1?$|f[cd]|fe80)/i.test(h)) throw new Error("Privat adresse.");
  if (!h.includes(".") && !h.includes(":")) throw new Error("Ugyldig nettadresse.");
  return u;
}

async function hent(adresse, godta) {
  let u = trygg(adresse);
  for (let i = 0; i <= 5; i++) {
    const r = await fetch(u.toString(), { redirect: "manual", headers: { "User-Agent": UA, "Accept": godta, "Accept-Language": "nb-NO,nb;q=0.9,no;q=0.8,en;q=0.5" } });
    if ([301, 302, 303, 307, 308].includes(r.status)) {
      const til = r.headers.get("Location");
      if (!til) throw new Error("Ugyldig omdirigering.");
      u = trygg(new URL(til, u).toString());
      continue;
    }
    return { r, url: u.toString() };
  }
  throw new Error("For mange omdirigeringer.");
}

async function lesOpptil(r, maks) {
  const len = +r.headers.get("Content-Length") || 0;
  if (len > maks) throw new Error("For stor.");
  const leser = r.body.getReader();
  const biter = [];
  let n = 0;
  for (;;) {
    const { value, done } = await leser.read();
    if (done) break;
    n += value.length;
    if (n > maks) { leser.cancel(); throw new Error("For stor."); }
    biter.push(value);
  }
  const ut = new Uint8Array(n);
  let p = 0;
  for (const b of biter) { ut.set(b, p); p += b.length; }
  return ut;
}

// ---------- nettsiden ----------

// HTMLRewriter gir attributter og tekst slik de står i HTML-en, med koder som &#xE5; og &amp;.
// Gjøres om til vanlig tekst (to runder, siden noen sider koder dobbelt: &amp;#xE5;).
const NAVNGITT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", aring: "å", Aring: "Å", oslash: "ø", Oslash: "Ø", aelig: "æ", AElig: "Æ", eacute: "é", Eacute: "É", egrave: "è", auml: "ä", ouml: "ö", uuml: "ü", Auml: "Ä", Ouml: "Ö", Uuml: "Ü", ndash: "–", mdash: "—", hellip: "…", laquo: "«", raquo: "»", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", copy: "©", reg: "®", trade: "™", middot: "·", bull: "•" };
function tekst(v) {
  if (v == null) return v;
  let x = String(v);
  for (let i = 0; i < 2 && /&(#\d+|#x[0-9a-f]+|[a-z]+);/i.test(x); i++) {
    x = x.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (m, k) => {
      if (k[0] === "#") { const n = k[1] === "x" || k[1] === "X" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10); try { return String.fromCodePoint(n); } catch { return m; } }
      return NAVNGITT[k] != null ? NAVNGITT[k] : m;
    });
  }
  return x.replace(/\u00a0/g, " ");
}

const SVARTELISTE = /logo|brand|banner|kampanj|campaign|promo|annonse|advert|sponsor|partner|badge|award|sertifi|certif|trustpilot|cookie|newsletter|nyhetsbrev|payment|betal|vipps|klarna|visa|mastercard|paypal|app-?store|google-?play|favicon|sprite|tracking|pixel|placeholder|spacer|loading|avatar|icon|ikon|flag|arrow|qr-?code|signatur|rating/i;
const SOME = [["Facebook", /(^|\.)facebook\.com$/], ["Instagram", /(^|\.)instagram\.com$/], ["YouTube", /(^|\.)youtube\.com$/], ["TikTok", /(^|\.)tiktok\.com$/], ["LinkedIn", /(^|\.)linkedin\.com$/], ["X", /(^|\.)(x|twitter)\.com$/]];
const BOKS = new Set(["div", "section", "footer", "aside", "ul", "ol", "nav", "span", "figure", "p"]);

function tegnsett(ctype, bytes) {
  let m = /charset=([\w-]+)/i.exec(ctype || "");
  if (!m) m = /<meta[^>]+charset=["']?([\w-]+)/i.exec(new TextDecoder("latin1").decode(bytes.slice(0, 4096)));
  try { return new TextDecoder(m ? m[1] : "utf-8"); } catch { return new TextDecoder("utf-8"); }
}

function storstISrcset(v) {
  let beste = null, b = -1;
  for (const del of String(v).split(",")) {
    const [url, w] = del.trim().split(/\s+/);
    const n = w && /w$/.test(w) ? parseInt(w) : 0;
    if (url && n >= b) { beste = url; b = n; }
  }
  return beste;
}

async function nettside(adresse) {
  if (!adresse) throw new Error("Mangler nettadresse.");
  if (!/^https?:\/\//i.test(adresse)) adresse = "https://" + adresse;
  const { r, url } = await hent(adresse, "text/html,application/xhtml+xml");
  if (!r.ok) throw new Error("Nettsiden svarte " + r.status + ".");
  const ctype = r.headers.get("Content-Type") || "";
  if (!/html/i.test(ctype)) throw new Error("Ikke en nettside.");
  const bytes = await lesOpptil(r, MAKS_HTML);
  const html = tegnsett(ctype, bytes).decode(bytes);

  const meta = {};
  const ld = [];
  const bilder = [];      // [url, prioritet]
  const some = new Map();
  let tittel = "", ldTekst = null, skjult = 0;

  const absolutt = v => { try { return new URL(tekst(String(v)).trim(), url).toString(); } catch { return null; } };
  // samme bilde i flere størrelser (bilde-1024x683.jpg, bilde.jpg?width=800, bilde@2x.jpg, /w_800/) = ett bilde;
  // den største varianten beholdes
  const nokkel = a => {
    const u = new URL(a);
    let sti = decodeURIComponent(u.pathname).toLowerCase()
      .replace(/[-_](\d{2,4})x(\d{2,4})(?=\.\w+$)/, "")
      .replace(/[-_]scaled(?=\.\w+$)/, "")
      .replace(/@\dx(?=\.\w+$)/, "")
      .replace(/\/(w|h|c|q|f)_[^/]+(?=\/)/g, "")
      .replace(/\/(\d{2,4})x(\d{2,4})?\//g, "/")
      .replace(/\.(jpe?g|png|webp|avif)$/, "");
    return u.hostname.replace(/^www\./, "") + sti;
  };
  const storrelse = a => { const m = /(\d{2,4})x(\d{2,4})(?=\.\w+$)/.exec(a) || /[?&](?:w|width)=(\d+)/.exec(a); return m ? +m[1] : 99999; };
  const leggBilde = (v, pri) => {
    const a = v && absolutt(v);
    if (!a || !/^https?:/.test(a)) return;
    const sti = new URL(a).pathname.toLowerCase();
    if (/\.(svg|ico|gif)$/.test(sti) || SVARTELISTE.test(sti)) return;
    const k = nokkel(a), finnes = bilder.find(b => b[2] === k);
    if (!finnes) bilder.push([a, pri, k]);
    else if (storrelse(a) > storrelse(finnes[0])) { finnes[0] = a; finnes[1] = Math.max(finnes[1], pri); }
    else finnes[1] = Math.max(finnes[1], pri);
  };

  await new HTMLRewriter()
    .on("meta", { element(e) {
      const k = (e.getAttribute("property") || e.getAttribute("name") || e.getAttribute("itemprop") || "").toLowerCase();
      const v = e.getAttribute("content");
      if (k && v && !(k in meta)) meta[k] = tekst(v).trim();
    } })
    .on("title", { text(t) { tittel += t.text; } })
    .on("link[rel]", { element(e) {
      const rel = (e.getAttribute("rel") || "").toLowerCase();
      if (rel.includes("image_src")) leggBilde(e.getAttribute("href"), 80);
    } })
    .on('script[type="application/ld+json"]', {
      element(e) { ldTekst = ""; e.onEndTag(() => { ld.push(ldTekst); ldTekst = null; }); },
      text(t) { if (ldTekst != null) ldTekst += t.text; }
    })
    // bunntekst og partner-/sertifikatblokker har logoer, ikke bilder
    .on("footer, aside, [class*=footer], [id*=footer], [class*=partner], [class*=sponsor], [class*=sertifi], [class*=certif], [class*=logo], [class*=member], [class*=award]", { element(e) {
      if (!BOKS.has(e.tagName)) return;
      skjult++;
      try { e.onEndTag(() => { skjult--; }); } catch { skjult--; }
    } })
    .on("img", { element(e) {
      if (skjult > 0) return;
      const tekst = [e.getAttribute("alt"), e.getAttribute("class"), e.getAttribute("id"), e.getAttribute("title")].join(" ");
      if (SVARTELISTE.test(tekst)) return;
      const b = parseInt(e.getAttribute("width")) || 0, h = parseInt(e.getAttribute("height")) || 0;
      if ((b && b < 200) || (h && h < 120)) return;
      const src = (e.getAttribute("data-srcset") && storstISrcset(e.getAttribute("data-srcset")))
        || (e.getAttribute("srcset") && storstISrcset(e.getAttribute("srcset")))
        || e.getAttribute("data-src") || e.getAttribute("data-lazy-src") || e.getAttribute("data-original") || e.getAttribute("src");
      if (src && !src.startsWith("data:")) leggBilde(src, 40);
    } })
    .on("a[href]", { element(e) {
      const a = absolutt(e.getAttribute("href"));
      if (!a) return;
      let h;
      try { h = new URL(a); } catch { return; }
      if (/share|sharer|intent|\/dialog\/|plugins|\/hashtag\//i.test(h.pathname)) return;
      for (const [navn, re] of SOME) if (re.test(h.hostname) && !some.has(navn) && h.pathname.length > 1) some.set(navn, a);
    } })
    .transform(new Response(html))
    .arrayBuffer();

  // Schema.org
  let ldNavn = null, ldBesk = null;
  const besok = x => {
    if (Array.isArray(x)) return x.forEach(besok);
    if (!x || typeof x !== "object") return;
    if (x["@graph"]) besok(x["@graph"]);
    const typer = [].concat(x["@type"] || []).map(String);
    if (typer.some(t => /Organization|Business|Restaurant|Store|Hotel|Hostel|Cafe|Bakery|Shop|Establishment|Place|Attraction|Museum/i.test(t))) {
      ldNavn = ldNavn || x.name;
      ldBesk = ldBesk || x.description;
      [].concat(x.image || []).forEach(i => leggBilde(typeof i === "string" ? i : i && (i.url || i.contentUrl), 85));
      [].concat(x.sameAs || []).forEach(s => { try { const h = new URL(s); for (const [navn, re] of SOME) if (re.test(h.hostname) && !some.has(navn)) some.set(navn, s); } catch {} });
    }
  };
  for (const t of ld) { try { besok(JSON.parse(t)); } catch {} }

  for (const k of ["og:image", "og:image:url", "og:image:secure_url"]) if (meta[k]) leggBilde(meta[k], 100);
  for (const k of ["twitter:image", "twitter:image:src"]) if (meta[k]) leggBilde(meta[k], 90);
  bilder.sort((a, b) => b[1] - a[1]);

  let besk = meta["description"] || meta["og:description"] || meta["twitter:description"] || tekst(ldBesk) || null;
  if (besk) {
    besk = besk.replace(/\s+/g, " ").trim();
    if (/cookie|informasjonskapsl|javascript/i.test(besk) || besk.length < 25) besk = null;
    else if (besk.length > 260) {
      const kutt = besk.slice(0, 260), slutt = Math.max(kutt.lastIndexOf(". "), kutt.lastIndexOf("! "));
      besk = slutt > 80 ? kutt.slice(0, slutt + 1) : kutt.replace(/\s+\S*$/, "") + " …";
    }
  }

  return {
    url,
    navn: tekst(ldNavn || meta["og:site_name"] || tittel.trim() || "") || null,
    beskrivelse: besk,
    bilder: bilder.slice(0, KANDIDATER).map(b => b[0]),
    some: [...some].map(([navn, url]) => ({ navn, url }))
  };
}

// ---------- bilder ----------

async function bilde(adresse) {
  if (!adresse) throw new Error("Mangler bildeadresse.");
  const { r } = await hent(adresse, "image/avif,image/webp,image/jpeg,image/png,image/*;q=0.8");
  if (!r.ok) throw new Error("Bildet svarte " + r.status + ".");
  const ctype = (r.headers.get("Content-Type") || "").toLowerCase();
  if (!ctype.startsWith("image/") || ctype.includes("svg")) throw new Error("Ikke et bilde.");
  const bytes = await lesOpptil(r, MAKS_BILDE);
  return new Response(bytes, { headers: { ...CORS, "Content-Type": ctype, "Cache-Control": "public, max-age=86400" } });
}
