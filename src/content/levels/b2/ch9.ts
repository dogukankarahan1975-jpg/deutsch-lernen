// B2 – Bölüm 9: Dilin incelikleri ve bağımsız okuma (Redewendungen, Modalpartikeln, selbstständiges Lesen)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const redewendungen = lesson({
  id: 'b2-redewendungen',
  title: 'Deyimler',
  goal: 'Sık kullanılan Almanca deyimleri ve anlamlarını öğreneceksin: `Ich drücke dir die Daumen!` = Sana şans diliyorum!',
  intro: [
    'Her dilde, anlamı kelimelerin tek tek anlamından farklı olan **deyimler** vardır. Türkçede “etekleri zil çalmak” deriz – kimsenin eteğinde zil yoktur!',
    'Almancada da böyle deyimler çoktur. Bu derste günlük hayatta en sık duyacağın ve okuyacağın deyimleri öğreneceksin.',
  ],
  words: [
    phrase('daumen-druecken', 'jemandem die Daumen drücken', 'birine şans dilemek', { ok: 'yeemandım dii daumın drükın', forms: ['drücke', 'drückt'] }),
    phrase('nur-bahnhof', 'Ich verstehe nur Bahnhof.', 'Hiçbir şey anlamıyorum.', { ok: 'ih ferştee-e nuur baanhoof' }),
    phrase('auf-die-nerven', 'jemandem auf die Nerven gehen', 'birinin sinirine dokunmak', { ok: 'yeemandım auf dii nerfın gee-ın', forms: ['geht', 'gehst'] }),
    phrase('unter-vier-augen', 'unter vier Augen', 'baş başa, iki kişi arasında', { ok: 'untır fiir augın' }),
    phrase('nicht-mein-ding', 'Das ist nicht mein Ding.', 'Bu bana göre değil.', { ok: 'das ist niht mayn ding' }),
    phrase('tomaten-auf-den-augen', 'Tomaten auf den Augen haben', 'burnunun dibindekini görmemek', { ok: 'tomaatın auf deen augın haabın' }),
    phrase('nagel-auf-den-kopf', 'den Nagel auf den Kopf treffen', 'tam üstüne basmak', { ok: 'deen naagıl auf deen kopf trefın' }),
  ],
  known: ['diesem', 'Drucker', 'ganze'],
  reuse: ['bahnhof', 'laerm', 'chef'],
  skills: [{ id: 'redewendungen', title: 'Sık kullanılan deyimler', type: 'vocab' }],
  explain: [
    {
      title: 'Deyim nedir?',
      pairs: [
        { tr: 'Kelime kelime: Sana başparmaklarımı bastırıyorum.', de: 'Ich drücke dir die {Daumen}.' },
        { tr: 'Gerçek anlamı: Sana şans diliyorum!', de: 'Ich drücke dir die Daumen!' },
      ],
      text: ['Deyimi kelime kelime çevirirsen anlam çıkmaz. Deyimi **bütün olarak** öğren.'],
      tip: 'Almanlar birine şans dilerken başparmaklarını avuçlarının içine alıp bastırır – örneğin bir sınavdan ya da iş görüşmesinden önce.',
    },
    {
      title: 'Anlamamak ve görmemek',
      examples: [
        { de: 'Der Arzt hat so schnell gesprochen – ich habe nur Bahnhof verstanden.', tr: 'Doktor o kadar hızlı konuştu ki hiçbir şey anlamadım.' },
        { de: 'Der Schlüssel liegt doch vor dir! Hast du Tomaten auf den Augen?', tr: 'Anahtar önünde duruyor! Burnunun dibindekini görmüyor musun?' },
      ],
      tip: '`Ich verstehe nur Bahnhof.` Türkçedeki “Bana Çince gibi geliyor.” sözüne benzer.',
    },
    {
      title: 'İnsanlar arasında',
      examples: [
        { de: 'Der Lärm geht mir auf die Nerven.', tr: 'Gürültü sinirime dokunuyor.' },
        { de: 'Können wir unter vier Augen sprechen?', tr: 'Baş başa konuşabilir miyiz?' },
        { de: 'Fußball ist nicht mein Ding.', tr: 'Futbol bana göre değil.' },
      ],
      tip: '`unter vier Augen` = iki kişi, dört göz: Başka kimse duymasın.',
    },
    {
      title: 'Tam isabet',
      examples: [{ de: 'Mit diesem Satz hast du den Nagel auf den Kopf getroffen.', tr: 'Bu cümleyle tam üstüne bastın.' }],
      tip: 'Türkçede: “taşı gediğine koymak”, “tam on ikiden vurmak”.',
    },
  ],
  practice: ex(
    gap('Morgen hast du die Prüfung? Ich drücke dir die ___!', ['Daumen', 'Nerven', 'Augen'], 0, 'Yarın sınavın mı var? Sana şans diliyorum!'),
    gap('Ich verstehe nur ___.', ['Bahnhof', 'Daumen', 'Tomaten'], 0, 'Hiçbir şey anlamıyorum.'),
    gap('Der Lärm geht mir auf die ___.', ['Nerven', 'Augen', 'Daumen'], 0, 'Gürültü sinirime dokunuyor.'),
    gap('Können wir unter vier ___ sprechen?', ['Augen', 'Nerven', 'Daumen'], 0, 'Baş başa konuşabilir miyiz?'),
    gap('Fußball ist nicht mein ___.', ['Ding', 'Bahnhof', 'Kopf'], 0, 'Futbol bana göre değil.'),
    meaning('Ich drücke dir die Daumen!', ['Sana şans diliyorum!', 'Parmağımı acıttım!', 'Elini sıkıyorum!'], 0),
    meaning('Hast du Tomaten auf den Augen?', ['Burnunun dibindekini görmüyor musun?', 'Domates sever misin?', 'Gözlerin ağrıyor mu?'], 0),
    meaning('Du hast den Nagel auf den Kopf getroffen.', ['Tam üstüne bastın.', 'Başını çarptın.', 'Bir çivi buldun.'], 0),
    pick('Deyimleri nasıl öğrenmelisin?', ['Bütün olarak, anlamıyla birlikte', 'Kelime kelime çevirerek', 'Hiç öğrenmemelisin'], 0, { lang: 'tr' }),
    pick('Komşun sürekli gürültü yapıyor. Hangisini söylersin?', ['Der Lärm geht mir auf die Nerven.', 'Ich drücke dir die Daumen.', 'Das ist nicht mein Ding.'], 0),
    situation('Arkadaşının yarın iş görüşmesi var. Ona şans diliyorsun.', ['Ich drücke dir die Daumen!', 'Ich verstehe nur Bahnhof!', 'Du gehst mir auf die Nerven!'], 0),
    compare(['Ich drücke dir die Daumen.', 'Ich drücke dich die Daumen.'], 0, { why: '`jemandem die Daumen drücken` – Dativ: `dir`.' }),
    translate('baş başa', ['unter vier Augen', 'auf die Nerven', 'nur Bahnhof'], 0),
    match('Eşleştir.', [
      ['Ich verstehe nur Bahnhof.', 'Hiçbir şey anlamıyorum.'],
      ['unter vier Augen', 'baş başa'],
      ['Das ist nicht mein Ding.', 'Bu bana göre değil.'],
      ['jemandem die Daumen drücken', 'şans dilemek'],
    ]),
    order('Ich drücke dir die Daumen.', 'Sana şans diliyorum.'),
    err('Der Lärm geht mir auf die Augen.', 6, 'Nerven', 'Gürültü sinirime dokunuyor.', 'Deyim: `auf die Nerven gehen`.'),
    read({ title: 'İş yerinde bir gün', dialog: [
      { who: 'Emre', de: 'Heute hatte der Chef eine lange Besprechung. Ich habe nur Bahnhof verstanden.' },
      { who: 'Elif', de: 'Ich auch! Und der Drucker hat die ganze Zeit Lärm gemacht. Das ging mir auf die Nerven.' },
      { who: 'Emre', de: 'Morgen möchte ich mit dem Chef unter vier Augen sprechen. Ich möchte mehr Homeoffice.' },
      { who: 'Elif', de: 'Gute Idee! Ich drücke dir die Daumen.' },
    ] }, [
      { q: 'Emre toplantıyı anladı mı?', opts: ['Hayır, hiçbir şey anlamadı', 'Evet, her şeyi anladı', 'Toplantıya gitmedi'], a: 0 },
      { q: 'Elif’in sinirine ne dokundu?', opts: ['Yazıcının gürültüsü', 'Patron', 'Emre'], a: 0 },
      { q: 'Emre yarın ne yapmak istiyor?', opts: ['Patronla baş başa konuşmak', 'İzin almak', 'İşten ayrılmak'], a: 0 },
      { q: 'Elif ne diyor?', opts: ['Şans diliyor', 'Bunun kötü bir fikir olduğunu söylüyor', 'Onunla gelmek istiyor'], a: 0 },
    ]),
    typeIn('Eksik kelimeyi yaz.', ['Daumen'], { de: 'Ich drücke dir die ___!', tr: 'Sana şans diliyorum!' }),
  ),
  review: ex(
    tf('Ich verstehe nur Bahnhof.', true, { tr: 'Hiçbir şey anlamıyorum.' }),
    gap('Können wir unter vier ___ sprechen?', ['Augen', 'Daumen', 'Tomaten'], 0, 'Baş başa konuşabilir miyiz?'),
  ),
  test: ex(
    gap('Kochen ist nicht mein ___.', ['Ding', 'Kopf', 'Bahnhof'], 0, 'Yemek yapmak bana göre değil.'),
    meaning('Der Lärm geht mir auf die Nerven.', ['Gürültü sinirime dokunuyor.', 'Gürültüyü seviyorum.', 'Hiç gürültü yok.'], 0),
    translate('Hiçbir şey anlamıyorum.', ['Ich verstehe nur Bahnhof.', 'Ich habe Tomaten auf den Augen.', 'Das ist nicht mein Ding.'], 0),
    pick('`den Nagel auf den Kopf treffen` ne demek?', ['tam üstüne basmak, tam isabet', 'başını çarpmak', 'çivi çakmak'], 0, { lang: 'tr' }),
    compare(['Du gehst mir auf die Nerven.', 'Du gehst mich auf die Nerven.'], 0, { why: '`jemandem auf die Nerven gehen` – Dativ: `mir`.' }),
    typeIn('Eksik kelimeyi yaz.', ['Bahnhof'], { de: 'Ich verstehe nur ___.', tr: 'Hiçbir şey anlamıyorum.' }),
  ),
  summary: [
    'Deyimler bütün olarak öğrenilir: `Ich drücke dir die Daumen!` = Şans diliyorum! · `Ich verstehe nur Bahnhof.` = Hiçbir şey anlamıyorum.',
    '`Das geht mir auf die Nerven.` = Sinirime dokunuyor. · `unter vier Augen` = baş başa · `Das ist nicht mein Ding.` = Bana göre değil.',
    '`Tomaten auf den Augen haben` = burnunun dibindekini görmemek · `den Nagel auf den Kopf treffen` = tam üstüne basmak',
  ],
});

// ---------------------------------------------------------------------------
const partikeln = lesson({
  id: 'b2-partikeln',
  title: 'Küçük kelimeler: doch, mal, ja',
  goal: 'Cümleye duygu katan küçük kelimeleri öğreneceksin: `Komm doch mal vorbei!` = Bir uğrasana!',
  intro: [
    'Almanlar konuşurken ve kısa mesajlarda küçük kelimeler kullanır: `doch`, `mal`, `ja`, `eben`, `eigentlich`, `ruhig`.',
    'Bu kelimeler cümlenin anlamını değiştirmez ama **duygu** katar: kibarlık, şaşkınlık, sabır. Türkçedeki “-sana”, “ya”, “işte”, “bu arada” gibi.',
  ],
  words: [
    phrase('komm-doch-mal', 'Komm doch mal vorbei!', 'Bir uğrasana!', { ok: 'kom doh maal forbay' }),
    phrase('schau-mal', 'Schau mal!', 'Baksana!', { ok: 'şau maal' }),
    phrase('das-ist-ja-toll', 'Das ist ja toll!', 'Bu harika ya!', { ok: 'das ist yaa tol' }),
    phrase('das-ist-eben-so', 'Das ist eben so.', 'Ne yapalım, öyle işte.', { ok: 'das ist eebın zoo' }),
    adv('eigentlich', 'eigentlich', 'aslında; bu arada (soruda)', { ok: 'aygıntlih' }),
    phrase('setz-dich-ruhig', 'Setz dich ruhig!', 'Rahatça otur!', { ok: 'zets dih ruuih' }),
  ],
  known: ['vorbei', 'toll', 'Keks', 'Nimm', 'rein', 'Börek', 'Bring', 'halt'],
  reuse: ['ruhig'],
  skills: [{ id: 'partikeln', title: 'Küçük kelimeler: doch, mal, ja, eben, eigentlich, ruhig', type: 'communication' }],
  explain: [
    {
      title: 'Küçük kelimeler, büyük etki',
      pairs: [
        { tr: 'Gel! (emir, sert)', de: 'Komm!' },
        { tr: 'Gelsene! (kibar, samimi)', de: 'Komm {doch} {mal}!' },
      ],
      text: ['`doch` ve `mal` bir emri **yumuşatır**. Cümle daha kibar ve samimi olur.'],
      tip: 'Türkçede de “Gel!” yerine “Gelsene!”, “Bakar mısın?” deriz.',
    },
    {
      title: '`mal` ve `doch`',
      examples: [
        { de: 'Schau mal!', tr: 'Baksana!' },
        { de: 'Kannst du mal kurz helfen?', tr: 'Bir saniye yardım edebilir misin?' },
        { de: 'Komm doch mal vorbei!', tr: 'Bir uğrasana!' },
        { de: 'Das weißt du doch!', tr: 'Bunu biliyorsun ya! (hatırlatma)' },
      ],
      tip: '`mal` = “bir” (kısaca, kibarca). `doch` = “-sana” ya da “… biliyorsun ya”.',
    },
    {
      title: '`ja` ve `eben`',
      examples: [
        { de: 'Das ist ja toll!', tr: 'Bu harika ya! (şaşkınlık)' },
        { de: 'Du bist ja ganz nass!', tr: 'Sırılsıklam olmuşsun ya! (şaşkınlık)' },
        { de: 'Das ist eben so.', tr: 'Ne yapalım, öyle işte.' },
      ],
      tip: '`ja` burada “evet” değildir, şaşkınlık bildirir. `eben` (güneyde: `halt`) = “ne yapalım, durum bu”.',
    },
    {
      title: '`eigentlich` ve `ruhig`',
      examples: [
        { de: 'Eigentlich wollte ich heute putzen, aber ich bin zu müde.', tr: 'Aslında bugün temizlik yapmak istiyordum ama çok yorgunum.' },
        { de: 'Wie heißen Sie eigentlich?', tr: 'Bu arada adınız neydi?' },
        { de: 'Setz dich ruhig! Nimm dir ruhig einen Keks!', tr: 'Rahatça otur! Çekinmeden bir kurabiye al!' },
      ],
      tip: '`ruhig` burada “sakin” değil: “çekinme, rahat ol” demektir. Misafirlere çok söylenir.',
    },
  ],
  practice: ex(
    gap('Komm doch ___ vorbei!', ['mal', 'ja', 'eben'], 0, 'Bir uğrasana!'),
    gap('Das ist ___ toll!', ['ja', 'mal', 'eben'], 0, 'Bu harika ya!'),
    gap('Das ist ___ so.', ['eben', 'mal', 'ruhig'], 0, 'Ne yapalım, öyle işte.'),
    gap('Setz dich ___!', ['ruhig', 'eben', 'eigentlich'], 0, 'Rahatça otur!'),
    gap('___ wollte ich heute putzen, aber ich bin zu müde.', ['Eigentlich', 'Ruhig', 'Mal'], 0, 'Aslında bugün temizlik yapmak istiyordum ama çok yorgunum.'),
    meaning('Kannst du mal kurz helfen?', ['Bir saniye yardım edebilir misin?', 'Hiç yardım etmiyorsun!', 'Yardıma ihtiyacım yok.'], 0),
    meaning('Du bist ja ganz nass!', ['Sırılsıklam olmuşsun ya!', 'Evet, ıslağım.', 'Islanmak istemiyorum.'], 0),
    meaning('Wie heißen Sie eigentlich?', ['Bu arada adınız neydi?', 'Adınızı söylemeyin.', 'Adınız çok güzel.'], 0),
    pick('`Komm doch mal vorbei!` nasıl bir cümle?', ['Samimi, kibar bir davet', 'Sert bir emir', 'Bir soru'], 0, { lang: 'tr' }),
    pick('`Das ist ja toll!` cümlesinde `ja` ne demek?', ['Şaşkınlık bildirir (… ya!)', 'Evet', 'Hayır'], 0, { lang: 'tr' }),
    situation('Misafirin kapıda bekliyor. Rahatça içeri girmesini söylüyorsun.', ['Komm ruhig rein!', 'Komm eben rein!', 'Komm eigentlich rein!'], 0),
    compare(['Setz dich ruhig!', 'Setz dich eigentlich!'], 0, { why: 'Misafire: `Setz dich ruhig!` = Rahatça otur!' }),
    translate('aslında', ['eigentlich', 'ruhig', 'eben'], 0),
    match('Eşleştir.', [
      ['Schau mal!', 'Baksana!'],
      ['Das ist ja toll!', 'Bu harika ya!'],
      ['Das ist eben so.', 'Ne yapalım, öyle işte.'],
      ['Setz dich ruhig!', 'Rahatça otur!'],
    ]),
    order('Komm doch mal vorbei!', 'Bir uğrasana!'),
    err('Kannst du ja kurz helfen?', 2, 'mal', 'Bir saniye yardım edebilir misin?', 'Kibar bir rica: `mal`.'),
    read({ title: 'Kısa mesajlar', dialog: [
      { who: 'Ayşe', de: 'Hallo Fatma! Komm doch mal am Samstag vorbei. Ich mache Börek.' },
      { who: 'Fatma', de: 'Das ist ja toll! Eigentlich muss ich arbeiten, aber nur bis 14 Uhr.' },
      { who: 'Ayşe', de: 'Kein Problem. Komm einfach danach. Bring ruhig deine Kinder mit!' },
      { who: 'Fatma', de: 'Danke! Mein Mann kann leider nicht. Er muss eben am Wochenende arbeiten.' },
    ] }, [
      { q: 'Ayşe Fatma’yı ne zaman davet ediyor?', opts: ['Cumartesi', 'Pazar', 'Bugün'], a: 0 },
      { q: 'Fatma neden geç gelecek?', opts: ['Saat 14’e kadar çalışıyor', 'Çocukları hasta', 'Börek yapıyor'], a: 0 },
      { q: 'Ayşe çocuklar hakkında ne diyor?', opts: ['Çekinmeden getirebilir', 'Getirmemeli', 'Evde kalmalılar'], a: 0 },
      { q: 'Fatma’nın kocası neden gelemiyor?', opts: ['Hafta sonu çalışmak zorunda', 'Börek sevmiyor', 'Hasta'], a: 0 },
    ]),
    typeIn('Eksik kelimeyi yaz.', ['mal'], { de: 'Schau ___! Es schneit!', tr: 'Baksana! Kar yağıyor!' }),
  ),
  review: ex(
    tf('Komm doch mal vorbei!', true, { tr: 'Bir uğrasana!' }),
    gap('Nimm dir ___ einen Keks!', ['ruhig', 'eben', 'ja'], 0, 'Çekinmeden bir kurabiye al!'),
  ),
  test: ex(
    gap('Du bist ___ ganz nass!', ['ja', 'mal', 'ruhig'], 0, 'Sırılsıklam olmuşsun ya!'),
    meaning('Das ist eben so.', ['Ne yapalım, öyle işte.', 'Bu düz bir yol.', 'Bu doğru değil.'], 0),
    translate('Baksana!', ['Schau mal!', 'Schau eben!', 'Schau eigentlich!'], 0),
    pick('Bu küçük kelimeler (`doch`, `mal`, `ja`) cümleye ne katar?', ['Duygu ve kibarlık', 'Yeni bir anlam', 'Geçmiş zaman'], 0, { lang: 'tr' }),
    compare(['Komm doch mal vorbei!', 'Komm eigentlich mal vorbei!'], 0, { why: 'Samimi davet: `Komm doch mal vorbei!`' }),
    typeIn('Kelimeyi yaz: “aslında”', ['eigentlich', 'Eigentlich'], { de: '___ wollte ich heute kommen.', tr: 'Aslında bugün gelmek istiyordum.' }),
  ),
  summary: [
    'Küçük kelimeler duygu katar: `Komm doch mal vorbei!` = Bir uğrasana! · `Schau mal!` = Baksana!',
    '`Das ist ja toll!` (şaşkınlık) · `Das ist eben so.` = Ne yapalım, öyle işte (güneyde `halt`)',
    '`eigentlich` = aslında / bu arada · `Setz dich ruhig!` = Rahatça otur! (`ruhig` = çekinme)',
  ],
});

// ---------------------------------------------------------------------------
const lesen = lesson({
  id: 'b2-lesen',
  title: 'Kendi başına okumak',
  goal: 'Uzun bir metni öğrendiğin bütün yollarla kendi başına anlayacaksın: başlık, ana fikir, detaylar, bilgi ve fikir.',
  intro: [
    'Tebrikler – B2’nin son dersine geldin! Bu derste uzun bir metni **kendi başına** okuyacaksın.',
    'Öğrendiğin her şeyi kullan: Önce başlığa bak, sonra ana fikri bul, sonra detayları. Bilinmeyen kelimelerde durma: Önce bütün metni oku.',
  ],
  words: [
    noun('mehrgenerationenhaus', 'das', 'Mehrgenerationenhaus', 'çok kuşaklı buluşma evi', { pl: 'Mehrgenerationenhäuser', ok: 'meeirgeneratsiyoonınhaus' }),
    phrase('jung-und-alt', 'Jung und Alt', 'gençler ve yaşlılar', { ok: 'yung unt alt' }),
    adj('gegenseitig', 'gegenseitig', 'karşılıklı', { ok: 'geegınzaytih' }),
    verb('profitieren', 'profitieren', 'kazançlı çıkmak, yararlanmak', { ok: 'profitiirın', forms: ['profitiert'] }),
    noun('austausch', 'der', 'Austausch', 'paylaşım, fikir alışverişi', { pl: '-', ok: 'austauş' }),
    adj('selbststaendig', 'selbstständig', 'kendi başına, bağımsız', { ok: 'zelpstştendih' }),
  ],
  known: ['Seiten', 'Kindergarten', 'Rentnerinnen', 'Schülern', 'Jugendliche', 'benutzt', 'aktiv', 'Leiterin', 'Besucher', 'jedem', 'Bürgerhaus', 'nötig', 'Kontakte', 'Treffpunkt'],
  reuse: ['generation', 'erfahrung', 'absatz', 'es-geht-um', 'meiner-meinung-nach'],
  skills: [{ id: 'selbststaendig-lesen', title: 'Uzun metinleri kendi başına okumak', type: 'reading' }],
  explain: [
    {
      title: 'Okuma planı',
      table: {
        head: ['adım', 'ne yaparsın?'],
        rows: [
          ['1', 'Başlığa bak: Konu ne olabilir?'],
          ['2', 'Bütün metni bir kez oku. Bilinmeyen kelimelerde durma.'],
          ['3', 'Her paragrafın ana fikrini bul.'],
          ['4', 'Sorulara bak, cevabı metinde ara.'],
          ['5', 'Bilgi mi, fikir mi? Ayırt et.'],
        ],
      },
      tip: 'Bu adımları B1+’da ve B2’de öğrendin. Şimdi hepsini birlikte kullanıyorsun.',
    },
    {
      title: 'Uzun kelimeler',
      examples: [{ de: 'Mehrgenerationenhaus = mehr + Generationen + Haus', tr: 'daha çok + kuşaklar + ev → birçok kuşağın buluştuğu ev' }],
      tip: 'Uzun Almanca kelimeleri parçalarına ayır (B1+). Çoğu zaman anlamı tahmin edebilirsin.',
    },
    {
      title: 'Metindeki önemli kelimeler',
      examples: [
        { de: 'Im Mehrgenerationenhaus treffen sich Jung und Alt.', tr: 'Çok kuşaklı buluşma evinde gençler ve yaşlılar buluşur.' },
        { de: 'Beide Seiten profitieren von dem Austausch.', tr: 'Her iki taraf da bu paylaşımdan kazançlı çıkar.' },
        { de: 'Sie helfen sich gegenseitig.', tr: 'Birbirlerine yardım ederler.' },
        { de: 'Viele Senioren können so länger selbstständig leben.', tr: 'Birçok yaşlı böylece daha uzun süre kendi başına yaşayabilir.' },
      ],
    },
    {
      title: 'Dürüst bir not',
      text: [
        'B2 uzun vadeli bir hedeftir. Bu dersleri bitirmek, B2 sınavını geçtiğin anlamına gelmez.',
        'Ama her gün biraz okuyarak, tekrar ederek ve test yaparak bu seviyeye adım adım yaklaşırsın.',
      ],
      tip: 'En iyi yol: Her gün 10–15 dakika Almanca oku – mektuplar, kısa haberler, duyurular. Uygulamadaki tekrar ve testleri kullanmaya devam et.',
    },
  ],
  practice: ex(
    read({ title: 'Gazeteden: Gençler ve yaşlılar bir arada', text: [
      'Ein Haus für Jung und Alt',
      'In unserer Stadt gibt es seit drei Jahren ein Mehrgenerationenhaus.',
      'Hier treffen sich Menschen von 3 bis 93 Jahren.',
      'Am Vormittag spielen Kinder aus dem Kindergarten mit Senioren.',
      'Am Nachmittag helfen Rentnerinnen Schülern bei den Hausaufgaben.',
      'Jugendliche erklären älteren Menschen, wie man ein Handy benutzt.',
      'Beide Seiten profitieren von dem Austausch: Die Jungen lernen aus der Erfahrung der Alten, die Alten bleiben aktiv.',
      'Laut der Leiterin, Frau Weber, kommen jede Woche über 200 Besucher.',
      'Meiner Meinung nach sollte es so ein Haus in jedem Stadtteil geben.',
    ] }, [
      { q: 'Metin ne hakkında?', opts: ['Gençlerle yaşlıların buluştuğu bir ev', 'Yeni bir anaokulu', 'Bir huzurevi'], a: 0 },
      { q: 'Ev ne zamandan beri var?', opts: ['Üç yıldan beri', 'Üç aydan beri', '93 yıldan beri'], a: 0 },
      { q: 'Öğleden sonra ne oluyor?', opts: ['Emekli kadınlar öğrencilere ödevlerinde yardım ediyor', 'Çocuklar oyun oynuyor', 'Ev kapalı'], a: 0 },
      { q: 'Gençler yaşlılara ne öğretiyor?', opts: ['Cep telefonu kullanmayı', 'Yemek yapmayı', 'Almanca'], a: 0 },
      { q: 'Her hafta kaç ziyaretçi geliyor?', opts: ['200’den fazla', '93', '3'], a: 0 },
      { q: 'Son cümle bir bilgi mi, bir fikir mi?', opts: ['Fikir (yazarın görüşü)', 'Bilgi', 'Bir soru'], a: 0 },
    ]),
    gap('Im Mehrgenerationenhaus treffen sich ___ und Alt.', ['Jung', 'Neu', 'Klein'], 0, 'Çok kuşaklı buluşma evinde gençler ve yaşlılar buluşur.'),
    gap('Beide Seiten ___ von dem Austausch.', ['profitieren', 'verlieren', 'vermeiden'], 0, 'Her iki taraf da bu paylaşımdan kazançlı çıkar.'),
    gap('Sie helfen sich ___.', ['gegenseitig', 'selbstständig', 'eigentlich'], 0, 'Birbirlerine yardım ederler.'),
    gap('Viele Senioren können länger ___ leben.', ['selbstständig', 'gegenseitig', 'zusammenfassend'], 0, 'Birçok yaşlı daha uzun süre kendi başına yaşayabilir.'),
    meaning('Beide Seiten profitieren von dem Austausch.', ['Her iki taraf da bu paylaşımdan kazançlı çıkar.', 'Kimse bundan yararlanmaz.', 'Sadece gençler kazançlı çıkar.'], 0),
    meaning('Im Mehrgenerationenhaus treffen sich Jung und Alt.', ['Çok kuşaklı buluşma evinde gençler ve yaşlılar buluşur.', 'Bu evde sadece yaşlılar oturur.', 'Bu ev çok eski.'], 0),
    pick('Uzun bir metni okurken ilk adım ne?', ['Başlığa bakmak ve konuyu tahmin etmek', 'Her kelimeyi sözlükte aramak', 'Sadece son cümleyi okumak'], 0, { lang: 'tr' }),
    pick('Bilinmeyen bir kelimeye gelince ne yaparsın?', ['Okumaya devam ederim, anlamı metinden tahmin ederim', 'Okumayı bırakırım', 'Metni hemen baştan okurum'], 0, { lang: 'tr' }),
    pick('`Mehrgenerationenhaus` kelimesini nasıl anlarsın?', ['Parçalarına ayırarak: mehr + Generationen + Haus', 'Hiç anlayamam', 'Sadece sözlükle'], 0, { lang: 'tr' }),
    pick('B2 derslerini bitirmek ne anlama gelir?', ['Önemli bir adım – ama düzenli okuma ve tekrar devam etmeli', 'B2 sınavını kesin geçtim', 'Artık Almanca çalışmama gerek yok'], 0, { lang: 'tr' }),
    compare(['Sie helfen sich gegenseitig.', 'Sie helfen gegenseitig sich.'], 0, { why: '`sich` fiilin hemen arkasında: `Sie helfen sich gegenseitig.`' }),
    translate('karşılıklı', ['gegenseitig', 'selbstständig', 'wesentlich'], 0),
    match('Eşleştir.', [
      ['gegenseitig', 'karşılıklı'],
      ['profitieren', 'kazançlı çıkmak'],
      ['der Austausch', 'paylaşım'],
      ['selbstständig', 'kendi başına'],
    ]),
    order('Im Mehrgenerationenhaus treffen sich Jung und Alt.', 'Çok kuşaklı buluşma evinde gençler ve yaşlılar buluşur.'),
    err('Beide Seiten profitiert von dem Austausch.', 2, 'profitieren', 'Her iki taraf da bu paylaşımdan kazançlı çıkar.', 'Çoğul `beide Seiten` → `profitieren`.'),
    typeIn('Kelimeyi yaz: “kendi başına”', ['selbstständig'], { de: 'Meine Mutter lebt noch ___.', tr: 'Annem hâlâ kendi başına yaşıyor.' }),
  ),
  review: ex(
    tf('Beide Seiten profitieren von dem Austausch.', true, { tr: 'Her iki taraf da bu paylaşımdan kazançlı çıkar.' }),
    gap('Sie helfen sich ___.', ['gegenseitig', 'eigentlich', 'zusammenfassend'], 0, 'Birbirlerine yardım ederler.'),
  ),
  test: ex(
    read({ title: 'Kısa bir haber', text: [
      'Neuer Treffpunkt im Stadtteil',
      'Ab Montag gibt es im Bürgerhaus einen Treffpunkt für Nachbarn.',
      'Jeden Dienstag kochen Menschen aus verschiedenen Ländern zusammen.',
      'Die Teilnahme ist kostenlos, eine Anmeldung ist nicht nötig.',
      'Nach Angaben der Stadt sollen so neue Kontakte entstehen.',
    ] }, [
      { q: 'Yeni buluşma yeri nerede?', opts: ['Mahalle evinde (Bürgerhaus)', 'Okulda', 'Belediyede'], a: 0 },
      { q: 'Salı günleri ne yapılıyor?', opts: ['Birlikte yemek pişiriliyor', 'Almanca kursu var', 'Spor yapılıyor'], a: 0 },
      { q: 'Katılmak için kayıt gerekli mi?', opts: ['Hayır', 'Evet, bir hafta önce', 'Evet, internetten'], a: 0 },
    ]),
    meaning('Viele Senioren können so länger selbstständig leben.', ['Birçok yaşlı böylece daha uzun süre kendi başına yaşayabilir.', 'Birçok yaşlı yardım olmadan yaşayamaz.', 'Yaşlılar artık yalnız yaşamıyor.'], 0),
    pick('Bir metinde “Meiner Meinung nach …” görürsen bu ne?', ['Yazarın fikri', 'Kesin bir bilgi', 'Bir kanun'], 0, { lang: 'tr' }),
    translate('kazançlı çıkmak', ['profitieren', 'vermeiden', 'verbrauchen'], 0),
    typeIn('Kelimeyi yaz: “paylaşım”', ['Austausch'], { de: 'Der ___ ist für alle wichtig.', tr: 'Paylaşım herkes için önemli.' }),
  ),
  summary: [
    'Okuma planı: başlık → bütün metin → her paragrafın ana fikri → sorular → bilgi mi, fikir mi?',
    'Bilinmeyen uzun kelimeleri parçala: `Mehrgenerationenhaus` = mehr + Generationen + Haus',
    'B2 uzun vadeli bir hedef: Her gün biraz oku, tekrar et, test yap – adım adım ilerlersin',
  ],
});

export const B2_CH9: ChapterDef = {
  id: 'b2-9',
  title: 'Dilin incelikleri ve bağımsız okuma',
  description: 'Deyimler, cümleye duygu katan küçük kelimeler ve uzun metinleri kendi başına okumak.',
  topics: [{ id: 'b2-9-1', title: 'İncelikler', lessons: [redewendungen, partikeln, lesen] }],
};
