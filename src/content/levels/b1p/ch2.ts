// B1+ – Bölüm 2: Dilbilgisi tekrarı (alle Fälle, alle Zeiten, komplexe Sätze)
import type { ChapterDef } from '../../types';
import { adv, compare, err, ex, gap, match, meaning, noun, order, phrase, pick, read, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const kasus = lesson({
  id: 'b1p-kasus',
  title: 'Hâller bir arada',
  goal: 'Nominativ, Akkusativ, Dativ ve Genitiv’i karışık cümlelerde tanıyıp doğru kullanacaksın.',
  intro: [
    'Almancada isimler cümledeki görevine göre değişir: `der Mann`, `den Mann`, `dem Mann`, `des Mannes`. Bunları ayrı ayrı öğrendin.',
    'Bu derste hepsini bir arada tekrar edeceksin – Türkçedeki hâl ekleriyle karşılaştırarak.',
  ],
  words: [
    verb('leihen', 'leihen', 'ödünç vermek', { ok: 'layın', forms: ['leihe', 'leihst', 'leiht', 'geliehen'] }),
    verb('danken', 'danken', 'teşekkür etmek', { ok: 'dankın', forms: ['dankt', 'gedankt'] }),
    verb('gratulieren', 'gratulieren', 'tebrik etmek, kutlamak', { ok: 'gratuliirın', forms: ['gratuliere', 'gratuliert'] }),
    verb('fehlen', 'fehlen', 'eksik olmak; (birine) özlenmek', { ok: 'feelın', forms: ['fehle', 'fehlst', 'gefehlt'] }),
    noun('werkzeug', 'das', 'Werkzeug', 'alet', { pl: 'Werkzeuge', ok: 'verktsoyk', em: '🔧' }),
    noun('bohrmaschine', 'die', 'Bohrmaschine', 'matkap', { pl: 'Bohrmaschinen', ok: 'boormaşiine' }),
  ],
  known: ['wessen', 'Patientin'],
  reuse: ['geben', 'schenken', 'zeigen', 'erklaeren', 'helfen', 'gehoeren'],
  skills: [{ id: 'kasus-mix', title: 'Hâller bir arada: kim, kimi, kime, kimin', type: 'grammar' }],
  explain: [
    {
      title: 'Dört hâl, dört soru',
      table: {
        head: ['hâl', 'soru', 'Türkçe', 'örnek'],
        rows: [
          ['Nominativ', 'Wer? Was?', 'kim? ne?', 'der Mann'],
          ['Akkusativ', 'Wen? Was?', 'kimi? neyi?', 'den Mann'],
          ['Dativ', 'Wem?', 'kime?', 'dem Mann'],
          ['Genitiv', 'Wessen?', 'kimin?', 'des Mannes'],
        ],
        deCols: [1, 3],
      },
      tip: 'Türkçede ek ismin sonuna gelir: adam → adamı → adama → adamın. Almancada çoğu zaman **artikel** değişir.',
    },
    {
      title: 'Artikeller bir arada',
      table: {
        head: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
        rows: [
          ['kim?', 'der', 'die', 'das', 'die'],
          ['kimi?', 'den', 'die', 'das', 'die'],
          ['kime?', 'dem', 'der', 'dem', 'den'],
          ['kimin?', 'des', 'der', 'des', 'der'],
        ],
        deCols: [1, 2, 3, 4],
      },
      tip: 'Dativ çoğulda isme **-n** eklenir: `den Kindern`. Genitiv’de eril ve nötr isimlere **-s** eklenir: `des Mannes`.',
    },
    {
      title: 'Kime + neyi: iki nesne',
      text: ['Bazı fiillerde hem **kime** (Dativ) hem **neyi** (Akkusativ) vardır: `geben`, `schenken`, `zeigen`, `leihen`, `erklären`.'],
      examples: [
        { de: 'Ich gebe dem Kind einen Apfel.', tr: 'Çocuğa bir elma veriyorum.' },
        { de: 'Kannst du mir deine Bohrmaschine leihen?', tr: 'Bana matkabını ödünç verebilir misin?' },
        { de: 'Der Arzt erklärt der Patientin den Befund.', tr: 'Doktor hastaya sonucu açıklıyor.' },
      ],
      tip: 'Sıra çoğu zaman: önce **kime** (Dativ), sonra **neyi** (Akkusativ).',
    },
    {
      title: 'Hep Dativ alan fiiller',
      examples: [
        { de: 'Ich danke dir.', tr: 'Sana teşekkür ederim.' },
        { de: 'Wir gratulieren unserer Nachbarin zum Geburtstag.', tr: 'Komşumuzun doğum gününü kutluyoruz.' },
        { de: 'Das Buch gehört meinem Sohn.', tr: 'Kitap oğluma ait.' },
        { de: 'Du fehlst mir.', tr: 'Seni özlüyorum. (Bana eksiksin.)' },
      ],
      tip: '`helfen`, `danken`, `gratulieren`, `gehören`, `fehlen` → hep **Dativ**: `Ich helfe dir.` (Türkçede de: sana!)',
    },
  ],
  practice: ex(
    gap('Ich gebe ___ Kind einen Apfel.', ['dem', 'den', 'das'], 0, 'Çocuğa bir elma veriyorum.'),
    gap('Kannst du ___ deine Bohrmaschine leihen?', ['mir', 'mich', 'ich'], 0, 'Bana matkabını ödünç verebilir misin?'),
    gap('Ich danke ___ für die Hilfe.', ['dir', 'dich', 'du'], 0, 'Yardım için sana teşekkür ederim.'),
    gap('Das Auto ___ Nachbarn ist neu.', ['des', 'dem', 'den'], 0, 'Komşunun arabası yeni.'),
    gap('Ich sehe ___ Mann im Garten.', ['den', 'dem', 'der'], 0, 'Bahçede adamı görüyorum.'),
    meaning('Du fehlst mir.', ['Seni özlüyorum.', 'Sen hatalısın.', 'Seni bekliyorum.'], 0),
    meaning('Das Buch gehört meinem Sohn.', ['Kitap oğluma ait.', 'Oğlum kitap okuyor.', 'Kitabı oğluma verdim.'], 0),
    meaning('Wir gratulieren unserer Nachbarin zum Geburtstag.', ['Komşumuzun doğum gününü kutluyoruz.', 'Komşumuz bizi doğum gününe davet etti.', 'Komşumuza doğum günü hediyesi aldık.'], 0),
    pick('`helfen` hangi hâli ister?', ['Dativ (kime?)', 'Akkusativ (kimi?)', 'Genitiv (kimin?)'], 0, { lang: 'tr' }),
    pick('“Kime?” Almancada hangisi?', ['Wem?', 'Wen?', 'Wessen?'], 0),
    compare(['Ich helfe meiner Mutter.', 'Ich helfe meine Mutter.'], 0, { why: '`helfen` + Dativ: `meiner Mutter`.' }),
    translate('Sana teşekkür ederim.', ['Ich danke dir.', 'Ich danke dich.', 'Ich danke du.'], 0),
    match('Eşleştir: soru – Türkçe', [
      ['Wer?', 'kim?'],
      ['Wen?', 'kimi?'],
      ['Wem?', 'kime?'],
      ['Wessen?', 'kimin?'],
    ]),
    order('Ich gebe dem Kind einen Apfel.', 'Çocuğa bir elma veriyorum.'),
    err('Ich helfe meine Nachbarin.', 2, 'meiner', 'Komşuma yardım ediyorum.', '`helfen` + Dativ → `meiner Nachbarin`.'),
    read({ title: 'Komşular', text: ['Herr Fischer kommt zu Familie Demir.', '„Können Sie mir Ihre Bohrmaschine leihen? Meine ist kaputt.“', 'Herr Demir gibt dem Nachbarn die Bohrmaschine.', 'Am Abend bringt Herr Fischer die Bohrmaschine zurück und schenkt der Familie einen Kuchen.', '„Ich danke Ihnen sehr!“, sagt er.'] }, [
      { q: 'Bay Fischer ne istiyor?', opts: ['Matkabı ödünç almak', 'Bir kek', 'Yardım etmek'], a: 0 },
      { q: 'Neden?', opts: ['Kendi matkabı bozuk', 'Hiç matkabı yok', 'Matkabı kayboldu'], a: 0 },
      { q: 'Akşam aileye ne hediye ediyor?', opts: ['Bir kek', 'Bir matkap', 'Çiçek'], a: 0 },
    ]),
    typeIn('Boşluğa doğru zamiri yaz (bana).', ['mir'], { de: 'Kannst du ___ helfen?', tr: 'Bana yardım edebilir misin?' }),
  ),
  review: ex(
    tf('Ich danke dir.', true, { tr: 'Sana teşekkür ederim.' }),
    gap('Das gehört ___ Sohn.', ['meinem', 'meinen', 'mein'], 0, 'Bu oğluma ait.'),
  ),
  test: ex(
    gap('Ich schenke ___ Mutter Blumen.', ['meiner', 'meine', 'meinen'], 0, 'Anneme çiçek hediye ediyorum.'),
    gap('Wir sehen ___ Kinder im Park.', ['die', 'den', 'der'], 0, 'Çocukları parkta görüyoruz.'),
    meaning('Kannst du mir dein Auto leihen?', ['Bana arabanı ödünç verebilir misin?', 'Arabanı bana satar mısın?', 'Arabamı sana ödünç verebilirim.'], 0),
    translate('Bana yardım edebilir misiniz?', ['Können Sie mir helfen?', 'Können Sie mich helfen?', 'Können Sie ich helfen?'], 0),
    pick('“Kimin?” Almancada hangisi?', ['Wessen?', 'Wem?', 'Wen?'], 0),
    typeIn('Boşluğa artikeli yaz.', ['dem'], { de: 'Ich gebe ___ Mann das Formular.', tr: 'Adama formu veriyorum.' }),
  ),
  summary: [
    '`Wer?` kim (Nominativ) · `Wen?` kimi (Akkusativ) · `Wem?` kime (Dativ) · `Wessen?` kimin (Genitiv)',
    'Kime + neyi: `Ich gebe dem Kind einen Apfel.` · `geben`, `schenken`, `zeigen`, `leihen`, `erklären`',
    'Hep Dativ: `helfen`, `danken`, `gratulieren`, `gehören`, `fehlen` · `Du fehlst mir.` = Seni özlüyorum.',
  ],
});

// ---------------------------------------------------------------------------
const zeiten = lesson({
  id: 'b1p-zeiten',
  title: 'Zamanlar bir arada',
  goal: 'Bir metindeki bütün zamanları tanıyacaksın: şimdi, geçmiş, daha önceki geçmiş ve gelecek.',
  intro: [
    'Gerçek metinlerde zamanlar karışık gelir: Bugünü anlatırken geçmişten bahsedilir, gelecek için plan yapılır.',
    'Bu derste bütün zamanları yan yana göreceksin ve bir metinde hangisinin ne anlama geldiğini bulacaksın.',
  ],
  words: [
    noun('erinnerung', 'die', 'Erinnerung', 'anı, hatıra', { pl: 'Erinnerungen', ok: 'erinırung' }),
    verb('sich-erinnern', 'sich erinnern an', 'hatırlamak', { ok: 'zih erinırn an', forms: ['erinnere', 'erinnerst', 'erinnert'] }),
    adv('inzwischen', 'inzwischen', 'bu arada, artık', { ok: 'intsvişın' }),
    adv('seitdem', 'seitdem', 'o zamandan beri', { ok: 'zaytdeem' }),
    phrase('in-rente-gehen', 'in Rente gehen', 'emekli olmak', { ok: 'in rente geeın' }),
  ],
  known: ['Schneiderin', 'riefen', 'Fabrik'],
  reuse: ['damals', 'vorher', 'nachdem', 'lebenslauf', 'kindheit', 'enkel'],
  skills: [{ id: 'zeiten-mix', title: 'Zamanlar bir arada', type: 'grammar' }],
  explain: [
    {
      title: 'Beş zaman',
      table: {
        head: ['zaman', 'örnek', 'Türkçe'],
        rows: [
          ['şimdi', 'Ich arbeite.', 'Çalışıyorum.'],
          ['geçmiş (konuşma)', 'Ich habe gearbeitet.', 'Çalıştım.'],
          ['geçmiş (yazı)', 'Ich arbeitete.', 'Çalıştım.'],
          ['daha önceki geçmiş', 'Ich hatte gearbeitet.', 'Çalışmıştım.'],
          ['gelecek', 'Ich werde arbeiten.', 'Çalışacağım.'],
        ],
        deCols: [1],
      },
      tip: 'Zamanların adlarını ezberlemen gerekmez. Önemli olan şu: Bu **ne zaman** oldu?',
    },
    {
      title: 'İpuçları',
      table: {
        head: ['bunu görürsen', 'anlamı'],
        rows: [
          ['habe gemacht, bin gegangen', 'geçmiş'],
          ['machte, ging, kam', 'geçmiş (yazı dili)'],
          ['hatte gemacht, war gegangen', 'daha önceki geçmiş'],
          ['werde machen', 'gelecek'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Bir hayat hikâyesi',
      examples: [
        { de: 'Ich bin 1965 in Izmir geboren.', tr: '1965’te İzmir’de doğdum.' },
        { de: '1990 kam ich nach Deutschland.', tr: '1990’da Almanya’ya geldim.' },
        { de: 'Vorher hatte ich als Schneiderin gearbeitet.', tr: 'Ondan önce terzi olarak çalışmıştım.' },
        { de: 'Seitdem wohne ich in Köln.', tr: 'O zamandan beri Köln’de oturuyorum.' },
        { de: 'Nächstes Jahr werde ich in Rente gehen.', tr: 'Gelecek yıl emekli olacağım.' },
      ],
      tip: '`seitdem` + **şimdiki zaman**: `Seitdem wohne ich …` (Türkçede de: o zamandan beri oturuyorum).',
    },
    {
      title: 'Hatırlamak',
      examples: [
        { de: 'Ich erinnere mich gern an meine Kindheit.', tr: 'Çocukluğumu severek hatırlarım.' },
        { de: 'Inzwischen habe ich fünf Enkel.', tr: 'Artık beş torunum var.' },
      ],
      tip: '`sich erinnern an` + Akkusativ = … -i hatırlamak (Bölüm 7’deki gibi edatlı bir fiil).',
    },
  ],
  practice: ex(
    pick('`Ich hatte gearbeitet.` ne zaman oldu?', ['daha önceki geçmişte (-mıştım)', 'şimdi', 'gelecekte'], 0, { lang: 'tr' }),
    pick('Hangi cümle **gelecek** zaman?', ['Ich werde in Rente gehen.', 'Ich bin in Rente gegangen.', 'Ich ging in Rente.'], 0),
    gap('1990 ___ ich nach Deutschland.', ['kam', 'komme', 'werde'], 0, '1990’da Almanya’ya geldim.'),
    gap('Seitdem ___ ich in Köln.', ['wohne', 'wohnte', 'wohnen'], 0, 'O zamandan beri Köln’de oturuyorum.'),
    gap('Nächstes Jahr ___ ich in Rente gehen.', ['werde', 'wurde', 'würde'], 0, 'Gelecek yıl emekli olacağım.'),
    gap('Vorher ___ ich als Schneiderin gearbeitet.', ['hatte', 'habe', 'werde'], 0, 'Ondan önce terzi olarak çalışmıştım.'),
    meaning('Ich erinnere mich gern an meine Kindheit.', ['Çocukluğumu severek hatırlarım.', 'Çocukluğumu unuttum.', 'Çocuklarımı özlüyorum.'], 0),
    meaning('Inzwischen habe ich fünf Enkel.', ['Artık beş torunum var.', 'Beş torunum olacak.', 'Eskiden beş torunum vardı.'], 0),
    meaning('Nachdem wir angekommen waren, riefen wir die Oma an.', ['Vardıktan sonra büyükanneyi aradık.', 'Varmadan önce büyükanneyi aradık.', 'Büyükanne bizi aradı.'], 0),
    match('Eşleştir.', [
      ['ich arbeite', 'çalışıyorum'],
      ['ich habe gearbeitet', 'çalıştım'],
      ['ich hatte gearbeitet', 'çalışmıştım'],
      ['ich werde arbeiten', 'çalışacağım'],
    ]),
    compare(['Seitdem wohne ich hier.', 'Seitdem ich wohne hier.'], 0, { why: '`seitdem` başta → hemen fiil.' }),
    translate('Gelecek yıl emekli olacağım.', ['Nächstes Jahr werde ich in Rente gehen.', 'Letztes Jahr bin ich in Rente gegangen.', 'Nächstes Jahr wurde ich in Rente gehen.'], 0),
    order('Seitdem wohne ich in Köln.', 'O zamandan beri Köln’de oturuyorum.'),
    err('Nächstes Jahr wurde ich in Rente gehen.', 2, 'werde', 'Gelecek yıl emekli olacağım.', 'Gelecek → `werde`.'),
    read({ title: 'Hasan’ın hayatı', text: ['Hasan ist 1960 in Bursa geboren.', 'Als er 25 war, kam er nach Deutschland.', 'Vorher hatte er in der Türkei als Koch gearbeitet.', 'In Dortmund arbeitete er 35 Jahre in einer Fabrik.', 'Seit 2025 ist er in Rente.', 'Er erinnert sich gern an seine Zeit in der Fabrik.', 'Nächsten Sommer wird er mit seiner Frau in die Türkei reisen.'] }, [
      { q: 'Hasan Almanya’ya kaç yaşında geldi?', opts: ['25', '35', '20'], a: 0 },
      { q: 'Almanya’ya gelmeden önce ne iş yapmıştı?', opts: ['Aşçılık', 'Fabrikada işçilik', 'Satıcılık'], a: 0 },
      { q: 'Hasan şimdi ne yapıyor?', opts: ['Emekli', 'Fabrikada çalışıyor', 'Aşçılık yapıyor'], a: 0 },
      { q: 'Gelecek yaz ne yapacak?', opts: ['Karısıyla Türkiye’ye seyahat edecek', 'Taşınacak', 'Yeni bir işe başlayacak'], a: 0 },
    ]),
    typeIn('Gelecek zaman için `werden` fiilini yaz (ich).', ['werde'], { de: 'Morgen ___ ich dich anrufen.', tr: 'Yarın seni arayacağım.' }),
  ),
  review: ex(
    tf('Seitdem wohne ich in Köln.', true, { tr: 'O zamandan beri Köln’de oturuyorum.' }),
    gap('1990 ___ wir nach Deutschland.', ['kamen', 'kommen', 'werden'], 0, '1990’da Almanya’ya geldik.'),
  ),
  test: ex(
    pick('`Ich arbeitete.` ne zaman oldu?', ['geçmişte', 'şimdi', 'gelecekte'], 0, { lang: 'tr' }),
    gap('Bevor ich nach Deutschland kam, ___ ich Lehrerin gewesen.', ['war', 'bin', 'werde'], 0, 'Almanya’ya gelmeden önce öğretmen olarak çalışmıştım.'),
    meaning('Nächstes Jahr werde ich in Rente gehen.', ['Gelecek yıl emekli olacağım.', 'Geçen yıl emekli oldum.', 'Emekli olmak istemiyorum.'], 0),
    translate('Çocukluğumu hatırlıyorum.', ['Ich erinnere mich an meine Kindheit.', 'Ich erinnere meine Kindheit an.', 'Ich erinnere mich auf meine Kindheit.'], 0),
    compare(['Inzwischen habe ich drei Enkel.', 'Inzwischen ich habe drei Enkel.'], 0),
    typeIn('`kommen` fiilinin geçmişini yaz (ich, yazı dili).', ['kam'], { de: '1990 ___ ich nach Deutschland.', tr: '1990’da Almanya’ya geldim.' }),
  ),
  summary: [
    'Şimdi `Ich arbeite.` · Geçmiş `Ich habe gearbeitet.` / `Ich arbeitete.` · Daha önce `Ich hatte gearbeitet.` · Gelecek `Ich werde arbeiten.`',
    '`seitdem` (o zamandan beri) + şimdiki zaman · `inzwischen` = artık, bu arada · `vorher` = ondan önce',
    '`sich erinnern an` = hatırlamak · `in Rente gehen` = emekli olmak',
  ],
});

// ---------------------------------------------------------------------------
const satz = lesson({
  id: 'b1p-satz',
  title: 'Karmaşık cümleler',
  goal: 'Birden fazla yan cümleli uzun cümleleri parçalara ayırıp anlamayı öğreneceksin.',
  intro: [
    'Resmî yazılarda cümleler çok uzun olabilir. Korkma: Uzun bir cümle, birkaç kısa parçadan oluşur.',
    'Bu derste uzun bir cümleyi **parçalara ayırmayı** öğreneceksin: Virgüller, bağlaçlar ve fiiller sana yol gösterir.',
  ],
  words: [
    noun('satz', 'der', 'Satz', 'cümle', { pl: 'Sätze', ok: 'zats' }),
    noun('komma', 'das', 'Komma', 'virgül', { pl: 'Kommas', ok: 'koma' }),
    noun('hauptsatz', 'der', 'Hauptsatz', 'ana cümle', { pl: 'Hauptsätze', ok: 'hauptzats' }),
    noun('nebensatz', 'der', 'Nebensatz', 'yan cümle', { pl: 'Nebensätze', ok: 'neebınzats' }),
    verb('beantragen', 'beantragen', '(resmî olarak) başvurmak', { ok: 'beantraagın', forms: ['beantrage', 'beantragt'] }),
    noun('voraussetzung', 'die', 'Voraussetzung', 'şart, ön koşul', { pl: 'Voraussetzungen', ok: 'forausdzetsung' }),
  ],
  known: ['umzieht', 'Bestätigung'],
  reuse: ['dass', 'weil', 'wenn', 'ob', 'anmelden', 'buergeramt'],
  skills: [{ id: 'komplexe-saetze', title: 'Uzun cümleleri parçalara ayırmak', type: 'reading' }],
  explain: [
    {
      title: 'Uzun cümle nasıl okunur?',
      text: [
        '1. **Virgülleri** bul: Her virgül yeni bir parça başlatabilir.',
        '2. **Bağlaçları** bul: `weil`, `dass`, `wenn`, `obwohl`, `der` / `die` / `das` …',
        '3. Her parçanın **fiilini** bul: Yan cümlede fiil en sondadır!',
      ],
    },
    {
      title: 'Örnek: parçalara ayırmak',
      table: {
        layout: 'slots',
        hl: [1],
        head: ['parça 1 (yan cümle)', 'parça 2 (ana cümle)', 'parça 3 (yan cümle)'],
        rows: [['Wenn Sie einen Antrag stellen möchten,', 'brauchen Sie einen Nachweis,', 'den Sie beim Bürgeramt bekommen.']],
        deCols: [0, 1, 2],
      },
      tip: 'Önce ana cümleyi bul: `brauchen Sie einen Nachweis` – en önemli bilgi oradadır!',
    },
    {
      title: 'Ana cümle ve yan cümle',
      examples: [
        { de: 'Ich weiß, dass du müde bist, weil du viel gearbeitet hast.', tr: 'Çok çalıştığın için yorgun olduğunu biliyorum.' },
        { de: 'Die Frau, die neben uns wohnt, hat gesagt, dass sie morgen umzieht.', tr: 'Yanımızda oturan kadın yarın taşınacağını söyledi.' },
      ],
      tip: 'Türkçede de uzun cümleler vardır. Almancada sadece fiiller başka yerlerde durur.',
    },
    {
      title: 'Resmî cümleler',
      examples: [
        { de: 'Eine Voraussetzung ist, dass Sie seit drei Monaten in Köln wohnen.', tr: 'Bir şart, üç aydır Köln’de oturuyor olmanız.' },
        { de: 'Wenn Sie Hilfe beantragen möchten, müssen Sie das Formular ausfüllen.', tr: 'Yardım için başvurmak istiyorsanız formu doldurmanız gerekir.' },
      ],
      tip: '`einen Antrag stellen` = `beantragen` = başvuru yapmak.',
    },
  ],
  practice: ex(
    pick('Bu cümlede **ana cümle** hangisi? `Wenn es regnet, bleibe ich zu Hause.`', ['bleibe ich zu Hause', 'Wenn es regnet'], 0),
    pick('`Ich weiß, dass er krank ist.` – yan cümle hangi kelimeyle başlıyor?', ['dass', 'weiß', 'krank'], 0),
    gap('Ich glaube, dass er morgen ___.', ['kommt', 'kommen', 'komme'], 0, 'Bence yarın geliyor.'),
    gap('Die Frau, ___ neben uns wohnt, ist Ärztin.', ['die', 'der', 'dass'], 0, 'Yanımızda oturan kadın doktor.'),
    gap('Wenn Sie Hilfe beantragen möchten, ___ Sie das Formular ausfüllen.', ['müssen', 'muss', 'musst'], 0, 'Yardım için başvurmak istiyorsanız formu doldurmanız gerekir.'),
    meaning('Eine Voraussetzung ist, dass Sie seit drei Monaten hier wohnen.', ['Bir şart, üç aydır burada oturuyor olmanız.', 'Üç ay sonra buraya taşınmalısınız.', 'Burada sadece üç ay oturabilirsiniz.'], 0),
    meaning('Ich weiß, dass du müde bist, weil du viel gearbeitet hast.', ['Çok çalıştığın için yorgun olduğunu biliyorum.', 'Yorgun olduğum için çok çalıştım.', 'Çok çalışmana rağmen yorgun değilsin.'], 0),
    compare(['Ich bleibe zu Hause, weil ich krank bin.', 'Ich bleibe zu Hause, weil ich bin krank.'], 0),
    compare(['Wenn ich Zeit habe, besuche ich dich.', 'Wenn ich Zeit habe, ich besuche dich.'], 0),
    translate('Kursa gelemediğim için üzgünüm.', ['Es tut mir leid, dass ich nicht zum Kurs kommen konnte.', 'Es tut mir leid, dass ich konnte nicht zum Kurs kommen.', 'Es tut mir leid, weil ich nicht kommen.'], 0),
    match('Eşleştir.', [
      ['Satz', 'cümle'],
      ['Komma', 'virgül'],
      ['Voraussetzung', 'şart'],
      ['beantragen', 'başvurmak'],
    ]),
    order('Ich glaube, dass sie heute nicht kommt.', 'Bence o bugün gelmiyor.'),
    err('Ich weiß, dass er heute krank sind.', 6, 'ist', 'Onun bugün hasta olduğunu biliyorum.', '`er` → `ist`.'),
    read({ title: 'Bilgi notu', text: ['Wenn Sie in eine neue Wohnung umziehen, müssen Sie sich innerhalb von zwei Wochen beim Bürgeramt anmelden.', 'Dafür brauchen Sie Ihren Ausweis und eine Bestätigung vom Vermieter, die Sie vorher bekommen.', 'Wenn Sie keinen Termin bekommen, können Sie auch ohne Termin kommen, aber dann müssen Sie oft eine Stunde warten.'] }, [
      { q: 'Taşındıktan sonra ne yapmalısın?', opts: ['İki hafta içinde Bürgeramt’ta kayıt yaptırmalısın', 'Hemen yeni bir sözleşme imzalamalısın', 'Ev sahibini aramalısın'], a: 0 },
      { q: 'Kayıt için ne gerekiyor?', opts: ['Kimlik ve ev sahibinden bir onay belgesi', 'Sadece pasaport', 'Maaş bordrosu'], a: 0 },
      { q: 'Randevu alamazsan ne olur?', opts: ['Randevusuz da gidebilirsin ama çoğu zaman beklersin', 'Kayıt yaptıramazsın', 'Ceza ödersin'], a: 0 },
    ]),
    typeIn('Yan cümlenin fiilini yaz.', ['ist'], { de: 'Ich glaube, dass das richtig ___.', tr: 'Bence bu doğru.' }),
  ),
  review: ex(
    tf('Ich bleibe zu Hause, weil ich krank bin.', true, { tr: 'Hasta olduğum için evde kalıyorum.' }),
    gap('Ich weiß nicht, ___ er heute kommt.', ['ob', 'weil', 'obwohl'], 0, 'Bugün gelip gelmeyeceğini bilmiyorum.'),
  ),
  test: ex(
    pick('Uzun bir cümlede **önce** ne yaparsın?', ['Virgülleri ve bağlaçları bulurum', 'Her kelimeyi sözlükte ararım', 'Cümleyi atlarım'], 0, { lang: 'tr' }),
    gap('Das ist der Mann, ___ ich gestern gesehen habe.', ['den', 'der', 'dem'], 0, 'Bu, dün gördüğüm adam.'),
    meaning('Wenn Sie Hilfe beantragen möchten, müssen Sie das Formular ausfüllen.', ['Yardım için başvurmak istiyorsanız formu doldurmanız gerekir.', 'Formu doldurduysanız yardım alırsınız.', 'Yardım almak için forma gerek yok.'], 0),
    compare(['Ich hoffe, dass du bald gesund bist.', 'Ich hoffe, dass du bist bald gesund.'], 0),
    translate('Yanımızda oturan kadın doktor.', ['Die Frau, die neben uns wohnt, ist Ärztin.', 'Die Frau, die wohnt neben uns, ist Ärztin.', 'Die Frau neben uns wohnt, ist Ärztin.'], 0),
    typeIn('Kelimeyi yaz: “şart”', ['Voraussetzung'], { de: 'Eine ___ ist, dass Sie hier wohnen.', tr: 'Bir şart, burada oturmanız.' }),
  ),
  summary: [
    'Uzun cümle: 1. virgülleri bul 2. bağlaçları bul (`weil`, `dass`, `wenn`, `die` …) 3. her parçanın fiilini bul',
    'Yan cümlede **fiil en sonda**; yan cümle baştaysa ana cümle **fiille** başlar',
    '`der Satz` = cümle · `die Voraussetzung` = şart · `beantragen` = başvurmak',
  ],
});

export const B1P_CH2: ChapterDef = {
  id: 'b1p-2',
  title: 'Dilbilgisi tekrarı',
  description: 'Hâller, zamanlar ve uzun cümleler bir arada.',
  topics: [{ id: 'b1p-2-1', title: 'Tekrar', lessons: [kasus, zeiten, satz] }],
};
