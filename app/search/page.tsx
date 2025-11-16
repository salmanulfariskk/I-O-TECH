'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { useTranslation } from '@/lib/hooks/useTranslation'
import { mockTeamMembers, mockServices } from '@/lib/data/mockData'

function SearchContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const query = searchParams.get('q') || ''
  const [searchQuery, setSearchQuery] = useState(query)
  const { t, isRTL } = useTranslation()

  useEffect(() => {
    setSearchQuery(query)
  }, [query])

  // Filter results based on search query
  const filteredTeamMembers = mockTeamMembers.filter((member) => {
    const searchLower = searchQuery.toLowerCase()
    return (
      member.name.toLowerCase().includes(searchLower) ||
      member.nameAr.includes(searchLower) ||
      member.position.toLowerCase().includes(searchLower) ||
      member.positionAr.includes(searchLower)
    )
  })

  const filteredServices = mockServices.filter((service) => {
    const searchLower = searchQuery.toLowerCase()
    return (
      service.title.toLowerCase().includes(searchLower) ||
      service.titleAr.includes(searchLower) ||
      service.description.toLowerCase().includes(searchLower) ||
      service.descriptionAr.includes(searchLower)
    )
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const hasResults = filteredTeamMembers.length > 0 || filteredServices.length > 0

  return (
    <main className="bg-white min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      <Header />
      
      <div className="pt-24 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Search Header */}
          <div className="mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#3D2817] mb-6">
              {t.search.title}
            </h1>
            
            {/* Search Form */}
            <form onSubmit={handleSearch} className="max-w-2xl">
              <div className="flex gap-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.search.searchPlaceholder}
                  className="flex-1 px-4 sm:px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3D2817] text-base"
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
                <button
                  type="submit"
                  className="px-6 sm:px-8 py-3 bg-[#3D2817] text-white rounded-lg hover:bg-[#4B2615] transition font-semibold whitespace-nowrap"
                >
                  {t.header.search}
                </button>
              </div>
            </form>
          </div>

          {/* Results */}
          {searchQuery ? (
            hasResults ? (
              <div className="space-y-12">
                {/* Team Results */}
                {filteredTeamMembers.length > 0 && (
                  <section>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#3D2817] mb-6">
                      {t.search.team} ({filteredTeamMembers.length})
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                      {filteredTeamMembers.map((member) => (
                        <Link
                          key={member.id}
                          href="/#our-team"
                          className="bg-[#F5F1ED] rounded-lg overflow-hidden hover:shadow-lg transition group"
                        >
                          <div className="aspect-square bg-[#643F2E] overflow-hidden">
                            <Image
                              src={member.image}
                              alt={isRTL ? member.nameAr : member.name}
                              width={300}
                              height={300}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="text-lg font-semibold text-[#3D2817] mb-1">
                              {isRTL ? member.nameAr : member.name}
                            </h3>
                            <p className="text-sm text-gray-600 uppercase">
                              {isRTL ? member.positionAr : member.position}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                {/* Services Results */}
                {filteredServices.length > 0 && (
                  <section>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#3D2817] mb-6">
                      {t.search.services} ({filteredServices.length})
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                      {filteredServices.map((service) => (
                        <Link
                          key={service.id}
                          href={`/services/${service.slug}`}
                          className="bg-[#F5F1ED] p-6 rounded-lg hover:shadow-lg transition group border border-transparent hover:border-[#3D2817]/20"
                        >
                          <h3 className="text-xl font-semibold text-[#3D2817] mb-3 group-hover:text-[#8B6F47] transition">
                            {isRTL ? service.titleAr : service.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {isRTL ? service.descriptionAr : service.description}
                          </p>
                          <span className="inline-block mt-4 text-[#3D2817] font-medium text-sm group-hover:underline">
                            {t.footer.services} →
                          </span>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            ) : (
              <div className="text-center py-12 sm:py-16">
                <p className="text-xl text-gray-600 mb-4">
                  {t.search.noResults}
                </p>
                <p className="text-gray-500">
                  Try searching with different keywords
                </p>
              </div>
            )
          ) : (
            <div className="text-center py-12 sm:py-16">
              <p className="text-lg text-gray-600">
                Enter a search query to find team members and services
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <main className="bg-white min-h-screen">
        <Header />
        <div className="pt-24 pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-12 sm:py-16">
              <p className="text-lg text-gray-600">Loading...</p>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    }>
      <SearchContent />
    </Suspense>
  )
}

