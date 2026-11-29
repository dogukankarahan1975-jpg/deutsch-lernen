// B1 – Bölüm 11: İş ve resmî daireler (Arbeitsvertrag, Lohnabrechnung, Jobcenter und Ausländerbehörde)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const arbeitsvertrag = lesson({
  id: 'b1-arbeitsvertrag',
  title: 'İş sözleşmesi',
  goal: 'Bir iş sözleşmesinin önemli maddelerini anlamayı öğreneceksin: çalışma süresi, maaş, izin, deneme süresi, fesih.',
  intro: [
    'Yeni bir işe başlarken bir **iş sözleşmesi** imzalarsın. Bu sözleşmede çok önemli bilgiler vardır.',
    'Bu derste sözleşmedeki en önemli kelimeleri öğreneceksin – imzalamadan önce mutlaka oku!',
  ],
  words: [
    noun('arbeitsvertrag', 'der', 'Arbeitsvertrag', 'iş sözleşmesi', { pl: 'Arbeitsverträge', ok: 'arbaytsfertraak' }),
    noun('arbeitszeit', 'die', 'Arbeitszeit', 'çalışma süresi', { pl: 'Arbeitszeiten', ok: 'arbaytstsayt' }),
    noun('gehalt', 'das', 'Gehalt', 'maaş (aylık)', { pl: 'Gehälter', ok: 'gehalt' }),
    noun('probezeit', 'die', 'Probezeit', 'deneme süresi', { pl: '-', ok: 'proobetsayt' }),
    noun('kuendigungsfrist', 'die', 'Kündigungsfrist', 'fesih (ihbar) süresi', { pl: 'Kündigungsfristen', ok: 'kündigungsfrist' }),
    adj('befristet', 'befristet', 'süreli (belli bir tarihe kadar)', { ok: 'befristıt' }),
    adj('unbefristet', 'unbefristet', 'süresiz', { ok: 'unbefristıt' }),
  ],
  known: ['Urlaubstage', 'beträgt', 'dauert', 'dauern'],
  reuse: ['vertrag', 'lohn', 'urlaub', 'ueberstunde', 'teilzeit', 'arbeitgeber'],
  skills: [{ id: 'arbeitsvertrag', title: 'İş sözleşmesini anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Sözleşmede neler var?',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['die Arbeitszeit', 'çalışma süresi'],
          ['das Gehalt / der Lohn', 'maaş'],
          ['der Urlaub', 'yıllık izin'],
          ['die Probezeit', 'deneme süresi'],
          ['die Kündigungsfrist', 'fesih (ihbar) süresi'],
        ],
        deCols: [0],
      },
      tip: 'İmzalamadan önce bu beş bilgiyi bul. Anlamadığın bir şey varsa sor ya da birine okut.',
    },
    {
      title: 'Süreli mi, süresiz mi?',
      examples: [
        { de: 'Der Vertrag ist befristet bis zum 31. Dezember.', tr: 'Sözleşme 31 Aralık’a kadar süreli.' },
        { de: 'Der Vertrag ist unbefristet.', tr: 'Sözleşme süresiz.' },
      ],
      tip: '`unbefristet` daha güvencelidir: Sözleşme belli bir tarihte bitmez.',
    },
    {
      title: 'Saatler ve izin',
      examples: [
        { de: 'Die Arbeitszeit beträgt 40 Stunden pro Woche.', tr: 'Çalışma süresi haftada 40 saattir.' },
        { de: 'Sie haben 28 Urlaubstage im Jahr.', tr: 'Yılda 28 gün izniniz var.' },
        { de: 'Überstunden werden bezahlt.', tr: 'Fazla mesai ödenir.' },
      ],
      tip: '`beträgt` = … dır, tutar (resmî yazılarda): `Das Gehalt beträgt 2 500 Euro.`',
    },
    {
      title: 'Deneme süresi ve fesih',
      examples: [
        { de: 'Die Probezeit dauert sechs Monate.', tr: 'Deneme süresi altı ay sürer.' },
        { de: 'In der Probezeit beträgt die Kündigungsfrist zwei Wochen.', tr: 'Deneme süresinde fesih süresi iki haftadır.' },
      ],
      warn: 'Bir fesih (işten çıkarma) mektubu gelirse hemen yardım al – süreler kısadır!',
    },
  ],
  practice: ex(
    gap('Die Arbeitszeit beträgt 40 Stunden pro ___.', ['Woche', 'Jahr', 'Tag'], 0, 'Çalışma süresi haftada 40 saattir.'),
    gap('Der Vertrag ist ___ bis zum 31. Dezember.', ['befristet', 'unbefristet', 'beschädigt'], 0, 'Sözleşme 31 Aralık’a kadar süreli.'),
    gap('Die ___ dauert sechs Monate.', ['Probezeit', 'Arbeitszeit', 'Überstunde'], 0, 'Deneme süresi altı ay sürer.'),
    gap('Sie haben 28 ___ im Jahr.', ['Urlaubstage', 'Überstunden', 'Gehälter'], 0, 'Yılda 28 gün izniniz var.'),
    meaning('Der Vertrag ist unbefristet.', ['Sözleşme süresiz.', 'Sözleşme bitti.', 'Sözleşme bir yıllık.'], 0),
    meaning('Überstunden werden bezahlt.', ['Fazla mesai ödenir.', 'Fazla mesai yasak.', 'Fazla mesai ödenmez.'], 0),
    meaning('Das Gehalt beträgt 2 500 Euro.', ['Maaş 2 500 avro.', 'Maaş 2 500 avro arttı.', '2 500 avro ödemeniz gerekiyor.'], 0),
    pick('Hangi sözleşme daha güvenceli?', ['unbefristet', 'befristet'], 0),
    pick('`die Probezeit` ne demek?', ['deneme süresi', 'çalışma süresi', 'yıllık izin'], 0, { lang: 'tr' }),
    pick('Yeni bir iş sözleşmesi aldın. Ne yapmalısın?', ['Önce okumalı, anlamadığımı sormalı, sonra imzalamalıyım', 'Hemen okumadan imzalamalıyım', 'Sözleşmeyi atmalıyım'], 0, { lang: 'tr' }),
    compare(['Die Probezeit dauert sechs Monate.', 'Die Probezeit dauern sechs Monate.'], 0),
    translate('Sözleşme süresiz.', ['Der Vertrag ist unbefristet.', 'Der Vertrag ist befristet.', 'Der Vertrag ist gekündigt.'], 0),
    match('Eşleştir.', [
      ['Arbeitszeit', 'çalışma süresi'],
      ['Gehalt', 'maaş'],
      ['Probezeit', 'deneme süresi'],
      ['befristet', 'süreli'],
    ]),
    order('Die Arbeitszeit beträgt 40 Stunden pro Woche.', 'Çalışma süresi haftada 40 saattir.'),
    err('Die Probezeit dauert sechs Woche.', 4, 'Wochen', 'Deneme süresi altı hafta sürer.', 'Çoğul: `sechs Wochen`.'),
    read({ title: 'İş sözleşmesi', text: ['Arbeitsvertrag', 'Frau Ayşe Demir arbeitet ab 1. März als Verkäuferin.', 'Der Vertrag ist unbefristet.', 'Die Probezeit dauert sechs Monate.', 'Die Arbeitszeit beträgt 30 Stunden pro Woche (Teilzeit).', 'Das Gehalt beträgt 1 900 Euro im Monat.', 'Frau Demir hat 26 Urlaubstage im Jahr.'] }, [
      { q: 'Ayşe ne olarak çalışacak?', opts: ['Satıcı', 'Temizlikçi', 'Aşçı'], a: 0 },
      { q: 'Sözleşme nasıl?', opts: ['Süresiz', 'Bir yıllık', 'Altı aylık'], a: 0 },
      { q: 'Haftada kaç saat çalışacak?', opts: ['30 saat', '40 saat', '20 saat'], a: 0 },
      { q: 'Yılda kaç gün izni var?', opts: ['26 gün', '30 gün', '20 gün'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “süresiz”', ['unbefristet'], { de: 'Der Vertrag ist ___.', tr: 'Sözleşme süresiz.' }),
  ),
  review: ex(
    tf('Der Vertrag ist unbefristet.', true, { tr: 'Sözleşme süresiz.' }),
    gap('Die Probezeit ___ sechs Monate.', ['dauert', 'dauern', 'kostet'], 0, 'Deneme süresi altı ay sürer.'),
  ),
  test: ex(
    gap('In der Probezeit beträgt die ___ zwei Wochen.', ['Kündigungsfrist', 'Arbeitszeit', 'Überstunde'], 0, 'Deneme süresinde fesih süresi iki haftadır.'),
    meaning('Die Arbeitszeit beträgt 40 Stunden pro Woche.', ['Çalışma süresi haftada 40 saattir.', 'Haftada 40 avro kazanıyorum.', 'İzin 40 gündür.'], 0),
    translate('Fazla mesai ödenir.', ['Überstunden werden bezahlt.', 'Überstunden wird bezahlt.', 'Überstunden werden bezahlen.'], 0),
    pick('`befristet` ne demek?', ['süreli', 'süresiz', 'ücretsiz'], 0, { lang: 'tr' }),
    compare(['Der Vertrag ist befristet.', 'Der Vertrag sind befristet.'], 0),
    typeIn('Kelimeyi yaz: “maaş”', ['Gehalt'], { de: 'Das ___ beträgt 2 000 Euro.', tr: 'Maaş 2 000 avro.' }),
  ),
  summary: [
    '`der Arbeitsvertrag` = iş sözleşmesi · `die Arbeitszeit` · `das Gehalt` = maaş · `die Urlaubstage` = izin günleri',
    '`befristet` = süreli · `unbefristet` = süresiz · `die Probezeit` = deneme süresi · `die Kündigungsfrist` = fesih süresi',
    '`beträgt` = … dır, tutar · `dauert` = sürer – sözleşmeyi imzalamadan önce oku!',
  ],
});

// ---------------------------------------------------------------------------
const lohn = lesson({
  id: 'b1-lohn',
  title: 'Maaş bordrosu',
  goal: 'Maaş bordrosunu anlamayı öğreneceksin: brüt, net, vergi ve sigorta kesintileri.',
  intro: [
    'Her ay bir **maaş bordrosu** (`die Lohnabrechnung`) alırsın. Üzerinde birçok sayı vardır.',
    'Bu derste en önemli kelimeleri öğreneceksin: `brutto`, `netto`, `die Steuer`, `der Abzug`.',
  ],
  words: [
    noun('lohnabrechnung', 'die', 'Lohnabrechnung', 'maaş bordrosu', { pl: 'Lohnabrechnungen', ok: 'loonapreşnung' }),
    adj('brutto', 'brutto', 'brüt (kesintilerden önce)', { ok: 'bruto' }),
    adj('netto', 'netto', 'net (eline geçen)', { ok: 'neto' }),
    noun('steuer', 'die', 'Steuer', 'vergi', { pl: 'Steuern', ok: 'ştoyır' }),
    noun('abzug', 'der', 'Abzug', 'kesinti', { pl: 'Abzüge', ok: 'aptsuuk' }),
    noun('rente', 'die', 'Rente', 'emekli maaşı, emeklilik', { pl: 'Renten', ok: 'rente' }),
    verb('auszahlen', 'auszahlen', '(para) ödemek, vermek', { ok: 'austsaalın', forms: ['zahlt aus', 'ausgezahlt'] }),
  ],
  known: ['Lohnsteuer', 'Krankenversicherung', 'Rentenversicherung', 'Arbeitslosenversicherung', 'Bruttogehalt', 'Nettogehalt'],
  reuse: ['lohn', 'rentner', 'ueberstunde', 'konto'],
  skills: [{ id: 'lohnabrechnung', title: 'Maaş bordrosunu anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Brüt ve net',
      text: ['**Brutto** = toplam maaş (kesintilerden önce). **Netto** = hesabına gelen para (kesintilerden sonra).'],
      examples: [
        { de: 'Mein Gehalt ist 2 500 Euro brutto.', tr: 'Maaşım brüt 2 500 avro.' },
        { de: 'Netto bekomme ich 1 800 Euro.', tr: 'Net 1 800 avro alıyorum.' },
      ],
      tip: 'İş görüşmesinde maaş çoğu zaman **brutto** söylenir. Eline geçen para daha azdır!',
    },
    {
      title: 'Kesintiler',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['die Lohnsteuer', 'gelir vergisi'],
          ['die Krankenversicherung', 'sağlık sigortası'],
          ['die Rentenversicherung', 'emeklilik sigortası'],
          ['die Arbeitslosenversicherung', 'işsizlik sigortası'],
        ],
        deCols: [0],
      },
      tip: 'Bu kesintiler brüt maaştan kendiliğinden düşülür. Sigortalar seni korur: hastalıkta, emeklilikte, işsizlikte.',
    },
    {
      title: 'Emeklilik',
      examples: [
        { de: 'Mit 67 bekommt man Rente.', tr: '67 yaşında emekli maaşı alınır.' },
        { de: 'Meine Mutter ist Rentnerin.', tr: 'Annem emekli.' },
      ],
      tip: '`die Rente` = emekli maaşı · `der Rentner` / `die Rentnerin` = emekli kişi.',
    },
    {
      title: 'Bordroyu okumak',
      examples: [
        { de: 'Das Gehalt wird jeden Monat am 28. ausgezahlt.', tr: 'Maaş her ay 28’inde ödenir.' },
        { de: 'Überstunden: 5 Stunden – 75 Euro', tr: 'Fazla mesai: 5 saat – 75 avro' },
      ],
      tip: 'Bordroları sakla! Emeklilik ve vergi için önemlidir.',
    },
  ],
  practice: ex(
    gap('Mein Gehalt ist 2 500 Euro ___.', ['brutto', 'netto', 'Steuer'], 0, 'Maaşım brüt 2 500 avro.'),
    gap('___ bekomme ich 1 800 Euro.', ['Netto', 'Brutto', 'Rente'], 0, 'Net 1 800 avro alıyorum.'),
    gap('Ich bezahle jeden Monat ___.', ['Steuern', 'Rente', 'Netto'], 0, 'Her ay vergi ödüyorum.'),
    gap('Mit 67 bekommt man ___.', ['Rente', 'Gehalt', 'Steuer'], 0, '67 yaşında emekli maaşı alınır.'),
    meaning('Das Gehalt wird jeden Monat am 28. ausgezahlt.', ['Maaş her ay 28’inde ödenir.', 'Maaş 28 avro.', 'Maaş her yıl ödenir.'], 0),
    meaning('Meine Mutter ist Rentnerin.', ['Annem emekli.', 'Annem öğretmen.', 'Annem çalışıyor.'], 0),
    meaning('Die Abzüge sind hoch.', ['Kesintiler yüksek.', 'Maaş yüksek.', 'Vergi yok.'], 0),
    pick('Hesabına gelen para hangisi?', ['netto', 'brutto'], 0),
    pick('`die Lohnabrechnung` ne demek?', ['maaş bordrosu', 'iş sözleşmesi', 'vergi'], 0, { lang: 'tr' }),
    compare(['Das Gehalt wird ausgezahlt.', 'Das Gehalt werden ausgezahlt.'], 0),
    translate('Maaşım brüt 3 000 avro.', ['Mein Gehalt ist 3 000 Euro brutto.', 'Mein Gehalt ist 3 000 Euro netto.', 'Meine Steuer ist 3 000 Euro.'], 0),
    match('Eşleştir.', [
      ['brutto', 'brüt'],
      ['netto', 'net'],
      ['Steuer', 'vergi'],
      ['Abzug', 'kesinti'],
    ]),
    order('Netto bekomme ich 1 800 Euro.', 'Net 1 800 avro alıyorum.'),
    err('Das Gehalt wird jeden Monat ausgezahlen.', 5, 'ausgezahlt', 'Maaş her ay ödenir.', 'Passiv: `wird … ausgezahlt`.'),
    read({ title: 'Maaş bordrosu', text: ['Lohnabrechnung – Mai', 'Name: Murat Kaya', 'Bruttogehalt: 2 600 Euro', 'Lohnsteuer: 280 Euro', 'Krankenversicherung: 210 Euro', 'Rentenversicherung: 240 Euro', 'Arbeitslosenversicherung: 80 Euro', 'Nettogehalt: 1 790 Euro'] }, [
      { q: 'Murat’ın brüt maaşı ne kadar?', opts: ['2 600 avro', '1 790 avro', '280 avro'], a: 0 },
      { q: 'Murat’ın hesabına ne kadar geliyor?', opts: ['1 790 avro', '2 600 avro', '2 320 avro'], a: 0 },
      { q: 'Vergi ne kadar?', opts: ['280 avro', '210 avro', '240 avro'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “vergi”', ['Steuer'], { de: 'Die ___ ist hoch.', tr: 'Vergi yüksek.' }),
  ),
  review: ex(
    tf('Brutto ist mehr als netto.', true, { tr: 'Brüt, netten daha fazladır.' }),
    gap('Mein Vater bekommt ___.', ['Rente', 'Steuer', 'Abzug'], 0, 'Babam emekli maaşı alıyor.'),
  ),
  test: ex(
    gap('Das ___ beträgt 2 400 Euro brutto.', ['Gehalt', 'Steuer', 'Rente'], 0, 'Maaş brüt 2 400 avro.'),
    meaning('Netto bekomme ich 1 900 Euro.', ['Net 1 900 avro alıyorum.', 'Brüt 1 900 avro alıyorum.', '1 900 avro vergi ödüyorum.'], 0),
    translate('Kesintiler yüksek.', ['Die Abzüge sind hoch.', 'Die Abzüge ist hoch.', 'Der Abzug sind hoch.'], 0),
    pick('`die Rente` ne demek?', ['emekli maaşı', 'kira', 'vergi'], 0, { lang: 'tr' }),
    compare(['Das Gehalt wird ausgezahlt.', 'Das Gehalt wird auszahlen.'], 0),
    typeIn('Kelimeyi yaz: “net”', ['netto'], { de: 'Ich bekomme 1 800 Euro ___.', tr: 'Net 1 800 avro alıyorum.' }),
  ),
  summary: [
    '`brutto` = brüt (kesintilerden önce) · `netto` = net (eline geçen) · `die Lohnabrechnung` = maaş bordrosu',
    'Kesintiler (`die Abzüge`): `die Steuer` (vergi), sağlık, emeklilik ve işsizlik sigortası',
    '`die Rente` = emekli maaşı · `wird ausgezahlt` = ödenir · Bordroları sakla!',
  ],
});

// ---------------------------------------------------------------------------
const behoerde = lesson({
  id: 'b1-behoerde',
  title: 'Jobcenter ve yabancılar dairesi',
  goal: 'Jobcenter ve yabancılar dairesi (Ausländerbehörde) yazılarındaki önemli kelimeleri öğreneceksin.',
  intro: [
    'Almanya’da yaşarken bazı dairelerle sık sık yazışırsın: **Jobcenter**, **Agentur für Arbeit**, **Ausländerbehörde** …',
    'Bu derste bu yazılarda sık geçen kelimeleri öğreneceksin: oturma izni, uzatmak, davet, yardımlar.',
  ],
  words: [
    noun('jobcenter', 'das', 'Jobcenter', 'Jobcenter (iş ve sosyal yardım dairesi)', { pl: 'Jobcenter', ok: 'cobsentır' }),
    noun('agentur-fuer-arbeit', 'die', 'Agentur für Arbeit', 'iş ajansı (iş arayanlar için)', { pl: '-', ok: 'agentuur füür arbayt' }),
    noun('auslaenderbehoerde', 'die', 'Ausländerbehörde', 'yabancılar dairesi', { pl: 'Ausländerbehörden', ok: 'auslendırbehöörde' }),
    noun('aufenthaltstitel', 'der', 'Aufenthaltstitel', 'oturma izni', { pl: 'Aufenthaltstitel', ok: 'aufınthaltstiitıl' }),
    adj('gueltig', 'gültig', 'geçerli', { ok: 'gültih' }),
    noun('einladung', 'die', 'Einladung', 'davet', { pl: 'Einladungen', ok: 'aynlaadung' }),
    noun('leistungen', 'die', 'Leistungen', 'yardımlar, ödemeler (daireden)', { pl: '-', ok: 'laystungın' }),
  ],
  known: ['erscheinen'],
  reuse: ['verlaengern', 'reisepass', 'buergeramt', 'anmeldung', 'arbeitslos'],
  skills: [{ id: 'behoerden', title: 'Jobcenter ve yabancılar dairesi yazıları', type: 'reading' }],
  explain: [
    {
      title: 'Hangi daire ne yapar?',
      table: {
        head: ['daire', 'ne için?'],
        rows: [
          ['das Jobcenter', 'iş arayanlar ve sosyal yardım'],
          ['die Agentur für Arbeit', 'iş arama, işsizlik parası'],
          ['die Ausländerbehörde', 'oturma izni, pasaport işleri'],
          ['das Bürgeramt', 'adres kaydı (Anmeldung)'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Oturma izni',
      examples: [
        { de: 'Mein Aufenthaltstitel ist bis 2027 gültig.', tr: 'Oturma iznim 2027’ye kadar geçerli.' },
        { de: 'Ich möchte meinen Aufenthaltstitel verlängern.', tr: 'Oturma iznimi uzatmak istiyorum.' },
        { de: 'Ihr Reisepass ist nicht mehr gültig.', tr: 'Pasaportunuz artık geçerli değil.' },
      ],
      tip: 'Bitiş tarihini kontrol et! Uzatmak için **erken** (birkaç ay önce) randevu al.',
    },
    {
      title: 'Davet mektubu',
      examples: [
        { de: 'Einladung zum Termin am 12. Mai um 9 Uhr', tr: '12 Mayıs saat 9’daki randevuya davet' },
        { de: 'Bitte erscheinen Sie pünktlich.', tr: 'Lütfen tam zamanında gelin.' },
        { de: 'Bitte bringen Sie Ihren Reisepass und ein Foto mit.', tr: 'Lütfen pasaportunuzu ve bir fotoğraf getirin.' },
      ],
      tip: '`erscheinen` = (resmî) gelmek, hazır bulunmak. Gelemezsen **önceden** haber ver!',
    },
    {
      title: 'Jobcenter yazıları',
      examples: [
        { de: 'Sie bekommen ab 1. Juli Leistungen.', tr: '1 Temmuz’dan itibaren yardım alacaksınız.' },
        { de: 'Bitte teilen Sie uns sofort mit, wenn Sie eine Arbeit finden.', tr: 'Bir iş bulursanız lütfen hemen bize bildirin.' },
        { de: 'Wenn Sie ohne Grund nicht kommen, kann es Probleme geben.', tr: 'Sebepsiz gelmezseniz sorun çıkabilir.' },
      ],
      warn: 'Randevulara git ya da önceden haber ver. Değişiklikleri (yeni iş, yeni adres) hemen bildir.',
    },
  ],
  practice: ex(
    gap('Mein Aufenthaltstitel ist bis 2027 ___.', ['gültig', 'gefährlich', 'gebraucht'], 0, 'Oturma iznim 2027’ye kadar geçerli.'),
    gap('Ich möchte meinen Aufenthaltstitel ___.', ['verlängern', 'verkaufen', 'verletzen'], 0, 'Oturma iznimi uzatmak istiyorum.'),
    gap('Bitte ___ Sie pünktlich.', ['erscheinen', 'erwarten', 'erhalten'], 0, 'Lütfen tam zamanında gelin.'),
    gap('Sie bekommen ab 1. Juli ___.', ['Leistungen', 'Lieferungen', 'Lösungen'], 0, '1 Temmuz’dan itibaren yardım alacaksınız.'),
    meaning('Ihr Reisepass ist nicht mehr gültig.', ['Pasaportunuz artık geçerli değil.', 'Pasaportunuz kayboldu.', 'Pasaportunuz hazır.'], 0),
    meaning('Bitte teilen Sie uns sofort mit, wenn Sie eine Arbeit finden.', ['Bir iş bulursanız lütfen hemen bize bildirin.', 'Lütfen hemen bir iş bulun.', 'Size bir iş bulduk.'], 0),
    meaning('Einladung zum Termin am 12. Mai um 9 Uhr', ['12 Mayıs saat 9’daki randevuya davet', '12 Mayıs’ta saat 9’a kadar ödeme', '9 Mayıs’ta 12 randevu'], 0),
    pick('Oturma izni için hangi daireye gidersin?', ['die Ausländerbehörde', 'die Krankenkasse', 'die Agentur für Arbeit'], 0),
    pick('Randevuna gidemiyorsun. Ne yapmalısın?', ['Önceden haber vermeliyim', 'Hiçbir şey yapmamalıyım', 'Bir sonraki ay gitmeliyim'], 0, { lang: 'tr' }),
    situation('Yabancılar dairesini arıyorsun. Oturma iznini uzatmak istiyorsun.', ['Ich möchte meinen Aufenthaltstitel verlängern.', 'Ich möchte meinen Aufenthaltstitel verkaufen.', 'Ich möchte meinen Aufenthaltstitel melden.'], 0),
    compare(['Mein Reisepass ist nicht mehr gültig.', 'Mein Reisepass ist nicht gültig mehr.'], 0),
    translate('Oturma iznim 2026’ya kadar geçerli.', ['Mein Aufenthaltstitel ist bis 2026 gültig.', 'Mein Aufenthaltstitel ist seit 2026 gültig.', 'Mein Aufenthaltstitel ist 2026 verlängert.'], 0),
    match('Eşleştir.', [
      ['Aufenthaltstitel', 'oturma izni'],
      ['gültig', 'geçerli'],
      ['Einladung', 'davet'],
      ['Leistungen', 'yardımlar'],
    ]),
    order('Bitte bringen Sie Ihren Reisepass mit.', 'Lütfen pasaportunuzu getirin.'),
    err('Ich möchte meinen Aufenthaltstitel verlängert.', 4, 'verlängern', 'Oturma iznimi uzatmak istiyorum.', '`möchte` ile fiil sözlükteki hâliyle gelir: `verlängern`.'),
    read({ title: 'Yabancılar dairesinden mektup', text: ['Stadt Bremen – Ausländerbehörde', 'Aktenzeichen: 77 201', 'Sehr geehrter Herr Yusuf Aydın,', 'Ihr Aufenthaltstitel ist noch bis zum 30. September gültig.', 'Bitte kommen Sie am 15. August um 10 Uhr zu uns.', 'Bitte bringen Sie Ihren Reisepass, ein Foto und Ihren Arbeitsvertrag mit.', 'Wenn Sie nicht kommen können, rufen Sie uns bitte vorher an.', 'Mit freundlichen Grüßen'] }, [
      { q: 'Yusuf’un oturma izni ne zamana kadar geçerli?', opts: ['30 Eylül’e kadar', '15 Ağustos’a kadar', '30 Ağustos’a kadar'], a: 0 },
      { q: 'Randevu ne zaman?', opts: ['15 Ağustos saat 10’da', '30 Eylül saat 10’da', '15 Eylül saat 9’da'], a: 0 },
      { q: 'Yusuf neleri getirmeli?', opts: ['Pasaport, fotoğraf ve iş sözleşmesi', 'Sadece kimlik kartı', 'Kira sözleşmesi'], a: 0 },
      { q: 'Gelemezse ne yapmalı?', opts: ['Önceden aramalı', 'Hiçbir şey', 'Bir ay sonra gelmeli'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “geçerli”', ['gültig'], { de: 'Mein Reisepass ist bis 2030 ___.', tr: 'Pasaportum 2030’a kadar geçerli.' }),
  ),
  review: ex(
    tf('Mein Aufenthaltstitel ist gültig.', true, { tr: 'Oturma iznim geçerli.' }),
    gap('Bitte ___ Sie Ihren Reisepass mit.', ['bringen', 'bekommen', 'erwarten'], 0, 'Lütfen pasaportunuzu getirin.'),
  ),
  test: ex(
    gap('Ich habe eine ___ zum Termin bekommen.', ['Einladung', 'Lösung', 'Lieferung'], 0, 'Randevuya bir davet aldım.'),
    meaning('Ich möchte meinen Aufenthaltstitel verlängern.', ['Oturma iznimi uzatmak istiyorum.', 'Oturma iznimi kaybettim.', 'Oturma izni istemiyorum.'], 0),
    translate('Lütfen tam zamanında gelin.', ['Bitte erscheinen Sie pünktlich.', 'Bitte erwarten Sie pünktlich.', 'Bitte erscheinen Sie spät.'], 0),
    pick('`das Jobcenter` ne için?', ['İş arayanlar ve sosyal yardım', 'Oturma izni', 'Sağlık sigortası'], 0, { lang: 'tr' }),
    compare(['Der Reisepass ist nicht mehr gültig.', 'Der Reisepass sind nicht mehr gültig.'], 0),
    typeIn('Fiili yaz: “uzatmak”', ['verlängern'], { de: 'Ich möchte den Vertrag ___.', tr: 'Sözleşmeyi uzatmak istiyorum.' }),
  ),
  summary: [
    '`das Jobcenter` · `die Agentur für Arbeit` · `die Ausländerbehörde` = yabancılar dairesi',
    '`der Aufenthaltstitel` = oturma izni · `gültig` = geçerli · `verlängern` = uzatmak – erken randevu al!',
    '`die Einladung` = davet · `Bitte erscheinen Sie pünktlich.` · `die Leistungen` = yardımlar · Değişiklikleri hemen bildir',
  ],
});

export const B1_CH11: ChapterDef = {
  id: 'b1-11',
  title: 'İş ve resmî daireler',
  description: 'İş sözleşmesi, maaş bordrosu, Jobcenter ve yabancılar dairesi.',
  topics: [
    { id: 'b1-11-1', title: 'İş', lessons: [arbeitsvertrag, lohn] },
    { id: 'b1-11-2', title: 'Resmî daireler', lessons: [behoerde] },
  ],
};
