// Konu anlatımı – İsimler ve zamirler (Nomen und Pronomen)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, table, tip, warn, wrong } from './build';

export const ISIM: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'artikel',
    cat: 'isim',
    level: 'A1',
    title: 'Artikel: der, die, das',
    de: 'Der Artikel',
    short: 'Almancada her ismin bir cinsiyeti var: der (eril), die (dişil), das (nötr). İsmi hep artikeliyle öğren.',
    key: [
      'Her ismin bir **artikeli** var: `der Mann`, `die Frau`, `das Kind`. Türkçede böyle bir şey yoktur.',
      'Artikel çoğu zaman **mantıkla bulunmaz**. Bu yüzden ismi hep **artikeliyle birlikte** ezberle.',
      'Belirsiz artikel: `ein` (der ve das ile), `eine` (die ile). Olumsuzu: `kein`, `keine`.',
      'Çoğulda artikel hep **die**: `die Männer`, `die Frauen`, `die Kinder`.',
      'Bazı ekler artikeli gösterir: **-ung, -heit, -keit** → die; **-chen** → das.',
    ],
    sections: [
      sec(
        'Artikel nedir?',
        p('Almancada isimlerin önünde küçük bir kelime durur: **artikel**. Artikel ismin **cinsiyetini** gösterir. Türkçede isimlerin cinsiyeti yoktur; bu yüzden bu konu bize yeni ve zordur.'),
        table(
          ['cinsiyet', 'belirli', 'belirsiz', 'örnek'],
          [
            ['eril (maskulin)', 'der', 'ein', 'der Mann, ein Tisch'],
            ['dişil (feminin)', 'die', 'eine', 'die Frau, eine Lampe'],
            ['nötr (neutrum)', 'das', 'ein', 'das Kind, ein Buch'],
            ['çoğul', 'die', '–', 'die Kinder, Bücher'],
          ],
          { deCols: [1, 2, 3] },
        ),
        tip('Uygulamada kelime listelerinde artikeller renklidir: **der mavi**, **die kırmızı**, **das yeşil**. Renk de hafızana yardım eder.'),
      ),
      sec(
        'Cinsiyet mantıkla bulunmaz',
        p('Artikel çoğu zaman gerçek cinsiyetle ilgili değildir: `das Mädchen` (kız) nötrdür, `der Tisch` (masa) erildir. Bu yüzden her yeni ismi **artikeliyle** öğren: "Tisch" değil, **der Tisch**.'),
        ex(
          ['der Löffel – die Gabel – das Messer', 'kaşık – çatal – bıçak', 'Üç yemek takımı, üç farklı artikel!'],
          ['[s:Das Mädchen] [v:spielt] [t:im Garten].', 'Kız bahçede oynuyor.', '`Mädchen` -chen ile biter: das.'],
        ),
      ),
      sec(
        'Artikeli gösteren ipuçları',
        table(
          ['ipucu', 'artikel', 'örnek'],
          [
            ['-ung, -heit, -keit, -schaft, -ion', 'die', 'die Zeitung, die Freiheit, die Information'],
            ['-in (kadın)', 'die', 'die Lehrerin, die Ärztin'],
            ['-chen, -lein (küçük)', 'das', 'das Mädchen, das Brötchen'],
            ['mastardan isim', 'das', 'das Essen, das Leben'],
            ['günler, aylar, mevsimler', 'der', 'der Montag, der Januar, der Sommer'],
            ['erkekler, -er ile biten meslekler', 'der', 'der Vater, der Lehrer'],
          ],
          { deCols: [1, 2] },
        ),
        rule('Bu ipuçları **her zaman** doğru değildir ama çok yardımcı olur. Özellikle **-ung, -heit, -keit** hep `die`, **-chen** hep `das`.'),
      ),
      sec(
        'Birleşik isimler: son kelime belirler',
        p('Almancada iki isim birleşip tek kelime olabilir. Artikeli **son isim** belirler:'),
        ex(
          ['das Haus + die Tür → die Haustür', 'ev + kapı → evin kapısı'],
          ['der Apfel + der Saft → der Apfelsaft', 'elma + meyve suyu → elma suyu'],
          ['die Kinder + das Zimmer → das Kinderzimmer', 'çocuklar + oda → çocuk odası'],
        ),
      ),
      sec(
        'ein, eine, kein',
        p('Belirsiz artikel `ein / eine` = "bir". Olumsuzu `kein / keine` = "hiç … yok", "… değil".'),
        ex(
          ['[s:Das] [v:ist] ein Tisch.', 'Bu bir masa.'],
          ['[s:Ich] [v:habe] [a:eine Tochter].', 'Bir kızım var.'],
          ['[s:Das] [v:ist] [n:kein] Tisch.', 'Bu masa değil.'],
          ['[s:Wir] [v:haben] [n:keine] [a:Kinder].', 'Çocuğumuz yok.'],
        ),
        rule('Belirli (`der, die, das`): bilinen, daha önce sözü geçen şey. Belirsiz (`ein, eine`): ilk kez söylenen, herhangi bir şey: `[s:Ich] [v:kaufe] [a:ein Auto]. [s:Das Auto] [v:ist] [t:rot].`'),
      ),
      sec(
        'Hâle göre değişir',
        p('Artikel, ismin cümledeki görevine göre de değişir: `der Mann` → `den Mann` → `dem Mann`. Bunu **Hâller** konusunda ayrıntılı öğrenirsin.'),
        table(
          ['hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['Nominativ', 'der', 'die', 'das', 'die'],
            ['Akkusativ', 'd{en}', 'die', 'das', 'die'],
            ['Dativ', 'd{em}', 'd{er}', 'd{em}', 'd{en}'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich habe ein Tochter.', '[s:Ich] [v:habe] [a:eine Tochter].', '`Tochter` dişildir (`die`): `eine`.'],
          ['Die Mädchen heißt Elif.', '[s:Das Mädchen] [v:heißt] Elif.', '`Mädchen` -chen ile biter: **das**. Gerçek cinsiyet önemli değil.'],
          ['Ich habe kein Zeit.', '[s:Ich] [v:habe] [n:keine] [a:Zeit].', '`die Zeit` → `keine`.'],
          ['Der Haustür ist offen.', '[s:Die Haustür] [v:ist] [t:offen].', 'Birleşik isimde son kelime belirler: `die Tür` → `die Haustür`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'cogul', why: 'Çoğulda artikel hep `die`.' },
      { id: 'hal-genel', why: '`der → den → dem`: hâller.' },
      { id: 'akkusativ', why: 'Akkusativ\'de sadece eril değişir: `den, einen`.' },
      { id: 'iyelik', why: '`mein, meine`: `ein` gibi çekilir.' },
    ],
    lessons: ['b-isim', 'b-das-ist', 'a1-plural', 'b1p-fehler-artikel'],
    known: ['Zeitung', 'Freiheit', 'Information', 'Leben', 'Saft', 'Kinderzimmer', 'Löffel', 'Gabel', 'Messer'],
    keywords: ['Artikel', 'der die das', 'cinsiyet', 'ein eine', 'kein', 'Genus'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'cogul',
    cat: 'isim',
    level: 'A1',
    title: 'Çoğul: bir kitap, iki kitap',
    de: 'Der Plural',
    short: 'Almancada çoğulun tek bir eki yok: -e, -er, -n, -s ya da hiç. Artikel hep die.',
    key: [
      'Türkçede çoğul hep **-ler / -lar**. Almancada **beş farklı** çoğul biçimi vardır; kelimeyle birlikte öğrenilir.',
      'Çoğulda artikel her zaman **die**: `der Tisch → die Tische`.',
      'Bazen ünlü değişir: `der Apfel → die Äpfel`, `die Mutter → die Mütter`.',
      'Sayıdan sonra Türkçede tekil kullanılır ("iki kitap"), Almancada **çoğul**: `zwei Bücher`.',
    ],
    sections: [
      sec(
        'Türkçe ile en büyük fark',
        cmp(
          { title: 'Türkçe', text: 'iki **kitap** (sayıdan sonra tekil) – kitap**lar**' },
          { title: 'Almanca', text: '`zwei Bücher` (sayıdan sonra çoğul!)', ex: [['[s:Ich] [v:habe] [a:zwei Kinder].', 'İki çocuğum var.']] },
        ),
        rule('Almancada sayıdan sonra isim **çoğul** olur: `drei Tage` (üç gün), `zwei Brüder` (iki erkek kardeş).'),
      ),
      sec(
        'Çoğul biçimleri',
        table(
          ['ek', 'tekil', 'çoğul'],
          [
            ['-e', 'der Tag, der Tisch', 'die Tag{e}, die Tisch{e}'],
            ['¨-e', 'der Stuhl, der Sohn', 'die St{ü}hl{e}, die S{ö}hn{e}'],
            ['-er / ¨-er', 'das Kind, das Buch, das Haus', 'die Kind{er}, die B{ü}ch{er}, die H{äu}s{er}'],
            ['-n / -en', 'die Lampe, die Frau, die Tasche', 'die Lampe{n}, die Frau{en}, die Tasche{n}'],
            ['-s', 'das Auto, das Foto, das Hotel', 'die Auto{s}, die Foto{s}, die Hotel{s}'],
            ['ek yok / ¨', 'der Lehrer, das Zimmer, der Apfel', 'die Lehrer, die Zimmer, die {Ä}pfel'],
          ],
          { deCols: [1, 2] },
        ),
        tip('Sözlükte çoğul kısaca gösterilir: **der Tisch, -e** = die Tische; **das Buch, ¨-er** = die Bücher. İki nokta (¨) ünlünün değiştiğini gösterir.'),
      ),
      sec(
        'Kurallar ve ipuçları',
        list(
          'Dişil isimlerin çoğu **-n / -en** alır: `die Lampe → die Lampen`, `die Zeitung → die Zeitungen`.',
          '**-er, -el, -en** ile biten eril ve nötr isimler çoğu zaman **değişmez**: `der Lehrer → die Lehrer`, `das Zimmer → die Zimmer`.',
          'Yabancı kökenli ve **-a, -o, -i, -u** ile biten kelimeler **-s** alır: `das Auto → die Autos`, `das Foto → die Fotos`.',
          '**-in** ile biten kadın isimleri **-nen** alır: `die Lehrerin → die Lehrerinnen`.',
        ),
        ex(['[s:Die Äpfel] [v:sind] [t:frisch].', 'Elmalar taze.'], ['[s:Meine Brüder] [v:wohnen] [t:in Köln].', 'Erkek kardeşlerim Köln\'de oturuyor.'], ['[s:Die Kinder] [v:spielen] [t:im Garten].', 'Çocuklar bahçede oynuyor.']),
      ),
      sec(
        'Çoğulda artikel ve Dativ',
        p('Çoğulda artikel hep **die**dir. `ein` çoğulda yoktur: `ein Kind → Kinder`. Olumsuzu `keine`: `keine Kinder`. Dativ\'de çoğul isim bir **-n** daha alır: `mit den Kinder{n}`.'),
        ex(['[s:Ich] [v:spiele] [d:mit den Kindern].', 'Çocuklarla oynuyorum.'], ['[s:Wir] [v:haben] [n:keine] [a:Kinder].', 'Çocuğumuz yok.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich habe zwei Kind.', '[s:Ich] [v:habe] [a:zwei Kinder].', 'Sayıdan sonra çoğul.'],
          ['Die Kinders spielen.', '[s:Die Kinder] [v:spielen].', '`-s` her kelimeye eklenmez: `Kinder`.'],
          ['Der Bücher sind neu.', '[s:Die Bücher] [v:sind] [t:neu].', 'Çoğulda artikel hep `die`.'],
          ['Ich habe drei Bruder.', '[s:Ich] [v:habe] [a:drei Brüder].', '`der Bruder → die Brüder`: ünlü değişir.'],
        ),
      ),
    ],
    confuse: [
      { id: 'artikel', why: 'Tekilde `der, die, das`.' },
      { id: 'dativ', why: 'Dativ çoğulda isim `-n` alır: `den Kindern`.' },
    ],
    lessons: ['a1-plural', 'a1-familie'],
    known: ['Mütter', 'Foto', 'Fotos', 'Kindern', 'Stühle', 'Söhne', 'Hotels', 'Zeitung', 'Zeitungen', 'Lehrerinnen', 'Brüder', 'frisch'],
    keywords: ['Plural', 'çoğul', '-ler', 'die Kinder', 'Bücher', 'Umlaut'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'zamirler',
    cat: 'isim',
    level: 'A2',
    title: 'Şahıs zamirleri: ich, mich, mir',
    de: 'Personalpronomen',
    short: 'Zamirler hâle göre değişir: ich – mich – mir (ben – beni – bana). Eşyalar için de er, sie, es.',
    key: [
      'Türkçede **ben, beni, bana** deriz. Almancada da: **ich, mich, mir**.',
      'Akkusativ (kimi?): `mich, dich, ihn, sie, es, uns, euch, sie, Sie`.',
      'Dativ (kime?): `mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen`.',
      'Eşyalar için de artikeline göre `er, sie, es`: `der Tisch → er`.',
    ],
    sections: [
      sec(
        'Zamir nedir?',
        p('Zamir, bir ismin **yerine** kullanılan kelimedir: "Ali geldi. **O** yorgun." Almancada zamir, yerine geçtiği ismin **artikeline** göre seçilir: `der Tisch → er`, `die Lampe → sie`, `das Buch → es`.'),
        ex(
          ['[s:Der Tisch] [v:ist] [t:neu]. [s:Er] [v:ist] [t:schön].', 'Masa yeni. Güzel.', '`der Tisch` → `er`.'],
          ['[s:Die Lampe] [v:ist] [t:teuer]. [s:Sie] [v:kostet] [a:100 Euro].', 'Lamba pahalı. 100 avro.', '`die Lampe` → `sie`.'],
        ),
        warn('Türkçede eşya için "o" deriz. Almancada eşyanın artikeline bakılır: masa için `er`, lamba için `sie`, kitap için `es`.'),
      ),
      sec(
        'Bütün zamirler',
        table(
          ['kim? (Nominativ)', 'kimi? (Akkusativ)', 'kime? (Dativ)', 'Türkçe'],
          [
            ['ich', 'mich', 'mir', 'ben – beni – bana'],
            ['du', 'dich', 'dir', 'sen – seni – sana'],
            ['er', 'ihn', 'ihm', 'o (eril) – onu – ona'],
            ['sie', 'sie', 'ihr', 'o (dişil) – onu – ona'],
            ['es', 'es', 'ihm', 'o (nötr) – onu – ona'],
            ['wir', 'uns', 'uns', 'biz – bizi – bize'],
            ['ihr', 'euch', 'euch', 'siz – sizi – size'],
            ['sie', 'sie', 'ihnen', 'onlar – onları – onlara'],
            ['Sie', 'Sie', 'Ihnen', 'siz (resmî) – sizi – size'],
          ],
          { deCols: [0, 1, 2] },
        ),
        tip('En çok kullanılanları önce öğren: `mich, mir, dich, dir`.'),
      ),
      sec(
        'Akkusativ: kimi?',
        ex(
          ['[s:Ich] [v:liebe] [a:dich].', 'Seni seviyorum.'],
          ['[v:Siehst] [s:du] [a:ihn]?', 'Onu görüyor musun?'],
          ['[s:Wir] [v:besuchen] [a:euch] [t:morgen].', 'Yarın sizi ziyaret ediyoruz.'],
        ),
      ),
      sec(
        'Dativ: kime?',
        ex(
          ['[v:Kannst] [s:du] [d:mir] [v:helfen]?', 'Bana yardım edebilir misin?'],
          ['[s:Ich] [v:danke] [d:Ihnen].', 'Size teşekkür ederim.'],
          ['[s:Das] [v:gehört] [d:ihm].', 'Bu onun. (Ona ait.)'],
          ['[k:Wie] [v:geht] [s:es] [d:dir]?', 'Nasılsın?', 'Kelimesi kelimesine: Sana nasıl gidiyor?'],
        ),
        tip('Bazı fiiller hep Dativ ister: `helfen, danken, gehören, gefallen, schmecken`. **Dativ** konusuna bak.'),
      ),
      sec(
        'İki nesne bir arada',
        p('Cümlede iki nesne varsa: ikisi de **isimse** önce Dativ (kime), sonra Akkusativ (neyi). Ama Akkusativ bir **zamirse** önce o gelir.'),
        ex(
          ['[s:Ich] [v:gebe] [d:dem Kind] [a:den Ball].', 'Topu çocuğa veriyorum.', 'İki isim: önce Dativ.'],
          ['[s:Ich] [v:gebe] [d:ihm] [a:den Ball].', 'Topu ona veriyorum.'],
          ['[s:Ich] [v:gebe] [a:ihn] [d:dem Kind].', 'Onu çocuğa veriyorum.', 'Akkusativ zamir önce.'],
          ['[s:Ich] [v:gebe] [a:ihn] [d:ihm].', 'Onu ona veriyorum.'],
        ),
        rule('Kısa kural: **zamir isimden önce** gelir. İki zamir varsa önce Akkusativ, sonra Dativ: `ihn ihm`.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Kannst du mich helfen?', '[v:Kannst] [s:du] [d:mir] [v:helfen]?', '`helfen` Dativ ister: `mir`.'],
          ['Ich liebe dir.', '[s:Ich] [v:liebe] [a:dich].', '`lieben` Akkusativ ister: `dich`.'],
          ['Der Tisch ist neu. Es ist schön.', '[s:Der Tisch] [v:ist] [t:neu]. [s:Er] [v:ist] [t:schön].', '`der Tisch` → `er`.'],
          ['Ich gebe ihm ihn.', '[s:Ich] [v:gebe] [a:ihn] [d:ihm].', 'İki zamirde önce Akkusativ.'],
          ['Wie geht es du?', '[k:Wie] [v:geht] [s:es] [d:dir]?', 'Bu kalıpta Dativ: `dir`, `Ihnen`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'hal-genel', why: 'Nominativ, Akkusativ, Dativ: hâller.' },
      { id: 'iyelik', why: '`mein, dein, sein, ihr`: iyelik.' },
      { id: 'donuslu', why: '`mich, dich, sich`: dönüşlü zamirler.' },
      { id: 'du-sie', why: '`du` mu, `Sie` mi?' },
    ],
    lessons: ['a1-zamirler', 'a2-pronomen', 'a2-dativ'],
    keywords: ['Personalpronomen', 'zamir', 'ich mich mir', 'ihn ihm', 'Ihnen', 'er sie es'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'iyelik',
    cat: 'isim',
    level: 'A2',
    title: 'İyelik: mein, dein, sein, ihr',
    de: 'Possessivartikel',
    short: 'benim, senin, onun: mein, dein, sein / ihr … Sonları ein gibi değişir: meinen, meinem, meiner.',
    key: [
      'Türkçede iyelik bir **ek**tir: kitab**ım**, kitab**ın**. Almancada ismin **önüne** bir kelime gelir: `mein Buch`, `dein Buch`.',
      '"Onun" için iki kelime var: sahibi erkekse **sein**, kadınsa **ihr**.',
      'Sonu `ein` gibi değişir: `mein Bruder`, `meinen Bruder`, `meinem Bruder`, `meine Schwester`.',
      'Resmî **Ihr** (sizin) büyük harfle yazılır: `Ist das Ihr Koffer?`',
    ],
    sections: [
      sec(
        'Kimin?',
        table(
          ['kişi', 'iyelik', 'Türkçe'],
          [
            ['ich', 'mein', 'benim'],
            ['du', 'dein', 'senin'],
            ['er', 'sein', 'onun (erkeğin)'],
            ['sie', 'ihr', 'onun (kadının)'],
            ['es', 'sein', 'onun'],
            ['wir', 'unser', 'bizim'],
            ['ihr', 'euer', 'sizin'],
            ['sie', 'ihr', 'onların'],
            ['Sie', 'Ihr', 'sizin (resmî)'],
          ],
          { deCols: [0, 1] },
        ),
        ex(['[s:Das] [v:ist] mein Mann.', 'Bu benim kocam.'], ['[k:Wo] [v:ist] [s:dein Auto]?', 'Araban nerede?']),
      ),
      sec(
        'sein mi, ihr mi?',
        p('Türkçede "onun" her zaman aynıdır. Almancada **sahip olan kişiye** bakılır: sahibi erkekse `sein`, kadınsa `ihr`. Sahip olunan şeyin cinsiyeti burada önemli değildir.'),
        cmp(
          { title: 'Sahibi erkek: sein', ex: [['[s:Ali] [v:hat] [a:ein Auto]. [s:Sein Auto] [v:ist] [t:rot].', 'Ali\'nin bir arabası var. Arabası kırmızı.']] },
          { title: 'Sahibi kadın: ihr', ex: [['[s:Ayşe] [v:hat] [a:ein Auto]. [s:Ihr Auto] [v:ist] [t:blau].', 'Ayşe\'nin bir arabası var. Arabası mavi.']] },
        ),
        ex(['[s:Ali] [v:besucht] [a:seine Mutter].', 'Ali annesini ziyaret ediyor.'], ['[s:Ayşe] [v:besucht] [a:ihre Mutter].', 'Ayşe annesini ziyaret ediyor.']),
        warn('Türkçe konuşanların en sık hatalarından biri: "Ayşe besucht seine Mutter" **yanlış**. Ayşe kadın → `ihre Mutter`.'),
      ),
      sec(
        'Sonu nasıl değişir?',
        p('İyelik kelimesinin sonu `ein / eine` ile **aynı** şekilde değişir.'),
        table(
          ['hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['Nominativ', 'mein', 'mein{e}', 'mein', 'mein{e}'],
            ['Akkusativ', 'mein{en}', 'mein{e}', 'mein', 'mein{e}'],
            ['Dativ', 'mein{em}', 'mein{er}', 'mein{em}', 'mein{en}'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        ex(
          ['[s:Mein Bruder] [v:wohnt] [t:in Köln].', 'Erkek kardeşim Köln\'de oturuyor.'],
          ['[s:Ich] [v:besuche] [a:meinen Bruder].', 'Erkek kardeşimi ziyaret ediyorum.'],
          ['[s:Ich] [v:helfe] [d:meinem Bruder].', 'Erkek kardeşime yardım ediyorum.'],
          ['[s:Ich] [v:fahre] [d:mit meiner Schwester] [t:nach Berlin].', 'Kız kardeşimle Berlin\'e gidiyorum.'],
        ),
      ),
      sec(
        'euer ve unser',
        p('`euer` ek alınca ortadaki **e** düşer: `eure Kinder`, `euren Sohn`. `unser`de düşmez: `unsere Kinder`.'),
        ex(['[k:Wo] [v:ist] [s:euer Auto]?', 'Arabanız nerede?'], ['[s:Eure Kinder] [v:sind] [t:sehr nett].', 'Çocuklarınız çok tatlı.'], ['[s:Unsere Wohnung] [v:ist] [t:klein].', 'Evimiz küçük.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ayşe besucht seine Mutter.', '[s:Ayşe] [v:besucht] [a:ihre Mutter].', 'Sahibi kadın: `ihr`.'],
          ['Ich besuche mein Bruder.', '[s:Ich] [v:besuche] [a:meinen Bruder].', 'Eril Akkusativ: `meinen`.'],
          ['Das ist meine Auto.', '[s:Das] [v:ist] mein Auto.', '`das Auto` nötr: `mein`.'],
          ['Ich fahre mit mein Mann.', '[s:Ich] [v:fahre] [d:mit meinem Mann].', '`mit` Dativ ister: `meinem`.'],
          ['Wo ist euere Tasche?', '[k:Wo] [v:ist] [s:eure Tasche]?', '`euer` ek alınca: `eure`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'artikel', why: '`ein, eine`: iyelik de böyle çekilir.' },
      { id: 'zamirler', why: '`er, sie` – `sein, ihr`.' },
      { id: 'hal-genel', why: '`meinen, meinem, meiner`: hâller.' },
      { id: 'genitiv', why: 'Sahiplik: `das Auto meines Vaters`.' },
    ],
    lessons: ['a1-possessiv', 'a2-possessiv', 'a1-familie'],
    keywords: ['Possessivartikel', 'iyelik', 'mein', 'dein', 'sein', 'ihr', 'unser', 'euer', 'Ihr'],
  },
];
