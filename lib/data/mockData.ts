// Mock data for the application

export interface TeamMember {
  id: string
  name: string
  nameAr: string
  position: string
  positionAr: string
  image: string
  whatsapp?: string
  phone?: string
  email?: string
}

export interface Service {
  id: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  slug: string
}

export interface Testimonial {
  id: string
  name: string
  nameAr: string
  position: string
  positionAr: string
  text: string
  textAr: string
  image: string
  company: string
  companyAr: string
}

export interface HeroSlide {
  id: string
  image: string
  video?: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
}

export const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'John Smith',
    nameAr: 'جون سميث',
    position: 'Senior Partner',
    positionAr: 'شريك أول',
    image: '/professional-man-portrait.png',
    whatsapp: '+1234567890',
    phone: '+1234567890',
    email: 'john.smith@lawfirm.com',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    nameAr: 'سارة جونسون',
    position: 'Legal Consultant',
    positionAr: 'مستشار قانوني',
    image: '/professional-man-portrait.png',
    whatsapp: '+1234567891',
    phone: '+1234567891',
    email: 'sarah.johnson@lawfirm.com',
  },
  {
    id: '3',
    name: 'David Chen',
    nameAr: 'ديفيد تشين',
    position: 'Corporate Lawyer',
    positionAr: 'محامي شركات',
    image: '/professional-man-portrait.png',
    whatsapp: '+1234567892',
    phone: '+1234567892',
    email: 'david.chen@lawfirm.com',
  },
]

export const mockServices: Service[] = [
  {
    id: '1',
    title: 'Legal Consultation Services',
    titleAr: 'خدمات الاستشارات القانونية',
    description: 'Comprehensive legal consultation for individuals and businesses.',
    descriptionAr: 'استشارات قانونية شاملة للأفراد والشركات.',
    slug: 'legal-consultation',
  },
  {
    id: '2',
    title: 'Corporate Governance Services',
    titleAr: 'خدمات حوكمة الشركات',
    description: 'Expert corporate governance and compliance services.',
    descriptionAr: 'خدمات حوكمة الشركات والامتثال الخبيرة.',
    slug: 'corporate-governance',
  },
  {
    id: '3',
    title: 'Litigation and Defense',
    titleAr: 'التقاضي والدفاع',
    description: 'Professional litigation and defense representation.',
    descriptionAr: 'تمثيل احترافي في التقاضي والدفاع.',
    slug: 'litigation-defense',
  },
]

export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Mohammed Saif',
    nameAr: 'محمد سيف',
    position: 'CEO',
    positionAr: 'الرئيس التنفيذي',
    company: 'Tech Corp',
    companyAr: 'تيك كورب',
    text: 'With the help of the hospitable staff of Al Safar and Partners I was able to get my work done without any hassle. The help I received helped me a great deal to overcome the issues that I faced.',
    textAr: 'بمساعدة الموظفين المضيافين في الصفار وشركاه تمكنت من إنجاز عملي دون أي عناء. المساعدة التي تلقيتها ساعدتني كثيرًا في التغلب على المشكلات التي واجهتها.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    nameAr: 'سارة جونسون',
    position: 'Director',
    positionAr: 'المدير',
    company: 'Enterprise Solutions',
    companyAr: 'حلول المؤسسات',
    text: 'Excellent service and professional team. They provided comprehensive legal support for our business expansion.',
    textAr: 'خدمة ممتازة وفريق محترف. قدموا دعماً قانونياً شاملاً لتوسع أعمالنا.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
  },
  {
    id: '3',
    name: 'David Chen',
    nameAr: 'ديفيد تشين',
    position: 'Manager',
    positionAr: 'مدير',
    company: 'Global Tech',
    companyAr: 'تيك جلوبال',
    text: 'Outstanding experience with their legal consultation services. They were responsive, knowledgeable, and delivered results.',
    textAr: 'تجربة رائعة مع خدمات الاستشارات القانونية الخاصة بهم. كانوا مستجيبين ومطلعين وقدموا النتائج.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop',
  },
]

export const mockHeroSlides: HeroSlide[] = [
  {
    id: '1',
    image: '/dashboard-background.jpg',
    title: 'Lorem Ipsum',
    titleAr: 'لوريم إيبسوم',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s',
    descriptionAr: 'لوريم إيبسوم هو ببساطة نص شكلي يستخدم في صناعة الطباعة والتنضيد. كان لوريم إيبسوم المعيار الصناعي منذ القرن الخامس عشر',
  },
  {
    id: '2',
    image: '/dashboard-background.jpg',
    title: 'Legal Excellence',
    titleAr: 'التميز القانوني',
    description: 'Providing world-class legal services with expertise and dedication. Our team of experienced lawyers is committed to delivering exceptional results.',
    descriptionAr: 'نقدم خدمات قانونية عالمية المستوى مع الخبرة والتفاني. فريقنا من المحامين ذوي الخبرة ملتزم بتقديم نتائج استثنائية.',
  },
  {
    id: '3',
    image: '/dashboard-background.jpg',
    title: 'Trusted Partners',
    titleAr: 'شركاء موثوقون',
    description: 'Your trusted partner for all legal matters and business solutions. We help you navigate complex legal challenges with confidence.',
    descriptionAr: 'شريكك الموثوق في جميع الأمور القانونية وحلول الأعمال. نساعدك على التنقل في التحديات القانونية المعقدة بثقة.',
  },
]

