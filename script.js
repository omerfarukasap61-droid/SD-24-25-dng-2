// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum ve Dolaşım 2. Döngü 24-25)
// NOT: Kaynak PDF'te "Tüm sorular standart ve doğru cevabı A seçeneğinde olacak şekilde sıralanmıştır" 
// ifadesi yer aldığı için, A şıkkı her zaman doğru cevap olarak ayarlanmıştır.

const questions = [
  {
    "qNumber": "1",
    "question": "Dekubit grafinin hangi durumda alınması uygundur?",
    "options": [
      "Torasentez öncesinde ponksiyon kararı İçin",
      "Klavikula arkasında kuşkulu opasite",
      "Kot kırıklarını görüntülemek için",
      "Mediastinal kitle şüphesi",
      "Az miktardaki promotoraksı göruntülemek için"
    ],
    "correctAnswer": "Torasentez öncesinde ponksiyon kararı İçin"
  },
  {
    "qNumber": "2",
    "question": "Femur boyun kırığı ameliyatının akşamında başlayan nefes darlığı sonrası bilinç durumunda bozukluk gelişen hasta bilahare mekanik ventilatore bağlandı. Muayenesinde bilateral ince raller ile radyografisinde bilateral diffüz opasiteler saptanan bu olgu yağ-emboli sendromu olarak değerlendirildi. Aşağıda verilen muayene bulgularından hangisinin varlığı tanıyı destekler?",
    "options": [
      "Subkonjuktival hemoraji",
      "Siyanoz",
      "Derin hipoksi",
      "Homans pozitifliği",
      "Chvostek belirtisi"
    ],
    "correctAnswer": "Subkonjuktival hemoraji"
  },
  {
    "qNumber": "3",
    "question": "Nefes darlığı ile acile başvuran 62 yaşındaki kadın hastanın muayenesi ve akciger radyografisi normal bulundu. Muhtemel tromboemboli açısından sorgulanan olguda wells skoru 1 bulundu. Serum D-Dimer duzeyi 150 ng/ml bulunan bu olguda tromboemboli açısından hangisi yapılmalıdır?",
    "options": [
      "Ek tetkik gerekmez",
      "V/P sintigrafisi",
      "Alt ekstremite doppler",
      "Ekokardiyografi (EKO)",
      "BT Anjiyo"
    ],
    "correctAnswer": "Ek tetkik gerekmez"
  },
  {
    "qNumber": "4",
    "question": "Aşağıda verilen seçeneklerden hangisi toplumda gelişen pnömoni ile ilgili yanlış bilgi içerir?",
    "options": [
      "Radyografik bulgular bir haftada düzelir",
      "Ates, 48-72 saat içinde düzelir",
      "CRP dorduncu gunde %50 duser",
      "Lokosit sayısı 4. gune kadar normale döner",
      "Öksürük, dispne, halsizlik vb diğer semptomlar 1-2 haftada düzelir."
    ],
    "correctAnswer": "Radyografik bulgular bir haftada düzelir"
  },
  {
    "qNumber": "5",
    "question": "Toplumda gelişen pnömoni tanısı konulan ve vital bulguları stabil olarak değerlendirilen hastanın CURB-65 değeri 0 (sıfır) olarak hesaplandı. Ayrıca kronik herhangi bir hastalığı olmayan erkek hastada tedavi seçeneği hangisi olmalıdır?",
    "options": [
      "Amoksisilin",
      "Makrolid antibiyotik",
      "Uçuncü kuşak sefalosporin",
      "Anti-psödomonal antibiyotik",
      "Klindamisin"
    ],
    "correctAnswer": "Amoksisilin"
  },
  {
    "qNumber": "6",
    "question": "Toplumda gelisen pnomoni tanısı alan olguda tedavi planlama aşamasında aşağıdakilerden hangisi değerlendirmeye alınmaz?",
    "options": [
      "CRP değeti",
      "Hastanın yaşı",
      "Son uç ayda antibiyotik kullanmış olma",
      "Solanum sayısı",
      "Tipik / atipik klinik"
    ],
    "correctAnswer": "CRP değeti"
  },
  {
    "qNumber": "7",
    "question": "Daha once herhangi bir hastalığı bulunmayan 18 yaşındaki sağlık çalışanı olgu, bronkoskopi dezenfeksiyonu sırasında yere dökülen glutaraldehit solusyonunu bir süre ve kapalı ortamda solumak zorunda kalmış. Aynı gün akşamı başlayan nefes darlığı ile acile getirilen olgunun muayenesince bilateral wheezing ve ronküsler saptandı. Sigara içmeyen ve radyografisi normal olan bu olguda tanınız nedir?",
    "options": [
      "RADS",
      "Mesleki KOAH",
      "Mesleki Astim",
      "Bissinozis",
      "Bronşiyolitis obliterans"
    ],
    "correctAnswer": "RADS"
  },
  {
    "qNumber": "8",
    "question": "Gribal şikayetler ile başvuran 54 yaşındaki erkek hastanın akciğer radyografisinde bilateral plevral opasiteler ve kalsifik plevral plaklar saptandi. Bu olgunun mesleği aşağıdakilerden hangisidir?",
    "options": [
      "Tersane işçisi (gemi sökumu, tamiri)",
      "İnek besleyicisi",
      "Marangoz",
      "Zonguldak kömür madeni işçisi",
      "Cam-Vitray iscist"
    ],
    "correctAnswer": "Tersane işçisi (gemi sökumu, tamiri)"
  },
  {
    "qNumber": "9",
    "question": "Araç içi trafik kazası sonrası acile getirilen hastanın muayenesinde sol hemitoraksta solunum sesleri azalmış alındı ve perküsyonda hipersonorite saptandı. Yüzde ve boyunda şişlik ve palpasyonda ciltte krepitasyonlar alinan bu olguda tanı hangisidir?",
    "options": [
      "Pnömotoraks",
      "Hemotoraks",
      "Atelektazi",
      "Yağ embolisi",
      "ARDS"
    ],
    "correctAnswer": "Pnömotoraks"
  },
  {
    "qNumber": "10",
    "question": "Solda plevral sıvı saptanan bir olguda torasentez ile alinan sıvının albumin gradienti 0.7 bulundu. Bu olguda muhtemel tanılar arasında hangisi yer almaz?",
    "options": [
      "Miksödem",
      "Tüberküloz plörezi",
      "Romatoid plörezi",
      "Pankreatit ilişkili plevral sıvı",
      "Mezotelyoma"
    ],
    "correctAnswer": "Miksödem"
  },
  {
    "qNumber": "11",
    "question": "Plevral sıvının radyografik özellikleri ile ilgili yanlış seçeneği İşaretleyiniz?",
    "options": [
      "Serbest plevral sıvıda diyafram sınırları rahatlıkla seçilebilir",
      "Masif sıvıda mediasten karşı tarafa doğru yer değiştirir",
      "PA radyografide sıvının görülebilir olması için minimum 300 cc sivi olmalıdır",
      "Serbest plevral sıvı açıklığı yukarı bakan parabol (damoze hattı) çizer",
      "Fantom tümör ilişkili opasiteler fissür hattı üzerine yerleşir"
    ],
    "correctAnswer": "Serbest plevral sıvıda diyafram sınırları rahatlıkla seçilebilir"
  },
  {
    "qNumber": "12",
    "question": "Göğüs ağrısı şikayeti ile başvuran ve inceleme sonunda sol hemitoraksta masif plevral sıvı saptanan 21 yaşındaki erkek hastaya torasentez yapıldı. Alınan bulanık görünümlü sıvıda 6000 lökosit (%92'si nötrofil), 30 mg/dL trigliserid, 80 mg/dl kolesterol ve 2000 IU/L LDH saptandı. Direkt bakıda bol miktarda gr (+) bakteri görülen bu olguda en uygun tanı hangisidir?",
    "options": [
      "Ampiyem",
      "Şilotoraks",
      "Hemotoraks",
      "Psödoşilotoraks",
      "Ksantokromik sıvı"
    ],
    "correctAnswer": "Ampiyem"
  },
  {
    "qNumber": "13",
    "question": "35 yaşında erkek hasta baş ağrısı nedeniyle ağrı kesici deksketoprofen (NSAI) içtikten 30 dakika sonra kollarında gövdesinde bacaklarında kırmızı kaşıntılı şişlikler ve alt dudağında şişlik gelişince acile size başvuruyor. Ek şikayeti yok. Fizik muayenesinde solunum sesleri doğal, uvulası normal, tansiyon: 100/70 mmHg, Sp02:%98, nb: 88/dk, ss:18/dk saptanıyor. Hastaya ilk olarak hangi tedavinin verilmesi uygundur?",
    "options": [
      "Antihistaminik",
      "Sistemik steroid",
      "Serum fizyolojik intravenöz",
      "Adrenalin intramuskuler",
      "Adrenalin intravenöz"
    ],
    "correctAnswer": "Antihistaminik"
  },
  {
    "qNumber": "14",
    "question": "Astım hastasında hava yolu obstruksiyonunun postbronkodilatör yanıtlı (reversibl) olduğunun gösterilmesi için kullanılan parametrelerden hangisi doğrudur, hangisi reversibl obstruksiyonu gösterir?",
    "options": [
      "Klinik kontroller sırasında, solunum yolu enfeksiyonu yokken, FEV1'de kontroller arasında %12 ve 200 ml'lik artış olması",
      "4 haftalık inhale steroid sonrası FEV1 değerinde bazale göre %12 veya >200 ml artış olması",
      "İki hafta boyunca günde iki kez yapılan PEF tetkikinde; ortalama günlük PEF değişkenliği < 10 olması",
      "Egzersiz provokasyon testinde FEV1'de bazale göre >10 ve 100 ml düşüş olması",
      "Metakolin ile yapılan bronş provokasyon testinde FEV1'de %12 düşüş olması"
    ],
    "correctAnswer": "Klinik kontroller sırasında, solunum yolu enfeksiyonu yokken, FEV1'de kontroller arasında %12 ve 200 ml'lik artış olması"
  },
  {
    "qNumber": "15",
    "question": "Aşağıdaki ilaçlardan hangisi birinci basamak tüberküloz tedavisinde kullanılan İlaçlardan değildir?",
    "options": [
      "Kanamisin",
      "Rifampisin",
      "Isoniazid",
      "Etambutol",
      "Streptomisin"
    ],
    "correctAnswer": "Kanamisin"
  },
  {
    "qNumber": "16",
    "question": "Aşağıdakilerden hangisi normal akciğer sesidir?",
    "options": [
      "Veziküler ses",
      "Frotman",
      "Ral",
      "Ronkus",
      "Wheezing"
    ],
    "correctAnswer": "Veziküler ses"
  },
  {
    "qNumber": "17",
    "question": "Aşağıdakilerden hangisi çomak parmak nedenleri arasında gösterilemez?",
    "options": [
      "Pulmoner emboli",
      "Akciğer karsinomu",
      "Siyanotik kongenital kap hastalıkları",
      "Bronşiektazi",
      "Hepatik siroz"
    ],
    "correctAnswer": "Pulmoner emboli"
  },
  {
    "qNumber": "18",
    "question": "Aşağıdaki bulgulardan hangisi inspeksiyon ile saptanamaz?",
    "options": [
      "Matite artışı",
      "Fıçı goğus",
      "Pektus carinatum",
      "Harrison oluğu",
      "Boyun venoz dolgunluğu"
    ],
    "correctAnswer": "Matite artışı"
  },
  {
    "qNumber": "19",
    "question": "33 yaş erkek, 6 yıldır olan, ilkbaharda artan, o dönemde 3 hafta süren, haftada 2-3 gün olan hapşırık, burun akıntısı ve kaşıntısı şikayeti ile başvurdu. Şikayetleri günluk işlerine engel olmuyor, işine gidebiliyormuş. Rahat uyuyabiliyor, sabah evden çıkınca hapşırmaya başlıyormuş. Bu şikayetleri için hiç tedavi almamış. Deri prik testinde Ot karışımı (polen) pozitif saptandı. Bu hastada tedavide oncelikle hangi ilaç kullanılabilir?",
    "options": [
      "oral antihistaminik",
      "intranazal kortikosteroid",
      "intranazal ipratropium",
      "lökotrien reseptör antagonisti",
      "oral kortikosteroid"
    ],
    "correctAnswer": "oral antihistaminik"
  },
  {
    "qNumber": "20",
    "question": "Astım nedeni ile tedavi alan hastanızın tetkiklerine baktığınızda hipopotasemi saptarsanız, aşağıdaki ilaç gruplarından hangisinin buna yol açma riski en yüksektir?",
    "options": [
      "Inhale uzun etkili beta2 agonistler",
      "Inhale kortikosteroidler",
      "Sistemik steroidler",
      "Inhale antikolinerjikler",
      "Antilökotrienler"
    ],
    "correctAnswer": "Inhale uzun etkili beta2 agonistler"
  },
  {
    "qNumber": "21",
    "question": "28 yaş kadın hastanın 2 yıldır astımı mevcut, astım tedavisi almıyor, astım tanısı kanıtlı, haftada 2-3 kez nefes darlığı, hırıltı şikayeti olurmuş. Ancak 3-4 gündür artan nefes darlığı, hırıltı, öksürük nedeniyle atak ile size başvuruyor. Solunum fonksiyon testinde öncesine göre düşüş mevcut, hafif obstruksiyonu var. Hastaya duzenli astım tedavisi için aşağıdaki tedavilerden hangisi ile başlanması en uygundur?",
    "options": [
      "Orta doz IKS- Formoterol",
      "Gereğinde duşük doz IKS- Formoterol",
      "Düşük doz IKS- LABA",
      "Düşük doz IKS- Formoterol",
      "Yüksek doz IKS- Formoterol"
    ],
    "correctAnswer": "Orta doz IKS- Formoterol"
  },
  {
    "qNumber": "22",
    "question": "Solunum Fonksiyon Testleri (SFT) ile ilgili aşağıda verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "Difüzyon kapasitesi (DLCO) amfizemli hastalarda artmış olarak saptanır",
      "Restriktif hastalıklarda FEV1/FVC değişmez ya da artar",
      "Obstrüktif akciğer hastalıklarında ekspiryum suresi uzamıştır",
      "Obtruktif hastaliklarda FEV1/FVC oranı azalır",
      "Restriktif akciğer hastalıklarında akciğer volumleri azalır"
    ],
    "correctAnswer": "Difüzyon kapasitesi (DLCO) amfizemli hastalarda artmış olarak saptanır"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisi Alfa 1 Antitripsin eksikliği düşündüren durumlardan biri değildir?",
    "options": [
      "Hastanın sık atak geçirmesi",
      "Erken yaşta gelişen KOAH",
      "Amfizemin alt loblarda yerleşmiş olması",
      "Sigara içme öyküsünün olmaması",
      "Ailede alfa 1 antitripsin öyküsünün olması"
    ],
    "correctAnswer": "Hastanın sık atak geçirmesi"
  },
  {
    "qNumber": "24",
    "question": "Aşağıdaki PA AC grafisi bulgularından hangisi KOAH'a ozgu değildir?",
    "options": [
      "Alt zonlarda retiküler gölgelenme artışı",
      "Diyafragmalarda düzleşme",
      "Damla kalp bulgusu",
      "Retrosternal havalı alanda genişleme (Lateral grafi bulgusu)",
      "Interkostal aralıklarda genişleme"
    ],
    "correctAnswer": "Alt zonlarda retiküler gölgelenme artışı"
  },
  {
    "qNumber": "25",
    "question": "Aşağıda verilen DLCO'nun azaldığı durumlardan hangisi yanlıştır?",
    "options": [
      "Polisitemi",
      "Amfizem",
      "Interstisyel akciğer hastalıkları",
      "Obstrüktif akciğer hastalıkları",
      "Pulmoner Emboli"
    ],
    "correctAnswer": "Polisitemi"
  },
  {
    "qNumber": "26",
    "question": "Aşağıdakilerden hangisi hastaya solunum fonksiyon testi yapılmadan önce sağlanması gereken şartlardan değildir?",
    "options": [
      "Hastanın BMI'I (Body Mass Index) 40'ın altında olmalı",
      "Son 4 saat içinde kısa etkili bronkodilatör kullanmamış olmalı",
      "4 saat içinde alkol almamış olmalı",
      "Son 30 dakika içinde egzersiz yapmamış olmalı",
      "Göğus ve karın hareketlerini kısıtlayacak şekilde dar giysiler giymemiş olmalı"
    ],
    "correctAnswer": "Hastanın BMI'I (Body Mass Index) 40'ın altında olmalı"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdakilerden hangisi KOAH'da steroid tedavisi endikasyonlarından değildir?",
    "options": [
      "Tekrarlayan pnömoni geçirme oykusu olması",
      "Alevlenme dönemi",
      "Yılda 2 veya daha fazla en az orta şiddette alevlenme öyküsü",
      "Kan eozinofil düzeyinin 300x10^3/uL'nin üzerinde olması",
      "Eşlik eden astımın bulunması"
    ],
    "correctAnswer": "Tekrarlayan pnömoni geçirme oykusu olması"
  },
  {
    "qNumber": "28",
    "question": "Tüberküloz tedavisinde kortikosteroid kullanım endikasyonlarından yanlış olanı işaretleyiniz",
    "options": [
      "Nüks Tbc olguları",
      "Ağır milier Tbc",
      "Hava yolu obstrüksiyonu ile seyreden Tbc larenjit",
      "Tbc perikardit",
      "Tbc menenjit"
    ],
    "correctAnswer": "Nüks Tbc olguları"
  },
  {
    "qNumber": "29",
    "question": "Aşağıdakilerden hangisi KOAH hastasında alevlenmeye yol açacak sebepler arasında sayılamaz?",
    "options": [
      "Erkek cinsiyet",
      "Alt solunum yolu enfeksiyonları",
      "Tedavi uyumsuzluğu",
      "Pulmoner emboli",
      "Hava kirliliğine maruziyet"
    ],
    "correctAnswer": "Erkek cinsiyet"
  },
  {
    "qNumber": "30",
    "question": "Astım atak ile başvuran bir hastada aşağıdakilerden hangisi atağa yol açmış olamaz?",
    "options": [
      "Serum total IgE'sinin 1000 KU/L olması",
      "Inhale kortikosteroid dozunun düşük olması",
      "Nonsteroid antiinflamatuvar ilaç kullanması",
      "Viral üst solunum yolu enfeksiyonu geçirmesi",
      "Alerjisi olan kedi ile aynı ortamda bulunması"
    ],
    "correctAnswer": "Serum total IgE'sinin 1000 KU/L olması"
  },
  {
    "qNumber": "31",
    "question": "45 yaş erkek hastanın 10 haftadır öksurüğu olup aşağıdaki nedenlerden hangisi öncelikle düşünülmez?",
    "options": [
      "Pnömoni",
      "Gastroözofageal reflu",
      "ACE inhibitörü ilacı kullanımı",
      "Astım",
      "Üst hava yolu öksürük sendromu"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "32",
    "question": "Kronik öksürüğü olan hastalarda aşağıdakilerden hangisi ikinci basamağa yönlendirmemiz gereken uyarıcı (red flags) bulgulardan değildir?",
    "options": [
      "Reflü şikayeti",
      "Kan tükürmek",
      "Ses kısıklığı",
      "Kilo kaybı",
      "Sigara kullanımı"
    ],
    "correctAnswer": "Reflü şikayeti"
  },
  {
    "qNumber": "33",
    "question": "Yirmi altı yaşında banka memuru kadın hasta 10 yıldır sigara kullanmaktaymış, Polikliniğinize sigara bırakmak için başvurdu. Bu süre Içerisinde 2 kez sigarayı en uzun 2 gün süre ile birakmış. Yaz tatiline gidince arkadaş etkisi ile tekrar başlamış. başvuruda günlük 22 adet sigara içiyormuş Hastanın FNBT skoru 18 ve ilk sigarasını uyanır uyanmaz ilk 5 dakika içerisinde İçiyormuş. Bu hasta için davranış tedavisine ek olarak aşağıdakilerden hangi tedaviyi eklerdiniz?",
    "options": [
      "Nikotin Bandı 21mg/24 saatlik",
      "Nikotin pastili 2mg",
      "Nikotin sakızı 2mg",
      "Nikotin bandi 7mg/24 saatlik",
      "Nikotin bandı 14 mg/24 saatlik"
    ],
    "correctAnswer": "Nikotin Bandı 21mg/24 saatlik"
  },
  {
    "qNumber": "34",
    "question": "Aşağıdakilerden hangisi ruptüre Kist Hidatik goruntü bulgusudur?",
    "options": [
      "Çift kubbe",
      "Hampton",
      "Satellit",
      "Galaxy",
      "Yumurta kabuğu"
    ],
    "correctAnswer": "Çift kubbe"
  },
  {
    "qNumber": "35",
    "question": "Bağ Doku Hastalıkların'da en sık bronşektazi birlikteliği olan hangisidir?",
    "options": [
      "Sjögren",
      "RA",
      "SLE",
      "Dermatomiyozit",
      "Polikondritit"
    ],
    "correctAnswer": "Sjögren"
  },
  {
    "qNumber": "36",
    "question": "Sakküler bronşektazi için hangisi doğrudur?",
    "options": [
      "Şekilleri düzensizdir",
      "Brons dallanması normaldir",
      "Havayolları yer yer daralmıştır",
      "Distale gittikçe çapı küçülmez",
      "Bronş duvarı kalındır"
    ],
    "correctAnswer": "Şekilleri düzensizdir"
  },
  {
    "qNumber": "37",
    "question": "Aşağıdakilerden hangisi santral etkili antitüssiftir?",
    "options": [
      "Kodein",
      "Pentoksiverin",
      "Oksalamin",
      "Butamirat",
      "Levodropropizin"
    ],
    "correctAnswer": "Kodein"
  },
  {
    "qNumber": "38",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 54 yaşında erkek hasta başvuruyor. Daha önce 5 kez bırakma girişimi olmuş ve en uzun 1 gun içmemiş. Hasta 10 yıldır günde 10 adet sigara içerken son 2 aydır 40 adete çıkarmış. İlk sigarasını sabah uyandıktan sonraki ilk 5 dakika içinde İçiyormuş. Bu hastanın tedavisini nasıl planlarsınız?",
    "options": [
      "Tedavi öncesi psikiyatri konsültasyonu isterim",
      "Sadece davranış tedavisi öneririm",
      "Sadece nikotin pastili başlarım",
      "Sadece Bupropion başlarım",
      "Sadece Vareniklin başlarım"
    ],
    "correctAnswer": "Tedavi öncesi psikiyatri konsültasyonu isterim"
  },
  {
    "qNumber": "39",
    "question": "Aşağıdakilerden hangisi solunum yetmezliğinin tanımıdır?",
    "options": [
      "Deniz seviyesinde, oda havası solurken arter kanında PaO2'nin <60mmHg ve/veya PaCO2'nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2'nin <60mmHg ve/veya PaCO2'nin >45 mmHg olması",
      "Deniz seviyesinde, oksijen tedavisine rağmen arter kanında PaO2 <60mmHg ve/veya PaCO2'nin <45 mmHg olması",
      "Deniz seviyesinde, oda havasında venoz kanda PaO2'nin <60mmHg ve/veya PaCO2'nin >50 mmHg olması",
      "Deniz seviyesinde, oda havasında venoz kanda PaO2'nin <55mmHg ve/veya PaCO2'nin >45 mmHg olması"
    ],
    "correctAnswer": "Deniz seviyesinde, oda havası solurken arter kanında PaO2'nin <60mmHg ve/veya PaCO2'nin >45 mmHg olması"
  },
  {
    "qNumber": "40",
    "question": "Hangisi yoğun bakımda sık görülen tip 4 solunum yetmezliği nedeni ve mekanizmasını beraber içermektedir?",
    "options": [
      "Septik sok Laktik asidoz",
      "Septik şok-Ketoasidor",
      "Atelektasi-Surfaktan kaybı",
      "Pulmoner Emboli-Perfüzyon bozukluğu",
      "Pnömoni-V/P dengesizliği"
    ],
    "correctAnswer": "Septik sok Laktik asidoz"
  },
  {
    "qNumber": "41",
    "question": "Aşağıdakilerden hangisi ARDS Berlin kriterlerinden değildiz?",
    "options": [
      "Pa02/Fi02 oranı 300 mmHg olmalidir",
      "Pulmoner ödeme bilateral opasiteler eşlik etmeli (başka bir nedene bağlı olmaksızın)",
      "Solunumsal şikayetler en az i hf olmalı veya bir önceki haftaya göre koruleşmeli",
      "Zeminde Kalp yetmezliği olmamalı (EKO ile dışlanmals)",
      "Pa02/Fi02 oran < 300 mmHg olmalidir"
    ],
    "correctAnswer": "Pa02/Fi02 oranı 300 mmHg olmalidir"
  },
  {
    "qNumber": "42",
    "question": "65 yaşında, erkek hasta acil servise başvurdu. Hastanın hikayesinde, birkaç gündür süren artmia oksürük, nefes darlığı ve sarı-yeşil renkil balgam çıkarma şikayetleri bulunuyor. Ateşi 38.5 C'ye kadar çıkmış ve genel halsizlik mevcut. Hasta yakın zamanda geçirdiği Inme nedeniyle yutma guçluğu yaşıyor ve beslenme sırasında birkaç kez oksurdüğünü belirtiyor. Özgeçmişinde hipertansiyon ve diyabet öyküsü var. Akciğer oskultasyonunda sağ alt lobda kaba raller duyuluyor. Göğüs röntgeni (X-ray) bulguları: Sağ alt lobda konsolidasyon alanları mevcut. Alveolar infiltratlar belirgin. Diafragmanın sağ kubbesi altında minimal pleural effuzyon izleniyor.",
    "options": [
      "Aspirasyon pnomonisi",
      "Bakteriyel pnomoni",
      "Akut bronşit",
      "Viral pnomoni",
      "Kronik obstrüktif akciğer hastalığı (KOAH) alevlenmesi"
    ],
    "correctAnswer": "Aspirasyon pnomonisi"
  },
  {
    "qNumber": "43",
    "question": "Aşağıdaki arter kan gazı bulgularına göre hastada hangi asit-baz bozukluğu vardır ve kompansasyon durumu nasıldır? pH: 7.48, PaCO2: 52 mmHg, HCO3-: 35 mEq/L, Pa02: 90 mmHg, Sa02: %96",
    "options": [
      "Metabolik alkaloz, de-kompanse solunum asidozu",
      "Kompanze metabolik alkaloz",
      "Akut solunum alkalozu",
      "Solunum anidozu, tam kompanse",
      "Solunum asidozu, dekompanse"
    ],
    "correctAnswer": "Metabolik alkaloz, de-kompanse solunum asidozu"
  },
  {
    "qNumber": "44",
    "question": "Aşağıdakilerden hangisi veya hangileri rteriyel ve venoz kan gazı analizi arasındaki temel farklardır?\nI- Venoz kan gazında PaCO2 arter kan gazından daha yüksektir\nII- Arter kanında pH, venoz kana göre her zaman daha duşüktur\nIII- Venöz kanda PvO2, arter kanındaki Pa02'den daha yüksektir\nIV- Arter kan gazında Pa02 venoz kan gazındaki Pv02'den daha yuksektir",
    "options": [
      "I-IV",
      "Sadece IV",
      "I-II-IV",
      "I-II-III",
      "II-III-IV"
    ],
    "correctAnswer": "I-IV"
  },
  {
    "qNumber": "45",
    "question": "Aşağıdaki hasta gruplarından hangisi non-invaziv ventilasyona en uygun aday değildir?",
    "options": [
      "Şiddetli pH duşuşu ve hemodinamik Instabilitesi olan hastalar",
      "Akut hiperkapnik solumum yetmezliği olan KOAH hastaları",
      "Kaip yetmezliği sonucu gelişen akut pulmoner odemli hastalar",
      "Postoperatif dönemde hafif solunum sıkıntısı olan hastalar",
      "Hafif-orta hiperkapni ile seyreden uyku apness hastaları"
    ],
    "correctAnswer": "Şiddetli pH duşuşu ve hemodinamik Instabilitesi olan hastalar"
  },
  {
    "qNumber": "46",
    "question": "Oksijen destek sistemlerinden hangisiyle en duşük oksijen desteği sağlanır?",
    "options": [
      "Nazal Kanul",
      "Venturi Maske",
      "Oro-nazal maske",
      "Rezervuar maske",
      "Yüksek akış oksijen destek sistemi"
    ],
    "correctAnswer": "Nazal Kanul"
  },
  {
    "qNumber": "47",
    "question": "Non-Invaziv mekanik ventilasyon (NIMV) ile Invaziv mekanik ventilasyonu (IMV) karşılaştıran açıklamalardan hangisi veya hangileri doğrudur?\nI- NIMV yoğun bakımlarda kullanılmaz IMV kullanılır.\nII- NIMV de, IMV de maske ile uygulanır.\nIII- NIMV solunum yetmezliğinde kullanılmaz iken IMV solunum yetmezliğinde kullanılır.",
    "options": [
      "Hiç biri",
      "Hepsi",
      "II-III",
      "I-III",
      "Yalnız III"
    ],
    "correctAnswer": "Hiç biri"
  },
  {
    "qNumber": "48",
    "question": "Kucuk hucreli dışı akciğer kanserinin medikal tedavisinde aşağıdakilerden hangisi kullanılmaz?",
    "options": [
      "Irinotekan",
      "Gemsitabine",
      "Paxitaksel",
      "Vinorelbine",
      "Pemetrexate"
    ],
    "correctAnswer": "Irinotekan"
  },
  {
    "qNumber": "49",
    "question": "Acil unitesine şiddetli göğüs ağrısı ile başvuran hastanın EKG sinde D2, D3, AVF'de 2 mm ST elevasyonu ve D1 ve AVL'de ST depresyonu izleniyor.. Bu sırada hastaya dilalti nitrat veriliyor ve aniden kan basıncı 140/90 mmhg'dan 70/40 mmhgya duşuyor. Kan basıncındaki bu ani duşmenin muhtemel nedeni aşağıdakilerden hangisi olabilir?",
    "options": [
      "Akut sağ ventrikül miyokard infarktüsü",
      "Akut ciddi triküspit ve pulmoner yetmezliği",
      "Akut pulmoner emboli",
      "Akut mitral yetmezliği",
      "Perikardiyal tamponad"
    ],
    "correctAnswer": "Akut sağ ventrikül miyokard infarktüsü"
  },
  {
    "qNumber": "50",
    "question": "Akut miyokard infarktüsü geçirmekte olan bir hastada, aşağıdakilerden hangisi beta bloker kullanımı için kesin kontrendikasyon oluşturmaz ?",
    "options": [
      "PR intervalinin < 0.20 sn olması",
      "Aktif astma.",
      "2. Derece AV blok",
      "Sistolik kan basıncının < 90 mmhg olması",
      "Kalp h12150/dak. olması"
    ],
    "correctAnswer": "PR intervalinin < 0.20 sn olması"
  },
  {
    "qNumber": "51",
    "question": "Daha önceden bilinen sağlık sorunu olmayan 65 yaşında bir kadın hasta, son 2 haftadır merdiven çıkmakla başlayan ve son gunlerde 2-3 adım atmakla ortaya çıkan, baskı tarzında bir göğüs ağrısından bahsediyor. Ağrının dinlenmekle 5-10 dakikada geçtiğini ekliyor. Hastanın bu şikayetleri aşağıdaki tanılardan hangisine uyar?",
    "options": [
      "Kararsız anjina pektoris",
      "Akut perikardit",
      "Kararlı anjina pektoris",
      "Koroner vazospazm",
      "Mikrovasküler hastalık"
    ],
    "correctAnswer": "Kararsız anjina pektoris"
  },
  {
    "qNumber": "52",
    "question": "Aşağıdaki EKG bulgularından hangisi ani kardiyak ölüm riski göstergesi olarak değerlendirilemez ?",
    "options": [
      "Mobitz tip 1 blok",
      "Kısa QT mesafesi (<320 msn)",
      "Belirgin sol ventrikül hipertrofisi",
      "Duzeltimiş QT mesafesi 500 msn olması",
      "V1-V2 de sağ dal bloğu gorunumünde 2mm ve uzeri j noktası (ST segmenti) elevasyonu"
    ],
    "correctAnswer": "Mobitz tip 1 blok"
  },
  {
    "qNumber": "53",
    "question": "Akciğer kanseri tanısı olan bir hasta göğus ağrısı, nefes darlığı ve senkop şikayeti ile acil servise başvuruyor. Fizik muayenede belirgin juguler dolgunluk dışında patoloji tespit edilmiyor. Tansiyonu 80/60 ölçülen hastada hangisi en olası tanılar arasında yer almaz?",
    "options": [
      "Akut akciğer ödemi",
      "Akut inferior MI",
      "Akut pulmoner emboli",
      "Kardiyak tamponad",
      "Aort diseksiyonu"
    ],
    "correctAnswer": "Akut akciğer ödemi"
  },
  {
    "qNumber": "54",
    "question": "Aşağıdakilerden hangisi duşük EF'li kronik kalp yetersizliği tedavisinde belirgin kontrendikasyon olmadığı sürece mutlaka uygulanması gereken tedavilerden değildir?",
    "options": [
      "Digoxin",
      "Spironolakton",
      "ARNI",
      "Beta bloker",
      "SGLT21"
    ],
    "correctAnswer": "Digoxin"
  },
  {
    "qNumber": "55",
    "question": "Acil servise nefes darlığı ile gelen, ortopne ve PND tarifleyen, juguler dolgunluğu olan fakat akciğer raileri olmayan, pretibial ödemi olmayan, cildi ve mukozaları kuru, apikal odakta S3 duyulan, tansiyonu 80/60 ölçulen bir hastada uygun tedavi hangi seçenekte doğru olarak verilmiştir?",
    "options": [
      "Pozitif inotrop (vazodilatasyon yapmayan)",
      "Yüksek doz diuretik",
      "Nitrat",
      "Levosimandan",
      "Diüretik+ nitrat"
    ],
    "correctAnswer": "Pozitif inotrop (vazodilatasyon yapmayan)"
  },
  {
    "qNumber": "56",
    "question": "Aşağıdaki durumların hangisinde Kussmaul bulgusu beklenmez ?",
    "options": [
      "İleri aort darlığı",
      "Kalp tamponadı",
      "Restriktif kardiyomiyopati",
      "Trikuspit darlığı",
      "Vena kava süperiyor sendromu"
    ],
    "correctAnswer": "İleri aort darlığı"
  },
  {
    "qNumber": "57",
    "question": "KARDİYOLOJİ POLİKLİNİĞİNE KONTROL AMAÇLI BAŞVURAN HİPERTANSİF HASTANIN EKG'Sİ AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "SOL DAL BLOGU",
      "SAĞ DAL BLOĞU",
      "DİLATE KARDİYOMİYOPATİ",
      "WOLF PARKINSON WHITE SENDROMU",
      "KARDİYAK PACEMAKER"
    ],
    "correctAnswer": "SOL DAL BLOGU"
  },
  {
    "qNumber": "58",
    "question": "ACİL SERVİSE 30 DK. DIR DEVAM EDEN ANGINA ŞİKAYETİ İLE BAŞVURAN 58 YAŞINDAKİ KADIN HASTANIN EKG'Sİ AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "ST YÜKSELMESİZ AKUT KORONER SENDROM",
      "ANTERIOR MI",
      "INFEROPOSTEROLATERAL MI",
      "YUKSEK LATERAL MI",
      "AKUT PERİKARDIT"
    ],
    "correctAnswer": "ST YÜKSELMESİZ AKUT KORONER SENDROM"
  },
  {
    "qNumber": "59",
    "question": "ACİL SERVİSE SENKOP ATAĞI İLE BAŞVURAN HASTANIN EKG'Sİ AŞAĞIDAKİ GİBİDİR. OLASI TANINIZ NEDİR?",
    "options": [
      "AV TAM BLOK",
      "MOBITZ TİP 2, 2. DERECEDEN AV BLOK",
      "MOBITZ TIP 2, 1. DERECEDEN AV BLOK",
      "SINOS BRADİKARDİSİ",
      "YAVAŞ VENTRİKÜL CEVAPLI ATRIAL FIBRILASYON"
    ],
    "correctAnswer": "AV TAM BLOK"
  },
  {
    "qNumber": "60",
    "question": "Acil servise çarpıntı, baş dönmesi, baygınlık şikayeti ile baş vuran 28 yaşındaki kadın hastanın hastanın EKG'si aşağıdaki gibidir.",
    "options": [
      "Atriyoventriküler nodal reentran taşikardi",
      "Ventriküler taşikardi",
      "Hızlı ventrikul cevaplı atriyal fibrilasyon",
      "Sinüs taşikardiai",
      "Atrial flutter"
    ],
    "correctAnswer": "Atriyoventriküler nodal reentran taşikardi"
  },
  {
    "qNumber": "61",
    "question": "Yeni tespit edilmiş hipertansif bir vakaya aşağıdaki ilaçlar gruplarından hangisi ilk seçeneklerden biri olarak verilmez?",
    "options": [
      "Alfa blokerleri.",
      "Anjiotensin reseptör blokerleri",
      "ACE inhibitorleri",
      "Nondihidropiridin grubu kalsiyum kanal blokerleri.",
      "Dihidropridin grubu kalsiyum kanal blokerleri."
    ],
    "correctAnswer": "Alfa blokerleri."
  },
  {
    "qNumber": "62",
    "question": "Aşağıdakilerden hangisi Takotsubo cardiomyopathy'nin özelliklerinden değildir?",
    "options": [
      "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi.",
      "Bölgesel sistolik disfonksiyon",
      "Koroner arterlerin normal olması",
      "Myokard infarktüsünü taklit etmesi (troponin yuksekliği)",
      "Aşırı katekolamin salınımının myokard üzerine etkileri sonucu oluşması"
    ],
    "correctAnswer": "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi."
  },
  {
    "qNumber": "63",
    "question": "Perikardit ve miyokardit ayırımında aşağıdakillerden hangisinin yeri yoktur ?",
    "options": [
      "Koroner anjiografi",
      "Troponin",
      "Elektrokardiyografi",
      "Ekokardiyografi",
      "Kardiyak MR"
    ],
    "correctAnswer": "Koroner anjiografi"
  },
  {
    "qNumber": "64",
    "question": "45 yaşında bayan hasta 3 haftadır olan halsizlik şikayeti ile basvuruyor. İştahsızlığı ve 38 derece ateşi olan hastanın tansiyonu 90/60 mm hg, nabiz 100/dk, apekste sistolik üfürlümü mevcut. Akciğerler dinlemekle normal, hemoglobin 10 gr/dl, lokosit 15000, kreatinin 0,9 mg/dl, alınan kan kültürleri negatif, idrar tetkikinde patolojik bulgu yok. Hastanın ateşleri devam etmekte ve yatışının 3. gününde hastada disfazi (konuşma bozukluğu) gelişti. Bu hasta ile ilgili hangisi doğrudur?",
    "options": [
      "Mutlaka transozofageal ekokardiyografi yapılmalıdır",
      "Transtorasik ekokardiyografide vejetasyon yoksa infektif endokardit olamaz",
      "Kan kültürü negatif olduğu için infektif ekokardit dışlanmış olur",
      "Kültürde üreme olmadan antibiyoterapi başlanmamalıdır",
      "Vejetasyon büyüklüğünden bağımsız acil cerrahi endikasyonu vardır"
    ],
    "correctAnswer": "Mutlaka transozofageal ekokardiyografi yapılmalıdır"
  },
  {
    "qNumber": "65",
    "question": "Yeni tanı almış genç hipertansiť bayanda aşağıdakilerden hangisine başlangıçta bakmazsınız?",
    "options": [
      "Renal dopler ultrasonografi",
      "Lipid paneli",
      "Kan sayımı",
      "Açlık kan şekeri",
      "Kan kreatinin düzeyi"
    ],
    "correctAnswer": "Renal dopler ultrasonografi"
  },
  {
    "qNumber": "66",
    "question": "Aşağıdaki hastalıklardan hangisi miyokardiyal iskemi nedeni olamaz ?",
    "options": [
      "Miyokardit",
      "Hipertrofik kardiyomiyopati",
      "Hipoksi",
      "Anemi",
      "Taşiaritmiler"
    ],
    "correctAnswer": "Miyokardit"
  },
  {
    "qNumber": "67",
    "question": "Kronik böbrek yetmezliği (Kreatin 2.5) ve ayak ampütasyon öyküsü olan, 48 yaşındakı erkek hasta kardiyoloji polikliniğine stabil anjina pektoris atakları ile başvuruyor. Çekilen istirahat EKG'si normal ve ekokardiyografisinde duvar hareket kusuru saptanmayan hastanın Test Öncesi Olasılığı 22 olarak belirleniyor. Bu hasta için koroner arter hastalığı tanısını koymada en uygun yaklaşım hangisidir?",
    "options": [
      "Stres ekokardiyografi yapılmalıdır.",
      "Koroner bilgisayarlı tomografi çekilmelidir.",
      "Koroner anjiyografi yapılmalıdır.",
      "Kardiyak MR yapılmalıdır.",
      "Egzersizle miyokard perfüzyon sintigrafisi çekilmelidir."
    ],
    "correctAnswer": "Stres ekokardiyografi yapılmalıdır."
  },
  {
    "qNumber": "68",
    "question": "ST elevasyonsuz akut koroner sendrom tanısı alan hastalarda aşağıdaki durumların hangisinde tanıdan 2 saat içinde perkutan koroner işlem yapılması gerekmez?",
    "options": [
      "GRACE risk skoru > 140 olması",
      "Akut mitral yetmezliği gelişmesi",
      "Ventriküler fibrilasyon gelişmes!",
      "Kardiyojenik şok tablosu",
      "EKG'de > 6 derivasyonda > 1 mm ST çökmesi ile beraber AVR ve/veya Vi de elevasyon izlenmesi"
    ],
    "correctAnswer": "GRACE risk skoru > 140 olması"
  },
  {
    "qNumber": "69",
    "question": "Aşağıdaki ritm bozukluklarından hangisinde Beta Bloker bir İlaçla tedavi önerilmez ?",
    "options": [
      "ANTIDROMİK AVRT",
      "AVNRT",
      "SINUS TAŞİKARDİSİ",
      "ATRIAL TAŞİKARDI",
      "ORTODROMİK AVRT"
    ],
    "correctAnswer": "ANTIDROMİK AVRT"
  },
  {
    "qNumber": "70",
    "question": "Hangi atriyal fibrilasyonlu hasta grubunda kardiyoversiyon ilk seçilecek tedavi şeklidir?",
    "options": [
      "yeni başlayan ve hemodinamik olarak dekompanzasyon bulgulari gösteren Af li hasta",
      "bir yıldan beri devam eden nefes darlığı ve tansiyon yuksekliği ile gelen Af li hasta",
      "Protez kapak ameliyatlı olan 10 yıldan beri hız kontrollü Af lu hastanın ortalama kalp hızının 130 'a çıkması ve hastanın halsizlik şikayetinin gelişmesi üzerine acile gelmesi Acilde yapılan muayenede hasta normotansifdir.",
      "paroksismal Af nedeniyle takipte olan hastanın geldiği acil serviste yapılan muayenesinde taşlaritmi dışında herhangi bir bulguya rastalnmaması",
      "persistan Af tanısı alan ve digoksin kullanan bir hastada gelişen taşikardinin ve bradikardinin eşlik ettiği yeni bir ritmin ortaya çıkması Hasta bulantı ve iştahsızlık dışında hemodinamik olarak rahattır.."
    ],
    "correctAnswer": "yeni başlayan ve hemodinamik olarak dekompanzasyon bulgulari gösteren Af li hasta"
  },
  {
    "qNumber": "71",
    "question": "Kardiyoversiyonla ilişkili ifadelerden hangisi yanlıştır?",
    "options": [
      "Sinus aritmisinde en etkili tedavidir",
      "Hemodinamiyı bozan AVNRT li bir hasta hastanede ise mutlaka yapılmalıdır",
      "Genel durum bozukluğu ve tansiyon düşüklüğü yapan ortodromik AVRT li hasta hastanede ise mutlaka yapılmalıdır",
      "Nabiz alınabilen ama genel durum bozukluğu yapan VI lerde mutlaka yapılmalıdır",
      "Atrial fibrilasyonla gelen ve spontan sinüse dönmeyen hastalarda TEE sonrasında LAA de trombüs yoksa elektif olarak yapılabilir"
    ],
    "correctAnswer": "Sinus aritmisinde en etkili tedavidir"
  },
  {
    "qNumber": "72",
    "question": "Atrial fibrilasyon sinflamasında stage 4 de ne bulunur?",
    "options": [
      "Permanent Af",
      "Paroksismal Af",
      "Long standing persistan Af",
      "Persistan Af",
      "Pre Af dönemi"
    ],
    "correctAnswer": "Permanent Af"
  },
  {
    "qNumber": "73",
    "question": "QT mesafesi uzamış olan bir hastada gelişen aritmi hangisidir?",
    "options": [
      "Torsades pointes VT",
      "Atriyal taşikardi",
      "1. derece av blok",
      "Atriyal fibrilasyon",
      "AVNRT"
    ],
    "correctAnswer": "Torsades pointes VT"
  },
  {
    "qNumber": "74",
    "question": "Aşağıdakilerden hangisi asemptomatik ileri mitral yetmezliğinde cerrahi endikasyon değildir?",
    "options": [
      "Sağ atriyumun genişlemesi",
      "Sol ventrikül ejeksiyon fraksiyonunun düşmesi.",
      "Sol ventrikul çaplarının artması",
      "Pulmoner hipertansiyon gelişimi",
      "Atrial fibrilasyon gelişimi"
    ],
    "correctAnswer": "Sağ atriyumun genişlemesi"
  },
  {
    "qNumber": "75",
    "question": "Aşağıdaki hastalıkların hangisi sistolik üfürüm duyulmaz ?",
    "options": [
      "Aort Yetmezliği",
      "Mitral Yetmezliği",
      "Hipertrofik Obstrüktif Kardiyomyopati",
      "Ventriküler Septal Defekt",
      "Bicuspit kapak zemininde gelişen aort darlığı."
    ],
    "correctAnswer": "Aort Yetmezliği"
  },
  {
    "qNumber": "76",
    "question": "Aşağıdakilerden hangisi mitral darlığı için yanlıştır ?",
    "options": [
      "Sinüs ritminde olan ciddi mitral darlığı hastalarında inme Önlenmesi için tedaviye oral antikoagülan ilaç eklenmelidir.",
      "En sik sebebi mitral kapağın romatizmal tutulumudur.",
      "Birinci kalp sesinin şiddeti artar.",
      "Geç diastolde ufurumün şiddeti artar.",
      "Kapak alanı 1,5 cm2 nin altında olan semptomatik hastalara balon ya da cerrahi tedavi yapılmalıdır."
    ],
    "correctAnswer": "Sinüs ritminde olan ciddi mitral darlığı hastalarında inme Önlenmesi için tedaviye oral antikoagülan ilaç eklenmelidir."
  },
  {
    "qNumber": "77",
    "question": "Aşağıdakilerden hangisi venöz sistem hastalıkları ile ilgili yanlış bir ifadedir?",
    "options": [
      "Venöz yetmezlik etiyolojisinde obstrüksiyon ön plana çıkmaktadır.",
      "Venöz sistem hastalıklarında CEAP sınıflaması kullanılmaktadır.",
      "Venoz yetmezliği olan hastalarda yurume egzersizleri önemlidir.",
      "Venöz yetmezliği olan hastalarda varis çorabı ve medikal tedavi eş zamanlı verilmesi uygundur.",
      "Konjenital venoz yetmezlik daha az sıklıkta gorulur."
    ],
    "correctAnswer": "Venöz yetmezlik etiyolojisinde obstrüksiyon ön plana çıkmaktadır."
  },
  {
    "qNumber": "78",
    "question": "Yoğun bir antrenmandan bir gun sonra sol bacağında şişlik ve ağrısı olan 27 yaşındaki bir erkek sporcunun fizik muayenesinde baldırı gergin ve diğer tarafa gore 3 cm çap artışı var. Bu hastanın on tanılarından biri aşağıdaki seçeneklerden hangisi olamaz?",
    "options": [
      "Akut arteriyel oklüzyon",
      "Akut lenfanjit",
      "Tromboflebit",
      "Kompartman Sendromu",
      "Derin ven trombozu"
    ],
    "correctAnswer": "Akut arteriyel oklüzyon"
  },
  {
    "qNumber": "79",
    "question": "Sırtında, deriden hafifçe kabarık, 3cm2 büyüklükte kırmızı -mor renkte bir leke olan 3 yaşındaki bebeği 10 aydır izliyorsunuz ve lezyonun önceki kontrolüne rağmen hafifçe kuçulduğunu görüyorsunuz. Bu lezyonun aşağıdaki tanımlardan hangisi olması en yuksek olasılıktır?",
    "options": [
      "Hemanjioma",
      "Kapiller malformasyon",
      "Lenfatik malformasyon",
      "Venöz malformasyon",
      "Arteriyo-venöz malformasyon"
    ],
    "correctAnswer": "Hemanjioma"
  },
  {
    "qNumber": "80",
    "question": "68 yaşında, 6 aydır sol bacağında ağrı ve 20 gündur 3. parmağının ucunda yara olan kadın hastanın fizik muayenesinde sol femoral nabzı 1+, poplitea ve distalleri palpe edilemiyor. Olası tanınız nedir?",
    "options": [
      "Femoro-popliteal oklüzyon",
      "İliyak arter anevrizması",
      "Vazospastik hastalık",
      "Distal tip periferik arter hastalığı",
      "1liyak arter okluzyonu"
    ],
    "correctAnswer": "Femoro-popliteal oklüzyon"
  },
  {
    "qNumber": "81",
    "question": "Aşağıdaki seçeneklerden hangisi kronik tıkayıcı arter hastalıklarının belirti ve bulgularından değildir?",
    "options": [
      "Corona flebetica",
      "Trofik bozukluklar",
      "Noropati",
      "Depended rubor",
      "Istirahat ağrısı"
    ],
    "correctAnswer": "Corona flebetica"
  },
  {
    "qNumber": "82",
    "question": "Sağ uyluk bölgesinden kesici aletle yaralanan 35 yaşındaki kadın hastanın ekstremitesi soğuk, soluk. yaralanma bolgesi üzerindeki turnike açıldığında açık kırmızı kanaması var. Ayağında şiddetli ağrısı var. Distal nabızları çok zayıflamış. Bu hastaya anjiyografik görüntüleme yaptırdığınızda muhtemelen rastlayacağınız bulgulardan hangisi doğrudur?",
    "options": [
      "Yaralanma bölgesinde arter dolumunda incelme, hematom kitlesi",
      "Yaralanma bölgesi etrafında yoğun kollateral damarlanma",
      "Arter devamlılığında anevrizmatik genişleme",
      "Arterde dolma defekti",
      "Yaralanma bölgesinde bası belirtisi"
    ],
    "correctAnswer": "Yaralanma bölgesinde arter dolumunda incelme, hematom kitlesi"
  },
  {
    "qNumber": "83",
    "question": "Aile hekimisiniz. Kronik atrial fibrillasyonu olan 75 yaşında kadın hasta sağ kolunda ani başlayan ağrı, uşume ve hareket ettirememe yakınmasıyla getiriliyor. Fizik muayenesinde brakial, radial ve unlar nabızları alınamıyor, el soğuk ve soluk. Bu hastanın olası tanısı nedir?",
    "options": [
      "Axiller arter embolisi",
      "Buerger hastalığı",
      "Ateroskleroz obliterans",
      "Radial okluzyonlu poliarteritis nodosa",
      "Raynaud Sendromu"
    ],
    "correctAnswer": "Axiller arter embolisi"
  },
  {
    "qNumber": "84",
    "question": "Aort diseksiyonu ile acil servise başvuran hastada aşağıdakilerden hangisi yapılmamalıdır?",
    "options": [
      "Beyin kan akımını arttırmak İçin tansiyon mümkün olduğunca yükseltilmelidir.",
      "Ağrısı giderilmelidir",
      "Oksijen verilmelidir.",
      "Kalp hızı düşürülmelidir",
      "Visseral dolaşım takip edilmelidir"
    ],
    "correctAnswer": "Beyin kan akımını arttırmak İçin tansiyon mümkün olduğunca yükseltilmelidir."
  },
  {
    "qNumber": "85",
    "question": "Koroner bypass cerrahisinde safen ven greftlerinin proksimmal anastomozu için en sık kullanılan bölge neresidir?",
    "options": [
      "Asendan aort",
      "Pulmoner arter",
      "Sağ atriyum",
      "Hastalıklı koronerin proksimal bölgesi",
      "Sağlıklı koroner arter"
    ],
    "correctAnswer": "Asendan aort"
  },
  {
    "qNumber": "86",
    "question": "Fonksiyonel (primer) mitral yetmezliğinde öncelikli olarak seçilmesi gereken cerrahi yöntem hangisidir?",
    "options": [
      "Mitral kapak tamiri",
      "Perkutan koroner girişim",
      "Balon mitral kommisurotomi",
      "Mitral kapak replasmani",
      "Koroner Bypass"
    ],
    "correctAnswer": "Mitral kapak tamiri"
  },
  {
    "qNumber": "87",
    "question": "Aşağıdakilerden hangisi nefes darlığı ile başvuran bir hastada kalp yetersizliği duşünduren bulgulardan değildir?",
    "options": [
      "Normal Troponin duzeyleri",
      "S3 duyulması",
      "Bibaziler inspiratuvar raller",
      "Juguler venöz dolgunlukta belirginleşme",
      "Yüksek natriüretik peptit düzeyleri"
    ],
    "correctAnswer": "Normal Troponin duzeyleri"
  },
  {
    "qNumber": "88",
    "question": "Çok uzun etkili beta2 mimetiklerin rutin uygulama saatleri nedir?",
    "options": [
      "24 saatte bir",
      "12 saatte bir",
      "18 saatte bir",
      "36 saatte bir",
      "48 saatte bir"
    ],
    "correctAnswer": "24 saatte bir"
  },
  {
    "qNumber": "89",
    "question": "Plevral ağrı için hangisi doğrudur?",
    "options": [
      "Yan bölgede lokalize edilir",
      "Dermatomal düzen göstermez",
      "Antiinfalmatuvar tedaviye cevap vermez",
      "Ağrı sternal bolgede hissedilir",
      "Ağrı künt özelliktedir"
    ],
    "correctAnswer": "Yan bölgede lokalize edilir"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Salmeterolün en sık yan etkisi kas kramplarıdır",
      "Vilanterol etki başlangıcı 1 saattir",
      "Formeterolün etki başlangıcı 40 dakikadır",
      "Terbutalin uzun etkili beta-2 mimetiktir",
      "Salbutamol en sik oral kandidiyasiz yapar"
    ],
    "correctAnswer": "Salmeterolün en sık yan etkisi kas kramplarıdır"
  },
  {
    "qNumber": "91",
    "question": "Aşağıdakilerden hangisi Medical Research Council (MRC) sınıf 3'0 tanımlar?",
    "options": [
      "Duz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var",
      "Düz yolda yaşıtlarından daha yavaş yürüme ya da kendi hızında yürürken durup soluklanma gereği var",
      "Düz yolda hızlı yürume ya da hafif yokuşta dispne var",
      "Evden dışarı çıkamayacak kadar soluksuz; giyinme ve soyunma sırasında soluk darlığı var",
      "Düz yolda hızlı yürüme ya da hafif yokuşta dispne yok"
    ],
    "correctAnswer": "Duz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var"
  },
  {
    "qNumber": "92",
    "question": "Aşağıdaki akut dispne nedenlerinden hangisi saatler günler içinde semptom verir?",
    "options": [
      "Bronşektazi",
      "Astım atağı",
      "Koah atağı",
      "Pulmoner Emboli",
      "Akciğer Ödemi"
    ],
    "correctAnswer": "Bronşektazi"
  },
  {
    "qNumber": "93",
    "question": "Hangi özofageal disfaji nedeninde cerrahi tedavi uygulanmaz?",
    "options": [
      "Amiyotrofik lateral skleroz",
      "Akalazya",
      "Zenker divertikülu",
      "Özofagus atrezisi",
      "Özofagus kanseri"
    ],
    "correctAnswer": "Amiyotrofik lateral skleroz"
  },
  {
    "qNumber": "94",
    "question": "Hangi evre akciğer kanserinde öncelikli tedavi olarak cerrahi seçilmez?",
    "options": [
      "Evre IVC",
      "Evre IIA",
      "EvreIB",
      "Evre IA",
      "Hiçbiri"
    ],
    "correctAnswer": "Evre IVC"
  },
  {
    "qNumber": "95",
    "question": "Aşağıdakilerden hangisi mediasten yerleşimli kitleler için yanlıştır?",
    "options": [
      "Enterik kistler en sık posterior mediastende yer almaktadır.",
      "On mediastenin en sık görülen lezyonları timoma, lenfoma ve germ hücreli tümörlerdir.",
      "Orta mediastende en sık metastatik lenf nodları, bronkojenik kist ve perikardiyal kist bulunur.",
      "Ust mediastende görülen en sık lezyonlardan birisi de planjon guatrdır.",
      "Arka mediastende en sık nörojenik tümörler tespit edilmektedir."
    ],
    "correctAnswer": "Enterik kistler en sık posterior mediastende yer almaktadır."
  },
  {
    "qNumber": "96",
    "question": "Aşağıdakilerden hangisi akciğer apsesinin cerrahi tedavi endikasyonlarından değildir?",
    "options": [
      "Genç yaştaki hastalar",
      "Durdurulamayan masif kanama",
      "Apsenin plevral boşluğa rüptüre olması sonucu oluşan piyopnomotoraks",
      "Ampiyem ve bronkoplevral fistül gibi komplikasyonların gelişmesi",
      "Altta yatan akciğer malignitesi şüphesinin olması"
    ],
    "correctAnswer": "Genç yaştaki hastalar"
  },
  {
    "qNumber": "97",
    "question": "Akciğer kanserlerini radyolojik bulguları ile ilgili yanlış olanı bulunuz.",
    "options": [
      "Solid nodüller en yüksek malinite ihtimali olan nodüllerdir",
      "Nodül boyutu 3 cm nin altındadır",
      "Kalsifiye nodüller çoğunlukla benigndir",
      "Solid komponent yoksa buzlu cam nodülüdür",
      "Malign nodüller yüksek oranda kontrast madde tutar"
    ],
    "correctAnswer": "Solid nodüller en yüksek malinite ihtimali olan nodüllerdir"
  },
  {
    "qNumber": "98",
    "question": "Aşağıdaki işaretlerden hangisi hiler genişlemenin vasküler bir patolojiyle İlişkili olduğunu gösterir?",
    "options": [
      "Hilum konverjans işareti",
      "Hilum overlay işareti",
      "Paraözefagial çizgi",
      "Silüet işareti",
      "Halo işareti"
    ],
    "correctAnswer": "Hilum konverjans işareti"
  },
  {
    "qNumber": "99",
    "question": "Aşağıdakilerden hangisi akciğer enfeksiyonlarının Radyolojik görünümü ile ilgili olarak yanlıştır?",
    "options": [
      "Primer tüberkülozun en belirgin bulgusu kavitedir",
      "Bronkopnömoni multisentriktir.",
      "Lober pnömonide hava bronkogramı görülebilir",
      "Inertstisiyel bulgular viral pnömonilerde görülur",
      "Mantar enfeksiyonlarda kavite sık görülür"
    ],
    "correctAnswer": "Primer tüberkülozun en belirgin bulgusu kavitedir"
  },
  {
    "qNumber": "100",
    "question": "Toraks BT için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz.",
      "Direkt grafiden sonra en sık kullanılan toraks görüntüleme yöntemidir.",
      "Hızlı ve ince kesitli görüntülemeye olanak sağlar.",
      "Nodul, kitle ve konsolidasyon değerlendirilmesinde kullanılır.",
      "Mediastinal ana vasküler yapıların değerlendirilmesinde kullanılır."
    ],
    "correctAnswer": "Periferik akciğer lezyonlarını değerlendirmek için kullanılamaz."
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
