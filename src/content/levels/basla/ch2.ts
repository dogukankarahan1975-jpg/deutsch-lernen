// Başlangıç – Bölüm 2: İlk kelimeler (Selamlaşma, kişiler, aile, ev, yiyecek, renkler, sayılar)
import type { ChapterDef } from '../../types';
import { lesson } from '../../build';
import { adj, compare, err, ex, gap, meaning, noun, num, order, phrase, pick, read, situation, tf } from '../../helpers';

// ---------------------------------------------------------------------------
const selam = lesson({
  id: 'b-selam',
  title: 'Günaydın, iyi akşamlar',
  goal: 'Günün her saatinde doğru selamı vermeyi öğreneceksin.',
  intro: [
    'Almanya’da insanlar günün saatine göre farklı selam verir. Türkçede de öyle: sabah **günaydın**, akşam **iyi akşamlar** deriz.',
    'Bu derste Almanca selamları öğreneceksin. Bunları her gün kullanabilirsin: komşuyla, doktorda, markette.',
  ],
  words: [
    phrase('guten-morgen', 'Guten Morgen', 'günaydın', { ok: 'gutın morgın', em: '🌅', cat: 'selam' }),
    phrase('guten-tag', 'Guten Tag', 'iyi günler', {
      ok: 'gutın tak',
      em: '🌞',
      cat: 'selam',
      syn: 'hello',
      note: 'Gün içinde, özellikle tanımadığın kişilere söylenir: doktorda, markette, resmî dairede.',
    }),
    phrase('guten-abend', 'Guten Abend', 'iyi akşamlar', { ok: 'gutın abınt', em: '🌆', cat: 'selam' }),
    phrase('gute-nacht', 'Gute Nacht', 'iyi geceler', { ok: 'gute naht', em: '🌙', cat: 'selam', note: 'Sadece yatmaya giderken veya gece vedalaşırken söylenir.' }),
    phrase('auf-wiedersehen', 'Auf Wiedersehen', 'hoşça kalın / görüşmek üzere', {
      ok: 'auf viidırzeen',
      em: '🤝',
      cat: 'selam',
      syn: 'bye',
      note: 'Resmî veda. Arkadaşlara `tschüss` denir.',
    }),
  ],
  reuse: ['hallo', 'tschuess'],
  skills: [{ id: 'selam', title: 'Günün saatine göre selam vermek', type: 'communication' }],
  explain: [
    {
      title: 'Günün saatine göre selam',
      text: ['Sabah kalkınca, öğlen markette, akşam komşunun kapısında… Her saatin kendi selamı var:'],
      table: {
        head: ['Ne zaman?', 'Almanca', 'Türkçe'],
        rows: [
          ['🌅 Sabah', 'Guten Morgen!', 'Günaydın!'],
          ['🌞 Gün içinde', 'Guten Tag!', 'İyi günler!'],
          ['🌆 Akşam', 'Guten Abend!', 'İyi akşamlar!'],
          ['🌙 Gece, yatarken', 'Gute Nacht!', 'İyi geceler!'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Gelirken ve giderken',
      text: ['Gelirken ve giderken farklı kelimeler kullanırız:'],
      pairs: [
        { tr: 'Merhaba (gelirken)', de: 'Hallo! / Guten Tag!' },
        { tr: 'Hoşça kal (giderken)', de: 'Tschüss! / Auf Wiedersehen!' },
      ],
    },
    {
      title: 'Arkadaşla mı, doktorla mı?',
      text: [
        'Türkçede de arkadaşa **selam** deriz ama doktora **iyi günler** deriz. Almancada da böyle:',
        'Aile ve arkadaşlarla: `Hallo!` ve `Tschüss!`',
        'Tanımadığın kişilerle (doktor, memur, kasiyer): `Guten Tag!` ve `Auf Wiedersehen!`',
      ],
      tip: 'Emin değilsen `Guten Tag!` de. Bu her zaman kibar olur.',
    },
    {
      title: '`Gute Nacht` – dikkat!',
      text: ['Bir şeye daha dikkat et: `Guten Morgen`, `Guten Tag`, `Guten Abend` ama `Gute Nacht` – burada sonda **n** yok.'],
      warn: '`Gute Nacht!` akşam biriyle karşılaşınca söylenmez. Sadece yatmaya giderken ya da gece vedalaşırken söylenir. Akşam biriyle karşılaşınca `Guten Abend!` dersin.',
    },
  ],
  practice: ex(
    situation('Sabah saat 8. Komşunu görüyorsun. Ne dersin?', ['Guten Morgen!', 'Guten Abend!', 'Gute Nacht!'], 0),
    situation('Öğlen doktora gidiyorsun. İçeri girerken ne dersin?', ['Guten Tag!', 'Gute Nacht!', 'Tschüss!'], 0),
    situation('Akşam saat 19. Komşunla karşılaşıyorsun. Ne dersin?', ['Guten Abend!', 'Gute Nacht!', 'Guten Morgen!'], 0),
    situation('Gece yatmaya gidiyorsun. Ailene ne dersin?', ['Gute Nacht!', 'Guten Abend!', 'Guten Tag!'], 0),
    situation('Doktordan çıkıyorsun. Kibarca ne dersin?', ['Auf Wiedersehen!', 'Hallo!', 'Guten Morgen!'], 0),
    situation('Arkadaşından ayrılıyorsun. Ne dersin?', ['Tschüss!', 'Guten Tag!', 'Gute Nacht!'], 0),
    gap('Guten ___!', ['Morgen', 'Nacht', 'Wiedersehen'], 0, 'Günaydın!', { q: 'Sabah saat 7. Boşluğa hangi kelime gelir?' }),
    gap('Gute ___!', ['Nacht', 'Morgen', 'Tag'], 0, 'İyi geceler!'),
    gap('Auf ___!', ['Wiedersehen', 'Abend', 'Morgen'], 0, 'Hoşça kalın!'),
    order('Guten Morgen!', 'Günaydın!'),
    order('Auf Wiedersehen!', 'Hoşça kalın!'),
    err('Gute Abend!', 0, 'Guten', 'İyi akşamlar!', '`Abend` ile `Guten` kullanılır: `Guten Abend!`'),
    err('Guten Nacht!', 0, 'Gute', 'İyi geceler!', 'Gece için **n** olmadan `Gute Nacht!` denir.'),
  ),
  review: ex(
    read({ dialog: [{ who: 'Ayşe', de: 'Guten Morgen, Anna!' }, { who: 'Anna', de: 'Guten Morgen, Ayşe!' }] }, [
      { q: 'Saat kaç olabilir?', opts: ['Sabah 8', 'Akşam 8', 'Gece 11'], a: 0 },
    ]),
    read({ dialog: [{ who: 'Doktor', de: 'Guten Tag!' }, { who: 'Ayşe', de: 'Guten Tag!' }] }, [
      { q: 'Ayşe ne diyor?', opts: ['İyi günler!', 'İyi geceler!', 'Hoşça kalın!'], a: 0 },
    ]),
    tf('Gute Nacht!', true, { tr: 'İyi geceler!' }),
  ),
  test: ex(
    situation('Akşam bir arkadaşının evine geldin. Kapı açılıyor. Ne dersin?', ['Guten Abend!', 'Gute Nacht!', 'Auf Wiedersehen!'], 0),
    situation('Öğlen markette kasiyere kibarca selam ver.', ['Guten Tag!', 'Gute Nacht!', 'Tschüss!'], 0),
    situation('Postaneden çıkıyorsun. Memura ne dersin?', ['Auf Wiedersehen!', 'Guten Morgen!', 'Gute Nacht!'], 0),
    meaning('Guten Tag!', ['İyi günler!', 'İyi geceler!', 'Günaydın!'], 0),
    compare(['Guten Abend!', 'Gute Abend!'], 0),
    compare(['Gute Nacht!', 'Guten Nacht!'], 0),
  ),
  summary: [
    'Sabah: `Guten Morgen!` – Gün içinde: `Guten Tag!` – Akşam: `Guten Abend!`',
    'Gece, yatarken: `Gute Nacht!`',
    'Resmî veda: `Auf Wiedersehen!` – Arkadaşa: `Tschüss!`',
  ],
});

// ---------------------------------------------------------------------------
const nasilsin = lesson({
  id: 'b-nasilsin',
  title: 'Nasılsın?',
  goal: '“Nasılsın?” diye sormayı ve cevap vermeyi öğreneceksin.',
  intro: [
    'Selam verdikten sonra genellikle **Nasılsın?** diye sorarız. Bu derste Almancada nasıl sorulduğunu ve nasıl cevap verildiğini öğreneceksin.',
    'Ayrıca Almancadaki **sen** ve **siz** farkını göreceksin. Türkçede de aynı fark var!',
  ],
  words: [
    phrase('wie-gehts', "Wie geht's?", 'Nasılsın?', { ok: 'vii geets', cat: 'nasil', note: 'Arkadaşlara ve aileye sorulur.' }),
    phrase('wie-geht-es-ihnen', 'Wie geht es Ihnen?', 'Nasılsınız?', { ok: 'vii geet es iinın', cat: 'nasil', note: 'Tanımadığın kişilere ve büyüklere sorulur (resmî).' }),
    phrase('sehr-gut', 'sehr gut', 'çok iyi', { ok: 'zeer gut', em: '😀', cat: 'cevap' }),
    phrase('nicht-so-gut', 'nicht so gut', 'pek iyi değil', { ok: 'niht zo gut', em: '😕', cat: 'cevap' }),
    adj('schlecht', 'schlecht', 'kötü', { ok: 'şleht', em: '👎', cat: 'durum' }),
    phrase('und-dir', 'Und dir?', 'Ya sen?', { ok: 'unt dir', cat: 'soru' }),
    phrase('und-ihnen', 'Und Ihnen?', 'Ya siz?', { ok: 'unt iinın', cat: 'soru' }),
  ],
  reuse: ['gut', 'danke'],
  skills: [{ id: 'nasilsin', title: 'Nasılsın? diye sormak ve cevap vermek', type: 'communication' }],
  explain: [
    {
      title: 'Nasılsın?',
      text: ['Almancada **Nasılsın?** sorusu: `Wie geht\'s?`', 'Cevap verirken: `Gut, danke!` = İyi, teşekkürler!'],
      examples: [
        { de: "Wie geht's?", tr: 'Nasılsın?' },
        { de: 'Gut, danke!', tr: 'İyi, teşekkürler!' },
        { de: 'Sehr gut!', tr: 'Çok iyi!' },
        { de: 'Nicht so gut.', tr: 'Pek iyi değil.' },
        { de: 'Schlecht.', tr: 'Kötü.' },
      ],
    },
    {
      title: 'Sen ve siz',
      text: [
        'Türkçede arkadaşına **sen**, tanımadığın birine veya büyüklere **siz** dersin. Almancada da tam olarak böyle!',
        'Arkadaşa: `Wie geht\'s?` (Nasılsın?)',
        'Doktora, komşu teyzeye, memura: `Wie geht es Ihnen?` (Nasılsınız?)',
      ],
      tip: 'Almancada **siz** anlamındaki kelimeler büyük harfle yazılır: `Ihnen`.',
    },
    {
      title: 'Karşı soruyu sor',
      text: [
        'Biri sana **Nasılsın?** diye sorarsa, cevap verdikten sonra sen de sorarsın: **Ya sen?**',
        'Arkadaşa: `Gut, danke! Und dir?`',
        'Resmî: `Gut, danke! Und Ihnen?`',
      ],
      warn: 'Doktora veya büyük birine `Und dir?` deme; bu fazla samimi olur. Resmî konuşmada `Und Ihnen?` denir.',
    },
  ],
  practice: ex(
    situation("Arkadaşın soruyor: “Wie geht's?” İyisin. Ne dersin?", ['Gut, danke!', 'Guten Tag!', 'Tschüss!'], 0),
    situation('Doktor soruyor: “Wie geht es Ihnen?” Kendini kötü hissediyorsun. Ne dersin?', ['Nicht so gut.', 'Sehr gut!', 'Hallo!'], 0),
    situation('Arkadaşına “Nasılsın?” diye sormak istiyorsun.', ["Wie geht's?", 'Wie geht es Ihnen?', 'Gute Nacht!'], 0),
    situation('Komşu teyzeye (resmî) “Nasılsınız?” diye sormak istiyorsun.', ['Wie geht es Ihnen?', "Wie geht's?", 'Und dir?'], 0),
    situation("Arkadaşın: “Wie geht's?” Sen: “Gut, danke!” Şimdi sen de sormak istiyorsun.", ['Und dir?', 'Und Ihnen?', 'Tschüss!'], 0),
    situation('Doktor: “Wie geht es Ihnen?” Sen: “Gut, danke!” Kibarca karşı soru sor.', ['Und Ihnen?', 'Und dir?', 'Hallo!'], 0),
    meaning('Sehr gut, danke!', ['Çok iyi, teşekkürler!', 'İyi değil, teşekkürler!', 'Çok kötü!'], 0),
    meaning('Nicht so gut.', ['Pek iyi değil.', 'Çok iyi.', 'İyi geceler.'], 0),
    order('Gut, danke! Und dir?', 'İyi, teşekkürler! Ya sen?'),
    order('Wie geht es Ihnen?', 'Nasılsınız?'),
    tf('Schlecht.', true, { tr: 'Kötü.' }),
    tf('Sehr gut!', false, { tr: 'Pek iyi değil.' }, { why: '`Sehr gut!` = Çok iyi! **Pek iyi değil** = `Nicht so gut.`' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Anna', de: "Hallo, Ayşe! Wie geht's?" },
          { who: 'Ayşe', de: 'Sehr gut, danke! Und dir?' },
          { who: 'Anna', de: 'Nicht so gut.' },
        ],
      },
      [
        { q: 'Ayşe nasıl?', opts: ['Çok iyi', 'Pek iyi değil', 'Kötü'], a: 0 },
        { q: 'Anna nasıl?', opts: ['Pek iyi değil', 'Çok iyi', 'İyi'], a: 0 },
      ],
    ),
    pick('“Wie geht es Ihnen?” nasıl bir soru?', ['Resmî (siz)', 'Samimi (sen)', 'Bir veda'], 0, { lang: 'tr' }),
  ),
  test: ex(
    read({ dialog: [{ who: 'Doktor', de: 'Guten Morgen! Wie geht es Ihnen?' }, { who: 'Ayşe', de: 'Schlecht.' }] }, [
      { q: 'Ayşe nasıl hissediyor?', opts: ['Kötü', 'Çok iyi', 'İyi'], a: 0 },
    ]),
    situation("Komşun: “Wie geht's?” Çok iyisin. Ne dersin?", ['Sehr gut!', 'Schlecht.', 'Nicht so gut.'], 0),
    meaning('Und Ihnen?', ['Ya siz?', 'Ya sen?', 'Nasılsın?'], 0),
    pick('Doktora hangisini sorarsın?', ['Wie geht es Ihnen?', "Wie geht's?"], 0),
    tf("Wie geht's?", true, { tr: 'Nasılsın?' }),
  ),
  summary: [
    "`Wie geht's?` = Nasılsın? (arkadaşa)",
    '`Wie geht es Ihnen?` = Nasılsınız? (resmî)',
    'Cevaplar: `Sehr gut!` – `Gut, danke!` – `Nicht so gut.` – `Schlecht.`',
    'Karşı soru: `Und dir?` (sen) – `Und Ihnen?` (siz)',
  ],
});

// ---------------------------------------------------------------------------
const nezaket = lesson({
  id: 'b-nezaket',
  title: 'Özür dilerim, anlamadım',
  goal: 'Kibar ve çok işe yarayan cümleler öğreneceksin: özür dilemek ve anlamadığını söylemek.',
  intro: [
    'Almanca konuşurken bazen bir şeyi anlamazsın. Bu çok normal! Önemli olan bunu söyleyebilmek.',
    'Bu derste her gün işine yarayacak kısa ve kibar cümleler öğreneceksin.',
  ],
  words: [
    phrase('entschuldigung', 'Entschuldigung', 'özür dilerim / affedersiniz', {
      ok: 'entşuldigung',
      em: '🙇',
      cat: 'nezaket',
      note: 'Birine bir şey sormadan önce de söylenir: “Affedersiniz, …”',
    }),
    phrase('danke-schoen', 'danke schön', 'çok teşekkürler', { ok: 'danke şön', cat: 'nezaket' }),
    phrase('bitte-schoen', 'bitte schön', 'buyurun / rica ederim', {
      ok: 'bite şön',
      cat: 'nezaket',
      note: 'Bir şey verirken (**buyurun**) veya teşekküre cevap olarak (**rica ederim**) söylenir.',
    }),
    phrase('wie-bitte', 'Wie bitte?', 'Efendim? / Ne dediniz?', { ok: 'vii bite', cat: 'anlama', note: 'Bir şeyi duymadığında veya anlamadığında söylenir.' }),
    phrase('ich-verstehe-nicht', 'Ich verstehe nicht.', 'Anlamıyorum.', { ok: 'ih ferşte-e niht', cat: 'anlama', note: 'Çok önemli bir cümle! Utanma, rahatça kullan.' }),
    phrase('noch-einmal', 'Noch einmal, bitte.', 'Bir kez daha, lütfen.', { ok: 'noh aynmal bite', cat: 'anlama' }),
    phrase('kein-problem', 'kein Problem', 'sorun değil', { ok: 'kayn problem', cat: 'nezaket' }),
  ],
  skills: [{ id: 'nezaket', title: 'Özür dilemek ve anlamadığını söylemek', type: 'communication' }],
  explain: [
    {
      title: 'Özür dilemek: `Entschuldigung`',
      text: [
        '`Entschuldigung` uzun bir kelime ama çok kullanışlı. İki anlamı var:',
        '1. **Özür dilerim** – birine çarptığında.',
        '2. **Affedersiniz** – birine bir şey sormadan önce.',
      ],
      examples: [{ de: 'Entschuldigung!', tr: 'Özür dilerim! / Affedersiniz!', ok: 'entşuldigung' }],
      tip: 'Kelimeyi parça parça oku: Ent – schul – di – gung. **sch** = ş, hatırladın mı?',
    },
    {
      title: 'Anlamadığında',
      text: ['Biri hızlı konuşursa veya bir şeyi anlamazsan şu cümleleri kullan:'],
      examples: [
        { de: 'Wie bitte?', tr: 'Efendim? / Ne dediniz?' },
        { de: 'Ich verstehe nicht.', tr: 'Anlamıyorum.' },
        { de: 'Noch einmal, bitte.', tr: 'Bir kez daha, lütfen.' },
      ],
      tip: 'Bu cümleler çok önemli. Anlamadığını söylersen, karşındaki kişi daha yavaş ve daha açık konuşur.',
    },
    {
      title: 'Daha kibar teşekkür',
      text: ['`schön` kelimesi teşekkürü daha kibar yapar:'],
      pairs: [
        { tr: 'teşekkürler', de: 'danke' },
        { tr: 'çok teşekkürler', de: 'danke schön' },
        { tr: 'buyurun / rica ederim', de: 'bitte schön' },
        { tr: 'sorun değil', de: 'kein Problem' },
      ],
      warn: '`Wie bitte?` kaba değildir. Türkçedeki **Efendim?** gibi kibar bir sorudur.',
    },
  ],
  practice: ex(
    situation('Markette birine yanlışlıkla çarptın. Ne dersin?', ['Entschuldigung!', 'Danke schön!', 'Guten Tag!'], 0),
    situation('Sokakta birine bir şey sormak istiyorsun. Önce ne dersin?', ['Entschuldigung, …', 'Tschüss, …', 'Gute Nacht, …'], 0),
    situation('Biri sana bir şey söyledi ama duymadın. Ne dersin?', ['Wie bitte?', 'Kein Problem.', 'Danke schön!'], 0),
    situation('Kadın çok hızlı konuştu. Hiçbir şey anlamadın. Ne dersin?', ['Ich verstehe nicht.', 'Sehr gut!', 'Guten Abend!'], 0),
    situation('Doktorun söylediğini bir kez daha duymak istiyorsun.', ['Noch einmal, bitte.', 'Kein Problem.', 'Gute Nacht!'], 0),
    situation('Biri sana çarptı ve “Entschuldigung!” diyor. Önemli değil. Ne dersin?', ['Kein Problem.', 'Wie bitte?', 'Ich verstehe nicht.'], 0),
    situation('Komşun sana çok yardım etti. Çok teşekkür etmek istiyorsun.', ['Danke schön!', 'Bitte schön!', 'Wie bitte?'], 0),
    situation('Birine bir şey veriyorsun. “Buyurun” demek istiyorsun.', ['Bitte schön!', 'Danke schön!', 'Kein Problem.'], 0),
    meaning('Ich verstehe nicht.', ['Anlamıyorum.', 'Anlıyorum.', 'Bilmiyorum.'], 0),
    meaning('Noch einmal, bitte.', ['Bir kez daha, lütfen.', 'Hayır, teşekkürler.', 'Biraz yavaş, lütfen.'], 0),
    order('Ich verstehe nicht.', 'Anlamıyorum.'),
    order('Noch einmal, bitte.', 'Bir kez daha, lütfen.'),
    err('Ich verstehe nein.', 2, 'nicht', 'Anlamıyorum.', 'Burada **değil** anlamında `nicht` kullanılır. `nein` = hayır.'),
  ),
  review: ex(
    read({ dialog: [{ who: 'Anna', de: 'Entschuldigung!' }, { who: 'Ayşe', de: 'Kein Problem.' }] }, [
      { q: 'Anna ne diyor?', opts: ['Özür dilerim!', 'Teşekkürler!', 'Merhaba!'], a: 0 },
      { q: 'Ayşe ne cevap veriyor?', opts: ['Sorun değil.', 'Anlamıyorum.', 'Rica ederim.'], a: 0 },
    ]),
    situation('Biri sana “Danke schön!” diyor. Ne cevap verirsin?', ['Bitte schön!', 'Danke schön!', 'Wie bitte?'], 0),
  ),
  test: ex(
    situation('Otobüste şoför sana bir şey söyledi, anlamadın. Kibarca ne sorarsın?', ['Wie bitte?', 'Tschüss!', 'Kein Problem.'], 0),
    situation('Telefonda biri çok hızlı konuşuyor. Anlamadığını söyle.', ['Ich verstehe nicht.', 'Sehr gut, danke!', 'Guten Morgen!'], 0),
    meaning('Kein Problem.', ['Sorun değil.', 'Problem var.', 'Anlamıyorum.'], 0),
    meaning('Entschuldigung!', ['Özür dilerim!', 'Teşekkürler!', 'Hoşça kal!'], 0),
    tf('Danke schön!', true, { tr: 'Çok teşekkürler!' }),
    compare(['Ich verstehe nicht.', 'Ich nicht verstehe.'], 0, { why: 'Doğru sıra: `Ich verstehe nicht.`' }),
  ),
  summary: [
    '`Entschuldigung!` = Özür dilerim / Affedersiniz',
    '`Wie bitte?` = Efendim? – `Ich verstehe nicht.` = Anlamıyorum.',
    '`Noch einmal, bitte.` = Bir kez daha, lütfen.',
    '`Danke schön!` – `Bitte schön!` – `Kein Problem.`',
  ],
});

// ---------------------------------------------------------------------------
const insanlar = lesson({
  id: 'b-insanlar',
  title: 'İnsanlar',
  goal: 'Kişileri anlatan ilk kelimeleri öğreneceksin: adam, kadın, çocuk, arkadaş…',
  intro: [
    'Etrafımızda bir sürü insan var: kadınlar, adamlar, çocuklar, arkadaşlar.',
    'Bu derste kişileri anlatan kelimeleri öğreneceksin. Ayrıca Almancada bir kadın için kelimenin nasıl değiştiğini göreceksin.',
  ],
  words: [
    noun('mann', 'der', 'Mann', 'adam / erkek', { ok: 'man', em: '👨', cat: 'kisi' }),
    noun('frau', 'die', 'Frau', 'kadın / Bayan (hitap)', { ok: 'frau', em: '👩', cat: 'kisi', note: '`Frau` aynı zamanda **Bayan / Hanım** demek: `Frau Yılmaz` = Yılmaz Hanım.' }),
    noun('kind', 'das', 'Kind', 'çocuk', { ok: 'kint', em: '🧒', cat: 'kisi', note: 'Sondaki **d**, **t** gibi okunur: [kint].' }),
    noun('baby', 'das', 'Baby', 'bebek', { ok: 'bebi', em: '👶', cat: 'kisi' }),
    noun('herr', 'der', 'Herr', 'Bay / Bey (hitap)', { ok: 'her', em: '🎩', cat: 'kisi', note: '`Herr Müller` = Bay Müller / Müller Bey.' }),
    noun('freund', 'der', 'Freund', 'arkadaş (erkek)', { ok: 'froynt', cat: 'kisi' }),
    noun('freundin', 'die', 'Freundin', 'arkadaş (kadın)', { ok: 'froyndin', cat: 'kisi' }),
  ],
  reuse: ['junge', 'maedchen', 'oma', 'opa'],
  skills: [{ id: 'kisiler', title: 'Kişileri adlandırmak ve hitap etmek', type: 'vocab' }],
  explain: [
    {
      title: 'Kişiler',
      text: ['Bu kelimelerin hepsi kişi bildirir. Hepsi büyük harfle başlar, çünkü kişi kelimeleri de Almancada büyük yazılır.'],
      examples: [
        { de: 'der Mann', tr: 'adam', em: '👨' },
        { de: 'die Frau', tr: 'kadın', em: '👩' },
        { de: 'das Kind', tr: 'çocuk', em: '🧒' },
        { de: 'der Junge', tr: 'erkek çocuk', em: '👦' },
        { de: 'das Mädchen', tr: 'kız çocuk', em: '👧' },
        { de: 'das Baby', tr: 'bebek', em: '👶' },
      ],
    },
    {
      title: '`Frau` ve `Herr`: Hanım ve Bey',
      text: [
        '`Frau` iki anlama gelir: **kadın** ve **Bayan / Hanım**.',
        'Bir kadına soyadıyla hitap ederken `Frau`, bir erkeğe `Herr` deriz:',
      ],
      examples: [
        { de: 'Frau Yılmaz', tr: 'Bayan Yılmaz / Yılmaz Hanım' },
        { de: 'Herr Müller', tr: 'Bay Müller / Müller Bey' },
      ],
      tip: 'Almanya’da resmî yerlerde (doktor, okul, iş) insanlara böyle hitap edilir: `Guten Tag, Frau Yılmaz!`',
    },
    {
      title: 'Kadınlar için: -in',
      text: [
        'Almancada bazı kişi kelimelerinin sonuna **-in** eklenince kelime bir kadın için kullanılır:',
        '`Freund` = arkadaş (erkek) → `Freundin` = arkadaş (kadın)',
      ],
      pairs: [
        { tr: 'arkadaş (erkek)', de: 'der Freund' },
        { tr: 'arkadaş (kadın)', de: 'die Freund{in}' },
      ],
      tip: 'Türkçede **arkadaş** kelimesi hem kadın hem erkek için aynıdır. Almancada farklıdır. Bu **-in** ekini ileride çok göreceksin.',
    },
    {
      title: '`der`, `die`, `das` için bir ipucu',
      text: [
        'Kişi kelimelerinde bir ipucu var: Erkekler çoğu zaman `der` alır: `der Mann`, `der Junge`, `der Freund`.',
        'Kadınlar çoğu zaman `die` alır: `die Frau`, `die Freundin`.',
      ],
      warn: 'Ama dikkat: `das Mädchen` (kız çocuk) **das** alır! Bu bir istisnadır. `das Kind` ve `das Baby` de **das** alır.',
    },
  ],
  practice: ex(
    pick('Bir kadına soyadıyla nasıl hitap edilir?', ['Frau Yılmaz', 'Herr Yılmaz', 'Kind Yılmaz'], 0),
    pick('Bir erkeğe soyadıyla nasıl hitap edilir?', ['Herr Müller', 'Frau Müller', 'Mann Müller'], 0),
    situation('Doktora giriyorsun. Doktorun adı Bayan Schmidt. Ne dersin?', ['Guten Tag, Frau Schmidt!', 'Guten Tag, Herr Schmidt!', 'Hallo, Schmidt!'], 0),
    pick('Kadın arkadaş için hangi kelime?', ['die Freundin', 'der Freund', 'der Mann'], 0),
    pick('Erkek arkadaş için hangi kelime?', ['der Freund', 'die Freundin', 'die Frau'], 0),
    pick('Hangisi **das** alır?', ['Mädchen', 'Frau', 'Junge'], 0, { why: '`das Mädchen` – bu bir istisna. Kız çocuk ama artikeli **das**.' }),
    pick('Hangisi bir yetişkin kadın?', ['die Frau', 'das Mädchen', 'das Baby'], 0),
    order('Guten Tag, Herr Müller!', 'İyi günler, Bay Müller!'),
    gap('Guten Abend, ___ Yılmaz!', ['Frau', 'Mann', 'Kind'], 0, 'İyi akşamlar, Yılmaz Hanım!'),
    tf('das Kind', true, { em: '🧒' }),
  ),
  review: ex(
    read(
      {
        dialog: [
          { who: 'Ayşe', de: 'Guten Morgen, Herr Weber!' },
          { who: 'Herr Weber', de: 'Guten Morgen, Frau Yılmaz! Wie geht es Ihnen?' },
          { who: 'Ayşe', de: 'Gut, danke!' },
        ],
      },
      [
        { q: 'Ayşe’nin soyadı ne?', opts: ['Yılmaz', 'Weber', 'Müller'], a: 0 },
        { q: 'Herr Weber bir kadın mı, bir erkek mi?', opts: ['Erkek', 'Kadın', 'Çocuk'], a: 0 },
      ],
    ),
    tf('die Frau', false, { em: '👨' }, { why: '👨 = `der Mann`. `die Frau` = kadın 👩.' }),
  ),
  test: ex(
    situation('Öğretmenin adı Bay Fischer. Sabah ona ne dersin?', ['Guten Morgen, Herr Fischer!', 'Guten Morgen, Frau Fischer!', 'Gute Nacht, Herr Fischer!'], 0),
    pick('Hangisi bir kişi değil?', ['die Tür', 'das Kind', 'der Mann'], 0),
    pick('`Freundin` kimdir?', ['Kadın arkadaş', 'Erkek arkadaş', 'Küçük çocuk'], 0, { lang: 'tr' }),
    pick('Hangisi en küçük?', ['das Baby', 'der Junge', 'die Frau'], 0),
    gap('Hallo, ___ Kaya!', ['Herr', 'Kind', 'Baby'], 0, 'Merhaba, Kaya Bey!'),
  ),
  summary: [
    'Kişiler: `der Mann`, `die Frau`, `das Kind`, `das Baby`, `der Junge`, `das Mädchen`',
    'Hitap: `Frau Yılmaz` (Hanım), `Herr Müller` (Bey)',
    'Kadın için çoğu zaman **-in**: `Freund` → `Freundin`',
    'Erkekler çoğu zaman `der`, kadınlar çoğu zaman `die` – ama `das Mädchen`!',
  ],
});

// ---------------------------------------------------------------------------
const aile = lesson({
  id: 'b-aile',
  title: 'Aile',
  goal: 'Aileni anlatan kelimeleri öğreneceksin: anne, baba, oğul, kız, kardeşler.',
  intro: [
    'Aile çok önemli. Almanya’da doktorda, okulda, resmî dairede sık sık ailen sorulur.',
    'Bu derste aile kelimelerini öğreneceksin. Türkçe ile Almanca arasındaki ilginç bir farkı da göreceksin.',
  ],
  words: [
    noun('mutter', 'die', 'Mutter', 'anne', { ok: 'mutır', em: '👩‍👦', cat: 'aile', syn: 'anne' }),
    noun('sohn', 'der', 'Sohn', 'oğul', { ok: 'zon', cat: 'aile' }),
    noun('tochter', 'die', 'Tochter', 'kız (evlat)', { ok: 'tohtır', cat: 'aile' }),
    noun('bruder', 'der', 'Bruder', 'erkek kardeş / ağabey', { ok: 'brudır', cat: 'aile' }),
    noun('schwester', 'die', 'Schwester', 'kız kardeş / abla', { ok: 'şvestır', cat: 'aile' }),
    noun('familie', 'die', 'Familie', 'aile', { ok: 'familiye', em: '👨‍👩‍👧‍👦', cat: 'aile' }),
    noun('eltern', 'die', 'Eltern', 'anne baba (ikisi birlikte)', { ok: 'eltırn', cat: 'aile', note: 'Bu kelime her zaman çoğuldur: anne + baba.' }),
  ],
  reuse: ['vater', 'mama', 'papa', 'oma', 'opa'],
  skills: [{ id: 'aile', title: 'Aile üyelerini adlandırmak', type: 'vocab' }],
  explain: [
    {
      title: 'Ailem',
      text: ['Aile üyelerinin Almanca adları:'],
      examples: [
        { de: 'die Mutter', tr: 'anne' },
        { de: 'der Vater', tr: 'baba' },
        { de: 'die Eltern', tr: 'anne baba' },
        { de: 'der Sohn', tr: 'oğul' },
        { de: 'die Tochter', tr: 'kız (evlat)' },
      ],
    },
    {
      title: '`Mama` ve `Mutter`',
      text: [
        'Daha önce `Mama` ve `Papa` kelimelerini öğrendin. Bunlar konuşmada, özellikle çocuklar tarafından kullanılır.',
        'Resmî kelimeler: `Mutter` (anne) ve `Vater` (baba). Formlarda ve belgelerde bunları görürsün.',
      ],
      pairs: [
        { tr: 'anne', de: 'Mama / Mutter' },
        { tr: 'baba', de: 'Papa / Vater' },
      ],
    },
    {
      title: 'Kardeşler: ilginç bir fark',
      text: [
        'Türkçede büyük erkek kardeşe **ağabey**, küçüğüne **kardeş** deriz. Büyük kız kardeşe **abla** deriz.',
        'Almancada yaş farkı yoktur. Hepsi için aynı kelime kullanılır:',
      ],
      pairs: [
        { tr: 'ağabey / erkek kardeş', de: 'der Bruder' },
        { tr: 'abla / kız kardeş', de: 'die Schwester' },
      ],
      tip: 'Büyükanne için de böyle: Türkçede **anneanne** ve **babaanne** var. Almancada ikisi de `Oma`.',
    },
    {
      title: '`Eltern`: anne ve baba birlikte',
      text: ['`Eltern` = anne ve baba birlikte. Bu kelime hep çoğuldur, tek bir kişi için kullanılmaz.'],
      warn: '`Eltern` bir kişi değil, iki kişidir: anne + baba.',
    },
  ],
  practice: ex(
    pick('Annenin annesi kim?', ['die Oma', 'die Mutter', 'die Tochter'], 0),
    pick('Babanın babası kim?', ['der Opa', 'der Vater', 'der Bruder'], 0),
    pick('Senin oğlun Almancada nedir?', ['der Sohn', 'der Bruder', 'der Vater'], 0),
    pick('Ağabeyin Almancada nedir?', ['der Bruder', 'der Sohn', 'der Opa'], 0),
    pick('Ablan Almancada nedir?', ['die Schwester', 'die Tochter', 'die Mutter'], 0),
    pick('Anne ve baba birlikte:', ['die Eltern', 'die Familie', 'die Oma'], 0),
    pick('Bir formda “Mutter” yazıyor. Ne demek?', ['anne', 'abla', 'teyze'], 0, { lang: 'tr' }),
    tf('die Schwester', true, { tr: 'kız kardeş / abla' }),
    tf('der Bruder', false, { tr: 'oğul' }, { why: '`der Bruder` = erkek kardeş / ağabey. **Oğul** = `der Sohn`.' }),
  ),
  review: ex(
    pick('Babaannen Almancada nedir?', ['die Oma', 'die Mutter', 'die Schwester'], 0),
    pick('Küçük erkek kardeşin Almancada nedir?', ['der Bruder', 'der Opa', 'der Vater'], 0, { why: 'Almancada büyük veya küçük fark etmez: `der Bruder`.' }),
  ),
  test: ex(
    pick('Kızın (evladın) Almancada nedir?', ['die Tochter', 'die Schwester', 'die Frau'], 0),
    pick('Anneannen Almancada nedir?', ['die Oma', 'die Tochter', 'die Freundin'], 0),
    pick('Okul formunda “Eltern” yazıyor. Kimin bilgisi isteniyor?', ['Anne ve babanın', 'Kardeşlerin', 'Arkadaşların'], 0, { lang: 'tr' }),
    pick('Hangisi resmî kelime?', ['die Mutter', 'die Mama'], 0, { why: '`Mama` konuşma dilidir. Belgelerde `Mutter` yazar.' }),
    tf('die Familie', true, { em: '👨‍👩‍👧‍👦' }),
  ),
  summary: [
    '`die Mutter` = anne, `der Vater` = baba, `die Eltern` = anne baba',
    '`der Sohn` = oğul, `die Tochter` = kız (evlat)',
    '`der Bruder` = ağabey / erkek kardeş, `die Schwester` = abla / kız kardeş',
    'Almancada büyük–küçük farkı yok: ağabey de kardeş de `Bruder`.',
  ],
});

// ---------------------------------------------------------------------------
const ev = lesson({
  id: 'b-ev',
  title: 'Evdeki eşyalar',
  goal: 'Evdeki eşyaların Almanca adlarını öğreneceksin.',
  intro: ['Evine bir bak: masa, sandalye, yatak, pencere… Bunların hepsinin Almanca bir adı var.', 'Bu derste evdeki en önemli eşyaları öğreneceksin.'],
  words: [
    noun('haus', 'das', 'Haus', 'ev (bina)', { ok: 'haus', em: '🏠', cat: 'ev' }),
    noun('tisch', 'der', 'Tisch', 'masa', { ok: 'tiş', cat: 'mobilya' }),
    noun('stuhl', 'der', 'Stuhl', 'sandalye', { ok: 'ştul', em: '🪑', cat: 'mobilya' }),
    noun('bett', 'das', 'Bett', 'yatak', { ok: 'bet', em: '🛏️', cat: 'mobilya' }),
    noun('fenster', 'das', 'Fenster', 'pencere', { ok: 'fenstır', em: '🪟', cat: 'ev' }),
    noun('lampe', 'die', 'Lampe', 'lamba', { ok: 'lampe', em: '💡', cat: 'esya' }),
    noun('sofa', 'das', 'Sofa', 'kanepe', { ok: 'zofa', em: '🛋️', cat: 'mobilya' }),
    noun('schrank', 'der', 'Schrank', 'dolap', { ok: 'şrank', cat: 'mobilya' }),
  ],
  gen: { spell: true },
  skills: [{ id: 'ev', title: 'Evdeki eşyaları adlandırmak', type: 'vocab' }],
  explain: [
    {
      title: 'Evde',
      text: ['Evdeki eşyaların Almanca adları:'],
      examples: [
        { de: 'das Haus', tr: 'ev', em: '🏠' },
        { de: 'der Tisch', tr: 'masa' },
        { de: 'der Stuhl', tr: 'sandalye', em: '🪑' },
        { de: 'das Bett', tr: 'yatak', em: '🛏️' },
        { de: 'das Fenster', tr: 'pencere', em: '🪟' },
        { de: 'die Lampe', tr: 'lamba', em: '💡' },
      ],
    },
    {
      title: 'Okurken dikkat',
      text: [
        'Bu kelimelerde öğrendiğin harf kurallarını tekrar görüyorsun:',
        '`Stuhl` [ştul]: başta **st** = şt, **h** okunmaz.',
        '`Schrank` [şrank] ve `Tisch` [tiş]: **sch** = ş.',
        '`Sofa` [zofa]: **s** sesliden önce = z.',
      ],
    },
    {
      title: 'Tanıdık kelimeler',
      text: ['`Lampe` = lamba ve `Sofa` = kanepe Türkçeye benziyor. Türkçede de **sofa** denir.'],
      tip: 'Evde eşyalara küçük kâğıtlar yapıştırabilirsin: masaya **der Tisch**, kapıya **die Tür** yaz. Her gün görünce kolayca öğrenirsin!',
    },
  ],
  practice: ex(
    pick('Nerede uyursun?', ['das Bett', 'der Tisch', 'das Fenster'], 0),
    pick('Nereye oturursun?', ['der Stuhl', 'die Lampe', 'die Tür'], 0),
    pick('Oda karanlık. Neyi yakarsın?', ['die Lampe', 'der Schrank', 'das Bett'], 0),
    pick('Elbiselerin nerede durur?', ['der Schrank', 'das Fenster', 'die Lampe'], 0),
    pick('Yemeği nereye koyarsın?', ['der Tisch', 'das Bett', 'das Fenster'], 0),
    pick('Temiz hava için neyi açarsın?', ['das Fenster', 'der Stuhl', 'die Lampe'], 0),
    pick('`Schrank` nasıl okunur?', ['şrank', 'skrank', 'srank'], 0, { lang: 'tr' }),
    tf('das Haus', true, { em: '🏠' }),
  ),
  review: ex(
    pick('Hangisi bir eşya değil?', ['der Junge', 'der Tisch', 'das Bett'], 0),
    tf('der Stuhl', false, { em: '🛏️' }, { why: '🛏️ = `das Bett`. `der Stuhl` = sandalye 🪑.' }),
  ),
  reuse: ['tuer', 'brief', 'uhr', 'telefon'],
  test: ex(
    pick('Misafir geldi, oturacak yer lazım. Ne getirirsin?', ['der Stuhl', 'das Fenster', 'der Schrank'], 0),
    pick('Odada en büyük eşya hangisi olabilir?', ['der Schrank', 'die Lampe', 'der Brief'], 0),
    pick('`Stuhl` nasıl okunur?', ['ştul', 'stuhl', 'stul'], 0, { lang: 'tr' }),
    pick('Salonda televizyon izlerken nereye oturursun?', ['das Sofa', 'das Fenster', 'die Lampe'], 0),
    pick('Hangisi evin içinde değil, evin kendisi?', ['das Haus', 'der Tisch', 'das Bett'], 0),
  ),
  summary: [
    'Evdeki eşyalar: `das Haus`, `der Tisch`, `der Stuhl`, `das Bett`, `das Fenster`, `die Lampe`, `das Sofa`, `der Schrank`',
    'İpucu: Eşyalara Almanca adlarını yazıp yapıştır!',
  ],
});

// ---------------------------------------------------------------------------
const yiyecek = lesson({
  id: 'b-yiyecek',
  title: 'Yiyecek ve içecek',
  goal: 'Mutfakta ve markette en çok gördüğün yiyecek ve içecekleri öğreneceksin.',
  intro: ['Markette, mutfakta, kahvaltıda… Yiyecek kelimeleri her gün lazım.', 'Bu derste yeni yiyecek kelimeleri öğreneceksin ve bildiklerini tekrar edeceksin.'],
  words: [
    noun('milch', 'die', 'Milch', 'süt', { ok: 'milh', em: '🥛', cat: 'icecek' }),
    noun('tee', 'der', 'Tee', 'çay', { ok: 'tee', em: '🍵', cat: 'icecek' }),
    noun('apfel', 'der', 'Apfel', 'elma', { ok: 'apfıl', em: '🍎', cat: 'meyve' }),
    noun('banane', 'die', 'Banane', 'muz', { ok: 'banane', em: '🍌', cat: 'meyve' }),
    noun('reis', 'der', 'Reis', 'pirinç / pilav', { ok: 'rays', em: '🍚', cat: 'yiyecek' }),
    noun('fleisch', 'das', 'Fleisch', 'et', { ok: 'flayş', em: '🥩', cat: 'yiyecek' }),
    noun('gemuese', 'das', 'Gemüse', 'sebze', { ok: 'gemüze', em: '🥕', cat: 'yiyecek' }),
  ],
  reuse: ['wasser', 'brot', 'kaese', 'ei', 'zucker', 'kaffee', 'tomate'],
  gen: { spell: true },
  skills: [{ id: 'yiyecek', title: 'Yiyecek ve içecekleri adlandırmak', type: 'vocab' }],
  explain: [
    {
      title: 'Mutfakta',
      text: ['Yeni kelimeler:'],
      examples: [
        { de: 'die Milch', tr: 'süt', em: '🥛' },
        { de: 'der Tee', tr: 'çay', em: '🍵' },
        { de: 'der Apfel', tr: 'elma', em: '🍎' },
        { de: 'die Banane', tr: 'muz', em: '🍌' },
        { de: 'der Reis', tr: 'pirinç / pilav', em: '🍚' },
        { de: 'das Fleisch', tr: 'et', em: '🥩' },
        { de: 'das Gemüse', tr: 'sebze', em: '🥕' },
      ],
    },
    {
      title: 'Bildiğin kelimeler',
      text: ['Bazı yiyecekleri zaten öğrendin:'],
      pairs: [
        { tr: 'su', de: 'das Wasser' },
        { tr: 'ekmek', de: 'das Brot' },
        { tr: 'kahve', de: 'der Kaffee' },
        { tr: 'yumurta', de: 'das Ei' },
        { tr: 'peynir', de: 'der Käse' },
        { tr: 'şeker', de: 'der Zucker' },
        { tr: 'domates', de: 'die Tomate' },
      ],
    },
    {
      title: 'Okuma ipuçları',
      text: ['`Reis` [rays] ve `Fleisch` [flayş]: **ei** = ay.', '`Fleisch`: **sch** = ş.', '`Gemüse` [gemüze]: **ü** Türkçedeki gibi, **s** sesliden önce = z.'],
      warn: '`Reis` = pirinç / pilav. Türkçedeki **reis** (başkan) ile karıştırma!',
      tip: 'Markette etiketleri okumaya çalış: `Milch`, `Käse`, `Brot`… Bu kelimeleri her yerde göreceksin.',
    },
  ],
  practice: ex(
    pick('Kahvaltıda ne içersin?', ['der Tee', 'der Reis', 'das Fleisch'], 0),
    pick('Hangisi bir meyve?', ['der Apfel', 'das Fleisch', 'der Reis'], 0),
    pick('Hangisi sarı bir meyve?', ['die Banane', 'der Apfel', 'die Milch'], 0),
    pick('Pilav neyle yapılır?', ['der Reis', 'die Milch', 'der Tee'], 0),
    pick('Hangisi beyaz bir içecek?', ['die Milch', 'der Kaffee', 'der Tee'], 0),
    pick('Kasaptan ne alırsın?', ['das Fleisch', 'das Brot', 'die Milch'], 0),
    pick('Hangisi içilir?', ['das Wasser', 'das Brot', 'der Käse'], 0),
    pick('`Fleisch` nasıl okunur?', ['flayş', 'fleiş', 'fliş'], 0, { lang: 'tr' }),
    tf('der Apfel', true, { em: '🍎' }),
  ),
  review: ex(
    pick('Çayına ne koyarsın?', ['der Zucker', 'das Ei', 'der Reis'], 0),
    pick('Hangisi tatlıdır?', ['der Zucker', 'das Fleisch', 'der Reis'], 0),
  ),
  test: ex(
    pick('Menemen için hangisi lazım?', ['das Ei', 'der Apfel', 'die Banane'], 0),
    pick('`Gemüse` nasıl okunur?', ['gemüze', 'gemuse', 'cemüse'], 0, { lang: 'tr' }),
    tf('die Milch', false, { em: '🍵' }, { why: '🍵 = `der Tee`. `die Milch` = süt 🥛.' }),
    pick('Hangisi bir içecek değil?', ['das Fleisch', 'der Tee', 'die Milch'], 0),
    pick('`Reis` ne demek?', ['pirinç / pilav', 'başkan', 'et'], 0, { lang: 'tr' }),
  ),
  summary: [
    'Yiyecekler: `der Apfel`, `die Banane`, `der Reis`, `das Fleisch`, `das Gemüse` …',
    'İçecekler: `die Milch`, `der Tee`, `das Wasser`, `der Kaffee`',
    '`Reis` = pirinç / pilav – Türkçedeki “reis” değil!',
  ],
});

// ---------------------------------------------------------------------------
const renkler = lesson({
  id: 'b-renkler',
  title: 'Renkler',
  goal: 'Renklerin Almanca adlarını öğreneceksin ve “Elma kırmızıdır.” gibi ilk cümleleri okuyacaksın.',
  intro: ['Renkler her yerde: kıyafetlerde, arabalarda, meyvelerde.', 'Bu derste 8 rengi öğreneceksin. Ayrıca ilk küçük cümleleri göreceksin!'],
  words: [
    adj('rot', 'rot', 'kırmızı', { ok: 'rot', sw: '#D32F2F', cat: 'renk' }),
    adj('blau', 'blau', 'mavi', { ok: 'blau', sw: '#1E63C4', cat: 'renk' }),
    adj('gruen', 'grün', 'yeşil', { ok: 'grün', sw: '#2E9D4F', cat: 'renk' }),
    adj('gelb', 'gelb', 'sarı', { ok: 'gelp', sw: '#F2C21B', cat: 'renk' }),
    adj('schwarz', 'schwarz', 'siyah', { ok: 'şvarts', sw: '#151515', cat: 'renk' }),
    adj('weiss', 'weiß', 'beyaz', { ok: 'vays', sw: '#FFFFFF', cat: 'renk' }),
    adj('braun', 'braun', 'kahverengi', { ok: 'braun', sw: '#7B4A2A', cat: 'renk' }),
    adj('grau', 'grau', 'gri', { ok: 'grau', sw: '#8A8F94', cat: 'renk' }),
  ],
  known: ['ist'],
  gen: { spell: true },
  skills: [{ id: 'renkler', title: 'Renkleri söylemek', type: 'vocab' }],
  explain: [
    {
      title: 'Renkler',
      text: ['İşte 8 renk:'],
      table: {
        head: ['Renk', 'Almanca', 'Okunuşu'],
        rows: [
          ['kırmızı', 'rot', 'rot'],
          ['mavi', 'blau', 'blau'],
          ['yeşil', 'grün', 'grün'],
          ['sarı', 'gelb', 'gelp'],
          ['siyah', 'schwarz', 'şvarts'],
          ['beyaz', 'weiß', 'vays'],
          ['kahverengi', 'braun', 'braun'],
          ['gri', 'grau', 'grau'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Okurken',
      text: [
        '`weiß` [vays]: **w** = v, **ei** = ay, **ß** = ss.',
        '`schwarz` [şvarts]: **sch** = ş, **w** = v, **z** = ts.',
        '`gelb` [gelp]: sondaki **b**, **p** gibi okunur.',
      ],
    },
    {
      title: 'Renkler küçük harfle yazılır',
      text: ['Renkler bir eşyanın adı değildir. Bu yüzden **küçük harfle** yazılır: `rot`, `blau`, `grün`.'],
    },
    {
      title: 'Bir şeyin rengini söylemek',
      text: ['Bir eşyanın rengini söylemek için `ist` kelimesini kullanırız. `ist` = **…dır / …dir**:'],
      examples: [
        { de: 'Die Banane ist gelb.', tr: 'Muz sarıdır.', em: '🍌' },
        { de: 'Der Apfel ist rot.', tr: 'Elma kırmızıdır.', em: '🍎' },
        { de: 'Die Milch ist weiß.', tr: 'Süt beyazdır.', em: '🥛' },
      ],
      tip: 'Bu tür cümleleri ileride ayrıntılı öğreneceğiz. Şimdilik anlamını bilmen yeterli.',
    },
  ],
  practice: ex(
    pick('Domates ne renk?', ['rot', 'blau', 'grün'], 0),
    pick('Muz ne renk?', ['gelb', 'schwarz', 'blau'], 0),
    pick('Süt ne renk?', ['weiß', 'schwarz', 'rot'], 0),
    pick('Açık havada gökyüzü ne renk?', ['blau', 'braun', 'gelb'], 0),
    pick('Çimen ne renk?', ['grün', 'rot', 'grau'], 0),
    meaning('Der Apfel ist rot.', ['Elma kırmızıdır.', 'Elma yeşildir.', 'Domates kırmızıdır.'], 0),
    meaning('Die Banane ist gelb.', ['Muz sarıdır.', 'Muz kahverengidir.', 'Elma sarıdır.'], 0),
    tf('Die Milch ist schwarz.', false, { em: '🥛' }, { why: 'Süt beyazdır: `Die Milch ist weiß.`' }),
    tf('Der Apfel ist rot.', true, { em: '🍎' }),
    order('Die Banane ist gelb.', 'Muz sarıdır.'),
    gap('Die Tomate ist ___.', ['rot', 'blau', 'weiß'], 0, 'Domates kırmızıdır.'),
  ),
  review: ex(
    gap('Das Gemüse ist ___.', ['grün', 'schwarz', 'weiß'], 0, 'Sebze yeşildir.'),
    tf('Die Sonne ist gelb.', true, { em: '☀️' }),
    pick('Yağmurlu havada gökyüzü ne renk olur?', ['grau', 'gelb', 'grün'], 0),
  ),
  reuse: ['apfel', 'banane', 'milch', 'tomate'],
  test: ex(
    gap('Der Kaffee ist ___.', ['braun', 'grün', 'gelb'], 0, 'Kahve kahverengidir.'),
    meaning('Die Tür ist weiß.', ['Kapı beyazdır.', 'Pencere beyazdır.', 'Kapı siyahtır.'], 0),
    pick('Hangi renk [vays] diye okunur?', ['weiß', 'grau', 'blau'], 0),
    tf('Die Banane ist blau.', false, { em: '🍌' }, { why: 'Muz sarıdır: `Die Banane ist gelb.`' }),
    pick('Hangisi doğru yazılmış?', ['Der Apfel ist rot.', 'Der Apfel ist Rot.'], 0, { why: 'Renkler küçük harfle yazılır: `rot`.' }),
  ),
  summary: [
    'Renkler: `rot`, `blau`, `grün`, `gelb`, `schwarz`, `weiß`, `braun`, `grau`',
    'Renkler küçük harfle yazılır.',
    '`Der Apfel ist rot.` = Elma kırmızıdır. (`ist` = -dır / -dir)',
  ],
});

// ---------------------------------------------------------------------------
const sayi1 = lesson({
  id: 'b-sayi1',
  title: 'Sayılar: 0’dan 5’e',
  goal: '0’dan 5’e kadar sayıları öğreneceksin.',
  intro: ['Sayılar çok önemli: fiyatlar, saat, telefon numaraları, ev numaraları…', 'Bu derste 0’dan 5’e kadar sayıları öğreneceksin.'],
  words: [
    num('null', 'null', 'sıfır (0)', { ok: 'nul', em: '0️⃣', cat: 'sayi' }),
    num('eins', 'eins', 'bir (1)', { ok: 'ayns', em: '1️⃣', cat: 'sayi' }),
    num('zwei', 'zwei', 'iki (2)', { ok: 'tsvay', em: '2️⃣', cat: 'sayi' }),
    num('drei', 'drei', 'üç (3)', { ok: 'dray', em: '3️⃣', cat: 'sayi' }),
    num('vier', 'vier', 'dört (4)', { ok: 'fiir', em: '4️⃣', cat: 'sayi' }),
    num('fuenf', 'fünf', 'beş (5)', { ok: 'fünf', em: '5️⃣', cat: 'sayi' }),
  ],
  gen: { spell: true },
  skills: [{ id: 'sayi-0-5', title: '0’dan 5’e kadar saymak', type: 'vocab' }],
  explain: [
    {
      title: 'Sayılar',
      table: {
        head: ['Rakam', 'Almanca', 'Okunuşu'],
        rows: [
          ['0', 'null', 'nul'],
          ['1', 'eins', 'ayns'],
          ['2', 'zwei', 'tsvay'],
          ['3', 'drei', 'dray'],
          ['4', 'vier', 'fiir'],
          ['5', 'fünf', 'fünf'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Okurken',
      text: ['`zwei` [tsvay]: **z** = ts, **w** = v, **ei** = ay.', '`vier` [fiir]: **v** = f, **ie** = uzun i.', '`drei` [dray] ve `eins` [ayns]: **ei** = ay.'],
      tip: 'Telefonda Almanlar bazen 2 için “zwo” der. Böylece `zwei` ve `drei` karışmaz.',
    },
  ],
  practice: ex(
    pick('Kaç tane elma var? 🍎🍎🍎', ['drei', 'zwei', 'vier'], 0),
    pick('Kaç tane? 🍌🍌', ['zwei', 'drei', 'eins'], 0),
    pick('Kaç tane? 🥚🥚🥚🥚', ['vier', 'fünf', 'drei'], 0),
    pick('Kaç tane? ⭐⭐⭐⭐⭐', ['fünf', 'vier', 'zwei'], 0),
    pick('Hangisi “sıfır”?', ['null', 'eins', 'vier'], 0),
    pick('`vier` nasıl okunur?', ['fiir', 'viir', 'vayr'], 0, { lang: 'tr' }),
    pick('`zwei` nasıl okunur?', ['tsvay', 'zvey', 'svay'], 0, { lang: 'tr' }),
    pick('2 + 1 = ?', ['drei', 'zwei', 'vier'], 0),
    pick('5 − 1 = ?', ['vier', 'fünf', 'drei'], 0),
  ),
  review: ex(
    pick('Telefon numarası: 0 3 5. Almanca nasıl okunur?', ['null – drei – fünf', 'null – zwei – fünf', 'eins – drei – fünf'], 0),
    pick('Kaç tane? 👶', ['eins', 'zwei', 'null'], 0),
  ),
  test: ex(
    pick('Kaç kişi? 👨 👩 👧', ['drei', 'zwei', 'vier'], 0),
    pick('4 − 4 = ?', ['null', 'eins', 'vier'], 0),
    pick('Hangisi [ayns] diye okunur?', ['eins', 'drei', 'zwei'], 0),
    pick('1 + 1 = ?', ['zwei', 'eins', 'drei'], 0),
    pick('Ev numarası 5. Almanca:', ['fünf', 'vier', 'drei'], 0),
  ),
  summary: ['0 `null` · 1 `eins` · 2 `zwei` · 3 `drei` · 4 `vier` · 5 `fünf`'],
});

// ---------------------------------------------------------------------------
const sayi2 = lesson({
  id: 'b-sayi2',
  title: 'Sayılar: 6’dan 10’a',
  goal: '6’dan 10’a kadar sayıları öğreneceksin. Sonunda 0’dan 10’a kadar sayabileceksin.',
  intro: ['Önceki derste 0’dan 5’e kadar saydın. Şimdi 10’a kadar devam ediyoruz.'],
  words: [
    num('sechs', 'sechs', 'altı (6)', { ok: 'zeks', em: '6️⃣', cat: 'sayi' }),
    num('sieben', 'sieben', 'yedi (7)', { ok: 'ziibın', em: '7️⃣', cat: 'sayi' }),
    num('acht', 'acht', 'sekiz (8)', { ok: 'aht', em: '8️⃣', cat: 'sayi' }),
    num('neun', 'neun', 'dokuz (9)', { ok: 'noyn', em: '9️⃣', cat: 'sayi' }),
    num('zehn', 'zehn', 'on (10)', { ok: 'tseen', em: '🔟', cat: 'sayi' }),
  ],
  reuse: ['null', 'eins', 'zwei', 'drei', 'vier', 'fuenf'],
  gen: { spell: true },
  skills: [{ id: 'sayi-6-10', title: '6’dan 10’a kadar saymak', type: 'vocab' }],
  explain: [
    {
      title: '6’dan 10’a',
      table: {
        head: ['Rakam', 'Almanca', 'Okunuşu'],
        rows: [
          ['6', 'sechs', 'zeks'],
          ['7', 'sieben', 'ziibın'],
          ['8', 'acht', 'aht'],
          ['9', 'neun', 'noyn'],
          ['10', 'zehn', 'tseen'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Okurken',
      text: [
        '`sechs` [zeks]: **s** sesliden önce = z, **chs** = ks.',
        '`sieben` [ziibın]: **ie** = uzun i.',
        '`acht` [aht]: **ch** = h.',
        '`neun` [noyn]: **eu** = oy.',
        '`zehn` [tseen]: **z** = ts, **h** okunmaz.',
      ],
      tip: 'Gördün mü? Öğrendiğin harf kuralları burada da işe yarıyor!',
    },
    {
      title: '0’dan 10’a',
      text: ['Artık 0’dan 10’a kadar sayabilirsin:', '`null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn`'],
    },
  ],
  practice: ex(
    pick('Kaç tane? 🍎🍎🍎🍎🍎🍎', ['sechs', 'sieben', 'fünf'], 0),
    pick('5 + 3 = ?', ['acht', 'sechs', 'neun'], 0),
    pick('10 − 1 = ?', ['neun', 'zehn', 'acht'], 0),
    pick('Bir haftada kaç gün var?', ['sieben', 'sechs', 'acht'], 0),
    pick('İki elinde toplam kaç parmak var?', ['zehn', 'acht', 'fünf'], 0),
    pick('`neun` nasıl okunur?', ['noyn', 'neun', 'nayn'], 0, { lang: 'tr' }),
    pick('`acht` nasıl okunur?', ['aht', 'açt', 'akt'], 0, { lang: 'tr' }),
    pick('`zehn` nasıl okunur?', ['tseen', 'zehn', 'sehn'], 0, { lang: 'tr' }),
    gap('sechs, sieben, ___', ['acht', 'neun', 'fünf'], 0, undefined, { q: 'Sırayı tamamla.' }),
    gap('acht, neun, ___', ['zehn', 'sieben', 'sechs'], 0, undefined, { q: 'Sırayı tamamla.' }),
  ),
  review: ex(
    gap('drei, vier, ___', ['fünf', 'sechs', 'zwei'], 0, undefined, { q: 'Sırayı tamamla.' }),
    pick('Telefon: 0 7 9. Almanca nasıl okunur?', ['null – sieben – neun', 'null – acht – neun', 'null – sieben – zehn'], 0),
  ),
  test: ex(
    pick('6 + 4 = ?', ['zehn', 'neun', 'acht'], 0),
    pick('Hangisi [ziibın] diye okunur?', ['sieben', 'sechs', 'zehn'], 0),
    pick('Kaç tane? ⭐⭐⭐⭐⭐⭐⭐⭐', ['acht', 'sechs', 'neun'], 0),
    pick('Örümceğin kaç bacağı var? 🕷️', ['acht', 'sechs', 'vier'], 0),
    gap('fünf, sechs, ___', ['sieben', 'acht', 'vier'], 0, undefined, { q: 'Sırayı tamamla.' }),
  ),
  summary: ['6 `sechs` · 7 `sieben` · 8 `acht` · 9 `neun` · 10 `zehn`', 'Artık 0’dan 10’a kadar sayabilirsin!'],
});

// ---------------------------------------------------------------------------
const sayi3 = lesson({
  id: 'b-sayi3',
  title: 'Sayılar: 11’den 20’ye',
  goal: '11’den 20’ye kadar sayıları ve bunların kolay kuralını öğreneceksin.',
  intro: ['Bu derste 11’den 20’ye kadar sayacağız.', 'Merak etme: 13’ten 19’a kadar sayıların çok kolay bir kuralı var. Kuralı öğrenince hepsini okuyabilirsin.'],
  words: [
    num('elf', 'elf', 'on bir (11)', { ok: 'elf', cat: 'sayi' }),
    num('zwoelf', 'zwölf', 'on iki (12)', { ok: 'tsvölf', cat: 'sayi' }),
    num('dreizehn', 'dreizehn', 'on üç (13)', { ok: 'draytseen', cat: 'sayi' }),
    num('vierzehn', 'vierzehn', 'on dört (14)', { ok: 'fiirtseen', cat: 'sayi' }),
    num('fuenfzehn', 'fünfzehn', 'on beş (15)', { ok: 'fünftseen', cat: 'sayi' }),
    num('sechzehn', 'sechzehn', 'on altı (16)', { ok: 'zehtseen', cat: 'sayi' }),
    num('siebzehn', 'siebzehn', 'on yedi (17)', { ok: 'ziiptseen', cat: 'sayi' }),
    num('achtzehn', 'achtzehn', 'on sekiz (18)', { ok: 'ahttseen', cat: 'sayi' }),
    num('neunzehn', 'neunzehn', 'on dokuz (19)', { ok: 'noyntseen', cat: 'sayi' }),
    num('zwanzig', 'zwanzig', 'yirmi (20)', { ok: 'tsvantsih', cat: 'sayi' }),
  ],
  reuse: ['sechs', 'sieben', 'acht', 'neun', 'zehn'],
  skills: [{ id: 'sayi-11-20', title: '11’den 20’ye kadar saymak', type: 'vocab' }],
  explain: [
    {
      title: '11 ve 12 özel',
      text: ['**11** ve **12** için özel kelimeler var:'],
      examples: [
        { de: 'elf', tr: '11', ok: 'elf' },
        { de: 'zwölf', tr: '12', ok: 'tsvölf' },
      ],
    },
    {
      title: '13’ten 19’a: ters söylenir!',
      text: [
        'Türkçede **on üç** deriz: önce on, sonra üç.',
        'Almancada tersi: önce **üç**, sonra **on**: `drei` + `zehn` = `dreizehn`.',
      ],
      pairs: [
        { tr: '13 = on üç', de: 'drei{zehn}' },
        { tr: '14 = on dört', de: 'vier{zehn}' },
        { tr: '15 = on beş', de: 'fünf{zehn}' },
        { tr: '18 = on sekiz', de: 'acht{zehn}' },
        { tr: '19 = on dokuz', de: 'neun{zehn}' },
      ],
      tip: 'Kolay kural: Sayının sonundaki **-zehn** = on. Önce birler söylenir: `vierzehn` = dört + on = 14.',
    },
    {
      title: 'İki küçük değişiklik',
      text: ['Sadece iki sayıda küçük bir değişiklik var:', '16 = `sechzehn` (sechs değil, **sech**)', '17 = `siebzehn` (sieben değil, **sieb**)'],
      warn: '`sechzehn` ve `siebzehn` yazarken dikkat: bazı harfler düşer.',
    },
    {
      title: '20',
      text: ['**20** = `zwanzig` [tsvantsih]. Sondaki **-zig** onluklar için kullanılır. Sonraki derste göreceğiz: 30, 40, 50…'],
    },
  ],
  practice: ex(
    pick('Hangisi 13?', ['dreizehn', 'zwölf', 'neunzehn'], 0),
    pick('Hangisi 16?', ['sechzehn', 'siebzehn', 'sechs'], 0),
    pick('`vierzehn` kaç?', ['14', '40', '4'], 0, { lang: 'tr' }),
    pick('`achtzehn` kaç?', ['18', '80', '8'], 0, { lang: 'tr' }),
    pick('`zwölf` kaç?', ['12', '11', '20'], 0, { lang: 'tr' }),
    pick('`elf` kaç?', ['11', '12', '10'], 0, { lang: 'tr' }),
    pick('10 + 5 = ?', ['fünfzehn', 'fünf', 'zehn'], 0),
    pick('20 − 1 = ?', ['neunzehn', 'neun', 'achtzehn'], 0),
    pick('Bir yılda kaç ay var?', ['zwölf', 'elf', 'zehn'], 0),
    gap('elf, zwölf, ___', ['dreizehn', 'vierzehn', 'zehn'], 0, undefined, { q: 'Sırayı tamamla.' }),
    pick('`zwanzig` kaç?', ['20', '12', '2'], 0, { lang: 'tr' }),
  ),
  review: ex(
    pick('Ev numarası 17. Almanca nasıl okunur?', ['siebzehn', 'sieben', 'zwölf'], 0),
    pick('16 nasıl yazılır?', ['sechzehn', 'sechszehn'], 0, { lang: 'tr', why: 'Doğrusu: `sechzehn` – **s** harfi düşer.' }),
  ),
  test: ex(
    pick('`neunzehn` kaç?', ['19', '90', '9'], 0, { lang: 'tr' }),
    pick('`fünfzehn` kaç?', ['15', '50', '5'], 0, { lang: 'tr' }),
    pick('Hangisi 11?', ['elf', 'zwölf', 'eins'], 0),
    pick('10 + 10 = ?', ['zwanzig', 'zehn', 'zwölf'], 0),
    pick('17 nasıl yazılır?', ['siebzehn', 'siebenzehn'], 0, { lang: 'tr', why: 'Doğrusu: `siebzehn` – **en** düşer.' }),
  ),
  summary: [
    '11 `elf` · 12 `zwölf`',
    '13–19: önce birler, sonra **-zehn**: `dreizehn`, `vierzehn` …',
    'Dikkat: 16 `sechzehn`, 17 `siebzehn`',
    '20 `zwanzig`',
  ],
});

// ---------------------------------------------------------------------------
const sayi4 = lesson({
  id: 'b-sayi4',
  title: 'Sayılar: 20’den 100’e',
  goal: 'Onlukları (30, 40, 50 …) ve 21, 35, 99 gibi sayıları okumayı öğreneceksin.',
  intro: ['Fiyatlarda, yaşlarda, adreslerde büyük sayılar çok önemli.', 'Bu derste Almanca sayıların en önemli kuralını öğreneceksin: **önce birler, sonra onlar!**'],
  words: [
    num('dreissig', 'dreißig', 'otuz (30)', { ok: 'draysih', cat: 'sayi' }),
    num('vierzig', 'vierzig', 'kırk (40)', { ok: 'fiirtsih', cat: 'sayi' }),
    num('fuenfzig', 'fünfzig', 'elli (50)', { ok: 'fünftsih', cat: 'sayi' }),
    num('sechzig', 'sechzig', 'altmış (60)', { ok: 'zehtsih', cat: 'sayi' }),
    num('siebzig', 'siebzig', 'yetmiş (70)', { ok: 'ziiptsih', cat: 'sayi' }),
    num('achtzig', 'achtzig', 'seksen (80)', { ok: 'ahtsih', cat: 'sayi' }),
    num('neunzig', 'neunzig', 'doksan (90)', { ok: 'noyntsih', cat: 'sayi' }),
    num('hundert', 'hundert', 'yüz (100)', { ok: 'hundırt', em: '💯', cat: 'sayi' }),
  ],
  known: [
    'einundzwanzig',
    'zweiundzwanzig',
    'dreiundzwanzig',
    'fünfundzwanzig',
    'fünfunddreißig',
    'fünfundvierzig',
    'vierundfünfzig',
    'zweiundfünfzig',
    'achtundfünfzig',
    'einundsechzig',
    'siebenundsechzig',
    'sechsundsiebzig',
    'vierundsiebzig',
    'siebenundvierzig',
    'dreiundachtzig',
    'neunundneunzig',
  ],
  reuse: ['zwanzig', 'elf', 'zwoelf', 'dreizehn'],
  skills: [{ id: 'sayi-21-100', title: '21’den 100’e kadar sayıları okumak', type: 'vocab' }],
  explain: [
    {
      title: 'Onluklar: -zig',
      text: ['Onluklar (20, 30, 40 …) **-zig** ile biter. Sadece 30 biraz farklı: `dreißig` (**ß** ile).'],
      table: {
        head: ['Sayı', 'Almanca'],
        rows: [
          ['20', 'zwanzig'],
          ['30', 'dreißig'],
          ['40', 'vierzig'],
          ['50', 'fünfzig'],
          ['60', 'sechzig'],
          ['70', 'siebzig'],
          ['80', 'achtzig'],
          ['90', 'neunzig'],
          ['100', 'hundert'],
        ],
        deCols: [1],
      },
    },
    {
      title: '21, 22, 23 …: yine ters!',
      text: [
        'Türkçede **yirmi bir** deriz. Almancada **bir ve yirmi** deriz!',
        '`und` = **ve**. Önce birler, sonra `und`, sonra onlar. Hepsi tek kelime olarak yazılır.',
      ],
      examples: [
        { de: 'ein{und}zwanzig', tr: '21 (bir ve yirmi)' },
        { de: 'zwei{und}zwanzig', tr: '22 (iki ve yirmi)' },
        { de: 'fünf{und}dreißig', tr: '35 (beş ve otuz)' },
        { de: 'neun{und}neunzig', tr: '99 (dokuz ve doksan)' },
      ],
      tip: 'Uzun bir sayıyı okurken önce **und** kelimesini bul. **und**’dan önceki kısım birler, sonraki kısım onlardır.',
    },
    {
      title: 'Fiyatlarda dikkat!',
      text: ['Markette, doktorda, telefonda sayıları dikkatle oku.'],
      warn: '25 ve 52 çok karışır! `fünfundzwanzig` = 5 + 20 = **25**. `zweiundfünfzig` = 2 + 50 = **52**. Önce gördüğün sayı **birler** basamağıdır.',
    },
  ],
  practice: ex(
    pick('`vierzig` kaç?', ['40', '14', '4'], 0, { lang: 'tr' }),
    pick('`achtzig` kaç?', ['80', '18', '8'], 0, { lang: 'tr' }),
    pick('Hangisi 30?', ['dreißig', 'dreizehn', 'drei'], 0),
    pick('Hangisi 50?', ['fünfzig', 'fünfzehn', 'fünf'], 0),
    pick('`einundzwanzig` kaç?', ['21', '12', '201'], 0, { lang: 'tr' }),
    pick('`fünfundzwanzig` kaç?', ['25', '52', '205'], 0, { lang: 'tr' }),
    pick('`zweiundfünfzig` kaç?', ['52', '25', '502'], 0, { lang: 'tr' }),
    pick('Hangisi 45?', ['fünfundvierzig', 'vierundfünfzig', 'fünfzig'], 0),
    pick('Hangisi 67?', ['siebenundsechzig', 'sechsundsiebzig', 'siebzig'], 0),
    pick('Bir saatte kaç dakika var?', ['sechzig', 'sechzehn', 'sechs'], 0),
    pick('50 + 50 = ?', ['hundert', 'fünfzig', 'achtzig'], 0),
    pick('Fiyat 2,99 €. “99” Almanca nasıl söylenir?', ['neunundneunzig', 'neunzig', 'neunzehn'], 0),
  ),
  review: ex(
    pick('`dreiundachtzig` kaç?', ['83', '38', '803'], 0, { lang: 'tr' }),
    pick('Hangisi 74?', ['vierundsiebzig', 'siebenundvierzig', 'vierzig'], 0),
  ),
  test: ex(
    pick('`vierundsiebzig` kaç?', ['74', '47', '704'], 0, { lang: 'tr' }),
    pick('Hangisi 90?', ['neunzig', 'neunzehn', 'neun'], 0),
    pick('Hangisi 61?', ['einundsechzig', 'sechzig', 'sechzehn'], 0),
    pick('`achtundfünfzig` kaç?', ['58', '85', '508'], 0, { lang: 'tr' }),
    pick('Hangisi 100?', ['hundert', 'zehn', 'neunzig'], 0),
  ),
  summary: [
    'Onluklar: `zwanzig`, `dreißig`, `vierzig`, `fünfzig`, `sechzig`, `siebzig`, `achtzig`, `neunzig`, `hundert`',
    '21 = `einundzwanzig`: önce birler, sonra **und**, sonra onlar.',
    'Dikkat: 25 `fünfundzwanzig` – 52 `zweiundfünfzig`',
  ],
});

export const CH2: ChapterDef = {
  id: 'b2',
  title: 'İlk kelimeler',
  description: 'Selamlaşma, kişiler, aile, evdeki eşyalar, yiyecekler, renkler ve sayılar.',
  topics: [
    { id: 'b2-1', title: 'Selamlaşma ve nezaket', lessons: [selam, nasilsin, nezaket] },
    { id: 'b2-2', title: 'Kişiler ve aile', lessons: [insanlar, aile] },
    { id: 'b2-3', title: 'Evde ve mutfakta', lessons: [ev, yiyecek] },
    { id: 'b2-4', title: 'Renkler', lessons: [renkler] },
    { id: 'b2-5', title: 'Sayılar', lessons: [sayi1, sayi2, sayi3, sayi4] },
  ],
};
