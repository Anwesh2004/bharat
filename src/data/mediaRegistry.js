/**
 * Central Media Registry for BHARAT – The Digital History Museum.
 *
 * Includes the 15 verified local images supplied for this exhibition plus
 * clearly labelled slots for archival video clips and additional documents.
 */

export const MEDIA_REGISTRY = [
  // ================= GALLERY 1: ANCIENT INDIA =================
  {
    id: 'ancient-mohenjodaro-ruins',
    galleryId: 'ancient',
    type: 'image',
    plateStyle: 'great-bath',
    src: 'media/galleries/ancient/mohenjo-daro-ruins.jpg',
    suggestedLocalPath: 'media/galleries/ancient/mohenjo-daro-ruins.jpg',
    categoryLabel: { en: 'Archaeological Photo', hi: 'पुरातत्व छायाचित्र' },
    isReconstruction: false,
    title: {
      en: 'Excavated Brick Architecture & Well of Mohenjo-daro',
      hi: 'मोहनजोदड़ो के उत्खनित पक्की ईंट स्थापत्य व कुआँ',
    },
    period: {
      en: 'Mature Harappan • c. 2600–1900 BCE',
      hi: 'परिपक्व हड़प्पा काल • लगभग २६००–१९०० ईसा पूर्व',
    },
    creatorOrArchive: {
      en: 'User-supplied site photograph • Mohenjo-daro Archaeological Ruins (Sindh)',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त स्थल चित्र • मोहनजोदड़ो पुरातात्विक अवशेष',
    },
    sourceUrl: 'https://asi.nic.in/',
    sourceLabel: 'Archaeological Survey of India Reference',
    licence: {
      en: 'User-supplied local asset — verify original photographer & Commons/archive licence before redistribution',
      hi: 'उपयोगकर्ता प्रदत्त स्थानीय चित्र — पुनर्वितरण से पूर्व मूल लाइसेंस सत्यापित करें',
    },
    caption: {
      en: 'Standardized baked-brick walls and a cylindrical brick-lined water well standing high above surrounding street levels at Mohenjo-daro, illustrating Harappan urban masonry and water engineering.',
      hi: 'मोहनजोदड़ो में मानकीकृत पक्की ईंटों की दीवारें और बेलनाकार ईंट का कुआँ, जो हड़प्पा की उन्नत नगरीय चिनाई और जल-प्रबंधन दर्शाते हैं।',
    },
  },
  {
    id: 'ancient-indus-seal',
    galleryId: 'ancient',
    type: 'image',
    plateStyle: 'indus-seal',
    src: 'media/galleries/ancient/indus-tiger-seal.jpg',
    suggestedLocalPath: 'media/galleries/ancient/indus-tiger-seal.jpg',
    categoryLabel: { en: 'Artefact Photograph', hi: 'पुरावशेष छायाचित्र' },
    isReconstruction: false,
    title: {
      en: 'Harappan Steatite Seal — Figure Flanked by Two Tigers & Indus Script',
      hi: 'हड़प्पा सेलखड़ी मुहर — दो बाघों के मध्य आकृति व सिंधु लिपि',
    },
    period: {
      en: 'Mature Harappan • c. 2500–2000 BCE',
      hi: 'परिपक्व हड़प्पा काल • लगभग २५००–२००० ईसा पूर्व',
    },
    creatorOrArchive: {
      en: 'User-supplied museum photograph • Indus Valley Collection',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त संग्रहालय चित्र • सिंधु घाटी संग्रह',
    },
    sourceUrl: 'https://www.nationalmuseumindia.gov.in/',
    sourceLabel: 'National Museum, New Delhi',
    licence: {
      en: 'User-supplied local asset — verify museum collection credit & image licence',
      hi: 'उपयोगकर्ता प्रदत्त स्थानीय चित्र — संग्रहालय श्रेय व लाइसेंस सत्यापित करें',
    },
    caption: {
      en: 'Carved square steatite stamp seal featuring a central human figure holding back two rearing tigers beneath six undeciphered Indus pictographic signs.',
      hi: 'चौकोर सेलखड़ी की मुहर, जिसमें मध्य में स्थित आकृति दोनों ओर खड़े दो बाघों को थामे हुए है और शीर्ष पर छह अपठित सिंधु लिपि चिह्न अंकित हैं।',
    },
  },
  {
    id: 'ancient-indus-map',
    galleryId: 'ancient',
    type: 'image',
    plateStyle: 'lothal-dock',
    src: 'media/galleries/ancient/indus-valley-sites-map.jpg',
    suggestedLocalPath: 'media/galleries/ancient/indus-valley-sites-map.jpg',
    categoryLabel: { en: 'Historical Map', hi: 'ऐतिहासिक मानचित्र' },
    isReconstruction: true,
    title: {
      en: 'Indus Valley Civilization — Archaeological Sites & River Systems Map',
      hi: 'सिंधु घाटी सभ्यता — पुरातात्विक स्थल व नदी प्रणाली मानचित्र',
    },
    period: {
      en: 'Harappan Geography • c. 3300–1300 BCE',
      hi: 'हड़प्पा भूगोल • लगभग ३३००–१३०० ईसा पूर्व',
    },
    creatorOrArchive: {
      en: 'User-supplied cartographic reference map (Lambert Conformal Conic Projection)',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त भौगोलिक संदर्भ मानचित्र (लैम्बर्ट प्रक्षेपण)',
    },
    sourceUrl: 'https://asi.nic.in/',
    sourceLabel: 'ASI Excavations Reference',
    licence: {
      en: 'User-supplied cartographic map — verify original map publication licence',
      hi: 'उपयोगकर्ता प्रदत्त मानचित्र — मूल प्रकाशन लाइसेंस सत्यापित करें',
    },
    caption: {
      en: 'Maps major Harappan centres—Harappa, Mohenjo-daro, Rakhigarhi, Dholavira, Lothal, Banawali, Kot Diji, Mehrgarh, and Shortugai—along the Indus and Ghaggar-Hakra basins.',
      hi: 'सिंधु और घग्गर-हाकरा नदी घाटियों में हड़प्पा, मोहनजोदड़ो, राखीगढ़ी, धोलावीरा, लोथल, बनावली, कोट दीजी और शोरतुगई जैसे प्रमुख स्थलों को दर्शाता मानचित्र।',
    },
  },

  // ================= GALLERY 2: GREAT EMPIRES =================
  {
    id: 'empires-ashoka-map',
    galleryId: 'empires',
    type: 'image',
    plateStyle: 'rock-edict',
    src: 'media/galleries/empires/ashoka-empire-map.jpg',
    suggestedLocalPath: 'media/galleries/empires/ashoka-empire-map.jpg',
    categoryLabel: { en: 'Historical Map', hi: 'ऐतिहासिक मानचित्र' },
    isReconstruction: true,
    title: {
      en: 'Territorial Extent of Emperor Ashoka’s Mauryan Empire (268–232 BCE)',
      hi: 'सम्राट अशोक के मौर्य साम्राज्य का विस्तार मानचित्र (२६८–२३२ ईसा पूर्व)',
    },
    period: {
      en: 'Mauryan Empire • 268–232 BCE',
      hi: 'मौर्य साम्राज्य • २६८–२३२ ईसा पूर्व',
    },
    creatorOrArchive: {
      en: 'User-supplied historical cartographic illustration',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त ऐतिहासिक मानचित्र',
    },
    sourceUrl: 'https://asi.nic.in/',
    sourceLabel: 'ASI Epigraphy & Mauryan Studies',
    licence: {
      en: 'User-supplied cartographic map — verify map author & CC licence attribution',
      hi: 'उपयोगकर्ता प्रदत्त मानचित्र — मानचित्रकार लाइसेंस सत्यापित करें',
    },
    caption: {
      en: 'Maps the five major Mauryan administrative centres—Pataliputra (imperial capital), Taxila, Ujjaini, Tosali (Kalinga), and Suvarnagiri—across South Asia.',
      hi: 'पाटलिपुत्र (राजधानी), तक्षशिला, उज्जयिनी, तोसली (कलिंग) और सुवर्णगिरि जैसे प्रमुख मौर्य प्रशासनिक केंद्रों को दर्शाता मानचित्र।',
    },
  },
  {
    id: 'empires-sanchi-relief',
    galleryId: 'empires',
    type: 'image',
    plateStyle: 'lion-capital',
    src: 'media/galleries/empires/sanchi-stupa-relief.jpg',
    suggestedLocalPath: 'media/galleries/empires/sanchi-stupa-relief.jpg',
    categoryLabel: { en: 'Archaeological Photo', hi: 'पुरातत्व छायाचित्र' },
    isReconstruction: false,
    title: {
      en: 'Sanchi Stupa Bas-Relief — Royal Chariot Procession',
      hi: 'साँची स्तूप पाषाण शिल्प — शाही रथ शोभायात्रा',
    },
    period: {
      en: 'Mauryan / Early Historic Tradition • Sanchi Heritage Complex',
      hi: 'मौर्य / प्रारंभिक ऐतिहासिक परंपरा • साँची स्तूप परिसर',
    },
    creatorOrArchive: {
      en: 'User-supplied monument relief photograph • Sanchi (Madhya Pradesh)',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त स्मारक शिल्प चित्र • साँची (मध्य प्रदेश)',
    },
    sourceUrl: 'https://indianculture.gov.in/',
    sourceLabel: 'Indian Culture Portal',
    licence: {
      en: 'User-supplied local asset — verify photographer & UNESCO/ASI attribution',
      hi: 'उपयोगकर्ता प्रदत्त स्थानीय चित्र — मूल श्रेय सत्यापित करें',
    },
    caption: {
      en: 'Intricately carved sandstone relief from a Sanchi Stupa gateway depicting a royal horse-drawn chariot procession and attendants.',
      hi: 'साँची स्तूप तोरण पर उत्कीर्ण बलुआ पत्थर का शिल्प, जिसमें अश्व-चालित रथ पर शाही शोभायात्रा और अनुचर दर्शाए गए हैं।',
    },
  },
  {
    id: 'empires-chandragupta-depiction',
    galleryId: 'empires',
    type: 'image',
    plateStyle: 'iron-pillar',
    src: 'media/galleries/empires/chandragupta-maurya-depiction.jpg',
    suggestedLocalPath: 'media/galleries/empires/chandragupta-maurya-depiction.jpg',
    categoryLabel: { en: 'Artistic Depiction (Not a Photo)', hi: 'कलात्मक चित्रण (फ़ोटो नहीं)' },
    isReconstruction: true,
    objectPosition: 'top',
    title: {
      en: 'Artistic Portrait Depiction Representing Chandragupta Maurya',
      hi: 'चंद्रगुप्त मौर्य का कलात्मक चित्रण',
    },
    period: {
      en: 'Subject: c. 322–298 BCE (Modern Commemorative Painting)',
      hi: 'विषय: लगभग ३२२–२९८ ईसा पूर्व (आधुनिक स्मारक चित्र)',
    },
    creatorOrArchive: {
      en: 'User-supplied artistic portrait depiction (not a contemporary 4th-century BCE portrait)',
      hi: 'उपयोगकर्ता प्रदत्त कलात्मक चित्रण (चौथी सदी ईसा पूर्व का समकालीन चित्र नहीं)',
    },
    sourceUrl: 'https://www.nationalmuseumindia.gov.in/',
    sourceLabel: 'National Museum Reference',
    licence: {
      en: 'Artistic visualization — clearly distinguished from archival photography',
      hi: 'कलात्मक चित्रण — वास्तविक अभिलेखीय छायाचित्र से स्पष्ट रूप से पृथक',
    },
    caption: {
      en: 'Artistic visualization: Because no contemporary portrait of Chandragupta Maurya survives from the 4th century BCE, modern paintings depict him symbolically in imperial attire.',
      hi: 'कलात्मक चित्रण: चौथी सदी ईसा पूर्व से चंद्रगुप्त मौर्य का कोई समकालीन चित्र उपलब्ध न होने के कारण आधुनिक चित्रों में उन्हें प्रतीकात्मक राजसी वेशभूषा में दर्शाया गया है।',
    },
  },

  // ================= GALLERY 3: MEDIEVAL INDIA =================
  {
    id: 'medieval-buland-darwaza',
    galleryId: 'medieval',
    type: 'image',
    plateStyle: 'qutb-minar',
    src: 'media/galleries/medieval/buland-darwaza-fatehpur-sikri.jpg',
    suggestedLocalPath: 'media/galleries/medieval/buland-darwaza-fatehpur-sikri.jpg',
    categoryLabel: { en: 'Heritage Photograph', hi: 'धरोहर छायाचित्र' },
    isReconstruction: false,
    title: {
      en: 'Buland Darwaza at Fatehpur Sikri (Akbar’s Victory Gate)',
      hi: 'फतेहपुर सीकरी का बुलंद दरवाज़ा',
    },
    period: {
      en: 'Mughal Empire • Built 1575–1601 CE',
      hi: 'मुगल साम्राज्य • निर्माण १५७५–१६०१ ईस्वी',
    },
    creatorOrArchive: {
      en: 'User-supplied monument photograph • Fatehpur Sikri (Uttar Pradesh)',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त स्मारक चित्र • फतेहपुर सीकरी (उत्तर प्रदेश)',
    },
    sourceUrl: 'https://asi.nic.in/',
    sourceLabel: 'ASI World Heritage Portal',
    licence: {
      en: 'User-supplied local asset — verify photographer & CC attribution',
      hi: 'उपयोगकर्ता प्रदत्त स्थानीय चित्र — मूल श्रेय सत्यापित करें',
    },
    caption: {
      en: 'Constructed by Emperor Akbar in red and buff sandstone inlaid with white marble, this monumental 54-metre gateway crowns the Jama Masjid courtyard at Fatehpur Sikri.',
      hi: 'सम्राट अकबर द्वारा लाल व पीले बलुआ पत्थर और श्वेत संगमरमर की जड़ाई से निर्मित यह विशाल द्वार फतेहपुर सीकरी की जामा मस्जिद का मुख्य प्रवेश द्वार है।',
    },
  },
  {
    id: 'medieval-taj-mahal',
    galleryId: 'medieval',
    type: 'image',
    plateStyle: 'taj-mahal',
    src: 'media/galleries/medieval/taj-mahal-agra.jpg',
    suggestedLocalPath: 'media/galleries/medieval/taj-mahal-agra.jpg',
    categoryLabel: { en: 'Heritage Photograph', hi: 'धरोहर छायाचित्र' },
    isReconstruction: false,
    title: {
      en: 'Taj Mahal & Charbagh Reflecting Pool, Agra',
      hi: 'ताजमहल व चारबाग जलकुंड, आगरा',
    },
    period: {
      en: 'Mughal Empire • 1632–1648 CE',
      hi: 'मुगल साम्राज्य • १६३२–१६४८ ईस्वी',
    },
    creatorOrArchive: {
      en: 'User-supplied monument photograph • Agra (Uttar Pradesh)',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त स्मारक चित्र • आगरा (उत्तर प्रदेश)',
    },
    sourceUrl: 'https://indianculture.gov.in/',
    sourceLabel: 'Indian Culture Portal',
    licence: {
      en: 'User-supplied local asset — verify photographer & CC attribution',
      hi: 'उपयोगकर्ता प्रदत्त स्थानीय चित्र — मूल श्रेय सत्यापित करें',
    },
    caption: {
      en: 'Makrana white marble mausoleum commissioned by Shah Jahan, integrating Persian charbagh garden geometry, double-dome construction, and semi-precious pietra dura inlay.',
      hi: 'शाहजहाँ द्वारा मकराना के श्वेत संगमरमर से निर्मित मकबरा, जिसमें चारबाग उद्यान सममिति, दोहरा गुंबद और पर्चिनकारी कला दिखाई देती है।',
    },
  },
  {
    id: 'medieval-amber-fort',
    galleryId: 'medieval',
    type: 'image',
    plateStyle: 'akbarnama',
    src: 'media/galleries/medieval/amber-fort-jaipur.jpg',
    suggestedLocalPath: 'media/galleries/medieval/amber-fort-jaipur.jpg',
    categoryLabel: { en: 'Heritage Photograph', hi: 'धरोहर छायाचित्र' },
    isReconstruction: false,
    title: {
      en: 'Amer (Amber) Fort & Hilltop Ramparts, Jaipur',
      hi: 'आमेर किला और प्राचीर, जयपुर',
    },
    period: {
      en: 'Medieval Rajput–Mughal Synthesis • 16th–17th Century CE',
      hi: 'मध्यकालीन राजपूत–मुगल स्थापत्य समन्वय • १६वीं–१७वीं शताब्दी ईस्वी',
    },
    creatorOrArchive: {
      en: 'User-supplied monument photograph • Amer, Rajasthan',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त स्मारक चित्र • आमेर, राजस्थान',
    },
    sourceUrl: 'https://asi.nic.in/',
    sourceLabel: 'ASI / Rajasthan Heritage Reference',
    licence: {
      en: 'User-supplied local asset — verify photographer & CC attribution',
      hi: 'उपयोगकर्ता प्रदत्त स्थानीय चित्र — मूल श्रेय सत्यापित करें',
    },
    caption: {
      en: 'Expanded under Raja Man Singh I and Mirza Raja Jai Singh I, Amber Fort exemplifies medieval synthesis of Rajput defensive fortifications, chhatris, and Mughal palace ornamentation.',
      hi: 'राजा मान सिंह प्रथम और मिर्ज़ा राजा जय सिंह प्रथम द्वारा विस्तारित आमेर दुर्ग राजपूत रक्षा-स्थापत्य, छत्रियों और मुगल अलंकरण के समन्वय का जीवंत उदाहरण है।',
    },
  },

  // ================= GALLERY 4: FREEDOM STRUGGLE =================
  {
    id: 'freedom-eic-money-brothers',
    galleryId: 'freedom',
    type: 'image',
    plateStyle: 'archival-reel',
    src: 'media/galleries/freedom/east-india-company-money-brothers.jpg',
    suggestedLocalPath: 'media/galleries/freedom/east-india-company-money-brothers.jpg',
    categoryLabel: { en: 'Historical Painting', hi: 'ऐतिहासिक चित्रकला' },
    isReconstruction: false,
    objectPosition: 'top',
    title: {
      en: 'East India Company Maritime Context: The Money Brothers Portrait (c. 1788–1792)',
      hi: 'ईस्ट इंडिया कंपनी समुद्री संदर्भ: मनी ब्रदर्स पोर्ट्रेट (लगभग १७८८–१७९२)',
    },
    period: {
      en: 'Pre-1857 Colonial Expansion • Late 18th Century CE',
      hi: '१८५७ से पूर्व औपनिवेशिक विस्तार • १८वीं सदी उत्तरार्ध',
    },
    creatorOrArchive: {
      en: 'Oil portrait of William Taylor, James, and Robert Money (Royal Museums Greenwich collection context)',
      hi: 'विलियम टेलर, जेम्स व रॉबर्ट मनी का तैलचित्र (रॉयल म्यूज़ियम्स ग्रीनविच संग्रह संदर्भ)',
    },
    sourceUrl: 'https://www.rmg.co.uk/',
    sourceLabel: 'Royal Museums Greenwich',
    licence: {
      en: 'User-supplied historical painting reproduction — verify museum Open Access / PD terms',
      hi: 'उपयोगकर्ता प्रदत्त ऐतिहासिक चित्र प्रति — संग्रहालय लाइसेंस सत्यापित करें',
    },
    caption: {
      en: 'Three sons of an East India Company director point to Hindostan (Calcutta) and China (Canton) on a maritime map with the East Indiaman Rose visible through the window—illustrating the commercial empire that Indian freedom movements later confronted.',
      hi: 'ईस्ट इंडिया कंपनी के निदेशक के तीन पुत्र मानचित्र पर भारत (कलकत्ता) और चीन की ओर संकेत कर रहे हैं—जो उस औपनिवेशिक व्यापारिक विस्तार को दर्शाता है जिसके विरुद्ध स्वतंत्रता संग्राम लड़ा गया।',
    },
  },
  {
    id: 'freedom-dandi-march',
    galleryId: 'freedom',
    type: 'image',
    plateStyle: 'dandi-march',
    src: 'media/galleries/freedom/dandi-salt-march-1930.jpg',
    suggestedLocalPath: 'media/galleries/freedom/dandi-salt-march-1930.jpg',
    categoryLabel: { en: 'Archival Photograph', hi: 'अभिलेखीय छायाचित्र' },
    isReconstruction: false,
    objectPosition: 'top',
    title: {
      en: 'Mahatma Gandhi Leading the Dandi Salt March (1930)',
      hi: 'दांडी नमक सत्याग्रह का नेतृत्व करते महात्मा गांधी (१९३०)',
    },
    period: {
      en: 'Freedom Struggle • 12 March – 6 April 1930',
      hi: 'स्वतंत्रता संग्राम • १२ मार्च – ६ अप्रैल १९३०',
    },
    creatorOrArchive: {
      en: 'User-supplied historical archival photograph • Salt Satyagraha',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त ऐतिहासिक अभिलेखीय चित्र • नमक सत्याग्रह',
    },
    sourceUrl: 'https://www.abhilekh-patal.in/',
    sourceLabel: 'National Archives (Abhilekh Patal)',
    licence: {
      en: 'Historical archival photograph — verify public-domain archive citation',
      hi: 'ऐतिहासिक अभिलेखीय चित्र — सार्वजनिक डोमेन स्रोत सत्यापित करें',
    },
    caption: {
      en: 'Mahatma Gandhi striding forward with his bamboo staff alongside fellow satyagrahis during the 240-mile march from Sabarmati Ashram to Dandi to defy the colonial salt tax.',
      hi: 'साबरमती आश्रम से दांडी तक २४० मील की पदयात्रा के दौरान लाठी लिए आगे बढ़ते महात्मा गांधी और साथी सत्याग्रही।',
    },
  },
  {
    id: 'freedom-gandhi-bose-patel',
    galleryId: 'freedom',
    type: 'image',
    plateStyle: 'bhagat-singh',
    src: 'media/galleries/freedom/gandhi-bose-patel-1938.jpg',
    suggestedLocalPath: 'media/galleries/freedom/gandhi-bose-patel-1938.jpg',
    categoryLabel: { en: 'Archival Photograph', hi: 'अभिलेखीय छायाचित्र' },
    isReconstruction: false,
    objectPosition: 'top',
    title: {
      en: 'Mahatma Gandhi, Netaji Subhas Chandra Bose & Sardar Vallabhbhai Patel (1938)',
      hi: 'महात्मा गांधी, नेताजी सुभाष चंद्र बोस व सरदार पटेल (१९३८)',
    },
    period: {
      en: 'Freedom Struggle • Haripura / Pre-War INC Session, 1938',
      hi: 'स्वतंत्रता संग्राम • हरिपुरा कांग्रेस अधिवेशन काल, १९३८',
    },
    creatorOrArchive: {
      en: 'User-supplied historical archival photograph • Freedom Movement Leaders',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त ऐतिहासिक अभिलेखीय चित्र • स्वाधीनता आंदोलन',
    },
    sourceUrl: 'https://indianculture.gov.in/',
    sourceLabel: 'Indian Culture Portal Archive',
    licence: {
      en: 'Historical archival photograph — verify public-domain archive citation',
      hi: 'ऐतिहासिक अभिलेखीय चित्र — मूल अभिलेखागार स्रोत सत्यापित करें',
    },
    caption: {
      en: 'Mahatma Gandhi seated with Indian National Congress President Subhas Chandra Bose (wearing the ceremonial Congress sash) and Sardar Vallabhbhai Patel during crucial 1938–39 independence deliberations.',
      hi: '१९३८–३९ के महत्वपूर्ण राष्ट्रीय अधिवेशन के दौरान कांग्रेस अध्यक्ष सुभाष चंद्र बोस और सरदार वल्लभभाई पटेल के साथ संवाद करते महात्मा गांधी।',
    },
  },
  {
    id: 'freedom-dandi-relief',
    galleryId: 'freedom',
    type: 'image',
    plateStyle: 'dandi-march',
    src: 'media/galleries/freedom/dandi-march-relief.jpg',
    suggestedLocalPath: 'media/galleries/freedom/dandi-march-relief.jpg',
    categoryLabel: { en: 'Sculptural Relief Photo', hi: 'शिल्प स्मारक चित्र' },
    isReconstruction: false,
    title: {
      en: 'Commemorative Bas-Relief Sculpture of the Dandi Salt March',
      hi: 'दांडी नमक सत्याग्रह का स्मारक उभरा हुआ शिल्प',
    },
    period: {
      en: 'Commemorating 1930 • Modern Memorial Artwork',
      hi: '१९३० की स्मृति में • आधुनिक स्मारक शिल्प',
    },
    creatorOrArchive: {
      en: 'User-supplied commemorative museum relief photograph',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त स्मारक संग्रहालय शिल्प चित्र',
    },
    sourceUrl: 'https://indianculture.gov.in/',
    sourceLabel: 'Indian Culture Portal',
    licence: {
      en: 'User-supplied museum photograph — verify monument credit & licence',
      hi: 'उपयोगकर्ता प्रदत्त संग्रहालय चित्र — स्मारक श्रेय सत्यापित करें',
    },
    caption: {
      en: 'Detailed sculptural relief immortalizing Gandhi’s stride and the diverse marchers who walked to Dandi in March–April 1930.',
      hi: 'मार्च–अप्रैल १९३० के दांडी सत्याग्रह में महात्मा गांधी और उनके सहयात्रियों के ऐतिहासिक प्रयाण को अमर बनाता उभरा हुआ भित्ति-शिल्प।',
    },
  },
  {
    id: 'freedom-archival-footage',
    galleryId: 'freedom',
    type: 'video',
    plateStyle: 'archival-reel',
    src: null,
    youtubeId: null,
    suggestedLocalPath: 'media/galleries/freedom/freedom-archival-clip.mp4',
    categoryLabel: { en: 'Archival Film Slot', hi: 'अभिलेख वीडियो स्लॉट' },
    isReconstruction: false,
    title: {
      en: 'Archival Newsreel Slot: Quit India & Azad Hind Fauj (1942–1945)',
      hi: 'अभिलेखीय समाचार रील स्लॉट: भारत छोड़ो व आज़ाद हिंद फ़ौज (१९४२–१९४५)',
    },
    period: {
      en: 'Freedom Struggle • 1942–1947',
      hi: 'स्वतंत्रता संग्राम • १९४२–१९४७',
    },
    creatorOrArchive: {
      en: 'NFDC–National Film Archive of India / Films Division Historical Reels',
      hi: 'NFDC–भारतीय राष्ट्रीय फ़िल्म अभिलेखागार / फ़िल्म्स डिवीज़न संग्रह',
    },
    sourceUrl: 'https://nfai.nfdcindia.com/',
    sourceLabel: 'NFDC-NFAI Official Archive',
    licence: {
      en: 'Supply local MP4 clip or verified permitted YouTube archival embed ID',
      hi: 'स्थानीय MP4 क्लिप या अनुमत YouTube वीडियो ID जोड़ें',
    },
    caption: {
      en: 'Reusable HTML5 / YouTube archival video slot designed for authentic 1930s–1940s newsreel footage.',
      hi: '१९३०–१९४० के दशक की वास्तविक समाचार रील हेतु HTML5 / YouTube वीडियो स्लॉट।',
    },
  },

  // ================= GALLERY 5: INDEPENDENT INDIA =================
  {
    id: 'independent-1947-red-fort',
    galleryId: 'independent',
    type: 'image',
    plateStyle: 'independence-1947',
    src: 'media/galleries/independent/independence-1947-red-fort.jpg',
    suggestedLocalPath: 'media/galleries/independent/independence-1947-red-fort.jpg',
    categoryLabel: { en: 'Archival Photograph', hi: 'अभिलेखीय छायाचित्र' },
    isReconstruction: false,
    objectPosition: 'top',
    title: {
      en: 'Prime Minister Jawaharlal Nehru Addressing the Nation at Red Fort (August 1947)',
      hi: 'लाल किले से राष्ट्र को संबोधित करते पं. जवाहरलाल नेहरू (अगस्त १९४७)',
    },
    period: {
      en: 'Independence Day • 15–16 August 1947',
      hi: 'स्वतंत्रता दिवस • १५–१६ अगस्त १९४७',
    },
    creatorOrArchive: {
      en: 'User-supplied historical archival photograph • Red Fort, Delhi',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त ऐतिहासिक अभिलेखीय चित्र • लाल किला, दिल्ली',
    },
    sourceUrl: 'https://www.abhilekh-patal.in/',
    sourceLabel: 'National Archives of India',
    licence: {
      en: 'Historical archival photograph — verify PIB / NAI public-domain citation',
      hi: 'ऐतिहासिक अभिलेखीय चित्र — PIB / NAI सार्वजनिक डोमेन श्रेय सत्यापित करें',
    },
    caption: {
      en: 'First Prime Minister Jawaharlal Nehru speaking from the ramparts of the Red Fort before a vast sea of citizens in Old Delhi, with Jama Masjid visible on the skyline.',
      hi: 'पुरानी दिल्ली में विशाल जनसमूह के समक्ष लाल किले की प्राचीर से संबोधित करते प्रथम प्रधानमंत्री जवाहरलाल नेहरू, पृष्ठभूमि में जामा मस्जिद।',
    },
  },
  {
    id: 'independent-transfer-of-power',
    galleryId: 'independent',
    type: 'image',
    plateStyle: 'constitution-1950',
    src: 'media/galleries/independent/transfer-of-power-1947.jpg',
    suggestedLocalPath: 'media/galleries/independent/transfer-of-power-1947.jpg',
    categoryLabel: { en: 'Archival Photograph', hi: 'अभिलेखीय छायाचित्र' },
    isReconstruction: false,
    objectPosition: 'top',
    title: {
      en: 'Constituent Assembly Chamber — Transfer of Power Ceremony (15 August 1947)',
      hi: 'संविधान सभा कक्ष — सत्ता हस्तांतरण समारोह (१५ अगस्त १९४७)',
    },
    period: {
      en: 'Independence • 15 August 1947',
      hi: 'स्वतंत्रता दिवस • १५ अगस्त १९४७',
    },
    creatorOrArchive: {
      en: 'User-supplied historical archival photograph • Council House (Parliament), New Delhi',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त ऐतिहासिक अभिलेखीय चित्र • संसद भवन, नई दिल्ली',
    },
    sourceUrl: 'https://www.constitutionofindia.net/',
    sourceLabel: 'Constitution of India Digital Archive',
    licence: {
      en: 'Historical archival photograph — verify PIB / Parliament Archive citation',
      hi: 'ऐतिहासिक अभिलेखीय चित्र — संसद / PIB अभिलेख श्रेय सत्यापित करें',
    },
    caption: {
      en: 'Governor-General Lord Mountbatten addressing the Constituent Assembly in New Delhi alongside Constituent Assembly President Dr. Rajendra Prasad beneath the Indian national flag.',
      hi: 'नई दिल्ली के संविधान सभा कक्ष में भारतीय तिरंगे और संविधान सभा अध्यक्ष डॉ. राजेंद्र प्रसाद की उपस्थिति में संबोधित करते लॉर्ड माउंटबेटन।',
    },
  },
  {
    id: 'independent-first-assam-ministry',
    galleryId: 'independent',
    type: 'image',
    plateStyle: 'independence-1947',
    src: 'media/galleries/independent/first-assam-ministry-1947.jpg',
    suggestedLocalPath: 'media/galleries/independent/first-assam-ministry-1947.jpg',
    categoryLabel: { en: 'Archival Photograph', hi: 'अभिलेखीय छायाचित्र' },
    isReconstruction: false,
    objectPosition: 'top',
    title: {
      en: 'First Assam Ministry After Independence (1947–48)',
      hi: 'स्वतंत्रता के पश्चात असम का प्रथम मंत्रिमंडल (१९४७–४८)',
    },
    period: {
      en: 'Early Republic & State Building • 1947–1948',
      hi: 'प्रारंभिक गणतंत्र एवं राज्य निर्माण • १९४७–१९४८',
    },
    creatorOrArchive: {
      en: 'User-supplied historical archival photograph (with contemporary printed caption)',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त ऐतिहासिक अभिलेखीय चित्र (मुद्रित विवरण सहित)',
    },
    sourceUrl: 'https://www.abhilekh-patal.in/',
    sourceLabel: 'National Archives of India',
    licence: {
      en: 'Historical archival photograph — verify regional archive citation',
      hi: 'ऐतिहासिक अभिलेखीय चित्र — अभिलेखागार स्रोत सत्यापित करें',
    },
    caption: {
      en: 'Premier Gopinath Bordoloi, Governor Sir Akbar Hyderi, Omeo Kr. Das, Ramnath Das, Mohd. Tayyebulla, Bishnuram Medhi, Rev. Nichols-Roy, Moulvi Abdul Matlib Mazumdar, and Rupnath Brahma representing democratic state governance in Northeast India.',
      hi: 'गवर्नर सर अकबर हैदरी और प्रीमियर गोपीनाथ बोरदोलोई सहित स्वतंत्र भारत के पूर्वोत्तर राज्य असम के प्रथम मंत्रिमंडल का ऐतिहासिक समूह चित्र।',
    },
  },
  {
    id: 'independent-gandhi-funeral',
    galleryId: 'independent',
    type: 'image',
    plateStyle: 'independence-1947',
    src: 'media/galleries/independent/gandhi-funeral-procession-1948.jpg',
    suggestedLocalPath: 'media/galleries/independent/gandhi-funeral-procession-1948.jpg',
    categoryLabel: { en: 'Archival Photograph', hi: 'अभिलेखीय छायाचित्र' },
    isReconstruction: false,
    title: {
      en: 'Aerial View of Mahatma Gandhi’s Funeral Procession, New Delhi (31 January 1948)',
      hi: 'महात्मा गांधी की अंतिम यात्रा का हवाई दृश्य, नई दिल्ली (३१ जनवरी १९४८)',
    },
    period: {
      en: 'Post-Independence Transition • 31 January 1948',
      hi: 'स्वतंत्रता उपरांत काल • ३१ जनवरी १९४८',
    },
    creatorOrArchive: {
      en: 'User-supplied archival news photograph • New Delhi',
      hi: 'उपयोगकर्ता द्वारा प्रदत्त ऐतिहासिक समाचार चित्र • नई दिल्ली',
    },
    sourceUrl: 'https://www.abhilekh-patal.in/',
    sourceLabel: 'National Archives of India',
    licence: {
      en: 'Historical archival photograph — verify public-domain archive citation',
      hi: 'ऐतिहासिक अभिलेखीय चित्र — मूल अभिलेख लाइसेंस सत्यापित करें',
    },
    caption: {
      en: 'Hundreds of thousands of mourners gathered across New Delhi’s ceremonial avenues on 31 January 1948 to pay final tribute to Mahatma Gandhi following his assassination.',
      hi: '३१ जनवरी १९४८ को नई दिल्ली के राजपथ क्षेत्र में महात्मा गांधी को अंतिम श्रद्धांजलि अर्पित करने उमड़ा अपार जनसैलाब।',
    },
  },
  {
    id: 'independent-isro-space',
    galleryId: 'independent',
    type: 'video',
    plateStyle: 'isro-space',
    src: null,
    youtubeId: null,
    suggestedLocalPath: 'media/galleries/independent/republic-archival-clip.mp4',
    categoryLabel: { en: 'Archival Video Slot', hi: 'अभिलेख वीडियो स्लॉट' },
    isReconstruction: false,
    title: {
      en: 'From Aryabhata (1975) to Chandrayaan-3 (2023) — Video Slot',
      hi: 'आर्यभट्ट (१९७५) से चंद्रयान-३ (२०२३) तक — वीडियो स्लॉट',
    },
    period: {
      en: 'Scientific & Technological Era • 1975–2023+',
      hi: 'वैज्ञानिक व तकनीकी युग • १९७५–२०२३+',
    },
    creatorOrArchive: {
      en: 'Indian Space Research Organisation (ISRO) / Official Mission Archives',
      hi: 'भारतीय अंतरिक्ष अनुसंधान संगठन (ISRO) / आधिकारिक मिशन अभिलेख',
    },
    sourceUrl: 'https://www.isro.gov.in/',
    sourceLabel: 'ISRO Official Portal',
    licence: {
      en: 'Supply verified ISRO mission video MP4 or official permitted YouTube ID',
      hi: 'सत्यापित ISRO मिशन वीडियो MP4 या अनुमत YouTube ID जोड़ें',
    },
    caption: {
      en: 'Tracks India’s self-reliant scientific ascent: from Dr. Vikram Sarabhai’s early sounding rockets to Aryabhata, Mangalyaan, and Chandrayaan-3 near the lunar south pole.',
      hi: 'डॉ. विक्रम साराभाई के प्रारंभिक रॉकेट परीक्षणों से लेकर आर्यभट्ट, मंगलयान और चंद्रयान-३ की चंद्र दक्षिणी ध्रुव लैंडिंग तक की वैज्ञानिक यात्रा।',
    },
  },
];

export function getMediaByGallery(galleryId) {
  return MEDIA_REGISTRY.filter((item) => item.galleryId === galleryId);
}
