// B1 – Bölüm 3: Kibar rica ve dilekler (Konjunktiv II: würde, hätte, wäre, könnte, sollte)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const wuerde = lesson({
  id: 'b1-wuerde',
  title: 'würde gern: dilekler',
  goal: 'Dileklerini ve hayallerini anlatmayı öğreneceksin: `Ich würde gern am Meer wohnen.` = Deniz kenarında yaşamak isterdim.',
  intro: [
    '“Bir gün deniz kenarında yaşamak isterdim.” “Ne yapmak isterdin?”',
    'Gerçek olmayan, sadece hayal ettiğimiz şeyler için Almancada özel bir fiil biçimi vardır: **Konjunktiv II**. En kolay yolu: `würde` + fiil.',
  ],
  words: [
    other('wuerde', 'würde', '-erdi, -ardı (dilek, hayal)', { ok: 'vürde', forms: ['würdest', 'würden', 'würdet'] }),
    phrase('wuerde-gern', 'Ich würde gern …', '… isterdim', { ok: 'ih vürde gern' }),
    noun('traum', 'der', 'Traum', 'rüya; hayal', { pl: 'Träume', ok: 'traum', em: '💭' }),
    noun('meer', 'das', 'Meer', 'deniz', { pl: 'Meere', ok: 'meer', em: '🌊' }),
    adv('irgendwann', 'irgendwann', 'bir gün, günün birinde', { ok: 'irgıntvan' }),
    adj('reich', 'reich', 'zengin', { ok: 'rayh' }),
    verb('gewinnen', 'gewinnen', 'kazanmak (oyunda, piyangoda)', { ok: 'gevinın', forms: ['gewinne', 'gewinnst', 'gewinnt', 'gewonnen'] }),
  ],
  known: ['Lotto'],
  reuse: ['werden', 'reisen'],
  skills: [{ id: 'konjunktiv-wuerde', title: 'Konjunktiv II: würde + fiil', type: 'grammar' }],
  explain: [
    {
      title: 'Gerçek mi, hayal mi?',
      text: ['Gerçek olan şeyi normal anlatırız. Hayal ve dilekler için `würde` + fiil kullanırız:'],
      pairs: [
        { tr: 'Deniz kenarında oturuyorum. (gerçek)', de: 'Ich {wohne} am Meer.' },
        { tr: 'Deniz kenarında oturmak isterdim. (hayal)', de: 'Ich {würde} gern am Meer {wohnen}.' },
      ],
      tip: '`würde` Türkçedeki “-erdi / -ardı” gibidir: `ich würde wohnen` = otururdum. `gern` ile: isterdim.',
    },
    {
      title: '`würde` + fiil',
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['1', '2 (würde)', 'ortada', 'en sonda'],
        rows: [
          ['Ich', 'würde', 'gern in Antalya', 'wohnen.'],
          ['Wir', 'würden', 'gern ein Haus', 'kaufen.'],
          ['Was', 'würdest', 'du gern', 'machen?'],
        ],
        deCols: [0, 1, 2, 3],
      },
      tip: 'Yine aynı yapı: `würde` 2. yerde, fiil en sonda – tıpkı `werde`, `kann`, `möchte` gibi.',
    },
    {
      title: 'Kişilere göre',
      table: {
        head: ['kişi', 'würde'],
        rows: [
          ['ich', 'würde'],
          ['du', 'würdest'],
          ['er / sie / es', 'würde'],
          ['wir', 'würden'],
          ['ihr', 'würdet'],
          ['sie / Sie', 'würden'],
        ],
        deCols: [0, 1],
      },
      warn: 'Gelecek zamanla karıştırma: `ich werde kommen` = geleceğim (plan). `ich würde kommen` = gelirdim (hayal).',
    },
    {
      title: 'Kibar istekler',
      text: ['`würde` ile çok kibar konuşursun:'],
      examples: [
        { de: 'Ich würde gern einen Termin machen.', tr: 'Bir randevu almak isterdim.' },
        { de: 'Würden Sie mir bitte helfen?', tr: 'Bana yardım eder misiniz, lütfen?' },
        { de: 'Ich würde lieber Tee trinken.', tr: 'Çay içmeyi tercih ederim.' },
      ],
      tip: '`lieber` = tercih ederek: `Ich würde lieber zu Hause bleiben.` = Evde kalmayı tercih ederim.',
    },
    {
      title: 'Hayaller',
      examples: [
        { de: 'Mein Traum: Irgendwann würde ich gern am Meer wohnen.', tr: 'Hayalim: Bir gün deniz kenarında yaşamak isterdim.' },
        { de: 'Ich würde gern im Lotto gewinnen!', tr: 'Piyangoda kazanmak isterdim!' },
        { de: 'Was würdest du gern machen?', tr: 'Ne yapmak isterdin?' },
      ],
    },
  ],
  practice: ex(
    gap('Ich ___ gern am Meer wohnen.', ['würde', 'werde', 'würden'], 0, 'Deniz kenarında oturmak isterdim.'),
    gap('Was ___ du gern machen?', ['würdest', 'würde', 'würden'], 0, 'Ne yapmak isterdin?'),
    gap('Wir würden gern ein Haus ___.', ['kaufen', 'kaufte', 'gekauft'], 0, 'Bir ev satın almak isterdik.'),
    gap('___ Sie mir bitte helfen?', ['Würden', 'Würde', 'Würdest'], 0, 'Bana yardım eder misiniz, lütfen?'),
    meaning('Ich würde gern einen Termin machen.', ['Bir randevu almak isterdim.', 'Bir randevu aldım.', 'Randevu almak zorundayım.'], 0),
    meaning('Ich würde lieber zu Hause bleiben.', ['Evde kalmayı tercih ederim.', 'Evde kalmak zorundayım.', 'Evde kaldım.'], 0),
    meaning('Irgendwann würde ich gern am Meer wohnen.', ['Bir gün deniz kenarında yaşamak isterdim.', 'Şimdi deniz kenarında yaşıyorum.', 'Hiç deniz kenarında yaşamadım.'], 0),
    pick('Hangisi **hayal / dilek**?', ['Ich würde gern reisen.', 'Ich werde reisen.', 'Ich reise.'], 0, { why: '`würde` = hayal, dilek. `werde` = gelecek (plan).' }),
    pick('`ich werde` ile `ich würde` arasındaki fark ne?', ['werde = -eceğim, würde = -erdim', 'İkisi aynı', 'werde = -erdim, würde = -eceğim'], 0, { lang: 'tr' }),
    situation('Garsona kibarca çay içmek istediğini söylüyorsun.', ['Ich würde gern einen Tee trinken.', 'Ich werde einen Tee trinken.', 'Ich trank einen Tee.'], 0),
    compare(['Ich würde gern gut Deutsch sprechen.', 'Ich würde gern gut Deutsch spreche.'], 0, { why: '`würde` ile fiil sözlükteki hâliyle en sonda: `sprechen`.' }),
    translate('Türkiye’ye uçmak isterdik.', ['Wir würden gern in die Türkei fliegen.', 'Wir werden gern in die Türkei fliegen.', 'Wir würden gern in die Türkei fliegt.'], 0),
    match('Eşleştir.', [
      ['Traum', 'hayal'],
      ['Meer', 'deniz'],
      ['reich', 'zengin'],
      ['irgendwann', 'bir gün'],
    ]),
    order('Ich würde gern in Antalya wohnen.', 'Antalya’da yaşamak isterdim.'),
    err('Du würde gern reisen.', 1, 'würdest', 'Seyahat etmek isterdin.', '`du` ile: `du würdest`.'),
    read({ title: 'Hayaller', text: ['Was würden Sie gern machen? Wir haben gefragt.', 'Ali (48): „Ich würde gern eine Bäckerei haben.“', 'Elif (35): „Ich würde gern mit meinen Kindern am Meer wohnen.“', 'Hasan (63): „Ich würde gern jeden Tag meine Enkel sehen.“', 'Zeynep (52): „Ich würde gern gut Deutsch sprechen.“'] }, [
      { q: 'Ali ne isterdi?', opts: ['Bir fırını olmasını', 'Deniz kenarında yaşamayı', 'İyi Almanca konuşmayı'], a: 0 },
      { q: 'Kim torunlarını her gün görmek isterdi?', opts: ['Hasan', 'Elif', 'Zeynep'], a: 0 },
      { q: 'Zeynep’in dileği ne?', opts: ['İyi Almanca konuşmak', 'Zengin olmak', 'Seyahat etmek'], a: 0 },
    ]),
    typeIn('Boşluğa würde veya würdest yaz.', ['würde'], { de: 'Ich ___ gern reisen.', tr: 'Seyahat etmek isterdim.' }),
  ),
  review: ex(
    tf('Ich würde gern am Meer wohnen.', true, { tr: 'Deniz kenarında yaşamak isterdim.' }),
    gap('Was ___ ihr gern machen?', ['würdet', 'würden', 'würde'], 0, 'Ne yapmak isterdiniz?'),
  ),
  test: ex(
    gap('Er ___ gern Arzt sein.', ['würde', 'würdest', 'würden'], 0, 'Doktor olmak isterdi.'),
    translate('Bir randevu almak isterdim.', ['Ich würde gern einen Termin machen.', 'Ich werde einen Termin machen.', 'Ich würde gern einen Termin gemacht.'], 0),
    meaning('Würden Sie bitte langsam sprechen?', ['Lütfen yavaş konuşur musunuz?', 'Yavaş konuştunuz mu?', 'Yavaş konuşacak mısınız?'], 0),
    pick('Hangisi daha kibar?', ['Würden Sie mir helfen?', 'Helfen Sie mir!'], 0),
    compare(['Wir würden gern kommen.', 'Wir würde gern kommen.'], 0),
    typeIn('Boşluğa würde, würdest veya würden yaz.', ['würdest'], { de: 'Was ___ du gern machen?', tr: 'Ne yapmak isterdin?' }),
  ),
  summary: [
    '`würde` + fiil (en sonda) = hayal, dilek: `Ich würde gern am Meer wohnen.` = … yaşamak isterdim',
    '`ich würde`, `du würdest`, `er würde`, `wir würden` · `werde` = -eceğim, `würde` = -erdim',
    'Kibar: `Würden Sie mir bitte helfen?` · `Ich würde lieber …` = … tercih ederim',
  ],
});

// ---------------------------------------------------------------------------
const haetteWaere = lesson({
  id: 'b1-haette-waere',
  title: 'hätte, wäre: … olsa',
  goal: '`hätte` ve `wäre` ile hayal cümleleri kurmayı öğreneceksin: `Wenn ich Zeit hätte, würde ich dich besuchen.`',
  intro: [
    '“Vaktim olsa seni ziyaret ederdim.” “Keşke sağlıklı olsam.”',
    '`haben` ve `sein` fiillerinde `würde` yerine kısa formlar kullanılır: **hätte** ve **wäre**. Bu derste onları öğreneceksin.',
  ],
  words: [
    other('haette', 'hätte', '(sahip) olsa (haben)', { ok: 'hete', forms: ['hättest', 'hätten', 'hättet'] }),
    other('waere', 'wäre', 'olsa, olurdu (sein)', { ok: 'veere', forms: ['wärst', 'wären', 'wärt'] }),
    phrase('ich-haette-gern', 'Ich hätte gern …', '… istiyorum (kibar)', { ok: 'ih hete gern' }),
    phrase('das-waere-schoen', 'Das wäre schön.', 'Güzel olurdu.', { ok: 'das veere şöön' }),
    phrase('wenn-doch', 'Wenn ich doch …!', 'Keşke …!', { ok: 'ven ih doh' }),
    adj('zufrieden', 'zufrieden', 'memnun', { ok: 'tsufriidın' }),
  ],
  known: ['ans'],
  reuse: ['wenn', 'moeglich'],
  skills: [{ id: 'konjunktiv-haette-waere', title: 'Konjunktiv II: hätte, wäre, wenn … würde', type: 'grammar' }],
  explain: [
    {
      title: '`haben` → `hätte`, `sein` → `wäre`',
      text: ['`haben` ve `sein` ile `würde haben` / `würde sein` yerine kısa formlar kullanılır:'],
      table: {
        head: ['gerçek', 'hayal', 'Türkçe'],
        rows: [
          ['ich habe Zeit', 'ich hätte Zeit', 'vaktim olsa'],
          ['ich bin reich', 'ich wäre reich', 'zengin olsam'],
          ['es ist schön', 'es wäre schön', 'güzel olurdu'],
        ],
        deCols: [0, 1],
      },
      tip: 'Geçmiş zamandaki `hatte` / `war` + noktalar (¨) = `hätte` / `wäre`.',
    },
    {
      title: '`Wenn …, würde …`',
      text: ['Gerçek olmayan bir koşul: `wenn` + `hätte` / `wäre` (fiil sonda), sonra `würde` + fiil:'],
      examples: [
        { de: 'Wenn ich Zeit hätte, würde ich dich besuchen.', tr: 'Vaktim olsa seni ziyaret ederdim.' },
        { de: 'Wenn ich reich wäre, würde ich ein Haus kaufen.', tr: 'Zengin olsam bir ev alırdım.' },
        { de: 'Wenn das Wetter schön wäre, würden wir spazieren gehen.', tr: 'Hava güzel olsa yürüyüşe çıkardık.' },
      ],
      tip: 'Gerçek koşul: `Wenn ich Zeit habe, komme ich.` (Vaktim olursa gelirim.) Hayal: `Wenn ich Zeit hätte, würde ich kommen.` (Vaktim olsa gelirdim – ama yok.)',
    },
    {
      title: 'Kişilere göre',
      table: {
        head: ['kişi', 'hätte', 'wäre'],
        rows: [
          ['ich', 'hätte', 'wäre'],
          ['du', 'hättest', 'wärst'],
          ['er / sie / es', 'hätte', 'wäre'],
          ['wir', 'hätten', 'wären'],
          ['ihr', 'hättet', 'wärt'],
          ['sie / Sie', 'hätten', 'wären'],
        ],
        deCols: [0, 1, 2],
      },
    },
    {
      title: 'Keşke!',
      examples: [
        { de: 'Wenn ich doch gesund wäre!', tr: 'Keşke sağlıklı olsam!' },
        { de: 'Wenn ich doch ein Auto hätte!', tr: 'Keşke bir arabam olsa!' },
      ],
      tip: '`Wenn … doch …!` = Keşke …! Fiil yine en sonda.',
    },
    {
      title: 'Kibar: `hätte gern`, `wäre schön`',
      examples: [
        { de: 'Ich hätte gern ein Kilo Tomaten.', tr: 'Bir kilo domates istiyorum.' },
        { de: 'Ich hätte gern einen Termin.', tr: 'Bir randevu istiyorum.' },
        { de: 'Das wäre schön!', tr: 'Güzel olurdu!' },
        { de: 'Wäre es möglich, morgen zu kommen?', tr: 'Yarın gelmek mümkün olur mu?' },
      ],
      tip: 'Dükkânda ve telefonda `Ich hätte gern …` = `Ich möchte …` – ikisi de kibardır.',
    },
  ],
  practice: ex(
    gap('Wenn ich Zeit ___, würde ich dich besuchen.', ['hätte', 'habe', 'hatte'], 0, 'Vaktim olsa seni ziyaret ederdim.'),
    gap('Wenn ich reich ___, würde ich ein Haus kaufen.', ['wäre', 'war', 'bin'], 0, 'Zengin olsam bir ev alırdım.'),
    gap('Ich ___ gern ein Kilo Äpfel.', ['hätte', 'wäre', 'würde'], 0, 'Bir kilo elma istiyorum.'),
    gap('Das ___ schön!', ['wäre', 'hätte', 'würden'], 0, 'Güzel olurdu!'),
    gap('Wenn wir ein Auto hätten, ___ wir ans Meer fahren.', ['würden', 'werden', 'würde'], 0, 'Arabamız olsa denize giderdik.'),
    meaning('Wenn ich Zeit hätte, würde ich kommen.', ['Vaktim olsa gelirdim.', 'Vaktim olursa gelirim.', 'Vaktim vardı, geldim.'], 0),
    meaning('Wenn ich doch gesund wäre!', ['Keşke sağlıklı olsam!', 'Sağlıklıyım!', 'Sağlıklı olursam gelirim.'], 0),
    meaning('Wäre es möglich, morgen zu kommen?', ['Yarın gelmek mümkün olur mu?', 'Yarın gelmek zorunda mıyım?', 'Yarın geldin mi?'], 0),
    pick('Hangisi **gerçek olmayan** (hayal) bir koşul?', ['Wenn ich Zeit hätte, würde ich kommen.', 'Wenn ich Zeit habe, komme ich.'], 0, { why: '`hätte` + `würde` = hayal. `habe` = gerçek koşul.' }),
    situation('Pazarda bir kilo domates istiyorsun. Kibarca söyle.', ['Ich hätte gern ein Kilo Tomaten.', 'Ich hatte ein Kilo Tomaten.', 'Ich wäre gern ein Kilo Tomaten.'], 0),
    compare(['Wenn ich reich wäre, würde ich reisen.', 'Wenn ich reich wäre, ich würde reisen.'], 0, { why: '`wenn` başta → virgülden sonra hemen fiil: `…, würde ich …`' }),
    translate('Bir arabam olsa seni alırdım.', ['Wenn ich ein Auto hätte, würde ich dich abholen.', 'Wenn ich ein Auto habe, hole ich dich ab.', 'Wenn ich ein Auto hätte, ich würde dich abholen.'], 0),
    match('Eşleştir.', [
      ['hätte', '(sahip) olsa'],
      ['wäre', 'olurdu'],
      ['zufrieden', 'memnun'],
      ['Das wäre schön.', 'Güzel olurdu.'],
    ]),
    order('Wenn ich Zeit hätte, würde ich dich besuchen.', 'Vaktim olsa seni ziyaret ederdim.'),
    err('Wenn ich reich war, würde ich ein Haus kaufen.', 3, 'wäre', 'Zengin olsam bir ev alırdım.', 'Hayal → `wäre` (noktalı).'),
    read({ title: 'Bir mektup', text: ['Liebe Elif,', 'wie geht es dir? Hier in Köln ist das Wetter schlecht.', 'Wenn ich doch in Antalya wäre!', 'Wenn ich Urlaub hätte, würde ich sofort in die Türkei fliegen.', 'Aber ich muss arbeiten.', 'Wäre es möglich, dass du uns im Sommer besuchst?', 'Das wäre schön!', 'Liebe Grüße, Fatma'] }, [
      { q: 'Fatma şu anda nerede?', opts: ['Köln’de', 'Antalya’da', 'İzmir’de'], a: 0 },
      { q: 'Fatma’nın izni olsa ne yapardı?', opts: ['Hemen Türkiye’ye uçardı', 'Elif’i arardı', 'Evde kalırdı'], a: 0 },
      { q: 'Fatma Elif’ten ne istiyor?', opts: ['Yazın onları ziyaret etmesini', 'Ona mektup yazmasını', 'Antalya’ya taşınmasını'], a: 0 },
    ]),
    typeIn('Boşluğa hätte veya wäre yaz.', ['wäre'], { de: 'Wenn das Wetter schön ___, würden wir spazieren gehen.', tr: 'Hava güzel olsa yürüyüşe çıkardık.' }),
  ),
  review: ex(
    tf('Wenn ich Zeit hätte, würde ich dich besuchen.', true, { tr: 'Vaktim olsa seni ziyaret ederdim.' }),
    gap('Ich ___ gern einen Termin.', ['hätte', 'wäre', 'hatte'], 0, 'Bir randevu istiyorum.'),
  ),
  test: ex(
    gap('Wenn du hier ___, wäre ich froh.', ['wärst', 'wäre', 'wären'], 0, 'Burada olsan mutlu olurdum.'),
    gap('Wenn wir Geld ___, würden wir reisen.', ['hätten', 'hätte', 'haben'], 0, 'Paramız olsa seyahat ederdik.'),
    meaning('Ich hätte gern zwei Brötchen.', ['İki küçük ekmek istiyorum.', 'İki küçük ekmeğim vardı.', 'İki küçük ekmek yedim.'], 0),
    translate('Keşke bir arabam olsa!', ['Wenn ich doch ein Auto hätte!', 'Wenn ich doch ein Auto habe!', 'Wenn ich doch ein Auto hatte!'], 0),
    pick('`sein` → hayal formu (ich) hangisi?', ['wäre', 'war', 'würde'], 0),
    typeIn('Boşluğa hätte veya wäre yaz.', ['hätte'], { de: 'Wenn ich Zeit ___, würde ich kommen.', tr: 'Vaktim olsa gelirdim.' }),
  ),
  summary: [
    '`haben` → **hätte**, `sein` → **wäre**: `ich hätte`, `du hättest` · `ich wäre`, `du wärst`',
    'Hayal: `Wenn ich Zeit hätte, würde ich kommen.` (Vaktim olsa gelirdim.) · Keşke: `Wenn ich doch gesund wäre!`',
    'Kibar: `Ich hätte gern …` · `Das wäre schön.` · `Wäre es möglich, …?`',
  ],
});

// ---------------------------------------------------------------------------
const koennteSollte = lesson({
  id: 'b1-koennte-sollte',
  title: 'Könnten Sie …? Du solltest …',
  goal: 'Kibar rica etmeyi ve tavsiye vermeyi öğreneceksin: `Könnten Sie mir helfen?` · `Du solltest zum Arzt gehen.`',
  intro: [
    '“Bana yardım edebilir misiniz?” “Doktora gitmelisin.” – Bunları kibarca söylemek önemlidir.',
    'Bu derste `könnte` (-ebilir mi, çok kibar) ve `sollte` (-meli, tavsiye) kelimelerini öğreneceksin.',
  ],
  words: [
    other('koennte', 'könnte', '-ebilirdi; -ebilir mi (kibar)', { ok: 'könte', forms: ['könntest', 'könnten', 'könntet'] }),
    other('sollte-rat', 'sollte', '-meli, -malı (tavsiye)', { ok: 'zolte', forms: ['solltest', 'solltet'] }),
    verb('bekommen', 'bekommen', 'almak, elde etmek', { ok: 'bekomın', forms: ['bekomme', 'bekommst', 'bekommt', 'bekam'] }),
    noun('rat', 'der', 'Rat', 'tavsiye, öğüt', { pl: '-', ok: 'raat' }),
    phrase('an-deiner-stelle', 'An deiner Stelle würde ich …', 'Senin yerinde olsam …', { ok: 'an dayner ştele' }),
    verb('sich-ausruhen', 'sich ausruhen', 'dinlenmek', { ok: 'zih ausruuın', forms: ['ruhe mich aus', 'ruh dich aus', 'ausgeruht'] }),
    adj('hoeflich', 'höflich', 'kibar', { ok: 'höflih' }),
  ],
  known: ['hilf', 'sprich', 'mach'],
  reuse: ['koennen', 'sollen', 'muessen'],
  skills: [{ id: 'konjunktiv-koennte-sollte', title: 'Kibar rica ve tavsiye: könnte, sollte', type: 'grammar' }],
  explain: [
    {
      title: 'Kibar rica: `Könnten Sie …?`',
      text: ['`Können Sie …?` kibardır. `Könnten Sie …?` **daha da kibardır**.'],
      pairs: [
        { tr: 'Bana yardım edebilir misiniz?', de: '{Können} Sie mir helfen?' },
        { tr: 'Bana yardım edebilir misiniz? (çok kibar)', de: '{Könnten} Sie mir helfen?' },
      ],
      examples: [
        { de: 'Könnten Sie das bitte wiederholen?', tr: 'Bunu lütfen tekrar edebilir misiniz?' },
        { de: 'Könnten Sie bitte langsam sprechen?', tr: 'Lütfen yavaş konuşabilir misiniz?' },
        { de: 'Könnte ich bitte einen Termin bekommen?', tr: 'Bir randevu alabilir miyim, lütfen?' },
      ],
      tip: 'Telefonda ve resmî yerlerde `Könnten Sie …?` diye başlarsan herkes seni çok kibar bulur.',
    },
    {
      title: '`könnte` – kişilere göre',
      table: {
        head: ['kişi', 'könnte'],
        rows: [
          ['ich', 'könnte'],
          ['du', 'könntest'],
          ['er / sie / es', 'könnte'],
          ['wir', 'könnten'],
          ['ihr', 'könntet'],
          ['sie / Sie', 'könnten'],
        ],
        deCols: [0, 1],
      },
      tip: 'Geçmiş zamandaki `konnte` + noktalar (¨) = `könnte`.',
    },
    {
      title: 'Tavsiye: `Du solltest …`',
      text: ['Birine öğüt verirken `sollte` kullanılır: “-meli, -malı (bence)”.'],
      examples: [
        { de: 'Du solltest zum Arzt gehen.', tr: 'Doktora gitmelisin.' },
        { de: 'Sie sollten sich ausruhen.', tr: 'Dinlenmelisiniz.' },
        { de: 'Ihr solltet pünktlich sein.', tr: 'Dakik olmalısınız.' },
      ],
      tip: '`du musst` = zorundasın (emir gibi). `du solltest` = bence yapmalısın (kibar tavsiye).',
    },
    {
      title: 'Senin yerinde olsam …',
      examples: [
        { de: 'An deiner Stelle würde ich den Vertrag nicht unterschreiben.', tr: 'Senin yerinde olsam sözleşmeyi imzalamazdım.' },
        { de: 'An Ihrer Stelle würde ich die Frist nicht verpassen.', tr: 'Yerinizde olsam son tarihi kaçırmazdım.' },
      ],
      tip: 'Bu da bir tavsiyedir. `deiner` = senin (du), `Ihrer` = sizin (Sie).',
    },
    {
      title: 'Kaba mı, kibar mı?',
      table: {
        head: ['kaba', 'kibar'],
        rows: [
          ['Hilf mir!', 'Könntest du mir helfen?'],
          ['Ich will einen Termin.', 'Ich hätte gern einen Termin.'],
          ['Sprich langsam!', 'Könntest du bitte langsam sprechen?'],
        ],
        deCols: [0, 1],
      },
    },
  ],
  practice: ex(
    gap('___ Sie mir bitte helfen?', ['Könnten', 'Könnte', 'Konnten'], 0, 'Bana lütfen yardım edebilir misiniz?'),
    gap('Du ___ zum Arzt gehen.', ['solltest', 'sollte', 'sollten'], 0, 'Doktora gitmelisin.'),
    gap('___ ich bitte einen Termin bekommen?', ['Könnte', 'Könntest', 'Könnten'], 0, 'Bir randevu alabilir miyim, lütfen?'),
    gap('An deiner Stelle ___ ich das nicht machen.', ['würde', 'wäre', 'hätte'], 0, 'Senin yerinde olsam bunu yapmazdım.'),
    meaning('Könnten Sie das bitte wiederholen?', ['Bunu lütfen tekrar edebilir misiniz?', 'Bunu tekrar ettiniz mi?', 'Bunu tekrar etmek zorundasınız.'], 0),
    meaning('Sie sollten sich ausruhen.', ['Dinlenmelisiniz.', 'Dinlendiniz.', 'Dinlenmek istiyorsunuz.'], 0),
    meaning('An deiner Stelle würde ich den Vertrag nicht unterschreiben.', ['Senin yerinde olsam sözleşmeyi imzalamazdım.', 'Sözleşmeyi imzaladım.', 'Sözleşmeyi imzalamak zorundasın.'], 0),
    pick('Hangisi **en kibar**?', ['Könnten Sie mir helfen?', 'Helfen Sie mir!', 'Sie müssen mir helfen.'], 0),
    pick('`du musst` ile `du solltest` arasındaki fark ne?', ['musst = zorundasın, solltest = bence yapmalısın', 'İkisi aynı', 'musst = tavsiye, solltest = zorunluluk'], 0, { lang: 'tr' }),
    situation('Doktor muayenehanesini arıyorsun. Kibarca randevu istiyorsun.', ['Ich hätte gern einen Termin.', 'Ich will einen Termin.', 'Geben Sie mir einen Termin!'], 0),
    situation('Arkadaşın çok yorgun. Ona tavsiye veriyorsun.', ['Du solltest dich ausruhen.', 'Du musstest dich ausruhen.', 'Du hättest dich ausruhen.'], 0),
    compare(['Könntest du mir bitte helfen?', 'Könntest du mir bitte hilfst?'], 0),
    translate('Lütfen yavaş konuşabilir misiniz?', ['Könnten Sie bitte langsam sprechen?', 'Konnten Sie bitte langsam sprechen?', 'Können Sie bitte langsam gesprochen?'], 0),
    match('Kaba – kibar', [
      ['Hilf mir!', { de: 'Könntest du mir helfen?' }],
      ['Ich will einen Termin.', { de: 'Ich hätte gern einen Termin.' }],
      ['Mach das!', { de: 'Du solltest das machen.' }],
    ]),
    order('Du solltest viel Wasser trinken.', 'Bol su içmelisin.'),
    err('Könnten du mir helfen?', 0, 'Könntest', 'Bana yardım edebilir misin?', '`du` ile: `könntest`.'),
    read({ title: 'Komşunun tavsiyesi', dialog: [
      { who: 'Ayşe', de: 'Ich habe seit drei Tagen Rückenschmerzen.' },
      { who: 'Frau Schmidt', de: 'Das tut mir leid! Du solltest zum Arzt gehen.' },
      { who: 'Ayşe', de: 'Ich habe keine Zeit. Ich muss arbeiten.' },
      { who: 'Frau Schmidt', de: 'An deiner Stelle würde ich trotzdem gehen. Das ist wichtig!' },
      { who: 'Ayşe', de: 'Könntest du mir die Telefonnummer von der Praxis geben?' },
      { who: 'Frau Schmidt', de: 'Natürlich! Und du solltest dich am Wochenende ausruhen.' },
    ] }, [
      { q: 'Ayşe’nin sorunu ne?', opts: ['Sırt ağrısı', 'Baş ağrısı', 'Diş ağrısı'], a: 0 },
      { q: 'Bayan Schmidt ne tavsiye ediyor?', opts: ['Doktora gitmesini', 'Daha çok çalışmasını', 'İlaç almasını'], a: 0 },
      { q: 'Ayşe Bayan Schmidt’ten ne istiyor?', opts: ['Muayenehanenin telefon numarasını', 'Para', 'Bir randevu'], a: 0 },
    ]),
    typeIn('`können` fiilinin kibar formunu yaz (Sie).', ['Könnten'], { de: '___ Sie mir bitte helfen?', tr: 'Bana lütfen yardım edebilir misiniz?' }),
  ),
  review: ex(
    tf('Könnten Sie mir helfen?', true, { tr: 'Bana yardım edebilir misiniz?' }),
    gap('Ihr ___ pünktlich sein.', ['solltet', 'sollte', 'solltest'], 0, 'Dakik olmalısınız.'),
  ),
  test: ex(
    gap('___ du mir bitte das Brot geben?', ['Könntest', 'Könnte', 'Konntest'], 0, 'Bana lütfen ekmeği verebilir misin?'),
    translate('Dinlenmelisin.', ['Du solltest dich ausruhen.', 'Du sollst dich ausgeruht.', 'Du hättest dich ausruhen.'], 0),
    meaning('Könnte ich bitte einen Termin bekommen?', ['Bir randevu alabilir miyim, lütfen?', 'Bir randevum var mı?', 'Randevuyu iptal edebilir miyim?'], 0),
    situation('Komşun sözleşmeyi okumadan imzalamak istiyor. Ona tavsiye ver.', ['An deiner Stelle würde ich den Vertrag zuerst lesen.', 'An deiner Stelle habe ich den Vertrag gelesen.', 'An deiner Stelle lese ich den Vertrag zuerst.'], 0),
    pick('`können` → kibar form (Sie) hangisi?', ['Könnten Sie …?', 'Konnten Sie …?', 'Können Sie …!'], 0),
    typeIn('`sollen` fiilinin tavsiye formunu yaz (du).', ['solltest'], { de: 'Du ___ zum Arzt gehen.', tr: 'Doktora gitmelisin.' }),
  ),
  summary: [
    'Kibar rica: `Könnten Sie mir helfen?` · `Könnte ich …?` · `Ich hätte gern …`',
    'Tavsiye: `Du solltest zum Arzt gehen.` · `Sie sollten sich ausruhen.` · `An deiner Stelle würde ich …`',
    '`du musst` = zorundasın · `du solltest` = bence yapmalısın · `bekommen` = almak, elde etmek',
  ],
});

export const B1_CH3: ChapterDef = {
  id: 'b1-3',
  title: 'Kibar rica ve dilekler',
  description: 'würde, hätte, wäre, könnte, sollte: kibar konuşmak, dilek ve tavsiye.',
  topics: [{ id: 'b1-3-1', title: 'Konjunktiv II', lessons: [wuerde, haetteWaere, koennteSollte] }],
};
