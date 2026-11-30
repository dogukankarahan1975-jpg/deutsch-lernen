// Konu anlatımı – Zamanlar (Zeitformen)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, steps, table, tip, warn, wrong } from './build';

export const ZAMAN: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'zamanlar-genel',
    cat: 'zaman',
    level: 'A2',
    title: 'Almancada zamanlar: genel bakış',
    de: 'Die Zeitformen im Überblick',
    short: 'Almancada 6 zaman var. Günlük hayatta 3 tanesi yeter: Präsens, Perfekt ve sein / haben için Präteritum.',
    key: [
      'Şimdi ve gelecek için çoğu zaman **Präsens** yeter: `[s:Ich] [v:arbeite] [t:heute].` – `[t:Morgen] [v:arbeite] [s:ich] [n:nicht].`',
      'Geçmişi konuşurken **Perfekt** kullanılır: `[s:Ich] [v:habe] [t:gestern] [v:gearbeitet].`',
      '`sein`, `haben` ve modal fiiller (`können, müssen` …) geçmişte çoğu zaman **Präteritum** ile söylenir: `[s:Ich] [v:war] [t:krank].`',
      'Türkçedeki **-di / -miş** farkı Almancada **yoktur**. Perfekt ile Präteritum aynı şeyi anlatır: biri konuşma dili, öbürü yazı dili.',
    ],
    sections: [
      sec(
        'Zaman nedir?',
        p('Zaman (Almancası **Zeitform**) bir işin **ne zaman** olduğunu gösterir: şimdi mi, geçmişte mi, gelecekte mi? Türkçede bunu fiilin sonuna ek koyarak yaparız: gel**iyorum**, gel**dim**, gel**eceğim**.'),
        p('Almancada da fiilin sonu değişir: `ich komm{e}`, `du komm{st}`. Ama çoğu zamanda **iki fiil** birlikte çalışır: bir **yardımcı fiil** (`haben`, `sein` ya da `werden`) ve asıl fiil. Yardımcı fiil 2. yerde, asıl fiil en sonda durur.'),
        ex(['[s:Ich] [v:komme].', 'Geliyorum.', 'Tek fiil: Präsens.'], ['[s:Ich] [v:bin] [v:gekommen].', 'Geldim.', 'İki fiil: `bin` (yardımcı fiil) + `gekommen` (asıl fiil).']),
      ),
      sec(
        'Altı zaman bir bakışta',
        table(
          ['zaman', 'nasıl kurulur?', 'örnek', 'Türkçe'],
          [
            ['Präsens', 'fiil + ek', '[s:ich] [v:arbeite]', 'çalışıyorum, çalışırım'],
            ['Perfekt', 'haben / sein + Partizip II', '[s:ich] [v:habe] [v:gearbeitet]', 'çalıştım'],
            ['Präteritum', 'fiilin geçmiş biçimi', '[s:ich] [v:arbeitete]', 'çalıştım'],
            ['Plusquamperfekt', 'hatte / war + Partizip II', '[s:ich] [v:hatte] [v:gearbeitet]', 'çalışmıştım'],
            ['Futur I', 'werden + mastar', '[s:ich] [v:werde] [v:arbeiten]', 'çalışacağım'],
            ['Futur II', 'werden + Partizip II + haben / sein', '[s:ich] [v:werde] [v:gearbeitet haben]', 'çalışmış olacağım'],
          ],
          { deCols: [2] },
        ),
        rule('Bu altı zamanı aynı anda öğrenmen gerekmez. Önce **Präsens**, sonra **Perfekt**, sonra `war` ve `hatte`. Bunlarla günlük hayatın neredeyse hepsini anlatabilirsin.'),
        tip('**Partizip II** fiilin bir biçimidir: `gearbeitet`, `gegessen`, `gekommen`. Türkçedeki "çalış**mış**, gel**miş**" gibi düşün. Nasıl yapıldığı kendi konusunda anlatılıyor.'),
      ),
      sec(
        'Zaman çizgisi: hangi zaman nerede?',
        p('Listeyi yukarıdan aşağıya oku: en eski olay en üstte, gelecek en altta.'),
        steps(
          '**Geçmişten de önce** → Plusquamperfekt: `[s:Ich] [v:hatte] [t:schon] [v:gegessen].` (Çoktan yemiştim.)',
          '**Geçmiş** → konuşurken Perfekt: `[s:Ich] [v:habe] [v:gegessen].` – yazarken Präteritum: `[s:Ich] [v:aß].` (Yedim.)',
          '**Şimdi** → Präsens: `[s:Ich] [v:esse] [t:gerade].` (Şu an yemek yiyorum.)',
          '**Gelecek** → Präsens + zaman kelimesi: `[t:Morgen] [v:esse] [s:ich] [t:bei Oma].` – ya da Futur: `[s:Ich] [v:werde] [t:morgen] [v:kochen].`',
        ),
      ),
      sec(
        'Konuşurken mi, yazarken mi?',
        cmp(
          {
            title: 'Konuşurken: Perfekt',
            text: 'Sohbette, telefonda, mesajda geçmiş için **Perfekt** kullanılır. Sadece `war`, `hatte` ve modal fiiller (`konnte, musste, wollte`) Präteritum ile söylenir.',
            ex: [
              ['[t:Gestern] [v:habe] [s:ich] [a:meine Schwester] [v:besucht].', 'Dün kız kardeşimi ziyaret ettim.'],
              ['[s:Sie] [v:war] [t:krank]. [s:Sie] [v:hatte] [a:Fieber].', 'Hastaydı. Ateşi vardı.'],
            ],
          },
          {
            title: 'Yazarken: Präteritum',
            text: 'Kitapta, gazetede, masalda, haberde geçmiş için çoğu zaman **Präteritum** kullanılır.',
            ex: [['[s:Der Mann] [v:ging] [t:nach Hause]. [t:Dann] [v:kaufte] [s:er] [a:Brot].', 'Adam eve gitti. Sonra ekmek aldı.']],
          },
        ),
        rule('Basit kural: **Konuşurken Perfekt, yazarken Präteritum.** `sein`, `haben` ve modal fiiller her yerde Präteritum.'),
      ),
      sec(
        'Türkçedeki -di ve -miş Almancada var mı?',
        p('Türkçede iki geçmiş zaman vardır: **-di** (kendim gördüm, biliyorum: "Ali geldi.") ve **-miş** (sonradan duydum, öğrendim: "Ali gelmiş."). Almancada bu fark **yoktur**.'),
        cmp(
          { title: 'Yanlış düşünce', text: 'Perfekt = -miş, Präteritum = -di. **Böyle değil!**' },
          {
            title: 'Doğrusu',
            text: 'İkisi de hem "geldi" hem "gelmiş" olabilir. Fark sadece üslupta: konuşma ya da yazı.',
            ex: [
              ['[s:Ali] [v:ist] [v:gekommen].', 'Ali geldi. / Ali gelmiş.', 'Konuşma dili.'],
              ['[s:Ali] [v:kam].', 'Ali geldi. / Ali gelmiş.', 'Yazı dili.'],
            ],
          },
        ),
        tip('"Duydum ki …" demek istiyorsan bunu ayrı bir cümleyle söylersin: `[s:Ich] [v:habe] [v:gehört], [k:dass] [s:Ali] [v:gekommen] [v:ist].` (Ali\'nin geldiğini duydum.)'),
        rule('Türkçedeki **-mıştı** (gel**miş**tim) ise Almancadaki **Plusquamperfekt**e benzer: `[s:Er] [v:war] [t:schon] [v:gekommen].` (O çoktan gelmişti.)'),
      ),
      sec(
        'Gelecek için Präsens yeter',
        p('Türkçede gelecek için **-ecek** ekini kullanırız. Almancada ise cümlede bir **zaman kelimesi** (`morgen`, `am Montag`, `nächste Woche`) varsa çoğu zaman **Präsens** yeter.'),
        ex(['[t:Morgen] [v:fahre] [s:ich] [t:nach Köln].', 'Yarın Köln\'e gidiyorum / gideceğim.'], ['[t:Am Montag] [v:beginnt] [s:der Kurs].', 'Kurs pazartesi başlıyor / başlayacak.']),
        tip('Futur (`ich werde … fahren`) daha çok **söz verirken** ve **tahmin** yaparken kullanılır. Ayrıntılar **Gelecek zaman: Futur I** konusunda.'),
      ),
      sec(
        '"…dır, …den beri": seit ile Präsens',
        p('Geçmişte başlayan ve **hâlâ süren** bir iş için Almanca **Präsens + seit** kullanır. Türkçede de böyledir: "Beş yıl**dır** Almanya\'da **yaşıyorum**."'),
        ex(['[s:Ich] [v:wohne] [t:seit fünf Jahren] [t:in Deutschland].', 'Beş yıldır Almanya\'da yaşıyorum.'], ['[s:Ich] [v:lerne] [t:seit März] [a:Deutsch].', 'Marttan beri Almanca öğreniyorum.']),
        warn('İş hâlâ sürüyorsa geçmiş zaman kullanma. `seit` = …dır, …den beri. `vor` ise "… önce" demektir: `[t:Vor fünf Jahren] [v:bin] [s:ich] [t:nach Deutschland] [v:gekommen].` (Beş yıl önce Almanya\'ya geldim.)'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Gestern ich gehe ins Kino.', '[t:Gestern] [v:bin] [s:ich] [t:ins Kino] [v:gegangen].', 'Geçmişte olan iş için geçmiş zaman gerekir. Fiil yine 2. yerde.'],
          ['Ich habe krank gewesen.', '[s:Ich] [v:war] [t:krank].', '`sein` geçmişte çoğu zaman Präteritum ile söylenir: `war`. (Perfekt\'i `ich bin … gewesen` olur, `habe` ile değil.)'],
          ['Ich bin seit zwei Jahren hier gewohnt.', '[s:Ich] [v:wohne] [t:seit zwei Jahren] [t:hier].', 'Hâlâ süren iş: Präsens + `seit`.'],
          ['Morgen ich fahre nach Köln.', '[t:Morgen] [v:fahre] [s:ich] [t:nach Köln].', 'Gelecek için Präsens yeter – ama fiil yine 2. yerde.'],
        ),
      ),
    ],
    confuse: [
      { id: 'prasens', why: 'Şimdi, alışkanlık ve gelecek için.' },
      { id: 'perfekt', why: 'Konuşmada geçmiş: `habe … gemacht`.' },
      { id: 'prateritum', why: 'Yazıda geçmiş: `machte`, `ging` – ve her yerde `war`, `hatte`.' },
      { id: 'plusquamperfekt', why: 'Geçmişten önceki geçmiş: `hatte … gemacht` (yapmıştım).' },
      { id: 'futur', why: 'Söz ve tahmin: `werde … machen`.' },
    ],
    lessons: ['a1-fiil-ich-du', 'a2-perfekt-haben', 'a2-war-hatte', 'b1-praeteritum', 'b1-futur', 'b1p-zeiten'],
    known: ['arbeitete', 'werde', 'gerade', 'ging', 'kaufte', 'kam'],
    keywords: ['Zeitformen', 'Tempus', 'zamanlar', 'geçmiş zaman', 'gelecek zaman', 'şimdiki zaman', '-di -miş', 'seit'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'prasens',
    cat: 'zaman',
    level: 'A1',
    title: 'Şimdiki ve geniş zaman: Präsens',
    de: 'Das Präsens',
    short: 'Präsens hem "çalışıyorum" hem "çalışırım" demektir. Zaman kelimesiyle gelecek için de kullanılır.',
    key: [
      'Almancada **-yor** ile **-r** arasında fark yoktur: `[s:Ich] [v:arbeite].` = çalışıyorum **ve** çalışırım.',
      'Fiil = **kök + ek**. Ek özneye göre değişir: `ich wohn{e}`, `du wohn{st}`, `er wohn{t}`.',
      'Bazı fiillerde `du` ve `er / sie / es` ile **ünlü değişir**: `fahren → du f{ä}hrst`, `sprechen → er spr{i}cht`.',
      'Zaman kelimesiyle gelecek için de kullanılır: `[t:Morgen] [v:komme] [s:ich].` (Yarın geleceğim.)',
    ],
    sections: [
      sec(
        'Präsens ne zaman kullanılır?',
        list(
          '**Şu anda** olan iş: `[s:Ich] [v:koche] [t:jetzt].` (Şu an yemek yapıyorum.)',
          '**Her zaman**, alışkanlık: `[s:Ich] [v:trinke] [t:morgens] [a:Tee].` (Sabahları çay içerim.)',
          '**Genel doğrular**: `[s:Kinder] [v:spielen] [t:gern].` (Çocuklar oyun oynamayı sever.)',
          '**Gelecek** (zaman kelimesiyle): `[t:Morgen] [v:fahre] [s:ich] [t:nach Köln].` (Yarın Köln\'e gideceğim.)',
          '**Hâlâ süren** iş (`seit` ile): `[s:Ich] [v:wohne] [t:seit zwei Jahren] [t:hier].` (İki yıldır burada oturuyorum.)',
        ),
        ex(
          ['[s:Meine Mutter] [v:schläft] [t:noch].', 'Annem hâlâ uyuyor.'],
          ['[s:Wir] [v:essen] [t:um sieben Uhr].', 'Saat yedide yemek yeriz.'],
          ['[t:Am Samstag] [v:besuchen] [s:wir] [a:Oma].', 'Cumartesi nineyi ziyaret edeceğiz.'],
        ),
      ),
      sec(
        'Türkçe ile fark: -yor ve -r aynı biçim',
        cmp(
          { title: 'Türkçe: iki ayrı biçim', text: 'Çalış**ıyorum** (şimdi) – çalış**ırım** (genelde, her zaman).' },
          {
            title: 'Almanca: tek biçim',
            text: 'Hep `ich arbeite`. Ne demek istediğini **zaman kelimesi** gösterir.',
            ex: [
              ['[s:Ich] [v:arbeite] [t:jetzt].', 'Şimdi çalışıyorum.'],
              ['[s:Ich] [v:arbeite] [t:immer] [t:am Samstag].', 'Cumartesileri hep çalışırım.'],
            ],
          },
        ),
        warn('"Çalışıyorum" için ayrı bir biçim yoktur. `Ich bin arbeite` ya da `Ich bin trinke` **yanlıştır**. Fiil tek başına yeter: `[s:Ich] [v:trinke] [a:Tee].`'),
        tip('"Tam şu anda" demek istersen `gerade` kelimesini ekleyebilirsin: `[s:Ich] [v:koche] [t:gerade].` (Tam şu an yemek yapıyorum.)'),
      ),
      sec(
        'Düzenli fiiller nasıl çekilir?',
        p('Mastarın (sözlükteki biçimin) sonundaki **-en** düşer, geriye **kök** kalır: `wohnen` → **wohn**. Köke özneye uygun **ek** gelir.'),
        table(
          ['kişi', 'wohnen (oturmak)', 'arbeiten (çalışmak)', 'heißen (adı … olmak)'],
          [
            ['ich', 'wohn{e}', 'arbeit{e}', 'heiß{e}'],
            ['du', 'wohn{st}', 'arbeit{est}', 'heiß{t}'],
            ['er / sie / es', 'wohn{t}', 'arbeit{et}', 'heiß{t}'],
            ['wir', 'wohn{en}', 'arbeit{en}', 'heiß{en}'],
            ['ihr', 'wohn{t}', 'arbeit{et}', 'heiß{t}'],
            ['sie / Sie', 'wohn{en}', 'arbeit{en}', 'heiß{en}'],
          ],
          { deCols: [0, 1, 2, 3] },
        ),
        rule('Ekler: ich **-e**, du **-st**, er / sie / es **-t**, wir **-en**, ihr **-t**, sie / Sie **-en**.'),
        list(
          'Kök **-t** ya da **-d** ile bitiyorsa araya **-e-** girer, yoksa söylenemez: `du arbeit{est}`, `er arbeit{et}`, `du find{est}`.',
          'Kök **-s, -ß, -z** ile bitiyorsa `du` ile sadece **-t** gelir: `du heiß{t}`, `du tanz{t}`.',
          '`wir` ve `sie / Sie` biçimi hep **mastarla aynıdır**: `wohnen → wir wohnen, sie wohnen`.',
        ),
      ),
      sec(
        'Ünlüsü değişen fiiller',
        p('Bazı sık fiillerde `du` ve `er / sie / es` ile kökteki ünlü değişir. Ekler aynı kalır.'),
        table(
          ['değişim', 'mastar', 'du', 'er / sie / es'],
          [
            ['e → i', 'sprechen', 'spr{i}chst', 'spr{i}cht'],
            ['e → i', 'geben', 'g{i}bst', 'g{i}bt'],
            ['e → i', 'essen', '{i}sst', '{i}sst'],
            ['e → i', 'helfen', 'h{i}lfst', 'h{i}lft'],
            ['e → i', 'nehmen', 'n{i}mmst', 'n{i}mmt'],
            ['e → ie', 'lesen', 'l{ie}st', 'l{ie}st'],
            ['a → ä', 'fahren', 'f{ä}hrst', 'f{ä}hrt'],
            ['a → ä', 'schlafen', 'schl{ä}fst', 'schl{ä}ft'],
            ['a → ä', 'tragen', 'tr{ä}gst', 'tr{ä}gt'],
            ['au → äu', 'laufen', 'l{äu}fst', 'l{äu}ft'],
          ],
          { deCols: [1, 2, 3] },
        ),
        rule('Değişim **sadece `du` ve `er / sie / es`** ile olur. Öbürleri normaldir: `ich fahre`, `wir fahren`, `ihr fahrt`.'),
        tip('Bu fiilleri iki biçimle ezberle: `fahren – er fährt`, `sprechen – er spricht`. Sözlükte de böyle yazılır.'),
      ),
      sec(
        'En önemli iki fiil: sein ve haben',
        p('`sein` (olmak) ve `haben` (sahip olmak, … var) **düzensizdir**: kurala uymaz, ezberlenir. Ama en sık kullanılan iki fiildir; geçmiş zamanda da yardımcı fiil olarak çalışırlar.'),
        table(
          ['kişi', 'sein (olmak)', 'haben (… var)'],
          [
            ['ich', 'bin', 'habe'],
            ['du', 'bist', 'hast'],
            ['er / sie / es', 'ist', 'hat'],
            ['wir', 'sind', 'haben'],
            ['ihr', 'seid', 'habt'],
            ['sie / Sie', 'sind', 'haben'],
          ],
          { deCols: [0, 1, 2] },
        ),
        ex(['[s:Ich] [v:bin] [t:müde].', 'Yorgunum.'], ['[s:Wir] [v:haben] [a:zwei Kinder].', 'İki çocuğumuz var.']),
        tip('Başka düzensiz fiiller de var: `wissen → ich weiß, du weißt, er weiß` (bilmek), `werden → du wirst, er wird` (olmak). Modal fiiller (`können, müssen` …) kendi konularında.'),
      ),
      sec(
        'Gelecek ve "…dır": morgen, seit',
        ex(
          ['[t:Morgen] [v:fahre] [s:ich] [t:nach Köln].', 'Yarın Köln\'e gidiyorum.', 'Zaman kelimesi geleceği gösterir.'],
          ['[t:Am Montag] [v:beginnt] [s:der Kurs].', 'Kurs pazartesi başlıyor.'],
          ['[s:Ich] [v:wohne] [t:seit zwei Jahren] [t:hier].', 'İki yıldır burada oturuyorum.', 'Hâlâ oturuyorum → Präsens.'],
        ),
        cmp(
          { title: '`seit` = …dır, …den beri', text: 'İş **hâlâ sürüyor** → Präsens: `[s:Ich] [v:lerne] [t:seit März] [a:Deutsch].` (Marttan beri Almanca öğreniyorum.)' },
          { title: '`vor` = … önce', text: 'İş **bitti** → geçmiş zaman: `[t:Vor zwei Jahren] [v:bin] [s:ich] [t:nach Deutschland] [v:gekommen].` (İki yıl önce Almanya\'ya geldim.)' },
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich bin trinke Tee.', '[s:Ich] [v:trinke] [a:Tee].', '"İçiyorum" için `bin` gerekmez. Fiil tek başına yeter.'],
          ['Du sprechst gut Deutsch.', '[s:Du] [v:sprichst] [t:gut] [a:Deutsch].', '`sprechen`: `du` ve `er` ile **e → i**: `du sprichst`, `er spricht`.'],
          ['Er fahrt nach Hause.', '[s:Er] [v:fährt] [t:nach Hause].', '`fahren`: `du fährst`, `er fährt` – noktaları unutma.'],
          ['Du arbeitst viel.', '[s:Du] [v:arbeitest] [t:viel].', 'Kök `-t` ile bitiyor: araya `-e-` girer.'],
          ['Ich wohne hier vor zwei Jahren.', '[s:Ich] [v:wohne] [t:seit zwei Jahren] [t:hier].', '"İki yıldır" = `seit zwei Jahren`. `vor zwei Jahren` "iki yıl önce" demektir.'],
        ),
      ),
    ],
    confuse: [
      { id: 'zamanlar-genel', why: 'Bütün zamanlar bir arada: hangisi ne zaman?' },
      { id: 'perfekt', why: 'Geçmiş için: `ich habe gearbeitet`.' },
      { id: 'futur', why: 'Söz ve tahmin için `werden`: `ich werde arbeiten`.' },
      { id: 'cumle-temel', why: 'Çekimli fiil ana cümlede 2. yerde.' },
    ],
    lessons: ['a1-zamirler', 'a1-fiil-ich-du', 'a1-fiil-er', 'a1-fiil-wir', 'a1-haben', 'a1-sprechen'],
    known: ['gerade', 'Jahren'],
    keywords: ['Präsens', 'Gegenwart', 'şimdiki zaman', 'geniş zaman', 'çekim', 'fiil ekleri', 'fährt', 'spricht', 'seit', 'vor'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'perfekt',
    cat: 'zaman',
    level: 'A2',
    title: 'Konuşmada geçmiş zaman: Perfekt',
    de: 'Das Perfekt',
    short: 'Konuşurken geçmişi anlatmanın yolu: haben ya da sein 2. yerde, Partizip II en sonda.',
    key: [
      'Perfekt **iki parçalıdır**: `haben` ya da `sein` **2. yerde**, Partizip II **en sonda**: `[s:Ich] [v:habe] [a:Brot] [v:gekauft].`',
      'Çoğu fiil **haben** alır. **sein** alanlar: bir yerden bir yere gitmek (`gehen, fahren, kommen`), durum değişimi (`aufstehen, einschlafen`) ve `sein, bleiben`.',
      'Partizip II çoğu zaman **ge-…-t** (`gekauft`) ya da **ge-…-en** (`gesehen`) olur.',
      'Türkçedeki **-di** de **-miş** de konuşmada Perfekt ile söylenir.',
    ],
    sections: [
      sec(
        'Perfekt ne işe yarar?',
        p('Perfekt **bitmiş** bir işi anlatır: dün, geçen hafta, bu sabah olan şeyleri. Almanlar konuşurken, mesaj ya da e-posta yazarken geçmişi en çok bu zamanla anlatır.'),
        ex(
          ['[s:Ich] [v:habe] [t:gestern] [a:Pizza] [v:gegessen].', 'Dün pizza yedim.'],
          ['[s:Wir] [v:sind] [t:am Wochenende] [t:nach Berlin] [v:gefahren].', 'Hafta sonu Berlin\'e gittik.'],
          ['[v:Hast] [s:du] [t:schon] [v:gefrühstückt]?', 'Kahvaltı yaptın mı?'],
        ),
      ),
      sec(
        'Nasıl kurulur? İki parça, iki yer',
        steps(
          'Özneye uygun `haben` ya da `sein` biçimini seç: `ich habe`, `du hast`, `er hat` … / `ich bin`, `du bist`, `er ist` …',
          'Bu yardımcı fiili **2. yere** koy.',
          'Asıl fiilin **Partizip II** biçimini **en sona** koy. Diğer her şey ikisinin arasına girer.',
        ),
        table(
          ['1. yer', '2. yer: haben / sein', 'orta', 'en son: Partizip II'],
          [
            ['[s:Ich]', '[v:habe]', '[t:gestern] [a:einen Film]', '[v:gesehen].'],
            ['[t:Gestern]', '[v:habe]', '[s:ich] [a:einen Film]', '[v:gesehen].'],
            ['[s:Meine Tochter]', '[v:ist]', '[t:nach Hause]', '[v:gegangen].'],
            ['[s:Wir]', '[v:haben]', '[t:lange]', '[v:gearbeitet].'],
          ],
          { layout: 'slots', hl: [1, 3], deCols: [0, 1, 2, 3] },
        ),
        rule('Partizip II **her zaman en sondadır** – arada ne kadar kelime olursa olsun: `[s:Ich] [v:habe] [t:gestern] [t:mit meiner Schwester] [t:in der Stadt] [a:Schuhe] [v:gekauft].`'),
        tip('Bu yapıya **cümle köprüsü** denir: `habe` köprünün bir ayağı, `gekauft` öbür ayağı. Geri kalan her şey ikisinin arasındadır.'),
      ),
      sec(
        'haben mi, sein mi?',
        cmp(
          {
            title: '**sein** + Partizip II',
            text: '**Hareket**: bir yerden bir yere (`gehen, fahren, kommen, fliegen, laufen`). **Durum değişimi** (`aufstehen, einschlafen, aufwachen, sterben, werden`). Bir de `sein`, `bleiben`, `passieren`.',
            ex: [
              ['[s:Ich] [v:bin] [t:nach Hause] [v:gegangen].', 'Eve gittim.'],
              ['[s:Er] [v:ist] [t:um sieben Uhr] [v:aufgestanden].', 'Saat yedide kalktı.'],
              ['[s:Wir] [v:sind] [t:zu Hause] [v:geblieben].', 'Evde kaldık.'],
            ],
          },
          {
            title: '**haben** + Partizip II',
            text: 'Geri kalan **bütün fiiller**: nesnesi olanlar (`kaufen, essen, sehen`), dönüşlü fiiller (`sich waschen`), `arbeiten, schlafen, wohnen` …',
            ex: [
              ['[s:Ich] [v:habe] [a:einen Kuchen] [v:gebacken].', 'Kek yaptım.'],
              ['[s:Sie] [v:hat] [t:gut] [v:geschlafen].', 'İyi uyudu.'],
              ['[s:Er] [v:hat] [t:viel] [v:gearbeitet].', 'Çok çalıştı.'],
            ],
          },
        ),
        tip('Kendine iki soru sor: "Bir yerden **bir yere** mi gittim?" – "Durumum **değişti** mi (uyandım, uykuya daldım …)?" Cevap evetse **sein**, değilse **haben**.'),
        warn('Dikkat: `schlafen` (uyumak) **haben** alır, çünkü durum değişmiyor: `Ich habe geschlafen.` Ama `einschlafen` (uykuya dalmak) **sein** alır: `Ich bin eingeschlafen.`'),
      ),
      sec(
        'Partizip II kısaca',
        table(
          ['fiil türü', 'kural', 'örnek'],
          [
            ['düzenli', 'ge- + kök + -t', 'machen → {ge}mach{t}'],
            ['düzensiz', 'ge- + kök + -en (kök değişebilir)', 'trinken → {ge}trunk{en}'],
            ['ayrılabilen', 'ön ek + ge + …', 'einkaufen → ein{ge}kauft'],
            ['-ieren ile biten', 'ge- yok, sonu -t', 'telefonieren → telefonier{t}'],
            ['be-, ver-, er- … ile başlayan', 'ge- yok', 'bezahlen → bezahl{t}'],
          ],
          { deCols: [2] },
        ),
        tip('Bütün kurallar ve uzun liste: **Partizip II nasıl yapılır?** konusunda.'),
      ),
      sec(
        'Soru, olumsuz cümle ve yan cümle',
        ex(
          ['[v:Hast] [s:du] [a:den Brief] [v:geschrieben]?', 'Mektubu yazdın mı?', 'Evet/hayır sorusu: `haben` başta, Partizip yine en sonda.'],
          ['[k:Wann] [v:bist] [s:du] [v:aufgestanden]?', 'Ne zaman kalktın?'],
          ['[s:Ich] [v:habe] [a:das] [n:nicht] [v:verstanden].', 'Bunu anlamadım.'],
          ['[s:Wir] [v:haben] [t:noch] [n:nicht] [v:gegessen].', 'Henüz yemek yemedik.'],
        ),
        p('Yan cümlede (`weil, dass, wenn` …) `haben` ya da `sein` **en sona** gider; Partizip II hemen önünde durur.'),
        ex(['[s:Ich] [v:bin] [t:müde], [k:weil] [s:ich] [t:lange] [v:gearbeitet] [v:habe].', 'Uzun süre çalıştığım için yorgunum.']),
      ),
      sec(
        'Perfekt ve Präteritum bir arada',
        p('Konuşmada iki geçmiş zaman yan yana kullanılır: çoğu fiil **Perfekt** ile, ama `sein`, `haben` ve modal fiiller **Präteritum** ile.'),
        ex(['[t:Gestern] [v:war] [s:ich] [t:krank]. [s:Ich] [v:habe] [t:den ganzen Tag] [v:geschlafen].', 'Dün hastaydım. Bütün gün uyudum.', '`war` (Präteritum) + `habe geschlafen` (Perfekt).']),
        rule('`ich bin … gewesen`, `ich habe … gehabt` yanlış değildir. Ama konuşmada çoğu zaman `ich war`, `ich hatte` denir.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich habe nach Berlin gefahren.', '[s:Ich] [v:bin] [t:nach Berlin] [v:gefahren].', 'Bir yerden bir yere gitmek: **sein**.'],
          ['Ich bin gegessen.', '[s:Ich] [v:habe] [v:gegessen].', '`essen` hareket de değil, durum değişimi de değil: **haben**.'],
          ['Ich habe gekauft ein Auto.', '[s:Ich] [v:habe] [a:ein Auto] [v:gekauft].', 'Partizip II en sona gider.'],
          ['Er hat gestern angeruft.', '[s:Er] [v:hat] [t:gestern] [v:angerufen].', '`anrufen` düzensizdir: `angerufen`. **ge** ön ekten sonra gelir.'],
          ['Ich habe gestudiert.', '[s:Ich] [v:habe] [v:studiert].', '`-ieren` ile biten fiiller `ge-` almaz.'],
          ['Wir haben um sieben Uhr aufgestanden.', '[s:Wir] [v:sind] [t:um sieben Uhr] [v:aufgestanden].', 'Kalkmak bir durum değişimidir: **sein**.'],
        ),
      ),
    ],
    confuse: [
      { id: 'prateritum', why: 'Aynı anlam: Präteritum yazı dilinde, Perfekt konuşmada.' },
      { id: 'partizip2', why: '`gemacht, gesehen, eingekauft`: Partizip II nasıl yapılır?' },
      { id: 'plusquamperfekt', why: '`hatte gemacht` = yapmıştım: geçmişten önceki geçmiş.' },
      { id: 'cumle-koprusu', why: 'Perfekt de bir cümle köprüsüdür: `habe … gekauft`.' },
    ],
    lessons: ['a2-perfekt-haben', 'a2-partizip', 'a2-perfekt-sein', 'b1-perfekt-praet'],
    keywords: ['Perfekt', 'geçmiş zaman', 'di\'li geçmiş', 'haben', 'sein', 'Partizip', 'gemacht', 'gegangen'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'partizip2',
    cat: 'zaman',
    level: 'A2',
    title: 'Partizip II nasıl yapılır?',
    de: 'Das Partizip II',
    short: 'Perfekt için gereken fiil biçimi: gemacht, gesehen, eingekauft, telefoniert. Kurallar ve en sık fiiller.',
    key: [
      'Düzenli fiiller: **ge- + kök + -t**: `machen → {ge}mach{t}`, `kaufen → {ge}kauf{t}`.',
      'Düzensiz fiiller: **ge- + kök + -en**, kök çoğu zaman değişir: `trinken → {ge}trunk{en}`.',
      'Ayrılabilen fiillerde **ge** ortaya girer: `einkaufen → ein{ge}kauft`.',
      '`-ieren` ile biten ve `be-, ver-, er-` gibi ön eklerle başlayan fiillerde **ge- yoktur**: `telefoniert`, `bezahlt`, `verstanden`.',
    ],
    sections: [
      sec(
        'Partizip II nedir?',
        p('Partizip II fiilin bir biçimidir. Tek başına cümle kurmaz; bir **yardımcı fiille** birlikte çalışır. Türkçedeki "yap**mış**, gel**miş**" gibi düşünebilirsin.'),
        list(
          'Perfekt: `[s:Ich] [v:habe] [v:gemacht].` (Yaptım.)',
          'Plusquamperfekt: `[s:Ich] [v:hatte] [v:gemacht].` (Yapmıştım.)',
          'Edilgen çatı (Passiv): `[s:Das] [v:wird] [v:gemacht].` (Bu yapılıyor.)',
          'Sıfat gibi: `die geschlossene Tür` (kapalı kapı)',
        ),
        ex(['[s:Ich] [v:habe] [a:Tee] [v:gekocht].', 'Çay yaptım.'], ['[s:Sie] [v:ist] [t:nach Hause] [v:gekommen].', 'Eve geldi.']),
      ),
      sec(
        'Düzenli fiiller: ge- … -t',
        p('Çoğu fiil düzenlidir. Kökün önüne **ge-**, sonuna **-t** gelir.'),
        table(
          ['mastar', 'Partizip II', 'Türkçe'],
          [
            ['machen', '{ge}mach{t}', 'yapmak'],
            ['kaufen', '{ge}kauf{t}', 'satın almak'],
            ['spielen', '{ge}spiel{t}', 'oynamak'],
            ['kochen', '{ge}koch{t}', 'pişirmek'],
            ['lernen', '{ge}lern{t}', 'öğrenmek'],
            ['hören', '{ge}hör{t}', 'duymak, dinlemek'],
            ['fragen', '{ge}frag{t}', 'sormak'],
            ['arbeiten', '{ge}arbeit{et}', 'çalışmak'],
            ['warten', '{ge}wart{et}', 'beklemek'],
          ],
          { deCols: [0, 1] },
        ),
        rule('Kök **-t** ya da **-d** ile bitiyorsa sona **-et** gelir: `arbeiten → gearbeit{et}`, `warten → gewart{et}`.'),
      ),
      sec(
        'Düzensiz fiiller: ge- … -en',
        p('Bu fiillerin Partizip\'i **ezberlenir**. Ama benzer olanları gruplar hâlinde öğrenmek işi kolaylaştırır:'),
        table(
          ['grup', 'mastar', 'Partizip II'],
          [
            ['ünlü aynı kalır', 'sehen, lesen, fahren, schlafen, essen, kommen', 'gesehen, gelesen, gefahren, geschlafen, gegessen, gekommen'],
            ['ei → ie', 'schreiben, bleiben', 'geschrieben, geblieben'],
            ['i → u', 'trinken, finden, singen', 'getrunken, gefunden, gesungen'],
            ['e → o', 'sprechen, helfen, nehmen', 'gesprochen, geholfen, genommen'],
            ['başka', 'gehen, stehen, sitzen, liegen', 'gegangen, gestanden, gesessen, gelegen'],
          ],
          { deCols: [1, 2] },
        ),
        tip('Düzensiz fiilleri **üç biçimle** ezberle: `trinken – trank – getrunken`. Sözlükte de böyle yazılır. Ortadaki biçim Präteritum\'dur.'),
        warn('`essen → gegessen`: ortada bir **g** daha var! **gessen** değil.'),
      ),
      sec(
        'Karışık fiiller: sonu -t ama kök değişir',
        p('Birkaç sık fiil düzenli fiiller gibi **-t** ile biter, ama kökü değişir. `sein` ve `werden` ise tamamen düzensizdir:'),
        table(
          ['mastar', 'Partizip II', 'Türkçe'],
          [
            ['denken', 'ged{a}ch{t}', 'düşünmek'],
            ['bringen', 'gebr{a}ch{t}', 'getirmek'],
            ['wissen', 'gew{u}ss{t}', 'bilmek'],
            ['kennen', 'gek{a}nn{t}', 'tanımak'],
            ['haben', 'gehab{t}', 'sahip olmak'],
            ['sein', 'gewesen', 'olmak'],
            ['werden', 'geworden', 'olmak (değişmek)'],
          ],
          { deCols: [0, 1] },
        ),
      ),
      sec(
        'Ayrılabilen fiiller: ge ortada',
        p('Ayrılabilen fiillerde (`einkaufen, anrufen, aufstehen` …) **ge** ön ek ile fiilin **arasına** girer. Hepsi tek kelime olarak yazılır.'),
        table(
          ['mastar', 'Partizip II', 'Türkçe'],
          [
            ['einkaufen', 'ein{ge}kauft', 'alışveriş yapmak'],
            ['anrufen', 'an{ge}rufen', 'telefonla aramak'],
            ['aufstehen', 'auf{ge}standen', 'kalkmak'],
            ['mitkommen', 'mit{ge}kommen', 'birlikte gelmek'],
            ['fernsehen', 'fern{ge}sehen', 'televizyon izlemek'],
            ['abholen', 'ab{ge}holt', 'gidip almak'],
          ],
          { deCols: [0, 1] },
        ),
        rule('Ön ek + **ge** + fiil: `ein·ge·kauft`. Ön ek önde kalır, **ge** hemen arkasından gelir.'),
      ),
      sec(
        'ge- almayan fiiller',
        list(
          '**-ieren** ile bitenler: `telefonieren → telefoniert`, `studieren → studiert`, `reparieren → repariert`, `passieren → passiert`.',
          '**be-** ile başlayanlar: `bezahlen → bezahlt`, `besuchen → besucht`, `bekommen → bekommen`.',
          '**ver-** ile başlayanlar: `verstehen → verstanden`, `vergessen → vergessen`, `verkaufen → verkauft`.',
          '**er-, ent-, emp-, zer-, ge-, miss-** ile başlayanlar: `erzählen → erzählt`, `gehören → gehört`.',
        ),
        tip('Bu ön ekler **vurgusuzdur**: be**zah**len, ver**ste**hen. Fiilin başında vurgusuz bir ön ek varsa `ge-` eklenmez.'),
        warn('`bekommen` ve `vergessen` Partizip\'te **değişmez**, mastarla aynı görünür: `Ich habe einen Brief bekommen.` – `Ich habe das vergessen.`'),
        ex(
          ['[s:Ich] [v:habe] [t:gestern] [t:lange] [v:telefoniert].', 'Dün uzun süre telefonda konuştum.'],
          ['[s:Wir] [v:haben] [a:die Rechnung] [v:bezahlt].', 'Faturayı ödedik.'],
          ['[s:Ich] [v:habe] [a:das] [n:nicht] [v:verstanden].', 'Bunu anlamadım.'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich habe getelefoniert.', '[s:Ich] [v:habe] [v:telefoniert].', '`-ieren` ile biten fiiller `ge-` almaz.'],
          ['Ich habe das Buch gelest.', '[s:Ich] [v:habe] [a:das Buch] [v:gelesen].', '`lesen` düzensizdir: `gelesen`.'],
          ['Ich habe Brot geeinkauft.', '[s:Ich] [v:habe] [a:Brot] [v:eingekauft].', 'Ayrılabilen fiilde **ge** ortaya girer.'],
          ['Er hat das nicht geverstanden.', '[s:Er] [v:hat] [a:das] [n:nicht] [v:verstanden].', '`ver-` ile başlayan fiiller `ge-` almaz.'],
          ['Ich habe gedenkt.', '[s:Ich] [v:habe] [v:gedacht].', '`denken` karışık bir fiildir: `gedacht`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'perfekt', why: 'Partizip II\'yi `haben` ya da `sein` ile kullanırsın.' },
      { id: 'ayrilabilen', why: 'Ayrılabilen fiiller: `ein·ge·kauft`.' },
      { id: 'plusquamperfekt', why: '`hatte` / `war` + Partizip II.' },
      { id: 'passiv', why: '`wird` + Partizip II = edilgen çatı.' },
    ],
    lessons: ['a2-partizip', 'a2-perfekt-haben', 'a2-perfekt-sein', 'a2-trennbar'],
    known: ['werden', 'gewartet', 'gesungen', 'gestanden', 'gesessen', 'gedacht', 'gebracht', 'gekannt', 'gehabt', 'gewesen', 'geworden'],
    keywords: ['Partizip', 'Partizip II', 'ge-', 'gemacht', 'gegessen', 'düzensiz fiiller', 'eingekauft', 'telefoniert'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'prateritum',
    cat: 'zaman',
    level: 'B1',
    title: 'Yazıda geçmiş zaman: Präteritum',
    de: 'Das Präteritum',
    short: 'Kitapta, gazetede, masalda geçmiş zaman. Konuşmada da: war, hatte, modal fiiller ve birkaç sık fiil.',
    key: [
      'Präteritum **tek parçalıdır**: `[s:Ich] [v:kaufte] [a:Brot].` Perfekt\'te iki parça vardı: `habe … gekauft`.',
      'Düzenli fiil: kök + **-te**: `kaufen → kauf{te}`, `machen → mach{te}`.',
      'Düzensiz fiilin kökü değişir: `gehen → ging`, `kommen → kam`, `sehen → sah`.',
      '`ich` ve `er / sie / es` biçimi **aynıdır**: `ich war – er war`, `ich ging – sie ging`.',
      'Anlamı Perfekt ile **aynıdır**. Fark: Präteritum yazı dilinde, Perfekt konuşmada.',
    ],
    sections: [
      sec(
        'Präteritum ne zaman kullanılır?',
        list(
          '**Kitap, hikâye, masal**: `[s:Es] [v:war] [t:einmal] [s:ein König] …` (Bir varmış bir yokmuş, bir kral varmış …)',
          '**Gazete, haber, rapor**: `[s:Der Zug] [v:kam] [t:zu spät].` (Tren geç geldi.)',
          '**Konuşmada da**: `sein`, `haben` ve modal fiiller: `[s:Ich] [v:war] [t:müde].` `[s:Ich] [v:hatte] [n:keine] [a:Zeit].` `[s:Ich] [v:musste] [v:arbeiten].`',
          '**Konuşmada sık olanlar**: `es gab` (vardı), `ich dachte` (sandım), `ich wusste` (biliyordum), `es ging` (oldu, yürüdü).',
        ),
        ex(
          ['[t:Gestern] [v:war] [s:ich] [t:beim Arzt].', 'Dün doktordaydım.'],
          ['[s:Ich] [v:dachte], [s:du] [v:kommst] [t:heute].', 'Bugün geleceğini sandım.'],
          ['[t:Früher] [v:gab] [s:es] [t:hier] [n:keinen] [a:Supermarkt].', 'Eskiden burada süpermarket yoktu.'],
        ),
      ),
      sec(
        'Düzenli fiiller: -te',
        p('Düzenli fiillerde köke **-te** eklenir, sonra kişi eki gelir. `ich` ve `er / sie / es` ile başka ek **gelmez**.'),
        table(
          ['kişi', 'machen (yapmak)', 'arbeiten (çalışmak)'],
          [
            ['ich', 'mach{te}', 'arbeit{ete}'],
            ['du', 'mach{test}', 'arbeit{etest}'],
            ['er / sie / es', 'mach{te}', 'arbeit{ete}'],
            ['wir', 'mach{ten}', 'arbeit{eten}'],
            ['ihr', 'mach{tet}', 'arbeit{etet}'],
            ['sie / Sie', 'mach{ten}', 'arbeit{eten}'],
          ],
          { deCols: [0, 1, 2] },
        ),
        rule('Kök **-t** ya da **-d** ile bitiyorsa araya **-e-** girer: `arbeit{ete}`, `wart{ete}`.'),
        ex(['[s:Er] [v:wohnte] [t:zehn Jahre] [t:in Berlin].', 'On yıl Berlin\'de oturdu.'], ['[t:Früher] [v:spielten] [s:wir] [t:jeden Tag] [t:im Park].', 'Eskiden her gün parkta oynardık.', 'Türkçedeki **-ardı** (oynardık) da Almancada geçmiş zamanla söylenir.']),
      ),
      sec(
        'Düzensiz fiiller: kök değişir',
        p('Düzensiz fiillerde **-te** gelmez; **kök değişir**. `ich` ve `er` ile ek yine yoktur: `ich ging`, `er ging`, ama `wir ging{en}`.'),
        table(
          ['mastar', 'Präteritum', 'Perfekt', 'Türkçe'],
          [
            ['sein', 'war', 'ist gewesen', 'olmak'],
            ['haben', 'hatte', 'hat gehabt', 'sahip olmak'],
            ['werden', 'wurde', 'ist geworden', 'olmak (değişmek)'],
            ['gehen', 'ging', 'ist gegangen', 'gitmek'],
            ['kommen', 'kam', 'ist gekommen', 'gelmek'],
            ['sehen', 'sah', 'hat gesehen', 'görmek'],
            ['geben', 'gab', 'hat gegeben', 'vermek'],
            ['fahren', 'fuhr', 'ist gefahren', '(araçla) gitmek'],
            ['lesen', 'las', 'hat gelesen', 'okumak'],
            ['schreiben', 'schrieb', 'hat geschrieben', 'yazmak'],
            ['sprechen', 'sprach', 'hat gesprochen', 'konuşmak'],
            ['trinken', 'trank', 'hat getrunken', 'içmek'],
            ['finden', 'fand', 'hat gefunden', 'bulmak'],
            ['bleiben', 'blieb', 'ist geblieben', 'kalmak'],
            ['nehmen', 'nahm', 'hat genommen', 'almak'],
            ['essen', 'aß', 'hat gegessen', 'yemek'],
            ['schlafen', 'schlief', 'hat geschlafen', 'uyumak'],
            ['denken', 'dachte', 'hat gedacht', 'düşünmek'],
            ['wissen', 'wusste', 'hat gewusst', 'bilmek'],
            ['bringen', 'brachte', 'hat gebracht', 'getirmek'],
          ],
          { deCols: [0, 1, 2] },
        ),
        tip('Hepsini birden ezberleme. Önce en sık olanları öğren: `war, hatte, ging, kam, gab, sah, fand, dachte, wusste`.'),
      ),
      sec(
        'sein, haben ve modal fiiller',
        p('Bu fiiller **konuşmada da** Präteritum ile kullanılır. `Ich bin müde gewesen` yerine çoğu zaman `Ich war müde` denir.'),
        table(
          ['kişi', 'sein', 'haben', 'können', 'müssen'],
          [
            ['ich', 'war', 'hatte', 'konnte', 'musste'],
            ['du', 'warst', 'hattest', 'konntest', 'musstest'],
            ['er / sie / es', 'war', 'hatte', 'konnte', 'musste'],
            ['wir', 'waren', 'hatten', 'konnten', 'mussten'],
            ['ihr', 'wart', 'hattet', 'konntet', 'musstet'],
            ['sie / Sie', 'waren', 'hatten', 'konnten', 'mussten'],
          ],
          { deCols: [0, 1, 2, 3, 4] },
        ),
        rule('Modal fiillerde **noktalar (Umlaut) düşer**: `können → konnte`, `müssen → musste`, `dürfen → durfte`, `mögen → mochte`. Ayrıca: `wollen → wollte`, `sollen → sollte`.'),
        ex(['[t:Gestern] [v:konnte] [s:ich] [n:nicht] [v:kommen]. [s:Ich] [v:musste] [v:arbeiten].', 'Dün gelemedim. Çalışmam gerekiyordu.']),
        warn('`ich konnte` (yapabildim) ile `ich könnte` (yapabilirdim) karışmasın! Noktalı `könnte` geçmiş zaman değildir, **Konjunktiv II**\'dir: rica ve ihtimal bildirir.'),
      ),
      sec(
        'Aynı olay, iki üslup',
        cmp(
          { title: 'Konuşurken: Perfekt', ex: [['[t:Gestern] [v:bin] [s:ich] [t:in die Stadt] [v:gegangen]. [s:Ich] [v:habe] [a:Schuhe] [v:gekauft].', 'Dün şehre gittim. Ayakkabı aldım.']] },
          { title: 'Yazarken: Präteritum', ex: [['[t:Gestern] [v:ging] [s:ich] [t:in die Stadt]. [s:Ich] [v:kaufte] [a:Schuhe].', 'Dün şehre gittim. Ayakkabı aldım.']] },
        ),
        rule('Anlam **aynıdır**. Türkçedeki -di / -miş farkı gibi bir fark **yoktur**; sadece üslup farkı vardır.'),
        tip('Kuzey Almanya\'da insanlar konuşurken de Präteritum\'u daha sık kullanır. Güneyde (Bavyera, Avusturya, İsviçre) konuşmada neredeyse hep Perfekt duyarsın.'),
      ),
      sec(
        'Cümledeki yeri',
        p('Präteritum tek parçalı olduğu için **Präsens gibi** davranır: ana cümlede **2. yerde**, yan cümlede **en sonda**. Ayrılabilen fiiller ana cümlede yine ayrılır.'),
        ex(
          ['[t:Um sieben Uhr] [v:stand] [s:ich] [v:auf].', 'Saat yedide kalktım.', 'Ayrılabilen fiil: `aufstehen → stand … auf`.'],
          ['[s:Er] [v:rief] [a:mich] [t:gestern] [v:an].', 'Dün beni aradı.'],
          ['[s:Ich] [v:wusste] [n:nicht], [k:dass] [s:er] [t:krank] [v:war].', 'Hasta olduğunu bilmiyordum.'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Er gehte nach Hause.', '[s:Er] [v:ging] [t:nach Hause].', '`gehen` düzensizdir: `ging`.'],
          ['Wir könnten gestern nicht kommen.', '[s:Wir] [v:konnten] [t:gestern] [n:nicht] [v:kommen].', 'Geçmiş: noktasız `konnten`. `könnten` "-ebilirdik" demektir.'],
          ['Ich konnte nicht gekommen.', '[s:Ich] [v:konnte] [n:nicht] [v:kommen].', 'Modal fiilden sonra **mastar** gelir, Partizip değil.'],
          ['Gestern ich war krank.', '[t:Gestern] [v:war] [s:ich] [t:krank].', 'Präteritum\'da da fiil 2. yerde.'],
          ['Ich mochte gern einen Kaffee.', '[s:Ich] [v:möchte] [t:gern] [a:einen Kaffee].', 'Şimdi istiyorsan `möchte` (isterim). `mochte` = severdim (geçmiş).'],
        ),
      ),
    ],
    confuse: [
      { id: 'perfekt', why: 'Aynı anlam, konuşma dili: `habe … gekauft`.' },
      { id: 'plusquamperfekt', why: '`hatte gekauft` = almıştım: daha önceki geçmiş.' },
      { id: 'konjunktiv2', why: '`konnte` (geçmiş) ile `könnte` (rica, ihtimal) farkı.' },
      { id: 'zamanlar-genel', why: 'Bütün zamanlar bir arada.' },
    ],
    lessons: ['a2-war-hatte', 'b1-praeteritum', 'b1-praet-stark', 'b1-modal-praet', 'b1-perfekt-praet'],
    known: ['König', 'arbeitetet', 'stand', 'brachte', 'mochte', 'wohnte', 'spielten', 'gehabt', 'geworden', 'gedacht'],
    keywords: ['Präteritum', 'Imperfekt', 'geçmiş zaman', 'yazı dili', 'war', 'hatte', 'ging', 'konnte', 'Es war einmal'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'plusquamperfekt',
    cat: 'zaman',
    level: 'B1',
    title: 'Geçmişten önceki geçmiş: Plusquamperfekt',
    de: 'Das Plusquamperfekt',
    short: 'Geçmişteki bir olaydan daha önce olanı anlatır: gelmiştim, yemiştik. hatte / war + Partizip II.',
    key: [
      'Plusquamperfekt = **hatte** ya da **war** + Partizip II: `[s:Ich] [v:hatte] [t:schon] [v:gegessen].` (Çoktan yemiştim.)',
      'Türkçedeki **-mıştı, -mişti** ekine çok benzer: gel**miş**tim, ye**miş**tik.',
      'haben mi, sein mi? **Perfekt\'teki gibi**: `habe gegessen → hatte gegessen`, `bin gegangen → war gegangen`.',
      'En sık `nachdem` (-dikten sonra) ile kullanılır: `[k:Nachdem] [s:ich] [v:gegessen] [v:hatte], [v:ging] [s:ich] [t:spazieren].`',
    ],
    sections: [
      sec(
        'Ne işe yarar?',
        p('Geçmişte **iki olay** var ve biri **daha önce** olmuş. Daha önce olanı Plusquamperfekt ile, sonra olanı Präteritum ya da Perfekt ile anlatırsın.'),
        steps('Önce: tren kalkmıştı → `[s:Der Zug] [v:war] [v:abgefahren].`', 'Sonra: ben istasyona geldim → `[s:Ich] [v:kam] [t:zum Bahnhof].`'),
        ex(['[k:Als] [s:ich] [t:zum Bahnhof] [v:kam], [v:war] [s:der Zug] [t:schon] [v:abgefahren].', 'İstasyona geldiğimde tren çoktan kalkmıştı.']),
      ),
      sec(
        'Nasıl kurulur?',
        p('Perfekt\'teki `habe / bin` yerine onların **geçmiş biçimi** gelir: `hatte / war`. Partizip II aynı kalır ve yine **en sonda** durur.'),
        table(
          ['1. yer', '2. yer: hatte / war', 'orta', 'en son: Partizip II'],
          [
            ['[s:Ich]', '[v:hatte]', '[t:schon]', '[v:gegessen].'],
            ['[s:Wir]', '[v:waren]', '[t:schon] [t:nach Hause]', '[v:gegangen].'],
            ['[s:Sie]', '[v:hatte]', '[a:den Schlüssel]', '[v:vergessen].'],
          ],
          { layout: 'slots', hl: [1, 3], deCols: [0, 1, 2, 3] },
        ),
        table(
          ['kişi', 'haben → hatte', 'sein → war'],
          [
            ['ich', 'hatte gemacht', 'war gegangen'],
            ['du', 'hattest gemacht', 'warst gegangen'],
            ['er / sie / es', 'hatte gemacht', 'war gegangen'],
            ['wir', 'hatten gemacht', 'waren gegangen'],
            ['ihr', 'hattet gemacht', 'wart gegangen'],
            ['sie / Sie', 'hatten gemacht', 'waren gegangen'],
          ],
          { deCols: [0, 1, 2] },
        ),
      ),
      sec(
        'Türkçe ile karşılaştırma',
        cmp(
          { title: 'Türkçe', text: 'gel-**miş**-**ti**-m: iki ek üst üste. Önce **-miş**, sonra **-ti**.' },
          { title: 'Almanca', text: 'İki biçim yan yana: `war` (geçmiş) + `gekommen` (Partizip II).', ex: [['[s:Ich] [v:war] [t:schon] [v:gekommen].', 'Ben çoktan gelmiştim.']] },
        ),
        rule('Türkçede **-mıştı** dediğin yerde Almancada çoğu zaman **Plusquamperfekt** kullanırsın.'),
        ex(['[s:Ich] [v:hatte] [t:noch nie] [a:Schnee] [v:gesehen].', 'Daha önce hiç kar görmemiştim.'], ['[s:Er] [v:hatte] [d:mir] [a:das] [t:schon] [v:gesagt].', 'Bunu bana zaten söylemişti.']),
      ),
      sec(
        'nachdem ile: zaman kayması',
        p('`nachdem` (-dikten sonra) ile kurulan cümlede **önce olan iş bir zaman daha geride** durur. Buna **zaman kayması** denir.'),
        ex(
          ['[k:Nachdem] [s:ich] [v:gegessen] [v:hatte], [v:ging] [s:ich] [t:spazieren].', 'Yemek yedikten sonra yürüyüşe çıktım.', 'Geçmişte: Plusquamperfekt → Präteritum.'],
          ['[k:Nachdem] [s:ich] [v:gegessen] [v:habe], [v:gehe] [s:ich] [t:spazieren].', 'Yemek yedikten sonra yürüyüşe çıkarım.', 'Şimdi, her zaman: Perfekt → Präsens.'],
        ),
        rule('`nachdem` cümlesindeki fiil, ana cümleden **bir zaman daha geçmiş** olur: Plusquamperfekt + Präteritum, ya da Perfekt + Präsens.'),
        tip('`nachdem` cümlesi öndeyse ana cümle **fiille** başlar: `…, ging ich spazieren.` Yan cümle 1. yeri doldurur.'),
      ),
      sec(
        'Ne zaman gerekmez?',
        p('Plusquamperfekt konuşmada **çok sık değildir**. Olayları sırasıyla anlatıyorsan, ya da `zuerst … dann` (önce … sonra) diyorsan, Perfekt yeter:'),
        ex(['[t:Zuerst] [v:habe] [s:ich] [v:gegessen], [t:dann] [v:bin] [s:ich] [t:spazieren] [v:gegangen].', 'Önce yemek yedim, sonra yürüyüşe çıktım.']),
        tip('Plusquamperfekt\'i özellikle **bir şey anlatırken** ve **yazarken** kullan: "Eve geldiğimde herkes çoktan yemişti."'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Nachdem ich esse, gehe ich spazieren.', '[k:Nachdem] [s:ich] [v:gegessen] [v:habe], [v:gehe] [s:ich] [t:spazieren].', '`nachdem` ile iki cümlede aynı zaman kullanılmaz: önce olan iş bir zaman daha geçmiştir.'],
          ['Nachdem ich gegessen hatte, gehe ich spazieren.', '[k:Nachdem] [s:ich] [v:gegessen] [v:hatte], [v:ging] [s:ich] [t:spazieren].', 'Plusquamperfekt ile Präteritum birlikte gider.'],
          ['Ich hatte nach Hause gegangen.', '[s:Ich] [v:war] [t:nach Hause] [v:gegangen].', 'Hareket fiili: Perfekt\'te `bin`, Plusquamperfekt\'te `war`.'],
          ['Als ich ankam, der Zug war schon weg.', '[k:Als] [s:ich] [v:ankam], [v:war] [s:der Zug] [t:schon] [t:weg].', 'Yan cümle 1. yeri doldurur: ana cümle fiille başlar.'],
        ),
      ),
    ],
    confuse: [
      { id: 'perfekt', why: '`habe gegessen` (yedim) – `hatte gegessen` (yemiştim).' },
      { id: 'prateritum', why: 'Sonra olan iş çoğu zaman Präteritum ile anlatılır.' },
      { id: 'zaman-yan-cumle', why: '`nachdem, bevor, als, während`: zaman bildiren yan cümleler.' },
    ],
    lessons: ['b1-nachdem', 'b1p-zeiten', 'b1-perfekt-praet'],
    known: ['ankam'],
    keywords: ['Plusquamperfekt', '-mıştı', 'geçmişin geçmişi', 'nachdem', 'hatte gemacht', 'war gegangen'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'futur',
    cat: 'zaman',
    level: 'B1',
    title: 'Gelecek zaman: Futur I',
    de: 'Das Futur I',
    short: 'werden (2. yer) + mastar (en son). Söz, plan ve tahmin için. Günlük konuşmada çoğu zaman Präsens yeter.',
    key: [
      'Futur I = **werden** + **mastar**: `[s:Ich] [v:werde] [a:dich] [t:morgen] [v:anrufen].` (Seni yarın arayacağım.)',
      '`werden` **2. yerde**, mastar **en sonda** – bu da bir cümle köprüsüdür.',
      'Zaman kelimesi varsa çoğu zaman **Präsens** yeter: `[t:Morgen] [v:rufe] [s:ich] [a:dich] [v:an].`',
      'Futur **tahmin** de bildirir: `[s:Er] [v:wird] [t:wohl] [t:krank] [v:sein].` (Herhalde hastadır.)',
    ],
    sections: [
      sec(
        'Futur ne zaman kullanılır?',
        list(
          '**Söz verirken**: `[s:Ich] [v:werde] [d:dir] [v:helfen].` (Sana yardım edeceğim – söz.)',
          '**Plan ve karar**, özellikle zaman kelimesi yoksa: `[s:Ich] [v:werde] [a:Deutsch] [v:lernen].`',
          '**Tahmin**, gelecek ya da şimdi için: `[s:Es] [v:wird] [v:regnen].` – `[s:Sie] [v:wird] [t:zu Hause] [v:sein].`',
          '**Resmî dilde, haberlerde**: `[s:Die Preise] [v:werden] [v:steigen].`',
        ),
        ex(
          ['[s:Ich] [v:werde] [d:dir] [v:helfen].', 'Sana yardım edeceğim.'],
          ['[s:Es] [v:wird] [t:morgen] [v:regnen].', 'Yarın yağmur yağacak.'],
          ['[s:Das] [v:wird] [t:schwierig] [v:sein].', 'Bu zor olacak.'],
        ),
      ),
      sec(
        'Nasıl kurulur?',
        table(
          ['kişi', 'werden'],
          [
            ['ich', 'werde'],
            ['du', 'w{irst}'],
            ['er / sie / es', 'w{ird}'],
            ['wir', 'werden'],
            ['ihr', 'werdet'],
            ['sie / Sie', 'werden'],
          ],
          { deCols: [0, 1] },
        ),
        rule('`du wirst`, `er wird` **düzensizdir**. "du werdest" ya da "er werdet" diye biçimler yoktur.'),
        table(
          ['1. yer', '2. yer: werden', 'orta', 'en son: mastar'],
          [
            ['[s:Ich]', '[v:werde]', '[t:morgen] [a:den Arzt]', '[v:anrufen].'],
            ['[t:Nächstes Jahr]', '[v:werden]', '[s:wir] [t:nach Deutschland]', '[v:fahren].'],
            ['[s:Es]', '[v:wird]', '[t:morgen]', '[v:regnen].'],
          ],
          { layout: 'slots', hl: [1, 3], deCols: [0, 1, 2, 3] },
        ),
        tip('Ayrılabilen fiil mastarda **bitişik** kalır: `Ich werde dich anrufen.` Präsens\'te ise ayrılır: `Ich rufe dich an.`'),
      ),
      sec(
        'Futur mu, Präsens mi?',
        cmp(
          { title: 'Präsens + zaman kelimesi', text: 'Günlük konuşmada **en sık** kullanılan. Zaman kelimesi geleceği zaten gösterir.', ex: [['[t:Morgen] [v:fahre] [s:ich] [t:nach Hamburg].', 'Yarın Hamburg\'a gidiyorum.']] },
          {
            title: 'Futur I',
            text: 'Söz, kararlılık, tahmin – ya da zaman kelimesi yoksa.',
            ex: [
              ['[s:Ich] [v:werde] [t:nie wieder] [v:rauchen].', 'Bir daha asla sigara içmeyeceğim.'],
              ['[s:Wir] [v:werden] [a:das] [v:schaffen].', 'Bunu başaracağız.'],
            ],
          },
        ),
        rule('Türkçede gelecek için hep **-ecek** dersin. Almancada ise `morgen`, `am Montag` gibi bir zaman kelimesi varsa **Präsens** daha doğal gelir.'),
      ),
      sec(
        'Tahmin: wohl, sicher',
        p('`werden` + `wohl` (herhalde) ile **şu anki** bir durum hakkında tahmin yürütürsün. Türkçedeki "-dır, -olmalı" gibi.'),
        ex(['[s:Er] [v:wird] [t:wohl] [t:noch] [t:im Büro] [v:sein].', 'Herhalde hâlâ bürodadır.'], ['[s:Sie] [v:wird] [t:sicher] [t:müde] [v:sein].', 'Kesin yorgundur.']),
        tip('Tahmin için modal fiiller de kullanılır: `Er muss krank sein.` (Kesin hasta.) – `Er könnte krank sein.` (Hasta olabilir.)'),
      ),
      sec(
        'werden\'in üç görevi',
        p('`werden` fiili üç farklı işte çalışır. Hangisi olduğunu anlamak için **cümlenin sonuna bak**:'),
        cmp(
          { title: 'werden + mastar = **gelecek** (Futur)', ex: [['[s:Ich] [v:werde] [v:arbeiten].', 'Çalışacağım.']] },
          { title: 'werden + Partizip II = **edilgen** (Passiv)', ex: [['[s:Das Auto] [v:wird] [v:repariert].', 'Araba tamir ediliyor.']] },
          { title: 'werden + isim / sıfat = **olmak** (değişim)', ex: [['[s:Meine Tochter] [v:wird] Ärztin.', 'Kızım doktor oluyor.'], ['[s:Es] [v:wird] [t:kalt].', 'Hava soğuyor.']] },
        ),
        rule('Sonda **mastar** varsa Futur, **Partizip II** varsa Passiv, **isim ya da sıfat** varsa "olmak".'),
        warn('`würde` ayrı bir biçimdir (Konjunktiv II): `[s:Ich] [v:würde] [t:gern] [v:kommen].` = Gelmeyi isterdim. Bu gelecek değil, **dilek**tir.'),
      ),
      sec(
        'Futur II (kısaca)',
        p('Futur II gelecekte **bitmiş olacak** bir işi anlatır: `Bis Freitag werde ich die Arbeit beendet haben.` (Cumaya kadar işi bitirmiş olacağım.) Çok seyrek kullanılır.'),
        p('Daha çok geçmiş hakkında **tahmin** için duyarsın: `Er wird den Zug verpasst haben.` (Herhalde treni kaçırmıştır.)'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich werde morgen anrufen dich.', '[s:Ich] [v:werde] [a:dich] [t:morgen] [v:anrufen].', 'Mastar en sona gider.'],
          ['Er werdet kommen.', '[s:Er] [v:wird] [v:kommen].', '`er wird` – düzensiz.'],
          ['Morgen ich werde arbeiten.', '[t:Morgen] [v:werde] [s:ich] [v:arbeiten].', 'Çekimli fiil (`werde`) 2. yerde.'],
          ['Ich würde morgen nach Berlin fahren.', '[s:Ich] [v:werde] [t:morgen] [t:nach Berlin] [v:fahren].', 'Plan ve gelecek için `werde`. `würde` "-erdim" demektir (dilek, rica).'],
        ),
      ),
    ],
    confuse: [
      { id: 'prasens', why: 'Zaman kelimesiyle gelecek: `Morgen fahre ich.`' },
      { id: 'passiv', why: '`wird gemacht`: werden + Partizip II.' },
      { id: 'konjunktiv2', why: '`würde` = -erdim: dilek ve rica.' },
      { id: 'cumle-koprusu', why: '`werde … anrufen`: mastar en sonda.' },
      { id: 'tahmin', why: '`muss, dürfte, könnte`: modal fiillerle tahmin.' },
    ],
    lessons: ['b1-futur'],
    known: ['wohl', 'sicher', 'beendet', 'verpasst'],
    keywords: ['Futur', 'gelecek zaman', 'werden', 'werde', '-ecek', 'tahmin', 'Futur II', 'würde'],
  },
];
