// B1+ – B1’i pekiştirmek.
// Jedes Kapitel liegt in einer eigenen Datei (ch1.ts … ch6.ts).
import type { LevelDef } from '../../types';
import { B1P_CH1 } from './ch1';
import { B1P_CH2 } from './ch2';
import { B1P_CH3 } from './ch3';
import { B1P_CH4 } from './ch4';
import { B1P_CH5 } from './ch5';
import { B1P_CH6 } from './ch6';
import { B1P_KELIME } from './kelime';
import { withVocab } from '../../vocab';

export const B1P: LevelDef = {
  id: 'b1p',
  code: 'B1+',
  title: 'B1’i pekiştirmek',
  description: 'Eksik dilbilgisi parçaları, tekrar, uzun metinler, zor günlük durumlar, hata analizi ve karma görevler.',
  optionCount: 4,
  chapters: [B1P_CH1, B1P_CH2, B1P_CH3, B1P_CH4, B1P_CH5, B1P_CH6].map((ch) => withVocab(ch, B1P_KELIME)),
};
