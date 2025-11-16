'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Search, ChevronDown, Menu, X } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks'
import { setSearchOpen } from '@/lib/redux/slices/searchSlice'
import { toggleLanguage } from '@/lib/redux/slices/languageSlice'
import { useTranslation } from '@/lib/hooks/useTranslation'
import ServicesDropdown from './services-dropdown'
import SearchModal from './search-modal'

export default function Header() {
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const dispatch = useAppDispatch()
  const language = useAppSelector((state) => state.language.currentLanguage)
  const { t, isRTL } = useTranslation()

  // Check if we're on a service page or non-home page
  const isServicePage = pathname?.startsWith('/services')
  const isNonHomePage = pathname !== '/'

  // Update HTML dir attribute based on language
  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = language
  }, [isRTL, language])

  // Handle scroll to add background color (only on home page)
  useEffect(() => {
    if (isServicePage || isNonHomePage) {
      setIsScrolled(true)
      return
    }

    const handleScroll = () => {
      if (window.scrollY > 800) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isServicePage, isNonHomePage])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false)
      }
    }

    if (isServicesOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isServicesOpen])

  const handleToggleServices = () => {
    setIsServicesOpen(!isServicesOpen)
  }

  const handleCloseServices = () => {
    setIsServicesOpen(false)
  }

  const handleSearchClick = () => {
    dispatch(setSearchOpen(true))
  }

  const handleLanguageToggle = () => {
    dispatch(toggleLanguage())
  }

  return (
    <>
      <header 
        className={`fixed top-0 w-full text-white z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#3D2817] shadow-lg' : 'bg-transparent'
        }`}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-lg font-bold text-white">Law Firm</Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 relative">
            <Link href="/" className="text-white hover:text-yellow-100 transition whitespace-nowrap">
              {t.header.home}
            </Link>
            <Link href="/" className="text-white hover:text-yellow-100 transition whitespace-nowrap">
              {t.header.about}
            </Link>
            
            <div ref={servicesRef} className="relative">
              <button 
                onClick={handleToggleServices}
                className="flex items-center gap-1 text-white hover:text-[#D4A574] transition whitespace-nowrap"
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
              >
                {t.header.services}
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} 
                />
              </button>
              <ServicesDropdown isOpen={isServicesOpen} onClose={handleCloseServices} />
            </div>
            
            <Link href="/" className="text-white hover:text-yellow-100 transition whitespace-nowrap">
              {t.header.blog}
            </Link>
            <a 
              href="#our-team" 
              onClick={(e) => {
                e.preventDefault()
                if (pathname === '/') {
                  const element = document.getElementById('our-team')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                } else {
                  window.location.href = '/#our-team'
                }
              }}
              className="text-white hover:text-yellow-100 transition whitespace-nowrap"
            >
              {t.header.team}
            </a>
            <Link href="/contact" className="text-white hover:text-yellow-100 transition whitespace-nowrap">
              {t.header.contact}
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button 
              onClick={handleSearchClick}
              className="p-2 hover:bg-white/10 rounded transition" 
              aria-label={t.header.search}
            >
              <Search size={20} className="text-white" />
            </button>
            
            {/* Language Toggle */}
            <button 
              onClick={handleLanguageToggle}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded transition font-semibold text-sm text-white"
              aria-label="Toggle language"
            >
              {language === 'en' ? 'AR' : 'EN'}
            </button>
            
            <button className="hidden sm:inline-flex px-4 py-2 bg-white text-[#3D2817] rounded hover:bg-gray-100 transition font-semibold whitespace-nowrap">
              {t.header.bookAppointment}
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-white/10 rounded transition"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X size={24} className="text-white" />
              ) : (
                <Menu size={24} className="text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#3D2817] border-t border-white/10">
            <nav className="max-w-7xl mx-auto px-4 py-4 space-y-3">
              <Link 
                href="/" 
                className="block text-white hover:text-yellow-100 transition py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.header.home}
              </Link>
              <Link 
                href="/about" 
                className="block text-white hover:text-yellow-100 transition py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.header.about}
              </Link>
              <button 
                onClick={handleToggleServices}
                className="flex items-center gap-1 text-white hover:text-[#D4A574] transition py-2 w-full text-left"
              >
                {t.header.services}
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} 
                />
              </button>
              {isServicesOpen && (
                <div className="pl-4">
                  <ServicesDropdown isOpen={isServicesOpen} onClose={handleCloseServices} />
                </div>
              )}
              <Link 
                href="/blog" 
                className="block text-white hover:text-yellow-100 transition py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.header.blog}
              </Link>
              <a 
                href="#our-team" 
                onClick={(e) => {
                  e.preventDefault()
                  setIsMobileMenuOpen(false)
                  if (pathname === '/') {
                    const element = document.getElementById('our-team')
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                  } else {
                    window.location.href = '/#our-team'
                  }
                }}
                className="block text-white hover:text-yellow-100 transition py-2"
              >
                {t.header.team}
              </a>
              <Link 
                href="/contact" 
                className="block text-white hover:text-yellow-100 transition py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.header.contact}
              </Link>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false)
                }}
                className="w-full mt-4 px-4 py-2 bg-white text-[#3D2817] rounded hover:bg-gray-100 transition font-semibold"
              >
                {t.header.bookAppointment}
              </button>
            </nav>
          </div>
        )}
      </header>
      <SearchModal />
    </>
  )
}
