// B1+ – Wortschatz-Lektionen („Kelime hazinesi“), je Kapitel am Ende angehängt.
// Ergänzt den B1-Wortschatz um häufige Verben, Adjektive und Themen des Alltags.
import type { Lesson } from '../../types';
import { A, D, N, V, vocab } from '../../vocab';

// ================================================================ Kapitel 1: Wichtige Verben
const fiil2 = vocab({
  id: 'b1p-k-fiil2',
  title: 'Önemli fiiller (2)',
  about: 'terk etmek, kaybolmak, harcamak, ödünç vermek, içermek, fark etmek',
  words: [
    V('verlassen', 'verlässt', 'hat verlassen', 'terk etmek, çıkmak (bir yerden)', 'ferlasın', ['Ich {verlasse} das Haus um acht Uhr.', 'Evden saat sekizde çıkıyorum.']),
    V('verschwinden', 'verschwindet', 'ist verschwunden', 'kaybolmak', 'ferşvindın', ['Mein Schlüssel ist {verschwunden}.', 'Anahtarım kayboldu.']),
    V('zögern', 'zögert', 'hat gezögert', 'tereddüt etmek', 'tsöögırn', ['Er {zögert} lange.', 'Uzun süre tereddüt ediyor.']),
    V('ausgeben', 'gibt aus', 'hat ausgegeben', 'harcamak (para)', 'ausgeebın', ['Ich gebe zu viel Geld {aus}.', 'Çok fazla para harcıyorum.']),
    V('borgen', 'borgt', 'hat geborgt', 'ödünç vermek, borç vermek', 'borgın', ['Kannst du mir zehn Euro {borgen}?', 'Bana on euro borç verebilir misin?']),
    V('besitzen', 'besitzt', 'hat besessen', 'sahip olmak', 'bezitsın', ['Wir {besitzen} ein Haus in Izmir.', 'İzmir’de bir evimiz var.']),
    V('enthalten', 'enthält', 'hat enthalten', 'içermek', 'enthaltın', ['Das Getränk {enthält} viel Zucker.', 'İçecek çok şeker içeriyor.']),
    V('entstehen', 'entsteht', 'ist entstanden', 'oluşmak, ortaya çıkmak', 'entşteeın', ['Hier {entsteht} ein neues Haus.', 'Burada yeni bir ev yapılıyor.']),
    V('existieren', 'existiert', 'hat existiert', 'var olmak', 'eksistiirın', ['Das Geschäft {existiert} nicht mehr.', 'Dükkân artık yok.']),
    V('benötigen', 'benötigt', 'hat benötigt', 'ihtiyaç duymak (resmî)', 'benöötigın', ['Wir {benötigen} Ihre Unterschrift.', 'İmzanıza ihtiyacımız var.']),
    V('bemerken', 'bemerkt', 'hat bemerkt', 'fark etmek', 'bemerkın', ['Ich habe den Fehler nicht {bemerkt}.', 'Hatayı fark etmedim.']),
    V('beobachten', 'beobachtet', 'hat beobachtet', 'gözlemlemek', 'beoobahtın', ['Ich {beobachte} die Vögel.', 'Kuşları gözlemliyorum.']),
  ],
});

const fiil3 = vocab({
  id: 'b1p-k-fiil3',
  title: 'Önemli fiiller (3)',
  about: 'tanımak, icat etmek, keşfetmek, tercüme etmek, öğretmek, bakmak',
  words: [
    V('erkennen', 'erkennt', 'hat erkannt', 'tanımak (görünce)', 'erkenın', ['Ich habe dich nicht {erkannt}!', 'Seni tanıyamadım!']),
    V('erfinden', 'erfindet', 'hat erfunden', 'icat etmek', 'erfindın', ['Wer hat das Telefon {erfunden}?', 'Telefonu kim icat etti?']),
    V('entdecken', 'entdeckt', 'hat entdeckt', 'keşfetmek', 'entdekın', ['Wir haben ein tolles Café {entdeckt}.', 'Harika bir kafe keşfettik.']),
    V('übersetzen', 'übersetzt', 'hat übersetzt', 'tercüme etmek', 'üübırzetsın', ['Können Sie den Brief {übersetzen}?', 'Mektubu tercüme edebilir misiniz?']),
    V('unterrichten', 'unterrichtet', 'hat unterrichtet', 'ders vermek', 'untırrihtın', ['Meine Tochter {unterrichtet} an einer Schule.', 'Kızım bir okulda ders veriyor.']),
    V('beibringen', 'bringt bei', 'hat beigebracht', 'öğretmek', 'baybringın', ['Meine Mutter hat mir Kochen {beigebracht}.', 'Annem bana yemek yapmayı öğretti.']),
    V('betreuen', 'betreut', 'hat betreut', 'bakmak, ilgilenmek', 'betroyın', ['Die Oma {betreut} die Kinder.', 'Büyükanne çocuklara bakıyor.']),
    V('versorgen', 'versorgt', 'hat versorgt', 'bakmak, ihtiyacını karşılamak', 'ferzorgın', ['Ich {versorge} meine Mutter.', 'Anneme bakıyorum.']),
    V('pflegen', 'pflegt', 'hat gepflegt', 'bakım yapmak (hasta, bahçe)', 'pfleegın', ['Ich {pflege} meinen Garten.', 'Bahçeme bakıyorum.']),
    V('geschehen', 'geschieht', 'ist geschehen', 'olmak, meydana gelmek', 'geşeeın', ['Was ist {geschehen}?', 'Ne oldu?'], { ich: '–' }),
    V('erfahren', 'erfährt', 'hat erfahren', 'öğrenmek (haber almak)', 'erfaarın', ['Wann hast du das {erfahren}?', 'Bunu ne zaman öğrendin?']),
    V('betrachten', 'betrachtet', 'hat betrachtet', 'seyretmek, incelemek', 'betrahtın', ['Wir {betrachten} die Bilder im Museum.', 'Müzede resimleri inceliyoruz.']),
  ],
});

// ================================================================ Kapitel 2: Wichtige Adjektive
const sifat1 = vocab({
  id: 'b1p-k-sifat1',
  title: 'Önemli sıfatlar (1)',
  about: 'bağlı, bağımsız, güncel, tanınan, sevilen, hazır, açık, ortak, adil',
  words: [
    A('abhängig', 'bağlı; bağımlı', 'aphengih', ['Das ist vom Wetter {abhängig}.', 'Bu havaya bağlı.']),
    A('unabhängig', 'bağımsız', 'unaphengih', ['Meine Tochter ist {unabhängig}.', 'Kızım bağımsız.']),
    A('aktuell', 'güncel', 'aktuel', ['Die Zeitung ist {aktuell}.', 'Gazete güncel.']),
    A('ausreichend', 'yeterli', 'ausrayhınt', ['Das Geld ist nicht {ausreichend}.', 'Para yeterli değil.']),
    A('bekannt', 'tanınan, bilinen', 'bekant', ['Das Restaurant ist sehr {bekannt}.', 'Restoran çok tanınıyor.']),
    A('beliebt', 'sevilen, popüler', 'beliipt', ['Fußball ist sehr {beliebt}.', 'Futbol çok sevilir.']),
    A('bereit', 'hazır', 'berayt', ['Ich bin {bereit}!', 'Hazırım!']),
    A('deutlich', 'açık, net', 'doytlih', ['Bitte sprechen Sie {deutlich}.', 'Lütfen açık konuşun.']),
    A('eigen', 'kendi', 'aygın', ['Ich habe ein {eigenes} Zimmer.', 'Kendi odam var.']),
    A('entfernt', 'uzak', 'entfernt', ['Das Dorf ist weit {entfernt}.', 'Köy çok uzakta.']),
    A('gemeinsam', 'ortak, birlikte', 'gemaynzaam', ['Wir kochen {gemeinsam}.', 'Birlikte yemek yapıyoruz.']),
    A('gerecht', 'adil', 'gereht', ['Das ist nicht {gerecht}!', 'Bu adil değil!']),
  ],
});

const sifat2 = vocab({
  id: 'b1p-k-sifat2',
  title: 'Önemli sıfatlar (2)',
  about: 'sıradan, aynı anda, sık, gizlice, karmaşık, yapay, tuhaf, düzenli, sürekli',
  words: [
    A('ungerecht', 'adaletsiz', 'ungereht', ['Die Note ist {ungerecht}.', 'Not adaletsiz.']),
    A('gewöhnlich', 'sıradan, olağan', 'gevöönlih', ['Das ist ein {gewöhnlicher} Tag.', 'Bu sıradan bir gün.']),
    A('gleichzeitig', 'aynı anda', 'glayhtsaytih', ['Ich kann nicht alles {gleichzeitig} machen.', 'Her şeyi aynı anda yapamam.']),
    A('häufig', 'sık', 'hoyfih', ['Das passiert {häufig}.', 'Bu sık olur.']),
    A('heimlich', 'gizlice', 'haymlih', ['Das Kind isst {heimlich} Schokolade.', 'Çocuk gizlice çikolata yiyor.']),
    A('kompliziert', 'karmaşık', 'komplitsiirt', ['Das Formular ist sehr {kompliziert}.', 'Form çok karmaşık.']),
    A('künstlich', 'yapay', 'künstlih', ['Die Blumen sind {künstlich}.', 'Çiçekler yapay.']),
    A('lebendig', 'canlı, hayat dolu', 'lebendih', ['Die Stadt ist sehr {lebendig}.', 'Şehir çok canlı.']),
    A('merkwürdig', 'tuhaf', 'merkvürdih', ['Das ist {merkwürdig}.', 'Bu tuhaf.']),
    A('regelmäßig', 'düzenli', 'reegılmeesih', ['Nehmen Sie die Tabletten {regelmäßig}.', 'Tabletleri düzenli alın.']),
    A('spannend', 'sürükleyici, heyecanlı', 'şpanınt', ['Der Film ist sehr {spannend}.', 'Film çok sürükleyici.']),
    A('ständig', 'sürekli', 'ştendih', ['Das Telefon klingelt {ständig}.', 'Telefon sürekli çalıyor.']),
  ],
});

const sifat3 = vocab({
  id: 'b1p-k-sifat3',
  title: 'Önemli sıfatlar (3)',
  about: 'tipik, mutlaka, tesadüfen, sorumlu, adil, eski, gelecekteki',
  words: [
    A('typisch', 'tipik', 'tüüpiş', ['Das ist {typisch} für ihn.', 'Bu tam ona göre.']),
    D('unbedingt', 'mutlaka', 'unbedingt', ['Den Film musst du {unbedingt} sehen!', 'Bu filmi mutlaka görmelisin!']),
    A('zufällig', 'tesadüfen', 'tsuufelih', ['Wir haben uns {zufällig} im Supermarkt gesehen.', 'Süpermarkette tesadüfen karşılaştık.']),
    A('verantwortlich', 'sorumlu', 'ferantvortlih', ['Wer ist {verantwortlich}?', 'Kim sorumlu?']),
    A('fair', 'adil (oyunda)', 'feer', ['Das Spiel war {fair}.', 'Oyun adildi.']),
    A('ehemalig', 'eski (önceki)', 'eeemaalih', ['Das ist mein {ehemaliger} Chef.', 'Bu benim eski şefim.']),
    A('zukünftig', 'gelecekteki', 'tsuukünftih', ['Was sind Ihre {zukünftigen} Pläne?', 'Gelecekteki planlarınız neler?']),
  ],
});

// ================================================================ Kapitel 3: Lange Texte (Mengen und Wirkungen)
const olcu = vocab({
  id: 'b1p-k-olcu',
  title: 'Miktar ve oran',
  about: 'miktar, sayı, yarı, üçte bir, kısım, tür, ilişki, mesafe, kenar',
  words: [
    N('die', 'Menge', 'Mengen', 'miktar', 'menge', ['Die {Menge} ist zu groß.', 'Miktar çok fazla.']),
    N('die', 'Anzahl', '-', 'sayı, adet', 'antsaal', ['Die {Anzahl} der Teilnehmer ist 20.', 'Katılımcı sayısı 20.']),
    N('die', 'Hälfte', 'Hälften', 'yarı', 'helfte', ['Die {Hälfte} ist für dich.', 'Yarısı senin için.']),
    N('das', 'Drittel', 'Drittel', 'üçte bir', 'dritıl', ['Ein {Drittel} der Leute ist krank.', 'İnsanların üçte biri hasta.']),
    N('der', 'Rest', 'Reste', 'geri kalan', 'rest', ['Den {Rest} esse ich morgen.', 'Geri kalanını yarın yerim.']),
    N('der', 'Teil', 'Teile', 'parça, kısım', 'tayl', ['Der erste {Teil} ist leicht.', 'Birinci kısım kolay.']),
    N('die', 'Art', 'Arten', 'tür, çeşit', 'aart', ['Welche {Art} von Musik magst du?', 'Hangi tür müziği seversin?']),
    N('die', 'Weise', 'Weisen', 'tarz, şekil', 'vayze', ['Das mache ich auf meine {Weise}.', 'Bunu kendi tarzımda yaparım.']),
    N('das', 'Verhältnis', 'Verhältnisse', 'ilişki; oran', 'ferheltnis', ['Ich habe ein gutes {Verhältnis} zu meinem Chef.', 'Şefimle iyi bir ilişkim var.']),
    N('die', 'Entfernung', 'Entfernungen', 'mesafe, uzaklık', 'entfernung', ['Die {Entfernung} ist nicht groß.', 'Mesafe büyük değil.']),
    N('der', 'Abstand', 'Abstände', 'aralık, mesafe', 'apştant', ['Bitte halten Sie {Abstand}!', 'Lütfen mesafe bırakın!']),
    N('der', 'Rand', 'Ränder', 'kenar', 'rant', ['Das Haus steht am {Rand} der Stadt.', 'Ev şehrin kenarında.']),
  ],
});

const etki = vocab({
  id: 'b1p-k-etki',
  title: 'Etki ve sorumluluk',
  about: 'sorumluluk, etki, fayda, gerçeklik, araç',
  words: [
    N('die', 'Verantwortung', '-', 'sorumluluk', 'ferantvortung', ['Ich trage die {Verantwortung}.', 'Sorumluluk bende.']),
    N('die', 'Wirkung', 'Wirkungen', 'etki (ilaç vb.)', 'virkung', ['Das Medikament hat eine schnelle {Wirkung}.', 'İlacın etkisi hızlı.']),
    N('der', 'Einfluss', 'Einflüsse', 'etki, nüfuz', 'aynflus', ['Das Wetter hat {Einfluss} auf meine Laune.', 'Hava ruh hâlimi etkiliyor.']),
    N('der', 'Nutzen', '-', 'fayda', 'nutsın', ['Der {Nutzen} ist groß.', 'Faydası büyük.']),
    N('die', 'Wirklichkeit', '-', 'gerçeklik', 'virklihkayt', ['In {Wirklichkeit} ist alles anders.', 'Gerçekte her şey farklı.']),
    N('das', 'Mittel', 'Mittel', 'araç; ilaç', 'mitıl', ['Haben Sie ein {Mittel} gegen Husten?', 'Öksürüğe karşı bir ilacınız var mı?']),
  ],
});

// ================================================================ Kapitel 4: Zor günlük durumlar
const veli = vocab({
  id: 'b1p-k-veli',
  after: 'b1p-elternabend',
  title: 'Okulda veli olarak',
  about: 'sınıf öğretmeni, okul müdürlüğü, ders programı, özel ders, davranış, övgü, ceza',
  cat: 'okul',
  words: [
    N('der', 'Klassenlehrer', 'Klassenlehrer', 'sınıf öğretmeni', 'klasınleerır', ['Der {Klassenlehrer} ruft mich an.', 'Sınıf öğretmeni beni arıyor.'], { cat: 'meslek' }),
    N('die', 'Klassenlehrerin', 'Klassenlehrerinnen', 'sınıf öğretmeni (kadın)', 'klasınleerırin', ['Die {Klassenlehrerin} ist sehr nett.', 'Sınıf öğretmeni çok iyi.'], { cat: 'meslek' }),
    N('die', 'Schulleitung', 'Schulleitungen', 'okul müdürlüğü', 'şuullaytung', ['Bitte sprechen Sie mit der {Schulleitung}.', 'Lütfen okul müdürlüğüyle konuşun.']),
    N('der', 'Stundenplan', 'Stundenpläne', 'ders programı', 'ştundınplaan', ['Hast du deinen {Stundenplan}?', 'Ders programın yanında mı?']),
    N('das', 'Klassenzimmer', 'Klassenzimmer', 'sınıf (oda)', 'klasıntsimır', ['Das {Klassenzimmer} ist im ersten Stock.', 'Sınıf birinci katta.']),
    N('die', 'Nachhilfe', '-', 'özel ders, etüt', 'naahhilfe', ['Mein Sohn bekommt {Nachhilfe}.', 'Oğlum özel ders alıyor.']),
    N('das', 'Halbjahr', 'Halbjahre', 'dönem (yarıyıl)', 'halpyaar', ['Am Ende des {Halbjahres} gibt es Zeugnisse.', 'Dönem sonunda karne verilir.']),
    N('das', 'Verhalten', '-', 'davranış', 'ferhaltın', ['Sein {Verhalten} ist nicht gut.', 'Davranışı iyi değil.'], { id: 'verhalten-n' }),
    V('sich verhalten', 'verhält sich', 'hat sich verhalten', 'davranmak', 'zih ferhaltın', ['Das Kind {verhält} sich gut.', 'Çocuk iyi davranıyor.']),
    V('loben', 'lobt', 'hat gelobt', 'övmek', 'loobın', ['Die Lehrerin {lobt} meine Tochter.', 'Öğretmen kızımı övüyor.']),
    N('das', 'Lob', '-', 'övgü', 'loop', ['Danke für das {Lob}!', 'Övgü için teşekkürler!']),
    N('die', 'Strafe', 'Strafen', 'ceza', 'ştraafe', ['Das Kind bekommt eine {Strafe}.', 'Çocuk ceza alıyor.']),
  ],
});

const sikayet = vocab({
  id: 'b1p-k-sikayet',
  title: 'Şikâyet ve iade',
  about: 'şikâyet, kusur, arızalı, para iadesi, hediye çeki, tamir, müşteri hizmetleri',
  words: [
    N('die', 'Reklamation', 'Reklamationen', 'şikâyet (ürün için)', 'reklamatsyoon', ['Ich habe eine {Reklamation}.', 'Bir şikâyetim var.']),
    N('der', 'Mangel', 'Mängel', 'kusur, eksiklik', 'mangıl', ['Die Wohnung hat einen {Mangel}.', 'Dairede bir kusur var.']),
    A('defekt', 'arızalı', 'defekt', ['Der Fernseher ist {defekt}.', 'Televizyon arızalı.']),
    N('die', 'Rückerstattung', 'Rückerstattungen', 'para iadesi', 'rükerştatung', ['Ich möchte eine {Rückerstattung}.', 'Paramı geri istiyorum.']),
    N('der', 'Gutschein', 'Gutscheine', 'hediye çeki, kupon', 'guutşayn', ['Sie bekommen einen {Gutschein}.', 'Bir hediye çeki alıyorsunuz.']),
    N('die', 'Reparatur', 'Reparaturen', 'tamir', 'reparatuur', ['Die {Reparatur} kostet 50 Euro.', 'Tamir 50 euro tutuyor.']),
    N('der', 'Kundendienst', 'Kundendienste', 'müşteri hizmetleri', 'kundındiinst', ['Rufen Sie den {Kundendienst} an.', 'Müşteri hizmetlerini arayın.']),
    V('ersetzen', 'ersetzt', 'hat ersetzt', 'yenisiyle değiştirmek', 'erzetsın', ['Die Firma {ersetzt} das Gerät.', 'Firma cihazı yenisiyle değiştiriyor.']),
    V('erstatten', 'erstattet', 'hat erstattet', 'iade etmek (para)', 'erştatın', ['Wir {erstatten} Ihnen das Geld.', 'Paranızı iade ediyoruz.']),
  ],
});

const anlasmazlik = vocab({
  id: 'b1p-k-anlasmazlik',
  title: 'Anlaşmazlık ve barışmak',
  about: 'kavga etmek, yanlış anlama, saygı, rahatsızlık, affetmek, anlayış, düzen',
  words: [
    V('streiten', 'streitet', 'hat gestritten', 'kavga etmek, tartışmak', 'ştraytın', ['Die Kinder {streiten} oft.', 'Çocuklar sık sık kavga ediyor.']),
    N('das', 'Missverständnis', 'Missverständnisse', 'yanlış anlama', 'misferştentnis', ['Das war ein {Missverständnis}.', 'Bu bir yanlış anlamaydı.']),
    N('die', 'Rücksicht', '-', 'saygı, düşüncelilik', 'rükziht', ['Bitte nehmen Sie {Rücksicht} auf die Nachbarn.', 'Lütfen komşulara saygılı olun.']),
    A('rücksichtsvoll', 'düşünceli', 'rükzihtsfol', ['Unser Nachbar ist sehr {rücksichtsvoll}.', 'Komşumuz çok düşünceli.']),
    A('rücksichtslos', 'düşüncesiz, saygısız', 'rükzihtsloos', ['Das war sehr {rücksichtslos}.', 'Bu çok düşüncesizceydi.']),
    N('die', 'Störung', 'Störungen', 'rahatsızlık; arıza', 'ştöörung', ['Entschuldigen Sie die {Störung}.', 'Rahatsız ettiğim için kusura bakmayın.']),
    V('verzeihen', 'verzeiht', 'hat verziehen', 'affetmek', 'fertsayın', ['Bitte {verzeihen} Sie mir.', 'Lütfen beni affedin.']),
    N('das', 'Verständnis', '-', 'anlayış', 'ferştentnis', ['Danke für Ihr {Verständnis}.', 'Anlayışınız için teşekkürler.']),
    N('die', 'Ordnung', '-', 'düzen', 'ordnung', ['Alles ist in {Ordnung}.', 'Her şey yolunda.']),
  ],
});

// ================================================================ Kapitel 5: Reisen und Beziehungen
const seyahat = vocab({
  id: 'b1p-k-seyahat',
  title: 'Seyahat ve konaklama',
  about: 'konaklama yeri, rezervasyon, görülecek yerler, şehir turu, yarım pansiyon, resepsiyon',
  words: [
    N('die', 'Unterkunft', 'Unterkünfte', 'konaklama yeri', 'untırkunft', ['Wir suchen eine {Unterkunft}.', 'Bir konaklama yeri arıyoruz.']),
    N('die', 'Buchung', 'Buchungen', 'rezervasyon (kayıt)', 'buuhung', ['Ihre {Buchung} ist bestätigt.', 'Rezervasyonunuz onaylandı.']),
    N('die', 'Reservierung', 'Reservierungen', 'rezervasyon (yer ayırtma)', 'rezerviirung', ['Haben Sie eine {Reservierung}?', 'Rezervasyonunuz var mı?']),
    V('reservieren', 'reserviert', 'hat reserviert', 'yer ayırtmak', 'rezerviirın', ['Ich möchte einen Tisch {reservieren}.', 'Bir masa ayırtmak istiyorum.']),
    N('die', 'Sehenswürdigkeit', 'Sehenswürdigkeiten', 'görülmeye değer yer', 'zeeınsvürdihkayt', ['Köln hat viele {Sehenswürdigkeiten}.', 'Köln’de görülecek birçok yer var.']),
    N('die', 'Stadtrundfahrt', 'Stadtrundfahrten', 'şehir turu', 'ştatruntfaart', ['Wir machen eine {Stadtrundfahrt}.', 'Şehir turu yapıyoruz.']),
    N('der', 'Aufenthalt', 'Aufenthalte', 'kalış', 'aufınthalt', ['Wie lange dauert Ihr {Aufenthalt}?', 'Kalışınız ne kadar sürecek?']),
    N('die', 'Übernachtung', 'Übernachtungen', 'geceleme', 'üübırnahtung', ['Eine {Übernachtung} kostet 80 Euro.', 'Bir gecelik konaklama 80 euro.']),
    V('übernachten', 'übernachtet', 'hat übernachtet', 'gecelemek, kalmak', 'üübırnahtın', ['Wir {übernachten} im Hotel.', 'Otelde kalıyoruz.']),
    N('die', 'Halbpension', '-', 'yarım pansiyon', 'halppanzyoon', ['Das Zimmer mit {Halbpension} kostet mehr.', 'Yarım pansiyon oda daha pahalı.']),
    N('die', 'Rezeption', 'Rezeptionen', 'resepsiyon', 'retseptsyoon', ['Fragen Sie an der {Rezeption}.', 'Resepsiyona sorun.']),
    N('der', 'Reiseleiter', 'Reiseleiter', 'tur rehberi', 'rayzelaytır', ['Der {Reiseleiter} zeigt uns die Stadt.', 'Tur rehberi bize şehri gösteriyor.'], { cat: 'meslek' }),
  ],
});

const iliski = vocab({
  id: 'b1p-k-iliski',
  title: 'İlişkiler',
  about: 'birliktelik, ayrılmak, tanıdık, temas, yaşlılar, gençler, yetişkinler, nişan, güven',
  words: [
    N('die', 'Partnerschaft', 'Partnerschaften', 'birliktelik', 'partnırşaft', ['Eine gute {Partnerschaft} braucht Zeit.', 'İyi bir birliktelik zaman ister.']),
    V('sich trennen', 'trennt sich', 'hat sich getrennt', 'ayrılmak (çift)', 'zih trenın', ['Sie haben sich {getrennt}.', 'Ayrıldılar.']),
    N('die', 'Trennung', 'Trennungen', 'ayrılık', 'trenung', ['Nach der {Trennung} war sie traurig.', 'Ayrılıktan sonra üzgündü.']),
    N('der', 'Bekannte', 'Bekannten', 'tanıdık', 'bekante', ['Er ist ein {Bekannter} von mir.', 'O benim bir tanıdığım.'], { forms: ['Bekannter'], cat: 'kisi' }),
    N('der', 'Kontakt', 'Kontakte', 'temas, iletişim', 'kontakt', ['Wir haben noch {Kontakt}.', 'Hâlâ görüşüyoruz.']),
    N('der', 'Senior', 'Senioren', 'yaşlı (kişi)', 'zeenyor', ['Der Kurs ist für {Senioren}.', 'Kurs yaşlılar için.'], { cat: 'kisi' }),
    N('der', 'Jugendliche', 'Jugendlichen', 'genç (kişi)', 'yuugıntlihe', ['Viele {Jugendliche} spielen Fußball.', 'Birçok genç futbol oynuyor.'], { forms: ['Jugendlicher', 'Jugendliche'], cat: 'kisi' }),
    N('der', 'Erwachsene', 'Erwachsenen', 'yetişkin', 'ervaksıne', ['Der Eintritt kostet für {Erwachsene} zehn Euro.', 'Giriş yetişkinler için on euro.'], { forms: ['Erwachsener', 'Erwachsene'], cat: 'kisi' }),
    N('die', 'Verlobung', 'Verlobungen', 'nişan', 'ferloobung', ['Die {Verlobung} ist im Mai.', 'Nişan mayısta.']),
    N('das', 'Paar', 'Paare', 'çift', 'paar', ['Das {Paar} ist seit zehn Jahren verheiratet.', 'Çift on yıldır evli.']),
    V('sich verstehen', 'versteht sich', 'hat sich verstanden', 'anlaşmak (iyi geçinmek)', 'zih ferşteeın', ['Wir {verstehen} uns sehr gut.', 'Çok iyi anlaşıyoruz.']),
    N('das', 'Vertrauen', '-', 'güven', 'fertrauın', ['{Vertrauen} ist sehr wichtig.', 'Güven çok önemli.'], { id: 'vertrauen-n' }),
  ],
});

// ================================================================ Kapitel 6: Verkehr, Küche, Gefühle
const trafik = vocab({
  id: 'b1p-k-trafik',
  title: 'Trafik kuralları',
  about: 'ulaşım aracı, para cezası, hız, dönel kavşak, geçiş önceliği, sollamak, fren',
  words: [
    N('das', 'Verkehrsmittel', 'Verkehrsmittel', 'ulaşım aracı', 'ferkeersmitıl', ['Der Bus ist ein öffentliches {Verkehrsmittel}.', 'Otobüs bir toplu taşıma aracıdır.']),
    N('das', 'Bußgeld', 'Bußgelder', 'para cezası', 'buusgelt', ['Falsch parken kostet ein {Bußgeld}.', 'Yanlış park etmenin para cezası var.']),
    N('der', 'Strafzettel', 'Strafzettel', 'ceza makbuzu (trafik)', 'ştraaftsetıl', ['Ich habe einen {Strafzettel} bekommen.', 'Trafik cezası aldım.']),
    N('die', 'Geschwindigkeit', 'Geschwindigkeiten', 'hız', 'geşvindihkayt', ['Bitte achten Sie auf die {Geschwindigkeit}.', 'Lütfen hıza dikkat edin.']),
    N('der', 'Kreisverkehr', 'Kreisverkehre', 'dönel kavşak', 'kraysferkeer', ['Am {Kreisverkehr} fahren Sie rechts.', 'Dönel kavşakta sağa gidin.']),
    N('die', 'Vorfahrt', '-', 'geçiş önceliği', 'foorfaart', ['Das Auto von rechts hat {Vorfahrt}.', 'Sağdan gelen arabanın geçiş önceliği var.']),
    N('die', 'Fahrschule', 'Fahrschulen', 'sürücü kursu', 'faarşuule', ['Meine Tochter geht in die {Fahrschule}.', 'Kızım sürücü kursuna gidiyor.']),
    V('überholen', 'überholt', 'hat überholt', 'sollamak', 'üübırhoolın', ['Hier darf man nicht {überholen}.', 'Burada sollamak yasak.']),
    V('bremsen', 'bremst', 'hat gebremst', 'fren yapmak', 'bremzın', ['Ich muss {bremsen}!', 'Fren yapmam lazım!']),
    N('der', 'Reifen', 'Reifen', 'lastik (araba)', 'rayfın', ['Der {Reifen} ist kaputt.', 'Lastik patlak.']),
    N('der', 'Zebrastreifen', 'Zebrastreifen', 'yaya geçidi', 'tseebraştrayfın', ['Gehen Sie über den {Zebrastreifen}.', 'Yaya geçidinden geçin.']),
    N('die', 'Einbahnstraße', 'Einbahnstraßen', 'tek yönlü yol', 'aynbaanştraase', ['Das ist eine {Einbahnstraße}.', 'Bu tek yönlü bir yol.']),
  ],
});

const mutfak = vocab({
  id: 'b1p-k-mutfak',
  title: 'Mutfakta (B1)',
  about: 'öğün, hamur, hazırlamak, karıştırmak, dondurmak, son kullanma tarihi',
  words: [
    N('die', 'Mahlzeit', 'Mahlzeiten', 'öğün', 'maaltsayt', ['Ich esse drei {Mahlzeiten} am Tag.', 'Günde üç öğün yerim.']),
    N('der', 'Teig', 'Teige', 'hamur', 'tayk', ['Der {Teig} für den Kuchen ist fertig.', 'Kek hamuru hazır.']),
    V('zubereiten', 'bereitet zu', 'hat zubereitet', 'hazırlamak (yemek)', 'tsuuberaytın', ['Ich bereite das Essen {zu}.', 'Yemeği hazırlıyorum.']),
    V('rühren', 'rührt', 'hat gerührt', 'karıştırmak (kaşıkla)', 'rüürın', ['Bitte {rühren} Sie die Suppe.', 'Lütfen çorbayı karıştırın.']),
    V('gießen', 'gießt', 'hat gegossen', 'dökmek; sulamak', 'giisın', ['Ich {gieße} die Blumen.', 'Çiçekleri suluyorum.']),
    N('der', 'Deckel', 'Deckel', 'kapak', 'dekıl', ['Wo ist der {Deckel} vom Topf?', 'Tencerenin kapağı nerede?']),
    N('die', 'Kanne', 'Kannen', 'demlik, sürahi', 'kane', ['Die {Kanne} Tee ist heiß.', 'Çay demliği sıcak.']),
    V('einfrieren', 'friert ein', 'hat eingefroren', 'dondurmak', 'aynfriirın', ['Ich friere das Brot {ein}.', 'Ekmeği donduruyorum.']),
    V('auftauen', 'taut auf', 'hat aufgetaut', 'buzunu çözmek', 'auftauın', ['Das Fleisch muss {auftauen}.', 'Etin buzunun çözülmesi lazım.'], { ich: '–' }),
    A('haltbar', 'dayanıklı (bozulmayan)', 'haltbaar', ['Die Milch ist bis Freitag {haltbar}.', 'Süt cumaya kadar dayanır.']),
    A('abgelaufen', 'tarihi geçmiş', 'apgelaufın', ['Der Joghurt ist {abgelaufen}.', 'Yoğurdun tarihi geçmiş.']),
    N('der', 'Essig', '-', 'sirke', 'esih', ['Der Salat braucht noch {Essig}.', 'Salataya biraz daha sirke lazım.']),
  ],
});

const duygu = vocab({
  id: 'b1p-k-duygu',
  title: 'Duygular (B1+)',
  about: 'yas, yalnızlık, minnettarlık, utandırıcı, rahatlamış, çaresiz',
  words: [
    N('die', 'Trauer', '-', 'yas, keder', 'trauır', ['Die {Trauer} ist groß.', 'Keder büyük.']),
    N('die', 'Einsamkeit', '-', 'yalnızlık', 'aynzaamkayt', ['Die {Einsamkeit} ist schwer für meine Oma.', 'Yalnızlık anneannem için zor.']),
    N('die', 'Dankbarkeit', '-', 'minnettarlık', 'dankbaarkayt', ['Ich sage es mit {Dankbarkeit}.', 'Bunu minnettarlıkla söylüyorum.']),
    A('dankbar', 'minnettar', 'dankbaar', ['Ich bin Ihnen sehr {dankbar}.', 'Size çok minnettarım.']),
    A('peinlich', 'utandırıcı', 'paynlih', ['Das ist mir {peinlich}.', 'Bu beni utandırıyor.']),
    A('erleichtert', 'rahatlamış', 'erlayhtırt', ['Ich bin {erleichtert}!', 'İçim rahatladı!']),
    A('beruhigt', 'içi rahat', 'beruuiht', ['Jetzt bin ich {beruhigt}.', 'Şimdi içim rahat.']),
    A('verzweifelt', 'çaresiz, umutsuz', 'fertsvayfılt', ['Sie ist {verzweifelt}.', 'O çaresiz.']),
    N('die', 'Langeweile', '-', 'can sıkıntısı', 'langvayle', ['Aus {Langeweile} sieht er fern.', 'Can sıkıntısından televizyon izliyor.']),
    A('gelangweilt', 'sıkılmış', 'gelangvaylt', ['Die Kinder sind {gelangweilt}.', 'Çocuklar sıkıldı.']),
    A('ärgerlich', 'can sıkıcı; kızgın', 'ergırlih', ['Das ist sehr {ärgerlich}!', 'Bu çok can sıkıcı!']),
    A('neidisch', 'kıskanç (haset)', 'naydiş', ['Er ist {neidisch} auf seinen Bruder.', 'Kardeşini kıskanıyor.']),
  ],
});

// ================================================================ Ergänzungen B1+
const aile3 = vocab({
  id: 'b1p-k-aile3',
  title: 'Aile (B1+)',
  about: 'büyük büyükanne, üvey baba, üvey anne, üvey kardeş, manevi evlat, akrabalar, terbiye, evlat edinmek, boşanmak',
  words: [
    N('die', 'Urgroßmutter', 'Urgroßmütter', 'büyük büyükanne', 'uurgroosmutır', ['Meine {Urgroßmutter} ist 95 Jahre alt.', 'Büyük büyükannem 95 yaşında.'], { cat: 'kisi' }),
    N('der', 'Stiefvater', 'Stiefväter', 'üvey baba', 'ştiiffaatır', ['Mein {Stiefvater} ist sehr nett.', 'Üvey babam çok iyi biri.'], { cat: 'kisi' }),
    N('die', 'Stiefmutter', 'Stiefmütter', 'üvey anne', 'ştiifmutır', ['Ihre {Stiefmutter} kommt aus Bremen.', 'Üvey annesi Bremenli.'], { cat: 'kisi' }),
    N('der', 'Halbbruder', 'Halbbrüder', 'üvey kardeş (erkek)', 'halpbruudır', ['Ich habe einen {Halbbruder}.', 'Bir üvey erkek kardeşim var.'], { cat: 'kisi' }),
    N('die', 'Halbschwester', 'Halbschwestern', 'üvey kardeş (kız)', 'halpşvestır', ['Meine {Halbschwester} wohnt in Berlin.', 'Üvey kız kardeşim Berlin’de oturuyor.'], { cat: 'kisi' }),
    N('das', 'Patenkind', 'Patenkinder', 'manevi evlat (vaftiz çocuğu)', 'paatınkint', ['Lisa ist mein {Patenkind}.', 'Lisa benim manevi evladım.']),
    N('der', 'Pate', 'Paten', 'manevi baba (vaftiz babası)', 'paate', ['Mein Bruder ist der {Pate} von meinem Sohn.', 'Ağabeyim oğlumun manevi babası.'], { cat: 'kisi' }),
    N('die', 'Verwandtschaft', '-', 'akrabalar (hepsi)', 'fervantşaft', ['Zur Hochzeit kommt die ganze {Verwandtschaft}.', 'Düğüne bütün akrabalar geliyor.']),
    N('die', 'Erziehung', '-', 'terbiye, yetiştirme (çocuk)', 'ertsiiung', ['Die {Erziehung} der Kinder ist nicht leicht.', 'Çocukları yetiştirmek kolay değil.']),
    N('die', 'Adoption', 'Adoptionen', 'evlat edinme', 'adoptsyoon', ['Die {Adoption} dauert lange.', 'Evlat edinme uzun sürüyor.']),
    V('adoptieren', 'adoptiert', 'hat adoptiert', 'evlat edinmek', 'adoptiirın', ['Das Paar {adoptiert} ein Kind.', 'Çift bir çocuk evlat ediniyor.']),
    V('sich scheiden lassen', 'lässt sich scheiden', 'hat sich scheiden lassen', 'boşanmak', 'zih şaydın lasın', ['Meine Nachbarn {lassen} sich scheiden.', 'Komşularım boşanıyor.'], { ich: 'lasse mich scheiden' }),
  ],
});

const araba = vocab({
  id: 'b1p-k-araba',
  title: 'Araba (B1+)',
  about: 'sürücü sınavı, plaka, dizel, radar, park yasağı, çekmek, fren, emniyet kemeri, direksiyon, bagaj, dinlenme tesisi',
  words: [
    N('die', 'Fahrprüfung', 'Fahrprüfungen', 'sürücü sınavı', 'faarprüüfung', ['Morgen habe ich die {Fahrprüfung}.', 'Yarın sürücü sınavım var.']),
    N('das', 'Kennzeichen', 'Kennzeichen', 'plaka', 'kentsayhın', ['Das {Kennzeichen} ist schmutzig.', 'Plaka kirli.']),
    N('der', 'Diesel', '-', 'dizel', 'diizıl', ['Mein Auto fährt mit {Diesel}.', 'Arabam dizelle çalışıyor.']),
    N('der', 'Blitzer', 'Blitzer', 'hız radarı', 'blitsır', ['Langsam! Da ist ein {Blitzer}.', 'Yavaş! Orada radar var.']),
    N('das', 'Parkverbot', 'Parkverbote', 'park yasağı', 'parkferboot', ['Hier ist {Parkverbot}.', 'Burada park yasak.']),
    V('abschleppen', 'schleppt ab', 'hat abgeschleppt', 'çekiciyle çekmek', 'apşlepın', ['Die Polizei schleppt das Auto {ab}.', 'Polis arabayı çekiyor.']),
    N('die', 'Bremse', 'Bremsen', 'fren', 'bremze', ['Die {Bremsen} funktionieren nicht.', 'Frenler çalışmıyor.']),
    N('der', 'Sicherheitsgurt', 'Sicherheitsgurte', 'emniyet kemeri', 'zihırhaytsgurt', ['Bitte legen Sie den {Sicherheitsgurt} an.', 'Lütfen emniyet kemerini takın.']),
    V('sich anschnallen', 'schnallt sich an', 'hat sich angeschnallt', 'kemer takmak', 'zih anşnalın', ['Im Auto schnallen wir uns immer {an}.', 'Arabada hep kemer takarız.']),
    N('das', 'Lenkrad', 'Lenkräder', 'direksiyon', 'lenkraat', ['Beide Hände bleiben am {Lenkrad}.', 'İki el direksiyonda kalır.']),
    N('der', 'Kofferraum', 'Kofferräume', 'bagaj (araba)', 'kofırraum', ['Die Taschen sind im {Kofferraum}.', 'Çantalar bagajda.']),
    N('die', 'Raststätte', 'Raststätten', 'dinlenme tesisi (otoyol)', 'rastştete', ['Wir machen eine Pause an der {Raststätte}.', 'Dinlenme tesisinde mola veriyoruz.']),
  ],
});

const mutfak2 = vocab({
  id: 'b1p-k-mutfak2',
  title: 'Yemek yapmak (B1+)',
  about: 'baharat koymak, tadını ayarlamak, kavurmak, buğulamak, rendelemek, doğramak, yoğurmak, fırını ısıtmak',
  words: [
    V('würzen', 'würzt', 'hat gewürzt', 'baharat koymak', 'vürtsın', ['Ich {würze} das Fleisch mit Salz und Pfeffer.', 'Eti tuz ve karabiberle baharatlıyorum.']),
    V('abschmecken', 'schmeckt ab', 'hat abgeschmeckt', 'tadına bakıp ayarlamak', 'apşmekın', ['Ich schmecke die Suppe mit Salz {ab}.', 'Çorbanın tadına bakıp tuzunu ayarlıyorum.']),
    V('anbraten', 'brät an', 'hat angebraten', 'kavurmak', 'anbraatın', ['Ich brate die Zwiebeln kurz {an}.', 'Soğanları kısaca kavuruyorum.']),
    V('dünsten', 'dünstet', 'hat gedünstet', 'buğulamak', 'dünstın', ['Ich {dünste} das Gemüse.', 'Sebzeleri buğuluyorum.']),
    V('reiben', 'reibt', 'hat gerieben', 'rendelemek', 'raybın', ['Ich {reibe} den Käse.', 'Peyniri rendeliyorum.']),
    V('hacken', 'hackt', 'hat gehackt', 'ince doğramak', 'hakın', ['Ich {hacke} den Knoblauch.', 'Sarımsağı ince doğruyorum.']),
    V('kneten', 'knetet', 'hat geknetet', 'yoğurmak', 'kneetın', ['Ich {knete} den Teig.', 'Hamuru yoğuruyorum.']),
    V('vorheizen', 'heizt vor', 'hat vorgeheizt', 'fırını önceden ısıtmak', 'foorhaytsın', ['Ich heize den Backofen {vor}.', 'Fırını önceden ısıtıyorum.']),
    N('das', 'Schneidebrett', 'Schneidebretter', 'kesme tahtası', 'şnaydebret', ['Das {Schneidebrett} ist aus Holz.', 'Kesme tahtası ahşap.']),
    N('der', 'Schneebesen', 'Schneebesen', 'çırpma teli', 'şneebeezın', ['Ich brauche einen {Schneebesen}.', 'Bir çırpma teline ihtiyacım var.']),
    N('die', 'Portion', 'Portionen', 'porsiyon', 'portsyoon', ['Eine {Portion} Pommes, bitte.', 'Bir porsiyon patates kızartması, lütfen.']),
    A('gar', 'tam pişmiş', 'gaar', ['Die Kartoffeln sind noch nicht {gar}.', 'Patatesler daha pişmedi.']),
  ],
});

const tat = vocab({
  id: 'b1p-k-tat',
  title: 'Tatlar',
  about: 'tat, yağlı, acı, baharatlı, nefis, yavan, çıtır, sulu, yumuşak, hafif, tatsız',
  words: [
    N('der', 'Geschmack', 'Geschmäcker', 'tat; zevk', 'geşmak', ['Die Suppe hat einen guten {Geschmack}.', 'Çorbanın tadı güzel.']),
    A('fettig', 'yağlı', 'fetih', ['Die Pommes sind zu {fettig}.', 'Patates kızartması çok yağlı.']),
    A('bitter', 'acı (tat)', 'bitır', ['Der Kaffee ist {bitter}.', 'Kahve acı.']),
    A('würzig', 'baharatlı', 'vürtsih', ['Das Essen ist sehr {würzig}.', 'Yemek çok baharatlı.']),
    A('köstlich', 'nefis', 'köstlih', ['Der Kuchen ist {köstlich}!', 'Kek nefis!']),
    A('fade', 'yavan, tatsız tuzsuz', 'faade', ['Ohne Salz ist die Suppe {fade}.', 'Tuzsuz çorba yavan.']),
    A('knusprig', 'çıtır', 'knusprih', ['Das Brot ist frisch und {knusprig}.', 'Ekmek taze ve çıtır.']),
    A('saftig', 'sulu', 'zaftih', ['Die Orangen sind sehr {saftig}.', 'Portakallar çok sulu.']),
    A('zart', 'yumuşak (et); narin', 'tsaart', ['Das Fleisch ist sehr {zart}.', 'Et çok yumuşak.']),
    A('mild', 'hafif (acı değil)', 'milt', ['Der Käse ist {mild}.', 'Peynir hafif.']),
    A('geschmacklos', 'tatsız; zevksiz', 'geşmaklos', ['Die Tomaten sind {geschmacklos}.', 'Domatesler tatsız.']),
  ],
});

/** Wortschatz-Lektionen je Kapitel-ID. */
export const B1P_KELIME: Record<string, Lesson[]> = {
  'b1p-1': [fiil2, fiil3],
  'b1p-2': [sifat1, sifat2, sifat3],
  'b1p-3': [olcu, etki],
  'b1p-4': [veli, sikayet, anlasmazlik],
  'b1p-5': [seyahat, iliski, aile3],
  'b1p-6': [trafik, araba, mutfak, mutfak2, tat, duygu],
};
