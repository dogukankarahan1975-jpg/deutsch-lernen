// A2 – Bölüm 6: Doktor ve sağlık (Termin, Beschwerden, Packungsbeilage, Krankmeldung)
import type { ChapterDef } from '../../types';
import { adj, adv, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const arzttermin = lesson({
  id: 'a2-arzttermin',
  title: 'Doktordan randevu almak',
  goal: 'Telefonda randevu almayı, randevuyu başka güne almayı ve iptal etmeyi öğreneceksin.',
  intro: ['Doktor randevusu çoğu zaman telefonla alınır. Bazen de randevuyu değiştirmek gerekir.', 'Bu derste bunun için gereken cümleleri ve Almanya’daki aile doktoru sistemini öğreneceksin.'],
  words: [
    phrase('termin-vereinbaren', 'einen Termin vereinbaren', 'randevu almak', { ok: 'aynın termiin fereynbaarın' }),
    verb('verschieben', 'verschieben', 'ertelemek / başka güne almak', { ok: 'ferşiibın', forms: ['verschiebe', 'verschiebt', 'verschoben'] }),
    verb('absagen', 'absagen', 'iptal etmek', { ok: 'apzaagın', forms: ['abgesagt'] }),
    adj('dringend', 'dringend', 'acil', { ok: 'dringınt' }),
    adj('moeglich', 'möglich', 'mümkün', { ok: 'möögliih' }),
    noun('hausarzt', 'der', 'Hausarzt', 'aile doktoru', { ok: 'hausartst', pl: 'Hausärzte' }),
    noun('ueberweisung', 'die', 'Überweisung', 'sevk (başka doktora)', { ok: 'üübırvayzung', pl: 'Überweisungen' }),
    noun('sprechstunde', 'die', 'Sprechstunde', 'muayene saatleri', { ok: 'şprehştunde', pl: 'Sprechstunden' }),
  ],
  known: ['Hausärztin'],
  reuse: ['termin', 'praxis', 'passen', 'leider'],
  skills: [{ id: 'arzttermin', title: 'Doktordan randevu almak ve değiştirmek', type: 'communication' }],
  explain: [
    {
      title: 'Telefonda randevu',
      examples: [
        { de: '– Praxis Becker, guten Tag.', tr: '– Becker muayenehanesi, iyi günler.' },
        { de: '– Guten Tag, hier ist Hatice Yılmaz. Ich möchte einen Termin vereinbaren.', tr: '– İyi günler, ben Hatice Yılmaz. Randevu almak istiyorum.' },
        { de: '– Ist es dringend?', tr: '– Acil mi?' },
        { de: '– Nein, aber ich habe seit einer Woche Rückenschmerzen.', tr: '– Hayır, ama bir haftadan beri sırtım ağrıyor.' },
        { de: '– Ist Donnerstag um zehn Uhr möglich?', tr: '– Perşembe saat on mümkün mü?' },
        { de: '– Ja, das passt gut. Danke!', tr: '– Evet, uygun. Teşekkürler!' },
      ],
      tip: 'Telefonda adını söylerken: `Hier ist …` = Ben … (arıyorum).',
    },
    {
      title: 'Randevuyu değiştirmek veya iptal etmek',
      examples: [
        { de: 'Ich kann am Montag leider nicht kommen.', tr: 'Maalesef pazartesi gelemiyorum.' },
        { de: 'Kann ich den Termin verschieben?', tr: 'Randevuyu başka güne alabilir miyim?' },
        { de: 'Ich möchte den Termin absagen.', tr: 'Randevuyu iptal etmek istiyorum.' },
      ],
      warn: 'Randevuna gidemiyorsan önceden ara ve iptal et (`absagen`). Bazı muayenehaneler gelinmeyen randevu için para isteyebilir.',
    },
    {
      title: 'Aile doktoru ve sevk',
      text: [
        'Almanya’da genelde önce **aile doktoruna** (`der Hausarzt`) gidilir.',
        'Gerekirse aile doktoru seni başka bir doktora gönderir. Bunun için bir kâğıt verir: `die Überweisung` (sevk).',
      ],
      examples: [
        { de: 'Die Sprechstunde ist von acht bis zwölf Uhr.', tr: 'Muayene saatleri sekizden on ikiye kadar.' },
        { de: 'Mein Hausarzt gibt mir eine Überweisung.', tr: 'Aile doktorum bana sevk veriyor.' },
      ],
    },
  ],
  practice: ex(
    situation('Doktora telefon ediyorsun. Randevu almak istiyorsun.', ['Ich möchte einen Termin vereinbaren.', 'Ich möchte einen Termin absagen.', 'Ich habe einen Termin verschoben.'], 0),
    situation('Randevuna gidemiyorsun. Başka bir güne almak istiyorsun.', ['Kann ich den Termin verschieben?', 'Kann ich den Termin vereinbaren?', 'Ist der Termin dringend?'], 0),
    gap('Ist Freitag um neun Uhr ___?', ['möglich', 'dringend', 'geschlossen'], 0, 'Cuma saat dokuz mümkün mü?'),
    gap('Ich möchte den Termin ___.', ['absagen', 'abgesagt', 'dringend'], 0, 'Randevuyu iptal etmek istiyorum.'),
    meaning('Ist es dringend?', ['Acil mi?', 'Mümkün mü?', 'Uygun mu?'], 0),
    meaning('Wann ist die Sprechstunde?', ['Muayene saatleri ne zaman?', 'Randevum ne zaman?', 'Doktor nerede?'], 0),
    pick('Seni başka bir doktora gönderen kâğıt hangisi?', ['die Überweisung', 'das Rezept', 'die Versichertenkarte'], 0),
    match('Eşleştir.', [
      ['der Hausarzt', 'aile doktoru'],
      ['die Überweisung', 'sevk'],
      ['dringend', 'acil'],
      ['absagen', 'iptal etmek'],
    ]),
    read(
      {
        dialog: [
          { who: 'Muayenehane', de: 'Praxis Becker, guten Tag.' },
          { who: 'Hatice', de: 'Guten Tag, hier ist Hatice Yılmaz. Ich möchte einen Termin vereinbaren.' },
          { who: 'Muayenehane', de: 'Was fehlt Ihnen? Ist es dringend?' },
          { who: 'Hatice', de: 'Nein, nicht dringend. Ich habe seit einer Woche Rückenschmerzen.' },
          { who: 'Muayenehane', de: 'Ist Donnerstag um zehn Uhr möglich?' },
          { who: 'Hatice', de: 'Ja, das passt gut. Danke!' },
        ],
      },
      [
        { q: 'Hatice’nin şikâyeti ne?', opts: ['Sırt ağrısı', 'Baş ağrısı', 'Ateş'], a: 0 },
        { q: 'Ne zamandan beri?', opts: ['Bir haftadan beri', 'Dünden beri', 'Bir aydan beri'], a: 0 },
        { q: 'Randevu ne zaman?', opts: ['Perşembe 10:00', 'Salı 10:00', 'Perşembe 12:00'], a: 0 },
      ],
    ),
    order('Ich möchte einen Termin vereinbaren.', 'Randevu almak istiyorum.'),
    err('Kann ich den Termin verschiebe?', 4, 'verschieben', 'Randevuyu başka güne alabilir miyim?', 'Modal fiille sondaki fiil değişmez: `verschieben`.'),
    typeIn('Almanca yaz: acil', ['dringend'], { tr: 'acil' }),
  ),
  review: ex(
    tf('Die Sprechstunde ist am Vormittag.', true, { tr: 'Muayene saatleri öğleden önce.' }),
    gap('Mein ___ gibt mir eine Überweisung.', ['Hausarzt', 'Termin', 'Notfall'], 0, 'Aile doktorum bana sevk veriyor.'),
  ),
  test: ex(
    translate('Randevuyu iptal etmek istiyorum.', ['Ich möchte den Termin absagen.', 'Ich möchte den Termin vereinbaren.', 'Ich möchte den Termin verschieben.'], 0),
    gap('Kann ich den Termin auf Freitag ___?', ['verschieben', 'verschiebe', 'verschoben'], 0, 'Randevuyu cumaya alabilir miyim?'),
    meaning('Ich brauche eine Überweisung.', ['Sevk kâğıdına ihtiyacım var.', 'Reçeteye ihtiyacım var.', 'Randevuya ihtiyacım var.'], 0),
    pick('`möglich` ne demek?', ['mümkün', 'acil', 'kapalı'], 0, { lang: 'tr' }),
    situation('Telefonda kendini tanıtıyorsun. Nasıl başlarsın?', ['Guten Tag, hier ist Hatice Yılmaz.', 'Guten Tag, da ist Hatice Yılmaz.', 'Guten Tag, ich heißt Hatice Yılmaz.'], 0),
    typeIn('Almanca yaz: aile doktoru', ['Hausarzt', 'der Hausarzt'], { tr: 'aile doktoru' }),
  ),
  summary: [
    '`Ich möchte einen Termin vereinbaren.` · `Ist … möglich?` · `Das passt gut.`',
    '`den Termin verschieben` (başka güne almak) · `den Termin absagen` (iptal etmek)',
    '`der Hausarzt` · `die Überweisung` · `die Sprechstunde` · `dringend`',
  ],
});

// ---------------------------------------------------------------------------
const beschwerden = lesson({
  id: 'a2-beschwerden',
  title: 'Şikâyetlerini anlatmak',
  goal: 'Nasıl hissettiğini ve önemli sağlık bilgilerini doktora anlatmayı öğreneceksin.',
  intro: ['Midem bulanıyor, başım dönüyor, tansiyonum yüksek… Doktorun bunları bilmesi çok önemli.', 'Bu derste şikâyetlerini ve sağlık bilgilerini daha ayrıntılı anlatmayı öğreneceksin.'],
  words: [
    phrase('mir-ist-schlecht', 'Mir ist schlecht.', 'Midem bulanıyor.', { ok: 'miir ist şleht' }),
    phrase('mir-ist-schwindlig', 'Mir ist schwindlig.', 'Başım dönüyor.', { ok: 'miir ist şvindlih' }),
    adj('erkaeltet', 'erkältet', 'üşütmüş (soğuk algınlığı)', { ok: 'erkeltıt' }),
    noun('blutdruck', 'der', 'Blutdruck', 'tansiyon', { ok: 'bluutdruk' }),
    noun('diabetes', 'der', 'Diabetes', 'şeker hastalığı', { ok: 'diabeetıs' }),
    noun('allergie', 'die', 'Allergie', 'alerji', { ok: 'alergii', pl: 'Allergien' }),
    noun('knie', 'das', 'Knie', 'diz', { ok: 'knii', pl: 'Knie', cat: 'vucut' }),
    noun('magen', 'der', 'Magen', 'mide', { ok: 'maagın', pl: 'Mägen', cat: 'vucut' }),
    adj('stark', 'stark', 'güçlü / şiddetli', { ok: 'ştark' }),
  ],
  known: ['Magenschmerzen', 'hohen'],
  reuse: ['tut-weh', 'schmerz', 'seit', 'tablette'],
  skills: [{ id: 'beschwerden', title: 'Şikâyetleri anlatmak', type: 'communication' }],
  explain: [
    {
      title: 'Nasıl hissediyorsun?',
      examples: [
        { de: 'Mir ist schlecht.', tr: 'Midem bulanıyor.' },
        { de: 'Mir ist schwindlig.', tr: 'Başım dönüyor.' },
        { de: 'Ich bin erkältet.', tr: 'Üşüttüm. (Soğuk algınlığım var.)' },
        { de: 'Mein Knie tut weh.', tr: 'Dizim ağrıyor.' },
        { de: 'Ich habe Magenschmerzen.', tr: 'Midem ağrıyor.' },
      ],
      tip: '`Mir ist …` = Bana … oluyor. `Mir ist kalt.` = Üşüyorum.',
    },
    {
      title: 'Ne kadar? Ne zamandan beri?',
      examples: [
        { de: 'Die Schmerzen sind sehr stark.', tr: 'Ağrılar çok şiddetli.' },
        { de: 'Seit wann haben Sie die Schmerzen? – Seit drei Tagen.', tr: 'Ağrılar ne zamandan beri var? – Üç günden beri.' },
      ],
    },
    {
      title: 'Doktorun bilmesi gerekenler',
      examples: [
        { de: 'Ich habe hohen Blutdruck.', tr: 'Tansiyonum yüksek.' },
        { de: 'Ich habe Diabetes.', tr: 'Şeker hastasıyım.' },
        { de: 'Ich habe eine Allergie.', tr: 'Alerjim var.' },
        { de: 'Ich nehme jeden Tag Tabletten gegen Blutdruck.', tr: 'Her gün tansiyon ilacı alıyorum.' },
      ],
      warn: 'Doktora mutlaka söyle: hangi ilaçları aldığını ve alerjin olup olmadığını. İlaç kutularını yanına almak da işe yarar.',
    },
  ],
  practice: ex(
    situation('Miden bulanıyor. Doktora ne dersin?', ['Mir ist schlecht.', 'Ich bin schlecht.', 'Mich ist schlecht.'], 0),
    situation('Başın dönüyor.', ['Mir ist schwindlig.', 'Ich habe schwindlig.', 'Mein Kopf ist schwindlig.'], 0),
    gap('Ich bin ___. Ich habe Schnupfen und Husten.', ['erkältet', 'schwindlig', 'stark'], 0, 'Üşüttüm. Nezle ve öksürüğüm var.'),
    gap('Mein ___ tut weh.', ['Knie', 'Blutdruck', 'Diabetes'], 0, 'Dizim ağrıyor.'),
    gap('Ich nehme Tabletten gegen hohen ___.', ['Blutdruck', 'Magen', 'Knie'], 0, 'Yüksek tansiyon için ilaç alıyorum.'),
    meaning('Die Schmerzen sind sehr stark.', ['Ağrılar çok şiddetli.', 'Ağrılar hafif.', 'Hiç ağrım yok.'], 0),
    meaning('Ich habe eine Allergie.', ['Alerjim var.', 'Ateşim var.', 'Şeker hastasıyım.'], 0),
    pick('Doktor soruyor: “Nehmen Sie Medikamente?” Ne anlatmalısın?', ['Hangi ilaçları aldığını', 'Nerede oturduğunu', 'Mesleğini'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['das Knie', 'diz'],
      ['der Magen', 'mide'],
      ['der Blutdruck', 'tansiyon'],
      ['die Allergie', 'alerji'],
    ]),
    order('Ich habe seit drei Tagen Magenschmerzen.', 'Üç günden beri midem ağrıyor.'),
    err('Mich ist schwindlig.', 0, 'Mir', 'Başım dönüyor.', '`Mir ist …` (bana) kullanılır.'),
    read(
      {
        dialog: [
          { who: 'Doktor', de: 'Was fehlt Ihnen?' },
          { who: 'Ali', de: 'Mir ist schwindlig und mein Kopf tut weh.' },
          { who: 'Doktor', de: 'Seit wann?' },
          { who: 'Ali', de: 'Seit zwei Tagen. Ich habe hohen Blutdruck.' },
          { who: 'Doktor', de: 'Nehmen Sie Tabletten?' },
          { who: 'Ali', de: 'Ja, jeden Morgen.' },
        ],
      },
      [
        { q: 'Ali’nin şikâyetleri neler?', opts: ['Baş dönmesi ve baş ağrısı', 'Diz ağrısı', 'Mide bulantısı'], a: 0 },
        { q: 'Ali’nin hangi hastalığı var?', opts: ['Yüksek tansiyon', 'Şeker', 'Alerji'], a: 0 },
        { q: 'Ali ilaçlarını ne zaman alıyor?', opts: ['Her sabah', 'Her akşam', 'Haftada bir'], a: 0 },
      ],
    ),
    typeIn('Almanca yaz: diz', ['Knie', 'das Knie'], { tr: 'diz' }),
  ),
  review: ex(
    tf('Ich bin erkältet.', true, { tr: 'Üşüttüm.' }),
    gap('Mir ist ___.', ['schlecht', 'Magen', 'Blutdruck'], 0, 'Midem bulanıyor.'),
  ),
  test: ex(
    translate('Başım dönüyor.', ['Mir ist schwindlig.', 'Ich bin schwindlig.', 'Mich ist schwindlig.'], 0),
    gap('Ich habe ___. Ich darf keinen Zucker essen.', ['Diabetes', 'Husten', 'Schnupfen'], 0, 'Şeker hastasıyım. Şeker yememeliyim.'),
    meaning('Mein Magen tut weh.', ['Midem ağrıyor.', 'Dizim ağrıyor.', 'Sırtım ağrıyor.'], 0),
    pick('`stark` ne demek? (ağrı için)', ['şiddetli', 'hafif', 'yeni'], 0, { lang: 'tr' }),
    situation('Doktor alerjin olup olmadığını soruyor. Alerjin yok.', ['Nein, ich habe keine Allergie.', 'Nein, ich habe kein Allergie.', 'Nein, mir ist keine Allergie.'], 0),
    typeIn('Almanca yaz: tansiyon', ['Blutdruck', 'der Blutdruck'], { tr: 'tansiyon' }),
  ),
  summary: [
    '`Mir ist schlecht.` (midem bulanıyor) · `Mir ist schwindlig.` (başım dönüyor) · `Ich bin erkältet.`',
    '`das Knie`, `der Magen` · `Magenschmerzen` · `Die Schmerzen sind stark.`',
    'Doktora söyle: `hohen Blutdruck`, `Diabetes`, `eine Allergie` ve hangi ilaçları aldığını',
  ],
});

// ---------------------------------------------------------------------------
const apotheke = lesson({
  id: 'a2-apotheke',
  title: 'İlaç ve prospektüs',
  goal: 'İlaç kutusundaki ve prospektüsteki en önemli bilgileri anlamayı öğreneceksin.',
  intro: ['Ne zaman, kaç kez, aç mı tok mu? İlacı doğru kullanmak çok önemli.', 'Bu derste prospektüsteki (`die Packungsbeilage`) önemli kelimeleri öğreneceksin.'],
  words: [
    noun('packungsbeilage', 'die', 'Packungsbeilage', 'prospektüs (ilaç kâğıdı)', { ok: 'pakungsbaylaage', pl: 'Packungsbeilagen' }),
    verb('einnehmen', 'einnehmen', '(ilacı) almak / içmek', { ok: 'aynneemın', forms: ['eingenommen'] }),
    adj('taeglich', 'täglich', 'her gün / günde', { ok: 'teeglih' }),
    adv('hoechstens', 'höchstens', 'en fazla', { ok: 'höhstıns' }),
    adj('nuechtern', 'nüchtern', 'aç karnına', { ok: 'nühtırn' }),
    noun('nebenwirkung', 'die', 'Nebenwirkung', 'yan etki', { ok: 'neebınvirkung', pl: 'Nebenwirkungen' }),
    noun('tropfen', 'der', 'Tropfen', 'damla', { ok: 'tropfın', pl: 'Tropfen' }),
    noun('hustensaft', 'der', 'Hustensaft', 'öksürük şurubu', { ok: 'huustınzaft' }),
  ],
  reuse: ['medikament', 'tablette', 'apotheke', 'nach-dem-essen'],
  skills: [{ id: 'a2-apotheke', title: 'İlaç bilgilerini anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Prospektüsteki önemli bilgiler',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['dreimal täglich', 'günde üç kez'],
          ['vor dem Essen', 'yemekten önce'],
          ['nach dem Essen', 'yemekten sonra'],
          ['nüchtern', 'aç karnına'],
          ['höchstens vier Tabletten', 'en fazla dört tablet'],
          ['Nebenwirkungen', 'yan etkiler'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Nehmen Sie die Tabletten zweimal täglich ein.', tr: 'Tabletleri günde iki kez alın.' },
        { de: 'Nehmen Sie den Hustensaft nach dem Essen.', tr: 'Öksürük şurubunu yemekten sonra için.' },
        { de: 'Kinder unter zwölf Jahren: höchstens zwei Tabletten täglich.', tr: 'On iki yaşından küçük çocuklar: günde en fazla iki tablet.' },
        { de: 'Nehmen Sie die Tropfen nüchtern ein.', tr: 'Damlaları aç karnına alın.' },
      ],
      tip: '`einnehmen` ayrılabilen bir fiildir: `Nehmen Sie … ein.`',
    },
    {
      title: 'Eczacıya sor',
      examples: [
        { de: 'Wie oft muss ich das nehmen?', tr: 'Bunu ne sıklıkla almalıyım?' },
        { de: 'Hat das Medikament Nebenwirkungen?', tr: 'İlacın yan etkileri var mı?' },
        { de: 'Ist das Medikament auch für Kinder?', tr: 'İlaç çocuklar için de uygun mu?' },
      ],
      warn: 'Anlamadığın bir şey olursa mutlaka eczacıya sor. Eczacılar bunu severek açıklar.',
    },
  ],
  practice: ex(
    gap('Nehmen Sie die Tabletten dreimal ___.', ['täglich', 'höchstens', 'nüchtern'], 0, 'Tabletleri günde üç kez alın.'),
    gap('Nehmen Sie ___ vier Tabletten am Tag.', ['höchstens', 'täglich', 'nüchtern'], 0, 'Günde en fazla dört tablet alın.'),
    gap('Nehmen Sie die Tropfen ___ ein.', ['nüchtern', 'höchstens', 'dringend'], 0, 'Damlaları aç karnına alın.'),
    meaning('Hat das Medikament Nebenwirkungen?', ['İlacın yan etkileri var mı?', 'İlaç pahalı mı?', 'İlaç çocuklar için mi?'], 0),
    meaning('Wie oft muss ich das nehmen?', ['Bunu ne sıklıkla almalıyım?', 'Bunu ne zaman almalıyım?', 'Bunu nereden alabilirim?'], 0),
    pick('İlaç kutusunun içindeki bilgi kâğıdı hangisi?', ['die Packungsbeilage', 'das Rezept', 'die Überweisung'], 0),
    situation('Öksürüğün var. Eczanede şurup istiyorsun.', ['Ich brauche einen Hustensaft.', 'Ich brauche eine Überweisung.', 'Ich brauche einen Termin.'], 0),
    match('Eşleştir.', [
      ['täglich', 'her gün'],
      ['höchstens', 'en fazla'],
      ['nüchtern', 'aç karnına'],
      ['die Nebenwirkung', 'yan etki'],
    ]),
    read(
      {
        title: 'Packungsbeilage',
        text: ['Hustensaft für Kinder ab sechs Jahren.', 'Dreimal täglich nach dem Essen einnehmen.', 'Kinder unter zwölf Jahren: höchstens zweimal täglich.', 'Nebenwirkungen: Manchmal ist man müde.'],
      },
      [
        { q: 'Şurup kaç yaşından itibaren?', opts: ['Altı yaşından itibaren', 'On iki yaşından itibaren', 'Her yaşa'], a: 0 },
        { q: 'Ne zaman alınır?', opts: ['Yemekten sonra', 'Yemekten önce', 'Aç karnına'], a: 0 },
        { q: '12 yaşından küçük çocuklar günde en fazla kaç kez alabilir?', opts: ['İki kez', 'Üç kez', 'Bir kez'], a: 0 },
        { q: 'Yan etkisi ne?', opts: ['Bazen yorgunluk', 'Baş ağrısı', 'Mide bulantısı'], a: 0 },
      ],
    ),
    order('Nehmen Sie die Tabletten nach dem Essen ein.', 'Tabletleri yemekten sonra alın.'),
    err('Nehmen Sie die Tabletten zweimal täglich an.', 6, 'ein', 'Tabletleri günde iki kez alın.', '`einnehmen` → `Nehmen Sie … ein.`'),
    typeIn('Almanca yaz: yan etki', ['Nebenwirkung', 'die Nebenwirkung'], { tr: 'yan etki' }),
  ),
  review: ex(
    tf('höchstens zwei Tabletten', true, { tr: 'en fazla iki tablet' }),
    gap('Lesen Sie die ___.', ['Packungsbeilage', 'Nebenwirkung', 'Tropfen'], 0, 'Prospektüsü okuyun.'),
  ),
  test: ex(
    translate('günde iki kez', ['zweimal täglich', 'höchstens zwei', 'zwei Tabletten'], 0),
    gap('Kinder unter zwölf Jahren: ___ eine Tablette.', ['höchstens', 'nüchtern', 'täglich'], 0, '12 yaş altı çocuklar: en fazla bir tablet.'),
    meaning('Nehmen Sie das Medikament vor dem Essen ein.', ['İlacı yemekten önce alın.', 'İlacı yemekten sonra alın.', 'İlacı yemekle birlikte alın.'], 0),
    pick('`nüchtern` ne demek?', ['aç karnına', 'tok karnına', 'yatmadan önce'], 0, { lang: 'tr' }),
    situation('İlacın yan etkilerini merak ediyorsun. Eczacıya ne sorarsın?', ['Hat das Medikament Nebenwirkungen?', 'Wie oft muss ich das nehmen?', 'Ist das Medikament teuer?'], 0),
    typeIn('Almanca yaz: damla', ['Tropfen', 'der Tropfen'], { tr: 'damla' }),
  ),
  summary: [
    '`die Packungsbeilage` (prospektüs) · `einnehmen`: `Nehmen Sie … ein.`',
    '`täglich` · `höchstens` · `nüchtern` · `vor / nach dem Essen` · `Nebenwirkungen`',
    'Sor: `Wie oft muss ich das nehmen?` · `Hat das Medikament Nebenwirkungen?`',
  ],
});

// ---------------------------------------------------------------------------
const krankmeldung = lesson({
  id: 'a2-krankmeldung',
  title: 'İşe hastalık bildirmek',
  goal: 'Hasta olduğunda işe nasıl haber vereceğini ve doktor raporunu öğreneceksin.',
  intro: ['Hastasın ve işe gidemiyorsun. Ne yapmalısın?', 'Bu derste Almanya’da işe hastalık bildirmenin kurallarını ve gereken cümleleri öğreneceksin.'],
  words: [
    noun('krankmeldung', 'die', 'Krankmeldung', 'hastalık bildirimi', { ok: 'krankmeldung', pl: 'Krankmeldungen' }),
    noun('krankschreibung', 'die', 'Krankschreibung', 'doktor raporu', { ok: 'krankşraybung', pl: 'Krankschreibungen' }),
    phrase('krankgeschrieben', 'krankgeschrieben sein', 'raporlu olmak', { ok: 'krankgeşriibın zayn' }),
    phrase('bescheid-sagen', 'Bescheid sagen', 'haber vermek', { ok: 'beşayt zaagın' }),
    adv('sofort', 'sofort', 'hemen', { ok: 'zofort' }),
    phrase('bis-wann', 'Bis wann?', 'Ne zamana kadar?', { ok: 'bis van' }),
    noun('arbeitgeber', 'der', 'Arbeitgeber', 'işveren', { ok: 'arbaytgeebır', pl: 'Arbeitgeber' }),
  ],
  reuse: ['krank', 'chef', 'gute-besserung', 'arzt'],
  skills: [{ id: 'krankmeldung', title: 'İşe hastalık bildirmek', type: 'communication' }],
  explain: [
    {
      title: 'Hasta olunca ne yapmalı?',
      text: [
        '1. **Hemen** (`sofort`) işe haber ver – en iyisi sabah, işin başlamadan önce.',
        '2. Doktora git. Doktor sana bir rapor verir: `die Krankschreibung`.',
        '3. İşverene (`der Arbeitgeber`) ne zamana kadar raporlu olduğunu söyle.',
      ],
      tip: 'Rapor bugün çoğu zaman elektronik olarak sağlık sigortasına gider. Ama işverene haber vermek yine **senin** görevin.',
      warn: 'Genelde en geç hastalığın dördüncü gününde rapor gerekir; bazı işverenler ilk günden ister. Kendi iş yerine sor.',
    },
    {
      title: 'Telefonda',
      examples: [
        { de: '– Guten Morgen, hier ist Ayşe Kaya.', tr: '– Günaydın, ben Ayşe Kaya.' },
        { de: '– Ich bin krank und kann heute nicht arbeiten.', tr: '– Hastayım ve bugün çalışamıyorum.' },
        { de: '– Ich gehe heute zum Arzt.', tr: '– Bugün doktora gidiyorum.' },
        { de: '– Gute Besserung! Bis wann sind Sie krankgeschrieben?', tr: '– Geçmiş olsun! Ne zamana kadar raporlusunuz?' },
        { de: '– Bis Freitag. Ich sage Ihnen Bescheid.', tr: '– Cumaya kadar. Size haber veririm.' },
      ],
    },
    {
      title: 'Çocuk hasta olunca',
      examples: [
        { de: 'Mein Kind ist krank. Ich muss zu Hause bleiben.', tr: 'Çocuğum hasta. Evde kalmam gerekiyor.' },
        { de: 'Ich brauche eine Krankschreibung für mein Kind.', tr: 'Çocuğum için rapora ihtiyacım var.' },
      ],
      tip: 'Çocuğun hastaysa da işe hemen haber ver. Çocuk doktoru da rapor verebilir.',
    },
  ],
  practice: ex(
    situation('Sabah hastasın ve işe gidemiyorsun. Şefini arıyorsun.', ['Ich bin krank und kann heute nicht arbeiten.', 'Ich bin krank und arbeite heute viel.', 'Ich habe heute Urlaub.'], 0),
    gap('Ich bin bis Freitag ___.', ['krankgeschrieben', 'Krankmeldung', 'Bescheid'], 0, 'Cumaya kadar raporluyum.'),
    gap('Bitte sagen Sie mir ___.', ['Bescheid', 'sofort', 'Arbeitgeber'], 0, 'Lütfen bana haber verin.'),
    gap('Rufen Sie ___ an, wenn Sie krank sind.', ['sofort', 'höchstens', 'nüchtern'], 0, 'Hasta olursanız hemen arayın.'),
    meaning('Bis wann sind Sie krankgeschrieben?', ['Ne zamana kadar raporlusunuz?', 'Ne zamandan beri hastasınız?', 'Ne zaman doktora gidiyorsunuz?'], 0),
    meaning('Der Arzt gibt mir eine Krankschreibung.', ['Doktor bana rapor veriyor.', 'Doktor bana reçete veriyor.', 'Doktor bana sevk veriyor.'], 0),
    pick('Hasta olduğunda işe ne zaman haber vermelisin?', ['Hemen, sabah işten önce', 'Bir hafta sonra', 'Hiç gerek yok'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['die Krankschreibung', 'doktor raporu'],
      ['der Arbeitgeber', 'işveren'],
      ['Bescheid sagen', 'haber vermek'],
      ['sofort', 'hemen'],
    ]),
    read(
      {
        dialog: [
          { who: 'Ayşe', de: 'Guten Morgen, hier ist Ayşe Kaya.' },
          { who: 'Şef', de: 'Guten Morgen, Frau Kaya.' },
          { who: 'Ayşe', de: 'Mein Sohn ist krank und hat Fieber. Ich muss heute zu Hause bleiben.' },
          { who: 'Şef', de: 'Gute Besserung für Ihren Sohn!' },
          { who: 'Ayşe', de: 'Danke. Ich sage Ihnen morgen Bescheid.' },
        ],
      },
      [
        { q: 'Ayşe neden işe gelmiyor?', opts: ['Oğlu hasta', 'Kendisi hasta', 'İzinli'], a: 0 },
        { q: 'Oğlunun nesi var?', opts: ['Ateşi var', 'Öksürüğü var', 'Dişi ağrıyor'], a: 0 },
        { q: 'Ayşe ne zaman haber verecek?', opts: ['Yarın', 'Cuma günü', 'Bir hafta sonra'], a: 0 },
      ],
    ),
    order('Ich bin krank und kann heute nicht arbeiten.', 'Hastayım ve bugün çalışamıyorum.'),
    err('Ich kann heute nicht arbeite.', 4, 'arbeiten', 'Bugün çalışamıyorum.', 'Modal fiille sondaki fiil değişmez: `arbeiten`.'),
    typeIn('Almanca yaz: hemen', ['sofort'], { tr: 'hemen' }),
  ),
  review: ex(
    tf('Ich sage Ihnen Bescheid.', true, { tr: 'Size haber veririm.' }),
    gap('Ich bringe die ___ zum Arbeitgeber.', ['Krankschreibung', 'Fahrkarte', 'Geldbörse'], 0, 'Raporu işverene götürüyorum.'),
  ),
  test: ex(
    translate('Bugün çalışamıyorum.', ['Ich kann heute nicht arbeiten.', 'Ich muss heute arbeiten.', 'Ich arbeite heute nicht gern.'], 0),
    gap('___ wann sind Sie krank?', ['Bis', 'Um', 'Am'], 0, 'Ne zamana kadar hastasınız?'),
    meaning('Mein Kind ist krank, ich muss zu Hause bleiben.', ['Çocuğum hasta, evde kalmam gerekiyor.', 'Çocuğum hasta, okula gidiyor.', 'Hastayım, çocuğum evde kalıyor.'], 0),
    pick('`der Arbeitgeber` kim?', ['işveren', 'iş arkadaşı', 'doktor'], 0, { lang: 'tr' }),
    situation('Şefin ne zamana kadar raporlu olduğunu soruyor. Çarşambaya kadar.', ['Bis Mittwoch.', 'Seit Mittwoch.', 'Am Mittwoch.'], 0),
    typeIn('Almanca yaz: doktor raporu', ['Krankschreibung', 'die Krankschreibung'], { tr: 'doktor raporu' }),
  ),
  summary: [
    'Hastaysan **hemen** (`sofort`) işe haber ver: `Ich bin krank und kann heute nicht arbeiten.`',
    'Doktor raporu: `die Krankschreibung` · `Ich bin bis Freitag krankgeschrieben.`',
    '`Bescheid sagen` = haber vermek · `Bis wann?` = Ne zamana kadar? · `der Arbeitgeber` = işveren',
  ],
});

export const A2_CH6: ChapterDef = {
  id: 'a2-6',
  title: 'Doktor ve sağlık',
  description: 'Randevu, şikâyetler, ilaç bilgileri, işe hastalık bildirmek.',
  topics: [{ id: 'a2-6-1', title: 'Sağlık', lessons: [arzttermin, beschwerden, apotheke, krankmeldung] }],
};
