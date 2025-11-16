'use client'

import { useState } from 'react'
import Image from 'next/image'
import ServiceModal from './service-modal'

export default function Services() {
  const [selectedService, setSelectedService] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const services = [
    { title: 'Legal Consultation Services', items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'] },
    { title: '.......... and Defense in All Cases', items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'] },
    { title: 'Services for Companies and Institutions', items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'] },
    { title: 'Establishing National and Foreign Companies', items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'] },
  ]

  const bottomServices = [
    { title: 'Foreign Investment Services' },
    { title: 'Banks and Financial Institutions' },
    { title: 'Contracts' },
    { title: 'Corporate Governance Services' },
    { title: 'Companies Liquidation' },
    { title: 'Internal Regulations for Companies' },
    { title: 'Notarization' },
    { title: 'Insurance' },
  ]

  const handleServiceClick = (service: any) => {
    setSelectedService(service)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedService(null)
  }

  return (
    <>
      <section 
        className="relative py-20 overflow-hidden min-h-[600px]"
        style={{
          backgroundImage: 'url(/placeholder.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#3D2817]/85 z-[1]" />
        
        <div className="relative z-[2] max-w-7xl mx-auto px-6">
          {/* Top Services Grid */}
          <div className="grid grid-cols-4 gap-6 mb-12">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="text-white cursor-pointer hover:bg-[#8B6F47]/20 p-4 rounded transition"
                onClick={() => handleServiceClick(service)}
              >
                <h3 className="font-semibold mb-4 text-sm text-white">{service.title}</h3>
                <ul className="space-y-2 text-xs opacity-80 text-white">
                  {service.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Section with Read More Button */}
          <div className="grid grid-cols-2 gap-8 items-center">
            {/* Left Services List */}
            <div className="text-white">
              <div className="grid grid-cols-2 gap-4">
                {bottomServices.slice(0, 4).map((service, idx) => (
                  <div
                    key={idx}
                    className="cursor-pointer hover:bg-[#8B6F47]/20 p-2 rounded transition"
                    onClick={() => handleServiceClick(service)}
                  >
                    <p className="text-sm font-medium text-white">{service.title}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => handleServiceClick(services[0])}
                className="mt-8 px-6 py-2 bg-white text-[#3D2817] font-semibold rounded hover:bg-gray-100 transition"
              >
                Read more
              </button>
            </div>

            {/* Right Profile Image */}
            <div className="flex justify-end">
              <div className="w-64 h-80 bg-[#643F2E] rounded overflow-hidden">
                <Image
                  src="/professional-man-portrait.png"
                  alt="Professional"
                  width={300}
                  height={350}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        service={selectedService}
      />
    </>
  )
}
