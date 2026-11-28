// Başlangıç – Bölüm 3: Kelime türleri (isim, fiil, sıfat) – ohne Fachwissen, mit türkischen Beispielen.
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adj, err, ex, fix, gap, match, meaning, noun, order, pick, tf, verb } from '../../helpers';

// ---------------------------------------------------------------------------
const isim = lesson({
  id: 'b-isim',
  title: 'İsim nedir? – der, die, das',
  goal: 'Bir kelimenin isim olduğunu nasıl anlayacağını öğreneceksin ve artikellerle (der, die, das) tanışacaksın.',
  intro: [
    'Bu bölümde dilin “yapı taşlarını” öğreneceğiz. Merak etme, zor kelimeler yok. Her şeyi Türkçe örneklerle anlatacağım.',
    'İlk yapı taşı: **isim**.',
  ],
  words: [
    noun('hund', 'der', 'Hund', 'köpek', { ok: 'hunt', em: '🐕', cat: 'hayvan' }),
    noun('katze', 'die', 'Katze', 'kedi', { ok: 'katse', em: '🐈', cat: 'hayvan' }),
    noun('buch', 'das', 'Buch', 'kitap', { ok: 'buh', em: '📖', cat: 'esya' }),
    noun('stadt', 'die', 'Stadt', 'şehir', { ok: 'ştat', em: '🏙️', cat: 'yer' }),
    noun('auto', 'das', 'Auto', 'araba', { ok: 'auto', em: '🚗', cat: 'tasit' }),
    noun('name', 'der', 'Name', 'isim / ad', { ok: 'name', em: '🏷️', cat: 'esya' }),
  ],
  reuse: ['tisch', 'lampe', 'bett', 'schule', 'brot'],
  gen: { spell: true, article: true },
  skills: [{ id: 'isim', title: 'İsimleri ve artikelleri tanımak', type: 'grammar' }],
  explain: [
    {
      title: 'İsim nedir?',
      text: [
        'Bir eşyanın, bir kişinin, bir hayvanın veya bir yerin **adına isim** denir.',
        'Türkçe örnekler: **masa**, **anne**, **kedi**, **İstanbul**.',
        'Almanca örnekler:',
      ],
      examples: [
        { de: 'der Tisch', tr: 'masa (eşya)' },
        { de: 'die Mutter', tr: 'anne (kişi)' },
        { de: 'die Katze', tr: 'kedi (hayvan)', em: '🐈' },
        { de: 'die Stadt', tr: 'şehir (yer)', em: '🏙️' },
      ],
    },
    {
      title: 'Almancada isimler büyük harfle başlar',
      text: [
        'Türkçede sadece özel isimler büyük harfle başlar: **Ayşe**, **İstanbul**. Ama **masa** küçük yazılır.',
        'Almancada **bütün isimler** büyük harfle başlar – cümlenin ortasında bile!',
      ],
      examples: [
        { de: 'Der {H}und ist braun.', tr: 'Köpek kahverengidir.' },
        { de: 'Das {A}uto ist rot.', tr: 'Araba kırmızıdır.' },
      ],
      tip: 'Bu kural okurken çok yardımcı olur: Cümlenin ortasında büyük harfle başlayan bir kelime görürsen, o büyük ihtimalle bir isimdir.',
    },
    {
      title: 'Artikel: der, die, das',
      text: [
        'Almancada isimlerin önünde çoğu zaman küçük bir kelime durur: `der`, `die` veya `das`. Buna **artikel** denir.',
        'Türkçede artikel yoktur. Bu yüzden başta garip gelebilir. Ama alışacaksın!',
      ],
      table: {
        head: ['Artikel', 'Örnek', 'Renk'],
        rows: [
          ['der', 'der Hund', 'mavi'],
          ['die', 'die Katze', 'kırmızı'],
          ['das', 'das Buch', 'yeşil'],
        ],
        deCols: [0, 1],
      },
    },
    {
      title: 'Artikeli nasıl öğrenirim?',
      text: [
        'Artikel çoğu zaman bir kurala göre değildir. Bu yüzden en iyi yol: **her ismi artikeliyle birlikte öğrenmek**.',
        'Yani sadece `Hund` değil, `der Hund` diye öğren. Sadece `Katze` değil, `die Katze`.',
      ],
      tip: 'Renkleri kullan: der = mavi, die = kırmızı, das = yeşil. Kelimeyi renkli düşünmek hatırlamayı kolaylaştırır.',
      warn: 'Artikel, kişinin kadın veya erkek olmasıyla her zaman uyuşmaz: `das Mädchen` (kız çocuk) bir kız ama artikeli **das**.',
    },
  ],
  practice: ex(
    pick('Hangisi bir isim?', ['Hund', 'gut', 'schwarz'], 0, { why: '`Hund` (köpek) bir hayvanın adı, yani bir isim. `gut` ve `schwarz` isim değil.' }),
    pick('Hangisi bir isim?', ['Stadt', 'rot', 'danke'], 0),
    pick('Hangisi doğru yazılmış?', ['Das Auto ist rot.', 'Das auto ist rot.'], 0, { why: 'İsimler büyük harfle başlar: `Auto`.' }),
    pick('Hangisi doğru yazılmış?', ['Die Katze ist schwarz.', 'Die katze ist schwarz.'], 0),
    pick('Hangisi doğru yazılmış?', ['Der Tisch ist braun.', 'Der Tisch ist Braun.'], 0, { why: '`braun` bir renk, isim değil. Küçük harfle yazılır.' }),
    err('Das buch ist rot.', 1, 'Buch', 'Kitap kırmızıdır.', 'İsimler büyük harfle yazılır: `Buch`.'),
    pick('`Der Hund ist braun.` – Bu cümlede hangi kelime bir isim?', ['Hund', 'ist', 'braun'], 0),
    tf('der Hund', true, { em: '🐕' }),
  ),
  review: ex(
    gap('___ Mann', ['der', 'die', 'das'], 0, 'der Mann = adam', { q: 'Doğru artikel hangisi?', fixed: true }),
    gap('___ Frau', ['der', 'die', 'das'], 1, 'die Frau = kadın', { q: 'Doğru artikel hangisi?', fixed: true }),
    gap('___ Mädchen', ['der', 'die', 'das'], 2, 'das Mädchen = kız çocuk', { q: 'Doğru artikel hangisi?', fixed: true, why: '`das Mädchen` – bir istisna!' }),
  ),
  test: ex(
    gap('___ Kind', ['der', 'die', 'das'], 2, 'das Kind = çocuk', { q: 'Doğru artikel hangisi?', fixed: true }),
    gap('___ Vater', ['der', 'die', 'das'], 0, 'der Vater = baba', { q: 'Doğru artikel hangisi?', fixed: true }),
    gap('___ Familie', ['der', 'die', 'das'], 1, 'die Familie = aile', { q: 'Doğru artikel hangisi?', fixed: true }),
    pick('Hangisi doğru yazılmış?', ['Die Stadt ist groß.', 'Die stadt ist groß.'], 0),
    pick('Almancada hangi kelimeler büyük harfle başlar?', ['Bütün isimler', 'Sadece şehir adları', 'Bütün kelimeler'], 0, { lang: 'tr' }),
  ),
  summary: [
    '**İsim**: bir eşyanın, kişinin, hayvanın veya yerin adı.',
    'Almancada bütün isimler **büyük harfle** başlar.',
    'İsimlerin artikeli var: `der` (mavi), `die` (kırmızı), `das` (yeşil).',
    'Her ismi artikeliyle öğren: `der Hund`, `die Katze`, `das Buch`.',
  ],
});

// ---------------------------------------------------------------------------
const fiil = lesson({
  id: 'b-fiil',
  title: 'Fiil nedir?',
  goal: 'Ne yaptığımızı anlatan kelimeleri – fiilleri – tanıyacaksın ve 7 önemli fiil öğreneceksin.',
  intro: [
    'İkinci yapı taşı: **fiil**. Fiiller bir işi veya bir hareketi anlatır: yemek, içmek, uyumak, çalışmak…',
    'Bu derste Almancada en çok kullanılan fiillerden 7 tanesini öğreneceksin.',
  ],
  words: [
    verb('essen', 'essen', 'yemek (yemek yemek)', { ok: 'esın', em: '🍽️', cat: 'fiil' }),
    verb('trinken', 'trinken', 'içmek', { ok: 'trinkın', em: '🥤', cat: 'fiil' }),
    verb('schlafen', 'schlafen', 'uyumak', { ok: 'şlafın', em: '🛌', cat: 'fiil' }),
    verb('gehen', 'gehen', 'gitmek / yürümek', { ok: 'geen', em: '🚶', cat: 'fiil' }),
    verb('kommen', 'kommen', 'gelmek', { ok: 'komın', cat: 'fiil' }),
    verb('arbeiten', 'arbeiten', 'çalışmak', { ok: 'arbaytın', em: '💼', cat: 'fiil' }),
    verb('lernen', 'lernen', 'öğrenmek', { ok: 'lernın', em: '📚', cat: 'fiil' }),
  ],
  reuse: ['wasser', 'brot', 'bett', 'schule'],
  skills: [{ id: 'fiil', title: 'Fiilleri tanımak', type: 'grammar' }],
  explain: [
    {
      title: 'Fiil nedir?',
      text: [
        'Bir kişinin **ne yaptığını** anlatan kelimeye **fiil** denir.',
        'Türkçe örnekler: **yemek**, **içmek**, **uyumak**, **gitmek**, **çalışmak**.',
        'Kendine sor: **Ne yapıyor?** Cevap bir fiildir. “Ayşe ne yapıyor?” – “Uyuyor.” → **uyumak** bir fiildir.',
      ],
    },
    {
      title: 'Türkçede -mek, Almancada -en',
      text: [
        'Türkçede fiillerin sözlükteki hali **-mek** veya **-mak** ile biter: gel**mek**, iç**mek**, yap**mak**.',
        'Almancada fiillerin sözlükteki hali çoğu zaman **-en** ile biter:',
      ],
      pairs: [
        { tr: 'yemek', de: 'ess{en}' },
        { tr: 'içmek', de: 'trink{en}' },
        { tr: 'uyumak', de: 'schlaf{en}' },
        { tr: 'gelmek', de: 'komm{en}' },
        { tr: 'öğrenmek', de: 'lern{en}' },
      ],
      tip: 'Bir kelime **-en** ile bitiyor ve küçük harfle başlıyorsa, büyük ihtimalle bir fiildir.',
    },
    {
      title: 'Fiiller küçük harfle yazılır',
      text: ['İsimler büyük harfle başlar: `Wasser`, `Brot`.', 'Fiiller ise **küçük harfle** yazılır: `trinken`, `essen`.'],
      warn: '`gehen` = gitmek / yürümek, `kommen` = gelmek. Bu ikisini karıştırma: `gehen` buradan uzağa, `kommen` buraya doğru.',
    },
    {
      title: 'Fiiller değişir',
      text: [
        'Türkçede fiil kişiye göre değişir: ben gel**iyorum**, sen gel**iyorsun**.',
        'Almancada da fiil kişiye göre değişir. Bunu adım adım öğreneceğiz.',
        'Şimdilik fiillerin sözlükteki halini ve anlamını öğrenmen yeterli.',
      ],
    },
  ],
  practice: ex(
    pick('Hangisi bir fiil?', ['trinken', 'Tisch', 'rot'], 0, { why: '`trinken` (içmek) bir iş anlatıyor.' }),
    pick('Hangisi bir fiil?', ['schlafen', 'Schule', 'schwarz'], 0),
    pick('Hangisi bir fiil değil?', ['Wasser', 'essen', 'gehen'], 0, { why: '`Wasser` (su) bir isim. Büyük harfle başlıyor.' }),
    pick('Su ile ne yaparsın?', ['trinken', 'schlafen', 'arbeiten'], 0),
    pick('Gece yatakta ne yaparsın?', ['schlafen', 'essen', 'kommen'], 0),
    pick('Ekmekle ne yaparsın?', ['essen', 'trinken', 'gehen'], 0),
    pick('Ofiste veya fabrikada ne yaparsın?', ['arbeiten', 'schlafen', 'trinken'], 0),
    pick('Bu uygulamayla ne yapıyorsun?', ['lernen', 'schlafen', 'trinken'], 0),
    pick('Almanca fiiller sözlükte genelde nasıl biter?', ['-en', '-mek', '-in'], 0, { lang: 'tr' }),
    tf('trinken', true, { em: '🥤' }),
  ),
  review: ex(
    pick('Hangi iki kelimenin anlamı birbirinin tersi?', ['gehen – kommen', 'essen – trinken', 'lernen – arbeiten'], 0, { why: '`gehen` = gitmek, `kommen` = gelmek.' }),
    pick('“İçmek” fiili nasıl yazılır?', ['trinken', 'Trinken'], 0, { why: 'Fiiller küçük harfle yazılır.' }),
  ),
  test: ex(
    pick('Okula giderken ne yaparsın?', ['gehen', 'schlafen', 'essen'], 0),
    pick('Misafir eve ne yapar?', ['kommen', 'schlafen', 'trinken'], 0),
    pick('Hangisi bir fiil?', ['arbeiten', 'Auto', 'Apfel'], 0),
    pick('Fiil ne anlatır?', ['Bir kişinin ne yaptığını', 'Bir eşyanın rengini', 'Bir yerin adını'], 0, { lang: 'tr' }),
    tf('lernen', true, { tr: 'öğrenmek' }),
  ),
  summary: [
    '**Fiil**: bir kişinin ne yaptığını anlatan kelime.',
    'Almanca fiiller sözlükte çoğu zaman **-en** ile biter: `essen`, `trinken`, `schlafen` …',
    'Fiiller küçük harfle yazılır.',
    '`gehen` = gitmek, `kommen` = gelmek',
  ],
});

// ---------------------------------------------------------------------------
const sifat = lesson({
  id: 'b-sifat',
  title: 'Nasıl? – Sıfatlar',
  goal: 'Bir şeyin nasıl olduğunu anlatan kelimeleri – sıfatları – öğreneceksin.',
  intro: [
    'Üçüncü yapı taşı: **sıfat**. Sıfatlar bir şeyin nasıl olduğunu anlatır: büyük, küçük, sıcak, soğuk…',
    'Renkleri hatırlıyor musun? Renkler de birer sıfattır!',
  ],
  words: [
    adj('klein', 'klein', 'küçük', { ok: 'klayn', cat: 'boyut' }),
    adj('alt', 'alt', 'yaşlı / eski', { ok: 'alt', cat: 'yas' }),
    adj('jung', 'jung', 'genç', { ok: 'yung', cat: 'yas' }),
    adj('neu', 'neu', 'yeni', { ok: 'noy', em: '✨', cat: 'yas' }),
    adj('heiss', 'heiß', 'sıcak', { ok: 'hays', em: '🔥', cat: 'isi' }),
    adj('kalt', 'kalt', 'soğuk', { ok: 'kalt', em: '🥶', cat: 'isi' }),
    adj('schoen', 'schön', 'güzel', { ok: 'şön', em: '🌸', cat: 'durum' }),
  ],
  reuse: ['gross', 'gut', 'schlecht', 'muede'],
  skills: [{ id: 'sifat', title: 'Sıfatları tanımak ve kullanmak', type: 'grammar' }],
  explain: [
    {
      title: 'Sıfat nedir?',
      text: [
        'Bir şeyin **nasıl** olduğunu anlatan kelimeye **sıfat** denir.',
        'Türkçe örnekler: **büyük** ev, **küçük** çocuk, **sıcak** çay.',
        'Kendine sor: **Nasıl?** “Çay nasıl?” – “Sıcak.” → **sıcak** bir sıfattır.',
      ],
    },
    {
      title: 'Zıt anlamlılar',
      text: ['Sıfatları zıt çiftler halinde öğrenmek kolaydır:'],
      pairs: [
        { tr: 'büyük ↔ küçük', de: 'groß ↔ klein' },
        { tr: 'iyi ↔ kötü', de: 'gut ↔ schlecht' },
        { tr: 'sıcak ↔ soğuk', de: 'heiß ↔ kalt' },
        { tr: 'yaşlı ↔ genç', de: 'alt ↔ jung' },
        { tr: 'eski ↔ yeni', de: 'alt ↔ neu' },
      ],
    },
    {
      title: '`alt` kelimesinin iki anlamı',
      text: [
        'İnsanlar için `alt` = **yaşlı**. Tersi: `jung` (genç).',
        'Eşyalar için `alt` = **eski**. Tersi: `neu` (yeni).',
      ],
      examples: [
        { de: 'Der Mann ist alt.', tr: 'Adam yaşlı.' },
        { de: 'Das Auto ist alt.', tr: 'Araba eski.' },
        { de: 'Das Auto ist neu.', tr: 'Araba yeni.' },
      ],
    },
    {
      title: 'Sıfat cümlede',
      text: ['Renklerde gördüğün gibi, sıfatı `ist` ile kullanırız:'],
      examples: [
        { de: 'Der Tee ist heiß.', tr: 'Çay sıcak.', em: '🍵' },
        { de: 'Das Wasser ist kalt.', tr: 'Su soğuk.', em: '💧' },
        { de: 'Die Stadt ist schön.', tr: 'Şehir güzel.' },
      ],
      tip: 'Sıfatlar küçük harfle yazılır: `klein`, `schön`, `rot`.',
    },
  ],
  practice: ex(
    pick('`groß` kelimesinin tersi hangisi?', ['klein', 'alt', 'neu'], 0),
    pick('`heiß` kelimesinin tersi hangisi?', ['kalt', 'schön', 'jung'], 0),
    pick('`jung` kelimesinin tersi hangisi?', ['alt', 'neu', 'klein'], 0),
    pick('`neu` kelimesinin tersi hangisi?', ['alt', 'jung', 'kalt'], 0),
    pick('`gut` kelimesinin tersi hangisi?', ['schlecht', 'schön', 'groß'], 0),
    gap('Der Tee ist ___.', ['heiß', 'jung', 'neu'], 0, 'Çay sıcak.'),
    gap('Das Baby ist ___.', ['klein', 'alt', 'kalt'], 0, 'Bebek küçük.'),
    gap('Der Opa ist ___.', ['alt', 'neu', 'klein'], 0, 'Dede yaşlı.'),
    meaning('Das Auto ist neu.', ['Araba yeni.', 'Araba eski.', 'Araba güzel.'], 0),
    meaning('Die Milch ist kalt.', ['Süt soğuk.', 'Süt sıcak.', 'Su soğuk.'], 0),
    pick('Hangisi bir sıfat?', ['schön', 'Schule', 'schlafen'], 0),
    tf('Das Wasser ist kalt.', true, { tr: 'Su soğuk.' }),
    order('Die Stadt ist schön.', 'Şehir güzel.'),
  ),
  review: ex(
    gap('Der Kaffee ist ___.', ['heiß', 'jung', 'klein'], 0, 'Kahve sıcak.'),
    match('Zıt anlamlıları eşleştir.', [
      ['groß', { de: 'klein' }],
      ['jung', { de: 'alt' }],
      ['heiß', { de: 'kalt' }],
    ]),
  ),
  test: ex(
    gap('Die Oma ist ___.', ['alt', 'neu', 'kalt'], 0, 'Büyükanne yaşlı.'),
    meaning('Der Hund ist klein.', ['Köpek küçük.', 'Köpek büyük.', 'Kedi küçük.'], 0),
    pick('Yeni aldığın telefon nasıl?', ['neu', 'alt', 'kalt'], 0),
    pick('Hangisi bir sıfat değil?', ['trinken', 'schön', 'klein'], 0),
    fix('Das Wasser ist Kalt.', ['Das Wasser ist kalt.', 'Das wasser ist kalt.', 'Das Wasser Kalt ist.'], 0, { why: 'Sıfatlar küçük harfle yazılır: `kalt`.' }),
  ),
  summary: [
    '**Sıfat**: bir şeyin nasıl olduğunu anlatır.',
    'Zıtlar: `groß` – `klein`, `heiß` – `kalt`, `alt` – `jung` / `neu`, `gut` – `schlecht`',
    '`alt` = yaşlı (insan) veya eski (eşya)',
    'Sıfatlar küçük harfle yazılır: `Der Tee ist heiß.`',
  ],
});

export const CH3: ChapterDef = {
  id: 'b3',
  title: 'Kelime türleri',
  description: 'Dilin yapı taşları: isimler, fiiller ve sıfatlar. Türkçe örneklerle, kolayca.',
  topics: [
    { id: 'b3-1', title: 'İsimler ve artikeller', lessons: [isim] },
    { id: 'b3-2', title: 'Fiiller', lessons: [fiil] },
    { id: 'b3-3', title: 'Sıfatlar', lessons: [sifat] },
  ],
};
