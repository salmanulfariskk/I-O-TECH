'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { useTranslation } from '@/lib/hooks/useTranslation'

export default function ContactPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 999
  const { t, isRTL, language } = useTranslation()

  const contactItems = [
    {
      id: 1,
      title: 'Contact Information',
      titleAr: 'معلومات الاتصال',
      description: 'Law Firm is one of the leading legal offices',
      descriptionAr: 'مكتب محاماة واحد من المكاتب القانونية الرائدة',
      link: '#'
    },
    {
      id: 2,
      title: 'Get in Touch',
      titleAr: 'تواصل معنا',
      description: 'Law Firm is one of the leading legal offices',
      descriptionAr: 'مكتب محاماة واحد من المكاتب القانونية الرائدة',
      link: '#'
    },
  ]

  const backText = language === 'ar' ? 'رجوع' : 'Back'
  const readMoreText = language === 'ar' ? 'اقرأ المزيد' : 'Read more'

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  return (
    <main className="bg-white min-h-screen">
      <Header />
      
      <div className="pt-24 pb-20 flex">
        {/* Left Sidebar Navigation */}
        <aside className="w-64 bg-gray-50 border-r border-gray-200 min-h-screen pt-8">
          <div className="px-6">
            <h2 className="text-xl font-semibold text-gray-400 mb-6">Framework</h2>
            
            <Link 
              href="/" 
              className="flex items-center gap-2 text-gray-700 hover:text-[#3D2817] mb-6 transition"
            >
              {isRTL ? '→' : '←'} {backText}
            </Link>

            <nav className="space-y-2">
              <Link
                href="/team"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-200 rounded transition"
              >
                {t.header.team}
              </Link>
              <Link
                href="/services"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-200 rounded transition"
              >
                {t.header.services}
              </Link>
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 px-8 py-8">
          <div className="max-w-4xl">
            {/* Content Blocks */}
            <div className="space-y-8 mb-12">
              {contactItems.map((item, idx) => (
                <div key={item.id} className="border-b border-gray-200 pb-8 last:border-b-0">
                  <h3 className="text-xl font-semibold text-[#3D2817] mb-3">
                    {isRTL ? item.titleAr : item.title}
                  </h3>
                  <p className="text-gray-700 mb-4">
                    {isRTL ? item.descriptionAr : item.description}
                  </p>
                  <Link
                    href={item.link}
                    className="text-[#3D2817] underline hover:text-[#8B6F47] transition"
                  >
                    {readMoreText}
                  </Link>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12">
              <h3 className="text-xl font-semibold text-gray-400 mb-4">Pagination</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  &lt;
                </button>
                <button
                  onClick={() => handlePageChange(1)}
                  className={`px-4 py-2 border rounded transition ${
                    currentPage === 1
                      ? 'bg-[#3D2817] text-white border-[#3D2817]'
                      : 'border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  1
                </button>
                <button
                  onClick={() => handlePageChange(2)}
                  className={`px-4 py-2 border rounded transition ${
                    currentPage === 2
                      ? 'bg-[#3D2817] text-white border-[#3D2817]'
                      : 'border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  2
                </button>
                <button
                  onClick={() => handlePageChange(3)}
                  className={`px-4 py-2 border rounded transition ${
                    currentPage === 3
                      ? 'bg-[#3D2817] text-white border-[#3D2817]'
                      : 'border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  3
                </button>
                <span className="px-2 text-gray-600">...</span>
                <button
                  onClick={() => handlePageChange(totalPages)}
                  className={`px-4 py-2 border rounded transition ${
                    currentPage === totalPages
                      ? 'bg-[#3D2817] text-white border-[#3D2817]'
                      : 'border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  999
                </button>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

