"use client"

import React from "react"

import { useEffect, useState } from "react"
import { initEmailJS, sendHome1Email } from "../../config/emailjs"

export default function Home1() {
  const [isMobile, setIsMobile] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    details: "",
    agreeToPolicy: false,
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    initEmailJS()
  }, [])

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid.'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.'
    } else if (!/^\(\d{3}\)\d{7}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be in the format (123)4567890 and exactly 10 digits.'
    }
    if (!formData.state.trim()) {
      newErrors.state = 'State is required.'
    }
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    const { success, error } = await sendHome1Email(formData)
    if (success) {
      alert("Thanks! We received your details and will reach out shortly.")
      setFormData({ name: "", email: "", phone: "", state: "", details: "", agreeToPolicy: false })
    } else {
      console.error(error)
      alert("Sorry, something went wrong sending your message. Please try again.")
    }
  }

  const handleInputChange = (field, value) => {
    if (field === "phone") {
      let digits = value.replace(/\D/g, "");
      if (digits.length > 10) digits = digits.substring(0, 10);
      let formatted = "";
      if (digits.length > 0) {
        formatted = "(" + digits.substring(0, 3);
        if (digits.length > 3) {
          formatted += ")" + digits.substring(3, 10);
        }
      }
      setFormData((prev) => ({ ...prev, [field]: formatted }))
      if (!/^\(\d{3}\)\d{7}$/.test(formatted)) {
        setErrors((prev) => ({ ...prev, phone: 'Phone number must be in the format (123)4567890 and exactly 10 digits.' }))
      } else {
        setErrors((prev) => { const { phone, ...rest } = prev; return rest })
      }
      return;
    }
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const states = [
    "Alabama",
    "Alaska",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "Florida",
    "Georgia",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Pennsylvania",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming",
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f6f7' }}>
    {/* <div className={`min-h-screen flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`} style={{ backgroundColor: '#f5f6f7' }}> */}
      <div className="container mx-auto px-4 py-8 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Column - Content */}
          <div className={`space-y-8 flex flex-col ${!isMobile ? 'justify-center h-full min-h-[500px]' : ''}`}> 
            <div className="space-y-6">
              <h1 
                className="leading-tight"
                // style={{
                //   fontFamily: '"Inter", sans-serif',
                //   fontSize: isMobile ? '35px' : '72px',
                //   fontWeight: 700,
                //   lineHeight: isMobile ? '40px' : '72px',
                //   color: '#2E5266',
                //   textAlign: isMobile ? 'center' : 'left',
                //   fontWeight: 900
                // }}
                style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: isMobile ? '70px' : '100px',
                    fontWeight: 900,
                    lineHeight: isMobile ? '70px' : '100px',
                    color: '#2E5266',
                    textAlign: isMobile ? 'center' : 'left'
                  }}
              >
                Motor Vehicle Accident Lawsuit
                <div className="h-2 w-full mt-2" style={{ backgroundColor: '#FFEB1B' }}></div>
              </h1>

              <div className="leading-relaxed space-y-4">
                <p 
                  style={{
              fontFamily: '"K2D", sans-serif',
              fontSize: '18px',
              fontWeight: 400,
              fontStyle: 'normal',
              lineHeight: 'auto',
              letterSpacing: '0',
              display: 'block',
              color: '#2E5266',
              textAlign: isMobile ? 'center' : 'left'
            }}
                >
                  If you have been involved in a motor vehicle accident, it's important to understand your rights and legal
                  options for seeking justice.
                </p>
              </div>
            </div>

            {/* Circular Badge */}
            
          </div>

          {/* Right Column - Form */}
          <div className="bg-slate-800 p-8 rounded-lg" style={{ backgroundColor: '#FFFFFF' }}>
            <div className="space-y-6">
              <div className="space-y-3">
                <h2 
                  className="leading-tight"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: isMobile ? '24px' : '28px',
                    fontWeight: 700,
                    lineHeight: isMobile ? '30px' : 'auto',
                    letterSpacing: '0',
                    color: '#2E5266',
                    textAlign: isMobile ? 'center' : 'left'
                  }}
                >
                  Have you experienced sexual assault or abuse?
                </h2>
                <p 
                  className="leading-relaxed"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: isMobile ? '16px' : '16px',
                    fontWeight: 400,
                    lineHeight: isMobile ? '20px' : 'auto',
                    letterSpacing: '0',
                    color: '#2E5266',
                    textAlign: isMobile ? 'center' : 'left'
                  }}
                >
                  We can help answer your questions and connect you with a lawyer to evaluate your case.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Name *"
                      className="w-full px-3 py-2 bg-[#F5F6F7] border-0 text-slate-800 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] min-h-[40px]"
                      style={{ color: '#2E5266', border: '1px solid #2E5266', backgroundColor: '#F5F6F7', fontFamily: 'Inter, sans-serif' }}
                      required
                    />
                    {errors.name && <span className="text-red-500 text-xs">{errors.name}</span>}
                  </div>
                  <div>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="Email *"
                      className="w-full px-3 py-2 bg-[#F5F6F7] border-0 text-slate-800 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] min-h-[40px]"
                      style={{ color: '#2E5266', border: '1px solid #2E5266', backgroundColor: '#F5F6F7', fontFamily: 'Inter, sans-serif' }}
                      required
                    />
                    {errors.email && <span className="text-red-500 text-xs">{errors.email}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="Phone *"
                      className="w-full px-3 py-2 bg-[#F5F6F7] border-0 text-slate-800 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] min-h-[40px]"
                      style={{ color: '#2E5266', border: '1px solid #2E5266', backgroundColor: '#F5F6F7', fontFamily: 'Inter, sans-serif' }}
                      required
                    />
                    {errors.phone && <span className="text-red-500 text-xs">{errors.phone}</span>}
                  </div>
                  <div className="relative">
                    <select
                      value={formData.state}
                      onChange={(e) => handleInputChange("state", e.target.value)}
                      className="w-full appearance-none pr-10 px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] focus:border-transparent"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      required
                    >
                      <option value="">State *</option>
                      {states.map((state) => (
                        <option key={state} value={state} style={{ fontFamily: 'Inter, sans-serif' }}>
                          {state}
                        </option>
                      ))}
                    </select>
                    {errors.state && <span className="text-red-500 text-xs">{errors.state}</span>}
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[#2E5266]">
                      <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0L5.21 8.29a.75.75 0 0 1 .02-1.08z"/>
                      </svg>
                    </span>
                  </div>
                </div>

                <div>
                  <textarea
                    value={formData.details}
                    onChange={(e) => handleInputChange("details", e.target.value)}
                    className="w-full px-3 py-2 bg-[#F5F6F7] border-0 text-slate-800 rounded-md focus:outline-none focus:ring-2 min-h-[120px] resize-none"
                    style={{ focusRing: '2px solid #FFEB1B', color: '#2E5266', border: '1px solid #2E5266', backgroundColor: '#F5F6F7', fontFamily: 'Inter, sans-serif' }}
                    placeholder="If you feel comfortable, please tell us more details about what happened."
                    rows={4}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <label htmlFor="privacy-policy" className="relative mt-1 w-4 h-4 flex items-center justify-center">
                      <input
                        type="checkbox"
                        id="privacy-policy"
                        checked={formData.agreeToPolicy}
                        onChange={(e) => handleInputChange("agreeToPolicy", e.target.checked)}
                        className="peer absolute w-4 h-4 opacity-0 cursor-pointer"
                      />
                      <span
                        className="block w-4 h-4 rounded border transition-colors duration-200"
                        style={{
                          border: `2px solid #2E5266`,
                          background: formData.agreeToPolicy ? '#2E5266' : '#fff',
                        }}
                      ></span>
                    </label>
                    <label 
                      htmlFor="privacy-policy" 
                      className="leading-relaxed"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: isMobile ? '9px' : '14px', // reduced font size
                        fontWeight: 400,
                        lineHeight: isMobile ? '18px' : '22px', // increased line height
                        letterSpacing: '0',
                        color: '#2E5266'
                      }}
                    >
                      I agree to the <a href="/privacy-policy" style={{ color: '#2E5266', textDecoration: 'underline' }}>Privacy policy</a> and <a href="/disclaimer" style={{ color: '#2E5266', textDecoration: 'underline' }}>Disclaimer</a> and give my express written consent, affiliates and/or lawyer to contact me at the number provided above, even if this number is a wireless number or if I am presently listed on a Do Not Call list. I understand that I may be contacted by telephone, email, text message or mail regarding case options and that I may be called using automatic dialing equipment. Message and data rates may apply. My consent does not require purchase. This is Legal advertising.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: formData.agreeToPolicy ? '#2E5266' : '#FFFFFF',
                      color: formData.agreeToPolicy ? '#FFFFFF' : '#2E5266',
                      border: '2px solid #2E5266',
                      fontFamily: '"Inter", sans-serif',
                      fontSize: isMobile ? '20px' : '23px',
                      fontWeight: 700
                    }}
                    disabled={!formData.agreeToPolicy}
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
