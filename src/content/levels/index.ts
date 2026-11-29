// Jede Stufe ist ein eigenes Paket (eigene JS-Datei im Build).
// Beim Start lädt die App alle Pakete gleichzeitig (siehe loadContent in ../index.ts).
// Vorteil: Bei einem Update muss das Handy nur die Pakete neu herunterladen,
// die sich wirklich geändert haben – nicht mehr die ganze App.
// Die Reihenfolge hier ist die Reihenfolge im Kurs.
import type { LevelDef } from '../types';

export const LEVEL_LOADERS: (() => Promise<LevelDef>)[] = [
  () => import('./basla').then((m) => m.BASLA),
  () => import('./a1').then((m) => m.A1),
  () => import('./a2').then((m) => m.A2),
  () => import('./planned').then((m) => m.B1),
  () => import('./planned').then((m) => m.B1P),
  () => import('./planned').then((m) => m.B2),
];
