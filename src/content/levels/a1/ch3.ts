// A1 – Bölüm 3: Sorular ve olumsuzluk (W-Fragen, Ja/Nein-Fragen, nicht/kein)
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adv, compare, err, ex, fix, gap, match, meaning, noun, order, other, pick, read, situation, translate, typeIn } from '../../helpers';

// ---------------------------------------------------------------------------
const wFragen = lesson({
  id: 'a1-w-fragen',
  title: 'Soru kelimeleri: wer, was, wo, wann …',
  goal: 'Soru kelimeleriyle soru sormayı ve Almancadaki soru sırasını öğreneceksin.',
  intro: [
    'Bir şeyi öğrenmek için soru sorarız: **Kim? Ne? Nerede? Ne zaman?**',
    'Almancada bu soru kelimelerinin çoğu **W** harfiyle başlar. Bu derste hepsini ve doğru kelime sırasını öğreneceksin.',
  ],
  words: [
    other('wer', 'wer', 'kim', { ok: 'veer' }),
    other('wann', 'wann', 'ne zaman', { ok: 'van', em: '🕒' }),
    other('warum', 'warum', 'neden / niçin', { ok: 'varum' }),
    other('wohin', 'wohin', 'nereye', { ok: 'vohin' }),
  ],
  reuse: ['wo', 'woher', 'wie', 'wohnen'],
  skills: [{ id: 'w-fragen', title: 'W-soruları sormak', type: 'grammar' }],
  explain: [
    {
      title: 'Soru kelimeleri',
      text: ['Almancada soru kelimelerinin çoğu **W** ile başlar. Bu yüzden onlara “W-soruları” denir:'],
      table: {
        head: ['Türkçe', 'Almanca'],
        rows: [
          ['Kim?', 'Wer?'],
          ['Ne?', 'Was?'],
          ['Nerede?', 'Wo?'],
          ['Nereden?', 'Woher?'],
          ['Nereye?', 'Wohin?'],
          ['Nasıl?', 'Wie?'],
          ['Ne zaman?', 'Wann?'],
          ['Neden?', 'Warum?'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Kelime sırası: soru kelimesi + fiil + kişi',
      text: [
        'Türkçede soru kelimesi genelde ortadadır: **Sen nerede oturuyorsun?**',
        'Almancada soru kelimesi **başa** gelir, fiil **ikinci** sıraya, kişi **üçüncü** sıraya:',
      ],
      pairs: [
        { tr: 'Nerede oturuyorsun?', de: '{Wo} wohnst du?' },
        { tr: 'Ne zaman çalışıyorsun?', de: '{Wann} arbeitest du?' },
        { tr: 'Ayşe ne içiyor?', de: '{Was} trinkt Ayşe?' },
      ],
      tip: 'Formül: **Soru kelimesi + fiil + kişi + …?**',
    },
    {
      title: 'Kim? – `Wer?`',
      examples: [
        { de: '– Wer ist das? – Das ist meine Schwester.', tr: '– Bu kim? – Bu benim kız kardeşim.' },
        { de: 'Wer kommt heute?', tr: 'Bugün kim geliyor?' },
      ],
      warn: '`wer` (kim) ve `wo` (nerede) birbirine çok benzer. Dikkatli oku: **wer = kim**, **wo = nerede**.',
    },
    {
      title: 'Ne zaman? Neden? Nereye?',
      examples: [
        { de: 'Wann kommt der Bus?', tr: 'Otobüs ne zaman geliyor?' },
        { de: 'Warum lernst du Deutsch?', tr: 'Neden Almanca öğreniyorsun?' },
        { de: '– Wohin gehst du? – In die Schule.', tr: '– Nereye gidiyorsun? – Okula.' },
      ],
      tip: '`wo` = nerede (bir yerdesin), `wohin` = nereye (bir yere gidiyorsun), `woher` = nereden (bir yerden geliyorsun).',
    },
  ],
  practice: ex(
    gap('___ wohnst du?', ['Wo', 'Wer', 'Wann'], 0, 'Nerede oturuyorsun?'),
    gap('___ ist das? – Das ist Herr Kaya.', ['Wer', 'Wo', 'Was'], 0, 'Bu kim? – Bu Bay Kaya.'),
    gap('___ kommt der Bus?', ['Wann', 'Wer', 'Woher'], 0, 'Otobüs ne zaman geliyor?'),
    gap('___ trinkst du? – Tee.', ['Was', 'Wer', 'Wo'], 0, 'Ne içiyorsun? – Çay.'),
    gap('___ gehst du? – In die Schule.', ['Wohin', 'Woher', 'Wer'], 0, 'Nereye gidiyorsun? – Okula.'),
    gap('___ kommen Sie? – Aus der Türkei.', ['Woher', 'Wohin', 'Wo'], 0, 'Nerelisiniz? – Türkiye’den.'),
    gap('___ lernst du Deutsch?', ['Warum', 'Wer', 'Woher'], 0, 'Neden Almanca öğreniyorsun?'),
    match('Soru kelimesini anlamıyla eşleştir.', [
      ['Wer?', 'Kim?'],
      ['Wo?', 'Nerede?'],
      ['Wann?', 'Ne zaman?'],
      ['Warum?', 'Neden?'],
    ]),
    order('Wo wohnst du?', 'Nerede oturuyorsun?'),
    order('Wann arbeitest du?', 'Ne zaman çalışıyorsun?'),
    order('Was trinkt Ayşe?', 'Ayşe ne içiyor?'),
    fix('Wo du wohnst?', ['Wo wohnst du?', 'Du wo wohnst?', 'Wohnst wo du?'], 0, { why: 'Soru kelimesinden sonra **fiil** gelir: `Wo wohnst du?`' }),
    err('Wer wohnst du?', 0, 'Wo', 'Nerede oturuyorsun?', '`wer` = kim. **Nerede** = `wo`.'),
    situation('Bir kadına (resmî) nerede oturduğunu sor.', ['Wo wohnen Sie?', 'Wer wohnen Sie?', 'Wo wohnst du?'], 0),
    typeIn('Soru kelimesini yaz.', ['Wer'], { de: '___ ist das?', tr: 'Bu kim?' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Anna', de: 'Wer ist das?' },
          { who: 'Ayşe', de: 'Das ist mein Bruder Ali.' },
          { who: 'Anna', de: 'Wo wohnt er?' },
          { who: 'Ayşe', de: 'Er wohnt in Bremen.' },
        ],
      },
      [
        { q: 'Ali kim?', opts: ['Ayşe’nin erkek kardeşi', 'Ayşe’nin babası', 'Anna’nın kardeşi'], a: 0 },
        { q: 'Ali nerede oturuyor?', opts: ['Bremen’de', 'Köln’de', 'Türkiye’de'], a: 0 },
      ],
    ),
    meaning('Warum lernst du Deutsch?', ['Neden Almanca öğreniyorsun?', 'Ne zaman Almanca öğreniyorsun?', 'Nerede Almanca öğreniyorsun?'], 0),
  ),
  test: ex(
    gap('___ heißen Sie?', ['Wie', 'Wer', 'Wo'], 0, 'Adınız ne?'),
    gap('___ kommt Mehmet? – Morgen.', ['Wann', 'Wo', 'Wer'], 0, 'Mehmet ne zaman geliyor? – Yarın.'),
    translate('Nereye gidiyorsun?', ['Wohin gehst du?', 'Woher gehst du?', 'Wer gehst du?'], 0),
    compare(['Was machst du?', 'Was du machst?'], 0),
    situation('Doktorun yardımcısına randevunun ne zaman olduğunu sor.', ['Wann ist der Termin?', 'Wo ist der Termin?', 'Wer ist der Termin?'], 0),
    typeIn('Soru kelimesini yaz.', ['Wo'], { de: '___ wohnen Sie?', tr: 'Nerede oturuyorsunuz?' }),
  ),
  summary: [
    '`wer` kim · `was` ne · `wo` nerede · `woher` nereden · `wohin` nereye · `wie` nasıl · `wann` ne zaman · `warum` neden',
    'Sıra: soru kelimesi + **fiil** + kişi: `Wo wohnst du?`',
  ],
});

// ---------------------------------------------------------------------------
const jaNein = lesson({
  id: 'a1-ja-nein',
  title: 'Evet / hayır soruları',
  goal: 'Cevabı “evet” veya “hayır” olan soruları sormayı ve cevaplamayı öğreneceksin.',
  intro: [
    'Türkçede soru sormak için **mı, mi, mu, mü** ekini kullanırız: **Çalışıyor musun?**',
    'Almancada böyle bir ek yok. Bunun yerine çok basit bir şey yapılır: **fiil başa gelir.**',
  ],
  words: [
    adv('vielleicht', 'vielleicht', 'belki', { ok: 'filayht', em: '🤔' }),
    adv('natuerlich', 'natürlich', 'tabii / elbette', { ok: 'natüürlih' }),
    adv('gern', 'gern', 'seve seve / memnuniyetle', { ok: 'gern', em: '😊' }),
    adv('genau', 'genau', 'aynen / tam olarak', { ok: 'genau', em: '🎯' }),
  ],
  reuse: ['ja', 'nein', 'haben', 'sprechen'],
  skills: [{ id: 'ja-nein-fragen', title: 'Evet/hayır soruları (fiil başta)', type: 'grammar' }],
  explain: [
    {
      title: 'Fiil başa gelir',
      text: ['Normal cümlede fiil ikinci sıradadır. Evet/hayır sorusunda fiil **birinci** sıraya gelir:'],
      pairs: [
        { tr: 'Sen çalışıyorsun.', de: 'Du arbeitest.' },
        { tr: 'Çalışıyor musun?', de: '{Arbeitest} du?' },
        { tr: 'Siz Türkiye’densiniz.', de: 'Sie kommen aus der Türkei.' },
        { tr: 'Türkiye’den misiniz?', de: '{Kommen} Sie aus der Türkei?' },
      ],
      tip: 'Formül: **Fiil + kişi + …?** Yazarken sonda **?** işareti olur.',
    },
    {
      title: 'Cevaplar',
      examples: [
        { de: 'Ja, ich arbeite heute.', tr: 'Evet, bugün çalışıyorum.' },
        { de: 'Nein, ich arbeite heute nicht.', tr: 'Hayır, bugün çalışmıyorum.' },
        { de: 'Ja, gern!', tr: 'Evet, memnuniyetle!' },
        { de: 'Vielleicht.', tr: 'Belki.' },
        { de: 'Natürlich!', tr: 'Tabii ki!' },
        { de: 'Genau!', tr: 'Aynen! / Tam olarak!' },
      ],
    },
    {
      title: 'İki çeşit soru',
      table: {
        head: ['Soru', 'Türkçe', 'Cevap'],
        rows: [
          ['Wo wohnst du?', 'Nerede oturuyorsun?', 'bir bilgi: In Köln.'],
          ['Wohnst du in Köln?', 'Köln’de mi oturuyorsun?', 'Ja. / Nein.'],
        ],
        deCols: [0],
      },
      warn: 'Konuşmada bazen “Du arbeitest?” diye soru duyarsın. Ama doğru ve kibar soru: `Arbeitest du?`',
    },
  ],
  practice: ex(
    order('Arbeitest du heute?', 'Bugün çalışıyor musun?'),
    order('Kommen Sie aus der Türkei?', 'Türkiye’den misiniz?'),
    order('Hast du Zeit?', 'Vaktin var mı?'),
    translate('Almanca konuşuyor musun?', ['Sprichst du Deutsch?', 'Du sprichst Deutsch.', 'Sprichst Deutsch du?'], 0),
    translate('Çay içiyor musun?', ['Trinkst du Tee?', 'Du trinkst Tee.', 'Tee du trinkst?'], 0),
    situation('Arkadaşın soruyor: “Kommst du morgen?” Geliyorsun ve çok memnunsun.', ['Ja, gern!', 'Nein, danke.', 'Wo?'], 0),
    situation('Biri soruyor: “Hast du heute Zeit?” Emin değilsin.', ['Vielleicht.', 'Natürlich!', 'Genau!'], 0),
    pick('Hangisi bir evet/hayır sorusu?', ['Wohnst du in Köln?', 'Wo wohnst du?', 'Wer wohnt in Köln?'], 0),
    pick('`Bist du müde?` sorusuna hangi cevap uyar?', ['Ja, ich bin müde.', 'Ich heiße Ayşe.', 'In Köln.'], 0),
    fix('Du hast Zeit?', ['Hast du Zeit?', 'Zeit hast du?', 'Du Zeit hast?'], 0, { q: 'Bu soruyu yazı dilinde doğru yaz. Hangisi doğru?' }),
    gap('___ du Kinder?', ['Hast', 'Hat', 'Habe'], 0, 'Çocukların var mı?'),
    gap('___ Sie Deutsch?', ['Sprechen', 'Spricht', 'Sprichst'], 0, 'Almanca konuşuyor musunuz?'),
    meaning('Wohnen Sie hier?', ['Burada mı oturuyorsunuz?', 'Nerede oturuyorsunuz?', 'Burada oturuyorum.'], 0),
    typeIn('Fiili başa yaz (kommen).', ['Kommst'], { de: '___ du morgen?', tr: 'Yarın geliyor musun?' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Herr Weber', de: 'Sind Sie Frau Kaya?' },
          { who: 'Ayşe', de: 'Nein, ich bin Ayşe Yılmaz.' },
          { who: 'Herr Weber', de: 'Entschuldigung!' },
        ],
      },
      [{ q: 'Herr Weber, Ayşe’yi kim sanıyor?', opts: ['Bayan Kaya', 'Bayan Yılmaz', 'Anna'], a: 0 }],
    ),
    situation('Komşun soruyor: “Trinken Sie Tee?” Tabii ki istiyorsun.', ['Ja, natürlich!', 'Nein, danke.', 'Wann?'], 0),
  ),
  test: ex(
    order('Wohnen Sie in Berlin?', 'Berlin’de mi oturuyorsunuz?'),
    gap('___ ihr zusammen?', ['Lernt', 'Lernen', 'Lernst'], 0, 'Birlikte mi öğreniyorsunuz?'),
    pick('Hangisi doğru soru?', ['Kommt er heute?', 'Er kommt heute?', 'Heute er kommt?'], 0),
    meaning('Ja, gern!', ['Evet, memnuniyetle!', 'Hayır, teşekkürler!', 'Belki.'], 0),
    translate('Hasta mısın?', ['Bist du krank?', 'Du bist krank.', 'Krank du bist?'], 0),
    typeIn('Fiili başa yaz (haben).', ['Haben'], { de: '___ Sie Zeit?', tr: 'Vaktiniz var mı?' }),
  ),
  summary: [
    'Evet/hayır sorusunda **fiil başa** gelir: `Arbeitest du?`',
    'Cevaplar: `Ja, …` · `Nein, …` · `Vielleicht.` · `Natürlich!` · `Ja, gern!` · `Genau!`',
    'W-sorusunda soru kelimesi başta, fiil ikinci sırada: `Wo wohnst du?`',
  ],
});

// ---------------------------------------------------------------------------
const nichtKein = lesson({
  id: 'a1-nicht-kein',
  title: 'nicht ve kein: “değil” ve “yok”',
  goal: 'Almancada olumsuz cümle kurmanın iki yolunu öğreneceksin: `nicht` ve `kein`.',
  intro: [
    'Türkçede iki şekilde olumsuz konuşuruz: **Yorgun değilim.** ve **Arabam yok.**',
    'Almancada da iki kelime var: `nicht` ve `kein`. Hangisinin ne zaman kullanıldığını bu derste öğreneceksin.',
  ],
  words: [
    other('kein', 'kein', 'hiç … yok / bir … değil (der ve das ile)', { ok: 'kayn' }),
    other('keine', 'keine', 'hiç … yok (die ile ve çoğulda)', { ok: 'kayne' }),
    noun('geld', 'das', 'Geld', 'para', { ok: 'gelt', em: '💶', pl: '-' }),
    noun('arbeit', 'die', 'Arbeit', 'iş', { ok: 'arbayt', em: '🏭', pl: '-' }),
  ],
  reuse: ['nicht', 'haben', 'auto', 'zeit'],
  skills: [{ id: 'nicht-kein', title: 'nicht ve kein ile olumsuzluk', type: 'grammar' }],
  explain: [
    {
      title: 'İki çeşit olumsuzluk',
      text: [
        'Türkçede **değil** ve **yok** deriz: **Yorgun değilim.** **Arabam yok.**',
        'Almancada da iki kelime var: `nicht` ve `kein`.',
      ],
    },
    {
      title: '`nicht` = değil',
      text: ['`nicht` bir fiili veya bir sıfatı olumsuz yapar:'],
      examples: [
        { de: 'Ich bin {nicht} müde.', tr: 'Yorgun değilim.' },
        { de: 'Ich arbeite heute {nicht}.', tr: 'Bugün çalışmıyorum.' },
        { de: 'Er kommt {nicht}.', tr: 'O gelmiyor.' },
      ],
      tip: 'Fiil ile kullanınca `nicht` çoğu zaman cümlenin **sonuna** gider: `Ich arbeite heute nicht.`',
    },
    {
      title: '`kein` = hiç … yok',
      text: ['`kein` bir **ismi** olumsuz yapar. `ein` kelimesini düşün: `ein` → `kein`, `eine` → `keine`.'],
      pairs: [
        { tr: 'Bir arabam var.', de: 'Ich habe {ein} Auto.' },
        { tr: 'Arabam yok.', de: 'Ich habe {kein} Auto.' },
        { tr: 'Vaktim yok.', de: 'Ich habe {keine} Zeit.' },
        { tr: 'Param yok.', de: 'Ich habe {kein} Geld.' },
        { tr: 'Çocuğumuz yok.', de: 'Wir haben {keine} Kinder.' },
      ],
      tip: '`kein Problem` = sorun yok / sorun değil. Bunu zaten biliyorsun! Çoğulda da `keine` kullanılır: `keine Kinder`.',
    },
    {
      title: 'Ne zaman hangisi?',
      table: {
        head: ['Neyi olumsuz yapıyoruz?', 'Kelime', 'Örnek'],
        rows: [
          ['fiil veya sıfat', 'nicht', 'Ich bin nicht krank.'],
          ['isim (ein / eine yerine)', 'kein / keine', 'Ich habe keine Zeit.'],
        ],
        deCols: [1, 2],
      },
      warn: 'Sık yapılan hata: “Ich habe nicht Zeit.” Doğrusu: `Ich habe keine Zeit.` İsimden önce `kein` / `keine` kullanılır.',
    },
  ],
  practice: ex(
    gap('Ich bin ___ müde.', ['nicht', 'kein', 'keine'], 0, 'Yorgun değilim.'),
    gap('Ich habe ___ Auto.', ['kein', 'nicht', 'keine'], 0, 'Arabam yok.'),
    gap('Wir haben ___ Zeit.', ['keine', 'kein', 'nicht'], 0, 'Vaktimiz yok.'),
    gap('Er arbeitet heute ___.', ['nicht', 'kein', 'keine'], 0, 'O bugün çalışmıyor.'),
    gap('Sie hat ___ Geld.', ['kein', 'keine', 'nicht'], 0, 'Onun parası yok.'),
    gap('Ich habe ___ Arbeit.', ['keine', 'kein', 'nicht'], 0, 'İşim yok.'),
    translate('Çocuğum yok.', ['Ich habe keine Kinder.', 'Ich habe nicht Kinder.', 'Ich bin keine Kinder.'], 0),
    translate('Hasta değilim.', ['Ich bin nicht krank.', 'Ich bin kein krank.', 'Ich habe nicht krank.'], 0),
    situation('Biri soruyor: “Haben Sie ein Auto?” Arabanız yok.', ['Nein, ich habe kein Auto.', 'Nein, ich habe nicht Auto.', 'Ja, ich habe ein Auto.'], 0),
    situation('Arkadaşın soruyor: “Kommst du heute?” Gelmiyorsun.', ['Nein, ich komme heute nicht.', 'Nein, ich komme heute kein.', 'Ja, gern!'], 0),
    err('Ich habe nicht Zeit.', 2, 'keine', 'Vaktim yok.', 'İsimden önce `kein` / `keine` kullanılır: `keine Zeit`.'),
    err('Ich bin kein müde.', 2, 'nicht', 'Yorgun değilim.', 'Bir sıfatı olumsuz yapmak için `nicht`: `nicht müde`.'),
    order('Ich habe heute keine Zeit.', 'Bugün vaktim yok.'),
    order('Ich arbeite heute nicht.', 'Bugün çalışmıyorum.'),
    meaning('Kein Problem!', ['Sorun değil!', 'Problem var!', 'Anlamıyorum!'], 0),
    typeIn('Boşluğa `nicht` veya `kein` yaz.', ['kein'], { de: 'Ich habe ___ Geld.', tr: 'Param yok.' }),
  ),
  review: ex(
    read({ title: 'Mehmet', text: ['Mehmet wohnt jetzt in Köln.', 'Er hat keine Arbeit und kein Auto.', 'Er lernt jetzt Deutsch. Er ist glücklich.'] }, [
      { q: 'Mehmet’in neyi yok?', opts: ['İşi ve arabası', 'Evi', 'Ailesi'], a: 0 },
      { q: 'Mehmet şimdi ne yapıyor?', opts: ['Almanca öğreniyor', 'Çalışıyor', 'Araba kullanıyor'], a: 0 },
    ]),
    compare(['Ich habe keine Kinder.', 'Ich habe nicht Kinder.'], 0),
  ),
  test: ex(
    gap('Das ist ___ Problem.', ['kein', 'nicht', 'keine'], 0, 'Bu bir sorun değil.'),
    gap('Wir kommen morgen ___.', ['nicht', 'kein', 'keine'], 0, 'Yarın gelmiyoruz.'),
    translate('Paramız yok.', ['Wir haben kein Geld.', 'Wir haben nicht Geld.', 'Wir sind kein Geld.'], 0),
    pick('Hangisi doğru?', ['Er ist nicht alt.', 'Er ist kein alt.'], 0),
    typeIn('Boşluğa `nicht` veya `kein` yaz.', ['nicht'], { de: 'Sie ist ___ krank.', tr: 'O hasta değil.' }),
  ),
  summary: [
    '`nicht` = değil (fiil, sıfat): `Ich bin nicht müde.` `Ich arbeite heute nicht.`',
    '`kein` / `keine` = … yok (isim): `Ich habe kein Auto.` `Ich habe keine Zeit.`',
    '`ein` → `kein`, `eine` → `keine`, çoğul → `keine`',
  ],
});

export const A1_CH3: ChapterDef = {
  id: 'a1-3',
  title: 'Sorular ve olumsuzluk',
  description: 'Soru sormak ve “hayır / değil / yok” demek.',
  topics: [
    { id: 'a1-3-1', title: 'Sorular', lessons: [wFragen, jaNein] },
    { id: 'a1-3-2', title: 'Olumsuzluk', lessons: [nichtKein] },
  ],
};
