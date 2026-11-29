// B1+ – Bölüm 4: Zor günlük durumlar (Online-Kauf und Rückgabe, Schule, Konflikte lösen)
import type { ChapterDef } from '../../types';
import { compare, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const reklamation = lesson({
  id: 'b1p-reklamation',
  title: 'Online alışveriş ve iade',
  goal: 'İnternetten alışverişte siparişi, teslimatı ve iadeyi anlamayı öğreneceksin: `bestellen`, `zurückschicken`, `das Widerrufsrecht`.',
  intro: [
    'Bugün birçok şeyi internetten sipariş ediyoruz. Ama bazen ürün yanlış, bozuk ya da beden olmuyor.',
    'Bu derste online alışverişin kelimelerini ve iade etmeyi öğreneceksin. İyi haber: Almanya’da internetten aldığın çoğu şeyi **14 gün içinde** geri gönderebilirsin.',
  ],
  words: [
    verb('bestellen', 'bestellen', 'sipariş etmek', { ok: 'beştelın', forms: ['bestelle', 'bestellt'] }),
    noun('bestellung', 'die', 'Bestellung', 'sipariş', { pl: 'Bestellungen', ok: 'beştelung' }),
    verb('zurueckschicken', 'zurückschicken', 'geri göndermek', { ok: 'tsurükşikın', forms: ['schicke zurück', 'schickt zurück', 'zurückgeschickt'] }),
    noun('ware', 'die', 'Ware', 'ürün, mal', { pl: 'Waren', ok: 'vaare' }),
    noun('widerrufsrecht', 'das', 'Widerrufsrecht', 'cayma hakkı', { pl: '-', ok: 'viidırruufsreht' }),
    noun('kundenservice', 'der', 'Kundenservice', 'müşteri hizmetleri', { pl: '-', ok: 'kundınzörvis' }),
  ],
  known: ['falsche', 'Bestellnummer', 'Rücksendung'],
  reuse: ['lieferung', 'paket', 'jacke', 'groesse'],
  skills: [{ id: 'online-kauf', title: 'Online alışveriş ve iade', type: 'communication' }],
  explain: [
    {
      title: 'Online alışveriş',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['bestellen', 'sipariş etmek'],
          ['die Bestellung', 'sipariş'],
          ['die Lieferung', 'teslimat'],
          ['das Paket', 'paket'],
          ['zurückschicken', 'geri göndermek'],
        ],
        deCols: [0],
      },
    },
    {
      title: '14 gün cayma hakkı',
      text: ['İnternetten aldığın çoğu üründe **14 günlük** `Widerrufsrecht` (cayma hakkı) vardır: Ürünü sebep söylemeden geri gönderebilir ve paranı geri alabilirsin.'],
      examples: [
        { de: 'Sie haben ein Widerrufsrecht von 14 Tagen.', tr: '14 günlük cayma hakkınız var.' },
        { de: 'Bitte schicken Sie die Ware innerhalb von 14 Tagen zurück.', tr: 'Lütfen ürünü 14 gün içinde geri gönderin.' },
      ],
      warn: 'Süre, paketi **aldığın** gün başlar. Kutuyu, faturayı ve sipariş numarasını (`die Bestellnummer`) sakla!',
    },
    {
      title: 'Kibar bir iade yazısı',
      examples: [
        { de: 'Ich habe am 3. Mai eine Jacke bestellt.', tr: '3 Mayıs’ta bir ceket sipariş ettim.' },
        { de: 'Leider passt sie nicht. Sie ist zu klein.', tr: 'Maalesef olmuyor. Çok küçük.' },
        { de: 'Ich möchte die Jacke zurückschicken und mein Geld zurück.', tr: 'Ceketi geri göndermek ve paramı geri almak istiyorum.' },
      ],
    },
    {
      title: 'Sorunlar',
      examples: [
        { de: 'Das Paket ist nicht angekommen.', tr: 'Paket gelmedi.' },
        { de: 'Ich habe die falsche Größe bekommen.', tr: 'Yanlış beden geldi.' },
        { de: 'Ich rufe den Kundenservice an.', tr: 'Müşteri hizmetlerini arıyorum.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich habe im Internet eine Jacke ___.', ['bestellt', 'bestellen', 'bestelle'], 0, 'İnternetten bir ceket sipariş ettim.'),
    gap('Die Jacke ist zu klein. Ich schicke sie ___.', ['zurück', 'ab', 'an'], 0, 'Ceket çok küçük. Onu geri gönderiyorum.'),
    gap('Sie haben ein ___ von 14 Tagen.', ['Widerrufsrecht', 'Kundenservice', 'Paket'], 0, '14 günlük cayma hakkınız var.'),
    gap('Das Paket ist nicht ___.', ['angekommen', 'ankommen', 'ankam'], 0, 'Paket gelmedi.'),
    meaning('Bitte schicken Sie die Ware innerhalb von 14 Tagen zurück.', ['Lütfen ürünü 14 gün içinde geri gönderin.', 'Ürün 14 gün sonra gelecek.', 'Lütfen 14 gün bekleyin.'], 0),
    meaning('Ich habe die falsche Größe bekommen.', ['Yanlış beden geldi.', 'Doğru beden geldi.', 'Bedenimi bilmiyorum.'], 0),
    meaning('Ich rufe den Kundenservice an.', ['Müşteri hizmetlerini arıyorum.', 'Müşteri hizmetleri beni aradı.', 'Bir sipariş veriyorum.'], 0),
    pick('İnternetten aldığın ceket olmadı. Almanya’da genelde ne kadar sürede geri gönderebilirsin?', ['14 gün içinde', '1 gün içinde', 'Hiç gönderemezsin'], 0, { lang: 'tr' }),
    pick('İade için neyi saklamalısın?', ['Kutuyu, faturayı ve sipariş numarasını', 'Sadece etiketi', 'Hiçbir şeyi'], 0, { lang: 'tr' }),
    situation('Müşteri hizmetlerine yazıyorsun: Ceket çok küçük, geri göndermek istiyorsun.', ['Die Jacke ist leider zu klein. Ich möchte sie zurückschicken.', 'Die Jacke ist sehr schön. Ich möchte noch eine.', 'Ich möchte eine Jacke bestellen.'], 0),
    compare(['Ich schicke die Jacke zurück.', 'Ich schicke zurück die Jacke.'], 0, { why: 'Ayrılabilen fiilin parçası en sonda: `schicke … zurück`.' }),
    translate('Paket gelmedi.', ['Das Paket ist nicht angekommen.', 'Das Paket hat nicht angekommen.', 'Das Paket kommt nicht an.'], 0),
    match('Eşleştir.', [
      ['bestellen', 'sipariş etmek'],
      ['zurückschicken', 'geri göndermek'],
      ['Ware', 'ürün'],
      ['Widerrufsrecht', 'cayma hakkı'],
    ]),
    order('Ich möchte die Jacke zurückschicken.', 'Ceketi geri göndermek istiyorum.'),
    err('Ich habe gestern eine Jacke bestellen.', 5, 'bestellt', 'Dün bir ceket sipariş ettim.', 'Perfekt: `habe … bestellt`.'),
    read({ title: 'İade e-postası', text: ['Betreff: Rücksendung – Bestellnummer 48 213', 'Sehr geehrte Damen und Herren,', 'am 3. Mai habe ich bei Ihnen eine Jacke bestellt.', 'Leider ist sie zu klein.', 'Ich möchte die Jacke zurückschicken und mein Geld zurück.', 'Können Sie mir bitte sagen, was ich tun muss?', 'Mit freundlichen Grüßen', 'Elif Kaya'] }, [
      { q: 'Elif ne sipariş etmişti?', opts: ['Bir ceket', 'Bir elbise', 'Bir çanta'], a: 0 },
      { q: 'Sorun ne?', opts: ['Ceket çok küçük', 'Ceket hasarlı', 'Ceket gelmedi'], a: 0 },
      { q: 'Elif ne istiyor?', opts: ['Ceketi geri gönderip parasını almak', 'Daha büyük bir ceket', 'Bir indirim'], a: 0 },
    ]),
    typeIn('Fiili yaz: “sipariş etmek”', ['bestellen'], { de: 'Ich möchte einen Tisch ___.', tr: 'Bir masa sipariş etmek istiyorum.' }),
  ),
  review: ex(
    tf('Ich habe eine Jacke bestellt.', true, { tr: 'Bir ceket sipariş ettim.' }),
    gap('Ich schicke die Ware ___.', ['zurück', 'ab', 'auf'], 0, 'Ürünü geri gönderiyorum.'),
  ),
  test: ex(
    gap('Meine ___ ist noch nicht angekommen.', ['Bestellung', 'Größe', 'Jacke'], 0, 'Siparişim henüz gelmedi.'),
    meaning('Sie haben ein Widerrufsrecht von 14 Tagen.', ['14 günlük cayma hakkınız var.', '14 gün içinde ödemelisiniz.', 'Ürün 14 gün sonra gelir.'], 0),
    translate('Ceketi geri göndermek istiyorum.', ['Ich möchte die Jacke zurückschicken.', 'Ich möchte die Jacke bestellen.', 'Ich möchte die Jacke kaufen.'], 0),
    pick('`der Kundenservice` ne demek?', ['müşteri hizmetleri', 'kargo', 'mağaza'], 0, { lang: 'tr' }),
    compare(['Das Paket ist nicht angekommen.', 'Das Paket hat nicht angekommen.'], 0),
    typeIn('Kelimeyi yaz: “sipariş”', ['Bestellung'], { de: 'Meine ___ ist da.', tr: 'Siparişim geldi.' }),
  ),
  summary: [
    '`bestellen` = sipariş etmek · `die Bestellung` · `die Lieferung` · `zurückschicken` = geri göndermek',
    '`das Widerrufsrecht`: çoğu üründe **14 gün** – sebep söylemeden geri gönderebilirsin',
    'Kutuyu, faturayı ve sipariş numarasını sakla · Sorun olursa: `der Kundenservice`',
  ],
});

// ---------------------------------------------------------------------------
const elternabend = lesson({
  id: 'b1p-elternabend',
  title: 'Okul ve veli toplantısı',
  goal: 'Okuldan gelen yazıları anlamayı öğreneceksin: veli toplantısı, okul gezisi, hastalık için mazeret yazısı.',
  intro: [
    'Çocukların ya da torunların okula gidiyorsa okuldan sık sık mektup gelir.',
    'Bu derste en önemli okul kelimelerini öğreneceksin: `der Elternabend`, `die Klassenfahrt`, `die Entschuldigung`.',
  ],
  words: [
    noun('klasse', 'die', 'Klasse', 'sınıf', { pl: 'Klassen', ok: 'klase' }),
    noun('hausaufgaben', 'die', 'Hausaufgaben', 'ev ödevi', { pl: '-', ok: 'hausaufgaabın' }),
    noun('zeugnis', 'das', 'Zeugnis', 'karne', { pl: 'Zeugnisse', ok: 'tsoyknis' }),
    noun('elternabend', 'der', 'Elternabend', 'veli toplantısı', { pl: 'Elternabende', ok: 'eltırnaabınt' }),
    noun('klassenfahrt', 'die', 'Klassenfahrt', 'okul gezisi (birkaç günlük)', { pl: 'Klassenfahrten', ok: 'klasınfaart' }),
    verb('teilnehmen', 'teilnehmen', 'katılmak', { ok: 'taylneemın', forms: ['nehme teil', 'nimmt teil', 'teilgenommen'] }),
  ],
  known: ['Fahrt', 'Zettel', 'Klassenlehrerin'],
  reuse: ['schule', 'lehrer', 'eltern', 'entschuldigung'],
  skills: [{ id: 'schule', title: 'Okuldan gelen yazılar', type: 'reading' }],
  explain: [
    {
      title: 'Okul kelimeleri',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['die Klasse', 'sınıf'],
          ['der Lehrer / die Lehrerin', 'öğretmen'],
          ['die Hausaufgaben', 'ev ödevi'],
          ['das Zeugnis', 'karne'],
          ['der Elternabend', 'veli toplantısı'],
          ['die Klassenfahrt', 'okul gezisi'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Veli toplantısı',
      examples: [
        { de: 'Am Dienstag um 19 Uhr ist Elternabend.', tr: 'Salı saat 19’da veli toplantısı var.' },
        { de: 'Wir sprechen über die Klassenfahrt.', tr: 'Okul gezisi hakkında konuşacağız.' },
        { de: 'Bitte nehmen Sie teil.', tr: 'Lütfen katılın.' },
      ],
      tip: 'Veli toplantısına giderken aileden birini tercüman olarak götürebilirsin. Soru sormak serbest!',
    },
    {
      title: 'Hastalık: mazeret yazısı',
      text: ['Çocuk hastaysa okula **o sabah** haber verilir. Sonra yazılı bir mazeret (`die Entschuldigung`) verilir.'],
      examples: [
        { de: 'Sehr geehrte Frau Weber, mein Sohn Emre war vom 4. bis 6. März krank.', tr: 'Sayın Bayan Weber, oğlum Emre 4–6 Mart arası hastaydı.' },
        { de: 'Er konnte nicht in die Schule kommen.', tr: 'Okula gelemedi.' },
      ],
      tip: '`die Entschuldigung` burada “özür” değil, **mazeret yazısı** demektir.',
    },
    {
      title: 'Okul gezisi',
      examples: [
        { de: 'Die Klasse 5 macht eine Klassenfahrt nach Hamburg.', tr: '5. sınıf Hamburg’a bir okul gezisi yapıyor.' },
        { de: 'Die Fahrt kostet 150 Euro.', tr: 'Gezi 150 avro.' },
        { de: 'Bitte unterschreiben Sie und geben Sie den Zettel bis Freitag zurück.', tr: 'Lütfen imzalayın ve kâğıdı cumaya kadar geri verin.' },
      ],
      tip: 'Para sorunu varsa okula sor: Çoğu zaman bir yardım imkânı vardır.',
    },
  ],
  practice: ex(
    gap('Am Dienstag ist ___.', ['Elternabend', 'Zeugnis', 'Hausaufgaben'], 0, 'Salı günü veli toplantısı var.'),
    gap('Mein Sohn macht seine ___.', ['Hausaufgaben', 'Klassenfahrt', 'Elternabend'], 0, 'Oğlum ödevini yapıyor.'),
    gap('Bitte ___ Sie am Elternabend teil.', ['nehmen', 'nimmt', 'genommen'], 0, 'Lütfen veli toplantısına katılın.'),
    gap('Die Klasse macht eine ___ nach Hamburg.', ['Klassenfahrt', 'Klasse', 'Entschuldigung'], 0, 'Sınıf Hamburg’a bir okul gezisi yapıyor.'),
    meaning('Mein Sohn war vom 4. bis 6. März krank.', ['Oğlum 4–6 Mart arası hastaydı.', 'Oğlum 4 Mart’tan beri hasta.', 'Oğlum 6 Mart’ta hasta olacak.'], 0),
    meaning('Im Juli gibt es Zeugnisse.', ['Temmuzda karneler veriliyor.', 'Temmuzda okul gezisi var.', 'Temmuzda ödev yok.'], 0),
    meaning('Bitte geben Sie den Zettel bis Freitag zurück.', ['Lütfen kâğıdı cumaya kadar geri verin.', 'Lütfen kâğıdı cuma günü imzalayın.', 'Kâğıt cuma günü gelecek.'], 0),
    pick('Okulda `die Entschuldigung` ne demek?', ['mazeret yazısı', 'ödev', 'karne'], 0, { lang: 'tr' }),
    pick('Çocuk sabah hasta. Ne yaparsın?', ['O sabah okula haber veririm, sonra mazeret yazısı veririm', 'Hiçbir şey yapmam', 'Bir hafta sonra haber veririm'], 0, { lang: 'tr' }),
    situation('Öğretmene yazıyorsun: Kızın dün hastaydı ve gelemedi.', ['Meine Tochter war gestern krank und konnte nicht kommen.', 'Meine Tochter ist morgen krank.', 'Meine Tochter hat keine Lust.'], 0),
    compare(['Ich nehme am Elternabend teil.', 'Ich nehme teil am Elternabend.'], 0, { why: 'Ayrılabilen fiilin parçası en sonda: `… teil`.' }),
    translate('Veli toplantısı ne zaman?', ['Wann ist der Elternabend?', 'Wo ist der Elternabend?', 'Wann ist die Klassenfahrt?'], 0),
    match('Eşleştir.', [
      ['Zeugnis', 'karne'],
      ['Klasse', 'sınıf'],
      ['Hausaufgaben', 'ev ödevi'],
      ['Elternabend', 'veli toplantısı'],
    ]),
    order('Am Dienstag um 19 Uhr ist Elternabend.', 'Salı saat 19’da veli toplantısı var.'),
    err('Ich nehme am Elternabend teilnehmen.', 4, 'teil', 'Veli toplantısına katılıyorum.', 'Ayrılabilen fiil: `nehme … teil`.'),
    read({ title: 'Okuldan mektup', text: ['Liebe Eltern der Klasse 3,', 'am Dienstag, den 14. Oktober, um 19 Uhr ist Elternabend.', 'Wir sprechen über die Klassenfahrt im Mai und über die Hausaufgaben.', 'Die Klassenfahrt geht nach Bremen und kostet 120 Euro.', 'Bitte geben Sie den Zettel bis Freitag zurück.', 'Viele Grüße', 'Frau Schneider, Klassenlehrerin'] }, [
      { q: 'Veli toplantısı ne zaman?', opts: ['14 Ekim salı, saat 19’da', '14 Mayıs, saat 19’da', 'Cuma günü'], a: 0 },
      { q: 'Toplantıda neler konuşulacak?', opts: ['Okul gezisi ve ödevler', 'Karneler', 'Yeni öğretmen'], a: 0 },
      { q: 'Okul gezisi nereye?', opts: ['Bremen’e', 'Hamburg’a', 'Berlin’e'], a: 0 },
      { q: 'Kâğıt ne zamana kadar geri verilmeli?', opts: ['Cumaya kadar', 'Salıya kadar', 'Mayısa kadar'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “karne”', ['Zeugnis'], { de: 'Mein Enkel hat ein gutes ___.', tr: 'Torunumun karnesi iyi.' }),
  ),
  review: ex(
    tf('Am Dienstag ist Elternabend.', true, { tr: 'Salı günü veli toplantısı var.' }),
    gap('Die Kinder machen ___.', ['Hausaufgaben', 'Zeugnis', 'Elternabend'], 0, 'Çocuklar ödev yapıyor.'),
  ),
  test: ex(
    gap('Die ___ kostet 120 Euro.', ['Klassenfahrt', 'Klasse', 'Hausaufgaben'], 0, 'Okul gezisi 120 avro.'),
    meaning('Bitte nehmen Sie am Elternabend teil.', ['Lütfen veli toplantısına katılın.', 'Veli toplantısı iptal oldu.', 'Lütfen ödevleri getirin.'], 0),
    translate('Oğlum dün hastaydı.', ['Mein Sohn war gestern krank.', 'Mein Sohn ist morgen krank.', 'Mein Sohn hatte gestern krank.'], 0),
    pick('`das Zeugnis` ne demek?', ['karne', 'sınıf', 'öğretmen'], 0, { lang: 'tr' }),
    compare(['Er nimmt an der Klassenfahrt teil.', 'Er teil an der Klassenfahrt nimmt.'], 0),
    typeIn('Kelimeyi yaz: “sınıf”', ['Klasse'], { de: 'Meine Enkelin ist in der ___ 3.', tr: 'Torunum 3. sınıfta.' }),
  ),
  summary: [
    '`die Klasse` · `die Hausaufgaben` · `das Zeugnis` (karne) · `der Elternabend` (veli toplantısı) · `die Klassenfahrt` (okul gezisi)',
    'Hastalıkta: o sabah haber ver, sonra `die Entschuldigung` (mazeret yazısı) ver',
    '`teilnehmen` = katılmak: `Ich nehme am Elternabend teil.` · Tercüman götürebilir, soru sorabilirsin!',
  ],
});

// ---------------------------------------------------------------------------
const konflikt = lesson({
  id: 'b1p-konflikt',
  title: 'Anlaşmazlıkları çözmek',
  goal: 'İşte ve komşularla bir sorunu kibarca ama net bir şekilde çözmeyi öğreneceksin.',
  intro: [
    'Komşu gece çok gürültü yapıyor. İş arkadaşın hep geç geliyor ve iş sana kalıyor. Ne söylemeli?',
    'Bu derste sorunu sakin ve kibar bir şekilde anlatmayı ve bir çözüm önermeyi öğreneceksin.',
  ],
  words: [
    noun('streit', 'der', 'Streit', 'kavga, tartışma', { pl: '-', ok: 'ştrayt' }),
    noun('laerm', 'der', 'Lärm', 'gürültü', { pl: '-', ok: 'lerm' }),
    verb('stoeren', 'stören', 'rahatsız etmek', { ok: 'ştöörın', forms: ['störe', 'stört', 'gestört'] }),
    verb('vorschlagen', 'vorschlagen', 'önermek', { ok: 'foorşlaagın', forms: ['schlage vor', 'schlägt vor', 'vorgeschlagen'] }),
    verb('sich-einigen', 'sich einigen', 'anlaşmak, uzlaşmak', { ok: 'zih aynigın', forms: ['einigen', 'geeinigt'] }),
    noun('kompromiss', 'der', 'Kompromiss', 'orta yol, uzlaşma', { pl: 'Kompromisse', ok: 'kompromis' }),
    phrase('so-geht-das-nicht', 'So geht das nicht.', 'Böyle olmaz.', { ok: 'zoo geet das niht' }),
  ],
  known: ['Nachtruhe'],
  reuse: ['nachbar', 'kollege', 'chef', 'musik'],
  skills: [{ id: 'konflikt', title: 'Bir sorunu kibarca çözmek', type: 'communication' }],
  explain: [
    {
      title: 'Sakin kal: 4 adım',
      table: {
        head: ['adım', 'örnek'],
        rows: [
          ['1. sorunu söyle', 'Ihre Musik ist am Abend sehr laut.'],
          ['2. etkisini anlat', 'Ich kann dann nicht schlafen.'],
          ['3. öneri yap', 'Könnten Sie nach 22 Uhr keine Musik machen?'],
          ['4. teşekkür et', 'Vielen Dank!'],
        ],
        deCols: [1],
      },
      tip: '“Sen hep …” yerine “ben …” diye konuş: `Ich kann nicht schlafen.` Bu daha az kırıcıdır.',
    },
    {
      title: 'Komşuyla',
      examples: [
        { de: 'Entschuldigung, darf ich kurz etwas sagen?', tr: 'Affedersiniz, kısaca bir şey söyleyebilir miyim?' },
        { de: 'Der Lärm in der Nacht stört mich.', tr: 'Geceleri gürültü beni rahatsız ediyor.' },
        { de: 'Ab 22 Uhr ist Nachtruhe.', tr: 'Saat 22’den sonra gece sessizliği var.' },
      ],
      tip: '`stören` + Akkusativ: `Das stört mich.` = Bu beni rahatsız ediyor.',
    },
    {
      title: 'İşte',
      examples: [
        { de: 'Ich habe ein Problem und möchte mit dir darüber sprechen.', tr: 'Bir sorunum var ve seninle bunun hakkında konuşmak istiyorum.' },
        { de: 'Ich mache jeden Tag deine Arbeit mit. So geht das nicht.', tr: 'Her gün senin işini de yapıyorum. Böyle olmaz.' },
        { de: 'Ich schlage vor, dass wir die Arbeit teilen.', tr: 'İşi paylaşmamızı öneriyorum.' },
      ],
      tip: 'Çözüm bulamazsanız yöneticiyle (`der Chef` / `die Chefin`) konuş.',
    },
    {
      title: 'Uzlaşmak',
      examples: [
        { de: 'Wir haben uns geeinigt.', tr: 'Anlaştık.' },
        { de: 'Das ist ein guter Kompromiss.', tr: 'Bu iyi bir orta yol.' },
        { de: 'Wir wollen keinen Streit.', tr: 'Kavga istemiyoruz.' },
      ],
    },
  ],
  practice: ex(
    gap('Der ___ in der Nacht stört mich.', ['Lärm', 'Streit', 'Kompromiss'], 0, 'Geceleri gürültü beni rahatsız ediyor.'),
    gap('Die Musik ___ mich.', ['stört', 'störe', 'stören'], 0, 'Müzik beni rahatsız ediyor.'),
    gap('Ich ___ vor, dass wir zusammen sprechen.', ['schlage', 'schlägt', 'vorschlagen'], 0, 'Birlikte konuşmamızı öneriyorum.'),
    gap('Wir haben uns ___.', ['geeinigt', 'einigen', 'gestört'], 0, 'Anlaştık.'),
    meaning('So geht das nicht.', ['Böyle olmaz.', 'Böyle iyi gidiyor.', 'Bu çok iyi.'], 0),
    meaning('Das ist ein guter Kompromiss.', ['Bu iyi bir orta yol.', 'Bu büyük bir kavga.', 'Bu iyi bir fikir değil.'], 0),
    meaning('Ab 22 Uhr ist Nachtruhe.', ['Saat 22’den sonra gece sessizliği var.', 'Saat 22’de otobüs var.', 'Saat 22’ye kadar çalışıyoruz.'], 0),
    pick('Komşunun müziği çok yüksek. En iyi başlangıç hangisi?', ['Entschuldigung, darf ich kurz etwas sagen?', 'Ich rufe sofort die Polizei!', 'Ich ziehe um!'], 0),
    pick('Neden “sen hep …” yerine “ben …” demek daha iyi?', ['Daha az kırıcıdır', 'Daha kısadır', 'Almancada “sen” yoktur'], 0, { lang: 'tr' }),
    situation('İş arkadaşın hep geç geliyor ve iş sana kalıyor. Ona ne dersin?', ['Ich habe ein Problem und möchte mit dir darüber sprechen.', 'Du bist immer schlecht!', 'Ich gehe nach Hause.'], 0),
    compare(['Der Lärm stört mich.', 'Der Lärm stört mir.'], 0, { why: '`stören` + Akkusativ: `mich`.' }),
    translate('Kavga istemiyoruz.', ['Wir wollen keinen Streit.', 'Wir wollen einen Streit.', 'Wir wollen keine Streit.'], 0),
    match('Eşleştir.', [
      ['Streit', 'kavga'],
      ['Lärm', 'gürültü'],
      ['stören', 'rahatsız etmek'],
      ['Kompromiss', 'orta yol'],
    ]),
    order('Der Lärm in der Nacht stört mich.', 'Geceleri gürültü beni rahatsız ediyor.'),
    err('Die Musik stört mir.', 3, 'mich', 'Müzik beni rahatsız ediyor.', '`stören` + Akkusativ → `mich`.'),
    read({ title: 'Komşuyla konuşma', dialog: [
      { who: 'Ayşe', de: 'Guten Abend, Herr Becker. Darf ich kurz etwas sagen?' },
      { who: 'Herr Becker', de: 'Ja, natürlich.' },
      { who: 'Ayşe', de: 'Ihre Musik ist am Abend oft sehr laut. Ich kann dann nicht schlafen.' },
      { who: 'Herr Becker', de: 'Das wusste ich nicht. Das tut mir leid.' },
      { who: 'Ayşe', de: 'Könnten Sie nach 22 Uhr keine Musik machen?' },
      { who: 'Herr Becker', de: 'Ja, gern. Das ist ein guter Kompromiss.' },
    ] }, [
      { q: 'Ayşe’nin sorunu ne?', opts: ['Komşunun müziği akşamları çok yüksek', 'Komşu çok geç geliyor', 'Komşu kirayı ödemiyor'], a: 0 },
      { q: 'Bay Becker sorunu biliyor muydu?', opts: ['Hayır, bilmiyordu', 'Evet, biliyordu', 'Metinde yok'], a: 0 },
      { q: 'Sonunda ne oluyor?', opts: ['Anlaşıyorlar', 'Kavga ediyorlar', 'Ayşe polisi arıyor'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “gürültü”', ['Lärm'], { de: 'Der ___ ist zu laut.', tr: 'Gürültü çok fazla.' }),
  ),
  review: ex(
    tf('Wir haben uns geeinigt.', true, { tr: 'Anlaştık.' }),
    gap('Der Lärm ___ mich.', ['stört', 'stören', 'gestört'], 0, 'Gürültü beni rahatsız ediyor.'),
  ),
  test: ex(
    gap('Ich ___ vor, dass wir morgen sprechen.', ['schlage', 'schlägt', 'vorschlagen'], 0, 'Yarın konuşmamızı öneriyorum.'),
    meaning('Wir wollen keinen Streit.', ['Kavga istemiyoruz.', 'Kavga ettik.', 'Kavga istiyoruz.'], 0),
    translate('Böyle olmaz.', ['So geht das nicht.', 'So geht das gut.', 'Das geht so.'], 0),
    pick('Bir sorunu çözerken ilk adım hangisi?', ['Sorunu sakince söylemek', 'Bağırmak', 'Hemen taşınmak'], 0, { lang: 'tr' }),
    compare(['Darf ich kurz etwas sagen?', 'Darf kurz ich etwas sagen?'], 0),
    typeIn('Kelimeyi yaz: “orta yol, uzlaşma”', ['Kompromiss'], { de: 'Das ist ein guter ___.', tr: 'Bu iyi bir orta yol.' }),
  ),
  summary: [
    '4 adım: sorunu söyle → etkisini anlat (`Ich kann nicht schlafen.`) → öneri yap (`Könnten Sie …?`) → teşekkür et',
    '`der Lärm` · `stören` (+ Akkusativ: `Das stört mich.`) · `der Streit` · `So geht das nicht.`',
    '`vorschlagen` = önermek · `sich einigen` = anlaşmak · `der Kompromiss` = orta yol',
  ],
});

export const B1P_CH4: ChapterDef = {
  id: 'b1p-4',
  title: 'Zor günlük durumlar',
  description: 'İnternetten alışveriş ve iade, okul yazıları, anlaşmazlıkları çözmek.',
  topics: [{ id: 'b1p-4-1', title: 'Durumlar', lessons: [reklamation, elternabend, konflikt] }],
};
