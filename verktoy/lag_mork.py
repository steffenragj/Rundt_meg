"""Genererer skreddersydd mørk modus (nøytral mørkegrå) fra hovedstilarket i index.html.
Hver regel med lyse bakgrunner / mørk tekst / lyse kanter får en motregel under :where(body.mork) (samme spesifisitet som originalen),
plassert i <style id="morkAuto"> etter hovedstilarket. Håndskrevne body.mork-regler vinner fordi de har høyere spesifisitet."""
import re, sys, colorsys

p = sys.argv[1]
s = open(p, encoding="utf-8").read()
# vern: står det håndskrevne regler i det genererte blokket, stopper skriptet i stedet for å slette dem
gml = re.search(r'\n<style id="morkAuto">(.*?)</style>', s, flags=re.S)
if gml:
    fremmede = [l for l in gml.group(1).split('\n') if l.strip() and not l.startswith((':where(body.mork)', 'body:where(.mork)', '@media', '@container', '@supports', '/* Mørk modus'))]
    if fremmede:
        sys.exit('Stopp: det genererte blokket inneholder %d håndskrevne linjer (flytt dem til hovedstilarket først), f.eks.:\n%s' % (len(fremmede), fremmede[0][:120]))
s = re.sub(r'\n<style id="morkAuto">.*?</style>', '', s, flags=re.S)
a = s.index('<style>') + 7
b = s.index('</style>', a)
css = s[a:b]
css_nc = re.sub(r'/\*.*?\*/', '', css, flags=re.S)

NAVN = {'white': '#ffffff', 'black': '#000000'}

def parse_farge(t):
    t = t.strip().lower()
    t = NAVN.get(t, t)
    m = re.fullmatch(r'#([0-9a-f]{3,8})', t)
    if m:
        h = m.group(1)
        if len(h) in (3, 4): h = ''.join(c * 2 for c in h)
        r, g, bb = (int(h[i:i + 2], 16) for i in (0, 2, 4))
        al = int(h[6:8], 16) / 255 if len(h) == 8 else None
        return r, g, bb, al
    m = re.fullmatch(r'rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[,/]\s*([\d.]+%?))?\s*\)', t)
    if m:
        al = m.group(4)
        if al is not None: al = float(al[:-1]) / 100 if al.endswith('%') else float(al)
        return int(m.group(1)), int(m.group(2)), int(m.group(3)), al
    return None

def ut(r, g, bb, al):
    r, g, bb = (max(0, min(255, round(x))) for x in (r, g, bb))
    if al is None or al >= 1: return '#%02x%02x%02x' % (r, g, bb)
    return 'rgba(%d, %d, %d, %s)' % (r, g, bb, ('%.2f' % al).rstrip('0').rstrip('.'))

def morkFarge(c, rolle):
    """rolle: 'bg' (bakgrunn, flate), 'tekst', 'kant'. Returnerer ny farge eller None (beholdes)."""
    v = parse_farge(c)
    if not v: return None
    r, g, bb, al = v
    h, l, sat = colorsys.rgb_to_hls(r / 255, g / 255, bb / 255)
    noytral = sat < 0.18 or l > 0.93 or l < 0.08
    if rolle == 'bg':
        if noytral and l > 0.5:
            # hvit → #202124, #f1f3f4 → #303134, #e8eaed → #3c4043 osv.
            nl = 0.125 + (1 - l) * 1.1
        elif not noytral and l > 0.84:
            nl = 0.2  # lys pastell → mørk tone med samme farge
            r2, g2, b2 = colorsys.hls_to_rgb(h, nl, sat * 0.45)
            return ut(r2 * 255, g2 * 255, b2 * 255, al)
        else:
            return None
    elif rolle == 'tekst':
        if noytral and l < 0.6:
            nl = 0.91 - l * 0.55  # #202124 → #e8eaed-ish, #5f6368 → #9aa0a6-ish
        elif not noytral and l < 0.4:
            r2, g2, b2 = colorsys.hls_to_rgb(h, 0.72, min(1, sat))
            return ut(r2 * 255, g2 * 255, b2 * 255, al)
        else:
            return None
    else:  # kant
        if noytral and l > 0.5: nl = 0.22 + (1 - l) * 0.8
        elif noytral and l < 0.3: nl = 0.88
        else: return None
    r2, g2, b2 = colorsys.hls_to_rgb(h, nl, sat * 0.5)
    return ut(r2 * 255, g2 * 255, b2 * 255, al)

FARGE_RE = re.compile(r'#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\bwhite\b')
def bytt(verdi, rolle):
    endret = [False]
    def f(m):
        n = morkFarge(m.group(0), rolle)
        if n is None: return m.group(0)
        endret[0] = True
        return n
    nv = FARGE_RE.sub(f, verdi)
    return nv if endret[0] else None

ROLLER = {
    'background': 'bg', 'background-color': 'bg', 'fill': 'bg',
    'color': 'tekst', 'caret-color': 'tekst', '-webkit-text-fill-color': 'tekst',
    'border': 'kant', 'border-color': 'kant', 'border-top': 'kant', 'border-bottom': 'kant', 'border-left': 'kant', 'border-right': 'kant',
    'border-top-color': 'kant', 'border-bottom-color': 'kant', 'border-left-color': 'kant', 'border-right-color': 'kant',
    'outline': 'kant', 'outline-color': 'kant', 'stroke': 'tekst', 'column-rule': 'kant',
    'text-shadow': 'bg', 'box-shadow': 'bg',
}

def prefiks(sel):
    deler = []
    for d in split_top(sel, ','):
        d = d.strip()
        if not d: continue
        if re.match(r'(html|:root)\b', d): return None
        if re.match(r'body\b', d): deler.append('body:where(.mork)' + d[4:])
        else: deler.append(':where(body.mork) ' + d)
    return ', '.join(deler)

def split_top(t, ch):
    ut_, dybde, cur = [], 0, ''
    for c in t:
        if c in '([': dybde += 1
        elif c in ')]': dybde -= 1
        if c == ch and dybde == 0: ut_.append(cur); cur = ''
        else: cur += c
    ut_.append(cur)
    return ut_

def blokker(t):
    """Gir (prelude, kropp) for blokker på toppnivå."""
    i, n = 0, len(t)
    while i < n:
        j = t.find('{', i)
        if j < 0: break
        pre = t[i:j].strip()
        d, k = 1, j + 1
        while k < n and d:
            if t[k] == '{': d += 1
            elif t[k] == '}': d -= 1
            k += 1
        yield pre, t[j + 1:k - 1]
        i = k

def lag(t):
    ut_ = []
    for pre, kropp in blokker(t):
        if pre.startswith('@'):
            if pre.startswith(('@media', '@container', '@supports')):
                inni = lag(kropp)
                if inni: ut_.append(pre + ' { ' + ' '.join(inni) + ' }')
            continue
        if 'mork' in pre: continue
        ny = prefiks(pre)
        if not ny: continue
        dekl = []
        for d in split_top(kropp, ';'):
            if ':' not in d: continue
            prop, val = d.split(':', 1)
            prop = prop.strip().lower()
            rolle = ROLLER.get(prop)
            if not rolle: continue
            nv = bytt(val, rolle)
            if nv: dekl.append(prop + ': ' + nv.strip())
        if dekl: ut_.append(ny + ' { ' + '; '.join(dekl) + '; }')
    return ut_

regler = lag(css_nc)
blokk = '\n<style id="morkAuto">\n/* Mørk modus (nøytral mørkegrå), generert fra hovedstilarket av verktoy/lag_mork.py – ikke rediger for hånd */\n' + '\n'.join(regler) + '\n</style>'
# vern 2: linjer i det gamle blokket som ikke lages på nytt, kan være håndlagde (også i :where(body.mork)-form).
# Da stopper skriptet og viser dem; kjør med --tving når det er sjekket at de bare er utdaterte genererte regler.
if gml and '--tving' not in sys.argv:
    nye = set(regler)
    borte = [l for l in gml.group(1).split('\n') if l.strip() and not l.startswith('/* Mørk modus') and l not in nye]
    if borte:
        sys.exit('Stopp: %d linjer i det gamle blokket lages ikke på nytt (sjekk at de ikke er håndlagde, kjør så med --tving):\n' % len(borte) + '\n'.join(b[:140] for b in borte[:20]))
s = s.replace('</style>', '</style>' + blokk, 1)
open(p, 'w', encoding="utf-8").write(s)
print(len(regler), 'regler')
