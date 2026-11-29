// A2 – Bölüm 7: Resmî işler ve banka (Bürgeramt, Bank, Briefe vom Amt, Verträge)
import type { ChapterDef } from '../../types';
import { adj, adv, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const amt = lesson({
  id: 'a2-amt',
  title: 'Belediyede (Anmeldung)',
  goal: 'Bürgeramt’ta adres kaydı yaptırmayı ve form işlerini öğreneceksin.',
  intro: ['Yeni bir eve taşındın mı? Almanya’da adresini kaydettirmen gerekir.', 'Bu derste Bürgeramt’ta gereken kelimeleri ve cümleleri öğreneceksin.'],
  words: [
    noun('buergeramt', 'das', 'Bürgeramt', 'vatandaş hizmetleri bürosu (belediye)', { ok: 'bürgıramt', pl: 'Bürgerämter', cat: 'yer' }),
    noun('anmeldung', 'die', 'Anmeldung', 'adres kaydı / kayıt', { ok: 'anmeldung', pl: 'Anmeldungen' }),
    verb('sich-anmelden', 'sich anmelden', 'kayıt yaptırmak', { ok: 'zih anmeldın', forms: ['melde', 'meldet', 'angemeldet'] }),
    noun('ausweis', 'der', 'Ausweis', 'kimlik kartı', { ok: 'ausvays', em: '🪪', pl: 'Ausweise' }),
    noun('reisepass', 'der', 'Reisepass', 'pasaport', { ok: 'rayzepas', pl: 'Reisepässe' }),
    noun('antrag', 'der', 'Antrag', 'başvuru (formu)', { ok: 'antraak', pl: 'Anträge' }),
    verb('ausfuellen', 'ausfüllen', '(form) doldurmak', { ok: 'ausfülın', forms: ['füllen', 'fülle', 'füllt', 'ausgefüllt'] }),
    verb('unterschreiben', 'unterschreiben', 'imzalamak', { ok: 'untırşraybın', forms: ['unterschreibe', 'unterschreibt', 'unterschrieben'] }),
    noun('wartenummer', 'die', 'Wartenummer', 'sıra numarası', { ok: 'vartenumır', pl: 'Wartenummern' }),
  ],
  reuse: ['formular', 'unterschrift', 'adresse', 'termin'],
  skills: [{ id: 'amt', title: 'Resmî dairede (Bürgeramt)', type: 'communication' }],
  explain: [
    {
      title: 'Adres kaydı',
      text: [
        'Almanya’da yeni bir eve taşınınca **iki hafta içinde** adresini kaydettirmen gerekir. Buna `die Anmeldung` denir.',
        'Bunun için vatandaş hizmetleri bürosuna (`das Bürgeramt`) gidersin. Genelde önceden randevu almak gerekir.',
      ],
      tip: 'Yanına al: `der Ausweis` veya `der Reisepass` ve ev sahibinden aldığın kâğıt (Wohnungsgeberbestätigung).',
    },
    {
      title: 'Bürgeramt’ta',
      examples: [
        { de: '– Guten Tag. Ich möchte mich anmelden.', tr: '– İyi günler. Adres kaydı yaptırmak istiyorum.' },
        { de: '– Haben Sie einen Termin?', tr: '– Randevunuz var mı?' },
        { de: '– Ja, um zehn Uhr. Hier ist meine Wartenummer.', tr: '– Evet, saat onda. Sıra numaram burada.' },
        { de: '– Ihren Ausweis, bitte.', tr: '– Kimliğiniz, lütfen.' },
        { de: '– Füllen Sie bitte den Antrag aus und unterschreiben Sie hier.', tr: '– Lütfen başvuru formunu doldurun ve buraya imza atın.' },
      ],
      tip: '`ausfüllen` ayrılabilen bir fiildir: `Füllen Sie … aus.` · `unterschreiben` ayrılmaz: `Unterschreiben Sie hier.`',
    },
    {
      title: 'Form kelimeleri (tekrar)',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['Vorname', 'ad'],
          ['Nachname', 'soyadı'],
          ['Geburtsdatum', 'doğum tarihi'],
          ['Adresse', 'adres'],
          ['Unterschrift', 'imza'],
        ],
        deCols: [0],
      },
    },
  ],
  practice: ex(
    situation('Bürgeramt’tasın. Adres kaydı yaptırmak istiyorsun.', ['Ich möchte mich anmelden.', 'Ich möchte mich setzen.', 'Ich möchte mich beeilen.'], 0),
    gap('Füllen Sie bitte den Antrag ___.', ['aus', 'an', 'ab'], 0, 'Lütfen başvuru formunu doldurun.'),
    gap('Bitte ___ Sie hier.', ['unterschreiben', 'Unterschrift', 'schreibt'], 0, 'Lütfen buraya imza atın.'),
    gap('Ihren ___, bitte.', ['Ausweis', 'Antrag', 'Wartenummer'], 0, 'Kimliğiniz, lütfen.'),
    meaning('Haben Sie einen Termin?', ['Randevunuz var mı?', 'Kimliğiniz var mı?', 'Vaktiniz var mı?'], 0),
    meaning('Ich habe meinen Reisepass vergessen.', ['Pasaportumu unuttum.', 'Pasaportumu kaybettim.', 'Pasaportum burada.'], 0),
    pick('Yeni eve taşındın. Adres kaydı için nereye gidersin?', ['zum Bürgeramt', 'zur Apotheke', 'zum Bahnhof'], 0),
    match('Eşleştir.', [
      ['der Ausweis', 'kimlik kartı'],
      ['der Reisepass', 'pasaport'],
      ['der Antrag', 'başvuru'],
      ['die Wartenummer', 'sıra numarası'],
    ]),
    read(
      {
        title: 'Bürgeramt Köln',
        text: ['Montag bis Freitag: von acht bis zwölf Uhr geöffnet.', 'Bitte kommen Sie mit Termin.', 'Für die Anmeldung brauchen Sie: Ausweis oder Reisepass.'],
      },
      [
        { q: 'Bürgeramt ne zaman açık?', opts: ['Pazartesi–cuma, 8–12', 'Her gün, 8–18', 'Sadece cumartesi'], a: 0 },
        { q: 'Randevu gerekli mi?', opts: ['Evet', 'Hayır'], a: 0 },
        { q: 'Metne göre adres kaydı için ne lazım?', opts: ['Kimlik veya pasaport', 'Sadece bir fotoğraf', 'Banka kartı'], a: 0 },
      ],
    ),
    order('Ich möchte mich anmelden.', 'Adres kaydı yaptırmak istiyorum.'),
    err('Füllen Sie bitte das Formular an.', 5, 'aus', 'Lütfen formu doldurun.', '`ausfüllen` → `Füllen Sie … aus.`'),
    typeIn('Almanca yaz: kimlik kartı', ['Ausweis', 'der Ausweis'], { tr: 'kimlik kartı' }),
  ),
  review: ex(
    tf('Ich habe einen Termin um zehn Uhr.', true, { tr: 'Saat onda randevum var.' }),
    gap('Ich habe das Formular ___.', ['ausgefüllt', 'ausfüllen', 'fülle aus'], 0, 'Formu doldurdum.'),
  ),
  test: ex(
    translate('Adres kaydı yaptırmak istiyorum.', ['Ich möchte mich anmelden.', 'Ich möchte mich anziehen.', 'Ich möchte anmelden mich.'], 0),
    gap('Bitte unterschreiben Sie ___.', ['hier', 'heute', 'sofort'], 0, 'Lütfen buraya imza atın.'),
    meaning('Füllen Sie bitte den Antrag aus.', ['Lütfen başvuru formunu doldurun.', 'Lütfen başvuruyu imzalayın.', 'Lütfen başvuruyu getirin.'], 0),
    pick('`die Anmeldung` ne demek?', ['adres kaydı', 'randevu', 'imza'], 0, { lang: 'tr' }),
    situation('Memur kimliğini istiyor. Kimliğini veriyorsun.', ['Hier ist mein Ausweis.', 'Hier ist meine Ausweis.', 'Hier bin ich Ausweis.'], 0),
    typeIn('Almanca yaz: pasaport', ['Reisepass', 'der Reisepass'], { tr: 'pasaport' }),
  ),
  summary: [
    '`das Bürgeramt` · `die Anmeldung` · `Ich möchte mich anmelden.`',
    '`der Ausweis` / `der Reisepass` · `die Wartenummer` · `der Antrag`',
    '`den Antrag ausfüllen` (doldurmak) · `unterschreiben` (imzalamak)',
  ],
});

// ---------------------------------------------------------------------------
const bank = lesson({
  id: 'a2-bank',
  title: 'Bankada',
  goal: 'Hesap, havale, para çekme ve şifre ile ilgili kelimeleri öğreneceksin.',
  intro: ['Kira, maaş, faturalar… Almanya’da çoğu şey banka hesabı üzerinden ödenir.', 'Bu derste bankada ve bankamatikte gereken kelimeleri öğreneceksin.'],
  words: [
    noun('konto', 'das', 'Konto', 'hesap (banka)', { ok: 'konto', pl: 'Konten' }),
    verb('eroeffnen', 'eröffnen', '(hesap) açmak', { ok: 'eröfnın', forms: ['eröffne', 'eröffnet'] }),
    verb('ueberweisen', 'überweisen', 'havale etmek', { ok: 'üübırvayzın', forms: ['überweise', 'überweist', 'überwiesen'] }),
    verb('abheben', 'abheben', '(para) çekmek', { ok: 'apheebın', forms: ['hebe', 'hebt', 'abgehoben'] }),
    noun('geldautomat', 'der', 'Geldautomat', 'bankamatik', { ok: 'geltautomaat', em: '🏧', pl: 'Geldautomaten' }),
    noun('geheimzahl', 'die', 'Geheimzahl', 'şifre (PIN)', { ok: 'gehaymtsaal', pl: 'Geheimzahlen' }),
    noun('kontoauszug', 'der', 'Kontoauszug', 'hesap dökümü', { ok: 'kontoaustsuuk', pl: 'Kontoauszüge' }),
    noun('iban', 'die', 'IBAN', 'IBAN (hesap numarası)', { ok: 'iiban' }),
  ],
  reuse: ['geld', 'mit-karte', 'bar', 'bezahlen'],
  skills: [{ id: 'bank', title: 'Bankada', type: 'communication' }],
  explain: [
    {
      title: 'Banka hesabı',
      examples: [
        { de: 'Ich möchte ein Konto eröffnen.', tr: 'Bir hesap açmak istiyorum.' },
        { de: 'Wie ist Ihre IBAN?', tr: 'IBAN’ınız nedir?' },
        { de: 'Ich möchte hundert Euro überweisen.', tr: 'Yüz euro havale etmek istiyorum.' },
      ],
    },
    {
      title: 'Bankamatikte',
      examples: [
        { de: 'Ich hebe am Geldautomaten Geld ab.', tr: 'Bankamatikten para çekiyorum.' },
        { de: 'Geben Sie Ihre Geheimzahl ein.', tr: 'Şifrenizi girin.' },
        { de: 'Ich brauche einen Kontoauszug.', tr: 'Hesap dökümüne ihtiyacım var.' },
      ],
      tip: '`abheben` ayrılabilen bir fiildir: `Ich hebe Geld ab.`',
      warn: 'Şifreni (`die Geheimzahl`) **asla** kimseye söyleme – bankaya da! Banka seni arayıp şifreni sormaz. Biri sorarsa telefonu kapat.',
    },
    {
      title: 'Kartla mı, nakit mi?',
      examples: [
        { de: 'Kann ich mit Karte bezahlen?', tr: 'Kartla ödeyebilir miyim?' },
        { de: 'Ich bezahle bar.', tr: 'Nakit ödüyorum.' },
      ],
    },
  ],
  practice: ex(
    situation('Bankadasın. Hesap açmak istiyorsun.', ['Ich möchte ein Konto eröffnen.', 'Ich möchte ein Konto überweisen.', 'Ich möchte ein Konto abheben.'], 0),
    gap('Ich ___ am Geldautomaten Geld ab.', ['hebe', 'gebe', 'nehme'], 0, 'Bankamatikten para çekiyorum.'),
    gap('Ich möchte hundert Euro ___.', ['überweisen', 'abheben', 'eröffnen'], 0, 'Yüz euro havale etmek istiyorum.'),
    gap('Geben Sie Ihre ___ ein.', ['Geheimzahl', 'Kontoauszug', 'Konto'], 0, 'Şifrenizi girin.'),
    meaning('Wie ist Ihre IBAN?', ['IBAN’ınız nedir?', 'Şifreniz nedir?', 'Hesabınız nerede?'], 0),
    meaning('Ich brauche einen Kontoauszug.', ['Hesap dökümüne ihtiyacım var.', 'Yeni bir karta ihtiyacım var.', 'Paraya ihtiyacım var.'], 0),
    pick('Biri telefonda bankadan aradığını söylüyor ve şifreni soruyor. Ne yaparsın?', ['Şifremi söylemem ve telefonu kapatırım', 'Şifremi söylerim', 'Şifremi yazıp gönderirim'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['das Konto', 'hesap'],
      ['der Geldautomat', 'bankamatik'],
      ['die Geheimzahl', 'şifre'],
      ['überweisen', 'havale etmek'],
    ]),
    read({ title: 'Kontoauszug', text: ['Supermarkt: 45 Euro', 'Apotheke: 12 Euro', 'Geldautomat: 100 Euro abgehoben'] }, [
      { q: 'Süpermarkete ne kadar ödendi?', opts: ['45 €', '12 €', '100 €'], a: 0 },
      { q: 'Bankamatikten ne kadar çekildi?', opts: ['100 €', '45 €', '12 €'], a: 0 },
    ]),
    order('Ich möchte hundert Euro überweisen.', 'Yüz euro havale etmek istiyorum.'),
    err('Ich hebe Geld am Geldautomaten an.', 5, 'ab', 'Bankamatikten para çekiyorum.', '`abheben` → `Ich hebe … ab.`'),
    typeIn('Almanca yaz: hesap (banka)', ['Konto', 'das Konto'], { tr: 'hesap (banka)' }),
  ),
  review: ex(
    tf('Ich bezahle bar.', true, { tr: 'Nakit ödüyorum.' }),
    gap('Wo ist hier ein ___?', ['Geldautomat', 'Kontoauszug', 'Geheimzahl'], 0, 'Burada bankamatik nerede?'),
  ),
  test: ex(
    translate('Bir hesap açmak istiyorum.', ['Ich möchte ein Konto eröffnen.', 'Ich möchte ein Konto abheben.', 'Ich möchte einen Konto eröffnen.'], 0),
    gap('Ich habe gestern Geld ___.', ['abgehoben', 'abheben', 'hebe ab'], 0, 'Dün para çektim.'),
    meaning('Geben Sie Ihre Geheimzahl ein.', ['Şifrenizi girin.', 'Şifrenizi söyleyin.', 'Şifrenizi değiştirin.'], 0),
    pick('`überweisen` ne demek?', ['havale etmek', 'para çekmek', 'hesap açmak'], 0, { lang: 'tr' }),
    situation('Kasada kartla ödemek istiyorsun.', ['Kann ich mit Karte bezahlen?', 'Kann ich mit Karte abheben?', 'Kann ich die Karte überweisen?'], 0),
    typeIn('Almanca yaz: bankamatik', ['Geldautomat', 'der Geldautomat'], { tr: 'bankamatik' }),
  ),
  summary: [
    '`das Konto` · `ein Konto eröffnen` · `die IBAN` · `der Kontoauszug`',
    '`Geld überweisen` (havale) · `Geld abheben` (çekmek): `Ich hebe Geld ab.` · `der Geldautomat`',
    '`die Geheimzahl` – **asla** kimseye söyleme!',
  ],
});

// ---------------------------------------------------------------------------
const briefAmt = lesson({
  id: 'a2-brief-amt',
  title: 'Resmî mektubu anlamak',
  goal: 'Resmî bir mektupta en önemli bilgileri bulmayı öğreneceksin: kimden, ne hakkında, ne zamana kadar.',
  intro: ['Resmî mektuplar uzun ve zor görünür. Ama her mektupta önce birkaç şeye bakmak yeter.', 'Bu derste bir mektubun önemli bölümlerini tanıyacaksın.'],
  words: [
    noun('absender', 'der', 'Absender', 'gönderen', { ok: 'apzendır', pl: 'Absender' }),
    noun('betreff', 'der', 'Betreff', 'konu (mektupta)', { ok: 'betref' }),
    noun('frist', 'die', 'Frist', 'süre / son tarih', { ok: 'frist', pl: 'Fristen' }),
    adv('spaetestens', 'spätestens', 'en geç', { ok: 'şpeetıstıns' }),
    noun('unterlagen', 'die', 'Unterlagen', 'belgeler', { ok: 'untırlaagın' }),
    verb('schicken', 'schicken', 'göndermek', { ok: 'şikın', forms: ['schicke', 'schickt', 'geschickt'] }),
    phrase('sehr-geehrte', 'Sehr geehrte Frau …', 'Sayın … Hanım', { ok: 'zeer geeırte frau' }),
    phrase('mit-freundlichen-gruessen', 'Mit freundlichen Grüßen', 'Saygılarımla', { ok: 'mit froyntlihın grüüsın' }),
  ],
  reuse: ['brief', 'datum', 'antrag', 'buergeramt'],
  skills: [{ id: 'brief-amt', title: 'Resmî mektubu anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Mektubun bölümleri',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['der Absender', 'gönderen (kimden?)'],
          ['das Datum', 'tarih'],
          ['der Betreff', 'konu (ne hakkında?)'],
          ['Sehr geehrte Frau …', 'Sayın … Hanım'],
          ['Mit freundlichen Grüßen', 'Saygılarımla'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Ne yapmam gerekiyor? Ne zamana kadar?',
      text: ['Resmî bir mektupta önce şunları ara: **kim** yazıyor (`der Absender`), **ne** istiyor (`der Betreff`), **ne zamana kadar** (`die Frist`, `bis spätestens`).'],
      examples: [
        { de: 'Bitte schicken Sie uns die Unterlagen bis spätestens 15. März.', tr: 'Lütfen belgeleri en geç 15 Mart’a kadar bize gönderin.' },
        { de: 'Die Frist ist zwei Wochen.', tr: 'Süre iki hafta.' },
      ],
      warn: 'Süreyi (`die Frist`) kaçırma! Anlamadığın bir mektup gelirse hemen birine göster: ailene, bir danışma merkezine (Beratungsstelle) ya da mektubu gönderen daireye sor.',
    },
  ],
  practice: ex(
    gap('Bitte schicken Sie die Unterlagen bis ___ Freitag.', ['spätestens', 'höchstens', 'sofort'], 0, 'Lütfen belgeleri en geç cumaya kadar gönderin.'),
    pick('Mektubun kimden geldiğini nerede görürsün?', ['der Absender', 'der Betreff', 'die Frist'], 0),
    pick('Mektubun ne hakkında olduğunu nerede görürsün?', ['der Betreff', 'der Absender', 'das Datum'], 0),
    meaning('Mit freundlichen Grüßen', ['Saygılarımla', 'Sayın', 'Teşekkürler'], 0),
    meaning('Die Frist ist zwei Wochen.', ['Süre iki hafta.', 'İki hafta tatil.', 'İki hafta önce.'], 0),
    match('Eşleştir.', [
      ['der Absender', 'gönderen'],
      ['der Betreff', 'konu'],
      ['die Frist', 'süre / son tarih'],
      ['die Unterlagen', 'belgeler'],
    ]),
    read(
      {
        title: 'Ein Brief vom Amt',
        text: [
          'Absender: Bürgeramt Köln',
          'Betreff: Ihr Antrag vom 3. Mai',
          'Sehr geehrte Frau Yılmaz,',
          'für Ihren Antrag brauchen wir noch Unterlagen: Ihren Reisepass und Ihre Versichertenkarte.',
          'Bitte schicken Sie die Unterlagen bis spätestens 20. Mai.',
          'Mit freundlichen Grüßen',
        ],
      },
      [
        { q: 'Mektup kimden?', opts: ['Bürgeramt’tan', 'Bankadan', 'Doktordan'], a: 0 },
        { q: 'Ne gönderilmeli?', opts: ['Pasaport ve sağlık kartı', 'Kira sözleşmesi', 'Hiçbir şey'], a: 0 },
        { q: 'Son tarih ne?', opts: ['20 Mayıs', '3 Mayıs', '20 Mart'], a: 0 },
      ],
    ),
    order('Bitte schicken Sie uns die Unterlagen.', 'Lütfen belgeleri bize gönderin.'),
    pick('Anlamadığın resmî bir mektup geldi. En iyisi ne?', ['Hemen birine gösteririm veya sorarım', 'Mektubu atarım', 'Süre bitince bakarım'], 0, { lang: 'tr' }),
    typeIn('Almanca yaz: en geç', ['spätestens'], { tr: 'en geç' }),
  ),
  review: ex(
    tf('Sehr geehrte Frau Kaya', true, { tr: 'Sayın Kaya Hanım' }),
    gap('Ich habe die Unterlagen ___.', ['geschickt', 'schicken', 'schickt'], 0, 'Belgeleri gönderdim.'),
  ),
  test: ex(
    translate('Saygılarımla', ['Mit freundlichen Grüßen', 'Sehr geehrte Frau', 'Danke schön'], 0),
    gap('Der ___ steht oben links.', ['Absender', 'Betreff', 'Frist'], 0, 'Gönderen sol üstte yazıyor.'),
    meaning('Bitte schicken Sie die Unterlagen bis spätestens Montag.', ['Lütfen belgeleri en geç pazartesiye kadar gönderin.', 'Lütfen belgeleri pazartesi getirin.', 'Belgeler pazartesi geldi.'], 0),
    pick('`die Frist` ne demek?', ['süre / son tarih', 'mektup', 'imza'], 0, { lang: 'tr' }),
    situation('Resmî bir mektuba nasıl başlarsın?', ['Sehr geehrte Frau Weber,', 'Hallo Frau Weber,', 'Tschüss Frau Weber,'], 0),
    typeIn('Almanca yaz: göndermek', ['schicken'], { tr: 'göndermek' }),
  ),
  summary: [
    'Önce bul: `der Absender` (kimden), `der Betreff` (konu), `die Frist` / `bis spätestens` (ne zamana kadar)',
    '`Sehr geehrte Frau …,` (Sayın) · `Mit freundlichen Grüßen` (Saygılarımla)',
    '`die Unterlagen schicken` = belgeleri göndermek · Anlamazsan hemen sor!',
  ],
});

// ---------------------------------------------------------------------------
const vertrag = lesson({
  id: 'a2-vertrag',
  title: 'Basit sözleşmeler',
  goal: 'Bir sözleşmede en önemli bilgileri anlamayı öğreneceksin: fiyat, süre, iptal.',
  intro: ['Telefon, internet, spor salonu… Almanya’da birçok şey için sözleşme yapılır.', 'Bu derste bir sözleşmeyi imzalamadan önce neye bakman gerektiğini öğreneceksin.'],
  words: [
    noun('vertrag', 'der', 'Vertrag', 'sözleşme', { ok: 'fertraak', pl: 'Verträge' }),
    verb('kuendigen', 'kündigen', '(sözleşmeyi) iptal etmek', { ok: 'kündigın', forms: ['kündige', 'kündigt', 'gekündigt'] }),
    noun('laufzeit', 'die', 'Laufzeit', 'süre (sözleşme)', { ok: 'lauftsayt' }),
    adj('monatlich', 'monatlich', 'aylık', { ok: 'moonatlih' }),
    noun('rechnung', 'die', 'Rechnung', 'fatura', { ok: 'rehnung', pl: 'Rechnungen' }),
    adj('automatisch', 'automatisch', 'kendiliğinden / otomatik', { ok: 'automaatiş' }),
    verb('verlaengern', 'verlängern', 'uzatmak', { ok: 'ferlengırn', forms: ['verlängert'] }),
    adv('vorher', 'vorher', 'önceden', { ok: 'foorheer' }),
  ],
  reuse: ['unterschreiben', 'kosten', 'monat', 'spaetestens'],
  skills: [{ id: 'vertrag', title: 'Sözleşme ve faturayı anlamak', type: 'reading' }],
  explain: [
    {
      title: 'İmzalamadan önce bak',
      text: ['Bir sözleşmede (`der Vertrag`) üç şeye bak: **Ne kadar?** (`monatlich`), **Ne kadar süre?** (`die Laufzeit`), **Nasıl iptal edilir?** (`kündigen`).'],
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['20 Euro monatlich', 'ayda 20 euro'],
          ['Laufzeit: 24 Monate', 'süre: 24 ay'],
          ['drei Monate vorher kündigen', 'üç ay önceden iptal etmek'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Dikkat: kendiliğinden uzar',
      examples: [
        { de: 'Der Vertrag verlängert sich automatisch.', tr: 'Sözleşme kendiliğinden uzar.' },
        { de: 'Ich möchte meinen Vertrag kündigen.', tr: 'Sözleşmemi iptal etmek istiyorum.' },
        { de: 'Die Rechnung kommt jeden Monat.', tr: 'Fatura her ay geliyor.' },
      ],
      warn: 'Kapıda, telefonda veya sokakta hemen sözleşme imzalama! Önce eve götür, oku ya da birine göster. Kapıda veya telefonda yapılan sözleşmeyi genelde 14 gün içinde geri alabilirsin (Widerruf).',
    },
    {
      title: 'Fatura',
      examples: [
        { de: 'Ich verstehe die Rechnung nicht.', tr: 'Faturayı anlamıyorum.' },
        { de: 'Bitte bezahlen Sie die Rechnung bis spätestens 30. Juni.', tr: 'Lütfen faturayı en geç 30 Haziran’a kadar ödeyin.' },
      ],
    },
  ],
  practice: ex(
    gap('Der Vertrag kostet 20 Euro ___.', ['monatlich', 'automatisch', 'vorher'], 0, 'Sözleşme aylık 20 euro.'),
    gap('Ich möchte meinen Vertrag ___.', ['kündigen', 'verlängert', 'monatlich'], 0, 'Sözleşmemi iptal etmek istiyorum.'),
    gap('Der Vertrag verlängert sich ___.', ['automatisch', 'monatlich', 'vorher'], 0, 'Sözleşme kendiliğinden uzar.'),
    meaning('Die Laufzeit ist 24 Monate.', ['Süre 24 ay.', 'Fiyat 24 euro.', '24 ay önce imzalandı.'], 0),
    meaning('Ich verstehe die Rechnung nicht.', ['Faturayı anlamıyorum.', 'Faturayı ödemiyorum.', 'Fatura gelmedi.'], 0),
    pick('Kapıda biri, hemen imzalaman için bir sözleşme gösteriyor. Ne yaparsın?', ['Hemen imzalamam, önce eve alıp okurum', 'Hemen imzalarım', 'Banka şifremi veririm'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['der Vertrag', 'sözleşme'],
      ['kündigen', 'iptal etmek'],
      ['die Rechnung', 'fatura'],
      ['monatlich', 'aylık'],
    ]),
    read(
      {
        title: 'Telefon sözleşmesi',
        text: ['Monatlich: 15 Euro', 'Laufzeit: 24 Monate', 'Der Vertrag verlängert sich automatisch um zwölf Monate.', 'Bitte drei Monate vorher kündigen.'],
      },
      [
        { q: 'Aylık ne kadar?', opts: ['15 €', '24 €', '12 €'], a: 0 },
        { q: 'Sözleşme kaç ay?', opts: ['24 ay', '12 ay', '3 ay'], a: 0 },
        { q: 'İptal etmezsen ne olur?', opts: ['12 ay uzar', 'Kendiliğinden biter', 'Ücretsiz olur'], a: 0 },
        { q: 'Ne kadar önceden iptal etmelisin?', opts: ['3 ay önceden', '1 hafta önceden', '24 ay önceden'], a: 0 },
      ],
    ),
    order('Ich möchte meinen Vertrag kündigen.', 'Sözleşmemi iptal etmek istiyorum.'),
    err('Ich habe den Vertrag gekündigen.', 4, 'gekündigt', 'Sözleşmeyi iptal ettim.', 'Geçmiş hâli: `gekündigt`.'),
    typeIn('Almanca yaz: fatura', ['Rechnung', 'die Rechnung'], { tr: 'fatura' }),
  ),
  review: ex(
    tf('Die Rechnung kommt jeden Monat.', true, { tr: 'Fatura her ay geliyor.' }),
    gap('Ich habe den Vertrag ___.', ['gekündigt', 'kündigen', 'kündige'], 0, 'Sözleşmeyi iptal ettim.'),
  ),
  test: ex(
    translate('Sözleşmemi iptal etmek istiyorum.', ['Ich möchte meinen Vertrag kündigen.', 'Ich möchte meinen Vertrag verlängern.', 'Ich möchte meinen Vertrag unterschreiben.'], 0),
    gap('Die ___ ist zwölf Monate.', ['Laufzeit', 'Rechnung', 'Vertrag'], 0, 'Süre on iki ay.'),
    meaning('Der Vertrag verlängert sich automatisch.', ['Sözleşme kendiliğinden uzar.', 'Sözleşme kendiliğinden biter.', 'Sözleşme çok pahalı.'], 0),
    pick('`monatlich` ne demek?', ['aylık', 'yıllık', 'günlük'], 0, { lang: 'tr' }),
    situation('Telefon şirketini arıyorsun. Sözleşmeni iptal etmek istiyorsun.', ['Ich möchte meinen Vertrag kündigen.', 'Ich möchte einen Vertrag.', 'Ich möchte die Rechnung.'], 0),
    typeIn('Almanca yaz: sözleşme', ['Vertrag', 'der Vertrag'], { tr: 'sözleşme' }),
  ),
  summary: [
    '`der Vertrag` · `monatlich` · `die Laufzeit` · `kündigen` (iptal etmek)',
    '`Der Vertrag verlängert sich automatisch.` – dikkat!',
    'Kapıda veya telefonda **hemen imzalama** · `die Rechnung` = fatura',
  ],
});

export const A2_CH7: ChapterDef = {
  id: 'a2-7',
  title: 'Resmî işler ve banka',
  description: 'Bürgeramt, banka, resmî mektuplar ve sözleşmeler.',
  topics: [{ id: 'a2-7-1', title: 'Resmî işler', lessons: [amt, bank, briefAmt, vertrag] }],
};
