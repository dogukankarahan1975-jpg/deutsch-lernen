// A2 – Bölüm 11: Boş zaman ve duygular (Hobbys, Gefühle, Reisen, Probleme)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const freizeit = lesson({
  id: 'a2-freizeit',
  title: 'Hobiler',
  goal: 'Hobilerini ve neyi en çok sevdiğini anlatmayı öğreneceksin: `gern – lieber – am liebsten`.',
  intro: ['Dikiş, kek yapmak, doğa yürüyüşü, bisiklet… Boş zamanında ne yapmayı seversin?', 'Bu derste yeni hobi kelimelerini ve “en çok” demeyi öğreneceksin.'],
  words: [
    verb('backen', 'backen', '(fırında) pişirmek: kek, ekmek', { ok: 'bakın', forms: ['backe', 'backt', 'gebacken'] }),
    verb('naehen', 'nähen', 'dikiş dikmek', { ok: 'neeın', forms: ['nähe', 'näht', 'genäht'] }),
    verb('wandern', 'wandern', 'doğa yürüyüşü yapmak', { ok: 'vandırn', forms: ['wandere', 'wandert', 'gewandert'] }),
    phrase('rad-fahren', 'Rad fahren', 'bisiklete binmek', { ok: 'raat faarın' }),
    noun('kino', 'das', 'Kino', 'sinema', { ok: 'kiino', em: '🎬', pl: 'Kinos', cat: 'yer' }),
    noun('ausflug', 'der', 'Ausflug', 'gezi', { ok: 'ausfluuk', pl: 'Ausflüge' }),
    noun('verein', 'der', 'Verein', 'dernek / kulüp', { ok: 'fereyn', pl: 'Vereine' }),
    phrase('am-liebsten', 'am liebsten', 'en çok (severek)', { ok: 'am liipstın' }),
    verb('sich-interessieren', 'sich interessieren für', '…e ilgi duymak', { ok: 'zih interesiirın füür', forms: ['interessiere', 'interessierst', 'interessiert'] }),
  ],
  reuse: ['gern', 'lieber', 'hobby', 'sport'],
  skills: [{ id: 'a2-freizeit', title: 'Hobiler ve tercihler', type: 'communication' }],
  explain: [
    {
      title: 'gern – lieber – am liebsten',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['gern', 'severek'],
          ['lieber', 'daha çok severek'],
          ['am liebsten', 'en çok severek'],
        ],
        deCols: [0],
      },
      examples: [
        { de: 'Ich lese gern.', tr: 'Okumayı severim.' },
        { de: 'Ich koche lieber.', tr: 'Yemek yapmayı daha çok severim.' },
        { de: 'Am liebsten backe ich Kuchen.', tr: 'En çok kek yapmayı severim.' },
      ],
      tip: '`Am liebsten` başta olunca fiil hemen arkasından gelir: `Am liebsten backe ich …`',
    },
    {
      title: 'Hobiler',
      examples: [
        { de: 'Am Wochenende wandern wir.', tr: 'Hafta sonu doğa yürüyüşü yapıyoruz.' },
        { de: 'Ich nähe gern Kleider.', tr: 'Elbise dikmeyi severim.' },
        { de: 'Mein Enkel fährt gern Rad.', tr: 'Torunum bisiklete binmeyi sever.' },
        { de: 'Wir machen am Sonntag einen Ausflug.', tr: 'Pazar günü bir gezi yapıyoruz.' },
        { de: 'Gehen wir heute ins Kino?', tr: 'Bugün sinemaya gidelim mi?' },
      ],
    },
    {
      title: '`sich interessieren für`',
      examples: [
        { de: 'Ich interessiere mich für Musik.', tr: 'Müziğe ilgi duyuyorum.' },
        { de: 'Interessierst du dich für Sport?', tr: 'Spora ilgin var mı?' },
        { de: 'Ich bin in einem Verein.', tr: 'Bir derneğe üyeyim.' },
      ],
      tip: 'Almanya’da birçok **dernek** (`der Verein`) var: spor, müzik, kadın grupları… Yeni insanlarla tanışmak ve Almanca konuşmak için harika!',
    },
  ],
  practice: ex(
    gap('Ich lese gern, aber am ___ backe ich Kuchen.', ['liebsten', 'lieber', 'gern'], 0, 'Okumayı severim ama en çok kek yapmayı severim.'),
    gap('Ich interessiere mich ___ Musik.', ['für', 'mit', 'auf'], 0, 'Müziğe ilgi duyuyorum.'),
    gap('Am Sonntag machen wir einen ___.', ['Ausflug', 'Verein', 'Kino'], 0, 'Pazar günü bir gezi yapıyoruz.'),
    gap('Mein Enkel fährt gern ___.', ['Rad', 'Kino', 'Verein'], 0, 'Torunum bisiklete binmeyi sever.'),
    meaning('Ich nähe gern.', ['Dikiş dikmeyi severim.', 'Yüzmeyi severim.', 'Yemek yapmayı severim.'], 0),
    meaning('Gehen wir heute ins Kino?', ['Bugün sinemaya gidelim mi?', 'Bugün sinemada mıyız?', 'Bugün sinema kapalı mı?'], 0),
    situation('Arkadaşın en çok ne yapmayı sevdiğini soruyor. En çok kek yapmayı seviyorsun.', ['Am liebsten backe ich Kuchen.', 'Am lieber backe ich Kuchen.', 'Am gern backe ich Kuchen.'], 0),
    compare(['Ich interessiere mich für Sport.', 'Ich interessiere mich mit Sport.'], 0),
    match('Eşleştir.', [
      ['backen', 'fırında pişirmek'],
      ['nähen', 'dikiş dikmek'],
      ['wandern', 'doğa yürüyüşü yapmak'],
      ['der Verein', 'dernek / kulüp'],
    ]),
    read(
      { title: 'Fatma’nın hobileri', text: ['Fatma hat drei Hobbys.', 'Sie näht gern und sie backt gern Kuchen.', 'Am liebsten wandert sie mit ihrer Freundin.', 'Sie ist auch in einem Verein für Frauen.'] },
      [
        { q: 'Fatma’nın kaç hobisi var?', opts: ['Üç', 'İki', 'Bir'], a: 0 },
        { q: 'Fatma en çok ne yapmayı seviyor?', opts: ['Arkadaşıyla doğa yürüyüşü', 'Dikiş dikmeyi', 'Kek yapmayı'], a: 0 },
        { q: 'Fatma nasıl bir derneğe üye?', opts: ['Kadınlar derneğine', 'Spor kulübüne', 'Müzik derneğine'], a: 0 },
      ],
    ),
    order('Am liebsten backe ich Kuchen.', 'En çok kek yapmayı severim.'),
    err('Ich interessiere sich für Musik.', 2, 'mich', 'Müziğe ilgi duyuyorum.', '`ich` ile `mich` kullanılır.'),
    typeIn('Almanca yaz: sinema', ['Kino', 'das Kino'], { tr: 'sinema' }),
  ),
  review: ex(
    tf('Wir wandern am Wochenende.', true, { tr: 'Hafta sonu doğa yürüyüşü yapıyoruz.' }),
    gap('Ich habe gestern einen Kuchen ___.', ['gebacken', 'backen', 'backe'], 0, 'Dün bir kek yaptım.'),
  ),
  test: ex(
    translate('En çok okumayı severim.', ['Am liebsten lese ich.', 'Am liebsten ich lese.', 'Am lieber lese ich.'], 0),
    gap('Interessierst du dich ___ Sport?', ['für', 'mit', 'an'], 0, 'Spora ilgin var mı?'),
    meaning('Wir machen am Samstag einen Ausflug.', ['Cumartesi bir gezi yapıyoruz.', 'Cumartesi derneğe gidiyoruz.', 'Cumartesi evde kalıyoruz.'], 0),
    pick('`der Verein` ne demek?', ['dernek / kulüp', 'gezi', 'sinema'], 0, { lang: 'tr' }),
    compare(['Am liebsten nähe ich.', 'Am liebsten ich nähe.'], 0),
    typeIn('Almanca yaz: gezi', ['Ausflug', 'der Ausflug'], { tr: 'gezi' }),
  ),
  summary: [
    '`gern` → `lieber` → `am liebsten` · `Am liebsten backe ich Kuchen.`',
    '`backen` · `nähen` · `wandern` · `Rad fahren` · `ins Kino gehen` · `einen Ausflug machen`',
    '`sich interessieren für` · `der Verein`',
  ],
});

// ---------------------------------------------------------------------------
const gefuehle = lesson({
  id: 'a2-gefuehle',
  title: 'Duygular',
  goal: 'Nasıl hissettiğini anlatmayı ve birini teselli etmeyi öğreneceksin.',
  intro: ['Seviniyorum, üzgünüm, memleketimi özlüyorum… Duygularını anlatabilmek çok önemli.', 'Bu derste duygu kelimelerini ve teselli cümlelerini öğreneceksin.'],
  words: [
    adj('froh', 'froh', 'memnun / sevinçli', { ok: 'froo' }),
    adj('traurig', 'traurig', 'üzgün', { ok: 'trauriih' }),
    adj('nervoes', 'nervös', 'gergin / heyecanlı', { ok: 'nervöös' }),
    adj('stolz', 'stolz', 'gururlu', { ok: 'ştolts' }),
    adj('allein', 'allein', 'yalnız', { ok: 'alayn' }),
    phrase('angst-haben', 'Angst haben', 'korkmak', { ok: 'angst haabın' }),
    verb('sich-aergern', 'sich ärgern', 'kızmak / sinirlenmek', { ok: 'zih ergırn', forms: ['ärgere', 'ärgert'] }),
    phrase('heimweh-haben', 'Heimweh haben', 'memleket özlemi çekmek', { ok: 'haymvee haabın' }),
    verb('vermissen', 'vermissen', 'özlemek', { ok: 'fermisın', forms: ['vermisse', 'vermisst'] }),
    phrase('tut-mir-leid', 'Das tut mir leid.', 'Çok üzüldüm. / Üzgünüm.', { ok: 'das tuut miir layt' }),
  ],
  known: ['los'],
  reuse: ['gluecklich', 'muede', 'sich-fuehlen', 'freut-mich'],
  skills: [{ id: 'gefuehle', title: 'Duyguları anlatmak', type: 'communication' }],
  explain: [
    {
      title: 'Nasıl hissediyorsun?',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['glücklich', 'mutlu'],
          ['froh', 'memnun / sevinçli'],
          ['traurig', 'üzgün'],
          ['nervös', 'gergin / heyecanlı'],
          ['stolz', 'gururlu'],
          ['allein', 'yalnız'],
        ],
        deCols: [0],
      },
      tip: 'Duyguları sormak için: `Wie fühlst du dich?` · `Wie geht es dir?`',
    },
    {
      title: 'Korku, öfke, özlem',
      examples: [
        { de: 'Ich habe Angst vor dem Arzt.', tr: 'Doktordan korkuyorum.' },
        { de: 'Ich ärgere mich, weil der Bus zu spät kommt.', tr: 'Otobüs geç geldiği için sinirleniyorum.' },
        { de: 'Ich habe Heimweh.', tr: 'Memleketimi özlüyorum.' },
        { de: 'Ich vermisse meine Familie in der Türkei.', tr: 'Türkiye’deki ailemi özlüyorum.' },
        { de: 'Ich bin stolz auf meine Enkel.', tr: 'Torunlarımla gurur duyuyorum.' },
      ],
      tip: '`Heimweh` = memleket özlemi. Almanya’da yaşayan birçok kişi bunu bilir. Konuşmak iyi gelir.',
    },
    {
      title: 'Teselli etmek',
      examples: [
        { de: 'Was ist los?', tr: 'Ne oldu? / Neyin var?' },
        { de: 'Das tut mir leid.', tr: 'Çok üzüldüm.' },
        { de: 'Ich bin für dich da.', tr: 'Senin yanındayım.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich bin ___, weil mein Enkel heute Geburtstag hat.', ['froh', 'traurig', 'nervös'], 0, 'Seviniyorum, çünkü torunumun bugün doğum günü.'),
    gap('Ich habe ___. Ich vermisse die Türkei.', ['Heimweh', 'Angst', 'Fieber'], 0, 'Memleket özlemi çekiyorum. Türkiye’yi özlüyorum.'),
    gap('Ich ___ meine Familie.', ['vermisse', 'vermisst', 'vermissen'], 0, 'Ailemi özlüyorum.'),
    gap('Morgen habe ich ein Vorstellungsgespräch. Ich bin ___.', ['nervös', 'froh', 'stolz'], 0, 'Yarın iş görüşmem var. Gerginim.'),
    meaning('Ich bin stolz auf meine Enkel.', ['Torunlarımla gurur duyuyorum.', 'Torunlarımı özlüyorum.', 'Torunlarım için üzülüyorum.'], 0),
    meaning('Das tut mir leid.', ['Çok üzüldüm.', 'Bu bana ait.', 'Bunu beğendim.'], 0),
    situation('Komşun çok üzgün görünüyor. Ona ne sorarsın?', ['Was ist los?', 'Wie spät ist es?', 'Was kostet das?'], 0),
    situation('Arkadaşın annesinin hasta olduğunu söylüyor.', ['Das tut mir leid.', 'Das gefällt mir.', 'Das ist billig.'], 0),
    match('Eşleştir.', [
      ['traurig', 'üzgün'],
      ['froh', 'sevinçli'],
      ['nervös', 'gergin'],
      ['stolz', 'gururlu'],
    ]),
    read(
      {
        dialog: [
          { who: 'Leyla', de: 'Was ist los? Du bist so traurig.' },
          { who: 'Hatice', de: 'Ich habe Heimweh. Ich vermisse meine Schwester in Izmir.' },
          { who: 'Leyla', de: 'Das tut mir leid. Ruf sie an!' },
          { who: 'Hatice', de: 'Ja, das mache ich. Danke, Leyla!' },
        ],
      },
      [
        { q: 'Hatice nasıl hissediyor?', opts: ['Üzgün, memleketini özlüyor', 'Mutlu', 'Kızgın'], a: 0 },
        { q: 'Hatice kimi özlüyor?', opts: ['İzmir’deki kız kardeşini', 'Annesini', 'Torununu'], a: 0 },
        { q: 'Leyla ne öneriyor?', opts: ['Kız kardeşini aramasını', 'Doktora gitmesini', 'Türkiye’ye uçmasını'], a: 0 },
      ],
    ),
    order('Ich vermisse meine Familie in der Türkei.', 'Türkiye’deki ailemi özlüyorum.'),
    err('Ich ärgere sich, weil der Bus zu spät kommt.', 2, 'mich', 'Otobüs geç geldiği için sinirleniyorum.', '`ich` ile `mich` kullanılır.'),
    typeIn('Almanca yaz: üzgün', ['traurig'], { tr: 'üzgün' }),
  ),
  review: ex(
    tf('Ich bin glücklich.', true, { tr: 'Mutluyum.' }),
    gap('Hast du Angst ___ dem Hund?', ['vor', 'für', 'mit'], 0, 'Köpekten korkuyor musun?'),
  ),
  test: ex(
    translate('Ailemi özlüyorum.', ['Ich vermisse meine Familie.', 'Ich habe meine Familie Heimweh.', 'Ich ärgere meine Familie.'], 0),
    gap('Das tut mir ___.', ['leid', 'traurig', 'gut'], 0, 'Çok üzüldüm.'),
    meaning('Ich bin allein zu Hause.', ['Evde yalnızım.', 'Evde herkes var.', 'Eve gidiyorum.'], 0),
    pick('`Heimweh haben` ne demek?', ['memleket özlemi çekmek', 'evde kalmak', 'eve gitmek'], 0, { lang: 'tr' }),
    situation('Torunun okulda ödül aldı. Ne hissedersin?', ['Ich bin stolz.', 'Ich bin traurig.', 'Ich habe Angst.'], 0),
    typeIn('Almanca yaz: gururlu', ['stolz'], { tr: 'gururlu' }),
  ),
  summary: [
    '`glücklich` · `froh` · `traurig` · `nervös` · `stolz` · `allein`',
    '`Angst haben (vor …)` · `sich ärgern` · `Heimweh haben` · `vermissen`',
    '`Was ist los?` · `Das tut mir leid.` · `Ich bin für dich da.`',
  ],
});

// ---------------------------------------------------------------------------
const reisen = lesson({
  id: 'a2-reisen',
  title: 'Seyahat',
  goal: 'Yolculuk, havalimanı ve gar kelimelerini öğreneceksin.',
  intro: ['Yazın Türkiye’ye mi gidiyorsun? Bavul, havalimanı, kalkış saati…', 'Bu derste yolculukta gereken en önemli kelimeleri öğreneceksin.'],
  words: [
    noun('reise', 'die', 'Reise', 'yolculuk / seyahat', { ok: 'rayze', pl: 'Reisen' }),
    verb('buchen', 'buchen', 'rezervasyon yapmak / (bilet) almak', { ok: 'buuhın', forms: ['buche', 'bucht', 'gebucht'] }),
    verb('packen', 'packen', '(bavul) hazırlamak', { ok: 'pakın', forms: ['packe', 'packt', 'gepackt'] }),
    noun('koffer', 'der', 'Koffer', 'bavul', { ok: 'kofır', pl: 'Koffer' }),
    noun('gepaeck', 'das', 'Gepäck', 'bagaj / yolcu eşyası', { ok: 'gepek' }),
    noun('flughafen', 'der', 'Flughafen', 'havalimanı', { ok: 'fluukhaafın', pl: 'Flughäfen', cat: 'yer' }),
    noun('abflug', 'der', 'Abflug', 'kalkış (uçak)', { ok: 'apfluuk', pl: 'Abflüge' }),
    noun('ankunft', 'die', 'Ankunft', 'varış', { ok: 'ankunft' }),
    noun('gleis', 'das', 'Gleis', 'peron', { ok: 'glays', pl: 'Gleise' }),
  ],
  known: ['Abfahrt'],
  reuse: ['reisen', 'flugzeug', 'zug', 'fahrkarte'],
  skills: [{ id: 'reisen', title: 'Seyahat ve yolculuk', type: 'communication' }],
  explain: [
    {
      title: 'Yolculuk hazırlığı',
      examples: [
        { de: 'Ich buche eine Reise in die Türkei.', tr: 'Türkiye’ye bir yolculuk ayarlıyorum.' },
        { de: 'Ich packe meinen Koffer.', tr: 'Bavulumu hazırlıyorum.' },
        { de: 'Hast du die Reisepässe?', tr: 'Pasaportlar sende mi?' },
      ],
    },
    {
      title: 'Havalimanında',
      examples: [
        { de: 'Wann ist der Abflug?', tr: 'Uçak ne zaman kalkıyor?' },
        { de: 'Der Abflug ist um acht Uhr.', tr: 'Kalkış saat sekizde.' },
        { de: 'Die Ankunft in Istanbul ist um zwölf Uhr.', tr: 'İstanbul’a varış saat on ikide.' },
        { de: 'Wo ist mein Gepäck?', tr: 'Bagajım nerede?' },
      ],
    },
    {
      title: 'Garda',
      examples: [
        { de: 'Der Zug nach Hamburg fährt von Gleis drei.', tr: 'Hamburg treni 3. perondan kalkıyor.' },
        { de: 'Der Zug hat zehn Minuten Verspätung.', tr: 'Trenin on dakika rötarı var.' },
      ],
      tip: 'Garda anonsları anlamak zor olabilir. Ekranlara bak: `Gleis` (peron), `Abfahrt` (kalkış), `Verspätung` (gecikme).',
    },
  ],
  practice: ex(
    gap('Ich packe meinen ___.', ['Koffer', 'Flughafen', 'Abflug'], 0, 'Bavulumu hazırlıyorum.'),
    gap('Wann ist der ___? – Um acht Uhr.', ['Abflug', 'Koffer', 'Gepäck'], 0, 'Uçak ne zaman kalkıyor? – Saat sekizde.'),
    gap('Der Zug fährt von ___ fünf.', ['Gleis', 'Flughafen', 'Reise'], 0, 'Tren 5. perondan kalkıyor.'),
    gap('Wir haben die Reise schon ___.', ['gebucht', 'buchen', 'buche'], 0, 'Yolculuğu zaten ayarladık.'),
    meaning('Wo ist mein Gepäck?', ['Bagajım nerede?', 'Pasaportum nerede?', 'Biletim nerede?'], 0),
    meaning('Die Ankunft ist um zwölf Uhr.', ['Varış saat on ikide.', 'Kalkış saat on ikide.', 'Uçuş on iki saat sürüyor.'], 0),
    situation('Havalimanındasın. Bavulun gelmedi. Görevliye ne dersin?', ['Mein Koffer ist nicht da.', 'Mein Koffer ist gepackt.', 'Ich buche einen Koffer.'], 0),
    match('Eşleştir.', [
      ['der Flughafen', 'havalimanı'],
      ['der Koffer', 'bavul'],
      ['das Gleis', 'peron'],
      ['die Ankunft', 'varış'],
    ]),
    read(
      {
        title: 'Yolculuk',
        text: [
          'Familie Demir fliegt im Juli in die Türkei.',
          'Sie haben die Reise im März gebucht.',
          'Der Abflug in Köln ist um sechs Uhr.',
          'Die Ankunft in Antalya ist um zehn Uhr.',
          'Am Abend vorher packen sie die Koffer.',
        ],
      },
      [
        { q: 'Demir ailesi ne zaman uçuyor?', opts: ['Temmuzda', 'Martta', 'Haziranda'], a: 0 },
        { q: 'Uçak Köln’den saat kaçta kalkıyor?', opts: ['6:00', '10:00', '12:00'], a: 0 },
        { q: 'Bavulları ne zaman hazırlıyorlar?', opts: ['Bir önceki akşam', 'Sabah erkenden', 'Bir hafta önce'], a: 0 },
      ],
    ),
    order('Der Zug nach Berlin fährt von Gleis drei.', 'Berlin treni 3. perondan kalkıyor.'),
    err('Ich habe den Koffer gepacken.', 4, 'gepackt', 'Bavulu hazırladım.', 'Geçmiş hâli: `gepackt`.'),
    typeIn('Almanca yaz: havalimanı', ['Flughafen', 'der Flughafen'], { tr: 'havalimanı' }),
  ),
  review: ex(
    tf('Der Zug hat Verspätung.', true, { tr: 'Trenin rötarı var.' }),
    gap('Wir fahren mit dem Taxi zum ___.', ['Flughafen', 'Gepäck', 'Abflug'], 0, 'Taksiyle havalimanına gidiyoruz.'),
  ),
  test: ex(
    translate('Bavulumu hazırlıyorum.', ['Ich packe meinen Koffer.', 'Ich buche meinen Koffer.', 'Ich packe meinem Koffer.'], 0),
    gap('Wann ist die ___ in Istanbul?', ['Ankunft', 'Gleis', 'Koffer'], 0, 'İstanbul’a varış ne zaman?'),
    meaning('Ich habe eine Reise gebucht.', ['Bir yolculuk ayarladım.', 'Bir yolculuktan döndüm.', 'Yolculuk iptal oldu.'], 0),
    pick('`das Gleis` ne demek?', ['peron', 'bilet', 'tren'], 0, { lang: 'tr' }),
    situation('Garda Köln treninin peronunu sor.', ['Wo ist das Gleis für den Zug nach Köln?', 'Wann kommt das Gleis?', 'Wo ist der Flughafen?'], 0),
    typeIn('Almanca yaz: bavul', ['Koffer', 'der Koffer'], { tr: 'bavul' }),
  ),
  summary: [
    '`eine Reise buchen` · `den Koffer packen` · `das Gepäck`',
    'Havalimanı: `der Flughafen` · `der Abflug` (kalkış) · `die Ankunft` (varış)',
    'Gar: `das Gleis` (peron) · `die Verspätung` (gecikme)',
  ],
});

// ---------------------------------------------------------------------------
const probleme = lesson({
  id: 'a2-probleme',
  title: 'Sorunları anlatmak',
  goal: 'Bir sorunu açıklamayı, mağazada ürün değiştirmeyi ve kibarca şikâyet etmeyi öğreneceksin.',
  intro: ['Yeni aldığın lamba bozuk, fatura yanlış, yemek soğuk… Ne dersin?', 'Bu derste sorunları kibar ama net anlatmayı öğreneceksin. Bu da A2’nin son dersi!'],
  words: [
    noun('problem', 'das', 'Problem', 'sorun', { ok: 'probleem', pl: 'Probleme' }),
    phrase('was-kann-ich-tun', 'Was kann ich tun?', 'Ne yapabilirim?', { ok: 'vas kan ih tuun' }),
    adj('falsch', 'falsch', 'yanlış', { ok: 'falş' }),
    adj('richtig', 'richtig', 'doğru', { ok: 'rihtih' }),
    verb('umtauschen', 'umtauschen', '(ürünü) değiştirmek', { ok: 'umtauşın', forms: ['umgetauscht'] }),
    phrase('geld-zurueck', 'das Geld zurück', 'paranın iadesi', { ok: 'das gelt tsurük' }),
    noun('garantie', 'die', 'Garantie', 'garanti', { ok: 'garantii' }),
    verb('sich-beschweren', 'sich beschweren', 'şikâyet etmek', { ok: 'zih beşveerın', forms: ['beschwere', 'beschwert'] }),
  ],
  reuse: ['kaputt', 'kassenbon', 'rechnung', 'hilfe'],
  skills: [{ id: 'a2-probleme', title: 'Sorunları anlatmak ve şikâyet etmek', type: 'communication' }],
  explain: [
    {
      title: 'Bir sorun var',
      examples: [
        { de: 'Ich habe ein Problem.', tr: 'Bir sorunum var.' },
        { de: 'Die Rechnung ist falsch.', tr: 'Fatura yanlış.' },
        { de: 'Das ist nicht richtig.', tr: 'Bu doğru değil.' },
        { de: 'Was kann ich tun?', tr: 'Ne yapabilirim?' },
      ],
    },
    {
      title: 'Mağazada',
      examples: [
        { de: 'Die Lampe ist kaputt.', tr: 'Lamba bozuk.' },
        { de: 'Kann ich die Lampe umtauschen?', tr: 'Lambayı değiştirebilir miyim?' },
        { de: 'Ich möchte mein Geld zurück.', tr: 'Paramı geri istiyorum.' },
        { de: 'Hier ist der Kassenbon.', tr: 'Fiş burada.' },
        { de: 'Die Lampe hat zwei Jahre Garantie.', tr: 'Lambanın iki yıl garantisi var.' },
      ],
      tip: 'Fişi (`der Kassenbon`) sakla! Ürünü değiştirmek veya garanti için gerekir.',
    },
    {
      title: 'Kibarca şikâyet etmek',
      examples: [
        { de: 'Ich möchte mich beschweren.', tr: 'Şikâyette bulunmak istiyorum.' },
        { de: 'Entschuldigung, das Essen ist kalt.', tr: 'Affedersiniz, yemek soğuk.' },
        { de: 'Wir warten schon seit einer Stunde.', tr: 'Bir saattir bekliyoruz.' },
      ],
      warn: 'Kibar kal: `Entschuldigung, …` ile başla. Böylece insanlar sana daha çok yardım eder.',
    },
  ],
  practice: ex(
    gap('Die Rechnung ist ___. Ich habe einen Kaffee getrunken, nicht zwei.', ['falsch', 'richtig', 'kaputt'], 0, 'Fatura yanlış. Bir kahve içtim, iki değil.'),
    gap('Kann ich die Lampe ___?', ['umtauschen', 'umgetauscht', 'Garantie'], 0, 'Lambayı değiştirebilir miyim?'),
    gap('Ich möchte mein Geld ___.', ['zurück', 'falsch', 'kaputt'], 0, 'Paramı geri istiyorum.'),
    gap('Die Lampe hat zwei Jahre ___.', ['Garantie', 'Problem', 'Rechnung'], 0, 'Lambanın iki yıl garantisi var.'),
    meaning('Was kann ich tun?', ['Ne yapabilirim?', 'Ne yapıyorsun?', 'Ne istiyorsun?'], 0),
    meaning('Ich möchte mich beschweren.', ['Şikâyette bulunmak istiyorum.', 'Oturmak istiyorum.', 'Teşekkür etmek istiyorum.'], 0),
    situation('Yeni aldığın lamba bozuk çıktı. Mağazada ne dersin?', ['Die Lampe ist kaputt. Kann ich sie umtauschen?', 'Die Lampe ist schön. Ich nehme sie.', 'Ich habe keine Lampe.'], 0),
    pick('Bir ürünü değiştirmek için ne gerekir?', ['der Kassenbon', 'der Reisepass', 'die Geheimzahl'], 0),
    match('Eşleştir.', [
      ['falsch', 'yanlış'],
      ['richtig', 'doğru'],
      ['umtauschen', 'değiştirmek'],
      ['die Garantie', 'garanti'],
    ]),
    read(
      {
        dialog: [
          { who: 'Ayşe', de: 'Entschuldigung, ich habe ein Problem.' },
          { who: 'Satıcı', de: 'Ja, bitte?' },
          { who: 'Ayşe', de: 'Ich habe die Lampe gestern gekauft. Sie ist kaputt.' },
          { who: 'Satıcı', de: 'Haben Sie den Kassenbon?' },
          { who: 'Ayşe', de: 'Ja, hier ist er.' },
          { who: 'Satıcı', de: 'Gut. Möchten Sie eine Lampe oder das Geld zurück?' },
        ],
      },
      [
        { q: 'Ayşe’nin sorunu ne?', opts: ['Dün aldığı lamba bozuk', 'Faturası yanlış', 'Yemeği soğuk'], a: 0 },
        { q: 'Satıcı ne istiyor?', opts: ['Fişi', 'Kimliği', 'Banka kartını'], a: 0 },
        { q: 'Satıcı ne teklif ediyor?', opts: ['Başka bir lamba veya paranın iadesi', 'Sadece tamir', 'Hiçbir şey'], a: 0 },
      ],
    ),
    order('Ich möchte mein Geld zurück.', 'Paramı geri istiyorum.'),
    err('Kann ich die Lampe umtauscht?', 4, 'umtauschen', 'Lambayı değiştirebilir miyim?', 'Modal fiille sondaki fiil değişmez: `umtauschen`.'),
    typeIn('Almanca yaz: sorun', ['Problem', 'das Problem'], { tr: 'sorun' }),
  ),
  review: ex(
    tf('Das ist richtig.', true, { tr: 'Bu doğru.' }),
    gap('Ich habe die Hose ___.', ['umgetauscht', 'umtauschen', 'Garantie'], 0, 'Pantolonu değiştirdim.'),
  ),
  test: ex(
    translate('Bir sorunum var.', ['Ich habe ein Problem.', 'Ich bin ein Problem.', 'Ich habe eine Problem.'], 0),
    gap('Entschuldigung, die Rechnung ist nicht ___.', ['richtig', 'falsch', 'kaputt'], 0, 'Affedersiniz, fatura doğru değil.'),
    meaning('Ich möchte die Hose umtauschen.', ['Pantolonu değiştirmek istiyorum.', 'Pantolonu satın almak istiyorum.', 'Pantolonu denemek istiyorum.'], 0),
    pick('`die Garantie` ne demek?', ['garanti', 'fiş', 'fatura'], 0, { lang: 'tr' }),
    situation('Restoranda yemeğin soğuk geldi. Kibarca söyle.', ['Entschuldigung, das Essen ist kalt.', 'Das Essen ist kalt, tschüss!', 'Ich habe Hunger.'], 0),
    typeIn('Almanca yaz: yanlış', ['falsch'], { tr: 'yanlış' }),
  ),
  summary: [
    '`Ich habe ein Problem.` · `Was kann ich tun?` · `… ist falsch / kaputt.`',
    'Mağazada: `umtauschen` · `das Geld zurück` · `der Kassenbon` · `die Garantie`',
    '`sich beschweren` · Kibarca başla: `Entschuldigung, …`',
  ],
});

export const A2_CH11: ChapterDef = {
  id: 'a2-11',
  title: 'Boş zaman ve duygular',
  description: 'Hobiler, duygular, seyahat ve sorunları anlatmak.',
  topics: [{ id: 'a2-11-1', title: 'Hayat', lessons: [freizeit, gefuehle, reisen, probleme] }],
};
