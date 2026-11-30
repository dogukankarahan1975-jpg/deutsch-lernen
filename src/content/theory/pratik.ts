// Konu anlatımı – Günlük hayat (Alltag): Hitap, Uhrzeit, Zahlen, Lesen, formelle Texte
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, steps, table, tip, warn, wrong } from './build';

export const PRATIK: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'okuma-kurallari',
    cat: 'pratik',
    level: 'Başlangıç',
    title: 'Okuma kuralları: Almanca nasıl okunur?',
    de: 'Aussprache und Lesen',
    short: 'Almanca yazıldığı gibi okunmaz: ei = ay, ie = uzun i, eu = oy, sch = ş, z = ts, w = v, v = f … Bütün kurallar bir sayfada.',
    key: [
      'Türkçeden farklı okunan harfler: **w** = v, **v** = f, **z** = ts, **j** = y, **s** (sesliden önce) = z.',
      'Harf grupları: **sch** = ş, **ei** = ay, **ie** = uzun i, **eu / äu** = oy, **ch** = h.',
      'Kelime başında **sp** = şp, **st** = şt: `Sport`, `Straße`.',
      'Kelime sonunda **b, d, g** sertleşir: `Hund` [hunt], `Tag` [tak].',
    ],
    sections: [
      sec(
        'Farklı okunan harfler',
        table(
          ['harf', 'okunuşu', 'örnek', 'okunuşu'],
          [
            ['w', 'v', 'Wasser', 'vasır'],
            ['v', 'f', 'Vater', 'fatır'],
            ['z', 'ts', 'Zug', 'tsuk'],
            ['j', 'y', 'Junge', 'yunge'],
            ['s (sesliden önce)', 'z', 'Sonne', 'zone'],
            ['h (sesliden sonra)', 'okunmaz, sesliyi uzatır', 'Uhr', 'uur'],
            ['ß', 'sert s', 'groß', 'groos'],
            ['ä', 'e', 'Käse', 'keeze'],
          ],
          { deCols: [2] },
        ),
        ex(['Wasser', 'su', 'okunuşu: vasır'], ['Vater', 'baba', 'okunuşu: fatır'], ['Zug', 'tren', 'okunuşu: tsuk']),
        tip('Her örnekteki 🔊 düğmesine dokunarak kelimeyi dinleyebilirsin.'),
      ),
      sec(
        'Harf grupları',
        table(
          ['yazılış', 'okunuşu', 'örnek', 'okunuşu'],
          [
            ['sch', 'ş', 'Schule', 'şule'],
            ['tsch', 'ç', 'tschüss', 'çüs'],
            ['ei', 'ay', 'nein', 'nayn'],
            ['ie', 'uzun i', 'Brief', 'briif'],
            ['eu, äu', 'oy', 'heute, Häuser', 'hoyte, hoyzır'],
            ['au', 'au', 'Haus', 'haus'],
            ['ch (e, i, ä, ö, ü\'den sonra)', 'ince h', 'ich, Milch', 'ih, milh'],
            ['ch (a, o, u, au\'dan sonra)', 'kalın h', 'acht, Buch', 'aht, buh'],
            ['chs', 'ks', 'sechs', 'zeks'],
            ['ck', 'k', 'Zucker', 'tsukır'],
            ['ng', 'burundan n', 'jung', 'yung'],
            ['sp, st (başta)', 'şp, şt', 'Sport, Straße', 'şport, ştrase'],
          ],
          { deCols: [2] },
        ),
        ex(['Schule', 'okul', 'okunuşu: şule'], ['nein', 'hayır', 'okunuşu: nayn'], ['Brief', 'mektup', 'okunuşu: briif'], ['heute', 'bugün', 'okunuşu: hoyte']),
        rule('En sık karışan ikili: **ei** = ay (`nein` [nayn]), **ie** = uzun i (`Brief` [briif]).'),
      ),
      sec(
        'Uzun ve kısa sesliler',
        list(
          'Sesliden sonra **h** varsa uzun: `Uhr` [uur], `Sohn` [zoon].',
          '**Çift sesli** uzun: `Tee` [tee].',
          '**ie** uzun: `vier` [fiir].',
          'Tek ünsüzden önce çoğu zaman uzun: `Name` [naame], `gut` [guut].',
          'Çift ünsüzden (**tt, ss, mm, nn, ck**) önce kısa: `Mutter` [mutır], `Bett` [bet].',
        ),
        ex(['der Sohn – die Sonne', 'oğul – güneş', 'okunuşu: zoon – zone. Uzun o ve kısa o.']),
      ),
      sec(
        'Kelime sonları',
        list(
          '**-er** = ır: `Vater` [fatır]',
          '**-e** = hafif e: `Schule` [şule]',
          '**-en** = ın: `lernen` [lernın]',
          '**-el** = ıl: `Apfel` [apfıl]',
          '**-ig** = ih: `zwanzig` [tsvantsih]',
          'Sonda **b, d, g** = p, t, k: `gelb` [gelp], `Hund` [hunt], `Tag` [tak]',
        ),
        tip('Yazı değişmez, sadece okunuş sertleşir. Türkçedeki kitap → kitabı gibi: `Hund` [hunt] ama `Hunde` [hunde].'),
      ),
      sec(
        'Vurgu',
        p('Almancada vurgu çoğu zaman **ilk hecededir**: **Va**ter, **Mut**ter, **Schu**le. Ayrılabilen fiillerde vurgu ön ektedir: **an**rufen. `be-, ver-, ge-` gibi ön eklerde vurgu yoktur: be**zah**len.'),
        tip('Okunuş satırlarını derslerde görmek için: **Ayarlar → Okunuş**.'),
      ),
      sec(
        'Yabancı kelimeler',
        list(
          '**x** = ks: `Taxi` [taksi]',
          '**qu** = kv: `Quittung` [kvitung]',
          '**ph** = f: `Alphabet` [alfabet]',
          '**th** = t: `Apotheke` [apoteke]',
          '**-tion** = tsyon: `Information` [informatsyon]',
          '**c** = k: `Café` [kafe], `Computer` [kompyutır]',
        ),
      ),
      sec(
        'Sık yapılan okuma hataları',
        table(
          ['yazılış', 'yanlış okuma', 'doğru okuma'],
          [
            ['nein', 'ne-in', 'nayn'],
            ['Brief', 'brayf', 'briif'],
            ['Zug', 'zug', 'tsuk'],
            ['Wasser', 'vas-ser (w = w)', 'vasır'],
            ['Vater', 'vatır', 'fatır'],
            ['Straße', 'strase', 'ştrase'],
          ],
          { deCols: [0] },
        ),
      ),
    ],
    confuse: [{ id: 'sayilar', why: 'Sayıları okumak: einundzwanzig.' }],
    lessons: ['b-alfabe', 'b-harf-farkli', 'b-umlaut', 'b-harf-grup', 'b-oku-uzun', 'b-oku-son', 'b-oku-sert', 'b-oku-grup', 'b-oku-vurgu', 'b-oku-yabanci'],
    known: ['Sohn', 'Bett', 'vier', 'gelb', 'sport', 'anrufen', 'bezahlen'],
    keywords: ['okuma', 'okunuş', 'Aussprache', 'harfler', 'ei', 'ie', 'sch', 'Umlaut', 'telaffuz'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'sayilar',
    cat: 'pratik',
    level: 'Başlangıç',
    title: 'Sayılar: einundzwanzig, hundert, tausend',
    de: 'Die Zahlen',
    short: 'Almancada 21 = einundzwanzig: önce birler, sonra onlar! Fiyat: 3,50 € = drei Euro fünfzig.',
    key: [
      '13-19: birler + **-zehn**: `dreizehn` (13), `siebzehn` (17).',
      '21-99: **önce birler**, sonra `und`, sonra onlar: `einundzwanzig` (21 = "bir ve yirmi").',
      'Sayılar **bitişik** yazılır: `dreihundertfünfundvierzig` (345).',
      'Ondalık için **virgül**, binler için **nokta**: `3,50 €` – `1.000`.',
    ],
    sections: [
      sec(
        '0-20',
        table(
          ['sayı', 'Almanca', 'sayı', 'Almanca'],
          [
            ['0', 'null', '11', 'elf'],
            ['1', 'eins', '12', 'zwölf'],
            ['2', 'zwei', '13', 'dreizehn'],
            ['3', 'drei', '14', 'vierzehn'],
            ['4', 'vier', '15', 'fünfzehn'],
            ['5', 'fünf', '16', 'se{ch}zehn'],
            ['6', 'sechs', '17', 'sie{b}zehn'],
            ['7', 'sieben', '18', 'achtzehn'],
            ['8', 'acht', '19', 'neunzehn'],
            ['9', 'neun', '20', 'zwanzig'],
            ['10', 'zehn', '', ''],
          ],
          { deCols: [1, 3] },
        ),
        warn('Dikkat: `sechzehn` (16) ve `siebzehn` (17) kısalır: sechs → **sech**zehn, sieben → **sieb**zehn. `sechzig` (60) ve `siebzig` (70) de öyle.'),
      ),
      sec(
        'Onlar',
        table(
          ['sayı', 'Almanca', 'sayı', 'Almanca'],
          [
            ['10', 'zehn', '60', 'sechzig'],
            ['20', 'zwanzig', '70', 'siebzig'],
            ['30', 'drei{ß}ig', '80', 'achtzig'],
            ['40', 'vierzig', '90', 'neunzig'],
            ['50', 'fünfzig', '100', 'hundert'],
          ],
          { deCols: [1, 3] },
        ),
        rule('Onlar **-zig** ile biter. Tek istisna: `dreißig` (30) **-ßig** ile yazılır.'),
      ),
      sec(
        '21-99: önce birler!',
        p('Türkçede "yirmi bir" deriz: önce onlar, sonra birler. Almancada **tersi**: önce birler, sonra `und` (ve), sonra onlar – "bir ve yirmi".'),
        table(
          ['sayı', 'Almanca', 'kelime kelime'],
          [
            ['21', 'ein{und}zwanzig', 'bir ve yirmi'],
            ['35', 'fünf{und}dreißig', 'beş ve otuz'],
            ['47', 'sieben{und}vierzig', 'yedi ve kırk'],
            ['58', 'acht{und}fünfzig', 'sekiz ve elli'],
            ['99', 'neun{und}neunzig', 'dokuz ve doksan'],
          ],
          { deCols: [1] },
        ),
        tip('Telefon numarası ya da fiyat duyarken bu sıra çok önemli: `dreiundsechzig` = 63, 36 değil!'),
        ex(['einundzwanzig', 'yirmi bir'], ['fünfunddreißig', 'otuz beş'], ['achtundfünfzig', 'elli sekiz']),
      ),
      sec(
        'Yüzler ve binler',
        list(
          '`hundert` ya da `einhundert` (100), `zweihundert` (200), `dreihundertfünfundvierzig` (345)',
          '`tausend` (1.000), `zweitausend` (2.000), `zehntausend` (10.000)',
          '`eine Million` (1.000.000)',
        ),
        rule('Bütün sayı **tek kelime** yazılır: 1.234 = `tausendzweihundertvierunddreißig`.'),
        ex(['zweihundert', 'iki yüz'], ['tausend', 'bin']),
      ),
      sec(
        'Fiyatlar ve virgül',
        p('Almancada ondalık için **virgül** (,), binler için **nokta** (.) kullanılır – Türkçedeki gibi.'),
        ex(
          ['[s:Das] [v:kostet] [a:drei Euro fünfzig].', 'Bu üç avro elli.', '3,50 €'],
          ['neunundneunzig Cent', 'doksan dokuz sent', '0,99 €'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['zwanzigeins', 'einundzwanzig', '21: önce birler, sonra onlar.'],
          ['sechszehn', 'sechzehn', '16: **s** düşer.'],
          ['dreizig', 'dreißig', '30: **ß** ile.'],
          ['einsundzwanzig', 'einundzwanzig', '`eins` + `und` → `ein`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'saat-tarih', why: 'Saat, gün ve tarih söylemek.' },
      { id: 'okuma-kurallari', why: 'Almanca okuma kuralları.' },
    ],
    lessons: ['b-sayi1', 'b-sayi2', 'b-sayi3', 'b-sayi4', 'a1-preise', 'a1-alter'],
    known: ['einhundert', 'zweihundert', 'dreihundertfünfundvierzig', 'tausend', 'zweitausend', 'zehntausend', 'Million', 'tausendzweihundertvierunddreißig', 'Euro', 'Cent', 'kostet', 'dreiundsechzig', 'fünfunddreißig', 'siebenundvierzig', 'sechzig', 'siebzig', 'vierzig', 'neunzig', 'achtundfünfzig'],
    keywords: ['Zahlen', 'sayılar', 'einundzwanzig', 'hundert', 'tausend', 'fiyat', 'Euro'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'du-sie',
    cat: 'pratik',
    level: 'A1',
    title: 'du mu, Sie mi? Hitap',
    de: 'Duzen und Siezen',
    short: 'Aile, arkadaş ve çocuklara du; yabancılara, doktora, memura, işte büyüklere Sie. Sie her zaman büyük harfle.',
    key: [
      '`du` (sen): aile, arkadaşlar, çocuklar. `Sie` (siz): yabancılar, resmî yerler, iş yerinde çoğu zaman.',
      '`Sie` **büyük harfle** yazılır ve fiil `sie` (onlar) gibi çekilir: `Sie kommen`, `Sie haben`.',
      '`Sie` dediğin kişiye **soyadıyla** hitap edilir: `Guten Tag, Frau Müller!`',
      'Emin değilsen **Sie** söyle. `du`ya geçmeyi genelde büyük olan önerir.',
    ],
    sections: [
      sec(
        'Türkçe ile karşılaştırma',
        p('Türkçede de **sen** ve **siz** vardır: yaşlılara, öğretmene, doktora "siz" deriz. Almancada da öyle: `du` = sen, `Sie` = siz (kibar). Ama Almancada "siz" daha **resmîdir**: komşuya bile yıllarca `Sie` denebilir.'),
        cmp(
          { title: '`du` (sen)', ex: [['[k:Wie] [v:heißt] [s:du]?', 'Adın ne?']] },
          { title: '`Sie` (siz)', ex: [['[k:Wie] [v:heißen] [s:Sie]?', 'Adınız ne?']] },
        ),
      ),
      sec(
        'Kime du, kime Sie?',
        list(
          '**du**: aile, akrabalar, arkadaşlar, çocuklar; gençler kendi aralarında.',
          '**Sie**: yabancılar, satıcılar, doktor, memur, öğretmen, ev sahibi, çoğu zaman komşular ve iş yerinde amirler.',
          '**ihr**: birden fazla kişiye `du` diyorsan: `Kommt ihr mit?` (Siz de geliyor musunuz? – arkadaşlara)',
        ),
        tip('Emin değilsen `Sie` söyle. Yanlışlıkla `Sie` demek kaba değildir; yanlışlıkla `du` demek kaba olabilir.'),
      ),
      sec(
        'Fiil ve kelimeler nasıl değişir?',
        table(
          ['', 'du', 'Sie'],
          [
            ['soru', 'Wie heißt du?', 'Wie heißen Sie?'],
            ['rica', 'Kannst du mir helfen?', 'Können Sie mir helfen?'],
            ['iyelik', 'Ist das dein Auto?', 'Ist das Ihr Auto?'],
            ['hâl hatır', 'Wie geht es dir?', 'Wie geht es Ihnen?'],
            ['emir', 'Komm bitte!', 'Kommen Sie bitte!'],
          ],
          { deCols: [1, 2] },
        ),
        rule('`Sie` ile fiil hep **-en** ile biter (çoğul gibi): `Sie kommen, Sie haben, Sie sind`. Bütün biçimleri büyük harfle: `Sie, Ihnen, Ihr`.'),
      ),
      sec(
        'Selamlaşma ve hitap',
        ex(
          ['Guten Tag, Herr Schmidt!', 'İyi günler, Bay Schmidt!'],
          ['Hallo, Ayşe! [k:Wie] [v:geht] [s:es] [d:dir]?', 'Merhaba Ayşe! Nasılsın?'],
          ['Guten Tag, Frau Müller! [k:Wie] [v:geht] [s:es] [d:Ihnen]?', 'İyi günler, Bayan Müller! Nasılsınız?'],
        ),
        rule('`Sie` ile **soyadı**: `Frau Müller`, `Herr Schmidt`. `du` ile **ad**: `Ayşe`, `Ali`.'),
      ),
      sec(
        'du\'ya geçmek',
        p('Bir süre sonra karşındaki "du diyelim mi?" diye önerebilir. Genelde **büyük olan** ya da iş yerinde **amir** önerir. Kabul edersen kendi adını söylersin: `Gern! Ich bin Ayşe.`'),
        ex(['[v:Wollen] [s:wir] du [v:sagen]?', 'Birbirimize "sen" diyelim mi?'], ['Gern! [s:Ich] [v:bin] Ayşe.', 'Memnuniyetle! Ben Ayşe.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Wie heißt Sie?', '[k:Wie] [v:heißen] [s:Sie]?', '`Sie` ile fiil `-en` ile biter.'],
          ['Ist das dein Auto, Frau Müller?', '[v:Ist] [s:das] Ihr Auto, Frau Müller?', '`Sie` dediğin kişiye `Ihr` (sizin).'],
          ['Können sie mir helfen?', '[v:Können] [s:Sie] [d:mir] [v:helfen]?', 'Kibar `Sie` her zaman büyük harfle yazılır.'],
          ['Hallo, Herr Schmidt! Wie geht es dir?', 'Guten Tag, Herr Schmidt! [k:Wie] [v:geht] [s:es] [d:Ihnen]?', 'Soyadıyla hitap ettiğin kişiye `Sie / Ihnen`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'zamirler', why: '`du – dich – dir`, `Sie – Ihnen`.' },
      { id: 'emir', why: '`Komm!` – `Kommen Sie!`' },
      { id: 'iyelik', why: '`dein` – `Ihr`.' },
      { id: 'kibar-rica', why: '`Könnten Sie …?`: kibar rica.' },
    ],
    lessons: ['b-du-bist', 'b-nasilsin', 'a1-heissen', 'a1-zamirler'],
    known: ['komm', 'gern'],
    keywords: ['du', 'Sie', 'siezen', 'duzen', 'hitap', 'sen siz', 'Herr', 'Frau'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'saat-tarih',
    cat: 'pratik',
    level: 'A1',
    title: 'Saat, gün ve tarih',
    de: 'Uhrzeit und Datum',
    short: 'Resmî saat (20:30 = zwanzig Uhr dreißig) ve günlük saat (halb neun = 8:30!). Tarih: am dritten Mai.',
    key: [
      'İki türlü saat söylenir: **resmî** (tren, randevu: `zwanzig Uhr dreißig`) ve **günlük** (`halb neun`).',
      'Dikkat: `halb neun` = **8:30** (dokuza yarım saat var), 9:30 değil!',
      '`Viertel nach acht` = 8:15 – `Viertel vor neun` = 8:45.',
      'Tarih için sıra sayısı: `am dritten Mai` (3 Mayıs\'ta), `Heute ist der dritte Mai.`',
    ],
    sections: [
      sec(
        'Saati sormak',
        ex(
          ['[k:Wie spät] [v:ist] [s:es]?', 'Saat kaç?'],
          ['[k:Wie viel Uhr] [v:ist] [s:es]?', 'Saat kaç?'],
          ['[k:Um wie viel Uhr] [v:beginnt] [s:der Kurs]?', 'Kurs saat kaçta başlıyor?'],
          ['[s:Es] [v:ist] [t:acht Uhr].', 'Saat sekiz.'],
        ),
      ),
      sec(
        'Resmî saat',
        p('Tren, otobüs, randevu ve haberlerde **24 saat** kullanılır. Önce saat, sonra `Uhr`, sonra dakika söylenir:'),
        table(
          ['yazı', 'okunuşu'],
          [
            ['8:00', 'acht Uhr'],
            ['14:30', 'vierzehn Uhr dreißig'],
            ['20:15', 'zwanzig Uhr fünfzehn'],
            ['7:05', 'sieben Uhr fünf'],
          ],
          { deCols: [1] },
        ),
      ),
      sec(
        'Günlük saat',
        table(
          ['saat', 'Almanca', 'Türkçe'],
          [
            ['8:05', 'fünf nach acht', 'sekizi beş geçiyor'],
            ['8:15', 'Viertel nach acht', 'sekizi çeyrek geçiyor'],
            ['8:20', 'zwanzig nach acht', 'sekizi yirmi geçiyor'],
            ['8:30', 'halb neun', 'sekiz buçuk'],
            ['8:45', 'Viertel vor neun', 'dokuza çeyrek var'],
            ['8:50', 'zehn vor neun', 'dokuza on var'],
          ],
          { deCols: [1] },
        ),
        warn('**halb** bir **sonraki** saate göre söylenir: `halb neun` = 8:30 (dokuza yarım saat var). "Sekiz buçuk" diye düşünüp `halb acht` deme – o 7:30 demektir!'),
        rule('`nach` = geçiyor, `vor` = var, `Viertel` = çeyrek, `halb` = yarım (sonraki saatin yarısı).'),
      ),
      sec(
        'Günler ve günün bölümleri',
        list(
          '`am Montag` (pazartesi günü), `am Wochenende` (hafta sonu)',
          '`am Morgen` / `morgens` (sabah / sabahları), `am Mittag`, `am Nachmittag`, `am Abend` / `abends`, `in der Nacht` / `nachts`',
          '`heute` (bugün), `morgen` (yarın), `gestern` (dün), `übermorgen` (öbür gün), `vorgestern` (evvelsi gün)',
        ),
        warn('`morgen` = yarın, `der Morgen` = sabah. `morgen früh` = yarın sabah.'),
      ),
      sec(
        'Tarih: sıra sayıları',
        p('Tarihte **sıra sayıları** kullanılır: 1-19 için **-te**, 20\'den sonra **-ste**. Düzensizler: `erste` (1.), `dritte` (3.), `siebte` (7.).'),
        table(
          ['yazı', 'okunuşu', 'Türkçe'],
          [
            ['1.', 'der erste', 'birinci'],
            ['2.', 'der zweite', 'ikinci'],
            ['3.', 'der dritte', 'üçüncü'],
            ['4.', 'der vierte', 'dördüncü'],
            ['7.', 'der siebte', 'yedinci'],
            ['19.', 'der neunzehnte', 'on dokuzuncu'],
            ['20.', 'der zwanzigste', 'yirminci'],
            ['31.', 'der einunddreißigste', 'otuz birinci'],
          ],
          { deCols: [1] },
        ),
        ex(
          ['[t:Heute] [v:ist] [s:der dritte Mai].', 'Bugün 3 Mayıs.'],
          ['[s:Ich] [v:habe] [t:am zwölften März] [a:Geburtstag].', '12 Mart\'ta doğum günüm var.'],
        ),
        rule('"… tarihinde" (ne zaman?) için `am` + sıra sayısı + **-en**: `am dritten Mai`, `am ersten Januar`.'),
      ),
      sec(
        'Yıllar',
        p('1100 ile 1999 arasındaki yıllar **yüzlük** okunur: 1972 = `neunzehnhundertzweiundsiebzig` (on dokuz yüz yetmiş iki). 2000\'den sonra normal sayı gibi: 2024 = `zweitausendvierundzwanzig`.'),
        ex(['[s:Ich] [v:bin] [t:1972] [v:geboren].', '1972\'de doğdum.', 'Okunuşu: neunzehnhundertzweiundsiebzig.']),
        tip('Yıldan önce `in` kullanılmaz: `Ich bin 1972 geboren.` ya da `im Jahr 1972`.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['8:30 = halb acht', '8:30 = halb neun', '`halb` bir sonraki saate göre: dokuza yarım saat var → `halb neun`.'],
          ['Ich habe am drei Mai Geburtstag.', '[s:Ich] [v:habe] [t:am dritten Mai] [a:Geburtstag].', 'Tarihte sıra sayısı: `am dritten`.'],
          ['Der Kurs beginnt am acht Uhr.', '[s:Der Kurs] [v:beginnt] [t:um acht Uhr].', 'Saat için `um`.'],
          ['Wie viel Uhr ist?', '[k:Wie viel Uhr] [v:ist] [s:es]?', '`es` eksik olamaz.'],
        ),
      ),
    ],
    confuse: [
      { id: 'edat-zaman', why: '`um, am, im`: zaman edatları.' },
      { id: 'sayilar', why: 'Sayılar: einundzwanzig.' },
    ],
    lessons: ['a1-uhrzeit', 'a1-tage', 'a1-monate', 'a1-termin'],
    known: ['erste', 'ersten', 'zweite', 'dritte', 'dritten', 'vierte', 'siebte', 'neunzehnte', 'zwanzigste', 'einunddreißigste', 'zwölften', 'geboren', 'neunzehnhundertzweiundsiebzig', 'zweitausendvierundzwanzig', 'übermorgen', 'vorgestern', 'Viertel', 'halb'],
    keywords: ['Uhrzeit', 'Datum', 'saat', 'tarih', 'halb', 'Viertel', 'am dritten', 'yıl', 'gün'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'resmi-yazi',
    cat: 'pratik',
    level: 'B1',
    title: 'Resmî e-posta ve mektup',
    de: 'Formelle E-Mails und Briefe',
    short: 'Sehr geehrte Frau …, ilk satır küçük harfle, kibar rica, Mit freundlichen Grüßen. Resmî yazının bütün kalıpları.',
    key: [
      'Hitap: `Sehr geehrte Frau Müller,` – `Sehr geehrter Herr Schmidt,` – adı bilmiyorsan `Sehr geehrte Damen und Herren,`',
      'Hitaptan sonra **virgül**; sonraki satır **küçük harfle** başlar: `ich schreibe Ihnen, weil …`',
      'Kapanış: `Mit freundlichen Grüßen` (virgül yok) ve altına adın.',
      '`Sie, Ihnen, Ihr` her zaman **büyük harfle** yazılır.',
    ],
    sections: [
      sec(
        'Bir resmî e-postanın bölümleri',
        steps(
          '**Betreff** (konu): kısa ve açık. `Betreff: Termin am 3. Mai`',
          '**Hitap**: `Sehr geehrte Frau Müller,`',
          '**Giriş**: neden yazıyorsun? `ich schreibe Ihnen, weil …`',
          '**Asıl konu**: rica, soru ya da şikâyet.',
          '**Kapanış cümlesi**: `Vielen Dank im Voraus.` (Şimdiden teşekkürler.)',
          '**Selam ve ad**: `Mit freundlichen Grüßen` – altına `Ayşe Demir`',
        ),
      ),
      sec(
        'Hitap: kime, nasıl?',
        table(
          ['kime?', 'hitap'],
          [
            ['kadın, adı biliniyor', 'Sehr geehrte Frau Demir,'],
            ['erkek, adı biliniyor', 'Sehr geehrter Herr Schmidt,'],
            ['adı bilinmiyor', 'Sehr geehrte Damen und Herren,'],
            ['tanıdık, yarı resmî', 'Liebe Frau Weber, / Lieber Herr Becker,'],
            ['arkadaş', 'Liebe Ayşe, / Hallo Ayşe,'],
          ],
          { deCols: [1] },
        ),
        warn('`Frau` için `geehrte` (-e), `Herr` için `geehrter` (-er). Sıfat ekleri burada da çalışır!'),
      ),
      sec(
        'Hazır cümleler',
        list(
          'Giriş: `ich schreibe Ihnen, weil …` (… olduğu için size yazıyorum) – `vielen Dank für Ihre E-Mail.`',
          'Rica: `Ich möchte Sie bitten, …` – `Könnten Sie mir bitte … schicken?`',
          'Soru: `Ich möchte wissen, ob …` – `Können Sie mir sagen, wann …?`',
          'Ek: `Im Anhang finden Sie …` (Ekte … bulabilirsiniz.)',
          'Kapanış: `Vielen Dank im Voraus.` – `Ich freue mich auf Ihre Antwort.` (Cevabınızı bekliyorum.)',
        ),
      ),
      sec(
        'Örnek e-posta',
        ex(
          ['Betreff: Termin beim Arzt', 'Konu: Doktor randevusu'],
          ['Sehr geehrte Frau Weber,', 'Sayın Bayan Weber,'],
          ['[s:ich] [v:möchte] [a:einen Termin] [v:vereinbaren].', 'Randevu almak istiyorum.', 'Hitaptan sonra küçük harfle başlar.'],
          ['[v:Hätten] [s:Sie] [t:am Montag] [t:um 10 Uhr] [a:Zeit]?', 'Pazartesi saat 10\'da vaktiniz var mıydı?'],
          ['Vielen Dank im Voraus.', 'Şimdiden teşekkürler.'],
          ['Mit freundlichen Grüßen', 'Saygılarımla'],
        ),
      ),
      sec(
        'Biçim kuralları',
        list(
          '**Sie, Ihnen, Ihr** büyük harfle.',
          'Hitaptan sonra virgül, sonraki satır küçük harf (`ich …`).',
          '`Mit freundlichen Grüßen`den sonra **virgül yok**.',
          'Kısaltma (`MfG`) resmî yazıda **kullanılmaz**.',
          'Kibar biçimler kullan: `könnten, würden, hätten`.',
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Sehr geehrte Herr Schmidt,', 'Sehr geehrter Herr Schmidt,', '`Herr` ile `geehrter`.'],
          ['Sehr geehrte Damen und Herren, Ich schreibe Ihnen …', 'Sehr geehrte Damen und Herren, ich schreibe Ihnen …', 'Virgülden sonra küçük harf: `ich`.'],
          ['Können sie mir helfen?', '[v:Können] [s:Sie] [d:mir] [v:helfen]?', 'Kibar `Sie` büyük harfle.'],
          ['Mit freundlichen Grüßen,', 'Mit freundlichen Grüßen', 'Kapanıştan sonra virgül yok.'],
        ),
      ),
    ],
    confuse: [
      { id: 'kibar-rica', why: '`Könnten Sie …?`: kibar rica.' },
      { id: 'du-sie', why: '`Sie, Ihnen, Ihr` büyük harfle.' },
      { id: 'nominal', why: 'Resmî mektupların dili.' },
      { id: 'sifat-ekleri', why: '`geehrte Frau`, `geehrter Herr`: sıfat ekleri.' },
    ],
    lessons: ['a2-email', 'b1-formell', 'b1-beschwerde', 'b1-amtsbrief'],
    known: ['Betreff', 'geehrte', 'geehrter', 'Damen', 'Herren', 'Anhang', 'Voraus', 'Grüßen', 'freundlichen', 'vereinbaren', 'MfG', 'liebe', 'lieber'],
    keywords: ['formelle E-Mail', 'resmî yazı', 'mektup', 'Sehr geehrte', 'Mit freundlichen Grüßen', 'Betreff', 'e-posta'],
  },
];
