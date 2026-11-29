// A2 – Bölüm 2: Ayrılabilen ve dönüşlü fiiller (trennbare Verben, reflexive Verben, Tagesablauf)
import type { ChapterDef } from '../../types';
import { adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const trennbar = lesson({
  id: 'a2-trennbar',
  title: 'Ayrılabilen fiiller',
  goal: '`aufstehen`, `einkaufen` gibi iki parçalı fiilleri ve cümlede nasıl ayrıldıklarını öğreneceksin.',
  intro: [
    'Almancada bazı fiiller iki parçadır ve cümlede ayrılır: `Ich stehe um sieben Uhr auf.`',
    'Bu fiiller günlük hayatta çok kullanılır: kalkmak, alışveriş yapmak, telefon etmek…',
  ],
  words: [
    verb('aufstehen', 'aufstehen', '(yataktan) kalkmak', { ok: 'aufşteeın', forms: ['stehe', 'stehst', 'steht', 'aufgestanden'] }),
    verb('einkaufen', 'einkaufen', 'alışveriş yapmak', { ok: 'aynkaufın', forms: ['eingekauft'] }),
    verb('anrufen', 'anrufen', 'telefonla aramak', { ok: 'anruufın', forms: ['rufe', 'rufst', 'ruft', 'angerufen'] }),
    verb('fernsehen', 'fernsehen', 'televizyon izlemek', { ok: 'fernzeeın', em: '📺', forms: ['sehe', 'siehst', 'sieht', 'fern', 'ferngesehen'] }),
    verb('aufraeumen', 'aufräumen', 'toplamak / ortalığı düzeltmek', { ok: 'aufroymın', forms: ['räume', 'räumst', 'räumt', 'aufgeräumt'] }),
    verb('anfangen', 'anfangen', 'başlamak', { ok: 'anfangın', forms: ['fange', 'fängst', 'fängt', 'angefangen'] }),
    verb('mitkommen', 'mitkommen', 'birlikte gelmek', { ok: 'mitkomın', forms: ['mitgekommen'] }),
    verb('abholen', 'abholen', '(gidip) almak', { ok: 'aphoolın', forms: ['hole', 'holst', 'holt', 'ab', 'abgeholt'] }),
  ],
  // Zusammengeschriebene Formen gibt es in Nebensätzen; hier dienen sie als typische falsche Antworten.
  known: ['stehen', 'standen', 'aufräume', 'anrufe', 'abhole', 'einkaufe', 'anfängt'],
  reuse: ['kaufen', 'kommen', 'enkel'],
  skills: [{ id: 'trennbar', title: 'Ayrılabilen fiiller', type: 'grammar' }],
  explain: [
    {
      title: 'İki parçalı fiiller',
      text: [
        'Bazı fiiller iki parçadır: küçük bir **ön ek** + fiil.',
        '`auf` + `stehen` = `aufstehen` (kalkmak), `ein` + `kaufen` = `einkaufen` (alışveriş yapmak).',
      ],
      table: {
        head: ['fiil', 'ön ek', 'Türkçe'],
        rows: [
          ['aufstehen', 'auf', 'kalkmak'],
          ['einkaufen', 'ein', 'alışveriş yapmak'],
          ['anrufen', 'an', 'telefonla aramak'],
          ['fernsehen', 'fern', 'televizyon izlemek'],
          ['aufräumen', 'auf', 'toplamak'],
          ['anfangen', 'an', 'başlamak'],
          ['mitkommen', 'mit', 'birlikte gelmek'],
          ['abholen', 'ab', '(gidip) almak'],
        ],
        deCols: [0, 1],
      },
    },
    {
      title: 'Ön ek en sona gider',
      text: ['Cümlede fiil 2. yerde çekimlenir, ön ek **en sona** gider.'],
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['1', '2 (fiil)', 'ortada', 'en sonda'],
        rows: [
          ['Ich', 'stehe', 'um sieben Uhr', 'auf.'],
          ['Er', 'ruft', 'seine Mutter', 'an.'],
          ['Wir', 'kaufen', 'am Samstag', 'ein.'],
          ['Der Kurs', 'fängt', 'um neun Uhr', 'an.'],
        ],
        deCols: [0, 1, 2, 3],
      },
      tip: 'Yine bir köprü: fiil 2. yerde, ön ek en sonda – tıpkı `Ich kann … kommen.` gibi.',
    },
    {
      title: 'Modal fiille: birlikte yazılır',
      text: ['Fiil sonda kalınca (modal fiille) iki parça yine birleşir.'],
      examples: [
        { de: 'Ich muss morgen früh aufstehen.', tr: 'Yarın erken kalkmam lazım.' },
        { de: 'Kannst du die Kinder abholen?', tr: 'Çocukları alabilir misin?' },
        { de: 'Kommst du mit?', tr: 'Sen de geliyor musun?' },
      ],
    },
    {
      title: 'Geçmişte: ge ortaya girer',
      examples: [
        { de: 'Ich bin um sieben Uhr aufgestanden.', tr: 'Saat yedide kalktım.' },
        { de: 'Hast du schon eingekauft?', tr: 'Alışveriş yaptın mı?' },
        { de: 'Ich habe meine Tochter angerufen.', tr: 'Kızımı aradım.' },
      ],
      tip: '`auf` + **ge** + `standen` → `aufgestanden` · `ein` + **ge** + `kauft` → `eingekauft`',
    },
  ],
  practice: ex(
    gap('Ich stehe um sechs Uhr ___.', ['auf', 'an', 'ein'], 0, 'Saat altıda kalkıyorum.'),
    gap('Er ruft seine Mutter ___.', ['an', 'auf', 'mit'], 0, 'O annesini arıyor.'),
    gap('Wir kaufen am Samstag ___.', ['ein', 'an', 'ab'], 0, 'Cumartesi alışveriş yapıyoruz.'),
    gap('Der Kurs ___ um neun Uhr an.', ['fängt', 'fange', 'anfangen'], 0, 'Kurs saat dokuzda başlıyor.'),
    gap('Ich hole die Kinder ___.', ['ab', 'an', 'auf'], 0, 'Çocukları (okuldan) alıyorum.'),
    meaning('Kommst du mit?', ['Sen de geliyor musun?', 'Nereden geliyorsun?', 'Ne zaman geliyorsun?'], 0),
    meaning('Am Abend sehe ich fern.', ['Akşam televizyon izliyorum.', 'Akşam uzağa gidiyorum.', 'Akşam kitap okuyorum.'], 0),
    compare(['Ich räume heute das Zimmer auf.', 'Ich aufräume heute das Zimmer.'], 0, { why: 'Ön ek en sona: `Ich räume … auf.`' }),
    translate('Kızımı arıyorum.', ['Ich rufe meine Tochter an.', 'Ich anrufe meine Tochter.', 'Ich rufe an meine Tochter.'], 0),
    situation('Komşun soruyor: “Kannst du morgen die Kinder abholen?” Yapabilirsin.', ['Ja, ich hole die Kinder ab.', 'Ja, ich abhole die Kinder.', 'Ja, ich hole ab die Kinder.'], 0),
    match('Eşleştir.', [
      ['aufstehen', 'kalkmak'],
      ['einkaufen', 'alışveriş yapmak'],
      ['anrufen', 'telefonla aramak'],
      ['fernsehen', 'televizyon izlemek'],
    ]),
    order('Ich stehe um sieben Uhr auf.', 'Saat yedide kalkıyorum.'),
    order('Wann fängt der Kurs an?', 'Kurs ne zaman başlıyor?'),
    err('Er rufe seine Mutter an.', 1, 'ruft', 'O annesini arıyor.', '`er` ile `ruft` kullanılır.'),
    read(
      {
        title: 'Hatice Hanım’ın günü',
        text: ['Hatice steht um sieben Uhr auf.', 'Am Morgen kauft sie ein.', 'Um zwölf Uhr holt sie die Enkel ab.', 'Am Abend ruft sie ihre Tochter an.', 'Dann sieht sie fern.'],
      },
      [
        { q: 'Hatice saat kaçta kalkıyor?', opts: ['7:00', '6:00', '8:00'], a: 0 },
        { q: 'Hatice saat on ikide ne yapıyor?', opts: ['Torunları alıyor', 'Alışveriş yapıyor', 'Televizyon izliyor'], a: 0 },
        { q: 'Hatice akşam kimi arıyor?', opts: ['Kızını', 'Oğlunu', 'Doktoru'], a: 0 },
      ],
    ),
    typeIn('Boşluğa ön eki yaz.', ['an'], { de: 'Ich rufe Oma morgen ___.', tr: 'Yarın büyükannemi arıyorum.' }),
  ),
  review: ex(
    tf('Ich sehe am Abend fern.', true, { tr: 'Akşam televizyon izliyorum.' }),
    gap('Ich habe schon ___.', ['eingekauft', 'einkaufen', 'kaufe ein'], 0, 'Alışveriş yaptım bile.'),
  ),
  test: ex(
    gap('Wann stehst du ___?', ['auf', 'an', 'ab'], 0, 'Ne zaman kalkıyorsun?'),
    translate('Alışveriş yapıyorum.', ['Ich kaufe ein.', 'Ich einkaufe.', 'Ich ein kaufe.'], 0),
    meaning('Kannst du die Kinder abholen?', ['Çocukları alabilir misin?', 'Çocuklarla oynayabilir misin?', 'Çocukları arayabilir misin?'], 0),
    compare(['Der Kurs fängt um acht Uhr an.', 'Der Kurs anfängt um acht Uhr.'], 0),
    situation('Arkadaşın parka gidiyor. Sen de gelmek istiyorsun. Ne sorarsın?', ['Kann ich mitkommen?', 'Kann ich abholen?', 'Kann ich aufstehen?'], 0),
    typeIn('Boşluğa ön eki yaz.', ['ab'], { de: 'Ich hole meine Enkelin ___.', tr: 'Torunumu (gidip) alıyorum.' }),
  ),
  summary: [
    'İki parçalı fiiller: `aufstehen`, `einkaufen`, `anrufen`, `fernsehen`, `aufräumen`, `anfangen`, `mitkommen`, `abholen`',
    'Ön ek **en sonda**: `Ich stehe um sieben Uhr auf.`',
    'Modal fiille birlikte: `Ich muss früh aufstehen.` · Geçmişte: `aufgestanden`, `eingekauft`, `angerufen`',
  ],
});

// ---------------------------------------------------------------------------
const reflexiv = lesson({
  id: 'a2-reflexiv',
  title: 'Dönüşlü fiiller',
  goal: '`sich waschen`, `sich freuen` gibi “kendini” anlatan fiilleri öğreneceksin.',
  intro: ['Yıkanmak, giyinmek, sevinmek… Bu fiillerde kişi bir şeyi **kendine** yapar.', 'Almancada bu fiillerin yanında küçük bir kelime vardır: `sich`.'],
  words: [
    other('sich', 'sich', 'kendini / kendine', { ok: 'zih' }),
    verb('sich-waschen', 'sich waschen', 'yıkanmak', { ok: 'zih vaşın', em: '🧼', forms: ['wasche', 'wäschst', 'wäscht', 'wascht'] }),
    verb('sich-freuen', 'sich freuen', 'sevinmek', { ok: 'zih froyın', forms: ['freue', 'freust', 'freut'] }),
    verb('sich-setzen', 'sich setzen', 'oturmak (yerine)', { ok: 'zih zetsın', forms: ['setze', 'setzt'] }),
    verb('sich-fuehlen', 'sich fühlen', 'kendini hissetmek', { ok: 'zih füülın', forms: ['fühle', 'fühlst', 'fühlt'] }),
    verb('sich-beeilen', 'sich beeilen', 'acele etmek', { ok: 'zih beaylın', forms: ['beeile', 'beeilst', 'beeilt'] }),
    verb('sich-treffen', 'sich treffen', 'buluşmak', { ok: 'zih trefın', forms: ['treffe', 'triffst', 'trifft'] }),
    verb('sich-anziehen', 'sich anziehen', 'giyinmek', { ok: 'zih antsiiın', forms: ['ziehe', 'ziehst', 'zieht'] }),
  ],
  known: ['mich', 'dich', 'uns', 'euch'],
  reuse: ['freut-mich'],
  skills: [{ id: 'reflexiv', title: 'Dönüşlü fiiller (sich)', type: 'grammar' }],
  explain: [
    {
      title: 'Dönüşlü fiil nedir?',
      text: [
        'Türkçede bazı fiiller kişinin **kendine** yaptığı bir şeyi anlatır: yıka**n**mak (kendini yıkamak), giyi**n**mek.',
        'Almancada bu fiillerin yanında `sich` (kendini) kelimesi vardır: `sich waschen` = yıkanmak.',
      ],
      pairs: [
        { tr: 'Çocuğu yıkıyorum.', de: 'Ich wasche das Kind.' },
        { tr: 'Yıkanıyorum. (kendimi yıkıyorum)', de: 'Ich wasche {mich}.' },
      ],
    },
    {
      title: '`sich` kişiye göre değişir',
      table: {
        head: ['kim?', 'sich waschen', 'Türkçe'],
        rows: [
          ['ich', 'wasche mich', 'yıkanıyorum'],
          ['du', 'wäschst dich', 'yıkanıyorsun'],
          ['er / sie', 'wäscht sich', 'yıkanıyor'],
          ['wir', 'waschen uns', 'yıkanıyoruz'],
          ['ihr', 'wascht euch', 'yıkanıyorsunuz'],
          ['sie / Sie', 'waschen sich', 'yıkanıyorlar / yıkanıyorsunuz'],
        ],
        deCols: [0, 1],
      },
      tip: '`mich`, `dich`, `uns`, `euch` – ama `er`, `sie` ve `Sie` ile hep `sich`.',
    },
    {
      title: 'Önemli dönüşlü fiiller',
      examples: [
        { de: 'Ich freue mich.', tr: 'Seviniyorum. / Memnunum.' },
        { de: 'Setzen Sie sich, bitte.', tr: 'Buyurun, oturun.' },
        { de: 'Ich fühle mich nicht gut.', tr: 'Kendimi iyi hissetmiyorum.' },
        { de: 'Wir müssen uns beeilen.', tr: 'Acele etmemiz lazım.' },
        { de: 'Wir treffen uns um drei Uhr.', tr: 'Saat üçte buluşuyoruz.' },
        { de: 'Ich ziehe mich an.', tr: 'Giyiniyorum.' },
      ],
      tip: '`Freut mich!` (Tanıştığımıza memnun oldum) – bu da `sich freuen` fiilinden geliyor!',
    },
  ],
  practice: ex(
    gap('Ich wasche ___.', ['mich', 'dich', 'sich'], 0, 'Yıkanıyorum.'),
    gap('Er freut ___.', ['sich', 'mich', 'uns'], 0, 'O seviniyor.'),
    gap('Wir treffen ___ um drei Uhr.', ['uns', 'euch', 'sich'], 0, 'Saat üçte buluşuyoruz.'),
    gap('Fühlst du ___ gut?', ['dich', 'mich', 'sich'], 0, 'Kendini iyi hissediyor musun?'),
    meaning('Setzen Sie sich, bitte.', ['Buyurun, oturun.', 'Lütfen kalkın.', 'Lütfen bekleyin.'], 0),
    meaning('Ich fühle mich nicht gut.', ['Kendimi iyi hissetmiyorum.', 'Kendimi çok iyi hissediyorum.', 'Hiç acele etmiyorum.'], 0),
    situation('Doktor oturmanı istiyor. Ne der?', ['Setzen Sie sich, bitte.', 'Waschen Sie sich, bitte.', 'Beeilen Sie sich, bitte.'], 0),
    situation('Otobüs gelmek üzere. Çocuklara acele etmeleri gerektiğini söylüyorsun.', ['Wir müssen uns beeilen!', 'Wir müssen uns waschen!', 'Wir müssen uns setzen!'], 0),
    compare(['Ich freue mich.', 'Ich freue sich.'], 0),
    match('Eşleştir.', [
      ['sich waschen', 'yıkanmak'],
      ['sich freuen', 'sevinmek'],
      ['sich setzen', 'oturmak'],
      ['sich anziehen', 'giyinmek'],
    ]),
    order('Wir treffen uns am Samstag.', 'Cumartesi buluşuyoruz.'),
    err('Ich ziehe sich an.', 2, 'mich', 'Giyiniyorum.', '`ich` ile `mich` kullanılır.'),
    read(
      {
        dialog: [
          { who: 'Leyla', de: 'Wie fühlst du dich heute?' },
          { who: 'Ayşe', de: 'Gut, danke!' },
          { who: 'Leyla', de: 'Treffen wir uns morgen im Park?' },
          { who: 'Ayşe', de: 'Ja, gern. Um drei Uhr?' },
          { who: 'Leyla', de: 'Gut. Ich freue mich!' },
        ],
      },
      [
        { q: 'Ayşe bugün nasıl?', opts: ['İyi', 'Hasta', 'Yorgun'], a: 0 },
        { q: 'Yarın nerede buluşuyorlar?', opts: ['Parkta', 'Kursta', 'Evde'], a: 0 },
        { q: 'Saat kaçta buluşuyorlar?', opts: ['15:00', '13:00', '10:00'], a: 0 },
      ],
    ),
    typeIn('Boşluğa mich, dich veya sich yaz.', ['dich'], { de: 'Wäschst du ___?', tr: 'Yıkanıyor musun?' }),
  ),
  review: ex(
    tf('Wir treffen uns heute.', true, { tr: 'Bugün buluşuyoruz.' }),
    gap('Ihr müsst ___ beeilen.', ['euch', 'uns', 'dich'], 0, 'Acele etmelisiniz.'),
  ),
  test: ex(
    gap('Sie zieht ___ an.', ['sich', 'mich', 'uns'], 0, 'O giyiniyor.'),
    translate('Seviniyorum.', ['Ich freue mich.', 'Ich freue sich.', 'Ich freue.'], 0),
    meaning('Wir müssen uns beeilen.', ['Acele etmemiz lazım.', 'Oturmamız lazım.', 'Buluşmamız lazım.'], 0),
    situation('Kendini iyi hissetmediğini söyle.', ['Ich fühle mich nicht gut.', 'Ich fühle dich nicht gut.', 'Ich bin mich nicht gut.'], 0),
    compare(['Du wäschst dich.', 'Du wäschst sich.'], 0),
    typeIn('Boşluğa uns veya euch yaz.', ['uns'], { de: 'Wir setzen ___.', tr: 'Oturuyoruz.' }),
  ),
  summary: [
    'Dönüşlü fiil: kişi **kendine** bir şey yapar: `sich waschen` = yıkanmak',
    '`ich` → `mich`, `du` → `dich`, `er / sie / Sie` → `sich`, `wir` → `uns`, `ihr` → `euch`',
    '`Ich freue mich.` · `Setzen Sie sich, bitte.` · `Ich fühle mich nicht gut.` · `Wir treffen uns.`',
  ],
});

// ---------------------------------------------------------------------------
const tagesablauf = lesson({
  id: 'a2-tagesablauf',
  title: 'Günümü anlatıyorum',
  goal: 'Bir günü baştan sona anlatmayı öğreneceksin – bugün ve dün.',
  intro: ['Artık iki parçalı fiilleri, dönüşlü fiilleri ve geçmiş zamanı biliyorsun.', 'Bu derste hepsini birleştirip bir günü anlatacaksın: sabahtan akşama kadar.'],
  words: [
    adv('danach', 'danach', 'ondan sonra', { ok: 'danaah' }),
    noun('vormittag', 'der', 'Vormittag', 'öğleden önce', { ok: 'foormitaak', pl: 'Vormittage' }),
    adv('normalerweise', 'normalerweise', 'genelde / normalde', { ok: 'normaalırvayze' }),
    noun('fruehstueck', 'das', 'Frühstück', 'kahvaltı', { ok: 'früüştük', em: '🍳' }),
    noun('mittagessen', 'das', 'Mittagessen', 'öğle yemeği', { ok: 'mitaakesın' }),
    noun('abendessen', 'das', 'Abendessen', 'akşam yemeği', { ok: 'aabıntesın' }),
    phrase('ins-bett-gehen', 'ins Bett gehen', 'yatmak (yatağa gitmek)', { ok: 'ins bet geeın' }),
  ],
  known: ['gefrühstückt'],
  reuse: ['zuerst', 'dann', 'aufstehen', 'sich-waschen', 'sich-anziehen', 'fernsehen'],
  gen: { article: true },
  skills: [{ id: 'a2-tagesablauf', title: 'Bir günü anlatmak (şimdi ve geçmiş)', type: 'communication' }],
  explain: [
    {
      title: 'Bir günün sırası',
      text: ['Gününü anlatırken sıra kelimeleri kullan: `zuerst` (önce), `dann` (sonra), `danach` (ondan sonra).'],
      examples: [
        { de: 'Zuerst stehe ich auf.', tr: 'Önce kalkıyorum.' },
        { de: 'Dann wasche ich mich und ziehe mich an.', tr: 'Sonra yıkanıp giyiniyorum.' },
        { de: 'Danach frühstücke ich.', tr: 'Ondan sonra kahvaltı yapıyorum.' },
      ],
      tip: 'Bu kelimelerden sonra hemen fiil gelir: `Dann wasche ich …`, `Danach frühstücke ich.`',
    },
    {
      title: 'Günün yemekleri',
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['kahvaltı', 'das Frühstück'],
          ['öğle yemeği', 'das Mittagessen'],
          ['akşam yemeği', 'das Abendessen'],
        ],
        deCols: [1],
      },
      examples: [
        { de: 'Zum Frühstück esse ich Brot und Käse.', tr: 'Kahvaltıda ekmek ve peynir yiyorum.' },
        { de: 'Das Mittagessen ist um zwölf Uhr.', tr: 'Öğle yemeği saat on ikide.' },
      ],
    },
    {
      title: 'Dün nasıldı?',
      examples: [
        { de: 'Gestern bin ich um sechs Uhr aufgestanden.', tr: 'Dün saat altıda kalktım.' },
        { de: 'Am Vormittag habe ich eingekauft.', tr: 'Öğleden önce alışveriş yaptım.' },
        { de: 'Am Abend habe ich ferngesehen.', tr: 'Akşam televizyon izledim.' },
        { de: 'Um elf Uhr bin ich ins Bett gegangen.', tr: 'Saat on birde yattım.' },
      ],
      tip: '`normalerweise` (genelde) ile şimdiki zaman, `gestern` (dün) ile geçmiş zaman kullan.',
    },
  ],
  practice: ex(
    gap('Zuerst stehe ich auf, ___ frühstücke ich.', ['dann', 'gestern', 'früher'], 0, 'Önce kalkıyorum, sonra kahvaltı yapıyorum.'),
    gap('Normalerweise ___ ich um sieben Uhr auf.', ['stehe', 'bin', 'habe'], 0, 'Genelde saat yedide kalkarım.'),
    gap('Gestern ___ ich um sechs Uhr aufgestanden.', ['bin', 'habe', 'war'], 0, 'Dün saat altıda kalktım.'),
    gap('Am Abend habe ich ___.', ['ferngesehen', 'fernsehen', 'sehe fern'], 0, 'Akşam televizyon izledim.'),
    meaning('Um elf Uhr gehe ich ins Bett.', ['Saat on birde yatıyorum.', 'Saat on birde kalkıyorum.', 'Saat on birde yemek yiyorum.'], 0),
    meaning('Danach habe ich eingekauft.', ['Ondan sonra alışveriş yaptım.', 'Önce alışveriş yaptım.', 'Ondan sonra yemek yaptım.'], 0),
    pick('Öğle yemeği hangisi?', ['das Mittagessen', 'das Abendessen', 'das Frühstück'], 0),
    match('Eşleştir.', [
      ['das Frühstück', 'kahvaltı'],
      ['das Mittagessen', 'öğle yemeği'],
      ['das Abendessen', 'akşam yemeği'],
      ['der Vormittag', 'öğleden önce'],
    ]),
    order('Dann wasche ich mich und ziehe mich an.', 'Sonra yıkanıp giyiniyorum.'),
    order('Gestern bin ich spät ins Bett gegangen.', 'Dün geç yattım.'),
    compare(['Danach frühstücke ich.', 'Danach ich frühstücke.'], 0),
    read(
      {
        title: 'Mehmet’in pazartesi günü',
        text: [
          'Normalerweise steht Mehmet um sechs Uhr auf.',
          'Zuerst wäscht er sich, dann frühstückt er.',
          'Er arbeitet von sieben bis drei Uhr.',
          'Danach holt er die Kinder ab.',
          'Am Abend sieht er fern und um zehn Uhr geht er ins Bett.',
        ],
      },
      [
        { q: 'Mehmet genelde saat kaçta kalkar?', opts: ['6:00', '7:00', '10:00'], a: 0 },
        { q: 'İşten sonra ne yapar?', opts: ['Çocukları alır', 'Alışveriş yapar', 'Spor yapar'], a: 0 },
        { q: 'Akşam ne yapar?', opts: ['Televizyon izler', 'Kitap okur', 'Arkadaşlarıyla buluşur'], a: 0 },
        { q: 'Saat kaçta yatar?', opts: ['22:00', '23:00', '21:00'], a: 0 },
      ],
    ),
    read(
      { title: 'Ayşe’nin pazarı', text: ['Gestern war Sonntag.', 'Ayşe ist um neun Uhr aufgestanden.', 'Sie hat mit der Familie gefrühstückt.', 'Am Nachmittag hat sie ihre Mutter angerufen.', 'Am Abend hat sie ferngesehen.'] },
      [
        { q: 'Dün hangi gündü?', opts: ['Pazar', 'Cumartesi', 'Pazartesi'], a: 0 },
        { q: 'Ayşe öğleden sonra ne yaptı?', opts: ['Annesini aradı', 'Alışveriş yaptı', 'Uyudu'], a: 0 },
      ],
    ),
    typeIn('Almanca yaz: önce (sıra)', ['zuerst'], { de: '___ stehe ich auf.', tr: 'Önce kalkıyorum.' }),
  ),
  review: ex(
    tf('Ich frühstücke um sieben Uhr.', true, { tr: 'Saat yedide kahvaltı yapıyorum.' }),
    gap('Wann gehst du ins ___?', ['Bett', 'Zimmer', 'Küche'], 0, 'Ne zaman yatıyorsun?'),
  ),
  test: ex(
    translate('Ondan sonra kahvaltı yapıyorum.', ['Danach frühstücke ich.', 'Danach ich frühstücke.', 'Danach frühstücken ich.'], 0),
    gap('Gestern habe ich am Vormittag ___.', ['eingekauft', 'einkaufen', 'kaufe ein'], 0, 'Dün öğleden önce alışveriş yaptım.'),
    meaning('Normalerweise trinke ich Tee zum Frühstück.', ['Genelde kahvaltıda çay içerim.', 'Bugün kahvaltıda çay içtim.', 'Kahvaltıda hiç çay içmem.'], 0),
    pick('`das Abendessen` ne demek?', ['akşam yemeği', 'öğle yemeği', 'kahvaltı'], 0, { lang: 'tr' }),
    compare(['Um zehn Uhr bin ich ins Bett gegangen.', 'Um zehn Uhr habe ich ins Bett gegangen.'], 0),
    typeIn('Almanca yaz: kahvaltı', ['Frühstück', 'das Frühstück'], { tr: 'kahvaltı' }),
  ),
  summary: [
    'Sıra: `zuerst` – `dann` – `danach` (bunlardan sonra hemen fiil gelir)',
    '`das Frühstück`, `das Mittagessen`, `das Abendessen` · `ins Bett gehen` = yatmak',
    '`normalerweise` + şimdi: `Ich stehe um sieben Uhr auf.` · `gestern` + geçmiş: `Ich bin um sechs Uhr aufgestanden.`',
  ],
});

export const A2_CH2: ChapterDef = {
  id: 'a2-2',
  title: 'Ayrılabilen ve dönüşlü fiiller',
  description: 'aufstehen, einkaufen, sich waschen, sich freuen – ve bir günü anlatmak.',
  topics: [{ id: 'a2-2-1', title: 'Fiil türleri', lessons: [trennbar, reflexiv, tagesablauf] }],
};
