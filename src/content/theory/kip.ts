// Konu anlatımı – Kipler ve resmî dil (Konjunktiv, Passiv, Stil)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, steps, table, tip, warn, wrong } from './build';

export const KIP: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'konjunktiv2',
    cat: 'kip',
    level: 'B1',
    title: 'Dilek, rica ve hayal: Konjunktiv II',
    de: 'Der Konjunktiv II',
    short: 'würde + mastar, hätte, wäre, könnte: kibar rica, dilek, tavsiye ve gerçek olmayan durumlar (Vaktim olsaydı …).',
    key: [
      'Konjunktiv II **gerçek olmayan** şeyleri anlatır: dilek, hayal, kibar rica. Türkçedeki **-se, -sa** ve **-erdi, -ırdı** gibi.',
      'Çoğu fiil için: **würde + mastar**: `[s:Ich] [v:würde] [t:gern] [v:kommen].` (Gelmek isterdim.)',
      '`sein, haben` ve modal fiillerin kendi biçimi var: `wäre, hätte, könnte, müsste, sollte`.',
      'Koşul: `[k:Wenn] [s:ich] [a:Zeit] [v:hätte], [v:würde] [s:ich] [v:kommen].` (Vaktim olsaydı gelirdim.)',
    ],
    sections: [
      sec(
        'Konjunktiv II ne işe yarar?',
        list(
          '**Kibar rica**: `Könnten Sie mir helfen?` (Bana yardım edebilir miydiniz?)',
          '**Dilek**: `Ich hätte gern einen Kaffee.` – `Ich wäre gern reich.` (Zengin olmak isterdim.)',
          '**Tavsiye**: `Du solltest mehr schlafen.` (Daha çok uyumalısın.)',
          '**Gerçek olmayan koşul**: `Wenn ich Zeit hätte, würde ich kommen.`',
          '**Keşke**: `Wenn ich nur mehr Zeit hätte!` (Keşke daha çok vaktim olsa!)',
        ),
        ex(['[s:Ich] [v:würde] [t:gern] [t:nach Hause] [v:gehen].', 'Eve gitmek isterdim.'], ['[s:Ich] [v:hätte] [t:gern] [a:einen Tee].', 'Bir çay rica ediyorum.']),
      ),
      sec(
        'Biçimler',
        table(
          ['kişi', 'würde', 'hätte', 'wäre', 'könnte'],
          [
            ['ich', 'würde', 'hätte', 'wäre', 'könnte'],
            ['du', 'würdest', 'hättest', 'wärst', 'könntest'],
            ['er / sie / es', 'würde', 'hätte', 'wäre', 'könnte'],
            ['wir', 'würden', 'hätten', 'wären', 'könnten'],
            ['ihr', 'würdet', 'hättet', 'wärt', 'könntet'],
            ['sie / Sie', 'würden', 'hätten', 'wären', 'könnten'],
          ],
          { deCols: [0, 1, 2, 3, 4] },
        ),
        rule('Konjunktiv II biçimleri **Präteritum**den gelir ve **noktalanır**: `hatte → hätte`, `war → wäre`, `konnte → könnte`, `musste → müsste`. `sollte` ve `wollte` aynı kalır.'),
      ),
      sec(
        'würde + mastar',
        p('Çoğu fiilin kendi Konjunktiv II biçimi eski ve seyrektir. Konuşmada onun yerine **würde + mastar** kullanılır: `würde` 2. yerde, mastar en sonda.'),
        table(
          ['1. yer', '2. yer: würde', 'orta', 'en son: mastar'],
          [
            ['[s:Ich]', '[v:würde]', '[t:gern] [t:nach Hause]', '[v:gehen].'],
            ['[s:Wir]', '[v:würden]', '[a:ein Haus]', '[v:kaufen].'],
            ['[s:Er]', '[v:würde]', '[d:dir]', '[v:helfen].'],
          ],
          { layout: 'slots', hl: [1, 3], deCols: [0, 1, 2, 3] },
        ),
        warn('`sein` ve `haben` ile `würde` pek kullanılmaz. "Ich würde Zeit haben" yerine `Ich hätte Zeit.` – "Ich würde reich sein" yerine `Ich wäre reich.`'),
      ),
      sec(
        'Gerçek olmayan koşul: wenn … würde',
        p('Bir şey **gerçek değilse** ya da **olası değilse**, koşul cümlesinde de ana cümlede de Konjunktiv II kullanılır.'),
        cmp(
          { title: 'Gerçek koşul (olabilir): Präsens', ex: [['[k:Wenn] [s:ich] [a:Zeit] [v:habe], [v:komme] [s:ich].', 'Vaktim olursa gelirim.']] },
          { title: 'Gerçek olmayan (hayal): Konjunktiv II', ex: [['[k:Wenn] [s:ich] [a:Zeit] [v:hätte], [v:würde] [s:ich] [v:kommen].', 'Vaktim olsaydı gelirdim. (Ama yok.)']] },
        ),
        ex(
          ['[k:Wenn] [s:ich] [t:reich] [v:wäre], [v:würde] [s:ich] [a:ein Haus] [v:kaufen].', 'Zengin olsaydım bir ev alırdım.'],
          ['[k:Wenn] [s:ich] du [v:wäre], [v:würde] [s:ich] [t:zum Arzt] [v:gehen].', 'Senin yerinde olsam doktora giderdim.', 'Tavsiye kalıbı.'],
        ),
      ),
      sec(
        'Tavsiye ve kibarlık',
        ex(
          ['[s:Du] [v:solltest] [t:mehr] [v:schlafen].', 'Daha çok uyumalısın.'],
          ['[v:Könntest] [s:du] [d:mir] [v:helfen]?', 'Bana yardım edebilir miydin?'],
        ),
        tip('Kibar rica kalıpları için **Kibar rica ve sorular** konusuna bak.'),
      ),
      sec(
        'Keşke: wenn … nur',
        ex(
          ['[k:Wenn] [s:ich] [t:nur] [t:mehr] [a:Zeit] [v:hätte]!', 'Keşke daha çok vaktim olsa!'],
          ['[v:Wäre] [s:ich] [t:doch] [t:jünger]!', 'Keşke daha genç olsam!'],
        ),
        tip('Geçmiş için "keşke yapsaydım": **Keşke yapsaydım: Konjunktiv II geçmiş** konusuna bak.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Wenn ich Zeit habe, würde ich kommen.', '[k:Wenn] [s:ich] [a:Zeit] [v:hätte], [v:würde] [s:ich] [v:kommen].', 'Hayal kuruyorsan iki tarafta da Konjunktiv II: `hätte`.'],
          ['Wenn ich würde reich sein, kaufe ich ein Haus.', '[k:Wenn] [s:ich] [t:reich] [v:wäre], [v:würde] [s:ich] [a:ein Haus] [v:kaufen].', '`sein` için `wäre`; iki tarafta da Konjunktiv II.'],
          ['Ich hatte gern einen Kaffee.', '[s:Ich] [v:hätte] [t:gern] [a:einen Kaffee].', 'Dilek: noktalı `hätte`. `hatte` geçmiş zamandır.'],
          ['Du sollst mehr schlafen.', '[s:Du] [v:solltest] [t:mehr] [v:schlafen].', 'Tavsiye: `solltest` (-malısın). `sollst` = biri böyle istiyor.'],
        ),
      ),
    ],
    confuse: [
      { id: 'kibar-rica', why: '`Könnten Sie …?`: kibar rica kalıpları.' },
      { id: 'konjunktiv2-gecmis', why: '`hätte gemacht`: geçmiş için keşke.' },
      { id: 'futur', why: '`werde` (gelecek) ile `würde` (dilek) farkı.' },
      { id: 'prateritum', why: '`hatte` (geçmiş) ile `hätte` (dilek) farkı.' },
      { id: 'wenn-als-wann', why: '`wenn` = -se, -dığında.' },
    ],
    lessons: ['b1-wuerde', 'b1-haette-waere', 'b1-koennte-sollte'],
    known: ['müsste', 'wärst', 'wärt', 'reich', 'jünger'],
    keywords: ['Konjunktiv II', 'würde', 'hätte', 'wäre', 'könnte', 'dilek', 'hayal', '-se', 'tavsiye', 'solltest'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'konjunktiv2-gecmis',
    cat: 'kip',
    level: 'B2',
    title: 'Keşke yapsaydım: Konjunktiv II geçmiş',
    de: 'Konjunktiv II der Vergangenheit',
    short: 'hätte / wäre + Partizip II: Wenn ich das gewusst hätte, wäre ich gekommen. (Bunu bilseydim gelirdim.)',
    key: [
      'Geçmişte **olmamış** bir şeyi hayal ederken: **hätte / wäre + Partizip II**.',
      '`[k:Wenn] [s:ich] [a:das] [v:gewusst] [v:hätte], [v:wäre] [s:ich] [v:gekommen].` (Bunu bilseydim gelirdim.)',
      'haben mi, sein mi? **Perfekt\'teki gibi**: `habe gemacht → hätte gemacht`, `bin gekommen → wäre gekommen`.',
      'Pişmanlık ve sitem: `[s:Ich] [v:hätte] [t:mehr] [v:lernen] [v:sollen].` (Daha çok çalışmalıydım.)',
    ],
    sections: [
      sec(
        'Ne işe yarar?',
        p('Geçmişte bir şey **olmadı** ve biz "olsaydı ne olurdu" diye düşünüyoruz: pişmanlık, keşke, sitem. Türkçede **-seydi, -ırdı** deriz: "Bil**seydim** gel**irdim**."'),
        ex(
          ['[k:Wenn] [s:ich] [a:das] [v:gewusst] [v:hätte], [v:wäre] [s:ich] [v:gekommen].', 'Bunu bilseydim gelirdim.', 'Ama bilmiyordum, gelmedim.'],
          ['[s:Ich] [v:hätte] [d:dir] [v:geholfen].', 'Sana yardım ederdim.', 'Ama yardım edemedim.'],
        ),
      ),
      sec(
        'Nasıl kurulur?',
        table(
          ['Perfekt (oldu)', 'Konjunktiv II geçmiş (olmadı)'],
          [
            ['ich habe gelernt', 'ich h{ä}tte gelernt'],
            ['ich bin gekommen', 'ich w{ä}re gekommen'],
            ['ich habe gewusst', 'ich h{ä}tte gewusst'],
            ['wir sind geblieben', 'wir w{ä}ren geblieben'],
          ],
          { deCols: [0, 1] },
        ),
        rule('`habe → hätte`, `bin → wäre`. Partizip II aynı kalır ve **en sondadır**.'),
      ),
      sec(
        'Wenn … hätte, … wäre',
        ex(
          ['[k:Wenn] [s:du] [t:früher] [v:gekommen] [v:wärst], [v:hättest] [s:du] [a:ihn] [v:gesehen].', 'Daha erken gelseydin onu görürdün.'],
          ['[k:Wenn] [s:wir] [a:den Bus] [n:nicht] [v:verpasst] [v:hätten], [v:wären] [s:wir] [t:pünktlich] [v:gewesen].', 'Otobüsü kaçırmasaydık zamanında orada olurduk.'],
        ),
      ),
      sec(
        'Keşke',
        ex(
          ['[v:Hätte] [s:ich] [t:doch] [t:mehr] [v:gelernt]!', 'Keşke daha çok çalışsaydım!'],
          ['[k:Wenn] [s:ich] [t:nur] [t:früher] [t:nach Deutschland] [v:gekommen] [v:wäre]!', 'Keşke Almanya\'ya daha erken gelseydim!'],
        ),
      ),
      sec(
        'Modal fiille: hätte … machen sollen',
        p('Modal fiille iki mastar en sona gider: `hätte` + asıl fiil (mastar) + modal fiil (mastar).'),
        ex(
          ['[s:Ich] [v:hätte] [t:mehr] [v:lernen] [v:sollen].', 'Daha çok çalışmalıydım.'],
          ['[s:Du] [v:hättest] [a:mich] [v:anrufen] [v:können].', 'Beni arayabilirdin.', 'Sitem.'],
          ['[s:Wir] [v:hätten] [t:früher] [v:losfahren] [v:müssen].', 'Daha erken yola çıkmamız gerekirdi.'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Wenn ich das wusste, würde ich kommen.', '[k:Wenn] [s:ich] [a:das] [v:gewusst] [v:hätte], [v:wäre] [s:ich] [v:gekommen].', 'Geçmişte olmayan şey: `hätte / wäre` + Partizip II.'],
          ['Ich hätte gekommen.', '[s:Ich] [v:wäre] [v:gekommen].', '`kommen` Perfekt\'te `sein` alır: `wäre gekommen`.'],
          ['Ich hätte mehr lernen gesollt.', '[s:Ich] [v:hätte] [t:mehr] [v:lernen] [v:sollen].', 'Modal fiil mastar kalır: `sollen`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'konjunktiv2', why: 'Şimdi için: `hätte, wäre, würde`.' },
      { id: 'perfekt', why: '`habe / bin` + Partizip II.' },
      { id: 'plusquamperfekt', why: '`hatte gemacht` (yapmıştım) – `hätte gemacht` (yapardım).' },
    ],
    lessons: ['b2-konj2-vergangenheit'],
    known: ['losfahren', 'pünktlich'],
    keywords: ['Konjunktiv II Vergangenheit', 'keşke', 'hätte gemacht', 'wäre gekommen', '-seydi', 'pişmanlık'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'konjunktiv1',
    cat: 'kip',
    level: 'B2',
    title: 'Aktarılan söz: Konjunktiv I',
    de: 'Der Konjunktiv I (indirekte Rede)',
    short: 'Haberlerde başkasının sözünü aktarmak: Er sagt, er sei krank. Türkçedeki "-mış" gibi bir mesafe gösterir.',
    key: [
      'Konjunktiv I **başkasının sözünü** aktarır, çoğu zaman haberlerde ve resmî metinlerde: `[s:Er] [v:sagt], [s:er] [v:sei] [t:krank].`',
      'Yazan kişi bilgiyi **kendisi onaylamaz**: Türkçedeki "hasta**ymış**" gibi.',
      'En sık biçimler: `er sei`, `er habe`, `er komme`, `er könne`, `er werde`.',
      'Konjunktiv I, Präsens ile aynıysa **Konjunktiv II** kullanılır: `sie hätten` (sie haben değil).',
    ],
    sections: [
      sec(
        'Ne işe yarar?',
        p('Gazetede bir politikacının sözünü okursun: "Bakan, fiyatların artacağını söyledi." Gazeteci bu bilgiyi kendisi doğrulamaz, sadece **aktarır**. Almancada bunun için **Konjunktiv I** kullanılır. Türkçedeki **-mış** ekine benzer.'),
        ex(
          ['[s:Der Minister] [v:sagt], [s:die Preise] [v:würden] [v:steigen].', 'Bakan, fiyatların artacağını söylüyor.'],
          ['[s:Der Nachbar] [v:sagt], [s:er] [v:habe] [a:nichts] [v:gesehen].', 'Komşu hiçbir şey görmediğini söylüyor.'],
        ),
      ),
      sec(
        'Biçimler',
        table(
          ['mastar', 'er / sie / es', 'Türkçe'],
          [
            ['sein', 'sei', '… imiş'],
            ['haben', 'habe', '… varmış'],
            ['kommen', 'komme', 'geliyormuş'],
            ['können', 'könne', '-ebilirmiş'],
            ['müssen', 'müsse', '-meliymiş'],
            ['werden', 'werde', '-ecekmiş'],
          ],
          { deCols: [0, 1] },
        ),
        rule('Konjunktiv I: kök + **-e**: `er komme`, `er habe`, `er könne`. `sein` düzensizdir: `er sei`, `sie seien`.'),
      ),
      sec(
        'Aynıysa Konjunktiv II',
        p('Bazı kişilerde Konjunktiv I, Präsens ile **aynıdır** (`sie haben` – `sie haben`). Fark görünmesin diye o zaman **Konjunktiv II** ya da **würde** kullanılır.'),
        ex(
          ['[s:Die Nachbarn] [v:sagen], [s:sie] [v:hätten] [n:keine] [a:Zeit].', 'Komşular vakitleri olmadığını söylüyor.', '`haben` yerine `hätten`.'],
          ['[s:Sie] [v:sagen], [s:sie] [v:würden] [t:morgen] [v:kommen].', 'Yarın geleceklerini söylüyorlar.'],
        ),
      ),
      sec(
        'Geçmişi aktarmak',
        p('Aktarılan olay geçmişteyse: `sei / habe` + Partizip II.'),
        ex(
          ['[s:Er] [v:sagt], [s:er] [v:sei] [t:gestern] [t:in Berlin] [v:gewesen].', 'Dün Berlin\'de olduğunu söylüyor.'],
          ['[s:Sie] [v:sagte], [s:sie] [v:habe] [a:den Brief] [n:nicht] [v:bekommen].', 'Mektubu almadığını söyledi.'],
        ),
      ),
      sec(
        'Konuşmada?',
        p('Günlük konuşmada Konjunktiv I çok **seyrektir**. Konuşurken `dass` ile Präsens ya da Konjunktiv II kullanılır: `Er hat gesagt, dass er krank ist.` Konjunktiv I\'i özellikle **haberlerde** ve **resmî yazılarda** tanıyabilmen yeter.'),
        tip('Haber dinlerken `sei, habe, werde` duyarsan şunu bil: "Bu bilgi başkasından, aktarılıyor."'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Er sagt, er seie krank.', '[s:Er] [v:sagt], [s:er] [v:sei] [t:krank].', '`sein` düzensizdir: `er sei`.'],
          ['Sie sagen, sie seien keine Zeit.', '[s:Sie] [v:sagen], [s:sie] [v:hätten] [n:keine] [a:Zeit].', '"Vakti olmak" `haben` ile: Konjunktiv\'te `hätten`.'],
          ['Er sagt, dass er sei krank.', '[s:Er] [v:sagt], [k:dass] [s:er] [t:krank] [v:sei].', '`dass`tan sonra fiil en sonda.'],
        ),
      ),
    ],
    confuse: [
      { id: 'konjunktiv2', why: 'Konjunktiv II: dilek ve hayal.' },
      { id: 'dass-ob', why: '`dass` ile aktarmak: konuşma dilinde.' },
      { id: 'nominal', why: 'Haber ve resmî yazı dili.' },
    ],
    lessons: ['b2-konjunktiv', 'b2-nachrichtensprache'],
    known: ['müsse', 'seien', 'Nachbarn'],
    keywords: ['Konjunktiv I', 'indirekte Rede', 'aktarılan söz', 'sei', 'habe', 'haber dili', '-mış'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'passiv',
    cat: 'kip',
    level: 'B1',
    title: 'Edilgen çatı: Das Auto wird repariert',
    de: 'Das Passiv',
    short: 'İşi kimin yaptığı değil, işin kendisi önemliyse: werden + Partizip II. Türkçedeki -ıl, -ın eki gibi.',
    key: [
      'Passiv = **werden** + Partizip II: `[s:Das Auto] [v:wird] [v:repariert].` (Araba tamir ediliyor.)',
      'Türkçedeki **-ıl / -ın** eki gibi: tamir ed**il**iyor, yap**ıl**dı.',
      'Geçmiş: `wurde` + Partizip II: `[s:Das Haus] [v:wurde] [t:1990] [v:gebaut].`',
      'İşi yapan söylenecekse: **von** + Dativ: `[d:von der Polizei]`.',
      'Modal fiille: `muss … gemacht werden`.',
    ],
    sections: [
      sec(
        'Passiv ne zaman?',
        cmp(
          { title: 'Aktiv: kim yapıyor önemli', ex: [['[s:Der Mechaniker] [v:repariert] [a:das Auto].', 'Tamirci arabayı tamir ediyor.']] },
          { title: 'Passiv: iş önemli', ex: [['[s:Das Auto] [v:wird] [v:repariert].', 'Araba tamir ediliyor.']] },
        ),
        p('Resmî yazılarda, haberlerde, tariflerde ve kurallarda Passiv çok kullanılır: kimin yaptığı önemli değildir ya da bilinmez.'),
      ),
      sec(
        'Zamanlarda Passiv',
        table(
          ['zaman', 'yapı', 'örnek'],
          [
            ['Präsens', 'wird + Partizip II', '[s:Das Auto] [v:wird] [v:repariert].'],
            ['Präteritum', 'wurde + Partizip II', '[s:Das Auto] [v:wurde] [v:repariert].'],
            ['Perfekt', 'ist + Partizip II + worden', '[s:Das Auto] [v:ist] [v:repariert] [v:worden].'],
            ['modal fiille', 'muss + Partizip II + werden', '[s:Das Auto] [v:muss] [v:repariert] [v:werden].'],
          ],
          { deCols: [2] },
        ),
        rule('Passiv Perfekt\'te `geworden` değil **worden** kullanılır: `ist repariert worden`.'),
      ),
      sec(
        'Nasıl kurulur?',
        table(
          ['1. yer', '2. yer: werden', 'orta', 'en son: Partizip II'],
          [
            ['[s:Das Haus]', '[v:wurde]', '[t:1990]', '[v:gebaut].'],
            ['[t:Hier]', '[v:wird]', '[n:nicht]', '[v:geraucht].'],
            ['[s:Der Patient]', '[v:wird]', '[t:morgen]', '[v:operiert].'],
          ],
          { layout: 'slots', hl: [1, 3], deCols: [0, 1, 2, 3] },
        ),
        ex(
          ['[t:Um sechs Uhr] [v:wird] [s:das Frühstück] [v:gebracht].', 'Kahvaltı saat altıda getiriliyor.'],
          ['[s:Die Kinder] [v:werden] [d:von der Lehrerin] [v:abgeholt].', 'Çocuklar öğretmen tarafından alınıyor.'],
        ),
      ),
      sec(
        'İşi yapan: von + Dativ',
        p('İşi yapanı söylemek istersen **von** + Dativ kullanırsın. Çoğu zaman söylenmez.'),
        ex(['[s:Der Dieb] [v:wurde] [d:von der Polizei] [v:gefasst].', 'Hırsız polis tarafından yakalandı.']),
      ),
      sec(
        'Modal fiille',
        ex(
          ['[s:Die Wohnung] [v:muss] [v:geputzt] [v:werden].', 'Evin temizlenmesi gerekiyor.'],
          ['[s:Das Formular] [v:kann] [t:online] [v:ausgefüllt] [v:werden].', 'Form internetten doldurulabilir.'],
        ),
      ),
      sec(
        'İşlem mi, durum mu? wird geöffnet – ist geöffnet',
        cmp(
          { title: '`werden` + Partizip: bir şey yapılıyor', ex: [['[s:Die Tür] [v:wird] [v:geöffnet].', 'Kapı açılıyor.']] },
          { title: '`sein` + Partizip: yapılmış, öyle duruyor', ex: [['[s:Das Geschäft] [v:ist] [v:geschlossen].', 'Dükkân kapalı.']] },
        ),
      ),
      sec(
        'Passiv yerine: man',
        p('Konuşmada Passiv yerine çoğu zaman **man** kullanılır: `Man spricht hier Deutsch.` (Burada Almanca konuşulur.)'),
        ex(['[t:In Deutschland] [v:isst] [s:man] [t:viel] [a:Brot].', 'Almanya\'da çok ekmek yenir.']),
        tip('B2\'de başka edilgen biçimler de var: `Das Problem lässt sich lösen.` (Sorun çözülebilir.) – `Das Formular ist bis Freitag auszufüllen.` (Form cumaya kadar doldurulmalı.)'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Das Auto wird reparieren.', '[s:Das Auto] [v:wird] [v:repariert].', 'Passiv\'de mastar değil, Partizip II.'],
          ['Das Haus ist 1990 gebaut geworden.', '[s:Das Haus] [v:ist] [t:1990] [v:gebaut] [v:worden].', 'Passiv Perfekt\'te `worden`.'],
          ['Der Dieb wurde von die Polizei gefasst.', '[s:Der Dieb] [v:wurde] [d:von der Polizei] [v:gefasst].', '`von` + Dativ: `der Polizei`.'],
          ['Die Wohnung muss putzen werden.', '[s:Die Wohnung] [v:muss] [v:geputzt] [v:werden].', 'Modal fiille: Partizip II + `werden`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'futur', why: '`werden`\'in üç görevi: gelecek, edilgen, olmak.' },
      { id: 'partizip2', why: 'Partizip II nasıl yapılır?' },
      { id: 'lassen', why: '`lassen` + mastar: yaptırmak.' },
      { id: 'nominal', why: 'Resmî dilde Passiv ve isimler.' },
    ],
    lessons: ['b1-passiv', 'b1-passiv-praet', 'b1-passiv-modal', 'b2-passiv-ersatz'],
    known: ['worden', 'Mechaniker', 'Dieb', 'gefasst', 'online', 'geöffnet'],
    keywords: ['Passiv', 'edilgen', 'wird gemacht', 'wurde', 'worden', 'von', 'man', '-ıl'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'tahmin',
    cat: 'kip',
    level: 'B2',
    title: 'Tahmin: muss, dürfte, wird wohl, könnte',
    de: 'Vermutungen ausdrücken',
    short: 'Ne kadar eminsin? muss (kesin) – dürfte (büyük ihtimalle) – wird wohl (herhalde) – könnte (belki) – kann nicht (olamaz).',
    key: [
      'Modal fiiller **tahmin** de bildirir: `[s:Er] [v:muss] [t:krank] [v:sein].` (Kesin hastadır.)',
      'Emin olma derecesi: `muss` > `dürfte` > `wird wohl` > `könnte`.',
      '`kann nicht` = **olamaz**: `Das kann nicht sein!` (Bu olamaz!)',
      'Kelimelerle de olur: `sicher`, `wahrscheinlich`, `vielleicht`.',
    ],
    sections: [
      sec(
        'Tahmin nedir?',
        p('Bir şeyi kesin bilmiyorsun ama **tahmin ediyorsun**. Türkçede "-dır, -malı, herhalde, belki" deriz: "Hasta**dır**", "Hasta olma**lı**". Almancada modal fiiller ve `werden` bu işi görür.'),
        ex(['[s:Er] [v:muss] [t:krank] [v:sein].', 'Kesin hastadır.'], ['[s:Er] [v:könnte] [t:krank] [v:sein].', 'Hasta olabilir.']),
      ),
      sec(
        'Emin olma merdiveni',
        table(
          ['ne kadar emin?', 'Almanca', 'Türkçe'],
          [
            ['%100 (bilgi)', '[s:Er] [v:ist] [t:krank].', 'Hasta.'],
            ['%95', '[s:Er] [v:muss] [t:krank] [v:sein].', 'Kesin hastadır. / Hasta olmalı.'],
            ['%80', '[s:Er] [v:dürfte] [t:krank] [v:sein].', 'Büyük ihtimalle hasta.'],
            ['%70', '[s:Er] [v:wird] [t:wohl] [t:krank] [v:sein].', 'Herhalde hastadır.'],
            ['%50', '[s:Er] [v:könnte] [t:krank] [v:sein].', 'Hasta olabilir.'],
            ['%0', '[s:Er] [v:kann] [n:nicht] [t:krank] [v:sein].', 'Hasta olamaz.'],
          ],
          { deCols: [1] },
        ),
      ),
      sec(
        'Kelimelerle tahmin',
        list('`sicher, bestimmt` – kesin', '`wahrscheinlich` – muhtemelen', '`vermutlich` – tahminen', '`vielleicht` – belki'),
        ex(['[s:Er] [v:kommt] [t:wahrscheinlich] [t:morgen].', 'Muhtemelen yarın gelir.'], ['[t:Vielleicht] [v:ist] [s:sie] [t:krank].', 'Belki hastadır.']),
      ),
      sec(
        'Geçmiş hakkında tahmin',
        p('Modal fiil + Partizip II + `haben / sein` (mastar):'),
        ex(
          ['[s:Er] [v:muss] [a:den Bus] [v:verpasst] [v:haben].', 'Otobüsü kaçırmış olmalı.'],
          ['[s:Sie] [v:dürfte] [t:schon] [v:angekommen] [v:sein].', 'Büyük ihtimalle çoktan varmıştır.'],
          ['[s:Er] [v:wird] [a:den Termin] [v:vergessen] [v:haben].', 'Herhalde randevuyu unutmuştur.'],
        ),
      ),
      sec(
        'Aynı fiil, iki anlam',
        cmp(
          { title: '`muss` = zorunda (kural)', ex: [['[s:Er] [v:muss] [t:heute] [v:arbeiten].', 'Bugün çalışmak zorunda.']] },
          { title: '`muss` = kesin tahmin', ex: [['[s:Er] [v:muss] [t:sehr] [t:müde] [v:sein].', 'Çok yorgun olmalı.']] },
        ),
        rule('Anlamı **bağlamdan** anlarsın. Tahminde arkasından çoğu zaman `sein` ya da geçmiş biçim (`verpasst haben`) gelir.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Er muss krank.', '[s:Er] [v:muss] [t:krank] [v:sein].', 'Tahminde de mastar gerekir: `sein`.'],
          ['Er dürft krank sein.', '[s:Er] [v:dürfte] [t:krank] [v:sein].', 'Tahmin için `dürfte`.'],
          ['Er wird wohl den Bus verpasst.', '[s:Er] [v:wird] [t:wohl] [a:den Bus] [v:verpasst] [v:haben].', 'Geçmiş hakkında tahmin: Partizip II + `haben`.'],
          ['Das kann nicht sein wahr.', '[s:Das] [v:kann] [n:nicht] [t:wahr] [v:sein].', 'Mastar en sonda.'],
        ),
      ),
    ],
    confuse: [
      { id: 'modal', why: 'Modal fiillerin asıl anlamları.' },
      { id: 'futur', why: '`wird wohl`: Futur ile tahmin.' },
      { id: 'konjunktiv2', why: '`könnte, dürfte`: Konjunktiv II biçimleri.' },
    ],
    lessons: ['b2-vermutung'],
    known: ['vermutlich', 'wahr'],
    keywords: ['Vermutung', 'tahmin', 'muss', 'dürfte', 'wird wohl', 'könnte', 'vielleicht', 'wahrscheinlich'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'nominal',
    cat: 'kip',
    level: 'B2',
    title: 'Resmî dil: isimler ve kalıplar',
    de: 'Nominalstil und feste Verbindungen',
    short: 'Resmî mektuplarda fiiller isme dönüşür: beantragen → einen Antrag stellen. Kalıpları tanımak okumayı kolaylaştırır.',
    key: [
      'Resmî dilde fiil yerine çoğu zaman **isim** kullanılır: `Nach Ihrer Ankunft …` (Varışınızdan sonra …).',
      'Fiilden isim: **-ung** (`anmelden → die Anmeldung`), kök (`anrufen → der Anruf`), mastar (`essen → das Essen`).',
      '**Sabit kalıplar** (isim + fiil): `einen Antrag stellen` (başvuruda bulunmak), `eine Entscheidung treffen` (karar vermek).',
      'Konuşurken fiil, resmî yazarken isim: ikisini de anlayabilmek önemli.',
    ],
    sections: [
      sec(
        'Ne işe yarar?',
        cmp(
          { title: 'Günlük dil: fiil', ex: [['[k:Nachdem] [s:Sie] [v:angekommen] [v:sind], [v:melden] [s:Sie] [a:sich] [t:an der Rezeption].', 'Vardıktan sonra resepsiyona başvurun.']] },
          { title: 'Resmî dil: isim', ex: [['[t:Nach Ihrer Ankunft] [v:melden] [s:Sie] [a:sich] [t:an der Rezeption].', 'Varışınızdan sonra resepsiyona başvurun.']] },
        ),
        p('Anlam aynıdır. Resmî dil daha **kısa** ama daha **zor** okunur. Belediyeden, bankadan, sigortadan gelen mektuplar böyle yazılır.'),
      ),
      sec(
        'Fiilden isim yapmak',
        table(
          ['fiil', 'isim', 'Türkçe'],
          [
            ['beantragen', 'die Beantrag{ung}', 'başvuru'],
            ['anmelden', 'die Anmeld{ung}', 'kayıt'],
            ['bezahlen', 'die Bezahl{ung}', 'ödeme'],
            ['entscheiden', 'die Entscheid{ung}', 'karar'],
            ['kündigen', 'die Kündig{ung}', 'fesih, istifa'],
            ['ankommen', 'die Ankunft', 'varış'],
            ['abfahren', 'die Abfahrt', 'kalkış'],
            ['anrufen', 'der Anruf', 'telefon görüşmesi'],
          ],
          { deCols: [0, 1] },
        ),
        rule('**-ung** ile biten isimler hep **die**dir: `die Anmeldung`, `die Kündigung`.'),
      ),
      sec(
        'Sabit kalıplar: isim + fiil',
        table(
          ['kalıp', 'anlamı', 'basit fiil'],
          [
            ['einen Antrag stellen', 'başvuruda bulunmak', 'beantragen'],
            ['eine Entscheidung treffen', 'karar vermek', 'entscheiden'],
            ['eine Frage stellen', 'soru sormak', 'fragen'],
            ['Bescheid geben', 'haber vermek', 'informieren'],
            ['einen Termin vereinbaren', 'randevu almak', '–'],
            ['zur Verfügung stellen', 'sağlamak, sunmak', 'geben'],
            ['in Kraft treten', 'yürürlüğe girmek', 'gelten'],
            ['Kritik üben', 'eleştirmek', 'kritisieren'],
          ],
          { deCols: [0, 2] },
        ),
        tip('Kalıptaki fiil çoğu zaman **kendi anlamını kaybeder**: `stellen` normalde "koymak"tır, ama `einen Antrag stellen` = başvuruda bulunmak. Kalıbı bütün olarak ezberle.'),
      ),
      sec(
        'Resmî mektuplarda sık cümleler',
        ex(
          ['[s:Wir] [v:bitten] [a:um Ihre Antwort] [t:bis zum 15. Mai].', '15 Mayıs\'a kadar cevap vermenizi rica ediyoruz.'],
          ['[t:Bei Fragen] [v:stehen] [s:wir] [d:Ihnen] [t:gern] [t:zur Verfügung].', 'Sorularınız olursa size memnuniyetle yardımcı oluruz.'],
          ['[s:Ich] [v:möchte] [a:einen Antrag] [t:auf Wohngeld] [v:stellen].', 'Kira yardımı için başvuruda bulunmak istiyorum.'],
        ),
      ),
      sec(
        'Uzun isim gruplarını çözmek',
        steps(
          'Ana ismi bul: `die Beantragung …`',
          'Fiile çevir: `beantragen` (başvurmak).',
          'Genitiv kısmı neyi gösteriyor? `… des Visums` → vizeyi.',
          'Basit bir cümle kur: `Man beantragt das Visum.` (Vize için başvurulur.)',
        ),
        ex(['[s:Die Beantragung] [g:des Visums] [v:dauert] [t:lange].', 'Vize başvurusu uzun sürüyor.', '= Es dauert lange, das Visum zu beantragen.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich mache einen Antrag.', '[s:Ich] [v:stelle] [a:einen Antrag].', 'Kalıp: `einen Antrag stellen`.'],
          ['Ich mache eine Entscheidung.', '[s:Ich] [v:treffe] [a:eine Entscheidung].', 'Kalıp: `eine Entscheidung treffen`.'],
          ['Ich frage eine Frage.', '[s:Ich] [v:stelle] [a:eine Frage].', 'Kalıp: `eine Frage stellen`.'],
          ['Der Anmeldung ist wichtig.', '[s:Die Anmeldung] [v:ist] [t:wichtig].', '-ung ile biten isimler hep `die`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'passiv', why: 'Resmî dilde edilgen çatı.' },
      { id: 'konjunktiv1', why: 'Haber dilinde aktarılan söz.' },
      { id: 'resmi-yazi', why: 'Resmî e-posta ve mektup yazmak.' },
    ],
    lessons: ['b2-nominalstil', 'b2-nomen-verb', 'b1-amtsbrief', 'b1-formell'],
    known: ['Anruf', 'Bezahlung', 'Beantragung', 'Visums', 'Rezeption', 'Ankunft', 'melden', 'Wohngeld'],
    keywords: ['Nominalstil', 'resmî dil', 'Antrag stellen', 'Entscheidung treffen', '-ung', 'Amtsdeutsch', 'mektup'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'partikeller',
    cat: 'kip',
    level: 'B2',
    title: 'Küçük kelimeler: doch, mal, ja, denn',
    de: 'Modalpartikeln',
    short: 'Konuşmaya duygu katan küçük kelimeler: Komm doch mal vorbei! Anlam aynı kalır, ton değişir.',
    key: [
      'Bu kelimeler cümlenin **bilgisini** değiştirmez, **tonunu** değiştirir: daha samimi, daha sabırsız, daha şaşkın.',
      '`mal` ricayı **yumuşatır**: `Komm mal her!` (Bir gelsene.)',
      '`doch` **ısrar** ya da **öneri**: `Komm doch mit!` (Gelsene!)',
      '`ja` **şaşkınlık**: `Das ist ja toll!` – `denn` soruya **merak** katar: `Was machst du denn hier?`',
    ],
    sections: [
      sec(
        'Neden önemli?',
        p('Almanlar konuşurken bu küçük kelimeleri çok kullanır. Ders kitaplarında az görünür, ama sokakta, telefonda, iş yerinde neredeyse her cümlede duyarsın. Anlamlarını bilirsen konuşanın **duygusunu** anlarsın.'),
        ex(['[v:Komm] mal [t:her]!', 'Bir gelsene!'], ['[s:Das] [v:ist] ja [t:toll]!', 'Bu harika ya!']),
      ),
      sec(
        'doch: üç anlam',
        list(
          '**Isrâr, öneri**: `Komm doch mit!` (Gelsene, hadi!)',
          '**Hatırlatma, sitem**: `Das habe ich dir doch gesagt!` (Sana söylemiştim ya!)',
          '**Olumsuz soruya itiraz**: `Kommst du nicht? – Doch!` (Gelmiyor musun? – Geliyorum!)',
        ),
        ex(['[v:Setz] [a:dich] doch!', 'Otursana!'], ['[s:Das] [v:habe] [s:ich] [d:dir] doch [v:gesagt]!', 'Sana söylemiştim ya!']),
      ),
      sec(
        'mal ve ja',
        list(
          '`mal` = "bir" (kere), ricayı yumuşatır: `Kannst du mal helfen?` (Bir yardım eder misin?)',
          '`ja` = şaşkınlık: `Du bist ja schon da!` (Aa, gelmişsin bile!)',
          '`ja` = herkesin bildiği şey: `Das weißt du ja.` (Bunu biliyorsun zaten.)',
        ),
        ex(['[v:Kannst] [s:du] mal [v:helfen]?', 'Bir yardım eder misin?'], ['[s:Du] [v:bist] ja [t:schon] [t:da]!', 'Aa, gelmişsin bile!']),
      ),
      sec(
        'denn, eben, halt, schon',
        list(
          '`denn` (soruda): merak, şaşkınlık: `Was ist denn los?` (Ne oldu ki?)',
          '`eben / halt` = "ne yapalım, öyle": `Das ist eben so.` – `Das ist halt so.`',
          '`schon` = rahatlatma: `Das wird schon klappen.` (Olur, merak etme.)',
        ),
        ex(['[k:Was] [v:machst] [s:du] denn [t:hier]?', 'Burada ne yapıyorsun ki?'], ['[s:Das] [v:ist] halt [t:so].', 'Ne yapalım, öyle.']),
      ),
      sec(
        'Cümledeki yeri',
        p('Bu kelimeler çoğu zaman **fiilden ve zamirlerden sonra**, cümlenin ortasında durur. Cümlenin başına gelmezler ve vurgusuzdurlar.'),
        rule('Bu kelimeleri bilmesen de cümlenin anlamı değişmez. Ama kullanırsan Almancan **doğal** ve **sıcak** duyulur.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Mal komm her!', '[v:Komm] mal [t:her]!', '`mal` cümlenin başına gelmez; fiilden sonra gelir.'],
          ['Doch komm mit!', '[v:Komm] doch [v:mit]!', '`doch` fiilden sonra gelir.'],
          ['Denn was machst du hier?', '[k:Was] [v:machst] [s:du] denn [t:hier]?', 'Soruda `denn` özneden sonra gelir; başta `denn` "çünkü" demektir.'],
        ),
      ),
    ],
    confuse: [
      { id: 'evet-hayir', why: '`doch` ile cevap vermek.' },
      { id: 'emir', why: '`mal` ve `doch` emri yumuşatır.' },
      { id: 'tahmin', why: '`wohl` = herhalde.' },
    ],
    lessons: ['b2-partikeln'],
    known: ['toll', 'her', 'klappen', 'los', 'halt', 'eben', 'setz', 'komm'],
    keywords: ['Modalpartikeln', 'doch', 'mal', 'ja', 'denn', 'halt', 'eben', 'schon', 'küçük kelimeler'],
  },
];
