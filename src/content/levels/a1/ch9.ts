// A1 – Bölüm 9: Vücut ve sağlık (Körper, Schmerzen, Arzt, Apotheke)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const koerper = lesson({
  id: 'a1-koerper',
  title: 'Vücudumuz',
  goal: 'Vücudun bölümlerinin adlarını öğreneceksin: baş, göz, el, bacak…',
  intro: ['Doktorda neyin ağrıdığını söyleyebilmek için vücudun bölümlerini bilmek gerekir.', 'Bu derste en önemli vücut kelimelerini öğreneceksin.'],
  words: [
    noun('koerper', 'der', 'Körper', 'vücut', { ok: 'körpır', em: '🧍', pl: 'Körper', cat: 'vucut' }),
    noun('kopf', 'der', 'Kopf', 'baş / kafa', { ok: 'kopf', em: '👤', pl: 'Köpfe', cat: 'vucut' }),
    noun('auge', 'das', 'Auge', 'göz', { ok: 'auge', em: '👁️', pl: 'Augen', cat: 'vucut' }),
    noun('ohr', 'das', 'Ohr', 'kulak', { ok: 'oor', em: '👂', pl: 'Ohren', cat: 'vucut' }),
    noun('nase', 'die', 'Nase', 'burun', { ok: 'naaze', em: '👃', pl: 'Nasen', cat: 'vucut' }),
    noun('mund', 'der', 'Mund', 'ağız', { ok: 'munt', em: '👄', pl: 'Münder', cat: 'vucut' }),
    noun('zahn', 'der', 'Zahn', 'diş', { ok: 'tsaan', em: '🦷', pl: 'Zähne', cat: 'vucut' }),
    noun('hand', 'die', 'Hand', 'el', { ok: 'hant', em: '✋', pl: 'Hände', cat: 'vucut' }),
    noun('arm', 'der', 'Arm', 'kol', { ok: 'arm', em: '💪', pl: 'Arme', cat: 'vucut' }),
    noun('bein', 'das', 'Bein', 'bacak', { ok: 'bayn', em: '🦵', pl: 'Beine', cat: 'vucut' }),
  ],
  known: ['Füße'],
  reuse: ['fuss', 'mein', 'meine'],
  skills: [{ id: 'koerper', title: 'Vücudun bölümleri', type: 'vocab' }],
  explain: [
    {
      title: 'Vücudumuz',
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['baş', 'der Kopf'],
          ['göz', 'das Auge'],
          ['kulak', 'das Ohr'],
          ['burun', 'die Nase'],
          ['ağız', 'der Mund'],
          ['diş', 'der Zahn'],
          ['el', 'die Hand'],
          ['kol', 'der Arm'],
          ['bacak', 'das Bein'],
          ['ayak', 'der Fuß'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'İki tane: çoğul',
      text: ['Gözler, kulaklar, eller… İkişer tane olan bölümleri çoğul söyleriz. Çoğulda artikel hep `die`.'],
      table: {
        head: ['bir', 'iki'],
        rows: [
          ['das Auge', 'die Augen'],
          ['das Ohr', 'die Ohren'],
          ['die Hand', 'die Hände'],
          ['das Bein', 'die Beine'],
          ['der Fuß', 'die Füße'],
          ['der Zahn', 'die Zähne'],
        ],
        deCols: [0, 1],
      },
    },
    {
      title: '`mein` mi, `meine` mi?',
      text: ['`der` ve `das` kelimelerde `mein`, `die` kelimelerde ve çoğulda `meine`.'],
      examples: [
        { de: 'mein Kopf', tr: 'başım' },
        { de: 'mein Bein', tr: 'bacağım' },
        { de: 'meine Hand', tr: 'elim' },
        { de: 'meine Augen', tr: 'gözlerim' },
      ],
    },
  ],
  practice: ex(
    pick('👂 Bu ne?', ['das Ohr', 'das Auge', 'die Nase'], 0),
    pick('👃 Bu ne?', ['die Nase', 'der Mund', 'das Ohr'], 0),
    gap('Ich habe zwei ___.', ['Augen', 'Nase', 'Mund'], 0, 'İki gözüm var.'),
    gap('___ Hand', ['meine', 'mein', 'meinen'], 0, 'elim'),
    meaning('mein Kopf', ['başım', 'kolum', 'ağzım'], 0),
    match('Eşleştir.', [
      ['der Arm', 'kol'],
      ['das Bein', 'bacak'],
      ['die Hand', 'el'],
      ['der Mund', 'ağız'],
    ]),
    read({ text: ['Das ist Ali. Er ist ein Baby.', 'Er hat zwei Augen und zwei Ohren.', 'Seine Hände sind klein.', 'Er hat noch keine Zähne.'] }, [
      { q: 'Ali’nin elleri nasıl?', opts: ['Küçük', 'Büyük', 'Soğuk'], a: 0 },
      { q: 'Ali’nin dişi var mı?', opts: ['Hayır, henüz yok', 'Evet, iki tane var'], a: 0 },
    ]),
    order('Ich habe zwei Hände.', 'İki elim var.'),
    err('Ich habe zwei Auge.', 3, 'Augen', 'İki gözüm var.', 'Çoğul: `das Auge` → `die Augen`.'),
    typeIn('Almanca yaz: baş', ['Kopf', 'der Kopf'], { tr: 'baş / kafa' }),
  ),
  review: ex(
    tf('das Bein', true, { tr: 'bacak' }),
    gap('Das Baby hat zwei ___.', ['Füße', 'Fuß', 'Kopf'], 0, 'Bebeğin iki ayağı var.'),
  ),
  test: ex(
    pick('`der Mund` ne demek?', ['ağız', 'burun', 'göz'], 0, { lang: 'tr' }),
    gap('Ich habe zwei ___.', ['Ohren', 'Ohr', 'Kopf'], 0, 'İki kulağım var.'),
    translate('elim', ['meine Hand', 'mein Hand', 'meinen Hand'], 0),
    meaning('Er hat zwei Beine.', ['Onun iki bacağı var.', 'Onun iki kolu var.', 'Onun iki ayağı var.'], 0),
    pick('🦷 Bu ne?', ['der Zahn', 'der Arm', 'die Hand'], 0),
    typeIn('Almanca yaz: el', ['Hand', 'die Hand'], { tr: 'el' }),
  ),
  summary: [
    '`der Kopf`, `das Auge`, `das Ohr`, `die Nase`, `der Mund`, `der Zahn`, `die Hand`, `der Arm`, `das Bein`, `der Fuß`',
    'Çoğul: `die Augen`, `die Ohren`, `die Hände`, `die Beine`, `die Füße`, `die Zähne`',
    '`mein Kopf` – `meine Hand` – `meine Augen`',
  ],
});

// ---------------------------------------------------------------------------
const schmerzen = lesson({
  id: 'a1-schmerzen',
  title: 'Ağrı ve hastalık',
  goal: 'Neyin ağrıdığını ve hangi hastalığın olduğunu söylemeyi öğreneceksin.',
  intro: ['Başın mı ağrıyor? Ateşin mi var? Bunu doktora ve eczacıya söyleyebilmek çok önemli.', 'Bu derste ağrıyı ve hastalıkları anlatmayı öğreneceksin.'],
  words: [
    noun('schmerz', 'der', 'Schmerz', 'ağrı', { ok: 'şmerts', pl: 'Schmerzen', syn: 'agri' }),
    phrase('tut-weh', 'tut weh', 'ağrıyor', { ok: 'tuut vee', syn: 'agri' }),
    noun('bauch', 'der', 'Bauch', 'karın', { ok: 'bauh', pl: 'Bäuche', cat: 'vucut' }),
    noun('hals', 'der', 'Hals', 'boğaz / boyun', { ok: 'hals', pl: 'Hälse', cat: 'vucut' }),
    noun('ruecken', 'der', 'Rücken', 'sırt', { ok: 'rükın', pl: 'Rücken', cat: 'vucut' }),
    noun('fieber', 'das', 'Fieber', 'ateş (hastalık)', { ok: 'fiibır', em: '🌡️' }),
    noun('husten', 'der', 'Husten', 'öksürük', { ok: 'huustın', em: '😷' }),
    noun('schnupfen', 'der', 'Schnupfen', 'nezle', { ok: 'şnupfın', em: '🤧' }),
  ],
  known: ['Kopfschmerzen', 'Bauchschmerzen', 'Halsschmerzen', 'Zahnschmerzen', 'Rückenschmerzen'],
  reuse: ['kopf', 'zahn', 'hand', 'krank', 'haben'],
  skills: [{ id: 'schmerzen', title: 'Ağrı ve hastalığı anlatmak', type: 'communication' }],
  explain: [
    {
      title: '`Ich habe …schmerzen`',
      text: ['Ağrıyı anlatmanın kolay yolu: vücut bölümü + `Schmerzen`.'],
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['Başım ağrıyor.', 'Ich habe Kopfschmerzen.'],
          ['Karnım ağrıyor.', 'Ich habe Bauchschmerzen.'],
          ['Boğazım ağrıyor.', 'Ich habe Halsschmerzen.'],
          ['Dişim ağrıyor.', 'Ich habe Zahnschmerzen.'],
          ['Sırtım ağrıyor.', 'Ich habe Rückenschmerzen.'],
        ],
        deCols: [1],
      },
      tip: '`Kopf` + `Schmerzen` = `Kopfschmerzen`. Almancada kelimeler birleşip yeni kelime olur.',
    },
    {
      title: '`… tut weh`',
      text: ['Bir başka yol: `Mein … tut weh.` = …m ağrıyor.'],
      examples: [
        { de: 'Mein Kopf tut weh.', tr: 'Başım ağrıyor.' },
        { de: 'Mein Bauch tut weh.', tr: 'Karnım ağrıyor.' },
        { de: 'Meine Hand tut weh.', tr: 'Elim ağrıyor.' },
      ],
      warn: '`die` kelimelerde `meine`: `Meine Hand tut weh.`',
    },
    {
      title: 'Hastalıklar',
      examples: [
        { de: 'Ich habe Fieber.', tr: 'Ateşim var.' },
        { de: 'Ich habe Husten.', tr: 'Öksürüğüm var.' },
        { de: 'Ich habe Schnupfen.', tr: 'Nezleyim.' },
        { de: 'Ich bin krank.', tr: 'Hastayım.' },
      ],
      tip: 'Almancada burada `haben` kullanılır: `Ich habe Fieber.` (Kelime kelime: Ateşe sahibim.)',
    },
  ],
  practice: ex(
    gap('Ich habe ___.', ['Kopfschmerzen', 'Kopf', 'Schmerz'], 0, 'Başım ağrıyor.'),
    gap('Mein Bauch tut ___.', ['weh', 'gut', 'krank'], 0, 'Karnım ağrıyor.'),
    gap('___ Hand tut weh.', ['Meine', 'Mein', 'Meinen'], 0, 'Elim ağrıyor.'),
    meaning('Ich habe Halsschmerzen.', ['Boğazım ağrıyor.', 'Başım ağrıyor.', 'Sırtım ağrıyor.'], 0),
    meaning('Ich habe Fieber.', ['Ateşim var.', 'Öksürüğüm var.', 'Çok yorgunum.'], 0),
    situation('Dişin çok ağrıyor. Doktora ne dersin?', ['Ich habe Zahnschmerzen.', 'Ich habe Rückenschmerzen.', 'Ich habe Hunger.'], 0),
    pick('🌡️ 39 °C. Neyin var?', ['Fieber', 'Husten', 'Hunger'], 0),
    match('Eşleştir.', [
      ['der Bauch', 'karın'],
      ['der Hals', 'boğaz'],
      ['der Rücken', 'sırt'],
      ['der Husten', 'öksürük'],
    ]),
    read({ text: ['Mehmet ist krank.', 'Er hat Fieber und Husten.', 'Sein Kopf tut weh.', 'Heute arbeitet er nicht.'] }, [
      { q: 'Mehmet’in nesi var?', opts: ['Ateşi ve öksürüğü var', 'Dişi ağrıyor', 'Karnı ağrıyor'], a: 0 },
      { q: 'Mehmet’in neresi ağrıyor?', opts: ['Başı', 'Sırtı', 'Eli'], a: 0 },
      { q: 'Mehmet bugün çalışıyor mu?', opts: ['Hayır', 'Evet'], a: 0 },
    ]),
    order('Mein Kopf tut weh.', 'Başım ağrıyor.'),
    err('Mein Hand tut weh.', 0, 'Meine', 'Elim ağrıyor.', '`die Hand` → `meine Hand`.'),
    typeIn('Almanca yaz: ateş (hastalık)', ['Fieber', 'das Fieber'], { tr: 'ateş (hastalık)' }),
  ),
  review: ex(
    tf('Ich habe Rückenschmerzen.', true, { tr: 'Sırtım ağrıyor.' }),
    gap('Ich habe ___ und Schnupfen.', ['Husten', 'Hals', 'Bauch'], 0, 'Öksürüğüm ve nezlem var.'),
  ),
  test: ex(
    pick('`der Rücken` ne demek?', ['sırt', 'karın', 'boğaz'], 0, { lang: 'tr' }),
    translate('Karnım ağrıyor.', ['Ich habe Bauchschmerzen.', 'Ich habe Bauch.', 'Ich bin Bauchschmerzen.'], 0),
    gap('Mein Hals tut ___.', ['weh', 'Fieber', 'krank'], 0, 'Boğazım ağrıyor.'),
    meaning('Er hat Husten.', ['Onun öksürüğü var.', 'Onun ateşi var.', 'O çok yorgun.'], 0),
    compare(['Meine Hand tut weh.', 'Mein Hand tut weh.'], 0),
    typeIn('Almanca yaz: öksürük', ['Husten', 'der Husten'], { tr: 'öksürük' }),
  ),
  summary: [
    '`Ich habe Kopfschmerzen / Bauchschmerzen / Halsschmerzen / Zahnschmerzen / Rückenschmerzen.`',
    '`Mein Kopf tut weh.` – `Meine Hand tut weh.`',
    '`Ich habe Fieber / Husten / Schnupfen.`',
  ],
});

// ---------------------------------------------------------------------------
const arzt = lesson({
  id: 'a1-arzt',
  title: 'Doktorda',
  goal: 'Doktordaki kısa konuşmaları anlamayı ve şikâyetini söylemeyi öğreneceksin.',
  intro: ['Doktora gitmek bazen heyecanlıdır. Ama birkaç cümleyle kendini anlatabilirsin.', 'Bu derste resepsiyonda ve doktorla yapılan kısa konuşmaları öğreneceksin.'],
  words: [
    noun('arzt', 'der', 'Arzt', 'doktor (erkek)', { ok: 'artst', em: '👨‍⚕️', pl: 'Ärzte' }),
    noun('wartezimmer', 'das', 'Wartezimmer', 'bekleme odası', { ok: 'vartetsimır', pl: 'Wartezimmer' }),
    noun('versichertenkarte', 'die', 'Versichertenkarte', 'sağlık sigortası kartı', { ok: 'ferzihırtınkarte', em: '💳', pl: 'Versichertenkarten' }),
    phrase('was-fehlt-ihnen', 'Was fehlt Ihnen?', 'Neyiniz var? / Şikâyetiniz ne?', { ok: 'vas feelt iinın' }),
    phrase('seit-wann', 'Seit wann?', 'Ne zamandan beri?', { ok: 'zayt van' }),
    adv('gestern', 'gestern', 'dün', { ok: 'gestırn' }),
    adj('gesund', 'gesund', 'sağlıklı', { ok: 'gezunt' }),
    phrase('gute-besserung', 'Gute Besserung!', 'Geçmiş olsun!', { ok: 'guute besırung' }),
  ],
  known: ['Ärztin'],
  reuse: ['krank', 'termin', 'doktor', 'praxis'],
  skills: [{ id: 'arzt', title: 'Doktorda konuşmak', type: 'communication' }],
  explain: [
    {
      title: 'Resepsiyonda',
      examples: [
        { de: '– Guten Tag. Ich habe einen Termin um zehn Uhr.', tr: '– İyi günler. Saat onda randevum var.' },
        { de: '– Ihre Versichertenkarte, bitte.', tr: '– Sigorta kartınız, lütfen.' },
        { de: '– Bitte warten Sie im Wartezimmer.', tr: '– Lütfen bekleme odasında bekleyin.' },
      ],
    },
    {
      title: 'Doktorla',
      examples: [
        { de: '– Was fehlt Ihnen?', tr: '– Neyiniz var?' },
        { de: '– Ich habe Fieber und Kopfschmerzen.', tr: '– Ateşim ve baş ağrım var.' },
        { de: '– Seit wann?', tr: '– Ne zamandan beri?' },
        { de: '– Seit gestern.', tr: '– Dünden beri.' },
        { de: '– Gute Besserung!', tr: '– Geçmiş olsun!' },
      ],
      tip: '`Seit Montag` = pazartesiden beri, `seit gestern` = dünden beri.',
    },
    {
      title: '`der Arzt` / `die Ärztin`',
      text: ['Erkek doktor `der Arzt`, kadın doktor `die Ärztin`. `der Doktor` da denir.'],
      examples: [
        { de: 'Ich gehe zum Arzt.', tr: 'Doktora gidiyorum.' },
        { de: 'Die Ärztin ist sehr gut.', tr: 'Kadın doktor çok iyi.' },
      ],
      tip: '`krank` = hasta, `gesund` = sağlıklı.',
    },
  ],
  practice: ex(
    situation('Doktorun resepsiyonundasın. Saat onda randevun var.', ['Guten Tag, ich habe einen Termin um zehn Uhr.', 'Guten Tag, ich bin zehn Uhr.', 'Guten Tag, wo ist zehn Uhr?'], 0),
    meaning('Was fehlt Ihnen?', ['Neyiniz var?', 'Ne istiyorsunuz?', 'Nerelisiniz?'], 0),
    meaning('Gute Besserung!', ['Geçmiş olsun!', 'İyi günler!', 'İyi geceler!'], 0),
    situation('Komşun hasta. Ona ne dersin?', ['Gute Besserung!', 'Gute Nacht!', 'Guten Morgen!'], 0),
    gap('Bitte warten Sie im ___.', ['Wartezimmer', 'Arzt', 'Termin'], 0, 'Lütfen bekleme odasında bekleyin.'),
    gap('Ich gehe zum ___.', ['Arzt', 'Ärztin', 'Apotheke'], 0, 'Doktora gidiyorum.'),
    gap('– Seit wann? – Seit ___.', ['gestern', 'heute', 'morgen'], 0, '– Ne zamandan beri? – Dünden beri.'),
    read(
      {
        dialog: [
          { who: 'Doktor', de: 'Guten Tag, Frau Kaya. Was fehlt Ihnen?' },
          { who: 'Kaya Hanım', de: 'Ich habe Fieber und Kopfschmerzen.' },
          { who: 'Doktor', de: 'Seit wann?' },
          { who: 'Kaya Hanım', de: 'Seit Montag.' },
          { who: 'Doktor', de: 'Schlafen Sie viel und trinken Sie viel Wasser. Gute Besserung!' },
        ],
      },
      [
        { q: 'Kaya Hanım’ın nesi var?', opts: ['Ateşi ve baş ağrısı var', 'Dişi ağrıyor', 'Hiçbir şeyi yok'], a: 0 },
        { q: 'Ne zamandan beri hasta?', opts: ['Pazartesiden beri', 'Dünden beri', 'Cumadan beri'], a: 0 },
        { q: 'Doktor ne öneriyor?', opts: ['Çok uyumasını ve çok su içmesini', 'Spor yapmasını', 'Çalışmasını'], a: 0 },
      ],
    ),
    order('Ich habe einen Termin um zehn Uhr.', 'Saat onda randevum var.'),
    err('Ich gehe zum Ärztin.', 2, 'zur', 'Kadın doktora gidiyorum.', '`die Ärztin` → `zur Ärztin`.'),
    typeIn('Almanca yaz: dün', ['gestern'], { tr: 'dün' }),
  ),
  review: ex(
    tf('Ich bin gesund.', false, { tr: 'Hastayım.' }),
    gap('Ihre ___, bitte.', ['Versichertenkarte', 'Wartezimmer', 'Arzt'], 0, 'Sigorta kartınız, lütfen.'),
  ),
  test: ex(
    pick('`das Wartezimmer` ne demek?', ['bekleme odası', 'yatak odası', 'oturma odası'], 0, { lang: 'tr' }),
    translate('Geçmiş olsun!', ['Gute Besserung!', 'Gute Nacht!', 'Guten Tag!'], 0),
    situation('Doktor soruyor: “Seit wann?” Dünden beri hastasın.', ['Seit gestern.', 'Seit morgen.', 'Um gestern.'], 0),
    meaning('Ich gehe heute zum Arzt.', ['Bugün doktora gidiyorum.', 'Bugün doktor geliyor.', 'Yarın doktora gidiyorum.'], 0),
    compare(['Was fehlt Ihnen?', 'Was fehlt Sie?'], 0),
    typeIn('Almanca yaz: sağlıklı', ['gesund'], { tr: 'sağlıklı' }),
  ),
  summary: [
    '`Ich habe einen Termin um zehn Uhr.` · `Ihre Versichertenkarte, bitte.` · `das Wartezimmer`',
    '`Was fehlt Ihnen?` – `Ich habe Fieber.` – `Seit wann?` – `Seit gestern.`',
    '`Gute Besserung!` = Geçmiş olsun!',
    '`der Arzt` / `die Ärztin` · `krank` ↔ `gesund`',
  ],
});

// ---------------------------------------------------------------------------
const apotheke = lesson({
  id: 'a1-apotheke',
  title: 'Eczanede',
  goal: 'Eczanede ilaç istemeyi ve ilacın nasıl kullanılacağını anlamayı öğreneceksin.',
  intro: ['Eczacı ilacın nasıl kullanılacağını hep söyler. Bunu anlamak çok önemli.', 'Bu derste eczanede ilaç istemeyi ve kullanım talimatlarını öğreneceksin.'],
  words: [
    noun('medikament', 'das', 'Medikament', 'ilaç', { ok: 'medikament', pl: 'Medikamente' }),
    noun('tablette', 'die', 'Tablette', 'hap / tablet', { ok: 'tablete', pl: 'Tabletten' }),
    noun('rezept', 'das', 'Rezept', 'reçete', { ok: 'retsept', em: '📄', pl: 'Rezepte' }),
    noun('salbe', 'die', 'Salbe', 'merhem', { ok: 'zalbe', em: '🧴', pl: 'Salben' }),
    other('gegen', 'gegen', '…e karşı (ilaç için)', { ok: 'geegın' }),
    phrase('dreimal-am-tag', 'dreimal am Tag', 'günde üç kez', { ok: 'draymaal am taak' }),
    phrase('nach-dem-essen', 'nach dem Essen', 'yemekten sonra', { ok: 'naah deem esın' }),
  ],
  known: ['zweimal'],
  reuse: ['apotheke', 'brauchen', 'packung', 'fieber'],
  skills: [{ id: 'apotheke', title: 'Eczanede ilaç istemek', type: 'communication' }],
  explain: [
    {
      title: 'Eczanede',
      examples: [
        { de: 'Ich brauche ein Medikament gegen Kopfschmerzen.', tr: 'Baş ağrısı için bir ilaca ihtiyacım var.' },
        { de: 'Haben Sie Tabletten gegen Husten?', tr: 'Öksürük için hapınız var mı?' },
        { de: 'Haben Sie ein Rezept?', tr: 'Reçeteniz var mı?' },
        { de: 'Ja, hier ist das Rezept.', tr: 'Evet, reçete burada.' },
      ],
      tip: '`gegen` = …e karşı: `gegen Fieber` = ateşe karşı, ateş için.',
    },
    {
      title: 'Nasıl kullanılır?',
      text: ['Eczacı ya da doktor `Nehmen Sie …` der: … alın.'],
      examples: [
        { de: 'Nehmen Sie dreimal am Tag eine Tablette.', tr: 'Günde üç kez bir hap alın.' },
        { de: 'Nehmen Sie die Tabletten nach dem Essen.', tr: 'Hapları yemekten sonra alın.' },
        { de: 'zweimal am Tag', tr: 'günde iki kez' },
        { de: 'vor dem Essen', tr: 'yemekten önce' },
      ],
      warn: '`vor dem Essen` = yemekten **önce**, `nach dem Essen` = yemekten **sonra**. Buna çok dikkat et!',
    },
  ],
  practice: ex(
    situation('Başın ağrıyor. Eczacıya ne dersin?', ['Ich brauche ein Medikament gegen Kopfschmerzen.', 'Ich brauche ein Rezept gegen Kopf.', 'Ich habe ein Medikament.'], 0),
    gap('Haben Sie Tabletten ___ Husten?', ['gegen', 'mit', 'nach'], 0, 'Öksürük için hapınız var mı?'),
    gap('Nehmen Sie ___ am Tag eine Tablette.', ['dreimal', 'drei', 'zweite'], 0, 'Günde üç kez bir hap alın.'),
    meaning('Nehmen Sie die Tabletten nach dem Essen.', ['Hapları yemekten sonra alın.', 'Hapları yemekten önce alın.', 'Hapları yemekle birlikte alın.'], 0),
    meaning('Haben Sie ein Rezept?', ['Reçeteniz var mı?', 'İlacınız var mı?', 'Randevunuz var mı?'], 0),
    match('Eşleştir.', [
      ['das Medikament', 'ilaç'],
      ['die Tablette', 'hap'],
      ['das Rezept', 'reçete'],
      ['die Salbe', 'merhem'],
    ]),
    read(
      {
        dialog: [
          { who: 'Eczacı', de: 'Guten Tag! Was brauchen Sie?' },
          { who: 'Hatice', de: 'Ich brauche ein Medikament gegen Husten.' },
          { who: 'Eczacı', de: 'Haben Sie ein Rezept?' },
          { who: 'Hatice', de: 'Nein.' },
          { who: 'Eczacı', de: 'Hier sind Tabletten. Nehmen Sie zweimal am Tag eine Tablette nach dem Essen.' },
          { who: 'Hatice', de: 'Danke. Was kostet das?' },
          { who: 'Eczacı', de: 'Sieben Euro fünfzig.' },
        ],
      },
      [
        { q: 'Hatice ne için ilaç istiyor?', opts: ['Öksürük için', 'Baş ağrısı için', 'Ateş için'], a: 0 },
        { q: 'Günde kaç hap almalı?', opts: ['İki', 'Bir', 'Üç'], a: 0 },
        { q: 'Hapları ne zaman almalı?', opts: ['Yemekten sonra', 'Yemekten önce', 'Gece'], a: 0 },
        { q: 'İlaç kaç para?', opts: ['7,50 €', '5,70 €', '17,50 €'], a: 0 },
      ],
    ),
    order('Ich brauche ein Medikament gegen Fieber.', 'Ateş için bir ilaca ihtiyacım var.'),
    err('Nehmen Sie die Tabletten vor dem Essen.', 4, 'nach', 'Hapları yemekten sonra alın.', '`nach dem Essen` = yemekten sonra.'),
    typeIn('Almanca yaz: reçete', ['Rezept', 'das Rezept'], { tr: 'reçete' }),
  ),
  review: ex(
    tf('zweimal am Tag', true, { tr: 'günde iki kez' }),
    gap('Ich brauche eine ___ gegen Schmerzen.', ['Salbe', 'Rezept', 'Medikament'], 0, 'Ağrı için bir merheme ihtiyacım var.'),
  ),
  test: ex(
    pick('`das Medikament` ne demek?', ['ilaç', 'reçete', 'doktor'], 0, { lang: 'tr' }),
    translate('yemekten önce', ['vor dem Essen', 'nach dem Essen', 'mit dem Essen'], 0),
    gap('Haben Sie etwas ___ Fieber?', ['gegen', 'mit', 'um'], 0, 'Ateş için bir şeyiniz var mı?'),
    meaning('Nehmen Sie dreimal am Tag eine Tablette.', ['Günde üç kez bir hap alın.', 'Üç günde bir hap alın.', 'Günde bir kez üç hap alın.'], 0),
    situation('Eczacı reçeten olup olmadığını soruyor. Reçeten var.', ['Ja, hier ist das Rezept.', 'Nein, ich habe kein Rezept.', 'Ja, ich bin das Rezept.'], 0),
    typeIn('Almanca yaz: merhem', ['Salbe', 'die Salbe'], { tr: 'merhem' }),
  ),
  summary: [
    '`Ich brauche ein Medikament gegen Kopfschmerzen.` · `Haben Sie ein Rezept?`',
    '`das Medikament`, `die Tablette`, `das Rezept`, `die Salbe`',
    '`Nehmen Sie dreimal am Tag eine Tablette.` = Günde üç kez bir hap alın.',
    '`vor dem Essen` = yemekten önce · `nach dem Essen` = yemekten sonra',
  ],
});

export const A1_CH9: ChapterDef = {
  id: 'a1-9',
  title: 'Vücut ve sağlık',
  description: 'Vücudumuz, ağrı ve hastalıklar, doktorda, eczanede.',
  topics: [
    { id: 'a1-9-1', title: 'Vücut ve ağrı', lessons: [koerper, schmerzen] },
    { id: 'a1-9-2', title: 'Doktorda ve eczanede', lessons: [arzt, apotheke] },
  ],
};
