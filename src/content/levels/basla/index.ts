import type { LevelDef } from '../../types';
import { CH1 } from './ch1';
import { CH2 } from './ch2';
import { CH3 } from './ch3';
import { CH4 } from './ch4';
import { CH5 } from './ch5';

export const BASLA: LevelDef = {
  id: 'basla',
  code: 'Başlangıç',
  title: 'Almancaya Başlangıç',
  description: 'Sıfırdan başlıyoruz: harfler, ilk kelimeler, kelime türleri, ilk cümleler ve okuma kuralları. Hiçbir ön bilgi gerekmez.',
  optionCount: 3,
  chapters: [CH1, CH2, CH3, CH4, CH5],
};
