// B1 – Bölüm 5: Sıfatlar ve karşılaştırma (Adjektivdeklination nach der/ein, Komparativ, Superlativ, als / so … wie)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, tf, translate, typeIn } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const adjektiv = lesson({
  id: 'b1-adjektiv',
  title: 'Sıfat çekimi: der neue Tisch',
  goal: 'İsimden önce gelen sıfatların sonunu öğreneceksin: `der neue Tisch`, `den neuen Tisch`, `mit dem neuen Auto`.',
  intro: [
    '“Yeni masa”, “eski lamba” – Türkçede sıfat hiç değişmez.',
    'Almancada sıfat bir isimden **önce** gelince sonuna bir ek alır: `neu` → `der neue Tisch`. `der`, `die`, `das` ile sadece iki ek var: **-e** ve **-en**.',
  ],
  words: [
    adj('bequem', 'bequem', 'rahat', { ok: 'bekveem', forms: ['bequeme', 'bequemen'] }),
    adj('modern', 'modern', 'modern', { ok: 'modern', forms: ['moderne', 'modernen'] }),
    adj('praktisch', 'praktisch', 'kullanışlı, pratik', { ok: 'praktiş', forms: ['praktische', 'praktischen'] }),
    adj('dunkel', 'dunkel', 'karanlık; koyu', { ok: 'dunkıl', forms: ['dunkle', 'dunklen'] }),
    adj('sauber', 'sauber', 'temiz', { ok: 'zaubır', forms: ['saubere', 'sauberen'] }),
    adj('schmutzig', 'schmutzig', 'kirli', { ok: 'şmutsih', forms: ['schmutzige', 'schmutzigen'] }),
  ],
  known: [
    'neue', 'neuen', 'alte', 'alten', 'große', 'großen', 'kleine', 'kleinen', 'rote', 'roten', 'blaue', 'blauen', 'graue', 'grauen',
    'schwarze', 'schwarzen', 'teure', 'teuren', 'billige', 'billigen', 'schöne', 'schönen', 'jungen',
  ],
  reuse: ['neu', 'alt', 'gross', 'klein', 'tisch', 'lampe'],
  skills: [{ id: 'adjektiv-der', title: 'Sıfat çekimi: der/die/das + sıfat', type: 'grammar' }],
  explain: [
    {
      title: 'Sıfat isimden önce gelince',
      text: ['Sıfat cümlenin sonunda ise **değişmez**: `Der Tisch ist neu.` Ama isimden **önce** gelince sonuna ek alır: `der neue Tisch`.'],
      pairs: [
        { tr: 'Masa yeni.', de: 'Der Tisch ist {neu}.' },
        { tr: 'yeni masa', de: 'der {neue} Tisch' },
      ],
    },
    {
      title: 'Kural 1: kim? / ne? → -e',
      text: ['`der`, `die`, `das` ile **kim? / ne?** (Nominativ) sorusunda sıfat **-e** alır:'],
      table: {
        head: ['', 'kim? / ne?'],
        rows: [
          ['eril', 'der neue Tisch'],
          ['dişil', 'die neue Lampe'],
          ['nötr', 'das neue Auto'],
        ],
        deCols: [1],
      },
      tip: 'Dişil ve nötrde kimi? / neyi? sorusunda da aynı kalır: `Ich kaufe die neue Lampe.` · `Ich nehme das neue Auto.`',
    },
    {
      title: 'Kural 2: diğer yerlerde -en',
      text: ['Çoğulda, Dativ’de (kime? nerede?) ve eril Akkusativ’de (`den`) sıfat **-en** alır:'],
      examples: [
        { de: 'Ich kaufe den neuen Tisch.', tr: 'Yeni masayı alıyorum.' },
        { de: 'Wir fahren mit dem neuen Auto.', tr: 'Yeni arabayla gidiyoruz.' },
        { de: 'Die neuen Stühle sind bequem.', tr: 'Yeni sandalyeler rahat.' },
      ],
      tip: 'Emin değilsen **-en** de: çoğu zaman doğrudur!',
    },
    {
      title: 'Özet tablo',
      table: {
        head: ['', 'kim?', 'kimi?', 'kime?'],
        rows: [
          ['eril', 'der neue', 'den neuen', 'dem neuen'],
          ['dişil', 'die neue', 'die neue', 'der neuen'],
          ['nötr', 'das neue', 'das neue', 'dem neuen'],
          ['çoğul', 'die neuen', 'die neuen', 'den neuen'],
        ],
        deCols: [1, 2, 3],
      },
      tip: '**-e** sadece beş yerde: `der neue`, `die neue` (2 kez), `das neue` (2 kez). Geri kalan hepsi **-en**.',
    },
    {
      title: 'Evde',
      examples: [
        { de: 'Das große Zimmer ist hell.', tr: 'Büyük oda aydınlık.' },
        { de: 'Die kleine Küche ist sehr praktisch.', tr: 'Küçük mutfak çok kullanışlı.' },
        { de: 'Wo ist der schwarze Koffer?', tr: 'Siyah bavul nerede?' },
        { de: 'Im dunklen Schlafzimmer schlafe ich gut.', tr: 'Karanlık yatak odasında iyi uyuyorum.' },
      ],
    },
  ],
  practice: ex(
    gap('Der ___ Tisch ist schön.', ['neue', 'neuen', 'neu'], 0, 'Yeni masa güzel.'),
    gap('Ich kaufe den ___ Tisch.', ['neuen', 'neue', 'neu'], 0, 'Yeni masayı alıyorum.'),
    gap('Wir fahren mit dem ___ Auto.', ['neuen', 'neue', 'neu'], 0, 'Yeni arabayla gidiyoruz.'),
    gap('Die ___ Lampe ist sehr praktisch.', ['kleine', 'kleinen', 'klein'], 0, 'Küçük lamba çok kullanışlı.'),
    gap('Die ___ Stühle sind bequem.', ['neuen', 'neue', 'neu'], 0, 'Yeni sandalyeler rahat.'),
    meaning('Wo ist der schwarze Koffer?', ['Siyah bavul nerede?', 'Bavul siyah mı?', 'Siyah bavulu aldım.'], 0),
    meaning('Die kleine Küche ist sehr praktisch.', ['Küçük mutfak çok kullanışlı.', 'Mutfak çok küçük.', 'Küçük bir mutfak istiyorum.'], 0),
    pick('Sıfat hangi cümlede **değişmez**?', ['Das Auto ist neu.', 'Das neue Auto ist rot.', 'Ich fahre mit dem neuen Auto.'], 0, { why: 'Sıfat sonda ise ek almaz: `ist neu`.' }),
    compare(['Ich nehme den roten Rock.', 'Ich nehme den rote Rock.'], 0, { why: '`den` + sıfat → **-en**: `den roten Rock`.' }),
    compare(['Das saubere Hemd liegt im Schrank.', 'Das sauberen Hemd liegt im Schrank.'], 0),
    translate('Temiz bardaklar nerede?', ['Wo sind die sauberen Gläser?', 'Wo sind die saubere Gläser?', 'Wo sind die sauber Gläser?'], 0),
    match('Eşleştir: zıt anlamlılar', [
      ['sauber', { de: 'schmutzig' }],
      ['hell', { de: 'dunkel' }],
      ['alt', { de: 'neu' }],
      ['teuer', { de: 'billig' }],
    ]),
    order('Die neue Wohnung ist sehr hell.', 'Yeni ev çok aydınlık.'),
    err('Ich suche den schwarze Koffer.', 3, 'schwarzen', 'Siyah bavulu arıyorum.', '`den` + sıfat → **-en**.'),
    read({ title: 'Mobilya mağazasında', dialog: [
      { who: 'Verkäuferin', de: 'Guten Tag! Kann ich Ihnen helfen?' },
      { who: 'Fatma', de: 'Ja, ich suche ein Sofa. Wie viel kostet das blaue Sofa?' },
      { who: 'Verkäuferin', de: 'Das blaue Sofa kostet 900 Euro. Es ist sehr bequem.' },
      { who: 'Fatma', de: 'Das ist zu teuer. Und das graue Sofa?' },
      { who: 'Verkäuferin', de: 'Das graue Sofa ist billig: 450 Euro.' },
      { who: 'Fatma', de: 'Gut, ich nehme das graue Sofa.' },
    ] }, [
      { q: 'Fatma ne arıyor?', opts: ['Bir kanepe', 'Bir masa', 'Bir lamba'], a: 0 },
      { q: 'Mavi kanepe ne kadar?', opts: ['900 avro', '450 avro', '90 avro'], a: 0 },
      { q: 'Fatma hangi kanepeyi alıyor?', opts: ['Gri kanepeyi', 'Mavi kanepeyi', 'Hiçbirini'], a: 0 },
    ]),
    typeIn('Sıfatı doğru ekle yaz.', ['neuen'], { de: 'Ich fahre mit dem ___ Bus. (neu)', tr: 'Yeni otobüsle gidiyorum.' }),
  ),
  review: ex(
    tf('Die neue Wohnung ist sehr hell.', true, { tr: 'Yeni ev çok aydınlık.' }),
    gap('Ich nehme den ___ Pullover.', ['blauen', 'blaue', 'blau'], 0, 'Mavi kazağı alıyorum.'),
  ),
  test: ex(
    gap('Das ___ Kind schläft.', ['kleine', 'kleinen', 'klein'], 0, 'Küçük çocuk uyuyor.'),
    gap('Wir sprechen mit dem ___ Nachbarn.', ['neuen', 'neue', 'neu'], 0, 'Yeni komşuyla konuşuyoruz.'),
    meaning('Die schmutzigen Teller sind in der Küche.', ['Kirli tabaklar mutfakta.', 'Temiz tabaklar mutfakta.', 'Tabaklar kirli değil.'], 0),
    compare(['Der alte Mann wohnt allein.', 'Der alten Mann wohnt allein.'], 0),
    translate('Büyük odayı istiyorum.', ['Ich möchte das große Zimmer.', 'Ich möchte das großen Zimmer.', 'Ich möchte das groß Zimmer.'], 0),
    typeIn('Sıfatı doğru ekle yaz.', ['alten'], { de: 'Die ___ Fotos sind schön. (alt)', tr: 'Eski fotoğraflar güzel.' }),
  ),
  summary: [
    'Sıfat sonda → değişmez: `Der Tisch ist neu.` · İsimden önce → ek alır: `der neue Tisch`',
    '**-e**: `der neue Tisch`, `die neue Lampe`, `das neue Auto` (kim? / ne?)',
    '**-en**: `den neuen Tisch`, `mit dem neuen Auto`, `die neuen Stühle` – emin değilsen çoğu zaman -en!',
  ],
});

// ---------------------------------------------------------------------------
const adjektivEin = lesson({
  id: 'b1-adjektiv-ein',
  title: 'Sıfat çekimi: ein neuer Tisch',
  goal: '`ein`, `kein`, `mein` ile sıfat sonlarını öğreneceksin: `ein neuer Tisch`, `eine neue Lampe`, `ein neues Auto`.',
  intro: [
    '`der Tisch` → `ein Tisch`, `das Auto` → `ein Auto`: `ein` kelimesi eril mi nötr mü olduğunu göstermez.',
    'Bu yüzden onu **sıfat** gösterir: `ein neuer Tisch`, `ein neues Auto`. Bu derste `ein`, `kein`, `mein` … ile sıfatın sonunu öğreneceksin.',
  ],
  words: [
    adj('gebraucht', 'gebraucht', 'kullanılmış, ikinci el', { ok: 'gebrauht', forms: ['gebrauchte', 'gebrauchten', 'gebrauchtes', 'gebrauchter'] }),
    adj('frisch', 'frisch', 'taze', { ok: 'friş', forms: ['frische', 'frischen', 'frisches', 'frischer'] }),
    adj('lecker', 'lecker', 'lezzetli', { ok: 'lekır', forms: ['leckere', 'leckeren', 'leckeres', 'leckerer'] }),
    adj('gemuetlich', 'gemütlich', 'rahat, sıcak (ortam)', { ok: 'gemüütlih', forms: ['gemütliche', 'gemütlichen', 'gemütliches', 'gemütlicher'] }),
    adj('guenstig', 'günstig', 'uygun (fiyat)', { ok: 'günstih', forms: ['günstige', 'günstigen', 'günstiges'] }),
    noun('angebot', 'das', 'Angebot', 'teklif; kampanya, indirim', { pl: 'Angebote', ok: 'angeboot' }),
  ],
  known: ['neuer', 'neues', 'alter', 'altes', 'großer', 'großes', 'kleiner', 'kleines', 'guter', 'gutes', 'heißer', 'nette'],
  reuse: ['koffer', 'wohnung', 'teuer', 'billig'],
  skills: [{ id: 'adjektiv-ein', title: 'Sıfat çekimi: ein/kein/mein + sıfat', type: 'grammar' }],
  explain: [
    {
      title: '`ein` ile sıfat artikeli gösterir',
      table: {
        head: ['der / die / das', 'ein / eine'],
        rows: [
          ['der neue Tisch', 'ein neuer Tisch'],
          ['die neue Lampe', 'eine neue Lampe'],
          ['das neue Auto', 'ein neues Auto'],
        ],
        deCols: [0, 1],
      },
      tip: 'de**r** → neu**er**, da**s** → neu**es**: sıfat, artikelin son harfini alır.',
    },
    {
      title: 'Kimi? Neyi? (Akkusativ)',
      text: ['Akkusativ’te sadece eril değişir: `einen neuen Tisch`. Dişil ve nötr aynı kalır:'],
      examples: [
        { de: 'Ich kaufe einen neuen Tisch.', tr: 'Yeni bir masa alıyorum.' },
        { de: 'Ich suche eine kleine Wohnung.', tr: 'Küçük bir ev arıyorum.' },
        { de: 'Wir haben ein gemütliches Wohnzimmer.', tr: 'Rahat bir oturma odamız var.' },
      ],
    },
    {
      title: 'Dativ ve çoğul: -en',
      examples: [
        { de: 'Ich wohne in einer kleinen Wohnung.', tr: 'Küçük bir evde oturuyorum.' },
        { de: 'Er fährt mit einem alten Auto.', tr: 'Eski bir arabayla gidiyor.' },
        { de: 'Meine neuen Schuhe sind bequem.', tr: 'Yeni ayakkabılarım rahat.' },
        { de: 'Ich habe keine frischen Tomaten.', tr: 'Taze domatesim yok.' },
      ],
      tip: '`mein`, `dein`, `kein` … de `ein` gibi çalışır: `mein neuer Tisch`, `kein frisches Brot`.',
    },
    {
      title: 'Özet tablo',
      table: {
        head: ['', 'kim?', 'kimi?', 'kime?'],
        rows: [
          ['eril', 'ein neuer', 'einen neuen', 'einem neuen'],
          ['dişil', 'eine neue', 'eine neue', 'einer neuen'],
          ['nötr', 'ein neues', 'ein neues', 'einem neuen'],
          ['çoğul', 'meine neuen', 'meine neuen', 'meinen neuen'],
        ],
        deCols: [1, 2, 3],
      },
      tip: 'Yine: emin değilsen **-en** – Dativ’de ve çoğulda hep doğrudur.',
    },
    {
      title: 'İlanlarda',
      examples: [
        { de: 'Gebrauchtes Fahrrad, sehr gut, 50 Euro.', tr: 'İkinci el bisiklet, çok iyi durumda, 50 avro.' },
        { de: 'Angebot: frisches Obst, heute günstig!', tr: 'Kampanya: taze meyve, bugün uygun fiyatlı!' },
        { de: 'Gemütliche Wohnung, 2 Zi., 650 Euro.', tr: 'Rahat ev, 2 oda, 650 avro.' },
      ],
      tip: 'İlanlarda artikel çoğu zaman yazılmaz. Sıfatın sonu yine artikeli gösterir: `gebrauchtes Fahrrad` (das).',
    },
  ],
  practice: ex(
    gap('Das ist ein ___ Tisch.', ['neuer', 'neues', 'neue'], 0, 'Bu yeni bir masa.'),
    gap('Ich kaufe ein ___ Auto.', ['neues', 'neuer', 'neuen'], 0, 'Yeni bir araba alıyorum.'),
    gap('Ich suche eine ___ Wohnung.', ['kleine', 'kleiner', 'kleines'], 0, 'Küçük bir ev arıyorum.'),
    gap('Er hat einen ___ Koffer.', ['großen', 'großer', 'große'], 0, 'Büyük bir bavulu var.'),
    gap('Ich wohne in einer ___ Wohnung.', ['kleinen', 'kleine', 'kleiner'], 0, 'Küçük bir evde oturuyorum.'),
    meaning('Gebrauchtes Fahrrad, sehr gut, 50 Euro.', ['İkinci el bisiklet, çok iyi durumda, 50 avro.', 'Yeni bisiklet, 50 avro.', 'Bisiklet tamiri, 50 avro.'], 0),
    meaning('Ich habe keine frischen Tomaten.', ['Taze domatesim yok.', 'Domatesler taze değil.', 'Taze domates aldım.'], 0),
    pick('`ein ___ Zimmer` (gemütlich) – hangisi?', ['gemütliches', 'gemütlicher', 'gemütlichen'], 0, { why: '`das Zimmer` → ein gemütlich**es** Zimmer.' }),
    compare(['Mein neuer Nachbar ist nett.', 'Mein neues Nachbar ist nett.'], 0, { why: '`der Nachbar` → mein neu**er** Nachbar.' }),
    compare(['Wir haben einen gemütlichen Balkon.', 'Wir haben einen gemütlicher Balkon.'], 0),
    translate('Lezzetli bir kek yaptım.', ['Ich habe einen leckeren Kuchen gebacken.', 'Ich habe einen leckerer Kuchen gebacken.', 'Ich habe ein leckeres Kuchen gebacken.'], 0),
    match('Eşleştir.', [
      ['gebraucht', 'ikinci el'],
      ['frisch', 'taze'],
      ['lecker', 'lezzetli'],
      ['günstig', 'uygun fiyatlı'],
    ]),
    order('Ich suche eine günstige Wohnung.', 'Uygun fiyatlı bir ev arıyorum.'),
    err('Das ist ein neue Auto.', 3, 'neues', 'Bu yeni bir araba.', '`das Auto` → ein neu**es** Auto.'),
    read({ title: 'İlanlar', text: ['1) Gebrauchter Kühlschrank, sehr gut, 80 Euro.', '2) Gemütliche Wohnung mit Balkon, 3 Zi., 750 Euro.', '3) Kleiner Hund sucht eine nette Familie.', '4) Angebot: frischer Fisch, heute günstig!'] }, [
      { q: 'Buzdolabı ne kadar?', opts: ['80 avro', '750 avro', '8 avro'], a: 0 },
      { q: 'Evin nesi var?', opts: ['Balkonu', 'Bahçesi', 'Garajı'], a: 0 },
      { q: 'Bugün ne uygun fiyatlı?', opts: ['Taze balık', 'Buzdolabı', 'Köpek'], a: 0 },
    ]),
    typeIn('Sıfatı doğru ekle yaz.', ['neues'], { de: 'Ich brauche ein ___ Handy. (neu)', tr: 'Yeni bir cep telefonuna ihtiyacım var.' }),
  ),
  review: ex(
    tf('Ich suche eine kleine Wohnung.', true, { tr: 'Küçük bir ev arıyorum.' }),
    gap('Das ist mein ___ Auto.', ['neues', 'neuer', 'neue'], 0, 'Bu benim yeni arabam.'),
  ),
  test: ex(
    gap('Er kauft einen ___ Schrank.', ['neuen', 'neuer', 'neues'], 0, 'Yeni bir dolap alıyor.'),
    gap('Das ist ein ___ Kuchen.', ['leckerer', 'leckeres', 'leckere'], 0, 'Bu lezzetli bir kek.'),
    meaning('Wir haben ein gemütliches Wohnzimmer.', ['Rahat bir oturma odamız var.', 'Oturma odamız küçük.', 'Rahat bir oturma odası arıyoruz.'], 0),
    compare(['Ich trinke einen heißen Tee.', 'Ich trinke einen heißer Tee.'], 0),
    translate('Eski bir arabam var.', ['Ich habe ein altes Auto.', 'Ich habe ein alter Auto.', 'Ich habe ein alten Auto.'], 0),
    typeIn('Sıfatı doğru ekle yaz.', ['kleinen'], { de: 'Wir wohnen in einer ___ Stadt. (klein)', tr: 'Küçük bir şehirde oturuyoruz.' }),
  ),
  summary: [
    '`ein` ile sıfat artikeli gösterir: `ein neuer Tisch` (der), `eine neue Lampe` (die), `ein neues Auto` (das)',
    'Kimi?: `einen neuen Tisch` · Kime? / çoğul: **-en**: `in einer kleinen Wohnung`, `meine neuen Schuhe`',
    '`mein`, `dein`, `kein` de `ein` gibi · İlanlarda: `gebrauchtes Fahrrad`, `frischer Fisch`',
  ],
});

// ---------------------------------------------------------------------------
const komparativ = lesson({
  id: 'b1-komparativ',
  title: 'größer, am größten',
  goal: 'Karşılaştırmayı öğreneceksin: `groß – größer – am größten` ve `gut – besser – am besten`.',
  intro: [
    '“Daha büyük”, “en büyük” – Türkçede “daha” ve “en” kelimelerini kullanırız.',
    'Almancada sıfatın sonuna ek gelir: **-er** (daha …) ve **am …-sten** (en …). `gern – lieber – am liebsten` kalıbını zaten biliyorsun!',
  ],
  words: [
    other('besser', 'besser', 'daha iyi', { ok: 'besır' }),
    phrase('am-besten', 'am besten', 'en iyi', { ok: 'am bestın' }),
    other('mehr', 'mehr', 'daha çok', { ok: 'meer' }),
    phrase('am-meisten', 'am meisten', 'en çok', { ok: 'am maystın' }),
    adj('hoch', 'hoch', 'yüksek', { ok: 'hooh', forms: ['höher', 'am höchsten'] }),
    adj('nah', 'nah', 'yakın', { ok: 'naa', forms: ['näher', 'am nächsten'] }),
  ],
  known: [
    'größer', 'größten', 'größere', 'kleinsten', 'kleinere', 'älter', 'ältesten', 'jünger', 'jüngsten', 'billiger', 'billigsten',
    'teurer', 'teuersten', 'schneller', 'schnellsten', 'länger', 'längsten', 'kälter', 'kältesten', 'schöner', 'schönsten',
    'beste', 'wichtigsten', 'ruhigsten',
  ],
  reuse: ['gut', 'gern', 'lieber', 'alt', 'jung', 'schnell'],
  skills: [{ id: 'komparativ', title: 'Karşılaştırma: -er, am …-sten', type: 'grammar' }],
  explain: [
    {
      title: 'Daha …: -er · En …: am …-sten',
      text: ['İki şeyi karşılaştırırken sıfata **-er** eklenir: `klein` → `kleiner` (daha küçük).'],
      table: {
        head: ['sıfat', 'daha …', 'en …'],
        rows: [
          ['klein', 'kleiner', 'am kleinsten'],
          ['schnell', 'schneller', 'am schnellsten'],
          ['billig', 'billiger', 'am billigsten'],
          ['schön', 'schöner', 'am schönsten'],
        ],
        deCols: [0, 1, 2],
      },
      tip: '“En …” için: `am` + sıfat + **-sten**: `am schönsten` = en güzel.',
    },
    {
      title: 'Noktalar gelir: a → ä',
      text: ['Kısa sıfatlarda çoğu zaman noktalar (¨) eklenir:'],
      table: {
        head: ['sıfat', 'daha …', 'en …'],
        rows: [
          ['alt', 'älter', 'am ältesten'],
          ['jung', 'jünger', 'am jüngsten'],
          ['groß', 'größer', 'am größten'],
          ['lang', 'länger', 'am längsten'],
          ['kalt', 'kälter', 'am kältesten'],
        ],
        deCols: [0, 1, 2],
      },
      tip: '`alt`, `kalt` gibi **t** ile bitenlerde araya **e** girer: `am ältesten`.',
    },
    {
      title: 'Düzensizler',
      table: {
        head: ['sıfat', 'daha …', 'en …'],
        rows: [
          ['gut', 'besser', 'am besten'],
          ['viel', 'mehr', 'am meisten'],
          ['gern', 'lieber', 'am liebsten'],
          ['hoch', 'höher', 'am höchsten'],
          ['nah', 'näher', 'am nächsten'],
        ],
        deCols: [0, 1, 2],
      },
      tip: 'En önemlisi: `gut – besser – am besten`. `Das ist am besten.` = En iyisi bu.',
    },
    {
      title: 'Cümlede',
      examples: [
        { de: 'Mein Bruder ist älter.', tr: 'Erkek kardeşim daha büyük.' },
        { de: 'Im Winter ist es kälter.', tr: 'Kışın hava daha soğuk.' },
        { de: 'Das Flugzeug ist am schnellsten.', tr: 'En hızlısı uçak.' },
        { de: 'Ich möchte mehr Deutsch lernen.', tr: 'Daha çok Almanca öğrenmek istiyorum.' },
      ],
    },
    {
      title: 'İsimden önce',
      text: ['İsimden önce gelince yine sıfat eki alır (önceki dersler gibi):'],
      examples: [
        { de: 'Ich suche eine größere Wohnung.', tr: 'Daha büyük bir ev arıyorum.' },
        { de: 'Das ist der beste Arzt in der Stadt.', tr: 'Bu, şehirdeki en iyi doktor.' },
      ],
      tip: '`der beste`, `die beste`, `das beste` = en iyi.',
    },
  ],
  practice: ex(
    gap('Der Zug ist schnell, aber das Flugzeug ist ___.', ['schneller', 'schnell', 'am schnellsten'], 0, 'Tren hızlı ama uçak daha hızlı.'),
    gap('Tee ist gut, aber Kaffee ist ___.', ['besser', 'guter', 'am besten'], 0, 'Çay iyi ama kahve daha iyi.'),
    gap('Ich trinke ___ Tee.', ['am liebsten', 'am besten', 'besser'], 0, 'En çok çay içmeyi severim.'),
    gap('Meine Tochter ist 30, mein Sohn ist 25. Mein Sohn ist ___.', ['jünger', 'älter', 'am ältesten'], 0, 'Oğlum daha genç.'),
    gap('Im Januar ist es am ___.', ['kältesten', 'kälter', 'kalt'], 0, 'Ocakta hava en soğuk.'),
    meaning('Ich suche eine größere Wohnung.', ['Daha büyük bir ev arıyorum.', 'Büyük bir ev buldum.', 'En büyük evi arıyorum.'], 0),
    meaning('Das ist am besten.', ['En iyisi bu.', 'Bu daha iyi.', 'Bu iyi değil.'], 0),
    meaning('Ich möchte mehr Deutsch lernen.', ['Daha çok Almanca öğrenmek istiyorum.', 'En çok Almanca öğrenmek istiyorum.', 'Almancayı çok iyi biliyorum.'], 0),
    pick('`gut` → daha iyi?', ['besser', 'guter', 'am guten'], 0),
    pick('`viel` → daha çok?', ['mehr', 'viele', 'am meisten'], 0),
    match('Eşleştir: sıfat – daha …', [
      ['alt', { de: 'älter' }],
      ['gut', { de: 'besser' }],
      ['viel', { de: 'mehr' }],
      ['groß', { de: 'größer' }],
    ]),
    compare(['Mein Bruder ist älter.', 'Mein Bruder ist alter.'], 0, { why: '`alt` → `älter` (noktalı).' }),
    translate('Kışın hava daha soğuk.', ['Im Winter ist es kälter.', 'Im Winter ist es am kältesten.', 'Im Winter ist es kalt.'], 0),
    order('Ich trinke am liebsten schwarzen Tee.', 'En çok siyah çay içmeyi severim.'),
    err('Mein Sohn ist größer und meine Tochter ist am größer.', 9, 'größten', 'Oğlum daha uzun, kızım en uzun.', '“En …” → `am größten`.'),
    read({ title: 'Hangisi daha iyi?', text: ['Ayşe sucht eine neue Wohnung.', 'Die Wohnung in der Goethestraße ist größer, aber sie ist auch teurer.', 'Die Wohnung in der Lindenstraße ist kleiner und billiger.', 'Am wichtigsten ist für Ayşe: Die Wohnung muss ruhig sein.', 'Die Wohnung in der Lindenstraße ist am ruhigsten.', 'Deshalb nimmt sie die kleinere Wohnung.'] }, [
      { q: 'Goethestraße’deki ev nasıl?', opts: ['Daha büyük ama daha pahalı', 'Daha küçük ve ucuz', 'En sessiz'], a: 0 },
      { q: 'Ayşe için en önemli şey ne?', opts: ['Evin sessiz olması', 'Evin büyük olması', 'Evin ucuz olması'], a: 0 },
      { q: 'Ayşe hangi evi alıyor?', opts: ['Daha küçük olanı', 'Daha büyük olanı', 'Hiçbirini'], a: 0 },
    ]),
    typeIn('`gut` kelimesinin “en …” hâlini yaz.', ['am besten'], { de: 'Was schmeckt dir ___?', tr: 'En çok neyin tadını seviyorsun?' }),
  ),
  review: ex(
    tf('Im Winter ist es kälter.', true, { tr: 'Kışın hava daha soğuk.' }),
    gap('Das ist der ___ Arzt in der Stadt.', ['beste', 'besser', 'gut'], 0, 'Bu, şehirdeki en iyi doktor.'),
  ),
  test: ex(
    gap('Das Flugzeug ist am ___.', ['schnellsten', 'schneller', 'schnell'], 0, 'En hızlısı uçak.'),
    gap('Ich möchte ___ Zeit für meine Familie.', ['mehr', 'besser', 'lieber'], 0, 'Ailem için daha çok vakit istiyorum.'),
    meaning('Mein Bruder ist älter.', ['Erkek kardeşim daha büyük.', 'Erkek kardeşim yaşlı.', 'Erkek kardeşim en küçük.'], 0),
    translate('En iyisi bu.', ['Das ist am besten.', 'Das ist besser.', 'Das ist gut.'], 0),
    pick('`hoch` → daha yüksek?', ['höher', 'hoch', 'am höchsten'], 0),
    typeIn('Sıfatın “daha …” hâlini yaz.', ['billiger'], { de: 'Die kleine Wohnung ist ___. (billig)', tr: 'Küçük ev daha ucuz.' }),
  ),
  summary: [
    'Daha …: **-er**: `klein` → `kleiner` · En …: **am …-sten**: `am kleinsten`',
    'Noktalar: `alt` → `älter`, `groß` → `größer`, `jung` → `jünger` · `der beste Arzt` = en iyi doktor',
    'Düzensiz: `gut – besser – am besten` · `viel – mehr – am meisten` · `gern – lieber – am liebsten`',
  ],
});

// ---------------------------------------------------------------------------
const vergleich = lesson({
  id: 'b1-vergleich',
  title: 'so … wie, … als',
  goal: 'İki şeyi karşılaştırmayı öğreneceksin: `Ali ist größer als Murat.` ve `Ali ist so groß wie Murat.`',
  intro: [
    '“Ali Murat’tan daha uzun.” “Ali Murat kadar uzun.”',
    'Almancada “-den daha …” için `als`, “… kadar” için `so … wie` kullanılır.',
  ],
  words: [
    other('als-vergleich', 'als', '-den (daha …)', { ok: 'als' }),
    other('so-wie', 'so … wie', '… kadar', { ok: 'zoo … vii' }),
    phrase('genauso-wie', 'genauso … wie', 'tıpkı … kadar', { ok: 'gınauzoo … vii' }),
    phrase('nicht-so-wie', 'nicht so … wie', '… kadar … değil', { ok: 'niht zoo … vii' }),
    adj('anders', 'anders', 'farklı, başka türlü', { ok: 'andırs' }),
    noun('unterschied', 'der', 'Unterschied', 'fark', { pl: 'Unterschiede', ok: 'untırşiit' }),
  ],
  known: ['warm', 'wärmer'],
  reuse: ['teuer', 'billig', 'schnell'],
  skills: [{ id: 'vergleich', title: 'Karşılaştırma: als ve so … wie', type: 'grammar' }],
  explain: [
    {
      title: '-den daha …: `als`',
      text: ['Farklı olanları karşılaştırırken: **daha …** (-er) + `als`.'],
      examples: [
        { de: 'Ali ist größer als Murat.', tr: 'Ali Murat’tan daha uzun.' },
        { de: 'Der Zug ist schneller als der Bus.', tr: 'Tren otobüsten daha hızlı.' },
        { de: 'In der Türkei ist es wärmer als in Deutschland.', tr: 'Türkiye’de hava Almanya’dakinden daha sıcak.' },
      ],
      tip: 'Türkçede “-den” eki ismin sonuna gelir (Murat’**tan**). Almancada isimden önce `als` gelir: `als Murat`.',
    },
    {
      title: '… kadar: `so … wie`',
      text: ['Aynı olanları karşılaştırırken: `so` + sıfat (eksiz) + `wie`.'],
      examples: [
        { de: 'Ali ist so groß wie Murat.', tr: 'Ali Murat kadar uzun.' },
        { de: 'Mein Sohn ist genauso alt wie dein Sohn.', tr: 'Oğlum, senin oğlunla aynı yaşta.' },
        { de: 'Der Bus ist nicht so schnell wie der Zug.', tr: 'Otobüs tren kadar hızlı değil.' },
      ],
      tip: '`so … wie` içinde sıfat **değişmez**: `so groß wie`, `so alt wie`.',
    },
    {
      title: '`als` mı, `wie` mi?',
      table: {
        head: ['', 'Almanca', 'Türkçe'],
        rows: [
          ['farklı', 'größer als', '-den daha büyük'],
          ['aynı', 'so groß wie', '… kadar büyük'],
        ],
        deCols: [1],
      },
      warn: '`größer wie` yanlış! Doğrusu: `größer als`.',
    },
    {
      title: 'Fark ve benzerlik',
      examples: [
        { de: 'Was ist der Unterschied?', tr: 'Fark ne?' },
        { de: 'Das Leben hier ist anders als in der Türkei.', tr: 'Buradaki hayat Türkiye’dekinden farklı.' },
        { de: 'Früher war alles billiger als heute.', tr: 'Eskiden her şey bugünden daha ucuzdu.' },
      ],
      tip: '`anders als` = -den farklı.',
    },
  ],
  practice: ex(
    gap('Ali ist größer ___ Murat.', ['als', 'wie', 'so'], 0, 'Ali Murat’tan daha uzun.'),
    gap('Ali ist so groß ___ Murat.', ['wie', 'als', 'so'], 0, 'Ali Murat kadar uzun.'),
    gap('Der Bus ist nicht so ___ wie der Zug.', ['schnell', 'schneller', 'am schnellsten'], 0, 'Otobüs tren kadar hızlı değil.'),
    gap('In der Türkei ist es ___ als in Deutschland.', ['wärmer', 'warm', 'so warm'], 0, 'Türkiye’de hava Almanya’dakinden daha sıcak.'),
    meaning('Mein Sohn ist genauso alt wie dein Sohn.', ['Oğlum, senin oğlunla aynı yaşta.', 'Oğlum senin oğlundan daha büyük.', 'Oğlum senin oğlundan daha küçük.'], 0),
    meaning('Das Leben hier ist anders als in der Türkei.', ['Buradaki hayat Türkiye’dekinden farklı.', 'Buradaki hayat Türkiye’deki gibi.', 'Türkiye’deki hayat daha güzel.'], 0),
    meaning('Früher war alles billiger als heute.', ['Eskiden her şey bugünden daha ucuzdu.', 'Bugün her şey daha ucuz.', 'Eskiden her şey pahalıydı.'], 0),
    pick('Hangisi doğru?', ['teurer als', 'teurer wie', 'so teurer wie'], 0, { why: '“-den daha …” → `als`.' }),
    compare(['Kaffee ist teurer als Tee.', 'Kaffee ist teurer wie Tee.'], 0),
    compare(['Sie ist so alt wie ich.', 'Sie ist so älter wie ich.'], 0, { why: '`so … wie` içinde sıfat değişmez.' }),
    translate('Tren otobüsten daha hızlı.', ['Der Zug ist schneller als der Bus.', 'Der Zug ist schneller wie der Bus.', 'Der Zug ist so schnell als der Bus.'], 0),
    match('Eşleştir.', [
      ['als', '-den daha'],
      ['so … wie', '… kadar'],
      ['Unterschied', 'fark'],
      ['anders', 'farklı'],
    ]),
    order('Meine Wohnung ist kleiner als deine Wohnung.', 'Benim evim seninkinden daha küçük.'),
    err('Mein Bruder ist älter wie ich.', 4, 'als', 'Erkek kardeşim benden daha büyük.', '“-den daha …” → `als`.'),
    read({ title: 'Eskiden ve bugün', text: ['Hasan lebt seit 40 Jahren in Deutschland.', 'Er sagt: „Früher war alles billiger als heute.“', '„Aber heute ist das Leben auch schöner, denn meine Kinder und Enkel sind hier.“', '„Das Wetter in Deutschland ist nicht so schön wie in der Türkei.“', '„Und der Tee hier ist nicht so gut wie zu Hause!“'] }, [
      { q: 'Hasan’a göre eskiden her şey nasıldı?', opts: ['Daha ucuz', 'Daha pahalı', 'Daha güzel'], a: 0 },
      { q: 'Hasan bugünkü hayatı neden daha güzel buluyor?', opts: ['Çocukları ve torunları burada olduğu için', 'Hava güzel olduğu için', 'Çay iyi olduğu için'], a: 0 },
      { q: 'Hasan Almanya’daki çay hakkında ne diyor?', opts: ['Evdeki kadar iyi değil', 'Daha iyi', 'Aynı'], a: 0 },
    ]),
    typeIn('Boşluğa als veya wie yaz.', ['als'], { de: 'Mein Mann ist älter ___ ich.', tr: 'Kocam benden daha yaşlı.' }),
  ),
  review: ex(
    tf('Ali ist so groß wie Murat.', true, { tr: 'Ali Murat kadar uzun.' }),
    gap('Tee ist billiger ___ Kaffee.', ['als', 'wie', 'so'], 0, 'Çay kahveden daha ucuz.'),
  ),
  test: ex(
    gap('Heute ist es so kalt ___ gestern.', ['wie', 'als', 'so'], 0, 'Bugün hava dün kadar soğuk.'),
    gap('Der Rock ist teurer ___ die Hose.', ['als', 'wie', 'so'], 0, 'Etek pantolondan daha pahalı.'),
    meaning('Der Bus ist nicht so schnell wie der Zug.', ['Otobüs tren kadar hızlı değil.', 'Otobüs trenden daha hızlı.', 'Otobüs ve tren aynı hızda.'], 0),
    translate('Ben de senin kadar yorgunum.', ['Ich bin genauso müde wie du.', 'Ich bin so müde als du.', 'Ich bin genauso müde als du.'], 0),
    pick('“Fark ne?” Almancada nasıl söylenir?', ['Was ist der Unterschied?', 'Was ist anders als?', 'Wie ist der Unterschied?'], 0),
    typeIn('Boşluğa als veya wie yaz.', ['wie'], { de: 'Meine Tochter ist so groß ___ ich.', tr: 'Kızım benim kadar uzun.' }),
  ),
  summary: [
    'Farklı: **-er + `als`**: `Ali ist größer als Murat.` (Murat’tan daha uzun)',
    'Aynı: **`so` + sıfat + `wie`**: `Ali ist so groß wie Murat.` (Murat kadar uzun) · `genauso … wie`',
    '`größer wie` yanlış! · `anders als` = -den farklı · `der Unterschied` = fark',
  ],
});

export const B1_CH5: ChapterDef = {
  id: 'b1-5',
  title: 'Sıfatlar ve karşılaştırma',
  description: 'der neue Tisch, ein neuer Tisch, größer, am größten, als ve so … wie.',
  topics: [
    { id: 'b1-5-1', title: 'Sıfat çekimi', lessons: [adjektiv, adjektivEin] },
    { id: 'b1-5-2', title: 'Karşılaştırma', lessons: [komparativ, vergleich] },
  ],
};
