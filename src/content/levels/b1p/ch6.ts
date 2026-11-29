// B1+ – Bölüm 6: Çok parçalı görevler (Szenario Umzug, Szenario Arzt und Versicherung)
import type { ChapterDef } from '../../types';
import { compare, err, ex, gap, match, meaning, noun, order, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const mixUmzug = lesson({
  id: 'b1p-mix1',
  title: 'Karma görev: taşınma',
  goal: 'Taşınmayla ilgili görevleri bir arada çözeceksin: ev ilanı, e-posta, kira sözleşmesi ve adres kaydı.',
  intro: [
    'Bu bir **karma görev**: Bir hikâye boyunca öğrendiğin her şeyi bir arada kullanacaksın.',
    'Yılmaz ailesi yeni bir eve taşınıyor. Onlara adım adım yardım et!',
  ],
  words: [
    noun('umzug', 'der', 'Umzug', 'taşınma', { pl: 'Umzüge', ok: 'umtsuuk' }),
    noun('umzugskarton', 'der', 'Umzugskarton', 'taşınma kolisi', { pl: 'Umzugskartons', ok: 'umtsuukskarton' }),
    noun('moebel', 'die', 'Möbel', 'mobilya', { pl: '-', ok: 'möbıl' }),
    noun('schluesseluebergabe', 'die', 'Schlüsselübergabe', 'anahtar teslimi', { pl: 'Schlüsselübergaben', ok: 'şlüsılüübırgaabe' }),
    verb('sich-ummelden', 'sich ummelden', 'adres değişikliğini bildirmek', { ok: 'zih ummeldın', forms: ['melde mich um', 'umgemeldet', 'ummelden'] }),
  ],
  known: ['Monatsmieten', 'mitzuteilen', 'Kopie', 'letzten'],
  reuse: ['besichtigung', 'kaution', 'vermieter', 'adresse', 'buergeramt', 'sich-interessieren'],
  skills: [{ id: 'mix-umzug', title: 'Karma görev: taşınma', type: 'communication' }],
  explain: [
    {
      title: 'Adım 1: ev ilanı',
      examples: [{ de: '3 Zi., 75 m², 850 Euro warm, ab 1. Mai frei', tr: '3 oda, 75 m², ısınma dahil 850 avro, 1 Mayıs’tan itibaren boş' }],
      tip: 'A2’deki kısaltmaları hatırla: `Zi.` = oda, `warm` = ısınma dahil.',
    },
    {
      title: 'Adım 2: ev sahibine e-posta',
      examples: [
        { de: 'Sehr geehrter Herr Wagner, ich interessiere mich für die Wohnung in der Gartenstraße.', tr: 'Sayın Bay Wagner, Gartenstraße’deki daireyle ilgileniyorum.' },
        { de: 'Wäre eine Besichtigung am Samstag möglich?', tr: 'Cumartesi günü evi görmek mümkün olur mu?' },
      ],
    },
    {
      title: 'Adım 3: sözleşme ve anahtar',
      examples: [
        { de: 'Die Kaution beträgt zwei Monatsmieten.', tr: 'Depozito iki aylık kira.' },
        { de: 'Die Schlüsselübergabe ist am 30. April.', tr: 'Anahtar teslimi 30 Nisan’da.' },
      ],
    },
    {
      title: 'Adım 4: taşınma ve kayıt',
      examples: [
        { de: 'Die Nachbarn helfen beim Umzug.', tr: 'Komşular taşınmaya yardım ediyor.' },
        { de: 'Innerhalb von zwei Wochen müssen Sie sich beim Bürgeramt ummelden.', tr: 'İki hafta içinde Bürgeramt’ta adres değişikliğinizi bildirmelisiniz.' },
        { de: 'Vergessen Sie nicht, der Bank und der Krankenkasse die neue Adresse mitzuteilen.', tr: 'Bankaya ve sağlık sigortasına yeni adresi bildirmeyi unutmayın.' },
      ],
    },
  ],
  practice: ex(
    read({ title: 'Ev ilanı', text: ['Schöne Wohnung in der Gartenstraße', '3 Zi., 75 m², Balkon, 2. Stock', '850 Euro warm, Kaution: 2 Monatsmieten', 'Ab 1. Mai frei', 'Besichtigung: Samstag, 10 bis 12 Uhr', 'Telefon: 0221 45 67 89'] }, [
      { q: 'Dairede kaç oda var?', opts: ['3', '2', '4'], a: 0 },
      { q: 'Isınma dahil kira ne kadar?', opts: ['850 avro', '750 avro', '75 avro'], a: 0 },
      { q: 'Daire ne zaman boş?', opts: ['1 Mayıs’tan itibaren', '1 Mart’tan itibaren', 'Hemen'], a: 0 },
      { q: 'Evi ne zaman görebilirsin?', opts: ['Cumartesi 10–12 arası', 'Pazar 10–12 arası', 'Her gün'], a: 0 },
    ]),
    situation('Ev sahibine kibarca evi görmek istediğini yazıyorsun.', ['Wäre eine Besichtigung am Samstag möglich?', 'Ich komme am Samstag, tschüss!', 'Geben Sie mir die Wohnung!'], 0),
    gap('Ich ___ mich für die Wohnung.', ['interessiere', 'interessiert', 'interessieren'], 0, 'Daireyle ilgileniyorum.'),
    gap('Die Kaution ___ zwei Monatsmieten.', ['beträgt', 'betragen', 'bezahlt'], 0, 'Depozito iki aylık kira.'),
    gap('Wir brauchen viele ___ für den Umzug.', ['Umzugskartons', 'Kautionen', 'Besichtigungen'], 0, 'Taşınma için çok sayıda koliye ihtiyacımız var.'),
    meaning('Die Schlüsselübergabe ist am 30. April.', ['Anahtar teslimi 30 Nisan’da.', 'Anahtar 30 Nisan’da kayboldu.', 'Kira 30 Nisan’da ödenmeli.'], 0),
    meaning('Innerhalb von zwei Wochen müssen Sie sich beim Bürgeramt ummelden.', ['İki hafta içinde Bürgeramt’ta adres değişikliğinizi bildirmelisiniz.', 'İki hafta sonra taşınmalısınız.', 'Bürgeramt iki hafta kapalı.'], 0),
    pick('Taşındıktan sonra yeni adresini kimlere bildirmelisin?', ['Bürgeramt’a, bankaya, sağlık sigortasına', 'Sadece komşulara', 'Kimseye'], 0, { lang: 'tr' }),
    compare(['Ich interessiere mich für die Wohnung.', 'Ich interessiere mich an die Wohnung.'], 0, { why: '`sich interessieren für` + Akkusativ.' }),
    translate('Komşular taşınmaya yardım ediyor.', ['Die Nachbarn helfen beim Umzug.', 'Die Nachbarn helfen den Umzug.', 'Die Nachbarn helfen mit Umzug.'], 0),
    match('Eşleştir.', [
      ['Umzug', 'taşınma'],
      ['Möbel', 'mobilya'],
      ['Kaution', 'depozito'],
      ['Besichtigung', 'evi görmek'],
    ]),
    order('Wäre eine Besichtigung am Samstag möglich?', 'Cumartesi evi görmek mümkün olur mu?'),
    err('Ich interessiere mich für der Wohnung.', 4, 'die', 'Daireyle ilgileniyorum.', '`für` + Akkusativ: `die Wohnung`.'),
    read({ title: 'Ev sahibinden cevap', text: ['Sehr geehrte Frau Yılmaz,', 'vielen Dank für Ihre E-Mail.', 'Die Besichtigung ist am Samstag um 11 Uhr möglich.', 'Bitte bringen Sie eine Kopie von Ihrem Arbeitsvertrag und Ihre letzten drei Lohnabrechnungen mit.', 'Mit freundlichen Grüßen', 'Klaus Wagner'] }, [
      { q: 'Evi görme ne zaman?', opts: ['Cumartesi saat 11’de', 'Cumartesi saat 10’da', 'Pazar saat 11’de'], a: 0 },
      { q: 'Bayan Yılmaz neleri getirmeli?', opts: ['İş sözleşmesinin kopyasını ve son üç maaş bordrosunu', 'Pasaportunu ve bir fotoğraf', 'Eski kira sözleşmesini'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “taşınma”', ['Umzug'], { de: 'Der ___ ist am Samstag.', tr: 'Taşınma cumartesi.' }),
  ),
  review: ex(
    tf('Wir brauchen viele Umzugskartons.', true, { tr: 'Çok sayıda taşınma kolisine ihtiyacımız var.' }),
    gap('Nach dem Umzug muss ich mich beim Bürgeramt ___.', ['ummelden', 'umgemeldet', 'melde'], 0, 'Taşındıktan sonra Bürgeramt’ta adres değişikliğimi bildirmeliyim.'),
  ),
  test: ex(
    meaning('850 Euro warm', ['ısınma dahil 850 avro', 'ısınma hariç 850 avro', 'sıcak su için 850 avro'], 0),
    gap('Wäre eine ___ am Samstag möglich?', ['Besichtigung', 'Kaution', 'Möbel'], 0, 'Cumartesi evi görmek mümkün olur mu?'),
    translate('Yeni adresi bankaya bildirmeliyim.', ['Ich muss der Bank die neue Adresse mitteilen.', 'Ich muss die Bank die neue Adresse mitteilen.', 'Ich muss der Bank die neue Adresse mitgeteilt.'], 0),
    pick('Taşındıktan sonra adres değişikliği ne zamana kadar bildirilmeli?', ['İki hafta içinde', 'Bir yıl içinde', 'Hiç gerekmez'], 0, { lang: 'tr' }),
    compare(['Die Nachbarn helfen beim Umzug.', 'Die Nachbarn helfen bei Umzug.'], 0),
    typeIn('Kelimeyi yaz: “mobilya”', ['Möbel'], { de: 'Die ___ sind schon in der neuen Wohnung.', tr: 'Mobilyalar zaten yeni evde.' }),
  ),
  summary: [
    'İlan → `Ich interessiere mich für die Wohnung.` → `Wäre eine Besichtigung möglich?`',
    'Sözleşme: `die Kaution`, `die Schlüsselübergabe` · Taşınma: `der Umzug`, `die Möbel`, `die Umzugskartons`',
    'Sonra: iki hafta içinde `sich beim Bürgeramt ummelden` · bankaya ve sigortaya yeni adresi bildir',
  ],
});

// ---------------------------------------------------------------------------
const mixArzt = lesson({
  id: 'b1p-mix2',
  title: 'Karma görev: doktor ve sigorta',
  goal: 'Doktor ve sigortayla ilgili görevleri bir arada çözeceksin: randevu, form, uzman doktor, iş yeri ve sigorta.',
  intro: [
    'İkinci karma görev: Hatice’nin sırtı ağrıyor. Randevudan sigorta mektubuna kadar her adımda ona yardım et!',
    'Bu derste A2 ve B1’de öğrendiğin sağlık kelimelerini bir arada kullanacaksın.',
  ],
  words: [
    noun('facharzt', 'der', 'Facharzt', 'uzman doktor', { pl: 'Fachärzte', ok: 'fahartst' }),
    noun('fragebogen', 'der', 'Fragebogen', 'soru formu', { pl: 'Fragebögen', ok: 'fraagıboogın' }),
    noun('krankengymnastik', 'die', 'Krankengymnastik', 'fizik tedavi', { pl: '-', ok: 'krankıngümnastik' }),
    noun('zuzahlung', 'die', 'Zuzahlung', 'katkı payı (hastanın ödediği)', { pl: 'Zuzahlungen', ok: 'tsuutsaalung' }),
    noun('notaufnahme', 'die', 'Notaufnahme', 'acil servis', { pl: '-', ok: 'nootaufnaame' }),
  ],
  known: ['starke', 'starken', 'regelmäßig', 'verschrieben'],
  reuse: ['versichertenkarte', 'ueberweisung', 'rezept', 'allergie', 'krankmeldung', 'arbeitgeber', 'krankenkasse'],
  skills: [{ id: 'mix-arzt', title: 'Karma görev: doktor ve sigorta', type: 'communication' }],
  explain: [
    {
      title: 'Adım 1: randevu',
      examples: [
        { de: 'Praxis Doktor Becker, guten Tag!', tr: 'Doktor Becker muayenehanesi, iyi günler!' },
        { de: 'Ich habe seit einer Woche starke Rückenschmerzen. Ich brauche einen Termin.', tr: 'Bir haftadır sırtım çok ağrıyor. Bir randevuya ihtiyacım var.' },
        { de: 'Können Sie heute um 15 Uhr kommen?', tr: 'Bugün saat 15’te gelebilir misiniz?' },
      ],
      warn: 'Çok acil bir durumda: **112** ya da hastanede `die Notaufnahme` (acil servis).',
    },
    {
      title: 'Adım 2: form',
      text: ['Bir muayenehaneye ilk kez gidiyorsan bir **form** (`der Fragebogen`) doldurursun: adın, adresin, hastalıkların, ilaçların, alerjilerin.'],
      examples: [
        { de: 'Nehmen Sie regelmäßig Medikamente?', tr: 'Düzenli olarak ilaç alıyor musunuz?' },
        { de: 'Haben Sie Allergien?', tr: 'Alerjiniz var mı?' },
      ],
    },
    {
      title: 'Adım 3: uzman ve fizik tedavi',
      examples: [
        { de: 'Ich gebe Ihnen eine Überweisung zum Facharzt.', tr: 'Size uzman doktora sevk veriyorum.' },
        { de: 'Sie bekommen auch ein Rezept für Krankengymnastik.', tr: 'Fizik tedavi için de bir reçete alıyorsunuz.' },
      ],
    },
    {
      title: 'Adım 4: iş ve sigorta',
      examples: [
        { de: 'Ich schreibe Sie für eine Woche krank.', tr: 'Size bir haftalık rapor veriyorum.' },
        { de: 'Bitte schicken Sie die Krankmeldung an Ihren Arbeitgeber.', tr: 'Lütfen hastalık bildirimini işvereninize gönderin.' },
        { de: 'Für die Krankengymnastik bezahlen Sie eine Zuzahlung von 10 Euro.', tr: 'Fizik tedavi için 10 avro katkı payı ödüyorsunuz.' },
      ],
      tip: 'Katkı paylarına (`die Zuzahlung`) çok para ödüyorsan sağlık sigortana sor: Belli bir sınırdan sonra muafiyet mümkün olabilir.',
    },
  ],
  practice: ex(
    read({ title: 'Telefonda', dialog: [
      { who: 'Praxis', de: 'Praxis Doktor Becker, guten Tag!' },
      { who: 'Hatice', de: 'Guten Tag, hier ist Hatice Demir. Ich habe seit einer Woche Rückenschmerzen.' },
      { who: 'Praxis', de: 'Sind die Schmerzen sehr stark?' },
      { who: 'Hatice', de: 'Ja, ich kann nicht gut schlafen.' },
      { who: 'Praxis', de: 'Können Sie heute um 15 Uhr kommen? Bringen Sie bitte Ihre Versichertenkarte mit.' },
      { who: 'Hatice', de: 'Ja, das passt. Vielen Dank!' },
    ] }, [
      { q: 'Hatice’nin sorunu ne?', opts: ['Bir haftadır sırt ağrısı', 'Diş ağrısı', 'Ateş'], a: 0 },
      { q: 'Randevu ne zaman?', opts: ['Bugün saat 15’te', 'Yarın saat 15’te', 'Bir hafta sonra'], a: 0 },
      { q: 'Ne getirmeli?', opts: ['Sigorta kartını', 'Pasaportunu', 'İlaçlarını'], a: 0 },
    ]),
    gap('Ich gebe Ihnen eine Überweisung zum ___.', ['Facharzt', 'Fragebogen', 'Arbeitgeber'], 0, 'Size uzman doktora sevk veriyorum.'),
    gap('Bitte füllen Sie den ___ aus.', ['Fragebogen', 'Facharzt', 'Arbeitgeber'], 0, 'Lütfen formu doldurun.'),
    gap('Für die Krankengymnastik bezahlen Sie eine ___ von 10 Euro.', ['Zuzahlung', 'Kaution', 'Mahnung'], 0, 'Fizik tedavi için 10 avro katkı payı ödüyorsunuz.'),
    meaning('Ich schreibe Sie für eine Woche krank.', ['Size bir haftalık rapor veriyorum.', 'Bir hafta sonra gelin.', 'Bir hafta hastaydınız.'], 0),
    meaning('Haben Sie Allergien?', ['Alerjiniz var mı?', 'Ağrınız var mı?', 'Sigortanız var mı?'], 0),
    situation('Gece göğsünde çok şiddetli bir ağrı var. Ne yaparsın?', ['Ich rufe 112 an.', 'Ich warte bis Montag.', 'Ich schreibe eine E-Mail an die Praxis.'], 0),
    pick('`die Notaufnahme` ne demek?', ['acil servis', 'uzman doktor', 'randevu'], 0, { lang: 'tr' }),
    pick('Doktor sana bir haftalık rapor verdi. İşverenine ne göndermelisin?', ['Hastalık bildirimini (Krankmeldung)', 'Maaş bordrosunu', 'Kira sözleşmesini'], 0, { lang: 'tr' }),
    compare(['Ich habe seit einer Woche Rückenschmerzen.', 'Ich habe vor einer Woche Rückenschmerzen.'], 0, { why: 'Ağrı hâlâ devam ediyor → `seit`.' }),
    translate('Bir randevuya ihtiyacım var.', ['Ich brauche einen Termin.', 'Ich brauche ein Termin.', 'Ich brauche einem Termin.'], 0),
    match('Eşleştir.', [
      ['Facharzt', 'uzman doktor'],
      ['Krankengymnastik', 'fizik tedavi'],
      ['Zuzahlung', 'katkı payı'],
      ['Notaufnahme', 'acil servis'],
    ]),
    order('Bitte bringen Sie Ihre Versichertenkarte mit.', 'Lütfen sigorta kartınızı getirin.'),
    err('Ich habe seit eine Woche Rückenschmerzen.', 3, 'einer', 'Bir haftadır sırtım ağrıyor.', '`seit` + Dativ: `seit einer Woche`.'),
    read({ title: 'Sigortadan mektup', text: ['Ihre Krankenkasse', 'Sehr geehrte Frau Demir,', 'Ihr Arzt hat Ihnen sechs Termine Krankengymnastik verschrieben.', 'Für die Krankengymnastik bezahlen Sie eine Zuzahlung von 10 Euro pro Termin.', 'Bitte bezahlen Sie in der Praxis.', 'Mit freundlichen Grüßen'] }, [
      { q: 'Hatice kaç kez fizik tedaviye gidecek?', opts: ['Altı kez', 'On kez', 'Bir kez'], a: 0 },
      { q: 'Her seferinde ne kadar ödeyecek?', opts: ['10 avro', '6 avro', '60 avro'], a: 0 },
      { q: 'Nerede ödeyecek?', opts: ['Muayenehanede', 'Bankada', 'Sigortada'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “uzman doktor”', ['Facharzt'], { de: 'Ich habe eine Überweisung zum ___.', tr: 'Uzman doktora sevkim var.' }),
  ),
  review: ex(
    tf('Bitte bringen Sie Ihre Versichertenkarte mit.', true, { tr: 'Lütfen sigorta kartınızı getirin.' }),
    gap('Bitte füllen Sie den ___ aus.', ['Fragebogen', 'Facharzt', 'Zuzahlung'], 0, 'Lütfen formu doldurun.'),
  ),
  test: ex(
    gap('Bei starken Schmerzen in der Nacht gehen Sie in die ___.', ['Notaufnahme', 'Krankengymnastik', 'Zuzahlung'], 0, 'Gece şiddetli ağrıda acil servise gidin.'),
    meaning('Sie bekommen ein Rezept für Krankengymnastik.', ['Fizik tedavi için bir reçete alıyorsunuz.', 'Fizik tedavi gerekmiyor.', 'Reçeteyi kaybettiniz.'], 0),
    translate('Bir haftadır sırtım ağrıyor.', ['Ich habe seit einer Woche Rückenschmerzen.', 'Ich habe vor einer Woche Rückenschmerzen.', 'Ich hatte seit eine Woche Rückenschmerzen.'], 0),
    pick('`die Zuzahlung` ne demek?', ['Hastanın ödediği katkı payı', 'Doktorun maaşı', 'Sigorta kartı'], 0, { lang: 'tr' }),
    compare(['Können Sie heute kommen?', 'Können Sie kommen heute?'], 0),
    typeIn('Kelimeyi yaz: “acil servis”', ['Notaufnahme'], { de: 'Wo ist die ___?', tr: 'Acil servis nerede?' }),
  ),
  summary: [
    'Randevu: `Ich habe seit … Schmerzen. Ich brauche einen Termin.` · Acil: 112 / `die Notaufnahme`',
    'Muayenehanede: `der Fragebogen` · `die Überweisung zum Facharzt` · `das Rezept für Krankengymnastik`',
    'Sonra: `die Krankmeldung` işverene · `die Zuzahlung` (katkı payı) – çok ödüyorsan sigortana sor',
  ],
});

export const B1P_CH6: ChapterDef = {
  id: 'b1p-6',
  title: 'Çok parçalı görevler',
  description: 'Taşınma ve doktor–sigorta senaryoları: birçok beceriyi aynı anda kullanmak.',
  topics: [{ id: 'b1p-6-1', title: 'Karma görevler', lessons: [mixUmzug, mixArzt] }],
};
