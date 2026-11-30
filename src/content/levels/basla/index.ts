import type { LevelDef } from '../../types';
import { CH1 } from './ch1';
import { CH2 } from './ch2';
import { CH3 } from './ch3';
import { CH4 } from './ch4';
import { CH5, CH_OKU1 } from './ch5';

export const BASLA: LevelDef = {
  id: 'basla',
  code: 'Başlangıç',
  title: 'Almancaya Başlangıç',
  description: 'Sıfırdan başlıyoruz: harfler, ilk kelimeler, okuma kuralları, kelime türleri ve ilk cümleler. Hiçbir ön bilgi gerekmez.',
  optionCount: 3,
  // Okuma kuralları (1) direkt nach den ersten Wörtern, (2) am Ende – systematische Leseregeln früh und verteilt.
  chapters: [CH1, CH2, CH_OKU1, CH3, CH4, CH5],
};
