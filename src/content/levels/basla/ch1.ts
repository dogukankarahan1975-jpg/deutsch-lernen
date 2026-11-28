// Başlangıç – Bölüm 1: Almancayla tanışma (Wörter, Bedeutungen, Buchstaben)
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adj, adv, ex, meaning, noun, order, other, pick, pron, read, situation, tf } from '../../helpers';

// ---------------------------------------------------------------------------
const kelime = lesson({
  id: 'b-kelime',
  title: 'Kelime nedir?',
  goal: 'Almanca kelimelerin bir anlamı olduğunu göreceksin ve ilk 6 kelimeyi öğreneceksin.',
  intro: [
    'Hoş geldin! Bu ilk derste çok kolay bir şeyle başlıyoruz.',
    'Her dilde kelimeler vardır. Türkçede **merhaba** deriz, Almancada `hallo` deriz. İkisi aynı anlama gelir.',
    'Bugün 6 kısa Almanca kelime öğreneceksin. Belki bazılarını zaten duymuşsundur.',
  ],
  words: [
    other('hallo', 'hallo', 'merhaba', { ok: 'halo', em: '👋', cat: 'selam', syn: 'hello' }),
    other('ja', 'ja', 'evet', { ok: 'ya', em: '✅', cat: 'cevap' }),
    other('nein', 'nein', 'hayır', { ok: 'nayn', em: '❌', cat: 'cevap' }),
    other('danke', 'danke', 'teşekkürler / sağ ol', { ok: 'danke', em: '🙏', cat: 'nezaket' }),
    other('bitte', 'bitte', 'lütfen / rica ederim', {
      ok: 'bite',
      cat: 'nezaket',
      note: '`bitte` kelimesinin iki anlamı var: Bir şey isterken **lütfen**. Biri teşekkür edince **rica ederim**.',
    }),
    other('tschuess', 'tschüss', 'hoşça kal / görüşürüz', { ok: 'çüs', cat: 'selam', syn: 'bye' }),
  ],
  skills: [{ id: 'kelime-anlam', title: 'Almanca kelimenin anlamını bulmak', type: 'vocab' }],
  explain: [
    {
      title: 'Kelime nedir?',
      text: [
        'Konuşurken ve yazarken kelimeler kullanırız. Her kelimenin bir **anlamı** vardır.',
        'Örneğin **merhaba** bir kelimedir. Birini görünce söyleriz.',
        'Almancada da kelimeler vardır. Türkçedeki **merhaba**, Almancada `hallo` olur.',
      ],
      pairs: [
        { tr: 'merhaba', de: 'hallo' },
        { tr: 'evet', de: 'ja' },
        { tr: 'hayır', de: 'nein' },
      ],
    },
    {
      title: 'Bir kelime, bir anlam',
      text: [
        'Almanca bir kelime gördüğünde kendine şunu sor: **Bu kelime Türkçede ne demek?**',
        'Kelimelerin anlamını bilirsen, kısa bir cümleyi bile anlayabilirsin:',
      ],
      examples: [
        { de: 'Ja, danke!', tr: 'Evet, teşekkürler!' },
        { de: 'Nein, danke!', tr: 'Hayır, teşekkürler!' },
      ],
    },
    {
      title: 'Köşeli parantezdeki yazı',
      text: [
        'Kelimelerin altında köşeli parantez içinde bir yazı göreceksin. Örnek: `tschüss` [çüs].',
        'Bu, kelimenin Türkçe harflerle **yaklaşık okunuşudur**. Almanca kelimeler her zaman yazıldığı gibi okunmaz. Bu küçük yardım okumanı kolaylaştırır.',
      ],
      tip: 'Okunuşu ezberlemene gerek yok. Sadece kelimeyi okurken sana yardım etsin.',
    },
    {
      title: '`bitte` kelimesinin iki anlamı var',
      text: ['Bir şey isterken `bitte` = **lütfen**.', 'Biri sana `danke` (teşekkürler) deyince sen `bitte` dersin. O zaman anlamı **rica ederim**.'],
      examples: [
        { de: 'Ja, bitte!', tr: 'Evet, lütfen!' },
        { de: '– Danke! – Bitte!', tr: '– Teşekkürler! – Rica ederim!' },
      ],
      warn: '`danke` ve `bitte` sık karıştırılır. **danke** = teşekkürler, **bitte** = lütfen / rica ederim.',
    },
  ],
  practice: ex(
    situation('Bir arkadaşını görüyorsun. Ne dersin?', ['Hallo!', 'Tschüss!', 'Nein!'], 0),
    situation('Arkadaşın gidiyor. Ne dersin?', ['Tschüss!', 'Hallo!', 'Bitte!'], 0),
    situation('Biri sana bir bardak çay veriyor. Teşekkür etmek istiyorsun.', ['Danke!', 'Bitte!', 'Nein!'], 0),
    situation('Biri sana “Danke!” diyor. Ne cevap verirsin?', ['Bitte!', 'Tschüss!', 'Nein!'], 0, {
      why: 'Biri teşekkür edince `bitte` deriz. Burada anlamı: rica ederim.',
    }),
    situation('Biri sana bir şey soruyor. “Evet” demek istiyorsun.', ['Ja.', 'Nein.', 'Danke.'], 0),
    situation('“Hayır” demek istiyorsun. Ne dersin?', ['Nein.', 'Ja.', 'Bitte.'], 0),
    meaning('Ja, danke!', ['Evet, teşekkürler!', 'Hayır, teşekkürler!', 'Evet, lütfen!'], 0),
    meaning('Nein, danke!', ['Hayır, teşekkürler!', 'Evet, teşekkürler!', 'Hoşça kal!'], 0),
    meaning('Ja, bitte!', ['Evet, lütfen!', 'Hayır, lütfen!', 'Evet, teşekkürler!'], 0),
    order('Ja, danke!', 'Evet, teşekkürler!'),
    order('Nein, danke!', 'Hayır, teşekkürler!'),
    tf('Danke!', true, { tr: 'Teşekkürler!' }),
    tf('Tschüss!', false, { tr: 'Merhaba!' }, { why: '`tschüss` = hoşça kal. **Merhaba** = `hallo`.' }),
  ),
  review: ex(
    read({ dialog: [{ who: 'Ayşe', de: 'Hallo!' }, { who: 'Anna', de: 'Hallo!' }] }, [
      { q: 'Ayşe ve Anna ne diyor?', opts: ['Merhaba!', 'Hoşça kal!', 'Teşekkürler!'], a: 0 },
    ]),
    read({ dialog: [{ who: 'Anna', de: 'Danke!' }, { who: 'Ayşe', de: 'Bitte!' }] }, [
      { q: 'Ayşe ne diyor?', opts: ['Rica ederim!', 'Teşekkürler!', 'Hayır!'], a: 0 },
    ]),
    situation('Komşun sana kapıyı tutuyor. Ona teşekkür et.', ['Danke!', 'Tschüss!', 'Ja!'], 0),
  ),
  test: ex(
    situation('Markette ödeme yaptın. Kasiyer sana “Danke!” diyor. Ne dersin?', ['Bitte!', 'Hallo!', 'Ja!'], 0),
    situation('Biri sana yardım etmek istiyor ama sen istemiyorsun. Kibarca ne dersin?', ['Nein, danke!', 'Ja, bitte!', 'Tschüss!'], 0),
    situation('Biri sana yardım etmek istiyor ve sen istiyorsun. Ne dersin?', ['Ja, bitte!', 'Nein, danke!', 'Hallo!'], 0),
    meaning('Tschüss!', ['Hoşça kal!', 'Merhaba!', 'Lütfen!'], 0),
    tf('Hallo!', true, { tr: 'Merhaba!' }),
    tf('Bitte!', false, { tr: 'Teşekkürler!' }, { why: '**Teşekkürler** = `danke`. `bitte` = lütfen / rica ederim.' }),
  ),
  summary: [
    'Her kelimenin bir anlamı vardır.',
    '`hallo` = merhaba, `tschüss` = hoşça kal',
    '`ja` = evet, `nein` = hayır',
    '`danke` = teşekkürler, `bitte` = lütfen / rica ederim',
  ],
});

// ---------------------------------------------------------------------------
const tanidik = lesson({
  id: 'b-tanidik',
  title: 'Tanıdık kelimeler',
  goal: 'Türkçeye benzeyen Almanca kelimeleri tanıyacaksın. Göreceksin: bazı kelimeleri zaten biliyorsun!',
  intro: [
    'Güzel bir haber: Bazı Almanca kelimeleri zaten biliyorsun! Çünkü Türkçede de çok benzer kelimeler var.',
    'Örneğin Türkçede **taksi**, Almancada `Taxi`. Türkçede **otel**, Almancada `Hotel`.',
  ],
  words: [
    noun('taxi', 'das', 'Taxi', 'taksi', { ok: 'taksi', em: '🚕', cat: 'tasit' }),
    noun('hotel', 'das', 'Hotel', 'otel', { ok: 'hotel', em: '🏨', cat: 'yer' }),
    noun('bus', 'der', 'Bus', 'otobüs', { ok: 'bus', em: '🚌', cat: 'tasit' }),
    noun('telefon', 'das', 'Telefon', 'telefon', { ok: 'telefon', em: '📞', cat: 'esya' }),
    noun('doktor', 'der', 'Doktor', 'doktor', { ok: 'doktor', em: '🩺', cat: 'kisi' }),
    noun('polizei', 'die', 'Polizei', 'polis', { ok: 'politsay', em: '🚓', cat: 'yer' }),
    noun('tomate', 'die', 'Tomate', 'domates', { ok: 'tomate', em: '🍅', cat: 'yiyecek' }),
    noun('kaffee', 'der', 'Kaffee', 'kahve', { ok: 'kafe', em: '☕', cat: 'icecek' }),
  ],
  known: ['der', 'die', 'das'],
  gen: { spell: true },
  skills: [{ id: 'tanidik', title: 'Türkçeye benzeyen kelimeleri tanımak', type: 'vocab' }],
  explain: [
    {
      title: 'Bu kelimeleri tanıyorsun!',
      text: ['Bazı kelimeler Türkçede ve Almancada çok benzer. Çünkü iki dil de bu kelimeleri başka dillerden almış.'],
      pairs: [
        { tr: 'taksi', de: 'Taxi' },
        { tr: 'otel', de: 'Hotel' },
        { tr: 'otobüs', de: 'Bus' },
        { tr: 'telefon', de: 'Telefon' },
        { tr: 'doktor', de: 'Doktor' },
        { tr: 'polis', de: 'Polizei' },
        { tr: 'domates', de: 'Tomate' },
        { tr: 'kahve', de: 'Kaffee' },
      ],
    },
    {
      title: 'Yazılış biraz farklı olabilir',
      text: [
        'Benzer kelimeler bazen biraz farklı yazılır. Türkçede **taksi**, Almancada `Taxi`: Almancadaki **x** harfi **ks** gibi okunur.',
        'Türkçede **kahve**, Almancada `Kaffee`. Almancada bazen aynı harf iki kez yazılır: **ff**, **ee**.',
      ],
      tip: 'Bir kelime Türkçe bir kelimeye benziyorsa, anlamı da çoğu zaman benzerdir. Bu, okurken sana çok yardım eder.',
    },
    {
      title: 'Büyük harf',
      text: [
        'Bu kelimelerin hepsi **büyük harfle** başlıyor: `Taxi`, `Hotel`, `Bus`.',
        'Almancada eşyaların, insanların ve yerlerin adları her zaman büyük harfle yazılır. Türkçede böyle değil: biz **masa**, **otel** diye küçük yazarız.',
        'Bu kural sana yardım eder: Büyük harfle başlayan bir kelime çoğu zaman bir eşyanın, bir kişinin veya bir yerin adıdır.',
      ],
    },
    {
      title: 'Kelimenin önündeki küçük kelime',
      text: [
        'Kartlarda kelimelerin önünde küçük, renkli bir kelime göreceksin: `der Bus`, `die Tomate`, `das Taxi`.',
        'Bu küçük kelimelere **artikel** denir. Türkçede yok. Şimdilik sadece görmen yeterli; sonra ayrıca öğreneceğiz.',
      ],
      tip: 'Renkler hatırlamana yardım eder: der = mavi, die = kırmızı, das = yeşil.',
    },
  ],
  practice: ex(
    pick('Hangisi doğru yazılmış?', ['Hotel', 'hotel'], 0, { why: 'Almancada yer ve eşya adları büyük harfle başlar: `Hotel`.' }),
    pick('Hangisi doğru yazılmış?', ['Tomate', 'tomate'], 0, { why: 'Almancada eşya adları büyük harfle başlar: `Tomate`.' }),
    pick('Hasta oldun. Kim sana yardım eder?', ['der Doktor', 'das Taxi', 'die Tomate'], 0),
    pick('Evine hırsız girdi! Kimi ararsın?', ['die Polizei', 'das Hotel', 'der Kaffee'], 0),
    pick('Tatildesin, bir gece kalacak yer arıyorsun. Ne ararsın?', ['das Hotel', 'der Bus', 'die Tomate'], 0),
    pick('Sabah kahvaltıda ne içersin?', ['der Kaffee', 'das Taxi', 'die Polizei'], 0),
    pick('Hangisi bir yiyecek?', ['die Tomate', 'der Bus', 'das Telefon'], 0),
    pick('Birini aramak için neyi kullanırsın?', ['das Telefon', 'die Tomate', 'der Kaffee'], 0),
    pick('Türkçedeki “otobüs” kelimesine hangisi benziyor?', ['Bus', 'Hotel', 'Tomate'], 0),
  ),
  review: ex(
    pick('Hangisi bir taşıt?', ['der Bus', 'der Kaffee', 'die Polizei'], 0, { why: '`der Bus` = otobüs.' }),
    tf('das Hotel', true, { em: '🏨' }),
    tf('die Tomate', false, { em: '☕' }, { why: '☕ = `der Kaffee`. `die Tomate` = domates 🍅.' }),
    pick('Hangisi doğru yazılmış?', ['Kaffee', 'kaffee'], 0),
  ),
  test: ex(
    pick('Havaalanından eve gitmek istiyorsun. Ne çağırırsın?', ['das Taxi', 'die Tomate', 'das Hotel'], 0),
    pick('Hangisi doğru yazılmış?', ['Telefon', 'telefon'], 0),
    pick('Türkçedeki “polis” Almancada hangisi?', ['die Polizei', 'der Doktor', 'der Bus'], 0),
    pick('Hangisi içilir?', ['der Kaffee', 'das Hotel', 'der Bus'], 0),
    pick('Hangisi bir kişi?', ['der Doktor', 'das Telefon', 'die Tomate'], 0),
    pick('Almancada hangi kelimeler büyük harfle başlar?', ['Eşya, kişi ve yer adları', 'Sadece şehir adları', 'Hiçbiri'], 0, { lang: 'tr' }),
  ),
  summary: [
    'Bazı Almanca kelimeler Türkçeye çok benzer: `Taxi`, `Hotel`, `Bus`, `Telefon` …',
    'Eşya, kişi ve yer adları Almancada **büyük harfle** başlar.',
    'Kelimelerin önündeki `der`, `die`, `das` artikeldir – sonra öğreneceğiz.',
  ],
});

// ---------------------------------------------------------------------------
const alfabe = lesson({
  id: 'b-alfabe',
  title: 'Alfabe ve tanıdık harfler',
  goal: 'Almanca alfabeyi göreceksin ve Türkçedeki gibi okunan harfleri tanıyacaksın.',
  intro: [
    'Almanca, Türkçe gibi Latin harfleriyle yazılır. Bu çok iyi bir haber: harflerin çoğunu zaten tanıyorsun!',
    'Bu derste Almanca alfabeye bakacağız ve Türkçedeki gibi okunan harfleri öğreneceğiz.',
  ],
  words: [
    noun('mama', 'die', 'Mama', 'anne (konuşmada)', { ok: 'mama', em: '👩‍👧', cat: 'aile', syn: 'anne' }),
    noun('papa', 'der', 'Papa', 'baba (konuşmada)', { ok: 'papa', em: '👨‍👦', cat: 'aile', syn: 'baba' }),
    noun('oma', 'die', 'Oma', 'büyükanne / nine', { ok: 'oma', em: '👵', cat: 'aile' }),
    noun('opa', 'der', 'Opa', 'büyükbaba / dede', { ok: 'opa', em: '👴', cat: 'aile' }),
    adj('gut', 'gut', 'iyi', { ok: 'gut', em: '👍', cat: 'durum' }),
    noun('brot', 'das', 'Brot', 'ekmek', { ok: 'brot', em: '🍞', cat: 'yiyecek' }),
  ],
  gen: { spell: true },
  skills: [{ id: 'alfabe', title: 'Almanca alfabe ve tanıdık harfler', type: 'letters' }],
  explain: [
    {
      title: 'Almanca alfabe',
      text: [
        'Almanca alfabede 26 harf vardır:',
        '**A B C D E F G H I J K L M N O P Q R S T U V W X Y Z**',
        'Bir de özel harfler var: **ä, ö, ü** ve **ß**. Onları ayrı bir derste öğreneceğiz.',
      ],
      tip: 'Türkçedeki **ç, ğ, ı, ş** harfleri Almancada yoktur. Türkçede olmayan **q, w, x** harfleri ise Almancada vardır.',
    },
    {
      title: 'Türkçedeki gibi okunan harfler',
      text: ['Bu harfler Almancada da Türkçedeki gibi okunur:', '**a, b, d, e, f, g, i, k, l, m, n, o, p, r, t, u**', 'Bu harflerle yazılan kelimeleri kolayca okuyabilirsin:'],
      examples: [
        { de: 'Mama', tr: 'anne', ok: 'mama' },
        { de: 'Oma', tr: 'büyükanne / nine', ok: 'oma' },
        { de: 'gut', tr: 'iyi', ok: 'gut' },
      ],
    },
    {
      title: 'Kelimeyi harf harf oku',
      text: [
        'Uzun bir kelime görünce korkma. Harf harf, yavaş yavaş oku: **B – r – o – t** → `Brot`.',
        'Almanca kelimelerin çoğu yazıldığı gibi okunur. Bazı harfler farklıdır; onları sonraki derslerde öğreneceğiz.',
      ],
      examples: [
        { de: 'Brot', tr: 'ekmek', ok: 'brot' },
        { de: 'Papa', tr: 'baba', ok: 'papa' },
        { de: 'Opa', tr: 'dede', ok: 'opa' },
      ],
    },
  ],
  practice: ex(
    pick('Hangi harf Türkçede yok ama Almancada var?', ['w', 'ş', 'ç'], 0, { lang: 'tr' }),
    pick('Hangi harf Almancada yok?', ['ş', 'w', 'x'], 0, { lang: 'tr' }),
    pick('Hangi harf Almancada yok?', ['ğ', 'q', 'b'], 0, { lang: 'tr' }),
    pick('`Brot` nasıl okunur?', ['brot', 'bırot', 'brut'], 0, { lang: 'tr' }),
    pick('`gut` nasıl okunur?', ['gut', 'güt', 'cut'], 0, { lang: 'tr' }),
    pick('`Brot` kelimesi kaç harften oluşur?', ['4', '3', '5'], 0, { lang: 'tr' }),
    pick('`Papa` kelimesinin ilk harfi hangisi?', ['P', 'B', 'A'], 0, { lang: 'tr' }),
    pick('Annenin annesi kim?', ['die Oma', 'die Mama', 'der Opa'], 0),
  ),
  review: ex(
    pick('Hangi kelime “iyi” demek?', ['gut', 'Brot', 'Opa'], 0),
    tf('die Oma', true, { em: '👵' }),
    pick('Hangi harf Türkçede de var?', ['b', 'q', 'w'], 0, { lang: 'tr' }),
  ),
  test: ex(
    pick('Hangi harf Almancada yok?', ['ı', 'i', 'o'], 0, { lang: 'tr' }),
    pick('`Opa` nasıl okunur?', ['opa', 'öpa', 'apa'], 0, { lang: 'tr' }),
    pick('`Mama` kelimesi kaç harften oluşur?', ['4', '3', '5'], 0, { lang: 'tr' }),
    tf('der Opa', false, { em: '👵' }, { why: '👵 = `die Oma` (büyükanne). `der Opa` = dede 👴.' }),
    pick('Kahvaltıda ne yersin?', ['das Brot', 'der Opa', 'gut'], 0),
  ),
  summary: [
    'Almanca alfabede 26 harf ve özel harfler (ä, ö, ü, ß) var.',
    '**a, b, d, e, f, g, i, k, l, m, n, o, p, r, t, u** Türkçedeki gibi okunur.',
    '**ç, ğ, ı, ş** Almancada yok; **q, w, x** Türkçede yok.',
    'Yeni kelimeler: `Mama`, `Papa`, `Oma`, `Opa`, `gut`, `Brot`',
  ],
});

// ---------------------------------------------------------------------------
const farkli = lesson({
  id: 'b-harf-farkli',
  title: 'Farklı okunan harfler',
  goal: 'Almancada Türkçeden farklı okunan harfleri öğreneceksin: w, v, z, j, s ve h.',
  intro: [
    'Bazı harfler Almancada başka türlü okunur. Bunları bilirsen, Almanca kelimeleri çok daha kolay okursun.',
    'Bu derste en önemli 6 harfi öğreneceğiz.',
  ],
  words: [
    noun('wasser', 'das', 'Wasser', 'su', { ok: 'vasır', em: '💧', cat: 'icecek' }),
    noun('vater', 'der', 'Vater', 'baba', { ok: 'fatır', em: '👨‍👧', cat: 'aile', syn: 'baba' }),
    noun('zug', 'der', 'Zug', 'tren', { ok: 'tsuk', em: '🚆', cat: 'tasit' }),
    noun('junge', 'der', 'Junge', 'erkek çocuk / oğlan', { ok: 'yunge', em: '👦', cat: 'kisi' }),
    noun('sonne', 'die', 'Sonne', 'güneş', { ok: 'zone', em: '☀️', cat: 'doga' }),
    noun('uhr', 'die', 'Uhr', 'saat', { ok: 'ur', em: '⏰', cat: 'esya' }),
  ],
  skills: [{ id: 'harf-farkli', title: 'w, v, z, j, s ve h harflerini okumak', type: 'letters' }],
  explain: [
    {
      title: 'Bu harflere dikkat!',
      text: ['Bu harfler Almancada Türkçedekinden farklı okunur:'],
      letters: [
        { de: 'w', tr: 'v', ex: 'Wasser', exOk: 'vasır' },
        { de: 'v', tr: 'f', ex: 'Vater', exOk: 'fatır' },
        { de: 'z', tr: 'ts', ex: 'Zug', exOk: 'tsuk' },
        { de: 'j', tr: 'y', ex: 'Junge', exOk: 'yunge' },
        { de: 's', tr: 'z (sesliden önce)', ex: 'Sonne', exOk: 'zone' },
        { de: 'h', tr: 'okunmaz (sesliden sonra)', ex: 'Uhr', exOk: 'ur' },
      ],
      tip: 'Bu tabloyu ezberlemen gerekmez. Alıştırmalarda bu harfleri tekrar tekrar göreceksin.',
    },
    {
      title: 'W ve V',
      text: [
        'Bu iki harf çok karışır:',
        '**w** = Türkçedeki **v**: `Wasser` [vasır] = su',
        '**v** = çoğu zaman Türkçedeki **f**: `Vater` [fatır] = baba',
      ],
      warn: '`Wasser` kelimesini “wasser” diye okuma. Almancada **w** her zaman **v** sesidir.',
    },
    {
      title: 'Z ve J',
      text: [
        '**z** = **ts** sesi: `Zug` [tsuk] = tren. Daha önce öğrendiğin `Polizei` [politsay] kelimesinde de var.',
        '**j** = Türkçedeki **y**: `ja` [ya], `Junge` [yunge].',
        'Kelimenin sonundaki **g** çoğu zaman **k** gibi okunur: `Zug` [tsuk].',
      ],
    },
    {
      title: 'S ve H',
      text: [
        '**s**, bir sesli harften önce gelirse çoğu zaman **z** gibi okunur: `Sonne` [zone] = güneş.',
        '**h**, bir sesli harften sonra gelirse okunmaz; önceki sesi biraz uzatır: `Uhr` [ur] = saat.',
        'Kelimenin başındaki **h** ise Türkçedeki gibi okunur: `Hotel`, `hallo`.',
      ],
      tip: 'Hatırladın mı? `Taxi` kelimesinde **x** = **ks**.',
    },
  ],
  practice: ex(
    pick('`Wasser` nasıl okunur?', ['vasır', 'wasır', 'fasır'], 0, { lang: 'tr' }),
    pick('`Vater` nasıl okunur?', ['fatır', 'vatır', 'vater'], 0, { lang: 'tr' }),
    pick('`Zug` nasıl okunur?', ['tsuk', 'zug', 'suk'], 0, { lang: 'tr' }),
    pick('`Junge` nasıl okunur?', ['yunge', 'cunge', 'junge'], 0, { lang: 'tr' }),
    pick('`Sonne` nasıl okunur?', ['zone', 'sone', 'şone'], 0, { lang: 'tr' }),
    pick('`Uhr` nasıl okunur?', ['ur', 'uhr', 'hur'], 0, { lang: 'tr' }),
    pick('Almancadaki **w** harfi nasıl okunur?', ['v gibi', 'w gibi', 'f gibi'], 0, { lang: 'tr' }),
    pick('Almancadaki **j** harfi nasıl okunur?', ['y gibi', 'c gibi', 'j gibi'], 0, { lang: 'tr' }),
    pick('Almancadaki **z** harfi nasıl okunur?', ['ts gibi', 'z gibi', 's gibi'], 0, { lang: 'tr' }),
    pick('Hangi kelimede **v** sesi var?', ['Wasser', 'Vater', 'Zug'], 0, { why: '`Wasser` [vasır]: **w**, v gibi okunur. `Vater` ise [fatır] diye okunur.' }),
    pick('Hangi kelimede **f** sesi var?', ['Vater', 'Wasser', 'Junge'], 0, { why: '`Vater` [fatır]: **v**, f gibi okunur.' }),
    pick('Hangi kelimede **ts** sesi var?', ['Zug', 'Sonne', 'Uhr'], 0),
  ),
  review: ex(
    pick('`Polizei` kelimesindeki **z** nasıl okunur?', ['ts', 'z', 's'], 0, { lang: 'tr' }),
    pick('`Taxi` kelimesindeki **x** nasıl okunur?', ['ks', 'h', 'z'], 0, { lang: 'tr' }),
    tf('das Wasser', true, { em: '💧' }),
  ),
  test: ex(
    pick('Hangi kelimede **y** sesi var?', ['Junge', 'Zug', 'Wasser'], 0),
    pick('Hangi kelime **z** sesiyle başlar?', ['Sonne', 'Zug', 'Uhr'], 0, { why: '`Sonne` [zone]: **s**, sesliden önce z gibi okunur. `Zug` ise [tsuk]: ts sesiyle başlar.' }),
    pick('`Uhr` kelimesinde hangi harf okunmaz?', ['h', 'u', 'r'], 0, { lang: 'tr' }),
    pick('Hangi kelime [fatır] diye okunur?', ['Vater', 'Wasser', 'Uhr'], 0),
    pick('Hangi kelime [tsuk] diye okunur?', ['Zug', 'Junge', 'Sonne'], 0),
    pick('Hangi kelime [vasır] diye okunur?', ['Wasser', 'Vater', 'Sonne'], 0),
  ),
  summary: [
    '**w** = v: `Wasser` [vasır]',
    '**v** = f: `Vater` [fatır]',
    '**z** = ts: `Zug` [tsuk]',
    '**j** = y: `Junge` [yunge]',
    '**s** (sesliden önce) = z: `Sonne` [zone]',
    '**h** (sesliden sonra) okunmaz: `Uhr` [ur]',
  ],
});

// ---------------------------------------------------------------------------
const umlaut = lesson({
  id: 'b-umlaut',
  title: 'Ä, Ö, Ü ve ß',
  goal: 'Almancanın özel harflerini öğreneceksin: ä, ö, ü ve ß.',
  intro: [
    'Almancada dört özel harf var: **ä, ö, ü** ve **ß**.',
    'Sana bir müjde: **ö** ve **ü** Türkçedeki ö ve ü ile aynı! Türkçe konuşanlar bu harfleri çok kolay okur.',
  ],
  words: [
    noun('kaese', 'der', 'Käse', 'peynir', { ok: 'keze', em: '🧀', cat: 'yiyecek' }),
    noun('tuer', 'die', 'Tür', 'kapı', { ok: 'tür', em: '🚪', cat: 'ev' }),
    adj('muede', 'müde', 'yorgun', { ok: 'müde', em: '😴', cat: 'durum' }),
    noun('oel', 'das', 'Öl', 'yağ', { ok: 'öl', cat: 'yiyecek' }),
    adj('gross', 'groß', 'büyük', { ok: 'gros', cat: 'boyut' }),
    noun('fuss', 'der', 'Fuß', 'ayak', { ok: 'fus', em: '🦶', cat: 'vucut' }),
    noun('maedchen', 'das', 'Mädchen', 'kız çocuk / kız', { ok: 'methın', em: '👧', cat: 'kisi' }),
  ],
  gen: { spell: true },
  skills: [{ id: 'umlaut', title: 'ä, ö, ü ve ß harflerini okumak', type: 'letters' }],
  explain: [
    {
      title: 'Ö ve Ü: Türkçedeki gibi!',
      text: ['Bu iki harf Türkçedeki **ö** ve **ü** ile aynıdır. Çok kolay!'],
      letters: [
        { de: 'ö', tr: 'ö', ex: 'Öl', exOk: 'öl' },
        { de: 'ü', tr: 'ü', ex: 'Tür', exOk: 'tür' },
      ],
      examples: [{ de: 'müde', tr: 'yorgun', ok: 'müde' }],
    },
    {
      title: 'Ä: e gibi',
      text: [
        '**ä**, Türkçedeki **e** gibi okunur: `Käse` [keze] = peynir.',
        'Dikkat ettin mi? `Käse` kelimesinde **s** de z gibi okunuyor. Önceki derste öğrendin: sesli harften önce **s** = z.',
      ],
      letters: [{ de: 'ä', tr: 'e', ex: 'Käse', exOk: 'keze' }],
      examples: [{ de: 'das Mädchen', tr: 'kız çocuk', ok: 'methın' }],
    },
    {
      title: 'ß: sert s',
      text: [
        '**ß** harfine “es-tset” denir. Sert bir **s** olarak, yani **ss** gibi okunur.',
        'Bu harf hiçbir zaman bir kelimenin başında olmaz.',
        '`groß` [gros] = büyük, `Fuß` [fus] = ayak.',
      ],
      letters: [{ de: 'ß', tr: 'ss (sert s)', ex: 'groß', exOk: 'gros' }],
      tip: 'Telefon klavyesinde ä, ö, ü veya ß bulamazsan harfe biraz uzun bas: a’ya uzun basınca ä çıkar, s’ye uzun basınca ß çıkar.',
    },
    {
      title: 'Noktalar önemli!',
      text: ['**a** ile **ä**, **o** ile **ö**, **u** ile **ü** farklı harflerdir. Okurken ve yazarken noktalara dikkat et.'],
      warn: 'Noktaları unutursan kelime yanlış olur. `Tür` (kapı) yerine “Tur” yazma.',
    },
  ],
  practice: ex(
    pick('`Tür` nasıl okunur?', ['tür', 'tur', 'tır'], 0, { lang: 'tr' }),
    pick('`Käse` nasıl okunur?', ['keze', 'kese', 'kaze'], 0, { lang: 'tr' }),
    pick('`groß` nasıl okunur?', ['gros', 'grob', 'groz'], 0, { lang: 'tr' }),
    pick('`müde` nasıl okunur?', ['müde', 'mude', 'möde'], 0, { lang: 'tr' }),
    pick('**ß** harfi nasıl okunur?', ['ss (sert s)', 'b', 'z'], 0, { lang: 'tr' }),
    pick('**ä** harfi nasıl okunur?', ['e gibi', 'a gibi', 'ö gibi'], 0, { lang: 'tr' }),
    pick('Hangi harf Türkçede de var?', ['ü', 'ä', 'ß'], 0, { lang: 'tr' }),
    pick('Hangi kelimede **ü** var?', ['Tür', 'Käse', 'groß'], 0),
    pick('Hangi kelimede **ß** var?', ['Fuß', 'Öl', 'Tür'], 0),
    pick('Hangi kelime [fus] diye okunur?', ['Fuß', 'Öl', 'Tür'], 0),
  ),
  review: ex(
    pick('Hangi kelime [öl] diye okunur?', ['Öl', 'Tür', 'groß'], 0),
    pick('Hangi kelimede **ä** var?', ['Mädchen', 'Fuß', 'müde'], 0),
    tf('müde', true, { em: '😴' }),
  ),
  reuse: ['wasser', 'zug', 'junge', 'sonne'],
  test: ex(
    pick('**ö** harfi nasıl okunur?', ['Türkçedeki ö gibi', 'o gibi', 'e gibi'], 0, { lang: 'tr' }),
    pick('Hangi kelime [keze] diye okunur?', ['Käse', 'Tür', 'Fuß'], 0),
    pick('Hangi kelime [methın] diye okunur?', ['Mädchen', 'müde', 'Junge'], 0),
    pick('Hangi kelimede **ö** var?', ['Öl', 'Uhr', 'Zug'], 0),
    pick('**ß** harfi kelimenin neresinde olmaz?', ['Başında', 'Ortasında', 'Sonunda'], 0, { lang: 'tr' }),
  ),
  summary: [
    '**ö** ve **ü** Türkçedeki gibi okunur: `Öl`, `Tür`, `müde`.',
    '**ä** = e: `Käse` [keze], `Mädchen` [methın].',
    '**ß** = sert s (ss): `groß` [gros], `Fuß` [fus].',
  ],
});

// ---------------------------------------------------------------------------
const gruplar = lesson({
  id: 'b-harf-grup',
  title: 'Harf grupları',
  goal: 'Birlikte okunan harf gruplarını öğreneceksin: sch, tsch, ei, ie, eu, st, ch, ck.',
  intro: [
    'Almancada bazı harfler yan yana gelince yeni bir ses çıkar. Örneğin **s + c + h** birlikte **ş** sesi olur.',
    'Bu derste en önemli harf gruplarını öğreneceğiz. Bunları bildiğinde Almanca kelimelerin çoğunu okuyabilirsin.',
  ],
  words: [
    noun('schule', 'die', 'Schule', 'okul', { ok: 'şule', em: '🏫', cat: 'yer' }),
    pron('ich', 'ich', 'ben', { ok: 'ih', note: '`ich` çok önemli bir kelime. “İlk cümleler” bölümünde çok kullanacağız.' }),
    noun('ei', 'das', 'Ei', 'yumurta', { ok: 'ay', em: '🥚', cat: 'yiyecek' }),
    noun('brief', 'der', 'Brief', 'mektup', { ok: 'briif', em: '✉️', cat: 'esya' }),
    adv('heute', 'heute', 'bugün', { ok: 'hoyte', em: '📅', cat: 'zaman' }),
    noun('strasse', 'die', 'Straße', 'cadde / sokak', { ok: 'ştrase', em: '🛣️', cat: 'yer' }),
    other('deutsch', 'Deutsch', 'Almanca (dil)', { ok: 'doyç', cat: 'dil', note: 'Dil adları da büyük harfle yazılır: `Deutsch`.' }),
    noun('zucker', 'der', 'Zucker', 'şeker', { ok: 'tsukır', em: '🍬', cat: 'yiyecek' }),
  ],
  skills: [{ id: 'harf-grup', title: 'Harf gruplarını okumak (sch, ei, ie, eu …)', type: 'letters' }],
  explain: [
    {
      title: 'Harf grupları',
      text: ['Bu harfler yan yana gelince tek bir ses gibi okunur:'],
      letters: [
        { de: 'sch', tr: 'ş', ex: 'Schule', exOk: 'şule' },
        { de: 'tsch', tr: 'ç', ex: 'tschüss', exOk: 'çüs' },
        { de: 'ei', tr: 'ay', ex: 'nein', exOk: 'nayn' },
        { de: 'ie', tr: 'uzun i', ex: 'Brief', exOk: 'briif' },
        { de: 'eu', tr: 'oy', ex: 'heute', exOk: 'hoyte' },
        { de: 'st', tr: 'şt (başta)', ex: 'Straße', exOk: 'ştrase' },
        { de: 'ch', tr: 'h', ex: 'ich', exOk: 'ih' },
        { de: 'ck', tr: 'k', ex: 'Zucker', exOk: 'tsukır' },
      ],
    },
    {
      title: 'sch, tsch ve st',
      text: [
        '**sch** = **ş**: `Schule` [şule] = okul.',
        '**tsch** = **ç**: `tschüss` [çüs], `Deutsch` [doyç].',
        'Kelimenin başında **st** = **şt**: `Straße` [ştrase]. Başta **sp** de **şp** gibi okunur.',
      ],
      tip: 'Türkçedeki **ş** ve **ç** harfleri Almancada yok. Almanlar bu sesleri **sch** ve **tsch** ile yazar.',
    },
    {
      title: 'ei ve ie: karıştırma!',
      text: ['**ei** = **ay**: `nein` [nayn], `Ei` [ay] = yumurta.', '**ie** = uzun **i**: `Brief` [briif] = mektup.'],
      warn: '**ei** ve **ie** çok karışır. **ei** → ay, **ie** → i. `Ei` [ay] ama `Brief` [briif].',
    },
    {
      title: 'eu, ch ve ck',
      text: [
        '**eu** = **oy**: `heute` [hoyte] = bugün, `Deutsch` [doyç] = Almanca.',
        '**ch**, Türkçedeki **h** gibi ama biraz hırıltılı okunur: `ich` [ih] = ben.',
        '**ck** = **k**: `Zucker` [tsukır] = şeker.',
      ],
    },
  ],
  practice: ex(
    pick('Türkçedeki **ş** sesi Almancada nasıl yazılır?', ['sch', 'ş', 'sh'], 0, { lang: 'tr' }),
    pick('Türkçedeki **ç** sesi Almancada nasıl yazılır?', ['tsch', 'ç', 'ch'], 0, { lang: 'tr' }),
    pick('**ei** nasıl okunur?', ['ay', 'ey', 'i'], 0, { lang: 'tr' }),
    pick('**ie** nasıl okunur?', ['uzun i', 'ay', 'ie'], 0, { lang: 'tr' }),
    pick('**eu** nasıl okunur?', ['oy', 'eu', 'ay'], 0, { lang: 'tr' }),
    pick('`Schule` nasıl okunur?', ['şule', 'skule', 'sule'], 0, { lang: 'tr' }),
    pick('`heute` nasıl okunur?', ['hoyte', 'heute', 'hayte'], 0, { lang: 'tr' }),
    pick('`Straße` nasıl okunur?', ['ştrase', 'strase', 'ştraze'], 0, { lang: 'tr' }),
    pick('`Ei` nasıl okunur?', ['ay', 'ey', 'i'], 0, { lang: 'tr' }),
    pick('Hangi kelime [briif] diye okunur?', ['Brief', 'Brot', 'Ei'], 0),
    pick('Hangi kelime [doyç] diye okunur?', ['Deutsch', 'Zucker', 'Schule'], 0),
    pick('Hangi kelimede **ş** sesi var?', ['Schule', 'Zucker', 'Brief'], 0),
  ),
  review: ex(
    pick('`nein` nasıl okunur?', ['nayn', 'neyn', 'nin'], 0, { lang: 'tr' }),
    pick('`tschüss` nasıl okunur?', ['çüs', 'tşüs', 'süs'], 0, { lang: 'tr' }),
    pick('Hangi kelimede **oy** sesi var?', ['heute', 'Brief', 'ich'], 0),
  ),
  reuse: ['kaese', 'tuer', 'muede', 'fuss'],
  test: ex(
    pick('Hangi kelime [tsukır] diye okunur?', ['Zucker', 'Schule', 'Straße'], 0),
    pick('Hangi kelime [ştrase] diye okunur?', ['Straße', 'Schule', 'Deutsch'], 0),
    pick('**sch** nasıl okunur?', ['ş', 's', 'ç'], 0, { lang: 'tr' }),
    pick('Hangi kelimede **ay** sesi var?', ['Ei', 'Brief', 'heute'], 0),
    pick('Hangi kelimede **ç** sesi var?', ['Deutsch', 'Schule', 'Brief'], 0),
  ),
  summary: [
    '**sch** = ş: `Schule` [şule] · **tsch** = ç: `tschüss` [çüs]',
    '**ei** = ay: `Ei` [ay] · **ie** = uzun i: `Brief` [briif]',
    '**eu** = oy: `heute` [hoyte]',
    '**st** (başta) = şt: `Straße` [ştrase]',
    '**ch** = h: `ich` [ih] · **ck** = k: `Zucker` [tsukır]',
  ],
});

export const CH1: ChapterDef = {
  id: 'b1',
  title: 'Almancayla tanışma',
  description: 'Kelime nedir, Almanca harfler nasıl okunur? İlk adımlar.',
  topics: [
    { id: 'b1-1', title: 'Kelimeler ve anlamları', lessons: [kelime, tanidik] },
    { id: 'b1-2', title: 'Almanca harfler', lessons: [alfabe, farkli, umlaut, gruplar] },
  ],
};

