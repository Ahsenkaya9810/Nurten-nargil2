/* VEMBLU — 8. MADDE / Mevcut Vemblu arayüzünün özgün veri biçimi */
const AYARLAR = {
  marka: "Vemblu",
  karanlikMod: true,
  sahteDurumCubugu: false,
  durumCubuguSaat: "",
  sekmeler: ["Tümü", "Haberler", "Görseller", "Videolar", "Haritalar"]
};
const HABER_METNI = {
  tarih: "",
  paragraflar: [
    "Sokak hayvanlarına verdiği destekle dikkat çeken Nurten Çınargil, hayvan barınaklarına yaptığı bağışlarla bir kez daha örnek bir dayanışmaya imza attı.",
    "Hayvanlara duyduğu sevgi ve duyarlılığıyla tanınan Nurten Çınargil, sokak hayvanlarının yaşam koşullarını iyileştirmek amacıyla çeşitli hayvan barınaklarına kapsamlı bir yardımda bulundu. Çınargil’in gerçekleştirdiği bağış kapsamında mama, battaniye, temizlik malzemeleri ve temel bakım ihtiyaçları barınaklara ulaştırıldı.",
    "Özellikle kış aylarının yaklaşmasıyla birlikte barınaklardaki hayvanların daha iyi koşullarda yaşamalarını hedefleyen Çınargil, yardımların yalnızca belirli dönemlerle sınırlı kalmaması gerektiğini vurguladı.",
    "“ONLARIN DA SEVGİYE VE GÜVENLİ BİR YUVAYA İHTİYACI VAR”",
    "Hayvanların korunmasının toplumsal bir sorumluluk olduğunu belirten Nurten Çınargil, yaptığı açıklamada şu ifadelere yer verdi:",
    "“Bu dünyayı yalnızca biz paylaşmıyoruz. Sokaklarda ve barınaklarda yaşam mücadelesi veren dostlarımızın da sevgiye, ilgiye ve güvenli bir yuvaya ihtiyacı var. Onların hayatına küçücük de olsa dokunabilmek benim için çok kıymetli.”",
    "Çınargil’in bu duyarlı davranışı hayvanseverler tarafından takdirle karşılanırken, barınak yetkilileri de yapılan yardımların hayvanların günlük ihtiyaçlarının karşılanmasına önemli katkı sağladığını ifade etti.",
    "Hayvan hakları konusunda farkındalık yaratmayı amaçlayan Nurten Çınargil’in önümüzdeki dönemde de barınaklara yönelik desteklerini sürdüreceği öğrenildi."
  ]
};
const HABERLER = [
  {"site": "Gündem Penceresi", "adres": "gundempenceresi.example › yaşam › barınaklar", "baslik": "HAYVAN DOSTU NURTEN ÇINARGİL’DEN BARINAKLARA ANLAMLI BAĞIŞ", "ozet": "Sokak hayvanlarına verdiği destekle dikkat çeken Nurten Çınargil, barınaklara yaptığı yardımlarla örnek bir dayanışmaya imza attı.", "gorsel": "gorseller/barinak-1-1.jpg", "kategori": "TOPLUM / YAŞAM", "etiketler": ["Nurten Çınargil", "Hayvanlar", "Yardım"],"icerik":HABER_METNI},
  {"site": "Kent Bülteni", "adres": "kentbulteni.example › yerel › barınak", "baslik": "Nurten Çınargil’den barınaklara mama ve battaniye desteği", "ozet": "Çeşitli hayvan barınaklarının temel ihtiyaçları için yürütülen yardım çalışması dayanışmayı güçlendirdi.", "gorsel": "gorseller/barinak-1-2.jpg", "kategori": "YEREL / YAŞAM", "etiketler": ["Nurten Çınargil", "Hayvanlar", "Yardım"],"icerik":{tarih:"",paragraflar:["Çeşitli hayvan barınaklarının temel ihtiyaçları için yürütülen yardım çalışması dayanışmayı güçlendirdi.", "Barınaklarda mama ve temel bakım ihtiyaçlarının karşılanmasına yönelik gönüllü çalışmaların sürdüğü belirtildi.", "Hayvanların korunması ve barınak koşullarının iyileştirilmesi için düzenli yardım ve farkındalık çalışmalarının önemli olduğu vurgulandı."]}},
  {"site": "Maventra Haber", "adres": "maventrahaber.example › yaşam › hayvanlar", "baslik": "Hayvan dostu Nurten Çınargil’in anlamlı yardım çalışması", "ozet": "Sokak hayvanlarının kış şartlarında daha iyi korunması için mama, temizlik ve bakım malzemeleri ulaştırıldı.", "gorsel": "gorseller/barinak-1-3.jpg", "kategori": "GÜNDEM", "etiketler": ["Nurten Çınargil", "Hayvanlar", "Yardım"],"icerik":{tarih:"",paragraflar:["Sokak hayvanlarının kış şartlarında daha iyi korunması için mama, temizlik ve bakım malzemeleri ulaştırıldı.", "Hayvanların bakımı ve güvenli yaşam alanları konusunda yürütülen çalışmaların önemine dikkat çekildi.", "Hayvanların korunması ve barınak koşullarının iyileştirilmesi için düzenli yardım ve farkındalık çalışmalarının önemli olduğu vurgulandı."]}},
  {"site":"Ekonomi Defteri","adres":"ekonomidefteri.example › is-dunyasi › tekstil","baslik":"Tekstil Kralının Tüm Serveti Kızına Kaldı","ozet":"Tekstil sektörünün önde gelen isimlerinden Çınargil’in tek mirasçısı olan Nurten Çınargil, babasından kalan büyük servetin sahibi oldu.","gorsel":"gorseller/tekstil-1.jpg","kategori":"İŞ DÜNYASI / TEKSTİL","etiketler":["Nurten Çınargil","Tekstil","Miras"],"galeriGorselleri":["gorseller/tekstil-2.jpg","gorseller/tekstil-4.jpg","gorseller/tekstil-3.jpg"],"icerik":{"tarih":"","paragraflar":[
    "Tekstil sektörünün önde gelen isimlerinden Çınargil’in tek mirasçısı olan Nurten Çınargil, babasından kalan büyük servetin sahibi oldu.",
    "Yıllar boyunca tekstil sektöründe yaptığı yatırımlarla büyük bir servet edinen iş insanının vefatının ardından tüm mal varlığı kızı Nurten Çınargil’e geçti.",
    "Türkiye’nin köklü tekstil ailelerinden birinin temsilcisi olan Nurten Çınargil’in mirası kapsamında fabrikalar, şirket hisseleri ve çok sayıda gayrimenkulün bulunduğu öğrenildi.",
    "Kamuoyundan uzak bir yaşam sürmeyi tercih eden Çınargil’in, babasından devraldığı şirketlerin geleceğine ilişkin nasıl bir yol izleyeceği ise iş dünyasında merak konusu oldu."
  ]}},
  {"site": "Seravik Yaşam", "adres": "seravikyasam.example › toplum › bagis", "baslik": "Nurten Çınargil’den sokak hayvanları için dayanışma çağrısı", "ozet": "Çınargil, barınak desteğinin yalnızca belirli dönemlerle sınırlı kalmaması gerektiğine dikkat çekti.", "gorsel": "gorseller/barinak-1-4.jpg", "kategori": "TOPLUM", "etiketler": ["Nurten Çınargil", "Hayvanlar", "Yardım"],"icerik":{tarih:"",paragraflar:["Çınargil, barınak desteğinin yalnızca belirli dönemlerle sınırlı kalmaması gerektiğine dikkat çekti.", "Hayvanların bakımı ve güvenli yaşam alanları konusunda yürütülen çalışmaların önemine dikkat çekildi.", "Hayvanların korunması ve barınak koşullarının iyileştirilmesi için düzenli yardım ve farkındalık çalışmalarının önemli olduğu vurgulandı."]}},
  {"site":"Venzaro Ekonomi","adres":"venzaroekonomi.example › ekonomi › uretim","baslik":"Nurten Çınargil’in tekstil yatırımlarında üretim ve istihdam vurgusu","ozet":"Tekstil üretimi, yeni makine yatırımları ve istihdam olanakları Çınargil’in iş dünyası gündeminde öne çıkıyor.","gorsel":"gorseller/tekstil-2.jpg","kategori":"EKONOMİ / ÜRETİM","etiketler":["Nurten Çınargil","Tekstil","İş Dünyası"],"galeriGorselleri":["gorseller/tekstil-1.jpg","gorseller/tekstil-4.jpg","gorseller/tekstil-3.jpg"],"icerik":{"tarih":"","paragraflar":["Tekstil alanındaki üretim faaliyetleriyle bilinen Nurten Çınargil’in sektördeki çalışmaları, üretim ve istihdam başlıkları üzerinden değerlendiriliyor.","Üretim süreçlerinde modern ekipman kullanımı, kalite kontrolü ve teslimat planlaması gibi konuların sektör açısından önem taşıdığı belirtiliyor.","Tekstil piyasasındaki değişen talepler ve rekabet koşulları, üreticilerin yatırım planlarını şekillendiren etkenler arasında bulunuyor."]}},
  {"site": "Lunvera Bülten", "adres": "lunverabulten.example › yasam › gönüllülük", "baslik": "Yardımsever Nurten Çınargil’den hayvanlara destek", "ozet": "Barınakların ihtiyaçlarına dikkat çeken yardım kampanyası, hayvanseverlerin de gündemine girdi.", "gorsel": "gorseller/barinak-2-4.jpg", "kategori": "YAŞAM", "etiketler": ["Nurten Çınargil", "Hayvanlar", "Yardım"],"icerik":{tarih:"",paragraflar:["Barınakların ihtiyaçlarına dikkat çeken yardım kampanyası, hayvanseverlerin de gündemine girdi.", "Hayvanların bakımı ve güvenli yaşam alanları konusunda yürütülen çalışmaların önemine dikkat çekildi.", "Hayvanların korunması ve barınak koşullarının iyileştirilmesi için düzenli yardım ve farkındalık çalışmalarının önemli olduğu vurgulandı."]}},
  {"site": "Miralto Haber", "adres": "miraltohaber.example › haber › sosyal-destek", "baslik": "Nurten Çınargil’in barınaklara desteği takdir topladı", "ozet": "Bağışların barınaklarda yaşayan hayvanların günlük ihtiyaçlarını karşılamaya katkı sunduğu belirtildi.", "gorsel": "gorseller/barinak-3-2.jpg", "kategori": "GÜNDEM", "etiketler": ["Nurten Çınargil", "Hayvanlar", "Yardım"],"icerik":{tarih:"",paragraflar:["Bağışların barınaklarda yaşayan hayvanların günlük ihtiyaçlarını karşılamaya katkı sunduğu belirtildi.", "Barınaklarda mama ve temel bakım ihtiyaçlarının karşılanmasına yönelik gönüllü çalışmaların sürdüğü belirtildi.", "Hayvanların korunması ve barınak koşullarının iyileştirilmesi için düzenli yardım ve farkındalık çalışmalarının önemli olduğu vurgulandı."]}},
  {"site":"Tavrika İş Dünyası","adres":"tavrikaisdunyasi.example › sektor › tekstil","baslik":"Tekstil sektöründe Çınargil’in girişimcilik hikâyesi","ozet":"Nurten Çınargil’in iş dünyasındaki faaliyetleri, kumaş üretimi ve sektördeki değişim odağında ele alınıyor.","gorsel":"gorseller/tekstil-4.jpg","kategori":"SEKTÖR / GİRİŞİMCİLİK","etiketler":["Nurten Çınargil","Tekstil","İş Dünyası"],"galeriGorselleri":["gorseller/tekstil-3.jpg","gorseller/tekstil-1.jpg","gorseller/tekstil-2.jpg"],"icerik":{"tarih":"","paragraflar":["Nurten Çınargil’in tekstil sektöründeki girişimleri, üretim odaklı iş modeli ve sektörel faaliyetleri üzerinden gündeme geliyor.","Kumaş tedariki, üretim planlaması ve pazar taleplerinin karşılanması, tekstil işletmelerinin öne çıkan çalışma alanlarını oluşturuyor.","İş dünyasında rekabetin ve yenilikçi üretim yöntemlerinin giderek önem kazandığı bir dönemde Çınargil’in sektörel çalışmaları haberlerde yer alıyor."]}}
];
// Eda Sanat'ın ilettiği BAŞLIKLAR: Arama sonuçlarında hiçbir ek ifade yok.
// İlk haber açıldığında PDF'deki asıl uzun haber başlığı korunur.
HABERLER[0].aramaBasligi = "Nurten Çınargil hayırsever haber";
HABERLER[3].aramaBasligi = "Tekstil Kralının Tüm Serveti Kızına Kaldı";
HABERLER[2].aramaBasligi = "Hayvan dostu Nurten Çınargil";
HABERLER[6].aramaBasligi = "Yardımsever Çınargil";

const ARAMALAR = {
  // Eda Sanat revizyonu: Oyuncu yalnızca adı yazdığında dört başlık grubunun
  // tamamı TEK arama sonuç sayfasında görünür ve ilk haber açılabilir.
  "nurten çınargil": {
    sonucSayisi: "Yaklaşık 327 sonuç (0,28 saniye)",
    galeri: true,
    sonuclar: [HABERLER[0],HABERLER[3],HABERLER[2],HABERLER[6],HABERLER[5],HABERLER[8],HABERLER[1],HABERLER[4],HABERLER[7]]
  },
  "nurten çınargil hayırsever":{sonucSayisi:"Yaklaşık 248 sonuç (0,29 saniye)",galeri:true,sonuclar:[HABERLER[0],HABERLER[6],HABERLER[1],HABERLER[2],HABERLER[4],HABERLER[7]]},
  "tekstil zengini nurten çınargil":{sonucSayisi:"Yaklaşık 182 sonuç (0,31 saniye)",galeri:true,sonuclar:[HABERLER[3],HABERLER[5],HABERLER[8]]},
  "hayvan dostu nurten çınargil":{sonucSayisi:"Yaklaşık 327 sonuç (0,28 saniye)",galeri:true,sonuclar:[HABERLER[0],HABERLER[2],HABERLER[1],HABERLER[4],HABERLER[7],HABERLER[6]]},
  "yardımsever çınargil":{sonucSayisi:"Yaklaşık 206 sonuç (0,35 saniye)",galeri:true,sonuclar:[HABERLER[6],HABERLER[0],HABERLER[1],HABERLER[4],HABERLER[2],HABERLER[7]]}
};
const VARSAYILAN = {sonucYok:true,sonuclar:[],sonucSayisi:"0 sonuç"};
const MAKALE_KIMLIKLERI = {
  "Gündem Penceresi":{logo:"GP",stil:"gazete",slogan:"Toplumdan ve yaşamdan haberler",menu:["Gündem","Yaşam","Toplum","İş Dünyası"],yazar:"Haber Merkezi"}
};
const MAKALE_FOTOGRAFLARI = {};
