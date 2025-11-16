'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks'
import { setQuery, setSearchOpen, clearSearch } from '@/lib/redux/slices/searchSlice'
import { useTranslation } from '@/lib/hooks/useTranslation'

export default function SearchModal() {
  const [inputValue, setInputValue] = useState('')
  const router = useRouter()
  const dispatch = useAppDispatch()
  const isOpen = useAppSelector((state) => state.search.isSearchOpen)
  const inputRef = useRef<HTMLInputElement>(null)
  const { t, isRTL } = useTranslation()

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleClose = () => {
    dispatch(setSearchOpen(false))
    setInputValue('')
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim()) {
      dispatch(setQuery(inputValue.trim()))
      dispatch(setSearchOpen(false))
      router.push(`/search?q=${encodeURIComponent(inputValue.trim())}`)
      setInputValue('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleClose()
    }
  }

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20 px-4"
      onClick={handleClose}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSearch} className="relative">
          <div className="flex items-center gap-4">
            <Search size={24} className="text-gray-400 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.header.searchPlaceholder}
              className="flex-1 text-lg outline-none text-gray-800 placeholder-gray-400"
              dir={isRTL ? 'rtl' : 'ltr'}
            />
            <button
              type="button"
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded transition"
              aria-label="Close search"
            >
              <X size={20} className="text-gray-600" />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

