// A2 – Wortschatz-Lektionen („Kelime hazinesi“), je Kapitel am Ende angehängt.
// Ziel: der A2-Wortschatz der Goethe/telc-Wortlisten (zusammen mit A1 rund 1 500 Wörter).
// Ab A2 zeigen die Verbtabellen auch das Perfekt.
import type { Lesson } from '../../types';
import { A, D, N, P, V, vocab } from '../../vocab';

// ================================================================ Kapitel 1: Geçmişi anlatmak
const gecmis = vocab({
  id: 'a2-k-gecmis',
  after: 'a2-war-hatte',
  title: 'Geçmişte olanlar',
  about: 'olmak, yaşamak, nihayet, ilk kez, hiç gibi geçmişi anlatan kelimeler',
  words: [
    V('passieren', 'passiert', 'ist passiert', 'olmak, meydana gelmek', 'pasiirın', ['Gestern ist ein Unfall {passiert}.', 'Dün bir kaza oldu.']),
    V('erleben', 'erlebt', 'hat erlebt', 'yaşamak (bir olayı)', 'erleebın', ['Im Urlaub haben wir viel {erlebt}.', 'Tatilde çok şey yaşadık.']),
    V('sterben', 'stirbt', 'ist gestorben', 'ölmek', 'şterbın', ['Mein Opa ist 2019 {gestorben}.', 'Dedem 2019’da öldü.']),
    N('das', 'Erlebnis', 'Erlebnisse', 'yaşanan olay, deneyim', 'erleepnis', ['Die Reise war ein tolles {Erlebnis}.', 'Yolculuk harika bir deneyimdi.']),
    N('das', 'Abenteuer', 'Abenteuer', 'macera', 'aabıntoyır', ['Die Kinder lieben {Abenteuer}.', 'Çocuklar macerayı sever.']),
    D('neulich', 'geçenlerde', 'noylih', ['Ich war {neulich} beim Arzt.', 'Geçenlerde doktordaydım.']),
    D('vorbei', 'geçti, bitti', 'forbay', ['Der Sommer ist {vorbei}.', 'Yaz bitti.']),
    D('endlich', 'nihayet', 'entlih', ['Der Bus ist {endlich} da!', 'Otobüs nihayet geldi!']),
    D('schließlich', 'en sonunda', 'şliislih', ['Er hat lange gesprochen und ist {schließlich} nach Hause gegangen.', 'Uzun uzun konuştu ve en sonunda eve gitti.']),
    P('zum ersten Mal', 'ilk kez', 'tsum eerstın maal', ['Ich bin {zum ersten Mal} in Berlin.', 'İlk kez Berlin’deyim.']),
    P('noch nie', 'hiç (… -medi)', 'noh nii', ['Ich war {noch nie} in Hamburg.', 'Hiç Hamburg’da bulunmadım.']),
    V('sich erinnern', 'erinnert sich', 'hat sich erinnert', 'hatırlamak', 'zih erinırn', ['Ich {erinnere} mich an den Urlaub.', 'Tatili hatırlıyorum.']),
  ],
});

const aile2 = vocab({
  id: 'a2-k-aile',
  title: 'Akrabalar ve evlilik',
  about: 'kayınvalide, yeğen, akraba, evlilik ve boşanma',
  cat: 'aile',
  known: ['unsere'],
  words: [
    N('die', 'Schwiegermutter', 'Schwiegermütter', 'kayınvalide', 'şviigırmutır', ['Meine {Schwiegermutter} wohnt in Bursa.', 'Kayınvalidem Bursa’da oturuyor.']),
    N('der', 'Schwiegervater', 'Schwiegerväter', 'kayınpeder', 'şviigırfaatır', ['Mein {Schwiegervater} ist Rentner.', 'Kayınpederim emekli.']),
    N('der', 'Schwager', 'Schwäger', 'enişte, kayınbirader, bacanak', 'şvaagır', ['Mein {Schwager} wohnt in Bremen.', 'Eniştem Bremen’de oturuyor.']),
    N('die', 'Schwägerin', 'Schwägerinnen', 'yenge, görümce, baldız', 'şveegırin', ['Meine {Schwägerin} ist sehr nett.', 'Yengem çok iyi biri.']),
    N('der', 'Neffe', 'Neffen', 'erkek yeğen', 'nefe', ['Mein {Neffe} geht in die Schule.', 'Yeğenim okula gidiyor.']),
    N('die', 'Nichte', 'Nichten', 'kız yeğen', 'nihte', ['Meine {Nichte} hat heute Geburtstag.', 'Kız yeğenimin bugün doğum günü.']),
    N('der', 'Verwandte', 'Verwandten', 'akraba', 'fervante', ['Am Wochenende besuchen wir unsere {Verwandten}.', 'Hafta sonu akrabalarımızı ziyaret ediyoruz.']),
    N('das', 'Ehepaar', 'Ehepaare', 'evli çift', 'eeepaar', ['Das {Ehepaar} wohnt neben uns.', 'Evli çift yanımızda oturuyor.']),
    N('die', 'Ehe', 'Ehen', 'evlilik', 'eee', ['Ihre {Ehe} ist sehr glücklich.', 'Evlilikleri çok mutlu.']),
    N('die', 'Scheidung', 'Scheidungen', 'boşanma', 'şaydung', ['Nach der {Scheidung} wohnt sie allein.', 'Boşanmadan sonra yalnız yaşıyor.']),
    N('die', 'Witwe', 'Witwen', 'dul kadın', 'vitve', ['Meine Oma ist {Witwe}.', 'Anneannem dul.']),
    A('verlobt', 'nişanlı', 'ferloopt', ['Meine Tochter ist {verlobt}.', 'Kızım nişanlı.']),
  ],
});

const hayat = vocab({
  id: 'a2-k-hayat',
  title: 'Hayatın evreleri',
  about: 'doğum, çocukluk, gençlik, büyümek ve yetiştirmek',
  words: [
    N('die', 'Geburt', 'Geburten', 'doğum', 'geburt', ['Die {Geburt} war im Krankenhaus.', 'Doğum hastanede oldu.']),
    N('die', 'Kindheit', '-', 'çocukluk', 'kinthayt', ['Meine {Kindheit} war schön.', 'Çocukluğum güzeldi.']),
    N('die', 'Jugend', '-', 'gençlik', 'yuugınt', ['In der {Jugend} war ich oft in Izmir.', 'Gençliğimde sık sık İzmir’deydim.']),
    V('aufwachsen', 'wächst auf', 'ist aufgewachsen', 'büyümek, yetişmek', 'aufvaksın', ['Ich bin in Ankara {aufgewachsen}.', 'Ankara’da büyüdüm.']),
    V('erziehen', 'erzieht', 'hat erzogen', 'yetiştirmek (çocuk)', 'ertsiiın', ['Sie {erzieht} drei Kinder allein.', 'Üç çocuğu tek başına yetiştiriyor.']),
    N('der', 'Zwilling', 'Zwillinge', 'ikiz', 'tsviling', ['Anna und Lisa sind {Zwillinge}.', 'Anna ile Lisa ikiz.']),
    N('das', 'Einzelkind', 'Einzelkinder', 'tek çocuk (kardeşi olmayan)', 'ayntsılkint', ['Ich habe keine Geschwister. Ich bin {Einzelkind}.', 'Kardeşim yok. Tek çocuğum.']),
    N('der', 'Witwer', 'Witwer', 'dul erkek', 'vitvır', ['Mein Opa ist {Witwer}.', 'Dedem dul.']),
    N('die', 'Geschichte', 'Geschichten', 'hikâye; tarih', 'geşihte', ['Die {Geschichte} ist sehr schön.', 'Hikâye çok güzel.']),
  ],
});

// ================================================================ Kapitel 2: Ayrılabilen ve dönüşlü fiiller
const donuslu = vocab({
  id: 'a2-k-donuslu',
  title: 'Dönüşlü fiiller',
  about: 'saç taramak, tıraş olmak, sıkılmak, dinlenmek gibi “sich” ile kullanılan fiiller',
  known: ['jeden'],
  words: [
    V('sich kämmen', 'kämmt sich', 'hat sich gekämmt', 'saçını taramak', 'zih kemın', ['Das Mädchen {kämmt} sich.', 'Kız saçını tarıyor.']),
    V('sich schminken', 'schminkt sich', 'hat sich geschminkt', 'makyaj yapmak', 'zih şminkın', ['Meine Tochter {schminkt} sich.', 'Kızım makyaj yapıyor.']),
    V('sich rasieren', 'rasiert sich', 'hat sich rasiert', 'tıraş olmak', 'zih raziirın', ['Mein Mann {rasiert} sich jeden Morgen.', 'Kocam her sabah tıraş olur.']),
    V('sich verabreden', 'verabredet sich', 'hat sich verabredet', 'buluşmak için sözleşmek', 'zih ferapreedın', ['Ich {verabrede} mich mit Anna.', 'Anna ile buluşmak için sözleşiyorum.']),
    V('sich vorstellen', 'stellt sich vor', 'hat sich vorgestellt', 'kendini tanıtmak', 'zih foorştelın', ['Darf ich mich {vorstellen}?', 'Kendimi tanıtabilir miyim?']),
    V('sich entschuldigen', 'entschuldigt sich', 'hat sich entschuldigt', 'özür dilemek', 'zih entşuldigın', ['Er {entschuldigt} sich.', 'O özür diliyor.']),
    V('sich langweilen', 'langweilt sich', 'hat sich gelangweilt', 'sıkılmak', 'zih langvaylın', ['Die Kinder {langweilen} sich.', 'Çocuklar sıkılıyor.']),
    V('sich unterhalten', 'unterhält sich', 'hat sich unterhalten', 'sohbet etmek', 'zih untırhaltın', ['Wir {unterhalten} uns gern.', 'Sohbet etmeyi severiz.']),
    V('sich erholen', 'erholt sich', 'hat sich erholt', 'dinlenmek, kendine gelmek', 'zih erhoolın', ['Im Urlaub {erhole} ich mich.', 'Tatilde dinlenirim.']),
    V('sich kümmern', 'kümmert sich', 'hat sich gekümmert', 'bakmak, ilgilenmek (birine)', 'zih kümırn', ['Ich {kümmere} mich um meine Mutter.', 'Anneme bakıyorum.']),
    V('sich verlieben', 'verliebt sich', 'hat sich verliebt', 'âşık olmak', 'zih ferliibın', ['Tom hat sich in Lisa {verliebt}.', 'Tom, Lisa’ya âşık oldu.']),
  ],
});

const ayrilan1 = vocab({
  id: 'a2-k-ayrilan1',
  title: 'Ayrılabilen fiiller (1)',
  about: 'açmak, kapatmak, kilitlemek, dinlemek, hazırlamak',
  words: [
    V('einschalten', 'schaltet ein', 'hat eingeschaltet', 'açmak (cihaz)', 'aynşaltın', ['Ich schalte den Fernseher {ein}.', 'Televizyonu açıyorum.']),
    V('ausschalten', 'schaltet aus', 'hat ausgeschaltet', 'kapatmak (cihaz)', 'ausşaltın', ['Bitte schalten Sie das Handy {aus}.', 'Lütfen cep telefonunu kapatın.']),
    V('abschließen', 'schließt ab', 'hat abgeschlossen', 'kilitlemek', 'apşliisın', ['Ich schließe die Tür {ab}.', 'Kapıyı kilitliyorum.']),
    V('aufpassen', 'passt auf', 'hat aufgepasst', 'dikkat etmek; göz kulak olmak', 'aufpasın', ['Die Oma passt auf die Kinder {auf}.', 'Büyükanne çocuklara göz kulak oluyor.']),
    V('zuhören', 'hört zu', 'hat zugehört', 'dinlemek (birini)', 'tsuuhöörın', ['Bitte hören Sie gut {zu}!', 'Lütfen iyi dinleyin!']),
    V('mitmachen', 'macht mit', 'hat mitgemacht', 'katılmak', 'mitmahın', ['Machst du beim Kurs {mit}?', 'Kursa katılıyor musun?']),
    V('vorbereiten', 'bereitet vor', 'hat vorbereitet', 'hazırlamak', 'foorberaytın', ['Ich bereite das Essen {vor}.', 'Yemeği hazırlıyorum.']),
    V('aufschreiben', 'schreibt auf', 'hat aufgeschrieben', 'not etmek', 'aufşraybın', ['Ich schreibe die Nummer {auf}.', 'Numarayı not ediyorum.']),
  ],
});

const ayrilan2 = vocab({
  id: 'a2-k-ayrilan2',
  title: 'Ayrılabilen fiiller (2)',
  about: 'dışarı çıkmak, uğramak, yola çıkmak, geri vermek, atmak',
  words: [
    V('ausgehen', 'geht aus', 'ist ausgegangen', 'dışarı çıkmak (eğlenmek için)', 'ausgeeın', ['Am Samstag gehen wir {aus}.', 'Cumartesi dışarı çıkıyoruz.']),
    V('weggehen', 'geht weg', 'ist weggegangen', 'gitmek, ayrılmak', 'vekgeeın', ['Ich gehe jetzt {weg}.', 'Şimdi gidiyorum.']),
    V('vorbeikommen', 'kommt vorbei', 'ist vorbeigekommen', 'uğramak', 'forbaykomın', ['Kommst du morgen {vorbei}?', 'Yarın uğrar mısın?']),
    V('losfahren', 'fährt los', 'ist losgefahren', 'yola çıkmak (araçla)', 'loosfaarın', ['Wir fahren um acht Uhr {los}.', 'Saat sekizde yola çıkıyoruz.']),
    V('weiterfahren', 'fährt weiter', 'ist weitergefahren', 'yola devam etmek', 'vaytırfaarın', ['Nach der Pause fahren wir {weiter}.', 'Moladan sonra yola devam ediyoruz.']),
    V('anhalten', 'hält an', 'hat angehalten', 'durmak, durdurmak (araç)', 'anhaltın', ['Der Bus hält hier {an}.', 'Otobüs burada duruyor.']),
    V('zurückgeben', 'gibt zurück', 'hat zurückgegeben', 'geri vermek', 'tsurükgeebın', ['Ich gebe dir das Buch morgen {zurück}.', 'Kitabı sana yarın geri veririm.']),
    V('wegwerfen', 'wirft weg', 'hat weggeworfen', 'atmak (çöpe)', 'vekverfın', ['Ich werfe die Flasche {weg}.', 'Şişeyi atıyorum.']),
    V('vorlesen', 'liest vor', 'hat vorgelesen', 'sesli okumak (birine)', 'foorleezın', ['Ich lese eine Geschichte {vor}.', 'Sesli bir hikâye okuyorum.']),
    V('nachschauen', 'schaut nach', 'hat nachgeschaut', 'bakmak, kontrol etmek', 'naahşauın', ['Ich schaue im Kalender {nach}.', 'Takvime bakıyorum.']),
    V('anmachen', 'macht an', 'hat angemacht', 'açmak (ışık vb.)', 'anmahın', ['Kannst du das Licht {anmachen}?', 'Işığı açabilir misin?']),
    V('ausmachen', 'macht aus', 'hat ausgemacht', 'kapatmak (ışık vb.)', 'ausmahın', ['Ich mache das Licht {aus}.', 'Işığı kapatıyorum.']),
  ],
});

const esya2 = vocab({
  id: 'a2-k-esya',
  title: 'Kişisel eşyalar',
  about: 'takı, çanta, şampuan, diş fırçası, tarak, mendil',
  cat: 'esya',
  known: ['neue'],
  words: [
    N('der', 'Schmuck', '-', 'takı, mücevher', 'şmuk', ['Meine Tochter trägt gern {Schmuck}.', 'Kızım takı takmayı sever.']),
    N('der', 'Ring', 'Ringe', 'yüzük', 'ring', ['Der {Ring} ist sehr schön.', 'Yüzük çok güzel.']),
    N('die', 'Kette', 'Ketten', 'kolye, zincir', 'kete', ['Ich trage eine {Kette}.', 'Bir kolye takıyorum.']),
    N('der', 'Ohrring', 'Ohrringe', 'küpe', 'oorring', ['Wo sind meine {Ohrringe}?', 'Küpelerim nerede?']),
    N('die', 'Handtasche', 'Handtaschen', 'el çantası', 'hanttaşe', ['Mein Handy ist in der {Handtasche}.', 'Cep telefonum el çantamda.']),
    N('die', 'Sonnencreme', 'Sonnencremes', 'güneş kremi', 'zonınkreem', ['Im Sommer brauche ich {Sonnencreme}.', 'Yazın güneş kremine ihtiyacım var.']),
    N('das', 'Shampoo', 'Shampoos', 'şampuan', 'şampuu', ['Das {Shampoo} ist im Bad.', 'Şampuan banyoda.']),
    N('die', 'Zahnbürste', 'Zahnbürsten', 'diş fırçası', 'tsaanbürste', ['Ich brauche eine neue {Zahnbürste}.', 'Yeni bir diş fırçasına ihtiyacım var.'], { em: '🪥' }),
    N('die', 'Zahnpasta', 'Zahnpasten', 'diş macunu', 'tsaanpasta', ['Die {Zahnpasta} ist leer.', 'Diş macunu bitti.']),
    N('der', 'Kamm', 'Kämme', 'tarak', 'kam', ['Wo ist mein {Kamm}?', 'Tarağım nerede?']),
    N('das', 'Taschentuch', 'Taschentücher', 'mendil', 'taşıntuuh', ['Hast du ein {Taschentuch}?', 'Mendilin var mı?']),
  ],
});

// ================================================================ Kapitel 3: Akkusativ ve Dativ
const dativ = vocab({
  id: 'a2-k-dativ',
  after: 'a2-dativ',
  title: 'Kime? Fiiller',
  about: 'üzgün olmak, tavsiye etmek, dilemek, yasaklamak, ikram etmek',
  words: [
    V('leidtun', 'tut leid', 'hat leidgetan', 'üzgün olmak (bir şey için)', 'laittuun', ['Es tut mir {leid}.', 'Üzgünüm.']),
    V('wehtun', 'tut weh', 'hat wehgetan', 'acımak, ağrımak', 'veetuun', ['Mein Rücken tut {weh}.', 'Sırtım ağrıyor.']),
    V('raten', 'rät', 'hat geraten', 'tavsiye etmek; tahmin etmek', 'raatın', ['Der Arzt {rät} mir, mehr zu schlafen.', 'Doktor bana daha çok uyumamı tavsiye ediyor.']),
    V('folgen', 'folgt', 'ist gefolgt', 'takip etmek', 'folgın', ['Bitte {folgen} Sie mir!', 'Lütfen beni takip edin!']),
    V('begegnen', 'begegnet', 'ist begegnet', 'rastlamak, karşılaşmak', 'begeegnın', ['Ich bin gestern meiner Lehrerin {begegnet}.', 'Dün öğretmenime rastladım.']),
    V('wünschen', 'wünscht', 'hat gewünscht', 'dilemek', 'vünşın', ['Ich {wünsche} dir alles Gute!', 'Sana her şeyin en iyisini dilerim!']),
    V('verbieten', 'verbietet', 'hat verboten', 'yasaklamak', 'ferbiitın', ['Der Arzt {verbietet} mir das Rauchen.', 'Doktor bana sigarayı yasaklıyor.']),
    V('anbieten', 'bietet an', 'hat angeboten', 'ikram etmek; teklif etmek', 'anbiitın', ['Darf ich Ihnen einen Tee {anbieten}?', 'Size bir çay ikram edebilir miyim?']),
  ],
  notes: [
    {
      title: 'Kime? → Dativ',
      text: ['Bu fiillerde kişi **Dativ** hâlindedir: **mir, dir, ihm, ihr, uns, Ihnen**.'],
      examples: [
        { de: 'Der Arzt rät {mir}, mehr zu schlafen.', tr: 'Doktor bana daha çok uyumamı tavsiye ediyor.' },
        { de: 'Ich wünsche {dir} alles Gute!', tr: 'Sana her şeyin en iyisini dilerim!' },
      ],
    },
  ],
});

const yiyecek2 = vocab({
  id: 'a2-k-yiyecek',
  title: 'Yiyecekler (2)',
  about: 'et çeşitleri, baharat, sebze ve meyveler',
  cat: 'yiyecek',
  words: [
    N('das', 'Schweinefleisch', '-', 'domuz eti', 'şvaynıflayş', ['Ich esse kein {Schweinefleisch}.', 'Domuz eti yemem.']),
    N('das', 'Lammfleisch', '-', 'kuzu eti', 'lamflayş', ['Heute gibt es {Lammfleisch} mit Reis.', 'Bugün pilavla kuzu eti var.']),
    N('das', 'Gewürz', 'Gewürze', 'baharat', 'gevürts', ['Ich koche gern mit {Gewürzen}.', 'Baharatla yemek yapmayı severim.']),
    N('der', 'Knoblauch', '-', 'sarımsak', 'knooplauh', ['Die Soße braucht {Knoblauch}.', 'Sosa sarımsak lazım.'], { em: '🧄', cat: 'sebze' }),
    N('der', 'Pilz', 'Pilze', 'mantar', 'pilts', ['Ich mache eine Suppe mit {Pilzen}.', 'Mantarlı çorba yapıyorum.'], { em: '🍄', cat: 'sebze' }),
    N('die', 'Bohne', 'Bohnen', 'fasulye', 'boone', ['Ich koche {Bohnen} mit Fleisch.', 'Etli fasulye pişiriyorum.'], { cat: 'sebze' }),
    N('die', 'Erbse', 'Erbsen', 'bezelye', 'erpse', ['Das Kind isst keine {Erbsen}.', 'Çocuk bezelye yemiyor.'], { cat: 'sebze' }),
    N('die', 'Kirsche', 'Kirschen', 'kiraz', 'kirşe', ['Die {Kirschen} sind süß.', 'Kirazlar tatlı.'], { em: '🍒', cat: 'meyve' }),
    N('der', 'Pfirsich', 'Pfirsiche', 'şeftali', 'pfirzih', ['Ein Kilo {Pfirsiche}, bitte.', 'Bir kilo şeftali, lütfen.'], { em: '🍑', cat: 'meyve' }),
    N('die', 'Melone', 'Melonen', 'kavun, karpuz', 'meloone', ['Im Sommer essen wir gern {Melone}.', 'Yazın kavun karpuz yemeyi severiz.'], { em: '🍉', cat: 'meyve' }),
    N('die', 'Ananas', 'Ananas', 'ananas', 'ananas', ['Die {Ananas} ist sehr süß.', 'Ananas çok tatlı.'], { em: '🍍', cat: 'meyve' }),
    N('die', 'Nuss', 'Nüsse', 'ceviz, fındık (kuruyemiş)', 'nus', ['Im Kuchen sind {Nüsse}.', 'Pastada kuruyemiş var.'], { em: '🥜' }),
  ],
});

const mutfak2 = vocab({
  id: 'a2-k-mutfak',
  title: 'Yemek yapmak',
  about: 'kızartmak, karıştırmak, soymak, malzeme, fırın',
  words: [
    V('braten', 'brät', 'hat gebraten', 'kızartmak', 'braatın', ['Ich {brate} das Fleisch in der Pfanne.', 'Eti tavada kızartıyorum.']),
    V('mischen', 'mischt', 'hat gemischt', 'karıştırmak', 'mişın', ['Ich {mische} Mehl und Zucker.', 'Unu ve şekeri karıştırıyorum.']),
    V('schälen', 'schält', 'hat geschält', 'soymak (kabuk)', 'şeelın', ['Ich {schäle} die Kartoffeln.', 'Patatesleri soyuyorum.']),
    V('probieren', 'probiert', 'hat probiert', 'tadına bakmak', 'probiirın', ['Möchtest du die Suppe {probieren}?', 'Çorbanın tadına bakmak ister misin?']),
    N('die', 'Zutat', 'Zutaten', 'malzeme (yemek)', 'tsuutaat', ['Welche {Zutaten} brauchen wir?', 'Hangi malzemelere ihtiyacımız var?']),
    N('der', 'Teelöffel', 'Teelöffel', 'çay kaşığı', 'teelöfıl', ['Ein {Teelöffel} Zucker, bitte.', 'Bir çay kaşığı şeker, lütfen.'], { cat: 'mutfak' }),
    N('das', 'Brett', 'Bretter', 'tahta, kesme tahtası', 'bret', ['Das Brot liegt auf dem {Brett}.', 'Ekmek tahtanın üstünde duruyor.'], { cat: 'mutfak' }),
    N('die', 'Mikrowelle', 'Mikrowellen', 'mikrodalga fırın', 'mikrovele', ['Ich mache das Essen in der {Mikrowelle} warm.', 'Yemeği mikrodalgada ısıtıyorum.'], { cat: 'mutfak' }),
    N('der', 'Backofen', 'Backöfen', 'fırın (mutfakta)', 'bakoofın', ['Der Kuchen ist im {Backofen}.', 'Pasta fırında.'], { cat: 'mutfak' }),
    A('roh', 'çiğ', 'roo', ['Das Fleisch ist noch {roh}.', 'Et hâlâ çiğ.']),
    A('vegetarisch', 'vejetaryen, etsiz', 'vegetaariş', ['Ich esse {vegetarisch}.', 'Vejetaryen beslenirim.']),
    N('das', 'Gericht', 'Gerichte', 'yemek (çeşidi)', 'geriht', ['Das {Gericht} ist aus der Türkei.', 'Bu yemek Türkiye’den.']),
  ],
});

const alisveris2 = vocab({
  id: 'a2-k-alisveris',
  title: 'Alışveriş (2)',
  about: 'indirim, iade, marka, kalite, vitrin, alışveriş listesi',
  known: ['große'],
  words: [
    N('der', 'Umtausch', '-', 'değişim (ürün)', 'umtauş', ['Für einen {Umtausch} brauchen Sie den Kassenbon.', 'Değişim için fişe ihtiyacınız var.']),
    N('der', 'Rabatt', 'Rabatte', 'indirim', 'rabat', ['Bekomme ich {Rabatt}?', 'İndirim alabilir miyim?']),
    N('das', 'Sonderangebot', 'Sonderangebote', 'özel indirim, kampanya', 'zondırangeboot', ['Der Kaffee ist im {Sonderangebot}.', 'Kahve kampanyada.']),
    N('die', 'Rückgabe', 'Rückgaben', 'iade', 'rükgaabe', ['Die {Rückgabe} ist an der Kasse.', 'İade kasada yapılıyor.']),
    N('die', 'Marke', 'Marken', 'marka', 'marke', ['Welche {Marke} ist das?', 'Bu hangi marka?']),
    N('die', 'Qualität', 'Qualitäten', 'kalite', 'kvalitet', ['Die {Qualität} ist sehr gut.', 'Kalite çok iyi.']),
    N('die', 'Auswahl', '-', 'seçenek, çeşit', 'ausvaal', ['Hier gibt es eine große {Auswahl}.', 'Burada çok çeşit var.']),
    N('das', 'Schaufenster', 'Schaufenster', 'vitrin', 'şaufenstır', ['Die Jacke im {Schaufenster} gefällt mir.', 'Vitrindeki ceket hoşuma gidiyor.']),
    N('der', 'Einkaufswagen', 'Einkaufswagen', 'alışveriş arabası', 'aynkaufsvaagın', ['Ich brauche einen {Einkaufswagen}.', 'Bir alışveriş arabasına ihtiyacım var.']),
    N('der', 'Korb', 'Körbe', 'sepet', 'korp', ['Das Obst ist im {Korb}.', 'Meyveler sepette.']),
    N('die', 'Einkaufsliste', 'Einkaufslisten', 'alışveriş listesi', 'aynkaufsliste', ['Ich schreibe eine {Einkaufsliste}.', 'Alışveriş listesi yazıyorum.']),
    N('die', 'Quittung', 'Quittungen', 'makbuz, fiş', 'kvitung', ['Kann ich eine {Quittung} bekommen?', 'Makbuz alabilir miyim?']),
  ],
});

// ================================================================ Kapitel 4: Edatlar (unterwegs)
const yolculuk = vocab({
  id: 'a2-k-yolculuk',
  title: 'Tren ve uçak',
  about: 'bilet, otomat, anons, gidiş, dönüş, uçuş, kalkış',
  words: [
    N('der', 'Fahrschein', 'Fahrscheine', 'bilet (otobüs, tren)', 'faarşayn', ['Den {Fahrschein} kaufen Sie am Automaten.', 'Bileti otomattan alırsınız.']),
    N('der', 'Automat', 'Automaten', 'otomat', 'automaat', ['Der {Automat} ist kaputt.', 'Otomat bozuk.']),
    N('die', 'Durchsage', 'Durchsagen', 'anons', 'durhzaage', ['Hast du die {Durchsage} gehört?', 'Anonsu duydun mu?']),
    N('die', 'Hinfahrt', 'Hinfahrten', 'gidiş (yolculuğu)', 'hinfaart', ['Die {Hinfahrt} dauert drei Stunden.', 'Gidiş üç saat sürüyor.']),
    N('die', 'Rückfahrt', 'Rückfahrten', 'dönüş (yolculuğu)', 'rükfaart', ['Die {Rückfahrt} ist am Sonntag.', 'Dönüş pazar günü.']),
    N('die', 'Fahrt', 'Fahrten', 'yolculuk (araçla)', 'faart', ['Die {Fahrt} nach Berlin ist lang.', 'Berlin’e yolculuk uzun.']),
    N('der', 'Flug', 'Flüge', 'uçuş', 'fluuk', ['Der {Flug} nach Istanbul ist um 8 Uhr.', 'İstanbul uçuşu saat 8’de.']),
    V('starten', 'startet', 'ist gestartet', 'kalkmak (uçak); başlamak', 'ştartın', ['Das Flugzeug {startet} um 10 Uhr.', 'Uçak saat 10’da kalkıyor.']),
    N('der', 'Passagier', 'Passagiere', 'yolcu', 'pasajiir', ['Alle {Passagiere} steigen ein.', 'Bütün yolcular biniyor.']),
    N('das', 'Visum', 'Visa', 'vize', 'viizum', ['Brauche ich ein {Visum}?', 'Vizeye ihtiyacım var mı?']),
  ],
});

const trafik = vocab({
  id: 'a2-k-trafik',
  title: 'Trafikte',
  about: 'yaya, bisikletli, kaldırım, tabela, yol çalışması, benzin, giriş ve çıkış',
  words: [
    N('der', 'Fußgänger', 'Fußgänger', 'yaya', 'fuusgengır', ['Die {Fußgänger} warten an der Ampel.', 'Yayalar ışıkta bekliyor.'], { cat: 'kisi' }),
    N('der', 'Radfahrer', 'Radfahrer', 'bisikletli', 'raatfaarır', ['Der {Radfahrer} fährt sehr schnell.', 'Bisikletli çok hızlı gidiyor.'], { cat: 'kisi' }),
    N('die', 'Fußgängerzone', 'Fußgängerzonen', 'yaya bölgesi', 'fuusgengırtsoone', ['In der {Fußgängerzone} gibt es viele Cafés.', 'Yaya bölgesinde birçok kafe var.'], { cat: 'yer' }),
    N('der', 'Bürgersteig', 'Bürgersteige', 'kaldırım', 'bürgırştayk', ['Die Kinder gehen auf dem {Bürgersteig}.', 'Çocuklar kaldırımda yürüyor.'], { cat: 'yer' }),
    N('das', 'Schild', 'Schilder', 'tabela, levha', 'şilt', ['Was steht auf dem {Schild}?', 'Tabelada ne yazıyor?']),
    N('die', 'Baustelle', 'Baustellen', 'yol çalışması, inşaat alanı', 'bauştele', ['Hier ist eine {Baustelle}.', 'Burada yol çalışması var.'], { em: '🚧' }),
    N('die', 'Umleitung', 'Umleitungen', 'güzergâh değişikliği', 'umlaytung', ['Der Bus fährt eine {Umleitung}.', 'Otobüs başka bir yoldan gidiyor.']),
    V('tanken', 'tankt', 'hat getankt', 'yakıt almak', 'tankın', ['Ich muss noch {tanken}.', 'Daha benzin almam lazım.']),
    N('das', 'Benzin', '-', 'benzin', 'bentsiin', ['Das {Benzin} ist teuer.', 'Benzin pahalı.'], { em: '⛽' }),
    N('die', 'Panne', 'Pannen', 'arıza (araçta)', 'pane', ['Unser Auto hat eine {Panne}.', 'Arabamız arızalandı.']),
    N('der', 'Eingang', 'Eingänge', 'giriş', 'ayngang', ['Der {Eingang} ist links.', 'Giriş solda.']),
    N('der', 'Ausgang', 'Ausgänge', 'çıkış', 'ausgang', ['Wo ist der {Ausgang}?', 'Çıkış nerede?']),
  ],
});

// ================================================================ Kapitel 5: Cümleleri bağlamak
const baglac = vocab({
  id: 'a2-k-baglac',
  after: 'a2-weil',
  title: 'Cümleyi zenginleştiren kelimeler',
  about: 'yoksa, bu yüzden, özellikle, oldukça, hatta, umarım, örneğin',
  words: [
    D('sonst', 'yoksa', 'zonst', ['Wir müssen gehen, {sonst} verpassen wir den Bus.', 'Gitmemiz lazım, yoksa otobüsü kaçırırız.']),
    D('darum', 'bu yüzden', 'daarum', ['Ich bin krank, {darum} bleibe ich zu Hause.', 'Hastayım, bu yüzden evde kalıyorum.']),
    D('besonders', 'özellikle', 'bezondırs', ['Ich mag Obst, {besonders} Erdbeeren.', 'Meyveyi severim, özellikle çileği.']),
    D('ziemlich', 'oldukça', 'tsiimlih', ['Das ist {ziemlich} teuer.', 'Bu oldukça pahalı.']),
    D('sogar', 'hatta, bile', 'zogaar', ['Mein Opa hat {sogar} ein Handy.', 'Dedemin cep telefonu bile var.']),
    D('genug', 'yeterince', 'genuuk', ['Haben wir {genug} Brot?', 'Yeterince ekmeğimiz var mı?']),
    P('zu viel', 'fazla, çok fazla', 'tsu fiil', ['Du arbeitest {zu viel}.', 'Çok fazla çalışıyorsun.']),
    D('mindestens', 'en az', 'mindıstıns', ['Ich schlafe {mindestens} sieben Stunden.', 'En az yedi saat uyurum.']),
    D('hoffentlich', 'umarım', 'hofıntlih', ['Morgen regnet es {hoffentlich} nicht.', 'Umarım yarın yağmur yağmaz.']),
    D('übrigens', 'bu arada', 'üübrigıns', ['Ich habe {übrigens} morgen frei.', 'Bu arada, yarın izinliyim.']),
    P('zum Beispiel', 'örneğin (kısaca: z. B.)', 'tsum bayşpiil', ['Ich mag Sport, {zum Beispiel} Fußball.', 'Sporu severim, örneğin futbolu.'], { forms: ['z. B.'] }),
    D('einmal', 'bir kez', 'aynmaal', ['Ich war {einmal} in Berlin.', 'Bir kez Berlin’de bulundum.']),
  ],
});

const hava2 = vocab({
  id: 'a2-k-hava',
  title: 'Hava durumu (2)',
  about: 'fırtına, sıcaklık, sis, ıslak, bulutlu, üşümek',
  cat: 'hava',
  words: [
    N('das', 'Gewitter', 'Gewitter', 'gök gürültülü sağanak', 'gevitır', ['Heute Abend gibt es ein {Gewitter}.', 'Bu akşam gök gürültülü sağanak var.'], { em: '⛈️' }),
    N('die', 'Temperatur', 'Temperaturen', 'sıcaklık derecesi', 'temperatuur', ['Die {Temperatur} ist heute 25 Grad.', 'Bugün sıcaklık 25 derece.']),
    A('nass', 'ıslak', 'nas', ['Meine Jacke ist {nass}.', 'Ceketim ıslak.']),
    A('windig', 'rüzgârlı', 'vindih', ['Am Meer ist es oft {windig}.', 'Deniz kenarında hava sık sık rüzgârlıdır.']),
    A('bewölkt', 'bulutlu', 'bevölkt', ['Der Himmel ist {bewölkt}.', 'Gökyüzü bulutlu.']),
    N('der', 'Nebel', 'Nebel', 'sis', 'neebıl', ['Am Morgen gibt es {Nebel}.', 'Sabah sis var.'], { em: '🌫️' }),
    A('glatt', 'kaygan', 'glat', ['Im Winter ist die Straße {glatt}.', 'Kışın yol kaygandır.']),
    N('der', 'Sturm', 'Stürme', 'fırtına', 'şturm', ['Heute Nacht kommt ein {Sturm}.', 'Bu gece fırtına geliyor.']),
    N('die', 'Hitze', '-', 'sıcak (hava)', 'hitse', ['Ich mag die {Hitze} nicht.', 'Sıcağı sevmem.']),
    N('der', 'Wetterbericht', 'Wetterberichte', 'hava raporu', 'vetırberiht', ['Der {Wetterbericht} sagt Regen.', 'Hava raporu yağmur diyor.']),
    V('frieren', 'friert', 'hat gefroren', 'üşümek', 'friirın', ['Im Winter {friere} ich oft.', 'Kışın sık sık üşürüm.']),
  ],
});

const dunya = vocab({
  id: 'a2-k-dunya',
  title: 'Toprak ve gökyüzü',
  about: 'hava, toprak, kum, ay, yıldız, şimşek',
  cat: 'doga',
  words: [
    N('die', 'Luft', '-', 'hava (solunan)', 'luft', ['Die {Luft} im Wald ist frisch.', 'Ormandaki hava temiz.']),
    N('die', 'Erde', '-', 'toprak; dünya', 'eerde', ['Die {Erde} im Garten ist nass.', 'Bahçedeki toprak ıslak.']),
    N('der', 'Sand', '-', 'kum', 'zant', ['Die Kinder spielen im {Sand}.', 'Çocuklar kumda oynuyor.']),
    N('der', 'Mond', 'Monde', 'ay (gökyüzünde)', 'moont', ['Heute Nacht sehen wir den {Mond}.', 'Bu gece ayı görüyoruz.'], { em: '🌕' }),
    N('der', 'Stern', 'Sterne', 'yıldız', 'ştern', ['Am Himmel sind viele {Sterne}.', 'Gökyüzünde birçok yıldız var.'], { em: '⭐' }),
    N('die', 'Landschaft', 'Landschaften', 'manzara, doğa', 'lantşaft', ['Die {Landschaft} ist sehr schön.', 'Manzara çok güzel.']),
    N('der', 'Blitz', 'Blitze', 'şimşek', 'blits', ['Ich sehe einen {Blitz}.', 'Bir şimşek görüyorum.'], { em: '⚡' }),
    N('der', 'Donner', 'Donner', 'gök gürültüsü', 'donır', ['Der {Donner} ist laut.', 'Gök gürültüsü yüksek.']),
    V('landen', 'landet', 'ist gelandet', 'inmek (uçak)', 'landın', ['Das Flugzeug {landet} in Köln.', 'Uçak Köln’e iniyor.']),
    N('die', 'Landung', 'Landungen', 'iniş (uçak)', 'landung', ['Nach der {Landung} rufe ich dich an.', 'İnişten sonra seni ararım.']),
    A('trocken', 'kuru', 'trokın', ['Heute ist es warm und {trocken}.', 'Bugün hava sıcak ve kuru.']),
    N('die', 'Kälte', '-', 'soğuk (hava)', 'kelte', ['Im Winter mag ich die {Kälte} nicht.', 'Kışın soğuğu sevmem.']),
  ],
});

// ================================================================ Kapitel 6: Doktor ve sağlık
const doktor = vocab({
  id: 'a2-k-doktor',
  title: 'Doktorda (2)',
  about: 'göz doktoru, çocuk doktoru, muayene, ameliyat, iğne, yara',
  words: [
    N('die', 'Patientin', 'Patientinnen', 'hasta (kadın)', 'patsyentin', ['Die {Patientin} wartet im Wartezimmer.', 'Kadın hasta bekleme odasında bekliyor.'], { cat: 'kisi' }),
    N('der', 'Augenarzt', 'Augenärzte', 'göz doktoru', 'augınartst', ['Ich brauche einen Termin beim {Augenarzt}.', 'Göz doktorundan randevuya ihtiyacım var.'], { cat: 'meslek' }),
    N('der', 'Frauenarzt', 'Frauenärzte', 'kadın doktoru', 'frauınartst', ['Morgen gehe ich zum {Frauenarzt}.', 'Yarın kadın doktoruna gidiyorum.'], { cat: 'meslek' }),
    N('der', 'Kinderarzt', 'Kinderärzte', 'çocuk doktoru', 'kindırartst', ['Das Baby ist krank. Wir gehen zum {Kinderarzt}.', 'Bebek hasta. Çocuk doktoruna gidiyoruz.'], { cat: 'meslek' }),
    V('untersuchen', 'untersucht', 'hat untersucht', 'muayene etmek', 'untırzuuhın', ['Der Arzt {untersucht} das Kind.', 'Doktor çocuğu muayene ediyor.']),
    N('die', 'Operation', 'Operationen', 'ameliyat', 'operatsyoon', ['Nach der {Operation} bleibe ich im Krankenhaus.', 'Ameliyattan sonra hastanede kalıyorum.']),
    N('die', 'Spritze', 'Spritzen', 'iğne', 'şpritse', ['Das Kind bekommt eine {Spritze}.', 'Çocuğa iğne yapılıyor.'], { em: '💉' }),
    N('die', 'Verletzung', 'Verletzungen', 'yaralanma', 'ferletsung', ['Die {Verletzung} ist klein.', 'Yaralanma küçük.']),
    N('die', 'Wunde', 'Wunden', 'yara', 'vunde', ['Die {Wunde} tut weh.', 'Yara acıyor.']),
    V('sich verletzen', 'verletzt sich', 'hat sich verletzt', 'yaralanmak', 'zih ferletsın', ['Ich habe mich am Finger {verletzt}.', 'Parmağımı yaraladım.']),
    V('bluten', 'blutet', 'hat geblutet', 'kanamak', 'bluutın', ['Die Wunde {blutet}.', 'Yara kanıyor.']),
    V('krankschreiben', 'schreibt krank', 'hat krankgeschrieben', 'rapor vermek (hastalık)', 'krankşraybın', ['Der Arzt hat mich drei Tage {krankgeschrieben}.', 'Doktor bana üç gün rapor verdi.']),
  ],
});

const saglikli = vocab({
  id: 'a2-k-saglikli',
  title: 'Sağlıklı yaşam',
  about: 'kilo, diyet, formda olmak, öksürmek, terlemek',
  words: [
    N('das', 'Gewicht', 'Gewichte', 'kilo, ağırlık', 'geviht', ['Mein {Gewicht} ist 70 Kilo.', 'Kilom 70.']),
    N('die', 'Diät', 'Diäten', 'diyet', 'diyeet', ['Ich mache eine {Diät}.', 'Diyet yapıyorum.']),
    V('abnehmen', 'nimmt ab', 'hat abgenommen', 'kilo vermek', 'apneemın', ['Ich möchte fünf Kilo {abnehmen}.', 'Beş kilo vermek istiyorum.']),
    A('fit', 'formda, zinde', 'fit', ['Mit Sport bleibe ich {fit}.', 'Sporla formda kalıyorum.']),
    A('ungesund', 'sağlığa zararlı', 'ungezunt', ['Rauchen ist {ungesund}.', 'Sigara içmek sağlığa zararlı.']),
    A('schwanger', 'hamile', 'şvangır', ['Meine Tochter ist {schwanger}.', 'Kızım hamile.']),
    V('husten', 'hustet', 'hat gehustet', 'öksürmek', 'huustın', ['Das Kind {hustet} viel.', 'Çocuk çok öksürüyor.'], { id: 'husten-v' }),
    V('niesen', 'niest', 'hat geniest', 'hapşırmak', 'niizın', ['Ich muss oft {niesen}.', 'Sık sık hapşırmam gerekiyor.']),
    V('schwitzen', 'schwitzt', 'hat geschwitzt', 'terlemek', 'şvitsın', ['Beim Sport {schwitze} ich viel.', 'Spor yaparken çok terlerim.']),
    N('die', 'Kontaktlinse', 'Kontaktlinsen', 'kontakt lens', 'kontaktlinze', ['Ich trage {Kontaktlinsen}.', 'Kontakt lens takıyorum.']),
    N('die', 'Gesundheit', '-', 'sağlık', 'gezunthayt', ['Sport ist gut für die {Gesundheit}.', 'Spor sağlık için iyidir.']),
  ],
});

// ================================================================ Kapitel 7: Resmî işler ve banka
const amt = vocab({
  id: 'a2-k-amt',
  title: 'Resmî dairede',
  about: 'gişe, memur, harç, belge, fotokopi, mühür, kayıt',
  words: [
    N('das', 'Amt', 'Ämter', 'resmî daire', 'amt', ['Ich muss zum {Amt}.', 'Resmî daireye gitmem lazım.'], { cat: 'yer' }),
    N('der', 'Schalter', 'Schalter', 'gişe', 'şaltır', ['Bitte gehen Sie zu {Schalter} 3.', 'Lütfen 3 numaralı gişeye gidin.']),
    N('der', 'Beamte', 'Beamten', 'memur', 'beamte', ['Der {Beamte} hilft mir.', 'Memur bana yardım ediyor.'], { cat: 'meslek' }),
    N('die', 'Beamtin', 'Beamtinnen', 'memur (kadın)', 'beamtin', ['Die {Beamtin} gibt mir ein Formular.', 'Kadın memur bana bir form veriyor.'], { cat: 'meslek' }),
    N('die', 'Gebühr', 'Gebühren', 'harç, ücret', 'gebüür', ['Die {Gebühr} kostet 30 Euro.', 'Harç 30 euro tutuyor.']),
    N('das', 'Dokument', 'Dokumente', 'belge', 'dokument', ['Bitte bringen Sie alle {Dokumente} mit.', 'Lütfen bütün belgeleri yanınızda getirin.']),
    N('die', 'Kopie', 'Kopien', 'fotokopi, kopya', 'kopii', ['Ich brauche eine {Kopie} von Ihrem Pass.', 'Pasaportunuzun bir fotokopisine ihtiyacım var.']),
    V('kopieren', 'kopiert', 'hat kopiert', 'fotokopi çekmek', 'kopiirın', ['Können Sie das bitte {kopieren}?', 'Bunun fotokopisini çekebilir misiniz?']),
    N('der', 'Stempel', 'Stempel', 'mühür, damga', 'ştempıl', ['Hier fehlt noch ein {Stempel}.', 'Burada hâlâ bir mühür eksik.']),
    V('anmelden', 'meldet an', 'hat angemeldet', 'kaydettirmek', 'anmeldın', ['Ich melde mein Kind in der Schule {an}.', 'Çocuğumu okula kaydettiriyorum.']),
    V('abmelden', 'meldet ab', 'hat abgemeldet', 'kaydını sildirmek', 'apmeldın', ['Ich ziehe nach Berlin. Ich melde mich in Köln {ab}.', 'Berlin’e taşınıyorum. Köln’deki kaydımı sildiriyorum.']),
    N('der', 'Wohnsitz', 'Wohnsitze', 'ikamet yeri', 'voonzits', ['Mein {Wohnsitz} ist in Köln.', 'İkamet yerim Köln.']),
  ],
});

const banka = vocab({
  id: 'a2-k-banka',
  title: 'Bankada',
  about: 'para yatırmak, hesap numarası, şifre, cüzdan, bozuk para',
  words: [
    V('einzahlen', 'zahlt ein', 'hat eingezahlt', '(bankaya) para yatırmak', 'ayntsaalın', ['Ich zahle 100 Euro auf mein Konto {ein}.', 'Hesabıma 100 euro yatırıyorum.']),
    V('wechseln', 'wechselt', 'hat gewechselt', 'bozdurmak; değiştirmek', 'veksıln', ['Ich möchte Geld {wechseln}.', 'Para bozdurmak istiyorum.']),
    N('die', 'Kontonummer', 'Kontonummern', 'hesap numarası', 'kontonumır', ['Wie ist Ihre {Kontonummer}?', 'Hesap numaranız nedir?']),
    N('die', 'PIN', 'PINs', 'şifre (kart)', 'pin', ['Geben Sie bitte Ihre {PIN} ein.', 'Lütfen şifrenizi girin.']),
    N('die', 'Bankkarte', 'Bankkarten', 'banka kartı', 'bankkarte', ['Ich bezahle mit der {Bankkarte}.', 'Banka kartıyla ödüyorum.']),
    N('das', 'Portemonnaie', 'Portemonnaies', 'cüzdan', 'portmonee', ['Mein {Portemonnaie} ist leer.', 'Cüzdanım boş.']),
    N('die', 'Münze', 'Münzen', 'madeni para', 'müntse', ['Ich habe nur {Münzen}.', 'Sadece bozuk param var.'], { em: '🪙' }),
    N('der', 'Schein', 'Scheine', 'banknot, kâğıt para', 'şayn', ['Können Sie den {Schein} wechseln?', 'Bu banknotu bozabilir misiniz?']),
    V('drücken', 'drückt', 'hat gedrückt', 'basmak, itmek', 'drükın', ['{Drücken} Sie hier, bitte.', 'Lütfen buraya basın.']),
  ],
  notes: [
    {
      title: 'Kapılardaki yazılar',
      text: ['`ziehen` kelimesini daha önce öğrendin. Almanya’da kapılarda (bankada da) sık sık bu iki kelimeyi görürsün: **Ziehen** = Çekiniz, **Drücken** = İtiniz.'],
      examples: [
        { de: '{Ziehen}', tr: 'Çekiniz' },
        { de: '{Drücken}', tr: 'İtiniz' },
      ],
    },
  ],
});

// ================================================================ Kapitel 8: İş hayatı
const isyeri = vocab({
  id: 'a2-k-isyeri',
  title: 'İş yerinde',
  about: 'bölüm, müdür, ekip, staj, depo, toplantı',
  known: ['welcher', 'neuen'],
  words: [
    N('die', 'Abteilung', 'Abteilungen', 'bölüm, departman', 'aptaylung', ['In welcher {Abteilung} arbeiten Sie?', 'Hangi bölümde çalışıyorsunuz?']),
    N('der', 'Leiter', 'Leiter', 'müdür, yönetici', 'laytır', ['Der {Leiter} heißt Herr Weber.', 'Müdürün adı Bay Weber.'], { cat: 'meslek' }),
    N('das', 'Team', 'Teams', 'ekip', 'tiim', ['Wir arbeiten im {Team}.', 'Ekip olarak çalışıyoruz.']),
    N('das', 'Praktikum', 'Praktika', 'staj', 'praktikum', ['Mein Sohn macht ein {Praktikum}.', 'Oğlum staj yapıyor.']),
    N('das', 'Lager', 'Lager', 'depo', 'laagır', ['Ich arbeite im {Lager}.', 'Depoda çalışıyorum.'], { cat: 'yer' }),
    N('der', 'Betrieb', 'Betriebe', 'işletme', 'betriip', ['Der {Betrieb} ist sehr groß.', 'İşletme çok büyük.']),
    N('der', 'Arbeitnehmer', 'Arbeitnehmer', 'çalışan, işçi', 'arbaytneemır', ['Die {Arbeitnehmer} haben 30 Tage Urlaub.', 'Çalışanların 30 gün izni var.'], { cat: 'kisi' }),
    A('angestellt', 'maaşlı çalışan, kadrolu', 'angeştelt', ['Ich bin bei einer Firma {angestellt}.', 'Bir firmada maaşlı çalışıyorum.']),
    N('der', 'Auftrag', 'Aufträge', 'sipariş; görev', 'auftraak', ['Wir haben einen neuen {Auftrag}.', 'Yeni bir siparişimiz var.']),
    V('organisieren', 'organisiert', 'hat organisiert', 'düzenlemek, organize etmek', 'organiziirın', ['Wer {organisiert} die Party?', 'Partiyi kim düzenliyor?']),
    N('die', 'Sitzung', 'Sitzungen', 'toplantı', 'zitsung', ['Die {Sitzung} beginnt um zehn Uhr.', 'Toplantı saat onda başlıyor.']),
    N('die', 'Ausbildung', 'Ausbildungen', 'meslek eğitimi', 'ausbildung', ['Mein Sohn macht eine {Ausbildung} als Koch.', 'Oğlum aşçılık eğitimi alıyor.']),
  ],
});

const okul = vocab({
  id: 'a2-k-okul',
  title: 'Okul ve eğitim',
  about: 'ilkokul, lise, üniversite, not, sınav, sınavı geçmek',
  cat: 'okul',
  words: [
    N('die', 'Grundschule', 'Grundschulen', 'ilkokul', 'gruntşuule', ['Meine Tochter geht in die {Grundschule}.', 'Kızım ilkokula gidiyor.']),
    N('das', 'Gymnasium', 'Gymnasien', 'lise (üniversiteye hazırlayan)', 'gümnaazyum', ['Mein Sohn ist auf dem {Gymnasium}.', 'Oğlum lisede okuyor.']),
    N('die', 'Realschule', 'Realschulen', 'Realschule (orta dereceli okul)', 'reaalşuule', ['Nach der Grundschule geht Ali auf die {Realschule}.', 'İlkokuldan sonra Ali Realschule’ye gidiyor.']),
    N('das', 'Abitur', '-', 'lise bitirme sınavı (Abitur)', 'abituur', ['Meine Tochter macht das {Abitur}.', 'Kızım lise bitirme sınavına giriyor.']),
    N('das', 'Studium', 'Studien', 'üniversite öğrenimi', 'ştuudyum', ['Nach dem {Studium} möchte er als Arzt arbeiten.', 'Üniversiteden sonra doktor olarak çalışmak istiyor.']),
    V('studieren', 'studiert', 'hat studiert', 'üniversitede okumak', 'ştudiirın', ['Mein Sohn {studiert} in Köln.', 'Oğlum Köln’de üniversite okuyor.']),
    N('die', 'Note', 'Noten', 'not (okul)', 'noote', ['Die {Note} ist sehr gut.', 'Not çok iyi.']),
    V('bestehen', 'besteht', 'hat bestanden', 'geçmek (sınavı)', 'beşteeın', ['Ich habe die Prüfung {bestanden}!', 'Sınavı geçtim!']),
    N('die', 'Prüfung', 'Prüfungen', 'sınav', 'prüüfung', ['Morgen habe ich eine {Prüfung}.', 'Yarın bir sınavım var.']),
    N('die', 'Volkshochschule', 'Volkshochschulen', 'halk eğitim merkezi (VHS)', 'folkshoohşuule', ['Ich lerne Deutsch an der {Volkshochschule}.', 'Halk eğitim merkezinde Almanca öğreniyorum.']),
    N('das', 'Fach', 'Fächer', 'ders (okul dersi)', 'fah', ['Welches {Fach} magst du?', 'Hangi dersi seviyorsun?']),
  ],
});

// ================================================================ Kapitel 9: Ev ve kira
const apartman = vocab({
  id: 'a2-k-apartman',
  title: 'Apartmanda',
  about: 'kat, avlu, çatı, zil, posta kutusu, taşınma, tadilat',
  known: ['zweiten'],
  words: [
    N('die', 'Etage', 'Etagen', 'kat', 'etaaje', ['Wir wohnen in der zweiten {Etage}.', 'İkinci katta oturuyoruz.']),
    N('der', 'Hof', 'Höfe', 'avlu', 'hoof', ['Die Kinder spielen im {Hof}.', 'Çocuklar avluda oynuyor.']),
    N('das', 'Dach', 'Dächer', 'çatı', 'dah', ['Das {Dach} ist kaputt.', 'Çatı bozuk.']),
    N('die', 'Klingel', 'Klingeln', 'zil (kapı)', 'klingıl', ['Wo ist die {Klingel}?', 'Zil nerede?']),
    V('klingeln', 'klingelt', 'hat geklingelt', 'zil çalmak', 'klingıln', ['Es {klingelt} an der Tür.', 'Kapı çalıyor.'], { ich: '–' }),
    N('der', 'Briefkasten', 'Briefkästen', 'posta kutusu', 'briifkastın', ['Im {Briefkasten} ist ein Brief.', 'Posta kutusunda bir mektup var.'], { em: '📫' }),
    N('die', 'Mülltonne', 'Mülltonnen', 'çöp bidonu', 'mültone', ['Die {Mülltonne} steht im Hof.', 'Çöp bidonu avluda duruyor.']),
    N('die', 'Hausordnung', 'Hausordnungen', 'apartman kuralları', 'hausordnung', ['Bitte lesen Sie die {Hausordnung}.', 'Lütfen apartman kurallarını okuyun.']),
    N('die', 'Nachbarin', 'Nachbarinnen', 'komşu (kadın)', 'nahbaarin', ['Meine {Nachbarin} ist sehr nett.', 'Kadın komşum çok iyi.'], { cat: 'kisi' }),
    N('der', 'Umzug', 'Umzüge', 'taşınma', 'umtsuuk', ['Mein Bruder hilft mir beim {Umzug}.', 'Erkek kardeşim taşınmamda bana yardım ediyor.']),
    V('renovieren', 'renoviert', 'hat renoviert', 'tadilat yapmak', 'renoviirın', ['Wir {renovieren} die Küche.', 'Mutfakta tadilat yapıyoruz.']),
    V('streichen', 'streicht', 'hat gestrichen', 'boyamak (duvar)', 'ştrayhın', ['Ich {streiche} die Wand weiß.', 'Duvarı beyaza boyuyorum.']),
  ],
});

const evisi = vocab({
  id: 'a2-k-evisi',
  title: 'Ev işleri',
  about: 'çamaşır, ütü, süpürge, bulaşık, yastık, perde, havlu',
  words: [
    N('der', 'Haushalt', 'Haushalte', 'ev işleri', 'haushalt', ['Mein Mann hilft im {Haushalt}.', 'Kocam ev işlerine yardım ediyor.']),
    N('die', 'Wäsche', '-', 'çamaşır', 'veşe', ['Heute wasche ich die {Wäsche}.', 'Bugün çamaşır yıkıyorum.']),
    V('bügeln', 'bügelt', 'hat gebügelt', 'ütülemek', 'büügıln', ['Ich {bügle} die Hemden.', 'Gömlekleri ütülüyorum.']),
    V('staubsaugen', 'staubsaugt', 'hat gestaubsaugt', 'elektrik süpürgesi çekmek', 'ştaupzaugın', ['Am Samstag {staubsauge} ich.', 'Cumartesi süpürge çekerim.']),
    N('der', 'Staubsauger', 'Staubsauger', 'elektrik süpürgesi', 'ştaupzaugır', ['Der {Staubsauger} ist sehr laut.', 'Elektrik süpürgesi çok gürültülü.']),
    V('spülen', 'spült', 'hat gespült', 'bulaşık yıkamak', 'şpüülın', ['Nach dem Essen {spüle} ich.', 'Yemekten sonra bulaşık yıkarım.']),
    N('das', 'Kissen', 'Kissen', 'yastık', 'kisın', ['Das {Kissen} liegt auf dem Sofa.', 'Yastık kanepenin üstünde duruyor.']),
    N('die', 'Decke', 'Decken', 'battaniye; tavan', 'deke', ['Mir ist kalt. Ich brauche eine {Decke}.', 'Üşüyorum. Bir battaniyeye ihtiyacım var.']),
    N('der', 'Vorhang', 'Vorhänge', 'perde', 'foorhang', ['Ich mache den {Vorhang} zu.', 'Perdeyi kapatıyorum.']),
    N('die', 'Kerze', 'Kerzen', 'mum', 'kertse', ['Auf dem Tisch steht eine {Kerze}.', 'Masada bir mum duruyor.'], { em: '🕯️' }),
    N('die', 'Seife', 'Seifen', 'sabun', 'zayfe', ['Ich wasche die Hände mit {Seife}.', 'Ellerimi sabunla yıkarım.']),
    N('das', 'Handtuch', 'Handtücher', 'havlu', 'hanttuuh', ['Das {Handtuch} ist im Bad.', 'Havlu banyoda.']),
  ],
});

// ================================================================ Kapitel 10: İletişim
const bilgisayar = vocab({
  id: 'a2-k-bilgisayar',
  after: 'a2-email',
  title: 'Bilgisayar ve internet',
  about: 'wifi, ekran, klavye, dosya, kaydetmek, yazdırmak',
  words: [
    N('das', 'WLAN', '-', 'kablosuz internet (wifi)', 'veelaan', ['Gibt es hier {WLAN}?', 'Burada wifi var mı?']),
    N('der', 'Bildschirm', 'Bildschirme', 'ekran', 'biltşirm', ['Der {Bildschirm} ist zu klein.', 'Ekran çok küçük.']),
    N('die', 'Tastatur', 'Tastaturen', 'klavye', 'tastatuur', ['Die {Tastatur} ist neu.', 'Klavye yeni.'], { em: '⌨️' }),
    N('die', 'Datei', 'Dateien', 'dosya (bilgisayar)', 'datay', ['Ich schicke dir die {Datei}.', 'Dosyayı sana gönderiyorum.']),
    V('speichern', 'speichert', 'hat gespeichert', 'kaydetmek (bilgisayar)', 'şpayhırn', ['Bitte {speichern} Sie die Datei.', 'Lütfen dosyayı kaydedin.']),
    V('drucken', 'druckt', 'hat gedruckt', 'yazdırmak (yazıcıdan)', 'drukın', ['Kannst du das Formular {drucken}?', 'Formu yazdırabilir misin?']),
    V('hochladen', 'lädt hoch', 'hat hochgeladen', 'yüklemek (internete)', 'hoohlaadın', ['Ich lade das Foto {hoch}.', 'Fotoğrafı yüklüyorum.']),
    V('senden', 'sendet', 'hat gesendet', 'göndermek', 'zendın', ['Ich {sende} dir eine E-Mail.', 'Sana bir e-posta gönderiyorum.']),
    N('die', 'Mailbox', 'Mailboxen', 'sesli mesaj kutusu', 'meylboks', ['Ich spreche auf die {Mailbox}.', 'Sesli mesaj bırakıyorum.']),
    N('die', 'Verbindung', 'Verbindungen', 'bağlantı', 'ferbindung', ['Die {Verbindung} ist schlecht.', 'Bağlantı kötü.']),
    N('die', 'App', 'Apps', 'uygulama (telefonda)', 'ep', ['Ich habe eine neue {App} auf dem Handy.', 'Telefonumda yeni bir uygulama var.']),
  ],
});

const haber = vocab({
  id: 'a2-k-haber',
  title: 'Haberleşmek',
  about: 'ulaşmak, görüşme, selam, olumlu ve olumsuz cevap, gazete',
  words: [
    V('erreichen', 'erreicht', 'hat erreicht', 'ulaşmak (birine)', 'erayhın', ['Ich kann Ali nicht {erreichen}.', 'Ali’ye ulaşamıyorum.']),
    N('das', 'Telefonat', 'Telefonate', 'telefon görüşmesi', 'telefonaat', ['Das {Telefonat} war sehr kurz.', 'Telefon görüşmesi çok kısaydı.']),
    N('das', 'Gespräch', 'Gespräche', 'konuşma, görüşme', 'geşpreeh', ['Ich habe ein {Gespräch} mit dem Lehrer.', 'Öğretmenle bir görüşmem var.']),
    N('der', 'Gruß', 'Grüße', 'selam', 'gruus', ['Viele {Grüße} an deine Familie!', 'Ailene çok selamlar!']),
    N('die', 'Absage', 'Absagen', 'olumsuz cevap, ret', 'apzaage', ['Ich habe eine {Absage} bekommen.', 'Olumsuz cevap aldım.']),
    N('die', 'Zusage', 'Zusagen', 'olumlu cevap, kabul', 'tsuuzaage', ['Ich habe eine {Zusage} bekommen!', 'Olumlu cevap aldım!']),
    V('zusagen', 'sagt zu', 'hat zugesagt', 'kabul etmek (davet vb.)', 'tsuuzaagın', ['Ich sage für die Party {zu}.', 'Partiye geleceğimi söylüyorum.']),
    V('sich melden', 'meldet sich', 'hat sich gemeldet', 'haber vermek, aramak', 'zih meldın', ['Ich {melde} mich morgen.', 'Yarın haber veririm.']),
    N('die', 'Zeitung', 'Zeitungen', 'gazete', 'tsaytung', ['Mein Mann liest jeden Morgen die {Zeitung}.', 'Kocam her sabah gazete okur.'], { em: '🗞️' }),
    N('die', 'Zeitschrift', 'Zeitschriften', 'dergi', 'tsaytşrift', ['Im Wartezimmer liegen viele {Zeitschriften}.', 'Bekleme odasında birçok dergi var.']),
    N('der', 'Empfänger', 'Empfänger', 'alıcı', 'empfengır', ['Der {Empfänger} wohnt in Berlin.', 'Alıcı Berlin’de oturuyor.']),
    V('löschen', 'löscht', 'hat gelöscht', 'silmek', 'löşın', ['Ich {lösche} die Nachricht.', 'Mesajı siliyorum.']),
  ],
});

// ================================================================ Kapitel 11: Boş zaman ve duygular
const spor = vocab({
  id: 'a2-k-spor',
  title: 'Spor ve şenlik',
  about: 'üye, takım, oyuncu, antrenman, koşu, mangal, piknik',
  words: [
    N('das', 'Mitglied', 'Mitglieder', 'üye', 'mitgliit', ['Ich bin {Mitglied} in einem Verein.', 'Bir derneğin üyesiyim.'], { cat: 'kisi' }),
    N('die', 'Sportart', 'Sportarten', 'spor dalı', 'şportaart', ['Welche {Sportart} magst du?', 'Hangi spor dalını seversin?']),
    N('die', 'Mannschaft', 'Mannschaften', 'takım (spor)', 'manşaft', ['Unsere {Mannschaft} spielt heute.', 'Takımımız bugün oynuyor.']),
    N('der', 'Spieler', 'Spieler', 'oyuncu', 'şpiilır', ['Der {Spieler} ist sehr gut.', 'Oyuncu çok iyi.'], { cat: 'kisi' }),
    V('trainieren', 'trainiert', 'hat trainiert', 'antrenman yapmak', 'treniirın', ['Mein Sohn {trainiert} zweimal in der Woche.', 'Oğlum haftada iki kez antrenman yapıyor.']),
    N('das', 'Training', 'Trainings', 'antrenman', 'treening', ['Das {Training} beginnt um sechs Uhr.', 'Antrenman saat altıda başlıyor.']),
    V('joggen', 'joggt', 'ist gejoggt', 'koşu yapmak', 'cogın', ['Ich {jogge} jeden Morgen im Park.', 'Her sabah parkta koşu yaparım.']),
    P('Ski fahren', 'kayak yapmak', 'şii faarın', ['Im Winter gehen wir {Ski fahren}.', 'Kışın kayak yapmaya gideriz.']),
    N('das', 'Fest', 'Feste', 'şenlik, kutlama', 'fest', ['Am Sonntag gibt es ein {Fest} im Park.', 'Pazar günü parkta bir şenlik var.']),
    V('grillen', 'grillt', 'hat gegrillt', 'mangal yapmak', 'grilın', ['Am Wochenende {grillen} wir im Garten.', 'Hafta sonu bahçede mangal yapıyoruz.']),
    N('das', 'Picknick', 'Picknicks', 'piknik', 'piknik', ['Wir machen ein {Picknick} im Park.', 'Parkta piknik yapıyoruz.']),
    A('böse', 'kızgın; kötü', 'bööze', ['Ich bin dir nicht {böse}.', 'Sana kızgın değilim.']),
  ],
});

const tatil = vocab({
  id: 'a2-k-tatil',
  title: 'Tatil ve kültür',
  about: 'kamp, çadır, sırt çantası, sergi, opera, güney ve batı',
  words: [
    N('das', 'Camping', '-', 'kamp', 'kemping', ['Im Sommer machen wir {Camping}.', 'Yazın kamp yapıyoruz.']),
    N('das', 'Zelt', 'Zelte', 'çadır', 'tselt', ['Wir schlafen im {Zelt}.', 'Çadırda uyuyoruz.'], { em: '⛺' }),
    N('die', 'Pension', 'Pensionen', 'pansiyon', 'panzyoon', ['Die {Pension} ist klein, aber sauber.', 'Pansiyon küçük ama temiz.']),
    N('der', 'Rucksack', 'Rucksäcke', 'sırt çantası', 'rukzak', ['Mein {Rucksack} ist schwer.', 'Sırt çantam ağır.'], { em: '🎒' }),
    N('die', 'Sonnenbrille', 'Sonnenbrillen', 'güneş gözlüğü', 'zonınbrile', ['Wo ist meine {Sonnenbrille}?', 'Güneş gözlüğüm nerede?'], { em: '🕶️' }),
    N('die', 'Ausstellung', 'Ausstellungen', 'sergi', 'ausştelung', ['Im Museum gibt es eine neue {Ausstellung}.', 'Müzede yeni bir sergi var.']),
    N('die', 'Eintrittskarte', 'Eintrittskarten', 'giriş bileti', 'ayntritskarte', ['Die {Eintrittskarte} kostet zehn Euro.', 'Giriş bileti on euro.']),
    N('die', 'Kultur', 'Kulturen', 'kültür', 'kultuur', ['Ich interessiere mich für {Kultur}.', 'Kültürle ilgileniyorum.']),
    N('die', 'Oper', 'Opern', 'opera', 'oopır', ['Wir gehen heute in die {Oper}.', 'Bugün operaya gidiyoruz.']),
    N('das', 'Programm', 'Programme', 'program', 'program', ['Was ist das {Programm} für morgen?', 'Yarın için program ne?']),
    N('der', 'Süden', '-', 'güney', 'züüdın', ['Antalya liegt im {Süden} der Türkei.', 'Antalya Türkiye’nin güneyinde.']),
    N('der', 'Westen', '-', 'batı', 'vestın', ['Köln liegt im {Westen} von Deutschland.', 'Köln Almanya’nın batısında.']),
  ],
});

const ciftlik = vocab({
  id: 'a2-k-ciftlik',
  title: 'Çiftlik ve doğa',
  about: 'çiftlik, tarla, çayır, hayvanlar, çimen, yaprak, taş',
  cat: 'doga',
  words: [
    N('der', 'Bauernhof', 'Bauernhöfe', 'çiftlik', 'bauırnhoof', ['Die Kinder besuchen einen {Bauernhof}.', 'Çocuklar bir çiftliği ziyaret ediyor.']),
    N('das', 'Feld', 'Felder', 'tarla', 'felt', ['Das {Feld} ist sehr groß.', 'Tarla çok büyük.']),
    N('die', 'Wiese', 'Wiesen', 'çayır', 'viize', ['Die Kühe sind auf der {Wiese}.', 'İnekler çayırda.']),
    N('das', 'Schwein', 'Schweine', 'domuz', 'şvayn', ['Auf dem Bauernhof gibt es {Schweine}.', 'Çiftlikte domuzlar var.'], { em: '🐷', cat: 'hayvan' }),
    N('das', 'Huhn', 'Hühner', 'tavuk (hayvan)', 'huun', ['Das {Huhn} legt ein Ei.', 'Tavuk yumurtluyor.'], { em: '🐔', cat: 'hayvan' }),
    N('das', 'Schaf', 'Schafe', 'koyun', 'şaaf', ['Das {Schaf} ist weiß.', 'Koyun beyaz.'], { em: '🐑', cat: 'hayvan' }),
    N('die', 'Ziege', 'Ziegen', 'keçi', 'tsiige', ['Die {Ziege} gibt Milch.', 'Keçi süt veriyor.'], { em: '🐐', cat: 'hayvan' }),
    N('die', 'Maus', 'Mäuse', 'fare', 'maus', ['Die Katze sieht eine {Maus}.', 'Kedi bir fare görüyor.'], { em: '🐭', cat: 'hayvan' }),
    N('die', 'Biene', 'Bienen', 'arı', 'biine', ['Die {Bienen} machen Honig.', 'Arılar bal yapar.'], { em: '🐝', cat: 'hayvan' }),
    N('das', 'Gras', 'Gräser', 'çimen, ot', 'graas', ['Das {Gras} ist grün.', 'Çimen yeşil.']),
    N('das', 'Blatt', 'Blätter', 'yaprak', 'blat', ['Im Herbst sind die {Blätter} gelb.', 'Sonbaharda yapraklar sarıdır.'], { em: '🍃' }),
    N('der', 'Stein', 'Steine', 'taş', 'ştayn', ['Das Kind wirft einen {Stein}.', 'Çocuk bir taş atıyor.'], { em: '🪨' }),
  ],
});

const duygu1 = vocab({
  id: 'a2-k-duygu1',
  title: 'Duygular (1)',
  about: 'korku, sevinç, endişe, keyif, ağlamak, gülümsemek',
  known: ['gutes'],
  words: [
    N('das', 'Gefühl', 'Gefühle', 'duygu, his', 'gefüül', ['Ich habe ein gutes {Gefühl}.', 'İçimde iyi bir his var.']),
    N('die', 'Angst', 'Ängste', 'korku', 'angst', ['Das Kind hat {Angst}.', 'Çocuk korkuyor.']),
    N('die', 'Freude', 'Freuden', 'sevinç', 'froyde', ['Die {Freude} ist groß.', 'Sevinç büyük.']),
    N('die', 'Liebe', '-', 'aşk, sevgi', 'liibe', ['Das ist {Liebe}!', 'Bu aşk!']),
    N('die', 'Sorge', 'Sorgen', 'endişe, kaygı', 'zorge', ['Ich mache mir {Sorgen} um meinen Sohn.', 'Oğlum için endişeleniyorum.']),
    N('der', 'Ärger', '-', 'öfke; dert, sorun', 'ergır', ['Ich habe {Ärger} mit dem Vermieter.', 'Ev sahibiyle başım dertte.']),
    N('die', 'Laune', 'Launen', 'keyif, ruh hâli', 'laune', ['Heute habe ich gute {Laune}.', 'Bugün keyfim yerinde.']),
    V('weinen', 'weint', 'hat geweint', 'ağlamak', 'vaynın', ['Das Baby {weint}.', 'Bebek ağlıyor.']),
    V('lächeln', 'lächelt', 'hat gelächelt', 'gülümsemek', 'lehıln', ['Sie {lächelt} immer.', 'O hep gülümser.']),
    A('einsam', 'yalnız (yalnızlık hisseden)', 'aynzaam', ['Ohne meine Familie bin ich {einsam}.', 'Ailem olmadan kendimi yalnız hissediyorum.']),
    A('verliebt', 'âşık', 'ferliipt', ['Tom ist {verliebt}.', 'Tom âşık.']),
    A('aufgeregt', 'heyecanlı', 'aufgereekt', ['Vor der Prüfung bin ich {aufgeregt}.', 'Sınavdan önce heyecanlıyım.']),
  ],
});

const duygu2 = vocab({
  id: 'a2-k-duygu2',
  title: 'Duygular (2)',
  about: 'kızgın, ürkek, memnun değil, şaşırmış, mutsuz',
  words: [
    A('wütend', 'çok kızgın, öfkeli', 'vüütınt', ['Mein Mann ist {wütend}.', 'Kocam çok kızgın.']),
    A('ängstlich', 'korkak, ürkek', 'engstlih', ['Das Kind ist sehr {ängstlich}.', 'Çocuk çok ürkek.']),
    A('unzufrieden', 'memnun değil', 'untsufriidın', ['Der Kunde ist {unzufrieden}.', 'Müşteri memnun değil.']),
    A('überrascht', 'şaşırmış', 'üübıraşt', ['Ich bin sehr {überrascht}!', 'Çok şaşırdım!']),
    A('unglücklich', 'mutsuz', 'unglüklih', ['Er ist sehr {unglücklich}.', 'O çok mutsuz.']),
    V('durchfallen', 'fällt durch', 'ist durchgefallen', 'sınavda kalmak', 'durhfalın', ['Er ist in der Prüfung {durchgefallen}.', 'Sınavda kaldı.']),
  ],
});

// ================================================================ Ergänzungen: Grundwortschatz A2
const hareket = vocab({
  id: 'a2-k-hareket',
  title: 'Hareket fiilleri',
  about: 'düşmek, zıplamak, koşmak, atmak, yakalamak, çekmek, itmek, kaldırmak, tutmak',
  words: [
    V('fallen', 'fällt', 'ist gefallen', 'düşmek', 'falın', ['Das Glas {fällt} auf den Boden.', 'Bardak yere düşüyor.']),
    V('springen', 'springt', 'ist gesprungen', 'zıplamak, atlamak', 'şpringın', ['Die Kinder {springen} und lachen.', 'Çocuklar zıplıyor ve gülüyor.']),
    V('rennen', 'rennt', 'ist gerannt', 'koşmak (hızlı)', 'renın', ['Ich {renne}, der Bus kommt!', 'Koşuyorum, otobüs geliyor!']),
    N('der', 'Ball', 'Bälle', 'top', 'bal', ['Wo ist der {Ball}?', 'Top nerede?']),
    V('werfen', 'wirft', 'hat geworfen', 'atmak, fırlatmak', 'verfın', ['Das Kind {wirft} den Ball.', 'Çocuk topu atıyor.']),
    V('fangen', 'fängt', 'hat gefangen', 'yakalamak', 'fangın', ['Der Hund {fängt} den Ball.', 'Köpek topu yakalıyor.']),
    V('ziehen', 'zieht', 'hat gezogen', 'çekmek', 'tsiiın', ['Bitte {ziehen} Sie die Tür.', 'Lütfen kapıyı çekin.']),
    V('schieben', 'schiebt', 'hat geschoben', 'itmek (sürerek)', 'şiibın', ['Wir {schieben} das Auto.', 'Arabayı itiyoruz.']),
    V('heben', 'hebt', 'hat gehoben', 'kaldırmak', 'heebın', ['Die Tasche ist schwer. Ich kann sie nicht {heben}.', 'Çanta ağır. Onu kaldıramıyorum.']),
    V('halten', 'hält', 'hat gehalten', 'tutmak; durmak (araç)', 'haltın', ['Der Bus {hält} hier.', 'Otobüs burada duruyor.']),
    V('setzen', 'setzt', 'hat gesetzt', 'oturtmak, koymak', 'zetsın', ['Ich {setze} das Baby auf den Stuhl.', 'Bebeği sandalyeye oturtuyorum.']),
  ],
});

const ses = vocab({
  id: 'a2-k-ses',
  title: 'Ses ve uyku',
  about: 'seslenmek, bağırmak, fısıldamak, kapıyı çalmak, uyandırmak, uykuya dalmak, arada bir',
  words: [
    V('rufen', 'ruft', 'hat gerufen', 'seslenmek, çağırmak', 'ruufın', ['Die Mutter {ruft} die Kinder.', 'Anne çocukları çağırıyor.']),
    V('schreien', 'schreit', 'hat geschrien', 'bağırmak', 'şrayın', ['Das Baby {schreit} laut.', 'Bebek yüksek sesle bağırıyor.']),
    V('flüstern', 'flüstert', 'hat geflüstert', 'fısıldamak', 'flüstırn', ['Bitte {flüstern} Sie, das Baby schläft.', 'Lütfen fısıldayın, bebek uyuyor.']),
    V('klopfen', 'klopft', 'hat geklopft', 'kapıyı çalmak, vurmak', 'klopfın', ['Jemand {klopft} an die Tür.', 'Biri kapıyı çalıyor.']),
    N('das', 'Geräusch', 'Geräusche', 'ses (bir şeyin çıkardığı)', 'geroyş', ['Was ist das für ein {Geräusch}?', 'Bu ne sesi?']),
    V('wecken', 'weckt', 'hat geweckt', 'uyandırmak', 'vekın', ['Der Wecker {weckt} mich um sechs Uhr.', 'Çalar saat beni saat altıda uyandırıyor.']),
    V('einschlafen', 'schläft ein', 'ist eingeschlafen', 'uykuya dalmak', 'aynşlaafın', ['Das Baby schläft schnell {ein}.', 'Bebek çabucak uykuya dalıyor.']),
    V('ausschlafen', 'schläft aus', 'hat ausgeschlafen', 'doyasıya uyumak', 'ausşlaafın', ['Am Sonntag kann ich {ausschlafen}.', 'Pazar günü doyasıya uyuyabilirim.']),
    V('gähnen', 'gähnt', 'hat gegähnt', 'esnemek', 'geenın', ['Du {gähnst}! Bist du müde?', 'Esniyorsun! Yorgun musun?']),
    N('die', 'Mitternacht', '-', 'gece yarısı', 'mitırnaht', ['Um {Mitternacht} schlafe ich.', 'Gece yarısı uyurum.']),
    D('zurzeit', 'şu sıralar', 'tsurtsayt', ['{Zurzeit} habe ich viel Arbeit.', 'Şu sıralar çok işim var.']),
    P('ab und zu', 'arada bir', 'ap unt tsuu', ['Ich trinke {ab und zu} Kaffee.', 'Arada bir kahve içerim.']),
  ],
});

const yiyecek3 = vocab({
  id: 'a2-k-yiyecek3',
  title: 'Yiyecekler (3)',
  about: 'lor peyniri, lahana, ıspanak, yaş pasta, bisküvi, şekerleme, sosis, puding',
  words: [
    N('der', 'Quark', '-', 'lor peyniri (yumuşak beyaz peynir)', 'kvark', ['Ich esse {Quark} mit Obst.', 'Meyveli lor peyniri yiyorum.']),
    N('der', 'Kohl', '-', 'lahana', 'kool', ['Wir kochen {Kohl} mit Fleisch.', 'Etli lahana pişiriyoruz.'], { em: '🥬', cat: 'sebze' }),
    N('der', 'Spinat', '-', 'ıspanak', 'şpinaat', ['Die Kinder essen keinen {Spinat}.', 'Çocuklar ıspanak yemiyor.'], { cat: 'sebze' }),
    N('die', 'Möhre', 'Möhren', 'havuç (Karotte ile aynı)', 'mööre', ['Ich kaufe ein Kilo {Möhren}.', 'Bir kilo havuç alıyorum.'], { cat: 'sebze' }),
    N('die', 'Torte', 'Torten', 'yaş pasta', 'torte', ['Die {Torte} ist mit Erdbeeren.', 'Pasta çilekli.']),
    N('der', 'Keks', 'Kekse', 'bisküvi, kurabiye', 'keeks', ['Die Kinder essen gern {Kekse}.', 'Çocuklar bisküviyi sever.'], { em: '🍪' }),
    N('die', 'Süßigkeiten', '-', 'şekerlemeler, tatlılar (hep çoğul)', 'züüsihkaytın', ['Zu viele {Süßigkeiten} sind nicht gesund.', 'Çok fazla şekerleme sağlıklı değil.'], { em: '🍭' }),
    N('das', 'Würstchen', 'Würstchen', 'sosis', 'vürsthın', ['Die {Würstchen} sind heiß.', 'Sosisler sıcak.'], { em: '🌭' }),
    N('die', 'Bratwurst', 'Bratwürste', 'ızgara sosis', 'braatvurst', ['Eine {Bratwurst} mit Brot, bitte.', 'Ekmekle bir ızgara sosis, lütfen.']),
    N('das', 'Steak', 'Steaks', 'biftek', 'steek', ['Ich möchte ein {Steak}, bitte.', 'Bir biftek istiyorum, lütfen.']),
    N('der', 'Pudding', 'Puddings', 'puding', 'puding', ['Ich esse gern {Pudding} mit Schokolade.', 'Çikolatalı pudingi severek yerim.'], { em: '🍮' }),
    A('sauer', 'kızgın (günlük dil); ekşi', 'zauır', ['Bist du {sauer} auf mich?', 'Bana kızgın mısın?']),
  ],
});

const yon = vocab({
  id: 'a2-k-yon',
  title: 'Yönler ve şehirler',
  about: 'kuzey, doğu, başkent, büyük şehir, şehir merkezi, semt, ada, plaj, kıta',
  words: [
    N('der', 'Norden', '-', 'kuzey', 'nordın', ['Hamburg liegt im {Norden}.', 'Hamburg kuzeyde.']),
    N('der', 'Osten', '-', 'doğu', 'ostın', ['Die Sonne geht im {Osten} auf.', 'Güneş doğudan doğar.']),
    N('die', 'Hauptstadt', 'Hauptstädte', 'başkent', 'hauptştat', ['Berlin ist die {Hauptstadt} von Deutschland.', 'Berlin Almanya’nın başkenti.']),
    N('die', 'Großstadt', 'Großstädte', 'büyük şehir', 'groosştat', ['Istanbul ist eine {Großstadt}.', 'İstanbul büyük bir şehir.']),
    N('die', 'Kleinstadt', 'Kleinstädte', 'küçük şehir, kasaba', 'klaynştat', ['Wir wohnen in einer {Kleinstadt}.', 'Küçük bir şehirde oturuyoruz.']),
    N('die', 'Innenstadt', 'Innenstädte', 'şehir merkezi', 'inınştat', ['In der {Innenstadt} gibt es viele Geschäfte.', 'Şehir merkezinde çok mağaza var.']),
    N('der', 'Stadtteil', 'Stadtteile', 'semt', 'ştatayl', ['Der {Stadtteil} ist sehr schön.', 'Semt çok güzel.']),
    N('die', 'Umgebung', 'Umgebungen', 'çevre, civar', 'umgeebung', ['In der {Umgebung} gibt es einen Park.', 'Civarda bir park var.']),
    N('das', 'Nachbarland', 'Nachbarländer', 'komşu ülke', 'nahbaarlant', ['Deutschland hat viele {Nachbarländer}.', 'Almanya’nın birçok komşu ülkesi var.']),
    N('der', 'Kontinent', 'Kontinente', 'kıta', 'kontinent', ['Die Türkei liegt auf zwei {Kontinenten}.', 'Türkiye iki kıtada yer alır.']),
    N('die', 'Insel', 'Inseln', 'ada', 'inzıl', ['Wir machen Urlaub auf einer {Insel}.', 'Bir adada tatil yapıyoruz.'], { em: '🏝️' }),
    N('der', 'Strand', 'Strände', 'plaj, kumsal', 'ştrant', ['Wir gehen an den {Strand}.', 'Plaja gidiyoruz.']),
  ],
});

const vucut = vocab({
  id: 'a2-k-vucut',
  title: 'Vücudumuz (2)',
  about: 'başparmak, ayak parmağı, alın, yanak, çene, dudak, kaş, dirsek, bilek, ense, kalça, ayak bileği',
  cat: 'vucut',
  words: [
    N('der', 'Daumen', 'Daumen', 'başparmak', 'daumın', ['Mein {Daumen} tut weh.', 'Başparmağım ağrıyor.']),
    N('die', 'Zehe', 'Zehen', 'ayak parmağı', 'tsee-e', ['Meine {Zehen} sind kalt.', 'Ayak parmaklarım soğuk.']),
    N('die', 'Stirn', 'Stirnen', 'alın', 'ştirn', ['Das Kind hat eine heiße {Stirn}.', 'Çocuğun alnı sıcak.']),
    N('die', 'Wange', 'Wangen', 'yanak', 'vange', ['Die {Wangen} sind rot.', 'Yanaklar kırmızı.']),
    N('das', 'Kinn', 'Kinne', 'çene', 'kin', ['Das Kind hat Schokolade am {Kinn}.', 'Çocuğun çenesinde çikolata var.']),
    N('die', 'Lippe', 'Lippen', 'dudak', 'lipe', ['Im Winter sind meine {Lippen} trocken.', 'Kışın dudaklarım kuru.']),
    N('die', 'Augenbraue', 'Augenbrauen', 'kaş', 'augınbraue', ['Meine {Augenbrauen} sind schwarz.', 'Kaşlarım siyah.']),
    N('der', 'Ellbogen', 'Ellbogen', 'dirsek', 'elboogın', ['Mein {Ellbogen} tut weh.', 'Dirseğim ağrıyor.']),
    N('das', 'Handgelenk', 'Handgelenke', 'el bileği', 'hantgelenk', ['Die Uhr ist am {Handgelenk}.', 'Saat bilekte.']),
    N('der', 'Nacken', 'Nacken', 'ense, boyun arkası', 'nakın', ['Ich habe Schmerzen im {Nacken}.', 'Ensemde ağrı var.']),
    N('die', 'Hüfte', 'Hüften', 'kalça', 'hüfte', ['Meine Oma hat Schmerzen in der {Hüfte}.', 'Ninemin kalçasında ağrı var.']),
    N('der', 'Knöchel', 'Knöchel', 'ayak bileği', 'knöhıl', ['Der {Knöchel} ist dick.', 'Ayak bileği şişmiş.']),
  ],
});

const temizlik = vocab({
  id: 'a2-k-temizlik',
  title: 'Temizlik ve çamaşır',
  about: 'leke, silmek, süpürmek, süpürge, kova, bez, deterjan, asmak, kurutma makinesi',
  words: [
    N('der', 'Fleck', 'Flecken', 'leke', 'flek', ['Auf dem Hemd ist ein {Fleck}.', 'Gömlekte bir leke var.']),
    V('wischen', 'wischt', 'hat gewischt', 'silmek (yer, masa)', 'vişın', ['Ich {wische} den Boden.', 'Yeri siliyorum.']),
    V('fegen', 'fegt', 'hat gefegt', 'süpürmek (süpürgeyle)', 'feegın', ['Ich {fege} die Küche.', 'Mutfağı süpürüyorum.']),
    N('der', 'Besen', 'Besen', 'süpürge', 'beezın', ['Wo ist der {Besen}?', 'Süpürge nerede?']),
    N('der', 'Eimer', 'Eimer', 'kova', 'aymır', ['Der {Eimer} ist voll Wasser.', 'Kova su dolu.'], { em: '🪣' }),
    N('der', 'Putzlappen', 'Putzlappen', 'temizlik bezi', 'putslapın', ['Ich brauche einen {Putzlappen}.', 'Bir temizlik bezine ihtiyacım var.']),
    N('das', 'Waschmittel', 'Waschmittel', 'çamaşır deterjanı', 'vaşmitıl', ['Das {Waschmittel} ist leer.', 'Deterjan bitti.']),
    V('aufhängen', 'hängt auf', 'hat aufgehängt', 'asmak', 'aufhengın', ['Ich hänge die Wäsche {auf}.', 'Çamaşırları asıyorum.']),
    N('der', 'Wäscheständer', 'Wäscheständer', 'çamaşır kurutmalığı', 'veşeştendır', ['Die Wäsche ist auf dem {Wäscheständer}.', 'Çamaşırlar kurutmalıkta.']),
    N('der', 'Trockner', 'Trockner', 'kurutma makinesi', 'troknır', ['Wir haben keinen {Trockner}.', 'Kurutma makinemiz yok.']),
    V('füllen', 'füllt', 'hat gefüllt', 'doldurmak', 'fülın', ['Ich {fülle} den Eimer mit Wasser.', 'Kovayı suyla dolduruyorum.']),
  ],
});

const alet = vocab({
  id: 'a2-k-alet',
  title: 'Küçük eşyalar ve aletler',
  about: 'makas, yapıştırıcı, bant, iğne, iplik, pil, fiş, el feneri, çakmak, tornavida, pense',
  words: [
    N('die', 'Schere', 'Scheren', 'makas', 'şeere', ['Hast du eine {Schere}?', 'Makasın var mı?'], { em: '✂️' }),
    N('der', 'Kleber', 'Kleber', 'yapıştırıcı', 'kleebır', ['Der {Kleber} ist im Schrank.', 'Yapıştırıcı dolapta.']),
    N('das', 'Klebeband', 'Klebebänder', 'yapışkan bant', 'kleebebant', ['Ich mache das Paket mit {Klebeband} zu.', 'Paketi bantla kapatıyorum.']),
    N('die', 'Nadel', 'Nadeln', 'iğne', 'naadıl', ['Ich brauche eine {Nadel}.', 'Bir iğneye ihtiyacım var.'], { em: '🪡' }),
    N('der', 'Faden', 'Fäden', 'iplik', 'faadın', ['Der {Faden} ist rot.', 'İplik kırmızı.'], { em: '🧵' }),
    N('die', 'Batterie', 'Batterien', 'pil', 'bateri', ['Die {Batterie} ist leer.', 'Pil bitti.'], { em: '🔋' }),
    N('der', 'Stecker', 'Stecker', 'fiş (elektrik)', 'ştekır', ['Der {Stecker} ist kaputt.', 'Fiş bozuk.']),
    V('stecken', 'steckt', 'hat gesteckt', 'sokmak, takmak', 'ştekın', ['Ich {stecke} den Schlüssel in die Tasche.', 'Anahtarı çantaya koyuyorum.']),
    N('die', 'Taschenlampe', 'Taschenlampen', 'el feneri', 'taşınlampe', ['Im Keller brauche ich eine {Taschenlampe}.', 'Bodrumda el fenerine ihtiyacım var.'], { em: '🔦' }),
    N('das', 'Feuerzeug', 'Feuerzeuge', 'çakmak', 'foyırtsoyk', ['Hast du ein {Feuerzeug}?', 'Çakmağın var mı?']),
    N('der', 'Schraubenzieher', 'Schraubenzieher', 'tornavida', 'şraubıntsiiır', ['Mit dem {Schraubenzieher} repariere ich den Stuhl.', 'Tornavidayla sandalyeyi tamir ediyorum.'], { em: '🪛' }),
    N('die', 'Zange', 'Zangen', 'pense', 'tsange', ['Die {Zange} ist neu.', 'Pense yeni.']),
  ],
});

const tv = vocab({
  id: 'a2-k-tv',
  title: 'Televizyon',
  about: 'dizi, polisiye, sinema filmi, çizgi film, sohbet programı, kanal, belgesel, kumanda',
  known: ['welchem'],
  words: [
    N('die', 'Serie', 'Serien', 'dizi', 'zeeriye', ['Meine Mutter sieht gern {Serien}.', 'Annem dizi izlemeyi sever.']),
    N('die', 'Folge', 'Folgen', 'bölüm (dizi)', 'folge', ['Heute kommt die neue {Folge}.', 'Bugün yeni bölüm geliyor.'], { id: 'folge-serie' }),
    N('der', 'Krimi', 'Krimis', 'polisiye (film, kitap)', 'krimi', ['Am Sonntag sehen wir einen {Krimi}.', 'Pazar günü bir polisiye izliyoruz.'], { em: '🕵️' }),
    N('der', 'Spielfilm', 'Spielfilme', 'sinema filmi (uzun film)', 'şpiilfilm', ['Um acht Uhr kommt ein {Spielfilm}.', 'Saat sekizde bir film var.']),
    N('der', 'Zeichentrickfilm', 'Zeichentrickfilme', 'çizgi film', 'tsayhıntrikfilm', ['Die Kinder sehen einen {Zeichentrickfilm}.', 'Çocuklar çizgi film izliyor.']),
    N('die', 'Talkshow', 'Talkshows', 'sohbet programı', 'tookşoo', ['Ich mag keine {Talkshows}.', 'Sohbet programlarını sevmem.']),
    N('der', 'Kanal', 'Kanäle', 'kanal', 'kanaal', ['Auf welchem {Kanal} kommt das Spiel?', 'Maç hangi kanalda?']),
    N('die', 'Dokumentation', 'Dokumentationen', 'belgesel', 'dokumentatsyoon', ['Ich sehe eine {Dokumentation} über Tiere.', 'Hayvanlar hakkında bir belgesel izliyorum.']),
    N('die', 'Fernbedienung', 'Fernbedienungen', 'kumanda', 'fernbediinung', ['Wo ist die {Fernbedienung}?', 'Kumanda nerede?']),
    V('umschalten', 'schaltet um', 'hat umgeschaltet', 'kanal değiştirmek', 'umşaltın', ['Bitte schalte {um}, der Film ist langweilig.', 'Lütfen kanalı değiştir, film sıkıcı.']),
    V('erlauben', 'erlaubt', 'hat erlaubt', 'izin vermek', 'erlaubın', ['Meine Eltern {erlauben} mir das nicht.', 'Annemle babam buna izin vermiyor.']),
    V('leeren', 'leert', 'hat geleert', 'boşaltmak', 'leerın', ['Bitte {leere} den Eimer.', 'Lütfen kovayı boşalt.']),
  ],
});

const hobi = vocab({
  id: 'a2-k-hobi',
  title: 'Hobiler (2)',
  about: 'el işi yapmak, örgü örmek, resim çizmek, ata binmek, balık tutmak, tırmanmak, dalmak',
  words: [
    V('basteln', 'bastelt', 'hat gebastelt', 'el işi yapmak', 'bastıln', ['Die Kinder {basteln} Sterne aus Papier.', 'Çocuklar kâğıttan yıldız yapıyor.']),
    V('stricken', 'strickt', 'hat gestrickt', 'örgü örmek', 'ştrikın', ['Meine Mutter {strickt} einen Pullover.', 'Annem bir kazak örüyor.']),
    V('zeichnen', 'zeichnet', 'hat gezeichnet', 'resim çizmek', 'tsayhnın', ['Mein Sohn {zeichnet} gern Tiere.', 'Oğlum hayvan çizmeyi sever.']),
    V('reiten', 'reitet', 'ist geritten', 'ata binmek', 'raytın', ['Meine Tochter {reitet} jeden Samstag.', 'Kızım her cumartesi ata biner.']),
    V('angeln', 'angelt', 'hat geangelt', 'balık tutmak (oltayla)', 'angıln', ['Mein Mann {angelt} am See.', 'Kocam gölde balık tutuyor.'], { em: '🎣' }),
    V('klettern', 'klettert', 'ist geklettert', 'tırmanmak', 'kletırn', ['Die Kinder {klettern} auf den Baum.', 'Çocuklar ağaca tırmanıyor.'], { em: '🧗' }),
    V('segeln', 'segelt', 'ist gesegelt', 'yelkenliyle gezmek', 'zeegıln', ['Im Sommer {segeln} wir auf dem Meer.', 'Yazın denizde yelkenliyle geziyoruz.'], { em: '⛵' }),
    V('tauchen', 'taucht', 'ist getaucht', 'dalmak (suya)', 'tauhın', ['In Antalya {tauchen} wir im Meer.', 'Antalya’da denizde dalıyoruz.'], { em: '🤿' }),
    N('die', 'Gartenarbeit', '-', 'bahçe işi', 'gartınarbayt', ['Ich mache gern {Gartenarbeit}.', 'Bahçe işi yapmayı severim.']),
    N('das', 'Fitnessstudio', 'Fitnessstudios', 'spor salonu', 'fitnısştuudyo', ['Ich gehe zweimal pro Woche ins {Fitnessstudio}.', 'Haftada iki kez spor salonuna gidiyorum.'], { em: '🏋️' }),
    N('das', 'Stadion', 'Stadien', 'stadyum', 'ştaadyon', ['Das Spiel ist im {Stadion}.', 'Maç stadyumda.'], { em: '🏟️' }),
    N('der', 'Trainer', 'Trainer', 'antrenör', 'treenır', ['Der {Trainer} ist sehr nett.', 'Antrenör çok iyi biri.'], { cat: 'kisi' }),
  ],
});

/** Wortschatz-Lektionen je Kapitel-ID. */
export const A2_KELIME: Record<string, Lesson[]> = {
  'a2-1': [gecmis, aile2, hayat],
  'a2-2': [donuslu, ayrilan1, ayrilan2, esya2, hareket, ses],
  'a2-3': [dativ, yiyecek2, mutfak2, alisveris2, yiyecek3],
  'a2-4': [yolculuk, trafik],
  'a2-5': [baglac, hava2, dunya, yon],
  'a2-6': [doktor, saglikli, vucut],
  'a2-7': [amt, banka],
  'a2-8': [isyeri, okul],
  'a2-9': [apartman, evisi, temizlik, alet],
  'a2-10': [bilgisayar, haber, tv],
  'a2-11': [spor, hobi, tatil, ciftlik, duygu1, duygu2],
};
