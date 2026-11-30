// Konu anlatımı – Fiiller (Verben)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, steps, table, tip, warn, wrong } from './build';

export const FIIL: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'sein-haben',
    cat: 'fiil',
    level: 'A1',
    title: 'olmak ve sahip olmak: sein, haben, es gibt',
    de: 'sein, haben und es gibt',
    short: 'Türkçedeki "-im, -dir", "benim … var" ve "burada … var" Almancada sein, haben ve es gibt ile söylenir.',
    key: [
      'Türkçedeki **-im, -sin, -dir** (öğretmen**im**, yorgun**um**) Almancada **sein** ile söylenir: `[s:Ich] [v:bin] [t:müde].`',
      '"Benim … **var**" Almancada **haben** ile: `[s:Ich] [v:habe] [a:ein Auto].` (Arabam var.)',
      '"Bir yerde … var" Almancada **es gibt** ile: `[s:Es] [v:gibt] [t:hier] [a:einen Park].` (Burada bir park var.)',
      'Yaş `sein` ile, açlık ve korku `haben` ile söylenir: `Ich bin 52 Jahre alt.` – `Ich habe Hunger.`',
    ],
    sections: [
      sec(
        'Türkçede ek, Almancada fiil',
        p('Türkçede "Ben öğretmen**im**." deriz. Ayrı bir fiil yoktur, sadece bir ek vardır. Almancada ise her cümlenin bir **fiili** olmalıdır. Bu ekin yerine **sein** (olmak) fiili gelir.'),
        cmp(
          { title: 'Türkçe: ek', text: 'Ben yorgun**um**. – O hasta**dır**. – Biz Türkiyeli**yiz**.' },
          {
            title: 'Almanca: sein',
            ex: [
              ['[s:Ich] [v:bin] [t:müde].', 'Yorgunum.'],
              ['[s:Er] [v:ist] [t:krank].', 'O hasta.'],
              ['[s:Wir] [v:sind] [t:aus der Türkei].', 'Türkiyeliyiz.'],
            ],
          },
        ),
        rule('Almanca cümlede fiil **eksik olamaz**. `Ich müde.` yanlış – `Ich bin müde.` doğru.'),
      ),
      sec(
        'sein ne zaman kullanılır?',
        list(
          'Meslek, kim olduğun: `[s:Ich] [v:bin] Lehrerin.` (Öğretmenim.) Meslekten önce genelde `ein / eine` **gelmez**.',
          'Nasıl bir şey: `[s:Das Essen] [v:ist] [t:gut].` (Yemek güzel.)',
          'Nereli, nerede: `[s:Ich] [v:bin] [t:aus Ankara].` – `[s:Meine Mutter] [v:ist] [t:in der Küche].`',
          'Yaş: `[s:Ich] [v:bin] [t:52 Jahre alt].` (52 yaşındayım.)',
          'Medeni hâl: `[s:Ich] [v:bin] [t:verheiratet].` (Evliyim.)',
        ),
        ex(['[s:Mein Mann] [v:ist] Koch.', 'Kocam aşçı.'], ['[s:Die Kinder] [v:sind] [t:in der Schule].', 'Çocuklar okulda.'], ['[s:Das] [v:ist] [t:teuer].', 'Bu pahalı.']),
      ),
      sec(
        'haben: benim … var',
        p('Türkçede sahip olmayı "-im **var**" ile söyleriz: "Arabam var." Almancada sahip olan kişi **özne** olur ve **haben** (sahip olmak) kullanılır – "Ben bir araba**ya sahibim**" der gibi.'),
        cmp(
          { title: 'Türkçe', text: 'Ben**im** iki çocuğ**um** **var**.' },
          { title: 'Almanca', ex: [['[s:Ich] [v:habe] [a:zwei Kinder].', 'İki çocuğum var.']] },
        ),
        ex(['[v:Hast] [s:du] [a:Zeit]?', 'Vaktin var mı?'], ['[s:Wir] [v:haben] [n:kein] [a:Auto].', 'Arabamız yok.']),
        tip('"Yok" için `kein` kullanılır: `Ich habe keine Zeit.` (Vaktim yok.) Ayrıntılar **Olumsuzluk** konusunda.'),
      ),
      sec(
        'es gibt: bir yerde … var',
        p('Bir yerde bir şeyin **var olduğunu** söylerken `es gibt` kullanılır. Buradaki `es` "o" demek değildir, sadece bir boşluğu doldurur. Arkasından gelen şey **Akkusativ** olur (`einen`).'),
        ex(
          ['[t:Hier] [v:gibt] [s:es] [a:einen Supermarkt].', 'Burada bir süpermarket var.'],
          ['[s:Es] [v:gibt] [t:heute] [n:keinen] [a:Kuchen].', 'Bugün kek yok.'],
          ['[v:Gibt] [s:es] [t:hier] [a:eine Apotheke]?', 'Burada eczane var mı?'],
        ),
        cmp(
          { title: '`haben`: bir **kişinin** bir şeyi var', text: '`[s:Ich] [v:habe] [a:ein Auto].` (Arabam var.)' },
          { title: '`es gibt`: bir **yerde** bir şey var', text: '`[s:Es] [v:gibt] [t:hier] [a:ein Café].` (Burada bir kafe var.)' },
        ),
      ),
      sec(
        'Türkçeden farklı söylenenler',
        table(
          ['Türkçe', 'Almanca', 'fiil'],
          [
            ['Acıktım. / Karnım aç.', '[s:Ich] [v:habe] [a:Hunger].', 'haben'],
            ['Susadım.', '[s:Ich] [v:habe] [a:Durst].', 'haben'],
            ['Korkuyorum.', '[s:Ich] [v:habe] [a:Angst].', 'haben'],
            ['Başım ağrıyor.', '[s:Ich] [v:habe] [a:Kopfschmerzen].', 'haben'],
            ['Ateşim var.', '[s:Ich] [v:habe] [a:Fieber].', 'haben'],
            ['Haklısın.', '[s:Du] [v:hast] [a:recht].', 'haben'],
            ['Üşüyorum.', '[d:Mir] [v:ist] [t:kalt].', 'sein'],
            ['52 yaşındayım.', '[s:Ich] [v:bin] [t:52 Jahre alt].', 'sein'],
          ],
          { deCols: [1] },
        ),
        warn('Yaş için `haben` kullanma: "Ich habe 52 Jahre" **yanlış**. Doğrusu: `Ich bin 52 Jahre alt.`'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich müde.', '[s:Ich] [v:bin] [t:müde].', 'Almancada fiil eksik olamaz: `sein`.'],
          ['Ich habe 52 Jahre.', '[s:Ich] [v:bin] [t:52 Jahre alt].', 'Yaş `sein` ile söylenir.'],
          ['Ich bin Hunger.', '[s:Ich] [v:habe] [a:Hunger].', 'Açlık, susuzluk, korku: `haben`.'],
          ['Hier gibt ein Park.', '[t:Hier] [v:gibt] [s:es] [a:einen Park].', '`es gibt` kalıbında `es` eksik olamaz. Arkasından Akkusativ gelir: `einen`.'],
          ['Ich bin kalt.', '[d:Mir] [v:ist] [t:kalt].', '"Üşüyorum" = `Mir ist kalt.` `Ich bin kalt` "ben soğuk biriyim" demektir.'],
        ),
      ),
    ],
    confuse: [
      { id: 'prasens', why: '`sein` ve `haben` nasıl çekilir?' },
      { id: 'olumsuzluk', why: '"Yok" ve "değil": `kein` ve `nicht`.' },
      { id: 'akkusativ', why: '`haben` ve `es gibt` Akkusativ ister: `einen`.' },
      { id: 'dativ', why: '`Mir ist kalt`: Dativ ile kalıplar.' },
    ],
    lessons: ['b-ich-bin', 'a1-zamirler', 'a1-haben', 'a1-alter', 'a1-schmerzen'],
    known: ['Angst', 'recht'],
    keywords: ['sein', 'haben', 'es gibt', 'var', 'yok', 'olmak', 'Hunger', 'Mir ist kalt', 'yaş'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'modal',
    cat: 'fiil',
    level: 'A1',
    title: 'Modal fiiller: können, müssen, dürfen …',
    de: 'Die Modalverben',
    short: 'Yapabilmek, zorunda olmak, izinli olmak, istemek: modal fiil 2. yerde, asıl fiil mastar hâlinde en sonda.',
    key: [
      'Modal fiil **2. yerde**, asıl fiil **mastar** hâlinde **en sonda**: `[s:Ich] [v:kann] [t:gut] [v:kochen].`',
      '`ich` ve `er / sie / es` ile modal fiil **ek almaz**: `ich kann`, `er kann`.',
      'En sık karışan: `nicht müssen` = **zorunda değil**, `nicht dürfen` = **yasak**.',
      '`möchte` kibar bir istektir, `will` daha serttir.',
    ],
    sections: [
      sec(
        'Modal fiil ne yapar?',
        p('Modal fiil asıl fiile bir **anlam ekler**: yapabilir mi, yapmak zorunda mı, izni var mı, istiyor mu? Türkçede bunu çoğu zaman ekle yaparız: gel**ebil**mek, gel**meli**yim, gel**mek istiyorum**.'),
        table(
          ['modal fiil', 'anlamı', 'örnek'],
          [
            ['können', '-ebilmek (yetenek, imkân)', '[s:Ich] [v:kann] [v:schwimmen].'],
            ['müssen', '-mek zorunda olmak', '[s:Ich] [v:muss] [v:arbeiten].'],
            ['dürfen', '-mesine izin var', '[t:Hier] [v:darf] [s:man] [v:parken].'],
            ['wollen', 'istemek (kesin)', '[s:Ich] [v:will] [a:Deutsch] [v:lernen].'],
            ['möchten', 'istemek (kibar)', '[s:Ich] [v:möchte] [a:einen Tee].'],
            ['sollen', '-mesi gerekiyor (biri söyledi)', '[s:Ich] [v:soll] [t:viel] [v:trinken].'],
            ['mögen', 'sevmek, hoşlanmak', '[s:Ich] [v:mag] [a:Tee].'],
          ],
          { deCols: [0, 2] },
        ),
      ),
      sec(
        'Nasıl kurulur?',
        table(
          ['1. yer', '2. yer: modal fiil', 'orta', 'en son: mastar'],
          [
            ['[s:Ich]', '[v:kann]', '[t:gut]', '[v:kochen].'],
            ['[t:Morgen]', '[v:muss]', '[s:ich] [t:früh]', '[v:arbeiten].'],
            ['[s:Du]', '[v:darfst]', '[t:hier] [n:nicht]', '[v:rauchen].'],
            ['[s:Wir]', '[v:wollen]', '[a:ein Auto]', '[v:kaufen].'],
          ],
          { layout: 'slots', hl: [1, 3], deCols: [0, 1, 2, 3] },
        ),
        rule('Asıl fiil **değişmez**: hep mastar hâlindedir (`kochen`, `arbeiten`) ve **en sondadır**. Sadece modal fiil çekilir.'),
        tip('Soruda modal fiil başa gelir, mastar yine sonda kalır: `[v:Kannst] [s:du] [d:mir] [v:helfen]?`'),
      ),
      sec(
        'Çekim: ich ve er ek almaz',
        table(
          ['kişi', 'können', 'müssen', 'dürfen', 'wollen'],
          [
            ['ich', 'kann', 'muss', 'darf', 'will'],
            ['du', 'kannst', 'musst', 'darfst', 'willst'],
            ['er / sie / es', 'kann', 'muss', 'darf', 'will'],
            ['wir', 'können', 'müssen', 'dürfen', 'wollen'],
            ['ihr', 'könnt', 'müsst', 'dürft', 'wollt'],
            ['sie / Sie', 'können', 'müssen', 'dürfen', 'wollen'],
          ],
          { deCols: [0, 1, 2, 3, 4] },
        ),
        rule('Tekilde (`ich, du, er`) kök değişir: `können → ich kann`, `müssen → ich muss`, `dürfen → ich darf`, `wollen → ich will`. `ich` ve `er` biçimi **aynıdır** ve **-t almaz**.'),
        tip('`möchten` de böyle: `ich möchte`, `du möchtest`, `er möchte`, `wir möchten`. "er möchtet" diye bir biçim yoktur.'),
      ),
      sec(
        'müssen, dürfen, sollen: karıştırma!',
        cmp(
          { title: '`nicht müssen` = zorunda değil', ex: [['[s:Du] [v:musst] [t:heute] [n:nicht] [v:kommen].', 'Bugün gelmek zorunda değilsin.', 'İstersen gel, istemezsen gelme.']] },
          { title: '`nicht dürfen` = yasak', ex: [['[s:Du] [v:darfst] [t:hier] [n:nicht] [v:rauchen].', 'Burada sigara içemezsin. (Yasak.)']] },
          { title: '`sollen` = biri söyledi, tavsiye', ex: [['[s:Der Arzt] [v:sagt], [s:ich] [v:soll] [t:viel] [a:Wasser] [v:trinken].', 'Doktor çok su içmem gerektiğini söylüyor.']] },
        ),
        warn('Türkçedeki "gelmemelisin" `Du musst nicht kommen` **değildir**! O "gelmek zorunda değilsin" demektir. "Gelmemelisin, gelmen yasak" = `Du darfst nicht kommen.`'),
      ),
      sec(
        'wollen mi, möchten mi?',
        cmp(
          { title: '`wollen` = istemek (kesin, plan)', ex: [['[s:Wir] [v:wollen] [a:ein Auto] [v:kaufen].', 'Bir araba almak istiyoruz.']] },
          { title: '`möchten` = istemek (kibar)', ex: [['[s:Ich] [v:möchte] [a:einen Kaffee], bitte.', 'Bir kahve istiyorum, lütfen.']] },
        ),
        warn('Dükkânda, restoranda `Ich will …` deme – kaba gelir. `Ich möchte …` söyle.'),
      ),
      sec(
        'Mastar olmadan',
        p('Anlam belliyse asıl fiil söylenmeyebilir:'),
        ex(
          ['[s:Ich] [v:kann] [a:Deutsch].', 'Almanca biliyorum.', '`sprechen` söylenmez.'],
          ['[s:Ich] [v:muss] [t:nach Hause].', 'Eve gitmem lazım.', '`gehen` söylenmez.'],
          ['[s:Ich] [v:mag] [a:Tee].', 'Çayı severim.'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich kann kochen gut.', '[s:Ich] [v:kann] [t:gut] [v:kochen].', 'Mastar en sona gider.'],
          ['Er kannt schwimmen.', '[s:Er] [v:kann] [v:schwimmen].', '`er` ile modal fiil ek almaz.'],
          ['Ich muss zu arbeiten.', '[s:Ich] [v:muss] [v:arbeiten].', 'Modal fiilden sonra `zu` gelmez.'],
          ['Ich kann gut kocht.', '[s:Ich] [v:kann] [t:gut] [v:kochen].', 'İkinci fiil çekilmez, mastar kalır.'],
          ['Hier musst du nicht rauchen.', '[t:Hier] [v:darfst] [s:du] [n:nicht] [v:rauchen].', '"Yasak" demek için `nicht dürfen`. `nicht müssen` = zorunda değil.'],
        ),
      ),
    ],
    confuse: [
      { id: 'cumle-koprusu', why: 'Modal fiil 2. yerde, mastar en sonda: bir cümle köprüsü.' },
      { id: 'kibar-rica', why: '`könnte`: kibar rica.' },
      { id: 'prateritum', why: 'Geçmiş: `konnte, musste, wollte`.' },
      { id: 'tahmin', why: '`muss, dürfte, könnte` ile tahmin.' },
    ],
    lessons: ['a1-koennen', 'a1-muessen', 'a1-wollen', 'a1-duerfen', 'a1-moechte', 'a1-satzklammer', 'b1-modal-praet'],
    known: ['soll', 'sollen', 'möchtet'],
    keywords: ['Modalverben', 'können', 'müssen', 'dürfen', 'wollen', 'möchten', 'sollen', 'mögen', 'yasak', 'zorunda'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'ayrilabilen',
    cat: 'fiil',
    level: 'A2',
    title: 'Ayrılabilen fiiller: anrufen, aufstehen …',
    de: 'Trennbare Verben',
    short: 'Ön eki ayrılan fiiller: Ich rufe dich an. Ön ek cümlenin sonuna gider; yan cümlede ve mastarda bitişik kalır.',
    key: [
      'Ana cümlede ön ek **en sona** gider: `anrufen` → `[s:Ich] [v:rufe] [a:dich] [t:morgen] [v:an].`',
      'Ön ek **vurguludur**: **an**rufen, **auf**stehen, **ein**kaufen.',
      'Yan cümlede, modal fiille ve Futur\'da fiil **bitişik** kalır: `…, weil ich früh aufstehe.` – `Ich muss früh aufstehen.`',
      'Partizip II\'de **ge** ortaya girer: `an·ge·rufen`, `ein·ge·kauft`.',
    ],
    sections: [
      sec(
        'Ayrılabilen fiil nedir?',
        p('Bazı fiillerin önünde küçük bir **ön ek** vardır: `an·rufen`, `auf·stehen`, `ein·kaufen`. Bu ön ek fiilin anlamını değiştirir: `stehen` (ayakta durmak) – `aufstehen` (kalkmak). Ana cümlede ön ek fiilden **ayrılır** ve cümlenin **sonuna** gider.'),
        ex(
          ['[s:Ich] [v:stehe] [t:um sechs Uhr] [v:auf].', 'Saat altıda kalkarım.'],
          ['[s:Ich] [v:rufe] [a:dich] [t:morgen] [v:an].', 'Seni yarın ararım.'],
          ['[s:Wir] [v:kaufen] [t:im Supermarkt] [v:ein].', 'Süpermarkette alışveriş yapıyoruz.'],
        ),
      ),
      sec(
        'Ana cümlede: ön ek en sonda',
        table(
          ['1. yer', '2. yer: fiil', 'orta', 'en son: ön ek'],
          [
            ['[s:Ich]', '[v:rufe]', '[a:meine Mutter] [t:jeden Tag]', '[v:an].'],
            ['[s:Der Zug]', '[v:fährt]', '[t:um acht Uhr]', '[v:ab].'],
            ['[t:Abends]', '[v:sehe]', '[s:ich] [t:gern]', '[v:fern].'],
          ],
          { layout: 'slots', hl: [1, 3], deCols: [0, 1, 2, 3] },
        ),
        rule('Bu da bir **cümle köprüsüdür**: çekimli fiil 2. yerde, ön ek en sonda. Soruda da böyledir: `[v:Kommst] [s:du] [t:heute] [v:mit]?`'),
      ),
      sec(
        'Ne zaman ayrılmaz?',
        list(
          'Modal fiille (mastar): `[s:Ich] [v:muss] [t:morgen] [t:früh] [v:aufstehen].`',
          'Yan cümlede: `[s:Ich] [v:bin] [t:müde], [k:weil] [s:ich] [t:früh] [v:aufstehe].`',
          'Futur\'da: `[s:Ich] [v:werde] [a:dich] [v:anrufen].`',
          'Perfekt\'te **ge** ortaya girer: `[s:Ich] [v:habe] [a:dich] [v:angerufen].`',
          '`zu` ile **zu** ortaya girer: `[s:Ich] [v:habe] [n:keine] [a:Zeit], [v:einzukaufen].`',
        ),
        ex(['[s:Ich] [v:will] [a:dich] [t:heute] [v:anrufen].', 'Seni bugün aramak istiyorum.'], ['[s:Ich] [v:habe] [t:gestern] [v:eingekauft].', 'Dün alışveriş yaptım.']),
      ),
      sec(
        'Sık ön ekler ve anlamları',
        table(
          ['ön ek', 'fikir', 'fiil', 'Türkçe'],
          [
            ['an', 'temas, başlamak', 'anrufen', 'telefonla aramak'],
            ['auf', 'yukarı, açmak', 'aufstehen, aufmachen', 'kalkmak, açmak'],
            ['aus', 'dışarı, bitirmek', 'aussteigen, ausmachen', 'inmek, kapatmak (ışık)'],
            ['ein', 'içeri', 'einsteigen, einkaufen', 'binmek, alışveriş yapmak'],
            ['mit', 'birlikte', 'mitkommen, mitbringen', 'birlikte gelmek, getirmek'],
            ['zu', 'kapamak', 'zumachen', 'kapatmak'],
            ['ab', 'ayrılmak', 'abfahren, abholen', 'hareket etmek, gidip almak'],
            ['zurück', 'geri', 'zurückkommen', 'geri gelmek'],
            ['fern', 'uzak', 'fernsehen', 'televizyon izlemek'],
          ],
          { deCols: [0, 2] },
        ),
        tip('Ön ekin anlamını bilirsen yeni fiilleri tahmin edebilirsin: `ein` = içeri → `einsteigen` = (araca) binmek; `aus` = dışarı → `aussteigen` = inmek.'),
      ),
      sec(
        'Ayrılmayan ön ekler',
        p('`be-, ver-, er-, ent-, emp-, zer-, ge-, miss-` ile başlayan fiiller **hiç ayrılmaz**. Bu ön ekler **vurgusuzdur**.'),
        ex(
          ['[s:Ich] [v:verstehe] [a:das] [n:nicht].', 'Bunu anlamıyorum.'],
          ['[s:Wir] [v:besuchen] [a:Oma].', 'Nineyi ziyaret ediyoruz.'],
          ['[s:Er] [v:bezahlt] [a:die Rechnung].', 'Faturayı ödüyor.'],
        ),
        rule('Vurgu ön ekteyse (**an**rufen) fiil ayrılır. Vurgu fiildeyse (ver**ste**hen) ayrılmaz.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich anrufe dich morgen.', '[s:Ich] [v:rufe] [a:dich] [t:morgen] [v:an].', 'Ana cümlede ön ek en sona gider.'],
          ['Ich stehe auf um sechs Uhr.', '[s:Ich] [v:stehe] [t:um sechs Uhr] [v:auf].', 'Ön ek cümlenin **en sonuna** gider, ortada kalmaz.'],
          ['Ich muss morgen früh auf stehen.', '[s:Ich] [v:muss] [t:morgen] [t:früh] [v:aufstehen].', 'Mastarda ön ek ve fiil **bitişik** yazılır.'],
          ['Ich bin müde, weil ich früh stehe auf.', '[s:Ich] [v:bin] [t:müde], [k:weil] [s:ich] [t:früh] [v:aufstehe].', 'Yan cümlede fiil birleşir ve en sona gider.'],
        ),
      ),
    ],
    confuse: [
      { id: 'partizip2', why: 'Perfekt: `angerufen`, `eingekauft`.' },
      { id: 'cumle-koprusu', why: 'Ön ek en sonda: bir cümle köprüsü.' },
      { id: 'yan-cumle', why: 'Yan cümlede fiil bitişik ve en sonda.' },
      { id: 'zu-mastar', why: '`anzurufen`: `zu` ortaya girer.' },
    ],
    lessons: ['a2-trennbar', 'a2-tagesablauf', 'a2-telefon'],
    known: ['aufstehe', 'abfahren'],
    keywords: ['trennbare Verben', 'ayrılabilen fiil', 'ön ek', 'anrufen', 'aufstehen', 'einkaufen', 'fernsehen'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'donuslu',
    cat: 'fiil',
    level: 'A2',
    title: 'Dönüşlü fiiller: sich waschen, sich freuen',
    de: 'Reflexive Verben',
    short: 'Kişinin kendine yaptığı işler: Ich wasche mich. sich kişiye göre değişir: mich, dich, sich, uns, euch.',
    key: [
      'Dönüşlü fiillerin yanında **sich** vardır: `sich waschen` (yıkanmak), `sich freuen` (sevinmek).',
      '`sich` kişiye göre değişir: `ich … mich`, `du … dich`, `er / sie … sich`, `wir … uns`, `ihr … euch`, `sie / Sie … sich`.',
      'Türkçede çoğu zaman bir ek vardır: yıka**n**mak, giyi**n**mek. Ama bazı fiiller sadece Almancada dönüşlüdür: `sich freuen` (sevinmek).',
      'Başka bir nesne varsa `mich` yerine `mir` gelir: `[s:Ich] [v:wasche] [d:mir] [a:die Hände].`',
    ],
    sections: [
      sec(
        'Dönüşlü fiil nedir?',
        p('Bazı işleri kişi **kendine** yapar: yıkanmak = kendini yıkamak. Almancada bunu **sich** (kendini) kelimesiyle söyleriz.'),
        cmp(
          { title: 'Kendine', ex: [['[s:Ich] [v:wasche] [a:mich].', 'Yıkanıyorum. (Kendimi yıkıyorum.)']] },
          { title: 'Başkasına', ex: [['[s:Ich] [v:wasche] [a:das Kind].', 'Çocuğu yıkıyorum.']] },
        ),
      ),
      sec(
        'sich kişiye göre değişir',
        table(
          ['kişi', 'dönüşlü zamir', 'örnek'],
          [
            ['ich', 'mich', '[s:Ich] [v:freue] [a:mich].'],
            ['du', 'dich', '[s:Du] [v:freust] [a:dich].'],
            ['er / sie / es', 'sich', '[s:Er] [v:freut] [a:sich].'],
            ['wir', 'uns', '[s:Wir] [v:freuen] [a:uns].'],
            ['ihr', 'euch', '[s:Ihr] [v:freut] [a:euch].'],
            ['sie / Sie', 'sich', '[s:Sie] [v:freuen] [a:sich].'],
          ],
          { deCols: [0, 1, 2] },
        ),
        rule('`sich` sadece **er / sie / es** ve **sie / Sie** için kullanılır. `ich` ile `mich`, `du` ile `dich` gelir.'),
      ),
      sec(
        'Türkçede dönüşlü olmayanlar',
        p('Bu fiiller Almancada dönüşlüdür ama Türkçede değildir. `sich` ile birlikte ezberle:'),
        table(
          ['Almanca', 'Türkçe'],
          [
            ['sich freuen', 'sevinmek'],
            ['sich erinnern (an)', 'hatırlamak'],
            ['sich interessieren (für)', 'ilgilenmek'],
            ['sich ärgern', 'kızmak'],
            ['sich setzen', 'oturmak'],
            ['sich fühlen', 'hissetmek'],
            ['sich treffen', 'buluşmak'],
            ['sich ausruhen', 'dinlenmek'],
            ['sich entschuldigen', 'özür dilemek'],
          ],
          { deCols: [0] },
        ),
        tip('Sözlükte bu fiiller `sich` ile birlikte yazılır: `sich freuen`. Fiili hep `sich` ile ezberle.'),
      ),
      sec(
        'mich mi, mir mi?',
        p('Cümlede başka bir nesne (Akkusativ) varsa, dönüşlü zamir **Dativ** olur: `mich → mir`, `dich → dir`. `sich, uns, euch` aynı kalır.'),
        cmp(
          { title: 'Tek nesne: mich', ex: [['[s:Ich] [v:wasche] [a:mich].', 'Yıkanıyorum.']] },
          {
            title: 'İkinci nesne var: mir',
            ex: [
              ['[s:Ich] [v:wasche] [d:mir] [a:die Hände].', 'Ellerimi yıkıyorum.'],
              ['[s:Ich] [v:putze] [d:mir] [a:die Zähne].', 'Dişlerimi fırçalıyorum.'],
            ],
          },
        ),
        rule('Vücut parçalarında Almanca çoğu zaman `mein` değil, `mir … die` kullanır: `Ich wasche mir die Hände.` (Ellerimi yıkıyorum.)'),
      ),
      sec(
        'Cümledeki yeri ve Perfekt',
        p('`sich` çoğu zaman **çekimli fiilden hemen sonra** gelir. Özne fiilden sonraysa `sich` özneden sonra gelir.'),
        ex(
          ['[s:Ich] [v:freue] [a:mich] [t:sehr].', 'Çok seviniyorum.'],
          ['[t:Morgen] [v:treffen] [s:wir] [a:uns] [t:im Café].', 'Yarın kafede buluşuyoruz.'],
          ['[s:Ich] [v:habe] [a:mich] [t:schnell] [v:angezogen].', 'Hızlıca giyindim.'],
        ),
        rule('Dönüşlü fiiller Perfekt\'te hep **haben** alır: `Ich habe mich gefreut.`'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich freue.', '[s:Ich] [v:freue] [a:mich].', '`sich freuen` dönüşlüdür: `mich` eksik.'],
          ['Ich wasche sich.', '[s:Ich] [v:wasche] [a:mich].', '`ich` ile `mich`. `sich` sadece `er, sie, es` ve `sie, Sie` için.'],
          ['Ich bin mich gefreut.', '[s:Ich] [v:habe] [a:mich] [v:gefreut].', 'Dönüşlü fiiller Perfekt\'te `haben` alır.'],
          ['Wir treffen sich morgen.', '[s:Wir] [v:treffen] [a:uns] [t:morgen].', '`wir` ile `uns`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'zamirler', why: '`mich – mir`, `dich – dir`: şahıs zamirleri.' },
      { id: 'edatli-fiil', why: '`sich freuen auf / über`, `sich interessieren für`.' },
      { id: 'perfekt', why: 'Dönüşlü fiiller Perfekt\'te `haben` alır.' },
    ],
    lessons: ['a2-reflexiv', 'a2-tagesablauf', 'a2-pronomen'],
    known: ['ausruhen', 'angezogen', 'gefreut'],
    keywords: ['reflexive Verben', 'dönüşlü fiil', 'sich', 'mich', 'sich freuen', 'sich waschen'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'emir',
    cat: 'fiil',
    level: 'A1',
    title: 'Emir ve rica: Komm! Kommen Sie!',
    de: 'Der Imperativ',
    short: 'Birinden bir şey isterken: du, ihr ve Sie için üç biçim. Fiil başta; bitte ile kibar.',
    key: [
      'Üç biçim var: `du` → `[v:Komm]!` – `ihr` → `[v:Kommt]!` – `Sie` → `[v:Kommen] [s:Sie]!`',
      '`du` biçimi: `du kommst` → `du` ve **-st** düşer → `Komm!`',
      '`Sie` biçiminde `Sie` **fiilden sonra** gelir: `[v:Warten] [s:Sie] bitte [t:hier].`',
      '`bitte` emri ricaya çevirir: `[v:Hilf] [d:mir] bitte!`',
    ],
    sections: [
      sec(
        'Emir ne zaman kullanılır?',
        p('Emir kipi (**Imperativ**) birinden bir şey **isterken**, **rica ederken**, **yol tarif ederken** ya da **tavsiye verirken** kullanılır. Türkçedeki gel, gelin, geliniz gibi.'),
        ex(['[v:Komm] [t:schnell]!', 'Çabuk gel!'], ['[v:Warten] [s:Sie] bitte [t:hier].', 'Lütfen burada bekleyin.'], ['[v:Trink] [t:viel] [a:Wasser]!', 'Çok su iç!']),
      ),
      sec(
        'Üç biçim: du, ihr, Sie',
        table(
          ['kime?', 'nasıl yapılır?', 'örnek'],
          [
            ['du (sen)', 'du biçimi, sonundaki -st ve du düşer', '[v:Komm]! [v:Mach]! [v:Trink]!'],
            ['ihr (siz, birkaç kişi)', 'ihr biçimi, ihr düşer', '[v:Kommt]! [v:Macht]! [v:Trinkt]!'],
            ['Sie (siz, resmî)', 'Sie biçimi + Sie', '[v:Kommen] [s:Sie]! [v:Machen] [s:Sie]!'],
          ],
          { deCols: [2] },
        ),
        steps('`du` biçimini al: `du kommst`', '`du` kelimesini ve **-st** ekini at: `komm`', 'Sona ünlem işareti koy: `Komm!`'),
        tip('`wir` için de bir biçim var: `[v:Gehen] [s:wir]!` (Hadi gidelim!)'),
      ),
      sec(
        'du biçiminde dikkat',
        list(
          '**e → i** değişen fiiller değişimi **korur**: `du gibst → Gib!`, `du nimmst → Nimm!`, `du sprichst → Sprich!`, `du liest → Lies!`',
          '**a → ä** değişen fiiller **noktasız** olur: `du fährst → Fahr!`, `du schläfst → Schlaf!`',
          'Kök **-t, -d** ile bitiyorsa sona **-e** gelir: `Warte!`, `Arbeite!`',
          '`sein` düzensizdir: `Sei leise!` (Sessiz ol!) – `Seid leise!` – `Seien Sie leise!`',
        ),
      ),
      sec(
        'Ayrılabilen ve dönüşlü fiiller',
        ex(
          ['[v:Ruf] [a:mich] [t:morgen] [v:an]!', 'Yarın beni ara!', 'Ön ek en sonda.'],
          ['[v:Mach] bitte [a:das Fenster] [v:zu]!', 'Lütfen pencereyi kapat!'],
          ['[v:Setz] [a:dich]!', 'Otur!'],
          ['[v:Setzen] [s:Sie] [a:sich] bitte!', 'Lütfen oturun!'],
        ),
      ),
      sec(
        'Emir mi, rica mı?',
        p('Emir kipi sert gelebilir. Yumuşatmak için `bitte` ekle. Yabancılarla ve resmî yerlerde **Sie** biçimini ya da **soru** biçimini kullan.'),
        ex(
          ['[v:Geben] [s:Sie] [d:mir] bitte [a:das Formular].', 'Lütfen bana formu verin.'],
          ['[v:Können] [s:Sie] [d:mir] bitte [v:helfen]?', 'Bana yardım edebilir misiniz lütfen?', 'Soru biçimi daha kibardır.'],
        ),
        tip('`mal` ve `doch` da emri yumuşatır: `Komm mal her!` (Bir gelsene!) – `Setz dich doch!` (Otursana!)'),
        p('Tariflerde, kılavuzlarda ve tabelalarda emir yerine çoğu zaman **mastar** kullanılır: `Bitte nicht rauchen.` (Lütfen sigara içmeyin.)'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Kommst!', '[v:Komm]!', '`du` biçiminde **-st** düşer.'],
          ['Du komm!', '[v:Komm]!', '`du` biçiminde `du` söylenmez.'],
          ['Fähr langsam!', '[v:Fahr] [t:langsam]!', '**a → ä** değişimi emirde olmaz: `Fahr!`'],
          ['Kommen bitte!', '[v:Kommen] [s:Sie] bitte!', '`Sie` biçiminde `Sie` eksik olamaz.'],
          ['Gebe mir das Buch!', '[v:Gib] [d:mir] [a:das Buch]!', '**e → i**: `du gibst` → `Gib!`'],
        ),
      ),
    ],
    confuse: [
      { id: 'kibar-rica', why: '`Könnten Sie …?`: emirden daha kibar.' },
      { id: 'du-sie', why: 'Kime `du`, kime `Sie`?' },
      { id: 'ayrilabilen', why: '`Ruf mich an!`: ön ek en sonda.' },
    ],
    lessons: ['a1-weg'],
    known: ['sich', 'komm', 'kommt', 'mach', 'macht', 'machen', 'trink', 'trinkt', 'gib', 'nimm', 'sprich', 'lies', 'fahr', 'schlaf', 'warte', 'arbeite', 'sei', 'seid', 'seien', 'leise', 'ruf', 'setz', 'setzen', 'hilf'],
    keywords: ['Imperativ', 'emir', 'rica', 'Komm', 'Kommen Sie', 'bitte', 'Sei'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'edatli-fiil',
    cat: 'fiil',
    level: 'B1',
    title: 'Edatlı fiiller: warten auf, denken an',
    de: 'Verben mit Präpositionen',
    short: 'Bazı fiiller sabit bir edatla kullanılır: warten auf, sich freuen auf / über. Edat ve hâl fiille birlikte ezberlenir.',
    key: [
      'Bazı fiiller **sabit bir edat** ister: `warten auf` (beklemek), `denken an` (düşünmek), `sich interessieren für` (ilgilenmek).',
      'Edat Türkçeye çevrilmez, **fiille birlikte** ezberlenir: `warten auf` + Akkusativ.',
      'Soru: kişi için `Auf wen …?`, şey için `Worauf …?`',
      'Cevapta şey için `darauf`, `daran`, `dafür` kullanılır: `Ich warte darauf.`',
    ],
    sections: [
      sec(
        'Edatlı fiil nedir?',
        p('Türkçede "otobüs**ü** beklemek" deriz: fiil bir ek ister. Almancada fiil bunun yerine bir **edat** ister: `warten auf den Bus`. Edatın kendi anlamı burada önemli değildir; fiille birlikte bir **kalıp** olarak öğrenilir.'),
        ex(
          ['[s:Ich] [v:warte] [a:auf den Bus].', 'Otobüsü bekliyorum.'],
          ['[s:Ich] [v:denke] [a:an dich].', 'Seni düşünüyorum.'],
          ['[s:Er] [v:interessiert] [a:sich] [a:für Politik].', 'Siyasetle ilgileniyor.'],
        ),
      ),
      sec(
        'En önemli edatlı fiiller',
        table(
          ['fiil', 'edat + hâl', 'Türkçe', 'örnek'],
          [
            ['warten', 'auf + Akkusativ', '-i beklemek', '[s:Ich] [v:warte] [a:auf den Bus].'],
            ['denken', 'an + Akkusativ', '-i düşünmek', '[s:Ich] [v:denke] [a:an dich].'],
            ['sich freuen', 'auf + Akkusativ', '-i dört gözle beklemek', '[s:Ich] [v:freue] [a:mich] [a:auf den Urlaub].'],
            ['sich freuen', 'über + Akkusativ', '-e sevinmek', '[s:Ich] [v:freue] [a:mich] [a:über das Geschenk].'],
            ['sich interessieren', 'für + Akkusativ', '-le ilgilenmek', '[s:Ich] [v:interessiere] [a:mich] [a:für Musik].'],
            ['Angst haben', 'vor + Dativ', '-den korkmak', '[s:Ich] [v:habe] [a:Angst] [d:vor dem Hund].'],
            ['sprechen', 'mit + Dativ', 'ile konuşmak', '[s:Ich] [v:spreche] [d:mit meinem Chef].'],
            ['sprechen', 'über + Akkusativ', 'hakkında konuşmak', '[s:Wir] [v:sprechen] [a:über das Problem].'],
            ['sich kümmern', 'um + Akkusativ', '-e bakmak, ilgilenmek', '[s:Ich] [v:kümmere] [a:mich] [a:um meine Mutter].'],
            ['teilnehmen', 'an + Dativ', '-e katılmak', '[s:Ich] [v:nehme] [d:an dem Kurs] [v:teil].'],
            ['sich erinnern', 'an + Akkusativ', '-i hatırlamak', '[s:Ich] [v:erinnere] [a:mich] [a:an den Urlaub].'],
            ['bitten', 'um + Akkusativ', '-i rica etmek', '[s:Ich] [v:bitte] [a:dich] [a:um Hilfe].'],
            ['träumen', 'von + Dativ', '-i hayal etmek', '[s:Ich] [v:träume] [d:von einem Haus].'],
          ],
          { deCols: [0, 3] },
        ),
        tip('Fiili hep edatı ve hâliyle birlikte ezberle: "warten auf + Akkusativ". Kelime kartına böyle yaz.'),
      ),
      sec(
        'sich freuen auf mı, über mi?',
        cmp(
          { title: '`auf` = gelecekteki bir şeyi dört gözle beklemek', ex: [['[s:Ich] [v:freue] [a:mich] [a:auf das Wochenende].', 'Hafta sonunu dört gözle bekliyorum.']] },
          { title: '`über` = olmuş bir şeye sevinmek', ex: [['[s:Ich] [v:freue] [a:mich] [a:über deinen Brief].', 'Mektubuna sevindim.']] },
        ),
      ),
      sec(
        'Nasıl sorulur? Worauf? Auf wen?',
        cmp(
          {
            title: 'Kişi: edat + `wen` / `wem`',
            ex: [
              ['[k:Auf wen] [v:wartest] [s:du]? – [a:Auf meine Tochter].', 'Kimi bekliyorsun? – Kızımı.'],
              ['[k:Mit wem] [v:sprichst] [s:du]?', 'Kiminle konuşuyorsun?'],
            ],
          },
          {
            title: 'Şey: `wo(r)-` + edat',
            ex: [
              ['[k:Worauf] [v:wartest] [s:du]? – [a:Auf den Bus].', 'Neyi bekliyorsun? – Otobüsü.'],
              ['[k:Woran] [v:denkst] [s:du]?', 'Ne düşünüyorsun?'],
            ],
          },
        ),
        rule('Edat ünlüyle başlıyorsa araya **r** girer: `wo + auf → worauf`, `wo + an → woran`, `wo + über → worüber`. Ünsüzle başlıyorsa girmez: `wofür`, `womit`.'),
      ),
      sec(
        'Cevap: darauf, daran, dafür',
        p('Bir **şeyden** tekrar bahsederken `da(r)-` + edat kullanılır. Kişi için ise edat + zamir: `auf ihn`, `mit ihr`.'),
        ex(
          ['[v:Wartest] [s:du] [a:auf den Bus]? – Ja, [s:ich] [v:warte] [a:darauf].', 'Otobüsü mü bekliyorsun? – Evet, onu bekliyorum.'],
          ['[v:Denkst] [s:du] [a:an den Termin]? – Ja, [s:ich] [v:denke] [a:daran].', 'Randevuyu unutmadın, değil mi? – Evet, aklımda.'],
          ['[v:Wartest] [s:du] [a:auf Ali]? – Ja, [s:ich] [v:warte] [a:auf ihn].', 'Ali\'yi mi bekliyorsun? – Evet, onu bekliyorum.', 'Kişi için `auf ihn`; `darauf` değil.'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich warte den Bus.', '[s:Ich] [v:warte] [a:auf den Bus].', '`warten` edatsız kullanılmaz: `warten auf`.'],
          ['Ich denke über dich.', '[s:Ich] [v:denke] [a:an dich].', '"Seni düşünüyorum, aklımdasın" = `an dich denken`. `denken über` "hakkında fikri olmak" demektir.'],
          ['Ich interessiere mich an Musik.', '[s:Ich] [v:interessiere] [a:mich] [a:für Musik].', '`sich interessieren für`.'],
          ['Ich habe Angst von dem Hund.', '[s:Ich] [v:habe] [a:Angst] [d:vor dem Hund].', '"-den korkmak" = `Angst haben vor`. Türkçedeki "-den" seni yanıltmasın.'],
        ),
      ),
    ],
    confuse: [
      { id: 'w-sorulari', why: '`Worauf?`, `Auf wen?`: soru kelimeleri.' },
      { id: 'donuslu', why: '`sich freuen`, `sich interessieren`: dönüşlü fiiller.' },
      { id: 'edat-hal', why: 'Hangi edattan sonra hangi hâl?' },
    ],
    lessons: ['b1-verb-praep', 'b1-wo-da'],
    known: ['teil', 'teilnehmen'],
    keywords: ['Verben mit Präpositionen', 'edatlı fiil', 'warten auf', 'denken an', 'worauf', 'darauf', 'sich freuen auf'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'zu-mastar',
    cat: 'fiil',
    level: 'B1',
    title: 'zu + mastar: Deutsch zu lernen, um … zu',
    de: 'Infinitiv mit zu',
    short: 'Bazı fiil ve kalıplardan sonra mastar zu ile gelir ve en sona gider: Ich habe vergessen, dich anzurufen.',
    key: [
      '`zu` + mastar **en sona** gider: `[s:Ich] [v:habe] [v:vergessen], [a:dich] [v:anzurufen].`',
      'Ayrılabilen fiilde `zu` **ortaya** girer: `an·zu·rufen`, `auf·zu·stehen`.',
      'Modal fiillerden sonra `zu` **gelmez**: `Ich muss arbeiten.`',
      '`um … zu` = **… için** (amaç): `Ich lerne Deutsch, um hier zu arbeiten.`',
    ],
    sections: [
      sec(
        'zu + mastar ne zaman?',
        list(
          'Bazı fiillerden sonra: `versuchen` (denemek), `vergessen` (unutmak), `anfangen` (başlamak), `aufhören` (bırakmak), `hoffen` (ummak).',
          'Bazı kalıplardan sonra: `Es ist wichtig, …` (… önemli), `Ich habe keine Zeit, …`, `Ich habe Lust, …`, `Es macht Spaß, …`',
          '`um … zu`, `ohne … zu`, `statt … zu` ile.',
        ),
        ex(
          ['[s:Ich] [v:versuche], [t:früh] [v:aufzustehen].', 'Erken kalkmaya çalışıyorum.'],
          ['[s:Es] [v:ist] [t:wichtig], [a:Deutsch] [v:zu lernen].', 'Almanca öğrenmek önemli.'],
          ['[s:Ich] [v:habe] [n:keine] [a:Zeit], [t:ins Kino] [v:zu gehen].', 'Sinemaya gitmeye vaktim yok.'],
        ),
      ),
      sec(
        'Nasıl kurulur?',
        steps('Ana cümleyi kur: `Ich hoffe`', 'Virgül koy.', 'Geri kalanı yaz; en sona `zu` + mastar: `…, dich bald zu sehen.`'),
        table(
          ['ana cümle', 'orta', 'en son: zu + mastar'],
          [
            ['[s:Ich] [v:hoffe],', '[a:dich] [t:bald]', '[v:zu sehen].'],
            ['[s:Es] [v:macht] [a:Spaß],', '[t:mit Kindern]', '[v:zu spielen].'],
            ['[s:Ich] [v:habe] [v:vergessen],', '[a:dich]', '[v:anzurufen].'],
          ],
          { layout: 'slots', hl: [2], deCols: [0, 1, 2] },
        ),
        rule('zu + mastar kısmının **öznesi yoktur**. Kimin yaptığı ana cümleden anlaşılır.'),
      ),
      sec(
        'Ayrılabilen fiillerde zu ortada',
        table(
          ['mastar', 'zu ile'],
          [
            ['anrufen', 'an{zu}rufen'],
            ['aufstehen', 'auf{zu}stehen'],
            ['einkaufen', 'ein{zu}kaufen'],
            ['mitkommen', 'mit{zu}kommen'],
            ['anfangen', 'an{zu}fangen'],
          ],
          { deCols: [0, 1] },
        ),
        rule('Ön ek + **zu** + fiil, tek kelime: `an·zu·rufen`.'),
      ),
      sec(
        'zu gelmeyen yerler',
        list(
          'Modal fiillerden sonra: `Ich muss arbeiten.` – `Ich kann schwimmen.`',
          'Futur\'da `werden`den sonra: `Ich werde kommen.`',
          '`lassen`, `gehen`, `bleiben` ve çoğu zaman `lernen`den sonra: `Ich gehe einkaufen.` – `Ich lerne schwimmen.`',
        ),
        warn('`Ich muss zu arbeiten.` en sık hatalardan biridir. Modal fiilden sonra **asla** `zu` gelmez.'),
      ),
      sec(
        'um … zu, ohne … zu, statt … zu',
        cmp(
          { title: '`um … zu` = … için (amaç)', ex: [['[s:Ich] [v:lerne] [a:Deutsch], [k:um] [t:in Deutschland] [v:zu arbeiten].', 'Almanya\'da çalışmak için Almanca öğreniyorum.']] },
          { title: '`ohne … zu` = …meden', ex: [['[s:Er] [v:geht], [k:ohne] [a:Tschüss] [v:zu sagen].', 'Hoşça kal demeden gidiyor.']] },
          { title: '`statt … zu` = …mek yerine', ex: [['[k:Statt] [v:zu arbeiten], [v:schläft] [s:er].', 'Çalışmak yerine uyuyor.']] },
        ),
        tip('`um … zu` ile `damit` farkı: özne aynıysa `um … zu`, farklıysa `damit`. Ayrıntılar **Amaç: damit ve um … zu** konusunda.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich muss zu arbeiten.', '[s:Ich] [v:muss] [v:arbeiten].', 'Modal fiilden sonra `zu` gelmez.'],
          ['Ich habe vergessen, zu anrufen dich.', '[s:Ich] [v:habe] [v:vergessen], [a:dich] [v:anzurufen].', '`zu` ortaya girer ve mastar en sona gider.'],
          ['Es ist wichtig, ich lerne Deutsch.', '[s:Es] [v:ist] [t:wichtig], [a:Deutsch] [v:zu lernen].', 'Bu kalıptan sonra `zu` + mastar gelir.'],
          ['Ich lerne Deutsch, um ich in Deutschland arbeite.', '[s:Ich] [v:lerne] [a:Deutsch], [k:um] [t:in Deutschland] [v:zu arbeiten].', '`um … zu` kısmında özne yoktur; fiil `zu` ile en sonda.'],
        ),
      ),
    ],
    confuse: [
      { id: 'modal', why: 'Modal fiillerden sonra `zu` yok.' },
      { id: 'amac', why: '`um … zu` ve `damit`: amaç bildiren cümleler.' },
      { id: 'ayrilabilen', why: '`anzurufen`: `zu` ön ekten sonra gelir.' },
    ],
    lessons: ['b1-zu-inf', 'b1-damit', 'b2-sodass'],
    known: ['Spaß', 'anfangen', 'mitzukommen', 'anzufangen'],
    keywords: ['zu', 'Infinitiv mit zu', 'mastar', 'um zu', 'ohne zu', 'statt zu', 'anzurufen'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'lassen',
    cat: 'fiil',
    level: 'B1+',
    title: 'lassen: bırakmak ve yaptırmak',
    de: 'Das Verb lassen',
    short: 'lassen hem "bırakmak" hem "yaptırmak" demektir: Ich lasse mein Auto reparieren. = Arabamı tamir ettiriyorum.',
    key: [
      '`lassen` + mastar = **yaptırmak**: `[s:Ich] [v:lasse] [a:mein Auto] [v:reparieren].` (Arabamı tamir ettiriyorum.)',
      '`lassen` = **bırakmak**: `[s:Ich] [v:lasse] [a:den Schlüssel] [t:zu Hause].` (Anahtarı evde bırakıyorum.)',
      '`lassen` = **izin vermek**: `[s:Sie] [v:lässt] [a:die Kinder] [t:lange] [v:spielen].`',
      '`Lass uns …!` = **Hadi …!**: `Lass uns gehen!` (Hadi gidelim!)',
    ],
    sections: [
      sec(
        'Türkçedeki -dır / -tir eki',
        p('Türkçede bir işi **başkasına yaptırdığımızı** bir ekle söyleriz: kes**tir**mek, tamir et**tir**mek. Almancada bunun için **lassen** + mastar kullanılır.'),
        cmp(
          { title: 'Kendim yapıyorum', ex: [['[s:Ich] [v:repariere] [a:das Auto].', 'Arabayı (kendim) tamir ediyorum.']] },
          { title: 'Başkasına yaptırıyorum', ex: [['[s:Ich] [v:lasse] [a:das Auto] [v:reparieren].', 'Arabayı tamir ettiriyorum.']] },
        ),
      ),
      sec(
        'Nasıl kurulur?',
        table(
          ['1. yer', '2. yer: lassen', 'orta', 'en son: mastar'],
          [
            ['[s:Ich]', '[v:lasse]', '[a:mein Auto]', '[v:reparieren].'],
            ['[s:Sie]', '[v:lässt]', '[d:sich] [a:die Haare]', '[v:schneiden].'],
            ['[t:Morgen]', '[v:lasse]', '[s:ich] [a:die Wohnung]', '[v:putzen].'],
          ],
          { layout: 'slots', hl: [1, 3], deCols: [0, 1, 2, 3] },
        ),
        table(
          ['kişi', 'lassen'],
          [
            ['ich', 'lasse'],
            ['du', 'l{ä}sst'],
            ['er / sie / es', 'l{ä}sst'],
            ['wir', 'lassen'],
            ['ihr', 'lasst'],
            ['sie / Sie', 'lassen'],
          ],
          { deCols: [0, 1] },
        ),
        rule('`du` ve `er / sie / es` ile **a → ä**: `du lässt`, `er lässt`. Mastardan sonra `zu` **gelmez**.'),
      ),
      sec(
        'lassen\'in dört anlamı',
        list(
          '**Yaptırmak**: `Ich lasse mir die Haare schneiden.` (Saçımı kestiriyorum.)',
          '**İzin vermek**: `Meine Mutter lässt mich nicht ausgehen.` (Annem dışarı çıkmama izin vermiyor.)',
          '**Bırakmak**: `Ich lasse das Fenster offen.` (Pencereyi açık bırakıyorum.) – `Lass mich in Ruhe!` (Beni rahat bırak!)',
          '**Öneri**: `Lass uns einen Kaffee trinken!` (Hadi bir kahve içelim!)',
        ),
        ex(
          ['[s:Ich] [v:lasse] [d:mir] [a:die Haare] [v:schneiden].', 'Saçımı kestiriyorum.'],
          ['[s:Er] [v:lässt] [a:seinen Schlüssel] [t:zu Hause].', 'Anahtarını evde bırakıyor.'],
          ['[v:Lass] [a:uns] [v:gehen]!', 'Hadi gidelim!'],
        ),
      ),
      sec(
        'Geçmiş zamanda',
        p('Perfekt\'te `lassen` başka bir fiille birlikteyse Partizip yerine **mastar** kalır: iki mastar yan yana.'),
        ex(
          ['[s:Ich] [v:habe] [a:mein Auto] [v:reparieren] [v:lassen].', 'Arabamı tamir ettirdim.'],
          ['[s:Ich] [v:habe] [a:den Schlüssel] [t:zu Hause] [v:gelassen].', 'Anahtarı evde bıraktım.', 'Başka fiil yoksa normal Partizip: `gelassen`.'],
        ),
        rule('`lassen` + başka fiil → Perfekt\'te `habe … reparieren lassen`. Tek başına → `habe … gelassen`. Präteritum: `ließ`.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich lasse mein Auto zu reparieren.', '[s:Ich] [v:lasse] [a:mein Auto] [v:reparieren].', '`lassen`den sonra `zu` gelmez.'],
          ['Ich habe mein Auto reparieren gelassen.', '[s:Ich] [v:habe] [a:mein Auto] [v:reparieren] [v:lassen].', 'Başka bir fiille birlikte Partizip değil mastar: `lassen`.'],
          ['Er lasst mich nicht schlafen.', '[s:Er] [v:lässt] [a:mich] [n:nicht] [v:schlafen].', '`er lässt` – noktalı.'],
          ['Ich schneide meine Haare beim Friseur.', '[s:Ich] [v:lasse] [d:mir] [t:beim Friseur] [a:die Haare] [v:schneiden].', 'İşi başkası yapıyorsa `lassen`: kestiriyorum.'],
        ),
      ),
    ],
    confuse: [
      { id: 'modal', why: '`lassen` de modal fiil gibi mastarla kullanılır.' },
      { id: 'zu-mastar', why: '`lassen`den sonra `zu` yok.' },
      { id: 'passiv', why: 'Edilgen çatı: `Das Auto wird repariert.`' },
    ],
    lessons: ['b1p-lassen'],
    keywords: ['lassen', 'yaptırmak', 'bırakmak', 'izin vermek', 'Lass uns', '-dır -tir'],
  },
];
