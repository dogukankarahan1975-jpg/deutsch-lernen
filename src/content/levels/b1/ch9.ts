// B1 – Bölüm 9: Yazılı iletişim (formelle E-Mail, Beschwerde, Behördenbriefe, Nachrichten)
import type { ChapterDef } from '../../types';
import { adj, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const formell = lesson({
  id: 'b1-formell',
  title: 'Resmî e-posta yazmak',
  goal: 'Resmî bir e-postayı doğru sırayla yazmayı öğreneceksin: konu, hitap, sebep, rica, kapanış.',
  intro: [
    'A2’de kısa e-postaları öğrendin: `Sehr geehrte Frau …`, `Mit freundlichen Grüßen`.',
    'Bu derste daha uzun bir resmî e-posta yazmayı öğreneceksin: neden yazdığını söylemek, kibarca rica etmek ve doğru bitirmek.',
  ],
  words: [
    phrase('damen-und-herren', 'Sehr geehrte Damen und Herren,', 'Sayın yetkili, (isim bilinmiyorsa)', { ok: 'zeer geeerte daamın unt herın' }),
    phrase('ich-schreibe-ihnen', 'ich schreibe Ihnen, weil …', '… için size yazıyorum', { ok: 'ih şraybe iinın vayl' }),
    verb('bitten', 'bitten', 'rica etmek', { ok: 'bitın', forms: ['bitte', 'bittet', 'gebeten'] }),
    verb('mitteilen', 'mitteilen', 'bildirmek', { ok: 'mittaylın', forms: ['teile mit', 'teilen mit', 'mitgeteilt'] }),
    noun('anfrage', 'die', 'Anfrage', 'talep, yazılı soru', { pl: 'Anfragen', ok: 'anfraage' }),
    phrase('dank-im-voraus', 'Vielen Dank im Voraus.', 'Şimdiden çok teşekkürler.', { ok: 'fiilın dank im foraus' }),
    phrase('freue-mich-auf-antwort', 'Ich freue mich auf Ihre Antwort.', 'Cevabınızı bekliyorum.', { ok: 'ih froye mih auf iire antvort' }),
  ],
  reuse: ['e-mail', 'betreff', 'antwort', 'frage', 'kontoauszug'],
  skills: [{ id: 'formelle-email', title: 'Resmî e-posta yazmak', type: 'communication' }],
  explain: [
    {
      title: 'Resmî e-postanın 6 parçası',
      table: {
        head: ['parça', 'örnek'],
        rows: [
          ['1. konu', 'Betreff: Frage zu meiner Rechnung'],
          ['2. hitap', 'Sehr geehrte Damen und Herren,'],
          ['3. sebep', 'ich schreibe Ihnen, weil …'],
          ['4. rica', 'Könnten Sie mir bitte … schicken?'],
          ['5. kapanış', 'Vielen Dank im Voraus.'],
          ['6. selam', 'Mit freundlichen Grüßen'],
        ],
        deCols: [1],
      },
      tip: 'Hitaptan sonra virgül gelir ve sonraki satır **küçük harfle** başlar: `Sehr geehrte Frau Weber,` → `ich schreibe Ihnen …`',
    },
    {
      title: 'İsmi biliyor musun?',
      table: {
        head: ['durum', 'hitap'],
        rows: [
          ['kadın, ismi biliniyor', 'Sehr geehrte Frau Weber,'],
          ['erkek, ismi biliniyor', 'Sehr geehrter Herr Weber,'],
          ['isim bilinmiyor', 'Sehr geehrte Damen und Herren,'],
        ],
        deCols: [1],
      },
    },
    {
      title: 'Sebep ve rica',
      examples: [
        { de: 'ich schreibe Ihnen, weil ich eine Frage zu meiner Rechnung habe.', tr: 'Faturamla ilgili bir sorum olduğu için size yazıyorum.' },
        { de: 'Ich möchte Ihnen mitteilen, dass ich umgezogen bin.', tr: 'Taşındığımı size bildirmek istiyorum.' },
        { de: 'Könnten Sie mir bitte die Unterlagen schicken?', tr: 'Belgeleri bana gönderebilir misiniz, lütfen?' },
        { de: 'Ich bitte Sie um einen neuen Termin.', tr: 'Sizden yeni bir randevu rica ediyorum.' },
      ],
      tip: '`bitten um` + Akkusativ = … rica etmek: `Ich bitte um Hilfe.`',
    },
    {
      title: 'Kapanış',
      examples: [
        { de: 'Vielen Dank im Voraus.', tr: 'Şimdiden çok teşekkürler.' },
        { de: 'Ich freue mich auf Ihre Antwort.', tr: 'Cevabınızı bekliyorum.' },
        { de: 'Mit freundlichen Grüßen', tr: 'Saygılarımla' },
      ],
      tip: '`Ihre Antwort` – büyük harfli `Ihre` = sizin (resmî).',
    },
  ],
  practice: ex(
    gap('Sehr geehrte Damen und ___,', ['Herren', 'Frauen', 'Herr'], 0, 'Sayın yetkili,'),
    gap('ich schreibe Ihnen, ___ ich eine Frage habe.', ['weil', 'dass', 'ob'], 0, 'Bir sorum olduğu için size yazıyorum.'),
    gap('Vielen Dank im ___.', ['Voraus', 'Anhang', 'Betreff'], 0, 'Şimdiden çok teşekkürler.'),
    gap('Ich freue mich auf Ihre ___.', ['Antwort', 'Frage', 'Rechnung'], 0, 'Cevabınızı bekliyorum.'),
    gap('Ich bitte Sie ___ einen neuen Termin.', ['um', 'für', 'auf'], 0, 'Sizden yeni bir randevu rica ediyorum.'),
    meaning('Ich möchte Ihnen mitteilen, dass ich umgezogen bin.', ['Taşındığımı size bildirmek istiyorum.', 'Taşınmak istediğimi size bildiriyorum.', 'Sizin taşındığınızı duydum.'], 0),
    meaning('Vielen Dank im Voraus.', ['Şimdiden çok teşekkürler.', 'Daha önce teşekkür ettim.', 'Teşekkür etmeye gerek yok.'], 0),
    pick('Alıcının adını bilmiyorsun. Nasıl başlarsın?', ['Sehr geehrte Damen und Herren,', 'Liebe Frau,', 'Hallo zusammen,'], 0),
    pick('Hangisi resmî bir e-postanın **sonu**?', ['Mit freundlichen Grüßen', 'Sehr geehrte Frau Weber,', 'Betreff: Termin'], 0),
    situation('Bürgeramt’a taşındığını bildirmek istiyorsun. Nasıl yazarsın?', ['Ich möchte Ihnen mitteilen, dass ich umgezogen bin.', 'Hallo, ich bin umgezogen, tschüss!', 'Ich bitte Sie, dass ich umgezogen bin.'], 0),
    compare(['Sehr geehrter Herr Fischer,', 'Sehr geehrte Herr Fischer,'], 0, { why: 'Erkek: `Sehr geehrter Herr …` · Kadın: `Sehr geehrte Frau …`' }),
    translate('Belgeleri bana gönderebilir misiniz, lütfen?', ['Könnten Sie mir bitte die Unterlagen schicken?', 'Können Sie mir bitte die Unterlagen geschickt?', 'Schicken Sie mir die Unterlagen!'], 0),
    match('Eşleştir.', [
      ['Betreff', 'konu'],
      ['Anfrage', 'talep'],
      ['mitteilen', 'bildirmek'],
      ['bitten', 'rica etmek'],
    ]),
    order('Ich freue mich auf Ihre Antwort.', 'Cevabınızı bekliyorum.'),
    err('Ich bitte Sie für einen neuen Termin.', 3, 'um', 'Sizden yeni bir randevu rica ediyorum.', '`bitten um` + Akkusativ.'),
    read({ title: 'Bir e-posta', text: ['Betreff: Frage zu meiner Rechnung', 'Sehr geehrte Damen und Herren,', 'ich schreibe Ihnen, weil ich eine Frage zu meiner Rechnung vom 3. Mai habe.', 'Ich habe die Rechnung schon am 10. Mai bezahlt.', 'Trotzdem soll ich noch einmal bezahlen.', 'Könnten Sie mir bitte helfen? Den Kontoauszug schicke ich im Anhang.', 'Vielen Dank im Voraus.', 'Mit freundlichen Grüßen', 'Ahmet Öztürk'] }, [
      { q: 'Ahmet neden yazıyor?', opts: ['Faturasıyla ilgili bir sorusu var', 'Yeni bir randevu istiyor', 'Taşındı'], a: 0 },
      { q: 'Ahmet faturayı ne zaman ödedi?', opts: ['10 Mayıs’ta', '3 Mayıs’ta', 'Henüz ödemedi'], a: 0 },
      { q: 'Ahmet e-postaya ne ekliyor?', opts: ['Hesap dökümünü', 'Kimliğini', 'Kira sözleşmesini'], a: 0 },
    ]),
    typeIn('Hitabı tamamla.', ['geehrter'], { de: 'Sehr ___ Herr Weber,', tr: 'Sayın Bay Weber,' }),
  ),
  review: ex(
    tf('Mit freundlichen Grüßen', true, { tr: 'Saygılarımla' }),
    gap('Sehr ___ Frau Schmidt,', ['geehrte', 'geehrter', 'liebe'], 0, 'Sayın Bayan Schmidt,'),
  ),
  test: ex(
    gap('Ich möchte Ihnen ___, dass ich umgezogen bin.', ['mitteilen', 'mitgeteilt', 'teile mit'], 0, 'Taşındığımı size bildirmek istiyorum.'),
    meaning('Ich freue mich auf Ihre Antwort.', ['Cevabınızı bekliyorum.', 'Cevabınıza sevindim.', 'Size cevap vereceğim.'], 0),
    pick('İsmini bilmediğin bir firmaya yazıyorsun. Hangisi?', ['Sehr geehrte Damen und Herren,', 'Sehr geehrter Herr,', 'Lieber Herr,'], 0),
    translate('Şimdiden çok teşekkürler.', ['Vielen Dank im Voraus.', 'Vielen Dank im Anhang.', 'Danke für vorher.'], 0),
    compare(['Ich bitte Sie um Hilfe.', 'Ich bitte Sie auf Hilfe.'], 0),
    typeIn('Kapanışı tamamla.', ['Grüßen'], { de: 'Mit freundlichen ___', tr: 'Saygılarımla' }),
  ),
  summary: [
    'Sıra: konu (`Betreff`) → hitap → sebep → rica → kapanış → `Mit freundlichen Grüßen`',
    'Hitap: `Sehr geehrte Frau …,` / `Sehr geehrter Herr …,` / isim yoksa `Sehr geehrte Damen und Herren,`',
    '`ich schreibe Ihnen, weil …` · `Ich möchte Ihnen mitteilen, dass …` · `Ich bitte Sie um …` · `Vielen Dank im Voraus.`',
  ],
});

// ---------------------------------------------------------------------------
const beschwerde = lesson({
  id: 'b1-beschwerde',
  title: 'Şikâyet yazmak',
  goal: 'Kibar ama net bir şikâyet yazmayı öğreneceksin: sorunu anlatmak, ne istediğini söylemek ve süre vermek.',
  intro: [
    'Aldığın çamaşır makinesi bozuk çıktı. Paket hasarlı geldi. Kalorifer üç haftadır çalışmıyor.',
    'Böyle durumlarda yazılı şikâyet en iyisidir, çünkü kanıt olarak kalır. Bu derste kibar ama net bir şikâyet yazmayı öğreneceksin.',
  ],
  words: [
    noun('beschwerde', 'die', 'Beschwerde', 'şikâyet', { pl: 'Beschwerden', ok: 'beşveerde' }),
    noun('geraet', 'das', 'Gerät', 'cihaz, alet', { pl: 'Geräte', ok: 'gereet' }),
    noun('lieferung', 'die', 'Lieferung', 'teslimat', { pl: 'Lieferungen', ok: 'liifırung' }),
    adj('beschaedigt', 'beschädigt', 'hasarlı', { ok: 'beşeedikt' }),
    noun('loesung', 'die', 'Lösung', 'çözüm', { pl: 'Lösungen', ok: 'löözung' }),
    verb('erwarten', 'erwarten', 'beklemek, talep etmek', { ok: 'ervartın', forms: ['erwarte', 'erwartet'] }),
    noun('ersatz', 'der', 'Ersatz', 'yenisi, yerine konan şey', { pl: '-', ok: 'erzats' }),
  ],
  known: ['Waschmaschine', 'schnelle'],
  reuse: ['sich-beschweren', 'heizung', 'kaputt', 'funktionieren', 'garantie'],
  skills: [{ id: 'beschwerde', title: 'Yazılı şikâyet', type: 'communication' }],
  explain: [
    {
      title: 'İyi bir şikâyet: 4 adım',
      table: {
        head: ['adım', 'örnek'],
        rows: [
          ['1. ne oldu?', 'Am 5. Mai habe ich ein Gerät gekauft.'],
          ['2. sorun', 'Leider funktioniert es nicht.'],
          ['3. ne istiyorsun?', 'Ich erwarte ein neues Gerät.'],
          ['4. ne zamana kadar?', 'Bitte antworten Sie bis zum 20. Mai.'],
        ],
        deCols: [1],
      },
      tip: 'Kibar ama net ol. `leider` (maalesef) burada çok iyi bir kelimedir.',
    },
    {
      title: 'Sorunu anlatmak',
      examples: [
        { de: 'Leider funktioniert die Waschmaschine nicht.', tr: 'Maalesef çamaşır makinesi çalışmıyor.' },
        { de: 'Die Lieferung ist beschädigt angekommen.', tr: 'Teslimat hasarlı geldi.' },
        { de: 'Die Heizung ist seit drei Wochen kaputt.', tr: 'Kalorifer üç haftadır bozuk.' },
      ],
    },
    {
      title: 'Ne istiyorsun?',
      examples: [
        { de: 'Ich möchte mich über die Lieferung beschweren.', tr: 'Teslimattan şikâyet etmek istiyorum.' },
        { de: 'Ich erwarte Ersatz oder mein Geld zurück.', tr: 'Yenisini ya da paramı geri istiyorum.' },
        { de: 'Bitte finden Sie eine schnelle Lösung.', tr: 'Lütfen hızlı bir çözüm bulun.' },
      ],
      tip: '`sich beschweren über` + Akkusativ = … -den şikâyet etmek.',
    },
    {
      title: 'Süre vermek',
      examples: [
        { de: 'Bitte antworten Sie bis zum 20. Mai.', tr: 'Lütfen 20 Mayıs’a kadar cevap verin.' },
        { de: 'Ich bitte um eine schnelle Antwort.', tr: 'Hızlı bir cevap rica ediyorum.' },
      ],
      tip: 'Şikâyetini e-posta ya da mektupla yaz ve bir kopyasını sakla.',
    },
  ],
  practice: ex(
    gap('___ funktioniert die Waschmaschine nicht.', ['Leider', 'Gern', 'Also'], 0, 'Maalesef çamaşır makinesi çalışmıyor.'),
    gap('Die Lieferung ist ___ angekommen.', ['beschädigt', 'bequem', 'günstig'], 0, 'Teslimat hasarlı geldi.'),
    gap('Ich ___ ein neues Gerät.', ['erwarte', 'warte', 'erwartet'], 0, 'Yeni bir cihaz bekliyorum.'),
    gap('Ich möchte mich ___ die Lieferung beschweren.', ['über', 'auf', 'an'], 0, 'Teslimattan şikâyet etmek istiyorum.'),
    gap('Bitte finden Sie eine schnelle ___.', ['Lösung', 'Lieferung', 'Beschwerde'], 0, 'Lütfen hızlı bir çözüm bulun.'),
    meaning('Ich erwarte Ersatz oder mein Geld zurück.', ['Yenisini ya da paramı geri istiyorum.', 'Yeni bir cihaz istemiyorum.', 'Paramı ödedim.'], 0),
    meaning('Die Heizung ist seit drei Wochen kaputt.', ['Kalorifer üç haftadır bozuk.', 'Kalorifer üç hafta önce tamir edildi.', 'Kalorifer üç hafta sonra gelecek.'], 0),
    pick('Bir şikâyette hangisi **en iyi**?', ['Leider funktioniert das Gerät nicht. Bitte schicken Sie mir ein neues.', 'Ihr Gerät ist Müll!', 'Ich bin sehr traurig.'], 0),
    situation('Paketin hasarlı geldi. Firmaya ne yazarsın?', ['Leider ist das Paket beschädigt angekommen.', 'Das Paket ist schön angekommen.', 'Ich möchte ein Paket schicken.'], 0),
    compare(['Ich möchte mich über die Heizung beschweren.', 'Ich möchte mich auf die Heizung beschweren.'], 0),
    translate('Lütfen 20 Mayıs’a kadar cevap verin.', ['Bitte antworten Sie bis zum 20. Mai.', 'Bitte antworten Sie seit dem 20. Mai.', 'Bitte antworten Sie am 20. Mai nicht.'], 0),
    match('Eşleştir.', [
      ['Beschwerde', 'şikâyet'],
      ['Gerät', 'cihaz'],
      ['beschädigt', 'hasarlı'],
      ['Lösung', 'çözüm'],
    ]),
    order('Leider funktioniert das Gerät nicht.', 'Maalesef cihaz çalışmıyor.'),
    err('Ich möchte mich über die Lieferung beschwert.', 6, 'beschweren', 'Teslimattan şikâyet etmek istiyorum.', '`möchte` ile fiil en sonda sözlükteki hâliyle: `beschweren`.'),
    read({ title: 'Şikâyet', text: ['Betreff: Beschwerde – Waschmaschine', 'Sehr geehrte Damen und Herren,', 'am 2. März habe ich bei Ihnen eine Waschmaschine gekauft.', 'Leider funktioniert das Gerät seit einer Woche nicht mehr.', 'Ich habe noch Garantie.', 'Ich erwarte, dass Sie das Gerät reparieren oder mir ein neues Gerät schicken.', 'Bitte antworten Sie bis zum 20. März.', 'Mit freundlichen Grüßen', 'Selin Aydın'] }, [
      { q: 'Selin ne satın aldı?', opts: ['Bir çamaşır makinesi', 'Bir buzdolabı', 'Bir telefon'], a: 0 },
      { q: 'Sorun ne?', opts: ['Makine bir haftadır çalışmıyor', 'Makine hasarlı geldi', 'Makine çok pahalı'], a: 0 },
      { q: 'Selin ne istiyor?', opts: ['Tamir ya da yeni bir makine', 'Sadece parasını', 'Bir indirim'], a: 0 },
      { q: 'Ne zamana kadar cevap bekliyor?', opts: ['20 Mart’a kadar', '2 Mart’a kadar', 'Bir hafta içinde'], a: 0 },
    ]),
    typeIn('Boşluğa doğru edatı yaz.', ['über'], { de: 'Ich möchte mich ___ die Heizung beschweren.', tr: 'Kaloriferden şikâyet etmek istiyorum.' }),
  ),
  review: ex(
    tf('Leider ist die Lieferung beschädigt.', true, { tr: 'Maalesef teslimat hasarlı.' }),
    gap('Ich erwarte eine schnelle ___.', ['Lösung', 'Lieferung', 'Garantie'], 0, 'Hızlı bir çözüm bekliyorum.'),
  ),
  test: ex(
    gap('Das Gerät ___ leider nicht.', ['funktioniert', 'funktionieren', 'passt'], 0, 'Cihaz maalesef çalışmıyor.'),
    meaning('Ich möchte mich über die Lieferung beschweren.', ['Teslimattan şikâyet etmek istiyorum.', 'Teslimat için teşekkür etmek istiyorum.', 'Teslimatı beklemek istiyorum.'], 0),
    translate('Yenisini ya da paramı geri istiyorum.', ['Ich erwarte Ersatz oder mein Geld zurück.', 'Ich warte Ersatz oder mein Geld zurück.', 'Ich erwarte Ersatz und kein Geld.'], 0),
    pick('Şikâyette süre vermek için hangisi?', ['Bitte antworten Sie bis zum 15. Juni.', 'Ich habe am 15. Juni gekauft.', 'Mit freundlichen Grüßen'], 0),
    compare(['Leider ist das Paket beschädigt.', 'Leider das Paket ist beschädigt.'], 0),
    typeIn('Kelimeyi yaz: “hasarlı”', ['beschädigt'], { de: 'Das Paket ist ___.', tr: 'Paket hasarlı.' }),
  ),
  summary: [
    'Şikâyet: 1. ne oldu? 2. sorun (`Leider funktioniert … nicht.`) 3. isteğin (`Ich erwarte …`) 4. süre (`bis zum …`)',
    '`sich beschweren über` · `die Beschwerde` · `das Gerät` · `die Lieferung` · `beschädigt`',
    '`Ersatz` = yenisi · `mein Geld zurück` · `eine Lösung` – kibar ama net yaz, kopyasını sakla',
  ],
});

// ---------------------------------------------------------------------------
const amtsbrief = lesson({
  id: 'b1-amtsbrief',
  title: 'Resmî yazıları anlamak',
  goal: 'Uzun resmî mektuplarda en önemli bilgileri bulmayı öğreneceksin: Kim yazıyor? Ne istiyor? Ne zamana kadar? Ne yapmalıyım?',
  intro: [
    'Resmî mektuplar uzun ve zordur. Ama her kelimeyi anlamak zorunda değilsin.',
    'Bu derste dört soruyla en önemli bilgileri bulmayı öğreneceksin. Ayrıca `Bescheid`, `Widerspruch` ve `Aktenzeichen` gibi önemli kelimeleri öğreneceksin.',
  ],
  words: [
    noun('bescheid-amt', 'der', 'Bescheid', 'resmî karar yazısı', { pl: 'Bescheide', ok: 'beşayt' }),
    noun('widerspruch', 'der', 'Widerspruch', 'itiraz', { pl: 'Widersprüche', ok: 'viidırşpruh' }),
    noun('aktenzeichen', 'das', 'Aktenzeichen', 'dosya numarası', { pl: 'Aktenzeichen', ok: 'aktıntsayhın' }),
    other('innerhalb-von', 'innerhalb von', '… içinde (süre)', { ok: 'inırhalp fon' }),
    noun('behoerde', 'die', 'Behörde', 'resmî daire', { pl: 'Behörden', ok: 'behöörde' }),
    adj('persoenlich', 'persönlich', 'şahsen', { ok: 'pörzöönlih' }),
    noun('mahnung', 'die', 'Mahnung', 'ödeme ihtarı', { pl: 'Mahnungen', ok: 'maanung' }),
  ],
  known: ['einlegen', 'erhalten'],
  reuse: ['absender', 'betreff', 'frist', 'spaetestens', 'mietvertrag', 'ausweis'],
  skills: [{ id: 'amtsbrief', title: 'Resmî yazılarda önemli bilgiyi bulmak', type: 'reading' }],
  explain: [
    {
      title: 'Dört soru',
      table: {
        head: ['soru', 'Almanca ipucu'],
        rows: [
          ['Kim yazıyor?', 'der Absender'],
          ['Ne hakkında?', 'der Betreff'],
          ['Ne zamana kadar?', 'bis zum …, innerhalb von …'],
          ['Ne yapmalıyım?', 'Bitte …, Sie müssen …'],
        ],
        deCols: [1],
      },
      tip: 'Önce bu dört bilgiyi bul ve işaretle. Geri kalanı çoğu zaman o kadar önemli değildir.',
    },
    {
      title: 'Dosya numarası',
      text: ['Resmî mektuplarda bir **dosya numarası** vardır: `das Aktenzeichen` (kısaca Az.). Daireye yazarken ya da telefon ederken bu numarayı söyle.'],
      examples: [{ de: 'Bitte geben Sie immer das Aktenzeichen an.', tr: 'Lütfen her zaman dosya numarasını belirtin.' }],
    },
    {
      title: 'Karar ve itiraz',
      text: [
        '`der Bescheid` = dairenin bir karar yazısı (örneğin para, izin ya da ret).',
        'Karara katılmıyorsan **itiraz** edebilirsin: `Widerspruch einlegen`. Bunun için genelde **bir ay** süren vardır.',
      ],
      examples: [{ de: 'Gegen den Bescheid können Sie innerhalb von einem Monat Widerspruch einlegen.', tr: 'Bu karara bir ay içinde itiraz edebilirsiniz.' }],
      warn: 'Süreyi kaçırma! Anlamadığın bir mektup gelirse hemen birine sor: danışma yerleri, sosyal hizmetler ya da ailen.',
    },
    {
      title: 'Ödeme ihtarı',
      text: ['`die Mahnung` = ödeme ihtarı. Bir faturayı ödemediysen gelir. Hemen öde ya da firmayı ara!'],
      examples: [
        { de: 'Sie haben die Rechnung noch nicht bezahlt.', tr: 'Faturayı henüz ödemediniz.' },
        { de: 'Bitte bezahlen Sie innerhalb von 7 Tagen.', tr: 'Lütfen 7 gün içinde ödeyin.' },
      ],
    },
    {
      title: 'Sık görülen kalıplar',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['Bitte kommen Sie persönlich.', 'Lütfen şahsen gelin.'],
          ['Bitte bringen Sie … mit.', 'Lütfen … yanınızda getirin.'],
          ['innerhalb von zwei Wochen', 'iki hafta içinde'],
          ['Sie erhalten …', '… alacaksınız'],
        ],
        deCols: [0],
      },
    },
  ],
  practice: ex(
    gap('Bitte kommen Sie ___.', ['persönlich', 'beschädigt', 'gefährlich'], 0, 'Lütfen şahsen gelin.'),
    gap('Sie können ___ von einem Monat Widerspruch einlegen.', ['innerhalb', 'seit', 'vor'], 0, 'Bir ay içinde itiraz edebilirsiniz.'),
    gap('Bitte geben Sie immer das ___ an.', ['Aktenzeichen', 'Gerät', 'Angebot'], 0, 'Lütfen her zaman dosya numarasını belirtin.'),
    gap('Sie haben die Rechnung nicht bezahlt. Das ist eine ___.', ['Mahnung', 'Meinung', 'Lösung'], 0, 'Faturayı ödemediniz. Bu bir ödeme ihtarı.'),
    meaning('Gegen den Bescheid können Sie Widerspruch einlegen.', ['Bu karara itiraz edebilirsiniz.', 'Bu kararı kabul etmelisiniz.', 'Bu karar iptal edildi.'], 0),
    meaning('Bitte bezahlen Sie innerhalb von 7 Tagen.', ['Lütfen 7 gün içinde ödeyin.', 'Lütfen 7 gün sonra ödeyin.', 'Lütfen 7 avro ödeyin.'], 0),
    meaning('Bitte bringen Sie Ihren Ausweis mit.', ['Lütfen kimliğinizi yanınızda getirin.', 'Lütfen kimliğinizi gönderin.', 'Kimliğiniz bizde.'], 0),
    pick('Resmî bir mektupta **önce** ne bulmalısın?', ['Kim yazıyor, ne istiyor, ne zamana kadar, ne yapmalıyım', 'Her kelimenin anlamını', 'Sadece tarihi'], 0, { lang: 'tr' }),
    pick('Bir karara katılmıyorsun. Ne yaparsın?', ['Widerspruch einlegen', 'eine Mahnung schicken', 'das Aktenzeichen vergessen'], 0),
    situation('Daireyi telefonla arıyorsun. İlk olarak ne söylersin?', ['Mein Aktenzeichen ist 45 118.', 'Ich habe keine Lust.', 'Ich bin dagegen.'], 0),
    compare(['Bitte kommen Sie persönlich.', 'Bitte kommen persönlich Sie.'], 0),
    translate('iki hafta içinde', ['innerhalb von zwei Wochen', 'seit zwei Wochen', 'vor zwei Wochen'], 0),
    match('Eşleştir.', [
      ['Bescheid', 'karar yazısı'],
      ['Widerspruch', 'itiraz'],
      ['Aktenzeichen', 'dosya numarası'],
      ['Behörde', 'resmî daire'],
    ]),
    order('Bitte bringen Sie Ihren Ausweis mit.', 'Lütfen kimliğinizi yanınızda getirin.'),
    err('Sie können seit einem Monat Widerspruch einlegen.', 2, 'innerhalb von', 'Bir ay içinde itiraz edebilirsiniz.', '“… içinde” = `innerhalb von`. `seit` = “-den beri”.'),
    read({ title: 'Resmî mektup', text: ['Stadt Köln – Bürgeramt', 'Aktenzeichen: 45 118', 'Sehr geehrter Herr Demir,', 'wir haben Ihren Antrag bekommen.', 'Für den Antrag brauchen wir noch Ihren Mietvertrag.', 'Bitte bringen Sie ihn persönlich bis zum 15. Mai mit.', 'Wenn wir die Unterlagen nicht bekommen, können wir Ihnen nicht helfen.', 'Mit freundlichen Grüßen', 'Ihr Bürgeramt'] }, [
      { q: 'Mektup kimden?', opts: ['Köln Bürgeramt’tan', 'Bir bankadan', 'Doktordan'], a: 0 },
      { q: 'Bay Demir ne getirmeli?', opts: ['Kira sözleşmesini', 'Kimliğini', 'Bir fotoğraf'], a: 0 },
      { q: 'Ne zamana kadar?', opts: ['15 Mayıs’a kadar', '15 Mart’a kadar', 'Bir ay içinde'], a: 0 },
      { q: 'Belgeyi nasıl getirmeli?', opts: ['Şahsen', 'Posta ile', 'E-posta ile'], a: 0 },
    ]),
    typeIn('Kelimeyi yaz: “itiraz”', ['Widerspruch'], { de: 'Ich lege ___ ein.', tr: 'İtiraz ediyorum.' }),
  ),
  review: ex(
    tf('Bitte kommen Sie persönlich.', true, { tr: 'Lütfen şahsen gelin.' }),
    gap('Bitte bezahlen Sie ___ von 14 Tagen.', ['innerhalb', 'seit', 'nach'], 0, 'Lütfen 14 gün içinde ödeyin.'),
  ),
  test: ex(
    gap('Gegen den ___ können Sie Widerspruch einlegen.', ['Bescheid', 'Absender', 'Anhang'], 0, 'Bu karara itiraz edebilirsiniz.'),
    meaning('Sie erhalten eine Mahnung.', ['Bir ödeme ihtarı alacaksınız.', 'Bir hediye alacaksınız.', 'Bir randevu alacaksınız.'], 0),
    translate('Lütfen dosya numarasını belirtin.', ['Bitte geben Sie das Aktenzeichen an.', 'Bitte geben Sie das Aktenzeichen ab.', 'Bitte vergessen Sie das Aktenzeichen.'], 0),
    pick('`die Behörde` ne demek?', ['resmî daire', 'dosya numarası', 'itiraz'], 0, { lang: 'tr' }),
    pick('Anlamadığın resmî bir mektup geldi ve son tarih yakın. En iyisi ne?', ['Hemen birine sormak (danışma yeri, aile)', 'Mektubu atmak', 'Süre geçene kadar beklemek'], 0, { lang: 'tr' }),
    typeIn('Kelimeyi yaz: “şahsen”', ['persönlich'], { de: 'Bitte kommen Sie ___.', tr: 'Lütfen şahsen gelin.' }),
  ),
  summary: [
    'Dört soru: Kim? (`der Absender`) · Ne? (`der Betreff`) · Ne zamana kadar? (`bis zum …`, `innerhalb von …`) · Ne yapmalıyım?',
    '`der Bescheid` = karar yazısı · `Widerspruch einlegen` = itiraz etmek · `das Aktenzeichen` = dosya numarası',
    '`die Mahnung` = ödeme ihtarı · `persönlich` = şahsen · Süreyi kaçırma, anlamazsan sor!',
  ],
});

// ---------------------------------------------------------------------------
const nachrichten = lesson({
  id: 'b1-nachrichten',
  title: 'Haberleri okumak',
  goal: 'Kısa haber metinlerini anlamayı öğreneceksin: başlık, kim, ne, nerede, ne zaman.',
  intro: [
    'Haberler kısa ve yoğundur. Çoğu zaman **Präteritum** ve **Passiv** kullanılır – ikisini de artık tanıyorsun!',
    'Bu derste haberleri anlamak için sık kullanılan kelimeleri öğreneceksin: `steigen`, `sinken`, `laut Polizei` …',
  ],
  words: [
    verb('steigen', 'steigen', 'artmak, yükselmek', { ok: 'ştaygın', forms: ['steigt', 'stieg', 'gestiegen'] }),
    verb('sinken', 'sinken', 'düşmek, azalmak', { ok: 'zinkın', forms: ['sinkt', 'sank', 'gesunken'] }),
    noun('prozent', 'das', 'Prozent', 'yüzde', { pl: 'Prozent', ok: 'protsent' }),
    other('laut-quelle', 'laut', '… -e göre (haberlerde)', { ok: 'laut' }),
    noun('buergermeister', 'der', 'Bürgermeister', 'belediye başkanı', { pl: 'Bürgermeister', ok: 'bürgırmaystır' }),
    noun('regierung', 'die', 'Regierung', 'hükümet', { pl: 'Regierungen', ok: 'regiirung' }),
    noun('einwohner', 'der', 'Einwohner', 'bir yerde oturan kişi; nüfus', { pl: 'Einwohner', ok: 'aynvoonır' }),
  ],
  known: ['gekostet'],
  reuse: ['zeitung', 'preis', 'polizei', 'unfall'],
  skills: [{ id: 'nachrichten', title: 'Kısa haberleri anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Haber nasıl okunur?',
      text: ['Önce **başlığı** oku. Sonra şu soruların cevabını ara: **Wer?** (kim) **Was?** (ne) **Wo?** (nerede) **Wann?** (ne zaman)'],
      tip: 'Başlıklarda çoğu zaman fiil yoktur: `Unfall in Köln` = Köln’de kaza.',
    },
    {
      title: 'Artmak, düşmek',
      examples: [
        { de: 'Die Preise steigen.', tr: 'Fiyatlar artıyor.' },
        { de: 'Die Mieten sind um 5 Prozent gestiegen.', tr: 'Kiralar yüzde 5 arttı.' },
        { de: 'Die Preise für Obst sind gesunken.', tr: 'Meyve fiyatları düştü.' },
      ],
      tip: '`um 5 Prozent` = yüzde 5 (oranında). `steigen` ↔ `sinken`.',
    },
    {
      title: '`laut` = … -e göre',
      text: ['Haberlerde `laut` başka bir anlama gelir: **… -e göre** (bunu kim söylüyor?).'],
      examples: [
        { de: 'Laut Polizei wurde kein Mensch verletzt.', tr: 'Polise göre kimse yaralanmadı.' },
        { de: 'Laut Bürgermeister wird die Schule nächstes Jahr gebaut.', tr: 'Belediye başkanına göre okul gelecek yıl yapılacak.' },
      ],
      tip: '`laut` = gürültülü (`Die Musik ist laut.`) · `laut Polizei` = polise göre.',
    },
    {
      title: 'Şehir haberleri',
      examples: [
        { de: 'Bremen hat 570 000 Einwohner.', tr: 'Bremen’in nüfusu 570 000.' },
        { de: 'Die Regierung will mehr Wohnungen bauen.', tr: 'Hükümet daha çok konut inşa etmek istiyor.' },
        { de: 'Der Bürgermeister hat den neuen Park eröffnet.', tr: 'Belediye başkanı yeni parkı açtı.' },
      ],
    },
  ],
  practice: ex(
    gap('Die Preise ___.', ['steigen', 'steigt', 'gestiegen'], 0, 'Fiyatlar artıyor.'),
    gap('Die Mieten sind um 5 Prozent ___.', ['gestiegen', 'steigen', 'stieg'], 0, 'Kiralar yüzde 5 arttı.'),
    gap('___ Polizei wurde kein Mensch verletzt.', ['Laut', 'Wegen', 'Trotz'], 0, 'Polise göre kimse yaralanmadı.'),
    gap('Die Preise für Obst sind ___.', ['gesunken', 'sinken', 'sinkt'], 0, 'Meyve fiyatları düştü.'),
    meaning('Laut Bürgermeister wird die Schule nächstes Jahr gebaut.', ['Belediye başkanına göre okul gelecek yıl yapılacak.', 'Belediye başkanı okulu geçen yıl yaptı.', 'Okul hiç yapılmayacak.'], 0),
    meaning('Die Regierung will mehr Wohnungen bauen.', ['Hükümet daha çok konut inşa etmek istiyor.', 'Hükümet konutları sattı.', 'Konutlar çok pahalı.'], 0),
    meaning('Unfall in Köln', ['Köln’de kaza', 'Köln’de kaza yok', 'Köln’e yolculuk'], 0),
    pick('Bir haberde önce hangi bilgileri ararsın?', ['Kim? Ne? Nerede? Ne zaman?', 'Sadece resimleri', 'Yazarın adını'], 0, { lang: 'tr' }),
    pick('`laut Polizei` ne demek?', ['polise göre', 'polis gürültülü', 'polis yüzünden'], 0, { lang: 'tr' }),
    compare(['Die Preise sind gestiegen.', 'Die Preise haben gestiegen.'], 0, { why: '`steigen` bir hareket bildirir → Perfekt’te `sein`: `sind gestiegen`.' }),
    translate('Kiralar yüzde 3 arttı.', ['Die Mieten sind um 3 Prozent gestiegen.', 'Die Mieten sind um 3 Prozent gesunken.', 'Die Mieten haben 3 Prozent.'], 0),
    match('Eşleştir.', [
      ['steigen', 'artmak'],
      ['sinken', 'düşmek'],
      ['Regierung', 'hükümet'],
      ['Bürgermeister', 'belediye başkanı'],
    ]),
    order('Die Preise für Obst sind gestiegen.', 'Meyve fiyatları arttı.'),
    err('Laut Polizei wurden ein Auto gestohlen.', 2, 'wurde', 'Polise göre bir araba çalındı.', 'Tekil (`ein Auto`) → `wurde`.'),
    read({ title: 'Yerel haberler', text: ['Neuer Park in Dortmund', 'Am Samstag hat der Bürgermeister den neuen Park eröffnet.', 'Laut Stadt hat der Park 800 000 Euro gekostet.', 'Viele Einwohner kamen mit ihren Kindern.', 'Mieten in Dortmund gestiegen', 'Die Mieten in Dortmund sind um 4 Prozent gestiegen.'] }, [
      { q: 'Parkı kim açtı?', opts: ['Belediye başkanı', 'Hükümet', 'Polis'], a: 0 },
      { q: 'Şehre göre park kaça mal oldu?', opts: ['800 000 avro', '80 000 avro', '8 000 avro'], a: 0 },
      { q: 'Dortmund’da kiralar ne kadar arttı?', opts: ['Yüzde 4', 'Yüzde 40', 'Hiç artmadı'], a: 0 },
    ]),
    typeIn('`steigen` fiilinin Partizip’ini yaz.', ['gestiegen'], { de: 'Die Preise sind ___.', tr: 'Fiyatlar arttı.' }),
  ),
  review: ex(
    tf('Die Preise steigen.', true, { tr: 'Fiyatlar artıyor.' }),
    gap('Laut ___ wurde kein Mensch verletzt.', ['Polizei', 'Prozent', 'Preise'], 0, 'Polise göre kimse yaralanmadı.'),
  ),
  test: ex(
    gap('Die Mieten sind um 10 ___ gestiegen.', ['Prozent', 'Preise', 'Einwohner'], 0, 'Kiralar yüzde 10 arttı.'),
    meaning('Die Preise für Obst sind gesunken.', ['Meyve fiyatları düştü.', 'Meyve fiyatları arttı.', 'Meyve çok pahalı.'], 0),
    translate('belediye başkanına göre', ['laut Bürgermeister', 'laut der Bürgermeister', 'wegen Bürgermeister'], 0),
    pick('`sinken` ne demek?', ['düşmek, azalmak', 'artmak', 'açmak'], 0, { lang: 'tr' }),
    compare(['Der Park wurde eröffnet.', 'Der Park wurden eröffnet.'], 0),
    typeIn('Kelimeyi yaz: “hükümet”', ['Regierung'], { de: 'Die ___ will mehr Wohnungen bauen.', tr: 'Hükümet daha çok konut inşa etmek istiyor.' }),
  ),
  summary: [
    'Haberde: Kim? Ne? Nerede? Ne zaman? · Başlıkta çoğu zaman fiil yok: `Unfall in Köln`',
    '`steigen` (artmak) ↔ `sinken` (düşmek) · `um 5 Prozent` = yüzde 5',
    '`laut Polizei` = polise göre · `der Bürgermeister`, `die Regierung`, `die Einwohner`',
  ],
});

export const B1_CH9: ChapterDef = {
  id: 'b1-9',
  title: 'Yazılı iletişim',
  description: 'Resmî e-posta, şikâyet, resmî yazıları anlamak ve haberler.',
  topics: [
    { id: 'b1-9-1', title: 'Yazmak', lessons: [formell, beschwerde] },
    { id: 'b1-9-2', title: 'Okumak', lessons: [amtsbrief, nachrichten] },
  ],
};
