'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { useTranslation } from '@/lib/hooks/useTranslation'

interface ServiceModalProps {
  isOpen: boolean
  onClose: () => void
  service: {
    title: string
    titleAr?: string
    description?: string
    descriptionAr?: string
    items?: string[]
  } | null
}

export default function ServiceModal({ isOpen, onClose, service }: ServiceModalProps) {
  const { t, isRTL, language } = useTranslation()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen || !service) return null

  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const allServices = [
    { title: 'Legal Consultation Services', titleAr: 'خدمات الاستشارات القانونية' },
    { title: 'Litigation and Defense in All Cases', titleAr: 'التقاضي والدفاع في جميع القضايا' },
    { title: 'Services for Companies and Institutions', titleAr: 'خدمات للشركات والمؤسسات' },
    { title: 'Establishing National and Foreign Companies', titleAr: 'تأسيس الشركات الوطنية والأجنبية' },
    { title: 'Foreign Investment Services', titleAr: 'خدمات الاستثمار الأجنبي' },
    { title: 'Banks and Financial Institutions', titleAr: 'البنوك والمؤسسات المالية' },
    { title: 'Contracts', titleAr: 'العقود' },
    { title: 'Corporate Governance Services', titleAr: 'خدمات حوكمة الشركات' },
    { title: 'Companies Liquidation', titleAr: 'تصفية الشركات' },
    { title: 'Internal Regulations for Companies', titleAr: 'اللوائح الداخلية للشركات' },
    { title: 'Notarization', titleAr: 'التوثيق' },
    { title: 'Insurance', titleAr: 'التأمين' },
    { title: 'Arbitration', titleAr: 'التحكيم' },
    { title: 'Intellectual Property', titleAr: 'الملكية الفكرية' },
    { title: 'Corporate Restructuring and Reorganization', titleAr: 'إعادة الهيكلة وإعادة التنظيم للشركات' },
    { title: 'Commercial Agencies', titleAr: 'الوكالات التجارية' },
    { title: 'Supporting Vision 2030', titleAr: 'دعم رؤية 2030' },
    { title: 'Estates', titleAr: 'العقارات' },
  ]

  const description = isRTL
    ? 'مكتب محاماة واحد من المكاتب القانونية الرائدة التي تقدم خدمات استشارية استثنائية للأفراد والشركات. مهمتنا هي تقديم دعم شامل ومتخصص لتلبية احتياجات عملائنا وتقديم أفضل الحلول القانونية بطريقة فعالة.'
    : 'Law Firm is one of the leading legal offices that offer exceptional advisory services for both individuals and companies. Our mission is to provide comprehensive and specialized support to meet our clients\' needs and offer the best legal solutions in an efficient manner.'

  const closeText = isRTL ? 'إغلاق' : 'Close'

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
        onClick={handleBackgroundClick}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-[#3D2817] rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="sticky top-0 flex items-center justify-between p-6 border-b border-[#8B6F47]">
            <h2 className="text-2xl font-bold text-white">
              {isRTL ? (service.titleAr || service.title) : service.title}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-300 hover:text-white text-2xl transition"
              aria-label={closeText}
            >
              ×
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-8">
            {/* Services Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
              {allServices.map((svc, idx) => (
                <div key={idx} className="text-white hover:bg-[#8B6F47]/20 p-3 rounded transition cursor-pointer">
                  <p className="text-sm font-medium">{isRTL ? svc.titleAr : svc.title}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-[#2B1D0F] p-6 rounded mb-6">
              <p className="text-gray-200 leading-relaxed">
                {isRTL ? (service.descriptionAr || description) : (service.description || description)}
              </p>
            </div>

            {/* Action Button */}
            <div className="flex gap-4">
              <button
                onClick={onClose}
                className="px-8 py-3 border border-gray-400 text-gray-200 font-semibold rounded hover:bg-[#8B6F47]/20 transition"
              >
                {closeText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
