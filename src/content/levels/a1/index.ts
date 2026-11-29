import type { LevelDef } from '../../types';
import { A1_CH1 } from './ch1';
import { A1_CH2 } from './ch2';
import { A1_CH3 } from './ch3';
import { A1_CH4 } from './ch4';
import { A1_CH5 } from './ch5';
import { A1_CH6 } from './ch6';
import { A1_CH7 } from './ch7';
import { A1_CH8 } from './ch8';
import { A1_CH9 } from './ch9';
import { A1_CH10 } from './ch10';
import { A1_CH11 } from './ch11';
import { A1_CH12 } from './ch12';
import { A1_KELIME } from './kelime';
import { withVocab } from '../../vocab';

export const A1: LevelDef = {
  id: 'a1',
  code: 'A1',
  title: 'A1 Temelleri',
  description: 'Günlük hayatın temel cümleleri: tanışma, aile, ev, alışveriş, saat, günlük işler. Dilbilgisi adım adım.',
  optionCount: 4,
  chapters: [A1_CH1, A1_CH2, A1_CH3, A1_CH4, A1_CH5, A1_CH6, A1_CH7, A1_CH8, A1_CH9, A1_CH10, A1_CH11, A1_CH12].map((ch) => withVocab(ch, A1_KELIME, ['a1-12'])),
};
