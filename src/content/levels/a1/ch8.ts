// A1 – Bölüm 8: Şehirde ve yolda (Orte, Weg, Verkehr, Präpositionen)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const orte = lesson({
  id: 'a1-orte',
  title: 'Şehirdeki yerler',
  goal: 'Şehirdeki önemli yerlerin adlarını ve “burada … var mı?” diye sormayı öğreneceksin.',
  intro: [
    'Eczane, banka, postane, gar… Şehirde bu yerleri bilmek hayatı kolaylaştırır.',
    'Bu derste yerlerin adlarını ve `es gibt` (var) kalıbını öğreneceksin.',
  ],
  words: [
    noun('bank', 'die', 'Bank', 'banka', { ok: 'bank', em: '🏦', pl: 'Banken', cat: 'yer' }),
    noun('apotheke', 'die', 'Apotheke', 'eczane', { ok: 'apoteeke', em: '💊', pl: 'Apotheken', cat: 'yer' }),
    noun('bahnhof', 'der', 'Bahnhof', 'tren istasyonu / gar', { ok: 'baanhoof', em: '🚉', pl: 'Bahnhöfe', cat: 'yer' }),
    noun('post', 'die', 'Post', 'postane', { ok: 'post', em: '🏤', cat: 'yer' }),
    noun('krankenhaus', 'das', 'Krankenhaus', 'hastane', { ok: 'krankınhaus', em: '🚑', pl: 'Krankenhäuser', cat: 'yer' }),
    noun('rathaus', 'das', 'Rathaus', 'belediye binası', { ok: 'raathaus', em: '🏛️', pl: 'Rathäuser', cat: 'yer' }),
    noun('markt', 'der', 'Markt', 'pazar yeri', { ok: 'markt', em: '🧺', pl: 'Märkte', cat: 'yer' }),
    noun('park', 'der', 'Park', 'park', { ok: 'park', em: '⛲', pl: 'Parks', cat: 'yer' }),
    noun('moschee', 'die', 'Moschee', 'cami', { ok: 'moşee', em: '🕌', pl: 'Moscheen', cat: 'yer' }),
    phrase('es-gibt', 'es gibt', '… var', { ok: 'es gipt' }),
  ],
  reuse: ['wo', 'links', 'rechts', 'stadt', 'supermarkt'],
  gen: { article: true },
  skills: [{ id: 'orte', title: 'Şehirdeki yerler ve “es gibt”', type: 'vocab' }],
  explain: [
    {
      title: 'Şehirde',
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['banka', 'die Bank'],
          ['eczane', 'die Apotheke'],
          ['tren istasyonu', 'der Bahnhof'],
          ['postane', 'die Post'],
          ['hastane', 'das Krankenhaus'],
          ['belediye binası', 'das Rathaus'],
          ['pazar yeri', 'der Markt'],
          ['park', 'der Park'],
          ['cami', 'die Moschee'],
        ],
        deCols: [1],
      },
      tip: '`Krankenhaus` kelimesinde `krank` (hasta) ve `Haus` (ev) var: hastaların evi = hastane.',
    },
    {
      title: '`es gibt` = var',
      text: ['Bir yerde bir şeyin olup olmadığını sormak için `es gibt` kullanılır.'],
      examples: [
        { de: 'Gibt es hier eine Apotheke?', tr: 'Burada eczane var mı?' },
        { de: 'Ja, es gibt hier eine Apotheke.', tr: 'Evet, burada bir eczane var.' },
        { de: 'Hier gibt es keine Bank.', tr: 'Burada banka yok.' },
      ],
      warn: '`der` kelimelerde `einen` / `keinen` kullanılır: `Gibt es hier einen Markt?`',
    },
    {
      title: 'Nerede?',
      examples: [
        { de: 'Wo ist die Post?', tr: 'Postane nerede?' },
        { de: 'Die Post ist da.', tr: 'Postane orada.' },
        { de: 'Der Bahnhof ist links.', tr: 'Gar solda.' },
      ],
    },
  ],
  practice: ex(
    pick('İlaç almak için nereye gidersin?', ['die Apotheke', 'die Bank', 'die Post'], 0),
    gap('Gibt es hier ___ Markt?', ['einen', 'eine', 'ein'], 0, 'Burada pazar yeri var mı?'),
    meaning('Hier gibt es keine Bank.', ['Burada banka yok.', 'Burada banka var.', 'Banka nerede?'], 0),
    situation('Yabancı bir şehirdesin ve eczane arıyorsun. Ne sorarsın?', ['Entschuldigung, gibt es hier eine Apotheke?', 'Entschuldigung, ich habe eine Apotheke.', 'Entschuldigung, wer ist die Apotheke?'], 0),
    match('Eşleştir.', [
      ['das Krankenhaus', 'hastane'],
      ['das Rathaus', 'belediye binası'],
      ['die Moschee', 'cami'],
      ['der Bahnhof', 'tren istasyonu'],
    ]),
    err('Gibt es hier ein Apotheke?', 3, 'eine', 'Burada eczane var mı?', '`die Apotheke` → `eine Apotheke`.'),
    read({ text: ['Ich wohne in Köln.', 'Hier gibt es einen Markt und eine Moschee.', 'Die Apotheke ist links.', 'Es gibt hier keinen Bahnhof.'] }, [
      { q: 'Burada neler var?', opts: ['Pazar yeri ve cami', 'Gar ve banka', 'Hastane ve park'], a: 0 },
      { q: 'Eczane nerede?', opts: ['Solda', 'Sağda', 'Yukarıda'], a: 0 },
      { q: 'Burada tren istasyonu var mı?', opts: ['Hayır', 'Evet'], a: 0 },
    ]),
    typeIn('Almanca yaz: eczane', ['Apotheke', 'die Apotheke'], { tr: 'eczane' }),
  ),
  review: ex(
    tf('die Post', true, { tr: 'postane' }),
    gap('Wo ist ___ Bahnhof?', ['der', 'die', 'das'], 0, 'Gar nerede?'),
  ),
  test: ex(
    pick('`das Krankenhaus` ne demek?', ['hastane', 'belediye binası', 'eczane'], 0, { lang: 'tr' }),
    translate('Burada banka var mı?', ['Gibt es hier eine Bank?', 'Gibt es hier einen Bank?', 'Ist es hier eine Bank?'], 0),
    meaning('Es gibt hier keinen Park.', ['Burada park yok.', 'Burada park var.', 'Park nerede?'], 0),
    gap('Die ___ ist rechts.', ['Moschee', 'Bahnhof', 'Markt'], 0, 'Cami sağda.'),
    situation('Postanenin nerede olduğunu sor.', ['Wo ist die Post?', 'Wer ist die Post?', 'Wie ist die Post?'], 0),
    typeIn('Almanca yaz: banka', ['Bank', 'die Bank'], { tr: 'banka' }),
  ),
  summary: [
    '`die Bank`, `die Apotheke`, `der Bahnhof`, `die Post`, `das Krankenhaus`, `das Rathaus`, `der Markt`, `der Park`, `die Moschee`',
    '`Gibt es hier eine Apotheke?` = Burada eczane var mı?',
    '`Hier gibt es keine Bank.` = Burada banka yok.',
  ],
});

// ---------------------------------------------------------------------------
const weg = lesson({
  id: 'a1-weg',
  title: 'Yol sormak',
  goal: 'Yol sormayı ve basit yol tariflerini anlamayı öğreneceksin.',
  intro: ['Bir yeri bulamadın mı? Sormak en kolayı.', 'Bu derste yol sormayı ve “düz gidin, sola gidin” gibi tarifleri anlamayı öğreneceksin.'],
  words: [
    phrase('wie-komme-ich', 'Wie komme ich zum …?', '… nasıl gidebilirim?', { ok: 'vii kome ih tsum' }),
    noun('weg', 'der', 'Weg', 'yol', { ok: 'veek', pl: 'Wege' }),
    adj('weit', 'weit', 'uzak', { ok: 'vayt' }),
    phrase('in-der-naehe', 'in der Nähe', 'yakında', { ok: 'in deer nee-e' }),
    noun('ampel', 'die', 'Ampel', 'trafik ışığı', { ok: 'ampıl', em: '🚦', pl: 'Ampeln' }),
    noun('ecke', 'die', 'Ecke', 'köşe', { ok: 'eke', em: '📐', pl: 'Ecken' }),
    other('erste', 'erste', 'birinci / ilk', { ok: 'eerste' }),
    other('zweite', 'zweite', 'ikinci', { ok: 'tsvayte' }),
  ],
  known: ['zum', 'zur', 'an'],
  reuse: ['links', 'rechts', 'geradeaus', 'entschuldigung', 'bahnhof', 'post'],
  skills: [{ id: 'weg', title: 'Yol sormak ve tarifi anlamak', type: 'communication' }],
  explain: [
    {
      title: 'Yol sormak',
      examples: [
        { de: 'Entschuldigung, wie komme ich zum Bahnhof?', tr: 'Affedersiniz, gara nasıl gidebilirim?' },
        { de: 'Wie komme ich zur Post?', tr: 'Postaneye nasıl gidebilirim?' },
        { de: 'Ist das weit?', tr: 'Uzak mı?' },
        { de: 'Nein, das ist in der Nähe.', tr: 'Hayır, yakında.' },
      ],
      tip: '`der` ve `das` kelimelerde `zum`, `die` kelimelerde `zur` denir: `zum Bahnhof`, `zum Krankenhaus`, `zur Post`.',
    },
    {
      title: 'Yol tarifi: `Gehen Sie …`',
      text: ['Yol tarif edilirken fiil başa gelir: `Gehen Sie geradeaus.` = Düz gidin.'],
      examples: [
        { de: 'Gehen Sie geradeaus.', tr: 'Düz gidin.' },
        { de: 'Gehen Sie links.', tr: 'Sola gidin.' },
        { de: 'Gehen Sie rechts.', tr: 'Sağa gidin.' },
        { de: 'Gehen Sie bis zur Ampel.', tr: 'Trafik ışığına kadar gidin.' },
      ],
    },
    {
      title: '`die erste`, `die zweite`',
      examples: [
        { de: 'die erste Straße links', tr: 'soldaki ilk sokak' },
        { de: 'die zweite Straße rechts', tr: 'sağdaki ikinci sokak' },
        { de: 'Die Apotheke ist an der Ecke.', tr: 'Eczane köşede.' },
      ],
    },
  ],
  practice: ex(
    situation('Gara gitmek istiyorsun ama yolu bilmiyorsun.', ['Entschuldigung, wie komme ich zum Bahnhof?', 'Entschuldigung, wann ist der Bahnhof?', 'Entschuldigung, ich bin der Bahnhof.'], 0),
    gap('Wie komme ich ___ Post?', ['zur', 'zum', 'zu'], 0, 'Postaneye nasıl gidebilirim?'),
    gap('Wie komme ich ___ Bahnhof?', ['zum', 'zur', 'zu'], 0, 'Gara nasıl gidebilirim?'),
    meaning('Gehen Sie geradeaus.', ['Düz gidin.', 'Sola gidin.', 'Burada bekleyin.'], 0),
    meaning('Das ist nicht weit.', ['Uzak değil.', 'Çok uzak.', 'Burada değil.'], 0),
    gap('Gehen Sie bis zur ___.', ['Ampel', 'Bahnhof', 'Weg'], 0, 'Trafik ışığına kadar gidin.'),
    match('Eşleştir.', [
      ['geradeaus', 'düz'],
      ['links', 'sola'],
      ['rechts', 'sağa'],
      ['in der Nähe', 'yakında'],
    ]),
    read(
      {
        dialog: [
          { who: 'Leyla', de: 'Entschuldigung, wie komme ich zur Apotheke?' },
          { who: 'Adam', de: 'Gehen Sie geradeaus bis zur Ampel. Dann gehen Sie links.' },
          { who: 'Leyla', de: 'Ist das weit?' },
          { who: 'Adam', de: 'Nein, die Apotheke ist in der Nähe. Sie ist an der Ecke.' },
          { who: 'Leyla', de: 'Danke schön!' },
        ],
      },
      [
        { q: 'Leyla nereye gitmek istiyor?', opts: ['Eczaneye', 'Gara', 'Postaneye'], a: 0 },
        { q: 'Trafik ışığından sonra hangi yöne gitmeli?', opts: ['Sola', 'Sağa', 'Düz'], a: 0 },
        { q: 'Eczane uzak mı?', opts: ['Hayır, yakında', 'Evet, çok uzak'], a: 0 },
      ],
    ),
    order('Wie komme ich zum Bahnhof?', 'Gara nasıl gidebilirim?'),
    err('Wie komme ich zur Bahnhof?', 3, 'zum', 'Gara nasıl gidebilirim?', '`der Bahnhof` → `zum Bahnhof`.'),
    typeIn('Almanca yaz: uzak', ['weit'], { tr: 'uzak' }),
  ),
  review: ex(
    tf('Gehen Sie links.', false, { tr: 'Sağa gidin.' }),
    gap('Das ist die ___ Straße rechts.', ['erste', 'eins', 'ein'], 0, 'Bu, sağdaki ilk sokak.'),
  ),
  test: ex(
    translate('Postaneye nasıl gidebilirim?', ['Wie komme ich zur Post?', 'Wie komme ich zum Post?', 'Wo komme ich zur Post?'], 0),
    meaning('Die Bank ist in der Nähe.', ['Banka yakında.', 'Banka uzakta.', 'Banka köşede.'], 0),
    situation('Biri sana yolu soruyor. Ona düz gitmesini söyle.', ['Gehen Sie geradeaus.', 'Gehen Sie links.', 'Gehen Sie rechts.'], 0),
    gap('Die Post ist an der ___.', ['Ecke', 'Weg', 'Bahnhof'], 0, 'Postane köşede.'),
    pick('`die zweite Straße` ne demek?', ['ikinci sokak', 'iki sokak', 'ilk sokak'], 0, { lang: 'tr' }),
    typeIn('Almanca yaz: trafik ışığı', ['Ampel', 'die Ampel'], { tr: 'trafik ışığı' }),
  ),
  summary: [
    '`Wie komme ich zum Bahnhof?` / `zur Post?` = … nasıl gidebilirim?',
    '`Gehen Sie geradeaus / links / rechts.` = Düz / sola / sağa gidin.',
    '`Ist das weit?` – `Nein, das ist in der Nähe.`',
    '`die erste Straße links`, `an der Ecke`, `bis zur Ampel`',
  ],
});

// ---------------------------------------------------------------------------
const verkehr = lesson({
  id: 'a1-verkehr',
  title: 'Otobüs, tren, bilet',
  goal: 'Ulaşım araçlarını, bilet almayı ve “otobüsle gidiyorum” demeyi öğreneceksin.',
  intro: ['Otobüs, tramvay, metro, tren… Almanya’da toplu taşıma çok kullanılır.', 'Bu derste ulaşım kelimelerini ve bilet almayı öğreneceksin.'],
  words: [
    verb('fahren', 'fahren', '(araçla) gitmek', { ok: 'faarın', forms: ['fahre', 'fährst', 'fährt'] }),
    verb('nehmen', 'nehmen', 'almak / (araca) binmek', { ok: 'neemın', forms: ['nehme', 'nimmst', 'nimmt'] }),
    noun('fahrkarte', 'die', 'Fahrkarte', 'bilet', { ok: 'faarkarte', em: '🎫', pl: 'Fahrkarten' }),
    noun('haltestelle', 'die', 'Haltestelle', 'durak', { ok: 'halteştele', em: '🚏', pl: 'Haltestellen', cat: 'yer' }),
    noun('strassenbahn', 'die', 'Straßenbahn', 'tramvay', { ok: 'ştraasınbaan', em: '🚋', pl: 'Straßenbahnen', cat: 'tasit' }),
    noun('u-bahn', 'die', 'U-Bahn', 'metro', { ok: 'uu-baan', em: '🚇', pl: 'U-Bahnen', cat: 'tasit' }),
    noun('fahrrad', 'das', 'Fahrrad', 'bisiklet', { ok: 'faarraat', em: '🚲', pl: 'Fahrräder', cat: 'tasit' }),
    phrase('zu-fuss', 'zu Fuß', 'yürüyerek', { ok: 'tsu fuus' }),
  ],
  known: ['mit', 'dem'],
  reuse: ['bus', 'zug', 'auto', 'taxi', 'nach'],
  skills: [{ id: 'verkehr', title: 'Ulaşım: fahren, nehmen, mit dem …', type: 'communication' }],
  explain: [
    {
      title: 'Ulaşım araçları',
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['otobüs', 'der Bus'],
          ['tren', 'der Zug'],
          ['tramvay', 'die Straßenbahn'],
          ['metro', 'die U-Bahn'],
          ['araba', 'das Auto'],
          ['bisiklet', 'das Fahrrad'],
          ['taksi', 'das Taxi'],
        ],
        deCols: [1],
      },
    },
    {
      title: '`fahren` ve `nehmen`',
      text: ['`fahren` = bir araçla gitmek. `nehmen` = almak, bir araca binmek.', 'İkisi de `du` ve `er / sie` ile değişir:'],
      table: {
        head: ['kim?', 'fahren', 'nehmen'],
        rows: [
          ['ich', 'fahre', 'nehme'],
          ['du', 'fährst', 'nimmst'],
          ['er / sie', 'fährt', 'nimmt'],
        ],
        deCols: [0, 1, 2],
      },
      examples: [
        { de: 'Ich nehme den Bus.', tr: 'Otobüse biniyorum.' },
        { de: 'Er fährt nach Berlin.', tr: 'O Berlin’e gidiyor.' },
      ],
      tip: '`nach Hause` = eve; `nach Berlin` = Berlin’e. Şehirlere giderken `nach` kullanılır.',
    },
    {
      title: '`mit dem …` – ne ile?',
      text: ['Ne ile gittiğini söylemek için `mit` kullanılır: `der` ve `das` kelimelerde **mit dem**, `die` kelimelerde **mit der**.'],
      examples: [
        { de: 'Ich fahre mit dem Bus.', tr: 'Otobüsle gidiyorum.' },
        { de: 'Sie fährt mit dem Fahrrad.', tr: 'O bisikletle gidiyor.' },
        { de: 'Wir fahren mit der Straßenbahn.', tr: 'Tramvayla gidiyoruz.' },
        { de: 'Ich gehe zu Fuß.', tr: 'Yürüyerek gidiyorum.' },
      ],
      warn: 'Yürüyerek giderken `fahren` değil, `gehen` kullanılır: `Ich gehe zu Fuß.`',
    },
    {
      title: 'Durakta ve gişede',
      examples: [
        { de: 'Eine Fahrkarte nach Köln, bitte.', tr: 'Köln’e bir bilet, lütfen.' },
        { de: 'Wo ist die Haltestelle?', tr: 'Durak nerede?' },
        { de: 'Wann kommt der Bus?', tr: 'Otobüs ne zaman geliyor?' },
        { de: 'Der Bus kommt um zehn nach acht.', tr: 'Otobüs sekizi on geçe geliyor.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich ___ mit dem Bus.', ['fahre', 'nehme', 'bin'], 0, 'Otobüsle gidiyorum.'),
    gap('Du ___ den Bus.', ['nimmst', 'nehme', 'nimmt'], 0, 'Sen otobüse biniyorsun.'),
    gap('Er ___ nach Berlin.', ['fährt', 'fahre', 'fährst'], 0, 'O Berlin’e gidiyor.'),
    gap('Wir fahren mit ___ Straßenbahn.', ['der', 'dem', 'die'], 0, 'Tramvayla gidiyoruz.'),
    gap('Ich fahre mit ___ Fahrrad.', ['dem', 'der', 'das'], 0, 'Bisikletle gidiyorum.'),
    meaning('Ich gehe zu Fuß.', ['Yürüyerek gidiyorum.', 'Ayağım ağrıyor.', 'Otobüsle gidiyorum.'], 0),
    situation('Gişedesin. Köln’e bir bilet istiyorsun.', ['Eine Fahrkarte nach Köln, bitte.', 'Ein Bahnhof nach Köln, bitte.', 'Eine Haltestelle nach Köln, bitte.'], 0),
    situation('Durağın nerede olduğunu sor.', ['Wo ist die Haltestelle?', 'Wann ist die Haltestelle?', 'Wer ist die Haltestelle?'], 0),
    match('Eşleştir.', [
      ['die Straßenbahn', 'tramvay'],
      ['die U-Bahn', 'metro'],
      ['das Fahrrad', 'bisiklet'],
      ['die Fahrkarte', 'bilet'],
    ]),
    read({ title: 'Murat', text: ['Murat wohnt in Hamburg.', 'Er fährt am Morgen mit der U-Bahn.', 'Am Abend nimmt er den Bus.', 'Am Wochenende fährt er mit dem Fahrrad.'] }, [
      { q: 'Murat sabahleyin neyle gidiyor?', opts: ['Metroyla', 'Otobüsle', 'Bisikletle'], a: 0 },
      { q: 'Murat akşam neye biniyor?', opts: ['Otobüse', 'Tramvaya', 'Taksiye'], a: 0 },
      { q: 'Murat hafta sonu neyle gidiyor?', opts: ['Bisikletle', 'Arabayla', 'Trenle'], a: 0 },
    ]),
    order('Ich fahre mit dem Bus.', 'Otobüsle gidiyorum.'),
    err('Ich fahre zu Fuß.', 1, 'gehe', 'Yürüyerek gidiyorum.', 'Yürüyerek gitmek: `Ich gehe zu Fuß.`'),
    typeIn('Almanca yaz: bilet', ['Fahrkarte', 'die Fahrkarte'], { tr: 'bilet' }),
  ),
  review: ex(
    tf('Der Bus kommt um zehn nach acht.', true, { tr: 'Otobüs sekizi on geçe geliyor.' }),
    gap('Sie ___ die U-Bahn.', ['nimmt', 'nimmst', 'nehme'], 0, 'O metroya biniyor.'),
  ),
  test: ex(
    pick('`die Haltestelle` ne demek?', ['durak', 'bilet', 'tramvay'], 0, { lang: 'tr' }),
    translate('Otobüsle gidiyorum.', ['Ich fahre mit dem Bus.', 'Ich fahre mit der Bus.', 'Ich nehme mit dem Bus.'], 0),
    gap('Du ___ mit dem Zug.', ['fährst', 'fahre', 'fährt'], 0, 'Sen trenle gidiyorsun.'),
    meaning('Wann kommt die Straßenbahn?', ['Tramvay ne zaman geliyor?', 'Tramvay nerede?', 'Tramvay geliyor.'], 0),
    compare(['Wir fahren mit der U-Bahn.', 'Wir fahren mit dem U-Bahn.'], 0),
    typeIn('Almanca yaz: bisiklet', ['Fahrrad', 'das Fahrrad'], { tr: 'bisiklet' }),
  ),
  summary: [
    '`die Straßenbahn`, `die U-Bahn`, `das Fahrrad`, `die Haltestelle`, `die Fahrkarte`',
    '`fahren`: `du fährst`, `er fährt` – `nehmen`: `du nimmst`, `er nimmt`',
    '`mit dem Bus`, `mit dem Fahrrad`, `mit der Straßenbahn` – ama: `zu Fuß gehen`',
    '`Eine Fahrkarte nach Köln, bitte.`',
  ],
});

// ---------------------------------------------------------------------------
const praep = lesson({
  id: 'a1-praep',
  title: 'in, auf, neben, unter',
  goal: 'Bir şeyin nerede olduğunu söylemeyi öğreneceksin: üstünde, altında, yanında, arkasında.',
  intro: ['Anahtarım nerede? Telefonum nerede? Bunu her gün sorarız.', 'Bu derste yer bildiren küçük kelimeleri ve hazır kalıpları öğreneceksin.'],
  words: [
    other('auf', 'auf', 'üstünde', { ok: 'auf' }),
    other('unter', 'unter', 'altında', { ok: 'untır' }),
    other('neben', 'neben', 'yanında', { ok: 'neebın' }),
    other('hinter', 'hinter', 'arkasında', { ok: 'hintır' }),
    other('zwischen', 'zwischen', 'arasında', { ok: 'tsvişın' }),
    noun('tasche', 'die', 'Tasche', 'çanta', { ok: 'taşe', em: '👜', pl: 'Taschen' }),
    noun('schluessel', 'der', 'Schlüssel', 'anahtar', { ok: 'şlüsıl', em: '🔑', pl: 'Schlüssel' }),
  ],
  known: ['dem', 'im'],
  reuse: ['in', 'tisch', 'bett', 'stuhl', 'sofa'],
  skills: [{ id: 'praep-ort', title: 'Yer bildiren kelimeler (in, auf, neben …)', type: 'grammar' }],
  explain: [
    {
      title: 'Nerede?',
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['içinde', 'in'],
          ['üstünde', 'auf'],
          ['altında', 'unter'],
          ['yanında', 'neben'],
          ['arkasında', 'hinter'],
          ['önünde', 'vor'],
          ['arasında', 'zwischen'],
        ],
        deCols: [1],
      },
      tip: '`vor` kelimesini saatten tanıyorsun (`zehn vor acht`). Yer için `vor` = önünde.',
    },
    {
      title: 'Hazır kalıplar',
      text: ['Bu kalıpları örneklerle öğren. “Nerede?” cevabında artikel değişir: `der` ve `das` → **dem**, `die` → **der**.'],
      examples: [
        { de: 'Der Schlüssel ist auf dem Tisch.', tr: 'Anahtar masanın üstünde.' },
        { de: 'Das Telefon ist in der Tasche.', tr: 'Telefon çantanın içinde.' },
        { de: 'Die Katze ist unter dem Bett.', tr: 'Kedi yatağın altında.' },
        { de: 'Die Bank ist neben der Post.', tr: 'Banka postanenin yanında.' },
        { de: 'Das Auto ist hinter dem Haus.', tr: 'Araba evin arkasında.' },
      ],
      warn: '`in dem` kısaca `im` olur: `im Park`, `im Garten`, `im Haus`.',
    },
    {
      title: '`im` ve `zwischen`',
      examples: [
        { de: 'Ich bin im Park.', tr: 'Parktayım.' },
        { de: 'Die Kinder sind im Garten.', tr: 'Çocuklar bahçede.' },
        { de: 'Die Apotheke ist zwischen der Bank und der Post.', tr: 'Eczane bankayla postanenin arasında.' },
      ],
    },
  ],
  practice: ex(
    gap('Der Schlüssel ist ___ dem Tisch.', ['auf', 'zwischen', 'in'], 0, 'Anahtar masanın üstünde.'),
    gap('Das Telefon ist in ___ Tasche.', ['der', 'dem', 'die'], 0, 'Telefon çantanın içinde.'),
    gap('Die Katze ist unter ___ Bett.', ['dem', 'der', 'das'], 0, 'Kedi yatağın altında.'),
    meaning('Die Bank ist neben der Post.', ['Banka postanenin yanında.', 'Banka postanenin arkasında.', 'Banka postanenin içinde.'], 0),
    meaning('Das Auto ist hinter dem Haus.', ['Araba evin arkasında.', 'Araba evin önünde.', 'Araba evde.'], 0),
    match('Eşleştir.', [
      ['auf', 'üstünde'],
      ['unter', 'altında'],
      ['neben', 'yanında'],
      ['hinter', 'arkasında'],
    ]),
    situation('Anahtarını arıyorsun. Ne sorarsın?', ['Wo ist mein Schlüssel?', 'Wer ist mein Schlüssel?', 'Wie ist mein Schlüssel?'], 0),
    read({ text: ['Die Tasche ist auf dem Stuhl.', 'Das Telefon ist in der Tasche.', 'Der Schlüssel ist unter dem Tisch.', 'Die Katze ist hinter dem Sofa.'] }, [
      { q: 'Telefon nerede?', opts: ['Çantanın içinde', 'Masanın altında', 'Kanepenin arkasında'], a: 0 },
      { q: 'Anahtar nerede?', opts: ['Masanın altında', 'Sandalyenin üstünde', 'Çantanın içinde'], a: 0 },
      { q: 'Kedi nerede?', opts: ['Kanepenin arkasında', 'Masanın altında', 'Sandalyenin üstünde'], a: 0 },
    ]),
    order('Der Schlüssel ist auf dem Tisch.', 'Anahtar masanın üstünde.'),
    err('Das Telefon ist in dem Tasche.', 4, 'der', 'Telefon çantanın içinde.', '`die Tasche` → `in der Tasche`.'),
    gap('Die Apotheke ist ___ der Bank und der Post.', ['zwischen', 'unter', 'auf'], 0, 'Eczane bankayla postanenin arasında.'),
    typeIn('Almanca yaz: anahtar', ['Schlüssel', 'der Schlüssel'], { tr: 'anahtar' }),
  ),
  review: ex(
    tf('Die Katze ist auf dem Tisch.', false, { tr: 'Kedi masanın altında.' }),
    gap('Ich bin ___ Park.', ['im', 'in der', 'auf'], 0, 'Parktayım.'),
  ),
  test: ex(
    pick('`neben` ne demek?', ['yanında', 'altında', 'arkasında'], 0, { lang: 'tr' }),
    translate('Anahtar çantanın içinde.', ['Der Schlüssel ist in der Tasche.', 'Der Schlüssel ist in dem Tasche.', 'Der Schlüssel ist auf der Tasche.'], 0),
    gap('Der Hund ist hinter ___ Haus.', ['dem', 'der', 'die'], 0, 'Köpek evin arkasında.'),
    meaning('Die Post ist zwischen der Bank und dem Supermarkt.', ['Postane bankayla süpermarketin arasında.', 'Postane bankanın yanında.', 'Postane süpermarketin arkasında.'], 0),
    compare(['Die Tasche ist auf dem Stuhl.', 'Die Tasche ist auf der Stuhl.'], 0),
    typeIn('Almanca yaz: çanta', ['Tasche', 'die Tasche'], { tr: 'çanta' }),
  ),
  summary: [
    '`in` içinde · `auf` üstünde · `unter` altında · `neben` yanında · `hinter` arkasında · `vor` önünde · `zwischen` arasında',
    '`der` / `das` → `dem`: `auf dem Tisch` · `die` → `der`: `in der Tasche`',
    '`in dem` = `im`: `im Park`, `im Garten`',
  ],
});

export const A1_CH8: ChapterDef = {
  id: 'a1-8',
  title: 'Şehirde ve yolda',
  description: 'Şehirdeki yerler, yol sormak, ulaşım ve yer bildiren kelimeler.',
  topics: [
    { id: 'a1-8-1', title: 'Şehirde', lessons: [orte, weg] },
    { id: 'a1-8-2', title: 'Yolda ve evde', lessons: [verkehr, praep] },
  ],
};
