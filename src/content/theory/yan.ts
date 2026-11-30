// Konu anlatımı – Bağlaçlar ve yan cümleler (Konnektoren und Nebensätze)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, steps, table, tip, warn, wrong } from './build';

export const YAN: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'neden',
    cat: 'yan',
    level: 'A2',
    title: 'Sebep ve sonuç: weil, denn, deshalb',
    de: 'Gründe und Folgen',
    short: 'Neden? → weil (fiil sonda) ya da denn (normal sıra). Bu yüzden → deshalb (fiil hemen arkasında).',
    key: [
      '`weil` ve `denn` = **çünkü**, `deshalb` = **bu yüzden**. Anlamları yakın, ama **cümle sırası** farklı.',
      '`weil` → çekimli fiil **en sonda**: `…, [k:weil] [s:ich] [t:krank] [v:bin].`',
      '`denn` → **normal sıra** (fiil 2. yerde): `…, [k:denn] [s:ich] [v:bin] [t:krank].`',
      '`deshalb` → **sonucu** söyler ve 1. yeri alır; fiil hemen arkasından gelir: `…, [k:deshalb] [v:bleibe] [s:ich] [t:zu Hause].`',
    ],
    sections: [
      sec(
        'Sebep mi, sonuç mu?',
        p('"Neden?" sorusunun cevabı **sebep**tir: hastayım. Bundan çıkan şey **sonuç**tur: evde kalıyorum. Almancada sebep için `weil, da, denn`, sonuç için `deshalb, deswegen, darum` kullanılır.'),
        ex(
          ['[s:Ich] [v:bleibe] [t:zu Hause], [k:weil] [s:ich] [t:krank] [v:bin].', 'Hasta olduğum için evde kalıyorum.', 'sebep: `weil`'],
          ['[s:Ich] [v:bin] [t:krank], [k:deshalb] [v:bleibe] [s:ich] [t:zu Hause].', 'Hastayım, bu yüzden evde kalıyorum.', 'sonuç: `deshalb`'],
        ),
      ),
      sec(
        'Üç kelime, üç sıra',
        cmp(
          { title: '`weil` + fiil en sonda (yan cümle)', ex: [['[s:Ich] [v:komme] [n:nicht], [k:weil] [s:ich] [v:arbeiten] [v:muss].', 'Gelmiyorum, çünkü çalışmam gerekiyor.']] },
          { title: '`denn` + normal sıra', ex: [['[s:Ich] [v:komme] [n:nicht], [k:denn] [s:ich] [v:muss] [v:arbeiten].', 'Gelmiyorum, çünkü çalışmam gerekiyor.']] },
          { title: '`deshalb` + fiil hemen arkasında', ex: [['[s:Ich] [v:muss] [v:arbeiten], [k:deshalb] [v:komme] [s:ich] [n:nicht].', 'Çalışmam gerekiyor, bu yüzden gelmiyorum.']] },
        ),
        rule('`denn` cümlede **yer saymaz**; arkasından normal bir cümle gelir. `deshalb` ise **1. yeri** doldurur; fiil hemen arkasından gelir.'),
      ),
      sec(
        'weil cümlesi önde ve cevapta',
        p('`weil` cümlesi başa da gelebilir. O zaman bütün yan cümle 1. yeri doldurur; ana cümle **fiille** başlar.'),
        ex(
          ['[k:Weil] [s:ich] [t:müde] [v:bin], [v:gehe] [s:ich] [t:ins Bett].', 'Yorgun olduğum için yatıyorum.'],
          ['[k:Warum] [v:kommst] [s:du] [n:nicht]? – [k:Weil] [s:ich] [n:keine] [a:Zeit] [v:habe].', 'Neden gelmiyorsun? – Çünkü vaktim yok.', 'Konuşmada `weil` cümlesi tek başına cevap olabilir.'],
        ),
        warn('`denn` cümlesi başa gelemez ve tek başına cevap olamaz. "Denn ich habe keine Zeit." yerine: `Weil ich keine Zeit habe.`'),
      ),
      sec(
        'da, wegen, deswegen',
        list(
          '`da` = çünkü (`weil` gibi, fiil sonda). Çoğu zaman cümlenin **başında**, bilinen bir sebep için kullanılır.',
          '`wegen` + isim = … yüzünden: `wegen der Krankheit`. Arkasından cümle değil, **isim** gelir.',
          '`deswegen` ve `darum` = `deshalb` (bu yüzden).',
        ),
        ex(
          ['[k:Da] [s:es] [v:regnet], [v:bleiben] [s:wir] [t:zu Hause].', 'Yağmur yağdığı için evde kalıyoruz.'],
          ['[g:Wegen der Krankheit] [v:kann] [s:ich] [n:nicht] [v:arbeiten].', 'Hastalık yüzünden çalışamıyorum.'],
          ['[s:Es] [v:regnet], [k:deswegen] [v:nehme] [s:ich] [a:den Bus].', 'Yağmur yağıyor, bu yüzden otobüse biniyorum.'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich bleibe zu Hause, weil ich bin krank.', '[s:Ich] [v:bleibe] [t:zu Hause], [k:weil] [s:ich] [t:krank] [v:bin].', '`weil`den sonra çekimli fiil **en sona** gider.'],
          ['Ich bin krank, deshalb ich bleibe zu Hause.', '[s:Ich] [v:bin] [t:krank], [k:deshalb] [v:bleibe] [s:ich] [t:zu Hause].', '`deshalb`tan hemen sonra fiil gelir.'],
          ['Ich komme nicht, denn ich arbeiten muss.', '[s:Ich] [v:komme] [n:nicht], [k:denn] [s:ich] [v:muss] [v:arbeiten].', '`denn`den sonra normal sıra: çekimli fiil 2. yerde.'],
          ['Weil ich müde bin, ich gehe ins Bett.', '[k:Weil] [s:ich] [t:müde] [v:bin], [v:gehe] [s:ich] [t:ins Bett].', 'Yan cümle öndeyse ana cümle fiille başlar.'],
        ),
      ),
    ],
    confuse: [
      { id: 'yan-cumle', why: 'Yan cümlede fiil en sonda.' },
      { id: 'baglac-turleri', why: '`und, aber, denn` sayılmaz; `deshalb` sayılır.' },
      { id: 'zit', why: 'Beklenmeyen sonuç: `obwohl`, `trotzdem`.' },
      { id: 'amac', why: 'Amaç: `damit`, `um … zu`.' },
    ],
    lessons: ['a2-weil', 'a2-denn', 'b1-weil-da', 'b1-gruende'],
    known: ['deswegen', 'wegen', 'Krankheit', 'darum'],
    keywords: ['weil', 'denn', 'deshalb', 'deswegen', 'da', 'wegen', 'çünkü', 'bu yüzden', 'sebep'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'dass-ob',
    cat: 'yan',
    level: 'A2',
    title: 'dass ve ob: -dığını, -ip -mediğini',
    de: 'Nebensätze mit dass und ob',
    short: 'dass = -dığını (bilgi), ob = -ip -mediğini (soru). İkisinden sonra fiil en sonda. dass ile das karışmasın!',
    key: [
      '`dass` bir **bilgiyi** aktarır: `[s:Ich] [v:weiß], [k:dass] [s:du] [t:müde] [v:bist].` (Yorgun olduğunu biliyorum.)',
      '`ob` bir **soruyu** aktarır: `[s:Ich] [v:weiß] [n:nicht], [k:ob] [s:er] [v:kommt].` (Gelip gelmeyeceğini bilmiyorum.)',
      'İkisinden sonra çekimli fiil **en sonda**.',
      '`dass` (çift s, bağlaç) ile `das` (artikel ya da "bu") farklıdır.',
    ],
    sections: [
      sec(
        'dass ne işe yarar?',
        p('Türkçede "Yorgun **olduğunu** biliyorum", "Geleceğini **umuyorum**" deriz: fiile **-dığını, -eceğini** eklenir. Almancada bunun yerine **dass** ile bir yan cümle kurulur.'),
        ex(
          ['[s:Ich] [v:glaube], [k:dass] [s:er] [v:kommt].', 'Geleceğini sanıyorum.'],
          ['[s:Ich] [v:hoffe], [k:dass] [s:es] [d:dir] [t:gut] [v:geht].', 'Umarım iyisindir.'],
          ['[s:Er] [v:sagt], [k:dass] [s:er] [n:keine] [a:Zeit] [v:hat].', 'Vakti olmadığını söylüyor.'],
        ),
      ),
      sec(
        'dass\'tan önce gelen fiiller ve kalıplar',
        list(
          'Fiiller: `wissen` (bilmek), `glauben` / `denken` (sanmak), `hoffen` (ummak), `sagen` (söylemek), `finden` (bence …), `meinen` (düşünmek).',
          'Kalıplar: `Es ist gut, dass …` – `Ich bin froh, dass …` (… memnunum) – `Es tut mir leid, dass …` (… için üzgünüm).',
        ),
        ex(['[s:Ich] [v:finde], [k:dass] [s:das] [t:teuer] [v:ist].', 'Bence bu pahalı.'], ['[s:Es] [v:tut] [d:mir] [t:leid], [k:dass] [s:ich] [t:zu spät] [v:komme].', 'Geç kaldığım için üzgünüm.']),
      ),
      sec(
        'ob: bir soruyu aktarmak',
        p('`ob` bir evet/hayır sorusunu aktarır: "Gelecek mi?" → "Gelip gelmeyeceğini …". Türkçede **-ip -mediğini** ya da **acaba** gibi.'),
        ex(
          ['[v:Kommt] [s:er]? → [s:Ich] [v:weiß] [n:nicht], [k:ob] [s:er] [v:kommt].', 'Gelecek mi? → Gelip gelmeyeceğini bilmiyorum.'],
          ['[s:Ich] [v:frage], [k:ob] [s:du] [a:Zeit] [v:hast].', 'Vaktin olup olmadığını soruyorum.'],
        ),
        rule('Biliyorsan **dass**; bilmiyorsan ya da soruyorsan **ob**.'),
      ),
      sec(
        'Cümle sırası',
        table(
          ['ana cümle', 'bağlaç', 'özne', 'orta', 'en son: fiil'],
          [
            ['[s:Ich] [v:weiß],', '[k:dass]', '[s:du]', '[t:heute]', '[v:arbeitest].'],
            ['[s:Ich] [v:glaube],', '[k:dass]', '[s:er]', '[t:morgen]', '[v:kommt].'],
            ['[s:Ich] [v:weiß] [n:nicht],', '[k:ob]', '[s:sie]', '[a:Kinder]', '[v:hat].'],
          ],
          { layout: 'slots', hl: [4], deCols: [0, 1, 2, 3, 4] },
        ),
        rule('İki parçalı fiilde çekimli parça en sondadır: `…, dass er gekommen ist.` – `…, dass ich arbeiten muss.`'),
      ),
      sec(
        'dass mı, das mı?',
        cmp(
          { title: '`dass` (ss): bağlaç', text: 'Virgülden sonra bir yan cümle başlatır; anlamı "-dığını".', ex: [['[s:Ich] [v:weiß], [k:dass] [s:das] [t:teuer] [v:ist].', 'Bunun pahalı olduğunu biliyorum.']] },
          { title: '`das` (s): artikel ya da "bu"', text: 'Bir ismin önünde ya da "bu" anlamında.', ex: [['[s:Das Kind] [v:spielt].', 'Çocuk oynuyor.']] },
        ),
        tip('Kısa yol: Yerine "**bu**" koyabiliyorsan ya da arkasından bir isim geliyorsa `das`. "**-dığını**" anlamındaysa `dass`.'),
      ),
      sec(
        'Konuşmada dass düşebilir',
        p('Konuşmada `dass` bazen söylenmez. O zaman **normal sıra** gelir: fiil 2. yerde.'),
        ex(['[s:Ich] [v:glaube], [s:er] [v:kommt] [t:morgen].', 'Sanırım yarın geliyor.', '`dass` yok → fiil 2. yerde.'], ['[s:Ich] [v:glaube], [k:dass] [s:er] [t:morgen] [v:kommt].', 'Yarın geleceğini sanıyorum.', '`dass` var → fiil en sonda.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich weiß, dass du bist müde.', '[s:Ich] [v:weiß], [k:dass] [s:du] [t:müde] [v:bist].', '`dass`tan sonra fiil en sona gider.'],
          ['Ich weiß, das du müde bist.', '[s:Ich] [v:weiß], [k:dass] [s:du] [t:müde] [v:bist].', 'Bağlaç `dass` çift s ile yazılır.'],
          ['Ich weiß nicht, dass er kommt.', '[s:Ich] [v:weiß] [n:nicht], [k:ob] [s:er] [v:kommt].', '"Gelip gelmeyeceğini bilmiyorum" = `ob`.'],
          ['Ich frage, wenn du Zeit hast.', '[s:Ich] [v:frage], [k:ob] [s:du] [a:Zeit] [v:hast].', 'Soru aktarırken `ob`; `wenn` "-se" demektir.'],
        ),
      ),
    ],
    confuse: [
      { id: 'dolayli-soru', why: '`Wissen Sie, wo …?`: dolaylı sorular.' },
      { id: 'yan-cumle', why: 'Yan cümlede fiil en sonda.' },
      { id: 'wenn-als-wann', why: '`wenn` = -se, -dığında.' },
      { id: 'ilgi-cumlesi', why: '`das` ilgi zamiri de olabilir: `das Kind, das …`' },
    ],
    lessons: ['a2-dass', 'b1-indirekt'],
    known: ['ob', 'froh'],
    keywords: ['dass', 'ob', 'das', '-dığını', 'yan cümle', 'glauben', 'hoffen'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'wenn-als-wann',
    cat: 'yan',
    level: 'B1',
    title: 'wenn, als, wann: üç farklı "-dığında"',
    de: 'wenn, als oder wann?',
    short: 'als = geçmişte bir kez. wenn = her seferinde, şimdi, gelecek ve koşul. wann = soru (ne zaman?).',
    key: [
      '`als`: **geçmişte bir kez** (ya da bir dönem): `[k:Als] [s:ich] [t:ein Kind] [v:war], …` (Çocukken …)',
      '`wenn`: **her seferinde**, şimdi, gelecek ve **koşul**: `[k:Wenn] [s:ich] [a:Zeit] [v:habe], [v:komme] [s:ich].`',
      '`wann`: **soru** kelimesidir (ne zaman?): `[k:Wann] [v:kommst] [s:du]?`',
      'Üçünden sonra da yan cümlede fiil **en sonda**.',
    ],
    sections: [
      sec(
        'Türkçede tek ek, Almancada üç kelime',
        p('Türkçede "-dığında, -ınca, -ken" deriz: çocuk**ken**, eve gel**diğimde**, eve gel**ince**. Almancada üç farklı kelime vardır. Seçim **zamana** ve **kaç kez** olduğuna bağlıdır.'),
        table(
          ['kelime', 'ne zaman?', 'örnek'],
          [
            ['[k:als]', 'geçmişte bir kez', '[k:Als] [s:ich] [t:nach Deutschland] [v:kam], …'],
            ['[k:wenn]', 'her seferinde, şimdi, gelecek, koşul', '[k:Wenn] [s:ich] [a:Zeit] [v:habe], …'],
            ['[k:wann]', 'soru: ne zaman?', '[k:Wann] [v:kommst] [s:du]?'],
          ],
          { deCols: [0, 2] },
        ),
      ),
      sec(
        'als: geçmişte bir kez',
        ex(
          ['[k:Als] [s:ich] [t:ein Kind] [v:war], [v:wohnte] [s:ich] [t:in Izmir].', 'Çocukken İzmir\'de oturuyordum.'],
          ['[k:Als] [s:ich] [t:nach Deutschland] [v:kam], [v:konnte] [s:ich] [n:kein] [a:Deutsch].', 'Almanya\'ya geldiğimde hiç Almanca bilmiyordum.'],
        ),
        rule('`als` sadece **geçmiş** için ve **bir kez** olan (ya da bir dönem süren) şey için: çocukken, gençken, Almanya\'ya geldiğimde.'),
      ),
      sec(
        'wenn: her seferinde, şimdi, gelecek, koşul',
        ex(
          ['[k:Wenn] [s:es] [v:regnet], [v:bleiben] [s:wir] [t:zu Hause].', 'Yağmur yağarsa evde kalırız.', 'koşul: -se'],
          ['[k:Wenn] [s:ich] [t:morgen] [t:in Berlin] [v:bin], [v:besuche] [s:ich] [a:dich].', 'Yarın Berlin\'e gittiğimde seni ziyaret ederim.', 'gelecek'],
          ['[k:Immer wenn] [s:ich] [t:nach Hause] [v:komme], [v:ist] [s:das Essen] [t:fertig].', 'Ne zaman eve gelsem yemek hazır oluyor.', 'her seferinde'],
          ['[k:Wenn] [s:wir] [a:Oma] [v:besuchten], [v:kochte] [s:sie] [t:immer].', 'Nineyi ne zaman ziyaret etsek hep yemek yapardı.', 'geçmişte her seferinde'],
        ),
      ),
      sec(
        'als mı, wenn mi? Kontrol',
        steps(
          'Olay geçmişte mi? Değilse → **wenn**.',
          'Geçmişteyse: bir kez mi oldu (ya da bir dönem mi)? Evetse → **als**.',
          'Geçmişte birçok kez olduysa (her seferinde) → **wenn**, çoğu zaman `immer wenn`.',
        ),
      ),
      sec(
        'wann: sadece soru',
        p('`wann` sadece soru sorarken kullanılır: doğrudan (`Wann kommst du?`) ya da dolaylı (`Ich weiß nicht, wann er kommt.`). "-dığında" anlamında **asla** `wann` kullanılmaz.'),
        ex(['[k:Wann] [v:beginnt] [s:der Kurs]?', 'Kurs ne zaman başlıyor?'], ['[s:Ich] [v:weiß] [n:nicht], [k:wann] [s:der Zug] [v:kommt].', 'Trenin ne zaman geleceğini bilmiyorum.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Wenn ich ein Kind war, wohnte ich in Izmir.', '[k:Als] [s:ich] [t:ein Kind] [v:war], [v:wohnte] [s:ich] [t:in Izmir].', 'Geçmişte bir dönem: `als`.'],
          ['Als ich morgen Zeit habe, komme ich.', '[k:Wenn] [s:ich] [t:morgen] [a:Zeit] [v:habe], [v:komme] [s:ich].', 'Gelecek: `wenn`.'],
          ['Wann ich nach Hause komme, koche ich.', '[k:Wenn] [s:ich] [t:nach Hause] [v:komme], [v:koche] [s:ich].', '"-dığında" anlamında `wann` kullanılmaz.'],
          ['Als ich nach Deutschland kam, ich konnte kein Deutsch.', '[k:Als] [s:ich] [t:nach Deutschland] [v:kam], [v:konnte] [s:ich] [n:kein] [a:Deutsch].', 'Yan cümle öndeyse ana cümle fiille başlar.'],
        ),
      ),
    ],
    confuse: [
      { id: 'zaman-yan-cumle', why: '`bevor, nachdem, während`: başka zaman bağlaçları.' },
      { id: 'konjunktiv2', why: '`Wenn ich Zeit hätte, …`: gerçek olmayan koşul.' },
      { id: 'w-sorulari', why: '`wann?`: soru kelimesi.' },
      { id: 'dass-ob', why: '`ob` ile `wenn` karışmasın.' },
    ],
    lessons: ['a2-wenn', 'b1-als-wenn'],
    known: ['besuchten', 'kochte'],
    keywords: ['wenn', 'als', 'wann', '-dığında', '-ken', 'koşul', 'immer wenn'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'zaman-yan-cumle',
    cat: 'yan',
    level: 'B1',
    title: 'Zaman bildiren yan cümleler: bevor, nachdem, während …',
    de: 'Temporale Nebensätze',
    short: 'bevor (-meden önce), nachdem (-dikten sonra), während (-ken), bis (-e kadar), seit (-den beri), sobald (-ır -mez).',
    key: [
      '`bevor` = **-meden önce**: `[k:Bevor] [s:ich] [v:esse], [v:wasche] [s:ich] [d:mir] [a:die Hände].`',
      '`nachdem` = **-dikten sonra** (zaman kayması!): `[k:Nachdem] [s:ich] [v:gegessen] [v:habe], [v:trinke] [s:ich] [a:Tee].`',
      '`während` = **-ken**: `[k:Während] [s:ich] [v:koche], [v:hört] [s:sie] [a:Musik].`',
      'Hepsinden sonra çekimli fiil **en sonda**.',
    ],
    sections: [
      sec(
        'Zaman bağlaçları bir bakışta',
        table(
          ['bağlaç', 'Türkçe', 'örnek'],
          [
            ['[k:bevor]', '-meden önce', '[k:Bevor] [s:ich] [v:esse], …'],
            ['[k:nachdem]', '-dikten sonra', '[k:Nachdem] [s:ich] [v:gegessen] [v:habe], …'],
            ['[k:während]', '-ken', '[k:Während] [s:ich] [v:koche], …'],
            ['[k:bis]', '-e kadar', '[v:Warte], [k:bis] [s:ich] [v:komme].'],
            ['[k:seit]', '-den beri', '[k:Seit] [s:ich] [t:hier] [v:wohne], …'],
            ['[k:sobald]', '-ır -mez', '[k:Sobald] [s:ich] [t:zu Hause] [v:bin], …'],
            ['[k:solange]', '-dığı sürece', '[k:Solange] [s:du] [t:krank] [v:bist], …'],
          ],
          { deCols: [0, 2] },
        ),
        tip('`als` ve `wenn` de zaman bildirir; onlar için **wenn, als, wann** konusuna bak.'),
      ),
      sec(
        'bevor ve nachdem',
        cmp(
          { title: '`bevor` = -meden önce', ex: [['[k:Bevor] [s:ich] [t:ins Bett] [v:gehe], [v:lese] [s:ich] [a:ein Buch].', 'Yatmadan önce kitap okurum.']] },
          { title: '`nachdem` = -dikten sonra', ex: [['[k:Nachdem] [s:ich] [v:gegessen] [v:habe], [v:gehe] [s:ich] [t:spazieren].', 'Yemek yedikten sonra yürüyüşe çıkarım.']] },
        ),
        rule('`nachdem` ile **zaman kayması** olur: yan cümle bir zaman daha geçmiştir. Perfekt + Präsens ya da Plusquamperfekt + Präteritum. Ayrıntılar **Plusquamperfekt** konusunda.'),
      ),
      sec(
        'während, bis, seit',
        ex(
          ['[k:Während] [s:ich] [v:koche], [v:hört] [s:meine Tochter] [a:Musik].', 'Ben yemek yaparken kızım müzik dinliyor.'],
          ['[v:Warte] [t:hier], [k:bis] [s:ich] [v:komme].', 'Ben gelene kadar burada bekle.'],
          ['[k:Seit] [s:ich] [t:in Deutschland] [v:wohne], [v:lerne] [s:ich] [a:Deutsch].', 'Almanya\'da oturduğumdan beri Almanca öğreniyorum.'],
        ),
      ),
      sec(
        'sobald ve solange',
        ex(
          ['[k:Sobald] [s:ich] [t:zu Hause] [v:bin], [v:rufe] [s:ich] [a:dich] [v:an].', 'Eve varır varmaz seni ararım.'],
          ['[k:Solange] [s:du] [t:krank] [v:bist], [v:bleibst] [s:du] [t:im Bett].', 'Hasta olduğun sürece yatakta kalırsın.'],
        ),
      ),
      sec(
        'Edat mı, bağlaç mı?',
        table(
          ['edat + isim', 'bağlaç + cümle', 'Türkçe'],
          [
            ['vor dem Essen', 'bevor ich esse', 'yemekten önce / yemeden önce'],
            ['nach dem Essen', 'nachdem ich gegessen habe', 'yemekten sonra / yedikten sonra'],
            ['während des Essens', 'während ich esse', 'yemek sırasında / yerken'],
            ['seit dem Umzug', 'seit ich umgezogen bin', 'taşınmadan beri / taşındığımdan beri'],
          ],
          { deCols: [0, 1] },
        ),
        rule('Arkasından **isim** geliyorsa edat (`vor, nach, während, seit`), **cümle** geliyorsa bağlaç (`bevor, nachdem, während, seit`).'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Bevor ich esse, ich wasche mir die Hände.', '[k:Bevor] [s:ich] [v:esse], [v:wasche] [s:ich] [d:mir] [a:die Hände].', 'Yan cümle öndeyse ana cümle fiille başlar.'],
          ['Vor ich esse, wasche ich mir die Hände.', '[k:Bevor] [s:ich] [v:esse], [v:wasche] [s:ich] [d:mir] [a:die Hände].', 'Cümle geliyorsa `bevor`; `vor` sadece isimle.'],
          ['Nachdem ich esse, trinke ich Tee.', '[k:Nachdem] [s:ich] [v:gegessen] [v:habe], [v:trinke] [s:ich] [a:Tee].', '`nachdem` ile zaman kayması: Perfekt + Präsens.'],
          ['Während ich koche, sie hört Musik.', '[k:Während] [s:ich] [v:koche], [v:hört] [s:sie] [a:Musik].', 'Yan cümleden sonra hemen fiil gelir.'],
        ),
      ),
    ],
    confuse: [
      { id: 'wenn-als-wann', why: '`als` ve `wenn`: -dığında.' },
      { id: 'plusquamperfekt', why: '`nachdem` ile zaman kayması.' },
      { id: 'edat-zaman', why: '`vor, nach, seit` + isim.' },
      { id: 'yan-cumle', why: 'Yan cümlede fiil en sonda.' },
    ],
    lessons: ['b1-nachdem', 'b1-als-wenn'],
    known: ['des', 'sobald', 'solange', 'Umzug', 'umgezogen', 'warte'],
    keywords: ['bevor', 'nachdem', 'während', 'bis', 'seit', 'sobald', 'solange', 'zaman cümlesi'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'zit',
    cat: 'yan',
    level: 'B1',
    title: '-e rağmen: obwohl, trotzdem, trotz',
    de: 'Gegensätze: obwohl, trotzdem, trotz',
    short: 'obwohl (-dığı hâlde, fiil sonda), trotzdem (yine de, fiil hemen arkasında), trotz + isim (-e rağmen).',
    key: [
      '`obwohl` = **-dığı hâlde**: `[s:Ich] [v:arbeite], [k:obwohl] [s:ich] [t:müde] [v:bin].`',
      '`trotzdem` = **yine de**: `[s:Ich] [v:bin] [t:müde], [k:trotzdem] [v:arbeite] [s:ich].`',
      '`trotz` + isim = **-e rağmen**: `[g:trotz des Regens]`.',
      '`aber` (ama) basit karşıtlık; `sondern` (… değil, …) olumsuzu düzeltir.',
    ],
    sections: [
      sec(
        'Beklenmeyen sonuç',
        p('Bazen bir şey **beklenenin tersine** olur: Yorgunum – normalde dinlenirim – ama çalışıyorum. Türkçede "yorgun **olduğum hâlde**" ya da "yorgunum, **yine de** …" deriz.'),
        ex(
          ['[s:Ich] [v:arbeite], [k:obwohl] [s:ich] [t:müde] [v:bin].', 'Yorgun olduğum hâlde çalışıyorum.', '`obwohl`: fiil en sonda.'],
          ['[s:Ich] [v:bin] [t:müde], [k:trotzdem] [v:arbeite] [s:ich].', 'Yorgunum, yine de çalışıyorum.', '`trotzdem`: 1. yerde, fiil hemen arkasında.'],
          ['[g:Trotz des Regens] [v:gehen] [s:wir] [t:spazieren].', 'Yağmura rağmen yürüyüşe çıkıyoruz.', '`trotz` + isim (Genitiv).'],
        ),
      ),
      sec(
        'weil ile obwohl, deshalb ile trotzdem',
        table(
          ['', 'beklenen sonuç', 'beklenmeyen sonuç'],
          [
            ['yan cümle (fiil sonda)', 'weil (çünkü)', 'obwohl (-dığı hâlde)'],
            ['ana cümle (fiil hemen arkada)', 'deshalb (bu yüzden)', 'trotzdem (yine de)'],
            ['isim', 'wegen (… yüzünden)', 'trotz (… rağmen)'],
          ],
        ),
        cmp(
          { title: 'Beklenen: weil', ex: [['[s:Ich] [v:bleibe] [t:zu Hause], [k:weil] [s:ich] [t:krank] [v:bin].', 'Hasta olduğum için evde kalıyorum.']] },
          { title: 'Beklenmeyen: obwohl', ex: [['[s:Ich] [v:gehe] [t:zur Arbeit], [k:obwohl] [s:ich] [t:krank] [v:bin].', 'Hasta olduğum hâlde işe gidiyorum.']] },
        ),
        rule('`obwohl` `weil` gibi çalışır (fiil sonda). `trotzdem` `deshalb` gibi çalışır (fiil hemen arkasında).'),
      ),
      sec(
        'aber ve sondern',
        cmp(
          { title: '`aber` = ama', text: 'İki bilgi yan yana; ikincisi biraz karşıt.', ex: [['[s:Das Auto] [v:ist] [t:alt], [k:aber] [s:es] [v:fährt] [t:gut].', 'Araba eski ama iyi gidiyor.']] },
          { title: '`sondern` = … değil, …', text: 'Olumsuz bir cümleden sonra yanlışı düzeltir.', ex: [['[s:Er] [v:ist] [n:nicht] [t:dumm], [k:sondern] [t:faul].', 'Aptal değil, tembel.']] },
        ),
        rule('`sondern` sadece **olumsuzdan** (`nicht, kein`) sonra ve bir şeyi **düzeltirken** gelir.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Obwohl ich bin müde, arbeite ich.', '[k:Obwohl] [s:ich] [t:müde] [v:bin], [v:arbeite] [s:ich].', '`obwohl`dan sonra fiil en sonda.'],
          ['Ich bin müde, trotzdem ich arbeite.', '[s:Ich] [v:bin] [t:müde], [k:trotzdem] [v:arbeite] [s:ich].', '`trotzdem`dan hemen sonra fiil.'],
          ['Trotz ich müde bin, arbeite ich.', '[k:Obwohl] [s:ich] [t:müde] [v:bin], [v:arbeite] [s:ich].', 'Cümle geliyorsa `obwohl`; `trotz` sadece isimle.'],
          ['Er ist nicht dumm, aber faul.', '[s:Er] [v:ist] [n:nicht] [t:dumm], [k:sondern] [t:faul].', 'Olumsuzu düzeltirken `sondern`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'neden', why: '`weil, deshalb`: beklenen sonuç.' },
      { id: 'genitiv', why: '`trotz, wegen` + Genitiv.' },
      { id: 'baglac-turleri', why: '`aber, sondern`: bağlaç türleri.' },
    ],
    lessons: ['b1-obwohl'],
    known: ['des', 'trotz', 'dumm', 'faul'],
    keywords: ['obwohl', 'trotzdem', 'trotz', 'sondern', 'aber', 'rağmen', 'yine de'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'amac',
    cat: 'yan',
    level: 'B1',
    title: 'Amaç: damit ve um … zu',
    de: 'Finalsätze: damit und um … zu',
    short: 'Ne için? Özne aynıysa um … zu, farklıysa damit. İsimle: für / zum.',
    key: [
      '**Aynı özne** → `um … zu`: `[s:Ich] [v:lerne] [a:Deutsch], [k:um] [t:hier] [v:zu arbeiten].`',
      '**Farklı özne** → `damit`: `[s:Ich] [v:spare] [a:Geld], [k:damit] [s:meine Kinder] [v:studieren] [v:können].`',
      '`damit` cümlesinde çekimli fiil en sonda; `um … zu` kısmında özne yok, `zu` + mastar en sonda.',
      'İsimle: `für die Prüfung` (sınav için), `zum Lernen` (ders çalışmak için).',
    ],
    sections: [
      sec(
        'Amaç: … için',
        p('Türkçede amacı **-mek için** ya da **-sin diye** ile söyleriz. Almancada iki yol vardır: `um … zu` ve `damit`. Hangisini seçeceğin iki cümlenin **öznelerine** bağlıdır.'),
        ex(['[s:Ich] [v:lerne] [a:Deutsch], [k:um] [t:in Deutschland] [v:zu arbeiten].', 'Almanya\'da çalışmak için Almanca öğreniyorum.', 'Öğrenen de çalışacak olan da: ben.']),
      ),
      sec(
        'Aynı özne: um … zu',
        ex(
          ['[s:Wir] [v:sparen], [k:um] [a:ein Auto] [v:zu kaufen].', 'Araba almak için para biriktiriyoruz.'],
          ['[s:Er] [v:geht] [t:zum Arzt], [k:um] [a:ein Rezept] [v:zu holen].', 'Reçete almak için doktora gidiyor.'],
        ),
        rule('`um … zu` kısmının **öznesi yoktur**. `zu` + mastar en sondadır. Ayrılabilen fiilde `zu` ortaya girer: `um früh aufzustehen`.'),
      ),
      sec(
        'Farklı özne: damit',
        ex(
          ['[s:Ich] [v:spare] [a:Geld], [k:damit] [s:meine Kinder] [v:studieren] [v:können].', 'Çocuklarım okuyabilsin diye para biriktiriyorum.'],
          ['[s:Ich] [v:spreche] [t:langsam], [k:damit] [s:du] [a:mich] [v:verstehst].', 'Beni anlayasın diye yavaş konuşuyorum.'],
        ),
        rule('İki cümlenin öznesi **farklıysa** mutlaka `damit` kullanılır.'),
      ),
      sec(
        'Nasıl seçerim?',
        steps(
          'Ana cümlenin öznesini bul: `Ich lerne …` → ich.',
          'Amaç cümlesinin öznesini bul: `… ich arbeite` → ich.',
          'Aynıysa `um … zu`, farklıysa `damit`.',
        ),
        tip('Aynı özneyle `damit` de kullanılabilir: `Ich lerne, damit ich arbeiten kann.` Ama `um … zu` daha kısa ve doğaldır.'),
      ),
      sec(
        'İsimle: für ve zum',
        ex(['[s:Ich] [v:lerne] [a:für die Prüfung].', 'Sınav için çalışıyorum.'], ['[t:Zum Lernen] [v:brauche] [s:ich] [a:Ruhe].', 'Ders çalışmak için sessizliğe ihtiyacım var.']),
        tip('`zum` + büyük harfle yazılan mastar: `zum Kochen` (yemek yapmak için), `zum Schlafen` (uyumak için).'),
        warn('`für`un arkasından **cümle gelmez**: "für Deutsch zu lernen" yanlış → `um Deutsch zu lernen`.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich lerne Deutsch, für in Deutschland zu arbeiten.', '[s:Ich] [v:lerne] [a:Deutsch], [k:um] [t:in Deutschland] [v:zu arbeiten].', '"… için" + fiil = `um … zu`.'],
          ['Ich spare Geld, um meine Kinder zu studieren.', '[s:Ich] [v:spare] [a:Geld], [k:damit] [s:meine Kinder] [v:studieren] [v:können].', 'Özneler farklı: `damit`.'],
          ['Ich spreche langsam, damit du verstehst mich.', '[s:Ich] [v:spreche] [t:langsam], [k:damit] [s:du] [a:mich] [v:verstehst].', '`damit`ten sonra fiil en sonda.'],
          ['Ich lerne, um zu bestehen die Prüfung.', '[s:Ich] [v:lerne], [k:um] [a:die Prüfung] [v:zu bestehen].', '`zu` + mastar en sonda.'],
        ),
      ),
    ],
    confuse: [
      { id: 'zu-mastar', why: '`zu` + mastar: diğer kullanımlar.' },
      { id: 'neden', why: 'Sebep: `weil`, `denn`.' },
      { id: 'yan-cumle', why: 'Yan cümlede fiil en sonda.' },
    ],
    lessons: ['b1-damit', 'b1-zu-inf'],
    known: ['Ruhe', 'Lernen', 'Rezept'],
    keywords: ['damit', 'um zu', 'amaç', 'için', 'zum', 'für'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'ilgi-cumlesi',
    cat: 'yan',
    level: 'B1',
    title: 'İlgi cümleleri: der Mann, der …',
    de: 'Relativsätze',
    short: 'Bir ismi açıklayan yan cümle: der Mann, der neben uns wohnt (yanımızda oturan adam). İlgi zamiri cinsiyet ve hâle göre değişir.',
    key: [
      'İlgi cümlesi bir ismi **açıklar**: `[s:Der Mann], [s:der] [t:neben uns] [v:wohnt], [v:ist] [t:nett].` (Yanımızda oturan adam kibar.)',
      'Türkçede açıklama ismin **önüne** gelir (yanımızda otur**an** adam). Almancada ismin **arkasına**.',
      'İlgi zamirinin **cinsiyeti** isimden, **hâli** ilgi cümlesindeki görevden gelir.',
      'İlgi cümlesinde fiil **en sonda**; önünde ve arkasında **virgül** vardır.',
    ],
    sections: [
      sec(
        'İlgi cümlesi nedir?',
        cmp(
          { title: 'Türkçe: açıklama önde', text: 'yanımızda otur**an** adam – açıklama sıfat gibi ismin **önünde**.' },
          { title: 'Almanca: açıklama arkada', text: 'Açıklama ayrı bir cümle olarak ismin **arkasına** gelir.', ex: [['der Mann, [s:der] [t:neben uns] [v:wohnt]', 'yanımızda oturan adam']] },
        ),
        ex(['[s:Das] [v:ist] die Frau, [s:die] [t:in der Bäckerei] [v:arbeitet].', 'Bu, fırında çalışan kadın.']),
      ),
      sec(
        'İlgi zamirleri',
        table(
          ['hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['Nominativ', 'der', 'die', 'das', 'die'],
            ['Akkusativ', 'den', 'die', 'das', 'die'],
            ['Dativ', 'dem', 'der', 'dem', 'd{enen}'],
            ['Genitiv', 'd{essen}', 'd{eren}', 'd{essen}', 'd{eren}'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        rule('İlgi zamirleri neredeyse artikellerle aynıdır. Farklı olanlar: Dativ çoğul **denen**, Genitiv **dessen / deren**.'),
      ),
      sec(
        'Cinsiyet isimden, hâl görevden',
        steps(
          'İsmin cinsiyetine bak: `der Mann` → eril.',
          'Bu kişi ilgi cümlesinde ne yapıyor? Özne mi (Nominativ), nesne mi (Akkusativ), "kime" mi (Dativ)?',
          'Tablodan seç: eril + Akkusativ = `den`.',
        ),
        ex(
          ['der Mann, [s:der] [t:hier] [v:wohnt]', 'burada oturan adam', 'Adam oturuyor → özne → `der`'],
          ['der Mann, [a:den] [s:ich] [v:kenne]', 'tanıdığım adam', 'Adamı tanıyorum → Akkusativ → `den`'],
          ['der Mann, [d:dem] [s:ich] [v:helfe]', 'yardım ettiğim adam', 'Adama yardım ediyorum → Dativ → `dem`'],
        ),
      ),
      sec(
        'Edatla ilgi cümlesi',
        p('Fiil bir edat istiyorsa edat, ilgi zamirinin **önüne** gelir:'),
        ex(
          ['die Frau, [d:mit der] [s:ich] [v:arbeite]', 'birlikte çalıştığım kadın'],
          ['die Stadt, [d:in der] [s:ich] [v:wohne]', 'oturduğum şehir'],
          ['der Freund, [a:auf den] [s:ich] [v:warte]', 'beklediğim arkadaş'],
        ),
        tip('Yer için `wo` da kullanılır: `die Stadt, wo ich wohne`. Konuşmada çok sık duyulur.'),
      ),
      sec(
        'was ve wo',
        list(
          '`alles, nichts, etwas, das` kelimelerinden sonra **was**: `Das ist alles, was ich weiß.` (Bütün bildiğim bu.)',
          'Yer için **wo**: `Das ist das Haus, wo ich geboren bin.` (Bu, doğduğum ev.)',
        ),
      ),
      sec(
        'Virgül ve fiilin yeri',
        p('İlgi cümlesi virgülle başlar ve virgülle biter. Fiil en sondadır. Ana cümle virgülden sonra devam eder.'),
        ex(
          ['[s:Die Kinder], [s:die] [t:im Garten] [v:spielen], [v:sind] [t:laut].', 'Bahçede oynayan çocuklar gürültülü.'],
          ['[s:Der Kollege], [s:dessen Auto] [t:kaputt] [v:ist], [v:kommt] [t:mit dem Bus].', 'Arabası bozuk olan iş arkadaşı otobüsle geliyor.'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Der Mann, der wohnt neben uns, ist nett.', '[s:Der Mann], [s:der] [t:neben uns] [v:wohnt], [v:ist] [t:nett].', 'İlgi cümlesinde fiil en sonda.'],
          ['Der Mann, die ich kenne, ist Arzt.', '[s:Der Mann], [a:den] [s:ich] [v:kenne], [v:ist] Arzt.', 'Cinsiyet isimden (eril), hâl görevden (Akkusativ): `den`.'],
          ['die Frau, der ich mit arbeite', 'die Frau, [d:mit der] [s:ich] [v:arbeite]', 'Edat ilgi zamirinin önüne gelir.'],
          ['Das ist alles, das ich weiß.', '[s:Das] [v:ist] alles, [a:was] [s:ich] [v:weiß].', '`alles`ten sonra `was`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'yan-cumle', why: 'Yan cümlede fiil en sonda.' },
      { id: 'hal-genel', why: '`der, den, dem`: hâller.' },
      { id: 'dass-ob', why: '`das` (ilgi zamiri) ile `dass` (bağlaç) farkı.' },
    ],
    lessons: ['b1-relativ', 'b1-relativ-praep'],
    known: ['denen', 'dessen', 'deren', 'Bäckerei'],
    keywords: ['Relativsatz', 'ilgi cümlesi', 'der die das', 'den', 'dem', 'denen', 'dessen', 'was', 'wo'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'iki-parcali',
    cat: 'yan',
    level: 'B1+',
    title: 'İki parçalı bağlaçlar: entweder … oder, weder … noch',
    de: 'Doppelkonnektoren',
    short: 'ya … ya da, ne … ne, hem … hem, sadece … değil … de, ne kadar … o kadar.',
    key: [
      '`entweder … oder` = **ya … ya da**: `Entweder du kommst, oder ich gehe.`',
      '`weder … noch` = **ne … ne**: `Ich trinke weder Kaffee noch Tee.` Zaten olumsuzdur: ayrıca `nicht` gelmez!',
      '`sowohl … als auch` = **hem … hem**: `Ich spreche sowohl Türkisch als auch Deutsch.`',
      '`je … desto` = **ne kadar … o kadar**: `Je mehr ich lerne, desto besser spreche ich.`',
    ],
    sections: [
      sec(
        'Bir bakışta',
        table(
          ['bağlaç', 'Türkçe', 'örnek'],
          [
            ['entweder … oder', 'ya … ya da', 'entweder heute oder morgen'],
            ['weder … noch', 'ne … ne', 'weder Kaffee noch Tee'],
            ['sowohl … als auch', 'hem … hem', 'sowohl Türkisch als auch Deutsch'],
            ['nicht nur … sondern auch', 'sadece … değil, … de', 'nicht nur nett, sondern auch klug'],
            ['zwar … aber', 'gerçi … ama', 'zwar teuer, aber gut'],
            ['je … desto', 'ne kadar … o kadar', 'je mehr, desto besser'],
          ],
          { deCols: [0, 2] },
        ),
      ),
      sec(
        'entweder … oder ve weder … noch',
        ex(
          ['[k:Entweder] [s:du] [v:kommst] [t:heute], [k:oder] [s:wir] [v:sehen] [a:uns] [t:morgen].', 'Ya bugün gelirsin ya da yarın görüşürüz.'],
          ['[s:Ich] [v:trinke] [k:weder] [a:Kaffee] [k:noch] [a:Tee].', 'Ne kahve ne çay içerim.'],
        ),
        warn('`weder … noch` zaten olumsuzdur. Ayrıca `nicht` ya da `kein` ekleme: "Ich trinke weder keinen Kaffee …" **yanlış**.'),
      ),
      sec(
        'sowohl … als auch ve nicht nur … sondern auch',
        ex(
          ['[s:Ich] [v:spreche] [k:sowohl] [a:Türkisch] [k:als auch] [a:Deutsch].', 'Hem Türkçe hem Almanca konuşuyorum.'],
          ['[s:Sie] [v:ist] [k:nicht nur] [t:nett], [k:sondern auch] [t:klug].', 'Sadece kibar değil, aynı zamanda akıllı.'],
        ),
      ),
      sec(
        'zwar … aber',
        ex(['[k:Zwar] [v:ist] [s:die Wohnung] [t:teuer], [k:aber] [s:sie] [v:ist] [t:schön].', 'Ev gerçi pahalı ama güzel.']),
        rule('`zwar` 1. yeri doldurur: çekimli fiil hemen arkasından gelir.'),
      ),
      sec(
        'je … desto',
        p('`je` ile başlayan kısım bir **yan cümledir**: fiil en sonda. `desto` kısmında ise `desto` + sıfattan hemen sonra fiil gelir.'),
        ex(
          ['[k:Je] [t:mehr] [s:ich] [v:lerne], [k:desto] [t:besser] [v:spreche] [s:ich].', 'Ne kadar çok çalışırsam o kadar iyi konuşurum.'],
          ['[k:Je] [t:älter] [s:man] [v:wird], [k:desto] [t:ruhiger] [v:wird] [s:man].', 'İnsan yaşlandıkça sakinleşir.'],
        ),
        tip('`desto` yerine `umso` da söylenir: `je mehr, umso besser`.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich trinke weder Kaffee oder Tee.', '[s:Ich] [v:trinke] [k:weder] [a:Kaffee] [k:noch] [a:Tee].', '`weder` ile `noch` birlikte gider.'],
          ['Ich spreche sowohl Türkisch und Deutsch.', '[s:Ich] [v:spreche] [k:sowohl] [a:Türkisch] [k:als auch] [a:Deutsch].', '`sowohl` ile `als auch` birlikte gider.'],
          ['Je mehr ich lerne, desto ich spreche besser.', '[k:Je] [t:mehr] [s:ich] [v:lerne], [k:desto] [t:besser] [v:spreche] [s:ich].', '`desto` + sıfat, sonra hemen fiil.'],
          ['Ich habe weder keine Zeit noch kein Geld.', '[s:Ich] [v:habe] [k:weder] [a:Zeit] [k:noch] [a:Geld].', '`weder … noch` zaten olumsuz: `kein` gelmez.'],
        ),
      ),
    ],
    confuse: [
      { id: 'baglac-turleri', why: '`und, aber, oder, denn`: basit bağlaçlar.' },
      { id: 'karsilastirma', why: '`mehr, besser`: karşılaştırma.' },
      { id: 'zit', why: '`aber`, `sondern`, `trotzdem`.' },
    ],
    lessons: ['b1p-konnektoren', 'b2-je-desto'],
    known: ['je', 'desto', 'umso', 'klug', 'ruhiger'],
    keywords: ['entweder oder', 'weder noch', 'sowohl als auch', 'nicht nur sondern auch', 'zwar aber', 'je desto'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'ileri-baglac',
    cat: 'yan',
    level: 'B2',
    title: 'İleri bağlaçlar: falls, indem, sodass, ohne dass',
    de: 'Konnektoren auf B2',
    short: 'falls (olur da …rsa), indem (-erek), sodass (… ki, böylece), ohne dass (-meden), statt dass (-eceğine).',
    key: [
      '`falls` = **olur da …rsa**: `[k:Falls] [s:du] [a:Zeit] [v:hast], [v:ruf] [a:mich] [v:an].`',
      '`indem` = **-erek** (nasıl?): `[s:Er] [v:lernt] [a:Deutsch], [k:indem] [s:er] [a:Filme] [v:sieht].`',
      '`sodass` = **… ki, böylece** (sonuç): `[s:Es] [v:regnete] [t:stark], [k:sodass] [s:wir] [t:zu Hause] [v:blieben].`',
      'Hepsi yan cümle başlatır: çekimli fiil **en sonda**.',
    ],
    sections: [
      sec(
        'falls ve sofern: koşul',
        p('`falls`, `wenn` gibidir ama koşulun sadece bir **ihtimal** olduğunu gösterir: "olur da …". `sofern` = "… şartıyla, … ise" (resmî).'),
        ex(
          ['[k:Falls] [s:es] [v:regnet], [v:nehmen] [s:wir] [a:den Bus].', 'Olur da yağmur yağarsa otobüse bineriz.'],
          ['[k:Sofern] [s:Sie] [a:Fragen] [v:haben], [v:rufen] [s:Sie] [a:uns] [v:an].', 'Sorunuz varsa bizi arayın.'],
        ),
      ),
      sec(
        'indem: nasıl?',
        ex(
          ['[s:Er] [v:lernt] [a:Deutsch], [k:indem] [s:er] [a:deutsche Filme] [v:sieht].', 'Almanca filmler izleyerek Almanca öğreniyor.'],
          ['[s:Man] [v:spart] [a:Energie], [k:indem] [s:man] [a:das Licht] [v:ausmacht].', 'Işığı kapatarak enerji tasarrufu yapılır.'],
        ),
        rule('`indem` "**nasıl?**" sorusunun cevabıdır. Türkçedeki **-erek, -arak** gibi.'),
      ),
      sec(
        'sodass ve so … dass: sonuç',
        ex(
          ['[s:Es] [v:regnete] [t:stark], [k:sodass] [s:wir] [t:zu Hause] [v:blieben].', 'Çok yağmur yağdı, öyle ki evde kaldık.'],
          ['[s:Er] [v:war] [k:so] [t:müde], [k:dass] [s:er] [t:sofort] [v:einschlief].', 'O kadar yorgundu ki hemen uyudu.'],
        ),
        tip('`deshalb` da sonuç bildirir ama ana cümle kurar (fiil hemen arkasında). `sodass` yan cümle kurar (fiil sonda).'),
      ),
      sec(
        'ohne dass ve statt dass',
        p('`ohne … zu` ve `statt … zu` gibidir, ama **özneler farklıysa** `dass` ile kurulur:'),
        ex(
          ['[s:Er] [v:ging], [k:ohne dass] [s:ich] [a:es] [v:merkte].', 'Ben fark etmeden gitti.'],
          ['[k:Statt dass] [s:er] [v:hilft], [v:schaut] [s:er] [t:nur] [v:zu].', 'Yardım edeceğine sadece seyrediyor.'],
        ),
        rule('Özne aynıysa `ohne … zu` / `statt … zu`; farklıysa `ohne dass` / `statt dass`.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Falls du hast Zeit, ruf mich an.', '[k:Falls] [s:du] [a:Zeit] [v:hast], [v:ruf] [a:mich] [v:an].', '`falls`tan sonra fiil en sonda.'],
          ['Er lernt Deutsch, indem Filme sehen.', '[s:Er] [v:lernt] [a:Deutsch], [k:indem] [s:er] [a:Filme] [v:sieht].', '`indem` cümlesinin öznesi ve çekimli fiili olmalı.'],
          ['Es regnete stark, sodass blieben wir zu Hause.', '[s:Es] [v:regnete] [t:stark], [k:sodass] [s:wir] [t:zu Hause] [v:blieben].', '`sodass`tan sonra fiil en sonda.'],
          ['Er ging, ohne ich es merkte.', '[s:Er] [v:ging], [k:ohne dass] [s:ich] [a:es] [v:merkte].', 'Özneler farklı: `ohne dass`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'wenn-als-wann', why: '`wenn` ile `falls` farkı.' },
      { id: 'zu-mastar', why: '`ohne … zu`, `statt … zu`.' },
      { id: 'neden', why: '`deshalb` ile `sodass` farkı.' },
    ],
    lessons: ['b2-konnektoren', 'b2-sodass', 'b2-je-desto'],
    known: ['deutsche', 'ausmacht', 'einschlief', 'merkte'],
    keywords: ['falls', 'sofern', 'indem', 'sodass', 'ohne dass', 'statt dass', '-erek'],
  },
];
