// Single source of truth for clinic facts. Everything here comes from the original site
// (dr.vlyalko-clinic.com): contacts, legal pages, "Про нас", service popups and blog.

export const site = {
  name: 'Dr.Vlyalko CLINIC',
  fullName: 'Клініка експертної стоматології Dr.Vlyalko',
  tagline: 'Експертна стоматологія',
  domain: 'https://dr.vlyalko-clinic.com',
  phone: '+380679504545',
  phoneDisplay: '(067) 950-45-45',
  phoneFull: '+38 (067) 950-45-45',
  email: 'office@dr.vlyalko-clinic.com',
  address: {
    street: 'вул. Грецька, 2, оф. 1/1',
    locality: 'с. Фонтанка',
    region: 'Одеська область',
    short: 'с. Фонтанка, вул. Грецька 2, оф. 1/1',
    country: 'UA',
  },
  geo: { lat: 46.5614542, lng: 30.8394766 },
  mapsUrl:
    'https://www.google.com/maps/place/Dr.+Vlyalko+Clinic/@46.5614542,30.8394766,17z/data=!4m8!3m7!1s0x40c63b3a6be8fe75:0xb440652bc35c1e6a!8m2!3d46.5614542!4d30.8394766!9m1!1b1',
  mapsEmbed: 'https://www.google.com/maps?q=46.5614542,30.8394766&z=16&hl=uk&output=embed',
  reviewsUrl:
    'https://www.google.com/maps/place/Dr.+Vlyalko+Clinic/@46.5614542,30.8394766,17z/data=!4m8!3m7!1s0x40c63b3a6be8fe75:0xb440652bc35c1e6a!8m2!3d46.5614542!4d30.8394766!9m1!1b1',
  leaveReviewUrl:
    'https://www.google.com/search?q=Dr.+Vlyalko+Clinic#lrd=0x40c63b3a6be8fe75:0xb440652bc35c1e6a,3,,,,',
  instagram: 'https://www.instagram.com/dr.vlyalkoclinic/',
  instagramHandle: 'dr.vlyalkoclinic',
  facebook: 'https://www.facebook.com/profile.php?id=100092263280377',
  rating: '5.0',
  since: 2001,
  years: 25,
  chairs: 3,
  // Working hours are not published on the original site. Fill in to show them everywhere,
  // e.g. [['Пн–Пт', '09:00–19:00'], ['Сб', '10:00–15:00']]
  hours: null,
  priceNote: 'Ціни вказані в доларах США (у.о.). Оплата здійснюється в гривнях за курсом на день розрахунку.',
};

export const nav = [
  { label: 'Послуги', href: 'posluhy/', mega: true },
  { label: 'Ціни', href: 'tsiny/' },
  { label: 'Про клініку', href: 'pro-nas/' },
  { label: 'Відгуки', href: 'vidhuky/' },
  { label: 'Публікації', href: 'blog/' },
  { label: 'Контакти', href: 'kontakty/' },
];

// Request types offered in the original booking form (+ a few services for routing).
export const requestTypes = [
  'Консультація',
  'Гострий біль',
  'Лікування зубів',
  'Імплантація',
  'Ортопедія (коронки, вініри)',
  'Хірургія / видалення',
  'Елайнери / ортодонтія',
  'Відбілювання',
  'Профілактика / гігієна',
  'Дитячий прийом',
  'Інше',
];

export const equipment = [
  { brand: 'NewTom VG-One', country: 'Італія', role: '3D-томограф — один із перших у світі: серійний №1 презентували на IDS, №2 працює у нас' },
  { brand: 'Primescan · Dentsply Sirona', country: 'Німеччина', role: 'Цифровий 3D-сканер замість традиційних відбитків' },
  { brand: 'Stern Weber', country: 'Італія', role: 'Зуболікарські комплекси в кожному кабінеті' },
  { brand: 'Melag', country: 'Німеччина', role: 'Стерилізація інструментів за європротоколом' },
  { brand: 'MegaGen', country: 'Південна Корея', role: 'Імплантати AnyOne та AnyRidge' },
  { brand: 'CristaLine', country: 'Німеччина', role: 'Елайнери: план лікування складають ортодонти в Німеччині' },
  { brand: 'Beyond Polus Ultra', country: 'США', role: 'Система професійного відбілювання останнього покоління' },
];
