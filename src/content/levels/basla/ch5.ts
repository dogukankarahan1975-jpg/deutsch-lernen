// Başlangıç – Okuma kuralları (1) nach Bölüm 2 und (2) am Ende: Vokallänge, Wortenden, Auslautverhärtung, Buchstabengruppen, Betonung, Fremdwörter
// Die Regeln werden an bekannten Wörtern geübt; jedes Beispiel hat einen Lautsprecher-Knopf.
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { ex, match, pick, typeIn } from '../../helpers';

const T = { lang: 'tr' as const };

// ---------------------------------------------------------------------------
const uzun = lesson({
  id: 'b-oku-uzun',
  title: 'Uzun ve kısa sesliler',
  goal: 'Almancada bir sesli uzun ya da kısa okunur. Farkı yazıdan tanımayı öğreneceksin: `Name` – `Mann`.',
  intro: [
    'Türkçede sesliler hep aynı uzunlukta okunur. Almancada ise bir sesli **uzun** ya da **kısa** olabilir.',
    'Bazen sadece bu fark anlamı değiştirir! Bu derste uzunluğu yazıdan tanımayı öğreneceksin. Örneklerdeki 🔊 düğmesiyle farkı dinleyebilirsin.',
  ],
  words: [],
  known: ['Mann', 'Name', 'kommen', 'essen'],
  skills: [{ id: 'oku-uzun', title: 'Uzun ve kısa sesliler', type: 'letters' }],
  explain: [
    {
      title: 'Uzun sesli: üç işaret',
      text: [
        'Bu üç durumda sesli **uzun** okunur: 1) iki aynı sesli (**ee, aa, oo**), 2) sesliden sonra **h** (h okunmaz, sesliyi uzatır), 3) **ie** (uzun i).',
        'Bu derste uzun sesliyi okunuşta iki harfle yazıyoruz: [tee]. Diğer derslerde okunuş çoğu zaman kısa yazılır; uzunluğu 🔊 ile duyarsın.',
      ],
      examples: [
        { de: 'der Tee', tr: 'çay', ok: 'tee' },
        { de: 'der Sohn', tr: 'oğul', ok: 'zoon' },
        { de: 'die Uhr', tr: 'saat', ok: 'uur' },
        { de: 'vier', tr: 'dört', ok: 'fiir' },
      ],
    },
    {
      title: 'Tek ünsüzden önce: çoğu zaman uzun',
      examples: [
        { de: 'der Name', tr: 'isim', ok: 'naame' },
        { de: 'gut', tr: 'iyi', ok: 'guut' },
        { de: 'das Brot', tr: 'ekmek', ok: 'broot' },
        { de: 'die Schule', tr: 'okul', ok: 'şuule' },
      ],
      tip: 'Sesliden sonra **tek** bir ünsüz gelirse sesli çoğu zaman uzundur.',
    },
    {
      title: 'Çift ünsüzden önce: kısa',
      examples: [
        { de: 'die Mutter', tr: 'anne', ok: 'mutır' },
        { de: 'das Wasser', tr: 'su', ok: 'vasır' },
        { de: 'das Bett', tr: 'yatak', ok: 'bet' },
        { de: 'kommen', tr: 'gelmek', ok: 'komın' },
      ],
      tip: 'İki aynı ünsüz (**tt, ss, nn, mm**) ya da **ck** gelirse önceki sesli **kısa** ve hızlı okunur.',
    },
    {
      title: 'Uzun mu, kısa mı? Karşılaştır',
      examples: [
        { de: 'der Sohn – die Sonne', tr: 'oğul – güneş', ok: 'zoon – zone' },
        { de: 'der Name – der Mann', tr: 'isim – adam', ok: 'naame – man' },
        { de: 'die Schule – die Mutter', tr: 'okul – anne', ok: 'şuule – mutır' },
      ],
      tip: 'Uzun sesliyi biraz uzatarak, kısa sesliyi hızlı oku. 🔊 düğmesine dokunup karşılaştır.',
    },
  ],
  practice: ex(
    pick('`Tee` kelimesindeki e nasıl okunur?', ['uzun: [tee]', 'kısa: [te]'], 0, { ...T, why: 'İki aynı sesli (**ee**) = uzun.' }),
    pick('`Mutter` nasıl okunur?', ['[mutır] – kısa u', '[muutır] – uzun u'], 0, { ...T, why: '**tt** çift ünsüz → önceki u kısa.' }),
    pick('`Sohn` kelimesindeki h …', ['okunmaz, o’yu uzatır', 'h gibi okunur', 'k gibi okunur'], 0, T),
    pick('Hangi kelimede **uzun** sesli var?', ['Schule', 'Mutter', 'Bett'], 0, { why: '`Schule`: u’dan sonra tek ünsüz → uzun.' }),
    pick('Hangi kelimede **kısa** sesli var?', ['Wasser', 'Name', 'Tee'], 0, { why: '`Wasser`: **ss** → kısa a.' }),
    pick('Hangi kelimede **uzun** sesli var?', ['Stuhl', 'kommen', 'Sonne'], 0, { why: '`Stuhl`: **uh** → uzun u.' }),
    pick('`vier` nasıl okunur?', ['[fiir]', '[fiyer]', '[vier]'], 0, { ...T, why: '**ie** = uzun i; **v** = f.' }),
    match('Eşleştir: kelime – okunuş', [
      ['Name', '[naame]'],
      ['Mann', '[man]'],
      ['Sohn', '[zoon]'],
      ['Sonne', '[zone]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [bet] (yatak)', ['Bett']),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [tee] (çay)', ['Tee']),
    pick('`Uhr` kelimesinde u …', ['uzun okunur', 'kısa okunur'], 0, { ...T, why: '**uh**: h okunmaz, u uzun.' }),
    pick('`Bett` kelimesinde e …', ['kısa okunur', 'uzun okunur'], 0, { ...T, why: '**tt** → kısa.' }),
  ),
  review: ex(
    pick('`Stuhl` nasıl okunur?', ['[ştuul]', '[stul]', '[ştuhl]'], 0, T),
    pick('Hangi kelimede **kısa** sesli var?', ['kommen', 'Name', 'gut'], 0),
  ),
  test: ex(
    pick('`Brot` kelimesinde o …', ['uzun okunur', 'kısa okunur'], 0, T),
    pick('`Sonne` kelimesinde o …', ['kısa okunur', 'uzun okunur'], 0, T),
    pick('`zehn` nasıl okunur?', ['[tseen]', '[zehn]', '[tsehn]'], 0, { ...T, why: '**z** = ts, **eh** = uzun e.' }),
    pick('Hangi kelimede **uzun** sesli var?', ['Tür', 'Bett', 'essen'], 0),
    match('Eşleştir: kelime – okunuş', [
      ['Tee', '[tee]'],
      ['Bett', '[bet]'],
      ['gut', '[guut]'],
      ['Mutter', '[mutır]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [zoon] (oğul)', ['Sohn']),
    pick('**tt, ss, nn** gibi çift ünsüzlerden önce sesli …', ['kısa okunur', 'uzun okunur', 'hiç okunmaz'], 0, T),
    pick('**ie** nasıl okunur?', ['uzun i', 'i ve e ayrı ayrı', 'e'], 0, T),
  ),
  summary: [
    'Uzun sesli: **ee, aa, oo** · sesli + **h** (`Sohn`, `Uhr`) · **ie** (`vier`) · çoğu zaman tek ünsüzden önce (`Name`, `gut`)',
    'Kısa sesli: çift ünsüzden ya da **ck**’den önce (`Mutter`, `Wasser`, `Bett`)',
    'Farkı duymak için örneklerdeki 🔊 düğmesine dokun.',
  ],
});

// ---------------------------------------------------------------------------
const son = lesson({
  id: 'b-oku-son',
  title: 'Kelime sonları: -er, -e, -en, -el, -ig',
  goal: 'Sık görülen kelime sonlarını okumayı öğreneceksin: `Vater` [fatır], `essen` [esın], `zwanzig` [tsvantsih].',
  intro: [
    'Almanca kelimelerin çoğu aynı birkaç sonla biter: **-er, -e, -en, -el, -ig**.',
    'Bu sonlar hep aynı şekilde, kısa ve hafif okunur. Onları tanırsan yeni kelimeleri de kolayca okursun.',
  ],
  words: [],
  known: ['schlafen', 'Bruder', 'essen', 'lernen', 'kommen'],
  skills: [{ id: 'oku-son', title: 'Kelime sonlarını okumak', type: 'letters' }],
  explain: [
    {
      title: '-er: [ır]',
      examples: [
        { de: 'der Vater', tr: 'baba', ok: 'fatır' },
        { de: 'die Mutter', tr: 'anne', ok: 'mutır' },
        { de: 'der Zucker', tr: 'şeker', ok: 'tsukır' },
        { de: 'das Fenster', tr: 'pencere', ok: 'fenstır' },
      ],
      tip: 'Sondaki **-er**, **ır** gibi okunur. **r** çok hafiftir.',
    },
    {
      title: '-e: hafif bir e',
      examples: [
        { de: 'die Schule', tr: 'okul', ok: 'şule' },
        { de: 'die Lampe', tr: 'lamba', ok: 'lampe' },
        { de: 'müde', tr: 'yorgun', ok: 'müde' },
      ],
      tip: 'Sondaki **e** her zaman okunur ama hafif ve kısadır: e ile ı arası bir ses.',
    },
    {
      title: '-en ve -el: [ın], [ıl]',
      examples: [
        { de: 'essen', tr: 'yemek yemek', ok: 'esın' },
        { de: 'lernen', tr: 'öğrenmek', ok: 'lernın' },
        { de: 'Guten Morgen', tr: 'Günaydın', ok: 'gutın morgın' },
        { de: 'der Apfel', tr: 'elma', ok: 'apfıl' },
      ],
      tip: '**-en** = ın, **-el** = ıl. Fiillerin çoğu **-en** ile biter: `essen`, `lernen`, `kommen`.',
    },
    {
      title: '-ig: [ih]',
      examples: [
        { de: 'zwanzig', tr: 'yirmi', ok: 'tsvantsih' },
        { de: 'dreißig', tr: 'otuz', ok: 'draysih' },
        { de: 'fünfzig', tr: 'elli', ok: 'fünftsih' },
      ],
      tip: 'Sondaki **-ig**, **ih** gibi okunur. Bütün onlar böyle biter: 20, 30, 40 …',
    },
  ],
  practice: ex(
    pick('`Vater` nasıl okunur?', ['[fatır]', '[vater]', '[fater]'], 0, { ...T, why: '**v** = f, sondaki **-er** = ır.' }),
    pick('`Schwester` kelimesinin sonundaki **-er** nasıl okunur?', ['ır', 'er', 'ar'], 0, T),
    pick('`essen` nasıl okunur?', ['[esın]', '[essen]', '[esen]'], 0, T),
    pick('`Apfel` nasıl okunur?', ['[apfıl]', '[apfel]', '[afel]'], 0, T),
    pick('`dreißig` nasıl okunur?', ['[draysih]', '[dreisig]', '[draysik]'], 0, { ...T, why: '**ei** = ay, **ß** = s, sondaki **-ig** = ih.' }),
    pick('`Junge` kelimesinin sonundaki e …', ['hafif okunur', 'hiç okunmaz', 'uzun okunur'], 0, T),
    match('Eşleştir: kelime – okunuş', [
      ['Mutter', '[mutır]'],
      ['kommen', '[komın]'],
      ['fünfzig', '[fünftsih]'],
      ['Lampe', '[lampe]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [tsvantsih] (yirmi)', ['zwanzig']),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [lernın] (öğrenmek)', ['lernen']),
    pick('Hangi kelime **-ig** ile biter ve sonu [ih] okunur?', ['vierzig', 'vier', 'Vater'], 0),
    pick('`Zucker` nasıl okunur?', ['[tsukır]', '[zucker]', '[sukır]'], 0, { ...T, why: '**z** = ts, **ck** = k, **-er** = ır.' }),
  ),
  review: ex(
    pick('`Fenster` nasıl okunur?', ['[fenstır]', '[fenster]', '[fenşter]'], 0, T),
    pick('Sondaki **-en** nasıl okunur?', ['ın', 'en', 'an'], 0, T),
  ),
  test: ex(
    pick('`Bruder` nasıl okunur?', ['[brudır]', '[bruder]', '[bruter]'], 0, T),
    pick('`sechzig` kelimesinin sonu nasıl okunur?', ['ih', 'ig', 'ik'], 0, T),
    pick('`schlafen` nasıl okunur?', ['[şlafın]', '[slafen]', '[şlafen]'], 0, { ...T, why: '**sch** = ş, sondaki **-en** = ın.' }),
    match('Eşleştir: kelime – okunuş', [
      ['Wasser', '[vasır]'],
      ['Schule', '[şule]'],
      ['lernen', '[lernın]'],
      ['dreißig', '[draysih]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [fatır] (baba)', ['Vater']),
    pick('Sondaki **-el** nasıl okunur?', ['ıl', 'el', 'il'], 0, T),
    pick('`Sonne` kelimesinin sonundaki e …', ['hafif okunur', 'okunmaz'], 0, T),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [esın] (yemek yemek)', ['essen']),
  ),
  summary: [
    '**-er** = ır (`Vater`) · **-e** = hafif e (`Schule`)',
    '**-en** = ın (`essen`) · **-el** = ıl (`Apfel`) · **-ig** = ih (`zwanzig`)',
  ],
});

// ---------------------------------------------------------------------------
const sert = lesson({
  id: 'b-oku-sert',
  title: 'Sonda sertleşen harfler: b, d, g',
  goal: '`Hund` [hunt], `Tag` [tak], `gelb` [gelp]: Kelime sonundaki b, d, g’nin sert okunduğunu öğreneceksin.',
  intro: [
    'Türkçede de “kitap – kitabı” deriz: sonda sert **p**, ek gelince yumuşak **b**.',
    'Almancada da benzer bir kural var: Kelimenin sonundaki **b, d, g** sert okunur: **p, t, k**. Ama yazı değişmez!',
  ],
  words: [],
  known: ['Hunde', 'Tage', 'Abend', 'Kinder', 'Hund', 'Stadt', 'Name'],
  skills: [{ id: 'oku-sert', title: 'Sonda b, d, g ve s', type: 'letters' }],
  explain: [
    {
      title: 'b → p, d → t, g → k',
      examples: [
        { de: 'gelb', tr: 'sarı', ok: 'gelp' },
        { de: 'der Hund', tr: 'köpek', ok: 'hunt' },
        { de: 'das Kind', tr: 'çocuk', ok: 'kint' },
        { de: 'Guten Tag', tr: 'İyi günler', ok: 'gutın tak' },
        { de: 'der Zug', tr: 'tren', ok: 'tsuk' },
      ],
      tip: 'Yazı değişmez, sadece okunuş sertleşir: `Hund` yazılır, [hunt] okunur.',
    },
    {
      title: 'Arkadan sesli gelirse yumuşak',
      examples: [
        { de: 'der Hund – die Hunde', tr: 'köpek – köpekler', ok: 'hunt – hunde' },
        { de: 'das Kind – die Kinder', tr: 'çocuk – çocuklar', ok: 'kint – kindır' },
        { de: 'der Tag – die Tage', tr: 'gün – günler', ok: 'tak – tage' },
      ],
      tip: 'Harf artık sonda değilse yumuşak kalır: `Kinder` [kindır]. Türkçedeki kitap → kitabı gibi!',
    },
    {
      title: 's: başta z, sonda s',
      examples: [
        { de: 'die Sonne', tr: 'güneş', ok: 'zone' },
        { de: 'sieben', tr: 'yedi', ok: 'zibın' },
        { de: 'das Haus', tr: 'ev', ok: 'haus' },
        { de: 'der Bus', tr: 'otobüs', ok: 'bus' },
      ],
      tip: 'Sesliden önce **s** = z: `Sonne`. Kelime sonunda **s** = s: `Haus`.',
    },
    {
      title: 'dt de t okunur',
      examples: [
        { de: 'die Stadt', tr: 'şehir', ok: 'ştat' },
        { de: 'der Freund', tr: 'arkadaş', ok: 'froynt' },
        { de: 'Guten Abend', tr: 'İyi akşamlar', ok: 'gutın aabınt' },
      ],
    },
  ],
  practice: ex(
    pick('`Hund` nasıl okunur?', ['[hunt]', '[hund]'], 0, { ...T, why: 'Sondaki **d** = t.' }),
    pick('`gelb` nasıl okunur?', ['[gelp]', '[gelb]'], 0, T),
    pick('`Zug` nasıl okunur?', ['[tsuk]', '[zug]', '[tsug]'], 0, { ...T, why: '**z** = ts, sondaki **g** = k.' }),
    pick('`Kinder` nasıl okunur?', ['[kindır]', '[kintır]'], 0, { ...T, why: '**d** sonda değil, arkasından sesli geliyor → yumuşak d.' }),
    pick('`und` nasıl okunur?', ['[unt]', '[und]', '[ünd]'], 0, T),
    pick('`sieben` kelimesinin başındaki s nasıl okunur?', ['z', 's', 'ş'], 0, T),
    pick('`Haus` kelimesinin sonundaki s nasıl okunur?', ['s', 'z', 'ş'], 0, T),
    match('Eşleştir: kelime – okunuş', [
      ['Kind', '[kint]'],
      ['Tag', '[tak]'],
      ['gelb', '[gelp]'],
      ['Stadt', '[ştat]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [hunt] (köpek)', ['Hund']),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [unt] (ve)', ['und']),
    pick('Hangi kelimenin sonu **t** gibi okunur?', ['Freund', 'Junge', 'Name'], 0),
    pick('Türkçedeki hangi örnek bu kurala benzer?', ['kitap – kitabı', 'ev – evler', 'gel – geldi'], 0, T),
  ),
  review: ex(
    pick('`Abend` nasıl okunur?', ['[aabınt]', '[abend]', '[aabend]'], 0, T),
    pick('`Bus` kelimesindeki s nasıl okunur?', ['s', 'z'], 0, T),
  ),
  test: ex(
    pick('`Kind` nasıl okunur?', ['[kint]', '[kind]'], 0, T),
    pick('`Tage` nasıl okunur?', ['[tage]', '[take]'], 0, { ...T, why: 'Arkadan sesli geliyor → g yumuşak.' }),
    pick('`Sonne` kelimesindeki s nasıl okunur?', ['z', 's'], 0, T),
    pick('`Stadt` kelimesindeki **dt** nasıl okunur?', ['t', 'd', 'dt'], 0, T),
    match('Eşleştir: kelime – okunuş', [
      ['Hund', '[hunt]'],
      ['Hunde', '[hunde]'],
      ['Zug', '[tsuk]'],
      ['Haus', '[haus]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [gelp] (sarı)', ['gelb']),
    pick('Kelimenin sonundaki **b, d, g** nasıl okunur?', ['p, t, k', 'b, d, g', 'hiç okunmaz'], 0, T),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [froynt] (arkadaş)', ['Freund']),
  ),
  summary: [
    'Sonda **b, d, g** = p, t, k: `Hund` [hunt], `gelb` [gelp], `Tag` [tak] – yazı değişmez',
    'Arkadan sesli gelirse yumuşak kalır: `Kinder` [kindır] · **dt** = t: `Stadt`',
    '**s** sesliden önce = z (`Sonne`), sonda = s (`Haus`)',
  ],
});

// ---------------------------------------------------------------------------
const grup = lesson({
  id: 'b-oku-grup',
  title: 'Yeni harf grupları: ch, chs, ng, nk, sp, eu, äu',
  goal: 'Yeni harf gruplarını okumayı öğreneceksin: `ich` ve `Buch`’taki iki farklı ch, `sechs`, `Junge`, `danke`, `heute`.',
  intro: [
    '1. bölümde sch, ei, ie, eu ve ch’yi öğrendin.',
    'Şimdi birkaç grup daha geliyor. Özellikle **ch** iki farklı şekilde okunur – farkı 🔊 düğmesiyle dinle.',
  ],
  words: [],
  known: ['Häuser', 'Sport', 'sechzehn'],
  skills: [{ id: 'oku-grup', title: 'ch, chs, ng, nk, sp, eu, äu', type: 'letters' }],
  explain: [
    {
      title: 'İnce ch ve kalın ch',
      text: [
        '**i, e, ä, ö, ü, ei, eu**’dan ve ünsüzlerden sonra **ince ch**: Türkçedeki “hiç” kelimesindeki h gibi.',
        '**a, o, u, au**’dan sonra **kalın ch**: boğazdan gelen güçlü bir h.',
      ],
      letters: [
        { de: 'ich', tr: 'ince h', ex: 'ich', exOk: 'ih' },
        { de: 'Milch', tr: 'ince h', ex: 'Milch', exOk: 'milh' },
        { de: 'acht', tr: 'kalın h', ex: 'acht', exOk: 'aht' },
        { de: 'Buch', tr: 'kalın h', ex: 'Buch', exOk: 'buh' },
      ],
      tip: 'Okunuşta ikisini de **h** ile yazıyoruz. Farkı en iyi 🔊 ile duyarsın.',
    },
    {
      title: 'chs = ks',
      examples: [
        { de: 'sechs', tr: 'altı', ok: 'zeks' },
        { de: 'sechzehn', tr: 'on altı', ok: 'zehtsen' },
      ],
      tip: '**chs** = ks: `sechs` [zeks]. Ama `sechzehn`’de ch ile z ayrıdır: [zehtsen].',
    },
    {
      title: 'ng ve nk',
      examples: [
        { de: 'der Junge', tr: 'erkek çocuk', ok: 'yunge' },
        { de: 'Entschuldigung', tr: 'Özür dilerim', ok: 'entşuldigung' },
        { de: 'danke', tr: 'teşekkürler', ok: 'danke' },
        { de: 'trinken', tr: 'içmek', ok: 'trinkın' },
      ],
      tip: '**ng**: n ve g ayrı ayrı duyulmaz, burundan gelen tek bir ses (Türkçedeki “ahenk” kelimesindeki n gibi). **nk** = bu ses + k.',
    },
    {
      title: 'Başta sp ve st: şp, şt',
      examples: [
        { de: 'der Sport', tr: 'spor', ok: 'şport' },
        { de: 'die Straße', tr: 'cadde', ok: 'ştrase' },
        { de: 'der Stuhl', tr: 'sandalye', ok: 'ştul' },
        { de: 'das Fenster', tr: 'pencere', ok: 'fenstır' },
      ],
      tip: 'Kelime başında **sp** = şp, **st** = şt. Kelimenin ortasında s + t ayrı okunur: `Fenster` [fenstır].',
    },
    {
      title: 'eu, äu = oy · au = au',
      examples: [
        { de: 'neun', tr: 'dokuz', ok: 'noyn' },
        { de: 'heute', tr: 'bugün', ok: 'hoyte' },
        { de: 'das Haus – die Häuser', tr: 'ev – evler', ok: 'haus – hoyzır' },
        { de: 'die Frau', tr: 'kadın', ok: 'frau' },
      ],
      tip: '**eu** ve **äu** aynı okunur: oy. **au** ise a + u: `Haus` [haus].',
    },
  ],
  practice: ex(
    pick('`ich` kelimesindeki ch nasıl okunur?', ['ince h (“hiç”teki gibi)', 'kalın h', 'ç'], 0, T),
    pick('`Buch` kelimesindeki ch nasıl okunur?', ['kalın h', 'ince h', 'k'], 0, T),
    pick('Hangi kelimede **kalın** ch var?', ['acht', 'ich', 'Milch'], 0, { why: '**a**’dan sonra → kalın ch.' }),
    pick('`sechs` nasıl okunur?', ['[zeks]', '[zehs]', '[seçs]'], 0, T),
    pick('`danke` nasıl okunur?', ['[danke]', '[dange]', '[danhe]'], 0, T),
    pick('`Stuhl` kelimesindeki **st** nasıl okunur?', ['şt', 'st', 's'], 0, T),
    pick('`heute` nasıl okunur?', ['[hoyte]', '[heute]', '[hoyde]'], 0, T),
    pick('`Frau` nasıl okunur?', ['[frau]', '[froy]', '[fro]'], 0, T),
    match('Eşleştir: kelime – okunuş', [
      ['ich', '[ih]'],
      ['sechs', '[zeks]'],
      ['neun', '[noyn]'],
      ['Apfel', '[apfıl]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [aht] (sekiz)', ['acht']),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [noyn] (dokuz)', ['neun']),
    pick('`Häuser` (evler) nasıl okunur?', ['[hoyzır]', '[heuzer]', '[hauser]'], 0, { ...T, why: '**äu** = oy, sesliden önce **s** = z, sondaki **-er** = ır.' }),
  ),
  review: ex(
    pick('`Tochter` nasıl okunur?', ['[tohtır]', '[toçter]', '[toktır]'], 0, T),
    pick('`Junge` kelimesindeki **ng** …', ['burundan gelen tek bir ses', 'n ve g ayrı ayrı', 'nk gibi'], 0, T),
  ),
  test: ex(
    pick('`Milch` kelimesindeki ch …', ['ince h', 'kalın h'], 0, T),
    pick('`acht` kelimesindeki ch …', ['kalın h', 'ince h'], 0, T),
    pick('`sechs` kelimesindeki **chs** …', ['ks', 'hs', 'çs'], 0, T),
    pick('`Straße` nasıl okunur?', ['[ştrase]', '[strase]', '[straze]'], 0, T),
    match('Eşleştir: kelime – okunuş', [
      ['Buch', '[buh]'],
      ['trinken', '[trinkın]'],
      ['heute', '[hoyte]'],
      ['blau', '[blau]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [ih] (ben)', ['ich']),
    pick('**eu** ve **äu** nasıl okunur?', ['oy', 'eu', 'au'], 0, T),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [zeks] (altı)', ['sechs']),
  ),
  summary: [
    '**ch**: ince (`ich`, `Milch`) – kalın (`acht`, `Buch`) · **chs** = ks (`sechs`)',
    '**ng** = tek burun sesi (`Junge`) · **nk** (`danke`) · başta **sp, st** = şp, şt (`Sport`, `Straße`)',
    '**eu, äu** = oy (`heute`, `Häuser`) · **au** = au (`Haus`)',
  ],
});

// ---------------------------------------------------------------------------
const vurgu = lesson({
  id: 'b-oku-vurgu',
  title: 'Vurgu ve uzun kelimeler',
  goal: 'Almancada vurgunun çoğu zaman ilk hecede olduğunu ve uzun kelimeleri parçalara bölerek okumayı öğreneceksin.',
  intro: [
    'Türkçede vurgu çoğu zaman sondadır: kita**p**, arkada**ş**.',
    'Almancada ise vurgu genellikle **ilk hecededir**: **Va**ter, **Mut**ter. Yeni kelimeleri doğru okumak için bu çok önemli.',
  ],
  words: [],
  known: ['Haustür', 'Kinderbuch', 'Schulbus', 'verstehe', 'Kinder'],
  skills: [{ id: 'oku-vurgu', title: 'Vurgu ve birleşik kelimeler', type: 'letters' }],
  explain: [
    {
      title: 'İlk hece güçlü',
      examples: [
        { de: 'der Vater', tr: 'baba', ok: 'FA-tır' },
        { de: 'die Mutter', tr: 'anne', ok: 'MU-tır' },
        { de: 'der Apfel', tr: 'elma', ok: 'AP-fıl' },
        { de: 'arbeiten', tr: 'çalışmak', ok: 'AR-bay-tın' },
      ],
      tip: 'Bu derste güçlü heceyi BÜYÜK harfle yazıyoruz: [FA-tır].',
    },
    {
      title: 'Yabancı kelimeler: vurgu sonda',
      examples: [
        { de: 'das Hotel', tr: 'otel', ok: 'ho-TEL' },
        { de: 'das Telefon', tr: 'telefon', ok: 'te-le-FON' },
        { de: 'die Polizei', tr: 'polis', ok: 'po-li-TSAY' },
        { de: 'die Banane', tr: 'muz', ok: 'ba-NA-ne' },
      ],
      tip: 'Başka dillerden gelen kelimelerde vurgu çoğu zaman sonda ya da sona yakındır – tıpkı Türkçedeki gibi.',
    },
    {
      title: 'ent-, be-, ge-, ver-: vurgusuz',
      examples: [
        { de: 'Entschuldigung', tr: 'Özür dilerim', ok: 'ent-ŞUL-di-gung' },
        { de: 'Ich verstehe nicht.', tr: 'Anlamıyorum.', ok: 'ih fer-ŞTE-e niht' },
        { de: 'die Familie', tr: 'aile', ok: 'fa-MI-li-ye' },
      ],
      tip: 'Kelime **ent-, be-, ge-, ver-** ile başlıyorsa vurgu bu hecede değil, sonraki hecededir.',
    },
    {
      title: 'Uzun kelimeleri parçala',
      examples: [
        { de: 'die Haustür', tr: 'ev kapısı (Haus + Tür)', ok: 'HAUS-tür' },
        { de: 'das Kinderbuch', tr: 'çocuk kitabı (Kinder + Buch)', ok: 'KIN-dır-buh' },
        { de: 'der Schulbus', tr: 'okul otobüsü (Schule + Bus)', ok: 'ŞUL-bus' },
      ],
      tip: 'Almancada kelimeler birleşir. Uzun bir kelimede tanıdık parçaları ara. **Asıl kelime sondadır** (`Schulbus` bir otobüstür), vurgu ilk parçadadır.',
    },
  ],
  practice: ex(
    pick('`Vater` kelimesinde vurgu nerede?', ['[FA-tır] – ilk hecede', '[fa-TIR] – son hecede'], 0, T),
    pick('`Hotel` kelimesinde vurgu nerede?', ['[ho-TEL] – son hecede', '[HO-tel] – ilk hecede'], 0, { ...T, why: 'Yabancı kelime → vurgu sonda.' }),
    pick('`Schwester` kelimesinde vurgu nerede?', ['[ŞVES-tır]', '[şves-TIR]'], 0, T),
    pick('`Telefon` kelimesinde vurgu nerede?', ['[te-le-FON]', '[TE-le-fon]'], 0, T),
    pick('`Entschuldigung` kelimesinde vurgu nerede?', ['[ent-ŞUL-di-gung]', '[ENT-şul-di-gung]', '[ent-şul-di-GUNG]'], 0, { ...T, why: '**ent-** vurgusuzdur.' }),
    pick('`Haustür` hangi parçalardan oluşur?', ['Haus + Tür (ev + kapı)', 'Hau + stür', 'Haust + ür'], 0, T),
    pick('`Schulbus` ne demek?', ['okul otobüsü', 'otobüs okulu', 'okul çantası'], 0, { ...T, why: 'Schule + Bus: asıl kelime sondadır → bir otobüs.' }),
    pick('`Kinderbuch` ne demek?', ['çocuk kitabı', 'kitap çocuğu', 'çocuk odası'], 0, T),
    match('Eşleştir: kelime – vurgu', [
      ['Mutter', '[MU-tır]'],
      ['Banane', '[ba-NA-ne]'],
      ['Polizei', '[po-li-TSAY]'],
      ['Apfel', '[AP-fıl]'],
    ]),
    pick('Almancada vurgu çoğu zaman …', ['ilk hecededir', 'son hecededir', 'hiç yoktur'], 0, T),
    pick('`Problem` kelimesinde vurgu nerede?', ['[pro-BLEM]', '[PRO-blem]'], 0, T),
    pick('`arbeiten` kelimesinde vurgu nerede?', ['[AR-bay-tın]', '[ar-BAY-tın]', '[ar-bay-TIN]'], 0, T),
  ),
  review: ex(
    pick('`Tomate` kelimesinde vurgu nerede?', ['[to-MA-te]', '[TO-ma-te]'], 0, T),
    pick('`Haustür` kelimesinde vurgu nerede?', ['[HAUS-tür]', '[haus-TÜR]'], 0, T),
  ),
  test: ex(
    pick('`Apfel` kelimesinde vurgu nerede?', ['[AP-fıl]', '[ap-FIL]'], 0, T),
    pick('`Familie` kelimesinde vurgu nerede?', ['[fa-MI-li-ye]', '[FA-mi-li-ye]'], 0, T),
    pick('`Polizei` kelimesinde vurgu nerede?', ['[po-li-TSAY]', '[PO-li-tsay]'], 0, T),
    pick('`Schulbus` ne demek?', ['okul otobüsü', 'otobüs okulu'], 0, T),
    pick('**ent-, be-, ge-, ver-** ile başlayan kelimelerde vurgu …', ['bu hecede değildir', 'her zaman bu hecededir'], 0, T),
    match('Eşleştir: kelime – vurgu', [
      ['Vater', '[FA-tır]'],
      ['Hotel', '[ho-TEL]'],
      ['Kinder', '[KIN-dır]'],
      ['Telefon', '[te-le-FON]'],
    ]),
    pick('Birleşik bir kelimede vurgu çoğu zaman …', ['ilk parçadadır', 'son parçadadır'], 0, T),
    pick('`Kinderbuch` kelimesinde asıl kelime hangisi?', ['Buch (kitap)', 'Kinder (çocuklar)'], 0, T),
  ),
  summary: [
    'Vurgu çoğu zaman ilk hecede: [FA-tır], [MU-tır] · yabancı kelimelerde sonda: [ho-TEL]',
    '**ent-, be-, ge-, ver-** vurgusuz: [ent-ŞUL-di-gung]',
    'Uzun kelimeyi parçala: `Haustür` = Haus + Tür; asıl kelime sondadır, vurgu baştadır',
  ],
});

// ---------------------------------------------------------------------------
const yabanci = lesson({
  id: 'b-oku-yabanci',
  title: 'Yabancı kelimeler: x, qu, ph, th, c, y, v, -tion',
  goal: '`Taxi`, `Computer`, `Handy`, `Station` gibi başka dillerden gelen kelimeleri okumayı öğreneceksin.',
  intro: [
    'Almancada İngilizce, Fransızca ve Latinceden gelen birçok kelime var. Bunlar bazen farklı okunur.',
    'Bu derste en önemli kuralları öğreneceksin. Bu kelimelerin çoğunu zaten tanıyorsun!',
  ],
  words: [],
  known: ['Quittung', 'Alphabet', 'Apotheke', 'Computer', 'Café', 'Handy', 'Video', 'Vase', 'Station', 'Information', 'telefonieren'],
  skills: [{ id: 'oku-yabanci', title: 'Yabancı kökenli kelimeleri okumak', type: 'letters' }],
  explain: [
    {
      title: 'x, qu, ph, th',
      letters: [
        { de: 'x', tr: 'ks', ex: 'Taxi', exOk: 'taksi' },
        { de: 'qu', tr: 'kv', ex: 'Quittung', exOk: 'kvitung' },
        { de: 'ph', tr: 'f', ex: 'Alphabet', exOk: 'alfabet' },
        { de: 'th', tr: 't', ex: 'Apotheke', exOk: 'apoteke' },
      ],
    },
    {
      title: 'c ve y',
      examples: [
        { de: 'der Computer', tr: 'bilgisayar', ok: 'kompyutır' },
        { de: 'das Café', tr: 'kafe', ok: 'kafe' },
        { de: 'das Handy', tr: 'cep telefonu', ok: 'hendi' },
        { de: 'das Baby', tr: 'bebek', ok: 'bebi' },
      ],
      tip: '**c** çoğu zaman k gibi okunur (`Computer`, `Café`). İngilizceden gelen kelimelerde **y** = i (`Handy`, `Baby`).',
    },
    {
      title: 'v: f mi, v mi?',
      examples: [
        { de: 'der Vater', tr: 'baba', ok: 'fatır' },
        { de: 'vier', tr: 'dört', ok: 'fiir' },
        { de: 'das Video', tr: 'video', ok: 'video' },
        { de: 'die Vase', tr: 'vazo', ok: 'vaze' },
      ],
      tip: 'Almanca kelimelerde **v** = f (`Vater`, `vier`). Başka dillerden gelen kelimelerde **v** = v (`Video`, `Vase`).',
    },
    {
      title: '-tion ve -ieren',
      examples: [
        { de: 'die Station', tr: 'durak; hastane servisi', ok: 'ştatsyon' },
        { de: 'die Information', tr: 'bilgi', ok: 'informatsyon' },
        { de: 'telefonieren', tr: 'telefon etmek', ok: 'telefoniirın' },
      ],
      tip: '**-tion** = tsyon (vurgu sonda!) · **-ieren** = iirın (vurgu **ie** üzerinde).',
    },
  ],
  practice: ex(
    pick('`Taxi` kelimesindeki x nasıl okunur?', ['ks', 'h', 'z'], 0, T),
    pick('`Quittung` nasıl okunur?', ['[kvitung]', '[kuitung]', '[kitung]'], 0, T),
    pick('`Apotheke` nasıl okunur?', ['[apoteke]', '[apoteheke]', '[aposeke]'], 0, { ...T, why: '**th** = t.' }),
    pick('`Handy` (cep telefonu) nasıl okunur?', ['[hendi]', '[handü]', '[handi]'], 0, T),
    pick('`Video` kelimesindeki v nasıl okunur?', ['v', 'f'], 0, { ...T, why: 'Başka dilden gelen kelime → v.' }),
    pick('`vier` kelimesindeki v nasıl okunur?', ['f', 'v'], 0, { ...T, why: 'Almanca kelime → f.' }),
    pick('`Station` nasıl okunur?', ['[ştatsyon]', '[station]', '[steyşın]'], 0, T),
    pick('`telefonieren` kelimesinde vurgu nerede?', ['[te-le-fo-NI-rın]', '[TE-le-fo-ni-rın]'], 0, T),
    match('Eşleştir: kelime – okunuş', [
      ['Taxi', '[taksi]'],
      ['Computer', '[kompyutır]'],
      ['Alphabet', '[alfabet]'],
      ['Baby', '[bebi]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [taksi]', ['Taxi']),
    pick('**ph** nasıl okunur?', ['f', 'p', 'ph'], 0, T),
    pick('**-tion** nasıl okunur?', ['tsyon', 'şın', 'tiyon'], 0, T),
  ),
  review: ex(
    pick('`Information` nasıl okunur?', ['[informatsyon]', '[informeyşın]'], 0, T),
    pick('**qu** nasıl okunur?', ['kv', 'ku', 'k'], 0, T),
  ),
  test: ex(
    pick('`Café` nasıl okunur?', ['[kafe] – vurgu sonda', '[tsafe]', '[kaf]'], 0, T),
    pick('`Computer` kelimesindeki c …', ['k', 'ts', 's'], 0, T),
    pick('`Alphabet` kelimesindeki **ph** …', ['f', 'p'], 0, T),
    pick('`Vase` kelimesindeki v …', ['v', 'f'], 0, T),
    match('Eşleştir: kelime – okunuş', [
      ['Quittung', '[kvitung]'],
      ['Station', '[ştatsyon]'],
      ['Handy', '[hendi]'],
      ['Apotheke', '[apoteke]'],
    ]),
    typeIn('Bu okunuşa uyan kelimeyi yaz: [bebi] (bebek)', ['Baby']),
    pick('**th** nasıl okunur?', ['t', 'z', 's'], 0, T),
    pick('`telefonieren` ne demek?', ['telefon etmek', 'telefon', 'telefoncu'], 0, T),
  ),
  summary: [
    '**x** = ks (`Taxi`) · **qu** = kv (`Quittung`) · **ph** = f (`Alphabet`) · **th** = t (`Apotheke`)',
    '**c** = k (`Computer`) · İngilizce kelimelerde **y** = i (`Handy`) · yabancı kelimelerde **v** = v (`Video`)',
    '**-tion** = tsyon (`Station`) · **-ieren** = iirın (`telefonieren`)',
  ],
});

// Systematische Leseregeln früh und verteilt: Die Grundregeln kommen direkt nach den ersten Wörtern
// (dann können sie an vertrauten Wörtern geübt werden), die schwierigeren Regeln am Ende von Başlangıç.
/** Okuma kuralları (1): Vokallänge, Wortendungen, harte Endlaute – direkt nach „İlk kelimeler“. */
export const CH_OKU1: ChapterDef = {
  id: 'b-oku1',
  title: 'Okuma kuralları (1)',
  description: 'Uzun ve kısa sesliler, kelime sonları ve sonda sertleşen harfler – her örnek 🔊 ile dinlenebilir.',
  topics: [{ id: 'b5-1', title: 'Doğru okumak', lessons: [uzun, son, sert] }],
};

/** Okuma kuralları (2): weitere Buchstabengruppen, Betonung, Fremdwörter – am Ende von Başlangıç. */
export const CH5: ChapterDef = {
  id: 'b5',
  title: 'Okuma kuralları (2)',
  description: 'Yeni harf grupları, vurgu ve yabancı kelimeler – her örnek 🔊 ile dinlenebilir.',
  topics: [{ id: 'b5-2', title: 'Daha fazla kural', lessons: [grup, vurgu, yabanci] }],
};
