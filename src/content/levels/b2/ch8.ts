// B2 – Bölüm 8: Tartışma ve özet (argumentieren, schriftlich diskutieren, zusammenfassen)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const argument = lesson({
  id: 'b2-argument',
  title: 'Argüman kurmak',
  goal: 'Bir görüşü gerekçeleri ve örnekleriyle yazmayı öğreneceksin: `Dafür spricht, dass …` = Bunun lehine olan şey: …',
  intro: [
    'B1’de fikrini söylemeyi ve avantajlarla dezavantajları saymayı öğrendin.',
    'B2’de bir görüşü **düzenli** yazacaksın: görüş – gerekçe – örnek – karşı görüş – sonuç.',
  ],
  words: [
    noun('argument', 'das', 'Argument', 'argüman, gerekçe', { pl: 'Argumente', ok: 'argument' }),
    phrase('ich-bin-der-meinung', 'Ich bin der Meinung, dass …', 'Ben … düşüncesindeyim, bence …', { ok: 'ih bin deer maynung das' }),
    phrase('dafuer-spricht', 'Dafür spricht, dass …', 'Bunun lehine olan şey: …', { ok: 'daafüür şpriht das' }),
    phrase('dagegen-spricht', 'Dagegen spricht, dass …', 'Bunun aleyhine olan şey: …', { ok: 'daageegın şpriht das' }),
    phrase('zum-schluss', 'zum Schluss', 'son olarak', { ok: 'tsum şlus' }),
    verb('ueberzeugen', 'überzeugen', 'ikna etmek', { ok: 'üübırtsoygın', forms: ['überzeugt', 'überzeugend'] }),
  ],
  known: ['Chancen', 'lohnt', 'Idee', 'Tablets', 'nützlich', 'kaum', 'wichtiger', 'Jede', 'dort'],
  reuse: ['meinung', 'vorteil', 'nachteil', 'zum-beispiel', 'zwar-aber', 'einerseits-andererseits'],
  skills: [{ id: 'argumentieren', title: 'Argüman kurmak: görüş, gerekçe, karşı görüş', type: 'communication' }],
  explain: [
    {
      title: 'Bir yazının yapısı',
      table: {
        head: ['adım', 'kalıp'],
        rows: [
          ['1. görüş', 'Ich bin der Meinung, dass …'],
          ['2. gerekçe', 'Dafür spricht, dass …'],
          ['3. örnek', 'Zum Beispiel …'],
          ['4. karşı görüş', 'Dagegen spricht, dass …'],
          ['5. sonuç', 'Zum Schluss …'],
        ],
        deCols: [1],
      },
      tip: 'Her adım bir ya da iki cümle. Böylece okuyan seni kolayca takip eder.',
    },
    {
      title: 'Görüş ve gerekçe',
      examples: [
        { de: 'Ich bin der Meinung, dass Kinder früh Sprachen lernen sollten.', tr: 'Bence çocuklar erken yaşta dil öğrenmeli.' },
        { de: 'Dafür spricht, dass Kinder sehr schnell lernen.', tr: 'Bunun lehine olan şey: Çocuklar çok hızlı öğrenir.' },
        { de: 'Ein wichtiges Argument ist: Wer zwei Sprachen spricht, hat mehr Chancen.', tr: 'Önemli bir argüman şu: İki dil konuşan kişinin daha çok şansı olur.' },
      ],
      tip: '`Dafür spricht, dass …` → `dass` ile fiil sonda: `dass Kinder sehr schnell lernen`.',
    },
    {
      title: 'Karşı görüş',
      examples: [
        { de: 'Dagegen spricht, dass Kinder auch Zeit zum Spielen brauchen.', tr: 'Bunun aleyhine olan şey: Çocukların oynamak için de zamana ihtiyacı var.' },
        { de: 'Zwar ist das teuer, aber es lohnt sich.', tr: 'Gerçi bu pahalı ama buna değer.' },
      ],
      tip: 'İyi bir yazı karşı görüşü de gösterir. B1+’daki `zwar …, aber …` burada çok işe yarar.',
    },
    {
      title: 'Sonuç ve ikna',
      examples: [
        { de: 'Zum Schluss möchte ich sagen: Die Vorteile sind größer als die Nachteile.', tr: 'Son olarak şunu söylemek istiyorum: Avantajlar dezavantajlardan daha büyük.' },
        { de: 'Dieses Argument überzeugt mich.', tr: 'Bu argüman beni ikna ediyor.' },
        { de: 'Das Argument ist nicht überzeugend.', tr: 'Bu argüman ikna edici değil.' },
      ],
      tip: '`überzeugen` = ikna etmek · `überzeugend` = ikna edici.',
    },
  ],
  practice: ex(
    gap('Ich bin der ___, dass Kinder früh Sprachen lernen sollten.', ['Meinung', 'Argument', 'Schluss'], 0, 'Bence çocuklar erken yaşta dil öğrenmeli.'),
    gap('___ spricht, dass Kinder sehr schnell lernen.', ['Dafür', 'Darum', 'Damit'], 0, 'Bunun lehine olan şey: Çocuklar çok hızlı öğrenir.'),
    gap('Dagegen spricht, dass Kinder auch Zeit zum Spielen ___.', ['brauchen', 'braucht', 'gebraucht'], 0, 'Bunun aleyhine olan şey: Çocukların oynamak için de zamana ihtiyacı var.'),
    gap('Zum ___ möchte ich sagen: Die Vorteile sind größer.', ['Schluss', 'Argument', 'Meinung'], 0, 'Son olarak şunu söylemek istiyorum: Avantajlar daha büyük.'),
    gap('Dieses Argument ___ mich.', ['überzeugt', 'überzeugen', 'überzeugend'], 0, 'Bu argüman beni ikna ediyor.'),
    meaning('Dafür spricht, dass Kinder sehr schnell lernen.', ['Bunun lehine olan şey: Çocuklar çok hızlı öğrenir.', 'Çocuklar öğrenmeyi sevmez.', 'Bunun aleyhine olan şey: Çocuklar yavaş öğrenir.'], 0),
    meaning('Zwar ist das teuer, aber es lohnt sich.', ['Gerçi bu pahalı ama buna değer.', 'Bu ucuz ama değmez.', 'Bu pahalı, bu yüzden almıyorum.'], 0),
    meaning('Das Argument ist nicht überzeugend.', ['Bu argüman ikna edici değil.', 'Bu argüman çok iyi.', 'Hiç argüman yok.'], 0),
    pick('Bir yazının doğru sırası hangisi?', ['görüş – gerekçe – örnek – karşı görüş – sonuç', 'sonuç – örnek – görüş', 'sadece görüş'], 0, { lang: 'tr' }),
    pick('Karşı görüşü göstermek için hangi kalıp?', ['Dagegen spricht, dass …', 'Dafür spricht, dass …', 'Zum Beispiel …'], 0),
    situation('Bir forumda “Okullarda tablet olmalı mı?” sorusuna cevap yazıyorsun. Görüşünü söyleyerek başlıyorsun.', ['Ich bin der Meinung, dass Tablets in der Schule nützlich sind.', 'Zum Schluss sind Tablets.', 'Dagegen spricht Tablets.'], 0),
    compare(['Dafür spricht, dass es billig ist.', 'Dafür spricht, dass es ist billig.'], 0, { why: '`dass` ile fiil sonda: `dass es billig ist`.' }),
    translate('ikna etmek', ['überzeugen', 'unterstützen', 'vergleichen'], 0),
    match('Eşleştir.', [
      ['das Argument', 'argüman'],
      ['Dafür spricht, dass …', 'Bunun lehine …'],
      ['Dagegen spricht, dass …', 'Bunun aleyhine …'],
      ['zum Schluss', 'son olarak'],
    ]),
    order('Dafür spricht, dass Kinder schnell lernen.', 'Bunun lehine olan şey: Çocuklar hızlı öğrenir.'),
    err('Dagegen spricht, dass das sehr teuer sind.', 6, 'ist', 'Bunun aleyhine olan şey: Bu çok pahalı.', '`das` tekil → `ist`.'),
    read({ title: 'Forum yazısı: Kırsalda mı, şehirde mi?', text: [
      'Ich bin der Meinung, dass das Leben auf dem Land schöner ist.',
      'Dafür spricht, dass es dort ruhiger ist und die Mieten billiger sind.',
      'Zum Beispiel bezahlen wir für unsere Wohnung nur 600 Euro.',
      'Dagegen spricht, dass man ohne Auto kaum zum Arzt oder zum Supermarkt kommt.',
      'Zwar ist das ein Problem, aber für uns ist die Ruhe wichtiger.',
      'Zum Schluss möchte ich sagen: Jede Familie muss selbst entscheiden.',
    ] }, [
      { q: 'Yazarın görüşü ne?', opts: ['Kırsalda yaşamak daha güzel', 'Şehirde yaşamak daha güzel', 'İkisi de kötü'], a: 0 },
      { q: 'Hangi gerekçeyi veriyor?', opts: ['Orası daha sakin ve kiralar daha ucuz', 'Daha çok dükkân var', 'Daha çok iş var'], a: 0 },
      { q: 'Karşı görüş ne?', opts: ['Arabasız doktora gitmek zor', 'Kiralar çok pahalı', 'Çok gürültülü'], a: 0 },
      { q: 'Sonuç ne?', opts: ['Her aile kendisi karar vermeli', 'Herkes kırsala taşınmalı', 'Herkes şehirde kalmalı'], a: 0 },
    ]),
    typeIn('Eksik kelimeyi yaz.', ['Dagegen', 'dagegen'], { de: '___ spricht, dass es sehr teuer ist.', tr: 'Bunun aleyhine olan şey: Çok pahalı olması.' }),
  ),
  review: ex(
    tf('Dieses Argument überzeugt mich.', true, { tr: 'Bu argüman beni ikna ediyor.' }),
    gap('___ spricht, dass es billig ist.', ['Dafür', 'Zum Schluss', 'Argument'], 0, 'Bunun lehine olan şey: Ucuz olması.'),
  ),
  test: ex(
    gap('Ich bin der Meinung, ___ das eine gute Idee ist.', ['dass', 'ob', 'wenn'], 0, 'Bence bu iyi bir fikir.'),
    meaning('Zum Schluss möchte ich sagen: Die Vorteile sind größer als die Nachteile.', ['Son olarak şunu söylemek istiyorum: Avantajlar dezavantajlardan daha büyük.', 'Önce dezavantajları söylemek istiyorum.', 'Avantaj ve dezavantaj yok.'], 0),
    translate('argüman', ['das Argument', 'die Aussage', 'der Kommentar'], 0),
    pick('İyi bir yazıda karşı görüş …', ['de gösterilir', 'asla yazılmaz', 'tek başına yazılır'], 0, { lang: 'tr' }),
    compare(['Das Argument ist überzeugend.', 'Das Argument ist überzeugen.'], 0),
    typeIn('Kelimeyi yaz: “argüman”', ['Argument'], { de: 'Das ist ein gutes ___.', tr: 'Bu iyi bir argüman.' }),
  ),
  summary: [
    'Yazının yapısı: görüş (`Ich bin der Meinung, dass …`) – gerekçe (`Dafür spricht, dass …`) – örnek (`Zum Beispiel …`)',
    'Karşı görüş: `Dagegen spricht, dass …` · `Zwar …, aber …` · Sonuç: `Zum Schluss …`',
    '`das Argument` = argüman · `überzeugen` = ikna etmek · `überzeugend` = ikna edici',
  ],
});

// ---------------------------------------------------------------------------
const diskussion = lesson({
  id: 'b2-diskussion',
  title: 'Yazılı tartışma',
  goal: 'Başkalarının görüşlerine kibarca katılmayı ve itiraz etmeyi öğreneceksin: `Da stimme ich Ihnen zu.` · `Da bin ich anderer Meinung.`',
  intro: [
    'İnternette forumlarda, e-postalarda ya da toplantı notlarında insanlar yazılı olarak tartışır.',
    'Bu derste bir görüşe katılmayı, kibarca itiraz etmeyi ve bir şey eklemeyi öğreneceksin.',
  ],
  words: [
    verb('zustimmen', 'zustimmen', 'katılmak, onaylamak', { ok: 'tsuuştimın', forms: ['stimme zu', 'stimmt zu', 'zugestimmt'] }),
    phrase('anderer-meinung', 'anderer Meinung sein', 'farklı düşünmek', { ok: 'andırır maynung zayn' }),
    verb('widersprechen', 'widersprechen', 'itiraz etmek, karşı çıkmak', { ok: 'viidırşprehın', forms: ['widerspreche', 'widerspricht', 'widersprochen'] }),
    verb('ergaenzen', 'ergänzen', 'eklemek, tamamlamak', { ok: 'ergentsın', forms: ['ergänze', 'ergänzt'] }),
    noun('punkt', 'der', 'Punkt', 'nokta, konu', { pl: 'Punkte', ok: 'punkt' }),
    phrase('was-meinen-sie', 'Was meinen Sie dazu?', 'Siz bu konuda ne düşünüyorsunuz?', { ok: 'vas maynın zii daatsuu' }),
  ],
  known: ['völlig', 'Unsinn', 'Ahnung', 'anderen', 'öffnen', 'freien', 'Beiträge'],
  reuse: ['ich-sehe-das-anders', 'da-hast-du-recht', 'beitrag', 'meinung'],
  skills: [{ id: 'diskutieren', title: 'Yazılı tartışma: katılmak, itiraz etmek, eklemek', type: 'communication' }],
  explain: [
    {
      title: 'Katılmak',
      examples: [
        { de: 'Da stimme ich Ihnen zu.', tr: 'Bu konuda size katılıyorum.' },
        { de: 'Das sehe ich genauso.', tr: 'Ben de aynen öyle düşünüyorum.' },
        { de: 'Da haben Sie völlig recht.', tr: 'Bu konuda tamamen haklısınız.' },
      ],
      tip: '`zustimmen` + Dativ: `Ich stimme Ihnen zu.` = Size katılıyorum. `zustimmen` ayrılan bir fiildir.',
    },
    {
      title: 'Kibarca itiraz etmek',
      examples: [
        { de: 'Da bin ich anderer Meinung.', tr: 'Bu konuda farklı düşünüyorum.' },
        { de: 'Da muss ich Ihnen widersprechen.', tr: 'Bu konuda size itiraz etmek zorundayım.' },
        { de: 'Das ist ein guter Punkt, aber …', tr: 'Bu iyi bir nokta, ama …' },
      ],
      tip: 'İtiraz etmeden önce karşındakinin iyi bir noktasını söylemek kibardır: `Das ist ein guter Punkt, aber …`',
    },
    {
      title: 'Eklemek ve sormak',
      examples: [
        { de: 'Ich möchte noch etwas ergänzen.', tr: 'Bir şey daha eklemek istiyorum.' },
        { de: 'Was meinen Sie dazu?', tr: 'Siz bu konuda ne düşünüyorsunuz?' },
        { de: 'Danke für Ihren Beitrag!', tr: 'Yazınız için teşekkürler!' },
      ],
      tip: '`der Beitrag` B1’de “prim” demekti. Forumda başka bir anlamı var: yazı, katkı.',
    },
    {
      title: 'Kibar kalmak',
      pairs: [
        { tr: 'kaba', de: 'Das ist {Unsinn}!' },
        { tr: 'kibar', de: 'Das sehe ich {anders}.' },
      ],
      tip: 'Yazılı tartışmada sakin ve kibar kal. Kişiyi değil, **fikri** eleştir.',
    },
  ],
  practice: ex(
    gap('Da ___ ich Ihnen zu.', ['stimme', 'stimmt', 'stimmen'], 0, 'Bu konuda size katılıyorum.'),
    gap('Da bin ich ___ Meinung.', ['anderer', 'andere', 'anders'], 0, 'Bu konuda farklı düşünüyorum.'),
    gap('Da muss ich Ihnen ___.', ['widersprechen', 'zustimmen', 'ergänzen'], 0, 'Bu konuda size itiraz etmek zorundayım.'),
    gap('Ich möchte noch etwas ___.', ['ergänzen', 'widersprechen', 'zustimmen'], 0, 'Bir şey daha eklemek istiyorum.'),
    gap('Das ist ein guter ___, aber ich sehe das anders.', ['Punkt', 'Beitrag', 'Meinung'], 0, 'Bu iyi bir nokta, ama ben farklı düşünüyorum.'),
    meaning('Das sehe ich genauso.', ['Ben de aynen öyle düşünüyorum.', 'Ben tamamen farklı düşünüyorum.', 'Bunu göremiyorum.'], 0),
    meaning('Was meinen Sie dazu?', ['Siz bu konuda ne düşünüyorsunuz?', 'Bu ne demek?', 'Ne zaman geliyorsunuz?'], 0),
    meaning('Danke für Ihren Beitrag!', ['Yazınız için teşekkürler!', 'Yazınızı okumadım.', 'Lütfen yazmayın.'], 0),
    pick('Hangisi **kibar** bir itirazdır?', ['Das sehe ich anders.', 'Das ist Unsinn!', 'Sie haben keine Ahnung!'], 0),
    pick('`zustimmen` ne demek?', ['katılmak, onaylamak', 'itiraz etmek', 'eklemek'], 0, { lang: 'tr' }),
    situation('Forumda birinin fikrine katılıyorsun ama bir şey eklemek istiyorsun.', ['Ich stimme Ihnen zu und möchte noch etwas ergänzen.', 'Ich widerspreche Ihnen und das ist Unsinn.', 'Ich ergänze Ihnen zu.'], 0),
    compare(['Ich stimme Ihnen zu.', 'Ich stimme Sie zu.'], 0, { why: '`zustimmen` + Dativ: `Ihnen`.' }),
    translate('itiraz etmek', ['widersprechen', 'zustimmen', 'überzeugen'], 0),
    match('Eşleştir.', [
      ['zustimmen', 'katılmak'],
      ['widersprechen', 'itiraz etmek'],
      ['ergänzen', 'eklemek'],
      ['der Punkt', 'nokta, konu'],
    ]),
    order('Da bin ich anderer Meinung.', 'Bu konuda farklı düşünüyorum.'),
    err('Ich stimme dich zu.', 2, 'dir', 'Sana katılıyorum.', '`zustimmen` + Dativ: `dir`.'),
    read({ title: 'Forumda bir tartışma', dialog: [
      { who: 'Lena', de: 'Ich finde, Supermärkte sollten auch am Sonntag öffnen.' },
      { who: 'Murat', de: 'Da bin ich anderer Meinung. Der Sonntag ist für die Familie.' },
      { who: 'Sabine', de: 'Das ist ein guter Punkt. Aber viele Menschen arbeiten unter der Woche lange.' },
      { who: 'Murat', de: 'Da stimme ich Ihnen zu. Trotzdem möchte ich ergänzen: Auch die Verkäufer brauchen einen freien Tag.' },
      { who: 'Lena', de: 'Danke für Ihre Beiträge! Was meinen die anderen dazu?' },
    ] }, [
      { q: 'Lena ne istiyor?', opts: ['Süpermarketlerin pazar günü de açık olmasını', 'Süpermarketlerin daha erken kapanmasını', 'Daha çok satıcı'], a: 0 },
      { q: 'Murat neden karşı?', opts: ['Pazar günü aile içindir', 'Süpermarketler pahalı', 'Pazar günü çalışmak istiyor'], a: 0 },
      { q: 'Murat neyi ekliyor?', opts: ['Satıcıların da bir boş güne ihtiyacı var', 'Pazar günü alışveriş daha ucuz', 'Lena haklı'], a: 0 },
    ]),
    typeIn('Fiili yaz: “eklemek”', ['ergänzen'], { de: 'Ich möchte noch etwas ___.', tr: 'Bir şey daha eklemek istiyorum.' }),
  ),
  review: ex(
    tf('Da stimme ich Ihnen zu.', true, { tr: 'Bu konuda size katılıyorum.' }),
    gap('Das sehe ich ___.', ['genauso', 'Punkt', 'zustimmen'], 0, 'Ben de aynen öyle düşünüyorum.'),
  ),
  test: ex(
    gap('Das ist ein guter Punkt, ___ ich sehe das anders.', ['aber', 'denn', 'oder'], 0, 'Bu iyi bir nokta ama ben farklı düşünüyorum.'),
    meaning('Da muss ich Ihnen widersprechen.', ['Bu konuda size itiraz etmek zorundayım.', 'Bu konuda size katılıyorum.', 'Size bir şey eklemek istiyorum.'], 0),
    translate('katılmak, onaylamak', ['zustimmen', 'widersprechen', 'ergänzen'], 0),
    pick('Yazılı tartışmada neyi eleştirmelisin?', ['Fikri', 'Kişiyi', 'Yazım hatalarını'], 0, { lang: 'tr' }),
    compare(['Ich widerspreche Ihnen.', 'Ich widerspreche Sie.'], 0, { why: '`widersprechen` + Dativ: `Ihnen`.' }),
    typeIn('Eksik kelimeyi yaz.', ['anderer'], { de: 'Da bin ich ___ Meinung.', tr: 'Bu konuda farklı düşünüyorum.' }),
  ),
  summary: [
    'Katılmak: `Da stimme ich Ihnen zu.` · `Das sehe ich genauso.` · `Da haben Sie völlig recht.`',
    'İtiraz: `Da bin ich anderer Meinung.` · `Das ist ein guter Punkt, aber …` · `Da muss ich Ihnen widersprechen.`',
    'Eklemek ve sormak: `Ich möchte noch etwas ergänzen.` · `Was meinen Sie dazu?` · Kişiyi değil, fikri eleştir',
  ],
});

// ---------------------------------------------------------------------------
const zusammenfassung = lesson({
  id: 'b2-zusammenfassung',
  title: 'Özet yazmak',
  goal: 'Bir metni kısaca özetlemeyi öğreneceksin: `Der Text handelt von …` = Metin … hakkında.',
  intro: [
    'B1+’da bir metnin ana fikrini bulmayı öğrendin (`Es geht um …`).',
    'Şimdi bir adım ileri: Ana fikri ve en önemli bilgileri **kendi cümlelerinle, kısaca** yazacaksın.',
  ],
  words: [
    noun('zusammenfassung', 'die', 'Zusammenfassung', 'özet', { pl: 'Zusammenfassungen', ok: 'tsuzamınfasung' }),
    phrase('handelt-von', 'Der Text handelt von …', 'Metin … hakkında', { ok: 'deer tekst handılt fon' }),
    noun('autor', 'der', 'Autor', 'yazar', { pl: 'Autoren', ok: 'autoor' }),
    verb('erwaehnen', 'erwähnen', 'bahsetmek, değinmek', { ok: 'erveenın', forms: ['erwähnt'] }),
    adj('wesentlich', 'wesentlich', 'temel, en önemli', { ok: 'veezıntlih' }),
    adv('zusammenfassend', 'zusammenfassend', 'özetle', { ok: 'tsuzamınfasınt' }),
  ],
  known: ['Städten', 'beschreibt', 'Autorin', 'ersten', 'nennt', 'wesentliche', 'wenige', 'einsam', 'Treffpunkte', 'Senioren', 'Karten', 'handeln', 'meint', 'ältere'],
  reuse: ['zusammenfassen', 'es-geht-um', 'absatz', 'thema', 'artikel-zeitung'],
  skills: [{ id: 'zusammenfassung-schreiben', title: 'Özet yazmak', type: 'reading' }],
  explain: [
    {
      title: 'Özet nedir?',
      text: ['Özet **kısadır**: Metnin sadece en önemli bilgilerini içerir. Kendi fikrin özete girmez.'],
      tip: 'İyi bir özet çoğu zaman metnin dörtte biri kadardır. Örnekler ve küçük detaylar çıkarılır.',
    },
    {
      title: 'Başlangıç',
      examples: [
        { de: 'Der Text handelt von älteren Menschen in Deutschland.', tr: 'Metin Almanya’daki yaşlı insanlar hakkında.' },
        { de: 'In dem Artikel geht es um Mieten in großen Städten.', tr: 'Makale büyük şehirlerdeki kiralar hakkında.' },
        { de: 'Der Autor erwähnt drei Probleme.', tr: 'Yazar üç sorundan bahsediyor.' },
      ],
      tip: '`handeln von` + Dativ: `von älteren Menschen`. B1+’dan: `Es geht um …` aynı anlamdadır.',
    },
    {
      title: 'Paragraf paragraf',
      examples: [
        { de: 'Im ersten Absatz beschreibt die Autorin das Problem.', tr: 'Birinci paragrafta yazar sorunu anlatıyor.' },
        { de: 'Im zweiten Absatz nennt sie Lösungen.', tr: 'İkinci paragrafta çözümleri sıralıyor.' },
      ],
      tip: 'Her paragraf için bir cümle yaz. Sonra bu cümleleri birleştir.',
    },
    {
      title: 'Yazarın fikrini aktarmak',
      examples: [
        { de: 'Die Autorin meint, dass die Mieten zu hoch sind.', tr: 'Yazar kiraların çok yüksek olduğunu düşünüyor.' },
        { de: 'Das wesentliche Problem ist: Es gibt zu wenige Wohnungen.', tr: 'Temel sorun şu: Çok az daire var.' },
      ],
      tip: 'Özette yazarın fikrini **aktarırsın**: `Der Autor meint, dass …` – bu senin fikrin değildir.',
    },
    {
      title: 'Son cümle',
      examples: [{ de: 'Zusammenfassend kann man sagen: Wohnen wird immer teurer.', tr: 'Özetle şöyle denebilir: Konut giderek pahalanıyor.' }],
      tip: '`Zusammenfassend …` ile başlayan cümle çoğu zaman özetin son cümlesidir.',
    },
  ],
  practice: ex(
    gap('Der Text ___ von älteren Menschen.', ['handelt', 'geht', 'erwähnt'], 0, 'Metin yaşlı insanlar hakkında.'),
    gap('In dem Artikel ___ es um Mieten.', ['geht', 'handelt', 'gibt'], 0, 'Makale kiralar hakkında.'),
    gap('Der Autor ___ drei Probleme.', ['erwähnt', 'handelt', 'geht'], 0, 'Yazar üç sorundan bahsediyor.'),
    gap('Im ersten ___ beschreibt die Autorin das Problem.', ['Absatz', 'Autor', 'Thema'], 0, 'Birinci paragrafta yazar sorunu anlatıyor.'),
    gap('___ kann man sagen: Wohnen wird immer teurer.', ['Zusammenfassend', 'Wesentlich', 'Erwähnt'], 0, 'Özetle şöyle denebilir: Konut giderek pahalanıyor.'),
    meaning('Der Text handelt von älteren Menschen in Deutschland.', ['Metin Almanya’daki yaşlı insanlar hakkında.', 'Metni Almanya’daki yaşlı insanlar yazdı.', 'Metin gençler hakkında.'], 0),
    meaning('Das wesentliche Problem ist: Es gibt zu wenige Wohnungen.', ['Temel sorun şu: Çok az daire var.', 'Hiç sorun yok.', 'Çok fazla daire var.'], 0),
    meaning('Die Autorin meint, dass die Mieten zu hoch sind.', ['Yazar kiraların çok yüksek olduğunu düşünüyor.', 'Yazar kirasını ödüyor.', 'Yazar kiraların düşük olduğunu düşünüyor.'], 0),
    pick('Özete ne **girmez**?', ['Kendi fikrin', 'Ana fikir', 'En önemli bilgiler'], 0, { lang: 'tr' }),
    pick('Bir özet nasıl olmalı?', ['Kısa ve kendi cümlelerinle', 'Metinden daha uzun', 'Metnin aynısı'], 0, { lang: 'tr' }),
    situation('Bir arkadaşına okuduğun makaleyi özetliyorsun. Makalenin konusunu söyleyerek başlıyorsun.', ['Der Artikel handelt von Mieten in großen Städten.', 'Der Artikel erwähnt mich.', 'Zusammenfassend ist der Artikel.'], 0),
    compare(['Der Text handelt von der Gesundheit.', 'Der Text handelt über der Gesundheit.'], 0, { why: '`handeln von` + Dativ.' }),
    translate('özet', ['die Zusammenfassung', 'der Absatz', 'der Autor'], 0),
    match('Eşleştir.', [
      ['die Zusammenfassung', 'özet'],
      ['erwähnen', 'bahsetmek'],
      ['zusammenfassend', 'özetle'],
      ['wesentlich', 'temel'],
    ]),
    order('Der Text handelt von älteren Menschen.', 'Metin yaşlı insanlar hakkında.'),
    err('Der Text handelt über älteren Menschen.', 3, 'von', 'Metin yaşlı insanlar hakkında.', '`handeln von` + Dativ.'),
    read({ title: 'Bir makale ve özeti', text: [
      'Artikel: Immer mehr ältere Menschen leben allein. Viele haben keine Familie in der Nähe. Oft fühlen sie sich einsam. Deshalb gibt es in vielen Städten Treffpunkte für Senioren. Dort trinken sie zusammen Kaffee, spielen Karten oder machen Ausflüge.',
      'Zusammenfassung: Der Artikel handelt von älteren Menschen, die allein leben und oft einsam sind. Der Autor erwähnt Treffpunkte in den Städten, wo sie andere Menschen treffen können.',
    ] }, [
      { q: 'Makale ne hakkında?', opts: ['Yalnız yaşayan yaşlı insanlar', 'Gençlerin tatili', 'Pahalı kiralar'], a: 0 },
      { q: 'Hangi bilgi özette **yok**?', opts: ['Kart oynadıkları', 'Yaşlıların yalnız olduğu', 'Buluşma yerleri olduğu'], a: 0 },
      { q: 'Özet neden kısa?', opts: ['Sadece en önemli bilgileri içeriyor', 'Yazar acele etti', 'Makale hiç önemli değil'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “özetle”', ['Zusammenfassend', 'zusammenfassend'], { de: '___ kann man sagen: Das Problem ist groß.', tr: 'Özetle şöyle denebilir: Sorun büyük.' }),
  ),
  review: ex(
    tf('Der Text handelt von älteren Menschen.', true, { tr: 'Metin yaşlı insanlar hakkında.' }),
    gap('Im zweiten ___ nennt sie Lösungen.', ['Absatz', 'Autor', 'Thema'], 0, 'İkinci paragrafta çözümleri sıralıyor.'),
  ),
  test: ex(
    gap('Die Autorin ___ zwei Lösungen.', ['erwähnt', 'handelt', 'geht'], 0, 'Yazar iki çözümden bahsediyor.'),
    meaning('Zusammenfassend kann man sagen: Wohnen wird immer teurer.', ['Özetle şöyle denebilir: Konut giderek pahalanıyor.', 'Konut giderek ucuzluyor.', 'Özet yazılamaz.'], 0),
    translate('yazar', ['der Autor', 'der Absatz', 'der Artikel'], 0),
    pick('Uzun bir metni özetlemenin iyi bir yolu:', ['Her paragraf için bir cümle yazmak', 'Bütün örnekleri yazmak', 'Sadece başlığı yazmak'], 0, { lang: 'tr' }),
    compare(['Der Autor erwähnt drei Probleme.', 'Der Autor erwähnen drei Probleme.'], 0),
    typeIn('Kelimeyi yaz: “özet”', ['Zusammenfassung'], { de: 'Bitte schreiben Sie eine kurze ___.', tr: 'Lütfen kısa bir özet yazın.' }),
  ),
  summary: [
    '`die Zusammenfassung` = özet: kısa, en önemli bilgiler, kendi fikrin yok · Başlangıç: `Der Text handelt von …`',
    '`Im ersten Absatz …` · `Der Autor erwähnt …` · `Die Autorin meint, dass …`',
    'Son cümle: `Zusammenfassend kann man sagen: …` · `wesentlich` = temel, en önemli',
  ],
});

export const B2_CH8: ChapterDef = {
  id: 'b2-8',
  title: 'Tartışma ve özet',
  description: 'Yazılı olarak görüş savunmak, tartışmak ve özetlemek.',
  topics: [{ id: 'b2-8-1', title: 'Yazılı tartışma', lessons: [argument, diskussion, zusammenfassung] }],
};
