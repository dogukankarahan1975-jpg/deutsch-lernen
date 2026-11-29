// Gliederung der späteren Stufen (B1 – B2). Diese Lektionen sind als "Hazırlanıyor" markiert:
// Die App zeigt ehrlich, dass die Inhalte noch nicht fertig sind, und zählt sie nicht als gelernt.
import type { ChapterDef, LevelDef, PlannedLesson } from '../types';
import { planned as P } from '../build';

function ch(id: string, title: string, description: string, topics: [string, string, PlannedLesson[]][]): ChapterDef {
  return { id, title, description, topics: topics.map(([tid, ttitle, lessons]) => ({ id: tid, title: ttitle, lessons })) };
}

export const B1: LevelDef = {
  id: 'b1',
  code: 'B1',
  title: 'B1 – Bağımsız iletişim',
  description: 'Deneyimleri anlatmak, fikir söylemek, resmî yazıları ve haberleri anlamak. Bütün zamanlar, yan cümleler, edilgen.',
  optionCount: 4,
  chapters: [
    ch('b1-1', 'Zamanlar', 'Geçmiş, şimdi ve gelecek – sistemli olarak.', [
      ['b1-1-1', 'Zamanlar', [
        P('b1-praeteritum', 'Präteritum', 'Yazı dilindeki geçmiş zamanı öğreneceksin.'),
        P('b1-perfekt-praet', 'Perfekt mi, Präteritum mu?', 'Hangi durumda hangisinin kullanıldığını öğreneceksin.'),
        P('b1-futur', 'Gelecek zaman (werden)', 'Plan ve tahminleri anlatmayı öğreneceksin.'),
        P('b1-plusquam', 'Plusquamperfekt', 'Geçmişteki bir olaydan önceki olayı anlatmayı öğreneceksin.'),
      ]],
    ]),
    ch('b1-2', 'Yan cümleler', 'weil, obwohl, als, wenn, damit, ob …', [
      ['b1-2-1', 'Yan cümleler', [
        P('b1-weil-da', 'weil ve da', 'Sebep bildiren cümleleri derinleştireceksin.'),
        P('b1-obwohl', 'obwohl: -e rağmen', 'Zıtlık bildiren cümleler kurmayı öğreneceksin.'),
        P('b1-als-wenn', 'als ve wenn', '“-dığında” için iki kelimenin farkını öğreneceksin.'),
        P('b1-damit', 'damit ve um … zu', 'Amaç bildirmeyi öğreneceksin.'),
        P('b1-indirekt', 'Dolaylı sorular', '`Wissen Sie, wo …?` gibi kibar soruları öğreneceksin.'),
      ]],
    ]),
    ch('b1-3', 'İlgi cümleleri', 'der Mann, der … – Kelimeleri açıklayan cümleler.', [
      ['b1-3-1', 'Relativsätze', [
        P('b1-relativ', 'Relativsätze', '`Das ist die Frau, die …` gibi cümleleri öğreneceksin.'),
        P('b1-relativ-praep', 'Edatlı ilgi cümleleri', '`mit dem`, `in der` gibi yapıları öğreneceksin.'),
      ]],
    ]),
    ch('b1-4', 'Sıfatlar ve karşılaştırma', 'Sıfat çekimi, daha büyük, en büyük.', [
      ['b1-4-1', 'Sıfatlar', [
        P('b1-adjektiv', 'Sıfat çekimi', 'İsimden önce gelen sıfatların sonlarını öğreneceksin.'),
        P('b1-komparativ', 'Komparativ ve Superlativ', 'Karşılaştırmayı öğreneceksin: groß – größer – am größten.'),
        P('b1-vergleich', 'so … wie, als', 'İki şeyi karşılaştırmayı öğreneceksin.'),
      ]],
    ]),
    ch('b1-5', 'Edilgen yapı (Passiv)', 'Resmî yazılarda çok kullanılan yapı.', [
      ['b1-5-1', 'Passiv', [
        P('b1-passiv', 'Passiv Präsens', '`wird gemacht` yapısını öğreneceksin.'),
        P('b1-passiv-praet', 'Passiv Präteritum', '`wurde gemacht` yapısını öğreneceksin.'),
        P('b1-passiv-modal', 'Modal fiille Passiv', '`muss gemacht werden` yapısını öğreneceksin.'),
      ]],
    ]),
    ch('b1-6', 'Görüş bildirmek', 'Fikir, avantaj–dezavantaj, sebepler.', [
      ['b1-6-1', 'Görüş', [
        P('b1-meinung', 'Fikrini söylemek', 'Kendi fikrini yazılı olarak ifade etmeyi öğreneceksin.'),
        P('b1-vor-nachteile', 'Avantaj ve dezavantaj', 'Bir konunun iyi ve kötü yanlarını anlatmayı öğreneceksin.'),
        P('b1-gruende', 'Sebep açıklamak', 'Kararlarını gerekçelendirmeyi öğreneceksin.'),
      ]],
    ]),
    ch('b1-7', 'Yazılı iletişim', 'E-posta, şikâyet, resmî yazılar, haberler.', [
      ['b1-7-1', 'Yazmak ve okumak', [
        P('b1-formell', 'Resmî e-posta', 'Resmî bir e-postayı doğru şekilde yazmayı öğreneceksin.'),
        P('b1-beschwerde', 'Şikâyet yazmak', 'Kibar ama net bir şikâyet yazmayı öğreneceksin.'),
        P('b1-amtsbrief', 'Resmî yazıları anlamak', 'Uzun resmî mektupların önemli bilgilerini bulmayı öğreneceksin.'),
        P('b1-nachrichten', 'Haberleri okumak', 'Kısa haber metinlerini anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('b1-8', 'Sağlık ve sigorta', 'Doktor raporları, sigorta yazışmaları.', [
      ['b1-8-1', 'Sağlık', [
        P('b1-arztbrief', 'Doktor yazılarını anlamak', 'Basit doktor yazılarını ve tahlil sonuçlarını anlamayı öğreneceksin.'),
        P('b1-versicherung', 'Sigorta', 'Sigorta mektuplarının önemli kısımlarını anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('b1-9', 'İş ve resmî daireler', 'Sözleşme, maaş bordrosu, Jobcenter.', [
      ['b1-9-1', 'İş ve daireler', [
        P('b1-arbeitsvertrag', 'İş sözleşmesi', 'Bir iş sözleşmesinin önemli maddelerini anlamayı öğreneceksin.'),
        P('b1-lohn', 'Maaş bordrosu', 'Brüt, net ve kesintileri anlamayı öğreneceksin.'),
        P('b1-behoerde', 'Jobcenter ve göç dairesi', 'Bu dairelerden gelen yazıları anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('b1-10', 'Toplum ve medya', 'Gazete, internet, toplumsal konular.', [
      ['b1-10-1', 'Toplum', [
        P('b1-medien', 'Gazete ve internet', 'Gazete ve internet metinlerini anlamayı öğreneceksin.'),
        P('b1-gesellschaft', 'Toplumsal konular', 'Aile, iş ve toplum hakkında metinleri anlamayı öğreneceksin.'),
      ]],
    ]),
  ],
};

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
