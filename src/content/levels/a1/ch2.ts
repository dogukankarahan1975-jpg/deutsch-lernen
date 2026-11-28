// A1 – Bölüm 2: Kişiler ve fiiller (Personalpronomen, sein, Präsens regelmäßiger Verben, haben)
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adv, compare, err, ex, gap, match, meaning, noun, order, other, pick, pron, read, situation, tf, translate, typeIn, verb } from '../../helpers';

// ---------------------------------------------------------------------------
const zamirler = lesson({
  id: 'a1-zamirler',
  title: 'Bütün kişiler ve “sein” (olmak)',
  goal: 'Almancadaki bütün kişi kelimelerini (ben, sen, o, biz, siz, onlar) ve `sein` fiilinin bütün hallerini öğreneceksin.',
  intro: [
    'Başlangıç bölümünde `ich`, `du`, `er` ve `sie` kelimelerini öğrendin. Şimdi bütün kişileri tamamlıyoruz: **biz, siz, onlar**.',
    'Ayrıca Almancanın en önemli fiilini bütün kişilerle göreceksin: `sein` = **olmak**.',
  ],
  words: [
    pron('es', 'es', 'o (das kelimeleri için)', { ok: 'es' }),
    pron('wir', 'wir', 'biz', { ok: 'viir' }),
    pron('ihr', 'ihr', 'siz (birden fazla, samimi)', { ok: 'iir' }),
    pron('sie-pl', 'sie', 'onlar', { ok: 'zi' }),
    other('seid', 'seid', '(siz) …-siniz (ihr ile)', { ok: 'zayt' }),
    verb('sein', 'sein', 'olmak', { ok: 'zayn' }),
  ],
  reuse: ['ich', 'du', 'er', 'sie', 'bin', 'bist', 'ist', 'sind'],
  skills: [{ id: 'sein-hepsi', title: 'Kişi zamirleri ve sein (olmak)', type: 'grammar' }],
  explain: [
    {
      title: 'Kişi kelimeleri',
      text: [
        'Bir kişinin adını tekrar tekrar söylemek yerine kısa kelimeler kullanırız: **ben, sen, o, biz, siz, onlar**.',
        'Bu kelimelere **kişi zamiri** denir: isim yerine kullanılan küçük kelimeler. İşte Almancadaki bütün kişiler:',
      ],
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['ben', 'ich'],
          ['sen', 'du'],
          ['o (erkek)', 'er'],
          ['o (kadın)', 'sie'],
          ['o (das kelimesi)', 'es'],
          ['biz', 'wir'],
          ['siz (arkadaşlar)', 'ihr'],
          ['onlar', 'sie'],
          ['siz (resmî)', 'Sie'],
        ],
        deCols: [1],
      },
    },
    {
      title: '`es`: das kelimeleri için',
      text: ['`es` = **o**. **das** ile kullanılan kelimeler için: `das Kind` → `es`, `das Auto` → `es`.'],
      examples: [
        { de: 'Das Kind ist müde. Es ist klein.', tr: 'Çocuk yorgun. O küçük.' },
        { de: 'Das Auto ist neu. Es ist rot.', tr: 'Araba yeni. O kırmızı.' },
      ],
      tip: 'Kural: `der` → `er`, `die` → `sie`, `das` → `es`.',
    },
    {
      title: 'Üç tane “sie”',
      text: [
        'Küçük harfle `sie` iki anlama gelebilir: **o (kadın)** ve **onlar**.',
        'Büyük harfle `Sie`: **siz (resmî)**.',
        'Hangisi olduğunu fiilden anlarız: `sie ist` = o …, `sie sind` = onlar …',
      ],
      warn: 'Cümlenin başında üçü de büyük harfle yazılır: `Sie`. O zaman anlamını cümlenin geri kalanından çıkar.',
    },
    {
      title: '`sein` = olmak: bütün haller',
      text: ['`sein` en önemli fiildir. Hemen her cümlede karşına çıkar. Biraz düzensizdir; tabloya iyi bak:'],
      table: {
        head: ['Kişi', 'sein', 'Türkçe'],
        rows: [
          ['ich', 'bin', 'ben …-im'],
          ['du', 'bist', 'sen …-sin'],
          ['er / sie / es', 'ist', 'o …'],
          ['wir', 'sind', 'biz …-iz'],
          ['ihr', 'seid', 'siz …-siniz'],
          ['sie / Sie', 'sind', 'onlar … / siz …-siniz'],
        ],
        deCols: [0, 1],
      },
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Wir sind müde.', tr: 'Biz yorgunuz.' },
        { de: 'Ihr seid hier.', tr: 'Siz buradasınız.' },
        { de: 'Sie sind krank.', tr: 'Onlar hasta. / Siz hastasınız.' },
      ],
      warn: '`wir sind` ve `sie sind` aynıdır. Ama `ihr` ile **seid** kullanılır, sind değil!',
    },
  ],
  practice: ex(
    gap('Wir ___ zu Hause.', ['sind', 'seid', 'ist'], 0, 'Biz evdeyiz.'),
    gap('Ihr ___ müde.', ['seid', 'sind', 'bist'], 0, 'Siz yorgunsunuz.'),
    gap('Das Kind ist klein. ___ ist müde.', ['Es', 'Er', 'Sie'], 0, 'Çocuk küçük. O yorgun.'),
    gap('Die Lampe ist neu. ___ ist schön.', ['Sie', 'Er', 'Es'], 0, 'Lamba yeni. O güzel.'),
    gap('Der Tisch ist alt. ___ ist braun.', ['Er', 'Es', 'Sie'], 0, 'Masa eski. O kahverengi.'),
    match('Kişiyi doğru fiille eşleştir.', [
      ['wir', { de: 'sind' }],
      ['ihr', { de: 'seid' }],
      ['er', { de: 'ist' }],
      ['du', { de: 'bist' }],
    ]),
    translate('Biz mutluyuz.', ['Wir sind glücklich.', 'Wir seid glücklich.', 'Wir ist glücklich.'], 0),
    translate('Onlar evde.', ['Sie sind zu Hause.', 'Sie ist zu Hause.', 'Sie seid zu Hause.'], 0),
    meaning('Ihr seid hier.', ['Siz buradasınız.', 'Biz buradayız.', 'Onlar burada.'], 0),
    order('Wir sind nicht müde.', 'Biz yorgun değiliz.'),
    order('Ihr seid glücklich.', 'Siz mutlusunuz.'),
    err('Wir seid müde.', 1, 'sind', 'Biz yorgunuz.', '`wir` ile `sind` kullanılır.'),
    err('Ihr sind zu Hause.', 1, 'seid', 'Siz evdesiniz.', '`ihr` ile `seid` kullanılır.'),
    pick('`Sie sind müde.` – Bu cümle ne anlama gelebilir?', ['Onlar yorgun. / Siz yorgunsunuz.', 'Sadece: O yorgun.', 'Biz yorgunuz.'], 0, { lang: 'tr' }),
    typeIn('Boşluğa doğru kelimeyi yaz.', ['sind'], { de: 'Wir ___ müde.', tr: 'Biz yorgunuz.' }),
  ),
  review: ex(
    read({ text: ['Hallo! Wir sind Ali und Elif.', 'Wir sind glücklich, aber sehr müde.', 'Und ihr? Seid ihr auch müde?'] }, [
      { q: 'Ali ve Elif nasıl?', opts: ['Mutlu ama çok yorgun', 'Hasta', 'Yorgun değil'], a: 0 },
    ]),
    gap('Ayşe und Ali ___ hier.', ['sind', 'ist', 'seid'], 0, 'Ayşe ve Ali burada.'),
  ),
  test: ex(
    gap('Das Mädchen ist hier. ___ ist glücklich.', ['Es', 'Er', 'Du'], 0, 'Kız çocuk burada. O mutlu.', {
      why: '`das Mädchen` → `es`. (Günlük konuşmada bazen `sie` de denir.)',
    }),
    translate('Siz (arkadaşlar) yorgunsunuz.', ['Ihr seid müde.', 'Ihr sind müde.', 'Sie ist müde.'], 0),
    compare(['Wir sind zu Hause.', 'Wir seid zu Hause.'], 0),
    tf('Es ist kalt.', true, { tr: 'Hava soğuk. (Kelime kelime: O soğuk.)' }),
    gap('Mehmet und ich, ___ sind müde.', ['wir', 'ihr', 'sie'], 0, 'Mehmet ve ben, biz yorgunuz.'),
    typeIn('Boşluğa doğru kelimeyi yaz.', ['seid'], { de: 'Ihr ___ hier.', tr: 'Siz buradasınız.' }),
  ),
  summary: [
    'Kişiler: `ich`, `du`, `er`, `sie`, `es`, `wir`, `ihr`, `sie` (onlar), `Sie` (resmî siz)',
    '`der` → `er`, `die` → `sie`, `das` → `es`',
    '`sein`: bin, bist, ist, sind, **seid**, sind',
  ],
});

// ---------------------------------------------------------------------------
const ichDu = lesson({
  id: 'a1-fiil-ich-du',
  title: 'Ich arbeite – du arbeitest',
  goal: 'Fiilin `ich` (ben) ve `du` (sen) ile nasıl değiştiğini öğreneceksin.',
  intro: [
    'Başlangıç bölümünde fiillerin sözlükteki halini öğrendin: `arbeiten`, `lernen`, `trinken` …',
    'Cümlede fiil biraz değişir. Bu derste `ich` ve `du` ile fiilin nasıl değiştiğini adım adım göreceksin.',
  ],
  words: [
    verb('kochen', 'kochen', 'yemek pişirmek', { ok: 'kohın', em: '🍳', forms: ['koche', 'kochst', 'kocht'] }),
    verb('kaufen', 'kaufen', 'satın almak', { ok: 'kaufın', em: '🛒', forms: ['kaufe', 'kaufst', 'kauft'] }),
    verb('machen', 'machen', 'yapmak', { ok: 'mahın', forms: ['mache', 'machst', 'macht'] }),
    verb('spielen', 'spielen', 'oynamak', { ok: 'şpiilın', em: '⚽', forms: ['spiele', 'spielst', 'spielt'] }),
    verb('brauchen', 'brauchen', '… lazım olmak / ihtiyacı olmak', { ok: 'brauhın', forms: ['brauche', 'brauchst', 'braucht'], note: '`Ich brauche Wasser.` = Suya ihtiyacım var. / Bana su lazım.' }),
  ],
  known: ['arbeite', 'arbeitest', 'lerne', 'lernst', 'trinke', 'trinkst', 'gehe', 'gehst', 'was'],
  reuse: ['arbeiten', 'lernen', 'trinken', 'wohnen'],
  skills: [{ id: 'fiil-ich-du', title: 'Fiil: ich ve du ile', type: 'grammar' }],
  explain: [
    {
      title: '1. Fiil ne anlatır?',
      text: [
        'Almancada bir kişinin ne yaptığını anlatırken **fiil** kullanırız. Örneğin **çalışmak** = `arbeiten`.',
        '`arbeiten` fiilin sözlükteki hali. Cümlede ise fiil, kişiye göre biraz değişir.',
      ],
    },
    {
      title: '2. Ben ve sen',
      text: ['Bu iki cümleye dikkatle bak:'],
      pairs: [
        { tr: 'Ben çalışıyorum.', de: 'Ich arbeit{e}.' },
        { tr: 'Sen çalışıyorsun.', de: 'Du arbeit{est}.' },
      ],
      tip: 'Ne değişti? **ben** → `arbeite`, **sen** → `arbeitest`.',
    },
    {
      title: '3. Kural',
      text: [
        'Almancada fiil, cümledeki kişiye göre değişir. Bu yüzden `ich` ve `du` ile fiil aynı şekilde kullanılmaz.',
        'Sözlükteki halin sonundaki **-en** gider, yerine yeni bir son gelir:',
        '`ich` → **-e**: ich wohn**e**, ich lern**e**',
        '`du` → **-st**: du wohn**st**, du lern**st**',
      ],
      table: {
        head: ['Sözlük', 'ich', 'du'],
        rows: [
          ['wohnen', 'wohn{e}', 'wohn{st}'],
          ['lernen', 'lern{e}', 'lern{st}'],
          ['kochen', 'koch{e}', 'koch{st}'],
          ['trinken', 'trink{e}', 'trink{st}'],
        ],
        deCols: [0, 1, 2],
      },
    },
    {
      title: '4. Türkçede de böyle!',
      text: [
        'Türkçede de fiilin sonu kişiye göre değişir: çalışıyor**um**, çalışıyor**sun**.',
        'Almancada da aynı mantık var: arbeit**e**, arbeit**est**. Sadece ekler farklı.',
      ],
      tip: 'Almancada **-yor** ve **-r** ayrımı yok: `Ich arbeite.` = Çalışıyorum. / Çalışırım.',
    },
    {
      title: '5. Başka örnekler',
      examples: [
        { de: 'Ich koche heute.', tr: 'Bugün ben yemek pişiriyorum.' },
        { de: 'Du kochst heute.', tr: 'Bugün sen yemek pişiriyorsun.' },
        { de: 'Ich kaufe Brot.', tr: 'Ekmek alıyorum.' },
        { de: 'Du kaufst Milch.', tr: 'Süt alıyorsun.' },
        { de: 'Was machst du?', tr: 'Ne yapıyorsun?' },
      ],
    },
    {
      title: '6. Küçük bir özel durum',
      text: ['Fiilin kökü **t** ile bitiyorsa (**arbeit-**), `du` ile araya bir **e** girer: du arbeit**e**st. Böylece okuması ve söylemesi kolaylaşır.'],
      warn: 'Sık yapılan hata: `ich` ile **-st** kullanmak. “Ich wohnst” yanlıştır. Doğrusu: `Ich wohne.`',
    },
  ],
  practice: ex(
    gap('Ich ___ heute.', ['arbeite', 'arbeitest', 'arbeiten'], 0, 'Bugün çalışıyorum.'),
    gap('Du ___ heute.', ['arbeitest', 'arbeite', 'arbeiten'], 0, 'Bugün çalışıyorsun.'),
    gap('Ich ___ Deutsch.', ['lerne', 'lernst', 'lernen'], 0, 'Almanca öğreniyorum.'),
    gap('Du ___ Tee.', ['trinkst', 'trinke', 'trinken'], 0, 'Çay içiyorsun.'),
    gap('Ich ___ Brot.', ['kaufe', 'kaufst', 'kaufen'], 0, 'Ekmek alıyorum.'),
    compare(['Ich wohne in Köln.', 'Ich wohnst in Köln.'], 0),
    compare(['Du kochst gut.', 'Du koche gut.'], 0),
    pick('`Du arbeitest.` – Kim çalışıyor?', ['Sen', 'Ben', 'O'], 0, { lang: 'tr' }),
    pick('`Ich lerne.` – Kim öğreniyor?', ['Ben', 'Sen', 'Biz'], 0, { lang: 'tr' }),
    match('Hangi iki parça birlikte gider?', [
      ['ich', { de: 'lerne' }],
      ['du', { de: 'trinkst' }],
    ]),
    translate('Sen yemek pişiriyorsun.', ['Du kochst.', 'Du koche.', 'Ich kochst.'], 0),
    order('Ich arbeite heute.', 'Bugün çalışıyorum.'),
    order('Du lernst Deutsch.', 'Sen Almanca öğreniyorsun.'),
    err('Ich lernst Deutsch.', 1, 'lerne', 'Almanca öğreniyorum.', '`ich` ile fiilin sonu **-e**: `lerne`.'),
    err('Du kaufe Milch.', 1, 'kaufst', 'Süt alıyorsun.', '`du` ile fiilin sonu **-st**: `kaufst`.'),
    meaning('Was machst du?', ['Ne yapıyorsun?', 'Ne yapıyorum?', 'Bu ne?'], 0),
    typeIn('Fiili doğru yaz (kochen).', ['koche'], { de: 'Ich ___ heute.', tr: 'Bugün yemek pişiriyorum.' }),
    typeIn('Fiili doğru yaz (spielen).', ['spielst'], { de: 'Du ___ gut.', tr: 'İyi oynuyorsun.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Anna', de: 'Was machst du heute?' },
          { who: 'Ayşe', de: 'Ich arbeite. Und du?' },
          { who: 'Anna', de: 'Ich lerne Deutsch.' },
        ],
      },
      [
        { q: 'Ayşe bugün ne yapıyor?', opts: ['Çalışıyor', 'Almanca öğreniyor', 'Yemek pişiriyor'], a: 0 },
        { q: 'Anna ne yapıyor?', opts: ['Almanca öğreniyor', 'Çalışıyor', 'Uyuyor'], a: 0 },
      ],
    ),
    gap('Du ___ sehr gut.', ['kochst', 'koche', 'kochen'], 0, 'Çok iyi yemek pişiriyorsun.'),
  ),
  test: ex(
    gap('Ich ___ Wasser.', ['brauche', 'brauchst', 'brauchen'], 0, 'Suya ihtiyacım var.'),
    gap('___ du heute?', ['Arbeitest', 'Arbeite', 'Arbeiten'], 0, 'Bugün çalışıyor musun?'),
    translate('Ekmek alıyorum.', ['Ich kaufe Brot.', 'Ich kaufst Brot.', 'Du kaufe Brot.'], 0),
    compare(['Ich spiele.', 'Ich spielst.'], 0),
    meaning('Du lernst sehr gut.', ['Çok iyi öğreniyorsun.', 'Çok iyi öğreniyorum.', 'Çok iyi çalışıyorsun.'], 0),
    tf('Ich koche.', true, { tr: 'Yemek pişiriyorum.' }),
    typeIn('Fiili doğru yaz (arbeiten).', ['arbeitest'], { de: 'Du ___ heute.', tr: 'Bugün çalışıyorsun.' }),
  ),
  summary: [
    'Fiil kişiye göre değişir: `ich` → **-e**, `du` → **-st**',
    '`ich wohne` – `du wohnst`, `ich lerne` – `du lernst`',
    '`arbeiten`: ich arbeite – du arbeit**e**st (araya e girer)',
    'Almancada -yor ve -r farkı yok: `Ich arbeite.` = Çalışıyorum. / Çalışırım.',
  ],
});

// ---------------------------------------------------------------------------
const erSie = lesson({
  id: 'a1-fiil-er',
  title: 'er, sie, es: Er arbeitet.',
  goal: 'Fiilin `er`, `sie` ve `es` (o) ile nasıl değiştiğini öğreneceksin.',
  intro: [
    'Şimdi başkalarını anlatacağız: **O çalışıyor. O yemek pişiriyor.**',
    'Kural yine çok kolay. Bir son daha öğreneceksin: **-t**.',
  ],
  words: [
    verb('fragen', 'fragen', 'sormak', { ok: 'fraagın', em: '❓', forms: ['frage', 'fragst', 'fragt'] }),
    verb('sagen', 'sagen', 'söylemek / demek', { ok: 'zaagın', forms: ['sage', 'sagst', 'sagt'] }),
    verb('besuchen', 'besuchen', 'ziyaret etmek', { ok: 'bezuuhın', forms: ['besuche', 'besuchst', 'besucht'] }),
    verb('bezahlen', 'bezahlen', 'ödemek', { ok: 'betsaalın', em: '💳', forms: ['bezahle', 'bezahlst', 'bezahlt'] }),
    verb('warten', 'warten', 'beklemek', { ok: 'vartın', em: '⏳', forms: ['warte', 'wartest', 'wartet'] }),
  ],
  known: ['arbeitet', 'lernt', 'trinkt', 'geht', 'wohnt', 'kocht', 'kauft', 'macht', 'spielt', 'braucht'],
  reuse: ['kochen', 'kaufen', 'machen', 'arbeiten', 'es'],
  skills: [{ id: 'fiil-er', title: 'Fiil: er, sie, es ile', type: 'grammar' }],
  explain: [
    {
      title: 'O çalışıyor',
      text: ['Bir erkek, bir kadın veya bir şey için (er, sie, es) fiilin sonu **-t** olur:'],
      pairs: [
        { tr: 'O (erkek) çalışıyor.', de: 'Er arbeit{et}.' },
        { tr: 'O (kadın) yemek pişiriyor.', de: 'Sie koch{t}.' },
        { tr: 'O (çocuk) oynuyor.', de: 'Es spiel{t}.' },
      ],
    },
    {
      title: 'Şimdiye kadar öğrendiğin sonlar',
      table: {
        head: ['Kişi', 'Son', 'wohnen', 'kochen'],
        rows: [
          ['ich', '-e', 'wohn{e}', 'koch{e}'],
          ['du', '-st', 'wohn{st}', 'koch{st}'],
          ['er / sie / es', '-t', 'wohn{t}', 'koch{t}'],
        ],
        deCols: [0, 2, 3],
      },
      tip: 'Kolay hatırla: **e – st – t**.',
    },
    {
      title: 'İsimle de aynı',
      text: ['Kişinin adı veya bir isim de **o** gibi davranır. Fiil yine **-t** ile biter:'],
      examples: [
        { de: 'Ayşe kocht heute.', tr: 'Ayşe bugün yemek pişiriyor.' },
        { de: 'Mein Vater arbeitet.', tr: 'Babam çalışıyor.' },
        { de: 'Das Kind spielt.', tr: 'Çocuk oynuyor.' },
      ],
    },
    {
      title: 'Kökü t ile biten fiiller',
      text: ['`arbeiten` ve `warten` gibi fiillerde araya yine bir **e** girer: er arbeit**e**t, sie wart**e**t.'],
      warn: 'Unutma: `sprechen` gibi bazı fiiller değişir: `er spricht`. `sein` de düzensizdir: `er ist`.',
    },
  ],
  practice: ex(
    gap('Er ___ in Köln.', ['wohnt', 'wohne', 'wohnst'], 0, 'O Köln’de oturuyor.'),
    gap('Sie ___ heute.', ['kocht', 'kochst', 'koche'], 0, 'O (kadın) bugün yemek pişiriyor.'),
    gap('Das Kind ___.', ['spielt', 'spiele', 'spielst'], 0, 'Çocuk oynuyor.'),
    gap('Mein Vater ___ heute.', ['arbeitet', 'arbeite', 'arbeitest'], 0, 'Babam bugün çalışıyor.', { why: 'İsim (mein Vater) = er → **-t**. Kök t ile bittiği için: arbeit**e**t.' }),
    gap('Ayşe ___ Brot.', ['kauft', 'kaufe', 'kaufst'], 0, 'Ayşe ekmek alıyor.'),
    gap('Er ___ heute.', ['bezahlt', 'bezahle', 'bezahlst'], 0, 'Bugün o ödüyor.'),
    gap('Sie ___ hier.', ['wartet', 'wartest', 'warte'], 0, 'O burada bekliyor.'),
    match('Kişiyi fiille eşleştir.', [
      ['ich', { de: 'frage' }],
      ['du', { de: 'fragst' }],
      ['er', { de: 'fragt' }],
    ]),
    translate('O (erkek) Almanca öğreniyor.', ['Er lernt Deutsch.', 'Er lernst Deutsch.', 'Er lerne Deutsch.'], 0),
    meaning('Die Oma besucht die Familie.', ['Büyükanne aileyi ziyaret ediyor.', 'Aile büyükanneyi ziyaret ediyor.', 'Büyükanne evde bekliyor.'], 0),
    order('Mein Bruder arbeitet heute.', 'Ağabeyim bugün çalışıyor.'),
    order('Das Kind spielt.', 'Çocuk oynuyor.'),
    err('Er wohnst in Berlin.', 1, 'wohnt', 'O Berlin’de oturuyor.', '`er` ile fiilin sonu **-t**.'),
    err('Ayşe koche gut.', 1, 'kocht', 'Ayşe iyi yemek pişiriyor.', 'Ayşe = sie → **-t**: `kocht`.'),
    typeIn('Fiili doğru yaz (fragen).', ['fragt'], { de: 'Er ___ Ayşe.', tr: 'O Ayşe’ye soruyor.' }),
  ),
  review: ex(
    read({ title: 'Familie Demir', text: ['Herr Demir arbeitet in Bremen.', 'Frau Demir kocht und lernt Deutsch.', 'Das Kind spielt zu Hause.'] }, [
      { q: 'Herr Demir ne yapıyor?', opts: ['Bremen’de çalışıyor', 'Yemek pişiriyor', 'Oynuyor'], a: 0 },
      { q: 'Kim Almanca öğreniyor?', opts: ['Frau Demir', 'Herr Demir', 'Çocuk'], a: 0 },
    ]),
    situation('Kasada sıra var. Annen bekliyor. Bunu nasıl söylersin?', ['Meine Mutter wartet.', 'Meine Mutter warte.', 'Meine Mutter wartest.'], 0),
  ),
  test: ex(
    gap('Elif ___ Tee.', ['trinkt', 'trinke', 'trinkst'], 0, 'Elif çay içiyor.'),
    gap('Was ___ er?', ['sagt', 'sage', 'sagst'], 0, 'O ne diyor?'),
    translate('O (kadın) ödüyor.', ['Sie bezahlt.', 'Sie bezahle.', 'Sie bezahlst.'], 0),
    compare(['Er wartet.', 'Er warten.'], 0, { why: '`er` ile fiilin sonu **-t**. Kökü t ile bittiği için araya e girer: `wartet`.' }),
    meaning('Mein Sohn lernt Deutsch.', ['Oğlum Almanca öğreniyor.', 'Oğlum Almanca öğretiyor.', 'Kızım Almanca öğreniyor.'], 0),
    typeIn('Fiili doğru yaz (besuchen).', ['besucht'], { de: 'Sie ___ die Oma.', tr: 'O büyükanneyi ziyaret ediyor.' }),
  ),
  summary: [
    '`er`, `sie`, `es` ile fiilin sonu **-t**: er wohnt, sie kocht, es spielt',
    'İsimlerle de aynı: `Ayşe kocht.` `Mein Vater arbeitet.`',
    'Kökü t ile biten fiiller: er arbeit**e**t, sie wart**e**t',
    'Sonlar: ich **-e**, du **-st**, er/sie/es **-t**',
  ],
});

// ---------------------------------------------------------------------------
const wirIhr = lesson({
  id: 'a1-fiil-wir',
  title: 'wir, ihr, sie: Wir arbeiten.',
  goal: 'Fiili çoğul kişilerle (biz, siz, onlar) kullanmayı öğreneceksin ve bütün tabloyu tamamlayacaksın.',
  intro: ['Artık tekil kişileri biliyorsun: ich, du, er/sie/es.', 'Şimdi çoğul kişiler geliyor: **wir** (biz), **ihr** (siz), **sie** (onlar) ve resmî **Sie**. İyi haber: burada sonlar çok kolay!'],
  words: [
    adv('jetzt', 'jetzt', 'şimdi', { ok: 'yetst', em: '⏱️' }),
    adv('zusammen', 'zusammen', 'birlikte', { ok: 'tsuzamın' }),
    adv('morgen', 'morgen', 'yarın', { ok: 'morgın', note: 'Küçük harfle `morgen` = yarın. `Guten Morgen` içindeki büyük harfli `Morgen` = sabah.' }),
    verb('leben', 'leben', 'yaşamak', { ok: 'leebın', forms: ['lebe', 'lebst', 'lebt'] }),
  ],
  known: ['arbeiten', 'arbeitet', 'wohnen', 'lernen', 'lernt', 'kochen', 'kocht', 'spielen', 'kommen', 'wohnt'],
  reuse: ['wir', 'ihr', 'sie-pl', 'sie-resmi'],
  skills: [{ id: 'fiil-cogul', title: 'Fiil: wir, ihr, sie, Sie ile', type: 'grammar' }],
  explain: [
    {
      title: 'Biz, siz, onlar',
      pairs: [
        { tr: 'Biz çalışıyoruz.', de: 'Wir arbeit{en}.' },
        { tr: 'Siz çalışıyorsunuz.', de: 'Ihr arbeit{et}.' },
        { tr: 'Onlar çalışıyor.', de: 'Sie arbeit{en}.' },
        { tr: 'Siz (resmî) çalışıyorsunuz.', de: 'Sie arbeit{en}.' },
      ],
      text: ['Fark ettin mi? `wir` ve `sie` / `Sie` ile fiil **sözlükteki gibidir**: arbeiten, wohnen, lernen.'],
    },
    {
      title: 'Bütün tablo',
      table: {
        head: ['Kişi', 'Son', 'wohnen', 'arbeiten'],
        rows: [
          ['ich', '-e', 'wohne', 'arbeite'],
          ['du', '-st', 'wohnst', 'arbeitest'],
          ['er / sie / es', '-t', 'wohnt', 'arbeitet'],
          ['wir', '-en', 'wohnen', 'arbeiten'],
          ['ihr', '-t', 'wohnt', 'arbeitet'],
          ['sie / Sie', '-en', 'wohnen', 'arbeiten'],
        ],
        deCols: [0, 2, 3],
      },
      tip: '`ihr` ile son, `er` ile aynıdır: **-t**. `wir` ve `sie` ile son **-en**.',
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Wir wohnen jetzt in Köln.', tr: 'Şimdi Köln’de oturuyoruz.' },
        { de: 'Ihr lernt zusammen.', tr: 'Siz birlikte öğreniyorsunuz.' },
        { de: 'Meine Eltern leben in der Türkei.', tr: 'Annemle babam Türkiye’de yaşıyor.' },
        { de: 'Kommen Sie morgen?', tr: 'Yarın geliyor musunuz?' },
      ],
      warn: '`wir` ile **-t** kullanma: “wir wohnt” yanlış. Doğrusu: `wir wohnen`.',
    },
  ],
  practice: ex(
    gap('Wir ___ in Hamburg.', ['wohnen', 'wohnt', 'wohnst'], 0, 'Hamburg’da oturuyoruz.'),
    gap('Ihr ___ Deutsch.', ['lernt', 'lernen', 'lernst'], 0, 'Siz Almanca öğreniyorsunuz.'),
    gap('Meine Eltern ___ in der Türkei.', ['leben', 'lebt', 'lebst'], 0, 'Annemle babam Türkiye’de yaşıyor.', { why: '`meine Eltern` = sie (onlar) → **-en**.' }),
    gap('Wir kochen ___.', ['zusammen', 'jetzt', 'morgen'], 0, 'Birlikte yemek pişiriyoruz.'),
    gap('___ Sie morgen?', ['Kommen', 'Kommt', 'Kommst'], 0, 'Yarın geliyor musunuz?'),
    gap('Ali und Can ___ zusammen.', ['spielen', 'spielt', 'spielst'], 0, 'Ali ve Can birlikte oynuyor.'),
    match('Kişiyi fiille eşleştir.', [
      ['wir', { de: 'kochen' }],
      ['ihr', { de: 'kocht' }],
      ['du', { de: 'kochst' }],
      ['ich', { de: 'koche' }],
    ]),
    translate('Şimdi çalışıyoruz.', ['Wir arbeiten jetzt.', 'Wir arbeitet jetzt.', 'Wir arbeite jetzt.'], 0),
    meaning('Ihr wohnt zusammen.', ['Siz birlikte oturuyorsunuz.', 'Biz birlikte oturuyoruz.', 'Onlar ayrı oturuyor.'], 0),
    meaning('Wir lernen morgen.', ['Yarın öğreniyoruz.', 'Bugün öğreniyoruz.', 'Şimdi öğreniyoruz.'], 0),
    order('Wir wohnen jetzt in Köln.', 'Şimdi Köln’de oturuyoruz.'),
    order('Meine Eltern leben in der Türkei.', 'Annemle babam Türkiye’de yaşıyor.'),
    err('Wir lernt zusammen.', 1, 'lernen', 'Birlikte öğreniyoruz.', '`wir` ile fiilin sonu **-en**.'),
    err('Ihr arbeiten heute.', 1, 'arbeitet', 'Siz bugün çalışıyorsunuz.', '`ihr` ile fiilin sonu **-t**: `arbeitet`.'),
    typeIn('Fiili doğru yaz (wohnen).', ['wohnen'], { de: 'Wir ___ in Berlin.', tr: 'Berlin’de oturuyoruz.' }),
  ),
  review: ex(
    read({ title: 'Bir mesaj', text: ['Hallo Elif!', 'Wir wohnen jetzt in Köln.', 'Mehmet arbeitet und ich lerne Deutsch.', 'Kommt ihr morgen?'] }, [
      { q: 'Onlar şimdi nerede oturuyor?', opts: ['Köln’de', 'Türkiye’de', 'Berlin’de'], a: 0 },
      { q: 'Mesajı yazan kişi ne yapıyor?', opts: ['Almanca öğreniyor', 'Çalışıyor', 'Yemek pişiriyor'], a: 0 },
      { q: 'Son soru ne?', opts: ['Yarın geliyor musunuz?', 'Nerede oturuyorsunuz?', 'Nasılsınız?'], a: 0 },
    ]),
    compare(['Sie wohnen in Köln.', 'Sie wohnt in Köln.'], 0, { why: 'İki cümle de doğru olabilir! `Sie wohnen` = onlar/siz oturuyorsunuz. `Sie wohnt` = o (kadın) oturuyor. Burada **çoğul** anlamı arıyoruz.', q: 'Hangi cümle “Onlar Köln’de oturuyor.” demek?' }),
  ),
  test: ex(
    gap('Wir ___ jetzt.', ['arbeiten', 'arbeitet', 'arbeite'], 0, 'Şimdi çalışıyoruz.'),
    gap('Ihr ___ Tee.', ['trinkt', 'trinken', 'trinke'], 0, 'Siz çay içiyorsunuz.'),
    translate('Onlar birlikte yemek pişiriyor.', ['Sie kochen zusammen.', 'Sie kocht zusammen.', 'Sie kochst zusammen.'], 0),
    meaning('Wohnen Sie in Bremen?', ['Bremen’de mi oturuyorsunuz?', 'Bremen’de oturuyorum.', 'Bremen’e gidiyor musunuz?'], 0),
    tf('Wir leben in Deutschland.', true, { tr: 'Almanya’da yaşıyoruz.' }),
    typeIn('Fiili doğru yaz (lernen).', ['lernt'], { de: 'Ihr ___ zusammen.', tr: 'Siz birlikte öğreniyorsunuz.' }),
  ),
  summary: [
    'wir **-en**, ihr **-t**, sie/Sie **-en**',
    '`wir` ve `sie` ile fiil sözlükteki gibi: `wir wohnen`, `sie wohnen`',
    'Bütün sonlar: -e, -st, -t, -en, -t, -en',
    'Yeni kelimeler: `jetzt` (şimdi), `zusammen` (birlikte), `morgen` (yarın), `leben` (yaşamak)',
  ],
});

// ---------------------------------------------------------------------------
const haben = lesson({
  id: 'a1-haben',
  title: 'haben – “benim … var”',
  goal: '`haben` fiiliyle “benim … var” demeyi öğreneceksin: çocuklar, zaman, açlık, randevu.',
  intro: [
    'Türkçede **Benim iki çocuğum var.** deriz. Almancada bunun için `haben` fiili kullanılır.',
    '`haben` da `sein` gibi çok önemli ve biraz düzensiz bir fiildir.',
  ],
  words: [
    verb('haben', 'haben', 'sahip olmak / … var', { ok: 'haabın', forms: ['habe', 'hast', 'hat', 'habt'] }),
    noun('zeit', 'die', 'Zeit', 'zaman / vakit', { ok: 'tsayt', em: '🕰️', pl: '-' }),
    noun('hunger', 'der', 'Hunger', 'açlık', { ok: 'hungır', pl: '-', note: '`Ich habe Hunger.` = Acıktım. (Kelime kelime: Açlığım var.)' }),
    noun('durst', 'der', 'Durst', 'susuzluk', { ok: 'durst', pl: '-', note: '`Ich habe Durst.` = Susadım.' }),
    noun('termin', 'der', 'Termin', 'randevu', { ok: 'termiin', em: '📆', pl: 'Termine' }),
  ],
  known: ['Kinder', 'einen'],
  reuse: ['kind', 'familie', 'telefon', 'auto'],
  skills: [{ id: 'haben', title: 'haben ile “benim … var” demek', type: 'grammar' }],
  explain: [
    {
      title: '“Benim … var”',
      text: ['Almancada sahip olduğumuz şeyleri `haben` ile söyleriz:'],
      pairs: [
        { tr: 'Benim iki çocuğum var.', de: 'Ich {habe} zwei Kinder.' },
        { tr: 'Arabam var.', de: 'Ich {habe} ein Auto.' },
        { tr: 'Vaktim var.', de: 'Ich {habe} Zeit.' },
      ],
      tip: '`Kinder` = çocuklar (`Kind` kelimesinin çoğulu).',
    },
    {
      title: '`haben`: bütün haller',
      text: ['`haben` biraz düzensizdir. Özellikle `du hast` ve `er hat` hallerine dikkat:'],
      table: {
        head: ['Kişi', 'haben'],
        rows: [
          ['ich', 'habe'],
          ['du', '{hast}'],
          ['er / sie / es', '{hat}'],
          ['wir', 'haben'],
          ['ihr', 'habt'],
          ['sie / Sie', 'haben'],
        ],
        deCols: [0, 1],
      },
      warn: '“du habst” veya “er habt” yanlıştır. Doğrusu: `du hast`, `er hat`.',
    },
    {
      title: 'Türkçeden farklı söylenenler',
      text: ['Bazı durumlarda Almancada `haben` kullanılır, Türkçede ise başka bir yapı:'],
      pairs: [
        { tr: 'Acıktım.', de: 'Ich habe Hunger.' },
        { tr: 'Susadım.', de: 'Ich habe Durst.' },
      ],
      warn: 'Türkçede “Acıktım” deriz, ama Almancada “ben açım” (`ich bin …`) denmez. Doğrusu: `Ich habe Hunger.`',
    },
    {
      title: 'Randevu: `einen Termin`',
      text: [
        '`der Termin` = randevu. “Bir randevum var” derken `ein` değil, `einen` deriz: `Ich habe einen Termin.`',
        'Neden? `haben` ile **der** kelimelerinde `ein` → `einen` olur. Bunu A1’de ayrıca öğreneceğiz. Şimdilik kalıp olarak öğren.',
      ],
      examples: [{ de: 'Ich habe heute einen Termin.', tr: 'Bugün bir randevum var.' }],
    },
  ],
  practice: ex(
    gap('Ich ___ zwei Kinder.', ['habe', 'hast', 'hat'], 0, 'İki çocuğum var.'),
    gap('Du ___ Zeit.', ['hast', 'haben', 'habe'], 0, 'Vaktin var.'),
    gap('Er ___ ein Auto.', ['hat', 'habt', 'hast'], 0, 'Onun bir arabası var.'),
    gap('Wir ___ Hunger.', ['haben', 'habt', 'hat'], 0, 'Acıktık.'),
    gap('Ihr ___ Durst.', ['habt', 'haben', 'hat'], 0, 'Susadınız.'),
    situation('Çok acıktın. Ne dersin?', ['Ich habe Hunger.', 'Ich habe Durst.', 'Ich bin Hunger.'], 0),
    situation('Susadın. Ne dersin?', ['Ich habe Durst.', 'Ich habe Zeit.', 'Ich bin Durst.'], 0),
    situation('Doktordan randevun var. Bunu nasıl söylersin?', ['Ich habe einen Termin.', 'Ich bin einen Termin.', 'Ich habe ein Termin.'], 0),
    translate('Vaktim var.', ['Ich habe Zeit.', 'Ich bin Zeit.', 'Ich hat Zeit.'], 0),
    meaning('Hast du Zeit?', ['Vaktin var mı?', 'Saat kaç?', 'Acıktın mı?'], 0),
    order('Ich habe zwei Kinder.', 'İki çocuğum var.'),
    order('Wir haben heute einen Termin.', 'Bugün bir randevumuz var.'),
    err('Er habt ein Auto.', 1, 'hat', 'Onun bir arabası var.', '`er` ile `hat` kullanılır.'),
    err('Ich bin Hunger.', 1, 'habe', 'Acıktım.', 'Almancada açlık için `haben`: `Ich habe Hunger.`'),
    typeIn('Fiili doğru yaz (haben).', ['hast'], { de: 'Du ___ Zeit.', tr: 'Vaktin var.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Anna', de: 'Hast du heute Zeit?' },
          { who: 'Ayşe', de: 'Nein, ich habe einen Termin.' },
          { who: 'Anna', de: 'Und morgen?' },
          { who: 'Ayşe', de: 'Ja, morgen habe ich Zeit.' },
        ],
      },
      [
        { q: 'Ayşe’nin bugün vakti var mı?', opts: ['Hayır, randevusu var', 'Evet, vakti var', 'Bilmiyoruz'], a: 0 },
        { q: 'Ayşe ne zaman müsait?', opts: ['Yarın', 'Bugün', 'Şimdi'], a: 0 },
      ],
    ),
    meaning('Die Familie hat zwei Kinder.', ['Ailenin iki çocuğu var.', 'Ailede iki kişi var.', 'İki aile var.'], 0),
  ),
  test: ex(
    gap('Sie ___ drei Kinder.', ['hat', 'habe', 'hast'], 0, 'Onun (kadın) üç çocuğu var.'),
    situation('Arkadaşına “Vaktin var mı?” diye sor.', ['Hast du Zeit?', 'Bist du Zeit?', 'Habe du Zeit?'], 0),
    compare(['Ich habe Durst.', 'Ich bin Durst.'], 0),
    translate('Acıktık.', ['Wir haben Hunger.', 'Wir sind Hunger.', 'Wir habt Hunger.'], 0),
    tf('Ich habe ein Telefon.', true, { tr: 'Bir telefonum var.' }),
    typeIn('Fiili doğru yaz (haben).', ['hat'], { de: 'Er ___ einen Termin.', tr: 'Onun bir randevusu var.' }),
  ),
  summary: [
    '`haben`: ich habe, du **hast**, er/sie/es **hat**, wir haben, ihr habt, sie/Sie haben',
    '`Ich habe zwei Kinder.` = İki çocuğum var.',
    '`Ich habe Hunger / Durst / Zeit.` = Acıktım / Susadım / Vaktim var.',
    '`Ich habe einen Termin.` = Bir randevum var. (kalıp)',
  ],
});

export const A1_CH2: ChapterDef = {
  id: 'a1-2',
  title: 'Kişiler ve fiiller',
  description: 'Bütün kişi zamirleri, sein ve haben, fiillerin kişiye göre değişmesi (şimdiki zaman).',
  topics: [
    { id: 'a1-2-1', title: 'Kişi zamirleri ve sein', lessons: [zamirler] },
    { id: 'a1-2-2', title: 'Fiiller kişiye göre değişir', lessons: [ichDu, erSie, wirIhr, haben] },
  ],
};
