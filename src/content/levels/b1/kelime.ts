// B1 – Wortschatz-Lektionen („Kelime hazinesi“), je Kapitel am Ende angehängt.
// Ziel: der B1-Wortschatz der Goethe/telc-Wortlisten (zusammen mit B1+ rund 2 400 Wörter bis Ende B1).
import type { Lesson } from '../../types';
import { A, D, N, O, P, V, vocab } from '../../vocab';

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

// ================================================================ Kapitel 5: Sıfatlar ve karşılaştırma
const malzeme = vocab({
  id: 'b1-k-malzeme',
  title: 'Malzemeler',
  about: 'tahta, metal, plastik, kumaş, deri, yün, altın, gümüş',
  words: [
    N('das', 'Holz', 'Hölzer', 'tahta, odun', 'holts', ['Der Tisch ist aus {Holz}.', 'Masa tahtadan.'], { em: '🪵' }),
    N('das', 'Metall', 'Metalle', 'metal', 'metal', ['Die Tür ist aus {Metall}.', 'Kapı metalden.']),
    N('das', 'Plastik', '-', 'plastik', 'plastik', ['Die Flasche ist aus {Plastik}.', 'Şişe plastikten.']),
    N('der', 'Stoff', 'Stoffe', 'kumaş', 'ştof', ['Der {Stoff} ist sehr weich.', 'Kumaş çok yumuşak.']),
    N('das', 'Leder', '-', 'deri', 'leedır', ['Die Tasche ist aus {Leder}.', 'Çanta deriden.']),
    N('die', 'Wolle', '-', 'yün', 'vole', ['Der Pullover ist aus {Wolle}.', 'Kazak yünden.'], { em: '🧶' }),
    N('die', 'Baumwolle', '-', 'pamuk', 'baumvole', ['Das T-Shirt ist aus {Baumwolle}.', 'Tişört pamuktan.']),
    N('das', 'Gold', '-', 'altın', 'golt', ['Der Ring ist aus {Gold}.', 'Yüzük altından.']),
    N('das', 'Silber', '-', 'gümüş', 'zilbır', ['Die Kette ist aus {Silber}.', 'Kolye gümüşten.']),
    A('weich', 'yumuşak', 'vayh', ['Das Kissen ist sehr {weich}.', 'Yastık çok yumuşak.']),
    A('hart', 'sert', 'hart', ['Das Brot ist {hart}.', 'Ekmek sert.']),
  ],
  notes: [
    {
      title: 'Neyden yapılmış? → aus',
      text: ['Bir şeyin neyden yapıldığını söylemek için **aus** kullanılır.'],
      examples: [
        { de: 'Der Tisch ist {aus} Holz.', tr: 'Masa tahtadan.' },
        { de: 'Der Ring ist {aus} Gold.', tr: 'Yüzük altından.' },
      ],
    },
  ],
});

const sekil = vocab({
  id: 'b1-k-sekil',
  title: 'Şekil ve ölçü',
  about: 'şekil, uzunluk, genişlik, yuvarlak, köşeli, derin, alçak',
  words: [
    N('die', 'Form', 'Formen', 'şekil, biçim', 'form', ['Der Tisch hat eine runde {Form}.', 'Masanın şekli yuvarlak.']),
    N('die', 'Länge', 'Längen', 'uzunluk, boy', 'lenge', ['Welche {Länge} hat die Hose?', 'Pantolonun boyu ne kadar?']),
    N('die', 'Breite', 'Breiten', 'genişlik, en', 'brayte', ['Die {Breite} und die Länge sind gleich.', 'Eni ve boyu aynı.']),
    N('die', 'Höhe', 'Höhen', 'yükseklik', 'hööe', ['In der {Höhe} ist es kalt.', 'Yüksekte hava soğuktur.']),
    A('rund', 'yuvarlak', 'runt', ['Der Tisch ist {rund}.', 'Masa yuvarlak.']),
    A('eckig', 'köşeli', 'ekih', ['Der Teller ist {eckig}.', 'Tabak köşeli.']),
    A('flach', 'düz, yassı', 'flah', ['Das Land ist hier sehr {flach}.', 'Arazi burada çok düz.']),
    A('spitz', 'sivri', 'şpits', ['Das Messer ist sehr {spitz}.', 'Bıçak çok sivri.']),
    A('breit', 'geniş', 'brayt', ['Die Straße ist sehr {breit}.', 'Cadde çok geniş.']),
    A('schmal', 'dar, ince', 'şmaal', ['Der Weg ist sehr {schmal}.', 'Yol çok dar.']),
    A('tief', 'derin', 'tiif', ['Der See ist sehr {tief}.', 'Göl çok derin.']),
    A('niedrig', 'alçak, düşük', 'niidrih', ['Die Decke ist sehr {niedrig}.', 'Tavan çok alçak.']),
  ],
});

// ================================================================ Kapitel 6: Edilgen yapı (Herstellung und Umwelt)
const uretim = vocab({
  id: 'b1-k-uretim',
  title: 'Üretim ve teknik',
  about: 'üretmek, ürün, makine, malzeme, sanayi, fabrika, motor',
  words: [
    V('herstellen', 'stellt her', 'hat hergestellt', 'üretmek, imal etmek', 'heerştelın', ['Hier werden Autos {hergestellt}.', 'Burada arabalar üretiliyor.']),
    N('die', 'Herstellung', '-', 'imalat, üretim', 'heerştelung', ['Die {Herstellung} dauert drei Tage.', 'Üretim üç gün sürüyor.']),
    V('produzieren', 'produziert', 'hat produziert', 'üretmek', 'produtsiirın', ['Die Firma {produziert} Möbel.', 'Firma mobilya üretiyor.']),
    N('das', 'Produkt', 'Produkte', 'ürün', 'produkt', ['Das {Produkt} ist sehr gut.', 'Ürün çok iyi.']),
    N('die', 'Produktion', 'Produktionen', 'üretim', 'produktsyoon', ['Ich arbeite in der {Produktion}.', 'Üretimde çalışıyorum.']),
    N('die', 'Maschine', 'Maschinen', 'makine', 'maşiine', ['Die {Maschine} ist kaputt.', 'Makine bozuk.']),
    N('das', 'Material', 'Materialien', 'malzeme', 'materiyaal', ['Das {Material} ist sehr gut.', 'Malzeme çok iyi.']),
    N('die', 'Industrie', 'Industrien', 'sanayi', 'industrii', ['In der Stadt gibt es viel {Industrie}.', 'Şehirde çok sanayi var.']),
    N('das', 'Werk', 'Werke', 'fabrika, tesis', 'verk', ['Mein Mann arbeitet im {Werk}.', 'Kocam fabrikada çalışıyor.'], { cat: 'yer' }),
    N('die', 'Technik', 'Techniken', 'teknik, teknoloji', 'tehnik', ['Mein Sohn interessiert sich für {Technik}.', 'Oğlum teknolojiyle ilgileniyor.']),
    A('technisch', 'teknik', 'tehniş', ['Wir haben ein {technisches} Problem.', 'Teknik bir sorunumuz var.']),
    N('der', 'Motor', 'Motoren', 'motor', 'mootor', ['Der {Motor} ist laut.', 'Motor gürültülü.']),
  ],
});

const cevre = vocab({
  id: 'b1-k-cevre',
  title: 'Çevre ve geri dönüşüm',
  about: 'çevre koruma, enerji, tüketim, atık, depozito, iklim, geri dönüşüm',
  words: [
    N('der', 'Umweltschutz', '-', 'çevre koruma', 'umveltşuts', ['{Umweltschutz} ist wichtig.', 'Çevre koruma önemli.']),
    N('die', 'Energie', 'Energien', 'enerji', 'energii', ['Wir müssen {Energie} sparen.', 'Enerji tasarrufu yapmalıyız.']),
    N('der', 'Verbrauch', '-', 'tüketim', 'ferbrauh', ['Der {Verbrauch} von Wasser ist hoch.', 'Su tüketimi yüksek.']),
    N('der', 'Abfall', 'Abfälle', 'atık, çöp', 'apfal', ['Bitte werfen Sie den {Abfall} in die Mülltonne.', 'Lütfen atığı çöp bidonuna atın.']),
    N('das', 'Altglas', '-', 'atık cam', 'altglaas', ['Die Flaschen bringe ich zum {Altglas}.', 'Şişeleri cam atık kutusuna götürüyorum.']),
    N('der', 'Biomüll', '-', 'organik çöp', 'bioomül', ['Obst und Gemüse kommen in den {Biomüll}.', 'Meyve ve sebze artıkları organik çöpe gider.']),
    N('das', 'Pfand', '-', 'depozito (şişe)', 'pfant', ['Auf die Flasche gibt es 25 Cent {Pfand}.', 'Şişenin 25 sent depozitosu var.']),
    N('das', 'Klima', '-', 'iklim', 'kliima', ['Das {Klima} verändert sich.', 'İklim değişiyor.']),
    N('die', 'Umwelt', '-', 'çevre (doğa)', 'umvelt', ['Die {Umwelt} ist mir wichtig.', 'Çevre benim için önemli.']),
    V('recyceln', 'recycelt', 'hat recycelt', 'geri dönüştürmek', 'risaykıln', ['Papier kann man {recyceln}.', 'Kâğıt geri dönüştürülebilir.']),
    N('das', 'Recycling', '-', 'geri dönüşüm', 'risayklink', ['{Recycling} ist gut für die Umwelt.', 'Geri dönüşüm çevre için iyidir.']),
    V('verpacken', 'verpackt', 'hat verpackt', 'paketlemek', 'ferpakın', ['Das Geschenk ist schön {verpackt}.', 'Hediye güzel paketlenmiş.']),
  ],
});

const cihaz = vocab({
  id: 'b1-k-cihaz',
  title: 'Cihazlar ve internet',
  about: 'batarya, şarj aleti, kullanım kılavuzu, yazılım, giriş yapmak, priz',
  words: [
    N('der', 'Akku', 'Akkus', 'batarya (şarjlı)', 'aku', ['Der {Akku} ist leer.', 'Batarya bitti.']),
    N('das', 'Ladegerät', 'Ladegeräte', 'şarj aleti', 'laadegereet', ['Wo ist mein {Ladegerät}?', 'Şarj aletim nerede?']),
    V('aufladen', 'lädt auf', 'hat aufgeladen', 'şarj etmek', 'auflaadın', ['Ich lade mein Handy {auf}.', 'Telefonumu şarj ediyorum.']),
    N('die', 'Bedienungsanleitung', 'Bedienungsanleitungen', 'kullanım kılavuzu', 'bediinungsanlaytung', ['Lesen Sie die {Bedienungsanleitung}!', 'Kullanım kılavuzunu okuyun!']),
    V('installieren', 'installiert', 'hat installiert', 'kurmak (program)', 'instaliirın', ['Ich {installiere} eine neue App.', 'Yeni bir uygulama kuruyorum.']),
    N('die', 'Software', 'Softwares', 'yazılım', 'softveer', ['Die {Software} ist neu.', 'Yazılım yeni.']),
    A('digital', 'dijital', 'digitaal', ['Das Formular gibt es auch {digital}.', 'Form dijital olarak da var.']),
    N('der', 'Benutzername', 'Benutzernamen', 'kullanıcı adı', 'benutsırnaame', ['Wie ist Ihr {Benutzername}?', 'Kullanıcı adınız nedir?']),
    V('sich einloggen', 'loggt sich ein', 'hat sich eingeloggt', 'giriş yapmak (internette)', 'zih aynlogın', ['Ich logge mich {ein}.', 'Giriş yapıyorum.']),
    N('die', 'Webseite', 'Webseiten', 'internet sitesi', 'vepzayte', ['Die {Webseite} ist sehr gut.', 'İnternet sitesi çok iyi.']),
    N('die', 'Steckdose', 'Steckdosen', 'priz', 'ştekdooze', ['Wo ist hier eine {Steckdose}?', 'Burada priz nerede?'], { em: '🔌' }),
    N('das', 'Kabel', 'Kabel', 'kablo', 'kaabıl', ['Das {Kabel} ist zu kurz.', 'Kablo çok kısa.']),
  ],
});

// ================================================================ Kapitel 7: Fiil ve edat
const edatli = vocab({
  id: 'b1-k-edatli',
  title: 'Edatlı fiiller',
  about: 'alışmak, güvenmek, bağlı olmak, hazırlanmak, uğraşmak, endişelenmek',
  words: [
    V('sich gewöhnen', 'gewöhnt sich', 'hat sich gewöhnt', 'alışmak (an)', 'zih gevöönın', ['Ich habe mich an das Wetter {gewöhnt}.', 'Havaya alıştım.']),
    V('sich verlassen', 'verlässt sich', 'hat sich verlassen', 'güvenmek (auf)', 'zih ferlasın', ['Auf meine Kinder kann ich mich {verlassen}.', 'Çocuklarıma güvenebilirim.']),
    V('abhängen', 'hängt ab', 'hat abgehangen', 'bağlı olmak (von)', 'aphengın', ['Das hängt vom Wetter {ab}.', 'Bu havaya bağlı.']),
    V('achten', 'achtet', 'hat geachtet', 'dikkat etmek (auf)', 'ahtın', ['Bitte {achten} Sie auf Ihre Tasche.', 'Lütfen çantanıza dikkat edin.']),
    V('sich vorbereiten', 'bereitet sich vor', 'hat sich vorbereitet', 'hazırlanmak (auf)', 'zih foorberaytın', ['Ich bereite mich auf die Prüfung {vor}.', 'Sınava hazırlanıyorum.']),
    V('sich konzentrieren', 'konzentriert sich', 'hat sich konzentriert', 'konsantre olmak (auf)', 'zih kontsentriirın', ['Ich kann mich nicht {konzentrieren}.', 'Konsantre olamıyorum.']),
    V('sich beschäftigen', 'beschäftigt sich', 'hat sich beschäftigt', 'uğraşmak (mit)', 'zih beşeftigın', ['Ich {beschäftige} mich gern mit Blumen.', 'Çiçeklerle uğraşmayı severim.']),
    V('sich informieren', 'informiert sich', 'hat sich informiert', 'bilgi almak (über)', 'zih informiirın', ['Ich {informiere} mich über den Kurs.', 'Kurs hakkında bilgi alıyorum.']),
    V('sich erkundigen', 'erkundigt sich', 'hat sich erkundigt', 'sorup öğrenmek (nach)', 'zih erkundigın', ['Ich {erkundige} mich nach dem Weg.', 'Yolu soruyorum.']),
    V('sich wundern', 'wundert sich', 'hat sich gewundert', 'şaşırmak (über)', 'zih vundırn', ['Ich {wundere} mich über das Wetter.', 'Havaya şaşırıyorum.']),
    V('sich sorgen', 'sorgt sich', 'hat sich gesorgt', 'endişelenmek (um)', 'zih zorgın', ['Ich {sorge} mich um meinen Vater.', 'Babam için endişeleniyorum.']),
    V('sich bemühen', 'bemüht sich', 'hat sich bemüht', 'çaba göstermek (um)', 'zih bemüüın', ['Ich {bemühe} mich um eine Wohnung.', 'Bir ev bulmak için çabalıyorum.']),
  ],
  notes: [
    {
      title: 'Hangi edat?',
      text: ['Bu fiiller hep aynı edatla kullanılır. Fiili edatıyla birlikte öğren.'],
      examples: [
        { de: 'sich gewöhnen {an}', tr: '…-e alışmak' },
        { de: 'sich verlassen {auf}', tr: '…-e güvenmek' },
        { de: 'abhängen {von}', tr: '…-e bağlı olmak' },
        { de: 'sich vorbereiten {auf}', tr: '…-e hazırlanmak' },
        { de: 'sich beschäftigen {mit}', tr: '… ile uğraşmak' },
        { de: 'sich sorgen {um}', tr: '… için endişelenmek' },
      ],
    },
  ],
});

const fiil = vocab({
  id: 'b1-k-fiil',
  title: 'Önemli fiiller (B1)',
  about: 'geliştirmek, tarif etmek, talep etmek, önlemek, vazgeçmek, değmek',
  words: [
    V('gelingen', 'gelingt', 'ist gelungen', 'iyi olmak, başarılı olmak', 'gelingın', ['Der Kuchen ist gut {gelungen}.', 'Kek çok güzel oldu.'], { ich: '–' }),
    V('verbessern', 'verbessert', 'hat verbessert', 'geliştirmek, düzeltmek', 'ferbesırn', ['Ich möchte mein Deutsch {verbessern}.', 'Almancamı geliştirmek istiyorum.']),
    V('beschreiben', 'beschreibt', 'hat beschrieben', 'tarif etmek, anlatmak', 'beşraybın', ['Können Sie den Mann {beschreiben}?', 'Adamı tarif edebilir misiniz?']),
    V('verlangen', 'verlangt', 'hat verlangt', 'istemek, talep etmek', 'ferlangın', ['Der Vermieter {verlangt} mehr Geld.', 'Ev sahibi daha fazla para istiyor.']),
    V('fordern', 'fordert', 'hat gefordert', 'talep etmek', 'fordırn', ['Die Arbeitnehmer {fordern} mehr Lohn.', 'Çalışanlar daha fazla ücret talep ediyor.']),
    V('verhindern', 'verhindert', 'hat verhindert', 'önlemek, engellemek', 'ferhindırn', ['Wir wollen einen Unfall {verhindern}.', 'Bir kazayı önlemek istiyoruz.']),
    V('zweifeln', 'zweifelt', 'hat gezweifelt', 'şüphe etmek (an)', 'tsvayfıln', ['Ich {zweifle} daran.', 'Bundan şüpheliyim.']),
    V('verzichten', 'verzichtet', 'hat verzichtet', 'vazgeçmek (auf)', 'fertsihtın', ['Ich {verzichte} auf Zucker.', 'Şekerden vazgeçiyorum.']),
    V('sich beteiligen', 'beteiligt sich', 'hat sich beteiligt', 'katılmak (an)', 'zih betayligın', ['Viele Eltern {beteiligen} sich am Fest.', 'Birçok veli şenliğe katılıyor.']),
    N('die', 'Lust', '-', 'istek, heves', 'lust', ['Ich habe keine {Lust} auf Sport.', 'Spor yapmaya hevesim yok.']),
    V('sich lohnen', 'lohnt sich', 'hat sich gelohnt', 'değmek', 'zih loonın', ['Die Reise hat sich {gelohnt}.', 'Yolculuğa değdi.'], { ich: '–' }),
    V('sich leisten', 'leistet sich', 'hat sich geleistet', 'parası yetmek', 'zih laystın', ['Ein neues Auto kann ich mir nicht {leisten}.', 'Yeni bir arabaya param yetmez.']),
  ],
});

const gonullu = vocab({
  id: 'b1-k-gonullu',
  title: 'Gönüllülük ve dernekler',
  about: 'gönüllü çalışmak, üyelik, bağış, kuruluş, katılım, proje, destek',
  words: [
    A('ehrenamtlich', 'gönüllü (karşılıksız)', 'eerınamtlih', ['Ich arbeite {ehrenamtlich} in einem Verein.', 'Bir dernekte gönüllü çalışıyorum.']),
    A('freiwillig', 'isteğe bağlı, gönüllü', 'frayvilih', ['Die Teilnahme ist {freiwillig}.', 'Katılım isteğe bağlı.']),
    N('die', 'Mitgliedschaft', 'Mitgliedschaften', 'üyelik', 'mitgliitşaft', ['Die {Mitgliedschaft} kostet 20 Euro im Jahr.', 'Üyelik yılda 20 euro.']),
    N('die', 'Spende', 'Spenden', 'bağış', 'şpende', ['Danke für Ihre {Spende}!', 'Bağışınız için teşekkürler!']),
    V('spenden', 'spendet', 'hat gespendet', 'bağışlamak', 'şpendın', ['Wir {spenden} Kleidung für Kinder.', 'Çocuklar için kıyafet bağışlıyoruz.']),
    N('die', 'Organisation', 'Organisationen', 'kuruluş', 'organizatsyoon', ['Die {Organisation} hilft Kindern.', 'Kuruluş çocuklara yardım ediyor.']),
    N('die', 'Teilnahme', '-', 'katılım', 'taylnaame', ['Danke für Ihre {Teilnahme}!', 'Katılımınız için teşekkürler!']),
    N('der', 'Teilnehmer', 'Teilnehmer', 'katılımcı', 'taylneemır', ['Der Kurs hat zehn {Teilnehmer}.', 'Kursun on katılımcısı var.'], { cat: 'kisi' }),
    N('die', 'Gemeinschaft', 'Gemeinschaften', 'topluluk, beraberlik', 'gemaynşaft', ['In der {Gemeinschaft} ist man nicht allein.', 'Toplulukta insan yalnız değildir.']),
    N('das', 'Projekt', 'Projekte', 'proje', 'proyekt', ['Wir haben ein neues {Projekt}.', 'Yeni bir projemiz var.']),
    N('die', 'Unterstützung', 'Unterstützungen', 'destek', 'untırştütsung', ['Danke für deine {Unterstützung}!', 'Desteğin için teşekkürler!']),
  ],
});

// ================================================================ Kapitel 8: Görüş bildirmek
const tartisma = vocab({
  id: 'b1-k-tartisma',
  title: 'Tartışmak',
  about: 'görüş, bakış açısı, gerçek, eleştiri, iddia, haklı olmak, bir yandan … öte yandan',
  words: [
    N('die', 'Ansicht', 'Ansichten', 'görüş', 'anziht', ['Das ist meine {Ansicht}.', 'Bu benim görüşüm.']),
    N('der', 'Standpunkt', 'Standpunkte', 'bakış açısı', 'ştantpunkt', ['Ich verstehe Ihren {Standpunkt}.', 'Bakış açınızı anlıyorum.']),
    N('die', 'Tatsache', 'Tatsachen', 'gerçek, olgu', 'taatzahe', ['Das ist eine {Tatsache}.', 'Bu bir gerçek.']),
    N('die', 'Kritik', 'Kritiken', 'eleştiri', 'kritiik', ['Danke für die {Kritik}.', 'Eleştiri için teşekkürler.']),
    V('kritisieren', 'kritisiert', 'hat kritisiert', 'eleştirmek', 'kritiziirın', ['Mein Chef {kritisiert} mich oft.', 'Şefim beni sık sık eleştirir.']),
    V('diskutieren', 'diskutiert', 'hat diskutiert', 'tartışmak', 'diskutiirın', ['Wir {diskutieren} über das Problem.', 'Sorun hakkında tartışıyoruz.']),
    N('die', 'Diskussion', 'Diskussionen', 'tartışma', 'diskusyoon', ['Die {Diskussion} war sehr interessant.', 'Tartışma çok ilginçti.']),
    N('die', 'Behauptung', 'Behauptungen', 'iddia', 'behauptung', ['Das ist nur eine {Behauptung}.', 'Bu sadece bir iddia.']),
    V('vermuten', 'vermutet', 'hat vermutet', 'tahmin etmek, sanmak', 'fermuutın', ['Ich {vermute}, er kommt nicht.', 'Sanırım gelmiyor.']),
    P('recht haben', 'haklı olmak', 'reht haabın', ['Du hast {recht}!', 'Haklısın!']),
    D('einerseits', 'bir yandan', 'aynırzayts', ['Die Wohnung ist {einerseits} schön, andererseits teuer.', 'Daire bir yandan güzel, öte yandan pahalı.']),
    D('andererseits', 'öte yandan', 'andırırzayts', ['Das Auto ist schnell, {andererseits} braucht es viel Benzin.', 'Araba hızlı, öte yandan çok benzin yakıyor.']),
  ],
});

const degerlendirme = vocab({
  id: 'b1-k-degerlendirme',
  title: 'Değerlendirmek',
  about: 'mantıklı, gerekli, imkânsız, olumlu, olumsuz, kesinlikle, asla',
  words: [
    A('sinnvoll', 'anlamlı, mantıklı', 'zinfol', ['Das ist sehr {sinnvoll}.', 'Bu çok mantıklı.'], { syn: 'sinnvoll' }),
    A('nötig', 'gerekli', 'nöötih', ['Das ist nicht {nötig}.', 'Buna gerek yok.']),
    A('unmöglich', 'imkânsız', 'unmööklih', ['Das ist {unmöglich}!', 'Bu imkânsız!']),
    A('eindeutig', 'açık, kesin', 'ayndoytih', ['Die Antwort ist {eindeutig}.', 'Cevap kesin.']),
    A('logisch', 'mantıklı', 'loogiş', ['Das ist doch {logisch}!', 'Bu çok mantıklı!'], { syn: 'sinnvoll' }),
    A('positiv', 'olumlu', 'pozitiif', ['Ich denke {positiv}.', 'Olumlu düşünürüm.']),
    A('negativ', 'olumsuz', 'negatiif', ['Das hat {negative} Folgen.', 'Bunun olumsuz sonuçları var.']),
    A('unwichtig', 'önemsiz', 'unvihtih', ['Das ist {unwichtig}.', 'Bu önemsiz.']),
    P('im Gegenteil', 'tam tersine', 'im geegıntayl', ['Das ist nicht schlecht, {im Gegenteil}!', 'Bu kötü değil, tam tersine!']),
    P('auf jeden Fall', 'kesinlikle', 'auf yeedın fal', ['Ich komme {auf jeden Fall}.', 'Kesinlikle geleceğim.']),
    P('auf keinen Fall', 'asla, kesinlikle hayır', 'auf kaynın fal', ['Das mache ich {auf keinen Fall}!', 'Bunu asla yapmam!']),
    V('entscheiden', 'entscheidet', 'hat entschieden', 'karar vermek', 'entşaydın', ['Ich kann mich nicht {entscheiden}.', 'Karar veremiyorum.']),
  ],
});

const durum = vocab({
  id: 'b1-k-durum',
  title: 'Durum ve sonuç',
  about: 'başarı, sonuç, anlam, durum, rol',
  words: [
    N('der', 'Erfolg', 'Erfolge', 'başarı', 'erfolk', ['Viel {Erfolg}!', 'Başarılar!']),
    A('erfolgreich', 'başarılı', 'erfolkrayh', ['Meine Tochter ist sehr {erfolgreich}.', 'Kızım çok başarılı.']),
    N('das', 'Ergebnis', 'Ergebnisse', 'sonuç', 'ergeepnis', ['Das {Ergebnis} der Prüfung ist gut.', 'Sınav sonucu iyi.']),
    N('die', 'Bedeutung', 'Bedeutungen', 'anlam; önem', 'bedoytung', ['Ich kenne die {Bedeutung} nicht.', 'Anlamını bilmiyorum.']),
    N('die', 'Situation', 'Situationen', 'durum', 'zituatsyoon', ['Die {Situation} ist schwierig.', 'Durum zor.']),
    N('der', 'Zustand', 'Zustände', 'durum, hâl', 'tsuuştant', ['Das Auto ist in einem guten {Zustand}.', 'Araba iyi durumda.']),
    N('der', 'Fall', 'Fälle', 'durum, vaka', 'fal', ['Das ist ein schwieriger {Fall}.', 'Bu zor bir durum.']),
    N('die', 'Rolle', 'Rollen', 'rol', 'role', ['Das spielt keine {Rolle}.', 'Bunun önemi yok.']),
  ],
});

const kalip = vocab({
  id: 'b1-k-kalip',
  title: 'Kalıp ifadeler',
  about: 'duruma bağlı, konu şu, hiç bilmiyorum, önemli değil, açıkçası, neyse ki',
  words: [
    P('Es kommt darauf an.', 'Duruma bağlı.', 'es komt daarauf an', ['Kommst du mit? – {Es kommt darauf an}.', 'Geliyor musun? – Duruma bağlı.']),
    P('Es geht um …', 'Konu … (ile ilgili)', 'es geet um', ['Im Brief {geht es um} die Miete.', 'Mektupta konu kira.']),
    P('keine Ahnung', 'hiç bilmiyorum', 'kayne aanung', ['Wo ist Ali? – {Keine Ahnung}.', 'Ali nerede? – Hiç bilmiyorum.']),
    P('Das macht nichts.', 'Önemli değil.', 'das maht nihts', ['Entschuldigung! – {Das macht nichts}.', 'Özür dilerim! – Önemli değil.']),
    P('na ja', 'eh işte, şey', 'naa yaa', ['Wie war der Film? – {Na ja}, nicht so gut.', 'Film nasıldı? – Eh işte, pek iyi değil.']),
    P('im Prinzip', 'aslında, prensipte', 'im printsiip', ['{Im Prinzip} hast du recht.', 'Aslında haklısın.']),
    P('ehrlich gesagt', 'açıkçası', 'eerlih gezaakt', ['{Ehrlich gesagt} habe ich keine Lust.', 'Açıkçası hevesim yok.']),
    P('zum Glück', 'neyse ki', 'tsum glük', ['{Zum Glück} ist nichts passiert.', 'Neyse ki bir şey olmadı.']),
    A('einverstanden', 'kabul, tamam', 'aynferştandın', ['Sind Sie {einverstanden}?', 'Kabul ediyor musunuz?']),
  ],
});

/** Wortschatz-Lektionen je Kapitel-ID. */
export const B1_KELIME: Record<string, Lesson[]> = {
  'b1-1': [zaman, plan, hayvan],
  'b1-2': [sebep, baglac],
  'b1-3': [rica, duygu],
  'b1-4': [karakter1, karakter2, gorunus, konut],
  'b1-5': [malzeme, sekil],
  'b1-6': [uretim, cevre, cihaz],
  'b1-7': [edatli, fiil, gonullu],
  'b1-8': [tartisma, degerlendirme, durum, kalip],
};
