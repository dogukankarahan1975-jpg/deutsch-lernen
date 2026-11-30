// Konu anlatımı – Soru sormak (Fragen)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, steps, table, tip, warn, wrong } from './build';

export const SORU: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'w-sorulari',
    cat: 'soru',
    level: 'A1',
    title: 'Soru kelimeleriyle sorular',
    de: 'W-Fragen',
    short: 'wer, was, wo, wann, wie … ile başlayan sorular. Soru kelimesi 1. yerde, fiil 2. yerde.',
    key: [
      'Soru kelimesi **1. yerde**, çekimli fiil **2. yerde**, özne fiilden sonra: `[k:Wo] [v:wohnst] [s:du]?`',
      'Türkçede soru kelimesi ortada olabilir: "Sen **nerede** oturuyorsun?" Almancada soru kelimesi **hep baştadır**.',
      'Soru kelimelerinin çoğu **W** ile başlar. Bu yüzden bu sorulara **W-Fragen** denir.',
      'Karıştırma: `wo` (nerede?), `wohin` (nereye?), `woher` (nereden?).',
    ],
    sections: [
      sec(
        'En önemli soru kelimeleri',
        table(
          ['soru kelimesi', 'Türkçe', 'örnek'],
          [
            ['[k:wer]?', 'kim?', '[k:Wer] [v:ist] [s:das]?'],
            ['[k:was]?', 'ne?', '[k:Was] [v:machst] [s:du]?'],
            ['[k:wo]?', 'nerede?', '[k:Wo] [v:wohnst] [s:du]?'],
            ['[k:wohin]?', 'nereye?', '[k:Wohin] [v:fährst] [s:du]?'],
            ['[k:woher]?', 'nereden?', '[k:Woher] [v:kommst] [s:du]?'],
            ['[k:wann]?', 'ne zaman?', '[k:Wann] [v:beginnt] [s:der Kurs]?'],
            ['[k:wie]?', 'nasıl?', '[k:Wie] [v:geht] [s:es] [d:dir]?'],
            ['[k:wie viel]?', 'ne kadar?', '[k:Wie viel] [v:kostet] [s:das]?'],
            ['[k:wie viele]?', 'kaç tane?', '[k:Wie viele] [a:Kinder] [v:hast] [s:du]?'],
            ['[k:wie alt]?', 'kaç yaşında?', '[k:Wie alt] [v:bist] [s:du]?'],
            ['[k:warum]?', 'neden?', '[k:Warum] [v:lernst] [s:du] [a:Deutsch]?'],
            ['[k:welche]?', 'hangi?', '[k:Welche Farbe] [v:magst] [s:du]?'],
          ],
          { deCols: [0, 2] },
        ),
        tip('Bir soru kelimesini öğrenince hemen bir cevap cümlesi de öğren: `[k:Wo] [v:wohnst] [s:du]?` – `[s:Ich] [v:wohne] [t:in Köln].`'),
      ),
      sec(
        'Soru nasıl kurulur?',
        steps(
          'Soru kelimesini **başa** koy: `[k:Wann]` …',
          'Hemen arkasına **çekimli fiili** koy: `[k:Wann] [v:kommst]` …',
          'Sonra **özneyi** ve geri kalanı: `[k:Wann] [v:kommst] [s:du] [t:nach Hause]?`',
        ),
        table(
          ['soru kelimesi', '2. yer: fiil', 'özne', 'geri kalanı'],
          [
            ['[k:Was]', '[v:kochst]', '[s:du]', '[t:heute]?'],
            ['[k:Wo]', '[v:wohnt]', '[s:deine Schwester]', '[t:jetzt]?'],
            ['[k:Wann]', '[v:beginnt]', '[s:der Kurs]', '[t:morgen]?'],
            ['[k:Wie viel]', '[v:kostet]', '[s:das Brot]?'],
          ],
          { layout: 'slots', hl: [1], deCols: [0, 1, 2, 3] },
        ),
        rule('W-sorusunda fiil **2. yerdedir** – normal cümledeki gibi. Soru kelimesi 1. yeri alır, özne fiilin arkasına geçer.'),
      ),
      sec(
        'wo – wohin – woher',
        p('Türkçede yer için ekler kullanırız: ev**de**, ev**e**, ev**den**. Almancada bunun için **üç ayrı soru kelimesi** vardır.'),
        cmp(
          { title: '`wo?` = nerede? (-de)', ex: [['[k:Wo] [v:wohnst] [s:du]? – [t:In Köln].', 'Nerede oturuyorsun? – Köln\'de.']] },
          { title: '`wohin?` = nereye? (-e)', ex: [['[k:Wohin] [v:fährst] [s:du]? – [t:Nach Berlin].', 'Nereye gidiyorsun? – Berlin\'e.']] },
          { title: '`woher?` = nereden? (-den)', ex: [['[k:Woher] [v:kommst] [s:du]? – [t:Aus der Türkei].', 'Nerelisin? – Türkiye\'den.']] },
        ),
        tip('Türkçe eki düşün: **-de** → `wo`, **-e** → `wohin`, **-den** → `woher`.'),
        p('Konuşmada `wohin` ve `woher` bazen ikiye bölünür: `[k:Wo] [v:gehst] [s:du] [k:hin]?` (Nereye gidiyorsun?) – `[k:Wo] [v:kommst] [s:du] [k:her]?` (Nerelisin?) Anlam aynıdır.'),
      ),
      sec(
        'wer – wen – wem: kim, kimi, kime',
        p('`wer` (kim?) de cümledeki görevine göre değişir – Türkçedeki kim, kim**i**, kim**e** gibi:'),
        list(
          '`wer?` = **kim?** (işi yapan, özne): `[k:Wer] [v:kommt] [t:heute]?` (Bugün kim geliyor?)',
          '`wen?` = **kimi?** (Akkusativ): `[k:Wen] [v:besuchst] [s:du]?` (Kimi ziyaret ediyorsun?)',
          '`wem?` = **kime?** (Dativ): `[k:Wem] [v:hilfst] [s:du]?` (Kime yardım ediyorsun?)',
          '`wessen?` = **kimin?** (Genitiv, seyrek): `[k:Wessen Tasche] [v:ist] [s:das]?` (Bu kimin çantası?)',
        ),
        ex(['[k:Wer] [v:ist] [s:die Frau]?', 'O kadın kim?'], ['[k:Wen] [v:besuchst] [s:du] [t:am Sonntag]?', 'Pazar günü kimi ziyaret ediyorsun?']),
        tip('Hâller (Nominativ, Akkusativ, Dativ) için **Hâller: genel bakış** konusuna bak.'),
      ),
      sec(
        'Edatlı sorular',
        p('Almancada edat (Präposition) soru kelimesinin **önüne** gelir. Türkçede ise sonuna ek ya da kelime olarak gelir: kim**inle**, kim **için**.'),
        list(
          '`[k:Mit wem]` = kiminle? `[k:Mit wem] [v:gehst] [s:du] [t:ins Kino]?`',
          '`[k:Für wen]` = kimin için? `[k:Für wen] [v:ist] [s:das]?`',
          '`[k:Seit wann]` = ne zamandan beri? `[k:Seit wann] [v:wohnst] [s:du] [t:hier]?`',
          '`[k:Bis wann]` = ne zamana kadar? `[k:Bis wann] [v:arbeitest] [s:du]?`',
          '`[k:Um wie viel Uhr]` = saat kaçta? `[k:Um wie viel Uhr] [v:beginnt] [s:der Film]?`',
        ),
        tip('Eşyalar için `wo(r)-` + edat kullanılır: `Worauf wartest du?` (Neyi bekliyorsun?) – **Edatlı fiiller** konusunda.'),
      ),
      sec(
        'welche ve was für ein',
        cmp(
          {
            title: '`welche?` = hangi? (seçenekler belli)',
            text: 'Önünde birkaç seçenek var, birini soruyorsun. Sonu `der, die, das` gibi değişir: `welcher Bus`, `welche Farbe`, `welches Kind`.',
            ex: [['[k:Welcher Bus] [v:fährt] [t:zum Bahnhof]?', 'Hangi otobüs istasyona gidiyor?']],
          },
          {
            title: '`was für ein?` = nasıl bir? (tür)',
            text: 'Seçenek yok; **ne tür** bir şey olduğunu soruyorsun.',
            ex: [['[k:Was für ein Auto] [v:hast] [s:du]?', 'Nasıl bir araban var?']],
          },
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Wo du wohnst?', '[k:Wo] [v:wohnst] [s:du]?', 'Soru kelimesinden hemen sonra **fiil** gelir, özne arkasından.'],
          ['Wo gehst du?', '[k:Wohin] [v:gehst] [s:du]?', '"Nereye gidiyorsun?" = `Wohin gehst du?` `wo` sadece "nerede" demektir.'],
          ['Wie viel Kinder hast du?', '[k:Wie viele] [a:Kinder] [v:hast] [s:du]?', 'Sayılabilen şeyler için `wie viele`.'],
          ['Wer besuchst du?', '[k:Wen] [v:besuchst] [s:du]?', '"Kimi" = `wen`. `wer` sadece işi yapan kişi için.'],
        ),
      ),
    ],
    confuse: [
      { id: 'evet-hayir', why: 'Soru kelimesi yoksa fiil 1. yerde: `Kommst du?`' },
      { id: 'dolayli-soru', why: 'Kibar soruda fiil en sona gider: `Wissen Sie, wo der Bahnhof ist?`' },
      { id: 'hal-genel', why: '`wer, wen, wem`: hâller.' },
      { id: 'edatli-fiil', why: '`Worauf wartest du?` – `Auf wen wartest du?`' },
    ],
    lessons: ['a1-w-fragen', 'a1-woher', 'a1-weg', 'b1-wo-da'],
    known: ['wen', 'wem', 'besuchst', 'welcher'],
    keywords: ['W-Fragen', 'soru kelimeleri', 'wer', 'was', 'wo', 'wohin', 'woher', 'wann', 'wie', 'warum', 'welche'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'evet-hayir',
    cat: 'soru',
    level: 'A1',
    title: 'Evet / hayır soruları: fiil başta',
    de: 'Ja/Nein-Fragen',
    short: 'Cevabı "evet" ya da "hayır" olan sorularda çekimli fiil 1. yerdedir. Olumsuz soruya itiraz için doch.',
    key: [
      'Fiil **en başa** gelir, özne hemen arkasından: `[v:Kommst] [s:du] [t:morgen]?`',
      'Türkçedeki **mi / mı / mu / mü** sorusu Almancada fiili başa almakla yapılır. Ayrı bir soru eki yoktur.',
      'Cevap: `ja` (evet), `nein` (hayır). Olumsuz bir soruya itiraz ederken: **`doch`**.',
      'Fiil iki parçalıysa ikinci parça yine **en sonda**: `[v:Kannst] [s:du] [d:mir] [v:helfen]?`',
    ],
    sections: [
      sec(
        'Türkçe ile karşılaştırma',
        cmp(
          { title: 'Türkçe: soru eki', text: 'Cümlenin sırası değişmez, sadece **mi** eklenir: "Yarın geliyor **musun**?"' },
          {
            title: 'Almanca: fiil başa geçer',
            text: 'Soru eki yoktur. Fiil ile özne **yer değiştirir**.',
            ex: [
              ['[s:Du] [v:kommst] [t:morgen].', 'Yarın geliyorsun.'],
              ['[v:Kommst] [s:du] [t:morgen]?', 'Yarın geliyor musun?'],
            ],
          },
        ),
        tip('Konuşurken sesin cümlenin **sonunda yükselir** ↗. Yazarken sonda soru işareti (?) olur.'),
      ),
      sec(
        'Nasıl kurulur?',
        steps('Çekimli fiili **başa** koy: `[v:Hast]` …', 'Hemen arkasına **özneyi** koy: `[v:Hast] [s:du]` …', 'Sonra geri kalanı: `[v:Hast] [s:du] [a:Kinder]?`'),
        table(
          ['1. yer: fiil', 'özne', 'geri kalanı'],
          [
            ['[v:Bist]', '[s:du]', '[t:müde]?'],
            ['[v:Hast]', '[s:du]', '[a:Kinder]?'],
            ['[v:Wohnt]', '[s:deine Mutter]', '[t:in Köln]?'],
            ['[v:Trinken]', '[s:Sie]', '[a:Kaffee]?'],
          ],
          { layout: 'slots', hl: [0], deCols: [0, 1, 2] },
        ),
        ex(
          ['[v:Sprechen] [s:Sie] [a:Türkisch]?', 'Türkçe konuşuyor musunuz?'],
          ['[v:Ist] [s:das] dein Auto?', 'Bu senin araban mı?'],
          ['[v:Arbeitest] [s:du] [t:heute]?', 'Bugün çalışıyor musun?'],
        ),
      ),
      sec(
        'Fiil iki parçalıysa',
        p('Sadece **çekimli** parça başa gelir. İkinci parça (mastar, ayrılan ön ek ya da Partizip II) yerinde, **en sonda** kalır.'),
        ex(
          ['[v:Kannst] [s:du] [t:morgen] [v:kommen]?', 'Yarın gelebilir misin?'],
          ['[v:Musst] [s:du] [t:heute] [v:arbeiten]?', 'Bugün çalışman gerekiyor mu?'],
          ['[v:Möchtest] [s:du] [a:Tee]?', 'Çay ister misin?'],
          ['[v:Rufst] [s:du] [a:mich] [t:heute] [v:an]?', 'Bugün beni arar mısın?'],
        ),
      ),
      sec(
        'Nasıl cevap verilir? ja – nein – doch',
        table(
          ['soru', 'cevap', 'Türkçe'],
          [
            ['Kommst du?', 'Ja, ich komme.', 'Evet, geliyorum.'],
            ['Kommst du?', 'Nein, ich komme nicht.', 'Hayır, gelmiyorum.'],
            ['Kommst du nicht?', 'Doch, ich komme!', 'Geliyorum tabii!'],
            ['Kommst du nicht?', 'Nein, ich komme nicht.', 'Hayır, gelmiyorum.'],
          ],
          { deCols: [0, 1] },
        ),
        rule('**doch** = olumsuz bir soruya **itiraz**: "Öyle değil, tam tersi!" `Hast du keine Zeit? – Doch!` (Vaktin yok mu? – Var!)'),
        warn('Olumsuz soruya `ja` ile cevap verme – karşındaki ne demek istediğini anlamaz. "Geliyorum" diyorsan `Doch!`, "gelmiyorum" diyorsan `Nein.`'),
      ),
      sec(
        'Onay sorusu: …, oder? – ve "… var mı?"',
        p('Konuşmada düz bir cümlenin sonuna `oder?` eklenir. Türkçedeki "…, değil mi?" gibi:'),
        ex(['[s:Du] [v:kommst] [t:morgen], [k:oder]?', 'Yarın geliyorsun, değil mi?'], ['[s:Das] [v:ist] [t:teuer], [k:oder]?', 'Bu pahalı, değil mi?']),
        p('"… var mı?" diye sorarken `Gibt es …?` kullanılır. Bir kişiye "senin … var mı?" diye sorarken `haben`:'),
        ex(['[v:Gibt] [s:es] [t:hier] [a:eine Apotheke]?', 'Burada eczane var mı?'], ['[v:Hast] [s:du] [a:Zeit]?', 'Vaktin var mı?']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Kommst morgen du?', '[v:Kommst] [s:du] [t:morgen]?', 'Özne fiilin **hemen arkasından** gelir.'],
          ['Kannst du kommen morgen?', '[v:Kannst] [s:du] [t:morgen] [v:kommen]?', 'Mastar en sona gider.'],
          ['Anrufst du mich?', '[v:Rufst] [s:du] [a:mich] [v:an]?', 'Ayrılabilen fiil soruda da ayrılır: ön ek en sonda.'],
          ['Hast du keine Zeit? – Ja, ich habe Zeit.', '[v:Hast] [s:du] [n:keine] [a:Zeit]? – Doch, ich habe Zeit.', 'Olumsuz soruya itiraz: `doch`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'w-sorulari', why: 'Soru kelimesi varsa fiil 2. yerde: `Wann kommst du?`' },
      { id: 'cumle-temel', why: 'Normal cümlede fiil 2. yerde.' },
      { id: 'olumsuzluk', why: '`nicht`, `kein` ve `doch`.' },
      { id: 'dolayli-soru', why: '`ob` ile dolaylı soru: `Ich weiß nicht, ob er kommt.`' },
    ],
    lessons: ['a1-ja-nein', 'a1-nicht-kein', 'a1-koennen'],
    known: ['rufst'],
    keywords: ['Ja/Nein-Fragen', 'evet hayır', 'soru', 'mi', 'doch', 'oder?', 'gibt es'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'dolayli-soru',
    cat: 'soru',
    level: 'B1',
    title: 'Dolaylı sorular: Wissen Sie, wo …?',
    de: 'Indirekte Fragen',
    short: 'Soru bir cümlenin içine girince fiil en sona gider: Wissen Sie, wo der Bahnhof ist? Evet/hayır sorusu için ob.',
    key: [
      'Dolaylı soru bir **yan cümledir**: çekimli fiil **en sonda**: `[v:Wissen] [s:Sie], [k:wo] [s:der Bahnhof] [v:ist]?`',
      'W-sorusu yine soru kelimesiyle başlar: `Wo ist …?` → `…, wo … ist.`',
      'Evet/hayır sorusu **ob** ile başlar: `Kommt er?` → `[s:Ich] [v:weiß] [n:nicht], [k:ob] [s:er] [v:kommt].`',
      'Kibar sorularda çok kullanılır: `Können Sie mir sagen, …?` – `Wissen Sie, …?`',
    ],
    sections: [
      sec(
        'Ne işe yarar?',
        p('Yabancı birine doğrudan soru sormak bazen sert gelir. Almanlar kibar olmak için soruyu bir **giriş cümlesinin** içine koyar: "Bana söyleyebilir misiniz, istasyon **nerede**?"'),
        cmp(
          { title: 'Doğrudan soru', ex: [['[k:Wo] [v:ist] [s:der Bahnhof]?', 'İstasyon nerede?']] },
          { title: 'Dolaylı soru (daha kibar)', ex: [['[v:Können] [s:Sie] [d:mir] [v:sagen], [k:wo] [s:der Bahnhof] [v:ist]?', 'İstasyonun nerede olduğunu söyleyebilir misiniz?']] },
        ),
        rule('Dolaylı soruda soru kelimesi bir **yan cümle** başlatır. Yan cümlede çekimli fiil **en sona** gider.'),
      ),
      sec(
        'W-sorusundan dolaylı soru',
        steps(
          'Bir giriş cümlesi seç: `Können Sie mir sagen, …` / `Wissen Sie, …` / `Ich weiß nicht, …`',
          'Virgülden sonra **soru kelimesini** koy: `…, wann` …',
          'Özneyi ve geri kalanı koy, **çekimli fiili en sona** at: `…, wann der Zug kommt?`',
        ),
        table(
          ['giriş', 'soru kelimesi', 'özne', 'orta', 'en son: fiil'],
          [
            ['[v:Wissen] [s:Sie],', '[k:wann]', '[s:der Zug]', '[t:heute]', '[v:kommt]?'],
            ['[s:Ich] [v:weiß] [n:nicht],', '[k:wo]', '[s:er]', '[t:jetzt]', '[v:wohnt].'],
            ['[v:Können] [s:Sie] [d:mir] [v:sagen],', '[k:wie viel]', '[s:das Ticket]', '[t:nach Köln]', '[v:kostet]?'],
          ],
          { layout: 'slots', hl: [4], deCols: [0, 1, 2, 3, 4] },
        ),
      ),
      sec(
        'Evet/hayır sorusundan: ob',
        p('Soru kelimesi yoksa (evet/hayır sorusu) yan cümle **ob** ile başlar. `ob` Türkçedeki "-ip -mediğini" ya da "acaba" gibidir.'),
        ex(
          ['[v:Kommt] [s:er] [t:morgen]? → [s:Ich] [v:weiß] [n:nicht], [k:ob] [s:er] [t:morgen] [v:kommt].', 'Yarın gelip gelmeyeceğini bilmiyorum.'],
          ['[v:Können] [s:Sie] [d:mir] [v:sagen], [k:ob] [s:der Bus] [t:zum Bahnhof] [v:fährt]?', 'Otobüsün istasyona gidip gitmediğini söyleyebilir misiniz?'],
          ['[s:Sie] [v:fragt], [k:ob] [s:wir] [a:Zeit] [v:haben].', 'Vaktimiz olup olmadığını soruyor.'],
        ),
      ),
      sec(
        'ob – dass – wenn: karıştırma!',
        cmp(
          { title: '`ob` = -ip -mediğini (belirsiz)', text: 'Cevabı bilmiyorsun; içinde bir soru var.', ex: [['[s:Ich] [v:weiß] [n:nicht], [k:ob] [s:er] [v:kommt].', 'Gelip gelmeyeceğini bilmiyorum.']] },
          { title: '`dass` = -dığını (kesin bilgi)', text: 'Cevabı biliyorsun; soru yok.', ex: [['[s:Ich] [v:weiß], [k:dass] [s:er] [v:kommt].', 'Geleceğini biliyorum.']] },
          { title: '`wenn` = -se, -dığında (koşul, zaman)', text: 'Soru değil, koşul.', ex: [['[k:Wenn] [s:er] [v:kommt], [v:kochen] [s:wir].', 'O gelirse yemek yaparız.']] },
        ),
        rule('"Acaba … mı?" diye düşünüyorsan **ob**. "…se" diyorsan **wenn**. Bir bilgiyi aktarıyorsan **dass**.'),
      ),
      sec(
        'Giriş cümleleri',
        list(
          '`Können Sie mir sagen, …?` – Bana söyleyebilir misiniz, …?',
          '`Wissen Sie, …?` – Biliyor musunuz, …?',
          '`Weißt du, …?` – Biliyor musun, …?',
          '`Ich möchte wissen, …` – … bilmek istiyorum.',
          '`Ich weiß nicht, …` – … bilmiyorum.',
          '`Ich frage mich, …` – Merak ediyorum, …',
        ),
        tip('Giriş bir soruysa sonda **soru işareti** (?), düz bir cümleyse **nokta** (.) olur: `Wissen Sie, wo er wohnt?` – `Ich weiß nicht, wo er wohnt.`'),
      ),
      sec(
        'Ayrılabilen ve iki parçalı fiiller',
        p('Yan cümlede **ayrılabilen fiil birleşir**. İki parçalı fiilde **çekimli parça en sonda** durur.'),
        ex(
          ['[v:Wissen] [s:Sie], [k:wann] [s:der Bus] [v:abfährt]?', 'Otobüsün ne zaman kalktığını biliyor musunuz?', '`abfahren`: yan cümlede birleşik.'],
          ['[v:Wissen] [s:Sie], [k:ob] [s:man] [t:hier] [v:parken] [v:darf]?', 'Burada park etmenin serbest olup olmadığını biliyor musunuz?'],
          ['[s:Ich] [v:weiß] [n:nicht], [k:warum] [s:er] [n:nicht] [v:gekommen] [v:ist].', 'Neden gelmediğini bilmiyorum.'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Können Sie mir sagen, wo ist der Bahnhof?', '[v:Können] [s:Sie] [d:mir] [v:sagen], [k:wo] [s:der Bahnhof] [v:ist]?', 'Dolaylı soruda fiil **en sonda**.'],
          ['Ich weiß nicht, wenn er kommt.', '[s:Ich] [v:weiß] [n:nicht], [k:ob] [s:er] [v:kommt].', '"Gelip gelmeyeceğini" = `ob`. `wenn` "-se" demektir.'],
          ['Ich weiß nicht, ob kommt er.', '[s:Ich] [v:weiß] [n:nicht], [k:ob] [s:er] [v:kommt].', '`ob` bir yan cümle başlatır: fiil en sona.'],
          ['Wissen Sie, wann fährt der Bus ab?', '[v:Wissen] [s:Sie], [k:wann] [s:der Bus] [v:abfährt]?', 'Yan cümlede ayrılabilen fiil birleşir ve en sona gider.'],
        ),
      ),
    ],
    confuse: [
      { id: 'w-sorulari', why: 'Doğrudan soru: fiil 2. yerde.' },
      { id: 'evet-hayir', why: 'Doğrudan evet/hayır sorusu: fiil başta.' },
      { id: 'dass-ob', why: '`dass` ve `ob` ile yan cümleler.' },
      { id: 'kibar-rica', why: '`Könnten Sie …?` gibi kibar kalıplar.' },
      { id: 'yan-cumle', why: 'Yan cümlede çekimli fiil en sonda.' },
    ],
    lessons: ['b1-indirekt', 'a2-dass', 'a2-wenn'],
    keywords: ['indirekte Frage', 'dolaylı soru', 'ob', 'Wissen Sie', 'Können Sie mir sagen', 'kibar soru'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'kibar-rica',
    cat: 'soru',
    level: 'B1',
    title: 'Kibar rica ve sorular: Könnten Sie …?',
    de: 'Höfliche Bitten',
    short: 'Könnten Sie …? Würden Sie …? Hätten Sie …? Ich hätte gern … – kibar konuşmanın kalıpları.',
    key: [
      'Kibarlık merdiveni: `Hilf mir!` → `Kannst du mir helfen?` → `Können Sie mir helfen?` → `Könnten Sie mir bitte helfen?`',
      '`könnte, würde, hätte` **Konjunktiv II** biçimleridir. Türkçedeki "-ebilir **miydiniz**" gibi isteği yumuşatır.',
      'Alışverişte: `[s:Ich] [v:hätte] [t:gern] [a:ein Brot].` ya da `[s:Ich] [v:möchte] [a:ein Brot].` – `Ich will …` sert gelir.',
      '`bitte` (lütfen) cümleye kibarlık katar. Çoğu zaman özneden sonra gelir: `Könnten Sie bitte …?`',
    ],
    sections: [
      sec(
        'Neden önemli?',
        p('Almancada `Sie` (siz) demek tek başına yeterince kibar değildir. Rica ederken **soru biçimi** ve **Konjunktiv II** (`könnte, würde, hätte`) kullanılır. Bu biçimler Türkçedeki "-ebilir **miydiniz**", "-sanız" gibi isteği yumuşatır.'),
        cmp(
          { title: 'Sert', ex: [['[v:Geben] [s:Sie] [d:mir] [a:das Salz]!', 'Bana tuzu verin!']] },
          { title: 'Kibar', ex: [['[v:Könnten] [s:Sie] [d:mir] bitte [a:das Salz] [v:geben]?', 'Bana tuzu verebilir miydiniz?']] },
        ),
      ),
      sec(
        'Kibarlık merdiveni',
        table(
          ['ne kadar kibar?', 'Almanca', 'Türkçe'],
          [
            ['emir (aile, arkadaş)', 'Hilf mir!', 'Yardım et!'],
            ['normal (du)', 'Kannst du mir helfen?', 'Bana yardım edebilir misin?'],
            ['kibar (Sie)', 'Können Sie mir helfen?', 'Bana yardım edebilir misiniz?'],
            ['çok kibar', 'Könnten Sie mir bitte helfen?', 'Bana yardım edebilir miydiniz?'],
            ['çok kibar', 'Würden Sie mir bitte helfen?', 'Bana yardım eder miydiniz?'],
          ],
          { deCols: [1] },
        ),
        tip('Yabancılarla, doktorla, memurla, öğretmenle her zaman `Sie` ile ve en az **kibar** düzeyde konuş.'),
      ),
      sec(
        'Kalıplar ve anlamları',
        list(
          '`Könnten Sie …?` – -ebilir miydiniz?',
          '`Würden Sie …?` – -r mıydınız?',
          '`Hätten Sie …?` – … var mıydı? `Hätten Sie kurz Zeit?` (Biraz vaktiniz var mıydı?)',
          '`Darf ich …?` – -ebilir miyim? (izin isterken)',
          '`Ich hätte gern …` – … rica ediyorum (alışverişte)',
          '`Wäre es möglich, …?` – … mümkün müydü?',
          '`Es wäre nett, wenn …` – … sanız çok iyi olurdu.',
        ),
        ex(
          ['[v:Hätten] [s:Sie] [t:kurz] [a:Zeit]?', 'Biraz vaktiniz var mıydı?'],
          ['[v:Darf] [s:ich] [t:hier] [v:sitzen]?', 'Buraya oturabilir miyim?'],
          ['[v:Wäre] [s:es] [t:möglich], [t:morgen] [v:zu kommen]?', 'Yarın gelmek mümkün müydü?'],
          ['[s:Es] [v:wäre] [t:nett], [k:wenn] [s:Sie] [d:mir] [v:helfen] [v:könnten].', 'Bana yardım edebilseniz çok iyi olurdu.'],
        ),
      ),
      sec(
        'Alışverişte ve restoranda',
        ex(
          ['[s:Ich] [v:hätte] [t:gern] [a:zwei Brötchen].', 'İki küçük ekmek rica ediyorum.'],
          ['[s:Ich] [v:möchte] [a:einen Tee], bitte.', 'Bir çay istiyorum, lütfen.'],
          ['[v:Könnte] [s:ich] bitte [a:die Rechnung] [v:haben]?', 'Hesabı alabilir miyim?'],
          ['[s:Wir] [v:hätten] [t:gern] [a:einen Tisch] [t:für zwei Personen].', 'İki kişilik bir masa istiyoruz.'],
        ),
        warn('`Ich will einen Kaffee.` dilbilgisi olarak doğru ama **kaba** gelir: "Kahve istiyorum, o kadar!" gibi. `Ich möchte …` ya da `Ich hätte gern …` söyle.'),
      ),
      sec(
        'Anlamadığında',
        p('Telefonda, doktorda ya da resmî bir yerde anlamadığında bu cümleler çok işine yarar. Ezberle:'),
        ex(
          ['[v:Könnten] [s:Sie] [a:das] bitte [v:wiederholen]?', 'Bunu tekrar edebilir miydiniz?'],
          ['[v:Könnten] [s:Sie] bitte [t:langsamer] [v:sprechen]?', 'Biraz daha yavaş konuşabilir miydiniz?'],
          ['[v:Würden] [s:Sie] [a:das] bitte [v:buchstabieren]?', 'Bunu harf harf söyler miydiniz?'],
        ),
      ),
      sec(
        'kann – konnte – könnte',
        cmp(
          { title: '`kann` = yapabilirim (şimdi)', ex: [['[s:Ich] [v:kann] [t:heute] [v:kommen].', 'Bugün gelebilirim.']] },
          { title: '`konnte` = yapabildim (geçmiş)', ex: [['[s:Ich] [v:konnte] [t:gestern] [n:nicht] [v:kommen].', 'Dün gelemedim.']] },
          { title: '`könnte` = yapabilirdim / -ebilir miydiniz? (rica, ihtimal)', ex: [['[v:Könnten] [s:Sie] [t:morgen] [v:kommen]?', 'Yarın gelebilir miydiniz?']] },
        ),
        rule('Noktalar (Umlaut) önemli! `konnte` geçmiş zamandır; `könnte` kibarlık ve ihtimal bildirir.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich will einen Kaffee.', '[s:Ich] [v:hätte] [t:gern] [a:einen Kaffee].', '`Ich will` sert gelir. Kibarı: `hätte gern` ya da `möchte`.'],
          ['Konnten Sie mir helfen?', '[v:Könnten] [s:Sie] [d:mir] [v:helfen]?', 'Rica için noktalı `könnten`. `konnten` geçmiş zamandır.'],
          ['Ich hätte gern ein Kaffee.', '[s:Ich] [v:hätte] [t:gern] [a:einen Kaffee].', '`Kaffee` eril (`der`): Akkusativ\'te `einen`.'],
          ['Gib mir das Salz!', '[v:Könnten] [s:Sie] [d:mir] bitte [a:das Salz] [v:geben]?', 'Yabancıya `du` ve emir kullanma.'],
        ),
      ),
    ],
    confuse: [
      { id: 'dolayli-soru', why: '`Können Sie mir sagen, wo …?` – kibar soru.' },
      { id: 'emir', why: 'Emir kipi: `Hilf mir!` – `Helfen Sie mir!`' },
      { id: 'konjunktiv2', why: '`könnte, würde, hätte`: Konjunktiv II\'nin bütün görevleri.' },
      { id: 'du-sie', why: 'Kime `du`, kime `Sie`?' },
    ],
    lessons: ['a1-moechte', 'b1-koennte-sollte', 'b1-wuerde'],
    known: ['langsamer'],
    keywords: ['höflich', 'kibar', 'rica', 'könnten', 'würden', 'hätte gern', 'bitte', 'Konjunktiv'],
  },
];
