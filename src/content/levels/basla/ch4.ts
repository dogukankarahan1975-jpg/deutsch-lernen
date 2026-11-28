// Başlangıç – Bölüm 4: İlk cümleler (Das ist …, ich bin, du bist, er/sie ist, kurze Texte)
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adj, adv, compare, err, ex, gap, match, meaning, order, other, phrase, pick, pron, read, situation, tf, translate } from '../../helpers';

// ---------------------------------------------------------------------------
const dasIst = lesson({
  id: 'b-das-ist',
  title: 'Bu ne? – Das ist …',
  goal: '“Bu …” diye bir şey göstermeyi ve “Bu ne?” diye sormayı öğreneceksin.',
  intro: [
    'Artık birçok kelime biliyorsun. Şimdi bu kelimelerle ilk cümlelerini kuracaksın!',
    'İlk cümle kalıbı çok kolay: `Das ist …` = **Bu …**',
  ],
  words: [
    phrase('das-ist', 'Das ist …', 'Bu … / Bu …dır', { ok: 'das ist', cat: 'kalip' }),
    phrase('was-ist-das', 'Was ist das?', 'Bu ne?', { ok: 'vas ist das', cat: 'soru' }),
    other('ein', 'ein', 'bir (der ve das ile)', { ok: 'ayn', cat: 'artikel' }),
    other('eine', 'eine', 'bir (die ile)', { ok: 'ayne', cat: 'artikel' }),
    adv('hier', 'hier', 'burada', { ok: 'hiir', cat: 'yer-zarf' }),
    other('und', 'und', 've', { ok: 'unt', cat: 'baglac' }),
  ],
  reuse: ['hund', 'katze', 'buch', 'auto', 'stuhl'],
  skills: [{ id: 'das-ist', title: 'Das ist … / ein – eine', type: 'grammar' }],
  explain: [
    {
      title: '`Das ist …` = Bu …',
      text: ['Bir şeyi veya birini göstermek için `Das ist …` deriz. Türkçede: **Bu …** veya **Bu …dır**.'],
      examples: [
        { de: 'Das ist Anna.', tr: 'Bu Anna.' },
        { de: 'Das ist Herr Müller.', tr: 'Bu Bay Müller.' },
        { de: 'Das ist Wasser.', tr: 'Bu su.', em: '💧' },
      ],
    },
    {
      title: 'Bu ne? – `Was ist das?`',
      text: ['Bir şeyin adını bilmiyorsan sorarsın: `Was ist das?` = **Bu ne?**', '`was` = **ne**.'],
      examples: [{ de: '– Was ist das? – Das ist Käse.', tr: '– Bu ne? – Bu peynir.', em: '🧀' }],
    },
    {
      title: '`ein` ve `eine` = bir',
      text: [
        'Türkçede **bir masa**, **bir lamba** deriz. **bir** hep aynıdır.',
        'Almancada **bir** iki şekilde olur: `ein` veya `eine`. Hangisi olacağını artikel söyler:',
      ],
      table: {
        head: ['Artikel', 'bir', 'Örnek'],
        rows: [
          ['der', 'ein', 'ein Tisch'],
          ['das', 'ein', 'ein Buch'],
          ['die', 'eine', 'eine Lampe'],
        ],
        deCols: [0, 1, 2],
      },
      tip: 'Kolay kural: **die** kelimelerinde `eine`, **der** ve **das** kelimelerinde `ein`.',
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Das ist ein Hund.', tr: 'Bu bir köpek.', em: '🐕' },
        { de: 'Das ist eine Katze.', tr: 'Bu bir kedi.', em: '🐈' },
        { de: 'Das ist ein Auto.', tr: 'Bu bir araba.', em: '🚗' },
      ],
      warn: '`eine` sadece **die** kelimeleriyle kullanılır: `eine Lampe`, `eine Katze`. `der Tisch` olduğu için `ein Tisch` denir.',
    },
    {
      title: '`hier` = burada',
      text: ['`Hier ist …` = **İşte …** / **… burada**.'],
      examples: [
        { de: 'Hier ist das Telefon.', tr: 'İşte telefon. / Telefon burada.' },
        { de: 'Hier ist ein Stuhl.', tr: 'İşte bir sandalye.' },
        { de: 'Das ist Brot und das ist Käse.', tr: 'Bu ekmek, bu da peynir.' },
      ],
    },
  ],
  practice: ex(
    pick('Resimde ne var? 🐕', ['Das ist ein Hund.', 'Das ist eine Hund.', 'Das ist ein Katze.'], 0),
    gap('Das ist ___ Lampe.', ['eine', 'ein'], 0, 'Bu bir lamba.', { why: '`die Lampe` → `eine`.' }),
    gap('Das ist ___ Tisch.', ['ein', 'eine'], 0, 'Bu bir masa.', { why: '`der Tisch` → `ein`.' }),
    gap('Das ist ___ Buch.', ['ein', 'eine'], 0, 'Bu bir kitap.', { why: '`das Buch` → `ein`.' }),
    gap('Das ist ___ Katze.', ['eine', 'ein'], 0, 'Bu bir kedi.', { why: '`die Katze` → `eine`.' }),
    gap('Das ist ___ Bett.', ['ein', 'eine'], 0, 'Bu bir yatak.', { why: '`das Bett` → `ein`.' }),
    gap('Das ist ___ Tür.', ['eine', 'ein'], 0, 'Bu bir kapı.', { why: '`die Tür` → `eine`.' }),
    meaning('Was ist das?', ['Bu ne?', 'Bu kim?', 'Bu nerede?'], 0),
    meaning('Das ist ein Apfel.', ['Bu bir elma.', 'Bu bir muz.', 'Elma kırmızı.'], 0),
    order('Das ist eine Banane.', 'Bu bir muz.'),
    order('Was ist das?', 'Bu ne?'),
    err('Das ist eine Stuhl.', 2, 'ein', 'Bu bir sandalye.', '`der Stuhl` → `ein Stuhl`.'),
    tf('Das ist ein Auto.', true, { em: '🚗' }),
    tf('Das ist eine Tomate.', false, { em: '🍎' }, { why: '🍎 bir elma: `Das ist ein Apfel.`' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Ayşe', de: 'Was ist das?' },
          { who: 'Anna', de: 'Das ist Käse.' },
          { who: 'Ayşe', de: 'Und was ist das?' },
          { who: 'Anna', de: 'Das ist Brot.' },
        ],
      },
      [{ q: 'Anna neleri gösteriyor?', opts: ['Peynir ve ekmek', 'Su ve ekmek', 'Peynir ve süt'], a: 0 }],
    ),
    gap('Hier ist ___ Telefon.', ['ein', 'eine'], 0, 'İşte bir telefon.'),
  ),
  test: ex(
    gap('Das ist ___ Schule.', ['eine', 'ein'], 0, 'Bu bir okul.'),
    gap('Das ist ___ Fenster.', ['ein', 'eine'], 0, 'Bu bir pencere.'),
    translate('Bu bir araba.', ['Das ist ein Auto.', 'Das ist eine Auto.', 'Das ein Auto ist.'], 0),
    situation('Bir şeyin adını bilmiyorsun. Ne sorarsın?', ['Was ist das?', "Wie geht's?", 'Das ist was?'], 0),
    tf('Das ist eine Lampe.', true, { em: '💡' }),
  ),
  summary: [
    '`Das ist …` = Bu …: `Das ist ein Hund.`',
    '`Was ist das?` = Bu ne?',
    '**bir**: der/das → `ein`, die → `eine`',
    '`Hier ist …` = İşte …',
  ],
});

// ---------------------------------------------------------------------------
const ichBin = lesson({
  id: 'b-ich-bin',
  title: 'Ben … – Ich bin …',
  goal: 'Kendini anlatan ilk cümleyi kuracaksın: Ich bin … (Ben …-im).',
  intro: [
    'Bu derste kendin hakkında konuşmayı öğreneceksin: “Ben Ayşe’yim.”, “Ben yorgunum.”',
    'Bu, Almancanın en önemli cümle kalıplarından biri.',
  ],
  words: [
    other('bin', 'bin', '(ben) …-im / …-ım', { ok: 'bin', cat: 'sein', note: 'Sadece `ich` ile kullanılır: `ich bin`.' }),
    adv('nicht', 'nicht', 'değil', { ok: 'niht', cat: 'olumsuz' }),
    adj('krank', 'krank', 'hasta', { ok: 'krank', em: '🤒', cat: 'durum' }),
    adj('gluecklich', 'glücklich', 'mutlu', { ok: 'glüklih', em: '😊', cat: 'durum' }),
    phrase('zu-hause', 'zu Hause', 'evde', { ok: 'tsu hauze', cat: 'yer-zarf' }),
  ],
  reuse: ['ich', 'muede', 'hier'],
  skills: [{ id: 'ich-bin', title: 'Ich bin … (ben …-im)', type: 'grammar' }],
  explain: [
    {
      title: 'Ne öğreniyoruz?',
      text: [
        'Türkçede kendimizi anlatırken şöyle deriz: **Ben Ayşe’yim.** **Ben yorgunum.**',
        'Bu cümlelerde **-yim**, **-um** gibi ekler var. Bu ekler “ben” demek için kelimenin sonuna gelir.',
      ],
    },
    {
      title: 'Almancada ek yok, ayrı bir kelime var',
      text: ['Almancada kelimenin sonuna ek gelmez. Bunun yerine ayrı bir kelime kullanılır: `bin`.', '`ich` = ben, `bin` = …-im / …-ım.'],
      pairs: [
        { tr: 'Ben Ayşe’yim.', de: 'Ich {bin} Ayşe.' },
        { tr: 'Ben yorgunum.', de: 'Ich {bin} müde.' },
        { tr: 'Ben hastayım.', de: 'Ich {bin} krank.' },
      ],
    },
    {
      title: 'Neden lazım?',
      text: ['Bu kalıpla adını, nasıl hissettiğini ve nerede olduğunu söyleyebilirsin. Doktorda, işte, komşuyla – her yerde lazım.'],
      examples: [
        { de: 'Ich bin hier.', tr: 'Buradayım.' },
        { de: 'Ich bin zu Hause.', tr: 'Evdeyim.' },
        { de: 'Ich bin glücklich.', tr: 'Mutluyum.', em: '😊' },
      ],
    },
    {
      title: 'Sıra önemli',
      text: [
        'Cümlenin sırası: **ich** + **bin** + **…**',
        'Türkçede bu ek sonda olur (yorgun**um**). Almancada `bin` **ikinci sırada** gelir: `Ich bin müde.`',
      ],
      tip: 'Kısaca: Önce **kim?** (`ich`), sonra `bin`, sonra **ne / nasıl / nerede?**',
    },
    {
      title: '**değil**: `nicht`',
      text: ['**değil** demek için `nicht` kelimesini kullanırız. `nicht`, `bin` kelimesinden sonra gelir:'],
      examples: [
        { de: 'Ich bin {nicht} müde.', tr: 'Yorgun değilim.' },
        { de: 'Ich bin {nicht} krank.', tr: 'Hasta değilim.' },
      ],
      warn: 'Sık yapılan hata: `bin` kelimesini unutmak. “Ich müde.” yanlıştır. Doğrusu: `Ich bin müde.` Türkçede ek var, Almancada `bin` şart!',
    },
  ],
  practice: ex(
    gap('Ich ___ Ayşe.', ['bin', 'ist', 'nicht'], 0, 'Ben Ayşe’yim.'),
    gap('Ich bin ___.', ['krank', 'Bett', 'Brot'], 0, 'Ben hastayım.'),
    gap('Ich ___ müde.', ['bin', 'ist', 'ich'], 0, 'Ben yorgunum.'),
    translate('Ben mutluyum.', ['Ich bin glücklich.', 'Ich glücklich.', 'Bin ich glücklich.'], 0),
    translate('Evdeyim.', ['Ich bin zu Hause.', 'Ich bin Haus.', 'Ich zu Hause.'], 0),
    translate('Hasta değilim.', ['Ich bin nicht krank.', 'Ich nicht bin krank.', 'Ich bin krank.'], 0),
    meaning('Ich bin hier.', ['Buradayım.', 'Evdeyim.', 'Ben Ayşe’yim.'], 0),
    meaning('Ich bin nicht müde.', ['Yorgun değilim.', 'Yorgunum.', 'Mutlu değilim.'], 0),
    order('Ich bin müde.', 'Ben yorgunum.'),
    order('Ich bin nicht krank.', 'Hasta değilim.'),
    order('Ich bin zu Hause.', 'Evdeyim.'),
    err('Ich ist müde.', 1, 'bin', 'Ben yorgunum.', '`ich` ile her zaman `bin` kullanılır.'),
    err('Ich bin nein krank.', 2, 'nicht', 'Hasta değilim.', '**değil** = `nicht`. `nein` = hayır.'),
    situation('Doktor soruyor: “Wie geht es Ihnen?” Hastasın. Ne dersin?', ['Ich bin krank.', 'Ich bin glücklich.', 'Ich bin hier.'], 0),
  ),
  review: ex(
    read({ title: 'Ayşe', text: ['Hallo! Ich bin Ayşe.', 'Ich bin zu Hause.', 'Ich bin müde. Ich bin nicht krank.'] }, [
      { q: 'Ayşe nerede?', opts: ['Evde', 'Okulda', 'Doktorda'], a: 0 },
      { q: 'Ayşe hasta mı?', opts: ['Hayır, hasta değil.', 'Evet, hasta.', 'Bilmiyoruz.'], a: 0 },
      { q: 'Ayşe nasıl?', opts: ['Yorgun', 'Mutlu', 'Hasta'], a: 0 },
    ]),
    situation('Telefonda annen soruyor: Neredesin? Evdesin. Ne dersin?', ['Ich bin zu Hause.', 'Ich bin krank.', 'Das ist ein Haus.'], 0),
  ),
  test: ex(
    gap('Ich bin nicht ___.', ['glücklich', 'Tisch', 'danke'], 0, 'Mutlu değilim.'),
    translate('Ben Mehmet’im.', ['Ich bin Mehmet.', 'Ich Mehmet.', 'Ich ist Mehmet.'], 0),
    compare(['Ich bin krank.', 'Ich krank bin.'], 0),
    meaning('Ich bin nicht zu Hause.', ['Evde değilim.', 'Evdeyim.', 'Burada değilim.'], 0),
    situation("İşteki arkadaşın soruyor: “Wie geht's?” Çok yorgunsun. Ne dersin?", ['Ich bin müde.', 'Ich bin glücklich.', 'Ich bin hier.'], 0),
    order('Ich bin nicht müde.', 'Yorgun değilim.'),
  ),
  summary: [
    '`Ich bin …` = Ben …-im: `Ich bin Ayşe.` `Ich bin müde.`',
    '`bin` her zaman `ich` ile kullanılır ve ikinci sırada gelir.',
    '**değil** = `nicht`: `Ich bin nicht krank.`',
    'Yeni kelimeler: `krank`, `glücklich`, `zu Hause`',
  ],
});

// ---------------------------------------------------------------------------
const duBist = lesson({
  id: 'b-du-bist',
  title: 'Sen ve o – du bist, er ist, sie ist',
  goal: '“Sen …sin” ve “O …” cümlelerini kuracaksın. Almancada kadın ve erkek için farklı bir “o” olduğunu göreceksin.',
  intro: [
    'Önceki derste kendini anlattın: `Ich bin müde.`',
    'Şimdi başkalarını anlatacağız: **Sen yorgunsun. O yorgun.** Burada çok önemli bir fark var: Almancada **o** kelimesi kadın ve erkek için farklıdır.',
  ],
  words: [
    pron('du', 'du', 'sen', { ok: 'du', cat: 'kisi-zamir' }),
    other('bist', 'bist', '(sen) …-sin / …-sın', { ok: 'bist', cat: 'sein', note: 'Sadece `du` ile kullanılır: `du bist`.' }),
    pron('er', 'er', 'o (erkek)', { ok: 'er', cat: 'kisi-zamir' }),
    pron('sie', 'sie', 'o (kadın)', { ok: 'zi', cat: 'kisi-zamir' }),
    other('ist', 'ist', '(o) …-dır / …-dir', { ok: 'ist', cat: 'sein', note: '`er` ve `sie` ile kullanılır: `er ist`, `sie ist`.' }),
  ],
  reuse: ['krank', 'gluecklich', 'muede', 'bin'],
  skills: [{ id: 'sein-tekil', title: 'bin – bist – ist (ben, sen, o)', type: 'grammar' }],
  explain: [
    {
      title: 'Kişiler',
      text: ['Türkçede: **ben**, **sen**, **o**. Almancada:'],
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['ben', 'ich'],
          ['sen', 'du'],
          ['o (erkek)', 'er'],
          ['o (kadın)', 'sie'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Kelime kişiye göre değişir',
      text: ['Türkçede ek değişir: ben yorgun**um**, sen yorgun**sun**, o yorgun.', 'Almancada da kelime değişir:'],
      pairs: [
        { tr: 'Ben yorgunum.', de: 'Ich {bin} müde.' },
        { tr: 'Sen yorgunsun.', de: 'Du {bist} müde.' },
        { tr: 'O yorgun. (erkek)', de: 'Er {ist} müde.' },
        { tr: 'O yorgun. (kadın)', de: 'Sie {ist} müde.' },
      ],
      tip: 'Kısaca: `ich` → `bin`, `du` → `bist`, `er` / `sie` → `ist`.',
    },
    {
      title: '`er` ve `sie`: erkek mi, kadın mı?',
      text: ['Türkçede **o** hem kadın hem erkek için kullanılır. Almancada farklıdır:', 'Bir erkek için: `er`. Bir kadın için: `sie`.'],
      examples: [
        { de: 'Mehmet ist hier. Er ist müde.', tr: 'Mehmet burada. O yorgun.' },
        { de: 'Anna ist hier. Sie ist krank.', tr: 'Anna burada. O hasta.' },
      ],
      warn: 'Türkçe konuşanlar sık sık bir erkek için `sie` der. Dikkat: erkek → `er`, kadın → `sie`.',
    },
    {
      title: '`du` = sen',
      text: ['`du` = **sen**. Aile, arkadaş ve çocuklarla kullanılır.'],
      examples: [
        { de: 'Du bist müde.', tr: 'Sen yorgunsun.' },
        { de: 'Du bist nicht krank.', tr: 'Sen hasta değilsin.' },
      ],
    },
    {
      title: 'Adın yerine `er` veya `sie`',
      text: ['Bir kişinin adını tekrar etmek yerine `er` veya `sie` diyebilirsin:'],
      examples: [
        { de: 'Der Opa ist alt. Er ist glücklich.', tr: 'Dede yaşlı. O mutlu.' },
        { de: 'Die Oma ist hier. Sie ist müde.', tr: 'Büyükanne burada. O yorgun.' },
      ],
    },
  ],
  practice: ex(
    match('Kişiyi doğru kelimeyle eşleştir.', [
      ['ich', { de: 'bin' }],
      ['du', { de: 'bist' }],
      ['er', { de: 'ist' }],
    ]),
    gap('Du ___ müde.', ['bist', 'bin', 'ist'], 0, 'Sen yorgunsun.'),
    gap('Er ___ krank.', ['ist', 'bist', 'bin'], 0, 'O hasta.'),
    gap('Sie ___ glücklich.', ['ist', 'bin', 'bist'], 0, 'O mutlu.'),
    gap('Ich ___ hier.', ['bin', 'ist', 'bist'], 0, 'Buradayım.'),
    gap('Mehmet ist hier. ___ ist müde.', ['Er', 'Sie', 'Du'], 0, 'Mehmet burada. O yorgun.'),
    gap('Anna ist zu Hause. ___ ist krank.', ['Sie', 'Er', 'Ich'], 0, 'Anna evde. O hasta.'),
    gap('Die Mutter ist hier. ___ ist glücklich.', ['Sie', 'Er', 'Du'], 0, 'Anne burada. O mutlu.'),
    meaning('Du bist nicht krank.', ['Sen hasta değilsin.', 'Ben hasta değilim.', 'O hasta değil.'], 0),
    meaning('Er ist zu Hause.', ['O evde.', 'Sen evdesin.', 'Ben evdeyim.'], 0),
    order('Du bist glücklich.', 'Sen mutlusun.'),
    order('Sie ist nicht müde.', 'O yorgun değil.'),
    err('Du bin müde.', 1, 'bist', 'Sen yorgunsun.', '`du` ile `bist` kullanılır.'),
    err('Ali ist krank. Sie ist zu Hause.', 3, 'Er', 'Ali hasta. O evde.', 'Ali bir erkek, bu yüzden `er`.'),
  ),
  review: ex(
    read({ text: ['Das ist Mehmet. Er ist alt.', 'Das ist Elif. Sie ist jung.', 'Elif ist glücklich. Mehmet ist müde.'] }, [
      { q: 'Kim yaşlı?', opts: ['Mehmet', 'Elif', 'İkisi de'], a: 0 },
      { q: 'Elif nasıl?', opts: ['Genç ve mutlu', 'Yaşlı ve yorgun', 'Genç ve hasta'], a: 0 },
    ]),
    gap('Der Junge ist klein. ___ ist glücklich.', ['Er', 'Sie', 'Ich'], 0, 'Erkek çocuk küçük. O mutlu.'),
  ),
  test: ex(
    gap('Die Frau ist hier. ___ ist müde.', ['Sie', 'Er', 'Du'], 0, 'Kadın burada. O yorgun.'),
    gap('Du ___ zu Hause.', ['bist', 'ist', 'bin'], 0, 'Sen evdesin.'),
    translate('O (erkek) hasta.', ['Er ist krank.', 'Sie ist krank.', 'Er bist krank.'], 0),
    translate('Sen mutlusun.', ['Du bist glücklich.', 'Du ist glücklich.', 'Ich bin glücklich.'], 0),
    compare(['Sie ist müde.', 'Sie bist müde.'], 0),
    tf('Er ist müde.', true, { tr: 'O (erkek) yorgun.' }),
  ),
  summary: [
    '`ich` **bin** – `du` **bist** – `er` / `sie` **ist**',
    '`er` = o (erkek), `sie` = o (kadın)',
    '`Du bist müde.` = Sen yorgunsun.',
    'Kişinin adı yerine `er` veya `sie` kullanılabilir.',
  ],
});

// ---------------------------------------------------------------------------
const okuma = lesson({
  id: 'b-okuma',
  title: 'Kısa metinleri anlamak',
  goal: 'Öğrendiğin kelimelerle kısa Almanca metinleri okuyup anlayacaksın.',
  intro: [
    'Tebrikler! Artık birçok kelime ve ilk cümle kalıplarını biliyorsun.',
    'Bu derste kısa metinler okuyacağız. Her metinde sadece bildiğin kelimeler var. Acele etme, yavaş yavaş oku.',
  ],
  words: [
    adv('auch', 'auch', 'de / da (ben de)', { ok: 'auh', cat: 'baglac' }),
    other('aber', 'aber', 'ama', { ok: 'abır', cat: 'baglac' }),
    other('oder', 'oder', 'veya / mı … mı', { ok: 'odır', cat: 'baglac' }),
    adv('sehr', 'sehr', 'çok', { ok: 'zeer', cat: 'derece' }),
  ],
  reuse: ['ich', 'du', 'er', 'sie', 'und'],
  skills: [{ id: 'okuma-1', title: 'Kısa metinleri anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Cümleleri bağlayan kelimeler',
      text: ['Kısa cümleleri birbirine bağlamak için küçük kelimeler kullanırız:'],
      pairs: [
        { tr: 've', de: 'und' },
        { tr: 'ama', de: 'aber' },
        { tr: 'veya', de: 'oder' },
        { tr: 'de / da', de: 'auch' },
      ],
      examples: [
        { de: 'Ich bin müde und krank.', tr: 'Yorgunum ve hastayım.' },
        { de: 'Ich bin müde, aber glücklich.', tr: 'Yorgunum ama mutluyum.' },
        { de: 'Tee oder Kaffee?', tr: 'Çay mı, kahve mi?' },
        { de: 'Ich bin auch müde.', tr: 'Ben de yorgunum.' },
      ],
    },
    {
      title: '`sehr` = çok',
      text: ['`sehr` bir sıfatı güçlendirir: `sehr gut` = çok iyi.'],
      examples: [
        { de: 'Der Tee ist sehr heiß.', tr: 'Çay çok sıcak.' },
        { de: 'Die Stadt ist sehr schön.', tr: 'Şehir çok güzel.' },
      ],
    },
    {
      title: 'Bir metni nasıl okumalı?',
      text: [
        '1. Önce metni bir kez oku. Bütün kelimeleri anlamak zorunda değilsin.',
        '2. Bildiğin kelimeleri bul: kişiler, eşyalar, renkler…',
        '3. Sonra soruyu oku ve cevabı metinde ara.',
      ],
      tip: 'Büyük harfle başlayan kelimeler isimdir. Onlar sana metnin ne hakkında olduğunu söyler.',
    },
  ],
  practice: ex(
    read({ title: 'Ayşe', text: ['Das ist Ayşe.', 'Ayşe ist zu Hause.', 'Sie ist müde, aber glücklich.'] }, [
      { q: 'Ayşe nerede?', opts: ['Evde', 'Okulda', 'Otelde'], a: 0 },
      { q: 'Ayşe nasıl?', opts: ['Yorgun ama mutlu', 'Hasta', 'Mutlu değil'], a: 0 },
    ]),
    read({ title: 'Mutfakta', text: ['Hier ist ein Tisch.', 'Das ist Brot und das ist Käse.', 'Der Tee ist sehr heiß.'] }, [
      { q: 'Masada ne var?', opts: ['Ekmek ve peynir', 'Elma ve muz', 'Et ve pilav'], a: 0 },
      { q: 'Çay nasıl?', opts: ['Çok sıcak', 'Soğuk', 'Güzel'], a: 0 },
    ]),
    read({ title: 'Bir aile', text: ['Das ist Herr Kaya. Er ist der Vater.', 'Das ist Frau Kaya. Sie ist die Mutter.', 'Das ist Can. Er ist das Kind. Er ist klein.'] }, [
      { q: 'Can kim?', opts: ['Çocuk', 'Baba', 'Dede'], a: 0 },
      { q: 'Frau Kaya kim?', opts: ['Anne', 'Abla', 'Büyükanne'], a: 0 },
    ]),
    meaning('Ich bin auch müde.', ['Ben de yorgunum.', 'Ben yorgun değilim.', 'Sen de yorgunsun.'], 0),
    meaning('Tee oder Kaffee?', ['Çay mı, kahve mi?', 'Çay ve kahve.', 'Çay değil, kahve.'], 0),
    gap('Ich bin müde, ___ glücklich.', ['aber', 'oder', 'auch'], 0, 'Yorgunum ama mutluyum.'),
    gap('Der Kaffee ist ___ heiß.', ['sehr', 'oder', 'und'], 0, 'Kahve çok sıcak.'),
    order('Die Stadt ist sehr schön.', 'Şehir çok güzel.'),
    tf('Ich bin auch krank.', true, { tr: 'Ben de hastayım.' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Anna', de: "Hallo, Elif! Wie geht's?" },
          { who: 'Elif', de: 'Nicht so gut. Ich bin krank.' },
          { who: 'Anna', de: 'Ich bin auch krank.' },
        ],
      },
      [
        { q: 'Elif nasıl?', opts: ['Hasta', 'Çok iyi', 'Mutlu'], a: 0 },
        { q: 'Anna nasıl?', opts: ['O da hasta', 'İyi', 'Yorgun değil'], a: 0 },
      ],
    ),
    gap('Wasser ___ Tee?', ['oder', 'aber', 'sehr'], 0, 'Su mu, çay mı?'),
  ),
  test: ex(
    read({ title: 'Bir mesaj', text: ['Hallo Mehmet!', 'Ich bin krank und sehr müde.', 'Ich bin zu Hause.', 'Tschüss, Ayşe'] }, [
      { q: 'Ayşe neden evde?', opts: ['Hasta ve çok yorgun', 'Çok mutlu', 'Misafiri var'], a: 0 },
      { q: 'Mesajı kim yazdı?', opts: ['Ayşe', 'Mehmet', 'Anna'], a: 0 },
    ]),
    meaning('Das Auto ist alt, aber gut.', ['Araba eski ama iyi.', 'Araba yeni ve iyi.', 'Araba eski ve kötü.'], 0),
    compare(['Ich bin auch müde.', 'Ich auch bin müde.'], 0),
    tf('Die Milch ist sehr kalt.', true, { tr: 'Süt çok soğuk.' }),
  ),
  summary: ['`und` = ve, `aber` = ama, `oder` = veya, `auch` = de / da', '`sehr` = çok: `sehr schön`', 'Okurken önce bildiğin kelimeleri bul.'],
});

export const CH4: ChapterDef = {
  id: 'b4',
  title: 'İlk cümleler',
  description: 'İlk Almanca cümlelerini kuruyor ve anlıyorsun: Bu ne? Ben kimim? O nasıl?',
  topics: [
    { id: 'b4-1', title: 'Bu ne?', lessons: [dasIst] },
    { id: 'b4-2', title: 'Ben, sen, o', lessons: [ichBin, duBist] },
    { id: 'b4-3', title: 'Kısa metinleri anlamak', lessons: [okuma] },
  ],
};
