'use client'

import React, { useEffect } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import Link from 'next/link'
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks'
import { addSubscribedEmail, resetForm } from '@/lib/redux/slices/formSlice'
import { useTranslation } from '@/lib/hooks/useTranslation'

const emailValidationSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
})

export default function Footer() {
  const dispatch = useAppDispatch()
  const { submissionStatus, errorMessage, subscribedEmails } = useAppSelector((state) => state.form)
  const { t, isRTL } = useTranslation()

  useEffect(() => {
    // Reset form status after 3 seconds
    if (submissionStatus === 'success' || submissionStatus === 'error') {
      const timer = setTimeout(() => {
        dispatch(resetForm())
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [submissionStatus, dispatch])

  const handleSubmit = (values: { email: string }, { setSubmitting, resetForm }: any) => {
    dispatch(addSubscribedEmail(values.email))
    setSubmitting(false)
    if (!subscribedEmails.includes(values.email.toLowerCase().trim())) {
      resetForm()
    }
  }

  return (
    <footer className="bg-[#3D2817] text-white" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Newsletter Section */}
      <div className="border-b border-white/10 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-end gap-3 sm:gap-4">
            <Formik
              initialValues={{ email: '' }}
              validationSchema={emailValidationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, errors, touched }) => (
                <Form className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 flex-1 sm:flex-initial">
                  <div className="relative flex-1 sm:flex-initial w-full sm:w-auto">
                    <Field
                      type="email"
                      name="email"
                      placeholder={t.footer.emailPlaceholder}
                      className={`px-4 sm:px-6 py-2.5 bg-white text-gray-800 rounded-md outline-none w-full sm:w-64 text-sm ${
                        errors.email && touched.email ? 'border-2 border-red-500' : ''
                      }`}
                      dir={isRTL ? 'rtl' : 'ltr'}
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="absolute top-full mt-1 text-red-300 text-xs"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting || submissionStatus === 'submitting'}
                    className="px-6 sm:px-8 py-2.5 bg-[#4A3220] text-white rounded-md hover:bg-[#5A4230] transition text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {isSubmitting || submissionStatus === 'submitting'
                      ? t.footer.subscribe + '...'
                      : t.footer.subscribe}
                  </button>
                </Form>
              )}
            </Formik>

            {/* Success/Error Messages */}
            {submissionStatus === 'success' && (
              <div className="text-green-300 text-sm animate-fade-in">
                {t.footer.successMessage}
              </div>
            )}
            {submissionStatus === 'error' && errorMessage && (
              <div className="text-red-300 text-sm animate-fade-in">
                {t.footer.errorMessage}
              </div>
            )}

            <Link
              href="/contact"
              className="px-4 sm:px-6 py-2.5 text-white hover:opacity-80 transition text-sm whitespace-nowrap"
            >
              {t.footer.contacts}
            </Link>
            <div className="flex gap-3 sm:gap-4">
              <button className="hover:opacity-70 transition" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </button>
              <button className="hover:opacity-70 transition" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>
              <button className="hover:opacity-70 transition" aria-label="Google Plus">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.635 10.909v2.619h4.335c-.173 1.125-1.31 3.295-4.335 3.295-2.61 0-4.741-2.162-4.741-4.823s2.131-4.823 4.741-4.823c1.485 0 2.479.633 3.045 1.178l2.073-1.994c-1.33-1.245-3.056-1.995-5.118-1.995C3.412 4.365 0 7.785 0 12s3.412 7.635 7.635 7.635c4.41 0 7.332-3.098 7.332-7.461 0-.501-.054-.885-.12-1.265H7.635zm16.365 0h-2.183V8.726h-2.183v2.183h-2.182v2.181h2.182v2.184h2.183v-2.184H24z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="py-4 sm:py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 text-sm">
            <div className="flex flex-wrap gap-4 sm:gap-8 lg:gap-12">
              <a href="#about" className="text-white/90 hover:text-white transition whitespace-nowrap">
                {t.footer.about}
              </a>
              <a href="#strategy" className="text-white/90 hover:text-white transition whitespace-nowrap">
                {t.footer.strategy}
              </a>
              <a href="#advantages" className="text-white/90 hover:text-white transition whitespace-nowrap">
                {t.footer.advantages}
              </a>
              <a href="#responsibility" className="text-white/90 hover:text-white transition whitespace-nowrap">
                {t.footer.responsibility}
              </a>
              <a href="#services" className="text-white/90 hover:text-white transition whitespace-nowrap">
                {t.footer.services}
              </a>
            </div>
            <p className="text-white/70 text-sm whitespace-nowrap">{t.footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}