// B2 – Bölüm 5: İnsanlar ve toplum (Beziehungen, Gesundheit, Zusammenleben)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const beziehungen = lesson({
  id: 'b2-beziehungen',
  title: 'İlişkiler',
  goal: 'Aile, arkadaşlık ve güven hakkında konuşmayı öğreneceksin: `Ich kann mich auf sie verlassen.` = Ona güvenebilirim.',
  intro: [
    'İnsanlar arasındaki ilişkiler her dilde önemli bir konudur: aile, arkadaşlık, evlilik, komşuluk.',
    'Bu derste ilişkiler hakkında daha derin konuşmayı öğreneceksin: güven, saygı, destek, kırgınlık ve barışmak.',
  ],
  words: [
    noun('beziehung', 'die', 'Beziehung', 'ilişki', { pl: 'Beziehungen', ok: 'betsiiung' }),
    noun('freundschaft', 'die', 'Freundschaft', 'arkadaşlık, dostluk', { pl: 'Freundschaften', ok: 'froyntşaft' }),
    verb('sich-verlassen', 'sich verlassen auf', '… -e güvenmek', { ok: 'zih ferlasın auf', forms: ['verlasse', 'verlässt', 'verlassen'] }),
    noun('respekt', 'der', 'Respekt', 'saygı', { pl: '-', ok: 'respekt' }),
    verb('unterstuetzen', 'unterstützen', 'desteklemek', { ok: 'untırştütsın', forms: ['unterstütze', 'unterstützt'] }),
    verb('sich-versoehnen', 'sich versöhnen', 'barışmak', { ok: 'zih ferzöönın', forms: ['versöhnt'] }),
    adj('enttaeuscht', 'enttäuscht', 'kırgın, hayal kırıklığına uğramış', { ok: 'enttoyşt' }),
  ],
  known: ['ändert', 'behandeln', 'älteren', 'Redaktion', 'miteinander', 'wieder', 'Freunde'],
  reuse: ['vertrauen', 'streit', 'nachbarschaft', 'generation'],
  skills: [{ id: 'beziehungen', title: 'İlişkiler: güven, saygı, barışmak', type: 'communication' }],
  explain: [
    {
      title: 'İlişkiler',
      examples: [
        { de: 'Wir haben eine gute Beziehung zu unseren Nachbarn.', tr: 'Komşularımızla iyi bir ilişkimiz var.' },
        { de: 'Unsere Freundschaft ist schon 30 Jahre alt.', tr: 'Arkadaşlığımız 30 yıllık.' },
        { de: 'Die Beziehung zwischen Eltern und Kindern ändert sich.', tr: 'Anne babalarla çocuklar arasındaki ilişki değişiyor.' },
      ],
      tip: '`die Beziehung zu` + Dativ: `zu unseren Nachbarn`, `zu meiner Tochter`.',
    },
    {
      title: 'Güven ve destek',
      pairs: [{ tr: 'Ona güvenebilirim.', de: 'Ich kann mich auf sie {verlassen}.' }],
      examples: [
        { de: 'Meine Familie unterstützt mich immer.', tr: 'Ailem beni her zaman destekler.' },
        { de: 'In einer Freundschaft ist Vertrauen sehr wichtig.', tr: 'Arkadaşlıkta güven çok önemlidir.' },
      ],
      tip: '`sich verlassen auf` + Akkusativ: `auf dich`, `auf meine Schwester`. Dikkat: `verlassen` tek başına “terk etmek” demektir.',
    },
    {
      title: 'Saygı',
      examples: [
        { de: 'Wir behandeln uns mit Respekt.', tr: 'Birbirimize saygıyla davranırız.' },
        { de: 'Wir haben Respekt vor älteren Menschen.', tr: 'Yaşlı insanlara saygı duyarız.' },
      ],
      tip: 'Türkçedeki “büyüklere saygı” gibi: `Respekt vor älteren Menschen`.',
    },
    {
      title: 'Kırgınlık ve barışmak',
      examples: [
        { de: 'Ich bin enttäuscht, weil du nicht gekommen bist.', tr: 'Gelmediğin için kırgınım.' },
        { de: 'Nach dem Streit haben sie sich versöhnt.', tr: 'Kavgadan sonra barıştılar.' },
        { de: 'Es tut mir leid. Lass uns wieder Freunde sein.', tr: 'Özür dilerim. Hadi yine arkadaş olalım.' },
      ],
      tip: 'B1+’da öğrendin: `der Streit` = kavga, tartışma. Barışmak: `sich versöhnen`.',
    },
  ],
  practice: ex(
    gap('Wir haben eine gute ___ zu unseren Nachbarn.', ['Beziehung', 'Respekt', 'Streit'], 0, 'Komşularımızla iyi bir ilişkimiz var.'),
    gap('Ich kann mich immer auf dich ___.', ['verlassen', 'versöhnen', 'unterstützen'], 0, 'Sana her zaman güvenebilirim.'),
    gap('Meine Familie ___ mich immer.', ['unterstützt', 'versöhnt', 'enttäuscht'], 0, 'Ailem beni her zaman destekler.'),
    gap('Nach dem Streit haben sie sich ___.', ['versöhnt', 'unterstützt', 'enttäuscht'], 0, 'Kavgadan sonra barıştılar.'),
    gap('Ich bin ___, weil du nicht gekommen bist.', ['enttäuscht', 'zuverlässig', 'flexibel'], 0, 'Gelmediğin için kırgınım.'),
    meaning('Unsere Freundschaft ist schon 30 Jahre alt.', ['Arkadaşlığımız 30 yıllık.', 'Arkadaşım 30 yaşında.', '30 yıldır hiç arkadaşım yok.'], 0),
    meaning('In einer Freundschaft ist Vertrauen sehr wichtig.', ['Arkadaşlıkta güven çok önemlidir.', 'Arkadaşlıkta para çok önemlidir.', 'Arkadaşlık önemli değildir.'], 0),
    meaning('Wir behandeln uns mit Respekt.', ['Birbirimize saygıyla davranırız.', 'Birbirimizi hiç görmeyiz.', 'Birbirimizle sürekli kavga ederiz.'], 0),
    pick('`sich verlassen auf` ne demek?', ['… -e güvenmek', '… -den ayrılmak', '… ile barışmak'], 0, { lang: 'tr', why: '`verlassen` tek başına “terk etmek” demektir. `sich verlassen auf` = güvenmek.' }),
    pick('Bir arkadaşınla kavga ettin. Barışmak için ne dersin?', ['Es tut mir leid. Lass uns wieder Freunde sein.', 'Ich bin enttäuscht.', 'Lass mich in Ruhe!'], 0),
    situation('Arkadaşına teşekkür ediyorsun: Ona her zaman güvenebildiğini söylüyorsun.', ['Ich kann mich immer auf dich verlassen.', 'Ich kann mich immer an dich verlassen.', 'Ich kann immer dich verlassen.'], 0),
    compare(['Ich verlasse mich auf meine Schwester.', 'Ich verlasse mich an meine Schwester.'], 0, { why: '`sich verlassen auf` + Akkusativ.' }),
    translate('Komşularımızla iyi bir ilişkimiz var.', ['Wir haben eine gute Beziehung zu unseren Nachbarn.', 'Wir haben eine gute Beziehung von unseren Nachbarn.', 'Wir haben einen guten Respekt zu unseren Nachbarn.'], 0),
    match('Eşleştir.', [
      ['die Beziehung', 'ilişki'],
      ['der Respekt', 'saygı'],
      ['unterstützen', 'desteklemek'],
      ['sich versöhnen', 'barışmak'],
    ]),
    order('Ich kann mich auf meine Familie verlassen.', 'Aileme güvenebilirim.'),
    err('Ich verlasse mich an dich.', 3, 'auf', 'Sana güveniyorum.', '`sich verlassen auf` + Akkusativ: `auf dich`.'),
    read({ title: 'Bir okur mektubu', text: [
      'Liebe Redaktion,',
      'meine beste Freundin und ich hatten einen großen Streit.',
      'Sie hat meinen Geburtstag vergessen, und ich war sehr enttäuscht.',
      'Wir haben drei Wochen nicht miteinander gesprochen.',
      'Dann hat sie mich angerufen und gesagt: „Es tut mir leid.“',
      'Jetzt haben wir uns versöhnt. Unsere Freundschaft ist mir sehr wichtig.',
      'Hatice, 54 Jahre',
    ] }, [
      { q: 'Arkadaşı ne yaptı?', opts: ['Doğum gününü unuttu', 'Ona yalan söyledi', 'Başka bir şehre taşındı'], a: 0 },
      { q: 'Ne kadar konuşmadılar?', opts: ['Üç hafta', 'Üç gün', 'Üç ay'], a: 0 },
      { q: 'Şimdi durum ne?', opts: ['Barıştılar', 'Hâlâ küsler', 'Arkadaşlık bitti'], a: 0 },
    ]),
    typeIn('Fiili yaz: “desteklemek”', ['unterstützen'], { de: 'Freunde ___ sich.', tr: 'Arkadaşlar birbirini destekler.' }),
  ),
  review: ex(
    tf('Nach dem Streit haben sie sich versöhnt.', true, { tr: 'Kavgadan sonra barıştılar.' }),
    gap('Ich kann mich auf dich ___.', ['verlassen', 'versöhnen', 'enttäuscht'], 0, 'Sana güvenebilirim.'),
  ),
  test: ex(
    gap('In einer ___ ist Vertrauen wichtig.', ['Freundschaft', 'Respekt', 'Streit'], 0, 'Arkadaşlıkta güven önemlidir.'),
    meaning('Meine Familie unterstützt mich immer.', ['Ailem beni her zaman destekler.', 'Ailem beni hiç anlamaz.', 'Ailem benden destek ister.'], 0),
    translate('kırgın, hayal kırıklığına uğramış', ['enttäuscht', 'zufrieden', 'zuverlässig'], 0),
    pick('`Es tut mir leid.` ne zaman söylenir?', ['Özür dilerken', 'Teşekkür ederken', 'Selam verirken'], 0, { lang: 'tr' }),
    compare(['Wir haben uns versöhnt.', 'Wir haben versöhnt.'], 0, { why: '`sich versöhnen` dönüşlü fiil: `wir haben uns versöhnt`.' }),
    typeIn('Kelimeyi yaz: “saygı”', ['Respekt'], { de: 'Wir behandeln uns mit ___.', tr: 'Birbirimize saygıyla davranırız.' }),
  ),
  summary: [
    '`die Beziehung` (`zu` + Dativ) = ilişki · `die Freundschaft` = arkadaşlık · `der Respekt` = saygı',
    '`sich verlassen auf` = … -e güvenmek · `unterstützen` = desteklemek · `das Vertrauen` = güven',
    '`enttäuscht` = kırgın · `sich versöhnen` = barışmak · `Es tut mir leid.` = Özür dilerim.',
  ],
});

// ---------------------------------------------------------------------------
const gesundheit = lesson({
  id: 'b2-gesundheit',
  title: 'Sağlıklı yaşam',
  goal: 'Beslenme, hareket, stres ve önleyici muayeneler hakkındaki metinleri anlamayı öğreneceksin: `die Vorsorgeuntersuchung` = önleyici muayene (check-up).',
  intro: [
    'A1, A2 ve B1’de doktorda, eczanede ve hastanede gerekli kelimeleri öğrendin.',
    'Bu derste **sağlıklı kalmak** hakkındaki metinleri anlamayı öğreneceksin: beslenme, hareket, stres, uyku ve düzenli kontroller.',
  ],
  words: [
    noun('ernaehrung', 'die', 'Ernährung', 'beslenme', { pl: '-', ok: 'erneerung' }),
    noun('bewegung', 'die', 'Bewegung', 'hareket', { pl: 'Bewegungen', ok: 'beveegung' }),
    noun('schlaf', 'der', 'Schlaf', 'uyku', { pl: '-', ok: 'şlaaf' }),
    verb('vermeiden', 'vermeiden', 'kaçınmak, önlemek', { ok: 'fermaydın', forms: ['vermeide', 'vermeidet', 'vermieden'] }),
    adj('seelisch', 'seelisch', 'ruhsal', { ok: 'zeelış' }),
    noun('vorsorgeuntersuchung', 'die', 'Vorsorgeuntersuchung', 'önleyici muayene, check-up', { pl: 'Vorsorgeuntersuchungen', ok: 'foorzorge-untırzuhung' }),
  ],
  known: ['gesunde', 'gesundes', 'Ausreichend', 'seelische', 'Seele', 'Check-up', 'Blutdruck', 'prüft', 'wenig', 'Salz', 'Spaziergang', 'mindestens', 'Bewegen', 'bewege'],
  reuse: ['gesundheit', 'stress', 'untersuchung', 'krankenkasse', 'blut'],
  skills: [{ id: 'gesundheit-b2', title: 'Sağlıklı yaşam ve önleyici muayene', type: 'reading' }],
  explain: [
    {
      title: 'Sağlıklı yaşam',
      examples: [
        { de: 'Eine gesunde Ernährung ist wichtig: viel Obst und Gemüse, wenig Zucker.', tr: 'Sağlıklı beslenme önemlidir: bol meyve ve sebze, az şeker.' },
        { de: 'Jeden Tag 30 Minuten Bewegung tut gut.', tr: 'Her gün 30 dakika hareket iyi gelir.' },
        { de: 'Ausreichend Schlaf ist auch wichtig.', tr: 'Yeterli uyku da önemlidir.' },
      ],
      tip: '`tut gut` = iyi gelir: `Ein Spaziergang tut gut.` = Bir yürüyüş iyi gelir.',
    },
    {
      title: 'Stres ve ruh sağlığı',
      examples: [
        { de: 'Zu viel Stress kann krank machen.', tr: 'Çok fazla stres hasta edebilir.' },
        { de: 'Vermeiden Sie Stress, wenn es möglich ist.', tr: 'Mümkünse stresten kaçının.' },
        { de: 'Auch die seelische Gesundheit ist wichtig.', tr: 'Ruh sağlığı da önemlidir.' },
      ],
      tip: 'Kendini uzun süre çok üzgün ya da yorgun hissediyorsan doktorunla konuş. Bu utanılacak bir şey değil.',
    },
    {
      title: 'Önleyici muayene',
      examples: [
        { de: 'Ab 35 Jahren können Sie alle drei Jahre zum Check-up gehen.', tr: '35 yaşından itibaren üç yılda bir check-up’a gidebilirsiniz.' },
        { de: 'Die Krankenkasse bezahlt die Vorsorgeuntersuchung.', tr: 'Önleyici muayenenin parasını sağlık sigortası öder.' },
        { de: 'Bei der Vorsorgeuntersuchung prüft der Arzt Blut und Blutdruck.', tr: 'Önleyici muayenede doktor kanı ve tansiyonu kontrol eder.' },
      ],
      tip: 'Önleyici muayene = hasta olmadan **önce** düzenli kontrol. Böylece bir hastalık erken bulunabilir.',
    },
    {
      title: 'Doktorun tavsiyeleri',
      examples: [
        { de: 'Sie sollten mehr Wasser trinken.', tr: 'Daha çok su içmelisiniz.' },
        { de: 'Sie sollten weniger Salz essen.', tr: 'Daha az tuz yemelisiniz.' },
        { de: 'Bewegung hilft gegen Rückenschmerzen.', tr: 'Hareket sırt ağrısına iyi gelir.' },
      ],
      tip: 'B1’deki `Sie sollten …` = tavsiye: … -meli, … -malısınız.',
    },
  ],
  practice: ex(
    gap('Eine gesunde ___ ist wichtig.', ['Ernährung', 'Bewegung', 'Vorsorgeuntersuchung'], 0, 'Sağlıklı beslenme önemlidir.'),
    gap('Jeden Tag 30 Minuten ___ tut gut.', ['Bewegung', 'Ernährung', 'Stress'], 0, 'Her gün 30 dakika hareket iyi gelir.'),
    gap('___ Sie Stress, wenn es möglich ist.', ['Vermeiden', 'Vermeidet', 'Vermieden'], 0, 'Mümkünse stresten kaçının.'),
    gap('Die Krankenkasse bezahlt die ___.', ['Vorsorgeuntersuchung', 'Ernährung', 'Bewegung'], 0, 'Önleyici muayenenin parasını sağlık sigortası öder.'),
    gap('Auch die ___ Gesundheit ist wichtig.', ['seelische', 'seelisch', 'Seele'], 0, 'Ruh sağlığı da önemlidir.'),
    meaning('Zu viel Stress kann krank machen.', ['Çok fazla stres hasta edebilir.', 'Stres sağlıklıdır.', 'Hastalık strese neden olur.'], 0),
    meaning('Ausreichend Schlaf ist auch wichtig.', ['Yeterli uyku da önemlidir.', 'Uyku önemli değildir.', 'Çok uyumak zararlıdır.'], 0),
    meaning('Bewegung hilft gegen Rückenschmerzen.', ['Hareket sırt ağrısına iyi gelir.', 'Hareket sırt ağrısı yapar.', 'Sırt ağrısında hiç hareket etmeyin.'], 0),
    pick('Önleyici muayene (`Vorsorgeuntersuchung`) ne zaman yapılır?', ['Hasta olmadan önce, düzenli olarak', 'Sadece çok hastayken', 'Hastaneden çıkınca'], 0, { lang: 'tr' }),
    pick('Uzun süre kendini çok üzgün hissediyorsan ne yapmalısın?', ['Doktorunla konuşmalısın', 'Kimseye söylememelisin', 'Daha çok çalışmalısın'], 0, { lang: 'tr' }),
    situation('Doktor sana bir tavsiye veriyor: Daha az tuz yemelisin.', ['Sie sollten weniger Salz essen.', 'Sie sollten mehr Salz essen.', 'Sie sollten weniger Salz gegessen.'], 0),
    compare(['Eine gesunde Ernährung ist wichtig.', 'Ein gesunde Ernährung ist wichtig.'], 0, { why: '`die Ernährung` → `eine gesunde Ernährung`.' }),
    translate('beslenme', ['die Ernährung', 'die Bewegung', 'die Untersuchung'], 0),
    match('Eşleştir.', [
      ['die Ernährung', 'beslenme'],
      ['die Bewegung', 'hareket'],
      ['der Schlaf', 'uyku'],
      ['seelisch', 'ruhsal'],
    ]),
    order('Jeden Tag Bewegung tut gut.', 'Her gün hareket iyi gelir.'),
    err('Sie sollten mehr Wasser trinkt.', 4, 'trinken', 'Daha çok su içmelisiniz.', '`sollten` + fiil sözlükteki hâliyle: `trinken`.'),
    read({ title: 'Sağlık sigortasının broşürü', text: [
      'Fünf Tipps für ein gesundes Leben',
      '1. Essen Sie viel Obst und Gemüse und wenig Zucker.',
      '2. Bewegen Sie sich jeden Tag mindestens 30 Minuten.',
      '3. Schlafen Sie sieben bis acht Stunden.',
      '4. Vermeiden Sie Stress und machen Sie regelmäßig Pausen.',
      '5. Gehen Sie zur Vorsorgeuntersuchung – die Krankenkasse bezahlt sie.',
    ] }, [
      { q: 'Her gün en az ne kadar hareket etmeli?', opts: ['30 dakika', '3 saat', '5 dakika'], a: 0 },
      { q: 'Kaç saat uyumak öneriliyor?', opts: ['Yedi-sekiz saat', 'Dört saat', 'On iki saat'], a: 0 },
      { q: 'Stres için ne öneriliyor?', opts: ['Düzenli mola vermek', 'Daha çok çalışmak', 'Daha az uyumak'], a: 0 },
      { q: 'Önleyici muayenenin parasını kim ödüyor?', opts: ['Sağlık sigortası', 'Hastanın kendisi', 'İşveren'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “uyku”', ['Schlaf'], { de: 'Ausreichend ___ ist wichtig.', tr: 'Yeterli uyku önemlidir.' }),
  ),
  review: ex(
    tf('Zu viel Stress kann krank machen.', true, { tr: 'Çok fazla stres hasta edebilir.' }),
    gap('Viel Obst und Gemüse: Das ist eine gesunde ___.', ['Ernährung', 'Bewegung', 'Untersuchung'], 0, 'Bol meyve ve sebze: Bu sağlıklı beslenmedir.'),
  ),
  test: ex(
    gap('Bewegung hilft gegen ___.', ['Rückenschmerzen', 'Ernährung', 'Schlaf'], 0, 'Hareket sırt ağrısına iyi gelir.'),
    meaning('Die Krankenkasse bezahlt die Vorsorgeuntersuchung.', ['Önleyici muayenenin parasını sağlık sigortası öder.', 'Önleyici muayeneyi kendin ödersin.', 'Önleyici muayene yasaktır.'], 0),
    translate('Mümkünse stresten kaçının.', ['Vermeiden Sie Stress, wenn es möglich ist.', 'Vermeiden Sie Stress, ob es möglich ist.', 'Machen Sie Stress, wenn es möglich ist.'], 0),
    pick('`… tut gut` ne demek?', ['… iyi gelir', '… acıtır', '… yorar'], 0, { lang: 'tr' }),
    compare(['Ich bewege mich jeden Tag.', 'Ich bewege jeden Tag.'], 0, { why: '`sich bewegen` = hareket etmek (dönüşlü).' }),
    typeIn('Kelimeyi yaz: “hareket”', ['Bewegung'], { de: '___ ist gesund.', tr: 'Hareket sağlıklıdır.' }),
  ),
  summary: [
    '`die Ernährung` = beslenme · `die Bewegung` = hareket · `der Schlaf` = uyku · `… tut gut` = … iyi gelir',
    '`Stress vermeiden` = stresten kaçınmak · `die seelische Gesundheit` = ruh sağlığı (doktorla konuşmak utanç değil)',
    '`die Vorsorgeuntersuchung` = önleyici muayene: hasta olmadan önce, parasını sigorta öder',
  ],
});

// ---------------------------------------------------------------------------
const zusammenleben = lesson({
  id: 'b2-zusammenleben',
  title: 'Çeşitlilik ve eşitlik',
  goal: 'Ön yargı, ayrımcılık ve eşitlik gibi toplumsal kavramları öğreneceksin: `das Vorurteil`, `die Diskriminierung`, `die Gleichberechtigung`.',
  intro: [
    'Almanya’da farklı ülkelerden, dinlerden ve kültürlerden insanlar birlikte yaşıyor.',
    'Bu derste toplumsal konularla ilgili önemli kavramları öğreneceksin. Ayrıca ayrımcılığa uğrarsan nereden yardım alabileceğini öğreneceksin.',
  ],
  words: [
    noun('vielfalt', 'die', 'Vielfalt', 'çeşitlilik', { pl: '-', ok: 'fiilfalt' }),
    noun('vorurteil', 'das', 'Vorurteil', 'ön yargı', { pl: 'Vorurteile', ok: 'foorurtayl' }),
    noun('diskriminierung', 'die', 'Diskriminierung', 'ayrımcılık', { pl: 'Diskriminierungen', ok: 'diskriminiirung' }),
    noun('gleichberechtigung', 'die', 'Gleichberechtigung', 'eşit haklar, eşitlik', { pl: '-', ok: 'glayhberehtigung' }),
    adj('tolerant', 'tolerant', 'hoşgörülü', { ok: 'tolerant' }),
    verb('sich-engagieren', 'sich engagieren', 'gönüllü emek vermek', { ok: 'zih angajiirın', forms: ['engagiere', 'engagiert'] }),
  ],
  known: [
    'Diese', 'bunt', 'entstehen', 'Herkunft', 'Religion', 'benachteiligt', 'Grundgesetz', 'Beratungsstelle', 'wenden', 'gleichberechtigt', 'gleiche', 'gleichen',
    'respektieren', 'Toleranz', 'Fest', 'feiert', 'Stadtteil', 'kennenlernen', 'Freiwillige', 'gleich',
  ],
  reuse: ['gesellschaft', 'integration', 'ehrenamt', 'nachbarschaft', 'zusammenleben'],
  skills: [{ id: 'zusammenleben', title: 'Çeşitlilik, ön yargı, ayrımcılık, eşitlik', type: 'vocab' }],
  explain: [
    {
      title: 'Çeşitlilik',
      examples: [
        { de: 'In unserer Stadt leben Menschen aus über 100 Ländern.', tr: 'Şehrimizde 100’den fazla ülkeden insan yaşıyor.' },
        { de: 'Diese Vielfalt macht das Leben bunt.', tr: 'Bu çeşitlilik hayatı renkli kılıyor.' },
      ],
      tip: '`die Vielfalt` = çeşitlilik: farklı diller, dinler, kültürler.',
    },
    {
      title: 'Ön yargı ve ayrımcılık',
      examples: [
        { de: 'Vorurteile entstehen oft, weil man sich nicht kennt.', tr: 'Ön yargılar çoğu zaman insanlar birbirini tanımadığı için oluşur.' },
        { de: 'Diskriminierung ist in Deutschland verboten.', tr: 'Almanya’da ayrımcılık yasaktır.' },
        { de: 'Niemand darf wegen seiner Herkunft oder Religion benachteiligt werden.', tr: 'Hiç kimse kökeni ya da dini yüzünden dezavantajlı duruma düşürülemez.' },
      ],
      tip: 'Son cümle Almanya’nın anayasasında (`Grundgesetz`) yazar.',
    },
    {
      title: 'Yardım nereden?',
      examples: [
        { de: 'Bei Diskriminierung können Sie sich an eine Beratungsstelle wenden.', tr: 'Ayrımcılığa uğrarsanız bir danışma merkezine başvurabilirsiniz.' },
        { de: 'Die Beratung ist kostenlos.', tr: 'Danışmanlık ücretsizdir.' },
      ],
      tip: 'İş yerinde, ev ararken ya da bir dairede ayrımcılığa uğrarsan yalnız değilsin. Danışma merkezleri sana yardım eder.',
    },
    {
      title: 'Eşitlik',
      examples: [
        { de: 'Männer und Frauen sind gleichberechtigt.', tr: 'Kadınlar ve erkekler eşit haklara sahiptir.' },
        { de: 'Für die gleiche Arbeit soll es den gleichen Lohn geben.', tr: 'Aynı iş için aynı ücret ödenmeli.' },
      ],
      tip: '`die Gleichberechtigung` = eşit haklar. `gleich` = aynı, eşit.',
    },
    {
      title: 'Birlikte yaşamak',
      examples: [
        { de: 'Viele Menschen engagieren sich für ihre Nachbarschaft.', tr: 'Birçok insan mahallesi için gönüllü emek veriyor.' },
        { de: 'Wir sollten tolerant sein und andere Meinungen respektieren.', tr: 'Hoşgörülü olmalı ve başka fikirlere saygı göstermeliyiz.' },
      ],
      tip: 'B1’deki `das Ehrenamt` = gönüllü iş. `sich engagieren` = gönüllü olarak emek vermek.',
    },
  ],
  practice: ex(
    gap('Diese ___ macht das Leben bunt.', ['Vielfalt', 'Diskriminierung', 'Vorurteil'], 0, 'Bu çeşitlilik hayatı renkli kılıyor.'),
    gap('___ entstehen oft, weil man sich nicht kennt.', ['Vorurteile', 'Vielfalt', 'Gleichberechtigung'], 0, 'Ön yargılar çoğu zaman insanlar birbirini tanımadığı için oluşur.'),
    gap('___ ist in Deutschland verboten.', ['Diskriminierung', 'Vielfalt', 'Toleranz'], 0, 'Almanya’da ayrımcılık yasaktır.'),
    gap('Männer und Frauen sind ___.', ['gleichberechtigt', 'tolerant', 'verboten'], 0, 'Kadınlar ve erkekler eşit haklara sahiptir.'),
    gap('Viele Menschen ___ sich für ihre Nachbarschaft.', ['engagieren', 'entstehen', 'versöhnen'], 0, 'Birçok insan mahallesi için gönüllü emek veriyor.'),
    meaning('Niemand darf wegen seiner Herkunft benachteiligt werden.', ['Hiç kimse kökeni yüzünden dezavantajlı duruma düşürülemez.', 'Herkes kökenini söylemek zorundadır.', 'Kökeni farklı olanlar çalışamaz.'], 0),
    meaning('Wir sollten tolerant sein.', ['Hoşgörülü olmalıyız.', 'Sabırsız olmalıyız.', 'Sessiz olmalıyız.'], 0),
    meaning('Die Beratung ist kostenlos.', ['Danışmanlık ücretsizdir.', 'Danışmanlık pahalıdır.', 'Danışmanlık yoktur.'], 0),
    pick('İş yerinde kökenin yüzünden kötü davranılıyor. Ne yapabilirsin?', ['Bir danışma merkezine başvurabilirim', 'Hiçbir şey yapamam', 'Hemen işten ayrılmak zorundayım'], 0, { lang: 'tr' }),
    pick('`das Vorurteil` ne demek?', ['ön yargı', 'avantaj', 'karar'], 0, { lang: 'tr' }),
    situation('Biri “Bütün yabancılar aynıdır.” diyor. Bunun bir ön yargı olduğunu söylüyorsun.', ['Das ist ein Vorurteil.', 'Das ist eine Vielfalt.', 'Das ist eine Gleichberechtigung.'], 0),
    compare(['Für die gleiche Arbeit soll es den gleichen Lohn geben.', 'Für die gleiche Arbeit soll es der gleiche Lohn geben.'], 0, { why: '`es gibt` + Akkusativ: `den gleichen Lohn`.' }),
    translate('ayrımcılık', ['die Diskriminierung', 'die Vielfalt', 'die Integration'], 0),
    match('Eşleştir.', [
      ['die Vielfalt', 'çeşitlilik'],
      ['das Vorurteil', 'ön yargı'],
      ['die Gleichberechtigung', 'eşit haklar'],
      ['tolerant', 'hoşgörülü'],
    ]),
    order('Männer und Frauen sind gleichberechtigt.', 'Kadınlar ve erkekler eşit haklara sahiptir.'),
    err('Diskriminierung sind in Deutschland verboten.', 1, 'ist', 'Almanya’da ayrımcılık yasaktır.', '`die Diskriminierung` tekil → `ist`.'),
    read({ title: 'Mahalle gazetesinden', text: [
      'Ein Fest für alle',
      'Am Samstag feiert unser Stadtteil ein großes Fest.',
      'Menschen aus über 30 Ländern kochen Essen aus ihrer Heimat.',
      'Das Ziel: Die Nachbarn sollen sich besser kennenlernen.',
      'Denn Vorurteile entstehen oft, weil man sich nicht kennt.',
      'Viele Freiwillige engagieren sich für das Fest.',
      'Der Eintritt ist kostenlos.',
    ] }, [
      { q: 'Şenlik ne zaman?', opts: ['Cumartesi', 'Pazar', 'Cuma'], a: 0 },
      { q: 'Şenlikte ne var?', opts: ['Farklı ülkelerden yemekler', 'Sadece müzik', 'Bir futbol maçı'], a: 0 },
      { q: 'Şenliğin amacı ne?', opts: ['Komşuların birbirini daha iyi tanıması', 'Para toplamak', 'Yeni bir ev bulmak'], a: 0 },
      { q: 'Giriş ücreti ne kadar?', opts: ['Ücretsiz', '5 avro', '10 avro'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “hoşgörülü”', ['tolerant'], { de: 'Wir sollten ___ sein.', tr: 'Hoşgörülü olmalıyız.' }),
  ),
  review: ex(
    tf('Diskriminierung ist in Deutschland verboten.', true, { tr: 'Almanya’da ayrımcılık yasaktır.' }),
    gap('Das ist ein ___.', ['Vorurteil', 'Vielfalt', 'tolerant'], 0, 'Bu bir ön yargı.'),
  ),
  test: ex(
    gap('In unserer Stadt gibt es eine große ___.', ['Vielfalt', 'Vorurteil', 'Diskriminierung'], 0, 'Şehrimizde büyük bir çeşitlilik var.'),
    meaning('Bei Diskriminierung können Sie sich an eine Beratungsstelle wenden.', ['Ayrımcılığa uğrarsanız bir danışma merkezine başvurabilirsiniz.', 'Ayrımcılık yaparsanız ceza ödersiniz.', 'Danışma merkezi ayrımcılık yapar.'], 0),
    translate('eşit haklar, eşitlik', ['die Gleichberechtigung', 'die Vielfalt', 'die Gesellschaft'], 0),
    pick('`sich engagieren` ne demek?', ['gönüllü emek vermek', 'işe girmek', 'evlenmek'], 0, { lang: 'tr' }),
    compare(['Viele Menschen engagieren sich.', 'Viele Menschen engagieren.'], 0, { why: '`sich engagieren` dönüşlü bir fiil.' }),
    typeIn('Kelimeyi yaz: “ön yargı”', ['Vorurteil'], { de: 'Das ist nur ein ___.', tr: 'Bu sadece bir ön yargı.' }),
  ),
  summary: [
    '`die Vielfalt` = çeşitlilik · `das Vorurteil` = ön yargı · `tolerant` = hoşgörülü',
    '`die Diskriminierung` = ayrımcılık: Almanya’da yasaktır · Ücretsiz yardım: `die Beratungsstelle` (danışma merkezi)',
    '`die Gleichberechtigung` = eşit haklar: `Männer und Frauen sind gleichberechtigt.` · `sich engagieren` = gönüllü emek vermek',
  ],
});

export const B2_CH5: ChapterDef = {
  id: 'b2-5',
  title: 'İnsanlar ve toplum',
  description: 'İlişkiler, sağlıklı yaşam, çeşitlilik ve eşitlik.',
  topics: [{ id: 'b2-5-1', title: 'İnsanlar', lessons: [beziehungen, gesundheit, zusammenleben] }],
};
