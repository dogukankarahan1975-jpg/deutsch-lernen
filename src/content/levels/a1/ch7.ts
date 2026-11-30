// A1 – Bölüm 7: Günlük hayat (Tagesablauf, gern/mögen, Freizeit, Verb an Position 2)
import type { ChapterDef } from '../../types';
import { adv, compare, err, ex, fix, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const tagesablauf = lesson({
  id: 'a1-tagesablauf',
  title: 'Bir günüm',
  goal: 'Günün bölümlerini ve günlük işlerini Almanca anlatmayı öğreneceksin.',
  intro: [
    'Sabah kahvaltı, öğlen yemek, akşam ev işleri… Her günün bir düzeni var.',
    'Bu derste günün bölümlerini ve günlük işlerini anlatmayı öğreneceksin.',
  ],
  words: [
    noun('der-morgen', 'der', 'Morgen', 'sabah', { ok: 'morgın', em: '🌄', pl: 'Morgen', note: '`am Morgen` = sabahleyin. Küçük harfle `morgen` = yarın.' }),
    noun('mittag', 'der', 'Mittag', 'öğle', { ok: 'mitaak', em: '🕛', pl: 'Mittage' }),
    noun('abend', 'der', 'Abend', 'akşam', { ok: 'aabınt', em: '🌇', pl: 'Abende' }),
    noun('nacht', 'die', 'Nacht', 'gece', { ok: 'naht', em: '🌃', pl: 'Nächte' }),
    verb('fruehstuecken', 'frühstücken', 'kahvaltı yapmak', { ok: 'früüştükın', em: '🥣', forms: ['frühstücke', 'frühstückst', 'frühstückt'] }),
    verb('duschen', 'duschen', 'duş almak', { ok: 'duşın', em: '🚿', forms: ['dusche', 'duschst', 'duscht'] }),
    verb('putzen', 'putzen', 'temizlemek', { ok: 'putsın', em: '🧹', forms: ['putze', 'putzt'] }),
    phrase('nach-hause', 'nach Hause', 'eve (doğru)', { ok: 'naah hauze' }),
    adv('zuerst', 'zuerst', 'önce / ilk önce', { ok: 'tsuuerst' }),
    adv('dann', 'dann', 'sonra / ardından', { ok: 'dan' }),
    other('von-bis', 'von … bis', '…den …e kadar', { ok: 'fon … bis' }),
  ],
  known: ['schlafe', 'schläfst', 'schläft'],
  reuse: ['kochen', 'arbeiten', 'zu-hause', 'um', 'am'],
  gen: { article: true },
  skills: [{ id: 'tagesablauf', title: 'Günlük işleri anlatmak', type: 'communication' }],
  explain: [
    {
      title: 'Günün bölümleri',
      text: ['Günün bölümlerinin önüne `am` gelir – sadece gece farklıdır.'],
      table: {
        head: ['Türkçe', 'Almanca', 'Ne zaman?'],
        rows: [
          ['sabah', 'der Morgen', 'am Morgen'],
          ['öğle', 'der Mittag', 'am Mittag'],
          ['öğleden sonra', 'der Nachmittag', 'am Nachmittag'],
          ['akşam', 'der Abend', 'am Abend'],
          ['gece', 'die Nacht', 'in der Nacht'],
        ],
        deCols: [1, 2],
      },
      warn: 'Gece için `am` değil, `in der Nacht` denir.',
      tip: '`Guten Morgen`, `Guten Abend`, `Gute Nacht` – bu kelimeleri selamlaşmadan zaten tanıyorsun!',
    },
    {
      title: 'Günlük işler',
      text: ['Bu fiiller `arbeiten` gibi düzenli çekilir:'],
      table: {
        head: ['kim?', 'frühstücken', 'duschen'],
        rows: [
          ['ich', 'frühstücke', 'dusche'],
          ['du', 'frühstückst', 'duschst'],
          ['er / sie', 'frühstückt', 'duscht'],
        ],
        deCols: [0, 1, 2],
      },
      examples: [
        { de: 'Ich frühstücke um sieben Uhr.', tr: 'Saat yedide kahvaltı yapıyorum.' },
        { de: 'Ich dusche am Morgen.', tr: 'Sabahleyin duş alıyorum.' },
        { de: 'Ich putze die Wohnung.', tr: 'Evi temizliyorum.' },
        { de: 'Ich koche am Abend.', tr: 'Akşam yemek yapıyorum.' },
        { de: 'Ich schlafe um elf Uhr.', tr: 'Saat on birde uyuyorum.' },
      ],
      tip: '`schlafen` (uyumak) biraz farklı: `ich schlafe`, ama `du schläfst`, `er / sie schläft` (**a → ä**).',
    },
    {
      title: '`zu Hause` mı, `nach Hause` mı?',
      text: ['`zu Hause` = **evde** (bir yerde olmak). `nach Hause` = **eve** (eve gitmek, eve gelmek).'],
      examples: [
        { de: 'Ich bin zu Hause.', tr: 'Evdeyim.' },
        { de: 'Ich gehe nach Hause.', tr: 'Eve gidiyorum.' },
        { de: 'Ich komme um fünf Uhr nach Hause.', tr: 'Saat beşte eve geliyorum.' },
      ],
    },
    {
      title: '`von … bis`',
      text: ['Bir şeyin ne zaman başlayıp bittiğini söylemek için: `von` = …den, `bis` = …e kadar.'],
      examples: [
        { de: 'Ich arbeite von acht bis vier Uhr.', tr: 'Saat sekizden dörde kadar çalışıyorum.' },
        { de: 'Ich arbeite von Montag bis Freitag.', tr: 'Pazartesiden cumaya kadar çalışıyorum.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich koche ___ Abend.', ['am', 'um', 'im'], 0, 'Akşam yemek yapıyorum.'),
    meaning('Ich dusche am Morgen.', ['Sabahleyin duş alıyorum.', 'Akşam duş alıyorum.', 'Sabahleyin kahvaltı yapıyorum.'], 0),
    situation('Komşun soruyor: “Wo bist du?” Evdesin.', ['Ich bin zu Hause.', 'Ich bin nach Hause.', 'Ich gehe zu Hause.'], 0),
    gap('Ich gehe jetzt ___ Hause.', ['nach', 'zu', 'am'], 0, 'Şimdi eve gidiyorum.'),
    gap('Ich arbeite ___ acht bis vier Uhr.', ['von', 'um', 'am'], 0, 'Saat sekizden dörde kadar çalışıyorum.'),
    match('Eşleştir.', [
      ['am Morgen', 'sabahleyin'],
      ['am Mittag', 'öğlen'],
      ['am Abend', 'akşam'],
      ['in der Nacht', 'gece'],
    ]),
    order('Ich frühstücke um sieben Uhr.', 'Saat yedide kahvaltı yapıyorum.'),
    err('Ich gehe um fünf Uhr zu Hause.', 5, 'nach', 'Saat beşte eve gidiyorum.', 'Eve gitmek için `nach Hause` kullanılır.'),
    read(
      {
        title: 'Fatma’nın günü',
        text: ['Fatma frühstückt um sieben Uhr.', 'Sie arbeitet von acht bis zwölf Uhr.', 'Sie kocht am Mittag.', 'Sie putzt am Nachmittag die Wohnung.', 'Sie schläft um elf Uhr.'],
      },
      [
        { q: 'Fatma saat kaçta kahvaltı yapıyor?', opts: ['7:00', '8:00', '12:00'], a: 0 },
        { q: 'Fatma öğlen ne yapıyor?', opts: ['Yemek yapıyor', 'Evi temizliyor', 'Uyuyor'], a: 0 },
        { q: 'Fatma evi ne zaman temizliyor?', opts: ['Öğleden sonra', 'Sabahleyin', 'Gece'], a: 0 },
      ],
    ),
    typeIn('Almanca yaz: akşam', ['Abend', 'der Abend'], { tr: 'akşam' }),
  ),
  review: ex(
    tf('Ich dusche am Abend.', false, { tr: 'Sabahleyin duş alıyorum.' }),
    gap('Ich komme um sechs Uhr nach ___.', ['Hause', 'Zimmer', 'Küche'], 0, 'Saat altıda eve geliyorum.'),
  ),
  test: ex(
    pick('`der Abend` ne demek?', ['akşam', 'sabah', 'gece'], 0, { lang: 'tr' }),
    gap('Ich frühstücke am ___.', ['Morgen', 'Nacht', 'Uhr'], 0, 'Sabahleyin kahvaltı yapıyorum.'),
    translate('Eve gidiyorum.', ['Ich gehe nach Hause.', 'Ich gehe zu Hause.', 'Ich bin nach Hause.'], 0),
    meaning('Ich arbeite von Montag bis Freitag.', ['Pazartesiden cumaya kadar çalışıyorum.', 'Pazartesi ve cuma çalışıyorum.', 'Pazartesiden cumaya kadar çalışmıyorum.'], 0),
    compare(['Sie schläft in der Nacht.', 'Sie schläft am Nacht.'], 0, { why: 'Gece için `in der Nacht` denir.' }),
    typeIn('Almanca yaz: duş almak', ['duschen'], { tr: 'duş almak' }),
  ),
  summary: [
    '`am Morgen`, `am Mittag`, `am Nachmittag`, `am Abend` – ama: `in der Nacht`',
    '`frühstücken`, `duschen`, `putzen`, `kochen`, `arbeiten`, `schlafen` (`du schläfst`)',
    '`zu Hause` = evde, `nach Hause` = eve',
    '`von acht bis vier Uhr` = sekizden dörde kadar',
  ],
});

// ---------------------------------------------------------------------------
const gern = lesson({
  id: 'a1-gern',
  title: 'gern: sevdiğim şeyler',
  goal: 'Neyi sevip neyi sevmediğini söylemeyi öğreneceksin: `gern`, `nicht gern`, `mögen`.',
  intro: ['Çay mı, kahve mi? Yemek yapmayı sever misin?', 'Bu derste sevdiğin ve sevmediğin şeyleri anlatmayı öğreneceksin.'],
  words: [
    verb('moegen', 'mögen', 'sevmek / hoşlanmak', { ok: 'möögın', em: '❤️', forms: ['mag', 'magst', 'mögt'] }),
    adv('lieber', 'lieber', 'daha çok (tercih)', { ok: 'liibır' }),
    noun('musik', 'die', 'Musik', 'müzik', { ok: 'muziik', em: '🎵' }),
    noun('obst', 'das', 'Obst', 'meyve', { ok: 'oopst', em: '🍇' }),
    noun('schokolade', 'die', 'Schokolade', 'çikolata', { ok: 'şokolaade', em: '🍫', pl: 'Schokoladen' }),
    noun('eis', 'das', 'Eis', 'dondurma', { ok: 'ays', em: '🍦' }),
    adv('immer', 'immer', 'her zaman / hep', { ok: 'imır' }),
    adv('manchmal', 'manchmal', 'bazen', { ok: 'manhmaal' }),
  ],
  reuse: ['gern', 'kochen', 'tee', 'kaffee', 'fisch'],
  gen: { article: true },
  skills: [{ id: 'gern', title: 'Sevdiğini söylemek (gern, mögen)', type: 'grammar' }],
  explain: [
    {
      title: 'Sevdiğin şeyler: `gern`',
      text: [
        'Türkçede “… yapmayı severim” deriz. Almancada fiilden sonra `gern` eklenir: **fiil + gern**.',
        '`Ich koche gern.` = Yemek yapmayı severim. (Kelime kelime: Ben yemek yaparım, seve seve.)',
      ],
      pairs: [
        { tr: 'Yemek yapmayı severim.', de: 'Ich koche {gern}.' },
        { tr: 'Çay içmeyi severim.', de: 'Ich trinke {gern} Tee.' },
        { tr: 'Almanca öğrenmeyi severim.', de: 'Ich lerne {gern} Deutsch.' },
      ],
    },
    {
      title: 'Sevmediğin şeyler: `nicht gern`',
      text: ['Sevmediğin bir şey için `nicht gern` kullan.'],
      examples: [
        { de: 'Ich koche nicht gern.', tr: 'Yemek yapmayı sevmem.' },
        { de: 'Ich putze nicht gern.', tr: 'Temizlik yapmayı sevmem.' },
        { de: 'Er trinkt nicht gern Kaffee.', tr: 'O kahve içmeyi sevmez.' },
      ],
      tip: 'Soru: `Was machst du gern?` = Ne yapmayı seversin?',
    },
    {
      title: '`mögen`: bir şeyi sevmek',
      text: ['Bir **şeyi** sevdiğini söylemek için `mögen` kullanılır: `Ich mag Tee.` = Çayı severim.'],
      table: {
        head: ['kim?', 'mögen'],
        rows: [
          ['ich', 'mag'],
          ['du', 'magst'],
          ['er / sie', 'mag'],
          ['wir', 'mögen'],
          ['ihr', 'mögt'],
          ['sie / Sie', 'mögen'],
        ],
        deCols: [0, 1],
      },
      examples: [
        { de: 'Ich mag Musik.', tr: 'Müziği severim.' },
        { de: 'Magst du Schokolade?', tr: 'Çikolata sever misin?' },
        { de: 'Ich mag keinen Fisch.', tr: 'Balık sevmem.' },
      ],
      warn: '`ich mag` ve `er / sie mag` aynıdır – sonunda **t yok** (tıpkı `möchte` gibi).',
    },
    {
      title: '`gern` mi, `mögen` mi?',
      text: ['Kısa kural: **fiil varsa → gern**, **sadece isim varsa → mögen**.'],
      examples: [
        { de: 'Ich trinke gern Tee.', tr: 'Çay içmeyi severim.' },
        { de: 'Ich mag Tee.', tr: 'Çayı severim.' },
      ],
      tip: '`lieber` = daha çok: `Ich trinke gern Tee, aber lieber Kaffee.` = Çay içmeyi severim ama kahveyi daha çok severim.',
    },
  ],
  practice: ex(
    gap('Ich koche ___.', ['gern', 'kein', 'sehr'], 0, 'Yemek yapmayı severim.'),
    gap('Ich ___ Musik.', ['mag', 'mögen', 'magst'], 0, 'Müziği severim.'),
    gap('___ du Schokolade?', ['Magst', 'Mag', 'Mögt'], 0, 'Çikolata sever misin?'),
    gap('Er ___ Obst.', ['mag', 'magst', 'mögen'], 0, 'O meyve sever.'),
    gap('Ich ___ Eis.', ['mag', 'gern', 'lieber'], 0, 'Dondurma severim.'),
    meaning('Ich putze nicht gern.', ['Temizlik yapmayı sevmem.', 'Temizlik yapmayı severim.', 'Bugün temizlik yapmıyorum.'], 0),
    meaning('Was machst du gern?', ['Ne yapmayı seversin?', 'Ne yapıyorsun?', 'Ne istersin?'], 0),
    situation('Kahveyi sevdiğini söyle.', ['Ich mag Kaffee.', 'Ich mögen Kaffee.', 'Ich magst Kaffee.'], 0),
    situation('Yemek yapmayı sevmediğini söyle.', ['Ich koche nicht gern.', 'Ich koche gern.', 'Ich koche kein gern.'], 0),
    compare(['Ich trinke gern Tee.', 'Ich gern trinke Tee.'], 0, { why: '`gern` fiilden sonra gelir.' }),
    read(
      {
        dialog: [
          { who: 'Emre', de: 'Was machst du gern?' },
          { who: 'Selin', de: 'Ich koche gern. Und du?' },
          { who: 'Emre', de: 'Ich koche nicht gern. Ich lerne gern Deutsch.' },
          { who: 'Selin', de: 'Magst du Tee?' },
          { who: 'Emre', de: 'Ja, aber ich trinke lieber Kaffee.' },
        ],
      },
      [
        { q: 'Selin ne yapmayı seviyor?', opts: ['Yemek yapmayı', 'Almanca öğrenmeyi', 'Temizlik yapmayı'], a: 0 },
        { q: 'Emre yemek yapmayı seviyor mu?', opts: ['Hayır', 'Evet'], a: 0 },
        { q: 'Emre neyi daha çok seviyor?', opts: ['Kahveyi', 'Çayı', 'Suyu'], a: 0 },
      ],
    ),
    order('Ich trinke gern Tee.', 'Çay içmeyi severim.'),
    order('Magst du Schokolade?', 'Çikolata sever misin?'),
    err('Ich mögen Obst.', 1, 'mag', 'Meyve severim.', '`ich` ile `mag` kullanılır.'),
    typeIn('Boşluğa doğru kelimeyi yaz.', ['gern'], { de: 'Ich lerne ___ Deutsch.', tr: 'Almanca öğrenmeyi severim.' }),
  ),
  review: ex(
    tf('Ich mag Eis.', true, { tr: 'Dondurma severim.' }),
    meaning('Ich trinke lieber Tee.', ['Çayı daha çok severim.', 'Çay içmeyi sevmem.', 'Şimdi çay içiyorum.'], 0),
  ),
  test: ex(
    gap('Wir ___ Musik.', ['mögen', 'mag', 'magst'], 0, 'Müziği severiz.'),
    translate('Yemek yapmayı severim.', ['Ich koche gern.', 'Ich mag koche.', 'Ich gern koche.'], 0),
    meaning('Ich mag keinen Fisch.', ['Balık sevmem.', 'Balık severim.', 'Balık istemiyorum.'], 0),
    situation('Arkadaşına çikolata sevip sevmediğini sor.', ['Magst du Schokolade?', 'Mag du Schokolade?', 'Möchte du Schokolade?'], 0),
    compare(['Er mag Obst.', 'Er mögen Obst.'], 0),
    typeIn('Almanca yaz: meyve', ['Obst', 'das Obst'], { tr: 'meyve' }),
  ),
  summary: [
    '**fiil + gern**: `Ich koche gern.` = Yemek yapmayı severim.',
    '`nicht gern`: `Ich putze nicht gern.` = Temizlik yapmayı sevmem.',
    '`mögen` + isim: `Ich mag Tee.` – `ich mag`, `du magst`, `er / sie mag`',
    '`lieber` = daha çok',
  ],
});

// ---------------------------------------------------------------------------
const freizeit = lesson({
  id: 'a1-freizeit',
  title: 'Boş zaman',
  goal: 'Boş zamanında ne yaptığını ve hobilerini anlatmayı öğreneceksin.',
  intro: ['Boş zamanında ne yaparsın? Yürüyüş, kitap, müzik, bahçe…', 'Bu derste hobilerini ve boş zaman etkinliklerini anlatmayı öğreneceksin.'],
  words: [
    noun('freizeit', 'die', 'Freizeit', 'boş zaman', { ok: 'fraytsayt' }),
    noun('hobby', 'das', 'Hobby', 'hobi', { ok: 'hobi', pl: 'Hobbys' }),
    noun('sport', 'der', 'Sport', 'spor', { ok: 'şport', em: '🏃' }),
    verb('lesen', 'lesen', 'okumak', { ok: 'leezın', em: '📰', forms: ['lese', 'liest'] }),
    verb('hoeren', 'hören', 'dinlemek / duymak', { ok: 'höörın', em: '🎧', forms: ['höre', 'hörst', 'hört'] }),
    verb('schwimmen', 'schwimmen', 'yüzmek', { ok: 'şvimın', em: '🏊', forms: ['schwimme', 'schwimmst', 'schwimmt'] }),
    phrase('spazieren-gehen', 'spazieren gehen', 'yürüyüşe çıkmak', { ok: 'şpatsiirın geen', em: '🌳' }),
    noun('garten', 'der', 'Garten', 'bahçe', { ok: 'gartın', em: '🌻', pl: 'Gärten' }),
    noun('fussball', 'der', 'Fußball', 'futbol', { ok: 'fuusbal', em: '🥅' }),
    adv('oft', 'oft', 'sık sık', { ok: 'oft' }),
    adv('nie', 'nie', 'hiçbir zaman', { ok: 'nii' }),
  ],
  reuse: ['gern', 'musik', 'spielen', 'machen'],
  skills: [{ id: 'freizeit', title: 'Boş zaman ve hobiler', type: 'vocab' }],
  explain: [
    {
      title: 'Boş zaman',
      text: ['`die Freizeit` = boş zaman. `das Hobby` = hobi.'],
      examples: [
        { de: 'Was machst du in der Freizeit?', tr: 'Boş zamanında ne yapıyorsun?' },
        { de: 'Was ist dein Hobby?', tr: 'Hobin ne?' },
        { de: 'Mein Hobby ist Musik.', tr: 'Hobim müzik.' },
      ],
    },
    {
      title: 'Boş zamanında ne yapıyorsun?',
      examples: [
        { de: 'Ich lese gern.', tr: 'Okumayı severim.' },
        { de: 'Ich höre gern Musik.', tr: 'Müzik dinlemeyi severim.' },
        { de: 'Ich gehe gern spazieren.', tr: 'Yürüyüşe çıkmayı severim.' },
        { de: 'Ich arbeite gern im Garten.', tr: 'Bahçede çalışmayı severim.' },
        { de: 'Ich mache Sport.', tr: 'Spor yapıyorum.' },
        { de: 'Mein Sohn spielt Fußball.', tr: 'Oğlum futbol oynuyor.' },
      ],
      tip: '`spazieren gehen`: `gehen` çekimlenir, `spazieren` sonda kalır: `Ich gehe spazieren.`',
    },
    {
      title: '`lesen`: e → ie',
      text: ['`lesen` (okumak) fiilinde `du` ve `er / sie` ile **e → ie** olur:'],
      pairs: [
        { tr: 'ben okurum', de: 'ich {lese}' },
        { tr: 'sen okursun', de: 'du {liest}' },
        { tr: 'o okur', de: 'er / sie {liest}' },
      ],
      tip: '`essen` (`du isst`), `schlafen` (`du schläfst`), `lesen` (`du liest`) – bu fiiller `du` ve `er / sie` ile değişir.',
    },
  ],
  practice: ex(
    gap('Ich ___ gern Musik.', ['höre', 'lese', 'schwimme'], 0, 'Müzik dinlemeyi severim.'),
    gap('Sie ___ gern.', ['liest', 'lese', 'lesen'], 0, 'O okumayı sever.'),
    gap('Ich gehe gern ___.', ['spazieren', 'Sport', 'Garten'], 0, 'Yürüyüşe çıkmayı severim.'),
    gap('Ich arbeite gern im ___.', ['Garten', 'Sport', 'Hobby'], 0, 'Bahçede çalışmayı severim.'),
    gap('Mein Sohn spielt ___.', ['Fußball', 'Musik', 'Freizeit'], 0, 'Oğlum futbol oynuyor.'),
    meaning('Was machst du in der Freizeit?', ['Boş zamanında ne yapıyorsun?', 'Bugün ne yapıyorsun?', 'Vaktin var mı?'], 0),
    meaning('Ich mache Sport.', ['Spor yapıyorum.', 'Futbol oynuyorum.', 'Yüzüyorum.'], 0),
    pick('`schwimmen` ne demek?', ['yüzmek', 'yürümek', 'okumak'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['lesen', 'okumak'],
      ['hören', 'dinlemek'],
      ['schwimmen', 'yüzmek'],
      ['spazieren gehen', 'yürüyüşe çıkmak'],
    ]),
    situation('Biri hobini soruyor. Hobin müzik.', ['Mein Hobby ist Musik.', 'Meine Hobby ist Musik.', 'Mein Hobby sind Musik.'], 0),
    read(
      {
        title: 'Hasan',
        text: ['Hasan ist sechzig Jahre alt.', 'Er arbeitet in der Freizeit gern im Garten.', 'Er liest gern und er geht am Abend spazieren.', 'Er schwimmt nicht gern.'],
      },
      [
        { q: 'Hasan boş zamanında nerede çalışmayı seviyor?', opts: ['Bahçede', 'Mutfakta', 'Evde'], a: 0 },
        { q: 'Hasan akşam ne yapıyor?', opts: ['Yürüyüşe çıkıyor', 'Yüzüyor', 'Futbol oynuyor'], a: 0 },
        { q: 'Hasan yüzmeyi seviyor mu?', opts: ['Hayır', 'Evet'], a: 0 },
      ],
    ),
    order('Ich gehe gern spazieren.', 'Yürüyüşe çıkmayı severim.'),
    err('Er lese gern.', 1, 'liest', 'O okumayı sever.', '`er / sie` ile `liest` kullanılır (e → ie).'),
    typeIn('Almanca yaz: bahçe', ['Garten', 'der Garten'], { tr: 'bahçe' }),
  ),
  review: ex(
    tf('Ich höre gern Musik.', true, { tr: 'Müzik dinlemeyi severim.' }),
    gap('Du ___ gern.', ['liest', 'lese', 'lesen'], 0, 'Sen okumayı seversin.'),
  ),
  test: ex(
    pick('`die Freizeit` ne demek?', ['boş zaman', 'iş', 'hafta sonu'], 0, { lang: 'tr' }),
    translate('Yüzmeyi severim.', ['Ich schwimme gern.', 'Ich gern schwimme.', 'Ich mag schwimme.'], 0),
    gap('Er ___ am Sonntag spazieren.', ['geht', 'gehen', 'gehst'], 0, 'O pazar günü yürüyüşe çıkıyor.'),
    meaning('Mein Hobby ist Fußball.', ['Hobim futbol.', 'Oğlum futbol oynuyor.', 'Futbol sevmem.'], 0),
    compare(['Ich gehe gern spazieren.', 'Ich spazieren gern gehe.'], 0),
    typeIn('Almanca yaz: okumak', ['lesen'], { tr: 'okumak' }),
  ),
  summary: [
    '`die Freizeit` = boş zaman, `das Hobby` = hobi',
    '`lesen`, `Musik hören`, `schwimmen`, `spazieren gehen`, `Sport machen`, `Fußball spielen`',
    '`lesen`: `ich lese`, `du liest`, `er / sie liest`',
    '`Was machst du in der Freizeit?` – `Ich gehe gern spazieren.`',
  ],
});

// ---------------------------------------------------------------------------
// Wird nach den Modalverben (Satzklammer) gelernt – siehe Kapitel a1-11 und die Erwerbsreihenfolge (ZISA, Pienemann).
export const satzbau = lesson({
  id: 'a1-satzbau',
  title: 'Fiil ikinci sırada',
  goal: 'Almanca cümlede fiilin yerini öğreneceksin: `Heute arbeite ich.`',
  intro: [
    'Bu derste Almancanın en önemli kurallarından birini öğreneceksin: fiil hep **ikinci** yerdedir.',
    'Merak etme: çok örnekle, adım adım ilerleyeceğiz.',
  ],
  words: [
  ],
  reuse: ['heute', 'morgen', 'am', 'fruehstuecken', 'zuerst', 'dann', 'immer', 'oft', 'manchmal', 'nie'],
  skills: [{ id: 'satzbau-v2', title: 'Fiil ikinci sırada', type: 'grammar' }],
  explain: [
    {
      title: 'Fiil hep 2. yerde',
      text: [
        'Türkçede fiil genelde **sondadır**: Ben bugün çalışıyorum.',
        'Almancada fiil **2. yerdedir**. 1. yerde bir kelime ya da bir kelime grubu olabilir.',
      ],
      table: {
        layout: 'slots',
        hl: [1],
        head: ['1', '2 (fiil)', 'devamı'],
        rows: [
          ['Ich', 'arbeite', 'heute.'],
          ['Heute', 'arbeite', 'ich.'],
          ['Am Montag', 'lerne', 'ich Deutsch.'],
          ['Um sieben Uhr', 'frühstücke', 'ich.'],
        ],
        deCols: [0, 1, 2],
      },
      tip: '`Am Montag`, `Um sieben Uhr` gibi gruplar **tek bir yer** sayılır.',
    },
    {
      title: 'Zaman başta ise',
      text: ['Cümle zamanla başlarsa, `ich`, `du`, `er`, `sie` **fiilden sonra** gelir.'],
      pairs: [
        { tr: 'Bugün çalışıyorum.', de: 'Heute {arbeite ich}.' },
        { tr: 'Akşam yemek yapıyorum.', de: 'Am Abend {koche ich}.' },
        { tr: 'Pazar günü annem geliyor.', de: 'Am Sonntag {kommt meine Mutter}.' },
      ],
      warn: '`Heute ich arbeite.` **yanlış**! Doğrusu: `Heute arbeite ich.`',
    },
    {
      title: 'Önce …, sonra …: `zuerst`, `dann`',
      text: ['Sırayla anlatmak için `zuerst` (önce) ve `dann` (sonra) kullan. Onlardan sonra da hemen fiil gelir!'],
      examples: [
        { de: 'Zuerst dusche ich.', tr: 'Önce duş alıyorum.' },
        { de: 'Dann frühstücke ich.', tr: 'Sonra kahvaltı yapıyorum.' },
        { de: 'Dann arbeite ich.', tr: 'Sonra çalışıyorum.' },
      ],
    },
    {
      title: 'Ne sıklıkla?',
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['her zaman', 'immer'],
          ['sık sık', 'oft'],
          ['bazen', 'manchmal'],
          ['hiçbir zaman', 'nie'],
        ],
        deCols: [1],
      },
      examples: [
        { de: 'Ich trinke immer Tee.', tr: 'Her zaman çay içerim.' },
        { de: 'Ich koche oft.', tr: 'Sık sık yemek yaparım.' },
        { de: 'Manchmal gehe ich spazieren.', tr: 'Bazen yürüyüşe çıkarım.' },
        { de: 'Ich trinke nie Kaffee.', tr: 'Hiç kahve içmem.' },
      ],
      tip: '`nie` = hiçbir zaman, `nicht` = değil.',
    },
  ],
  practice: ex(
    compare(['Heute arbeite ich.', 'Heute ich arbeite.'], 0, { why: 'Fiil 2. yerde: `Heute arbeite ich.`' }),
    compare(['Am Abend koche ich.', 'Am Abend ich koche.'], 0),
    gap('Am Montag ___ ich Deutsch.', ['lerne', 'lernst', 'lernen'], 0, 'Pazartesi günü Almanca öğreniyorum.'),
    translate('Bugün geliyorum.', ['Heute komme ich.', 'Heute ich komme.', 'Ich heute komme.'], 0),
    translate('Akşam yemek yapıyorum.', ['Am Abend koche ich.', 'Am Abend ich koche.', 'Ich am Abend koche.'], 0),
    fix('Morgen ich besuche meine Mutter.', ['Morgen besuche ich meine Mutter.', 'Morgen besuche meine Mutter ich.', 'Morgen ich meine Mutter besuche.'], 0),
    order('Heute arbeite ich nicht.', 'Bugün çalışmıyorum.'),
    order('Am Sonntag besuche ich meine Mutter.', 'Pazar günü annemi ziyaret ediyorum.'),
    order('Zuerst dusche ich, dann frühstücke ich.', 'Önce duş alıyorum, sonra kahvaltı yapıyorum.'),
    gap('___ dusche ich, dann frühstücke ich.', ['Zuerst', 'Nie', 'Oft'], 0, 'Önce duş alıyorum, sonra kahvaltı yapıyorum.'),
    meaning('Ich trinke nie Kaffee.', ['Hiç kahve içmem.', 'Her zaman kahve içerim.', 'Bazen kahve içerim.'], 0),
    match('Eşleştir.', [
      ['immer', 'her zaman'],
      ['oft', 'sık sık'],
      ['manchmal', 'bazen'],
      ['nie', 'hiçbir zaman'],
    ]),
    gap('Ich trinke ___ Tee. Ich mag Tee nicht.', ['nie', 'immer', 'oft'], 0, 'Hiç çay içmem. Çayı sevmem.'),
    read(
      {
        title: 'Ayşe’nin pazartesi günü',
        text: ['Am Montag frühstückt Ayşe um sieben Uhr.', 'Dann arbeitet sie von acht bis zwölf Uhr.', 'Am Nachmittag lernt sie Deutsch.', 'Am Abend kocht sie und dann liest sie.'],
      },
      [
        { q: 'Ayşe kahvaltıdan sonra ne yapıyor?', opts: ['Çalışıyor', 'Almanca öğreniyor', 'Yemek yapıyor'], a: 0 },
        { q: 'Ayşe öğleden sonra ne yapıyor?', opts: ['Almanca öğreniyor', 'Çalışıyor', 'Okuyor'], a: 0 },
        { q: 'Ayşe akşam yemek yaptıktan sonra ne yapıyor?', opts: ['Okuyor', 'Uyuyor', 'Çalışıyor'], a: 0 },
      ],
    ),
    typeIn('Boşluğa `kochen` fiilini doğru biçimde yaz.', ['koche'], { de: 'Heute ___ ich Fisch.', tr: 'Bugün balık pişiriyorum.' }),
  ),
  review: ex(
    compare(['Manchmal gehe ich spazieren.', 'Manchmal ich gehe spazieren.'], 0),
    tf('Am Sonntag arbeite ich nie.', true, { tr: 'Pazar günleri hiç çalışmam.' }),
  ),
  test: ex(
    translate('Yarın annemi ziyaret ediyorum.', ['Morgen besuche ich meine Mutter.', 'Morgen ich besuche meine Mutter.', 'Morgen besuche meine Mutter ich.'], 0),
    gap('Am Abend ___ er.', ['kocht', 'kochst', 'koche'], 0, 'Akşam o yemek yapıyor.'),
    fix('Um acht Uhr ich frühstücke.', ['Um acht Uhr frühstücke ich.', 'Um acht Uhr frühstücke.', 'Ich um acht Uhr frühstücke.'], 0),
    meaning('Ich koche oft.', ['Sık sık yemek yaparım.', 'Hiç yemek yapmam.', 'Bazen yemek yaparım.'], 0),
    pick('`manchmal` ne demek?', ['bazen', 'her zaman', 'hiçbir zaman'], 0, { lang: 'tr' }),
    order('Dann gehe ich nach Hause.', 'Sonra eve gidiyorum.'),
  ),
  summary: [
    'Fiil **2. yerde**: `Ich arbeite heute.` / `Heute arbeite ich.`',
    'Zaman başta → `ich`, `du`, `er` fiilden sonra: `Am Abend koche ich.`',
    '`zuerst` = önce, `dann` = sonra',
    '`immer` – `oft` – `manchmal` – `nie`',
  ],
});

export const A1_CH7: ChapterDef = {
  id: 'a1-7',
  title: 'Günlük hayat',
  description: 'Günüm, sevdiğim şeyler, boş zaman.',
  topics: [{ id: 'a1-7-1', title: 'Günüm', lessons: [tagesablauf, gern, freizeit] }],
};
