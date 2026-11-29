// B1 – Bölüm 1: Geçmiş ve gelecek (Präteritum, Modalverben im Präteritum, Perfekt/Präteritum, Futur mit werden)
import type { ChapterDef } from '../../types';
import { adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const praeteritum = lesson({
  id: 'b1-praeteritum',
  title: 'Präteritum: machte, wohnte',
  goal: 'Hikâyelerde ve yazılarda kullanılan geçmiş zamanı tanıyacaksın: `Damals wohnte ich in Ankara.`',
  intro: [
    'Geçmişi anlatmayı biliyorsun: `Ich habe gearbeitet.` Bu, **konuşurken** kullanılan geçmiş zamandır (Perfekt).',
    'Kitaplarda, gazetelerde ve mektuplarda başka bir geçmiş zaman daha çok kullanılır: **Präteritum**. Bu derste onu tanıyacaksın.',
  ],
  words: [
    other('machte', 'machte', 'yaptı (machen)', { ok: 'mahte' }),
    other('wohnte', 'wohnte', 'oturdu, yaşadı (wohnen)', { ok: 'voonte' }),
    other('arbeitete', 'arbeitete', 'çalıştı (arbeiten)', { ok: 'arbaytıte' }),
    other('sagte', 'sagte', 'dedi (sagen)', { ok: 'zaakte' }),
    adv('damals', 'damals', 'o zamanlar', { ok: 'daamals' }),
    verb('erzaehlen', 'erzählen', 'anlatmak', { ok: 'ertseelın', forms: ['erzähle', 'erzählst', 'erzählt', 'erzählte', 'erzählten'] }),
    noun('geschichte', 'die', 'Geschichte', 'hikâye', { pl: 'Geschichten', ok: 'geşihte', em: '📖' }),
  ],
  known: [
    'machtest', 'machten', 'machtet', 'wohntest', 'wohnten', 'wohntet', 'arbeitetest', 'arbeiteten', 'sagten',
    'kaufte', 'kauften', 'lernte', 'lernten', 'kochte', 'kochten', 'spielte', 'spielten', 'fragte', 'fragten',
    'hörte', 'hörten', 'wartete', 'warteten', 'lebte', 'lebten', 'besuchte', 'besuchten',
  ],
  reuse: ['war', 'hatte', 'wohnen', 'arbeiten', 'machen', 'sagen'],
  skills: [{ id: 'praeteritum-schwach', title: 'Präteritum: düzenli fiiller (-te)', type: 'grammar' }],
  explain: [
    {
      title: 'İki geçmiş zaman',
      text: [
        'Almancada iki geçmiş zaman vardır. **Anlamları aynıdır**: ikisi de Türkçedeki “-dı / -di” gibidir.',
        'Konuşurken: **Perfekt** → `Ich habe gearbeitet.` Yazıda ve hikâyede: **Präteritum** → `Ich arbeitete.`',
      ],
      pairs: [
        { tr: 'Dün çalıştım. (konuşma)', de: 'Gestern {habe} ich {gearbeitet}.' },
        { tr: 'Dün çalıştım. (yazı)', de: 'Gestern {arbeitete} ich.' },
      ],
      tip: '`war` ve `hatte` kelimelerini zaten biliyorsun – onlar da Präteritum!',
    },
    {
      title: 'Kural: kök + -te',
      text: ['Düzenli fiillerde kelimenin köküne **-te** eklenir: mach-en → **mach-te**. Fiil tek parçadır ve 2. yerde durur.'],
      table: {
        head: ['şimdi', 'Präteritum'],
        rows: [
          ['ich mache', 'ich machte'],
          ['ich wohne', 'ich wohnte'],
          ['ich kaufe', 'ich kaufte'],
          ['ich sage', 'ich sagte'],
          ['ich arbeite', 'ich arbeitete'],
        ],
        deCols: [0, 1],
      },
      tip: 'Kök **t** ile bitiyorsa araya **e** girer: arbeit-**e**-te, wart-**e**-te.',
    },
    {
      title: 'Kişilere göre',
      table: {
        head: ['kişi', 'machen', 'wohnen'],
        rows: [
          ['ich', 'machte', 'wohnte'],
          ['du', 'machtest', 'wohntest'],
          ['er / sie / es', 'machte', 'wohnte'],
          ['wir', 'machten', 'wohnten'],
          ['ihr', 'machtet', 'wohntet'],
          ['sie / Sie', 'machten', 'wohnten'],
        ],
        deCols: [0, 1, 2],
      },
      tip: '`ich` ve `er / sie` aynıdır: `ich machte`, `er machte` – tıpkı `ich war`, `er war` gibi.',
    },
    {
      title: 'Bir hikâye',
      text: ['Bu zamanı özellikle **okurken tanıman** yeterli. Konuşurken Perfekt kullanabilirsin.'],
      examples: [
        { de: 'Damals wohnte ich in Ankara.', tr: 'O zamanlar Ankara’da oturuyordum.' },
        { de: 'Mein Vater arbeitete viel.', tr: 'Babam çok çalışırdı.' },
        { de: 'Meine Mutter kochte jeden Tag.', tr: 'Annem her gün yemek yapardı.' },
        { de: 'Meine Oma erzählte oft Geschichten.', tr: 'Büyükannem sık sık hikâyeler anlatırdı.' },
      ],
      tip: 'Präteritum’u Türkçeye “-dı” ya da “-ırdı / -yordu” diye çevirebilirsin: `wohnte` = oturdu / oturuyordu.',
    },
  ],
  practice: ex(
    gap('Damals ___ ich in Ankara.', ['wohnte', 'wohnt', 'wohnen'], 0, 'O zamanlar Ankara’da oturuyordum.'),
    gap('Mein Vater ___ viel.', ['arbeitete', 'arbeiten', 'arbeitest'], 0, 'Babam çok çalışırdı.'),
    gap('Was ___ du damals?', ['machtest', 'machte', 'machten'], 0, 'O zamanlar ne yapıyordun?'),
    gap('Wir ___ jeden Tag Deutsch.', ['lernten', 'lernte', 'lernst'], 0, 'Her gün Almanca öğreniyorduk.'),
    meaning('Meine Oma erzählte oft Geschichten.', ['Büyükannem sık sık hikâyeler anlatırdı.', 'Büyükannem sık sık hikâye okur.', 'Büyükannem hiç hikâye anlatmazdı.'], 0),
    meaning('Damals wohnten wir in Izmir.', ['O zamanlar İzmir’de oturuyorduk.', 'Şimdi İzmir’de oturuyoruz.', 'İzmir’de oturmak istiyoruz.'], 0),
    pick('`kaufen` fiilinin Präteritum hâli (ich) hangisi?', ['kaufte', 'gekauft', 'kauft'], 0),
    pick('`warten` fiilinin Präteritum hâli (ich) hangisi?', ['wartete', 'warte', 'wartet'], 0),
    pick('Hangi cümle Präteritum?', ['Ich kochte Reis.', 'Ich koche Reis.', 'Ich habe Reis gekocht.'], 0, { why: '`kochte` tek kelime = Präteritum. `habe … gekocht` = Perfekt.' }),
    compare(['Gestern arbeitete ich.', 'Gestern arbeiten ich.'], 0, { why: '`ich` ile: `ich arbeitete`.' }),
    translate('O zamanlar Bursa’da çalışıyordum.', ['Damals arbeitete ich in Bursa.', 'Damals arbeite ich in Bursa.', 'Damals arbeiten ich in Bursa.'], 0),
    match('Eşleştir: şimdi – geçmiş', [
      ['ich mache', { de: 'ich machte' }],
      ['ich wohne', { de: 'ich wohnte' }],
      ['ich sage', { de: 'ich sagte' }],
      ['ich bin', { de: 'ich war' }],
    ]),
    order('Damals wohnte meine Familie in Antalya.', 'O zamanlar ailem Antalya’da oturuyordu.'),
    err('Wir machte am Sonntag einen Ausflug.', 1, 'machten', 'Pazar günü bir gezi yaptık.', '`wir` ile: `wir machten`.'),
    read({ title: 'Eskiden', text: ['Früher wohnte Hatice in Ankara.', 'Sie arbeitete in einer Bäckerei.', 'Ihr Mann arbeitete bei der Post.', 'Am Abend kochte Hatice und die Kinder spielten im Park.', 'Am Wochenende besuchten sie oft die Oma.'] }, [
      { q: 'Hatice eskiden nerede çalışıyordu?', opts: ['Bir fırında', 'Postanede', 'Bir okulda'], a: 0 },
      { q: 'Çocuklar akşamları ne yapıyordu?', opts: ['Parkta oynuyorlardı', 'Yemek yapıyorlardı', 'Ders çalışıyorlardı'], a: 0 },
      { q: 'Hafta sonu kimi ziyaret ediyorlardı?', opts: ['Büyükanneyi', 'Doktoru', 'Komşuyu'], a: 0 },
    ]),
    typeIn('`machen` fiilinin Präteritum hâlini yaz.', ['machte'], { de: 'Was ___ er damals?', tr: 'O zamanlar o ne yapıyordu?' }),
  ),
  review: ex(
    tf('Damals wohnte ich in Köln.', true, { tr: 'O zamanlar Köln’de oturuyordum.' }),
    gap('Meine Mutter ___ jeden Tag.', ['kochte', 'kochten', 'kochst'], 0, 'Annem her gün yemek yapardı.'),
  ),
  test: ex(
    gap('Ihr ___ in Hamburg.', ['wohntet', 'wohnte', 'wohnten'], 0, 'Siz Hamburg’da oturuyordunuz.'),
    translate('Babam çok çalışırdı.', ['Mein Vater arbeitete viel.', 'Mein Vater arbeitet viel.', 'Mein Vater arbeiten viel.'], 0),
    meaning('Sie sagte: „Danke.“', ['O “Teşekkürler.” dedi.', 'O “Teşekkürler.” diyor.', 'O “Teşekkürler.” demedi.'], 0),
    pick('`lernen` fiilinin Präteritum hâli (wir) hangisi?', ['lernten', 'lernte', 'gelernt'], 0),
    compare(['Damals spielten die Kinder im Garten.', 'Damals spielte die Kinder im Garten.'], 0),
    typeIn('`wohnen` fiilinin Präteritum hâlini yaz (ich).', ['wohnte'], { de: 'Damals ___ ich in Bursa.', tr: 'O zamanlar Bursa’da oturuyordum.' }),
  ),
  summary: [
    'Präteritum = **yazı ve hikâye** dilindeki geçmiş zaman. Anlamı Perfekt ile aynı.',
    'Düzenli fiiller: kök + **-te**: `machen` → `machte`, `wohnen` → `wohnte`, `arbeiten` → `arbeitete`',
    '`ich machte`, `du machtest`, `er machte`, `wir machten`, `ihr machtet`, `sie machten` · `damals` = o zamanlar',
  ],
});

// ---------------------------------------------------------------------------
const praetStark = lesson({
  id: 'b1-praet-stark',
  title: 'Düzensiz fiiller: ging, kam, gab',
  goal: 'En sık kullanılan düzensiz fiillerin Präteritum hâllerini tanıyacaksın: `ging`, `kam`, `gab`.',
  intro: [
    'Bazı fiiller **-te** almaz; kelimenin içindeki harf değişir: `gehen` → `ging`, `kommen` → `kam`.',
    'Bu kelimeleri özellikle okurken çok göreceksin. Bu derste en önemlilerini öğreneceksin.',
  ],
  words: [
    other('ging', 'ging', 'gitti (gehen)', { ok: 'ging' }),
    other('kam', 'kam', 'geldi (kommen)', { ok: 'kaam' }),
    other('sah', 'sah', 'gördü (sehen)', { ok: 'zaa' }),
    other('gab', 'gab', 'verdi (geben)', { ok: 'gaap' }),
    phrase('es-gab', 'es gab', 'vardı', { ok: 'es gaap' }),
    other('fuhr', 'fuhr', '(araçla) gitti (fahren)', { ok: 'fuur' }),
    other('nahm', 'nahm', 'aldı, bindi (nehmen)', { ok: 'naam' }),
    adv('ploetzlich', 'plötzlich', 'aniden', { ok: 'plötslih' }),
  ],
  known: [
    'gingst', 'gingen', 'gingt', 'kamst', 'kamen', 'kamt', 'sahst', 'sahen', 'gaben', 'fuhrst', 'fuhren',
    'nahmst', 'nahmen', 'fand', 'fanden', 'aß', 'aßen', 'trank', 'tranken', 'schrieb', 'schrieben', 'las', 'lasen',
    'sprach', 'sprachen', 'blieb', 'blieben', 'schlief', 'schliefen',
  ],
  reuse: ['gehen', 'kommen', 'sehen', 'geben', 'fahren', 'nehmen', 'es-gibt'],
  skills: [{ id: 'praeteritum-stark', title: 'Präteritum: düzensiz fiiller', type: 'grammar' }],
  explain: [
    {
      title: 'Düzensiz fiiller',
      text: [
        'Bazı fiiller Präteritum’da **-te** almaz. Kelimenin içi değişir.',
        'Bunları ezberlemek gerekir – ama korkma: en sık kullanılanlar çok azdır.',
      ],
      table: {
        head: ['fiil', 'Präteritum', 'Türkçe'],
        rows: [
          ['gehen', 'ging', 'gitti'],
          ['kommen', 'kam', 'geldi'],
          ['sehen', 'sah', 'gördü'],
          ['geben', 'gab', 'verdi'],
          ['fahren', 'fuhr', '(araçla) gitti'],
          ['nehmen', 'nahm', 'aldı'],
          ['finden', 'fand', 'buldu'],
        ],
        deCols: [0, 1],
      },
    },
    {
      title: 'Kişilere göre',
      table: {
        head: ['kişi', 'gehen', 'kommen'],
        rows: [
          ['ich', 'ging', 'kam'],
          ['du', 'gingst', 'kamst'],
          ['er / sie / es', 'ging', 'kam'],
          ['wir', 'gingen', 'kamen'],
          ['ihr', 'gingt', 'kamt'],
          ['sie / Sie', 'gingen', 'kamen'],
        ],
        deCols: [0, 1, 2],
      },
      tip: '`ich` ve `er / sie` yine aynıdır ve **sonlarında ek yoktur**: `ich ging`, `er ging`.',
    },
    {
      title: 'Yemek, içmek, yazmak, okumak',
      text: ['Bunları da okurken sık göreceksin:'],
      table: {
        head: ['fiil', 'Präteritum'],
        rows: [
          ['essen', 'aß'],
          ['trinken', 'trank'],
          ['schreiben', 'schrieb'],
          ['lesen', 'las'],
          ['sprechen', 'sprach'],
          ['bleiben', 'blieb'],
          ['schlafen', 'schlief'],
        ],
        deCols: [0, 1],
      },
      tip: '`aß` kelimesindeki **ß** harfi uzun bir “s” sesidir: “aas”.',
    },
    {
      title: '`es gab` = vardı',
      pairs: [
        { tr: 'Burada bir park var.', de: 'Hier {gibt es} einen Park.' },
        { tr: 'Burada bir park vardı.', de: 'Hier {gab es} einen Park.' },
      ],
      examples: [
        { de: 'Früher gab es hier einen Markt.', tr: 'Eskiden burada bir pazar vardı.' },
        { de: 'Gestern gab es Fisch.', tr: 'Dün (yemekte) balık vardı.' },
      ],
    },
    {
      title: 'Kısa bir hikâye',
      examples: [
        { de: 'Am Morgen ging ich zum Arzt.', tr: 'Sabah doktora gittim.' },
        { de: 'Ich nahm den Bus.', tr: 'Otobüse bindim.' },
        { de: 'Plötzlich kam meine Nachbarin.', tr: 'Aniden komşum geldi.' },
        { de: 'Wir fuhren zusammen nach Hause.', tr: 'Birlikte eve gittik.' },
      ],
      tip: '`plötzlich` = aniden. Hikâyelerde çok sık geçer.',
    },
  ],
  practice: ex(
    gap('Gestern ___ ich zum Arzt.', ['ging', 'gingen', 'gingst'], 0, 'Dün doktora gittim.'),
    gap('Plötzlich ___ mein Sohn.', ['kam', 'kamen', 'kamst'], 0, 'Aniden oğlum geldi.'),
    gap('Früher ___ es hier eine Bäckerei.', ['gab', 'gaben', 'gibt'], 0, 'Eskiden burada bir fırın vardı.'),
    gap('Wir ___ mit dem Zug nach Berlin.', ['fuhren', 'fuhr', 'fuhrst'], 0, 'Trenle Berlin’e gittik.'),
    meaning('Ich nahm den Bus.', ['Otobüse bindim.', 'Otobüsü kaçırdım.', 'Otobüsü bekledim.'], 0),
    meaning('Es gab keinen Kaffee.', ['Kahve yoktu.', 'Kahve var.', 'Kahve içmedim.'], 0),
    meaning('Ich sah meine Freundin im Park.', ['Arkadaşımı parkta gördüm.', 'Arkadaşımı parkta bekledim.', 'Arkadaşım beni parkta gördü.'], 0),
    pick('`kommen` fiilinin Präteritum hâli (ich) hangisi?', ['kam', 'kommt', 'gekommen'], 0),
    pick('`es gab` ne demek?', ['vardı', 'var', 'verdi'], 0, { lang: 'tr' }),
    match('Eşleştir.', [
      ['ging', 'gitti'],
      ['kam', 'geldi'],
      ['sah', 'gördü'],
      ['nahm', 'aldı'],
    ]),
    order('Am Abend gingen wir ins Kino.', 'Akşam sinemaya gittik.'),
    compare(['Gestern kam er spät nach Hause.', 'Gestern kamen er spät nach Hause.'], 0, { why: '`er` ile: `er kam`.' }),
    err('Letzte Woche gingen ich zum Arzt.', 2, 'ging', 'Geçen hafta doktora gittim.', '`ich` ile: `ich ging`.'),
    read({ title: 'Kötü bir sabah', text: ['Am Montag ging Murat früh aus dem Haus.', 'Er wartete auf den Bus, aber der Bus kam nicht.', 'Plötzlich sah er seinen Kollegen Peter.', 'Peter fuhr mit dem Auto zur Arbeit.', 'Murat fuhr mit Peter und war pünktlich bei der Arbeit.'] }, [
      { q: 'Murat sabah neyi bekledi?', opts: ['Otobüsü', 'Treni', 'Taksiyi'], a: 0 },
      { q: 'Otobüs geldi mi?', opts: ['Hayır, gelmedi', 'Evet, geldi', 'Evet, ama geç geldi'], a: 0 },
      { q: 'Murat işe nasıl gitti?', opts: ['Peter’in arabasıyla', 'Otobüsle', 'Yürüyerek'], a: 0 },
    ]),
    typeIn('`gehen` fiilinin Präteritum hâlini yaz (ich).', ['ging'], { de: 'Gestern ___ ich einkaufen.', tr: 'Dün alışverişe gittim.' }),
  ),
  review: ex(
    tf('Früher gab es hier einen Park.', true, { tr: 'Eskiden burada bir park vardı.' }),
    gap('Wir ___ den Bus.', ['nahmen', 'nahm', 'nahmst'], 0, 'Otobüse bindik.'),
  ),
  test: ex(
    gap('Du ___ zu spät.', ['kamst', 'kam', 'kamen'], 0, 'Geç kaldın.'),
    translate('Dün sinemaya gittik.', ['Gestern gingen wir ins Kino.', 'Gestern ging wir ins Kino.', 'Gestern gehen wir ins Kino.'], 0),
    meaning('Es gab ein Problem.', ['Bir sorun vardı.', 'Bir sorun var.', 'Sorun yoktu.'], 0),
    pick('`sehen` fiilinin Präteritum hâli (ich) hangisi?', ['sah', 'sieht', 'gesehen'], 0),
    translate('Trenle Köln’e gittim.', ['Ich fuhr mit dem Zug nach Köln.', 'Ich fuhren mit dem Zug nach Köln.', 'Ich fahre mit dem Zug nach Köln.'], 0),
    typeIn('`kommen` fiilinin Präteritum hâlini yaz (er).', ['kam'], { de: 'Er ___ um acht Uhr.', tr: 'Saat sekizde geldi.' }),
  ),
  summary: [
    'Düzensiz fiiller **-te** almaz: `gehen` → `ging`, `kommen` → `kam`, `sehen` → `sah`, `geben` → `gab`',
    '`fahren` → `fuhr`, `nehmen` → `nahm`, `finden` → `fand`, `essen` → `aß`, `trinken` → `trank`',
    '`ich ging`, `du gingst`, `er ging`, `wir gingen` · `es gab` = vardı · `plötzlich` = aniden',
  ],
});

// ---------------------------------------------------------------------------
const modalPraet = lesson({
  id: 'b1-modal-praet',
  title: 'konnte, musste, wollte',
  goal: 'Modal fiillerle geçmişi anlatmayı öğreneceksin: `Ich konnte nicht kommen.` = Gelemedim.',
  intro: [
    '“Gelemedim, çalışmak zorundaydım.” – bunu çok sık söyleriz.',
    'Modal fiillerde (`können`, `müssen`, `wollen` …) Almanlar konuşurken de **Präteritum** kullanır. Bu derste bunu öğreneceksin.',
  ],
  words: [
    other('konnte', 'konnte', '-ebildi (können)', { ok: 'konte' }),
    other('musste', 'musste', '-mek zorunda kaldı (müssen)', { ok: 'muste' }),
    other('wollte', 'wollte', 'istedi (wollen)', { ok: 'volte' }),
    other('durfte', 'durfte', 'izinliydi (dürfen)', { ok: 'durfte' }),
    verb('sollen', 'sollen', '-mesi gerekmek (başkası istiyor)', { ok: 'zolın', forms: ['soll', 'sollst', 'sollt', 'sollte', 'sollten'] }),
    other('dachte', 'dachte', 'düşündü, sandı (denken)', { ok: 'dahte' }),
    other('wusste', 'wusste', 'biliyordu (wissen)', { ok: 'vuste' }),
  ],
  known: ['konntest', 'konnten', 'konntet', 'musstest', 'mussten', 'musstet', 'wolltest', 'wollten', 'wolltet', 'durftest', 'durften', 'dachten', 'wusstest', 'wussten'],
  reuse: ['koennen', 'muessen', 'wollen', 'duerfen', 'denken', 'wissen'],
  skills: [{ id: 'modal-praeteritum', title: 'Modal fiillerin geçmişi: konnte, musste …', type: 'grammar' }],
  explain: [
    {
      title: 'Modal fiillerin geçmişi',
      text: ['Modal fiiller geçmişte **-te** alır ve **noktalar (¨) kaybolur**:'],
      table: {
        head: ['şimdi', 'geçmiş', 'Türkçe'],
        rows: [
          ['ich kann', 'ich konnte', '-ebildim'],
          ['ich muss', 'ich musste', '-mek zorundaydım'],
          ['ich will', 'ich wollte', 'istedim'],
          ['ich darf', 'ich durfte', 'izinliydim'],
        ],
        deCols: [0, 1],
      },
      tip: '`können` → `konnte`, `müssen` → `musste`, `dürfen` → `durfte`: noktalar yok!',
    },
    {
      title: 'Konuşurken de Präteritum',
      text: ['Normal fiillerde konuşurken Perfekt kullanırız. Ama `sein`, `haben` ve modal fiillerde Almanlar konuşurken de çoğu zaman Präteritum kullanır.'],
      pairs: [
        { tr: 'Gelemedim.', de: 'Ich {konnte} nicht kommen.' },
        { tr: 'Çalışmak zorundaydım.', de: 'Ich {musste} arbeiten.' },
        { tr: 'Seni aramak istedim.', de: 'Ich {wollte} dich anrufen.' },
      ],
      tip: 'Yapı aynı: modal fiil 2. yerde, ikinci fiil sözlükteki hâliyle en sonda: `Ich konnte gestern nicht kommen.`',
    },
    {
      title: 'Kişilere göre',
      table: {
        head: ['kişi', 'können', 'müssen'],
        rows: [
          ['ich', 'konnte', 'musste'],
          ['du', 'konntest', 'musstest'],
          ['er / sie / es', 'konnte', 'musste'],
          ['wir', 'konnten', 'mussten'],
          ['ihr', 'konntet', 'musstet'],
          ['sie / Sie', 'konnten', 'mussten'],
        ],
        deCols: [0, 1, 2],
      },
    },
    {
      title: '`sollen`: başkası istiyor',
      text: ['`sollen` yeni bir modal fiil: bir başkası bir şey yapmamızı **istiyor** ya da **söylüyor**.'],
      examples: [
        { de: 'Der Arzt sagt, ich soll viel Wasser trinken.', tr: 'Doktor bol su içmem gerektiğini söylüyor.' },
        { de: 'Ich sollte um acht Uhr da sein.', tr: 'Saat sekizde orada olmam gerekiyordu.' },
        { de: 'Was soll ich tun?', tr: 'Ne yapmalıyım?' },
      ],
      tip: '`müssen` = mecburum (kural, ihtiyaç). `sollen` = biri öyle istiyor, öyle söylüyor.',
    },
    {
      title: '`dachte` ve `wusste`',
      examples: [
        { de: 'Ich dachte, du kommst heute.', tr: 'Bugün geleceğini sanıyordum.' },
        { de: 'Das wusste ich nicht.', tr: 'Bunu bilmiyordum.' },
        { de: 'Ich wusste nicht, dass der Kurs heute ist.', tr: 'Kursun bugün olduğunu bilmiyordum.' },
      ],
      tip: 'Bu iki kelimeyi konuşurken de çok duyarsın: `Ich dachte …` = Sanıyordum ki … · `Das wusste ich nicht.` = Bunu bilmiyordum.',
    },
  ],
  practice: ex(
    gap('Ich ___ gestern nicht kommen.', ['konnte', 'kann', 'konnten'], 0, 'Dün gelemedim.'),
    gap('Wir ___ eine Stunde warten.', ['mussten', 'musste', 'musstest'], 0, 'Bir saat beklemek zorunda kaldık.'),
    gap('Er ___ dich anrufen, aber er hatte keine Zeit.', ['wollte', 'will', 'wollten'], 0, 'Seni aramak istedi ama vakti yoktu.'),
    gap('Früher ___ wir hier nicht parken.', ['durften', 'durfte', 'darf'], 0, 'Eskiden burada park etmemiz yasaktı.'),
    meaning('Ich musste arbeiten.', ['Çalışmak zorundaydım.', 'Çalışmak istedim.', 'Çalışabildim.'], 0),
    meaning('Das wusste ich nicht.', ['Bunu bilmiyordum.', 'Bunu biliyorum.', 'Bunu unuttum.'], 0),
    meaning('Ich dachte, der Termin ist morgen.', ['Randevunun yarın olduğunu sanıyordum.', 'Randevu yarın.', 'Randevuyu yarına aldım.'], 0),
    pick('`müssen` fiilinin geçmişi (ich) hangisi?', ['musste', 'muss', 'müssen'], 0),
    situation('Arkadaşın dün neden gelmediğini soruyor. Çalışmak zorundaydın.', ['Ich musste arbeiten.', 'Ich muss arbeiten.', 'Ich wollte arbeiten.'], 0),
    situation('Doktor sana bol su içmeni söyledi. Komşuna bunu anlatıyorsun.', ['Ich soll viel Wasser trinken.', 'Ich will viel Wasser trinken.', 'Ich darf viel Wasser trinken.'], 0, { why: 'Başkası (doktor) istiyor → `sollen`.' }),
    compare(['Ich konnte nicht schlafen.', 'Ich konnte nicht geschlafen.'], 0, { why: 'Modal fiille ikinci fiil sözlükteki hâliyle en sonda durur: `schlafen`.' }),
    match('Eşleştir.', [
      ['konnte', '-ebildi'],
      ['musste', 'zorunda kaldı'],
      ['wollte', 'istedi'],
      ['wusste', 'biliyordu'],
    ]),
    order('Ich wollte dich gestern anrufen.', 'Dün seni aramak istedim.'),
    err('Wir konnte gestern nicht kommen.', 1, 'konnten', 'Dün gelemedik.', '`wir` ile: `wir konnten`.'),
    read({ title: 'Mesaj', text: ['Hallo Elif, es tut mir leid!', 'Ich konnte gestern nicht zum Kurs kommen.', 'Ich musste mit meiner Mutter zum Arzt gehen.', 'Ich wollte dich anrufen, aber mein Handy war kaputt.', 'Was sollen wir für Montag machen?', 'LG Ayşe'] }, [
      { q: 'Ayşe dün nereye gidemedi?', opts: ['Kursa', 'Doktora', 'İşe'], a: 0 },
      { q: 'Ayşe neden gelemedi?', opts: ['Annesiyle doktora gitmek zorundaydı', 'Kendisi hastaydı', 'Çalışmak zorundaydı'], a: 0 },
      { q: 'Ayşe neden Elif’i aramadı?', opts: ['Telefonu bozuktu', 'Vakti yoktu', 'Numarasını bilmiyordu'], a: 0 },
    ]),
    typeIn('`können` fiilinin geçmişini yaz (ich).', ['konnte'], { de: 'Ich ___ nicht kommen.', tr: 'Gelemedim.' }),
  ),
  review: ex(
    tf('Ich konnte nicht kommen.', true, { tr: 'Gelemedim.' }),
    gap('Was ___ ich tun?', ['soll', 'sollen', 'sollst'], 0, 'Ne yapmalıyım?'),
  ),
  test: ex(
    gap('Wir ___ gestern nicht kommen.', ['konnten', 'konnte', 'können'], 0, 'Dün gelemedik.'),
    translate('Bunu bilmiyordum.', ['Das wusste ich nicht.', 'Das weiß ich nicht.', 'Das wussten ich nicht.'], 0),
    meaning('Ich wollte dich anrufen.', ['Seni aramak istedim.', 'Seni aramak zorundaydım.', 'Seni aradım.'], 0),
    situation('Patronun neden geç kaldığını soruyor. Otobüs gelmedi, yürümek zorunda kaldın.', ['Ich musste zu Fuß gehen.', 'Ich muss zu Fuß gehen.', 'Ich wollte zu Fuß gehen.'], 0),
    pick('`dürfen` fiilinin geçmişi (ich) hangisi?', ['durfte', 'darf', 'dürfen'], 0),
    typeIn('`müssen` fiilinin geçmişini yaz (ich).', ['musste'], { de: 'Ich ___ arbeiten.', tr: 'Çalışmak zorundaydım.' }),
  ),
  summary: [
    'Modal fiillerin geçmişi: `konnte`, `musste`, `wollte`, `durfte`, `sollte` – noktalar (¨) yok!',
    'Konuşurken de kullanılır: `Ich konnte nicht kommen.` · `Ich musste arbeiten.`',
    '`sollen` = biri öyle istiyor: `Ich soll viel Wasser trinken.` · `Ich dachte …` · `Das wusste ich nicht.`',
  ],
});

// ---------------------------------------------------------------------------
const perfektPraet = lesson({
  id: 'b1-perfekt-praet',
  title: 'Perfekt mi, Präteritum mu?',
  goal: 'Ne zaman Perfekt, ne zaman Präteritum kullanıldığını öğreneceksin ve ikisini birbirine çevirebileceksin.',
  intro: [
    'Artık iki geçmiş zamanı da tanıyorsun. Anlamları aynı – peki hangisini ne zaman kullanmalı?',
    'Kural çok basit: **konuşurken Perfekt, yazarken Präteritum**. Birkaç istisnası var.',
  ],
  words: [
    noun('zeitung', 'die', 'Zeitung', 'gazete', { pl: 'Zeitungen', ok: 'tsaytung', em: '📰' }),
    noun('bericht', 'der', 'Bericht', 'rapor, haber yazısı', { pl: 'Berichte', ok: 'beriht' }),
    noun('maerchen', 'das', 'Märchen', 'masal', { pl: 'Märchen', ok: 'meerhın', em: '🧚' }),
    phrase('es-war-einmal', 'Es war einmal …', 'Bir varmış, bir yokmuş …', { ok: 'es vaar aynmaal' }),
    noun('unfall', 'der', 'Unfall', 'kaza', { pl: 'Unfälle', ok: 'unfal' }),
    adv('meistens', 'meistens', 'çoğu zaman', { ok: 'maystıns' }),
  ],
  known: ['gewesen'],
  reuse: ['polizei', 'frueher', 'lesen', 'schreiben'],
  skills: [{ id: 'perfekt-praeteritum', title: 'Perfekt ve Präteritum: ne zaman hangisi?', type: 'grammar' }],
  explain: [
    {
      title: 'Konuşma mı, yazı mı?',
      text: ['İki geçmiş zamanın **anlamı aynıdır**. Fark sadece nerede kullanıldıklarıdır.'],
      table: {
        head: ['Türkçe', 'konuşurken (Perfekt)', 'yazarken (Präteritum)'],
        rows: [
          ['Çalıştım.', 'Ich habe gearbeitet.', 'Ich arbeitete.'],
          ['Eve gittim.', 'Ich bin nach Hause gegangen.', 'Ich ging nach Hause.'],
          ['Kahve içtim.', 'Ich habe Kaffee getrunken.', 'Ich trank Kaffee.'],
        ],
        deCols: [1, 2],
      },
    },
    {
      title: 'İstisnalar: sein, haben, modal fiiller',
      text: ['Bu fiillerde konuşurken de çoğu zaman **Präteritum** kullanılır, çünkü daha kısadır:'],
      examples: [
        { de: 'Ich war beim Arzt.', tr: 'Doktordaydım.' },
        { de: 'Ich hatte keine Zeit.', tr: 'Vaktim yoktu.' },
        { de: 'Ich konnte nicht kommen.', tr: 'Gelemedim.' },
        { de: 'Es gab ein Problem.', tr: 'Bir sorun vardı.' },
      ],
      tip: '`Ich bin beim Arzt gewesen.` da doğru, ama `Ich war beim Arzt.` çok daha sık kullanılır.',
    },
    {
      title: 'Nerede Präteritum okursun?',
      text: ['Gazetede, kitapta, masalda, resmî mektupta ve raporlarda:'],
      examples: [
        { de: 'Es war einmal eine Familie.', tr: 'Bir varmış, bir yokmuş, bir aile varmış.' },
        { de: 'Gestern gab es einen Unfall in Köln.', tr: 'Dün Köln’de bir kaza oldu.' },
        { de: 'Die Polizei kam sofort.', tr: 'Polis hemen geldi.' },
      ],
      tip: 'Masallar hep `Es war einmal …` diye başlar – Türkçedeki “Bir varmış, bir yokmuş …” gibi.',
    },
    {
      title: 'İki parça mı, tek kelime mi?',
      text: ['Perfekt iki parçadır (`habe` + `gekauft`). Präteritum tek kelimedir (`kaufte`) ve 2. yerde durur.'],
      table: {
        head: ['Perfekt (2 parça)', 'Präteritum (1 kelime)'],
        rows: [
          ['ich habe gekauft', 'ich kaufte'],
          ['wir sind gefahren', 'wir fuhren'],
          ['er hat gesehen', 'er sah'],
          ['sie hat gesagt', 'sie sagte'],
        ],
        deCols: [0, 1],
      },
    },
  ],
  practice: ex(
    pick('Arkadaşına dün ne yaptığını anlatıyorsun. Hangisi daha doğal?', ['Ich habe gestern Fisch gekocht.', 'Ich kochte gestern Fisch.'], 0, { why: 'Konuşurken genelde **Perfekt** kullanılır.' }),
    pick('Gazetede hangisini okursun?', ['Gestern gab es einen Unfall.', 'Gestern hat es einen Unfall gegeben.'], 0, { why: 'Gazete ve haberlerde genelde **Präteritum** kullanılır.' }),
    match('Eşleştir: Perfekt – Präteritum', [
      ['ich habe gekauft', { de: 'ich kaufte' }],
      ['ich bin gegangen', { de: 'ich ging' }],
      ['ich habe gesehen', { de: 'ich sah' }],
      ['ich bin gekommen', { de: 'ich kam' }],
    ]),
    pick('`Wir sind nach Berlin gefahren.` Präteritum’da nasıl olur?', ['Wir fuhren nach Berlin.', 'Wir fahren nach Berlin.', 'Wir fuhr nach Berlin.'], 0),
    pick('`Ich habe einen Brief geschrieben.` Präteritum’da nasıl olur?', ['Ich schrieb einen Brief.', 'Ich schreibe einen Brief.', 'Ich schrieben einen Brief.'], 0),
    pick('`Sie las die Zeitung.` Perfekt’te nasıl olur?', ['Sie hat die Zeitung gelesen.', 'Sie ist die Zeitung gelesen.', 'Sie hat die Zeitung lesen.'], 0),
    meaning('Es war einmal eine Familie.', ['Bir varmış, bir yokmuş, bir aile varmış.', 'Aile bir kere tatile gitti.', 'Bir aile yeni bir eve taşındı.'], 0),
    meaning('Gestern gab es einen Unfall.', ['Dün bir kaza oldu.', 'Dün bir kaza gördüm.', 'Yarın bir toplantı var.'], 0),
    compare(['Ich war gestern beim Arzt.', 'Ich habe gestern beim Arzt gewesen.'], 0, { why: '`sein` → `war`. Perfekt’te `bin … gewesen` olurdu.' }),
    translate('Polis hemen geldi.', ['Die Polizei kam sofort.', 'Die Polizei kommt sofort.', 'Die Polizei kamen sofort.'], 0),
    order('Meine Mutter las jeden Tag die Zeitung.', 'Annem her gün gazete okurdu.'),
    err('Wir sind gestern ins Kino ging.', 5, 'gegangen', 'Dün sinemaya gittik.', '`sind` ile Perfekt: `gegangen`. Ya da kısaca: `Wir gingen ins Kino.`'),
    read({ title: 'Gazeteden', text: ['Unfall in der Goethestraße', 'Am Montag gab es in der Goethestraße einen Unfall.', 'Ein Mann fuhr mit dem Fahrrad zur Arbeit.', 'Plötzlich kam ein Auto. Das Auto fuhr zu schnell.', 'Der Mann musste ins Krankenhaus.', 'Heute geht es ihm schon gut.'] }, [
      { q: 'Kaza ne zaman oldu?', opts: ['Pazartesi', 'Pazar', 'Bugün'], a: 0 },
      { q: 'Adam nereye gidiyordu?', opts: ['İşe', 'Hastaneye', 'Eve'], a: 0 },
      { q: 'Bu haberde hangi geçmiş zaman kullanılmış?', opts: ['Präteritum', 'Perfekt', 'Hiçbiri'], a: 0, why: '`gab`, `fuhr`, `kam`, `musste` = Präteritum. Gazetede böyle yazılır.' },
    ]),
    typeIn('Präteritum hâlini yaz.', ['ging'], { de: 'Ich ___ nach Hause.', tr: 'Eve gittim.' }),
  ),
  review: ex(
    pick('Konuşurken hangisi daha sık kullanılır?', ['Ich war krank.', 'Ich bin krank gewesen.'], 0, { why: '`sein`, `haben` ve modal fiillerde konuşurken de Präteritum: `Ich war krank.`' }),
    gap('Die Polizei ___ sofort.', ['kam', 'kamen', 'kamst'], 0, 'Polis hemen geldi.'),
  ),
  test: ex(
    pick('Mektupta ve gazetede hangi geçmiş zaman daha sık?', ['Präteritum', 'Perfekt'], 0, { lang: 'tr' }),
    pick('`Er hat Tee getrunken.` Präteritum’da nasıl olur?', ['Er trank Tee.', 'Er trinkt Tee.', 'Er tranken Tee.'], 0),
    meaning('Die Polizei kam sofort.', ['Polis hemen geldi.', 'Polis hemen geliyor.', 'Polis gelmedi.'], 0),
    compare(['Ich hatte keine Zeit.', 'Ich hatten keine Zeit.'], 0),
    translate('Bir varmış, bir yokmuş …', ['Es war einmal …', 'Es ist einmal …', 'Es hat einmal …'], 0),
    typeIn('Präteritum hâlini yaz.', ['las'], { de: 'Sie ___ die Zeitung.', tr: 'O gazete okudu.' }),
  ),
  summary: [
    'Anlam aynı: **konuşurken Perfekt** (`Ich habe gekauft.`), **yazarken Präteritum** (`Ich kaufte.`)',
    'İstisna: `war`, `hatte`, `konnte`, `musste`, `es gab` konuşurken de çok kullanılır',
    'Gazete, kitap, masal (`Es war einmal …`), resmî mektup → Präteritum',
  ],
});

// ---------------------------------------------------------------------------
const futur = lesson({
  id: 'b1-futur',
  title: 'Gelecek zaman: werden',
  goal: 'Gelecek zamanı öğreneceksin: `Ich werde dich anrufen.` = Seni arayacağım. Ayrıca `werden` = olmak.',
  intro: [
    'Yarın, gelecek hafta, gelecek yıl … Almancada bunu çoğu zaman şimdiki zamanla söyleriz: `Morgen arbeite ich.`',
    'Ama söz verirken, plan yaparken ve tahmin ederken **werden** kullanılır. Bu derste onu öğreneceksin.',
  ],
  words: [
    verb('werden', 'werden', '-ecek (gelecek zaman); olmak', { ok: 'veerdın', forms: ['werde', 'wirst', 'wird', 'werdet'] }),
    phrase('naechste-woche', 'nächste Woche', 'gelecek hafta', { ok: 'neekste vohe' }),
    phrase('naechstes-jahr', 'nächstes Jahr', 'gelecek yıl', { ok: 'neekstıs yaar' }),
    adv('bestimmt', 'bestimmt', 'kesin, mutlaka', { ok: 'beştimt' }),
    adv('wahrscheinlich', 'wahrscheinlich', 'muhtemelen', { ok: 'vaarşaynlih' }),
    noun('zukunft', 'die', 'Zukunft', 'gelecek', { pl: '-', ok: 'tsuukunft' }),
    verb('versprechen', 'versprechen', 'söz vermek', { ok: 'ferşprehın', forms: ['verspreche', 'versprichst', 'verspricht', 'versprochen'] }),
  ],
  known: ['nächsten'],
  reuse: ['bald', 'spaeter', 'helfen', 'anrufen', 'regnen'],
  skills: [{ id: 'futur-werden', title: 'Gelecek zaman: werden + fiil', type: 'grammar' }],
  explain: [
    {
      title: 'Gelecek: çoğu zaman şimdiki zaman yeter',
      text: ['Almancada gelecekten bahsederken çoğu zaman **şimdiki zaman + zaman kelimesi** kullanılır:'],
      examples: [
        { de: 'Morgen arbeite ich.', tr: 'Yarın çalışacağım.' },
        { de: 'Nächste Woche fahren wir nach Izmir.', tr: 'Gelecek hafta İzmir’e gideceğiz.' },
      ],
      tip: 'Zaman belliyse (`morgen`, `nächste Woche`) şimdiki zaman yeterlidir.',
    },
    {
      title: '`werden` + fiil = -ecek / -acak',
      text: ['Söz verirken, planlarda ve tahminlerde **werden** kullanılır. `werden` 2. yerde, asıl fiil **en sonda** durur:'],
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['1', '2 (werden)', 'ortada', 'en sonda'],
        rows: [
          ['Ich', 'werde', 'dich morgen', 'anrufen.'],
          ['Es', 'wird', 'heute', 'regnen.'],
          ['Wir', 'werden', 'im Sommer', 'reisen.'],
        ],
        deCols: [0, 1, 2, 3],
      },
      tip: 'Tıpkı modal fiiller gibi: `Ich kann kommen.` → `Ich werde kommen.`',
    },
    {
      title: '`werden` – kişilere göre',
      table: {
        head: ['kişi', 'werden'],
        rows: [
          ['ich', 'werde'],
          ['du', 'wirst'],
          ['er / sie / es', 'wird'],
          ['wir', 'werden'],
          ['ihr', 'werdet'],
          ['sie / Sie', 'werden'],
        ],
        deCols: [0, 1],
      },
      tip: '`du wirst`, `er wird`: içteki harf değişir – tıpkı `du nimmst`, `er nimmt` gibi.',
    },
    {
      title: 'Söz ve tahmin',
      examples: [
        { de: 'Ich werde dir helfen. Versprochen!', tr: 'Sana yardım edeceğim. Söz!' },
        { de: 'Morgen wird es bestimmt regnen.', tr: 'Yarın kesin yağmur yağacak.' },
        { de: 'Er wird wahrscheinlich später kommen.', tr: 'Muhtemelen daha sonra gelecek.' },
      ],
    },
    {
      title: '`werden` = olmak',
      text: ['`werden` tek başına kullanılınca **olmak, -leşmek** demektir:'],
      examples: [
        { de: 'Es wird kalt.', tr: 'Hava soğuyor.' },
        { de: 'Mein Sohn wird Arzt.', tr: 'Oğlum doktor olacak.' },
        { de: 'Nächstes Jahr wird alles gut.', tr: 'Gelecek yıl her şey iyi olacak.' },
      ],
      tip: 'Bu `werden` kelimesini ileride edilgen yapıda (Passiv) da göreceksin.',
    },
  ],
  practice: ex(
    gap('Ich ___ dich morgen anrufen.', ['werde', 'wird', 'werden'], 0, 'Seni yarın arayacağım.'),
    gap('Es ___ heute regnen.', ['wird', 'werde', 'wirst'], 0, 'Bugün yağmur yağacak.'),
    gap('___ du mir helfen?', ['Wirst', 'Wird', 'Werde'], 0, 'Bana yardım edecek misin?'),
    gap('Wir werden im Sommer nach Antalya ___.', ['fahren', 'fahre', 'gefahren'], 0, 'Yazın Antalya’ya gideceğiz.'),
    meaning('Morgen wird es bestimmt regnen.', ['Yarın kesin yağmur yağacak.', 'Dün yağmur yağdı.', 'Yarın belki yağmur yağar.'], 0),
    meaning('Er wird wahrscheinlich später kommen.', ['Muhtemelen daha sonra gelecek.', 'Kesin şimdi gelecek.', 'Daha sonra gelmeyecek.'], 0),
    meaning('Es wird kalt.', ['Hava soğuyor.', 'Hava soğuk değil.', 'Hava ısınıyor.'], 0),
    pick('`werden` – `er` ile hangisi?', ['er wird', 'er werdet', 'er werde'], 0),
    situation('Komşun yarın için yardım istiyor. Söz veriyorsun.', ['Ich werde dir helfen.', 'Ich habe dir geholfen.', 'Ich konnte dir helfen.'], 0),
    compare(['Ich werde morgen arbeiten.', 'Ich werde morgen arbeite.'], 0, { why: '`werden` ile asıl fiil sözlükteki hâliyle en sonda: `arbeiten`.' }),
    translate('Gelecek hafta Berlin’e gideceğiz.', ['Nächste Woche fahren wir nach Berlin.', 'Letzte Woche fuhren wir nach Berlin.', 'Nächste Woche fuhren wir nach Berlin.'], 0),
    match('Eşleştir.', [
      ['nächste Woche', 'gelecek hafta'],
      ['letzte Woche', 'geçen hafta'],
      ['bestimmt', 'kesin'],
      ['wahrscheinlich', 'muhtemelen'],
    ]),
    order('Ich werde dich bestimmt besuchen.', 'Seni mutlaka ziyaret edeceğim.'),
    err('Er werden bald Opa.', 1, 'wird', 'Yakında dede olacak.', '`er` ile: `er wird`.'),
    read({ title: 'Planlar', text: ['Was macht Familie Yılmaz in der Zukunft?', 'Nächsten Monat wird Emre 18.', 'Im Herbst wird er in Köln arbeiten.', 'Seine Schwester Elif wird Lehrerin.', 'Die Eltern werden im Sommer in die Türkei fliegen.', 'Die Oma wird bestimmt sehr froh sein.'] }, [
      { q: 'Emre gelecek ay kaç yaşına girecek?', opts: ['18', '17', '19'], a: 0 },
      { q: 'Elif ne olacak?', opts: ['Öğretmen', 'Doktor', 'Satıcı'], a: 0 },
      { q: 'Anne ve baba yazın ne yapacak?', opts: ['Türkiye’ye uçacaklar', 'Köln’e taşınacaklar', 'Çok çalışacaklar'], a: 0 },
    ]),
    typeIn('Boşluğa werde, wirst veya wird yaz.', ['wirst'], { de: 'Du ___ das bestimmt verstehen.', tr: 'Bunu kesin anlayacaksın.' }),
  ),
  review: ex(
    tf('Ich werde dich anrufen.', true, { tr: 'Seni arayacağım.' }),
    gap('Nächste Woche ___ wir nach Bursa.', ['fahren', 'fuhren', 'gefahren'], 0, 'Gelecek hafta Bursa’ya gidiyoruz.'),
  ),
  test: ex(
    gap('Wann ___ ihr kommen?', ['werdet', 'werden', 'wird'], 0, 'Ne zaman geleceksiniz?'),
    translate('Seni arayacağım.', ['Ich werde dich anrufen.', 'Ich wird dich anrufen.', 'Ich werde dich angerufen.'], 0),
    meaning('Es wird bestimmt regnen.', ['Kesin yağmur yağacak.', 'Belki yağmur yağar.', 'Yağmur yağmayacak.'], 0),
    pick('`werden` – `du` ile hangisi?', ['du wirst', 'du wird', 'du werden'], 0),
    situation('Arkadaşın yarın gelip gelmeyeceğini soruyor. Kesin geleceksin.', ['Ich komme bestimmt.', 'Ich kam bestimmt.', 'Ich komme wahrscheinlich nicht.'], 0),
    typeIn('Boşluğa werde, wirst veya wird yaz.', ['wird'], { de: 'Mein Sohn ___ Arzt.', tr: 'Oğlum doktor olacak.' }),
  ),
  summary: [
    'Gelecek: çoğu zaman şimdiki zaman yeter: `Morgen arbeite ich.`',
    'Söz, plan, tahmin: **werden** (2. yer) + fiil (en sonda): `Ich werde dich anrufen.`',
    '`ich werde`, `du wirst`, `er wird`, `wir werden` · `werden` = olmak: `Es wird kalt.`',
  ],
});

export const B1_CH1: ChapterDef = {
  id: 'b1-1',
  title: 'Geçmiş ve gelecek',
  description: 'Yazı dilindeki geçmiş zaman (Präteritum), konnte / musste ve gelecek zaman (werden).',
  topics: [
    { id: 'b1-1-1', title: 'Präteritum', lessons: [praeteritum, praetStark, modalPraet, perfektPraet] },
    { id: 'b1-1-2', title: 'Gelecek', lessons: [futur] },
  ],
};
