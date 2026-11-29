// A1 – Bölüm 4: Aile ve ev (Possessivartikel, Familie, Wohnung, Plural, Ortsangaben)
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, pick, read, situation, tf, translate, typeIn } from '../../helpers';

// ---------------------------------------------------------------------------
const possessiv = lesson({
  id: 'a1-possessiv',
  title: 'benim, senin, onun: mein, dein, sein, ihr',
  goal: 'Bir şeyin kime ait olduğunu söylemeyi öğreneceksin: benim, senin, onun.',
  intro: [
    'Türkçede **benim annem**, **senin araban**, **onun evi** deriz. Almancada da bunun için küçük kelimeler var.',
    '`mein` ve `meine` kelimelerini zaten biliyorsun. Şimdi diğerlerini öğreniyoruz.',
  ],
  words: [
    other('dein', 'dein', 'senin (der ve das ile)', { ok: 'dayn' }),
    other('deine', 'deine', 'senin (die ile ve çoğulda)', { ok: 'dayne' }),
    other('sein-poss', 'sein', 'onun – erkeğin (der ve das ile)', { ok: 'zayn' }),
    other('seine', 'seine', 'onun – erkeğin (die ile ve çoğulda)', { ok: 'zayne' }),
    other('ihr-poss', 'ihr', 'onun – kadının (der ve das ile)', { ok: 'iir' }),
    other('ihre-poss', 'ihre', 'onun – kadının (die ile ve çoğulda)', { ok: 'iire' }),
  ],
  reuse: ['mein', 'meine', 'familie', 'bruder', 'schwester'],
  skills: [{ id: 'possessiv', title: 'mein, dein, sein, ihr', type: 'grammar' }],
  explain: [
    {
      title: 'Kime ait?',
      text: ['Bu kelimeler `ein` gibi davranır: **die** kelimelerinde ve çoğulda sonuna **-e** gelir.'],
      table: {
        head: ['Türkçe', 'der / das', 'die / çoğul'],
        rows: [
          ['benim', 'mein', 'meine'],
          ['senin', 'dein', 'deine'],
          ['onun (erkeğin)', 'sein', 'seine'],
          ['onun (kadının)', 'ihr', 'ihre'],
        ],
        deCols: [1, 2],
      },
    },
    {
      title: '1. adım: Sahibi kim?',
      text: [
        'Türkçede **onun** hem kadın hem erkek için aynıdır. Almancada sahibine bakarız:',
        'Sahibi bir erkekse: `sein`. Sahibi bir kadınsa: `ihr`.',
      ],
      pairs: [
        { tr: 'Ali’nin arabası → onun arabası', de: '{sein} Auto' },
        { tr: 'Ayşe’nin arabası → onun arabası', de: '{ihr} Auto' },
      ],
    },
    {
      title: '2. adım: Hangi kelime?',
      text: ['Sonra sahip olunan şeye bakarız: **der** veya **das** ise sonda bir şey yok; **die** veya çoğul ise **-e** gelir.'],
      examples: [
        { de: 'Das ist mein Bruder.', tr: 'Bu benim ağabeyim / erkek kardeşim.' },
        { de: 'Das ist meine Schwester.', tr: 'Bu benim ablam / kız kardeşim.' },
        { de: 'Wo ist dein Telefon?', tr: 'Telefonun nerede?' },
        { de: 'Ali und seine Frau', tr: 'Ali ve karısı' },
        { de: 'Ayşe und ihr Mann', tr: 'Ayşe ve kocası' },
      ],
      tip: '`mein Mann` = kocam, `meine Frau` = karım. `Mann` ve `Frau` bir sahiplik kelimesiyle **koca** ve **karı** anlamına gelir.',
    },
    {
      title: 'Dikkat',
      warn: 'Sık yapılan hata: Ayşe’nin kocası için “sein Mann” demek. Ayşe bir kadın, bu yüzden: `ihr Mann`.',
    },
  ],
  practice: ex(
    gap('Das ist ___ Mutter.', ['meine', 'mein'], 0, 'Bu benim annem.', { why: '`die Mutter` → `meine`.' }),
    gap('Das ist ___ Vater.', ['mein', 'meine'], 0, 'Bu benim babam.', { why: '`der Vater` → `mein`.' }),
    gap('Wo ist ___ Auto, Ali?', ['dein', 'deine'], 0, 'Araban nerede, Ali?'),
    gap('Elif und ___ Bruder', ['ihr', 'sein'], 0, 'Elif ve erkek kardeşi', { why: 'Elif bir kadın → `ihr`. `der Bruder` → sonda -e yok.' }),
    gap('Mehmet und ___ Schwester', ['seine', 'ihre', 'sein'], 0, 'Mehmet ve kız kardeşi', { why: 'Mehmet bir erkek → `sein`. `die Schwester` → `seine`.' }),
    gap('Ayşe und ___ Familie', ['ihre', 'seine', 'ihr'], 0, 'Ayşe ve ailesi'),
    gap('Hast du ___ Telefon?', ['dein', 'deine'], 0, 'Telefonun yanında mı?'),
    match('Eşleştir.', [
      ['mein', 'benim'],
      ['dein', 'senin'],
      ['sein', 'onun (erkeğin)'],
      ['ihr', 'onun (kadının)'],
    ]),
    translate('Bu benim kızım.', ['Das ist meine Tochter.', 'Das ist mein Tochter.', 'Das ist meine Sohn.'], 0),
    translate('Senin adın ne?', ['Wie ist dein Name?', 'Wie ist deine Name?', 'Wie ist mein Name?'], 0),
    meaning('Das ist ihr Mann.', ['Bu onun (kadının) kocası.', 'Bu benim kocam.', 'Bu onun (erkeğin) babası.'], 0),
    order('Das ist meine Familie.', 'Bu benim ailem.'),
    order('Wo ist dein Bruder?', 'Erkek kardeşin nerede?'),
    err('Ayşe und sein Mann', 2, 'ihr', 'Ayşe ve kocası', 'Ayşe bir kadın → `ihr Mann`.'),
    err('Das ist mein Schwester.', 2, 'meine', 'Bu benim kız kardeşim.', '`die Schwester` → `meine`.'),
    typeIn('Boşluğa doğru kelimeyi yaz (benim).', ['meine'], { de: 'Das ist ___ Tochter.', tr: 'Bu benim kızım.' }),
  ),
  review: ex(
    read({ title: 'Familie Aydın', text: ['Das ist Familie Aydın.', 'Herr Aydın arbeitet. Seine Frau heißt Leyla.', 'Leyla und ihre Tochter lernen Deutsch.'] }, [
      { q: 'Leyla kimin karısı?', opts: ['Bay Aydın’ın', 'Kızının', 'Bilmiyoruz'], a: 0 },
      { q: 'Kim Almanca öğreniyor?', opts: ['Leyla ve kızı', 'Bay Aydın', 'Herkes'], a: 0 },
    ]),
    gap('Mein Sohn und ___ Frau', ['seine', 'ihre', 'sein'], 0, 'Oğlum ve karısı'),
  ),
  test: ex(
    gap('Ist das ___ Schwester?', ['deine', 'dein'], 0, 'Bu senin kız kardeşin mi?'),
    gap('Can und ___ Vater', ['sein', 'ihr', 'seine'], 0, 'Can ve babası'),
    translate('onun (kadının) arabası', ['ihr Auto', 'sein Auto', 'ihre Auto'], 0),
    compare(['Das ist meine Tochter.', 'Das ist mein Tochter.'], 0),
    meaning('Wo ist deine Mutter?', ['Annen nerede?', 'Annem nerede?', 'Onun annesi nerede?'], 0),
    typeIn('Boşluğa doğru kelimeyi yaz (senin).', ['dein'], { de: 'Wo ist ___ Auto?', tr: 'Araban nerede?' }),
  ),
  summary: [
    '`mein` / `meine` benim · `dein` / `deine` senin · `sein` / `seine` onun (erkeğin) · `ihr` / `ihre` onun (kadının)',
    '**die** ve çoğulda **-e**: `meine Mutter`, `deine Kinder`',
    'Sahibi erkek → `sein`, kadın → `ihr`: `Ayşe und ihr Mann`',
  ],
});

// ---------------------------------------------------------------------------
const familie = lesson({
  id: 'a1-familie',
  title: 'Ailemi anlatıyorum',
  goal: 'Kocandan, çocuklarından ve torunlarından bahsetmeyi ve formlardaki medeni hali anlamayı öğreneceksin.',
  intro: [
    'Doktorda, okulda veya resmî dairede sık sık ailen sorulur: **Evli misiniz? Çocuklarınız var mı?**',
    'Bu derste aileni anlatmak için gereken kelimeleri öğreneceksin.',
  ],
  words: [
    adj('verheiratet', 'verheiratet', 'evli', { ok: 'ferhayratıt', em: '💍', cat: 'medeni' }),
    adj('ledig', 'ledig', 'bekâr', { ok: 'leedih', cat: 'medeni' }),
    adj('geschieden', 'geschieden', 'boşanmış', { ok: 'geşiidın', cat: 'medeni' }),
    adj('verwitwet', 'verwitwet', 'dul (eşi vefat etmiş)', { ok: 'fervitvıt', cat: 'medeni' }),
    noun('familienstand', 'der', 'Familienstand', 'medeni hal', { ok: 'familiyınştant', pl: '-', em: '📋' }),
    noun('enkel', 'der', 'Enkel', 'torun (erkek)', { ok: 'enkıl', pl: 'Enkel', cat: 'aile' }),
    noun('enkelin', 'die', 'Enkelin', 'torun (kız)', { ok: 'enkılin', pl: 'Enkelinnen', cat: 'aile' }),
  ],
  reuse: ['sohn', 'tochter', 'eltern', 'mann', 'frau'],
  skills: [{ id: 'familie', title: 'Aileyi ve medeni hali anlatmak', type: 'communication' }],
  explain: [
    {
      title: 'Kocam, karım',
      text: ['`Mann` ve `Frau` kelimelerini biliyorsun: adam ve kadın. `mein` / `meine` ile birlikte anlamları değişir:'],
      pairs: [
        { tr: 'kocam', de: 'mein Mann' },
        { tr: 'karım', de: 'meine Frau' },
      ],
      tip: 'Bu çok sık kullanılır: `Mein Mann arbeitet.` = Kocam çalışıyor.',
    },
    {
      title: 'Medeni hal: `Familienstand`',
      text: ['Formlarda `Familienstand` (medeni hal) sorulur. Cevaplar:'],
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['verheiratet', 'evli'],
          ['ledig', 'bekâr'],
          ['geschieden', 'boşanmış'],
          ['verwitwet', 'dul (eşi vefat etmiş)'],
        ],
        deCols: [0],
      },
      examples: [{ de: 'Ich bin verheiratet.', tr: 'Evliyim.' }],
    },
    {
      title: 'Torunlar',
      text: ['`der Enkel` = torun (erkek), `die Enkelin` = torun (kız). Gördüğün gibi kadın için yine **-in** eklenir.'],
      examples: [{ de: 'Ich habe zwei Enkel.', tr: 'İki torunum var.' }],
    },
    {
      title: 'Ailemi anlatıyorum',
      examples: [
        { de: 'Ich bin verheiratet. Mein Mann heißt Ali.', tr: 'Evliyim. Kocamın adı Ali.' },
        { de: 'Wir haben drei Kinder und vier Enkel.', tr: 'Üç çocuğumuz ve dört torunumuz var.' },
        { de: 'Meine Tochter wohnt in Berlin.', tr: 'Kızım Berlin’de oturuyor.' },
      ],
      warn: '“Meine Mann” yanlıştır. `der Mann` → `mein Mann`.',
    },
  ],
  practice: ex(
    pick('Formda “Familienstand” yazıyor. Evlisin. Ne yazarsın?', ['verheiratet', 'ledig', 'geschieden'], 0),
    pick('`ledig` ne demek?', ['bekâr', 'evli', 'boşanmış'], 0, { lang: 'tr' }),
    gap('Ich bin ___. Mein Mann heißt Murat.', ['verheiratet', 'ledig', 'geschieden'], 0, 'Evliyim. Kocamın adı Murat.'),
    gap('Mein ___ arbeitet in Köln.', ['Mann', 'Frau', 'Enkelin'], 0, 'Kocam Köln’de çalışıyor.'),
    gap('Meine ___ heißt Lisa. Sie ist sechs Jahre alt.', ['Enkelin', 'Enkel', 'Mann'], 0, 'Torunumun adı Lisa. O altı yaşında.'),
    translate('Kocam hasta.', ['Mein Mann ist krank.', 'Meine Mann ist krank.', 'Mein Frau ist krank.'], 0),
    translate('İki torunum var.', ['Ich habe zwei Enkel.', 'Ich bin zwei Enkel.', 'Ich habe zwei Enkelin.'], 0),
    meaning('Mein Mann und ich sind verheiratet.', ['Kocam ve ben evliyiz.', 'Kocam ve ben boşandık.', 'Kocam bekâr.'], 0),
    order('Ich bin verheiratet.', 'Evliyim.'),
    order('Wir haben vier Enkel.', 'Dört torunumuz var.'),
    err('Meine Mann arbeitet.', 0, 'Mein', 'Kocam çalışıyor.', '`der Mann` → `mein Mann`.'),
    read({ title: 'Benim ailem', text: ['Ich heiße Fatma. Ich bin verheiratet.', 'Mein Mann heißt Hasan. Er arbeitet nicht.', 'Wir haben zwei Kinder und drei Enkel.'] }, [
      { q: 'Fatma evli mi?', opts: ['Evet', 'Hayır', 'Boşanmış'], a: 0 },
      { q: 'Kaç torunları var?', opts: ['3', '2', '5'], a: 0 },
    ]),
    typeIn('Almanca yaz: evli', ['verheiratet'], { tr: 'evli', em: '💍' }),
  ),
  review: ex(
    read({ title: 'Formular', text: ['Nachname: Şahin', 'Vorname: Selin', 'Familienstand: ledig'] }, [
      { q: 'Selin evli mi?', opts: ['Hayır, bekâr', 'Evet, evli', 'Dul'], a: 0 },
    ]),
    gap('Meine Tochter ___ in Berlin.', ['wohnt', 'wohne', 'wohnen'], 0, 'Kızım Berlin’de oturuyor.'),
  ),
  test: ex(
    pick('`geschieden` ne demek?', ['boşanmış', 'evli', 'bekâr'], 0, { lang: 'tr' }),
    gap('Mein Enkel ___ Can.', ['heißt', 'heiße', 'heißen'], 0, 'Torunumun adı Can.'),
    translate('Karım Almanca öğreniyor.', ['Meine Frau lernt Deutsch.', 'Mein Frau lernt Deutsch.', 'Meine Frau lerne Deutsch.'], 0),
    pick('Bir formda “Familienstand: verheiratet” yazıyor. Bu kişi:', ['evli', 'bekâr', 'dul'], 0, { lang: 'tr' }),
    compare(['Ich habe zwei Enkel.', 'Ich habe zwei Enkelin.'], 0),
  ),
  summary: [
    '`mein Mann` = kocam, `meine Frau` = karım',
    'Medeni hal (`Familienstand`): `verheiratet`, `ledig`, `geschieden`, `verwitwet`',
    '`der Enkel` / `die Enkelin` = torun',
  ],
});

// ---------------------------------------------------------------------------
const wohnung = lesson({
  id: 'a1-wohnung',
  title: 'Evimdeki odalar',
  goal: 'Evindeki odaların adlarını öğreneceksin ve basit bir ev tarifini anlayacaksın.',
  intro: ['Mutfak, banyo, yatak odası… Bu kelimeler evde, ev ararken ve ev sahibiyle konuşurken lazım.', 'Bu derste evin bölümlerini öğreneceksin.'],
  words: [
    noun('wohnung', 'die', 'Wohnung', 'daire / ev (apartmanda)', { ok: 'voonung', em: '🏢', pl: 'Wohnungen' }),
    noun('zimmer', 'das', 'Zimmer', 'oda', { ok: 'tsimır', pl: 'Zimmer' }),
    noun('kueche', 'die', 'Küche', 'mutfak', { ok: 'küühe', em: '🍲', pl: 'Küchen' }),
    noun('bad', 'das', 'Bad', 'banyo', { ok: 'baat', em: '🛁', pl: 'Bäder' }),
    noun('schlafzimmer', 'das', 'Schlafzimmer', 'yatak odası', { ok: 'şlaaftsimır', pl: 'Schlafzimmer' }),
    noun('wohnzimmer', 'das', 'Wohnzimmer', 'oturma odası / salon', { ok: 'voontsimır', pl: 'Wohnzimmer' }),
    noun('balkon', 'der', 'Balkon', 'balkon', { ok: 'balkon', pl: 'Balkone' }),
    noun('toilette', 'die', 'Toilette', 'tuvalet', { ok: 'tualete', em: '🚽', pl: 'Toiletten' }),
  ],
  reuse: ['haus', 'bett', 'sofa', 'fenster', 'tisch'],
  gen: { article: true, spell: true },
  skills: [{ id: 'wohnung', title: 'Evdeki odaları anlatmak', type: 'vocab' }],
  explain: [
    {
      title: 'Ev mi, daire mi?',
      text: ['`das Haus` = ev (bina, müstakil ev). Bir apartmandaki ev ise `die Wohnung` (daire).', 'Almanya’da çoğu insan bir dairede (`Wohnung`) oturur.'],
    },
    {
      title: 'Odalar',
      examples: [
        { de: 'die Küche', tr: 'mutfak', em: '🍲' },
        { de: 'das Bad', tr: 'banyo', em: '🛁' },
        { de: 'die Toilette', tr: 'tuvalet', em: '🚽' },
        { de: 'das Schlafzimmer', tr: 'yatak odası', em: '🛏️' },
        { de: 'das Wohnzimmer', tr: 'oturma odası / salon', em: '🛋️' },
        { de: 'der Balkon', tr: 'balkon' },
      ],
    },
    {
      title: 'Birleşik kelimeler',
      text: ['Almancada iki kelime birleşip yeni bir kelime olur. Artikeli **son kelime** belirler:'],
      pairs: [
        { tr: 'uyumak + oda = yatak odası', de: 'schlafen + Zimmer = das Schlaf{zimmer}' },
        { tr: 'oturmak + oda = oturma odası', de: 'wohnen + Zimmer = das Wohn{zimmer}' },
      ],
      tip: 'Uzun bir kelimeyi parçalara ayır: Schlaf-zimmer, Wohn-zimmer. Daha önce gördüğün `Telefonnummer` ve `Hausnummer` da böyle!',
    },
    {
      title: 'Kaç odalı?',
      text: [
        'Almanya’daki ilanlarda oturma odası da oda sayılır. Mutfak ve banyo sayılmaz.',
        'Yani **“3 Zimmer”**, Türkiye’deki **2+1** gibidir: 2 yatak odası + 1 salon.',
      ],
    },
  ],
  practice: ex(
    pick('Nerede yemek pişirirsin?', ['die Küche', 'das Bad', 'der Balkon'], 0),
    pick('Nerede duş alırsın?', ['das Bad', 'die Küche', 'das Wohnzimmer'], 0),
    pick('Nerede uyursun?', ['das Schlafzimmer', 'die Küche', 'die Toilette'], 0),
    pick('Misafirler nerede oturur?', ['das Wohnzimmer', 'das Bad', 'die Toilette'], 0),
    gap('Meine ___ ist klein.', ['Wohnung', 'Haus', 'Zimmer'], 0, 'Dairem küçük.', { why: '`meine` → bir **die** kelimesi lazım: `die Wohnung`.' }),
    gap('Die ___ ist groß.', ['Küche', 'Bad', 'Balkon'], 0, 'Mutfak büyük.'),
    translate('Banyo küçük.', ['Das Bad ist klein.', 'Die Bad ist klein.', 'Das Bad ist kalt.'], 0),
    meaning('Die Wohnung hat drei Zimmer.', ['Dairenin üç odası var.', 'Evde üç kişi var.', 'Daire üçüncü katta.'], 0),
    order('Die Küche ist sehr klein.', 'Mutfak çok küçük.'),
    order('Wo ist die Toilette?', 'Tuvalet nerede?'),
    situation('Bir kafede tuvaleti arıyorsun. Kibarca sor.', ['Entschuldigung, wo ist die Toilette?', 'Wo ist die Küche?', 'Was ist das?'], 0),
    pick('İlanda “3 Zimmer” yazıyor. Türkiye’deki hangisine benzer?', ['2+1', '3+1', '4+1'], 0, { lang: 'tr' }),
    err('Der Küche ist groß.', 0, 'Die', 'Mutfak büyük.', '`die Küche`.'),
    typeIn('Almanca yaz: banyo', ['Bad'], { tr: 'banyo', em: '🛁' }),
  ),
  review: ex(
    read(
      {
        title: 'Meine Wohnung',
        text: ['Meine Wohnung hat zwei Zimmer, eine Küche und ein Bad.', 'Das Wohnzimmer ist groß. Das Schlafzimmer ist klein.', 'Die Wohnung hat auch einen Balkon.'],
      },
      [
        { q: 'Dairede kaç oda var?', opts: ['İki', 'Üç', 'Bir'], a: 0 },
        { q: 'Hangi oda küçük?', opts: ['Yatak odası', 'Oturma odası', 'Mutfak'], a: 0 },
        { q: 'Balkon var mı?', opts: ['Evet', 'Hayır'], a: 0 },
      ],
    ),
  ),
  test: ex(
    gap('Das ___ ist sehr schön.', ['Wohnzimmer', 'Küche', 'Wohnung'], 0, 'Oturma odası çok güzel.'),
    meaning('Wo ist das Bad?', ['Banyo nerede?', 'Mutfak nerede?', 'Banyo büyük mü?'], 0),
    translate('Daire yeni.', ['Die Wohnung ist neu.', 'Der Wohnung ist neu.', 'Die Wohnung ist alt.'], 0),
    pick('Hangisi yatak odası?', ['das Schlafzimmer', 'das Wohnzimmer', 'die Küche'], 0),
    typeIn('Almanca yaz: mutfak', ['Küche'], { tr: 'mutfak', em: '🍲' }),
  ),
  summary: [
    '`die Wohnung` = daire, `das Zimmer` = oda',
    '`die Küche`, `das Bad`, `die Toilette`, `das Schlafzimmer`, `das Wohnzimmer`, `der Balkon`',
    'Birleşik kelimelerde artikeli son kelime belirler: `das Schlafzimmer`',
    '“3 Zimmer” = Türkiye’deki 2+1',
  ],
});

// ---------------------------------------------------------------------------
const plural = lesson({
  id: 'a1-plural',
  title: 'Tekil ve çoğul',
  goal: 'İsimlerin çoğul hallerini ve çoğulun en kolay kuralını öğreneceksin.',
  intro: [
    'Türkçede çoğul yapmak çok kolaydır: **-ler / -lar**. masa → masa**lar**.',
    'Almancada çoğul birkaç farklı şekilde yapılır. Ama bir kural her zaman geçerli – onu da bu derste öğreneceksin.',
  ],
  words: [],
  known: [
    'Tische', 'Stühle', 'Lampen', 'Frauen', 'Kinder', 'Bücher', 'Autos', 'Taxis', 'Fenster', 'Zimmer', 'Äpfel', 'Bananen', 'Hunde',
    'Katzen', 'Häuser', 'Männer', 'Betten', 'Tomaten', 'Eier',
  ],
  reuse: ['tisch', 'lampe', 'kind', 'auto', 'buch'],
  gen: { noVocab: true },
  skills: [{ id: 'plural', title: 'Tekil ve çoğul', type: 'grammar' }],
  explain: [
    {
      title: 'Çoğulda artikel her zaman `die`',
      text: ['Almancada çoğulun en kolay kuralı: **çoğulda artikel her zaman** `die`**dir** – der, die veya das fark etmez.'],
      pairs: [
        { tr: 'masa → masalar', de: 'der Tisch → {die} Tische' },
        { tr: 'çocuk → çocuklar', de: 'das Kind → {die} Kinder' },
        { tr: 'lamba → lambalar', de: 'die Lampe → {die} Lampen' },
      ],
    },
    {
      title: 'Çoğul nasıl yapılır?',
      text: ['Kelimenin sonu farklı şekillerde değişir:'],
      table: {
        head: ['Tekil', 'Çoğul', 'Ne değişiyor?'],
        rows: [
          ['der Tisch', 'die Tische', '+e'],
          ['die Lampe', 'die Lampen', '+n'],
          ['die Frau', 'die Frauen', '+en'],
          ['das Kind', 'die Kinder', '+er'],
          ['das Buch', 'die Bücher', '+er, u → ü'],
          ['der Stuhl', 'die Stühle', '+e, u → ü'],
          ['das Auto', 'die Autos', '+s'],
          ['das Fenster', 'die Fenster', 'değişmez'],
        ],
        deCols: [0, 1],
      },
      tip: 'Kelime öğrenirken çoğulunu da birlikte öğren: **der Tisch – die Tische**. A1 kelime kartlarında çoğul da yazıyor.',
    },
    {
      title: 'Yardımcı ipuçları',
      text: [
        'Çoğu **die** kelimesi **-n** veya **-en** alır: die Lampe → die Lampen, die Frau → die Frauen.',
        'Yabancı kökenli kelimeler çoğu zaman **-s** alır: das Auto → die Autos, das Taxi → die Taxis.',
        '**-er** veya **-el** ile biten der/das kelimeleri çoğu zaman değişmez: das Fenster → die Fenster, das Zimmer → die Zimmer.',
      ],
    },
    {
      title: 'Sayılarla çoğul',
      examples: [
        { de: 'ein Kind – zwei Kinder', tr: 'bir çocuk – iki çocuk' },
        { de: 'eine Banane – drei Bananen', tr: 'bir muz – üç muz' },
        { de: 'Die Kinder sind zu Hause.', tr: 'Çocuklar evde.' },
      ],
      warn: 'Türkçede sayıdan sonra tekil kullanılır: **iki çocuk**. Almancada çoğul kullanılır: `zwei Kinder`. Bir de fiil çoğul olur: `Die Kinder sind …`',
    },
  ],
  practice: ex(
    pick('`der Tisch` – çoğulu hangisi?', ['die Tische', 'der Tische', 'die Tisch'], 0),
    pick('`die Lampe` – çoğulu hangisi?', ['die Lampen', 'die Lampe', 'das Lampen'], 0),
    pick('`das Kind` – çoğulu hangisi?', ['die Kinder', 'die Kind', 'das Kinder'], 0),
    pick('`das Auto` – çoğulu hangisi?', ['die Autos', 'die Auto', 'das Autos'], 0),
    pick('`das Buch` – çoğulu hangisi?', ['die Bücher', 'die Buch', 'das Bücher'], 0),
    pick('`der Stuhl` – çoğulu hangisi?', ['die Stühle', 'die Stuhl', 'der Stühle'], 0),
    pick('Çoğulda artikel hangisi?', ['die', 'der', 'das'], 0, { fixed: true }),
    gap('zwei ___', ['Kinder', 'Kind'], 0, 'iki çocuk', { q: 'Doğru kelimeyi seç.' }),
    gap('drei ___', ['Bananen', 'Banane'], 0, 'üç muz', { q: 'Doğru kelimeyi seç.' }),
    gap('Wir haben drei ___.', ['Kinder', 'Kind'], 0, 'Üç çocuğumuz var.'),
    match('Tekili çoğuluyla eşleştir.', [
      ['der Tisch', { de: 'die Tische' }],
      ['die Frau', { de: 'die Frauen' }],
      ['das Taxi', { de: 'die Taxis' }],
      ['das Fenster', { de: 'die Fenster' }],
    ]),
    meaning('Die Kinder spielen.', ['Çocuklar oynuyor.', 'Çocuk oynuyor.', 'Çocuklar uyuyor.'], 0),
    err('Ich habe zwei Kind.', 3, 'Kinder', 'İki çocuğum var.', 'Sayıdan sonra çoğul: `zwei Kinder`.'),
    err('Der Äpfel sind rot.', 0, 'Die', 'Elmalar kırmızı.', 'Çoğulda artikel her zaman `die`.'),
    order('Die Kinder sind zu Hause.', 'Çocuklar evde.'),
    typeIn('Çoğulunu yaz: das Kind → die …', ['Kinder'], { tr: 'çocuklar' }),
  ),
  review: ex(
    pick('`das Haus` – çoğulu hangisi?', ['die Häuser', 'die Haus', 'das Häuser'], 0),
    gap('Die Tomaten ___ rot.', ['sind', 'ist'], 0, 'Domatesler kırmızı.', { why: 'Çoğul → fiil de çoğul: `sind`.' }),
    read({ text: ['In der Küche sind zwei Tische und vier Stühle.'] }, [{ q: 'Mutfakta kaç sandalye var?', opts: ['4', '2', '6'], a: 0 }]),
  ),
  test: ex(
    pick('`die Frau` – çoğulu hangisi?', ['die Frauen', 'die Frau', 'der Frauen'], 0),
    pick('`der Hund` – çoğulu hangisi?', ['die Hunde', 'die Hund', 'der Hunde'], 0),
    pick('`das Zimmer` – çoğulu hangisi?', ['die Zimmer', 'das Zimmer', 'der Zimmer'], 0),
    gap('vier ___', ['Eier', 'Ei'], 0, 'dört yumurta', { q: 'Doğru kelimeyi seç.' }),
    translate('Arabalar yeni.', ['Die Autos sind neu.', 'Die Autos ist neu.', 'Das Autos sind neu.'], 0),
    compare(['zwei Tomaten', 'zwei Tomate'], 0),
    meaning('Die Frauen arbeiten.', ['Kadınlar çalışıyor.', 'Kadın çalışıyor.', 'Adamlar çalışıyor.'], 0),
    typeIn('Çoğulunu yaz: die Lampe → die …', ['Lampen'], { tr: 'lambalar' }),
  ),
  summary: [
    'Çoğulda artikel her zaman `die`.',
    'Çoğul farklı yapılır: -e, -n/-en, -er (bazen ü/ä/ö ile), -s veya değişmez.',
    'Sayıdan sonra çoğul: `zwei Kinder`, `drei Bananen`',
    'Her ismi çoğuluyla öğren: `der Tisch – die Tische`',
  ],
});

// ---------------------------------------------------------------------------
const woIst = lesson({
  id: 'a1-wo-ist',
  title: 'Nerede? – hier, da, links, rechts',
  goal: 'Bir şeyin yerini söylemeyi öğreneceksin: burada, orada, solda, sağda, yukarıda, aşağıda.',
  intro: ['“Tuvalet nerede?”, “Mutfak solda.”, “Daire üst katta.” – Bu tür cümleler her gün lazım.', 'Bu derste yer bildiren kısa kelimeleri öğreneceksin.'],
  words: [
    adv('da', 'da', 'orada', { ok: 'da' }),
    adv('links', 'links', 'solda / sola', { ok: 'links', em: '⬅️' }),
    adv('rechts', 'rechts', 'sağda / sağa', { ok: 'rehts', em: '➡️' }),
    adv('oben', 'oben', 'yukarıda / üst katta', { ok: 'oobın', em: '⬆️' }),
    adv('unten', 'unten', 'aşağıda / alt katta', { ok: 'untın', em: '⬇️' }),
    adv('geradeaus', 'geradeaus', 'dümdüz (ileri)', { ok: 'geraade-aus' }),
  ],
  reuse: ['hier', 'wo', 'wohnung', 'kueche', 'bad'],
  skills: [{ id: 'wo-ist', title: 'Bir şeyin yerini söylemek', type: 'communication' }],
  explain: [
    {
      title: 'Nerede?',
      examples: [
        { de: '– Wo ist das Bad? – Hier.', tr: '– Banyo nerede? – Burada.' },
        { de: '– Wo ist die Küche? – Da.', tr: '– Mutfak nerede? – Orada.' },
      ],
      tip: '`hier` = burada (yakında), `da` = orada (biraz uzakta). Konuşmada `da` çok sık kullanılır.',
    },
    {
      title: 'Sağ, sol, yukarı, aşağı',
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['solda / sola', 'links'],
          ['sağda / sağa', 'rechts'],
          ['yukarıda / üst katta', 'oben'],
          ['aşağıda / alt katta', 'unten'],
          ['dümdüz (ileri)', 'geradeaus'],
        ],
        deCols: [1],
      },
      tip: 'Evde kapıların yanına küçük kâğıtlar yapıştırabilirsin: sol tarafa **links**, sağ tarafa **rechts**.',
    },
    {
      title: 'Bir evde',
      examples: [
        { de: 'Die Küche ist links.', tr: 'Mutfak solda.' },
        { de: 'Das Bad ist rechts.', tr: 'Banyo sağda.' },
        { de: 'Das Schlafzimmer ist oben.', tr: 'Yatak odası üst katta.' },
        { de: 'Die Toilette ist unten.', tr: 'Tuvalet alt katta.' },
        { de: 'Die Schule ist geradeaus.', tr: 'Okul dümdüz ileride.' },
      ],
      warn: '`links` ve `rechts` çok karışır. Acele etme ve önce düşün: **links = sol**, **rechts = sağ**.',
    },
  ],
  practice: ex(
    pick('`links` ne demek?', ['solda / sola', 'sağda / sağa', 'yukarıda'], 0, { lang: 'tr' }),
    pick('`rechts` ne demek?', ['sağda / sağa', 'solda / sola', 'aşağıda'], 0, { lang: 'tr' }),
    pick('Hangisi “yukarıda / üst katta”?', ['oben', 'unten', 'links'], 0),
    gap('Die Küche ist ___.', ['links', 'rechts', 'oben'], 0, 'Mutfak solda.', { em: '⬅️' }),
    gap('Das Bad ist ___.', ['rechts', 'links', 'unten'], 0, 'Banyo sağda.', { em: '➡️' }),
    gap('Das Schlafzimmer ist ___.', ['oben', 'unten', 'links'], 0, 'Yatak odası üst katta.', { em: '⬆️' }),
    gap('Die Toilette ist ___.', ['unten', 'oben', 'rechts'], 0, 'Tuvalet alt katta.', { em: '⬇️' }),
    situation('Komşun soruyor: “Wo ist Ihre Wohnung?” Daireniz üst katta.', ['Oben.', 'Unten.', 'Links.'], 0),
    meaning('Die Schule ist geradeaus.', ['Okul dümdüz ileride.', 'Okul sağda.', 'Okul solda.'], 0),
    meaning('– Wo ist das Telefon? – Da.', ['– Telefon nerede? – Orada.', '– Telefon kimin? – Onun.', '– Telefon nerede? – Yok.'], 0),
    order('Die Toilette ist oben.', 'Tuvalet üst katta.'),
    order('Wo ist die Küche?', 'Mutfak nerede?'),
    err('Die Küche ist rechts.', 3, 'links', 'Mutfak solda.', 'Sol = `links`.'),
    typeIn('Almanca yaz: sağda', ['rechts'], { tr: 'sağda', em: '➡️' }),
  ),
  review: ex(
    read({ dialog: [{ who: 'Ayşe', de: 'Entschuldigung, wo ist die Toilette?' }, { who: 'Garson', de: 'Da links.' }] }, [
      { q: 'Tuvalet nerede?', opts: ['Orada, solda', 'Orada, sağda', 'Üst katta'], a: 0 },
    ]),
    tf('Das Bad ist links.', true, { em: '⬅️' }),
  ),
  test: ex(
    gap('Die Wohnung ist ___.', ['unten', 'oben', 'rechts'], 0, 'Daire alt katta.', { em: '⬇️' }),
    pick('`geradeaus` ne demek?', ['dümdüz ileri', 'geri', 'sola'], 0, { lang: 'tr' }),
    translate('Banyo solda.', ['Das Bad ist links.', 'Das Bad ist rechts.', 'Die Bad ist links.'], 0),
    meaning('Die Küche ist da.', ['Mutfak orada.', 'Mutfak burada değil.', 'Mutfak yukarıda.'], 0),
    typeIn('Almanca yaz: solda', ['links'], { tr: 'solda', em: '⬅️' }),
  ),
  summary: [
    '`Wo ist …?` = … nerede?',
    '`hier` burada · `da` orada · `links` solda · `rechts` sağda',
    '`oben` yukarıda / üst katta · `unten` aşağıda / alt katta · `geradeaus` dümdüz',
  ],
});

export const A1_CH4: ChapterDef = {
  id: 'a1-4',
  title: 'Aile ve ev',
  description: 'Ailemi ve evimi anlatıyorum: benim/senin/onun, medeni hal, odalar, çoğul, yer bildirmek.',
  topics: [
    { id: 'a1-4-1', title: 'Ailem', lessons: [possessiv, familie] },
    { id: 'a1-4-2', title: 'Evim', lessons: [wohnung, plural, woIst] },
  ],
};
