// A2 – Günlük hayatta rahatlamak.
// Fertige Kapitel liegen in eigenen Dateien (ch1.ts …); die übrigen sind gegliedert und als "Hazırlanıyor" markiert.
import type { ChapterDef, LevelDef, PlannedLesson } from '../../types';
import { planned as P } from '../../build';
import { A2_CH1 } from './ch1';

function ch(id: string, title: string, description: string, topics: [string, string, PlannedLesson[]][]): ChapterDef {
  return { id, title, description, topics: topics.map(([tid, ttitle, lessons]) => ({ id: tid, title: ttitle, lessons })) };
}

export const A2: LevelDef = {
  id: 'a2',
  code: 'A2',
  title: 'A2 – Günlük hayatta rahatlamak',
  description: 'Geçmişi anlatmak, doktor, resmî daireler, banka, iş ve ev. Akkusativ, Dativ, edatlar ve yan cümleler.',
  optionCount: 4,
  chapters: [
    A2_CH1,
    ch('a2-2', 'Ayrılabilen ve dönüşlü fiiller', 'Günlük rutini anlatmak için önemli fiiller.', [
      ['a2-2-1', 'Fiil türleri', [
        P('a2-trennbar', 'Ayrılabilen fiiller', '`aufstehen`, `einkaufen` gibi iki parçalı fiilleri öğreneceksin.', ['`Ich stehe um 7 Uhr auf.`', 'Ön ek cümlenin sonuna gider.']),
        P('a2-reflexiv', 'Dönüşlü fiiller', '`sich waschen`, `sich freuen` gibi fiilleri öğreneceksin.', ['`Ich wasche mich.` = Yıkanıyorum.']),
        P('a2-tagesablauf', 'Günümü anlatıyorum', 'Bir günü baştan sona anlatmayı öğreneceksin.'),
      ]],
    ]),
    ch('a2-3', 'Akkusativ ve Dativ', 'Almancanın hâlleri: kime, neyi?', [
      ['a2-3-1', 'Hâller', [
        P('a2-akkusativ', 'Akkusativ: den, einen', 'Bir şeyi “-i hâli” ile kullanmayı öğreneceksin.', ['`Ich kaufe einen Apfel.`', 'Sadece der → den değişir.']),
        P('a2-dativ', 'Dativ: dem, der, einem', '“-e hâli” ile kullanmayı öğreneceksin.', ['`Ich gebe dem Kind Wasser.`']),
        P('a2-pronomen', 'mich, mir, dich, dir', 'Kişi zamirlerinin hâllerini öğreneceksin.'),
        P('a2-possessiv', 'meinen, meinem …', 'İyelik kelimelerinin hâllerini öğreneceksin.'),
      ]],
    ]),
    ch('a2-4', 'Edatlar', 'mit, bei, für, in, auf … Nerede? Nereye? Ne zaman?', [
      ['a2-4-1', 'Edatlar', [
        P('a2-dativ-praep', 'mit, bei, nach, von, zu', 'Dativ ile kullanılan edatları öğreneceksin.', ['`mit dem Bus` = otobüsle']),
        P('a2-akk-praep', 'für, ohne, durch, gegen', 'Akkusativ ile kullanılan edatları öğreneceksin.'),
        P('a2-wechsel', 'in, an, auf: Wo? Wohin?', 'Yer bildiren edatları öğreneceksin.'),
        P('a2-zeit-praep', 'am, um, im, seit, vor', 'Zaman bildiren edatları öğreneceksin.'),
      ]],
    ]),
    ch('a2-5', 'Cümleleri bağlamak', 'çünkü, -dığını, eğer … Daha uzun cümleler.', [
      ['a2-5-1', 'Bağlaçlar', [
        P('a2-denn', 'und, aber, oder, denn', 'İki cümleyi bağlamayı öğreneceksin.'),
        P('a2-weil', 'weil: çünkü', 'Sebep söylemeyi ve fiilin sona gitmesini öğreneceksin.', ['`…, weil ich krank bin.`']),
        P('a2-dass', 'dass: -dığını', '“Biliyorum ki …” gibi cümleler kurmayı öğreneceksin.'),
        P('a2-wenn', 'wenn: -ırsa / -dığında', 'Koşul cümlelerini öğreneceksin.'),
      ]],
    ]),
    ch('a2-6', 'Doktor ve sağlık', 'Randevu, şikâyetler, eczane, hastalık bildirimi.', [
      ['a2-6-1', 'Sağlık', [
        P('a2-arzttermin', 'Doktordan randevu almak', 'Randevu almayı ve değiştirmeyi öğreneceksin.'),
        P('a2-beschwerden', 'Şikâyetlerini anlatmak', 'Ağrını ve hastalığını anlatmayı öğreneceksin.'),
        P('a2-apotheke', 'İlaç ve prospektüs', 'İlaç kutusundaki bilgileri anlamayı öğreneceksin.'),
        P('a2-krankmeldung', 'İşe hastalık bildirmek', 'İşe hasta olduğunu bildirmeyi öğreneceksin.'),
      ]],
    ]),
    ch('a2-7', 'Resmî işler ve banka', 'Belediye, banka, resmî mektuplar, sözleşmeler.', [
      ['a2-7-1', 'Resmî işler', [
        P('a2-amt', 'Belediyede (Anmeldung)', 'Belediyede adres kaydı yaptırmayı öğreneceksin.'),
        P('a2-bank', 'Bankada', 'Hesap, havale ve kartla ilgili kelimeleri öğreneceksin.'),
        P('a2-brief-amt', 'Resmî mektubu anlamak', 'Resmî bir mektubun önemli kısımlarını bulmayı öğreneceksin.'),
        P('a2-vertrag', 'Basit sözleşmeler', 'Bir sözleşmedeki en önemli bilgileri anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('a2-8', 'İş hayatı', 'İş aramak, iş arkadaşları, vardiya.', [
      ['a2-8-1', 'İş', [
        P('a2-job', 'İş aramak', 'İş ilanlarını anlamayı öğreneceksin.'),
        P('a2-kollegen', 'İş arkadaşlarıyla', 'İşte kısa konuşmaları anlamayı öğreneceksin.'),
        P('a2-schicht', 'Vardiya ve çalışma saatleri', 'Çalışma planını okumayı öğreneceksin.'),
      ]],
    ]),
    ch('a2-9', 'Ev ve kira', 'Ev aramak, kira, evde sorunlar.', [
      ['a2-9-1', 'Ev', [
        P('a2-wohnungssuche', 'Ev ilanlarını anlamak', 'Kısaltmalarla dolu ev ilanlarını okumayı öğreneceksin.'),
        P('a2-miete', 'Kira ve aidat', 'Kira, Nebenkosten ve Kaution kelimelerini öğreneceksin.'),
        P('a2-probleme-wohnung', 'Evde sorun var', 'Kapıcıya veya ev sahibine bir sorunu bildirmeyi öğreneceksin.'),
      ]],
    ]),
    ch('a2-10', 'İletişim', 'Telefon, mesaj, e-posta.', [
      ['a2-10-1', 'İletişim', [
        P('a2-telefon', 'Telefonda', 'Telefon konuşmalarının yazılı örneklerini anlamayı öğreneceksin.'),
        P('a2-whatsapp', 'Mesajlar ve WhatsApp', 'Kısa mesajları okumayı ve yazmayı öğreneceksin.'),
        P('a2-email', 'Kısa e-posta', 'Kısa ve kibar bir e-posta yazmayı öğreneceksin.'),
      ]],
    ]),
    ch('a2-11', 'Boş zaman ve duygular', 'Hobiler, duygular, seyahat, sorunlar.', [
      ['a2-11-1', 'Hayat', [
        P('a2-freizeit', 'Hobiler', 'Boş zamanını anlatmayı öğreneceksin.'),
        P('a2-gefuehle', 'Duygular', 'Nasıl hissettiğini anlatmayı öğreneceksin.'),
        P('a2-reisen', 'Seyahat', 'Yolculuk ve tatil kelimelerini öğreneceksin.'),
        P('a2-probleme', 'Sorunları anlatmak', 'Bir sorunu açıklamayı ve yardım istemeyi öğreneceksin.'),
      ]],
    ]),
  ],
};
