// B2 – Bölüm 3: Konjunktiv ve tahmin (Konjunktiv II der Vergangenheit, Konjunktiv I, Vermutungen)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const konj2Vergangenheit = lesson({
  id: 'b2-konj2-vergangenheit',
  title: 'Keşke yapsaydım: hätte gemacht',
  goal: 'Geçmişle ilgili dilekleri ve pişmanlıkları anlatmayı öğreneceksin: `Wenn ich das gewusst hätte, wäre ich gekommen.` = Bunu bilseydim gelirdim.',
  intro: [
    'B1’de `hätte`, `wäre` ve `würde` ile **şimdiki** dilekleri öğrendin: “Zamanım olsa gelirdim.”',
    'Bu derste **geçmişte** olmayan şeyleri anlatacaksın: “Bunu bil**seydim** gel**irdim**.” “Keşke daha erken başla**saydım**!”',
  ],
  words: [
    phrase('haette-gemacht', 'hätte … gemacht', 'yapsaydı, yapardı (geçmiş)', { ok: 'hete … gemaht' }),
    phrase('waere-gekommen', 'wäre … gekommen', 'gelseydi, gelirdi (geçmiş)', { ok: 'veere … gekomın' }),
    adv('fast', 'fast', 'neredeyse, az kalsın', { ok: 'fast' }),
    noun('glueck', 'das', 'Glück', 'şans; mutluluk', { pl: '-', ok: 'glük' }),
    noun('pech', 'das', 'Pech', 'şanssızlık', { pl: '-', ok: 'peh' }),
    verb('bereuen', 'bereuen', 'pişman olmak', { ok: 'beroyın', forms: ['bereue', 'bereut'] }),
  ],
  known: ['gehabt', 'losgegangen', 'oh'],
  reuse: ['haette', 'waere', 'wuerde', 'wenn-doch', 'an-deiner-stelle'],
  skills: [{ id: 'konj2-vergangenheit', title: 'hätte gemacht, wäre gekommen: geçmişte dilek', type: 'grammar' }],
  explain: [
    {
      title: 'Şimdi mi, geçmiş mi?',
      pairs: [
        { tr: 'Zamanım olsa gelirdim. (şimdi)', de: 'Wenn ich Zeit {hätte}, {würde} ich {kommen}.' },
        { tr: 'Zamanım olsaydı gelirdim. (geçmiş)', de: 'Wenn ich Zeit {gehabt hätte}, {wäre} ich {gekommen}.' },
      ],
      tip: 'Geçmiş: `hätte` / `wäre` + Partizip (`gemacht`, `gekommen` …). Tıpkı Perfekt gibi, sadece `habe` → `hätte`, `bin` → `wäre`.',
    },
    {
      title: '`hätte` mi, `wäre` mi?',
      table: {
        head: ['Perfekt', 'geçmişte dilek'],
        rows: [
          ['ich habe gelernt', 'ich hätte gelernt'],
          ['ich bin gekommen', 'ich wäre gekommen'],
          ['wir haben gespart', 'wir hätten gespart'],
          ['er ist geblieben', 'er wäre geblieben'],
        ],
        deCols: [0, 1],
      },
      tip: 'Perfekt’te `haben` alan fiil → `hätte`. `sein` alan fiil → `wäre`.',
    },
    {
      title: 'Pişmanlık: Keşke …!',
      examples: [
        { de: 'Wenn ich das nur gewusst hätte!', tr: 'Keşke bunu bilseydim!' },
        { de: 'Ich hätte früher Deutsch lernen sollen.', tr: 'Daha önce Almanca öğrenmeliydim.' },
        { de: 'Ich bereue nichts.', tr: 'Hiçbir şeye pişman değilim.' },
      ],
      tip: '`Ich hätte … sollen` = … -meliydim (ama yapmadım).',
    },
    {
      title: 'Az kalsın: `fast`',
      examples: [
        { de: 'Ich hätte fast den Zug verpasst.', tr: 'Az kalsın treni kaçırıyordum.' },
        { de: 'Fast wäre ich gefallen.', tr: 'Neredeyse düşüyordum.' },
        { de: 'Da hast du Glück gehabt!', tr: 'Şanslıymışsın!' },
        { de: 'So ein Pech!', tr: 'Ne şanssızlık!' },
      ],
      tip: '`fast` + `hätte` / `wäre` = az kalsın … -yordum (ama olmadı).',
    },
    {
      title: 'Teşekkür ve tavsiye',
      examples: [
        { de: 'Ohne deine Hilfe hätte ich es nicht geschafft.', tr: 'Senin yardımın olmasaydı başaramazdım.' },
        { de: 'An deiner Stelle hätte ich den Vertrag nicht unterschrieben.', tr: 'Senin yerinde olsam sözleşmeyi imzalamazdım.' },
      ],
      tip: 'Teşekkür ederken çok güzel bir cümle: `Ohne deine Hilfe hätte ich es nicht geschafft.`',
    },
  ],
  practice: ex(
    gap('Wenn ich das gewusst ___, wäre ich gekommen.', ['hätte', 'wäre', 'würde'], 0, 'Bunu bilseydim gelirdim.'),
    gap('Wenn ich Zeit gehabt hätte, ___ ich gekommen.', ['wäre', 'hätte', 'bin'], 0, 'Zamanım olsaydı gelirdim.'),
    gap('Ich hätte ___ den Zug verpasst.', ['fast', 'nur', 'schon'], 0, 'Az kalsın treni kaçırıyordum.'),
    gap('Wir ___ mehr Geld gespart, aber das Auto war kaputt.', ['hätten', 'wären', 'würden'], 0, 'Daha çok para biriktirirdik ama araba bozuldu.'),
    gap('Da hast du ___ gehabt!', ['Glück', 'Pech', 'Hunger'], 0, 'Şanslıymışsın!'),
    meaning('Wenn ich das nur gewusst hätte!', ['Keşke bunu bilseydim!', 'Bunu bildiğim için mutluyum.', 'Bunu bilmek istemiyorum.'], 0),
    meaning('Ich hätte früher Deutsch lernen sollen.', ['Daha önce Almanca öğrenmeliydim.', 'Daha önce Almanca öğrendim.', 'Almanca öğrenmek zorunda değilim.'], 0),
    meaning('Ohne deine Hilfe hätte ich es nicht geschafft.', ['Senin yardımın olmasaydı başaramazdım.', 'Yardımına rağmen başaramadım.', 'Yardımın olmadan başardım.'], 0),
    pick('`Er ist gekommen.` → geçmişte dilek:', ['Er wäre gekommen.', 'Er hätte gekommen.', 'Er würde gekommen.'], 0, { why: 'Perfekt’te `sein` → `wäre`.' }),
    pick('`So ein Pech!` ne zaman söylenir?', ['Kötü bir şey olunca', 'Biri teşekkür edince', 'Yeni biriyle tanışınca'], 0, { lang: 'tr' }),
    situation('Arkadaşın taşınırken sana çok yardım etti. Teşekkür ediyorsun.', ['Ohne deine Hilfe hätte ich es nicht geschafft.', 'Ohne deine Hilfe habe ich es nicht schaffen.', 'Mit deiner Hilfe wäre ich es nicht geschafft.'], 0),
    compare(['Wenn ich früher gekommen wäre, hätte ich ihn getroffen.', 'Wenn ich früher gekommen hätte, wäre ich ihn getroffen.'], 0, { why: '`kommen` → `wäre gekommen`, `treffen` → `hätte getroffen`.' }),
    translate('Neredeyse düşüyordum.', ['Fast wäre ich gefallen.', 'Fast hätte ich gefallen.', 'Fast würde ich gefallen.'], 0),
    match('Eşleştir.', [
      ['das Glück', 'şans'],
      ['das Pech', 'şanssızlık'],
      ['fast', 'az kalsın'],
      ['bereuen', 'pişman olmak'],
    ]),
    order('Wenn ich das gewusst hätte, wäre ich gekommen.', 'Bunu bilseydim gelirdim.'),
    err('Wenn ich Zeit gehabt hätte, hätte ich gekommen.', 5, 'wäre', 'Zamanım olsaydı gelirdim.', '`kommen` Perfekt’te `sein` alır → `wäre gekommen`.'),
    read({ title: 'Kaçırılan randevu', dialog: [
      { who: 'Fatma', de: 'Ich habe gestern meinen Termin beim Arzt verpasst.' },
      { who: 'Selin', de: 'Oh nein! Was ist passiert?' },
      { who: 'Fatma', de: 'Der Bus hatte Verspätung. Wenn ich früher losgegangen wäre, wäre ich pünktlich gewesen.' },
      { who: 'Selin', de: 'So ein Pech! Hast du die Praxis angerufen?' },
      { who: 'Fatma', de: 'Nein. Das hätte ich machen sollen.' },
      { who: 'Selin', de: 'Ruf heute an. Vielleicht bekommst du schnell einen neuen Termin.' },
    ] }, [
      { q: 'Fatma dün ne yaptı?', opts: ['Doktor randevusunu kaçırdı', 'Doktora gitti', 'Yeni bir randevu aldı'], a: 0 },
      { q: 'Neden?', opts: ['Otobüs gecikti', 'Hastaydı', 'Randevuyu unuttu'], a: 0 },
      { q: 'Fatma neye pişman?', opts: ['Muayenehaneyi aramadığına', 'Otobüse bindiğine', 'Doktora gittiğine'], a: 0 },
      { q: 'Selin ne öneriyor?', opts: ['Bugün aramasını', 'Hiçbir şey yapmamasını', 'Başka bir doktora gitmesini'], a: 0 },
    ]),
    typeIn('Eksik kelimeyi yaz.', ['hätte'], { de: 'Wenn ich das gewusst ___, hätte ich dir geholfen.', tr: 'Bunu bilseydim sana yardım ederdim.' }),
  ),
  review: ex(
    tf('Wenn ich das gewusst hätte, wäre ich gekommen.', true, { tr: 'Bunu bilseydim gelirdim.' }),
    gap('Ich ___ fast den Bus verpasst.', ['hätte', 'wäre', 'würde'], 0, 'Az kalsın otobüsü kaçırıyordum.'),
  ),
  test: ex(
    gap('Wenn wir früher losgegangen ___, wären wir pünktlich gewesen.', ['wären', 'hätten', 'würden'], 0, 'Daha erken çıksaydık zamanında olurduk.'),
    meaning('Da hast du Glück gehabt!', ['Şanslıymışsın!', 'Çok şanssızsın!', 'Mutlu olmalısın!'], 0),
    translate('Keşke bunu bilseydim!', ['Wenn ich das nur gewusst hätte!', 'Wenn ich das nur gewusst habe!', 'Wenn ich das nur gewusst wäre!'], 0),
    pick('`Ich hätte … sollen` ne demek?', ['… -meliydim (ama yapmadım)', '… -eceğim', '… yaptım'], 0, { lang: 'tr' }),
    compare(['Er wäre gern geblieben.', 'Er hätte gern geblieben.'], 0, { why: '`bleiben` Perfekt’te `sein` alır → `wäre geblieben`.' }),
    typeIn('Kelimeyi yaz: “şanssızlık”', ['Pech'], { de: 'So ein ___!', tr: 'Ne şanssızlık!' }),
  ),
  summary: [
    'Geçmişte olmayan şeyler: `hätte` / `wäre` + Partizip: `Wenn ich das gewusst hätte, wäre ich gekommen.`',
    '`haben` alan fiil → `hätte gemacht` · `sein` alan fiil → `wäre gekommen` · `Ich hätte … sollen` = … -meliydim',
    '`fast` = az kalsın · `Glück gehabt!` = Şanslıymışsın! · `So ein Pech!` = Ne şanssızlık! · `bereuen` = pişman olmak',
  ],
});

// ---------------------------------------------------------------------------
const konjunktiv1 = lesson({
  id: 'b2-konjunktiv',
  title: 'Aktarılan söz: Konjunktiv I',
  goal: 'Haberlerde başkasının sözlerinin nasıl aktarıldığını anlamayı öğreneceksin: `Der Minister sagte, er sei zufrieden.` = Bakan memnun olduğunu söyledi.',
  intro: [
    'Haberlerde gazeteci, birinin sözlerini **aktarır**: “Bakan memnun olduğunu söyledi.” Türkçede “-mış” ya da “-dığını söyledi” deriz.',
    'Almancada bunun için özel bir fiil biçimi var: **Konjunktiv I**. Konuşurken pek kullanılmaz ama haberlerde çok sık geçer. Bu derste onu **tanımayı** öğreneceksin.',
  ],
  words: [
    other('sei', 'sei', '-mış, olduğu (aktarılan söz)', { ok: 'zay' }),
    noun('sprecher', 'der', 'Sprecher', 'sözcü', { pl: 'Sprecher', ok: 'şprehır' }),
    noun('minister', 'der', 'Minister', 'bakan', { pl: 'Minister', ok: 'ministır' }),
    verb('behaupten', 'behaupten', 'iddia etmek', { ok: 'behauptın', forms: ['behauptet', 'behauptete'] }),
    verb('berichten', 'berichten', 'bildirmek, haber vermek', { ok: 'berihtın', forms: ['berichtet', 'berichtete'] }),
    noun('aussage', 'die', 'Aussage', 'ifade, söz', { pl: 'Aussagen', ok: 'auszaage' }),
  ],
  known: ['könne', 'müsse', 'Fahrer', 'Ministerin', 'erklärte', 'ändern', 'Montagmorgen', 'Baum', 'niemand', 'Zeuge', 'Schlimmes', 'Leute'],
  reuse: ['laut-quelle', 'polizei', 'unfall', 'zufrieden', 'werden'],
  skills: [{ id: 'konjunktiv-1', title: 'Konjunktiv I: aktarılan söz (sei, habe)', type: 'reading' }],
  explain: [
    {
      title: 'Aktarılan söz',
      pairs: [
        { tr: 'Bakan: “Memnunum.”', de: 'Der Minister: „Ich {bin} zufrieden.“' },
        { tr: 'Bakan memnun olduğunu söyledi.', de: 'Der Minister sagte, er {sei} zufrieden.' },
      ],
      text: ['Gazeteci başkasının sözünü aktarırken `ist` yerine `sei` yazar. Böylece okur bilir: **Bunu gazeteci değil, başkası söylüyor.**'],
      tip: 'Türkçedeki “-mış” gibi düşün: memnun**muş**, hasta**ymış**.',
    },
    {
      title: 'En sık biçimler',
      table: {
        head: ['normal', 'aktarılan söz'],
        rows: [
          ['er ist', 'er sei'],
          ['er hat', 'er habe'],
          ['er kann', 'er könne'],
          ['er muss', 'er müsse'],
          ['er wird', 'er werde'],
        ],
        deCols: [0, 1],
      },
      tip: 'Kolay kural: **er / sie / es** ile fiilin sonu **-e** olur: `habe`, `könne`, `müsse`, `werde`. `sein` → `sei`.',
    },
    {
      title: 'Haberlerde',
      examples: [
        { de: 'Die Polizei berichtet, der Fahrer sei zu schnell gefahren.', tr: 'Polis, sürücünün çok hızlı gittiğini bildiriyor.' },
        { de: 'Der Sprecher der Firma sagte, es gebe keine Probleme.', tr: 'Şirketin sözcüsü hiçbir sorun olmadığını söyledi.' },
        { de: 'Die Ministerin erklärte, sie werde das Gesetz ändern.', tr: 'Bakan kanunu değiştireceğini açıkladı.' },
      ],
      tip: '`es gibt` → `es gebe` (… varmış). Bu da haberlerde çok sık geçer.',
    },
    {
      title: 'Kim söylüyor?',
      text: ['Konjunktiv I ile gazeteci **tarafsız** kalır: Bilgi doğru da olabilir, yanlış da. Gazeteci sadece **birinin söylediğini** aktarır.'],
      examples: [
        { de: 'Der Nachbar behauptet, er habe nichts gehört.', tr: 'Komşu hiçbir şey duymadığını iddia ediyor.' },
        { de: 'Laut seiner Aussage war er zu Hause.', tr: 'Onun ifadesine göre evdeydi.' },
      ],
      tip: '`laut` + isim = … -e göre (B1). `die Aussage` = ifade, söz.',
    },
    {
      title: 'Konuşurken',
      text: ['Günlük konuşmada Konjunktiv I neredeyse hiç kullanılmaz. Onun yerine normal fiil ve `dass` kullanılır.'],
      pairs: [
        { tr: 'Hasta olduğunu söyledi. (haber)', de: 'Er sagte, er {sei} krank.' },
        { tr: 'Hasta olduğunu söyledi. (konuşma)', de: 'Er hat gesagt, dass er krank {ist}.' },
      ],
      tip: 'Bunu yazman gerekmez. Önemli olan şu: Haberde `sei`, `habe`, `werde` görünce **aktarılan bir söz** olduğunu anlamak.',
    },
  ],
  practice: ex(
    gap('Der Minister sagte, er ___ zufrieden.', ['sei', 'sein', 'seid'], 0, 'Bakan memnun olduğunu söyledi.'),
    gap('Er sagte, er ___ keine Zeit.', ['habe', 'haben', 'habt'], 0, 'Vakti olmadığını söyledi.'),
    gap('Die Firma berichtet, es ___ keine Probleme.', ['gebe', 'geben', 'gibst'], 0, 'Şirket hiçbir sorun olmadığını bildiriyor.'),
    gap('Sie erklärte, sie ___ morgen kommen.', ['werde', 'werden', 'wirst'], 0, 'Yarın geleceğini açıkladı.'),
    gap('Der Nachbar ___, er habe nichts gehört.', ['behauptet', 'berichten', 'Aussage'], 0, 'Komşu hiçbir şey duymadığını iddia ediyor.'),
    meaning('Die Polizei berichtet, der Fahrer sei zu schnell gefahren.', ['Polis, sürücünün çok hızlı gittiğini bildiriyor.', 'Polis çok hızlı gitti.', 'Sürücü polise hızlı gitmediğini söyledi.'], 0),
    meaning('Der Sprecher sagte, es gebe keine Probleme.', ['Sözcü hiçbir sorun olmadığını söyledi.', 'Sözcü birçok sorun olduğunu söyledi.', 'Sözcü hiçbir şey söylemedi.'], 0),
    meaning('Laut seiner Aussage war er zu Hause.', ['Onun ifadesine göre evdeydi.', 'Yüksek sesle evde olduğunu söyledi.', 'Evde olmadığını söyledi.'], 0),
    pick('Haberde `sei` görüyorsun. Bu ne demek?', ['Başka birinin sözü aktarılıyor', 'Gazeteci kendi fikrini söylüyor', 'Bir emir veriliyor'], 0, { lang: 'tr' }),
    pick('`er kann` → aktarılan söz:', ['er könne', 'er konnte', 'er kannst'], 0),
    compare(['Er sagte, er sei krank.', 'Er sagte, er sein krank.'], 0, { why: '`er` ile: `sei`.' }),
    translate('Komşu hiçbir şey duymadığını iddia ediyor.', ['Der Nachbar behauptet, er habe nichts gehört.', 'Der Nachbar berichtet, er habe nichts gehört.', 'Der Nachbar behauptet, er haben nichts gehört.'], 0),
    match('Eşleştir: normal – aktarılan söz', [
      ['er ist', { de: 'er sei' }],
      ['er hat', { de: 'er habe' }],
      ['er wird', { de: 'er werde' }],
      ['es gibt', { de: 'es gebe' }],
    ]),
    order('Der Minister sagte, er sei zufrieden.', 'Bakan memnun olduğunu söyledi.'),
    err('Die Ministerin erklärte, sie sein zufrieden.', 4, 'sei', 'Bakan memnun olduğunu açıkladı.', '`sie` (tekil) ile: `sei`.'),
    read({ title: 'Gazeteden kısa bir haber', text: [
      'Unfall in der Hauptstraße',
      'Am Montagmorgen ist in der Hauptstraße ein Auto gegen einen Baum gefahren.',
      'Laut Polizei wurde niemand schwer verletzt.',
      'Der Fahrer sagte, er sei sehr müde gewesen.',
      'Ein Zeuge behauptet, das Auto sei zu schnell gefahren.',
      'Ein Sprecher der Stadt erklärte, die Straße werde bald repariert.',
    ] }, [
      { q: 'Ne oldu?', opts: ['Bir araba ağaca çarptı', 'İki araba çarpıştı', 'Bir otobüs bozuldu'], a: 0 },
      { q: 'Polise göre ağır yaralanan var mı?', opts: ['Hayır, kimse ağır yaralanmadı', 'Evet, sürücü', 'Evet, bir tanık'], a: 0 },
      { q: 'Tanık ne iddia ediyor?', opts: ['Arabanın çok hızlı gittiğini', 'Sürücünün yorgun olduğunu', 'Yolun bozuk olduğunu'], a: 0 },
      { q: 'Şehrin sözcüsü ne açıkladı?', opts: ['Yolun yakında tamir edileceğini', 'Yolun kapanacağını', 'Hiçbir şey açıklamadı'], a: 0 },
    ]),
    typeIn('`sein` fiilinin aktarılan söz biçimini yaz.', ['sei'], { de: 'Er sagte, er ___ krank.', tr: 'Hasta olduğunu söyledi.' }),
  ),
  review: ex(
    tf('Der Sprecher sagte, es gebe keine Probleme.', true, { tr: 'Sözcü hiçbir sorun olmadığını söyledi.' }),
    gap('Sie sagte, sie ___ keine Zeit.', ['habe', 'haben', 'hast'], 0, 'Vakti olmadığını söyledi.'),
  ),
  test: ex(
    gap('Der Arzt sagte, es ___ nichts Schlimmes.', ['sei', 'sein', 'seid'], 0, 'Doktor kötü bir şey olmadığını söyledi.'),
    meaning('Die Ministerin erklärte, sie werde das Gesetz ändern.', ['Bakan kanunu değiştireceğini açıkladı.', 'Bakan kanunu değiştirdi.', 'Bakan kanunu değiştirmeyeceğini söyledi.'], 0),
    translate('sözcü', ['der Sprecher', 'der Minister', 'die Aussage'], 0),
    pick('Günlük konuşmada Konjunktiv I …', ['neredeyse hiç kullanılmaz', 'her cümlede kullanılır', 'sadece soru sorarken kullanılır'], 0, { lang: 'tr' }),
    compare(['Er behauptet, er habe nichts gesehen.', 'Er behauptet, er haben nichts gesehen.'], 0),
    typeIn('Kelimeyi yaz: “iddia etmek”', ['behaupten'], { de: 'Viele Leute ___, das sei falsch.', tr: 'Birçok insan bunun yanlış olduğunu iddia ediyor.' }),
  ),
  summary: [
    'Haberlerde aktarılan söz: `er ist` → `er sei`, `er hat` → `er habe`, `es gibt` → `es gebe`, `er wird` → `er werde`',
    'Anlamı: Bunu **başkası** söylüyor (Türkçedeki “-mış” gibi): `Der Minister sagte, er sei zufrieden.`',
    '`der Sprecher` = sözcü · `behaupten` = iddia etmek · `berichten` = bildirmek · `die Aussage` = ifade',
  ],
});

// ---------------------------------------------------------------------------
const vermutung = lesson({
  id: 'b2-vermutung',
  title: 'Tahmin etmek: wird wohl, dürfte',
  goal: 'Bir şeyi tahmin ettiğini ve emin olmadığını söylemeyi öğreneceksin: `Er wird wohl krank sein.` = Herhalde hastadır. · `Das dürfte stimmen.` = Bu muhtemelen doğru.',
  intro: [
    '“Herhalde hastadır.” “Hasta olmalı.” “Güya zenginmiş.” – Türkçede tahmin bildirmenin birçok yolu var.',
    'Almancada da öyle: `wohl`, `dürfte`, `muss`, `kann` ve `soll` ile **ne kadar emin olduğunu** gösterirsin.',
  ],
  words: [
    adv('wohl', 'wohl', 'herhalde, galiba', { ok: 'vool' }),
    other('duerfte', 'dürfte', 'muhtemelen (tahmin)', { ok: 'dürfte' }),
    adv('vermutlich', 'vermutlich', 'tahminen, muhtemelen', { ok: 'fermuutlih' }),
    adv('angeblich', 'angeblich', 'iddiaya göre, güya', { ok: 'angeeplih' }),
    adj('sicher', 'sicher', 'emin; kesin', { ok: 'zihır' }),
    noun('vermutung', 'die', 'Vermutung', 'tahmin', { pl: 'Vermutungen', ok: 'fermuutung' }),
  ],
  known: ['klingelt', 'Postbote', 'stimmen', 'etwa', 'Laden', 'Restaurant', 'Spanien', 'gezogen', 'zweiten'],
  reuse: ['wahrscheinlich', 'bestimmt', 'sollen', 'reich'],
  skills: [{ id: 'vermutung', title: 'Tahmin: wohl, dürfte, soll', type: 'communication' }],
  explain: [
    {
      title: 'Ne kadar eminsin?',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['Er ist krank.', 'Hasta. (eminim)'],
          ['Er muss krank sein.', 'Hasta olmalı. (neredeyse eminim)'],
          ['Er dürfte krank sein.', 'Muhtemelen hasta.'],
          ['Er wird wohl krank sein.', 'Herhalde hastadır.'],
          ['Er kann krank sein.', 'Hasta olabilir. (bilmiyorum)'],
        ],
        deCols: [0],
      },
      tip: 'Yukarıdan aşağıya emin olma azalır. Türkçede de böyle: hasta**dır** – hasta **olmalı** – **herhalde** hasta – hasta **olabilir**.',
    },
    {
      title: '`wird wohl` = herhalde',
      pairs: [{ tr: 'Herhalde evdedir.', de: 'Sie {wird} {wohl} zu Hause {sein}.' }],
      examples: [
        { de: 'Es klingelt. Das wird wohl der Postbote sein.', tr: 'Kapı çalıyor. Herhalde postacıdır.' },
        { de: 'Er ist nicht gekommen. Er wird wohl krank sein.', tr: 'Gelmedi. Herhalde hastadır.' },
      ],
      tip: 'Burada `werden` gelecek zaman değil, **tahmin** bildirir.',
    },
    {
      title: '`dürfte` ve `vermutlich`',
      examples: [
        { de: 'Das dürfte stimmen.', tr: 'Bu muhtemelen doğru.' },
        { de: 'Die Reparatur dürfte etwa 200 Euro kosten.', tr: 'Tamir muhtemelen yaklaşık 200 avro tutar.' },
        { de: 'Der Zug kommt vermutlich zehn Minuten später.', tr: 'Tren tahminen on dakika geç gelecek.' },
      ],
      tip: '`dürfte` resmî bir tahmindir. Haberlerde de sık geçer.',
    },
    {
      title: '`soll` ve `angeblich` = güya, -mış',
      pairs: [{ tr: 'Güya çok zenginmiş.', de: 'Er {soll} sehr reich {sein}.' }],
      examples: [
        { de: 'Angeblich ist der Laden ab Montag geschlossen.', tr: 'Söylendiğine göre dükkân pazartesiden itibaren kapalıymış.' },
        { de: 'Das neue Restaurant soll sehr gut sein.', tr: 'Yeni restoran çok iyiymiş (öyle diyorlar).' },
      ],
      tip: 'Burada `sollen` = “**öyle diyorlar**, ben bilmiyorum”. Türkçedeki “-mış” gibi.',
    },
    {
      title: 'Emin misin?',
      examples: [
        { de: 'Bist du sicher?', tr: 'Emin misin?' },
        { de: 'Ich bin mir nicht sicher.', tr: 'Emin değilim.' },
        { de: 'Das ist nur eine Vermutung.', tr: 'Bu sadece bir tahmin.' },
      ],
      tip: '`Ich bin mir sicher.` = Eminim.',
    },
  ],
  practice: ex(
    gap('Er ist nicht gekommen. Er wird ___ krank sein.', ['wohl', 'fast', 'ohne'], 0, 'Gelmedi. Herhalde hastadır.'),
    gap('Die Reparatur ___ etwa 200 Euro kosten.', ['dürfte', 'darf', 'durfte'], 0, 'Tamir muhtemelen yaklaşık 200 avro tutar.'),
    gap('Er ___ sehr reich sein.', ['soll', 'sollen', 'sollst'], 0, 'Güya çok zenginmiş.'),
    gap('Bist du ___?', ['sicher', 'wohl', 'vermutlich'], 0, 'Emin misin?'),
    gap('Das ist nur eine ___.', ['Vermutung', 'Aussage', 'Bedingung'], 0, 'Bu sadece bir tahmin.'),
    meaning('Das wird wohl der Postbote sein.', ['Herhalde postacıdır.', 'Kesinlikle postacı değil.', 'Postacı yarın gelecek.'], 0),
    meaning('Das neue Restaurant soll sehr gut sein.', ['Yeni restoran çok iyiymiş (öyle diyorlar).', 'Yeni restoran çok iyi olmak zorunda.', 'Yeni restoran iyi değil.'], 0),
    meaning('Ich bin mir nicht sicher.', ['Emin değilim.', 'Eminim.', 'Kendimi iyi hissetmiyorum.'], 0),
    pick('Hangisi **en emin** olduğunu gösterir?', ['Er muss zu Hause sein.', 'Er kann zu Hause sein.', 'Er wird wohl zu Hause sein.'], 0),
    pick('`angeblich` ne demek?', ['iddiaya göre, güya', 'kesinlikle', 'asla'], 0, { lang: 'tr' }),
    situation('Arkadaşın telefonu açmıyor. Herhalde işte olduğunu söylüyorsun.', ['Sie wird wohl bei der Arbeit sein.', 'Sie wird wohl bei der Arbeit.', 'Sie wohl wird bei der Arbeit sein.'], 0),
    compare(['Das dürfte stimmen.', 'Das dürfte stimmt.'], 0, { why: '`dürfte` + fiil sözlükteki hâliyle: `stimmen`.' }),
    translate('Bu muhtemelen doğru.', ['Das dürfte stimmen.', 'Das durfte stimmen.', 'Das darf stimmt.'], 0),
    match('Eşleştir.', [
      ['wohl', 'herhalde'],
      ['vermutlich', 'tahminen'],
      ['angeblich', 'güya'],
      ['sicher', 'emin'],
    ]),
    order('Er wird wohl krank sein.', 'Herhalde hastadır.'),
    err('Es klingelt. Das wird wohl der Postbote ist.', 7, 'sein', 'Kapı çalıyor. Herhalde postacıdır.', '`wird wohl` + fiil sözlükteki hâliyle en sonda: `sein`.'),
    read({ title: 'Boş daire', dialog: [
      { who: 'Ali', de: 'Die Familie Weber aus dem zweiten Stock ist seit Wochen nicht da.' },
      { who: 'Leyla', de: 'Sie wird wohl im Urlaub sein.' },
      { who: 'Ali', de: 'Angeblich sind sie nach Spanien gezogen.' },
      { who: 'Leyla', de: 'Bist du sicher? Wer hat das gesagt?' },
      { who: 'Ali', de: 'Die Nachbarin. Aber das ist nur eine Vermutung.' },
      { who: 'Leyla', de: 'Die Wohnung dürfte also bald frei sein. Vielleicht ist sie etwas für deinen Sohn!' },
    ] }, [
      { q: 'Leyla’ya göre Weber ailesi nerede?', opts: ['Herhalde tatilde', 'Kesinlikle İspanya’da', 'Hastanede'], a: 0 },
      { q: 'İspanya’ya taşındıklarını kim söylemiş?', opts: ['Komşu kadın', 'Bay Weber', 'Ev sahibi'], a: 0 },
      { q: 'Bu bilgi kesin mi?', opts: ['Hayır, sadece bir tahmin', 'Evet, kesin', 'Evet, mektupta yazıyor'], a: 0 },
      { q: 'Leyla ne düşünüyor?', opts: ['Daire yakında boşalabilir', 'Weber ailesi geri gelecek', 'Daire satılık'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “herhalde”', ['wohl'], { de: 'Sie wird ___ zu Hause sein.', tr: 'Herhalde evdedir.' }),
  ),
  review: ex(
    tf('Er soll sehr reich sein.', true, { tr: 'Güya çok zenginmiş.' }),
    gap('Das ___ stimmen.', ['dürfte', 'durfte', 'darfst'], 0, 'Bu muhtemelen doğru.'),
  ),
  test: ex(
    gap('Es klingelt. Das wird ___ der Postbote sein.', ['wohl', 'fast', 'ohne'], 0, 'Kapı çalıyor. Herhalde postacıdır.'),
    meaning('Angeblich ist der Laden ab Montag geschlossen.', ['Söylendiğine göre dükkân pazartesiden itibaren kapalıymış.', 'Dükkân kesinlikle pazartesi açık.', 'Dükkân pazartesi kapandı.'], 0),
    translate('Emin değilim.', ['Ich bin mir nicht sicher.', 'Ich bin nicht wohl.', 'Ich habe keine Vermutung.'], 0),
    pick('`Er wird wohl krank sein.` – Burada `werden` ne bildirir?', ['Tahmin', 'Gelecek zaman', 'Passiv'], 0, { lang: 'tr' }),
    compare(['Sie dürfte schon zu Hause sein.', 'Sie dürfte schon zu Hause ist.'], 0),
    typeIn('Kelimeyi yaz: “tahminen”', ['vermutlich'], { de: 'Der Zug kommt ___ später.', tr: 'Tren tahminen daha geç gelecek.' }),
  ),
  summary: [
    'Tahmin: `Er wird wohl krank sein.` (herhalde) · `Das dürfte stimmen.` (muhtemelen) · `vermutlich` (tahminen)',
    'Emin olma: `muss` (neredeyse eminim) → `dürfte` → `wird wohl` → `kann` (olabilir)',
    'Duyduğun bilgi: `Er soll reich sein.` / `angeblich` = güya, -mış · `Ich bin mir nicht sicher.` = Emin değilim.',
  ],
});

export const B2_CH3: ChapterDef = {
  id: 'b2-3',
  title: 'Konjunktiv ve tahmin',
  description: 'Geçmişe dair pişmanlık, haberlerde aktarılan sözler ve tahminler.',
  topics: [{ id: 'b2-3-1', title: 'Konjunktiv', lessons: [konj2Vergangenheit, konjunktiv1, vermutung] }],
};
