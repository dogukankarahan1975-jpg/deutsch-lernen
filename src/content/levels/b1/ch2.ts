// B1 – Bölüm 2: Yan cümleler (weil/da/deswegen, obwohl/trotzdem, als/wenn, bevor/nachdem, damit/um … zu, zu + Infinitiv, indirekte Fragen)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, other, phrase, pick, read, situation, tf, translate, typeIn, verb, order } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const weilDa = lesson({
  id: 'b1-weil-da',
  title: 'weil, da, deswegen: sebep ve sonuç',
  goal: 'Sebep ve sonucu farklı şekillerde söylemeyi öğreneceksin: `Da ich krank bin, …`, `deswegen`, `wegen`.',
  intro: [
    '`weil` ve `deshalb` kelimelerini A2’de öğrendin.',
    'Bu derste sebep bildirmenin başka yollarını öğreneceksin. Özellikle mektuplarda ve duyurularda çok kullanılırlar.',
  ],
  words: [
    other('da-sebep', 'da', '… olduğu için (sebep)', { ok: 'daa' }),
    adv('deswegen', 'deswegen', 'bu yüzden', { ok: 'desveegın' }),
    adv('naemlich', 'nämlich', 'çünkü (konuşmada, cümlenin içinde)', { ok: 'neemlih' }),
    other('wegen', 'wegen', '… yüzünden, … nedeniyle', { ok: 'veegın' }),
    noun('krankheit', 'die', 'Krankheit', 'hastalık', { pl: 'Krankheiten', ok: 'krankhayt' }),
    noun('streik', 'der', 'Streik', 'grev', { pl: 'Streiks', ok: 'ştrayk' }),
  ],
  known: ['darum', 'Züge'],
  reuse: ['weil', 'deshalb', 'denn', 'krank'],
  skills: [{ id: 'grund-folge', title: 'Sebep ve sonuç: weil, da, deswegen, wegen', type: 'grammar' }],
  explain: [
    {
      title: '`weil` – hatırla',
      text: ['`weil` ile başlayan cümlede **çekimli fiil en sonda** durur.'],
      examples: [{ de: 'Ich bleibe zu Hause, weil ich krank bin.', tr: 'Evde kalıyorum, çünkü hastayım.' }],
      pairs: [{ tr: 'Hasta olduğum için evde kalıyorum.', de: 'Weil ich krank {bin}, {bleibe} ich zu Hause.' }],
      tip: 'Yan cümle başta olunca virgülden sonra hemen fiil gelir: **fiil, fiil** – tıpkı `wenn` gibi.',
    },
    {
      title: '`da` = … olduğu için',
      text: [
        '`da` da sebep bildirir ve `weil` gibi çalışır: **fiil en sonda**.',
        'Çoğu zaman **cümlenin başında** durur. Mektuplarda ve resmî yazılarda çok kullanılır.',
      ],
      examples: [
        { de: 'Da ich krank bin, kann ich nicht kommen.', tr: 'Hasta olduğum için gelemiyorum.' },
        { de: 'Da die Praxis geschlossen ist, rufe ich 116 117 an.', tr: 'Muayenehane kapalı olduğu için 116 117’yi arıyorum.' },
      ],
      tip: '`da` kelimesinin bir anlamı da “burada, orada”dır: `Ich bin da.` = Buradayım. Cümlenin başında ve virgülle gelirse “… olduğu için” demektir.',
    },
    {
      title: 'deshalb, deswegen, darum = bu yüzden',
      text: ['Üçü de aynı anlama gelir. Ondan sonra **hemen fiil** gelir:'],
      examples: [
        { de: 'Ich bin krank, deswegen bleibe ich zu Hause.', tr: 'Hastayım, bu yüzden evde kalıyorum.' },
        { de: 'Es regnet, darum nehme ich den Bus.', tr: 'Yağmur yağıyor, bu yüzden otobüse biniyorum.' },
      ],
      tip: '`weil` / `da` → **sebep** (çünkü …). `deshalb` / `deswegen` / `darum` → **sonuç** (bu yüzden …).',
    },
    {
      title: 'Konuşmada: `nämlich`',
      text: ['Konuşurken çok kullanılır: `nämlich` sebebi söyler ve **fiilden sonra** gelir.'],
      examples: [
        { de: 'Ich kann nicht kommen. Ich bin nämlich krank.', tr: 'Gelemiyorum. Çünkü hastayım.' },
        { de: 'Wir bleiben zu Hause. Es regnet nämlich.', tr: 'Evde kalıyoruz. Çünkü yağmur yağıyor.' },
      ],
      tip: '`nämlich` hiçbir zaman cümlenin başında durmaz.',
    },
    {
      title: '`wegen` + isim',
      text: ['`wegen` = … yüzünden, … nedeniyle. Arkasından **bir isim** gelir, cümle gelmez:'],
      examples: [
        { de: 'Wegen Krankheit geschlossen.', tr: 'Hastalık nedeniyle kapalı.' },
        { de: 'Wegen Streik fahren heute keine Züge.', tr: 'Grev nedeniyle bugün tren yok.' },
        { de: 'Wegen Regen bleiben wir zu Hause.', tr: 'Yağmur yüzünden evde kalıyoruz.' },
      ],
      tip: 'Kapılarda ve duyurularda sık görürsün: `Wegen Krankheit geschlossen.`',
    },
  ],
  practice: ex(
    gap('___ ich krank bin, kann ich nicht kommen.', ['Da', 'Deshalb', 'Denn'], 0, 'Hasta olduğum için gelemiyorum.'),
    gap('Es regnet, ___ nehme ich den Bus.', ['deswegen', 'weil', 'da'], 0, 'Yağmur yağıyor, bu yüzden otobüse biniyorum.'),
    gap('Ich kann nicht kommen. Ich bin ___ krank.', ['nämlich', 'deshalb', 'weil'], 0, 'Gelemiyorum. Çünkü hastayım.'),
    gap('___ Krankheit geschlossen.', ['Wegen', 'Weil', 'Da'], 0, 'Hastalık nedeniyle kapalı.'),
    compare(['Weil ich müde bin, gehe ich ins Bett.', 'Weil ich müde bin, ich gehe ins Bett.'], 0, { why: 'Yan cümle başta → virgülden sonra **hemen fiil**: `…, gehe ich …`' }),
    compare(['Ich bin krank, deswegen bleibe ich zu Hause.', 'Ich bin krank, deswegen ich bleibe zu Hause.'], 0, { why: '`deswegen` → sonra hemen fiil.' }),
    meaning('Wegen Streik fahren heute keine Züge.', ['Grev nedeniyle bugün tren yok.', 'Bugün trenle gidiyoruz.', 'Tren bugün geç geliyor.'], 0),
    meaning('Da es regnet, bleiben wir zu Hause.', ['Yağmur yağdığı için evde kalıyoruz.', 'Yağmur yağarsa evde kalırız.', 'Yağmur yağmasına rağmen dışarı çıkıyoruz.'], 0),
    pick('Hangi kelimeden sonra **fiil en sonda** gelir?', ['da', 'deswegen', 'nämlich'], 0, { why: '`da` yan cümle başlatır → fiil en sonda.' }),
    match('Eşleştir.', [
      ['weil', 'çünkü'],
      ['deswegen', 'bu yüzden'],
      ['wegen', '… nedeniyle'],
      ['Krankheit', 'hastalık'],
    ]),
    translate('Hasta olduğum için gelemiyorum.', ['Da ich krank bin, kann ich nicht kommen.', 'Da ich bin krank, kann ich nicht kommen.', 'Da ich krank bin, ich kann nicht kommen.'], 0),
    order('Weil der Bus nicht kam, musste ich zu Fuß gehen.', 'Otobüs gelmediği için yürümek zorunda kaldım.'),
    err('Wegen ich krank bin, bleibe ich zu Hause.', 0, 'Weil', 'Hasta olduğum için evde kalıyorum.', '`wegen` + isim. Arkasından cümle geliyorsa `weil` ya da `da`.'),
    read({ title: 'Öğretmene mesaj', text: ['Liebe Frau Weber,', 'leider kann ich morgen nicht zum Kurs kommen.', 'Mein Sohn ist nämlich krank und ich muss bei ihm bleiben.', 'Da ich den Kurs nicht verpassen möchte, habe ich eine Frage:', 'Können Sie mir die Aufgaben schicken?', 'Viele Grüße', 'Ayşe Yılmaz'] }, [
      { q: 'Ayşe neden kursa gelemiyor?', opts: ['Oğlu hasta', 'Kendisi hasta', 'Çalışmak zorunda'], a: 0 },
      { q: 'Ayşe öğretmenden ne istiyor?', opts: ['Ödevleri göndermesini', 'Onu aramasını', 'Kursu ertelemesini'], a: 0 },
      { q: '`nämlich` bu metinde ne anlama geliyor?', opts: ['çünkü', 'ama', 'bu yüzden'], a: 0 },
    ]),
    typeIn('Boşluğa wegen veya weil yaz.', ['wegen'], { de: '___ Regen bleiben wir zu Hause.', tr: 'Yağmur yüzünden evde kalıyoruz.' }),
  ),
  review: ex(
    tf('Da ich krank bin, kann ich nicht kommen.', true, { tr: 'Hasta olduğum için gelemiyorum.' }),
    gap('Ich bin müde, ___ gehe ich ins Bett.', ['deshalb', 'weil', 'da'], 0, 'Yorgunum, bu yüzden yatıyorum.'),
  ),
  test: ex(
    gap('___ Streik fahren heute keine Züge.', ['Wegen', 'Weil', 'Deshalb'], 0, 'Grev nedeniyle bugün tren yok.'),
    compare(['Weil es regnet, nehme ich den Bus.', 'Weil es regnet, ich nehme den Bus.'], 0),
    meaning('Ich komme heute nicht. Ich habe nämlich einen Termin.', ['Bugün gelmiyorum. Çünkü randevum var.', 'Bugün gelmiyorum, bu yüzden randevum var.', 'Bugün geliyorum, randevum yok.'], 0),
    translate('Yağmur yağıyor, bu yüzden evde kalıyoruz.', ['Es regnet, deswegen bleiben wir zu Hause.', 'Es regnet, deswegen wir bleiben zu Hause.', 'Es regnet, weil wir zu Hause bleiben.'], 0),
    pick('`Wegen Krankheit geschlossen.` ne demek?', ['Hastalık nedeniyle kapalı.', 'Hasta olduğu için açık.', 'Hastane kapalı.'], 0, { lang: 'tr' }),
    typeIn('Boşluğa da veya deswegen yaz.', ['da'], { de: '___ ich keine Zeit habe, komme ich morgen.', tr: 'Vaktim olmadığı için yarın geliyorum.' }),
  ),
  summary: [
    '`weil` / `da` + … + **fiil en sonda**. `da` çoğu zaman başta: `Da ich krank bin, …`',
    'Yan cümle başta → **fiil, fiil**: `Weil es regnet, nehme ich den Bus.`',
    '`deshalb` = `deswegen` = `darum` (bu yüzden) · `nämlich` (konuşmada: çünkü) · `wegen` + isim: `wegen Krankheit`',
  ],
});

// ---------------------------------------------------------------------------
const obwohl = lesson({
  id: 'b1-obwohl',
  title: 'obwohl ve trotzdem: -e rağmen',
  goal: 'Zıtlık bildirmeyi öğreneceksin: `Obwohl ich müde bin, gehe ich zur Arbeit.` = Yorgun olmama rağmen işe gidiyorum.',
  intro: [
    '“Hastaydım ama yine de işe gittim.” “Yağmur yağmasına rağmen yürüyüşe çıktık.”',
    'Bu derste **-e rağmen** ve **yine de** demeyi öğreneceksin: `obwohl` ve `trotzdem`.',
  ],
  words: [
    other('obwohl', 'obwohl', '-e rağmen, -dığı hâlde', { ok: 'opvool' }),
    adv('trotzdem', 'trotzdem', 'yine de, buna rağmen', { ok: 'trotsdeem' }),
    other('trotz', 'trotz', '… -e rağmen (+ isim)', { ok: 'trots' }),
    adj('anstrengend', 'anstrengend', 'yorucu', { ok: 'anştrengınt' }),
    verb('schaffen', 'schaffen', 'başarmak, yetiştirmek', { ok: 'şafın', forms: ['schaffe', 'schaffst', 'schafft', 'geschafft'] }),
    noun('stress', 'der', 'Stress', 'stres', { pl: '-', ok: 'ştres' }),
  ],
  reuse: ['weil', 'deshalb', 'muede'],
  skills: [{ id: 'gegensatz', title: 'Zıtlık: obwohl, trotzdem, trotz', type: 'grammar' }],
  explain: [
    {
      title: '`obwohl` = -e rağmen',
      text: ['`obwohl` bir yan cümle başlatır → **fiil en sonda**.'],
      examples: [
        { de: 'Ich gehe zur Arbeit, obwohl ich krank bin.', tr: 'Hasta olmama rağmen işe gidiyorum.' },
        { de: 'Obwohl es regnet, gehen wir spazieren.', tr: 'Yağmur yağmasına rağmen yürüyüşe çıkıyoruz.' },
      ],
      tip: 'Başta `obwohl` varsa virgülden sonra **fiil, fiil**: `Obwohl es regnet, gehen wir …`',
    },
    {
      title: '`weil` mi, `obwohl` mu?',
      text: ['`weil` → beklenen sonuç. `obwohl` → **beklenmeyen** sonuç.'],
      pairs: [
        { tr: 'Hasta olduğum için evde kalıyorum.', de: '{Weil} ich krank bin, bleibe ich zu Hause.' },
        { tr: 'Hasta olmama rağmen işe gidiyorum.', de: '{Obwohl} ich krank bin, gehe ich zur Arbeit.' },
      ],
    },
    {
      title: '`trotzdem` = yine de',
      text: ['`trotzdem` iki ana cümleyi bağlar. Ondan sonra **hemen fiil** gelir – tıpkı `deshalb` gibi.'],
      examples: [
        { de: 'Ich bin krank. Trotzdem gehe ich zur Arbeit.', tr: 'Hastayım. Yine de işe gidiyorum.' },
        { de: 'Die Arbeit ist anstrengend, trotzdem arbeite ich gern hier.', tr: 'İş yorucu, yine de burada çalışmayı seviyorum.' },
      ],
      tip: '`deshalb` = bu yüzden (beklenen). `trotzdem` = yine de (beklenmeyen).',
    },
    {
      title: '`trotz` + isim',
      text: ['`trotz` = … -e rağmen. Arkasından isim gelir – tıpkı `wegen` gibi:'],
      examples: [
        { de: 'Trotz Regen gehen wir spazieren.', tr: 'Yağmura rağmen yürüyüşe çıkıyoruz.' },
        { de: 'Trotz Stress bin ich ruhig.', tr: 'Strese rağmen sakinim.' },
      ],
      table: {
        head: ['', 'sebep', 'zıtlık'],
        rows: [
          ['yan cümle (fiil sonda)', 'weil', 'obwohl'],
          ['sonra hemen fiil', 'deshalb', 'trotzdem'],
          ['+ isim', 'wegen', 'trotz'],
        ],
        deCols: [1, 2],
      },
    },
    {
      title: 'Başarmak: `schaffen`',
      examples: [
        { de: 'Ich hatte keine Zeit. Trotzdem habe ich alles geschafft.', tr: 'Hiç vaktim yoktu. Yine de her şeyi yetiştirdim.' },
        { de: 'Schaffst du das?', tr: 'Bunu yapabilecek misin? / Yetiştirebilecek misin?' },
        { de: 'Das schaffe ich!', tr: 'Bunu başarırım!' },
      ],
    },
  ],
  practice: ex(
    gap('Ich gehe zur Arbeit, ___ ich krank bin.', ['obwohl', 'weil', 'trotzdem'], 0, 'Hasta olmama rağmen işe gidiyorum.'),
    gap('Es regnet. ___ gehen wir spazieren.', ['Trotzdem', 'Obwohl', 'Deshalb'], 0, 'Yağmur yağıyor. Yine de yürüyüşe çıkıyoruz.'),
    gap('___ Regen gehen wir spazieren.', ['Trotz', 'Obwohl', 'Trotzdem'], 0, 'Yağmura rağmen yürüyüşe çıkıyoruz.'),
    gap('Obwohl ich müde ___, koche ich.', ['bin', 'ist', 'sein'], 0, 'Yorgun olmama rağmen yemek yapıyorum.'),
    meaning('Obwohl es kalt ist, trägt er keine Jacke.', ['Hava soğuk olmasına rağmen ceket giymiyor.', 'Hava soğuk olduğu için ceket giyiyor.', 'Hava soğuk değil, bu yüzden ceket giymiyor.'], 0),
    meaning('Die Arbeit ist anstrengend.', ['İş yorucu.', 'İş kolay.', 'İş bitti.'], 0),
    pick('Hangisi “yine de” demek?', ['trotzdem', 'deshalb', 'obwohl'], 0),
    situation('Hastasın ama yine de işe gidiyorsun. Ne dersin?', ['Ich bin krank. Trotzdem gehe ich zur Arbeit.', 'Ich bin krank. Deshalb gehe ich zur Arbeit.', 'Ich bin krank, weil ich zur Arbeit gehe.'], 0),
    compare(['Obwohl ich keine Zeit habe, helfe ich dir.', 'Obwohl ich keine Zeit habe, ich helfe dir.'], 0, { why: 'Başta `obwohl` → virgülden sonra hemen fiil: `…, helfe ich dir.`' }),
    compare(['Es ist spät, trotzdem arbeite ich noch.', 'Es ist spät, trotzdem ich arbeite noch.'], 0, { why: '`trotzdem` → sonra hemen fiil.' }),
    translate('Yağmur yağmasına rağmen yürüyüşe çıkıyoruz.', ['Obwohl es regnet, gehen wir spazieren.', 'Weil es regnet, gehen wir spazieren.', 'Obwohl es regnet, wir gehen spazieren.'], 0),
    match('Eşleştir: sebep – zıtlık', [
      ['weil', { de: 'obwohl' }],
      ['deshalb', { de: 'trotzdem' }],
      ['wegen', { de: 'trotz' }],
    ]),
    order('Obwohl ich müde bin, gehe ich zum Kurs.', 'Yorgun olmama rağmen kursa gidiyorum.'),
    err('Ich bin müde. Obwohl gehe ich zur Arbeit.', 3, 'Trotzdem', 'Yorgunum. Yine de işe gidiyorum.', 'İki ayrı cümle ve sonra hemen fiil → `Trotzdem gehe ich …`'),
    read({ title: 'Hatice’nin işi', text: ['Hatice arbeitet als Reinigungskraft in einem Krankenhaus.', 'Die Arbeit ist anstrengend und sie muss oft früh aufstehen.', 'Trotzdem macht sie die Arbeit gern, denn die Kollegen sind nett.', 'Letzte Woche war sie krank.', 'Obwohl sie Fieber hatte, wollte sie arbeiten.', 'Aber der Arzt sagte: „Bleiben Sie zu Hause!“'] }, [
      { q: 'Hatice’nin işi nasıl?', opts: ['Yorucu', 'Kolay', 'Sıkıcı'], a: 0 },
      { q: 'Hatice işini neden seviyor?', opts: ['İş arkadaşları iyi olduğu için', 'Çok para kazandığı için', 'İş geç başladığı için'], a: 0 },
      { q: 'Ateşi olmasına rağmen ne yapmak istedi?', opts: ['Çalışmak', 'Doktora gitmek', 'Uyumak'], a: 0 },
    ]),
    typeIn('Boşluğa obwohl veya trotzdem yaz.', ['obwohl'], { de: 'Ich helfe dir, ___ ich keine Zeit habe.', tr: 'Vaktim olmamasına rağmen sana yardım ediyorum.' }),
  ),
  review: ex(
    tf('Obwohl es regnet, gehen wir spazieren.', true, { tr: 'Yağmur yağmasına rağmen yürüyüşe çıkıyoruz.' }),
    gap('Ich hatte keine Zeit. ___ habe ich alles geschafft.', ['Trotzdem', 'Obwohl', 'Weil'], 0, 'Vaktim yoktu. Yine de her şeyi yetiştirdim.'),
  ),
  test: ex(
    gap('Er arbeitet, ___ er krank ist.', ['obwohl', 'trotzdem', 'deshalb'], 0, 'Hasta olmasına rağmen çalışıyor.'),
    translate('Yorgunum. Yine de yemek yapıyorum.', ['Ich bin müde. Trotzdem koche ich.', 'Ich bin müde. Deshalb koche ich.', 'Ich bin müde. Trotzdem ich koche.'], 0),
    meaning('Trotz Stress bin ich ruhig.', ['Strese rağmen sakinim.', 'Stres yüzünden sakin değilim.', 'Sakin olduğum için stresim yok.'], 0),
    compare(['Obwohl es spät ist, arbeite ich noch.', 'Obwohl es ist spät, arbeite ich noch.'], 0),
    pick('`weil` ile `obwohl` arasındaki fark ne?', ['weil = çünkü, obwohl = -e rağmen', 'İkisi aynı anlama gelir', 'weil = -e rağmen, obwohl = çünkü'], 0, { lang: 'tr' }),
    typeIn('`schaffen` fiilinin geçmiş hâlini yaz.', ['geschafft'], { de: 'Ich habe es ___!', tr: 'Başardım!' }),
  ),
  summary: [
    '`obwohl` = -e rağmen → **fiil en sonda**: `…, obwohl ich krank bin.`',
    '`trotzdem` = yine de → sonra **hemen fiil**: `Trotzdem gehe ich zur Arbeit.`',
    '`trotz` + isim: `trotz Regen` · Sebep: `weil`, `deshalb`, `wegen` – Zıtlık: `obwohl`, `trotzdem`, `trotz`',
  ],
});

// ---------------------------------------------------------------------------
const alsWenn = lesson({
  id: 'b1-als-wenn',
  title: 'als ve wenn: -dığında',
  goal: '“-dığında” için `als` ve `wenn` arasındaki farkı öğreneceksin ve hayat hikâyeni anlatabileceksin.',
  intro: [
    '“Çocukken …”, “Almanya’ya geldiğimde …”, “Vaktim olduğunda …” – Türkçede hep “-dığında” deriz.',
    'Almancada iki kelime var: geçmişte **bir kere** olan şey için `als`, **her zaman / tekrar tekrar** olan şey için `wenn`.',
  ],
  words: [
    other('als-zaman', 'als', '-dığında (geçmişte bir kere)', { ok: 'als' }),
    phrase('als-kind', 'als Kind', 'çocukken', { ok: 'als kint' }),
    noun('kindheit', 'die', 'Kindheit', 'çocukluk', { pl: '-', ok: 'kinthayt' }),
    phrase('jedes-mal', 'jedes Mal', 'her seferinde', { ok: 'yeedıs maal' }),
    verb('ankommen', 'ankommen', 'varmak, ulaşmak', { ok: 'ankomın', forms: ['komme an', 'kommt an', 'angekommen', 'kam an', 'ankam', 'ankamen'] }),
    verb('umziehen', 'umziehen', 'taşınmak (ev)', { ok: 'umtsiiın', forms: ['ziehe um', 'zieht um', 'umgezogen'] }),
    other('geboren', 'geboren', 'doğmuş', { ok: 'geboorın' }),
  ],
  known: ['backte', 'anrief', 'regnete', 'geheiratet'],
  reuse: ['wenn', 'kind', 'jung'],
  skills: [{ id: 'als-wenn', title: 'als ve wenn: -dığında', type: 'grammar' }],
  explain: [
    {
      title: 'İki kelime: `als` ve `wenn`',
      text: [
        'Geçmişte **bir kere** olan şey → `als`.',
        '**Tekrar tekrar** olan şey (geçmişte ya da şimdi) → `wenn`. İkisinde de **fiil en sonda**.',
      ],
      examples: [
        { de: 'Als ich ein Kind war, wohnte ich in Ankara.', tr: 'Çocukken Ankara’da oturuyordum.' },
        { de: 'Als ich nach Deutschland kam, konnte ich kein Deutsch.', tr: 'Almanya’ya geldiğimde hiç Almanca bilmiyordum.' },
        { de: 'Wenn ich Zeit habe, lese ich.', tr: 'Vaktim olduğunda kitap okurum.' },
      ],
    },
    {
      title: 'Geçmişte tekrar tekrar → `wenn`',
      text: ['Dikkat: geçmişte **birçok kez** olan şeyler için de `wenn` kullanılır. Çoğu zaman `immer` ya da `jedes Mal` ile:'],
      examples: [
        { de: 'Immer wenn ich bei Oma war, backte sie Kuchen.', tr: 'Büyükannemin yanına her gittiğimde kek yapardı.' },
        { de: 'Jedes Mal, wenn ich ihn anrief, war er nicht da.', tr: 'Onu her aradığımda evde değildi.' },
      ],
      tip: 'Bir kere → `als`. Birçok kez → `(immer) wenn`. Soru sorarken → `wann`: `Wann kommst du?`',
    },
    {
      title: 'Yan cümle başta: fiil, fiil',
      table: {
        layout: 'slots',
        hl: [1],
        head: ['yan cümle', 'fiil', 'devamı'],
        rows: [
          ['Als ich in Berlin ankam,', 'regnete', 'es.'],
          ['Wenn ich müde bin,', 'trinke', 'ich Kaffee.'],
        ],
        deCols: [0, 1, 2],
      },
      tip: 'Yan cümlede ayrılabilen fiil birleşir: `Ich kam an.` → `…, als ich ankam.`',
    },
    {
      title: 'Hayat hikâyesi',
      examples: [
        { de: 'Ich bin 1972 in Ankara geboren.', tr: '1972’de Ankara’da doğdum.' },
        { de: 'Als ich 22 war, habe ich geheiratet.', tr: '22 yaşındayken evlendim.' },
        { de: 'Als ich 30 war, sind wir nach Deutschland umgezogen.', tr: '30 yaşındayken Almanya’ya taşındık.' },
        { de: 'In meiner Kindheit gab es kein Handy.', tr: 'Çocukluğumda cep telefonu yoktu.' },
      ],
      tip: '`Ich bin … geboren.` = … doğdum. Formlarda `geboren am` = doğum tarihi.',
    },
  ],
  practice: ex(
    gap('___ ich ein Kind war, wohnte ich in Izmir.', ['Als', 'Wenn', 'Wann'], 0, 'Çocukken İzmir’de oturuyordum.'),
    gap('___ ich Zeit habe, besuche ich meine Mutter.', ['Wenn', 'Als', 'Wann'], 0, 'Vaktim olduğunda annemi ziyaret ederim.'),
    gap('Immer ___ ich bei Oma war, backte sie Kuchen.', ['wenn', 'als', 'wann'], 0, 'Büyükanneme her gittiğimde kek yapardı.'),
    gap('___ wir in Berlin ankamen, regnete es.', ['Als', 'Wenn', 'Wann'], 0, 'Berlin’e vardığımızda yağmur yağıyordu.'),
    meaning('Als ich nach Deutschland kam, konnte ich kein Deutsch.', ['Almanya’ya geldiğimde hiç Almanca bilmiyordum.', 'Almanya’ya gelirsem Almanca öğrenirim.', 'Almanya’ya gelmeden önce Almanca öğrendim.'], 0),
    meaning('Jedes Mal, wenn ich anrufe, ist besetzt.', ['Her aradığımda meşgul.', 'Bir kere aradım, meşguldü.', 'Aradığımda hiç meşgul değil.'], 0),
    pick('Geçmişte **bir kere** olan şey için hangisi?', ['als', 'wenn', 'wann'], 0),
    pick('`wann` ne zaman kullanılır?', ['Soru sorarken: Ne zaman?', 'Geçmişte bir kere olan şeyde', 'Her zaman olan şeyde'], 0, { lang: 'tr', why: '`Wann kommst du?` = Ne zaman geliyorsun? Bu bir soru kelimesidir.' }),
    compare(['Als ich jung war, habe ich viel gearbeitet.', 'Wenn ich jung war, habe ich viel gearbeitet.'], 0, { why: 'Gençlik geçmişte **bir kere** yaşanan bir dönem → `als`.' }),
    translate('Çocukken çok oynardım.', ['Als Kind habe ich viel gespielt.', 'Wenn Kind habe ich viel gespielt.', 'Als Kind ich habe viel gespielt.'], 0),
    match('Eşleştir.', [
      ['als Kind', 'çocukken'],
      ['jedes Mal', 'her seferinde'],
      ['geboren', 'doğmuş'],
      ['umziehen', 'taşınmak'],
    ]),
    order('Als ich in Deutschland ankam, war ich 30.', 'Almanya’ya vardığımda 30 yaşındaydım.'),
    err('Wenn ich 2010 nach Köln kam, hatte ich keine Wohnung.', 0, 'Als', '2010’da Köln’e geldiğimde evim yoktu.', 'Geçmişte bir kere → `als`.'),
    read({ title: 'Fatma’nın hayatı', text: ['Fatma ist 1971 in Bursa geboren.', 'Als sie ein Kind war, wohnte sie bei ihrer Oma.', 'Als sie 22 war, hat sie geheiratet.', 'Im Jahr 2000 sind sie nach Deutschland umgezogen.', 'Als sie in Köln ankam, konnte sie kein Deutsch.', 'Heute lernt sie Deutsch, immer wenn sie Zeit hat.'] }, [
      { q: 'Fatma çocukken kimin yanında oturuyordu?', opts: ['Büyükannesinin', 'Teyzesinin', 'Ablasının'], a: 0 },
      { q: 'Fatma kaç yaşında evlendi?', opts: ['22', '20', '30'], a: 0 },
      { q: 'Fatma Köln’e vardığında Almanca biliyor muydu?', opts: ['Hayır, bilmiyordu', 'Evet, biraz', 'Evet, çok iyi'], a: 0 },
    ]),
    typeIn('Boşluğa als veya wenn yaz.', ['als'], { de: 'Ich war froh, ___ ich die Wohnung gefunden habe.', tr: 'Evi bulduğumda mutluydum.' }),
  ),
  review: ex(
    tf('Als ich ein Kind war, wohnte ich in Ankara.', true, { tr: 'Çocukken Ankara’da oturuyordum.' }),
    gap('___ es regnet, nehme ich den Bus.', ['Wenn', 'Als', 'Wann'], 0, 'Yağmur yağdığında otobüse binerim.'),
  ),
  test: ex(
    gap('___ ich 2015 nach Deutschland kam, war ich 43.', ['Als', 'Wenn', 'Wann'], 0, '2015’te Almanya’ya geldiğimde 43 yaşındaydım.'),
    gap('Immer ___ ich müde bin, trinke ich Tee.', ['wenn', 'als', 'wann'], 0, 'Ne zaman yorgun olsam çay içerim.'),
    meaning('Ich bin 1970 in Ankara geboren.', ['1970’te Ankara’da doğdum.', '1970’ten beri Ankara’da oturuyorum.', '1970’te Ankara’ya taşındım.'], 0),
    compare(['Als wir ankamen, war die Bäckerei geschlossen.', 'Wenn wir ankamen, war die Bäckerei geschlossen.'], 0),
    translate('Taşındığımızda çocuklar küçüktü.', ['Als wir umgezogen sind, waren die Kinder klein.', 'Wenn wir umgezogen sind, waren die Kinder klein.', 'Als wir umgezogen sind, die Kinder waren klein.'], 0),
    typeIn('Boşluğa als veya wenn yaz.', ['wenn'], { de: 'Jedes Mal, ___ ich anrufe, ist besetzt.', tr: 'Her aradığımda meşgul.' }),
  ),
  summary: [
    'Geçmişte **bir kere** → `als`: `Als ich ein Kind war, …` · `als Kind` = çocukken',
    'Her zaman / tekrar tekrar → `wenn`: `(Immer) wenn ich Zeit habe, …` · Soru: `Wann?` = Ne zaman?',
    'Yan cümlede ayrılabilen fiil birleşir: `…, als ich ankam.` · `Ich bin 1970 geboren.`',
  ],
});

// ---------------------------------------------------------------------------
const nachdem = lesson({
  id: 'b1-nachdem',
  title: 'bevor, nachdem, während, bis',
  goal: 'Olayların sırasını anlatmayı öğreneceksin: `Bevor ich zur Arbeit gehe, …` ve `Nachdem ich gegessen hatte, …`',
  intro: [
    'Önce ne oldu, sonra ne oldu? “Yemekten önce ellerini yıka.” “İşten sonra alışverişe gittim.”',
    'Bu derste `bevor` (-meden önce), `nachdem` (-dikten sonra), `während` (-irken) ve `bis` (-ene kadar) kelimelerini öğreneceksin.',
  ],
  words: [
    other('bevor', 'bevor', '-meden önce', { ok: 'befoor' }),
    other('nachdem', 'nachdem', '-dikten sonra', { ok: 'naahdeem' }),
    other('waehrend', 'während', '-irken; … sırasında', { ok: 'veerınt' }),
    phrase('vor-dem-essen', 'vor dem Essen', 'yemekten önce', { ok: 'foor deem esın' }),
    phrase('nach-der-arbeit', 'nach der Arbeit', 'işten sonra', { ok: 'naah deer arbayt' }),
    adv('nachher', 'nachher', 'sonra, ardından', { ok: 'naahheer' }),
  ],
  known: ['rief'],
  reuse: ['vergessen', 'aufstehen', 'einkaufen'],
  skills: [{ id: 'temporal-saetze', title: 'bevor, nachdem, während, bis (+ Plusquamperfekt)', type: 'grammar' }],
  explain: [
    {
      title: '`bevor` = -meden önce',
      text: ['`bevor` yan cümle başlatır → **fiil en sonda**.'],
      examples: [
        { de: 'Bevor ich zur Arbeit gehe, frühstücke ich.', tr: 'İşe gitmeden önce kahvaltı yaparım.' },
        { de: 'Ich wasche mir die Hände, bevor ich esse.', tr: 'Yemek yemeden önce ellerimi yıkarım.' },
      ],
      tip: 'Kısa yol: `vor` + isim: `vor dem Essen` = yemekten önce, `vor der Arbeit` = işten önce.',
    },
    {
      title: '`nachdem` = -dikten sonra',
      text: ['`nachdem` ile önce olan olay **bir adım daha geçmişte** anlatılır. Bunun için **Plusquamperfekt** kullanılır: `hatte` / `war` + geçmiş hâli.'],
      examples: [
        { de: 'Nachdem ich gegessen hatte, ging ich spazieren.', tr: 'Yemek yedikten sonra yürüyüşe çıktım.' },
        { de: 'Nachdem er angekommen war, rief er mich an.', tr: 'Vardıktan sonra beni aradı.' },
      ],
    },
    {
      title: 'Plusquamperfekt: -mişti',
      text: ['Plusquamperfekt, Perfekt’in bir adım daha geçmişidir. `habe` → `hatte`, `bin` → `war`:'],
      table: {
        head: ['Perfekt', 'Plusquamperfekt'],
        rows: [
          ['ich habe gegessen', 'ich hatte gegessen'],
          ['er hat gearbeitet', 'er hatte gearbeitet'],
          ['wir sind gefahren', 'wir waren gefahren'],
          ['sie ist gekommen', 'sie war gekommen'],
        ],
        deCols: [0, 1],
      },
      tip: '`Ich hatte schon gegessen.` = Ben çoktan yemiştim. Bu zamanı çoğunlukla `nachdem` ile ve yazılarda görürsün.',
    },
    {
      title: '`während` ve `bis`',
      examples: [
        { de: 'Während ich koche, höre ich Musik.', tr: 'Yemek yaparken müzik dinlerim.' },
        { de: 'Ich warte, bis du kommst.', tr: 'Sen gelene kadar beklerim.' },
        { de: 'Während der Arbeit trinke ich viel Wasser.', tr: 'İş sırasında çok su içerim.' },
      ],
      tip: '`während` + cümle = -irken · `während der Arbeit` = iş sırasında · `bis` + cümle = -ene kadar',
    },
    {
      title: 'Günün sırası',
      examples: [
        { de: 'Vor der Arbeit bringe ich die Kinder zur Schule.', tr: 'İşten önce çocukları okula götürürüm.' },
        { de: 'Nach der Arbeit kaufe ich ein.', tr: 'İşten sonra alışveriş yaparım.' },
        { de: 'Nachher rufe ich dich an.', tr: 'Sonra seni ararım.' },
      ],
    },
  ],
  practice: ex(
    gap('___ ich zur Arbeit gehe, frühstücke ich.', ['Bevor', 'Nachdem', 'Während'], 0, 'İşe gitmeden önce kahvaltı yaparım.'),
    gap('___ ich gegessen hatte, ging ich spazieren.', ['Nachdem', 'Bevor', 'Bis'], 0, 'Yemek yedikten sonra yürüyüşe çıktım.'),
    gap('___ ich koche, höre ich Musik.', ['Während', 'Nachdem', 'Bis'], 0, 'Yemek yaparken müzik dinlerim.'),
    gap('Ich warte, ___ du kommst.', ['bis', 'bevor', 'während'], 0, 'Sen gelene kadar beklerim.'),
    gap('Nachdem er angekommen ___, rief er mich an.', ['war', 'hatte', 'ist'], 0, 'Vardıktan sonra beni aradı.'),
    gap('Nachdem wir gegessen ___, tranken wir Tee.', ['hatten', 'waren', 'haben'], 0, 'Yemek yedikten sonra çay içtik.'),
    meaning('Ich wasche mir die Hände, bevor ich esse.', ['Yemek yemeden önce ellerimi yıkarım.', 'Yemek yedikten sonra ellerimi yıkarım.', 'Yemek yerken ellerimi yıkarım.'], 0),
    meaning('Ich hatte schon gegessen.', ['Ben çoktan yemiştim.', 'Ben yemek yiyeceğim.', 'Ben hâlâ yemek yiyorum.'], 0),
    pick('`ich habe gearbeitet` → Plusquamperfekt nasıl olur?', ['ich hatte gearbeitet', 'ich habe gearbeitet', 'ich arbeitete'], 0),
    match('Eşleştir.', [
      ['bevor', '-meden önce'],
      ['nachdem', '-dikten sonra'],
      ['während', '-irken'],
      ['bis', '-ene kadar'],
    ]),
    translate('İşten sonra alışveriş yaparım.', ['Nach der Arbeit kaufe ich ein.', 'Vor der Arbeit kaufe ich ein.', 'Nach der Arbeit ich kaufe ein.'], 0),
    compare(['Bevor ich schlafe, lese ich.', 'Bevor ich schlafe, ich lese.'], 0, { why: 'Yan cümle başta → **fiil, fiil**.' }),
    order('Nachdem ich gegessen hatte, trank ich Tee.', 'Yemek yedikten sonra çay içtim.'),
    err('Nachdem ich angekommen hatte, rief ich an.', 3, 'war', 'Vardıktan sonra aradım.', '`ankommen` Perfekt’te `sein` alır → `war angekommen`.'),
    read({ title: 'Murat’ın günü', text: ['Bevor Murat zur Arbeit geht, bringt er die Kinder zur Schule.', 'Während er arbeitet, ist seine Frau beim Deutschkurs.', 'Nach der Arbeit kauft er im Supermarkt ein.', 'Nach dem Essen spielt er mit den Kindern.', 'Er wartet, bis die Kinder schlafen. Dann liest er die Zeitung.'] }, [
      { q: 'Murat işe gitmeden önce ne yapıyor?', opts: ['Çocukları okula götürüyor', 'Alışveriş yapıyor', 'Gazete okuyor'], a: 0 },
      { q: 'Murat çalışırken karısı nerede?', opts: ['Almanca kursunda', 'İşte', 'Evde'], a: 0 },
      { q: 'Murat ne zaman gazete okuyor?', opts: ['Çocuklar uyuduktan sonra', 'Kahvaltıda', 'İşte'], a: 0 },
    ]),
    typeIn('Boşluğa bevor veya nachdem yaz.', ['bevor'], { de: 'Ich rufe dich an, ___ ich komme.', tr: 'Gelmeden önce seni ararım.' }),
  ),
  review: ex(
    tf('Nachdem ich gegessen hatte, ging ich spazieren.', true, { tr: 'Yemek yedikten sonra yürüyüşe çıktım.' }),
    gap('Ich warte, ___ der Bus kommt.', ['bis', 'bevor', 'nachdem'], 0, 'Otobüs gelene kadar bekliyorum.'),
  ),
  test: ex(
    gap('___ du gehst, ruf mich an!', ['Bevor', 'Nachdem', 'Bis'], 0, 'Gitmeden önce beni ara!'),
    gap('Nachdem sie angekommen ___, rief sie an.', ['war', 'hatte', 'hat'], 0, 'Vardıktan sonra aradı.'),
    meaning('Während der Arbeit trinke ich viel Wasser.', ['İş sırasında çok su içerim.', 'İşten sonra çok su içerim.', 'İşten önce su içmem.'], 0),
    translate('Yemekten önce ellerimi yıkarım.', ['Vor dem Essen wasche ich mir die Hände.', 'Nach dem Essen wasche ich mir die Hände.', 'Vor dem Essen ich wasche mir die Hände.'], 0),
    pick('`wir sind gefahren` → Plusquamperfekt nasıl olur?', ['wir waren gefahren', 'wir hatten gefahren', 'wir fuhren'], 0),
    typeIn('Boşluğa während veya bis yaz.', ['während'], { de: '___ ich koche, höre ich Musik.', tr: 'Yemek yaparken müzik dinlerim.' }),
  ),
  summary: [
    '`bevor` = -meden önce · `nachdem` = -dikten sonra · `während` = -irken · `bis` = -ene kadar (hepsinde **fiil en sonda**)',
    '`nachdem` + Plusquamperfekt: `Nachdem ich gegessen hatte, …` (`hatte` / `war` + geçmiş hâli = -mişti)',
    'Kısa yol: `vor dem Essen`, `nach der Arbeit`, `während der Arbeit`',
  ],
});

// ---------------------------------------------------------------------------
const damit = lesson({
  id: 'b1-damit',
  title: 'um … zu ve damit: … için',
  goal: 'Amaç bildirmeyi öğreneceksin: `Ich lerne Deutsch, um Briefe zu verstehen.` = Mektupları anlamak için Almanca öğreniyorum.',
  intro: [
    '“Neden Almanca öğreniyorsun?” – “Doktorla konuşabilmek **için**.”',
    'Amacı söylemek için Almancada iki yol var: `um … zu` ve `damit`. Bu derste ikisini de öğreneceksin.',
  ],
  words: [
    other('um-zu', 'um … zu', '… için (amaç)', { ok: 'um … tsuu' }),
    other('damit', 'damit', '… için, -sin diye', { ok: 'daamit' }),
    other('wozu', 'wozu', 'ne için?', { ok: 'vootsuu' }),
    noun('ziel', 'das', 'Ziel', 'hedef, amaç', { pl: 'Ziele', ok: 'tsiil', em: '🎯' }),
    verb('verdienen', 'verdienen', '(para) kazanmak', { ok: 'ferdiinın', forms: ['verdiene', 'verdienst', 'verdient'] }),
    verb('sparen', 'sparen', 'para biriktirmek', { ok: 'şpaarın', forms: ['spare', 'sparst', 'spart', 'gespart'] }),
    noun('ausbildung', 'die', 'Ausbildung', 'meslek eğitimi', { pl: 'Ausbildungen', ok: 'ausbildung' }),
  ],
  known: ['anzukommen', 'einzukaufen', 'Briefe'],
  reuse: ['verstehen', 'eroeffnen', 'einkaufen'],
  skills: [{ id: 'final-saetze', title: 'Amaç: um … zu ve damit', type: 'grammar' }],
  explain: [
    {
      title: '`um … zu` = … için',
      text: ['Amaç cümlesinde **kişi aynıysa** `um … zu` kullanılır. Fiil en sonda, önünde `zu`:'],
      examples: [
        { de: 'Ich lerne Deutsch, um mit dem Arzt zu sprechen.', tr: 'Doktorla konuşabilmek için Almanca öğreniyorum.' },
        { de: 'Er arbeitet viel, um Geld zu sparen.', tr: 'Para biriktirmek için çok çalışıyor.' },
      ],
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['ana cümle', 'um', 'ortada', 'zu + fiil'],
        rows: [
          ['Ich lerne Deutsch,', 'um', 'Briefe', 'zu verstehen.'],
          ['Ich spare,', 'um', 'in die Türkei', 'zu fliegen.'],
        ],
        deCols: [0, 1, 2, 3],
      },
      tip: 'Türkçede de amaç sondadır: “mektupları **anlamak için**” → `um Briefe zu verstehen`.',
    },
    {
      title: 'Ayrılabilen fiillerde `zu` ortada',
      text: ['Ayrılabilen fiillerde `zu` iki parçanın arasına girer ve hepsi tek kelime olur:'],
      examples: [
        { de: 'Ich stehe früh auf, um pünktlich anzukommen.', tr: 'Zamanında varmak için erken kalkıyorum.' },
        { de: 'Ich gehe zum Markt, um einzukaufen.', tr: 'Alışveriş yapmak için pazara gidiyorum.' },
      ],
      tip: '`ankommen` → `anzukommen`, `einkaufen` → `einzukaufen`.',
    },
    {
      title: '`damit`: kişiler farklı',
      text: ['Amaç başka bir kişi içinse `damit` kullanılır. `damit` yan cümle başlatır → **fiil en sonda**:'],
      examples: [
        { de: 'Ich spreche langsam, damit du mich verstehst.', tr: 'Beni anlayasın diye yavaş konuşuyorum.' },
        { de: 'Wir sparen, damit unsere Kinder eine Ausbildung machen können.', tr: 'Çocuklarımız meslek eğitimi alabilsin diye para biriktiriyoruz.' },
      ],
      tip: 'Aynı kişi → `um … zu`. Farklı kişi → `damit`.',
    },
    {
      title: '`Wozu?` = Ne için?',
      examples: [
        { de: 'Wozu brauchst du das Formular?', tr: 'Form ne için lazım?' },
        { de: 'Um ein Konto zu eröffnen.', tr: 'Bir hesap açmak için.' },
      ],
      tip: '`Warum?` = Neden? (sebep) · `Wozu?` = Ne için? (amaç)',
    },
  ],
  practice: ex(
    gap('Ich lerne Deutsch, ___ Briefe zu verstehen.', ['um', 'damit', 'weil'], 0, 'Mektupları anlamak için Almanca öğreniyorum.'),
    gap('Ich spreche langsam, ___ du mich verstehst.', ['damit', 'um', 'zu'], 0, 'Beni anlayasın diye yavaş konuşuyorum.'),
    gap('Er arbeitet viel, um Geld zu ___.', ['sparen', 'spart', 'gespart'], 0, 'Para biriktirmek için çok çalışıyor.'),
    gap('Ich gehe zum Markt, um ___.', ['einzukaufen', 'zu einkaufen', 'einkaufen'], 0, 'Alışveriş yapmak için pazara gidiyorum.'),
    meaning('Wir sparen, damit unsere Kinder eine Ausbildung machen können.', ['Çocuklarımız meslek eğitimi alabilsin diye para biriktiriyoruz.', 'Çocuklarımız meslek eğitimi aldığı için para biriktiriyoruz.', 'Çocuklarımız para biriktiriyor.'], 0),
    meaning('Wozu brauchst du das Formular?', ['Form ne için lazım?', 'Form nerede?', 'Formu kim dolduruyor?'], 0),
    pick('Kişiler farklı (ben → sen). Hangisi doğru?', ['Ich erkläre es dir, damit du es verstehst.', 'Ich erkläre es dir, um du es verstehst.'], 0),
    situation('Komşun neden her gün Almanca öğrendiğini soruyor. Doktorla konuşabilmek istiyorsun.', ['Um mit dem Arzt zu sprechen.', 'Damit mit dem Arzt zu sprechen.', 'Um mit dem Arzt sprechen.'], 0),
    compare(['Ich stehe früh auf, um pünktlich anzukommen.', 'Ich stehe früh auf, um pünktlich zu ankommen.'], 0, { why: 'Ayrılabilen fiil: `an` + `zu` + `kommen` = `anzukommen`.' }),
    translate('Para kazanmak için çalışıyorum.', ['Ich arbeite, um Geld zu verdienen.', 'Ich arbeite, damit Geld zu verdienen.', 'Ich arbeite, um Geld verdienen.'], 0),
    match('Eşleştir.', [
      ['Warum?', 'Neden?'],
      ['Wozu?', 'Ne için?'],
      ['sparen', 'para biriktirmek'],
      ['verdienen', 'kazanmak'],
    ]),
    order('Ich lerne Deutsch, um eine Arbeit zu finden.', 'İş bulmak için Almanca öğreniyorum.'),
    err('Ich erkläre es dir, um du es verstehst.', 4, 'damit', 'Anlayasın diye sana açıklıyorum.', 'Kişi farklı (ben → sen) → `damit`.'),
    read({ title: 'Neden Almanca?', text: ['Leyla ist 52 und lernt seit einem Jahr Deutsch.', 'Sie lernt jeden Tag, um mit dem Arzt zu sprechen.', 'Sie möchte auch Briefe allein lesen.', 'Ihr Mann arbeitet viel, um Geld zu sparen.', 'Sie sparen, damit sie im Sommer in die Türkei fliegen können.'] }, [
      { q: 'Leyla neden her gün Almanca öğreniyor?', opts: ['Doktorla konuşabilmek için', 'Bir iş bulmak için', 'Bir sınav için'], a: 0 },
      { q: 'Leyla’nın kocası neden çok çalışıyor?', opts: ['Para biriktirmek için', 'Yeni bir araba için', 'Kursa gitmek için'], a: 0 },
      { q: 'Aile yazın ne yapmak istiyor?', opts: ['Türkiye’ye uçmak', 'Taşınmak', 'Kursa gitmek'], a: 0 },
    ]),
    typeIn('Boşluğa um veya damit yaz.', ['damit'], { de: 'Ich schreibe es auf, ___ du es nicht vergisst.', tr: 'Unutmayasın diye yazıyorum.' }),
  ),
  review: ex(
    tf('Ich lerne Deutsch, um Briefe zu verstehen.', true, { tr: 'Mektupları anlamak için Almanca öğreniyorum.' }),
    gap('Ich spreche langsam, ___ ihr mich versteht.', ['damit', 'um', 'zu'], 0, 'Beni anlayasınız diye yavaş konuşuyorum.'),
  ),
  test: ex(
    gap('Er spart, ___ ein Auto zu kaufen.', ['um', 'damit', 'weil'], 0, 'Araba almak için para biriktiriyor.'),
    gap('Ich rufe an, ___ du Bescheid weißt.', ['damit', 'um', 'zu'], 0, 'Haberin olsun diye arıyorum.'),
    meaning('Wozu brauchen Sie meinen Ausweis?', ['Kimliğim ne için lazım?', 'Kimliğim nerede?', 'Kimliğimi kim aldı?'], 0),
    translate('Bir hesap açmak için bankaya gidiyorum.', ['Ich gehe zur Bank, um ein Konto zu eröffnen.', 'Ich gehe zur Bank, damit ein Konto eröffnen.', 'Ich gehe zur Bank, um ein Konto eröffnen.'], 0),
    compare(['Ich komme früh, um dir zu helfen.', 'Ich komme früh, um dir helfen zu.'], 0),
    typeIn('Ayrılabilen fiili `zu` ile yaz.', ['einzukaufen'], { de: 'Ich gehe in die Stadt, um ___.', tr: 'Alışveriş yapmak için şehre gidiyorum.' }),
  ),
  summary: [
    'Aynı kişi → `um … zu` + fiil en sonda: `Ich lerne Deutsch, um Briefe zu verstehen.`',
    'Farklı kişi → `damit` + fiil en sonda: `…, damit du mich verstehst.`',
    'Ayrılabilen fiil: `einzukaufen`, `anzukommen` · `Wozu?` = Ne için? · `Warum?` = Neden?',
  ],
});

// ---------------------------------------------------------------------------
const zuInf = lesson({
  id: 'b1-zu-inf',
  title: 'zu + fiil: -meyi, -mek',
  goal: '`Es ist wichtig, pünktlich zu sein.` ve `Ich habe keine Zeit, zu kochen.` gibi kalıpları öğreneceksin.',
  intro: [
    '“Yemek yapmaya vaktim yok.” “Doktoru aramayı unuttum.” “Almanca öğrenmek zor.”',
    'Bu tür cümlelerde Almancada ikinci fiilin önüne `zu` gelir. Bu derste en sık kullanılan kalıpları öğreneceksin.',
  ],
  words: [
    verb('versuchen', 'versuchen', 'denemek, -meye çalışmak', { ok: 'ferzuuhın', forms: ['versuche', 'versuchst', 'versucht'] }),
    verb('beginnen', 'beginnen', 'başlamak', { ok: 'beginın', forms: ['beginne', 'beginnst', 'beginnt', 'begonnen'] }),
    verb('aufhoeren', 'aufhören', 'bırakmak, son vermek', { ok: 'aufhöörın', forms: ['höre auf', 'hört auf', 'aufgehört'] }),
    adj('schwer', 'schwer', 'zor; ağır', { ok: 'şveer' }),
    adj('leicht', 'leicht', 'kolay; hafif', { ok: 'layht' }),
    phrase('lust-haben', 'Lust haben', 'canı istemek', { ok: 'lust haabın' }),
  ],
  known: ['anzurufen', 'aufzustehen', 'aufzuräumen'],
  reuse: ['vergessen', 'wichtig', 'puenktlich', 'rauchen'],
  skills: [{ id: 'zu-infinitiv', title: 'zu + fiil: -meyi, -mek', type: 'grammar' }],
  explain: [
    {
      title: '`zu` + fiil',
      text: ['Bazı kalıplardan sonra ikinci fiil **en sonda** durur ve önüne `zu` gelir:'],
      examples: [
        { de: 'Ich habe keine Zeit, zu kochen.', tr: 'Yemek yapmaya vaktim yok.' },
        { de: 'Ich habe vergessen, den Arzt anzurufen.', tr: 'Doktoru aramayı unuttum.' },
        { de: 'Es ist wichtig, pünktlich zu sein.', tr: 'Dakik olmak önemli.' },
      ],
      tip: 'Türkçedeki “-meyi, -mek, -meye” ekleri gibi düşünebilirsin: `zu kochen` = pişirmeyi / pişirmeye.',
    },
    {
      title: 'Sık kullanılan kalıplar',
      table: {
        head: ['kalıp', 'Türkçe'],
        rows: [
          ['Es ist wichtig, … zu …', '… -mek önemli'],
          ['Es ist schwer, … zu …', '… -mek zor'],
          ['Ich habe keine Zeit, … zu …', '… -meye vaktim yok'],
          ['Ich habe keine Lust, … zu …', '… -mek canım istemiyor'],
          ['Ich versuche, … zu …', '… -meye çalışıyorum'],
          ['Ich habe vergessen, … zu …', '… -meyi unuttum'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Modal fiillerde `zu` yok!',
      text: ['Dikkat: `können`, `müssen`, `wollen`, `möchten` gibi modal fiillerden sonra **`zu` kullanılmaz**.'],
      pairs: [
        { tr: 'Yemek yapabilirim.', de: 'Ich kann {kochen}.' },
        { tr: 'Yemek yapmaya çalışıyorum.', de: 'Ich versuche, {zu kochen}.' },
      ],
      warn: '`Ich muss zu arbeiten.` yanlış! Doğrusu: `Ich muss arbeiten.`',
    },
    {
      title: 'Ayrılabilen fiiller',
      examples: [
        { de: 'Ich versuche, früh aufzustehen.', tr: 'Erken kalkmaya çalışıyorum.' },
        { de: 'Er hat aufgehört zu rauchen.', tr: 'Sigarayı bıraktı.' },
        { de: 'Wir beginnen, die Wohnung aufzuräumen.', tr: 'Evi toplamaya başlıyoruz.' },
      ],
      tip: 'Ayrılabilen fiilde `zu` ortaya girer: `aufstehen` → `aufzustehen`, `anrufen` → `anzurufen`.',
    },
  ],
  practice: ex(
    gap('Ich habe keine Zeit, ___ kochen.', ['zu', 'um', 'damit'], 0, 'Yemek yapmaya vaktim yok.'),
    gap('Es ist wichtig, pünktlich zu ___.', ['sein', 'bin', 'ist'], 0, 'Dakik olmak önemli.'),
    gap('Ich muss heute ___.', ['arbeiten', 'zu arbeiten', 'arbeite zu'], 0, 'Bugün çalışmam lazım.'),
    gap('Ich habe vergessen, den Arzt ___.', ['anzurufen', 'zu anrufen', 'anrufen zu'], 0, 'Doktoru aramayı unuttum.'),
    meaning('Ich habe keine Lust, einkaufen zu gehen.', ['Alışverişe gitmeye canım istemiyor.', 'Alışverişe gitmeye vaktim yok.', 'Alışverişe gitmek zorundayım.'], 0),
    meaning('Es ist schwer, eine Wohnung zu finden.', ['Ev bulmak zor.', 'Ev bulmak kolay.', 'Ev bulmayı unuttum.'], 0),
    meaning('Er hat aufgehört zu rauchen.', ['Sigarayı bıraktı.', 'Sigaraya başladı.', 'Sigara içmeye çalışıyor.'], 0),
    pick('Hangi cümlede `zu` **yanlış**?', ['Ich kann zu schwimmen.', 'Ich versuche, zu schwimmen.', 'Es ist schön, zu schwimmen.'], 0, { why: 'Modal fiillerden (`kann`) sonra `zu` gelmez: `Ich kann schwimmen.`' }),
    situation('Arkadaşın akşam sinemaya gitmek istiyor ama senin canın istemiyor.', ['Ich habe keine Lust, ins Kino zu gehen.', 'Ich habe keine Lust, ins Kino gehen.', 'Ich habe keine Lust zu ins Kino gehen.'], 0),
    compare(['Ich versuche, jeden Tag Deutsch zu lernen.', 'Ich versuche, jeden Tag Deutsch lernen.'], 0),
    translate('Almanca öğrenmek kolay değil.', ['Es ist nicht leicht, Deutsch zu lernen.', 'Es ist nicht leicht, Deutsch lernen.', 'Es ist nicht leicht, zu Deutsch lernen.'], 0),
    match('Eşleştir.', [
      ['schwer', 'zor'],
      ['leicht', 'kolay'],
      ['versuchen', 'denemek'],
      ['aufhören', 'bırakmak'],
    ]),
    order('Ich habe vergessen, die Miete zu bezahlen.', 'Kirayı ödemeyi unuttum.'),
    err('Es ist wichtig, die Frist nicht zu vergisst.', 7, 'vergessen', 'Son tarihi unutmamak önemli.', '`zu` ile fiil sözlükteki hâliyle gelir: `zu vergessen`.'),
    read({ title: 'Doktorun tavsiyesi', text: ['Herr Kaya ist 58 und hat Diabetes.', 'Der Arzt sagt: „Es ist wichtig, jeden Tag spazieren zu gehen.“', '„Versuchen Sie, keinen Zucker zu essen.“', 'Herr Kaya hat letztes Jahr aufgehört zu rauchen.', 'Aber er hat oft keine Lust, spazieren zu gehen.'] }, [
      { q: 'Doktora göre her gün ne yapmak önemli?', opts: ['Yürüyüşe çıkmak', 'Çok su içmek', 'Erken yatmak'], a: 0 },
      { q: 'Bay Kaya geçen yıl neyi bıraktı?', opts: ['Sigarayı', 'Şekeri', 'İşini'], a: 0 },
      { q: 'Bay Kaya’nın sorunu ne?', opts: ['Çoğu zaman yürüyüşe çıkmaya canı istemiyor', 'Hiç vakti yok', 'Doktoru anlamıyor'], a: 0 },
    ]),
    typeIn('Ayrılabilen fiili `zu` ile yaz.', ['aufzustehen'], { de: 'Ich versuche, früh ___.', tr: 'Erken kalkmaya çalışıyorum.' }),
  ),
  review: ex(
    tf('Ich habe keine Zeit, zu kochen.', true, { tr: 'Yemek yapmaya vaktim yok.' }),
    gap('Es ist schwer, eine Arbeit zu ___.', ['finden', 'findet', 'gefunden'], 0, 'İş bulmak zor.'),
  ),
  test: ex(
    gap('Ich habe vergessen, die Tabletten zu ___.', ['nehmen', 'nimmt', 'genommen'], 0, 'İlaçları almayı unuttum.'),
    compare(['Ich kann gut kochen.', 'Ich kann gut zu kochen.'], 0),
    meaning('Ich versuche, jeden Tag zu lernen.', ['Her gün öğrenmeye çalışıyorum.', 'Her gün öğrenmek zorundayım.', 'Her gün öğrenmeyi unutuyorum.'], 0),
    translate('Bugün temizlik yapmaya canım istemiyor.', ['Ich habe heute keine Lust, zu putzen.', 'Ich habe heute keine Zeit, zu putzen.', 'Ich will heute zu putzen.'], 0),
    pick('`anrufen` → `zu` ile nasıl olur?', ['anzurufen', 'zu anrufen', 'anrufen zu'], 0),
    typeIn('Boşluğa doğru kelimeyi yaz.', ['zu'], { de: 'Es ist wichtig, die Rechnung ___ bezahlen.', tr: 'Faturayı ödemek önemli.' }),
  ),
  summary: [
    'Kalıp + `zu` + fiil (en sonda): `Es ist wichtig, pünktlich zu sein.` · `Ich habe keine Zeit, zu kochen.`',
    '`versuchen`, `vergessen`, `beginnen`, `aufhören` + `zu` · `Ich habe keine Lust, …` = canım istemiyor',
    'Modal fiilden sonra `zu` yok: `Ich kann kochen.` · Ayrılabilen fiil: `anzurufen`, `aufzustehen`',
  ],
});

// ---------------------------------------------------------------------------
const indirekt = lesson({
  id: 'b1-indirekt',
  title: 'Dolaylı sorular: Wissen Sie, …?',
  goal: 'Kibar sorular sormayı öğreneceksin: `Wissen Sie, wo der Bahnhof ist?` ve `Ich weiß nicht, ob …`',
  intro: [
    '“İstasyon nerede?” yerine “İstasyonun nerede olduğunu biliyor musunuz?” demek daha kibardır.',
    'Bu derste soruları bir cümlenin içine koymayı öğreneceksin: `Wissen Sie, …?`, `Können Sie mir sagen, …?` ve `ob`.',
  ],
  words: [
    other('ob', 'ob', '… -ip -mediğini, acaba', { ok: 'op' }),
    phrase('wissen-sie', 'Wissen Sie, …?', 'Biliyor musunuz, …?', { ok: 'visın zii' }),
    phrase('koennen-sie-mir-sagen', 'Können Sie mir sagen, …?', 'Bana söyleyebilir misiniz, …?', { ok: 'könın zii miir zaagın' }),
    phrase('ich-weiss-nicht-ob', 'Ich weiß nicht, ob …', '… -ip -mediğini bilmiyorum', { ok: 'ih vays niht op' }),
    noun('auskunft', 'die', 'Auskunft', 'bilgi; danışma', { pl: 'Auskünfte', ok: 'auskunft' }),
    verb('abfahren', 'abfahren', '(araç) kalkmak', { ok: 'apfaarın', forms: ['fährt ab', 'fahren ab', 'abgefahren', 'abfährt'] }),
  ],
  reuse: ['entschuldigung', 'kosten'],
  skills: [{ id: 'indirekte-fragen', title: 'Dolaylı sorular: Wissen Sie, wo …? / ob', type: 'grammar' }],
  explain: [
    {
      title: 'Doğrudan soru → dolaylı soru',
      text: ['Soru kelimesi (`wo`, `wann`, `wie` …) yan cümle başlatır → **fiil en sonda**:'],
      pairs: [
        { tr: 'İstasyon nerede?', de: 'Wo {ist} der Bahnhof?' },
        { tr: 'İstasyonun nerede olduğunu biliyor musunuz?', de: 'Wissen Sie, wo der Bahnhof {ist}?' },
      ],
      tip: 'Bu soru daha kibardır. Yabancılara ve resmî yerlerde sorarken çok işine yarar.',
    },
    {
      title: 'Kibar başlangıçlar',
      examples: [
        { de: 'Wissen Sie, wann der Zug abfährt?', tr: 'Trenin ne zaman kalktığını biliyor musunuz?' },
        { de: 'Können Sie mir sagen, wie viel das kostet?', tr: 'Bunun ne kadar olduğunu söyleyebilir misiniz?' },
        { de: 'Ich möchte wissen, wo die Toilette ist.', tr: 'Tuvaletin nerede olduğunu öğrenmek istiyorum.' },
      ],
    },
    {
      title: 'Evet/hayır soruları → `ob`',
      text: ['Soru kelimesi yoksa (evet/hayır sorusu), `ob` kullanılır:'],
      pairs: [
        { tr: 'Doktor bugün burada mı?', de: '{Ist} der Arzt heute da?' },
        { tr: 'Doktorun bugün burada olup olmadığını biliyor musunuz?', de: 'Wissen Sie, {ob} der Arzt heute da {ist}?' },
      ],
      examples: [{ de: 'Ich weiß nicht, ob ich morgen kommen kann.', tr: 'Yarın gelip gelemeyeceğimi bilmiyorum.' }],
      tip: '`ob` = acaba … mı? · `wenn` = eğer … -se. Karıştırma!',
    },
    {
      title: 'Danışmada',
      examples: [
        { de: 'Entschuldigung, können Sie mir sagen, wo Gleis 5 ist?', tr: 'Affedersiniz, 5. peronun nerede olduğunu söyleyebilir misiniz?' },
        { de: 'Wissen Sie, ob der Zug Verspätung hat?', tr: 'Trenin rötarı olup olmadığını biliyor musunuz?' },
      ],
      tip: '`die Auskunft` = danışma. Garda, havaalanında ve hastanede vardır.',
    },
  ],
  practice: ex(
    compare(['Wissen Sie, wo der Bahnhof ist?', 'Wissen Sie, wo ist der Bahnhof?'], 0, { why: 'Dolaylı soruda **fiil en sonda**.' }),
    gap('Ich weiß nicht, ___ er heute kommt.', ['ob', 'wenn', 'dass'], 0, 'Bugün gelip gelmeyeceğini bilmiyorum.'),
    gap('Können Sie mir sagen, ___ der Zug abfährt?', ['wann', 'ob', 'wer'], 0, 'Trenin ne zaman kalktığını söyleyebilir misiniz?'),
    gap('Wissen Sie, ___ das kostet?', ['wie viel', 'ob viel', 'wo viel'], 0, 'Bunun ne kadar olduğunu biliyor musunuz?'),
    meaning('Ich weiß nicht, ob ich morgen kommen kann.', ['Yarın gelip gelemeyeceğimi bilmiyorum.', 'Yarın gelebilirsem gelirim.', 'Yarın gelemeyeceğimi biliyorum.'], 0),
    meaning('Wissen Sie, ob die Apotheke heute geöffnet ist?', ['Eczanenin bugün açık olup olmadığını biliyor musunuz?', 'Eczanenin nerede olduğunu biliyor musunuz?', 'Eczanenin bugün kapalı olduğunu biliyorum.'], 0),
    pick('Evet/hayır sorusunu dolaylı sorarken hangi kelime kullanılır?', ['ob', 'wenn', 'wo'], 0),
    situation('Garda bir görevliye trenin rötarı olup olmadığını kibarca soruyorsun.', ['Können Sie mir sagen, ob der Zug Verspätung hat?', 'Können Sie mir sagen, ob hat der Zug Verspätung?', 'Können Sie mir sagen, wenn der Zug Verspätung hat?'], 0),
    situation('Bir yabancıya tuvaletin nerede olduğunu kibarca soruyorsun.', ['Entschuldigung, wissen Sie, wo die Toilette ist?', 'Entschuldigung, wissen Sie, wo ist die Toilette?', 'Entschuldigung, wissen Sie, ob die Toilette?'], 0),
    translate('Doktorun ne zaman geldiğini biliyor musunuz?', ['Wissen Sie, wann der Arzt kommt?', 'Wissen Sie, wann kommt der Arzt?', 'Wissen Sie, ob der Arzt kommt?'], 0),
    match('Eşleştir.', [
      ['Wo ist …?', 'Nerede …?'],
      ['Wann …?', 'Ne zaman …?'],
      ['ob', 'acaba … mı'],
      ['Auskunft', 'danışma'],
    ]),
    order('Wissen Sie, wann der Bus kommt?', 'Otobüsün ne zaman geldiğini biliyor musunuz?'),
    err('Ich weiß nicht, wenn er heute kommt.', 3, 'ob', 'Bugün gelip gelmeyeceğini bilmiyorum.', 'Evet/hayır sorusu → `ob`.'),
    read({ title: 'Danışmada', dialog: [
      { who: 'Ayşe', de: 'Guten Tag! Können Sie mir sagen, wo die Anmeldung ist?' },
      { who: 'Frau Becker', de: 'Im Erdgeschoss, Zimmer 12.' },
      { who: 'Ayşe', de: 'Danke. Wissen Sie, ob ich einen Termin brauche?' },
      { who: 'Frau Becker', de: 'Ja, ohne Termin geht es leider nicht.' },
      { who: 'Ayşe', de: 'Und wissen Sie, wann die nächsten Termine frei sind?' },
      { who: 'Frau Becker', de: 'Das weiß ich nicht genau. Fragen Sie bitte in Zimmer 12.' },
    ] }, [
      { q: 'Anmeldung nerede?', opts: ['Zemin katta, 12 numaralı oda', 'Birinci katta', 'Söylemiyor'], a: 0 },
      { q: 'Ayşe’nin randevuya ihtiyacı var mı?', opts: ['Evet, randevusuz olmuyor', 'Hayır, gerek yok', 'Belli değil'], a: 0 },
      { q: 'Bayan Becker boş randevuların ne zaman olduğunu biliyor mu?', opts: ['Hayır, tam bilmiyor', 'Evet, yarın', 'Evet, gelecek hafta'], a: 0 },
    ]),
    typeIn('Boşluğa ob veya wenn yaz.', ['ob'], { de: 'Wissen Sie, ___ der Arzt heute da ist?', tr: 'Doktorun bugün burada olup olmadığını biliyor musunuz?' }),
  ),
  review: ex(
    tf('Wissen Sie, wo der Bahnhof ist?', true, { tr: 'İstasyonun nerede olduğunu biliyor musunuz?' }),
    gap('Ich weiß nicht, ___ das richtig ist.', ['ob', 'wo', 'wenn'], 0, 'Bunun doğru olup olmadığını bilmiyorum.'),
  ),
  test: ex(
    compare(['Können Sie mir sagen, wann die Praxis geöffnet ist?', 'Können Sie mir sagen, wann ist die Praxis geöffnet?'], 0),
    gap('Wissen Sie, ___ der Bus Verspätung hat?', ['ob', 'wenn', 'wo'], 0, 'Otobüsün rötarı olup olmadığını biliyor musunuz?'),
    meaning('Ich weiß nicht, wo mein Schlüssel ist.', ['Anahtarımın nerede olduğunu bilmiyorum.', 'Anahtarım burada mı, bilmiyorum.', 'Anahtarımın nerede olduğunu biliyorum.'], 0),
    translate('Bunun ne kadar olduğunu söyleyebilir misiniz?', ['Können Sie mir sagen, wie viel das kostet?', 'Können Sie mir sagen, wie viel kostet das?', 'Können Sie mir sagen, ob das kostet?'], 0),
    situation('Komşun yarın gelip gelmeyeceğini soruyor. Henüz bilmiyorsun.', ['Ich weiß noch nicht, ob ich komme.', 'Ich weiß noch nicht, wenn ich komme.', 'Ich weiß noch nicht, ob komme ich.'], 0),
    typeIn('Fiili doğru yere yaz.', ['abfährt'], { de: 'Wissen Sie, wann der Zug ___?', tr: 'Trenin ne zaman kalktığını biliyor musunuz?' }),
  ),
  summary: [
    'Dolaylı soru: `Wissen Sie, wo der Bahnhof ist?` → **fiil en sonda**',
    'Evet/hayır sorusu → `ob`: `Ich weiß nicht, ob er kommt.` (`ob` = acaba … mı)',
    'Kibar başlangıçlar: `Wissen Sie, …?` · `Können Sie mir sagen, …?` · `Ich möchte wissen, …` · `die Auskunft` = danışma',
  ],
});

export const B1_CH2: ChapterDef = {
  id: 'b1-2',
  title: 'Yan cümleler',
  description: 'weil, da, obwohl, als, wenn, nachdem, damit, ob … – cümleleri bağlamak.',
  topics: [
    { id: 'b1-2-1', title: 'Sebep, zıtlık ve zaman', lessons: [weilDa, obwohl, alsWenn, nachdem] },
    { id: 'b1-2-2', title: 'Amaç ve dolaylı sorular', lessons: [damit, zuInf, indirekt] },
  ],
};
