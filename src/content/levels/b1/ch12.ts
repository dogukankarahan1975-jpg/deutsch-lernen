// B1 – Bölüm 12: Toplum ve medya (Medien und Betrug im Internet, gesellschaftliche Themen)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const medien = lesson({
  id: 'b1-medien',
  title: 'Gazete ve internet',
  goal: 'Gazete ve internet metinlerini anlamayı ve internette dolandırıcılığı tanımayı öğreneceksin.',
  intro: [
    'Bugün haberleri çoğu zaman internetten okuruz: haber siteleri, sosyal medya, WhatsApp grupları.',
    'Bu derste medya ile ilgili kelimeleri öğreneceksin – ve sahte haberleri ve dolandırıcılığı nasıl tanıyacağını.',
  ],
  words: [
    noun('internet', 'das', 'Internet', 'internet', { pl: '-', ok: 'intırnet' }),
    noun('artikel-zeitung', 'der', 'Artikel', 'makale, yazı', { pl: 'Artikel', ok: 'artikıl' }),
    noun('quelle', 'die', 'Quelle', 'kaynak', { pl: 'Quellen', ok: 'kvele' }),
    adj('echt', 'echt', 'gerçek, sahici', { ok: 'eht', forms: ['echter', 'echte'] }),
    noun('betrug', 'der', 'Betrug', 'dolandırıcılık', { pl: '-', ok: 'betruuk' }),
    noun('passwort', 'das', 'Passwort', 'şifre', { pl: 'Passwörter', ok: 'pasvort' }),
    verb('klicken', 'klicken', 'tıklamak', { ok: 'klikın', forms: ['klickt', 'geklickt'] }),
  ],
  known: ['Link', 'andere', 'gesperrt', 'geheim'],
  reuse: ['zeitung', 'nachricht', 'konto', 'telefonnummer'],
  skills: [{ id: 'medien', title: 'Medya, sahte haberler ve dolandırıcılık', type: 'reading' }],
  explain: [
    {
      title: 'Medya',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['die Zeitung', 'gazete'],
          ['der Artikel', 'makale, yazı'],
          ['die Nachrichten', 'haberler'],
          ['das Internet', 'internet'],
          ['die Quelle', 'kaynak'],
        ],
        deCols: [0],
      },
      tip: '`der Artikel` aynı zamanda `der`, `die`, `das` kelimelerinin adıdır. Burada “gazetedeki yazı” demek.',
    },
    {
      title: 'Bu haber doğru mu?',
      text: ['İnternette her şey doğru değildir. Üç soru sor:'],
      examples: [
        { de: 'Wer hat das geschrieben?', tr: 'Bunu kim yazdı?' },
        { de: 'Was ist die Quelle?', tr: 'Kaynak ne?' },
        { de: 'Schreiben auch andere Zeitungen darüber?', tr: 'Başka gazeteler de bunu yazıyor mu?' },
      ],
      tip: 'Emin değilsen paylaşma! WhatsApp’ta gelen her haber doğru değildir.',
    },
    {
      title: 'Dikkat: dolandırıcılık!',
      examples: [
        { de: 'Sie haben 1 000 Euro gewonnen! Klicken Sie hier.', tr: '1 000 avro kazandınız! Buraya tıklayın.' },
        { de: 'Ihr Konto ist gesperrt. Geben Sie Ihr Passwort ein.', tr: 'Hesabınız bloke edildi. Şifrenizi girin.' },
      ],
      warn: 'Bu bir **dolandırıcılıktır** (`der Betrug`)! Bağlantıya (`Link`) asla tıklama. Şifreni ve PIN’ini kimseye verme. Banka senden asla mesajla şifre istemez.',
    },
    {
      title: 'Telefon dolandırıcılığı',
      examples: [{ de: 'Hallo Mama, ich habe eine neue Telefonnummer. Kannst du mir Geld schicken?', tr: 'Merhaba anne, yeni bir telefon numaram var. Bana para gönderebilir misin?' }],
      warn: 'Böyle bir mesaj gelirse çocuğunu **eski numarasından** ara ve sor. Para gönderme!',
    },
  ],
  practice: ex(
    gap('Was ist die ___?', ['Quelle', 'Zeitung', 'Betrug'], 0, 'Kaynak ne?'),
    gap('Ich lese einen ___ in der Zeitung.', ['Artikel', 'Passwort', 'Betrug'], 0, 'Gazetede bir makale okuyorum.'),
    gap('Mein ___ ist geheim.', ['Passwort', 'Internet', 'Artikel'], 0, 'Şifrem gizli.'),
    gap('Das ist kein echter Brief, das ist ___!', ['Betrug', 'Quelle', 'Internet'], 0, 'Bu gerçek bir mektup değil, bu dolandırıcılık!'),
    meaning('Sie haben 1 000 Euro gewonnen! Klicken Sie hier.', ['1 000 avro kazandınız! Buraya tıklayın.', '1 000 avro ödemeniz gerekiyor.', 'Hesabınıza 1 000 avro geldi.'], 0),
    meaning('Wer hat das geschrieben?', ['Bunu kim yazdı?', 'Bunu nerede okudun?', 'Bunu ne zaman yazdın?'], 0),
    meaning('Ist das echt?', ['Bu gerçek mi?', 'Bu ucuz mu?', 'Bu yeni mi?'], 0),
    pick('“Hesabınız bloke edildi, şifrenizi girin” diye bir SMS geldi. Ne yaparsın?', ['Hiçbir şeye tıklamam, bankayı kendim ararım', 'Hemen şifremi girerim', 'Mesajı arkadaşlarıma gönderirim'], 0, { lang: 'tr' }),
    pick('Oğlundan “Yeni numaram bu, para gönder” diye bir mesaj geldi. Ne yaparsın?', ['Oğlumu eski numarasından ararım', 'Hemen para gönderirim', 'Yeni numarayı kaydederim'], 0, { lang: 'tr' }),
    situation('Bir haberden emin değilsin. Arkadaşına ne sorarsın?', ['Was ist die Quelle?', 'Was kostet die Quelle?', 'Wo ist das Internet?'], 0),
    compare(['Klicken Sie nicht auf den Link!', 'Klicken Sie nicht den auf Link!'], 0),
    translate('Bu dolandırıcılık!', ['Das ist Betrug!', 'Das ist echt!', 'Das ist eine Quelle!'], 0),
    match('Eşleştir.', [
      ['Quelle', 'kaynak'],
      ['Betrug', 'dolandırıcılık'],
      ['Passwort', 'şifre'],
      ['echt', 'gerçek'],
    ]),
    order('Wer hat den Artikel geschrieben?', 'Makaleyi kim yazdı?'),
    err('Ich habe den Artikel in der Zeitung gelest.', 7, 'gelesen', 'Makaleyi gazetede okudum.', '`lesen` → `gelesen`.'),
    read({ title: 'SMS', text: ['Hallo! Ihr Paket kann nicht geliefert werden.', 'Bitte klicken Sie auf den Link und bezahlen Sie 2 Euro.', 'Danach bekommen Sie Ihr Paket.'] }, [
      { q: 'SMS ne istiyor?', opts: ['Bir bağlantıya tıklayıp 2 avro ödemeni', 'Postaneye gitmeni', 'Paketi geri göndermeni'], a: 0 },
      { q: 'Bu SMS büyük ihtimalle nedir?', opts: ['Dolandırıcılık', 'Postaneden gerçek bir mesaj', 'Bir hediye'], a: 0 },
      { q: 'Ne yapmalısın?', opts: ['Bağlantıya tıklamamalıyım', 'Hemen ödemeliyim', 'Şifremi göndermeliyim'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “dolandırıcılık”', ['Betrug'], { de: 'Das ist ___!', tr: 'Bu dolandırıcılık!' }),
  ),
  review: ex(
    tf('Das ist Betrug!', true, { tr: 'Bu dolandırıcılık!' }),
    gap('Was ist die ___?', ['Quelle', 'Passwort', 'Betrug'], 0, 'Kaynak ne?'),
  ),
  test: ex(
    gap('Klicken Sie nicht auf den ___!', ['Link', 'Artikel', 'Betrug'], 0, 'Bağlantıya tıklamayın!'),
    meaning('Ihr Konto ist gesperrt. Geben Sie Ihr Passwort ein.', ['Hesabınız bloke edildi. Şifrenizi girin.', 'Hesabınız açıldı. Hoş geldiniz.', 'Şifreniz değişti.'], 0),
    translate('Bu gerçek mi?', ['Ist das echt?', 'Ist das Betrug echt?', 'Das echt ist?'], 0),
    pick('Bankan sana SMS ile şifreni sorar mı?', ['Hayır, asla', 'Evet, her ay', 'Evet, yılbaşında'], 0, { lang: 'tr' }),
    compare(['Wer hat das geschrieben?', 'Wer hat geschrieben das?'], 0),
    typeIn('Kelimeyi yaz: “şifre”', ['Passwort'], { de: 'Mein ___ ist geheim.', tr: 'Şifrem gizli.' }),
  ),
  summary: [
    '`die Zeitung`, `der Artikel` (makale), `die Nachrichten`, `das Internet` · `Was ist die Quelle?` = Kaynak ne?',
    'Emin değilsen paylaşma! `Wer hat das geschrieben?` · `Ist das echt?`',
    '`der Betrug` = dolandırıcılık: bağlantıya tıklama (`klicken`), `das Passwort` ve PIN’i kimseye verme!',
  ],
});

// ---------------------------------------------------------------------------
const gesellschaft = lesson({
  id: 'b1-gesellschaft',
  title: 'Toplumsal konular',
  goal: 'Aile, yaşlılar, komşuluk ve uyum hakkındaki metinleri anlamayı ve fikrini söylemeyi öğreneceksin.',
  intro: [
    'Gazetelerde ve televizyonda sık sık şu konular konuşulur: aile, yaşlılar, komşuluk, birlikte yaşamak.',
    'Bu, B1’in son dersi! Öğrendiğin her şeyi bir arada kullanacaksın: geçmiş zaman, yan cümleler ve fikir bildirmek.',
  ],
  words: [
    noun('gesellschaft', 'die', 'Gesellschaft', 'toplum', { pl: 'Gesellschaften', ok: 'gezelşaft' }),
    noun('generation', 'die', 'Generation', 'kuşak, nesil', { pl: 'Generationen', ok: 'generatsyoon' }),
    noun('pflege', 'die', 'Pflege', 'bakım (hasta, yaşlı)', { pl: '-', ok: 'pfleege' }),
    noun('nachbarschaft', 'die', 'Nachbarschaft', 'komşuluk, mahalle', { pl: 'Nachbarschaften', ok: 'nahbaarşaft' }),
    noun('ehrenamt', 'das', 'Ehrenamt', 'gönüllü iş', { pl: 'Ehrenämter', ok: 'eerınamt' }),
    noun('integration', 'die', 'Integration', 'uyum, entegrasyon', { pl: '-', ok: 'integratsyoon' }),
    verb('zusammenleben', 'zusammenleben', 'birlikte yaşamak', { ok: 'tsuzamınleebın', forms: ['leben zusammen', 'zusammengelebt'] }),
  ],
  known: ['Altenheim', 'Ländern'],
  reuse: ['oma', 'opa', 'eltern', 'sprache', 'allein', 'sich-kuemmern-um', 'meinung'],
  skills: [{ id: 'gesellschaft', title: 'Toplumsal konular hakkında okumak ve konuşmak', type: 'communication' }],
  explain: [
    {
      title: 'Toplum ve kuşaklar',
      examples: [
        { de: 'Früher wohnten Oma und Opa oft bei der Familie.', tr: 'Eskiden büyükanne ve büyükbaba sık sık ailenin yanında otururdu.' },
        { de: 'Heute wohnen viele alte Menschen allein oder im Altenheim.', tr: 'Bugün birçok yaşlı insan yalnız ya da huzurevinde yaşıyor.' },
      ],
      tip: 'Geçmiş (`wohnten`) ile bugünü (`wohnen`) karşılaştır – metinlerde ikisi de sık geçer.',
    },
    {
      title: 'Bakım',
      examples: [
        { de: 'Wer kümmert sich um die Eltern, wenn sie alt sind?', tr: 'Anne babalar yaşlanınca onlarla kim ilgilenir?' },
        { de: 'Die Pflege ist teuer und anstrengend.', tr: 'Bakım pahalı ve yorucu.' },
      ],
      tip: 'Bölüm 7’deki `sich kümmern um` burada çok işine yarar.',
    },
    {
      title: 'Komşuluk ve gönüllülük',
      examples: [
        { de: 'In unserer Nachbarschaft helfen wir uns.', tr: 'Mahallemizde birbirimize yardım ediyoruz.' },
        { de: 'Meine Freundin macht ein Ehrenamt: Sie liest Kindern Geschichten vor.', tr: 'Arkadaşım gönüllü çalışıyor: Çocuklara hikâye okuyor.' },
      ],
      tip: '`das Ehrenamt` = para almadan yapılan gönüllü iş. Almanya’da çok yaygındır.',
    },
    {
      title: 'Uyum',
      examples: [
        { de: 'Integration bedeutet: zusammenleben, die Sprache lernen und sich kennen.', tr: 'Uyum demek: birlikte yaşamak, dili öğrenmek ve birbirini tanımak.' },
        { de: 'Ich finde, dass die Sprache am wichtigsten ist.', tr: 'Bence en önemlisi dil.' },
      ],
      tip: 'Burada öğrendiğin her şeyi kullanıyorsun: `dass`, `am wichtigsten`, `Ich finde …` – tebrikler!',
    },
  ],
  practice: ex(
    gap('Früher ___ Oma und Opa oft bei der Familie.', ['wohnten', 'wohnte', 'wohnt'], 0, 'Eskiden büyükanne ve büyükbaba sık sık ailenin yanında otururdu.'),
    gap('Viele alte Menschen wohnen im ___.', ['Altenheim', 'Ehrenamt', 'Internet'], 0, 'Birçok yaşlı insan huzurevinde yaşıyor.'),
    gap('Wer kümmert sich ___ die Eltern?', ['um', 'auf', 'an'], 0, 'Anne babalarla kim ilgileniyor?'),
    gap('In unserer ___ helfen wir uns.', ['Nachbarschaft', 'Pflege', 'Generation'], 0, 'Mahallemizde birbirimize yardım ediyoruz.'),
    meaning('Die Pflege ist teuer und anstrengend.', ['Bakım pahalı ve yorucu.', 'Bakım ucuz ve kolay.', 'Bakıma ihtiyaç yok.'], 0),
    meaning('Integration bedeutet: zusammenleben und die Sprache lernen.', ['Uyum demek: birlikte yaşamak ve dili öğrenmek.', 'Uyum demek: yalnız yaşamak.', 'Dil öğrenmek zor.'], 0),
    meaning('Meine Freundin macht ein Ehrenamt.', ['Arkadaşım gönüllü çalışıyor.', 'Arkadaşım çok para kazanıyor.', 'Arkadaşımın işi yok.'], 0),
    pick('`die Generation` ne demek?', ['kuşak, nesil', 'toplum', 'bakım'], 0, { lang: 'tr' }),
    situation('Bir sohbette fikrini soruyorlar: Sence en önemli şey dil mi?', ['Ich finde, dass die Sprache am wichtigsten ist.', 'Ich finde, dass die Sprache ist am wichtigsten.', 'Ich finde die Sprache am wichtigsten ist.'], 0),
    compare(['Heute wohnen viele alte Menschen allein.', 'Heute wohnen viele alten Menschen allein.'], 0, { why: '`viele` + sıfat: `viele alte Menschen`.' }),
    translate('Mahallemizde birbirimize yardım ediyoruz.', ['In unserer Nachbarschaft helfen wir uns.', 'In unserer Nachbarschaft wir helfen uns.', 'In unsere Nachbarschaft helfen wir uns.'], 0),
    match('Eşleştir.', [
      ['Gesellschaft', 'toplum'],
      ['Ehrenamt', 'gönüllü iş'],
      ['Pflege', 'bakım'],
      ['Nachbarschaft', 'komşuluk'],
    ]),
    order('Früher wohnten Oma und Opa bei der Familie.', 'Eskiden büyükanne ve büyükbaba ailenin yanında otururdu.'),
    err('Ich finde, dass die Sprache am wichtigsten sind.', 7, 'ist', 'Bence en önemlisi dil.', 'Tekil (`die Sprache`) → `ist`.'),
    read({ title: 'Gazeteden: Birlikte yaşamak', text: ['In der Lindenstraße in Köln leben Menschen aus zwölf Ländern.', 'Jeden Samstag treffen sich die Nachbarn im Park.', 'Hatice Demir (65) macht ein Ehrenamt: Sie hilft alten Menschen beim Einkaufen.', 'Sie sagt: „Früher war ich hier allein.“', '„Heute kenne ich viele Nachbarn. Die Nachbarschaft ist meine zweite Familie.“'] }, [
      { q: 'Lindenstraße’de insanlar kaç farklı ülkeden geliyor?', opts: ['On iki', 'İki', 'Yirmi'], a: 0 },
      { q: 'Komşular cumartesi günleri ne yapıyor?', opts: ['Parkta buluşuyorlar', 'Birlikte çalışıyorlar', 'Kursa gidiyorlar'], a: 0 },
      { q: 'Hatice ne yapıyor?', opts: ['Yaşlılara alışverişte yardım ediyor', 'Çocuklara hikâye okuyor', 'Huzurevinde çalışıyor'], a: 0 },
      { q: 'Hatice’ye göre mahalle nedir?', opts: ['İkinci ailesi', 'Gürültülü bir yer', 'Yalnız olduğu yer'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “toplum”', ['Gesellschaft'], { de: 'Die ___ wird älter.', tr: 'Toplum yaşlanıyor.' }),
  ),
  review: ex(
    tf('In unserer Nachbarschaft helfen wir uns.', true, { tr: 'Mahallemizde birbirimize yardım ediyoruz.' }),
    gap('Die ___ ist teuer und anstrengend.', ['Pflege', 'Generation', 'Integration'], 0, 'Bakım pahalı ve yorucu.'),
  ),
  test: ex(
    gap('Wir leben hier ___.', ['zusammen', 'Ehrenamt', 'Quelle'], 0, 'Burada birlikte yaşıyoruz.'),
    meaning('Früher wohnten Oma und Opa oft bei der Familie.', ['Eskiden büyükanne ve büyükbaba sık sık ailenin yanında otururdu.', 'Bugün büyükanne ve büyükbaba ailenin yanında oturuyor.', 'Büyükanne ve büyükbaba hiç ailenin yanında oturmadı.'], 0),
    translate('Toplum yaşlanıyor.', ['Die Gesellschaft wird älter.', 'Die Gesellschaft wurde alt.', 'Die Gesellschaft ist am ältesten.'], 0),
    pick('`das Ehrenamt` nedir?', ['Para almadan yapılan gönüllü iş', 'Çok iyi maaşlı bir iş', 'Bir sigorta'], 0, { lang: 'tr' }),
    compare(['Ich finde, dass die Integration wichtig ist.', 'Ich finde, dass die Integration ist wichtig.'], 0),
    typeIn('Kelimeyi yaz: “komşuluk, mahalle”', ['Nachbarschaft'], { de: 'Unsere ___ ist sehr nett.', tr: 'Mahallemiz çok güzel.' }),
  ),
  summary: [
    '`die Gesellschaft` = toplum · `die Generation` = kuşak · `die Pflege` = bakım · `das Altenheim` = huzurevi',
    '`die Nachbarschaft` = komşuluk · `das Ehrenamt` = gönüllü iş · `die Integration` = uyum · `zusammenleben`',
    'B1 tamam! Geçmiş zaman, yan cümleler ve fikir bildirmeyi bir arada kullanabiliyorsun. Tebrikler!',
  ],
});

export const B1_CH12: ChapterDef = {
  id: 'b1-12',
  title: 'Toplum ve medya',
  description: 'Gazete ve internet, dolandırıcılığa dikkat, toplumsal konular.',
  topics: [{ id: 'b1-12-1', title: 'Toplum ve medya', lessons: [medien, gesellschaft] }],
};
