import re

import math
from collections import Counter
import pandas as pd
import tldextract

KATA = ['login','secure','verify','bank','account','update','signin','confirm','paypal','wallet']
TLD_UMUM = {'com','org','net','edu','gov','co','id','uk','de'}

def entropi(s):
    if not s: return 0.0
    c = Counter(s); n = len(s)
    return -sum(v/n*math.log2(v/n) for v in c.values())

def _kelas(ch):
    return 'h' if ch.isalpha() else ('a' if ch.isdigit() else 's')

def laju_lanjut(s):
    if len(s) < 2: return 1.0
    return sum(_kelas(a) == _kelas(b) for a, b in zip(s, s[1:])) / (len(s) - 1)

class PembuatFitur:
    def fit(self, urls, y):
        aman, total, huruf = Counter(), Counter(), Counter()
        for u, lab in zip(urls, y):
            e = tldextract.extract(u)
            total[e.suffix] += 1
            if lab == 0:
                aman[e.suffix] += 1
                huruf.update(e.domain.lower())
        self.prior = sum(aman.values()) / sum(total.values())
        self.p_tld = {t: (aman[t] + 10*self.prior) / (total[t] + 10) for t in total}
        n = sum(huruf.values())
        self.p_huruf = {c: v/n for c, v in huruf.items()}
        return self

    def satu(self, url):
        url = re.sub(r'^(https?://)www\.', r'\1', url.strip())
        e = tldextract.extract(url)
        nama = e.domain.lower()
        host = '.'.join(p for p in (e.subdomain, e.domain, e.suffix) if p)
        lp = [math.log(self.p_huruf.get(c, 1e-6)) for c in nama] or [0.0]
        return {
            'panjang_domain': len(host),
            'jml_subdomain' : len([p for p in e.subdomain.split('.') if p]),
            'jml_angka'     : sum(ch.isdigit() for ch in url),
            'jml_strip'     : nama.count('-'),
            'kata_curiga'   : int(any(k in url.lower() for k in KATA)),
            'entropi'       : entropi(nama),
            'tld_langka'    : int(e.suffix.split('.')[-1] not in TLD_UMUM),
            'rasio_vokal'   : sum(c in 'aeiou' for c in nama) / max(len(nama), 1),
            'peluang_tld'   : self.p_tld.get(e.suffix, self.prior),
            'laju_lanjut'   : laju_lanjut(nama),
            'peluang_huruf' : sum(lp) / len(lp),
        }

    def transform(self, urls):
        return pd.DataFrame([self.satu(u) for u in urls])
