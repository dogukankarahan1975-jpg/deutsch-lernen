// B2 – Wortschatz-Lektionen („Kelime hazinesi“), je Kapitel am Ende angehängt.
// Ziel: rund 4 000 Wörter bis Ende B2 – Bindewörter, Amtssprache, Arbeit und Wirtschaft,
// Gesundheit, Gesellschaft, Technik, Umwelt, Politik, Medien, Argumentieren und Kultur.
import type { Lesson } from '../../types';
import { A, D, N, O, P, V, vocab } from '../../vocab';

// ================================================================ Kapitel 1: Karmaşık cümleler
const baglac1 = vocab({
  id: 'b2-k-baglac1',
  title: 'Bağlayıcı kelimeler (1)',
  about: 'yine de, bu nedenle, buna göre, ayrıca, buna karşın, oysa',
  words: [
    D('dennoch', 'yine de', 'denoh', ['Es regnet, {dennoch} gehen wir spazieren.', 'Yağmur yağıyor, yine de yürüyüşe çıkıyoruz.']),
    D('infolgedessen', 'bunun sonucunda', 'infolgedesın', ['Es gab einen Unfall, {infolgedessen} gab es einen Stau.', 'Bir kaza oldu, bunun sonucunda trafik sıkışıklığı oluştu.']),
    D('daher', 'bu nedenle', 'daaheer', ['Ich bin krank, {daher} bleibe ich zu Hause.', 'Hastayım, bu nedenle evde kalıyorum.']),
    D('demnach', 'buna göre', 'deemnaah', ['Der Zug hat Verspätung, {demnach} kommen wir später an.', 'Tren rötarlı, buna göre daha geç varacağız.']),
    D('somit', 'böylece, dolayısıyla', 'zoomit', ['Alle Unterlagen sind da, {somit} ist der Antrag vollständig.', 'Bütün belgeler tamam, böylece başvuru eksiksiz.']),
    D('zudem', 'üstelik', 'tsudeem', ['Die Wohnung ist zentral, {zudem} ist sie günstig.', 'Daire merkezi, üstelik uygun fiyatlı.']),
    D('ferner', 'bunun yanı sıra', 'fernır', ['Wir brauchen Ihren Pass und {ferner} ein Foto.', 'Pasaportunuza ve bunun yanı sıra bir fotoğrafa ihtiyacımız var.']),
    P('darüber hinaus', 'bunun ötesinde, ayrıca', 'daarüübır hinaus', ['Er spricht Deutsch, {darüber hinaus} auch Englisch.', 'Almanca konuşuyor, ayrıca İngilizce de.']),
    D('hingegen', 'buna karşın, ise', 'hingeegın', ['Mein Mann mag Fleisch, ich {hingegen} esse vegetarisch.', 'Kocam eti sever, ben ise vejetaryenim.']),
    O('wohingegen', 'oysa, -iken', 'voohingeegın', ['Ich trinke Tee, {wohingegen} mein Mann Kaffee trinkt.', 'Ben çay içerim, oysa kocam kahve içer.']),
    D('insofern', 'bu bakımdan', 'inzoofern', ['Er hat viel Erfahrung, {insofern} ist er der richtige Mann.', 'Çok tecrübesi var, bu bakımdan doğru kişi o.']),
    D('nichtsdestotrotz', 'buna rağmen', 'nihtsdestootrots', ['Die Prüfung war schwer, {nichtsdestotrotz} habe ich bestanden.', 'Sınav zordu, buna rağmen geçtim.']),
  ],
});

const baglac2 = vocab({
  id: 'b2-k-baglac2',
  title: 'Bağlayıcı kelimeler (2)',
  about: '… olmadıkça, … şartıyla, … yerine, bu yüzden, … kadarıyla, ya da',
  words: [
    P('es sei denn', '… olmadıkça', 'es zay den', ['Wir gehen spazieren, {es sei denn}, es regnet.', 'Yağmur yağmadıkça yürüyüşe çıkıyoruz.']),
    P('vorausgesetzt', '… şartıyla', 'foorausgezetst', ['Ich komme mit, {vorausgesetzt}, ich habe Zeit.', 'Vaktim olması şartıyla geliyorum.']),
    O('anstatt', '… yerine', 'anştat', ['Er schläft, {anstatt} zu arbeiten.', 'Çalışacağı yerde uyuyor.']),
    O('weshalb', 'bu yüzden; neden', 'veshalp', ['Der Bus kam nicht, {weshalb} ich zu spät war.', 'Otobüs gelmedi, bu yüzden geç kaldım.']),
    O('wodurch', 'bu sayede, bu yüzden', 'voodurh', ['Er hat viel gelernt, {wodurch} er die Prüfung bestanden hat.', 'Çok çalıştı, bu sayede sınavı geçti.']),
    O('soweit', '… kadarıyla', 'zoovayt', ['Er kommt morgen, {soweit} ich weiß.', 'Bildiğim kadarıyla yarın geliyor.']),
    O('sowie', 've ayrıca', 'zoovii', ['Bitte bringen Sie den Pass {sowie} ein Foto mit.', 'Lütfen pasaportu ve bir fotoğrafı da getirin.']),
    O('beziehungsweise', 'ya da (kısaca: bzw.)', 'betsiiungsvayze', ['Das kostet zehn {beziehungsweise} zwölf Euro.', 'Bu on ya da on iki euro tutuyor.'], { forms: ['bzw.'] }),
  ],
});

const zaman1 = vocab({
  id: 'b2-k-zaman1',
  title: 'Zaman zarfları (B2-1)',
  about: 'şimdiye dek, o zamandan beri, ardından, geçici, kalıcı, çoktan, yavaş yavaş',
  words: [
    D('bislang', 'şimdiye dek', 'bislang', ['Es gibt {bislang} keine Antwort.', 'Şimdiye dek bir cevap yok.']),
    D('seither', 'o zamandan beri', 'zayheer', ['Ich bin 2010 umgezogen und wohne {seither} in Köln.', '2010’da taşındım ve o zamandan beri Köln’de oturuyorum.']),
    D('zuvor', 'daha önce', 'tsufoor', ['Ich habe ihn nie {zuvor} gesehen.', 'Onu daha önce hiç görmedim.']),
    D('anschließend', 'ardından', 'anşliisınt', ['Wir essen und gehen {anschließend} spazieren.', 'Yemek yiyip ardından yürüyüşe çıkıyoruz.']),
    A('vorübergehend', 'geçici', 'foorüübırgeeınt', ['Das Geschäft ist {vorübergehend} geschlossen.', 'Dükkân geçici olarak kapalı.']),
    A('dauerhaft', 'kalıcı', 'dauırhaft', ['Wir suchen eine {dauerhafte} Lösung.', 'Kalıcı bir çözüm arıyoruz.']),
    D('zeitweise', 'zaman zaman', 'tsaytvayze', ['Die Straße ist {zeitweise} gesperrt.', 'Yol zaman zaman kapalı.']),
    A('frühzeitig', 'erkenden, zamanında', 'früütsaytih', ['Bitte melden Sie sich {frühzeitig} an.', 'Lütfen erkenden kaydolun.']),
    D('längst', 'çoktan', 'lengst', ['Das weiß ich {längst}.', 'Bunu çoktan biliyorum.']),
    D('kaum', 'neredeyse hiç', 'kaum', ['Ich habe {kaum} geschlafen.', 'Neredeyse hiç uyumadım.']),
    D('gelegentlich', 'ara sıra', 'geleegıntlih', ['Wir gehen {gelegentlich} ins Kino.', 'Ara sıra sinemaya gideriz.']),
    D('allmählich', 'yavaş yavaş', 'almeelih', ['Es wird {allmählich} dunkel.', 'Yavaş yavaş hava kararıyor.']),
  ],
});

const zaman2 = vocab({
  id: 'b2-k-zaman2',
  title: 'Zaman zarfları (B2-2)',
  about: 'başlangıçta, eskiden, bundan sonra, daima, çoktan, hemen, şimdilik',
  words: [
    A('ursprünglich', 'başlangıçta, aslında', 'uurşprünklih', ['Wir wollten {ursprünglich} am Montag fahren.', 'Başlangıçta pazartesi gitmek istiyorduk.']),
    D('ehemals', 'eskiden', 'eeemaals', ['Hier war {ehemals} eine Schule.', 'Burada eskiden bir okul vardı.']),
    A('künftig', 'bundan sonra, gelecekte', 'künftih', ['Der Kurs beginnt {künftig} um neun Uhr.', 'Kurs bundan sonra saat dokuzda başlıyor.']),
    D('stets', 'daima', 'şteets', ['Er ist {stets} pünktlich.', 'O daima dakiktir.']),
    D('jeweils', 'her biri', 'yeevayls', ['Die Kinder bekommen {jeweils} zwei Euro.', 'Çocukların her biri iki euro alıyor.']),
    D('bereits', 'çoktan, zaten', 'beravts', ['Der Zug ist {bereits} abgefahren.', 'Tren çoktan kalktı.']),
    A('unmittelbar', 'hemen, doğrudan', 'unmitılbaar', ['Die Haltestelle ist {unmittelbar} vor dem Haus.', 'Durak hemen evin önünde.']),
    D('vorerst', 'şimdilik', 'foorerst', ['Wir bleiben {vorerst} hier.', 'Şimdilik burada kalıyoruz.']),
    D('bisweilen', 'bazen (yazı dilinde)', 'bisvaylın', ['Er ist {bisweilen} etwas langsam.', 'O bazen biraz yavaştır.']),
  ],
});

// ================================================================ Kapitel 2: Resmî dil
const resmi1 = vocab({
  id: 'b2-k-resmi1',
  title: 'Resmî dil (1)',
  about: 'idare, yönetmelik, kural, itiraz, tasdik, vekâletname, dosya memuru',
  words: [
    N('die', 'Verwaltung', 'Verwaltungen', 'idare, yönetim', 'fervaltung', ['Die {Verwaltung} ist im zweiten Stock.', 'İdare ikinci katta.']),
    N('die', 'Verordnung', 'Verordnungen', 'yönetmelik', 'ferordnung', ['Nach der neuen {Verordnung} ist das verboten.', 'Yeni yönetmeliğe göre bu yasak.']),
    N('die', 'Vorschrift', 'Vorschriften', 'kural, talimat', 'foorşrift', ['Das ist {Vorschrift}.', 'Bu kural.']),
    N('die', 'Regelung', 'Regelungen', 'düzenleme', 'reegılung', ['Ab Januar gibt es eine neue {Regelung}.', 'Ocaktan itibaren yeni bir düzenleme var.']),
    N('die', 'Bestimmung', 'Bestimmungen', 'hüküm, madde', 'beştimung', ['Bitte lesen Sie die {Bestimmungen} im Vertrag.', 'Lütfen sözleşmedeki hükümleri okuyun.']),
    N('der', 'Einspruch', 'Einsprüche', 'itiraz', 'aynşpruh', ['Gegen den Bescheid lege ich {Einspruch} ein.', 'Karara itiraz ediyorum.']),
    N('die', 'Beglaubigung', 'Beglaubigungen', 'tasdik, onay (noter)', 'beglaubigung', ['Für die {Beglaubigung} bezahlen Sie zehn Euro.', 'Tasdik için on euro ödüyorsunuz.']),
    V('beglaubigen', 'beglaubigt', 'hat beglaubigt', 'tasdik etmek', 'beglaubigın', ['Die Kopie muss {beglaubigt} werden.', 'Fotokopinin tasdik edilmesi gerekiyor.']),
    N('die', 'Vollmacht', 'Vollmachten', 'vekâletname', 'folmaht', ['Mein Sohn hat eine {Vollmacht} für mich.', 'Oğlumun benim için vekâletnamesi var.']),
    N('die', 'Zuständigkeit', 'Zuständigkeiten', 'yetki alanı', 'tsuuştendihkayt', ['Das liegt nicht in meiner {Zuständigkeit}.', 'Bu benim yetki alanımda değil.']),
    N('der', 'Sachbearbeiter', 'Sachbearbeiter', 'dosya memuru', 'zahbearbaytır', ['Der {Sachbearbeiter} ruft Sie zurück.', 'Dosya memuru sizi geri arayacak.'], { cat: 'meslek' }),
    N('die', 'Sachbearbeiterin', 'Sachbearbeiterinnen', 'dosya memuru (kadın)', 'zahbearbaytırin', ['Die {Sachbearbeiterin} ist heute nicht da.', 'Dosya memuru bugün yok.'], { cat: 'meslek' }),
  ],
});

const resmi2 = vocab({
  id: 'b2-k-resmi2',
  title: 'Resmî dil (2)',
  about: 'başvuru sahibi, ibraz etmek, belge düzenlemek, süre uzatımı, vergi beyannamesi',
  words: [
    N('der', 'Antragsteller', 'Antragsteller', 'başvuru sahibi', 'antraakştelır', ['Der {Antragsteller} muss persönlich kommen.', 'Başvuru sahibinin şahsen gelmesi gerekiyor.'], { cat: 'kisi' }),
    V('vorlegen', 'legt vor', 'hat vorgelegt', 'ibraz etmek, sunmak', 'foorleegın', ['Bitte legen Sie Ihren Ausweis {vor}.', 'Lütfen kimliğinizi ibraz edin.']),
    V('ausstellen', 'stellt aus', 'hat ausgestellt', 'düzenlemek (belge)', 'ausştelın', ['Das Amt stellt einen neuen Pass {aus}.', 'Daire yeni bir pasaport düzenliyor.']),
    N('die', 'Verlängerung', 'Verlängerungen', 'uzatma', 'ferlengırung', ['Ich beantrage eine {Verlängerung}.', 'Uzatma için başvuruyorum.']),
    N('die', 'Fristverlängerung', 'Fristverlängerungen', 'süre uzatımı', 'fristferlengırung', ['Kann ich eine {Fristverlängerung} bekommen?', 'Süre uzatımı alabilir miyim?']),
    N('das', 'Standesamt', 'Standesämter', 'nikâh dairesi, nüfus dairesi', 'ştandısamt', ['Wir heiraten im {Standesamt}.', 'Nikâh dairesinde evleniyoruz.'], { cat: 'yer' }),
    N('das', 'Finanzamt', 'Finanzämter', 'vergi dairesi', 'finantsamt', ['Das {Finanzamt} hat mir einen Brief geschickt.', 'Vergi dairesi bana bir mektup gönderdi.'], { cat: 'yer' }),
    N('die', 'Steuererklärung', 'Steuererklärungen', 'vergi beyannamesi', 'ştoyırerkleerung', ['Ich mache meine {Steuererklärung}.', 'Vergi beyannamemi hazırlıyorum.']),
    N('das', 'Ordnungsamt', 'Ordnungsämter', 'zabıta müdürlüğü', 'ordnungsamt', ['Ich rufe das {Ordnungsamt} an.', 'Zabıtayı arıyorum.'], { cat: 'yer' }),
  ],
});

const edat = vocab({
  id: 'b2-k-edat',
  after: 'b2-praep-genitiv',
  title: 'Resmî edatlar',
  about: '… sonucunda, … ile ilgili, … yoluyla, … amacıyla, … içinde, … sayesinde',
  words: [
    O('infolge', '… sonucunda', 'infolge', ['Es gab {infolge} des Unfalls einen Stau.', 'Kaza sonucunda trafik sıkışıklığı oldu.']),
    O('hinsichtlich', '… ile ilgili', 'hinzihtlih', ['Ich habe eine Frage {hinsichtlich} der Rechnung.', 'Faturayla ilgili bir sorum var.']),
    O('mittels', '… yoluyla', 'mitıls', ['Sie können {mittels} Überweisung bezahlen.', 'Havale yoluyla ödeyebilirsiniz.']),
    O('zwecks', '… amacıyla', 'tsveks', ['Ich rufe {zwecks} eines Termins an.', 'Bir randevu almak amacıyla arıyorum.']),
    O('anlässlich', '… vesilesiyle', 'anleslih', ['Es gibt {anlässlich} des Festes Kuchen.', 'Şenlik vesilesiyle pasta var.']),
    O('angesichts', '… göz önüne alındığında', 'angezihts', ['Wir bleiben {angesichts} des Wetters zu Hause.', 'Havayı göz önüne alarak evde kalıyoruz.']),
    O('innerhalb', '… içinde', 'inırhalp', ['Bitte antworten Sie {innerhalb} einer Woche.', 'Lütfen bir hafta içinde cevap verin.']),
    O('oberhalb', '… yukarısında', 'oobırhalp', ['Das Dorf liegt {oberhalb} des Sees.', 'Köy gölün yukarısında.']),
    O('unterhalb', '… aşağısında', 'untırhalp', ['Der Parkplatz ist {unterhalb} der Kirche.', 'Otopark kilisenin aşağısında.']),
    O('anhand', '… yardımıyla', 'anhant', ['Wir lernen {anhand} von Beispielen.', 'Örneklerle öğreniyoruz.']),
    O('seitens', '… tarafından', 'zaytıns', ['Es gibt {seitens} der Firma keine Antwort.', 'Firma tarafından bir cevap yok.']),
    O('dank', '… sayesinde', 'dank', ['Ich habe es {dank} deiner Hilfe geschafft.', 'Senin yardımın sayesinde başardım.']),
  ],
  notes: [
    {
      title: 'Genitiv ile edatlar',
      text: ['Resmî dilde birçok edattan sonra **Genitiv** gelir: **des** Unfalls, **der** Rechnung.'],
      examples: [
        { de: '{infolge} des Unfalls', tr: 'kaza sonucunda' },
        { de: '{innerhalb} einer Woche', tr: 'bir hafta içinde' },
        { de: '{hinsichtlich} der Rechnung', tr: 'faturayla ilgili' },
      ],
    },
  ],
});

const kalip1 = vocab({
  id: 'b2-k-kalip1',
  title: 'İsim-fiil kalıpları (1)',
  about: 'söz konusu olmak, ifade etmek, göz önünde bulundurmak, görüş bildirmek, önlem almak',
  words: [
    P('in Frage kommen', 'söz konusu olmak', 'in fraage komın', ['Das kommt nicht in {Frage}!', 'Bu söz konusu bile olamaz!']),
    P('zum Ausdruck bringen', 'ifade etmek', 'tsum ausdruk bringın', ['Er bringt seine Freude zum {Ausdruck}.', 'Sevincini ifade ediyor.']),
    P('in Betracht ziehen', 'göz önünde bulundurmak', 'in betraht tsiiın', ['Wir ziehen alle Möglichkeiten in {Betracht}.', 'Bütün olasılıkları göz önünde bulunduruyoruz.']),
    P('Stellung nehmen', 'görüş bildirmek', 'ştelung neemın', ['Bitte nehmen Sie {Stellung} zu dem Problem.', 'Lütfen sorun hakkında görüş bildirin.']),
    P('Kritik üben', 'eleştirmek (resmî)', 'kritiik üübın', ['Viele Leute üben {Kritik} an dem Plan.', 'Birçok insan planı eleştiriyor.']),
    P('Maßnahmen ergreifen', 'önlem almak', 'maasnaamın ergrayfın', ['Die Stadt muss {Maßnahmen} ergreifen.', 'Şehir önlem almak zorunda.']),
    P('Bescheid geben', 'haber vermek', 'beşayt geebın', ['Bitte geben Sie mir {Bescheid}.', 'Lütfen bana haber verin.']),
    P('eine Rolle spielen', 'rol oynamak, önemli olmak', 'ayne role şpiilın', ['Das Alter spielt eine große {Rolle}.', 'Yaş büyük bir rol oynuyor.']),
    P('Abschied nehmen', 'vedalaşmak', 'apşiit neemın', ['Wir nehmen {Abschied} von unseren Kollegen.', 'İş arkadaşlarımızla vedalaşıyoruz.']),
    P('Einfluss nehmen', 'etkilemek', 'aynflus neemın', ['Die Eltern nehmen {Einfluss} auf die Kinder.', 'Ebeveynler çocukları etkiliyor.']),
  ],
  notes: [
    {
      title: 'İsim + fiil = bir anlam',
      text: [
        'Resmî dilde bazı isimler belli fiillerle birlikte kullanılır. Bunları bir bütün olarak öğren.',
        'Alıştırmalarda eksik olan genellikle **isim**dir: Das kommt nicht in ___ → **Frage**.',
      ],
      examples: [
        { de: 'Stellung {nehmen}', tr: 'görüş bildirmek' },
        { de: 'zum Ausdruck {bringen}', tr: 'ifade etmek' },
      ],
    },
  ],
});

const kalip2 = vocab({
  id: 'b2-k-kalip2',
  title: 'İsim-fiil kalıpları (2)',
  about: 'bağlantılı olmak, gündeme getirmek, önem vermek, atıfta bulunmak, sağlamak, çözüm bulmak',
  words: [
    P('in Verbindung stehen', 'bağlantılı olmak', 'in ferbindung ştee-ın', ['Die zwei Probleme stehen in {Verbindung}.', 'İki sorun birbiriyle bağlantılı.']),
    P('zur Sprache bringen', 'gündeme getirmek', 'tsuur şpraahe bringın', ['Ich bringe das Thema zur {Sprache}.', 'Konuyu gündeme getiriyorum.']),
    P('Hilfe leisten', 'yardım sağlamak', 'hilfe laystın', ['Die Ärzte leisten schnelle {Hilfe}.', 'Doktorlar hızlı yardım sağlıyor.']),
    P('Wert legen auf', 'önem vermek', 'veert leegın auf', ['Wir legen {Wert} auf gute Qualität.', 'İyi kaliteye önem veriyoruz.']),
    P('Bezug nehmen auf', 'atıfta bulunmak', 'betsuuk neemın auf', ['Ich nehme {Bezug} auf Ihren Brief.', 'Mektubunuza atıfta bulunuyorum.']),
    P('in Ordnung bringen', 'yoluna koymak, düzeltmek', 'in ordnung bringın', ['Ich bringe das wieder in {Ordnung}.', 'Bunu tekrar yoluna koyarım.']),
    P('zur Verfügung stellen', 'sağlamak, kullanıma sunmak', 'tsuur ferfüügung ştelın', ['Die Firma stellt uns ein Auto zur {Verfügung}.', 'Firma bize bir araba sağlıyor.']),
    P('eine Lösung finden', 'çözüm bulmak', 'ayne löözung findın', ['Wir müssen eine {Lösung} finden.', 'Bir çözüm bulmalıyız.']),
    P('eine Frage stellen', 'soru sormak', 'ayne fraage ştelın', ['Darf ich Ihnen eine {Frage} stellen?', 'Size bir soru sorabilir miyim?']),
  ],
});

// ================================================================ Kapitel 3: Konjunktiv ve tahmin
const tahmin1 = vocab({
  id: 'b2-k-tahmin1',
  title: 'Olasılık ve risk',
  about: 'varsayım, hipotez, olasılık, hayal gücü, gerçeklik, tesadüf, risk, fırsat',
  words: [
    N('die', 'Annahme', 'Annahmen', 'varsayım', 'annaame', ['Das ist nur eine {Annahme}.', 'Bu sadece bir varsayım.']),
    N('die', 'Hypothese', 'Hypothesen', 'hipotez', 'hüpoteeze', ['Die {Hypothese} ist falsch.', 'Hipotez yanlış.']),
    N('die', 'Wahrscheinlichkeit', 'Wahrscheinlichkeiten', 'olasılık', 'vaarşaynlihkayt', ['Die {Wahrscheinlichkeit} ist sehr klein.', 'Olasılık çok düşük.']),
    N('die', 'Fantasie', 'Fantasien', 'hayal gücü', 'fantazii', ['Kinder haben viel {Fantasie}.', 'Çocukların hayal gücü geniştir.']),
    N('die', 'Realität', 'Realitäten', 'gerçeklik', 'realiteet', ['Die {Realität} sieht anders aus.', 'Gerçek farklı.']),
    N('die', 'Illusion', 'Illusionen', 'yanılsama, boş hayal', 'iluzyoon', ['Das ist eine {Illusion}.', 'Bu bir yanılsama.']),
    N('die', 'Spekulation', 'Spekulationen', 'spekülasyon', 'şpekulatsyoon', ['Das ist nur {Spekulation}.', 'Bu sadece spekülasyon.']),
    N('der', 'Zufall', 'Zufälle', 'tesadüf', 'tsuufal', ['Was für ein {Zufall}!', 'Ne tesadüf!']),
    N('das', 'Risiko', 'Risiken', 'risk', 'riiziko', ['Das {Risiko} ist zu groß.', 'Risk çok büyük.']),
    V('riskieren', 'riskiert', 'hat riskiert', 'riske atmak', 'riskiirın', ['Ich will nichts {riskieren}.', 'Hiçbir şeyi riske atmak istemiyorum.']),
    N('die', 'Chance', 'Chancen', 'fırsat, şans', 'şanse', ['Das ist eine gute {Chance}.', 'Bu iyi bir fırsat.']),
    V('wagen', 'wagt', 'hat gewagt', 'cesaret etmek', 'vaagın', ['Ich {wage} es nicht.', 'Buna cesaret edemiyorum.']),
  ],
});

const tahmin2 = vocab({
  id: 'b2-k-tahmin2',
  title: 'Tahmin ve şüphe',
  about: 'muhtemelen, belki, kesinlikle, görünüşe göre, kader, şüphe, niyet etmek',
  words: [
    D('möglicherweise', 'muhtemelen, belki', 'mööklihırvayze', ['Er kommt {möglicherweise} später.', 'Muhtemelen daha geç gelir.']),
    D('eventuell', 'belki, olasılıkla', 'eventuel', ['Ich komme {eventuell} morgen.', 'Belki yarın gelirim.']),
    D('sicherlich', 'kesinlikle', 'zihırlih', ['Das ist {sicherlich} richtig.', 'Bu kesinlikle doğru.']),
    A('unwahrscheinlich', 'olası değil', 'unvaarşaynlih', ['Das ist sehr {unwahrscheinlich}.', 'Bu pek olası değil.']),
    A('gewiss', 'kesin, belli', 'gevis', ['Eins ist {gewiss}: Wir schaffen das.', 'Bir şey kesin: Bunu başarırız.']),
    D('offenbar', 'görünüşe göre', 'ofınbaar', ['Er ist {offenbar} krank.', 'Görünüşe göre hasta.'], { syn: 'anscheinend' }),
    D('scheinbar', 'görünüşte', 'şaynbaar', ['Das Problem ist nur {scheinbar} einfach.', 'Sorun sadece görünüşte basit.']),
    D('anscheinend', 'anlaşılan', 'anşaynınt', ['Er hat {anscheinend} keine Zeit.', 'Anlaşılan vakti yok.'], { syn: 'anscheinend' }),
    N('das', 'Schicksal', 'Schicksale', 'kader', 'şiksaal', ['Das ist {Schicksal}.', 'Bu kader.']),
    N('der', 'Zweifel', 'Zweifel', 'şüphe', 'tsvayfıl', ['Ich habe keinen {Zweifel}.', 'Hiç şüphem yok.']),
    A('zweifelhaft', 'şüpheli', 'tsvayfılhaft', ['Das Ergebnis ist {zweifelhaft}.', 'Sonuç şüpheli.']),
    V('sich vornehmen', 'nimmt sich vor', 'hat sich vorgenommen', 'kendine söz vermek, niyet etmek', 'zih foorneemın', ['Ich habe mir {vorgenommen}, mehr Sport zu machen.', 'Daha çok spor yapmaya karar verdim.']),
  ],
});

// ================================================================ Kapitel 4: Arbeitswelt
const calisma1 = vocab({
  id: 'b2-k-calisma1',
  title: 'Çalışma hayatı (B2-1)',
  about: 'iş piyasası, eleman açığı, maaş zammı, terfi, tazminat, vardiya, yönetici',
  words: [
    N('der', 'Arbeitsmarkt', 'Arbeitsmärkte', 'iş piyasası', 'arbaytsmarkt', ['Die Lage auf dem {Arbeitsmarkt} ist gut.', 'İş piyasasındaki durum iyi.']),
    N('der', 'Fachkräftemangel', '-', 'nitelikli eleman açığı', 'fahkreftemangıl', ['In der Pflege gibt es einen {Fachkräftemangel}.', 'Bakım sektöründe nitelikli eleman açığı var.']),
    N('die', 'Gehaltserhöhung', 'Gehaltserhöhungen', 'maaş zammı', 'gehaltserhööung', ['Ich bitte meinen Chef um eine {Gehaltserhöhung}.', 'Şefimden maaş zammı istiyorum.']),
    N('die', 'Beförderung', 'Beförderungen', 'terfi', 'befördırung', ['Sie hat eine {Beförderung} bekommen.', 'Terfi aldı.']),
    V('befördern', 'befördert', 'hat befördert', 'terfi ettirmek', 'befördırn', ['Mein Mann wurde {befördert}.', 'Kocam terfi etti.']),
    N('die', 'Abfindung', 'Abfindungen', 'kıdem tazminatı', 'apfindung', ['Nach der Kündigung hat er eine {Abfindung} bekommen.', 'İşten çıkarıldıktan sonra tazminat aldı.']),
    N('der', 'Tarifvertrag', 'Tarifverträge', 'toplu iş sözleşmesi', 'tariiffertraak', ['Im {Tarifvertrag} steht der Lohn.', 'Ücret toplu sözleşmede yazıyor.']),
    N('die', 'Gleitzeit', '-', 'esnek çalışma saati', 'glayttsayt', ['Wir haben {Gleitzeit}. Ich beginne zwischen sieben und neun.', 'Esnek çalışma saatimiz var. Yedi ile dokuz arası başlıyorum.']),
    N('die', 'Schichtarbeit', '-', 'vardiyalı çalışma', 'şihtarbayt', ['{Schichtarbeit} ist schwer für die Familie.', 'Vardiyalı çalışma aile için zor.']),
    N('der', 'Minijob', 'Minijobs', 'az saatli iş (minijob)', 'minicop', ['Meine Tochter hat einen {Minijob}.', 'Kızımın az saatli bir işi var.']),
    N('die', 'Leiharbeit', '-', 'geçici işçilik', 'laytarbayt', ['Er arbeitet in {Leiharbeit}.', 'Geçici işçi olarak çalışıyor.']),
    N('die', 'Führungskraft', 'Führungskräfte', 'yönetici', 'füürungskraft', ['Sie ist eine gute {Führungskraft}.', 'O iyi bir yönetici.'], { cat: 'meslek' }),
  ],
});

const calisma2 = vocab({
  id: 'b2-k-calisma2',
  title: 'Çalışma hayatı (B2-2)',
  about: 'iş göremezlik, hastalık parası, ebeveyn izni, çocuk parası, ekip çalışması, iş kurmak',
  words: [
    N('die', 'Arbeitsunfähigkeit', '-', 'iş göremezlik', 'arbaytsunfeehihkayt', ['Der Arzt bestätigt die {Arbeitsunfähigkeit}.', 'Doktor iş göremezliği onaylıyor.']),
    N('das', 'Krankengeld', '-', 'hastalık parası', 'krankıngelt', ['Nach sechs Wochen bekommt man {Krankengeld}.', 'Altı haftadan sonra hastalık parası alınır.']),
    N('die', 'Elternzeit', '-', 'ebeveyn izni', 'eltırntsayt', ['Mein Mann nimmt zwei Monate {Elternzeit}.', 'Kocam iki ay ebeveyn izni alıyor.']),
    N('der', 'Mutterschutz', '-', 'doğum izni (anne)', 'mutırşuts', ['Im {Mutterschutz} darf die Frau nicht arbeiten.', 'Doğum izninde kadın çalışamaz.']),
    N('das', 'Kindergeld', '-', 'çocuk parası', 'kindırgelt', ['Wir bekommen {Kindergeld} für zwei Kinder.', 'İki çocuk için çocuk parası alıyoruz.']),
    N('die', 'Lohnerhöhung', 'Lohnerhöhungen', 'ücret artışı', 'loonerhööung', ['Die Gewerkschaft fordert eine {Lohnerhöhung}.', 'Sendika ücret artışı talep ediyor.']),
    N('die', 'Kollegialität', '-', 'meslektaş dayanışması', 'kolegialiteet', ['Bei uns ist {Kollegialität} wichtig.', 'Bizde meslektaş dayanışması önemli.']),
    N('die', 'Teamarbeit', '-', 'ekip çalışması', 'tiimarbayt', ['Ich mag {Teamarbeit}.', 'Ekip çalışmasını severim.']),
    N('die', 'Selbstständigkeit', '-', 'serbest çalışma; bağımsızlık', 'zelpstştendihkayt', ['Die {Selbstständigkeit} ist ein Risiko.', 'Serbest çalışmak bir risktir.']),
    N('die', 'Existenzgründung', 'Existenzgründungen', 'iş kurma', 'eksistentsgründung', ['Für die {Existenzgründung} braucht man einen Plan.', 'İş kurmak için bir plan gerekir.']),
    N('der', 'Unternehmer', 'Unternehmer', 'girişimci, işveren', 'untırneemır', ['Mein Bruder ist {Unternehmer}.', 'Erkek kardeşim girişimci.'], { cat: 'meslek' }),
  ],
});

const ekonomi1 = vocab({
  id: 'b2-k-ekonomi1',
  after: 'b2-wirtschaft',
  title: 'Ekonomi (1)',
  about: 'holding, sektör, rekabet, ciro, yatırım, tedarikçi, ihracat, ithalat',
  words: [
    N('der', 'Konzern', 'Konzerne', 'holding, büyük şirket', 'kontsern', ['Er arbeitet bei einem großen {Konzern}.', 'Büyük bir holdingde çalışıyor.']),
    N('die', 'Branche', 'Branchen', 'sektör', 'braanşe', ['In welcher {Branche} arbeiten Sie?', 'Hangi sektörde çalışıyorsunuz?']),
    N('der', 'Wettbewerb', 'Wettbewerbe', 'rekabet; yarışma', 'vetbeverp', ['Der {Wettbewerb} ist hart.', 'Rekabet sert.']),
    N('die', 'Konkurrenz', '-', 'rakipler, rekabet', 'konkurents', ['Die {Konkurrenz} ist billiger.', 'Rakipler daha ucuz.']),
    N('der', 'Umsatz', 'Umsätze', 'ciro', 'umzats', ['Der {Umsatz} ist dieses Jahr hoch.', 'Bu yıl ciro yüksek.']),
    N('die', 'Investition', 'Investitionen', 'yatırım', 'investitsyoon', ['Das Haus ist eine gute {Investition}.', 'Ev iyi bir yatırım.']),
    V('investieren', 'investiert', 'hat investiert', 'yatırım yapmak', 'investiirın', ['Die Firma {investiert} in neue Maschinen.', 'Firma yeni makinelere yatırım yapıyor.']),
    N('der', 'Lieferant', 'Lieferanten', 'tedarikçi', 'liiferant', ['Der {Lieferant} kommt jeden Montag.', 'Tedarikçi her pazartesi geliyor.']),
    N('der', 'Vertrieb', '-', 'satış bölümü', 'fertriip', ['Ich arbeite im {Vertrieb}.', 'Satış bölümünde çalışıyorum.']),
    N('das', 'Marketing', '-', 'pazarlama', 'markıting', ['Das {Marketing} ist sehr wichtig.', 'Pazarlama çok önemli.']),
    N('der', 'Export', 'Exporte', 'ihracat', 'eksport', ['Deutschland lebt vom {Export}.', 'Almanya ihracatla yaşıyor.']),
    N('der', 'Import', 'Importe', 'ithalat', 'import', ['Der {Import} von Obst ist teuer.', 'Meyve ithalatı pahalı.']),
  ],
});

const ekonomi2 = vocab({
  id: 'b2-k-ekonomi2',
  after: 'b2-wirtschaft',
  title: 'Ekonomi (2)',
  about: 'ticaret, büyüme, fiyat artışı, hisse senedi, borsa, iflas, kriz',
  words: [
    N('der', 'Handel', '-', 'ticaret', 'handıl', ['Der {Handel} mit der Türkei wächst.', 'Türkiye ile ticaret büyüyor.']),
    N('das', 'Wachstum', '-', 'büyüme', 'vakstuum', ['Die Wirtschaft braucht {Wachstum}.', 'Ekonominin büyümeye ihtiyacı var.']),
    N('der', 'Preisanstieg', 'Preisanstiege', 'fiyat artışı', 'praysanştiik', ['Der {Preisanstieg} ist ein Problem.', 'Fiyat artışı bir sorun.']),
    N('die', 'Aktie', 'Aktien', 'hisse senedi', 'aktsiye', ['Er kauft {Aktien}.', 'Hisse senedi alıyor.']),
    N('die', 'Börse', 'Börsen', 'borsa', 'börze', ['Die {Börse} ist heute ruhig.', 'Borsa bugün sakin.']),
    N('die', 'Insolvenz', 'Insolvenzen', 'iflas', 'inzolvents', ['Die Firma hat {Insolvenz} angemeldet.', 'Firma iflas başvurusu yaptı.']),
    A('pleite', 'iflas etmiş, meteliksiz', 'playte', ['Die Firma ist {pleite}.', 'Firma iflas etti.']),
    N('die', 'Krise', 'Krisen', 'kriz', 'kriize', ['Die Wirtschaft ist in einer {Krise}.', 'Ekonomi krizde.']),
    N('der', 'Aufschwung', 'Aufschwünge', 'canlanma, yükseliş', 'aufşvung', ['Nach der Krise kommt der {Aufschwung}.', 'Krizden sonra canlanma gelir.']),
    N('die', 'Unternehmerin', 'Unternehmerinnen', 'girişimci (kadın)', 'untırneemırin', ['Meine Tochter ist {Unternehmerin}.', 'Kızım girişimci.'], { cat: 'meslek' }),
  ],
});

const basvuru1 = vocab({
  id: 'b2-k-basvuru1',
  title: 'İş başvurusu (B2-1)',
  about: 'başvuru belgeleri, referans, iş ilanı, istenen nitelikler, yetenek, maaş beklentisi',
  words: [
    N('die', 'Bewerbungsunterlagen', '-', 'başvuru belgeleri (hep çoğul)', 'beverbungsuntırlaagın', ['Ich schicke meine {Bewerbungsunterlagen}.', 'Başvuru belgelerimi gönderiyorum.']),
    N('die', 'Referenz', 'Referenzen', 'referans', 'referents', ['Haben Sie {Referenzen}?', 'Referanslarınız var mı?']),
    N('die', 'Stellenausschreibung', 'Stellenausschreibungen', 'iş ilanı', 'ştelınausşraybung', ['Ich habe die {Stellenausschreibung} im Internet gelesen.', 'İş ilanını internette okudum.']),
    N('die', 'Anforderung', 'Anforderungen', 'istenen nitelik', 'anfordırung', ['Die {Anforderungen} sind hoch.', 'İstenen nitelikler yüksek.']),
    N('die', 'Fähigkeit', 'Fähigkeiten', 'yetenek', 'feehihkayt', ['Welche {Fähigkeiten} haben Sie?', 'Hangi yeteneklere sahipsiniz?']),
    N('die', 'Kompetenz', 'Kompetenzen', 'yetkinlik', 'kompetents', ['Sie hat viel {Kompetenz}.', 'Çok yetkin biri.']),
    N('die', 'Teamfähigkeit', '-', 'ekip çalışmasına yatkınlık', 'tiimfeehihkayt', ['{Teamfähigkeit} ist sehr wichtig.', 'Ekip çalışmasına yatkınlık çok önemli.']),
    N('die', 'Belastbarkeit', '-', 'strese dayanıklılık', 'belastbaarkayt', ['Für die Stelle braucht man {Belastbarkeit}.', 'Bu iş için strese dayanıklılık gerekir.']),
    N('die', 'Zuverlässigkeit', '-', 'güvenilirlik', 'tsuuferlesihkayt', ['Ihre {Zuverlässigkeit} ist sehr wichtig.', 'Güvenilirliğiniz çok önemli.']),
    N('die', 'Gehaltsvorstellung', 'Gehaltsvorstellungen', 'maaş beklentisi', 'gehaltsfoorştelung', ['Was ist Ihre {Gehaltsvorstellung}?', 'Maaş beklentiniz nedir?']),
    N('der', 'Eintrittstermin', 'Eintrittstermine', 'işe başlama tarihi', 'ayntritstermiin', ['Der {Eintrittstermin} ist der 1. März.', 'İşe başlama tarihi 1 Mart.']),
    N('die', 'Bewerbungsfrist', 'Bewerbungsfristen', 'başvuru süresi', 'beverbungsfrist', ['Die {Bewerbungsfrist} ist bis Freitag.', 'Başvuru süresi cumaya kadar.']),
  ],
});

const basvuru2 = vocab({
  id: 'b2-k-basvuru2',
  title: 'Eğitim ve meslek (B2)',
  about: 'işe alışmak, yeniden eğitim, yüksekokul, çıraklık, usta, stajyer, motivasyon',
  words: [
    N('die', 'Einarbeitung', '-', 'işe alışma süreci', 'aynarbaytung', ['Die {Einarbeitung} dauert zwei Wochen.', 'İşe alışma süreci iki hafta sürüyor.']),
    V('sich einarbeiten', 'arbeitet sich ein', 'hat sich eingearbeitet', 'işe alışmak', 'zih aynarbaytın', ['Ich muss mich noch {einarbeiten}.', 'Daha işe alışmam gerekiyor.']),
    N('die', 'Umschulung', 'Umschulungen', 'yeni meslek eğitimi', 'umşuulung', ['Er macht eine {Umschulung} zum Krankenpfleger.', 'Hemşirelik için yeniden eğitim alıyor.']),
    N('die', 'Hochschule', 'Hochschulen', 'yüksekokul, üniversite', 'hoohşuule', ['Meine Tochter studiert an einer {Hochschule}.', 'Kızım bir yüksekokulda okuyor.']),
    N('die', 'Fachhochschule', 'Fachhochschulen', 'uygulamalı bilimler üniversitesi', 'fahhoohşuule', ['Er studiert Technik an der {Fachhochschule}.', 'Uygulamalı bilimler üniversitesinde teknik okuyor.']),
    N('der', 'Ausbildungsplatz', 'Ausbildungsplätze', 'meslek eğitimi yeri', 'ausbildungsplats', ['Mein Sohn sucht einen {Ausbildungsplatz}.', 'Oğlum bir meslek eğitimi yeri arıyor.']),
    N('die', 'Lehre', 'Lehren', 'çıraklık', 'leere', ['Er macht eine {Lehre} als Bäcker.', 'Fırıncı çıraklığı yapıyor.']),
    N('der', 'Meister', 'Meister', 'usta (ustalık belgeli)', 'maystır', ['Mein Mann ist {Meister} in einer Werkstatt.', 'Kocam bir atölyede usta.'], { cat: 'meslek' }),
    N('der', 'Praktikant', 'Praktikanten', 'stajyer', 'praktikant', ['Der {Praktikant} lernt schnell.', 'Stajyer çabuk öğreniyor.'], { cat: 'kisi' }),
    N('die', 'Praktikantin', 'Praktikantinnen', 'stajyer (kadın)', 'praktikantin', ['Die neue {Praktikantin} heißt Lisa.', 'Yeni stajyerin adı Lisa.'], { cat: 'kisi' }),
    N('das', 'Arbeitszeugnis', 'Arbeitszeugnisse', 'iş referans belgesi', 'arbaytstsoyknis', ['Mein {Arbeitszeugnis} ist sehr gut.', 'İş referans belgem çok iyi.']),
    N('die', 'Motivation', 'Motivationen', 'motivasyon', 'motivatsyoon', ['Ihre {Motivation} ist sehr hoch.', 'Motivasyonunuz çok yüksek.']),
  ],
});

const basvuru3 = vocab({
  id: 'b2-k-basvuru3',
  title: 'Güçlü ve zayıf yönler',
  about: 'istekli, strese dayanıklı, iletişimi güçlü, ekip çalışmasına yatkın, güçlü ve zayıf yön',
  words: [
    A('motiviert', 'istekli, motive', 'motiviirt', ['Ich bin sehr {motiviert}.', 'Çok istekliyim.']),
    A('belastbar', 'strese dayanıklı', 'belastbaar', ['Ich bin {belastbar} und flexibel.', 'Strese dayanıklı ve esneğim.']),
    A('kommunikativ', 'iletişimi güçlü', 'komunikatiif', ['Sie ist sehr {kommunikativ}.', 'İletişimi çok güçlü.']),
    A('teamfähig', 'ekip çalışmasına yatkın', 'tiimfeehih', ['Wir suchen {teamfähige} Mitarbeiter.', 'Ekip çalışmasına yatkın çalışanlar arıyoruz.']),
    N('die', 'Stärke', 'Stärken', 'güçlü yön', 'şterke', ['Was sind Ihre {Stärken}?', 'Güçlü yönleriniz neler?']),
    N('die', 'Schwäche', 'Schwächen', 'zayıf yön', 'şvehe', ['Jeder hat {Schwächen}.', 'Herkesin zayıf yönleri vardır.']),
  ],
});

// ================================================================ Kapitel 5: Gesundheit und Zusammenleben
const saglik1 = vocab({
  id: 'b2-k-saglik1',
  title: 'Sağlık sistemi',
  about: 'uzman doktor, etken madde, reçete yazmak, enfeksiyon, iltihap, virüs, bağışıklık',
  words: [
    N('das', 'Gesundheitssystem', 'Gesundheitssysteme', 'sağlık sistemi', 'gezunthaytszüsteem', ['Das {Gesundheitssystem} ist sehr teuer.', 'Sağlık sistemi çok pahalı.']),
    N('die', 'Fachärztin', 'Fachärztinnen', 'uzman doktor (kadın)', 'faheertstin', ['Ich habe einen Termin bei der {Fachärztin}.', 'Uzman doktordan randevum var.'], { cat: 'meslek' }),
    N('der', 'Wirkstoff', 'Wirkstoffe', 'etken madde', 'virkştof', ['Welcher {Wirkstoff} ist in dem Medikament?', 'İlaçta hangi etken madde var?']),
    V('verschreiben', 'verschreibt', 'hat verschrieben', 'reçete yazmak', 'ferşraybın', ['Der Arzt {verschreibt} mir ein Medikament.', 'Doktor bana bir ilaç yazıyor.']),
    N('die', 'Infektion', 'Infektionen', 'enfeksiyon', 'infektsyoon', ['Ich habe eine {Infektion}.', 'Enfeksiyonum var.']),
    N('die', 'Entzündung', 'Entzündungen', 'iltihap', 'enttsündung', ['Die {Entzündung} ist im Hals.', 'İltihap boğazda.']),
    N('das', 'Virus', 'Viren', 'virüs', 'viirus', ['Ein {Virus} macht uns krank.', 'Bir virüs bizi hasta ediyor.']),
    N('die', 'Bakterien', '-', 'bakteriler (hep çoğul)', 'bakteeriyın', ['Waschen Sie die Hände gegen {Bakterien}.', 'Bakterilere karşı ellerinizi yıkayın.']),
    N('das', 'Immunsystem', 'Immunsysteme', 'bağışıklık sistemi', 'imuunzüsteem', ['Obst ist gut für das {Immunsystem}.', 'Meyve bağışıklık sistemi için iyidir.']),
    A('chronisch', 'kronik', 'kroonış', ['Meine Mutter hat eine {chronische} Krankheit.', 'Annemin kronik bir hastalığı var.']),
    A('akut', 'akut, ani', 'akuut', ['Das ist ein {akuter} Notfall.', 'Bu acil bir durum.']),
    N('der', 'Kreislauf', 'Kreisläufe', 'kan dolaşımı', 'krayslauf', ['Mein {Kreislauf} ist schwach.', 'Kan dolaşımım zayıf.']),
  ],
});

const saglik2 = vocab({
  id: 'b2-k-saglik2',
  title: 'Hastalıklar ve bakım',
  about: 'kalp krizi, inme, kanser, fazla kilo, korunma, bakıma muhtaç, rehabilitasyon',
  words: [
    N('der', 'Herzinfarkt', 'Herzinfarkte', 'kalp krizi', 'hertsinfarkt', ['Mein Onkel hatte einen {Herzinfarkt}.', 'Amcam kalp krizi geçirdi.']),
    N('der', 'Schlaganfall', 'Schlaganfälle', 'inme, felç', 'şlaakanfal', ['Nach dem {Schlaganfall} kann er nicht gut sprechen.', 'İnmeden sonra iyi konuşamıyor.']),
    N('der', 'Krebs', '-', 'kanser', 'kreeps', ['Rauchen ist ein Risiko für {Krebs}.', 'Sigara kanser için bir risktir.']),
    N('das', 'Übergewicht', '-', 'fazla kilo', 'üübırgeviht', ['Viele Kinder haben {Übergewicht}.', 'Birçok çocuğun fazla kilosu var.']),
    N('die', 'Prävention', '-', 'korunma, önleme', 'preventsyoon', ['{Prävention} ist besser als Behandlung.', 'Korunmak tedaviden iyidir.']),
    A('pflegebedürftig', 'bakıma muhtaç', 'pfleegebedürftih', ['Mein Vater ist {pflegebedürftig}.', 'Babam bakıma muhtaç.']),
    N('die', 'Pflegekraft', 'Pflegekräfte', 'bakım personeli', 'pfleegekraft', ['Es gibt zu wenig {Pflegekräfte}.', 'Bakım personeli çok az.'], { cat: 'meslek' }),
    N('die', 'Reha', 'Rehas', 'rehabilitasyon', 'reeha', ['Nach der Operation geht sie in die {Reha}.', 'Ameliyattan sonra rehabilitasyona gidiyor.']),
    N('die', 'Kur', 'Kuren', 'kür, tedavi tatili', 'kuur', ['Meine Oma macht eine {Kur} am Meer.', 'Anneannem deniz kenarında kür yapıyor.']),
    N('die', 'Genesung', '-', 'iyileşme', 'geneezung', ['Ich wünsche Ihnen eine schnelle {Genesung}.', 'Size acil şifalar dilerim.']),
  ],
});

const ruh = vocab({
  id: 'b2-k-ruh',
  title: 'Ruh sağlığı',
  about: 'ruhsal, depresyon, tükenmişlik, bitkinlik, terapist, bağımlılık',
  words: [
    A('psychisch', 'ruhsal, psikolojik', 'psüüşiş', ['Die {psychische} Gesundheit ist wichtig.', 'Ruh sağlığı önemli.']),
    N('die', 'Psyche', 'Psychen', 'ruh, psikoloji', 'psüühe', ['Stress ist schlecht für die {Psyche}.', 'Stres ruh sağlığı için kötü.']),
    N('die', 'Depression', 'Depressionen', 'depresyon', 'depresyoon', ['Sie hat eine {Depression}.', 'Depresyonda.']),
    N('das', 'Burnout', '-', 'tükenmişlik sendromu', 'börnaut', ['Er hat ein {Burnout}.', 'Tükenmişlik sendromu yaşıyor.']),
    N('die', 'Erschöpfung', '-', 'bitkinlik', 'erşöpfung', ['Die {Erschöpfung} ist groß.', 'Bitkinlik büyük.']),
    A('erschöpft', 'bitkin', 'erşöpft', ['Nach der Schicht bin ich {erschöpft}.', 'Vardiyadan sonra bitkinim.']),
    N('der', 'Therapeut', 'Therapeuten', 'terapist', 'terapoyt', ['Der {Therapeut} hört mir zu.', 'Terapist beni dinliyor.'], { cat: 'meslek' }),
    N('die', 'Therapeutin', 'Therapeutinnen', 'terapist (kadın)', 'terapoytin', ['Die {Therapeutin} hilft mir sehr.', 'Terapist bana çok yardım ediyor.'], { cat: 'meslek' }),
    N('die', 'Sucht', 'Süchte', 'bağımlılık (madde)', 'zuht', ['Rauchen ist eine {Sucht}.', 'Sigara bir bağımlılıktır.']),
    A('süchtig', 'bağımlı', 'zühtih', ['Er ist {süchtig} nach seinem Handy.', 'Telefonuna bağımlı.']),
    N('die', 'Abhängigkeit', 'Abhängigkeiten', 'bağımlılık', 'aphengihkayt', ['Die {Abhängigkeit} vom Handy ist ein Problem.', 'Telefon bağımlılığı bir sorun.']),
  ],
});

const birlikte1 = vocab({
  id: 'b2-k-birlikte1',
  title: 'Birlikte yaşamak (B2-1)',
  about: 'birlikte yaşam, tek ebeveyn, rol model, hoşgörü, eşitlik, kimlik, aidiyet, dayanışma',
  words: [
    N('das', 'Zusammenleben', '-', 'birlikte yaşam', 'tsuzamınleebın', ['Das {Zusammenleben} der Kulturen ist nicht immer leicht.', 'Kültürlerin birlikte yaşamı her zaman kolay değil.'], { id: 'zusammenleben-n' }),
    N('die', 'Lebensgemeinschaft', 'Lebensgemeinschaften', 'evlilik dışı birliktelik', 'leebınsgemaynşaft', ['Sie leben in einer {Lebensgemeinschaft}.', 'Evlenmeden birlikte yaşıyorlar.']),
    A('alleinerziehend', 'çocuğunu tek başına büyüten', 'alaynertsiiınt', ['Meine Nachbarin ist {alleinerziehend}.', 'Komşum çocuğunu tek başına büyütüyor.']),
    N('die', 'Patchworkfamilie', 'Patchworkfamilien', 'birleşik aile', 'peçvörkfamiilye', ['Wir sind eine {Patchworkfamilie}.', 'Biz birleşik bir aileyiz.']),
    N('die', 'Kindererziehung', '-', 'çocuk eğitimi', 'kindırertsiiung', ['Die {Kindererziehung} braucht viel Zeit.', 'Çocuk eğitimi çok zaman ister.']),
    N('das', 'Vorbild', 'Vorbilder', 'örnek alınan kişi', 'foorbilt', ['Meine Mutter ist mein {Vorbild}.', 'Annem benim örnek aldığım kişi.']),
    N('die', 'Toleranz', '-', 'hoşgörü', 'tolerants', ['{Toleranz} ist wichtig für das Zusammenleben.', 'Hoşgörü birlikte yaşam için önemli.']),
    N('die', 'Gleichstellung', '-', 'eşitlik (haklarda)', 'glayhştelung', ['Die {Gleichstellung} von Mann und Frau ist ein Ziel.', 'Kadın ve erkek eşitliği bir hedef.']),
    N('die', 'Identität', 'Identitäten', 'kimlik (kişilik)', 'identiteet', ['Die Sprache ist ein Teil meiner {Identität}.', 'Dil kimliğimin bir parçası.']),
    N('die', 'Zugehörigkeit', '-', 'aidiyet', 'tsuugehöörihkayt', ['Ich habe ein Gefühl der {Zugehörigkeit}.', 'Bir aidiyet duygum var.']),
    N('der', 'Konflikt', 'Konflikte', 'çatışma, anlaşmazlık', 'konflikt', ['Wir lösen den {Konflikt} zusammen.', 'Anlaşmazlığı birlikte çözüyoruz.']),
    N('die', 'Solidarität', '-', 'dayanışma', 'zolidariteet', ['In der Krise brauchen wir {Solidarität}.', 'Krizde dayanışmaya ihtiyacımız var.']),
  ],
});

const birlikte2 = vocab({
  id: 'b2-k-birlikte2',
  title: 'Birlikte yaşamak (B2-2)',
  about: 'kıskançlık, barışma, şefkat, yardımseverlik, takdir, değer vermek',
  words: [
    A('solidarisch', 'dayanışma içinde', 'zolidaariş', ['Die Nachbarn sind sehr {solidarisch}.', 'Komşular büyük dayanışma içinde.']),
    N('die', 'Eifersucht', '-', 'kıskançlık (sevgide)', 'ayfırzuht', ['{Eifersucht} macht die Beziehung kaputt.', 'Kıskançlık ilişkiyi bozar.']),
    A('eifersüchtig', 'kıskanç', 'ayfırzühtih', ['Mein Mann ist nicht {eifersüchtig}.', 'Kocam kıskanç değil.']),
    N('die', 'Versöhnung', 'Versöhnungen', 'barışma', 'ferzöönung', ['Nach dem Streit kommt die {Versöhnung}.', 'Kavgadan sonra barışma gelir.']),
    N('das', 'Mitgefühl', '-', 'şefkat', 'mitgefüül', ['Sie zeigt viel {Mitgefühl}.', 'Çok şefkat gösteriyor.']),
    N('die', 'Hilfsbereitschaft', '-', 'yardımseverlik', 'hilfsberaytşaft', ['Danke für Ihre {Hilfsbereitschaft}!', 'Yardımseverliğiniz için teşekkürler!']),
    N('die', 'Anerkennung', 'Anerkennungen', 'takdir; tanınma (diploma)', 'anerkenung', ['Ich wünsche mir mehr {Anerkennung} für meine Arbeit.', 'İşim için daha çok takdir görmek istiyorum.']),
    V('anerkennen', 'erkennt an', 'hat anerkannt', 'tanımak (resmî); takdir etmek', 'anerkenın', ['Mein Zeugnis wird hier {anerkannt}.', 'Diplomam burada tanınıyor.']),
    N('die', 'Wertschätzung', '-', 'değer verme', 'veertşetsung', ['{Wertschätzung} ist im Team wichtig.', 'Ekipte değer vermek önemlidir.']),
    V('schätzen', 'schätzt', 'hat geschätzt', 'takdir etmek; tahmin etmek', 'şetsın', ['Ich {schätze} deine Hilfe sehr.', 'Yardımını çok takdir ediyorum.']),
  ],
});

// ================================================================ Kapitel 6: Technik und Umwelt
const bilim = vocab({
  id: 'b2-k-bilim',
  title: 'Bilim ve ilerleme',
  about: 'dijitalleşme, teknoloji, ilerleme, yenilik, icat, araştırma, bilim, deney',
  known: ['wichtige'],
  words: [
    N('die', 'Digitalisierung', '-', 'dijitalleşme', 'digitaliziirung', ['Die {Digitalisierung} verändert die Arbeit.', 'Dijitalleşme işi değiştiriyor.']),
    N('die', 'Technologie', 'Technologien', 'teknoloji', 'tehnoloogii', ['Die {Technologie} entwickelt sich schnell.', 'Teknoloji hızla gelişiyor.']),
    N('der', 'Fortschritt', 'Fortschritte', 'ilerleme', 'fortşrit', ['Sie macht große {Fortschritte} in Deutsch.', 'Almancada büyük ilerleme kaydediyor.']),
    N('die', 'Innovation', 'Innovationen', 'yenilik', 'inovatsyoon', ['Die Firma lebt von {Innovationen}.', 'Firma yeniliklerle ayakta duruyor.']),
    N('die', 'Erfindung', 'Erfindungen', 'icat', 'erfindung', ['Das Telefon ist eine wichtige {Erfindung}.', 'Telefon önemli bir icat.']),
    N('die', 'Forschung', 'Forschungen', 'araştırma', 'forşung', ['Die {Forschung} braucht viel Geld.', 'Araştırma çok para gerektirir.']),
    V('forschen', 'forscht', 'hat geforscht', 'araştırma yapmak', 'forşın', ['Sie {forscht} an der Universität.', 'Üniversitede araştırma yapıyor.']),
    N('die', 'Wissenschaft', 'Wissenschaften', 'bilim', 'visınşaft', ['Ich interessiere mich für {Wissenschaft}.', 'Bilimle ilgileniyorum.']),
    N('der', 'Wissenschaftler', 'Wissenschaftler', 'bilim insanı', 'visınşaftlır', ['Der {Wissenschaftler} macht ein Experiment.', 'Bilim insanı bir deney yapıyor.'], { cat: 'meslek' }),
    N('die', 'Wissenschaftlerin', 'Wissenschaftlerinnen', 'bilim insanı (kadın)', 'visınşaftlırin', ['Die {Wissenschaftlerin} forscht an einem Medikament.', 'Bilim insanı bir ilaç üzerinde araştırma yapıyor.'], { cat: 'meslek' }),
    N('das', 'Experiment', 'Experimente', 'deney', 'eksperiment', ['Das {Experiment} ist gelungen.', 'Deney başarılı oldu.']),
    N('die', 'Privatsphäre', '-', 'mahremiyet, özel hayat', 'privaatsfeere', ['Jeder braucht seine {Privatsphäre}.', 'Herkesin mahremiyete ihtiyacı var.']),
  ],
});

const dijital1 = vocab({
  id: 'b2-k-dijital1',
  title: 'Dijital dünya (1)',
  about: 'bilgisayar korsanı, robot, otomasyon, algoritma, ağ, platform, kullanıcı, güncelleme',
  words: [
    N('der', 'Hacker', 'Hacker', 'bilgisayar korsanı', 'hekır', ['Die Polizei sucht den {Hacker}.', 'Polis bilgisayar korsanını arıyor.']),
    N('der', 'Roboter', 'Roboter', 'robot', 'robotır', ['Der {Roboter} arbeitet in der Fabrik.', 'Robot fabrikada çalışıyor.'], { em: '🤖' }),
    N('die', 'Automatisierung', '-', 'otomasyon', 'automatiziirung', ['Die {Automatisierung} verändert die Fabriken.', 'Otomasyon fabrikaları değiştiriyor.']),
    N('der', 'Algorithmus', 'Algorithmen', 'algoritma', 'algoritmus', ['Der {Algorithmus} entscheidet, was ich sehe.', 'Ne göreceğime algoritma karar veriyor.']),
    N('das', 'Netzwerk', 'Netzwerke', 'ağ', 'netsverk', ['Das {Netzwerk} ist langsam.', 'Ağ yavaş.']),
    N('die', 'Plattform', 'Plattformen', 'platform (internet)', 'platform', ['Auf der {Plattform} kann man Kleidung verkaufen.', 'Platformda kıyafet satılabiliyor.']),
    N('der', 'Nutzer', 'Nutzer', 'kullanıcı', 'nutsır', ['Die App hat viele {Nutzer}.', 'Uygulamanın çok kullanıcısı var.'], { cat: 'kisi' }),
    N('die', 'Nutzerin', 'Nutzerinnen', 'kullanıcı (kadın)', 'nutsırin', ['Die {Nutzerin} hat ihr Passwort vergessen.', 'Kullanıcı şifresini unuttu.'], { cat: 'kisi' }),
    N('die', 'Anwendung', 'Anwendungen', 'kullanım; uygulama', 'anvendung', ['Die {Anwendung} ist einfach.', 'Kullanımı basit.']),
    N('der', 'Speicher', 'Speicher', 'bellek (cihaz)', 'şpayhır', ['Der {Speicher} von meinem Handy ist voll.', 'Telefonumun belleği dolu.']),
    V('streamen', 'streamt', 'hat gestreamt', 'internetten izlemek/dinlemek', 'ştriimın', ['Wir {streamen} heute einen Film.', 'Bugün internetten bir film izliyoruz.']),
    N('das', 'Update', 'Updates', 'güncelleme', 'apdeyt', ['Das Handy braucht ein {Update}.', 'Telefonun güncellemeye ihtiyacı var.']),
  ],
});

const dijital2 = vocab({
  id: 'b2-k-dijital2',
  title: 'Dijital dünya (2)',
  about: 'sanal, çevrimdışı, yalan haber, donanım, şifrelemek, podcast, sosyal medya fenomeni',
  words: [
    A('virtuell', 'sanal', 'virtuel', ['Wir treffen uns {virtuell}.', 'Sanal olarak buluşuyoruz.']),
    D('offline', 'çevrimdışı', 'oflayn', ['Mein Handy ist {offline}.', 'Telefonum çevrimdışı.']),
    N('die', 'Falschmeldung', 'Falschmeldungen', 'yalan haber', 'falşmeldung', ['Das ist eine {Falschmeldung}!', 'Bu bir yalan haber!']),
    N('die', 'Hardware', '-', 'donanım', 'haardveer', ['Die {Hardware} ist alt.', 'Donanım eski.']),
    V('aktualisieren', 'aktualisiert', 'hat aktualisiert', 'güncellemek', 'aktualiziirın', ['Bitte {aktualisieren} Sie die App.', 'Lütfen uygulamayı güncelleyin.']),
    V('verschlüsseln', 'verschlüsselt', 'hat verschlüsselt', 'şifrelemek', 'ferşlüsıln', ['Die Daten sind {verschlüsselt}.', 'Veriler şifreli.']),
    A('elektronisch', 'elektronik', 'elektrooniş', ['Ich bekomme die Rechnung {elektronisch}.', 'Faturayı elektronik olarak alıyorum.']),
    N('der', 'Podcast', 'Podcasts', 'podcast', 'podkast', ['Ich höre jeden Tag einen {Podcast}.', 'Her gün bir podcast dinlerim.']),
    N('der', 'Blog', 'Blogs', 'blog', 'blog', ['Meine Tochter schreibt einen {Blog}.', 'Kızım bir blog yazıyor.']),
    N('der', 'Influencer', 'Influencer', 'sosyal medya fenomeni', 'influensır', ['Der {Influencer} macht Werbung.', 'Sosyal medya fenomeni reklam yapıyor.']),
    N('das', 'Interview', 'Interviews', 'röportaj', 'intırvyuu', ['Der Minister gibt ein {Interview}.', 'Bakan bir röportaj veriyor.']),
    N('die', 'Bildschirmzeit', '-', 'ekran süresi', 'biltşirmtsayt', ['Die {Bildschirmzeit} der Kinder ist zu lang.', 'Çocukların ekran süresi çok uzun.']),
  ],
});

const cevre1 = vocab({
  id: 'b2-k-cevre1',
  title: 'Kirlilik ve enerji',
  about: 'çevre kirliliği, sera etkisi, küresel ısınma, egzoz, yenilenebilir enerji, santral',
  words: [
    N('die', 'Umweltverschmutzung', '-', 'çevre kirliliği', 'umveltferşmutsung', ['Die {Umweltverschmutzung} ist ein Problem.', 'Çevre kirliliği bir sorun.']),
    N('der', 'Treibhauseffekt', '-', 'sera etkisi', 'traybhausefekt', ['Der {Treibhauseffekt} verändert das Klima.', 'Sera etkisi iklimi değiştiriyor.']),
    N('die', 'Erderwärmung', '-', 'küresel ısınma', 'eerdervermung', ['Die {Erderwärmung} ist eine große Gefahr.', 'Küresel ısınma büyük bir tehlike.']),
    N('die', 'Emission', 'Emissionen', 'emisyon, salım', 'emisyoon', ['Die {Emissionen} sind zu hoch.', 'Emisyonlar çok yüksek.']),
    N('die', 'Abgase', '-', 'egzoz gazları (hep çoğul)', 'apgaaze', ['Die Luft ist voll von {Abgasen}.', 'Hava egzoz gazlarıyla dolu.'], { forms: ['Abgasen'] }),
    N('die', 'Luftverschmutzung', '-', 'hava kirliliği', 'luftferşmutsung', ['In der Stadt gibt es viel {Luftverschmutzung}.', 'Şehirde çok hava kirliliği var.']),
    N('der', 'Feinstaub', '-', 'ince toz (partikül)', 'faynştaup', ['{Feinstaub} ist schlecht für die Lunge.', 'İnce toz akciğer için kötüdür.']),
    P('erneuerbare Energien', 'yenilenebilir enerjiler', 'ernoyırbaare energiyın', ['Wir brauchen mehr {erneuerbare Energien}.', 'Daha fazla yenilenebilir enerjiye ihtiyacımız var.']),
    N('die', 'Solarenergie', '-', 'güneş enerjisi', 'zolaarenergii', ['Die {Solarenergie} kommt von der Sonne.', 'Güneş enerjisi güneşten gelir.']),
    N('die', 'Windkraft', '-', 'rüzgâr enerjisi', 'vintkraft', ['Am Meer gibt es viel {Windkraft}.', 'Deniz kenarında çok rüzgâr enerjisi var.']),
    N('die', 'Atomkraft', '-', 'nükleer enerji', 'atoomkraft', ['Viele Leute sind gegen {Atomkraft}.', 'Birçok insan nükleer enerjiye karşı.']),
    N('das', 'Kraftwerk', 'Kraftwerke', 'enerji santrali', 'kraftverk', ['Das {Kraftwerk} produziert Strom.', 'Santral elektrik üretiyor.']),
  ],
});

const cevre2 = vocab({
  id: 'b2-k-cevre2',
  title: 'Kaynaklar ve doğa koruma',
  about: 'kömür, petrol, kaynak, ham madde, sürdürülebilirlik, çevre dostu, doğa koruma, zehirli',
  words: [
    N('die', 'Kohle', 'Kohlen', 'kömür', 'koole', ['{Kohle} ist schlecht für das Klima.', 'Kömür iklim için kötüdür.']),
    N('das', 'Erdöl', '-', 'petrol', 'eertööl', ['Benzin wird aus {Erdöl} gemacht.', 'Benzin petrolden yapılır.']),
    N('die', 'Ressource', 'Ressourcen', 'kaynak', 'resurse', ['Wasser ist eine wichtige {Ressource}.', 'Su önemli bir kaynak.']),
    N('der', 'Rohstoff', 'Rohstoffe', 'ham madde', 'rooştof', ['Holz ist ein {Rohstoff}.', 'Tahta bir ham maddedir.']),
    N('die', 'Nachhaltigkeit', '-', 'sürdürülebilirlik', 'naahhaltihkayt', ['{Nachhaltigkeit} ist der Firma wichtig.', 'Sürdürülebilirlik firma için önemli.']),
    A('umweltfreundlich', 'çevre dostu', 'umveltfroyntlih', ['Das Fahrrad ist {umweltfreundlich}.', 'Bisiklet çevre dostudur.']),
    A('umweltschädlich', 'çevreye zararlı', 'umveltşeedlih', ['Plastik ist {umweltschädlich}.', 'Plastik çevreye zararlıdır.']),
    N('das', 'Artensterben', '-', 'türlerin yok olması', 'aartınşterbın', ['Das {Artensterben} ist ein Problem.', 'Türlerin yok olması bir sorun.']),
    N('der', 'Tierschutz', '-', 'hayvanları koruma', 'tiirşuts', ['Ich engagiere mich für den {Tierschutz}.', 'Hayvanları koruma için gönüllü çalışıyorum.']),
    N('der', 'Naturschutz', '-', 'doğa koruma', 'natuurşuts', ['Der Wald steht unter {Naturschutz}.', 'Orman koruma altında.']),
    A('schädlich', 'zararlı', 'şeedlih', ['Rauchen ist {schädlich}.', 'Sigara zararlıdır.']),
    A('giftig', 'zehirli', 'giftih', ['Dieser Pilz ist {giftig}.', 'Bu mantar zehirli.']),
  ],
});

const cevre3 = vocab({
  id: 'b2-k-cevre3',
  title: 'Afetler ve tüketim',
  about: 'sel, kuraklık, orman yangını, deprem, atığı azaltma, israf, tüketim',
  words: [
    N('die', 'Überschwemmung', 'Überschwemmungen', 'su baskını, sel', 'üübırşvemung', ['Nach dem Regen gab es eine {Überschwemmung}.', 'Yağmurdan sonra su baskını oldu.']),
    N('das', 'Hochwasser', 'Hochwasser', 'taşkın (nehir)', 'hoohvasır', ['Der Fluss hat {Hochwasser}.', 'Nehir taştı.']),
    N('die', 'Dürre', 'Dürren', 'kuraklık', 'düre', ['Im Sommer gab es eine {Dürre}.', 'Yazın kuraklık oldu.']),
    N('der', 'Waldbrand', 'Waldbrände', 'orman yangını', 'valtbrant', ['In der Türkei gab es viele {Waldbrände}.', 'Türkiye’de birçok orman yangını oldu.']),
    N('die', 'Naturkatastrophe', 'Naturkatastrophen', 'doğal afet', 'natuurkatastroofe', ['Ein Erdbeben ist eine {Naturkatastrophe}.', 'Deprem bir doğal afettir.']),
    N('das', 'Erdbeben', 'Erdbeben', 'deprem', 'eertbeebın', ['In Izmir gab es ein {Erdbeben}.', 'İzmir’de bir deprem oldu.']),
    N('die', 'Müllvermeidung', '-', 'atığı azaltma', 'mülfermaydung', ['{Müllvermeidung} beginnt beim Einkaufen.', 'Atığı azaltmak alışverişte başlar.']),
    N('die', 'Mehrwegflasche', 'Mehrwegflaschen', 'tekrar kullanılan şişe', 'meerveekflaşe', ['Ich kaufe Wasser in {Mehrwegflaschen}.', 'Suyu tekrar kullanılan şişelerde alıyorum.']),
    N('die', 'Einwegflasche', 'Einwegflaschen', 'tek kullanımlık şişe', 'aynveekflaşe', ['{Einwegflaschen} sind schlecht für die Umwelt.', 'Tek kullanımlık şişeler çevre için kötüdür.']),
    N('die', 'Verschwendung', '-', 'israf', 'ferşvendung', ['Das ist eine {Verschwendung} von Wasser.', 'Bu bir su israfı.']),
    V('verschwenden', 'verschwendet', 'hat verschwendet', 'israf etmek', 'ferşvendın', ['Bitte {verschwenden} Sie kein Essen.', 'Lütfen yemek israf etmeyin.']),
    N('der', 'Konsum', '-', 'tüketim', 'konzuum', ['Unser {Konsum} ist zu hoch.', 'Tüketimimiz çok yüksek.']),
  ],
});

// ================================================================ Kapitel 7: Nachrichten und Politik
const siyaset1 = vocab({
  id: 'b2-k-siyaset1',
  after: 'b2-politik',
  title: 'Siyaset (B2-1)',
  about: 'federal hükümet, başbakan, bakanlık, milletvekili, muhalefet, koalisyon, seçim, oy',
  words: [
    N('die', 'Bundesregierung', 'Bundesregierungen', 'federal hükümet', 'bundısreegiirung', ['Die {Bundesregierung} plant ein neues Gesetz.', 'Federal hükümet yeni bir yasa planlıyor.']),
    N('der', 'Bundeskanzler', 'Bundeskanzler', 'başbakan (Almanya)', 'bundıskantslır', ['Der {Bundeskanzler} besucht die Türkei.', 'Başbakan Türkiye’yi ziyaret ediyor.'], { cat: 'meslek' }),
    N('die', 'Bundeskanzlerin', 'Bundeskanzlerinnen', 'başbakan (kadın)', 'bundıskantslırin', ['Die {Bundeskanzlerin} gibt ein Interview.', 'Başbakan bir röportaj veriyor.'], { cat: 'meslek' }),
    N('das', 'Ministerium', 'Ministerien', 'bakanlık', 'ministeerium', ['Das {Ministerium} ist in Berlin.', 'Bakanlık Berlin’de.']),
    N('der', 'Abgeordnete', 'Abgeordneten', 'milletvekili', 'apgeordnıte', ['Der {Abgeordnete} spricht im Bundestag.', 'Milletvekili mecliste konuşuyor.'], { forms: ['Abgeordneter'], cat: 'kisi' }),
    N('die', 'Opposition', 'Oppositionen', 'muhalefet', 'opozitsyoon', ['Die {Opposition} ist gegen das Gesetz.', 'Muhalefet yasaya karşı.']),
    N('die', 'Koalition', 'Koalitionen', 'koalisyon', 'koalitsyoon', ['Die {Koalition} hat die Mehrheit.', 'Koalisyonun çoğunluğu var.']),
    N('der', 'Wahlkampf', 'Wahlkämpfe', 'seçim kampanyası', 'vaalkampf', ['Der {Wahlkampf} beginnt im Sommer.', 'Seçim kampanyası yazın başlıyor.']),
    N('das', 'Wahlergebnis', 'Wahlergebnisse', 'seçim sonucu', 'vaalergeepnis', ['Wir warten auf das {Wahlergebnis}.', 'Seçim sonucunu bekliyoruz.']),
    N('die', 'Stimme', 'Stimmen', 'oy; ses', 'ştime', ['Ich gebe meine {Stimme} der Partei.', 'Oyumu partiye veriyorum.']),
    N('der', 'Wähler', 'Wähler', 'seçmen', 'veelır', ['Die {Wähler} sind unzufrieden.', 'Seçmenler memnun değil.'], { cat: 'kisi' }),
    N('die', 'Wählerin', 'Wählerinnen', 'seçmen (kadın)', 'veelırin', ['Die junge {Wählerin} geht zum ersten Mal wählen.', 'Genç seçmen ilk kez oy vermeye gidiyor.'], { cat: 'kisi' }),
  ],
});

const siyaset2 = vocab({
  id: 'b2-k-siyaset2',
  after: 'b2-politik',
  title: 'Siyaset (B2-2)',
  about: 'aday, yasa tasarısı, karar almak, anayasa, insan hakları, reform, skandal, yolsuzluk',
  words: [
    N('der', 'Kandidat', 'Kandidaten', 'aday', 'kandidaat', ['Der {Kandidat} hat viele Wähler.', 'Adayın çok seçmeni var.'], { cat: 'kisi' }),
    N('die', 'Kandidatin', 'Kandidatinnen', 'aday (kadın)', 'kandidaatin', ['Die {Kandidatin} gewinnt die Wahl.', 'Kadın aday seçimi kazanıyor.'], { cat: 'kisi' }),
    N('der', 'Gesetzentwurf', 'Gesetzentwürfe', 'yasa tasarısı', 'gezetsentvurf', ['Der Bundestag diskutiert den {Gesetzentwurf}.', 'Meclis yasa tasarısını tartışıyor.']),
    V('beschließen', 'beschließt', 'hat beschlossen', 'karar almak', 'beşliisın', ['Die Regierung hat ein neues Gesetz {beschlossen}.', 'Hükümet yeni bir yasa kabul etti.']),
    V('verabschieden', 'verabschiedet', 'hat verabschiedet', 'kabul etmek (yasa)', 'ferapşiidın', ['Das Gesetz wurde {verabschiedet}.', 'Yasa kabul edildi.']),
    N('die', 'Verfassung', 'Verfassungen', 'anayasa', 'ferfasung', ['Die {Verfassung} schützt die Freiheit.', 'Anayasa özgürlüğü korur.']),
    N('das', 'Grundgesetz', '-', 'Anayasa (Almanya)', 'gruntgezets', ['Im {Grundgesetz} stehen unsere Rechte.', 'Anayasada haklarımız yazıyor.']),
    N('die', 'Diktatur', 'Diktaturen', 'diktatörlük', 'diktatuur', ['In einer {Diktatur} gibt es keine Freiheit.', 'Diktatörlükte özgürlük yoktur.']),
    N('die', 'Menschenrechte', '-', 'insan hakları (hep çoğul)', 'menşınrehte', ['Die {Menschenrechte} sind für alle Menschen.', 'İnsan hakları bütün insanlar içindir.']),
    N('die', 'Reform', 'Reformen', 'reform', 'reform', ['Das Land braucht eine {Reform}.', 'Ülkenin bir reforma ihtiyacı var.']),
    N('der', 'Skandal', 'Skandale', 'skandal', 'skandaal', ['Das ist ein {Skandal}!', 'Bu bir skandal!']),
    N('die', 'Korruption', '-', 'yolsuzluk', 'koruptsyoon', ['Die Zeitung berichtet über {Korruption}.', 'Gazete yolsuzluk hakkında haber yapıyor.']),
  ],
});

const hukuk = vocab({
  id: 'b2-k-hukuk',
  title: 'Hukuk ve suç',
  about: 'hâkim, avukat, karar, suç, fail, mağdur, soruşturma, şüphe',
  words: [
    N('der', 'Richter', 'Richter', 'hâkim', 'rihtır', ['Der {Richter} spricht das Urteil.', 'Hâkim kararı açıklıyor.'], { cat: 'meslek' }),
    N('die', 'Richterin', 'Richterinnen', 'hâkim (kadın)', 'rihtırin', ['Die {Richterin} ist sehr streng.', 'Hâkim çok sert.'], { cat: 'meslek' }),
    N('der', 'Anwalt', 'Anwälte', 'avukat', 'anvalt', ['Ich brauche einen {Anwalt}.', 'Bir avukata ihtiyacım var.'], { cat: 'meslek' }),
    N('die', 'Anwältin', 'Anwältinnen', 'avukat (kadın)', 'anveltin', ['Meine Tochter ist {Anwältin}.', 'Kızım avukat.'], { cat: 'meslek' }),
    N('das', 'Urteil', 'Urteile', 'karar, hüküm', 'urtayl', ['Das {Urteil} kommt nächste Woche.', 'Karar gelecek hafta çıkıyor.']),
    N('das', 'Verbrechen', 'Verbrechen', 'suç', 'ferbrehın', ['Das ist ein schweres {Verbrechen}.', 'Bu ağır bir suç.']),
    N('der', 'Täter', 'Täter', 'fail', 'teetır', ['Die Polizei sucht den {Täter}.', 'Polis faili arıyor.'], { cat: 'kisi' }),
    N('die', 'Täterin', 'Täterinnen', 'fail (kadın)', 'teetırin', ['Die {Täterin} ist jung.', 'Fail genç bir kadın.'], { cat: 'kisi' }),
    N('das', 'Opfer', 'Opfer', 'mağdur, kurban', 'opfır', ['Das {Opfer} ist im Krankenhaus.', 'Mağdur hastanede.']),
    N('die', 'Ermittlung', 'Ermittlungen', 'soruşturma', 'ermitlung', ['Die {Ermittlungen} dauern noch.', 'Soruşturma hâlâ sürüyor.']),
    V('ermitteln', 'ermittelt', 'hat ermittelt', 'soruşturma yürütmek', 'ermitıln', ['Die Polizei {ermittelt} gegen den Mann.', 'Polis adam hakkında soruşturma yürütüyor.']),
    N('der', 'Verdacht', '-', 'şüphe (suç)', 'ferdaht', ['Er steht unter {Verdacht}.', 'Şüpheli durumda.']),
  ],
});

const olay = vocab({
  id: 'b2-k-olay',
  title: 'Olaylar ve protesto',
  about: 'savaş, barış, kaçış, felaket, saldırı, gösteri, protesto, tutuklamak, hapishane',
  words: [
    N('der', 'Krieg', 'Kriege', 'savaş', 'kriik', ['Niemand will {Krieg}.', 'Kimse savaş istemez.']),
    N('der', 'Frieden', '-', 'barış', 'friidın', ['Wir wünschen uns {Frieden}.', 'Barış diliyoruz.']),
    N('die', 'Flucht', '-', 'kaçış (zorunlu göç)', 'fluht', ['Nach der {Flucht} lebt die Familie in Deutschland.', 'Kaçıştan sonra aile Almanya’da yaşıyor.']),
    N('die', 'Katastrophe', 'Katastrophen', 'felaket', 'katastroofe', ['Das ist eine {Katastrophe}!', 'Bu bir felaket!']),
    N('der', 'Anschlag', 'Anschläge', 'saldırı', 'anşlaak', ['Es gab einen {Anschlag} auf den Bahnhof.', 'İstasyona bir saldırı oldu.']),
    N('die', 'Demonstration', 'Demonstrationen', 'gösteri, eylem', 'demonstratsyoon', ['Am Samstag gibt es eine {Demonstration}.', 'Cumartesi günü bir gösteri var.']),
    V('demonstrieren', 'demonstriert', 'hat demonstriert', 'gösteri yapmak', 'demonstriirın', ['Die Leute {demonstrieren} für den Frieden.', 'İnsanlar barış için gösteri yapıyor.']),
    N('der', 'Protest', 'Proteste', 'protesto', 'protest', ['Es gibt viel {Protest} gegen den Plan.', 'Plana karşı çok protesto var.']),
    V('protestieren', 'protestiert', 'hat protestiert', 'protesto etmek', 'protestiirın', ['Die Eltern {protestieren} gegen das Gesetz.', 'Veliler yasayı protesto ediyor.']),
    V('verhaften', 'verhaftet', 'hat verhaftet', 'tutuklamak', 'ferhaftın', ['Die Polizei hat den Täter {verhaftet}.', 'Polis faili tutukladı.']),
    N('das', 'Gefängnis', 'Gefängnisse', 'hapishane', 'gefengnis', ['Er muss ins {Gefängnis}.', 'Hapse girmesi gerekiyor.']),
    N('die', 'Pressekonferenz', 'Pressekonferenzen', 'basın toplantısı', 'presekonferents', ['Der Minister gibt eine {Pressekonferenz}.', 'Bakan bir basın toplantısı düzenliyor.']),
  ],
});

const basin1 = vocab({
  id: 'b2-k-basin1',
  title: 'Basın ve yayın (1)',
  about: 'basın özgürlüğü, dergi, belgesel, muhabir, araştırmak, yayımlamak, okur',
  known: ['hohe'],
  words: [
    N('die', 'Pressefreiheit', '-', 'basın özgürlüğü', 'presefrayhayt', ['Die {Pressefreiheit} ist sehr wichtig.', 'Basın özgürlüğü çok önemli.']),
    N('das', 'Magazin', 'Magazine', 'dergi (magazin)', 'magatsiin', ['Ich lese ein {Magazin} über Gesundheit.', 'Sağlık hakkında bir dergi okuyorum.']),
    N('die', 'Reportage', 'Reportagen', 'belgesel haber', 'reportaaje', ['Im Fernsehen läuft eine {Reportage} über die Türkei.', 'Televizyonda Türkiye hakkında bir belgesel var.']),
    N('der', 'Reporter', 'Reporter', 'muhabir', 'reportır', ['Der {Reporter} stellt viele Fragen.', 'Muhabir çok soru soruyor.'], { cat: 'meslek' }),
    N('die', 'Reporterin', 'Reporterinnen', 'muhabir (kadın)', 'reportırin', ['Die {Reporterin} spricht mit vielen Menschen.', 'Muhabir birçok insanla konuşuyor.'], { cat: 'meslek' }),
    V('recherchieren', 'recherchiert', 'hat recherchiert', 'araştırmak (bilgi)', 'reşerşiirın', ['Ich {recherchiere} im Internet.', 'İnternette araştırma yapıyorum.']),
    N('die', 'Recherche', 'Recherchen', 'araştırma (bilgi toplama)', 'reşerşe', ['Die {Recherche} dauert lange.', 'Araştırma uzun sürüyor.']),
    V('veröffentlichen', 'veröffentlicht', 'hat veröffentlicht', 'yayımlamak', 'feröfıntlihın', ['Die Zeitung hat den Artikel {veröffentlicht}.', 'Gazete makaleyi yayımladı.']),
    N('die', 'Veröffentlichung', 'Veröffentlichungen', 'yayın', 'feröfıntlihung', ['Die {Veröffentlichung} ist am Montag.', 'Yayın pazartesi.']),
    N('die', 'Auflage', 'Auflagen', 'tiraj, baskı', 'auflaage', ['Die Zeitung hat eine hohe {Auflage}.', 'Gazetenin tirajı yüksek.']),
    N('der', 'Leser', 'Leser', 'okur', 'leezır', ['Die Zeitung hat viele {Leser}.', 'Gazetenin çok okuru var.'], { cat: 'kisi' }),
    N('die', 'Leserin', 'Leserinnen', 'okur (kadın)', 'leezırin', ['Eine {Leserin} hat uns geschrieben.', 'Bir okur bize yazdı.'], { cat: 'kisi' }),
  ],
});

const basin2 = vocab({
  id: 'b2-k-basin2',
  title: 'Basın ve yayın (2)',
  about: 'izleyici, seyirci, köşe, okur mektubu, ifade özgürlüğü, sansür, güvenilir, tarafsız',
  words: [
    N('der', 'Zuschauer', 'Zuschauer', 'izleyici', 'tsuuşauır', ['Die Sendung hat viele {Zuschauer}.', 'Programın çok izleyicisi var.'], { cat: 'kisi' }),
    N('die', 'Zuschauerin', 'Zuschauerinnen', 'izleyici (kadın)', 'tsuuşauırin', ['Eine {Zuschauerin} hat eine Frage.', 'Bir izleyicinin sorusu var.'], { cat: 'kisi' }),
    N('das', 'Publikum', '-', 'seyirci kitlesi', 'puublikum', ['Das {Publikum} ist sehr groß.', 'Seyirci kitlesi çok büyük.']),
    N('die', 'Rubrik', 'Rubriken', 'köşe, bölüm (gazetede)', 'rubriik', ['Ich lese gern die {Rubrik} Gesundheit.', 'Gazetenin sağlık köşesini okumayı severim.']),
    N('der', 'Leserbrief', 'Leserbriefe', 'okur mektubu', 'leezırbriif', ['Ich schreibe einen {Leserbrief} an die Zeitung.', 'Gazeteye bir okur mektubu yazıyorum.']),
    N('die', 'Meinungsfreiheit', '-', 'ifade özgürlüğü', 'maynungsfrayhayt', ['In Deutschland gibt es {Meinungsfreiheit}.', 'Almanya’da ifade özgürlüğü var.']),
    N('die', 'Zensur', '-', 'sansür', 'tsenzuur', ['In der Diktatur gibt es {Zensur}.', 'Diktatörlükte sansür vardır.']),
    V('zensieren', 'zensiert', 'hat zensiert', 'sansürlemek', 'tsenziirın', ['Die Regierung {zensiert} die Zeitungen.', 'Hükümet gazeteleri sansürlüyor.']),
    N('die', 'Glaubwürdigkeit', '-', 'güvenilirlik (bilgi)', 'glaupvürdihkayt', ['Die {Glaubwürdigkeit} der Medien ist wichtig.', 'Medyanın güvenilirliği önemli.']),
    A('glaubwürdig', 'inandırıcı, güvenilir', 'glaupvürdih', ['Der Bericht ist {glaubwürdig}.', 'Haber inandırıcı.']),
    A('seriös', 'ciddi, güvenilir', 'zeriyöös', ['Das ist eine {seriöse} Zeitung.', 'Bu ciddi bir gazete.']),
    A('sachlich', 'tarafsız, nesnel', 'zahlih', ['Bitte bleiben Sie {sachlich}.', 'Lütfen nesnel kalın.']),
  ],
});

// ================================================================ Kapitel 8: Argumentieren
const arguman1 = vocab({
  id: 'b2-k-arguman1',
  title: 'Argüman ve kanıt',
  about: 'karşı argüman, tez, kanıt, kanıtlamak, gerekçe, ikna edici, itiraz',
  words: [
    N('das', 'Gegenargument', 'Gegenargumente', 'karşı argüman', 'geegınargument', ['Gibt es ein {Gegenargument}?', 'Karşı bir argüman var mı?']),
    N('die', 'These', 'Thesen', 'tez', 'teeze', ['Das ist eine interessante {These}.', 'Bu ilginç bir tez.']),
    N('der', 'Beleg', 'Belege', 'kanıt; makbuz', 'beleek', ['Haben Sie einen {Beleg} dafür?', 'Bunun için bir kanıtınız var mı?']),
    N('der', 'Beweis', 'Beweise', 'delil, kanıt', 'bevays', ['Die Polizei hat keine {Beweise}.', 'Polisin delili yok.']),
    V('beweisen', 'beweist', 'hat bewiesen', 'kanıtlamak', 'bevayzın', ['Können Sie das {beweisen}?', 'Bunu kanıtlayabilir misiniz?']),
    V('belegen', 'belegt', 'hat belegt', 'belgelemek', 'beleegın', ['Die Statistik {belegt} das.', 'İstatistik bunu belgeliyor.']),
    V('begründen', 'begründet', 'hat begründet', 'gerekçelendirmek', 'begründın', ['Bitte {begründen} Sie Ihre Meinung.', 'Lütfen görüşünüzü gerekçelendirin.']),
    N('die', 'Begründung', 'Begründungen', 'gerekçe', 'begründung', ['Die {Begründung} ist logisch.', 'Gerekçe mantıklı.']),
    A('überzeugend', 'ikna edici', 'üübırtsoygınt', ['Das Argument ist sehr {überzeugend}.', 'Argüman çok ikna edici.']),
    N('die', 'Überzeugung', 'Überzeugungen', 'kanaat, inanç', 'üübırtsoygung', ['Das ist meine {Überzeugung}.', 'Bu benim kanaatim.']),
    N('der', 'Einwand', 'Einwände', 'itiraz (görüş)', 'aynvant', ['Haben Sie einen {Einwand}?', 'Bir itirazınız var mı?']),
    V('einwenden', 'wendet ein', 'hat eingewendet', 'itiraz etmek (söz ile)', 'aynvendın', ['Er wendet {ein}, dass es zu teuer ist.', 'Çok pahalı olduğunu söyleyerek itiraz ediyor.']),
  ],
});

const arguman2 = vocab({
  id: 'b2-k-arguman2',
  title: 'Sonuç ve etkiler',
  about: 'onay, ret, tartmak, sonuç çıkarmak, yön, etken, etki, sonuç',
  words: [
    N('die', 'Zustimmung', 'Zustimmungen', 'onay, destek', 'tsuuştimung', ['Der Plan findet viel {Zustimmung}.', 'Plan çok destek görüyor.']),
    N('die', 'Ablehnung', 'Ablehnungen', 'ret', 'apleenung', ['Ich habe eine {Ablehnung} bekommen.', 'Bir ret cevabı aldım.']),
    V('abwägen', 'wägt ab', 'hat abgewogen', 'tartmak, değerlendirmek', 'apveegın', ['Wir müssen die Vor- und Nachteile {abwägen}.', 'Avantajları ve dezavantajları tartmalıyız.']),
    N('die', 'Schlussfolgerung', 'Schlussfolgerungen', 'çıkarım, varılan sonuç', 'şlusfolgırung', ['Was ist Ihre {Schlussfolgerung}?', 'Vardığınız sonuç nedir?']),
    V('folgern', 'folgert', 'hat gefolgert', 'sonuç çıkarmak', 'folgırn', ['Ich {folgere}, dass er recht hat.', 'Onun haklı olduğu sonucunu çıkarıyorum.']),
    N('das', 'Fazit', 'Fazite', 'sonuç (özet)', 'faatsit', ['Mein {Fazit}: Das Buch ist sehr gut.', 'Vardığım sonuç: Kitap çok iyi.']),
    N('der', 'Aspekt', 'Aspekte', 'yön, boyut', 'aspekt', ['Das ist ein wichtiger {Aspekt}.', 'Bu önemli bir yön.']),
    N('der', 'Gesichtspunkt', 'Gesichtspunkte', 'bakış açısı', 'gezihtspunkt', ['Das ist ein neuer {Gesichtspunkt}.', 'Bu yeni bir bakış açısı.']),
    N('die', 'Hinsicht', '-', 'bakım, açı', 'hinziht', ['In jeder {Hinsicht} ist das gut.', 'Bu her bakımdan iyi.']),
    N('der', 'Faktor', 'Faktoren', 'etken', 'faktor', ['Geld ist ein wichtiger {Faktor}.', 'Para önemli bir etken.']),
    N('die', 'Auswirkung', 'Auswirkungen', 'etki, sonuç', 'ausvirkung', ['Die {Auswirkungen} auf die Umwelt sind groß.', 'Çevreye etkileri büyük.']),
    N('die', 'Konsequenz', 'Konsequenzen', 'sonuç (davranışın)', 'konzekvents', ['Das hat {Konsequenzen}!', 'Bunun sonuçları olacak!']),
  ],
});

const arguman3 = vocab({
  id: 'b2-k-arguman3',
  title: 'Değerlendirme (B2)',
  about: 'çözüm önerisi, önlem, eleştirel, nesnel, öznel, tartışmalı, apaçık, şüphesiz',
  words: [
    N('der', 'Lösungsvorschlag', 'Lösungsvorschläge', 'çözüm önerisi', 'löözungsfoorşlaak', ['Haben Sie einen {Lösungsvorschlag}?', 'Bir çözüm öneriniz var mı?']),
    N('die', 'Maßnahme', 'Maßnahmen', 'önlem', 'maasnaame', ['Die Stadt plant neue {Maßnahmen}.', 'Şehir yeni önlemler planlıyor.']),
    A('kritisch', 'eleştirel', 'kritiş', ['Er sieht das sehr {kritisch}.', 'O buna çok eleştirel bakıyor.']),
    A('objektiv', 'nesnel', 'opyektiif', ['Der Bericht ist {objektiv}.', 'Haber nesnel.']),
    A('subjektiv', 'öznel', 'zupyektiif', ['Das ist meine {subjektive} Meinung.', 'Bu benim öznel görüşüm.']),
    A('berechtigt', 'yerinde, haklı', 'berehtiht', ['Ihre Kritik ist {berechtigt}.', 'Eleştiriniz yerinde.']),
    A('fraglich', 'belirsiz, şüpheli', 'fraaklih', ['Es ist {fraglich}, ob er kommt.', 'Gelip gelmeyeceği belirsiz.']),
    A('umstritten', 'tartışmalı', 'umştritın', ['Das Gesetz ist sehr {umstritten}.', 'Yasa çok tartışmalı.']),
    A('offensichtlich', 'apaçık', 'ofınzihtlih', ['Das ist {offensichtlich} falsch.', 'Bu apaçık yanlış.']),
    D('zweifellos', 'şüphesiz', 'tsvayfıllos', ['Das ist {zweifellos} richtig.', 'Bu şüphesiz doğru.']),
    D('keineswegs', 'hiç de değil', 'kaynısveeks', ['Das ist {keineswegs} einfach.', 'Bu hiç de kolay değil.']),
    D('durchaus', 'pekâlâ', 'durhaus', ['Das ist {durchaus} möglich.', 'Bu pekâlâ mümkün.']),
  ],
});

const ozet = vocab({
  id: 'b2-k-ozet',
  title: 'Özetlemek',
  about: 'temelde, prensipte, aslında, genel olarak, sonuçta, ilk olarak',
  words: [
    D('grundsätzlich', 'temelde, genel olarak', 'gruntzetslih', ['Ich bin {grundsätzlich} dafür.', 'Temelde bundan yanayım.']),
    D('prinzipiell', 'prensip olarak', 'printsipyel', ['Das ist {prinzipiell} möglich.', 'Bu prensip olarak mümkün.']),
    P('im Grunde', 'esasen', 'im grunde', ['{Im Grunde} hast du recht.', 'Esasen haklısın.']),
    D('insgesamt', 'genel olarak; toplamda', 'insgezamt', ['Es war {insgesamt} ein guter Tag.', 'Genel olarak iyi bir gündü.']),
    D('letztendlich', 'sonuçta', 'letstendlih', ['Er hat sich {letztendlich} entschieden.', 'Sonunda karar verdi.']),
    D('zunächst', 'önce, ilk olarak', 'tsuuneekst', ['Ich möchte mich {zunächst} vorstellen.', 'Önce kendimi tanıtmak istiyorum.']),
  ],
});

// ================================================================ Kapitel 9: Kultur, Bildung, Verbraucher
const sanat = vocab({
  id: 'b2-k-sanat',
  title: 'Edebiyat ve sanat',
  about: 'edebiyat, roman, şiir, yazar, yayınevi, sanat, sanatçı, tiyatro oyunu, sahne',
  words: [
    N('die', 'Literatur', 'Literaturen', 'edebiyat', 'literatuur', ['Ich interessiere mich für {Literatur}.', 'Edebiyatla ilgileniyorum.']),
    N('der', 'Roman', 'Romane', 'roman', 'romaan', ['Ich lese einen spannenden {Roman}.', 'Sürükleyici bir roman okuyorum.']),
    N('das', 'Gedicht', 'Gedichte', 'şiir', 'gediht', ['Das Kind lernt ein {Gedicht}.', 'Çocuk bir şiir öğreniyor.']),
    N('der', 'Schriftsteller', 'Schriftsteller', 'yazar', 'şriftştelır', ['Der {Schriftsteller} schreibt einen neuen Roman.', 'Yazar yeni bir roman yazıyor.'], { cat: 'meslek' }),
    N('die', 'Schriftstellerin', 'Schriftstellerinnen', 'yazar (kadın)', 'şriftştelırin', ['Die {Schriftstellerin} kommt aus der Türkei.', 'Yazar Türkiye’den geliyor.'], { cat: 'meslek' }),
    N('der', 'Verlag', 'Verlage', 'yayınevi', 'ferlaak', ['Der {Verlag} ist in Berlin.', 'Yayınevi Berlin’de.']),
    N('die', 'Kunst', 'Künste', 'sanat', 'kunst', ['Das Museum zeigt {Kunst} aus der Türkei.', 'Müze Türkiye’den sanat eserleri sergiliyor.']),
    N('der', 'Künstler', 'Künstler', 'sanatçı', 'künstlır', ['Der {Künstler} malt ein Bild.', 'Sanatçı bir resim yapıyor.'], { cat: 'meslek' }),
    N('die', 'Künstlerin', 'Künstlerinnen', 'sanatçı (kadın)', 'künstlırin', ['Die {Künstlerin} hat eine Ausstellung.', 'Sanatçının bir sergisi var.'], { cat: 'meslek' }),
    N('das', 'Theaterstück', 'Theaterstücke', 'tiyatro oyunu', 'teaatırştük', ['Wir sehen ein {Theaterstück}.', 'Bir tiyatro oyunu izliyoruz.']),
    N('die', 'Aufführung', 'Aufführungen', 'temsil, gösteri', 'auffüürung', ['Die {Aufführung} beginnt um 20 Uhr.', 'Temsil saat 20’de başlıyor.']),
    N('die', 'Bühne', 'Bühnen', 'sahne', 'büüne', ['Auf der {Bühne} singt eine Frau.', 'Sahnede bir kadın şarkı söylüyor.']),
  ],
});

const sahne = vocab({
  id: 'b2-k-sahne',
  title: 'Sahne ve müzik',
  about: 'oyuncu, orkestra, eleştirmen, yönetmen, şarkıcı, müzik grubu, miras, anıt',
  words: [
    N('der', 'Schauspieler', 'Schauspieler', 'aktör', 'şauşpiilır', ['Der {Schauspieler} ist sehr bekannt.', 'Aktör çok tanınıyor.'], { cat: 'meslek' }),
    N('die', 'Schauspielerin', 'Schauspielerinnen', 'aktris', 'şauşpiilırin', ['Die {Schauspielerin} spielt sehr gut.', 'Aktris çok iyi oynuyor.'], { cat: 'meslek' }),
    N('das', 'Orchester', 'Orchester', 'orkestra', 'orkestır', ['Das {Orchester} spielt heute Abend.', 'Orkestra bu akşam çalıyor.']),
    N('der', 'Kritiker', 'Kritiker', 'eleştirmen', 'kriitikır', ['Der {Kritiker} findet den Film schlecht.', 'Eleştirmen filmi kötü buluyor.'], { cat: 'meslek' }),
    N('die', 'Rezension', 'Rezensionen', 'eleştiri yazısı', 'retsenzyoon', ['Ich lese eine {Rezension} über das Buch.', 'Kitap hakkında bir eleştiri yazısı okuyorum.']),
    N('die', 'Regie', '-', 'yönetmenlik', 'reejii', ['Die {Regie} ist sehr gut.', 'Yönetmenlik çok iyi.']),
    N('der', 'Regisseur', 'Regisseure', 'yönetmen', 'rejisöör', ['Der {Regisseur} ist aus Istanbul.', 'Yönetmen İstanbullu.'], { cat: 'meslek' }),
    N('der', 'Sänger', 'Sänger', 'şarkıcı', 'zengır', ['Der {Sänger} singt sehr schön.', 'Şarkıcı çok güzel söylüyor.'], { cat: 'meslek' }),
    N('die', 'Sängerin', 'Sängerinnen', 'şarkıcı (kadın)', 'zengırin', ['Die {Sängerin} ist sehr beliebt.', 'Şarkıcı çok sevilir.'], { cat: 'meslek' }),
    N('die', 'Band', 'Bands', 'müzik grubu', 'bent', ['Mein Sohn spielt in einer {Band}.', 'Oğlum bir müzik grubunda çalıyor.']),
    N('das', 'Erbe', '-', 'miras', 'erbe', ['Das Haus ist ein {Erbe} von meinem Vater.', 'Ev babamdan kalma bir miras.']),
    N('das', 'Denkmal', 'Denkmäler', 'anıt', 'denkmaal', ['Das {Denkmal} steht im Zentrum.', 'Anıt merkezde duruyor.']),
  ],
});

const egitim = vocab({
  id: 'b2-k-egitim',
  title: 'Eğitim ve üniversite',
  about: 'eğitim, eğitim sistemi, dönem, ders, seminer, ödev, burs, kültürel, tarihî',
  words: [
    N('die', 'Bildung', '-', 'eğitim', 'bildung', ['{Bildung} ist der Schlüssel zum Erfolg.', 'Eğitim başarının anahtarıdır.']),
    N('das', 'Bildungssystem', 'Bildungssysteme', 'eğitim sistemi', 'bildungszüsteem', ['Das {Bildungssystem} ist kompliziert.', 'Eğitim sistemi karmaşık.']),
    N('das', 'Semester', 'Semester', 'yarıyıl, dönem (üniversite)', 'zemestır', ['Das {Semester} beginnt im Oktober.', 'Dönem ekimde başlıyor.']),
    N('die', 'Vorlesung', 'Vorlesungen', 'ders (üniversitede)', 'foorleezung', ['Die {Vorlesung} ist sehr voll.', 'Ders çok kalabalık.']),
    N('das', 'Seminar', 'Seminare', 'seminer', 'zeminaar', ['Im {Seminar} diskutieren wir viel.', 'Seminerde çok tartışıyoruz.']),
    N('die', 'Hausarbeit', 'Hausarbeiten', 'dönem ödevi (yazılı)', 'hausarbayt', ['Ich schreibe eine {Hausarbeit}.', 'Bir dönem ödevi yazıyorum.']),
    N('das', 'Stipendium', 'Stipendien', 'burs', 'ştipendium', ['Meine Tochter bekommt ein {Stipendium}.', 'Kızım burs alıyor.']),
    A('kulturell', 'kültürel', 'kulturel', ['Die Stadt hat ein großes {kulturelles} Angebot.', 'Şehrin kültürel etkinlikleri çok.']),
    A('historisch', 'tarihî', 'histooriş', ['Das ist ein {historisches} Gebäude.', 'Bu tarihî bir bina.']),
  ],
});

const tuketici1 = vocab({
  id: 'b2-k-tuketici1',
  title: 'Tüketici hakları (1)',
  about: 'ev eşyası sigortası, yan gider hesabı, kira indirimi, gürültü, tüketici, yasal garanti',
  words: [
    N('der', 'Hausrat', '-', 'ev eşyaları', 'hausraat', ['Unser {Hausrat} ist nicht viel wert.', 'Ev eşyalarımız pek değerli değil.']),
    N('die', 'Hausratversicherung', 'Hausratversicherungen', 'ev eşyası sigortası', 'hausraatferzihırung', ['Die {Hausratversicherung} bezahlt den Schaden.', 'Ev eşyası sigortası hasarı ödüyor.']),
    N('die', 'Nebenkostenabrechnung', 'Nebenkostenabrechnungen', 'yan gider hesap dökümü', 'neebınkostınaprehnung', ['Die {Nebenkostenabrechnung} kommt einmal im Jahr.', 'Yan gider hesabı yılda bir kez gelir.']),
    N('die', 'Mietminderung', 'Mietminderungen', 'kira indirimi (kusur nedeniyle)', 'miitmindırung', ['Die Heizung ist kaputt, ich verlange eine {Mietminderung}.', 'Kalorifer bozuk, kira indirimi talep ediyorum.']),
    N('die', 'Lärmbelästigung', 'Lärmbelästigungen', 'gürültü rahatsızlığı', 'lermbelestigung', ['Die Party ist eine {Lärmbelästigung}.', 'Parti gürültü rahatsızlığına yol açıyor.']),
    N('die', 'Hausverwaltung', 'Hausverwaltungen', 'apartman yönetimi', 'hausfervaltung', ['Bitte rufen Sie die {Hausverwaltung} an.', 'Lütfen apartman yönetimini arayın.']),
    N('der', 'Umbau', 'Umbauten', 'tadilat', 'umbau', ['Wegen des {Umbaus} ist das Geschäft geschlossen.', 'Tadilat nedeniyle dükkân kapalı.']),
    N('der', 'Verbraucherschutz', '-', 'tüketiciyi koruma', 'ferbrauhırşuts', ['Der {Verbraucherschutz} ist wichtig.', 'Tüketiciyi korumak önemlidir.']),
    N('der', 'Verbraucher', 'Verbraucher', 'tüketici', 'ferbrauhır', ['Der {Verbraucher} hat Rechte.', 'Tüketicinin hakları var.'], { cat: 'kisi' }),
    N('die', 'Verbraucherin', 'Verbraucherinnen', 'tüketici (kadın)', 'ferbrauhırin', ['Als {Verbraucherin} kenne ich meine Rechte.', 'Tüketici olarak haklarımı biliyorum.'], { cat: 'kisi' }),
    N('die', 'Gewährleistung', 'Gewährleistungen', 'yasal garanti', 'geveerlaystung', ['Die {Gewährleistung} dauert zwei Jahre.', 'Yasal garanti iki yıl sürer.']),
    N('der', 'Kaufvertrag', 'Kaufverträge', 'satış sözleşmesi', 'kauffertraak', ['Wir unterschreiben den {Kaufvertrag}.', 'Satış sözleşmesini imzalıyoruz.']),
  ],
});

const tuketici2 = vocab({
  id: 'b2-k-tuketici2',
  title: 'Tüketici hakları (2)',
  about: 'sözleşmeden cayma, iptal etmek, tazminat, sorumluluk, ödeme uyarısı, kredi, ipotek',
  words: [
    N('der', 'Rücktritt', 'Rücktritte', 'cayma; istifa', 'rüktrit', ['Der {Rücktritt} vom Vertrag ist möglich.', 'Sözleşmeden cayma mümkün.']),
    V('widerrufen', 'widerruft', 'hat widerrufen', 'iptal etmek, geri almak', 'viidırruufın', ['Sie können den Vertrag innerhalb von 14 Tagen {widerrufen}.', 'Sözleşmeyi 14 gün içinde iptal edebilirsiniz.']),
    N('der', 'Schadensersatz', '-', 'tazminat (zarar)', 'şaadınserzats', ['Ich verlange {Schadensersatz}.', 'Tazminat talep ediyorum.']),
    V('haften', 'haftet', 'hat gehaftet', 'hukuken sorumlu olmak', 'haftın', ['Eltern {haften} für ihre Kinder.', 'Ebeveynler çocuklarından sorumludur.']),
    N('die', 'Haftung', '-', 'hukukî sorumluluk', 'haftung', ['Wer trägt die {Haftung}?', 'Sorumluluk kimde?']),
    V('mahnen', 'mahnt', 'hat gemahnt', 'ödeme uyarısı göndermek', 'maanın', ['Die Firma {mahnt} mich.', 'Firma bana ödeme uyarısı gönderiyor.']),
    N('das', 'Inkasso', '-', 'borç tahsili', 'inkaso', ['Die Rechnung ist jetzt beim {Inkasso}.', 'Fatura şimdi borç tahsil şirketinde.']),
    N('das', 'Darlehen', 'Darlehen', 'kredi, borç para', 'daarleeın', ['Wir brauchen ein {Darlehen} für das Haus.', 'Ev için krediye ihtiyacımız var.']),
    N('die', 'Hypothek', 'Hypotheken', 'ipotek', 'hüpoteek', ['Das Haus hat eine {Hypothek}.', 'Evin ipoteği var.']),
  ],
});

// ================================================================ Block 2: häufige B2-Verben, Nomen und Adjektive
const fiil1 = vocab({
  id: 'b2-k-fiil1',
  title: 'Önemli fiiller (B2-1)',
  about: 'üstesinden gelmek, etkilemek, katkıda bulunmak, dikkate almak, değerlendirmek, mümkün kılmak',
  words: [
    V('bewältigen', 'bewältigt', 'hat bewältigt', 'üstesinden gelmek', 'beveltigın', ['Wir haben die Krise gut {bewältigt}.', 'Krizin üstesinden iyi geldik.']),
    V('beeinflussen', 'beeinflusst', 'hat beeinflusst', 'etkilemek', 'beaynflusın', ['Das Wetter {beeinflusst} meine Laune.', 'Hava ruh hâlimi etkiliyor.']),
    V('beitragen', 'trägt bei', 'hat beigetragen', 'katkıda bulunmak', 'baytraagın', ['Jeder kann zum Umweltschutz {beitragen}.', 'Herkes çevre korumaya katkıda bulunabilir.']),
    V('berücksichtigen', 'berücksichtigt', 'hat berücksichtigt', 'dikkate almak', 'berükzihtigın', ['Bitte {berücksichtigen} Sie meine Wünsche.', 'Lütfen isteklerimi dikkate alın.']),
    V('betreffen', 'betrifft', 'hat betroffen', 'ilgilendirmek', 'betrefın', ['Das Problem {betrifft} uns alle.', 'Sorun hepimizi ilgilendiriyor.']),
    V('bewerten', 'bewertet', 'hat bewertet', 'değerlendirmek', 'beveertın', ['Die Kunden {bewerten} das Hotel sehr gut.', 'Müşteriler oteli çok iyi değerlendiriyor.']),
    V('bezeichnen', 'bezeichnet', 'hat bezeichnet', 'adlandırmak', 'betsayhnın', ['Wie {bezeichnet} man das auf Deutsch?', 'Buna Almancada ne denir?']),
    V('darstellen', 'stellt dar', 'hat dargestellt', 'göstermek, tasvir etmek', 'daarştelın', ['Das Bild stellt eine Familie {dar}.', 'Resim bir aileyi tasvir ediyor.']),
    V('durchführen', 'führt durch', 'hat durchgeführt', 'gerçekleştirmek', 'durhfüürın', ['Wir führen eine Umfrage {durch}.', 'Bir anket gerçekleştiriyoruz.']),
    V('ermöglichen', 'ermöglicht', 'hat ermöglicht', 'mümkün kılmak', 'ermööklihın', ['Das Geld {ermöglicht} ihr das Studium.', 'Para ona üniversite okumayı mümkün kılıyor.']),
    V('erfordern', 'erfordert', 'hat erfordert', 'gerektirmek', 'erfordırn', ['Die Arbeit {erfordert} viel Geduld.', 'İş çok sabır gerektiriyor.']),
    V('festlegen', 'legt fest', 'hat festgelegt', 'belirlemek', 'festleegın', ['Wir legen den Termin {fest}.', 'Randevuyu belirliyoruz.']),
  ],
});

const fiil2 = vocab({
  id: 'b2-k-fiil2',
  title: 'Önemli fiiller (B2-2)',
  about: 'tespit etmek, desteklemek, vurgulamak, düşünmek, azalmak, etkilemek, hayata geçirmek',
  words: [
    V('feststellen', 'stellt fest', 'hat festgestellt', 'tespit etmek', 'festştelın', ['Der Arzt stellt eine Entzündung {fest}.', 'Doktor bir iltihap tespit ediyor.']),
    V('fördern', 'fördert', 'hat gefördert', 'desteklemek, teşvik etmek', 'fördırn', ['Die Stadt {fördert} die Kultur.', 'Şehir kültürü destekliyor.']),
    V('gewährleisten', 'gewährleistet', 'hat gewährleistet', 'güvence altına almak', 'geveerlaystın', ['Die Firma {gewährleistet} die Sicherheit.', 'Firma güvenliği garanti ediyor.']),
    V('hervorheben', 'hebt hervor', 'hat hervorgehoben', 'vurgulamak', 'herfoorheebın', ['Ich möchte das Problem {hervorheben}.', 'Bu sorunu vurgulamak istiyorum.']),
    V('nachdenken', 'denkt nach', 'hat nachgedacht', 'üzerinde düşünmek', 'naahdenkın', ['Ich muss darüber {nachdenken}.', 'Bunun üzerinde düşünmem lazım.']),
    V('nachlassen', 'lässt nach', 'hat nachgelassen', 'azalmak, hafiflemek', 'naahlasın', ['Die Schmerzen lassen {nach}.', 'Ağrılar hafifliyor.'], { ich: '–' }),
    V('sich auseinandersetzen', 'setzt sich auseinander', 'hat sich auseinandergesetzt', 'ele almak, uğraşmak (mit)', 'zih auseynandırzetsın', ['Wir müssen uns mit dem Problem {auseinandersetzen}.', 'Sorunu ele almalıyız.']),
    V('sich auswirken', 'wirkt sich aus', 'hat sich ausgewirkt', 'etki etmek (auf)', 'zih ausvirkın', ['Der Stress wirkt sich auf die Gesundheit {aus}.', 'Stres sağlığı etkiliyor.'], { ich: '–' }),
    V('sich ergeben', 'ergibt sich', 'hat sich ergeben', 'ortaya çıkmak', 'zih ergeebın', ['Es {ergibt} sich ein neues Problem.', 'Yeni bir sorun ortaya çıkıyor.'], { ich: '–' }),
    V('sich herausstellen', 'stellt sich heraus', 'hat sich herausgestellt', 'anlaşılmak', 'zih herausştelın', ['Es hat sich {herausgestellt}, dass er recht hatte.', 'Onun haklı olduğu anlaşıldı.'], { ich: '–' }),
    V('umsetzen', 'setzt um', 'hat umgesetzt', 'hayata geçirmek', 'umzetsın', ['Wir setzen den Plan {um}.', 'Planı hayata geçiriyoruz.']),
    V('unterscheiden', 'unterscheidet', 'hat unterschieden', 'ayırt etmek', 'untırşaydın', ['Ich kann die Zwillinge nicht {unterscheiden}.', 'İkizleri birbirinden ayıramıyorum.']),
  ],
});

const fiil3 = vocab({
  id: 'b2-k-fiil3',
  title: 'Önemli fiiller (B2-3)',
  about: 'açıklığa kavuşturmak, aktarmak, sebep olmak, dayanmak, karşılamak, geçerli olmak',
  words: [
    V('verdeutlichen', 'verdeutlicht', 'hat verdeutlicht', 'açıkça göstermek', 'ferdoytlihın', ['Das Beispiel {verdeutlicht} das Problem.', 'Örnek sorunu açıkça gösteriyor.']),
    V('vermitteln', 'vermittelt', 'hat vermittelt', 'aktarmak; aracılık etmek', 'fermitıln', ['Die Lehrerin {vermittelt} Wissen.', 'Öğretmen bilgi aktarıyor.']),
    V('verursachen', 'verursacht', 'hat verursacht', 'sebep olmak', 'feruurzahın', ['Rauchen {verursacht} Krebs.', 'Sigara kansere yol açar.']),
    V('vorkommen', 'kommt vor', 'ist vorgekommen', 'olmak, rastlanmak', 'foorkomın', ['Das kann {vorkommen}.', 'Böyle şeyler olabilir.'], { ich: '–' }),
    V('beruhen', 'beruht', 'hat beruht', 'dayanmak (auf)', 'beruuın', ['Der Film {beruht} auf einer wahren Geschichte.', 'Film gerçek bir hikâyeye dayanıyor.'], { ich: '–' }),
    V('sich beziehen', 'bezieht sich', 'hat sich bezogen', 'atıfta bulunmak (auf)', 'zih betsiiın', ['Ich {beziehe} mich auf Ihren Brief.', 'Mektubunuza atıfta bulunuyorum.']),
    V('entsprechen', 'entspricht', 'hat entsprochen', 'karşılamak, uymak', 'entşprehın', ['Das {entspricht} nicht meinen Erwartungen.', 'Bu beklentilerimi karşılamıyor.']),
    V('gelten', 'gilt', 'hat gegolten', 'geçerli olmak', 'geltın', ['Die Regel {gilt} für alle.', 'Kural herkes için geçerli.']),
    V('herrschen', 'herrscht', 'hat geherrscht', 'hâkim olmak', 'herşın', ['Hier {herrscht} Ordnung.', 'Burada düzen hâkim.']),
    V('stammen', 'stammt', 'hat gestammt', 'kökeni olmak', 'ştamın', ['Meine Familie {stammt} aus Ankara.', 'Ailem Ankaralı.']),
    V('überwiegen', 'überwiegt', 'hat überwogen', 'ağır basmak', 'üübırviigın', ['Die Vorteile {überwiegen}.', 'Avantajlar ağır basıyor.'], { ich: '–' }),
    V('verfügen', 'verfügt', 'hat verfügt', 'sahip olmak (über)', 'ferfüügın', ['Das Hotel {verfügt} über einen Parkplatz.', 'Otelin bir otoparkı var.']),
  ],
});

const kavram1 = vocab({
  id: 'b2-k-kavram1',
  title: 'Soyut kavramlar (1)',
  about: 'yaklaşım, vesile, hak, boyut, ihtiyaç, alan, bilinç, temel, zorluk, arka plan',
  words: [
    N('der', 'Ansatz', 'Ansätze', 'yaklaşım', 'anzats', ['Das ist ein guter {Ansatz}.', 'Bu iyi bir yaklaşım.']),
    N('der', 'Anlass', 'Anlässe', 'vesile, sebep', 'anlas', ['Der {Anlass} ist ein Geburtstag.', 'Vesile bir doğum günü.']),
    N('der', 'Anspruch', 'Ansprüche', 'hak (talep)', 'anşpruh', ['Sie haben {Anspruch} auf Urlaub.', 'İzin hakkınız var.']),
    N('das', 'Ausmaß', 'Ausmaße', 'boyut', 'ausmaas', ['Das {Ausmaß} der Katastrophe ist groß.', 'Felaketin boyutu büyük.']),
    N('der', 'Bedarf', '-', 'ihtiyaç', 'bedarf', ['Bei {Bedarf} rufen Sie mich an.', 'İhtiyaç olursa beni arayın.']),
    N('das', 'Bedürfnis', 'Bedürfnisse', 'gereksinim', 'bedürfnis', ['Schlaf ist ein {Bedürfnis}.', 'Uyku bir gereksinimdir.']),
    N('der', 'Bereich', 'Bereiche', 'alan', 'berayh', ['Sie arbeitet im {Bereich} Pflege.', 'Bakım alanında çalışıyor.']),
    N('das', 'Bewusstsein', '-', 'bilinç, farkındalık', 'bevustzayn', ['Das {Bewusstsein} für die Umwelt wächst.', 'Çevre bilinci artıyor.']),
    N('die', 'Erkenntnis', 'Erkenntnisse', 'bulgu, kavrayış', 'erkentnis', ['Die Forschung bringt neue {Erkenntnisse}.', 'Araştırma yeni bulgular getiriyor.']),
    N('die', 'Grundlage', 'Grundlagen', 'temel', 'gruntlaage', ['Sprache ist die {Grundlage} für Integration.', 'Dil uyumun temelidir.']),
    N('die', 'Herausforderung', 'Herausforderungen', 'zorluk, meydan okuma', 'herausfordırung', ['Die neue Stelle ist eine {Herausforderung}.', 'Yeni iş bir meydan okuma.']),
    N('der', 'Hintergrund', 'Hintergründe', 'arka plan', 'hintırgrunt', ['Ich kenne den {Hintergrund} nicht.', 'Arka planı bilmiyorum.']),
  ],
});

const kavram2 = vocab({
  id: 'b2-k-kavram2',
  title: 'Soyut kavramlar (2)',
  about: 'ilgi, ayrıntı, ölçüt, belirti, yöntem, odak, seviye, ilke, süreç, çerçeve',
  words: [
    N('das', 'Interesse', 'Interessen', 'ilgi', 'interese', ['Danke für Ihr {Interesse}.', 'İlginiz için teşekkürler.']),
    N('das', 'Detail', 'Details', 'ayrıntı', 'detay', ['Erzählen Sie mir alle {Details}.', 'Bana bütün ayrıntıları anlatın.']),
    N('der', 'Maßstab', 'Maßstäbe', 'ölçüt', 'maasştaap', ['Das ist kein guter {Maßstab}.', 'Bu iyi bir ölçüt değil.']),
    N('das', 'Merkmal', 'Merkmale', 'özellik, belirti', 'merkmaal', ['Ein {Merkmal} der Krankheit ist Fieber.', 'Hastalığın bir belirtisi ateştir.']),
    N('die', 'Methode', 'Methoden', 'yöntem', 'metoode', ['Das ist eine gute {Methode} zum Lernen.', 'Bu öğrenmek için iyi bir yöntem.']),
    N('der', 'Mittelpunkt', 'Mittelpunkte', 'merkez, odak', 'mitılpunkt', ['Das Kind steht im {Mittelpunkt}.', 'Çocuk ilgi odağında.']),
    N('das', 'Motiv', 'Motive', 'sebep, güdü', 'motiif', ['Das {Motiv} ist nicht klar.', 'Sebep belli değil.']),
    N('das', 'Niveau', 'Niveaus', 'seviye', 'nivoo', ['Das {Niveau} ist sehr gut.', 'Seviye çok iyi.']),
    N('das', 'Prinzip', 'Prinzipien', 'ilke, prensip', 'printsiip', ['Das ist eine Frage des {Prinzips}.', 'Bu bir prensip meselesi.']),
    N('der', 'Prozess', 'Prozesse', 'süreç; dava', 'protses', ['Lernen ist ein {Prozess}, der Zeit braucht.', 'Öğrenmek zaman alan bir süreçtir.']),
    N('der', 'Rahmen', 'Rahmen', 'çerçeve, kapsam', 'raamın', ['Im {Rahmen} des Projekts lernen wir viel.', 'Proje kapsamında çok şey öğreniyoruz.']),
    N('der', 'Schwerpunkt', 'Schwerpunkte', 'odak noktası', 'şveerpunkt', ['Der {Schwerpunkt} ist das Sprechen.', 'Odak noktası konuşmak.']),
  ],
});

const kavram3 = vocab({
  id: 'b2-k-kavram3',
  title: 'Soyut kavramlar (3)',
  about: 'yapı, eğilim, koşul, işlem, karşılaştırma, değişim, değer, fırsat, alışkanlık, fikir',
  known: ['wichtiger', 'schlechte'],
  words: [
    N('die', 'Struktur', 'Strukturen', 'yapı', 'ştruktuur', ['Der Text hat eine klare {Struktur}.', 'Metnin açık bir yapısı var.']),
    N('die', 'Tendenz', 'Tendenzen', 'eğilim', 'tendents', ['Die {Tendenz} ist positiv.', 'Eğilim olumlu.']),
    N('der', 'Umgang', '-', 'ilişki, davranış biçimi (mit)', 'umgang', ['Der {Umgang} mit Kunden ist wichtig.', 'Müşterilerle ilişki önemli.']),
    N('der', 'Umstand', 'Umstände', 'koşul, durum', 'umştant', ['Die {Umstände} sind schwierig.', 'Koşullar zor.']),
    N('das', 'Verfahren', 'Verfahren', 'işlem; dava', 'ferfaarın', ['Das {Verfahren} dauert drei Monate.', 'İşlem üç ay sürüyor.']),
    N('der', 'Vergleich', 'Vergleiche', 'karşılaştırma', 'ferglayh', ['Im {Vergleich} zu gestern ist es heute warm.', 'Düne kıyasla bugün hava sıcak.']),
    N('der', 'Vorgang', 'Vorgänge', 'süreç, işlem', 'foorgang', ['Der {Vorgang} ist kompliziert.', 'İşlem karmaşık.']),
    N('der', 'Wandel', '-', 'değişim', 'vandıl', ['Die Gesellschaft ist im {Wandel}.', 'Toplum değişim içinde.']),
    N('der', 'Wert', 'Werte', 'değer', 'veert', ['Familie ist für mich ein wichtiger {Wert}.', 'Aile benim için önemli bir değer.']),
    N('die', 'Gelegenheit', 'Gelegenheiten', 'fırsat', 'geleegınhayt', ['Das ist eine gute {Gelegenheit}.', 'Bu iyi bir fırsat.']),
    N('die', 'Gewohnheit', 'Gewohnheiten', 'alışkanlık', 'gevoonhayt', ['Rauchen ist eine schlechte {Gewohnheit}.', 'Sigara içmek kötü bir alışkanlık.']),
    N('die', 'Vorstellung', 'Vorstellungen', 'fikir, tasavvur', 'foorştelung', ['Ich habe keine {Vorstellung}, wie das geht.', 'Bunun nasıl olduğuna dair hiçbir fikrim yok.']),
  ],
});

const kavram4 = vocab({
  id: 'b2-k-kavram4',
  title: 'Kavramlar ve fiiller',
  about: 'bakış açısı, olgu, öncelik, kabul etmek, izin vermek, temsil etmek, paylaşmak, yararlanmak',
  words: [
    N('die', 'Perspektive', 'Perspektiven', 'gelecek umudu; bakış açısı', 'perspektiive', ['Junge Leute brauchen eine {Perspektive}.', 'Gençlerin bir gelecek umuduna ihtiyacı var.']),
    N('das', 'Phänomen', 'Phänomene', 'olgu', 'fenomeen', ['Das ist ein neues {Phänomen}.', 'Bu yeni bir olgu.']),
    N('die', 'Priorität', 'Prioritäten', 'öncelik', 'prioriteet', ['Die Familie hat für mich {Priorität}.', 'Benim için aile öncelikli.']),
    V('zugeben', 'gibt zu', 'hat zugegeben', 'kabul etmek, itiraf etmek', 'tsuugeebın', ['Er gibt seinen Fehler {zu}.', 'Hatasını kabul ediyor.']),
    V('zulassen', 'lässt zu', 'hat zugelassen', 'izin vermek', 'tsuulasın', ['Das kann ich nicht {zulassen}.', 'Buna izin veremem.']),
    V('vertreten', 'vertritt', 'hat vertreten', 'temsil etmek', 'fertreetın', ['Der Anwalt {vertritt} mich vor Gericht.', 'Avukat beni mahkemede temsil ediyor.']),
    V('vorsehen', 'sieht vor', 'hat vorgesehen', 'öngörmek', 'foorzeeın', ['Das Gesetz sieht eine Strafe {vor}.', 'Yasa bir ceza öngörüyor.']),
    V('zählen', 'zählt', 'hat gezählt', 'saymak', 'tseelın', ['Das Kind {zählt} bis zehn.', 'Çocuk ona kadar sayıyor.']),
    V('teilen', 'teilt', 'hat geteilt', 'paylaşmak; bölmek', 'taylın', ['Wir {teilen} das Essen.', 'Yemeği paylaşıyoruz.']),
    V('leiden', 'leidet', 'hat gelitten', 'acı çekmek (unter/an)', 'laydın', ['Sie {leidet} unter Kopfschmerzen.', 'Baş ağrısı çekiyor.']),
    V('mangeln', 'mangelt', 'hat gemangelt', 'eksik olmak', 'mangıln', ['Es {mangelt} an Zeit.', 'Zaman eksik.'], { ich: '–' }),
    V('nutzen', 'nutzt', 'hat genutzt', 'yararlanmak, kullanmak', 'nutsın', ['Ich {nutze} die Gelegenheit.', 'Fırsattan yararlanıyorum.'], { id: 'nutzen-v' }),
  ],
});

const degisim = vocab({
  id: 'b2-k-degisim',
  title: 'Artış ve azalış',
  about: 'artmak, azalmak, dalgalanmak, iyileşmek, kötüleşmek, artırmak, düşürmek, yetmek',
  words: [
    V('zunehmen', 'nimmt zu', 'hat zugenommen', 'artmak; kilo almak', 'tsuuneemın', ['Der Verkehr nimmt immer mehr {zu}.', 'Trafik giderek artıyor.']),
    V('zurückgehen', 'geht zurück', 'ist zurückgegangen', 'azalmak, düşmek', 'tsurükgeeın', ['Die Arbeitslosigkeit geht {zurück}.', 'İşsizlik azalıyor.']),
    V('schwanken', 'schwankt', 'hat geschwankt', 'dalgalanmak', 'şvankın', ['Die Preise {schwanken} stark.', 'Fiyatlar çok dalgalanıyor.'], { ich: '–' }),
    V('sich verbessern', 'verbessert sich', 'hat sich verbessert', 'iyileşmek', 'zih ferbesırn', ['Mein Deutsch hat sich {verbessert}.', 'Almancam gelişti.']),
    V('sich verschlechtern', 'verschlechtert sich', 'hat sich verschlechtert', 'kötüleşmek', 'zih ferşlehtırn', ['Das Wetter {verschlechtert} sich.', 'Hava kötüleşiyor.']),
    V('verringern', 'verringert', 'hat verringert', 'azaltmak', 'ferringırn', ['Wir müssen den Verbrauch {verringern}.', 'Tüketimi azaltmalıyız.']),
    V('erhöhen', 'erhöht', 'hat erhöht', 'artırmak', 'erhööın', ['Der Vermieter {erhöht} die Miete.', 'Ev sahibi kirayı artırıyor.']),
    V('senken', 'senkt', 'hat gesenkt', 'düşürmek', 'zenkın', ['Die Firma {senkt} die Preise.', 'Firma fiyatları düşürüyor.']),
    V('ansteigen', 'steigt an', 'ist angestiegen', 'yükselmek', 'anştaygın', ['Die Temperatur steigt {an}.', 'Sıcaklık yükseliyor.'], { ich: '–' }),
    V('ausreichen', 'reicht aus', 'hat ausgereicht', 'yetmek', 'ausrayhın', ['Das Geld reicht nicht {aus}.', 'Para yetmiyor.'], { ich: '–' }),
    V('schaden', 'schadet', 'hat geschadet', 'zarar vermek', 'şaadın', ['Rauchen {schadet} der Gesundheit.', 'Sigara sağlığa zarar verir.'], { id: 'schaden-v' }),
    N('der', 'Anstieg', 'Anstiege', 'artış', 'anştiik', ['Der {Anstieg} der Preise ist ein Problem.', 'Fiyatlardaki artış bir sorun.']),
  ],
});

const kisilik1 = vocab({
  id: 'b2-k-kisilik1',
  title: 'Kişilik (B2-1)',
  about: 'hırslı, sakin, hassas, bencil, açık fikirli, içine kapanık, azimli, esprili',
  words: [
    A('ehrgeizig', 'hırslı', 'eergaytsih', ['Meine Tochter ist sehr {ehrgeizig}.', 'Kızım çok hırslı.']),
    A('gelassen', 'sakin, soğukkanlı', 'gelasın', ['Er bleibt immer {gelassen}.', 'O her zaman sakin kalır.']),
    A('empfindlich', 'hassas, alıngan', 'empfintlih', ['Meine Haut ist sehr {empfindlich}.', 'Cildim çok hassas.']),
    A('egoistisch', 'bencil', 'egoistiş', ['Das ist sehr {egoistisch}.', 'Bu çok bencilce.']),
    A('aufgeschlossen', 'açık fikirli', 'aufgeşlosın', ['Meine Nachbarin ist sehr {aufgeschlossen}.', 'Komşum çok açık fikirli.']),
    A('verschlossen', 'içine kapanık', 'ferşlosın', ['Der Junge ist sehr {verschlossen}.', 'Çocuk çok içine kapanık.']),
    A('spontan', 'anlık, plansız', 'şpontaan', ['Wir machen {spontan} einen Ausflug.', 'Plansızca bir geziye çıkıyoruz.']),
    A('zielstrebig', 'azimli', 'tsiilştreebih', ['Er ist sehr {zielstrebig}.', 'Çok azimli.']),
    A('temperamentvoll', 'hareketli, ateşli', 'temperamentfol', ['Meine Tante ist sehr {temperamentvoll}.', 'Teyzem çok hareketli biri.']),
    A('humorvoll', 'esprili', 'humoorfol', ['Unser Lehrer ist sehr {humorvoll}.', 'Öğretmenimiz çok esprili.']),
    A('launisch', 'huysuz', 'launiş', ['Heute ist er sehr {launisch}.', 'Bugün çok huysuz.']),
    A('sensibel', 'duyarlı, hassas', 'zenziibıl', ['Das Kind ist sehr {sensibel}.', 'Çocuk çok duyarlı.']),
  ],
});

const kisilik2 = vocab({
  id: 'b2-k-kisilik2',
  title: 'Kişilik (B2-2)',
  about: 'görev bilinci, sorumluluk sahibi, uyumlu, girişken, coşku, çaresizlik, merak, hırs',
  words: [
    A('pflichtbewusst', 'görev bilinci olan', 'pflihtbevust', ['Sie ist sehr {pflichtbewusst}.', 'Görev bilinci çok yüksek.']),
    A('verantwortungsbewusst', 'sorumluluk sahibi', 'ferantvortungsbevust', ['Er ist ein {verantwortungsbewusster} Vater.', 'O sorumluluk sahibi bir baba.']),
    A('anpassungsfähig', 'uyum sağlayabilen', 'anpasungsfeehih', ['Kinder sind sehr {anpassungsfähig}.', 'Çocuklar kolay uyum sağlar.']),
    A('kontaktfreudig', 'girişken', 'kontaktfroydih', ['Meine Tochter ist sehr {kontaktfreudig}.', 'Kızım çok girişken.']),
    N('die', 'Begeisterung', '-', 'coşku', 'begaystırung', ['Die Kinder spielen mit {Begeisterung}.', 'Çocuklar coşkuyla oynuyor.']),
    A('begeistert', 'çok memnun, hayran', 'begaystırt', ['Ich bin von dem Film {begeistert}.', 'Filme hayran kaldım.']),
    N('die', 'Verzweiflung', '-', 'çaresizlik', 'fertsvayflung', ['In ihrer {Verzweiflung} ruft sie die Polizei.', 'Çaresizlik içinde polisi arıyor.']),
    N('die', 'Erleichterung', 'Erleichterungen', 'rahatlama', 'erlayhtırung', ['Das ist eine große {Erleichterung}.', 'Bu büyük bir rahatlama.']),
    N('die', 'Neugier', '-', 'merak', 'noygiir', ['Aus {Neugier} öffnet er den Brief.', 'Meraktan mektubu açıyor.']),
    N('die', 'Gelassenheit', '-', 'sükûnet', 'gelasınhayt', ['Mit {Gelassenheit} geht alles leichter.', 'Sükûnetle her şey daha kolay olur.']),
    N('die', 'Ungeduld', '-', 'sabırsızlık', 'ungedult', ['Seine {Ungeduld} ist ein Problem.', 'Sabırsızlığı bir sorun.']),
    N('der', 'Ehrgeiz', '-', 'hırs', 'eergayts', ['Mit {Ehrgeiz} schafft man viel.', 'Hırsla insan çok şey başarır.']),
  ],
});

const cocuk1 = vocab({
  id: 'b2-k-cocuk1',
  title: 'Çocuk bakımı ve okul',
  about: 'kreş, okul sonrası bakım, tam gün okul, eğitmen, bakıcı anne, okula başlama',
  words: [
    N('die', 'Kita', 'Kitas', 'kreş', 'kiita', ['Mein Enkel geht in die {Kita}.', 'Torunum kreşe gidiyor.'], { cat: 'okul' }),
    N('der', 'Hort', 'Horte', 'okul sonrası bakım evi', 'hort', ['Nach der Schule geht das Kind in den {Hort}.', 'Okuldan sonra çocuk bakım evine gidiyor.'], { cat: 'okul' }),
    N('die', 'Ganztagsschule', 'Ganztagsschulen', 'tam gün okul', 'gantstaaksşuule', ['Unsere Tochter besucht eine {Ganztagsschule}.', 'Kızımız tam gün okula gidiyor.'], { cat: 'okul' }),
    N('die', 'Betreuung', '-', 'bakım, gözetim', 'betroyung', ['Die {Betreuung} der Kinder ist gut.', 'Çocukların bakımı iyi.']),
    N('der', 'Erzieher', 'Erzieher', 'eğitmen (kreş)', 'ertsiiır', ['Der {Erzieher} spielt mit den Kindern.', 'Eğitmen çocuklarla oynuyor.'], { cat: 'meslek' }),
    N('die', 'Erzieherin', 'Erzieherinnen', 'eğitmen (kreş, kadın)', 'ertsiiırin', ['Die {Erzieherin} ist sehr geduldig.', 'Eğitmen çok sabırlı.'], { cat: 'meslek' }),
    N('die', 'Tagesmutter', 'Tagesmütter', 'gündüz bakıcı anne', 'taagesmutır', ['Die {Tagesmutter} betreut drei Kinder.', 'Bakıcı anne üç çocuğa bakıyor.'], { cat: 'meslek' }),
    N('der', 'Elternbeirat', 'Elternbeiräte', 'okul aile birliği', 'eltırnbayraat', ['Ich bin im {Elternbeirat}.', 'Okul aile birliğindeyim.']),
    N('die', 'Einschulung', 'Einschulungen', 'okula başlama', 'aynşuulung', ['Die {Einschulung} ist im September.', 'Okula başlama eylülde.']),
    N('der', 'Schulweg', 'Schulwege', 'okul yolu', 'şuulveek', ['Der {Schulweg} ist nicht weit.', 'Okul yolu uzak değil.']),
    N('die', 'Schultüte', 'Schultüten', 'okul külahı (ilk gün hediyesi)', 'şuultüüte', ['Das Kind bekommt eine {Schultüte}.', 'Çocuk bir okul külahı alıyor.']),
    N('der', 'Schulranzen', 'Schulranzen', 'okul çantası', 'şuulrantsın', ['Der {Schulranzen} ist schwer.', 'Okul çantası ağır.']),
  ],
});

const cocuk2 = vocab({
  id: 'b2-k-cocuk2',
  title: 'Okul hayatı (B2)',
  about: 'beslenme, sınıf geçme, sınıfta kalmak, destek, ödev etüdü, veli toplantısı',
  words: [
    N('das', 'Pausenbrot', 'Pausenbrote', 'okul beslenmesi', 'pauzınbroot', ['Ich mache meinem Sohn ein {Pausenbrot}.', 'Oğluma okul için beslenme hazırlıyorum.']),
    N('die', 'Versetzung', 'Versetzungen', 'sınıf geçme', 'ferzetsung', ['Die {Versetzung} ist nicht sicher.', 'Sınıf geçmesi kesin değil.']),
    V('sitzenbleiben', 'bleibt sitzen', 'ist sitzengeblieben', 'sınıfta kalmak', 'zitsınblaybın', ['Mein Neffe ist {sitzengeblieben}.', 'Yeğenim sınıfta kaldı.']),
    N('die', 'Gesamtschule', 'Gesamtschulen', 'Gesamtschule (birleşik okul)', 'gezamtşuule', ['Mein Sohn geht auf die {Gesamtschule}.', 'Oğlum Gesamtschule’ye gidiyor.'], { cat: 'okul' }),
    N('die', 'Förderung', 'Förderungen', 'destek, teşvik', 'fördırung', ['Das Kind braucht {Förderung} in Deutsch.', 'Çocuğun Almancada desteğe ihtiyacı var.']),
    N('die', 'Hausaufgabenbetreuung', '-', 'ödev etüdü', 'hausaufgaabınbetroyung', ['Die Schule bietet {Hausaufgabenbetreuung} an.', 'Okul ödev etüdü sunuyor.']),
    N('die', 'Elternversammlung', 'Elternversammlungen', 'veli toplantısı', 'eltırnferzamlung', ['Morgen ist {Elternversammlung}.', 'Yarın veli toplantısı var.']),
  ],
});

const ariza = vocab({
  id: 'b2-k-ariza',
  title: 'Evde arıza ve enerji',
  about: 'ev aletleri, tıkalı gider, damlayan musluk, havalandırmak, ısınma masrafları, ampul, sigorta',
  words: [
    N('das', 'Haushaltsgerät', 'Haushaltsgeräte', 'ev aleti', 'haushaltsgereet', ['Viele {Haushaltsgeräte} brauchen viel Strom.', 'Birçok ev aleti çok elektrik harcıyor.']),
    N('der', 'Abfluss', 'Abflüsse', 'gider (lavabo)', 'apflus', ['Der {Abfluss} ist verstopft.', 'Gider tıkalı.']),
    A('verstopft', 'tıkalı', 'ferştopft', ['Die Toilette ist {verstopft}.', 'Tuvalet tıkalı.']),
    V('tropfen', 'tropft', 'hat getropft', 'damlamak', 'tropfın', ['Der Wasserhahn {tropft}.', 'Musluk damlatıyor.'], { ich: '–', id: 'tropfen-v' }),
    V('lüften', 'lüftet', 'hat gelüftet', 'havalandırmak', 'lüftın', ['Bitte {lüften} Sie das Zimmer.', 'Lütfen odayı havalandırın.']),
    V('heizen', 'heizt', 'hat geheizt', 'ısıtmak', 'haytsın', ['Im Winter {heizen} wir viel.', 'Kışın çok ısıtıyoruz.']),
    N('die', 'Heizkosten', '-', 'ısınma masrafları (hep çoğul)', 'haytskostın', ['Die {Heizkosten} sind sehr hoch.', 'Isınma masrafları çok yüksek.']),
    N('der', 'Stromverbrauch', '-', 'elektrik tüketimi', 'ştroomferbrauh', ['Wir wollen den {Stromverbrauch} senken.', 'Elektrik tüketimini düşürmek istiyoruz.']),
    N('die', 'Glühbirne', 'Glühbirnen', 'ampul', 'glüübirne', ['Die {Glühbirne} ist kaputt.', 'Ampul bozuk.']),
    N('die', 'Sicherung', 'Sicherungen', 'sigorta (elektrik)', 'zihırung', ['Wo ist die {Sicherung}?', 'Sigorta nerede?']),
    N('der', 'Rauchmelder', 'Rauchmelder', 'duman dedektörü', 'rauhmeldır', ['Der {Rauchmelder} hängt an der Decke.', 'Duman dedektörü tavanda asılı.']),
    N('der', 'Feuerlöscher', 'Feuerlöscher', 'yangın söndürücü', 'foyırlöşır', ['Der {Feuerlöscher} steht in der Küche.', 'Yangın söndürücü mutfakta duruyor.'], { em: '🧯' }),
  ],
});

const tamir = vocab({
  id: 'b2-k-tamir',
  title: 'Tamir ve tadilat',
  about: 'alet çantası, çekiç, çivi, vida, matkap, fırça, duvar kâğıdı, fayans',
  words: [
    N('der', 'Werkzeugkasten', 'Werkzeugkästen', 'alet çantası', 'verktsoykkastın', ['Der {Werkzeugkasten} ist im Keller.', 'Alet çantası bodrumda.'], { em: '🧰' }),
    N('der', 'Hammer', 'Hämmer', 'çekiç', 'hamır', ['Ich brauche einen {Hammer}.', 'Bir çekice ihtiyacım var.'], { em: '🔨' }),
    N('der', 'Nagel', 'Nägel', 'çivi', 'naagıl', ['Der {Nagel} ist in der Wand.', 'Çivi duvarda.']),
    N('die', 'Schraube', 'Schrauben', 'vida', 'şraube', ['Hier fehlt eine {Schraube}.', 'Burada bir vida eksik.'], { em: '🔩' }),
    N('der', 'Bohrer', 'Bohrer', 'matkap', 'boorır', ['Kannst du mir deinen {Bohrer} leihen?', 'Matkabını bana ödünç verebilir misin?']),
    V('bohren', 'bohrt', 'hat gebohrt', 'delmek (matkapla)', 'boorın', ['Am Sonntag darf man nicht {bohren}.', 'Pazar günü matkap kullanmak yasak.']),
    N('der', 'Pinsel', 'Pinsel', 'boya fırçası', 'pinzıl', ['Ich streiche die Wand mit einem {Pinsel}.', 'Duvarı fırçayla boyuyorum.']),
    V('tapezieren', 'tapeziert', 'hat tapeziert', 'duvar kâğıdı kaplamak', 'tapetsiirın', ['Wir {tapezieren} das Wohnzimmer.', 'Oturma odasına duvar kâğıdı yapıştırıyoruz.']),
    N('die', 'Tapete', 'Tapeten', 'duvar kâğıdı', 'tapeete', ['Die {Tapete} ist sehr alt.', 'Duvar kâğıdı çok eski.']),
    N('der', 'Fußboden', 'Fußböden', 'yer döşemesi', 'fuusboodın', ['Der {Fußboden} ist aus Holz.', 'Zemin ahşap.']),
    N('die', 'Fliese', 'Fliesen', 'fayans', 'fliize', ['Im Bad sind neue {Fliesen}.', 'Banyoda yeni fayanslar var.']),
    N('der', 'Dachboden', 'Dachböden', 'tavan arası', 'dahboodın', ['Auf dem {Dachboden} ist es warm.', 'Tavan arasında hava sıcak.']),
  ],
});

const ulasim = vocab({
  id: 'b2-k-ulasim',
  title: 'Ulaşım (B2)',
  about: 'indirim, aktarma, tren iptali, işe gidip gelmek, araç paylaşımı, elektrikli araba, hız sınırı',
  words: [
    N('die', 'Ermäßigung', 'Ermäßigungen', 'indirim (bilet)', 'ermeesigung', ['Für Rentner gibt es eine {Ermäßigung}.', 'Emekliler için indirim var.']),
    N('der', 'Anschluss', 'Anschlüsse', 'aktarma bağlantısı; bağlantı', 'anşlus', ['Ich habe meinen {Anschluss} verpasst.', 'Aktarma trenimi kaçırdım.']),
    N('der', 'Zugausfall', 'Zugausfälle', 'tren seferinin iptali', 'tsuukausfal', ['Wegen eines {Zugausfalls} komme ich später.', 'Bir tren iptali yüzünden daha geç geleceğim.']),
    N('der', 'Ersatzverkehr', '-', 'yedek ulaşım (otobüsle)', 'erzatsferkeer', ['Der Zug fällt aus. Es gibt einen {Ersatzverkehr}.', 'Tren iptal. Yedek ulaşım var.']),
    N('der', 'Pendler', 'Pendler', 'işe her gün gidip gelen kişi', 'pendlır', ['Viele {Pendler} fahren mit dem Zug.', 'İşe gidip gelen birçok kişi trenle gidiyor.'], { cat: 'kisi' }),
    V('pendeln', 'pendelt', 'ist gependelt', 'işe her gün gidip gelmek', 'pendıln', ['Ich {pendle} jeden Tag nach Köln.', 'Her gün Köln’e gidip geliyorum.']),
    N('die', 'Fahrgemeinschaft', 'Fahrgemeinschaften', 'araç paylaşımı', 'faargemaynşaft', ['Wir fahren in einer {Fahrgemeinschaft} zur Arbeit.', 'İşe araç paylaşımıyla gidiyoruz.']),
    N('das', 'Elektroauto', 'Elektroautos', 'elektrikli araba', 'elektroauto', ['Mein Sohn fährt ein {Elektroauto}.', 'Oğlum elektrikli araba kullanıyor.'], { cat: 'tasit' }),
    N('die', 'Ladestation', 'Ladestationen', 'şarj istasyonu', 'laadeştatsyoon', ['Wo ist die nächste {Ladestation}?', 'En yakın şarj istasyonu nerede?']),
    N('das', 'Tempolimit', 'Tempolimits', 'hız sınırı', 'tempolimit', ['Auf der Autobahn gibt es kein {Tempolimit}.', 'Otoyolda hız sınırı yok.']),
    N('der', 'Berufsverkehr', '-', 'iş saati trafiği', 'beruufsferkeer', ['Im {Berufsverkehr} gibt es viel Stau.', 'İş saati trafiğinde çok sıkışıklık oluyor.']),
    N('die', 'Umweltzone', 'Umweltzonen', 'çevre bölgesi (araç kısıtlaması)', 'umvelttsoone', ['In die {Umweltzone} dürfen nur saubere Autos.', 'Çevre bölgesine sadece temiz arabalar girebilir.']),
  ],
});

const toplumsal = vocab({
  id: 'b2-k-toplumsal',
  title: 'Toplumsal değişim',
  about: 'kaldırmak, getirmek, genişletmek, çaba göstermek, kabul görmek, uyum sağlamak',
  words: [
    V('abschaffen', 'schafft ab', 'hat abgeschafft', 'kaldırmak (kural vb.)', 'apşafın', ['Die Regierung schafft die Gebühr {ab}.', 'Hükümet harcı kaldırıyor.']),
    V('einführen', 'führt ein', 'hat eingeführt', 'getirmek (yeni kural vb.)', 'aynfüürın', ['Die Schule führt eine neue Regel {ein}.', 'Okul yeni bir kural getiriyor.']),
    V('ausbauen', 'baut aus', 'hat ausgebaut', 'genişletmek', 'ausbauın', ['Die Firma baut den Vertrieb {aus}.', 'Firma satış bölümünü genişletiyor.']),
    V('einsetzen', 'setzt ein', 'hat eingesetzt', 'kullanmak, görevlendirmek', 'aynzetsın', ['Die Firma setzt Roboter {ein}.', 'Firma robot kullanıyor.']),
    V('sich einsetzen', 'setzt sich ein', 'hat sich eingesetzt', 'çaba göstermek (für)', 'zih aynzetsın', ['Sie setzt sich für Kinder {ein}.', 'Çocuklar için çaba gösteriyor.']),
    V('sich durchsetzen', 'setzt sich durch', 'hat sich durchgesetzt', 'kabul görmek', 'zih durhzetsın', ['Das Elektroauto setzt sich langsam {durch}.', 'Elektrikli araba yavaş yavaş kabul görüyor.']),
    V('durchsetzen', 'setzt durch', 'hat durchgesetzt', 'uygulatmak', 'durhzetsın', ['Die Regierung setzt das Gesetz {durch}.', 'Hükümet yasayı uyguluyor.']),
    V('sich anpassen', 'passt sich an', 'hat sich angepasst', 'uyum sağlamak', 'zih anpasın', ['Die Kinder passen sich schnell {an}.', 'Çocuklar çabuk uyum sağlıyor.']),
    V('anpassen', 'passt an', 'hat angepasst', 'uyarlamak', 'anpasın', ['Wir passen die Preise {an}.', 'Fiyatları uyarlıyoruz.']),
    N('die', 'Einführung', 'Einführungen', 'getirilme; tanıtım', 'aynfüürung', ['Die {Einführung} ist am Montag.', 'Tanıtım pazartesi.']),
  ],
});

const sifat1 = vocab({
  id: 'b2-k-sifat1',
  title: 'Sıfatlar (B2-1)',
  about: 'makul, zahmetli, ayrıntılı, önemli, sınırlı, bilinçli, etkili, belirleyici, şaşırtıcı',
  words: [
    A('angemessen', 'makul, uygun', 'angemesın', ['Der Preis ist {angemessen}.', 'Fiyat makul.']),
    A('anspruchsvoll', 'zorlu, yüksek beklentili', 'anşpruhsfol', ['Die Arbeit ist sehr {anspruchsvoll}.', 'İş çok zorlu.']),
    A('aufwendig', 'zahmetli, masraflı', 'aufvendih', ['Das Essen ist sehr {aufwendig}.', 'Yemek çok zahmetli.']),
    A('ausführlich', 'ayrıntılı', 'ausfüürlih', ['Bitte beschreiben Sie das {ausführlich}.', 'Lütfen bunu ayrıntılı anlatın.']),
    A('bedeutend', 'önemli, ünlü', 'bedoytınt', ['Das ist ein {bedeutender} Tag für uns.', 'Bu bizim için önemli bir gün.']),
    A('begrenzt', 'sınırlı', 'begrentst', ['Die Plätze sind {begrenzt}.', 'Yerler sınırlı.']),
    A('bewusst', 'bilinçli', 'bevust', ['Ich ernähre mich {bewusst}.', 'Bilinçli besleniyorum.']),
    A('effektiv', 'etkili', 'efektiif', ['Die Methode ist sehr {effektiv}.', 'Yöntem çok etkili.']),
    A('eigenständig', 'kendi başına', 'aygınştendih', ['Mein Sohn arbeitet {eigenständig}.', 'Oğlum kendi başına çalışıyor.']),
    A('entscheidend', 'belirleyici', 'entşaydınt', ['Das ist der {entscheidende} Punkt.', 'Belirleyici nokta bu.']),
    A('erheblich', 'önemli ölçüde', 'erheeplih', ['Der Unterschied ist {erheblich}.', 'Fark önemli ölçüde büyük.']),
    A('erstaunlich', 'şaşırtıcı', 'erştaunlih', ['Das ist {erstaunlich}!', 'Bu şaşırtıcı!']),
  ],
});

const sifat2 = vocab({
  id: 'b2-k-sifat2',
  title: 'Sıfatlar (B2-2)',
  about: 'ilerici, toplumsal, titiz, yararlı, yoğun, kısıtlı, karmaşık, uzun ve kısa vadeli',
  words: [
    A('fortschrittlich', 'ilerici, modern', 'fortşritlih', ['Die Firma ist sehr {fortschrittlich}.', 'Firma çok ilerici.']),
    A('gesellschaftlich', 'toplumsal', 'gezelşaftlih', ['Das ist ein {gesellschaftliches} Problem.', 'Bu toplumsal bir sorun.']),
    A('gezielt', 'hedefli', 'getsiilt', ['Wir helfen {gezielt}.', 'Hedefli yardım ediyoruz.']),
    A('gründlich', 'titiz, iyice', 'grüntlih', ['Bitte lesen Sie den Vertrag {gründlich}.', 'Lütfen sözleşmeyi iyice okuyun.']),
    A('hilfreich', 'yararlı', 'hilfrayh', ['Ihr Tipp war sehr {hilfreich}.', 'Tavsiyeniz çok yararlıydı.']),
    A('intensiv', 'yoğun', 'intenziif', ['Ich mache einen {intensiven} Deutschkurs.', 'Yoğun bir Almanca kursuna gidiyorum.']),
    A('knapp', 'kıt, kısıtlı', 'knap', ['Die Zeit ist {knapp}.', 'Zaman kısıtlı.']),
    A('komplex', 'karmaşık', 'kompleks', ['Das Thema ist sehr {komplex}.', 'Konu çok karmaşık.']),
    A('langfristig', 'uzun vadeli', 'langfristih', ['Wir brauchen eine {langfristige} Lösung.', 'Uzun vadeli bir çözüme ihtiyacımız var.']),
    A('kurzfristig', 'kısa vadeli; son dakika', 'kurtsfristih', ['Der Termin wurde {kurzfristig} abgesagt.', 'Randevu son dakika iptal edildi.']),
    A('maßgeblich', 'belirleyici', 'maasgeeplih', ['Seine Hilfe war {maßgeblich}.', 'Yardımı belirleyiciydi.']),
    A('nachvollziehbar', 'anlaşılır', 'naahfoltsiibaar', ['Ihre Entscheidung ist {nachvollziehbar}.', 'Kararınız anlaşılır.']),
  ],
});

const sifat3 = vocab({
  id: 'b2-k-sifat3',
  title: 'Sıfatlar (B2-3)',
  about: 'siyasi, hukukî, anlamsız, özenli, kapsamlı, kaçınılmaz, çok çeşitli, dikkatli, ekonomik',
  words: [
    A('politisch', 'siyasi', 'politiş', ['Das ist eine {politische} Frage.', 'Bu siyasi bir soru.']),
    A('rechtlich', 'hukukî', 'rehtlih', ['Das ist {rechtlich} nicht erlaubt.', 'Bu hukuken yasak.']),
    A('relevant', 'konuyla ilgili, önemli', 'relevant', ['Das ist nicht {relevant}.', 'Bu konuyla ilgili değil.']),
    A('sinnlos', 'anlamsız', 'zinloos', ['Das ist {sinnlos}.', 'Bu anlamsız.']),
    A('sorgfältig', 'özenli', 'zorkfeltih', ['Sie arbeitet sehr {sorgfältig}.', 'Çok özenli çalışıyor.']),
    A('umfangreich', 'kapsamlı', 'umfangrayh', ['Das Buch ist sehr {umfangreich}.', 'Kitap çok kapsamlı.']),
    A('unvermeidlich', 'kaçınılmaz', 'unfermaydlih', ['Das war {unvermeidlich}.', 'Bu kaçınılmazdı.']),
    A('vergleichbar', 'karşılaştırılabilir, benzer', 'ferglayhbaar', ['Die Preise sind {vergleichbar}.', 'Fiyatlar benzer.']),
    A('vielfältig', 'çok çeşitli', 'fiilfeltih', ['Das Angebot ist sehr {vielfältig}.', 'Seçenekler çok çeşitli.']),
    A('vorsichtig', 'dikkatli', 'foorzihtih', ['Bitte fahren Sie {vorsichtig}.', 'Lütfen dikkatli sürün.']),
    A('wirtschaftlich', 'ekonomik', 'virtşaftlih', ['Die {wirtschaftliche} Lage ist schwierig.', 'Ekonomik durum zor.']),
    A('zahlreich', 'çok sayıda', 'tsaalrayh', ['Es gab {zahlreiche} Fragen.', 'Çok sayıda soru vardı.']),
  ],
});

const sifat4 = vocab({
  id: 'b2-k-sifat4',
  title: 'Sıfatlar (B2-4)',
  about: 'mükemmel, tek tip, ciddi, uygun, muazzam, şiddetli, somut, kusurlu, insani, yararlı',
  words: [
    A('zwangsläufig', 'kaçınılmaz olarak', 'tsvangsloyfih', ['Das ist {zwangsläufig} so.', 'Bu kaçınılmaz olarak böyle.']),
    A('ausgezeichnet', 'mükemmel', 'ausgetsayhnıt', ['Das Essen ist {ausgezeichnet}.', 'Yemek mükemmel.']),
    A('beträchtlich', 'hatırı sayılır', 'betrehtlih', ['Der Schaden ist {beträchtlich}.', 'Hasar hatırı sayılır.']),
    A('einheitlich', 'tek tip', 'aynhaytlih', ['Alle tragen {einheitliche} Kleidung.', 'Herkes tek tip kıyafet giyiyor.']),
    A('ernsthaft', 'ciddi', 'ernsthaft', ['Wir müssen {ernsthaft} sprechen.', 'Ciddi konuşmamız lazım.']),
    A('geeignet', 'uygun', 'geaygnıt', ['Der Film ist nicht für Kinder {geeignet}.', 'Film çocuklar için uygun değil.']),
    A('gewaltig', 'muazzam', 'gevaltih', ['Der Unterschied ist {gewaltig}.', 'Fark muazzam.']),
    A('heftig', 'şiddetli', 'heftih', ['Es gab einen {heftigen} Sturm.', 'Şiddetli bir fırtına oldu.']),
    A('konkret', 'somut', 'konkreet', ['Haben Sie ein {konkretes} Beispiel?', 'Somut bir örneğiniz var mı?']),
    A('mangelhaft', 'yetersiz, kusurlu', 'mangılhaft', ['Die Qualität ist {mangelhaft}.', 'Kalite yetersiz.']),
    A('menschlich', 'insani', 'menşlih', ['Das ist ganz {menschlich}.', 'Bu çok insani.']),
    A('nützlich', 'yararlı', 'nütslih', ['Das Wörterbuch ist sehr {nützlich}.', 'Sözlük çok yararlı.']),
  ],
});

const sifat5 = vocab({
  id: 'b2-k-sifat5',
  title: 'Sıfatlar (B2-5)',
  about: 'kocaman, korkunç, sosyal, istikrarlı, beklenmedik, alışılmadık, sayısız, değerli',
  words: [
    A('riesig', 'kocaman', 'riizih', ['Das Haus ist {riesig}.', 'Ev kocaman.']),
    A('schrecklich', 'korkunç', 'şreklih', ['Das Wetter ist {schrecklich}.', 'Hava korkunç.']),
    A('sozial', 'sosyal', 'zotsyaal', ['Sie arbeitet in einem {sozialen} Beruf.', 'Sosyal bir meslekte çalışıyor.']),
    A('stabil', 'istikrarlı, sağlam', 'ştabiil', ['Die Lage ist {stabil}.', 'Durum istikrarlı.']),
    A('unerwartet', 'beklenmedik', 'unervartıt', ['Das kam {unerwartet}.', 'Bu beklenmedik oldu.']),
    A('ungewöhnlich', 'alışılmadık', 'ungevöönlih', ['Das ist sehr {ungewöhnlich}.', 'Bu çok alışılmadık.']),
    A('unzählig', 'sayısız', 'untseelih', ['Es gibt {unzählige} Möglichkeiten.', 'Sayısız olasılık var.']),
    A('wertvoll', 'değerli', 'veertfol', ['Der Ring ist sehr {wertvoll}.', 'Yüzük çok değerli.']),
  ],
});

const online1 = vocab({
  id: 'b2-k-online1',
  title: 'İnternetten alışveriş (1)',
  about: 'teslim süresi, kargo, iade, müşteri hesabı, sipariş onayı, ödeme şekli, sepet',
  words: [
    N('die', 'Lieferzeit', 'Lieferzeiten', 'teslim süresi', 'liifırtsayt', ['Die {Lieferzeit} ist drei Tage.', 'Teslim süresi üç gün.']),
    N('der', 'Versand', '-', 'gönderim, kargo', 'ferzant', ['Der {Versand} ist schnell.', 'Kargo hızlı.']),
    N('die', 'Versandkosten', '-', 'kargo ücreti (hep çoğul)', 'ferzantkostın', ['Die {Versandkosten} sind fünf Euro.', 'Kargo ücreti beş euro.']),
    N('die', 'Retoure', 'Retouren', 'iade paketi', 'retuure', ['Ich schicke die Hose als {Retoure} zurück.', 'Pantolonu iade paketi olarak geri gönderiyorum.']),
    N('das', 'Kundenkonto', 'Kundenkonten', 'müşteri hesabı', 'kundınkonto', ['Ich melde mich in meinem {Kundenkonto} an.', 'Müşteri hesabıma giriş yapıyorum.']),
    N('die', 'Bestellbestätigung', 'Bestellbestätigungen', 'sipariş onayı', 'beştelbeşteetigung', ['Ich warte auf die {Bestellbestätigung}.', 'Sipariş onayını bekliyorum.']),
    N('die', 'Lieferadresse', 'Lieferadressen', 'teslimat adresi', 'liifıradrese', ['Bitte geben Sie die {Lieferadresse} ein.', 'Lütfen teslimat adresini girin.']),
    N('die', 'Zahlungsart', 'Zahlungsarten', 'ödeme şekli', 'tsaalungsaart', ['Welche {Zahlungsart} möchten Sie?', 'Hangi ödeme şeklini istersiniz?']),
    N('der', 'Warenkorb', 'Warenkörbe', 'alışveriş sepeti (internet)', 'vaarınkorp', ['Die Jacke liegt im {Warenkorb}.', 'Ceket sepette.']),
    V('stornieren', 'storniert', 'hat storniert', 'iptal etmek (sipariş)', 'ştorniirın', ['Ich möchte die Bestellung {stornieren}.', 'Siparişi iptal etmek istiyorum.']),
    N('die', 'Stornierung', 'Stornierungen', 'iptal (sipariş)', 'ştorniirung', ['Die {Stornierung} ist kostenlos.', 'İptal ücretsiz.']),
    N('die', 'Bewertung', 'Bewertungen', 'değerlendirme (yorum)', 'beveertung', ['Das Produkt hat gute {Bewertungen}.', 'Ürünün iyi değerlendirmeleri var.']),
  ],
});

const online2 = vocab({
  id: 'b2-k-online2',
  title: 'İnternetten alışveriş (2)',
  about: 'tükendi, stokta, kargo ücretsiz, indirim kodu, peşin ödeme, kapıda ödeme, fatura adresi',
  words: [
    A('ausverkauft', 'tükenmiş', 'ausferkauft', ['Die Schuhe sind {ausverkauft}.', 'Ayakkabılar tükendi.']),
    A('lieferbar', 'teslim edilebilir', 'liifırbaar', ['Die Jacke ist sofort {lieferbar}.', 'Ceket hemen teslim edilebilir.']),
    A('versandkostenfrei', 'kargo ücretsiz', 'ferzantkostınfray', ['Ab 50 Euro ist die Lieferung {versandkostenfrei}.', '50 eurodan itibaren kargo ücretsiz.']),
    N('der', 'Gutscheincode', 'Gutscheincodes', 'indirim kodu', 'guutşaynkoot', ['Ich gebe den {Gutscheincode} ein.', 'İndirim kodunu giriyorum.']),
    N('die', 'Rabattaktion', 'Rabattaktionen', 'indirim kampanyası', 'rabataktsyoon', ['Die {Rabattaktion} gilt nur heute.', 'İndirim kampanyası sadece bugün geçerli.']),
    N('die', 'Vorkasse', '-', 'önceden ödeme', 'foorkase', ['Bei {Vorkasse} bezahlen Sie vor der Lieferung.', 'Önceden ödemede teslimattan önce ödersiniz.']),
    N('die', 'Nachnahme', '-', 'kapıda ödeme', 'naahnaame', ['Bei {Nachnahme} bezahlen Sie an der Tür.', 'Kapıda ödemede ödemeyi kapıda yaparsınız.']),
    N('die', 'Rechnungsadresse', 'Rechnungsadressen', 'fatura adresi', 'rehnungsadrese', ['Die {Rechnungsadresse} ist anders als die Lieferadresse.', 'Fatura adresi teslimat adresinden farklı.']),
  ],
});

const seyahat = vocab({
  id: 'b2-k-seyahat',
  title: 'Seyahat (B2)',
  about: 'seyahat sigortası, paket tur, gemi turu, tur şirketi, tatil evi, kamp alanı, sezon',
  known: ['teurer'],
  words: [
    N('die', 'Reiseversicherung', 'Reiseversicherungen', 'seyahat sigortası', 'rayzeferzihırung', ['Haben Sie eine {Reiseversicherung}?', 'Seyahat sigortanız var mı?']),
    N('die', 'Pauschalreise', 'Pauschalreisen', 'paket tur', 'pauşaalrayze', ['Wir buchen eine {Pauschalreise} nach Antalya.', 'Antalya’ya paket tur alıyoruz.']),
    N('die', 'Rundreise', 'Rundreisen', 'tur (gezi)', 'runtrayze', ['Wir machen eine {Rundreise} durch die Türkei.', 'Türkiye’de bir tur yapıyoruz.']),
    N('die', 'Kreuzfahrt', 'Kreuzfahrten', 'gemi turu', 'kroytsfaart', ['Meine Eltern machen eine {Kreuzfahrt}.', 'Annemle babam gemi turuna çıkıyor.']),
    N('der', 'Reiseveranstalter', 'Reiseveranstalter', 'tur şirketi', 'rayzeferanştaltır', ['Der {Reiseveranstalter} hat die Reise abgesagt.', 'Tur şirketi yolculuğu iptal etti.']),
    N('das', 'Reiseziel', 'Reiseziele', 'seyahat hedefi', 'rayzetsiil', ['Was ist Ihr {Reiseziel}?', 'Seyahat hedefiniz neresi?']),
    N('das', 'Ferienhaus', 'Ferienhäuser', 'tatil evi', 'feeriyınhaus', ['Wir mieten ein {Ferienhaus} am Meer.', 'Deniz kenarında bir tatil evi kiralıyoruz.']),
    N('der', 'Campingplatz', 'Campingplätze', 'kamp alanı', 'kempingplats', ['Der {Campingplatz} ist direkt am See.', 'Kamp alanı gölün hemen yanında.']),
    N('die', 'Jugendherberge', 'Jugendherbergen', 'gençlik hosteli', 'yuugıntherberge', ['Die Schüler übernachten in der {Jugendherberge}.', 'Öğrenciler gençlik hostelinde kalıyor.']),
    N('die', 'Hauptsaison', 'Hauptsaisons', 'yüksek sezon', 'hauptzezong', ['In der {Hauptsaison} ist alles teurer.', 'Yüksek sezonda her şey daha pahalı.']),
    N('die', 'Nebensaison', 'Nebensaisons', 'düşük sezon', 'neebınzezong', ['In der {Nebensaison} ist es ruhig.', 'Düşük sezonda ortalık sakin.']),
    N('das', 'Handgepäck', '-', 'el bagajı', 'hantgepek', ['Ich habe nur {Handgepäck}.', 'Sadece el bagajım var.']),
  ],
});

// ================================================================ Teil 9: weitere B2-Verben, Finanzen, Ämter, Wohnungsmarkt, Gefühle, Projektarbeit, Wirtschaft
const fiil4 = vocab({
  id: 'b2-k-fiil4',
  title: 'B2 fiilleri (4)',
  about: 'alıkoymak, dikkat dağıtmak, duyurmak, hedeflemek, tetiklemek, icra etmek, ödüllendirmek, tehdit etmek',
  words: [
    V('abhalten', 'hält ab', 'hat abgehalten', 'alıkoymak; (toplantı) yapmak', 'aphaltın', ['Der Regen hält mich nicht vom Joggen {ab}.', 'Yağmur beni koşudan alıkoymuyor.']),
    V('ablenken', 'lenkt ab', 'hat abgelenkt', 'dikkatini dağıtmak', 'aplenkın', ['Das Handy lenkt mich beim Lernen {ab}.', 'Telefon ders çalışırken dikkatimi dağıtıyor.']),
    V('ankündigen', 'kündigt an', 'hat angekündigt', 'duyurmak, önceden haber vermek', 'ankündigın', ['Die Firma kündigt neue Preise {an}.', 'Şirket yeni fiyatlar duyuruyor.']),
    V('anstreben', 'strebt an', 'hat angestrebt', 'hedeflemek', 'anştreebın', ['Wir streben eine Lösung {an}.', 'Bir çözüm hedefliyoruz.']),
    V('auslösen', 'löst aus', 'hat ausgelöst', 'neden olmak, tetiklemek', 'auslöözın', ['Der Unfall löst einen Stau {aus}.', 'Kaza trafik sıkışıklığına neden oluyor.']),
    V('ausüben', 'übt aus', 'hat ausgeübt', '(meslek) yapmak; (baskı) uygulamak', 'ausüübın', ['Sie übt ihren Beruf gern {aus}.', 'Mesleğini severek yapıyor.']),
    V('auszeichnen', 'zeichnet aus', 'hat ausgezeichnet', 'ödüllendirmek', 'austsayhnın', ['Die Stadt zeichnet die Lehrerin {aus}.', 'Şehir öğretmeni ödüllendiriyor.']),
    V('bedrohen', 'bedroht', 'hat bedroht', 'tehdit etmek', 'bedrooın', ['Der Mann {bedroht} die Verkäuferin.', 'Adam satıcıyı tehdit ediyor.']),
    V('befürchten', 'befürchtet', 'hat befürchtet', 'korkmak, endişe etmek', 'befürhtın', ['Ich {befürchte}, dass es zu spät ist.', 'Korkarım ki çok geç.']),
    V('begrenzen', 'begrenzt', 'hat begrenzt', 'sınırlamak', 'begrentsın', ['Die Stadt {begrenzt} die Zahl der Autos.', 'Şehir araç sayısını sınırlıyor.']),
    V('beinhalten', 'beinhaltet', 'hat beinhaltet', 'içermek, kapsamak', 'bainhaltın', ['Der Preis {beinhaltet} das Frühstück.', 'Fiyata kahvaltı dahil.']),
    V('bekämpfen', 'bekämpft', 'hat bekämpft', 'mücadele etmek', 'bekempfın', ['Ärzte {bekämpfen} die Krankheit.', 'Doktorlar hastalıkla mücadele ediyor.']),
  ],
});

const fiil5 = vocab({
  id: 'b2-k-fiil5',
  title: 'B2 fiilleri (5)',
  about: 'yük olmak, yükü hafifletmek, kısıtlamak, azaltmak, cezalandırmak, değerlendirmek, korumak, şüphe etmek, müdahale etmek',
  words: [
    V('belasten', 'belastet', 'hat belastet', 'yük olmak, yıpratmak', 'belastın', ['Die Sorgen {belasten} mich sehr.', 'Endişeler beni çok yıpratıyor.']),
    V('entlasten', 'entlastet', 'hat entlastet', 'yükünü hafifletmek', 'entlastın', ['Die neue Kollegin {entlastet} das Team.', 'Yeni meslektaş ekibin yükünü hafifletiyor.']),
    V('beschränken', 'beschränkt', 'hat beschränkt', 'kısıtlamak (sınır koymak)', 'beşrenkın', ['Das Gesetz {beschränkt} die Miete.', 'Yasa kirayı kısıtlıyor.']),
    V('einschränken', 'schränkt ein', 'hat eingeschränkt', 'kısmak, azaltmak', 'aynşrenkın', ['Ich muss das Rauchen {einschränken}.', 'Sigarayı azaltmam lazım.']),
    V('bestrafen', 'bestraft', 'hat bestraft', 'cezalandırmak', 'beştraafın', ['Die Eltern {bestrafen} das Kind nicht.', 'Ebeveynler çocuğu cezalandırmıyor.']),
    V('beurteilen', 'beurteilt', 'hat beurteilt', 'değerlendirmek, yargılamak', 'beurtaylın', ['Das kann ich nicht {beurteilen}.', 'Bunu değerlendiremem.']),
    V('bewahren', 'bewahrt', 'hat bewahrt', 'korumak, muhafaza etmek', 'bevaarın', ['Bitte {bewahren} Sie Ruhe.', 'Lütfen sakin olun.']),
    V('bewirken', 'bewirkt', 'hat bewirkt', 'etki yapmak, sağlamak', 'bevirkın', ['Das Medikament {bewirkt} nichts.', 'İlaç hiçbir etki yapmıyor.']),
    V('bezweifeln', 'bezweifelt', 'hat bezweifelt', 'şüphe etmek', 'betsvayfıln', ['Ich {bezweifle}, dass er pünktlich kommt.', 'Onun zamanında geleceğinden şüpheliyim.']),
    V('einbeziehen', 'bezieht ein', 'hat einbezogen', 'dahil etmek', 'aynbetsiiın', ['Wir beziehen die Kinder in die Entscheidung {ein}.', 'Çocukları karara dahil ediyoruz.']),
    V('eingreifen', 'greift ein', 'hat eingegriffen', 'müdahale etmek', 'ayngrayfın', ['Die Polizei greift sofort {ein}.', 'Polis hemen müdahale ediyor.']),
    V('empfinden', 'empfindet', 'hat empfunden', 'hissetmek, algılamak', 'empfindın', ['Wie {empfinden} Sie die Situation?', 'Durumu nasıl hissediyorsunuz?']),
  ],
});

const finans1 = vocab({
  id: 'b2-k-finans1',
  title: 'Banka ve birikim',
  about: 'vadesiz hesap, tasarruf hesabı, eksi bakiye, faiz oranı, hesap ücreti, düzenli ödeme talimatı, servet, yatırım, hayat sigortası',
  words: [
    N('das', 'Girokonto', 'Girokonten', 'vadesiz hesap (maaş hesabı)', 'jiirokonto', ['Für das Gehalt brauchen Sie ein {Girokonto}.', 'Maaş için vadesiz bir hesaba ihtiyacınız var.']),
    N('das', 'Sparkonto', 'Sparkonten', 'tasarruf hesabı', 'şpaarkonto', ['Ich lege jeden Monat Geld auf mein {Sparkonto}.', 'Her ay tasarruf hesabıma para koyuyorum.']),
    N('der', 'Dispo', 'Dispos', 'eksi bakiye limiti', 'dispo', ['Ich bin im {Dispo}.', 'Hesabım ekside.']),
    V('überziehen', 'überzieht', 'hat überzogen', '(hesabı) eksiye düşürmek', 'üübırtsiiın', ['Ich habe mein Konto {überzogen}.', 'Hesabımı eksiye düşürdüm.']),
    N('der', 'Zinssatz', 'Zinssätze', 'faiz oranı', 'tsinszats', ['Der {Zinssatz} liegt bei fünf Prozent.', 'Faiz oranı yüzde beş.']),
    N('die', 'Kontoführungsgebühr', 'Kontoführungsgebühren', 'hesap işletim ücreti', 'kontofüürungsgebüür', ['Die Bank verlangt eine {Kontoführungsgebühr}.', 'Banka hesap işletim ücreti alıyor.']),
    N('der', 'Dauerauftrag', 'Daueraufträge', 'düzenli ödeme talimatı', 'dauırauftraak', ['Für die Miete habe ich einen {Dauerauftrag}.', 'Kira için düzenli ödeme talimatım var.']),
    N('das', 'Vermögen', 'Vermögen', 'servet, mal varlığı', 'fermöögın', ['Er hat ein großes {Vermögen}.', 'Büyük bir serveti var.']),
    V('anlegen', 'legt an', 'hat angelegt', '(para) yatırmak', 'anleegın', ['Ich lege mein Geld bei der Bank {an}.', 'Paramı bankaya yatırıyorum.']),
    N('die', 'Geldanlage', 'Geldanlagen', 'yatırım (para)', 'geltanlaage', ['Eine Wohnung ist eine gute {Geldanlage}.', 'Bir daire iyi bir yatırımdır.']),
    N('die', 'Altersvorsorge', '-', 'emeklilik için birikim', 'altırsfoorzorge', ['Für die {Altersvorsorge} spare ich jeden Monat.', 'Emeklilik için her ay birikim yapıyorum.']),
    N('die', 'Lebensversicherung', 'Lebensversicherungen', 'hayat sigortası', 'leebınsferzihırung', ['Mein Mann hat eine {Lebensversicherung}.', 'Kocamın hayat sigortası var.']),
  ],
});

const finans2 = vocab({
  id: 'b2-k-finans2',
  title: 'Maaş, vergi ve borç',
  about: 'vergi sınıfı, net ve brüt maaş, sosyal güvenlik kesintileri, gelir, gider, tutumlu, savurgan, borçlanmak, kefalet',
  words: [
    N('die', 'Steuerklasse', 'Steuerklassen', 'vergi sınıfı', 'ştoyırklase', ['Welche {Steuerklasse} haben Sie?', 'Hangi vergi sınıfındasınız?']),
    N('das', 'Nettogehalt', 'Nettogehälter', 'net maaş', 'netogehalt', ['Mein {Nettogehalt} ist 2000 Euro.', 'Net maaşım 2000 euro.']),
    N('das', 'Bruttogehalt', 'Bruttogehälter', 'brüt maaş', 'brutogehalt', ['Das {Bruttogehalt} ist höher als das Nettogehalt.', 'Brüt maaş net maaştan yüksektir.']),
    N('die', 'Bürgschaft', 'Bürgschaften', 'kefalet', 'bürkşaft', ['Für die Wohnung brauche ich eine {Bürgschaft}.', 'Daire için bir kefalete ihtiyacım var.']),
    N('die', 'Sozialabgaben', '-', 'sosyal güvenlik kesintileri (hep çoğul)', 'zotsyaalapgaabın', ['Vom Gehalt gehen {Sozialabgaben} ab.', 'Maaştan sosyal güvenlik kesintileri düşülür.']),
    N('die', 'Lohnsteuer', '-', 'gelir vergisi (maaştan)', 'loonştoyır', ['Die {Lohnsteuer} ist hoch.', 'Gelir vergisi yüksek.']),
    N('die', 'Einnahme', 'Einnahmen', 'gelir (giren para)', 'aynnaame', ['Unsere {Einnahmen} sind gestiegen.', 'Gelirlerimiz arttı.']),
    N('die', 'Ausgabe', 'Ausgaben', 'harcama, gider', 'ausgaabe', ['Die {Ausgaben} für Lebensmittel steigen.', 'Gıda harcamaları artıyor.']),
    A('sparsam', 'tutumlu', 'şpaarzaam', ['Meine Mutter ist sehr {sparsam}.', 'Annem çok tutumlu.']),
    A('verschwenderisch', 'savurgan', 'ferşvendıriş', ['Mit Geld ist er sehr {verschwenderisch}.', 'Parayla çok savurgan.']),
    V('sich verschulden', 'verschuldet sich', 'hat sich verschuldet', 'borçlanmak', 'zih ferşuldın', ['Viele Familien {verschulden} sich für ein Haus.', 'Birçok aile ev için borçlanıyor.']),
    N('die', 'Verschuldung', 'Verschuldungen', 'borçluluk, borç yükü', 'ferşuldung', ['Die {Verschuldung} der Familie ist hoch.', 'Ailenin borç yükü yüksek.']),
  ],
});

const resmi3 = vocab({
  id: 'b2-k-resmi3',
  title: 'Resmî işlemler (B2-3)',
  about: 'süresiz oturma izni, vatandaşlık testi, ikamet belgesi, sabıka kaydı, çeviri, süresi içinde, ücretli, ücretsiz, belediye, ilçe',
  words: [
    N('die', 'Niederlassungserlaubnis', 'Niederlassungserlaubnisse', 'süresiz oturma izni', 'niidırlasungserlaupnis', ['Er hat jetzt eine {Niederlassungserlaubnis}.', 'Artık süresiz oturma izni var.']),
    N('der', 'Einbürgerungstest', 'Einbürgerungstests', 'vatandaşlık testi', 'aynbürgırungstest', ['Ich lerne für den {Einbürgerungstest}.', 'Vatandaşlık testine çalışıyorum.']),
    N('die', 'Meldebescheinigung', 'Meldebescheinigungen', 'ikamet belgesi', 'meldebeşaynigung', ['Für das Konto brauchen Sie eine {Meldebescheinigung}.', 'Hesap için ikamet belgesine ihtiyacınız var.']),
    N('das', 'Führungszeugnis', 'Führungszeugnisse', 'sabıka kaydı belgesi', 'füürungstsoyknis', ['Für die Arbeit im Kindergarten braucht man ein {Führungszeugnis}.', 'Anaokulunda çalışmak için sabıka kaydı belgesi gerekir.']),
    N('die', 'Übersetzung', 'Übersetzungen', 'çeviri', 'üübırzetsung', ['Die {Übersetzung} kostet 50 Euro.', 'Çeviri 50 euro tutuyor.']),
    A('fristgerecht', 'süresi içinde', 'fristgereht', ['Bitte zahlen Sie die Rechnung {fristgerecht}.', 'Lütfen faturayı süresi içinde ödeyin.']),
    A('gebührenpflichtig', 'ücretli', 'gebüürınpflihtih', ['Der Parkplatz ist {gebührenpflichtig}.', 'Otopark ücretli.']),
    A('gebührenfrei', 'ücretsiz', 'gebüürınfray', ['Der Antrag ist {gebührenfrei}.', 'Başvuru ücretsiz.']),
    V('abstempeln', 'stempelt ab', 'hat abgestempelt', 'mühürlemek', 'apştempıln', ['Bitte stempeln Sie das Formular {ab}.', 'Lütfen formu mühürleyin.']),
    N('die', 'Gemeinde', 'Gemeinden', 'belediye (küçük yerleşim); cemaat', 'gemaynde', ['Unsere {Gemeinde} hat 5000 Einwohner.', 'Belediyemizin 5000 sakini var.']),
    N('der', 'Landkreis', 'Landkreise', 'il idari bölgesi (Almanya)', 'lantkrays', ['Das Dorf gehört zum {Landkreis} Köln.', 'Köy Köln idari bölgesine bağlı.']),
    N('der', 'Bezirk', 'Bezirke', 'ilçe, semt (büyük şehirde)', 'betsirk', ['Berlin hat zwölf {Bezirke}.', 'Berlin’in on iki ilçesi var.']),
  ],
});

const konut3 = vocab({
  id: 'b2-k-konut3',
  title: 'Konut piyasası',
  about: 'konut piyasası, konut sıkıntısı, kira endeksi, kira bedeli, sosyal konut, kira yardımı, metrekare fiyatı, alt kiracı',
  words: [
    N('der', 'Wohnungsmarkt', 'Wohnungsmärkte', 'konut piyasası', 'voonungsmarkt', ['Der {Wohnungsmarkt} in München ist sehr schwierig.', 'Münih’te konut piyasası çok zor.']),
    N('die', 'Wohnungsnot', '-', 'konut sıkıntısı', 'voonungsnoot', ['In Großstädten gibt es oft {Wohnungsnot}.', 'Büyük şehirlerde sık sık konut sıkıntısı olur.']),
    N('der', 'Mietspiegel', 'Mietspiegel', 'kira endeksi (ortalama kiralar tablosu)', 'miitşpiigıl', ['Laut {Mietspiegel} ist die Miete zu hoch.', 'Kira endeksine göre kira çok yüksek.']),
    N('der', 'Mietpreis', 'Mietpreise', 'kira bedeli', 'miitprays', ['Die {Mietpreise} steigen immer weiter.', 'Kira bedelleri durmadan artıyor.']),
    N('die', 'Sozialwohnung', 'Sozialwohnungen', 'sosyal konut', 'zotsyaalvoonung', ['Die Familie wohnt in einer {Sozialwohnung}.', 'Aile sosyal konutta oturuyor.']),
    N('das', 'Wohngeld', '-', 'kira yardımı (devletten)', 'voongelt', ['Mit wenig Einkommen kann man {Wohngeld} beantragen.', 'Geliri az olan kira yardımı isteyebilir.']),
    N('der', 'Hausbesitzer', 'Hausbesitzer', 'ev sahibi (mülk sahibi)', 'hausbezitsır', ['Der {Hausbesitzer} repariert das Dach.', 'Ev sahibi çatıyı tamir ediyor.'], { cat: 'kisi' }),
    N('die', 'Wohnfläche', 'Wohnflächen', 'oturma alanı (m²)', 'voonflehe', ['Die {Wohnfläche} ist 70 Quadratmeter.', 'Oturma alanı 70 metrekare.']),
    N('der', 'Quadratmeterpreis', 'Quadratmeterpreise', 'metrekare fiyatı', 'kvadraatmeetırprays', ['Der {Quadratmeterpreis} ist in der Stadt sehr hoch.', 'Şehirde metrekare fiyatı çok yüksek.']),
    N('der', 'Untermieter', 'Untermieter', 'alt kiracı', 'untırmiitır', ['Wir haben einen {Untermieter}.', 'Bir alt kiracımız var.'], { cat: 'kisi' }),
    V('untervermieten', 'vermietet unter', 'hat untervermietet', 'alt kiraya vermek', 'untırfermiitın', ['Darf ich ein Zimmer {untervermieten}?', 'Bir odayı alt kiraya verebilir miyim?']),
    N('die', 'Nachbarschaftshilfe', '-', 'komşuluk yardımı', 'nahbaarşaftshilfe', ['Im Dorf ist {Nachbarschaftshilfe} normal.', 'Köyde komşuların birbirine yardım etmesi olağan.']),
  ],
});

const fiil6 = vocab({
  id: 'b2-k-fiil6',
  title: 'B2 fiilleri (6)',
  about: 'tasarlamak, kaydetmek, açıklamak, genişletmek, edinmek, elde etmek, düzenlemek, şekillendirmek, artırmak, gözetlemek',
  words: [
    V('entwerfen', 'entwirft', 'hat entworfen', 'tasarlamak', 'entverfın', ['Sie {entwirft} Kleider.', 'Elbise tasarlıyor.']),
    V('erfassen', 'erfasst', 'hat erfasst', 'kaydetmek (veri); kavramak', 'erfasın', ['Die Polizei {erfasst} alle Autos.', 'Polis bütün arabaları kaydediyor.']),
    V('erläutern', 'erläutert', 'hat erläutert', 'ayrıntılı açıklamak', 'erloytırn', ['Der Lehrer {erläutert} die Regel.', 'Öğretmen kuralı açıklıyor.']),
    V('erweitern', 'erweitert', 'hat erweitert', 'genişletmek', 'ervaytırn', ['Die Firma {erweitert} das Angebot.', 'Şirket ürün yelpazesini genişletiyor.']),
    V('erwerben', 'erwirbt', 'hat erworben', 'edinmek; satın almak', 'erverbın', ['Sie hat viel Erfahrung {erworben}.', 'Çok tecrübe edindi.']),
    V('erzielen', 'erzielt', 'hat erzielt', 'elde etmek (sonuç)', 'ertsiilın', ['Die Mannschaft {erzielt} zwei Tore.', 'Takım iki gol atıyor.']),
    V('gestalten', 'gestaltet', 'hat gestaltet', 'düzenlemek, şekil vermek', 'geştaltın', ['Wir {gestalten} den Garten neu.', 'Bahçeyi yeniden düzenliyoruz.']),
    V('prägen', 'prägt', 'hat geprägt', 'derin iz bırakmak, şekillendirmek', 'preegın', ['Die Kindheit {prägt} den Menschen.', 'Çocukluk insanı şekillendirir.']),
    V('sichern', 'sichert', 'hat gesichert', 'güvenceye almak; yedeklemek (veri)', 'zihırn', ['Bitte {sichern} Sie Ihre Dateien.', 'Lütfen dosyalarınızı yedekleyin.']),
    V('steigern', 'steigert', 'hat gesteigert', 'artırmak', 'ştaygırn', ['Die Firma {steigert} die Produktion.', 'Şirket üretimi artırıyor.']),
    V('überwachen', 'überwacht', 'hat überwacht', 'gözetim altında tutmak, denetlemek', 'üübırvahın', ['Die Ärzte {überwachen} den Patienten.', 'Doktorlar hastayı gözetim altında tutuyor.']),
    V('umgehen', 'geht um', 'ist umgegangen', 'davranmak, başa çıkmak (mit)', 'umgeeın', ['Sie kann gut mit Kindern {umgehen}.', 'Çocuklarla iyi anlaşır.']),
  ],
});

const duygu3 = vocab({
  id: 'b2-k-duygu3',
  title: 'Duygular (B2-1)',
  about: 'sevgi, hoşlanmama, güvensizlik, tutku, utanç, pişmanlık, intikam, hayranlık, umutlu',
  words: [
    N('die', 'Zuneigung', '-', 'sevgi, yakınlık', 'tsunaygung', ['Die Kinder brauchen viel {Zuneigung}.', 'Çocukların çok sevgiye ihtiyacı var.']),
    N('die', 'Abneigung', 'Abneigungen', 'hoşlanmama, antipati', 'apnaygung', ['Ich habe eine {Abneigung} gegen Lärm.', 'Gürültüden hoşlanmam.']),
    N('das', 'Misstrauen', '-', 'güvensizlik', 'mistrauın', ['Zwischen den Nachbarn gibt es viel {Misstrauen}.', 'Komşular arasında çok güvensizlik var.']),
    N('die', 'Leidenschaft', 'Leidenschaften', 'tutku', 'laydınşaft', ['Kochen ist meine {Leidenschaft}.', 'Yemek yapmak benim tutkum.']),
    A('leidenschaftlich', 'tutkulu', 'laydınşaftlih', ['Er ist ein {leidenschaftlicher} Koch.', 'O tutkulu bir aşçı.']),
    N('die', 'Scham', '-', 'utanç', 'şaam', ['Sie wird rot vor {Scham}.', 'Utançtan kızarıyor.']),
    N('die', 'Reue', '-', 'pişmanlık', 'roye', ['Er zeigt keine {Reue}.', 'Hiç pişmanlık göstermiyor.']),
    N('die', 'Rache', '-', 'intikam', 'rahe', ['Er will keine {Rache}.', 'İntikam istemiyor.']),
    N('die', 'Bewunderung', '-', 'hayranlık', 'bevundırung', ['Ich spreche mit {Bewunderung} über meine Mutter.', 'Annemden hayranlıkla bahsediyorum.']),
    V('bewundern', 'bewundert', 'hat bewundert', 'hayran olmak', 'bevundırn', ['Ich {bewundere} dich.', 'Sana hayranım.']),
    A('zuversichtlich', 'umutlu, iyimser', 'tsuuferzihtlih', ['Ich bin {zuversichtlich}, dass alles gut wird.', 'Her şeyin iyi olacağından umutluyum.']),
  ],
});

const duygu4 = vocab({
  id: 'b2-k-duygu4',
  title: 'Duygular (B2-2)',
  about: 'panik, umursamaz, teselli, teselli etmek, dert, sempati, umutsuz, şüpheci, küçümseme',
  words: [
    N('die', 'Panik', '-', 'panik', 'paanik', ['Keine {Panik}! Wir haben noch Zeit.', 'Panik yok! Daha vaktimiz var.']),
    A('gleichgültig', 'umursamaz, ilgisiz', 'glayhgültih', ['Das ist mir {gleichgültig}.', 'Bu bana vız gelir.']),
    N('der', 'Trost', '-', 'teselli', 'troost', ['Die Musik ist mein {Trost}.', 'Müzik benim tesellim.']),
    V('trösten', 'tröstet', 'hat getröstet', 'teselli etmek', 'tröstın', ['Die Mutter {tröstet} das Kind.', 'Anne çocuğu teselli ediyor.']),
    N('der', 'Kummer', '-', 'dert, keder', 'kumır', ['Sie hat viel {Kummer}.', 'Çok derdi var.']),
    N('die', 'Sympathie', 'Sympathien', 'sempati, hoşlanma', 'zümpatii', ['Ich habe viel {Sympathie} für ihn.', 'Ona karşı çok sempati duyuyorum.']),
    A('hoffnungslos', 'umutsuz', 'hofnungsloos', ['Die Situation ist nicht {hoffnungslos}.', 'Durum umutsuz değil.']),
    A('misstrauisch', 'şüpheci, güvenmeyen', 'mistrauiş', ['Mein Nachbar ist sehr {misstrauisch}.', 'Komşum çok şüpheci.']),
    N('die', 'Verachtung', '-', 'küçümseme, hor görme', 'ferahtung', ['Er sieht mich mit {Verachtung} an.', 'Bana küçümseyerek bakıyor.']),
    V('verachten', 'verachtet', 'hat verachtet', 'hor görmek', 'ferahtın', ['Er {verachtet} Menschen ohne Geld.', 'Parası olmayan insanları hor görüyor.']),
  ],
});

const proje1 = vocab({
  id: 'b2-k-proje1',
  title: 'Proje çalışması (1)',
  about: 'proje yöneticisi, toplantı, tutanak, gündem, sunum, akış, zaman planı, bütçe, müşteri, hedef kitle, önemli aşama',
  words: [
    N('der', 'Projektleiter', 'Projektleiter', 'proje yöneticisi', 'proyektlaytır', ['Der {Projektleiter} plant die Arbeit.', 'Proje yöneticisi işi planlıyor.'], { cat: 'meslek' }),
    N('das', 'Meeting', 'Meetings', 'toplantı (iş)', 'miiting', ['Das {Meeting} beginnt um neun Uhr.', 'Toplantı saat dokuzda başlıyor.']),
    N('das', 'Protokoll', 'Protokolle', 'tutanak', 'protokol', ['Wer schreibt heute das {Protokoll}?', 'Bugün tutanağı kim yazıyor?']),
    N('die', 'Tagesordnung', 'Tagesordnungen', 'gündem', 'taagısordnung', ['Was steht auf der {Tagesordnung}?', 'Gündemde ne var?']),
    N('die', 'Präsentation', 'Präsentationen', 'sunum', 'prezentatsyoon', ['Meine {Präsentation} dauert zehn Minuten.', 'Sunumum on dakika sürüyor.']),
    V('präsentieren', 'präsentiert', 'hat präsentiert', 'sunmak', 'prezentiirın', ['Sie {präsentiert} die Ergebnisse.', 'Sonuçları sunuyor.']),
    N('der', 'Ablauf', 'Abläufe', 'akış, işleyiş', 'aplauf', ['Der {Ablauf} ist klar.', 'Akış belli.']),
    N('der', 'Zeitplan', 'Zeitpläne', 'zaman planı', 'tsaytplaan', ['Wir halten den {Zeitplan} ein.', 'Zaman planına uyuyoruz.']),
    N('das', 'Budget', 'Budgets', 'bütçe', 'büdjee', ['Das {Budget} für das Projekt ist klein.', 'Projenin bütçesi küçük.']),
    N('der', 'Auftraggeber', 'Auftraggeber', 'müşteri (işi veren)', 'auftraakgeebır', ['Der {Auftraggeber} ist zufrieden.', 'Müşteri memnun.'], { cat: 'kisi' }),
    N('die', 'Zielgruppe', 'Zielgruppen', 'hedef kitle', 'tsiilgrupe', ['Die {Zielgruppe} sind Familien.', 'Hedef kitle aileler.']),
    N('der', 'Meilenstein', 'Meilensteine', 'önemli aşama (kilometre taşı)', 'maylınştayn', ['Das ist ein wichtiger {Meilenstein}.', 'Bu önemli bir aşama.']),
  ],
});

const proje2 = vocab({
  id: 'b2-k-proje2',
  title: 'Proje çalışması (2)',
  about: 'iş birliği, koordine etmek, görev devretmek, görev dağılımı, oylama, zaman baskısı, aşırı yük, başarısız olmak, geri bildirim',
  words: [
    N('die', 'Zusammenarbeit', '-', 'iş birliği', 'tsuzamınarbayt', ['Danke für die gute {Zusammenarbeit}!', 'İyi iş birliği için teşekkürler!']),
    V('zusammenarbeiten', 'arbeitet zusammen', 'hat zusammengearbeitet', 'birlikte çalışmak', 'tsuzamınarbaytın', ['Wir arbeiten gut {zusammen}.', 'Birlikte iyi çalışıyoruz.']),
    V('koordinieren', 'koordiniert', 'hat koordiniert', 'koordine etmek', 'ko-ordiniirın', ['Sie {koordiniert} die Termine.', 'Randevuları koordine ediyor.']),
    V('delegieren', 'delegiert', 'hat delegiert', 'görev devretmek', 'delegiirın', ['Der Chef {delegiert} die Aufgaben.', 'Şef görevleri dağıtıyor.']),
    N('die', 'Aufgabenverteilung', 'Aufgabenverteilungen', 'görev dağılımı', 'aufgaabınfertaylung', ['Wir sprechen über die {Aufgabenverteilung}.', 'Görev dağılımı hakkında konuşuyoruz.']),
    N('die', 'Abstimmung', 'Abstimmungen', 'oylama; koordinasyon', 'apştimung', ['Nach der {Abstimmung} ist alles klar.', 'Oylamadan sonra her şey belli.']),
    V('abstimmen', 'stimmt ab', 'hat abgestimmt', 'oylamak; uzlaştırmak', 'apştimın', ['Wir stimmen über den Vorschlag {ab}.', 'Öneriyi oyluyoruz.']),
    N('der', 'Zeitdruck', '-', 'zaman baskısı', 'tsaytdruk', ['Wir arbeiten unter {Zeitdruck}.', 'Zaman baskısı altında çalışıyoruz.']),
    A('überlastet', 'iş yükü fazla, aşırı yüklenmiş', 'üübırlastıt', ['Das Team ist {überlastet}.', 'Ekibin iş yükü çok fazla.']),
    V('scheitern', 'scheitert', 'ist gescheitert', 'başarısız olmak', 'şaytırn', ['Das Projekt ist {gescheitert}.', 'Proje başarısız oldu.']),
    N('der', 'Misserfolg', 'Misserfolge', 'başarısızlık', 'miserfolk', ['Aus einem {Misserfolg} kann man lernen.', 'Bir başarısızlıktan ders çıkarılabilir.']),
    N('die', 'Rückmeldung', 'Rückmeldungen', 'geri bildirim', 'rükmeldung', ['Bitte geben Sie mir eine {Rückmeldung}.', 'Lütfen bana geri bildirim verin.']),
  ],
});

const isyasam3 = vocab({
  id: 'b2-k-isyasam3',
  title: 'Çalışma hayatı (B2-3)',
  about: 'izin hakkı, emeklilik hakkı, grev, ihtar, kısa çalışma, tam zamanlı, iş seyahati, iş masrafları, insan kaynakları, pazarlık',
  words: [
    N('der', 'Rentenanspruch', 'Rentenansprüche', 'emeklilik hakkı', 'rentınanşpruh', ['Ich habe einen {Rentenanspruch}.', 'Emeklilik hakkım var.']),
    N('der', 'Urlaubsanspruch', 'Urlaubsansprüche', 'izin hakkı', 'urlaupsanşpruh', ['Mein {Urlaubsanspruch} ist 30 Tage.', 'İzin hakkım 30 gün.']),
    V('streiken', 'streikt', 'hat gestreikt', 'grev yapmak', 'ştraykın', ['Heute {streiken} die Ärzte.', 'Bugün doktorlar grev yapıyor.']),
    N('die', 'Abmahnung', 'Abmahnungen', 'ihtar (iş yerinde)', 'apmaanung', ['Er hat eine {Abmahnung} bekommen.', 'İhtar aldı.']),
    N('die', 'Kurzarbeit', '-', 'kısa çalışma (devlet destekli)', 'kurtsarbayt', ['In der Firma gibt es {Kurzarbeit}.', 'Şirkette kısa çalışma var.']),
    N('die', 'Vollzeit', '-', 'tam zamanlı çalışma', 'foltsayt', ['Ich arbeite in {Vollzeit}.', 'Tam zamanlı çalışıyorum.']),
    N('die', 'Dienstreise', 'Dienstreisen', 'iş seyahati', 'diinstrayze', ['Mein Mann ist auf {Dienstreise}.', 'Kocam iş seyahatinde.']),
    N('die', 'Spesen', '-', 'iş masrafları (hep çoğul)', 'şpeezın', ['Die Firma bezahlt die {Spesen}.', 'Şirket iş masraflarını ödüyor.']),
    N('die', 'Belegschaft', 'Belegschaften', 'şirketin tüm çalışanları', 'beleekşaft', ['Die ganze {Belegschaft} ist heute da.', 'Bugün bütün çalışanlar burada.']),
    N('die', 'Personalabteilung', 'Personalabteilungen', 'insan kaynakları bölümü', 'perzonaalaptaylung', ['Bitte schicken Sie den Antrag an die {Personalabteilung}.', 'Lütfen başvuruyu insan kaynaklarına gönderin.']),
    V('verhandeln', 'verhandelt', 'hat verhandelt', 'pazarlık etmek, müzakere etmek', 'ferhandıln', ['Wir {verhandeln} über das Gehalt.', 'Maaş üzerine pazarlık ediyoruz.']),
    N('die', 'Verhandlung', 'Verhandlungen', 'müzakere; duruşma', 'ferhandlung', ['Die {Verhandlungen} dauern lange.', 'Müzakereler uzun sürüyor.']),
  ],
});

const ekonomi3 = vocab({
  id: 'b2-k-ekonomi3',
  after: 'b2-wirtschaft',
  title: 'Ekonomi (B2-3)',
  about: 'konjonktür, durgunluk, ekonomik kriz, işsizlik oranı, talep, satın alma gücü, fiyat artışı, küreselleşme, yatırımcı, birleşme',
  words: [
    N('die', 'Konjunktur', 'Konjunkturen', 'ekonomik durum (konjonktür)', 'konyunktuur', ['Die {Konjunktur} ist zurzeit schwach.', 'Ekonomi şu sıralar zayıf.']),
    N('die', 'Rezession', 'Rezessionen', 'durgunluk (ekonomide)', 'retsesyoon', ['Das Land ist in einer {Rezession}.', 'Ülke durgunluk içinde.']),
    N('die', 'Wirtschaftskrise', 'Wirtschaftskrisen', 'ekonomik kriz', 'virtşaftskriize', ['In der {Wirtschaftskrise} verlieren viele ihre Arbeit.', 'Ekonomik krizde birçok kişi işini kaybediyor.']),
    N('die', 'Arbeitslosenquote', 'Arbeitslosenquoten', 'işsizlik oranı', 'arbaytsloozınkvoote', ['Die {Arbeitslosenquote} liegt bei sechs Prozent.', 'İşsizlik oranı yüzde altı.']),
    N('die', 'Nachfrage', 'Nachfragen', 'talep', 'naahfraage', ['Die {Nachfrage} nach Wohnungen ist groß.', 'Konut talebi büyük.']),
    N('die', 'Kaufkraft', '-', 'satın alma gücü', 'kaufkraft', ['Durch die Inflation sinkt die {Kaufkraft}.', 'Enflasyon yüzünden satın alma gücü düşüyor.']),
    N('die', 'Preissteigerung', 'Preissteigerungen', 'fiyat artışı', 'praysştaygırung', ['Die {Preissteigerungen} sind ein Problem für Familien.', 'Fiyat artışları aileler için bir sorun.']),
    N('die', 'Subvention', 'Subventionen', 'devlet desteği (sübvansiyon)', 'zupventsyoon', ['Viele Firmen bekommen {Subventionen}.', 'Birçok şirket devlet desteği alıyor.']),
    N('die', 'Globalisierung', '-', 'küreselleşme', 'gloobaliziirung', ['Die {Globalisierung} hat Vorteile und Nachteile.', 'Küreselleşmenin avantajları ve dezavantajları var.']),
    N('der', 'Standort', 'Standorte', 'konum (şirket, fabrika)', 'ştantort', ['Die Firma sucht einen neuen {Standort}.', 'Şirket yeni bir konum arıyor.']),
    N('der', 'Investor', 'Investoren', 'yatırımcı', 'investoor', ['Ein {Investor} kauft das Hotel.', 'Bir yatırımcı oteli satın alıyor.'], { cat: 'kisi' }),
    N('die', 'Fusion', 'Fusionen', 'birleşme (şirket)', 'fuzyoon', ['Nach der {Fusion} hat die Firma 5000 Mitarbeiter.', 'Birleşmeden sonra şirketin 5000 çalışanı var.']),
  ],
});

// ================================================================ Teil 10: Krankenhaus, Liebe und Ehe, Gesprächsverhalten, Wetter, Ökosysteme, Einstellungen, Forschung
const saglik3 = vocab({
  id: 'b2-k-saglik3',
  title: 'Hastanede',
  about: 'kan tahlili, ultrason, röntgen, narkoz, hastanede kalış, taburcu olma, yoğun bakım, bekleme süresi, bulaşıcı, acil doktoru',
  words: [
    N('die', 'Blutuntersuchung', 'Blutuntersuchungen', 'kan tahlili', 'bluutuntırzuhung', ['Morgen habe ich eine {Blutuntersuchung}.', 'Yarın kan tahlilim var.']),
    N('der', 'Ultraschall', '-', 'ultrason', 'ultraşal', ['Die Ärztin macht einen {Ultraschall}.', 'Doktor ultrason yapıyor.']),
    V('röntgen', 'röntgt', 'hat geröntgt', 'röntgen çekmek', 'röntgın', ['Der Arzt {röntgt} das Bein.', 'Doktor bacağın röntgenini çekiyor.']),
    N('die', 'Narkose', 'Narkosen', 'narkoz', 'narkooze', ['Die Operation ist unter {Narkose}.', 'Ameliyat narkozla yapılıyor.']),
    N('der', 'Krankenhausaufenthalt', 'Krankenhausaufenthalte', 'hastanede kalış', 'krankınhausaufenthalt', ['Der {Krankenhausaufenthalt} dauert eine Woche.', 'Hastanede kalış bir hafta sürüyor.']),
    N('die', 'Entlassung', 'Entlassungen', 'taburcu olma; işten çıkarılma', 'entlasung', ['Nach der {Entlassung} muss ich mich ausruhen.', 'Taburcu olduktan sonra dinlenmem lazım.']),
    N('die', 'Intensivstation', 'Intensivstationen', 'yoğun bakım', 'intenziifştatsyoon', ['Der Patient liegt auf der {Intensivstation}.', 'Hasta yoğun bakımda yatıyor.']),
    N('die', 'Wartezeit', 'Wartezeiten', 'bekleme süresi', 'vartetsayt', ['Die {Wartezeit} beim Arzt ist lang.', 'Doktorda bekleme süresi uzun.']),
    N('der', 'Hausbesuch', 'Hausbesuche', 'ev ziyareti (doktorun)', 'hausbezuuh', ['Der Arzt macht einen {Hausbesuch}.', 'Doktor hastayı evde ziyaret ediyor.']),
    A('ansteckend', 'bulaşıcı', 'anştekınt', ['Die Grippe ist sehr {ansteckend}.', 'Grip çok bulaşıcı.']),
    V('sich anstecken', 'steckt sich an', 'hat sich angesteckt', 'hastalık kapmak', 'zih anştekın', ['Ich habe mich bei meinem Sohn {angesteckt}.', 'Hastalığı oğlumdan kaptım.']),
    N('der', 'Notarzt', 'Notärzte', 'acil doktoru', 'nootartst', ['Wir rufen den {Notarzt}.', 'Acil doktorunu çağırıyoruz.'], { cat: 'meslek' }),
  ],
});

const ask = vocab({
  id: 'b2-k-ask',
  title: 'Aşk ve evlilik',
  about: 'tanışıklık, sadakat, sadık, aldatan, aşk acısı, evlilik krizi, nikâh, nişanlanmak, evlilik yıl dönümü, balayı, flört',
  words: [
    N('die', 'Bekanntschaft', 'Bekanntschaften', 'tanışıklık; tanıdık', 'bekantşaft', ['Wir haben im Urlaub eine nette {Bekanntschaft} gemacht.', 'Tatilde hoş biriyle tanıştık.']),
    N('die', 'Treue', '-', 'sadakat', 'troye', ['In der Ehe ist {Treue} wichtig.', 'Evlilikte sadakat önemli.']),
    A('treu', 'sadık', 'troy', ['Mein Hund ist sehr {treu}.', 'Köpeğim çok sadık.']),
    A('untreu', 'sadakatsiz, aldatan', 'untroy', ['Sie glaubt, ihr Mann ist {untreu}.', 'Kocasının onu aldattığını düşünüyor.']),
    N('der', 'Liebeskummer', '-', 'aşk acısı', 'liibeskumır', ['Meine Tochter hat {Liebeskummer}.', 'Kızımın aşk acısı var.']),
    N('die', 'Ehekrise', 'Ehekrisen', 'evlilik krizi', 'ee-ekriize', ['Das Paar ist in einer {Ehekrise}.', 'Çift evlilik krizi yaşıyor.']),
    N('die', 'Trauung', 'Trauungen', 'nikâh (töreni)', 'trauung', ['Die {Trauung} ist im Standesamt.', 'Nikâh nikâh dairesinde.']),
    V('sich verloben', 'verlobt sich', 'hat sich verlobt', 'nişanlanmak', 'zih ferloobın', ['Meine Tochter {verlobt} sich im Mai.', 'Kızım mayısta nişanlanıyor.']),
    N('der', 'Hochzeitstag', 'Hochzeitstage', 'evlilik yıl dönümü; düğün günü', 'hohtsaytstaak', ['Heute ist unser {Hochzeitstag}.', 'Bugün evlilik yıl dönümümüz.']),
    N('die', 'Flitterwochen', '-', 'balayı (hep çoğul)', 'flitırvohın', ['In den {Flitterwochen} fahren wir nach Antalya.', 'Balayında Antalya’ya gidiyoruz.']),
    V('flirten', 'flirtet', 'hat geflirtet', 'flört etmek', 'flörtın', ['Er {flirtet} mit der Kellnerin.', 'Garson kızla flört ediyor.']),
    P('Liebe auf den ersten Blick', 'ilk görüşte aşk', 'liibe auf deen eerstın blik', ['Bei uns war es {Liebe auf den ersten Blick}.', 'Bizimki ilk görüşte aşktı.']),
  ],
});

const iletisim3 = vocab({
  id: 'b2-k-iletisim3',
  title: 'Konuşurken (B2)',
  about: 'söz kesmek, sorup öğrenmek, yanlış anlamak, ikna etmek, bahane, yalan, söylenti, sır, ele vermek, söz, cesaretlendirmek',
  words: [
    V('unterbrechen', 'unterbricht', 'hat unterbrochen', 'sözünü kesmek; ara vermek', 'untırbrehın', ['Er {unterbricht} mich immer.', 'Hep sözümü kesiyor.']),
    V('nachfragen', 'fragt nach', 'hat nachgefragt', 'sorup öğrenmek, tekrar sormak', 'naahfraagın', ['Ich frage beim Amt {nach}.', 'Daireye sorup öğreneceğim.']),
    V('missverstehen', 'missversteht', 'hat missverstanden', 'yanlış anlamak', 'misferşteeın', ['Sie haben mich {missverstanden}.', 'Beni yanlış anladınız.']),
    V('überreden', 'überredet', 'hat überredet', 'ikna etmek (dil dökerek)', 'üübırreedın', ['Er hat mich {überredet}.', 'Beni ikna etti.']),
    N('die', 'Ausrede', 'Ausreden', 'bahane', 'ausreede', ['Er hat immer eine {Ausrede}.', 'Onun hep bir bahanesi var.']),
    N('die', 'Lüge', 'Lügen', 'yalan', 'lüüge', ['Das ist eine {Lüge}!', 'Bu bir yalan!']),
    V('lügen', 'lügt', 'hat gelogen', 'yalan söylemek', 'lüügın', ['Du {lügst}!', 'Yalan söylüyorsun!']),
    N('das', 'Gerücht', 'Gerüchte', 'söylenti, dedikodu', 'gerüht', ['Im Dorf gibt es ein {Gerücht}.', 'Köyde bir söylenti var.']),
    N('das', 'Geheimnis', 'Geheimnisse', 'sır', 'gehaymnis', ['Das bleibt unser {Geheimnis}.', 'Bu bizim sırrımız olarak kalsın.']),
    V('verraten', 'verrät', 'hat verraten', 'ele vermek; (sırrı) söylemek', 'ferraatın', ['Ich {verrate} nichts.', 'Hiçbir şey söylemem.']),
    N('das', 'Versprechen', 'Versprechen', 'söz, vaat', 'ferşprehın', ['Er hält sein {Versprechen}.', 'Sözünü tutuyor.'], { id: 'versprechen-n' }),
    V('ermutigen', 'ermutigt', 'hat ermutigt', 'cesaretlendirmek', 'ermuutigın', ['Meine Lehrerin {ermutigt} mich.', 'Öğretmenim beni cesaretlendiriyor.']),
  ],
});

const hava3 = vocab({
  id: 'b2-k-hava3',
  title: 'Hava durumu (B2)',
  about: 'yağış, nem, sıcak hava dalgası, buzlanma, dolu, kötü hava, hava tahmini, donma noktası, erimek, kasırga, çığ',
  words: [
    N('der', 'Niederschlag', 'Niederschläge', 'yağış', 'niidırşlaak', ['Morgen gibt es viel {Niederschlag}.', 'Yarın bol yağış var.']),
    N('die', 'Luftfeuchtigkeit', '-', 'nem (havada)', 'luftfoyhtihkayt', ['Die {Luftfeuchtigkeit} ist heute hoch.', 'Bugün nem yüksek.']),
    N('die', 'Hitzewelle', 'Hitzewellen', 'sıcak hava dalgası', 'hitsevele', ['Im Sommer gab es eine {Hitzewelle}.', 'Yazın sıcak hava dalgası vardı.']),
    N('das', 'Glatteis', '-', 'buzlanma (yolda)', 'glatays', ['Auf der Straße ist {Glatteis}.', 'Yolda buzlanma var.']),
    N('der', 'Hagel', '-', 'dolu (yağış)', 'haagıl', ['Heute Nachmittag gab es {Hagel}.', 'Bugün öğleden sonra dolu yağdı.']),
    N('das', 'Unwetter', 'Unwetter', 'şiddetli kötü hava', 'unvetır', ['Wegen des {Unwetters} fällt der Zug aus.', 'Kötü hava yüzünden tren iptal.']),
    N('die', 'Wettervorhersage', 'Wettervorhersagen', 'hava tahmini', 'vetırfoorzaage', ['Laut {Wettervorhersage} regnet es morgen.', 'Hava tahminine göre yarın yağmur yağacak.']),
    N('die', 'Prognose', 'Prognosen', 'tahmin (bilimsel)', 'prognooze', ['Die {Prognose} für die Wirtschaft ist gut.', 'Ekonomi için tahmin iyi.']),
    N('der', 'Gefrierpunkt', '-', 'donma noktası', 'gefriirpunkt', ['Die Temperatur liegt unter dem {Gefrierpunkt}.', 'Sıcaklık donma noktasının altında.']),
    V('schmelzen', 'schmilzt', 'ist geschmolzen', 'erimek', 'şmeltsın', ['Der Schnee {schmilzt}.', 'Kar eriyor.']),
    N('der', 'Orkan', 'Orkane', 'kasırga', 'orkaan', ['Ein {Orkan} zerstört viele Bäume.', 'Bir kasırga birçok ağacı yıkıyor.'], { em: '🌪️' }),
    N('die', 'Lawine', 'Lawinen', 'çığ', 'laviine', ['In den Bergen gibt es {Lawinen}.', 'Dağlarda çığlar düşüyor.']),
  ],
});

const ekosistem = vocab({
  id: 'b2-k-ekosistem',
  title: 'Doğa ve ekosistem',
  about: 'ekosistem, yaşam alanı, hayvan türü, nesli tükenmek, biyolojik çeşitlilik, yağmur ormanı, buzul, yanardağ, tsunami',
  words: [
    N('das', 'Ökosystem', 'Ökosysteme', 'ekosistem', 'öökozüsteem', ['Der Wald ist ein {Ökosystem}.', 'Orman bir ekosistemdir.']),
    N('der', 'Lebensraum', 'Lebensräume', 'yaşam alanı', 'leebınsraum', ['Viele Tiere verlieren ihren {Lebensraum}.', 'Birçok hayvan yaşam alanını kaybediyor.']),
    N('die', 'Tierart', 'Tierarten', 'hayvan türü', 'tiiraart', ['Viele {Tierarten} sterben aus.', 'Birçok hayvan türünün nesli tükeniyor.']),
    V('aussterben', 'stirbt aus', 'ist ausgestorben', 'nesli tükenmek', 'ausşterbın', ['Der Vogel ist {ausgestorben}.', 'Kuşun nesli tükendi.']),
    N('die', 'Artenvielfalt', '-', 'biyolojik çeşitlilik', 'artınfiilfalt', ['Wir müssen die {Artenvielfalt} schützen.', 'Biyolojik çeşitliliği korumalıyız.']),
    N('der', 'Regenwald', 'Regenwälder', 'yağmur ormanı', 'reegınvalt', ['Der {Regenwald} ist sehr wichtig für das Klima.', 'Yağmur ormanı iklim için çok önemli.']),
    N('der', 'Gletscher', 'Gletscher', 'buzul', 'gleçır', ['Die {Gletscher} schmelzen.', 'Buzullar eriyor.'], { em: '🏔️' }),
    N('der', 'Vulkan', 'Vulkane', 'yanardağ', 'vulkaan', ['Der {Vulkan} ist sehr hoch.', 'Yanardağ çok yüksek.'], { em: '🌋' }),
    N('die', 'Tierwelt', '-', 'hayvanlar âlemi', 'tiirvelt', ['Die {Tierwelt} im Meer ist sehr reich.', 'Denizdeki hayvanlar âlemi çok zengin.']),
    N('die', 'Pflanzenwelt', '-', 'bitki örtüsü', 'pflantsınvelt', ['Die {Pflanzenwelt} in den Bergen ist schön.', 'Dağlardaki bitki örtüsü güzel.']),
    N('der', 'Tsunami', 'Tsunamis', 'tsunami', 'tsunaami', ['Nach dem Erdbeben kam ein {Tsunami}.', 'Depremden sonra bir tsunami geldi.']),
  ],
});

const ayarlar = vocab({
  id: 'b2-k-ayarlar',
  title: 'Telefon ve uygulama ayarları',
  about: 'arayüz, ayarlar, ayarlamak, özellik, abonelik, abone olmak, bildirim, depolama alanı, bulut, eşitlemek, profil, oturumu kapatmak',
  words: [
    N('die', 'Benutzeroberfläche', 'Benutzeroberflächen', 'kullanıcı arayüzü', 'benutsıroobırflehe', ['Die {Benutzeroberfläche} ist einfach.', 'Kullanıcı arayüzü basit.']),
    N('die', 'Einstellung', 'Einstellungen', 'ayar; tutum', 'aynştelung', ['Die Sprache ändern Sie in den {Einstellungen}.', 'Dili ayarlardan değiştirirsiniz.']),
    V('einstellen', 'stellt ein', 'hat eingestellt', 'ayarlamak; işe almak', 'aynştelın', ['Ich stelle den Wecker auf sechs Uhr {ein}.', 'Çalar saati altıya kuruyorum.']),
    N('die', 'Funktion', 'Funktionen', 'işlev, özellik', 'funktsyoon', ['Das Handy hat viele {Funktionen}.', 'Telefonun birçok özelliği var.']),
    N('das', 'Abonnement', 'Abonnements', 'abonelik', 'abonımaang', ['Ich kündige mein {Abonnement}.', 'Aboneliğimi iptal ediyorum.']),
    V('abonnieren', 'abonniert', 'hat abonniert', 'abone olmak', 'aboniirın', ['Ich {abonniere} den Kanal.', 'Kanala abone oluyorum.']),
    N('die', 'Benachrichtigung', 'Benachrichtigungen', 'bildirim', 'benaahrihtigung', ['Ich bekomme zu viele {Benachrichtigungen}.', 'Çok fazla bildirim alıyorum.']),
    N('der', 'Speicherplatz', '-', 'depolama alanı', 'şpayhırplats', ['Das Handy hat keinen {Speicherplatz} mehr.', 'Telefonda yer kalmadı.']),
    N('die', 'Cloud', 'Clouds', 'bulut (internette depolama)', 'klaut', ['Meine Fotos sind in der {Cloud}.', 'Fotoğraflarım bulutta.']),
    V('synchronisieren', 'synchronisiert', 'hat synchronisiert', 'eşitlemek', 'zünkroniziirın', ['Das Handy {synchronisiert} die Fotos.', 'Telefon fotoğrafları eşitliyor.']),
    N('das', 'Profil', 'Profile', 'profil', 'profiil', ['Ich muss mein {Profil} ändern.', 'Profilimi değiştirmem lazım.']),
    V('sich abmelden', 'meldet sich ab', 'hat sich abgemeldet', 'oturumu kapatmak; kaydını sildirmek', 'zih apmeldın', ['Ich melde mich jetzt {ab}.', 'Şimdi oturumu kapatıyorum.']),
  ],
});

const arastirma = vocab({
  id: 'b2-k-arastirma',
  title: 'Araştırma',
  about: 'araştırmacı, araştırma, analiz, anket, ortalama, pay, çürütmek, teori, teorik, laboratuvar',
  words: [
    N('der', 'Forscher', 'Forscher', 'araştırmacı', 'forşır', ['Die {Forscher} arbeiten im Labor.', 'Araştırmacılar laboratuvarda çalışıyor.'], { cat: 'meslek' }),
    N('die', 'Studie', 'Studien', 'araştırma (çalışma)', 'ştuudiye', ['Eine neue {Studie} zeigt: Schlaf ist wichtig.', 'Yeni bir araştırma gösteriyor: Uyku önemli.']),
    N('die', 'Analyse', 'Analysen', 'analiz', 'analüüze', ['Die {Analyse} dauert zwei Wochen.', 'Analiz iki hafta sürüyor.']),
    V('analysieren', 'analysiert', 'hat analysiert', 'analiz etmek', 'analüziirın', ['Wir {analysieren} die Daten.', 'Verileri analiz ediyoruz.']),
    N('die', 'Befragung', 'Befragungen', 'anket; sorgu', 'befraagung', ['An der {Befragung} nehmen 1000 Menschen teil.', 'Ankete 1000 kişi katılıyor.']),
    N('der', 'Durchschnitt', 'Durchschnitte', 'ortalama', 'durhşnit', ['Im {Durchschnitt} schlafen wir sieben Stunden.', 'Ortalama yedi saat uyuyoruz.']),
    A('durchschnittlich', 'ortalama olarak', 'durhşnitlih', ['Ich arbeite {durchschnittlich} acht Stunden.', 'Ortalama sekiz saat çalışıyorum.']),
    N('der', 'Anteil', 'Anteile', 'pay, oran', 'antayl', ['Der {Anteil} der Frauen ist gestiegen.', 'Kadınların oranı arttı.']),
    V('widerlegen', 'widerlegt', 'hat widerlegt', 'çürütmek (iddiayı)', 'viidırleegın', ['Die Studie {widerlegt} die Theorie.', 'Araştırma teoriyi çürütüyor.']),
    N('die', 'Theorie', 'Theorien', 'teori', 'teorii', ['Das ist nur eine {Theorie}.', 'Bu sadece bir teori.']),
    A('theoretisch', 'teorik olarak', 'teoreetiş', ['{Theoretisch} ist das möglich.', 'Teorik olarak bu mümkün.']),
    N('das', 'Labor', 'Labore', 'laboratuvar', 'laboor', ['Das Blut geht ins {Labor}.', 'Kan laboratuvara gidiyor.'], { em: '🧪' }),
  ],
});

// ================================================================ Teil 11: Diplomatie, Recht und Kriminalität, Redeeinleitungen, Fernsehen, Armut und Gleichheit, Bevölkerung
const diplomasi = vocab({
  id: 'b2-k-diplomasi',
  title: 'Diplomasi',
  about: 'antlaşma, ittifak, yaptırım, zirve, resmî ziyaret, heyet, büyükelçi, büyükelçilik, ateşkes, Birleşmiş Milletler',
  words: [
    N('das', 'Abkommen', 'Abkommen', 'antlaşma', 'apkomın', ['Die Länder unterschreiben ein {Abkommen}.', 'Ülkeler bir antlaşma imzalıyor.']),
    N('das', 'Bündnis', 'Bündnisse', 'ittifak', 'büntnis', ['Die Türkei ist Mitglied in einem {Bündnis}.', 'Türkiye bir ittifakın üyesi.']),
    N('die', 'Sanktion', 'Sanktionen', 'yaptırım', 'zanktsyoon', ['Es gibt neue {Sanktionen} gegen das Land.', 'Ülkeye karşı yeni yaptırımlar var.']),
    N('das', 'Gipfeltreffen', 'Gipfeltreffen', 'zirve toplantısı', 'gipfıltrefın', ['Beim {Gipfeltreffen} sprechen die Präsidenten über das Klima.', 'Zirvede devlet başkanları iklim hakkında konuşuyor.']),
    N('der', 'Staatsbesuch', 'Staatsbesuche', 'resmî ziyaret (devlet)', 'ştaatsbezuuh', ['Der Präsident ist auf {Staatsbesuch} in Berlin.', 'Cumhurbaşkanı Berlin’de resmî ziyarette.']),
    N('die', 'Delegation', 'Delegationen', 'heyet', 'delegatsyoon', ['Eine {Delegation} aus Ankara besucht Berlin.', 'Ankara’dan bir heyet Berlin’i ziyaret ediyor.']),
    N('der', 'Botschafter', 'Botschafter', 'büyükelçi', 'bootşaftır', ['Der {Botschafter} spricht gut Deutsch.', 'Büyükelçi iyi Almanca konuşuyor.'], { cat: 'meslek' }),
    N('die', 'Botschaft', 'Botschaften', 'büyükelçilik; mesaj', 'bootşaft', ['Für das Visum gehe ich zur {Botschaft}.', 'Vize için büyükelçiliğe gidiyorum.']),
    N('der', 'Waffenstillstand', 'Waffenstillstände', 'ateşkes', 'vafınştilştant', ['Seit gestern gibt es einen {Waffenstillstand}.', 'Dünden beri ateşkes var.']),
    N('die', 'Vereinten Nationen', '-', 'Birleşmiş Milletler (BM)', 'feraynten natsyoonın', ['Die Türkei ist Mitglied der {Vereinten Nationen}.', 'Türkiye Birleşmiş Milletler üyesi.'], { id: 'vereinte-nationen' }),
    N('der', 'Außenminister', 'Außenminister', 'dışişleri bakanı', 'ausınministır', ['Der {Außenminister} fliegt nach Ankara.', 'Dışişleri bakanı Ankara’ya uçuyor.'], { cat: 'meslek' }),
    A('diplomatisch', 'diplomatik', 'diplomaatiş', ['Sie antwortet sehr {diplomatisch}.', 'Çok diplomatik cevap veriyor.']),
  ],
});

const hukuk2 = vocab({
  id: 'b2-k-hukuk2',
  title: 'Hukuk (B2-2)',
  about: 'sözleşme şartları, madde, dava, dava açmak, tanık, suçlu, suçsuz, kabahat, para cezası, ertelenmiş ceza, adalet',
  words: [
    N('die', 'Vertragsbedingungen', '-', 'sözleşme şartları (hep çoğul)', 'fertraaksbedingungın', ['Lesen Sie die {Vertragsbedingungen} genau.', 'Sözleşme şartlarını dikkatle okuyun.']),
    N('die', 'Klausel', 'Klauseln', 'madde (sözleşmede)', 'klauzıl', ['Im Vertrag steht eine wichtige {Klausel}.', 'Sözleşmede önemli bir madde var.']),
    N('die', 'Klage', 'Klagen', 'dava', 'klaage', ['Die {Klage} hat Erfolg.', 'Dava başarılı oluyor.']),
    V('klagen', 'klagt', 'hat geklagt', 'dava açmak; yakınmak', 'klaagın', ['Sie {klagt} gegen den Vermieter.', 'Ev sahibine dava açıyor.']),
    V('verklagen', 'verklagt', 'hat verklagt', 'dava etmek', 'ferklaagın', ['Der Kunde {verklagt} die Firma.', 'Müşteri şirketi dava ediyor.']),
    N('der', 'Zeuge', 'Zeugen', 'tanık', 'tsoyge', ['Der {Zeuge} hat alles gesehen.', 'Tanık her şeyi gördü.'], { cat: 'kisi' }),
    A('schuldig', 'suçlu', 'şuldih', ['Das Gericht findet ihn {schuldig}.', 'Mahkeme onu suçlu buluyor.']),
    A('unschuldig', 'suçsuz', 'unşuldih', ['Ich bin {unschuldig}!', 'Ben suçsuzum!']),
    N('die', 'Schuld', '-', 'suç, kabahat', 'şult', ['Das ist nicht meine {Schuld}.', 'Bu benim suçum değil.']),
    N('die', 'Geldstrafe', 'Geldstrafen', 'para cezası', 'geltştraafe', ['Er muss eine {Geldstrafe} zahlen.', 'Para cezası ödemek zorunda.']),
    N('die', 'Bewährung', '-', 'ertelenmiş ceza (şartlı)', 'beveerung', ['Er bekommt ein Jahr auf {Bewährung}.', 'Bir yıl ertelenmiş ceza alıyor.']),
    N('die', 'Gerechtigkeit', '-', 'adalet', 'gerehtihkayt', ['Die Menschen wollen {Gerechtigkeit}.', 'İnsanlar adalet istiyor.']),
  ],
});

const suc = vocab({
  id: 'b2-k-suc',
  title: 'Suç ve polis',
  about: 'karakol, polise bildirmek, hırsızlık, ev soygunu, dolandırmak, gözaltı, şüpheli, hapis, şiddet, soygun, olay',
  words: [
    N('die', 'Polizeiwache', 'Polizeiwachen', 'karakol', 'politsayvahe', ['Wo ist die nächste {Polizeiwache}?', 'En yakın karakol nerede?']),
    V('anzeigen', 'zeigt an', 'hat angezeigt', 'polise bildirmek, şikâyet etmek', 'antsaygın', ['Ich zeige den Diebstahl bei der Polizei {an}.', 'Hırsızlığı polise bildiriyorum.']),
    N('der', 'Diebstahl', 'Diebstähle', 'hırsızlık', 'diipştaal', ['Der {Diebstahl} ist in der Nacht passiert.', 'Hırsızlık gece oldu.']),
    N('der', 'Einbruch', 'Einbrüche', 'ev soygunu (zorla girme)', 'aynbruh', ['Bei uns gab es einen {Einbruch}.', 'Evimize hırsız girdi.']),
    V('einbrechen', 'bricht ein', 'ist eingebrochen', 'zorla girmek (soymak için)', 'aynbrehın', ['Diebe sind in die Wohnung {eingebrochen}.', 'Hırsızlar daireye girdi.']),
    V('betrügen', 'betrügt', 'hat betrogen', 'dolandırmak; aldatmak', 'betrüügın', ['Der Verkäufer hat mich {betrogen}.', 'Satıcı beni dolandırdı.']),
    N('die', 'Festnahme', 'Festnahmen', 'gözaltı, yakalama', 'festnaame', ['Nach der {Festnahme} spricht der Täter nicht.', 'Gözaltından sonra fail konuşmuyor.']),
    A('verdächtig', 'şüpheli', 'ferdehtih', ['Der Mann ist {verdächtig}.', 'Adam şüpheli.']),
    N('die', 'Haft', '-', 'hapis, tutukluluk', 'haft', ['Er sitzt in {Haft}.', 'Hapiste yatıyor.']),
    N('die', 'Gewalt', '-', 'şiddet', 'gevalt', ['{Gewalt} ist keine Lösung.', 'Şiddet çözüm değildir.']),
    N('der', 'Überfall', 'Überfälle', 'soygun, saldırı', 'üübırfal', ['Es gab einen {Überfall} auf eine Bank.', 'Bir bankaya soygun yapıldı.']),
    N('die', 'Tat', 'Taten', 'eylem, suç', 'taat', ['Die Polizei sucht Zeugen für die {Tat}.', 'Polis olay için tanık arıyor.']),
  ],
});

const aktarma = vocab({
  id: 'b2-k-aktarma',
  title: 'Söyleneni aktarmak',
  about: 'açıklama yapmak, vurgulamak, ima etmek, netleştirmek, çağrıda bulunmak, uyarmak, suçlamak, sitem, kendini savunmak',
  words: [
    V('sich äußern', 'äußert sich', 'hat sich geäußert', 'görüş bildirmek, açıklama yapmak', 'zih oysırn', ['Der Minister {äußert} sich nicht.', 'Bakan açıklama yapmıyor.']),
    V('betonen', 'betont', 'hat betont', 'vurgulamak', 'betoonın', ['Der Arzt {betont}, dass Sport wichtig ist.', 'Doktor sporun önemli olduğunu vurguluyor.']),
    V('andeuten', 'deutet an', 'hat angedeutet', 'ima etmek', 'andoytın', ['Sie deutet {an}, dass sie kündigen will.', 'İşten ayrılmak istediğini ima ediyor.']),
    V('klarstellen', 'stellt klar', 'hat klargestellt', 'açıkça belirtmek', 'klaarştelın', ['Ich möchte etwas {klarstellen}.', 'Bir şeyi açıkça belirtmek istiyorum.']),
    V('auffordern', 'fordert auf', 'hat aufgefordert', 'çağrıda bulunmak, istemek', 'auffordırn', ['Die Polizei fordert die Leute {auf}, zu Hause zu bleiben.', 'Polis insanlara evde kalma çağrısı yapıyor.']),
    N('die', 'Aufforderung', 'Aufforderungen', 'çağrı, talep', 'auffordırung', ['Wir haben eine {Aufforderung} zur Zahlung bekommen.', 'Ödeme talebi aldık.']),
    V('warnen', 'warnt', 'hat gewarnt', 'uyarmak', 'varnın', ['Die Polizei {warnt} vor Glatteis.', 'Polis buzlanmaya karşı uyarıyor.']),
    N('die', 'Warnung', 'Warnungen', 'uyarı', 'varnung', ['Es gibt eine {Warnung} vor dem Unwetter.', 'Kötü havaya karşı bir uyarı var.']),
    V('beschuldigen', 'beschuldigt', 'hat beschuldigt', 'suçlamak', 'beşuldigın', ['Sie {beschuldigt} ihren Nachbarn.', 'Komşusunu suçluyor.']),
    V('vorwerfen', 'wirft vor', 'hat vorgeworfen', 'sitem etmek, kabahat bulmak', 'foorverfın', ['Er wirft mir {vor}, dass ich zu spät komme.', 'Geç kaldığım için bana sitem ediyor.']),
    N('der', 'Vorwurf', 'Vorwürfe', 'suçlama, sitem', 'foorvurf', ['Das ist ein schwerer {Vorwurf}.', 'Bu ağır bir suçlama.']),
    V('sich rechtfertigen', 'rechtfertigt sich', 'hat sich gerechtfertigt', 'kendini savunmak', 'zih rehtfertigın', ['Du musst dich nicht {rechtfertigen}.', 'Kendini savunmak zorunda değilsin.']),
  ],
});

const medya3 = vocab({
  id: 'b2-k-medya3',
  title: 'Televizyon ve yayın',
  about: 'reyting, reklam filmi, reklam arası, sunucu, sunmak, yayınlamak, canlı yayın, çevrim içi arşiv, format',
  words: [
    N('die', 'Einschaltquote', 'Einschaltquoten', 'izlenme oranı (reyting)', 'aynşaltkvoote', ['Die Serie hat eine hohe {Einschaltquote}.', 'Dizinin reytingi yüksek.']),
    N('der', 'Werbespot', 'Werbespots', 'reklam filmi', 'verbeşpot', ['Der {Werbespot} ist sehr lustig.', 'Reklam filmi çok komik.']),
    N('die', 'Werbepause', 'Werbepausen', 'reklam arası', 'verbepauze', ['In der {Werbepause} koche ich Tee.', 'Reklam arasında çay demliyorum.']),
    N('der', 'Moderator', 'Moderatoren', 'sunucu (program)', 'moderaator', ['Der {Moderator} spricht sehr schnell.', 'Sunucu çok hızlı konuşuyor.'], { cat: 'meslek' }),
    V('moderieren', 'moderiert', 'hat moderiert', '(programı) sunmak', 'moderiirın', ['Sie {moderiert} eine Talkshow.', 'Bir sohbet programı sunuyor.']),
    V('ausstrahlen', 'strahlt aus', 'hat ausgestrahlt', 'yayınlamak (TV)', 'ausştraalın', ['Der Sender strahlt den Film am Sonntag {aus}.', 'Kanal filmi pazar günü yayınlıyor.']),
    V('übertragen', 'überträgt', 'hat übertragen', 'canlı yayınlamak; aktarmak', 'üübırtraagın', ['Das Fernsehen {überträgt} das Spiel.', 'Televizyon maçı yayınlıyor.']),
    N('die', 'Übertragung', 'Übertragungen', 'yayın (canlı)', 'üübırtraagung', ['Die {Übertragung} beginnt um acht Uhr.', 'Yayın saat sekizde başlıyor.']),
    N('die', 'Mediathek', 'Mediatheken', 'çevrim içi arşiv (kanalın)', 'mediyateek', ['Den Film kann man in der {Mediathek} sehen.', 'Filmi kanalın çevrim içi arşivinde izleyebilirsiniz.']),
    N('der', 'Livestream', 'Livestreams', 'canlı yayın (internette)', 'layfstriim', ['Ich sehe das Konzert im {Livestream}.', 'Konseri internetten canlı izliyorum.']),
    N('das', 'Format', 'Formate', 'format', 'formaat', ['Das {Format} der Sendung ist neu.', 'Programın formatı yeni.']),
  ],
});

const toplum3 = vocab({
  id: 'b2-k-toplum3',
  title: 'Yoksulluk ve eşitlik',
  about: 'yoksulluk, zenginlik, eşitsizlik, eşitlik, evsizlik, evsiz, sosyal yardım, vatandaş parası, fırsat eşitliği, ayrımcılık',
  words: [
    N('die', 'Armut', '-', 'yoksulluk', 'armuut', ['Viele Kinder leben in {Armut}.', 'Birçok çocuk yoksulluk içinde yaşıyor.']),
    N('der', 'Reichtum', 'Reichtümer', 'zenginlik', 'rayhtuum', ['Geld und {Reichtum} sind nicht alles.', 'Para ve zenginlik her şey değildir.']),
    N('die', 'Ungleichheit', 'Ungleichheiten', 'eşitsizlik', 'unglayhhayt', ['Die {Ungleichheit} zwischen Arm und Reich wächst.', 'Zenginle fakir arasındaki eşitsizlik büyüyor.']),
    N('die', 'Gleichheit', '-', 'eşitlik', 'glayhhayt', ['Die {Gleichheit} von Mann und Frau ist wichtig.', 'Kadın erkek eşitliği önemli.']),
    N('die', 'Obdachlosigkeit', '-', 'evsizlik', 'opdahloozihkayt', ['Die Stadt tut etwas gegen {Obdachlosigkeit}.', 'Şehir evsizliğe karşı bir şeyler yapıyor.']),
    A('obdachlos', 'evsiz', 'opdahloos', ['Der Mann ist seit einem Jahr {obdachlos}.', 'Adam bir yıldır evsiz.']),
    N('die', 'Sozialhilfe', '-', 'sosyal yardım', 'zotsyaalhilfe', ['Sie lebt von {Sozialhilfe}.', 'Sosyal yardımla geçiniyor.']),
    N('das', 'Bürgergeld', '-', 'vatandaş parası (işsizlere devlet desteği)', 'bürgırgelt', ['Ohne Arbeit bekommt man {Bürgergeld}.', 'İşi olmayan vatandaş parası alır.']),
    N('die', 'Altersarmut', '-', 'yaşlılıkta yoksulluk', 'altırsarmuut', ['Viele Rentner haben Angst vor {Altersarmut}.', 'Birçok emekli yaşlılıkta yoksul kalmaktan korkuyor.']),
    N('die', 'Chancengleichheit', '-', 'fırsat eşitliği', 'şangsınglayhhayt', ['Alle Kinder brauchen {Chancengleichheit}.', 'Bütün çocukların fırsat eşitliğine ihtiyacı var.']),
    N('die', 'Benachteiligung', 'Benachteiligungen', 'ayrımcılık, dezavantajlı bırakma', 'benahtayligung', ['Das ist eine {Benachteiligung} von Frauen.', 'Bu kadınlara karşı ayrımcılık.']),
    V('benachteiligen', 'benachteiligt', 'hat benachteiligt', 'haksızlık etmek, dezavantajlı bırakmak', 'benahtayligın', ['Das Gesetz {benachteiligt} Familien.', 'Yasa ailelere haksızlık ediyor.']),
  ],
});

const nufus = vocab({
  id: 'b2-k-nufus',
  title: 'Nüfus ve göç',
  about: 'kuşak çatışması, doğum oranı, yaşam süresi, göç, göç etmek, göçmen, vatandaşlık, oy hakkı, sivil toplum, toplumsal katılım',
  words: [
    N('der', 'Generationenkonflikt', 'Generationenkonflikte', 'kuşak çatışması', 'generatsyoonınkonflikt', ['Zwischen Eltern und Kindern gibt es oft einen {Generationenkonflikt}.', 'Ebeveynlerle çocuklar arasında sık sık kuşak çatışması olur.']),
    N('die', 'Geburtenrate', 'Geburtenraten', 'doğum oranı', 'gebuurtınraate', ['Die {Geburtenrate} in Deutschland ist niedrig.', 'Almanya’da doğum oranı düşük.']),
    N('die', 'Lebenserwartung', '-', 'ortalama yaşam süresi', 'leebınservartung', ['Die {Lebenserwartung} steigt.', 'Ortalama yaşam süresi artıyor.']),
    N('die', 'Einwanderung', '-', 'göç (ülkeye gelme)', 'aynvandırung', ['Deutschland braucht {Einwanderung}.', 'Almanya’nın göçe ihtiyacı var.']),
    N('die', 'Auswanderung', '-', 'göç (ülkeden gitme)', 'ausvandırung', ['Nach der {Auswanderung} war alles neu.', 'Göç ettikten sonra her şey yeniydi.']),
    V('auswandern', 'wandert aus', 'ist ausgewandert', 'başka ülkeye göç etmek', 'ausvandırn', ['Mein Onkel will {auswandern}.', 'Amcam başka bir ülkeye göç etmek istiyor.']),
    V('einwandern', 'wandert ein', 'ist eingewandert', 'bir ülkeye göç etmek', 'aynvandırn', ['Meine Eltern sind 1970 nach Deutschland {eingewandert}.', 'Annemle babam 1970’te Almanya’ya göç etti.']),
    N('der', 'Einwanderer', 'Einwanderer', 'göçmen', 'aynvandırır', ['Viele {Einwanderer} lernen Deutsch.', 'Birçok göçmen Almanca öğreniyor.'], { cat: 'kisi' }),
    N('die', 'Staatsbürgerschaft', 'Staatsbürgerschaften', 'vatandaşlık', 'ştaatsbürgırşaft', ['Er hat zwei {Staatsbürgerschaften}.', 'İki vatandaşlığı var.']),
    N('das', 'Wahlrecht', '-', 'oy hakkı', 'vaalreht', ['Ab 18 hat man das {Wahlrecht}.', '18 yaşından itibaren oy hakkı vardır.']),
    N('die', 'Zivilgesellschaft', '-', 'sivil toplum', 'tsiviilgezelşaft', ['Die {Zivilgesellschaft} hilft den Flüchtlingen.', 'Sivil toplum mültecilere yardım ediyor.']),
    N('die', 'Teilhabe', '-', 'toplumsal hayata katılım', 'taylhaabe', ['Sprache ist wichtig für die {Teilhabe}.', 'Dil, topluma katılım için önemli.']),
  ],
});

// ================================================================ Teil 12: B2-Verben, wichtige Adverbien, Redewendungen, Universität
const fiil7 = vocab({
  id: 'b2-k-fiil7',
  title: 'B2 fiilleri (7)',
  about: 'yaymak, takip etmek, ihmal etmek, işlememek, temin etmek, idare etmek, reddetmek, önlemek, fark etmek, adamak, zorlamak',
  words: [
    V('verbreiten', 'verbreitet', 'hat verbreitet', 'yaymak', 'ferbraytın', ['Im Internet {verbreiten} sich Gerüchte schnell.', 'İnternette söylentiler hızla yayılıyor.']),
    V('verfolgen', 'verfolgt', 'hat verfolgt', 'takip etmek; peşine düşmek', 'ferfolgın', ['Ich {verfolge} die Nachrichten jeden Tag.', 'Haberleri her gün takip ediyorum.']),
    V('vernachlässigen', 'vernachlässigt', 'hat vernachlässigt', 'ihmal etmek', 'fernaahlesigın', ['Er {vernachlässigt} seine Familie.', 'Ailesini ihmal ediyor.']),
    V('versagen', 'versagt', 'hat versagt', 'başarısız olmak; (fren) tutmamak', 'ferzaagın', ['Die Bremsen haben {versagt}.', 'Frenler tutmadı.']),
    V('versichern', 'versichert', 'hat versichert', 'temin etmek; sigortalamak', 'ferzihırn', ['Ich {versichere} Ihnen, alles ist in Ordnung.', 'Sizi temin ederim, her şey yolunda.']),
    V('verwalten', 'verwaltet', 'hat verwaltet', 'idare etmek, yönetmek', 'fervaltın', ['Mein Vater {verwaltet} das Haus.', 'Babam evi idare ediyor.']),
    V('verweigern', 'verweigert', 'hat verweigert', 'reddetmek', 'fervaygırn', ['Das Kind {verweigert} das Essen.', 'Çocuk yemeği reddediyor.']),
    V('vorbeugen', 'beugt vor', 'hat vorgebeugt', 'önlemek (önceden)', 'foorboygın', ['Sport beugt Krankheiten {vor}.', 'Spor hastalıkları önler.']),
    V('wahrnehmen', 'nimmt wahr', 'hat wahrgenommen', 'fark etmek, algılamak', 'vaarneemın', ['Viele Menschen nehmen das Problem nicht {wahr}.', 'Birçok insan sorunu fark etmiyor.']),
    V('widmen', 'widmet', 'hat gewidmet', 'adamak, (zaman) ayırmak', 'vitmın', ['Sie {widmet} viel Zeit ihren Kindern.', 'Çocuklarına çok zaman ayırıyor.']),
    V('zustehen', 'steht zu', 'hat zugestanden', 'hakkı olmak', 'tsuuşteeın', ['Ihnen steht mehr Urlaub {zu}.', 'Daha fazla izin hakkınız var.']),
    V('zwingen', 'zwingt', 'hat gezwungen', 'zorlamak', 'tsvingın', ['Niemand {zwingt} dich.', 'Kimse seni zorlamıyor.']),
  ],
});

const sifat6 = vocab({
  id: 'b2-k-sifat6',
  title: 'Önemli kelimeler (B2)',
  about: 'az, kapsamlı, güvenilir, zahmetli, yalnızca, büyük ölçüde, ağırlıklı olarak, esas olarak, özellikle, ortak nokta, zıtlık',
  words: [
    A('gering', 'az, düşük', 'gering', ['Der Unterschied ist {gering}.', 'Fark az.']),
    A('umfassend', 'kapsamlı', 'umfasınt', ['Wir brauchen eine {umfassende} Lösung.', 'Kapsamlı bir çözüme ihtiyacımız var.']),
    A('verlässlich', 'güvenilir', 'ferleslih', ['Mein Kollege ist sehr {verlässlich}.', 'İş arkadaşım çok güvenilir.']),
    A('mühsam', 'zahmetli', 'müüzaam', ['Die Arbeit ist {mühsam}.', 'İş zahmetli.']),
    D('ausschließlich', 'yalnızca, sadece', 'ausşliislih', ['Der Parkplatz ist {ausschließlich} für Kunden.', 'Otopark yalnızca müşteriler için.']),
    D('weitgehend', 'büyük ölçüde', 'vaytgeeınt', ['Die Arbeit ist {weitgehend} fertig.', 'İş büyük ölçüde bitti.']),
    D('überwiegend', 'ağırlıklı olarak', 'üübırviigınt', ['Im Kurs sind {überwiegend} Frauen.', 'Kursta ağırlıklı olarak kadınlar var.']),
    D('hauptsächlich', 'esas olarak', 'hauptzehlih', ['Ich lese {hauptsächlich} Krimis.', 'Esas olarak polisiye okurum.']),
    D('insbesondere', 'özellikle', 'insbezondıre', ['Ich mag Obst, {insbesondere} Erdbeeren.', 'Meyve severim, özellikle çilek.']),
    N('die', 'Gemeinsamkeit', 'Gemeinsamkeiten', 'ortak nokta', 'gemaynzaamkayt', ['Wir haben viele {Gemeinsamkeiten}.', 'Birçok ortak noktamız var.']),
    N('der', 'Gegensatz', 'Gegensätze', 'zıtlık, karşıtlık', 'geegınzats', ['Im {Gegensatz} zu mir kocht mein Mann gern.', 'Benim aksime kocam yemek yapmayı sever.']),
    V('hinweisen', 'weist hin', 'hat hingewiesen', 'dikkat çekmek, işaret etmek', 'hinvayzın', ['Ich möchte darauf {hinweisen}, dass das Büro morgen geschlossen ist.', 'Ofisin yarın kapalı olduğuna dikkat çekmek isterim.']),
  ],
});

const deyimNot = {
  title: 'Deyimleri nasıl öğrenmeli?',
  text: [
    'Deyimler **kelimesi kelimesine** çevrilmez. Her deyimi bir bütün olarak, gerçek anlamıyla öğren.',
    'Alıştırmalarda genellikle deyimin **ana kelimesi** eksiktir.',
  ],
};

const deyim2 = vocab({
  id: 'b2-k-deyim2',
  title: 'Deyimler (2)',
  about: 'bıkmak, pot kırmak, şansı yaver gitmek, bol şans, her şey yolunda, ertelemek, buzları eritmek, göz yummak, çok şaşırmak',
  words: [
    P('die Nase voll haben', 'bıkmak, gına gelmek', 'dii naaze fol haabın', ['Ich habe die {Nase} voll vom Regen.', 'Yağmurdan bıktım.']),
    P('ins Fettnäpfchen treten', 'pot kırmak, gaf yapmak', 'ins fetnepfhın treetın', ['Ich bin ins {Fettnäpfchen} getreten.', 'Pot kırdım.'], { forms: ['getreten'] }),
    P('Schwein haben', 'şansı yaver gitmek', 'şvayn haabın', ['Da hast du aber {Schwein} gehabt!', 'Şansın yaver gitmiş!']),
    P('Hals- und Beinbruch!', 'bol şans! (sınav, görüşme öncesi)', 'hals unt baynbruh', ['Morgen ist deine Prüfung? {Hals- und Beinbruch}!', 'Yarın sınavın mı var? Bol şans!']),
    P('alles in Butter', 'her şey yolunda', 'ales in butır', ['Keine Sorge, es ist {alles in Butter}.', 'Merak etme, her şey yolunda.']),
    P('auf der Hand liegen', 'apaçık ortada olmak', 'auf deer hant liigın', ['Die Lösung liegt doch auf der {Hand}.', 'Çözüm apaçık ortada.']),
    P('etwas auf die lange Bank schieben', 'bir işi sürekli ertelemek', 'etvas auf dii lange bank şiibın', ['Ich schiebe die Arbeit auf die lange {Bank}.', 'İşi sürekli erteliyorum.']),
    P('das Eis brechen', 'buzları eritmek (ortamı yumuşatmak)', 'das ays brehın', ['Mit einem Lächeln kann man das {Eis} brechen.', 'Bir gülümsemeyle buzlar eritilebilir.']),
    P('unter einen Hut bringen', '(farklı şeyleri) bir arada idare etmek', 'untır aynın huut bringın', ['Es ist schwer, Arbeit und Familie unter einen {Hut} zu bringen.', 'İş ve aileyi bir arada idare etmek zor.']),
    P('die Ohren steif halten', 'dayanmak, yılmamak', 'dii oorın ştayf haltın', ['Halt die {Ohren} steif!', 'Dayan, pes etme!'], { forms: ['halt'] }),
    P('ein Auge zudrücken', 'göz yummak', 'ayn auge tsuudrükın', ['Heute drücke ich ein {Auge} zu.', 'Bugün göz yumuyorum.']),
    P('aus allen Wolken fallen', 'şaşkınlıktan donakalmak', 'aus alın volkın falın', ['Ich bin aus allen {Wolken} gefallen.', 'Şaşkınlıktan donakaldım.']),
  ],
  notes: [
    {
      ...deyimNot,
      examples: [
        { tr: 'Kelimesi kelimesine: Burnum dolu.', de: 'Ich habe die {Nase} voll.' },
        { tr: 'Gerçek anlamı: Bıktım!', de: 'Ich habe die Nase voll!' },
      ],
    },
  ],
});

const deyim3 = vocab({
  id: 'b2-k-deyim3',
  title: 'Deyimler (3)',
  about: 'açık oynamak, bir taşla iki kuş, suda balık gibi, lafı dolandırmak, haberdar olmak, kandırmak, kulağına küpe etmek',
  words: [
    P('mit offenen Karten spielen', 'açık oynamak, dürüst davranmak', 'mit oofınen kartın şpiilın', ['Lass uns mit offenen {Karten} spielen.', 'Hadi açık oynayalım.']),
    P('zwei Fliegen mit einer Klappe schlagen', 'bir taşla iki kuş vurmak', 'tsvay fliigın mit aynır klape şlaagın', ['So schlagen wir zwei {Fliegen} mit einer Klappe.', 'Böylece bir taşla iki kuş vuruyoruz.']),
    P('wie ein Fisch im Wasser', 'suda balık gibi (çok rahat)', 'vii ayn fiş im vasır', ['In der Küche fühlt sie sich {wie ein Fisch im Wasser}.', 'Mutfakta suda balık gibi rahat.']),
    P('um den heißen Brei herumreden', 'lafı dolandırmak', 'um deen haysın bray herumreedın', ['Er redet um den heißen {Brei} herum.', 'Lafı dolandırıyor.'], { forms: ['redet', 'herum'] }),
    P('auf dem Laufenden sein', 'gelişmelerden haberdar olmak', 'auf deem laufındın zayn', ['Bitte halten Sie mich auf dem {Laufenden}.', 'Lütfen beni gelişmelerden haberdar edin.']),
    P('jemandem einen Bären aufbinden', 'birini yalanla kandırmak', 'yeemandım aynın beerın aufbindın', ['Du willst mir einen {Bären} aufbinden!', 'Beni kandırmaya çalışıyorsun!']),
    P('sich etwas hinter die Ohren schreiben', 'bir şeyi kulağına küpe etmek', 'zih etvas hintır dii oorın şraybın', ['Das schreibe ich mir hinter die {Ohren}.', 'Bunu kulağıma küpe ediyorum.']),
    P('die Katze im Sack kaufen', 'görmeden satın almak', 'dii katse im zak kaufın', ['Ich will nicht die {Katze} im Sack kaufen.', 'Görmeden satın almak istemiyorum.']),
    P('jemandem reinen Wein einschenken', 'birine gerçeği açıkça söylemek', 'yeemandım raynın vayn aynşenkın', ['Ich muss dir reinen {Wein} einschenken.', 'Sana gerçeği açıkça söylemem lazım.']),
    P('auf Wolke sieben schweben', 'mutluluktan uçmak', 'auf volke ziibın şveebın', ['Seit der Hochzeit schwebt sie auf {Wolke} sieben.', 'Düğünden beri mutluluktan uçuyor.'], { forms: ['schwebt'] }),
    P('den Faden verlieren', 'konunun ipini kaçırmak', 'deen faadın ferliirın', ['Entschuldigung, ich habe den {Faden} verloren.', 'Pardon, konunun ipini kaçırdım.']),
    P('Öl ins Feuer gießen', 'yangına körükle gitmek', 'ööl ins foyır giisın', ['Er gießt Öl ins {Feuer}.', 'Yangına körükle gidiyor.'], { forms: ['gießt'] }),
  ],
  notes: [
    {
      ...deyimNot,
      examples: [
        { tr: 'Kelimesi kelimesine: Kediyi çuvalda satın almak.', de: 'die {Katze} im Sack kaufen' },
        { tr: 'Gerçek anlamı: Görmeden satın almak.', de: 'Ich will nicht die Katze im Sack kaufen.' },
      ],
    },
  ],
});

const universite1 = vocab({
  id: 'b2-k-universite1',
  title: 'Üniversite (1)',
  about: 'bölüm, alan, lisans, yüksek lisans, doktora tezi, bitirme sınavı, kabul, öğrenim ücreti, kayıt, yazılı sınav, sunum ödevi',
  words: [
    N('der', 'Studiengang', 'Studiengänge', 'bölüm, program (üniversitede)', 'ştuudiyıngang', ['Mein Sohn wählt einen {Studiengang}.', 'Oğlum bir bölüm seçiyor.']),
    N('das', 'Studienfach', 'Studienfächer', 'okunan alan, branş', 'ştuudiyınfah', ['Was ist dein {Studienfach}?', 'Hangi alanda okuyorsun?']),
    N('der', 'Bachelor', 'Bachelors', 'lisans (diploması)', 'beçılır', ['Sie macht ihren {Bachelor} in Köln.', 'Lisansını Köln’de yapıyor.']),
    N('der', 'Master', 'Master', 'yüksek lisans', 'maastır', ['Nach dem Bachelor mache ich den {Master}.', 'Lisanstan sonra yüksek lisans yapacağım.']),
    N('die', 'Doktorarbeit', 'Doktorarbeiten', 'doktora tezi', 'doktorarbayt', ['Er schreibt seine {Doktorarbeit}.', 'Doktora tezini yazıyor.']),
    N('die', 'Abschlussprüfung', 'Abschlussprüfungen', 'bitirme sınavı', 'apşlusprüüfung', ['Die {Abschlussprüfung} ist im Juni.', 'Bitirme sınavı haziranda.']),
    N('die', 'Zulassung', 'Zulassungen', 'kabul (üniversiteye); ruhsat', 'tsuulasung', ['Ich habe die {Zulassung} für das Studium bekommen.', 'Üniversiteye kabul edildim.']),
    N('die', 'Studiengebühren', '-', 'öğrenim ücreti (hep çoğul)', 'ştuudiyıngebüürın', ['In Deutschland gibt es kaum {Studiengebühren}.', 'Almanya’da neredeyse hiç öğrenim ücreti yok.']),
    N('die', 'Immatrikulation', 'Immatrikulationen', 'üniversite kaydı', 'imatrikulatsyoon', ['Für die {Immatrikulation} brauche ich meinen Pass.', 'Üniversite kaydı için pasaportuma ihtiyacım var.']),
    V('sich immatrikulieren', 'immatrikuliert sich', 'hat sich immatrikuliert', 'üniversiteye kaydolmak', 'zih imatrikuliirın', ['Meine Tochter {immatrikuliert} sich an der Universität.', 'Kızım üniversiteye kaydoluyor.']),
    N('die', 'Klausur', 'Klausuren', 'yazılı sınav (üniversitede)', 'klauzuur', ['Morgen schreibe ich eine {Klausur}.', 'Yarın yazılı sınavım var.']),
    N('das', 'Referat', 'Referate', 'sunum ödevi', 'referaat', ['Ich halte morgen ein {Referat}.', 'Yarın bir sunum yapıyorum.']),
  ],
});

const universite2 = vocab({
  id: 'b2-k-universite2',
  title: 'Üniversite (2)',
  about: 'yemekhane, amfi, profesör, öğretim görevlisi, okul arkadaşı, kontenjan, fakülte, diploma, mezuniyet, bitirme tezi',
  words: [
    N('die', 'Mensa', 'Mensen', 'üniversite yemekhanesi', 'menza', ['Mittags esse ich in der {Mensa}.', 'Öğlenleri yemekhanede yerim.']),
    N('der', 'Hörsaal', 'Hörsäle', 'amfi (derslik)', 'höörzaal', ['Der {Hörsaal} ist voll.', 'Amfi dolu.']),
    N('der', 'Professor', 'Professoren', 'profesör', 'profesor', ['Der {Professor} erklärt sehr gut.', 'Profesör çok iyi anlatıyor.'], { cat: 'meslek' }),
    N('der', 'Dozent', 'Dozenten', 'öğretim görevlisi', 'dotsent', ['Die {Dozenten} sind sehr nett.', 'Öğretim görevlileri çok iyi.'], { cat: 'meslek' }),
    N('der', 'Kommilitone', 'Kommilitonen', 'okul arkadaşı (üniversitede)', 'komilitoone', ['Ich lerne mit meinen {Kommilitonen}.', 'Okul arkadaşlarımla ders çalışıyorum.'], { cat: 'kisi' }),
    N('der', 'Studienplatz', 'Studienplätze', 'üniversitede yer (kontenjan)', 'ştuudiyınplats', ['Er sucht einen {Studienplatz}.', 'Üniversitede yer arıyor.']),
    N('die', 'Fakultät', 'Fakultäten', 'fakülte', 'fakulteet', ['Die {Fakultät} ist in der Innenstadt.', 'Fakülte şehir merkezinde.']),
    N('das', 'Diplom', 'Diplome', 'diploma', 'diploom', ['Sie bekommt heute ihr {Diplom}.', 'Bugün diplomasını alıyor.'], { em: '📜' }),
    N('der', 'Abschluss', 'Abschlüsse', 'mezuniyet; bitirme', 'apşlus', ['Nach dem {Abschluss} suche ich Arbeit.', 'Mezun olduktan sonra iş arayacağım.'], { em: '🎓' }),
    N('die', 'Abschlussarbeit', 'Abschlussarbeiten', 'bitirme tezi', 'apşlusarbayt', ['Ich schreibe meine {Abschlussarbeit}.', 'Bitirme tezimi yazıyorum.']),
  ],
});

/** Wortschatz-Lektionen je Kapitel-ID. */
export const B2_KELIME: Record<string, Lesson[]> = {
  'b2-1': [baglac1, baglac2, zaman1, zaman2, fiil4],
  'b2-2': [resmi1, resmi2, resmi3, edat, kalip1, kalip2, fiil5, finans1, finans2, konut3],
  'b2-3': [tahmin1, tahmin2, kavram2, kavram3, fiil6, duygu3, duygu4],
  'b2-4': [calisma1, calisma2, isyasam3, basvuru1, basvuru2, basvuru3, degisim, proje1, proje2, ekonomi1, ekonomi2, ekonomi3],
  'b2-5': [saglik1, saglik2, saglik3, ruh, birlikte1, birlikte2, ask, iletisim3, kisilik1, kisilik2, cocuk1, cocuk2],
  'b2-6': [bilim, arastirma, dijital1, dijital2, ayarlar, cevre1, cevre2, cevre3, hava3, ekosistem, ariza, tamir, ulasim],
  'b2-7': [diplomasi, hukuk, hukuk2, suc, olay, aktarma, basin1, siyaset1, siyaset2, basin2, medya3, toplumsal, toplum3, nufus],
  'b2-8': [arguman1, arguman2, arguman3, ozet, fiil1, fiil2, fiil3, fiil7, kavram1, kavram4, sifat1, sifat2, sifat3, sifat6],
  'b2-9': [sanat, sahne, egitim, universite1, universite2, tuketici1, tuketici2, sifat4, sifat5, online1, online2, seyahat, deyim2, deyim3],
};
