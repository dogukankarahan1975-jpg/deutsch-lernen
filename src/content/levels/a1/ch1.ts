// A1 – Bölüm 1: Tanışma (Name, Herkunft, Wohnort, Sprachen, Alter, Adresse, Formulare)
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adv, compare, err, ex, fix, gap, match, meaning, noun, order, other, phrase, pick, pron, read, situation, tf, translate, verb } from '../../helpers';

// ---------------------------------------------------------------------------
const heissen = lesson({
  id: 'a1-heissen',
  title: 'Benim adım … – Ich heiße …',
  goal: 'Adını söylemeyi ve birinin adını sormayı öğreneceksin.',
  intro: [
    'Almanya’da yeni biriyle tanışırken, doktorda veya resmî bir dairede ilk soru genelde şudur: **Adınız ne?**',
    'Bu derste adını söylemeyi ve başkalarına adını sormayı öğreneceksin.',
  ],
  words: [
    verb('heissen', 'heißen', 'adı … olmak', {
      ok: 'haysın',
      forms: ['heiße', 'heißt'],
      ex: { de: 'Ich heiße Ayşe.', tr: 'Benim adım Ayşe.' },
      note: 'Kelime kelime: “Ben Ayşe diye çağrılıyorum.” Almancada ad böyle söylenir.',
    }),
    other('wie', 'wie', 'nasıl / ne', { ok: 'vii', note: '`Wie heißen Sie?` sorusunda **ne** anlamındadır: Adınız ne?' }),
    other('mein', 'mein', 'benim (der ve das ile)', { ok: 'mayn', ex: { de: 'Mein Name ist Ayşe.', tr: 'Benim adım Ayşe.' } }),
    pron('sie-resmi', 'Sie', 'siz (resmî)', { ok: 'zi', note: 'Resmî **siz** her zaman büyük harfle yazılır: `Sie`.' }),
    phrase('freut-mich', 'Freut mich!', 'Memnun oldum!', { ok: 'froyt mih' }),
  ],
  known: ['heißen'],
  reuse: ['name', 'guten-tag', 'frau', 'herr'],
  skills: [{ id: 'heissen', title: 'Adını söylemek ve sormak (heißen)', type: 'grammar' }],
  explain: [
    {
      title: 'Adını söylemek',
      text: ['Almancada adını söylemenin iki yolu var:'],
      pairs: [
        { tr: 'Benim adım Ayşe.', de: 'Ich {heiße} Ayşe.' },
        { tr: 'Benim adım Ayşe.', de: '{Mein Name} ist Ayşe.' },
      ],
      tip: 'İkisi de doğru. Günlük konuşmada `Ich heiße …` daha sık kullanılır.',
    },
    {
      title: 'Adını sormak: sen ve siz',
      text: ['Birine adını sorarken yine **sen** ve **siz** farkı var:'],
      pairs: [
        { tr: 'Adın ne? (sen)', de: 'Wie {heißt} du?' },
        { tr: 'Adınız ne? (siz)', de: 'Wie {heißen} Sie?' },
      ],
    },
    {
      title: 'Fiil kişiye göre değişir',
      text: [
        '`heißen` bir fiildir. Hatırla: Almancada fiil, kişiye göre değişir.',
        '`ich` ile sonu **-e**, `du` ile **-t**, `Sie` ile **-en** olur.',
      ],
      table: {
        head: ['Kişi', 'heißen', 'Türkçe'],
        rows: [
          ['ich', 'heiße', 'benim adım …'],
          ['du', 'heißt', 'senin adın …'],
          ['Sie', 'heißen', 'sizin adınız …'],
        ],
        deCols: [0, 1],
      },
      tip: '`du heißt`: Kökte zaten bir **ß** (s sesi) olduğu için sadece **t** eklenir.',
    },
    {
      title: 'Bir tanışma',
      examples: [
        { de: '– Guten Tag! Wie heißen Sie?', tr: '– İyi günler! Adınız ne?' },
        { de: '– Ich heiße Ayşe Yılmaz.', tr: '– Benim adım Ayşe Yılmaz.' },
        { de: '– Freut mich, Frau Yılmaz!', tr: '– Memnun oldum, Yılmaz Hanım!' },
      ],
      warn: 'Resmî `Sie` (siz) her zaman büyük harfle yazılır. Küçük `sie` ise “o (kadın)” demektir.',
    },
  ],
  practice: ex(
    gap('Ich ___ Ayşe.', ['heiße', 'heißt', 'heißen'], 0, 'Benim adım Ayşe.'),
    gap('Wie ___ du?', ['heißt', 'heiße', 'heißen'], 0, 'Adın ne?'),
    gap('Wie ___ Sie?', ['heißen', 'heißt', 'heiße'], 0, 'Adınız ne?'),
    gap('___ Name ist Mehmet.', ['Mein', 'Ich', 'Wie'], 0, 'Benim adım Mehmet.'),
    situation('Doktorun yardımcısı adını soruyor (resmî). Hangi soruyu sorar?', ['Wie heißen Sie?', 'Wie heißt du?', "Wie geht's?"], 0),
    situation('Parkta küçük bir çocuğa adını soruyorsun.', ['Wie heißt du?', 'Wie heißen Sie?', 'Was ist das?'], 0),
    situation('Biri kendini tanıttı. “Memnun oldum” demek istiyorsun.', ['Freut mich!', 'Kein Problem!', 'Gute Nacht!'], 0),
    translate('Benim adım Fatma.', ['Ich heiße Fatma.', 'Ich bin heiße Fatma.', 'Mein heiße Fatma.'], 0),
    order('Wie heißen Sie?', 'Adınız ne?'),
    order('Mein Name ist Ali.', 'Benim adım Ali.'),
    order('Ich heiße Elif Kaya.', 'Benim adım Elif Kaya.'),
    err('Ich heißt Ayşe.', 1, 'heiße', 'Benim adım Ayşe.', '`ich` ile `heiße` kullanılır.'),
    err('Wie heiße du?', 1, 'heißt', 'Adın ne?', '`du` ile `heißt` kullanılır.'),
    match('Kişiyi doğru fiille eşleştir.', [
      ['ich', { de: 'heiße' }],
      ['du', { de: 'heißt' }],
      ['Sie', { de: 'heißen' }],
    ]),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Frau Weber', de: 'Guten Tag! Wie heißen Sie?' },
          { who: 'Ayşe', de: 'Ich heiße Ayşe Yılmaz.' },
          { who: 'Frau Weber', de: 'Freut mich, Frau Yılmaz!' },
        ],
      },
      [
        { q: 'Ayşe’nin soyadı ne?', opts: ['Yılmaz', 'Weber', 'Ayşe'], a: 0 },
        { q: 'Frau Weber, Ayşe ile nasıl konuşuyor?', opts: ['Resmî (siz)', 'Samimi (sen)'], a: 0 },
      ],
    ),
    tf('Mein Name ist Can.', true, { tr: 'Benim adım Can.' }),
  ),
  test: ex(
    situation('Kursta yanındaki kadına (resmî) adını sor.', ['Wie heißen Sie?', 'Wie heißt du?', 'Wie geht es Ihnen?'], 0),
    gap('Hallo! Ich ___ Murat.', ['heiße', 'heißt', 'heißen'], 0, 'Merhaba! Benim adım Murat.'),
    meaning('Wie heißt du?', ['Adın ne?', 'Nasılsın?', 'Nerelisin?'], 0),
    translate('Adınız ne?', ['Wie heißen Sie?', 'Wie heißt Sie?', 'Wie heißen du?'], 0),
    compare(['Mein Name ist Anna.', 'Mein Name heißt Anna.'], 0, { why: 'Doğrusu: `Mein Name ist Anna.` veya `Ich heiße Anna.`' }),
    tf('Ich heiße Elif.', true, { tr: 'Benim adım Elif.' }),
  ),
  summary: [
    '`Ich heiße …` / `Mein Name ist …` = Benim adım …',
    '`Wie heißt du?` = Adın ne? (sen)',
    '`Wie heißen Sie?` = Adınız ne? (siz)',
    '`Freut mich!` = Memnun oldum!',
  ],
});

// ---------------------------------------------------------------------------
const woher = lesson({
  id: 'a1-woher',
  title: 'Nerelisin? Nerede oturuyorsun?',
  goal: 'Nereden geldiğini ve nerede oturduğunu söylemeyi öğreneceksin.',
  intro: [
    'Tanışırken çok sorulan iki soru: **Nerelisin?** ve **Nerede oturuyorsun?**',
    'Bu derste bu soruları sormayı ve cevap vermeyi öğreneceksin.',
  ],
  words: [
    other('woher', 'woher', 'nereden', { ok: 'voher' }),
    other('aus', 'aus', '…den / …dan (nereden?)', { ok: 'aus' }),
    noun('tuerkei', 'die', 'Türkei', 'Türkiye', { ok: 'türkay', em: '🇹🇷', pl: '-' }),
    other('deutschland', 'Deutschland', 'Almanya', { ok: 'doyçlant', em: '🇩🇪' }),
    verb('wohnen', 'wohnen', 'oturmak / yaşamak (bir yerde)', { ok: 'voonın', forms: ['wohne', 'wohnst', 'wohnt'] }),
    other('in', 'in', '…de / …da (nerede?)', { ok: 'in' }),
    other('wo', 'wo', 'nerede', { ok: 'vo' }),
  ],
  known: ['komme', 'kommst', 'kommt'],
  reuse: ['kommen', 'stadt', 'heissen'],
  skills: [{ id: 'woher-wo', title: 'Nereli olduğunu ve nerede oturduğunu söylemek', type: 'communication' }],
  explain: [
    {
      title: 'Nerelisin?',
      text: ['`woher` = **nereden**, `aus` = **-den / -dan**.', 'Kelime kelime: “Nereden geliyorsun?” – “Türkiye’den geliyorum.”'],
      pairs: [
        { tr: 'Nerelisin? (sen)', de: 'Woher {kommst} du?' },
        { tr: 'Nerelisiniz? (siz)', de: 'Woher {kommen} Sie?' },
        { tr: 'Türkiye’denim.', de: 'Ich {komme} aus der Türkei.' },
      ],
    },
    {
      title: 'Ülkeler',
      text: [
        'Çoğu ülke adı artikelsiz kullanılır: `aus Deutschland` = Almanya’dan.',
        'Ama bazı ülkeler artikelle kullanılır. Türkiye de öyle: `die Türkei`. O zaman `aus der Türkei` deriz.',
      ],
      tip: 'Bunu bir kalıp olarak ezberle: `Ich komme aus der Türkei.`',
    },
    {
      title: 'Nerede oturuyorsun?',
      text: ['`wo` = **nerede**, `in` = **-de / -da**.', '`wohnen` hem **oturmak** hem **yaşamak** demektir (bir şehirde, bir evde).'],
      pairs: [
        { tr: 'Nerede oturuyorsun?', de: 'Wo {wohnst} du?' },
        { tr: 'Nerede oturuyorsunuz?', de: 'Wo {wohnen} Sie?' },
        { tr: 'Köln’de oturuyorum.', de: 'Ich {wohne} in Köln.' },
      ],
    },
    {
      title: 'Fiil yine kişiye göre değişiyor',
      text: ['Fark ettin mi? `ich` ile fiilin sonu **-e**, `du` ile **-st**, `er` / `sie` ile **-t**, `Sie` ile **-en**. Bu kuralı sonraki bölümde ayrıntılı öğreneceğiz.'],
      table: {
        head: ['Kişi', 'kommen', 'wohnen'],
        rows: [
          ['ich', 'komme', 'wohne'],
          ['du', 'kommst', 'wohnst'],
          ['er / sie', 'kommt', 'wohnt'],
          ['Sie', 'kommen', 'wohnen'],
        ],
        deCols: [0, 1, 2],
      },
      warn: '`wo` (nerede) ve `woher` (nereden) karışmasın: `Wo wohnen Sie?` – `In Köln.` / `Woher kommen Sie?` – `Aus der Türkei.`',
    },
  ],
  practice: ex(
    gap('Ich komme ___ der Türkei.', ['aus', 'in', 'wo'], 0, 'Türkiye’denim.'),
    gap('Ich wohne ___ Berlin.', ['in', 'aus', 'woher'], 0, 'Berlin’de oturuyorum.'),
    gap('___ kommen Sie?', ['Woher', 'Wo', 'Wie'], 0, 'Nerelisiniz?'),
    gap('___ wohnst du?', ['Wo', 'Woher', 'Wie'], 0, 'Nerede oturuyorsun?'),
    gap('Ich ___ in Hamburg.', ['wohne', 'wohnst', 'wohnt'], 0, 'Hamburg’da oturuyorum.'),
    gap('Woher ___ du?', ['kommst', 'komme', 'kommen'], 0, 'Nerelisin?'),
    situation('Biri soruyor: “Woher kommen Sie?” Türkiye’densin.', ['Ich komme aus der Türkei.', 'Ich komme in der Türkei.', 'Ich bin Türkei.'], 0),
    situation('Biri soruyor: “Wo wohnen Sie?” Köln’de oturuyorsun.', ['In Köln.', 'Aus Köln.', 'Ich heiße Köln.'], 0),
    translate('Almanya’da oturuyorum.', ['Ich wohne in Deutschland.', 'Ich wohne aus Deutschland.', 'Ich komme in Deutschland.'], 0),
    meaning('Woher kommst du?', ['Nerelisin?', 'Nerede oturuyorsun?', 'Nasılsın?'], 0),
    order('Ich komme aus der Türkei.', 'Türkiye’denim.'),
    order('Wo wohnen Sie?', 'Nerede oturuyorsunuz?'),
    err('Ich wohne aus Köln.', 2, 'in', 'Köln’de oturuyorum.', 'Nerede? → `in`. Nereden? → `aus`.'),
    err('Woher kommt du?', 2, 'kommst', 'Nerelisin?', '`du` ile `kommst` kullanılır.'),
  ),
  review: ex(
    read({ title: 'Tanışma', text: ['Ich heiße Mehmet Demir.', 'Ich komme aus der Türkei, aus Izmir.', 'Ich wohne in Frankfurt.'] }, [
      { q: 'Mehmet nereli?', opts: ['İzmir’den (Türkiye)', 'Frankfurt’tan', 'Köln’den'], a: 0 },
      { q: 'Mehmet nerede oturuyor?', opts: ['Frankfurt’ta', 'İzmir’de', 'Köln’de'], a: 0 },
    ]),
    tf('Ich wohne in Deutschland.', true, { tr: 'Almanya’da oturuyorum.' }),
  ),
  test: ex(
    read(
      {
        dialog: [
          { who: 'Anna', de: 'Woher kommen Sie?' },
          { who: 'Ayşe', de: 'Aus der Türkei. Und Sie?' },
          { who: 'Anna', de: 'Ich komme aus Deutschland. Ich wohne hier in Köln.' },
        ],
      },
      [{ q: 'Anna nereli?', opts: ['Almanya’dan', 'Türkiye’den', 'İzmir’den'], a: 0 }],
    ),
    gap('Wo ___ Sie?', ['wohnen', 'wohnst', 'wohne'], 0, 'Nerede oturuyorsunuz?'),
    translate('Nerelisiniz?', ['Woher kommen Sie?', 'Wo kommen Sie?', 'Woher wohnen Sie?'], 0),
    compare(['Ich komme aus der Türkei.', 'Ich komme aus Türkei.'], 0, { why: '`die Türkei` → `aus der Türkei`.' }),
    meaning('Wo wohnst du?', ['Nerede oturuyorsun?', 'Nerelisin?', 'Adın ne?'], 0),
  ),
  summary: [
    '`Woher kommst du?` / `Woher kommen Sie?` = Nerelisin? / Nerelisiniz?',
    '`Ich komme aus der Türkei.` = Türkiye’denim.',
    '`Wo wohnst du?` / `Wo wohnen Sie?` = Nerede oturuyorsun? / Nerede oturuyorsunuz?',
    '`Ich wohne in Köln.` = Köln’de oturuyorum.',
    '`wo` = nerede, `woher` = nereden',
  ],
});

// ---------------------------------------------------------------------------
const sprechen = lesson({
  id: 'a1-sprechen',
  title: 'Hangi dilleri konuşuyorsun?',
  goal: 'Hangi dilleri konuştuğunu söylemeyi ve yavaş konuşulmasını rica etmeyi öğreneceksin.',
  intro: [
    'Almanya’da sık sorulan bir soru: **Almanca konuşuyor musunuz?**',
    'Bu derste dillerden bahsetmeyi öğreneceksin. Bir de çok işine yarayacak cümleler var: **Lütfen yavaş!**',
  ],
  words: [
    verb('sprechen', 'sprechen', 'konuşmak', { ok: 'şprehın', forms: ['spreche', 'sprichst', 'spricht'] }),
    other('tuerkisch', 'Türkisch', 'Türkçe (dil)', { ok: 'türkiş' }),
    phrase('ein-bisschen', 'ein bisschen', 'biraz', { ok: 'ayn bishın' }),
    verb('verstehen', 'verstehen', 'anlamak', { ok: 'ferşte-en', forms: ['verstehe', 'verstehst', 'versteht'] }),
    adv('langsam', 'langsam', 'yavaş', { ok: 'langzam', em: '🐢' }),
    noun('sprache', 'die', 'Sprache', 'dil (lisan)', { ok: 'şprahe', pl: 'Sprachen' }),
    other('welche', 'welche', 'hangi', { ok: 'velhe' }),
  ],
  reuse: ['deutsch', 'woher', 'wohnen'],
  skills: [{ id: 'sprechen', title: 'Dil konuşmak (sprechen)', type: 'grammar' }],
  explain: [
    {
      title: 'Dil konuşmak: `sprechen`',
      text: ['`sprechen` = **konuşmak**. Dil adları büyük harfle yazılır: `Türkisch`, `Deutsch`.'],
      pairs: [
        { tr: 'Türkçe konuşuyorum.', de: 'Ich {spreche} Türkisch.' },
        { tr: 'Biraz Almanca konuşuyorum.', de: 'Ich {spreche} ein bisschen Deutsch.' },
      ],
    },
    {
      title: 'Sorular',
      pairs: [
        { tr: 'Hangi dilleri konuşuyorsunuz?', de: 'Welche Sprachen sprechen Sie?' },
        { tr: 'Almanca konuşuyor musun?', de: 'Sprichst du Deutsch?' },
      ],
      text: ['Dikkat: `sprechen` fiili `du` ve `er` / `sie` ile biraz değişir: **e → i**.'],
    },
    {
      title: 'Harfi değişen fiil',
      table: {
        head: ['Kişi', 'sprechen'],
        rows: [
          ['ich', 'spreche'],
          ['du', 'spr{i}chst'],
          ['er / sie', 'spr{i}cht'],
          ['Sie', 'sprechen'],
        ],
        deCols: [0, 1],
      },
      warn: '`du sprichst`, `er spricht` – burada **e** harfi **i** olur. Böyle değişen birkaç önemli fiil var; onları yavaş yavaş öğreneceğiz.',
    },
    {
      title: 'Çok işe yarayan cümleler',
      examples: [
        { de: 'Ich spreche nicht so gut Deutsch.', tr: 'Almancam çok iyi değil.' },
        { de: 'Bitte langsam!', tr: 'Lütfen yavaş (konuşun)!' },
        { de: 'Ich verstehe ein bisschen Deutsch.', tr: 'Biraz Almanca anlıyorum.' },
      ],
      tip: 'Bu cümleleri ezberle! Doktorda, resmî dairede, telefonda çok işine yarar.',
    },
  ],
  practice: ex(
    gap('Ich ___ Türkisch.', ['spreche', 'sprichst', 'spricht'], 0, 'Türkçe konuşuyorum.'),
    gap('___ du Deutsch?', ['Sprichst', 'Spreche', 'Sprechen'], 0, 'Almanca konuşuyor musun?'),
    gap('Er ___ sehr gut Deutsch.', ['spricht', 'spreche', 'sprechen'], 0, 'O çok iyi Almanca konuşuyor.'),
    situation('Doktor çok hızlı konuşuyor. Ne dersin?', ['Bitte langsam!', 'Sehr gut!', 'Ich spreche Türkisch.'], 0),
    situation('Biri soruyor: “Sprechen Sie Deutsch?” Biraz konuşuyorsun.', ['Ja, ein bisschen.', 'Nein, danke.', 'Ich heiße Deutsch.'], 0),
    translate('Biraz Almanca anlıyorum.', ['Ich verstehe ein bisschen Deutsch.', 'Ich spreche sehr gut Deutsch.', 'Ich verstehe nicht.'], 0),
    meaning('Welche Sprachen sprechen Sie?', ['Hangi dilleri konuşuyorsunuz?', 'Almanca konuşuyor musunuz?', 'Nerelisiniz?'], 0),
    order('Ich spreche ein bisschen Deutsch.', 'Biraz Almanca konuşuyorum.'),
    order('Sprechen Sie Türkisch?', 'Türkçe konuşuyor musunuz?'),
    err('Du sprechst gut Deutsch.', 1, 'sprichst', 'İyi Almanca konuşuyorsun.', '`du` ile **e → i** olur: `sprichst`.'),
    tf('Ich verstehe nicht.', true, { tr: 'Anlamıyorum.' }),
  ),
  review: ex(
    read(
      {
        text: [
          'Ich heiße Elif. Ich komme aus der Türkei.',
          'Ich spreche Türkisch und ein bisschen Deutsch.',
          'Ich verstehe Deutsch gut, aber ich spreche nicht so gut.',
        ],
      },
      [
        { q: 'Elif hangi dilleri konuşuyor?', opts: ['Türkçe ve biraz Almanca', 'Sadece Türkçe', 'Çok iyi Almanca'], a: 0 },
        { q: 'Elif için hangisi daha kolay?', opts: ['Almanca anlamak', 'Almanca konuşmak'], a: 0 },
      ],
    ),
    tf('Er spricht Türkisch.', true, { tr: 'O Türkçe konuşuyor.' }),
  ),
  test: ex(
    gap('Sie ___ Deutsch und Türkisch.', ['spricht', 'sprichst', 'spreche'], 0, 'O (kadın) Almanca ve Türkçe konuşuyor.'),
    situation('Telefonda biri çok hızlı Almanca konuşuyor. Yavaş konuşmasını rica et.', ['Bitte langsam!', 'Kein Problem!', 'Freut mich!'], 0),
    meaning('Ich spreche nicht so gut Deutsch.', ['Almancam çok iyi değil.', 'Çok iyi Almanca konuşuyorum.', 'Almanca anlamıyorum.'], 0),
    translate('Türkçe konuşuyor musun?', ['Sprichst du Türkisch?', 'Spreche du Türkisch?', 'Du Türkisch sprichst?'], 0),
    compare(['Ich spreche ein bisschen Deutsch.', 'Ich spreche Deutsch ein bisschen.'], 0),
  ),
  summary: [
    '`Ich spreche Türkisch und ein bisschen Deutsch.`',
    '`sprechen`: ich spreche, du **sprichst**, er/sie **spricht**, Sie sprechen',
    '`Bitte langsam!` = Lütfen yavaş!',
    '`Ich verstehe ein bisschen Deutsch.` = Biraz Almanca anlıyorum.',
  ],
});

// ---------------------------------------------------------------------------
const alter = lesson({
  id: 'a1-alter',
  title: 'Yaş, telefon ve adres',
  goal: 'Yaşını, telefon numaranı ve adresini söylemeyi öğreneceksin.',
  intro: [
    'Doktorda, bankada, okulda sık sık şu bilgiler sorulur: **yaşın, telefon numaran, adresin**.',
    'Bu derste bunları Almanca söylemeyi öğreneceksin. Sayıları zaten biliyorsun – şimdi onları kullanacağız!',
  ],
  words: [
    noun('jahr', 'das', 'Jahr', 'yıl', { ok: 'yaar', pl: 'Jahre' }),
    phrase('wie-alt', 'Wie alt …?', 'Kaç yaşında …?', { ok: 'vii alt' }),
    noun('telefonnummer', 'die', 'Telefonnummer', 'telefon numarası', { ok: 'telefonnumır', em: '📱' }),
    noun('adresse', 'die', 'Adresse', 'adres', { ok: 'adrese', em: '📮' }),
    noun('hausnummer', 'die', 'Hausnummer', 'kapı numarası', { ok: 'hausnumır' }),
    other('meine', 'meine', 'benim (die ile)', { ok: 'mayne' }),
    other('ihre-resmi', 'Ihre', 'sizin (die ile, resmî)', { ok: 'iire' }),
    other('sind', 'sind', '(siz) …-siniz', { ok: 'zint', note: 'Resmî `Sie` ile kullanılır: `Sie sind` = siz …-siniz.' }),
  ],
  reuse: ['heissen', 'woher', 'wohnen', 'strasse'],
  skills: [{ id: 'kisisel-bilgi', title: 'Yaş, telefon ve adres söylemek', type: 'communication' }],
  explain: [
    {
      title: 'Kaç yaşındasın?',
      text: [
        'Almancada yaş söylerken `alt` kelimesi kullanılır: `Ich bin 52 Jahre alt.` Kelime kelime: “52 yıl yaşlıyım.”',
        'Bu garip gelebilir ama Almancada herkes böyle söyler – gençler de!',
      ],
      pairs: [
        { tr: 'Kaç yaşındasın?', de: 'Wie alt {bist} du?' },
        { tr: 'Kaç yaşındasınız?', de: 'Wie alt {sind} Sie?' },
        { tr: '52 yaşındayım.', de: 'Ich bin zweiundfünfzig Jahre alt.' },
      ],
      tip: 'Kısa cevap da olur: `Zweiundfünfzig.`',
    },
    {
      title: 'Telefon numarası',
      text: [
        'Telefon numarası genelde rakam rakam söylenir.',
        'Dikkat: Almancada “Telefon numaranız **ne**?” diye değil, “**nasıl**?” (`wie`) diye sorulur.',
      ],
      examples: [
        { de: 'Wie ist Ihre Telefonnummer?', tr: 'Telefon numaranız ne?' },
        { de: 'Meine Telefonnummer ist null – eins – fünf – sieben …', tr: 'Telefon numaram 0157 …' },
      ],
    },
    {
      title: 'Adres',
      text: ['Almanya’da adres şöyle yazılır: önce cadde, sonra kapı numarası; alt satırda posta kodu ve şehir.'],
      examples: [
        { de: 'Wie ist Ihre Adresse?', tr: 'Adresiniz ne?' },
        { de: 'Meine Adresse ist Hauptstraße zwölf in Köln.', tr: 'Adresim Köln’de, Hauptstraße 12.' },
      ],
      tip: 'Cadde adlarının çoğu **-straße** ile biter: Hauptstraße, Goethestraße…',
    },
    {
      title: '`mein` mi, `meine` mi?',
      text: ['`der Name` → `mein Name`', '`die Adresse` → `meine Adresse`', '`die Telefonnummer` → `meine Telefonnummer`'],
      tip: 'Hatırla: `ein` → `eine` gibi, **die** kelimelerinde `mein` → `meine` olur.',
      warn: '“Ich bin 52 Jahre.” eksik kalır. Sonuna `alt` ekle: `Ich bin 52 Jahre alt.`',
    },
  ],
  practice: ex(
    gap('Ich bin vierzig Jahre ___.', ['alt', 'jung', 'neu'], 0, '40 yaşındayım.'),
    gap('Wie alt ___ du?', ['bist', 'bin', 'sind'], 0, 'Kaç yaşındasın?'),
    gap('Wie alt ___ Sie?', ['sind', 'bist', 'ist'], 0, 'Kaç yaşındasınız?'),
    gap('___ Adresse ist Hauptstraße fünf.', ['Meine', 'Mein', 'Ich'], 0, 'Adresim Hauptstraße 5.'),
    gap('___ Name ist Kaya.', ['Mein', 'Meine', 'Ihre'], 0, 'Benim adım Kaya.'),
    gap('Wie ist ___ Telefonnummer?', ['Ihre', 'Ich', 'Sie'], 0, 'Telefon numaranız ne?'),
    situation('Doktorda soruyorlar: “Wie alt sind Sie?” 52 yaşındasın.', ['Ich bin zweiundfünfzig Jahre alt.', 'Ich bin fünfundzwanzig Jahre alt.', 'Ich heiße zweiundfünfzig.'], 0),
    pick('“Ich bin fünfunddreißig Jahre alt.” Bu kişi kaç yaşında?', ['35', '53', '30'], 0, { lang: 'tr' }),
    meaning('Wie ist Ihre Adresse?', ['Adresiniz ne?', 'Telefon numaranız ne?', 'Nerelisiniz?'], 0),
    order('Ich bin zweiundfünfzig Jahre alt.', '52 yaşındayım.'),
    order('Wie ist Ihre Telefonnummer?', 'Telefon numaranız ne?'),
    fix('Ich bin vierzig Jahre.', ['Ich bin vierzig Jahre alt.', 'Ich vierzig Jahre alt.', 'Ich bin alt vierzig Jahre.'], 0),
    err('Meine Name ist Ali.', 0, 'Mein', 'Benim adım Ali.', '`der Name` → `mein Name`.'),
  ),
  review: ex(
    read({ title: 'Ayşe', text: ['Ich heiße Ayşe Yılmaz.', 'Ich bin zweiundfünfzig Jahre alt.', 'Meine Adresse ist Hauptstraße zwölf in Köln.'] }, [
      { q: 'Ayşe kaç yaşında?', opts: ['52', '25', '42'], a: 0 },
      { q: 'Ayşe hangi şehirde oturuyor?', opts: ['Köln’de', 'Berlin’de', 'İzmir’de'], a: 0 },
    ]),
    pick('“Meine Hausnummer ist siebenundzwanzig.” Kapı numarası kaç?', ['27', '72', '17'], 0, { lang: 'tr' }),
  ),
  test: ex(
    pick('“Ich bin achtundvierzig Jahre alt.” Kaç yaşında?', ['48', '84', '40'], 0, { lang: 'tr' }),
    gap('Meine ___ ist null – eins – fünf …', ['Telefonnummer', 'Adresse', 'Name'], 0, 'Telefon numaram 0 1 5 …'),
    translate('Kaç yaşındasınız?', ['Wie alt sind Sie?', 'Wie alt bist Sie?', 'Wie Jahre sind Sie?'], 0),
    compare(['Ich bin sechzig Jahre alt.', 'Ich bin sechzig alt Jahre.'], 0),
    meaning('Wie alt bist du?', ['Kaç yaşındasın?', 'Nasılsın?', 'Adın ne?'], 0),
  ),
  summary: [
    '`Wie alt sind Sie?` – `Ich bin 52 Jahre alt.`',
    '`Wie ist Ihre Telefonnummer?` – `Meine Telefonnummer ist …`',
    '`Wie ist Ihre Adresse?` – `Meine Adresse ist …`',
    '`mein Name` ama `meine Adresse` (die → -e)',
  ],
});

// ---------------------------------------------------------------------------
const formular = lesson({
  id: 'a1-formular',
  title: 'Form doldurmak',
  goal: 'Resmî formlarda en sık görülen kelimeleri tanıyacak ve bir formu anlayacaksın.',
  intro: [
    'Almanya’da birçok form doldurmak gerekir: doktorda, belediyede, okulda, bankada.',
    'Bu derste formlarda en çok görülen kelimeleri öğreneceksin. Böylece bir form gördüğünde ne yazman gerektiğini anlarsın.',
  ],
  words: [
    noun('formular', 'das', 'Formular', 'form', { ok: 'formular', em: '📝', pl: 'Formulare' }),
    noun('vorname', 'der', 'Vorname', 'ad (ilk ad)', { ok: 'forname' }),
    noun('nachname', 'der', 'Nachname', 'soyadı', { ok: 'nahname' }),
    noun('geburtsdatum', 'das', 'Geburtsdatum', 'doğum tarihi', { ok: 'geburtsdatum', em: '🎂' }),
    noun('staatsangehoerigkeit', 'die', 'Staatsangehörigkeit', 'vatandaşlık', { ok: 'ştaatsangehörihkayt' }),
    noun('wohnort', 'der', 'Wohnort', 'oturduğun şehir', { ok: 'voonort' }),
    noun('plz', 'die', 'PLZ', 'posta kodu', { ok: 'pe-el-tset', note: 'Uzun hali: `die Postleitzahl`. Formlarda hep kısaltma olarak görürsün.' }),
    noun('datum', 'das', 'Datum', 'tarih', { ok: 'datum', em: '🗓️' }),
    noun('unterschrift', 'die', 'Unterschrift', 'imza', { ok: 'untırşrift', em: '✍️' }),
  ],
  known: ['Postleitzahl'],
  reuse: ['adresse', 'hausnummer', 'telefonnummer', 'strasse', 'name'],
  skills: [{ id: 'formular', title: 'Basit formları anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Formdaki kelimeler',
      text: ['Bir formda genelde şu kelimeler yazar. Sağ tarafta neyi yazacağını görüyorsun:'],
      table: {
        head: ['Formda', 'Anlamı', 'Örnek'],
        rows: [
          ['Vorname', 'ad', 'Ayşe'],
          ['Nachname', 'soyadı', 'Yılmaz'],
          ['Geburtsdatum', 'doğum tarihi', '12.03.1974'],
          ['Staatsangehörigkeit', 'vatandaşlık', 'türkisch'],
          ['PLZ, Wohnort', 'posta kodu, şehir', '50667 Köln'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Ad ve soyad',
      text: [
        'Türkçede **ad** ve **soyad** deriz. Almanca formlarda: `Vorname` = ad, `Nachname` = soyadı.',
        'Bazen sadece `Name` yazar. O zaman genelde **soyadı** istenir.',
      ],
      tip: '**Vor-** = önce, **Nach-** = sonra. Önce gelen isim adın, sonra gelen soyadın.',
    },
    {
      title: 'Tarih nasıl yazılır?',
      text: ['Almanya’da tarih **gün.ay.yıl** diye yazılır, tıpkı Türkiye’deki gibi: **12.03.1974**.'],
      tip: 'Bazı formlarda tarih kutularında **TT.MM.JJJJ** yazar. TT = gün, MM = ay, JJJJ = yıl.',
    },
    {
      title: 'En altta: yer, tarih, imza',
      text: [
        'Formun en altında çoğu zaman şu yazar: **Ort, Datum, Unterschrift**.',
        '**Ort** = yer (şehir), `Datum` = tarih, `Unterschrift` = imza.',
      ],
      warn: 'İmzayı (`Unterschrift`) unutma! İmzasız formlar genelde geri gönderilir.',
    },
  ],
  practice: ex(
    pick('Formda “Vorname” yazıyor. Ne yazarsın?', ['Ayşe', 'Yılmaz', 'Köln'], 0, { lang: 'tr' }),
    pick('Formda “Nachname” yazıyor. Ne yazarsın?', ['Yılmaz', 'Ayşe', '52'], 0, { lang: 'tr' }),
    pick('Formda “Geburtsdatum” yazıyor. Ne yazarsın?', ['12.03.1974', 'Hauptstraße 5', '0157 1234567'], 0, { lang: 'tr' }),
    pick('Formda “Staatsangehörigkeit” yazıyor. Ne yazarsın?', ['türkisch', 'Köln', 'Ayşe'], 0, { lang: 'tr' }),
    pick('Formda “Unterschrift” yazıyor. Ne yaparsın?', ['İmzanı atarsın', 'Adını yazarsın', 'Tarihi yazarsın'], 0, { lang: 'tr' }),
    pick('Formda “PLZ” yazıyor. Ne yazarsın?', ['50667', 'Köln', 'Hauptstraße'], 0, { lang: 'tr' }),
    pick('Formda “Wohnort” yazıyor. Ne yazarsın?', ['Köln', 'Yılmaz', '12.03.1974'], 0, { lang: 'tr' }),
    pick('“Datum” ne demek?', ['tarih', 'imza', 'yer'], 0, { lang: 'tr' }),
    read({ title: 'Formular', text: ['Nachname: Kaya', 'Vorname: Murat', 'Geburtsdatum: 05.11.1970', 'Wohnort: Bremen'] }, [
      { q: 'Bu kişinin adı ne?', opts: ['Murat', 'Kaya', 'Bremen'], a: 0 },
      { q: 'Nerede oturuyor?', opts: ['Bremen’de', 'Kaya’da', 'Murat’ta'], a: 0 },
      { q: 'Doğum tarihi ne?', opts: ['5 Kasım 1970', '11 Mayıs 1970', '5 Ocak 1970'], a: 0 },
    ]),
    tf('Unterschrift', true, { tr: 'imza' }),
  ),
  review: ex(
    read({ title: 'Formular', text: ['Name: Demir', 'Vorname: Leyla', 'Staatsangehörigkeit: türkisch', 'PLZ, Wohnort: 20095 Hamburg'] }, [
      { q: 'Leyla’nın vatandaşlığı ne?', opts: ['Türk', 'Alman', 'Hollandalı'], a: 0 },
      { q: 'Leyla hangi şehirde oturuyor?', opts: ['Hamburg', 'Demir', 'Leyla'], a: 0 },
    ]),
  ),
  test: ex(
    pick('Formun en altında “Ort, Datum, Unterschrift” yazıyor. “Unterschrift” için ne yaparsın?', ['İmza atarsın', 'Doğum tarihini yazarsın', 'Soyadını yazarsın'], 0, { lang: 'tr' }),
    pick('“Nachname” ne demek?', ['soyadı', 'ad', 'doğum yeri'], 0, { lang: 'tr' }),
    pick('“Geburtsdatum” için hangisi doğru?', ['24.06.1972', 'Köln', 'türkisch'], 0, { lang: 'tr' }),
    pick('Hangisi “vatandaşlık” demek?', ['Staatsangehörigkeit', 'Wohnort', 'Vorname'], 0),
    read({ title: 'Formular', text: ['Vorname: Hasan', 'Nachname: Aydın', 'Wohnort: München'] }, [
      { q: 'Bu kişinin soyadı ne?', opts: ['Aydın', 'Hasan', 'München'], a: 0 },
    ]),
  ),
  summary: [
    '`Vorname` = ad, `Nachname` = soyadı',
    '`Geburtsdatum` = doğum tarihi (gün.ay.yıl)',
    '`Staatsangehörigkeit` = vatandaşlık, `Wohnort` = oturduğun şehir, `PLZ` = posta kodu',
    'En altta: Ort (yer), `Datum` (tarih), `Unterschrift` (imza)',
  ],
});

export const A1_CH1: ChapterDef = {
  id: 'a1-1',
  title: 'Tanışma',
  description: 'Adını, nereli olduğunu, hangi dilleri konuştuğunu ve kişisel bilgilerini söylemek. Basit formları anlamak.',
  topics: [
    { id: 'a1-1-1', title: 'Kendini tanıtmak', lessons: [heissen, woher, sprechen] },
    { id: 'a1-1-2', title: 'Kişisel bilgiler', lessons: [alter, formular] },
  ],
};
