/**
 * Bilingual content source for the Transwest Mongolia site.
 * Every string is stored as { mn, en } so the whole site can be translated
 * from one place. Add a third key here to add a third language.
 */

export const LANGS = [
  { code: 'mn', label: 'МН', name: 'Монгол' },
  { code: 'en', label: 'EN', name: 'English' },
]

export const company = {
  name: { mn: 'Трансвест Монголиа ХХК', en: 'Transwest Mongolia LLC' },
  short: { mn: 'Трансвест', en: 'Transwest' },
  tagline: {
    mn: 'Комацу брэндийн Монгол дахь албан ёсны дистрибьютер',
    en: 'The exclusive Komatsu distributor in Mongolia',
  },
  phone: '+976 7577 9905',
  fax: '+976 7577 9906',
  careersEmail: 'careers@transwest.mn',
  infoEmail: 'info@transwest.mn',
  website: 'www.transwest.mn',
  address: {
    mn: 'Монгол улс, Улаанбаатар хот, Баянгол дүүрэг, 29-р хороо, Эрчим хүчний гудамж 1, 30 тоот',
    en: 'No. 30, Erchim Khuch Street 1, 29th Khoroo, Bayangol District, Ulaanbaatar, Mongolia',
  },
  po: { mn: 'Шуудангийн хайрцаг 242 / 18031', en: 'P.O. Box 242 / 18031' },
  hours: {
    mn: 'Даваа – Баасан, 07:30 – 16:00',
    en: 'Monday – Friday, 07:30 – 16:00',
  },
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/transwestmongolia' },
    { name: 'LinkedIn', href: 'https://mn.linkedin.com/company/transwest-mongolia' },
    { name: 'YouTube', href: 'https://www.youtube.com/' },
  ],
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const nav = [
  {
    to: '/about',
    label: { mn: 'Бидний тухай', en: 'About Us' },
    children: [
      { to: '/about', label: { mn: 'Компанийн танилцуулга', en: 'Company overview' } },
      { to: '/about#ohse', label: { mn: 'ХАБЭА-н алсын хараа', en: 'OHSE vision' } },
      { to: '/about#community', label: { mn: 'Нийгмийн хариуцлага', en: 'Community involvement' } },
      { to: '/about#values', label: { mn: 'Үнэт зүйлс', en: 'Our values' } },
    ],
  },
  {
    to: '/equipment',
    label: { mn: 'Тоног төхөөрөмж', en: 'Equipment' },
    mega: true,
    children: [
      { to: '/equipment/excavators', label: { mn: 'Экскаватор', en: 'Excavators' } },
      { to: '/equipment/trucks', label: { mn: 'Өөрөө буулгагч', en: 'Rigid trucks' } },
      { to: '/equipment/bulldozers', label: { mn: 'Бульдозер', en: 'Bulldozers' } },
      { to: '/equipment/wheel-loaders', label: { mn: 'Дугуйт ачигч', en: 'Wheel loaders' } },
      { to: '/equipment/motor-graders', label: { mn: 'Автогрейдер', en: 'Motor graders' } },
      { to: '/equipment/articulated-trucks', label: { mn: 'Үе холбоост автосамосвал', en: 'Articulated trucks' } },
      { to: '/equipment/drills', label: { mn: 'Өрөмдлөгийн машин', en: 'Drills' } },
      { to: '/equipment/electric-rope-shovels', label: { mn: 'Цахилгаан утаст экскаватор', en: 'Electric rope shovels' } },
    ],
  },
  {
    to: '/services',
    label: { mn: 'Үйлчилгээ', en: 'Service' },
    children: [
      { to: '/services#component-rebuild', label: { mn: 'Эд ангийн сэргээн засвар', en: 'Component rebuild' } },
      { to: '/services#welding', label: { mn: 'Гагнуур, токарийн цех', en: 'Welding & machine shop' } },
      { to: '/services#mining', label: { mn: 'Уул уурхайн тоног төхөөрөмжийн засвар', en: 'Mining equipment service' } },
      { to: '/services#support', label: { mn: 'Техникийн дэмжлэг', en: 'Technical support' } },
    ],
  },
  {
    to: '/parts',
    label: { mn: 'Сэлбэг', en: 'Parts' },
    children: [
      { to: '/parts#get', label: { mn: 'Хөрсөнд түшилцэх эд анги', en: 'G.E.T. & wear parts' } },
      { to: '/parts#fire', label: { mn: 'Гал унтраах систем', en: 'Fire suppression' } },
      { to: '/parts#attachments', label: { mn: 'Нэмэлт тоноглол', en: 'Attachments' } },
      { to: '/parts#undercarriage', label: { mn: 'Явах анги', en: 'Undercarriage' } },
      { to: '/parts#oil', label: { mn: 'Тос, тосолгооны материал', en: 'Oil & lubricants' } },
    ],
  },
  {
    to: '/technology',
    label: { mn: 'Технологи', en: 'Technology' },
    children: [
      { to: '/technology#smart-mining', label: { mn: 'Ухаалаг уул уурхай', en: 'Smart Mining' } },
      { to: '/technology#smart-construction', label: { mn: 'Ухаалаг барилга', en: 'Smart Construction' } },
      { to: '/technology#telematics', label: { mn: 'Телематик', en: 'Telematics' } },
    ],
  },
  { to: '/careers', label: { mn: 'Ажил мэргэжил', en: 'Careers' } },
  { to: '/news', label: { mn: 'Мэдээ', en: 'News' } },
]

export const utilityNav = [
  { to: '/store', label: { mn: 'Комацу нэрийн дэлгүүр', en: 'Komatsu Novelty Shop' } },
  { to: '/financing', label: { mn: 'Санхүүжилт', en: 'Financing' } },
  { to: '/contact', label: { mn: 'Холбоо барих', en: 'Contact' } },
]

/* ------------------------------------------------------------------ */
/* Shared UI strings                                                   */
/* ------------------------------------------------------------------ */

export const ui = {
  menu: { mn: 'Цэс', en: 'Menu' },
  close: { mn: 'Хаах', en: 'Close' },
  learnMore: { mn: 'Дэлгэрэнгүй', en: 'Learn more' },
  viewAll: { mn: 'Бүгдийг үзэх', en: 'View all' },
  requestQuote: { mn: 'Үнийн санал авах', en: 'Request a quote' },
  contactSales: { mn: 'Борлуулалттай холбогдох', en: 'Talk to sales' },
  contactShort: { mn: 'Холбоо барих', en: 'Talk to sales' },
  callUs: { mn: 'Утсаар холбогдох', en: 'Call us' },
  skipToContent: { mn: 'Үндсэн хэсэг рүү шилжих', en: 'Skip to content' },
  home: { mn: 'Нүүр', en: 'Home' },
  backTo: { mn: 'Буцах', en: 'Back to' },
  language: { mn: 'Хэл', en: 'Language' },
  notFoundTitle: { mn: 'Хуудас олдсонгүй', en: 'Page not found' },
  notFoundBody: {
    mn: 'Таны хайсан хуудас зөөгдсөн эсвэл устсан байж болзошгүй.',
    en: 'The page you are looking for may have been moved or removed.',
  },
  backHome: { mn: 'Нүүр хуудас руу', en: 'Back to home' },
  emergency: { mn: '24/7 талбайн дуудлага', en: '24/7 field call-out' },
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const home = {
  hero: {
    eyebrow: { mn: 'Komatsu — Монгол дахь албан ёсны дистрибьютер', en: 'Komatsu — exclusive distributor in Mongolia' },
    title: {
      mn: ['Уул уурхайг', 'хөдөлгөх', 'хүч'],
      en: ['Power that', 'moves', 'Mongolia'],
    },
    body: {
      mn: 'Трансвест Монголиа нь Комацу брэндийн уул уурхай, барилгын тоног төхөөрөмжийг нийлүүлж, засвар үйлчилгээ, сэлбэг хангамж, ухаалаг технологийн бүрэн шийдлийг үйлчлүүлэгчиддээ хүргэдэг.',
      en: 'Transwest Mongolia supplies Komatsu mining and construction equipment, and backs every machine with service, parts and smart technology across the country.',
    },
    ctaPrimary: { mn: 'Тоног төхөөрөмж үзэх', en: 'Explore equipment' },
    ctaSecondary: { mn: 'Засвар үйлчилгээ', en: 'Service & support' },
  },
  stats: [
    { value: '30+', label: { mn: 'Жилийн туршлага', en: 'Years in Mongolia' } },
    { value: '300+', label: { mn: 'Жилд сэргээн засварласан эд анги', en: 'Component rebuilds a year' } },
    { value: '200+', label: { mn: 'Жилд гүйцэтгэсэн талбайн дуудлага', en: 'On-call field services a year' } },
    { value: '50+', label: { mn: 'Жилд угсарсан машин', en: 'Machine assemblies a year' } },
  ],
  pillars: {
    eyebrow: { mn: 'Бидний үйл ажиллагаа', en: 'What we do' },
    title: {
      mn: 'Машин нийлүүлээд орхидоггүй. Ажиллах бүх хугацаанд нь хамт байдаг.',
      en: 'We do not just deliver machines. We keep them working.',
    },
    body: {
      mn: 'Нэг гэрээ, нэг баг, нэг хариуцлага. Тоног төхөөрөмжийн бүтэн амьдралын мөчлөгийг хамарсан цогц үйлчилгээ.',
      en: 'One agreement, one team, one line of accountability — across the entire lifecycle of your fleet.',
    },
    items: [
      {
        key: 'equipment',
        to: '/equipment',
        title: { mn: 'Тоног төхөөрөмж', en: 'Equipment' },
        body: {
          mn: 'Экскаватор, өөрөө буулгагч, бульдозер, ачигч, грейдер, өрөмдлөгийн машин — Комацугийн бүрэн бүтээгдэхүүний шугам.',
          en: 'Excavators, haul trucks, dozers, loaders, graders and drills — the full Komatsu line, specified for Mongolian conditions.',
        },
      },
      {
        key: 'service',
        to: '/services',
        title: { mn: 'Засвар үйлчилгээ', en: 'Service' },
        body: {
          mn: 'Эд ангийн сэргээн засвар, гагнуур, токарийн цех, талбайн дуудлагын үйлчилгээ, техникийн дэмжлэг.',
          en: 'Component rebuild, welding and machine shop, on-site field service and round-the-clock technical support.',
        },
      },
      {
        key: 'parts',
        to: '/parts',
        title: { mn: 'Сэлбэг хангамж', en: 'Parts supply' },
        body: {
          mn: 'Хүчний дамжуулга, гидравлик, явах анги, гэрэлтүүлэг, хөргөлт, цахилгаан систем — бүх хэсгийн эх сэлбэг.',
          en: 'Powertrain, hydraulics, undercarriage, lighting, cooling and electrical — genuine parts held in country.',
        },
      },
      {
        key: 'technology',
        to: '/technology',
        title: { mn: 'Ухаалаг технологи', en: 'Smart technology' },
        body: {
          mn: 'Мөргөлдөөнөөс сэргийлэх систем, телематик, автомат тээвэрлэлтийн шийдэл, iMC ухаалаг удирдлага.',
          en: 'Collision avoidance, telematics, autonomous haulage and factory-integrated iMC machine control.',
        },
      },
    ],
  },
  equipmentTeaser: {
    eyebrow: { mn: 'Тоног төхөөрөмж', en: 'Equipment' },
    title: { mn: 'Ажлын талбарт зориулсан бүрэн шугам', en: 'A full line built for the pit and the site' },
    body: {
      mn: 'Уул уурхайн том оврын машинаас барилгын нягт талбайд ажиллах тоног төхөөрөмж хүртэл. Хүссэн ангиллаа сонгож, техникийн үзүүлэлт болон хэрэглээний чиглэлийг харна уу.',
      en: 'From large mining classes down to compact machines for tight construction sites. Pick a class to see typical applications and configurations.',
    },
  },
  serviceStrip: {
    eyebrow: { mn: 'Найдвартай ажиллагаа', en: 'Uptime' },
    title: { mn: 'Таны машин зогсох бүрд бид алдагдал тооцдог', en: 'Downtime is measured in your currency, not ours' },
    body: {
      mn: 'Улаанбаатар дахь төв цех, уурхайн талбар дээрх суурин баг, хөдөлгөөнт засварын машинууд — тоног төхөөрөмжөө ажиллагаанд байлгах бүх нөөц.',
      en: 'A central Ulaanbaatar workshop, permanent site-based crews and mobile service trucks — everything needed to keep the fleet running.',
    },
    points: [
      {
        title: { mn: 'Талбай дээрх суурин баг', en: 'Site-based crews' },
        body: {
          mn: 'Томоохон уурхайн талбар бүрт байнга ажиллах инженер, техникчийн баг.',
          en: 'Resident technicians and engineers embedded at major mine sites.',
        },
      },
      {
        title: { mn: 'Эд ангийн сэргээн засвар', en: 'Component rebuild' },
        body: {
          mn: 'Хөдөлгүүр, дамжуулга, гидравлик эд ангийг үйлдвэрийн стандартаар сэргээнэ.',
          en: 'Engines, transmissions and hydraulics restored to factory specification.',
        },
      },
      {
        title: { mn: 'Урьдчилан сэргийлэх оношилгоо', en: 'Predictive diagnostics' },
        body: {
          mn: 'Тосны шинжилгээ, телематик өгөгдөлд суурилсан төлөвлөгөөт үйлчилгээ.',
          en: 'Oil sampling and telematics data driving planned, not reactive, maintenance.',
        },
      },
    ],
  },
  brands: {
    title: { mn: 'Бидний төлөөлдөг брэндүүд', en: 'Brands we represent' },
    list: ['Komatsu', 'Berco', 'Patria', 'Black Cat', 'Hensley', 'FSI', 'Hofmann Engineering', 'Modular Mining'],
  },
  apprentice: {
    eyebrow: { mn: 'Дадлагажигч ажилтны хөтөлбөр', en: 'Apprenticeship programme' },
    title: {
      mn: 'Мэргэжлийн замаа зөв эхлүүлэх боломж',
      en: 'An opportunity to start your career the right way',
    },
    body: {
      mn: 'Трансвест Монголиа 2017 оноос эхлэн цалинтай дадлагажигч ажилтны хөтөлбөрөө амжилттай хэрэгжүүлж байна. Олон улсад хүлээн зөвшөөрөгдсөн техникийн сургалтын хөтөлбөр, салбарын мэргэжилтнүүдийн туршлагад тулгуурлан онолын мэдлэгийг ажлын байран дээрх дадлагатай хослуулдаг.',
      en: 'Transwest Mongolia has run its paid apprenticeship programme since 2017. Built on internationally recognised technical curricula and the experience of our own specialists, it pairs classroom theory with real work on real machines.',
    },
    cta: { mn: 'Хөтөлбөрийн тухай', en: 'About the programme' },
  },
  cta: {
    title: { mn: 'Ажлаа хамтдаа урагшлуулъя', en: "Let's move your project forward" },
    body: {
      mn: 'Тоног төхөөрөмж, сэлбэг, засвар үйлчилгээний талаар манай багтай холбогдоно уу. Ажлын өдөрт хариу өгнө.',
      en: 'Talk to our team about equipment, parts or service. We respond within one business day.',
    },
  },
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  hero: {
    eyebrow: { mn: 'Бидний тухай', en: 'About us' },
    title: {
      mn: 'Монголын уул уурхай, барилгын салбарыг тоноглодог',
      en: 'Equipping Mongolian mining and construction',
    },
    body: {
      mn: 'Трансвест Монголиа ХХК нь Комацу компанийн онцгой эрхтэй дистрибьютерийн гэрээний дагуу тоног төхөөрөмжийн борлуулалт, сэлбэг хангамж, засвар үйлчилгээ, эд ангийн сэргээн засварын чиглэлээр үйл ажиллагаа явуулдаг.',
      en: 'Transwest Mongolia LLC is Mongolia’s leading mining and construction equipment distributor, holding exclusive Komatsu dealership rights covering equipment sales, parts, service and component remanufacture.',
    },
  },
  intro: {
    title: { mn: 'Хэн бэ', en: 'Who we are' },
    paragraphs: {
      mn: [
        'Трансвест Монголиа нь Японы Комацу компанийн Монгол дахь албан ёсны, онцгой эрхтэй дистрибьютер юм. Бид уул уурхай, барилга, дэд бүтцийн салбарын үйлчлүүлэгчиддээ дэлхийн жишигт нийцсэн тоног төхөөрөмж, түүнийг дагалдах бүрэн үйлчилгээг нэг цонхоор хүргэдэг.',
        'Sumitomo Corporation-ы дэмжлэг, Канад дахь SMS Equipment-ийн үйл ажиллагааны туршлага дээр тулгуурлан бид олон улсын стандарт, аюулгүй ажиллагааны шаардлагыг Монголын нөхцөлд нийцүүлэн хэрэгжүүлдэг.',
        'Улаанбаатар дахь төв цех, Өмнөговь болон бусад томоохон уурхайн талбар дээрх багууд бидний үйлчилгээний сүлжээг бүрдүүлдэг.',
      ],
      en: [
        'Transwest Mongolia is the exclusive, factory-authorised Komatsu distributor in Mongolia. We supply world-class equipment to mining, construction and infrastructure customers, and everything that keeps it productive, through a single point of accountability.',
        'Backed by Sumitomo Corporation and drawing on the operational expertise of SMS Equipment in Canada, we apply international standards and safety practice to Mongolian operating conditions.',
        'Our central workshop in Ulaanbaatar and permanent crews at major mine sites in Umnugovi and beyond form a service network that reaches the whole country.',
      ],
    },
  },
  mission: {
    title: { mn: 'Эрхэм зорилго', en: 'Mission' },
    body: {
      mn: 'Үйлчлүүлэгчийнхээ өвөрмөц шаардлагад нийцүүлэн үйлчилгээ, бүтээгдэхүүнээ тасралтгүй сайжруулж, уул уурхай, барилгын салбарт шийдэл нийлүүлэгч байх.',
      en: 'To continuously improve our services and product offerings to meet the unique requirements of our customers, as a solutions provider to mining and construction.',
    },
  },
  vision: {
    title: { mn: 'Алсын хараа', en: 'Vision' },
    body: {
      mn: 'Мэргэшсэн боловсон хүчин, захиалгат тоног төхөөрөмжийн шийдлээр дамжуулан үйлчлүүлэгчдийнхээ хувьд №1 тоног төхөөрөмж, шийдэл нийлүүлэгч болох.',
      en: 'To become the #1 equipment and solutions provider to our customers, through a trained workforce and customised heavy equipment solutions.',
    },
  },
  values: {
    eyebrow: { mn: 'Үнэт зүйлс', en: 'Our values' },
    title: { mn: 'Бидний ажлыг тодорхойлдог найман зарчим', en: 'Eight principles that define how we work' },
    items: [
      {
        title: { mn: 'Аюулгүй байдал', en: 'Safety' },
        body: {
          mn: 'Аюулгүй байдал бол санамсаргүй тохиолдол биш, сонголт. Ажлын өдөр бүр аюулгүй эхэлж, аюулгүй дуусна.',
          en: 'Safe by choice, not by accident. Every shift starts safe and ends safe.',
        },
      },
      {
        title: { mn: 'Үнэнч шударга байдал', en: 'Truthfulness & integrity' },
        body: {
          mn: 'Амласнаа биелүүлж, алдаагаа хүлээн зөвшөөрдөг.',
          en: 'We do what we said we would, and we own it when we do not.',
        },
      },
      {
        title: { mn: 'Хүндлэл', en: 'Respect' },
        body: {
          mn: 'Хүн бүрийн итгэл үнэмшил, ялгаатай байдлыг хүндэтгэнэ.',
          en: 'We respect diverse beliefs, backgrounds and perspectives.',
        },
      },
      {
        title: { mn: 'Гүйцэтгэлийн өндөр түвшин', en: 'Performance excellence' },
        body: {
          mn: 'Хийж буй ажлаа хэмжиж, тасралтгүй сайжруулна.',
          en: 'We measure what we do, and we improve it continuously.',
        },
      },
      {
        title: { mn: 'Ажилтнаа үнэлэх', en: 'Employee recognition' },
        body: {
          mn: 'Сайн ажлыг цаг тухайд нь хүлээн зөвшөөрч, урамшуулна.',
          en: 'Good work is recognised where and when it happens.',
        },
      },
      {
        title: { mn: 'Эрүүл амьдрал', en: 'Lifestyle & wellness' },
        body: {
          mn: 'Ажилтнуудынхаа бие бялдар, сэтгэл зүйн эрүүл мэндэд анхаарна.',
          en: 'We invest in the physical and mental wellbeing of our people.',
        },
      },
      {
        title: { mn: 'Нийгмийн хариуцлага', en: 'Community support' },
        body: {
          mn: 'Үйл ажиллагаа явуулж буй орон нутгийнхаа хөгжилд хувь нэмэр оруулна.',
          en: 'We contribute to the communities where we operate.',
        },
      },
      {
        title: { mn: 'Эерэг хандлага', en: 'Positive attitude' },
        body: {
          mn: 'Асуудлыг биш, шийдлийг эрэлхийлнэ.',
          en: 'We look for the solution, not for someone to blame.',
        },
      },
    ],
  },
  ohse: {
    eyebrow: { mn: 'ХАБЭА', en: 'OHSE' },
    title: { mn: 'Хөдөлмөрийн аюулгүй байдал, эрүүл мэнд, байгаль орчин', en: 'Occupational health, safety and environment' },
    body: {
      mn: 'Бидний зорилго энгийн: ажилтан бүр ажлын өдрөө эхэлсэн шигээ эрүүл саруул гэртээ харина. ХАБЭА-н удирдлагын тогтолцоо нь эрсдэлийн үнэлгээ, тохиолдлын мэдээллийн ил тод байдал, тасралтгүй сургалт дээр тулгуурладаг.',
      en: 'Our goal is simple: every employee goes home in the same condition they arrived. Our OHSE management system is built on risk assessment, transparent incident reporting and continuous training.',
    },
    points: [
      { mn: 'Эрсдэлийн урьдчилсан үнэлгээ, ажлын зөвшөөрлийн систем', en: 'Pre-task risk assessment and permit-to-work systems' },
      { mn: 'Тохиолдол, ойролцоо тохиолдлын ил тод бүртгэл, шинжилгээ', en: 'Transparent incident and near-miss reporting and analysis' },
      { mn: 'Ажилтан бүрийн ХАБЭА-н тогтмол сургалт, гэрчилгээжүүлэлт', en: 'Recurring OHSE training and certification for every employee' },
      { mn: 'Хаягдал тос, эд ангийн байгаль орчинд ээлтэй менежмент', en: 'Responsible management of waste oil and end-of-life components' },
    ],
  },
  community: {
    eyebrow: { mn: 'Нийгмийн хариуцлага', en: 'Community' },
    title: { mn: 'Орон нутгийнхаа хамт өсдөг', en: 'We grow with the communities we work in' },
    body: {
      mn: 'Техникийн боловсрол, залуу инженерүүдийн хөгжил, орон нутгийн ажлын байр бол бидний нийгмийн хариуцлагын гол тэнхлэг. Дадлагажигч ажилтны хөтөлбөр, мэргэжлийн сургуулиудтай хамтын ажиллагаа энэ бодлогын үндэс юм.',
      en: 'Technical education, the development of young engineers and local employment are the core of our community work. Our apprenticeship programme and partnerships with vocational schools are where that starts.',
    },
  },
  timeline: {
    eyebrow: { mn: 'Түүхэн замнал', en: 'Milestones' },
    title: { mn: 'Тогтвортой өсөлтийн замнал', en: 'A record of steady growth' },
    items: [
      {
        year: '1993',
        title: { mn: 'Үйл ажиллагааны эхлэл', en: 'Operations begin' },
        body: {
          mn: 'Монголд хүнд даацын тоног төхөөрөмжийн борлуулалт, үйлчилгээний үйл ажиллагаа эхэлсэн.',
          en: 'Heavy equipment sales and support operations start in Mongolia.',
        },
      },
      {
        year: '2007',
        title: { mn: 'Комацугийн онцгой эрх', en: 'Exclusive Komatsu rights' },
        body: {
          mn: 'Комацу компанийн Монгол дахь онцгой эрхтэй дистрибьютерээр албан ёсоор баталгаажсан.',
          en: 'Formally appointed as the exclusive Komatsu distributor for Mongolia.',
        },
      },
      {
        year: '2013',
        title: { mn: 'Төв цех өргөжив', en: 'Central workshop expands' },
        body: {
          mn: 'Улаанбаатар дахь эд ангийн сэргээн засварын төв цехийн хүчин чадлыг нэмэгдүүлсэн.',
          en: 'Component rebuild capacity at the Ulaanbaatar facility is significantly increased.',
        },
      },
      {
        year: '2017',
        title: { mn: 'Дадлагажигч хөтөлбөр', en: 'Apprenticeship programme' },
        body: {
          mn: 'Цалинтай дадлагажигч ажилтны хөтөлбөр анх удаа хэрэгжиж эхэлсэн.',
          en: 'The paid apprenticeship programme launches.',
        },
      },
      {
        year: '2020',
        title: { mn: 'ТОП-100 аж ахуйн нэгж', en: 'TOP 100 Enterprises' },
        body: {
          mn: '“Монголын ТОП-100 аж ахуйн нэгж”-ээр шалгарсан.',
          en: 'Recognised among the “TOP 100 Enterprises of Mongolia”.',
        },
      },
      {
        year: '2023',
        title: { mn: 'Ухаалаг технологийн нэгж', en: 'Smart technology division' },
        body: {
          mn: 'Автомат тээвэрлэлт, телематик, мөргөлдөөнөөс сэргийлэх системийн тусгай баг байгуулагдсан.',
          en: 'A dedicated team for autonomous haulage, telematics and collision avoidance is established.',
        },
      },
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Equipment                                                           */
/* ------------------------------------------------------------------ */

export const equipment = {
  hero: {
    eyebrow: { mn: 'Тоног төхөөрөмж', en: 'Equipment' },
    title: { mn: 'Комацугийн бүрэн бүтээгдэхүүний шугам', en: 'The complete Komatsu line' },
    body: {
      mn: 'Уул уурхайн том оврын машинаас барилга, дэд бүтцийн тоног төхөөрөмж хүртэл. Ангилал бүрээр техникийн онцлог, хэрэглээний чиглэл, тохиргооны сонголтыг харна уу.',
      en: 'From large mining classes to construction and infrastructure machines. Browse each class for typical applications, key features and configuration options.',
    },
  },
  categories: [
    {
      slug: 'excavators',
      art: 'excavator',
      name: { mn: 'Экскаватор', en: 'Excavators' },
      short: {
        mn: 'Хамгийн хатуу нөхцөлд ажиллахаар зохион бүтээсэн гидравлик экскаватор.',
        en: 'Hydraulic excavators built for the toughest working conditions.',
      },
      body: {
        mn: 'Хамгийн өндөр чанарын материал, нарийн боловсруулалтаар үйлдвэрлэсэн Комацугийн гидравлик экскаваторууд нь хүчирхэг ухалтын хүч, тогтвортой ажиллагаа, операторын тав тухыг нэгэн зэрэг хангадаг. Уурхайн ачилтын үндсэн машинаас эхлээд барилгын нягт талбайд ажиллах богино эргэлтийн загвар хүртэл өргөн сонголттой.',
        en: 'Built with the highest quality materials and superior craftsmanship, Komatsu hydraulic excavators combine strong digging force, stability and operator comfort. The range runs from primary mining loading tools down to short-tail-swing models for confined construction sites.',
      },
      classes: {
        mn: ['Барилгын анги — 13–35 тонн', 'Дунд анги — 35–90 тонн', 'Уул уурхайн анги — 100–800 тонн'],
        en: ['Construction class — 13–35 t', 'Intermediate class — 35–90 t', 'Mining class — 100–800 t'],
      },
      features: [
        {
          title: { mn: 'Гидравликийн үр ашиг', en: 'Hydraulic efficiency' },
          body: {
            mn: 'Хаалттай төвийн ачааллын мэдрэгчтэй систем шатахууны зарцуулалтыг бууруулна.',
            en: 'Closed-centre load-sensing systems cut fuel burn without losing cycle speed.',
          },
        },
        {
          title: { mn: 'Бэхжүүлсэн бүтэц', en: 'Reinforced structures' },
          body: {
            mn: 'Сум, бариул, доод тэрэг нь хүнд ачааллын нөхцөлд тохирсон бэхэлгээтэй.',
            en: 'Booms, arms and carbodies specified for severe-duty applications.',
          },
        },
        {
          title: { mn: 'KOMTRAX холболт', en: 'KOMTRAX connectivity' },
          body: {
            mn: 'Машины байршил, ажиллагаа, эвдрэлийн кодыг алсаас хянана.',
            en: 'Remote visibility of location, utilisation and fault codes as standard.',
          },
        },
      ],
    },
    {
      slug: 'trucks',
      art: 'truck',
      name: { mn: 'Өөрөө буулгагч автомашин', en: 'Rigid haul trucks' },
      short: {
        mn: 'EPA Tier 4 Final стандартын хөдөлгүүртэй, өндөр хүчин чадалтай тээврийн машин.',
        en: 'Off-highway trucks with EPA Tier 4 Final certified engines.',
      },
      body: {
        mn: 'Комацугийн өөрөө буулгагч автомашинууд нь нэмэгдсэн хүчин чадал, буурсан шатахууны зарцуулалттай EPA Tier 4 Final гэрчилгээтэй хөдөлгүүрээр тоноглогдсон. Механик болон цахилгаан дамжуулгын хувилбаруудаар нийлүүлэгддэг бөгөөд автомат тээвэрлэлтийн системд бэлэн загварууд байдаг.',
        en: 'Komatsu off-highway trucks are equipped with EPA Tier 4 Final certified engines delivering more horsepower with lower fuel consumption. Available in mechanical and electric drive configurations, including models ready for autonomous haulage.',
      },
      classes: {
        mn: ['Механик дамжуулга — 40–100 тонн', 'Цахилгаан дамжуулга — 150–400 тонн', 'Автомат тээвэрлэлтэд бэлэн загвар'],
        en: ['Mechanical drive — 40–100 t', 'Electric drive — 150–400 t', 'Autonomous-ready platforms'],
      },
      features: [
        {
          title: { mn: 'Tier 4 Final хөдөлгүүр', en: 'Tier 4 Final engines' },
          body: {
            mn: 'Илүү өндөр хүчин чадал, бага шатахууны зарцуулалт, бага ялгаралт.',
            en: 'More horsepower, lower fuel burn and reduced emissions.',
          },
        },
        {
          title: { mn: 'Ачааны хяналт', en: 'Payload management' },
          body: {
            mn: 'Бодит цагийн ачааны хэмжилт нь илүү ачаалал, доод ачааллаас сэргийлнэ.',
            en: 'Real-time payload metering prevents both over- and under-loading.',
          },
        },
        {
          title: { mn: 'Операторын аюулгүй байдал', en: 'Operator safety' },
          body: {
            mn: 'ROPS/FOPS кабин, эргэн тойрны хяналтын камерын систем.',
            en: 'ROPS/FOPS cabs with all-round camera and proximity detection.',
          },
        },
      ],
    },
    {
      slug: 'bulldozers',
      art: 'dozer',
      name: { mn: 'Бульдозер', en: 'Bulldozers' },
      short: {
        mn: 'Технологийн хувьд хамгийн дэвшилтэт, найдвартай бульдозерууд.',
        en: 'The most technologically advanced, durable and reliable dozers.',
      },
      body: {
        mn: 'Комацугийн бульдозерууд нь гидростатик хөтлөгч, ухаалаг ирний удирдлага, бат бөх явах ангиар онцлогддог. iMC суурилуулсан загварууд нь GNSS-д суурилсан автомат ирний удирдлагыг үйлдвэрээс шууд өгдөг.',
        en: 'Komatsu dozers combine hydrostatic drive, intelligent blade control and heavy-duty undercarriage. iMC models bring factory-integrated GNSS blade control straight from the production line.',
      },
      classes: {
        mn: ['Барилгын анги — D39 – D85', 'Уул уурхайн анги — D155 – D475', 'iMC ухаалаг удирдлагатай загвар'],
        en: ['Construction class — D39 – D85', 'Mining class — D155 – D475', 'iMC intelligent machine control models'],
      },
      features: [
        {
          title: { mn: 'Гидростатик хөтлөгч', en: 'Hydrostatic drive' },
          body: {
            mn: 'Жигд эргэлт, нарийн удирдлага, өндөр бүтээмж.',
            en: 'Smooth counter-rotation and precise control at full power.',
          },
        },
        {
          title: { mn: 'iMC автомат ир', en: 'iMC automated blade' },
          body: {
            mn: 'Эхний нэвтрэлтээс эцсийн тэгшилгээ хүртэл автомат удирдлага.',
            en: 'Automated control from first pass to final grade.',
          },
        },
        {
          title: { mn: 'Бат бөх явах анги', en: 'Durable undercarriage' },
          body: {
            mn: 'Элэгдэлд тэсвэртэй эд анги, урт үйлчилгээний интервал.',
            en: 'Wear-resistant components with extended service intervals.',
          },
        },
      ],
    },
    {
      slug: 'wheel-loaders',
      art: 'loader',
      name: { mn: 'Дугуйт ачигч', en: 'Wheel loaders' },
      short: {
        mn: 'Илүү өндөр бүтээмж, бага шатахуун, илүү сайн тав тух.',
        en: 'Higher production, less fuel burn, better comfort and serviceability.',
      },
      body: {
        mn: 'Комацугийн дугуйт ачигчид нь ачилт, тэвэрлэлт, овоолго үүсгэх зэрэг олон төрлийн ажилд тохирно. Хувьсах гидравлик систем, ухаалаг дамжуулга нь нэг тонн материал ачихад зарцуулах шатахууныг мэдэгдэхүйц бууруулдаг.',
        en: 'Komatsu wheel loaders suit loading, load-and-carry and stockpiling duties. Variable hydraulics and intelligent transmissions cut the fuel used per tonne moved.',
      },
      classes: {
        mn: ['Компакт анги — WA200 – WA320', 'Үйлдвэрлэлийн анги — WA380 – WA600', 'Уул уурхайн анги — WA700 – WA1200'],
        en: ['Compact class — WA200 – WA320', 'Production class — WA380 – WA600', 'Mining class — WA700 – WA1200'],
      },
      features: [
        {
          title: { mn: 'Тоннд ногдох шатахуун', en: 'Fuel per tonne' },
          body: {
            mn: 'Хөдөлгүүр, дамжуулгын нэгдсэн удирдлага өгөөжийг нэмэгдүүлнэ.',
            en: 'Integrated engine and drivetrain control raises tonnes per litre.',
          },
        },
        {
          title: { mn: 'Ачааны жинлүүр', en: 'Onboard weighing' },
          body: {
            mn: 'Ачилт бүрийг хэмжиж, машины ачааллыг оновчтой болгоно.',
            en: 'Every bucket measured so haul trucks leave correctly loaded.',
          },
        },
        {
          title: { mn: 'Үйлчилгээний хялбар байдал', en: 'Serviceability' },
          body: {
            mn: 'Газраас хүрэх засварын цэгүүд, өдөр тутмын шалгалт хурдан.',
            en: 'Ground-level service points make daily checks fast.',
          },
        },
      ],
    },
    {
      slug: 'motor-graders',
      art: 'grader',
      name: { mn: 'Автогрейдер', en: 'Motor graders' },
      short: {
        mn: 'Хөнгөн удирдлагатай хөшүүрэг, илүү өргөн, тав тухтай кабин.',
        en: 'Low-effort control levers with a larger, more comfortable cab.',
      },
      body: {
        mn: 'Шинэ үеийн автогрейдерууд нь хөнгөн удирдлагатай хөшүүрэг, жолооны хүрд болон удирдлагын хөшүүргийн хосолсон систем, илүү өргөн харагдац бүхий кабинаар тоноглогдсон. Уурхайн зам засвар, барилгын талбайн тэгшилгээнд өндөр нарийвчлалыг өгнө.',
        en: 'The current generation combines new low-effort control levers with both a steering wheel and steering lever, plus a larger, more comfortable cab with improved sightlines — precision for haul road maintenance and site grading alike.',
      },
      classes: {
        mn: ['GD535 – GD675 барилгын анги', 'GD705 – GD955 уурхайн зам засварын анги', 'iMC автомат тэгшилгээтэй загвар'],
        en: ['GD535 – GD675 construction class', 'GD705 – GD955 haul road class', 'iMC automated grading models'],
      },
      features: [
        {
          title: { mn: 'Хос удирдлага', en: 'Dual controls' },
          body: {
            mn: 'Жолооны хүрд болон хөшүүргийн аль алиныг сонгон ажиллана.',
            en: 'Operators choose between steering wheel and joystick control.',
          },
        },
        {
          title: { mn: 'Зам засварын бүтээмж', en: 'Haul road productivity' },
          body: {
            mn: 'Жигд зам нь дугуйны элэгдэл, шатахууны зарцуулалтыг бууруулна.',
            en: 'Smoother roads mean lower tyre wear and truck fuel burn.',
          },
        },
        {
          title: { mn: 'Харагдац', en: 'Visibility' },
          body: {
            mn: 'Ирний бүсэд саадгүй харагдац, ажлын аюулгүй байдал сайжирна.',
            en: 'Unobstructed sightlines to the blade improve working safety.',
          },
        },
      ],
    },
    {
      slug: 'articulated-trucks',
      art: 'adt',
      name: { mn: 'Үе холбоост автосамосвал', en: 'Articulated trucks' },
      short: {
        mn: 'Дүүжин, дамжуулгын шинэлэг технологиор тэргүүлэгч.',
        en: 'Leading the way in innovative suspension and transmission technology.',
      },
      body: {
        mn: 'Үе холбоост автосамосвалууд нь зөөлөн, хэвгий, нойтон газарт ажиллах чадвараараа онцлог. Шинэлэг дүүжин, дамжуулгын технологи нь эвгүй нөхцөлд ч тогтвортой хурд, ачаа хамгаалалтыг өгдөг.',
        en: 'Articulated trucks are built for soft, steep and wet ground. Innovative suspension and transmission technology holds cycle speed and protects the payload where rigid trucks cannot go.',
      },
      classes: {
        mn: ['HM300 — 28 тонн', 'HM400 — 40 тонн', 'Ус цацагч, түлш тээвэрлэх тохиргоо'],
        en: ['HM300 — 28 t', 'HM400 — 40 t', 'Water tank and fuel/lube configurations'],
      },
      features: [
        {
          title: { mn: 'Бүх дугуйн хөтлөгч', en: 'All-wheel drive' },
          body: {
            mn: 'Нойтон, зөөлөн газарт найдвартай гүйцэтгэл.',
            en: 'Dependable traction on wet and soft underfoot conditions.',
          },
        },
        {
          title: { mn: 'Хөшүүн дүүжин', en: 'Hydropneumatic suspension' },
          body: {
            mn: 'Ачаа болон машины бүтцэд үзүүлэх ачааллыг бууруулна.',
            en: 'Reduces shock loading on both payload and structure.',
          },
        },
        {
          title: { mn: 'Хурдны автомат сонголт', en: 'Automatic gear selection' },
          body: {
            mn: 'Хэвгий газарт тогтвортой хурд, аюулгүй уруудалт.',
            en: 'Consistent speed uphill and controlled descent downhill.',
          },
        },
      ],
    },
    {
      slug: 'drills',
      art: 'drill',
      name: { mn: 'Өрөмдлөгийн машин', en: 'Drills' },
      short: {
        mn: 'Уул уурхай, барилгын өрөмдлөгийн бүрэн шийдэл.',
        en: 'Drilling solutions for mining and construction applications.',
      },
      body: {
        mn: 'Тэсэлгээний нүх өрөмдөх эргэлтэт болон дээд алхлагч өрөмдлөгийн машинууд нь өндөр нарийвчлалтай нүх байрлуулалт, автомат өрөмдлөгийн мөчлөг, тоос дарах системээр тоноглогдсон.',
        en: 'Rotary and down-the-hole blasthole drills with high-accuracy hole positioning, automated drilling cycles and dust suppression systems.',
      },
      classes: {
        mn: ['ZR эргэлтэт цуврал', 'Дээд алхлагч өрөмдлөгийн машин', 'Автомат өрөмдлөгт бэлэн загвар'],
        en: ['ZR rotary series', 'Down-the-hole drill series', 'Autonomous-drilling-ready platforms'],
      },
      features: [
        {
          title: { mn: 'Нүхний нарийвчлал', en: 'Hole accuracy' },
          body: {
            mn: 'GNSS байрлуулалт нь тэсэлгээний үр дүнг сайжруулна.',
            en: 'GNSS positioning improves fragmentation and blast outcomes.',
          },
        },
        {
          title: { mn: 'Тоос дарах систем', en: 'Dust suppression' },
          body: {
            mn: 'Ажлын орчны эрүүл ахуйг хангах хуурай болон нойтон систем.',
            en: 'Dry and wet systems protect the working environment.',
          },
        },
        {
          title: { mn: 'Автомат мөчлөг', en: 'Automated cycles' },
          body: {
            mn: 'Ээлж хоорондын жигд гүйцэтгэл, оператороос хамаарал бага.',
            en: 'Consistent performance shift to shift, less operator dependency.',
          },
        },
      ],
    },
    {
      slug: 'electric-rope-shovels',
      art: 'shovel',
      name: { mn: 'Цахилгаан утаст экскаватор', en: 'Electric rope shovels' },
      short: {
        mn: 'Их хэмжээний материал ачих уул уурхайн том оврын тоног төхөөрөмж.',
        en: 'Large-capacity mining machines for high-volume material handling.',
      },
      body: {
        mn: 'Цахилгаан утаст экскаваторууд нь хамгийн өндөр бүтээмжтэй ачилтын шийдэл бөгөөд нэг тонн материалд ногдох зардлыг эрс бууруулдаг. Тасралтгүй цахилгаан тэжээл нь шатахууны зардал, ялгаралыг бүрэн арилгана.',
        en: 'Electric rope shovels deliver the lowest cost per tonne in high-volume loading. Continuous electric power removes both fuel cost and engine emissions from the loading fleet.',
      },
      classes: {
        mn: ['Ковшны багтаамж 30 – 80 м³', 'Уурхайн тэжээлийн шугамд холбогдоно', 'Алсын оношилгооны системтэй'],
        en: ['Dipper capacities 30 – 80 m³', 'Connects to mine electrical distribution', 'Remote diagnostics as standard'],
      },
      features: [
        {
          title: { mn: 'Тоннд ногдох хамгийн бага зардал', en: 'Lowest cost per tonne' },
          body: {
            mn: 'Их хэмжээний ачилтад хамгийн үр ашигтай шийдэл.',
            en: 'The most efficient option in high-volume loading duty.',
          },
        },
        {
          title: { mn: 'Ялгаралгүй ачилт', en: 'Zero tailpipe emissions' },
          body: {
            mn: 'Цахилгаан тэжээл нь шатахууны хэрэглээг бүрэн орлоно.',
            en: 'Electric power removes diesel from the loading tool entirely.',
          },
        },
        {
          title: { mn: 'Алсын оношилгоо', en: 'Remote diagnostics' },
          body: {
            mn: 'Тасралтгүй хяналт нь төлөвлөгөөт засварыг боломжтой болгоно.',
            en: 'Continuous monitoring turns breakdowns into planned work.',
          },
        },
      ],
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const services = {
  hero: {
    eyebrow: { mn: 'Засвар үйлчилгээ', en: 'Service' },
    title: { mn: 'Тоног төхөөрөмжөө ажиллагаанд байлгах баг', en: 'The team that keeps your fleet running' },
    body: {
      mn: 'Бидний зорилго бол үйлчлүүлэгчийнхээ бүтээмж, гүйцэтгэлийн чанарыг нэмэгдүүлэх дэвшилтэт технологийн бүтээгдэхүүн, найдвартай үйлчилгээг хүргэх явдал юм. Салбартаа үлгэр жишээ компани байж, үйлчлүүлэгч бүрийн онцлог хэрэгцээнд тохирсон захиалгат шийдлийг санал болгохыг эрмэлздэг.',
      en: 'Our goal is to provide advanced technology products and reliable services that increase the productivity and performance quality of our clients. We strive to be an exemplary company in our industry, offering custom solutions tailored to each client’s individual needs.',
    },
  },
  stats: [
    { value: '300+', label: { mn: 'Эд ангийн сэргээн засвар / жил', en: 'Component rebuilds per year' } },
    { value: '50+', label: { mn: 'Машины угсралт / жил', en: 'Machine assemblies per year' } },
    { value: '200+', label: { mn: 'Талбайн дуудлагын үйлчилгээ / жил', en: 'On-call field services per year' } },
  ],
  items: [
    {
      id: 'component-rebuild',
      art: 'gear',
      title: { mn: 'Эд ангийн сэргээн засвар', en: 'Component rebuild' },
      body: {
        mn: 'Хөдөлгүүр, дамжуулга, эцсийн хөтлөгч, гидравлик насос болон цилиндрийг үйлдвэрийн стандарт, зөвшөөрөгдсөн хэмжээсийн дагуу бүрэн сэргээн засварладаг. Сэргээн засварласан эд анги бүр туршилтын тавцан дээр ачааллын горимд шалгагдаж, баталгаа олгогддог.',
        en: 'Engines, transmissions, final drives, hydraulic pumps and cylinders are stripped, inspected and rebuilt to factory specification and tolerance. Every rebuilt component is load-tested on the bench before it leaves the shop, and carries a warranty.',
      },
      bullets: [
        { mn: 'Үйлдвэрийн зөвшөөрөгдсөн хэмжээс, процедур', en: 'Factory tolerances and OEM procedures' },
        { mn: 'Туршилтын тавцан дээрх ачааллын шалгалт', en: 'Bench load-testing before release' },
        { mn: 'Солилцооны нөөц эд ангийн сан', en: 'Exchange component pool to cut downtime' },
        { mn: 'Баталгаат хугацаа, гүйцэтгэлийн тайлан', en: 'Warranty coverage and full test reporting' },
      ],
    },
    {
      id: 'welding',
      art: 'spark',
      title: { mn: 'Гагнуур, токарийн цех', en: 'Welding & machine shop' },
      body: {
        mn: 'Гагнуурын гэрчилгээтэй мэргэжилтнүүд ковш, гулгуур, рам зэрэг бүтцийн эд ангийн сэргээн засварыг гүйцэтгэнэ. CNC болон уламжлалт токарийн тоног төхөөрөмж нь эд ангийн үйлдвэрлэл, сэргээлтийг дотооддоо гүйцэтгэх боломжийг олгодог.',
        en: 'Certified welders repair and rebuild structural components — buckets, frames, booms and wear packages. CNC and conventional machining lets us manufacture and reclaim parts in country rather than waiting on imports.',
      },
      bullets: [
        { mn: 'Гэрчилгээтэй гагнуурчид, гагнуурын процедурын тодорхойлолт', en: 'Certified welders working to qualified procedures' },
        { mn: 'Ковш, рам, сумны бүтцийн сэргээлт', en: 'Bucket, frame and boom structural repair' },
        { mn: 'CNC болон уламжлалт токарийн боловсруулалт', en: 'CNC and conventional machining' },
        { mn: 'Элэгдлээс хамгаалах наалт, хатуу гагнуур', en: 'Wear packages and hard-facing' },
      ],
    },
    {
      id: 'mining',
      art: 'wrench',
      title: { mn: 'Уул уурхайн тоног төхөөрөмжийн засвар', en: 'Mining equipment service' },
      body: {
        mn: 'Уурхайн талбар дээр байнга ажиллах суурин баг, хөдөлгөөнт засварын машин, шатахуун тосолгооны үйлчилгээний нэгжүүд. Төлөвлөгөөт үйлчилгээ, гэнэтийн эвдрэлийн засвар, том оврын машины угсралт, шилжүүлэлтийг бүрэн гүйцэтгэнэ.',
        en: 'Permanent site-based crews, mobile service trucks and lube units. We cover planned maintenance, breakdown response, and the assembly and relocation of large mining machines.',
      },
      bullets: [
        { mn: 'Уурхайн талбар дээрх суурин баг', en: 'Resident crews at customer sites' },
        { mn: 'Хөдөлгөөнт засвар, тосолгооны машин', en: 'Mobile service and lube trucks' },
        { mn: 'Том оврын машины угсралт, шилжүүлэлт', en: 'Large machine assembly and relocation' },
        { mn: 'Төлөвлөгөөт үйлчилгээний гэрээ (MARC)', en: 'Maintenance and repair contracts (MARC)' },
      ],
    },
    {
      id: 'support',
      art: 'signal',
      title: { mn: 'Техникийн дэмжлэг', en: 'Technical support' },
      body: {
        mn: 'Комацугийн үйлдвэрийн техникийн мэдээллийн санд шууд холбогдсон инженерүүд оношилгоо, эвдрэлийн шалтгааны шинжилгээ, оператор ба техникчийн сургалтыг гүйцэтгэдэг. Тосны шинжилгээ, телематикийн өгөгдөлд суурилсан урьдчилан сэргийлэх зөвлөмж өгнө.',
        en: 'Engineers with direct access to Komatsu factory technical resources handle diagnostics, root-cause failure analysis and training for operators and technicians. Oil sampling and telematics data drive predictive maintenance recommendations.',
      },
      bullets: [
        { mn: 'Оношилгоо, эвдрэлийн шалтгааны шинжилгээ', en: 'Diagnostics and root-cause failure analysis' },
        { mn: 'Тосны шинжилгээний хөтөлбөр', en: 'Scheduled oil sampling programme' },
        { mn: 'Оператор, техникчийн сургалт', en: 'Operator and technician training' },
        { mn: 'Үйлдвэрийн техникийн мэдээллийн сан', en: 'Direct line to Komatsu factory support' },
      ],
    },
  ],
  process: {
    eyebrow: { mn: 'Хэрхэн ажилладаг вэ', en: 'How it works' },
    title: { mn: 'Дуудлагаас ажиллагаанд буцах хүртэл', en: 'From call-out to back in production' },
    steps: [
      {
        title: { mn: 'Дуудлага, оношилгоо', en: 'Call-out and diagnosis' },
        body: { mn: 'Дуудлагыг хүлээн авч, алсын оношилгоо, телематикийн өгөгдлөөр шалтгааныг тодорхойлно.', en: 'We take the call and use remote diagnostics and telematics data to identify the cause.' },
      },
      {
        title: { mn: 'Ажлын хамрах хүрээ, санал', en: 'Scope and quote' },
        body: { mn: 'Ажлын хэмжээ, шаардагдах сэлбэг, хугацаа, өртгийг тодорхой бичгээр өгнө.', en: 'A written scope with parts, timeline and cost — no surprises later.' },
      },
      {
        title: { mn: 'Гүйцэтгэл', en: 'Execution' },
        body: { mn: 'Цехэд эсвэл талбай дээр гүйцэтгэж, явцын мэдээллийг тогтмол хүргэнэ.', en: 'Work is done in the shop or on site, with regular progress updates.' },
      },
      {
        title: { mn: 'Шалгалт, хүлээлгэн өгөх', en: 'Testing and handover' },
        body: { mn: 'Ачааллын шалгалт, тайлан, дараагийн үйлчилгээний зөвлөмжтэйгээр хүлээлгэн өгнө.', en: 'Load-tested, documented, and handed back with a forward maintenance plan.' },
      },
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Parts                                                               */
/* ------------------------------------------------------------------ */

export const parts = {
  hero: {
    eyebrow: { mn: 'Сэлбэг, бүтээгдэхүүн', en: 'Parts & products' },
    title: { mn: 'Машиныхаа бүх хэсэгт зориулсан хангамж', en: 'Support for every area of your equipment' },
    body: {
      mn: 'Хүчний дамжуулга, гидравлик систем, гэрэлтүүлэг, операторын орчин, явах анги, цахилгаан систем, хөргөлтийн систем зэрэг машины бүх хэсэгт зориулсан сэлбэг хангамжийг бид хариуцна.',
      en: 'We provide support for all areas of your equipment, including powertrain, hydraulic systems, lighting, operator environment, undercarriage, electrical systems, cooling systems and more.',
    },
  },
  items: [
    {
      id: 'get',
      art: 'tooth',
      title: { mn: 'Хөрсөнд түшилцэх эд анги (G.E.T.)', en: 'G.E.T. & wear parts' },
      body: {
        mn: 'Шүд, хусуур, элэгдлээс хамгаалах хавтан зэрэг хөрсөнд шууд түшилцэх эд ангиуд. Hensley, Black Cat зэрэг брэндийн бүтээгдэхүүнийг ажлын нөхцөлд тохируулан сонгож өгнө.',
        en: 'Teeth, adapters, cutting edges and wear protection that meet the ground. We match Hensley and Black Cat products to your actual ground conditions, not to a catalogue default.',
      },
      brands: ['Hensley', 'Black Cat'],
    },
    {
      id: 'fire',
      art: 'flame',
      title: { mn: 'Гал унтраах систем', en: 'Fire suppression systems' },
      body: {
        mn: 'FSI брэндийн автомат гал унтраах системийг суурилуулах, шалгах, засварлах бүрэн үйлчилгээ. Уурхайн аюулгүй байдлын шаардлагад нийцсэн баталгаажуулалттай.',
        en: 'Supply, installation, inspection and servicing of FSI automatic fire suppression systems, certified to mine-site safety requirements.',
      },
      brands: ['FSI'],
    },
    {
      id: 'attachments',
      art: 'attach',
      title: { mn: 'Нэмэлт тоноглол', en: 'Attachments' },
      body: {
        mn: 'Ковш, гидравлик алх, шахагч, тусгай зориулалтын тоноглол. Машины анги, ажлын төрөлд тохирсон тохируулга.',
        en: 'Buckets, hydraulic hammers, compactors and purpose-built tooling, specified to the machine class and the job.',
      },
      brands: ['Komatsu', 'Patria'],
    },
    {
      id: 'undercarriage',
      art: 'track',
      title: { mn: 'Явах анги', en: 'Undercarriage' },
      body: {
        mn: 'Гинж, гулгуур, дэмжих дугуй, хөтлөгч од — Berco болон Комацугийн эх сэлбэг. Элэгдлийн хэмжилтэд суурилсан төлөвлөгөөт солилтын зөвлөгөө.',
        en: 'Chains, rollers, idlers and sprockets from Berco and Komatsu. We measure wear and plan replacement instead of reacting to failure.',
      },
      brands: ['Berco', 'Komatsu'],
    },
    {
      id: 'oil',
      art: 'drop',
      title: { mn: 'Тос, тосолгооны материал', en: 'Oil & lubricants' },
      body: {
        mn: 'Комацугийн үйлдвэрийн зөвлөмжид нийцсэн хөдөлгүүр, гидравлик, дамжуулгын тос. Монголын хатуу ширүүн уур амьсгалд тохирсон зуны болон өвлийн зэрэглэл.',
        en: 'Engine, hydraulic and transmission oils to Komatsu factory specification, in summer and winter grades chosen for Mongolia’s temperature range.',
      },
      brands: ['Komatsu Genuine Oil'],
    },
  ],
  logistics: {
    eyebrow: { mn: 'Хангамжийн сүлжээ', en: 'Supply chain' },
    title: { mn: 'Сэлбэг хүлээх нь ажил зогсохтой адил', en: 'Waiting for a part is the same as stopping work' },
    points: [
      {
        title: { mn: 'Дотоодын нөөц', en: 'In-country stock' },
        body: { mn: 'Хамгийн эрэлттэй сэлбэгийг Улаанбаатарын агуулахад байнга бэлэн байлгана.', en: 'High-demand parts held in Ulaanbaatar and released same day.' },
      },
      {
        title: { mn: 'Яаралтай захиалга', en: 'Emergency orders' },
        body: { mn: 'Комацугийн бүсийн агуулахаас яаралтай нийлүүлэлтийн суваг.', en: 'Direct emergency channel into Komatsu regional distribution.' },
      },
      {
        title: { mn: 'Талбайд хүргэлт', en: 'Site delivery' },
        body: { mn: 'Уурхайн талбар хүртэл шууд хүргэлтийн зохион байгуулалт.', en: 'Coordinated delivery all the way to the mine site.' },
      },
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Technology                                                          */
/* ------------------------------------------------------------------ */

export const technology = {
  hero: {
    eyebrow: { mn: 'Ухаалаг технологи', en: 'Smart technology' },
    title: { mn: 'Өгөгдөл нь машины нэгэн адил бүтээмжийн хэрэгсэл', en: 'Data is production equipment too' },
    body: {
      mn: 'Мөргөлдөөнөөс сэргийлэх систем, телематик, дэвшилтэт автомат тээвэрлэлтийн шийдэл. Үйлдвэрээс суурилуулсан болон нэмэлтээр суулгах хувилбаруудаар нийлүүлнэ.',
      en: 'Collision avoidance, telematics and advanced autonomous haulage — available as factory-integrated systems or bolt-on aftermarket technology.',
    },
  },
  items: [
    {
      id: 'smart-mining',
      art: 'network',
      title: { mn: 'Ухаалаг уул уурхай', en: 'Smart Mining' },
      body: {
        mn: 'Уурхайн флотын удирдлагын систем нь ачилт, тээвэрлэлт, өрөмдлөгийн мөчлөг бүрийг бодит цагт хянаж, машины хуваарилалтыг оновчтой болгодог. Мөргөлдөөнөөс сэргийлэх систем, ойртолтын мэдрэгч нь талбайн аюулгүй байдлыг мэдэгдэхүйц сайжруулна.',
        en: 'Fleet management systems track every loading, hauling and drilling cycle in real time and optimise machine allocation. Collision avoidance and proximity detection materially raise site safety.',
      },
      bullets: [
        { mn: 'Флотын удирдлага, мөчлөгийн хяналт', en: 'Fleet management and cycle monitoring' },
        { mn: 'Мөргөлдөөнөөс сэргийлэх, ойртолтын мэдрэгч', en: 'Collision avoidance and proximity detection' },
        { mn: 'Автомат тээвэрлэлтийн системд шилжих зам', en: 'A staged path to autonomous haulage' },
        { mn: 'Оператор ядаргааны хяналт', en: 'Operator fatigue monitoring' },
      ],
    },
    {
      id: 'smart-construction',
      art: 'layers',
      title: { mn: 'Ухаалаг барилга', en: 'Smart Construction' },
      body: {
        mn: 'iMC ухаалаг машины удирдлага нь 3D загварыг шууд машин руу дамжуулж, эхний нэвтрэлтээс эцсийн тэгшилгээ хүртэл автомат ажиллагааг хангана. Дрон болон талбайн хэмжилтийн өгөгдөлтэй хослуулснаар ажлын явцыг өдөр тутам хэмжих боломжтой.',
        en: 'iMC intelligent machine control loads the 3D design straight into the machine and automates from first pass to final grade. Combined with drone survey data, progress can be measured daily rather than monthly.',
      },
      bullets: [
        { mn: 'iMC — үйлдвэрээс суурилуулсан машины удирдлага', en: 'iMC factory-integrated machine control' },
        { mn: '3D загвар, дроны хэмжилтийн интеграц', en: '3D design and drone survey integration' },
        { mn: 'Ажлын явцын өдөр тутмын хэмжилт', en: 'Daily earthworks progress measurement' },
        { mn: 'Дахин ажиллах, хэт малтахаас сэргийлэх', en: 'Less rework and over-excavation' },
      ],
    },
    {
      id: 'telematics',
      art: 'pulse',
      title: { mn: 'Телематик — KOMTRAX', en: 'Telematics — KOMTRAX' },
      body: {
        mn: 'KOMTRAX систем нь машин бүрийн байршил, ажилласан цаг, шатахууны зарцуулалт, эвдрэлийн кодыг алсаас хянах боломжийг олгоно. Энэ өгөгдөл дээр суурилан үйлчилгээний хуваарь, машины ашиглалтыг оновчтой төлөвлөнө.',
        en: 'KOMTRAX gives remote visibility of location, hours, fuel burn and fault codes for every connected machine — the basis for planning service intervals and improving utilisation.',
      },
      bullets: [
        { mn: 'Байршил, ашиглалт, шатахууны хяналт', en: 'Location, utilisation and fuel monitoring' },
        { mn: 'Эвдрэлийн кодын анхааруулга', en: 'Fault code alerting' },
        { mn: 'Үйлчилгээний интервалын төлөвлөлт', en: 'Service interval planning' },
        { mn: 'Флотын гүйцэтгэлийн тайлан', en: 'Fleet performance reporting' },
      ],
    },
  ],
  outcomes: {
    title: { mn: 'Хэмжигдэх үр дүн', en: 'Measurable outcomes' },
    items: [
      { value: '↓', label: { mn: 'Тоннд ногдох шатахууны зарцуулалт', en: 'Fuel burn per tonne moved' } },
      { value: '↑', label: { mn: 'Машины ашиглалтын хувь', en: 'Machine utilisation rate' } },
      { value: '↓', label: { mn: 'Төлөвлөгдөөгүй зогсолт', en: 'Unplanned downtime' } },
      { value: '↑', label: { mn: 'Талбайн аюулгүй байдал', en: 'Site safety performance' } },
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Careers                                                             */
/* ------------------------------------------------------------------ */

export const careers = {
  hero: {
    eyebrow: { mn: 'Ажил мэргэжил', en: 'Careers' },
    title: { mn: 'Монголын хамгийн том машинуудыг ажиллуулж сур', en: 'Build a career on Mongolia’s biggest machines' },
    body: {
      mn: 'Трансвест Монголиа нь ажилтнууддаа эерэг, эрүүл, аюулгүй, харилцан хүндэтгэлтэй ажлын орчныг бүрдүүлэхийг зорьдог.',
      en: 'Transwest Mongolia aims to create a positive, healthy, safe and mutually respectful workplace for every employee.',
    },
  },
  why: {
    eyebrow: { mn: 'Яагаад Трансвест гэж', en: 'Why Transwest' },
    title: { mn: 'Ажилтандаа хөрөнгө оруулдаг компани', en: 'A company that invests in its people' },
    items: [
      {
        title: { mn: 'Олон улсын сургалт', en: 'International training' },
        body: { mn: 'Комацугийн үйлдвэрийн сургалтын хөтөлбөр, гадаад дахь дадлага.', en: 'Komatsu factory training programmes and overseas placements.' },
      },
      {
        title: { mn: 'Тодорхой карьерын шат', en: 'A defined career ladder' },
        body: { mn: 'Техникчээс ахлах инженер хүртэлх тодорхой ур чадварын шатлал.', en: 'A clear technical grade structure from apprentice to lead engineer.' },
      },
      {
        title: { mn: 'Аюулгүй ажлын орчин', en: 'A safe workplace' },
        body: { mn: '“Аюулгүй байдал бол сонголт” зарчмыг өдөр тутамд хэрэгжүүлдэг.', en: '“Safe by choice” is a daily practice, not a poster.' },
      },
      {
        title: { mn: 'Хүлээн зөвшөөрөгдсөн ажил олгогч', en: 'A recognised employer' },
        body: { mn: 'Great Place to Work Gold гэрчилгээ, ТОП-100 аж ахуйн нэгж.', en: 'Great Place to Work Gold certified and a TOP 100 Mongolian enterprise.' },
      },
    ],
  },
  apprentice: {
    eyebrow: { mn: 'Дадлагажигч ажилтны хөтөлбөр', en: 'Apprenticeship programme' },
    title: { mn: 'Мэргэжлийн замаа зөв эхлүүлэх боломж', en: 'An opportunity to start your career the right way' },
    body: {
      mn: 'Трансвест Монголиа 2017 оноос эхлэн цалинтай дадлагажигч ажилтны хөтөлбөрөө амжилттай хэрэгжүүлж байна. Хөтөлбөр нь олон улсад хүлээн зөвшөөрөгдсөн техникийн мэргэжлийн сургалтын хөтөлбөр болон салбарын мэргэжилтнүүдийн туршлагад тулгуурладаг.',
      en: 'Transwest Mongolia has successfully run its paid apprenticeship programme since 2017, built on internationally recognised technical curricula and the experience of industry specialists.',
    },
    bullets: [
      { mn: 'Онолын мэдлэгийг ажлын байран дээрх дадлагатай хослуулсан сургалт', en: 'On-the-job training that pairs theory with practical work' },
      { mn: 'Мэргэжлийн ур чадвар, ажлын цагийн төлөвлөлтийн хөгжил', en: 'Development of trade skills and work planning discipline' },
      { mn: 'Англи хэлний түвшинг ахиулах хөтөлбөр', en: 'Structured English language improvement' },
      { mn: 'Хөтөлбөр төгсөгчдөд ажлын байрны боломж', en: 'A route into a permanent role on completion' },
    ],
  },
  process: {
    eyebrow: { mn: 'Сонгон шалгаруулалт', en: 'Recruitment process' },
    title: { mn: 'Таван үе шаттай, ил тод сонгон шалгаруулалт', en: 'A transparent five-stage process' },
    steps: [
      { title: { mn: 'Анкет илгээх', en: 'Application' }, body: { mn: 'Нээлттэй ажлын байрны зарыг харж, анкетаа илгээнэ.', en: 'Review open postings and submit your application.' } },
      { title: { mn: 'Эхний ярилцлага', en: 'First interview' }, body: { mn: 'Хүний нөөцийн багтай танилцах ярилцлага.', en: 'An introductory conversation with the HR team.' } },
      { title: { mn: 'Мэргэжлийн ярилцлага', en: 'Technical interview' }, body: { mn: 'Холбогдох хэлтсийн удирдлагатай мэргэжлийн ярилцлага.', en: 'A technical discussion with the hiring department.' } },
      { title: { mn: 'Тодорхойлолт, шалгалт', en: 'References and assessment' }, body: { mn: 'Тодорхойлолт шалгах, шаардлагатай бол ур чадварын шалгалт.', en: 'Reference checks and, where needed, a skills assessment.' } },
      { title: { mn: 'Шийдвэр мэдэгдэх', en: 'Decision' }, body: { mn: 'Эцсийн шийдвэрийг нэр дэвшигч бүрт мэдэгдэнэ.', en: 'Every candidate is notified of the final decision.' } },
    ],
  },
  openings: {
    eyebrow: { mn: 'Нээлттэй ажлын байр', en: 'Open positions' },
    title: { mn: 'Одоогийн нээлттэй байрууд', en: 'Currently recruiting' },
    note: {
      mn: 'Анкетаа careers@transwest.mn хаягаар илгээнэ үү. Тохирох байр олдохгүй байвал ерөнхий анкетаа илгээж болно.',
      en: 'Send your application to careers@transwest.mn. If nothing fits, a general application is always welcome.',
    },
    list: [
      {
        title: { mn: 'Хүнд машин механизмын техникч', en: 'Heavy equipment technician' },
        location: { mn: 'Өмнөговь — уурхайн талбар', en: 'Umnugovi — mine site' },
        type: { mn: 'Бүтэн цагийн, ээлжийн', en: 'Full time, roster' },
      },
      {
        title: { mn: 'Гидравликийн инженер', en: 'Hydraulics engineer' },
        location: { mn: 'Улаанбаатар — төв цех', en: 'Ulaanbaatar — central workshop' },
        type: { mn: 'Бүтэн цагийн', en: 'Full time' },
      },
      {
        title: { mn: 'Сэлбэгийн зөвлөх', en: 'Parts advisor' },
        location: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
        type: { mn: 'Бүтэн цагийн', en: 'Full time' },
      },
      {
        title: { mn: 'Дадлагажигч техникч', en: 'Apprentice technician' },
        location: { mn: 'Улаанбаатар', en: 'Ulaanbaatar' },
        type: { mn: 'Хөтөлбөр — 24 сар', en: 'Programme — 24 months' },
      },
    ],
    apply: { mn: 'Анкет илгээх', en: 'Apply now' },
  },
}

/* ------------------------------------------------------------------ */
/* News                                                                */
/* ------------------------------------------------------------------ */

export const news = {
  hero: {
    eyebrow: { mn: 'Мэдээ, мэдээлэл', en: 'News & resources' },
    title: { mn: 'Компанийн мэдээ, салбарын мэдээлэл', en: 'Company news and industry updates' },
    body: {
      mn: 'Шинэ бүтээгдэхүүн, төслийн мэдээ, компанийн үйл явдал болон салбарын чиг хандлагын талаарх мэдээллүүд.',
      en: 'Product launches, project updates, company events and what is changing in the industry.',
    },
  },
  categories: [
    { id: 'all', label: { mn: 'Бүгд', en: 'All' } },
    { id: 'company', label: { mn: 'Компани', en: 'Company' } },
    { id: 'product', label: { mn: 'Бүтээгдэхүүн', en: 'Product' } },
    { id: 'community', label: { mn: 'Нийгэм', en: 'Community' } },
  ],
  items: [
    {
      id: 'top-100',
      cat: 'company',
      date: '2020-11-18',
      title: {
        mn: 'Трансвест Монголиа “Монголын ТОП-100 аж ахуйн нэгж”-ээр шалгарлаа',
        en: 'Transwest Mongolia recognised among the “TOP 100 Enterprises of Mongolia”',
      },
      excerpt: {
        mn: 'Монголын Үндэсний Худалдаа Аж Үйлдвэрийн Танхимаас жил бүр зохион байгуулдаг шалгаруулалтад Трансвест Монголиа ХХК шалгарч, салбартаа гүйцэтгэсэн үүргээ дахин баталгаажууллаа.',
        en: 'Transwest Mongolia LLC was named among the country’s TOP 100 enterprises in the annual ranking by the Mongolian National Chamber of Commerce and Industry.',
      },
    },
    {
      id: 'imc-dozer',
      cat: 'product',
      date: '2024-05-22',
      title: {
        mn: 'iMC ухаалаг удирдлагатай бульдозер Монголын зах зээлд',
        en: 'iMC intelligent machine control dozers arrive in Mongolia',
      },
      excerpt: {
        mn: 'Үйлдвэрээс суурилуулсан GNSS ирний автомат удирдлагатай D61PXi загвар барилга, дэд бүтцийн төслүүдэд нэвтэрч эхэллээ.',
        en: 'The D61PXi, with factory-integrated GNSS blade control, is now working on construction and infrastructure projects across the country.',
      },
    },
    {
      id: 'apprentice-intake',
      cat: 'community',
      date: '2025-03-04',
      title: {
        mn: 'Дадлагажигч ажилтны хөтөлбөрийн шинэ элсэлт эхэллээ',
        en: 'New apprenticeship intake opens',
      },
      excerpt: {
        mn: '2017 оноос хойш үргэлжилж буй цалинтай дадлагажигч хөтөлбөрт техникийн мэргэжлийн сургуулийн төгсөгчдийг урьж байна.',
        en: 'Applications are open for the paid apprenticeship programme, running continuously since 2017, for technical school graduates.',
      },
    },
    {
      id: 'component-shop',
      cat: 'company',
      date: '2025-09-16',
      title: {
        mn: 'Эд ангийн сэргээн засварын цехийн хүчин чадал нэмэгдлээ',
        en: 'Component rebuild capacity expanded',
      },
      excerpt: {
        mn: 'Шинэ туршилтын тавцан, хэмжилтийн тоног төхөөрөмж нэмснээр жилд сэргээн засварлах эд ангийн тоо мэдэгдэхүйц өслөө.',
        en: 'New test benches and metrology equipment have lifted the number of components rebuilt in country each year.',
      },
    },
    {
      id: 'safety-award',
      cat: 'company',
      date: '2026-02-10',
      title: {
        mn: 'ХАБЭА-н гүйцэтгэлийн үзүүлэлт дээд амжилтад хүрлээ',
        en: 'Best-ever OHSE performance recorded',
      },
      excerpt: {
        mn: 'Тайлант хугацаанд бүртгэгдсэн тохиолдлын давтамж түүхэн доод түвшинд хүрч, аюулгүй ажиллагааны соёл бэхжлээ.',
        en: 'Recordable incident frequency reached a historic low across all sites during the reporting period.',
      },
    },
    {
      id: 'smart-mining-rollout',
      cat: 'product',
      date: '2026-06-01',
      title: {
        mn: 'Уурхайн флотын удирдлагын систем шинэ талбарт нэвтэрлээ',
        en: 'Fleet management system goes live at a new site',
      },
      excerpt: {
        mn: 'Бодит цагийн ачилт, тээвэрлэлтийн хяналтын систем нэвтэрснээр машины ашиглалтын хувь эхний улиралд мэдэгдэхүйц сайжирсан.',
        en: 'Real-time load and haul monitoring lifted machine utilisation measurably in the first quarter after commissioning.',
      },
    },
  ],
  readMore: { mn: 'Дэлгэрэнгүй унших', en: 'Read more' },
  empty: { mn: 'Энэ ангилалд мэдээ алга байна.', en: 'No articles in this category yet.' },
}

/* ------------------------------------------------------------------ */
/* Store                                                               */
/* ------------------------------------------------------------------ */

export const store = {
  hero: {
    eyebrow: { mn: 'Комацу нэрийн дэлгүүр', en: 'Komatsu Novelty Shop' },
    title: { mn: 'Комацу нэрийн бүтээгдэхүүн', en: 'Official Komatsu merchandise' },
    body: {
      mn: 'Комацу брэндийн албан ёсны бүтээгдэхүүн — ажлын хувцаснаас цуглуулгын загвар машин хүртэл. Улаанбаатар дахь оффис дээр биечлэн худалдан авах боломжтой.',
      en: 'Official Komatsu-branded goods, from workwear to collector scale models. Available in person at our Ulaanbaatar office.',
    },
  },
  items: [
    { id: 'key-chain', name: { mn: 'Түлхүүрийн оосор', en: 'Key chain' }, art: 'key' },
    { id: 'cap', name: { mn: 'Малгай', en: 'Cap' }, art: 'cap' },
    { id: 'jacket', name: { mn: 'Хүрэм', en: 'Jacket' }, art: 'jacket' },
    { id: 'vest', name: { mn: 'Хантааз', en: 'Vest' }, art: 'vest' },
    { id: 'machine-model', name: { mn: 'Загвар машин', en: 'Machine model' }, art: 'model' },
    { id: 't-shirt', name: { mn: 'Футболк', en: 'T-shirt' }, art: 'tshirt' },
    { id: 'tumbler', name: { mn: 'Аяга', en: 'Tumbler' }, art: 'cup' },
    { id: 'other', name: { mn: 'Бусад', en: 'Other' }, art: 'box' },
  ],
  note: {
    mn: 'Захиалга, боломжит нөөцийн талаар мэдээлэл авахыг хүсвэл бидэнтэй холбогдоно уу.',
    en: 'Contact us for availability and orders.',
  },
}

/* ------------------------------------------------------------------ */
/* Financing                                                           */
/* ------------------------------------------------------------------ */

export const financing = {
  hero: {
    eyebrow: { mn: 'Санхүүжилт', en: 'Financing' },
    title: { mn: 'Тоног төхөөрөмжөө оновчтой санхүүжилтээр', en: 'Equipment finance built around your cash flow' },
    body: {
      mn: 'Худалдан авалт, түрээс, түрээслээд эзэмших зэрэг уян хатан хувилбарууд. Төслийн мөчлөг, мөнгөн урсгалдаа тохирсон бүтцийг хамтдаа сонгоно.',
      en: 'Purchase, rental and lease-to-own options structured around your project cycle and cash flow.',
    },
  },
  options: [
    {
      title: { mn: 'Худалдан авалт', en: 'Outright purchase' },
      body: { mn: 'Урт хугацааны флотод хамгийн бага нийт өртөгтэй хувилбар.', en: 'The lowest total cost of ownership for long-term fleet.' },
    },
    {
      title: { mn: 'Санхүүгийн түрээс', en: 'Finance lease' },
      body: { mn: 'Эхний хөрөнгө оруулалтыг бууруулж, төлбөрийг хугацаанд тэнцүүлнэ.', en: 'Lower upfront capital with payments spread over the term.' },
    },
    {
      title: { mn: 'Богино хугацааны түрээс', en: 'Short-term rental' },
      body: { mn: 'Улирлын ачаалал, тодорхой төсөлд зориулсан уян хатан хувилбар.', en: 'Flexible cover for seasonal peaks and defined projects.' },
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  hero: {
    eyebrow: { mn: 'Холбоо барих', en: 'Contact' },
    title: { mn: 'Бидэнтэй холбогдох', en: 'Get in touch' },
    body: {
      mn: 'Тоног төхөөрөмж, сэлбэг, засвар үйлчилгээ, ажлын байрны талаар манай багтай холбогдоно уу.',
      en: 'Talk to our team about equipment, parts, service or careers.',
    },
  },
  departments: [
    {
      title: { mn: 'Борлуулалт', en: 'Sales' },
      body: { mn: 'Шинэ тоног төхөөрөмж, техникийн үзүүлэлт, үнийн санал.', en: 'New equipment, specifications and quotations.' },
      email: 'sales@transwest.mn',
    },
    {
      title: { mn: 'Сэлбэг хангамж', en: 'Parts' },
      body: { mn: 'Эх сэлбэгийн захиалга, нөөцийн лавлагаа.', en: 'Genuine parts ordering and stock enquiries.' },
      email: 'parts@transwest.mn',
    },
    {
      title: { mn: 'Засвар үйлчилгээ', en: 'Service' },
      body: { mn: 'Талбайн дуудлага, төлөвлөгөөт үйлчилгээ, оношилгоо.', en: 'Field call-outs, planned maintenance and diagnostics.' },
      email: 'service@transwest.mn',
    },
    {
      title: { mn: 'Хүний нөөц', en: 'Careers' },
      body: { mn: 'Ажлын байр, дадлагажигч хөтөлбөрийн анкет.', en: 'Job applications and the apprenticeship programme.' },
      email: 'careers@transwest.mn',
    },
  ],
  form: {
    title: { mn: 'Хүсэлт илгээх', en: 'Send an enquiry' },
    name: { mn: 'Нэр', en: 'Full name' },
    org: { mn: 'Байгууллага', en: 'Organisation' },
    email: { mn: 'И-мэйл', en: 'Email' },
    phone: { mn: 'Утас', en: 'Phone' },
    topic: { mn: 'Асуулгын төрөл', en: 'Enquiry type' },
    topics: [
      { mn: 'Тоног төхөөрөмж', en: 'Equipment' },
      { mn: 'Сэлбэг', en: 'Parts' },
      { mn: 'Засвар үйлчилгээ', en: 'Service' },
      { mn: 'Технологи', en: 'Technology' },
      { mn: 'Бусад', en: 'Other' },
    ],
    message: { mn: 'Мессеж', en: 'Message' },
    submit: { mn: 'Илгээх', en: 'Send enquiry' },
    success: {
      mn: 'Баярлалаа. Таны хүсэлтийг хүлээн авлаа — ажлын нэг өдөрт хариу өгнө.',
      en: 'Thank you. Your enquiry has been received — we will respond within one business day.',
    },
    required: { mn: 'Заавал бөглөнө үү', en: 'This field is required' },
    invalidEmail: { mn: 'И-мэйл хаяг буруу байна', en: 'Please enter a valid email address' },
    privacy: {
      mn: 'Илгээснээр таны мэдээллийг зөвхөн хүсэлтэд хариу өгөх зорилгоор ашиглахыг зөвшөөрч байна.',
      en: 'By submitting, you agree that we may use your details solely to respond to this enquiry.',
    },
  },
  offices: [
    {
      name: { mn: 'Төв оффис, цех — Улаанбаатар', en: 'Head office & workshop — Ulaanbaatar' },
      address: {
        mn: 'Баянгол дүүрэг, 29-р хороо, Эрчим хүчний гудамж 1, 30 тоот',
        en: 'No. 30, Erchim Khuch Street 1, 29th Khoroo, Bayangol District',
      },
      phone: '+976 7577 9905',
    },
    {
      name: { mn: 'Өмнөговь — талбайн үйлчилгээний бааз', en: 'Umnugovi — field service base' },
      address: { mn: 'Ханбогд сум, уурхайн бүс', en: 'Khanbogd soum, mining district' },
      phone: '+976 7577 9905',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  blurb: {
    mn: 'Комацу брэндийн Монгол дахь онцгой эрхтэй дистрибьютер. Уул уурхай, барилгын тоног төхөөрөмж, засвар үйлчилгээ, сэлбэг хангамж, ухаалаг технологи.',
    en: 'The exclusive Komatsu distributor in Mongolia. Mining and construction equipment, service, parts supply and smart technology.',
  },
  columns: [
    {
      title: { mn: 'Компани', en: 'Company' },
      links: [
        { to: '/about', label: { mn: 'Бидний тухай', en: 'About us' } },
        { to: '/about#ohse', label: { mn: 'ХАБЭА', en: 'OHSE' } },
        { to: '/about#community', label: { mn: 'Нийгмийн хариуцлага', en: 'Community' } },
        { to: '/careers', label: { mn: 'Ажил мэргэжил', en: 'Careers' } },
        { to: '/news', label: { mn: 'Мэдээ', en: 'News' } },
      ],
    },
    {
      title: { mn: 'Бүтээгдэхүүн', en: 'Products' },
      links: [
        { to: '/equipment', label: { mn: 'Тоног төхөөрөмж', en: 'Equipment' } },
        { to: '/parts', label: { mn: 'Сэлбэг, бүтээгдэхүүн', en: 'Parts & products' } },
        { to: '/technology', label: { mn: 'Ухаалаг технологи', en: 'Smart technology' } },
        { to: '/store', label: { mn: 'Нэрийн дэлгүүр', en: 'Novelty shop' } },
        { to: '/financing', label: { mn: 'Санхүүжилт', en: 'Financing' } },
      ],
    },
    {
      title: { mn: 'Дэмжлэг', en: 'Support' },
      links: [
        { to: '/services', label: { mn: 'Засвар үйлчилгээ', en: 'Service' } },
        { to: '/services#component-rebuild', label: { mn: 'Эд ангийн сэргээн засвар', en: 'Component rebuild' } },
        { to: '/services#support', label: { mn: 'Техникийн дэмжлэг', en: 'Technical support' } },
        { to: '/contact', label: { mn: 'Холбоо барих', en: 'Contact us' } },
      ],
    },
  ],
  legal: {
    rights: { mn: 'Бүх эрх хуулиар хамгаалагдсан.', en: 'All rights reserved.' },
    privacy: { mn: 'Нууцлалын бодлого', en: 'Privacy policy' },
    terms: { mn: 'Үйлчилгээний нөхцөл', en: 'Terms of use' },
  },
}
