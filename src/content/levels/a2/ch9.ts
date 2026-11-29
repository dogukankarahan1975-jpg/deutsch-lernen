// A2 – Bölüm 9: Ev ve kira (Wohnungsanzeigen, Miete, Probleme in der Wohnung)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const wohnungssuche = lesson({
  id: 'a2-wohnungssuche',
  title: 'Ev ilanlarını anlamak',
  goal: 'Kısaltmalarla dolu ev ilanlarını okumayı ve ev sahibine soru sormayı öğreneceksin.',
  intro: ['“3 Zi., 70 m², 2. OG” – ev ilanları ilk bakışta şifre gibi görünür.', 'Bu derste en önemli kısaltmaları ve ev sahibine sorulacak soruları öğreneceksin.'],
  words: [
    noun('anzeige', 'die', 'Anzeige', 'ilan', { ok: 'antsayge', pl: 'Anzeigen' }),
    noun('quadratmeter', 'der', 'Quadratmeter', 'metrekare', { ok: 'kvadraatmeetır', pl: 'Quadratmeter' }),
    noun('stock', 'der', 'Stock', 'kat', { ok: 'ştok', pl: 'Stockwerke' }),
    noun('erdgeschoss', 'das', 'Erdgeschoss', 'zemin kat', { ok: 'eertgeşos' }),
    noun('aufzug', 'der', 'Aufzug', 'asansör', { ok: 'auftsuuk', pl: 'Aufzüge' }),
    adj('ruhig', 'ruhig', 'sakin / sessiz', { ok: 'ruuih' }),
    adj('hell', 'hell', 'aydınlık', { ok: 'hel' }),
    noun('vermieter', 'der', 'Vermieter', 'ev sahibi (kiraya veren)', { ok: 'fermiitır', pl: 'Vermieter' }),
    noun('besichtigung', 'die', 'Besichtigung', 'evi görme / gezme', { ok: 'bezihtigung', pl: 'Besichtigungen' }),
    phrase('was-bedeutet-das', 'Was bedeutet das?', 'Bu ne demek?', { ok: 'vas bedoytıt das' }),
  ],
  known: ['Zi', 'm²', 'EG', 'OG', 'EBK'],
  reuse: ['wohnung', 'zimmer', 'balkon', 'frei'],
  skills: [{ id: 'wohnungssuche', title: 'Ev ilanlarını anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Kısaltmalar',
      table: {
        head: ['ilanda', 'anlamı'],
        rows: [
          ['3 Zi.', '3 oda (Zimmer)'],
          ['70 m²', '70 metrekare'],
          ['EG', 'zemin kat (Erdgeschoss)'],
          ['2. OG', '2. kat'],
          ['EBK', 'ankastre mutfak (mutfak eşyalarıyla)'],
          ['ab sofort', 'hemen boş'],
        ],
        deCols: [0],
      },
      tip: 'Anlamadığın bir kısaltma olursa sor: `Was bedeutet das?` (Bu ne demek?)',
    },
    {
      title: 'Ev sahibini aramak',
      examples: [
        { de: 'Ist die Wohnung noch frei?', tr: 'Daire hâlâ boş mu?' },
        { de: 'Wann ist die Besichtigung?', tr: 'Evi ne zaman görebilirim?' },
        { de: 'Gibt es einen Aufzug?', tr: 'Asansör var mı?' },
        { de: 'Die Wohnung ist im Erdgeschoss.', tr: 'Daire zemin katta.' },
      ],
    },
    {
      title: 'Ev nasıl?',
      examples: [
        { de: 'Die Wohnung ist hell und ruhig.', tr: 'Daire aydınlık ve sakin.' },
        { de: 'Die Wohnung hat drei Zimmer, Küche und Bad.', tr: 'Dairede üç oda, mutfak ve banyo var.' },
        { de: 'Sie ist siebzig Quadratmeter groß.', tr: 'Yetmiş metrekare büyüklüğünde.' },
      ],
    },
  ],
  practice: ex(
    gap('Ist die Wohnung noch ___?', ['frei', 'hell', 'ruhig'], 0, 'Daire hâlâ boş mu?'),
    gap('Gibt es einen ___?', ['Aufzug', 'Stock', 'Vermieter'], 0, 'Asansör var mı?'),
    gap('Die Wohnung ist sehr ___ und hat drei Fenster.', ['hell', 'ruhig', 'teuer'], 0, 'Daire çok aydınlık ve üç penceresi var.'),
    meaning('Was bedeutet das?', ['Bu ne demek?', 'Bu ne kadar?', 'Bu kimin?'], 0),
    meaning('Die Wohnung ist im Erdgeschoss.', ['Daire zemin katta.', 'Daire en üst katta.', 'Dairede asansör var.'], 0),
    pick('İlanda “3 Zi.” yazıyor. Ne demek?', ['3 oda', '3 kat', '3 metrekare'], 0, { lang: 'tr' }),
    pick('İlanda “70 m²” yazıyor. Ne demek?', ['70 metrekare', '70 euro', '70 oda'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['der Aufzug', 'asansör'],
      ['der Vermieter', 'ev sahibi'],
      ['die Besichtigung', 'evi gezme'],
      ['das Erdgeschoss', 'zemin kat'],
    ]),
    read(
      { title: 'Ev ilanı', text: ['3 Zi., 70 m², 2. OG, mit Aufzug', 'Hell und ruhig, mit Balkon', 'Ab sofort frei', 'Vermieter: Herr Becker, Telefon 0221 123456'] },
      [
        { q: 'Dairede kaç oda var?', opts: ['3', '2', '70'], a: 0 },
        { q: 'Daire kaçıncı katta?', opts: ['2. katta', 'Zemin katta', '3. katta'], a: 0 },
        { q: 'Asansör var mı?', opts: ['Evet', 'Hayır'], a: 0 },
        { q: 'Daire ne zaman boş?', opts: ['Hemen', 'Bir ay sonra', 'Yazın'], a: 0 },
      ],
    ),
    order('Ist die Wohnung noch frei?', 'Daire hâlâ boş mu?'),
    situation('İlanda anlamadığın bir kısaltma var. Ev sahibine sor.', ['Was bedeutet das?', 'Was kostet das?', 'Wo ist das?'], 0),
    typeIn('Almanca yaz: asansör', ['Aufzug', 'der Aufzug'], { tr: 'asansör' }),
  ),
  review: ex(
    tf('Die Wohnung ist ruhig.', true, { tr: 'Daire sakin.' }),
    gap('Wann ist die ___?', ['Besichtigung', 'Anzeige', 'Aufzug'], 0, 'Evi ne zaman görebilirim?'),
  ),
  test: ex(
    translate('Daire hâlâ boş mu?', ['Ist die Wohnung noch frei?', 'Ist die Wohnung noch hell?', 'Hat die Wohnung noch frei?'], 0),
    gap('Die Wohnung hat achtzig ___.', ['Quadratmeter', 'Zimmer', 'Stock'], 0, 'Daire seksen metrekare.'),
    meaning('Die Wohnung ist hell und ruhig.', ['Daire aydınlık ve sakin.', 'Daire karanlık ve gürültülü.', 'Daire büyük ve pahalı.'], 0),
    pick('`der Vermieter` kim?', ['ev sahibi (kiraya veren)', 'kiracı', 'komşu'], 0, { lang: 'tr' }),
    situation('Ev sahibine asansör olup olmadığını sor.', ['Gibt es einen Aufzug?', 'Ist der Aufzug teuer?', 'Wo ist mein Aufzug?'], 0),
    typeIn('Almanca yaz: sakin', ['ruhig'], { tr: 'sakin' }),
  ),
  summary: [
    'Kısaltmalar: `3 Zi.` (3 oda) · `70 m²` (metrekare) · `EG` (zemin kat) · `ab sofort` (hemen)',
    '`Ist die Wohnung noch frei?` · `Gibt es einen Aufzug?` · `Was bedeutet das?`',
    '`hell` (aydınlık) · `ruhig` (sakin) · `der Vermieter` · `die Besichtigung`',
  ],
});

// ---------------------------------------------------------------------------
const miete = lesson({
  id: 'a2-miete',
  title: 'Kira ve aidat',
  goal: 'Yalın kira, yan giderler, toplam kira ve depozito kelimelerini öğreneceksin.',
  intro: ['Kira ilanında birden fazla rakam olur: Kaltmiete, Nebenkosten, Warmmiete… Hangisi ne demek?', 'Bu derste kiranı doğru anlamayı öğreneceksin.'],
  words: [
    noun('miete', 'die', 'Miete', 'kira', { ok: 'miite', pl: 'Mieten' }),
    noun('kaltmiete', 'die', 'Kaltmiete', 'yalın kira (giderler hariç)', { ok: 'kaltmiite' }),
    noun('nebenkosten', 'die', 'Nebenkosten', 'yan giderler (su, ısınma …)', { ok: 'neebınkostın' }),
    noun('warmmiete', 'die', 'Warmmiete', 'toplam kira (giderler dahil)', { ok: 'varmmiite' }),
    noun('kaution', 'die', 'Kaution', 'depozito', { ok: 'kautsyoon', pl: 'Kautionen' }),
    noun('mietvertrag', 'der', 'Mietvertrag', 'kira sözleşmesi', { ok: 'miitfertraak', pl: 'Mietverträge' }),
    noun('mieter', 'der', 'Mieter', 'kiracı', { ok: 'miitır', pl: 'Mieter' }),
    noun('heizung', 'die', 'Heizung', 'kalorifer / ısıtma', { ok: 'haytsung', pl: 'Heizungen' }),
    noun('strom', 'der', 'Strom', 'elektrik', { ok: 'ştroom' }),
  ],
  reuse: ['wohnung', 'vertrag', 'monatlich', 'vermieter'],
  skills: [{ id: 'miete', title: 'Kira ve yan giderler', type: 'reading' }],
  explain: [
    {
      title: 'Kira hesaplamak',
      table: {
        head: ['Almanca', 'örnek', 'anlamı'],
        rows: [
          ['Kaltmiete', '600 €', 'yalın kira'],
          ['Nebenkosten', '150 €', 'su, ısınma, çöp …'],
          ['Warmmiete', '750 €', 'toplam'],
        ],
        deCols: [0],
      },
      tip: '`Kaltmiete` + `Nebenkosten` = `Warmmiete`. Elektrik (`der Strom`) çoğu zaman ayrıca ödenir.',
    },
    {
      title: 'Depozito ve sözleşme',
      text: [
        'Taşınmadan önce genelde bir **depozito** (`die Kaution`) ödersin – çoğu zaman en fazla üç aylık yalın kira kadar. Taşınınca geri alırsın.',
        'Bir **kira sözleşmesi** (`der Mietvertrag`) imzalanır. Ev sahibi: `der Vermieter`, kiracı: `der Mieter`.',
      ],
      examples: [
        { de: 'Die Kaution ist 1800 Euro.', tr: 'Depozito 1800 euro.' },
        { de: 'Wie viel kosten die Nebenkosten?', tr: 'Yan giderler ne kadar?' },
        { de: 'Sind Wasser und Heizung in den Nebenkosten?', tr: 'Su ve ısınma yan giderlere dahil mi?' },
        { de: 'Ich bezahle die Miete jeden Monat.', tr: 'Kirayı her ay ödüyorum.' },
      ],
      warn: 'Kira sözleşmesini imzalamadan önce iyi oku. Anlamadığın yerleri sor – örneğin kiracılar derneğine (Mieterverein).',
    },
  ],
  practice: ex(
    gap('Die ___ ist 600 Euro und die Nebenkosten sind 150 Euro.', ['Kaltmiete', 'Kaution', 'Heizung'], 0, 'Yalın kira 600 euro, yan giderler 150 euro.'),
    gap('Wir bezahlen 1800 Euro ___.', ['Kaution', 'Strom', 'Mieter'], 0, '1800 euro depozito ödüyoruz.'),
    gap('Ich unterschreibe den ___.', ['Mietvertrag', 'Mieter', 'Strom'], 0, 'Kira sözleşmesini imzalıyorum.'),
    meaning('Wie viel kosten die Nebenkosten?', ['Yan giderler ne kadar?', 'Kira ne zaman ödenir?', 'Depozito ne kadar?'], 0),
    meaning('Der Strom ist nicht in der Miete.', ['Elektrik kiraya dahil değil.', 'Elektrik kiraya dahil.', 'Evde elektrik yok.'], 0),
    pick('Kaltmiete 500 €, Nebenkosten 100 €. Warmmiete ne kadar?', ['600 €', '400 €', '500 €'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['die Miete', 'kira'],
      ['die Kaution', 'depozito'],
      ['der Mieter', 'kiracı'],
      ['die Heizung', 'ısıtma / kalorifer'],
    ]),
    read(
      { title: 'Kira hesabı', text: ['Kaltmiete: 650 Euro', 'Nebenkosten: 180 Euro (Wasser und Heizung)', 'Warmmiete: 830 Euro', 'Strom ist nicht in der Warmmiete.', 'Kaution: 1950 Euro'] },
      [
        { q: 'Toplam kira (Warmmiete) ne kadar?', opts: ['830 €', '650 €', '180 €'], a: 0 },
        { q: 'Yan giderlere neler dahil?', opts: ['Su ve ısınma', 'Elektrik', 'İnternet'], a: 0 },
        { q: 'Elektrik kiraya dahil mi?', opts: ['Hayır', 'Evet'], a: 0 },
        { q: 'Depozito ne kadar?', opts: ['1950 €', '830 €', '650 €'], a: 0 },
      ],
    ),
    order('Ich bezahle die Miete jeden Monat.', 'Kirayı her ay ödüyorum.'),
    situation('Ev sahibine yan giderlerin ne kadar olduğunu sor.', ['Wie viel kosten die Nebenkosten?', 'Wie viel kostet der Vermieter?', 'Wann sind die Nebenkosten?'], 0),
    err('Die Nebenkosten ist 150 Euro.', 2, 'sind', 'Yan giderler 150 euro.', '`die Nebenkosten` çoğuldur: `sind`.'),
    typeIn('Almanca yaz: kira', ['Miete', 'die Miete'], { tr: 'kira' }),
  ),
  review: ex(
    tf('Ich bezahle die Miete jeden Monat.', true, { tr: 'Kirayı her ay ödüyorum.' }),
    gap('Sind Wasser und Heizung in den ___?', ['Nebenkosten', 'Kaution', 'Mieter'], 0, 'Su ve ısınma yan giderlere dahil mi?'),
  ),
  test: ex(
    translate('Yan giderler ne kadar?', ['Wie viel kosten die Nebenkosten?', 'Wie viel kostet die Kaution?', 'Wann kommen die Nebenkosten?'], 0),
    gap('Kaltmiete und Nebenkosten zusammen: das ist die ___.', ['Warmmiete', 'Kaution', 'Heizung'], 0, 'Yalın kira ve yan giderler birlikte: toplam kira.'),
    meaning('Die Kaution ist 1500 Euro.', ['Depozito 1500 euro.', 'Kira 1500 euro.', 'Yan giderler 1500 euro.'], 0),
    pick('`der Mieter` kim?', ['kiracı', 'ev sahibi', 'komşu'], 0, { lang: 'tr' }),
    compare(['Die Nebenkosten sind 200 Euro.', 'Die Nebenkosten ist 200 Euro.'], 0),
    typeIn('Almanca yaz: depozito', ['Kaution', 'die Kaution'], { tr: 'depozito' }),
  ),
  summary: [
    '`die Kaltmiete` + `die Nebenkosten` = `die Warmmiete` · `der Strom` çoğu zaman ayrı',
    '`die Kaution` (depozito) · `der Mietvertrag` · `der Vermieter` / `der Mieter`',
    '`Wie viel kosten die Nebenkosten?` · `die Nebenkosten` çoğuldur: `sind`',
  ],
});

// ---------------------------------------------------------------------------
const problemeWohnung = lesson({
  id: 'a2-probleme-wohnung',
  title: 'Evde sorun var',
  goal: 'Evdeki bir sorunu kapıcıya veya ev sahibine bildirmeyi öğreneceksin.',
  intro: ['Kalorifer çalışmıyor, musluk damlıyor, banyoda küf var… Kime, nasıl söylersin?', 'Bu derste evdeki sorunları anlatmayı ve komşuluk kurallarını öğreneceksin.'],
  words: [
    adj('kaputt', 'kaputt', 'bozuk', { ok: 'kaput' }),
    verb('funktionieren', 'funktionieren', 'çalışmak (makine, alet)', { ok: 'funktsyoniirın', forms: ['funktioniert'] }),
    verb('reparieren', 'reparieren', 'tamir etmek', { ok: 'repariirın', forms: ['repariere', 'repariert'] }),
    noun('hausmeister', 'der', 'Hausmeister', 'kapıcı / bina görevlisi', { ok: 'hausmaystır', pl: 'Hausmeister' }),
    noun('wasserhahn', 'der', 'Wasserhahn', 'musluk', { ok: 'vasırhaan', pl: 'Wasserhähne' }),
    noun('warmwasser', 'das', 'Warmwasser', 'sıcak su', { ok: 'varmvasır' }),
    noun('schimmel', 'der', 'Schimmel', 'küf', { ok: 'şimıl' }),
    adj('laut', 'laut', 'gürültülü / yüksek sesli', { ok: 'laut' }),
    noun('muell', 'der', 'Müll', 'çöp', { ok: 'mül' }),
  ],
  known: ['tropft'],
  reuse: ['heizung', 'vermieter', 'nachbar', 'aufzug'],
  skills: [{ id: 'probleme-wohnung', title: 'Evdeki sorunları bildirmek', type: 'communication' }],
  explain: [
    {
      title: 'Bir şey bozuk',
      examples: [
        { de: 'Die Heizung ist kaputt.', tr: 'Kalorifer bozuk.' },
        { de: 'Der Wasserhahn tropft.', tr: 'Musluk damlıyor.' },
        { de: 'Der Aufzug funktioniert nicht.', tr: 'Asansör çalışmıyor.' },
        { de: 'Wir haben kein Warmwasser.', tr: 'Sıcak suyumuz yok.' },
      ],
    },
    {
      title: 'Kime haber verirsin?',
      text: ['Bina sorunlarında `der Hausmeister` (kapıcı) ya da `der Vermieter` (ev sahibi) aranır. Ev sahibi gerekli tamiri (`reparieren`) yaptırmak zorundadır.'],
      examples: [
        { de: 'Können Sie die Heizung bitte reparieren?', tr: 'Kaloriferi lütfen tamir edebilir misiniz?' },
        { de: 'Wann kommt der Hausmeister?', tr: 'Kapıcı ne zaman geliyor?' },
        { de: 'Im Bad ist Schimmel.', tr: 'Banyoda küf var.' },
      ],
      tip: 'Sorunu yazılı olarak da bildir (mektup veya e-posta) ve fotoğraf çek. Böylece elinde kanıt olur.',
    },
    {
      title: 'Komşularla',
      examples: [
        { de: 'Die Nachbarn sind sehr laut.', tr: 'Komşular çok gürültülü.' },
        { de: 'Bitte nicht so laut!', tr: 'Lütfen bu kadar gürültü yapmayın!' },
        { de: 'Den Müll bringen wir nach unten.', tr: 'Çöpü aşağı indiriyoruz.' },
      ],
      warn: 'Almanya’da gece 22:00 ile 6:00 arası **sessizlik saatleridir** (Nachtruhe). Bu saatlerde gürültü yapılmaz.',
    },
  ],
  practice: ex(
    gap('Die Heizung ist ___.', ['kaputt', 'laut', 'ruhig'], 0, 'Kalorifer bozuk.'),
    gap('Der Aufzug ___ nicht.', ['funktioniert', 'repariert', 'kaputt'], 0, 'Asansör çalışmıyor.'),
    gap('Können Sie die Heizung bitte ___?', ['reparieren', 'repariert', 'kaputt'], 0, 'Kaloriferi lütfen tamir edebilir misiniz?'),
    gap('Im Bad ist ___.', ['Schimmel', 'Müll', 'Hausmeister'], 0, 'Banyoda küf var.'),
    meaning('Der Wasserhahn tropft.', ['Musluk damlıyor.', 'Musluk çalışmıyor.', 'Su yok.'], 0),
    meaning('Die Nachbarn sind sehr laut.', ['Komşular çok gürültülü.', 'Komşular çok iyi.', 'Komşular evde yok.'], 0),
    situation('Kaloriferin bozuk. Kapıcıyı arıyorsun.', ['Guten Tag, die Heizung ist kaputt.', 'Guten Tag, die Heizung ist schön.', 'Guten Tag, ich bin die Heizung.'], 0),
    pick('Gece saat 23:00. Komşular çok yüksek sesle müzik dinliyor. Bu…', ['Almanya’da sessizlik saatlerine aykırı', 'Normal ve serbest', 'Sadece hafta sonu yasak'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['kaputt', 'bozuk'],
      ['der Hausmeister', 'kapıcı'],
      ['der Wasserhahn', 'musluk'],
      ['der Schimmel', 'küf'],
    ]),
    read(
      {
        dialog: [
          { who: 'Hatice', de: 'Guten Tag, Herr Becker. Hier ist Hatice Yılmaz, Wohnung drei.' },
          { who: 'Ev sahibi', de: 'Guten Tag, Frau Yılmaz. Was ist passiert?' },
          { who: 'Hatice', de: 'Die Heizung funktioniert nicht und wir haben kein Warmwasser.' },
          { who: 'Ev sahibi', de: 'Der Hausmeister kommt morgen um neun Uhr.' },
          { who: 'Hatice', de: 'Danke schön!' },
        ],
      },
      [
        { q: 'Sorun ne?', opts: ['Kalorifer çalışmıyor ve sıcak su yok', 'Musluk damlıyor', 'Komşular gürültülü'], a: 0 },
        { q: 'Kim gelecek?', opts: ['Kapıcı', 'Ev sahibi', 'Komşu'], a: 0 },
        { q: 'Ne zaman?', opts: ['Yarın saat 9’da', 'Bugün', 'Pazartesi'], a: 0 },
      ],
    ),
    order('Können Sie die Heizung bitte reparieren?', 'Kaloriferi lütfen tamir edebilir misiniz?'),
    err('Der Wasserhahn ist kaputten.', 3, 'kaputt', 'Musluk bozuk.', '`kaputt` değişmez: `Der Wasserhahn ist kaputt.`'),
    typeIn('Almanca yaz: bozuk', ['kaputt'], { tr: 'bozuk' }),
  ),
  review: ex(
    tf('Wir haben kein Warmwasser.', true, { tr: 'Sıcak suyumuz yok.' }),
    gap('Wann kommt der ___?', ['Hausmeister', 'Schimmel', 'Müll'], 0, 'Kapıcı ne zaman geliyor?'),
  ),
  test: ex(
    translate('Asansör çalışmıyor.', ['Der Aufzug funktioniert nicht.', 'Der Aufzug ist nicht laut.', 'Der Aufzug repariert nicht.'], 0),
    gap('Bitte nicht so ___! Es ist elf Uhr.', ['laut', 'kaputt', 'hell'], 0, 'Lütfen bu kadar gürültü yapmayın! Saat on bir.'),
    meaning('Der Hausmeister repariert den Wasserhahn.', ['Kapıcı musluğu tamir ediyor.', 'Kapıcı musluğu kırıyor.', 'Ev sahibi musluğu açıyor.'], 0),
    pick('`der Schimmel` ne demek?', ['küf', 'çöp', 'musluk'], 0, { lang: 'tr' }),
    situation('Banyoda küf var. Ev sahibine söyle.', ['Im Bad ist Schimmel.', 'Im Bad ist Müll.', 'Im Bad ist laut.'], 0),
    typeIn('Almanca yaz: kapıcı', ['Hausmeister', 'der Hausmeister'], { tr: 'kapıcı' }),
  ),
  summary: [
    '`… ist kaputt.` · `… funktioniert nicht.` · `Der Wasserhahn tropft.` · `Wir haben kein Warmwasser.`',
    'Haber ver: `der Hausmeister` veya `der Vermieter` · `Können Sie … reparieren?`',
    '`laut` (gürültülü) · 22:00–6:00 sessizlik saatleri · `der Schimmel` · `der Müll`',
  ],
});

export const A2_CH9: ChapterDef = {
  id: 'a2-9',
  title: 'Ev ve kira',
  description: 'Ev ilanları, kira ve yan giderler, evdeki sorunlar.',
  topics: [{ id: 'a2-9-1', title: 'Ev', lessons: [wohnungssuche, miete, problemeWohnung] }],
};
