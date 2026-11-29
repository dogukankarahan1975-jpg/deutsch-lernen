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

/** Wortschatz-Lektionen je Kapitel-ID. */
export const B2_KELIME: Record<string, Lesson[]> = {
  'b2-1': [baglac1, baglac2, zaman1, zaman2],
  'b2-2': [resmi1, resmi2, edat, kalip1, kalip2],
  'b2-3': [tahmin1, tahmin2],
};
