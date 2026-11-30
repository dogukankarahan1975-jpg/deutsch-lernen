// Konu anlatımı – Edatlar (Präpositionen)
import type { TheoryTopic } from './types';
import { cmp, ex, list, p, rule, sec, table, tip, warn, wrong } from './build';

export const EDAT: TheoryTopic[] = [
  // ---------------------------------------------------------------------------
  {
    id: 'edat-hal',
    cat: 'edat',
    level: 'A2',
    title: 'Edatlar ve hâller',
    de: 'Präpositionen und Kasus',
    short: 'Her edat bir hâl ister: für + Akkusativ, mit + Dativ, wegen + Genitiv. in, an, auf … ise duruma göre.',
    key: [
      'Almancada edatlar ismin **önüne** gelir (Türkçede arkaya): `mit dem Bus` = otobüs**le**.',
      'Akkusativ: **für, ohne, durch, gegen, um, bis**.',
      'Dativ: **aus, bei, mit, nach, seit, von, zu** (ve `gegenüber`).',
      'İkili edatlar (**in, an, auf, über, unter, vor, hinter, neben, zwischen**): `Wo?` → Dativ, `Wohin?` → Akkusativ.',
      'Genitiv: **wegen, trotz, während, statt** (yazı dilinde).',
    ],
    sections: [
      sec(
        'Edat nedir?',
        p('Türkçede "otobüs**le**", "ev**de**", "senin **için**" deriz: ek ya da kelime ismin **arkasına** gelir. Almancada edat (**Präposition**) ismin **önüne** gelir ve ismin hâlini belirler.'),
        ex(
          ['[s:Ich] [v:fahre] [d:mit dem Bus].', 'Otobüsle gidiyorum.'],
          ['[s:Das] [v:ist] [a:für dich].', 'Bu senin için.'],
          ['[d:Nach dem Essen] [v:trinke] [s:ich] [a:Tee].', 'Yemekten sonra çay içerim.'],
        ),
      ),
      sec(
        'Akkusativ isteyen edatlar',
        table(
          ['edat', 'Türkçe', 'örnek'],
          [
            ['für', 'için', '[a:für meinen Sohn]'],
            ['ohne', '-siz, olmadan', '[a:ohne Zucker]'],
            ['durch', 'içinden geçerek', '[a:durch den Park]'],
            ['gegen', '-e karşı; … civarı', '[a:gegen acht Uhr]'],
            ['um', 'etrafında; saat …de', '[a:um den Tisch], [a:um acht Uhr]'],
            ['bis', '-e kadar', '[a:bis morgen]'],
          ],
          { deCols: [0, 2] },
        ),
      ),
      sec(
        'Dativ isteyen edatlar',
        table(
          ['edat', 'Türkçe', 'örnek'],
          [
            ['aus', '-den (içinden)', '[d:aus der Türkei]'],
            ['bei', '-de, yanında', '[d:bei meinen Eltern]'],
            ['mit', 'ile', '[d:mit dem Bus]'],
            ['nach', '-e (şehir, ülke); -den sonra', '[d:nach Berlin], [d:nach dem Essen]'],
            ['seit', '-den beri', '[d:seit einem Jahr]'],
            ['von', '-den; -in', '[d:von meiner Tochter]'],
            ['zu', '-e (kişi, yer)', '[d:zum Arzt]'],
            ['gegenüber', 'karşısında', '[d:gegenüber der Post]'],
          ],
          { deCols: [0, 2] },
        ),
        tip('Ezber için şarkı gibi tekrar et: **aus – bei – mit – nach – seit – von – zu**: hepsi Dativ.'),
      ),
      sec(
        'İkili edatlar: Wo? mu, Wohin? mu?',
        p('Dokuz edat iki hâlle de kullanılır: `in, an, auf, über, unter, vor, hinter, neben, zwischen`. **Nerede?** (hareket yok) → Dativ. **Nereye?** (bir yere hareket) → Akkusativ.'),
        cmp(
          {
            title: '`Wo?` → Dativ',
            ex: [
              ['[s:Ich] [v:bin] [d:in der Küche].', 'Mutfaktayım.'],
              ['[s:Das Buch] [v:liegt] [d:auf dem Tisch].', 'Kitap masanın üstünde.'],
            ],
          },
          {
            title: '`Wohin?` → Akkusativ',
            ex: [
              ['[s:Ich] [v:gehe] [a:in die Küche].', 'Mutfağa gidiyorum.'],
              ['[s:Ich] [v:lege] [a:das Buch] [a:auf den Tisch].', 'Kitabı masanın üstüne koyuyorum.'],
            ],
          },
        ),
        tip('Türkçe ek yardım eder: **-de** (nerede?) → Dativ, **-e** (nereye?) → Akkusativ. Ayrıntılar **Yer ve yön edatları** konusunda.'),
      ),
      sec(
        'Genitiv isteyen edatlar',
        list('`wegen` (… yüzünden): `wegen des Regens`', '`trotz` (… rağmen): `trotz des Regens`', '`während` (… sırasında): `während des Essens`', '`statt` (… yerine): `statt eines Briefes`'),
        warn('Konuşmada bunlardan sonra çoğu zaman Dativ duyarsın: `wegen dem Wetter`. Yazarken Genitiv kullan.'),
      ),
      sec(
        'Kısaltmalar',
        table(
          ['edat + artikel', 'kısa', 'örnek'],
          [
            ['in dem', 'im', 'im Garten'],
            ['in das', 'ins', 'ins Kino'],
            ['an dem', 'am', 'am Montag'],
            ['an das', 'ans', 'ans Fenster'],
            ['zu dem', 'zum', 'zum Arzt'],
            ['zu der', 'zur', 'zur Schule'],
            ['bei dem', 'beim', 'beim Arzt'],
            ['von dem', 'vom', 'vom Bahnhof'],
          ],
          { deCols: [0, 1, 2] },
        ),
        rule('Kısaltma çoğu zaman **kullanılır**: `Ich gehe zum Arzt.` Uzun biçim (`zu dem Arzt`) sadece "**o** doktor" diye vurgulayınca söylenir.'),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich fahre mit den Zug.', '[s:Ich] [v:fahre] [d:mit dem Zug].', '`mit` + Dativ.'],
          ['Das ist für dir.', '[s:Das] [v:ist] [a:für dich].', '`für` + Akkusativ.'],
          ['Ich gehe in der Küche.', '[s:Ich] [v:gehe] [a:in die Küche].', 'Hareket var (nereye?) → Akkusativ.'],
          ['Ich komme von der Türkei.', '[s:Ich] [v:komme] [d:aus der Türkei].', 'Ülkeden, şehirden gelmek: `aus`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'edat-yer', why: 'Yer ve yön: `in, nach, zu, bei`.' },
      { id: 'edat-zaman', why: 'Zaman: `am, um, im, seit, vor`.' },
      { id: 'akkusativ', why: 'Akkusativ ayrıntılı.' },
      { id: 'dativ', why: 'Dativ ayrıntılı.' },
      { id: 'genitiv', why: 'Genitiv ve `wegen, trotz`.' },
    ],
    lessons: ['a1-praep', 'a2-dativ-praep', 'a2-akk-praep', 'a2-wechsel', 'b1p-fehler-praep', 'b2-praep-genitiv'],
    known: ['Briefes', 'gegenüber', 'ans'],
    keywords: ['Präpositionen', 'edat', 'mit', 'für', 'Wechselpräpositionen', 'im', 'zum', 'wegen'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'edat-yer',
    cat: 'edat',
    level: 'A2',
    title: 'Yer ve yön edatları: in, nach, zu, bei, aus',
    de: 'Lokale Präpositionen',
    short: 'Nerede? Nereye? Nereden? Şehre nach, kişiye zu, binaya in; evde zu Hause, eve nach Hause.',
    key: [
      '**Nereye?** Şehir ve ülke: `nach Berlin`. Kişi ve yer: `zum Arzt`. İçine: `ins Kino`. Eve: `nach Hause`.',
      '**Nerede?** `in Berlin` – `beim Arzt` – `im Kino` – evde: `zu Hause`.',
      '**Nereden?** `aus Berlin` (içinden) – `vom Arzt` (yanından).',
      '`legen, stellen, setzen, hängen` (koymak) → Akkusativ; `liegen, stehen, sitzen, hängen` (durmak) → Dativ.',
    ],
    sections: [
      sec(
        'Üç soru: wo? wohin? woher?',
        table(
          ['', 'Wo? (nerede?)', 'Wohin? (nereye?)', 'Woher? (nereden?)'],
          [
            ['şehir, ülke', 'in Berlin', 'nach Berlin', 'aus Berlin'],
            ['kişi, doktor', 'beim Arzt', 'zum Arzt', 'vom Arzt'],
            ['bina, oda', 'im Kino', 'ins Kino', 'aus dem Kino'],
            ['ev', 'zu Hause', 'nach Hause', 'von zu Hause'],
            ['artikelli ülke', 'in der Türkei', 'in die Türkei', 'aus der Türkei'],
          ],
          { deCols: [1, 2, 3] },
        ),
        tip('Türkçe ekleri düşün: **-de** → wo, **-e** → wohin, **-den** → woher.'),
      ),
      sec(
        'Nereye: nach, zu, in',
        cmp(
          { title: '`nach`: şehir, ülke, ev', ex: [['[s:Ich] [v:fahre] [t:nach Berlin].', 'Berlin\'e gidiyorum.'], ['[s:Ich] [v:gehe] [t:nach Hause].', 'Eve gidiyorum.']] },
          { title: '`zu`: kişiler ve yerler', ex: [['[s:Ich] [v:gehe] [t:zum Arzt].', 'Doktora gidiyorum.'], ['[s:Ich] [v:gehe] [t:zu meiner Freundin].', 'Arkadaşıma gidiyorum.']] },
          { title: '`in` + Akkusativ: içine; artikelli ülkeler', ex: [['[s:Ich] [v:gehe] [t:ins Kino].', 'Sinemaya gidiyorum.'], ['[s:Wir] [v:fahren] [t:in die Türkei].', 'Türkiye\'ye gidiyoruz.']] },
        ),
        rule('Türkiye artikellidir (`die Türkei`): `in die Türkei` (Türkiye\'ye), `in der Türkei` (Türkiye\'de), `aus der Türkei` (Türkiye\'den). Almanya artikelsizdir: `nach Deutschland`, `in Deutschland`.'),
      ),
      sec(
        'zu Hause – nach Hause',
        cmp(
          { title: '`zu Hause` = evde (nerede?)', ex: [['[s:Ich] [v:bin] [t:zu Hause].', 'Evdeyim.']] },
          { title: '`nach Hause` = eve (nereye?)', ex: [['[s:Ich] [v:gehe] [t:nach Hause].', 'Eve gidiyorum.']] },
        ),
        warn('En sık karışan ikili! "Evdeyim" = `Ich bin zu Hause`. "Eve gidiyorum" = `Ich gehe nach Hause`.'),
      ),
      sec(
        'İkili edatlar: Dativ mi, Akkusativ mi?',
        p('`in, an, auf, über, unter, vor, hinter, neben, zwischen`: hareket yoksa (**nerede?**) Dativ, bir yere hareket varsa (**nereye?**) Akkusativ.'),
        table(
          ['edat', 'Türkçe', 'Wo? + Dativ', 'Wohin? + Akkusativ'],
          [
            ['in', 'içinde / içine', 'in der Küche', 'in die Küche'],
            ['an', 'kenarında, duvarda', 'an der Wand', 'an die Wand'],
            ['auf', 'üstünde (yüzeyde)', 'auf dem Tisch', 'auf den Tisch'],
            ['unter', 'altında', 'unter dem Bett', 'unter das Bett'],
            ['über', 'üstünde (havada)', 'über dem Tisch', 'über den Tisch'],
            ['vor', 'önünde', 'vor dem Haus', 'vor das Haus'],
            ['hinter', 'arkasında', 'hinter dem Haus', 'hinter das Haus'],
            ['neben', 'yanında', 'neben der Post', 'neben die Post'],
            ['zwischen', 'arasında', 'zwischen den Häusern', 'zwischen die Häuser'],
          ],
          { deCols: [0, 2, 3] },
        ),
        rule('`an`: dikey yüzey ve kenar (duvar, pencere, deniz kenarı). `auf`: yatay yüzey (masa, yer). `über`: dokunmadan üstünde.'),
      ),
      sec(
        'liegen – legen, stehen – stellen …',
        p('Türkçede hepsi "koymak" ya da "durmak"tır. Almancada şekle göre ayrılır: **yatık** `liegen / legen`, **dik** `stehen / stellen`, **oturur** `sitzen / setzen`, **asılı** `hängen`.'),
        ex(
          ['[s:Das Buch] [v:liegt] [d:auf dem Tisch].', 'Kitap masanın üstünde duruyor.', 'durum → Dativ'],
          ['[s:Ich] [v:lege] [a:das Buch] [a:auf den Tisch].', 'Kitabı masanın üstüne koyuyorum.', 'hareket → Akkusativ'],
          ['[s:Die Flasche] [v:steht] [d:im Kühlschrank].', 'Şişe buzdolabında duruyor.'],
          ['[s:Ich] [v:stelle] [a:die Flasche] [a:in den Kühlschrank].', 'Şişeyi buzdolabına koyuyorum.'],
          ['[s:Das Bild] [v:hängt] [d:an der Wand].', 'Resim duvarda asılı.'],
          ['[s:Ich] [v:hänge] [a:das Bild] [a:an die Wand].', 'Resmi duvara asıyorum.'],
        ),
        rule('`liegen, stehen, sitzen, hängen` = durmak → **Dativ**. `legen, stellen, setzen, hängen` = koymak → **Akkusativ**.'),
      ),
      sec(
        'Nereden: aus mı, von mu?',
        cmp(
          { title: '`aus` = içinden (şehir, ülke, bina)', ex: [['[s:Ich] [v:komme] [t:aus der Türkei].', 'Türkiye\'denim.'], ['[s:Er] [v:kommt] [t:aus dem Haus].', 'Evden çıkıyor.']] },
          { title: '`von` = yanından (kişi, yer)', ex: [['[s:Ich] [v:komme] [t:vom Arzt].', 'Doktordan geliyorum.'], ['[s:Ich] [v:komme] [t:von meiner Freundin].', 'Arkadaşımın yanından geliyorum.']] },
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich fahre nach die Türkei.', '[s:Ich] [v:fahre] [t:in die Türkei].', 'Artikelli ülke: `in die`.'],
          ['Ich gehe zu Hause.', '[s:Ich] [v:gehe] [t:nach Hause].', 'Eve **gitmek** = `nach Hause`.'],
          ['Ich gehe nach dem Arzt.', '[s:Ich] [v:gehe] [t:zum Arzt].', 'Kişiye ve yere: `zu`.'],
          ['Ich lege das Buch auf dem Tisch.', '[s:Ich] [v:lege] [a:das Buch] [a:auf den Tisch].', 'Hareket (koymak) → Akkusativ.'],
          ['Das Buch liegt auf den Tisch.', '[s:Das Buch] [v:liegt] [d:auf dem Tisch].', 'Durum (nerede?) → Dativ.'],
        ),
      ),
    ],
    confuse: [
      { id: 'edat-hal', why: 'Bütün edatlar ve hâlleri.' },
      { id: 'w-sorulari', why: '`wo, wohin, woher`: soru kelimeleri.' },
      { id: 'dativ', why: 'Durum → Dativ.' },
      { id: 'akkusativ', why: 'Hareket → Akkusativ.' },
    ],
    lessons: ['a1-wo-ist', 'a1-praep', 'a1-orte', 'a1-weg', 'a2-wechsel', 'a2-dativ-praep'],
    known: ['Häusern'],
    keywords: ['lokale Präpositionen', 'yer', 'yön', 'nach', 'zu', 'zu Hause', 'nach Hause', 'liegen legen', 'Wechselpräpositionen'],
  },

  // ---------------------------------------------------------------------------
  {
    id: 'edat-zaman',
    cat: 'edat',
    level: 'A2',
    title: 'Zaman edatları: um, am, im, seit, vor',
    de: 'Temporale Präpositionen',
    short: 'Saat: um. Gün: am. Ay, mevsim: im. … önce: vor. …dır: seit. … sonra: in.',
    key: [
      '**um** + saat: `um acht Uhr`. **am** + gün, günün bölümü: `am Montag`, `am Abend`. **im** + ay, mevsim: `im Januar`, `im Sommer`.',
      '`vor` = **… önce**: `vor zwei Jahren`. `seit` = **…dır, …den beri**: `seit zwei Jahren`.',
      '`in` = **… sonra** (gelecek): `in zwei Tagen`. `nach` = **-den sonra**: `nach dem Essen`.',
      'Yıl için edat gerekmez: `2020` ya da `im Jahr 2020`.',
    ],
    sections: [
      sec(
        'Ne zaman? um, am, im',
        table(
          ['edat', 'ne için?', 'örnek'],
          [
            ['um', 'saat', 'um acht Uhr, um Mitternacht'],
            ['am', 'günler, tarih, günün bölümleri', 'am Montag, am 3. Mai, am Morgen, am Abend, am Wochenende'],
            ['im', 'aylar, mevsimler', 'im Januar, im Sommer'],
            ['in der', 'gece (istisna)', 'in der Nacht'],
            ['(edat yok)', 'yıl', '2020, im Jahr 2020'],
          ],
          { deCols: [2] },
        ),
        tip('Hatırlama yolu: küçük zaman (saat) → **um**; orta (gün) → **am**; büyük (ay, mevsim) → **im**.'),
        warn('"Gece" istisnadır: `in der Nacht`. Ama `am Morgen, am Mittag, am Abend`.'),
        ex(['[t:Am Montag] [v:gehe] [s:ich] [t:um neun Uhr] [t:zum Arzt].', 'Pazartesi saat dokuzda doktora gidiyorum.'], ['[t:Im Sommer] [v:fahren] [s:wir] [t:in die Türkei].', 'Yazın Türkiye\'ye gidiyoruz.']),
      ),
      sec(
        'Geçmiş ve şimdi: vor, seit',
        cmp(
          { title: '`vor` = … önce (bitti)', ex: [['[t:Vor zwei Jahren] [v:bin] [s:ich] [t:nach Deutschland] [v:gekommen].', 'İki yıl önce Almanya\'ya geldim.']] },
          { title: '`seit` = …dır, …den beri (sürüyor)', ex: [['[s:Ich] [v:wohne] [t:seit zwei Jahren] [t:in Deutschland].', 'İki yıldır Almanya\'da oturuyorum.']] },
        ),
        rule('`seit` ile fiil çoğu zaman **Präsens** olur: iş hâlâ sürüyor.'),
      ),
      sec(
        'Gelecek: in, ab, bis',
        list(
          '`in` = … sonra (şimdiden itibaren): `[t:In zwei Tagen] [v:fahre] [s:ich] [t:in Urlaub].` (İki gün sonra tatile gidiyorum.)',
          '`ab` = -den itibaren: `ab Montag` (pazartesiden itibaren)',
          '`bis` = -e kadar: `bis Freitag`, `bis morgen`',
          '`von … bis` = -den -e kadar: `von neun bis fünf Uhr`',
        ),
        warn('`in zwei Tagen` = (bugünden) iki gün **sonra**. `nach zwei Tagen` = (geçmişte anlatırken) iki gün sonra. Gelecek için `in` kullan.'),
      ),
      sec(
        'Önce ve sonra: vor, nach',
        ex(
          ['[t:Vor dem Essen] [v:wasche] [s:ich] [d:mir] [a:die Hände].', 'Yemekten önce ellerimi yıkarım.'],
          ['[t:Nach dem Essen] [v:trinken] [s:wir] [a:Tee].', 'Yemekten sonra çay içeriz.'],
          ['[t:Nach der Arbeit] [v:gehe] [s:ich] [t:einkaufen].', 'İşten sonra alışverişe giderim.'],
        ),
      ),
      sec(
        'Ne kadar süre? für ve edatsız',
        p('Bir planın süresi için `für`; genel süre için çoğu zaman edat gerekmez.'),
        ex(
          ['[s:Ich] [v:fahre] [t:für eine Woche] [t:in die Türkei].', 'Bir haftalığına Türkiye\'ye gidiyorum.'],
          ['[s:Ich] [v:habe] [t:zwei Stunden] [v:gewartet].', 'İki saat bekledim.'],
          ['[s:Der Kurs] [v:dauert] [t:drei Monate].', 'Kurs üç ay sürüyor.'],
        ),
      ),
      sec(
        'Sık yapılan hatalar',
        wrong(
          ['Ich komme am acht Uhr.', '[s:Ich] [v:komme] [t:um acht Uhr].', 'Saat için `um`.'],
          ['Im Montag habe ich frei.', '[t:Am Montag] [v:habe] [s:ich] [t:frei].', 'Günler için `am`.'],
          ['Ich bin in 2020 nach Deutschland gekommen.', '[t:Im Jahr 2020] [v:bin] [s:ich] [t:nach Deutschland] [v:gekommen].', 'Yıl için `in` kullanılmaz: ya sadece `2020`, ya `im Jahr 2020`.'],
          ['Ich wohne hier vor fünf Jahren.', '[s:Ich] [v:wohne] [t:seit fünf Jahren] [t:hier].', '"…dır" = `seit`.'],
          ['Nach zwei Tagen fahre ich nach Berlin.', '[t:In zwei Tagen] [v:fahre] [s:ich] [t:nach Berlin].', 'Gelecek için "… sonra" = `in`.'],
        ),
      ),
    ],
    confuse: [
      { id: 'edat-hal', why: 'Bütün edatlar ve hâlleri.' },
      { id: 'prasens', why: '`seit` ile Präsens.' },
      { id: 'saat-tarih', why: 'Saat, gün ve tarih söylemek.' },
    ],
    lessons: ['a1-termin', 'a1-tage', 'a1-monate', 'a1-uhrzeit', 'a2-zeit-praep'],
    known: ['Mitternacht', 'gewartet'],
    keywords: ['temporale Präpositionen', 'zaman edatları', 'um', 'am', 'im', 'seit', 'vor', 'ab', 'bis'],
  },
];
