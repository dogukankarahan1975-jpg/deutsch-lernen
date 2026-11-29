// Gliederung der späteren Stufe B2. Diese Lektionen sind als "Hazırlanıyor" markiert:
// Die App zeigt ehrlich, dass die Inhalte noch nicht fertig sind, und zählt sie nicht als gelernt.
import type { ChapterDef, LevelDef, PlannedLesson } from '../types';
import { planned as P } from '../build';

function ch(id: string, title: string, description: string, topics: [string, string, PlannedLesson[]][]): ChapterDef {
  return { id, title, description, topics: topics.map(([tid, ttitle, lessons]) => ({ id: tid, title: ttitle, lessons })) };
}

export const B2: LevelDef = {
  id: 'b2',
  code: 'B2',
  title: 'B2’ye doğru',
  description: 'Uzun vadeli hedef: karmaşık metinler, toplumsal konular, argümanlar, özetler ve dilin incelikleri.',
  optionCount: 4,
  chapters: [
    ch('b2-1', 'Toplum ve çalışma hayatı', 'İş dünyası ve ekonomi dili.', [
      ['b2-1-1', 'Toplum', [
        P('b2-arbeitswelt', 'Çalışma dünyası', 'İş dünyasıyla ilgili uzun metinleri anlamayı öğreneceksin.'),
        P('b2-wirtschaft', 'Ekonomi dili', 'Ekonomi haberlerindeki önemli kelimeleri öğreneceksin.'),
      ]],
    ]),
    ch('b2-2', 'Bilim, teknoloji ve çevre', 'Teknoloji ve çevre konuları.', [
      ['b2-2-1', 'Bilim', [
        P('b2-technik', 'Teknoloji', 'Teknolojiyle ilgili metinleri anlamayı öğreneceksin.'),
        P('b2-umwelt', 'Çevre ve iklim', 'Çevre konularındaki metinleri anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('b2-3', 'Medya ve siyaset dili', 'Haber ve siyaset dilini tarafsız olarak anlamak.', [
      ['b2-3-1', 'Medya', [
        P('b2-nachrichtensprache', 'Haber dili', 'Haber metinlerinin tipik yapılarını öğreneceksin.'),
        P('b2-politik', 'Siyasetin dili', 'Siyasi haberlerdeki kelimeleri tarafsız bir şekilde öğreneceksin.'),
      ]],
    ]),
    ch('b2-4', 'Tartışma ve argüman', 'Yazılı tartışma, özet.', [
      ['b2-4-1', 'Argüman', [
        P('b2-argument', 'Argüman kurmak', 'Bir görüşü gerekçeleriyle yazmayı öğreneceksin.'),
        P('b2-zusammenfassung', 'Özet yazmak', 'Bir metni kısaca özetlemeyi öğreneceksin.'),
        P('b2-diskussion', 'Yazılı tartışma', 'Farklı görüşleri karşılaştırmayı öğreneceksin.'),
      ]],
    ]),
    ch('b2-5', 'Dilin incelikleri', 'Üslup, Konjunktiv, deyimler, bağlaçlar.', [
      ['b2-5-1', 'İncelikler', [
        P('b2-nominalstil', 'İsim ağırlıklı üslup', 'Resmî metinlerdeki isim ağırlıklı yapıları anlamayı öğreneceksin.'),
        P('b2-konjunktiv', 'Konjunktiv II ve I', 'Dilek, rica ve aktarılan sözleri anlamayı öğreneceksin.'),
        P('b2-redewendungen', 'Deyimler', 'Sık kullanılan Almanca deyimleri öğreneceksin.'),
        P('b2-konnektoren', 'Geçiş ifadeleri', 'Metni akıcı yapan bağlaçları öğreneceksin.'),
      ]],
    ]),
  ],
};
