// A1 – Bölüm 5: Yemek ve alışveriş (möchte, Akkusativ-Einstieg, Preise, Mengen, Einkaufen)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const moechte = lesson({
  id: 'a1-moechte',
  title: 'Ich möchte … – kibarca istemek',
  goal: 'Fırında, kafede ve markette kibarca bir şey istemeyi öğreneceksin: `Ich möchte …`',
  intro: [
    'Türkçede kibarca “… istiyorum” veya “… alabilir miyim?” deriz.',
    'Almancada en kibar ve en kolay yol: `Ich möchte …` Bu kalıbı her gün kullanabilirsin.',
  ],
  words: [
    other('moechte', 'möchte', '(ben) … istiyorum (kibar)', { ok: 'möhte', forms: ['möchtest', 'möchten', 'möchtet'] }),
    noun('broetchen', 'das', 'Brötchen', 'küçük ekmek', { ok: 'bröthın', em: '🥖', pl: 'Brötchen', note: 'Almanya’da kahvaltıda çok yenen küçük, yuvarlak ekmek.' }),
    noun('kuchen', 'der', 'Kuchen', 'kek / pasta', { ok: 'kuuhın', em: '🍰', pl: 'Kuchen' }),
    noun('saft', 'der', 'Saft', 'meyve suyu', { ok: 'zaft', em: '🧃', pl: 'Säfte' }),
    noun('glas', 'das', 'Glas', 'bardak', { ok: 'glaas', pl: 'Gläser' }),
    noun('tasse', 'die', 'Tasse', 'fincan', { ok: 'tase', pl: 'Tassen' }),
    phrase('noch-etwas', 'Noch etwas?', 'Başka bir şey?', { ok: 'noh etvas' }),
    phrase('das-ist-alles', 'Das ist alles.', 'Hepsi bu. / Bu kadar.', { ok: 'das ist ales' }),
  ],
  reuse: ['tee', 'kaffee', 'wasser', 'milch', 'brot'],
  skills: [{ id: 'moechte', title: 'Ich möchte … ile kibarca istemek', type: 'communication' }],
  explain: [
    {
      title: 'Kibarca istemek',
      text: ['Bir şey isterken `Ich möchte …` deriz. Sonuna `bitte` eklersen daha da kibar olur.'],
      pairs: [
        { tr: 'Çay istiyorum.', de: 'Ich {möchte} Tee.' },
        { tr: 'Bir bardak su istiyorum.', de: 'Ich {möchte} ein Glas Wasser.' },
        { tr: 'İki küçük ekmek istiyorum.', de: 'Ich {möchte} zwei Brötchen.' },
      ],
    },
    {
      title: 'Ne istersiniz?',
      examples: [
        { de: 'Was möchten Sie?', tr: 'Ne istersiniz?' },
        { de: 'Was möchtest du?', tr: 'Ne istersin?' },
        { de: 'Möchten Sie Kaffee?', tr: 'Kahve ister misiniz?' },
        { de: 'Ja, gern.', tr: 'Evet, memnuniyetle.' },
      ],
    },
    {
      title: '`möchte`: bütün haller',
      table: {
        head: ['Kişi', 'möchte'],
        rows: [
          ['ich', 'möchte'],
          ['du', 'möchtest'],
          ['er / sie / es', 'möchte'],
          ['wir', 'möchten'],
          ['ihr', 'möchtet'],
          ['sie / Sie', 'möchten'],
        ],
        deCols: [0, 1],
      },
      warn: 'Dikkat: `er möchte`, `sie möchte` – sonunda **t yok**. “er möchtet” yanlış.',
    },
    {
      title: 'Fırında',
      examples: [
        { de: '– Guten Morgen! Was möchten Sie?', tr: '– Günaydın! Ne istersiniz?' },
        { de: '– Ich möchte zwei Brötchen, bitte.', tr: '– İki küçük ekmek istiyorum, lütfen.' },
        { de: '– Noch etwas?', tr: '– Başka bir şey?' },
        { de: '– Nein, danke. Das ist alles.', tr: '– Hayır, teşekkürler. Bu kadar.' },
      ],
      tip: 'Kısa da söyleyebilirsin: `Zwei Brötchen, bitte.` Bu da kibar ve doğrudur.',
    },
  ],
  practice: ex(
    gap('Ich ___ Tee, bitte.', ['möchte', 'möchtest', 'möchten'], 0, 'Çay istiyorum, lütfen.'),
    gap('Was ___ du?', ['möchtest', 'möchte', 'möchten'], 0, 'Ne istersin?'),
    gap('Was ___ Sie?', ['möchten', 'möchtest', 'möchte'], 0, 'Ne istersiniz?'),
    gap('Er ___ ein Glas Wasser.', ['möchte', 'möchtet', 'möchtest'], 0, 'O bir bardak su istiyor.'),
    gap('Ich möchte eine ___ Kaffee.', ['Tasse', 'Glas', 'Brötchen'], 0, 'Bir fincan kahve istiyorum.', { why: '`die Tasse` → `eine Tasse`.' }),
    situation('Fırındasın. İki küçük ekmek istiyorsun.', ['Ich möchte zwei Brötchen, bitte.', 'Ich habe zwei Brötchen.', 'Ich bin zwei Brötchen.'], 0),
    situation('Satıcı soruyor: “Noch etwas?” Başka bir şey istemiyorsun.', ['Nein, danke. Das ist alles.', 'Ja, gern.', 'Wie bitte?'], 0),
    situation('Komşun soruyor: “Möchten Sie Kaffee?” İstiyorsun.', ['Ja, gern!', 'Nein, das ist alles.', 'Ich verstehe nicht.'], 0),
    meaning('Noch etwas?', ['Başka bir şey?', 'Bir kez daha?', 'Bu kadar mı?'], 0),
    meaning('Ich möchte ein Glas Saft.', ['Bir bardak meyve suyu istiyorum.', 'Bir fincan çay istiyorum.', 'Bir bardak su istiyorum.'], 0),
    order('Ich möchte ein Glas Wasser.', 'Bir bardak su istiyorum.'),
    order('Was möchten Sie?', 'Ne istersiniz?'),
    err('Sie möchtet Kuchen.', 1, 'möchte', 'O kek istiyor.', '`er` / `sie` (o) ile `möchte` kullanılır – sonunda t yok.'),
    read(
      {
        dialog: [
          { who: 'Satıcı', de: 'Guten Tag! Was möchten Sie?' },
          { who: 'Ayşe', de: 'Ich möchte drei Brötchen und Kuchen.' },
          { who: 'Satıcı', de: 'Noch etwas?' },
          { who: 'Ayşe', de: 'Nein, danke. Das ist alles.' },
        ],
      },
      [
        { q: 'Ayşe kaç küçük ekmek istiyor?', opts: ['3', '2', '4'], a: 0 },
        { q: 'Ayşe başka bir şey istiyor mu?', opts: ['Hayır', 'Evet, kahve', 'Evet, su'], a: 0 },
      ],
    ),
    typeIn('Fiili yaz (möchte).', ['möchte'], { de: 'Ich ___ Tee.', tr: 'Çay istiyorum.' }),
  ),
  review: ex(
    tf('Ich möchte Kuchen.', true, { tr: 'Kek istiyorum.' }),
    gap('Möchtest du Saft ___ Tee?', ['oder', 'aber', 'auch'], 0, 'Meyve suyu mu, çay mı istersin?'),
  ),
  test: ex(
    situation('Kafede bir fincan çay iste.', ['Eine Tasse Tee, bitte.', 'Ein Tasse Tee, bitte.', 'Eine Glas Tee, bitte.'], 0),
    gap('Wir ___ zwei Tassen Tee.', ['möchten', 'möchtet', 'möchte'], 0, 'İki fincan çay istiyoruz.'),
    translate('Ne istersin?', ['Was möchtest du?', 'Was möchte du?', 'Wer möchtest du?'], 0),
    meaning('Das ist alles.', ['Bu kadar. / Hepsi bu.', 'Hepsi var.', 'Başka bir şey var.'], 0),
    compare(['Er möchte Saft.', 'Er möchtet Saft.'], 0),
    typeIn('Fiili yaz (möchte).', ['möchtest'], { de: 'Was ___ du?', tr: 'Ne istersin?' }),
  ),
  summary: [
    '`Ich möchte …` = … istiyorum (kibar)',
    '`Was möchten Sie?` = Ne istersiniz?',
    '`möchte`: ich möchte, du möchtest, er/sie **möchte**, wir möchten, ihr möchtet, Sie möchten',
    '`Noch etwas?` – `Nein, danke. Das ist alles.`',
  ],
});

// ---------------------------------------------------------------------------
const akkusativ = lesson({
  id: 'a1-akkusativ',
  title: 'einen, den – istediğimiz şey',
  goal: 'Bir şeyi isterken, alırken veya ona sahipken artikelin nasıl değiştiğini öğreneceksin (Akkusativ’e ilk bakış).',
  intro: [
    'Türkçede bir şeyi alırken kelimeye ek gelir: **Elma**yı alıyorum. **Kitab**ı okuyorum.',
    'Almancada da benzer bir değişiklik var. Ama ek kelimeye değil, **artikele** gelir – ve sadece **der** kelimelerinde!',
  ],
  words: [
    noun('loeffel', 'der', 'Löffel', 'kaşık', { ok: 'löfıl', em: '🥄', pl: 'Löffel' }),
    noun('teller', 'der', 'Teller', 'tabak', { ok: 'telır', pl: 'Teller' }),
    noun('salat', 'der', 'Salat', 'salata', { ok: 'zalaat', em: '🥗', pl: 'Salate' }),
    noun('fisch', 'der', 'Fisch', 'balık', { ok: 'fiş', em: '🐟', pl: 'Fische' }),
    other('einen', 'einen', 'bir (der kelimelerinde, istenen şey)', { ok: 'aynın' }),
    other('den', 'den', 'der yerine (istenen şey)', { ok: 'deen' }),
    other('keinen', 'keinen', 'hiç … (der kelimelerinde, istenen şey)', { ok: 'kaynın' }),
    other('meinen', 'meinen', 'benim … (der kelimelerinde, istenen şey)', { ok: 'maynın' }),
  ],
  known: ['esse', 'isst'],
  reuse: ['kaffee', 'apfel', 'hund', 'tee'],
  gen: { article: true },
  skills: [{ id: 'akkusativ-1', title: 'einen, den: istenen şey (Akkusativ)', type: 'grammar' }],
  explain: [
    {
      title: 'Türkçede de var!',
      text: [
        'Türkçede bir şeyi alırken, isterken veya görürken kelimeye ek gelir: **elma**yı, **kitab**ı.',
        'Almancada ek kelimeye değil, **artikele** gelir. Ve sadece **der** kelimelerinde bir şey değişir.',
      ],
      pairs: [
        { tr: 'Bu bir salata.', de: 'Das ist {ein} Salat.' },
        { tr: 'Bir salata istiyorum.', de: 'Ich möchte {einen} Salat.' },
      ],
    },
    {
      title: 'Sadece der kelimeleri değişir',
      table: {
        head: ['Artikel', 'Normal', 'İstenen / alınan şey', 'Değişiyor mu?'],
        rows: [
          ['der', 'der Salat', 'den Salat', 'evet'],
          ['ein', 'ein Salat', 'einen Salat', 'evet'],
          ['kein', 'kein Salat', 'keinen Salat', 'evet'],
          ['die', 'die Milch', 'die Milch', 'hayır'],
          ['das', 'das Brot', 'das Brot', 'hayır'],
          ['çoğul', 'die Äpfel', 'die Äpfel', 'hayır'],
        ],
        deCols: [1, 2],
      },
      tip: 'Kolay kural: **der → den, ein → einen, kein → keinen, mein → meinen.** Gerisi değişmez.',
    },
    {
      title: 'Hangi fiillerle?',
      text: [
        'Bir şeyi **istediğimizde, aldığımızda, ona sahip olduğumuzda, yediğimizde, içtiğimizde** artikel değişir.',
        'Bu fiillerle çok görürsün: `möchten`, `kaufen`, `haben`, `brauchen`, `essen`, `trinken`.',
      ],
      examples: [
        { de: 'Ich möchte einen Kaffee.', tr: 'Bir kahve istiyorum.' },
        { de: 'Ich kaufe den Salat.', tr: 'Salatayı alıyorum.' },
        { de: 'Wir haben einen Hund.', tr: 'Bir köpeğimiz var.' },
        { de: 'Ich brauche einen Löffel.', tr: 'Bir kaşığa ihtiyacım var.' },
        { de: 'Ich habe keinen Hunger.', tr: 'Aç değilim.' },
        { de: 'Er isst einen Apfel.', tr: 'O bir elma yiyor.' },
      ],
      tip: '`essen` biraz düzensizdir: `ich esse`, `du isst`, `er / sie isst` (**e → i**).',
    },
    {
      title: '`sein` ile değişmez',
      text: ['`sein` (olmak) ile artikel değişmez. Çünkü burada bir şey istemiyor veya almıyoruz, sadece söylüyoruz.'],
      pairs: [
        { tr: 'Bu bir kaşık.', de: 'Das ist {ein} Löffel.' },
        { tr: 'Bir kaşığa ihtiyacım var.', de: 'Ich brauche {einen} Löffel.' },
      ],
      warn: 'Sık yapılan hata: “Ich möchte ein Kaffee.” Doğrusu: `Ich möchte einen Kaffee.` (der Kaffee)',
    },
  ],
  practice: ex(
    gap('Ich möchte ___ Kaffee.', ['einen', 'ein', 'eine'], 0, 'Bir kahve istiyorum.', { why: '`der Kaffee` → `einen Kaffee`.' }),
    gap('Ich möchte ___ Brötchen.', ['ein', 'einen', 'eine'], 0, 'Bir küçük ekmek istiyorum.', { why: '`das Brötchen` değişmez: `ein Brötchen`.' }),
    gap('Ich brauche ___ Löffel.', ['einen', 'ein', 'eine'], 0, 'Bir kaşığa ihtiyacım var.'),
    gap('Er kauft ___ Fisch.', ['den', 'der', 'das'], 0, 'O balığı alıyor.'),
    gap('Wir haben ___ Hund.', ['einen', 'ein', 'eine'], 0, 'Bir köpeğimiz var.'),
    gap('Ich habe ___ Hunger.', ['keinen', 'kein', 'keine'], 0, 'Aç değilim.'),
    gap('Ich brauche ___ Tasse.', ['eine', 'einen', 'ein'], 0, 'Bir fincana ihtiyacım var.', { why: '`die Tasse` değişmez: `eine Tasse`.' }),
    compare(['Das ist ein Salat.', 'Das ist einen Salat.'], 0, { why: '`sein` ile artikel değişmez.' }),
    compare(['Ich möchte einen Salat.', 'Ich möchte ein Salat.'], 0),
    pick('`Ich kaufe …` – Hangi kelimede artikel değişir?', ['der Teller', 'die Milch', 'das Brot'], 0),
    translate('Bir tabağa ihtiyacım var.', ['Ich brauche einen Teller.', 'Ich brauche ein Teller.', 'Ich brauche eine Teller.'], 0),
    meaning('Ich esse den Fisch.', ['Balığı yiyorum.', 'Balık yiyor.', 'Balığım var.'], 0),
    err('Ich möchte ein Kaffee.', 2, 'einen', 'Bir kahve istiyorum.', '`der Kaffee` → `einen Kaffee`.'),
    err('Ich habe kein Hunger.', 2, 'keinen', 'Aç değilim.', '`der Hunger` → `keinen Hunger`.'),
    order('Ich kaufe einen Salat.', 'Bir salata alıyorum.'),
    typeIn('Boşluğa doğru kelimeyi yaz.', ['einen'], { de: 'Ich möchte ___ Tee.', tr: 'Bir çay istiyorum.' }),
  ),
  review: ex(
    gap('Mein Sohn möchte ___ Apfel.', ['einen', 'ein', 'eine'], 0, 'Oğlum bir elma istiyor.'),
    read({ text: ['Ayşe kocht heute.', 'Sie braucht einen Fisch, einen Salat und Reis.', 'Sie hat keinen Reis.'] }, [
      { q: 'Ayşe’nin neyi yok?', opts: ['Pirinci', 'Balığı', 'Salatası'], a: 0 },
    ]),
  ),
  test: ex(
    gap('Wir brauchen ___ Teller.', ['einen', 'ein', 'eine'], 0, 'Bir tabağa ihtiyacımız var.'),
    gap('Ich trinke ___ Saft.', ['den', 'der', 'die'], 0, 'Meyve suyunu içiyorum.'),
    compare(['Ich kaufe eine Banane.', 'Ich kaufe einen Banane.'], 0, { why: '`die Banane` değişmez: `eine Banane`.' }),
    translate('Kahve istemiyorum.', ['Ich möchte keinen Kaffee.', 'Ich möchte kein Kaffee.', 'Ich möchte nicht Kaffee.'], 0),
    meaning('Er hat einen Hund.', ['Onun bir köpeği var.', 'O bir köpek.', 'Köpek onun.'], 0),
    typeIn('Boşluğa doğru kelimeyi yaz.', ['den'], { de: 'Ich kaufe ___ Salat.', tr: 'Salatayı alıyorum.' }),
  ),
  summary: [
    'İstenen / alınan şeyde sadece **der** kelimeleri değişir: der → `den`, ein → `einen`, kein → `keinen`, mein → `meinen`.',
    '`die`, `das` ve çoğul değişmez.',
    '`Ich möchte einen Kaffee.` ama `Das ist ein Kaffee.`',
  ],
});

// ---------------------------------------------------------------------------
const preise = lesson({
  id: 'a1-preise',
  title: 'Was kostet …? – Fiyatlar',
  goal: 'Fiyat sormayı ve Almanca söylenen fiyatları anlamayı öğreneceksin.',
  intro: ['Markette, fırında, pazarda: **Bu ne kadar?** en önemli sorulardan biri.', 'Bu derste fiyat sormayı ve fiyatları anlamayı öğreneceksin. Sayıları zaten biliyorsun!'],
  words: [
    verb('kosten', 'kosten', 'tutmak / fiyatı … olmak', { ok: 'kostın', forms: ['kostet'] }),
    noun('euro', 'der', 'Euro', 'avro', { ok: 'oyro', pl: 'Euro' }),
    noun('cent', 'der', 'Cent', 'sent', { ok: 'sent', pl: 'Cent' }),
    adj('teuer', 'teuer', 'pahalı', { ok: 'toyır', em: '💸', cat: 'fiyat' }),
    adj('billig', 'billig', 'ucuz', { ok: 'bilih', cat: 'fiyat' }),
    noun('preis', 'der', 'Preis', 'fiyat', { ok: 'prays', pl: 'Preise' }),
    phrase('wie-viel', 'Wie viel kostet …?', '… ne kadar?', { ok: 'vii fiil kostıt' }),
    noun('kasse', 'die', 'Kasse', 'kasa', { ok: 'kase', em: '🧾', pl: 'Kassen' }),
    noun('summe', 'die', 'Summe', 'toplam', { ok: 'zume', pl: 'Summen' }),
  ],
  reuse: ['geld', 'bezahlen', 'kaese', 'brot'],
  skills: [{ id: 'preise', title: 'Fiyat sormak ve anlamak', type: 'communication' }],
  explain: [
    {
      title: 'Fiyat sormak',
      text: ['`kosten` = tutmak / fiyatı olmak. Tek bir şey için `kostet`, birden fazla şey için `kosten`.'],
      examples: [
        { de: 'Was kostet das?', tr: 'Bu ne kadar?' },
        { de: 'Was kostet der Käse?', tr: 'Peynir ne kadar?' },
        { de: 'Wie viel kostet das Brot?', tr: 'Ekmek ne kadar?' },
        { de: 'Die Äpfel kosten drei Euro.', tr: 'Elmalar üç avro.' },
      ],
    },
    {
      title: 'Fiyatları okumak',
      text: [
        'Almanya’da fiyatlarda **virgül** kullanılır: **2,50 €**.',
        'Söylerken önce avro, sonra sent söylenir. “Cent” kelimesi çoğu zaman söylenmez:',
      ],
      table: {
        head: ['Fiyat', 'Söylenişi'],
        rows: [
          ['2,50 €', 'zwei Euro fünfzig'],
          ['0,99 €', 'neunundneunzig Cent'],
          ['12,80 €', 'zwölf Euro achtzig'],
          ['25,00 €', 'fünfundzwanzig Euro'],
        ],
        deCols: [1],
      },
      warn: 'Hatırla: 25 = `fünfundzwanzig`, 52 = `zweiundfünfzig`. Fiyatlarda bu karışıklık çok olur. Önce söylenen sayı birler basamağıdır!',
    },
    {
      title: 'Pahalı mı, ucuz mu?',
      examples: [
        { de: 'Das ist zu teuer.', tr: 'Bu fazla pahalı.' },
        { de: 'Das ist billig.', tr: 'Bu ucuz.' },
        { de: 'Das ist nicht teuer.', tr: 'Bu pahalı değil.' },
      ],
      tip: '`zu` + sıfat = fazla …: `zu teuer` = fazla pahalı, `zu groß` = fazla büyük.',
    },
    {
      title: 'Kasada',
      examples: [
        { de: '– Das macht zwölf Euro achtzig.', tr: '– Toplam 12,80 € tutuyor.' },
        { de: '– Hier, bitte.', tr: '– Buyurun.' },
        { de: '– Danke schön! Auf Wiedersehen!', tr: '– Çok teşekkürler! Hoşça kalın!' },
      ],
      tip: 'Kasada çoğu zaman `Das macht …` denir. Anlamı: **Toplam … tutuyor.** Fişte toplam tutar `Summe` olarak yazar.',
    },
  ],
  practice: ex(
    pick('“2,50 €” Almanca nasıl söylenir?', ['zwei Euro fünfzig', 'fünfzig Euro zwei', 'zwei Euro fünfzehn'], 0),
    pick('“zwölf Euro achtzig” kaç?', ['12,80 €', '80,12 €', '12,08 €'], 0, { lang: 'tr' }),
    pick('“fünfundzwanzig Euro” kaç?', ['25 €', '52 €', '15 €'], 0, { lang: 'tr' }),
    gap('Was ___ der Käse?', ['kostet', 'kosten'], 0, 'Peynir ne kadar?'),
    gap('Die Äpfel ___ drei Euro.', ['kosten', 'kostet'], 0, 'Elmalar üç avro.', { why: 'Çoğul (die Äpfel) → `kosten`.' }),
    gap('Das ist zu ___. Ich kaufe das nicht.', ['teuer', 'billig', 'neu'], 0, 'Bu fazla pahalı. Bunu almıyorum.'),
    situation('Markette bir peynirin fiyatını bilmiyorsun. Ne sorarsın?', ['Was kostet der Käse?', 'Wie heißt der Käse?', 'Wo ist der Käse?'], 0),
    situation('Kasiyer: “Das macht neun Euro.” Parayı veriyorsun. Ne dersin?', ['Hier, bitte.', 'Noch etwas?', 'Das ist billig.'], 0),
    meaning('Das ist zu teuer.', ['Bu fazla pahalı.', 'Bu çok ucuz.', 'Bu pahalı değil.'], 0),
    meaning('Wie viel kostet das?', ['Bu ne kadar?', 'Bu nedir?', 'Kaç tane var?'], 0),
    order('Was kostet das Brot?', 'Ekmek ne kadar?'),
    read({ title: 'Fiş', text: ['Brot 2,49 €', 'Milch 1,19 €', 'Käse 3,99 €', 'Summe 7,67 €'] }, [
      { q: 'Peynir ne kadar?', opts: ['3,99 €', '2,49 €', '1,19 €'], a: 0 },
      { q: 'Toplam ne kadar?', opts: ['7,67 €', '6,77 €', '7,99 €'], a: 0 },
      { q: 'En ucuz olan hangisi?', opts: ['Süt', 'Ekmek', 'Peynir'], a: 0 },
    ]),
    err('Die Bananen kostet zwei Euro.', 2, 'kosten', 'Muzlar iki avro.', 'Çoğul → `kosten`.'),
    typeIn('Fiyatı Almanca yaz: 5 €', ['fünf Euro'], { tr: '5 €' }),
  ),
  review: ex(
    tf('Das ist billig.', true, { tr: 'Bu ucuz.' }),
    pick('Hangisi daha pahalı?', ['neunzehn Euro', 'neun Euro', 'neunzig Cent'], 0),
  ),
  test: ex(
    pick('“achtundneunzig Cent” kaç?', ['0,98 €', '0,89 €', '98 €'], 0, { lang: 'tr' }),
    gap('Das ___ einen Euro.', ['kostet', 'kosten'], 0, 'Bu bir avro.'),
    translate('Bu ucuz.', ['Das ist billig.', 'Das ist teuer.', 'Das kostet billig.'], 0),
    meaning('Das macht vier Euro zwanzig.', ['Toplam 4,20 € tutuyor.', 'Toplam 20,40 € tutuyor.', 'Dört avro, yirmi tane.'], 0),
    situation('Bir şeyin fiyatını kısaca sor.', ['Was kostet das?', 'Wer kostet das?', 'Wo kostet das?'], 0),
    typeIn('Almanca yaz: pahalı', ['teuer'], { tr: 'pahalı' }),
  ),
  summary: [
    '`Was kostet …?` / `Wie viel kostet …?` = … ne kadar?',
    '`Das kostet zwei Euro fünfzig.` (2,50 €)',
    '`teuer` = pahalı, `billig` = ucuz, `zu teuer` = fazla pahalı',
    'Kasada: `Das macht …` = Toplam … tutuyor.',
  ],
});

// ---------------------------------------------------------------------------
const mengen = lesson({
  id: 'a1-mengen',
  title: 'Kilo, Liter, Packung – miktarlar',
  goal: 'Markette miktarları söylemeyi öğreneceksin: bir kilo, iki litre, bir paket, bir şişe…',
  intro: ['Markette sadece “domates” demek yetmez. **Ne kadar?** sorusu da var: bir kilo, yarım kilo, bir şişe…', 'Bu derste miktarları söylemeyi öğreneceksin.'],
  words: [
    noun('kilo', 'das', 'Kilo', 'kilo', { ok: 'kiilo', em: '⚖️', pl: 'Kilo', cat: 'miktar' }),
    noun('gramm', 'das', 'Gramm', 'gram', { ok: 'gram', pl: 'Gramm', cat: 'miktar' }),
    noun('liter', 'der', 'Liter', 'litre', { ok: 'liitır', pl: 'Liter', cat: 'miktar' }),
    noun('packung', 'die', 'Packung', 'paket / kutu', { ok: 'pakung', em: '📦', pl: 'Packungen', cat: 'miktar' }),
    noun('flasche', 'die', 'Flasche', 'şişe', { ok: 'flaşe', pl: 'Flaschen', cat: 'miktar' }),
    noun('dose', 'die', 'Dose', 'teneke kutu / konserve', { ok: 'doze', em: '🥫', pl: 'Dosen', cat: 'miktar' }),
    noun('stueck', 'das', 'Stück', 'adet / parça / dilim', { ok: 'ştük', pl: 'Stück', cat: 'miktar' }),
  ],
  known: ['zweihundert', 'dreihundert', 'vierhundert', 'fünfhundert', 'zweihundertfünfzig'],
  reuse: ['tomate', 'milch', 'reis', 'kaese', 'wasser'],
  skills: [{ id: 'mengen', title: 'Miktar söylemek (Kilo, Liter, Packung)', type: 'vocab' }],
  explain: [
    {
      title: 'Ne kadar?',
      text: ['Türkçede **bir kilo domates** deriz. Almancada da aynı sırayla: `ein Kilo Tomaten`. Arada başka bir kelime yok!'],
      examples: [
        { de: 'ein Kilo Tomaten', tr: 'bir kilo domates' },
        { de: 'zwei Liter Milch', tr: 'iki litre süt' },
        { de: 'eine Packung Reis', tr: 'bir paket pirinç' },
        { de: 'eine Flasche Wasser', tr: 'bir şişe su' },
        { de: 'eine Dose Tomaten', tr: 'bir kutu (konserve) domates' },
        { de: 'zwei Stück Kuchen', tr: 'iki dilim kek' },
      ],
    },
    {
      title: 'Yüzler',
      text: ['Gram için yüzlü sayılar lazım. Kolay: sayı + `hundert`.'],
      table: {
        head: ['Sayı', 'Almanca'],
        rows: [
          ['100', 'hundert'],
          ['200', 'zweihundert'],
          ['250', 'zweihundertfünfzig'],
          ['500', 'fünfhundert'],
        ],
        deCols: [1],
      },
      examples: [{ de: 'zweihundert Gramm Käse', tr: '200 gram peynir' }],
    },
    {
      title: 'Hangisi çoğul olur?',
      text: [
        '`Kilo`, `Gramm`, `Liter` ve `Stück` sayıdan sonra **değişmez**: `zwei Kilo`, `drei Liter`, `fünf Stück`.',
        'Ama `Flasche`, `Packung` ve `Dose` çoğul olur: `zwei Flaschen`, `drei Packungen`, `vier Dosen`.',
      ],
      warn: '“zwei Flasche Wasser” yanlış. Doğrusu: `zwei Flaschen Wasser`.',
    },
  ],
  practice: ex(
    pick('Süt nasıl satılır?', ['ein Liter Milch', 'ein Kilo Milch', 'ein Stück Milch'], 0),
    pick('Domates nasıl satılır?', ['ein Kilo Tomaten', 'ein Liter Tomaten', 'eine Flasche Tomaten'], 0),
    pick('Pirinç nasıl satılır?', ['eine Packung Reis', 'eine Flasche Reis', 'ein Liter Reis'], 0),
    gap('Ich möchte zwei ___ Wasser.', ['Flaschen', 'Flasche'], 0, 'İki şişe su istiyorum.'),
    gap('Ich brauche drei ___ Milch.', ['Liter', 'Flasche'], 0, 'Üç litre süte ihtiyacım var.', { why: '`Liter` değişmez. “drei Flasche” yanlış olurdu; doğrusu `drei Flaschen`.' }),
    gap('Zwei ___ Kuchen, bitte.', ['Stück', 'Liter'], 0, 'İki dilim kek, lütfen.'),
    meaning('Ich möchte hundert Gramm Käse.', ['100 gram peynir istiyorum.', '1 kilo peynir istiyorum.', '100 tane peynir istiyorum.'], 0),
    meaning('eine Dose Tomaten', ['bir kutu (konserve) domates', 'bir kilo domates', 'bir şişe domates suyu'], 0),
    situation('Kasapta 500 gram et istiyorsun.', ['Ich möchte fünfhundert Gramm Fleisch.', 'Ich möchte fünf Gramm Fleisch.', 'Ich möchte fünf Liter Fleisch.'], 0),
    order('Ich möchte ein Kilo Äpfel.', 'Bir kilo elma istiyorum.'),
    err('Ich kaufe zwei Flasche Saft.', 3, 'Flaschen', 'İki şişe meyve suyu alıyorum.', '`die Flasche` → çoğul: `Flaschen`.'),
    read({ title: 'Alışveriş listesi', text: ['2 Liter Milch', '1 Kilo Äpfel', '1 Packung Reis', '6 Eier', '200 Gramm Käse'] }, [
      { q: 'Kaç litre süt lazım?', opts: ['2', '1', '6'], a: 0 },
      { q: 'Ne kadar peynir lazım?', opts: ['200 gram', '2 kilo', '1 paket'], a: 0 },
      { q: 'Kaç yumurta lazım?', opts: ['6', '2', '12'], a: 0 },
    ]),
    typeIn('Almanca yaz: şişe', ['Flasche'], { tr: 'şişe' }),
  ),
  review: ex(
    gap('Was kostet ein Kilo ___?', ['Tomaten', 'Tomate'], 0, 'Bir kilo domates ne kadar?'),
    tf('eine Packung Reis', true, { tr: 'bir paket pirinç' }),
  ),
  test: ex(
    pick('“zwei Liter” ne demek?', ['iki litre', 'iki kilo', 'iki şişe'], 0, { lang: 'tr' }),
    gap('Ich möchte drei ___ Wasser.', ['Flaschen', 'Flasche'], 0, 'Üç şişe su istiyorum.'),
    translate('Bir kilo elma, lütfen.', ['Ein Kilo Äpfel, bitte.', 'Ein Kilo Apfel, bitte.', 'Ein Liter Äpfel, bitte.'], 0),
    meaning('zweihundert Gramm', ['200 gram', '2 kilo', '20 gram'], 0),
    compare(['zwei Liter Milch', 'zwei Flasche Milch'], 0),
    typeIn('Almanca yaz: kilo', ['Kilo'], { tr: 'kilo' }),
  ),
  summary: [
    '`ein Kilo Tomaten`, `zwei Liter Milch`, `eine Packung Reis`, `eine Flasche Wasser`, `eine Dose Tomaten`, `zwei Stück Kuchen`',
    '`Kilo`, `Gramm`, `Liter`, `Stück` değişmez; `Flaschen`, `Packungen`, `Dosen` çoğul olur.',
    '`hundert`, `zweihundert`, `fünfhundert Gramm`',
  ],
});

// ---------------------------------------------------------------------------
const einkaufen = lesson({
  id: 'a1-einkaufen',
  title: 'Markette ve fırında',
  goal: 'Markette ve fırında baştan sona bir alışverişi Almanca yapabileceksin: istemek, sormak, ödemek.',
  intro: [
    'Bu derste öğrendiklerini birleştiriyoruz: istemek (`möchte`), fiyat, miktar ve ödeme.',
    'Sonunda markette veya fırında kısa bir konuşmayı anlayabilecek ve cevap verebileceksin.',
  ],
  words: [
    noun('supermarkt', 'der', 'Supermarkt', 'süpermarket', { ok: 'zuupırmarkt', em: '🏪', pl: 'Supermärkte' }),
    noun('baeckerei', 'die', 'Bäckerei', 'fırın (ekmek)', { ok: 'bekıray', em: '🥐', pl: 'Bäckereien' }),
    noun('tuete', 'die', 'Tüte', 'poşet', { ok: 'tüüte', em: '🛍️', pl: 'Tüten' }),
    phrase('mit-karte', 'mit Karte', 'kartla', { ok: 'mit karte' }),
    adv('bar', 'bar', 'nakit', { ok: 'baar', em: '💵' }),
    noun('kassenbon', 'der', 'Kassenbon', 'fiş', { ok: 'kasınbon', pl: 'Kassenbons' }),
  ],
  reuse: ['moechte', 'kosten', 'packung', 'flasche', 'kasse', 'broetchen'],
  skills: [{ id: 'einkaufen', title: 'Markette ve fırında alışveriş', type: 'communication' }],
  explain: [
    {
      title: 'Fırında',
      examples: [
        { de: '– Guten Morgen! Was möchten Sie?', tr: '– Günaydın! Ne istersiniz?' },
        { de: '– Ich möchte vier Brötchen und ein Brot, bitte.', tr: '– Dört küçük ekmek ve bir ekmek istiyorum, lütfen.' },
        { de: '– Noch etwas?', tr: '– Başka bir şey?' },
        { de: '– Nein, danke. Was kostet das?', tr: '– Hayır, teşekkürler. Ne kadar?' },
        { de: '– Das macht fünf Euro zwanzig.', tr: '– Toplam 5,20 € tutuyor.' },
      ],
    },
    {
      title: 'Ödeme',
      examples: [
        { de: 'Bar oder mit Karte?', tr: 'Nakit mi, kartla mı?' },
        { de: 'Mit Karte, bitte.', tr: 'Kartla, lütfen.' },
        { de: 'Brauchen Sie eine Tüte?', tr: 'Poşet ister misiniz?' },
        { de: 'Nein, danke.', tr: 'Hayır, teşekkürler.' },
        { de: 'Den Kassenbon, bitte.', tr: 'Fişi alabilir miyim, lütfen?' },
      ],
      tip: 'Almanya’da poşet çoğu zaman paralıdır. Kendi çantanı götürebilirsin.',
    },
    {
      title: 'Markette yardım istemek',
      examples: [
        { de: 'Entschuldigung, wo ist die Milch?', tr: 'Affedersiniz, süt nerede?' },
        { de: 'Haben Sie Reis?', tr: 'Pirinciniz var mı?' },
        { de: 'Die Milch ist da links.', tr: 'Süt orada, solda.' },
      ],
      tip: 'Anlamazsan kibarca sor: `Wie bitte?` veya `Noch einmal, bitte.`',
    },
  ],
  practice: ex(
    situation('Kasiyer soruyor: “Bar oder mit Karte?” Kartla ödemek istiyorsun.', ['Mit Karte, bitte.', 'Bar, bitte.', 'Das ist alles.'], 0),
    situation('Kasiyer soruyor: “Brauchen Sie eine Tüte?” Kendi çantan var.', ['Nein, danke.', 'Ja, bitte.', 'Mit Karte.'], 0),
    situation('Markette pirinci bulamıyorsun. Çalışana ne sorarsın?', ['Entschuldigung, wo ist der Reis?', 'Was kostet der Reis?', 'Ich habe keinen Reis.'], 0),
    situation('Fırında dört küçük ekmek istiyorsun.', ['Ich möchte vier Brötchen, bitte.', 'Ich habe vier Brötchen.', 'Wo sind vier Brötchen?'], 0),
    situation('Fiş istiyorsun.', ['Den Kassenbon, bitte.', 'Die Tüte, bitte.', 'Mit Karte, bitte.'], 0),
    read(
      {
        dialog: [
          { who: 'Satıcı', de: 'Guten Tag! Was möchten Sie?' },
          { who: 'Ayşe', de: 'Ich möchte ein Brot und drei Brötchen.' },
          { who: 'Satıcı', de: 'Noch etwas?' },
          { who: 'Ayşe', de: 'Ja, zwei Stück Kuchen, bitte.' },
          { who: 'Satıcı', de: 'Das macht sechs Euro vierzig.' },
          { who: 'Ayşe', de: 'Mit Karte, bitte.' },
        ],
      },
      [
        { q: 'Ayşe nerede?', opts: ['Fırında', 'Eczanede', 'Bankada'], a: 0 },
        { q: 'Ayşe ne kadar ödüyor?', opts: ['6,40 €', '4,60 €', '6,14 €'], a: 0 },
        { q: 'Nasıl ödüyor?', opts: ['Kartla', 'Nakit', 'Hiç ödemiyor'], a: 0 },
      ],
    ),
    gap('Bar ___ mit Karte?', ['oder', 'und', 'aber'], 0, 'Nakit mi, kartla mı?'),
    meaning('Haben Sie Tomaten?', ['Domatesiniz var mı?', 'Domates ister misiniz?', 'Domates ne kadar?'], 0),
    order('Ich bezahle mit Karte.', 'Kartla ödüyorum.'),
    order('Entschuldigung, wo ist die Milch?', 'Affedersiniz, süt nerede?'),
    err('Ich möchte ein Salat.', 2, 'einen', 'Bir salata istiyorum.', '`der Salat` → `einen Salat`.'),
    typeIn('Almanca yaz: nakit', ['bar'], { tr: 'nakit', em: '💵' }),
  ),
  review: ex(
    tf('Ich bezahle bar.', true, { tr: 'Nakit ödüyorum.' }),
    read({ title: 'Supermarkt', text: ['Milch – 1,09 €', 'Brot – 2,29 €', 'Tüte – 0,20 €'] }, [{ q: 'Poşet ne kadar?', opts: ['20 sent', '2 avro', '1,09 €'], a: 0 }]),
  ),
  test: ex(
    situation('Kasada kartla ödemek istiyorsun. Ne dersin?', ['Mit Karte, bitte.', 'Eine Tüte, bitte.', 'Noch etwas?'], 0),
    situation('Bir çalışana “Pirinciniz var mı?” diye sor.', ['Haben Sie Reis?', 'Sind Sie Reis?', 'Was ist Reis?'], 0),
    meaning('Brauchen Sie eine Tüte?', ['Poşet ister misiniz?', 'Fiş ister misiniz?', 'Kartla mı ödüyorsunuz?'], 0),
    pick('“bar” ne demek?', ['nakit', 'kartla', 'pahalı'], 0, { lang: 'tr' }),
    translate('Fişi alabilir miyim, lütfen?', ['Den Kassenbon, bitte.', 'Der Kassenbon, bitte.', 'Die Kasse, bitte.'], 0),
    typeIn('Almanca yaz: poşet', ['Tüte'], { tr: 'poşet', em: '🛍️' }),
  ),
  summary: [
    'Fırında / markette: `Ich möchte …` – `Noch etwas?` – `Das ist alles.`',
    'Ödeme: `Bar oder mit Karte?` – `Mit Karte, bitte.`',
    '`Brauchen Sie eine Tüte?` – `Ja, bitte.` / `Nein, danke.`',
    'Yardım: `Entschuldigung, wo ist …?` / `Haben Sie …?`',
  ],
});

export const A1_CH5: ChapterDef = {
  id: 'a1-5',
  title: 'Yemek ve alışveriş',
  description: 'Kibarca istemek, “einen/den”, fiyat sormak, miktarlar, markette ve fırında alışveriş.',
  topics: [
    { id: 'a1-5-1', title: 'İstemek', lessons: [moechte, akkusativ] },
    { id: 'a1-5-2', title: 'Alışveriş', lessons: [preise, mengen, einkaufen] },
  ],
};
