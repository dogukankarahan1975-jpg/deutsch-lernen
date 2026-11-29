// B1 – Bölüm 8: Görüş bildirmek (Meinung, Vor- und Nachteile, Gründe und Entscheidungen)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const meinung = lesson({
  id: 'b1-meinung',
  title: 'Fikrini söylemek',
  goal: 'Fikrini kibarca söylemeyi öğreneceksin: `Ich finde, dass …` · `Meiner Meinung nach …` · `Ich bin dafür / dagegen.`',
  intro: [
    '“Bence …”, “Bana göre …”, “Katılıyorum / katılmıyorum.” – Bunları günlük hayatta çok söyleriz.',
    'Bu derste fikrini söylemek, birine katılmak ve kibarca karşı çıkmak için en önemli kalıpları öğreneceksin.',
  ],
  words: [
    noun('meinung', 'die', 'Meinung', 'fikir, görüş', { pl: 'Meinungen', ok: 'maynung' }),
    phrase('meiner-meinung-nach', 'Meiner Meinung nach …', 'Bana göre …', { ok: 'mayner maynung naah' }),
    phrase('das-stimmt', 'Das stimmt.', 'Bu doğru.', { ok: 'das ştimt' }),
    phrase('da-hast-du-recht', 'Da hast du recht.', 'Bu konuda haklısın.', { ok: 'daa hast duu reht' }),
    phrase('ich-sehe-das-anders', 'Ich sehe das anders.', 'Ben farklı düşünüyorum.', { ok: 'ih zeee das andırs' }),
    phrase('ich-bin-dafuer', 'Ich bin dafür.', 'Bundan yanayım.', { ok: 'ih bin daafüür' }),
    phrase('ich-bin-dagegen', 'Ich bin dagegen.', 'Buna karşıyım.', { ok: 'ih bin daageegın' }),
  ],
  reuse: ['finden', 'glauben', 'denken', 'dass'],
  skills: [{ id: 'meinung', title: 'Fikir bildirmek, katılmak, karşı çıkmak', type: 'communication' }],
  explain: [
    {
      title: 'Bence …',
      text: ['Fikrini söylemenin en kolay yolları – `dass` ile **fiil en sonda**:'],
      examples: [
        { de: 'Ich finde, dass Deutsch schwer ist.', tr: 'Bence Almanca zor.' },
        { de: 'Ich glaube, dass er recht hat.', tr: 'Bence o haklı.' },
        { de: 'Ich denke, dass das richtig ist.', tr: 'Bence bu doğru.' },
      ],
      tip: '`dass` olmadan da olur: `Ich finde, Deutsch ist schwer.` – o zaman normal sıra.',
    },
    {
      title: '`Meiner Meinung nach …`',
      text: ['`Meiner Meinung nach` cümlenin başında durur, sonra **hemen fiil** gelir:'],
      pairs: [{ tr: 'Bana göre bu çok pahalı.', de: 'Meiner Meinung nach {ist} das zu teuer.' }],
      examples: [
        { de: 'Was ist deine Meinung?', tr: 'Senin fikrin ne?' },
        { de: 'Was meinen Sie?', tr: 'Siz ne düşünüyorsunuz?' },
      ],
    },
    {
      title: 'Katılmak – katılmamak',
      table: {
        head: ['katılıyorum', 'katılmıyorum'],
        rows: [
          ['Das stimmt.', 'Das stimmt nicht.'],
          ['Da hast du recht.', 'Ich sehe das anders.'],
          ['Ich bin dafür.', 'Ich bin dagegen.'],
        ],
        deCols: [0, 1],
      },
      tip: 'Kibarca karşı çıkmak: `Ich sehe das anders.` ya da `Ja, aber …`',
    },
    {
      title: 'Bir tartışma',
      examples: [
        { de: 'Ali: Ich finde, Kinder sollten kein Handy haben.', tr: 'Ali: Bence çocukların cep telefonu olmamalı.' },
        { de: 'Elif: Da hast du recht.', tr: 'Elif: Bu konuda haklısın.' },
        { de: 'Murat: Ich sehe das anders. Ein Handy ist praktisch.', tr: 'Murat: Ben farklı düşünüyorum. Cep telefonu kullanışlı.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich finde, dass Deutsch schwer ___.', ['ist', 'sind', 'bin'], 0, 'Bence Almanca zor.'),
    gap('Meiner Meinung nach ___ das zu teuer.', ['ist', 'sein', 'bin'], 0, 'Bana göre bu çok pahalı.'),
    gap('Das ___. Du hast recht.', ['stimmt', 'ist', 'hat'], 0, 'Bu doğru. Haklısın.'),
    gap('Ich bin ___. Das finde ich gut.', ['dafür', 'dagegen', 'darüber'], 0, 'Bundan yanayım. Bunu iyi buluyorum.'),
    meaning('Meiner Meinung nach ist das zu teuer.', ['Bana göre bu çok pahalı.', 'Bunu pahalı olmasına rağmen aldım.', 'Bana göre bu ucuz.'], 0),
    meaning('Ich sehe das anders.', ['Ben farklı düşünüyorum.', 'Ben de aynı fikirdeyim.', 'Bunu göremiyorum.'], 0),
    meaning('Was meinen Sie?', ['Siz ne düşünüyorsunuz?', 'Siz ne yapıyorsunuz?', 'Siz kimsiniz?'], 0),
    pick('Katılmıyorsun. Kibarca ne dersin?', ['Ich sehe das anders.', 'Das stimmt.', 'Ich bin dafür.'], 0),
    situation('Komşun “Bence bu kira çok yüksek” diyor. Sen de aynı fikirdesin.', ['Da hast du recht.', 'Ich sehe das anders.', 'Ich bin dagegen.'], 0),
    compare(['Ich finde, dass das gut ist.', 'Ich finde, dass das ist gut.'], 0, { why: '`dass` → fiil en sonda.' }),
    compare(['Meiner Meinung nach ist das richtig.', 'Meiner Meinung nach das ist richtig.'], 0, { why: '`Meiner Meinung nach` → sonra hemen fiil.' }),
    translate('Senin fikrin ne?', ['Was ist deine Meinung?', 'Was ist dein Meinung?', 'Wie ist deine Meinung was?'], 0),
    match('Eşleştir.', [
      ['Das stimmt.', 'Bu doğru.'],
      ['Ich bin dagegen.', 'Buna karşıyım.'],
      ['Da hast du recht.', 'Haklısın.'],
      ['Meinung', 'fikir'],
    ]),
    order('Meiner Meinung nach ist Deutsch nicht schwer.', 'Bana göre Almanca zor değil.'),
    err('Ich bin dafür, aber mein Mann ist dafür.', 7, 'dagegen', 'Ben bundan yanayım ama kocam karşı.', 'Zıt fikir: `dafür` ↔ `dagegen`.'),
    read({ title: 'Forum: Çocuklar ve cep telefonu', text: ['Frage: Sollen Kinder ein Handy haben?', 'Ayşe (45): Ich bin dagegen. Kinder sollen im Garten spielen.', 'Peter (38): Ich sehe das anders. Mit einem Handy kann mein Sohn mich immer anrufen.', 'Hatice (60): Meiner Meinung nach ist ein Handy ab 12 Jahren gut.', 'Ali (50): Da hast du recht, Hatice!'] }, [
      { q: 'Ayşe ne düşünüyor?', opts: ['Çocukların cep telefonu olmamalı', 'Çocukların cep telefonu olmalı', 'Fikri yok'], a: 0 },
      { q: 'Peter neden cep telefonundan yana?', opts: ['Oğlu onu her zaman arayabilsin diye', 'Oğlu oyun oynasın diye', 'Ucuz olduğu için'], a: 0 },
      { q: 'Ali kimin fikrine katılıyor?', opts: ['Hatice’nin', 'Ayşe’nin', 'Peter’in'], a: 0 },
    ]),
    typeIn('Boşluğa dafür veya dagegen yaz.', ['dagegen'], { de: 'Ich finde das nicht gut. Ich bin ___.', tr: 'Bunu iyi bulmuyorum. Buna karşıyım.' }),
  ),
  review: ex(
    tf('Ich sehe das anders.', true, { tr: 'Ben farklı düşünüyorum.' }),
    gap('Meiner ___ nach ist das richtig.', ['Meinung', 'Meinungen', 'Mein'], 0, 'Bana göre bu doğru.'),
  ),
  test: ex(
    gap('Ich glaube, dass du recht ___.', ['hast', 'hat', 'haben'], 0, 'Bence haklısın.'),
    meaning('Da hast du recht.', ['Bu konuda haklısın.', 'Orada değil, burada.', 'Haklı değilsin.'], 0),
    translate('Bana göre bu çok pahalı.', ['Meiner Meinung nach ist das zu teuer.', 'Meiner Meinung nach das ist zu teuer.', 'Mein Meinung ist das zu teuer.'], 0),
    situation('Arkadaşın bir şey söyledi ve bu doğru. Ne dersin?', ['Das stimmt.', 'Das stimmt nicht.', 'Ich bin dagegen.'], 0),
    pick('`Ich bin dafür.` ne demek?', ['Bundan yanayım.', 'Buna karşıyım.', 'Bunun için buradayım.'], 0, { lang: 'tr' }),
    typeIn('Boşluğa doğru kelimeyi yaz.', ['stimmt'], { de: 'Das ___ nicht!', tr: 'Bu doğru değil!' }),
  ),
  summary: [
    'Bence: `Ich finde / glaube / denke, dass …` (fiil sonda) · `Meiner Meinung nach ist …` (hemen fiil)',
    'Katılıyorum: `Das stimmt.` · `Da hast du recht.` · `Ich bin dafür.`',
    'Katılmıyorum: `Das stimmt nicht.` · `Ich sehe das anders.` · `Ich bin dagegen.` · `Was meinen Sie?`',
  ],
});

// ---------------------------------------------------------------------------
const vorNachteile = lesson({
  id: 'b1-vor-nachteile',
  title: 'Avantaj ve dezavantaj',
  goal: 'Bir konunun iyi ve kötü yanlarını anlatmayı öğreneceksin: `Der Vorteil ist, dass …` · `einerseits …, andererseits …`',
  intro: [
    'Şehirde mi yaşamak daha iyi, köyde mi? Araba mı, otobüs mü? Her şeyin iyi ve kötü yanları vardır.',
    'Bu derste avantajları ve dezavantajları anlatmayı ve karşılaştırmayı öğreneceksin.',
  ],
  words: [
    noun('vorteil', 'der', 'Vorteil', 'avantaj, iyi yanı', { pl: 'Vorteile', ok: 'fortayl' }),
    noun('nachteil', 'der', 'Nachteil', 'dezavantaj, kötü yanı', { pl: 'Nachteile', ok: 'naahtayl' }),
    phrase('einerseits-andererseits', 'einerseits …, andererseits …', 'bir yandan …, öte yandan …', { ok: 'aynırzayts … andırırzayts' }),
    adv('allerdings', 'allerdings', 'ancak, yalnız', { ok: 'alırdings' }),
    noun('land', 'das', 'Land', 'kırsal, köy; ülke', { pl: 'Länder', ok: 'lant' }),
    noun('verkehr', 'der', 'Verkehr', 'trafik', { pl: '-', ok: 'ferkeer' }),
    adj('gefaehrlich', 'gefährlich', 'tehlikeli', { ok: 'gefeerlih' }),
  ],
  reuse: ['stadt', 'laut', 'ruhig', 'man', 'auto', 'fahrrad'],
  skills: [{ id: 'vor-nachteile', title: 'Avantaj ve dezavantaj anlatmak', type: 'communication' }],
  explain: [
    {
      title: '`Vorteil` ve `Nachteil`',
      examples: [
        { de: 'Der Vorteil ist, dass die Wohnung billig ist.', tr: 'Avantajı, evin ucuz olması.' },
        { de: 'Der Nachteil ist, dass sie weit weg ist.', tr: 'Dezavantajı, uzakta olması.' },
        { de: 'Ein Vorteil von der Stadt: Alles ist in der Nähe.', tr: 'Şehrin bir avantajı: her şey yakında.' },
      ],
      tip: '`Der Vorteil ist, dass …` / `Der Nachteil ist, dass …` → `dass` ile fiil en sonda.',
    },
    {
      title: 'Bir yandan …, öte yandan …',
      text: ['İki tarafı birlikte anlatırken `einerseits …, andererseits …` kullanılır. İkisinden sonra da **hemen fiil** gelir:'],
      examples: [{ de: 'Einerseits ist das Leben in der Stadt praktisch, andererseits ist es laut.', tr: 'Bir yandan şehirde hayat pratik, öte yandan gürültülü.' }],
      tip: 'Konuşurken daha kısa: `Das ist praktisch, aber laut.`',
    },
    {
      title: '`allerdings` = ancak',
      examples: [{ de: 'Die Wohnung ist schön. Allerdings ist sie teuer.', tr: 'Ev güzel. Ancak pahalı.' }],
      tip: '`allerdings` = `aber` gibidir, ama daha resmîdir. Başta durursa hemen fiil gelir: `Allerdings ist sie …`',
    },
    {
      title: 'Şehir mi, kırsal mı?',
      table: {
        head: ['', 'in der Stadt', 'auf dem Land'],
        rows: [
          ['+', 'Alles ist in der Nähe.', 'Es ist ruhig.'],
          ['–', 'Es ist laut.', 'Man braucht ein Auto.'],
        ],
        deCols: [1, 2],
      },
      tip: '`auf dem Land` = kırsalda, köyde. `das Land` aynı zamanda “ülke” demektir.',
    },
    {
      title: 'Araba mı, bisiklet mi?',
      examples: [
        { de: 'Mit dem Auto ist man schneller.', tr: 'Arabayla daha hızlı gidilir.' },
        { de: 'Allerdings gibt es in der Stadt viel Verkehr.', tr: 'Ancak şehirde trafik çok.' },
        { de: 'Fahrrad fahren ist gesund, aber im Winter ist es gefährlich.', tr: 'Bisiklete binmek sağlıklı ama kışın tehlikeli.' },
      ],
    },
  ],
  practice: ex(
    gap('Der ___ ist, dass die Wohnung billig ist.', ['Vorteil', 'Nachteil', 'Verkehr'], 0, 'Avantajı, evin ucuz olması.'),
    gap('Der Nachteil ist, dass die Wohnung weit weg ___.', ['ist', 'sind', 'sein'], 0, 'Dezavantajı, evin uzakta olması.'),
    gap('Einerseits ist die Stadt praktisch, ___ ist sie laut.', ['andererseits', 'einerseits', 'deshalb'], 0, 'Bir yandan şehir pratik, öte yandan gürültülü.'),
    gap('Das Auto ist schnell. ___ ist es teuer.', ['Allerdings', 'Einerseits', 'Deshalb'], 0, 'Araba hızlı. Ancak pahalı.'),
    meaning('Auf dem Land ist es ruhig.', ['Kırsalda sakin.', 'Şehirde sakin.', 'Kırsalda gürültülü.'], 0),
    meaning('Allerdings gibt es in der Stadt viel Verkehr.', ['Ancak şehirde trafik çok.', 'Şehirde hiç trafik yok.', 'Bu yüzden şehirde yaşıyorum.'], 0),
    meaning('Im Winter ist Fahrrad fahren gefährlich.', ['Kışın bisiklete binmek tehlikeli.', 'Kışın bisiklete binmek sağlıklı.', 'Kışın bisiklet ucuz.'], 0),
    pick('Bir şeyin **kötü yanı** Almancada ne?', ['der Nachteil', 'der Vorteil', 'die Meinung'], 0),
    compare(['Einerseits ist es billig, andererseits ist es weit.', 'Einerseits es ist billig, andererseits es ist weit.'], 0, { why: '`einerseits` / `andererseits` → sonra hemen fiil.' }),
    compare(['Der Vorteil ist, dass alles nah ist.', 'Der Vorteil ist, dass alles ist nah.'], 0),
    translate('Ev güzel. Ancak pahalı.', ['Die Wohnung ist schön. Allerdings ist sie teuer.', 'Die Wohnung ist schön. Allerdings sie ist teuer.', 'Die Wohnung ist schön. Deshalb ist sie teuer.'], 0),
    match('Eşleştir.', [
      ['Vorteil', 'avantaj'],
      ['Nachteil', 'dezavantaj'],
      ['Verkehr', 'trafik'],
      ['gefährlich', 'tehlikeli'],
    ]),
    order('Der Nachteil ist, dass die Wohnung klein ist.', 'Dezavantajı, evin küçük olması.'),
    err('Einerseits ist es ruhig, einerseits ist es weit weg.', 4, 'andererseits', 'Bir yandan sakin, öte yandan uzak.', 'İkinci kısım: `andererseits`.'),
    read({ title: 'Şehir mi, kırsal mı?', text: ['Familie Kaya wohnt seit zehn Jahren in Köln.', 'Der Vorteil: Die Schule, der Arzt und der Supermarkt sind in der Nähe.', 'Der Nachteil: Die Wohnung ist klein und teuer, und es gibt viel Verkehr.', 'Jetzt möchten sie auf das Land umziehen.', 'Einerseits ist es auf dem Land ruhig und billig.', 'Andererseits braucht man auf dem Land ein Auto.'] }, [
      { q: 'Köln’de oturmanın avantajı ne?', opts: ['Okul, doktor ve market yakında', 'Ev büyük', 'Trafik yok'], a: 0 },
      { q: 'Köln’deki evin dezavantajı ne?', opts: ['Küçük ve pahalı', 'Büyük ve ucuz', 'Çok sessiz'], a: 0 },
      { q: 'Kırsalda yaşamanın dezavantajı ne?', opts: ['Arabaya ihtiyaç var', 'Çok gürültülü', 'Çok pahalı'], a: 0 },
    ]),
    typeIn('Boşluğa Vorteil veya Nachteil yaz.', ['Nachteil'], { de: 'Der ___ ist, dass es laut ist.', tr: 'Dezavantajı, gürültülü olması.' }),
  ),
  review: ex(
    tf('Der Vorteil ist, dass alles in der Nähe ist.', true, { tr: 'Avantajı, her şeyin yakında olması.' }),
    gap('Die Wohnung ist schön. ___ ist sie teuer.', ['Allerdings', 'Einerseits', 'Deshalb'], 0, 'Ev güzel. Ancak pahalı.'),
  ),
  test: ex(
    gap('Einerseits ist es billig, ___ ist es weit weg.', ['andererseits', 'einerseits', 'deshalb'], 0, 'Bir yandan ucuz, öte yandan uzak.'),
    meaning('Der Nachteil ist, dass man ein Auto braucht.', ['Dezavantajı, arabaya ihtiyaç olması.', 'Avantajı, arabaya ihtiyaç olmaması.', 'Bir araba almak istiyorum.'], 0),
    translate('Kırsalda sakin.', ['Auf dem Land ist es ruhig.', 'In dem Land ist es laut.', 'Auf dem Land es ist ruhig.'], 0),
    compare(['Allerdings ist das gefährlich.', 'Allerdings das ist gefährlich.'], 0),
    pick('`allerdings` hangi kelimeye benzer?', ['aber', 'und', 'oder'], 0),
    typeIn('Boşluğa doğru kelimeyi yaz.', ['Vorteil'], { de: 'Der ___ ist, dass die Wohnung billig ist.', tr: 'Avantajı, evin ucuz olması.' }),
  ),
  summary: [
    '`Der Vorteil ist, dass …` = avantajı … · `Der Nachteil ist, dass …` = dezavantajı …',
    '`einerseits …, andererseits …` = bir yandan …, öte yandan … (sonra hemen fiil)',
    '`allerdings` = ancak · `auf dem Land` = kırsalda · `der Verkehr` = trafik · `gefährlich` = tehlikeli',
  ],
});

// ---------------------------------------------------------------------------
const gruende = lesson({
  id: 'b1-gruende',
  title: 'Karar ve sebep',
  goal: 'Kararlarını gerekçelendirmeyi öğreneceksin: `Ich habe mich für … entschieden.` · `Der Grund dafür ist, …` · `zum Beispiel`',
  intro: [
    'Bir karar verdiğinde insanlar “Neden?” diye sorar. İyi bir cevap üç parçadır: karar + sebep + örnek.',
    'Bu derste karar ve sebep bildiren kalıpları öğreneceksin.',
  ],
  words: [
    verb('sich-entscheiden', 'sich entscheiden', 'karar vermek', { ok: 'zih entşaydın', forms: ['entscheide', 'entscheidest', 'entscheidet', 'entschieden'] }),
    noun('entscheidung', 'die', 'Entscheidung', 'karar', { pl: 'Entscheidungen', ok: 'entşaydung' }),
    phrase('der-grund-dafuer', 'Der Grund dafür ist, …', 'Bunun sebebi …', { ok: 'deer grunt daafüür ist' }),
    phrase('zum-beispiel', 'zum Beispiel (z. B.)', 'örneğin', { ok: 'tsum bayşpiil' }),
    phrase('vor-allem', 'vor allem', 'özellikle, her şeyden önce', { ok: 'foor alım' }),
    adv('ausserdem', 'außerdem', 'ayrıca, üstelik', { ok: 'ausırdeem' }),
    other('also', 'also', 'yani, demek ki', { ok: 'alzo' }),
  ],
  reuse: ['grund', 'weil', 'stau'],
  skills: [{ id: 'gruende', title: 'Karar ve sebep açıklamak', type: 'communication' }],
  explain: [
    {
      title: 'Karar',
      examples: [
        { de: 'Ich habe mich für den Deutschkurs entschieden.', tr: 'Almanca kursuna karar verdim.' },
        { de: 'Wir haben uns gegen das Auto entschieden.', tr: 'Araba almamaya karar verdik.' },
        { de: 'Das war eine gute Entscheidung.', tr: 'Bu iyi bir karardı.' },
      ],
      tip: '`sich entscheiden für` = … -i seçmek · `sich entscheiden gegen` = … -i seçmemek',
    },
    {
      title: 'Sebep',
      examples: [
        { de: 'Ich lerne Deutsch, weil ich hier lebe.', tr: 'Almanca öğreniyorum, çünkü burada yaşıyorum.' },
        { de: 'Der Grund dafür ist, dass ich mit dem Arzt sprechen möchte.', tr: 'Bunun sebebi, doktorla konuşmak istemem.' },
        { de: 'Vor allem möchte ich Briefe verstehen.', tr: 'Özellikle mektupları anlamak istiyorum.' },
      ],
      tip: 'Bildiğin sebep kelimeleri: `weil`, `da`, `denn`, `deshalb`, `nämlich` (Bölüm 2).',
    },
    {
      title: 'Örnek ve ek bilgi',
      examples: [
        { de: 'Deutsch ist wichtig, zum Beispiel beim Arzt.', tr: 'Almanca önemli, örneğin doktorda.' },
        { de: 'Außerdem kann ich dann allein einkaufen.', tr: 'Ayrıca o zaman tek başıma alışveriş yapabilirim.' },
      ],
      tip: '`außerdem` başta durursa hemen fiil gelir: `Außerdem kann ich …` · Yazıda `zum Beispiel` kısaca `z. B.` olur.',
    },
    {
      title: 'Sonuç: `also`',
      examples: [{ de: 'Der Bus ist billiger und es gibt keinen Stau. Also nehme ich den Bus.', tr: 'Otobüs daha ucuz ve trafik sıkışıklığı yok. Yani otobüse biniyorum.' }],
      tip: '`also` = yani, demek ki. Sonra hemen fiil: `Also nehme ich …`',
    },
    {
      title: 'İyi bir cevap: 3 adım',
      table: {
        head: ['adım', 'örnek'],
        rows: [
          ['1. karar', 'Ich habe mich für den Bus entschieden.'],
          ['2. sebep', 'Der Grund dafür ist, dass er billiger ist.'],
          ['3. ek bilgi', 'Außerdem gibt es keinen Stau.'],
        ],
        deCols: [1],
      },
    },
  ],
  practice: ex(
    gap('Ich habe mich für den Kurs ___.', ['entschieden', 'entscheiden', 'entscheidet'], 0, 'Kursa karar verdim.'),
    gap('Der Grund ___ ist, dass ich hier lebe.', ['dafür', 'darauf', 'daran'], 0, 'Bunun sebebi, burada yaşamam.'),
    gap('Deutsch ist wichtig, zum ___ beim Arzt.', ['Beispiel', 'Grund', 'Vorteil'], 0, 'Almanca önemli, örneğin doktorda.'),
    gap('___ kann ich dann allein einkaufen.', ['Außerdem', 'Weil', 'Dass'], 0, 'Ayrıca o zaman tek başıma alışveriş yapabilirim.'),
    gap('Der Bus ist billiger. ___ nehme ich den Bus.', ['Also', 'Weil', 'Obwohl'], 0, 'Otobüs daha ucuz. Yani otobüse biniyorum.'),
    meaning('Das war eine gute Entscheidung.', ['Bu iyi bir karardı.', 'Bu iyi bir fikir değil.', 'Karar vermek zor.'], 0),
    meaning('Vor allem möchte ich Briefe verstehen.', ['Özellikle mektupları anlamak istiyorum.', 'Her şeyden önce mektup yazmak istiyorum.', 'Mektupları anlamıyorum.'], 0),
    meaning('Wir haben uns gegen das Auto entschieden.', ['Araba almamaya karar verdik.', 'Araba almaya karar verdik.', 'Arabayla gitmeye karar verdik.'], 0),
    pick('`z. B.` ne demek?', ['zum Beispiel – örneğin', 'zum Bahnhof – istasyona', 'zum Beispiel – bu yüzden'], 0, { lang: 'tr' }),
    compare(['Außerdem ist es billiger.', 'Außerdem es ist billiger.'], 0, { why: '`außerdem` → sonra hemen fiil.' }),
    translate('Bunun sebebi, onun daha ucuz olması.', ['Der Grund dafür ist, dass er billiger ist.', 'Der Grund dafür ist, dass er ist billiger.', 'Der Grund ist, weil billiger.'], 0),
    match('Eşleştir.', [
      ['außerdem', 'ayrıca'],
      ['also', 'yani'],
      ['vor allem', 'özellikle'],
      ['Entscheidung', 'karar'],
    ]),
    order('Ich habe mich für den Deutschkurs entschieden.', 'Almanca kursuna karar verdim.'),
    err('Ich habe mich für den Bus entscheiden.', 6, 'entschieden', 'Otobüse karar verdim.', 'Perfekt: `habe … entschieden`.'),
    read({ title: 'Neden Almanca?', text: ['Mein Name ist Zeynep. Ich bin 52 Jahre alt.', 'Letztes Jahr habe ich mich für einen Deutschkurs entschieden.', 'Der Grund dafür ist, dass ich allein zum Arzt gehen möchte.', 'Außerdem möchte ich mit meinem Enkel Deutsch sprechen.', 'Vor allem möchte ich Briefe vom Bürgeramt verstehen.', 'Das war eine gute Entscheidung!'] }, [
      { q: 'Zeynep neye karar verdi?', opts: ['Bir Almanca kursuna', 'Bir işe', 'Taşınmaya'], a: 0 },
      { q: 'Zeynep’in sebebi ne?', opts: ['Doktora tek başına gitmek istiyor', 'Para kazanmak istiyor', 'Sınava girmek istiyor'], a: 0 },
      { q: 'Zeynep özellikle neyi anlamak istiyor?', opts: ['Bürgeramt’tan gelen mektupları', 'Gazeteleri', 'Şarkıları'], a: 0 },
    ]),
    typeIn('Boşluğa also veya außerdem yaz.', ['also'], { de: 'Es regnet, ___ nehme ich den Bus.', tr: 'Yağmur yağıyor, yani otobüse biniyorum.' }),
  ),
  review: ex(
    tf('Das war eine gute Entscheidung.', true, { tr: 'Bu iyi bir karardı.' }),
    gap('Der Grund ___ ist, dass ich hier arbeite.', ['dafür', 'dagegen', 'darauf'], 0, 'Bunun sebebi, burada çalışmam.'),
  ),
  test: ex(
    gap('Wir haben ___ für die kleine Wohnung entschieden.', ['uns', 'mich', 'sich'], 0, 'Küçük eve karar verdik.'),
    gap('___ allem möchte ich Briefe verstehen.', ['Vor', 'Für', 'Mit'], 0, 'Özellikle mektupları anlamak istiyorum.'),
    meaning('Außerdem gibt es keinen Stau.', ['Ayrıca trafik sıkışıklığı yok.', 'Bu yüzden trafik sıkışıklığı var.', 'Ama trafik çok.'], 0),
    translate('Örneğin doktorda.', ['Zum Beispiel beim Arzt.', 'Zum Grund beim Arzt.', 'Also beim Arzt.'], 0),
    pick('`also` ne demek?', ['yani, demek ki', 'ayrıca', 'ancak'], 0, { lang: 'tr' }),
    typeIn('Partizip’i yaz.', ['entschieden'], { de: 'Ich habe mich für den Bus ___. (entscheiden)', tr: 'Otobüse karar verdim.' }),
  ),
  summary: [
    'Karar: `Ich habe mich für … entschieden.` · `die Entscheidung` = karar',
    'Sebep: `Der Grund dafür ist, dass …` · `vor allem` = özellikle · `zum Beispiel (z. B.)` = örneğin',
    '`außerdem` = ayrıca · `also` = yani (ikisinden sonra hemen fiil)',
  ],
});

export const B1_CH8: ChapterDef = {
  id: 'b1-8',
  title: 'Görüş bildirmek',
  description: 'Fikir söylemek, avantaj ve dezavantaj, karar ve sebepler.',
  topics: [{ id: 'b1-8-1', title: 'Görüş', lessons: [meinung, vorNachteile, gruende] }],
};
