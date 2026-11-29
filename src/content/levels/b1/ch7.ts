// B1 – Bölüm 7: Fiil ve edat (Verben mit Präpositionen, wo(r)- / da(r)-)
import type { ChapterDef } from '../../types';
import { compare, err, ex, gap, match, meaning, order, other, phrase, pick, read, tf, translate, typeIn } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const verbPraep = lesson({
  id: 'b1-verb-praep',
  title: 'Edatlı fiiller',
  goal: 'Edatla kullanılan fiilleri öğreneceksin: `warten auf`, `denken an`, `sich freuen auf / über`.',
  intro: [
    'Türkçede “otobüs**ü** beklemek”, “sen**i** düşünmek”, “hediye**ye** sevinmek” deriz. Almancada bu fiiller bir **edat** ile kullanılır: `auf den Bus warten`, `an dich denken`.',
    'Bu edatları fiille birlikte öğrenmek gerekir – tıpkı tek bir kelime gibi.',
  ],
  words: [
    phrase('warten-auf', 'warten auf', '… -i beklemek', { ok: 'vartın auf' }),
    phrase('denken-an', 'denken an', '… -i düşünmek', { ok: 'denkın an' }),
    phrase('sich-freuen-auf', 'sich freuen auf', '… -i dört gözle beklemek', { ok: 'zih froyın auf' }),
    phrase('sich-freuen-ueber', 'sich freuen über', '… -e sevinmek (olmuş bir şey)', { ok: 'zih froyın üübır' }),
    phrase('sich-kuemmern-um', 'sich kümmern um', '… -e bakmak, … ile ilgilenmek', { ok: 'zih kümırn um', forms: ['kümmere', 'kümmerst', 'kümmert'] }),
    phrase('sprechen-ueber', 'sprechen über', '… hakkında konuşmak', { ok: 'şprehın üübır' }),
  ],
  known: ['gefreut'],
  reuse: ['warten', 'denken', 'sich-freuen', 'sich-interessieren', 'angst-haben'],
  skills: [{ id: 'verben-praep', title: 'Edatlı fiiller: warten auf, denken an …', type: 'grammar' }],
  explain: [
    {
      title: 'Fiil + edat = bir kalıp',
      text: ['Bazı fiiller hep aynı edatla kullanılır. Edat çoğu zaman Türkçedeki ekin yerini tutar:'],
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['auf den Bus warten', 'otobüsü beklemek'],
          ['an dich denken', 'seni düşünmek'],
          ['vor dem Hund Angst haben', 'köpekten korkmak'],
          ['über das Wetter sprechen', 'hava hakkında konuşmak'],
        ],
        deCols: [0],
      },
      tip: 'Bu edatları tahmin edemezsin – fiille birlikte ezberle: **warten auf**, **denken an** …',
    },
    {
      title: 'Hangi hâl?',
      text: ['Edattan sonraki isim çoğu zaman **Akkusativ** olur (`auf den Bus`, `an den Urlaub`). `vor` ve `mit` ile **Dativ** gelir (`vor dem Hund`, `mit dem Arzt`).'],
      examples: [
        { de: 'Ich warte auf den Bus.', tr: 'Otobüsü bekliyorum.' },
        { de: 'Ich denke oft an meine Mutter.', tr: 'Sık sık annemi düşünüyorum.' },
        { de: 'Sie hat Angst vor dem Zahnarzt.', tr: 'Dişçiden korkuyor.' },
      ],
    },
    {
      title: '`sich freuen auf` mı, `über` mü?',
      text: ['`sich freuen auf` = **gelecekteki** bir şeyi dört gözle beklemek. `sich freuen über` = **olmuş** bir şeye sevinmek.'],
      pairs: [
        { tr: 'Tatili dört gözle bekliyorum.', de: 'Ich freue mich {auf} den Urlaub.' },
        { tr: 'Hediyeye sevindim.', de: 'Ich freue mich {über} das Geschenk.' },
      ],
      tip: 'Gelecek → `auf` · Olmuş → `über`.',
    },
    {
      title: 'Aile ve ilgi',
      examples: [
        { de: 'Ich kümmere mich um meine Enkel.', tr: 'Torunlarıma bakıyorum.' },
        { de: 'Mein Mann interessiert sich für Fußball.', tr: 'Kocam futbola ilgi duyuyor.' },
        { de: 'Wir sprechen oft über die Türkei.', tr: 'Sık sık Türkiye hakkında konuşuyoruz.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich warte ___ den Bus.', ['auf', 'an', 'für'], 0, 'Otobüsü bekliyorum.'),
    gap('Ich denke oft ___ meine Mutter.', ['an', 'auf', 'über'], 0, 'Sık sık annemi düşünüyorum.'),
    gap('Ich freue mich ___ den Urlaub.', ['auf', 'über', 'an'], 0, 'Tatili dört gözle bekliyorum.'),
    gap('Ich freue mich ___ das Geschenk.', ['über', 'vor', 'an'], 0, 'Hediyeye sevindim.'),
    gap('Sie hat Angst ___ dem Hund.', ['vor', 'auf', 'an'], 0, 'Köpekten korkuyor.'),
    gap('Ich kümmere mich ___ meine Enkel.', ['um', 'für', 'auf'], 0, 'Torunlarıma bakıyorum.'),
    meaning('Mein Mann interessiert sich für Fußball.', ['Kocam futbola ilgi duyuyor.', 'Kocam futbol oynuyor.', 'Kocam futboldan hoşlanmıyor.'], 0),
    meaning('Wir sprechen über die Arbeit.', ['İş hakkında konuşuyoruz.', 'İşte konuşuyoruz.', 'İşle ilgili hiç konuşmuyoruz.'], 0),
    pick('Yarınki doğum gününü dört gözle bekliyorsun. Hangisi?', ['Ich freue mich auf den Geburtstag.', 'Ich freue mich über den Geburtstag.'], 0, { why: 'Gelecekteki bir şey → `auf`.' }),
    match('Eşleştir: fiil – edat', [
      ['warten', { de: 'auf' }],
      ['denken', { de: 'an' }],
      ['Angst haben', { de: 'vor' }],
      ['sich kümmern', { de: 'um' }],
    ]),
    compare(['Ich warte auf meinen Sohn.', 'Ich warte meinen Sohn.'], 0, { why: '`warten` her zaman `auf` ile kullanılır: `auf meinen Sohn`.' }),
    translate('Seni düşünüyorum.', ['Ich denke an dich.', 'Ich denke dich.', 'Ich denke auf dich.'], 0),
    order('Ich freue mich auf das Wochenende.', 'Hafta sonunu dört gözle bekliyorum.'),
    err('Wir warten an den Bus.', 2, 'auf', 'Otobüsü bekliyoruz.', '`warten auf` + Akkusativ.'),
    read({ title: 'Bir mektup', text: ['Liebe Elif,', 'ich denke oft an dich!', 'Hier ist alles gut. Ich kümmere mich jeden Tag um meine Enkel.', 'Mein Mann interessiert sich jetzt für den Garten.', 'Wir freuen uns schon sehr auf den Sommer in der Türkei!', 'Und ich freue mich über deinen Brief.', 'Liebe Grüße, Hatice'] }, [
      { q: 'Hatice her gün ne yapıyor?', opts: ['Torunlarına bakıyor', 'Bahçede çalışıyor', 'Mektup yazıyor'], a: 0 },
      { q: 'Hatice’nin kocası neye ilgi duyuyor?', opts: ['Bahçeye', 'Futbola', 'Yemek yapmaya'], a: 0 },
      { q: 'Neyi dört gözle bekliyorlar?', opts: ['Türkiye’deki yazı', 'Elif’in mektubunu', 'Bir doğum gününü'], a: 0 },
    ]),
    typeIn('Boşluğa doğru edatı yaz.', ['auf'], { de: 'Wir warten ___ den Arzt.', tr: 'Doktoru bekliyoruz.' }),
  ),
  review: ex(
    tf('Ich denke an dich.', true, { tr: 'Seni düşünüyorum.' }),
    gap('Er hat Angst ___ dem Zahnarzt.', ['vor', 'an', 'über'], 0, 'Dişçiden korkuyor.'),
  ),
  test: ex(
    gap('Ich warte schon eine Stunde ___ dich!', ['auf', 'an', 'um'], 0, 'Bir saattir seni bekliyorum!'),
    gap('Wir sprechen ___ das Problem.', ['über', 'auf', 'vor'], 0, 'Sorun hakkında konuşuyoruz.'),
    meaning('Ich kümmere mich um meine Mutter.', ['Anneme bakıyorum.', 'Annem bana bakıyor.', 'Annemi düşünüyorum.'], 0),
    translate('Hediyeye çok sevindim.', ['Ich habe mich sehr über das Geschenk gefreut.', 'Ich habe mich sehr auf das Geschenk gefreut.', 'Ich habe sehr das Geschenk gefreut.'], 0),
    pick('`sich interessieren` hangi edatla kullanılır?', ['für', 'an', 'auf'], 0),
    typeIn('Boşluğa doğru edatı yaz.', ['an'], { de: 'Ich denke oft ___ meine Heimat.', tr: 'Sık sık memleketimi düşünüyorum.' }),
  ),
  summary: [
    'Fiil + edat bir kalıptır: `warten auf`, `denken an`, `Angst haben vor`, `sich kümmern um`, `sprechen über`, `sich interessieren für`',
    '`sich freuen auf` = dört gözle beklemek (gelecek) · `sich freuen über` = sevinmek (olmuş)',
    'Edattan sonra çoğu zaman Akkusativ: `auf den Bus` · `vor` ile Dativ: `vor dem Hund`',
  ],
});

// ---------------------------------------------------------------------------
const woDa = lesson({
  id: 'b1-wo-da',
  title: 'worauf? – darauf',
  goal: 'Edatlı fiillerle soru sormayı ve kısa cevap vermeyi öğreneceksin: `Worauf wartest du?` – `Ich warte darauf.`',
  intro: [
    '“Neyi bekliyorsun?” “Ne hakkında konuşuyorsunuz?” – Edatlı fiillerle soru da edatla sorulur.',
    'Bu derste **wo(r) + edat** (soru) ve **da(r) + edat** (onu, ona …) kelimelerini öğreneceksin. Mektuplarda çok sık görürsün: `darüber`, `dafür`.',
  ],
  words: [
    other('worauf', 'worauf', 'neyi? neye? (auf ile)', { ok: 'vooraauf' }),
    other('darauf', 'darauf', 'onu, ona (auf ile)', { ok: 'daarauf' }),
    other('woran', 'woran', 'neyi? (an ile)', { ok: 'vooran' }),
    other('daran', 'daran', 'onu (an ile)', { ok: 'daaran' }),
    other('worueber', 'worüber', 'ne hakkında?', { ok: 'voorüübır' }),
    other('darueber', 'darüber', 'onun hakkında', { ok: 'daarüübır' }),
    other('dafuer', 'dafür', 'bunun için', { ok: 'daafüür' }),
  ],
  known: ['wofür', 'womit', 'wen', 'sprecht'],
  reuse: ['warten-auf', 'denken-an', 'sprechen-ueber'],
  skills: [{ id: 'wo-da-praep', title: 'worauf? – darauf: soru ve cevap', type: 'grammar' }],
  explain: [
    {
      title: 'Soru: wo + edat',
      text: ['Şeyler için soru: **wo** + edat. Edat sesli harfle başlıyorsa araya **r** girer: wo**r**auf, wo**r**an, wo**r**über.'],
      table: {
        head: ['edat', 'soru', 'Türkçe'],
        rows: [
          ['auf', 'worauf?', 'neyi? / neye?'],
          ['an', 'woran?', 'neyi?'],
          ['über', 'worüber?', 'ne hakkında?'],
          ['für', 'wofür?', 'ne için?'],
          ['mit', 'womit?', 'ne ile?'],
        ],
        deCols: [0, 1],
      },
    },
    {
      title: 'Kişi için: edat + wen / wem',
      text: ['Bir **kişiyi** sorarken edat + `wen` / `wem` kullanılır:'],
      pairs: [
        { tr: 'Neyi bekliyorsun?', de: '{Worauf} wartest du?' },
        { tr: 'Kimi bekliyorsun?', de: '{Auf wen} wartest du?' },
      ],
      examples: [{ de: 'Mit wem sprichst du?', tr: 'Kiminle konuşuyorsun?' }],
      tip: 'Şey → `worauf?` · Kişi → `auf wen?`',
    },
    {
      title: 'Cevap: da + edat',
      text: ['Daha önce söylenen **bir şeye** işaret ederken: **da** + edat (sesli harfte yine **r**: da**r**auf, da**r**an):'],
      examples: [
        { de: 'Wartest du auf den Bus? – Ja, ich warte darauf.', tr: 'Otobüsü mü bekliyorsun? – Evet, onu bekliyorum.' },
        { de: 'Denkst du an den Termin? – Ja, ich denke daran.', tr: 'Randevuyu unutmadın mı? – Hayır, unutmadım.' },
        { de: 'Ich freue mich darauf!', tr: 'Bunu sabırsızlıkla bekliyorum!' },
      ],
      tip: 'Kişi için `da-` kullanılmaz: `Ich warte auf ihn.` = Onu (bir adamı) bekliyorum.',
    },
    {
      title: 'Mektuplarda',
      examples: [
        { de: 'Vielen Dank dafür!', tr: 'Bunun için çok teşekkürler!' },
        { de: 'Wir haben darüber gesprochen.', tr: 'Bunun hakkında konuştuk.' },
        { de: 'Bitte denken Sie daran: Die Frist ist am 30. Juni.', tr: 'Lütfen unutmayın: Son tarih 30 Haziran.' },
      ],
      tip: '`Denken Sie daran!` = Unutmayın! (Bunu aklınızda tutun!) – resmî yazılarda çok sık geçer.',
    },
  ],
  practice: ex(
    gap('___ wartest du? – Auf den Bus.', ['Worauf', 'Woran', 'Worüber'], 0, 'Neyi bekliyorsun? – Otobüsü.'),
    gap('___ sprecht ihr? – Über die Arbeit.', ['Worüber', 'Worauf', 'Wofür'], 0, 'Ne hakkında konuşuyorsunuz? – İş hakkında.'),
    gap('Denkst du an den Termin? – Ja, ich denke ___.', ['daran', 'darauf', 'darüber'], 0, 'Randevuyu unutmadın mı? – Hayır, unutmadım.'),
    gap('Freust du dich auf den Urlaub? – Ja, ich freue mich ___.', ['darauf', 'daran', 'dafür'], 0, 'Tatili dört gözle bekliyor musun? – Evet, bekliyorum.'),
    gap('___ wem sprichst du?', ['Mit', 'Womit', 'Wo'], 0, 'Kiminle konuşuyorsun?'),
    meaning('Vielen Dank dafür!', ['Bunun için çok teşekkürler!', 'Bunun hakkında konuşalım!', 'Buna gerek yok!'], 0),
    meaning('Wir haben darüber gesprochen.', ['Bunun hakkında konuştuk.', 'Bunu bekledik.', 'Bunu unuttuk.'], 0),
    meaning('Bitte denken Sie daran!', ['Lütfen unutmayın!', 'Lütfen bekleyin!', 'Lütfen konuşun!'], 0),
    pick('Bir **kişiyi** sorarken hangisi doğru?', ['Auf wen wartest du?', 'Worauf wartest du?'], 0, { why: 'Kişi → edat + `wen` / `wem`. Şey → `worauf`.' }),
    pick('`über` ile soru kelimesi hangisi?', ['worüber', 'worauf', 'woran'], 0),
    match('Eşleştir.', [
      ['worauf?', 'neyi? / neye?'],
      ['worüber?', 'ne hakkında?'],
      ['dafür', 'bunun için'],
      ['darüber', 'onun hakkında'],
    ]),
    compare(['Ich warte auf ihn.', 'Ich warte darauf ihn.'], 0, { why: 'Kişi için `da-` kullanılmaz: `auf ihn`.' }),
    translate('Ne hakkında konuşuyorsunuz?', ['Worüber sprecht ihr?', 'Was sprecht ihr über?', 'Darüber sprecht ihr?'], 0),
    order('Ich freue mich sehr darauf.', 'Bunu sabırsızlıkla bekliyorum.'),
    err('Woran wartest du?', 0, 'Worauf', 'Neyi bekliyorsun?', '`warten auf` → `worauf?`'),
    read({ title: 'Telefonda', dialog: [
      { who: 'Ali', de: 'Hallo Ayşe! Worauf wartest du?' },
      { who: 'Ayşe', de: 'Auf den Brief vom Bürgeramt.' },
      { who: 'Ali', de: 'Hast du schon mit Frau Weber darüber gesprochen?' },
      { who: 'Ayşe', de: 'Ja, sie kümmert sich darum.' },
      { who: 'Ali', de: 'Gut! Und denkst du an Samstag? Wir besuchen Oma.' },
      { who: 'Ayşe', de: 'Ja, ich denke daran. Ich freue mich schon darauf!' },
    ] }, [
      { q: 'Ayşe neyi bekliyor?', opts: ['Bürgeramt’tan gelecek mektubu', 'Otobüsü', 'Ali’yi'], a: 0 },
      { q: 'Bu işle kim ilgileniyor?', opts: ['Bayan Weber', 'Ali', 'Kimse'], a: 0 },
      { q: 'Cumartesi ne yapacaklar?', opts: ['Büyükanneyi ziyaret edecekler', 'Bürgeramt’a gidecekler', 'Evde kalacaklar'], a: 0 },
    ]),
    typeIn('Boşluğa darauf veya daran yaz.', ['daran'], { de: 'Denkst du an die Miete? – Ja, ich denke ___.', tr: 'Kirayı unutmadın mı? – Hayır, unutmadım.' }),
  ),
  review: ex(
    tf('Worauf wartest du?', true, { tr: 'Neyi bekliyorsun?' }),
    gap('Vielen Dank ___!', ['dafür', 'darauf', 'daran'], 0, 'Bunun için çok teşekkürler!'),
  ),
  test: ex(
    gap('___ denkst du? – An den Urlaub.', ['Woran', 'Worauf', 'Wofür'], 0, 'Neyi düşünüyorsun? – Tatili.'),
    gap('Interessierst du dich für Fußball? – Nein, ich interessiere mich nicht ___.', ['dafür', 'darauf', 'daran'], 0, 'Futbola ilgi duyuyor musun? – Hayır, duymuyorum.'),
    meaning('Wir freuen uns darauf.', ['Bunu dört gözle bekliyoruz.', 'Buna sevindik.', 'Bunun hakkında konuşuyoruz.'], 0),
    pick('Kiminle konuştuğunu soruyorsun. Hangisi?', ['Mit wem sprichst du?', 'Womit sprichst du?'], 0, { why: 'Kişi → `mit wem`.' }),
    translate('Bunun hakkında konuştuk.', ['Wir haben darüber gesprochen.', 'Wir haben worüber gesprochen.', 'Wir haben über gesprochen.'], 0),
    typeIn('Soru kelimesini yaz (auf ile).', ['worauf'], { de: '___ wartest du?', tr: 'Neyi bekliyorsun?' }),
  ),
  summary: [
    'Soru (şey): `worauf?`, `woran?`, `worüber?`, `wofür?`, `womit?` · Soru (kişi): `auf wen?`, `mit wem?`',
    'Cevap (şey): `darauf`, `daran`, `darüber`, `dafür` · Kişi için: `auf ihn`, `mit ihr`',
    'Mektuplarda: `Vielen Dank dafür!` · `Bitte denken Sie daran!` = Lütfen unutmayın!',
  ],
});

export const B1_CH7: ChapterDef = {
  id: 'b1-7',
  title: 'Fiil ve edat',
  description: 'warten auf, denken an, sich freuen über … – edatla kullanılan fiiller ve worauf? / darauf.',
  topics: [{ id: 'b1-7-1', title: 'Edatlı fiiller', lessons: [verbPraep, woDa] }],
};
