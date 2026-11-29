// B2 – B2’ye doğru.
// Fertige Kapitel liegen in eigenen Dateien (ch1.ts …); die übrigen sind gegliedert und als "Hazırlanıyor" markiert.
import type { ChapterDef, LevelDef, PlannedLesson } from '../../types';
import { planned as P } from '../../build';
import { B2_CH1 } from './ch1';
import { B2_CH2 } from './ch2';
import { B2_CH3 } from './ch3';
import { B2_CH4 } from './ch4';
import { B2_CH5 } from './ch5';
import { B2_CH6 } from './ch6';
import { B2_CH7 } from './ch7';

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
    B2_CH2,
    B2_CH3,
    B2_CH4,
    B2_CH5,
    B2_CH6,
    B2_CH7,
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
