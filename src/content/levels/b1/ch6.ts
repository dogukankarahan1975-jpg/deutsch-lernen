// B1 – Bölüm 6: Edilgen yapı (Passiv Präsens, Präteritum, mit Modalverb)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const passiv = lesson({
  id: 'b1-passiv',
  title: 'Passiv: wird gemacht',
  goal: 'Edilgen yapıyı öğreneceksin: `Das Auto wird repariert.` = Araba tamir ediliyor.',
  intro: [
    '“Kapı açılır.” “Paket getiriliyor.” “Burada Almanca konuşulur.” – Kimin yaptığı önemli değilse Türkçede de edilgen yapı kullanırız (-ılır, -ilir).',
    'Almancada bunun için `werden` + **geçmiş hâli (Partizip)** kullanılır. Resmî yazılarda ve duyurularda çok sık görürsün.',
  ],
  words: [
    noun('paket', 'das', 'Paket', 'paket', { pl: 'Pakete', ok: 'pakeet', em: '📦' }),
    verb('liefern', 'liefern', 'teslim etmek, getirmek', { ok: 'liifırn', forms: ['liefert', 'geliefert'] }),
    verb('bauen', 'bauen', 'inşa etmek, yapmak', { ok: 'bauın', forms: ['baut', 'gebaut'] }),
    verb('verkaufen', 'verkaufen', 'satmak', { ok: 'ferkaufın', forms: ['verkaufe', 'verkauft'] }),
    verb('operieren', 'operieren', 'ameliyat etmek', { ok: 'opeeriirın', forms: ['operiert'] }),
    noun('patient', 'der', 'Patient', 'hasta (doktorda)', { pl: 'Patienten', ok: 'patsyent' }),
    other('von-passiv', 'von', '… tarafından', { ok: 'fon' }),
  ],
  known: ['Mechaniker', 'gebracht', 'geraucht'],
  reuse: ['werden', 'reparieren', 'formular'],
  skills: [{ id: 'passiv-praesens', title: 'Edilgen yapı: wird + Partizip', type: 'grammar' }],
  explain: [
    {
      title: 'Kim yapıyor? Önemli değil!',
      text: [
        'Etken cümlede (Aktiv) **kimin** yaptığı bellidir: `Der Mechaniker repariert das Auto.`',
        'Edilgen cümlede (Passiv) önemli olan **ne olduğudur**: `Das Auto wird repariert.` (Araba tamir ediliyor.)',
      ],
      pairs: [
        { tr: 'Usta arabayı tamir ediyor.', de: 'Der Mechaniker {repariert} das Auto.' },
        { tr: 'Araba tamir ediliyor.', de: 'Das Auto {wird} {repariert}.' },
      ],
      tip: 'Türkçedeki **-ıl / -il** eki gibi: yap-**ıl**-ır, aç-**ıl**-ır, tamir ed-**il**-ir.',
    },
    {
      title: '`werden` + Partizip',
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['1', '2 (werden)', 'ortada', 'en sonda (Partizip)'],
        rows: [
          ['Das Formular', 'wird', 'hier', 'ausgefüllt.'],
          ['Die Pakete', 'werden', 'morgen', 'geliefert.'],
          ['Hier', 'wird', 'Deutsch', 'gesprochen.'],
        ],
        deCols: [0, 1, 2, 3],
      },
      tip: 'Tekil → `wird`, çoğul → `werden`. Partizip’i (geçmiş hâli) A2’den biliyorsun: `gemacht`, `geöffnet`, `geschlossen`.',
    },
    {
      title: 'Duyurularda ve tabelalarda',
      examples: [
        { de: 'Hier wird Türkisch gesprochen.', tr: 'Burada Türkçe konuşulur.' },
        { de: 'Die Praxis wird um 18 Uhr geschlossen.', tr: 'Muayenehane saat 18’de kapanır.' },
        { de: 'Das Paket wird heute geliefert.', tr: 'Paket bugün teslim ediliyor.' },
        { de: 'Hier wird nicht geraucht!', tr: 'Burada sigara içilmez!' },
      ],
    },
    {
      title: '`von` = … tarafından',
      text: ['Kimin yaptığını söylemek istersen `von` + Dativ kullanılır:'],
      examples: [
        { de: 'Das Auto wird von meinem Sohn repariert.', tr: 'Araba oğlum tarafından tamir ediliyor.' },
        { de: 'Der Patient wird von Doktor Weber operiert.', tr: 'Hasta, Doktor Weber tarafından ameliyat ediliyor.' },
      ],
      tip: 'Çoğu zaman `von …` hiç söylenmez – önemli olan yapılan iştir.',
    },
    {
      title: 'Ne oluyor?',
      examples: [
        { de: 'Was wird hier gebaut?', tr: 'Burada ne inşa ediliyor?' },
        { de: 'Hier wird ein Supermarkt gebaut.', tr: 'Burada bir süpermarket inşa ediliyor.' },
        { de: 'Das Haus wird verkauft.', tr: 'Ev satılıyor.' },
      ],
    },
  ],
  practice: ex(
    gap('Das Auto ___ repariert.', ['wird', 'werden', 'wirst'], 0, 'Araba tamir ediliyor.'),
    gap('Die Pakete ___ morgen geliefert.', ['werden', 'wird', 'werde'], 0, 'Paketler yarın teslim ediliyor.'),
    gap('Hier wird Deutsch ___.', ['gesprochen', 'sprechen', 'spricht'], 0, 'Burada Almanca konuşulur.'),
    gap('Das Formular wird hier ___.', ['ausgefüllt', 'ausfüllen', 'füllt'], 0, 'Form burada doldurulur.'),
    meaning('Hier wird Türkisch gesprochen.', ['Burada Türkçe konuşulur.', 'Burada Türkçe konuşuyorum.', 'Burada Türkçe konuşmak yasak.'], 0),
    meaning('Das Haus wird verkauft.', ['Ev satılıyor.', 'Evi satıyorum.', 'Ev satın alıyorum.'], 0),
    meaning('Mein Vater wird morgen operiert.', ['Babam yarın ameliyat edilecek.', 'Babam yarın ameliyat yapacak.', 'Babam dün ameliyat oldu.'], 0),
    pick('Hangisi **edilgen** (Passiv)?', ['Das Auto wird repariert.', 'Mein Sohn repariert das Auto.', 'Ich repariere das Auto.'], 0),
    situation('Eczanenin kapısında “Burada sigara içilmez” yazıyor. Almancası hangisi?', ['Hier wird nicht geraucht.', 'Hier rauche ich nicht.', 'Hier wird nicht rauchen.'], 0),
    compare(['Die Briefe werden heute geschickt.', 'Die Briefe wird heute geschickt.'], 0, { why: 'Çoğul (`die Briefe`) → `werden`.' }),
    compare(['Das Paket wird geliefert.', 'Das Paket wird liefern.'], 0, { why: 'Passiv: `werden` + **Partizip** (`geliefert`).' }),
    translate('Burada ne inşa ediliyor?', ['Was wird hier gebaut?', 'Was baut hier?', 'Was wird hier bauen?'], 0),
    match('Eşleştir.', [
      ['bauen', 'inşa etmek'],
      ['liefern', 'teslim etmek'],
      ['verkaufen', 'satmak'],
      ['operieren', 'ameliyat etmek'],
    ]),
    order('Das Paket wird heute geliefert.', 'Paket bugün teslim ediliyor.'),
    err('Die Fenster wird geputzt.', 2, 'werden', 'Pencereler siliniyor.', 'Çoğul → `werden`.'),
    read({ title: 'Hastanede bir gün', text: ['Im Krankenhaus beginnt der Tag früh.', 'Um sechs Uhr wird das Frühstück gebracht.', 'Um acht Uhr wird Herr Demir operiert.', 'Danach wird das Zimmer geputzt.', 'Am Nachmittag werden die Patienten besucht.'] }, [
      { q: 'Saat altıda ne getiriliyor?', opts: ['Kahvaltı', 'İlaç', 'Gazete'], a: 0 },
      { q: 'Saat sekizde ne oluyor?', opts: ['Bay Demir ameliyat ediliyor', 'Oda temizleniyor', 'Hastalar ziyaret ediliyor'], a: 0 },
      { q: 'Öğleden sonra ne oluyor?', opts: ['Hastalar ziyaret ediliyor', 'Kahvaltı getiriliyor', 'Bay Demir eve gidiyor'], a: 0 },
    ]),
    typeIn('Partizip’i yaz.', ['geputzt'], { de: 'Das Fenster wird ___. (putzen)', tr: 'Pencere siliniyor.' }),
  ),
  review: ex(
    tf('Hier wird Deutsch gesprochen.', true, { tr: 'Burada Almanca konuşulur.' }),
    gap('Die Briefe ___ heute geschickt.', ['werden', 'wird', 'werdet'], 0, 'Mektuplar bugün gönderiliyor.'),
  ),
  test: ex(
    gap('Das Essen ___ gekocht.', ['wird', 'werden', 'wirst'], 0, 'Yemek pişiriliyor.'),
    gap('Hier wird ein Haus ___.', ['gebaut', 'bauen', 'baut'], 0, 'Burada bir ev inşa ediliyor.'),
    meaning('Das Paket wird heute geliefert.', ['Paket bugün teslim ediliyor.', 'Paketi bugün teslim ediyorum.', 'Paket dün geldi.'], 0),
    translate('Burada Türkçe konuşulur.', ['Hier wird Türkisch gesprochen.', 'Hier wird Türkisch sprechen.', 'Hier werden Türkisch gesprochen.'], 0),
    pick('`Der Arzt operiert meinen Vater.` → Passiv nasıl olur?', ['Mein Vater wird operiert.', 'Mein Vater operiert.', 'Mein Vater wird operieren.'], 0),
    typeIn('Boşluğa wird veya werden yaz.', ['werden'], { de: 'Die Fenster ___ geputzt.', tr: 'Pencereler siliniyor.' }),
  ),
  summary: [
    'Passiv = kimin yaptığı önemli değil: `Das Auto wird repariert.` (Araba tamir ediliyor.)',
    '`wird` / `werden` (2. yer) + **Partizip** (en sonda): `Hier wird Deutsch gesprochen.`',
    '`von` = … tarafından: `von meinem Sohn` · Tabela: `Hier wird nicht geraucht.`',
  ],
});

// ---------------------------------------------------------------------------
const passivPraet = lesson({
  id: 'b1-passiv-praet',
  title: 'Passiv: wurde gemacht',
  goal: 'Geçmişte edilgen yapıyı öğreneceksin: `Das Haus wurde 1990 gebaut.` = Ev 1990’da inşa edildi.',
  intro: [
    '“Ev 1990’da yapıldı.” “Mektup dün gönderildi.” “Hırsız yakalandı.”',
    'Geçmişte edilgen yapı için `wurde` + Partizip kullanılır. Haberlerde ve resmî yazılarda çok sık geçer.',
  ],
  words: [
    other('wurde', 'wurde', '-ıldı, -ildi (geçmiş, edilgen); oldu', { ok: 'vurde', forms: ['wurden', 'wurdest', 'wurdet'] }),
    verb('verletzen', 'verletzen', 'yaralamak', { ok: 'ferletsın', forms: ['verletzt'] }),
    verb('stehlen', 'stehlen', 'çalmak (hırsızlık)', { ok: 'ştelın', forms: ['stiehlt', 'gestohlen'] }),
    noun('dieb', 'der', 'Dieb', 'hırsız', { pl: 'Diebe', ok: 'diip' }),
    verb('festnehmen', 'festnehmen', 'yakalamak, gözaltına almak', { ok: 'festneemın', forms: ['festgenommen'] }),
    verb('gruenden', 'gründen', 'kurmak (şirket, dernek)', { ok: 'gründın', forms: ['gegründet'] }),
  ],
  known: ['gerufen'],
  reuse: ['verein', 'krankenhaus', 'unfall', 'geboren'],
  skills: [{ id: 'passiv-praeteritum', title: 'Edilgen yapı: wurde + Partizip', type: 'grammar' }],
  explain: [
    {
      title: '`wird` → `wurde`',
      text: ['Şimdiki zamanda `wird`, geçmişte **`wurde`**:'],
      pairs: [
        { tr: 'Ev inşa ediliyor.', de: 'Das Haus {wird} gebaut.' },
        { tr: 'Ev inşa edildi.', de: 'Das Haus {wurde} gebaut.' },
      ],
      tip: 'Çoğul: `werden` → `wurden`: `Die Briefe wurden geschickt.`',
    },
    {
      title: 'Kişilere göre',
      table: {
        head: ['kişi', 'werden (geçmiş)'],
        rows: [
          ['ich', 'wurde'],
          ['du', 'wurdest'],
          ['er / sie / es', 'wurde'],
          ['wir', 'wurden'],
          ['ihr', 'wurdet'],
          ['sie / Sie', 'wurden'],
        ],
        deCols: [0, 1],
      },
      tip: 'Edilgen yapıda en çok `wurde` ve `wurden` kullanılır.',
    },
    {
      title: 'Haberlerde',
      examples: [
        { de: 'Gestern wurde in Köln ein Auto gestohlen.', tr: 'Dün Köln’de bir araba çalındı.' },
        { de: 'Der Dieb wurde festgenommen.', tr: 'Hırsız yakalandı.' },
        { de: 'Bei dem Unfall wurden zwei Menschen verletzt.', tr: 'Kazada iki kişi yaralandı.' },
        { de: 'Der Verein wurde 1985 gegründet.', tr: 'Dernek 1985’te kuruldu.' },
      ],
    },
    {
      title: '`wurde` = oldu',
      text: ['`wurde` tek başına “oldu” demektir (`werden` = olmak):'],
      examples: [
        { de: 'Er wurde Arzt.', tr: 'Doktor oldu.' },
        { de: 'Es wurde kalt.', tr: 'Hava soğudu.' },
      ],
      tip: '`wurde` + **Partizip** = edilgen (-ıldı). `wurde` + isim / sıfat = oldu.',
    },
    {
      title: 'Hayatımdan',
      examples: [
        { de: 'Ich wurde 1972 in Ankara geboren.', tr: '1972’de Ankara’da doğdum.' },
        { de: 'Meine Kinder wurden in Deutschland geboren.', tr: 'Çocuklarım Almanya’da doğdu.' },
      ],
      tip: '`Ich bin … geboren.` ve `Ich wurde … geboren.` – ikisi de doğru. Resmî yazılarda `wurde` görürsün.',
    },
  ],
  practice: ex(
    gap('Das Haus ___ 1990 gebaut.', ['wurde', 'wird', 'wurden'], 0, 'Ev 1990’da inşa edildi.'),
    gap('Die Briefe ___ gestern geschickt.', ['wurden', 'wurde', 'werden'], 0, 'Mektuplar dün gönderildi.'),
    gap('Der Dieb wurde ___.', ['festgenommen', 'festnehmen', 'genommen'], 0, 'Hırsız yakalandı.'),
    gap('Bei dem Unfall wurden zwei Menschen ___.', ['verletzt', 'verletzen', 'gestohlen'], 0, 'Kazada iki kişi yaralandı.'),
    meaning('Gestern wurde ein Auto gestohlen.', ['Dün bir araba çalındı.', 'Dün bir araba çaldım.', 'Yarın bir araba çalınacak.'], 0),
    meaning('Meine Kinder wurden in Deutschland geboren.', ['Çocuklarım Almanya’da doğdu.', 'Çocuklarım Almanya’da büyüdü.', 'Çocuklarım Almanya’ya taşındı.'], 0),
    meaning('Es wurde kalt.', ['Hava soğudu.', 'Hava soğuk olacak.', 'Hava soğuk değil.'], 0),
    pick('Hangisi **geçmişte** edilgen?', ['Das Paket wurde geliefert.', 'Das Paket wird geliefert.', 'Das Paket liefert.'], 0),
    compare(['Die Fenster wurden geputzt.', 'Die Fenster wurde geputzt.'], 0),
    translate('Dernek 1985’te kuruldu.', ['Der Verein wurde 1985 gegründet.', 'Der Verein wird 1985 gegründet.', 'Der Verein wurde 1985 gründen.'], 0),
    match('Eşleştir.', [
      ['gestohlen', 'çalındı'],
      ['verletzt', 'yaralandı'],
      ['gegründet', 'kuruldu'],
      ['festgenommen', 'yakalandı'],
    ]),
    order('Der Dieb wurde gestern festgenommen.', 'Hırsız dün yakalandı.'),
    err('Das Auto wurden repariert.', 2, 'wurde', 'Araba tamir edildi.', 'Tekil → `wurde`.'),
    read({ title: 'Haber', text: ['Dieb in Supermarkt festgenommen', 'Am Freitag wurde in einem Supermarkt in Bremen Geld gestohlen.', 'Die Polizei wurde sofort gerufen.', 'Der Dieb wurde nach zehn Minuten festgenommen.', 'Kein Mensch wurde verletzt.', 'Das Geld wurde gefunden.'] }, [
      { q: 'Süpermarketten ne çalındı?', opts: ['Para', 'Bir araba', 'Yiyecek'], a: 0 },
      { q: 'Hırsız ne zaman yakalandı?', opts: ['On dakika sonra', 'Bir saat sonra', 'Ertesi gün'], a: 0 },
      { q: 'Biri yaralandı mı?', opts: ['Hayır, kimse yaralanmadı', 'Evet, kasiyer', 'Evet, hırsız'], a: 0 },
    ]),
    typeIn('Boşluğa wurde veya wurden yaz.', ['wurde'], { de: 'Das Haus ___ verkauft.', tr: 'Ev satıldı.' }),
  ),
  review: ex(
    tf('Der Dieb wurde festgenommen.', true, { tr: 'Hırsız yakalandı.' }),
    gap('Ich ___ 1970 in Izmir geboren.', ['wurde', 'würde', 'wurden'], 0, '1970’te İzmir’de doğdum.'),
  ),
  test: ex(
    gap('Die Pakete ___ gestern geliefert.', ['wurden', 'wurde', 'werden'], 0, 'Paketler dün teslim edildi.'),
    gap('Das Geld wurde ___.', ['gestohlen', 'stehlen', 'stiehlt'], 0, 'Para çalındı.'),
    meaning('Bei dem Unfall wurden zwei Menschen verletzt.', ['Kazada iki kişi yaralandı.', 'Kazada iki kişi öldü.', 'Kazada kimse yaralanmadı.'], 0),
    translate('Ev satıldı.', ['Das Haus wurde verkauft.', 'Das Haus wird verkauft.', 'Das Haus wurde verkaufen.'], 0),
    pick('`Er wurde Arzt.` ne demek?', ['Doktor oldu.', 'Doktor tarafından …', 'Doktora gitti.'], 0, { lang: 'tr' }),
    typeIn('Partizip’i yaz.', ['gebaut'], { de: 'Die Schule wurde 1960 ___. (bauen)', tr: 'Okul 1960’ta inşa edildi.' }),
  ),
  summary: [
    'Geçmişte edilgen: **`wurde` / `wurden` + Partizip**: `Das Haus wurde 1990 gebaut.`',
    'Haberlerde: `gestohlen` (çalındı), `verletzt` (yaralandı), `festgenommen` (yakalandı), `gegründet` (kuruldu)',
    '`wurde` + isim / sıfat = oldu: `Er wurde Arzt.` · `Ich wurde 1972 geboren.`',
  ],
});

// ---------------------------------------------------------------------------
const passivModal = lesson({
  id: 'b1-passiv-modal',
  title: 'muss gemacht werden',
  goal: 'Modal fiille edilgen yapıyı öğreneceksin: `Das Formular muss unterschrieben werden.` = Formun imzalanması gerekiyor.',
  intro: [
    '“Form imzalanmalı.” “Kira ayın 3’üne kadar ödenmeli.” “Burada sigara içilemez.”',
    'Resmî yazılarda bu yapı çok sık geçer: **modal fiil + Partizip + werden**. Bu derste onu tanıyacaksın.',
  ],
  words: [
    verb('einreichen', 'einreichen', '(belge) teslim etmek, vermek', { ok: 'aynrayhın', forms: ['reiche ein', 'reicht ein', 'eingereicht'] }),
    verb('beachten', 'beachten', 'dikkate almak, uymak', { ok: 'beahtın', forms: ['beachtet'] }),
    verb('abgeben', 'abgeben', 'teslim edip bırakmak', { ok: 'apgeebın', forms: ['gebe ab', 'gibt ab', 'abgegeben'] }),
    verb('erledigen', 'erledigen', 'halletmek, bitirmek', { ok: 'erleedigın', forms: ['erledigt'] }),
    noun('nachweis', 'der', 'Nachweis', 'belge, kanıt', { pl: 'Nachweise', ok: 'naahvays' }),
    adj('notwendig', 'notwendig', 'gerekli', { ok: 'nootvendih' }),
  ],
  reuse: ['antrag', 'unterlagen', 'frist', 'unterschreiben', 'rechnung', 'miete'],
  skills: [{ id: 'passiv-modal', title: 'Edilgen yapı: muss … werden', type: 'grammar' }],
  explain: [
    {
      title: 'Modal fiil + Passiv',
      text: ['Modal fiil 2. yerde durur, en sonda iki kelime gelir: **Partizip + `werden`**.'],
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['1', '2 (modal)', 'ortada', 'en sonda'],
        rows: [
          ['Das Formular', 'muss', 'heute', 'unterschrieben werden.'],
          ['Die Miete', 'muss', 'bis zum 3.', 'bezahlt werden.'],
          ['Hier', 'darf', 'nicht', 'geraucht werden.'],
        ],
        deCols: [0, 1, 2, 3],
      },
      tip: 'Türkçe: imzala**n**-malı, öde**n**-meli, iç**il**-emez.',
    },
    {
      title: 'Resmî yazılarda',
      examples: [
        { de: 'Der Antrag muss bis zum 15. März eingereicht werden.', tr: 'Başvuru 15 Mart’a kadar teslim edilmeli.' },
        { de: 'Die Unterlagen können auch mit der Post geschickt werden.', tr: 'Belgeler posta ile de gönderilebilir.' },
        { de: 'Die Frist muss beachtet werden.', tr: 'Son tarihe uyulmalı.' },
      ],
      tip: 'Bu cümlelerde işi **kim** yapacak? Çoğu zaman **sen**! `muss … werden` = senin yapman gerekiyor.',
    },
    {
      title: 'Ne anlama geliyor?',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['muss … werden', '-meli, -malı'],
          ['kann … werden', '-ebilir'],
          ['darf nicht … werden', '-emez, yasak'],
          ['soll … werden', '-mesi isteniyor'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Evde ve dairede',
      examples: [
        { de: 'Die Wohnung muss noch geputzt werden.', tr: 'Evin daha temizlenmesi gerekiyor.' },
        { de: 'Das kann morgen erledigt werden.', tr: 'Bu yarın halledilebilir.' },
        { de: 'Der Nachweis muss beim Bürgeramt abgegeben werden.', tr: 'Belge Bürgeramt’a teslim edilmeli.' },
      ],
    },
  ],
  practice: ex(
    gap('Das Formular muss heute unterschrieben ___.', ['werden', 'wird', 'wurde'], 0, 'Formun bugün imzalanması gerekiyor.'),
    gap('Die Miete muss bis zum 3. ___ werden.', ['bezahlt', 'bezahlen', 'bezahle'], 0, 'Kiranın ayın 3’üne kadar ödenmesi gerekiyor.'),
    gap('Hier ___ nicht geraucht werden.', ['darf', 'muss', 'wird'], 0, 'Burada sigara içilemez.'),
    gap('Die Unterlagen ___ auch mit der Post geschickt werden.', ['können', 'kann', 'könnt'], 0, 'Belgeler posta ile de gönderilebilir.'),
    meaning('Der Antrag muss bis zum 15. März eingereicht werden.', ['Başvuru 15 Mart’a kadar teslim edilmeli.', 'Başvuru 15 Mart’ta teslim edildi.', 'Başvuru 15 Mart’tan sonra teslim edilebilir.'], 0),
    meaning('Das kann morgen erledigt werden.', ['Bu yarın halledilebilir.', 'Bu yarın halledilmeli.', 'Bu dün halledildi.'], 0),
    meaning('Die Frist muss beachtet werden.', ['Son tarihe uyulmalı.', 'Son tarih önemli değil.', 'Son tarih uzatıldı.'], 0),
    pick('`muss … werden` ne anlama gelir?', ['-meli, -malı', '-ebilir', '-ıldı'], 0, { lang: 'tr' }),
    situation('Bir mektupta “Belgeler 1 Haziran’a kadar teslim edilmeli” diye yazıyor. Almancası hangisi?', ['Die Unterlagen müssen bis zum 1. Juni eingereicht werden.', 'Die Unterlagen wurden am 1. Juni eingereicht.', 'Die Unterlagen können eingereicht werden.'], 0),
    compare(['Die Wohnung muss geputzt werden.', 'Die Wohnung muss werden geputzt.'], 0, { why: 'En sonda: **Partizip + `werden`**.' }),
    translate('Form imzalanmalı.', ['Das Formular muss unterschrieben werden.', 'Das Formular muss unterschreiben werden.', 'Das Formular wird unterschreiben.'], 0),
    match('Eşleştir.', [
      ['einreichen', 'teslim etmek'],
      ['beachten', 'dikkate almak'],
      ['erledigen', 'halletmek'],
      ['notwendig', 'gerekli'],
    ]),
    order('Der Antrag muss heute eingereicht werden.', 'Başvuru bugün teslim edilmeli.'),
    err('Die Rechnung muss bezahlt wird.', 4, 'werden', 'Faturanın ödenmesi gerekiyor.', 'Modal fiille: Partizip + `werden`.'),
    read({ title: 'Resmî mektup', text: ['Sehr geehrte Frau Aydın,', 'Ihr Antrag ist bei uns angekommen.', 'Wir brauchen noch zwei Nachweise:', '1. Ihren Ausweis', '2. Ihren Mietvertrag', 'Die Unterlagen müssen bis zum 30. April eingereicht werden.', 'Sie können auch mit der Post geschickt werden.', 'Mit freundlichen Grüßen', 'Ihr Bürgeramt'] }, [
      { q: 'Bayan Aydın’dan ne isteniyor?', opts: ['İki belge daha', 'Para', 'Yeni bir başvuru'], a: 0 },
      { q: 'Belgeler ne zamana kadar teslim edilmeli?', opts: ['30 Nisan’a kadar', '30 Mart’a kadar', 'Hemen'], a: 0 },
      { q: 'Belgeler nasıl gönderilebilir?', opts: ['Posta ile de', 'Sadece şahsen', 'Telefonla'], a: 0 },
    ]),
    typeIn('Boşluğa doğru kelimeyi yaz.', ['werden'], { de: 'Die Wohnung muss geputzt ___.', tr: 'Evin temizlenmesi gerekiyor.' }),
  ),
  review: ex(
    tf('Hier darf nicht geraucht werden.', true, { tr: 'Burada sigara içilemez.' }),
    gap('Der Antrag muss bis Freitag ___ werden.', ['eingereicht', 'einreichen', 'reicht'], 0, 'Başvuru cumaya kadar teslim edilmeli.'),
  ),
  test: ex(
    gap('Das ___ morgen erledigt werden.', ['kann', 'können', 'wird'], 0, 'Bu yarın halledilebilir.'),
    gap('Die Rechnung muss bezahlt ___.', ['werden', 'wird', 'wurde'], 0, 'Faturanın ödenmesi gerekiyor.'),
    meaning('Die Unterlagen können auch mit der Post geschickt werden.', ['Belgeler posta ile de gönderilebilir.', 'Belgeler posta ile gönderilmeli.', 'Belgeler posta ile gönderildi.'], 0),
    translate('Son tarihe uyulmalı.', ['Die Frist muss beachtet werden.', 'Die Frist wird beachtet.', 'Die Frist kann beachtet werden.'], 0),
    pick('`darf nicht … werden` ne anlama gelir?', ['-emez, yasak', '-meli', '-ebilir'], 0, { lang: 'tr' }),
    typeIn('Partizip’i yaz.', ['unterschrieben'], { de: 'Der Vertrag muss ___ werden. (unterschreiben)', tr: 'Sözleşmenin imzalanması gerekiyor.' }),
  ),
  summary: [
    'Modal + Passiv: modal fiil (2. yer) … **Partizip + `werden`** (en sonda): `Das Formular muss unterschrieben werden.`',
    '`muss … werden` = -meli · `kann … werden` = -ebilir · `darf nicht … werden` = -emez',
    'Resmî yazılarda: `eingereicht`, `beachtet`, `erledigt` – işi yapması gereken çoğu zaman **sensin**!',
  ],
});

export const B1_CH6: ChapterDef = {
  id: 'b1-6',
  title: 'Edilgen yapı (Passiv)',
  description: 'wird gemacht, wurde gemacht, muss gemacht werden – resmî yazılarda çok kullanılan yapı.',
  topics: [{ id: 'b1-6-1', title: 'Passiv', lessons: [passiv, passivPraet, passivModal] }],
};
