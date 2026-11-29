// B1+ – B1’i pekiştirmek.
// Fertige Kapitel liegen in eigenen Dateien (ch1.ts …); die übrigen sind gegliedert und als "Hazırlanıyor" markiert.
import type { ChapterDef, LevelDef, PlannedLesson } from '../../types';
import { planned as P } from '../../build';
import { B1P_CH1 } from './ch1';
import { B1P_CH2 } from './ch2';
import { B1P_CH3 } from './ch3';
import { B1P_CH4 } from './ch4';
import { B1P_CH5 } from './ch5';

function ch(id: string, title: string, description: string, topics: [string, string, PlannedLesson[]][]): ChapterDef {
  return { id, title, description, topics: topics.map(([tid, ttitle, lessons]) => ({ id: tid, title: ttitle, lessons })) };
}

export const B1P: LevelDef = {
  id: 'b1p',
  code: 'B1+',
  title: 'B1’i pekiştirmek',
  description: 'Eksik dilbilgisi parçaları, tekrar, uzun metinler, zor günlük durumlar, hata analizi ve karma görevler.',
  optionCount: 4,
  chapters: [
    B1P_CH1,
    B1P_CH2,
    B1P_CH3,
    B1P_CH4,
    B1P_CH5,
    ch('b1p-6', 'Çok parçalı görevler', 'Birkaç kuralı ve beceriyi aynı anda kullanmak.', [
      ['b1p-6-1', 'Karma görevler', [
        P('b1p-mix1', 'Karma görev: taşınma', 'Ev ilanı, e-posta ve kira sözleşmesiyle ilgili görevleri bir arada çözeceksin.'),
        P('b1p-mix2', 'Karma görev: doktor ve sigorta', 'Randevu, doktor yazısı ve sigorta mektubuyla ilgili görevleri bir arada çözeceksin.'),
      ]],
    ]),
  ],
};
