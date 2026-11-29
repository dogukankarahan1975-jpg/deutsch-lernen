// Gliederung der späteren Stufen (B1+ und B2). Diese Lektionen sind als "Hazırlanıyor" markiert:
// Die App zeigt ehrlich, dass die Inhalte noch nicht fertig sind, und zählt sie nicht als gelernt.
import type { ChapterDef, LevelDef, PlannedLesson } from '../types';
import { planned as P } from '../build';

function ch(id: string, title: string, description: string, topics: [string, string, PlannedLesson[]][]): ChapterDef {
  return { id, title, description, topics: topics.map(([tid, ttitle, lessons]) => ({ id: tid, title: ttitle, lessons })) };
}

export const B1P: LevelDef = {
  id: 'b1p',
  code: 'B1+',
  title: 'B1’i pekiştirmek',
  description: 'Yeni konu değil: B1 bilgilerini farklı durumlarda kullanmak, uzun metinler, hata analizi ve karma görevler.',
  optionCount: 4,
  chapters: [
    ch('b1p-1', 'Dilbilgisi tekrarı', 'Önemli kuralları bir arada tekrar etmek.', [
      ['b1p-1-1', 'Tekrar', [
        P('b1p-kasus', 'Hâller bir arada', 'Akkusativ, Dativ ve edatları karışık cümlelerde kullanacaksın.'),
        P('b1p-zeiten', 'Zamanlar bir arada', 'Bütün zamanları bir metin içinde tanıyacaksın.'),
        P('b1p-satz', 'Karmaşık cümleler', 'Birden fazla yan cümleli metinleri anlayacaksın.'),
      ]],
    ]),
    ch('b1p-2', 'Uzun metinler', 'Uzun metinleri anlamanın yolları.', [
      ['b1p-2-1', 'Okuma', [
        P('b1p-strategie', 'Okuma stratejisi', 'Uzun bir metne nasıl yaklaşacağını öğreneceksin.'),
        P('b1p-hauptaussage', 'Ana fikri bulmak', 'Bir metnin ana fikrini bulmayı öğreneceksin.'),
        P('b1p-details', 'Detayları bulmak', 'Önemli detayları hızlıca bulmayı öğreneceksin.'),
      ]],
    ]),
    ch('b1p-3', 'Karmaşık günlük durumlar', 'İade, okul, işte anlaşmazlık.', [
      ['b1p-3-1', 'Durumlar', [
        P('b1p-reklamation', 'İade ve şikâyet', 'Bir ürünü iade etme sürecini yazılı olarak yönetmeyi öğreneceksin.'),
        P('b1p-elternabend', 'Okul ve veli toplantısı', 'Okuldan gelen yazıları ve toplantı notlarını anlamayı öğreneceksin.'),
        P('b1p-konflikt', 'İşte anlaşmazlık', 'Bir anlaşmazlığı kibarca çözmek için cümleler öğreneceksin.'),
      ]],
    ]),
    ch('b1p-4', 'Hata analizi', 'Türkçe konuşanların sık yaptığı hatalar.', [
      ['b1p-4-1', 'Hatalar', [
        P('b1p-fehler-artikel', 'Sık hatalar: artikel', 'Artikel hatalarını bulup düzeltmeyi öğreneceksin.'),
        P('b1p-fehler-wortstellung', 'Sık hatalar: kelime sırası', 'Fiilin yeri ile ilgili hataları düzeltmeyi öğreneceksin.'),
        P('b1p-fehler-praep', 'Sık hatalar: edatlar', 'Edat hatalarını düzeltmeyi öğreneceksin.'),
      ]],
    ]),
    ch('b1p-5', 'Çok parçalı görevler', 'Birkaç kuralı aynı anda kullanmak.', [
      ['b1p-5-1', 'Karma görevler', [
        P('b1p-mix1', 'Karma görev 1', 'Okuma, kelime ve dilbilgisini bir arada kullanacaksın.'),
        P('b1p-mix2', 'Karma görev 2', 'Daha uzun bir senaryoda birden fazla görev çözeceksin.'),
      ]],
    ]),
  ],
};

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
