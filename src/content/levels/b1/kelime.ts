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
  after: 'b1-wo-da',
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
    N('das', 'Thema', 'Themen', 'konu', 'teema', ['Das {Thema} ist sehr interessant.', 'Konu çok ilginç.']),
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

// ================================================================ Kapitel 9: Yazılı iletişim
const yazisma = vocab({
  id: 'b1-k-yazisma',
  title: 'Mektup ve e-posta',
  about: 'hitap, bildirim, cevaplamak, onay, bilgilendirmek, yazılı, sözlü',
  words: [
    N('die', 'Anrede', 'Anreden', 'hitap (mektupta)', 'anreede', ['Die {Anrede} in einem Brief ist wichtig.', 'Mektupta hitap önemlidir.']),
    N('die', 'Mitteilung', 'Mitteilungen', 'bildirim, duyuru', 'mittaylung', ['Ich habe eine {Mitteilung} von der Schule bekommen.', 'Okuldan bir bildirim aldım.']),
    V('beantworten', 'beantwortet', 'hat beantwortet', 'cevaplamak', 'beantvortın', ['Bitte {beantworten} Sie die E-Mail bis Freitag.', 'Lütfen e-postayı cumaya kadar cevaplayın.']),
    V('anfragen', 'fragt an', 'hat angefragt', 'bilgi istemek (resmî)', 'anfraagın', ['Ich frage beim Hotel nach einem Zimmer {an}.', 'Otelden bir oda için bilgi istiyorum.']),
    N('die', 'Bestätigung', 'Bestätigungen', 'onay', 'beşteetigung', ['Ich warte auf die {Bestätigung}.', 'Onayı bekliyorum.']),
    V('bestätigen', 'bestätigt', 'hat bestätigt', 'onaylamak', 'beşteetigın', ['Bitte {bestätigen} Sie den Termin.', 'Lütfen randevuyu onaylayın.']),
    N('der', 'Hinweis', 'Hinweise', 'uyarı, bilgi notu', 'hinvays', ['Danke für den {Hinweis}!', 'Bilgi için teşekkürler!']),
    V('informieren', 'informiert', 'hat informiert', 'bilgilendirmek', 'informiirın', ['Bitte {informieren} Sie mich.', 'Lütfen beni bilgilendirin.']),
    A('schriftlich', 'yazılı', 'şriftlih', ['Bitte antworten Sie {schriftlich}.', 'Lütfen yazılı olarak cevap verin.']),
    A('mündlich', 'sözlü', 'müntlih', ['Die Prüfung ist {mündlich}.', 'Sınav sözlü.']),
    V('erhalten', 'erhält', 'hat erhalten', 'almak (resmî)', 'erhaltın', ['Wir haben Ihren Brief {erhalten}.', 'Mektubunuzu aldık.']),
    P('Sehr geehrte Damen und Herren', 'Sayın Yetkili', 'zeer geeerte daamın unt herın', ['{Sehr geehrte Damen und Herren}, ich habe eine Frage.', 'Sayın Yetkili, bir sorum var.']),
  ],
});

const formular = vocab({
  id: 'b1-k-formular',
  title: 'Form doldurmak',
  about: 'işaretlemek, forma yazmak, bilgi, geçersiz, eksiksiz, yetkili, resmî',
  known: ['richtige'],
  words: [
    V('ankreuzen', 'kreuzt an', 'hat angekreuzt', 'çarpı ile işaretlemek', 'ankroytsın', ['Bitte kreuzen Sie die richtige Antwort {an}.', 'Lütfen doğru cevabı işaretleyin.']),
    V('eintragen', 'trägt ein', 'hat eingetragen', 'forma yazmak', 'ayntraagın', ['Tragen Sie hier das Datum {ein}.', 'Tarihi buraya yazın.']),
    N('die', 'Angabe', 'Angaben', 'bilgi (formdaki)', 'angaabe', ['Ihre {Angaben} sind nicht vollständig.', 'Bilgileriniz eksik.']),
    A('ungültig', 'geçersiz', 'ungültih', ['Ihr Pass ist {ungültig}.', 'Pasaportunuz geçersiz.']),
    A('vollständig', 'eksiksiz, tam', 'folştendih', ['Das Formular ist nicht {vollständig}.', 'Form eksik.']),
    A('zuständig', 'yetkili, sorumlu', 'tsuuştendih', ['Wer ist hier {zuständig}?', 'Burada kim yetkili?']),
    A('offiziell', 'resmî', 'ofitsyel', ['Das ist ein {offizielles} Dokument.', 'Bu resmî bir belge.']),
    A('einzeln', 'tek tek', 'ayntsıln', ['Bitte kommen Sie {einzeln}.', 'Lütfen tek tek gelin.']),
  ],
});

// ================================================================ Kapitel 10: Sağlık ve sigorta
const hastane = vocab({
  id: 'b1-k-hastane',
  title: 'Hastanede',
  about: 'acil çağrı, ambulans, servis, tedavi, belirti, ağrı kesici, sargı',
  words: [
    N('der', 'Notruf', 'Notrufe', 'acil çağrı (112)', 'nootruuf', ['Der {Notruf} ist 112.', 'Acil çağrı numarası 112.']),
    N('der', 'Rettungswagen', 'Rettungswagen', 'ambulans', 'retungsvaagın', ['Der {Rettungswagen} kommt sofort.', 'Ambulans hemen geliyor.']),
    N('die', 'Station', 'Stationen', 'servis (hastanede)', 'ştatsyoon', ['Meine Mutter liegt auf {Station} 4.', 'Annem 4 numaralı serviste yatıyor.']),
    N('der', 'Krankenpfleger', 'Krankenpfleger', 'hemşire (erkek)', 'krankınpfleegır', ['Der {Krankenpfleger} ist sehr nett.', 'Erkek hemşire çok iyi.'], { cat: 'meslek' }),
    N('die', 'Behandlung', 'Behandlungen', 'tedavi', 'behandlung', ['Die {Behandlung} dauert drei Wochen.', 'Tedavi üç hafta sürüyor.']),
    V('behandeln', 'behandelt', 'hat behandelt', 'tedavi etmek', 'behandıln', ['Der Arzt {behandelt} den Patienten.', 'Doktor hastayı tedavi ediyor.']),
    N('das', 'Symptom', 'Symptome', 'belirti', 'zümptoom', ['Welche {Symptome} haben Sie?', 'Hangi belirtileriniz var?']),
    N('das', 'Schmerzmittel', 'Schmerzmittel', 'ağrı kesici', 'şmertsmitıl', ['Nehmen Sie ein {Schmerzmittel}.', 'Bir ağrı kesici alın.']),
    N('die', 'Therapie', 'Therapien', 'terapi', 'terapii', ['Die {Therapie} hilft mir.', 'Terapi bana iyi geliyor.']),
    V('heilen', 'heilt', 'ist geheilt', 'iyileşmek', 'haylın', ['Die Wunde {heilt} gut.', 'Yara iyi iyileşiyor.']),
    N('der', 'Verband', 'Verbände', 'sargı, bandaj', 'ferbant', ['Die Krankenschwester macht einen {Verband}.', 'Hemşire sargı yapıyor.']),
    N('das', 'Fieberthermometer', 'Fieberthermometer', 'ateş ölçer', 'fiibırtermomeetır', ['Wo ist das {Fieberthermometer}?', 'Ateş ölçer nerede?']),
  ],
});

const sigorta = vocab({
  id: 'b1-k-sigorta',
  after: 'b1-versicherung',
  title: 'Sağlık ve sigorta',
  about: 'sağlık sigortası, aşı, kontrol, beslenmek, hareket etmek, dinlenmek',
  words: [
    N('die', 'Krankenversicherung', 'Krankenversicherungen', 'sağlık sigortası', 'krankınferzihırung', ['Jeder braucht eine {Krankenversicherung}.', 'Herkesin sağlık sigortasına ihtiyacı var.']),
    N('die', 'Unfallversicherung', 'Unfallversicherungen', 'kaza sigortası', 'unfalferzihırung', ['Die {Unfallversicherung} bezahlt die Behandlung.', 'Kaza sigortası tedaviyi ödüyor.']),
    N('die', 'Leistung', 'Leistungen', 'hizmet (sigorta); başarı', 'laystung', ['Welche {Leistungen} bezahlt die Versicherung?', 'Sigorta hangi hizmetleri ödüyor?']),
    N('die', 'Impfung', 'Impfungen', 'aşı', 'impfung', ['Mein Kind braucht eine {Impfung}.', 'Çocuğumun aşı olması gerekiyor.']),
    V('impfen', 'impft', 'hat geimpft', 'aşılamak', 'impfın', ['Der Arzt {impft} das Baby.', 'Doktor bebeği aşılıyor.']),
    N('die', 'Vorsorge', '-', 'koruyucu sağlık kontrolü', 'foorzorge', ['Die {Vorsorge} beim Zahnarzt ist wichtig.', 'Diş hekiminde düzenli kontrol önemlidir.']),
    V('sich ernähren', 'ernährt sich', 'hat sich ernährt', 'beslenmek', 'zih erneerın', ['Ich {ernähre} mich gesund.', 'Sağlıklı besleniyorum.']),
    V('sich bewegen', 'bewegt sich', 'hat sich bewegt', 'hareket etmek', 'zih beveegın', ['Sie müssen sich mehr {bewegen}.', 'Daha çok hareket etmeniz gerekiyor.']),
    N('die', 'Entspannung', '-', 'rahatlama', 'entşpanung', ['Musik ist gut zur {Entspannung}.', 'Müzik rahatlamak için iyidir.']),
    V('sich entspannen', 'entspannt sich', 'hat sich entspannt', 'rahatlamak, dinlenmek', 'zih entşpanın', ['Am Wochenende {entspanne} ich mich.', 'Hafta sonu dinlenirim.']),
    N('das', 'Pflegeheim', 'Pflegeheime', 'bakımevi', 'pfleegehaym', ['Meine Oma lebt im {Pflegeheim}.', 'Anneannem bakımevinde yaşıyor.']),
    N('das', 'Gesundheitsamt', 'Gesundheitsämter', 'sağlık müdürlüğü', 'gezunthaytsamt', ['Das {Gesundheitsamt} ist im Rathaus.', 'Sağlık müdürlüğü belediye binasında.']),
  ],
});

const organ = vocab({
  id: 'b1-k-organ',
  title: 'Vücudun içi',
  about: 'kemik, kas, eklem, akciğer, böbrek, beyin, nabız, nefes',
  cat: 'vucut',
  words: [
    N('der', 'Knochen', 'Knochen', 'kemik', 'knohın', ['Der Hund bekommt einen {Knochen}.', 'Köpek bir kemik alıyor.'], { em: '🦴' }),
    N('der', 'Muskel', 'Muskeln', 'kas', 'muskıl', ['Nach dem Sport tun meine {Muskeln} weh.', 'Spordan sonra kaslarım ağrıyor.']),
    N('das', 'Gelenk', 'Gelenke', 'eklem', 'gelenk', ['Meine {Gelenke} tun weh.', 'Eklemlerim ağrıyor.']),
    N('die', 'Lunge', 'Lungen', 'akciğer', 'lunge', ['Rauchen ist schlecht für die {Lunge}.', 'Sigara akciğer için kötüdür.'], { em: '🫁' }),
    N('die', 'Niere', 'Nieren', 'böbrek', 'niire', ['Viel Wasser ist gut für die {Nieren}.', 'Çok su böbrekler için iyidir.']),
    N('die', 'Leber', 'Lebern', 'karaciğer', 'leebır', ['Der Arzt untersucht meine {Leber}.', 'Doktor karaciğerimi muayene ediyor.']),
    N('das', 'Gehirn', 'Gehirne', 'beyin', 'gehirn', ['Lernen ist gut für das {Gehirn}.', 'Öğrenmek beyin için iyidir.'], { em: '🧠' }),
    N('der', 'Puls', 'Pulse', 'nabız', 'puls', ['Mein {Puls} ist hoch.', 'Nabzım yüksek.']),
    N('der', 'Atem', '-', 'nefes', 'aatım', ['Halten Sie den {Atem} an.', 'Nefesinizi tutun.']),
    V('atmen', 'atmet', 'hat geatmet', 'nefes almak', 'aatmın', ['Bitte tief {atmen}!', 'Lütfen derin nefes alın!']),
    N('die', 'Brust', 'Brüste', 'göğüs', 'brust', ['Ich habe Schmerzen in der {Brust}.', 'Göğsümde ağrı var.']),
    N('die', 'Zunge', 'Zungen', 'dil (organ)', 'tsunge', ['Zeigen Sie mir bitte Ihre {Zunge}.', 'Lütfen dilinizi gösterin.'], { em: '👅' }),
  ],
});

// ================================================================ Kapitel 11: İş ve resmî daireler
const meslekB1 = vocab({
  id: 'b1-k-meslek',
  title: 'İş hayatı (B1)',
  about: 'amir, çalışan, sendika, kariyer, meslekî kurs, aday, işsizlik, hizmet',
  words: [
    N('der', 'Vorgesetzte', 'Vorgesetzten', 'amir, üst', 'foorgezetste', ['Mein {Vorgesetzter} ist sehr streng.', 'Amirim çok sert.'], { forms: ['Vorgesetzter'], cat: 'kisi' }),
    N('der', 'Mitarbeiter', 'Mitarbeiter', 'çalışan, personel', 'mitarbaytır', ['Die Firma hat 100 {Mitarbeiter}.', 'Firmanın 100 çalışanı var.'], { cat: 'kisi' }),
    N('die', 'Mitarbeiterin', 'Mitarbeiterinnen', 'çalışan (kadın)', 'mitarbaytırin', ['Die neue {Mitarbeiterin} heißt Elif.', 'Yeni kadın çalışanın adı Elif.'], { cat: 'kisi' }),
    N('die', 'Gewerkschaft', 'Gewerkschaften', 'sendika', 'geverkşaft', ['Ich bin Mitglied in der {Gewerkschaft}.', 'Sendika üyesiyim.']),
    N('die', 'Karriere', 'Karrieren', 'kariyer', 'kariyeere', ['Meine Tochter macht {Karriere}.', 'Kızım kariyer yapıyor.']),
    N('die', 'Fortbildung', 'Fortbildungen', 'meslekî kurs, hizmet içi eğitim', 'fortbildung', ['Nächste Woche mache ich eine {Fortbildung}.', 'Gelecek hafta bir meslekî kursa katılıyorum.']),
    N('die', 'Qualifikation', 'Qualifikationen', 'nitelik, yeterlilik', 'kvalifikatsyoon', ['Welche {Qualifikationen} haben Sie?', 'Hangi niteliklere sahipsiniz?']),
    N('der', 'Bewerber', 'Bewerber', 'aday (iş)', 'beverbır', ['Es gibt viele {Bewerber} für die Stelle.', 'Bu iş için birçok aday var.'], { cat: 'kisi' }),
    N('die', 'Arbeitslosigkeit', '-', 'işsizlik', 'arbaytsloozihkayt', ['Die {Arbeitslosigkeit} ist hoch.', 'İşsizlik yüksek.']),
    N('der', 'Service', '-', 'servis, hizmet', 'zöörvis', ['Der {Service} im Hotel ist sehr gut.', 'Oteldeki hizmet çok iyi.']),
    N('die', 'Dienstleistung', 'Dienstleistungen', 'hizmet (sektör)', 'diinstlaystung', ['Die Firma bietet viele {Dienstleistungen} an.', 'Firma birçok hizmet sunuyor.']),
    N('die', 'Agentur', 'Agenturen', 'ajans, kurum', 'agentuur', ['Ich gehe zur {Agentur} für Arbeit.', 'İş ajansına gidiyorum.']),
  ],
});

const para = vocab({
  id: 'b1-k-para',
  title: 'Para ve harcamalar',
  about: 'borç, taksit, tarife, masraflar, birikim, gelir, harcamalar, nakit',
  words: [
    N('die', 'Schulden', '-', 'borç (hep çoğul)', 'şuldın', ['Wir haben keine {Schulden}.', 'Borcumuz yok.']),
    N('die', 'Rate', 'Raten', 'taksit', 'raate', ['Ich bezahle das Auto in {Raten}.', 'Arabayı taksitle ödüyorum.']),
    N('die', 'Ratenzahlung', 'Ratenzahlungen', 'taksitli ödeme', 'raatıntsaalung', ['Ist {Ratenzahlung} möglich?', 'Taksitle ödeme mümkün mü?']),
    N('der', 'Tarif', 'Tarife', 'tarife', 'tariif', ['Der neue {Tarif} ist billiger.', 'Yeni tarife daha ucuz.']),
    N('die', 'Kosten', '-', 'masraflar (hep çoğul)', 'kostın', ['Die {Kosten} für die Reise sind hoch.', 'Yolculuk masrafları yüksek.'], { id: 'kosten-n' }),
    N('der', 'Handyvertrag', 'Handyverträge', 'cep telefonu sözleşmesi', 'hendifertraak', ['Mein {Handyvertrag} läuft zwei Jahre.', 'Telefon sözleşmem iki yıl sürüyor.']),
    N('die', 'Ersparnisse', '-', 'birikim (hep çoğul)', 'erşpaarnise', ['Wir haben {Ersparnisse} für den Urlaub.', 'Tatil için birikimimiz var.']),
    N('das', 'Einkommen', 'Einkommen', 'gelir', 'aynkomın', ['Unser {Einkommen} ist nicht hoch.', 'Gelirimiz yüksek değil.']),
    N('die', 'Ausgaben', '-', 'harcamalar (hep çoğul)', 'ausgaabın', ['Ich schreibe alle {Ausgaben} auf.', 'Bütün harcamaları not ediyorum.']),
    N('die', 'Einnahmen', '-', 'gelirler (hep çoğul)', 'aynnaamın', ['Die {Einnahmen} sind höher als die Ausgaben.', 'Gelirler giderlerden yüksek.']),
    N('das', 'Bargeld', '-', 'nakit para', 'baargelt', ['Ich habe kein {Bargeld}.', 'Nakit param yok.']),
    N('die', 'Lastschrift', 'Lastschriften', 'otomatik ödeme', 'lastşrift', ['Ich bezahle die Miete mit {Lastschrift}.', 'Kirayı otomatik ödemeyle ödüyorum.']),
  ],
});

const resmi = vocab({
  id: 'b1-k-resmi',
  after: 'b1-behoerde',
  title: 'Resmî işler (B1)',
  about: 'sosyal sigorta, emeklilik sigortası, işsizlik parası, oturma izni, vatandaşlık, belge',
  words: [
    N('die', 'Sozialversicherung', 'Sozialversicherungen', 'sosyal sigorta', 'zotsyaalferzihırung', ['Ich bezahle jeden Monat für die {Sozialversicherung}.', 'Her ay sosyal sigorta ödüyorum.']),
    N('die', 'Rentenversicherung', 'Rentenversicherungen', 'emeklilik sigortası', 'rentınferzihırung', ['Die {Rentenversicherung} bezahlt später meine Rente.', 'Emeklilik sigortası ileride emekli maaşımı ödeyecek.']),
    N('das', 'Arbeitslosengeld', '-', 'işsizlik parası', 'arbaytsloozıngelt', ['Er bekommt {Arbeitslosengeld}.', 'İşsizlik parası alıyor.']),
    V('beantragen', 'beantragt', 'hat beantragt', 'başvurmak (resmî)', 'beantraagın', ['Ich {beantrage} einen neuen Pass.', 'Yeni bir pasaport için başvuruyorum.']),
    V('genehmigen', 'genehmigt', 'hat genehmigt', 'onaylamak (resmî)', 'geneemigın', ['Der Antrag wurde {genehmigt}.', 'Başvuru onaylandı.']),
    N('die', 'Genehmigung', 'Genehmigungen', 'izin belgesi, onay', 'geneemigung', ['Für das Haus brauchen wir eine {Genehmigung}.', 'Ev için bir izin belgesine ihtiyacımız var.']),
    N('die', 'Aufenthaltserlaubnis', 'Aufenthaltserlaubnisse', 'oturma izni', 'aufınthaltserlaupnis', ['Meine {Aufenthaltserlaubnis} ist noch zwei Jahre gültig.', 'Oturma iznim iki yıl daha geçerli.']),
    N('die', 'Einbürgerung', 'Einbürgerungen', 'vatandaşlığa geçiş', 'aynbürgırung', ['Ich möchte die {Einbürgerung} beantragen.', 'Vatandaşlığa geçiş için başvurmak istiyorum.']),
    N('die', 'Bescheinigung', 'Bescheinigungen', 'resmî belge', 'beşaynigung', ['Ich brauche eine {Bescheinigung} vom Arbeitgeber.', 'İşverenden bir belgeye ihtiyacım var.']),
    V('nachweisen', 'weist nach', 'hat nachgewiesen', 'belgelemek, kanıtlamak', 'naahvayzın', ['Sie müssen Ihr Einkommen {nachweisen}.', 'Gelirinizi belgelemeniz gerekiyor.']),
  ],
});

// ================================================================ Kapitel 12: Toplum ve medya
const toplum = vocab({
  id: 'b1-k-toplum',
  title: 'Toplum ve devlet',
  about: 'siyaset, devlet, eyalet, hak, görev, çoğunluk, azınlık, nüfus, oy vermek',
  words: [
    N('die', 'Politik', '-', 'siyaset, politika', 'politiik', ['Ich interessiere mich für {Politik}.', 'Siyasetle ilgileniyorum.']),
    N('der', 'Staat', 'Staaten', 'devlet', 'ştaat', ['Der {Staat} braucht Steuern.', 'Devletin vergilere ihtiyacı var.']),
    N('das', 'Bundesland', 'Bundesländer', 'eyalet', 'bundıslant', ['Deutschland hat 16 {Bundesländer}.', 'Almanya’nın 16 eyaleti var.']),
    N('das', 'Recht', 'Rechte', 'hak; hukuk', 'reht', ['Das ist mein {Recht}!', 'Bu benim hakkım!']),
    N('die', 'Pflicht', 'Pflichten', 'görev, zorunluluk', 'pfliht', ['Schule ist in Deutschland {Pflicht}.', 'Almanya’da okul zorunludur.']),
    N('die', 'Bürgerin', 'Bürgerinnen', 'vatandaş (kadın)', 'bürgırin', ['Sie ist {Bürgerin} von Köln.', 'O, Köln vatandaşı.'], { cat: 'kisi' }),
    N('die', 'Mehrheit', 'Mehrheiten', 'çoğunluk', 'meerhayt', ['Die {Mehrheit} ist dafür.', 'Çoğunluk bundan yana.']),
    N('die', 'Minderheit', 'Minderheiten', 'azınlık', 'mindırhayt', ['Die {Minderheit} ist dagegen.', 'Azınlık buna karşı.']),
    N('die', 'Bevölkerung', 'Bevölkerungen', 'nüfus, halk', 'bevölkırung', ['Die {Bevölkerung} wächst.', 'Nüfus artıyor.']),
    A('öffentlich', 'halka açık, kamu', 'öfıntlih', ['Das ist ein {öffentlicher} Park.', 'Bu halka açık bir park.']),
    A('privat', 'özel', 'privaat', ['Das ist {privat}!', 'Bu özel!']),
    V('wählen', 'wählt', 'hat gewählt', 'seçmek; oy vermek', 'veelın', ['Am Sonntag {wählen} wir.', 'Pazar günü oy veriyoruz.']),
  ],
});

const medya = vocab({
  id: 'b1-k-medya',
  title: 'Medya',
  about: 'yayın, haberler, reklam, gazeteci, televizyon, radyo, anket',
  words: [
    N('die', 'Medien', '-', 'medya (hep çoğul)', 'meediyın', ['Die {Medien} sind sehr wichtig.', 'Medya çok önemli.']),
    N('die', 'Sendung', 'Sendungen', 'program (TV, radyo)', 'zendung', ['Die {Sendung} beginnt um 20 Uhr.', 'Program saat 20’de başlıyor.']),
    N('die', 'Nachrichten', '-', 'haberler (TV, radyo)', 'naahrihtın', ['Um acht Uhr sehe ich die {Nachrichten}.', 'Saat sekizde haberleri izlerim.'], { id: 'nachrichten-tv' }),
    N('die', 'Werbung', '-', 'reklam', 'verbung', ['Im Fernsehen gibt es viel {Werbung}.', 'Televizyonda çok reklam var.']),
    N('der', 'Journalist', 'Journalisten', 'gazeteci', 'jurnalist', ['Der {Journalist} schreibt einen Artikel.', 'Gazeteci bir makale yazıyor.'], { cat: 'meslek' }),
    N('die', 'Journalistin', 'Journalistinnen', 'gazeteci (kadın)', 'jurnalistin', ['Die {Journalistin} arbeitet für eine Zeitung.', 'Kadın gazeteci bir gazete için çalışıyor.'], { cat: 'meslek' }),
    N('das', 'Fernsehen', '-', 'televizyon (yayın)', 'fernzeeın', ['Was kommt heute im {Fernsehen}?', 'Bugün televizyonda ne var?'], { id: 'fernsehen-n' }),
    N('das', 'Radio', 'Radios', 'radyo', 'raadiyo', ['Ich höre gern {Radio}.', 'Radyo dinlemeyi severim.'], { em: '📻' }),
    N('die', 'Umfrage', 'Umfragen', 'anket', 'umfraage', ['Die {Umfrage} ist sehr interessant.', 'Anket çok ilginç.']),
    N('die', 'Statistik', 'Statistiken', 'istatistik', 'ştatistik', ['Die {Statistik} zeigt: Die Bevölkerung wächst.', 'İstatistik gösteriyor: Nüfus artıyor.']),
    N('der', 'Sender', 'Sender', 'kanal (TV), istasyon', 'zendır', ['Der {Sender} zeigt heute einen Film.', 'Kanal bugün bir film gösteriyor.']),
  ],
});

const gelenek = vocab({
  id: 'b1-k-gelenek',
  title: 'Bayramlar ve inanç',
  about: 'din, gelenek, inanç, Noel, Paskalya, yılbaşı, Ramazan ve Kurban Bayramı',
  words: [
    N('die', 'Religion', 'Religionen', 'din', 'religyoon', ['In Deutschland gibt es viele {Religionen}.', 'Almanya’da birçok din var.']),
    N('die', 'Tradition', 'Traditionen', 'gelenek', 'traditsyoon', ['Das ist eine alte {Tradition}.', 'Bu eski bir gelenek.']),
    N('der', 'Glaube', '-', 'inanç', 'glaube', ['Der {Glaube} ist ihm sehr wichtig.', 'İnanç onun için çok önemli.']),
    N('das', 'Weihnachten', '-', 'Noel', 'vaynahtın', ['{Weihnachten} ist im Dezember.', 'Noel aralıkta.'], { em: '🎄' }),
    N('das', 'Ostern', '-', 'Paskalya', 'oostırn', ['{Ostern} ist im Frühling.', 'Paskalya ilkbaharda.']),
    N('das', 'Silvester', '-', 'yılbaşı gecesi', 'zilvestır', ['An {Silvester} feiern wir mit der Familie.', 'Yılbaşı gecesini aileyle kutluyoruz.'], { em: '🎆' }),
    N('der', 'Ramadan', '-', 'ramazan', 'ramadaan', ['Im {Ramadan} essen wir am Abend.', 'Ramazanda akşam yemek yeriz.']),
    N('das', 'Zuckerfest', 'Zuckerfeste', 'Ramazan Bayramı', 'tsukırfest', ['Zum {Zuckerfest} besuchen wir die Familie.', 'Ramazan Bayramı’nda aileyi ziyaret ederiz.']),
    N('das', 'Opferfest', 'Opferfeste', 'Kurban Bayramı', 'opfırfest', ['Das {Opferfest} dauert vier Tage.', 'Kurban Bayramı dört gün sürer.']),
    N('das', 'Neujahr', '-', 'yeni yıl (1 Ocak)', 'noyyaar', ['An {Neujahr} schlafen viele Leute lange.', 'Yılın ilk günü birçok insan uzun uyur.']),
    N('der', 'Brauch', 'Bräuche', 'âdet, örf', 'brauh', ['Das ist ein {Brauch} aus der Türkei.', 'Bu Türkiye’den bir âdet.']),
    A('traditionell', 'geleneksel', 'traditsyonel', ['Am Zuckerfest essen wir {traditionelles} Essen.', 'Ramazan Bayramı’nda geleneksel yemekler yeriz.']),
  ],
});

const din = vocab({
  id: 'b1-k-din',
  title: 'Din ve ibadet',
  about: 'Tanrı, dua, namaz kılmak, oruç tutmak, dindar, Kuran, İncil, imam, papaz, ayin, kutsal, iftar',
  words: [
    N('der', 'Gott', 'Götter', 'Tanrı, Allah', 'got', ['Viele Menschen glauben an {Gott}.', 'Birçok insan Tanrı’ya inanır.']),
    N('das', 'Gebet', 'Gebete', 'dua; namaz', 'gebeet', ['Das {Gebet} ist am Freitag in der Moschee.', 'Cuma günü camide namaz var.'], { em: '🤲' }),
    V('beten', 'betet', 'hat gebetet', 'dua etmek; namaz kılmak', 'beetın', ['Meine Oma {betet} am Abend.', 'Ninem akşamları namaz kılar.']),
    V('fasten', 'fastet', 'hat gefastet', 'oruç tutmak', 'fastın', ['Im Ramadan {faste} ich.', 'Ramazanda oruç tutarım.']),
    A('religiös', 'dindar; dinî', 'religyöös', ['Meine Großmutter ist sehr {religiös}.', 'Büyükannem çok dindar.']),
    N('der', 'Koran', '-', 'Kuran', 'koraan', ['Mein Sohn liest den {Koran}.', 'Oğlum Kuran okuyor.']),
    N('die', 'Bibel', 'Bibeln', 'İncil', 'biibıl', ['In der Kirche liest man aus der {Bibel}.', 'Kilisede İncil’den okunur.']),
    N('der', 'Imam', 'Imame', 'imam', 'imaam', ['Der {Imam} spricht in der Moschee.', 'İmam camide konuşuyor.'], { cat: 'kisi' }),
    N('der', 'Pfarrer', 'Pfarrer', 'papaz, rahip', 'pfarır', ['Der {Pfarrer} hat am Sonntag viel Arbeit.', 'Papazın pazar günü çok işi var.'], { cat: 'kisi' }),
    N('der', 'Gottesdienst', 'Gottesdienste', 'ayin (kilisede ibadet)', 'gotısdiinst', ['Der {Gottesdienst} beginnt um zehn Uhr.', 'Ayin saat onda başlıyor.']),
    A('heilig', 'kutsal', 'haylih', ['Der Koran ist ein {heiliges} Buch.', 'Kuran kutsal bir kitap.']),
    N('das', 'Fastenbrechen', '-', 'iftar', 'fastınbrehın', ['Zum {Fastenbrechen} kommt die ganze Familie.', 'İftara bütün aile geliyor.']),
  ],
});

const goc = vocab({
  id: 'b1-k-goc',
  title: 'Göç ve sınır',
  about: 'göç, mülteci, sığınma, sınır, gümrük, güvenlik, tehlike, köken',
  words: [
    N('die', 'Migration', '-', 'göç', 'migratsyoon', ['Viele Menschen kommen durch {Migration} nach Deutschland.', 'Birçok insan göç yoluyla Almanya’ya geliyor.']),
    N('der', 'Flüchtling', 'Flüchtlinge', 'mülteci', 'flühtling', ['Viele {Flüchtlinge} lernen Deutsch.', 'Birçok mülteci Almanca öğreniyor.'], { cat: 'kisi' }),
    N('das', 'Asyl', '-', 'sığınma', 'azüül', ['Er hat {Asyl} beantragt.', 'Sığınma başvurusu yaptı.']),
    N('die', 'Grenze', 'Grenzen', 'sınır', 'grentse', ['Wir fahren über die {Grenze}.', 'Sınırı geçiyoruz.']),
    N('der', 'Zoll', 'Zölle', 'gümrük', 'tsol', ['Beim {Zoll} müssen wir warten.', 'Gümrükte beklememiz gerekiyor.']),
    N('die', 'Sicherheit', 'Sicherheiten', 'güvenlik', 'zihırhayt', ['Die {Sicherheit} der Kinder ist wichtig.', 'Çocukların güvenliği önemli.']),
    N('die', 'Gefahr', 'Gefahren', 'tehlike', 'gefaar', ['Das ist eine große {Gefahr}.', 'Bu büyük bir tehlike.']),
    N('die', 'Herkunft', '-', 'köken', 'heerkunft', ['Die {Herkunft} spielt keine Rolle.', 'Kökenin önemi yok.']),
  ],
});

// ================================================================ Ergänzungen: Grundwortschatz B1
const gorunus2 = vocab({
  id: 'b1-k-gorunus2',
  title: 'Dış görünüş (2)',
  about: 'kırışıklık, çil, bukle, tombul, güçlü, narin, solgun, yara izi, dövme, saç modeli, bakımlı',
  words: [
    N('die', 'Falte', 'Falten', 'kırışıklık', 'falte', ['Mein Opa hat viele {Falten} im Gesicht.', 'Dedemin yüzünde çok kırışıklık var.']),
    N('die', 'Sommersprosse', 'Sommersprossen', 'çil', 'zomırşprose', ['Das Mädchen hat {Sommersprossen}.', 'Kızın çilleri var.']),
    N('die', 'Locke', 'Locken', 'bukle', 'loke', ['Meine Tochter hat lange {Locken}.', 'Kızımın uzun bukleleri var.']),
    A('mollig', 'tombul', 'molih', ['Das Baby ist ein bisschen {mollig}.', 'Bebek biraz tombul.']),
    A('kräftig', 'güçlü, iri yapılı', 'kreftih', ['Mein Bruder ist groß und {kräftig}.', 'Abim uzun boylu ve güçlü.']),
    A('zierlich', 'narin, ufak tefek', 'tsiirlih', ['Meine Schwester ist klein und {zierlich}.', 'Kız kardeşim kısa ve ufak tefek.']),
    A('blass', 'solgun', 'blas', ['Du bist so {blass}! Bist du krank?', 'Çok solgunsun! Hasta mısın?']),
    N('die', 'Narbe', 'Narben', 'yara izi', 'narbe', ['Er hat eine {Narbe} am Arm.', 'Kolunda bir yara izi var.']),
    N('das', 'Tattoo', 'Tattoos', 'dövme', 'tetuu', ['Mein Sohn möchte ein {Tattoo}.', 'Oğlum dövme yaptırmak istiyor.']),
    N('die', 'Frisur', 'Frisuren', 'saç modeli', 'friizuur', ['Du hast eine neue {Frisur}!', 'Yeni bir saç modelin var!']),
    A('gepflegt', 'bakımlı', 'gepfleekt', ['Er ist immer sehr {gepflegt}.', 'O her zaman çok bakımlı.']),
    A('ungepflegt', 'bakımsız', 'ungepfleekt', ['Der Garten ist {ungepflegt}.', 'Bahçe bakımsız.']),
  ],
});

const sekil2 = vocab({
  id: 'b1-k-sekil2',
  title: 'Şekiller ve ölçüler',
  about: 'daire, üçgen, kare, çizgi, yüzey, kenar, derinlik, nesne, metre, santimetre, çap, açı',
  words: [
    N('der', 'Kreis', 'Kreise', 'daire, çember', 'krays', ['Malen Sie einen {Kreis}.', 'Bir daire çizin.'], { em: '⭕' }),
    N('das', 'Dreieck', 'Dreiecke', 'üçgen', 'drayek', ['Ein {Dreieck} hat drei Ecken.', 'Üçgenin üç köşesi vardır.'], { em: '🔺' }),
    N('das', 'Quadrat', 'Quadrate', 'kare', 'kvadraat', ['Der Tisch hat die Form von einem {Quadrat}.', 'Masa kare şeklinde.'], { em: '🟥' }),
    N('die', 'Linie', 'Linien', 'çizgi; hat', 'liinye', ['Zeichnen Sie eine {Linie}.', 'Bir çizgi çizin.']),
    N('die', 'Fläche', 'Flächen', 'yüzey, alan', 'flehe', ['Die {Fläche} der Wohnung ist 80 Quadratmeter.', 'Dairenin alanı 80 metrekare.']),
    N('die', 'Kante', 'Kanten', 'kenar (keskin)', 'kante', ['Die {Kante} vom Tisch ist spitz.', 'Masanın kenarı sivri.']),
    N('die', 'Tiefe', 'Tiefen', 'derinlik', 'tiife', ['Der See hat eine {Tiefe} von zehn Metern.', 'Gölün derinliği on metre.']),
    N('der', 'Gegenstand', 'Gegenstände', 'nesne, eşya', 'geegınştant', ['Auf dem Tisch liegen viele {Gegenstände}.', 'Masanın üstünde birçok eşya var.']),
    N('der', 'Meter', 'Meter', 'metre', 'meetır', ['Der Tisch ist zwei {Meter} lang.', 'Masa iki metre uzunluğunda.']),
    N('der', 'Zentimeter', 'Zentimeter', 'santimetre', 'tsentimeetır', ['Das Baby ist 50 {Zentimeter} groß.', 'Bebek 50 santimetre boyunda.']),
    N('der', 'Durchmesser', 'Durchmesser', 'çap', 'durhmesır', ['Der Kreis hat einen {Durchmesser} von zehn Zentimetern.', 'Dairenin çapı on santimetre.']),
    N('der', 'Winkel', 'Winkel', 'açı; köşe', 'vinkıl', ['Das Dreieck hat drei {Winkel}.', 'Üçgenin üç açısı var.']),
  ],
});

const giyim2 = vocab({
  id: 'b1-k-giyim2',
  title: 'Kumaş ve desen',
  about: 'ipek, desen, çizgili, kareli, puantiyeli, düz renk, kol, yaka, fermuar, düğme, modaya uygun',
  words: [
    N('die', 'Seide', '-', 'ipek', 'zayde', ['Die Bluse ist aus {Seide}.', 'Bluz ipekten.']),
    N('das', 'Muster', 'Muster', 'desen', 'mustır', ['Mir gefällt das {Muster}.', 'Desen hoşuma gidiyor.']),
    A('gestreift', 'çizgili', 'geştrayft', ['Er trägt ein {gestreiftes} Hemd.', 'Çizgili bir gömlek giyiyor.']),
    A('kariert', 'kareli', 'kariirt', ['Der Rock ist {kariert}.', 'Etek kareli.']),
    A('gepunktet', 'puantiyeli', 'gepunktıt', ['Das Kleid ist rot und {gepunktet}.', 'Elbise kırmızı ve puantiyeli.']),
    A('einfarbig', 'düz renk, tek renk', 'aynfarbih', ['Ich mag {einfarbige} Kleidung.', 'Tek renk kıyafetleri severim.']),
    N('der', 'Ärmel', 'Ärmel', 'kol (giyside)', 'ermıl', ['Die {Ärmel} sind zu lang.', 'Kollar fazla uzun.']),
    N('der', 'Kragen', 'Kragen', 'yaka', 'kraagın', ['Der {Kragen} ist schmutzig.', 'Yaka kirli.']),
    N('der', 'Reißverschluss', 'Reißverschlüsse', 'fermuar', 'raysferşlus', ['Der {Reißverschluss} ist kaputt.', 'Fermuar bozuk.']),
    N('der', 'Knopf', 'Knöpfe', 'düğme', 'knopf', ['An der Jacke fehlt ein {Knopf}.', 'Ceketin bir düğmesi eksik.']),
    A('modisch', 'modaya uygun, şık', 'moodiş', ['Meine Tochter ist immer sehr {modisch}.', 'Kızım her zaman çok şık giyinir.']),
    A('altmodisch', 'demode, eski moda', 'altmoodiş', ['Die Hose ist {altmodisch}.', 'Pantolon demode.']),
  ],
});

const cop = vocab({
  id: 'b1-k-cop',
  title: 'Çöp ve geri dönüşüm',
  about: 'çöp ayırma, usulüne göre atmak, konteyner, çöp toplama, hacimli çöp, geri dönüşüm merkezi, organik çöp kutusu',
  words: [
    N('die', 'Mülltrennung', '-', 'çöp ayırma', 'mültrenung', ['In Deutschland ist {Mülltrennung} sehr wichtig.', 'Almanya’da çöp ayırma çok önemli.']),
    V('entsorgen', 'entsorgt', 'hat entsorgt', 'usulüne göre atmak', 'entzorgın', ['Wo kann ich alte Batterien {entsorgen}?', 'Eski pilleri nereye atabilirim?']),
    N('der', 'Container', 'Container', 'konteyner', 'konteenır', ['Die Flaschen kommen in den {Container}.', 'Şişeler konteynere gider.']),
    N('die', 'Müllabfuhr', '-', 'çöp toplama (belediye)', 'mülapfuur', ['Die {Müllabfuhr} kommt am Dienstag.', 'Çöp arabası salı günü geliyor.']),
    N('der', 'Sperrmüll', '-', 'hacimli çöp (eski mobilya vb.)', 'şpermül', ['Das alte Sofa kommt zum {Sperrmüll}.', 'Eski kanepe hacimli çöpe gidiyor.']),
    N('der', 'Recyclinghof', 'Recyclinghöfe', 'geri dönüşüm merkezi', 'risayklinghoof', ['Wir bringen den Fernseher zum {Recyclinghof}.', 'Televizyonu geri dönüşüm merkezine götürüyoruz.']),
    N('die', 'Biotonne', 'Biotonnen', 'organik çöp kutusu', 'biyootone', ['Obst und Gemüse kommen in die {Biotonne}.', 'Meyve ve sebze artıkları organik çöpe gider.']),
    N('der', 'Altglascontainer', 'Altglascontainer', 'cam atık konteyneri', 'altglaaskonteenır', ['Die leeren Flaschen bringe ich zum {Altglascontainer}.', 'Boş şişeleri cam konteynerine götürüyorum.']),
    N('die', 'Pfandflasche', 'Pfandflaschen', 'depozitolu şişe', 'pfantflaşe', ['{Pfandflaschen} bringe ich zurück in den Supermarkt.', 'Depozitolu şişeleri süpermarkete geri götürüyorum.']),
    V('ausmisten', 'mistet aus', 'hat ausgemistet', 'gereksiz eşyaları ayıklamak', 'ausmistın', ['Am Wochenende miste ich den Keller {aus}.', 'Hafta sonu bodrumdaki gereksiz eşyaları ayıklıyorum.']),
  ],
});

const cografya = vocab({
  id: 'b1-k-cografya',
  title: 'Coğrafya',
  about: 'sahil, kıyı, tepe, vadi, çöl, okyanus, bölge, kırsal, kuzeyinde, güneyinde, doğusunda, batısında',
  words: [
    N('die', 'Küste', 'Küsten', 'sahil (deniz kıyısı)', 'küste', ['Wir machen Urlaub an der {Küste}.', 'Sahilde tatil yapıyoruz.']),
    N('das', 'Ufer', 'Ufer', 'kıyı (göl, nehir)', 'uufır', ['Wir sitzen am {Ufer} vom See.', 'Göl kıyısında oturuyoruz.']),
    N('der', 'Hügel', 'Hügel', 'tepe', 'hüügıl', ['Das Haus steht auf einem {Hügel}.', 'Ev bir tepenin üstünde.']),
    N('das', 'Tal', 'Täler', 'vadi', 'taal', ['Das Dorf liegt in einem {Tal}.', 'Köy bir vadide.']),
    N('die', 'Wüste', 'Wüsten', 'çöl', 'vüüste', ['In der {Wüste} regnet es selten.', 'Çölde nadiren yağmur yağar.'], { em: '🏜️' }),
    N('der', 'Ozean', 'Ozeane', 'okyanus', 'ootseaan', ['Das Schiff fährt über den {Ozean}.', 'Gemi okyanusu aşıyor.']),
    N('die', 'Region', 'Regionen', 'bölge', 'regyoon', ['In der {Region} gibt es viel Wald.', 'Bölgede çok orman var.']),
    A('ländlich', 'kırsal', 'lentlih', ['Wir wohnen sehr {ländlich}.', 'Çok kırsal bir yerde oturuyoruz.']),
    A('nördlich', 'kuzeyinde', 'nördlih', ['Hamburg liegt {nördlich} von Köln.', 'Hamburg Köln’ün kuzeyinde.']),
    A('südlich', 'güneyinde', 'züütlih', ['München liegt {südlich} von Frankfurt.', 'Münih Frankfurt’un güneyinde.']),
    A('östlich', 'doğusunda', 'östlih', ['Berlin liegt {östlich} von Hamburg.', 'Berlin Hamburg’un doğusunda.']),
    A('westlich', 'batısında', 'vestlih', ['Köln liegt {westlich} von Berlin.', 'Köln Berlin’in batısında.']),
  ],
});

const fiil2 = vocab({
  id: 'b1-k-fiil2',
  title: 'Önemli fiiller (B1-2)',
  about: 'çözmek, gerçekleşmek, netleştirmek, azaltmak, yıkmak, seçmek, halletmek, büyütmek, küçültmek, tercih etmek',
  words: [
    V('lösen', 'löst', 'hat gelöst', 'çözmek', 'löözın', ['Wir {lösen} das Problem zusammen.', 'Sorunu birlikte çözüyoruz.']),
    V('stattfinden', 'findet statt', 'hat stattgefunden', 'gerçekleşmek, yapılmak', 'ştatfindın', ['Das Fest findet im Park {statt}.', 'Şenlik parkta yapılıyor.']),
    V('klären', 'klärt', 'hat geklärt', 'netleştirmek, açıklığa kavuşturmak', 'kleerın', ['Wir müssen das mit dem Chef {klären}.', 'Bunu şefle netleştirmemiz lazım.']),
    V('reduzieren', 'reduziert', 'hat reduziert', 'azaltmak; indirmek', 'redutsiirın', ['Der Supermarkt {reduziert} die Preise.', 'Süpermarket fiyatları indiriyor.']),
    V('zerstören', 'zerstört', 'hat zerstört', 'yıkmak, tahrip etmek', 'tserştöörın', ['Der Sturm {zerstört} viele Häuser.', 'Fırtına birçok evi yıkıyor.']),
    V('auswählen', 'wählt aus', 'hat ausgewählt', 'seçmek (aralarından)', 'ausveelın', ['Bitte wählen Sie eine Farbe {aus}.', 'Lütfen bir renk seçin.']),
    V('regeln', 'regelt', 'hat geregelt', 'halletmek, düzenlemek', 'reegıln', ['Ich {regle} das für dich.', 'Bunu senin için hallederim.']),
    V('vergrößern', 'vergrößert', 'hat vergrößert', 'büyütmek', 'fergröösırn', ['Kannst du das Foto {vergrößern}?', 'Fotoğrafı büyütebilir misin?']),
    V('verkleinern', 'verkleinert', 'hat verkleinert', 'küçültmek', 'ferklaynırn', ['Die Firma {verkleinert} das Büro.', 'Şirket ofisi küçültüyor.']),
    V('bevorzugen', 'bevorzugt', 'hat bevorzugt', 'tercih etmek', 'befoortsuugın', ['Ich {bevorzuge} Tee.', 'Çayı tercih ederim.']),
    V('berechnen', 'berechnet', 'hat berechnet', 'hesaplamak', 'berehnın', ['Ich {berechne} die Kosten.', 'Masrafları hesaplıyorum.']),
    V('entfernen', 'entfernt', 'hat entfernt', 'çıkarmak, gidermek', 'entfernın', ['Wie kann ich den Fleck {entfernen}?', 'Lekeyi nasıl çıkarabilirim?']),
  ],
});

const yarisma = vocab({
  id: 'b1-k-yarisma',
  title: 'Spor müsabakaları',
  about: 'yarışma, şampiyona, turnuva, hakem, galibiyet, yenilgi, kazanan, kaybeden, berabere, gol, devre, rakip',
  words: [
    N('der', 'Wettkampf', 'Wettkämpfe', 'yarışma (spor)', 'vetkampf', ['Am Samstag hat mein Sohn einen {Wettkampf}.', 'Cumartesi günü oğlumun bir yarışması var.']),
    N('die', 'Meisterschaft', 'Meisterschaften', 'şampiyona', 'maystırşaft', ['Unsere Mannschaft hat die {Meisterschaft} gewonnen.', 'Takımımız şampiyonayı kazandı.']),
    N('das', 'Turnier', 'Turniere', 'turnuva', 'turniir', ['Im Sommer gibt es ein {Turnier} für Kinder.', 'Yazın çocuklar için bir turnuva var.']),
    N('der', 'Schiedsrichter', 'Schiedsrichter', 'hakem', 'şiitsrihtır', ['Der {Schiedsrichter} war nicht gut.', 'Hakem iyi değildi.'], { cat: 'kisi' }),
    N('der', 'Sieg', 'Siege', 'galibiyet, zafer', 'ziik', ['Wir feiern den {Sieg}!', 'Galibiyeti kutluyoruz!'], { em: '🏆' }),
    N('die', 'Niederlage', 'Niederlagen', 'yenilgi', 'niidırlaage', ['Nach der {Niederlage} sind alle traurig.', 'Yenilgiden sonra herkes üzgün.']),
    N('der', 'Sieger', 'Sieger', 'kazanan', 'ziigır', ['Der {Sieger} bekommt einen Preis.', 'Kazanan bir ödül alıyor.'], { cat: 'kisi' }),
    N('der', 'Verlierer', 'Verlierer', 'kaybeden', 'ferliirır', ['Der {Verlierer} ist traurig.', 'Kaybeden üzgün.'], { cat: 'kisi' }),
    A('unentschieden', 'berabere', 'unentşiidın', ['Das Spiel ist {unentschieden}.', 'Maç berabere.']),
    N('das', 'Tor', 'Tore', 'gol; kale; büyük kapı', 'toor', ['Unsere Mannschaft macht ein {Tor}!', 'Takımımız gol atıyor!']),
    N('die', 'Halbzeit', 'Halbzeiten', 'devre (maçta)', 'halptsayt', ['In der {Halbzeit} trinken die Spieler Wasser.', 'Devre arasında oyuncular su içiyor.']),
    N('der', 'Gegner', 'Gegner', 'rakip', 'geegnır', ['Der {Gegner} ist sehr stark.', 'Rakip çok güçlü.'], { cat: 'kisi' }),
  ],
});

const belirti = vocab({
  id: 'b1-k-belirti',
  title: 'Hastalık belirtileri',
  about: 'baş dönmesi, mide bulantısı, kusmak, ishal, kabızlık, kızarıklık, kaşınmak, kırık, burkulmuş, şişmiş',
  words: [
    N('der', 'Schwindel', '-', 'baş dönmesi', 'şvindıl', ['Ich habe {Schwindel} und Kopfschmerzen.', 'Başım dönüyor ve ağrıyor.']),
    A('schwindlig', 'başı dönen', 'şvindlih', ['Mir ist {schwindlig}.', 'Başım dönüyor.']),
    N('die', 'Übelkeit', '-', 'mide bulantısı', 'üübılkayt', ['Seit gestern habe ich {Übelkeit}.', 'Dünden beri midem bulanıyor.']),
    A('übel', 'midesi bulanan; kötü', 'üübıl', ['Mir ist {übel}.', 'Midem bulanıyor.']),
    V('sich übergeben', 'übergibt sich', 'hat sich übergeben', 'kusmak', 'zih üübırgeebın', ['Das Kind {übergibt} sich.', 'Çocuk kusuyor.']),
    N('der', 'Durchfall', '-', 'ishal', 'durhfal', ['Das Baby hat {Durchfall}.', 'Bebeğin ishali var.']),
    N('die', 'Verstopfung', 'Verstopfungen', 'kabızlık', 'ferştopfung', ['Gegen {Verstopfung} hilft viel Wasser.', 'Kabızlığa karşı bol su iyi gelir.']),
    N('der', 'Ausschlag', 'Ausschläge', 'kızarıklık (ciltte)', 'ausşlaak', ['Das Kind hat einen {Ausschlag} am Bauch.', 'Çocuğun karnında kızarıklık var.']),
    V('jucken', 'juckt', 'hat gejuckt', 'kaşınmak', 'yukın', ['Mein Arm {juckt}.', 'Kolum kaşınıyor.']),
    A('gebrochen', 'kırık', 'gebrohın', ['Sein Bein ist {gebrochen}.', 'Bacağı kırık.']),
    A('verstaucht', 'burkulmuş', 'ferştauht', ['Mein Fuß ist {verstaucht}.', 'Ayağım burkuldu.']),
    A('geschwollen', 'şişmiş', 'geşvolın', ['Mein Knie ist {geschwollen}.', 'Dizim şişmiş.']),
  ],
});

const ofis = vocab({
  id: 'b1-k-ofis',
  title: 'Büro malzemeleri',
  about: 'taramak, yazıcıdan çıkarmak, klasör, dosyalamak, fotokopi makinesi, delgeç, zımba, ataş, zarf, dahili numara',
  words: [
    V('scannen', 'scannt', 'hat gescannt', 'taramak (tarayıcıyla)', 'skenın', ['Können Sie die Rechnung {scannen}?', 'Faturayı tarayabilir misiniz?']),
    V('ausdrucken', 'druckt aus', 'hat ausgedruckt', 'yazıcıdan çıkarmak', 'ausdrukın', ['Ich drucke die Fahrkarte {aus}.', 'Bileti yazıcıdan çıkarıyorum.']),
    N('der', 'Ordner', 'Ordner', 'klasör', 'ordnır', ['Die Rechnungen sind im {Ordner}.', 'Faturalar klasörde.'], { em: '🗂️' }),
    V('ablegen', 'legt ab', 'hat abgelegt', 'dosyalamak; bırakmak', 'apleegın', ['Bitte legen Sie die Briefe im Ordner {ab}.', 'Lütfen mektupları klasöre dosyalayın.']),
    N('die', 'Akte', 'Akten', 'dosya (resmî)', 'akte', ['Ihre {Akte} liegt beim Chef.', 'Dosyanız şefte.'], { em: '📁' }),
    N('der', 'Kopierer', 'Kopierer', 'fotokopi makinesi', 'kopiirır', ['Der {Kopierer} ist schon wieder kaputt.', 'Fotokopi makinesi yine bozuk.']),
    N('der', 'Locher', 'Locher', 'delgeç', 'lohır', ['Wo ist der {Locher}?', 'Delgeç nerede?']),
    N('der', 'Hefter', 'Hefter', 'zımba', 'heftır', ['Der {Hefter} ist leer.', 'Zımba bitti.']),
    N('die', 'Büroklammer', 'Büroklammern', 'ataş', 'büürooklamır', ['Ich brauche eine {Büroklammer}.', 'Bir ataşa ihtiyacım var.'], { em: '📎' }),
    N('der', 'Briefumschlag', 'Briefumschläge', 'zarf (mektup)', 'briifumşlaak', ['Der Brief ist im {Briefumschlag}.', 'Mektup zarfın içinde.']),
    N('die', 'Durchwahl', 'Durchwahlen', 'dahili numara', 'durhvaal', ['Meine {Durchwahl} ist 245.', 'Dahili numaram 245.']),
    N('der', 'Rückruf', 'Rückrufe', 'geri arama', 'rükruuf', ['Ich warte auf Ihren {Rückruf}.', 'Geri aramanızı bekliyorum.']),
  ],
});

const devlet = vocab({
  id: 'b1-k-devlet',
  title: 'Devlet ve siyaset',
  about: 'cumhurbaşkanı, meclis, politikacı, uluslararası, ulusal, millet, AB, vatandaş, belediye idaresi',
  words: [
    N('der', 'Präsident', 'Präsidenten', 'cumhurbaşkanı, başkan', 'prezident', ['Der {Präsident} besucht Deutschland.', 'Cumhurbaşkanı Almanya’yı ziyaret ediyor.'], { cat: 'kisi' }),
    N('das', 'Parlament', 'Parlamente', 'meclis, parlamento', 'parlament', ['Das {Parlament} ist in Berlin.', 'Meclis Berlin’de.']),
    N('der', 'Politiker', 'Politiker', 'politikacı', 'politikır', ['Viele {Politiker} kommen zum Fest.', 'Birçok politikacı şenliğe geliyor.'], { cat: 'meslek' }),
    A('international', 'uluslararası', 'internatsyonaal', ['Das ist eine {internationale} Firma.', 'Bu uluslararası bir şirket.']),
    A('national', 'ulusal', 'natsyonaal', ['Heute ist ein {nationaler} Feiertag.', 'Bugün ulusal bayram.']),
    N('die', 'Nation', 'Nationen', 'millet, ulus', 'natsyoon', ['Viele {Nationen} arbeiten zusammen.', 'Birçok ulus birlikte çalışıyor.']),
    N('die', 'EU', '-', 'Avrupa Birliği (AB)', 'ee-uu', ['Deutschland ist in der {EU}.', 'Almanya AB’de.']),
    N('der', 'Staatsbürger', 'Staatsbürger', 'vatandaş (bir devletin)', 'ştaatsbürgır', ['Alle {Staatsbürger} dürfen wählen.', 'Bütün vatandaşlar oy kullanabilir.'], { cat: 'kisi' }),
    N('die', 'Stadtverwaltung', 'Stadtverwaltungen', 'belediye idaresi', 'ştatfervaltung', ['Die {Stadtverwaltung} ist im Rathaus.', 'Belediye idaresi belediye binasında.']),
  ],
});

/** Wortschatz-Lektionen je Kapitel-ID. */
export const B1_KELIME: Record<string, Lesson[]> = {
  'b1-1': [zaman, plan, hayvan],
  'b1-2': [sebep, baglac],
  'b1-3': [rica, duygu],
  'b1-4': [karakter1, karakter2, gorunus, gorunus2, konut],
  'b1-5': [malzeme, sekil, sekil2, giyim2],
  'b1-6': [uretim, cevre, cop, cihaz, cografya],
  'b1-7': [edatli, fiil, fiil2, gonullu, yarisma],
  'b1-8': [tartisma, degerlendirme, durum, kalip],
  'b1-9': [yazisma, formular],
  'b1-10': [hastane, sigorta, organ, belirti],
  'b1-11': [meslekB1, para, resmi, ofis],
  'b1-12': [toplum, devlet, medya, gelenek, din, goc],
};
