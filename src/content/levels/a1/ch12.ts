// A1 – Bölüm 12: İş ve meslek (Berufe, Arbeit) + A1 genel tekrar
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const berufe = lesson({
  id: 'a1-berufe',
  title: 'Meslekler',
  goal: 'Meslek adlarını ve “Mesleğiniz ne?” sorusunu cevaplamayı öğreneceksin.',
  intro: ['Formlarda, doktorda, yeni tanıştığın insanlarla: “Mesleğiniz ne?” sorusu çok sorulur.', 'Bu derste meslek adlarını ve mesleğini söylemeyi öğreneceksin.'],
  words: [
    noun('beruf', 'der', 'Beruf', 'meslek', { ok: 'buruf', pl: 'Berufe' }),
    phrase('von-beruf', 'Was sind Sie von Beruf?', 'Mesleğiniz ne?', { ok: 'vas zint zii fon buruf' }),
    noun('lehrer', 'der', 'Lehrer', 'öğretmen (erkek)', { ok: 'leerır', em: '🧑‍🏫', pl: 'Lehrer', cat: 'meslek' }),
    noun('verkaeufer', 'der', 'Verkäufer', 'satıcı (erkek)', { ok: 'ferkoyfır', pl: 'Verkäufer', cat: 'meslek' }),
    noun('koch', 'der', 'Koch', 'aşçı (erkek)', { ok: 'koh', em: '🧑‍🍳', pl: 'Köche', cat: 'meslek' }),
    noun('friseur', 'der', 'Friseur', 'kuaför / berber (erkek)', { ok: 'frizöör', em: '💇', pl: 'Friseure', cat: 'meslek' }),
    noun('krankenschwester', 'die', 'Krankenschwester', 'hemşire', { ok: 'krankınşvestır', pl: 'Krankenschwestern', cat: 'meslek' }),
    noun('hausfrau', 'die', 'Hausfrau', 'ev hanımı', { ok: 'hausfrau', pl: 'Hausfrauen', cat: 'meslek' }),
    noun('rentner', 'der', 'Rentner', 'emekli (erkek)', { ok: 'rentnır', pl: 'Rentner', cat: 'meslek' }),
    other('als', 'als', '… olarak', { ok: 'als' }),
  ],
  known: ['Lehrerin', 'Verkäuferin', 'Köchin', 'Rentnerin', 'Friseurin'],
  reuse: ['arzt', 'arbeiten'],
  skills: [{ id: 'berufe', title: 'Meslekler', type: 'vocab' }],
  explain: [
    {
      title: 'Meslekler',
      table: {
        head: ['Türkçe', 'erkek', 'kadın'],
        rows: [
          ['öğretmen', 'der Lehrer', 'die Lehrerin'],
          ['satıcı', 'der Verkäufer', 'die Verkäuferin'],
          ['aşçı', 'der Koch', 'die Köchin'],
          ['kuaför', 'der Friseur', 'die Friseurin'],
          ['emekli', 'der Rentner', 'die Rentnerin'],
          ['doktor', 'der Arzt', 'die Ärztin'],
        ],
        deCols: [1, 2],
      },
      tip: 'Kadınlar için çoğu meslekte sona **-in** eklenir: `Lehrer` → `Lehrerin`.',
    },
    {
      title: 'Mesleğiniz ne?',
      examples: [
        { de: 'Was sind Sie von Beruf?', tr: 'Mesleğiniz ne?' },
        { de: 'Ich bin Hausfrau.', tr: 'Ev hanımıyım.' },
        { de: 'Ich bin Rentnerin.', tr: 'Emekliyim.' },
        { de: 'Mein Mann ist Koch.', tr: 'Eşim aşçı.' },
        { de: 'Meine Tochter ist Krankenschwester.', tr: 'Kızım hemşire.' },
      ],
      warn: 'Meslekten önce **artikel yok**: `Ich bin Lehrerin.` (`Ich bin eine Lehrerin.` denmez.)',
    },
    {
      title: '`als` = olarak',
      examples: [
        { de: 'Ich arbeite als Verkäuferin.', tr: 'Satıcı olarak çalışıyorum.' },
        { de: 'Er arbeitet als Friseur.', tr: 'O kuaför olarak çalışıyor.' },
      ],
      tip: '`du` ile: `Was bist du von Beruf?`',
    },
  ],
  practice: ex(
    gap('Ich bin ___.', ['Hausfrau', 'eine Hausfrau', 'die Hausfrau'], 0, 'Ev hanımıyım.', { why: 'Meslekten önce artikel yok: `Ich bin Hausfrau.`' }),
    gap('Sie ist ___. Sie arbeitet in der Schule.', ['Lehrerin', 'Lehrer', 'Köchin'], 0, 'O öğretmen. Okulda çalışıyor.'),
    gap('Er arbeitet ___ Koch.', ['als', 'am', 'um'], 0, 'O aşçı olarak çalışıyor.'),
    pick('Kadın satıcı hangisi?', ['die Verkäuferin', 'der Verkäufer', 'die Lehrerin'], 0),
    pick('Saç kesen kişi kim?', ['der Friseur', 'der Koch', 'der Lehrer'], 0),
    meaning('Was sind Sie von Beruf?', ['Mesleğiniz ne?', 'Nerede çalışıyorsunuz?', 'Nasılsınız?'], 0),
    meaning('Ich bin Rentner.', ['Emekliyim.', 'Öğretmenim.', 'Çalışıyorum.'], 0),
    situation('Biri mesleğini soruyor. Ev hanımısın.', ['Ich bin Hausfrau.', 'Ich habe Hausfrau.', 'Ich bin die Hausfrau von Beruf.'], 0),
    match('Eşleştir.', [
      ['der Lehrer', 'öğretmen'],
      ['der Koch', 'aşçı'],
      ['die Krankenschwester', 'hemşire'],
      ['der Rentner', 'emekli'],
    ]),
    read({ text: ['Das ist Familie Demir.', 'Herr Demir ist Koch.', 'Frau Demir arbeitet als Verkäuferin im Supermarkt.', 'Die Tochter ist Krankenschwester.', 'Der Opa ist Rentner.'] }, [
      { q: 'Demir Bey’in mesleği ne?', opts: ['Aşçı', 'Satıcı', 'Öğretmen'], a: 0 },
      { q: 'Demir Hanım nerede çalışıyor?', opts: ['Süpermarkette', 'Hastanede', 'Okulda'], a: 0 },
      { q: 'Kim emekli?', opts: ['Dede', 'Kızı', 'Demir Bey'], a: 0 },
    ]),
    order('Ich arbeite als Verkäuferin.', 'Satıcı olarak çalışıyorum.'),
    err('Meine Mutter ist Lehrer.', 3, 'Lehrerin', 'Annem öğretmen.', 'Kadın için sona `-in`: `Lehrerin`.'),
    typeIn('Almanca yaz: meslek', ['Beruf', 'der Beruf'], { tr: 'meslek' }),
  ),
  review: ex(
    tf('Er ist Friseur.', true, { tr: 'O kuaför.' }),
    gap('Meine Oma ist ___.', ['Rentnerin', 'Rentner', 'Koch'], 0, 'Büyükannem emekli.'),
  ),
  test: ex(
    pick('`die Hausfrau` ne demek?', ['ev hanımı', 'kadın satıcı', 'hemşire'], 0, { lang: 'tr' }),
    translate('Öğretmenim. (kadın)', ['Ich bin Lehrerin.', 'Ich bin eine Lehrer.', 'Ich habe Lehrerin.'], 0),
    gap('Was ___ Sie von Beruf?', ['sind', 'ist', 'bin'], 0, 'Mesleğiniz ne?'),
    meaning('Mein Sohn arbeitet als Koch.', ['Oğlum aşçı olarak çalışıyor.', 'Oğlum yemek yapmayı seviyor.', 'Oğlum aşçı olmak istiyor.'], 0),
    compare(['Sie ist Verkäuferin.', 'Sie ist eine Verkäuferin von Beruf.'], 0),
    typeIn('Almanca yaz: öğretmen (erkek)', ['Lehrer', 'der Lehrer'], { tr: 'öğretmen (erkek)' }),
  ),
  summary: [
    '`Was sind Sie von Beruf?` – `Ich bin Hausfrau.` (artikel yok!)',
    'Kadın: sona `-in`: `Lehrerin`, `Verkäuferin`, `Köchin`, `Rentnerin`',
    '`Ich arbeite als Verkäuferin.` = Satıcı olarak çalışıyorum.',
  ],
});

// ---------------------------------------------------------------------------
const arbeit = lesson({
  id: 'a1-arbeit',
  title: 'İşim',
  goal: 'İşini, çalışma saatlerini ve iş arkadaşlarını anlatmayı öğreneceksin.',
  intro: ['Kaç saat çalışıyorsun? Molan ne zaman? İş saat kaçta bitiyor?', 'Bu derste işini anlatmak için gereken kelimeleri öğreneceksin.'],
  words: [
    noun('firma', 'die', 'Firma', 'şirket / firma', { ok: 'firma', pl: 'Firmen' }),
    noun('kollege', 'der', 'Kollege', 'iş arkadaşı (erkek)', { ok: 'koleege', pl: 'Kollegen' }),
    noun('chef', 'der', 'Chef', 'patron / şef', { ok: 'şef', pl: 'Chefs' }),
    noun('pause', 'die', 'Pause', 'mola', { ok: 'pauze', pl: 'Pausen' }),
    noun('feierabend', 'der', 'Feierabend', 'iş çıkışı / mesai bitimi', { ok: 'fayırabınt' }),
    noun('teilzeit', 'die', 'Teilzeit', 'yarı zamanlı (iş)', { ok: 'tayltsayt' }),
    adj('arbeitslos', 'arbeitslos', 'işsiz', { ok: 'arbaytsloos' }),
  ],
  known: ['Kollegin', 'Chefin', 'Vollzeit'],
  reuse: ['arbeiten', 'stunde', 'von-bis', 'beruf'],
  skills: [{ id: 'arbeit', title: 'İşini anlatmak', type: 'communication' }],
  explain: [
    {
      title: 'İş yerinde',
      examples: [
        { de: 'Meine Firma ist in Köln.', tr: 'Şirketim Köln’de.' },
        { de: 'Mein Chef ist gut.', tr: 'Patronum iyi.' },
        { de: 'Meine Kollegin heißt Anna.', tr: 'İş arkadaşımın adı Anna.' },
      ],
      tip: 'Kadınlar için yine **-in**: `die Kollegin`, `die Chefin`.',
    },
    {
      title: 'Çalışma saatleri',
      examples: [
        { de: 'Ich arbeite von Montag bis Freitag.', tr: 'Pazartesiden cumaya kadar çalışıyorum.' },
        { de: 'Ich arbeite acht Stunden am Tag.', tr: 'Günde sekiz saat çalışıyorum.' },
        { de: 'Um zwölf Uhr habe ich Pause.', tr: 'Saat on ikide molam var.' },
        { de: 'Um fünf Uhr habe ich Feierabend.', tr: 'Saat beşte işten çıkıyorum.' },
      ],
      tip: '`Feierabend` = iş günü bitti, artık serbest zaman! Almanlar bu kelimeyi çok sever.',
    },
    {
      title: 'Teilzeit, Vollzeit, arbeitslos',
      examples: [
        { de: 'Ich arbeite Teilzeit.', tr: 'Yarı zamanlı çalışıyorum.' },
        { de: 'Mein Mann arbeitet Vollzeit.', tr: 'Eşim tam zamanlı çalışıyor.' },
        { de: 'Er ist arbeitslos.', tr: 'O işsiz.' },
      ],
    },
  ],
  practice: ex(
    gap('Um zwölf Uhr habe ich ___.', ['Pause', 'Chef', 'Firma'], 0, 'Saat on ikide molam var.'),
    gap('Ich arbeite acht ___ am Tag.', ['Stunden', 'Stunde', 'Minute'], 0, 'Günde sekiz saat çalışıyorum.'),
    gap('Um fünf Uhr habe ich ___.', ['Feierabend', 'Teilzeit', 'Kollege'], 0, 'Saat beşte işten çıkıyorum.'),
    meaning('Ich arbeite Teilzeit.', ['Yarı zamanlı çalışıyorum.', 'Tam zamanlı çalışıyorum.', 'Çalışmıyorum.'], 0),
    meaning('Er ist arbeitslos.', ['O işsiz.', 'O emekli.', 'O hasta.'], 0),
    pick('Kadın iş arkadaşı hangisi?', ['die Kollegin', 'der Kollege', 'die Chefin'], 0),
    situation('Biri saat kaçta işten çıktığını soruyor. Saat dörtte çıkıyorsun.', ['Um vier Uhr habe ich Feierabend.', 'Um vier Uhr habe ich Pause.', 'Um vier Uhr bin ich arbeitslos.'], 0),
    match('Eşleştir.', [
      ['die Firma', 'şirket'],
      ['der Chef', 'patron'],
      ['die Pause', 'mola'],
      ['der Kollege', 'iş arkadaşı'],
    ]),
    read(
      {
        title: 'Selin’in işi',
        text: ['Selin arbeitet als Verkäuferin.', 'Sie arbeitet Teilzeit, von neun bis eins.', 'Um elf Uhr hat sie Pause.', 'Ihre Kollegin heißt Maria.', 'Am Samstag muss sie nicht arbeiten.'],
      },
      [
        { q: 'Selin’in mesleği ne?', opts: ['Satıcı', 'Öğretmen', 'Aşçı'], a: 0 },
        { q: 'Selin nasıl çalışıyor?', opts: ['Yarı zamanlı', 'Tam zamanlı', 'Hiç çalışmıyor'], a: 0 },
        { q: 'Selin saat kaçta mola veriyor?', opts: ['11:00', '9:00', '13:00'], a: 0 },
        { q: 'Selin cumartesi çalışmak zorunda mı?', opts: ['Hayır', 'Evet'], a: 0 },
      ],
    ),
    order('Ich arbeite acht Stunden am Tag.', 'Günde sekiz saat çalışıyorum.'),
    err('Er arbeitet acht Stunde am Tag.', 3, 'Stunden', 'O günde sekiz saat çalışıyor.', 'Çoğul: `Stunden`.'),
    typeIn('Almanca yaz: mola', ['Pause', 'die Pause'], { tr: 'mola' }),
  ),
  review: ex(
    tf('Ich habe um fünf Uhr Feierabend.', true, { tr: 'Saat beşte işten çıkıyorum.' }),
    gap('Meine ___ ist in Köln.', ['Firma', 'Chef', 'Kollege'], 0, 'Şirketim Köln’de.'),
  ),
  test: ex(
    pick('`arbeitslos` ne demek?', ['işsiz', 'emekli', 'yorgun'], 0, { lang: 'tr' }),
    translate('Saat on ikide molam var.', ['Um zwölf Uhr habe ich Pause.', 'Um zwölf Uhr bin ich Pause.', 'Am zwölf Uhr habe ich Pause.'], 0),
    meaning('Mein Chef ist gut.', ['Patronum iyi.', 'İş arkadaşım iyi.', 'İşim iyi.'], 0),
    gap('Mein Mann arbeitet ___.', ['Vollzeit', 'Feierabend', 'Pause'], 0, 'Eşim tam zamanlı çalışıyor.'),
    situation('Ne iş yaptığını soruyorlar. Satıcı olarak yarı zamanlı çalışıyorsun.', ['Ich arbeite Teilzeit als Verkäuferin.', 'Ich bin arbeitslos.', 'Ich habe Feierabend.'], 0),
    typeIn('Almanca yaz: şirket', ['Firma', 'die Firma'], { tr: 'şirket / firma' }),
  ),
  summary: [
    '`die Firma`, `der Chef` / `die Chefin`, `der Kollege` / `die Kollegin`',
    '`Ich arbeite acht Stunden am Tag.` · `Um zwölf Uhr habe ich Pause.` · `Um fünf Uhr habe ich Feierabend.`',
    '`Teilzeit` / `Vollzeit` · `arbeitslos` = işsiz',
  ],
});

// ---------------------------------------------------------------------------
const tekrar = lesson({
  id: 'a1-tekrar',
  title: 'A1 genel tekrar',
  goal: 'A1’in en önemli konularını karışık alıştırmalarla tekrar edeceksin.',
  intro: [
    'Tebrikler! A1’in bütün bölümlerini bitirdin.',
    'Bu derste yeni kelime yok. Tanışmadan doktora, alışverişten modal fiillere kadar her şeyi karışık tekrar edeceksin.',
  ],
  words: [],
  reuse: ['heissen', 'wohnen', 'haben', 'moechte', 'termin', 'koennen', 'muessen', 'arzt'],
  skills: [{ id: 'a1-tekrar', title: 'A1 genel tekrar', type: 'communication' }],
  explain: [
    {
      title: 'A1’de neler öğrendin?',
      table: {
        head: ['Konu', 'Örnek'],
        rows: [
          ['tanışma', 'Ich heiße Ayşe. Ich komme aus der Türkei.'],
          ['fiil çekimi', 'ich wohne, du wohnst, er wohnt'],
          ['olumsuz', 'Ich habe keine Zeit. Ich komme nicht.'],
          ['istemek', 'Ich möchte einen Kaffee.'],
          ['zaman', 'am Montag um acht Uhr, im Mai'],
          ['fiil 2. yerde', 'Heute arbeite ich.'],
          ['modal fiil', 'Ich kann heute nicht kommen.'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'En önemli kurallar',
      text: [
        '**Fiil 2. yerde**: `Am Montag lerne ich Deutsch.`',
        '**Modal fiil + sondaki fiil**: `Ich muss zum Arzt gehen.`',
        '**der → einen**: `Ich habe einen Termin.`',
        '**am / um / im**: `am Freitag`, `um zehn Uhr`, `im Juli`',
      ],
      tip: 'Bir konuyu unuttuysan “Derslerim” bölümünden o derse dönebilirsin.',
    },
  ],
  practice: ex(
    situation('Kendini tanıtıyorsun.', ['Ich heiße Ayşe und komme aus der Türkei.', 'Ich heiße Ayşe und kommst aus der Türkei.', 'Ich bin Ayşe und komme in der Türkei.'], 0),
    gap('Wo ___ Sie?', ['wohnen', 'wohnst', 'wohnt'], 0, 'Nerede oturuyorsunuz?'),
    gap('Er ___ zwei Kinder.', ['hat', 'habe', 'hast'], 0, 'Onun iki çocuğu var.'),
    gap('Ich habe ___ Zeit.', ['keine', 'nicht', 'kein'], 0, 'Vaktim yok.'),
    gap('Ich möchte ___ Kaffee.', ['einen', 'eine', 'ein'], 0, 'Bir kahve istiyorum.'),
    gap('Der Termin ist am Freitag ___ zehn Uhr.', ['um', 'am', 'im'], 0, 'Randevu cuma günü saat onda.'),
    compare(['Am Montag lerne ich Deutsch.', 'Am Montag ich lerne Deutsch.'], 0),
    translate('Bugün doktora gitmem lazım.', ['Heute muss ich zum Arzt gehen.', 'Heute ich muss zum Arzt gehen.', 'Heute muss ich gehen zum Arzt.'], 0),
    meaning('Wie komme ich zum Bahnhof?', ['Gara nasıl gidebilirim?', 'Gar uzak mı?', 'Gar nerede?'], 0),
    meaning('Ich habe Kopfschmerzen.', ['Başım ağrıyor.', 'Ateşim var.', 'Karnım ağrıyor.'], 0),
    situation('Satıcı “Noch etwas?” diye soruyor. Başka bir şey istemiyorsun.', ['Nein, danke. Das ist alles.', 'Ja, gern.', 'Ich habe keine Zeit.'], 0),
    gap('Das Telefon ist in ___ Tasche.', ['der', 'dem', 'die'], 0, 'Telefon çantanın içinde.'),
    gap('Die Hose ist zu ___.', ['lang', 'Größe', 'Farbe'], 0, 'Pantolon fazla uzun.'),
    order('Am Wochenende besuche ich meine Familie.', 'Hafta sonu ailemi ziyaret ediyorum.'),
    order('Können Sie bitte langsam sprechen?', 'Lütfen yavaş konuşabilir misiniz?'),
    err('Meine Sohn heißt Emre.', 0, 'Mein', 'Oğlumun adı Emre.', '`der Sohn` → `mein Sohn`.'),
    err('Du fährst mit der Bus.', 3, 'dem', 'Otobüsle gidiyorsun.', '`der Bus` → `mit dem Bus`.'),
    read(
      {
        title: 'Ayşe’nin haftası',
        text: [
          'Ayşe wohnt in Köln.',
          'Am Montag und am Mittwoch arbeitet sie von acht bis zwölf Uhr.',
          'Am Dienstag muss sie zum Arzt gehen.',
          'Am Freitag lernt sie Deutsch.',
          'Am Sonntag besucht sie ihre Tochter.',
        ],
      },
      [
        { q: 'Ayşe hangi günler çalışıyor?', opts: ['Pazartesi ve çarşamba', 'Salı ve cuma', 'Cumartesi ve pazar'], a: 0 },
        { q: 'Ayşe salı günü ne yapmak zorunda?', opts: ['Doktora gitmek', 'Çalışmak', 'Almanca öğrenmek'], a: 0 },
        { q: 'Ayşe ne zaman Almanca öğreniyor?', opts: ['Cuma günü', 'Pazartesi günü', 'Pazar günü'], a: 0 },
        { q: 'Ayşe pazar günü kimi ziyaret ediyor?', opts: ['Kızını', 'Annesini', 'Doktoru'], a: 0 },
      ],
    ),
    typeIn('Boşluğa am, um veya im yaz.', ['im'], { de: 'Wir fahren ___ Juli in die Türkei.', tr: 'Temmuzda Türkiye’ye gidiyoruz.' }),
    match('Eşleştir.', [
      ['Gute Besserung!', 'Geçmiş olsun!'],
      ['Das gefällt mir.', 'Bunu beğendim.'],
      ['Was fehlt Ihnen?', 'Neyiniz var?'],
      ['Wie spät ist es?', 'Saat kaç?'],
    ]),
  ),
  review: ex(
    tf('Ich bin Hausfrau.', true, { tr: 'Ev hanımıyım.' }),
    compare(['Sie trägt eine Jacke.', 'Sie trägst eine Jacke.'], 0),
    meaning('Leider habe ich heute keine Zeit.', ['Maalesef bugün vaktim yok.', 'Bugün çok vaktim var.', 'Maalesef bugün gelemem.'], 0),
  ),
  test: ex(
    gap('___ du Deutsch?', ['Sprichst', 'Spricht', 'Spreche'], 0, 'Almanca konuşuyor musun?'),
    translate('Bir randevu istiyorum.', ['Ich möchte einen Termin.', 'Ich möchte ein Termin.', 'Ich möchten einen Termin.'], 0),
    gap('Heute ___ ich nicht arbeiten.', ['muss', 'musst', 'müssen'], 0, 'Bugün çalışmak zorunda değilim.'),
    meaning('Gibt es hier eine Apotheke?', ['Burada eczane var mı?', 'Eczane nerede?', 'Bu bir eczane mi?'], 0),
    situation('Birisi sana teşekkür ediyor. Ne dersin?', ['Bitte schön!', 'Danke schön!', 'Gute Besserung!'], 0),
    compare(['Um acht Uhr frühstücke ich.', 'Um acht Uhr ich frühstücke.'], 0),
    order('Ich brauche ein Medikament gegen Husten.', 'Öksürük için bir ilaca ihtiyacım var.'),
    typeIn('Almanca yaz: Geçmiş olsun!', ['Gute Besserung'], { tr: 'Geçmiş olsun!' }),
  ),
  summary: [
    'Tebrikler! A1’in temel konularını tamamladın.',
    'Fiil 2. yerde · modal fiil + sondaki fiil · `einen` / `keinen` · `am` / `um` / `im`',
    'Zorlandığın konuları “Tekrar et” bölümünden tekrar edebilirsin.',
  ],
});

export const A1_CH12: ChapterDef = {
  id: 'a1-12',
  title: 'İş ve meslek',
  description: 'Meslekler, işim ve A1 genel tekrar.',
  topics: [
    { id: 'a1-12-1', title: 'İş', lessons: [berufe, arbeit] },
    { id: 'a1-12-2', title: 'A1 genel tekrar', lessons: [tekrar] },
  ],
};
