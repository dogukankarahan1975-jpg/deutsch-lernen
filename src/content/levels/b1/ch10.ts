// B1 – Bölüm 10: Sağlık ve sigorta (Arztbriefe und Befunde, Versicherungen)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const arztbrief = lesson({
  id: 'b1-arztbrief',
  title: 'Doktor yazılarını anlamak',
  goal: 'Basit doktor yazılarını, tahlil sonuçlarını ve hastane belgelerini anlamayı öğreneceksin.',
  intro: [
    'Doktordan ya da hastaneden yazılar gelir: tahlil sonucu, sevk, ilaç planı, kontrol randevusu.',
    'Bu derste bu yazılardaki en önemli kelimeleri öğreneceksin. Önemli: Anlamadığın bir şeyi mutlaka doktora sor!',
  ],
  words: [
    noun('befund', 'der', 'Befund', 'tahlil / muayene sonucu', { pl: 'Befunde', ok: 'befunt' }),
    noun('diagnose', 'die', 'Diagnose', 'teşhis', { pl: 'Diagnosen', ok: 'diagnooze' }),
    noun('untersuchung', 'die', 'Untersuchung', 'muayene, tetkik', { pl: 'Untersuchungen', ok: 'untırzuuhung' }),
    noun('blut', 'das', 'Blut', 'kan', { pl: '-', ok: 'bluut', em: '🩸' }),
    adj('normal', 'normal', 'normal', { ok: 'normaal' }),
    adj('erhoeht', 'erhöht', 'yüksek (normalden)', { ok: 'erhööt' }),
    noun('kontrolle', 'die', 'Kontrolle', 'kontrol', { pl: 'Kontrollen', ok: 'kontrole' }),
  ],
  known: ['Blutwerte', 'Blutzucker', 'Monaten'],
  reuse: ['blutdruck', 'nuechtern', 'hausarzt', 'ueberweisung', 'tablette'],
  skills: [{ id: 'arztbrief', title: 'Doktor yazılarını ve sonuçları anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Doktor yazılarında sık kelimeler',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['der Befund', 'tahlil / muayene sonucu'],
          ['die Diagnose', 'teşhis'],
          ['die Untersuchung', 'muayene, tetkik'],
          ['die Überweisung', 'sevk (başka doktora)'],
          ['die Kontrolle', 'kontrol'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Kan tahlili',
      examples: [
        { de: 'Die Blutwerte sind normal.', tr: 'Kan değerleri normal.' },
        { de: 'Der Blutzucker ist leicht erhöht.', tr: 'Kan şekeri biraz yüksek.' },
        { de: 'Bitte kommen Sie morgen nüchtern.', tr: 'Lütfen yarın aç karnına gelin.' },
      ],
      tip: '`leicht erhöht` = biraz yüksek · `nüchtern` = aç karnına (kahvaltı yapmadan).',
    },
    {
      title: 'Sonuç ve kontrol',
      examples: [
        { de: 'Die Untersuchung war ohne Befund.', tr: 'Muayenede bir sorun bulunmadı.' },
        { de: 'In drei Monaten machen wir eine Kontrolle.', tr: 'Üç ay sonra kontrol yapacağız.' },
      ],
      warn: 'Dikkat: `ohne Befund` **iyi** bir haberdir: hiçbir sorun bulunmadı!',
    },
    {
      title: 'Hastaneden çıkarken',
      examples: [
        { de: 'Sie dürfen nach Hause gehen.', tr: 'Eve gidebilirsiniz.' },
        { de: 'Bitte nehmen Sie die Tabletten zweimal am Tag.', tr: 'Lütfen ilaçları günde iki kez alın.' },
        { de: 'Bitte gehen Sie in einer Woche zu Ihrem Hausarzt.', tr: 'Lütfen bir hafta sonra aile doktorunuza gidin.' },
      ],
      tip: 'Anlamadığın her şeyi sor: `Was bedeutet das?` = Bu ne demek?',
    },
  ],
  practice: ex(
    gap('Die Blutwerte sind ___.', ['normal', 'beschädigt', 'gefährlich'], 0, 'Kan değerleri normal.'),
    gap('Der Blutzucker ist leicht ___.', ['erhöht', 'normal', 'gesund'], 0, 'Kan şekeri biraz yüksek.'),
    gap('Bitte kommen Sie morgen ___.', ['nüchtern', 'krank', 'müde'], 0, 'Lütfen yarın aç karnına gelin.'),
    gap('In drei Monaten machen wir eine ___.', ['Kontrolle', 'Diagnose', 'Lieferung'], 0, 'Üç ay sonra kontrol yapacağız.'),
    meaning('Die Untersuchung war ohne Befund.', ['Muayenede bir sorun bulunmadı.', 'Muayene yapılmadı.', 'Muayenede bir hastalık bulundu.'], 0),
    meaning('Der Befund ist da.', ['Sonuç çıktı.', 'Doktor burada.', 'Sonuç kötü.'], 0),
    meaning('Bitte gehen Sie in einer Woche zu Ihrem Hausarzt.', ['Lütfen bir hafta sonra aile doktorunuza gidin.', 'Aile doktorunuz bir hafta tatilde.', 'Lütfen hemen hastaneye gidin.'], 0),
    pick('`ohne Befund` ne demek?', ['Hiçbir sorun bulunmadı (iyi haber)', 'Sonuç kayboldu', 'Ciddi bir hastalık var'], 0, { lang: 'tr' }),
    situation('Doktorun yazısında bir kelimeyi anlamadın. Ne sorarsın?', ['Was bedeutet das?', 'Wo ist das?', 'Wie viel kostet das?'], 0),
    compare(['Die Blutwerte sind normal.', 'Die Blutwerte ist normal.'], 0, { why: 'Çoğul (`die Blutwerte`) → `sind`.' }),
    translate('Teşhis ne?', ['Was ist die Diagnose?', 'Wo ist die Diagnose?', 'Wer ist die Diagnose?'], 0),
    match('Eşleştir.', [
      ['Befund', 'sonuç'],
      ['Diagnose', 'teşhis'],
      ['Untersuchung', 'muayene'],
      ['erhöht', 'yüksek'],
    ]),
    order('Der Blutzucker ist leicht erhöht.', 'Kan şekeri biraz yüksek.'),
    err('Bitte kommen Sie morgen nüchtern zu Untersuchung.', 5, 'zur', 'Lütfen yarın muayeneye aç karnına gelin.', '`zu` + `der` = `zur`: `zur Untersuchung`.'),
    read({ title: 'Doktor yazısı', text: ['Praxis Doktor Becker', 'Befund für Frau Hatice Yılmaz', 'Blutdruck: leicht erhöht', 'Blutzucker: normal', 'Diagnose: Der Blutdruck ist zu hoch.', 'Medikament: eine Tablette am Morgen', 'Kontrolle: in vier Wochen'] }, [
      { q: 'Hatice’nin tansiyonu nasıl?', opts: ['Biraz yüksek', 'Normal', 'Çok düşük'], a: 0 },
      { q: 'Kan şekeri nasıl?', opts: ['Normal', 'Yüksek', 'Düşük'], a: 0 },
      { q: 'İlacı ne zaman almalı?', opts: ['Sabahları bir tablet', 'Akşamları iki tablet', 'Sadece ağrı olunca'], a: 0 },
      { q: 'Ne zaman kontrole gitmeli?', opts: ['Dört hafta sonra', 'Dört gün sonra', 'Hemen'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “teşhis”', ['Diagnose'], { de: 'Was ist die ___?', tr: 'Teşhis ne?' }),
  ),
  review: ex(
    tf('Die Blutwerte sind normal.', true, { tr: 'Kan değerleri normal.' }),
    gap('Der Blutdruck ist leicht ___.', ['erhöht', 'nüchtern', 'beschädigt'], 0, 'Tansiyon biraz yüksek.'),
  ),
  test: ex(
    gap('Die ___ war ohne Befund.', ['Untersuchung', 'Lieferung', 'Mahnung'], 0, 'Muayenede bir sorun bulunmadı.'),
    meaning('Der Blutzucker ist leicht erhöht.', ['Kan şekeri biraz yüksek.', 'Kan şekeri normal.', 'Kan şekeri çok düşük.'], 0),
    translate('Üç ay sonra kontrol yapacağız.', ['In drei Monaten machen wir eine Kontrolle.', 'Vor drei Monaten machten wir eine Kontrolle.', 'Seit drei Monaten machen wir eine Kontrolle.'], 0),
    pick('`nüchtern` ne demek?', ['aç karnına', 'hasta', 'yorgun'], 0, { lang: 'tr' }),
    pick('`die Diagnose` ne demek?', ['teşhis', 'ilaç', 'randevu'], 0, { lang: 'tr' }),
    typeIn('Kelimeyi yaz: “normal”', ['normal'], { de: 'Die Blutwerte sind ___.', tr: 'Kan değerleri normal.' }),
  ),
  summary: [
    '`der Befund` = sonuç · `die Diagnose` = teşhis · `die Untersuchung` = muayene · `die Kontrolle` = kontrol',
    '`normal` · `leicht erhöht` = biraz yüksek · `nüchtern` = aç karnına · `ohne Befund` = sorun yok (iyi haber!)',
    'Anlamadığını sor: `Was bedeutet das?`',
  ],
});

// ---------------------------------------------------------------------------
const versicherung = lesson({
  id: 'b1-versicherung',
  title: 'Sigorta',
  goal: 'Önemli sigortaları ve sigorta mektuplarındaki kelimeleri öğreneceksin: `der Beitrag`, `der Schaden`, `melden`.',
  intro: [
    'Almanya’da birçok sigorta vardır: sağlık sigortası, sorumluluk sigortası, ev eşyası sigortası …',
    'Bu derste en önemli sigortaları ve sigorta yazılarındaki kelimeleri öğreneceksin.',
  ],
  words: [
    noun('versicherung', 'die', 'Versicherung', 'sigorta', { pl: 'Versicherungen', ok: 'ferzihırung' }),
    noun('krankenkasse', 'die', 'Krankenkasse', 'sağlık sigortası (kurum)', { pl: 'Krankenkassen', ok: 'krankınkase' }),
    noun('haftpflicht', 'die', 'Haftpflichtversicherung', 'sorumluluk sigortası', { pl: '-', ok: 'haftpflihtferzihırung' }),
    adj('versichert', 'versichert', 'sigortalı', { ok: 'ferzihırt' }),
    noun('beitrag', 'der', 'Beitrag', 'prim (her ay ödenen para)', { pl: 'Beiträge', ok: 'baytraak' }),
    noun('schaden', 'der', 'Schaden', 'hasar, zarar', { pl: 'Schäden', ok: 'şaadın' }),
    verb('melden', 'melden', 'bildirmek (resmî)', { ok: 'meldın', forms: ['melde', 'meldet', 'gemeldet'] }),
  ],
  known: ['Hausratversicherung', 'abgebucht', 'Monaten'],
  reuse: ['versichertenkarte', 'vertrag', 'kuendigen', 'konto'],
  skills: [{ id: 'versicherung', title: 'Sigorta türleri ve sigorta mektupları', type: 'vocab' }],
  explain: [
    {
      title: 'Önemli sigortalar',
      table: {
        head: ['Almanca', 'Türkçe', 'ne için?'],
        rows: [
          ['die Krankenkasse', 'sağlık sigortası', 'doktor, hastane, ilaç'],
          ['die Haftpflichtversicherung', 'sorumluluk sigortası', 'başkasına zarar verirsen'],
          ['die Hausratversicherung', 'ev eşyası sigortası', 'hırsızlık, yangın, su'],
        ],
        deCols: [0],
      },
      tip: 'Sağlık sigortası Almanya’da **zorunludur**. Sorumluluk sigortası zorunlu değildir ama çok önerilir.',
    },
    {
      title: 'Sigortalı olmak ve prim',
      examples: [
        { de: 'Ich bin bei einer Krankenkasse versichert.', tr: 'Bir sağlık sigortasında sigortalıyım.' },
        { de: 'Der Beitrag kostet 15 Euro im Monat.', tr: 'Prim ayda 15 avro.' },
        { de: 'Der Beitrag wird jeden Monat vom Konto abgebucht.', tr: 'Prim her ay hesaptan çekilir.' },
      ],
      tip: '`versichert sein` = sigortalı olmak · `der Beitrag` = her ay ödenen para (prim).',
    },
    {
      title: 'Hasar bildirmek',
      text: ['Bir **hasar** olursa (örneğin bir şeyi kırdıysan) sigortaya **hemen** bildirmen gerekir:'],
      examples: [
        { de: 'Ich möchte einen Schaden melden.', tr: 'Bir hasar bildirmek istiyorum.' },
        { de: 'Mein Sohn hat beim Nachbarn eine Lampe kaputt gemacht.', tr: 'Oğlum komşunun lambasını kırdı.' },
        { de: 'Bitte schicken Sie uns Fotos vom Schaden.', tr: 'Lütfen bize hasarın fotoğraflarını gönderin.' },
      ],
      tip: 'Hasarı **hemen** bildir ve fotoğraf çek. Faturaları sakla.',
    },
    {
      title: 'Sigortadan mektup',
      examples: [
        { de: 'Ihr Beitrag steigt ab Januar um 2 Euro.', tr: 'Priminiz ocaktan itibaren 2 avro artıyor.' },
        { de: 'Sie können den Vertrag mit drei Monaten Frist kündigen.', tr: 'Sözleşmeyi üç ay önceden haber vererek iptal edebilirsiniz.' },
      ],
      tip: 'Sigortayı iptal ederken (`kündigen`) **süreye** dikkat et.',
    },
  ],
  practice: ex(
    gap('Ich bin bei einer Krankenkasse ___.', ['versichert', 'verletzt', 'verkauft'], 0, 'Bir sağlık sigortasında sigortalıyım.'),
    gap('Der ___ kostet 15 Euro im Monat.', ['Beitrag', 'Schaden', 'Befund'], 0, 'Prim ayda 15 avro.'),
    gap('Ich möchte einen Schaden ___.', ['melden', 'meldet', 'gemeldet'], 0, 'Bir hasar bildirmek istiyorum.'),
    gap('Bitte schicken Sie uns Fotos vom ___.', ['Schaden', 'Beitrag', 'Vertrag'], 0, 'Lütfen bize hasarın fotoğraflarını gönderin.'),
    meaning('Ihr Beitrag steigt ab Januar um 2 Euro.', ['Priminiz ocaktan itibaren 2 avro artıyor.', 'Priminiz ocakta 2 avro düşüyor.', 'Ocakta sadece 2 avro ödeyeceksiniz.'], 0),
    meaning('Der Beitrag wird jeden Monat vom Konto abgebucht.', ['Prim her ay hesaptan çekilir.', 'Primi her ay elden ödersiniz.', 'Prim bir kere ödenir.'], 0),
    meaning('Mein Sohn hat beim Nachbarn eine Lampe kaputt gemacht.', ['Oğlum komşunun lambasını kırdı.', 'Oğlum komşuya bir lamba aldı.', 'Komşu oğlumun lambasını kırdı.'], 0),
    pick('Başkasının eşyasına zarar verirsen hangi sigorta öder?', ['die Haftpflichtversicherung', 'die Krankenkasse', 'der Beitrag'], 0),
    situation('Sigortayı arıyorsun. Bir hasar bildirmek istiyorsun.', ['Guten Tag, ich möchte einen Schaden melden.', 'Guten Tag, ich möchte einen Schaden kaufen.', 'Guten Tag, ich habe einen Beitrag gemacht.'], 0),
    compare(['Ich bin versichert.', 'Ich habe versichert.'], 0, { why: '`versichert sein` = sigortalı olmak → `Ich bin versichert.`' }),
    translate('Bir hasar bildirmek istiyorum.', ['Ich möchte einen Schaden melden.', 'Ich möchte einen Schaden machen.', 'Ich möchte einen Schaden bezahlen.'], 0),
    match('Eşleştir.', [
      ['Versicherung', 'sigorta'],
      ['Beitrag', 'prim'],
      ['Schaden', 'hasar'],
      ['melden', 'bildirmek'],
    ]),
    order('Ich möchte einen Schaden melden.', 'Bir hasar bildirmek istiyorum.'),
    err('Ich habe bei der Krankenkasse versichert.', 1, 'bin', 'Sağlık sigortasında sigortalıyım.', '`versichert sein` → `Ich bin …`'),
    read({ title: 'Sigortadan mektup', text: ['Ihre Haftpflichtversicherung', 'Sehr geehrte Frau Kaya,', 'Sie haben uns am 4. Juni einen Schaden gemeldet.', 'Bitte schicken Sie uns noch Fotos vom Schaden und die Rechnung.', 'Wir bezahlen den Schaden, wenn wir die Unterlagen haben.', 'Ab Januar steigt Ihr Beitrag um 2 Euro im Monat.', 'Mit freundlichen Grüßen'] }, [
      { q: 'Bayan Kaya ne zaman hasar bildirdi?', opts: ['4 Haziran’da', '4 Ocak’ta', 'Henüz bildirmedi'], a: 0 },
      { q: 'Sigorta ne istiyor?', opts: ['Fotoğrafları ve faturayı', 'Kimlik kartını', 'Yeni bir sözleşme'], a: 0 },
      { q: 'Ocaktan itibaren ne değişiyor?', opts: ['Prim ayda 2 avro artıyor', 'Sigorta bitiyor', 'Prim düşüyor'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “sigorta”', ['Versicherung'], { de: 'Ich brauche eine ___.', tr: 'Bir sigortaya ihtiyacım var.' }),
  ),
  review: ex(
    tf('Ich bin bei einer Krankenkasse versichert.', true, { tr: 'Bir sağlık sigortasında sigortalıyım.' }),
    gap('Bitte ___ Sie den Schaden sofort.', ['melden', 'meldet', 'gemeldet'], 0, 'Lütfen hasarı hemen bildirin.'),
  ),
  test: ex(
    gap('Der ___ steigt um 2 Euro.', ['Beitrag', 'Schaden', 'Befund'], 0, 'Prim 2 avro artıyor.'),
    meaning('Ich möchte einen Schaden melden.', ['Bir hasar bildirmek istiyorum.', 'Bir hasar yapmak istiyorum.', 'Bir sigorta almak istiyorum.'], 0),
    translate('Bir sağlık sigortasında sigortalı olmak zorunludur.', ['Man muss bei einer Krankenkasse versichert sein.', 'Man kann bei einer Krankenkasse versichert sein.', 'Man darf nicht bei einer Krankenkasse versichert sein.'], 0),
    pick('`der Schaden` ne demek?', ['hasar, zarar', 'prim', 'sigorta'], 0, { lang: 'tr' }),
    compare(['Der Beitrag wird abgebucht.', 'Der Beitrag werden abgebucht.'], 0),
    typeIn('Kelimeyi yaz: “hasar”', ['Schaden'], { de: 'Ich möchte einen ___ melden.', tr: 'Bir hasar bildirmek istiyorum.' }),
  ),
  summary: [
    '`die Versicherung` = sigorta · `die Krankenkasse` (zorunlu) · `die Haftpflichtversicherung` (başkasına verilen zarar)',
    '`versichert sein` = sigortalı olmak · `der Beitrag` = prim · `wird abgebucht` = hesaptan çekilir',
    '`einen Schaden melden` = hasar bildirmek – hemen bildir, fotoğraf çek, faturaları sakla',
  ],
});

export const B1_CH10: ChapterDef = {
  id: 'b1-10',
  title: 'Sağlık ve sigorta',
  description: 'Doktor yazıları, tahlil sonuçları ve sigortalar.',
  topics: [{ id: 'b1-10-1', title: 'Sağlık ve sigorta', lessons: [arztbrief, versicherung] }],
};
