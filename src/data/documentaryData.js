export const DOCUMENTARY_CONFIG = {
  title: {
    en: 'INDIA – THE JOURNEY THROUGH TIME',
    hi: 'भारत – समय की यात्रा',
  },
  durationSeconds: 160, // 2 minutes 40 seconds
  // Set useBundledMp4 to true once you copy your completed video to public/media/documentary/india-journey-through-time.mp4
  useBundledMp4: false,
  defaultMp4Path: 'media/documentary/india-journey-through-time.mp4',
  defaultPosterPath: 'media/documentary/poster.svg',
  subtitlesEnPath: 'media/documentary/subtitles-en.vtt',
  subtitlesHiPath: 'media/documentary/subtitles-hi.vtt',
};

export const DOCUMENTARY_CHAPTERS = [
  {
    id: 'ch-ancient',
    startTime: 0,
    endTime: 32,
    eraLabel: 'c. 2600 BCE',
    title: { en: 'I. Dawn of Urban India', hi: '१. प्राचीन नगरीय सभ्यता' },
    sceneTitle: {
      en: 'Brick Grids of Mohenjo-daro & Lothal’s Tidal Basin',
      hi: 'मोहनजोदड़ो की ग्रिड योजना व लोथल का गोदीवाड़ा',
    },
    description: {
      en: 'Opening aerial pans across the Indus and Ghaggar-Hakra valleys transition into excavated baked-brick ruins at Mohenjo-daro and carved steatite seals connecting Harappa to the Arabian Sea.',
      hi: 'सिंधु और घग्गर-हाकरा घाटियों से प्रारंभ होकर मोहनजोदड़ो की पक्की ईंटों के अवशेष और हड़प्पा की सेलखड़ी मुहरों के माध्यम से कांस्य युगीन व्यापार की झलक।',
    },
    stills: [
      'media/galleries/ancient/indus-valley-sites-map.jpg',
      'media/galleries/ancient/mohenjo-daro-ruins.jpg',
      'media/galleries/ancient/indus-tiger-seal.jpg',
    ],
    palette: ['#D6AD60', '#42D9E8'],
  },
  {
    id: 'ch-empires',
    startTime: 32,
    endTime: 64,
    eraLabel: '322 BCE – 550 CE',
    title: { en: 'II. Pillars of Empire & Science', hi: '२. साम्राज्य, धम्म व विज्ञान' },
    sceneTitle: {
      en: 'From Chandragupta’s Pataliputra to Ashoka & Aryabhata',
      hi: 'पाटलिपुत्र से सम्राट अशोक के अभिलेख और आर्यभट्ट तक',
    },
    description: {
      en: 'Traces Kautilya’s statecraft, the devastating Kalinga War (~261 BCE), Ashoka’s empire map and Sanchi stone carvings, and Gupta-era triumphs in astronomy and metallurgy.',
      hi: 'कौटिल्य के अर्थशास्त्र, कलिंग युद्ध (~२६१ ईसा पूर्व) के बाद सम्राट अशोक के साम्राज्य विस्तार, साँची शिल्प और गुप्तकालीन खगोल व धातुकर्म प्रगति का चित्रण।',
    },
    stills: [
      'media/galleries/empires/sanchi-stupa-relief.jpg',
      'media/galleries/empires/ashoka-empire-map.jpg',
    ],
    palette: ['#E8C784', '#42D9E8'],
  },
  {
    id: 'ch-medieval',
    startTime: 64,
    endTime: 96,
    eraLabel: '1206 – 1757 CE',
    title: { en: 'III. Stone, Paint & Synthesis', hi: '३. स्थापत्य, कला व संस्कृति' },
    sceneTitle: {
      en: 'Fatehpur Sikri, Taj Mahal & Rajput–Mughal Synthesis',
      hi: 'फतेहपुर सीकरी, ताजमहल और राजपूत–मुगल स्थापत्य समन्वय',
    },
    description: {
      en: 'Explores Buland Darwaza at Fatehpur Sikri, the Makrana marble engineering of the Taj Mahal, and Amber Fort alongside Bhakti and Sufi poetry and music.',
      hi: 'फतेहपुर सीकरी के बुलंद दरवाज़े, आगरा के ताजमहल और जयपुर के आमेर किले के वास्तुकला संगम के साथ-साथ भक्ति व सूफी सांस्कृतिक विरासत।',
    },
    stills: [
      'media/galleries/medieval/buland-darwaza-fatehpur-sikri.jpg',
      'media/galleries/medieval/taj-mahal-agra.jpg',
      'media/galleries/medieval/amber-fort-jaipur.jpg',
    ],
    palette: ['#D6AD60', '#7BE3F0'],
  },
  {
    id: 'ch-freedom',
    startTime: 96,
    endTime: 128,
    eraLabel: '1857 – 1947',
    title: { en: 'IV. The Quest for Swaraj', hi: '४. स्वतंत्रता का महासंग्राम' },
    sceneTitle: {
      en: '1857, Salt Satyagraha, Bhagat Singh & Azad Hind Fauj',
      hi: '१८५७ की क्रांति, दांडी मार्च, भगत सिंह और आज़ाद हिंद फ़ौज',
    },
    description: {
      en: 'Chronicles Rani Lakshmibai’s defence of Jhansi, Gandhi’s 240-mile Dandi Salt March (1930), Bhagat Singh’s sacrifice, and Netaji Subhas Chandra Bose alongside freedom leaders.',
      hi: 'रानी लक्ष्मीबाई के शौर्य, १९३० के दांडी नमक सत्याग्रह, शहीद भगत सिंह के बलिदान और नेताजी सुभाष चंद्र बोस के नेतृत्व की अमर गाथा।',
    },
    stills: [
      'media/galleries/freedom/east-india-company-money-brothers.jpg',
      'media/galleries/freedom/dandi-salt-march-1930.jpg',
      'media/galleries/freedom/gandhi-bose-patel-1938.jpg',
      'media/galleries/freedom/dandi-march-relief.jpg',
    ],
    palette: ['#F2CA7A', '#42D9E8'],
  },
  {
    id: 'ch-independent',
    startTime: 128,
    endTime: 160,
    eraLabel: '1947 – Present',
    title: { en: 'V. Republic & New Horizons', hi: '५. गणतंत्र व अंतरिक्ष युग' },
    sceneTitle: {
      en: 'Red Fort 1947 & Constitution of 1950 to Chandrayaan-3',
      hi: '१९४७ लाल किले व १९५० के संविधान से चंद्रयान-३ तक की उड़ान',
    },
    description: {
      en: 'Reflects on August 1947 at Red Fort and Parliament House, the sorrow of Partition, princely state integration, Dr. B.R. Ambedkar’s Constitution (1950), and ISRO’s space milestones.',
      hi: 'अगस्त १९४७ में लाल किले व संविधान सभा, विभाजन की त्रासदी, रियासतों के एकीकरण, डॉ. आंबेडकर के नेतृत्व में निर्मित संविधान और ISRO की वैज्ञानिक यात्रा।',
    },
    stills: [
      'media/galleries/independent/independence-1947-red-fort.jpg',
      'media/galleries/independent/transfer-of-power-1947.jpg',
      'media/galleries/independent/first-assam-ministry-1947.jpg',
    ],
    palette: ['#42D9E8', '#D6AD60'],
  },
];

export const DOCUMENTARY_CUES = [
  {
    start: 0,
    end: 8.5,
    en: 'Welcome to Bharat: The Journey Through Time — five millennia of urban ingenuity, empires, resistance, and modern discovery.',
    hi: 'भारत: समय की यात्रा में आपका स्वागत है — नगर-निर्माण, साम्राज्यों, स्वतंत्रता संग्राम और आधुनिक वैज्ञानिक प्रगति के पाँच सहस्राब्दी।',
  },
  {
    start: 8.5,
    end: 19,
    en: 'Chapter I: Ancient India. Along the Indus and Ghaggar-Hakra valleys, Harappa and Mohenjo-daro pioneered grid-planned cities and covered brick drainage around 2600 BCE.',
    hi: 'अध्याय १: प्राचीन भारत। लगभग २६०० ईसा पूर्व सिंधु और घग्गर-हाकरा घाटी में हड़प्पा और मोहनजोदड़ो ने ग्रिड-योजित नगर और ढकी हुई ईंट की जल-निकासी प्रणाली विकसित की।',
  },
  {
    start: 19,
    end: 32,
    en: "From Lothal's tidal dockyard to steatite seals engraved with undeciphered script, Bronze Age India traded beads, timber, and textiles across the Arabian Sea.",
    hi: 'लोथल के ज्वारीय गोदीवाड़े से लेकर सेलखड़ी की मुहरों तक, कांस्य युगीन भारत ने अरब सागर के पार मनके, लकड़ी और वस्त्रों का व्यापार किया।',
  },
  {
    start: 32,
    end: 44,
    en: "Chapter II: Great Empires. By 322 BCE, Chandragupta Maurya unified much of the subcontinent, guided by statecraft documented in Kautilya's Arthashastra.",
    hi: 'अध्याय २: महान साम्राज्य। ३२२ ईसा पूर्व के आसपास चंद्रगुप्त मौर्य ने भारतीय उपमहाद्वीप के बड़े हिस्से को एक सूत्र में बाँधा, जिसे कौटिल्य के अर्थशास्त्र में दर्ज किया गया।',
  },
  {
    start: 44,
    end: 55,
    en: 'After the devastation of the Kalinga War around 261 BCE, Emperor Ashoka carved edicts on stone pillars proclaiming Dhamma, tolerance, and public welfare.',
    hi: 'लगभग २६१ ईसा पूर्व कलिंग युद्ध की भीषण तबाही के बाद सम्राट अशोक ने शिलालेखों और स्तंभों पर धम्म, करुणा और जनकल्याण का संदेश अंकित कराया।',
  },
  {
    start: 55,
    end: 64,
    en: "Centuries later, the Gupta era saw Aryabhata's astronomical treatises, Kalidasa's literature, and rust-resistant metallurgy like Delhi's Iron Pillar.",
    hi: 'बाद की गुप्त शताब्दियों में आर्यभट्ट के खगोलीय ग्रंथ, कालिदास का साहित्य और दिल्ली के जंग-रोधी लौह स्तंभ जैसी धातुकर्म उपलब्धियाँ सामने आईं।',
  },
  {
    start: 64,
    end: 77,
    en: 'Chapter III: Medieval India. From the Delhi Sultanate to the Mughal Empire, Indo-Islamic engineering gave rise to Qutb Minar, Fatehpur Sikri, and the Taj Mahal.',
    hi: 'अध्याय ३: मध्यकालीन भारत। दिल्ली सल्तनत से मुगल साम्राज्य तक इंडो-इस्लामी स्थापत्य ने कुतुब मीनार, फतेहपुर सीकरी और ताजमहल जैसी कृतियों को जन्म दिया।',
  },
  {
    start: 77,
    end: 96,
    en: 'Workshops produced illuminated manuscripts like the Akbarnama, while Bhakti and Sufi poets shaped shared cultural expression in music, verse, and craft.',
    hi: 'चित्रशालाओं में अकबरनामा जैसी पांडुलिपियाँ बनीं, वहीं भक्ति और सूफी संतों ने संगीत, काव्य और शिल्प में साझा सांस्कृतिक धारा को समृद्ध किया।',
  },
  {
    start: 96,
    end: 110,
    en: "Chapter IV: Freedom Struggle. From the 1857 uprising of Rani Lakshmibai and Mangal Pandey to Mahatma Gandhi's 1930 Dandi Salt March, millions joined the quest for Swaraj.",
    hi: 'अध्याय ४: स्वतंत्रता संग्राम। १८५७ के विद्रोह में रानी लक्ष्मीबाई और मंगल पांडे से लेकर महात्मा गांधी के १९३० के दांडी नमक सत्याग्रह तक करोड़ों लोग स्वराज से जुड़े।',
  },
  {
    start: 110,
    end: 128,
    en: "Revolutionaries like Bhagat Singh and Netaji Subhas Chandra Bose's Azad Hind Fauj galvanized a nation determined to reclaim self-rule.",
    hi: 'भगत सिंह जैसे क्रांतिकारियों और नेताजी सुभाष चंद्र बोस की आज़ाद हिंद फ़ौज ने आज़ादी के संकल्प को नई ऊर्जा दी।',
  },
  {
    start: 128,
    end: 144,
    en: 'Chapter V: Independent India. On 15 August 1947, independence arrived alongside the profound human tragedy of Partition and the integration of over 560 princely states.',
    hi: 'अध्याय ५: स्वतंत्र भारत। १५ अगस्त १९४७ को स्वतंत्रता विभाजन की मानवीय त्रासदी और ५६० से अधिक रियासतों के एकीकरण के साथ आई।',
  },
  {
    start: 144,
    end: 160,
    en: "In 1950, the Constitution drafted under Dr. B.R. Ambedkar established a sovereign republic—advancing from Aryabhata in 1975 to Chandrayaan-3's lunar south-pole landing.",
    hi: '१९५० में डॉ. भीमराव आंबेडकर के नेतृत्व में निर्मित संविधान ने गणतंत्र की नींव रखी — और १९७५ के आर्यभट्ट से चंद्रयान-३ के चंद्र दक्षिणी ध्रुव तक यात्रा आगे बढ़ी।',
  },
];
