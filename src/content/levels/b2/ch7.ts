// B2 – Bölüm 7: Medya ve siyaset dili (Nachrichtensprache, Politik als Sprachfeld – neutral)
import type { ChapterDef } from '../../types';
import { compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const nachrichtensprache = lesson({
  id: 'b2-nachrichtensprache',
  title: 'Haber dili',
  goal: 'Haber başlıklarını ve haber metinlerinin tipik yapılarını anlamayı öğreneceksin: `Streik bei der Bahn` = Demiryolunda grev.',
  intro: [
    'Haberler kendine özgü bir dille yazılır: Başlıklar çok kısadır, metinlerde isimler, Passiv ve aktarılan sözler çoktur.',
    'Bu derste haberleri okurken nelere dikkat edeceğini öğreneceksin. Önceki bölümlerde öğrendiğin her şeyi burada birlikte kullanacaksın.',
  ],
  words: [
    noun('schlagzeile', 'die', 'Schlagzeile', 'manşet, haber başlığı', { pl: 'Schlagzeilen', ok: 'şlaaktsayle' }),
    phrase('nach-angaben', 'nach Angaben von', '… -in verdiği bilgilere göre', { ok: 'naah angaabın fon' }),
    other('zufolge', 'zufolge', '… -e göre (ismin arkasında)', { ok: 'tsuufolge' }),
    noun('ereignis', 'das', 'Ereignis', 'olay', { pl: 'Ereignisse', ok: 'erayknis' }),
    noun('kommentar', 'der', 'Kommentar', 'yorum (yazarın fikri)', { pl: 'Kommentare', ok: 'komentaar' }),
    verb('sperren', 'sperren', '(yolu) kapatmak', { ok: 'şperın', forms: ['sperrt', 'gesperrt'] }),
  ],
  known: [
    'Autobahn', 'Verletzte', 'genug', 'langer', 'Brücke', 'abgerissen', 'Millionen', 'Umleitung', 'fertig', 'Anwohner', 'lautet', 'wichtiges', 'Angaben',
    'Bahn', 'Autor',
  ],
  reuse: ['meldung', 'bericht', 'laut-quelle', 'streik', 'buergermeister', 'quelle'],
  skills: [{ id: 'nachrichtensprache', title: 'Haber dili: başlıklar, kaynaklar, bilgi ve fikir', type: 'reading' }],
  explain: [
    {
      title: 'Kısa başlıklar',
      pairs: [
        { tr: 'Demiryolunda grev var.', de: 'Bei der Bahn {gibt es} einen Streik.' },
        { tr: 'Başlık:', de: 'Streik bei der Bahn' },
      ],
      text: ['Başlıklarda çoğu zaman **fiil yoktur**. Sadece isimler kalır.'],
      examples: [
        { de: 'Mehr Geld für Familien', tr: 'Ailelere daha fazla para' },
        { de: 'Unfall auf der Autobahn: drei Verletzte', tr: 'Otoyolda kaza: üç yaralı' },
      ],
      tip: 'Başlığı okurken kendine sor: **Ne oldu? Kime? Nerede?**',
    },
    {
      title: 'Kim söylüyor? Kaynaklar',
      examples: [
        { de: 'Laut Polizei wurde niemand verletzt.', tr: 'Polise göre kimse yaralanmadı.' },
        { de: 'Nach Angaben der Stadt dauern die Bauarbeiten zwei Monate.', tr: 'Belediyenin verdiği bilgilere göre inşaat çalışmaları iki ay sürecek.' },
        { de: 'Experten zufolge steigen die Preise weiter.', tr: 'Uzmanlara göre fiyatlar artmaya devam ediyor.' },
      ],
      tip: '`laut` ve `nach Angaben` ismin **önüne**, `zufolge` ismin **arkasına** gelir: `Experten zufolge`.',
    },
    {
      title: 'Haberde Passiv ve aktarılan söz',
      examples: [
        { de: 'Die Straße wird ab Montag gesperrt.', tr: 'Yol pazartesiden itibaren kapatılıyor.' },
        { de: 'Der Bürgermeister sagte, die Stadt habe genug Geld.', tr: 'Belediye başkanı, şehrin yeterince parası olduğunu söyledi.' },
      ],
      tip: 'Hatırla: `wird … gesperrt` = Passiv (B1) · `habe` = aktarılan söz (3. bölüm).',
    },
    {
      title: 'Haber mi, yorum mu?',
      text: ['Bir **haber** (`die Meldung`, `der Bericht`) olayları anlatır. Bir **yorum** (`der Kommentar`) yazarın fikrini söyler.'],
      examples: [
        { de: 'Gestern kamen 2000 Menschen zum Fest.', tr: 'Dün şenliğe 2000 kişi geldi. (bilgi)' },
        { de: 'Meiner Meinung nach war das Fest zu teuer.', tr: 'Bence şenlik çok pahalıydı. (fikir)' },
      ],
      tip: 'Kendine sor: Bu bir **bilgi** mi, yoksa bir **fikir** mi? Haberleri doğru anlamak için bu çok önemli.',
    },
  ],
  practice: ex(
    gap('Die ___ ist sehr kurz: „Streik bei der Bahn“.', ['Schlagzeile', 'Ereignis', 'Kommentar'], 0, 'Manşet çok kısa: “Demiryolunda grev”.'),
    gap('Nach ___ der Stadt dauern die Bauarbeiten zwei Monate.', ['Angaben', 'Meldung', 'Bericht'], 0, 'Belediyenin verdiği bilgilere göre inşaat çalışmaları iki ay sürecek.'),
    gap('Experten ___ steigen die Preise weiter.', ['zufolge', 'laut', 'nach'], 0, 'Uzmanlara göre fiyatlar artmaya devam ediyor.'),
    gap('Die Straße wird ab Montag ___.', ['gesperrt', 'sperren', 'sperrt'], 0, 'Yol pazartesiden itibaren kapatılıyor.'),
    gap('In der Zeitung steht ein ___: Der Autor findet das Fest zu teuer.', ['Kommentar', 'Ereignis', 'Schlagzeile'], 0, 'Gazetede bir yorum var: Yazar şenliği çok pahalı buluyor.'),
    meaning('Unfall auf der Autobahn: drei Verletzte', ['Otoyolda kaza: üç yaralı', 'Otoyolda üç araba', 'Otoyol üç gün kapalı'], 0),
    meaning('Laut Polizei wurde niemand verletzt.', ['Polise göre kimse yaralanmadı.', 'Polis yaralandı.', 'Polise göre herkes yaralandı.'], 0),
    meaning('Mehr Geld für Familien', ['Ailelere daha fazla para', 'Aileler daha fazla para ödüyor', 'Ailelere para yok'], 0),
    pick('Hangisi bir **fikir** (yorum)?', ['Meiner Meinung nach war das Fest zu teuer.', 'Gestern kamen 2000 Menschen zum Fest.', 'Das Fest war am Samstag.'], 0),
    pick('`zufolge` nereye gelir?', ['İsmin arkasına: Experten zufolge', 'İsmin önüne: zufolge Experten', 'Cümlenin en sonuna'], 0, { lang: 'tr' }),
    situation('Haberde “Belediyenin verdiği bilgilere göre yol iki ay kapalı” yazıyor. Almancası hangisi?', ['Nach Angaben der Stadt ist die Straße zwei Monate gesperrt.', 'Die Stadt ist zwei Monate gesperrt.', 'Nach Angaben die Straße ist die Stadt gesperrt.'], 0),
    compare(['Experten zufolge steigen die Preise.', 'Zufolge Experten steigen die Preise.'], 0, { why: '`zufolge` ismin arkasında: `Experten zufolge`.' }),
    translate('olay', ['das Ereignis', 'der Kommentar', 'die Schlagzeile'], 0),
    match('Eşleştir.', [
      ['die Schlagzeile', 'manşet'],
      ['der Kommentar', 'yorum'],
      ['das Ereignis', 'olay'],
      ['sperren', 'kapatmak (yolu)'],
    ]),
    order('Laut Polizei wurde niemand verletzt.', 'Polise göre kimse yaralanmadı.'),
    err('Die Straße wird ab Montag sperren.', 5, 'gesperrt', 'Yol pazartesiden itibaren kapatılıyor.', 'Passiv: `wird` + Partizip → `gesperrt`.'),
    read({ title: 'Yerel gazeteden', text: [
      'Neue Brücke: Bauarbeiten beginnen im Mai',
      'Die alte Brücke am Bahnhof wird abgerissen.',
      'Nach Angaben der Stadt kostet die neue Brücke 12 Millionen Euro.',
      'Während der Bauarbeiten fahren die Busse eine Umleitung.',
      'Der Bürgermeister sagte, die Brücke werde im nächsten Jahr fertig.',
      'Viele Anwohner sind dagegen: Sie haben Angst vor Lärm.',
    ] }, [
      { q: 'Ne oluyor?', opts: ['Eski köprü yıkılıyor, yenisi yapılıyor', 'Yeni bir istasyon açılıyor', 'Otobüsler kaldırılıyor'], a: 0 },
      { q: 'Yeni köprü ne kadar tutacak?', opts: ['12 milyon avro', '12 bin avro', '2 milyon avro'], a: 0 },
      { q: 'İnşaat sırasında otobüsler ne yapacak?', opts: ['Başka bir yoldan gidecek', 'Hiç çalışmayacak', 'Köprüden geçecek'], a: 0 },
      { q: 'Bölge sakinleri neden karşı?', opts: ['Gürültüden korkuyorlar', 'Köprüyü sevmiyorlar', 'Otobüs istemiyorlar'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “manşet”', ['Schlagzeile'], { de: 'Die ___ lautet: „Mehr Geld für Familien“.', tr: 'Manşet şöyle: “Ailelere daha fazla para”.' }),
  ),
  review: ex(
    tf('Laut Polizei wurde niemand verletzt.', true, { tr: 'Polise göre kimse yaralanmadı.' }),
    gap('Experten ___ steigen die Preise.', ['zufolge', 'nach', 'laut'], 0, 'Uzmanlara göre fiyatlar artıyor.'),
  ),
  test: ex(
    gap('___ Angaben der Polizei gab es einen Unfall.', ['Nach', 'Zufolge', 'Bei'], 0, 'Polisin verdiği bilgilere göre bir kaza oldu.'),
    meaning('Die Straße wird ab Montag gesperrt.', ['Yol pazartesiden itibaren kapatılıyor.', 'Yol pazartesi açılıyor.', 'Yol pazartesi tamir edildi.'], 0),
    translate('yorum (yazarın fikri)', ['der Kommentar', 'die Schlagzeile', 'das Ereignis'], 0),
    pick('Haber okurken neyi ayırt etmelisin?', ['Bilgiyi ve fikri', 'Sadece fotoğrafları', 'Sadece başlığı'], 0, { lang: 'tr' }),
    compare(['Nach Angaben der Stadt ist alles fertig.', 'Nach Angaben die Stadt ist alles fertig.'], 0, { why: '`nach Angaben` + Genitiv: `der Stadt`.' }),
    typeIn('Kelimeyi yaz: “olay”', ['Ereignis'], { de: 'Das war ein wichtiges ___.', tr: 'Bu önemli bir olaydı.' }),
  ),
  summary: [
    'Başlıklar kısa ve fiilsiz: `Streik bei der Bahn` · `die Schlagzeile` = manşet · `das Ereignis` = olay',
    'Kaynak: `laut Polizei`, `nach Angaben der Stadt`, `Experten zufolge` (ismin arkasında)',
    'Haberde Passiv (`wird gesperrt`) ve aktarılan söz (`habe`, `sei`) · Haber mi, `der Kommentar` (yorum) mu? Ayırt et!',
  ],
});

// ---------------------------------------------------------------------------
const politik = lesson({
  id: 'b2-politik',
  title: 'Siyasetin dili',
  goal: 'Seçim, meclis ve kanun gibi kelimeleri tarafsız bir şekilde öğreneceksin: `die Wahl`, `der Bundestag`, `das Gesetz`.',
  intro: [
    'Haberlerde sık sık siyaset konuşulur. Bu derste siyasi haberleri anlamak için gereken temel kelimeleri öğreneceksin.',
    'Önemli: Bu uygulama hiçbir siyasi görüşü desteklemez. Amaç sadece **kelimeleri ve sistemi anlamak**.',
  ],
  words: [
    noun('demokratie', 'die', 'Demokratie', 'demokrasi', { pl: '-', ok: 'demokratii' }),
    noun('bundestag', 'der', 'Bundestag', 'Almanya Federal Meclisi', { pl: '-', ok: 'bundıstaak' }),
    noun('wahl', 'die', 'Wahl', 'seçim', { pl: 'Wahlen', ok: 'vaal' }),
    verb('waehlen', 'wählen', 'seçmek, oy vermek', { ok: 'veelın', forms: ['wähle', 'wählt', 'gewählt'] }),
    noun('partei', 'die', 'Partei', 'parti', { pl: 'Parteien', ok: 'partay' }),
    noun('gesetz', 'das', 'Gesetz', 'kanun, yasa', { pl: 'Gesetze', ok: 'gezets' }),
    noun('buerger', 'der', 'Bürger', 'vatandaş', { pl: 'Bürger', ok: 'bürgır' }),
  ],
  known: ['Bundesländer', 'Parlament', 'verschiedenen', 'verschiedene', 'beschließt', 'Verfassung', 'halten', 'Bundestagswahl', 'Rund', 'einige', 'gewählen'],
  reuse: ['regierung', 'buergermeister', 'meinung', 'in-kraft-treten'],
  skills: [{ id: 'politik-sprache', title: 'Siyasetin dili (tarafsız)', type: 'vocab' }],
  explain: [
    {
      title: 'Almanya’nın sistemi',
      examples: [
        { de: 'Deutschland ist eine Demokratie.', tr: 'Almanya bir demokrasidir.' },
        { de: 'Deutschland hat 16 Bundesländer.', tr: 'Almanya’nın 16 eyaleti var.' },
        { de: 'Das Parlament heißt Bundestag. Es ist in Berlin.', tr: 'Meclisin adı Bundestag. Berlin’de.' },
      ],
      tip: 'Her eyaletin de kendi meclisi ve hükümeti vardır. Örneğin Köln, Kuzey Ren-Vestfalya eyaletindedir.',
    },
    {
      title: 'Seçimler',
      examples: [
        { de: 'Die Bürger wählen den Bundestag alle vier Jahre.', tr: 'Vatandaşlar Federal Meclis’i dört yılda bir seçer.' },
        { de: 'Bei der Wahl kann man zwischen verschiedenen Parteien wählen.', tr: 'Seçimde farklı partiler arasından seçim yapılabilir.' },
        { de: 'Die Wahl ist frei und geheim.', tr: 'Seçim özgür ve gizlidir.' },
      ],
      tip: 'Federal Meclis seçimlerinde sadece Alman vatandaşları oy verebilir. Belediye seçimlerinde AB vatandaşları da oy verebilir.',
    },
    {
      title: 'Kanunlar',
      examples: [
        { de: 'Der Bundestag beschließt die Gesetze.', tr: 'Kanunları Federal Meclis kabul eder.' },
        { de: 'Das neue Gesetz tritt im Januar in Kraft.', tr: 'Yeni kanun ocakta yürürlüğe giriyor.' },
        { de: 'Das Grundgesetz ist die Verfassung von Deutschland.', tr: 'Grundgesetz, Almanya’nın anayasasıdır.' },
      ],
      tip: '`das Grundgesetz` = anayasa. İçinde herkesin temel hakları yazar.',
    },
    {
      title: 'Haklar',
      examples: [
        { de: 'In einer Demokratie darf jeder seine Meinung sagen.', tr: 'Demokraside herkes fikrini söyleyebilir.' },
        { de: 'Auch die Regierung muss sich an die Gesetze halten.', tr: 'Hükümet de kanunlara uymak zorundadır.' },
      ],
      tip: 'Bu derste hiçbir partiyi ya da görüşü öğrenmiyorsun – sadece kelimeleri. Herkes kendi kararını kendisi verir.',
    },
  ],
  practice: ex(
    gap('Deutschland ist eine ___.', ['Demokratie', 'Partei', 'Wahl'], 0, 'Almanya bir demokrasidir.'),
    gap('Die Bürger ___ den Bundestag alle vier Jahre.', ['wählen', 'wählt', 'gewählt'], 0, 'Vatandaşlar Federal Meclis’i dört yılda bir seçer.'),
    gap('Bei der Wahl gibt es verschiedene ___.', ['Parteien', 'Gesetze', 'Bürger'], 0, 'Seçimde farklı partiler var.'),
    gap('Der ___ beschließt die Gesetze.', ['Bundestag', 'Bürger', 'Wahl'], 0, 'Kanunları Federal Meclis kabul eder.'),
    gap('Das neue ___ tritt im Januar in Kraft.', ['Gesetz', 'Partei', 'Demokratie'], 0, 'Yeni kanun ocakta yürürlüğe giriyor.'),
    meaning('Die Wahl ist frei und geheim.', ['Seçim özgür ve gizlidir.', 'Seçim ücretsiz ve açıktır.', 'Seçime katılmak zorunludur.'], 0),
    meaning('In einer Demokratie darf jeder seine Meinung sagen.', ['Demokraside herkes fikrini söyleyebilir.', 'Demokraside kimse konuşamaz.', 'Demokraside sadece hükümet konuşur.'], 0),
    meaning('Deutschland hat 16 Bundesländer.', ['Almanya’nın 16 eyaleti var.', 'Almanya’da 16 parti var.', 'Almanya’da 16 şehir var.'], 0),
    pick('Federal Meclis (Bundestag) seçimlerinde kimler oy verebilir?', ['Alman vatandaşları', 'Almanya’da yaşayan herkes', 'Sadece memurlar'], 0, { lang: 'tr' }),
    pick('`das Grundgesetz` nedir?', ['Almanya’nın anayasası', 'Bir parti', 'Bir şehir'], 0, { lang: 'tr' }),
    situation('Bir arkadaşın seçimin gizli olup olmadığını soruyor. Cevap veriyorsun.', ['Ja, die Wahl ist geheim.', 'Ja, die Partei ist geheim.', 'Ja, das Gesetz wählt geheim.'], 0),
    compare(['Die Bürger wählen den Bundestag.', 'Die Bürger wählt den Bundestag.'], 0, { why: '`die Bürger` (çoğul) → `wählen`.' }),
    translate('seçim', ['die Wahl', 'die Partei', 'das Gesetz'], 0),
    match('Eşleştir.', [
      ['die Wahl', 'seçim'],
      ['die Partei', 'parti'],
      ['das Gesetz', 'kanun'],
      ['der Bürger', 'vatandaş'],
    ]),
    order('Deutschland ist eine Demokratie.', 'Almanya bir demokrasidir.'),
    err('Die Bürger wählt alle vier Jahre.', 2, 'wählen', 'Vatandaşlar dört yılda bir seçer.', 'Çoğul `die Bürger` → `wählen`.'),
    read({ title: 'Haberden: seçim sonuçları', text: [
      'Am Sonntag war Bundestagswahl.',
      'Rund 76 Prozent der Bürger haben gewählt.',
      'Fünf Parteien sind im neuen Bundestag.',
      'Jetzt sprechen die Parteien über eine neue Regierung.',
      'Laut Experten kann das einige Wochen dauern.',
    ] }, [
      { q: 'Seçim ne zamandı?', opts: ['Pazar günü', 'Cumartesi günü', 'Pazartesi günü'], a: 0 },
      { q: 'Vatandaşların ne kadarı oy verdi?', opts: ['Yaklaşık yüzde 76’sı', 'Yüzde 50’si', 'Herkes'], a: 0 },
      { q: 'Şimdi partiler ne yapıyor?', opts: ['Yeni bir hükümet hakkında konuşuyorlar', 'Yeniden seçim yapıyorlar', 'Tatile gidiyorlar'], a: 0 },
      { q: 'Uzmanlara göre bu ne kadar sürebilir?', opts: ['Birkaç hafta', 'Bir gün', 'On yıl'], a: 0 },
    ]),
    typeIn('Fiili yaz: “oy vermek”', ['wählen'], { de: 'Viele Bürger ___ am Sonntag.', tr: 'Birçok vatandaş pazar günü oy veriyor.' }),
  ),
  review: ex(
    tf('Die Wahl ist frei und geheim.', true, { tr: 'Seçim özgür ve gizlidir.' }),
    gap('Der ___ ist das Parlament von Deutschland.', ['Bundestag', 'Bürger', 'Wahl'], 0, 'Bundestag, Almanya’nın meclisidir.'),
  ),
  test: ex(
    gap('In Deutschland gibt es viele ___.', ['Parteien', 'Bundestag', 'Demokratie'], 0, 'Almanya’da birçok parti var.'),
    meaning('Der Bundestag beschließt die Gesetze.', ['Kanunları Federal Meclis kabul eder.', 'Federal Meclis kanunlara karşıdır.', 'Kanunları vatandaşlar tek tek yazar.'], 0),
    translate('demokrasi', ['die Demokratie', 'die Regierung', 'die Partei'], 0),
    pick('Bu uygulama siyaset konusunda ne yapar?', ['Sadece kelimeleri öğretir, hiçbir görüşü desteklemez', 'Bir partiyi önerir', 'Kime oy vereceğini söyler'], 0, { lang: 'tr' }),
    compare(['Ich habe gewählt.', 'Ich habe gewählen.'], 0),
    typeIn('Kelimeyi yaz: “kanun”', ['Gesetz'], { de: 'Das ___ ist seit Januar gültig.', tr: 'Kanun ocaktan beri geçerli.' }),
  ),
  summary: [
    '`die Demokratie` = demokrasi · `der Bundestag` = Federal Meclis · 16 `Bundesländer` = 16 eyalet · `das Grundgesetz` = anayasa',
    '`die Wahl` = seçim · `wählen` = oy vermek · `die Partei` = parti · Seçim özgür ve gizlidir',
    '`das Gesetz` = kanun · `der Bürger` = vatandaş · Bu ders hiçbir siyasi görüşü desteklemez',
  ],
});

export const B2_CH7: ChapterDef = {
  id: 'b2-7',
  title: 'Medya ve siyaset dili',
  description: 'Haber dilini ve siyasi kelimeleri tarafsız olarak anlamak.',
  topics: [{ id: 'b2-7-1', title: 'Medya ve siyaset', lessons: [nachrichtensprache, politik] }],
};
