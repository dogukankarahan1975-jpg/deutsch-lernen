// A2 – Bölüm 5: Cümleleri bağlamak (und/aber/oder/denn/deshalb, weil, dass, wenn)
import type { ChapterDef } from '../../types';
import { adj, adv, compare, err, ex, gap, match, meaning, noun, order, other, phrase, pick, read, situation, tf, translate, typeIn, verb } from '../../helpers';
import { lesson } from '../../build';

// ---------------------------------------------------------------------------
const denn = lesson({
  id: 'a2-denn',
  title: 'und, aber, oder, denn',
  goal: 'İki cümleyi `und`, `aber`, `oder`, `denn` ve `deshalb` ile birleştirmeyi öğreneceksin.',
  intro: ['Gelmek istiyorum **ama** vaktim yok. Evde kalıyoruz, **çünkü** yağmur yağıyor.', 'Bu derste iki cümleyi birleştiren küçük kelimeleri öğreneceksin.'],
  words: [
    other('denn', 'denn', 'çünkü', { ok: 'den' }),
    adv('deshalb', 'deshalb', 'bu yüzden', { ok: 'deshalp' }),
    other('sondern', 'sondern', '(… değil,) bilakis …', { ok: 'zondırn' }),
    noun('wetter', 'das', 'Wetter', 'hava (durumu)', { ok: 'vetır' }),
    noun('regen', 'der', 'Regen', 'yağmur', { ok: 'reegın', em: '🌧️' }),
    verb('regnen', 'regnen', 'yağmur yağmak', { ok: 'reegnın', forms: ['regnet', 'geregnet'] }),
  ],
  reuse: ['und', 'aber', 'oder'],
  skills: [{ id: 'konj-denn', title: 'und, aber, oder, denn, deshalb', type: 'grammar' }],
  explain: [
    {
      title: 'Bağlaç nedir?',
      text: [
        'İki cümleyi birleştiren küçük kelimelere **bağlaç** denir: ve, ama, veya, çünkü.',
        '`und` (ve), `aber` (ama), `oder` (veya), `denn` (çünkü) iki cümleyi birleştirir ve **kelime sırasını değiştirmez**.',
      ],
      examples: [
        { de: 'Ich trinke Tee und mein Mann trinkt Kaffee.', tr: 'Ben çay içiyorum, kocam da kahve içiyor.' },
        { de: 'Ich möchte kommen, aber ich habe keine Zeit.', tr: 'Gelmek istiyorum ama vaktim yok.' },
        { de: 'Kommst du heute oder morgen?', tr: 'Bugün mü geliyorsun, yarın mı?' },
        { de: 'Wir bleiben zu Hause, denn es regnet.', tr: 'Evde kalıyoruz, çünkü yağmur yağıyor.' },
      ],
    },
    {
      title: 'Sıra değişmez',
      table: {
        layout: 'slots',
        hl: [1],
        head: ['cümle 1', 'bağlaç', 'cümle 2 (normal sıra)'],
        rows: [
          ['Ich bin müde,', 'denn', 'ich habe viel gearbeitet.'],
          ['Ich esse Fisch,', 'aber', 'ich esse kein Fleisch.'],
        ],
        deCols: [0, 1, 2],
      },
      tip: 'Bu dört kelimeden sonra normal cümle gelir: önce kişi, sonra fiil: `…, denn ich habe …`',
    },
    {
      title: '`deshalb` = bu yüzden',
      text: ['`deshalb` farklıdır: ondan sonra **hemen fiil** gelir.'],
      pairs: [{ tr: 'Yağmur yağıyor, bu yüzden evde kalıyoruz.', de: 'Es regnet, {deshalb bleiben} wir zu Hause.' }],
      examples: [{ de: 'Ich bin krank, deshalb gehe ich zum Arzt.', tr: 'Hastayım, bu yüzden doktora gidiyorum.' }],
      tip: '`denn` sebebi söyler (çünkü …), `deshalb` sonucu söyler (bu yüzden …).',
    },
    {
      title: '`nicht …, sondern …` ve hava',
      examples: [
        { de: 'Ich komme nicht heute, sondern morgen.', tr: 'Bugün değil, yarın geliyorum.' },
        { de: 'Das ist nicht mein Schlüssel, sondern dein Schlüssel.', tr: 'Bu benim anahtarım değil, senin anahtarın.' },
        { de: 'Wie ist das Wetter?', tr: 'Hava nasıl?' },
        { de: 'Es regnet.', tr: 'Yağmur yağıyor.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich möchte kommen, ___ ich habe keine Zeit.', ['aber', 'und', 'oder'], 0, 'Gelmek istiyorum ama vaktim yok.'),
    gap('Wir bleiben zu Hause, ___ es regnet.', ['denn', 'aber', 'oder'], 0, 'Evde kalıyoruz, çünkü yağmur yağıyor.'),
    gap('Trinkst du Tee ___ Kaffee?', ['oder', 'denn', 'aber'], 0, 'Çay mı içersin, kahve mi?'),
    gap('Ich bin krank, ___ gehe ich zum Arzt.', ['deshalb', 'denn', 'oder'], 0, 'Hastayım, bu yüzden doktora gidiyorum.'),
    gap('Er kommt nicht heute, ___ morgen.', ['sondern', 'aber', 'denn'], 0, 'O bugün değil, yarın geliyor.'),
    meaning('Ich gehe nicht spazieren, denn das Wetter ist schlecht.', ['Yürüyüşe çıkmıyorum, çünkü hava kötü.', 'Hava kötü ama yürüyüşe çıkıyorum.', 'Yürüyüşe çıkıyorum, çünkü hava güzel.'], 0),
    meaning('Es regnet.', ['Yağmur yağıyor.', 'Hava güzel.', 'Hava çok sıcak.'], 0),
    compare(['Es regnet, deshalb bleiben wir zu Hause.', 'Es regnet, deshalb wir bleiben zu Hause.'], 0, { why: '`deshalb` kelimesinden sonra hemen fiil gelir: `deshalb bleiben wir`.' }),
    compare(['Ich bin müde, denn ich habe viel gearbeitet.', 'Ich bin müde, denn habe ich viel gearbeitet.'], 0, { why: '`denn` kelimesinden sonra normal sıra gelir: `denn ich habe …`.' }),
    translate('Gelmek istiyorum ama vaktim yok.', ['Ich möchte kommen, aber ich habe keine Zeit.', 'Ich möchte kommen, aber habe ich keine Zeit.', 'Ich möchte kommen, denn ich habe keine Zeit.'], 0),
    order('Wir bleiben zu Hause, denn es regnet.', 'Evde kalıyoruz, çünkü yağmur yağıyor.'),
    match('Eşleştir.', [
      ['und', 've'],
      ['aber', 'ama'],
      ['oder', 'veya'],
      ['denn', 'çünkü'],
    ]),
    read(
      {
        dialog: [
          { who: 'Selin', de: 'Gehen wir heute in den Park?' },
          { who: 'Emre', de: 'Nein, das Wetter ist schlecht. Es regnet.' },
          { who: 'Selin', de: 'Dann trinken wir Tee bei mir, oder?' },
          { who: 'Emre', de: 'Gern! Aber ich komme nicht jetzt, sondern um vier Uhr.' },
        ],
      },
      [
        { q: 'Neden parka gitmiyorlar?', opts: ['Yağmur yağıyor', 'Vakitleri yok', 'Park kapalı'], a: 0 },
        { q: 'Onun yerine ne yapıyorlar?', opts: ['Selin’de çay içiyorlar', 'Alışverişe gidiyorlar', 'Televizyon izliyorlar'], a: 0 },
        { q: 'Emre ne zaman geliyor?', opts: ['Saat dörtte', 'Hemen şimdi', 'Yarın'], a: 0 },
      ],
    ),
    typeIn('Boşluğa denn veya deshalb yaz.', ['denn'], { de: 'Ich esse nicht, ___ ich habe keinen Hunger.', tr: 'Yemiyorum, çünkü aç değilim.' }),
  ),
  review: ex(
    tf('Wie ist das Wetter? – Es regnet.', true, { tr: 'Hava nasıl? – Yağmur yağıyor.' }),
    gap('Ich habe Zeit, ___ ich komme gern.', ['und', 'oder', 'sondern'], 0, 'Vaktim var ve seve seve geliyorum.'),
  ),
  test: ex(
    gap('Sie ist müde, ___ sie hat schlecht geschlafen.', ['denn', 'deshalb', 'oder'], 0, 'O yorgun, çünkü kötü uyudu.'),
    translate('Yağmur yağıyor, bu yüzden evde kalıyorum.', ['Es regnet, deshalb bleibe ich zu Hause.', 'Es regnet, deshalb ich bleibe zu Hause.', 'Es regnet, denn bleibe ich zu Hause.'], 0),
    meaning('Ich trinke keinen Kaffee, sondern Tee.', ['Kahve değil, çay içiyorum.', 'Kahve ve çay içiyorum.', 'Ne kahve ne çay içiyorum.'], 0),
    pick('`deshalb` ne demek?', ['bu yüzden', 'çünkü', 'ama'], 0, { lang: 'tr' }),
    compare(['Ich komme morgen, aber ich muss früh gehen.', 'Ich komme morgen, aber muss ich früh gehen.'], 0),
    typeIn('Almanca yaz: hava (durumu)', ['Wetter', 'das Wetter'], { tr: 'hava (durumu)' }),
  ),
  summary: [
    '`und` (ve), `aber` (ama), `oder` (veya), `denn` (çünkü) → sonra **normal sıra**: `…, denn ich bin müde.`',
    '`deshalb` (bu yüzden) → sonra **hemen fiil**: `…, deshalb bleibe ich zu Hause.`',
    '`nicht …, sondern …` · `das Wetter` · `Es regnet.`',
  ],
});

// ---------------------------------------------------------------------------
const weil = lesson({
  id: 'a2-weil',
  title: 'weil: çünkü',
  goal: '`weil` ile sebep söylemeyi ve yan cümlede fiilin sona gitmesini öğreneceksin.',
  intro: ['Neden geç kaldın? Neden gelmiyorsun? Bu sorulara cevap verirken `weil` kullanılır.', 'Bu derste ilk **yan cümleni** kuracaksın – ve göreceksin ki Türkçeye çok benziyor.'],
  words: [
    other('weil', 'weil', 'çünkü (fiil sonda)', { ok: 'vayl' }),
    noun('grund', 'der', 'Grund', 'sebep', { ok: 'grunt', pl: 'Gründe' }),
    verb('verpassen', 'verpassen', 'kaçırmak (otobüsü vb.)', { ok: 'ferpasın', forms: ['verpasse', 'verpasst'] }),
    noun('stau', 'der', 'Stau', 'trafik sıkışıklığı', { ok: 'ştau', pl: 'Staus' }),
    phrase('zu-spaet-kommen', 'zu spät kommen', 'geç kalmak', { ok: 'tsu şpeet komın' }),
    noun('verspaetung', 'die', 'Verspätung', 'gecikme / rötar', { ok: 'ferşpeetung', pl: 'Verspätungen' }),
  ],
  reuse: ['warum', 'krank'],
  skills: [{ id: 'weil', title: 'weil: sebep ve yan cümle', type: 'grammar' }],
  explain: [
    {
      title: 'Yan cümle nedir?',
      text: [
        'Bazı cümleler tek başına durmaz, başka bir cümleye bağlıdır: “…, **çünkü hastayım**.” Bunlara **yan cümle** denir.',
        '`weil` (çünkü) ile başlayan yan cümlede **fiil en sona** gider – tıpkı Türkçedeki gibi: hasta **olduğum** için.',
      ],
      pairs: [
        { tr: 'Hastayım.', de: 'Ich {bin} krank.' },
        { tr: '…, çünkü hastayım.', de: '…, weil ich krank {bin}.' },
      ],
    },
    {
      title: 'Fiil en sonda',
      table: {
        layout: 'slots',
        hl: [1, 3],
        head: ['ana cümle', 'weil', 'ortada', 'fiil'],
        rows: [
          ['Ich bleibe zu Hause,', 'weil', 'ich krank', 'bin.'],
          ['Ich komme zu spät,', 'weil', 'der Bus Verspätung', 'hat.'],
          ['Sie lernt Deutsch,', 'weil', 'sie in Deutschland', 'wohnt.'],
        ],
        deCols: [0, 1, 2, 3],
      },
      tip: 'Virgülü unutma: `…, weil …`',
    },
    {
      title: 'Warum? – Weil …',
      examples: [
        { de: 'Warum kommst du nicht? – Weil ich keine Zeit habe.', tr: 'Neden gelmiyorsun? – Çünkü vaktim yok.' },
        { de: 'Warum lernst du Deutsch? – Weil ich in Deutschland lebe.', tr: 'Neden Almanca öğreniyorsun? – Çünkü Almanya’da yaşıyorum.' },
      ],
      tip: 'Modal fiil ve geçmiş zamanda da çekimli fiil en sona gider: `…, weil ich arbeiten muss.` · `…, weil ich den Bus verpasst habe.`',
    },
    {
      title: '`denn` mi, `weil` mi?',
      text: ['İkisi de “çünkü” demek. `denn` → normal sıra · `weil` → fiil en sonda.'],
      examples: [
        { de: 'Ich bleibe zu Hause, denn ich bin krank.', tr: 'Evde kalıyorum, çünkü hastayım.' },
        { de: 'Ich bleibe zu Hause, weil ich krank bin.', tr: 'Evde kalıyorum, çünkü hastayım.' },
      ],
    },
  ],
  practice: ex(
    gap('Ich bleibe zu Hause, weil ich krank ___.', ['bin', 'ist', 'habe'], 0, 'Evde kalıyorum, çünkü hastayım.'),
    gap('Ich komme zu spät, weil ich den Bus verpasst ___.', ['habe', 'bin', 'hat'], 0, 'Geç kalıyorum, çünkü otobüsü kaçırdım.'),
    gap('Sie geht zum Arzt, ___ sie Fieber hat.', ['weil', 'denn', 'deshalb'], 0, 'O doktora gidiyor, çünkü ateşi var.'),
    gap('Er kann nicht kommen, weil er arbeiten ___.', ['muss', 'musst', 'müssen'], 0, 'O gelemiyor, çünkü çalışmak zorunda.'),
    compare(['Ich lerne Deutsch, weil ich in Deutschland wohne.', 'Ich lerne Deutsch, weil ich wohne in Deutschland.'], 0, { why: '`weil` ile fiil en sonda: `… in Deutschland wohne.`' }),
    compare(['Wir kommen später, weil es Stau gibt.', 'Wir kommen später, weil es gibt Stau.'], 0),
    meaning('Ich komme zu spät, weil der Bus Verspätung hat.', ['Geç kalıyorum, çünkü otobüs rötar yaptı.', 'Erken geliyorum, çünkü otobüs zamanında.', 'Otobüse binmiyorum, çünkü geç kaldım.'], 0),
    situation('Patronun neden geç kaldığını soruyor: trafikteydin.', ['Weil ich im Stau war.', 'Weil ich war im Stau.', 'Denn war ich im Stau.'], 0),
    translate('Neden gelmiyorsun?', ['Warum kommst du nicht?', 'Weil kommst du nicht?', 'Warum du kommst nicht?'], 0),
    order('Ich bleibe heute zu Hause, weil ich krank bin.', 'Bugün evde kalıyorum, çünkü hastayım.'),
    err('Er kommt nicht, weil er krank sind.', 6, 'ist', 'O gelmiyor, çünkü hasta.', '`er` ile `ist`.'),
    match('Eşleştir.', [
      ['der Stau', 'trafik sıkışıklığı'],
      ['die Verspätung', 'gecikme'],
      ['der Grund', 'sebep'],
      ['zu spät kommen', 'geç kalmak'],
    ]),
    read({ text: ['Ayşe kommt heute zu spät zum Kurs.', 'Sie ruft die Lehrerin an:', '„Ich komme zwanzig Minuten zu spät, weil ich den Bus verpasst habe.“'] }, [
      { q: 'Ayşe neden geç kalıyor?', opts: ['Otobüsü kaçırdı', 'Hasta', 'Trafikte kaldı'], a: 0 },
      { q: 'Kaç dakika geç kalıyor?', opts: ['20', '10', '30'], a: 0 },
    ]),
    typeIn('`haben` fiilini doğru biçimde yaz.', ['habe'], { de: 'Ich komme nicht, weil ich keine Zeit ___.', tr: 'Gelmiyorum, çünkü vaktim yok.' }),
  ),
  review: ex(
    tf('Ich gehe zum Arzt, weil ich krank bin.', true, { tr: 'Doktora gidiyorum, çünkü hastayım.' }),
    gap('Warum bist du müde? – Weil ich schlecht geschlafen ___.', ['habe', 'bin', 'hat'], 0, 'Neden yorgunsun? – Çünkü kötü uyudum.'),
  ),
  test: ex(
    gap('Ich lerne Deutsch, weil ich hier ___.', ['wohne', 'wohnen', 'wohnt'], 0, 'Almanca öğreniyorum, çünkü burada oturuyorum.'),
    translate('Geç kalıyorum, çünkü trafik sıkışık.', ['Ich komme zu spät, weil es Stau gibt.', 'Ich komme zu spät, weil es gibt Stau.', 'Ich komme zu spät, deshalb es Stau gibt.'], 0),
    meaning('Warum hast du den Bus verpasst?', ['Otobüsü neden kaçırdın?', 'Otobüs neden gecikti?', 'Otobüse neden bindin?'], 0),
    pick('`weil` ile başlayan cümlede çekimli fiil nerede durur?', ['En sonda', 'İkinci yerde', 'En başta'], 0, { lang: 'tr' }),
    compare(['…, weil ich arbeiten muss.', '…, weil ich muss arbeiten.'], 0),
    typeIn('Almanca yaz: çünkü (fiil sonda)', ['weil'], { tr: 'çünkü (fiil sonda)' }),
  ),
  summary: [
    '**Yan cümle**: `weil` ile başlar, **çekimli fiil en sonda**: `…, weil ich krank bin.`',
    '`Warum?` – `Weil …` · `…, weil ich arbeiten muss.` · `…, weil ich den Bus verpasst habe.`',
    '`denn` → normal sıra · `weil` → fiil sonda · `zu spät kommen` = geç kalmak',
  ],
});

// ---------------------------------------------------------------------------
const dass = lesson({
  id: 'a2-dass',
  title: 'dass: -dığını',
  goal: '“Biliyorum ki …”, “Umarım …”, “Sanırım …” gibi cümleler kurmayı öğreneceksin.',
  intro: ['Hasta olduğunu biliyorum. Umarım yakında iyileşirsin. Sanırım otobüs geliyor.', 'Bu cümlelerde Almanca `dass` kullanılır – ve fiil yine en sona gider.'],
  words: [
    other('dass', 'dass', '-dığını / ki', { ok: 'das' }),
    verb('wissen', 'wissen', 'bilmek', { ok: 'visın', forms: ['weiß', 'weißt', 'gewusst'] }),
    verb('glauben', 'glauben', 'sanmak / inanmak', { ok: 'glaubın', forms: ['glaube', 'glaubst', 'glaubt'] }),
    verb('hoffen', 'hoffen', 'ummak', { ok: 'hofın', forms: ['hoffe', 'hoffst', 'hofft'] }),
    verb('denken', 'denken', 'düşünmek', { ok: 'denkın', forms: ['denke', 'denkst', 'denkt'] }),
    adj('wichtig', 'wichtig', 'önemli', { ok: 'vihtih' }),
    other('schade', 'schade', 'yazık', { ok: 'şaade' }),
  ],
  reuse: ['weil', 'bald'],
  skills: [{ id: 'dass', title: 'dass: -dığını', type: 'grammar' }],
  explain: [
    {
      title: '`dass` ile cümle',
      text: [
        'Türkçede “Yorgun **olduğunu** biliyorum.” deriz. Almancada: `Ich weiß, dass du müde bist.`',
        '`dass` da bir yan cümle başlatır: **fiil en sona** gider.',
      ],
      pairs: [
        { tr: 'Yorgun olduğunu biliyorum.', de: 'Ich weiß, {dass} du müde {bist}.' },
        { tr: 'Umarım yarın gelirsin.', de: 'Ich hoffe, {dass} du morgen {kommst}.' },
      ],
    },
    {
      title: 'Sık kullanılan başlangıçlar',
      table: {
        head: ['Almanca', 'Türkçe'],
        rows: [
          ['Ich weiß, dass …', '… biliyorum.'],
          ['Ich glaube, dass …', 'Sanırım …'],
          ['Ich hoffe, dass …', 'Umarım …'],
          ['Ich denke, dass …', 'Bence …'],
          ['Es ist wichtig, dass …', '… önemli.'],
          ['Schade, dass …', 'Yazık ki …'],
        ],
        deCols: [0],
      },
      tip: '`wissen` düzensizdir: `ich weiß`, `du weißt`, `er / sie weiß`.',
    },
    {
      title: 'Örnekler',
      examples: [
        { de: 'Ich glaube, dass der Bus um acht Uhr kommt.', tr: 'Sanırım otobüs saat sekizde geliyor.' },
        { de: 'Es ist wichtig, dass du die Tabletten nimmst.', tr: 'İlaçları alman önemli.' },
        { de: 'Schade, dass du nicht kommen kannst.', tr: 'Yazık ki gelemiyorsun.' },
        { de: 'Weißt du, dass Elif ein Baby hat?', tr: 'Elif’in bir bebeği olduğunu biliyor musun?' },
      ],
      tip: 'Ayrılabilen fiiller yan cümlede birleşir: `…, dass der Kurs um neun Uhr anfängt.`',
    },
  ],
  practice: ex(
    gap('Ich weiß, dass du müde ___.', ['bist', 'ist', 'bin'], 0, 'Yorgun olduğunu biliyorum.'),
    gap('Ich hoffe, ___ du bald gesund bist.', ['dass', 'weil', 'denn'], 0, 'Umarım yakında iyileşirsin.'),
    gap('Ich glaube, dass der Kurs um neun Uhr ___.', ['anfängt', 'fängt an', 'anfangen'], 0, 'Sanırım kurs saat dokuzda başlıyor.'),
    gap('___ du, wo meine Brille ist?', ['Weißt', 'Weiß', 'Wissen'], 0, 'Gözlüğüm nerede biliyor musun?'),
    gap('Es ist ___, dass du die Tabletten nimmst.', ['wichtig', 'schade', 'krank'], 0, 'İlaçları alman önemli.'),
    meaning('Schade, dass du nicht kommen kannst.', ['Yazık ki gelemiyorsun.', 'İyi ki geliyorsun.', 'Gelmen önemli.'], 0),
    meaning('Ich glaube, dass er krank ist.', ['Sanırım o hasta.', 'Onun hasta olmadığını biliyorum.', 'Umarım o hasta değildir.'], 0),
    compare(['Ich weiß, dass er in Köln wohnt.', 'Ich weiß, dass er wohnt in Köln.'], 0, { why: '`dass` ile fiil en sonda.' }),
    situation('Arkadaşın hasta. Yakında iyileşmesini umduğunu söyle.', ['Ich hoffe, dass du bald gesund bist.', 'Ich hoffe, dass du bist bald gesund.', 'Ich weiß, dass du krank bist.'], 0),
    translate('Umarım yarın gelirsin.', ['Ich hoffe, dass du morgen kommst.', 'Ich hoffe, dass du kommst morgen.', 'Ich glaube, dass du morgen kommst.'], 0),
    order('Ich glaube, dass der Bus um acht Uhr kommt.', 'Sanırım otobüs saat sekizde geliyor.'),
    match('Eşleştir.', [
      ['Ich weiß, dass …', '… biliyorum.'],
      ['Ich glaube, dass …', 'Sanırım …'],
      ['Ich hoffe, dass …', 'Umarım …'],
      ['Schade, dass …', 'Yazık ki …'],
    ]),
    err('Ich weiß, dass du krank sind.', 5, 'bist', 'Hasta olduğunu biliyorum.', '`du` ile `bist`.'),
    read(
      {
        dialog: [
          { who: 'Ayşe', de: 'Weißt du, dass Elif ein Baby hat?' },
          { who: 'Fatma', de: 'Nein! Wie schön! Ist es ein Junge?' },
          { who: 'Ayşe', de: 'Nein, ein Mädchen. Ich glaube, dass sie Leyla heißt.' },
          { who: 'Fatma', de: 'Ich hoffe, dass Mutter und Baby gesund sind.' },
        ],
      },
      [
        { q: 'Elif’in neyi oldu?', opts: ['Bir bebeği', 'Yeni bir evi', 'Bir köpeği'], a: 0 },
        { q: 'Bebek kız mı, erkek mi?', opts: ['Kız', 'Erkek'], a: 0 },
        { q: 'Fatma ne umuyor?', opts: ['Anne ve bebeğin sağlıklı olmasını', 'Bebeğin adının Leyla olmasını', 'Elif’i ziyaret etmeyi'], a: 0 },
      ],
    ),
    typeIn('Boşluğa dass veya weil yaz.', ['dass'], { de: 'Ich hoffe, ___ das Wetter morgen schön ist.', tr: 'Umarım yarın hava güzel olur.' }),
  ),
  review: ex(
    tf('Ich weiß, dass du Deutsch lernst.', true, { tr: 'Almanca öğrendiğini biliyorum.' }),
    gap('Er ___, dass sie heute kommt.', ['weiß', 'weißt', 'wissen'], 0, 'O, onun bugün geldiğini biliyor.'),
  ),
  test: ex(
    gap('Ich denke, dass der Kurs gut ___.', ['ist', 'sind', 'bin'], 0, 'Bence kurs iyi.'),
    translate('Yorgun olduğunu biliyorum.', ['Ich weiß, dass du müde bist.', 'Ich weiß, dass du bist müde.', 'Ich weiß, weil du müde bist.'], 0),
    meaning('Es ist wichtig, dass Sie pünktlich sind.', ['Dakik olmanız önemli.', 'Dakik olmanız gerekmiyor.', 'Geç kalmanız önemli değil.'], 0),
    pick('`hoffen` ne demek?', ['ummak', 'bilmek', 'sanmak'], 0, { lang: 'tr' }),
    compare(['Schade, dass du nicht kommen kannst.', 'Schade, dass du kannst nicht kommen.'], 0),
    typeIn('Almanca yaz: önemli', ['wichtig'], { tr: 'önemli' }),
  ),
  summary: [
    '`dass` = -dığını / ki · yan cümle → **fiil en sonda**',
    '`Ich weiß, dass …` · `Ich glaube, dass …` · `Ich hoffe, dass …` · `Es ist wichtig, dass …` · `Schade, dass …`',
    '`wissen`: `ich weiß`, `du weißt`, `er / sie weiß`',
  ],
});

// ---------------------------------------------------------------------------
const wenn = lesson({
  id: 'a2-wenn',
  title: 'wenn: -ırsa / -dığında',
  goal: '`wenn` ile koşul ve zaman cümleleri kurmayı öğreneceksin – ve acil durumda yardım istemeyi.',
  intro: ['Yağmur yağarsa evde kalırım. Vaktim olursa gelirim. Hasta olduğumda doktora giderim.', 'Bu derste `wenn` kelimesini ve acil durumda gereken birkaç önemli cümleyi öğreneceksin.'],
  words: [
    other('wenn', 'wenn', 'eğer … -se / …dığında', { ok: 'ven' }),
    noun('hilfe', 'die', 'Hilfe', 'yardım', { ok: 'hilfe' }),
    noun('notfall', 'der', 'Notfall', 'acil durum', { ok: 'nootfal', pl: 'Notfälle' }),
    noun('feuerwehr', 'die', 'Feuerwehr', 'itfaiye', { ok: 'foyırveer', em: '🚒' }),
    noun('krankenwagen', 'der', 'Krankenwagen', 'ambulans', { ok: 'krankınvaagın', pl: 'Krankenwagen' }),
  ],
  known: ['rufen'],
  reuse: ['anrufen', 'polizei', 'krank', 'regnen'],
  skills: [{ id: 'wenn', title: 'wenn: koşul ve zaman', type: 'grammar' }],
  explain: [
    {
      title: '`wenn` = -ırsa / …dığında',
      text: [
        '`wenn` iki anlamda kullanılır: **eğer** (… -se) ve **…dığında** (zaman).',
        '`wenn` de bir yan cümle başlatır: **fiil en sona** gider.',
      ],
      pairs: [
        { tr: 'Yağmur yağarsa evde kalırım.', de: 'Ich bleibe zu Hause, {wenn} es {regnet}.' },
        { tr: 'Vaktim olursa gelirim.', de: 'Ich komme, {wenn} ich Zeit {habe}.' },
      ],
    },
    {
      title: '`wenn` başta: fiil, fiil',
      text: ['`wenn` cümlesi başta ise, virgülden sonra **hemen fiil** gelir.'],
      table: {
        layout: 'slots',
        hl: [1],
        head: ['wenn-cümlesi', 'fiil', 'devamı'],
        rows: [
          ['Wenn es regnet,', 'bleibe', 'ich zu Hause.'],
          ['Wenn ich Zeit habe,', 'komme', 'ich.'],
          ['Wenn du Hilfe brauchst,', 'kannst', 'du mich anrufen.'],
        ],
        deCols: [0, 1, 2],
      },
      tip: 'Kolay ezber: virgülün iki yanında iki fiil: `Wenn es regnet, bleibe ich …`',
    },
    {
      title: 'Acil durumda',
      text: ['Önemli numaralar: **112** (ambulans ve itfaiye), **110** (polis).'],
      examples: [
        { de: 'Wenn es ein Notfall ist, rufen Sie 112 an.', tr: 'Acil bir durumsa 112’yi arayın.' },
        { de: 'Ich brauche Hilfe!', tr: 'Yardıma ihtiyacım var!' },
        { de: 'Bitte rufen Sie einen Krankenwagen!', tr: 'Lütfen bir ambulans çağırın!' },
        { de: 'Die Feuerwehr kommt schnell.', tr: 'İtfaiye çabuk gelir.' },
      ],
      tip: '`rufen` = çağırmak: `einen Krankenwagen rufen` · `anrufen` = telefonla aramak: `Rufen Sie 112 an!`',
      warn: 'Acil durumda 112’yi ara. Almanca konuşmakta zorlanırsan önce `Ich brauche Hilfe!` de, sonra adresini söyle.',
    },
  ],
  practice: ex(
    gap('Ich komme, ___ ich Zeit habe.', ['wenn', 'denn', 'oder'], 0, 'Vaktim olursa gelirim.'),
    gap('Wenn es regnet, ___ ich zu Hause.', ['bleibe', 'ich bleibe', 'bleiben'], 0, 'Yağmur yağarsa evde kalırım.'),
    gap('Wenn du Hilfe ___, kannst du mich anrufen.', ['brauchst', 'brauche', 'braucht'], 0, 'Yardıma ihtiyacın olursa beni arayabilirsin.'),
    gap('Wenn es ein Notfall ist, rufen Sie 112 ___.', ['an', 'ab', 'auf'], 0, 'Acil bir durumsa 112’yi arayın.'),
    meaning('Ich brauche Hilfe!', ['Yardıma ihtiyacım var!', 'Size yardım edebilirim!', 'Yardım etmek istiyorum!'], 0),
    meaning('Wenn ich krank bin, gehe ich zum Arzt.', ['Hasta olduğumda doktora giderim.', 'Hasta olduğum için doktora gidiyorum.', 'Doktora gidersem hasta olurum.'], 0),
    situation('Sokakta biri düştü ve yaralandı. Birinden ambulans çağırmasını istiyorsun.', ['Bitte rufen Sie einen Krankenwagen!', 'Bitte rufen Sie ein Taxi!', 'Bitte rufen Sie meinen Sohn an!'], 0),
    compare(['Wenn ich Zeit habe, komme ich.', 'Wenn ich Zeit habe, ich komme.'], 0, { why: '`wenn` cümlesinden sonra hemen fiil: `…, komme ich.`' }),
    compare(['Ich komme, wenn ich Zeit habe.', 'Ich komme, wenn ich habe Zeit.'], 0),
    match('Eşleştir.', [
      ['die Hilfe', 'yardım'],
      ['der Notfall', 'acil durum'],
      ['die Feuerwehr', 'itfaiye'],
      ['der Krankenwagen', 'ambulans'],
    ]),
    order('Wenn es regnet, bleibe ich zu Hause.', 'Yağmur yağarsa evde kalırım.'),
    err('Wenn du Zeit hast, kommen du mit?', 4, 'kommst', 'Vaktin olursa sen de gelir misin?', '`du` ile `kommst`.'),
    read({ title: 'Acil numaralar', text: ['Polizei: 110', 'Feuerwehr und Krankenwagen: 112', 'Wenn Sie krank sind und die Praxis geschlossen ist, rufen Sie 116 117 an.'] }, [
      { q: 'Polisin numarası kaç?', opts: ['110', '112', '116 117'], a: 0 },
      { q: 'Ambulans için hangi numarayı ararsın?', opts: ['112', '110', '116 117'], a: 0 },
      { q: 'Hastasın ve muayenehane kapalı. Hangi numarayı ararsın?', opts: ['116 117', '110', '112'], a: 0 },
    ]),
    typeIn('Almanca yaz: Yardıma ihtiyacım var!', ['Ich brauche Hilfe'], { tr: 'Yardıma ihtiyacım var!' }),
  ),
  review: ex(
    tf('Wenn ich müde bin, schlafe ich.', true, { tr: 'Yorgun olduğumda uyurum.' }),
    gap('Im Notfall ___ Sie 112 an.', ['rufen', 'ruft', 'rufe'], 0, 'Acil durumda 112’yi arayın.'),
  ),
  test: ex(
    gap('Wenn das Wetter schön ist, ___ wir spazieren.', ['gehen', 'wir gehen', 'geht'], 0, 'Hava güzel olursa yürüyüşe çıkarız.'),
    translate('Vaktim olursa gelirim.', ['Wenn ich Zeit habe, komme ich.', 'Wenn ich Zeit habe, ich komme.', 'Wenn ich habe Zeit, komme ich.'], 0),
    meaning('Wenn Sie Fragen haben, rufen Sie mich an.', ['Sorularınız olursa beni arayın.', 'Soru sormadan beni arayın.', 'Beni ararsanız soru sorun.'], 0),
    pick('`der Notfall` ne demek?', ['acil durum', 'hastane', 'yardım'], 0, { lang: 'tr' }),
    situation('Evde yangın var! Kimi ararsın?', ['die Feuerwehr', 'die Polizei', 'den Arzt'], 0),
    typeIn('Boşluğa wenn veya weil yaz.', ['wenn'], { de: 'Ich rufe dich an, ___ ich in Köln bin.', tr: 'Köln’de olduğumda seni ararım.' }),
  ),
  summary: [
    '`wenn` = eğer … -se / …dığında · yan cümle → **fiil en sonda**',
    '`wenn` başta → **fiil, fiil**: `Wenn es regnet, bleibe ich zu Hause.`',
    'Acil: `Ich brauche Hilfe!` · **112** ambulans ve itfaiye · **110** polis · **116 117** nöbetçi doktor',
  ],
});

export const A2_CH5: ChapterDef = {
  id: 'a2-5',
  title: 'Cümleleri bağlamak',
  description: 've, ama, çünkü, -dığını, eğer … Daha uzun cümleler.',
  topics: [{ id: 'a2-5-1', title: 'Bağlaçlar', lessons: [denn, weil, dass, wenn] }],
};
