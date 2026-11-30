// A1 – Bölüm 11: Modal fiiller (können, müssen, wollen/möchten, dürfen, Satzklammer)
import type { ChapterDef } from '../../types';
import { satzbau } from './ch7';
import { adj, adv, compare, err, ex, fix, gap, match, meaning, noun, order, phrase, pick, pron, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const koennen = lesson({
  id: 'a1-koennen',
  title: 'können – yapabilmek',
  goal: 'Neler yapabildiğini söylemeyi ve kibarca yardım istemeyi öğreneceksin: `Ich kann …`, `Können Sie …?`',
  intro: [
    'Yüzebilir misin? Yemek yapabilir misin? Bana yardım edebilir misiniz?',
    'Bu derste ilk “yardımcı fiili” öğreneceksin: `können`. Ve çok faydalı birkaç soru.',
  ],
  words: [
    verb('koennen', 'können', 'yapabilmek / -ebilmek', { ok: 'könın', forms: ['kann', 'kannst', 'könnt'] }),
    verb('helfen', 'helfen', 'yardım etmek', { ok: 'helfın', forms: ['helfe', 'hilfst', 'hilft'] }),
    verb('schreiben', 'schreiben', 'yazmak', { ok: 'şraybın', em: '🖊️', forms: ['schreibe', 'schreibst', 'schreibt'] }),
    phrase('auto-fahren', 'Auto fahren', 'araba sürmek', { ok: 'auto faarın' }),
    verb('wiederholen', 'wiederholen', 'tekrarlamak', { ok: 'viidırhoolın', forms: ['wiederhole', 'wiederholt'] }),
    adv('leider', 'leider', 'maalesef', { ok: 'laydır' }),
  ],
  reuse: ['schwimmen', 'kochen', 'langsam', 'sprechen'],
  skills: [{ id: 'koennen', title: 'können: yapabilmek', type: 'grammar' }],
  explain: [
    {
      title: 'Yardımcı fiil nedir?',
      text: [
        'Bazı fiiller başka bir fiille birlikte gelir. Türkçede de böyle: yüz**ebilirim**, gel**meliyim**, gitmek **istiyorum**.',
        'Almancada bu yardımcı fiillere **modal fiil** denir. İlki: `können` = -ebilmek, yapabilmek.',
      ],
      pairs: [
        { tr: 'Yüzebilirim.', de: 'Ich {kann} schwimmen.' },
        { tr: 'Yemek yapabilirim.', de: 'Ich {kann} kochen.' },
      ],
    },
    {
      title: 'İkinci fiil en sonda',
      text: ['`können` 2. yerde çekimlenir. Asıl fiil **en sona** gider ve hiç değişmez.'],
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['1', '2 (können)', 'ortada', 'en sonda'],
        rows: [
          ['Ich', 'kann', 'gut', 'kochen.'],
          ['Er', 'kann', 'Auto', 'fahren.'],
          ['Wir', 'können', 'Deutsch', 'sprechen.'],
        ],
        deCols: [0, 1, 2, 3],
      },
      warn: '`Ich kann kochen.` – sondaki `kochen` değişmez! `Ich kann koche.` **yanlış**.',
    },
    {
      title: '`können` çekimi',
      table: {
        head: ['kim?', 'können'],
        rows: [
          ['ich', 'kann'],
          ['du', 'kannst'],
          ['er / sie', 'kann'],
          ['wir', 'können'],
          ['ihr', 'könnt'],
          ['sie / Sie', 'können'],
        ],
        deCols: [0, 1],
      },
      tip: '`ich kann` ve `er / sie kann` aynıdır – tıpkı `ich mag`, `er mag` gibi.',
    },
    {
      title: 'Çok faydalı sorular',
      examples: [
        { de: 'Können Sie mir helfen?', tr: 'Bana yardım edebilir misiniz?' },
        { de: 'Können Sie das bitte wiederholen?', tr: 'Bunu lütfen tekrarlayabilir misiniz?' },
        { de: 'Können Sie bitte langsam sprechen?', tr: 'Lütfen yavaş konuşabilir misiniz?' },
        { de: 'Leider kann ich nicht kommen.', tr: 'Maalesef gelemiyorum.' },
      ],
      tip: 'Soru yaparken `können` başa gelir: `Kannst du …?`, `Können Sie …?`',
    },
  ],
  practice: ex(
    gap('Ich ___ schwimmen.', ['kann', 'kannst', 'können'], 0, 'Yüzebilirim.'),
    gap('___ du kochen?', ['Kannst', 'Kann', 'Könnt'], 0, 'Yemek yapabilir misin?'),
    gap('Er kann gut ___.', ['kochen', 'kocht', 'koche'], 0, 'O iyi yemek yapabilir.'),
    gap('Wir ___ Türkisch sprechen.', ['können', 'kann', 'kannst'], 0, 'Türkçe konuşabiliriz.'),
    meaning('Können Sie mir helfen?', ['Bana yardım edebilir misiniz?', 'Size yardım edebilir miyim?', 'Bana yardım ediyor musunuz?'], 0),
    situation('Doktor çok hızlı konuşuyor. Ne dersin?', ['Können Sie bitte langsam sprechen?', 'Ich spreche nicht langsam.', 'Können Sie kochen?'], 0),
    situation('Söylenen şeyi anlamadın. Bir daha söylemesini rica et.', ['Können Sie das bitte wiederholen?', 'Ich kann das wiederholen.', 'Das gefällt mir.'], 0),
    meaning('Leider kann ich heute nicht kommen.', ['Maalesef bugün gelemiyorum.', 'Bugün gelmek istemiyorum.', 'Bugün gelebilirim.'], 0),
    compare(['Ich kann Auto fahren.', 'Ich kann fahren Auto.'], 0, { why: 'İkinci fiil en sonda: `Ich kann Auto fahren.`' }),
    order('Ich kann gut kochen.', 'İyi yemek yapabilirim.'),
    order('Können Sie mir helfen?', 'Bana yardım edebilir misiniz?'),
    err('Ich kann gut koche.', 3, 'kochen', 'İyi yemek yapabilirim.', 'Sondaki fiil değişmez: `kochen`.'),
    read(
      {
        dialog: [
          { who: 'Selin', de: 'Kannst du Auto fahren?' },
          { who: 'Emre', de: 'Nein, leider nicht. Aber ich kann gut schwimmen.' },
          { who: 'Selin', de: 'Und kannst du kochen?' },
          { who: 'Emre', de: 'Ja, ein bisschen.' },
        ],
      },
      [
        { q: 'Emre araba sürebiliyor mu?', opts: ['Hayır', 'Evet'], a: 0 },
        { q: 'Emre neyi iyi yapabiliyor?', opts: ['Yüzmeyi', 'Araba sürmeyi', 'Yemek yapmayı'], a: 0 },
        { q: 'Emre yemek yapabiliyor mu?', opts: ['Biraz', 'Çok iyi', 'Hiç'], a: 0 },
      ],
    ),
    typeIn('Boşluğa `können` fiilini doğru biçimde yaz.', ['kannst'], { de: 'Du ___ gut schreiben.', tr: 'Sen iyi yazabilirsin.' }),
  ),
  review: ex(
    tf('Ich kann schwimmen.', true, { tr: 'Yüzebilirim.' }),
    gap('Sie ___ ein bisschen Deutsch sprechen.', ['kann', 'kannst', 'könnt'], 0, 'O biraz Almanca konuşabilir.'),
  ),
  test: ex(
    translate('Yemek yapabilirim.', ['Ich kann kochen.', 'Ich kann koche.', 'Ich kochen kann.'], 0),
    gap('Kannst du mir ___?', ['helfen', 'hilfst', 'helfe'], 0, 'Bana yardım edebilir misin?'),
    meaning('Können Sie das bitte wiederholen?', ['Bunu lütfen tekrarlayabilir misiniz?', 'Bunu lütfen yazabilir misiniz?', 'Bunu yapabilir misiniz?'], 0),
    pick('`leider` ne demek?', ['maalesef', 'belki', 'tabii ki'], 0, { lang: 'tr' }),
    compare(['Er kann gut lesen.', 'Er kann gut liest.'], 0),
    typeIn('Almanca yaz: yardım etmek', ['helfen'], { tr: 'yardım etmek' }),
  ),
  summary: [
    '`können` = -ebilmek: `ich kann`, `du kannst`, `er / sie kann`, `wir können`',
    'İkinci fiil **en sonda** ve değişmez: `Ich kann gut kochen.`',
    '`Können Sie mir helfen?` · `Können Sie das bitte wiederholen?` · `Können Sie bitte langsam sprechen?`',
  ],
});

// ---------------------------------------------------------------------------
const muessen = lesson({
  id: 'a1-muessen',
  title: 'müssen – zorunda olmak',
  goal: 'Yapman gereken şeyleri söylemeyi öğreneceksin: `Ich muss …`',
  intro: ['Doktora gitmem lazım, çalışmak zorundayım, beklemeliyiz…', 'Bu derste `müssen` fiilini ve “gerek yok” demeyi öğreneceksin.'],
  words: [
    verb('muessen', 'müssen', 'zorunda olmak / -meli', { ok: 'müsın', forms: ['muss', 'musst', 'müsst'] }),
    verb('bleiben', 'bleiben', 'kalmak', { ok: 'blaybın', forms: ['bleibe', 'bleibst', 'bleibt'] }),
    verb('suchen', 'suchen', 'aramak', { ok: 'zuuhın', em: '🔍', forms: ['suche', 'suchst', 'sucht'] }),
    adj('schnell', 'schnell', 'hızlı / çabuk', { ok: 'şnel' }),
    adj('puenktlich', 'pünktlich', 'dakik / zamanında', { ok: 'pünktlih' }),
  ],
  reuse: ['arbeiten', 'arzt', 'warten', 'zu-hause'],
  skills: [{ id: 'muessen', title: 'müssen: zorunda olmak', type: 'grammar' }],
  explain: [
    {
      title: '`müssen` = zorunda olmak',
      text: ['`müssen` bir şeyi yapmak zorunda olduğunu söyler. Türkçede: gel**meliyim**, gitmem **lazım**, … **zorundayım**.'],
      pairs: [
        { tr: 'Çalışmam lazım.', de: 'Ich {muss} arbeiten.' },
        { tr: 'Doktora gitmeliyim.', de: 'Ich {muss} zum Arzt gehen.' },
        { tr: 'Evde kalmak zorundayım.', de: 'Ich {muss} zu Hause bleiben.' },
      ],
    },
    {
      title: '`müssen` çekimi',
      table: {
        head: ['kim?', 'müssen'],
        rows: [
          ['ich', 'muss'],
          ['du', 'musst'],
          ['er / sie', 'muss'],
          ['wir', 'müssen'],
          ['ihr', 'müsst'],
          ['sie / Sie', 'müssen'],
        ],
        deCols: [0, 1],
      },
      tip: '`ich muss` ve `er / sie muss` aynı. İkinci fiil yine **en sonda**: `Ich muss heute arbeiten.`',
    },
    {
      title: '`nicht müssen` = gerek yok',
      text: ['Dikkat: `nicht müssen` = **zorunda değil**, gerek yok.'],
      examples: [
        { de: 'Du musst nicht kommen.', tr: 'Gelmek zorunda değilsin.' },
        { de: 'Heute muss ich nicht arbeiten.', tr: 'Bugün çalışmak zorunda değilim.' },
      ],
      warn: '`Du musst nicht kommen.` “gelmemelisin” demek değildir! Sadece “gelmen gerekmiyor” demektir.',
    },
    {
      title: 'Günlük hayatta',
      examples: [
        { de: 'Ich muss pünktlich sein.', tr: 'Dakik olmalıyım.' },
        { de: 'Wir müssen schnell gehen.', tr: 'Hızlı gitmeliyiz.' },
        { de: 'Er muss eine Wohnung suchen.', tr: 'O bir ev aramak zorunda.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich ___ heute arbeiten.', ['muss', 'musst', 'müssen'], 0, 'Bugün çalışmam lazım.'),
    gap('Du ___ zum Arzt gehen.', ['musst', 'muss', 'müsst'], 0, 'Doktora gitmelisin.'),
    gap('Wir müssen zu Hause ___.', ['bleiben', 'bleibt', 'bleibe'], 0, 'Evde kalmak zorundayız.'),
    gap('Er muss eine Wohnung ___.', ['suchen', 'sucht', 'suche'], 0, 'O bir ev aramak zorunda.'),
    meaning('Du musst nicht kommen.', ['Gelmek zorunda değilsin.', 'Gelmemelisin.', 'Gelmek istemiyorsun.'], 0, { why: '`nicht müssen` = zorunda değil, gerek yok.' }),
    meaning('Ich muss pünktlich sein.', ['Dakik olmalıyım.', 'Geç kalıyorum.', 'Erken geliyorum.'], 0),
    situation('Hastasın, doktor evde kalmanı söyledi. Arkadaşına ne dersin?', ['Ich muss zu Hause bleiben.', 'Ich muss zu Hause bleibe.', 'Ich bleiben zu Hause muss.'], 0),
    compare(['Ich muss heute lernen.', 'Ich muss heute lerne.'], 0),
    order('Ich muss heute zum Arzt gehen.', 'Bugün doktora gitmem lazım.'),
    order('Heute muss ich nicht arbeiten.', 'Bugün çalışmak zorunda değilim.'),
    err('Er musst heute arbeiten.', 1, 'muss', 'O bugün çalışmak zorunda.', '`er / sie` ile `muss` kullanılır.'),
    read({ text: ['Ayşe ist krank.', 'Sie muss heute zum Arzt gehen.', 'Sie muss zu Hause bleiben und viel schlafen.', 'Am Freitag muss sie nicht arbeiten.'] }, [
      { q: 'Ayşe bugün ne yapmak zorunda?', opts: ['Doktora gitmek', 'Çalışmak', 'Alışveriş yapmak'], a: 0 },
      { q: 'Ayşe evde ne yapmalı?', opts: ['Çok uyumalı', 'Temizlik yapmalı', 'Yemek yapmalı'], a: 0 },
      { q: 'Ayşe cuma günü çalışmak zorunda mı?', opts: ['Hayır', 'Evet'], a: 0 },
    ]),
    typeIn('Boşluğa `müssen` fiilini doğru biçimde yaz.', ['muss'], { de: 'Ich ___ jetzt gehen.', tr: 'Şimdi gitmem lazım.' }),
  ),
  review: ex(
    tf('Wir müssen warten.', true, { tr: 'Beklemek zorundayız.' }),
    gap('Ihr ___ schnell kommen.', ['müsst', 'musst', 'muss'], 0, 'Çabuk gelmelisiniz.'),
  ),
  test: ex(
    translate('Doktora gitmeliyim.', ['Ich muss zum Arzt gehen.', 'Ich muss gehen zum Arzt.', 'Ich gehe zum Arzt muss.'], 0),
    gap('Sie ___ pünktlich sein.', ['müssen', 'musst', 'müsst'], 0, 'Dakik olmalısınız.'),
    meaning('Heute muss ich nicht kochen.', ['Bugün yemek yapmak zorunda değilim.', 'Bugün yemek yapmamalıyım.', 'Bugün yemek yapmalıyım.'], 0),
    pick('`suchen` ne demek?', ['aramak', 'bulmak', 'kalmak'], 0, { lang: 'tr' }),
    compare(['Du musst zu Hause bleiben.', 'Du muss zu Hause bleiben.'], 0),
    typeIn('Almanca yaz: kalmak', ['bleiben'], { tr: 'kalmak' }),
  ),
  summary: [
    '`müssen` = zorunda olmak: `ich muss`, `du musst`, `er / sie muss`, `wir müssen`',
    '`Ich muss heute arbeiten.` – ikinci fiil en sonda',
    '`nicht müssen` = gerek yok: `Du musst nicht kommen.`',
  ],
});

// ---------------------------------------------------------------------------
const wollen = lesson({
  id: 'a1-wollen',
  title: 'wollen ve möchten',
  goal: 'Planlarını ve isteklerini söylemeyi, `wollen` ile kibar `möchten` arasındaki farkı öğreneceksin.',
  intro: ['Yazın Türkiye’ye gitmek, bir Almanca kursuna başlamak… Planlarını anlatmak ister misin?', 'Bu derste `wollen` fiilini öğreneceksin ve onu `möchten` ile karşılaştıracaksın.'],
  words: [
    verb('wollen', 'wollen', 'istemek (plan / karar)', { ok: 'volın', forms: ['will', 'willst', 'wollt'] }),
    noun('urlaub', 'der', 'Urlaub', 'tatil / izin', { ok: 'uurlaup', em: '🏖️', pl: 'Urlaube' }),
    verb('reisen', 'reisen', 'seyahat etmek', { ok: 'rayzın', em: '🧳', forms: ['reise', 'reist'] }),
    noun('kurs', 'der', 'Kurs', 'kurs', { ok: 'kurs', pl: 'Kurse' }),
    noun('fuehrerschein', 'der', 'Führerschein', 'ehliyet', { ok: 'füürırşayn', em: '🪪', pl: 'Führerscheine' }),
  ],
  known: ['Deutschkurs'],
  reuse: ['moechte', 'machen', 'besuchen'],
  skills: [{ id: 'wollen', title: 'wollen ve möchten', type: 'grammar' }],
  explain: [
    {
      title: '`wollen` = istemek',
      text: ['`wollen` güçlü bir istek, bir plan ya da karardır.'],
      pairs: [
        { tr: 'Almanca öğrenmek istiyorum.', de: 'Ich {will} Deutsch lernen.' },
        { tr: 'Tatile çıkmak istiyoruz.', de: 'Wir {wollen} Urlaub machen.' },
      ],
    },
    {
      title: '`wollen` çekimi',
      table: {
        head: ['kim?', 'wollen'],
        rows: [
          ['ich', 'will'],
          ['du', 'willst'],
          ['er / sie', 'will'],
          ['wir', 'wollen'],
          ['ihr', 'wollt'],
          ['sie / Sie', 'wollen'],
        ],
        deCols: [0, 1],
      },
      warn: '`ich will` ve `er / sie will` – sonunda **t yok**.',
    },
    {
      title: '`wollen` mi, `möchten` mi?',
      text: [
        'İkisi de “istemek” demek. `möchten` daha **kibar**: dükkânda, doktorda, tanımadığın insanlarla `möchte` kullan.',
        '`Ich will …` bazen sert duyulur. Kendi planlarını anlatırken kullanabilirsin.',
      ],
      examples: [
        { de: 'Ich möchte einen Kaffee, bitte.', tr: 'Bir kahve rica ediyorum. (kibar)' },
        { de: 'Ich will im Sommer in die Türkei fahren.', tr: 'Yazın Türkiye’ye gitmek istiyorum. (plan)' },
      ],
      tip: 'Dükkânda: `Ich möchte …` – Planların için: `Ich will …`',
    },
    {
      title: 'Planlar',
      examples: [
        { de: 'Ich will einen Deutschkurs machen.', tr: 'Bir Almanca kursuna gitmek istiyorum.' },
        { de: 'Er will den Führerschein machen.', tr: 'O ehliyet almak istiyor.' },
        { de: 'Wir wollen viel reisen.', tr: 'Çok seyahat etmek istiyoruz.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich ___ Deutsch lernen.', ['will', 'willst', 'wollen'], 0, 'Almanca öğrenmek istiyorum.'),
    gap('___ du Urlaub machen?', ['Willst', 'Will', 'Wollt'], 0, 'Tatile çıkmak istiyor musun?'),
    gap('Wir wollen in die Türkei ___.', ['fahren', 'fährt', 'fahre'], 0, 'Türkiye’ye gitmek istiyoruz.'),
    gap('Er ___ den Führerschein machen.', ['will', 'willst', 'wollt'], 0, 'O ehliyet almak istiyor.'),
    situation('Fırındasın. Kibarca iki küçük ekmek istiyorsun.', ['Ich möchte zwei Brötchen, bitte.', 'Ich will zwei Brötchen.', 'Ich wollen zwei Brötchen.'], 0, { why: 'Dükkânda kibar olan `Ich möchte …`.' }),
    meaning('Wir wollen viel reisen.', ['Çok seyahat etmek istiyoruz.', 'Çok seyahat ediyoruz.', 'Seyahat etmek zorundayız.'], 0),
    meaning('Ich will einen Deutschkurs machen.', ['Bir Almanca kursuna gitmek istiyorum.', 'Almanca kursundayım.', 'Almanca öğrenmek zorundayım.'], 0),
    compare(['Ich will im Sommer reisen.', 'Ich willst im Sommer reisen.'], 0),
    order('Wir wollen Urlaub machen.', 'Tatile çıkmak istiyoruz.'),
    order('Im Sommer will ich in die Türkei fahren.', 'Yazın Türkiye’ye gitmek istiyorum.'),
    err('Ich wollen einen Kurs machen.', 1, 'will', 'Bir kursa gitmek istiyorum.', '`ich` ile `will` kullanılır.'),
    read({ text: ['Familie Yılmaz will im Sommer Urlaub machen.', 'Sie wollen in die Türkei fahren.', 'Sie wollen die Oma in Izmir besuchen.', 'Der Sohn will den Führerschein machen.'] }, [
      { q: 'Yılmaz ailesi yazın ne yapmak istiyor?', opts: ['Tatile çıkmak', 'Ev aramak', 'Çalışmak'], a: 0 },
      { q: 'Kimi ziyaret etmek istiyorlar?', opts: ['Büyükanneyi', 'Doktoru', 'Komşuyu'], a: 0 },
      { q: 'Oğul ne yapmak istiyor?', opts: ['Ehliyet almak', 'Almanca kursuna gitmek', 'Futbol oynamak'], a: 0 },
    ]),
    typeIn('Boşluğa `wollen` fiilini doğru biçimde yaz.', ['willst'], { de: 'Was ___ du machen?', tr: 'Ne yapmak istiyorsun?' }),
  ),
  review: ex(
    tf('Ich möchte einen Tee, bitte.', true, { tr: 'Bir çay rica ediyorum.' }),
    gap('Ihr ___ reisen.', ['wollt', 'will', 'willst'], 0, 'Seyahat etmek istiyorsunuz.'),
  ),
  test: ex(
    translate('Almanca öğrenmek istiyorum.', ['Ich will Deutsch lernen.', 'Ich will Deutsch lerne.', 'Ich lernen Deutsch will.'], 0),
    gap('Sie ___ einen Kurs machen.', ['will', 'willst', 'wollt'], 0, 'O bir kursa gitmek istiyor.'),
    situation('Doktorun resepsiyonunda kibarca randevu istiyorsun.', ['Ich möchte einen Termin, bitte.', 'Ich will einen Termin.', 'Ich muss einen Termin.'], 0),
    pick('`der Urlaub` ne demek?', ['tatil / izin', 'iş', 'kurs'], 0, { lang: 'tr' }),
    meaning('Er will nicht reisen.', ['O seyahat etmek istemiyor.', 'O seyahat edemiyor.', 'O seyahat etmek zorunda değil.'], 0),
    typeIn('Almanca yaz: seyahat etmek', ['reisen'], { tr: 'seyahat etmek' }),
  ),
  summary: [
    '`wollen`: `ich will`, `du willst`, `er / sie will`, `wir wollen`',
    '`Ich will Deutsch lernen.` – ikinci fiil en sonda',
    'Kibar istek: `Ich möchte …` · Plan: `Ich will …`',
  ],
});

// ---------------------------------------------------------------------------
const duerfen = lesson({
  id: 'a1-duerfen',
  title: 'dürfen – izinli olmak',
  goal: 'İzin istemeyi ve yasakları anlamayı öğreneceksin: `Darf ich …?`, `Hier darf man nicht …`',
  intro: ['Buraya oturabilir miyim? Burada sigara içmek yasak mı?', 'Bu derste izin ve yasak için `dürfen` fiilini öğreneceksin.'],
  words: [
    verb('duerfen', 'dürfen', 'izinli olmak', { ok: 'dürfın', forms: ['darf', 'darfst', 'dürft'] }),
    pron('man', 'man', 'insan / herkes (genel)', { ok: 'man' }),
    verb('rauchen', 'rauchen', 'sigara içmek', { ok: 'rauhın', em: '🚬', forms: ['rauche', 'rauchst', 'raucht'] }),
    verb('parken', 'parken', 'park etmek', { ok: 'parkın', em: '🅿️', forms: ['parke', 'parkst', 'parkt'] }),
    verb('sitzen', 'sitzen', 'oturmak', { ok: 'zitsın', em: '💺', forms: ['sitze', 'sitzt'] }),
    adj('verboten', 'verboten', 'yasak', { ok: 'ferbootın', em: '🚫' }),
  ],
  reuse: ['natuerlich', 'fragen', 'hier'],
  skills: [{ id: 'duerfen', title: 'dürfen: izin ve yasak', type: 'grammar' }],
  explain: [
    {
      title: '`dürfen` = izinli olmak',
      text: ['`dürfen` izin olduğunu söyler ya da izin ister. Türkçede: … **yapabilir miyim?** (izin isterken)'],
      examples: [
        { de: 'Darf ich hier sitzen?', tr: 'Buraya oturabilir miyim?' },
        { de: 'Darf ich fragen?', tr: 'Sorabilir miyim?' },
        { de: 'Ja, natürlich!', tr: 'Evet, tabii ki!' },
      ],
      tip: 'Günlük konuşmada izin için `Kann ich …?` de denir. `Darf ich …?` daha kibardır.',
    },
    {
      title: '`dürfen` çekimi',
      table: {
        head: ['kim?', 'dürfen'],
        rows: [
          ['ich', 'darf'],
          ['du', 'darfst'],
          ['er / sie', 'darf'],
          ['wir', 'dürfen'],
          ['ihr', 'dürft'],
          ['sie / Sie', 'dürfen'],
        ],
        deCols: [0, 1],
      },
    },
    {
      title: '`nicht dürfen` = yasak',
      text: ['`nicht dürfen` = yapmak **yasak**. `man` = herkes, insanlar (genel kurallar için).'],
      examples: [
        { de: 'Hier darf man nicht rauchen.', tr: 'Burada sigara içmek yasak.' },
        { de: 'Hier darf man nicht parken.', tr: 'Buraya park etmek yasak.' },
        { de: 'Rauchen ist hier verboten.', tr: 'Burada sigara içmek yasak.' },
      ],
      warn: 'Karşılaştır: `Du musst nicht kommen.` = gelmek zorunda değilsin. `Du darfst nicht kommen.` = gelmen yasak!',
    },
  ],
  practice: ex(
    gap('___ ich hier sitzen?', ['Darf', 'Darfst', 'Dürfen'], 0, 'Buraya oturabilir miyim?'),
    gap('Hier ___ man nicht rauchen.', ['darf', 'darfst', 'dürft'], 0, 'Burada sigara içmek yasak.'),
    gap('Du ___ hier nicht parken.', ['darfst', 'darf', 'dürfen'], 0, 'Buraya park edemezsin.'),
    meaning('Hier darf man nicht parken.', ['Buraya park etmek yasak.', 'Buraya park edebilirsin.', 'Burada park yok.'], 0),
    meaning('Darf ich fragen?', ['Sorabilir miyim?', 'Sormak zorunda mıyım?', 'Bir sorum var.'], 0),
    situation('Otobüste boş bir yer var. Yanındaki kişiye ne sorarsın?', ['Darf ich hier sitzen?', 'Muss ich hier sitzen?', 'Ich sitze hier nicht.'], 0),
    pick('🚭 Bu işaret ne demek?', ['Hier darf man nicht rauchen.', 'Hier muss man rauchen.', 'Hier kann man rauchen.'], 0),
    pick('Hangisi “yasak” demek?', ['verboten', 'natürlich', 'frei'], 0),
    order('Hier darf man nicht rauchen.', 'Burada sigara içmek yasak.'),
    err('Ich darfst hier sitzen.', 1, 'darf', 'Burada oturabilirim.', '`ich` ile `darf` kullanılır.'),
    read({ text: ['Im Krankenhaus darf man nicht rauchen.', 'Vor dem Krankenhaus darf man nicht parken.', 'Aber man darf mit dem Bus kommen.', 'Die Haltestelle ist neben dem Krankenhaus.'] }, [
      { q: 'Hastanede sigara içilebilir mi?', opts: ['Hayır, yasak', 'Evet'], a: 0 },
      { q: 'Hastanenin önüne park edilebilir mi?', opts: ['Hayır', 'Evet'], a: 0 },
      { q: 'Durak nerede?', opts: ['Hastanenin yanında', 'Hastanenin arkasında', 'Hastanenin içinde'], a: 0 },
    ]),
    typeIn('Boşluğa `dürfen` fiilini doğru biçimde yaz.', ['darf'], { de: 'Hier ___ man nicht parken.', tr: 'Buraya park etmek yasak.' }),
  ),
  review: ex(
    tf('Rauchen ist hier verboten.', true, { tr: 'Burada sigara içmek yasak.' }),
    gap('Wir ___ hier sitzen.', ['dürfen', 'darf', 'darfst'], 0, 'Buraya oturabiliriz.'),
  ),
  test: ex(
    translate('Buraya oturabilir miyim?', ['Darf ich hier sitzen?', 'Darf ich hier sitze?', 'Darf hier ich sitzen?'], 0),
    gap('Hier ___ man nicht rauchen.', ['darf', 'muss', 'will'], 0, 'Burada sigara içmek yasak.'),
    meaning('Du darfst nicht kommen.', ['Gelmen yasak.', 'Gelmek zorunda değilsin.', 'Gelmek istemiyorsun.'], 0),
    pick('`man` ne demek?', ['insan / herkes (genel)', 'adam', 'ben'], 0, { lang: 'tr' }),
    situation('Bir yere park etmenin serbest olup olmadığını sor.', ['Darf ich hier parken?', 'Muss ich hier parken?', 'Will ich hier parken?'], 0),
    typeIn('Almanca yaz: yasak', ['verboten'], { tr: 'yasak' }),
  ),
  summary: [
    '`dürfen`: `ich darf`, `du darfst`, `er / sie darf`, `wir dürfen`',
    '`Darf ich hier sitzen?` = Buraya oturabilir miyim?',
    '`Hier darf man nicht rauchen.` = Burada sigara içmek yasak. · `verboten` = yasak',
    '`nicht müssen` = gerek yok · `nicht dürfen` = yasak',
  ],
});

// ---------------------------------------------------------------------------
const satzklammer = lesson({
  id: 'a1-satzklammer',
  title: 'İkinci fiil sonda',
  goal: 'Modal fiilli uzun cümleleri doğru kurmayı öğreneceksin: `Ich kann heute nicht kommen.`',
  intro: ['Dört modal fiili öğrendin: `können`, `müssen`, `wollen`, `dürfen`.', 'Bu derste onları uzun cümlelerde, sorularda ve `nicht` ile kullanmayı pekiştireceksin.'],
  words: [
    adv('bald', 'bald', 'yakında', { ok: 'balt' }),
    adv('spaeter', 'später', 'daha sonra', { ok: 'şpeetır' }),
    verb('bringen', 'bringen', 'getirmek', { ok: 'bringın', forms: ['bringe', 'bringst', 'bringt'] }),
  ],
  reuse: ['koennen', 'muessen', 'wollen', 'duerfen', 'bleiben'],
  skills: [{ id: 'satzklammer', title: 'Modal fiil + sondaki fiil', type: 'grammar' }],
  explain: [
    {
      title: 'Cümle köprüsü',
      text: ['Modal fiil **2. yerde**, asıl fiil **en sonda**. Diğer kelimeler ikisinin arasına girer – bir köprü gibi.'],
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['1', '2 (modal)', 'ortada', 'en sonda'],
        rows: [
          ['Ich', 'kann', 'heute nicht', 'kommen.'],
          ['Wir', 'müssen', 'am Montag', 'arbeiten.'],
          ['Heute', 'will', 'ich Fisch', 'kochen.'],
          ['Am Sonntag', 'darf', 'man hier', 'parken.'],
        ],
        deCols: [0, 1, 2, 3],
      },
      tip: 'Zaman başta ise: `Heute will ich …` – modal fiil yine 2. yerde, `ich` ondan sonra.',
    },
    {
      title: '`nicht` nereye?',
      text: ['`nicht` genelde sondaki fiilin **önüne** gelir.'],
      examples: [
        { de: 'Ich kann heute nicht kommen.', tr: 'Bugün gelemem.' },
        { de: 'Er muss morgen nicht arbeiten.', tr: 'O yarın çalışmak zorunda değil.' },
        { de: 'Wir wollen nicht warten.', tr: 'Beklemek istemiyoruz.' },
      ],
    },
    {
      title: 'Sorular',
      text: ['Evet / hayır sorusunda modal fiil **başa** gelir. Asıl fiil yine en sonda.'],
      examples: [
        { de: 'Kannst du Brot bringen?', tr: 'Ekmek getirebilir misin?' },
        { de: 'Willst du später kommen?', tr: 'Daha sonra gelmek ister misin?' },
        { de: 'Wann musst du arbeiten?', tr: 'Ne zaman çalışmak zorundasın?' },
      ],
      tip: 'Soru kelimesiyle: `Wann` + modal fiil + … + fiil: `Wann musst du arbeiten?`',
    },
    {
      title: 'Dört modal fiil bir arada',
      table: {
        head: ['kim?', 'können', 'müssen', 'wollen', 'dürfen'],
        rows: [
          ['ich', 'kann', 'muss', 'will', 'darf'],
          ['du', 'kannst', 'musst', 'willst', 'darfst'],
          ['er / sie', 'kann', 'muss', 'will', 'darf'],
          ['wir', 'können', 'müssen', 'wollen', 'dürfen'],
        ],
        deCols: [0, 1, 2, 3, 4],
      },
      tip: '`können` -ebilmek · `müssen` zorunda olmak · `wollen` istemek · `dürfen` izinli olmak',
    },
  ],
  practice: ex(
    order('Ich kann heute nicht kommen.', 'Bugün gelemem.'),
    order('Wir müssen am Montag arbeiten.', 'Pazartesi günü çalışmak zorundayız.'),
    order('Kannst du Brot bringen?', 'Ekmek getirebilir misin?'),
    compare(['Ich kann heute nicht kommen.', 'Ich kann nicht kommen heute.'], 0),
    compare(['Morgen muss ich arbeiten.', 'Morgen ich muss arbeiten.'], 0),
    fix('Er will heute kocht.', ['Er will heute kochen.', 'Er will kochen heute.', 'Er kocht heute will.'], 0),
    gap('Willst du später ___?', ['kommen', 'kommst', 'komme'], 0, 'Daha sonra gelmek ister misin?'),
    gap('Wann ___ du arbeiten?', ['musst', 'muss', 'müssen'], 0, 'Ne zaman çalışmak zorundasın?'),
    meaning('Er muss morgen nicht arbeiten.', ['O yarın çalışmak zorunda değil.', 'O yarın çalışamaz.', 'O yarın çalışmak istemiyor.'], 0),
    match('Eşleştir.', [
      ['können', '-ebilmek'],
      ['müssen', 'zorunda olmak'],
      ['wollen', 'istemek'],
      ['dürfen', 'izinli olmak'],
    ]),
    translate('Bugün çalışmam lazım.', ['Heute muss ich arbeiten.', 'Heute kann ich arbeiten.', 'Heute darf ich arbeiten.'], 0),
    read(
      {
        dialog: [
          { who: 'Leyla', de: 'Kannst du am Samstag kommen?' },
          { who: 'Ayşe', de: 'Leider nicht. Am Samstag muss ich arbeiten.' },
          { who: 'Leyla', de: 'Und am Sonntag?' },
          { who: 'Ayşe', de: 'Ja, am Sonntag kann ich kommen. Ich will einen Kuchen bringen.' },
          { who: 'Leyla', de: 'Sehr gut!' },
        ],
      },
      [
        { q: 'Ayşe cumartesi neden gelemiyor?', opts: ['Çalışmak zorunda', 'Hasta', 'Gelmek istemiyor'], a: 0 },
        { q: 'Ayşe ne zaman gelebilir?', opts: ['Pazar günü', 'Cumartesi günü', 'Cuma günü'], a: 0 },
        { q: 'Ayşe ne getirmek istiyor?', opts: ['Kek', 'Ekmek', 'Çay'], a: 0 },
      ],
    ),
    typeIn('Boşluğa sondaki fiili yaz: bleiben', ['bleiben'], { de: 'Ich muss heute zu Hause ___.', tr: 'Bugün evde kalmam lazım.' }),
  ),
  review: ex(
    compare(['Kannst du mir helfen?', 'Kannst du mir hilfst?'], 0),
    tf('Wir wollen bald reisen.', true, { tr: 'Yakında seyahat etmek istiyoruz.' }),
  ),
  test: ex(
    translate('Bugün gelemem.', ['Ich kann heute nicht kommen.', 'Ich kann heute nicht komme.', 'Ich heute kann nicht kommen.'], 0),
    fix('Am Montag ich muss arbeiten.', ['Am Montag muss ich arbeiten.', 'Am Montag muss arbeiten ich.', 'Am Montag ich arbeiten muss.'], 0),
    gap('Darf ich hier ___?', ['sitzen', 'sitze', 'sitzt'], 0, 'Buraya oturabilir miyim?'),
    meaning('Ich will später kochen.', ['Daha sonra yemek yapmak istiyorum.', 'Daha sonra yemek yapmalıyım.', 'Şimdi yemek yapıyorum.'], 0),
    pick('`bald` ne demek?', ['yakında', 'geç', 'dün'], 0, { lang: 'tr' }),
    order('Willst du später kommen?', 'Daha sonra gelmek ister misin?'),
  ),
  summary: [
    'Modal fiil **2. yerde**, asıl fiil **en sonda**: `Ich kann heute nicht kommen.`',
    '`nicht` sondaki fiilin önünde: `Er muss morgen nicht arbeiten.`',
    'Soru: `Kannst du Brot bringen?` · `Wann musst du arbeiten?`',
    '`bald` = yakında · `später` = daha sonra · `bringen` = getirmek',
  ],
});

export const A1_CH11: ChapterDef = {
  id: 'a1-11',
  title: 'Modal fiiller ve fiilin yeri',
  description: 'yapabilmek, zorunda olmak, istemek, izinli olmak – ikinci fiil sonda ve fiil hep ikinci sırada.',
  // Erst die Satzklammer (Modalverb + Infinitiv am Ende), dann die Inversion (Heute arbeite ich.) –
  // in dieser Reihenfolge werden die Wortstellungsregeln im Deutschen erworben (ZISA; Pienemann 1984, 1998).
  topics: [{ id: 'a1-11-1', title: 'Modal fiiller ve fiilin yeri', lessons: [koennen, muessen, wollen, duerfen, satzklammer, satzbau] }],
};
