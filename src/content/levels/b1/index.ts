// B1 – Bağımsız iletişim.
// Jedes Kapitel liegt in einer eigenen Datei (ch1.ts … ch12.ts).
import type { LevelDef } from '../../types';
import { B1_CH1 } from './ch1';
import { B1_CH2 } from './ch2';
import { B1_CH3 } from './ch3';
import { B1_CH4 } from './ch4';
import { B1_CH5 } from './ch5';
import { B1_CH6 } from './ch6';
import { B1_CH7 } from './ch7';
import { B1_CH8 } from './ch8';
import { B1_CH9 } from './ch9';
import { B1_CH10 } from './ch10';
import { B1_CH11 } from './ch11';
import { B1_CH12 } from './ch12';
import { B1_KELIME } from './kelime';
import { withVocab } from '../../vocab';

export const B1: LevelDef = {
  id: 'b1',
  code: 'B1',
  title: 'B1 – Bağımsız iletişim',
  description: 'Deneyimleri anlatmak, kibar rica etmek, fikir söylemek, resmî yazıları ve haberleri anlamak. Yan cümleler, ilgi cümleleri, edilgen yapı.',
  optionCount: 4,
  chapters: [B1_CH1, B1_CH2, B1_CH3, B1_CH4, B1_CH5, B1_CH6, B1_CH7, B1_CH8, B1_CH9, B1_CH10, B1_CH11, B1_CH12].map((ch) => withVocab(ch, B1_KELIME)),
};
