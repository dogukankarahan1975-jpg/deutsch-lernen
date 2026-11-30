// Theoriebereich „Konu anlatımı“: Gruppen und Lader.
// Die Themenseiten sind ein eigenes Paket und werden erst geladen, wenn man den Bereich öffnet
// (offline trotzdem verfügbar, weil die App alle Dateien vorab speichert).
import type { TheoryCatDef, TheorySort, TheoryTopic } from './types';

export type { TheoryBlock, TheoryCat, TheoryCatDef, TheoryExample, TheorySection, TheorySort, TheoryTopic } from './types';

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

/** Stufen von leicht nach schwer. */
export const THEORY_LEVELS: TheoryTopic['level'][] = ['Başlangıç', 'A1', 'A2', 'B1', 'B1+', 'B2'];

/**
 * Empfohlene Lesereihenfolge („Önerilen sıra“): Jedes Thema baut auf den vorherigen auf.
 * Sie folgt dem Kurs – Stufe für Stufe, innerhalb einer Stufe in der Reihenfolge der Lektionen – und stellt
 * Grundlagen vor das, was auf ihnen aufbaut: Artikel vor Akkusativ, Satzklammer vor Inversion (Erwerbsreihenfolge),
 * Perfekt vor dem Überblick über die Zeiten, Nebensatz-Wortstellung vor weil und dass, zu + Infinitiv vor
 * damit / um … zu, Konjunktiv II vor den höflichen Bitten. Ein Test sichert: jedes Thema genau einmal,
 * die Stufen werden nie wieder leichter.
 */
export const THEORY_PATH: string[] = [
  // Başlangıç
  'okuma-kurallari',
  'sayilar',
  // A1
  'artikel',
  'sein-haben',
  'prasens',
  'du-sie',
  'cumle-temel',
  'w-sorulari',
  'evet-hayir',
  'olumsuzluk',
  'cogul',
  'akkusativ',
  'saat-tarih',
  'modal',
  'cumle-koprusu',
  'fiil-ikinci',
  'emir',
  // A2
  'perfekt',
  'partizip2',
  'zamanlar-genel',
  'ayrilabilen',
  'donuslu',
  'hal-genel',
  'dativ',
  'zamirler',
  'iyelik',
  'edat-hal',
  'edat-yer',
  'edat-zaman',
  'baglac-turleri',
  'yan-cumle',
  'neden',
  'dass-ob',
  // B1
  'prateritum',
  'futur',
  'zit',
  'wenn-als-wann',
  'zaman-yan-cumle',
  'plusquamperfekt',
  'zu-mastar',
  'amac',
  'dolayli-soru',
  'konjunktiv2',
  'kibar-rica',
  'ilgi-cumlesi',
  'sifat-ekleri',
  'karsilastirma',
  'passiv',
  'edatli-fiil',
  'oge-sirasi',
  'resmi-yazi',
  // B1+
  'genitiv',
  'lassen',
  'iki-parcali',
  // B2
  'ileri-baglac',
  'nominal',
  'konjunktiv2-gecmis',
  'konjunktiv1',
  'tahmin',
  'partikeller',
];

/**
 * Themen in der gewählten Reihenfolge:
 * `onerilen` = empfohlene Lesereihenfolge, `zorluk` = nach Stufe (leicht → schwer, innerhalb der Stufe nach Gruppe),
 * `grup` = nach Gruppen (wie in `THEORY_CATS`).
 */
export function sortTopics(topics: TheoryTopic[], sort: TheorySort): TheoryTopic[] {
  const orig = new Map(topics.map((t, i) => [t.id, i]));
  const cat = (t: TheoryTopic) => THEORY_CATS.findIndex((c) => c.id === t.cat);
  const level = (t: TheoryTopic) => THEORY_LEVELS.indexOf(t.level);
  const path = (t: TheoryTopic) => {
    const i = THEORY_PATH.indexOf(t.id);
    return i < 0 ? THEORY_PATH.length : i;
  };
  const key = (t: TheoryTopic): number[] =>
    sort === 'onerilen' ? [path(t), orig.get(t.id)!] : sort === 'zorluk' ? [level(t), cat(t), orig.get(t.id)!] : [cat(t), orig.get(t.id)!];
  return [...topics].sort((a, b) => {
    const x = key(a);
    const y = key(b);
    for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i];
    return 0;
  });
}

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
