// A2 – Bölüm 10: İletişim (Telefon – nur als geschriebene Beispiele, Kurznachrichten, E-Mail)
import type { ChapterDef } from '../../types';
import { adj, adv, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const telefon = lesson({
  id: 'a2-telefon',
  title: 'Telefonda',
  goal: 'Telefon konuşmalarının yazılı örneklerini anlamayı ve önemli kalıpları öğreneceksin.',
  intro: [
    'Telefonda konuşmak çoğu kişi için en zor şeydir: karşıdakini göremezsin, herkes hızlı konuşur.',
    'Bu derste telefon konuşmalarını **yazılı** örneklerle öğreneceksin. Böylece gerçek bir konuşmada hangi cümlelerin geleceğini bileceksin.',
  ],
  words: [
    phrase('am-apparat', '… am Apparat', 'ben … (telefonda)', { ok: 'am aparaat' }),
    phrase('einen-moment', 'Einen Moment, bitte.', 'Bir dakika, lütfen.', { ok: 'aynın moment bite' }),
    verb('verbinden', 'verbinden', '(telefonda) bağlamak', { ok: 'ferbindın', forms: ['verbinde', 'verbindet', 'verbunden'] }),
    verb('zurueckrufen', 'zurückrufen', 'geri aramak', { ok: 'tsurükruufın', forms: ['zurück', 'zurückgerufen'] }),
    adj('besetzt', 'besetzt', 'meşgul', { ok: 'bezetst' }),
    phrase('falsch-verbunden', 'falsch verbunden', 'yanlış numara', { ok: 'falş ferbundın' }),
    noun('nachricht', 'die', 'Nachricht', 'mesaj / haber', { ok: 'naahriht', pl: 'Nachrichten' }),
    noun('anrufbeantworter', 'der', 'Anrufbeantworter', 'telesekreter', { ok: 'anruufbeantvortır', pl: 'Anrufbeantworter' }),
    verb('buchstabieren', 'buchstabieren', 'harf harf söylemek', { ok: 'buuhştabiirın', forms: ['buchstabiere', 'buchstabiert'] }),
    phrase('auf-wiederhoeren', 'Auf Wiederhören!', 'Hoşça kalın! (telefonda)', { ok: 'auf viidırhöörın' }),
  ],
  known: ['Herrn', 'hinterlassen'],
  reuse: ['telefon', 'anrufen', 'wiederholen', 'langsam'],
  skills: [{ id: 'telefon', title: 'Telefon konuşmalarını anlamak', type: 'reading' }],
  explain: [
    {
      title: 'Telefon açılınca',
      examples: [
        { de: '– Praxis Becker, guten Tag. Weber am Apparat.', tr: '– Becker muayenehanesi, iyi günler. Ben Weber.' },
        { de: '– Guten Tag, hier ist Hatice Yılmaz. Kann ich bitte Herrn Becker sprechen?', tr: '– İyi günler, ben Hatice Yılmaz. Bay Becker ile görüşebilir miyim?' },
        { de: '– Einen Moment, bitte. Ich verbinde.', tr: '– Bir dakika, lütfen. Bağlıyorum.' },
        { de: '– Herr Becker ist nicht da. Er ruft Sie zurück.', tr: '– Bay Becker burada değil. Sizi geri arayacak.' },
      ],
      tip: '`Herr Becker` → `Kann ich Herrn Becker sprechen?` (Akkusativ’de sona **-n**).',
    },
    {
      title: 'Anlamadıysan',
      examples: [
        { de: 'Können Sie das bitte buchstabieren?', tr: 'Bunu lütfen harf harf söyler misiniz?' },
        { de: 'Können Sie bitte langsam sprechen?', tr: 'Lütfen yavaş konuşur musunuz?' },
        { de: 'Können Sie das bitte wiederholen?', tr: 'Bunu lütfen tekrarlar mısınız?' },
      ],
      tip: 'Telefonda anlamamak çok normaldir. Bu üç cümle en büyük yardımcın!',
    },
    {
      title: 'Telesekreter, meşgul, yanlış numara',
      examples: [
        { de: 'Bitte hinterlassen Sie eine Nachricht.', tr: 'Lütfen bir mesaj bırakın.' },
        { de: 'Entschuldigung, falsch verbunden.', tr: 'Özür dilerim, yanlış numara.' },
        { de: 'Besetzt! Ich rufe später noch einmal an.', tr: 'Meşgul! Daha sonra tekrar ararım.' },
        { de: 'Auf Wiederhören!', tr: 'Hoşça kalın! (telefonda)' },
      ],
    },
  ],
  practice: ex(
    gap('Einen ___, bitte. Ich verbinde.', ['Moment', 'Nachricht', 'Apparat'], 0, 'Bir dakika, lütfen. Bağlıyorum.'),
    gap('Herr Becker ruft Sie ___.', ['zurück', 'ab', 'aus'], 0, 'Bay Becker sizi geri arayacak.'),
    gap('Können Sie das bitte ___? Wie schreibt man das?', ['buchstabieren', 'verbinden', 'zurückrufen'], 0, 'Bunu harf harf söyler misiniz? Nasıl yazılıyor?'),
    meaning('Entschuldigung, falsch verbunden.', ['Özür dilerim, yanlış numara.', 'Özür dilerim, hat meşgul.', 'Özür dilerim, anlamadım.'], 0),
    meaning('Bitte hinterlassen Sie eine Nachricht.', ['Lütfen bir mesaj bırakın.', 'Lütfen daha sonra arayın.', 'Lütfen bekleyin.'], 0),
    situation('Telefonda karşı taraf çok hızlı konuşuyor.', ['Können Sie bitte langsam sprechen?', 'Können Sie bitte später kommen?', 'Ich bin am Apparat.'], 0),
    situation('Aradığın numara meşgul. Sonra tekrar arayacaksın.', ['Besetzt! Ich rufe später noch einmal an.', 'Falsch verbunden!', 'Einen Moment, bitte.'], 0),
    match('Eşleştir.', [
      ['zurückrufen', 'geri aramak'],
      ['besetzt', 'meşgul'],
      ['der Anrufbeantworter', 'telesekreter'],
      ['buchstabieren', 'harf harf söylemek'],
    ]),
    read(
      {
        dialog: [
          { who: 'Bürgeramt', de: 'Bürgeramt Köln, guten Tag.' },
          { who: 'Ali', de: 'Guten Tag, hier ist Ali Demir. Kann ich bitte Frau Schmidt sprechen?' },
          { who: 'Bürgeramt', de: 'Frau Schmidt ist heute nicht da. Sie ruft Sie morgen zurück.' },
          { who: 'Ali', de: 'Gut. Meine Telefonnummer ist 0221 445566.' },
          { who: 'Bürgeramt', de: 'Danke, Herr Demir. Auf Wiederhören!' },
        ],
      },
      [
        { q: 'Ali kiminle konuşmak istiyor?', opts: ['Schmidt Hanım', 'Becker Bey', 'Kapıcı'], a: 0 },
        { q: 'Schmidt Hanım ne zaman geri arayacak?', opts: ['Yarın', 'Bugün', 'Bir hafta sonra'], a: 0 },
        { q: 'Telefonda vedalaşırken ne denir?', opts: ['Auf Wiederhören!', 'Gute Nacht!', 'Guten Morgen!'], a: 0, lang: 'de' },
      ],
    ),
    order('Kann ich bitte Frau Schmidt sprechen?', 'Schmidt Hanım ile görüşebilir miyim?'),
    err('Kann ich bitte Herr Becker sprechen?', 3, 'Herrn', 'Bay Becker ile görüşebilir miyim?', 'Akkusativ: `Herrn Becker`.'),
    typeIn('Almanca yaz: meşgul (telefon)', ['besetzt'], { tr: 'meşgul (telefon)' }),
  ),
  review: ex(
    tf('Auf Wiederhören!', true, { tr: 'Hoşça kalın! (telefonda)' }),
    gap('Er ist nicht da. Er ruft Sie ___ zurück.', ['später', 'besetzt', 'falsch'], 0, 'Burada değil. Sizi daha sonra geri arayacak.'),
  ),
  test: ex(
    translate('Bir dakika, lütfen.', ['Einen Moment, bitte.', 'Einen Apparat, bitte.', 'Eine Nachricht, bitte.'], 0),
    gap('Hier ist Ayşe Kaya. Kann ich bitte Herrn Weber ___?', ['sprechen', 'spreche', 'gesprochen'], 0, 'Ben Ayşe Kaya. Bay Weber ile görüşebilir miyim?'),
    meaning('Können Sie das bitte buchstabieren?', ['Bunu lütfen harf harf söyler misiniz?', 'Bunu lütfen tekrarlar mısınız?', 'Bunu lütfen yazar mısınız?'], 0),
    pick('`der Anrufbeantworter` ne demek?', ['telesekreter', 'telefon numarası', 'cep telefonu'], 0, { lang: 'tr' }),
    situation('Yanlış numarayı aradın. Ne dersin?', ['Entschuldigung, falsch verbunden.', 'Einen Moment, bitte.', 'Ich verbinde.'], 0),
    typeIn('Almanca yaz: geri aramak', ['zurückrufen'], { tr: 'geri aramak' }),
  ),
  summary: [
    '`… am Apparat.` · `Kann ich bitte Herrn / Frau … sprechen?` · `Einen Moment, bitte.` · `Ich verbinde.`',
    '`zurückrufen` · `besetzt` · `falsch verbunden` · `der Anrufbeantworter` · `eine Nachricht hinterlassen`',
    'Anlamazsan: `Können Sie das bitte buchstabieren / wiederholen?` · `Auf Wiederhören!`',
  ],
});

// ---------------------------------------------------------------------------
const whatsapp = lesson({
  id: 'a2-whatsapp',
  title: 'Mesajlar ve WhatsApp',
  goal: 'Kısa mesajları okumayı ve basit mesajlar yazmayı öğreneceksin.',
  intro: ['Ailenle, arkadaşlarınla, okulla… Bugün çok şey kısa mesajla konuşuluyor.', 'Bu derste mesajlarda en sık kullanılan kalıpları öğreneceksin.'],
  words: [
    phrase('alles-gut', 'Alles gut?', 'Her şey yolunda mı?', { ok: 'ales guut' }),
    phrase('bis-spaeter', 'Bis später!', 'Sonra görüşürüz!', { ok: 'bis şpeetır' }),
    phrase('bis-bald', 'Bis bald!', 'Yakında görüşürüz!', { ok: 'bis balt' }),
    phrase('liebe-gruesse', 'Liebe Grüße', 'Sevgiler', { ok: 'liibe grüüse' }),
    adv('unterwegs', 'unterwegs', 'yolda / dışarıda', { ok: 'untırveeks' }),
    phrase('ruf-mich-an', 'Ruf mich an!', 'Beni ara!', { ok: 'ruuf mih an' }),
    noun('foto', 'das', 'Foto', 'fotoğraf', { ok: 'foto', em: '📷', pl: 'Fotos' }),
    other('okay', 'okay', 'tamam', { ok: 'okey' }),
  ],
  known: ['LG'],
  reuse: ['nachricht', 'schicken', 'spaeter', 'kein-problem'],
  skills: [{ id: 'whatsapp', title: 'Kısa mesajlar yazmak ve okumak', type: 'communication' }],
  explain: [
    {
      title: 'Kısa mesajlarda kalıplar',
      text: ['Mesajlarda cümleler kısadır. Selamlaşmak ve vedalaşmak için hazır kalıplar kullanılır.'],
      table: {
        head: ['mesajda', 'anlamı'],
        rows: [
          ['Hallo!', 'Merhaba!'],
          ['Alles gut?', 'Her şey yolunda mı?'],
          ['Bis später!', 'Sonra görüşürüz!'],
          ['Bis bald!', 'Yakında görüşürüz!'],
          ['Liebe Grüße', 'Sevgiler'],
          ['LG', 'Sevgiler (kısaca)'],
        ],
        deCols: [0],
      },
    },
    {
      title: 'Geç kalmak, yer söylemek',
      examples: [
        { de: 'Ich bin unterwegs.', tr: 'Yoldayım.' },
        { de: 'Ich komme zehn Minuten später.', tr: 'On dakika geç geliyorum.' },
        { de: 'Wo bist du?', tr: 'Neredesin?' },
        { de: 'Ruf mich an!', tr: 'Beni ara!' },
        { de: 'Ich schicke dir ein Foto.', tr: 'Sana bir fotoğraf gönderiyorum.' },
      ],
      tip: 'Mesajlarda genelde `du` kullanılır (aile ve arkadaşlar). Doktor ve ev sahibi gibi resmî kişilere e-posta ve `Sie` daha uygundur.',
    },
    {
      title: 'Cevap vermek',
      examples: [
        { de: 'Okay, kein Problem!', tr: 'Tamam, sorun değil!' },
        { de: 'Danke dir!', tr: 'Sağ ol!' },
      ],
    },
  ],
  practice: ex(
    gap('Ich bin ___. Ich komme in zehn Minuten.', ['unterwegs', 'okay', 'später'], 0, 'Yoldayım. On dakika sonra geliyorum.'),
    gap('___ später! Liebe Grüße', ['Bis', 'Um', 'Seit'], 0, 'Sonra görüşürüz! Sevgiler'),
    gap('Ich schicke dir ein ___.', ['Foto', 'Bis', 'Alles'], 0, 'Sana bir fotoğraf gönderiyorum.'),
    meaning('Alles gut?', ['Her şey yolunda mı?', 'Her şey bitti mi?', 'Hepsi bu mu?'], 0),
    meaning('Ruf mich an!', ['Beni ara!', 'Beni bekle!', 'Bana yaz!'], 0),
    situation('Arkadaşına mesaj yazıyorsun. 15 dakika geç kalacaksın.', ['Ich komme fünfzehn Minuten später.', 'Ich komme fünfzehn Minuten früher.', 'Ich bin fünfzehn Minuten.'], 0),
    situation('Arkadaşına yazdığın mesajı nasıl bitirirsin?', ['Liebe Grüße', 'Sehr geehrte Frau', 'Gute Besserung'], 0),
    match('Eşleştir.', [
      ['Bis bald!', 'Yakında görüşürüz!'],
      ['Liebe Grüße', 'Sevgiler'],
      ['unterwegs', 'yolda'],
      ['Alles gut?', 'Her şey yolunda mı?'],
    ]),
    read(
      {
        dialog: [
          { who: 'Elif', de: 'Hallo Mama! Alles gut? Wo bist du?' },
          { who: 'Anne', de: 'Hallo! Ich bin unterwegs. Ich komme zwanzig Minuten später.' },
          { who: 'Elif', de: 'Okay, kein Problem. Bis später!' },
          { who: 'Anne', de: 'Bis später! LG' },
        ],
      },
      [
        { q: 'Anne şu an nerede?', opts: ['Yolda', 'Evde', 'Doktorda'], a: 0 },
        { q: 'Anne ne kadar geç kalacak?', opts: ['20 dakika', '10 dakika', '1 saat'], a: 0 },
        { q: '“LG” ne demek?', opts: ['Sevgiler', 'Görüşürüz', 'Teşekkürler'], a: 0 },
      ],
    ),
    order('Ich komme zehn Minuten später.', 'On dakika geç geliyorum.'),
    typeIn('Almanca yaz: Sevgiler (mesaj sonu)', ['Liebe Grüße', 'LG'], { tr: 'Sevgiler' }),
  ),
  review: ex(
    tf('Bis bald!', true, { tr: 'Yakında görüşürüz!' }),
    gap('Wo ___ du?', ['bist', 'bin', 'ist'], 0, 'Neredesin?'),
  ),
  test: ex(
    translate('Yoldayım.', ['Ich bin unterwegs.', 'Ich bin später.', 'Ich habe unterwegs.'], 0),
    gap('___ gut? – Ja, danke!', ['Alles', 'Bis', 'Liebe'], 0, 'Her şey yolunda mı? – Evet, teşekkürler!'),
    meaning('Ich schicke dir später ein Foto.', ['Sana sonra bir fotoğraf göndereceğim.', 'Bana bir fotoğraf gönder.', 'Fotoğrafı aldım.'], 0),
    pick('Doktorunla yazışmak için hangisi daha uygun?', ['E-posta ve “Sie”', 'Kısa mesaj ve “du”'], 0, { lang: 'tr' }),
    pick('Kızın “Ruf mich an!” yazdı. Ne istiyor?', ['Onu aramanı', 'Ona yazmanı', 'Onu beklemeni'], 0, { lang: 'tr' }),
    typeIn('Almanca yaz: yolda', ['unterwegs'], { tr: 'yolda' }),
  ),
  summary: [
    '`Hallo!` · `Alles gut?` · `Bis später!` · `Bis bald!` · `Liebe Grüße` (`LG`)',
    '`Ich bin unterwegs.` · `Ich komme zehn Minuten später.` · `Ruf mich an!`',
    'Aile ve arkadaşlar: mesaj ve `du` · Resmî: e-posta ve `Sie`',
  ],
});

// ---------------------------------------------------------------------------
const email = lesson({
  id: 'a2-email',
  title: 'Kısa e-posta',
  goal: 'Kısa ve kibar bir e-posta okumayı ve yazmayı öğreneceksin.',
  intro: ['Doktora, ev sahibine, okula, kursa… Bazen bir e-posta yazmak gerekir.', 'Bu derste bir e-postanın bölümlerini ve kibar kalıpları öğreneceksin.'],
  words: [
    noun('e-mail', 'die', 'E-Mail', 'e-posta', { ok: 'iimeyl', em: '📧', pl: 'E-Mails' }),
    noun('frage', 'die', 'Frage', 'soru', { ok: 'fraage', pl: 'Fragen' }),
    noun('antwort', 'die', 'Antwort', 'cevap', { ok: 'antvort', pl: 'Antworten' }),
    verb('antworten', 'antworten', 'cevap vermek', { ok: 'antvortın', forms: ['antworte', 'antwortet', 'geantwortet'] }),
    noun('anhang', 'der', 'Anhang', 'ek (e-postada)', { ok: 'anhang', pl: 'Anhänge' }),
    phrase('vielen-dank', 'Vielen Dank!', 'Çok teşekkürler!', { ok: 'fiilın dank' }),
    phrase('viele-gruesse', 'Viele Grüße', 'Selamlar', { ok: 'fiile grüüse' }),
    phrase('liebe-anrede', 'Liebe … / Lieber …', 'Sevgili … (samimi hitap)', { ok: 'liibe / liibır' }),
  ],
  known: ['geehrter'],
  reuse: ['betreff', 'sehr-geehrte', 'mit-freundlichen-gruessen', 'schicken'],
  skills: [{ id: 'email', title: 'Kısa ve kibar e-posta', type: 'communication' }],
  explain: [
    {
      title: 'Bir e-postanın bölümleri',
      table: {
        head: ['e-postada', 'anlamı'],
        rows: [
          ['Betreff: Termin', 'Konu: Randevu'],
          ['Sehr geehrte Frau Weber,', 'Sayın Weber Hanım, (resmî)'],
          ['Liebe Elif,', 'Sevgili Elif, (samimi)'],
          ['Viele Grüße', 'Selamlar'],
          ['Mit freundlichen Grüßen', 'Saygılarımla (resmî)'],
        ],
        deCols: [0],
      },
      tip: 'Erkeklere: `Sehr geehrter Herr Becker,` (resmî) · `Lieber Ali,` (samimi).',
    },
    {
      title: 'Kibar cümleler',
      examples: [
        { de: 'Ich habe eine Frage.', tr: 'Bir sorum var.' },
        { de: 'Können Sie mir bitte einen Termin geben?', tr: 'Bana lütfen bir randevu verebilir misiniz?' },
        { de: 'Im Anhang ist meine Krankschreibung.', tr: 'Ekte doktor raporum var.' },
        { de: 'Vielen Dank für Ihre Antwort!', tr: 'Cevabınız için çok teşekkürler!' },
      ],
    },
    {
      title: 'Kısa ve kibar',
      text: ['İyi bir e-posta kısadır: 1. hitap, 2. ne istediğin, 3. teşekkür, 4. selam ve adın.'],
      warn: 'Resmî e-postada `Hallo` ve `LG` kullanma. `Sehr geehrte …` ile başla, `Mit freundlichen Grüßen` ile bitir.',
    },
  ],
  practice: ex(
    gap('___ geehrte Frau Weber,', ['Sehr', 'Viele', 'Liebe'], 0, 'Sayın Weber Hanım,'),
    gap('Ich habe eine ___.', ['Frage', 'Antwort', 'Anhang'], 0, 'Bir sorum var.'),
    gap('Im ___ ist meine Krankschreibung.', ['Anhang', 'Betreff', 'Frage'], 0, 'Ekte doktor raporum var.'),
    gap('Vielen Dank für Ihre ___!', ['Antwort', 'Anhang', 'Betreff'], 0, 'Cevabınız için çok teşekkürler!'),
    meaning('Viele Grüße', ['Selamlar', 'Çok teşekkürler', 'Sayın'], 0),
    meaning('Liebe Elif,', ['Sevgili Elif,', 'Sayın Elif Hanım,', 'Elif’i seviyorum,'], 0),
    situation('Doktoruna e-posta yazıyorsun. Nasıl başlarsın?', ['Sehr geehrte Frau Weber,', 'Tschüss Frau Weber,', 'Hallo Weber,'], 0),
    situation('Kız kardeşine e-posta yazıyorsun. Nasıl başlarsın?', ['Liebe Fatma,', 'Sehr geehrte Frau Fatma,', 'Mit freundlichen Grüßen,'], 0),
    match('Eşleştir.', [
      ['die Frage', 'soru'],
      ['die Antwort', 'cevap'],
      ['der Anhang', 'ek'],
      ['Vielen Dank!', 'Çok teşekkürler!'],
    ]),
    read(
      {
        title: 'E-posta',
        text: [
          'Betreff: Termin am Montag',
          'Sehr geehrte Frau Weber,',
          'ich kann am Montag leider nicht kommen, weil ich krank bin.',
          'Können wir den Termin verschieben?',
          'Vielen Dank!',
          'Mit freundlichen Grüßen',
          'Hatice Yılmaz',
        ],
      },
      [
        { q: 'E-postanın konusu ne?', opts: ['Pazartesi randevusu', 'Fatura', 'Kira'], a: 0 },
        { q: 'Hatice neden gelemiyor?', opts: ['Hasta', 'Çalışıyor', 'Tatilde'], a: 0 },
        { q: 'Hatice ne istiyor?', opts: ['Randevuyu başka güne almak', 'Randevuyu iptal etmek', 'Bir reçete'], a: 0 },
      ],
    ),
    order('Ich habe eine Frage zu meinem Termin.', 'Randevumla ilgili bir sorum var.'),
    err('Sehr geehrte Herr Becker,', 1, 'geehrter', 'Sayın Becker Bey,', 'Erkeklere: `Sehr geehrter Herr …`.'),
    typeIn('Almanca yaz: soru', ['Frage', 'die Frage'], { tr: 'soru' }),
  ),
  review: ex(
    tf('Vielen Dank für Ihre Antwort!', true, { tr: 'Cevabınız için çok teşekkürler!' }),
    gap('Bitte ___ Sie mir bis Freitag.', ['antworten', 'Antwort', 'Frage'], 0, 'Lütfen bana cumaya kadar cevap verin.'),
  ),
  test: ex(
    translate('Bir sorum var.', ['Ich habe eine Frage.', 'Ich habe eine Antwort.', 'Ich bin eine Frage.'], 0),
    gap('Mit ___ Grüßen', ['freundlichen', 'vielen', 'viele'], 0, 'Saygılarımla'),
    meaning('Im Anhang ist mein Lebenslauf.', ['Ekte özgeçmişim var.', 'Özgeçmişimi unuttum.', 'Özgeçmişimi gönderemiyorum.'], 0),
    pick('Resmî bir e-postayı nasıl bitirirsin?', ['Mit freundlichen Grüßen', 'Bis bald!', 'LG'], 0),
    situation('Ev sahibine e-posta yazıyorsun ve teşekkür ediyorsun.', ['Vielen Dank!', 'Ruf mich an!', 'Alles gut?'], 0),
    typeIn('Almanca yaz: cevap', ['Antwort', 'die Antwort'], { tr: 'cevap' }),
  ),
  summary: [
    'Başlangıç: `Sehr geehrte Frau …,` / `Sehr geehrter Herr …,` (resmî) · `Liebe …,` / `Lieber …,` (samimi)',
    'Bitiriş: `Mit freundlichen Grüßen` (resmî) · `Viele Grüße` · `Vielen Dank!`',
    '`die Frage` · `die Antwort` · `der Anhang` · `der Betreff`',
  ],
});

export const A2_CH10: ChapterDef = {
  id: 'a2-10',
  title: 'İletişim',
  description: 'Telefon konuşmalarını anlamak (yazılı), kısa mesajlar ve e-posta.',
  topics: [{ id: 'a2-10-1', title: 'İletişim', lessons: [telefon, whatsapp, email] }],
};
