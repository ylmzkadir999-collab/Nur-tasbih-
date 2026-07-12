/**
 * İslami Rüya Tabiri
 *
 * Veri: İbn Sirin, İmam Nablusi ve genel İslami kaynaklara dayalı
 *       statik veritabanı — tamamen çevrimdışı çalışır.
 * Arama: Türkçe anahtar kelime + başlık + özet içinde arar.
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchIcon, MoonIcon, ChevronUpIcon, ChevronDownIcon } from '../components/Icons';

// ── Rüya veritabanı ───────────────────────────────────────────
const DREAMS = [
  // ── DOĞA ──
  { id: 1, keyword: ['su', 'nehir', 'ırmak', 'su içmek'], title: 'Su Görmek', icon: '💧',
    short: 'Berrak su: helal rızık ve bereket. Bulanık su: sıkıntı ve fitne.',
    detail: 'İbn Sirin\'e göre berrak, soğuk su içmek sıhhat ve uzun ömrü; bulanık su ise hastalık veya üzüntüyü simgeler. Akan nehir, bol rızık ve hayırlı bir yolculuğa işaret eder.',
    source: 'İbn Sirin', category: 'doğa' },
  { id: 2, keyword: ['yağmur'], title: 'Yağmur Görmek', icon: '🌧️',
    short: 'Rahmet, bereket ve duaların kabulü.',
    detail: 'Rüyada yağmur yağdığını görmek, Allah\'ın rahmetinin bollaşacağına ve bereketli bir dönemin geleceğine işaret eder. Şiddetli, zarar veren yağmur ise bazen belayı simgeler.',
    source: 'İbn Sirin', category: 'doğa' },
  { id: 3, keyword: ['deniz', 'okyanus', 'dalga'], title: 'Deniz Görmek', icon: '🌊',
    short: 'Büyük devlet, güçlü kimse veya geniş rızık.',
    detail: 'Sakin deniz bolluk ve huzuru; dalgalı deniz sıkıntılı bir dönemi gösterir. Denizde boğulmadan yüzmek, zorlukların üstesinden gelineceğine işarettir.',
    source: 'Nablusi', category: 'doğa' },
  { id: 4, keyword: ['dağ', 'tepe', 'tırmanmak'], title: 'Dağ Görmek', icon: '⛰️',
    short: 'Yüce makam, güçlü ve sabırlı bir kişi.',
    detail: 'Dağa tırmanmak yüksek bir makama veya hedefe ulaşma çabasını; zirveye varmak muradına ermeyi simgeler. Dağdan inmek işlerin kolaylaşmasına yorulur.',
    source: 'İbn Sirin', category: 'doğa' },
  { id: 5, keyword: ['ağaç', 'orman', 'fidan'], title: 'Ağaç Görmek', icon: '🌳',
    short: 'Hayırlı insan, uzun ömür ve sağlam iman.',
    detail: 'Meyveli ağaç faydalı ve cömert bir insanı; fidan dikmek hayırlı evlada veya kalıcı bir esere işaret eder. Kuruyan ağaç, gaflete karşı bir uyarıdır.',
    source: 'Nablusi', category: 'doğa' },
  { id: 6, keyword: ['bahçe', 'yeşillik', 'çimen'], title: 'Bahçe Görmek', icon: '🌿',
    short: 'Cennet müjdesi, huzurlu aile hayatı ve bolluk.',
    detail: 'Yemyeşil bir bahçede gezmek, ibadetlerin kabulüne ve huzurlu bir yaşama işaret eder. Bakımsız bahçe, ihmal edilen sorumlulukları hatırlatır.',
    source: 'İbn Sirin', category: 'doğa' },
  { id: 7, keyword: ['güneş'], title: 'Güneş Görmek', icon: '☀️',
    short: 'Devlet büyüğü, baba veya büyük itibar.',
    detail: 'Parlak güneş yüksek makam ve itibara; güneşin doğuşu yeni ve hayırlı bir başlangıca işaret eder. Güneşin kararması, büyük bir kimseden gelecek sıkıntıya yorulur.',
    source: 'İbn Sirin', category: 'doğa' },
  { id: 8, keyword: ['ay', 'dolunay', 'hilal'], title: 'Ay Görmek', icon: '🌙',
    short: 'Güzel eş, vezir veya salih evlat.',
    detail: 'Parlak dolunay itibarlı ve güzel ahlaklı bir kişiyi; hilal yeni bir başlangıcı ve müjdeyi simgeler. Ayın koynuna girmesi evliliğe işaret eder.',
    source: 'Nablusi', category: 'doğa' },
  { id: 9, keyword: ['yıldız', 'yıldızlar', 'gökyüzü'], title: 'Yıldız Görmek', icon: '⭐',
    short: 'Alim, şerefli insanlar ve hidayet.',
    detail: 'Parlak yıldızlar ilim ehli ve şerefli kimseleri simgeler. Kayan yıldız, bir büyüğün makam değişikliğine; gökyüzünün yıldızlarla dolması berekete işarettir.',
    source: 'İbn Sirin', category: 'doğa' },
  { id: 10, keyword: ['kar', 'buz', 'kış'], title: 'Kar Görmek', icon: '❄️',
    short: 'Yerine ve mevsimine göre bolluk veya geçici sıkıntı.',
    detail: 'Mevsiminde yağan kar bereket ve şifadır; mevsimsiz kar geçici bir üzüntüye işaret eder. Karın erimesi sıkıntıların sona ereceğini müjdeler.',
    source: 'Nablusi', category: 'doğa' },
  { id: 11, keyword: ['şimşek', 'yıldırım', 'gök gürültüsü'], title: 'Şimşek / Yıldırım', icon: '⚡',
    short: 'Uyarı, ani haber veya korkuyla karışık ümit.',
    detail: 'Şimşek, uzaktan gelecek ani bir habere; yıldırım ise ciddi bir uyarıya işaret eder. Yağmurla birlikte görülürse rahmete dönüşür.',
    source: 'İbn Sirin', category: 'doğa' },
  { id: 12, keyword: ['çiçek', 'gül', 'demet'], title: 'Çiçek / Gül Görmek', icon: '🌹',
    short: 'Sevinç, güzel haber ve hayırlı evlat.',
    detail: 'Gül, Peygamber sevgisini ve güzel kokulu bir dostu simgeler. Çiçek toplamak sevince, solmuş çiçek geçici hevese işaret eder.',
    source: 'Nablusi', category: 'doğa' },

  // ── HAYVAN ──
  { id: 13, keyword: ['yılan'], title: 'Yılan Görmek', icon: '🐍',
    short: 'Düşman veya tehlike. Beyaz yılan: korkusuz bir düşman.',
    detail: 'İbn Sirin: Yılan genellikle gizli bir düşmanı simgeler. Yılanı öldürmek düşmanı yenmek demektir. Yılanın ısırması, düşmanın zarar vermesi anlamına gelebilir.',
    source: 'İbn Sirin', category: 'hayvan' },
  { id: 14, keyword: ['aslan', 'arslan'], title: 'Aslan Görmek', icon: '🦁',
    short: 'Güçlü bir kral veya zalim bir yönetici.',
    detail: 'Aslan, güç ve otorite sembolüdür. Aslana binmek yüksek makama ulaşmayı; aslanın saldırması güçlü bir düşmanla karşılaşmayı gösterir.',
    source: 'İbn Sirin', category: 'hayvan' },
  { id: 15, keyword: ['kuş', 'kuşlar', 'güvercin', 'serçe'], title: 'Kuş Görmek', icon: '🕊️',
    short: 'Özgürlük, ruhani yükseliş ve hayırlı haberler.',
    detail: 'Beyaz kuş ruhani arınmayı; güvercin huzur ve sevgiyi simgeler. Kuşun ele konması beklenmedik bir müjdeye işaret eder.',
    source: 'İbn Sirin', category: 'hayvan' },
  { id: 16, keyword: ['at', 'ata binmek', 'beygir'], title: 'At Görmek', icon: '🐎',
    short: 'İzzet, şeref ve murada erme.',
    detail: 'Ata binmek şeref ve itibara kavuşmayı; beyaz at hayırlı kısmeti simgeler. Attan düşmek makam kaybına karşı bir uyarıdır.',
    source: 'Nablusi', category: 'hayvan' },
  { id: 17, keyword: ['kedi'], title: 'Kedi Görmek', icon: '🐈',
    short: 'Ev halkından biri veya nazlı bir dost.',
    detail: 'Sevimli kedi eve bereket getiren bir dostu; saldırgan kedi ise hırsızlık veya haset eden birini simgeler.',
    source: 'Nablusi', category: 'hayvan' },
  { id: 18, keyword: ['köpek'], title: 'Köpek Görmek', icon: '🐕',
    short: 'Sadık dost veya düşük seviyeli bir düşman.',
    detail: 'Sahipli ve sakin köpek sadık bir arkadaşı; havlayan, saldıran köpek dedikoducu bir düşmanı simgeler.',
    source: 'İbn Sirin', category: 'hayvan' },
  { id: 19, keyword: ['balık', 'balık tutmak'], title: 'Balık Görmek', icon: '🐟',
    short: 'Rızık, ganimet ve helal kazanç.',
    detail: 'Taze balık helal rızka ve ganimete; balık tutmak kazançlı bir işe işaret eder. Ölü balık, umulan bir işin gecikmesine yorulur.',
    source: 'İbn Sirin', category: 'hayvan' },
  { id: 20, keyword: ['koyun', 'kuzu', 'kurban'], title: 'Koyun / Kurban', icon: '🐑',
    short: 'Bereket, itaat ve Allah yolunda fedakârlık.',
    detail: 'Koyun sürüsü mal ve berekete; kurban kesmek bir adağın yerine getirilmesine veya sıkıntıdan kurtuluşa işaret eder.',
    source: 'Nablusi', category: 'hayvan' },
  { id: 21, keyword: ['örümcek', 'ağ'], title: 'Örümcek Görmek', icon: '🕸️',
    short: 'Zayıf düşman veya ihmal edilen ibadet.',
    detail: 'Örümcek zayıf ama sinsi bir kişiyi; örümcek ağı ise çürük ve güvenilmez işleri simgeler.',
    source: 'Nablusi', category: 'hayvan' },
  { id: 22, keyword: ['akrep'], title: 'Akrep Görmek', icon: '🦂',
    short: 'Gizliden zarar veren düşman, koğuculuk yapan kimse.',
    detail: 'Akrep, arkadan konuşan ve gizlice zarar veren birini simgeler. Akrebi öldürmek bu kişinin şerrinden korunmaya işaret eder.',
    source: 'İbn Sirin', category: 'hayvan' },
  { id: 23, keyword: ['deve'], title: 'Deve Görmek', icon: '🐪',
    short: 'Sabırlı ve güçlü kimse; uzun yolculuk.',
    detail: 'Deveye binmek uzun ve hayırlı bir yolculuğa veya büyük bir sorumluluğa işaret eder. Deve kervanı bereketli kazanca yorulur.',
    source: 'Nablusi', category: 'hayvan' },

  // ── KİŞİ ──
  { id: 24, keyword: ['peygamber', 'hz muhammed', 'rasulullah'], title: 'Hz. Peygamber\'i Görmek', icon: '☪️',
    short: 'Müjde, hidayet ve büyük hayır.',
    detail: 'Alimler ittifakla kabul etmiştir: Hz. Peygamber\'i (s.a.v.) rüyada görmek haktır, çünkü şeytan onun suretine giremez. Bu rüya büyük bir müjdedir ve hidayete nail olunacağına işaret eder.',
    source: 'Alimler İcmaı', category: 'kişi' },
  { id: 25, keyword: ['melek', 'melekler'], title: 'Melek Görmek', icon: '👼',
    short: 'Hayır, rahmet ve ilahi müjde.',
    detail: 'Melekleri görmek, kişinin salih amellerde bulunduğunun ve Allah\'ın rahmetine mazhar olduğunun işareti sayılır.',
    source: 'İbn Sirin', category: 'kişi' },
  { id: 26, keyword: ['ölü', 'ölmüş', 'vefat eden', 'merhum'], title: 'Ölmüş Birini Görmek', icon: '🤲',
    short: 'Dua beklentisi, vasiyet veya hayırla anılma.',
    detail: 'Ölmüş bir yakını iyi halde görmek onun ahiretteki güzel durumuna; bir şey istemesi dua ve hayra ihtiyacına işaret eder. Onun için dua ve sadaka tavsiye edilir.',
    source: 'İbn Sirin', category: 'kişi' },
  { id: 27, keyword: ['anne', 'baba', 'ebeveyn'], title: 'Anne / Baba Görmek', icon: '👨‍👩‍👧',
    short: 'Rahmet, destek ve hayır duası.',
    detail: 'Anne-babayı sevinçli görmek onların rızasını kazanmaya; üzgün görmek gönüllerinin alınması gerektiğine işaret eder.',
    source: 'Nablusi', category: 'kişi' },
  { id: 28, keyword: ['düğün', 'gelin', 'damat', 'evlenmek', 'nikah'], title: 'Düğün / Evlilik', icon: '💍',
    short: 'Yeni sorumluluk, kısmet veya makam.',
    detail: 'Sakin ve huzurlu düğün hayırlı kısmete; gürültülü, çalgılı düğün ise bazı tabircilere göre dikkat edilmesi gereken habere işaret eder.',
    source: 'İbn Sirin', category: 'kişi' },
  { id: 29, keyword: ['bebek', 'çocuk', 'doğum'], title: 'Bebek / Çocuk Görmek', icon: '👶',
    short: 'Sevinç, yeni başlangıç ve hayır.',
    detail: 'Erkek çocuk güç ve mutluluk; kız çocuğu bereket ve rahmet simgesidir. Doğum, yeni bir projenin veya fırsatın başlangıcını müjdeler.',
    source: 'İbn Sirin', category: 'kişi' },
  { id: 30, keyword: ['hoca', 'alim', 'imam', 'öğretmen'], title: 'Alim / Hoca Görmek', icon: '📿',
    short: 'İlim, doğru yol ve hayırlı nasihat.',
    detail: 'Bir alimden ders almak ilim ve hikmete; imamın arkasında namaz kılmak cemaatle hayırlı işlere işaret eder.',
    source: 'Nablusi', category: 'kişi' },

  // ── MEKAN ──
  { id: 31, keyword: ['kabe', 'mekke', 'hac', 'tavaf'], title: 'Kabe / Mekke Görmek', icon: '🕋',
    short: 'Hac, tövbe, günahlardan arınma ve büyük hayır.',
    detail: 'Kabe\'yi görmek veya tavaf etmek, hacca gitmeye, tövbeye ve günahlardan arınmaya işaret eder. Dini görevlerin yerine getirileceğine müjde sayılır.',
    source: 'İbn Sirin', category: 'mekan' },
  { id: 32, keyword: ['cami', 'mescit', 'minare'], title: 'Cami Görmek', icon: '🕌',
    short: 'Huzur, ibadet ve hayırlı bir topluluk.',
    detail: 'Camiye girmek veya namaz kılmak, dini yaşantının güçleneceğine ve manevi bir huzura kavuşulacağına işaret eder.',
    source: 'İbn Sirin', category: 'mekan' },
  { id: 33, keyword: ['ev', 'yeni ev', 'taşınmak'], title: 'Ev Görmek', icon: '🏠',
    short: 'Kişinin kendisi, ailesi ve dünyalığı.',
    detail: 'Yeni ve geniş ev rızkın genişlemesine; evin yıkılması aile içinde dikkat edilmesi gereken bir duruma işaret eder. Eve taşınmak yeni bir hayat evresini simgeler.',
    source: 'Nablusi', category: 'mekan' },
  { id: 34, keyword: ['mezar', 'mezarlık', 'kabir'], title: 'Mezarlık Görmek', icon: '🪦',
    short: 'Ahireti hatırlama ve gaflet uyarısı.',
    detail: 'Mezarlıkta gezmek ahireti düşünmeye ve tövbe etmeye davettir. Kendi mezarını görmek uzun ömre yorulur.',
    source: 'İbn Sirin', category: 'mekan' },
  { id: 35, keyword: ['köprü', 'geçit'], title: 'Köprü Görmek', icon: '🌉',
    short: 'Bir halden diğerine hayırlı geçiş.',
    detail: 'Köprüden güvenle geçmek sıkıntıdan feraha çıkmayı; köprünün yıkılması yarım kalan işlere işaret eder.',
    source: 'Nablusi', category: 'mekan' },
  { id: 36, keyword: ['cennet'], title: 'Cennet Görmek', icon: '🌸',
    short: 'Müjde, salih amel ve güzel akıbet.',
    detail: 'Cenneti görmek veya cennete girmek büyük bir müjdedir; imanın kuvvetine ve hayırlı bir sona işaret eder.',
    source: 'İbn Sirin', category: 'mekan' },
  { id: 37, keyword: ['cehennem', 'azap'], title: 'Cehennem Görmek', icon: '🌋',
    short: 'Tövbeye davet ve günahlardan sakındırma.',
    detail: 'Cehennemi görmek korkutucu olsa da çoğu zaman tövbeye ve istiğfara davettir; kişinin kendine çekidüzen vermesi gerektiğini hatırlatır.',
    source: 'Nablusi', category: 'mekan' },

  // ── OLAY ──
  { id: 38, keyword: ['ölüm', 'ölmek', 'vefat'], title: 'Ölüm Görmek', icon: '🍂',
    short: 'Genellikle kötü değil: tövbe, yeni başlangıç veya uzun ömür.',
    detail: 'İbn Sirin\'e göre kendi ölümünü görmek çoğu zaman olumsuz değildir; günahlardan arınma, uzun ömür veya bir işin sona erip yenisinin başlamasını simgeler.',
    source: 'İbn Sirin', category: 'olay' },
  { id: 39, keyword: ['ateş', 'yangın', 'alev'], title: 'Ateş Görmek', icon: '🔥',
    short: 'Isıtıcı ateş bereket, yakıcı ateş fitne.',
    detail: 'Aydınlık veren ateş ilim ve nur simgesidir. Yakıp yıkan ateş ise harp, fitne veya ceza anlamına gelebilir. Bağlamına göre yorumlanmalıdır.',
    source: 'İbn Sirin', category: 'olay' },
  { id: 40, keyword: ['düşmek', 'yüksekten düşmek', 'uçurum'], title: 'Düşmek', icon: '🌀',
    short: 'Makam veya durum değişikliği uyarısı.',
    detail: 'Yüksekten düşmek mevcut durumun değişebileceğine; yumuşak yere düşmek zararsız atlatılacak bir sıkıntıya işaret eder.',
    source: 'Nablusi', category: 'olay' },
  { id: 41, keyword: ['kovalanmak', 'kaçmak', 'takip'], title: 'Kovalanmak', icon: '🏃',
    short: 'Kaçınılan bir sorumluluk veya endişe.',
    detail: 'Rüyada kovalanmak, yüzleşilmekten kaçınılan bir mesele olduğuna işaret eder. Kaçıp kurtulmak, sıkıntının atlatılacağını gösterir.',
    source: 'Nablusi', category: 'olay' },
  { id: 42, keyword: ['ağlamak', 'gözyaşı'], title: 'Ağlamak', icon: '💧',
    short: 'Sessiz gözyaşı ferahlık ve sevince yorulur.',
    detail: 'Sessizce ağlamak sıkıntının ardından gelecek feraha; feryatla ağlamak ise üzüntüye işaret eder. Ağlarken gülmek hayırlı değildir.',
    source: 'İbn Sirin', category: 'olay' },
  { id: 43, keyword: ['yolculuk', 'sefer', 'gitmek', 'tren', 'uçak'], title: 'Yolculuk', icon: '🧳',
    short: 'Halden hale geçiş, yeni bir dönem.',
    detail: 'Yolculuğa çıkmak hayat düzeninde bir değişikliğe; güzel geçen yolculuk hayırlı bir geçişe işaret eder.',
    source: 'Nablusi', category: 'olay' },
  { id: 44, keyword: ['sel', 'taşkın'], title: 'Sel Görmek', icon: '🌊',
    short: 'Güçlü bir sıkıntı veya düşman akını.',
    detail: 'Sel, önü alınamayan bir sıkıntıya veya fitneye işaret eder. Selden korunmak, bu beladan uzak kalınacağını gösterir.',
    source: 'İbn Sirin', category: 'olay' },
  { id: 45, keyword: ['deprem', 'sarsıntı'], title: 'Deprem Görmek', icon: '🫨',
    short: 'Bulunulan yerde değişim ve sarsıcı haber.',
    detail: 'Deprem, o bölgede yaşanacak bir değişikliğe veya sarsıcı bir habere işaret eder. Kısa sürüp geçmesi, sıkıntının geçici olduğunu gösterir.',
    source: 'Nablusi', category: 'olay' },

  // ── NESNE ──
  { id: 46, keyword: ['altın', 'gümüş', 'para', 'hazine'], title: 'Altın / Para Görmek', icon: '💰',
    short: 'Erkek için üzüntü, kadın için süs ve mutluluk anlamına gelebilir.',
    detail: 'İbn Sirin: Altın takan veya altın bulan erkek, keder ve endişeyi simgeler. Ancak altın için çalışıp kazanmak helal rızık demektir. Kadın için altın takı sevinci simgeler.',
    source: 'İbn Sirin', category: 'nesne' },
  { id: 47, keyword: ['bal', 'bal arısı'], title: 'Bal Görmek', icon: '🍯',
    short: 'Helal kazanç, tatlı söz ve ilim.',
    detail: 'Bal yemek, helal ve meşru yollarla elde edilecek kazanca, tatlı sözlere ve ilme işaret eder.',
    source: 'İbn Sirin', category: 'nesne' },
  { id: 48, keyword: ['anahtar', 'kilit', 'kapı açmak'], title: 'Anahtar Görmek', icon: '🗝️',
    short: 'Kapanan kapıların açılması, rızık ve dua.',
    detail: 'Anahtar bulmak hayırlı bir fırsata; kapı açmak duaların kabulüne ve rızık kapılarının açılmasına işaret eder.',
    source: 'Nablusi', category: 'nesne' },
  { id: 49, keyword: ['yüzük'], title: 'Yüzük Görmek', icon: '💍',
    short: 'Makam, emanet veya kısmet.',
    detail: 'Yüzük takmak makama veya evliliğe; yüzüğün kaybolması emanet bir şeyin elden çıkmasına işaret eder.',
    source: 'İbn Sirin', category: 'nesne' },
  { id: 50, keyword: ['elbise', 'beyaz elbise', 'kıyafet'], title: 'Elbise Görmek', icon: '👘',
    short: 'Beyaz ve temiz elbise: takva ve itibar.',
    detail: 'Beyaz, temiz elbise dinin güzelliğine ve itibara; yırtık, kirli elbise geçim sıkıntısına veya gafletle geçen zamana işaret eder.',
    source: 'Nablusi', category: 'nesne' },
  { id: 51, keyword: ['ekmek'], title: 'Ekmek Görmek', icon: '🍞',
    short: 'Temel rızık, helal kazanç ve bereket.',
    detail: 'Taze ekmek helal rızka ve huzura; ekmek dağıtmak cömertliğe ve hayırlı hizmete işaret eder.',
    source: 'İbn Sirin', category: 'nesne' },
  { id: 52, keyword: ['süt', 'süt içmek'], title: 'Süt Görmek', icon: '🥛',
    short: 'Fıtrat, ilim ve helal rızık.',
    detail: 'Süt içmek fıtrata uygun yaşamaya, ilme ve helal kazanca işaret eder. Hz. Peygamber rüyada sütü ilim olarak tabir etmiştir.',
    source: 'Buhari', category: 'nesne' },
  { id: 53, keyword: ['ayna'], title: 'Ayna Görmek', icon: '🪞',
    short: 'Kişinin kendi hali ve itibarı.',
    detail: 'Aynada kendini güzel görmek itibara; bulanık ayna kişinin kendi haline çekidüzen vermesi gerektiğine işaret eder.',
    source: 'Nablusi', category: 'nesne' },
  { id: 54, keyword: ['merdiven', 'çıkmak'], title: 'Merdiven Görmek', icon: '🪜',
    short: 'Derece derece yükseliş.',
    detail: 'Merdiven çıkmak makam ve maneviyatta yükselişe; inmek ise bir işin sonuna gelindiğine işaret eder.',
    source: 'İbn Sirin', category: 'nesne' },

  // ── BEDEN ──
  { id: 55, keyword: ['diş', 'dişler', 'diş düşmesi'], title: 'Diş Düşmesi', icon: '🦷',
    short: 'Aile üyeleriyle ilgili haber.',
    detail: 'Diş düşmesi rüyaları aile bağlarıyla ilişkilendirilir. Alt dişler baba tarafını, üst dişler anne tarafını simgeler. Ağrısız düşen diş, uzun ömre de yorulmuştur.',
    source: 'İbn Sirin', category: 'beden' },
  { id: 56, keyword: ['saç', 'saç uzatmak', 'saç kesmek'], title: 'Saç Görmek', icon: '💇',
    short: 'Uzayan saç: ömür ve bereket. Dökülen saç: mal kaybı.',
    detail: 'Saçın uzadığını görmek uzun ömür ve bolluğa; döküldüğünü görmek mal veya itibar kaybına işaret edebilir.',
    source: 'İbn Sirin', category: 'beden' },
  { id: 57, keyword: ['kan'], title: 'Kan Görmek', icon: '🩸',
    short: 'Harama karşı uyarı veya yakın akraba.',
    detail: 'Kan görmek bazen haram maldan sakındırmaya, bazen de kan bağı olan akrabayla ilgili bir habere işaret eder.',
    source: 'Nablusi', category: 'beden' },
  { id: 58, keyword: ['hamile', 'gebe'], title: 'Hamilelik Görmek', icon: '🤰',
    short: 'Dünyalık artışı ve yeni beklentiler.',
    detail: 'Hamilelik, malın ve rızkın artmasına; yeni bir projenin filizlenmesine işaret eder. Doğurmak, beklenen işin hayırla sonuçlanmasıdır.',
    source: 'İbn Sirin', category: 'beden' },
  { id: 59, keyword: ['göz', 'kör olmak', 'görmek'], title: 'Göz Görmek', icon: '👁️',
    short: 'Basiret, din ve yakınlar.',
    detail: 'Keskin ve net gören göz basirete ve dinin kuvvetine; görememek gaflete işaret eder.',
    source: 'Nablusi', category: 'beden' },

  // ── İBADET ──
  { id: 60, keyword: ['namaz', 'namaz kılmak', 'secde'], title: 'Namaz Kılmak', icon: '🙏',
    short: 'Hayırlı bir işe başlanması, dua ve isteklerin kabulü.',
    detail: 'Namazı tam ve düzgün kılmak, ibadetlere bağlılık ve hayırlı işlere yönelme olarak yorumlanır. Secde etmek, Allah\'a yakınlaşmaya ve muradın gerçekleşmesine işaret eder.',
    source: 'İbn Sirin', category: 'ibadet' },
  { id: 61, keyword: ['oruç', 'iftar', 'ramazan'], title: 'Oruç / Ramazan', icon: '🌙',
    short: 'Sabır, bereket ve manevi kazanç.',
    detail: 'Ramazan ayını veya oruç tutmayı görmek, manevi arınma, sabır ve ihsanın artacağına işaret eder.',
    source: 'İbn Sirin', category: 'ibadet' },
  { id: 62, keyword: ['ezan', 'ezan okumak'], title: 'Ezan Duymak', icon: '📢',
    short: 'Hayra davet, hac müjdesi.',
    detail: 'Ezan duymak veya okumak hayırlı bir davete, bazı tabircilere göre hac yolculuğuna işaret eder.',
    source: 'Nablusi', category: 'ibadet' },
  { id: 63, keyword: ['dua', 'dua etmek', 'amin'], title: 'Dua Etmek', icon: '🤲',
    short: 'İsteklerin kabulü ve rahmet.',
    detail: 'İçtenlikle dua etmek muradın gerçekleşeceğine; topluca dua sıkıntıdan kurtuluşa işaret eder.',
    source: 'Nablusi', category: 'ibadet' },
  { id: 64, keyword: ['abdest', 'gusül', 'yıkanmak'], title: 'Abdest Almak', icon: '💦',
    short: 'Günahlardan arınma ve ferahlık.',
    detail: 'Abdest almak sıkıntılardan kurtulmaya, borçtan ve günahtan arınmaya işaret eder. Tamamlanamayan abdest, yarım kalan bir işi simgeler.',
    source: 'İbn Sirin', category: 'ibadet' },
  { id: 65, keyword: ['kuran', 'kuran okumak', 'mushaf'], title: 'Kur\'an Okumak', icon: '📖',
    short: 'Hidayet, şeref ve ilim.',
    detail: 'Kur\'an okumak veya dinlemek hidayete, şerefe ve müjdeye işaret eder. Ezberden okumak, emanete sadakati simgeler.',
    source: 'İbn Sirin', category: 'ibadet' },
  { id: 66, keyword: ['tesbih', 'zikir', 'zikretmek'], title: 'Zikir / Tesbih', icon: '📿',
    short: 'Gönül huzuru ve Allah\'a yakınlık.',
    detail: 'Zikir çekmek kalbin nurlanmasına, sıkıntıların dağılmasına ve duaların kabulüne işaret eder.',
    source: 'Nablusi', category: 'ibadet' },
];

const CATEGORIES = [
  { id: 'hepsi',  label: 'Hepsi'  },
  { id: 'doğa',   label: 'Doğa'   },
  { id: 'hayvan', label: 'Hayvan' },
  { id: 'kişi',   label: 'Kişi'   },
  { id: 'mekan',  label: 'Mekân'  },
  { id: 'olay',   label: 'Olay'   },
  { id: 'nesne',  label: 'Nesne'  },
  { id: 'beden',  label: 'Beden'  },
  { id: 'ibadet', label: 'İbadet' },
];

const C = {
  bg:   '#06060f', card: 'rgba(14,14,44,0.6)',
  gold: '#f5b800', muted: 'rgba(255,255,255,0.35)',
  border: 'rgba(255,255,255,0.06)',
};

export default function DreamInterpretation() {
  const [search,   setSearch]   = useState('');
  const [category, setCategory] = useState('hepsi');
  const [selected, setSelected] = useState(null);

  // Filtrelenmiş rüyalar
  const filtered = useMemo(() => {
    return DREAMS.filter(d => {
      const matchCat = category === 'hepsi' || d.category === category;
      const q = search.toLowerCase().trim();
      const matchSearch = !q || d.title.toLowerCase().includes(q) ||
        d.keyword.some(k => k.includes(q)) ||
        d.short.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [search, category]);

  return (
    <div style={{ minHeight: '100dvh', background: C.bg, paddingBottom: 'calc(76px + var(--ad-h, 0px))' }}>
      <div className="stars" />

      {/* Başlık */}
      <div style={{ position: 'relative', zIndex: 1, padding: '36px 20px 16px', textAlign: 'center' }}>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: 'rgba(245,184,0,0.5)', letterSpacing: '0.3em', marginBottom: 10 }}>
          İSLAMİ RÜYA TABİRİ
        </div>
        <div style={{ fontFamily: "'Scheherazade New', serif", fontSize: 22, color: C.gold, marginBottom: 4, direction: 'rtl' }}>
          الرُّؤْيَا الصَّالِحَةُ مِنَ اللَّهِ
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: C.muted }}>
          Salih rüya Allah'tandır — Buhari
        </div>
      </div>

      {/* Arama */}
      <div style={{ position: 'relative', zIndex: 1, padding: '0 16px 12px' }}>
        <div style={{ position: 'relative' }}>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rüyanda ne gördün? (su, yılan, Kabe...)"
            style={{
              width: '100%', padding: '11px 16px 11px 38px', borderRadius: 12, boxSizing: 'border-box',
              background: C.card, border: `1px solid ${C.border}`, color: '#d0d0e8',
              fontFamily: "'DM Sans', sans-serif", fontSize: 13, outline: 'none',
            }}
          />
          <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: C.muted, display: 'flex' }}>
            <SearchIcon size={15} />
          </span>
        </div>
      </div>

      {/* Kategori filtresi */}
      <div style={{ position: 'relative', zIndex: 1, padding: '0 16px 16px', display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 8 }}>
        {CATEGORIES.map(c => (
          <button key={c.id} onClick={() => setCategory(c.id)} style={{
            padding: '6px 14px', borderRadius: 20, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
            fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600,
            background: category === c.id ? 'rgba(245,184,0,0.15)' : 'transparent',
            border: `1px solid ${category === c.id ? C.gold : C.border}`,
            color: category === c.id ? C.gold : C.muted,
          }}>
            {c.label}
          </button>
        ))}
      </div>

      {/* Rüya kartları */}
      <div style={{ position: 'relative', zIndex: 1, padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ color: C.muted, display: 'flex', justifyContent: 'center', marginBottom: 10 }}><MoonIcon size={30} /></div>
            <div style={{ fontSize: 13, color: C.muted }}>"{search}" için tabir bulunamadı</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', marginTop: 6 }}>Farklı bir kelime deneyin (ör. su, at, ev, namaz)</div>
          </div>
        ) : filtered.map(dream => (
          <motion.div
            key={dream.id}
            onClick={() => setSelected(selected?.id === dream.id ? null : dream)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              padding: '13px 16px', borderRadius: 14, cursor: 'pointer',
              background: selected?.id === dream.id ? 'rgba(245,184,0,0.06)' : C.card,
              border: `1px solid ${selected?.id === dream.id ? 'rgba(245,184,0,0.3)' : C.border}`,
              transition: 'all 0.2s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <span style={{
                width: 38, height: 38, borderRadius: 12, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                background: 'rgba(245,184,0,0.07)', border: '1px solid rgba(245,184,0,0.15)',
              }}>{dream.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, color: selected?.id === dream.id ? C.gold : '#e0e0f8', fontWeight: 600, marginBottom: 4 }}>
                  {dream.title}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.muted, lineHeight: 1.6 }}>
                  {dream.short}
                </div>
              </div>
              <span style={{ color: C.muted, display: 'flex', marginTop: 4 }}>
                {selected?.id === dream.id ? <ChevronUpIcon size={14} /> : <ChevronDownIcon size={14} />}
              </span>
            </div>

            {/* Detay */}
            <AnimatePresence>
              {selected?.id === dream.id && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: 'hidden', marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#b0b0d0', lineHeight: 1.8, margin: '0 0 10px' }}>
                    {dream.detail}
                  </p>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: 'rgba(245,184,0,0.4)' }}>
                    Kaynak: {dream.source}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Uyarı notu */}
      <div style={{ position: 'relative', zIndex: 1, padding: '18px 24px 0', textAlign: 'center' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: 'rgba(255,255,255,0.2)', lineHeight: 1.7, margin: 0 }}>
          Rüya tabirleri kesin hüküm değildir; klasik kaynaklardaki yorumların özetidir.
          Hayırlı rüyalar Allah'tandır.
        </p>
      </div>
    </div>
  );
}
