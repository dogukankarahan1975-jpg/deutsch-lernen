// B1+ – B1’i pekiştirmek.
// Fertige Kapitel liegen in eigenen Dateien (ch1.ts …); die übrigen sind gegliedert und als "Hazırlanıyor" markiert.
import type { ChapterDef, LevelDef, PlannedLesson } from '../../types';
import { planned as P } from '../../build';
import { B1P_CH1 } from './ch1';

function ch(id: string, title: string, description: string, topics: [string, string, PlannedLesson[]][]): ChapterDef {
  return { id, title, description, topics: topics.map(([tid, ttitle, lessons]) => ({ id: tid, title: ttitle, lessons })) };
}

export const B1P: LevelDef = {
  id: 'b1p',
  code: 'B1+',
  title: 'B1’i pekiştirmek',
  description: 'Eksik dilbilgisi parçaları, tekrar, uzun metinler, zor günlük durumlar, hata analizi ve karma görevler.',
  optionCount: 4,
  chapters: [
    B1P_CH1,
    ch('b1p-2', 'Dilbilgisi tekrarı', 'Önemli kuralları bir arada tekrar etmek.', [
      ['b1p-2-1', 'Tekrar', [
        P('b1p-kasus', 'Hâller bir arada', 'Akkusativ, Dativ ve edatları karışık cümlelerde kullanacaksın.'),
        P('b1p-zeiten', 'Zamanlar bir arada', 'Bütün zamanları bir metin içinde tanıyacaksın.'),
        P('b1p-satz', 'Karmaşık cümleler', 'Birden fazla yan cümleli metinleri anlayacaksın.'),
      ]],
    ]),
    ch('b1p-3', 'Uzun metinler', 'Uzun metinleri anlamanın yolları.', [
      ['b1p-3-1', 'Okuma', [
        P('b1p-strategie', 'Okuma stratejisi', 'Uzun bir metne nasıl yaklaşacağını öğreneceksin.'),
        P('b1p-hauptaussage', 'Ana fikri bulmak', 'Bir metnin ana fikrini bulmayı öğreneceksin.'),
        P('b1p-details', 'Detayları bulmak', 'Önemli detayları hızlıca bulmayı öğreneceksin.'),
      ]],
    ]),
    ch('b1p-4', 'Zor günlük durumlar', 'İnternetten alışveriş ve iade, okul, anlaşmazlıklar.', [
      ['b1p-4-1', 'Durumlar', [
        P('b1p-reklamation', 'Online alışveriş ve iade', 'İnternetten alışverişte iade etmeyi ve cayma hakkını öğreneceksin.'),
        P('b1p-elternabend', 'Okul ve veli toplantısı', 'Okuldan gelen yazıları ve toplantı notlarını anlamayı öğreneceksin.'),
        P('b1p-konflikt', 'Anlaşmazlıkları çözmek', 'İşte ve komşularla bir sorunu kibarca çözmeyi öğreneceksin.'),
      ]],
    ]),
    ch('b1p-5', 'Hata analizi', 'Türkçe konuşanların sık yaptığı hatalar.', [
      ['b1p-5-1', 'Hatalar', [
        P('b1p-fehler-artikel', 'Sık hatalar: artikel', 'Artikel hatalarını bulup düzeltmeyi öğreneceksin.'),
        P('b1p-fehler-wortstellung', 'Sık hatalar: kelime sırası', 'Fiilin yeri ile ilgili hataları düzeltmeyi öğreneceksin.'),
        P('b1p-fehler-praep', 'Sık hatalar: edatlar', 'Edat hatalarını düzeltmeyi öğreneceksin.'),
      ]],
    ]),
    ch('b1p-6', 'Çok parçalı görevler', 'Birkaç kuralı ve beceriyi aynı anda kullanmak.', [
      ['b1p-6-1', 'Karma görevler', [
        P('b1p-mix1', 'Karma görev: taşınma', 'Ev ilanı, e-posta ve kira sözleşmesiyle ilgili görevleri bir arada çözeceksin.'),
        P('b1p-mix2', 'Karma görev: doktor ve sigorta', 'Randevu, doktor yazısı ve sigorta mektubuyla ilgili görevleri bir arada çözeceksin.'),
      ]],
    ]),
  ],
};
