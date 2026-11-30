// Konu anlatımı – Cümle yapısı (Satzbau)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, steps, table, tip, warn, wrong } from './build';

export const CUMLE: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'cumle-temel',
    cat: 'cumle',
    level: 'A1',
    title: 'Almanca cümlenin temeli: fiil 2. yerde',
    de: 'Der Hauptsatz – das Verb auf Position 2',
    short: 'Almanca ana cümlede çekimli fiil her zaman 2. yerdedir. Türkçede ise fiil sondadır.',
    key: [
      'Türkçede fiil cümlenin **sonunda** durur: Ben bugün **çalışıyorum**. Almancada ana cümlede fiil **2. yerdedir**: `[s:Ich] [v:arbeite] [t:heute].`',
      '**2. yer** demek ikinci kelime demek değildir, ikinci **öğe** (cümle parçası) demektir. `[s:Meine Mutter]` iki kelimedir ama tek öğedir.',
      '1. yerde çoğu zaman **özne** (işi yapan) durur. Ama zaman ya da yer de olabilir – o zaman özne fiilin arkasına geçer.',
      'Fiilin sonu özneye göre değişir: `ich arbeit{e}`, `du arbeit{est}`, `er arbeit{et}`.',
    ],
    sections: [
      sec(
        'Türkçe ile en büyük fark',
        p('Türkçede fiili hep sona koyarız: "Ben sabahları çay **içerim**." Almanca ana cümlede fiil sona değil, **2. yere** gelir. Bu, Türkçe konuşanların en çok zorlandığı kuraldır – bu yüzden en önemli kuraldır.'),
        cmp(
          { title: 'Türkçe: fiil en sonda', text: 'Ben – sabahları – çay – **içerim**.' },
          { title: 'Almanca: fiil 2. yerde', text: 'Önce özne, hemen sonra fiil, sonra geri kalan her şey.', ex: [['[s:Ich] [v:trinke] [t:morgens] [a:Tee].', 'Sabahları çay içerim.']] },
        ),
        tip('Konuşurken kendine sor: "Fiilim nerede?" Eğer fiil cümlenin sonunda kaldıysa, büyük ihtimalle Türkçe düşünüyorsun.'),
      ),
      sec(
        'Öğe nedir? 2. yer nasıl sayılır?',
        p('Cümle **öğelerden** oluşur. Bir öğe tek kelime ya da birlikte bir anlam taşıyan kelime grubudur: `[s:ich]`, `[s:meine Mutter]`, `[t:am Montag]`, `[a:einen Kaffee]`, `[t:in Köln]`.'),
        p('Öğeleri bulmak için **soru sor**: Kim? → `[s:Meine Mutter]`. Ne yapıyor? → `[v:wohnt]`. Nerede? → `[t:in Ankara]`.'),
        table(
          ['1. yer', '2. yer: fiil', 'geri kalanı'],
          [
            ['[s:Ich]', '[v:trinke]', '[a:einen Kaffee].'],
            ['[s:Meine Mutter]', '[v:wohnt]', '[t:in Ankara].'],
            ['[s:Die Kinder]', '[v:spielen]', '[t:im Garten].'],
            ['[s:Mein Mann und ich]', '[v:essen]', '[t:um sieben Uhr].'],
          ],
          { layout: 'slots', hl: [1], deCols: [0, 1, 2] },
        ),
        rule('Saydığın şey **kelimeler değil, öğelerdir**. `Mein Mann und ich` dört kelimedir ama tek bir öğedir (özne). Fiil yine hemen arkasından gelir.'),
      ),
      sec(
        'Fiilin sonu kime göre değişir?',
        p('Almanca fiil, özneye göre farklı bir ek alır – Türkçedeki "çalışıyor**um**, çalışıyor**sun**" gibi. Bu ek fiilin **sonundadır**, fiilin kendisi ise cümlede 2. yerde durur.'),
        table(
          ['kişi', 'arbeiten (çalışmak)', 'Türkçe'],
          [
            ['ich', 'arbeit{e}', 'çalışıyorum'],
            ['du', 'arbeit{est}', 'çalışıyorsun'],
            ['er / sie / es', 'arbeit{et}', 'çalışıyor'],
            ['wir', 'arbeit{en}', 'çalışıyoruz'],
            ['ihr', 'arbeit{et}', 'çalışıyorsunuz'],
            ['sie / Sie', 'arbeit{en}', 'çalışıyorlar / çalışıyorsunuz (resmî)'],
          ],
          { deCols: [0, 1] },
        ),
        tip('Ayrıntılar ve düzensiz fiiller (`fahren → du fährst`) için **Şimdiki zaman (Präsens)** konusuna bak.'),
      ),
      sec(
        '1. yer değişebilir – fiil 2. yerde kalır',
        p('Almancada cümleye özneyle başlamak zorunda değilsin. Zamanı, yeri ya da başka bir öğeyi başa koyabilirsin. **Fiil yerinden oynamaz**, 2. yerde kalır. Özne o zaman fiilin hemen arkasına geçer.'),
        ex(
          ['[s:Ich] [v:trinke] [t:morgens] [a:Tee].', 'Sabahları çay içerim.', 'Özne başta – en sık kullanılan sıra.'],
          ['[t:Morgens] [v:trinke] [s:ich] [a:Tee].', 'Sabahları çay içerim.', 'Zaman başta → fiil yine 2. yerde, özne fiilden sonra.'],
          ['[a:Tee] [v:trinke] [s:ich] [t:morgens].', 'Çayı sabahları içerim.', 'Nesne başta – çaya vurgu yapar.'],
        ),
        rule('1. yerde ne olursa olsun – özne, zaman, yer, nesne – **çekimli fiil 2. yerdedir**. Özne 1. yerde değilse hemen fiilin arkasından gelir.'),
      ),
      sec(
        'Fiil iki parçalı olunca',
        p('Bazen fiil iki parçalıdır: modal fiil + mastar (`kann … kommen`), geçmiş zaman (`habe … gekauft`) ya da ayrılabilen fiil (`rufe … an`). O zaman **çekimli parça 2. yerde**, öbür parça **en sonda** durur.'),
        ex(['[s:Ich] [v:muss] [t:heute] [v:arbeiten].', 'Bugün çalışmam gerekiyor.'], ['[s:Wir] [v:wollen] [t:am Sonntag] [a:meine Oma] [v:besuchen].', 'Pazar günü ninemi ziyaret etmek istiyoruz.']),
        tip('Bu yapının adı **cümle köprüsü (Satzklammer)**. Ayrıntılar kendi konusunda.'),
      ),
      sec(
        'İstisnalar: soru ve yan cümle',
        list(
          'Evet/hayır sorusunda fiil **1. yerde**: `[v:Kommst] [s:du] [t:morgen]?` (Yarın geliyor musun?)',
          'Soru kelimesiyle başlayan soruda fiil yine **2. yerde**: `[k:Wann] [v:kommst] [s:du]?`',
          'Yan cümlede (`weil, dass, wenn` …) çekimli fiil **en sonda**: `[s:Ich] [v:bleibe] [t:zu Hause], [k:weil] [s:ich] [t:krank] [v:bin].`',
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich heute arbeite.', '[s:Ich] [v:arbeite] [t:heute].', 'Türkçedeki gibi fiili sona koyma. Ana cümlede fiil 2. yerde.'],
          ['Heute ich arbeite.', '[t:Heute] [v:arbeite] [s:ich].', 'Zaman 1. yerde ise fiil 2. yerde kalır, özne fiilin arkasına geçer.'],
          ['Meine Mutter in Ankara wohnt.', '[s:Meine Mutter] [v:wohnt] [t:in Ankara].', '`Meine Mutter` tek öğedir; fiil hemen arkasından gelir.'],
          ['Ich gern trinke Tee.', '[s:Ich] [v:trinke] [t:gern] [a:Tee].', 'Fiil 2. yerde; `gern` fiilin arkasına gelir.'],
        ),
      ),
    ],
    confuse: [
      { id: 'fiil-ikinci', why: 'Zaman ya da yer başta olunca özne fiilin arkasına geçer.' },
      { id: 'cumle-koprusu', why: 'Fiil iki parçalıysa ikinci parça en sona gider.' },
      { id: 'yan-cumle', why: '`weil, dass, wenn` gibi kelimelerden sonra fiil en sonda.' },
      { id: 'evet-hayir', why: 'Evet/hayır sorusunda fiil 1. yerde.' },
    ],
    lessons: ['b-ich-bin', 'a1-fiil-ich-du', 'a1-satzbau', 'b1p-fehler-wortstellung'],
    keywords: ['Satzbau', 'Hauptsatz', 'kelime sırası', 'fiilin yeri', 'Position 2', 'Verbzweit', 'öğe'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'fiil-ikinci',
    cat: 'cumle',
    level: 'A1',
    title: 'Zaman başta: Heute arbeite ich',
    de: 'Inversion – das Subjekt nach dem Verb',
    short: '1. yerde zaman, yer ya da başka bir öğe varsa fiil yine 2. yerde kalır, özne fiilin hemen arkasına geçer.',
    key: [
      'Almanca cümle zamanla da başlayabilir: `[t:Heute] [v:arbeite] [s:ich].`',
      'Fiil yerinden **oynamaz**, 2. yerde kalır. Yer değiştiren **özne**dir: fiilin arkasına geçer.',
      'Türkçede "Bugün ben çalışıyorum" da "Ben bugün çalışıyorum" da doğrudur. Almancada `Heute ich arbeite` **yanlıştır**.',
      '`und, aber, oder, denn` 1. yeri doldurmaz; `dann, deshalb, trotzdem` doldurur.',
    ],
    sections: [
      sec(
        'Ne işe yarar?',
        p('Konuşurken önemli bilgiyi başa koyarız: zamanı, yeri, sırayı. Almanca buna izin verir – ama bir kuralla: **çekimli fiil 2. yerde kalır**.'),
        ex(
          ['[s:Ich] [v:gehe] [t:am Montag] [t:zum Arzt].', 'Pazartesi doktora gidiyorum.'],
          ['[t:Am Montag] [v:gehe] [s:ich] [t:zum Arzt].', 'Pazartesi doktora gidiyorum.', 'Zaman başta → fiil 2. yerde, `ich` fiilin arkasında.'],
        ),
      ),
      sec(
        'Nasıl kurulur? 3 adım',
        steps(
          'Başa koymak istediğin öğeyi seç: `[t:Heute]`, `[t:Am Wochenende]`, `[t:In Köln]` …',
          'Hemen arkasına **çekimli fiili** koy: `[t:Heute] [v:arbeite] …`',
          'Özneyi fiilin arkasına koy, sonra cümlenin geri kalanını: `[t:Heute] [v:arbeite] [s:ich] [t:bis fünf Uhr].`',
        ),
        table(
          ['1. yer', '2. yer: fiil', 'özne', 'geri kalanı'],
          [
            ['[t:Heute]', '[v:arbeite]', '[s:ich]', '[t:bis fünf Uhr].'],
            ['[t:Am Sonntag]', '[v:besuchen]', '[s:wir]', '[a:meine Oma].'],
            ['[t:In Deutschland]', '[v:wohnt]', '[s:mein Bruder]', '[t:allein].'],
            ['[a:Kaffee]', '[v:trinke]', '[s:ich]', '[n:nicht].'],
          ],
          { layout: 'slots', hl: [1], deCols: [0, 1, 2, 3] },
        ),
      ),
      sec(
        'Hangi öğeler başa gelebilir?',
        list(
          'Zaman: `[t:Heute]`, `[t:Morgen]`, `[t:Am Montag]`, `[t:Um acht Uhr]`, `[t:Jetzt]`',
          'Yer: `[t:In Köln]`, `[t:Hier]`, `[t:Zu Hause]`',
          'Sıra kelimeleri: `[t:Zuerst]`, `[t:Dann]`',
          'Nesne (vurgu için): `[a:Pizza]` `[v:esse]` `[s:ich]` `[t:gern].`',
        ),
        ex(
          ['[t:Zuerst] [v:frühstücke] [s:ich], [t:dann] [v:gehe] [s:ich] [t:zur Arbeit].', 'Önce kahvaltı yaparım, sonra işe giderim.'],
          ['[t:Um acht Uhr] [v:beginnt] [s:der Kurs].', 'Kurs saat sekizde başlıyor.'],
          ['[t:Hier] [v:wohnt] [s:meine Tochter].', 'Kızım burada oturuyor.'],
        ),
      ),
      sec(
        'Fiil iki parçalıysa',
        p('Çekimli parça yine 2. yerde, öbür parça yine **en sonda**. Özne ikisinin arasına, çekimli fiilin hemen arkasına girer.'),
        ex(['[t:Heute] [v:muss] [s:ich] [t:lange] [v:arbeiten].', 'Bugün uzun süre çalışmam gerekiyor.'], ['[t:Morgen] [v:kann] [s:ich] [n:nicht] [v:kommen].', 'Yarın gelemem.']),
      ),
      sec(
        'Türkçe düşünme tuzağı',
        cmp(
          { title: 'Türkçe', text: '"Bugün ben çalışıyorum." ya da "Ben bugün çalışıyorum." – ikisi de doğru, çünkü Türkçede fiil hep sondadır.' },
          {
            title: 'Almanca',
            text: 'Sadece fiil 2. yerdeyse doğrudur:',
            ex: [
              ['[t:Heute] [v:arbeite] [s:ich].', 'Bugün çalışıyorum.'],
              ['[s:Ich] [v:arbeite] [t:heute].', 'Bugün çalışıyorum.'],
            ],
          },
        ),
        warn('`Heute ich arbeite.` Türkçe kulağa doğru gelir ama Almancada **yanlıştır**: fiil 3. yere kaymıştır.'),
      ),
      sec(
        'Bağlaçlardan sonra',
        p('`und, aber, oder, denn` iki cümleyi bağlar ve **sayılmaz**. Arkasından normal sıra gelir: `[k:und] [s:ich] [v:arbeite]`. Ama `dann` ya da `deshalb` 1. yeri doldurur ve fiil hemen arkasından gelir.'),
        ex(['[s:Ich] [v:bin] [t:müde], [k:aber] [s:ich] [v:arbeite].', 'Yorgunum ama çalışıyorum.'], ['[s:Ich] [v:esse], [t:dann] [v:schlafe] [s:ich].', 'Yemek yiyorum, sonra uyuyorum.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Am Montag ich gehe zum Arzt.', '[t:Am Montag] [v:gehe] [s:ich] [t:zum Arzt].', 'Zaman başta ise fiil hemen arkasından gelir.'],
          ['Dann ich trinke Kaffee.', '[t:Dann] [v:trinke] [s:ich] [a:Kaffee].', '`dann` 1. yeri doldurur; fiil hemen arkasından gelir.'],
          ['Heute muss arbeiten ich.', '[t:Heute] [v:muss] [s:ich] [v:arbeiten].', 'Sadece çekimli fiil (`muss`) 2. yerde; ikinci fiil (`arbeiten`) en sonda.'],
          ['Aber habe ich keine Zeit.', '[k:Aber] [s:ich] [v:habe] [n:keine] [a:Zeit].', '`aber` sayılmaz; arkasından özne ve fiil normal sırayla gelir.'],
        ),
      ),
    ],
    confuse: [
      { id: 'cumle-temel', why: 'Temel kural: ana cümlede fiil 2. yerde.' },
      { id: 'baglac-turleri', why: '`und, aber` sayılmaz; `deshalb, dann` 1. yeri doldurur.' },
      { id: 'cumle-koprusu', why: 'İki parçalı fiilde ikinci parça en sonda kalır.' },
      { id: 'yan-cumle', why: 'Yan cümle başta ise ana cümle fiille başlar.' },
    ],
    lessons: ['a1-satzbau', 'a1-tagesablauf', 'b1p-fehler-wortstellung'],
    keywords: ['Inversion', 'ters cümle', 'zaman başta', 'Heute arbeite ich', 'Satzbau'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'cumle-koprusu',
    cat: 'cumle',
    level: 'A1',
    title: 'İki parçalı fiil: cümle köprüsü',
    de: 'Die Satzklammer',
    short: 'Fiil iki parçalıysa: çekimli parça 2. yerde, öbür parça en sonda – aradaki her şey köprünün altında.',
    key: [
      'Bazı fiiller iki parçadan oluşur: `[v:kann] … [v:kommen]`, `[v:habe] … [v:gekauft]`, `[v:rufe] … [v:an]`.',
      '**Çekimli parça** (kişiye göre değişen) 2. yerde durur.',
      '**Öbür parça** (mastar, Partizip ya da ön ek) cümlenin **en sonuna** gider.',
      'Aradaki her şey bir köprünün altındaki gibi iki parçanın arasında kalır. Almancada buna `Satzklammer` denir.',
    ],
    sections: [
      sec(
        'Köprü nasıl görünür?',
        p('Fiilin iki parçası birbirinden **ayrılır**. Biri cümlenin başına yakın (2. yer), öbürü en sonda durur. Öbür bütün öğeler bu iki parçanın arasına girer.'),
        table(
          ['1. yer', 'çekimli fiil', 'ortadaki öğeler', 'son parça'],
          [
            ['[s:Ich]', '[v:kann]', '[t:heute] [n:nicht]', '[v:kommen].'],
            ['[s:Ich]', '[v:habe]', '[t:gestern] [a:Brot]', '[v:gekauft].'],
            ['[s:Ich]', '[v:rufe]', '[a:dich] [t:morgen]', '[v:an].'],
            ['[s:Wir]', '[v:möchten]', '[t:am Sonntag] [a:einen Ausflug]', '[v:machen].'],
          ],
          { layout: 'slots', hl: [1, 3], deCols: [0, 1, 2, 3] },
        ),
        tip('Turuncu renkli iki parçaya bak: biri başta, biri sonda. İkisi birlikte **tek bir fiildir**.'),
      ),
      sec(
        'Hangi fiiller köprü kurar?',
        table(
          ['durum', 'çekimli parça (2. yer)', 'son parça', 'örnek'],
          [
            ['modal fiil', 'kann, muss, will, darf, möchte', 'mastar', '[s:Ich] [v:muss] [t:heute] [v:arbeiten].'],
            ['geçmiş zaman (Perfekt)', 'habe, bin', 'Partizip', '[s:Ich] [v:bin] [t:nach Hause] [v:gegangen].'],
            ['ayrılabilen fiil', 'stehe, kaufe, rufe', 'ön ek', '[s:Ich] [v:stehe] [t:um sechs Uhr] [v:auf].'],
            ['gelecek zaman', 'werde', 'mastar', '[s:Ich] [v:werde] [t:morgen] [v:kommen].'],
            ['edilgen (Passiv)', 'wird, wurde', 'Partizip', '[s:Die Tür] [v:wird] [t:um acht Uhr] [v:geöffnet].'],
          ],
          { deCols: [1, 3] },
        ),
        p('Bu yapıların hepsini derslerde adım adım öğrenirsin: modal fiiller A1’de, Perfekt ve ayrılabilen fiiller A2’de, gelecek zaman ve edilgen B1’de. Kural hep aynıdır.'),
      ),
      sec(
        'Türkçe ile karşılaştır',
        p('Türkçede iki parça **yan yana ve sondadır**: "Bugün gel**emem**", "Dün ekmek **aldım**". Almancada parçalar **ayrılır**.'),
        cmp(
          { title: 'Türkçe: birlikte, sonda', text: 'Ben bugün **gelemem**.' },
          { title: 'Almanca: ayrı – biri başta, biri sonda', ex: [['[s:Ich] [v:kann] [t:heute] [n:nicht] [v:kommen].', 'Bugün gelemem.']] },
        ),
      ),
      sec(
        'Köprünün içi: hangi sırayla?',
        p('Ortadaki öğeler normal sırayla dizilir: önce zaman, sonra nasıl, sonra yer. `nicht` genellikle **son parçanın hemen önündedir**.'),
        ex(
          ['[s:Ich] [v:kann] [t:heute] [n:nicht] [v:kommen].', 'Bugün gelemem.'],
          ['[s:Ich] [v:muss] [t:morgen] [t:mit dem Bus] [t:zur Arbeit] [v:fahren].', 'Yarın otobüsle işe gitmem gerekiyor.'],
        ),
      ),
      sec(
        'Soruda ve yan cümlede köprü',
        list(
          'Evet/hayır sorusu: çekimli parça **başa** geçer, son parça yine sonda: `[v:Kannst] [s:du] [t:morgen] [v:kommen]?`',
          'Soru kelimeli soru: `[k:Wann] [v:kannst] [s:du] [v:kommen]?`',
          'Yan cümle: iki parça da **sonda**, çekimli parça en sonda: `…, [k:weil] [s:ich] [t:heute] [v:arbeiten] [v:muss].`',
        ),
        ex(['[v:Möchtest] [s:du] [a:einen Kaffee] [v:trinken]?', 'Bir kahve içmek ister misin?'], ['[k:Wann] [v:musst] [s:du] [v:arbeiten]?', 'Ne zaman çalışman gerekiyor?']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich kann nicht kommen heute.', '[s:Ich] [v:kann] [t:heute] [n:nicht] [v:kommen].', 'Mastar (`kommen`) en sonda durmalı.'],
          ['Ich habe gekauft Brot.', '[s:Ich] [v:habe] [a:Brot] [v:gekauft].', 'Partizip (`gekauft`) en sona gider.'],
          ['Ich anrufe dich morgen.', '[s:Ich] [v:rufe] [a:dich] [t:morgen] [v:an].', 'Ayrılabilen fiilde ön ek (`an`) en sona gider.'],
          ['Ich muss arbeiten heute.', '[s:Ich] [v:muss] [t:heute] [v:arbeiten].', 'Zaman köprünün içine girer; mastar en sonda kalır.'],
        ),
      ),
    ],
    confuse: [
      { id: 'cumle-temel', why: 'Tek parçalı fiilde sadece 2. yer kuralı geçerli.' },
      { id: 'yan-cumle', why: 'Yan cümlede iki parça da sona gider.' },
      { id: 'fiil-ikinci', why: 'Zaman başta olunca özne çekimli fiilin arkasına geçer.' },
    ],
    lessons: ['a1-satzklammer', 'a1-koennen', 'a2-perfekt-haben', 'a2-trennbar', 'b1-futur', 'b1-passiv'],
    known: ['gestern', 'gekauft', 'rufe', 'an', 'bin', 'gegangen', 'stehe', 'auf', 'werde', 'wird', 'wurde', 'geöffnet', 'Satzklammer'],
    keywords: ['Satzklammer', 'cümle köprüsü', 'iki parçalı fiil', 'Verbklammer', 'mastar sonda'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'yan-cumle',
    cat: 'cumle',
    level: 'A2',
    title: 'Yan cümle: fiil en sonda',
    de: 'Der Nebensatz – das Verb am Ende',
    short: '`weil, dass, wenn, ob` gibi kelimelerden sonra çekimli fiil cümlenin en sonuna gider.',
    key: [
      'Yan cümle tek başına duramayan, ana cümleye bağlı bir cümledir: `…, [k:weil] [s:ich] [t:krank] [v:bin].`',
      'Yan cümleyi başlatan kelimeden (`weil, dass, wenn, ob, als, obwohl` …) sonra **çekimli fiil en sona** gider.',
      'Ana cümle ile yan cümle arasına **virgül** konur.',
      'Yan cümle başta ise ana cümle **fiille** başlar: `[k:Wenn] [s:ich] [a:Zeit] [v:habe], [v:komme] [s:ich].`',
      'Burada Almanca Türkçeye benzer: Türkçede de fiil sondadır ("hasta **olduğum** için").',
    ],
    sections: [
      sec(
        'Ana cümle ve yan cümle',
        p('**Ana cümle** tek başına anlamlıdır: "Evde kalıyorum." **Yan cümle** ana cümleye bilgi ekler: "… çünkü hastayım", "… zamanım olursa". Almancada yan cümlenin fiili **en sonda** durur.'),
        cmp(
          { title: 'Ana cümle: fiil 2. yerde', ex: [['[s:Ich] [v:bleibe] [t:zu Hause].', 'Evde kalıyorum.']] },
          { title: 'Yan cümle: fiil en sonda', ex: [['[s:Ich] [v:bleibe] [t:zu Hause], [k:weil] [s:ich] [t:krank] [v:bin].', 'Evde kalıyorum, çünkü hastayım.']] },
        ),
      ),
      sec(
        'Yan cümle başlatan kelimeler',
        table(
          ['kelime', 'anlamı', 'örnek'],
          [
            ['weil', 'çünkü', '…, [k:weil] [s:ich] [t:müde] [v:bin].'],
            ['dass', '-dığını / -diğini', '[s:Ich] [v:glaube], [k:dass] [s:er] [t:heute] [v:kommt].'],
            ['wenn', 'eğer … -rsa; … -dığında', '[k:Wenn] [s:ich] [a:Zeit] [v:habe], [v:komme] [s:ich].'],
            ['ob', '… -ip -mediğini', '[s:Ich] [v:weiß] [n:nicht], [k:ob] [s:er] [v:kommt].'],
            ['als', '… -dığında (geçmişte bir kez)', '[k:Als] [s:ich] [t:klein] [v:war], …'],
            ['obwohl', '… -e rağmen', '…, [k:obwohl] [s:ich] [t:müde] [v:bin].'],
            ['damit', '… -sin diye', '…, [k:damit] [s:du] [a:mich] [v:verstehst].'],
            ['bevor / nachdem', '… -meden önce / -dikten sonra', '[k:Bevor] [s:ich] [v:schlafe], …'],
          ],
          { deCols: [0, 2] },
        ),
        tip('A2’de `weil, dass, wenn` ile başlarsın; diğerleri B1’de gelir. **Kural hepsinde aynıdır: fiil en sonda.**'),
      ),
      sec(
        'Yan cümlede iki parçalı fiil',
        p('Fiil iki parçalıysa **ikisi de sona** gider. **Çekimli parça en sonda**, öbürü hemen önünde durur. Ayrılabilen fiil ise yan cümlede **birleşir**.'),
        ex(
          ['…, [k:weil] [s:ich] [t:heute] [v:arbeiten] [v:muss].', '… çünkü bugün çalışmam gerekiyor.'],
          ['…, [k:dass] [s:er] [t:gestern] [v:gekommen] [v:ist].', '… onun dün geldiğini.'],
          ['…, [k:weil] [s:ich] [t:früh] [v:aufstehe].', '… çünkü erken kalkıyorum.', 'Ana cümlede: `Ich stehe früh auf.` – yan cümlede birleşir: `aufstehe`.'],
        ),
      ),
      sec(
        'Yan cümle başta: fiil – virgül – fiil',
        p('Yan cümleyi başa da koyabilirsin. O zaman bütün yan cümle **1. yer** sayılır. Ana cümlenin çekimli fiili hemen **virgülden sonra** gelir.'),
        table(
          ['1. yer: yan cümle', '2. yer: fiil', 'özne', 'geri kalanı'],
          [
            ['[k:Weil] [s:ich] [t:krank] [v:bin],', '[v:bleibe]', '[s:ich]', '[t:zu Hause].'],
            ['[k:Wenn] [s:es] [v:regnet],', '[v:fahren]', '[s:wir]', '[t:mit dem Bus].'],
          ],
          { layout: 'slots', hl: [1], deCols: [0, 1, 2, 3] },
        ),
        rule('Yan cümle başta → **fiil, virgül, fiil**: `… krank [v:bin], [v:bleibe] ich …`'),
      ),
      sec(
        'Karıştırma: weil, denn ve deshalb',
        p('Üçü de sebep ya da sonuç bildirir ama **fiilin yeri farklıdır**:'),
        cmp(
          { title: 'weil – fiil en sonda', ex: [['[s:Ich] [v:komme] [n:nicht], [k:weil] [s:ich] [t:krank] [v:bin].', 'Gelmiyorum, çünkü hastayım.']] },
          { title: 'denn – sıra değişmez', ex: [['[s:Ich] [v:komme] [n:nicht], [k:denn] [s:ich] [v:bin] [t:krank].', 'Gelmiyorum, çünkü hastayım.']] },
          { title: 'deshalb – fiil hemen arkasında', ex: [['[s:Ich] [v:bin] [t:krank], [k:deshalb] [v:komme] [s:ich] [n:nicht].', 'Hastayım, bu yüzden gelmiyorum.']] },
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['…, weil ich bin krank.', '…, [k:weil] [s:ich] [t:krank] [v:bin].', '`weil`dan sonra fiil en sona gider.'],
          ['Weil ich krank bin, ich bleibe zu Hause.', '[k:Weil] [s:ich] [t:krank] [v:bin], [v:bleibe] [s:ich] [t:zu Hause].', 'Yan cümle başta → ana cümlede önce fiil gelir.'],
          ['…, dass er kommt morgen.', '…, [k:dass] [s:er] [t:morgen] [v:kommt].', '`dass`tan sonra fiil en sona gider.'],
          ['…, weil ich muss arbeiten.', '…, [k:weil] [s:ich] [v:arbeiten] [v:muss].', 'Çekimli fiil (`muss`) en sonda durur.'],
        ),
      ),
    ],
    confuse: [
      { id: 'baglac-turleri', why: 'Hangi bağlaç fiili sona atar, hangisi atmaz?' },
      { id: 'cumle-temel', why: 'Ana cümlede fiil 2. yerde.' },
      { id: 'cumle-koprusu', why: 'Ana cümlede iki parçalı fiil ayrılır, yan cümlede ikisi de sonda.' },
    ],
    lessons: ['a2-weil', 'a2-dass', 'a2-wenn', 'b1-weil-da', 'b1p-satz', 'b1p-fehler-wortstellung'],
    known: ['als', 'klein', 'obwohl', 'damit', 'verstehst', 'bevor', 'nachdem', 'gestern', 'gekommen', 'aufstehe', 'weiß', 'ob'],
    keywords: ['Nebensatz', 'yan cümle', 'fiil sonda', 'weil', 'dass', 'wenn', 'virgül'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'oge-sirasi',
    cat: 'cumle',
    level: 'B1',
    title: 'Ortadaki öğelerin sırası',
    de: 'Die Reihenfolge im Mittelfeld',
    short: 'Zaman – sebep – nasıl – yer. Kime (Dativ) neyi (Akkusativ) – ama zamirler önce.',
    key: [
      'Fiilden sonraki orta kısımda çoğunlukla şu sıra vardır: **ne zaman? – neden? – nasıl? – nerede / nereye?**',
      'Dativ (kime?) çoğunlukla Akkusativ’den (neyi?) **önce** gelir: `[s:Ich] [v:gebe] [d:meiner Mutter] [a:das Buch].`',
      'Ama Akkusativ bir **zamir** ise (`es, ihn, sie`) önce o gelir: `[s:Ich] [v:gebe] [a:es] [d:meiner Mutter].`',
      'Kısa zamirler (`mich, dir, es, ihm`) uzun öğelerden önce durur.',
    ],
    sections: [
      sec(
        'Zaman – sebep – nasıl – yer',
        p('Bir cümlede bu dört bilginin hepsi nadiren bulunur. Ama ikisi ya da üçü varsa sıra çoğu zaman aynıdır: **önce zaman, sonra sebep, sonra nasıl, en son yer**.'),
        table(
          ['özne', 'fiil', 'ne zaman?', 'neden?', 'nasıl?', 'nereye?'],
          [['[s:Ich]', '[v:fahre]', '[t:morgen]', '[t:wegen der Arbeit]', '[t:mit dem Zug]', '[t:nach Berlin].']],
          { layout: 'slots', hl: [1], deCols: [0, 1, 2, 3, 4, 5] },
        ),
        ex(
          ['[s:Ich] [v:fahre] [t:morgen] [t:mit dem Bus] [t:zur Arbeit].', 'Yarın otobüsle işe gidiyorum.', 'zaman – nasıl – yer'],
          ['[s:Wir] [v:sind] [t:am Wochenende] [t:zu Hause].', 'Hafta sonu evdeyiz.', 'zaman – yer'],
        ),
        tip('Akılda tutmak için Almancada şöyle denir: **Te-Ka-Mo-Lo** (Temporal = zaman, Kausal = sebep, Modal = nasıl, Lokal = yer).'),
      ),
      sec(
        'Kime ve neyi: Dativ ve Akkusativ',
        p('`geben, schenken, zeigen, schicken, erklären` gibi fiiller iki nesne alır: **kime?** (Dativ) ve **neyi?** (Akkusativ).'),
        table(
          ['özne', 'fiil', '1. nesne', '2. nesne'],
          [
            ['[s:Ich]', '[v:schenke]', '[d:meinem Sohn]', '[a:ein Fahrrad].'],
            ['[s:Ich]', '[v:schenke]', '[d:ihm]', '[a:ein Fahrrad].'],
            ['[s:Ich]', '[v:schenke]', '[a:es]', '[d:meinem Sohn].'],
            ['[s:Ich]', '[v:schenke]', '[a:es]', '[d:ihm].'],
          ],
          { layout: 'slots', hl: [1], deCols: [0, 1, 2, 3] },
        ),
        rule('İkisi de isimse: **önce Dativ, sonra Akkusativ**. Akkusativ zamirse (`es, ihn, sie`): **önce Akkusativ**.'),
      ),
      sec(
        'Zamirler öne',
        p('Kısa zamirler (`mich, dich, ihn, es, mir, dir, ihm`) cümlede mümkün olduğunca **öne**, hemen fiilin ya da öznenin arkasına gelir.'),
        ex(
          ['[t:Morgen] [v:rufe] [s:ich] [a:dich] [v:an].', 'Yarın seni ararım.'],
          ['[v:Kannst] [s:du] [d:mir] [t:morgen] [v:helfen]?', 'Yarın bana yardım edebilir misin?'],
          ['[s:Der Arzt] [v:hat] [d:mir] [a:ein Rezept] [v:gegeben].', 'Doktor bana reçete verdi.'],
        ),
      ),
      sec(
        'nicht nereye gelir?',
        p('Bütün cümleyi olumsuz yaparken `nicht` sona yakın durur ama **yer bilgisinin ve iki parçalı fiilin son parçasının önüne** gelir.'),
        ex(['[s:Ich] [v:fahre] [t:morgen] [n:nicht] [t:nach Berlin].', 'Yarın Berlin’e gitmiyorum.'], ['[s:Ich] [v:habe] [a:das Buch] [n:nicht] [v:gelesen].', 'Kitabı okumadım.']),
      ),
      sec(
        'Vurgu için başa almak',
        p('Herhangi bir öğeyi vurgu için 1. yere alabilirsin. Fiil yine 2. yerde kalır; geri kalanlar sırasını korur.'),
        ex(['[t:Morgen] [v:fahre] [s:ich] [t:mit dem Zug] [t:nach Berlin].', 'Yarın trenle Berlin’e gidiyorum.'], ['[d:Meinem Sohn] [v:schenke] [s:ich] [a:ein Fahrrad].', 'Oğluma bir bisiklet hediye ediyorum.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich fahre nach Berlin morgen.', '[s:Ich] [v:fahre] [t:morgen] [t:nach Berlin].', 'Zaman yerden önce gelir.'],
          ['Ich gebe meiner Mutter es.', '[s:Ich] [v:gebe] [a:es] [d:meiner Mutter].', 'Zamir (`es`) isimden önce gelir.'],
          ['Ich gehe zu Fuß heute zur Arbeit.', '[s:Ich] [v:gehe] [t:heute] [t:zu Fuß] [t:zur Arbeit].', 'Önce zaman, sonra nasıl, sonra yer.'],
        ),
      ),
    ],
    confuse: [
      { id: 'cumle-temel', why: 'Önce fiilin yeri, sonra ortadaki sıra.' },
      { id: 'olumsuzluk', why: '`nicht`in yeri hakkında ayrıntılar.' },
    ],
    lessons: ['b1p-fehler-wortstellung', 'b1p-satz', 'a2-dativ', 'a2-pronomen'],
    known: ['Fahrrad', 'gelesen', 'gegeben'],
    keywords: ['TeKaMoLo', 'Mittelfeld', 'sıra', 'Dativ Akkusativ sırası', 'zamir'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'olumsuzluk',
    cat: 'cumle',
    level: 'A1',
    title: 'Olumsuzluk: nicht ve kein',
    de: 'Verneinung: nicht, kein, nie, nichts',
    short: 'İsmi `kein` ile, geri kalan her şeyi `nicht` ile olumsuz yaparız. `nicht`in yeri neyi olumsuz yaptığına bağlıdır.',
    key: [
      '`[n:kein]` = hiç … yok / bir … değil. **Artikelsiz** ya da **ein/eine** ile kullanılan **isimleri** olumsuz yapar: `[s:Ich] [v:habe] [n:kein] [a:Auto].`',
      '`[n:nicht]` = değil. **Fiili, sıfatı, der/die/das ile ismi** olumsuz yapar: `[s:Ich] [v:komme] [n:nicht].`',
      '`kein` tıpkı `ein` gibi ek alır: `kein{e} Zeit`, `kein{en} Hund`.',
      'Almancada **tek** olumsuz kelime yeter: `[s:Ich] [v:brauche] [n:nichts].` (Hiçbir şeye ihtiyacım yok.)',
    ],
    sections: [
      sec(
        'kein mi, nicht mi? Tek bir soru',
        steps(
          'Olumsuz yapacağın şey bir **isim** mi?',
          'Bu isim **artikelsiz** mi ya da **ein / eine** ile mi? → `kein` kullan.',
          'Değilse (fiil, sıfat ya da `der`, `die`, `das` ile isim) → `nicht` kullan.',
        ),
        cmp(
          {
            title: 'kein: isim (artikelsiz ya da ein ile)',
            ex: [
              ['[s:Ich] [v:habe] [n:keine] [a:Zeit].', 'Vaktim yok.'],
              ['[s:Wir] [v:haben] [n:keine] [a:Kinder].', 'Çocuğumuz yok.'],
              ['[s:Das] [v:ist] [n:kein] Problem.', 'Bu sorun değil.'],
            ],
          },
          {
            title: 'nicht: fiil, sıfat, belirli isim',
            ex: [
              ['[s:Ich] [v:komme] [n:nicht].', 'Gelmiyorum.'],
              ['[s:Das Essen] [v:ist] [n:nicht] warm.', 'Yemek sıcak değil.'],
              ['[s:Ich] [v:mag] [a:den Film] [n:nicht].', 'Filmi sevmiyorum.'],
            ],
          },
        ),
      ),
      sec(
        'kein’in ekleri',
        p('`kein` tıpkı `ein` gibi çekimlenir. Farkı: `kein` **çoğulda da** kullanılır (`ein`in çoğulu yoktur).'),
        table(
          ['', 'der', 'die', 'das', 'çoğul'],
          [
            ['Nominativ', 'kein', 'kein{e}', 'kein', 'kein{e}'],
            ['Akkusativ', 'kein{en}', 'kein{e}', 'kein', 'kein{e}'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        ex(['[s:Ich] [v:habe] [n:keinen] [a:Hund].', 'Köpeğim yok.'], ['[t:Hier] [v:gibt] [s:es] [n:keine] [a:Bank].', 'Burada banka yok.']),
      ),
      sec(
        'nicht nereye gelir?',
        list(
          'Bütün cümleyi olumsuz yaparken **sona doğru**: `[s:Ich] [v:arbeite] [t:heute] [n:nicht].`',
          'İki parçalı fiilde **son parçanın önüne**: `[s:Ich] [v:kann] [t:heute] [n:nicht] [v:kommen].`',
          'Sıfatın ve yer bilgisinin **önüne**: `[s:Das] [v:ist] [n:nicht] gut.` `[s:Er] [v:wohnt] [n:nicht] [t:in Köln].`',
          'Sadece bir öğeyi olumsuz yaparken **o öğenin önüne**, çoğu zaman `sondern` ile: `[s:Ich] [v:trinke] [n:nicht] [a:Tee], [k:sondern] [a:Kaffee].`',
        ),
      ),
      sec(
        'Başka olumsuz kelimeler',
        table(
          ['kelime', 'anlamı', 'örnek'],
          [
            ['nie', 'hiçbir zaman', '[s:Ich] [v:rauche] [n:nie].'],
            ['nichts', 'hiçbir şey', '[s:Ich] [v:esse] [n:nichts].'],
            ['niemand', 'hiç kimse', '[t:Hier] [v:wohnt] [n:niemand].'],
            ['noch nicht', 'henüz değil / daha değil', '[s:Das Essen] [v:ist] [n:noch nicht] fertig.'],
          ],
          { deCols: [0, 2] },
        ),
        warn('Türkçede iki olumsuzluk birlikte kullanılır: "**Hiçbir** şeye ihtiyacım **yok**." Almancada **tek** olumsuz kelime vardır: `[s:Ich] [v:brauche] [n:nichts].` `nicht nichts` deme!'),
      ),
      sec(
        'Olumsuz soruya cevap: doch',
        p('Olumsuz bir soruya "evet, öyle değil, tersine …" anlamında cevap verirken `ja` değil **`doch`** dersin.'),
        ex(['[v:Hast] [s:du] [n:keine] [a:Zeit]? – Doch!', 'Vaktin yok mu? – Var tabii!'], ['[v:Kommst] [s:du] [n:nicht]? – Doch, [s:ich] [v:komme].', 'Gelmiyor musun? – Gelirim tabii.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich habe nicht Zeit.', '[s:Ich] [v:habe] [n:keine] [a:Zeit].', 'Artikelsiz isim → `kein`.'],
          ['Ich habe nicht ein Auto.', '[s:Ich] [v:habe] [n:kein] [a:Auto].', '`nicht ein` yerine `kein` kullanılır.'],
          ['Ich nicht komme.', '[s:Ich] [v:komme] [n:nicht].', 'Fiil 2. yerde; `nicht` sonra gelir.'],
          ['Ich brauche nicht nichts.', '[s:Ich] [v:brauche] [n:nichts].', 'Tek olumsuz kelime yeter.'],
        ),
      ),
    ],
    confuse: [
      { id: 'evet-hayir', why: 'Olumsuz soruya cevap: `doch`.' },
      { id: 'oge-sirasi', why: '`nicht` ve öbür öğelerin sırası.' },
    ],
    lessons: ['a1-nicht-kein', 'a1-ja-nein'],
    known: ['rauche', 'brauche', 'sondern'],
    keywords: ['Verneinung', 'nicht', 'kein', 'olumsuz', 'nie', 'nichts', 'doch'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'baglac-turleri',
    cat: 'cumle',
    level: 'A2',
    title: 'Bağlaçlar fiilin yerini nasıl değiştirir?',
    de: 'Konnektoren: Position 0, Position 1, Nebensatz',
    short: '`und, aber, denn` sırayı değiştirmez; `deshalb, dann` fiili hemen arkaya çeker; `weil, dass` fiili sona atar.',
    key: [
      '**Grup 1** – `und, aber, oder, denn, sondern`: iki ana cümleyi bağlar, **sayılmaz**. Arkasından normal sıra gelir.',
      '**Grup 2** – `deshalb, darum, trotzdem, dann, sonst, außerdem`: **1. yeri doldurur**, fiil hemen arkasından gelir.',
      '**Grup 3** – `weil, dass, wenn, ob, obwohl, als, damit`: yan cümle başlatır, fiil **en sona** gider.',
      'Aynı anlamdaki kelimeler farklı gruplarda olabilir: `denn` (Grup 1) ve `weil` (Grup 3) ikisi de "çünkü" demektir.',
    ],
    sections: [
      sec(
        'Aynı anlam, üç farklı sıra',
        p('Aşağıdaki üç cümle aşağı yukarı aynı şeyi söyler. Farkı sadece **fiilin yeri**dir.'),
        cmp(
          { title: 'Grup 1: denn (çünkü) – sıra değişmez', ex: [['[s:Ich] [v:bleibe] [t:zu Hause], [k:denn] [s:ich] [v:bin] [t:krank].', 'Evde kalıyorum, çünkü hastayım.']] },
          { title: 'Grup 2: deshalb (bu yüzden) – fiil hemen arkada', ex: [['[s:Ich] [v:bin] [t:krank], [k:deshalb] [v:bleibe] [s:ich] [t:zu Hause].', 'Hastayım, bu yüzden evde kalıyorum.']] },
          { title: 'Grup 3: weil (çünkü) – fiil en sonda', ex: [['[s:Ich] [v:bleibe] [t:zu Hause], [k:weil] [s:ich] [t:krank] [v:bin].', 'Evde kalıyorum, çünkü hastayım.']] },
        ),
      ),
      sec(
        'Grup 1: sırayı değiştirmeyenler',
        p('Bu kelimeler iki cümleyi bir **köprü** gibi bağlar ve kendileri yer kaplamaz (0. yer). Arkalarından gelen cümle normal sırayla devam eder: özne, fiil, …'),
        table(
          ['kelime', 'anlamı', 'örnek'],
          [
            ['und', 've', '[s:Ich] [v:koche] [k:und] [s:mein Mann] [v:kauft] [t:ein].'],
            ['aber', 'ama', '[s:Ich] [v:bin] [t:müde], [k:aber] [s:ich] [v:arbeite].'],
            ['oder', 'veya, ya da', '[v:Kommst] [s:du] [t:heute] [k:oder] [v:kommst] [s:du] [t:morgen]?'],
            ['denn', 'çünkü', '[s:Ich] [v:esse] [n:nichts], [k:denn] [s:ich] [v:bin] [t:krank].'],
            ['sondern', 'bilakis, -değil … -dir', '[s:Ich] [v:trinke] [n:nicht] [a:Tee], [k:sondern] [a:Kaffee].'],
          ],
          { deCols: [0, 2] },
        ),
      ),
      sec(
        'Grup 2: fiili hemen arkaya çekenler',
        p('Bu kelimeler `heute` ya da `morgen` gibi davranır: **1. yeri doldururlar**. Bu yüzden fiil hemen arkalarından gelir, özne fiilin arkasına geçer.'),
        table(
          ['kelime', 'anlamı', 'örnek'],
          [
            ['deshalb / darum', 'bu yüzden', '…, [k:deshalb] [v:bleibe] [s:ich] [t:zu Hause].'],
            ['trotzdem', 'yine de', '[s:Ich] [v:bin] [t:müde], [k:trotzdem] [v:arbeite] [s:ich].'],
            ['dann', 'sonra', '[s:Ich] [v:esse], [k:dann] [v:schlafe] [s:ich].'],
            ['sonst', 'yoksa', '[v:Komm] [t:jetzt], [k:sonst] [v:fährt] [s:der Bus] [t:ohne dich].'],
            ['außerdem', 'ayrıca', '[k:Außerdem] [v:brauche] [s:ich] [a:Brot].'],
          ],
          { deCols: [0, 2] },
        ),
        rule('Grup 2’deki kelimeden sonra **önce fiil, sonra özne**: `deshalb [v:bleibe] [s:ich]`.'),
      ),
      sec(
        'Grup 3: fiili sona atanlar',
        p('Bunlar **yan cümle** başlatır. Arkalarından gelen cümlede çekimli fiil en sona gider. Önlerine virgül konur.'),
        table(
          ['kelime', 'anlamı', 'örnek'],
          [
            ['weil', 'çünkü', '…, [k:weil] [s:ich] [t:krank] [v:bin].'],
            ['dass', '-dığını', '…, [k:dass] [s:du] [v:kommst].'],
            ['wenn', 'eğer; -dığında', '…, [k:wenn] [s:es] [v:regnet].'],
            ['ob', '-ip -mediğini', '…, [k:ob] [s:er] [a:Zeit] [v:hat].'],
            ['obwohl', '-e rağmen', '…, [k:obwohl] [s:ich] [t:müde] [v:bin].'],
          ],
          { deCols: [0, 2] },
        ),
      ),
      sec(
        'Hangi grupta? Hızlı test',
        steps(
          'Bağlaçtan sonra hemen **özne** geliyor ve fiil onun arkasında mı? → **Grup 1**.',
          'Bağlaçtan sonra hemen **fiil** mi geliyor? → **Grup 2**.',
          'Fiil cümlenin **en sonunda** mı? → **Grup 3**.',
        ),
        ex(
          ['[s:Wir] [v:haben] [n:kein] [a:Auto], [k:aber] [s:wir] [v:haben] [a:Fahrräder].', 'Arabamız yok ama bisikletlerimiz var.', 'Grup 1'],
          ['[s:Es] [v:regnet], [k:deshalb] [v:nehmen] [s:wir] [a:den Bus].', 'Yağmur yağıyor, bu yüzden otobüse biniyoruz.', 'Grup 2'],
          ['[s:Wir] [v:nehmen] [a:den Bus], [k:weil] [s:es] [v:regnet].', 'Yağmur yağdığı için otobüse biniyoruz.', 'Grup 3'],
        ),
        tip('İkisi de "çünkü" demek olan `denn` ve `weil` en çok karıştırılan çifttir. Hatırla: **denn** sırayı değiştirmez, **weil** fiili sona atar.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['…, deshalb ich bleibe zu Hause.', '…, [k:deshalb] [v:bleibe] [s:ich] [t:zu Hause].', 'Grup 2: fiil hemen arkadan gelir.'],
          ['…, denn ich krank bin.', '…, [k:denn] [s:ich] [v:bin] [t:krank].', 'Grup 1: `denn` sırayı değiştirmez.'],
          ['…, aber habe ich keine Zeit.', '…, [k:aber] [s:ich] [v:habe] [n:keine] [a:Zeit].', 'Grup 1: `aber` 1. yeri doldurmaz.'],
          ['…, trotzdem ich komme.', '…, [k:trotzdem] [v:komme] [s:ich].', 'Grup 2: `trotzdem`dan sonra önce fiil.'],
        ),
      ),
    ],
    confuse: [
      { id: 'yan-cumle', why: 'Grup 3 ile başlayan yan cümlelerin ayrıntıları.' },
      { id: 'fiil-ikinci', why: 'Grup 2 kelimeleri 1. yeri doldurur – tıpkı `heute` gibi.' },
    ],
    lessons: ['a2-denn', 'a2-weil', 'b1-weil-da', 'b1-obwohl', 'b1p-konnektoren'],
    known: ['darum', 'deshalb', 'trotzdem', 'sonst', 'außerdem', 'obwohl', 'sondern', 'kauft', 'ein', 'Komm', 'fährt', 'ohne', 'dich', 'brauche', 'ob'],
    keywords: ['Konnektoren', 'bağlaç', 'denn', 'weil', 'deshalb', 'trotzdem', 'aber', 'und'],
  },
];
