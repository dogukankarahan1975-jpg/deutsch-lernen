// A2 – Bölüm 4: Edatlar (Präpositionen mit Dativ, mit Akkusativ, Wechselpräpositionen, Zeit)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const dativPraep = lesson({
  id: 'a2-dativ-praep',
  title: 'mit, bei, nach, von, zu',
  goal: 'Dativ ile kullanılan küçük kelimeleri (edatları) öğreneceksin: `mit dem Bus`, `zum Arzt`, `bei meiner Tochter`.',
  intro: ['Otobüsle gitmek, doktora gitmek, kızının yanında olmak… Bu cümlelerde küçük kelimeler var: `mit`, `zu`, `bei`.', 'Bu kelimelerden sonra hep **Dativ** gelir. Bu derste onları birlikte öğreneceksin.'],
  words: [
    other('bei', 'bei', '…de / …in yanında', { ok: 'bay' }),
    other('von', 'von', '…den', { ok: 'fon' }),
    other('zu', 'zu', '…e (kişiye / bir yere)', { ok: 'tsuu' }),
    other('gegenueber', 'gegenüber', 'karşısında', { ok: 'geegınüübır' }),
    noun('zahnarzt', 'der', 'Zahnarzt', 'diş doktoru', { ok: 'tsaanartst', pl: 'Zahnärzte' }),
  ],
  known: ['vom', 'ihrer'],
  reuse: ['mit', 'nach', 'aus', 'beim-arzt'],
  skills: [{ id: 'dativ-praep', title: 'Dativ ile gelen edatlar', type: 'grammar' }],
  explain: [
    {
      title: 'Hep Dativ',
      text: ['Bu küçük kelimelerden sonra **hep Dativ** gelir: `mit`, `bei`, `nach`, `von`, `zu`, `aus`, `seit`, `gegenüber`.'],
      table: {
        head: ['kelime', 'Türkçe', 'örnek'],
        rows: [
          ['mit', 'ile', 'mit dem Bus'],
          ['bei', '…de / …in yanında', 'bei meiner Mutter'],
          ['nach', '…e (şehir, ev)', 'nach Hause'],
          ['von', '…den', 'von meiner Tochter'],
          ['zu', '…e (kişi, yer)', 'zu meiner Tochter'],
          ['aus', '…den (içinden)', 'aus der Türkei'],
        ],
        deCols: [0, 2],
      },
    },
    {
      title: 'Kısa şekiller',
      text: ['Bazı edatlar artikelle birleşir:'],
      table: {
        head: ['uzun', 'kısa'],
        rows: [
          ['zu dem', 'zum'],
          ['zu der', 'zur'],
          ['bei dem', 'beim'],
          ['von dem', 'vom'],
        ],
        deCols: [0, 1],
      },
      examples: [
        { de: 'Ich gehe zum Arzt.', tr: 'Doktora gidiyorum.' },
        { de: 'Ich gehe zur Arbeit.', tr: 'İşe gidiyorum.' },
        { de: 'Ich war beim Friseur.', tr: 'Kuafördeydim.' },
        { de: 'Ich komme vom Zahnarzt.', tr: 'Diş doktorundan geliyorum.' },
      ],
    },
    {
      title: '`zu` mu, `nach` mı?',
      text: ['Şehirler, ülkeler ve ev için `nach`: `nach Berlin`, `nach Hause`. Kişiler ve yerler için `zu`: `zu meiner Tochter`, `zum Arzt`.'],
      examples: [
        { de: 'Wir fahren nach Izmir.', tr: 'İzmir’e gidiyoruz.' },
        { de: 'Ich gehe zu meiner Freundin.', tr: 'Arkadaşıma gidiyorum.' },
        { de: 'Die Apotheke ist gegenüber der Bank.', tr: 'Eczane bankanın karşısında.' },
      ],
      warn: '`nach Hause` = eve, `zu Hause` = evde. İkisini karıştırma!',
    },
  ],
  practice: ex(
    gap('Ich fahre ___ dem Bus.', ['mit', 'bei', 'zu'], 0, 'Otobüsle gidiyorum.'),
    gap('Ich gehe ___ Arzt.', ['zum', 'zur', 'beim'], 0, 'Doktora gidiyorum.'),
    gap('Sie geht ___ Arbeit.', ['zur', 'zum', 'nach'], 0, 'O işe gidiyor.'),
    gap('Wir fahren im Sommer ___ Izmir.', ['nach', 'zu', 'bei'], 0, 'Yazın İzmir’e gidiyoruz.'),
    gap('Ich wohne ___ meiner Tochter.', ['bei', 'mit', 'von'], 0, 'Kızımın yanında oturuyorum.'),
    meaning('Ich komme vom Zahnarzt.', ['Diş doktorundan geliyorum.', 'Diş doktoruna gidiyorum.', 'Diş doktorundayım.'], 0),
    meaning('Die Post ist gegenüber der Apotheke.', ['Postane eczanenin karşısında.', 'Postane eczanenin yanında.', 'Postane eczanenin arkasında.'], 0),
    situation('Arkadaşın nereye gittiğini soruyor. Kuaföre gidiyorsun.', ['Ich gehe zum Friseur.', 'Ich gehe beim Friseur.', 'Ich gehe nach Friseur.'], 0),
    compare(['Ich gehe nach Hause.', 'Ich gehe zu Hause.'], 0, { why: 'Eve gitmek: `nach Hause`.' }),
    match('Eşleştir.', [
      ['zu dem', { de: 'zum' }],
      ['zu der', { de: 'zur' }],
      ['bei dem', { de: 'beim' }],
      ['von dem', { de: 'vom' }],
    ]),
    order('Ich fahre mit meinem Sohn zum Arzt.', 'Oğlumla doktora gidiyorum.'),
    err('Ich gehe zum Arbeit.', 2, 'zur', 'İşe gidiyorum.', '`die Arbeit` → `zur Arbeit`.'),
    read({ text: ['Am Montag fährt Hatice mit dem Bus zum Arzt.', 'Danach geht sie zu ihrer Tochter.', 'Sie trinkt bei ihrer Tochter Tee.', 'Am Abend fährt sie nach Hause.'] }, [
      { q: 'Hatice doktora neyle gidiyor?', opts: ['Otobüsle', 'Trenle', 'Yürüyerek'], a: 0 },
      { q: 'Doktordan sonra nereye gidiyor?', opts: ['Kızına', 'Eve', 'Markete'], a: 0 },
      { q: 'Kızının yanında ne yapıyor?', opts: ['Çay içiyor', 'Yemek yapıyor', 'Uyuyor'], a: 0 },
    ]),
    typeIn('Boşluğa zum veya zur yaz.', ['zur'], { de: 'Ich bringe den Brief ___ Post.', tr: 'Mektubu postaneye götürüyorum.' }),
  ),
  review: ex(
    tf('Ich war beim Arzt.', true, { tr: 'Doktordaydım.' }),
    gap('Das Geschenk ist ___ meiner Schwester.', ['von', 'mit', 'nach'], 0, 'Hediye kız kardeşimden.'),
  ),
  test: ex(
    gap('Wir fahren ___ der Straßenbahn.', ['mit', 'zu', 'bei'], 0, 'Tramvayla gidiyoruz.'),
    translate('Doktora gidiyorum.', ['Ich gehe zum Arzt.', 'Ich gehe zur Arzt.', 'Ich gehe beim Arzt.'], 0),
    meaning('Ich wohne bei meinem Sohn.', ['Oğlumun yanında oturuyorum.', 'Oğlumla gidiyorum.', 'Oğlumu ziyaret ediyorum.'], 0),
    pick('`gegenüber` ne demek?', ['karşısında', 'yanında', 'arkasında'], 0, { lang: 'tr' }),
    compare(['Er kommt aus der Türkei.', 'Er kommt aus die Türkei.'], 0),
    typeIn('Almanca yaz: diş doktoru', ['Zahnarzt', 'der Zahnarzt'], { tr: 'diş doktoru' }),
  ),
  summary: [
    '`mit`, `bei`, `nach`, `von`, `zu`, `aus`, `seit`, `gegenüber` + **Dativ**',
    '`zum` (zu dem), `zur` (zu der), `beim` (bei dem), `vom` (von dem)',
    'Şehir ve ev: `nach Berlin`, `nach Hause` · Kişi ve yer: `zu meiner Tochter`, `zum Arzt`',
  ],
});

// ---------------------------------------------------------------------------
const akkPraep = lesson({
  id: 'a2-akk-praep',
  title: 'für, ohne, durch, gegen',
  goal: 'Akkusativ ile kullanılan edatları öğreneceksin: `für meinen Sohn`, `ohne Zucker`.',
  intro: ['Annem için çiçek, şekersiz kahve, parkın içinden yürümek…', 'Bu derste Akkusativ ile kullanılan dört küçük kelimeyi öğreneceksin.'],
  words: [
    other('fuer', 'für', 'için', { ok: 'füür' }),
    other('ohne', 'ohne', 'olmadan / …sız', { ok: 'oone' }),
    other('durch', 'durch', 'içinden (geçerek)', { ok: 'durh' }),
    noun('blume', 'die', 'Blume', 'çiçek', { ok: 'bluume', em: '💐', pl: 'Blumen' }),
    other('pro', 'pro', 'başına (her … için)', { ok: 'proo' }),
  ],
  reuse: ['gegen', 'zucker', 'milch'],
  skills: [{ id: 'akk-praep', title: 'Akkusativ ile gelen edatlar', type: 'grammar' }],
  explain: [
    {
      title: 'Hep Akkusativ',
      text: ['Bu kelimelerden sonra **hep Akkusativ** gelir: `für`, `ohne`, `durch`, `gegen`.'],
      table: {
        head: ['kelime', 'Türkçe', 'örnek'],
        rows: [
          ['für', 'için', 'für meinen Sohn'],
          ['ohne', 'olmadan / …sız', 'ohne Zucker'],
          ['durch', 'içinden', 'durch den Park'],
          ['gegen', '…e karşı', 'gegen Kopfschmerzen'],
        ],
        deCols: [0, 2],
      },
      tip: 'Hatırla: Akkusativ’de sadece `der` değişir: `für den Mann`, ama `für die Frau`, `für das Kind`.',
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Die Blumen sind für meine Mutter.', tr: 'Çiçekler annem için.' },
        { de: 'Ich trinke Kaffee ohne Zucker.', tr: 'Şekersiz kahve içiyorum.' },
        { de: 'Wir gehen durch den Park.', tr: 'Parkın içinden geçiyoruz.' },
        { de: 'Haben Sie etwas gegen Husten?', tr: 'Öksürük için bir şeyiniz var mı?' },
        { de: 'Die Äpfel kosten zwei Euro pro Kilo.', tr: 'Elmanın kilosu iki euro.' },
      ],
    },
    {
      title: 'Zamirlerle',
      examples: [
        { de: 'Das ist für dich.', tr: 'Bu senin için.' },
        { de: 'Ist das für mich?', tr: 'Bu benim için mi?' },
        { de: 'Ich gehe nicht ohne dich.', tr: 'Sensiz gitmem.' },
      ],
      tip: '`für` ve `ohne` ile zamirler de Akkusativ’dedir: `mich`, `dich`, `ihn`, `uns`, `euch`.',
    },
  ],
  practice: ex(
    gap('Das Geschenk ist ___ meinen Sohn.', ['für', 'mit', 'bei'], 0, 'Hediye oğlum için.'),
    gap('Ich trinke Tee ___ Zucker.', ['ohne', 'durch', 'für'], 0, 'Şekersiz çay içiyorum.'),
    gap('Wir gehen ___ den Park.', ['durch', 'ohne', 'für'], 0, 'Parkın içinden geçiyoruz.'),
    gap('Die Blumen sind für ___ Lehrerin.', ['die', 'der', 'dem'], 0, 'Çiçekler öğretmen için.'),
    gap('Ist das für ___? – Ja, das ist für dich.', ['mich', 'mir', 'ich'], 0, 'Bu benim için mi? – Evet, bu senin için.'),
    meaning('Ich gehe nicht ohne dich.', ['Sensiz gitmem.', 'Seninle gidiyorum.', 'Sana gidiyorum.'], 0),
    meaning('Die Tomaten kosten drei Euro pro Kilo.', ['Domatesin kilosu üç euro.', 'Üç kilo domates bir euro.', 'Domatesler toplam üç euro.'], 0),
    situation('Kafede kahveni şekersiz istiyorsun.', ['Einen Kaffee ohne Zucker, bitte.', 'Einen Kaffee für Zucker, bitte.', 'Einen Kaffee durch Zucker, bitte.'], 0),
    compare(['Das ist für den Vater.', 'Das ist für dem Vater.'], 0),
    match('Eşleştir.', [
      ['für', 'için'],
      ['ohne', 'olmadan / …sız'],
      ['durch', 'içinden'],
      ['gegen', '…e karşı'],
    ]),
    order('Ich kaufe Blumen für meine Nachbarin.', 'Komşum için çiçek alıyorum.'),
    err('Das Geschenk ist für dir.', 4, 'dich', 'Hediye senin için.', '`für` + Akkusativ: `dich`.'),
    read({ text: ['Morgen hat Ayşe Geburtstag.', 'Ihr Mann kauft Blumen für sie.', 'Ihre Kinder machen einen Kuchen ohne Zucker.', 'Am Nachmittag geht die Familie durch den Park.'] }, [
      { q: 'Kocası Ayşe için ne alıyor?', opts: ['Çiçek', 'Pasta', 'Çanta'], a: 0 },
      { q: 'Çocuklar nasıl bir kek yapıyor?', opts: ['Şekersiz', 'Çikolatalı', 'Meyveli'], a: 0 },
      { q: 'Öğleden sonra aile ne yapıyor?', opts: ['Parkın içinden yürüyor', 'Alışverişe gidiyor', 'Televizyon izliyor'], a: 0 },
    ]),
    typeIn('Boşluğa für veya ohne yaz.', ['ohne'], { de: 'Ich trinke Kaffee ___ Milch.', tr: 'Sütsüz kahve içiyorum.' }),
  ),
  review: ex(
    tf('Die Blumen sind für dich.', true, { tr: 'Çiçekler senin için.' }),
    gap('Wir fahren ___ die Stadt.', ['durch', 'ohne', 'für'], 0, 'Şehrin içinden geçiyoruz.'),
  ),
  test: ex(
    gap('Ich habe ein Geschenk für ___ Mann.', ['meinen', 'meinem', 'mein'], 0, 'Kocam için bir hediyem var.'),
    translate('Şekersiz çay, lütfen.', ['Tee ohne Zucker, bitte.', 'Tee für Zucker, bitte.', 'Tee mit Zucker, bitte.'], 0),
    meaning('Das ist nicht für mich.', ['Bu benim için değil.', 'Bu bende değil.', 'Bunu istemiyorum.'], 0),
    pick('`ohne` ne demek?', ['olmadan / …sız', 'ile', 'için'], 0, { lang: 'tr' }),
    compare(['Wir gehen durch den Park.', 'Wir gehen durch dem Park.'], 0),
    typeIn('Almanca yaz: çiçek', ['Blume', 'die Blume'], { tr: 'çiçek' }),
  ),
  summary: [
    '`für` (için), `ohne` (olmadan), `durch` (içinden), `gegen` (karşı) + **Akkusativ**',
    '`für den Mann`, `für die Frau`, `für das Kind` · `für mich`, `für dich`',
    '`Kaffee ohne Zucker` · `drei Euro pro Kilo`',
  ],
});

// ---------------------------------------------------------------------------
const wechsel = lesson({
  id: 'a2-wechsel',
  title: 'in, an, auf: Wo? Wohin?',
  goal: '“Nerede?” ve “nereye?” sorularının farkını öğreneceksin: `im Park` – `in den Park`.',
  intro: ['Parktayım – parka gidiyorum. Süt buzdolabında – sütü buzdolabına koyuyorum.', 'Almancada bu iki durum farklı söylenir. Bu derste farkı öğreneceksin.'],
  words: [
    verb('liegen', 'liegen', '(yatay) durmak / yatmak', { ok: 'liigın', forms: ['liege', 'liegst', 'liegt', 'gelegen'] }),
    verb('legen', 'legen', '(yatırarak) koymak', { ok: 'leegın', forms: ['lege', 'legst', 'legt', 'gelegt'] }),
    other('an', 'an', '…de (kenarında, duvarda)', { ok: 'an' }),
    noun('wand', 'die', 'Wand', 'duvar', { ok: 'vant', pl: 'Wände' }),
    noun('kuehlschrank', 'der', 'Kühlschrank', 'buzdolabı', { ok: 'küülşrank', pl: 'Kühlschränke' }),
    noun('regal', 'das', 'Regal', 'raf', { ok: 'regaal', pl: 'Regale' }),
  ],
  reuse: ['wohin', 'wo', 'in', 'auf'],
  gen: { article: true },
  skills: [{ id: 'wechsel-praep', title: 'Wo? Wohin? – in, an, auf …', type: 'grammar' }],
  explain: [
    {
      title: 'Wo? mu, Wohin? mı?',
      text: [
        '`in`, `an`, `auf`, `unter`, `neben`, `hinter`, `vor`, `zwischen` iki şekilde kullanılır:',
        '**Wo?** (nerede?) → **Dativ**: `Ich bin im Park.` · **Wohin?** (nereye?) → **Akkusativ**: `Ich gehe in den Park.`',
      ],
      pairs: [
        { tr: 'Parktayım. (nerede?)', de: 'Ich bin {im} Park.' },
        { tr: 'Parka gidiyorum. (nereye?)', de: 'Ich gehe {in den} Park.' },
      ],
      tip: 'Hareket var mı? Bir yere gidiyor ya da bir şeyi bir yere koyuyor muyum? Evet → **Akkusativ**.',
    },
    {
      title: 'Nerede? – Nereye?',
      table: {
        head: ['nerede? (Dativ)', 'nereye? (Akkusativ)'],
        rows: [
          ['im Park', 'in den Park'],
          ['in der Stadt', 'in die Stadt'],
          ['im Zimmer', 'ins Zimmer'],
          ['an der Wand', 'an die Wand'],
          ['auf dem Tisch', 'auf den Tisch'],
        ],
        deCols: [0, 1],
      },
      tip: '`in dem` = `im`, `in das` = `ins`.',
    },
    {
      title: '`liegen` ve `legen`',
      text: ['`liegen` = (bir yerde yatay) durmak → **Wo?** · `legen` = (bir yere yatırarak) koymak → **Wohin?**'],
      examples: [
        { de: 'Das Buch liegt auf dem Tisch.', tr: 'Kitap masanın üstünde duruyor.' },
        { de: 'Ich lege das Buch auf den Tisch.', tr: 'Kitabı masanın üstüne koyuyorum.' },
        { de: 'Die Milch ist im Kühlschrank.', tr: 'Süt buzdolabında.' },
        { de: 'Ich lege den Käse in den Kühlschrank.', tr: 'Peyniri buzdolabına koyuyorum.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich bin ___ Park.', ['im', 'in den', 'ins'], 0, 'Parktayım.'),
    gap('Ich gehe ___ Park.', ['in den', 'im', 'in dem'], 0, 'Parka gidiyorum.'),
    gap('Das Buch liegt auf ___ Tisch.', ['dem', 'den', 'der'], 0, 'Kitap masanın üstünde duruyor.'),
    gap('Ich lege das Buch auf ___ Tisch.', ['den', 'dem', 'der'], 0, 'Kitabı masanın üstüne koyuyorum.'),
    gap('Wir fahren in ___ Stadt.', ['die', 'der', 'dem'], 0, 'Şehre gidiyoruz.'),
    gap('Die Milch ist ___ Kühlschrank.', ['im', 'in den', 'ins'], 0, 'Süt buzdolabında.'),
    pick('Hangisi “nereye?” sorusunun cevabı?', ['in den Park', 'im Park', 'in dem Park'], 0),
    meaning('Ich lege den Schlüssel auf das Regal.', ['Anahtarı rafa koyuyorum.', 'Anahtar rafta duruyor.', 'Anahtarı raftan alıyorum.'], 0),
    situation('Komşun soruyor: “Wohin gehst du?” Şehre gidiyorsun.', ['In die Stadt.', 'In der Stadt.', 'Im Stadt.'], 0),
    compare(['Ich gehe ins Zimmer.', 'Ich gehe im Zimmer.'], 0, { why: 'Nereye? → `ins Zimmer` (in das).' }),
    match('Eşleştir.', [
      ['im Park', 'parkta'],
      ['in den Park', 'parka'],
      ['in der Stadt', 'şehirde'],
      ['in die Stadt', 'şehre'],
    ]),
    order('Ich lege die Brille auf den Tisch.', 'Gözlüğü masanın üstüne koyuyorum.'),
    err('Ich gehe in der Küche.', 3, 'die', 'Mutfağa gidiyorum.', 'Nereye? → Akkusativ: `in die Küche`.'),
    read(
      {
        dialog: [
          { who: 'Ali', de: 'Wo ist meine Brille?' },
          { who: 'Fatma', de: 'Sie liegt auf dem Regal.' },
          { who: 'Ali', de: 'Und wo ist die Milch?' },
          { who: 'Fatma', de: 'Im Kühlschrank. Ich lege sie jetzt auf den Tisch.' },
        ],
      },
      [
        { q: 'Gözlük nerede?', opts: ['Rafta', 'Masada', 'Buzdolabında'], a: 0 },
        { q: 'Süt nerede?', opts: ['Buzdolabında', 'Rafta', 'Masada'], a: 0 },
        { q: 'Fatma sütü nereye koyuyor?', opts: ['Masaya', 'Rafa', 'Buzdolabına'], a: 0 },
      ],
    ),
    typeIn('Boşluğa im veya ins yaz.', ['ins'], { de: 'Die Kinder gehen ___ Bett.', tr: 'Çocuklar yatağa gidiyor.' }),
  ),
  review: ex(
    tf('Der Käse liegt im Kühlschrank.', true, { tr: 'Peynir buzdolabında.' }),
    gap('Ich lege das Geld in ___ Geldbörse.', ['die', 'der', 'dem'], 0, 'Parayı cüzdana koyuyorum.'),
  ),
  test: ex(
    gap('Wohin gehst du? – ___ die Schule.', ['In', 'Im', 'Ins'], 0, 'Nereye gidiyorsun? – Okula.'),
    translate('Kitap masanın üstünde duruyor.', ['Das Buch liegt auf dem Tisch.', 'Das Buch liegt auf den Tisch.', 'Das Buch legt auf dem Tisch.'], 0),
    meaning('Wo arbeitest du? – In der Stadt.', ['Nerede çalışıyorsun? – Şehirde.', 'Nereye gidiyorsun? – Şehre.', 'Ne zaman çalışıyorsun? – Şehirde.'], 0),
    pick('`legen` ne demek?', ['(yatırarak) koymak', '(yatay) durmak', 'almak'], 0, { lang: 'tr' }),
    compare(['Wir fahren in die Türkei.', 'Wir fahren in der Türkei.'], 0),
    typeIn('Almanca yaz: buzdolabı', ['Kühlschrank', 'der Kühlschrank'], { tr: 'buzdolabı' }),
  ),
  summary: [
    '**Wo?** (nerede) → Dativ: `im Park`, `in der Stadt`, `auf dem Tisch`',
    '**Wohin?** (nereye) → Akkusativ: `in den Park`, `in die Stadt`, `auf den Tisch` · `in das` = `ins`',
    '`liegen` (durmak) → Wo? · `legen` (koymak) → Wohin?',
  ],
});

// ---------------------------------------------------------------------------
const zeitPraep = lesson({
  id: 'a2-zeit-praep',
  title: 'am, um, im, seit, vor',
  goal: 'Zaman bildiren küçük kelimeleri öğreneceksin: `seit zehn Jahren`, `vor zwei Tagen`, `ab Montag`.',
  intro: ['Ne zamandan beri Almanya’dasın? İki gün önce ne oldu? Muayenehane ne zaman açık?', 'Bu derste zamanı anlatmanın en önemli kelimelerini öğreneceksin.'],
  words: [
    other('seit', 'seit', '…den beri', { ok: 'zayt' }),
    phrase('vor-zwei-tagen', 'vor zwei Tagen', 'iki gün önce', { ok: 'foor tsvay taagın' }),
    other('ab', 'ab', '…den itibaren', { ok: 'ap' }),
    phrase('in-zwei-wochen', 'in zwei Wochen', 'iki hafta sonra', { ok: 'in tsvay vohın' }),
    noun('monat', 'der', 'Monat', 'ay (süre)', { ok: 'moonat', pl: 'Monate' }),
    phrase('jeden-tag', 'jeden Tag', 'her gün', { ok: 'yeedın taak' }),
    adj('geoeffnet', 'geöffnet', 'açık (dükkân, muayenehane)', { ok: 'geöfnıt' }),
    adj('geschlossen', 'geschlossen', 'kapalı', { ok: 'geşlosın' }),
  ],
  known: ['Jahren'],
  reuse: ['um', 'am', 'seit-wann', 'von-bis'],
  skills: [{ id: 'zeit-praep', title: 'Zaman edatları (seit, vor, ab, in)', type: 'grammar' }],
  explain: [
    {
      title: 'Tekrar: um, am, im',
      table: {
        head: ['ne zaman?', 'kelime', 'örnek'],
        rows: [
          ['saat', 'um', 'um acht Uhr'],
          ['gün', 'am', 'am Montag'],
          ['ay / mevsim', 'im', 'im Mai'],
        ],
        deCols: [1, 2],
      },
    },
    {
      title: '`seit` ve `vor`',
      text: ['`seit` = …den beri (hâlâ devam ediyor). `vor` = … önce (bitti). İkisinden sonra **Dativ** gelir.'],
      examples: [
        { de: 'Ich wohne seit zehn Jahren in Deutschland.', tr: 'On yıldan beri Almanya’da oturuyorum.' },
        { de: 'Ich lerne seit einem Monat Deutsch.', tr: 'Bir aydan beri Almanca öğreniyorum.' },
        { de: 'Ich war vor zwei Tagen beim Arzt.', tr: 'İki gün önce doktordaydım.' },
        { de: 'Er ist vor einem Jahr nach Deutschland gekommen.', tr: 'O bir yıl önce Almanya’ya geldi.' },
      ],
      warn: '`seit` ile şimdiki zaman kullanılır: `Ich wohne seit zehn Jahren hier.` – Türkçede de “oturuyorum” deriz.',
    },
    {
      title: '`ab`, `bis`, `in`',
      examples: [
        { de: 'Ab Montag habe ich Urlaub.', tr: 'Pazartesiden itibaren izindeyim.' },
        { de: 'Die Praxis hat von acht bis zwölf Uhr geöffnet.', tr: 'Muayenehane sekizden on ikiye kadar açık.' },
        { de: 'Am Sonntag ist die Bank geschlossen.', tr: 'Pazar günü banka kapalı.' },
        { de: 'In zwei Wochen fahren wir in die Türkei.', tr: 'İki hafta sonra Türkiye’ye gidiyoruz.' },
        { de: 'Ich gehe jeden Tag spazieren.', tr: 'Her gün yürüyüşe çıkıyorum.' },
      ],
      tip: '`in zwei Wochen` = iki hafta **sonra** · `vor zwei Wochen` = iki hafta **önce**.',
    },
  ],
  practice: ex(
    gap('Ich wohne ___ zehn Jahren in Köln.', ['seit', 'vor', 'ab'], 0, 'On yıldan beri Köln’de oturuyorum.'),
    gap('Ich war ___ zwei Tagen beim Arzt.', ['vor', 'seit', 'in'], 0, 'İki gün önce doktordaydım.'),
    gap('___ zwei Wochen fahren wir in Urlaub.', ['In', 'Vor', 'Seit'], 0, 'İki hafta sonra tatile gidiyoruz.'),
    gap('___ Montag habe ich Urlaub.', ['Ab', 'Vor', 'Seit'], 0, 'Pazartesiden itibaren izindeyim.'),
    gap('Der Termin ist am Freitag ___ neun Uhr.', ['um', 'am', 'im'], 0, 'Randevu cuma günü saat dokuzda.'),
    meaning('Ich lerne seit einem Monat Deutsch.', ['Bir aydan beri Almanca öğreniyorum.', 'Bir ay önce Almanca öğrendim.', 'Bir ay sonra Almanca öğreneceğim.'], 0),
    meaning('Die Bank ist am Samstag geschlossen.', ['Banka cumartesi günü kapalı.', 'Banka cumartesi günü açık.', 'Banka cumartesiye kadar açık.'], 0),
    situation('Doktor soruyor: “Seit wann haben Sie Fieber?” İki günden beri ateşin var.', ['Seit zwei Tagen.', 'Vor zwei Tagen.', 'In zwei Tagen.'], 0),
    compare(['Ich wohne seit drei Jahren hier.', 'Ich wohne vor drei Jahren hier.'], 0),
    match('Eşleştir.', [
      ['seit', '…den beri'],
      ['vor zwei Tagen', 'iki gün önce'],
      ['in zwei Wochen', 'iki hafta sonra'],
      ['jeden Tag', 'her gün'],
    ]),
    order('Ich gehe jeden Tag spazieren.', 'Her gün yürüyüşe çıkıyorum.'),
    err('Ich wohne seit zehn Jahre in Deutschland.', 4, 'Jahren', 'On yıldan beri Almanya’da oturuyorum.', '`seit` + Dativ: `seit zehn Jahren`.'),
    read(
      {
        title: 'Praxis Weber',
        text: ['Montag bis Freitag: von acht bis zwölf Uhr geöffnet.', 'Am Dienstag und Donnerstag auch von drei bis sechs Uhr.', 'Am Samstag und Sonntag geschlossen.'],
      },
      [
        { q: 'Muayenehane pazartesi sabah açık mı?', opts: ['Evet, 8–12 arası', 'Hayır, kapalı'], a: 0 },
        { q: 'Hangi günler öğleden sonra da açık?', opts: ['Salı ve perşembe', 'Pazartesi ve cuma', 'Cumartesi ve pazar'], a: 0 },
        { q: 'Hafta sonu durum ne?', opts: ['Kapalı', 'Sadece sabah açık', 'Bütün gün açık'], a: 0 },
      ],
    ),
    typeIn('Boşluğa seit veya vor yaz.', ['vor'], { de: 'Er ist ___ einem Jahr nach Deutschland gekommen.', tr: 'O bir yıl önce Almanya’ya geldi.' }),
  ),
  review: ex(
    tf('Die Apotheke ist geöffnet.', true, { tr: 'Eczane açık.' }),
    gap('Wir sind ___ einer Woche hier.', ['seit', 'vor', 'ab'], 0, 'Bir haftadan beri buradayız.'),
  ),
  test: ex(
    gap('Seit wann wohnen Sie in Deutschland? – ___ zwanzig Jahren.', ['Seit', 'Vor', 'In'], 0, 'Ne zamandan beri Almanya’da oturuyorsunuz? – Yirmi yıldan beri.'),
    translate('İki gün önce geldim.', ['Ich bin vor zwei Tagen gekommen.', 'Ich bin seit zwei Tagen gekommen.', 'Ich bin in zwei Tagen gekommen.'], 0),
    meaning('In zwei Wochen habe ich Urlaub.', ['İki hafta sonra iznim var.', 'İki hafta önce iznim vardı.', 'İki haftadan beri izindeyim.'], 0),
    pick('`geschlossen` ne demek?', ['kapalı', 'açık', 'boş'], 0, { lang: 'tr' }),
    compare(['Ich bin seit einer Woche krank.', 'Ich bin seit eine Woche krank.'], 0),
    typeIn('Almanca yaz: her gün', ['jeden Tag'], { tr: 'her gün' }),
  ),
  summary: [
    '`um` (saat) · `am` (gün) · `im` (ay, mevsim)',
    '`seit` (…den beri) + şimdiki zaman · `vor` (… önce) · `in` (… sonra) · `ab` (…den itibaren)',
    '`geöffnet` = açık · `geschlossen` = kapalı · `jeden Tag` = her gün',
  ],
});

export const A2_CH4: ChapterDef = {
  id: 'a2-4',
  title: 'Edatlar',
  description: 'mit, bei, für, in, auf … Nerede? Nereye? Ne zaman?',
  topics: [{ id: 'a2-4-1', title: 'Edatlar', lessons: [dativPraep, akkPraep, wechsel, zeitPraep] }],
};
