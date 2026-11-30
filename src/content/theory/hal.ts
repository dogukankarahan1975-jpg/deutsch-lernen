// Konu anlatımı – Hâller (Kasus)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, steps, table, tip, warn, wrong } from './build';

export const HAL: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'hal-genel',
    cat: 'hal',
    level: 'A2',
    title: 'Hâller: genel bakış',
    de: 'Die vier Fälle (Kasus)',
    short: 'İsmin cümledeki görevi artikeli değiştirir: der Mann, den Mann, dem Mann, des Mannes. Türkçedeki -i, -e, -in ekleri gibi.',
    key: [
      'Almancada 4 hâl var. Türkçedeki ekler gibi düşün: **yalın** (ev), **-i** (evi), **-e** (eve), **-in** (evin).',
      'Değişen çoğu zaman **artikeldir**, isim değil: `der Mann → den Mann → dem Mann`.',
      'Hâli bulmak için **soru sor**: Wer? (kim?) → Nominativ. Wen? (kimi?) → Akkusativ. Wem? (kime?) → Dativ. Wessen? (kimin?) → Genitiv.',
      'Fiiller ve edatlar hangi hâli istediğini belirler: `helfen` + Dativ, `für` + Akkusativ, `mit` + Dativ.',
    ],
    sections: [
      sec(
        'Hâl nedir?',
        p('Türkçede ismin sonuna ek koyarak görevini gösteririz: Adam geldi. – Adam**ı** gördüm. – Adam**a** verdim. – Adam**ın** arabası. Almancada bu görevi çoğu zaman **artikel** gösterir.'),
        table(
          ['hâl', 'soru', 'Türkçe', 'eril örnek'],
          [
            ['Nominativ', 'Wer? Was?', 'kim? ne? (yalın)', 'der Mann'],
            ['Akkusativ', 'Wen? Was?', 'kimi? neyi? (-i)', 'den Mann'],
            ['Dativ', 'Wem?', 'kime? (-e)', 'dem Mann'],
            ['Genitiv', 'Wessen?', 'kimin? (-in)', 'des Mann{es}'],
          ],
          { deCols: [1, 3] },
        ),
      ),
      sec(
        'Artikel tablosu',
        table(
          ['hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['Nominativ', 'der', 'die', 'das', 'die'],
            ['Akkusativ', 'd{en}', 'die', 'das', 'die'],
            ['Dativ', 'd{em}', 'd{er}', 'd{em}', 'd{en}'],
            ['Genitiv', 'd{es}', 'd{er}', 'd{es}', 'd{er}'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        table(
          ['hâl', 'eril', 'dişil', 'nötr'],
          [
            ['Nominativ', 'ein', 'eine', 'ein'],
            ['Akkusativ', 'ein{en}', 'eine', 'ein'],
            ['Dativ', 'ein{em}', 'ein{er}', 'ein{em}'],
            ['Genitiv', 'ein{es}', 'ein{er}', 'ein{es}'],
          ],
          { deCols: [1, 2, 3] },
        ),
        rule('Akkusativ\'de sadece **eril** değişir (`der → den`). Dişil, nötr ve çoğul Nominativ ile aynıdır.'),
        tip('Dativ çoğulda isim **-n** alır: `mit den Kinder{n}`. Genitiv\'de eril ve nötr isim **-s / -es** alır: `des Mann{es}`.'),
      ),
      sec(
        'Hâli nasıl bulurum? Soru sor',
        steps(
          'Fiili bul: `gibt`',
          'İşi kim yapıyor? (**Wer?**) → özne, Nominativ: `der Mann`',
          'Neyi? (**Was? Wen?**) → Akkusativ: `den Ball`',
          'Kime? (**Wem?**) → Dativ: `dem Kind`',
        ),
        ex(
          ['[s:Der Mann] [v:gibt] [d:dem Kind] [a:den Ball].', 'Adam çocuğa topu veriyor.', 'Wer? der Mann – Wem? dem Kind – Was? den Ball'],
          ['[s:Die Frau] [v:zeigt] [d:dem Arzt] [a:die Karte].', 'Kadın doktora kartı gösteriyor.'],
          ['[s:Ich] [v:schreibe] [d:meinem Bruder] [a:einen Brief].', 'Erkek kardeşime bir mektup yazıyorum.'],
        ),
      ),
      sec(
        'Hâli kim belirler?',
        list(
          '**Fiil**: `sehen, kaufen, haben` → Akkusativ. `helfen, danken, gefallen` → Dativ.',
          '**Edat**: `für, ohne, durch` → Akkusativ. `mit, bei, von, zu, aus, nach` → Dativ.',
          '**Soru**: `in, auf, an` … ile `wo?` → Dativ, `wohin?` → Akkusativ.',
          '`sein` ve `werden`den sonra Nominativ: `Das ist der Lehrer.`',
        ),
      ),
      sec(
        'Türkçe ek her zaman yol göstermez',
        cmp(
          { title: 'Türkçe: ek isimde', text: 'Kadın**a** kitab**ı** veriyorum.' },
          { title: 'Almanca: artikel değişir', ex: [['[s:Ich] [v:gebe] [d:der Frau] [a:das Buch].', 'Kadına kitabı veriyorum.']] },
        ),
        warn('Türkçedeki **-i** her zaman Akkusativ, **-e** her zaman Dativ değildir! "Sana soruyorum" ama `Ich frage dich` (Akkusativ). "Seni tebrik ediyorum" ama `Ich gratuliere dir` (Dativ). Fiilin Almancada ne istediğini öğren.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich sehe der Mann.', '[s:Ich] [v:sehe] [a:den Mann].', 'Kimi? → Akkusativ: `den`.'],
          ['Ich helfe den Mann.', '[s:Ich] [v:helfe] [d:dem Mann].', '`helfen` Dativ ister: `dem`.'],
          ['Ich fahre mit der Bus.', '[s:Ich] [v:fahre] [d:mit dem Bus].', '`mit` + Dativ: `der Bus → dem Bus`.'],
          ['Ich frage dir.', '[s:Ich] [v:frage] [a:dich].', '"Sana soruyorum" ama `fragen` Akkusativ ister: `dich`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'akkusativ', why: 'Kimi? neyi?: Akkusativ ayrıntılı.' },
      { id: 'dativ', why: 'Kime?: Dativ ayrıntılı.' },
      { id: 'genitiv', why: 'Kimin?: Genitiv ayrıntılı.' },
      { id: 'edat-hal', why: 'Hangi edattan sonra hangi hâl?' },
      { id: 'zamirler', why: '`ich – mich – mir`: zamirler de değişir.' },
    ],
    lessons: ['a1-akkusativ', 'a2-akkusativ', 'a2-dativ', 'b1p-kasus', 'b1p-genitiv'],
    known: ['wessen', 'des', 'Mannes', 'eines', 'wen'],
    keywords: ['Kasus', 'Fälle', 'hâl', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv', 'der den dem des'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'akkusativ',
    cat: 'hal',
    level: 'A1',
    title: 'Akkusativ: kimi? neyi?',
    de: 'Der Akkusativ',
    short: 'Fiilin doğrudan etkilediği şey: Ich kaufe einen Tisch. Sadece eril artikel değişir: der → den, ein → einen.',
    key: [
      'Akkusativ, fiilin **doğrudan nesnesidir** (kimi? neyi?): `[s:Ich] [v:kaufe] [a:einen Tisch].`',
      'Sadece **eril** değişir: `der → den`, `ein → einen`, `kein → keinen`. Dişil, nötr ve çoğul aynı kalır.',
      '`haben`, `es gibt`, `brauchen`, `möchten`, `kaufen`, `sehen` … Akkusativ ister.',
      '`für, ohne, durch, gegen, um` edatlarından sonra hep Akkusativ gelir.',
    ],
    sections: [
      sec(
        'Akkusativ nedir?',
        p('Cümlede iki önemli kişi ya da şey vardır: işi **yapan** (özne, Nominativ) ve işten **etkilenen** (nesne, Akkusativ). Türkçede nesne çoğu zaman **-i** eki alır: masa**yı** alıyorum.'),
        ex(
          ['[s:Der Mann] [v:kauft] [a:den Tisch].', 'Adam masayı satın alıyor.'],
          ['[s:Ich] [v:trinke] [a:einen Kaffee].', 'Bir kahve içiyorum.'],
          ['[s:Wir] [v:haben] [a:einen Hund].', 'Bir köpeğimiz var.'],
        ),
      ),
      sec(
        'Sadece eril değişir',
        table(
          ['hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['Nominativ', 'der / ein', 'die / eine', 'das / ein', 'die'],
            ['Akkusativ', 'd{en} / ein{en}', 'die / eine', 'das / ein', 'die'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        rule('Akkusativ\'de değişen **tek şey eril artikeldir**: `der → den`, `ein → einen`, `kein → keinen`, `mein → meinen`.'),
        ex(
          ['[s:Ich] [v:brauche] [a:einen Stuhl].', 'Bir sandalyeye ihtiyacım var.', 'eril: `einen`'],
          ['[s:Ich] [v:brauche] [a:eine Tasche].', 'Bir çantaya ihtiyacım var.', 'dişil: değişmez'],
          ['[s:Ich] [v:brauche] [a:ein Auto].', 'Bir arabaya ihtiyacım var.', 'nötr: değişmez'],
        ),
      ),
      sec(
        'Akkusativ isteyen fiiller',
        p('Bu fiillerin hepsi Akkusativ ister: `haben` (sahip olmak), `brauchen` (ihtiyacı olmak), `kaufen`, `nehmen`, `suchen`, `finden`, `essen`, `trinken`, `möchten`, `lieben`, `besuchen`, `fragen` – ve `es gibt`.'),
        warn('Türkçe ek seni yanıltmasın: "Bir sandalye**ye** ihtiyacım var" ama `Ich brauche einen Stuhl` (Akkusativ). "Sana soruyorum" ama `Ich frage dich` (Akkusativ).'),
      ),
      sec(
        'Akkusativ edatları: für, ohne, durch, gegen, um',
        ex(
          ['[s:Das Geschenk] [v:ist] [a:für meinen Sohn].', 'Hediye oğlum için.'],
          ['[s:Ich] [v:trinke] [a:Kaffee] [a:ohne Zucker].', 'Kahveyi şekersiz içerim.'],
          ['[s:Wir] [v:gehen] [a:durch den Park].', 'Parkın içinden yürüyoruz.'],
        ),
        tip('Bu beş edatı bir arada ezberle: **für, ohne, durch, gegen, um** – hepsi Akkusativ.'),
      ),
      sec(
        'Özne mi, nesne mi? Artikel söyler',
        p('Almancada nesne cümlenin başına da gelebilir. Kimin işi yaptığını **sıra değil artikel** gösterir.'),
        ex(['[s:Der Mann] [v:sucht] [a:den Hund].', 'Adam köpeği arıyor.'], ['[a:Den Hund] [v:sucht] [s:der Mann].', 'Köpeği adam arıyor.', 'Anlam aynı: `den` → köpek nesnedir.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich habe ein Bruder.', '[s:Ich] [v:habe] [a:einen Bruder].', '`haben` Akkusativ ister: eril → `einen`.'],
          ['Ich kaufe der Tisch.', '[s:Ich] [v:kaufe] [a:den Tisch].', 'Neyi? → `den Tisch`.'],
          ['Es gibt ein Park.', '[s:Es] [v:gibt] [a:einen Park].', '`es gibt` Akkusativ ister.'],
          ['Das ist für mein Mann.', '[s:Das] [v:ist] [a:für meinen Mann].', '`für` + Akkusativ: `meinen`.'],
          ['Ich brauche einem Stuhl.', '[s:Ich] [v:brauche] [a:einen Stuhl].', '"Sandalyeye" (-e) dense de `brauchen` Akkusativ ister.'],
        ),
      ),
    ],
    confuse: [
      { id: 'hal-genel', why: 'Dört hâl bir arada.' },
      { id: 'dativ', why: 'Kime? → Dativ: `dem, einem`.' },
      { id: 'artikel', why: '`der, die, das`: cinsiyet.' },
      { id: 'edat-hal', why: 'Akkusativ ve Dativ isteyen edatlar.' },
    ],
    lessons: ['a1-akkusativ', 'a1-einkaufen', 'a2-akkusativ', 'a2-akk-praep'],
    known: ['ohne', 'durch', 'Zucker', 'Geschenk'],
    keywords: ['Akkusativ', 'den', 'einen', 'nesne', 'kimi', 'neyi', 'für ohne durch'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'dativ',
    cat: 'hal',
    level: 'A2',
    title: 'Dativ: kime?',
    de: 'Der Dativ',
    short: 'Kime? sorusunun cevabı ve mit, bei, nach, zu … edatlarından sonra: dem Mann, der Frau, dem Kind, den Kindern.',
    key: [
      'Dativ çoğu zaman **kime?** sorusunun cevabıdır: `[s:Ich] [v:gebe] [d:dem Kind] [a:den Ball].`',
      'Artikeller: `dem` (eril), `der` (dişil), `dem` (nötr), `den … -n` (çoğul).',
      'Bazı fiiller **hep Dativ** ister: `helfen, danken, gefallen, gehören, schmecken, passen`.',
      '`aus, bei, mit, nach, seit, von, zu` edatlarından sonra **hep Dativ** gelir.',
    ],
    sections: [
      sec(
        'Dativ nedir?',
        p('Bir şeyi **birine** verdiğimizde, gösterdiğimizde, söylediğimizde iki nesne olur: **ne** (Akkusativ) ve **kime** (Dativ). Türkçedeki **-e** eki gibi: çocuğ**a** veriyorum.'),
        ex(
          ['[s:Ich] [v:gebe] [d:dem Kind] [a:den Ball].', 'Topu çocuğa veriyorum.'],
          ['[s:Ich] [v:schenke] [d:meiner Mutter] [a:Blumen].', 'Anneme çiçek hediye ediyorum.'],
          ['[s:Er] [v:zeigt] [d:den Kindern] [a:das Foto].', 'Çocuklara fotoğrafı gösteriyor.'],
        ),
      ),
      sec(
        'Dativ artikelleri',
        table(
          ['hâl', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['Nominativ', 'der / ein', 'die / eine', 'das / ein', 'die'],
            ['Dativ', 'd{em} / ein{em}', 'd{er} / ein{er}', 'd{em} / ein{em}', 'd{en}'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        rule('Dativ\'de **bütün** artikeller değişir. Çoğulda isim de **-n** alır: `die Kinder → den Kinder{n}`. Sonu zaten -n ya da -s olanlar almaz: `den Frauen`, `den Autos`.'),
        tip('Kısa yol: Dativ\'de eril ve nötr **-m** (`dem, einem, meinem`), dişil **-r** (`der, einer, meiner`), çoğul **-n** (`den, meinen`).'),
      ),
      sec(
        'Dativ isteyen fiiller',
        table(
          ['fiil', 'Türkçe', 'örnek'],
          [
            ['helfen', 'yardım etmek', '[s:Ich] [v:helfe] [d:dir].'],
            ['danken', 'teşekkür etmek', '[s:Ich] [v:danke] [d:Ihnen].'],
            ['gefallen', 'hoşuna gitmek', '[s:Das Kleid] [v:gefällt] [d:mir].'],
            ['gehören', 'ait olmak', '[s:Das Buch] [v:gehört] [d:mir].'],
            ['schmecken', 'lezzetli gelmek', '[s:Die Suppe] [v:schmeckt] [d:mir].'],
            ['passen', 'uymak, olmak (giysi)', '[s:Die Schuhe] [v:passen] [d:mir] [n:nicht].'],
            ['gratulieren', 'tebrik etmek', '[s:Ich] [v:gratuliere] [d:dir].'],
          ],
          { deCols: [0, 2] },
        ),
        p('`gefallen` ve `schmecken` Türkçeye göre **ters** çalışır: "beğenmek" değil, "**hoşuna gitmek**" gibi düşün. Beğenilen şey özne olur, beğenen kişi Dativ:'),
        ex(['[s:Der Film] [v:gefällt] [d:mir].', 'Filmi beğeniyorum. (Film bana hoş geliyor.)']),
        warn('Türkçe çeviriye güvenme: "Seni tebrik ediyorum" (-i) ama `Ich gratuliere dir` (Dativ).'),
      ),
      sec(
        'Dativ edatları',
        list(
          '`aus` (-den, içinden): `aus der Türkei`',
          '`bei` (-de, yanında): `bei meinen Eltern`, `beim Arzt`',
          '`mit` (ile): `mit dem Bus`',
          '`nach` (-e; -den sonra): `nach Berlin`, `nach dem Essen`',
          '`seit` (-den beri): `seit einem Jahr`',
          '`von` (-den; -in): `von meiner Tochter`',
          '`zu` (-e, yanına): `zum Arzt`, `zur Schule`',
        ),
        ex(
          ['[s:Ich] [v:fahre] [d:mit dem Bus] [d:zur Arbeit].', 'İşe otobüsle gidiyorum.'],
          ['[s:Ich] [v:wohne] [d:bei meinen Eltern].', 'Annemlerin yanında oturuyorum.'],
          ['[s:Das Geschenk] [v:ist] [d:von meiner Tochter].', 'Hediye kızımdan.'],
        ),
        rule('Kısaltmalar: `zu dem → zum`, `zu der → zur`, `bei dem → beim`, `von dem → vom`.'),
      ),
      sec(
        'Dativ ile kalıplar',
        list(
          '`Wie geht es Ihnen?` (Nasılsınız?) – `Mir geht es gut.` (İyiyim.)',
          '`Mir ist kalt.` (Üşüyorum.) – `Mir ist schlecht.` (Midem bulanıyor.)',
          '`Das tut mir leid.` (Üzgünüm.)',
          '`Das ist mir egal.` (Benim için fark etmez.)',
        ),
        ex(['[d:Mir] [v:ist] [t:kalt].', 'Üşüyorum.'], ['[s:Das] [v:tut] [d:mir] [t:leid].', 'Üzgünüm.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich helfe dich.', '[s:Ich] [v:helfe] [d:dir].', '`helfen` + Dativ.'],
          ['Ich fahre mit den Bus.', '[s:Ich] [v:fahre] [d:mit dem Bus].', '`mit` + Dativ: `dem`.'],
          ['Ich gefalle den Film.', '[s:Der Film] [v:gefällt] [d:mir].', 'Beğenilen şey özne, beğenen kişi Dativ.'],
          ['Ich spiele mit den Kinder.', '[s:Ich] [v:spiele] [d:mit den Kindern].', 'Dativ çoğulda isim **-n** alır.'],
          ['Ich gehe zu der Arzt.', '[s:Ich] [v:gehe] [d:zum Arzt].', '`zu` + Dativ: `zu dem → zum`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'hal-genel', why: 'Dört hâl bir arada.' },
      { id: 'akkusativ', why: 'Neyi? → Akkusativ.' },
      { id: 'edat-hal', why: 'Dativ isteyen edatlar.' },
      { id: 'edat-yer', why: '`in, auf, an`: wo? → Dativ.' },
      { id: 'zamirler', why: '`mir, dir, ihm, ihr`.' },
    ],
    lessons: ['a2-dativ', 'a2-dativ-praep', 'a2-pronomen', 'b1p-kasus'],
    known: ['gratuliere', 'gratulieren', 'danken'],
    keywords: ['Dativ', 'dem', 'einem', 'kime', 'helfen', 'gefallen', 'mit', 'zum', 'Mir ist kalt'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'genitiv',
    cat: 'hal',
    level: 'B1+',
    title: 'Genitiv: kimin?',
    de: 'Der Genitiv',
    short: 'Sahiplik: das Auto des Mannes (adamın arabası). Konuşmada çoğu zaman von + Dativ kullanılır.',
    key: [
      'Genitiv **kimin?** sorusunun cevabıdır: `das Auto [g:des Mannes]` (adamın arabası).',
      'Artikeller: `des` (eril, nötr) + isme **-s / -es**; `der` (dişil, çoğul).',
      'Konuşmada çoğu zaman **von + Dativ** kullanılır: `das Auto von meinem Vater`.',
      'İsimlerde sadece **-s** eklenir, kesme işareti yoktur: `Annas Auto`.',
      '`wegen, trotz, während, statt` edatları Genitiv ister (yazı dilinde).',
    ],
    sections: [
      sec(
        'Genitiv nedir?',
        p('Türkçede sahipliği **-in** ekiyle söyleriz: adam**ın** arabası. Almancada sahip olan kişi **arkaya** gelir ve Genitiv olur.'),
        cmp(
          { title: 'Türkçe: sahip önde', text: 'adam**ın** araba**sı**' },
          { title: 'Almanca: sahip arkada', ex: [['das Auto [g:des Mannes]', 'adamın arabası', 'Önce araba, sonra adam.']] },
        ),
        rule('Sıra Türkçenin **tersidir**: Türkçe "annemin evi", Almanca `das Haus meiner Mutter`.'),
      ),
      sec(
        'Artikeller ve ekler',
        table(
          ['', 'eril', 'dişil', 'nötr', 'çoğul'],
          [
            ['belirli', 'des Mann{es}', 'der Frau', 'des Kind{es}', 'der Kinder'],
            ['belirsiz', 'eines Mann{es}', 'einer Frau', 'eines Kind{es}', '–'],
            ['iyelik', 'meines Vater{s}', 'meiner Mutter', 'meines Kind{es}', 'meiner Eltern'],
          ],
          { deCols: [1, 2, 3, 4] },
        ),
        rule('Eril ve nötr isimler **-s** ya da **-es** alır: `des Vaters`, `des Mannes`. Tek heceli isimler çoğu zaman **-es** alır: `des Kindes`, `des Tages`.'),
        ex(['[s:Das] [v:ist] die Wohnung [g:meiner Mutter].', 'Bu annemin evi.'], ['[s:Der Name] [g:des Kindes] [v:ist] Can.', 'Çocuğun adı Can.']),
      ),
      sec(
        'İsimler: Annas Auto',
        ex(['[g:Annas] Auto', 'Anna\'nın arabası', 'Kesme işareti yok.'], ['[g:Peters] Wohnung', 'Peter\'in evi']),
        tip('Türkçede "Anna\'nın" diye kesme işareti koyarız. Almancada **koymayız**: `Annas`.'),
      ),
      sec(
        'Konuşmada: von + Dativ',
        cmp(
          { title: 'Yazı dili: Genitiv', ex: [['[s:Das] [v:ist] das Auto [g:meines Vaters].', 'Bu babamın arabası.']] },
          { title: 'Konuşma dili: von + Dativ', ex: [['[s:Das] [v:ist] das Auto [d:von meinem Vater].', 'Bu babamın arabası.']] },
        ),
        rule('İkisi de doğrudur. Konuşurken `von` daha doğal; resmî yazılarda Genitiv kullanılır.'),
      ),
      sec(
        'Genitiv edatları',
        list(
          '`wegen` (… yüzünden): `wegen des Regens`',
          '`trotz` (… rağmen): `trotz des Regens`',
          '`während` (… sırasında): `während des Essens`',
          '`statt` (… yerine): `statt eines Briefes`',
          '`innerhalb / außerhalb` (… içinde / dışında): `innerhalb einer Woche`',
        ),
        ex(['[g:Wegen des Regens] [v:bleiben] [s:wir] [t:zu Hause].', 'Yağmur yüzünden evde kalıyoruz.'], ['[g:Während des Essens] [v:spricht] [s:er] [n:nicht].', 'Yemek sırasında konuşmaz.']),
        warn('Konuşmada `wegen dem Regen` (Dativ) çok duyulur. Yazarken Genitiv kullan: `wegen des Regens`.'),
      ),
      sec(
        'Wessen? diye sorulur',
        ex(['[k:Wessen Tasche] [v:ist] [s:das]? – [s:Das] [v:ist] die Tasche [g:meiner Tochter].', 'Bu kimin çantası? – Bu kızımın çantası.']),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ["Anna's Auto", '[g:Annas] Auto', 'Kesme işareti yok: `Annas Auto`.'],
          ['das Auto der Mann', 'das Auto [g:des Mannes]', 'Eril Genitiv: `des` + isme `-es`.'],
          ['meiner Mutter das Haus', 'das Haus [g:meiner Mutter]', 'Sahip **arkaya** gelir: Türkçenin tersi.'],
          ['wegen das Wetter', '[g:wegen des Wetters]', '`wegen` + Genitiv: `des Wetters`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'hal-genel', why: 'Dört hâl bir arada.' },
      { id: 'iyelik', why: '`mein, dein`: iyelik.' },
      { id: 'dativ', why: 'Konuşmada `von` + Dativ.' },
      { id: 'zit', why: '`trotz` ve `obwohl`: -e rağmen.' },
    ],
    lessons: ['b1p-genitiv', 'b1p-kasus', 'b2-praep-genitiv'],
    known: ['Annas', 'Peters', 'Wetters', 'Briefes', 'außerhalb', 'Mannes', 'Kindes'],
    keywords: ['Genitiv', 'des', 'kimin', 'wessen', 'wegen', 'trotz', 'während', 'von'],
  },
];
