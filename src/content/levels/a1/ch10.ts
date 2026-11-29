// A1 – Bölüm 10: Giyim (Kleidung, Kleidung kaufen)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const kleidung = lesson({
  id: 'a1-kleidung',
  title: 'Kıyafetler',
  goal: 'Kıyafetlerin adlarını, renklerini ve `tragen` (giymek) fiilini öğreneceksin.',
  intro: ['Pantolon, elbise, ceket, ayakkabı… Kıyafet kelimeleri alışverişte ve günlük hayatta çok lazım.', 'Bu derste kıyafetleri ve renklerini anlatmayı öğreneceksin.'],
  words: [
    noun('hose', 'die', 'Hose', 'pantolon', { ok: 'hooze', em: '👖', pl: 'Hosen', cat: 'giyim' }),
    noun('hemd', 'das', 'Hemd', 'gömlek', { ok: 'hemt', em: '👔', pl: 'Hemden', cat: 'giyim' }),
    noun('kleid', 'das', 'Kleid', 'elbise', { ok: 'klayt', em: '👗', pl: 'Kleider', cat: 'giyim' }),
    noun('rock', 'der', 'Rock', 'etek', { ok: 'rok', pl: 'Röcke', cat: 'giyim' }),
    noun('jacke', 'die', 'Jacke', 'ceket / mont', { ok: 'yake', em: '🧥', pl: 'Jacken', cat: 'giyim' }),
    noun('pullover', 'der', 'Pullover', 'kazak', { ok: 'puloovır', pl: 'Pullover', cat: 'giyim' }),
    noun('t-shirt', 'das', 'T-Shirt', 'tişört', { ok: 'tii-şört', em: '👕', pl: 'T-Shirts', cat: 'giyim' }),
    noun('schuh', 'der', 'Schuh', 'ayakkabı', { ok: 'şuu', em: '👞', pl: 'Schuhe', cat: 'giyim' }),
    noun('kopftuch', 'das', 'Kopftuch', 'başörtüsü', { ok: 'kopftuuh', em: '🧕', pl: 'Kopftücher', cat: 'giyim' }),
    verb('tragen', 'tragen', 'giymek / taşımak', { ok: 'traagın', forms: ['trage', 'trägst', 'trägt'] }),
  ],
  reuse: ['rot', 'blau', 'schwarz', 'gruen', 'weiss'],
  skills: [{ id: 'kleidung', title: 'Kıyafetler ve renkler', type: 'vocab' }],
  explain: [
    {
      title: 'Kıyafetler',
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['pantolon', 'die Hose'],
          ['gömlek', 'das Hemd'],
          ['elbise', 'das Kleid'],
          ['etek', 'der Rock'],
          ['ceket / mont', 'die Jacke'],
          ['kazak', 'der Pullover'],
          ['tişört', 'das T-Shirt'],
          ['ayakkabı', 'der Schuh'],
          ['başörtüsü', 'das Kopftuch'],
        ],
        deCols: [1],
      },
      tip: 'Ayakkabılar genelde çift olduğu için çoğul söylenir: `die Schuhe`.',
    },
    {
      title: 'Ne renk?',
      text: ['Renk kelimeleri `ist` / `sind` ile kullanılınca değişmez.'],
      examples: [
        { de: 'Die Hose ist blau.', tr: 'Pantolon mavi.' },
        { de: 'Das Kleid ist rot.', tr: 'Elbise kırmızı.' },
        { de: 'Die Schuhe sind schwarz.', tr: 'Ayakkabılar siyah.' },
      ],
    },
    {
      title: '`tragen`: giymek',
      text: ['`tragen` = giymek (ve taşımak). `du` ve `er / sie` ile **a → ä** olur, tıpkı `fahren` gibi.'],
      table: {
        head: ['kim?', 'tragen'],
        rows: [
          ['ich', 'trage'],
          ['du', 'trägst'],
          ['er / sie', 'trägt'],
        ],
        deCols: [0, 1],
      },
      examples: [
        { de: 'Ich trage heute eine Jacke.', tr: 'Bugün ceket giyiyorum.' },
        { de: 'Er trägt ein Hemd.', tr: 'O bir gömlek giyiyor.' },
        { de: 'Sie trägt ein Kopftuch.', tr: 'O başörtüsü takıyor.' },
      ],
      warn: '`der` kelimelerde `einen`: `Ich trage einen Pullover.`',
    },
  ],
  practice: ex(
    pick('👖 Bu ne?', ['die Hose', 'das Hemd', 'der Rock'], 0),
    pick('👗 Bu ne?', ['das Kleid', 'die Jacke', 'der Schuh'], 0),
    gap('Die Schuhe ___ schwarz.', ['sind', 'ist', 'bin'], 0, 'Ayakkabılar siyah.'),
    gap('Sie ___ ein Kopftuch.', ['trägt', 'trage', 'trägst'], 0, 'O başörtüsü takıyor.'),
    gap('Ich trage ___ Pullover.', ['einen', 'eine', 'ein'], 0, 'Bir kazak giyiyorum.'),
    meaning('Er trägt ein Hemd.', ['O bir gömlek giyiyor.', 'O bir gömlek alıyor.', 'O bir tişört giyiyor.'], 0),
    match('Eşleştir.', [
      ['die Hose', 'pantolon'],
      ['das Hemd', 'gömlek'],
      ['der Rock', 'etek'],
      ['der Pullover', 'kazak'],
    ]),
    read({ text: ['Heute ist es kalt.', 'Elif trägt eine Jacke und einen Pullover.', 'Die Jacke ist grün.', 'Ihre Schuhe sind braun.'] }, [
      { q: 'Bugün hava nasıl?', opts: ['Soğuk', 'Sıcak', 'Güzel'], a: 0 },
      { q: 'Elif’in ceketi ne renk?', opts: ['Yeşil', 'Kahverengi', 'Mavi'], a: 0 },
      { q: 'Elif’in ayakkabıları ne renk?', opts: ['Kahverengi', 'Yeşil', 'Siyah'], a: 0 },
    ]),
    order('Ich trage heute eine Jacke.', 'Bugün ceket giyiyorum.'),
    err('Du trägt eine Hose.', 1, 'trägst', 'Sen pantolon giyiyorsun.', '`du` ile `trägst` kullanılır.'),
    typeIn('Almanca yaz: ayakkabı', ['Schuh', 'der Schuh'], { tr: 'ayakkabı' }),
  ),
  review: ex(
    tf('Die Hose ist blau.', true, { tr: 'Pantolon mavi.' }),
    gap('Was ___ du heute?', ['trägst', 'trägt', 'trage'], 0, 'Bugün ne giyiyorsun?'),
  ),
  test: ex(
    pick('`der Rock` ne demek?', ['etek', 'kazak', 'ceket'], 0, { lang: 'tr' }),
    translate('Elbise kırmızı.', ['Das Kleid ist rot.', 'Der Kleid ist rot.', 'Das Kleid sind rot.'], 0),
    gap('Er ___ ein T-Shirt.', ['trägt', 'trägst', 'trage'], 0, 'O bir tişört giyiyor.'),
    meaning('Die Schuhe sind neu.', ['Ayakkabılar yeni.', 'Ayakkabılar eski.', 'Ayakkabılar pahalı.'], 0),
    compare(['Ich trage einen Rock.', 'Ich trage ein Rock.'], 0),
    typeIn('Almanca yaz: pantolon', ['Hose', 'die Hose'], { tr: 'pantolon' }),
  ),
  summary: [
    '`die Hose`, `das Hemd`, `das Kleid`, `der Rock`, `die Jacke`, `der Pullover`, `das T-Shirt`, `der Schuh`, `das Kopftuch`',
    '`Die Hose ist blau.` – `Die Schuhe sind schwarz.`',
    '`tragen`: `ich trage`, `du trägst`, `er / sie trägt`',
  ],
});

// ---------------------------------------------------------------------------
const kaufen = lesson({
  id: 'a1-kleidung-kaufen',
  title: 'Kıyafet almak',
  goal: 'Mağazada beden ve renk söylemeyi, “fazla büyük”, “beğendim” demeyi öğreneceksin.',
  intro: ['Mağazada satıcı beden ve renk sorar. Kıyafet olmazsa bunu söylemek gerekir.', 'Bu derste kıyafet alırken kullanılan cümleleri öğreneceksin.'],
  words: [
    noun('groesse', 'die', 'Größe', 'beden', { ok: 'gröse', em: '📏', pl: 'Größen' }),
    noun('farbe', 'die', 'Farbe', 'renk', { ok: 'farbe', em: '🎨', pl: 'Farben' }),
    adj('lang', 'lang', 'uzun', { ok: 'lang' }),
    adj('kurz', 'kurz', 'kısa', { ok: 'kurts' }),
    phrase('zu-gross', 'zu groß', 'fazla büyük', { ok: 'tsu groos' }),
    phrase('zu-klein', 'zu klein', 'fazla küçük', { ok: 'tsu klayn' }),
    phrase('gefaellt-mir', 'Das gefällt mir.', 'Bunu beğendim.', { ok: 'das gefelt miir' }),
  ],
  reuse: ['passen', 'moechte', 'kosten', 'nehmen', 'gross', 'klein'],
  skills: [{ id: 'kleidung-kaufen', title: 'Kıyafet almak (Größe, zu groß, gefällt mir)', type: 'communication' }],
  explain: [
    {
      title: 'Mağazada',
      examples: [
        { de: '– Guten Tag! Was möchten Sie?', tr: '– İyi günler! Ne istersiniz?' },
        { de: '– Ich möchte eine Hose.', tr: '– Bir pantolon istiyorum.' },
        { de: '– Welche Größe haben Sie?', tr: '– Bedeniniz kaç?' },
        { de: '– Größe 40.', tr: '– 40 beden.' },
        { de: '– Welche Farbe?', tr: '– Hangi renk?' },
        { de: '– Schwarz, bitte.', tr: '– Siyah, lütfen.' },
      ],
    },
    {
      title: 'Olmadı: `zu groß`, `zu klein`',
      text: ['`zu` = fazla, gereğinden çok. `zu groß` = fazla büyük, yani bana olmuyor.'],
      examples: [
        { de: 'Die Hose ist zu lang.', tr: 'Pantolon fazla uzun.' },
        { de: 'Die Jacke ist zu klein.', tr: 'Ceket fazla küçük.' },
        { de: 'Der Rock ist zu kurz.', tr: 'Etek fazla kısa.' },
        { de: 'Das Hemd passt gut.', tr: 'Gömlek tam oldu.' },
        { de: 'Die Schuhe passen nicht.', tr: 'Ayakkabılar olmuyor.' },
      ],
      tip: '`groß` ↔ `klein`, `lang` ↔ `kurz`. Çoğulda `passen`: `Die Schuhe passen.`',
    },
    {
      title: 'Beğendim mi?',
      examples: [
        { de: 'Das gefällt mir.', tr: 'Bunu beğendim.' },
        { de: 'Das gefällt mir nicht.', tr: 'Bunu beğenmedim.' },
        { de: 'Ich nehme die Jacke.', tr: 'Ceketi alıyorum.' },
        { de: 'Was kostet der Pullover?', tr: 'Kazak kaç para?' },
      ],
      tip: 'Mağazada `Ich nehme …` = … alıyorum (satın alıyorum).',
    },
  ],
  practice: ex(
    situation('Mağazada bir pantolon istiyorsun.', ['Ich möchte eine Hose.', 'Ich möchte einen Hose.', 'Ich bin eine Hose.'], 0),
    gap('Der Rock ist zu ___.', ['kurz', 'Größe', 'Farbe'], 0, 'Etek fazla kısa.'),
    meaning('Das gefällt mir nicht.', ['Bunu beğenmedim.', 'Bunu beğendim.', 'Bu bana olmadı.'], 0),
    meaning('Welche Größe haben Sie?', ['Bedeniniz kaç?', 'Hangi rengi istersiniz?', 'Kaç yaşındasınız?'], 0),
    situation('Ceket sana küçük geliyor.', ['Die Jacke ist zu klein.', 'Die Jacke ist zu groß.', 'Die Jacke gefällt mir.'], 0),
    situation('Elbiseyi çok beğendin ve alıyorsun.', ['Das gefällt mir. Ich nehme das Kleid.', 'Das gefällt mir nicht.', 'Das Kleid ist zu lang.'], 0),
    gap('Welche ___? – Blau, bitte.', ['Farbe', 'Größe', 'Hose'], 0, 'Hangi renk? – Mavi, lütfen.'),
    match('Eşleştir.', [
      ['zu groß', 'fazla büyük'],
      ['zu klein', 'fazla küçük'],
      ['lang', 'uzun'],
      ['kurz', 'kısa'],
    ]),
    read(
      {
        dialog: [
          { who: 'Satıcı', de: 'Guten Tag! Was möchten Sie?' },
          { who: 'Fatma', de: 'Ich möchte einen Pullover.' },
          { who: 'Satıcı', de: 'Welche Größe haben Sie?' },
          { who: 'Fatma', de: 'Größe 42.' },
          { who: 'Satıcı', de: 'Und welche Farbe?' },
          { who: 'Fatma', de: 'Grau, bitte. … Der Pullover ist zu groß.' },
          { who: 'Satıcı', de: 'Hier ist Größe 40.' },
          { who: 'Fatma', de: 'Der Pullover passt gut. Das gefällt mir. Was kostet er?' },
          { who: 'Satıcı', de: 'Dreißig Euro.' },
        ],
      },
      [
        { q: 'Fatma ne istiyor?', opts: ['Kazak', 'Ceket', 'Elbise'], a: 0 },
        { q: 'Kazak ne renk?', opts: ['Gri', 'Siyah', 'Mavi'], a: 0 },
        { q: 'Fatma sonunda hangi bedeni alıyor?', opts: ['40', '42', '38'], a: 0 },
        { q: 'Kazak kaç para?', opts: ['30 €', '13 €', '40 €'], a: 0 },
      ],
    ),
    order('Die Hose ist zu lang.', 'Pantolon fazla uzun.'),
    err('Die Schuhe passt nicht.', 2, 'passen', 'Ayakkabılar olmuyor.', 'Çoğulda `passen`: `Die Schuhe passen nicht.`'),
    typeIn('Almanca yaz: renk', ['Farbe', 'die Farbe'], { tr: 'renk' }),
  ),
  review: ex(
    tf('Das gefällt mir.', true, { tr: 'Bunu beğendim.' }),
    gap('Die Hose ___ gut.', ['passt', 'passen', 'nehme'], 0, 'Pantolon tam oldu.'),
  ),
  test: ex(
    pick('`kurz` ne demek?', ['kısa', 'uzun', 'küçük'], 0, { lang: 'tr' }),
    translate('Ceket fazla büyük.', ['Die Jacke ist zu groß.', 'Die Jacke ist groß zu.', 'Die Jacke ist sehr klein.'], 0),
    meaning('Ich nehme das Hemd.', ['Gömleği alıyorum.', 'Gömleği giyiyorum.', 'Gömleği beğenmedim.'], 0),
    situation('Satıcı bedenini soruyor. Bedenin 38.', ['Größe 38.', 'Farbe 38.', 'Ich bin 38.'], 0),
    compare(['Die Schuhe passen nicht.', 'Die Schuhe passt nicht.'], 0),
    typeIn('Almanca yaz: uzun', ['lang'], { tr: 'uzun' }),
  ),
  summary: [
    '`Welche Größe haben Sie?` – `Größe 40.` · `Welche Farbe?` – `Schwarz, bitte.`',
    '`zu groß`, `zu klein`, `zu lang`, `zu kurz` · `Das passt gut.` / `Das passt nicht.`',
    '`Das gefällt mir.` / `Das gefällt mir nicht.` · `Ich nehme die Jacke.`',
  ],
});

export const A1_CH10: ChapterDef = {
  id: 'a1-10',
  title: 'Giyim',
  description: 'Kıyafetler, renkler, beden ve kıyafet almak.',
  topics: [{ id: 'a1-10-1', title: 'Kıyafetler', lessons: [kleidung, kaufen] }],
};
