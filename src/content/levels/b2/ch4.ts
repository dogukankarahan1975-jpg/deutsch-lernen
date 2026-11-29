// B2 – Bölüm 4: Çalışma hayatı ve ekonomi (Arbeitswelt, Bewerbung, Wirtschaft)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, pick, read, situation, tf, translate, typeIn } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const arbeitswelt = lesson({
  id: 'b2-arbeitswelt',
  title: 'Çalışma dünyası',
  goal: 'Çalışma koşulları, haklar ve mesleki eğitimle ilgili metinleri anlamayı öğreneceksin: `die Arbeitsbedingungen`, `der Mindestlohn`, `die Weiterbildung`.',
  intro: [
    'A2 ve B1’de iş aramayı, iş sözleşmesini ve maaş bordrosunu öğrendin.',
    'Bu derste çalışma dünyasıyla ilgili daha uzun metinleri anlamayı öğreneceksin: çalışma koşulları, çalışanların hakları, ek eğitim ve evden çalışmak.',
  ],
  words: [
    noun('arbeitsbedingungen', 'die', 'Arbeitsbedingungen', 'çalışma koşulları', { pl: '-', ok: 'arbaytsbedingungın' }),
    noun('mindestlohn', 'der', 'Mindestlohn', 'asgari ücret', { pl: 'Mindestlöhne', ok: 'mindıstloon' }),
    noun('weiterbildung', 'die', 'Weiterbildung', 'meslekte ilerleme eğitimi, kurs', { pl: 'Weiterbildungen', ok: 'vaytırbildung' }),
    noun('fachkraft', 'die', 'Fachkraft', 'kalifiye eleman, uzman', { pl: 'Fachkräfte', ok: 'fahkraft' }),
    noun('betriebsrat', 'der', 'Betriebsrat', 'işçi temsilciliği (iş yerinde)', { pl: 'Betriebsräte', ok: 'betriipsraat' }),
    noun('homeoffice', 'das', 'Homeoffice', 'evden çalışma', { pl: '-', ok: 'hoom-ofis' }),
  ],
  known: ['vormittags', 'Arbeitnehmer', 'bezahlten', 'jeder', 'Problemen', 'Pflegehelferin', 'Mitarbeiter', 'Kritik', 'Produktion'],
  reuse: ['teilzeit', 'ueberstunde', 'ausbildung', 'vorteil', 'nachteil', 'kollege'],
  skills: [{ id: 'arbeitswelt', title: 'Çalışma koşulları, haklar ve ek eğitim', type: 'reading' }],
  explain: [
    {
      title: 'Çalışma koşulları',
      examples: [
        { de: 'Die Arbeitsbedingungen in unserer Firma sind gut.', tr: 'Şirketimizde çalışma koşulları iyi.' },
        { de: 'Ich arbeite in Teilzeit, vormittags von 8 bis 12 Uhr.', tr: 'Yarı zamanlı çalışıyorum, öğleden önce 8’den 12’ye kadar.' },
        { de: 'Letzten Monat habe ich viele Überstunden gemacht.', tr: 'Geçen ay çok fazla mesai yaptım.' },
      ],
      tip: '`die Arbeitsbedingungen` sadece çoğul kullanılır: çalışma saatleri, maaş, molalar, iş yerinin durumu …',
    },
    {
      title: 'Asgari ücret ve haklar',
      examples: [
        { de: 'In Deutschland gibt es einen Mindestlohn.', tr: 'Almanya’da asgari ücret var.' },
        { de: 'Jeder Arbeitnehmer hat ein Recht auf bezahlten Urlaub.', tr: 'Her çalışanın ücretli izin hakkı vardır.' },
        { de: 'Bei Problemen hilft der Betriebsrat.', tr: 'Sorun olduğunda işçi temsilciliği yardım eder.' },
      ],
      tip: '`der Betriebsrat` = çalışanların iş yerindeki temsilcileri. Çalışanlar onları seçer. Her iş yerinde yoktur.',
    },
    {
      title: 'Ek eğitim: `die Weiterbildung`',
      examples: [
        { de: 'Ich mache eine Weiterbildung zur Pflegehelferin.', tr: 'Hasta bakıcı yardımcılığı için bir eğitim alıyorum.' },
        { de: 'Die Firma bezahlt die Weiterbildung.', tr: 'Eğitimin parasını şirket ödüyor.' },
        { de: 'Viele Firmen suchen Fachkräfte.', tr: 'Birçok şirket kalifiye eleman arıyor.' },
      ],
      tip: '`die Ausbildung` (B1) = bir mesleği baştan öğrenmek. `die Weiterbildung` = mesleğinde ilerlemek, yeni bir şey öğrenmek.',
    },
    {
      title: 'Evden çalışmak',
      examples: [
        { de: 'Zwei Tage pro Woche arbeite ich im Homeoffice.', tr: 'Haftada iki gün evden çalışıyorum.' },
        { de: 'Ein Vorteil: Man spart Zeit. Ein Nachteil: Man sieht die Kollegen selten.', tr: 'Bir avantajı: Zaman kazanılır. Bir dezavantajı: İş arkadaşları nadiren görülür.' },
      ],
      tip: 'B1’deki `der Vorteil` / `der Nachteil` ile bir konuyu iki taraftan anlatabilirsin.',
    },
  ],
  practice: ex(
    gap('Die ___ in unserer Firma sind gut.', ['Arbeitsbedingungen', 'Fachkräfte', 'Betriebsrat'], 0, 'Şirketimizde çalışma koşulları iyi.'),
    gap('In Deutschland gibt es einen ___.', ['Mindestlohn', 'Homeoffice', 'Weiterbildung'], 0, 'Almanya’da asgari ücret var.'),
    gap('Ich mache eine ___ zur Pflegehelferin.', ['Weiterbildung', 'Fachkraft', 'Überstunde'], 0, 'Hasta bakıcı yardımcılığı için bir eğitim alıyorum.'),
    gap('Zwei Tage pro Woche arbeite ich im ___.', ['Homeoffice', 'Betriebsrat', 'Mindestlohn'], 0, 'Haftada iki gün evden çalışıyorum.'),
    gap('Bei Problemen hilft der ___.', ['Betriebsrat', 'Mindestlohn', 'Urlaub'], 0, 'Sorun olduğunda işçi temsilciliği yardım eder.'),
    meaning('Viele Firmen suchen Fachkräfte.', ['Birçok şirket kalifiye eleman arıyor.', 'Birçok şirket kapanıyor.', 'Birçok şirket işçi çıkarıyor.'], 0),
    meaning('Jeder Arbeitnehmer hat ein Recht auf bezahlten Urlaub.', ['Her çalışanın ücretli izin hakkı vardır.', 'Çalışanlar izin için para ödemelidir.', 'Sadece bazı çalışanlar izin alabilir.'], 0),
    meaning('Letzten Monat habe ich viele Überstunden gemacht.', ['Geçen ay çok fazla mesai yaptım.', 'Geçen ay çok izin yaptım.', 'Geçen ay hiç çalışmadım.'], 0),
    pick('`die Weiterbildung` ile `die Ausbildung` arasındaki fark ne?', ['Weiterbildung: mesleğinde ilerlemek · Ausbildung: bir mesleği baştan öğrenmek', 'İkisi tamamen aynı', 'Weiterbildung: okul · Ausbildung: üniversite'], 0, { lang: 'tr' }),
    pick('`der Betriebsrat` kimdir?', ['Çalışanların iş yerindeki temsilcileri', 'Şirketin sahibi', 'Bir resmî daire'], 0, { lang: 'tr' }),
    situation('İş arkadaşına haftada iki gün evden çalıştığını söylüyorsun.', ['Ich arbeite zwei Tage pro Woche im Homeoffice.', 'Ich arbeite zwei Tage pro Woche im Betriebsrat.', 'Ich arbeite zwei Tage pro Woche zu Homeoffice.'], 0),
    compare(['Die Arbeitsbedingungen sind gut.', 'Die Arbeitsbedingungen ist gut.'], 0, { why: '`die Arbeitsbedingungen` çoğuldur → `sind`.' }),
    translate('asgari ücret', ['der Mindestlohn', 'die Lohnabrechnung', 'das Gehalt'], 0),
    match('Eşleştir.', [
      ['die Weiterbildung', 'meslekte ilerleme eğitimi'],
      ['die Fachkraft', 'kalifiye eleman'],
      ['das Homeoffice', 'evden çalışma'],
      ['der Mindestlohn', 'asgari ücret'],
    ]),
    order('Die Firma bezahlt die Weiterbildung.', 'Eğitimin parasını şirket ödüyor.'),
    err('Viele Firmen suchen Fachkraft.', 3, 'Fachkräfte', 'Birçok şirket kalifiye eleman arıyor.', 'Çoğul: `die Fachkräfte`.'),
    read({ title: 'Şirket gazetesinden', text: [
      'Neu bei uns: mehr Weiterbildung und Homeoffice',
      'Ab Januar können alle Mitarbeiter zwei Tage pro Woche im Homeoffice arbeiten.',
      'Außerdem bezahlt die Firma jedes Jahr eine Weiterbildung.',
      'Der Betriebsrat ist zufrieden: „Die Arbeitsbedingungen werden besser.“',
      'Aber es gibt auch Kritik: Viele Kollegen in der Produktion können nicht von zu Hause arbeiten.',
      'Für sie sucht die Firma noch eine Lösung.',
    ] }, [
      { q: 'Ocaktan itibaren ne değişiyor?', opts: ['Çalışanlar haftada iki gün evden çalışabilecek', 'Maaşlar artıyor', 'Fazla mesai yasaklanıyor'], a: 0 },
      { q: 'Şirket her yıl neyin parasını ödüyor?', opts: ['Bir eğitimin', 'Bir tatilin', 'Yemekhanenin'], a: 0 },
      { q: 'Eleştiri ne?', opts: ['Üretimdeki çalışanlar evden çalışamıyor', 'Eğitimler çok kısa', 'İşçi temsilciliği memnun değil'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “evden çalışma”', ['Homeoffice'], { de: 'Heute arbeite ich im ___.', tr: 'Bugün evden çalışıyorum.' }),
  ),
  review: ex(
    tf('In Deutschland gibt es einen Mindestlohn.', true, { tr: 'Almanya’da asgari ücret var.' }),
    gap('Viele Firmen suchen ___.', ['Fachkräfte', 'Homeoffice', 'Mindestlohn'], 0, 'Birçok şirket kalifiye eleman arıyor.'),
  ),
  test: ex(
    gap('Die Firma bezahlt die ___.', ['Weiterbildung', 'Fachkraft', 'Betriebsrat'], 0, 'Eğitimin parasını şirket ödüyor.'),
    meaning('Bei Problemen hilft der Betriebsrat.', ['Sorun olduğunda işçi temsilciliği yardım eder.', 'Sorunlarda patron karar verir.', 'Sorun olursa işten çıkarılırsın.'], 0),
    translate('çalışma koşulları', ['die Arbeitsbedingungen', 'die Arbeitszeit', 'der Arbeitsvertrag'], 0),
    pick('Evden çalışmanın bir avantajı:', ['Zaman kazanılır', 'İş arkadaşları daha sık görülür', 'Maaş iki katına çıkar'], 0, { lang: 'tr' }),
    compare(['Ich arbeite heute im Homeoffice.', 'Ich arbeite heute in Homeoffice.'], 0),
    typeIn('Kelimeyi yaz: “asgari ücret”', ['Mindestlohn'], { de: 'Der ___ steigt im Januar.', tr: 'Asgari ücret ocakta artıyor.' }),
  ),
  summary: [
    '`die Arbeitsbedingungen` = çalışma koşulları · `der Mindestlohn` = asgari ücret · Her çalışanın ücretli izin hakkı vardır',
    '`die Weiterbildung` = meslekte ilerleme eğitimi · `die Fachkraft` (`Fachkräfte`) = kalifiye eleman',
    '`der Betriebsrat` = işçi temsilciliği · `im Homeoffice arbeiten` = evden çalışmak',
  ],
});

// ---------------------------------------------------------------------------
const bewerbung = lesson({
  id: 'b2-bewerbung',
  title: 'İş başvurusu yazmak',
  goal: 'Bir başvuru mektubunun bölümlerini ve kalıplarını öğreneceksin: `Hiermit bewerbe ich mich um die Stelle als …` = Bu yazıyla … pozisyonuna başvuruyorum.',
  intro: [
    'A2’de iş ilanlarını ve özgeçmişi tanıdın. Bu derste bir **başvuru mektubunun** (`das Anschreiben`) nasıl kurulduğunu öğreneceksin.',
    'Başvuru mektubu dört bölümden oluşur: **giriş, tecrübe, güçlü yanlar, kapanış**. Her bölüm için hazır kalıplar vardır.',
  ],
  words: [
    noun('anschreiben', 'das', 'Anschreiben', 'başvuru mektubu', { pl: 'Anschreiben', ok: 'anşraybın' }),
    other('hiermit', 'hiermit', 'bu yazıyla', { ok: 'hiirmit' }),
    noun('berufserfahrung', 'die', 'Berufserfahrung', 'iş tecrübesi', { pl: '-', ok: 'beruufserfaarung' }),
    noun('kenntnisse', 'die', 'Kenntnisse', 'bilgiler, beceriler', { pl: '-', ok: 'kentnise' }),
    adj('zuverlaessig', 'zuverlässig', 'güvenilir', { ok: 'tsuuferlesih' }),
    adj('flexibel', 'flexibel', 'esnek', { ok: 'fleksiibıl' }),
  ],
  known: ['Verkauf', 'Muttersprache', 'Computer', 'Team', 'Küchenhilfe', 'abends'],
  reuse: ['sich-bewerben', 'stellenanzeige', 'lebenslauf', 'einladung', 'zeugnis', 'kantine'],
  skills: [{ id: 'bewerbung-schreiben', title: 'Başvuru mektubu yazmak', type: 'communication' }],
  explain: [
    {
      title: 'Başvuru mektubunun bölümleri',
      table: {
        head: ['bölüm', 'kalıp'],
        rows: [
          ['1. giriş', 'Hiermit bewerbe ich mich um die Stelle als Verkäuferin.'],
          ['2. tecrübe', 'Ich habe fünf Jahre Berufserfahrung im Verkauf.'],
          ['3. güçlü yanlar', 'Ich bin zuverlässig und flexibel.'],
          ['4. kapanış', 'Über eine Einladung zu einem Vorstellungsgespräch freue ich mich.'],
        ],
        deCols: [1],
      },
      tip: 'Başvuru mektubu kısa olmalı: Bir sayfa yeterli.',
    },
    {
      title: 'Giriş',
      examples: [
        { de: 'Hiermit bewerbe ich mich um die Stelle als Köchin.', tr: 'Bu yazıyla aşçı pozisyonuna başvuruyorum.' },
        { de: 'Ich habe Ihre Stellenanzeige im Internet gelesen.', tr: 'İş ilanınızı internette okudum.' },
      ],
      tip: '`sich bewerben um` + Akkusativ: `um die Stelle`. Meslek `als` ile: `als Köchin`.',
    },
    {
      title: 'Tecrübe ve bilgiler',
      examples: [
        { de: 'Ich habe zehn Jahre Berufserfahrung in der Pflege.', tr: 'Bakım alanında on yıllık iş tecrübem var.' },
        { de: 'Ich habe gute Deutschkenntnisse und spreche Türkisch als Muttersprache.', tr: 'Almancam iyi ve ana dilim Türkçe.' },
        { de: 'Meine Kenntnisse am Computer sind gut.', tr: 'Bilgisayar bilgim iyi.' },
      ],
      tip: 'İki dil bilmek bir **artıdır**: `Ich spreche Türkisch und Deutsch.`',
    },
    {
      title: 'Güçlü yanlar',
      examples: [
        { de: 'Ich bin zuverlässig, pünktlich und arbeite gern im Team.', tr: 'Güvenilir ve dakiğim, ekip içinde çalışmayı severim.' },
        { de: 'Ich bin flexibel und kann auch am Wochenende arbeiten.', tr: 'Esneğim, hafta sonu da çalışabilirim.' },
      ],
      tip: 'Sadece doğru olanı yaz. Görüşmede örnek vermen istenebilir.',
    },
    {
      title: 'Kapanış',
      examples: [
        { de: 'Über eine Einladung zu einem Vorstellungsgespräch freue ich mich.', tr: 'Bir iş görüşmesine davet edilirsem sevinirim.' },
        { de: 'Mit freundlichen Grüßen', tr: 'Saygılarımla' },
        { de: 'Anlagen: Lebenslauf, Zeugnisse', tr: 'Ekler: özgeçmiş, belgeler' },
      ],
      tip: 'Mektubun sonunda imza ve **ekler** (`Anlagen`) olur – 2. bölümü hatırla.',
    },
  ],
  practice: ex(
    gap('___ bewerbe ich mich um die Stelle als Köchin.', ['Hiermit', 'Damit', 'Trotzdem'], 0, 'Bu yazıyla aşçı pozisyonuna başvuruyorum.'),
    gap('Ich bewerbe mich ___ die Stelle als Verkäuferin.', ['um', 'an', 'mit'], 0, 'Satış elemanı pozisyonuna başvuruyorum.'),
    gap('Ich habe zehn Jahre ___ in der Pflege.', ['Berufserfahrung', 'Anschreiben', 'Kenntnisse'], 0, 'Bakım alanında on yıllık iş tecrübem var.'),
    gap('Ich bin ___ und pünktlich.', ['zuverlässig', 'arbeitslos', 'befristet'], 0, 'Güvenilir ve dakiğim.'),
    gap('Über eine ___ zu einem Vorstellungsgespräch freue ich mich.', ['Einladung', 'Kündigung', 'Bewerbung'], 0, 'Bir iş görüşmesine davet edilirsem sevinirim.'),
    meaning('Ich bin flexibel und kann auch am Wochenende arbeiten.', ['Esneğim, hafta sonu da çalışabilirim.', 'Hafta sonu asla çalışmam.', 'Sadece hafta sonu çalışabilirim.'], 0),
    meaning('Ich habe gute Deutschkenntnisse.', ['Almanca bilgim iyi.', 'Almanca öğretmeniyim.', 'Almanca bilmiyorum.'], 0),
    meaning('Anlagen: Lebenslauf, Zeugnisse', ['Ekler: özgeçmiş, belgeler', 'Lütfen özgeçmiş gönderin', 'Özgeçmiş eksik'], 0),
    pick('Başvuru mektubu hangi bölümle **başlar**?', ['Giriş: hangi pozisyona başvurduğun', 'Güçlü yanların', 'Ekler'], 0, { lang: 'tr' }),
    pick('`zuverlässig` ne demek?', ['güvenilir', 'esnek', 'dakik'], 0, { lang: 'tr' }),
    situation('Başvuru mektubunu bitiriyorsun. Görüşmeye davet edilmek istediğini kibarca yazıyorsun.', ['Über eine Einladung zu einem Vorstellungsgespräch freue ich mich.', 'Laden Sie mich sofort ein!', 'Ich komme morgen zu Ihnen.'], 0),
    compare(['Hiermit bewerbe ich mich um die Stelle als Köchin.', 'Hiermit ich bewerbe mich um die Stelle als Köchin.'], 0, { why: '`Hiermit` 1. yerde → fiil 2. yerde: `Hiermit bewerbe ich mich …`' }),
    translate('başvuru mektubu', ['das Anschreiben', 'der Lebenslauf', 'die Stellenanzeige'], 0),
    match('Eşleştir.', [
      ['das Anschreiben', 'başvuru mektubu'],
      ['die Berufserfahrung', 'iş tecrübesi'],
      ['zuverlässig', 'güvenilir'],
      ['flexibel', 'esnek'],
    ]),
    order('Hiermit bewerbe ich mich um die Stelle als Köchin.', 'Bu yazıyla aşçı pozisyonuna başvuruyorum.'),
    err('Ich bewerbe mich an die Stelle als Verkäuferin.', 3, 'um', 'Satış elemanı pozisyonuna başvuruyorum.', '`sich bewerben um` + Akkusativ: `um die Stelle`.'),
    read({ title: 'Ayşe’nin başvuru mektubu', text: [
      'Sehr geehrte Frau Becker,',
      'hiermit bewerbe ich mich um die Stelle als Küchenhilfe in Ihrem Restaurant.',
      'Ich habe acht Jahre Berufserfahrung in einer Kantine.',
      'Ich bin zuverlässig, arbeite gern im Team und kann auch am Wochenende arbeiten.',
      'Ich spreche Türkisch und Deutsch.',
      'Über eine Einladung zu einem Vorstellungsgespräch freue ich mich.',
      'Mit freundlichen Grüßen',
      'Ayşe Yılmaz',
    ] }, [
      { q: 'Ayşe hangi pozisyona başvuruyor?', opts: ['Mutfak yardımcısı', 'Satış elemanı', 'Temizlik görevlisi'], a: 0 },
      { q: 'Ne kadar tecrübesi var?', opts: ['Sekiz yıl', 'İki yıl', 'Hiç yok'], a: 0 },
      { q: 'Ayşe hafta sonu çalışabilir mi?', opts: ['Evet', 'Hayır', 'Sadece cumartesi'], a: 0 },
      { q: 'Mektubun sonunda ne istiyor?', opts: ['İş görüşmesine davet edilmek', 'Daha yüksek maaş', 'Evden çalışmak'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “bu yazıyla”', ['Hiermit', 'hiermit'], { de: '___ bewerbe ich mich um die Stelle.', tr: 'Bu yazıyla pozisyona başvuruyorum.' }),
  ),
  review: ex(
    tf('Ich bin zuverlässig und flexibel.', true, { tr: 'Güvenilir ve esneğim.' }),
    gap('Ich habe fünf Jahre ___ im Verkauf.', ['Berufserfahrung', 'Anschreiben', 'Einladung'], 0, 'Satışta beş yıllık iş tecrübem var.'),
  ),
  test: ex(
    gap('Hiermit bewerbe ich mich ___ die Stelle als Fahrer.', ['um', 'an', 'mit'], 0, 'Bu yazıyla şoför pozisyonuna başvuruyorum.'),
    meaning('Ich arbeite gern im Team.', ['Ekip içinde çalışmayı severim.', 'Yalnız çalışmayı severim.', 'Ekipte çalışmak zorundayım.'], 0),
    translate('iş tecrübesi', ['die Berufserfahrung', 'die Weiterbildung', 'die Kenntnisse'], 0),
    pick('Başvuru mektubuna ne **yazılmaz**?', ['Doğru olmayan bilgiler', 'Tecrübe', 'Güçlü yanlar'], 0, { lang: 'tr', why: 'Sadece doğru olanı yaz.' }),
    compare(['Ich bin zuverlässig.', 'Ich habe zuverlässig.'], 0),
    typeIn('Kelimeyi yaz: “esnek”', ['flexibel'], { de: 'Ich bin ___ und kann auch abends arbeiten.', tr: 'Esneğim, akşamları da çalışabilirim.' }),
  ),
  summary: [
    'Başvuru mektubu (`das Anschreiben`): giriş – tecrübe – güçlü yanlar – kapanış',
    '`Hiermit bewerbe ich mich um die Stelle als …` · `Ich habe … Jahre Berufserfahrung in …` · `Ich bin zuverlässig und flexibel.`',
    '`Über eine Einladung zu einem Vorstellungsgespräch freue ich mich.` · `die Kenntnisse` = bilgiler, beceriler',
  ],
});

// ---------------------------------------------------------------------------
const wirtschaft = lesson({
  id: 'b2-wirtschaft',
  title: 'Ekonomi dili',
  goal: 'Ekonomi haberlerindeki önemli kelimeleri öğreneceksin: `die Inflation`, `das Unternehmen`, `der Gewinn`, `die Zinsen`.',
  intro: [
    'Haberlerde sık sık ekonomi konuşulur: Fiyatlar artıyor, şirketler kâr ediyor ya da zarar ediyor.',
    'Bu derste bu haberleri anlamak için en önemli kelimeleri öğreneceksin. B1’deki `steigen`, `sinken` ve `das Prozent` burada yine işine yarayacak.',
  ],
  words: [
    noun('wirtschaft', 'die', 'Wirtschaft', 'ekonomi', { pl: '-', ok: 'virtşaft' }),
    noun('inflation', 'die', 'Inflation', 'enflasyon (fiyatların genel artışı)', { pl: '-', ok: 'inflatsiyoon' }),
    noun('unternehmen', 'das', 'Unternehmen', 'şirket, işletme', { pl: 'Unternehmen', ok: 'untırneemın' }),
    noun('gewinn', 'der', 'Gewinn', 'kâr, kazanç', { pl: 'Gewinne', ok: 'gevin' }),
    noun('verlust', 'der', 'Verlust', 'zarar, kayıp', { pl: 'Verluste', ok: 'ferlust' }),
    noun('kredit', 'der', 'Kredit', 'kredi, borç para', { pl: 'Kredite', ok: 'krediit' }),
    noun('zinsen', 'die', 'Zinsen', 'faiz', { pl: '-', ok: 'tsinzın' }),
  ],
  known: ['Lebensmittel', 'dieses', 'Experten', 'weiter', 'Energie', 'geworden', 'erst', 'Arbeitslosigkeit'],
  reuse: ['steigen', 'sinken', 'prozent', 'firma', 'sparen'],
  skills: [{ id: 'wirtschaft', title: 'Ekonomi haberleri: fiyatlar, şirketler, faiz', type: 'vocab' }],
  explain: [
    {
      title: 'Fiyatlar',
      examples: [
        { de: 'Die Preise steigen.', tr: 'Fiyatlar artıyor.' },
        { de: 'Die Inflation liegt bei drei Prozent.', tr: 'Enflasyon yüzde üç.' },
        { de: 'Alles wird teurer: Lebensmittel, Strom und Miete.', tr: 'Her şey pahalanıyor: gıda, elektrik ve kira.' },
      ],
      tip: 'Enflasyon = fiyatların genel olarak artması. Aynı parayla daha az şey alırsın.',
    },
    {
      title: 'Şirketler',
      examples: [
        { de: 'Das Unternehmen hat 500 Mitarbeiter.', tr: 'Şirketin 500 çalışanı var.' },
        { de: 'Die Firma hat dieses Jahr einen hohen Gewinn gemacht.', tr: 'Şirket bu yıl yüksek kâr etti.' },
        { de: 'Das Geschäft macht Verlust und muss schließen.', tr: 'Dükkân zarar ediyor ve kapanmak zorunda.' },
      ],
      tip: '`Gewinn machen` = kâr etmek · `Verlust machen` = zarar etmek. `das Unternehmen` = `die Firma` (daha resmî).',
    },
    {
      title: 'Banka: kredi ve faiz',
      examples: [
        { de: 'Wir brauchen einen Kredit für das Auto.', tr: 'Araba için krediye ihtiyacımız var.' },
        { de: 'Die Zinsen sind gestiegen.', tr: 'Faizler arttı.' },
        { de: 'Wer spart, bekommt Zinsen. Wer einen Kredit hat, zahlt Zinsen.', tr: 'Para biriktiren faiz alır. Kredisi olan faiz öder.' },
      ],
      tip: 'Bir sözleşmeyi imzalamadan önce faizi mutlaka sor: `Wie hoch sind die Zinsen?`',
    },
    {
      title: 'Ekonomi haberleri',
      examples: [
        { de: 'Der Wirtschaft geht es gut.', tr: 'Ekonomi iyi durumda.' },
        { de: 'Die Arbeitslosigkeit ist leicht gesunken.', tr: 'İşsizlik biraz düştü.' },
        { de: 'Laut Experten werden die Preise weiter steigen.', tr: 'Uzmanlara göre fiyatlar artmaya devam edecek.' },
      ],
      tip: 'Haberlerde sık geçer: `steigen` (artmak) ↔ `sinken` (düşmek) · `das Prozent` (yüzde).',
    },
  ],
  practice: ex(
    gap('Die ___ liegt bei drei Prozent.', ['Inflation', 'Wirtschaft', 'Kredit'], 0, 'Enflasyon yüzde üç.'),
    gap('Die Firma hat dieses Jahr einen hohen ___ gemacht.', ['Gewinn', 'Kredit', 'Zinsen'], 0, 'Şirket bu yıl yüksek kâr etti.'),
    gap('Das Geschäft macht ___ und muss schließen.', ['Verlust', 'Gewinn', 'Inflation'], 0, 'Dükkân zarar ediyor ve kapanmak zorunda.'),
    gap('Wir brauchen einen ___ für das Auto.', ['Kredit', 'Verlust', 'Gewinn'], 0, 'Araba için krediye ihtiyacımız var.'),
    gap('Das ___ hat 500 Mitarbeiter.', ['Unternehmen', 'Wirtschaft', 'Inflation'], 0, 'Şirketin 500 çalışanı var.'),
    meaning('Alles wird teurer.', ['Her şey pahalanıyor.', 'Her şey ucuzluyor.', 'Hiçbir şey değişmiyor.'], 0),
    meaning('Die Zinsen sind gestiegen.', ['Faizler arttı.', 'Faizler düştü.', 'Faiz yok.'], 0),
    meaning('Der Wirtschaft geht es gut.', ['Ekonomi iyi durumda.', 'Ekonomi kötü durumda.', 'Ekonomi hakkında bilgi yok.'], 0),
    pick('`Verlust machen` ne demek?', ['zarar etmek', 'kâr etmek', 'kredi almak'], 0, { lang: 'tr' }),
    pick('Enflasyon yükselince ne olur?', ['Aynı parayla daha az şey alırsın', 'Aynı parayla daha çok şey alırsın', 'Fiyatlar düşer'], 0, { lang: 'tr' }),
    situation('Bankada kredi için konuşuyorsun. Faizin ne kadar olduğunu soruyorsun.', ['Wie hoch sind die Zinsen?', 'Wie viel Gewinn haben Sie?', 'Wo ist die Wirtschaft?'], 0),
    compare(['Die Preise steigen.', 'Die Preise steigt.'], 0, { why: '`die Preise` çoğul → `steigen`.' }),
    translate('İşsizlik biraz düştü.', ['Die Arbeitslosigkeit ist leicht gesunken.', 'Die Arbeitslosigkeit ist leicht gestiegen.', 'Die Inflation ist leicht gesunken.'], 0),
    match('Eşleştir.', [
      ['der Gewinn', 'kâr'],
      ['der Verlust', 'zarar'],
      ['die Zinsen', 'faiz'],
      ['das Unternehmen', 'şirket'],
    ]),
    order('Die Firma hat einen hohen Gewinn gemacht.', 'Şirket yüksek kâr etti.'),
    err('Die Zinsen ist gestiegen.', 2, 'sind', 'Faizler arttı.', '`die Zinsen` çoğul → `sind gestiegen`.'),
    read({ title: 'Ekonomi haberi', text: [
      'Preise steigen weiter',
      'Die Inflation liegt im Moment bei vier Prozent.',
      'Vor allem Lebensmittel und Energie sind teurer geworden.',
      'Viele Familien müssen mehr Geld für Strom und Heizung zahlen.',
      'Auch die Zinsen für Kredite sind gestiegen.',
      'Laut Experten sinken die Preise erst im nächsten Jahr.',
    ] }, [
      { q: 'Enflasyon şu anda ne kadar?', opts: ['Yüzde dört', 'Yüzde on', 'Yüzde bir'], a: 0 },
      { q: 'Özellikle ne pahalandı?', opts: ['Gıda ve enerji', 'Arabalar', 'Giysiler'], a: 0 },
      { q: 'Kredi faizleri ne oldu?', opts: ['Arttı', 'Düştü', 'Değişmedi'], a: 0 },
      { q: 'Uzmanlara göre fiyatlar ne zaman düşecek?', opts: ['Gelecek yıl', 'Gelecek ay', 'Hiçbir zaman'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “ekonomi”', ['Wirtschaft'], { de: 'Der ___ geht es gut.', tr: 'Ekonomi iyi durumda.' }),
  ),
  review: ex(
    tf('Die Preise steigen.', true, { tr: 'Fiyatlar artıyor.' }),
    gap('Wer einen Kredit hat, zahlt ___.', ['Zinsen', 'Gewinn', 'Inflation'], 0, 'Kredisi olan faiz öder.'),
  ),
  test: ex(
    gap('Das Unternehmen macht ___ – es verdient gut.', ['Gewinn', 'Verlust', 'Kredit'], 0, 'Şirket kâr ediyor – iyi kazanıyor.'),
    meaning('Laut Experten werden die Preise weiter steigen.', ['Uzmanlara göre fiyatlar artmaya devam edecek.', 'Uzmanlara göre fiyatlar düşecek.', 'Uzmanlar fiyatları bilmiyor.'], 0),
    translate('enflasyon', ['die Inflation', 'die Wirtschaft', 'der Verlust'], 0),
    pick('`das Unternehmen` hangi kelimeye benzer?', ['die Firma', 'die Bank', 'der Markt'], 0),
    compare(['Wir brauchen einen Kredit.', 'Wir brauchen ein Kredit.'], 0, { why: '`der Kredit` → `einen Kredit`.' }),
    typeIn('Kelimeyi yaz: “zarar”', ['Verlust'], { de: 'Das Geschäft macht ___.', tr: 'Dükkân zarar ediyor.' }),
  ),
  summary: [
    '`die Preise steigen` = fiyatlar artıyor · `die Inflation` = enflasyon · `Alles wird teurer.` = Her şey pahalanıyor.',
    '`das Unternehmen` = şirket · `Gewinn / Verlust machen` = kâr / zarar etmek',
    '`der Kredit` = kredi · `die Zinsen` = faiz · İmzalamadan önce sor: `Wie hoch sind die Zinsen?`',
  ],
});

export const B2_CH4: ChapterDef = {
  id: 'b2-4',
  title: 'Çalışma hayatı ve ekonomi',
  description: 'Çalışma koşulları, iş başvurusu ve ekonomi haberleri.',
  topics: [{ id: 'b2-4-1', title: 'İş ve ekonomi', lessons: [arbeitswelt, bewerbung, wirtschaft] }],
};
