'use client'

import Link from 'next/link'
import { useTranslation } from '@/lib/hooks/useTranslation'

// Services organized in 4 columns with multilingual support
const servicesColumnsEn = [
  [
    'Legal Consultation Services',
    'Foreign Investment Services',
    'Contracts',
    'Notarization',
    'Insurance',
  ],
  [
    'Litigation and Defense in All Cases',
    'Banks and Financial Institutions',
    'Corporate Governance Services',
    'Companies Liquidation',
    'Internal Regulations for Companies',
  ],
  [
    'Services for Companies and Institutions',
    'Arbitration',
    'Intellectual Property',
    'Corporate Restructuring and Reorganization',
  ],
  [
    'Establishing National and Foreign Companies',
    'Commercial Agencies',
    'Supporting Vision 2030',
    'Estates',
  ],
]

const servicesColumnsAr = [
  [
    'خدمات الاستشارات القانونية',
    'خدمات الاستثمار الأجنبي',
    'العقود',
    'التوثيق',
    'التأمين',
  ],
  [
    'التقاضي والدفاع في جميع القضايا',
    'البنوك والمؤسسات المالية',
    'خدمات حوكمة الشركات',
    'تصفية الشركات',
    'اللوائح الداخلية للشركات',
  ],
  [
    'خدمات للشركات والمؤسسات',
    'التحكيم',
    'الملكية الفكرية',
    'إعادة الهيكلة وإعادة التنظيم للشركات',
  ],
  [
    'تأسيس الشركات الوطنية والأجنبية',
    'الوكالات التجارية',
    'دعم رؤية 2030',
    'العقارات',
  ],
]

interface ServicesDropdownProps {
  isOpen: boolean
  onClose?: () => void
}

export default function ServicesDropdown({ isOpen, onClose }: ServicesDropdownProps) {
  const { isRTL, language } = useTranslation()
  const servicesColumns = language === 'ar' ? servicesColumnsAr : servicesColumnsEn

  if (!isOpen) return null

  const handleServiceClick = () => {
    // Close dropdown when a service is clicked (optional)
    // You can navigate to a service page here if needed
  }

  const getServiceRoute = (serviceName: string) => {
    // Check both English and Arabic names
    if (serviceName === 'Legal Consultation Services' || serviceName === 'خدمات الاستشارات القانونية') {
      return '/services/legal-consultation'
    }
    return '#'
  }

  const readMoreText = language === 'ar' ? 'اقرأ المزيد' : 'Read more'

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/20 z-30 top-16 md:top-auto"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Dropdown Menu */}
      <div 
        className="fixed top-16 md:top-auto left-0 right-0 w-full bg-[#3D2817] text-white shadow-lg border-t border-[#8B6F47]/30 z-40"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {servicesColumns.map((column, colIdx) => (
              <div key={colIdx} className="space-y-1">
                {column.map((service, idx) => {
                  const serviceRoute = getServiceRoute(service)
                  
                  return serviceRoute !== '#' ? (
                    <Link
                      key={idx}
                      href={serviceRoute}
                      onClick={onClose}
                      className="cursor-pointer group py-2 hover:bg-[#8B6F47]/10 rounded px-2 -mx-2 transition block"
                    >
                      <h3 className="font-semibold text-xs sm:text-sm group-hover:text-[#D4A574] transition text-white">
                        {service}
                      </h3>
                    </Link>
                  ) : (
                    <div
                      key={idx}
                      onClick={handleServiceClick}
                      className="cursor-pointer group py-2 hover:bg-[#8B6F47]/10 rounded px-2 -mx-2 transition"
                    >
                      <h3 className="font-semibold text-xs sm:text-sm group-hover:text-[#D4A574] transition text-white">
                        {service}
                      </h3>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
          
          {/* Read more button */}
          <div className={`mt-6 flex ${isRTL ? 'justify-end' : 'justify-start'}`}>
            <Link
              href="/services"
              onClick={onClose}
              className="px-4 sm:px-6 py-2 bg-white text-[#3D2817] font-semibold rounded hover:bg-gray-100 transition text-sm sm:text-base whitespace-nowrap"
            >
              {readMoreText}
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
