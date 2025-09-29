import Img1 from '../../../src/MVA21.svg';
import Img2 from '../../../src/MVA22.svg';
import Img3 from '../../../src/MVA23.svg';
import { useEffect, useState } from 'react'

export default function AboutUs3() {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768)
      checkMobile()
      window.addEventListener('resize', checkMobile)
      return () => window.removeEventListener('resize', checkMobile)
    }, [])

    return (
      <div className={`min-h-screen bg-[#2E5266] text-white px-4 md:px-8 lg:px-16 ${isMobile ? 'py-12' : 'py-[60px]'}`}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h1 
              className="mb-6 sm:mb-8 leading-tight"
              style={{
                // fontFamily: '"Futura Bold", Sans-serif',
                // fontSize: 'clamp(48px, 10vw, 120px)',
                // fontWeight: 700,
                // lineHeight: 'clamp(48px, 10vw, 120px)',
                // color: '#FFFFFF'
                fontFamily: '"Inter", sans-serif',
                    fontSize: isMobile ? '36px' : '60px',
                    fontWeight: 800,
                    lineHeight: isMobile ? '38px' : '70px',
                    color: '#FFFFFF'
              }}
            >
              How We Can Help
            </h1>
            <p 
              className="leading-relaxed max-w-4xl mx-auto"
              style={{
                fontSize: isMobile ? '16px' : '18px',
                lineHeight: isMobile ? '28px' : '28px',
                fontFamily: '"Avenir Book", sans-serif',
                fontWeight: 300,
                color: '#FFFFFF'
              }}
            >
              At Vehicle Accidents Claims, we are dedicated to providing comprehensive support to individuals who have been impacted by motor vehicle accidents. To date, we've assisted thousands of accident victims in navigating the road to recovery. Our services are designed to help you understand your legal rights, access the right resources, and support your journey toward healing. We're here to guide you through every step of the process with honesty and care.
            </p>
          </div>
  
          {/* Services Section */}
          <div className={`space-y-12 sm:space-y-16 ${isMobile ? 'text-center' : ''}`}>
            {/* Provide Resources & Support */}
            <div className={`flex flex-col md:flex-row ${isMobile ? 'items-center' : 'items-start'} gap-6 sm:gap-8`}>
              <div className="flex-shrink-0">
                <div className="w-24 h-24 sm:w-18 sm:h-18 md:w-24 md:h-24 bg-[#FFEB1B] rounded-full flex items-center justify-center">
                  <img src={Img1} alt="Resources & Support" className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
                </div>
              </div>
              <div className="flex-1">
                <h2 
                  className="mb-4 sm:mb-6 leading-tight"
                  style={{
                    fontFamily: '"Futura Bold", Sans-serif',
                    fontSize: 'clamp(28px, 6vw, 36px)',
                    fontWeight: 700,
                    lineHeight: 'auto',
                    color: '#FFFFFF'
                  }}
                >
                  Provide Resources & Support
                </h2>
                <p 
                  className="mb-4 sm:mb-5 leading-relaxed"
                  style={{
                    fontSize: isMobile ? '16px' : '18px',
                    lineHeight: isMobile ? '24px' : '24px',
                    fontFamily: '"Avenir Book", sans-serif',
                    fontWeight: 300,
                    color: '#FFFFFF'
                  }}
                >
                  When individuals experience the aftermath of a motor vehicle accident, they often don't know where to turn for help or what steps to take next. This is a common reaction, but victims deserve the right support, no matter when the accident occurred. 
                </p>
                <p 
                  className="leading-relaxed"
                  style={{
                    fontSize: isMobile ? '16px' : '18px',
                    lineHeight: isMobile ? '24px' : '24px',
                    fontFamily: '"Avenir Book", sans-serif',
                    fontWeight: 300,
                    color: '#FFFFFF'
                  }}
                >
                 We connect accident victims with essential resources, including medical care, rehabilitation services, insurance guidance, and legal support. Our goal is to empower individuals to make informed decisions about their recovery and ensure they have the tools to rebuild their lives after an accident.
                </p>
              </div>
            </div>
  
            {/* Understand Rights & Options */}
            <div className={`flex flex-col md:flex-row ${isMobile ? 'items-center' : 'items-start'} gap-6 sm:gap-8`}>
              <div className="flex-shrink-0">
                <div className="w-24 h-24 sm:w-18 sm:h-18 md:w-24 md:h-24 bg-[#FFEB1B] rounded-full flex items-center justify-center">
                  <img src={Img2} alt="Rights & Options" className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
                </div>
              </div>
              <div className="flex-1">
                <h2 
                  className="mb-4 sm:mb-6 leading-tight"
                  style={{
                    fontFamily: '"Futura Bold", Sans-serif',
                    fontSize: 'clamp(28px, 6vw, 36px)',
                    fontWeight: 700,
                    lineHeight: 'auto',
                    color: '#FFFFFF'
                  }}
                >
                  Understand Rights & Options
                </h2>
                <p 
                  className="mb-4 sm:mb-5 leading-relaxed"
                  style={{
                    fontSize: isMobile ? '16px' : '18px',
                    lineHeight: isMobile ? '24px' : '24px',
                    fontFamily: '"Avenir Book", sans-serif',
                    fontWeight: 300,
                    color: '#FFFFFF'
                  }}
                >
                  After an accident, many victims are uncertain about their rights and legal options. Whether it's filing an insurance claim, pursuing legal action, or understanding the process of medical recovery, we offer the guidance and resources needed to explore all available options. 
                </p>
                <p 
                  className="leading-relaxed"
                  style={{
                    fontSize: isMobile ? '16px' : '18px',
                    lineHeight: isMobile ? '24px' : '24px',
                    fontFamily: '"Avenir Book", sans-serif',
                    fontWeight: 300,
                    color: '#FFFFFF'
                  }}
                >
                  At Vehicle Accidents Claims, we break down the legal complexities and connect you with trusted experts, helping you understand your options for compensation, recovery, and justice. Our mission is to make the process easier to navigate, so you can make empowered decisions about your path forward. 
                </p>
              </div>
            </div>
  
            {/* Helping Survivors Heal */}
            <div className={`flex flex-col md:flex-row ${isMobile ? 'items-center' : 'items-start'} gap-6 sm:gap-8`}>
              <div className="flex-shrink-0">
                <div className="w-24 h-24 sm:w-18 sm:h-18 md:w-24 md:h-24 bg-[#FFEB1B] rounded-full flex items-center justify-center">
                  <img src={Img3} alt="Helping Survivors Heal" className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
                </div>
              </div>
              <div className="flex-1">
                <h2 
                  className="mb-4 sm:mb-6 leading-tight"
                  style={{
                    fontFamily: '"Futura Bold", Sans-serif',
                    fontSize: 'clamp(28px, 6vw, 36px)',
                    fontWeight: 700,
                    lineHeight: 'auto',
                    color: '#FFFFFF'
                  }}
                >
                  Helping Survivors Heal
                </h2>
                <p 
                  className="mb-4 sm:mb-5 leading-relaxed"
                  style={{
                    fontSize: isMobile ? '16px' : '18px',
                    lineHeight: isMobile ? '24px' : '24px',
                    fontFamily: '"Avenir Book", sans-serif',
                    fontWeight: 300,
                    color: '#FFFFFF'
                  }}
                >
                  Every motor vehicle accident survivor's journey is unique, and so is their path to legal recovery. We're here to provide clear and transparent information about your legal options and guide you through the process of seeking justice. 
                </p>
                <p 
                  className="leading-relaxed"
                  style={{
                    fontSize: isMobile ? '16px' : '18px',
                    lineHeight: isMobile ? '24px' : '24px',
                    fontFamily: '"Avenir Book", sans-serif',
                    fontWeight: 300,
                    color: '#FFFFFF'
                  }}
                >
                  Whether it's filing an insurance claim, pursuing a lawsuit, or understanding your rights in the legal system, we connect you with trusted legal experts who can help. We'll ensure you have the right resources to navigate the legal complexities of your case and secure the settlement you deserve. Legal healing takes time, but we're committed to supporting you throughout the process and ensuring your rights are protected every step of the way. 
                </p>
              </div>
            </div>
          </div>
  
          {/* Video Section */}
          {/* <div className="mt-12 sm:mt-16">
            <div className="relative rounded-lg overflow-hidden aspect-video">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="How do you work with helping survivors"
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div> */}
        </div>
      </div>
    )
  }
  