---
name: "ePoslovanje → Synesis"
from: "ePoslovanje"
to: "Synesis"
groupKey: "synesis"
metaTitle: "Prijenos e-Računa iz ePoslovanja u Synesis — Kyuro"
metaDescription: "e-Račun je strukturirani XML i ePoslovanje ima dokumentirano sučelje. Podatke dohvaćamo i pripremamo za uvoz ulaznih i izlaznih računa u Synesis."
order: 2
hero:
  headline: "e-Račun je podatak, a ne slika računa."
  sub: "Račun koji stigne kroz ePoslovanje već je strukturirani zapis. Dohvaćamo ga kroz njihovo sučelje i pripremamo za uvoz u Synesis, pa se iznosi, OIB-i i datumi ne prepisuju rukom."
door:
  title: "ePoslovanje ima dokumentirano sučelje, Synesis ima datoteku"
  body: "Ovo povezivanje ima dokumentirana vrata na oba kraja, što nije uvijek slučaj. ePoslovanje objavljuje svoje sučelje s popisom ulaznih i izlaznih dokumenata i dohvatom potpisanog XML-a. Synesis ulazne i izlazne račune prima kroz vlastite dokumente za učitavanje iz datoteke."
  facts:
    - label: "Oblik računa"
      value: "UBL 2.1 XML — strukturirani zapis, ne skenirani dokument. Ništa se ne čita s papira."
    - label: "Na strani ePoslovanja"
      value: "Objavljeno sučelje s listom ulaznih i izlaznih dokumenata i dohvatom sadržaja po dokumentu."
    - label: "Na strani Synesisa"
      value: "Zasebni dokumenti za ulazne i izlazne račune, svaki sa svojim slogom datoteke."
    - label: "Na što treba paziti"
      value: "Pristup ePoslovanju vodi se po korisničkom računu. Kod servisa s više klijenata to je pitanje koje rješavamo prije izrade, ne poslije."
steps:
  - title: "Utvrđujemo pristup po poslovnom subjektu"
    desc: "Za svaki subjekt provjeravamo kako je pristup ePoslovanju uređen. Vjerodajnice dajete i povlačite Vi, odvojeno od bilo čije osobne prijave."
  - title: "Dohvaćamo dokumente u dogovorenom razdoblju"
    desc: "Ulazni i izlazni računi preuzimaju se prema razdoblju, uz evidenciju što je preuzeto i kada."
  - title: "Pripremamo datoteke za Synesis"
    desc: "Podaci se slažu u oblik koji odgovarajući dokument u Synesisu prihvaća, odvojeno za ulazne i izlazne račune."
  - title: "Izdvajamo ono što nije potpuno"
    desc: "Račun kojem nedostaje podatak potreban za knjiženje ide na popis za pregled, a ne u datoteku."
boundary:
  title: "Dohvaćen račun nije plaćen račun"
  body: "Ovo prenosi podatke o računima. Ne govori ništa o plaćanju, ne dira bankarstvo i ne knjiži umjesto Vas. Uvoz u Synesisu i dalje pokreće i pregledava knjigovođa."
prepare:
  - "Kako je pristup ePoslovanju uređen — jedan račun za ured ili po klijentu."
  - "Koliko ulaznih i izlaznih računa mjesečno prolazi."
  - "Knjižite li danas ulazne i izlazne račune u Synesisu odvojeno ili zajedno."
closing:
  title: "Koliko računa mjesečno prepisujete iz ePoslovanja?"
  body: "Recite nam kako pristupate ePoslovanju i što od toga završava u Synesisu. U Blueprintu dobivate plan povezivanja, opseg i fiksnu cijenu izrade."
---
