// B2 – B2’ye doğru.
// Jedes Kapitel liegt in einer eigenen Datei (ch1.ts … ch9.ts).
import type { LevelDef } from '../../types';
import { B2_CH1 } from './ch1';
import { B2_CH2 } from './ch2';
import { B2_CH3 } from './ch3';
import { B2_CH4 } from './ch4';
import { B2_CH5 } from './ch5';
import { B2_CH6 } from './ch6';
import { B2_CH7 } from './ch7';
import { B2_CH8 } from './ch8';
import { B2_CH9 } from './ch9';
import { B2_KELIME } from './kelime';
import { withVocab } from '../../vocab';

export const B2: LevelDef = {
  id: 'b2',
  code: 'B2',
  title: 'B2’ye doğru',
  description: 'Uzun vadeli hedef: karmaşık cümleler, resmî dil, toplumsal konular, haberler, argümanlar, özetler ve dilin incelikleri.',
  optionCount: 4,
  chapters: [B2_CH1, B2_CH2, B2_CH3, B2_CH4, B2_CH5, B2_CH6, B2_CH7, B2_CH8, B2_CH9].map((ch) => withVocab(ch, B2_KELIME)),
};
