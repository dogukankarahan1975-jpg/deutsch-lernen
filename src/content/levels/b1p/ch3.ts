// B1+ – Bölüm 3: Uzun metinler (Lesestrategie, Hauptaussage, Details finden)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, phrase, pick, read, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const strategie = lesson({
  id: 'b1p-strategie',
  title: 'Okuma stratejisi',
  goal: 'Uzun bir metne nasıl yaklaşacağını öğreneceksin: önce başlık, sonra sorular, sonra anahtar kelimeler.',
  intro: [
    'Uzun bir metin görünce korkma! Her kelimeyi anlaman gerekmez.',
    'Bu derste uzun metinleri adım adım okumayı öğreneceksin: başlık, sorular, anahtar kelimeler.',
  ],
  words: [
    noun('ueberschrift', 'die', 'Überschrift', 'başlık', { pl: 'Überschriften', ok: 'üübırşrift' }),
    noun('text', 'der', 'Text', 'metin', { pl: 'Texte', ok: 'tekst' }),
    noun('absatz', 'der', 'Absatz', 'paragraf', { pl: 'Absätze', ok: 'apzats' }),
    noun('wort', 'das', 'Wort', 'kelime', { pl: 'Wörter', ok: 'vort' }),
    noun('stichwort', 'das', 'Stichwort', 'anahtar kelime', { pl: 'Stichwörter', ok: 'ştihvort' }),
    verb('markieren', 'markieren', 'işaretlemek', { ok: 'markiirın', forms: ['markiere', 'markiert'] }),
    adj('unbekannt', 'unbekannt', 'bilinmeyen', { ok: 'unbekant', forms: ['unbekannte', 'unbekannten'] }),
  ],
  known: ['Wohnungsschlüssel', 'Haustür', 'Amt', 'Kurses', 'wichtigen'],
  reuse: ['anzeige', 'nachricht', 'unterschrift'],
  skills: [{ id: 'lesestrategie', title: 'Uzun metinleri adım adım okumak', type: 'reading' }],
  explain: [
    {
      title: '4 adım',
      table: {
        head: ['adım', 'ne yaparsın?'],
        rows: [
          ['1. Başlığı oku', 'Konu ne? Kim için?'],
          ['2. Soruları oku', 'Ne arıyorum?'],
          ['3. Metne göz gezdir', 'Her kelimeyi değil, anahtar kelimeleri oku'],
          ['4. Önemli yerleri işaretle', 'tarih, sayı, isim, yer'],
        ],
      },
      tip: 'Bilmediğin bir kelime mi var? Önce **okumaya devam et** – çoğu zaman anlamı cümleden çıkar.',
    },
    {
      title: 'Bilinmeyen kelimeler',
      text: [
        'Uzun kelimelerin içinde çoğu zaman bildiğin parçalar vardır: `Wohnungsschlüssel` = `Wohnung` + `Schlüssel` (ev anahtarı).',
        'Son parça asıl anlamı verir: `Haus` + `Tür` = `Haustür` (evin kapısı).',
      ],
      tip: 'Bazı kelimeler Türkçeye benzer: `Bus`, `Taxi`, `Problem`, `Text`.',
    },
    {
      title: 'Metin türleri',
      table: {
        head: ['metin', 'ne ararsın?'],
        rows: [
          ['die Anzeige', 'fiyat, adres, telefon'],
          ['der Brief vom Amt', 'süre, ne yapmam gerekiyor?'],
          ['die Nachricht', 'kim, ne, nerede, ne zaman?'],
          ['die E-Mail', 'kim yazıyor, ne istiyor?'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Dikkat: benzer kelimeler',
      examples: [
        { de: 'die Überschrift', tr: 'başlık (metnin en üstünde)' },
        { de: 'die Unterschrift', tr: 'imza (formun en altında)' },
      ],
      tip: '`über` = üstünde, `unter` = altında – kelimeler de öyle: başlık üstte, imza altta.',
    },
  ],
  practice: ex(
    pick('Uzun bir metinde **önce** ne okursun?', ['Başlığı', 'Son cümleyi', 'Her kelimeyi tek tek'], 0, { lang: 'tr' }),
    pick('Bilmediğin bir kelime gördün. İlk ne yaparsın?', ['Okumaya devam ederim, belki anlamı cümleden çıkar', 'Hemen okumayı bırakırım', 'Metni baştan okurum'], 0, { lang: 'tr' }),
    meaning('Wohnungsschlüssel', ['ev anahtarı', 'ev sahibi', 'kira sözleşmesi'], 0),
    meaning('Haustür', ['evin kapısı', 'ev hayvanı', 'ev sahibi'], 0),
    meaning('Ich verstehe nicht jedes Wort, aber ich verstehe den Text.', ['Her kelimeyi anlamıyorum ama metni anlıyorum.', 'Metni hiç anlamıyorum.', 'Her kelimeyi anlıyorum ama metni anlamıyorum.'], 0),
    gap('Lesen Sie zuerst die ___.', ['Überschrift', 'Unterschrift', 'Rechnung'], 0, 'Önce başlığı okuyun.'),
    gap('Ich ___ die wichtigen Stellen.', ['markiere', 'markiert', 'markieren'], 0, 'Önemli yerleri işaretliyorum.'),
    pick('Bir ilanda genelde **ne** ararsın?', ['Fiyat, adres, telefon', 'Yazarın adını', 'Hava durumunu'], 0, { lang: 'tr' }),
    pick('Resmî bir mektupta en önemli bilgi hangisi?', ['Süre ve ne yapmam gerektiği', 'Kâğıdın rengi', 'Selamlama'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['Überschrift', 'başlık'],
      ['Absatz', 'paragraf'],
      ['Stichwort', 'anahtar kelime'],
      ['unbekannt', 'bilinmeyen'],
    ]),
    translate('Önemli yerleri işaretleyin!', ['Markieren Sie die wichtigen Stellen!', 'Vergessen Sie die wichtigen Stellen!', 'Lesen Sie nur die Überschrift!'], 0),
    order('Lesen Sie zuerst die Überschrift.', 'Önce başlığı okuyun.'),
    err('Lesen Sie zuerst die Unterschrift.', 4, 'Überschrift', 'Önce başlığı okuyun.', '`die Unterschrift` = imza, `die Überschrift` = başlık.'),
    read({ title: 'Bir duyuru', text: ['Deutschkurs für Frauen', 'Ab Montag gibt es im Rathaus einen neuen Deutschkurs.', 'Der Kurs ist nur für Frauen. Er ist am Montag und am Donnerstag.', 'Er dauert von 9 bis 11 Uhr.', 'Während des Kurses können die Kinder spielen.', 'Der Kurs kostet nur 20 Euro im Monat.', 'Anmeldung bis zum 15. März im Rathaus, Zimmer 4.'] }, [
      { q: 'Kurs kimler için?', opts: ['Sadece kadınlar için', 'Herkes için', 'Sadece çocuklar için'], a: 0 },
      { q: 'Kurs haftada kaç gün?', opts: ['İki gün', 'Beş gün', 'Bir gün'], a: 0 },
      { q: 'Kurs sırasında çocuklar ne yapabilir?', opts: ['Oynayabilir', 'Kursa katılabilir', 'Evde kalmalı'], a: 0 },
      { q: 'Kayıt nerede?', opts: ['Belediye binasında, 4 numaralı odada', 'Okulda', 'İnternette'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “başlık”', ['Überschrift'], { de: 'Die ___ heißt: „Deutschkurs für Frauen“.', tr: 'Başlık: “Kadınlar için Almanca kursu”.' }),
  ),
  review: ex(
    tf('Ich lese zuerst die Überschrift.', true, { tr: 'Önce başlığı okuyorum.' }),
    gap('Das Wort ist ___. Ich kenne es nicht.', ['unbekannt', 'wichtig', 'richtig'], 0, 'Bu kelime bilinmiyor. Onu tanımıyorum.'),
  ),
  test: ex(
    pick('Uzun bir metinde ilk adım hangisi?', ['Başlığı okumak', 'Bilinmeyen her kelimeyi aramak', 'Son paragrafı okumak'], 0, { lang: 'tr' }),
    meaning('Lesen Sie zuerst die Fragen.', ['Önce soruları okuyun.', 'Önce metni yazın.', 'Soruları en son okuyun.'], 0),
    gap('Der Text hat drei ___.', ['Absätze', 'Absatz', 'Stichwort'], 0, 'Metnin üç paragrafı var.'),
    translate('bilinmeyen kelime', ['das unbekannte Wort', 'das neue Wort', 'das alte Wort'], 0),
    compare(['Lesen Sie zuerst die Überschrift!', 'Lesen zuerst Sie die Überschrift!'], 0),
    typeIn('Kelimeyi yaz: “işaretlemek”', ['markieren'], { de: 'Ich möchte die wichtigen Wörter ___.', tr: 'Önemli kelimeleri işaretlemek istiyorum.' }),
  ),
  summary: [
    'Uzun metin: 1. başlık (`die Überschrift`) 2. sorular 3. anahtar kelimeler (`das Stichwort`) 4. işaretle (`markieren`)',
    'Her kelimeyi anlaman gerekmez! Uzun kelimeleri parçalara ayır: `Wohnung` + `Schlüssel`',
    '`die Überschrift` = başlık ≠ `die Unterschrift` = imza · `der Absatz` = paragraf · `das Wort` = kelime',
  ],
});

// ---------------------------------------------------------------------------
const hauptaussage = lesson({
  id: 'b1p-hauptaussage',
  title: 'Ana fikri bulmak',
  goal: 'Bir metnin ana fikrini bulmayı öğreneceksin: Bu metin kısaca ne anlatıyor?',
  intro: [
    'Bir metni okuduktan sonra kendine sor: “Bu metin **kısaca** ne anlatıyor?” Bu, ana fikirdir.',
    'Bu derste ana fikri bulmayı ve kısa bir cümleyle söylemeyi öğreneceksin.',
  ],
  words: [
    noun('thema', 'das', 'Thema', 'konu', { pl: 'Themen', ok: 'teema' }),
    noun('inhalt', 'der', 'Inhalt', 'içerik', { pl: 'Inhalte', ok: 'inhalt' }),
    phrase('es-geht-um', 'Es geht um …', 'Konu … hakkında.', { ok: 'es geet um' }),
    verb('zusammenfassen', 'zusammenfassen', 'özetlemek', { ok: 'tsuzamınfasın', forms: ['fasse zusammen', 'fasst zusammen', 'zusammengefasst'] }),
    noun('meldung', 'die', 'Meldung', 'kısa haber, bildirim', { pl: 'Meldungen', ok: 'meldung' }),
    adj('allgemein', 'allgemein', 'genel', { ok: 'algımayn' }),
  ],
  known: ['Textes', 'Fahrradwege'],
  reuse: ['text', 'ueberschrift', 'absatz'],
  skills: [{ id: 'hauptaussage', title: 'Ana fikri bulmak', type: 'reading' }],
  explain: [
    {
      title: 'Ana fikir nedir?',
      text: ['Ana fikir, metnin **en önemli** mesajıdır. Çoğu zaman **başlıkta**, **ilk paragrafta** ya da **son cümlede** bulursun.'],
      tip: 'Kendine sor: “Bu metni bir arkadaşıma **tek cümleyle** nasıl anlatırım?”',
    },
    {
      title: '`Es geht um …`',
      examples: [
        { de: 'In dem Text geht es um einen neuen Deutschkurs.', tr: 'Metin yeni bir Almanca kursu hakkında.' },
        { de: 'Das Thema ist: Wohnungen in der Stadt sind teuer.', tr: 'Konu: Şehirdeki evler pahalı.' },
        { de: 'Kurz gesagt: Die Mieten steigen.', tr: 'Kısacası: Kiralar artıyor.' },
      ],
      tip: '`Es geht um` + Akkusativ = Konu … hakkında.',
    },
    {
      title: 'Ana fikir mi, detay mı?',
      table: {
        head: ['ana fikir', 'detay'],
        rows: [
          ['Die Mieten steigen.', 'Eine Wohnung kostet 900 Euro.'],
          ['Der Kurs ist für Frauen.', 'Er beginnt um 9 Uhr.'],
        ],
        deCols: [0, 1],
      },
      tip: 'Detaylar ana fikri destekler: sayılar, tarihler, örnekler.',
    },
  ],
  practice: ex(
    read({ title: 'Kısa haber', text: ['Immer mehr Menschen fahren mit dem Fahrrad zur Arbeit.', 'In Köln fahren heute 20 Prozent mit dem Fahrrad, vor zehn Jahren waren es nur 10 Prozent.', 'Der Grund: Das Fahrrad ist billig, gesund und schnell.', 'Die Stadt baut deshalb neue Fahrradwege.', 'Aber viele Menschen mit Auto finden das nicht gut.'] }, [
      { q: 'Metnin ana fikri ne?', opts: ['Daha çok insan işe bisikletle gidiyor', 'Köln’de arabalar çok pahalı', 'Bisikletler tehlikeli'], a: 0 },
      { q: '“Yüzde 20” bir ana fikir mi, detay mı?', opts: ['Detay', 'Ana fikir'], a: 0 },
      { q: 'İnsanlar neden bisiklete biniyor?', opts: ['Ucuz, sağlıklı ve hızlı olduğu için', 'Arabaları olmadığı için', 'Şehir öyle istediği için'], a: 0 },
    ]),
    meaning('In dem Text geht es um einen neuen Deutschkurs.', ['Metin yeni bir Almanca kursu hakkında.', 'Metni yeni bir kursta okudum.', 'Kursun metni çok yeni.'], 0),
    meaning('Kurz gesagt: Die Mieten steigen.', ['Kısacası: Kiralar artıyor.', 'Kiralar kısa sürede düştü.', 'Kira sözleşmesi kısa.'], 0),
    gap('In dem Text geht es ___ das Wetter.', ['um', 'an', 'für'], 0, 'Metin hava durumu hakkında.'),
    gap('Kannst du den Text kurz ___?', ['zusammenfassen', 'zusammengefasst', 'fasst'], 0, 'Metni kısaca özetleyebilir misin?'),
    pick('Ana fikri genelde nerede bulursun?', ['Başlıkta, ilk ya da son cümlede', 'Sadece ortadaki sayılarda', 'Hiçbir yerde'], 0, { lang: 'tr' }),
    pick('Hangisi bir **ana fikir**?', ['Die Mieten in der Stadt steigen.', 'Die Wohnung hat 3 Zimmer.', 'Der Vermieter heißt Herr Weber.'], 0),
    match('Eşleştir.', [
      ['Thema', 'konu'],
      ['Inhalt', 'içerik'],
      ['zusammenfassen', 'özetlemek'],
      ['allgemein', 'genel'],
    ]),
    translate('Konu ne?', ['Was ist das Thema?', 'Wo ist das Thema?', 'Wer ist das Thema?'], 0),
    order('In dem Text geht es um die Miete.', 'Metin kira hakkında.'),
    err('In dem Text geht es an das Wetter.', 5, 'um', 'Metin hava hakkında.', '`Es geht um` + Akkusativ.'),
    read({ title: 'Kapıcıdan mektup', text: ['Liebe Mieter,', 'vom 3. bis 7. Juni wird die Heizung im Haus repariert.', 'In der Zeit gibt es kein Warmwasser.', 'Vielen Dank!', 'Ihr Hausmeister'] }, [
      { q: 'Mektubun ana fikri ne?', opts: ['Kalorifer tamir edilecek, sıcak su olmayacak', 'Kira artıyor', 'Kapıcı değişiyor'], a: 0 },
      { q: 'Ne zaman?', opts: ['3–7 Haziran arası', '3 Mayıs’ta', 'Her pazartesi'], a: 0 },
    ]),
    typeIn('Boşluğa doğru edatı yaz.', ['um'], { de: 'Es geht ___ die Arbeit.', tr: 'Konu iş hakkında.' }),
  ),
  review: ex(
    tf('In dem Text geht es um die Miete.', true, { tr: 'Metin kira hakkında.' }),
    gap('Das ___ ist: Die Preise steigen.', ['Thema', 'Absatz', 'Komma'], 0, 'Konu: Fiyatlar artıyor.'),
  ),
  test: ex(
    pick('Bir metni tek cümleyle anlatmak ne demek?', ['Özetlemek (zusammenfassen)', 'Çevirmek', 'Ezberlemek'], 0, { lang: 'tr' }),
    meaning('Was ist das Thema des Textes?', ['Metnin konusu ne?', 'Metni kim yazdı?', 'Metin ne kadar uzun?'], 0),
    gap('In der Meldung geht es ___ einen Unfall.', ['um', 'für', 'an'], 0, 'Haber bir kaza hakkında.'),
    translate('Kısacası: Fiyatlar artıyor.', ['Kurz gesagt: Die Preise steigen.', 'Kurz gesagt: Die Preise sinken.', 'Lang gesagt: Die Preise steigen.'], 0),
    compare(['Es geht um die Arbeit.', 'Es geht über die Arbeit.'], 0),
    typeIn('Kelimeyi yaz: “konu”', ['Thema'], { de: 'Das ___ ist wichtig.', tr: 'Konu önemli.' }),
  ),
  summary: [
    'Ana fikir = metnin en önemli mesajı: başlık, ilk paragraf, son cümle',
    '`Es geht um …` = Konu … hakkında · `das Thema` = konu · `Kurz gesagt: …` = Kısacası …',
    'Detaylar (sayı, tarih, isim) ana fikri destekler · `zusammenfassen` = özetlemek',
  ],
});

// ---------------------------------------------------------------------------
const details = lesson({
  id: 'b1p-details',
  title: 'Detayları bulmak',
  goal: 'Bir metinde aradığın bilgiyi hızlıca bulmayı öğreneceksin: tarih, saat, fiyat, yer, isim.',
  intro: [
    'Bazen bütün metni değil, sadece **bir bilgiyi** ararsın: Kurs ne zaman başlıyor? Ne kadar? Nerede?',
    'Bu derste metni hızlıca tarayıp detayları bulmayı öğreneceksin.',
  ],
  words: [
    noun('angabe', 'die', 'Angabe', 'bilgi, veri', { pl: 'Angaben', ok: 'angaabe' }),
    noun('fahrplan', 'der', 'Fahrplan', 'sefer tarifesi', { pl: 'Fahrpläne', ok: 'faarplaan' }),
    noun('oeffnungszeiten', 'die', 'Öffnungszeiten', 'açılış saatleri', { pl: '-', ok: 'öfnungstsaytın' }),
    noun('veranstaltung', 'die', 'Veranstaltung', 'etkinlik', { pl: 'Veranstaltungen', ok: 'feranştaltung' }),
    noun('eintritt', 'der', 'Eintritt', 'giriş (ücreti)', { pl: '-', ok: 'ayntrit' }),
    adj('kostenlos', 'kostenlos', 'ücretsiz', { ok: 'kostınloos' }),
  ],
  known: ['türkisches', 'deutsches', 'Familien'],
  reuse: ['bus', 'rathaus', 'park'],
  skills: [{ id: 'details-finden', title: 'Metinde detayları bulmak', type: 'reading' }],
  explain: [
    {
      title: 'Ne arıyorsun?',
      table: {
        head: ['soru', 'ne ararsın?', 'örnek'],
        rows: [
          ['Wann?', 'tarih, saat', '12. Mai, 9 Uhr'],
          ['Wo?', 'yer, adres', 'Rathaus, Zimmer 4'],
          ['Wie viel?', 'fiyat', '20 Euro, kostenlos'],
          ['Wer?', 'isim', 'Frau Weber'],
        ],
        deCols: [0, 2],
      },
      tip: 'Sayılar ve büyük harfle başlayan kelimeler metinde **göze çarpar** – onları ara!',
    },
    {
      title: 'İlanlar ve duyurular',
      examples: [
        { de: 'Veranstaltung im Park: Samstag, 14 Uhr', tr: 'Parkta etkinlik: cumartesi, saat 14' },
        { de: 'Der Eintritt ist kostenlos.', tr: 'Giriş ücretsiz.' },
        { de: 'Öffnungszeiten: Montag bis Freitag, 8 bis 18 Uhr', tr: 'Açılış saatleri: pazartesiden cumaya, 8’den 18’e kadar' },
      ],
    },
    {
      title: 'Sefer tarifesi',
      text: ['Sefer tarifesinde çok kısa yazılır: `ab` = kalkış, `an` = varış.'],
      table: {
        head: ['otobüs', 'kalkış', 'varış'],
        rows: [
          ['Bus 5', 'ab 8:10', 'an 8:35'],
          ['Bus 5', 'ab 8:40', 'an 9:05'],
          ['Bus 7', 'ab 9:00', 'an 9:20'],
        ],
        deCols: [0, 1, 2],
      },
    },
  ],
  practice: ex(
    read({ title: 'İlan', text: ['Veranstaltung für Familien', 'Wann? Samstag, 20. Juni, 14 bis 18 Uhr', 'Wo? Im Park an der Lindenstraße', 'Was? Musik, Spiele für Kinder, türkisches und deutsches Essen', 'Eintritt: kostenlos', 'Bei Regen im Rathaus.'] }, [
      { q: 'Etkinlik hangi gün?', opts: ['Cumartesi, 20 Haziran', 'Pazar, 20 Haziran', 'Cumartesi, 14 Haziran'], a: 0 },
      { q: 'Giriş ne kadar?', opts: ['Ücretsiz', '14 avro', '18 avro'], a: 0 },
      { q: 'Yağmur yağarsa etkinlik nerede?', opts: ['Belediye binasında', 'Parkta', 'Okulda'], a: 0 },
    ]),
    read({ title: 'Sefer tarifesi', text: ['Bus 5 – Bahnhof', 'ab 8:10 – an 8:35', 'ab 8:40 – an 9:05', 'ab 9:10 – an 9:35'] }, [
      { q: 'Saat 9’da istasyonda olmak istiyorsun. Hangi otobüse binmelisin?', opts: ['8:10 otobüsüne', '8:40 otobüsüne', '9:10 otobüsüne'], a: 0 },
      { q: 'Yolculuk kaç dakika sürüyor?', opts: ['25 dakika', '10 dakika', '35 dakika'], a: 0 },
    ]),
    meaning('Der Eintritt ist kostenlos.', ['Giriş ücretsiz.', 'Giriş pahalı.', 'Giriş yasak.'], 0),
    meaning('Öffnungszeiten: Montag bis Freitag', ['Açılış saatleri: pazartesiden cumaya', 'Pazartesi ve cuma kapalı', 'Sadece hafta sonu açık'], 0),
    gap('Der ___ ist kostenlos.', ['Eintritt', 'Fahrplan', 'Absatz'], 0, 'Giriş ücretsiz.'),
    gap('Die ___ im Formular sind falsch.', ['Angaben', 'Fahrpläne', 'Veranstaltungen'], 0, 'Formdaki bilgiler yanlış.'),
    pick('Bir ilanda “ne zaman?” sorusunun cevabını ararken neye bakarsın?', ['Tarih ve saate', 'Resimlere', 'Başlığın rengine'], 0, { lang: 'tr' }),
    pick('Sefer tarifesinde `ab` ne demek?', ['kalkış', 'varış', 'fiyat'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['Fahrplan', 'sefer tarifesi'],
      ['Eintritt', 'giriş'],
      ['kostenlos', 'ücretsiz'],
      ['Veranstaltung', 'etkinlik'],
    ]),
    translate('Giriş ücretsiz.', ['Der Eintritt ist kostenlos.', 'Der Eintritt ist teuer.', 'Die Angabe ist kostenlos.'], 0),
    order('Der Kurs beginnt am Montag um neun Uhr.', 'Kurs pazartesi saat dokuzda başlıyor.'),
    err('Der Eintritt ist kostenlose.', 3, 'kostenlos', 'Giriş ücretsiz.', 'Sıfat cümlenin sonunda ek almaz: `kostenlos`.'),
    typeIn('Kelimeyi yaz: “ücretsiz”', ['kostenlos'], { de: 'Der Eintritt ist ___.', tr: 'Giriş ücretsiz.' }),
  ),
  review: ex(
    tf('Der Eintritt ist kostenlos.', true, { tr: 'Giriş ücretsiz.' }),
    gap('Der ___ zeigt, wann der Bus kommt.', ['Fahrplan', 'Eintritt', 'Absatz'], 0, 'Sefer tarifesi otobüsün ne zaman geldiğini gösterir.'),
  ),
  test: ex(
    pick('Sefer tarifesinde `an` ne demek?', ['varış', 'kalkış', 'durak'], 0, { lang: 'tr' }),
    meaning('Veranstaltung für Familien', ['Aileler için etkinlik', 'Aileler için kurs', 'Aile sigortası'], 0),
    gap('Die ___ sind von 8 bis 18 Uhr.', ['Öffnungszeiten', 'Angaben', 'Fahrpläne'], 0, 'Açılış saatleri 8’den 18’e kadar.'),
    translate('Etkinlik cumartesi.', ['Die Veranstaltung ist am Samstag.', 'Die Veranstaltung war am Samstag.', 'Die Veranstaltung ist im Samstag.'], 0),
    compare(['Der Eintritt ist kostenlos.', 'Der Eintritt kostenlos ist.'], 0),
    typeIn('Kelimeyi yaz: “etkinlik”', ['Veranstaltung'], { de: 'Die ___ beginnt um 14 Uhr.', tr: 'Etkinlik saat 14’te başlıyor.' }),
  ),
  summary: [
    'Detay ararken: `Wann?` (tarih, saat) · `Wo?` (yer) · `Wie viel?` (fiyat) · `Wer?` (isim)',
    'Sayılar ve büyük harfle başlayan kelimeler göze çarpar – onları ara!',
    '`der Fahrplan` (`ab` = kalkış, `an` = varış) · `der Eintritt` · `kostenlos` · `die Öffnungszeiten` · `die Veranstaltung`',
  ],
});

export const B1P_CH3: ChapterDef = {
  id: 'b1p-3',
  title: 'Uzun metinler',
  description: 'Uzun metinleri adım adım okumak, ana fikri ve detayları bulmak.',
  topics: [{ id: 'b1p-3-1', title: 'Okuma', lessons: [strategie, hauptaussage, details] }],
};
