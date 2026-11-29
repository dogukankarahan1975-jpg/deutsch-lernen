// B1+ – Bölüm 5: Hata analizi (typische Fehler türkischsprachiger Lernender: Artikel, Wortstellung, Präpositionen)
import type { ChapterDef } from '../../types';
import { adv, compare, err, ex, fix, gap, match, meaning, noun, order, pick, read, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const fehlerArtikel = lesson({
  id: 'b1p-fehler-artikel',
  title: 'Sık hatalar: artikel',
  goal: 'Türkçe konuşanların sık yaptığı artikel hatalarını tanıyıp düzeltmeyi öğreneceksin.',
  intro: [
    'Türkçede artikel yoktur. Bu yüzden Almancada artikeli unutmak ya da yanlış artikel kullanmak çok normaldir.',
    'Bu derste en sık hataları göreceksin ve onları düzeltmek için ipuçları öğreneceksin.',
  ],
  words: [
    noun('fehler', 'der', 'Fehler', 'hata', { pl: 'Fehler', ok: 'feelır' }),
    noun('regel', 'die', 'Regel', 'kural', { pl: 'Regeln', ok: 'reegıl' }),
    noun('gesundheit', 'die', 'Gesundheit', 'sağlık', { pl: '-', ok: 'gezunthayt' }),
    noun('moeglichkeit', 'die', 'Möglichkeit', 'imkân, olasılık', { pl: 'Möglichkeiten', ok: 'möölihkayt' }),
    noun('information', 'die', 'Information', 'bilgi', { pl: 'Informationen', ok: 'informatsyoon' }),
    noun('freiheit', 'die', 'Freiheit', 'özgürlük', { pl: '-', ok: 'fraythayt' }),
  ],
  reuse: ['termin', 'zeitung', 'maedchen', 'broetchen', 'zeit'],
  skills: [{ id: 'fehler-artikel', title: 'Sık artikel hataları', type: 'grammar' }],
  explain: [
    {
      title: 'Neden zor?',
      text: [
        'Türkçede artikel yoktur: “ev”, “bir ev”. Almancada her isim bir artikelle gelir: `das Haus`, `ein Haus`.',
        'Hata yapmak normaldir! Ama bazı kurallar ve ipuçları sana çok yardım eder.',
      ],
    },
    {
      title: 'Kelimenin sonuna bak!',
      table: {
        head: ['kelimenin sonu', 'artikel', 'örnek'],
        rows: [
          ['-ung', 'die', 'die Zeitung, die Wohnung'],
          ['-heit / -keit', 'die', 'die Gesundheit, die Möglichkeit'],
          ['-ion', 'die', 'die Information'],
          ['-chen', 'das', 'das Mädchen, das Brötchen'],
          ['günler, aylar, mevsimler', 'der', 'der Montag, der Mai, der Sommer'],
        ],
        deCols: [1, 2],
      },
      tip: 'Yeni bir isim öğrenirken **her zaman artikeliyle** öğren: `die Zeitung` – sadece `Zeitung` değil.',
    },
    {
      title: 'En sık 5 hata',
      table: {
        head: ['yanlış', 'doğru'],
        rows: [
          ['Ich habe Termin.', 'Ich habe einen Termin.'],
          ['Ich habe ein Termin.', 'Ich habe einen Termin.'],
          ['mit der Bus', 'mit dem Bus'],
          ['Ich habe nicht Zeit.', 'Ich habe keine Zeit.'],
          ['der Zeitung', 'die Zeitung'],
        ],
        deCols: [0, 1],
      },
      warn: 'Dikkat: Eril isimler **kimi? / neyi?** sorusunda değişir: `der Termin` → `einen Termin`.',
    },
    {
      title: '`kein` mi, `nicht` mi?',
      text: ['İsimden önce (artikelsiz ya da `ein` yerine) → `kein`. Fiil ve sıfat ile → `nicht`.'],
      examples: [
        { de: 'Ich habe keine Zeit.', tr: 'Vaktim yok.' },
        { de: 'Ich komme heute nicht.', tr: 'Bugün gelmiyorum.' },
        { de: 'Das ist nicht teuer.', tr: 'Bu pahalı değil.' },
      ],
    },
  ],
  practice: ex(
    fix('Ich habe Termin beim Arzt.', ['Ich habe einen Termin beim Arzt.', 'Ich habe ein Termin beim Arzt.', 'Ich habe der Termin beim Arzt.'], 0, { why: '`der Termin` → neyi? → `einen Termin`.' }),
    fix('Ich fahre mit der Bus.', ['Ich fahre mit dem Bus.', 'Ich fahre mit den Bus.', 'Ich fahre mit die Bus.'], 0, { why: '`mit` + Dativ: `der Bus` → `dem Bus`.' }),
    fix('Ich habe nicht Zeit.', ['Ich habe keine Zeit.', 'Ich habe kein Zeit.', 'Ich nicht habe Zeit.'], 0, { why: 'İsimden önce `kein`: `keine Zeit`.' }),
    fix('Ich lese der Zeitung.', ['Ich lese die Zeitung.', 'Ich lese den Zeitung.', 'Ich lese das Zeitung.'], 0, { why: '-ung ile biten kelimeler: `die`.' }),
    gap('___ Gesundheit ist wichtig.', ['Die', 'Der', 'Das'], 0, 'Sağlık önemli.'),
    gap('Das ist ___ gute Möglichkeit.', ['eine', 'ein', 'einen'], 0, 'Bu iyi bir imkân.'),
    pick('`-ung` ile biten isimlerin artikeli hangisi?', ['die', 'der', 'das'], 0),
    pick('`das Brötchen`: neden `das`?', ['-chen ile bitiyor', '-ung ile bitiyor', 'Bir gün adı'], 0, { lang: 'tr' }),
    err('Ich habe ein Fehler gemacht.', 2, 'einen', 'Bir hata yaptım.', '`der Fehler` → neyi? → `einen Fehler`.'),
    err('Wir fahren mit der Zug.', 3, 'dem', 'Trenle gidiyoruz.', '`mit` + Dativ: `dem Zug`.'),
    match('Eşleştir: artikel', [
      ['Gesundheit', { de: 'die' }],
      ['Mädchen', { de: 'das' }],
      ['Montag', { de: 'der' }],
    ]),
    translate('Vaktim yok.', ['Ich habe keine Zeit.', 'Ich habe nicht Zeit.', 'Ich habe kein Zeit.'], 0),
    meaning('Ich habe einen Fehler gemacht.', ['Bir hata yaptım.', 'Hata yapmadım.', 'Bir hatayı düzelttim.'], 0),
    order('Ich habe einen Termin beim Arzt.', 'Doktordan randevum var.'),
    read({ title: 'Ali’nin mesajı', text: ['Hallo Elif!', 'Ich habe heute keine Zeit.', 'Ich habe einen Termin beim Arzt.', 'Morgen fahre ich mit dem Bus in die Stadt.', 'Kommst du mit?'] }, [
      { q: 'Ali’nin bugün neden vakti yok?', opts: ['Doktordan randevusu var', 'Çalışıyor', 'Hasta'], a: 0 },
      { q: 'Ali yarın şehre nasıl gidiyor?', opts: ['Otobüsle', 'Arabayla', 'Trenle'], a: 0 },
      { q: '`einen Termin`: neden `einen`?', opts: ['der Termin + neyi? sorusu → einen', 'Termin dişil olduğu için', 'Çoğul olduğu için'], a: 0 },
    ]),
    typeIn('Artikeli yaz.', ['die'], { de: '___ Wohnung ist schön.', tr: 'Ev güzel.' }),
  ),
  review: ex(
    tf('Ich habe keine Zeit.', true, { tr: 'Vaktim yok.' }),
    gap('Ich fahre mit ___ Bus.', ['dem', 'der', 'den'], 0, 'Otobüsle gidiyorum.'),
  ),
  test: ex(
    fix('Ich habe ein Termin.', ['Ich habe einen Termin.', 'Ich habe eine Termin.', 'Ich habe einem Termin.'], 0),
    gap('___ Freiheit ist wichtig.', ['Die', 'Der', 'Das'], 0, 'Özgürlük önemli.'),
    pick('“Vaktim yok.” Hangisi doğru?', ['Ich habe keine Zeit.', 'Ich habe nicht Zeit.'], 0),
    meaning('Das ist eine gute Information.', ['Bu iyi bir bilgi.', 'Bu bir hata.', 'Bu iyi bir imkân.'], 0),
    compare(['Wir fahren mit dem Zug.', 'Wir fahren mit der Zug.'], 0),
    typeIn('Kelimeyi yaz: “hata”', ['Fehler'], { de: 'Das ist ein ___.', tr: 'Bu bir hata.' }),
  ),
  summary: [
    'İsmi **artikeliyle** öğren: `die Zeitung`, `der Termin`, `das Mädchen`',
    '`-ung`, `-heit`, `-keit`, `-ion` → **die** · `-chen` → **das** · günler, aylar, mevsimler → **der**',
    'Sık hatalar: `einen Termin` (Akkusativ) · `mit dem Bus` (Dativ) · `keine Zeit` (`kein` + isim)',
  ],
});

// ---------------------------------------------------------------------------
const fehlerWortstellung = lesson({
  id: 'b1p-fehler-wortstellung',
  title: 'Sık hatalar: kelime sırası',
  goal: 'Fiilin yeriyle ilgili en sık hataları bulup düzeltmeyi öğreneceksin.',
  intro: [
    'Türkçede fiil hep sondadır: “Ben yarın Ankara’ya gidiyorum.” Almancada fiil çoğu zaman **2. yerdedir**.',
    'Bu derste kelime sırası hatalarını bulmayı ve düzeltmeyi öğreneceksin.',
  ],
  words: [
    noun('verb', 'das', 'Verb', 'fiil', { pl: 'Verben', ok: 'verp' }),
    noun('position', 'die', 'Position', 'yer, konum', { pl: 'Positionen', ok: 'pozitsyoon' }),
    noun('reihenfolge', 'die', 'Reihenfolge', 'sıra, düzen', { pl: '-', ok: 'rayınfolge' }),
    noun('fragesatz', 'der', 'Fragesatz', 'soru cümlesi', { pl: 'Fragesätze', ok: 'fraagezats' }),
    verb('korrigieren', 'korrigieren', 'düzeltmek', { ok: 'korigiirın', forms: ['korrigiere', 'korrigiert'] }),
    adv('zuletzt', 'zuletzt', 'en sonda, en son', { ok: 'tsuuletst' }),
  ],
  reuse: ['anrufen', 'weil', 'dass'],
  skills: [{ id: 'fehler-wortstellung', title: 'Sık kelime sırası hataları', type: 'grammar' }],
  explain: [
    {
      title: 'Kural 1: fiil 2. yerde',
      pairs: [{ tr: 'Yarın Ankara’ya gidiyorum.', de: 'Morgen {fahre} ich nach Ankara.' }],
      warn: '`Morgen ich fahre …` yanlış! İlk yerde `Morgen` varsa fiil hemen arkasından gelir.',
    },
    {
      title: 'Kural 2: yan cümlede fiil en sonda',
      table: {
        head: ['yanlış', 'doğru'],
        rows: [
          ['…, weil ich bin krank.', '…, weil ich krank bin.'],
          ['…, dass er kommt morgen.', '…, dass er morgen kommt.'],
          ['…, wenn ich habe Zeit.', '…, wenn ich Zeit habe.'],
        ],
        deCols: [0, 1],
      },
    },
    {
      title: 'Kural 3: ikinci parça en sonda',
      table: {
        head: ['yanlış', 'doğru'],
        rows: [
          ['Ich habe gemacht die Arbeit.', 'Ich habe die Arbeit gemacht.'],
          ['Ich kann kommen nicht.', 'Ich kann nicht kommen.'],
          ['Ich rufe an dich.', 'Ich rufe dich an.'],
        ],
        deCols: [0, 1],
      },
      tip: 'Almanca cümle bir **kıskaç** gibidir: Çekimli fiil 2. yerde, öteki parça en sonda.',
    },
    {
      title: 'Kural 4: sorular',
      table: {
        head: ['yanlış', 'doğru'],
        rows: [
          ['Wo du wohnst?', 'Wo wohnst du?'],
          ['Du kommst morgen?', 'Kommst du morgen?'],
        ],
        deCols: [0, 1],
      },
      tip: 'Konuşurken şaşırınca `Du kommst morgen?` de duyabilirsin. Yazıda ve kibar soruda: `Kommst du morgen?`',
    },
  ],
  practice: ex(
    fix('Morgen ich fahre nach Berlin.', ['Morgen fahre ich nach Berlin.', 'Morgen ich nach Berlin fahre.', 'Ich morgen fahre nach Berlin.'], 0, { why: 'Fiil 2. yerde: `Morgen fahre ich …`' }),
    fix('Ich bleibe zu Hause, weil ich bin krank.', ['Ich bleibe zu Hause, weil ich krank bin.', 'Ich bleibe zu Hause, weil bin ich krank.', 'Ich bleibe zu Hause, weil krank ich bin.'], 0),
    fix('Ich habe gemacht die Hausaufgaben.', ['Ich habe die Hausaufgaben gemacht.', 'Ich gemacht habe die Hausaufgaben.', 'Ich habe die gemacht Hausaufgaben.'], 0),
    fix('Wo du wohnst?', ['Wo wohnst du?', 'Wo du wohnen?', 'Du wo wohnst?'], 0),
    fix('Ich anrufe dich morgen.', ['Ich rufe dich morgen an.', 'Ich rufe an dich morgen.', 'Ich anrufe morgen dich.'], 0),
    compare(['Heute arbeite ich nicht.', 'Heute ich arbeite nicht.'], 0),
    compare(['Ich weiß, dass er morgen kommt.', 'Ich weiß, dass er kommt morgen.'], 0),
    order('Am Wochenende besuche ich meine Mutter.', 'Hafta sonu annemi ziyaret ediyorum.'),
    order('Ich kann heute leider nicht kommen.', 'Bugün maalesef gelemiyorum.'),
    order('Wann fährt der nächste Bus?', 'Bir sonraki otobüs ne zaman kalkıyor?'),
    pick('`Am Montag ___ zum Arzt.` Boşluğa hangisi gelir?', ['gehe ich', 'ich gehe', 'gehen ich'], 0),
    pick('Almanca bir cümlede çekimli fiil genelde kaçıncı yerdedir?', ['2. yerde', 'En sonda', '1. yerde'], 0, { lang: 'tr' }),
    match('Eşleştir: yanlış – doğru', [
      ['Morgen ich komme.', { de: 'Morgen komme ich.' }],
      ['…, weil ich bin müde.', { de: '…, weil ich müde bin.' }],
      ['Wo du arbeitest?', { de: 'Wo arbeitest du?' }],
    ]),
    read({ title: 'Ayşe’nin defteri', text: ['Ayşe schreibt jeden Tag ein bisschen Deutsch.', 'Ihre Lehrerin korrigiert die Fehler.', 'Am Anfang hat Ayşe oft „Morgen ich gehe“ geschrieben.', 'Heute weiß sie: Das Verb steht an Position 2.', 'Jetzt schreibt sie „Morgen gehe ich“.'] }, [
      { q: 'Ayşe’nin hatalarını kim düzeltiyor?', opts: ['Öğretmeni', 'Kızı', 'Kimse'], a: 0 },
      { q: 'Ayşe başta hangi hatayı sık yapıyordu?', opts: ['Fiili yanlış yere koyuyordu', 'Artikeli unutuyordu', 'Yanlış edat kullanıyordu'], a: 0 },
      { q: 'Bugün ne biliyor?', opts: ['Fiil 2. yerde durur', 'Fiil hep sonda durur', 'Fiil 1. yerde durur'], a: 0 },
    ]),
    typeIn('Fiili doğru yere yaz.', ['gehe'], { de: 'Heute ___ ich einkaufen.', tr: 'Bugün alışverişe gidiyorum.' }),
  ),
  review: ex(
    tf('Morgen fahre ich nach Berlin.', true, { tr: 'Yarın Berlin’e gidiyorum.' }),
    compare(['Kommst du heute?', 'Du heute kommst?'], 0),
  ),
  test: ex(
    fix('Heute ich bin müde.', ['Heute bin ich müde.', 'Heute müde ich bin.', 'Ich heute bin müde.'], 0),
    fix('Ich glaube, dass sie ist krank.', ['Ich glaube, dass sie krank ist.', 'Ich glaube, dass ist sie krank.', 'Ich glaube, sie dass krank ist.'], 0),
    order('Ich habe gestern einen Brief geschrieben.', 'Dün bir mektup yazdım.'),
    pick('Yan cümlede (`weil`, `dass`, `wenn`) fiil nerede durur?', ['En sonda', '2. yerde', 'Başta'], 0, { lang: 'tr' }),
    compare(['Ich rufe dich morgen an.', 'Ich anrufe dich morgen.'], 0),
    typeIn('Kelimeyi yaz: “fiil”', ['Verb'], { de: 'Das ___ steht an Position 2.', tr: 'Fiil 2. yerde durur.' }),
  ),
  summary: [
    'Kural 1: çekimli fiil **2. yerde**: `Morgen fahre ich …` (`Morgen ich fahre …` yanlış)',
    'Kural 2: yan cümlede fiil **en sonda**: `…, weil ich krank bin.` · Kural 3: ikinci parça en sonda: `Ich habe … gemacht.` · `Ich rufe dich an.`',
    'Kural 4: sorularda fiil öne gelir: `Wo wohnst du?` · `Kommst du?`',
  ],
});

// ---------------------------------------------------------------------------
const fehlerPraep = lesson({
  id: 'b1p-fehler-praep',
  title: 'Sık hatalar: edatlar',
  goal: 'Edat hatalarını bulup düzeltmeyi öğreneceksin: `nach / zu / in`, `bei / mit`, `seit / vor`.',
  intro: [
    'Türkçede yön için tek bir ek vardır: Ankara’**ya**, doktor**a**, ev**e**. Almancada ise farklı edatlar kullanılır: `nach Ankara`, `zum Arzt`, `nach Hause`.',
    'Bu derste en sık edat hatalarını öğreneceksin.',
  ],
  words: [
    noun('richtung', 'die', 'Richtung', 'yön', { pl: 'Richtungen', ok: 'rihtung' }),
    noun('tipp', 'der', 'Tipp', 'ipucu, tavsiye', { pl: 'Tipps', ok: 'tip' }),
    verb('verwechseln', 'verwechseln', '(birbirine) karıştırmak', { ok: 'fervekseln', forms: ['verwechsle', 'verwechselt'] }),
    noun('eselsbruecke', 'die', 'Eselsbrücke', 'akılda tutma yolu', { pl: 'Eselsbrücken', ok: 'eezılsbrüke' }),
  ],
  reuse: ['seit-wann', 'nach-hause', 'zu-hause', 'warten-auf', 'arzt', 'bank', 'kino'],
  skills: [{ id: 'fehler-praep', title: 'Sık edat hataları', type: 'grammar' }],
  explain: [
    {
      title: 'Nereye? `nach`, `zu`, `in`',
      table: {
        head: ['nereye?', 'edat', 'örnek'],
        rows: [
          ['şehir, ülke', 'nach', 'nach Berlin, nach Hause'],
          ['kişi, dükkân, daire', 'zu', 'zum Arzt, zur Bank'],
          ['bir binanın içine', 'in', 'ins Kino, in die Schule'],
        ],
        deCols: [1, 2],
      },
      tip: 'Eselsbrücke (akılda tutma yolu): **nach** Hause = eve · **zu** Hause = evde.',
    },
    {
      title: '`seit` mi, `vor` mu?',
      pairs: [
        { tr: 'Üç yıldır Köln’de oturuyorum.', de: 'Ich wohne {seit} drei Jahren in Köln.' },
        { tr: 'Üç yıl önce Köln’e geldim.', de: 'Ich bin {vor} drei Jahren nach Köln gekommen.' },
      ],
      tip: '`seit` = hâlâ devam ediyor (… -den beri) · `vor` = bitti (… önce).',
    },
    {
      title: '`bei` mi, `mit` mi?',
      examples: [
        { de: 'Ich bin beim Arzt.', tr: 'Doktordayım.' },
        { de: 'Ich fahre mit dem Bus.', tr: 'Otobüsle gidiyorum.' },
        { de: 'Ich wohne bei meiner Tochter.', tr: 'Kızımın yanında oturuyorum.' },
      ],
      tip: '`bei` = … -de, … yanında · `mit` = … ile',
    },
    {
      title: 'En sık hatalar',
      table: {
        head: ['yanlış', 'doğru'],
        rows: [
          ['Ich gehe nach Arzt.', 'Ich gehe zum Arzt.'],
          ['Ich bin nach Hause.', 'Ich bin zu Hause.'],
          ['Ich wohne hier vor drei Jahren.', 'Ich wohne hier seit drei Jahren.'],
          ['Ich warte für dich.', 'Ich warte auf dich.'],
        ],
        deCols: [0, 1],
      },
    },
  ],
  practice: ex(
    fix('Ich gehe nach Arzt.', ['Ich gehe zum Arzt.', 'Ich gehe in Arzt.', 'Ich gehe nach dem Arzt.'], 0, { why: 'Doktora gitmek: `zum Arzt`.' }),
    fix('Ich bin nach Hause.', ['Ich bin zu Hause.', 'Ich bin in Hause.', 'Ich bin bei Hause.'], 0, { why: 'Evde = `zu Hause`. Eve (gitmek) = `nach Hause`.' }),
    fix('Ich wohne hier vor drei Jahren.', ['Ich wohne hier seit drei Jahren.', 'Ich wohne hier nach drei Jahren.', 'Ich wohne hier in drei Jahren.'], 0),
    fix('Ich warte für dich.', ['Ich warte auf dich.', 'Ich warte an dich.', 'Ich warte mit dich.'], 0),
    gap('Wir fliegen im Sommer ___ Izmir.', ['nach', 'zu', 'in'], 0, 'Yazın İzmir’e uçuyoruz.'),
    gap('Ich gehe heute ___ Bank.', ['zur', 'nach', 'in'], 0, 'Bugün bankaya gidiyorum.'),
    gap('Ich bin vor zwei Jahren ___ Deutschland gekommen.', ['nach', 'zu', 'in'], 0, 'İki yıl önce Almanya’ya geldim.'),
    gap('___ wann wohnen Sie hier?', ['Seit', 'Vor', 'Nach'], 0, 'Ne zamandan beri burada oturuyorsunuz?'),
    meaning('Ich wohne bei meiner Tochter.', ['Kızımın yanında oturuyorum.', 'Kızımla görüşüyorum.', 'Kızım benim yanımda oturuyor.'], 0),
    meaning('Seit wann haben Sie Schmerzen?', ['Ne zamandan beri ağrınız var?', 'Ağrınız ne zaman geçti?', 'Ağrınız ne kadar?'], 0),
    pick('“Evdeyim.” Hangisi doğru?', ['Ich bin zu Hause.', 'Ich bin nach Hause.'], 0),
    pick('`seit` ile `vor` arasındaki fark ne?', ['seit = hâlâ devam ediyor, vor = bitti (önce)', 'İkisi aynı', 'seit = önce, vor = -den beri'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['nach Berlin', 'Berlin’e'],
      ['zum Arzt', 'doktora'],
      ['ins Kino', 'sinemaya'],
      ['zu Hause', 'evde'],
    ]),
    err('Ich fahre morgen zu Berlin.', 3, 'nach', 'Yarın Berlin’e gidiyorum.', 'Şehir → `nach`.'),
    err('Ich bin heute bei dem Bus gefahren.', 3, 'mit', 'Bugün otobüsle gittim.', '`mit` = … ile (araçlar).'),
    read({ title: 'Mehmet’in günü', text: ['Mehmet wohnt seit 20 Jahren in Köln.', 'Vor 20 Jahren ist er nach Deutschland gekommen.', 'Am Morgen fährt er mit dem Bus zur Arbeit.', 'Nach der Arbeit geht er zum Arzt.', 'Am Abend ist er zu Hause bei seiner Familie.'] }, [
      { q: 'Mehmet ne zamandan beri Köln’de?', opts: ['20 yıldır', '2 yıldır', '20 yıl sonra gelecek'], a: 0 },
      { q: 'Mehmet işe nasıl gidiyor?', opts: ['Otobüsle', 'Arabayla', 'Yürüyerek'], a: 0 },
      { q: 'İşten sonra nereye gidiyor?', opts: ['Doktora', 'Eve', 'Bankaya'], a: 0 },
    ]),
    typeIn('Boşluğa seit veya vor yaz.', ['seit'], { de: 'Ich lerne ___ einem Jahr Deutsch.', tr: 'Bir yıldır Almanca öğreniyorum.' }),
  ),
  review: ex(
    tf('Ich gehe zum Arzt.', true, { tr: 'Doktora gidiyorum.' }),
    gap('Am Abend bin ich zu ___.', ['Hause', 'Haus', 'Häuser'], 0, 'Akşam evdeyim.'),
  ),
  test: ex(
    fix('Ich gehe zu Hause.', ['Ich gehe nach Hause.', 'Ich gehe in Hause.', 'Ich gehe bei Hause.'], 0),
    gap('Ich bin ___ fünf Jahren nach Köln gekommen.', ['vor', 'seit', 'in'], 0, 'Beş yıl önce Köln’e geldim.'),
    meaning('Ich fahre mit dem Fahrrad zur Arbeit.', ['İşe bisikletle gidiyorum.', 'Bisikletim işte.', 'İşten sonra bisiklete biniyorum.'], 0),
    translate('Ne zamandan beri Almanca öğreniyorsun?', ['Seit wann lernst du Deutsch?', 'Vor wann lernst du Deutsch?', 'Wann lernst du seit Deutsch?'], 0),
    pick('Şehir ve ülkelere giderken hangi edat kullanılır?', ['nach', 'zu', 'bei'], 0),
    typeIn('Kelimeyi yaz: “yön”', ['Richtung'], { de: 'In welche ___ fährt der Bus?', tr: 'Otobüs hangi yöne gidiyor?' }),
  ),
  summary: [
    'Nereye? Şehir / ülke → `nach` · kişi / dükkân / daire → `zu` (`zum`, `zur`) · binanın içine → `in` (`ins Kino`)',
    '`nach Hause` = eve · `zu Hause` = evde · `bei` = … -de, yanında · `mit` = … ile',
    '`seit` = … -den beri (devam ediyor) · `vor` = … önce (bitti) · `warten auf` (`für` değil!)',
  ],
});

export const B1P_CH5: ChapterDef = {
  id: 'b1p-5',
  title: 'Hata analizi',
  description: 'Türkçe konuşanların sık yaptığı hatalar: artikel, kelime sırası, edatlar.',
  topics: [{ id: 'b1p-5-1', title: 'Hatalar', lessons: [fehlerArtikel, fehlerWortstellung, fehlerPraep] }],
};
