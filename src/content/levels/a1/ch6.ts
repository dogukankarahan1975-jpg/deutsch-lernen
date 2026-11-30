// A1 – Bölüm 6: Zaman (Uhrzeit, Wochentage, Monate, Termine)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const uhrzeit = lesson({
  id: 'a1-uhrzeit',
  title: 'Saat kaç?',
  goal: 'Saati sormayı, söylemeyi ve Almancadaki “halb” tuzağını öğreneceksin.',
  intro: [
    'Randevular, otobüsler, iş saatleri… Saati anlamak Almanya’da çok önemli.',
    'Almancada saat iki şekilde söylenir: resmî (rakamlarla) ve günlük. İkisini de öğreneceksin.',
  ],
  words: [
    phrase('wie-spaet', 'Wie spät ist es?', 'Saat kaç?', { ok: 'vii şpeet ist es' }),
    noun('stunde', 'die', 'Stunde', 'saat (süre, 60 dakika)', { ok: 'ştunde', pl: 'Stunden' }),
    noun('minute', 'die', 'Minute', 'dakika', { ok: 'minuute', pl: 'Minuten' }),
    other('halb', 'halb', 'yarım (saatte: bir sonraki saatin yarısı)', { ok: 'halp' }),
    noun('viertel', 'das', 'Viertel', 'çeyrek', { ok: 'firtıl', pl: 'Viertel' }),
    other('nach', 'nach', '(saatte) geçiyor', { ok: 'naah' }),
    other('vor', 'vor', '(saatte) var', { ok: 'foor' }),
    adv('zuerst', 'zuerst', 'önce / ilk önce', { ok: 'tsuuerst' }),
    adv('immer', 'immer', 'her zaman / hep', { ok: 'imır' }),
  ],
  reuse: ['uhr', 'zehn', 'zwoelf', 'zwanzig'],
  skills: [{ id: 'uhrzeit', title: 'Saati söylemek ve anlamak', type: 'communication' }],
  explain: [
    {
      title: 'Saat kaç?',
      text: ['`die Uhr` hem duvardaki saat hem de saat söylerken kullanılan kelimedir: `acht Uhr` = saat sekiz.'],
      examples: [
        { de: 'Wie spät ist es?', tr: 'Saat kaç?' },
        { de: 'Es ist acht Uhr.', tr: 'Saat sekiz.' },
        { de: 'Es ist zehn Uhr.', tr: 'Saat on.' },
      ],
    },
    {
      title: 'Resmî saat: rakamlarla',
      text: ['En kolay yol: saati ve dakikayı rakam gibi oku. Tren, doktor ve radyo böyle söyler:'],
      table: {
        head: ['Saat', 'Almanca'],
        rows: [
          ['8:15', 'acht Uhr fünfzehn'],
          ['9:30', 'neun Uhr dreißig'],
          ['14:45', 'vierzehn Uhr fünfundvierzig'],
          ['20:05', 'zwanzig Uhr fünf'],
        ],
        deCols: [1],
      },
      tip: 'Resmî yerlerde 24 saat kullanılır: 14:00 = `vierzehn Uhr`.',
    },
    {
      title: 'Günlük konuşmada: nach, vor, Viertel',
      text: ['Günlük konuşmada saat biraz farklı söylenir: `nach` = geçiyor, `vor` = var, `Viertel` = çeyrek.'],
      table: {
        head: ['Saat', 'Almanca', 'Türkçe'],
        rows: [
          ['8:05', 'fünf nach acht', 'sekizi beş geçiyor'],
          ['8:15', 'Viertel nach acht', 'sekizi çeyrek geçiyor'],
          ['8:45', 'Viertel vor neun', 'dokuza çeyrek var'],
          ['8:50', 'zehn vor neun', 'dokuza on var'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Dikkat: “halb”!',
      text: [
        'Türkçede 8:30 = **sekiz buçuk**. Almancada ise **bir sonraki saate** bakılır:',
        '`halb neun` = dokuzun yarısı = **8:30**!',
      ],
      pairs: [
        { tr: 'sekiz buçuk (8:30)', de: 'halb {neun}' },
        { tr: 'iki buçuk (2:30)', de: 'halb {drei}' },
      ],
      warn: 'Türkçe konuşanların en sık yaptığı hata: `halb neun` 9:30 değil, **8:30**’dur! Emin değilsen resmî söyleyişi kullan: `acht Uhr dreißig`.',
    },
  ],
  practice: ex(
    pick('“Es ist neun Uhr.” Saat kaç?', ['9:00', '19:00', '9:30'], 0, { lang: 'tr' }),
    pick('“acht Uhr dreißig” kaç?', ['8:30', '3:08', '8:13'], 0, { lang: 'tr' }),
    pick('“halb neun” kaç?', ['8:30', '9:30', '9:00'], 0, { lang: 'tr', why: '`halb neun` = dokuzun yarısı = **8:30**.' }),
    pick('“halb drei” kaç?', ['2:30', '3:30', '3:00'], 0, { lang: 'tr' }),
    pick('“Viertel nach zehn” kaç?', ['10:15', '9:45', '10:45'], 0, { lang: 'tr' }),
    pick('“Viertel vor zwölf” kaç?', ['11:45', '12:15', '12:45'], 0, { lang: 'tr' }),
    pick('“zehn vor acht” kaç?', ['7:50', '8:10', '10:08'], 0, { lang: 'tr' }),
    pick('Saat 7:30. Günlük konuşmada nasıl söylenir?', ['halb acht', 'halb sieben', 'sieben halb'], 0),
    pick('Saat 14:00. Resmî olarak nasıl söylenir?', ['vierzehn Uhr', 'vier Uhr', 'zwei Uhr vierzehn'], 0),
    meaning('Wie spät ist es?', ['Saat kaç?', 'Geç mi kaldım?', 'Ne zaman?'], 0),
    gap('Es ist zehn ___.', ['Uhr', 'Stunde', 'Minute'], 0, 'Saat on.'),
    match('Eşleştir.', [
      ['Viertel nach acht', '8:15'],
      ['halb neun', '8:30'],
      ['Viertel vor neun', '8:45'],
      ['neun Uhr', '9:00'],
    ]),
    order('Es ist halb neun.', 'Saat sekiz buçuk.'),
    err('Es ist halb acht.', 3, 'neun', 'Saat sekiz buçuk.', '8:30 = `halb neun` (dokuzun yarısı).'),
    typeIn('Saati Almanca yaz (resmî): 9:00', ['neun Uhr'], { tr: '9:00' }),
  ),
  review: ex(
    tf('Es ist zwölf Uhr.', true, { tr: 'Saat on iki.' }),
    read({ dialog: [{ who: 'Ayşe', de: 'Entschuldigung, wie spät ist es?' }, { who: 'Adam', de: 'Es ist Viertel nach drei.' }] }, [
      { q: 'Saat kaç?', opts: ['3:15', '2:45', '3:45'], a: 0 },
    ]),
  ),
  test: ex(
    pick('“fünf nach zwei” kaç?', ['2:05', '1:55', '5:02'], 0, { lang: 'tr' }),
    pick('“halb sechs” kaç?', ['5:30', '6:30', '6:00'], 0, { lang: 'tr' }),
    pick('Saat 9:45. Günlük konuşmada nasıl söylenir?', ['Viertel vor zehn', 'Viertel nach neun', 'halb zehn'], 0),
    meaning('Es ist zwanzig Uhr.', ['Saat akşam sekiz.', 'Saat sabah iki.', 'Saat yirmi geçiyor.'], 0),
    compare(['Es ist halb zwölf. (11:30)', 'Es ist halb elf. (11:30)'], 0, { why: '11:30 = on ikinin yarısı = `halb zwölf`.' }),
    typeIn('Almanca yaz: dakika', ['Minute'], { tr: 'dakika' }),
  ),
  summary: [
    '`Wie spät ist es?` = Saat kaç? – `Es ist acht Uhr.`',
    'Resmî: `acht Uhr dreißig` (8:30), `vierzehn Uhr` (14:00)',
    'Günlük: `Viertel nach acht` (8:15), `Viertel vor neun` (8:45), `zehn vor neun` (8:50)',
    'Dikkat: `halb neun` = **8:30**!',
  ],
});

// ---------------------------------------------------------------------------
const tage = lesson({
  id: 'a1-tage',
  title: 'Haftanın günleri',
  goal: 'Haftanın günlerini ve “pazartesi günü” gibi ifadeleri öğreneceksin.',
  intro: ['Doktor randevusu, kurs, iş, çöp günü… Hepsi bir güne bağlı.', 'Bu derste haftanın yedi gününü ve `am Montag` (pazartesi günü) gibi ifadeleri öğreneceksin.'],
  words: [
    noun('montag', 'der', 'Montag', 'pazartesi', { ok: 'moontaak', pl: 'Montage', cat: 'gun' }),
    noun('dienstag', 'der', 'Dienstag', 'salı', { ok: 'diinstaak', pl: 'Dienstage', cat: 'gun' }),
    noun('mittwoch', 'der', 'Mittwoch', 'çarşamba', { ok: 'mitvoh', pl: 'Mittwoche', cat: 'gun' }),
    noun('donnerstag', 'der', 'Donnerstag', 'perşembe', { ok: 'donırstaak', pl: 'Donnerstage', cat: 'gun' }),
    noun('freitag', 'der', 'Freitag', 'cuma', { ok: 'fraytaak', pl: 'Freitage', cat: 'gun' }),
    noun('samstag', 'der', 'Samstag', 'cumartesi', { ok: 'zamstaak', pl: 'Samstage', cat: 'gun' }),
    noun('sonntag', 'der', 'Sonntag', 'pazar (günü)', { ok: 'zontaak', pl: 'Sonntage', cat: 'gun' }),
    noun('woche', 'die', 'Woche', 'hafta', { ok: 'vohe', pl: 'Wochen' }),
    noun('wochenende', 'das', 'Wochenende', 'hafta sonu', { ok: 'vohınende', pl: 'Wochenenden' }),
    other('am', 'am', '(günlerde) … günü: am Montag', { ok: 'am' }),
    adv('dann', 'dann', 'sonra / ardından', { ok: 'dan' }),
    adv('oft', 'oft', 'sık sık', { ok: 'oft' }),
  ],
  reuse: ['heute', 'morgen', 'arbeiten'],
  skills: [{ id: 'tage', title: 'Haftanın günleri', type: 'vocab' }],
  explain: [
    {
      title: 'Yedi gün',
      text: ['Bütün günler `der` alır ve çoğu **-tag** ile biter. `Tag` = gün – tıpkı `Guten Tag` gibi!'],
      table: {
        head: ['Türkçe', 'Almanca', 'Okunuşu'],
        rows: [
          ['pazartesi', 'Montag', 'moontaak'],
          ['salı', 'Dienstag', 'diinstaak'],
          ['çarşamba', 'Mittwoch', 'mitvoh'],
          ['perşembe', 'Donnerstag', 'donırstaak'],
          ['cuma', 'Freitag', 'fraytaak'],
          ['cumartesi', 'Samstag', 'zamstaak'],
          ['pazar', 'Sonntag', 'zontaak'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Hangi gün? – `am`',
      text: ['Bir günde olan bir şey için `am` kullanılır: `am Montag` = pazartesi günü.'],
      examples: [
        { de: 'Ich arbeite am Freitag nicht.', tr: 'Cuma günü çalışmıyorum.' },
        { de: 'Wir kommen am Sonntag.', tr: 'Pazar günü geliyoruz.' },
        { de: 'Heute ist Mittwoch.', tr: 'Bugün çarşamba.' },
      ],
    },
    {
      title: 'Hafta ve hafta sonu',
      examples: [
        { de: 'die Woche', tr: 'hafta' },
        { de: 'das Wochenende', tr: 'hafta sonu (cumartesi ve pazar)' },
        { de: 'Ich habe am Wochenende Zeit.', tr: 'Hafta sonunda vaktim var.' },
      ],
      tip: '`Sonntag` mı, `Samstag` mı? Hatırlatıcı: **Son**ntag – haftanın **son** günü (Almanya’da hafta pazartesi başlar).',
    },
  ],
  practice: ex(
    gap('Heute ist Montag. Morgen ist ___.', ['Dienstag', 'Mittwoch', 'Sonntag'], 0, 'Bugün pazartesi. Yarın salı.'),
    gap('Heute ist Freitag. Morgen ist ___.', ['Samstag', 'Donnerstag', 'Sonntag'], 0, 'Bugün cuma. Yarın cumartesi.'),
    gap('Ich arbeite ___ Montag.', ['am', 'in', 'aus'], 0, 'Pazartesi günü çalışıyorum.'),
    pick('Hangi günler hafta sonu?', ['Samstag und Sonntag', 'Freitag und Samstag', 'Sonntag und Montag'], 0),
    pick('Haftanın ortasındaki gün hangisi?', ['Mittwoch', 'Montag', 'Sonntag'], 0),
    pick('Bir haftada kaç gün var?', ['sieben', 'fünf', 'zehn'], 0),
    meaning('Wir kommen am Sonntag.', ['Pazar günü geliyoruz.', 'Cumartesi günü geliyoruz.', 'Pazar günü gidiyoruz.'], 0),
    meaning('am Wochenende', ['hafta sonunda', 'hafta içinde', 'her gün'], 0),
    order('Ich arbeite am Freitag nicht.', 'Cuma günü çalışmıyorum.'),
    order('Heute ist Mittwoch.', 'Bugün çarşamba.'),
    err('Heute ist Sonntag. Morgen ist Dienstag.', 5, 'Montag', 'Bugün pazar. Yarın pazartesi.', 'Pazardan sonra pazartesi gelir: `Montag`.'),
    read({ title: 'Ayşe’nin haftası', text: ['Ayşe arbeitet am Montag und am Mittwoch.', 'Sie lernt am Dienstag Deutsch.', 'Sie besucht am Sonntag ihre Mutter.'] }, [
      { q: 'Ayşe hangi günler çalışıyor?', opts: ['Pazartesi ve çarşamba', 'Salı ve perşembe', 'Cumartesi ve pazar'], a: 0 },
      { q: 'Ayşe pazar günü ne yapıyor?', opts: ['Annesini ziyaret ediyor', 'Çalışıyor', 'Almanca öğreniyor'], a: 0 },
    ]),
    typeIn('Almanca yaz: pazar (günü)', ['Sonntag'], { tr: 'pazar (günü)' }),
  ),
  review: ex(
    gap('Heute ist Donnerstag. Morgen ist ___.', ['Freitag', 'Mittwoch', 'Samstag'], 0, 'Bugün perşembe. Yarın cuma.'),
    tf('Samstag', true, { tr: 'cumartesi' }),
  ),
  test: ex(
    pick('`Donnerstag` hangi gün?', ['perşembe', 'salı', 'cuma'], 0, { lang: 'tr' }),
    gap('Wir lernen ___ Dienstag.', ['am', 'in', 'aus'], 0, 'Salı günü öğreniyoruz.'),
    translate('Hafta sonunda vaktim var.', ['Ich habe am Wochenende Zeit.', 'Ich habe in Wochenende Zeit.', 'Ich bin am Wochenende Zeit.'], 0),
    meaning('Heute ist Samstag.', ['Bugün cumartesi.', 'Bugün pazar.', 'Yarın cumartesi.'], 0),
    gap('Heute ist Dienstag. Morgen ist ___.', ['Mittwoch', 'Montag', 'Donnerstag'], 0, 'Bugün salı. Yarın çarşamba.'),
    typeIn('Almanca yaz: hafta', ['Woche'], { tr: 'hafta' }),
  ),
  summary: [
    '`Montag`, `Dienstag`, `Mittwoch`, `Donnerstag`, `Freitag`, `Samstag`, `Sonntag` – hepsi `der`',
    '`am Montag` = pazartesi günü',
    '`die Woche` = hafta, `das Wochenende` = hafta sonu',
  ],
});

// ---------------------------------------------------------------------------
const monate = lesson({
  id: 'a1-monate',
  title: 'Aylar ve mevsimler',
  goal: 'Ayların ve mevsimlerin adlarını ve “mayısta”, “kışın” gibi ifadeleri öğreneceksin.',
  intro: ['Tarihler, doğum günleri, tatiller: aylar her yerde.', 'Bu derste 12 ayı ve 4 mevsimi öğreneceksin. Ay adları birçok dilde benzer, bu yüzden çabuk öğrenirsin.'],
  words: [
    noun('januar', 'der', 'Januar', 'ocak', { ok: 'yanuar', cat: 'ay' }),
    noun('februar', 'der', 'Februar', 'şubat', { ok: 'februar', cat: 'ay' }),
    noun('maerz', 'der', 'März', 'mart', { ok: 'merts', cat: 'ay' }),
    noun('april', 'der', 'April', 'nisan', { ok: 'april', cat: 'ay' }),
    noun('mai', 'der', 'Mai', 'mayıs', { ok: 'may', cat: 'ay' }),
    noun('juni', 'der', 'Juni', 'haziran', { ok: 'yuuni', cat: 'ay' }),
    noun('juli', 'der', 'Juli', 'temmuz', { ok: 'yuuli', cat: 'ay' }),
    noun('august', 'der', 'August', 'ağustos', { ok: 'august', cat: 'ay' }),
    noun('september', 'der', 'September', 'eylül', { ok: 'zeptembır', cat: 'ay' }),
    noun('oktober', 'der', 'Oktober', 'ekim', { ok: 'oktoobır', cat: 'ay' }),
    noun('november', 'der', 'November', 'kasım', { ok: 'novembır', cat: 'ay' }),
    noun('dezember', 'der', 'Dezember', 'aralık', { ok: 'detsembır', cat: 'ay' }),
  ],
  known: ['im', 'Frühling', 'Sommer', 'Herbst', 'Winter'],
  reuse: ['jahr', 'kalt', 'heiss'],
  skills: [{ id: 'monate', title: 'Aylar ve mevsimler', type: 'vocab' }],
  explain: [
    {
      title: 'On iki ay',
      text: ['Bütün aylar `der` alır ve büyük harfle yazılır.'],
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['ocak', 'Januar'],
          ['şubat', 'Februar'],
          ['mart', 'März'],
          ['nisan', 'April'],
          ['mayıs', 'Mai'],
          ['haziran', 'Juni'],
          ['temmuz', 'Juli'],
          ['ağustos', 'August'],
          ['eylül', 'September'],
          ['ekim', 'Oktober'],
          ['kasım', 'November'],
          ['aralık', 'Dezember'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Okurken dikkat',
      text: ['`Januar` [yanuar], `Juni` [yuuni], `Juli` [yuuli]: **j** = y.', '`März` [merts]: **ä** = e, **z** = ts. `Dezember` [detsembır]: **z** = ts.'],
      warn: '`Juni` (haziran) ve `Juli` (temmuz) çok karışır. Juni = 6. ay, Juli = 7. ay.',
    },
    {
      title: 'Hangi ayda? – `im`',
      text: ['Bir ayda olan şey için `im` kullanılır: `im Mai` = mayısta, `im Dezember` = aralıkta.'],
      examples: [
        { de: 'Wir kommen im August.', tr: 'Ağustosta geliyoruz.' },
        { de: 'Es ist im Dezember kalt.', tr: 'Aralıkta hava soğuk.' },
      ],
    },
    {
      title: 'Mevsimler',
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['ilkbahar', 'der Frühling'],
          ['yaz', 'der Sommer'],
          ['sonbahar', 'der Herbst'],
          ['kış', 'der Winter'],
        ],
        deCols: [1],
      },
      examples: [{ de: 'Es ist im Sommer heiß.', tr: 'Yazın hava sıcak.' }],
      tip: 'Kısa kural: **gün → am** (`am Montag`), **ay ve mevsim → im** (`im Mai`, `im Winter`).',
    },
  ],
  practice: ex(
    pick('Yılın ilk ayı hangisi?', ['Januar', 'Juni', 'Juli'], 0),
    pick('Yılın son ayı hangisi?', ['Dezember', 'November', 'Oktober'], 0),
    pick('`Juli` hangi ay?', ['temmuz', 'haziran', 'ağustos'], 0, { lang: 'tr' }),
    pick('`März` hangi ay?', ['mart', 'mayıs', 'nisan'], 0, { lang: 'tr' }),
    pick('Hazirandan sonra hangi ay gelir?', ['Juli', 'Mai', 'August'], 0),
    gap('Wir kommen ___ Mai.', ['im', 'am', 'in'], 0, 'Mayısta geliyoruz.'),
    gap('Es ist im ___ heiß.', ['Sommer', 'Winter', 'Herbst'], 0, 'Yazın hava sıcak.'),
    gap('Es ist im ___ kalt.', ['Winter', 'Sommer', 'Frühling'], 0, 'Kışın hava soğuk.'),
    pick('Hangisi bir mevsim?', ['der Herbst', 'der Montag', 'der Mai'], 0),
    match('Eşleştir.', [
      ['Januar', 'ocak'],
      ['Mai', 'mayıs'],
      ['August', 'ağustos'],
      ['Oktober', 'ekim'],
    ]),
    meaning('Wir kommen im Oktober.', ['Ekimde geliyoruz.', 'Ağustosta geliyoruz.', 'Ekimde gidiyoruz.'], 0),
    order('Wir kommen im August.', 'Ağustosta geliyoruz.'),
    err('Wir kommen am Mai.', 2, 'im', 'Mayısta geliyoruz.', 'Aylarda `im`: `im Mai`. Günlerde `am`: `am Montag`.'),
    typeIn('Almanca yaz: haziran', ['Juni'], { tr: 'haziran' }),
  ),
  review: ex(
    compare(['am Montag – im Mai', 'im Montag – am Mai'], 0),
    read({ text: ['Elif kommt im Juni aus der Türkei.', 'Es ist im Juni schön.'] }, [{ q: 'Elif ne zaman geliyor?', opts: ['Haziranda', 'Temmuzda', 'Mayısta'], a: 0 }]),
  ),
  test: ex(
    pick('`Dezember` hangi ay?', ['aralık', 'kasım', 'ocak'], 0, { lang: 'tr' }),
    gap('Es ist im ___ kalt.', ['Januar', 'Juli', 'August'], 0, 'Ocakta hava soğuk.'),
    pick('`im Herbst` ne demek?', ['sonbaharda', 'ilkbaharda', 'kışın'], 0, { lang: 'tr' }),
    compare(['im Juni', 'am Juni'], 0),
    meaning('Es ist im Frühling schön.', ['İlkbaharda hava güzel.', 'Yazın hava sıcak.', 'Kışın hava güzel.'], 0),
    typeIn('Almanca yaz: ekim (ayı)', ['Oktober'], { tr: 'ekim (ayı)' }),
  ),
  summary: [
    '12 ay: `Januar` … `Dezember` – hepsi `der`',
    'Mevsimler: `der Frühling`, `der Sommer`, `der Herbst`, `der Winter`',
    '**gün → am** (`am Montag`), **ay ve mevsim → im** (`im Mai`, `im Winter`)',
  ],
});

// ---------------------------------------------------------------------------
const termin = lesson({
  id: 'a1-termin',
  title: 'Randevu: um, am, im',
  goal: 'Randevu almayı ve zaman ifadelerini doğru kullanmayı öğreneceksin: `um acht Uhr`, `am Montag`, `im Mai`.',
  intro: [
    'Almanya’da doktor, belediye, kuaför – her şey randevuyla (`Termin`).',
    'Bu derste randevu konuşmalarını anlamayı ve zamanı doğru söylemeyi öğreneceksin.',
  ],
  words: [
    other('um', 'um', '(saatte) saat …’de: um acht Uhr', { ok: 'um' }),
    phrase('um-wie-viel-uhr', 'Um wie viel Uhr?', 'Saat kaçta?', { ok: 'um vii fiil uur' }),
    noun('praxis', 'die', 'Praxis', 'muayenehane', { ok: 'praksis', em: '🏥', pl: 'Praxen' }),
    adj('frei', 'frei', 'boş / müsait', { ok: 'fray' }),
    verb('passen', 'passen', 'uymak / uygun olmak', { ok: 'pasın', forms: ['passt'] }),
    adv('frueh', 'früh', 'erken', { ok: 'früü', cat: 'zaman-sifat' }),
    adv('spaet', 'spät', 'geç', { ok: 'şpeet', cat: 'zaman-sifat' }),
    noun('nachmittag', 'der', 'Nachmittag', 'öğleden sonra', { ok: 'naahmitaak', pl: 'Nachmittage' }),
    adv('manchmal', 'manchmal', 'bazen', { ok: 'manhmaal' }),
    adv('nie', 'nie', 'hiçbir zaman', { ok: 'nii' }),
  ],
  reuse: ['termin', 'montag', 'uhr', 'zeit', 'am'],
  skills: [{ id: 'termin', title: 'Randevu ve zaman ifadeleri (um, am, im)', type: 'communication' }],
  explain: [
    {
      title: '`um`, `am`, `im`',
      text: ['Zaman söylerken üç küçük kelime kullanılır:'],
      table: {
        head: ['Ne zaman?', 'Kelime', 'Örnek'],
        rows: [
          ['saat', 'um', 'um acht Uhr'],
          ['gün', 'am', 'am Montag'],
          ['günün bölümü', 'am', 'am Nachmittag'],
          ['ay / mevsim', 'im', 'im Mai'],
        ],
        deCols: [1, 2],
      },
      tip: 'Kısa kural: **saat → um, gün → am, ay → im.**',
    },
    {
      title: 'Telefonda randevu',
      examples: [
        { de: '– Praxis Weber, guten Tag!', tr: '– Weber muayenehanesi, iyi günler!' },
        { de: '– Guten Tag, ich heiße Ayşe Yılmaz. Ich möchte einen Termin.', tr: '– İyi günler, adım Ayşe Yılmaz. Bir randevu istiyorum.' },
        { de: '– Am Montag um neun Uhr?', tr: '– Pazartesi saat dokuzda?' },
        { de: '– Das passt nicht. Ist am Nachmittag ein Termin frei?', tr: '– O bana uymuyor. Öğleden sonra boş bir randevu var mı?' },
        { de: '– Ja, um drei Uhr.', tr: '– Evet, saat üçte.' },
        { de: '– Gut, das passt.', tr: '– Tamam, bu uygun.' },
      ],
    },
    {
      title: 'Önemli kalıplar',
      examples: [
        { de: 'Um wie viel Uhr?', tr: 'Saat kaçta?' },
        { de: 'Das passt.', tr: 'Bu uygun.' },
        { de: 'Das passt nicht.', tr: 'Bu bana uymuyor.' },
        { de: 'Ist morgen ein Termin frei?', tr: 'Yarın boş bir randevu var mı?' },
        { de: 'Das ist zu früh.', tr: 'Bu çok erken.' },
        { de: 'Das ist zu spät.', tr: 'Bu çok geç.' },
      ],
      warn: '`um` sadece saatle kullanılır: `um acht Uhr`. Günlerle `am` kullanılır: `am Freitag`. “um Freitag” yanlış.',
    },
  ],
  practice: ex(
    gap('Der Termin ist ___ zehn Uhr.', ['um', 'am', 'im'], 0, 'Randevu saat onda.'),
    gap('Der Termin ist ___ Freitag.', ['am', 'um', 'im'], 0, 'Randevu cuma günü.'),
    gap('Der Termin ist ___ Juni.', ['im', 'am', 'um'], 0, 'Randevu haziranda.'),
    gap('Ich komme ___ Nachmittag.', ['am', 'um', 'im'], 0, 'Öğleden sonra geliyorum.'),
    situation('Doktordan randevu almak istiyorsun. Ne dersin?', ['Ich möchte einen Termin.', 'Ich habe Termin.', 'Wo ist der Termin?'], 0),
    situation('Önerilen randevu saati sana uygun. Ne dersin?', ['Das passt.', 'Das passt nicht.', 'Das ist zu spät.'], 0),
    situation('Önerilen saat 7:00. Bu senin için çok erken.', ['Das ist zu früh.', 'Das ist zu spät.', 'Das ist frei.'], 0),
    meaning('Um wie viel Uhr?', ['Saat kaçta?', 'Saat kaç?', 'Kaç saat?'], 0),
    meaning('Ist morgen ein Termin frei?', ['Yarın boş bir randevu var mı?', 'Yarın randevum var mı?', 'Randevu yarın mı?'], 0),
    read(
      {
        dialog: [
          { who: 'Muayenehane', de: 'Praxis Weber, guten Tag!' },
          { who: 'Ayşe', de: 'Guten Tag! Ich möchte einen Termin.' },
          { who: 'Muayenehane', de: 'Am Montag um neun Uhr?' },
          { who: 'Ayşe', de: 'Das passt nicht. Ist am Nachmittag ein Termin frei?' },
          { who: 'Muayenehane', de: 'Ja, um drei Uhr.' },
        ],
      },
      [
        { q: 'Ayşe ne istiyor?', opts: ['Randevu', 'İlaç', 'Bilgi'], a: 0 },
        { q: 'Pazartesi saat 9 Ayşe’ye uygun mu?', opts: ['Hayır', 'Evet'], a: 0 },
        { q: 'Yeni randevu saat kaçta?', opts: ['15:00', '9:00', '13:00'], a: 0 },
      ],
    ),
    order('Der Termin ist am Montag um neun Uhr.', 'Randevu pazartesi saat dokuzda.'),
    err('Ich komme um Montag.', 2, 'am', 'Pazartesi geliyorum.', 'Günlerle `am` kullanılır: `am Montag`.'),
    typeIn('Boşluğa um, am veya im yaz.', ['um'], { de: 'Ich arbeite ___ acht Uhr.', tr: 'Saat sekizde çalışıyorum.' }),
  ),
  review: ex(
    compare(['um acht Uhr', 'am acht Uhr'], 0),
    tf('Das passt.', true, { tr: 'Bu uygun.' }),
  ),
  test: ex(
    gap('Kommen Sie ___ elf Uhr?', ['um', 'am', 'im'], 0, 'Saat on birde mi geliyorsunuz?'),
    translate('Randevu çarşamba günü.', ['Der Termin ist am Mittwoch.', 'Der Termin ist um Mittwoch.', 'Der Termin ist im Mittwoch.'], 0),
    meaning('Das passt nicht.', ['Bu bana uymuyor.', 'Bu uygun.', 'Bu çok erken.'], 0),
    situation('Randevunun saatini sor.', ['Um wie viel Uhr?', 'Wie spät ist es?', 'Wie alt sind Sie?'], 0),
    pick('`frei` burada ne demek? “Ist ein Termin frei?”', ['boş / müsait', 'ücretsiz', 'kapalı'], 0, { lang: 'tr' }),
    typeIn('Boşluğa um, am veya im yaz.', ['im'], { de: 'Der Termin ist ___ August.', tr: 'Randevu ağustosta.' }),
  ),
  summary: [
    '**saat → um** (`um acht Uhr`), **gün → am** (`am Montag`, `am Nachmittag`), **ay → im** (`im Mai`)',
    '`Ich möchte einen Termin.` – `Um wie viel Uhr?` – `Das passt.` / `Das passt nicht.`',
    '`Ist morgen ein Termin frei?` · `zu früh` / `zu spät`',
  ],
});

export const A1_CH6: ChapterDef = {
  id: 'a1-6',
  title: 'Zaman',
  description: 'Saat, haftanın günleri, aylar ve mevsimler, randevular (um, am, im).',
  topics: [{ id: 'a1-6-1', title: 'Saat ve tarih', lessons: [uhrzeit, tage, monate, termin] }],
};
