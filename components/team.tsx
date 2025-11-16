'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, MessageCircle, Phone, Mail } from 'lucide-react'
import Image from 'next/image'
import { useTranslation } from '@/lib/hooks/useTranslation'
import { mockTeamMembers } from '@/lib/data/mockData'

export default function Team() {
  const [currentTeam, setCurrentTeam] = useState(0)
  const { t, isRTL } = useTranslation()
  const teamMembers = mockTeamMembers

  const handlePrevious = () => {
    setCurrentTeam((prev) => (prev === 0 ? teamMembers.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentTeam((prev) => (prev === teamMembers.length - 1 ? 0 : prev + 1))
  }

  // Display 3 members at a time on desktop, 1 on mobile
  const getVisibleMembers = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      const index = (currentTeam + i) % teamMembers.length
      visible.push(teamMembers[index])
    }
    return visible
  }

  const visibleMembers = getVisibleMembers()

  return (
    <section id="our-team" className="py-12 sm:py-16 lg:py-20 bg-[#F5F1ED] scroll-mt-20" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#3D2817] mb-3 sm:mb-4">
            {t.team.title}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-gray-600 max-w-2xl mx-auto px-4">
            {t.team.description}
          </p>
        </div>

        {/* Team Carousel */}
        <div className="relative">
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center">
            {/* Left Navigation Arrow */}
            <button 
              onClick={handlePrevious}
              className={`absolute ${isRTL ? 'right-0 translate-x-12' : 'left-0 -translate-x-12'} top-1/2 -translate-y-1/2 p-2 border border-gray-300 rounded hover:bg-gray-100 transition z-10 bg-white shadow-md hidden md:flex`}
              aria-label="Previous team member"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Team Members */}
            {visibleMembers.map((member, idx) => (
              <div key={member.id} className="flex flex-col items-center">
                <div className="w-full max-w-xs aspect-square bg-[#643F2E] rounded overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-[#3D2817] mb-1 text-center">
                  {isRTL ? member.nameAr : member.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-4 uppercase text-center">
                  {isRTL ? member.positionAr : member.position}
                </p>
                <div className="flex gap-3 sm:gap-4">
                  {member.whatsapp && (
                    <a 
                      href={`https://wa.me/${member.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:opacity-70 transition" 
                      aria-label="WhatsApp"
                    >
                      <MessageCircle size={20} className="text-gray-700" />
                    </a>
                  )}
                  {member.phone && (
                    <a 
                      href={`tel:${member.phone}`}
                      className="p-2 hover:opacity-70 transition" 
                      aria-label="Phone"
                    >
                      <Phone size={20} className="text-gray-700" />
                    </a>
                  )}
                  {member.email && (
                    <a 
                      href={`mailto:${member.email}`}
                      className="p-2 hover:opacity-70 transition" 
                      aria-label="Email"
                    >
                      <Mail size={20} className="text-gray-700" />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Right Navigation Arrow */}
            <button 
              onClick={handleNext}
              className={`absolute ${isRTL ? 'left-0 -translate-x-12' : 'right-0 translate-x-12'} top-1/2 -translate-y-1/2 p-2 border border-gray-300 rounded hover:bg-gray-100 transition z-10 bg-white shadow-md hidden md:flex`}
              aria-label="Next team member"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center gap-4 mt-8 md:hidden">
            <button 
              onClick={handlePrevious}
              className="p-2 border border-gray-300 rounded hover:bg-gray-100 transition bg-white"
              aria-label="Previous team member"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNext}
              className="p-2 border border-gray-300 rounded hover:bg-gray-100 transition bg-white"
              aria-label="Next team member"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {teamMembers.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentTeam(idx)}
                className={`w-2 h-2 rounded-full transition ${
                  idx === currentTeam ? 'bg-[#3D2817]' : 'bg-gray-300'
                }`}
                aria-label={`Go to team member ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
