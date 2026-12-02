import type { Lang } from './translations';

/** Replace with a photo path when available; layout stays the same. */
export const LEGACY_PORTRAIT_PLACEHOLDER = 'assets/images/legacy/portrait-placeholder.svg';

export interface LegacyPerson {
  name: string;
  /** Optional line below the name (e.g. parentage) */
  nameSubline?: string;
  designation: string;
  /** e.g. `011894 - 121900`; omit to show the page placeholder until verified */
  servicePeriod?: string;
  note?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  isPresent?: boolean;
}

export interface LegacyCopy {
  eyebrow: string;
  title: string;
  introHeading: string;
  intro: string[];
  lineageHeading: string;
  people: LegacyPerson[];
  servicePeriodPlaceholder: string;
  closingTitle: string;
  closing: string[];
  readMoreTitle: string;
  readMoreLead: string;
  readMoreButton: string;
}

const personPhotos = {
  krishnaNarayan: 'assets/images/stewards/pandit-shri-krishna-narayan-mishra.jpg',
  jagat: 'assets/images/stewards/shri-jagat-narayan-mishra.jpg',
  satish: 'assets/images/stewards/shri-satish-narayan-mishra.jpg',
  tribhuvan: 'assets/images/stewards/shri-tribhuvan-narayan-mishra.png'
} as const;

export const legacyCopy: Record<Lang, LegacyCopy> = {
  en: {
    eyebrow: 'Tradition • Stewardship',
    title: 'Temple Legacy',
    introHeading: 'A Tradition of Faith and Stewardship',
    intro: [
      'Shri Kapaleshwar Mahadev Temple is an important part of the religious and cultural heritage of Derapur, Kanpur Dehat. Its history is tied to generations of devotion to Lord Shiva and the preservation of the temple\'s traditions.',
      'Below is the order of Sarvarakars associated with the temple.'
    ],
    lineageHeading: 'Lineage of Sarvarakars',
    servicePeriodPlaceholder: 'MMYYYY - MMYYYY',
    people: [
      {
        name: 'Shri Pandit Kanoji Lal Mishra',
        designation: 'First Sarvarakar',
        servicePeriod: '1 Jan 1885 – 31 Dec 1895',
        note:
          'The credit for laying the foundation of Shri Kapaleshwar Mahadev Temple belongs to Pandit Kanoji Lal Mishra. According to the temple\'s historical tradition, in 1894 he began its construction. His faith and resolve paved the way for the establishment of this sacred abode.',
        image: LEGACY_PORTRAIT_PLACEHOLDER,
        imageAlt: 'Shri Pandit Kanoji Lal Mishra, First Sarvarakar'
      },
      {
        name: 'Shri Pandit Shiv Kumar Mishra',
        nameSubline: 'Son of Shri Pandit Kanoji Lal Mishra',
        designation: 'Second in the lineage',
        servicePeriod: '1 Jan 1896 – 31 Dec 1911',
        note:
          'Pandit Shiv Kumar Mishra carried forward the vow of his father, Pandit Kanoji Lal Mishra. After his father\'s passing, he completed the construction of the temple. In this way, he fulfilled his father\'s religious spirit and the purpose of establishing the temple.',
        image: LEGACY_PORTRAIT_PLACEHOLDER,
        imageAlt: 'Shri Pandit Shiv Kumar Mishra, Second in the lineage'
      },
      {
        name: 'Shri Pandit Krishna Narayan Mishra',
        nameSubline: 'Son of Shri Pandit Shiv Kumar Mishra',
        designation: 'Third in the lineage',
        servicePeriod: '1 Jan 1912 – 19 Jun 1962',
        note:
          'Pandit Krishna Narayan Mishra served as Sarvarakar for a long period. His tenure remains an important chapter in the journey of the temple tradition\'s continuous operation and preservation.',
        image: personPhotos.krishnaNarayan,
        imageAlt: 'Shri Pandit Krishna Narayan Mishra, Third in the lineage',
        imagePosition: 'center 12%'
      },
      {
        name: 'Shri Shyam Narayan Mishra',
        nameSubline: 'Son of Shri Pandit Krishna Narayan Mishra',
        designation: 'Fourth in the lineage',
        servicePeriod: '20 Jun 1962 – 7 Dec 1974',
        note:
          'Shri Shyam Narayan Mishra carried forward the temple tradition as Sarvarakar. During his tenure, the care of the temple and continuity of religious arrangements were maintained. His name stands as an important link in the temple\'s history.',
        image: LEGACY_PORTRAIT_PLACEHOLDER,
        imageAlt: 'Shri Shyam Narayan Mishra, Fourth in the lineage'
      },
      {
        name: 'Shri Jagdish Narayan Mishra',
        nameSubline: 'Son of Shri Pandit Krishna Narayan Mishra',
        designation: 'Fifth in the lineage',
        servicePeriod: '8 Dec 1974 – 11 Jun 1987',
        note:
          'Shri Jagdish Narayan Mishra fulfilled his responsibility as Sarvarakar of the temple. During his tenure, the work of maintaining the temple and advancing religious traditions continued uninterrupted. His contribution is an important link in the temple\'s history and the tradition of Sarvarakars.',
        image: LEGACY_PORTRAIT_PLACEHOLDER,
        imageAlt: 'Shri Jagdish Narayan Mishra, Fifth in the lineage'
      },
      {
        name: 'Shri Jagat Narayan Mishra',
        nameSubline: 'Son of Shri Pandit Krishna Narayan Mishra',
        designation: 'Sixth in the lineage',
        servicePeriod: '12 Jun 1987 – 31 Dec 1993',
        note:
          'Shri Jagat Narayan Mishra carried out the responsibilities of the temple as Sarvarakar. During his tenure, the work of service, care, and continuously advancing religious traditions of the temple continued.',
        image: personPhotos.jagat,
        imageAlt: 'Shri Jagat Narayan Mishra, Sixth in the lineage',
        imagePosition: 'center 20%'
      },
      {
        name: 'Shri Satish Narayan Mishra',
        nameSubline: 'Son of Shri Pandit Krishna Narayan Mishra',
        designation: 'Seventh in the lineage',
        servicePeriod: '1 Jan 1994 – 27 Dec 2007',
        note:
          'Shri Satish Narayan Mishra fulfilled his responsibility as Sarvarakar of the temple. His tenure was an important stage in the journey of maintaining the temple\'s care and the religious tradition handed down through generations.',
        image: personPhotos.satish,
        imageAlt: 'Shri Satish Narayan Mishra, Seventh in the lineage',
        imagePosition: 'center 18%'
      },
      {
        name: 'Shri Tribhuvan Narayan Mishra',
        nameSubline: 'Son of Shri Satish Narayan Mishra',
        designation: 'Present Sarvarakar',
        note:
          'Shri Tribhuvan Narayan Mishra is currently the Sarvarakar of Shri Kapaleshwar Mahadev Temple. He is fulfilling the responsibility for the temple\'s tradition and continued care, and playing his role in carrying forward this religious heritage.',
        image: personPhotos.tribhuvan,
        imageAlt: 'Shri Tribhuvan Narayan Mishra, Present Sarvarakar',
        imagePosition: '70% 22%',
        isPresent: true
      }
    ],
    closingTitle: 'Continuing a Tradition of Faith',
    closing: [
      'The legacy of Shri Kapaleshwar Mahadev Temple lives on through continued devotion, the preservation of its traditions, and the care of its sacred premises.'
    ],
    readMoreTitle: 'Read further',
    readMoreLead:
      'Learn about the temple’s religious significance, natural setting, festivals, and present form.',
    readMoreButton: 'About the Temple →'
  },
  hi: {
    eyebrow: 'परंपरा • संरक्षण',
    title: 'मंदिर की विरासत',
    introHeading: 'आस्था और संरक्षण की परंपरा',
    intro: [
      'श्री कपालेश्वर महादेव मंदिर, डेरापुर, कानपुर देहात की धार्मिक और सांस्कृतिक विरासत का एक महत्वपूर्ण हिस्सा है। इसका इतिहास भगवान शिव के प्रति पीढ़ियों से चली आ रही आस्था और मंदिर की परंपराओं के संरक्षण से जुड़ा है।',
      'नीचे मंदिर से संबंधित सर्वराकारों का क्रम प्रस्तुत किया गया है।'
    ],
    lineageHeading: 'सर्वराकारों की परंपरा',
    servicePeriodPlaceholder: 'MMYYYY - MMYYYY',
    people: [
      {
        name: 'श्री पंडित कानोजी लाल मिश्रा',
        designation: 'प्रथम सर्वराकार',
        servicePeriod: '1 Jan 1885 – 31 Dec 1895',
        note:
          'श्री कपालेश्वर महादेव मंदिर के निर्माण की नींव रखने का श्रेय पंडित कानोजी लाल मिश्रा को जाता है। मंदिर की ऐतिहासिक परंपरा के अनुसार, वर्ष 1894 में उन्होंने इसके निर्माण का कार्य प्रारंभ कराया। उनकी श्रद्धा और संकल्प ने इस पवित्र धाम की स्थापना का मार्ग प्रशस्त किया।',
        image: LEGACY_PORTRAIT_PLACEHOLDER,
        imageAlt: 'श्री पंडित कानोजी लाल मिश्रा, प्रथम सर्वराकार'
      },
      {
        name: 'श्री पंडित शिव कुमार मिश्रा',
        nameSubline: 'पुत्र: श्री पंडित कानोजी लाल मिश्रा',
        designation: 'परंपरा में दूसरे',
        servicePeriod: '1 Jan 1896 – 31 Dec 1911',
        note:
          'पंडित शिव कुमार मिश्रा ने अपने पिता पंडित कानोजी लाल मिश्रा के संकल्प को आगे बढ़ाया। उनके निधन के बाद उन्होंने मंदिर निर्माण का कार्य पूरा कराया। इस प्रकार उन्होंने अपने पिता की धार्मिक भावना और मंदिर स्थापना के उद्देश्य को साकार किया।',
        image: LEGACY_PORTRAIT_PLACEHOLDER,
        imageAlt: 'श्री पंडित शिव कुमार मिश्रा, परंपरा में दूसरे'
      },
      {
        name: 'श्री पंडित कृष्ण नारायण मिश्रा',
        nameSubline: 'पुत्र: श्री पंडित शिव कुमार मिश्रा',
        designation: 'परंपरा में तीसरे',
        servicePeriod: '1 Jan 1912 – 19 Jun 1962',
        note:
          'पंडित कृष्ण नारायण मिश्रा ने मंदिर के सर्वराकार के रूप में एक लंबी अवधि तक अपनी जिम्मेदारी निभाई। उनका कार्यकाल मंदिर की परंपरा के निरंतर संचालन और संरक्षण की यात्रा का महत्वपूर्ण अध्याय रहा।',
        image: personPhotos.krishnaNarayan,
        imageAlt: 'श्री पंडित कृष्ण नारायण मिश्रा, परंपरा में तीसरे',
        imagePosition: 'center 12%'
      },
      {
        name: 'श्री श्याम नारायण मिश्रा',
        nameSubline: 'पुत्र: श्री पंडित कृष्ण नारायण मिश्रा',
        designation: 'परंपरा में चौथे',
        servicePeriod: '20 Jun 1962 – 7 Dec 1974',
        note:
          'श्री श्याम नारायण मिश्रा ने सर्वराकार के रूप में मंदिर की परंपरा को आगे बढ़ाया। उनके कार्यकाल में मंदिर की देखरेख और धार्मिक व्यवस्थाओं की निरंतरता बनी रही। उनका नाम मंदिर के इतिहास की महत्वपूर्ण कड़ी के रूप में जुड़ा है।',
        image: LEGACY_PORTRAIT_PLACEHOLDER,
        imageAlt: 'श्री श्याम नारायण मिश्रा, परंपरा में चौथे'
      },
      {
        name: 'श्री जगदीश नारायण मिश्रा',
        nameSubline: 'पुत्र: श्री पंडित कृष्ण नारायण मिश्रा',
        designation: 'परंपरा में पाँचवें',
        servicePeriod: '8 Dec 1974 – 11 Jun 1987',
        note:
          'श्री जगदीश नारायण मिश्रा ने मंदिर के सर्वराकार के रूप में अपनी जिम्मेदारी निभाई। उनके कार्यकाल में मंदिर की देखरेख और धार्मिक परंपराओं को आगे बढ़ाने का कार्य निरंतर जारी रहा। उनका योगदान मंदिर के इतिहास और सर्वराकारों की परंपरा की एक महत्वपूर्ण कड़ी है।',
        image: LEGACY_PORTRAIT_PLACEHOLDER,
        imageAlt: 'श्री जगदीश नारायण मिश्रा, परंपरा में पाँचवें'
      },
      {
        name: 'श्री जगत नारायण मिश्रा',
        nameSubline: 'पुत्र: श्री पंडित कृष्ण नारायण मिश्रा',
        designation: 'परंपरा में छठे',
        servicePeriod: '12 Jun 1987 – 31 Dec 1993',
        note:
          'श्री जगत नारायण मिश्रा ने सर्वराकार के रूप में मंदिर की जिम्मेदारियों का निर्वहन किया। उनके कार्यकाल में मंदिर की सेवा, देखरेख और धार्मिक परंपराओं को निरंतर आगे बढ़ाने का कार्य जारी रहा।',
        image: personPhotos.jagat,
        imageAlt: 'श्री जगत नारायण मिश्रा, परंपरा में छठे',
        imagePosition: 'center 20%'
      },
      {
        name: 'श्री सतीश नारायण मिश्रा',
        nameSubline: 'पुत्र: श्री पंडित कृष्ण नारायण मिश्रा',
        designation: 'परंपरा में सातवें',
        servicePeriod: '1 Jan 1994 – 27 Dec 2007',
        note:
          'श्री सतीश नारायण मिश्रा ने मंदिर के सर्वराकार के रूप में अपनी जिम्मेदारी निभाई। उनका कार्यकाल मंदिर की देखरेख और पीढ़ियों से चली आ रही धार्मिक परंपरा को बनाए रखने की यात्रा का एक महत्वपूर्ण चरण रहा।',
        image: personPhotos.satish,
        imageAlt: 'श्री सतीश नारायण मिश्रा, परंपरा में सातवें',
        imagePosition: 'center 18%'
      },
      {
        name: 'श्री त्रिभुवन नारायण मिश्रा',
        nameSubline: 'पुत्र: श्री सतीश नारायण मिश्रा',
        designation: 'वर्तमान सर्वराकार',
        note:
          'श्री त्रिभुवन नारायण मिश्रा वर्तमान में श्री कपालेश्वर महादेव मंदिर के सर्वराकार हैं। वे मंदिर की परंपरा और निरंतर देखरेख की जिम्मेदारी निभा रहे हैं तथा इस धार्मिक धरोहर को आगे बढ़ाने में अपनी भूमिका निभा रहे हैं।',
        image: personPhotos.tribhuvan,
        imageAlt: 'श्री त्रिभुवन नारायण मिश्रा, वर्तमान सर्वराकार',
        imagePosition: '70% 22%',
        isPresent: true
      }
    ],
    closingTitle: 'आस्था की निरंतर परंपरा',
    closing: [
      'श्री कपालेश्वर महादेव मंदिर की विरासत निरंतर आस्था, धार्मिक परंपराओं के संरक्षण और मंदिर परिसर की देखरेख के माध्यम से आगे बढ़ रही है।'
    ],
    readMoreTitle: 'आगे पढ़ें',
    readMoreLead:
      'मंदिर के धार्मिक महत्व, प्राकृतिक परिवेश, पर्वों और वर्तमान स्वरूप के बारे में जानें।',
    readMoreButton: 'मंदिर के बारे में →'
  }
};
