// B2 – Bölüm 2: Resmî dil (Nominalstil, Nomen-Verb-Verbindungen, Präpositionen mit Genitiv, Passiv-Ersatz, Partizipien)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const nominalstil = lesson({
  id: 'b2-nominalstil',
  title: 'İsim ağırlıklı üslup',
  goal: 'Resmî yazılardaki isim ağırlıklı yapıları anlamayı öğreneceksin: `nach Erhalt der Rechnung` = faturayı aldıktan sonra.',
  intro: [
    'Resmî mektuplarda fiil yerine çoğu zaman **isim** kullanılır. Cümleler kısa ama yoğun olur.',
    'Örnek: `nach Erhalt der Rechnung` = faturayı **aldıktan sonra**. Bu derste bu yapıları “normal” cümlelere çevirmeyi öğreneceksin.',
  ],
  words: [
    noun('erhalt', 'der', 'Erhalt', 'alma, teslim alma', { pl: '-', ok: 'erhalt' }),
    noun('zahlung', 'die', 'Zahlung', 'ödeme', { pl: 'Zahlungen', ok: 'tsaalung' }),
    noun('pruefung', 'die', 'Prüfung', 'inceleme, kontrol; sınav', { pl: 'Prüfungen', ok: 'prüüfung' }),
    noun('kuendigung', 'die', 'Kündigung', 'fesih, iptal; işten çıkarma', { pl: 'Kündigungen', ok: 'kündigung' }),
    noun('betrag', 'der', 'Betrag', 'tutar (para)', { pl: 'Beträge', ok: 'betraak' }),
    adj('faellig', 'fällig', 'ödeme günü gelmiş, ödenmesi gereken', { ok: 'felih' }),
  ],
  known: ['prüfen', 'geprüft', 'erfolgen', 'schriftlich', 'benötigen', 'monatliche', 'beträgt', 'Teilnahme', 'teilnehmen', 'Nummer'],
  reuse: ['rechnung', 'antrag', 'anmeldung', 'ankunft', 'fahrkarte', 'kuendigen'],
  skills: [{ id: 'nominalstil', title: 'İsim ağırlıklı üslup: nach Erhalt, bei Ankunft', type: 'reading' }],
  explain: [
    {
      title: 'Fiilden isim: -ung',
      text: ['Birçok fiilden **-ung** ile isim yapılır. Bu isimler hep **die** ile kullanılır (B1+’daki kuralı hatırla).'],
      table: {
        head: ['fiil', 'isim'],
        rows: [
          ['zahlen', 'die Zahlung'],
          ['prüfen', 'die Prüfung'],
          ['kündigen', 'die Kündigung'],
          ['anmelden', 'die Anmeldung'],
        ],
        deCols: [0, 1],
      },
      tip: 'Türkçede de fiilden isim yaparız: öde**me**, kontrol et**me**, kayıt ol**ma**.',
    },
    {
      title: 'Başka isimler',
      table: {
        head: ['fiil', 'isim'],
        rows: [
          ['erhalten', 'der Erhalt'],
          ['ankommen', 'die Ankunft'],
          ['teilnehmen', 'die Teilnahme'],
        ],
        deCols: [0, 1],
      },
      tip: 'Bunlar -ung ile bitmez ama aynı işi yapar: fiilin yerine isim kullanılır.',
    },
    {
      title: 'Resmî cümle → normal cümle',
      pairs: [
        { tr: 'faturayı aldıktan sonra (resmî)', de: '{nach Erhalt} der Rechnung' },
        { tr: 'faturayı aldıktan sonra (normal)', de: '{nachdem} Sie die Rechnung {erhalten haben}' },
      ],
      examples: [
        { de: 'Bitte zahlen Sie den Betrag nach Erhalt der Rechnung.', tr: 'Lütfen tutarı faturayı aldıktan sonra ödeyin.' },
        { de: 'Bei Ankunft rufen Sie bitte diese Nummer an.', tr: 'Vardığınızda lütfen bu numarayı arayın.' },
        { de: 'Vor der Abfahrt bitte die Fahrkarte kaufen.', tr: 'Kalkıştan önce lütfen bileti alın.' },
      ],
      tip: '`nach` + isim = … -dıktan sonra · `bei` + isim = … -ınca · `vor` + isim = … -meden önce',
    },
    {
      title: 'Mektuplarda sık geçenler',
      examples: [
        { de: 'Ihr Antrag ist in Prüfung.', tr: 'Başvurunuz inceleniyor.' },
        { de: 'Die Kündigung muss schriftlich erfolgen.', tr: 'Fesih yazılı olarak yapılmalıdır.' },
        { de: 'Der Betrag wird von Ihrem Konto abgebucht.', tr: 'Tutar hesabınızdan çekilir.' },
        { de: 'Für die Anmeldung benötigen Sie Ihren Ausweis.', tr: 'Kayıt için kimliğinize ihtiyacınız var.' },
      ],
      tip: '`fällig` = ödeme günü gelmiş: `Die Miete ist am 1. fällig.` = Kiranın ödeme günü ayın 1’i.',
    },
  ],
  practice: ex(
    gap('Bitte zahlen Sie den Betrag nach ___ der Rechnung.', ['Erhalt', 'erhalten', 'Zahlung'], 0, 'Lütfen tutarı faturayı aldıktan sonra ödeyin.'),
    gap('Ihr Antrag ist in ___.', ['Prüfung', 'prüfen', 'Kündigung'], 0, 'Başvurunuz inceleniyor.'),
    gap('Die ___ muss schriftlich erfolgen.', ['Kündigung', 'kündigen', 'Betrag'], 0, 'Fesih yazılı olarak yapılmalıdır.'),
    gap('Die Miete ist am 1. ___.', ['fällig', 'bezahlt', 'Zahlung'], 0, 'Kiranın ödeme günü ayın 1’i.'),
    gap('Der ___ wird von Ihrem Konto abgebucht.', ['Betrag', 'Prüfung', 'Erhalt'], 0, 'Tutar hesabınızdan çekilir.'),
    gap('___ Ankunft rufen Sie bitte diese Nummer an.', ['Bei', 'Vor', 'Seit'], 0, 'Vardığınızda lütfen bu numarayı arayın.'),
    meaning('nach Erhalt der Rechnung', ['faturayı aldıktan sonra', 'faturayı almadan önce', 'fatura yerine'], 0),
    meaning('Vor der Abfahrt bitte die Fahrkarte kaufen.', ['Kalkıştan önce lütfen bileti alın.', 'Kalkıştan sonra bileti alın.', 'Bilet almadan binin.'], 0),
    meaning('Die Zahlung ist bis zum 15. Mai fällig.', ['Ödeme en geç 15 Mayıs’ta yapılmalı.', 'Ödeme 15 Mayıs’ta yapıldı.', '15 Mayıs’tan sonra ödeme yok.'], 0),
    pick('`zahlen` fiilinden isim:', ['die Zahlung', 'der Zahlung', 'das Zahlung'], 0, { why: '-ung ile biten isimler hep `die`.' }),
    pick('`bei Ankunft` ne demek?', ['vardığınızda', 'varmadan önce', 'vardıktan bir gün sonra'], 0, { lang: 'tr' }),
    compare(['Für die Anmeldung benötigen Sie Ihren Ausweis.', 'Für den Anmeldung benötigen Sie Ihren Ausweis.'], 0, { why: '`die Anmeldung` (-ung → die) → `für die Anmeldung`.' }),
    translate('ödeme', ['die Zahlung', 'die Prüfung', 'die Kündigung'], 0),
    match('Eşleştir: fiil – isim', [
      ['prüfen', { de: 'die Prüfung' }],
      ['kündigen', { de: 'die Kündigung' }],
      ['erhalten', { de: 'der Erhalt' }],
      ['ankommen', { de: 'die Ankunft' }],
    ]),
    order('Bitte zahlen Sie nach Erhalt der Rechnung.', 'Lütfen faturayı aldıktan sonra ödeyin.'),
    err('Der Kündigung muss schriftlich erfolgen.', 0, 'Die', 'Fesih yazılı olarak yapılmalıdır.', '-ung ile biten isimler: `die Kündigung`.'),
    read({ title: 'Elektrik şirketinden mektup', text: [
      'Sehr geehrter Herr Demir,',
      'vielen Dank für Ihre Anmeldung.',
      'Der monatliche Betrag beträgt 65 Euro.',
      'Die erste Zahlung ist am 1. Juni fällig.',
      'Der Betrag wird von Ihrem Konto abgebucht.',
      'Eine Kündigung ist mit einer Frist von vier Wochen möglich.',
      'Mit freundlichen Grüßen',
      'Klaus Becker',
    ] }, [
      { q: 'Aylık tutar ne kadar?', opts: ['65 avro', '56 avro', '4 avro'], a: 0 },
      { q: 'İlk ödeme ne zaman?', opts: ['1 Haziran’da', '1 Mayıs’ta', 'Dört hafta sonra'], a: 0 },
      { q: 'Para nasıl ödeniyor?', opts: ['Hesaptan otomatik çekiliyor', 'Nakit ödeniyor', 'Postayla gönderiliyor'], a: 0 },
      { q: 'Sözleşme nasıl iptal edilebilir?', opts: ['Dört hafta önceden haber vererek', 'Hiç iptal edilemez', 'Hemen, süre olmadan'], a: 0 },
    ]),
    typeIn('İsmi yaz: “ödeme”', ['Zahlung'], { de: 'Die ___ ist am 1. Juni fällig.', tr: 'Ödeme 1 Haziran’da yapılmalı.' }),
  ),
  review: ex(
    tf('Ihr Antrag ist in Prüfung.', true, { tr: 'Başvurunuz inceleniyor.' }),
    gap('Bitte zahlen Sie ___ Erhalt der Rechnung.', ['nach', 'seit', 'bis'], 0, 'Lütfen faturayı aldıktan sonra ödeyin.'),
  ),
  test: ex(
    gap('Die Miete ist am 3. des Monats ___.', ['fällig', 'erhalten', 'geprüft'], 0, 'Kiranın ödeme günü ayın 3’ü.'),
    meaning('Der Betrag wird von Ihrem Konto abgebucht.', ['Tutar hesabınızdan çekilir.', 'Tutar hesabınıza yatırılır.', 'Tutarı nakit ödersiniz.'], 0),
    translate('kalkıştan önce', ['vor der Abfahrt', 'nach der Abfahrt', 'bei der Ankunft'], 0),
    pick('-ung ile biten isimlerin artikeli:', ['die', 'der', 'das'], 0),
    compare(['Die Zahlung ist fällig.', 'Das Zahlung ist fällig.'], 0),
    typeIn('İsmi yaz: “fesih”', ['Kündigung'], { de: 'Die ___ muss schriftlich erfolgen.', tr: 'Fesih yazılı olarak yapılmalıdır.' }),
  ),
  summary: [
    'Resmî yazılarda fiil yerine isim: `zahlen` → `die Zahlung`, `prüfen` → `die Prüfung` (-ung → hep `die`)',
    '`nach Erhalt` = aldıktan sonra · `bei Ankunft` = varınca · `vor der Abfahrt` = kalkıştan önce',
    '`der Betrag` = tutar · `fällig` = ödeme günü gelmiş · `die Kündigung` = fesih',
  ],
});

// ---------------------------------------------------------------------------
const nomenVerb = lesson({
  id: 'b2-nomen-verb',
  title: 'Kalıp ifadeler: einen Antrag stellen',
  goal: 'Resmî yazılarda sık geçen isim + fiil kalıplarını öğreneceksin: `einen Antrag stellen` = başvuru yapmak, `eine Entscheidung treffen` = karar vermek.',
  intro: [
    'Türkçede de “karar **vermek**”, “başvuru **yapmak**” deriz: İsim ve fiil birlikte tek bir anlam taşır.',
    'Almancada da böyle kalıplar çoktur. Fiil tek başına bir şey söylemez; kalıbı **bütün olarak** öğrenmek gerekir.',
  ],
  words: [
    phrase('einen-antrag-stellen', 'einen Antrag stellen', 'başvuru yapmak', { ok: 'aynın antraak ştelın', forms: ['stellt', 'gestellt'] }),
    phrase('eine-entscheidung-treffen', 'eine Entscheidung treffen', 'karar vermek', { ok: 'ayne entşaydung trefın', forms: ['trifft', 'getroffen'] }),
    phrase('zur-verfuegung-stehen', 'zur Verfügung stehen', 'hazır olmak, kullanılabilir olmak', { ok: 'tsuur ferfüügung ştee-ın', forms: ['steht'] }),
    phrase('in-anspruch-nehmen', 'in Anspruch nehmen', '(bir hizmetten) yararlanmak', { ok: 'in anşpruh neemın' }),
    phrase('ruecksicht-nehmen', 'Rücksicht nehmen auf', '… -i düşünmek, … -e saygı göstermek', { ok: 'rükziht neemın auf' }),
    phrase('in-kraft-treten', 'in Kraft treten', 'yürürlüğe girmek', { ok: 'in kraft treetın', forms: ['tritt'] }),
  ],
  known: ['Raum', 'Beratung', 'kostenlose', 'Gesetz', 'Kinderbetreuung', 'Deutschkurs'],
  reuse: ['antrag', 'entscheidung', 'jobcenter', 'behoerde'],
  skills: [{ id: 'nomen-verb', title: 'İsim + fiil kalıpları', type: 'vocab' }],
  explain: [
    {
      title: 'İsim + fiil = tek anlam',
      pairs: [
        { tr: 'karar vermek', de: 'eine {Entscheidung} {treffen}' },
        { tr: 'başvuru yapmak', de: 'einen {Antrag} {stellen}' },
      ],
      text: ['`treffen` tek başına “buluşmak” demektir. Ama `eine Entscheidung treffen` = karar vermek. Bu yüzden kalıbı bütün olarak öğren.'],
      tip: 'Türkçede de böyle: karar **vermek**, başvuru **yapmak**, yardım **etmek**.',
    },
    {
      title: 'Resmî dairelerde',
      examples: [
        { de: 'Sie können den Antrag auch im Internet stellen.', tr: 'Başvuruyu internetten de yapabilirsiniz.' },
        { de: 'Ich habe beim Jobcenter einen Antrag gestellt.', tr: 'Jobcenter’a başvuru yaptım.' },
        { de: 'Die Behörde trifft die Entscheidung in vier Wochen.', tr: 'Daire kararı dört hafta içinde verecek.' },
      ],
      tip: '`Ich stelle einen Antrag.` · Perfekt: `Ich habe einen Antrag gestellt.`',
    },
    {
      title: 'Hizmetler ve kurallar',
      examples: [
        { de: 'Der Raum steht Ihnen ab 9 Uhr zur Verfügung.', tr: 'Oda saat 9’dan itibaren kullanımınıza hazır.' },
        { de: 'Sie können eine kostenlose Beratung in Anspruch nehmen.', tr: 'Ücretsiz bir danışmanlıktan yararlanabilirsiniz.' },
        { de: 'Das neue Gesetz tritt am 1. Januar in Kraft.', tr: 'Yeni kanun 1 Ocak’ta yürürlüğe giriyor.' },
        { de: 'Bitte nehmen Sie Rücksicht auf Ihre Nachbarn.', tr: 'Lütfen komşularınızı düşünün.' },
      ],
      tip: 'Apartman kurallarında sık görürsün: `Bitte nehmen Sie Rücksicht auf …` = Lütfen … rahatsız etmeyin.',
    },
    {
      title: 'Fiil 2. yerde, isim sonda',
      text: ['Kalıp bir **bütün**dür ama cümlede ayrılabilir: Fiil 2. yere gider, isim sonda kalır.'],
      pairs: [
        { tr: 'Lütfen komşularınızı düşünün.', de: 'Bitte {nehmen} Sie {Rücksicht} auf Ihre Nachbarn.' },
        { tr: 'Kanun 1 Ocak’ta yürürlüğe giriyor.', de: 'Das Gesetz {tritt} am 1. Januar {in Kraft}.' },
      ],
      tip: 'Tıpkı ayrılan fiiller gibi: `Ich rufe dich an.` → `Das Gesetz tritt … in Kraft.`',
    },
  ],
  practice: ex(
    gap('Ich habe beim Jobcenter einen Antrag ___.', ['gestellt', 'getroffen', 'genommen'], 0, 'Jobcenter’a başvuru yaptım.'),
    gap('Wir müssen eine Entscheidung ___.', ['treffen', 'stellen', 'nehmen'], 0, 'Bir karar vermemiz gerekiyor.'),
    gap('Der Raum steht Ihnen ab 9 Uhr zur ___.', ['Verfügung', 'Rücksicht', 'Entscheidung'], 0, 'Oda saat 9’dan itibaren kullanımınıza hazır.'),
    gap('Bitte nehmen Sie ___ auf Ihre Nachbarn.', ['Rücksicht', 'Anspruch', 'Kraft'], 0, 'Lütfen komşularınızı düşünün.'),
    gap('Das neue Gesetz tritt am 1. Januar in ___.', ['Kraft', 'Anspruch', 'Verfügung'], 0, 'Yeni kanun 1 Ocak’ta yürürlüğe giriyor.'),
    meaning('Sie können eine kostenlose Beratung in Anspruch nehmen.', ['Ücretsiz bir danışmanlıktan yararlanabilirsiniz.', 'Danışmanlık için para ödemelisiniz.', 'Danışmanlık artık yok.'], 0),
    meaning('Die Behörde trifft die Entscheidung in vier Wochen.', ['Daire kararı dört hafta içinde verecek.', 'Daire dört hafta önce karar verdi.', 'Daireyle dört hafta sonra buluşuyoruz.'], 0),
    meaning('eine Entscheidung treffen', ['karar vermek', 'biriyle buluşmak', 'başvuru yapmak'], 0),
    pick('“Başvuru yapmak” Almancada:', ['einen Antrag stellen', 'einen Antrag treffen', 'einen Antrag nehmen'], 0),
    pick('`in Kraft treten` ne demek?', ['yürürlüğe girmek', 'güç kazanmak', 'içeri girmek'], 0, { lang: 'tr' }),
    situation('Komşuna bir not yazıyorsun: Geceleri diğer komşuları düşünmesini rica ediyorsun.', ['Bitte nehmen Sie in der Nacht Rücksicht auf die Nachbarn.', 'Bitte treffen Sie in der Nacht Rücksicht auf die Nachbarn.', 'Bitte stellen Sie in der Nacht Rücksicht auf die Nachbarn.'], 0),
    compare(['Ich habe einen Antrag gestellt.', 'Ich habe einen Antrag getroffen.'], 0, { why: 'Kalıp: `einen Antrag stellen` → `gestellt`.' }),
    translate('Bir karar verdim.', ['Ich habe eine Entscheidung getroffen.', 'Ich habe eine Entscheidung gestellt.', 'Ich habe eine Entscheidung genommen.'], 0),
    match('Eşleştir.', [
      ['einen Antrag stellen', 'başvuru yapmak'],
      ['eine Entscheidung treffen', 'karar vermek'],
      ['in Anspruch nehmen', 'yararlanmak'],
      ['in Kraft treten', 'yürürlüğe girmek'],
    ]),
    order('Das Gesetz tritt am 1. Januar in Kraft.', 'Kanun 1 Ocak’ta yürürlüğe giriyor.'),
    err('Wir müssen heute eine Entscheidung stellen.', 5, 'treffen', 'Bugün bir karar vermemiz gerekiyor.', 'Kalıp: `eine Entscheidung treffen`.'),
    read({ title: 'Jobcenter’dan mektup', text: [
      'Sehr geehrte Frau Aydın,',
      'Sie haben am 3. März einen Antrag auf einen Deutschkurs gestellt.',
      'Wir haben Ihren Antrag geprüft und eine Entscheidung getroffen: Sie bekommen den Kurs.',
      'Der Kurs beginnt am 2. Mai.',
      'Während des Kurses steht Ihnen eine Kinderbetreuung zur Verfügung.',
      'Sie können außerdem eine kostenlose Beratung in Anspruch nehmen.',
      'Mit freundlichen Grüßen',
      'Ihr Jobcenter',
    ] }, [
      { q: 'Bayan Aydın ne zaman başvuru yaptı?', opts: ['3 Mart’ta', '2 Mayıs’ta', 'Dün'], a: 0 },
      { q: 'Daire nasıl bir karar verdi?', opts: ['Kursa katılabilecek', 'Kursa katılamayacak', 'Henüz karar vermedi'], a: 0 },
      { q: 'Kurs sırasında ne var?', opts: ['Çocuk bakımı', 'Ücretsiz yemek', 'Ücretsiz otobüs'], a: 0 },
      { q: 'Bayan Aydın başka neden yararlanabilir?', opts: ['Ücretsiz danışmanlıktan', 'Ücretsiz tatilden', 'Yeni bir daireden'], a: 0 },
    ]),
    typeIn('Fiili yaz.', ['treffen'], { de: 'Wir müssen bald eine Entscheidung ___.', tr: 'Yakında bir karar vermemiz gerekiyor.' }),
  ),
  review: ex(
    tf('Ich habe einen Antrag gestellt.', true, { tr: 'Başvuru yaptım.' }),
    gap('Bitte nehmen Sie ___ auf die Nachbarn.', ['Rücksicht', 'Kraft', 'Verfügung'], 0, 'Lütfen komşuları düşünün.'),
  ),
  test: ex(
    gap('Die Regel tritt im Mai in ___.', ['Kraft', 'Rücksicht', 'Anspruch'], 0, 'Kural mayısta yürürlüğe giriyor.'),
    meaning('Der Raum steht Ihnen zur Verfügung.', ['Oda kullanımınıza hazır.', 'Oda kapalı.', 'Odayı temizlemelisiniz.'], 0),
    translate('başvuru yapmak', ['einen Antrag stellen', 'eine Entscheidung treffen', 'Rücksicht nehmen'], 0),
    pick('`Rücksicht nehmen auf` ne demek?', ['… -i düşünmek, saygı göstermek', '… -den yararlanmak', '… hakkında karar vermek'], 0, { lang: 'tr' }),
    compare(['Sie trifft eine Entscheidung.', 'Sie stellt eine Entscheidung.'], 0),
    typeIn('Fiilin geçmiş hâlini yaz.', ['gestellt'], { de: 'Ich habe einen Antrag ___.', tr: 'Başvuru yaptım.' }),
  ),
  summary: [
    'İsim + fiil = tek anlam: `einen Antrag stellen` = başvuru yapmak · `eine Entscheidung treffen` = karar vermek',
    '`zur Verfügung stehen` = hazır olmak · `in Anspruch nehmen` = yararlanmak · `in Kraft treten` = yürürlüğe girmek',
    '`Rücksicht nehmen auf` = … -i düşünmek · Fiil 2. yerde, isim sonda: `Das Gesetz tritt … in Kraft.`',
  ],
});

// ---------------------------------------------------------------------------
const praepGenitiv = lesson({
  id: 'b2-praep-genitiv',
  title: 'aufgrund, außerhalb, statt',
  goal: 'Resmî yazılarda sık geçen edatları öğreneceksin: `aufgrund des Streiks` = grev nedeniyle, `außerhalb der Öffnungszeiten` = çalışma saatleri dışında.',
  intro: [
    'B1+’da Genitiv’i ve `wegen`, `während`, `trotz` edatlarını öğrendin.',
    'Resmî yazılarda Genitiv ile kullanılan başka edatlar da vardır. Bu derste en sık görülenleri öğreneceksin.',
  ],
  words: [
    other('aufgrund', 'aufgrund', '… nedeniyle, … yüzünden', { ok: 'aufgrunt' }),
    other('ausserhalb', 'außerhalb', '… dışında', { ok: 'ausırhalp' }),
    other('bezueglich', 'bezüglich', '… ile ilgili (resmî)', { ok: 'betsüüklih' }),
    other('mithilfe', 'mithilfe', '… yardımıyla', { ok: 'mithilfe' }),
    other('gemaess', 'gemäß', '… -e göre, … uyarınca', { ok: 'gemees' }),
  ],
  known: [
    'Streiks', 'Briefes', 'Ihres', 'Ausweises', 'Wörterbuchs', 'Wörterbuch', 'erreichen', 'per', 'Termins', 'Bürgerinnen', 'Bürger',
    'Bauarbeiten', 'telefonisch', 'dieser', 'Zeiten', 'Verständnis', 'Busse',
  ],
  reuse: ['innerhalb-von', 'wegen', 'streik', 'mietvertrag'],
  skills: [{ id: 'praep-genitiv-b2', title: 'aufgrund, außerhalb, bezüglich, gemäß', type: 'grammar' }],
  explain: [
    {
      title: 'Genitiv ile edatlar',
      table: {
        head: ['edat', 'Türkçe', 'örnek'],
        rows: [
          ['aufgrund', '… nedeniyle', 'aufgrund des Streiks'],
          ['außerhalb', '… dışında', 'außerhalb der Stadt'],
          ['innerhalb', '… içinde', 'innerhalb eines Monats'],
          ['statt', '… yerine', 'statt eines Briefes'],
          ['bezüglich', '… ile ilgili', 'bezüglich Ihres Antrags'],
        ],
        deCols: [0, 2],
      },
      tip: 'Hepsi Genitiv ister: `des`, `der`, `eines`, `einer` … (B1+’daki gibi).',
    },
    {
      title: '`aufgrund` = `wegen` (resmî)',
      pairs: [
        { tr: 'grev yüzünden (konuşurken)', de: '{wegen} dem Streik' },
        { tr: 'grev nedeniyle (yazıda)', de: '{aufgrund} des Streiks' },
      ],
      examples: [
        { de: 'Aufgrund des Streiks fahren heute keine Busse.', tr: 'Grev nedeniyle bugün otobüs çalışmıyor.' },
        { de: 'Aufgrund einer Krankheit kann ich nicht kommen.', tr: 'Bir hastalık nedeniyle gelemiyorum.' },
      ],
    },
    {
      title: '`außerhalb` ve `innerhalb`',
      examples: [
        { de: 'Außerhalb der Öffnungszeiten erreichen Sie uns per E-Mail.', tr: 'Çalışma saatleri dışında bize e-postayla ulaşabilirsiniz.' },
        { de: 'Wir wohnen außerhalb der Stadt.', tr: 'Şehir dışında oturuyoruz.' },
        { de: 'Bitte antworten Sie innerhalb von zwei Wochen.', tr: 'Lütfen iki hafta içinde cevap verin.' },
      ],
      tip: '`außerhalb` ↔ `innerhalb`: dışında ↔ içinde.',
    },
    {
      title: 'Mektuplarda: `bezüglich`, `gemäß`, `mithilfe`',
      examples: [
        { de: 'Bezüglich Ihres Antrags brauchen wir noch eine Kopie Ihres Ausweises.', tr: 'Başvurunuzla ilgili olarak kimliğinizin bir fotokopisine daha ihtiyacımız var.' },
        { de: 'Gemäß dem Mietvertrag ist die Miete am 3. fällig.', tr: 'Kira sözleşmesine göre kiranın ödeme günü ayın 3’ü.' },
        { de: 'Mithilfe eines Wörterbuchs verstehe ich den Brief.', tr: 'Bir sözlük yardımıyla mektubu anlıyorum.' },
      ],
      tip: '`gemäß` Dativ ile kullanılır: `gemäß dem Mietvertrag`. Diğerleri Genitiv ister.',
    },
    {
      title: '`statt` = … yerine',
      examples: [{ de: 'Statt eines Briefes können Sie auch eine E-Mail schreiben.', tr: 'Mektup yerine e-posta da yazabilirsiniz.' }],
      tip: 'Hatırla: `statt … zu` + fiil (1. bölüm). Burada `statt` + isim (Genitiv).',
    },
  ],
  practice: ex(
    gap('___ des Streiks fahren heute keine Busse.', ['Aufgrund', 'Außerhalb', 'Gemäß'], 0, 'Grev nedeniyle bugün otobüs çalışmıyor.'),
    gap('Wir wohnen ___ der Stadt.', ['außerhalb', 'aufgrund', 'bezüglich'], 0, 'Şehir dışında oturuyoruz.'),
    gap('___ Ihres Antrags brauchen wir noch eine Kopie.', ['Bezüglich', 'Außerhalb', 'Statt'], 0, 'Başvurunuzla ilgili olarak bir fotokopiye daha ihtiyacımız var.'),
    gap('Aufgrund ___ Krankheit kann ich nicht kommen.', ['einer', 'eine', 'einem'], 0, 'Bir hastalık nedeniyle gelemiyorum.'),
    gap('Gemäß ___ Mietvertrag ist die Miete am 3. fällig.', ['dem', 'des', 'den'], 0, 'Kira sözleşmesine göre kiranın ödeme günü ayın 3’ü.'),
    meaning('Außerhalb der Öffnungszeiten erreichen Sie uns per E-Mail.', ['Çalışma saatleri dışında bize e-postayla ulaşabilirsiniz.', 'Çalışma saatlerinde bize sadece telefonla ulaşabilirsiniz.', 'Çalışma saatleri dışında bize ulaşamazsınız.'], 0),
    meaning('Mithilfe eines Wörterbuchs verstehe ich den Brief.', ['Bir sözlük yardımıyla mektubu anlıyorum.', 'Sözlük olmadan mektubu anlıyorum.', 'Mektup yerine sözlük okuyorum.'], 0),
    meaning('Statt eines Briefes können Sie auch eine E-Mail schreiben.', ['Mektup yerine e-posta da yazabilirsiniz.', 'Mektupla birlikte e-posta da yazmalısınız.', 'E-posta yazamazsınız.'], 0),
    pick('`aufgrund` hangi kelimeye benzer?', ['wegen', 'trotz', 'während'], 0, { why: '`aufgrund` = `wegen` (… nedeniyle), resmî yazıda.' }),
    pick('`außerhalb` ne demek?', ['… dışında', '… içinde', '… yerine'], 0, { lang: 'tr' }),
    compare(['Aufgrund des Wetters bleiben wir zu Hause.', 'Aufgrund das Wetter bleiben wir zu Hause.'], 0, { why: '`aufgrund` + Genitiv: `des Wetters`.' }),
    situation('Bir mektupta hastalığın nedeniyle randevuya gelemeyeceğini yazıyorsun.', ['Aufgrund einer Krankheit kann ich leider nicht zum Termin kommen.', 'Außerhalb einer Krankheit kann ich leider nicht zum Termin kommen.', 'Aufgrund eine Krankheit kann ich leider nicht zum Termin kommen.'], 0),
    translate('şehir dışında', ['außerhalb der Stadt', 'innerhalb der Stadt', 'aufgrund der Stadt'], 0),
    match('Eşleştir.', [
      ['aufgrund', '… nedeniyle'],
      ['außerhalb', '… dışında'],
      ['bezüglich', '… ile ilgili'],
      ['mithilfe', '… yardımıyla'],
    ]),
    order('Aufgrund des Streiks fahren heute keine Busse.', 'Grev nedeniyle bugün otobüs çalışmıyor.'),
    err('Außerhalb Ihres Antrags brauchen wir noch eine Kopie.', 0, 'Bezüglich', 'Başvurunuzla ilgili olarak bir fotokopiye daha ihtiyacımız var.', '“… ile ilgili” = `bezüglich`.'),
    read({ title: 'Belediyeden duyuru', text: [
      'Liebe Bürgerinnen und Bürger,',
      'aufgrund von Bauarbeiten ist das Bürgeramt vom 3. bis 7. Juni geschlossen.',
      'Statt eines Termins im Bürgeramt können Sie viele Anträge auch im Internet stellen.',
      'Bezüglich Ihrer Fragen erreichen Sie uns telefonisch von 8 bis 12 Uhr.',
      'Außerhalb dieser Zeiten schreiben Sie uns bitte eine E-Mail.',
      'Vielen Dank für Ihr Verständnis.',
    ] }, [
      { q: 'Bürgeramt neden kapalı?', opts: ['İnşaat çalışmaları nedeniyle', 'Grev nedeniyle', 'Tatil nedeniyle'], a: 0 },
      { q: 'Bürgeramt ne zaman kapalı?', opts: ['3–7 Haziran arası', '3–7 Mayıs arası', 'Sadece 3 Haziran’da'], a: 0 },
      { q: 'Randevu yerine ne yapabilirsin?', opts: ['Başvuruları internetten yapabilirsin', 'Mektup yazmalısın', 'Hiçbir şey yapamazsın'], a: 0 },
      { q: 'Saat 14’te bir sorunun varsa ne yapmalısın?', opts: ['E-posta yazmalısın', 'Telefon etmelisin', 'Bürgeramt’a gitmelisin'], a: 0 },
    ]),
    typeIn('Edatı yaz: “… dışında”', ['außerhalb'], { de: 'Wir wohnen ___ der Stadt.', tr: 'Şehir dışında oturuyoruz.' }),
  ),
  review: ex(
    tf('Aufgrund des Streiks fahren heute keine Busse.', true, { tr: 'Grev nedeniyle bugün otobüs çalışmıyor.' }),
    gap('___ der Öffnungszeiten erreichen Sie uns per E-Mail.', ['Außerhalb', 'Aufgrund', 'Mithilfe'], 0, 'Çalışma saatleri dışında bize e-postayla ulaşabilirsiniz.'),
  ),
  test: ex(
    gap('Aufgrund ___ Streiks kommt der Zug nicht.', ['des', 'der', 'dem'], 0, 'Grev nedeniyle tren gelmiyor.'),
    meaning('Bezüglich Ihres Antrags brauchen wir noch eine Kopie Ihres Ausweises.', ['Başvurunuzla ilgili olarak kimliğinizin bir fotokopisine daha ihtiyacımız var.', 'Başvurunuz yerine kimliğinizi istiyoruz.', 'Başvurunuz kabul edildi.'], 0),
    translate('… yardımıyla', ['mithilfe', 'außerhalb', 'gemäß'], 0),
    pick('`gemäß` hangi hâl ile kullanılır?', ['Dativ', 'Genitiv', 'Akkusativ'], 0, { lang: 'tr' }),
    compare(['Wir wohnen außerhalb der Stadt.', 'Wir wohnen außerhalb die Stadt.'], 0),
    typeIn('Edatı yaz: “… nedeniyle”', ['Aufgrund', 'aufgrund'], { de: '___ einer Krankheit kann ich nicht kommen.', tr: 'Bir hastalık nedeniyle gelemiyorum.' }),
  ),
  summary: [
    '`aufgrund` = … nedeniyle (= `wegen`, resmî) · `außerhalb` / `innerhalb` = … dışında / … içinde',
    '`bezüglich` = … ile ilgili · `statt` = … yerine · `mithilfe` = … yardımıyla (hepsi Genitiv)',
    '`gemäß` = … -e göre (Dativ): `gemäß dem Mietvertrag`',
  ],
});

// ---------------------------------------------------------------------------
const passivErsatz = lesson({
  id: 'b2-passiv-ersatz',
  title: 'ist zu tun, lässt sich, -bar',
  goal: 'Resmî yazılardaki “yapılmalı” ve “yapılabilir” yapılarını anlamayı öğreneceksin: `Das Formular ist bis Freitag einzureichen.` = Form cumaya kadar verilmeli.',
  intro: [
    'Resmî mektuplarda kimin yapacağı çoğu zaman söylenmez: “Form doldurul**malı**.” “Bu sorun çözül**ebilir**.”',
    'Almancada bunun için B1’deki Passiv’in yanında kısa yapılar da kullanılır: `ist … zu`, `lässt sich`, `-bar`.',
  ],
  words: [
    phrase('ist-zu', 'ist … zu …', '-malı, -meli (resmî)', { ok: 'ist … tsu' }),
    phrase('laesst-sich', 'lässt sich …', '-ebilir, -abilir', { ok: 'lest zih' }),
    adj('erreichbar', 'erreichbar', 'ulaşılabilir', { ok: 'erayhbaar' }),
    adj('verstaendlich', 'verständlich', 'anlaşılır', { ok: 'ferştentlih' }),
    adj('zahlbar', 'zahlbar', 'ödenebilir, ödenecek', { ok: 'tsaalbaar' }),
  ],
  known: ['auszufüllen', 'einzureichen', 'mitzubringen', 'lösen', 'lesbar', 'machbar', 'Folgendes', 'Folgende', 'Verlängerung', 'montags', 'freitags', 'schließen', 'Pass'],
  reuse: ['einreichen', 'beachten', 'ausfuellen', 'formular', 'aufenthaltstitel', 'gueltig'],
  skills: [{ id: 'passiv-ersatz', title: 'ist … zu, lässt sich, -bar', type: 'grammar' }],
  explain: [
    {
      title: '`ist … zu` + fiil = yapılmalı',
      pairs: [
        { tr: 'Form doldurulmalı. (Passiv)', de: 'Das Formular {muss} ausgefüllt {werden}.' },
        { tr: 'Form doldurulmalı. (kısa)', de: 'Das Formular {ist} aus{zu}füllen.' },
      ],
      text: ['`ist` + `zu` + fiil = **-malı, -meli**. Kim yapacak? Mektup sana yazılmışsa çoğu zaman **sen**!'],
      tip: 'Ayrılan fiillerde `zu` ortaya girer: `ausfüllen` → `auszufüllen`, `einreichen` → `einzureichen`.',
    },
    {
      title: 'Mektuplarda',
      examples: [
        { de: 'Das Formular ist bis Freitag einzureichen.', tr: 'Form cumaya kadar verilmeli.' },
        { de: 'Die Rechnung ist innerhalb von 14 Tagen zu bezahlen.', tr: 'Fatura 14 gün içinde ödenmeli.' },
        { de: 'Folgendes ist zu beachten:', tr: 'Şunlara dikkat edilmeli:' },
      ],
      tip: 'Bu cümleleri okuyunca kendine sor: **Ne yapmam gerekiyor? Ne zamana kadar?**',
    },
    {
      title: '`lässt sich` = yapılabilir',
      pairs: [{ tr: 'Sorun çözülebilir.', de: 'Das Problem {lässt sich} {lösen}.' }],
      examples: [
        { de: 'Der Termin lässt sich leider nicht verschieben.', tr: 'Randevu maalesef ertelenemiyor.' },
        { de: 'Das lässt sich leicht erklären.', tr: 'Bu kolayca açıklanabilir.' },
      ],
      tip: '`lassen` + `sich` + fiil = **-ebilir**. Olumsuz: `lässt sich nicht` = -emez.',
    },
    {
      title: '-bar = -ebilir',
      table: {
        head: ['fiil', '-bar', 'Türkçe'],
        rows: [
          ['erreichen', 'erreichbar', 'ulaşılabilir'],
          ['zahlen', 'zahlbar', 'ödenebilir'],
          ['lesen', 'lesbar', 'okunabilir'],
          ['machen', 'machbar', 'yapılabilir'],
        ],
        deCols: [0, 1],
      },
      examples: [
        { de: 'Wir sind telefonisch gut erreichbar.', tr: 'Bize telefonla kolayca ulaşabilirsiniz.' },
        { de: 'Die Miete ist monatlich im Voraus zahlbar.', tr: 'Kira her ay peşin ödenir.' },
      ],
      tip: 'Türkçedeki -**ebilir** gibi: oku**nabilir**, ulaşı**labilir**.',
    },
    {
      title: 'Durum: `ist geöffnet`, `ist erledigt`',
      pairs: [
        { tr: 'Mağaza açılıyor. (biri şimdi açıyor)', de: 'Das Geschäft {wird} geöffnet.' },
        { tr: 'Mağaza açık. (durum)', de: 'Das Geschäft {ist} geöffnet.' },
      ],
      examples: [
        { de: 'Ihr Antrag ist erledigt.', tr: 'Başvurunuz tamamlandı.' },
        { de: 'Das Büro ist heute geschlossen.', tr: 'Ofis bugün kapalı.' },
      ],
      tip: '`werden` + Partizip = bir şey **yapılıyor** (süreç). `sein` + Partizip = bir şey **yapılmış**, öyle duruyor (durum).',
    },
  ],
  practice: ex(
    gap('Das Formular ist bis Freitag ___.', ['einzureichen', 'einreichen', 'eingereicht'], 0, 'Form cumaya kadar verilmeli.'),
    gap('Die Rechnung ist innerhalb von 14 Tagen ___ bezahlen.', ['zu', 'um', 'ohne'], 0, 'Fatura 14 gün içinde ödenmeli.'),
    gap('Das Problem ___ sich lösen.', ['lässt', 'ist', 'wird'], 0, 'Sorun çözülebilir.'),
    gap('Wir sind telefonisch gut ___.', ['erreichbar', 'zahlbar', 'verständlich'], 0, 'Bize telefonla kolayca ulaşabilirsiniz.'),
    gap('Das Büro ___ heute geschlossen.', ['ist', 'wird', 'lässt'], 0, 'Ofis bugün kapalı.'),
    meaning('Der Termin lässt sich leider nicht verschieben.', ['Randevu maalesef ertelenemiyor.', 'Randevu ertelendi.', 'Randevuyu ertelemelisiniz.'], 0),
    meaning('Die Miete ist monatlich im Voraus zahlbar.', ['Kira her ay peşin ödenir.', 'Kira yılda bir ödenir.', 'Kira ödenmek zorunda değil.'], 0),
    meaning('Ihr Antrag ist erledigt.', ['Başvurunuz tamamlandı.', 'Başvurunuz kayboldu.', 'Başvuru yapmanız gerekiyor.'], 0),
    pick('`Das Formular ist auszufüllen.` – Bu ne demek?', ['Formu doldurman gerekiyor', 'Form zaten doldurulmuş', 'Formu kimsenin doldurması gerekmiyor'], 0, { lang: 'tr', why: '`ist … zu` = yapılmalı. Mektup sana yazılmışsa yapacak olan sensin.' }),
    pick('`verständlich` ne demek?', ['anlaşılır', 'ulaşılabilir', 'ödenebilir'], 0, { lang: 'tr' }),
    compare(['Das Formular ist bis Montag auszufüllen.', 'Das Formular ist bis Montag ausfüllen.'], 0, { why: '`ist … zu`: `auszufüllen` (`zu` ortada).' }),
    situation('Bir mektupta “Fatura 14 gün içinde ödenmeli” yazıyor. Almancası hangisi?', ['Die Rechnung ist innerhalb von 14 Tagen zu bezahlen.', 'Die Rechnung lässt sich innerhalb von 14 Tagen bezahlt.', 'Die Rechnung ist innerhalb von 14 Tagen bezahlen.'], 0),
    translate('Bu kolayca açıklanabilir.', ['Das lässt sich leicht erklären.', 'Das ist leicht erklären.', 'Das lässt leicht erklären.'], 0),
    match('Eşleştir.', [
      ['ist … zu …', '-malı, -meli'],
      ['lässt sich …', '-ebilir'],
      ['erreichbar', 'ulaşılabilir'],
      ['verständlich', 'anlaşılır'],
    ]),
    order('Das Formular ist bis Freitag einzureichen.', 'Form cumaya kadar verilmeli.'),
    err('Das Formular ist bis Freitag einreichen.', 4, 'einzureichen', 'Form cumaya kadar verilmeli.', '`ist … zu`: Ayrılan fiilde `zu` ortaya girer: `einzureichen`.'),
    read({ title: 'Yabancılar dairesinden mektup', text: [
      'Sehr geehrter Herr Kaya,',
      'Ihr Aufenthaltstitel ist nur noch bis zum 30. September gültig.',
      'Der Antrag auf Verlängerung ist spätestens vier Wochen vorher zu stellen.',
      'Folgende Unterlagen sind mitzubringen: Pass, Foto und Mietvertrag.',
      'Leider lässt sich der Termin nicht verschieben.',
      'Wir sind montags bis freitags von 8 bis 12 Uhr telefonisch erreichbar.',
    ] }, [
      { q: 'Bay Kaya’nın oturma izni ne zamana kadar geçerli?', opts: ['30 Eylül’e kadar', '30 Ağustos’a kadar', 'Süresiz'], a: 0 },
      { q: 'Uzatma başvurusunu ne zaman yapmalı?', opts: ['En geç dört hafta önce', 'Son gün', 'Bir yıl önce'], a: 0 },
      { q: 'Neleri getirmeli?', opts: ['Pasaport, fotoğraf ve kira sözleşmesi', 'Sadece pasaport', 'Maaş bordrosu'], a: 0 },
      { q: 'Randevuyu değiştirebilir mi?', opts: ['Hayır, randevu ertelenemiyor', 'Evet, istediği zaman', 'Evet, e-postayla'], a: 0 },
    ]),
    typeIn('Eksik kelimeyi yaz.', ['lässt'], { de: 'Das Problem ___ sich leicht lösen.', tr: 'Sorun kolayca çözülebilir.' }),
  ),
  review: ex(
    tf('Die Rechnung ist innerhalb von 14 Tagen zu bezahlen.', true, { tr: 'Fatura 14 gün içinde ödenmeli.' }),
    gap('Wir sind telefonisch ___.', ['erreichbar', 'einzureichen', 'geschlossen'], 0, 'Bize telefonla ulaşabilirsiniz.'),
  ),
  test: ex(
    gap('Der Antrag ist bis zum 1. Mai ___ stellen.', ['zu', 'um', 'dass'], 0, 'Başvuru 1 Mayıs’a kadar yapılmalı.'),
    meaning('Das lässt sich leicht erklären.', ['Bu kolayca açıklanabilir.', 'Bunu açıklamak çok zor.', 'Bunu açıklamamalısın.'], 0),
    translate('Ofis bugün kapalı.', ['Das Büro ist heute geschlossen.', 'Das Büro lässt heute geschlossen.', 'Das Büro ist heute zu schließen.'], 0),
    pick('`-bar` ne anlama gelir?', ['-ebilir (okunabilir, ulaşılabilir)', '-malı, -meli', '-meden'], 0, { lang: 'tr' }),
    compare(['Das Formular ist auszufüllen.', 'Das Formular ist zu ausfüllen.'], 0, { why: 'Ayrılan fiil: `aus` + `zu` + `füllen` = `auszufüllen`.' }),
    typeIn('Kelimeyi yaz: “anlaşılır”', ['verständlich'], { de: 'Der Brief ist leider nicht ___.', tr: 'Mektup maalesef anlaşılır değil.' }),
  ),
  summary: [
    '`ist … zu` + fiil = -malı, -meli: `Das Formular ist bis Freitag einzureichen.` (çoğu zaman **sen** yapmalısın)',
    '`lässt sich` + fiil = -ebilir: `Das Problem lässt sich lösen.` · `-bar` = -ebilir: `erreichbar`, `zahlbar`',
    '`ist geöffnet / geschlossen / erledigt` = durum (açık, kapalı, tamamlandı)',
  ],
});

// ---------------------------------------------------------------------------
const partizip = lesson({
  id: 'b2-partizip',
  title: 'Sıfat gibi fiiller: die geschlossene Tür',
  goal: 'Sıfat gibi kullanılan fiilleri anlamayı öğreneceksin: `die geschlossene Tür` = kapalı kapı, `der zu zahlende Betrag` = ödenecek tutar.',
  intro: [
    'Türkçede “kapan**mış** kapı”, “uyu**yan** çocuk”, “öde**necek** tutar” deriz. Fiil, sıfat gibi ismin önüne gelir.',
    'Almancada da fiiller ismin önünde sıfat gibi kullanılır. Resmî yazılarda ve haberlerde bu çok sık görülür.',
  ],
  words: [
    adj('folgend', 'folgend', 'aşağıdaki, şu', { ok: 'folgınt', forms: ['folgende', 'folgenden'] }),
    adj('beigefuegt', 'beigefügt', 'ekteki, ekte gönderilen', { ok: 'baygefüükt', forms: ['beigefügte', 'beigefügten'] }),
    adj('genannt', 'genannt', 'belirtilen, adı geçen', { ok: 'genant', forms: ['genannte', 'genannten'] }),
    noun('anlage', 'die', 'Anlage', 'ek (mektupta)', { pl: 'Anlagen', ok: 'anlaage' }),
    phrase('zu-zahlende-betrag', 'der zu zahlende Betrag', 'ödenecek tutar', { ok: 'deer tsu tsaalınde betraak' }),
  ],
  known: [
    'reparierte', 'schlafende', 'schlafend', 'kochend', 'kochendes', 'kochende', 'Vorsicht', 'Mietvertrags', 'gekaufte', 'bekannte', 'erledigenden',
    'ausgefüllten', 'zahlende', 'geschlossene', 'folgen', 'gefolgt', 'beifügen', 'gezahlt', 'gezahlte', 'nennen',
  ],
  reuse: ['unterlagen', 'formular', 'kopie', 'beitrag', 'krankenkasse', 'betrag'],
  skills: [{ id: 'partizip-attribut', title: 'Sıfat gibi fiiller ve uzun isim grupları', type: 'reading' }],
  explain: [
    {
      title: 'Yapılmış: Partizip II ismin önünde',
      pairs: [
        { tr: 'Kapı kapalı.', de: 'Die Tür ist {geschlossen}.' },
        { tr: 'kapalı kapı', de: 'die {geschlossene} Tür' },
      ],
      text: ['A2’deki Partizip (`geschlossen`, `gekauft` …) ismin önüne gelince **sıfat eki** alır: `die geschlossene Tür`.'],
      tip: 'Sıfat ekleri B1’deki gibi: `das neue Fahrrad` → `das reparierte Fahrrad`.',
    },
    {
      title: 'Yapan: fiil + -d',
      pairs: [
        { tr: 'Çocuk uyuyor.', de: 'Das Kind {schläft}.' },
        { tr: 'uyuyan çocuk', de: 'das {schlafende} Kind' },
      ],
      text: ['Fiile **-d** eklenir: `schlafen` → `schlafend` (uyuyan), `kochen` → `kochend` (kaynayan).'],
      examples: [{ de: 'Vorsicht: kochendes Wasser!', tr: 'Dikkat: kaynar su!' }],
    },
    {
      title: 'Mektuplarda: ekler ve listeler',
      examples: [
        { de: 'Bitte schicken Sie uns die folgenden Unterlagen.', tr: 'Lütfen bize aşağıdaki belgeleri gönderin.' },
        { de: 'Die beigefügten Formulare füllen Sie bitte aus.', tr: 'Ekteki formları lütfen doldurun.' },
        { de: 'Die oben genannten Unterlagen sind bis Montag einzureichen.', tr: 'Yukarıda belirtilen belgeler pazartesiye kadar verilmeli.' },
        { de: 'Anlage: Kopie des Mietvertrags', tr: 'Ek: kira sözleşmesinin fotokopisi' },
      ],
      tip: 'Mektubun sonunda `Anlage` ya da `Anlagen` yazıyorsa zarfta başka kâğıtlar da vardır.',
    },
    {
      title: 'Uzun isim grupları',
      text: ['Haberlerde ve resmî yazılarda ismin önüne **uzun bir grup** gelebilir. Okurken önce **artikeli** ve **ismi** bul, sonra aradaki kısmı oku.'],
      pairs: [
        { tr: 'dün satın alınan ceket', de: '{die} gestern gekaufte {Jacke}' },
        { tr: 'yıllardır bilinen sorun', de: '{das} seit Jahren bekannte {Problem}' },
      ],
      tip: 'Türkçeye çevirirken sıra çoğu zaman aynı kalır: **dün satın alınan** ceket = `die gestern gekaufte Jacke`.',
    },
    {
      title: 'Ödenecek: `zu` + fiil + -d',
      pairs: [{ tr: 'ödenecek tutar', de: 'der {zu} {zahlende} Betrag' }],
      examples: [
        { de: 'Der zu zahlende Betrag ist 120 Euro.', tr: 'Ödenecek tutar 120 avro.' },
        { de: 'die zu erledigenden Aufgaben', tr: 'yapılacak işler' },
      ],
      tip: '`zu` + fiil + **-d** + ek = **-ecek, -acak**: öde**necek**, yapıl**acak**.',
    },
  ],
  practice: ex(
    gap('Bitte schicken Sie uns die ___ Unterlagen.', ['folgenden', 'folgen', 'gefolgt'], 0, 'Lütfen bize aşağıdaki belgeleri gönderin.'),
    gap('Die ___ Formulare füllen Sie bitte aus.', ['beigefügten', 'beifügen', 'beigefügt'], 0, 'Ekteki formları lütfen doldurun.'),
    gap('Der zu ___ Betrag ist 120 Euro.', ['zahlende', 'zahlen', 'gezahlt'], 0, 'Ödenecek tutar 120 avro.'),
    gap('Das ___ Kind ist meine Tochter.', ['schlafende', 'schlafen', 'geschlafen'], 0, 'Uyuyan çocuk benim kızım.'),
    gap('Die oben ___ Unterlagen sind bis Montag einzureichen.', ['genannten', 'nennen', 'genannt'], 0, 'Yukarıda belirtilen belgeler pazartesiye kadar verilmeli.'),
    meaning('die gestern gekaufte Jacke', ['dün satın alınan ceket', 'yarın alınacak ceket', 'dün satılan ayakkabı'], 0),
    meaning('Vorsicht: kochendes Wasser!', ['Dikkat: kaynar su!', 'Dikkat: soğuk su!', 'Dikkat: su yok!'], 0),
    meaning('Anlage: Kopie des Mietvertrags', ['Ek: kira sözleşmesinin fotokopisi', 'Kira sözleşmesini imzalayın', 'Kira sözleşmesi eksik'], 0),
    pick('`die geschlossene Tür` ne demek?', ['kapalı kapı', 'şimdi kapanan kapı', 'Kapıyı kapat!'], 0, { lang: 'tr' }),
    pick('Uzun bir isim grubunu okurken önce neyi bulmalısın?', ['Artikeli ve ismi', 'Sadece fiili', 'Son kelimeyi'], 0, { lang: 'tr', why: 'Önce artikel + isim: `die … Jacke`. Sonra aradaki kısım: `gestern gekaufte`.' }),
    compare(['Das ist das reparierte Fahrrad.', 'Das ist das repariert Fahrrad.'], 0, { why: 'İsmin önünde sıfat eki gerekir: `das reparierte Fahrrad`.' }),
    translate('ödenecek tutar', ['der zu zahlende Betrag', 'der gezahlte Betrag', 'der zahlende Betrag'], 0),
    match('Eşleştir.', [
      ['folgend', 'aşağıdaki'],
      ['beigefügt', 'ekteki'],
      ['genannt', 'belirtilen'],
      ['die Anlage', 'ek (mektupta)'],
    ]),
    order('Bitte schicken Sie uns die folgenden Unterlagen.', 'Lütfen bize aşağıdaki belgeleri gönderin.'),
    err('Die beigefügt Formulare füllen Sie bitte aus.', 1, 'beigefügten', 'Ekteki formları lütfen doldurun.', 'İsmin önünde sıfat eki: `die beigefügten Formulare`.'),
    read({ title: 'Sağlık sigortasından mektup', text: [
      'Sehr geehrte Frau Şahin,',
      'vielen Dank für Ihren Antrag.',
      'Bitte schicken Sie uns die folgenden Unterlagen: eine Kopie Ihres Ausweises und die ausgefüllten Formulare.',
      'Die beigefügten Formulare finden Sie in der Anlage.',
      'Der zu zahlende Beitrag beträgt 15 Euro im Monat.',
      'Die oben genannten Unterlagen sind bis zum 15. Juli einzureichen.',
      'Mit freundlichen Grüßen',
      'Ihre Krankenkasse',
    ] }, [
      { q: 'Bayan Şahin ne göndermeli?', opts: ['Kimlik fotokopisi ve doldurulmuş formlar', 'Sadece pasaport', 'Kira sözleşmesi'], a: 0 },
      { q: 'Formlar nerede?', opts: ['Mektubun ekinde', 'İnternette', 'Sigortanın ofisinde'], a: 0 },
      { q: 'Ödenecek prim ne kadar?', opts: ['Ayda 15 avro', 'Yılda 15 avro', '50 avro'], a: 0 },
      { q: 'Belgeler ne zamana kadar verilmeli?', opts: ['15 Temmuz’a kadar', '15 Haziran’a kadar', 'Hemen'], a: 0 },
    ]),
    typeIn('Eksik kelimeyi yaz.', ['folgenden'], { de: 'Bitte bringen Sie die ___ Unterlagen mit: Pass und Foto.', tr: 'Lütfen şu belgeleri getirin: pasaport ve fotoğraf.' }),
  ),
  review: ex(
    tf('Der zu zahlende Betrag ist 120 Euro.', true, { tr: 'Ödenecek tutar 120 avro.' }),
    gap('Das ___ Wasser ist sehr heiß.', ['kochende', 'kochen', 'gekocht'], 0, 'Kaynayan su çok sıcak.'),
  ),
  test: ex(
    gap('Die oben ___ Termine sind wichtig.', ['genannten', 'nennen', 'genannt'], 0, 'Yukarıda belirtilen randevular önemli.'),
    meaning('das seit Jahren bekannte Problem', ['yıllardır bilinen sorun', 'yeni bir sorun', 'yıllar sonra çözülen sorun'], 0),
    translate('ekteki formlar', ['die beigefügten Formulare', 'die folgenden Formulare', 'die genannten Formulare'], 0),
    pick('`der zu zahlende Betrag` ne demek?', ['ödenecek tutar', 'ödenmiş tutar', 'ödeme yapan kişi'], 0, { lang: 'tr' }),
    compare(['das schlafende Kind', 'das schlafend Kind'], 0),
    typeIn('Kelimeyi yaz: “ek (mektupta)”', ['Anlage'], { de: 'Die Kopie finden Sie in der ___.', tr: 'Fotokopiyi ekte bulabilirsiniz.' }),
  ),
  summary: [
    'Partizip ismin önünde sıfat olur: `die geschlossene Tür` (kapalı kapı) · `das schlafende Kind` (uyuyan çocuk)',
    'Mektuplarda: `die folgenden Unterlagen`, `die beigefügten Formulare`, `die oben genannten Unterlagen`, `Anlage` = ek',
    '`der zu zahlende Betrag` = ödenecek tutar · Uzun grupta önce artikeli ve ismi bul: `die gestern gekaufte Jacke`',
  ],
});

export const B2_CH2: ChapterDef = {
  id: 'b2-2',
  title: 'Resmî dil',
  description: 'Resmî yazılardaki isim ağırlıklı üslup, kalıp ifadeler ve tipik yapılar.',
  topics: [
    { id: 'b2-2-1', title: 'İsimlerle anlatım', lessons: [nominalstil, nomenVerb, praepGenitiv] },
    { id: 'b2-2-2', title: 'Resmî yazılarda fiiller', lessons: [passivErsatz, partizip] },
  ],
};
