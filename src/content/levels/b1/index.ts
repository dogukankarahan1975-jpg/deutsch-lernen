// B1 – Bağımsız iletişim.
// Fertige Kapitel liegen in eigenen Dateien (ch1.ts …); die übrigen sind gegliedert und als "Hazırlanıyor" markiert.
import type { ChapterDef, LevelDef, PlannedLesson } from '../../types';
import { planned as P } from '../../build';
import { B1_CH1 } from './ch1';

function ch(id: string, title: string, description: string, topics: [string, string, PlannedLesson[]][]): ChapterDef {
  return { id, title, description, topics: topics.map(([tid, ttitle, lessons]) => ({ id: tid, title: ttitle, lessons })) };
}

export const B1: LevelDef = {
  id: 'b1',
  code: 'B1',
  title: 'B1 – Bağımsız iletişim',
  description: 'Deneyimleri anlatmak, kibar rica etmek, fikir söylemek, resmî yazıları ve haberleri anlamak. Yan cümleler, ilgi cümleleri, edilgen yapı.',
  optionCount: 4,
  chapters: [
    B1_CH1,
    ch('b1-2', 'Yan cümleler', 'weil, obwohl, als, wenn, nachdem, damit, ob …', [
      ['b1-2-1', 'Sebep ve zaman', [
        P('b1-weil-da', 'weil, da ve deshalb', 'Sebep ve sonuç bildiren cümleleri derinleştireceksin.'),
        P('b1-obwohl', 'obwohl ve trotzdem', 'Zıtlık bildiren cümleler kurmayı öğreneceksin: -e rağmen.'),
        P('b1-als-wenn', 'als ve wenn', '“-dığında” için iki kelimenin farkını öğreneceksin.'),
        P('b1-nachdem', 'bevor ve nachdem', 'Olayların sırasını anlatmayı öğreneceksin: -den önce, -den sonra.'),
      ]],
      ['b1-2-2', 'Amaç ve sorular', [
        P('b1-damit', 'damit ve um … zu', 'Amaç bildirmeyi öğreneceksin: … için.'),
        P('b1-zu-inf', 'zu + fiil', '`Es ist wichtig, … zu …` gibi cümleleri öğreneceksin.'),
        P('b1-indirekt', 'Dolaylı sorular', '`Wissen Sie, wo …?` gibi kibar soruları öğreneceksin.'),
      ]],
    ]),
    ch('b1-3', 'Kibar rica ve dilekler', 'würde, hätte, wäre, könnte: kibar konuşmak ve dilek bildirmek.', [
      ['b1-3-1', 'Konjunktiv II', [
        P('b1-wuerde', 'würde gern: dilekler', 'Dileklerini ve hayallerini anlatmayı öğreneceksin.'),
        P('b1-haette-waere', 'hätte, wäre: eğer …', '`Wenn ich Zeit hätte, …` gibi cümleleri öğreneceksin.'),
        P('b1-koennte-sollte', 'Könnten Sie …? Du solltest …', 'Kibar rica etmeyi ve tavsiye vermeyi öğreneceksin.'),
      ]],
    ]),
    ch('b1-4', 'İlgi cümleleri', 'der Mann, der … – kelimeleri açıklayan cümleler.', [
      ['b1-4-1', 'Relativsätze', [
        P('b1-relativ', 'Relativsätze: der, die, das', '`Das ist die Frau, die …` gibi cümleleri öğreneceksin.'),
        P('b1-relativ-praep', 'mit dem, in der: edatlı ilgi cümleleri', '`die Stadt, in der ich wohne` gibi yapıları öğreneceksin.'),
      ]],
    ]),
    ch('b1-5', 'Sıfatlar ve karşılaştırma', 'der neue Tisch, ein neuer Tisch, größer, am größten.', [
      ['b1-5-1', 'Sıfatlar', [
        P('b1-adjektiv', 'Sıfat çekimi: der neue Tisch', 'İsimden önce gelen sıfatların sonlarını öğreneceksin.'),
        P('b1-adjektiv-ein', 'Sıfat çekimi: ein neuer Tisch', '`ein`, `kein`, `mein` ile sıfat sonlarını öğreneceksin.'),
        P('b1-komparativ', 'größer, am größten', 'Karşılaştırmayı öğreneceksin: groß – größer – am größten.'),
        P('b1-vergleich', 'so … wie, … als', 'İki şeyi karşılaştırmayı öğreneceksin.'),
      ]],
    ]),
    ch('b1-6', 'Edilgen yapı (Passiv)', 'Resmî yazılarda çok kullanılan yapı.', [
      ['b1-6-1', 'Passiv', [
        P('b1-passiv', 'Passiv: wird gemacht', '`wird gemacht` yapısını öğreneceksin.'),
        P('b1-passiv-praet', 'Passiv: wurde gemacht', '`wurde gemacht` yapısını öğreneceksin.'),
        P('b1-passiv-modal', 'muss gemacht werden', 'Modal fiille edilgen yapıyı öğreneceksin.'),
      ]],
    ]),
    ch('b1-7', 'Fiil ve edat', 'warten auf, sich freuen über … – edatla kullanılan fiiller.', [
      ['b1-7-1', 'Edatlı fiiller', [
        P('b1-verb-praep', 'Edatlı fiiller', '`warten auf`, `denken an` gibi fiilleri öğreneceksin.'),
        P('b1-wo-da', 'worauf? – darauf', 'Bu fiillerle soru sormayı ve cevap vermeyi öğreneceksin.'),
      ]],
    ]),
    ch('b1-8', 'Görüş bildirmek', 'Fikir, avantaj–dezavantaj, sebepler.', [
      ['b1-8-1', 'Görüş', [
        P('b1-meinung', 'Fikrini söylemek', 'Kendi fikrini yazılı olarak ifade etmeyi öğreneceksin.'),
        P('b1-vor-nachteile', 'Avantaj ve dezavantaj', 'Bir konunun iyi ve kötü yanlarını anlatmayı öğreneceksin.'),
        P('b1-gruende', 'Sebep açıklamak', 'Kararlarını gerekçelendirmeyi öğreneceksin.'),
      ]],
    ]),
    ch('b1-9', 'Yazılı iletişim', 'E-posta, şikâyet, resmî yazılar, haberler.', [
      ['b1-9-1', 'Yazmak ve okumak', [
        P('b1-formell', 'Resmî e-posta', 'Resmî bir e-postayı doğru şekilde yazmayı öğreneceksin.'),
        P('b1-beschwerde', 'Şikâyet yazmak', 'Kibar ama net bir şikâyet yazmayı öğreneceksin.'),
        P('b1-amtsbrief', 'Resmî yazıları anlamak', 'Uzun resmî mektupların önemli bilgilerini bulmayı öğreneceksin.'),
        P('b1-nachrichten', 'Haberleri okumak', 'Kısa haber metinlerini anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('b1-10', 'Sağlık ve sigorta', 'Doktor raporları, sigorta yazışmaları.', [
      ['b1-10-1', 'Sağlık', [
        P('b1-arztbrief', 'Doktor yazılarını anlamak', 'Basit doktor yazılarını ve tahlil sonuçlarını anlamayı öğreneceksin.'),
        P('b1-versicherung', 'Sigorta', 'Sigorta mektuplarının önemli kısımlarını anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('b1-11', 'İş ve resmî daireler', 'Sözleşme, maaş bordrosu, Jobcenter.', [
      ['b1-11-1', 'İş ve daireler', [
        P('b1-arbeitsvertrag', 'İş sözleşmesi', 'Bir iş sözleşmesinin önemli maddelerini anlamayı öğreneceksin.'),
        P('b1-lohn', 'Maaş bordrosu', 'Brüt, net ve kesintileri anlamayı öğreneceksin.'),
        P('b1-behoerde', 'Jobcenter ve göç dairesi', 'Bu dairelerden gelen yazıları anlamayı öğreneceksin.'),
      ]],
    ]),
    ch('b1-12', 'Toplum ve medya', 'Gazete, internet, toplumsal konular.', [
      ['b1-12-1', 'Toplum', [
        P('b1-medien', 'Gazete ve internet', 'Gazete ve internet metinlerini anlamayı öğreneceksin.'),
        P('b1-gesellschaft', 'Toplumsal konular', 'Aile, iş ve toplum hakkında metinleri anlamayı öğreneceksin.'),
      ]],
    ]),
  ],
};
