// A2 – Bölüm 8: İş hayatı (Stellensuche, Kollegen, Schichtarbeit)
import type { ChapterDef } from '../../types';
import { adj, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const job = lesson({
  id: 'a2-job',
  title: 'İş aramak',
  goal: 'İş ilanlarını anlamayı ve bir işe başvurmanın temel cümlelerini öğreneceksin.',
  intro: ['Fırında satıcı, temizlik görevlisi, mutfak yardımcısı… İş ilanlarında hep benzer kelimeler var.', 'Bu derste ilanları okumayı ve iş görüşmesinin ilk cümlelerini öğreneceksin.'],
  words: [
    noun('stelle', 'die', 'Stelle', 'iş / pozisyon', { ok: 'ştele', pl: 'Stellen' }),
    noun('stellenanzeige', 'die', 'Stellenanzeige', 'iş ilanı', { ok: 'ştelınantsayge', pl: 'Stellenanzeigen' }),
    noun('bewerbung', 'die', 'Bewerbung', 'iş başvurusu', { ok: 'beverbung', pl: 'Bewerbungen' }),
    verb('sich-bewerben', 'sich bewerben', '(işe) başvurmak', { ok: 'zih beverbın', forms: ['bewerbe', 'bewirbt', 'beworben'] }),
    noun('lebenslauf', 'der', 'Lebenslauf', 'özgeçmiş (CV)', { ok: 'leebınslauf', pl: 'Lebensläufe' }),
    noun('erfahrung', 'die', 'Erfahrung', 'tecrübe', { ok: 'erfaarung', pl: 'Erfahrungen' }),
    noun('lohn', 'der', 'Lohn', 'ücret / maaş', { ok: 'loon', pl: 'Löhne' }),
    noun('vorstellungsgespraech', 'das', 'Vorstellungsgespräch', 'iş görüşmesi', { ok: 'foorştelungsgeşpreeh', pl: 'Vorstellungsgespräche' }),
    noun('reinigungskraft', 'die', 'Reinigungskraft', 'temizlik görevlisi', { ok: 'raynigungskraft', pl: 'Reinigungskräfte', cat: 'meslek' }),
  ],
  known: ['Deutschkenntnisse'],
  reuse: ['teilzeit', 'arbeiten', 'stunde', 'sofort'],
  skills: [{ id: 'job', title: 'İş aramak ve başvurmak', type: 'communication' }],
  explain: [
    {
      title: 'İş ilanı okumak',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['Wir suchen …', '… arıyoruz'],
          ['Teilzeit / Vollzeit', 'yarı zamanlı / tam zamanlı'],
          ['Erfahrung', 'tecrübe'],
          ['Deutschkenntnisse', 'Almanca bilgisi'],
          ['14 Euro pro Stunde', 'saat başı 14 euro'],
          ['ab sofort', 'hemen (başlangıç)'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Başvuru',
      text: [
        'Bir işe başvurmak: `sich bewerben`. Genelde bir **özgeçmiş** (`der Lebenslauf`) gönderirsin.',
        'Sonra seni bir **iş görüşmesine** (`das Vorstellungsgespräch`) çağırabilirler.',
      ],
      examples: [
        { de: 'Ich möchte mich für die Stelle bewerben.', tr: 'Bu işe başvurmak istiyorum.' },
        { de: 'Haben Sie Erfahrung?', tr: 'Tecrübeniz var mı?' },
        { de: 'Ich habe zehn Jahre als Köchin gearbeitet.', tr: 'On yıl aşçı olarak çalıştım.' },
      ],
      tip: '`bewerben` düzensizdir: `ich bewerbe mich`, ama `er / sie bewirbt sich` (e → i).',
    },
    {
      title: 'Görüşmede sık sorulanlar',
      examples: [
        { de: 'Wann können Sie anfangen?', tr: 'Ne zaman başlayabilirsiniz?' },
        { de: 'Ab sofort.', tr: 'Hemen.' },
        { de: 'Wie viel ist der Lohn pro Stunde?', tr: 'Saatlik ücret ne kadar?' },
      ],
    },
  ],
  practice: ex(
    gap('Wir suchen eine ___ in Teilzeit.', ['Reinigungskraft', 'Bewerbung', 'Erfahrung'], 0, 'Yarı zamanlı bir temizlik görevlisi arıyoruz.'),
    gap('Ich möchte mich für die Stelle ___.', ['bewerben', 'bewirbt', 'beworben'], 0, 'Bu işe başvurmak istiyorum.'),
    gap('Bitte schicken Sie Ihren ___.', ['Lebenslauf', 'Lohn', 'Erfahrung'], 0, 'Lütfen özgeçmişinizi gönderin.'),
    gap('Der Lohn ist 14 Euro ___ Stunde.', ['pro', 'für', 'ohne'], 0, 'Ücret saat başı 14 euro.'),
    meaning('Haben Sie Erfahrung?', ['Tecrübeniz var mı?', 'Vaktiniz var mı?', 'Belgeleriniz var mı?'], 0),
    meaning('Wann können Sie anfangen?', ['Ne zaman başlayabilirsiniz?', 'Ne zaman bitiriyorsunuz?', 'Saat kaçta çıkıyorsunuz?'], 0),
    situation('İş görüşmesinde hemen başlayabileceğini söyle.', ['Ab sofort.', 'Bis sofort.', 'Seit sofort.'], 0),
    match('Eşleştir.', [
      ['die Stelle', 'iş / pozisyon'],
      ['die Bewerbung', 'başvuru'],
      ['der Lebenslauf', 'özgeçmiş'],
      ['der Lohn', 'ücret'],
    ]),
    read(
      {
        title: 'Stellenanzeige',
        text: [
          'Bäckerei Schmidt sucht ab sofort eine Verkäuferin.',
          'Teilzeit, Montag bis Freitag, von sechs bis zwölf Uhr.',
          'Deutschkenntnisse: gut.',
          'Lohn: 14 Euro pro Stunde.',
          'Bitte rufen Sie uns an.',
        ],
      },
      [
        { q: 'Fırın kimi arıyor?', opts: ['Satıcı', 'Aşçı', 'Temizlik görevlisi'], a: 0 },
        { q: 'Çalışma saatleri ne?', opts: ['6–12', '8–16', '12–18'], a: 0 },
        { q: 'Saatlik ücret ne kadar?', opts: ['14 €', '12 €', '16 €'], a: 0 },
        { q: 'İş ne zaman başlıyor?', opts: ['Hemen', 'Bir ay sonra', 'Yılbaşında'], a: 0 },
      ],
    ),
    order('Ich möchte mich für die Stelle bewerben.', 'Bu işe başvurmak istiyorum.'),
    err('Er bewerbt sich für die Stelle.', 1, 'bewirbt', 'O bu işe başvuruyor.', '`bewerben`: `er bewirbt` (e → i).'),
    typeIn('Almanca yaz: tecrübe', ['Erfahrung', 'die Erfahrung'], { tr: 'tecrübe' }),
  ),
  review: ex(
    tf('Die Stelle ist ab sofort frei.', true, { tr: 'Pozisyon hemen boş.' }),
    gap('Ich habe ein ___ am Montag.', ['Vorstellungsgespräch', 'Lebenslauf', 'Lohn'], 0, 'Pazartesi bir iş görüşmem var.'),
  ),
  test: ex(
    translate('Bu işe başvurmak istiyorum.', ['Ich möchte mich für die Stelle bewerben.', 'Ich möchte die Stelle bewerben mich.', 'Ich bewerbe für die Stelle mich.'], 0),
    gap('Ich habe zehn Jahre als Köchin ___.', ['gearbeitet', 'arbeiten', 'arbeite'], 0, 'On yıl aşçı olarak çalıştım.'),
    meaning('Wir suchen eine Reinigungskraft in Vollzeit.', ['Tam zamanlı bir temizlik görevlisi arıyoruz.', 'Yarı zamanlı bir temizlik görevlisi arıyoruz.', 'Temizlik görevlisi aramıyoruz.'], 0),
    pick('`das Vorstellungsgespräch` ne demek?', ['iş görüşmesi', 'iş ilanı', 'özgeçmiş'], 0, { lang: 'tr' }),
    situation('İş görüşmesinde tecrüben soruluyor. Beş yıl satıcı olarak çalıştın.', ['Ich habe fünf Jahre als Verkäuferin gearbeitet.', 'Ich arbeite fünf Jahre Verkäuferin.', 'Ich habe fünf Jahre Verkäuferin gekauft.'], 0),
    typeIn('Almanca yaz: özgeçmiş', ['Lebenslauf', 'der Lebenslauf'], { tr: 'özgeçmiş' }),
  ),
  summary: [
    '`die Stellenanzeige` · `Wir suchen …` · `ab sofort` · `14 Euro pro Stunde`',
    '`sich bewerben` · `die Bewerbung` · `der Lebenslauf` · `das Vorstellungsgespräch`',
    '`Haben Sie Erfahrung?` – `Ich habe … Jahre als … gearbeitet.`',
  ],
});

// ---------------------------------------------------------------------------
const kollegen = lesson({
  id: 'a2-kollegen',
  title: 'İş arkadaşlarıyla',
  goal: 'İş yerinde kısa konuşmaları anlamayı ve yardım istemeyi öğreneceksin.',
  intro: ['Yeni bir işte ilk günler: kime “sen”, kime “siz” denir? Mola ne zaman? Bir şeyi anlamazsan ne yaparsın?', 'Bu derste iş arkadaşlarıyla günlük konuşmaları öğreneceksin.'],
  words: [
    verb('duzen', 'duzen', '“sen” diye hitap etmek', { ok: 'duutsın' }),
    verb('siezen', 'siezen', '“siz” diye hitap etmek', { ok: 'ziitsın' }),
    noun('kantine', 'die', 'Kantine', 'yemekhane (iş yerinde)', { ok: 'kantiine', pl: 'Kantinen' }),
    noun('mittagspause', 'die', 'Mittagspause', 'öğle arası', { ok: 'mitaakspauze', pl: 'Mittagspausen' }),
    noun('besprechung', 'die', 'Besprechung', 'toplantı', { ok: 'beşprehung', pl: 'Besprechungen' }),
    noun('aufgabe', 'die', 'Aufgabe', 'görev / iş', { ok: 'aufgaabe', pl: 'Aufgaben' }),
    verb('erklaeren', 'erklären', 'açıklamak', { ok: 'erkleerın', forms: ['erkläre', 'erklärt'] }),
    adj('nett', 'nett', 'nazik / iyi', { ok: 'net' }),
  ],
  reuse: ['kollege', 'chef', 'pause', 'zusammen'],
  skills: [{ id: 'kollegen', title: 'İş arkadaşlarıyla konuşmak', type: 'communication' }],
  explain: [
    {
      title: '`du` mu, `Sie` mi?',
      text: ['İşte genelde önce `Sie` kullanılır. Bazen iş arkadaşları “sen” demeyi teklif eder.'],
      examples: [
        { de: 'Wollen wir uns duzen?', tr: 'Birbirimize “sen” diyelim mi?' },
        { de: 'Gern! Ich bin Thomas.', tr: 'Memnuniyetle! Ben Thomas.' },
        { de: 'Den Chef siezen wir.', tr: 'Şefe “siz” diyoruz.' },
      ],
      tip: 'Emin değilsen `Sie` kullan. Bu her zaman kibardır.',
    },
    {
      title: 'Molada',
      examples: [
        { de: 'Gehen wir zusammen in die Kantine?', tr: 'Birlikte yemekhaneye gidelim mi?' },
        { de: 'Wann hast du Mittagspause?', tr: 'Öğle aran ne zaman?' },
        { de: 'Wie war dein Wochenende?', tr: 'Hafta sonun nasıldı?' },
      ],
    },
    {
      title: 'Yardım istemek',
      examples: [
        { de: 'Kannst du mir das erklären?', tr: 'Bunu bana açıklayabilir misin?' },
        { de: 'Was ist meine Aufgabe heute?', tr: 'Bugünkü görevim ne?' },
        { de: 'Um zehn Uhr haben wir eine Besprechung.', tr: 'Saat onda toplantımız var.' },
        { de: 'Meine Kollegen sind sehr nett.', tr: 'İş arkadaşlarım çok iyi.' },
      ],
    },
  ],
  practice: ex(
    situation('İş arkadaşın soruyor: “Wollen wir uns duzen?” Kabul ediyorsun.', ['Gern! Ich bin Ayşe.', 'Nein, danke.', 'Ich verstehe nicht.'], 0),
    gap('Gehen wir zusammen in die ___?', ['Kantine', 'Besprechung', 'Aufgabe'], 0, 'Birlikte yemekhaneye gidelim mi?'),
    gap('Kannst du mir das ___?', ['erklären', 'erklärt', 'erkläre'], 0, 'Bunu bana açıklayabilir misin?'),
    gap('Um zehn Uhr haben wir eine ___.', ['Besprechung', 'Kantine', 'Aufgabe'], 0, 'Saat onda toplantımız var.'),
    meaning('Meine Kollegen sind sehr nett.', ['İş arkadaşlarım çok iyi.', 'İş arkadaşlarım çok yorgun.', 'Şefim çok iyi.'], 0),
    meaning('Wie war dein Wochenende?', ['Hafta sonun nasıldı?', 'Hafta sonu ne yapıyorsun?', 'Hafta sonu çalışıyor musun?'], 0),
    pick('Yeni işindesin. Şefine nasıl hitap edersin?', ['mit „Sie“', 'mit „du“'], 0, { why: 'Emin değilsen her zaman `Sie`.' }),
    match('Eşleştir.', [
      ['die Kantine', 'yemekhane'],
      ['die Besprechung', 'toplantı'],
      ['die Aufgabe', 'görev'],
      ['die Mittagspause', 'öğle arası'],
    ]),
    read(
      {
        dialog: [
          { who: 'Thomas', de: 'Hallo, ich bin Thomas. Wollen wir uns duzen?' },
          { who: 'Ayşe', de: 'Gern! Ich bin Ayşe. Ich bin neu hier.' },
          { who: 'Thomas', de: 'Schön! Wann hast du Mittagspause?' },
          { who: 'Ayşe', de: 'Um zwölf Uhr.' },
          { who: 'Thomas', de: 'Ich auch. Gehen wir zusammen in die Kantine?' },
        ],
      },
      [
        { q: 'Thomas ne teklif ediyor?', opts: ['“Sen” diye konuşmayı', 'Onu eve bırakmayı', 'Vardiya değiştirmeyi'], a: 0 },
        { q: 'Ayşe’nin öğle arası ne zaman?', opts: ['12:00', '13:00', '11:00'], a: 0 },
        { q: 'Birlikte nereye gidiyorlar?', opts: ['Yemekhaneye', 'Parka', 'Toplantıya'], a: 0 },
      ],
    ),
    order('Kannst du mir das bitte erklären?', 'Bunu bana lütfen açıklayabilir misin?'),
    err('Kannst du mir das erklärst?', 4, 'erklären', 'Bunu bana açıklayabilir misin?', 'Modal fiille sondaki fiil değişmez: `erklären`.'),
    typeIn('Almanca yaz: toplantı', ['Besprechung', 'die Besprechung'], { tr: 'toplantı' }),
  ),
  review: ex(
    tf('Wir duzen uns.', true, { tr: 'Birbirimize “sen” diyoruz.' }),
    gap('Was ist meine ___ heute?', ['Aufgabe', 'Kantine', 'Kollege'], 0, 'Bugünkü görevim ne?'),
  ),
  test: ex(
    translate('Birbirimize “sen” diyelim mi?', ['Wollen wir uns duzen?', 'Wollen wir uns siezen?', 'Wollen wir duzen uns?'], 0),
    gap('Mein Kollege ist sehr ___.', ['nett', 'Aufgabe', 'Kantine'], 0, 'İş arkadaşım çok iyi.'),
    meaning('Was ist meine Aufgabe?', ['Görevim ne?', 'Toplantı ne zaman?', 'Yemekhane nerede?'], 0),
    pick('`erklären` ne demek?', ['açıklamak', 'anlamak', 'sormak'], 0, { lang: 'tr' }),
    situation('Bir işi anlamadın. İş arkadaşından açıklamasını iste.', ['Kannst du mir das erklären?', 'Kannst du mir das kaufen?', 'Kannst du mich duzen?'], 0),
    typeIn('Almanca yaz: yemekhane', ['Kantine', 'die Kantine'], { tr: 'yemekhane' }),
  ),
  summary: [
    '`Wollen wir uns duzen?` · Emin değilsen `Sie`',
    '`die Kantine` · `die Mittagspause` · `die Besprechung` · `die Aufgabe`',
    '`Kannst du mir das erklären?` · `Meine Kollegen sind nett.`',
  ],
});

// ---------------------------------------------------------------------------
const schicht = lesson({
  id: 'a2-schicht',
  title: 'Vardiya ve çalışma saatleri',
  goal: 'Vardiya kelimelerini, çalışma planını okumayı ve izin istemeyi öğreneceksin.',
  intro: ['Sabahçı mısın, akşamcı mı? Hastanede, fabrikada, markette birçok kişi vardiyalı çalışır.', 'Bu derste çalışma planını okumayı ve vardiya değiştirmeyi öğreneceksin.'],
  words: [
    noun('schicht', 'die', 'Schicht', 'vardiya', { ok: 'şiht', pl: 'Schichten' }),
    noun('fruehschicht', 'die', 'Frühschicht', 'sabah vardiyası', { ok: 'früüşiht' }),
    noun('spaetschicht', 'die', 'Spätschicht', 'akşam vardiyası', { ok: 'şpeetşiht' }),
    noun('nachtschicht', 'die', 'Nachtschicht', 'gece vardiyası', { ok: 'nahtşiht' }),
    noun('dienstplan', 'der', 'Dienstplan', 'çalışma planı', { ok: 'diinstplaan', pl: 'Dienstpläne' }),
    verb('tauschen', 'tauschen', 'değiştirmek (takas etmek)', { ok: 'tauşın', forms: ['tausche', 'tauscht', 'getauscht'] }),
    noun('ueberstunde', 'die', 'Überstunde', 'fazla mesai (saati)', { ok: 'üübırştunde', pl: 'Überstunden' }),
    phrase('frei-haben', 'frei haben', 'izinli olmak', { ok: 'fray haabın' }),
  ],
  reuse: ['arbeit', 'anfangen', 'feierabend', 'kollege'],
  skills: [{ id: 'schicht', title: 'Vardiya ve çalışma planı', type: 'communication' }],
  explain: [
    {
      title: 'Vardiyalar',
      table: {
        head: ['Almanca', 'Türkçe', 'saat'],
        rows: [
          ['die Frühschicht', 'sabah vardiyası', '6–14'],
          ['die Spätschicht', 'akşam vardiyası', '14–22'],
          ['die Nachtschicht', 'gece vardiyası', '22–6'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Çalışma planı ve izin',
      text: ['`der Dienstplan` (çalışma planı) hangi gün hangi vardiyada çalıştığını gösterir.'],
      examples: [
        { de: 'Am Montag habe ich Frühschicht.', tr: 'Pazartesi sabah vardiyam var.' },
        { de: 'Am Wochenende habe ich frei.', tr: 'Hafta sonu iznim var.' },
        { de: 'Kann ich am Freitag frei haben?', tr: 'Cuma günü izin alabilir miyim?' },
      ],
    },
    {
      title: 'Vardiya değiştirmek ve fazla mesai',
      examples: [
        { de: 'Können wir die Schicht tauschen?', tr: 'Vardiyayı değiştirebilir miyiz?' },
        { de: 'Ich habe am Dienstag Spätschicht. Kannst du für mich arbeiten?', tr: 'Salı akşam vardiyam var. Benim yerime çalışabilir misin?' },
        { de: 'Ich mache heute zwei Überstunden.', tr: 'Bugün iki saat fazla mesai yapıyorum.' },
      ],
    },
  ],
  practice: ex(
    gap('Am Montag habe ich ___. Ich fange um sechs Uhr an.', ['Frühschicht', 'Spätschicht', 'Nachtschicht'], 0, 'Pazartesi sabah vardiyam var. Saat altıda başlıyorum.'),
    gap('Können wir die Schicht ___?', ['tauschen', 'getauscht', 'tausche'], 0, 'Vardiyayı değiştirebilir miyiz?'),
    gap('Am Sonntag habe ich ___.', ['frei', 'Überstunde', 'Dienstplan'], 0, 'Pazar günü iznim var.'),
    gap('Ich mache heute zwei ___.', ['Überstunden', 'Schichten', 'Dienstpläne'], 0, 'Bugün iki saat fazla mesai yapıyorum.'),
    meaning('Wo ist der Dienstplan?', ['Çalışma planı nerede?', 'Şef nerede?', 'Vardiya ne zaman?'], 0),
    meaning('Ich arbeite in der Nachtschicht.', ['Gece vardiyasında çalışıyorum.', 'Sabah vardiyasında çalışıyorum.', 'Gece çalışmıyorum.'], 0),
    situation('Cuma günü doktor randevun var. Şefinden izin istiyorsun.', ['Kann ich am Freitag frei haben?', 'Kann ich am Freitag Überstunden machen?', 'Ich habe am Freitag Nachtschicht.'], 0),
    match('Eşleştir.', [
      ['die Frühschicht', 'sabah vardiyası'],
      ['die Spätschicht', 'akşam vardiyası'],
      ['die Nachtschicht', 'gece vardiyası'],
      ['die Überstunde', 'fazla mesai'],
    ]),
    read(
      {
        title: 'Dienstplan – Ayşe',
        text: ['Montag: Frühschicht (6–14 Uhr)', 'Dienstag: Frühschicht (6–14 Uhr)', 'Mittwoch: frei', 'Donnerstag: Spätschicht (14–22 Uhr)', 'Freitag: Spätschicht (14–22 Uhr)'],
      },
      [
        { q: 'Ayşe çarşamba çalışıyor mu?', opts: ['Hayır, izinli', 'Evet, sabah', 'Evet, akşam'], a: 0 },
        { q: 'Perşembe hangi vardiyada?', opts: ['Akşam vardiyası', 'Sabah vardiyası', 'Gece vardiyası'], a: 0 },
        { q: 'Pazartesi saat kaçta başlıyor?', opts: ['6:00', '14:00', '22:00'], a: 0 },
      ],
    ),
    order('Können wir am Dienstag die Schicht tauschen?', 'Salı günü vardiyayı değiştirebilir miyiz?'),
    err('Ich habe gestern zwei Überstunden gemachen.', 5, 'gemacht', 'Dün iki saat fazla mesai yaptım.', 'Geçmiş hâli: `gemacht`.'),
    typeIn('Almanca yaz: vardiya', ['Schicht', 'die Schicht'], { tr: 'vardiya' }),
  ),
  review: ex(
    tf('Am Wochenende habe ich frei.', true, { tr: 'Hafta sonu iznim var.' }),
    gap('Ich habe mit Thomas die Schicht ___.', ['getauscht', 'tauschen', 'tausche'], 0, 'Thomas’la vardiyayı değiştirdim.'),
  ),
  test: ex(
    translate('Vardiyayı değiştirebilir miyiz?', ['Können wir die Schicht tauschen?', 'Können wir die Schicht getauscht?', 'Können wir tauschen die Schicht?'], 0),
    gap('Die ___ fängt um zweiundzwanzig Uhr an.', ['Nachtschicht', 'Frühschicht', 'Mittagspause'], 0, 'Gece vardiyası saat yirmi ikide başlıyor.'),
    meaning('Kann ich am Montag frei haben?', ['Pazartesi izin alabilir miyim?', 'Pazartesi çalışabilir miyim?', 'Pazartesi boş musun?'], 0),
    pick('`der Dienstplan` ne demek?', ['çalışma planı', 'iş ilanı', 'maaş'], 0, { lang: 'tr' }),
    situation('İş arkadaşın senden onun yerine çalışmanı istiyor. Kabul ediyorsun.', ['Ja, ich kann für dich arbeiten.', 'Nein, ich habe keine Zeit.', 'Ich habe Nachtschicht gemacht.'], 0),
    typeIn('Almanca yaz: fazla mesai', ['Überstunde', 'die Überstunde', 'Überstunden'], { tr: 'fazla mesai' }),
  ),
  summary: [
    '`die Frühschicht` · `die Spätschicht` · `die Nachtschicht` · `der Dienstplan`',
    '`die Schicht tauschen` (vardiya değiştirmek) · `frei haben` (izinli olmak)',
    '`Überstunden machen` (fazla mesai yapmak) · `Kann ich am Freitag frei haben?`',
  ],
});

export const A2_CH8: ChapterDef = {
  id: 'a2-8',
  title: 'İş hayatı',
  description: 'İş aramak, iş arkadaşları, vardiya ve çalışma planı.',
  topics: [{ id: 'a2-8-1', title: 'İş', lessons: [job, kollegen, schicht] }],
};
