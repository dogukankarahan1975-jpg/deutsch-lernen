// B1+ – Bölüm 1: B1 dilbilgisini tamamlamak (Genitiv, lassen, zweiteilige Konnektoren)
import type { ChapterDef } from '../../types';
import { compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const genitiv = lesson({
  id: 'b1p-genitiv',
  title: 'Genitiv: des Mannes, der Frau',
  goal: 'Resmî yazılarda sık görülen Genitiv’i tanıyacaksın: `am Ende des Monats` = ayın sonunda, `wegen des Wetters` = hava yüzünden.',
  intro: [
    'Türkçede “adam**ın** arabası”, “kadın**ın** çantası” deriz. Almancada konuşurken çoğu zaman `von` kullanılır: `das Auto von meinem Bruder`.',
    'Ama yazılarda – mektuplarda, haberlerde, sözleşmelerde – **Genitiv** çok sık geçer. Bu derste onu tanımayı öğreneceksin.',
  ],
  words: [
    other('des', 'des', '-ın, -in (eril / nötr)', { ok: 'des' }),
    other('eines', 'eines', 'bir …-in (eril / nötr)', { ok: 'aynıs' }),
    noun('ende', 'das', 'Ende', 'son', { pl: '-', ok: 'ende' }),
    noun('anfang', 'der', 'Anfang', 'başlangıç', { pl: 'Anfänge', ok: 'anfang' }),
    noun('mitte', 'die', 'Mitte', 'orta', { pl: '-', ok: 'mite' }),
    phrase('am-ende-des-monats', 'am Ende des Monats', 'ayın sonunda', { ok: 'am ende des moonats' }),
  ],
  known: [
    'Mannes', 'Kindes', 'Vaters', 'Bruders', 'meines', 'Monats', 'Jahres', 'Wetters', 'Regens', 'Mieters',
    'betragen', 'Reparatur', 'Ayşes', 'Peters', 'Antrags', 'Tage',
  ],
  reuse: ['innerhalb-von', 'wegen', 'trotz', 'waehrend'],
  skills: [{ id: 'genitiv', title: 'Genitiv: des / der (-ın, -in)', type: 'grammar' }],
  explain: [
    {
      title: '“-ın, -in” Almancada',
      text: ['Konuşurken: `von` + Dativ → `das Auto von meinem Bruder` (kardeşimin arabası). Yazıda: **Genitiv** → `das Auto meines Bruders`.'],
      pairs: [
        { tr: 'adamın arabası (konuşurken)', de: 'das Auto {von dem} Mann' },
        { tr: 'adamın arabası (yazıda)', de: 'das Auto {des} Mann{es}' },
      ],
      tip: 'Türkçede ek ismin sonuna gelir (adam**ın**). Almancada artikel değişir (**des**) ve eril / nötr isimlere de **-s** ya da **-es** eklenir.',
    },
    {
      title: 'Genitiv artikelleri',
      table: {
        head: ['', 'kim?', 'kimin?'],
        rows: [
          ['eril', 'der Mann', 'des Mannes'],
          ['dişil', 'die Frau', 'der Frau'],
          ['nötr', 'das Kind', 'des Kindes'],
          ['çoğul', 'die Kinder', 'der Kinder'],
        ],
        deCols: [1, 2],
      },
      tip: 'Dişilde ve çoğulda isim değişmez: `der Frau`, `der Kinder`. Eril ve nötrde isme **-s** ya da **-es** gelir: `des Vaters`, `des Kindes`.',
    },
    {
      title: 'Resmî yazılarda',
      examples: [
        { de: 'am Ende des Monats', tr: 'ayın sonunda' },
        { de: 'innerhalb eines Monats', tr: 'bir ay içinde' },
        { de: 'Die Kosten des Antrags betragen 50 Euro.', tr: 'Başvurunun masrafı 50 avro.' },
        { de: 'die Unterschrift des Mieters', tr: 'kiracının imzası' },
      ],
      tip: '`innerhalb von einem Monat` (B1) = `innerhalb eines Monats` – aynı anlam.',
    },
    {
      title: 'Genitiv ile edatlar',
      examples: [
        { de: 'wegen des Wetters', tr: 'hava yüzünden' },
        { de: 'während der Arbeit', tr: 'iş sırasında' },
        { de: 'trotz des Regens', tr: 'yağmura rağmen' },
      ],
      tip: 'Konuşurken çoğu zaman Dativ duyarsın: `wegen dem Wetter`. Yazıda Genitiv kullanılır: `wegen des Wetters`.',
    },
    {
      title: 'İsimlerde: Ayşes Sohn',
      examples: [
        { de: 'Ayşes Sohn heißt Emre.', tr: 'Ayşe’nin oğlunun adı Emre.' },
        { de: 'Das ist Peters Auto.', tr: 'Bu, Peter’in arabası.' },
      ],
      tip: 'İsimden sonra apostrofsuz **-s** gelir: `Ayşes`, `Peters`.',
    },
  ],
  practice: ex(
    gap('Das ist das Auto ___ Mannes.', ['des', 'der', 'dem'], 0, 'Bu, adamın arabası.'),
    gap('Das ist die Tasche ___ Frau.', ['der', 'des', 'die'], 0, 'Bu, kadının çantası.'),
    gap('Die Miete muss am Ende des ___ bezahlt werden.', ['Monats', 'Monat', 'Monate'], 0, 'Kira ayın sonunda ödenmeli.'),
    gap('___ des Wetters bleiben wir zu Hause.', ['Wegen', 'Weil', 'Obwohl'], 0, 'Hava yüzünden evde kalıyoruz.'),
    gap('Bitte antworten Sie innerhalb ___ Woche.', ['einer', 'eines', 'einem'], 0, 'Lütfen bir hafta içinde cevap verin.'),
    meaning('Die Unterschrift des Mieters fehlt.', ['Kiracının imzası eksik.', 'Kiracı imza attı.', 'Ev sahibinin imzası eksik.'], 0),
    meaning('Ayşes Sohn heißt Emre.', ['Ayşe’nin oğlunun adı Emre.', 'Ayşe’nin kocasının adı Emre.', 'Emre’nin annesi Ayşe değil.'], 0),
    meaning('trotz des Regens', ['yağmura rağmen', 'yağmur yüzünden', 'yağmurdan sonra'], 0),
    pick('Hangisi **yazı dilinde** daha sık?', ['das Auto meines Bruders', 'das Auto von meinem Bruder'], 0, { why: 'Yazıda Genitiv: `meines Bruders`. Konuşurken `von` + Dativ.' }),
    pick('`die Kinder` → Genitiv?', ['der Kinder', 'des Kinder', 'den Kindern'], 0),
    compare(['Das ist das Haus des Vaters.', 'Das ist das Haus der Vater.'], 0, { why: 'Eril → `des Vaters` (`-s` ile).' }),
    translate('ayın sonunda', ['am Ende des Monats', 'am Ende der Monat', 'am Ende von Monat'], 0),
    match('Eşleştir: kim? – kimin?', [
      ['der Mann', { de: 'des Mannes' }],
      ['die Frau', { de: 'der Frau' }],
      ['das Kind', { de: 'des Kindes' }],
      ['die Kinder', { de: 'der Kinder' }],
    ]),
    order('Die Miete wird am Ende des Monats bezahlt.', 'Kira ayın sonunda ödenir.'),
    err('Wegen der Wetters bleiben wir zu Hause.', 1, 'des', 'Hava yüzünden evde kalıyoruz.', '`das Wetter` → Genitiv: `des Wetters`.'),
    read({ title: 'Ev sahibinden mektup', text: ['Sehr geehrte Frau Kaya,', 'wegen der Heizung müssen wir am Anfang des Monats in Ihre Wohnung kommen.', 'Die Reparatur dauert zwei Tage.', 'Während der Reparatur gibt es kein Warmwasser.', 'Bitte geben Sie uns innerhalb einer Woche Bescheid.', 'Mit freundlichen Grüßen', 'Klaus Weber'] }, [
      { q: 'Ev sahibi neden geliyor?', opts: ['Kalorifer yüzünden', 'Kirayı almak için', 'Yeni bir sözleşme için'], a: 0 },
      { q: 'Ne zaman geliyorlar?', opts: ['Ayın başında', 'Ayın sonunda', 'Yarın'], a: 0 },
      { q: 'Tamir sırasında ne olmayacak?', opts: ['Sıcak su', 'Elektrik', 'İnternet'], a: 0 },
      { q: 'Bayan Kaya ne zamana kadar haber vermeli?', opts: ['Bir hafta içinde', 'Bir ay içinde', 'Hemen'], a: 0 },
    ]),
    typeIn('Genitiv artikelini yaz.', ['des'], { de: 'Das ist das Zimmer ___ Kindes.', tr: 'Bu, çocuğun odası.' }),
  ),
  review: ex(
    tf('Die Miete wird am Ende des Monats bezahlt.', true, { tr: 'Kira ayın sonunda ödenir.' }),
    gap('Das ist die Wohnung ___ Familie Yılmaz.', ['der', 'des', 'dem'], 0, 'Bu, Yılmaz ailesinin evi.'),
  ),
  test: ex(
    gap('Während ___ Arbeit trinke ich Tee.', ['der', 'des', 'die'], 0, 'İş sırasında çay içerim.'),
    gap('Am Anfang ___ Jahres beginnt mein Kurs.', ['des', 'der', 'dem'], 0, 'Yılın başında kursum başlıyor.'),
    meaning('wegen des Wetters', ['hava yüzünden', 'havaya rağmen', 'hava hakkında'], 0),
    translate('Peter’in arabası', ['Peters Auto', 'Peter Auto', 'Auto Peter'], 0),
    pick('`innerhalb eines Monats` ne demek?', ['bir ay içinde', 'bir aydır', 'bir ay sonra'], 0, { lang: 'tr' }),
    typeIn('Genitiv artikelini yaz.', ['der'], { de: 'Die Tasche ___ Frau ist rot.', tr: 'Kadının çantası kırmızı.' }),
  ),
  summary: [
    'Genitiv = “-ın, -in”: `des Mannes`, `der Frau`, `des Kindes`, `der Kinder`',
    'Konuşurken: `das Auto von meinem Bruder` · Yazıda: `das Auto meines Bruders` · İsimlerde: `Ayşes Sohn`',
    'Resmî yazılarda: `am Ende des Monats`, `innerhalb eines Monats`, `wegen des Wetters`, `während der Arbeit`',
  ],
});

// ---------------------------------------------------------------------------
const lassen = lesson({
  id: 'b1p-lassen',
  title: 'lassen: yaptırmak',
  goal: '`lassen` fiilini öğreneceksin: `Ich lasse mein Auto reparieren.` = Arabamı tamir ettiriyorum.',
  intro: [
    '“Saçımı kestirdim.” “Arabamı tamir ettirdim.” – Türkçede bir işi başkasına yaptırınca **-tir, -dir** ekini kullanırız.',
    'Almancada bunun için `lassen` kullanılır. `lassen` ayrıca “bırakmak” ve “izin vermek” demektir.',
  ],
  words: [
    verb('lassen', 'lassen', 'yaptırmak; bırakmak; izin vermek', { ok: 'lasın', forms: ['lasse', 'lässt', 'lasst', 'lass', 'ließ', 'gelassen'] }),
    noun('haare', 'die', 'Haare', 'saç', { pl: '-', ok: 'haare' }),
    verb('schneiden', 'schneiden', 'kesmek', { ok: 'şnaydın', forms: ['schneide', 'schneidet', 'geschnitten'] }),
    noun('handwerker', 'der', 'Handwerker', 'usta, tamirci', { pl: 'Handwerker', ok: 'hantverkır' }),
    noun('ruhe', 'die', 'Ruhe', 'huzur, sessizlik', { pl: '-', ok: 'ruue' }),
    phrase('lass-uns', 'Lass uns …!', 'Hadi …!', { ok: 'las uns' }),
    phrase('liegen-lassen', 'liegen lassen', '(bir yerde) unutmak', { ok: 'liigın lasın' }),
  ],
  known: ['gewaschen'],
  reuse: ['reparieren', 'heizung', 'regenschirm'],
  skills: [{ id: 'lassen', title: 'lassen: yaptırmak, bırakmak', type: 'grammar' }],
  explain: [
    {
      title: 'Yaptırmak: `lassen` + fiil',
      text: ['İşi **başkası** yapıyorsa: `lassen` (2. yer) + fiil (en sonda, sözlükteki hâliyle).'],
      pairs: [
        { tr: 'Arabamı tamir ediyorum. (ben yapıyorum)', de: 'Ich {repariere} mein Auto.' },
        { tr: 'Arabamı tamir ettiriyorum. (usta yapıyor)', de: 'Ich {lasse} mein Auto {reparieren}.' },
      ],
      tip: 'Türkçedeki **-tir / -dir** eki gibi: tamir et-**tir**-mek, kes-**tir**-mek.',
    },
    {
      title: '`lassen` – kişilere göre',
      table: {
        head: ['kişi', 'lassen'],
        rows: [
          ['ich', 'lasse'],
          ['du', 'lässt'],
          ['er / sie / es', 'lässt'],
          ['wir', 'lassen'],
          ['ihr', 'lasst'],
          ['sie / Sie', 'lassen'],
        ],
        deCols: [0, 1],
      },
      tip: '`du lässt`, `er lässt`: a → ä – tıpkı `fahren` → `du fährst` gibi.',
    },
    {
      title: 'Günlük hayatta',
      examples: [
        { de: 'Ich lasse mir die Haare schneiden.', tr: 'Saçımı kestiriyorum.' },
        { de: 'Wir lassen die Heizung reparieren.', tr: 'Kaloriferi tamir ettiriyoruz.' },
        { de: 'Wir lassen einen Handwerker kommen.', tr: 'Bir usta çağırtıyoruz.' },
      ],
      tip: '`mir` = kendime: `Ich lasse mir die Haare schneiden.` (Saçımı – kendime – kestiriyorum.)',
    },
    {
      title: 'Bırakmak ve izin vermek',
      examples: [
        { de: 'Lass mich in Ruhe!', tr: 'Beni rahat bırak!' },
        { de: 'Ich habe meinen Regenschirm im Bus liegen lassen.', tr: 'Şemsiyemi otobüste unuttum.' },
        { de: 'Der Arzt lässt mich nicht arbeiten.', tr: 'Doktor çalışmama izin vermiyor.' },
      ],
    },
    {
      title: 'Hadi …: `Lass uns …!`',
      examples: [
        { de: 'Lass uns gehen!', tr: 'Hadi gidelim!' },
        { de: 'Lass uns zusammen kochen!', tr: 'Hadi birlikte yemek yapalım!' },
      ],
      tip: 'Bir kişiye: `Lass uns …!` · Birden fazla kişiye: `Lasst uns …!`',
    },
  ],
  practice: ex(
    gap('Ich ___ mein Auto reparieren.', ['lasse', 'lässt', 'lassen'], 0, 'Arabamı tamir ettiriyorum.'),
    gap('Sie ___ sich die Haare schneiden.', ['lässt', 'lasse', 'lasst'], 0, 'Saçını kestiriyor.'),
    gap('Wir lassen die Heizung ___.', ['reparieren', 'repariert', 'repariere'], 0, 'Kaloriferi tamir ettiriyoruz.'),
    gap('___ uns gehen!', ['Lass', 'Lässt', 'Lassen'], 0, 'Hadi gidelim!'),
    meaning('Ich lasse mir die Haare schneiden.', ['Saçımı kestiriyorum.', 'Saçımı kendim kesiyorum.', 'Saçımı uzatıyorum.'], 0),
    meaning('Lass mich in Ruhe!', ['Beni rahat bırak!', 'Bana yardım et!', 'Benimle gel!'], 0),
    meaning('Ich habe meinen Regenschirm im Bus liegen lassen.', ['Şemsiyemi otobüste unuttum.', 'Şemsiyemi otobüste buldum.', 'Şemsiyemi otobüste açtım.'], 0),
    pick('İşi **başkası** yapıyor. Hangisi?', ['Ich lasse mein Fahrrad reparieren.', 'Ich repariere mein Fahrrad.'], 0, { why: '`lassen` = başkasına yaptırmak.' }),
    situation('Kaloriferin bozuk. Ev sahibine bir usta çağırttığını söylüyorsun.', ['Ich lasse einen Handwerker kommen.', 'Ich komme einen Handwerker.', 'Ich lasse einen Handwerker gekommen.'], 0),
    compare(['Er lässt sein Auto waschen.', 'Er lässt sein Auto gewaschen.'], 0, { why: '`lassen` + fiil sözlükteki hâliyle: `waschen`.' }),
    translate('Hadi birlikte yemek yapalım!', ['Lass uns zusammen kochen!', 'Lässt uns zusammen kochen!', 'Lass uns zusammen gekocht!'], 0),
    match('Eşleştir.', [
      ['lassen', 'yaptırmak'],
      ['schneiden', 'kesmek'],
      ['Ruhe', 'huzur'],
      ['Handwerker', 'usta'],
    ]),
    order('Ich lasse mein Auto reparieren.', 'Arabamı tamir ettiriyorum.'),
    err('Du lasst dir die Haare schneiden.', 1, 'lässt', 'Saçını kestiriyorsun.', '`du` ile: `du lässt` (ä).'),
    read({ title: 'Yoğun bir hafta', text: ['Am Montag lässt Ali sein Auto reparieren.', 'Am Dienstag lässt sich Fatma beim Friseur die Haare schneiden.', 'Am Mittwoch kommt ein Handwerker, denn sie lassen die Heizung reparieren.', 'Am Donnerstag hat Ali seinen Regenschirm im Bus liegen lassen.', 'Am Freitag sagt Fatma: „Lass uns am Wochenende zu Hause bleiben!“'] }, [
      { q: 'Ali pazartesi ne yaptırıyor?', opts: ['Arabasını tamir ettiriyor', 'Saçını kestiriyor', 'Kaloriferi tamir ettiriyor'], a: 0 },
      { q: 'Usta neden geliyor?', opts: ['Kalorifer için', 'Araba için', 'Kapı için'], a: 0 },
      { q: 'Ali perşembe ne yaptı?', opts: ['Şemsiyesini otobüste unuttu', 'Yeni bir şemsiye aldı', 'Otobüsü kaçırdı'], a: 0 },
      { q: 'Fatma hafta sonu ne istiyor?', opts: ['Evde kalmak', 'Seyahat etmek', 'Alışverişe gitmek'], a: 0 },
    ]),
    typeIn('Boşluğa `lassen` fiilinin doğru hâlini yaz.', ['lässt'], { de: 'Er ___ sein Fahrrad reparieren.', tr: 'Bisikletini tamir ettiriyor.' }),
  ),
  review: ex(
    tf('Ich lasse mir die Haare schneiden.', true, { tr: 'Saçımı kestiriyorum.' }),
    gap('Lass mich in ___!', ['Ruhe', 'Haare', 'Hause'], 0, 'Beni rahat bırak!'),
  ),
  test: ex(
    gap('Wir ___ einen Handwerker kommen.', ['lassen', 'lässt', 'lasse'], 0, 'Bir usta çağırtıyoruz.'),
    meaning('Er lässt sein Auto waschen.', ['Arabasını yıkatıyor.', 'Arabasını kendisi yıkıyor.', 'Arabasını satıyor.'], 0),
    translate('Hadi gidelim!', ['Lass uns gehen!', 'Lass gehen uns!', 'Lässt uns gehen!'], 0),
    pick('`lassen` ne anlama gelir?', ['Bir işi başkasına yaptırmak (ve bırakmak)', 'Sadece unutmak', 'Geçmiş zaman yapar'], 0, { lang: 'tr' }),
    compare(['Ich lasse die Heizung reparieren.', 'Ich lasse reparieren die Heizung.'], 0),
    typeIn('Fiili yaz: “kesmek”', ['schneiden'], { de: 'Ich lasse mir die Haare ___.', tr: 'Saçımı kestiriyorum.' }),
  ),
  summary: [
    '`lassen` + fiil = yaptırmak: `Ich lasse mein Auto reparieren.` (-tir, -dir)',
    '`ich lasse`, `du lässt`, `er lässt` · `Ich lasse mir die Haare schneiden.`',
    '`Lass mich in Ruhe!` = Beni rahat bırak! · `Lass uns gehen!` = Hadi gidelim! · `liegen lassen` = unutmak',
  ],
});

// ---------------------------------------------------------------------------
const konnektoren = lesson({
  id: 'b1p-konnektoren',
  title: 'entweder … oder, weder … noch',
  goal: 'İki parçalı bağlaçları öğreneceksin: `entweder … oder`, `sowohl … als auch`, `weder … noch`, `nicht nur … sondern auch`.',
  intro: [
    '“Ya bugün ya yarın.” “Hem çay hem kahve.” “Ne zamanım ne param var.” – Türkçede de iki parçalı bağlaçlar vardır.',
    'Almancada da bunlar çok kullanılır. Bu derste en önemlilerini öğreneceksin.',
  ],
  words: [
    phrase('entweder-oder', 'entweder … oder', 'ya … ya (da)', { ok: 'entveedır … oodır' }),
    phrase('sowohl-als-auch', 'sowohl … als auch', 'hem … hem (de)', { ok: 'zoovool … als auh' }),
    phrase('weder-noch', 'weder … noch', 'ne … ne (de)', { ok: 'veedır … noh' }),
    phrase('nicht-nur-sondern-auch', 'nicht nur …, sondern auch', 'sadece … değil, … de', { ok: 'niht nuur … zondırn auh' }),
    other('nur', 'nur', 'sadece', { ok: 'nuur' }),
    phrase('zwar-aber', 'zwar …, aber …', 'gerçi … ama', { ok: 'tsvaar … aabır' }),
  ],
  reuse: ['sondern', 'oder'],
  skills: [{ id: 'konnektoren-zweiteilig', title: 'İki parçalı bağlaçlar', type: 'grammar' }],
  explain: [
    {
      title: 'Dört kalıp',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['entweder … oder', 'ya … ya (da)'],
          ['sowohl … als auch', 'hem … hem (de)'],
          ['weder … noch', 'ne … ne (de)'],
          ['nicht nur …, sondern auch', 'sadece … değil, … de'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Wir fahren entweder heute oder morgen.', tr: 'Ya bugün ya yarın gidiyoruz.' },
        { de: 'Ich trinke sowohl Tee als auch Kaffee.', tr: 'Hem çay hem kahve içerim.' },
        { de: 'Ich habe weder Zeit noch Geld.', tr: 'Ne zamanım ne param var.' },
        { de: 'Sie spricht nicht nur Türkisch, sondern auch Deutsch.', tr: 'Sadece Türkçe değil, Almanca da konuşuyor.' },
      ],
    },
    {
      title: '`weder … noch` olumsuzdur',
      text: ['`weder … noch` zaten “ne … ne” demektir. Cümleye ayrıca `nicht` eklenmez.'],
      warn: '`Ich habe nicht weder Zeit noch Geld.` yanlış! Doğrusu: `Ich habe weder Zeit noch Geld.`',
    },
    {
      title: '`zwar …, aber …` = gerçi … ama',
      examples: [
        { de: 'Die Wohnung ist zwar klein, aber sie ist billig.', tr: 'Ev gerçi küçük ama ucuz.' },
        { de: 'Ich bin zwar müde, aber ich komme mit.', tr: 'Gerçi yorgunum ama ben de geliyorum.' },
      ],
      tip: '`zwar` bir şeyi kabul eder, `aber` ile devam edersin.',
    },
  ],
  practice: ex(
    gap('Wir fahren ___ heute oder morgen.', ['entweder', 'weder', 'sowohl'], 0, 'Ya bugün ya yarın gidiyoruz.'),
    gap('Ich trinke sowohl Tee ___ Kaffee.', ['als auch', 'oder', 'noch'], 0, 'Hem çay hem kahve içerim.'),
    gap('Ich habe weder Zeit ___ Geld.', ['noch', 'oder', 'als auch'], 0, 'Ne zamanım ne param var.'),
    gap('Sie spricht nicht nur Türkisch, ___ auch Deutsch.', ['sondern', 'aber', 'oder'], 0, 'Sadece Türkçe değil, Almanca da konuşuyor.'),
    gap('Die Wohnung ist ___ klein, aber billig.', ['zwar', 'weder', 'sowohl'], 0, 'Ev gerçi küçük ama ucuz.'),
    meaning('Ich habe weder Zeit noch Geld.', ['Ne zamanım ne param var.', 'Hem zamanım hem param var.', 'Ya zamanım ya param var.'], 0),
    meaning('Wir fahren entweder mit dem Bus oder mit dem Zug.', ['Ya otobüsle ya trenle gidiyoruz.', 'Hem otobüsle hem trenle gidiyoruz.', 'Ne otobüsle ne trenle gidiyoruz.'], 0),
    meaning('Ich habe nur zehn Euro.', ['Sadece on avrom var.', 'On avrodan fazla param var.', 'Hiç param yok.'], 0),
    pick('“hem … hem” Almancada nasıl söylenir?', ['sowohl … als auch', 'entweder … oder', 'weder … noch'], 0),
    compare(['Ich habe weder Hunger noch Durst.', 'Ich habe nicht weder Hunger noch Durst.'], 0, { why: '`weder … noch` zaten olumsuzdur – `nicht` gerekmez.' }),
    translate('Ya kahve ya çay içiyorum.', ['Ich trinke entweder Kaffee oder Tee.', 'Ich trinke weder Kaffee noch Tee.', 'Ich trinke sowohl Kaffee als auch Tee.'], 0),
    match('Eşleştir.', [
      ['entweder … oder', 'ya … ya'],
      ['sowohl … als auch', 'hem … hem'],
      ['weder … noch', 'ne … ne'],
      ['nur', 'sadece'],
    ]),
    order('Ich trinke sowohl Tee als auch Kaffee.', 'Hem çay hem kahve içerim.'),
    err('Ich habe weder Zeit oder Geld.', 4, 'noch', 'Ne zamanım ne param var.', '`weder` ile `noch` kullanılır.'),
    read({ title: 'Akşam yemeği', dialog: [
      { who: 'Ali', de: 'Was kochen wir heute? Entweder Fisch oder Fleisch?' },
      { who: 'Ayşe', de: 'Weder Fisch noch Fleisch. Ich möchte Gemüse.' },
      { who: 'Ali', de: 'Gut. Wir haben sowohl Tomaten als auch Reis.' },
      { who: 'Ayşe', de: 'Ich bin zwar müde, aber ich koche gern mit dir.' },
      { who: 'Ali', de: 'Und nicht nur heute, sondern auch morgen!' },
    ] }, [
      { q: 'Ayşe ne yemek istiyor?', opts: ['Sebze', 'Balık', 'Et'], a: 0 },
      { q: 'Evde ne var?', opts: ['Hem domates hem pirinç', 'Sadece domates', 'Ne domates ne pirinç'], a: 0 },
      { q: 'Ayşe nasıl?', opts: ['Gerçi yorgun ama yemek yapmak istiyor', 'Hasta', 'Hiç yorgun değil'], a: 0 },
    ]),
    typeIn('Boşluğa noch veya oder yaz.', ['oder'], { de: 'Entweder du kommst, ___ ich gehe.', tr: 'Ya sen gelirsin ya ben giderim.' }),
  ),
  review: ex(
    tf('Ich habe weder Zeit noch Geld.', true, { tr: 'Ne zamanım ne param var.' }),
    gap('Er spricht ___ nur Deutsch, sondern auch Türkisch.', ['nicht', 'kein', 'weder'], 0, 'Sadece Almanca değil, Türkçe de konuşuyor.'),
  ),
  test: ex(
    gap('Wir kommen ___ heute oder morgen.', ['entweder', 'weder', 'zwar'], 0, 'Ya bugün ya yarın geliyoruz.'),
    meaning('Ich trinke sowohl Tee als auch Kaffee.', ['Hem çay hem kahve içerim.', 'Ya çay ya kahve içerim.', 'Ne çay ne kahve içerim.'], 0),
    translate('Ne aç ne susuzum.', ['Ich habe weder Hunger noch Durst.', 'Ich habe weder Hunger oder Durst.', 'Ich habe nicht Hunger noch Durst.'], 0),
    pick('`zwar …, aber …` ne demek?', ['gerçi …, ama …', 'ya … ya', 'hem … hem'], 0, { lang: 'tr' }),
    compare(['Sie ist zwar alt, aber gesund.', 'Sie ist zwar alt, oder gesund.'], 0),
    typeIn('Kelimeyi yaz: “sadece”', ['nur'], { de: 'Ich habe ___ zehn Minuten.', tr: 'Sadece on dakikam var.' }),
  ),
  summary: [
    '`entweder … oder` = ya … ya · `sowohl … als auch` = hem … hem',
    '`weder … noch` = ne … ne (`nicht` yok!) · `nicht nur …, sondern auch` = sadece … değil, … de',
    '`zwar …, aber …` = gerçi … ama · `nur` = sadece',
  ],
});

export const B1P_CH1: ChapterDef = {
  id: 'b1p-1',
  title: 'B1 dilbilgisini tamamlamak',
  description: 'Genitiv (des / der), lassen (yaptırmak) ve iki parçalı bağlaçlar.',
  topics: [{ id: 'b1p-1-1', title: 'Eksik parçalar', lessons: [genitiv, lassen, konnektoren] }],
};
