// Konu anlatımı – Sıfatlar (Adjektive)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, steps, table, tip, wrong } from './build';

export const SIFAT: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'sifat-ekleri',
    cat: 'sifat',
    level: 'B1',
    title: 'Sıfat ekleri: der neue Tisch, ein neuer Tisch',
    de: 'Die Adjektivdeklination',
    short: 'İsmin önündeki sıfat ek alır: der neue Tisch, ein neuer Tisch. Fiilden sonra ek almaz: Der Tisch ist neu.',
    key: [
      'Sıfat **fiilden sonra** ek almaz: `Der Tisch ist neu.` İsmin **önünde** ek alır: `der neu{e} Tisch`.',
      '`der / die / das` sonrası sıfat ya **-e** ya da **-en** alır: `der neue Tisch`, `den neuen Tisch`.',
      '`ein` cinsiyeti göstermezse sıfat gösterir: `ein neu{er} Tisch` (der), `ein neu{es} Buch` (das).',
      'Dativ\'de ve çoğulda (artikelle) sıfat hep **-en** alır.',
    ],
    sections: [
      sec(
        'Türkçede ek yok, Almancada var',
        cmp(
          { title: 'Türkçe', text: 'yeni masa, yeni masayı, yeni masaya – "yeni" hiç değişmez.' },
          { title: 'Almanca', ex: [['der neu{e} Tisch – den neu{en} Tisch – dem neu{en} Tisch', 'yeni masa – yeni masayı – yeni masaya']] },
        ),
        p('İsmin önündeki sıfat, artikel gibi **hâle ve cinsiyete** göre ek alır. Ama fiilden sonra (`sein, werden, bleiben`) ek **almaz**.'),
        ex(['[s:Der Tisch] [v:ist] [t:neu].', 'Masa yeni.', 'Fiilden sonra: ek yok.'], ['[s:Ich] [v:kaufe] [a:einen neuen Tisch].', 'Yeni bir masa alıyorum.', 'İsmin önünde: ek var.']),
      ),
      sec(
        'der, die, das sonrası: -e ya da -en',
        table(
          ['hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['Nominativ', 'der neu{e} Tisch', 'die neu{e} Lampe', 'das neu{e} Buch', 'die neu{en} Bücher'],
            ['Akkusativ', 'den neu{en} Tisch', 'die neu{e} Lampe', 'das neu{e} Buch', 'die neu{en} Bücher'],
            ['Dativ', 'dem neu{en} Tisch', 'der neu{en} Lampe', 'dem neu{en} Buch', 'den neu{en} Büchern'],
            ['Genitiv', 'des neu{en} Tisches', 'der neu{en} Lampe', 'des neu{en} Buches', 'der neu{en} Bücher'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        rule('**-e** sadece beş yerde gelir: Nominativ tekil (`der, die, das`) ve Akkusativ dişil ve nötr (`die, das`). **Geri kalan her yerde -en.**'),
      ),
      sec(
        'ein, kein, mein sonrası',
        table(
          ['hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['Nominativ', 'ein neu{er} Tisch', 'eine neu{e} Lampe', 'ein neu{es} Buch', 'meine neu{en} Bücher'],
            ['Akkusativ', 'einen neu{en} Tisch', 'eine neu{e} Lampe', 'ein neu{es} Buch', 'meine neu{en} Bücher'],
            ['Dativ', 'einem neu{en} Tisch', 'einer neu{en} Lampe', 'einem neu{en} Buch', 'meinen neu{en} Büchern'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        rule('`ein` cinsiyeti göstermez (`ein` hem der hem das için). O zaman sıfat gösterir: der → **-er** (`ein neuer Tisch`), das → **-es** (`ein neues Buch`).'),
        tip('Sıfat, gizlenen artikelin **son harfini** alır: `der → ein neu{er}`, `das → ein neu{es}`.'),
        ex(['[s:Das] [v:ist] ein schönes Haus.', 'Bu güzel bir ev.'], ['[s:Ich] [v:wohne] [d:in einer kleinen Wohnung].', 'Küçük bir evde oturuyorum.']),
      ),
      sec(
        'Artikel yoksa',
        p('Artikel yoksa (`Kaffee`, `Milch`, çoğul) sıfat **artikelin ekini** kendisi alır:'),
        table(
          ['hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['Nominativ', 'kalt{er} Kaffee', 'kalt{e} Milch', 'kalt{es} Wasser', 'kalt{e} Getränke'],
            ['Akkusativ', 'kalt{en} Kaffee', 'kalt{e} Milch', 'kalt{es} Wasser', 'kalt{e} Getränke'],
            ['Dativ', 'mit kalt{em} Kaffee', 'mit kalt{er} Milch', 'mit kalt{em} Wasser', 'mit kalt{en} Getränken'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        ex(['[s:Ich] [v:trinke] [t:gern] [a:heißen Tee].', 'Sıcak çay içmeyi severim.']),
      ),
      sec(
        'Pratik yol: önce artikele bak',
        steps(
          'Artikel cinsiyeti ve hâli gösteriyor mu? (`der, den, dem, einem` …) → sıfat **-e** ya da **-en**.',
          '`ein` gibi göstermiyor mu? (eril ve nötr Nominativ, nötr Akkusativ) → sıfat gösterir: **-er** ya da **-es**.',
          'Artikel hiç yok mu? → sıfat artikelin ekini alır: **-er, -e, -es, -en, -em**.',
        ),
        tip('Konuşurken her eki düşünmek zor. En sık kalıpları ezberle: `einen schönen Tag!` – `mit freundlichen Grüßen` – `ein großes Problem`.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Das Auto ist neues.', '[s:Das Auto] [v:ist] [t:neu].', 'Fiilden sonra sıfat ek almaz.'],
          ['Ich kaufe ein neue Tisch.', '[s:Ich] [v:kaufe] [a:einen neuen Tisch].', 'Eril Akkusativ: `einen neuen`.'],
          ['Das ist ein schöne Haus.', '[s:Das] [v:ist] ein schönes Haus.', '`ein` + nötr: sıfat **-es** alır.'],
          ['Ich wohne in einer kleine Wohnung.', '[s:Ich] [v:wohne] [d:in einer kleinen Wohnung].', 'Dativ\'de hep **-en**.'],
          ['Er fährt mit dem rote Auto.', '[s:Er] [v:fährt] [d:mit dem roten Auto].', 'Dativ\'de sıfat hep **-en**.'],
        ),
      ),
    ],
    confuse: [
      { id: 'karsilastirma', why: '`größer, am größten`: karşılaştırma.' },
      { id: 'artikel', why: '`der, die, das` ve `ein`.' },
      { id: 'hal-genel', why: 'Hâller: Nominativ, Akkusativ, Dativ.' },
    ],
    lessons: ['b1-adjektiv', 'b1-adjektiv-ein', 'b2-partizip'],
    known: ['des', 'Büchern', 'Tisches', 'Buches', 'kalter', 'kalte', 'kaltes', 'kalten', 'kaltem', 'Getränke', 'Getränken', 'schönes'],
    keywords: ['Adjektivdeklination', 'sıfat', 'sıfat ekleri', 'neue', 'neuen', 'neuer', 'neues'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'karsilastirma',
    cat: 'sifat',
    level: 'B1',
    title: 'Karşılaştırma: größer, am größten, so … wie',
    de: 'Komparativ und Superlativ',
    short: 'daha büyük: größer als. en büyük: am größten / der größte. … kadar: so groß wie.',
    key: [
      '**Daha** …: sıfat + **-er**: `klein → klein{er}`. "-den daha" = **als**: `Ali ist größer als ich.`',
      '**En** …: `am` + sıfat + **-sten**: `am klein{sten}`. İsmin önünde: `der klein{ste} Sohn`.',
      '**… kadar**: `so … wie`: `Er ist so groß wie ich.`',
      'Düzensizler: `gut – besser – am besten`, `viel – mehr – am meisten`, `gern – lieber – am liebsten`.',
    ],
    sections: [
      sec(
        'Türkçe ile karşılaştırma',
        cmp(
          { title: 'Türkçe: ayrı kelime', text: 'Ali benden **daha** uzun. – Ali **en** uzun.' },
          { title: 'Almanca: sıfata ek', text: '`größ{er}` (daha büyük), `am größ{ten}` (en büyük).', ex: [['[s:Ali] [v:ist] [t:größer] [k:als] ich.', 'Ali benden daha uzun.']] },
        ),
      ),
      sec(
        'Nasıl yapılır?',
        table(
          ['sıfat', 'daha …', 'en …'],
          [
            ['klein', 'klein{er}', 'am klein{sten}'],
            ['schnell', 'schnell{er}', 'am schnell{sten}'],
            ['billig', 'billig{er}', 'am billig{sten}'],
            ['alt', '{ä}lt{er}', 'am {ä}lt{esten}'],
            ['jung', 'j{ü}ng{er}', 'am j{ü}ng{sten}'],
            ['groß', 'gr{ö}ß{er}', 'am gr{ö}ß{ten}'],
            ['warm', 'w{ä}rm{er}', 'am w{ä}rm{sten}'],
            ['teuer', 'teur{er}', 'am teuer{sten}'],
            ['hoch', 'h{ö}her', 'am h{ö}ch{sten}'],
          ],
          { deCols: [0, 1, 2] },
        ),
        list(
          'Tek heceli sıfatların çoğunda **a, o, u → ä, ö, ü**: `alt → älter`, `groß → größer`, `jung → jünger`.',
          'Sonu **-t, -d, -z** ise "en" biçimi **-esten**: `am ältesten`, `am kältesten`.',
          '`teuer → teurer`: ortadaki **e** düşer. `hoch → höher`: **c** düşer.',
        ),
      ),
      sec(
        'Düzensizler',
        table(
          ['sıfat', 'daha …', 'en …', 'Türkçe'],
          [
            ['gut', 'besser', 'am besten', 'iyi'],
            ['viel', 'mehr', 'am meisten', 'çok'],
            ['gern', 'lieber', 'am liebsten', 'severek'],
            ['nah', 'näher', 'am nächsten', 'yakın'],
          ],
          { deCols: [0, 1, 2] },
        ),
        ex(['[s:Ich] [v:trinke] [t:lieber] [a:Tee] [k:als] [a:Kaffee].', 'Çayı kahveye tercih ederim.'], ['[s:Deine Suppe] [v:schmeckt] [t:am besten].', 'En lezzetlisi senin çorban.'], ['[s:Ich] [v:habe] [a:mehr Zeit] [k:als] du.', 'Senden daha çok vaktim var.']),
      ),
      sec(
        'als mı, wie mı?',
        cmp(
          { title: '`als` = -den daha (farklı)', ex: [['[s:Anna] [v:ist] [t:älter] [k:als] Lisa.', 'Anna, Lisa\'dan daha büyük.']] },
          { title: '`so … wie` = … kadar (aynı)', ex: [['[s:Anna] [v:ist] [t:so alt] [k:wie] Lisa.', 'Anna, Lisa ile aynı yaşta.']] },
        ),
        rule('"Daha …" biçiminden sonra **als**; `so … wie` ile **wie**. "größer wie" konuşmada duyulur ama yanlıştır.'),
        tip('Olumsuz: `nicht so … wie` = … kadar değil: `Das ist nicht so teuer wie das.` (Bu, öbürü kadar pahalı değil.)'),
      ),
      sec(
        'İsmin önünde: der größere, der größte',
        p('Karşılaştırma biçimi ismin önüne gelince **sıfat ekini** de alır:'),
        ex(
          ['[s:Ich] [v:suche] [a:eine größere Wohnung].', 'Daha büyük bir ev arıyorum.'],
          ['[s:Berlin] [v:ist] die größte Stadt [t:in Deutschland].', 'Berlin, Almanya\'nın en büyük şehri.'],
          ['[s:Das] [v:ist] das beste Essen.', 'Bu en iyi yemek.'],
        ),
        rule('Fiilden sonra "en …": **am …sten** (`Er läuft am schnellsten.`). İsmin önünde: **der / die / das …ste** (`der schnellste Läufer`).'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Er ist mehr groß als ich.', '[s:Er] [v:ist] [t:größer] [k:als] ich.', 'Almancada "daha" için ayrı kelime yok: sıfata **-er** eklenir.'],
          ['Er ist größer wie ich.', '[s:Er] [v:ist] [t:größer] [k:als] ich.', '"Daha …" biçiminden sonra `als`.'],
          ['Das ist guter.', '[s:Das] [v:ist] [t:besser].', '`gut` düzensiz: `besser`.'],
          ['Ich trinke mehr gern Tee.', '[s:Ich] [v:trinke] [t:lieber] [a:Tee].', '`gern → lieber → am liebsten`.'],
          ['Er ist am größte.', '[s:Er] [v:ist] [t:am größten].', '`am` + sıfat + `-sten`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'sifat-ekleri', why: '`eine größere Wohnung`: sıfat ekleri.' },
      { id: 'iki-parcali', why: '`je … desto`: ne kadar … o kadar.' },
    ],
    lessons: ['b1-komparativ', 'b1-vergleich', 'b2-je-desto'],
    known: ['kleinste', 'größte', 'größere', 'jüngsten', 'wärmer', 'wärmsten', 'teuersten', 'höchsten', 'kleinsten', 'schnellsten', 'billigsten', 'ältesten', 'näher', 'nächsten', 'Läufer', 'schnellste'],
    keywords: ['Komparativ', 'Superlativ', 'karşılaştırma', 'daha', 'en', 'als', 'so wie', 'besser', 'lieber'],
  },
];
