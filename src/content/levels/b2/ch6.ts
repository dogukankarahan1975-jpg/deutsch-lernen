// B2 – Bölüm 6: Teknoloji ve çevre (digitales Leben und Datenschutz, Umwelt und Klima)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const technik = lesson({
  id: 'b2-technik',
  title: 'Dijital hayat ve veri koruma',
  goal: 'Uygulamalar, kişisel veriler ve yapay zekâ hakkındaki metinleri anlamayı öğreneceksin: `die App`, `die Daten`, `der Datenschutz`.',
  intro: [
    'Bugün birçok iş telefonla ve internetle yapılıyor: randevu almak, fatura ödemek, resmî bir daireye başvurmak.',
    'Bu derste dijital hayatla ilgili önemli kelimeleri ve verilerini nasıl koruyacağını öğreneceksin. B1’deki dolandırıcılık dersini hatırla!',
  ],
  words: [
    noun('app', 'die', 'App', 'uygulama (telefonda)', { pl: 'Apps', ok: 'ep' }),
    verb('herunterladen', 'herunterladen', 'indirmek (internetten)', { ok: 'heruntırlaadın', forms: ['lade herunter', 'lädt herunter', 'heruntergeladen'] }),
    adj('online', 'online', 'internetten, çevrim içi', { ok: 'onlayn' }),
    noun('daten', 'die', 'Daten', 'veriler, bilgiler', { pl: '-', ok: 'daatın' }),
    noun('datenschutz', 'der', 'Datenschutz', 'kişisel verilerin korunması', { pl: '-', ok: 'daatınşuts' }),
    verb('schuetzen', 'schützen', 'korumak', { ok: 'şütsın', forms: ['schütze', 'schützt', 'geschützt'] }),
    phrase('kuenstliche-intelligenz', 'die künstliche Intelligenz (KI)', 'yapay zekâ', { ok: 'künstlihe inteligents' }),
  ],
  known: ['Persönliche', 'benutzen', 'zustimmen', 'sammelt', 'übersetzen', 'Hinweis', 'Wichtiger', 'verdächtigen', 'sicheren', 'herunterlade'],
  reuse: ['passwort', 'internet', 'betrug', 'klicken', 'quelle'],
  skills: [{ id: 'technik-daten', title: 'Dijital hayat, veriler ve yapay zekâ', type: 'reading' }],
  explain: [
    {
      title: 'Telefon ve uygulamalar',
      examples: [
        { de: 'Ich habe eine App von meiner Bank heruntergeladen.', tr: 'Bankamın uygulamasını indirdim.' },
        { de: 'Termine beim Bürgeramt kann man online buchen.', tr: 'Bürgeramt’tan randevu internetten alınabilir.' },
        { de: 'Mit der App kann ich meine Rechnungen bezahlen.', tr: 'Uygulamayla faturalarımı ödeyebilirim.' },
      ],
      tip: '`herunterladen` ayrılan bir fiildir: `Ich lade die App herunter.` · Perfekt: `heruntergeladen`.',
    },
    {
      title: 'Verilerini koru!',
      examples: [
        { de: 'Persönliche Daten sind zum Beispiel Name, Adresse und Geburtsdatum.', tr: 'Kişisel veriler örneğin ad, adres ve doğum tarihidir.' },
        { de: 'Geben Sie Ihr Passwort nie weiter.', tr: 'Şifrenizi asla başkasına vermeyin.' },
        { de: 'Der Datenschutz ist in Deutschland sehr wichtig.', tr: 'Almanya’da kişisel verilerin korunması çok önemlidir.' },
      ],
      tip: 'Banka, polis ya da resmî bir daire senden **asla** e-postayla veya telefonla şifreni istemez.',
    },
    {
      title: 'Uygulama kurarken',
      examples: [
        { de: 'Bevor Sie die App benutzen, müssen Sie dem Datenschutz zustimmen.', tr: 'Uygulamayı kullanmadan önce veri koruma koşullarını onaylamanız gerekir.' },
        { de: 'Lesen Sie, welche Daten die App sammelt.', tr: 'Uygulamanın hangi verileri topladığını okuyun.' },
      ],
      tip: 'Her şeye hemen “evet” deme. Önce oku ya da güvendiğin birine sor.',
    },
    {
      title: 'Yapay zekâ',
      examples: [
        { de: 'Künstliche Intelligenz kann Texte schreiben und übersetzen.', tr: 'Yapay zekâ metin yazabilir ve çeviri yapabilir.' },
        { de: 'Aber nicht alles, was die KI schreibt, ist richtig.', tr: 'Ama yapay zekânın yazdığı her şey doğru değildir.' },
      ],
      tip: 'Önemli bilgileri (sağlık, para, resmî işler) her zaman ikinci bir kaynaktan kontrol et.',
    },
  ],
  practice: ex(
    gap('Ich habe eine ___ von meiner Bank heruntergeladen.', ['App', 'Daten', 'Datenschutz'], 0, 'Bankamın uygulamasını indirdim.'),
    gap('Termine beim Bürgeramt kann man ___ buchen.', ['online', 'herunter', 'geschützt'], 0, 'Bürgeramt’tan randevu internetten alınabilir.'),
    gap('Ich lade die App ___.', ['herunter', 'heruntergeladen', 'online'], 0, 'Uygulamayı indiriyorum.'),
    gap('Geben Sie Ihr ___ nie weiter.', ['Passwort', 'App', 'Datenschutz'], 0, 'Şifrenizi asla başkasına vermeyin.'),
    gap('Persönliche ___ sind zum Beispiel Name und Adresse.', ['Daten', 'Apps', 'Geräte'], 0, 'Kişisel veriler örneğin ad ve adrestir.'),
    meaning('Mit der App kann ich meine Rechnungen bezahlen.', ['Uygulamayla faturalarımı ödeyebilirim.', 'Uygulama için para ödemem gerekiyor.', 'Uygulama faturaları siliyor.'], 0),
    meaning('Künstliche Intelligenz kann Texte schreiben.', ['Yapay zekâ metin yazabilir.', 'Yapay zekâ okuyamaz.', 'İnsanlar yapay zekâyla yazamaz.'], 0),
    meaning('Der Datenschutz ist sehr wichtig.', ['Kişisel verilerin korunması çok önemlidir.', 'Verileri paylaşmak çok önemlidir.', 'Veriler önemli değildir.'], 0),
    pick('Bir e-posta senden banka şifreni istiyor. Ne yapmalısın?', ['Şifremi asla vermem – bu dolandırıcılık olabilir', 'Hemen şifremi yazarım', 'E-postayı arkadaşlarıma gönderirim'], 0, { lang: 'tr' }),
    pick('Yapay zekânın yazdığı bir sağlık bilgisi okudun. Ne yapmalısın?', ['Doktora ya da başka bir kaynağa sorarım', 'Hemen her şeye inanırım', 'Bilgiyi herkese gönderirim'], 0, { lang: 'tr' }),
    situation('Komşun telefonuna bir uygulama indirmek istiyor. Önce hangi verileri topladığını okumasını tavsiye ediyorsun.', ['Lesen Sie zuerst, welche Daten die App sammelt.', 'Laden Sie sofort alles herunter.', 'Geben Sie der App Ihr Passwort.'], 0),
    compare(['Ich habe die App heruntergeladen.', 'Ich habe die App herunterladen.'], 0, { why: 'Perfekt: `heruntergeladen`.' }),
    translate('kişisel verilerin korunması', ['der Datenschutz', 'die Daten', 'das Passwort'], 0),
    match('Eşleştir.', [
      ['die App', 'uygulama'],
      ['herunterladen', 'indirmek'],
      ['die Daten', 'veriler'],
      ['schützen', 'korumak'],
    ]),
    order('Geben Sie Ihr Passwort nie weiter.', 'Şifrenizi asla başkasına vermeyin.'),
    err('Ich habe eine App heruntergeladet.', 4, 'heruntergeladen', 'Bir uygulama indirdim.', 'Perfekt: `heruntergeladen`.'),
    read({ title: 'Bankadan uyarı', text: [
      'Wichtiger Hinweis zum Datenschutz',
      'Wir fragen Sie nie per E-Mail oder Telefon nach Ihrem Passwort.',
      'Klicken Sie nicht auf Links in verdächtigen E-Mails.',
      'Laden Sie Apps nur aus sicheren Quellen herunter.',
      'So schützen Sie Ihre Daten.',
    ] }, [
      { q: 'Banka şifreni ne zaman sorar?', opts: ['Asla – ne e-postayla ne telefonla', 'Her ay', 'Sadece telefonla'], a: 0 },
      { q: 'Şüpheli e-postalarda ne yapmamalısın?', opts: ['Linklere tıklamamalısın', 'E-postayı okumamalısın', 'Bankayı aramamalısın'], a: 0 },
      { q: 'Uygulamaları nereden indirmelisin?', opts: ['Sadece güvenli kaynaklardan', 'Her yerden', 'Bilmediğin linklerden'], a: 0 },
    ]),
    typeIn('Fiili yaz: “korumak”', ['schützen'], { de: 'So ___ Sie Ihre Daten.', tr: 'Verilerinizi böyle korursunuz.' }),
  ),
  review: ex(
    tf('Geben Sie Ihr Passwort nie weiter.', true, { tr: 'Şifrenizi asla başkasına vermeyin.' }),
    gap('Termine kann man auch ___ buchen.', ['online', 'herunter', 'Daten'], 0, 'Randevular internetten de alınabilir.'),
  ),
  test: ex(
    gap('Ich habe die App ___.', ['heruntergeladen', 'herunterladen', 'herunter'], 0, 'Uygulamayı indirdim.'),
    meaning('Nicht alles, was die KI schreibt, ist richtig.', ['Yapay zekânın yazdığı her şey doğru değildir.', 'Yapay zekâ her zaman doğruyu yazar.', 'Yapay zekâ hiçbir şey yazmaz.'], 0),
    translate('yapay zekâ', ['die künstliche Intelligenz', 'der Datenschutz', 'die App'], 0),
    pick('`online` ne demek?', ['internetten, çevrim içi', 'yüz yüze', 'postayla'], 0, { lang: 'tr' }),
    compare(['Ich lade die App herunter.', 'Ich herunterlade die App.'], 0, { why: '`herunterladen` ayrılan bir fiil: `Ich lade … herunter.`' }),
    typeIn('Kelimeyi yaz: “veriler”', ['Daten'], { de: 'Schützen Sie Ihre ___.', tr: 'Verilerinizi koruyun.' }),
  ),
  summary: [
    '`die App` = uygulama · `herunterladen` = indirmek (`Ich lade … herunter`, `heruntergeladen`) · `online` = internetten',
    '`die Daten` = veriler · `der Datenschutz` = verilerin korunması · `schützen` = korumak · Şifreni asla verme!',
    '`die künstliche Intelligenz (KI)` = yapay zekâ: Önemli bilgileri ikinci bir kaynaktan kontrol et',
  ],
});

// ---------------------------------------------------------------------------
const umwelt = lesson({
  id: 'b2-umwelt',
  title: 'Çevre ve iklim',
  goal: 'Çevre, iklim ve enerji tasarrufu hakkındaki metinleri anlamayı öğreneceksin: `die Umwelt`, `der Klimawandel`, `den Müll trennen`.',
  intro: [
    'Çevre ve iklim Almanya’da çok konuşulan konulardır: haberlerde, okulda, apartman kurallarında.',
    'Bu derste önemli kelimeleri ve günlük hayatta çevreyi korumanın pratik yollarını öğreneceksin: çöp ayırmak ve enerji tasarrufu.',
  ],
  words: [
    noun('umwelt', 'die', 'Umwelt', 'çevre', { pl: '-', ok: 'umvelt' }),
    noun('klimawandel', 'der', 'Klimawandel', 'iklim değişikliği', { pl: '-', ok: 'kliimavandıl' }),
    verb('trennen', 'trennen', 'ayırmak', { ok: 'trenın', forms: ['trenne', 'trennt', 'getrennt'] }),
    noun('verpackung', 'die', 'Verpackung', 'ambalaj', { pl: 'Verpackungen', ok: 'ferpakung' }),
    verb('verbrauchen', 'verbrauchen', 'tüketmek, harcamak', { ok: 'ferbrauhın', forms: ['verbraucht'] }),
    adj('nachhaltig', 'nachhaltig', 'sürdürülebilir, çevreye zarar vermeyen', { ok: 'naahhaltih' }),
  ],
  known: [
    'trockener', 'Gelbe', 'Blaue', 'Tonne', 'Biotonne', 'Restmüll', 'Glascontainer', 'Licht', 'Lüften', 'lüften', 'kräftig', 'offen', 'lange', 'kurze',
    'Plastik', 'Papier', 'Mieterinnen', 'Obst-', 'Gemüsereste', 'Hausverwaltung',
  ],
  reuse: ['muell', 'strom', 'heizung', 'sparen', 'schuetzen'],
  skills: [{ id: 'umwelt', title: 'Çevre, çöp ayırma, enerji tasarrufu', type: 'vocab' }],
  explain: [
    {
      title: 'Çevre ve iklim',
      examples: [
        { de: 'Wir müssen die Umwelt schützen.', tr: 'Çevreyi korumalıyız.' },
        { de: 'Der Klimawandel ist ein großes Thema in den Nachrichten.', tr: 'İklim değişikliği haberlerde büyük bir konu.' },
        { de: 'Die Sommer werden heißer und trockener.', tr: 'Yazlar daha sıcak ve daha kurak oluyor.' },
      ],
      tip: '`schützen` = korumak (önceki ders): `die Daten schützen`, `die Umwelt schützen`.',
    },
    {
      title: 'Çöpü ayırmak',
      table: {
        head: ['çöp kutusu', 'ne girer?'],
        rows: [
          ['Gelbe Tonne', 'plastik ve metal ambalajlar'],
          ['Blaue Tonne', 'kâğıt ve karton'],
          ['Biotonne', 'meyve ve sebze artıkları'],
          ['Glascontainer', 'şişe ve kavanozlar (renklerine göre)'],
          ['Restmüll', 'geri kalan her şey'],
        ],
        deCols: [0],
      },
      tip: 'Renkler ve kurallar şehirden şehre biraz değişebilir. Ev sahibine ya da belediyeye sorabilirsin.',
    },
    {
      title: 'Enerji tasarrufu',
      examples: [
        { de: 'Wir verbrauchen zu viel Energie.', tr: 'Çok fazla enerji tüketiyoruz.' },
        { de: 'Machen Sie das Licht aus, wenn Sie den Raum verlassen.', tr: 'Odadan çıkarken ışığı kapatın.' },
        { de: 'Lüften Sie kurz und kräftig, statt das Fenster lange offen zu lassen.', tr: 'Pencereyi uzun süre açık bırakmak yerine kısa ve güçlü havalandırın.' },
      ],
      tip: 'Enerji tasarrufu hem çevreye hem cüzdanına iyi gelir: Elektrik ve ısınma faturası düşer.',
    },
    {
      title: 'Sürdürülebilir yaşam',
      examples: [
        { de: 'Ich kaufe weniger Verpackungen und nehme eine Tasche mit.', tr: 'Daha az ambalajlı ürün alıyorum ve yanıma çanta alıyorum.' },
        { de: 'Für kurze Wege nehme ich das Fahrrad.', tr: 'Kısa yollar için bisiklete biniyorum.' },
        { de: 'Nachhaltig leben heißt: an die Zukunft denken.', tr: 'Sürdürülebilir yaşamak demek: geleceği düşünmek demek.' },
      ],
      tip: '`nachhaltig` = bugün bir şey kullanırken yarını da düşünmek.',
    },
  ],
  practice: ex(
    gap('Wir müssen die ___ schützen.', ['Umwelt', 'Verpackung', 'Klimawandel'], 0, 'Çevreyi korumalıyız.'),
    gap('Der ___ ist ein großes Thema in den Nachrichten.', ['Klimawandel', 'Umwelt', 'Restmüll'], 0, 'İklim değişikliği haberlerde büyük bir konu.'),
    gap('In Deutschland ___ man den Müll.', ['trennt', 'verbraucht', 'schützt'], 0, 'Almanya’da çöp ayrılır.'),
    gap('Verpackungen aus Plastik kommen in die ___.', ['Gelbe Tonne', 'Biotonne', 'Blaue Tonne'], 0, 'Plastik ambalajlar sarı çöp kutusuna gider.'),
    gap('Wir ___ zu viel Energie.', ['verbrauchen', 'trennen', 'schützen'], 0, 'Çok fazla enerji tüketiyoruz.'),
    meaning('Machen Sie das Licht aus, wenn Sie den Raum verlassen.', ['Odadan çıkarken ışığı kapatın.', 'Odaya girerken ışığı açın.', 'Odada ışığı hep açık bırakın.'], 0),
    meaning('Für kurze Wege nehme ich das Fahrrad.', ['Kısa yollar için bisiklete biniyorum.', 'Uzun yollar için bisiklete biniyorum.', 'Bisikletimi hiç kullanmıyorum.'], 0),
    meaning('Die Sommer werden heißer und trockener.', ['Yazlar daha sıcak ve daha kurak oluyor.', 'Yazlar daha serin oluyor.', 'Yazın çok yağmur yağıyor.'], 0),
    pick('Muz kabuğu hangi çöp kutusuna gider?', ['Biotonne', 'Gelbe Tonne', 'Blaue Tonne'], 0),
    pick('Eski bir gazete hangi çöp kutusuna gider?', ['Blaue Tonne', 'Biotonne', 'Gelbe Tonne'], 0),
    situation('Komşun çöpleri ayırmıyor. Ona kibarca Almanya’da çöpün ayrıldığını söylüyorsun.', ['In Deutschland trennt man den Müll.', 'In Deutschland verbraucht man den Müll.', 'In Deutschland trennen den Müll man.'], 0),
    compare(['Wir trennen den Müll.', 'Wir trennen der Müll.'], 0, { why: '`trennen` + Akkusativ: `den Müll`.' }),
    translate('iklim değişikliği', ['der Klimawandel', 'die Umwelt', 'die Energie'], 0),
    match('Eşleştir.', [
      ['die Umwelt', 'çevre'],
      ['trennen', 'ayırmak'],
      ['die Verpackung', 'ambalaj'],
      ['nachhaltig', 'sürdürülebilir'],
    ]),
    order('Wir müssen die Umwelt schützen.', 'Çevreyi korumalıyız.'),
    err('Wir verbraucht zu viel Energie.', 1, 'verbrauchen', 'Çok fazla enerji tüketiyoruz.', '`wir` ile: `verbrauchen`.'),
    read({ title: 'Apartman duyurusu', text: [
      'Liebe Mieterinnen und Mieter,',
      'bitte trennen Sie den Müll richtig.',
      'Verpackungen aus Plastik kommen in die Gelbe Tonne, Papier in die Blaue Tonne.',
      'Obst- und Gemüsereste gehören in die Biotonne.',
      'Im Winter: Bitte lüften Sie kurz und kräftig und lassen Sie die Fenster nicht lange offen.',
      'So sparen wir alle Energie und Geld.',
      'Ihre Hausverwaltung',
    ] }, [
      { q: 'Kâğıt hangi çöp kutusuna gidiyor?', opts: ['Mavi çöp kutusuna', 'Sarı çöp kutusuna', 'Biyolojik çöp kutusuna'], a: 0 },
      { q: 'Sebze artıkları nereye gidiyor?', opts: ['Biyolojik çöp kutusuna', 'Mavi çöp kutusuna', 'Sarı çöp kutusuna'], a: 0 },
      { q: 'Kışın nasıl havalandırmalı?', opts: ['Kısa ve güçlü', 'Bütün gün pencere açık', 'Hiç havalandırmamalı'], a: 0 },
      { q: 'Bunun amacı ne?', opts: ['Enerji ve para tasarrufu', 'Daha çok çöp', 'Daha soğuk bir ev'], a: 0 },
    ]),
    typeIn('Fiili yaz: “ayırmak”', ['trennen'], { de: 'Bitte ___ Sie den Müll.', tr: 'Lütfen çöpü ayırın.' }),
  ),
  review: ex(
    tf('Wir müssen die Umwelt schützen.', true, { tr: 'Çevreyi korumalıyız.' }),
    gap('Papier kommt in die ___.', ['Blaue Tonne', 'Biotonne', 'Gelbe Tonne'], 0, 'Kâğıt mavi çöp kutusuna gider.'),
  ),
  test: ex(
    gap('Ich kaufe weniger ___.', ['Verpackungen', 'Klimawandel', 'Umwelt'], 0, 'Daha az ambalaj alıyorum.'),
    meaning('Nachhaltig leben heißt: an die Zukunft denken.', ['Sürdürülebilir yaşamak demek: geleceği düşünmek demek.', 'Sürdürülebilir yaşamak çok pahalıdır.', 'Gelecek önemli değildir.'], 0),
    translate('çevre', ['die Umwelt', 'der Klimawandel', 'die Verpackung'], 0),
    pick('Kışın evde en iyi nasıl havalandırılır?', ['Kısa ve güçlü (birkaç dakika)', 'Pencere bütün gün açık', 'Hiç havalandırmadan'], 0, { lang: 'tr' }),
    compare(['Ich nehme das Fahrrad.', 'Ich nehme der Fahrrad.'], 0),
    typeIn('Kelimeyi yaz: “ambalaj”', ['Verpackung'], { de: 'Die ___ kommt in die Gelbe Tonne.', tr: 'Ambalaj sarı çöp kutusuna gider.' }),
  ),
  summary: [
    '`die Umwelt` = çevre · `der Klimawandel` = iklim değişikliği · `nachhaltig` = sürdürülebilir',
    'Çöp ayırma (`den Müll trennen`): `Gelbe Tonne` (ambalaj) · `Blaue Tonne` (kâğıt) · `Biotonne` (yemek artıkları) · `Restmüll`',
    'Enerji: `weniger verbrauchen`, ışığı kapat (`das Licht ausmachen`), kısa ve güçlü havalandır',
  ],
});

export const B2_CH6: ChapterDef = {
  id: 'b2-6',
  title: 'Teknoloji ve çevre',
  description: 'Dijital hayat, verilerin korunması, çevre ve enerji tasarrufu.',
  topics: [{ id: 'b2-6-1', title: 'Teknoloji ve çevre', lessons: [technik, umwelt] }],
};
