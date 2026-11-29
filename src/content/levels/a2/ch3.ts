// A2 – Bölüm 3: Akkusativ ve Dativ (Fälle, Pronomen, Possessivartikel)
import type { ChapterDef } from '../../types';
import { compare, err, ex, gap, match, meaning, noun, order, other, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const akkusativ = lesson({
  id: 'a2-akkusativ',
  title: 'Akkusativ: den, einen',
  goal: '“Neyi? Kimi?” sorusunun cevabını doğru söylemeyi öğreneceksin: `Ich suche den Schlüssel.`',
  intro: [
    'Anahtarımı kaybettim! Gözlüğümü gördün mü? Bu cümleleri günlük hayatta çok söyleriz.',
    'Bu derste kayıp eşyalar üzerinden **Akkusativ** konusunu tekrar edip genişleteceksin.',
  ],
  words: [
    verb('sehen', 'sehen', 'görmek', { ok: 'zeeın', forms: ['gesehen'] }),
    verb('finden', 'finden', 'bulmak', { ok: 'findın', forms: ['finde', 'findest', 'findet', 'gefunden'] }),
    verb('verlieren', 'verlieren', 'kaybetmek', { ok: 'ferliirın', forms: ['verliere', 'verlierst', 'verliert', 'verloren'] }),
    verb('vergessen', 'vergessen', 'unutmak', { ok: 'fergesın', forms: ['vergesse', 'vergisst'] }),
    noun('regenschirm', 'der', 'Regenschirm', 'şemsiye', { ok: 'reegınşirm', em: '☂️', pl: 'Regenschirme' }),
    noun('brille', 'die', 'Brille', 'gözlük', { ok: 'brile', em: '👓', pl: 'Brillen' }),
    noun('handy', 'das', 'Handy', 'cep telefonu', { ok: 'hendi', pl: 'Handys' }),
    noun('geldboerse', 'die', 'Geldbörse', 'cüzdan', { ok: 'geltbörze', em: '👛', pl: 'Geldbörsen' }),
  ],
  known: ['seinen', 'ihren', 'deinen'],
  reuse: ['den', 'einen', 'keinen', 'meinen', 'schluessel', 'suchen'],
  gen: { article: true },
  skills: [{ id: 'a2-akkusativ', title: 'Akkusativ (neyi? kimi?)', type: 'grammar' }],
  explain: [
    {
      title: 'Hâl nedir?',
      text: [
        'Türkçede kelimenin sonu cümledeki görevine göre değişir: **ev** güzel – **ev**i gördüm – **ev**e gidiyorum – **ev**de oturuyorum. Buna **hâl** denir.',
        'Almancada genelde kelimenin **önündeki** kelime (artikel) değişir. Bu derste “**neyi? kimi?**” sorusunun cevabını öğreneceksin. Adı **Akkusativ** – Türkçedeki **-i hâli**.',
      ],
      pairs: [
        { tr: 'Şemsiye burada. (ne?)', de: '{Der} Regenschirm ist hier.' },
        { tr: 'Şemsiyeyi arıyorum. (neyi?)', de: 'Ich suche {den} Regenschirm.' },
      ],
    },
    {
      title: 'Sadece `der` kelimeler değişir',
      table: {
        head: ['ne?', 'neyi? (Akkusativ)'],
        rows: [
          ['der', 'den'],
          ['ein', 'einen'],
          ['kein', 'keinen'],
          ['mein', 'meinen'],
        ],
        deCols: [0, 1],
      },
      text: ['`die`, `das` ve çoğul **aynı kalır**: `Ich suche die Brille.` – `Ich suche das Handy.`'],
      tip: 'Aynı kural: `dein` → `deinen`, `sein` → `seinen`, `ihr` → `ihren`.',
    },
    {
      title: 'Hangi fiillerle?',
      text: ['Şu fiillerden sonra çoğu zaman Akkusativ gelir: `haben`, `brauchen`, `kaufen`, `suchen`, `finden`, `sehen`, `nehmen`, `verlieren`, `vergessen`, `möchten`.'],
      examples: [
        { de: 'Ich habe meinen Schlüssel verloren.', tr: 'Anahtarımı kaybettim.' },
        { de: 'Hast du meine Brille gesehen?', tr: 'Gözlüğümü gördün mü?' },
        { de: 'Ich finde mein Handy nicht.', tr: 'Telefonumu bulamıyorum.' },
        { de: 'Ich habe den Regenschirm vergessen.', tr: 'Şemsiyeyi unuttum.' },
      ],
      tip: '`Ich habe … verloren.` (… kaybettim) cümlesi kayıp eşya bürosunda çok işine yarar.',
    },
  ],
  practice: ex(
    gap('Ich suche ___ Regenschirm.', ['den', 'der', 'dem'], 0, 'Şemsiyeyi arıyorum.'),
    gap('Hast du ___ Handy gesehen?', ['mein', 'meinen', 'meine'], 0, 'Telefonumu gördün mü?'),
    gap('Ich habe ___ Brille vergessen.', ['meine', 'meinen', 'mein'], 0, 'Gözlüğümü unuttum.'),
    gap('Er hat ___ Schlüssel verloren.', ['seinen', 'seine', 'sein'], 0, 'O anahtarını kaybetti.'),
    gap('Ich habe ___ Regenschirm.', ['keinen', 'keine', 'kein'], 0, 'Şemsiyem yok.'),
    meaning('Ich finde meine Geldbörse nicht.', ['Cüzdanımı bulamıyorum.', 'Cüzdanımı buldum.', 'Cüzdanım yok.'], 0),
    meaning('Hast du den Schlüssel gefunden?', ['Anahtarı buldun mu?', 'Anahtarı kaybettin mi?', 'Anahtar nerede?'], 0),
    situation('Gözlüğünü bulamıyorsun. Eşine ne sorarsın?', ['Hast du meine Brille gesehen?', 'Hast du meinen Brille gesehen?', 'Bist du meine Brille gesehen?'], 0),
    compare(['Ich brauche einen Regenschirm.', 'Ich brauche ein Regenschirm.'], 0, { why: '`der Regenschirm` → `einen Regenschirm`.' }),
    pick('Hangi kelime Akkusativ’de değişir?', ['der Regenschirm', 'die Brille', 'das Handy'], 0),
    match('Eşleştir.', [
      ['der Regenschirm', 'şemsiye'],
      ['die Brille', 'gözlük'],
      ['das Handy', 'cep telefonu'],
      ['die Geldbörse', 'cüzdan'],
    ]),
    order('Ich habe meinen Schlüssel verloren.', 'Anahtarımı kaybettim.'),
    err('Ich suche der Schlüssel.', 2, 'den', 'Anahtarı arıyorum.', '`suchen` → neyi? → `den Schlüssel`.'),
    read(
      {
        dialog: [
          { who: 'Hasan', de: 'Fatma, hast du meinen Schlüssel gesehen?' },
          { who: 'Fatma', de: 'Nein. Ist er nicht in der Tasche?' },
          { who: 'Hasan', de: 'Nein. Und meine Brille finde ich auch nicht!' },
          { who: 'Fatma', de: 'Die Brille ist hier, auf dem Tisch.' },
        ],
      },
      [
        { q: 'Hasan neleri arıyor?', opts: ['Anahtarını ve gözlüğünü', 'Şemsiyesini', 'Telefonunu'], a: 0 },
        { q: 'Gözlük nerede?', opts: ['Masanın üstünde', 'Çantada', 'Yatağın altında'], a: 0 },
      ],
    ),
    typeIn('Boşluğa den, die veya das yaz.', ['den'], { de: 'Ich nehme ___ Regenschirm mit.', tr: 'Şemsiyeyi yanıma alıyorum.' }),
  ),
  review: ex(
    tf('Ich habe meine Geldbörse verloren.', true, { tr: 'Cüzdanımı kaybettim.' }),
    gap('Ich sehe ___ Bus.', ['den', 'der', 'die'], 0, 'Otobüsü görüyorum.'),
  ),
  test: ex(
    gap('Wir brauchen ___ Tisch.', ['einen', 'eine', 'ein'], 0, 'Bir masaya ihtiyacımız var.'),
    translate('Şemsiyeyi unuttum.', ['Ich habe den Regenschirm vergessen.', 'Ich habe der Regenschirm vergessen.', 'Ich bin den Regenschirm vergessen.'], 0),
    meaning('Ich kann mein Handy nicht finden.', ['Telefonumu bulamıyorum.', 'Telefonum çalışmıyor.', 'Telefonumu kaybetmedim.'], 0),
    pick('`verlieren` ne demek?', ['kaybetmek', 'bulmak', 'unutmak'], 0, { lang: 'tr' }),
    compare(['Sie sucht ihren Schlüssel.', 'Sie sucht ihr Schlüssel.'], 0),
    typeIn('Almanca yaz: gözlük', ['Brille', 'die Brille'], { tr: 'gözlük' }),
  ),
  summary: [
    'Akkusativ = **neyi? kimi?** (Türkçedeki -i hâli)',
    'Sadece `der` değişir: `der` → `den`, `ein` → `einen`, `kein` → `keinen`, `mein` → `meinen`',
    '`die`, `das` ve çoğul aynı kalır · `Ich habe meinen Schlüssel verloren.`',
  ],
});

// ---------------------------------------------------------------------------
const dativ = lesson({
  id: 'a2-dativ',
  title: 'Dativ: dem, der, einem',
  goal: '“Kime?” sorusunun cevabını söylemeyi öğreneceksin: `Ich gebe dem Kind Wasser.`',
  intro: ['Çocuğa su vermek, komşuya yardım etmek, kızına hediye almak… Bu cümlelerde “kime?” sorusu var.', 'Bu derste Almancada “kime?” sorusunun cevabını öğreneceksin: **Dativ**.'],
  words: [
    verb('geben', 'geben', 'vermek', { ok: 'geebın', forms: ['gebe', 'gibst', 'gibt', 'gegeben'] }),
    verb('schenken', 'schenken', 'hediye etmek', { ok: 'şenkın', forms: ['schenke', 'schenkst', 'schenkt', 'geschenkt'] }),
    verb('zeigen', 'zeigen', 'göstermek', { ok: 'tsaygın', forms: ['zeige', 'zeigst', 'zeigt', 'gezeigt'] }),
    verb('gehoeren', 'gehören', 'ait olmak', { ok: 'gehöörın', forms: ['gehört'] }),
    verb('schmecken', 'schmecken', 'tadı güzel olmak / hoşa gitmek (yemek)', { ok: 'şmekın', forms: ['schmeckt'] }),
    noun('geschenk', 'das', 'Geschenk', 'hediye', { ok: 'geşenk', em: '🎁', pl: 'Geschenke' }),
    noun('nachbar', 'der', 'Nachbar', 'komşu (erkek)', { ok: 'nahbaar', pl: 'Nachbarn' }),
    noun('geburtstag', 'der', 'Geburtstag', 'doğum günü', { ok: 'geburtstaak', pl: 'Geburtstage' }),
  ],
  known: ['Kindern', 'meiner', 'Nachbarin', 'wem', 'einem', 'einer', 'gefallen'],
  reuse: ['helfen', 'bringen', 'mann', 'frau', 'kind'],
  skills: [{ id: 'a2-dativ', title: 'Dativ (kime?)', type: 'grammar' }],
  explain: [
    {
      title: 'Kime? – Dativ',
      text: [
        'Türkçede “kime?” sorusunun cevabı **-e hâlindedir**: çocuğ**a** su veriyorum, komşu**ya** yardım ediyorum.',
        'Almancada bunun adı **Dativ**. Yine artikel değişir.',
      ],
      pairs: [
        { tr: 'Çocuğa su veriyorum.', de: 'Ich gebe {dem} Kind Wasser.' },
        { tr: 'Kadına yardım ediyorum.', de: 'Ich helfe {der} Frau.' },
        { tr: 'Adama bir hediye veriyorum.', de: 'Ich gebe {dem} Mann ein Geschenk.' },
      ],
      tip: 'Soru kelimesi: `Wem?` = Kime? – `Wem gibst du das Geschenk?` = Hediyeyi kime veriyorsun?',
    },
    {
      title: 'Dativ’de artikeller',
      table: {
        head: ['ne?', 'kime? (Dativ)'],
        rows: [
          ['der Mann', 'dem Mann'],
          ['die Frau', 'der Frau'],
          ['das Kind', 'dem Kind'],
          ['die Kinder', 'den Kindern'],
          ['ein Mann', 'einem Mann'],
          ['eine Frau', 'einer Frau'],
        ],
        deCols: [0, 1],
      },
      tip: 'Kısa kural: **der → dem**, **die → der**, **das → dem**. Çoğulda `den` ve sona **-n**: `den Kindern`.',
      warn: 'Dikkat: Dativ’de `die` → `der` olur! `Ich helfe der Frau.`',
    },
    {
      title: 'Dativ ile kullanılan fiiller',
      text: ['Bazı fiillerden sonra hep Dativ gelir: `helfen`, `gehören`, `schmecken`, `gefallen`.'],
      examples: [
        { de: 'Ich helfe meiner Nachbarin.', tr: 'Komşuma yardım ediyorum.' },
        { de: 'Das Auto gehört dem Mann.', tr: 'Araba adama ait.' },
        { de: 'Das Essen schmeckt dem Kind.', tr: 'Yemek çocuğun hoşuna gidiyor.' },
      ],
    },
    {
      title: 'Kime + neyi',
      text: ['`geben`, `schenken`, `zeigen`, `bringen` ile iki şey söylenir: **kime** (Dativ) ve **neyi** (Akkusativ).'],
      examples: [
        { de: 'Ich schenke meiner Tochter ein Buch.', tr: 'Kızıma bir kitap hediye ediyorum.' },
        { de: 'Er zeigt dem Arzt das Rezept.', tr: 'O doktora reçeteyi gösteriyor.' },
      ],
      tip: 'Genelde önce **kime**, sonra **neyi**: `dem Kind` + `Wasser`.',
    },
  ],
  practice: ex(
    gap('Ich gebe ___ Kind Wasser.', ['dem', 'den', 'der'], 0, 'Çocuğa su veriyorum.'),
    gap('Ich helfe ___ Frau.', ['der', 'die', 'dem'], 0, 'Kadına yardım ediyorum.'),
    gap('Er schenkt ___ Mann ein Buch.', ['dem', 'der', 'den'], 0, 'O adama bir kitap hediye ediyor.'),
    gap('Das Haus gehört ___ Familie.', ['der', 'die', 'dem'], 0, 'Ev aileye ait.'),
    gap('Wir helfen ___ Kindern.', ['den', 'dem', 'der'], 0, 'Çocuklara yardım ediyoruz.'),
    meaning('Das Essen schmeckt mir.', ['Yemeği beğendim.', 'Yemek yapıyorum.', 'Yemek bana ait.'], 0),
    meaning('Wem gehört die Tasche?', ['Çanta kimin?', 'Çanta nerede?', 'Çanta kaç para?'], 0),
    situation('Komşunun ağır bir çantası var. Yardım etmek istiyorsun.', ['Kann ich Ihnen helfen?', 'Kann ich Sie helfen?', 'Kann ich Ihr helfen?'], 0),
    compare(['Ich helfe der Frau.', 'Ich helfe die Frau.'], 0, { why: '`helfen` + Dativ: `die Frau` → `der Frau`.' }),
    match('Eşleştir.', [
      ['der Mann', { de: 'dem Mann' }],
      ['die Frau', { de: 'der Frau' }],
      ['das Kind', { de: 'dem Kind' }],
      ['die Kinder', { de: 'den Kindern' }],
    ]),
    order('Ich schenke meiner Tochter ein Buch.', 'Kızıma bir kitap hediye ediyorum.'),
    err('Ich gebe der Kind ein Geschenk.', 2, 'dem', 'Çocuğa bir hediye veriyorum.', '`das Kind` → `dem Kind`.'),
    read(
      { title: 'Doğum günü', text: ['Morgen hat Elif Geburtstag.', 'Ihre Mutter schenkt der Tochter ein Buch.', 'Ihr Bruder gibt Elif eine Tasche.', 'Die Tasche gefällt Elif sehr.'] },
      [
        { q: 'Yarın ne var?', opts: ['Elif’in doğum günü', 'Bayram', 'Elif’in düğünü'], a: 0 },
        { q: 'Annesi Elif’e ne hediye ediyor?', opts: ['Bir kitap', 'Bir çanta', 'Bir telefon'], a: 0 },
        { q: 'Çanta kimden?', opts: ['Erkek kardeşinden', 'Annesinden', 'Babasından'], a: 0 },
      ],
    ),
    typeIn('Boşluğa dem veya der yaz.', ['der'], { de: 'Ich helfe ___ Nachbarin.', tr: 'Komşuma (kadın) yardım ediyorum.' }),
  ),
  review: ex(
    tf('Das Buch gehört dem Kind.', true, { tr: 'Kitap çocuğa ait.' }),
    gap('Wir zeigen ___ Arzt das Rezept.', ['dem', 'den', 'der'], 0, 'Doktora reçeteyi gösteriyoruz.'),
  ),
  test: ex(
    gap('Er hilft ___ Mann.', ['dem', 'den', 'der'], 0, 'O adama yardım ediyor.'),
    translate('Çocuğa su veriyorum.', ['Ich gebe dem Kind Wasser.', 'Ich gebe das Kind Wasser.', 'Ich gebe der Kind Wasser.'], 0),
    meaning('Wem gehört das Handy?', ['Telefon kimin?', 'Telefon nerede?', 'Kimin telefonu yok?'], 0),
    pick('Dativ’de `die Frau` ne olur?', ['der Frau', 'dem Frau', 'den Frau'], 0),
    compare(['Ich schenke meiner Mutter ein Buch.', 'Ich schenke meine Mutter ein Buch.'], 0),
    typeIn('Almanca yaz: hediye', ['Geschenk', 'das Geschenk'], { tr: 'hediye' }),
  ),
  summary: [
    'Dativ = **kime?** (Türkçedeki -e hâli) · `Wem?` = Kime?',
    '**der → dem**, **die → der**, **das → dem**, çoğul → `den …n` · `ein` → `einem`, `eine` → `einer`',
    '`helfen`, `gehören`, `schmecken`, `gefallen` + Dativ · `Ich schenke meiner Tochter ein Buch.`',
  ],
});

// ---------------------------------------------------------------------------
const pronomen = lesson({
  id: 'a2-pronomen',
  title: 'mich, mir, dich, dir',
  goal: '“beni, bana, seni, sana” gibi zamirleri Almanca söylemeyi öğreneceksin.',
  intro: ['Bana yardım edebilir misin? Seni yarın ararım. Nasılsın?', 'Bu cümlelerde kişi zamirleri değişir: ben → beni → bana. Almancada da öyle.'],
  words: [
    other('mich', 'mich', 'beni', { ok: 'mih' }),
    other('mir', 'mir', 'bana', { ok: 'miir' }),
    other('dich', 'dich', 'seni', { ok: 'dih' }),
    other('dir', 'dir', 'sana', { ok: 'diir' }),
    other('ihn', 'ihn', 'onu (erkek / der)', { ok: 'iin' }),
    other('ihm', 'ihm', 'ona (erkek / der)', { ok: 'iim' }),
    other('ihnen', 'ihnen', 'onlara', { ok: 'iinın' }),
  ],
  reuse: ['ich', 'du', 'er', 'helfen'],
  skills: [{ id: 'a2-pronomen', title: 'Zamirlerin hâlleri (mich, mir …)', type: 'grammar' }],
  explain: [
    {
      title: 'ben → beni → bana',
      text: ['Türkçede zamirler değişir: **ben** → **beni** → **bana**.', 'Almancada da öyle: `ich` → `mich` (beni, Akkusativ) → `mir` (bana, Dativ).'],
      table: {
        head: ['kim?', 'beni / onu … (Akkusativ)', 'bana / ona … (Dativ)'],
        rows: [
          ['ich', 'mich', 'mir'],
          ['du', 'dich', 'dir'],
          ['er', 'ihn', 'ihm'],
          ['sie', 'sie', 'ihr'],
          ['wir', 'uns', 'uns'],
          ['ihr', 'euch', 'euch'],
          ['sie / Sie', 'sie / Sie', 'ihnen / Ihnen'],
        ],
        deCols: [0, 1, 2],
      },
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Siehst du mich?', tr: 'Beni görüyor musun?' },
        { de: 'Kannst du mir helfen?', tr: 'Bana yardım edebilir misin?' },
        { de: 'Ich rufe dich morgen an.', tr: 'Yarın seni ararım.' },
        { de: 'Ich gebe dir das Buch.', tr: 'Kitabı sana veriyorum.' },
        { de: 'Wo ist Ali? Ich sehe ihn nicht.', tr: 'Ali nerede? Onu görmüyorum.' },
        { de: 'Ali ist krank. Ich helfe ihm.', tr: 'Ali hasta. Ona yardım ediyorum.' },
      ],
    },
    {
      title: 'Çok kullanılan kalıplar',
      examples: [
        { de: 'Wie geht es dir?', tr: 'Nasılsın?' },
        { de: 'Das gefällt mir.', tr: 'Bunu beğendim.' },
        { de: 'Das gehört mir.', tr: 'Bu benim.' },
      ],
      tip: '`Wie geht es Ihnen?` (kibar) – `Wie geht es dir?` (samimi). İkisi de Dativ!',
    },
  ],
  practice: ex(
    gap('Kannst du ___ helfen?', ['mir', 'mich', 'ich'], 0, 'Bana yardım edebilir misin?'),
    gap('Ich rufe ___ morgen an.', ['dich', 'dir', 'du'], 0, 'Yarın seni ararım.'),
    gap('Ich gebe ___ das Buch.', ['dir', 'dich', 'du'], 0, 'Kitabı sana veriyorum.'),
    gap('Wo ist Ali? Ich sehe ___ nicht.', ['ihn', 'ihm', 'er'], 0, 'Ali nerede? Onu görmüyorum.'),
    gap('Ali ist krank. Ich helfe ___.', ['ihm', 'ihn', 'er'], 0, 'Ali hasta. Ona yardım ediyorum.'),
    meaning('Wie geht es dir?', ['Nasılsın?', 'Nereye gidiyorsun?', 'Sana ne oldu?'], 0),
    meaning('Das gehört mir.', ['Bu benim.', 'Bunu beğendim.', 'Bu bana uymuyor.'], 0),
    situation('Arkadaşına nasıl olduğunu sor.', ['Wie geht es dir?', 'Wie geht es dich?', 'Wie geht es du?'], 0),
    compare(['Siehst du mich?', 'Siehst du mir?'], 0),
    match('Eşleştir.', [
      ['mich', 'beni'],
      ['mir', 'bana'],
      ['dich', 'seni'],
      ['dir', 'sana'],
    ]),
    order('Kannst du mir bitte helfen?', 'Bana lütfen yardım edebilir misin?'),
    err('Ich rufe dir morgen an.', 2, 'dich', 'Yarın seni ararım.', '`anrufen` + Akkusativ: `dich`.'),
    read(
      {
        dialog: [
          { who: 'Emre', de: 'Hallo Oma! Wie geht es dir?' },
          { who: 'Oma', de: 'Gut, danke. Kannst du mir helfen? Mein Handy geht nicht.' },
          { who: 'Emre', de: 'Ja, natürlich. Ich komme morgen und helfe dir.' },
          { who: 'Oma', de: 'Danke! Ich koche dir Fisch.' },
        ],
      },
      [
        { q: 'Büyükannenin sorunu ne?', opts: ['Telefonu çalışmıyor', 'Hasta', 'Anahtarını kaybetti'], a: 0 },
        { q: 'Emre ne zaman geliyor?', opts: ['Yarın', 'Bugün', 'Pazar günü'], a: 0 },
        { q: 'Büyükanne Emre’ye ne pişirecek?', opts: ['Balık', 'Et', 'Pilav'], a: 0 },
      ],
    ),
    typeIn('Boşluğa mich veya mir yaz.', ['mir'], { de: 'Das Essen schmeckt ___.', tr: 'Yemeği beğendim.' }),
  ),
  review: ex(
    tf('Ich helfe dir.', true, { tr: 'Sana yardım ediyorum.' }),
    gap('Wir besuchen ___ am Sonntag.', ['euch', 'ihr', 'du'], 0, 'Pazar günü sizi ziyaret ediyoruz.'),
  ),
  test: ex(
    gap('Gefällt ___ das Kleid?', ['dir', 'dich', 'du'], 0, 'Elbiseyi beğendin mi?'),
    translate('Beni anlıyor musun?', ['Verstehst du mich?', 'Verstehst du mir?', 'Verstehst du ich?'], 0),
    gap('Das ist mein Bruder. Ich rufe ___ heute an.', ['ihn', 'ihm', 'er'], 0, 'Bu erkek kardeşim. Onu bugün arıyorum.'),
    meaning('Kannst du mir helfen?', ['Bana yardım edebilir misin?', 'Sana yardım edebilir miyim?', 'Ona yardım edebilir misin?'], 0),
    pick('`dir` ne demek?', ['sana', 'seni', 'bana'], 0, { lang: 'tr' }),
    typeIn('Boşluğa dich veya dir yaz.', ['dich'], { de: 'Ich besuche ___ morgen.', tr: 'Yarın seni ziyaret ediyorum.' }),
  ),
  summary: [
    '`ich` → `mich` (beni) / `mir` (bana) · `du` → `dich` (seni) / `dir` (sana)',
    '`er` → `ihn` (onu) / `ihm` (ona) · `wir` → `uns` · `ihr` → `euch` · `Sie` → `Sie` / `Ihnen`',
    '`Wie geht es dir?` · `Kannst du mir helfen?` · `Das gefällt mir.`',
  ],
});

// ---------------------------------------------------------------------------
const possessiv = lesson({
  id: 'a2-possessiv',
  title: 'meinen, meinem …',
  goal: '“bizim, sizin” demeyi ve `mein`, `dein` … kelimelerinin hâllerini öğreneceksin.',
  intro: ['Oğlumu ziyaret ediyorum, kızıma yardım ediyorum, torunumuza hediye alıyoruz…', 'Bu derste aile kelimeleriyle iyelik kelimelerinin hâllerini öğreneceksin.'],
  words: [
    other('unser', 'unser', 'bizim', { ok: 'unzır' }),
    other('euer', 'euer', 'sizin', { ok: 'oyır' }),
    noun('ehemann', 'der', 'Ehemann', 'koca / eş', { ok: 'eeıman', pl: 'Ehemänner', cat: 'aile' }),
    noun('ehefrau', 'die', 'Ehefrau', 'karı / eş', { ok: 'eeıfrau', pl: 'Ehefrauen', cat: 'aile' }),
    noun('schwiegertochter', 'die', 'Schwiegertochter', 'gelin', { ok: 'şviigırtohtır', pl: 'Schwiegertöchter', cat: 'aile' }),
    noun('schwiegersohn', 'der', 'Schwiegersohn', 'damat', { ok: 'şviigırzoon', pl: 'Schwiegersöhne', cat: 'aile' }),
    noun('hochzeit', 'die', 'Hochzeit', 'düğün', { ok: 'hohtsayt', em: '💒', pl: 'Hochzeiten' }),
  ],
  known: ['meinem', 'meiner', 'seinem', 'seiner', 'seinen', 'ihrem', 'ihrer', 'ihren', 'unsere', 'unseren', 'unserem', 'unserer', 'eure', 'euren'],
  reuse: ['mein', 'meine', 'sohn', 'tochter', 'enkel'],
  gen: { article: true },
  skills: [{ id: 'a2-possessiv', title: 'İyelik kelimeleri: meinen, meinem, meiner', type: 'grammar' }],
  explain: [
    {
      title: 'Kimin?',
      table: {
        head: ['kim?', 'kimin?'],
        rows: [
          ['ich', 'mein'],
          ['du', 'dein'],
          ['er', 'sein'],
          ['sie', 'ihr'],
          ['wir', 'unser'],
          ['ihr', 'euer'],
          ['Sie', 'Ihr'],
        ],
        deCols: [0, 1],
      },
      tip: '`die` kelimelerde ve çoğulda sona **-e**: `unsere Tochter`, `eure Kinder`.',
    },
    {
      title: 'neyi? kime?',
      text: ['`mein`, `dein`, `unser` … de artikel gibi değişir.'],
      table: {
        head: ['', 'der', 'die', 'das'],
        rows: [
          ['ne?', 'mein Sohn', 'meine Tochter', 'mein Kind'],
          ['neyi?', 'meinen Sohn', 'meine Tochter', 'mein Kind'],
          ['kime?', 'meinem Sohn', 'meiner Tochter', 'meinem Kind'],
        ],
        deCols: [1, 2, 3],
      },
      tip: 'Sonlar artikel gibi: `dem` → `meinem`, `der` → `meiner`, `den` → `meinen`.',
    },
    {
      title: 'Ailemle',
      examples: [
        { de: 'Ich besuche meinen Sohn.', tr: 'Oğlumu ziyaret ediyorum.' },
        { de: 'Ich helfe meiner Schwiegertochter.', tr: 'Gelinime yardım ediyorum.' },
        { de: 'Wir schenken unserem Enkel ein Fahrrad.', tr: 'Torunumuza bir bisiklet hediye ediyoruz.' },
        { de: 'Ist das euer Auto?', tr: 'Bu sizin arabanız mı?' },
        { de: 'Unsere Hochzeit war im Mai.', tr: 'Düğünümüz mayıstaydı.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich besuche ___ Sohn.', ['meinen', 'meinem', 'meiner'], 0, 'Oğlumu ziyaret ediyorum.'),
    gap('Ich helfe ___ Tochter.', ['meiner', 'meinen', 'meinem'], 0, 'Kızıma yardım ediyorum.'),
    gap('Er gibt ___ Kind Wasser.', ['seinem', 'seinen', 'seiner'], 0, 'O çocuğuna su veriyor.'),
    gap('Das ist ___ Haus.', ['unser', 'unsere', 'unseren'], 0, 'Bu bizim evimiz.'),
    gap('Ist das ___ Auto?', ['euer', 'eure', 'euren'], 0, 'Bu sizin arabanız mı?'),
    meaning('Wir schenken unserem Enkel ein Fahrrad.', ['Torunumuza bir bisiklet hediye ediyoruz.', 'Torunumuz bize bir bisiklet veriyor.', 'Torunumuzun bisikleti var.'], 0),
    meaning('Meine Schwiegertochter heißt Elif.', ['Gelinimin adı Elif.', 'Kızımın adı Elif.', 'Damadımın adı Elif.'], 0),
    situation('Biri arabanın sizin olup olmadığını soruyor. Evet, sizin.', ['Ja, das ist unser Auto.', 'Ja, das ist euer Auto.', 'Ja, das ist unsere Auto.'], 0),
    compare(['Ich helfe meiner Mutter.', 'Ich helfe meine Mutter.'], 0),
    match('Eşleştir.', [
      ['der Ehemann', 'koca / eş'],
      ['die Ehefrau', 'karı / eş'],
      ['die Schwiegertochter', 'gelin'],
      ['der Schwiegersohn', 'damat'],
    ]),
    order('Ich rufe meinen Schwiegersohn an.', 'Damadımı arıyorum.'),
    err('Ich gebe meine Sohn das Geld.', 2, 'meinem', 'Oğluma parayı veriyorum.', 'kime? → Dativ: `meinem Sohn`.'),
    read(
      {
        title: 'Ailem',
        text: ['Ich heiße Hatice.', 'Mein Ehemann heißt Ali.', 'Unser Sohn wohnt mit seiner Frau in Köln.', 'Unsere Schwiegertochter ist Lehrerin.', 'Am Sonntag besuchen wir unseren Sohn und unsere Enkel.'],
      },
      [
        { q: 'Hatice’nin eşinin adı ne?', opts: ['Ali', 'Murat', 'Hasan'], a: 0 },
        { q: 'Oğulları nerede oturuyor?', opts: ['Köln’de', 'Berlin’de', 'Türkiye’de'], a: 0 },
        { q: 'Gelinleri ne iş yapıyor?', opts: ['Öğretmen', 'Doktor', 'Satıcı'], a: 0 },
        { q: 'Pazar günü ne yapıyorlar?', opts: ['Oğullarını ve torunlarını ziyaret ediyorlar', 'Alışverişe gidiyorlar', 'Türkiye’ye uçuyorlar'], a: 0 },
      ],
    ),
    typeIn('Boşluğa meinen, meinem veya meiner yaz.', ['meinem'], { de: 'Ich helfe ___ Mann.', tr: 'Kocama yardım ediyorum.' }),
  ),
  review: ex(
    tf('Das ist unsere Wohnung.', true, { tr: 'Bu bizim dairemiz.' }),
    gap('Wir besuchen ___ Tochter.', ['unsere', 'unserer', 'unserem'], 0, 'Kızımızı ziyaret ediyoruz.'),
  ),
  test: ex(
    gap('Sie schenkt ___ Mann ein Hemd.', ['ihrem', 'ihren', 'ihrer'], 0, 'O kocasına bir gömlek hediye ediyor.'),
    translate('Bu sizin çocuğunuz mu?', ['Ist das euer Kind?', 'Ist das eure Kind?', 'Ist das euren Kind?'], 0),
    meaning('Unsere Hochzeit war im Juni.', ['Düğünümüz hazirandaydı.', 'Düğünümüz haziranda olacak.', 'Haziranda bir düğüne gittik.'], 0),
    pick('`die Schwiegertochter` ne demek?', ['gelin', 'damat', 'torun'], 0, { lang: 'tr' }),
    compare(['Er besucht seinen Vater.', 'Er besucht seinem Vater.'], 0),
    typeIn('Almanca yaz: bizim (der / das kelimelerle)', ['unser'], { tr: 'bizim' }),
  ),
  summary: [
    '`wir` → `unser` (bizim), `ihr` → `euer` (sizin), `Sie` → `Ihr` (sizin, kibar)',
    'neyi?: `meinen Sohn` · kime?: `meinem Sohn`, `meiner Tochter`, `meinem Kind`',
    '`der Ehemann`, `die Ehefrau`, `die Schwiegertochter`, `der Schwiegersohn`, `die Hochzeit`',
  ],
});

export const A2_CH3: ChapterDef = {
  id: 'a2-3',
  title: 'Akkusativ ve Dativ',
  description: 'Almancanın hâlleri: neyi? kime? – zamirler ve iyelik kelimeleri.',
  topics: [{ id: 'a2-3-1', title: 'Hâller', lessons: [akkusativ, dativ, pronomen, possessiv] }],
};
