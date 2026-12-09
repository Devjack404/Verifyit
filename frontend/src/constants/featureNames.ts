// Nama fitur model -> nama yang mudah dipahami + penjelasan singkat
export const FEATURE_INFO: Record<string, { name: string; hint: string }> = {
  panjang_domain: { name: "Panjang domain", hint: "Jumlah karakter nama host (termasuk subdomain dan TLD)" },
  jml_subdomain: { name: "Jumlah subdomain", hint: "Banyaknya bagian subdomain, misalnya 'www' dihitung 1" },
  jml_angka: { name: "Jumlah angka di URL", hint: "Banyaknya digit (0-9) di seluruh URL" },
  jml_strip: { name: "Jumlah tanda strip (-)", hint: "Banyaknya tanda '-' pada nama domain" },
  kata_curiga: { name: "Kata mencurigakan", hint: "1 jika URL memuat kata seperti login, secure, verify, bank" },
  entropi: { name: "Keacakan nama domain", hint: "Makin tinggi, makin acak susunan hurufnya" },
  tld_langka: { name: "Akhiran domain langka", hint: "1 jika akhiran (TLD) bukan yang umum seperti .com, .org, .id" },
  rasio_vokal: { name: "Rasio huruf vokal", hint: "Perbandingan huruf vokal terhadap panjang nama domain" },
  peluang_tld: { name: "Keamanan akhiran domain (TLD)", hint: "Seberapa sering TLD ini muncul di URL aman pada data latih" },
  laju_lanjut: { name: "Kelancaran susunan karakter", hint: "Seberapa sering huruf/angka berganti jenis pada nama domain" },
  peluang_huruf: { name: "Kewajaran susunan huruf", hint: "Seberapa mirip huruf domain dengan domain aman pada data latih" },
};

export function featureName(key: string) {
  return FEATURE_INFO[key]?.name ?? key;
}
