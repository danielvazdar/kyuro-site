---
title: "Publikacija izlazi svaki dan, a trošak ne raste s količinom vijesti"
metaTitle: "Dnevna publikacija bez redakcije"
kicker: "AI automatizacija"
summary: "Redakcija koja bi ovo radila ručno tražila bi desetak ljudi. Sustav prati izvore, filtrira i objavljuje 24 članka dnevno bez rutinskog uređivanja."
year: "2025"
readTime: "6 min čitanja"
order: 1
stats:
  - value: "~720"
    label: "članaka mjesečno"
  - value: "24/day"
    label: "objava dnevno"
  - value: "99.4%"
    label: "raspoloživost sustava"
  - value: "0"
    label: "ručnih izmjena po članku"
stack: ["Python publisher", "Headless CMS", "GPT-4o", "Vector dedupe", "cron"]
---
## Polazna situacija

Riječ je o reguliranoj i tehnički zahtjevnoj niši u kojoj primarni izvori svakoga dana objave stotine obavijesti. Veći dio toga ponavlja već poznate informacije uz manje razlike. Publika je malobrojna, dobro upućena i nema vremena sama pratiti sve izvore. Ne treba joj još sadržaja — treba joj pouzdan izbor onoga što je za nju važno.

Ručno praćenje takve niše znači svakoga dana otvarati iste izvore, uspoređivati slične obavijesti i odbacivati sve što nije bitno. Najveći dio tog posla nije pisanje, nego trijaža: prepoznati mali udio objava koje zaista nešto znače i odvojiti ih od svega ostalog.

## Što je trebalo riješiti

Ključni problem nije bio "kako proizvesti dovoljno sadržaja". Ključni problem bio je kako pouzdano pratiti velik broj ponavljajućih izvora i iz njih dosljedno izvlačiti onaj mali dio koji je relevantan — svaki dan, bez propuštanja i bez dupliciranja.

Očito rješenje, alat koji uredniku ubrzava pisanje, tu ne pomaže dovoljno. Vrijeme ne odlazi na pisanje, nego na pregledavanje i odbacivanje. Dok god čovjek mora proći kroz svaki izvor i svaku obavijest, glavni trošak ostaje netaknut.

Zato je središnja odluka u ovom projektu bila urednička, a ne tehnička: prije izgradnje zapisano je usko i izričito uređivačko pravilo. Koje teme ulaze. Koji se izvori smatraju pouzdanima. Što se računa kao duplikat. U kojem se obliku članak smije objaviti. I kada je ispravno ne objaviti ništa. Sustav ne donosi otvorene uredničke prosudbe — on dosljedno provodi ta pravila. Vrijedan je upravo zato što mu je opseg namjerno uzak.

## Što je izgrađeno

Izgrađen je sustav koji sam prolazi put od izvora do objavljenog članka: prati izvore, filtrira, uklanja duplikate, obrađuje odabrano i objavljuje prema rasporedu. Rezultat mora biti dovoljno dobar da ne traži naknadno uređivanje svakog teksta — i u praksi objavljeni članci ne prolaze rutinske ručne izmjene.

Jednako je važno reći što sustav nije. On ne provjerava stvarnost na terenu, ne razgovara s ljudima i ne donosi prosudbe izvan zadanih pravila. Automatizira praćenje izvora, odabir prema pravilima, sažimanje, oblikovanje i objavu. Iznimni slučajevi — objava koja ne pripada nijednom poznatom obrascu, izvor koji se ponaša neočekivano — i dalje idu čovjeku.

## Kako sustav radi u praksi

Cijeli postupak teče u jasnim koracima:

1. U zadanim intervalima sustav provjerava izvore i prikuplja nove objave.
2. Sve što ne pripada zadanim temama niše odmah se odbacuje.
3. Slične obavijesti se grupiraju, tako da se ista vijest ne obradi i ne objavi dvaput.
4. Odabrane stavke pretvaraju se u standardni format članka: strukturirani sažetak, naslov prilagođen publici i podaci koje objava treba.
5. Slike se preuzimaju i spremaju u vlastitu pohranu, kako objava ne bi ovisila o dostupnosti tuđeg poslužitelja.
6. Gotov članak objavljuje se u sustav za objavu, prema unaprijed određenom rasporedu.

Budući da se najveći dio šuma odbaci prije skupljih koraka obrade, trošak rada sustava ostaje predvidljiv i ne raste zajedno s količinom nebitnih objava na ulazu.

Posebna pažnja posvećena je ponašanju u kvaru, jer sustav koji radi svaki dan mora računati s tim da nešto povremeno neće raditi. Svaka pogreška se bilježi i ograničava na mjesto gdje je nastala. Ako jedan izvor prestane odgovarati, pokrivenost se privremeno smanji, ali se ostatak ciklusa ne zaustavlja. Ako obrada pojedinog članka ne uspije, taj se članak preskače i zabilježi, umjesto da ga sustav ponavlja u nedogled i time nekontrolirano stvara trošak. Jedan loš izvor ili jedna loša objava ne smiju srušiti dan.

## Što se promijenilo

Sustav objavljuje 24 članka dnevno, približno 720 mjesečno, u stabilnom i predvidljivom ritmu. Raspoloživost je u posljednjem punom tromjesečju iznosila 99,4 posto, pri čemu se preostalo vrijeme, prema evidenciji, odnosi na planirano održavanje sustava za objavu, a ne na kvarove same obrade. Objavljeni članci ne zahtijevaju rutinsko ručno uređivanje.

Jednako je važno ono što se više ne radi. Nestao je svakodnevni krug ručnog pregledavanja izvora i ponavljajuće pripreme objava. Publika dobiva sadržaj u ritmu na koji se može osloniti, a ljudski rad ostaje ondje gdje je zaista potreban: na iznimkama i na odlukama koje zapisana pravila ne pokrivaju.

## Što ovaj primjer pokazuje

Najveći dio vrijednosti u ovom projektu nije došao iz tehnologije, nego iz odluke koja joj je prethodila: uređivačka pravila zapisana su usko i izričito prije nego što je išta automatizirano. Time je unaprijed bilo jasno što sustav smije raditi sam, a što ostaje čovjeku.

Tako pristupamo i drugim sustavima koje gradimo. Prvo se s vlasnikom posla dogovori što sustav smije i ne smije raditi, pa se to pretvori u pravila koja se mogu provjeriti. Sustav zatim preuzima ponavljajući dio posla i radi ga dosljedno, a granice njegova opsega ostaju vidljive i namjerne. Ako razmišljate o sličnoj automatizaciji, upravo je to pitanje s kojim vrijedi početi: koji se dio Vašeg posla ponavlja po pravilima koja se mogu zapisati.
