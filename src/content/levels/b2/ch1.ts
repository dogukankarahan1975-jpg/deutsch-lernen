// B2 – Bölüm 1: Karmaşık cümleler (falls/sofern/indem, sodass/ohne … zu/statt … zu, je … desto/während)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const konnektoren = lesson({
  id: 'b2-konnektoren',
  title: 'falls, sofern, indem',
  goal: 'Şart ve yol bildirmeyi öğreneceksin: `Falls du Zeit hast, ruf mich an.` = Vaktin olursa beni ara. · `Ich lerne, indem ich lese.` = Okuyarak öğreniyorum.',
  intro: [
    '“Vaktin olursa …”, “Yağmur yağarsa …” – Bunun için A2’de `wenn` öğrendin. Bu derste aynı anlamda iki kelime daha öğreneceksin: `falls` ve `sofern`.',
    'Ayrıca “okuyarak”, “yürüyerek” gibi bir şeyi **nasıl** yaptığını anlatmayı öğreneceksin: `indem`.',
  ],
  words: [
    other('falls', 'falls', 'eğer, … olursa', { ok: 'fals' }),
    other('sofern', 'sofern', '… şartıyla, eğer', { ok: 'zoofern' }),
    other('indem', 'indem', '… -arak, … -erek', { ok: 'indeem' }),
    noun('bedingung', 'die', 'Bedingung', 'şart, koşul', { pl: 'Bedingungen', ok: 'bedingung' }),
    phrase('auf-diese-weise', 'auf diese Weise', 'bu şekilde, böylece', { ok: 'auf diize vayze' }),
    adv('rechtzeitig', 'rechtzeitig', 'zamanında', { ok: 'rehttsaytih' }),
  ],
  known: ['selbst', 'üben', 'übt', 'einkauft', 'iss', 'Platz', 'alle', 'zahlen'],
  reuse: ['wenn', 'notfall', 'sparen', 'zu-fuss'],
  skills: [{ id: 'falls-indem', title: 'falls, sofern, indem: şart ve yol', type: 'grammar' }],
  explain: [
    {
      title: '`falls` = eğer (belki olur)',
      text: ['`falls` da `wenn` gibi “eğer” demektir. Ama `falls` şunu da söyler: **Belki olur, belki olmaz.**'],
      pairs: [
        { tr: 'Yağmur yağarsa evde kalırız.', de: '{Wenn} es regnet, bleiben wir zu Hause.' },
        { tr: 'Yağmur yağarsa (belki yağmaz) evde kalırız.', de: '{Falls} es {regnet}, bleiben wir zu Hause.' },
      ],
      tip: 'Fiil **en sona** gider – tıpkı `wenn`, `weil` ve `dass` gibi.',
    },
    {
      title: 'Mektuplarda: `falls` ve `sofern`',
      examples: [
        { de: 'Falls Sie Fragen haben, rufen Sie uns bitte an.', tr: 'Sorularınız olursa lütfen bizi arayın.' },
        { de: 'Sie bekommen das Geld nur, sofern alle Unterlagen da sind.', tr: 'Parayı ancak bütün belgeler tamamsa alırsınız.' },
        { de: 'Die Bedingung ist: Sie müssen in Köln wohnen.', tr: 'Şart şu: Köln’de oturmanız gerekiyor.' },
      ],
      tip: '`sofern` = “… şartıyla”. Bir **şart** bildirir ve en çok resmî yazılarda geçer.',
    },
    {
      title: 'Acil durumda ve zamanında',
      examples: [
        { de: 'Im Notfall rufen Sie bitte 112 an.', tr: 'Acil durumda lütfen 112’yi arayın.' },
        { de: 'Falls Sie den Termin nicht rechtzeitig absagen, müssen Sie zahlen.', tr: 'Randevuyu zamanında iptal etmezseniz ödeme yapmanız gerekir.' },
      ],
      tip: '`rechtzeitig` = zamanında, geç kalmadan.',
    },
    {
      title: '`indem` = … -arak, … -erek',
      text: ['`indem` bir şeyi **nasıl** yaptığını söyler. Soru: `Wie?` (Nasıl?)'],
      pairs: [{ tr: 'Çok okuyarak Almanca öğreniyorum.', de: 'Ich lerne Deutsch, {indem} ich viel {lese}.' }],
      examples: [
        { de: 'Man kann Geld sparen, indem man selbst kocht.', tr: 'İnsan kendi yemeğini yaparak para biriktirebilir.' },
        { de: 'Sie hilft ihrer Nachbarin, indem sie für sie einkauft.', tr: 'Komşusu için alışveriş yaparak ona yardım ediyor.' },
      ],
      tip: 'Fiil yine **en sonda**. Ayrılan fiiller birleşir: `einkaufen` → `indem sie einkauft`.',
    },
    {
      title: '`auf diese Weise` = bu şekilde',
      examples: [{ de: 'Ich lese jeden Tag zehn Minuten. Auf diese Weise lerne ich viele Wörter.', tr: 'Her gün on dakika okuyorum. Bu şekilde birçok kelime öğreniyorum.' }],
      tip: 'Cümle `Auf diese Weise` ile başlarsa fiil **2. yerde**: `Auf diese Weise lerne ich …`',
    },
  ],
  practice: ex(
    gap('___ du Zeit hast, ruf mich bitte an.', ['Falls', 'Indem', 'Sondern'], 0, 'Vaktin olursa lütfen beni ara.'),
    gap('Falls es morgen ___, bleiben wir zu Hause.', ['regnet', 'regnen', 'Regen'], 0, 'Yarın yağmur yağarsa evde kalırız.'),
    gap('Ich lerne Deutsch, ___ ich jeden Tag lese.', ['indem', 'falls', 'obwohl'], 0, 'Her gün okuyarak Almanca öğreniyorum.'),
    gap('Sie bekommen das Geld nur, ___ alle Unterlagen da sind.', ['sofern', 'indem', 'deshalb'], 0, 'Parayı ancak bütün belgeler tamamsa alırsınız.'),
    gap('Man kann Geld sparen, indem man selbst ___.', ['kocht', 'kochen', 'gekocht'], 0, 'İnsan kendi yemeğini yaparak para biriktirebilir.'),
    gap('Bitte sagen Sie den Termin ___ ab.', ['rechtzeitig', 'falls', 'indem'], 0, 'Lütfen randevuyu zamanında iptal edin.'),
    meaning('Falls Sie Fragen haben, rufen Sie uns bitte an.', ['Sorularınız olursa lütfen bizi arayın.', 'Sorularınız olduğu için bizi arıyorsunuz.', 'Soru sormadan bizi arayın.'], 0),
    meaning('Sie hilft ihrer Nachbarin, indem sie für sie einkauft.', ['Komşusu için alışveriş yaparak ona yardım ediyor.', 'Komşusu alışveriş yaptığı için ona yardım ediyor.', 'Komşusuna yardım etmek yerine alışveriş yapıyor.'], 0),
    meaning('Im Notfall rufen Sie bitte 112 an.', ['Acil durumda lütfen 112’yi arayın.', 'Her durumda lütfen 112’yi arayın.', 'Acil durumda 112’yi aramayın.'], 0),
    pick('Bir şeyi **nasıl** yaptığını anlatmak istiyorsun. Hangi kelime?', ['indem', 'falls', 'sofern'], 0, { why: '`indem` = … -arak, … -erek (Nasıl?).' }),
    pick('Hangi kelime bir **şart** bildirir?', ['sofern', 'indem', 'deshalb'], 0, { why: '`sofern` = … şartıyla.' }),
    situation('Komşuna bir not yazıyorsun: Bir sorun olursa seni arasın.', ['Falls es ein Problem gibt, rufen Sie mich bitte an.', 'Indem es ein Problem gibt, rufen Sie mich bitte an.', 'Falls es gibt ein Problem, rufen Sie mich bitte an.'], 0),
    compare(['Falls du Hunger hast, iss etwas.', 'Falls du hast Hunger, iss etwas.'], 0, { why: '`falls` ile fiil en sona gider: `falls du Hunger hast`.' }),
    translate('Çok yürüyerek sağlıklı kalıyorum.', ['Ich bleibe gesund, indem ich viel zu Fuß gehe.', 'Ich bleibe gesund, falls ich viel zu Fuß gehe.', 'Ich bleibe gesund, indem ich gehe viel zu Fuß.'], 0),
    match('Eşleştir.', [
      ['falls', 'eğer'],
      ['sofern', '… şartıyla'],
      ['indem', '… -arak, … -erek'],
      ['rechtzeitig', 'zamanında'],
    ]),
    order('Falls du Zeit hast, ruf mich an.', 'Vaktin olursa beni ara.'),
    err('Ich lerne Deutsch, falls ich jeden Tag lese.', 3, 'indem', 'Her gün okuyarak Almanca öğreniyorum.', '“Nasıl?” sorusunun cevabı: `indem` (… -arak).'),
    read({ title: 'Kurs merkezinden mektup', text: [
      'Sehr geehrte Damen und Herren,',
      'der neue Deutschkurs beginnt am 3. März.',
      'Sie bekommen einen Platz, sofern Sie sich bis zum 20. Februar anmelden.',
      'Falls Sie nicht kommen können, schreiben Sie uns bitte rechtzeitig eine E-Mail.',
      'Sie lernen schneller, indem Sie jeden Tag zu Hause üben.',
      'Mit freundlichen Grüßen',
      'Sabine Weber',
    ] }, [
      { q: 'Kurs ne zaman başlıyor?', opts: ['3 Mart’ta', '20 Şubat’ta', '3 Şubat’ta'], a: 0 },
      { q: 'Kursta yer almanın şartı ne?', opts: ['20 Şubat’a kadar kayıt olmak', 'Her gün gelmek', 'E-posta yazmak'], a: 0 },
      { q: 'Gelemezsen ne yapmalısın?', opts: ['Zamanında e-posta yazmalısın', 'Hiçbir şey yapmana gerek yok', 'Kursa gidip söylemelisin'], a: 0 },
      { q: 'Nasıl daha hızlı öğrenirsin?', opts: ['Her gün evde çalışarak', 'Sadece kursa giderek', 'E-posta yazarak'], a: 0 },
    ]),
    typeIn('Boşluğa falls veya indem yaz.', ['indem'], { de: 'Er spart Geld, ___ er mit dem Fahrrad fährt.', tr: 'Bisikletle giderek para biriktiriyor.' }),
  ),
  review: ex(
    tf('Falls es regnet, bleiben wir zu Hause.', true, { tr: 'Yağmur yağarsa evde kalırız.' }),
    gap('Ich lerne viele Wörter, ___ ich jeden Tag lese.', ['indem', 'falls', 'sofern'], 0, 'Her gün okuyarak çok kelime öğreniyorum.'),
  ),
  test: ex(
    gap('___ Sie Hilfe brauchen, rufen Sie uns an.', ['Falls', 'Indem', 'Obwohl'], 0, 'Yardıma ihtiyacınız olursa bizi arayın.'),
    meaning('Sie bekommen das Geld nur, sofern alle Unterlagen da sind.', ['Parayı ancak bütün belgeler tamamsa alırsınız.', 'Belgeler olmadan da parayı alırsınız.', 'Belgeler yüzünden parayı alamazsınız.'], 0),
    translate('bu şekilde', ['auf diese Weise', 'im Notfall', 'zum Beispiel'], 0),
    pick('`indem` ne demek?', ['… -arak, … -erek', 'eğer', '… -e rağmen'], 0, { lang: 'tr' }),
    compare(['Er hilft ihr, indem er einkauft.', 'Er hilft ihr, indem er kauft ein.'], 0, { why: 'Fiil en sonda ve ayrılan fiil birleşir: `einkauft`.' }),
    typeIn('Kelimeyi yaz: “şart”', ['Bedingung'], { de: 'Das ist die ___: Sie müssen pünktlich sein.', tr: 'Şart bu: Dakik olmalısınız.' }),
  ),
  summary: [
    '`falls` / `sofern` = eğer, … şartıyla (fiil sonda): `Falls du Zeit hast, ruf mich an.`',
    '`indem` = … -arak, … -erek (Nasıl?): `Ich lerne Deutsch, indem ich viel lese.`',
    '`auf diese Weise` = bu şekilde · `rechtzeitig` = zamanında · `die Bedingung` = şart · `im Notfall` = acil durumda',
  ],
});

// ---------------------------------------------------------------------------
const sodass = lesson({
  id: 'b2-sodass',
  title: 'sodass, ohne … zu, statt … zu',
  goal: 'Sonucu anlatmayı öğreneceksin: `Es regnete stark, sodass der Bus zu spät kam.` · `Er ging, ohne Tschüss zu sagen.` = Hoşça kal demeden gitti.',
  intro: [
    '“Çok yağmur yağdı, **bu yüzden** otobüs geç geldi.” – A2’de `deshalb` öğrendin. `sodass` da bir **sonuç** bildirir.',
    'Ayrıca “… -**meden**” (`ohne … zu`) ve “… -**mek yerine**” (`statt … zu`) demeyi öğreneceksin.',
  ],
  words: [
    other('sodass', 'sodass', 'böylece, bu yüzden (sonuç)', { ok: 'zoodas' }),
    phrase('so-dass', 'so …, dass', 'o kadar … ki', { ok: 'zoo … das' }),
    phrase('ohne-zu', 'ohne … zu', '… -meden, … -madan', { ok: 'oone … tsu' }),
    phrase('statt-zu', 'statt … zu', '… -mek yerine', { ok: 'ştat … tsu' }),
    verb('sich-verabschieden', 'sich verabschieden', 'vedalaşmak', { ok: 'zih ferapşiidın', forms: ['verabschiede', 'verabschiedet'] }),
    verb('verschlafen', 'verschlafen', 'uyuyakalmak, geç uyanmak', { ok: 'ferşlaafın', forms: ['verschlafe', 'verschläft'] }),
  ],
  known: ['anstatt', 'anzurufen', 'unterschreib', 'nass', 'ganz', 'Büro', 'einfach', 'nichts'],
  reuse: ['deshalb', 'verspaetung', 'verpassen', 'um-zu', 'unterschreiben', 'vertrag'],
  skills: [{ id: 'sodass-ohne-statt', title: 'sodass, ohne … zu, statt … zu', type: 'grammar' }],
  explain: [
    {
      title: 'Sonuç: `sodass`',
      pairs: [
        { tr: 'Çok yağmur yağdı, bu yüzden otobüs geç geldi.', de: 'Es regnete stark, {deshalb kam} der Bus zu spät.' },
        { tr: 'Çok yağmur yağdı, böylece otobüs geç geldi.', de: 'Es regnete stark, {sodass} der Bus zu spät {kam}.' },
      ],
      tip: '`deshalb` → fiil hemen arkasında. `sodass` → fiil **en sonda**.',
    },
    {
      title: 'o kadar … ki: `so …, dass`',
      examples: [
        { de: 'Ich war so müde, dass ich sofort geschlafen habe.', tr: 'O kadar yorgundum ki hemen uyudum.' },
        { de: 'Es war so kalt, dass wir zu Hause geblieben sind.', tr: 'O kadar soğuktu ki evde kaldık.' },
      ],
      tip: '`so` + sıfat (`müde`, `kalt` …), sonra `dass` + … fiil en sonda.',
    },
    {
      title: '… -meden: `ohne … zu`',
      pairs: [{ tr: 'Hoşça kal demeden gitti.', de: 'Er ging, {ohne} Tschüss {zu sagen}.' }],
      examples: [
        { de: 'Er ist gegangen, ohne sich zu verabschieden.', tr: 'Vedalaşmadan gitti.' },
        { de: 'Sie ist aus dem Haus gegangen, ohne zu frühstücken.', tr: 'Kahvaltı yapmadan evden çıktı.' },
      ],
      tip: '`zu` + fiil en sonda. Ayrılan fiillerde `zu` ortaya girer: `anrufen` → `ohne anzurufen`.',
    },
    {
      title: '… -mek yerine: `statt … zu`',
      examples: [
        { de: 'Statt den Bus zu nehmen, gehe ich zu Fuß.', tr: 'Otobüse binmek yerine yürüyorum.' },
        { de: 'Er sieht fern, statt zu lernen.', tr: 'Ders çalışmak yerine televizyon izliyor.' },
      ],
      tip: '`statt` yerine `anstatt` da denir – aynı anlam.',
    },
    {
      title: 'Önemli bir tavsiye',
      examples: [
        { de: 'Unterschreiben Sie nie einen Vertrag, ohne ihn zu lesen!', tr: 'Bir sözleşmeyi okumadan asla imzalamayın!' },
        { de: 'Fragen Sie lieber nach, statt einfach zu unterschreiben.', tr: 'Hemen imzalamak yerine sormanız daha iyi olur.' },
      ],
      tip: 'Anlamadığın bir şeyi imzalama. Önce sor ya da güvendiğin birine okut.',
    },
  ],
  practice: ex(
    gap('Es regnete stark, ___ der Bus zu spät kam.', ['sodass', 'indem', 'statt'], 0, 'Çok yağmur yağdı, böylece otobüs geç geldi.'),
    gap('Ich war ___ müde, dass ich sofort geschlafen habe.', ['so', 'sodass', 'zu'], 0, 'O kadar yorgundum ki hemen uyudum.'),
    gap('Er ging, ohne Tschüss zu ___.', ['sagen', 'sagt', 'gesagt'], 0, 'Hoşça kal demeden gitti.'),
    gap('___ den Bus zu nehmen, gehe ich zu Fuß.', ['Statt', 'Ohne', 'Sodass'], 0, 'Otobüse binmek yerine yürüyorum.'),
    gap('Sie unterschreibt nichts, ohne es vorher ___ lesen.', ['zu', 'um', 'dass'], 0, 'Önce okumadan hiçbir şey imzalamaz.'),
    meaning('Er ist gegangen, ohne sich zu verabschieden.', ['Vedalaşmadan gitti.', 'Vedalaşmak için gitti.', 'Vedalaştıktan sonra gitti.'], 0),
    meaning('Er sieht fern, statt zu lernen.', ['Ders çalışmak yerine televizyon izliyor.', 'Ders çalıştıktan sonra televizyon izliyor.', 'Hem ders çalışıyor hem televizyon izliyor.'], 0),
    meaning('Der Zug hatte Verspätung, sodass ich meinen Termin verpasst habe.', ['Tren gecikti, bu yüzden randevumu kaçırdım.', 'Randevum olduğu için tren gecikti.', 'Tren gecikmesine rağmen randevuma yetiştim.'], 0),
    pick('“… -meden” Almancada nasıl söylenir?', ['ohne … zu', 'statt … zu', 'um … zu'], 0),
    situation('Arkadaşına tavsiye veriyorsun: Bir sözleşmeyi okumadan imzalamamalı.', ['Unterschreib nie einen Vertrag, ohne ihn zu lesen!', 'Unterschreib nie einen Vertrag, statt ihn zu lesen!', 'Unterschreib nie einen Vertrag, ohne ihn lesen zu!'], 0),
    compare(['Es war so kalt, dass wir zu Hause geblieben sind.', 'Es war so kalt, dass wir sind zu Hause geblieben.'], 0, { why: '`dass` ile fiil en sonda: `geblieben sind`.' }),
    translate('Kahvaltı yapmadan evden çıktı.', ['Sie ist aus dem Haus gegangen, ohne zu frühstücken.', 'Sie ist aus dem Haus gegangen, statt zu frühstücken.', 'Sie ist aus dem Haus gegangen, ohne frühstücken.'], 0),
    match('Eşleştir.', [
      ['sodass', 'böylece (sonuç)'],
      ['ohne … zu', '… -meden'],
      ['statt … zu', '… -mek yerine'],
      ['verschlafen', 'uyuyakalmak'],
    ]),
    order('Er ging, ohne Tschüss zu sagen.', 'Hoşça kal demeden gitti.'),
    err('Ich war so müde, sodass ich sofort geschlafen habe.', 4, 'dass', 'O kadar yorgundum ki hemen uyudum.', '`so …, dass`: Başta `so` varsa ikinci parça `dass` olur.'),
    read({ title: 'Kötü bir sabah', text: [
      'Heute hat Murat verschlafen, sodass er keine Zeit für das Frühstück hatte.',
      'Er ist aus dem Haus gegangen, ohne zu frühstücken.',
      'Statt den Bus zu nehmen, ist er mit dem Fahrrad gefahren.',
      'Es hat so stark geregnet, dass er ganz nass war.',
      'Im Büro hat er sich zuerst einen Tee gemacht.',
    ] }, [
      { q: 'Murat neden kahvaltı yapmadı?', opts: ['Uyuyakaldığı için vakti yoktu', 'Aç değildi', 'Evde ekmek yoktu'], a: 0 },
      { q: 'Murat işe nasıl gitti?', opts: ['Bisikletle', 'Otobüsle', 'Yürüyerek'], a: 0 },
      { q: 'Murat neden ıslandı?', opts: ['Çok yağmur yağdı', 'Çayını döktü', 'Yağmurda bekledi'], a: 0 },
    ]),
    typeIn('Boşluğa ohne veya statt yaz.', ['statt', 'anstatt'], { de: 'Ich trinke Tee, ___ Kaffee zu trinken.', tr: 'Kahve içmek yerine çay içiyorum.' }),
  ),
  review: ex(
    tf('Er ging, ohne Tschüss zu sagen.', true, { tr: 'Hoşça kal demeden gitti.' }),
    gap('Es war so kalt, ___ wir zu Hause geblieben sind.', ['dass', 'sodass', 'ob'], 0, 'O kadar soğuktu ki evde kaldık.'),
  ),
  test: ex(
    gap('Der Bus kam zu spät, ___ ich meinen Termin verpasst habe.', ['sodass', 'statt', 'ohne'], 0, 'Otobüs geç geldi, bu yüzden randevumu kaçırdım.'),
    meaning('Sie unterschreibt nichts, ohne es vorher zu lesen.', ['Önce okumadan hiçbir şey imzalamaz.', 'Okuduktan sonra her şeyi imzalar.', 'Okumak yerine imzalar.'], 0),
    translate('Otobüse binmek yerine yürüyorum.', ['Statt den Bus zu nehmen, gehe ich zu Fuß.', 'Ohne den Bus zu nehmen, gehe ich zu Fuß.', 'Statt den Bus nehmen, gehe ich zu Fuß.'], 0),
    pick('`sodass` ne bildirir?', ['Bir sonucu', 'Bir şartı', 'Bir zıtlığı'], 0, { lang: 'tr' }),
    compare(['Er sieht fern, statt zu lernen.', 'Er sieht fern, statt lernen zu.'], 0, { why: '`zu` fiilden hemen önce gelir: `zu lernen`.' }),
    typeIn('Fiili yaz: “uyuyakalmak”', ['verschlafen'], { de: 'Ich habe heute ___.', tr: 'Bugün uyuyakaldım.' }),
  ),
  summary: [
    '`sodass` = böylece (sonuç), fiil sonda · `so …, dass` = o kadar … ki',
    '`ohne … zu` = … -meden: `Er ging, ohne Tschüss zu sagen.`',
    '`statt … zu` = … -mek yerine: `Statt den Bus zu nehmen, gehe ich zu Fuß.` · Okumadan imzalama!',
  ],
});

// ---------------------------------------------------------------------------
const jeDesto = lesson({
  id: 'b2-je-desto',
  title: 'je … desto, während',
  goal: '“Ne kadar …, o kadar …” demeyi öğreneceksin: `Je mehr ich lese, desto besser verstehe ich.` · `während` = … iken, oysa.',
  intro: [
    '“Ne kadar çok okursan o kadar iyi anlarsın.” Almancada bunun için `je …, desto …` kullanılır.',
    'Ayrıca iki şeyi karşılaştırmayı öğreneceksin: “Ben çay içerken o kahve içiyor.”',
  ],
  words: [
    phrase('je-desto', 'je …, desto …', 'ne kadar …, o kadar …', { ok: 'yee … desto' }),
    other('umso', 'umso', 'o kadar (= desto)', { ok: 'umzo' }),
    phrase('im-gegensatz-zu', 'im Gegensatz zu', '… -in aksine', { ok: 'im gegınzats tsu' }),
    adj('aehnlich', 'ähnlich', 'benzer', { ok: 'eenlih' }),
    adj('unterschiedlich', 'unterschiedlich', 'farklı, çeşitli', { ok: 'untırşiitlih' }),
    verb('vergleichen', 'vergleichen', 'karşılaştırmak', { ok: 'ferglayhın', forms: ['vergleiche', 'vergleicht', 'verglichen'] }),
  ],
  known: ['ruhiger', 'müder', 'leichter', 'weniger', 'beide', 'beiden', 'schneit', 'Schwestern', 'selten'],
  reuse: ['waehrend', 'unterschied', 'als-vergleich'],
  skills: [{ id: 'je-desto', title: 'je … desto, während: karşılaştırma', type: 'grammar' }],
  explain: [
    {
      title: '`je …, desto …`',
      text: [
        'Birinci bölüm: `je` + karşılaştırma (`mehr`, `besser` …) … fiil **en sonda**.',
        'İkinci bölüm: `desto` + karşılaştırma + fiil **hemen arkasında**.',
      ],
      pairs: [{ tr: 'Ne kadar çok okursam o kadar iyi anlarım.', de: '{Je} mehr ich {lese}, {desto} besser {verstehe} ich.' }],
      tip: 'Türkçede: oku**dukça** daha iyi anlarım. `desto` yerine `umso` da denir.',
    },
    {
      title: 'Günlük hayatta',
      examples: [
        { de: 'Je früher, desto besser.', tr: 'Ne kadar erken, o kadar iyi.' },
        { de: 'Je mehr man übt, desto leichter wird es.', tr: 'İnsan çalıştıkça iş kolaylaşır.' },
        { de: 'Je älter ich werde, umso ruhiger werde ich.', tr: 'Yaşlandıkça daha sakin oluyorum.' },
      ],
      tip: 'Karşılaştırma B1’deki gibi: `früh` → `früher`, `leicht` → `leichter`, `alt` → `älter`.',
    },
    {
      title: '`während` = … iken, oysa',
      text: ['B1’de `während` “… sırasında” ve “… iken” demekti. Bu derste onu iki şeyi **karşılaştırmak** için de kullanacaksın.'],
      pairs: [{ tr: 'Ben çay içerken o kahve içiyor.', de: 'Ich trinke Tee, {während} er Kaffee {trinkt}.' }],
      examples: [
        { de: 'Während ich koche, macht mein Sohn seine Hausaufgaben.', tr: 'Ben yemek yaparken oğlum ödevini yapıyor.' },
        { de: 'In der Türkei ist es warm, während es in Deutschland schneit.', tr: 'Türkiye’de hava sıcak, oysa Almanya’da kar yağıyor.' },
      ],
      tip: 'Fiil yine **en sonda**: `während er Kaffee trinkt`.',
    },
    {
      title: 'Karşılaştırmak',
      examples: [
        { de: 'Im Gegensatz zu meiner Schwester wohne ich auf dem Land.', tr: 'Kız kardeşimin aksine ben kırsalda oturuyorum.' },
        { de: 'Die beiden Wohnungen sind ähnlich.', tr: 'İki daire birbirine benziyor.' },
        { de: 'Wir vergleichen die Preise.', tr: 'Fiyatları karşılaştırıyoruz.' },
        { de: 'Die Menschen in unserem Haus sind sehr unterschiedlich.', tr: 'Apartmanımızdaki insanlar birbirinden çok farklı.' },
      ],
      tip: '`im Gegensatz zu` + Dativ: `zu meiner Schwester`, `zu meinem Bruder`.',
    },
  ],
  practice: ex(
    gap('Je mehr ich lese, ___ besser verstehe ich.', ['desto', 'dass', 'denn'], 0, 'Ne kadar çok okursam o kadar iyi anlarım.'),
    gap('___ früher wir gehen, desto besser.', ['Je', 'So', 'Wie'], 0, 'Ne kadar erken gidersek o kadar iyi.'),
    gap('Je mehr man übt, desto leichter ___ es.', ['wird', 'werden', 'werde'], 0, 'İnsan çalıştıkça iş kolaylaşır.'),
    gap('Ich koche, ___ mein Mann einkauft.', ['während', 'desto', 'sodass'], 0, 'Kocam alışveriş yaparken ben yemek yapıyorum.'),
    gap('Im Gegensatz ___ meinem Bruder trinke ich keinen Kaffee.', ['zu', 'von', 'mit'], 0, 'Erkek kardeşimin aksine ben kahve içmiyorum.'),
    meaning('Je älter ich werde, umso ruhiger werde ich.', ['Yaşlandıkça daha sakin oluyorum.', 'Yaşlı olduğum için sakinim.', 'Yaşlanmama rağmen sakin değilim.'], 0),
    meaning('In der Türkei ist es warm, während es in Deutschland schneit.', ['Türkiye’de hava sıcak, oysa Almanya’da kar yağıyor.', 'Türkiye’de sıcak olduğu için Almanya’da kar yağıyor.', 'Türkiye’de de Almanya’da da kar yağıyor.'], 0),
    meaning('Die beiden Wohnungen sind ähnlich.', ['İki daire birbirine benziyor.', 'İki daire birbirinden çok farklı.', 'İki daire de pahalı.'], 0),
    pick('“Ne kadar …, o kadar …” nasıl söylenir?', ['je …, desto …', 'so …, dass', 'entweder … oder'], 0),
    compare(['Je mehr ich arbeite, desto müder bin ich.', 'Je mehr ich arbeite, desto ich bin müder.'], 0, { why: '`desto` + karşılaştırma + fiil: `desto müder bin ich`.' }),
    situation('Bir arkadaşına Almanca öğrenmenin sırrını yazıyorsun: Ne kadar çok okursa o kadar çok kelime öğrenir.', ['Je mehr du liest, desto mehr Wörter lernst du.', 'Je mehr du liest, desto du lernst mehr Wörter.', 'Je mehr liest du, desto mehr Wörter lernst du.'], 0),
    translate('Fiyatları karşılaştırıyoruz.', ['Wir vergleichen die Preise.', 'Wir sparen die Preise.', 'Wir bezahlen die Preise.'], 0),
    match('Eşleştir.', [
      ['je …, desto …', 'ne kadar …, o kadar …'],
      ['während', '… iken, oysa'],
      ['im Gegensatz zu', '… -in aksine'],
      ['ähnlich', 'benzer'],
    ]),
    order('Je mehr ich lese, desto besser verstehe ich.', 'Ne kadar çok okursam o kadar iyi anlarım.'),
    err('Je mehr ich lese, dass besser verstehe ich.', 4, 'desto', 'Ne kadar çok okursam o kadar iyi anlarım.', '`je` ile başlayan cümlede ikinci parça `desto` (ya da `umso`).'),
    read({ title: 'İki kız kardeş', text: [
      'Elif und Zeynep sind Schwestern, aber sie sind sehr unterschiedlich.',
      'Elif wohnt in der Stadt, während Zeynep auf dem Land wohnt.',
      'Im Gegensatz zu Zeynep fährt Elif nur selten Auto.',
      'Elif sagt: „Je weniger ich fahre, desto mehr Geld habe ich.“',
      'Zeynep sagt: „Je ruhiger ich wohne, desto besser schlafe ich.“',
      'Aber beide trinken sehr gern Tee.',
    ] }, [
      { q: 'Zeynep nerede oturuyor?', opts: ['Kırsalda', 'Şehirde', 'Elif’in yanında'], a: 0 },
      { q: 'Elif’e göre az araba kullanmanın iyi yanı ne?', opts: ['Daha çok parası kalıyor', 'Daha iyi uyuyor', 'Daha çok arkadaşı oluyor'], a: 0 },
      { q: 'İki kız kardeşin ortak yanı ne?', opts: ['İkisi de çayı çok seviyor', 'İkisi de şehirde oturuyor', 'İkisi de çok araba kullanıyor'], a: 0 },
    ]),
    typeIn('Eksik kelimeyi yaz.', ['desto', 'umso'], { de: 'Je früher du kommst, ___ besser.', tr: 'Ne kadar erken gelirsen o kadar iyi.' }),
  ),
  review: ex(
    tf('Je mehr ich lese, desto besser verstehe ich.', true, { tr: 'Ne kadar çok okursam o kadar iyi anlarım.' }),
    gap('Ich koche, ___ mein Sohn seine Hausaufgaben macht.', ['während', 'desto', 'je'], 0, 'Oğlum ödevini yaparken ben yemek yapıyorum.'),
  ),
  test: ex(
    gap('Je länger ich in Deutschland wohne, ___ besser spreche ich Deutsch.', ['desto', 'so', 'dass'], 0, 'Almanya’da ne kadar uzun oturursam o kadar iyi Almanca konuşuyorum.'),
    meaning('Im Gegensatz zu meiner Schwester wohne ich auf dem Land.', ['Kız kardeşimin aksine ben kırsalda oturuyorum.', 'Kız kardeşim gibi ben de kırsalda oturuyorum.', 'Kız kardeşimle birlikte kırsalda oturuyorum.'], 0),
    translate('Ne kadar erken, o kadar iyi.', ['Je früher, desto besser.', 'So früher, desto besser.', 'Je früher, dass besser.'], 0),
    pick('`während` cümlede ne yapar?', ['İki şeyi karşılaştırır ya da aynı anda olduğunu söyler', 'Bir sonucu söyler', 'Bir şartı söyler'], 0, { lang: 'tr' }),
    compare(['Er schläft, während ich arbeite.', 'Er schläft, während arbeite ich.'], 0, { why: '`während` ile fiil en sonda: `während ich arbeite`.' }),
    typeIn('Kelimeyi yaz: “benzer”', ['ähnlich'], { de: 'Unsere Probleme sind ___.', tr: 'Sorunlarımız benzer.' }),
  ),
  summary: [
    '`je …, desto / umso …` = ne kadar …, o kadar …: `Je mehr ich lese, desto besser verstehe ich.`',
    '`während` = … iken, oysa (fiil sonda): `Ich koche, während er einkauft.`',
    '`im Gegensatz zu` = … -in aksine · `vergleichen` = karşılaştırmak · `ähnlich` = benzer · `unterschiedlich` = farklı',
  ],
});

export const B2_CH1: ChapterDef = {
  id: 'b2-1',
  title: 'Karmaşık cümleler',
  description: 'Şart, yol, sonuç, karşılaştırma ve karşıtlık bildiren bağlaçlar.',
  topics: [{ id: 'b2-1-1', title: 'Bağlaçlar', lessons: [konnektoren, sodass, jeDesto] }],
};
