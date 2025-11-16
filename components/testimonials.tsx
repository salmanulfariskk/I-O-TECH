'use client'

import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useTranslation } from '@/lib/hooks/useTranslation'
import { mockTestimonials } from '@/lib/data/mockData'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { t, isRTL } = useTranslation()
  const testimonials = mockTestimonials

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
    }, 6000) // Change every 6 seconds

    return () => clearInterval(interval)
  }, [testimonials.length])

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="bg-[#5C3D2E] py-12 sm:py-16 lg:py-20 px-4 sm:px-6" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            {t.testimonials.title}
          </h2>
          <p className="text-white/80 text-base sm:text-lg max-w-2xl leading-relaxed">
            {t.testimonials.description}
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-12">
          {/* Image */}
          <div className="flex-shrink-0 w-full lg:w-auto mx-auto lg:mx-0">
            <div className="w-full max-w-[370px] h-[300px] sm:h-[400px] lg:h-[450px] bg-[#643F2E] rounded-sm overflow-hidden mx-auto">
              <Image
                src={currentTestimonial.image}
                alt={isRTL ? currentTestimonial.nameAr : currentTestimonial.name}
                width={370}
                height={450}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 pt-4 lg:pt-8 w-full">
            <blockquote className="text-white/90 text-base sm:text-lg lg:text-xl leading-relaxed mb-8 sm:mb-12 lg:mb-16">
              "{isRTL ? currentTestimonial.textAr : currentTestimonial.text}"
            </blockquote>

            <div className="mb-6 sm:mb-8">
              <h3 className="text-white text-xl sm:text-2xl font-bold mb-2">
                {isRTL ? currentTestimonial.nameAr : currentTestimonial.name}
              </h3>
              <p className="text-white/70 text-sm sm:text-base">
                {isRTL ? currentTestimonial.positionAr : currentTestimonial.position} / {isRTL ? currentTestimonial.companyAr : currentTestimonial.company}
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className={`flex gap-3 sm:gap-4 ${isRTL ? 'justify-start' : 'justify-end'}`}>
              <button
                onClick={handlePrevious}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#4A3428] hover:bg-[#3D2817] transition-colors flex items-center justify-center"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className={`w-5 h-5 sm:w-6 sm:h-6 text-white ${isRTL ? 'rotate-180' : ''}`} />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white hover:bg-gray-100 transition-colors flex items-center justify-center"
                aria-label="Next testimonial"
              >
                <ChevronRight className={`w-5 h-5 sm:w-6 sm:h-6 text-[#5C3D2E] ${isRTL ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Carousel Dots */}
            <div className="flex justify-center lg:justify-start gap-2 mt-6">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition ${
                    idx === currentIndex ? 'bg-white' : 'bg-white/30'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}