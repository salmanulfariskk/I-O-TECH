'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { useTranslation } from '@/lib/hooks/useTranslation'
import { mockHeroSlides } from '@/lib/data/mockData'

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { t, isRTL } = useTranslation()
  const slides = mockHeroSlides

  // Auto-play slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [slides.length])

  const currentSlideData = slides[currentSlide]

  return (
    <section 
      className="pt-16 relative min-h-screen flex items-center overflow-hidden"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Background Image/Video */}
      <div 
        className="absolute inset-0 z-0 transition-opacity duration-1000"
        style={{
          backgroundImage: `url(${currentSlideData.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'scroll',
        }}
      >
        {currentSlideData.video && (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={currentSlideData.video} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0 z-[1] transition-opacity duration-1000"
        style={{
          background: 'linear-gradient(180deg, #4B261547 0%, #4B2615AD 100%)'
        }}
      />

      {/* Content */}
      <div className="relative z-[2] max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-12 lg:py-20">
          {/* Left Content */}
          <div className="text-white order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6 text-white">
              {isRTL ? currentSlideData.titleAr : currentSlideData.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed mb-6 lg:mb-8 text-white opacity-90">
              {isRTL ? currentSlideData.descriptionAr : currentSlideData.description}
            </p>
            <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-white text-[#3D2817] font-semibold rounded hover:bg-gray-100 transition text-sm sm:text-base">
              {t.hero.readMore}
            </button>

            {/* Carousel Dots - Horizontal */}
            <div className="flex gap-3 mt-8 lg:mt-12">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition ${
                    currentSlide === index ? 'bg-white' : 'bg-white/30'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Profile Image */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="w-full max-w-sm lg:w-80 h-72 sm:h-80 lg:h-96 bg-[#643F2E] rounded overflow-hidden">
              <Image
                src="/professional-man-portrait.png"
                alt="Professional"
                width={350}
                height={400}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
