// A2 – Günlük hayatta rahatlamak.
// Jedes Kapitel liegt in einer eigenen Datei (ch1.ts … ch11.ts).
import type { LevelDef } from '../../types';
import { A2_CH1 } from './ch1';
import { A2_CH2 } from './ch2';
import { A2_CH3 } from './ch3';
import { A2_CH4 } from './ch4';
import { A2_CH5 } from './ch5';
import { A2_CH6 } from './ch6';
import { A2_CH7 } from './ch7';
import { A2_CH8 } from './ch8';
import { A2_CH9 } from './ch9';
import { A2_CH10 } from './ch10';
import { A2_CH11 } from './ch11';
import { A2_KELIME } from './kelime';
import { withVocab } from '../../vocab';

export const A2: LevelDef = {
  id: 'a2',
  code: 'A2',
  title: 'A2 – Günlük hayatta rahatlamak',
  description: 'Geçmişi anlatmak, doktor, resmî daireler, banka, iş ve ev. Akkusativ, Dativ, edatlar ve yan cümleler.',
  optionCount: 4,
  chapters: [
    A2_CH1,
    A2_CH2,
    A2_CH3,
    A2_CH4,
    A2_CH5,
    A2_CH6,
    A2_CH7,
    A2_CH8,
    A2_CH9,
    A2_CH10,
    A2_CH11,
  ].map((ch) => withVocab(ch, A2_KELIME)),
};
