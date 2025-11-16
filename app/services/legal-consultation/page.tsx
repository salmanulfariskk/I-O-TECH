'use client'

import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { useTranslation } from '@/lib/hooks/useTranslation'

export default function LegalConsultationPage() {
  const { t, isRTL, language } = useTranslation()

  const backText = language === 'ar' ? 'رجوع' : 'Back'
  const mainTitle = language === 'ar' ? 'خدمات الاستشارات القانونية' : 'Legal Consultation Services'
  const introText = language === 'ar'
    ? 'مكتب محاماة واحد من المكاتب القانونية الرائدة التي تقدم خدمات استشارية استثنائية للأفراد والشركات. مهمتنا هي تقديم دعم شامل ومتخصص لتلبية احتياجات عملائنا وتقديم أفضل الحلول القانونية بطريقة فعالة.'
    : 'Law Firm is one of the leading legal offices that offer exceptional advisory services for both individuals and companies. Our mission is to provide comprehensive and specialized support to meet our clients\' needs and offer the best legal solutions in an efficient manner.'

  const generalTitle = language === 'ar' ? 'الاستشارات القانونية العامة' : 'General Legal Consultations'
  const generalText = language === 'ar'
    ? 'نقدم استشارات قانونية شاملة تغطي جميع الجوانب التي قد يواجهها العملاء في حياتهم الشخصية أو المهنية. تهدف استشاراتنا إلى تقديم نصيحة دقيقة بناءً على القوانين المحلية والدولية لمساعدة العملاء على اتخاذ قرارات مستنيرة.'
    : 'We provide comprehensive legal consultations covering all aspects that clients may encounter in their personal or professional lives. Our consultations aim to offer accurate advice based on local and international laws to help clients make informed decisions.'

  const corporateTitle = language === 'ar' ? 'الاستشارات القانونية للشركات' : 'Corporate Legal Consultations'
  const corporateText = language === 'ar'
    ? 'الاستشارات القانونية للشركات ضرورية لضمان الامتثال للقوانين واللوائح وحماية مصالح الأعمال وتجنب النزاعات القانونية. نقدم نصائح خبراء لمساعدة الشركات على التنقل في المشهد القانوني المعقد.'
    : 'Legal consultations for companies are essential for ensuring compliance with laws and regulations, protecting business interests, and avoiding legal disputes. We provide expert advice to help companies navigate complex legal landscapes.'

  const advisoryTitle = language === 'ar' ? 'خدماتنا الاستشارية حول:' : 'Our advisory services about:'
  const advisoryItems = language === 'ar' ? [
    'تأسيس وتسجيل الشركات.',
    'جميع أنواع العقود والاتفاقيات.',
    'النزاعات التجارية.',
    'الامتثال للقوانين واللوائح المحلية والدولية.',
  ] : [
    'Establishing and registering companies.',
    'All kinds of contracts and agreements.',
    'Commercial disputes.',
    'Compliance with local and international laws and regulations.',
  ]

  const individualTitle = language === 'ar' ? 'الاستشارات القانونية للأفراد' : 'Individual Legal Consultations'
  const individualText = language === 'ar'
    ? 'نقدم خدمات استشارية مخصصة للأفراد لمعالجة احتياجاتهم القانونية الشخصية. يوفر فريقنا استشارات مخصصة لمساعدة الأفراد على فهم حقوقهم والتزاماتهم.'
    : 'We offer customized advisory services for individuals to address their personal legal needs. Our team provides personalized consultation to help individuals understand their rights and obligations.'

  const individualItems = language === 'ar' ? [
    'القضايا الأسرية مثل الطلاق والنفقة والحضانة.',
    'مسائل العقارات مثل شراء وبيع وتأجير العقارات.',
    'قضايا العمل مثل التوظيف والفصل التعسفي.',
    'القضايا الجنائية والدفاع عن الحقوق الشخصية.',
  ] : [
    'Family issues such as divorce, alimony, and custody.',
    'Real estate matters like buying, selling, and renting properties.',
    'Employment issues such as hiring and wrongful termination.',
    'Criminal cases and defending personal rights.',
  ]

  const concludingText = language === 'ar'
    ? 'التزامنا هو تقديم أفضل الخدمات القانونية وضمان أن يحصل عملاؤنا على استشارة قانونية مهنية وشاملة. اتصل بنا اليوم لمناقشة احتياجاتك القانونية وكيف يمكننا مساعدتك.'
    : 'Our commitment is to provide the best legal services and ensure that our clients receive professional and comprehensive legal consultation. Contact us today to discuss your legal needs and how we can assist you.'

  return (
    <main className="bg-white">
      <Header />
      
      {/* Main Content */}
      <section className="pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Back Link */}
          <Link 
            href="/" 
            className="inline-block text-gray-700 hover:text-[#3D2817] mb-8 transition"
          >
            {isRTL ? '→' : '←'} {backText}
          </Link>

          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-[#3D2817] mb-6">
            {mainTitle}
          </h1>

          {/* Introductory Paragraph */}
          <p className="text-gray-700 text-lg leading-relaxed mb-12">
            {introText}
          </p>

          {/* General Legal Consultations */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#3D2817] mb-4">
              {generalTitle}
            </h2>
            <div className={`pl-6 border-l-2 border-[#8B6F47] ${isRTL ? 'pr-6 pl-0 border-r-2 border-l-0' : ''}`}>
              <p className="text-gray-700 leading-relaxed mb-4">
                {generalText}
              </p>
            </div>
          </section>

          {/* Corporate Legal Consultations */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#3D2817] mb-4">
              {corporateTitle}
            </h2>
            <div className={`pl-6 border-l-2 border-[#8B6F47] ${isRTL ? 'pr-6 pl-0 border-r-2 border-l-0' : ''}`}>
              <p className="text-gray-700 leading-relaxed mb-4">
                {corporateText}
              </p>
              
              <p className="text-gray-700 font-semibold mb-3 mt-6">
                {advisoryTitle}
              </p>
              <ul className="space-y-2 text-gray-700 pl-4">
                {advisoryItems.map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className={isRTL ? 'ml-2' : 'mr-2'}>-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Individual Legal Consultations */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#3D2817] mb-4">
              {individualTitle}
            </h2>
            <div className={`pl-6 border-l-2 border-[#8B6F47] ${isRTL ? 'pr-6 pl-0 border-r-2 border-l-0' : ''}`}>
              <p className="text-gray-700 leading-relaxed mb-4">
                {individualText}
              </p>
              
              <ul className="space-y-2 text-gray-700 pl-4 mt-4">
                {individualItems.map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className={isRTL ? 'ml-2' : 'mr-2'}>-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Concluding Paragraph */}
          <p className="text-gray-700 text-lg leading-relaxed mt-8">
            {concludingText}
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}

