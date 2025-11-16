export const locales = ['en', 'ar'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const translations = {
  en: {
    header: {
      home: 'Home',
      about: 'About us',
      services: 'Services',
      blog: 'Blog',
      team: 'Our Team',
      contact: 'Contact us',
      bookAppointment: 'Book Appointment',
      search: 'Search',
      searchPlaceholder: 'Search for services, team members...',
    },
    hero: {
      title: 'Lorem Ipsum',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
      readMore: 'Read More',
    },
    team: {
      title: 'Our Team',
      description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    },
    testimonials: {
      title: 'What our clients are saying',
      description: 'Our clients range from individual investors, to local, international as well as fortune 500 companies. Our clients range from individual investors, to local, international as well as fortune 500 companies.',
    },
    footer: {
      emailPlaceholder: 'Email',
      subscribe: 'Subscribe',
      contacts: 'Contacts',
      about: 'About',
      strategy: 'Our Strategy',
      advantages: 'Our Advantages',
      responsibility: 'Social Responsibility',
      services: 'Our Services',
      copyright: '© 2024. All rights reserved.',
      successMessage: 'Successfully subscribed!',
      errorMessage: 'This email is already subscribed',
      emailRequired: 'Email is required',
      emailInvalid: 'Please enter a valid email address',
    },
    search: {
      title: 'Search Results',
      noResults: 'No results found',
      team: 'Team',
      services: 'Services',
      searchPlaceholder: 'Search...',
    },
  },
  ar: {
    header: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'الخدمات',
      blog: 'المدونة',
      team: 'فريقنا',
      contact: 'اتصل بنا',
      bookAppointment: 'احجز موعد',
      search: 'بحث',
      searchPlaceholder: 'ابحث عن الخدمات، أعضاء الفريق...',
    },
    hero: {
      title: 'لوريم إيبسوم',
      description: 'لوريم إيبسوم هو ببساطة نص شكلي يستخدم في صناعة الطباعة والتنضيد. كان لوريم إيبسوم المعيار الصناعي منذ القرن الخامس عشر',
      readMore: 'اقرأ المزيد',
    },
    team: {
      title: 'فريقنا',
      description: 'لوريم إيبسوم هو ببساطة نص شكلي يستخدم في صناعة الطباعة والتنضيد. كان لوريم إيبسوم المعيار الصناعي منذ القرن الخامس عشر',
    },
    testimonials: {
      title: 'ماذا يقول عملاؤنا',
      description: 'عملاؤنا يتراوحون من المستثمرين الأفراد، إلى الشركات المحلية والدولية بالإضافة إلى شركات فورتشن 500.',
    },
    footer: {
      emailPlaceholder: 'البريد الإلكتروني',
      subscribe: 'اشترك',
      contacts: 'جهات الاتصال',
      about: 'من نحن',
      strategy: 'استراتيجيتنا',
      advantages: 'مزايانا',
      responsibility: 'المسؤولية الاجتماعية',
      services: 'خدماتنا',
      copyright: '© 2024. جميع الحقوق محفوظة.',
      successMessage: 'تم الاشتراك بنجاح!',
      errorMessage: 'هذا البريد الإلكتروني مشترك بالفعل',
      emailRequired: 'البريد الإلكتروني مطلوب',
      emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح',
    },
    search: {
      title: 'نتائج البحث',
      noResults: 'لم يتم العثور على نتائج',
      team: 'الفريق',
      services: 'الخدمات',
      searchPlaceholder: 'بحث...',
    },
  },
}

export function getTranslations(locale: Locale) {
  return translations[locale]
}

