// A2 – Wortschatz-Lektionen („Kelime hazinesi“), je Kapitel am Ende angehängt.
// Ziel: der A2-Wortschatz der Goethe/telc-Wortlisten (zusammen mit A1 rund 1 500 Wörter).
// Ab A2 zeigen die Verbtabellen auch das Perfekt.
import type { Lesson } from '../../types';
import { A, D, N, P, V, vocab } from '../../vocab';

// ================================================================ Kapitel 1: Geçmişi anlatmak
const gecmis = vocab({
  id: 'a2-k-gecmis',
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
    V('anmachen', 'macht an', 'hat angemacht', 'açmak (ışık vb.)', 'anmahın', ['Kannst du das Licht {anmachen}?', 'Işığı açabilir misin?']),
    V('ausmachen', 'macht aus', 'hat ausgemacht', 'kapatmak (ışık vb.)', 'ausmahın', ['Ich mache das Licht {aus}.', 'Işığı kapatıyorum.']),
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
    N('der', 'Ring', 'Ringe', 'yüzük', 'ring', ['Der {Ring} ist sehr schön.', 'Yüzük çok güzel.'], { em: '💍' }),
    N('die', 'Kette', 'Ketten', 'kolye, zincir', 'kete', ['Ich trage eine {Kette}.', 'Bir kolye takıyorum.']),
    N('der', 'Ohrring', 'Ohrringe', 'küpe', 'oorring', ['Wo sind meine {Ohrringe}?', 'Küpelerim nerede?']),
    N('die', 'Handtasche', 'Handtaschen', 'el çantası', 'hanttaşe', ['Mein Handy ist in der {Handtasche}.', 'Cep telefonum el çantamda.'], { em: '👜' }),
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
  title: 'Kime? Fiiller',
  about: 'üzgün olmak, tavsiye etmek, dilemek, izin vermek, ikram etmek',
  words: [
    V('leidtun', 'tut leid', 'hat leidgetan', 'üzgün olmak (bir şey için)', 'laittuun', ['Es tut mir {leid}.', 'Üzgünüm.']),
    V('wehtun', 'tut weh', 'hat wehgetan', 'acımak, ağrımak', 'veetuun', ['Mein Rücken tut {weh}.', 'Sırtım ağrıyor.']),
    V('raten', 'rät', 'hat geraten', 'tavsiye etmek; tahmin etmek', 'raatın', ['Der Arzt {rät} mir, mehr zu schlafen.', 'Doktor bana daha çok uyumamı tavsiye ediyor.']),
    V('folgen', 'folgt', 'ist gefolgt', 'takip etmek', 'folgın', ['Bitte {folgen} Sie mir!', 'Lütfen beni takip edin!']),
    V('begegnen', 'begegnet', 'ist begegnet', 'rastlamak, karşılaşmak', 'begeegnın', ['Ich bin gestern meiner Lehrerin {begegnet}.', 'Dün öğretmenime rastladım.']),
    V('wünschen', 'wünscht', 'hat gewünscht', 'dilemek', 'vünşın', ['Ich {wünsche} dir alles Gute!', 'Sana her şeyin en iyisini dilerim!']),
    V('verbieten', 'verbietet', 'hat verboten', 'yasaklamak', 'ferbiitın', ['Der Arzt {verbietet} mir das Rauchen.', 'Doktor bana sigarayı yasaklıyor.']),
    V('erlauben', 'erlaubt', 'hat erlaubt', 'izin vermek', 'erlaubın', ['Meine Eltern {erlauben} mir das nicht.', 'Annemle babam buna izin vermiyor.']),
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
    N('der', 'Einkaufswagen', 'Einkaufswagen', 'alışveriş arabası', 'aynkaufsvaagın', ['Ich brauche einen {Einkaufswagen}.', 'Bir alışveriş arabasına ihtiyacım var.'], { em: '🛒' }),
    N('der', 'Korb', 'Körbe', 'sepet', 'korp', ['Das Obst ist im {Korb}.', 'Meyveler sepette.'], { em: '🧺' }),
    N('die', 'Einkaufsliste', 'Einkaufslisten', 'alışveriş listesi', 'aynkaufsliste', ['Ich schreibe eine {Einkaufsliste}.', 'Alışveriş listesi yazıyorum.']),
    N('die', 'Quittung', 'Quittungen', 'makbuz, fiş', 'kvitung', ['Kann ich eine {Quittung} bekommen?', 'Makbuz alabilir miyim?']),
  ],
});

/** Wortschatz-Lektionen je Kapitel-ID. */
export const A2_KELIME: Record<string, Lesson[]> = {
  'a2-1': [gecmis, aile2, hayat],
  'a2-2': [donuslu, ayrilan1, ayrilan2, esya2],
  'a2-3': [dativ, yiyecek2, mutfak2, alisveris2],
};
