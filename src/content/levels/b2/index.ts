// B2 – B2’ye doğru.
// Fertige Kapitel liegen in eigenen Dateien (ch1.ts …); die übrigen sind gegliedert und als "Hazırlanıyor" markiert.
import type { ChapterDef, LevelDef, PlannedLesson } from '../../types';
import { planned as P } from '../../build';
import { B2_CH1 } from './ch1';

function ch(id: string, title: string, description: string, topics: [string, string, PlannedLesson[]][]): ChapterDef {
  return { id, title, description, topics: topics.map(([tid, ttitle, lessons]) => ({ id: tid, title: ttitle, lessons })) };
}

export const B2: LevelDef = {
  id: 'b2',
  code: 'B2',
  title: 'B2’ye doğru',
  description: 'Uzun vadeli hedef: karmaşık cümleler, resmî dil, toplumsal konular, haberler, argümanlar, özetler ve dilin incelikleri.',
  optionCount: 4,
  chapters: [
    B2_CH1,
    ch('b2-2', 'Resmî dil', 'Resmî yazılardaki isim ağırlıklı üslup ve tipik yapılar.', [
      ['b2-2-1', 'İsimlerle anlatım', [
        P('b2-nominalstil', 'İsim ağırlıklı üslup', 'Resmî metinlerdeki isim ağırlıklı yapıları anlamayı öğreneceksin.'),
        P('b2-nomen-verb', 'Kalıp ifadeler: einen Antrag stellen', 'Resmî yazılarda sık geçen isim + fiil kalıplarını öğreneceksin.'),
        P('b2-praep-genitiv', 'aufgrund, außerhalb, statt', 'Resmî yazılarda sık geçen Genitiv edatlarını öğreneceksin.'),
      ]],
      ['b2-2-2', 'Resmî yazılarda fiiller', [
        P('b2-passiv-ersatz', 'ist zu tun, lässt sich, -bar', '“Yapılmalı” ve “yapılabilir” anlamındaki resmî yapıları öğreneceksin.'),
        P('b2-partizip', 'Sıfat gibi fiiller: die geschlossene Tür', 'Sıfat gibi kullanılan fiilleri ve uzun isim gruplarını anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('b2-3', 'Konjunktiv ve tahmin', 'Geçmişe dair pişmanlık, aktarılan sözler ve tahminler.', [
      ['b2-3-1', 'Konjunktiv', [
        P('b2-konj2-vergangenheit', 'Keşke yapsaydım: hätte gemacht', 'Geçmişle ilgili dilekleri ve pişmanlıkları anlatmayı öğreneceksin.'),
        P('b2-konjunktiv', 'Aktarılan söz: Konjunktiv I', 'Haberlerde başkasının sözlerinin nasıl aktarıldığını anlamayı öğreneceksin.'),
        P('b2-vermutung', 'Tahmin etmek: wird wohl, dürfte', 'Bir şeyi tahmin ettiğini ve emin olmadığını söylemeyi öğreneceksin.'),
      ]],
    ]),
    ch('b2-4', 'Çalışma hayatı ve ekonomi', 'İş dünyası, iş başvurusu ve ekonomi haberleri.', [
      ['b2-4-1', 'İş ve ekonomi', [
        P('b2-arbeitswelt', 'Çalışma dünyası', 'Çalışma koşulları ve mesleki eğitimle ilgili metinleri anlamayı öğreneceksin.'),
        P('b2-bewerbung', 'İş başvurusu yazmak', 'Bir iş başvurusu yazısının bölümlerini ve kalıplarını öğreneceksin.'),
        P('b2-wirtschaft', 'Ekonomi dili', 'Ekonomi haberlerindeki önemli kelimeleri öğreneceksin.'),
      ]],
    ]),
    ch('b2-5', 'İnsanlar ve toplum', 'İlişkiler, sağlıklı yaşam ve birlikte yaşamak.', [
      ['b2-5-1', 'İnsanlar', [
        P('b2-beziehungen', 'İlişkiler', 'Aile, arkadaşlık ve güven hakkında konuşmayı öğreneceksin.'),
        P('b2-gesundheit', 'Sağlıklı yaşam', 'Beslenme, hareket, stres ve önleyici muayeneler hakkındaki metinleri anlamayı öğreneceksin.'),
        P('b2-zusammenleben', 'Çeşitlilik ve eşitlik', 'Ön yargı, ayrımcılık ve eşitlik gibi toplumsal kavramları öğreneceksin.'),
      ]],
    ]),
    ch('b2-6', 'Teknoloji ve çevre', 'Dijital hayat, verilerin korunması, çevre ve enerji.', [
      ['b2-6-1', 'Teknoloji ve çevre', [
        P('b2-technik', 'Dijital hayat ve veri koruma', 'Uygulamalar, kişisel veriler ve yapay zekâ hakkındaki metinleri anlamayı öğreneceksin.'),
        P('b2-umwelt', 'Çevre ve iklim', 'Çevre, iklim ve enerji tasarrufu hakkındaki metinleri anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('b2-7', 'Medya ve siyaset dili', 'Haber dilini ve siyasi kelimeleri tarafsız olarak anlamak.', [
      ['b2-7-1', 'Medya ve siyaset', [
        P('b2-nachrichtensprache', 'Haber dili', 'Haber başlıklarını ve haber metinlerinin tipik yapılarını anlamayı öğreneceksin.'),
        P('b2-politik', 'Siyasetin dili', 'Seçim, meclis ve kanun gibi kelimeleri tarafsız bir şekilde öğreneceksin.'),
      ]],
    ]),
    ch('b2-8', 'Tartışma ve özet', 'Yazılı olarak görüş savunmak, tartışmak ve özetlemek.', [
      ['b2-8-1', 'Yazılı tartışma', [
        P('b2-argument', 'Argüman kurmak', 'Bir görüşü gerekçeleri ve örnekleriyle yazmayı öğreneceksin.'),
        P('b2-diskussion', 'Yazılı tartışma', 'Başkalarının görüşlerine kibarca katılmayı ve itiraz etmeyi öğreneceksin.'),
        P('b2-zusammenfassung', 'Özet yazmak', 'Bir metni kısaca özetlemeyi öğreneceksin.'),
      ]],
    ]),
    ch('b2-9', 'Dilin incelikleri ve bağımsız okuma', 'Deyimler, küçük ama önemli kelimeler ve uzun metinleri kendi başına okumak.', [
      ['b2-9-1', 'İncelikler', [
        P('b2-redewendungen', 'Deyimler', 'Sık kullanılan Almanca deyimleri ve anlamlarını öğreneceksin.'),
        P('b2-partikeln', 'Küçük kelimeler: doch, mal, ja', 'Cümleye duygu katan küçük kelimeleri öğreneceksin.'),
        P('b2-lesen', 'Kendi başına okumak', 'Uzun bir metni öğrendiğin bütün yollarla kendi başına anlayacaksın.'),
      ]],
    ]),
  ],
};
