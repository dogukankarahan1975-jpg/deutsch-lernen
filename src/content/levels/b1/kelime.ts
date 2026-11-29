// B1 – Wortschatz-Lektionen („Kelime hazinesi“), je Kapitel am Ende angehängt.
// Ziel: der B1-Wortschatz der Goethe/telc-Wortlisten (zusammen mit B1+ rund 2 400 Wörter bis Ende B1).
import type { Lesson } from '../../types';
import { A, D, N, O, V, vocab } from '../../vocab';

// ================================================================ Kapitel 1: Geçmiş ve gelecek
const zaman = vocab({
  id: 'b1-k-zaman',
  title: 'Zaman ve değişim',
  about: 'geçmiş, bugün, on yıl, yüzyıl, şimdiye kadar, yakında, yıllarca',
  words: [
    N('die', 'Vergangenheit', '-', 'geçmiş', 'fergangınhayt', ['Das ist {Vergangenheit}.', 'Bu geçmişte kaldı.']),
    N('die', 'Gegenwart', '-', 'şimdiki zaman, bugün', 'geegınvart', ['Ich lebe in der {Gegenwart}.', 'Bugünü yaşıyorum.']),
    N('das', 'Jahrzehnt', 'Jahrzehnte', 'on yıl', 'yaartseent', ['Seit einem {Jahrzehnt} wohne ich in Köln.', 'On yıldır Köln’de oturuyorum.']),
    N('das', 'Jahrhundert', 'Jahrhunderte', 'yüzyıl', 'yaarhundırt', ['Die Kirche ist aus dem 15. {Jahrhundert}.', 'Kilise 15. yüzyıldan kalma.']),
    D('heutzutage', 'günümüzde', 'hoyttsutaage', ['Fast jeder hat {heutzutage} ein Handy.', 'Günümüzde neredeyse herkesin cep telefonu var.']),
    D('bisher', 'şimdiye kadar', 'bisheer', ['Das war {bisher} kein Problem.', 'Bu şimdiye kadar sorun olmadı.']),
    D('mittlerweile', 'artık, bu arada', 'mitlırvayle', ['Mein Sohn ist {mittlerweile} 30 Jahre alt.', 'Oğlum artık 30 yaşında.']),
    D('demnächst', 'yakında', 'deemneekst', ['Das Geschäft öffnet {demnächst}.', 'Dükkân yakında açılıyor.']),
    D('kürzlich', 'kısa süre önce', 'kürtslih', ['Ich war {kürzlich} in Ankara.', 'Kısa süre önce Ankara’daydım.']),
    D('vorhin', 'biraz önce', 'foorhin', ['Ali hat {vorhin} angerufen.', 'Ali biraz önce aradı.']),
    D('jahrelang', 'yıllarca', 'yaarelang', ['Ich habe {jahrelang} in einer Fabrik gearbeitet.', 'Yıllarca bir fabrikada çalıştım.']),
    D('stundenlang', 'saatlerce', 'ştundınlang', ['Die Kinder spielen {stundenlang}.', 'Çocuklar saatlerce oynuyor.']),
  ],
});

const plan = vocab({
  id: 'b1-k-plan',
  title: 'Planlar ve hayaller',
  about: 'plan, hayal, umut, beklenti, değişiklik, gelişme',
  words: [
    N('der', 'Plan', 'Pläne', 'plan', 'plaan', ['Was ist dein {Plan} für morgen?', 'Yarın için planın ne?']),
    V('planen', 'plant', 'hat geplant', 'planlamak', 'plaanın', ['Wir {planen} eine Reise in die Türkei.', 'Türkiye’ye bir yolculuk planlıyoruz.']),
    V('träumen', 'träumt', 'hat geträumt', 'hayal etmek; rüya görmek', 'troymın', ['Ich {träume} von einem Haus am Meer.', 'Deniz kenarında bir ev hayal ediyorum.']),
    N('die', 'Hoffnung', 'Hoffnungen', 'umut', 'hofnung', ['Es gibt noch {Hoffnung}.', 'Hâlâ umut var.']),
    N('die', 'Erwartung', 'Erwartungen', 'beklenti', 'ervartung', ['Meine {Erwartungen} sind hoch.', 'Beklentilerim yüksek.']),
    V('verändern', 'verändert', 'hat verändert', 'değiştirmek', 'ferendırn', ['Das Handy hat unser Leben {verändert}.', 'Cep telefonu hayatımızı değiştirdi.']),
    N('die', 'Veränderung', 'Veränderungen', 'değişiklik', 'ferendırung', ['Im Leben gibt es viele {Veränderungen}.', 'Hayatta birçok değişiklik olur.']),
    V('entwickeln', 'entwickelt', 'hat entwickelt', 'geliştirmek; gelişmek', 'entvikıln', ['Das Kind {entwickelt} sich gut.', 'Çocuk iyi gelişiyor.']),
    N('die', 'Entwicklung', 'Entwicklungen', 'gelişme', 'entvikılung', ['Das ist eine gute {Entwicklung}.', 'Bu iyi bir gelişme.']),
    V('aufgeben', 'gibt auf', 'hat aufgegeben', 'vazgeçmek, bırakmak', 'aufgeebın', ['Ich gebe nicht {auf}!', 'Vazgeçmiyorum!']),
    V('beenden', 'beendet', 'hat beendet', 'bitirmek', 'beendın', ['Ich habe meine Ausbildung {beendet}.', 'Meslek eğitimimi bitirdim.']),
    N('der', 'Ruhestand', '-', 'emeklilik', 'ruueştant', ['Mein Mann ist seit zwei Jahren im {Ruhestand}.', 'Kocam iki yıldır emekli.']),
  ],
});

const hayvan = vocab({
  id: 'b1-k-hayvan',
  title: 'Evcil ve vahşi hayvanlar',
  about: 'evcil hayvan, veteriner, beslemek, kafes, ördek, ayı, aslan',
  cat: 'hayvan',
  words: [
    N('das', 'Haustier', 'Haustiere', 'evcil hayvan', 'haustiir', ['Haben Sie ein {Haustier}?', 'Evcil hayvanınız var mı?']),
    N('der', 'Tierarzt', 'Tierärzte', 'veteriner', 'tiirartst', ['Die Katze ist krank. Wir gehen zum {Tierarzt}.', 'Kedi hasta. Veterinere gidiyoruz.'], { cat: 'meslek' }),
    V('füttern', 'füttert', 'hat gefüttert', 'beslemek, yem vermek', 'fütırn', ['Ich {füttere} die Katze.', 'Kediyi besliyorum.']),
    N('das', 'Futter', '-', 'yem, mama (hayvan)', 'futır', ['Das {Futter} für den Hund ist teuer.', 'Köpek maması pahalı.']),
    N('das', 'Kaninchen', 'Kaninchen', 'tavşan (evcil)', 'kaniinhın', ['Meine Enkelin hat ein {Kaninchen}.', 'Torunumun bir tavşanı var.'], { em: '🐇' }),
    N('der', 'Hamster', 'Hamster', 'hamster', 'hamstır', ['Der {Hamster} schläft am Tag.', 'Hamster gündüz uyur.'], { em: '🐹' }),
    N('der', 'Käfig', 'Käfige', 'kafes', 'keefih', ['Der Vogel sitzt im {Käfig}.', 'Kuş kafeste oturuyor.']),
    N('die', 'Ente', 'Enten', 'ördek', 'ente', ['Im Park gibt es viele {Enten}.', 'Parkta birçok ördek var.'], { em: '🦆' }),
    N('die', 'Mücke', 'Mücken', 'sivrisinek', 'müke', ['Im Sommer gibt es viele {Mücken}.', 'Yazın çok sivrisinek olur.'], { em: '🦟' }),
    N('die', 'Spinne', 'Spinnen', 'örümcek', 'şpine', ['Ich habe Angst vor {Spinnen}.', 'Örümceklerden korkarım.'], { em: '🕷️' }),
    N('der', 'Bär', 'Bären', 'ayı', 'beer', ['Der {Bär} lebt im Wald.', 'Ayı ormanda yaşar.'], { em: '🐻' }),
    N('der', 'Löwe', 'Löwen', 'aslan', 'lööve', ['Der {Löwe} ist sehr stark.', 'Aslan çok güçlü.'], { em: '🦁' }),
  ],
});

// ================================================================ Kapitel 2: Yan cümleler
const sebep = vocab({
  id: 'b1-k-sebep',
  title: 'Sebep, sonuç, amaç',
  about: 'sebep, sonuç, amaç, niyet, istisna, zıt, -dığı sürece, … olur olmaz',
  words: [
    N('die', 'Ursache', 'Ursachen', 'neden, sebep', 'uurzahe', ['Was ist die {Ursache} für den Unfall?', 'Kazanın sebebi ne?']),
    N('die', 'Folge', 'Folgen', 'sonuç (bir şeyin sonucu)', 'folge', ['Das hat {Folgen} für die Gesundheit.', 'Bunun sağlık için sonuçları var.']),
    N('der', 'Zweck', 'Zwecke', 'amaç', 'tsvek', ['Was ist der {Zweck}?', 'Amaç ne?']),
    N('die', 'Absicht', 'Absichten', 'niyet', 'apziht', ['Das war keine {Absicht}!', 'Bilerek yapmadım!']),
    N('die', 'Ausnahme', 'Ausnahmen', 'istisna', 'ausnaame', ['Heute machen wir eine {Ausnahme}.', 'Bugün bir istisna yapıyoruz.']),
    N('das', 'Gegenteil', 'Gegenteile', 'zıt, karşıt', 'geegıntayl', ['Das {Gegenteil} von „groß“ ist „klein“.', '“Büyük”ün zıttı “küçük”.']),
    N('der', 'Zusammenhang', 'Zusammenhänge', 'bağlantı, ilişki', 'tsuzamınhang', ['Ich verstehe den {Zusammenhang} nicht.', 'Bağlantıyı anlamıyorum.']),
    D('folglich', 'dolayısıyla', 'folklih', ['Er war krank, {folglich} konnte er nicht kommen.', 'Hastaydı, dolayısıyla gelemedi.']),
    D('stattdessen', 'onun yerine', 'ştatdesın', ['Ich trinke keinen Kaffee, ich trinke {stattdessen} Tee.', 'Kahve içmiyorum, onun yerine çay içiyorum.']),
    D('dagegen', 'buna karşılık', 'daageegın', ['Ich mag Kaffee, mein Mann {dagegen} trinkt nur Tee.', 'Ben kahveyi severim, kocam ise sadece çay içer.']),
    O('solange', '… olduğu sürece', 'zolange', ['Wir bleiben zu Hause, {solange} es regnet.', 'Yağmur yağdığı sürece evde kalıyoruz.']),
    O('sobald', '… olur olmaz', 'zobalt', ['Ich rufe dich an, {sobald} ich zu Hause bin.', 'Eve varır varmaz seni ararım.']),
  ],
});

const baglac = vocab({
  id: 'b1-k-baglac',
  title: 'Vurgu kelimeleri',
  about: 'ancak, zaten, en azından, hiç, gerçekten gibi cümleye vurgu katan kelimeler',
  words: [
    D('jedoch', 'ancak, fakat', 'yeedoh', ['Das Hotel ist schön, {jedoch} sehr teuer.', 'Otel güzel, ancak çok pahalı.']),
    D('ebenfalls', 'size de, aynı şekilde', 'eebınfals', ['Danke, {ebenfalls}!', 'Teşekkürler, size de!']),
    D('ebenso', 'aynı derecede', 'eebınzoo', ['Meine Tochter ist {ebenso} groß wie ich.', 'Kızım benim kadar uzun.']),
    D('sowieso', 'zaten', 'zoviizoo', ['Ich gehe {sowieso} zum Supermarkt.', 'Zaten süpermarkete gidiyorum.']),
    D('jedenfalls', 'her hâlükârda', 'yeedınfals', ['Ich komme {jedenfalls} am Montag.', 'Her hâlükârda pazartesi geliyorum.']),
    D('immerhin', 'en azından', 'imırhin', ['Das Wetter ist schlecht, aber {immerhin} regnet es nicht.', 'Hava kötü ama en azından yağmur yağmıyor.']),
    D('überhaupt', 'hiç (vurgu)', 'üübırhaupt', ['Ich habe {überhaupt} keine Zeit.', 'Hiç vaktim yok.']),
    D('tatsächlich', 'gerçekten', 'taatzehlih', ['Hat er das {tatsächlich} gesagt?', 'Bunu gerçekten söyledi mi?']),
  ],
});

// ================================================================ Kapitel 3: Kibar rica ve dilekler
const rica = vocab({
  id: 'b1-k-rica',
  title: 'Rica, öneri ve izin',
  about: 'dilek, rica, öneri, izin, yasak, kabul etmek, reddetmek',
  words: [
    N('der', 'Wunsch', 'Wünsche', 'dilek, istek', 'vunş', ['Haben Sie noch einen {Wunsch}?', 'Başka bir isteğiniz var mı?']),
    N('die', 'Bitte', 'Bitten', 'rica', 'bite', ['Ich habe eine {Bitte} an Sie.', 'Sizden bir ricam var.'], { id: 'bitte-n' }),
    N('der', 'Vorschlag', 'Vorschläge', 'öneri', 'foorşlaak', ['Haben Sie einen {Vorschlag}?', 'Bir öneriniz var mı?']),
    N('die', 'Erlaubnis', 'Erlaubnisse', 'izin', 'erlaupnis', ['Ich brauche die {Erlaubnis} vom Chef.', 'Şefin iznine ihtiyacım var.']),
    N('das', 'Verbot', 'Verbote', 'yasak', 'ferboot', ['Hier gibt es ein {Verbot} für Hunde.', 'Burada köpeklere yasak var.']),
    N('die', 'Empfehlung', 'Empfehlungen', 'tavsiye', 'empfeelung', ['Danke für die {Empfehlung}!', 'Tavsiye için teşekkürler!']),
    V('annehmen', 'nimmt an', 'hat angenommen', 'kabul etmek', 'anneemın', ['Ich nehme die Einladung gern {an}.', 'Daveti memnuniyetle kabul ediyorum.']),
    V('ablehnen', 'lehnt ab', 'hat abgelehnt', 'reddetmek', 'apleenın', ['Leider muss ich das Angebot {ablehnen}.', 'Maalesef teklifi reddetmek zorundayım.']),
    V('vereinbaren', 'vereinbart', 'hat vereinbart', 'kararlaştırmak (randevu vb.)', 'feraynbaarın', ['Ich möchte einen Termin {vereinbaren}.', 'Bir randevu almak istiyorum.']),
    N('die', 'Vereinbarung', 'Vereinbarungen', 'anlaşma', 'feraynbaarung', ['Wir haben eine {Vereinbarung}.', 'Bir anlaşmamız var.']),
    V('sich bedanken', 'bedankt sich', 'hat sich bedankt', 'teşekkür etmek', 'zih bedankın', ['Ich möchte mich für Ihre Hilfe {bedanken}.', 'Yardımınız için teşekkür etmek istiyorum.']),
    A('unhöflich', 'kaba', 'unhööflih', ['Das war sehr {unhöflich}.', 'Bu çok kabaydı.']),
  ],
});

const duygu = vocab({
  id: 'b1-k-duygu',
  title: 'Duygular (B1)',
  about: 'sıla hasreti, özlem, hayal kırıklığı, sürpriz, sabır, utanmak',
  words: [
    N('das', 'Heimweh', '-', 'sıla hasreti', 'haymvee', ['Manchmal habe ich {Heimweh}.', 'Bazen sıla hasreti çekiyorum.']),
    N('die', 'Sehnsucht', 'Sehnsüchte', 'özlem', 'zeenzuht', ['Ich habe {Sehnsucht} nach meiner Familie.', 'Ailemi özlüyorum.']),
    N('die', 'Enttäuschung', 'Enttäuschungen', 'hayal kırıklığı', 'enttoyşung', ['Das war eine große {Enttäuschung}.', 'Bu büyük bir hayal kırıklığıydı.']),
    N('die', 'Überraschung', 'Überraschungen', 'sürpriz', 'üübıraşung', ['Was für eine {Überraschung}!', 'Ne sürpriz!']),
    N('die', 'Zufriedenheit', '-', 'memnuniyet', 'tsufriidınhayt', ['Die {Zufriedenheit} der Kunden ist wichtig.', 'Müşteri memnuniyeti önemli.']),
    N('das', 'Mitleid', '-', 'acıma, merhamet', 'mitlayt', ['Ich habe {Mitleid} mit dem Hund.', 'Köpeğe acıyorum.']),
    N('der', 'Neid', '-', 'kıskançlık, haset', 'nayt', ['{Neid} ist kein gutes Gefühl.', 'Haset iyi bir duygu değil.']),
    N('der', 'Stolz', '-', 'gurur', 'ştolts', ['Meine Kinder sind mein {Stolz}.', 'Çocuklarım benim gururum.'], { id: 'stolz-n' }),
    N('die', 'Wut', '-', 'öfke', 'vuut', ['Vor {Wut} kann er nicht sprechen.', 'Öfkeden konuşamıyor.']),
    N('die', 'Geduld', '-', 'sabır', 'gedult', ['Mit Kindern braucht man viel {Geduld}.', 'Çocuklarla çok sabır gerekir.']),
    V('sich schämen', 'schämt sich', 'hat sich geschämt', 'utanmak', 'zih şeemın', ['Ich {schäme} mich für meinen Fehler.', 'Hatamdan utanıyorum.']),
    V('beneiden', 'beneidet', 'hat beneidet', 'imrenmek, kıskanmak', 'benaydın', ['Ich {beneide} dich um deinen Garten.', 'Bahçene imreniyorum.']),
  ],
});

// ================================================================ Kapitel 4: İlgi cümleleri (Menschen beschreiben)
const karakter1 = vocab({
  id: 'b1-k-karakter1',
  title: 'Karakter (1)',
  about: 'dürüst, sabırlı, meraklı, yardımsever, düzenli, cana yakın',
  words: [
    N('die', 'Person', 'Personen', 'kişi', 'perzoon', ['Der Tisch ist für vier {Personen}.', 'Masa dört kişilik.'], { cat: 'kisi' }),
    N('der', 'Charakter', 'Charaktere', 'karakter', 'karaktır', ['Er hat einen guten {Charakter}.', 'İyi bir karakteri var.']),
    N('die', 'Eigenschaft', 'Eigenschaften', 'özellik', 'aygınşaft', ['Das ist eine gute {Eigenschaft}.', 'Bu iyi bir özellik.']),
    A('ehrlich', 'dürüst', 'eerlih', ['Mein Sohn ist immer {ehrlich}.', 'Oğlum her zaman dürüsttür.']),
    A('geduldig', 'sabırlı', 'geduldih', ['Die Lehrerin ist sehr {geduldig}.', 'Öğretmen çok sabırlı.']),
    A('ungeduldig', 'sabırsız', 'ungeduldih', ['Mein Mann ist oft {ungeduldig}.', 'Kocam sık sık sabırsızdır.']),
    A('neugierig', 'meraklı', 'noygiirih', ['Kinder sind sehr {neugierig}.', 'Çocuklar çok meraklıdır.']),
    A('hilfsbereit', 'yardımsever', 'hilfsberayt', ['Unsere Nachbarin ist sehr {hilfsbereit}.', 'Komşumuz çok yardımsever.']),
    A('ordentlich', 'düzenli', 'ordıntlih', ['Ihr Zimmer ist immer {ordentlich}.', 'Odası her zaman düzenli.']),
    A('unordentlich', 'dağınık', 'unordıntlih', ['Das Kinderzimmer ist sehr {unordentlich}.', 'Çocuk odası çok dağınık.']),
    A('sympathisch', 'cana yakın, sempatik', 'zümpaatiş', ['Der neue Kollege ist {sympathisch}.', 'Yeni iş arkadaşı cana yakın.']),
    A('unsympathisch', 'antipatik', 'unzümpaatiş', ['Ich finde ihn {unsympathisch}.', 'Onu antipatik buluyorum.']),
  ],
});

const karakter2 = vocab({
  id: 'b1-k-karakter2',
  title: 'Karakter (2)',
  about: 'utangaç, cömert, cimri, akıllı, yaratıcı, sert, neşeli',
  words: [
    A('selbstbewusst', 'kendine güvenen', 'zelpstbevust', ['Meine Tochter ist sehr {selbstbewusst}.', 'Kızım kendine çok güvenir.']),
    A('schüchtern', 'utangaç', 'şühtırn', ['Das Kind ist {schüchtern}.', 'Çocuk utangaç.']),
    A('großzügig', 'cömert', 'groostsüügih', ['Mein Onkel ist sehr {großzügig}.', 'Amcam çok cömert.']),
    A('geizig', 'cimri', 'gaytsih', ['Er ist {geizig}. Er bezahlt nie.', 'O cimri. Hiç ödemez.']),
    A('klug', 'akıllı', 'kluuk', ['Meine Enkelin ist sehr {klug}.', 'Torunum çok akıllı.'], { syn: 'klug' }),
    A('dumm', 'aptal, aptalca', 'dum', ['Das war eine {dumme} Frage.', 'Bu aptalca bir soruydu.']),
    A('intelligent', 'zeki', 'inteligent', ['Der Hund ist sehr {intelligent}.', 'Köpek çok zeki.'], { syn: 'klug' }),
    A('kreativ', 'yaratıcı', 'kreatiif', ['Meine Tochter malt gern. Sie ist sehr {kreativ}.', 'Kızım resim yapmayı sever. Çok yaratıcıdır.']),
    A('ernst', 'ciddi', 'ernst', ['Das ist ein {ernstes} Problem.', 'Bu ciddi bir sorun.']),
    A('streng', 'sert, katı', 'ştreng', ['Der Lehrer ist sehr {streng}.', 'Öğretmen çok sert.']),
    A('fröhlich', 'neşeli', 'fröölih', ['Die Kinder sind {fröhlich}.', 'Çocuklar neşeli.']),
    A('frech', 'şımarık, arsız', 'freh', ['Das Kind ist {frech}.', 'Çocuk şımarık.']),
  ],
});

const gorunus = vocab({
  id: 'b1-k-gorunus',
  title: 'Dış görünüş',
  about: 'görünmek, boy pos, ince, sarışın, kıvırcık, sakal, şık, moda',
  words: [
    N('das', 'Aussehen', '-', 'görünüş', 'auszeeın', ['Das {Aussehen} ist nicht so wichtig.', 'Görünüş o kadar önemli değil.'], { id: 'aussehen-n' }),
    V('aussehen', 'sieht aus', 'hat ausgesehen', 'görünmek', 'auszeeın', ['Du siehst heute sehr gut {aus}!', 'Bugün çok iyi görünüyorsun!']),
    N('die', 'Figur', 'Figuren', 'boy pos, vücut şekli', 'figuur', ['Sie hat eine gute {Figur}.', 'Boyu posu güzel.']),
    A('schlank', 'ince (vücut)', 'şlank', ['Meine Schwester ist {schlank}.', 'Kız kardeşim ince yapılı.']),
    A('hübsch', 'güzel, hoş', 'hüpş', ['Das Kleid ist sehr {hübsch}.', 'Elbise çok hoş.']),
    A('attraktiv', 'çekici', 'atraktiif', ['Er findet sie sehr {attraktiv}.', 'Onu çok çekici buluyor.']),
    A('blond', 'sarışın', 'blont', ['Meine Enkelin hat {blonde} Haare.', 'Torunumun sarı saçları var.']),
    A('lockig', 'kıvırcık', 'lokih', ['Sie hat {lockige} Haare.', 'Kıvırcık saçları var.']),
    N('der', 'Bart', 'Bärte', 'sakal', 'baart', ['Mein Mann hat einen {Bart}.', 'Kocamın sakalı var.'], { em: '🧔' }),
    N('die', 'Glatze', 'Glatzen', 'kel kafa', 'glatse', ['Mein Opa hat eine {Glatze}.', 'Dedem kel.']),
    A('elegant', 'şık', 'elegant', ['Der Anzug ist sehr {elegant}.', 'Takım elbise çok şık.']),
    N('die', 'Mode', 'Moden', 'moda', 'moode', ['Meine Tochter interessiert sich für {Mode}.', 'Kızım modayla ilgileniyor.']),
  ],
});

const konut = vocab({
  id: 'b1-k-konut',
  title: 'Ev ve konut',
  about: 'paylaşımlı ev, mal sahibi, arsa, kira artışı, eski ve yeni bina, konum',
  words: [
    N('die', 'Wohngemeinschaft', 'Wohngemeinschaften', 'paylaşımlı ev (WG)', 'voongemaynşaft', ['Mein Sohn wohnt in einer {Wohngemeinschaft}.', 'Oğlum paylaşımlı bir evde oturuyor.']),
    N('der', 'Eigentümer', 'Eigentümer', 'mal sahibi', 'aygıntüümır', ['Der {Eigentümer} wohnt im ersten Stock.', 'Mal sahibi birinci katta oturuyor.'], { cat: 'kisi' }),
    N('die', 'Eigentumswohnung', 'Eigentumswohnungen', 'mülk daire (kendi dairesi)', 'aygıntuumsvoonung', ['Wir haben eine {Eigentumswohnung} gekauft.', 'Kendimize bir daire satın aldık.']),
    N('das', 'Grundstück', 'Grundstücke', 'arsa', 'gruntştük', ['Das {Grundstück} ist sehr groß.', 'Arsa çok büyük.']),
    N('die', 'Mieterhöhung', 'Mieterhöhungen', 'kira artışı', 'miitırhööung', ['Ab Januar gibt es eine {Mieterhöhung}.', 'Ocaktan itibaren kira artışı var.']),
    N('der', 'Altbau', 'Altbauten', 'eski bina', 'altbau', ['Wir wohnen in einem {Altbau}.', 'Eski bir binada oturuyoruz.']),
    N('der', 'Neubau', 'Neubauten', 'yeni bina', 'noybau', ['Die Wohnung ist in einem {Neubau}.', 'Daire yeni bir binada.']),
    N('das', 'Einfamilienhaus', 'Einfamilienhäuser', 'müstakil ev', 'aynfamiilyınhaus', ['Wir träumen von einem {Einfamilienhaus}.', 'Müstakil bir ev hayal ediyoruz.']),
    N('die', 'Lage', 'Lagen', 'konum', 'laage', ['Die {Lage} der Wohnung ist sehr gut.', 'Dairenin konumu çok iyi.']),
    A('zentral', 'merkezi', 'tsentraal', ['Die Wohnung liegt sehr {zentral}.', 'Daire çok merkezi bir yerde.']),
    A('möbliert', 'eşyalı', 'möbliirt', ['Ich suche ein {möbliertes} Zimmer.', 'Eşyalı bir oda arıyorum.']),
    V('besichtigen', 'besichtigt', 'hat besichtigt', 'gezmek, görmek (ev, şehir)', 'bezihtigın', ['Morgen {besichtigen} wir die Wohnung.', 'Yarın daireyi görmeye gidiyoruz.']),
  ],
});

/** Wortschatz-Lektionen je Kapitel-ID. */
export const B1_KELIME: Record<string, Lesson[]> = {
  'b1-1': [zaman, plan, hayvan],
  'b1-2': [sebep, baglac],
  'b1-3': [rica, duygu],
  'b1-4': [karakter1, karakter2, gorunus, konut],
};
