import type { ChapterDef, LevelDef, PlannedLesson } from '../../types';
import { planned as P } from '../../build';
import { A1_CH1 } from './ch1';

function ch(id: string, title: string, description: string, topics: [string, string, PlannedLesson[]][]): ChapterDef {
  return { id, title, description, topics: topics.map(([tid, ttitle, lessons]) => ({ id: tid, title: ttitle, lessons })) };
}

// Bölüm 2 ve sonrası: plan (hazırlanıyor).
const A1_CH2 = ch('a1-2', 'Kişiler ve fiiller', 'Bütün kişi zamirleri, sein ve haben, fiillerin kişiye göre değişmesi (şimdiki zaman).', [
  ['a1-2-1', 'Kişi zamirleri ve sein', [
    P('a1-zamirler', 'Bütün kişiler: ich, du, er, sie, es, wir, ihr, sie, Sie', 'Bütün kişi zamirlerini ve `sein` fiilinin bütün hallerini öğreneceksin.', ['der → er, die → sie, das → es', 'bin, bist, ist, sind, seid, sind']),
  ]],
  ['a1-2-2', 'Fiiller kişiye göre değişir', [
    P('a1-fiil-ich-du', 'Ich arbeite – du arbeitest', 'Fiilin `ich` ve `du` ile nasıl değiştiğini öğreneceksin.', ['ich → -e, du → -st']),
    P('a1-fiil-er', 'er, sie, es: Er arbeitet.', '`er`, `sie`, `es` ile fiilin sonunu öğreneceksin.', ['er/sie/es → -t']),
    P('a1-fiil-wir', 'wir, ihr, sie: Wir arbeiten.', 'Çoğul kişilerle fiili öğreneceksin.', ['wir → -en, ihr → -t, sie/Sie → -en']),
    P('a1-haben', 'haben – sahip olmak', '“Benim … var” demeyi öğreneceksin.', ['ich habe, du hast, er hat …']),
  ]],
]);

const A1_CH3 = ch('a1-3', 'Sorular ve olumsuzluk', 'Soru sormak ve “hayır / değil” demek.', [
  ['a1-3-1', 'Sorular', [
    P('a1-w-fragen', 'Soru kelimeleri: wer, was, wo, wie, wann', 'Soru kelimeleriyle soru sormayı öğreneceksin.', ['Soru kelimesi + fiil + kişi: `Wo wohnst du?`']),
    P('a1-ja-nein', 'Evet / hayır soruları', 'Fiille başlayan soruları öğreneceksin.', ['`Kommst du aus der Türkei?` – `Ja.` / `Nein.`']),
  ]],
  ['a1-3-2', 'Olumsuzluk', [P('a1-nicht-kein', 'nicht ve kein', '“değil” ve “yok” demenin iki yolunu öğreneceksin.', ['`Ich bin nicht müde.`', '`Ich habe kein Auto.`'])]],
]);

const A1_CH4 = ch('a1-4', 'Aile ve ev', 'Ailemi ve evimi anlatıyorum. İyelik kelimeleri ve çoğul.', [
  ['a1-4-1', 'Ailem', [
    P('a1-possessiv', 'mein, dein, sein, ihr', '“benim, senin, onun” demeyi öğreneceksin.'),
    P('a1-familie', 'Ailemi anlatıyorum', 'Evli, bekâr, çocuklar ve torunlar hakkında konuşmayı öğreneceksin.'),
  ]],
  ['a1-4-2', 'Evim', [
    P('a1-wohnung', 'Evimdeki odalar', 'Mutfak, banyo, yatak odası gibi kelimeleri öğreneceksin.'),
    P('a1-plural', 'Tekil ve çoğul', 'İsimlerin çoğul hallerini öğreneceksin.'),
    P('a1-wo-ist', 'Nerede? hier, da, links, rechts', 'Bir şeyin yerini söylemeyi öğreneceksin.'),
  ]],
]);

const A1_CH5 = ch('a1-5', 'Yemek ve alışveriş', 'İstemek, fiyat sormak, markette ve fırında.', [
  ['a1-5-1', 'İstemek', [
    P('a1-moechte', 'Ich möchte …', 'Kibarca bir şey istemeyi öğreneceksin.'),
    P('a1-akkusativ', 'einen, eine, ein', 'Bir şeyi isterken artikelin nasıl değiştiğini öğreneceksin (Akkusativ’e ilk bakış).'),
  ]],
  ['a1-5-2', 'Alışveriş', [
    P('a1-preise', 'Was kostet …? – Fiyatlar', 'Fiyat sormayı ve Euro/Cent okumayı öğreneceksin.'),
    P('a1-mengen', 'Kilo, Liter, Packung', 'Miktarları söylemeyi öğreneceksin.'),
    P('a1-einkaufen', 'Markette ve fırında', 'Alışverişteki kısa konuşmaları öğreneceksin.'),
  ]],
]);

const A1_CH6 = ch('a1-6', 'Zaman', 'Saat, günler, aylar ve randevular.', [
  ['a1-6-1', 'Saat ve tarih', [
    P('a1-uhrzeit', 'Saat kaç?', 'Saati okumayı ve söylemeyi öğreneceksin.'),
    P('a1-tage', 'Haftanın günleri', 'Günlerin adlarını ve `am Montag` gibi ifadeleri öğreneceksin.'),
    P('a1-monate', 'Aylar ve mevsimler', 'Ayların ve mevsimlerin adlarını öğreneceksin.'),
    P('a1-termin', 'Randevu', '`um 10 Uhr`, `am Freitag` gibi zaman ifadeleriyle randevu anlamayı öğreneceksin.'),
  ]],
]);

const A1_CH7 = ch('a1-7', 'Günlük hayat', 'Günüm, sevdiğim şeyler, boş zaman. Fiil ikinci sırada.', [
  ['a1-7-1', 'Günüm', [
    P('a1-tagesablauf', 'Bir günüm', 'Günlük işlerini anlatmayı öğreneceksin.'),
    P('a1-gern', 'gern: sevdiğim şeyler', 'Neyi sevdiğini söylemeyi öğreneceksin.'),
    P('a1-freizeit', 'Boş zaman', 'Hobi ve boş zaman kelimelerini öğreneceksin.'),
    P('a1-satzbau', 'Fiil ikinci sırada', '`Heute arbeite ich.` gibi cümlelerde fiilin yerini öğreneceksin.'),
  ]],
]);

const A1_CH8 = ch('a1-8', 'Şehirde ve yolda', 'Yerler, yol sormak, ulaşım.', [
  ['a1-8-1', 'Şehirde', [
    P('a1-orte', 'Şehirdeki yerler', 'Banka, eczane, istasyon gibi yerleri öğreneceksin.'),
    P('a1-weg', 'Yol sormak', 'Yol sormayı ve tarifi anlamayı öğreneceksin.'),
    P('a1-verkehr', 'Otobüs, tren, bilet', 'Ulaşım ve bilet kelimelerini öğreneceksin.'),
    P('a1-praep', 'in, auf, neben, mit', 'İlk yer edatlarını öğreneceksin.'),
  ]],
]);

const A1_CH9 = ch('a1-9', 'Vücut ve sağlık', 'Vücudumuz, doktorda, eczanede.', [
  ['a1-9-1', 'Sağlık', [
    P('a1-koerper', 'Vücudumuz', 'Vücut bölümlerinin adlarını öğreneceksin.'),
    P('a1-arzt', 'Doktorda', 'Doktordaki kısa konuşmaları anlamayı öğreneceksin.'),
    P('a1-schmerzen', 'Ağrı ve hastalık', '`Ich habe Kopfschmerzen.` gibi cümleleri öğreneceksin.'),
    P('a1-apotheke', 'Eczanede', 'Eczanede ilaç istemeyi öğreneceksin.'),
  ]],
]);

const A1_CH10 = ch('a1-10', 'Giyim', 'Kıyafetler, renkler ve beden.', [
  ['a1-10-1', 'Kıyafetler', [
    P('a1-kleidung', 'Kıyafetler', 'Kıyafet kelimelerini öğreneceksin.'),
    P('a1-kleidung-kaufen', 'Kıyafet almak', '`zu groß`, `zu klein` gibi ifadeleri öğreneceksin.'),
  ]],
]);

const A1_CH11 = ch('a1-11', 'Modal fiiller', 'yapabilmek, zorunda olmak, istemek, izinli olmak.', [
  ['a1-11-1', 'Modal fiiller', [
    P('a1-koennen', 'können – yapabilmek', '`Ich kann …` demeyi öğreneceksin.'),
    P('a1-muessen', 'müssen – zorunda olmak', '`Ich muss …` demeyi öğreneceksin.'),
    P('a1-wollen', 'wollen ve möchten', 'İstemek için iki fiili öğreneceksin.'),
    P('a1-duerfen', 'dürfen – izinli olmak', 'İzin sormayı öğreneceksin.'),
    P('a1-satzklammer', 'İkinci fiil sonda', '`Ich kann heute nicht kommen.` gibi cümlelerde fiilin yerini öğreneceksin.'),
  ]],
]);

const A1_CH12 = ch('a1-12', 'İş ve meslek', 'Meslekler, işim, A1 genel tekrar.', [
  ['a1-12-1', 'İş', [
    P('a1-berufe', 'Meslekler', 'Meslek adlarını öğreneceksin.'),
    P('a1-arbeit', 'İşim', 'Çalışma saatlerini ve iş yerini anlatmayı öğreneceksin.'),
    P('a1-tekrar', 'A1 genel tekrar', 'A1’in en önemli konularını karışık alıştırmalarla tekrar edeceksin.'),
  ]],
]);

export const A1: LevelDef = {
  id: 'a1',
  code: 'A1',
  title: 'A1 Temelleri',
  description: 'Günlük hayatın temel cümleleri: tanışma, aile, ev, alışveriş, saat, günlük işler. Dilbilgisi adım adım.',
  optionCount: 4,
  chapters: [A1_CH1, A1_CH2, A1_CH3, A1_CH4, A1_CH5, A1_CH6, A1_CH7, A1_CH8, A1_CH9, A1_CH10, A1_CH11, A1_CH12],
};
