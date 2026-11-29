// A2 – Bölüm 1: Geçmişi anlatmak (Perfekt mit haben/sein, Partizip, war/hatte)
import type { ChapterDef } from '../../types';
import { adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const perfektHaben = lesson({
  id: 'a2-perfekt-haben',
  title: 'Perfekt: haben + fiil',
  goal: 'Geçmişte yaptığın şeyleri anlatmayı öğreneceksin: `Ich habe gearbeitet.` = Çalıştım.',
  intro: [
    'Şimdiye kadar hep “şimdi”yi anlattın: `Ich arbeite.` Ama “Dün çalıştım.” nasıl denir?',
    'Bu derste Almancada konuşurken en çok kullanılan geçmiş zamanı öğreneceksin.',
  ],
  words: [
    other('gemacht', 'gemacht', 'yaptı (machen)', { ok: 'gemaht' }),
    other('gearbeitet', 'gearbeitet', 'çalıştı (arbeiten)', { ok: 'gearbaytıt' }),
    other('gekauft', 'gekauft', 'satın aldı (kaufen)', { ok: 'gekauft' }),
    other('gekocht', 'gekocht', 'yemek yaptı (kochen)', { ok: 'gekoht' }),
    other('gelernt', 'gelernt', 'öğrendi (lernen)', { ok: 'gelernt' }),
    adv('vorgestern', 'vorgestern', 'evvelsi gün', { ok: 'foorgestırn' }),
    phrase('letzte-woche', 'letzte Woche', 'geçen hafta', { ok: 'letste vohe' }),
  ],
  known: ['gespielt', 'gehört', 'geputzt', 'gefragt', 'gesagt'],
  reuse: ['haben', 'gestern', 'machen', 'kaufen', 'arbeiten', 'lernen', 'kochen'],
  skills: [{ id: 'perfekt-haben', title: 'Perfekt: haben + geçmiş hâli', type: 'grammar' }],
  explain: [
    {
      title: 'Geçmiş zaman nedir?',
      text: [
        'Geçmişte olmuş, bitmiş şeyleri anlatırken **geçmiş zaman** kullanırız. Türkçede fiilin sonuna **-dı / -di** ekleriz: çalış**tı**m, yap**tı**m.',
        'Almancada konuşurken en çok **Perfekt** kullanılır. Perfekt iki parçadır: **haben** + fiilin **geçmiş hâli**.',
      ],
      pairs: [
        { tr: 'Bugün çalışıyorum.', de: 'Heute {arbeite} ich.' },
        { tr: 'Dün çalıştım.', de: 'Gestern {habe} ich {gearbeitet}.' },
      ],
    },
    {
      title: '`haben` 2. yerde, geçmiş hâli en sonda',
      text: ['Tıpkı modal fiillerde olduğu gibi: 2. yerde `haben`, en sonda ikinci fiil.'],
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['1', '2 (haben)', 'ortada', 'en sonda'],
        rows: [
          ['Ich', 'habe', 'gestern', 'gearbeitet.'],
          ['Du', 'hast', 'Brot', 'gekauft.'],
          ['Wir', 'haben', 'Deutsch', 'gelernt.'],
          ['Gestern', 'hat', 'sie Fisch', 'gekocht.'],
        ],
        deCols: [0, 1, 2, 3],
      },
      tip: '`Ich kann kochen.` → `Ich habe gekocht.` – yapı aynı!',
    },
    {
      title: 'Geçmiş hâli: ge- … -t',
      text: ['Çoğu fiilde kural çok kolay: başa **ge-**, sona **-t**.'],
      table: {
        head: ['şimdi', 'geçmiş hâli'],
        rows: [
          ['machen', 'gemacht'],
          ['kaufen', 'gekauft'],
          ['kochen', 'gekocht'],
          ['lernen', 'gelernt'],
          ['spielen', 'gespielt'],
          ['hören', 'gehört'],
        ],
        deCols: [0, 1],
      },
      tip: '`arbeiten` → `gearbeitet`: kök **t** ile bitince araya **e** girer – tıpkı `du arbeitest` gibi.',
    },
    {
      title: 'Ne zaman?',
      examples: [
        { de: 'Was hast du gestern gemacht?', tr: 'Dün ne yaptın?' },
        { de: 'Vorgestern habe ich gekocht.', tr: 'Evvelsi gün yemek yaptım.' },
        { de: 'Letzte Woche habe ich viel gearbeitet.', tr: 'Geçen hafta çok çalıştım.' },
      ],
      tip: '`Was hast du gestern gemacht?` – bu soruyu çok duyacaksın!',
    },
  ],
  practice: ex(
    gap('Ich ___ gestern gearbeitet.', ['habe', 'hat', 'haben'], 0, 'Dün çalıştım.'),
    gap('Er hat Brot ___.', ['gekauft', 'kauft', 'kaufen'], 0, 'O ekmek aldı.'),
    gap('Wir ___ Deutsch gelernt.', ['haben', 'habt', 'hat'], 0, 'Almanca öğrendik.'),
    gap('Was hast du gestern ___?', ['gemacht', 'machst', 'machen'], 0, 'Dün ne yaptın?'),
    meaning('Ich habe gekocht.', ['Yemek yaptım.', 'Yemek yapıyorum.', 'Yemek yapmak istiyorum.'], 0),
    meaning('Letzte Woche habe ich viel gearbeitet.', ['Geçen hafta çok çalıştım.', 'Bu hafta çok çalışıyorum.', 'Geçen hafta hiç çalışmadım.'], 0),
    pick('`kaufen` fiilinin geçmiş hâli hangisi?', ['gekauft', 'kaufen', 'gekocht'], 0),
    pick('`spielen` fiilinin geçmiş hâli hangisi?', ['gespielt', 'spielt', 'gesagt'], 0),
    compare(['Ich habe gestern gearbeitet.', 'Ich habe gearbeitet gestern.'], 0, { why: 'Geçmiş hâli en sonda: `Ich habe gestern gearbeitet.`' }),
    translate('Dün ne yaptın?', ['Was hast du gestern gemacht?', 'Was machst du gestern?', 'Was hast du gestern machen?'], 0),
    match('Eşleştir.', [
      ['machen', { de: 'gemacht' }],
      ['kaufen', { de: 'gekauft' }],
      ['lernen', { de: 'gelernt' }],
      ['arbeiten', { de: 'gearbeitet' }],
    ]),
    order('Ich habe gestern Fisch gekocht.', 'Dün balık pişirdim.'),
    err('Wir haben Deutsch gelernen.', 3, 'gelernt', 'Almanca öğrendik.', 'Geçmiş hâli: ge- … -t → `gelernt`.'),
    read({ title: 'Ayşe’nin dünü', text: ['Gestern hat Ayşe viel gemacht.', 'Am Morgen hat sie gearbeitet.', 'Am Nachmittag hat sie Brot und Obst gekauft.', 'Am Abend hat sie Fisch gekocht.'] }, [
      { q: 'Ayşe sabah ne yaptı?', opts: ['Çalıştı', 'Alışveriş yaptı', 'Yemek yaptı'], a: 0 },
      { q: 'Ayşe öğleden sonra ne aldı?', opts: ['Ekmek ve meyve', 'Balık', 'Süt ve çay'], a: 0 },
      { q: 'Ayşe akşam ne pişirdi?', opts: ['Balık', 'Et', 'Pilav'], a: 0 },
    ]),
    typeIn('`machen` fiilinin geçmiş hâlini yaz.', ['gemacht'], { de: 'Was hast du ___?', tr: 'Ne yaptın?' }),
  ),
  review: ex(
    tf('Ich habe gearbeitet.', true, { tr: 'Çalıştım.' }),
    gap('Vorgestern ___ wir gekocht.', ['haben', 'hat', 'habe'], 0, 'Evvelsi gün yemek yaptık.'),
  ),
  test: ex(
    gap('Du ___ viel gelernt.', ['hast', 'hat', 'habe'], 0, 'Çok öğrendin.'),
    translate('Ekmek aldım.', ['Ich habe Brot gekauft.', 'Ich habe gekauft Brot.', 'Ich kaufe Brot.'], 0),
    meaning('Was hast du gestern gemacht?', ['Dün ne yaptın?', 'Bugün ne yapıyorsun?', 'Yarın ne yapıyorsun?'], 0),
    pick('`lernen` fiilinin geçmiş hâli hangisi?', ['gelernt', 'lernt', 'gekocht'], 0),
    compare(['Sie hat gestern gekocht.', 'Sie hat gestern kocht.'], 0),
    typeIn('`kaufen` fiilinin geçmiş hâlini yaz.', ['gekauft'], { de: 'Ich habe Obst ___.', tr: 'Meyve aldım.' }),
  ),
  summary: [
    'Geçmiş: **haben** (2. yer) + **geçmiş hâli** (en sonda): `Ich habe gearbeitet.`',
    'Kural: **ge- … -t**: `machen` → `gemacht`, `kaufen` → `gekauft`, `arbeiten` → `gearbeitet`',
    '`gestern`, `vorgestern`, `letzte Woche` · `Was hast du gestern gemacht?`',
  ],
});

// ---------------------------------------------------------------------------
const partizip = lesson({
  id: 'a2-partizip',
  title: 'Partizip: gemacht, gegessen',
  goal: 'Düzensiz fiillerin geçmiş hâllerini ve `ge-` almayan fiilleri öğreneceksin.',
  intro: [
    'Geçen derste kolay kuralı öğrendin: `gemacht`, `gekauft`.',
    'Ama en sık kullanılan fiillerin bazıları farklıdır: `gegessen`, `getrunken`… Bu derste onları öğreneceksin.',
  ],
  words: [
    other('gegessen', 'gegessen', 'yedi (essen)', { ok: 'gegesın' }),
    other('getrunken', 'getrunken', 'içti (trinken)', { ok: 'getrunkın' }),
    other('geschlafen', 'geschlafen', 'uyudu (schlafen)', { ok: 'geşlaafın' }),
    other('gelesen', 'gelesen', 'okudu (lesen)', { ok: 'geleezın' }),
    other('geschrieben', 'geschrieben', 'yazdı (schreiben)', { ok: 'geşriibın' }),
    other('gesprochen', 'gesprochen', 'konuştu (sprechen)', { ok: 'geşprohın' }),
    other('genommen', 'genommen', 'aldı (nehmen)', { ok: 'genomın' }),
    other('geholfen', 'geholfen', 'yardım etti (helfen)', { ok: 'geholfın' }),
    adv('schon', 'schon', 'zaten / çoktan', { ok: 'şoon' }),
    phrase('noch-nicht', 'noch nicht', 'henüz … değil / daha …', { ok: 'noh niht' }),
  ],
  known: ['verstanden'],
  reuse: ['gemacht', 'gekauft', 'essen', 'trinken'],
  skills: [{ id: 'partizip', title: 'Geçmiş hâli: düzenli ve düzensiz fiiller', type: 'grammar' }],
  explain: [
    {
      title: 'İkinci tür: ge- … -en',
      text: [
        'Bazı fiillerin geçmiş hâli **-en** ile biter. Bazen ortadaki harf de değişir.',
        'Bunları kelime gibi ezberlemek gerekir. Ama korkma: en önemlileri bu kadar.',
      ],
      table: {
        head: ['şimdi', 'geçmiş hâli', 'Türkçe'],
        rows: [
          ['essen', 'gegessen', 'yedi'],
          ['trinken', 'getrunken', 'içti'],
          ['schlafen', 'geschlafen', 'uyudu'],
          ['lesen', 'gelesen', 'okudu'],
          ['schreiben', 'geschrieben', 'yazdı'],
          ['sprechen', 'gesprochen', 'konuştu'],
          ['nehmen', 'genommen', 'aldı'],
          ['helfen', 'geholfen', 'yardım etti'],
        ],
        deCols: [0, 1],
      },
      tip: 'Değişen harflere bak: `trinken` → `getrunken` (i → u), `sprechen` → `gesprochen` (e → o), `schreiben` → `geschrieben` (ei → ie).',
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Ich habe Brot gegessen.', tr: 'Ekmek yedim.' },
        { de: 'Hast du Tee getrunken?', tr: 'Çay içtin mi?' },
        { de: 'Er hat gut geschlafen.', tr: 'O iyi uyudu.' },
        { de: 'Wir haben Türkisch gesprochen.', tr: 'Türkçe konuştuk.' },
        { de: 'Sie hat mir geholfen.', tr: 'O bana yardım etti.' },
      ],
    },
    {
      title: 'ge- almayan fiiller',
      text: ['**be-** ve **ver-** ile başlayan fiillerde ve `wiederholen` fiilinde **ge-** eklenmez.'],
      table: {
        head: ['şimdi', 'geçmiş hâli'],
        rows: [
          ['besuchen', 'besucht'],
          ['bezahlen', 'bezahlt'],
          ['verstehen', 'verstanden'],
          ['wiederholen', 'wiederholt'],
        ],
        deCols: [0, 1],
      },
      examples: [
        { de: 'Ich habe meine Mutter besucht.', tr: 'Annemi ziyaret ettim.' },
        { de: 'Hast du das verstanden?', tr: 'Bunu anladın mı?' },
      ],
      warn: '“gebesucht” diye bir kelime yok! Doğrusu: `besucht`.',
    },
    {
      title: '`schon` ve `noch nicht`',
      examples: [
        { de: 'Hast du schon gegessen?', tr: 'Yemek yedin mi? (çoktan)' },
        { de: 'Ja, ich habe schon gegessen.', tr: 'Evet, yedim bile.' },
        { de: 'Nein, noch nicht.', tr: 'Hayır, daha yemedim.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich habe Brot ___.', ['gegessen', 'getrunken', 'geschlafen'], 0, 'Ekmek yedim.'),
    gap('Hast du Tee ___?', ['getrunken', 'gegessen', 'gelesen'], 0, 'Çay içtin mi?'),
    gap('Er hat gut ___.', ['geschlafen', 'geschrieben', 'genommen'], 0, 'O iyi uyudu.'),
    gap('Wir haben Türkisch ___.', ['gesprochen', 'gelesen', 'geholfen'], 0, 'Türkçe konuştuk.'),
    pick('`nehmen` fiilinin geçmiş hâli hangisi?', ['genommen', 'gekauft', 'geholfen'], 0),
    pick('`schreiben` fiilinin geçmiş hâli hangisi?', ['geschrieben', 'geschlafen', 'gesprochen'], 0),
    meaning('Sie hat mir geholfen.', ['O bana yardım etti.', 'O bana yardım ediyor.', 'Ben ona yardım ettim.'], 0),
    meaning('Hast du das verstanden?', ['Bunu anladın mı?', 'Bunu anlıyor musun?', 'Bunu okudun mu?'], 0),
    match('Eşleştir.', [
      ['essen', { de: 'gegessen' }],
      ['trinken', { de: 'getrunken' }],
      ['lesen', { de: 'gelesen' }],
      ['helfen', { de: 'geholfen' }],
    ]),
    err('Ich habe meine Oma gebesucht.', 4, 'besucht', 'Büyükannemi ziyaret ettim.', '`be-` ile başlayan fiillerde `ge-` yok: `besucht`.'),
    order('Hast du schon gegessen?', 'Yemek yedin mi?'),
    read(
      {
        dialog: [
          { who: 'Emre', de: 'Hast du schon gegessen?' },
          { who: 'Selin', de: 'Nein, noch nicht. Aber ich habe Tee getrunken.' },
          { who: 'Emre', de: 'Und hast du gut geschlafen?' },
          { who: 'Selin', de: 'Ja, sehr gut.' },
        ],
      },
      [
        { q: 'Selin yemek yedi mi?', opts: ['Hayır, daha yemedi', 'Evet, yedi'], a: 0 },
        { q: 'Selin ne içti?', opts: ['Çay', 'Kahve', 'Su'], a: 0 },
        { q: 'Selin nasıl uyudu?', opts: ['Çok iyi', 'Kötü', 'Hiç uyumadı'], a: 0 },
      ],
    ),
    typeIn('`essen` fiilinin geçmiş hâlini yaz.', ['gegessen'], { de: 'Ich habe Fisch ___.', tr: 'Balık yedim.' }),
  ),
  review: ex(
    tf('Ich habe ein Buch gelesen.', true, { tr: 'Bir kitap okudum.' }),
    gap('Er hat einen Brief ___.', ['geschrieben', 'gegessen', 'getrunken'], 0, 'O bir mektup yazdı.'),
  ),
  test: ex(
    pick('`sprechen` fiilinin geçmiş hâli hangisi?', ['gesprochen', 'gesagt', 'gelesen'], 0),
    translate('Su içtim.', ['Ich habe Wasser getrunken.', 'Ich habe Wasser gegessen.', 'Ich habe getrunken Wasser.'], 0),
    gap('Hast du schon ___? – Nein, noch nicht.', ['gegessen', 'essen', 'isst'], 0, 'Yemek yedin mi? – Hayır, daha yemedim.'),
    meaning('Ich habe das nicht verstanden.', ['Bunu anlamadım.', 'Bunu anlıyorum.', 'Bunu okumadım.'], 0),
    compare(['Sie hat den Bus genommen.', 'Sie hat den Bus nehmen.'], 0),
    typeIn('`trinken` fiilinin geçmiş hâlini yaz.', ['getrunken'], { de: 'Wir haben Kaffee ___.', tr: 'Kahve içtik.' }),
  ),
  summary: [
    '**ge- … -en**: `gegessen`, `getrunken`, `geschlafen`, `gelesen`, `geschrieben`, `gesprochen`, `genommen`, `geholfen`',
    '`be-`, `ver-` ve `wiederholen`: **ge- yok**: `besucht`, `bezahlt`, `verstanden`, `wiederholt`',
    '`Hast du schon gegessen?` – `Nein, noch nicht.`',
  ],
});

// ---------------------------------------------------------------------------
const perfektSein = lesson({
  id: 'a2-perfekt-sein',
  title: 'Perfekt: sein + fiil',
  goal: 'Gitmek, gelmek gibi hareket fiillerinde geçmişi `sein` ile anlatmayı öğreneceksin: `Ich bin gegangen.`',
  intro: ['Eve gittim, Türkiye’ye uçtuk, dün geldi… Bu cümlelerde Almanca `haben` değil, `sein` kullanır.', 'Bu derste hangi fiillerin `sein` aldığını öğreneceksin.'],
  words: [
    other('gegangen', 'gegangen', 'gitti (gehen)', { ok: 'gegangın' }),
    other('gekommen', 'gekommen', 'geldi (kommen)', { ok: 'gekomın' }),
    other('gefahren', 'gefahren', '(araçla) gitti (fahren)', { ok: 'gefaarın' }),
    other('geblieben', 'geblieben', 'kaldı (bleiben)', { ok: 'gebliibın' }),
    verb('fliegen', 'fliegen', 'uçmak / uçakla gitmek', { ok: 'fliigın', forms: ['fliege', 'fliegt'] }),
    other('geflogen', 'geflogen', 'uçtu (fliegen)', { ok: 'gefloogın' }),
    noun('flugzeug', 'das', 'Flugzeug', 'uçak', { ok: 'fluuktsoyk', em: '✈️', pl: 'Flugzeuge', cat: 'tasit' }),
    phrase('was-ist-passiert', 'Was ist passiert?', 'Ne oldu?', { ok: 'vas ist pasiirt' }),
  ],
  known: ['passieren'],
  reuse: ['sein', 'gehen', 'kommen', 'fahren', 'bleiben'],
  skills: [{ id: 'perfekt-sein', title: 'Perfekt: sein + geçmiş hâli', type: 'grammar' }],
  explain: [
    {
      title: 'Bazı fiiller `sein` alır',
      text: [
        'Çoğu fiil geçmişte `haben` alır. Ama **bir yerden bir yere hareket** bildiren fiiller `sein` alır: gitmek, gelmek, araçla gitmek, uçmak.',
      ],
      pairs: [
        { tr: 'Gittim.', de: 'Ich {bin} {gegangen}.' },
        { tr: 'Geldin.', de: 'Du {bist} {gekommen}.' },
        { tr: 'O Berlin’e gitti.', de: 'Er {ist} nach Berlin {gefahren}.' },
      ],
      tip: 'Kolay soru: Biri bir yerden bir yere gidiyor mu? Evet → `sein`.',
    },
    {
      title: '`sein` ile geçmiş',
      table: {
        head: ['kim?', 'sein', 'geçmiş hâli'],
        rows: [
          ['ich', 'bin', 'gegangen'],
          ['du', 'bist', 'gegangen'],
          ['er / sie', 'ist', 'gegangen'],
          ['wir', 'sind', 'gegangen'],
          ['ihr', 'seid', 'gegangen'],
          ['sie / Sie', 'sind', 'gegangen'],
        ],
        deCols: [0, 1, 2],
      },
    },
    {
      title: '`bleiben` ve `passieren`',
      text: ['İki fiil daha `sein` alır, ama hareket bildirmez: `bleiben` (kalmak) ve `passieren` (olmak, başına gelmek).'],
      examples: [
        { de: 'Ich bin zu Hause geblieben.', tr: 'Evde kaldım.' },
        { de: 'Was ist passiert?', tr: 'Ne oldu?' },
      ],
    },
    {
      title: 'Yolculuk',
      examples: [
        { de: 'Wir sind mit dem Flugzeug in die Türkei geflogen.', tr: 'Uçakla Türkiye’ye gittik.' },
        { de: 'Sie ist mit dem Bus gefahren.', tr: 'O otobüsle gitti.' },
        { de: 'Wann bist du nach Hause gekommen?', tr: 'Eve ne zaman geldin?' },
      ],
    },
  ],
  practice: ex(
    gap('Ich ___ nach Hause gegangen.', ['bin', 'habe', 'ist'], 0, 'Eve gittim.'),
    gap('Er ___ gestern gekommen.', ['ist', 'hat', 'bin'], 0, 'O dün geldi.'),
    gap('Wir ___ mit dem Zug gefahren.', ['sind', 'haben', 'seid'], 0, 'Trenle gittik.'),
    gap('Hast du gegessen? – Ja, ich ___ gegessen.', ['habe', 'bin', 'ist'], 0, 'Yemek yedin mi? – Evet, yedim.'),
    pick('Hangi fiil geçmişte `sein` alır?', ['gehen', 'essen', 'kaufen'], 0),
    pick('Hangi fiil geçmişte `haben` alır?', ['trinken', 'kommen', 'fliegen'], 0),
    meaning('Was ist passiert?', ['Ne oldu?', 'Ne yaptın?', 'Ne istiyorsun?'], 0),
    meaning('Ich bin zu Hause geblieben.', ['Evde kaldım.', 'Eve gittim.', 'Evdeyim.'], 0),
    compare(['Sie ist nach Berlin gefahren.', 'Sie hat nach Berlin gefahren.'], 0, { why: 'Hareket: `sein` → `Sie ist gefahren.`' }),
    translate('Uçakla Türkiye’ye gittik.', ['Wir sind mit dem Flugzeug in die Türkei geflogen.', 'Wir haben mit dem Flugzeug in die Türkei geflogen.', 'Wir sind mit dem Flugzeug in die Türkei fliegen.'], 0),
    order('Wann bist du nach Hause gekommen?', 'Eve ne zaman geldin?'),
    err('Ich habe nach Hause gegangen.', 1, 'bin', 'Eve gittim.', 'Hareket bildiren fiillerde `sein`: `Ich bin gegangen.`'),
    read(
      {
        title: 'Tatil',
        text: ['Im Sommer ist Familie Kaya in die Türkei geflogen.', 'Sie sind drei Wochen in Antalya geblieben.', 'Sie haben viel Fisch gegessen.', 'Dann sind sie mit dem Bus nach Izmir gefahren.'],
      },
      [
        { q: 'Kaya ailesi Türkiye’ye neyle gitti?', opts: ['Uçakla', 'Otobüsle', 'Arabayla'], a: 0 },
        { q: 'Antalya’da kaç hafta kaldılar?', opts: ['Üç hafta', 'İki hafta', 'Bir hafta'], a: 0 },
        { q: 'Sonra nereye gittiler?', opts: ['İzmir’e', 'Ankara’ya', 'İstanbul’a'], a: 0 },
      ],
    ),
    typeIn('Boşluğa bin, ist veya sind yaz.', ['ist'], { de: 'Sie ___ mit dem Bus gefahren.', tr: 'O otobüsle gitti.' }),
  ),
  review: ex(
    tf('Wir sind geflogen.', true, { tr: 'Uçakla gittik.' }),
    gap('Seid ihr zu Fuß ___?', ['gegangen', 'gehen', 'geht'], 0, 'Yürüyerek mi gittiniz?'),
  ),
  test: ex(
    gap('Du ___ spät gekommen.', ['bist', 'hast', 'ist'], 0, 'Geç geldin.'),
    translate('Evde kaldık.', ['Wir sind zu Hause geblieben.', 'Wir haben zu Hause geblieben.', 'Wir sind zu Hause bleiben.'], 0),
    compare(['Ich bin gegangen.', 'Ich habe gegangen.'], 0),
    meaning('Wann ist der Zug gekommen?', ['Tren ne zaman geldi?', 'Tren ne zaman geliyor?', 'Tren nerede?'], 0),
    pick('`fliegen` fiilinin geçmiş hâli hangisi?', ['geflogen', 'gefahren', 'gegangen'], 0),
    typeIn('`kommen` fiilinin geçmiş hâlini yaz.', ['gekommen'], { de: 'Er ist um acht Uhr ___.', tr: 'O saat sekizde geldi.' }),
  ),
  summary: [
    'Hareket: **sein** + geçmiş hâli: `Ich bin gegangen.`, `Er ist gekommen.`, `Wir sind gefahren.`',
    '`bleiben` ve `passieren` da `sein` alır: `Ich bin geblieben.`, `Was ist passiert?`',
    'Diğer fiiller **haben** alır: `Ich habe gegessen.`',
  ],
});

// ---------------------------------------------------------------------------
const warHatte = lesson({
  id: 'a2-war-hatte',
  title: 'war ve hatte',
  goal: 'Geçmişte “…-dı / idi” ve “vardı” demeyi öğreneceksin: `Ich war krank.`, `Ich hatte Zeit.`',
  intro: ['Hastaydım, yorgundum, vaktim yoktu… Bunları çok sık söyleriz.', 'Bu derste `sein` ve `haben` fiillerinin kısa geçmiş şekillerini öğreneceksin.'],
  words: [
    other('war', 'war', '…-dı / idi (sein, geçmiş)', { ok: 'vaar', forms: ['warst', 'waren', 'wart'] }),
    other('hatte', 'hatte', 'vardı (haben, geçmiş)', { ok: 'hate', forms: ['hattest', 'hatten', 'hattet'] }),
    adv('frueher', 'früher', 'eskiden', { ok: 'früüır' }),
    phrase('letztes-jahr', 'letztes Jahr', 'geçen yıl', { ok: 'letstıs yaar' }),
    phrase('beim-arzt', 'beim Arzt', 'doktorda', { ok: 'baym artst' }),
  ],
  reuse: ['sein', 'haben', 'krank', 'zeit', 'gestern'],
  skills: [{ id: 'war-hatte', title: 'war ve hatte', type: 'grammar' }],
  explain: [
    {
      title: '`sein` ve `haben` için kısa yol',
      text: ['`sein` ve `haben` fiillerinde geçmiş için genelde Perfekt değil, daha kısa bir şekil kullanılır: **war** ve **hatte**.'],
      pairs: [
        { tr: 'Hastaydım.', de: 'Ich {war} krank.' },
        { tr: 'Vaktim vardı.', de: 'Ich {hatte} Zeit.' },
      ],
    },
    {
      title: 'Çekim',
      table: {
        head: ['kim?', 'sein → war', 'haben → hatte'],
        rows: [
          ['ich', 'war', 'hatte'],
          ['du', 'warst', 'hattest'],
          ['er / sie', 'war', 'hatte'],
          ['wir', 'waren', 'hatten'],
          ['ihr', 'wart', 'hattet'],
          ['sie / Sie', 'waren', 'hatten'],
        ],
        deCols: [0, 1, 2],
      },
      tip: '`ich war` = `er war`, `ich hatte` = `er hatte` – yine aynı!',
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Wo warst du gestern?', tr: 'Dün neredeydin?' },
        { de: 'Ich war beim Arzt.', tr: 'Doktordaydım.' },
        { de: 'Wir hatten keine Zeit.', tr: 'Vaktimiz yoktu.' },
        { de: 'Früher war ich Verkäuferin.', tr: 'Eskiden satıcıydım.' },
        { de: 'Letztes Jahr hatten wir Urlaub in der Türkei.', tr: 'Geçen yıl Türkiye’de tatil yaptık.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich ___ gestern krank.', ['war', 'warst', 'waren'], 0, 'Dün hastaydım.'),
    gap('Wo ___ du gestern?', ['warst', 'war', 'wart'], 0, 'Dün neredeydin?'),
    gap('Wir ___ keine Zeit.', ['hatten', 'hatte', 'hattest'], 0, 'Vaktimiz yoktu.'),
    gap('Er ___ Fieber.', ['hatte', 'hattest', 'hatten'], 0, 'Onun ateşi vardı.'),
    meaning('Ich war beim Arzt.', ['Doktordaydım.', 'Doktora gidiyorum.', 'Doktorum yok.'], 0),
    meaning('Früher hatte ich ein Auto.', ['Eskiden bir arabam vardı.', 'Şimdi bir arabam var.', 'Bir araba istiyorum.'], 0),
    situation('Dün neden işe gelmediğini anlatıyorsun: hastaydın.', ['Ich war gestern krank.', 'Ich bin gestern krank.', 'Ich hatte gestern krank.'], 0),
    compare(['Letztes Jahr waren wir in Berlin.', 'Letztes Jahr hatten wir in Berlin.'], 0),
    translate('Geçen yıl tatil yaptık.', ['Letztes Jahr hatten wir Urlaub.', 'Letztes Jahr waren wir Urlaub.', 'Letztes Jahr haben wir Urlaub.'], 0),
    match('Eşleştir.', [
      ['Ich war müde.', 'Yorgundum.'],
      ['Ich hatte Hunger.', 'Açtım.'],
      ['Wir waren zu Hause.', 'Evdeydik.'],
      ['Er hatte keine Zeit.', 'Onun vakti yoktu.'],
    ]),
    order('Wo warst du gestern Abend?', 'Dün akşam neredeydin?'),
    err('Wir war gestern im Park.', 1, 'waren', 'Dün parktaydık.', '`wir` ile `waren` kullanılır.'),
    read(
      {
        dialog: [
          { who: 'Leyla', de: 'Wo warst du gestern? Du warst nicht im Kurs.' },
          { who: 'Fatma', de: 'Ich war krank. Ich hatte Fieber und Kopfschmerzen.' },
          { who: 'Leyla', de: 'Warst du beim Arzt?' },
          { who: 'Fatma', de: 'Ja. Und heute bin ich gesund.' },
        ],
      },
      [
        { q: 'Fatma dün neden kursta değildi?', opts: ['Hastaydı', 'Çalışıyordu', 'Tatildeydi'], a: 0 },
        { q: 'Fatma’nın nesi vardı?', opts: ['Ateşi ve baş ağrısı', 'Diş ağrısı', 'Öksürüğü'], a: 0 },
        { q: 'Fatma bugün nasıl?', opts: ['Sağlıklı', 'Hâlâ hasta', 'Çok yorgun'], a: 0 },
      ],
    ),
    typeIn('Boşluğa war, warst veya waren yaz.', ['waren'], { de: 'Wir ___ gestern müde.', tr: 'Dün yorgunduk.' }),
  ),
  review: ex(
    tf('Ich hatte Hunger.', true, { tr: 'Açtım.' }),
    gap('Früher ___ sie Lehrerin.', ['war', 'hatte', 'ist'], 0, 'O eskiden öğretmendi.'),
  ),
  test: ex(
    gap('___ ihr gestern zu Hause?', ['Wart', 'Waren', 'War'], 0, 'Dün evde miydiniz?'),
    translate('Vaktim yoktu.', ['Ich hatte keine Zeit.', 'Ich war keine Zeit.', 'Ich habe keine Zeit.'], 0),
    meaning('Wo warst du letzte Woche?', ['Geçen hafta neredeydin?', 'Bu hafta neredesin?', 'Şimdi neredesin?'], 0),
    pick('`haben` fiilinin geçmişi (ich) hangisi?', ['hatte', 'war', 'habe'], 0),
    situation('Dün neden gelmediğini soruyorlar. Doktordaydın.', ['Ich war beim Arzt.', 'Ich hatte beim Arzt.', 'Ich bin beim Arzt.'], 0),
    typeIn('Boşluğa hatte veya hatten yaz.', ['hatten'], { de: 'Wir ___ Hunger.', tr: 'Açtık.' }),
  ),
  summary: [
    '`sein` → **war**: `ich war`, `du warst`, `er / sie war`, `wir waren`',
    '`haben` → **hatte**: `ich hatte`, `du hattest`, `er / sie hatte`, `wir hatten`',
    '`Wo warst du gestern?` – `Ich war beim Arzt.` · `früher` = eskiden · `letztes Jahr` = geçen yıl',
  ],
});

export const A2_CH1: ChapterDef = {
  id: 'a2-1',
  title: 'Geçmişi anlatmak',
  description: 'Dün ne yaptın? Perfekt ile geçmişi anlatmak, war ve hatte.',
  topics: [{ id: 'a2-1-1', title: 'Perfekt', lessons: [perfektHaben, partizip, perfektSein, warHatte] }],
};
