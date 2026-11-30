// A1 – Wortschatz-Lektionen („Kelime hazinesi“), je Kapitel am Ende angehängt.
// Ziel: der vollständige A1-Grundwortschatz (Themen der Goethe/telc-Wortlisten).
// Einige Grundwörter, die früher erst in A2/B1 kamen (z. B. für, geben, Wetter, Frühstück), werden
// jetzt hier eingeführt – mit derselben ID, damit der Lernstand erhalten bleibt.
import type { Lesson } from '../../types';
import { A, D, N, O, P, V, vocab } from '../../vocab';

// ================================================================ Kapitel 1: Tanışma
const kisisel = vocab({
  id: 'a1-k-kisisel',
  after: 'a1-alter',
  title: 'Kişisel bilgiler',
  about: 'formlarda sorulan kişisel bilgiler',
  words: [
    N('der', 'Familienname', 'Familiennamen', 'soyadı', 'familyınname', ['Mein {Familienname} ist Yılmaz.', 'Soyadım Yılmaz.']),
    N('die', 'Postleitzahl', 'Postleitzahlen', 'posta kodu', 'postlaytsaal', ['Die {Postleitzahl} ist 50667.', 'Posta kodu 50667.']),
    N('das', 'Alter', '-', 'yaş', 'altır', ['Mein {Alter}? Ich bin 52 Jahre alt.', 'Yaşım mı? 52 yaşındayım.']),
    N('der', 'Geburtsort', 'Geburtsorte', 'doğum yeri', 'gebuurtsort', ['Mein {Geburtsort} ist Izmir.', 'Doğum yerim İzmir.']),
    N('das', 'Geschlecht', 'Geschlechter', 'cinsiyet', 'geşleht', ['{Geschlecht}: männlich oder weiblich?', 'Cinsiyet: erkek mi, kadın mı?']),
    A('männlich', 'erkek (cinsiyet)', 'menlih', ['Geschlecht: {männlich}', 'Cinsiyet: erkek']),
    A('weiblich', 'kadın (cinsiyet)', 'vayblih', ['Geschlecht: {weiblich}', 'Cinsiyet: kadın']),
    N('die', 'Muttersprache', 'Muttersprachen', 'ana dil', 'mutırşpraahe', ['Meine {Muttersprache} ist Türkisch.', 'Ana dilim Türkçe.']),
    N('die', 'Zahl', 'Zahlen', 'sayı', 'tsaal', ['Die {Zahl} ist sehr groß.', 'Sayı çok büyük.']),
  ],
});

const tanisma = vocab({
  id: 'a1-k-tanisma',
  title: 'Tanışırken',
  about: 'tanışmak, yurt dışı, kimlik ve pasaport',
  known: ['im'],
  words: [
    V('kennenlernen', 'lernt kennen', '', 'tanışmak', 'kenınlernın', ['Schön, Sie {kennenzulernen}!', 'Sizinle tanıştığıma memnun oldum!'], {
      forms: ['kennenzulernen'],
    }),
    N('das', 'Ausland', '-', 'yurt dışı', 'auslant', ['Mein Bruder wohnt im {Ausland}.', 'Erkek kardeşim yurt dışında oturuyor.']),
    N('der', 'Ausländer', 'Ausländer', 'yabancı (kişi)', 'auslendır', ['Mehmet ist {Ausländer}. Er kommt aus der Türkei.', 'Mehmet yabancı. Türkiye’den geliyor.']),
    A('fremd', 'bir yerin yabancısı', 'fremt', ['Entschuldigung, ich bin hier {fremd}.', 'Affedersiniz, buranın yabancısıyım.']),
    O('Englisch', 'İngilizce (dil)', 'engliş', ['Sprechen Sie {Englisch}?', 'İngilizce konuşuyor musunuz?'], { cat: 'dil' }),
    N('der', 'Ausweis', 'Ausweise', 'kimlik kartı', 'ausvays', ['Hier ist mein {Ausweis}.', 'İşte kimlik kartım.']),
    N('der', 'Pass', 'Pässe', 'pasaport', 'pas', ['Mein {Pass} ist neu.', 'Pasaportum yeni.']),
    N('die', 'Nummer', 'Nummern', 'numara', 'numır', ['Meine {Nummer} ist 0176 123456.', 'Numaram 0176 123456.']),
    N('das', 'Land', 'Länder', 'ülke; kırsal (auf dem Land)', 'lant', ['Mein {Land} ist die Türkei.', 'Ülkem Türkiye.']),
    V('buchstabieren', 'buchstabiert', '', 'harf harf söylemek', 'buuhştabiirın', ['Bitte {buchstabieren} Sie!', 'Lütfen harf harf söyleyin!']),
  ],
});

// ================================================================ Kapitel 3: Sorular ve olumsuzluk
const kucuk1 = vocab({
  id: 'a1-k-kucuk1',
  after: 'a1-nicht-kein',
  title: 'Soru kelimeleri ve küçük kelimeler',
  about: '“ne?”, “kaç?”, “her şey”, “hiç kimse” gibi küçük ama çok kullanılan kelimeler',
  words: [
    O('was', 'ne', 'vas', ['{Was} machst du?', 'Ne yapıyorsun?'], { cat: 'soru' }),
    P('wie viel', 'ne kadar, kaç', 'vii fiil', ['{Wie viel} Zeit haben Sie?', 'Ne kadar vaktiniz var?'], { id: 'wie-viel-adv' }),
    P('wie viele', 'kaç tane', 'vii fiile', ['{Wie viele} Kinder haben Sie?', 'Kaç çocuğunuz var?']),
    P('wie lange', 'ne kadar süre', 'vii lange', ['{Wie lange} wohnen Sie in Köln?', 'Ne zamandır Köln’de oturuyorsunuz?']),
    O('etwas', 'bir şey; biraz', 'etvas', ['Haben Sie {etwas} Zeit?', 'Biraz vaktiniz var mı?']),
    O('nichts', 'hiçbir şey', 'nihts', ['Danke, ich brauche {nichts}.', 'Teşekkürler, hiçbir şeye ihtiyacım yok.']),
    O('alles', 'her şey', 'ales', ['Ist {alles} gut?', 'Her şey yolunda mı?']),
    O('jemand', 'biri, birisi', 'yeemant', ['Ist {jemand} zu Hause?', 'Evde biri var mı?']),
    O('niemand', 'hiç kimse', 'niimant', ['Hier wohnt {niemand}.', 'Burada kimse oturmuyor.']),
    O('doch', 'tabii ki (olumsuz soruya olumlu cevap)', 'doh', ['Kommst du nicht? – {Doch}, ich komme!', 'Gelmiyor musun? – Gelirim tabii!']),
    D('nur', 'sadece', 'nuur', ['Ich trinke {nur} Wasser.', 'Sadece su içerim.']),
    D('mehr', 'daha çok, daha fazla', 'meer', ['Ich brauche {mehr} Zeit.', 'Daha fazla zamana ihtiyacım var.']),
  ],
  notes: [
    {
      title: '`doch` ne zaman kullanılır?',
      text: ['Soru **olumsuz** ise (nicht, kein) ve sen “evet” demek istiyorsan **ja** değil, **doch** dersin.'],
      examples: [
        { de: 'Hast du keine Zeit? – Doch!', tr: 'Vaktin yok mu? – Var tabii!' },
        { de: 'Hast du Zeit? – Ja!', tr: 'Vaktin var mı? – Evet!' },
      ],
    },
  ],
});

const kucuk2 = vocab({
  id: 'a1-k-kucuk2',
  title: 'Küçük ama önemli kelimeler',
  about: '“ile”, “için”, “hâlâ”, “yine”, “çok”, “az” gibi her gün kullanılan kelimeler',
  words: [
    O('mit', 'ile', 'mit', ['Ich trinke Kaffee {mit} Milch.', 'Sütlü kahve içiyorum.']),
    O('für', 'için', 'füür', ['Der Kaffee ist {für} Anna.', 'Kahve Anna için.']),
    D('noch', 'hâlâ; daha', 'noh', ['Ich lerne {noch} Deutsch.', 'Hâlâ Almanca öğreniyorum.']),
    D('erst', 'daha (yeni), ancak', 'eerst', ['Das Baby ist {erst} ein Jahr alt.', 'Bebek daha bir yaşında.']),
    O('bis', '-e kadar', 'bis', ['Ich arbeite {bis} fünf Uhr.', 'Saat beşe kadar çalışıyorum.']),
    D('wieder', 'yine, tekrar', 'viidır', ['Morgen komme ich {wieder}.', 'Yarın yine geliyorum.']),
    D('ungefähr', 'yaklaşık', 'ungefeer', ['Das Kind ist {ungefähr} zehn Jahre alt.', 'Çocuk yaklaşık on yaşında.']),
    D('viel', 'çok (miktar)', 'fiil', ['Ich trinke {viel} Wasser.', 'Çok su içiyorum.']),
    D('wenig', 'az', 'veenih', ['Ich habe {wenig} Zeit.', 'Az vaktim var.']),
    O('alle', 'hepsi, hepimiz', 'ale', ['Wir sind {alle} müde.', 'Hepimiz yorgunuz.']),
    O('jeder', 'her, herkes', 'yeedır', ['Hier hat {jeder} ein Handy.', 'Burada herkesin bir cep telefonu var.']),
    O('beide', 'ikisi de', 'bayde', ['Anna und Lisa sind {beide} müde.', 'Anna ve Lisa ikisi de yorgun.']),
  ],
});

// ================================================================ Kapitel 4: Aile ve ev
const aile = vocab({
  id: 'a1-k-aile',
  title: 'Aile ve akrabalar',
  about: 'büyükanne, amca, teyze, kuzen gibi akrabalar',
  cat: 'aile',
  words: [
    N('die', 'Geschwister', '-', 'kardeşler (hep çoğul)', 'geşvistır', ['Ich habe drei {Geschwister}.', 'Üç kardeşim var.']),
    N('die', 'Großeltern', '-', 'büyükanne ve büyükbaba (hep çoğul)', 'grooseltırn', ['Meine {Großeltern} wohnen in Ankara.', 'Büyükannemle büyükbabam Ankara’da oturuyor.']),
    N('die', 'Großmutter', 'Großmütter', 'büyükanne, babaanne, anneanne', 'groosmutır', ['Meine {Großmutter} ist 80 Jahre alt.', 'Anneannem 80 yaşında.'], { syn: 'oma' }),
    N('der', 'Großvater', 'Großväter', 'büyükbaba, dede', 'groosfaatır', ['Mein {Großvater} ist krank.', 'Dedem hasta.'], { syn: 'opa' }),
    N('der', 'Partner', 'Partner', 'hayat arkadaşı (erkek)', 'partnır', ['Das ist mein {Partner} Tom.', 'Bu benim hayat arkadaşım Tom.']),
    N('die', 'Partnerin', 'Partnerinnen', 'hayat arkadaşı (kadın)', 'partnırin', ['Das ist meine {Partnerin} Lisa.', 'Bu benim hayat arkadaşım Lisa.']),
    N('der', 'Onkel', 'Onkel', 'amca, dayı', 'onkıl', ['Mein {Onkel} wohnt in Berlin.', 'Amcam Berlin’de oturuyor.']),
    N('die', 'Tante', 'Tanten', 'teyze, hala', 'tante', ['Meine {Tante} hat zwei Kinder.', 'Teyzemin iki çocuğu var.']),
    N('der', 'Cousin', 'Cousins', 'kuzen (erkek)', 'kuzen', ['Mein {Cousin} ist 20 Jahre alt.', 'Kuzenim 20 yaşında.']),
    N('die', 'Cousine', 'Cousinen', 'kuzen (kız)', 'kuziine', ['Meine {Cousine} heißt Elif.', 'Kuzenimin adı Elif.']),
    N('die', 'Leute', '-', 'insanlar (hep çoğul)', 'loyte', ['Hier wohnen viele {Leute}.', 'Burada birçok insan oturuyor.'], { cat: 'kisi' }),
    N('der', 'Gast', 'Gäste', 'misafir', 'gast', ['Heute kommt ein {Gast}.', 'Bugün bir misafir geliyor.'], { cat: 'kisi' }),
  ],
});

const ev = vocab({
  id: 'a1-k-ev',
  after: 'a1-wo-ist',
  title: 'Evin bölümleri',
  about: 'koridor, bodrum, merdiven, banyo gibi evin bölümleri',
  cat: 'ev',
  words: [
    N('das', 'Kinderzimmer', 'Kinderzimmer', 'çocuk odası', 'kindırtsimır', ['Das {Kinderzimmer} ist klein.', 'Çocuk odası küçük.']),
    N('der', 'Flur', 'Flure', 'koridor, antre', 'fluur', ['Links ist der {Flur}.', 'Solda koridor var.']),
    N('der', 'Keller', 'Keller', 'bodrum', 'kelır', ['Unten ist der {Keller}.', 'Aşağıda bodrum var.']),
    N('die', 'Treppe', 'Treppen', 'merdiven', 'trepe', ['Die {Treppe} ist rechts.', 'Merdiven sağda.']),
    N('der', 'Boden', 'Böden', 'yer, zemin', 'boodın', ['Der {Boden} ist kalt.', 'Zemin soğuk.']),
    N('die', 'Garage', 'Garagen', 'garaj', 'garaaje', ['Das Auto ist in der {Garage}.', 'Araba garajda.']),
    N('das', 'Hochhaus', 'Hochhäuser', 'yüksek apartman', 'hoohhaus', ['Das {Hochhaus} ist sehr groß.', 'Yüksek apartman çok büyük.']),
    N('das', 'Licht', 'Lichter', 'ışık', 'liht', ['Das Zimmer hat viel {Licht}.', 'Oda çok ışık alıyor.']),
    N('die', 'Dusche', 'Duschen', 'duş', 'duuşe', ['Die {Dusche} ist neu.', 'Duş yeni.']),
    N('die', 'Badewanne', 'Badewannen', 'küvet', 'baadevane', ['Das Bad hat keine {Badewanne}.', 'Banyoda küvet yok.']),
    N('das', 'Waschbecken', 'Waschbecken', 'lavabo', 'vaşbekın', ['Das {Waschbecken} ist weiß.', 'Lavabo beyaz.']),
    N('der', 'Spiegel', 'Spiegel', 'ayna', 'şpiigıl', ['Der {Spiegel} ist groß.', 'Ayna büyük.']),
  ],
});

const esya = vocab({
  id: 'a1-k-esya',
  title: 'Evdeki eşyalar',
  about: 'mobilya, halı, ocak, çamaşır makinesi gibi eşyalar ve kiralamak',
  cat: 'esya',
  words: [
    N('die', 'Möbel', '-', 'mobilya, eşyalar (hep çoğul)', 'möbıl', ['Die {Möbel} sind neu.', 'Mobilyalar yeni.'], { cat: 'mobilya' }),
    N('der', 'Sessel', 'Sessel', 'koltuk (tek kişilik)', 'zesıl', ['Der {Sessel} ist alt.', 'Koltuk eski.'], { cat: 'mobilya' }),
    N('der', 'Teppich', 'Teppiche', 'halı', 'tepih', ['Der {Teppich} ist aus der Türkei.', 'Halı Türkiye’den.'], { cat: 'mobilya' }),
    N('das', 'Bild', 'Bilder', 'resim, tablo', 'bilt', ['Das {Bild} ist schön.', 'Resim güzel.']),
    N('der', 'Herd', 'Herde', 'ocak', 'heert', ['Der {Herd} ist in der Küche.', 'Ocak mutfakta.']),
    N('die', 'Waschmaschine', 'Waschmaschinen', 'çamaşır makinesi', 'vaşmaşiine', ['Wir haben keine {Waschmaschine}.', 'Çamaşır makinemiz yok.']),
    N('die', 'Spülmaschine', 'Spülmaschinen', 'bulaşık makinesi', 'şpüülmaşiine', ['Die Küche hat eine {Spülmaschine}.', 'Mutfakta bulaşık makinesi var.']),
    N('der', 'Fernseher', 'Fernseher', 'televizyon', 'fernzeeır', ['Mein {Fernseher} ist sehr alt.', 'Televizyonum çok eski.']),
    V('mieten', 'mietet', '', 'kiralamak (kiracı olarak)', 'miitın', ['Wir {mieten} eine Wohnung.', 'Bir daire kiralıyoruz.']),
    V('vermieten', 'vermietet', '', 'kiraya vermek', 'fermiitın', ['Herr Weber {vermietet} eine Wohnung.', 'Bay Weber bir daire kiraya veriyor.']),
    N('die', 'Sache', 'Sachen', 'şey; eşya', 'zahe', ['Wo sind meine {Sachen}?', 'Eşyalarım nerede?']),
    N('das', 'Ding', 'Dinge', 'şey (nesne)', 'ding', ['Was ist das für ein {Ding}?', 'Bu ne biçim bir şey?']),
  ],
});

const evNasil = vocab({
  id: 'a1-k-ev-nasil',
  title: 'Evim nasıl?',
  about: 'temiz, kirli, rahat, bozuk gibi evi anlatan kelimeler',
  words: [
    A('sauber', 'temiz', 'zaubır', ['Die Küche ist {sauber}.', 'Mutfak temiz.']),
    A('schmutzig', 'kirli', 'şmutsih', ['Das Bad ist {schmutzig}.', 'Banyo kirli.']),
    A('kaputt', 'bozuk', 'kaput', ['Die Lampe ist {kaputt}.', 'Lamba bozuk.']),
    A('bequem', 'rahat', 'bekveem', ['Das Sofa ist sehr {bequem}.', 'Kanepe çok rahat.']),
    A('gemütlich', 'sıcak, huzurlu (ortam)', 'gemüütlih', ['Das Wohnzimmer ist {gemütlich}.', 'Oturma odası sıcacık.']),
    A('praktisch', 'kullanışlı, pratik', 'praktiş', ['Die Küche ist klein, aber {praktisch}.', 'Mutfak küçük ama kullanışlı.']),
    A('hässlich', 'çirkin', 'heslih', ['Das Bild ist {hässlich}.', 'Resim çirkin.']),
    A('laut', 'gürültülü, yüksek sesli', 'laut', ['Die Straße ist sehr {laut}.', 'Cadde çok gürültülü.']),
  ],
});

// ================================================================ Kapitel 5: Yemek ve alışveriş
const kahvalti = vocab({
  id: 'a1-k-kahvalti',
  after: 'a1-akkusativ',
  title: 'Kahvaltı',
  about: 'kahvaltıda yediğimiz şeyler',
  cat: 'yiyecek',
  words: [
    N('das', 'Frühstück', '-', 'kahvaltı', 'früüştük', ['Ich mache das {Frühstück}.', 'Kahvaltıyı ben hazırlıyorum.']),
    N('die', 'Butter', '-', 'tereyağı', 'butır', ['Ich esse Brot mit {Butter}.', 'Tereyağlı ekmek yiyorum.'], { em: '🧈' }),
    N('die', 'Wurst', 'Würste', 'salam, sosis', 'vurst', ['Ich esse keine {Wurst}.', 'Salam ve sosis yemiyorum.']),
    N('der', 'Schinken', 'Schinken', 'jambon (çoğunlukla domuz eti)', 'şinkın', ['Ist das {Schinken}?', 'Bu jambon mu?']),
    N('der', 'Joghurt', 'Joghurts', 'yoğurt', 'yoogurt', ['Ich esse {Joghurt} mit Honig.', 'Ballı yoğurt yiyorum.']),
    N('das', 'Müsli', 'Müslis', 'müsli', 'müüsli', ['Das Kind isst {Müsli} mit Milch.', 'Çocuk sütlü müsli yiyor.']),
    N('die', 'Marmelade', 'Marmeladen', 'reçel', 'marmelaade', ['Ich esse Brot mit Butter und {Marmelade}.', 'Tereyağlı ve reçelli ekmek yiyorum.']),
    N('der', 'Honig', '-', 'bal', 'hoonih', ['Ich trinke Tee mit {Honig}.', 'Ballı çay içiyorum.'], { em: '🍯' }),
    N('das', 'Salz', '-', 'tuz', 'zalts', ['Das Essen braucht noch {Salz}.', 'Yemeğe biraz daha tuz lazım.'], { em: '🧂' }),
    N('der', 'Pfeffer', '-', 'karabiber', 'pfefır', ['Haben Sie {Pfeffer}?', 'Karabiberiniz var mı?']),
    N('die', 'Sahne', '-', 'krema, kaymak', 'zaane', ['Möchtest du Kaffee mit {Sahne}?', 'Kremalı kahve ister misin?']),
    A('frisch', 'taze', 'friş', ['Das Brot ist {frisch}.', 'Ekmek taze.']),
  ],
});

const meyve = vocab({
  id: 'a1-k-meyve',
  after: 'a1-mengen',
  title: 'Meyve ve sebze',
  about: 'pazarda ve süpermarkette aldığımız meyve ve sebzeler',
  words: [
    N('die', 'Kartoffel', 'Kartoffeln', 'patates', 'kartofıl', ['Ich koche {Kartoffeln}.', 'Patates pişiriyorum.'], { em: '🥔', cat: 'sebze' }),
    N('die', 'Orange', 'Orangen', 'portakal', 'oranje', ['Ich kaufe zwei {Orangen}.', 'İki portakal alıyorum.'], { em: '🍊', cat: 'meyve' }),
    N('die', 'Birne', 'Birnen', 'armut', 'birne', ['Die {Birne} ist gelb.', 'Armut sarı.'], { em: '🍐', cat: 'meyve' }),
    N('die', 'Zitrone', 'Zitronen', 'limon', 'tsitroone', ['Ich trinke Tee mit {Zitrone}.', 'Limonlu çay içiyorum.'], { em: '🍋', cat: 'meyve' }),
    N('die', 'Erdbeere', 'Erdbeeren', 'çilek', 'eertbeere', ['Die {Erdbeeren} sind rot.', 'Çilekler kırmızı.'], { em: '🍓', cat: 'meyve' }),
    N('die', 'Traube', 'Trauben', 'üzüm', 'traube', ['Ein Kilo {Trauben}, bitte.', 'Bir kilo üzüm, lütfen.'], { cat: 'meyve' }),
    N('die', 'Gurke', 'Gurken', 'salatalık', 'gurke', ['Ich mache einen Salat mit {Gurke}.', 'Salatalıkla salata yapıyorum.'], { em: '🥒', cat: 'sebze' }),
    N('die', 'Zwiebel', 'Zwiebeln', 'soğan', 'tsviibıl', ['Ich brauche eine {Zwiebel}.', 'Bir soğana ihtiyacım var.'], { em: '🧅', cat: 'sebze' }),
    N('die', 'Karotte', 'Karotten', 'havuç', 'karote', ['Das Kind isst gern {Karotten}.', 'Çocuk havucu sever.'], { cat: 'sebze' }),
    N('die', 'Paprika', 'Paprikas', 'biber (dolmalık)', 'paprika', ['Die {Paprika} ist grün.', 'Biber yeşil.'], { em: '🫑', cat: 'sebze' }),
    N('die', 'Pflaume', 'Pflaumen', 'erik', 'pflaume', ['Ich kaufe ein Kilo {Pflaumen}.', 'Bir kilo erik alıyorum.'], { cat: 'meyve' }),
    N('die', 'Aprikose', 'Aprikosen', 'kayısı', 'aprikooze', ['Ich esse gern {Aprikosen}.', 'Kayısıyı severek yerim.'], { cat: 'meyve' }),
  ],
});

const yemek = vocab({
  id: 'a1-k-yemek',
  after: 'a1-mengen',
  title: 'Yemekler',
  about: 'öğle ve akşam yemeği, çorba, makarna gibi yemekler',
  cat: 'yiyecek',
  words: [
    N('das', 'Mittagessen', 'Mittagessen', 'öğle yemeği', 'mitaakesın', ['Heute koche ich das {Mittagessen}.', 'Bugün öğle yemeğini ben pişiriyorum.']),
    N('das', 'Abendessen', 'Abendessen', 'akşam yemeği', 'aabıntesın', ['Wir essen das {Abendessen} zusammen.', 'Akşam yemeğini birlikte yiyoruz.']),
    N('das', 'Essen', '-', 'yemek (yiyecek)', 'esın', ['Das {Essen} ist sehr gut.', 'Yemek çok güzel.'], { id: 'essen-n' }),
    N('die', 'Nudel', 'Nudeln', 'makarna', 'nuudıl', ['Heute koche ich {Nudeln}.', 'Bugün makarna pişiriyorum.'], { em: '🍝' }),
    N('das', 'Hähnchen', 'Hähnchen', 'tavuk (yemek)', 'heenhın', ['Ich esse gern {Hähnchen}.', 'Tavuk yemeyi severim.'], { em: '🍗' }),
    N('das', 'Rindfleisch', '-', 'sığır eti', 'rintflayş', ['Ich kaufe ein Kilo {Rindfleisch}.', 'Bir kilo sığır eti alıyorum.']),
    N('die', 'Suppe', 'Suppen', 'çorba', 'zupe', ['Die {Suppe} ist heiß.', 'Çorba sıcak.']),
    N('die', 'Pizza', 'Pizzen', 'pizza', 'pitsa', ['Die Kinder möchten {Pizza}.', 'Çocuklar pizza istiyor.'], { em: '🍕' }),
    N('die', 'Pommes', '-', 'patates kızartması (hep çoğul)', 'pomıs', ['Das Kind isst {Pommes}.', 'Çocuk patates kızartması yiyor.'], { em: '🍟' }),
    N('das', 'Mehl', '-', 'un', 'meel', ['Wir brauchen noch {Mehl}.', 'Daha una ihtiyacımız var.']),
    N('die', 'Soße', 'Soßen', 'sos', 'zoose', ['Nudeln mit {Soße}, bitte.', 'Soslu makarna, lütfen.']),
    N('der', 'Nachtisch', 'Nachtische', 'tatlı (yemekten sonra)', 'naahtiş', ['Ich möchte einen {Nachtisch}.', 'Bir tatlı istiyorum.']),
  ],
});

const icecek = vocab({
  id: 'a1-k-icecek',
  after: 'a1-mengen',
  title: 'İçecekler ve tatlar',
  about: 'içecekler ve yemeklerin tadı',
  cat: 'icecek',
  known: ['Welches'],
  words: [
    N('das', 'Getränk', 'Getränke', 'içecek', 'getrenk', ['Welches {Getränk} möchten Sie?', 'Hangi içeceği istersiniz?']),
    N('das', 'Mineralwasser', '-', 'maden suyu', 'mineraalvasır', ['Ein {Mineralwasser}, bitte.', 'Bir maden suyu, lütfen.']),
    N('der', 'Apfelsaft', 'Apfelsäfte', 'elma suyu', 'apfılzaft', ['Das Kind trinkt {Apfelsaft}.', 'Çocuk elma suyu içiyor.']),
    N('der', 'Orangensaft', 'Orangensäfte', 'portakal suyu', 'oranjınzaft', ['Ein Glas {Orangensaft}, bitte.', 'Bir bardak portakal suyu, lütfen.']),
    N('das', 'Bier', 'Biere', 'bira', 'biir', ['Ich trinke kein {Bier}.', 'Bira içmem.'], { em: '🍺' }),
    N('der', 'Wein', 'Weine', 'şarap', 'vayn', ['Mein Mann trinkt keinen {Wein}.', 'Kocam şarap içmez.'], { em: '🍷' }),
    N('die', 'Cola', 'Colas', 'kola', 'koola', ['Die Kinder trinken {Cola}.', 'Çocuklar kola içiyor.']),
    N('die', 'Limonade', 'Limonaden', 'limonata, gazoz', 'limonaade', ['Eine {Limonade}, bitte.', 'Bir limonata, lütfen.']),
    A('süß', 'tatlı (tat)', 'züüs', ['Der Kuchen ist sehr {süß}.', 'Pasta çok tatlı.']),
    A('salzig', 'tuzlu', 'zaltsih', ['Die Suppe ist zu {salzig}.', 'Çorba fazla tuzlu.']),
    A('scharf', 'acı (biber gibi)', 'şarf', ['Die Soße ist sehr {scharf}.', 'Sos çok acı.']),
    A('satt', 'tok', 'zat', ['Danke, ich bin {satt}.', 'Teşekkürler, doydum.']),
  ],
});

const restoran = vocab({
  id: 'a1-k-restoran',
  title: 'Restoranda ve mutfakta',
  about: 'restoran, garson, menü ve mutfak eşyaları',
  words: [
    N('das', 'Restaurant', 'Restaurants', 'restoran, lokanta', 'restoran', ['Wir essen heute im {Restaurant}.', 'Bugün restoranda yiyoruz.'], { cat: 'yer' }),
    N('das', 'Café', 'Cafés', 'kafe', 'kafee', ['Wir trinken Kaffee im {Café}.', 'Kafede kahve içiyoruz.'], { id: 'cafe', cat: 'yer' }),
    N('der', 'Kellner', 'Kellner', 'garson', 'kelnır', ['Wo ist der {Kellner}?', 'Garson nerede?'], { cat: 'meslek' }),
    N('die', 'Speisekarte', 'Speisekarten', 'menü, yemek listesi', 'şpayzekarte', ['Die {Speisekarte}, bitte.', 'Menü, lütfen.']),
    N('das', 'Trinkgeld', 'Trinkgelder', 'bahşiş', 'trinkgelt', ['Hier sind zwei Euro {Trinkgeld}.', 'Buyurun, iki euro bahşiş.']),
    N('die', 'Gabel', 'Gabeln', 'çatal', 'gaabıl', ['Ich brauche eine {Gabel}.', 'Bir çatala ihtiyacım var.'], { cat: 'mutfak', em: '🍴' }),
    N('das', 'Messer', 'Messer', 'bıçak', 'mesır', ['Haben Sie ein {Messer}?', 'Bıçağınız var mı?'], { cat: 'mutfak', em: '🔪' }),
    N('die', 'Schüssel', 'Schüsseln', 'kâse', 'şüsıl', ['Der Salat ist in der {Schüssel}.', 'Salata kâsede.'], { cat: 'mutfak' }),
    N('der', 'Topf', 'Töpfe', 'tencere', 'topf', ['Die Suppe ist im {Topf}.', 'Çorba tencerede.'], { cat: 'mutfak' }),
    N('die', 'Pfanne', 'Pfannen', 'tava', 'pfane', ['Die {Pfanne} ist heiß.', 'Tava sıcak.'], { cat: 'mutfak' }),
    D('getrennt', 'ayrı ayrı', 'getrent', ['Zusammen oder {getrennt}?', 'Birlikte mi, ayrı ayrı mı?']),
    P('Guten Appetit!', 'Afiyet olsun!', 'guutın apetiit', ['Das Essen ist da. {Guten Appetit}!', 'Yemek geldi. Afiyet olsun!']),
  ],
});

const dukkan = vocab({
  id: 'a1-k-dukkan',
  title: 'Dükkânlar',
  about: 'kasap, büfe, mağaza, indirim ve çalışma saatleri',
  words: [
    N('die', 'Metzgerei', 'Metzgereien', 'kasap (dükkân)', 'metsgıray', ['Ich kaufe Fleisch in der {Metzgerei}.', 'Eti kasaptan alıyorum.'], { cat: 'yer' }),
    N('der', 'Kiosk', 'Kioske', 'büfe', 'kiosk', ['Der {Kiosk} ist links.', 'Büfe solda.'], { cat: 'yer' }),
    N('der', 'Laden', 'Läden', 'dükkân', 'laadın', ['Der {Laden} ist klein.', 'Dükkân küçük.'], { cat: 'yer' }),
    N('das', 'Kaufhaus', 'Kaufhäuser', 'büyük mağaza', 'kaufhaus', ['Das {Kaufhaus} ist sehr groß.', 'Mağaza çok büyük.'], { cat: 'yer' }),
    N('das', 'Lebensmittel', 'Lebensmittel', 'gıda, yiyecek', 'leebınsmitıl', ['Im Supermarkt kaufe ich {Lebensmittel}.', 'Süpermarketten yiyecek alıyorum.']),
    N('das', 'Angebot', 'Angebote', 'indirim, kampanya; teklif', 'angeboot', ['Der Käse ist im {Angebot}.', 'Peynir indirimde.']),
    N('die', 'Kreditkarte', 'Kreditkarten', 'kredi kartı', 'kreditkarte', ['Ich bezahle mit {Kreditkarte}.', 'Kredi kartıyla ödüyorum.']),
    N('der', 'Kunde', 'Kunden', 'müşteri (erkek)', 'kunde', ['Der {Kunde} bezahlt bar.', 'Müşteri nakit ödüyor.'], { cat: 'kisi' }),
    N('die', 'Kundin', 'Kundinnen', 'müşteri (kadın)', 'kundin', ['Die {Kundin} möchte Brot.', 'Kadın müşteri ekmek istiyor.'], { cat: 'kisi' }),
    N('die', 'Öffnungszeit', 'Öffnungszeiten', 'çalışma saati (dükkân vb.)', 'öfnungstsayt', ['Wie sind die {Öffnungszeiten}?', 'Çalışma saatleri nasıl?']),
    A('geöffnet', 'açık (dükkân vb.)', 'geöfnıt', ['Die Bäckerei ist {geöffnet}.', 'Fırın açık.']),
    A('geschlossen', 'kapalı', 'geşlosın', ['Der Supermarkt ist {geschlossen}.', 'Süpermarket kapalı.']),
  ],
});

// ================================================================ Kapitel 6: Zaman
const hava = vocab({
  id: 'a1-k-hava',
  after: 'a1-monate',
  title: 'Hava durumu',
  about: 'yağmur, kar, rüzgâr, sıcak ve soğuk',
  cat: 'hava',
  words: [
    N('das', 'Wetter', '-', 'hava (durumu)', 'vetır', ['Das {Wetter} ist heute schön.', 'Bugün hava güzel.']),
    N('der', 'Regen', '-', 'yağmur', 'reegın', ['Morgen kommt {Regen}.', 'Yarın yağmur geliyor.'], { em: '🌧️' }),
    V('regnen', 'regnet', '', 'yağmur yağmak', 'reegnın', ['Heute {regnet} es.', 'Bugün yağmur yağıyor.'], { ich: '–', forms: ['geregnet'] }),
    N('der', 'Schnee', '-', 'kar', 'şnee', ['Der {Schnee} ist weiß.', 'Kar beyaz.'], { em: '❄️' }),
    V('schneien', 'schneit', '', 'kar yağmak', 'şnayın', ['Im Winter {schneit} es.', 'Kışın kar yağar.'], { ich: '–' }),
    N('der', 'Wind', 'Winde', 'rüzgâr', 'vint', ['Der {Wind} ist kalt.', 'Rüzgâr soğuk.'], { em: '🌬️' }),
    N('die', 'Wolke', 'Wolken', 'bulut', 'volke', ['Die {Wolken} sind grau.', 'Bulutlar gri.'], { em: '☁️' }),
    N('der', 'Himmel', 'Himmel', 'gökyüzü', 'himıl', ['Der {Himmel} ist blau.', 'Gökyüzü mavi.']),
    N('der', 'Grad', 'Grad', 'derece', 'graat', ['Heute sind es 30 {Grad}.', 'Bugün hava 30 derece.']),
    A('warm', 'ılık, sıcak', 'varm', ['Der Tee ist {warm}.', 'Çay ılık.']),
    A('kühl', 'serin', 'küül', ['Am Abend ist es {kühl}.', 'Akşam hava serin.']),
    A('sonnig', 'güneşli', 'zonih', ['Heute ist es {sonnig}.', 'Bugün hava güneşli.']),
  ],
});

const mevsim = vocab({
  id: 'a1-k-mevsim',
  title: 'Mevsimler ve takvim',
  about: 'gün, saniye, tatil, doğum günü ve mevsimler',
  cat: 'zaman',
  words: [
    N('der', 'Tag', 'Tage', 'gün', 'taak', ['Der {Tag} hat 24 Stunden.', 'Bir gün 24 saattir.']),
    N('die', 'Sekunde', 'Sekunden', 'saniye', 'zekunde', ['Eine Minute hat 60 {Sekunden}.', 'Bir dakika 60 saniyedir.']),
    N('der', 'Kalender', 'Kalender', 'takvim', 'kalendır', ['Wo ist mein {Kalender}?', 'Takvimim nerede?']),
    N('der', 'Feiertag', 'Feiertage', 'resmî tatil, bayram günü', 'fayırtaak', ['Morgen ist ein {Feiertag}.', 'Yarın resmî tatil.']),
    N('die', 'Ferien', '-', 'okul tatili (hep çoğul)', 'feeriyın', ['Im Sommer haben die Kinder {Ferien}.', 'Yazın çocukların okulu tatil.']),
    D('übermorgen', 'öbür gün', 'üübırmorgın', ['Ich habe {übermorgen} einen Termin.', 'Öbür gün bir randevum var.']),
    N('der', 'Geburtstag', 'Geburtstage', 'doğum günü', 'geburtstaak', ['Heute ist mein {Geburtstag}.', 'Bugün benim doğum günüm.']),
    N('die', 'Jahreszeit', 'Jahreszeiten', 'mevsim', 'yaarestsayt', ['Das Jahr hat vier {Jahreszeiten}.', 'Yılın dört mevsimi var.']),
    N('der', 'Frühling', 'Frühlinge', 'ilkbahar', 'früüling', ['Im {Frühling} ist es warm.', 'İlkbaharda hava ılıktır.'], { em: '🌷', cat: 'mevsim' }),
    N('der', 'Sommer', 'Sommer', 'yaz', 'zomır', ['Im {Sommer} ist es heiß.', 'Yazın hava sıcaktır.'], { cat: 'mevsim' }),
    N('der', 'Herbst', 'Herbste', 'sonbahar', 'herpst', ['Im {Herbst} ist es kühl.', 'Sonbaharda hava serindir.'], { em: '🍂', cat: 'mevsim' }),
    N('der', 'Winter', 'Winter', 'kış', 'vintır', ['Im {Winter} ist es sehr kalt.', 'Kışın hava çok soğuktur.'], { em: '⛄', cat: 'mevsim' }),
  ],
});

const zarf = vocab({
  id: 'a1-k-zarf',
  title: 'Ne zaman? Ne sıklıkla?',
  about: 'sabahları, akşamları, nadiren, hemen gibi zaman kelimeleri',
  words: [
    D('morgens', 'sabahları', 'morgıns', ['Ich trinke {morgens} Tee.', 'Sabahları çay içerim.']),
    D('vormittags', 'öğleden önce', 'foormitaaks', ['Ich arbeite {vormittags}.', 'Öğleden önce çalışırım.']),
    D('mittags', 'öğlenleri', 'mitaaks', ['Ich esse {mittags} Suppe.', 'Öğlenleri çorba yerim.']),
    D('nachmittags', 'öğleden sonraları', 'naahmitaaks', ['Ich habe {nachmittags} Zeit.', 'Öğleden sonraları vaktim var.']),
    D('abends', 'akşamları', 'aabınts', ['Wir essen {abends} zusammen.', 'Akşamları birlikte yeriz.']),
    D('nachts', 'geceleri', 'nahts', ['Mein Mann arbeitet {nachts}.', 'Kocam geceleri çalışır.']),
    D('montags', 'pazartesileri', 'moontaaks', ['Ich habe {montags} frei.', 'Pazartesileri izinliyim.']),
    D('selten', 'nadiren', 'zeltın', ['Ich trinke {selten} Kaffee.', 'Nadiren kahve içerim.']),
    D('gleich', 'hemen, birazdan', 'glayh', ['Ich komme {gleich}.', 'Hemen geliyorum.']),
    D('fast', 'neredeyse', 'fast', ['Es ist {fast} acht Uhr.', 'Saat neredeyse sekiz.']),
    V('beginnen', 'beginnt', '', 'başlamak', 'beginın', ['Die Arbeit {beginnt} um acht Uhr.', 'İş saat sekizde başlar.'], { forms: ['begonnen'] }),
    V('dauern', 'dauert', '', 'sürmek (zaman)', 'dauırn', ['Das {dauert} zehn Minuten.', 'Bu on dakika sürer.'], { ich: '–' }),
  ],
});

// ================================================================ Kapitel 7: Günlük hayat
const bos = vocab({
  id: 'a1-k-bos',
  title: 'Boş zaman',
  about: 'sinema, konser, müze, parti ve gezi',
  known: ['ins'],
  words: [
    N('das', 'Kino', 'Kinos', 'sinema', 'kiino', ['Am Samstag gehen wir ins {Kino}.', 'Cumartesi sinemaya gidiyoruz.'], { em: '🎬', cat: 'yer' }),
    N('das', 'Theater', 'Theater', 'tiyatro', 'teaatır', ['Das {Theater} ist sehr alt.', 'Tiyatro çok eski.'], { em: '🎭', cat: 'yer' }),
    N('das', 'Konzert', 'Konzerte', 'konser', 'kontsert', ['Das {Konzert} beginnt um acht Uhr.', 'Konser saat sekizde başlıyor.'], { em: '🎤' }),
    N('das', 'Museum', 'Museen', 'müze', 'muzeeum', ['Am Sonntag gehen wir ins {Museum}.', 'Pazar günü müzeye gidiyoruz.'], { cat: 'yer' }),
    N('die', 'Party', 'Partys', 'parti', 'paarti', ['Am Samstag ist eine {Party}.', 'Cumartesi günü bir parti var.'], { em: '🎉' }),
    N('der', 'Film', 'Filme', 'film', 'film', ['Der {Film} ist sehr gut.', 'Film çok güzel.']),
    N('das', 'Spiel', 'Spiele', 'oyun; maç', 'şpiil', ['Die Kinder spielen ein {Spiel}.', 'Çocuklar bir oyun oynuyor.']),
    N('das', 'Schwimmbad', 'Schwimmbäder', 'yüzme havuzu', 'şvimbaat', ['Im Sommer gehe ich ins {Schwimmbad}.', 'Yazın yüzme havuzuna giderim.'], { cat: 'yer' }),
    N('der', 'Ausflug', 'Ausflüge', 'gezi', 'ausfluuk', ['Am Sonntag machen wir einen {Ausflug}.', 'Pazar günü bir gezi yapıyoruz.']),
    N('der', 'Spaziergang', 'Spaziergänge', 'yürüyüş', 'şpatsiirgang', ['Ein {Spaziergang} am Abend ist schön.', 'Akşam yürüyüşü güzeldir.']),
    N('das', 'Lied', 'Lieder', 'şarkı', 'liit', ['Das {Lied} ist schön.', 'Şarkı güzel.'], { em: '🎶' }),
    N('die', 'Gitarre', 'Gitarren', 'gitar', 'gitare', ['Mein Sohn spielt {Gitarre}.', 'Oğlum gitar çalıyor.'], { em: '🎸' }),
  ],
});

const gunluk = vocab({
  id: 'a1-k-gunluk',
  after: 'a1-freizeit',
  title: 'Günlük işler ve hobiler',
  about: 'uyanmak, yıkamak, giyinmek, resim yapmak, fotoğraf çekmek',
  words: [
    N('der', 'Wecker', 'Wecker', 'çalar saat', 'vekır', ['Ich brauche einen {Wecker}.', 'Bir çalar saate ihtiyacım var.']),
    V('aufwachen', 'wacht auf', '', 'uyanmak', 'aufvahın', ['Ich {wache} um sechs Uhr auf.', 'Saat altıda uyanırım.']),
    V('waschen', 'wäscht', '', 'yıkamak', 'vaşın', ['Ich {wasche} heute das Auto.', 'Bugün arabayı yıkıyorum.']),
    V('baden', 'badet', '', 'banyo yapmak (küvette)', 'baadın', ['Das Baby {badet} gern.', 'Bebek banyo yapmayı sever.']),
    V('anziehen', 'zieht an', '', 'giymek, giydirmek', 'antsiiın', ['Ich ziehe das Kind {an}.', 'Çocuğu giydiriyorum.']),
    V('ausziehen', 'zieht aus', '', 'çıkarmak (giysi)', 'austsiiın', ['Ich ziehe das Kind {aus}.', 'Çocuğun üstünü çıkarıyorum.']),
    V('laufen', 'läuft', '', 'koşmak; yürümek', 'laufın', ['Ich {laufe} oft am Abend.', 'Akşamları sık sık koşarım.']),
    V('malen', 'malt', '', 'resim yapmak, boyamak', 'maalın', ['Das Kind {malt} ein Bild.', 'Çocuk resim yapıyor.']),
    V('fotografieren', 'fotografiert', '', 'fotoğraf çekmek', 'fotografiirın', ['Ich {fotografiere} gern.', 'Fotoğraf çekmeyi severim.']),
    N('die', 'Kamera', 'Kameras', 'fotoğraf makinesi, kamera', 'kamera', ['Die {Kamera} ist neu.', 'Fotoğraf makinesi yeni.']),
    V('üben', 'übt', '', 'pratik yapmak, alıştırma yapmak', 'üübın', ['Ich {übe} oft Deutsch.', 'Sık sık Almanca pratik yaparım.']),
    V('sammeln', 'sammelt', '', 'toplamak, biriktirmek', 'zamıln', ['Wir {sammeln} Geld für ein Auto.', 'Bir araba için para biriktiriyoruz.']),
  ],
});

const insan = vocab({
  id: 'a1-k-insan',
  title: 'İnsanlarla birlikte',
  about: 'gülmek, sevmek, kutlamak, davet etmek, buluşmak',
  words: [
    V('lachen', 'lacht', '', 'gülmek', 'lahın', ['Das Baby {lacht}.', 'Bebek gülüyor.']),
    V('lieben', 'liebt', '', 'sevmek (çok)', 'liibın', ['Ich {liebe} meine Kinder.', 'Çocuklarımı seviyorum.']),
    V('gefallen', 'gefällt', '', 'hoşuna gitmek', 'gefalın', ['Das Lied {gefällt} dir, oder?', 'Şarkı hoşuna gidiyor, değil mi?']),
    V('feiern', 'feiert', '', 'kutlamak', 'fayırn', ['Wir {feiern} heute Geburtstag.', 'Bugün doğum günü kutluyoruz.']),
    V('tanzen', 'tanzt', '', 'dans etmek', 'tantsın', ['Wir {tanzen} gern zusammen.', 'Birlikte dans etmeyi severiz.']),
    V('singen', 'singt', '', 'şarkı söylemek', 'zingın', ['Die Kinder {singen} ein Lied.', 'Çocuklar bir şarkı söylüyor.']),
    V('einladen', 'lädt ein', '', 'davet etmek', 'aynlaadın', ['Ich {lade} Anna und Tom ein.', 'Anna ile Tom’u davet ediyorum.']),
    V('treffen', 'trifft', '', 'buluşmak, görüşmek', 'trefın', ['Ich {treffe} heute meine Freundin.', 'Bugün kız arkadaşımla buluşuyorum.']),
    V('heiraten', 'heiratet', '', 'evlenmek', 'hayraatın', ['Meine Tochter {heiratet} im Sommer.', 'Kızım yazın evleniyor.']),
    V('grüßen', 'grüßt', '', 'selam vermek, selamlamak', 'grüüsın', ['Bitte {grüßen} Sie Ihre Familie!', 'Lütfen ailenize selam söyleyin!']),
    A('allein', 'yalnız, tek başına', 'alayn', ['Mein Opa wohnt {allein}.', 'Dedem yalnız yaşıyor.']),
    N('die', 'Einladung', 'Einladungen', 'davet', 'aynlaadung', ['Danke für die {Einladung}!', 'Davet için teşekkürler!']),
  ],
});

const doga = vocab({
  id: 'a1-k-doga',
  title: 'Doğa ve hayvanlar',
  about: 'ağaç, çiçek, orman, deniz ve hayvanlar',
  cat: 'doga',
  words: [
    N('die', 'Natur', '-', 'doğa', 'natuur', ['Ich liebe die {Natur}.', 'Doğayı seviyorum.']),
    N('das', 'Tier', 'Tiere', 'hayvan', 'tiir', ['Haben Sie ein {Tier}?', 'Evcil hayvanınız var mı?'], { cat: 'hayvan' }),
    N('der', 'Vogel', 'Vögel', 'kuş', 'foogıl', ['Der {Vogel} singt.', 'Kuş ötüyor.'], { em: '🐦', cat: 'hayvan' }),
    N('das', 'Pferd', 'Pferde', 'at', 'pfeert', ['Das {Pferd} ist braun.', 'At kahverengi.'], { em: '🐴', cat: 'hayvan' }),
    N('die', 'Kuh', 'Kühe', 'inek', 'kuu', ['Die {Kuh} ist schwarz und weiß.', 'İnek siyah beyaz.'], { em: '🐄', cat: 'hayvan' }),
    N('der', 'Baum', 'Bäume', 'ağaç', 'baum', ['Der {Baum} ist sehr alt.', 'Ağaç çok yaşlı.']),
    N('die', 'Blume', 'Blumen', 'çiçek', 'bluume', ['Die {Blumen} sind für Mama.', 'Çiçekler annem için.'], { em: '💐' }),
    N('der', 'Wald', 'Wälder', 'orman', 'valt', ['Wir machen einen Spaziergang im {Wald}.', 'Ormanda yürüyüş yapıyoruz.'], { em: '🌲' }),
    N('der', 'Berg', 'Berge', 'dağ', 'berk', ['Der {Berg} ist sehr groß.', 'Dağ çok büyük.'], { em: '⛰️' }),
    N('das', 'Meer', 'Meere', 'deniz', 'meer', ['Im Sommer schwimmen wir im {Meer}.', 'Yazın denizde yüzeriz.'], { em: '🌊' }),
    N('der', 'See', 'Seen', 'göl', 'zee', ['Der {See} ist sehr schön.', 'Göl çok güzel.']),
    N('der', 'Fluss', 'Flüsse', 'nehir', 'flus', ['Der {Fluss} ist sehr kalt.', 'Nehir çok soğuk.']),
  ],
});

// ================================================================ Kapitel 8: Şehirde ve yolda
const sehir = vocab({
  id: 'a1-k-sehir',
  after: 'a1-praep',
  title: 'Şehirde',
  about: 'merkez, meydan, köprü, anaokulu, kütüphane gibi yerler',
  cat: 'yer',
  words: [
    N('das', 'Zentrum', 'Zentren', 'merkez', 'tsentrum', ['Wir wohnen im {Zentrum}.', 'Merkezde oturuyoruz.']),
    N('der', 'Platz', 'Plätze', 'meydan; yer', 'plats', ['Der Markt ist auf dem {Platz}.', 'Pazar meydanda.']),
    N('die', 'Brücke', 'Brücken', 'köprü', 'brüke', ['Die {Brücke} ist sehr alt.', 'Köprü çok eski.'], { em: '🌉' }),
    N('die', 'Kirche', 'Kirchen', 'kilise', 'kirhe', ['Die {Kirche} ist neben der Moschee.', 'Kilise caminin yanında.'], { em: '⛪' }),
    N('der', 'Kindergarten', 'Kindergärten', 'anaokulu', 'kindırgartın', ['Mein Sohn geht in den {Kindergarten}.', 'Oğlum anaokuluna gidiyor.']),
    N('die', 'Universität', 'Universitäten', 'üniversite', 'univerzitet', ['Die {Universität} ist in der Nähe.', 'Üniversite yakında.']),
    N('die', 'Bibliothek', 'Bibliotheken', 'kütüphane', 'bibliyoteek', ['In der {Bibliothek} lese ich.', 'Kütüphanede kitap okurum.']),
    N('der', 'Spielplatz', 'Spielplätze', 'çocuk parkı', 'şpiilplats', ['Die Kinder sind auf dem {Spielplatz}.', 'Çocuklar çocuk parkında.']),
    N('der', 'Parkplatz', 'Parkplätze', 'otopark, park yeri', 'parkplats', ['Hier ist kein {Parkplatz}.', 'Burada park yeri yok.']),
    N('die', 'Tankstelle', 'Tankstellen', 'benzin istasyonu', 'tankştele', ['Die {Tankstelle} ist an der Ecke.', 'Benzin istasyonu köşede.']),
    N('das', 'Gebäude', 'Gebäude', 'bina', 'geboyde', ['Das {Gebäude} ist neu.', 'Bina yeni.']),
    N('das', 'Geschäft', 'Geschäfte', 'dükkân, mağaza', 'geşeft', ['Das {Geschäft} ist neben der Post.', 'Dükkân postanenin yanında.']),
  ],
});

const yol = vocab({
  id: 'a1-k-yol',
  after: 'a1-verkehr',
  title: 'Yolda',
  about: 'banliyö treni, gemi, bilet, kalkış, peron, kavşak',
  words: [
    N('die', 'S-Bahn', 'S-Bahnen', 'banliyö treni', 'esbaan', ['Ich fahre mit der {S-Bahn}.', 'Banliyö treniyle gidiyorum.'], { cat: 'tasit' }),
    N('das', 'Schiff', 'Schiffe', 'gemi', 'şif', ['Das {Schiff} ist sehr groß.', 'Gemi çok büyük.'], { em: '🚢', cat: 'tasit' }),
    N('das', 'Motorrad', 'Motorräder', 'motosiklet', 'mootoraat', ['Mein Sohn fährt {Motorrad}.', 'Oğlum motosiklet sürüyor.'], { em: '🏍️', cat: 'tasit' }),
    N('das', 'Ticket', 'Tickets', 'bilet', 'tikıt', ['Ich brauche ein {Ticket}.', 'Bir bilete ihtiyacım var.']),
    N('die', 'Abfahrt', 'Abfahrten', 'kalkış', 'apfaart', ['Die {Abfahrt} ist um 9 Uhr.', 'Kalkış saat 9’da.']),
    N('der', 'Bahnsteig', 'Bahnsteige', 'peron', 'baanştayk', ['Der Zug ist am {Bahnsteig}.', 'Tren peronda.']),
    N('die', 'Autobahn', 'Autobahnen', 'otoyol', 'autobaan', ['Wir fahren auf der {Autobahn}.', 'Otoyolda gidiyoruz.']),
    N('die', 'Kreuzung', 'Kreuzungen', 'kavşak', 'kroytsung', ['An der {Kreuzung} links.', 'Kavşaktan sola.']),
    N('der', 'Stadtplan', 'Stadtpläne', 'şehir haritası', 'ştatplaan', ['Haben Sie einen {Stadtplan}?', 'Şehir haritanız var mı?'], { em: '🗺️' }),
    N('der', 'Fahrer', 'Fahrer', 'şoför, sürücü', 'faarır', ['Der {Fahrer} wartet.', 'Şoför bekliyor.'], { cat: 'meslek' }),
    D('direkt', 'doğrudan, aktarmasız', 'direkt', ['Der Bus fährt {direkt} zum Bahnhof.', 'Otobüs doğrudan istasyona gidiyor.']),
  ],
});

const yolculuk = vocab({
  id: 'a1-k-yolculuk',
  after: 'a1-verkehr',
  title: 'Binmek, inmek, aktarma yapmak',
  about: 'otobüse binmek, inmek, aktarma yapmak, geri gelmek',
  words: [
    V('einsteigen', 'steigt ein', '', '(araca) binmek', 'aynştaygın', ['Ich steige in den Bus {ein}.', 'Otobüse biniyorum.']),
    V('aussteigen', 'steigt aus', '', '(araçtan) inmek', 'ausştaygın', ['Ich steige am Bahnhof {aus}.', 'İstasyonda iniyorum.']),
    V('umsteigen', 'steigt um', '', 'aktarma yapmak', 'umştaygın', ['In Köln steige ich {um}.', 'Köln’de aktarma yapıyorum.']),
    V('zurückkommen', 'kommt zurück', '', 'geri gelmek, dönmek', 'tsurükkomın', ['Ich komme um fünf Uhr {zurück}.', 'Saat beşte geri geliyorum.']),
    V('mitnehmen', 'nimmt mit', '', 'yanına almak, götürmek', 'mitneemın', ['Ich nehme die Kinder {mit}.', 'Çocukları da yanıma alıyorum.']),
    V('mitbringen', 'bringt mit', '', 'yanında getirmek', 'mitbringın', ['Ich bringe einen Kuchen {mit}.', 'Bir pasta getiriyorum.']),
    P('hin und zurück', 'gidiş dönüş', 'hin unt tsurük', ['Eine Fahrkarte nach Berlin, {hin und zurück}, bitte.', 'Berlin’e gidiş dönüş bir bilet, lütfen.']),
  ],
  notes: [
    {
      title: 'Ayrılan ön ekler',
      text: [
        'Bazı fiillerin başında küçük bir ek var: **ein**steigen, **aus**steigen, **um**steigen.',
        'Cümlede bu ek **en sona** gider: Ich steige in den Bus **ein**.',
      ],
      examples: [
        { de: 'Ich {steige} am Bahnhof {aus}.', tr: 'İstasyonda iniyorum.' },
        { de: 'Ich {komme} um fünf Uhr {zurück}.', tr: 'Saat beşte geri geliyorum.' },
      ],
    },
  ],
});

const koymak = vocab({
  id: 'a1-k-koymak',
  after: 'a1-praep',
  title: 'Koymak, vermek, açmak, kapatmak',
  about: 'eşyaları koymak, durmak, vermek, açmak ve kapatmak',
  words: [
    V('legen', 'legt', '', '(yatırarak) koymak', 'leegın', ['Ich {lege} das Buch auf den Tisch.', 'Kitabı masaya koyuyorum.'], { forms: ['gelegt'] }),
    V('liegen', 'liegt', '', '(yatay) durmak, bulunmak', 'liigın', ['Das Buch {liegt} auf dem Tisch.', 'Kitap masanın üstünde duruyor.'], { forms: ['gelegen'] }),
    V('stellen', 'stellt', '', '(dik) koymak', 'ştelın', ['Ich {stelle} die Flasche auf den Tisch.', 'Şişeyi masaya koyuyorum.']),
    V('stehen', 'steht', '', '(dik) durmak; ayakta durmak', 'şteeın', ['Die Flasche {steht} auf dem Tisch.', 'Şişe masanın üstünde duruyor.']),
    V('hängen', 'hängt', '', 'asılı durmak; asmak', 'hengın', ['Der Schlüssel {hängt} neben der Tür.', 'Anahtar kapının yanında asılı.']),
    V('holen', 'holt', '', 'gidip getirmek, almak', 'hoolın', ['Ich {hole} Brot.', 'Gidip ekmek alıyorum.']),
    V('geben', 'gibt', '', 'vermek', 'geebın', ['Ich {gebe} dem Kind einen Apfel.', 'Çocuğa bir elma veriyorum.'], { forms: ['gegeben'] }),
    V('öffnen', 'öffnet', '', 'açmak', 'öfnın', ['Ich {öffne} das Fenster.', 'Pencereyi açıyorum.']),
    V('schließen', 'schließt', '', 'kapatmak', 'şliisın', ['Bitte {schließen} Sie die Tür.', 'Lütfen kapıyı kapatın.']),
    V('aufmachen', 'macht auf', '', 'açmak (günlük dil)', 'aufmahın', ['Ich mache die Tür {auf}.', 'Kapıyı açıyorum.']),
    V('zumachen', 'macht zu', '', 'kapatmak (günlük dil)', 'tsuumahın', ['Ich mache das Fenster {zu}.', 'Pencereyi kapatıyorum.']),
    V('benutzen', 'benutzt', '', 'kullanmak', 'benutsın', ['Ich {benutze} oft das Fahrrad.', 'Sık sık bisiklet kullanırım.']),
  ],
  notes: [
    {
      title: 'Koymak mı, durmak mı?',
      text: [
        '**legen** ve **stellen** = bir şeyi bir yere **koymak** (hareket var).',
        '**liegen** ve **stehen** = bir şey bir yerde **duruyor** (hareket yok).',
        'Yatay duran şeyler (kitap, telefon): **legen – liegen**. Dik duran şeyler (şişe, sandalye): **stellen – stehen**.',
      ],
      examples: [
        { de: 'Ich {lege} das Buch auf den Tisch.', tr: 'Kitabı masaya koyuyorum.' },
        { de: 'Das Buch {liegt} auf dem Tisch.', tr: 'Kitap masada duruyor.' },
      ],
    },
  ],
});

const iletisim = vocab({
  id: 'a1-k-iletisim',
  title: 'Telefon ve posta',
  about: 'cep telefonu, mesaj, bilgisayar, pul, paket',
  words: [
    N('das', 'Handy', 'Handys', 'cep telefonu', 'hendi', ['Mein {Handy} ist kaputt.', 'Cep telefonum bozuk.']),
    N('die', 'Handynummer', 'Handynummern', 'cep telefonu numarası', 'hendinumır', ['Wie ist Ihre {Handynummer}?', 'Cep telefonu numaranız nedir?']),
    N('die', 'Nachricht', 'Nachrichten', 'mesaj; haber', 'naahriht', ['Ich habe eine {Nachricht} von Ali.', 'Ali’den bir mesajım var.']),
    V('telefonieren', 'telefoniert', '', 'telefonla konuşmak', 'telefoniirın', ['Ich {telefoniere} oft mit Mama.', 'Annemle sık sık telefonla konuşurum.']),
    N('der', 'Computer', 'Computer', 'bilgisayar', 'kompyuutır', ['Der {Computer} ist neu.', 'Bilgisayar yeni.'], { em: '💻' }),
    N('der', 'Drucker', 'Drucker', 'yazıcı', 'drukır', ['Der {Drucker} ist kaputt.', 'Yazıcı bozuk.'], { em: '🖨️' }),
    N('die', 'Briefmarke', 'Briefmarken', 'pul', 'briifmarke', ['Ich brauche eine {Briefmarke}.', 'Bir pula ihtiyacım var.']),
    N('die', 'Postkarte', 'Postkarten', 'kartpostal', 'postkarte', ['Die {Postkarte} ist aus Antalya.', 'Kartpostal Antalya’dan.']),
    N('das', 'Paket', 'Pakete', 'paket, koli', 'pakeet', ['Das {Paket} ist für Sie.', 'Paket sizin için.']),
    N('der', 'Umschlag', 'Umschläge', 'zarf', 'umşlaak', ['Der Brief ist im {Umschlag}.', 'Mektup zarfın içinde.']),
    N('der', 'Absender', 'Absender', 'gönderen', 'apzendır', ['Wer ist der {Absender}?', 'Gönderen kim?']),
    N('der', 'Empfänger', 'Empfänger', 'alıcı', 'empfengır', ['Der {Empfänger} wohnt in Berlin.', 'Alıcı Berlin’de oturuyor.']),
  ],
});

const yer = vocab({
  id: 'a1-k-yer',
  title: 'Nerede?',
  about: 'önde, arkada, dışarıda, içeride, her yerde gibi yer bildiren kelimeler',
  words: [
    D('dort', 'orada', 'dort', ['Die Post ist {dort}.', 'Postane orada.']),
    D('vorne', 'önde', 'forne', ['Im Bus ist {vorne} noch Platz.', 'Otobüste önde hâlâ yer var.']),
    D('hinten', 'arkada', 'hintın', ['Die Kinder sind {hinten}.', 'Çocuklar arkada.']),
    D('draußen', 'dışarıda', 'drausın', ['Die Kinder spielen {draußen}.', 'Çocuklar dışarıda oynuyor.']),
    D('drinnen', 'içeride', 'drinın', ['Es ist kalt. Wir sind {drinnen}.', 'Hava soğuk. İçerideyiz.']),
    D('überall', 'her yerde', 'üübıral', ['Hier gibt es {überall} Parkplätze.', 'Burada her yerde park yeri var.']),
    O('über', 'üstünde (değmeden)', 'üübır', ['Die Lampe hängt {über} dem Tisch.', 'Lamba masanın üstünde asılı.']),
    N('die', 'Mitte', '-', 'orta', 'mite', ['Der Tisch steht in der {Mitte}.', 'Masa ortada duruyor.']),
    D('irgendwo', 'bir yerde', 'irgıntvoo', ['Mein Schlüssel ist {irgendwo} hier.', 'Anahtarım burada bir yerde.']),
  ],
});

// ================================================================ Kapitel 9: Vücut ve sağlık
const saglik = vocab({
  id: 'a1-k-saglik',
  after: 'a1-apotheke',
  title: 'Vücut ve sağlık',
  about: 'saç, yüz, omuz, kalp, grip, kaza',
  words: [
    N('das', 'Haar', 'Haare', 'saç', 'haar', ['Meine {Haare} sind schwarz.', 'Saçlarım siyah.'], { cat: 'vucut' }),
    N('das', 'Gesicht', 'Gesichter', 'yüz', 'geziht', ['Ich wasche mein {Gesicht}.', 'Yüzümü yıkıyorum.'], { cat: 'vucut' }),
    N('die', 'Schulter', 'Schultern', 'omuz', 'şultır', ['Meine {Schulter} tut weh.', 'Omzum ağrıyor.'], { cat: 'vucut' }),
    N('der', 'Finger', 'Finger', 'parmak', 'fingır', ['Mein {Finger} tut weh.', 'Parmağım ağrıyor.'], { cat: 'vucut' }),
    N('das', 'Herz', 'Herzen', 'kalp', 'herts', ['Mein {Herz} ist gesund.', 'Kalbim sağlıklı.'], { cat: 'vucut' }),
    N('die', 'Haut', 'Häute', 'cilt, deri', 'haut', ['Die Salbe ist für die {Haut}.', 'Merhem cilt için.'], { cat: 'vucut' }),
    N('die', 'Grippe', 'Grippen', 'grip', 'gripe', ['Ich habe {Grippe}.', 'Gribim.']),
    N('die', 'Erkältung', 'Erkältungen', 'soğuk algınlığı', 'erkeltung', ['Ich habe eine {Erkältung}.', 'Soğuk algınlığım var.']),
    N('das', 'Pflaster', 'Pflaster', 'yara bandı', 'pflastır', ['Ich brauche ein {Pflaster}.', 'Bir yara bandına ihtiyacım var.'], { em: '🩹' }),
    A('schwach', 'güçsüz, halsiz', 'şvah', ['Ich bin krank und {schwach}.', 'Hastayım ve halsizim.']),
    N('der', 'Unfall', 'Unfälle', 'kaza', 'unfal', ['An der Kreuzung ist ein {Unfall}.', 'Kavşakta bir kaza var.']),
    V('bekommen', 'bekommt', '', 'almak (verilen bir şeyi)', 'bekomın', ['Ich {bekomme} ein Rezept.', 'Reçete alıyorum.'], { forms: ['bekommen'] }),
  ],
});

// ================================================================ Kapitel 10: Giyim
const giyim = vocab({
  id: 'a1-k-giyim',
  after: 'a1-kleidung-kaufen',
  title: 'Kıyafetler',
  about: 'bluz, palto, çizme, çorap, bere, eldiven gibi giysiler',
  cat: 'giyim',
  words: [
    N('die', 'Kleidung', '-', 'giysiler, kıyafet', 'klaydung', ['Die {Kleidung} ist im Schrank.', 'Kıyafetler dolapta.']),
    N('die', 'Jeans', 'Jeans', 'kot pantolon', 'ciins', ['Ich trage gern {Jeans}.', 'Kot pantolon giymeyi severim.']),
    N('die', 'Bluse', 'Blusen', 'bluz', 'bluuze', ['Die {Bluse} ist weiß.', 'Bluz beyaz.'], { em: '👚' }),
    N('der', 'Mantel', 'Mäntel', 'palto, manto', 'mantıl', ['Im Winter trage ich einen {Mantel}.', 'Kışın palto giyerim.']),
    N('der', 'Stiefel', 'Stiefel', 'çizme, bot', 'ştiifıl', ['Die {Stiefel} sind zu groß.', 'Botlar çok büyük.'], { em: '👢' }),
    N('die', 'Socke', 'Socken', 'çorap', 'zoke', ['Die {Socken} sind schwarz.', 'Çoraplar siyah.'], { em: '🧦' }),
    N('die', 'Mütze', 'Mützen', 'bere', 'mütse', ['Im Winter trägt das Kind eine {Mütze}.', 'Kışın çocuk bere takar.']),
    N('der', 'Hut', 'Hüte', 'şapka', 'huut', ['Mein Opa trägt einen {Hut}.', 'Dedem şapka takar.'], { em: '👒' }),
    N('der', 'Schal', 'Schals', 'atkı, şal', 'şaal', ['Der {Schal} ist warm.', 'Atkı sıcak tutuyor.'], { em: '🧣' }),
    N('der', 'Handschuh', 'Handschuhe', 'eldiven', 'hantşuu', ['Wo sind meine {Handschuhe}?', 'Eldivenlerim nerede?'], { em: '🧤' }),
    N('der', 'Gürtel', 'Gürtel', 'kemer', 'gürtıl', ['Der {Gürtel} ist zu lang.', 'Kemer çok uzun.']),
    N('der', 'Anzug', 'Anzüge', 'takım elbise', 'antsuuk', ['Mein Mann trägt einen {Anzug}.', 'Kocam takım elbise giyiyor.']),
  ],
});

const renk = vocab({
  id: 'a1-k-renk',
  title: 'Renkler ve deneme kabini',
  about: 'pembe, mor, turuncu, dar, denemek',
  words: [
    A('rosa', 'pembe', 'rooza', ['Das Kleid ist {rosa}.', 'Elbise pembe.'], { sw: '#F4A6C1', cat: 'renk' }),
    A('lila', 'mor', 'liila', ['Die Bluse ist {lila}.', 'Bluz mor.'], { sw: '#8E5BB5', cat: 'renk' }),
    A('orange', 'turuncu', 'oranj', ['Das T-Shirt ist {orange}.', 'Tişört turuncu.'], { id: 'orange-farbe', sw: '#F28C28', cat: 'renk' }),
    A('bunt', 'renkli, rengârenk', 'bunt', ['Der Rock ist sehr {bunt}.', 'Etek çok renkli.']),
    A('eng', 'dar', 'eng', ['Die Hose ist zu {eng}.', 'Pantolon çok dar.']),
    V('anprobieren', 'probiert an', '', 'denemek (giysi)', 'anprobiirın', ['Ich {probiere} die Jacke an.', 'Ceketi deniyorum.']),
    N('die', 'Umkleidekabine', 'Umkleidekabinen', 'deneme kabini', 'umklaydekabiine', ['Wo ist die {Umkleidekabine}?', 'Deneme kabini nerede?']),
    N('die', 'Unterwäsche', '-', 'iç çamaşırı', 'untırveşe', ['Die {Unterwäsche} ist im Schrank.', 'İç çamaşırları dolapta.'], { cat: 'giyim' }),
    N('der', 'Badeanzug', 'Badeanzüge', 'mayo', 'baadeantsuuk', ['Im Sommer brauche ich einen {Badeanzug}.', 'Yazın mayoya ihtiyacım var.'], { em: '👙', cat: 'giyim' }),
  ],
});

// ================================================================ Kapitel 11: Modal fiiller (Kurs und Eigenschaften)
const kurs = vocab({
  id: 'a1-k-kurs',
  title: 'Kursta',
  about: 'ders, defter, kalem, sayfa, alıştırma, ödev, hata',
  cat: 'okul',
  words: [
    N('der', 'Unterricht', '-', 'ders (okulda, kursta)', 'untırriht', ['Der {Unterricht} beginnt um neun Uhr.', 'Ders saat dokuzda başlıyor.']),
    N('das', 'Heft', 'Hefte', 'defter', 'heft', ['Ich schreibe in mein {Heft}.', 'Defterime yazıyorum.'], { em: '📓' }),
    N('der', 'Kugelschreiber', 'Kugelschreiber', 'tükenmez kalem', 'kuugılşraybır', ['Haben Sie einen {Kugelschreiber}?', 'Tükenmez kaleminiz var mı?'], {
      note: 'Kısaca **der Kuli** da denir.',
    }),
    N('der', 'Bleistift', 'Bleistifte', 'kurşun kalem', 'blayştift', ['Ich schreibe mit dem {Bleistift}.', 'Kurşun kalemle yazıyorum.'], { em: '✏️' }),
    N('das', 'Papier', 'Papiere', 'kâğıt', 'papiir', ['Ich brauche {Papier}.', 'Kâğıda ihtiyacım var.']),
    N('die', 'Seite', 'Seiten', 'sayfa; taraf', 'zayte', ['Bitte lesen Sie {Seite} zehn.', 'Lütfen on numaralı sayfayı okuyun.']),
    N('die', 'Übung', 'Übungen', 'alıştırma', 'üübung', ['Die {Übung} ist auf Seite zwölf.', 'Alıştırma on iki numaralı sayfada.']),
    N('die', 'Hausaufgabe', 'Hausaufgaben', 'ev ödevi', 'hausaufgaabe', ['Ich mache meine {Hausaufgaben}.', 'Ödevlerimi yapıyorum.']),
    N('der', 'Fehler', 'Fehler', 'hata', 'feelır', ['Das ist ein {Fehler}.', 'Bu bir hata.']),
    N('das', 'Wörterbuch', 'Wörterbücher', 'sözlük', 'vörtırbuuh', ['Mein {Wörterbuch} ist sehr gut.', 'Sözlüğüm çok iyi.']),
    N('der', 'Buchstabe', 'Buchstaben', 'harf', 'buuhştaabe', ['Das Alphabet hat 26 {Buchstaben}.', 'Alfabede 26 harf var.']),
    N('das', 'Beispiel', 'Beispiele', 'örnek', 'bayşpiil', ['Hier ist ein {Beispiel}.', 'İşte bir örnek.']),
  ],
});

const sifat1 = vocab({
  id: 'a1-k-sifat1',
  title: 'Nasıl? (1)',
  about: 'kolay, zor, ağır, ilginç, sıkıcı gibi sıfatlar',
  words: [
    A('schwer', 'zor; ağır', 'şveer', ['Die Tasche ist sehr {schwer}.', 'Çanta çok ağır.']),
    A('leicht', 'kolay; hafif', 'layht', ['Deutsch ist nicht {leicht}.', 'Almanca kolay değil.']),
    A('einfach', 'basit, kolay', 'aynfah', ['Die Übung ist sehr {einfach}.', 'Alıştırma çok basit.']),
    A('schwierig', 'zor', 'şviirih', ['Die Hausaufgabe ist {schwierig}.', 'Ev ödevi zor.']),
    A('dick', 'şişman; kalın', 'dik', ['Der Hund ist zu {dick}.', 'Köpek fazla şişman.']),
    A('dünn', 'zayıf; ince', 'dün', ['Das Heft ist {dünn}.', 'Defter ince.']),
    A('leise', 'sessiz, alçak sesle', 'layze', ['Bitte sprechen Sie {leise}.', 'Lütfen alçak sesle konuşun.']),
    A('interessant', 'ilginç', 'interesant', ['Der Film ist sehr {interessant}.', 'Film çok ilginç.']),
    A('langweilig', 'sıkıcı', 'langvaylih', ['Der Kurs ist {langweilig}.', 'Kurs sıkıcı.']),
    A('lustig', 'komik, eğlenceli', 'lustih', ['Mein Onkel ist sehr {lustig}.', 'Amcam çok komik.']),
    A('fleißig', 'çalışkan', 'flaysih', ['Meine Tochter ist sehr {fleißig}.', 'Kızım çok çalışkan.']),
    A('faul', 'tembel', 'faul', ['Heute bin ich {faul}.', 'Bugün tembelim.']),
  ],
});

const sifat2 = vocab({
  id: 'a1-k-sifat2',
  title: 'Nasıl? (2)',
  about: 'dolu, boş, açık, hazır, harika, kibar gibi sıfatlar',
  words: [
    A('nett', 'kibar, iyi, hoş', 'net', ['Der Arzt ist sehr {nett}.', 'Doktor çok kibar.']),
    A('voll', 'dolu', 'fol', ['Der Bus ist {voll}.', 'Otobüs dolu.']),
    A('leer', 'boş', 'leer', ['Die Flasche ist {leer}.', 'Şişe boş.']),
    A('offen', 'açık', 'ofın', ['Das Fenster ist {offen}.', 'Pencere açık.']),
    A('fertig', 'hazır; bitmiş', 'fertih', ['Das Essen ist {fertig}.', 'Yemek hazır.']),
    A('toll', 'harika', 'tol', ['Das Konzert ist {toll}!', 'Konser harika!'], { syn: 'toll' }),
    A('super', 'süper', 'zuupır', ['Das Wetter ist {super}.', 'Hava süper.'], { syn: 'toll' }),
    A('egal', 'fark etmez', 'egaal', ['Tee oder Kaffee? Das ist mir {egal}.', 'Çay mı, kahve mi? Bana fark etmez.']),
    A('klar', 'açık, anlaşılır; tamam', 'klaar', ['Alles {klar}!', 'Her şey tamam!']),
    A('verschieden', 'farklı, çeşitli', 'ferşiidın', ['Die Kinder sind sehr {verschieden}.', 'Çocuklar birbirinden çok farklı.']),
    A('wahr', 'doğru, gerçek', 'vaar', ['Das ist nicht {wahr}!', 'Bu doğru değil!']),
    A('ganz', 'bütün; tamamen', 'gants', ['Ich arbeite den {ganzen} Tag.', 'Bütün gün çalışıyorum.']),
  ],
});

const sifat3 = vocab({
  id: 'a1-k-sifat3',
  title: 'Nasıl? (3)',
  about: 'aç, susamış, uyanık, fakir, tatlı, cesur gibi sıfatlar',
  words: [
    A('hungrig', 'aç', 'hungrih', ['Die Kinder sind {hungrig}.', 'Çocuklar aç.']),
    A('durstig', 'susamış', 'durstih', ['Ich bin {durstig}. Ich brauche Wasser.', 'Susadım. Suya ihtiyacım var.']),
    A('wach', 'uyanık', 'vah', ['Das Baby ist {wach}.', 'Bebek uyanık.']),
    A('arm', 'fakir', 'arm', ['Die Familie ist sehr {arm}.', 'Aile çok fakir.'], { id: 'arm-adj' }),
    A('lieb', 'tatlı, iyi kalpli', 'liip', ['Mein Hund ist sehr {lieb}.', 'Köpeğim çok tatlı.']),
    A('mutig', 'cesur', 'muutih', ['Das Kind ist sehr {mutig}.', 'Çocuk çok cesur.']),
    A('unfreundlich', 'kaba, güler yüzsüz', 'unfroyntlih', ['Der Kellner ist {unfreundlich}.', 'Garson kaba.']),
    A('eilig', 'acele', 'aylih', ['Ich habe es {eilig}.', 'Acelem var.']),
  ],
  notes: [
    {
      title: 'Hazır kalıplar',
      text: ['Bazı duyguları Almanca **sein** (olmak) ile söyleriz: Ich **bin** hungrig = Acıktım. `eilig` ise **haben** ile kullanılır.'],
      examples: [
        { de: 'Ich bin {hungrig}.', tr: 'Acıktım.' },
        { de: 'Ich habe es {eilig}.', tr: 'Acelem var.' },
      ],
    },
  ],
});

// ================================================================ Kapitel 12: İş ve meslek
const meslek = vocab({
  id: 'a1-k-meslek',
  title: 'Meslekler ve iş yerleri',
  about: 'tamirci, mühendis, polis, fırıncı, ofis, fabrika',
  cat: 'meslek',
  words: [
    N('der', 'Job', 'Jobs', 'iş (günlük dil)', 'cop', ['Mein Sohn sucht einen {Job}.', 'Oğlum iş arıyor.']),
    N('das', 'Büro', 'Büros', 'ofis, büro', 'büroo', ['Ich arbeite im {Büro}.', 'Ofiste çalışıyorum.'], { cat: 'yer' }),
    N('der', 'Mechaniker', 'Mechaniker', 'tamirci', 'mehaanikır', ['Mein Mann ist {Mechaniker}.', 'Kocam tamirci.']),
    N('der', 'Ingenieur', 'Ingenieure', 'mühendis', 'injenyöör', ['Mein Bruder ist {Ingenieur}.', 'Erkek kardeşim mühendis.']),
    N('der', 'Polizist', 'Polizisten', 'polis memuru', 'politsist', ['Der {Polizist} ist sehr nett.', 'Polis memuru çok kibar.']),
    N('der', 'Bäcker', 'Bäcker', 'fırıncı', 'bekır', ['Der {Bäcker} beginnt um vier Uhr.', 'Fırıncı saat dörtte işe başlar.']),
    N('der', 'Elektriker', 'Elektriker', 'elektrikçi', 'elektrikır', ['Das Licht ist kaputt. Wir brauchen einen {Elektriker}.', 'Işık bozuk. Bir elektrikçiye ihtiyacımız var.']),
    N('der', 'Student', 'Studenten', 'üniversite öğrencisi', 'ştudent', ['Mein Sohn ist {Student}.', 'Oğlum üniversite öğrencisi.']),
    N('der', 'Schüler', 'Schüler', 'öğrenci (okulda)', 'şüülır', ['Der {Schüler} macht Hausaufgaben.', 'Öğrenci ödev yapıyor.']),
    N('die', 'Fabrik', 'Fabriken', 'fabrika', 'fabriik', ['Ich arbeite in der {Fabrik}.', 'Fabrikada çalışıyorum.'], { cat: 'yer' }),
    N('die', 'Werkstatt', 'Werkstätten', 'atölye, tamirhane', 'verkştat', ['Das Auto ist in der {Werkstatt}.', 'Araba tamirhanede.'], { cat: 'yer' }),
    N('der', 'Arbeitsplatz', 'Arbeitsplätze', 'iş yeri', 'arbaytsplats', ['Mein {Arbeitsplatz} ist in der Stadt.', 'İş yerim şehirde.'], { cat: 'yer' }),
  ],
});

const meslekIn = vocab({
  id: 'a1-k-meslek-in',
  title: 'Kadınlar için meslek adları',
  about: 'öğretmen, doktor, aşçı gibi mesleklerin kadınlar için hâli (-in)',
  cat: 'meslek',
  words: [
    N('die', 'Lehrerin', 'Lehrerinnen', 'öğretmen (kadın)', 'leerırin', ['Meine Tochter ist {Lehrerin}.', 'Kızım öğretmen.']),
    N('die', 'Kollegin', 'Kolleginnen', 'iş arkadaşı (kadın)', 'koleegin', ['Meine {Kollegin} heißt Sabine.', 'İş arkadaşımın adı Sabine.']),
    N('die', 'Chefin', 'Chefinnen', 'şef, müdire', 'şefin', ['Die {Chefin} ist sehr nett.', 'Müdire çok kibar.']),
    N('die', 'Ärztin', 'Ärztinnen', 'doktor (kadın)', 'eertstin', ['Die {Ärztin} hilft mir.', 'Kadın doktor bana yardım ediyor.']),
    N('die', 'Köchin', 'Köchinnen', 'aşçı (kadın)', 'köhin', ['Meine Mutter ist {Köchin}.', 'Annem aşçı.']),
    N('die', 'Friseurin', 'Friseurinnen', 'kuaför (kadın)', 'frizöörin', ['Ich gehe heute zur {Friseurin}.', 'Bugün kuaföre gidiyorum.']),
    N('die', 'Verkäuferin', 'Verkäuferinnen', 'satıcı (kadın)', 'ferkoyfırin', ['Ich frage die {Verkäuferin}.', 'Kadın satıcıya soruyorum.']),
    N('die', 'Kellnerin', 'Kellnerinnen', 'garson (kadın)', 'kelnırin', ['Die {Kellnerin} bringt den Kaffee.', 'Kadın garson kahveyi getiriyor.']),
    N('die', 'Studentin', 'Studentinnen', 'üniversite öğrencisi (kadın)', 'ştudentin', ['Lisa ist {Studentin} in Köln.', 'Lisa Köln’de üniversite öğrencisi.']),
    N('die', 'Schülerin', 'Schülerinnen', 'öğrenci (kız)', 'şüülırin', ['Die {Schülerin} lernt Deutsch.', 'Kız öğrenci Almanca öğreniyor.']),
    N('die', 'Rentnerin', 'Rentnerinnen', 'emekli (kadın)', 'rentnırin', ['Frau Weber ist {Rentnerin}.', 'Bayan Weber emekli.']),
  ],
  notes: [
    {
      title: 'Kadın için: -in',
      text: ['Meslek adının sonuna **-in** eklenince kelime kadın için kullanılır. Artikel her zaman **die** olur.', 'Çoğulu **-innen** ile biter: die Lehrerinnen.'],
      examples: [
        { de: 'der Lehrer – die Lehrer{in}', tr: 'öğretmen (erkek) – öğretmen (kadın)' },
        { de: 'der Koch – die Köch{in}', tr: 'aşçı (erkek) – aşçı (kadın)' },
      ],
      tip: 'Bazen ünlü harf de değişir: Koch → Köchin, Arzt → Ärztin.',
    },
  ],
});

/** Wortschatz-Lektionen je Kapitel-ID. */
export const A1_KELIME: Record<string, Lesson[]> = {
  'a1-1': [kisisel, tanisma],
  'a1-3': [kucuk1, kucuk2],
  'a1-4': [aile, ev, esya, evNasil],
  'a1-5': [kahvalti, meyve, yemek, icecek, restoran, dukkan],
  'a1-6': [hava, mevsim, zarf],
  'a1-7': [bos, gunluk, insan, doga],
  'a1-8': [sehir, yol, yolculuk, koymak, iletisim, yer],
  'a1-9': [saglik],
  'a1-10': [giyim, renk],
  'a1-11': [kurs, sifat1, sifat2, sifat3],
  'a1-12': [meslek, meslekIn],
};
