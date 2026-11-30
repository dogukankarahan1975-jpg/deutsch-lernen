// Alle Themenseiten in der Reihenfolge der Themenliste.
import type { TheoryTopic } from './types';
import { CUMLE } from './cumle';
import { ZAMAN } from './zaman';
import { SORU } from './soru';
import { FIIL } from './fiil';
import { ISIM } from './isim';
import { HAL } from './hal';
import { EDAT } from './edat';
import { SIFAT } from './sifat';
import { YAN } from './yan';
import { KIP } from './kip';
import { PRATIK } from './pratik';

export const TOPICS: TheoryTopic[] = [...CUMLE, ...ZAMAN, ...SORU, ...FIIL, ...ISIM, ...HAL, ...EDAT, ...SIFAT, ...YAN, ...KIP, ...PRATIK];
