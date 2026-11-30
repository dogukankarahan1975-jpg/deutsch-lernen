// Theoriebereich „Konu anlatımı“: Gruppen und Lader.
// Die Themenseiten sind ein eigenes Paket und werden erst geladen, wenn man den Bereich öffnet
// (offline trotzdem verfügbar, weil die App alle Dateien vorab speichert).
import type { TheoryCatDef, TheoryTopic } from './types';

export type { TheoryBlock, TheoryCat, TheoryCatDef, TheoryExample, TheorySection, TheoryTopic } from './types';

export const THEORY_CATS: TheoryCatDef[] = [
  { id: 'cumle', title: 'Cümle yapısı', text: 'Fiil nerede durur? Kelimelerin sırası, olumsuzluk, bağlaçlar.' },
  { id: 'zaman', title: 'Zamanlar', text: 'Şimdiki zaman, geçmiş zamanlar, gelecek zaman – hangisi ne zaman?' },
  { id: 'soru', title: 'Soru sormak', text: 'Soru kelimeleri, evet/hayır soruları, dolaylı ve kibar sorular.' },
  { id: 'fiil', title: 'Fiiller', text: 'sein, haben, werden, modal fiiller, ayrılabilen ve dönüşlü fiiller …' },
  { id: 'isim', title: 'İsimler ve zamirler', text: 'der, die, das, çoğul, kişi zamirleri, iyelik.' },
  { id: 'hal', title: 'Hâller (Kasus)', text: 'Nominativ, Akkusativ, Dativ, Genitiv – hangisi ne zaman?' },
  { id: 'edat', title: 'Edatlar', text: 'Yer, yön ve zaman edatları – hangi edat hangi hâli ister?' },
  { id: 'sifat', title: 'Sıfatlar', text: 'Sıfat ekleri ve karşılaştırma.' },
  { id: 'yan', title: 'Bağlaçlar ve yan cümleler', text: 'weil, dass, wenn, als, obwohl, damit, ilgi cümleleri …' },
  { id: 'kip', title: 'Kipler ve resmî dil', text: 'Konjunktiv, edilgen (Passiv), tahmin, resmî dil.' },
  { id: 'pratik', title: 'Günlük hayat', text: 'Saat, tarih, hitap ve okuma kuralları.' },
];

let cache: TheoryTopic[] | null = null;

/** Lädt alle Themenseiten (einmal; danach aus dem Speicher). */
export async function loadTheory(): Promise<TheoryTopic[]> {
  if (cache) return cache;
  const m = await import('./topics');
  cache = m.TOPICS;
  return cache;
}

/** Schon geladene Themenseiten (oder null). */
export function theoryCached(): TheoryTopic[] | null {
  return cache;
}
