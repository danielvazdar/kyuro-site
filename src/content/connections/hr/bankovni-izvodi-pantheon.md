---
name: "Bankovni izvodi → Pantheon"
from: "Bankovni izvod"
to: "Pantheon"
groupKey: "pantheon"
metaTitle: "Uvoz bankovnih izvoda u Pantheon — camt.053 — Kyuro"
metaDescription: "Pantheon ima vlastiti uvoz izvoda i prihvaća ISO SEPA XML (camt.053). Prvo provjeravamo daje li Vaša banka taj format — često razvoj nije ni potreban."
order: 5
hero:
  headline: "Pantheon već zna učitati izvod. Pitanje je što Vam banka daje."
  sub: "Pantheon ima ugrađen uvoz izvoda i prihvaća međunarodni format koji većina banaka može isporučiti. Prije bilo kakve izrade provjeravamo možete li taj format jednostavno dobiti — jer tada je ovo postavka, a ne projekt."
door:
  title: "Uvoz izvoda je ugrađen, formati su javni"
  body: "Pantheon u modulu za likvidaturu ima vlastitu naredbu za uvoz izvoda i podržava ISO SEPA XML, odnosno camt.053 — javnu normu koju koriste i drugi programi. Podržane su i gotove strukture pojedinih banaka. To znači da se za Pantheon ne izmišlja vlastiti format."
  facts:
    - label: "Podržani format"
      value: "ISO SEPA XML (camt.053) — javna norma, nije vlasništvo nijednog proizvođača."
    - label: "Više izvoda odjednom"
      value: "Kod tog formata Pantheon učitava iz direktorija ili arhive, pa više izvoda ide u jednom prolazu."
    - label: "Gotove strukture banaka"
      value: "Uz međunarodni format postoje i ugrađene strukture za pojedine banke."
    - label: "★ Prvo provjeriti"
      value: "Može li Vaša banka dati camt.053 kroz internetsko bankarstvo. Ako može, ovo je postavka — i to ćemo Vam reći, iako je to manji posao za nas."
steps:
  - title: "Provjeravamo što banke daju"
    desc: "Za svaku banku s kojom radite gledamo možete li izvod dobiti u podržanom formatu. Ovaj korak često skrati ostatak posla."
  - title: "Postavljamo ugrađeni uvoz"
    desc: "Gdje format postoji, postavljamo uvoz u Pantheonu i predajemo jasan postupak, bez izrade ičega novog."
  - title: "Izrađujemo pretvorbu samo gdje treba"
    desc: "Za banke ili klijente koji podržani format ne mogu dobiti, izrađujemo pretvorbu iz onoga što stvarno dobivate."
  - title: "Razvrstavamo po klijentu i razdoblju"
    desc: "Datoteke su spremne i označene prije uvoza, pa se ne traži koja pripada kome."
boundary:
  title: "Ovdje ćemo Vam preporučiti i da nas ne trebate"
  body: "Ako Vaše banke daju podržani format, ovo je postavka programa, a ne razvoj — i tako ćemo Vam reći na razgovoru. Izrada ostaje za slučajeve u kojima taj put doista ne postoji."
prepare:
  - "Popis banaka čije izvode obrađujete."
  - "Jedan izvod u obliku u kojem Vam danas stiže."
  - "Koliko izvoda mjesečno i za koliko poslovnih subjekata."
closing:
  title: "Znate li što Vaša banka može isporučiti?"
  body: "Ako ne znate, to je prvo što provjeravamo — besplatno, na razgovoru. Blueprint dolazi na red tek ako se pokaže da posla doista ima."
---
