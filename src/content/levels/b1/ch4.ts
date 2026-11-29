// B1 – Bölüm 4: İlgi cümleleri (Relativsätze: der/die/das/den, Dativ, mit Präposition, wo)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, pick, read, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const relativ = lesson({
  id: 'b1-relativ',
  title: 'İlgi cümleleri: der, die, das',
  goal: 'Bir kişiyi veya şeyi açıklayan cümleler kurmayı öğreneceksin: `Das ist die Frau, die neben uns wohnt.` = Bu, yanımızda oturan kadın.',
  intro: [
    '“Yanımızda oturan kadın”, “Dün aldığım elbise” – Türkçede bunu “-an, -dığı” ekleriyle söyleriz.',
    'Almancada bunun için **ilgi cümlesi (Relativsatz)** kullanılır: isimden sonra virgül, sonra `der`, `die` ya da `das` gelir ve **fiil en sonda** durur.',
  ],
  words: [
    noun('mensch', 'der', 'Mensch', 'insan', { pl: 'Menschen', ok: 'menş' }),
    adj('freundlich', 'freundlich', 'güler yüzlü, nazik', { ok: 'froyntlih' }),
    noun('geschaeft', 'das', 'Geschäft', 'dükkân, mağaza', { pl: 'Geschäfte', ok: 'geşeft', em: '🏪' }),
    verb('kennen', 'kennen', 'tanımak', { ok: 'kenın', forms: ['kenne', 'kennst', 'kennt', 'gekannt'] }),
    verb('empfehlen', 'empfehlen', 'tavsiye etmek', { ok: 'empfeelın', forms: ['empfehle', 'empfiehlst', 'empfiehlt', 'empfohlen'] }),
  ],
  reuse: ['nachbar', 'kleid', 'hausmeister', 'ecke'],
  skills: [{ id: 'relativ-nom-akk', title: 'İlgi cümleleri: der, die, das, den', type: 'grammar' }],
  explain: [
    {
      title: 'İlgi cümlesi nedir?',
      text: [
        'İlgi cümlesi bir ismi **açıklar**: Hangi kadın? → Yanımızda oturan kadın.',
        'Almancada ilgi cümlesi ismin **arkasından** gelir. Virgülle başlar, `der` / `die` / `das` ile devam eder ve **fiil en sonda** durur.',
      ],
      pairs: [
        { tr: 'Kadın yanımızda oturuyor.', de: 'Die Frau {wohnt} neben uns.' },
        { tr: 'Bu, yanımızda oturan kadın.', de: 'Das ist die Frau, {die} neben uns {wohnt}.' },
      ],
      tip: 'Türkçede açıklama ismin **önünde** durur (yanımızda oturan **kadın**). Almancada **arkasında** durur (die **Frau**, die neben uns wohnt).',
    },
    {
      title: '`der`, `die`, `das`: ismin artikeli',
      text: ['İlgi kelimesi, açıkladığı ismin artikelini alır:'],
      table: {
        head: ['isim', 'ilgi cümlesi'],
        rows: [
          ['der Mann,', 'der im Garten arbeitet'],
          ['die Frau,', 'die neben uns wohnt'],
          ['das Kind,', 'das im Park spielt'],
          ['die Kinder,', 'die im Park spielen'],
        ],
        deCols: [0, 1],
      },
      tip: 'Çoğulda her zaman `die`: `die Kinder, die …`',
    },
    {
      title: 'Kimi? Neyi? → `den`',
      text: ['İlgi kelimesi cümlede **nesne** ise (kimi? neyi?), eril isimlerde `der` → `den` olur. Dişil, nötr ve çoğulda değişmez:'],
      examples: [
        { de: 'Der Mann, den ich gestern gesehen habe, ist mein Nachbar.', tr: 'Dün gördüğüm adam komşum.' },
        { de: 'Das Kleid, das ich gekauft habe, ist blau.', tr: 'Aldığım elbise mavi.' },
        { de: 'Die Frau, die ich kenne, arbeitet hier.', tr: 'Tanıdığım kadın burada çalışıyor.' },
      ],
      tip: 'Kim yapıyor? → `der`. Kimi? → `den`. Tıpkı `der Mann` → `den Mann` gibi.',
    },
    {
      title: 'Cümlenin ortasında',
      text: ['İlgi cümlesi ana cümlenin ortasında da olabilir. O zaman iki virgül olur:'],
      table: {
        layout: 'slots',
        hl: [1],
        head: ['isim', 'ilgi cümlesi', 'ana cümlenin devamı'],
        rows: [
          ['Der Arzt,', 'den du mir empfohlen hast,', 'ist sehr nett.'],
          ['Das Geschäft,', 'das neben der Post ist,', 'ist heute geschlossen.'],
        ],
        deCols: [0, 1, 2],
      },
    },
  ],
  practice: ex(
    gap('Das ist die Frau, ___ neben uns wohnt.', ['die', 'der', 'das'], 0, 'Bu, yanımızda oturan kadın.'),
    gap('Das ist der Mann, ___ im Garten arbeitet.', ['der', 'die', 'den'], 0, 'Bu, bahçede çalışan adam.'),
    gap('Das Kind, ___ im Park spielt, ist mein Enkel.', ['das', 'der', 'die'], 0, 'Parkta oynayan çocuk benim torunum.'),
    gap('Der Mann, ___ ich gestern gesehen habe, ist mein Nachbar.', ['den', 'der', 'dem'], 0, 'Dün gördüğüm adam komşum.'),
    gap('Die Kinder, die im Garten ___, sind laut.', ['spielen', 'spielt', 'spiele'], 0, 'Bahçede oynayan çocuklar gürültülü.'),
    meaning('Das Kleid, das ich gekauft habe, ist blau.', ['Aldığım elbise mavi.', 'Mavi bir elbise aldım.', 'Elbiseyi mavi olduğu için aldım.'], 0),
    meaning('Der Arzt, den du mir empfohlen hast, ist sehr nett.', ['Bana tavsiye ettiğin doktor çok iyi.', 'Doktor bana seni tavsiye etti.', 'Doktor çok iyi, ona git.'], 0),
    pick('`Das ist das Geschäft, ___ neben der Post ist.` Boşluğa ne gelir?', ['das', 'der', 'die'], 0, { why: '`das Geschäft` → `das`.' }),
    compare(['Das ist der Mann, der hier wohnt.', 'Das ist der Mann, der wohnt hier.'], 0, { why: 'İlgi cümlesinde **fiil en sonda**.' }),
    translate('Bu, tanıdığım bir kadın.', ['Das ist eine Frau, die ich kenne.', 'Das ist eine Frau, die ich kennt.', 'Das ist eine Frau, der ich kenne.'], 0),
    match('Eşleştir: isim – ilgi cümlesi', [
      ['der Mann,', { de: 'der hier wohnt' }],
      ['die Frau,', { de: 'die hier wohnt' }],
      ['das Kind,', { de: 'das hier wohnt' }],
      ['die Kinder,', { de: 'die hier wohnen' }],
    ]),
    order('Das ist die Frau, die neben uns wohnt.', 'Bu, yanımızda oturan kadın.'),
    err('Der Mann, der ich kenne, ist Arzt.', 2, 'den', 'Tanıdığım adam doktor.', 'Kimi tanıyorum? → `den`.'),
    read({ title: 'Yeni ev', text: ['Wir wohnen jetzt in einer Wohnung, die sehr hell ist.', 'Die Nachbarin, die neben uns wohnt, ist sehr freundlich.', 'Sie hat zwei Kinder, die oft im Garten spielen.', 'Der Hausmeister, den wir gestern gesehen haben, heißt Herr Fischer.', 'Und im Geschäft, das an der Ecke ist, gibt es alles.'] }, [
      { q: 'Yeni daire nasıl?', opts: ['Çok aydınlık', 'Çok küçük', 'Çok pahalı'], a: 0 },
      { q: 'Yan dairede oturan komşu nasıl biri?', opts: ['Çok güler yüzlü', 'Çok sessiz', 'Çok yaşlı'], a: 0 },
      { q: 'Kapıcının adı ne?', opts: ['Bay Fischer', 'Bay Becker', 'Metinde yok'], a: 0 },
    ]),
    typeIn('Boşluğa der, die, das veya den yaz.', ['den'], { de: 'Der Kuchen, ___ du gebacken hast, schmeckt gut.', tr: 'Yaptığın kekin tadı güzel.' }),
  ),
  review: ex(
    tf('Das ist die Frau, die neben uns wohnt.', true, { tr: 'Bu, yanımızda oturan kadın.' }),
    gap('Das Geschäft, ___ an der Ecke ist, ist neu.', ['das', 'der', 'die'], 0, 'Köşedeki dükkân yeni.'),
  ),
  test: ex(
    gap('Der Bus, ___ zum Bahnhof fährt, kommt um acht Uhr.', ['der', 'den', 'das'], 0, 'İstasyona giden otobüs saat sekizde geliyor.'),
    gap('Die Tabletten, ___ ich nehme, helfen gut.', ['die', 'der', 'das'], 0, 'Aldığım ilaçlar çok iyi geliyor.'),
    meaning('Ich kenne einen Arzt, der Türkisch spricht.', ['Türkçe konuşan bir doktor tanıyorum.', 'Doktor Türkçe konuşmuyor.', 'Bir doktor bana Türkçe öğretiyor.'], 0),
    compare(['Die Frau, die ich kenne, ist nett.', 'Die Frau, die ich kenne, nett ist.'], 0),
    translate('Bahçede çalışan adam benim kocam.', ['Der Mann, der im Garten arbeitet, ist mein Mann.', 'Der Mann, den im Garten arbeitet, ist mein Mann.', 'Der Mann, der arbeitet im Garten, ist mein Mann.'], 0),
    typeIn('Boşluğa der, die, das veya den yaz.', ['die'], { de: 'Die Wohnung, ___ wir gefunden haben, ist schön.', tr: 'Bulduğumuz ev güzel.' }),
  ),
  summary: [
    'İlgi cümlesi ismi açıklar: `die Frau, die neben uns wohnt` → **fiil en sonda**',
    '`der` / `die` / `das` ismin artikeline göre · çoğul: `die` · nesne (kimi? neyi?) eril: `den`',
    'Türkçede açıklama önde (yanımızda oturan kadın), Almancada arkada (`die Frau, die …`) · `kennen` = tanımak',
  ],
});

// ---------------------------------------------------------------------------
const relativPraep = lesson({
  id: 'b1-relativ-praep',
  title: 'mit dem, in der: edatlı ilgi cümleleri',
  goal: '`Das ist die Stadt, in der ich wohne.` ve `der Mann, mit dem ich spreche` gibi cümleleri öğreneceksin.',
  intro: [
    '“Oturduğum şehir”, “Konuştuğum adam”, “Yardım ettiğim komşu” – bu cümlelerde bir **edat** ya da **Dativ** vardır.',
    'Bu derste ilgi cümlesinde `dem` ve `der` (Dativ) ile edatları öğreneceksin. Bir de kolay bir yol: `wo`.',
  ],
  words: [
    noun('dorf', 'das', 'Dorf', 'köy', { pl: 'Dörfer', ok: 'dorf', em: '🏡' }),
    noun('ort', 'der', 'Ort', 'yer', { pl: 'Orte', ok: 'ort' }),
    noun('gegend', 'die', 'Gegend', 'bölge, çevre', { pl: 'Gegenden', ok: 'geegınt' }),
    noun('heimat', 'die', 'Heimat', 'memleket, vatan', { pl: '-', ok: 'haymaat' }),
    verb('vertrauen', 'vertrauen', 'güvenmek', { ok: 'fertrauın', forms: ['vertraue', 'vertraust', 'vertraut'] }),
    other('wo-relativ', 'wo', '… -dığı yer (ilgi cümlesinde)', { ok: 'voo' }),
  ],
  known: ['denen', 'gelebt'],
  reuse: ['stadt', 'firma', 'helfen', 'vermissen'],
  skills: [{ id: 'relativ-dat-praep', title: 'İlgi cümleleri: Dativ, edat ve wo', type: 'grammar' }],
  explain: [
    {
      title: 'Kime? Kiminle? → `dem`, `der`',
      text: ['İlgi kelimesi cümlede **Dativ** ise (kime? kiminle?): eril ve nötr → `dem`, dişil → `der`, çoğul → `denen`.'],
      table: {
        head: ['', 'kim?', 'kimi?', 'kime?'],
        rows: [
          ['eril', 'der', 'den', 'dem'],
          ['dişil', 'die', 'die', 'der'],
          ['nötr', 'das', 'das', 'dem'],
          ['çoğul', 'die', 'die', 'denen'],
        ],
        deCols: [1, 2, 3],
      },
      tip: 'Bunlar neredeyse artikellerle aynı! Tek fark: çoğulda Dativ `denen`.',
    },
    {
      title: 'Dativ örnekleri',
      examples: [
        { de: 'Das ist der Nachbar, dem ich oft helfe.', tr: 'Bu, sık sık yardım ettiğim komşu.' },
        { de: 'Die Kollegin, der ich vertraue, heißt Anna.', tr: 'Güvendiğim iş arkadaşımın adı Anna.' },
      ],
      tip: '`helfen` ve `vertrauen` Dativ ister: `Ich helfe dem Nachbarn.` → `der Nachbar, dem ich helfe`',
    },
    {
      title: 'Edat + ilgi kelimesi',
      text: ['Edat (`mit`, `in`, `bei`, `zu` …) ilgi kelimesinin **önüne** gelir:'],
      examples: [
        { de: 'Das ist der Mann, mit dem ich gesprochen habe.', tr: 'Bu, konuştuğum adam.' },
        { de: 'Das ist die Stadt, in der ich wohne.', tr: 'Bu, oturduğum şehir.' },
        { de: 'Das ist die Firma, bei der ich arbeite.', tr: 'Bu, çalıştığım firma.' },
        { de: 'Das ist das Dorf, in dem ich geboren bin.', tr: 'Bu, doğduğum köy.' },
      ],
      tip: 'Türkçede edat sonda (adam**la** konuştum), Almancada başta: `mit dem`.',
    },
    {
      title: 'Kolay yol: `wo`',
      text: ['Bir **yer** söz konusuysa `in dem` / `in der` yerine çoğu zaman `wo` kullanılır:'],
      pairs: [
        { tr: 'Bu, oturduğum şehir.', de: 'Das ist die Stadt, {in der} ich wohne.' },
        { tr: 'Bu, oturduğum şehir. (aynı anlam)', de: 'Das ist die Stadt, {wo} ich wohne.' },
      ],
      tip: '`wo` sadece yerler için kullanılır: şehir, köy, ev, bölge …',
    },
    {
      title: 'Memleket',
      examples: [
        { de: 'Ich vermisse das Dorf, in dem ich als Kind gelebt habe.', tr: 'Çocukken yaşadığım köyü özlüyorum.' },
        { de: 'Die Gegend, wo wir jetzt wohnen, ist ruhig.', tr: 'Şimdi oturduğumuz bölge sakin.' },
        { de: 'Meine Heimat ist der Ort, wo meine Familie ist.', tr: 'Memleketim, ailemin olduğu yerdir.' },
      ],
    },
  ],
  practice: ex(
    gap('Das ist die Stadt, in ___ ich wohne.', ['der', 'die', 'dem'], 0, 'Bu, oturduğum şehir.'),
    gap('Das ist der Mann, mit ___ ich gesprochen habe.', ['dem', 'den', 'der'], 0, 'Bu, konuştuğum adam.'),
    gap('Das ist das Dorf, in ___ ich geboren bin.', ['dem', 'der', 'das'], 0, 'Bu, doğduğum köy.'),
    gap('Die Kollegin, ___ ich vertraue, heißt Anna.', ['der', 'die', 'dem'], 0, 'Güvendiğim iş arkadaşımın adı Anna.'),
    gap('Das ist die Firma, ___ der ich arbeite.', ['bei', 'auf', 'für'], 0, 'Bu, çalıştığım firma.'),
    meaning('Das ist der Nachbar, dem ich oft helfe.', ['Bu, sık sık yardım ettiğim komşu.', 'Bu, bana sık sık yardım eden komşu.', 'Bu komşuya hiç yardım etmiyorum.'], 0),
    meaning('Die Gegend, wo wir wohnen, ist ruhig.', ['Oturduğumuz bölge sakin.', 'Sakin bir bölgede oturmak istiyoruz.', 'Bölge sakin değil.'], 0),
    pick('`die Stadt, in der ich wohne` yerine kısaca ne denebilir?', ['die Stadt, wo ich wohne', 'die Stadt, wer ich wohne', 'die Stadt, wann ich wohne'], 0),
    compare(['Das ist die Frau, mit der ich arbeite.', 'Das ist die Frau, der ich mit arbeite.'], 0, { why: 'Edat ilgi kelimesinin **önüne** gelir: `mit der`.' }),
    translate('Bu, oturduğum ev.', ['Das ist das Haus, in dem ich wohne.', 'Das ist das Haus, in das ich wohne.', 'Das ist das Haus, dem ich wohne.'], 0),
    match('Eşleştir.', [
      ['Dorf', 'köy'],
      ['Heimat', 'memleket'],
      ['Gegend', 'bölge'],
      ['vertrauen', 'güvenmek'],
    ]),
    order('Das ist die Firma, bei der ich arbeite.', 'Bu, çalıştığım firma.'),
    err('Das ist der Mann, mit den ich gesprochen habe.', 5, 'dem', 'Bu, konuştuğum adam.', '`mit` + Dativ → `mit dem`.'),
    read({ title: 'Memleketim', text: ['Ich heiße Mehmet und lebe seit 30 Jahren in Dortmund.', 'Die Firma, bei der ich arbeite, ist in der Nähe.', 'Mein Kollege, mit dem ich jeden Tag zur Arbeit fahre, kommt auch aus der Türkei.', 'Aber ich vermisse oft das Dorf, in dem ich geboren bin.', 'Meine Schwester, der ich jeden Sonntag schreibe, wohnt noch im Dorf.'] }, [
      { q: 'Mehmet kaç yıldır Dortmund’da yaşıyor?', opts: ['30 yıldır', '20 yıldır', '3 yıldır'], a: 0 },
      { q: 'Mehmet her gün kiminle işe gidiyor?', opts: ['İş arkadaşıyla', 'Kız kardeşiyle', 'Karısıyla'], a: 0 },
      { q: 'Mehmet’in kız kardeşi nerede oturuyor?', opts: ['Köyde', 'Dortmund’da', 'İstanbul’da'], a: 0 },
    ]),
    typeIn('Boşluğa dem veya der yaz.', ['der'], { de: 'Das ist die Stadt, in ___ ich wohne.', tr: 'Bu, oturduğum şehir.' }),
  ),
  review: ex(
    tf('Das ist der Mann, mit dem ich gesprochen habe.', true, { tr: 'Bu, konuştuğum adam.' }),
    gap('Das ist die Wohnung, ___ wir wohnen.', ['wo', 'wer', 'was'], 0, 'Bu, oturduğumuz ev.'),
  ),
  test: ex(
    gap('Der Arzt, zu ___ ich gehe, ist sehr gut.', ['dem', 'den', 'der'], 0, 'Gittiğim doktor çok iyi.'),
    gap('Die Nachbarin, ___ ich helfe, ist 80.', ['der', 'die', 'dem'], 0, 'Yardım ettiğim komşu 80 yaşında.'),
    meaning('Das ist die Firma, bei der ich arbeite.', ['Bu, çalıştığım firma.', 'Bu firma beni işe aldı.', 'Bu firmada çalışmak istiyorum.'], 0),
    compare(['Das ist das Dorf, in dem ich geboren bin.', 'Das ist das Dorf, in das ich geboren bin.'], 0),
    translate('Bu, birlikte çalıştığım kadın.', ['Das ist die Frau, mit der ich arbeite.', 'Das ist die Frau, mit die ich arbeite.', 'Das ist die Frau, der mit ich arbeite.'], 0),
    typeIn('Boşluğa ilgi kelimesini yaz.', ['dem'], { de: 'Das ist der Mann, mit ___ ich spreche.', tr: 'Bu, konuştuğum adam.' }),
  ),
  summary: [
    'Dativ: eril / nötr `dem`, dişil `der`, çoğul `denen`: `der Nachbar, dem ich helfe`',
    'Edat başta: `die Stadt, in der ich wohne` · `der Mann, mit dem ich spreche` · `die Firma, bei der ich arbeite`',
    'Yerler için kısaca `wo`: `die Stadt, wo ich wohne` · `das Dorf`, `die Heimat`, `die Gegend`',
  ],
});

export const B1_CH4: ChapterDef = {
  id: 'b1-4',
  title: 'İlgi cümleleri',
  description: 'der Mann, der … – kişileri ve şeyleri açıklayan cümleler.',
  topics: [{ id: 'b1-4-1', title: 'Relativsätze', lessons: [relativ, relativPraep] }],
};
