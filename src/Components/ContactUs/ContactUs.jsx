import React, { useEffect, useState } from "react"
import { initEmailJS, sendContactEmail } from "../../config/emailjs"
import Img1 from "../../../src/CUNew.png";
import { Link } from "react-router-dom";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    additionalInfo: "",
    agreeToPrivacy: false,
  })

  const [isMobile, setIsMobile] = useState(false)
  const [errors, setErrors] = useState({})

  const handleInputChange = (field, value) => {
    if (field === "phone") {
      // Remove all non-digit characters
      let digits = value.replace(/\D/g, "");
      // Limit to 10 digits
      if (digits.length > 10) digits = digits.substring(0, 10);
      let formatted = "";
      if (digits.length > 0) {
        formatted = "(" + digits.substring(0, 3);
        if (digits.length > 3) {
          formatted += ")" + digits.substring(3, 10);
        }
      }
      setFormData((prev) => ({ ...prev, [field]: formatted }))
      // Real-time phone validation
      if (!/^\(\d{3}\)\d{7}$/.test(formatted)) {
        setErrors((prev) => ({ ...prev, phone: 'Phone number must be in the format (123)4567890 and exactly 10 digits.' }))
      } else {
        setErrors((prev) => { const { phone, ...rest } = prev; return rest })
      }
      return;
    }
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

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
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number is invalid.'
    }
    if (!formData.country.trim()) {
      newErrors.country = 'Country is required.'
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
    const { success, error } = await sendContactEmail(formData)
    if (success) {
      alert("Thanks! We received your message and will reach out shortly.")
      setFormData({ name: "", email: "", phone: "", country: "", additionalInfo: "", agreeToPrivacy: false })
    } else {
      console.error(error)
      alert("Sorry, something went wrong sending your message. Please try again.")
    }
  }

  const countries = [
    "United States",
    "Canada",
    "United Kingdom",
    "Australia",
    "Germany",
    "France",
    "Italy",
    "Spain",
    "Netherlands",
    "Belgium",
    "Switzerland",
    "Austria",
    "Sweden",
    "Norway",
    "Denmark",
    "Finland",
    "Ireland",
    "New Zealand",
    "Japan",
    "South Korea",
    "China",
    "India",
    "Brazil",
    "Mexico",
    "Argentina",
    "Chile",
    "Colombia",
    "Peru",
    "Venezuela",
    "South Africa",
    "Egypt",
    "Nigeria",
    "Kenya",
    "Morocco",
    "Tunisia",
    "Algeria",
    "Ghana",
    "Ethiopia",
    "Uganda",
    "Tanzania",
    "Zimbabwe",
    "Botswana",
    "Namibia",
    "Mozambique",
    "Angola",
    "Zambia",
    "Malawi",
    "Lesotho",
    "Eswatini",
    "Comoros"
  ]

  return (
    // <div className="min-h-screen bg-[#f5f6f7] p-4 md:p-8">
    <div className={`min-h-screen flex items-center justify-center px-4 md:px-8 ${isMobile ? 'py-12' : 'py-6 md:py-12'}`} style={{ backgroundColor: '#f5f6f7' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Column - Form */}
          <div className="space-y-6">
            <div className="space-y-4">
              {/* <h1 className="text-4xl md:text-5xl font-bold text-[#2E5266] leading-tight">
                <span style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: isMobile ? '70px' : '60px',
                    fontWeight: 900,
                    lineHeight: isMobile ? '70px' : '70px',
                    color: '#2E5266',
                    textAlign: isMobile ? 'center' : 'left',
                    display: 'block'
                  }} className="relative">
                  Get Legal Help
                  <div className="absolute -bottom-2 left-0 w-full h-2 bg-[#FFEB1B]"></div>
                </span>
              </h1> */}
              <div className="relative">
              <h2 
                className="leading-tight"
                // style={{
                //   fontFamily: '"Inter", sans-serif',
                //   fontSize: isMobile ? '70px' : '60px',
                //   fontWeight: 900,
                //   lineHeight: isMobile ? '70px' : '70px',
                //   color: '#2E5266',
                //   textAlign: isMobile ? 'center' : 'left'
                // }}
                style={{
                  // fontFamily: '"Inter", sans-serif',
                  // fontSize: isMobile ? '70px' : '100px',
                  // fontWeight: 900,
                  // lineHeight: isMobile ? '70px' : '100px',
                  // color: '#2E5266',
                  // textAlign: isMobile ? 'center' : 'left',
                  // margin: 0
                  fontFamily: '"Inter", sans-serif',
                    fontSize: isMobile ? '70px' : '100px',
                    fontWeight: 900,
                    lineHeight: isMobile ? '70px' : '100px',
                    color: '#2E5266',
                    textAlign: isMobile ? 'center' : 'left',
                    display: 'block'
                }}
              >
                
                <span style={{ marginBottom: '16px', display: 'inline-block' }}>Get Legal Help</span>
              </h2>
              <div className="absolute bottom-0 left-0 w-full h-2 bg-[#FFEB1B] transform translate-y-2"></div>
            </div>
              <p className="text-[#2E5266] leading-relaxed pt-4" style={{
                fontSize: isMobile ? '18px' : '18px',
                lineHeight: isMobile ? '28px' : '35px',
                fontFamily: '"Avenir Book", sans-serif',
                fontWeight: 400,
                textAlign: isMobile ? 'center' : 'left'
                
              }}>
                Our legal will reach out to you as soon as possible with more information regarding your legal rights and options.
                {/* <br /> */}
                {/* information regarding your legal rights and options. */}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name and Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Name *"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] focus:border-transparent"
                    style={{ fontFamily: 'Inter, sans-serif' }}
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] focus:border-transparent"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                    required
                  />
                  {errors.email && <span className="text-red-500 text-xs">{errors.email}</span>}
                </div>
              </div>

              {/* Phone and Country Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="Phone *"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] focus:border-transparent"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                    required
                  />
                  {errors.phone && <span className="text-red-500 text-xs">{errors.phone}</span>}
                </div>
                <div className="relative">
                  <select 
                    value={formData.country}
                    onChange={(e) => handleInputChange("country", e.target.value)}
                    className="w-full appearance-none pr-10 px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] focus:border-transparent"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                    required
                  >
                    <option value="">Country *</option>
                    {countries.map((country) => (
                      <option key={country} value={country} style={{ fontFamily: 'Inter, sans-serif' }}>
                        {country}
                      </option>
                    ))}
                  </select>
                  {errors.country && <span className="text-red-500 text-xs">{errors.country}</span>}
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-600">
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M5.23 7.18a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0L5.18 8.29a.75.75 0 0 1 .02-1.08z"/>
                    </svg>
                  </span>
                </div>
              </div>

              {/* Additional Info */}
              <div>
                <textarea
                  value={formData.additionalInfo}
                  onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-sm min-h-[120px] resize-none focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] focus:border-transparent"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                  placeholder="If you feel comfortable, please tell us more details about what happened and what type of assistance you're seeking."
                />
              </div>

              {/* Privacy Policy */}
              <div className="flex items-start space-x-2">
                <label htmlFor="privacy" className="relative mt-1 w-4 h-4 flex items-center justify-center">
                  <input
                    type="checkbox"
                    id="privacy"
                    checked={formData.agreeToPrivacy}
                    onChange={(e) => handleInputChange("agreeToPrivacy", e.target.checked)}
                    className="peer absolute w-4 h-4 opacity-0 cursor-pointer"
                  />
                  <span
                    className="block w-4 h-4 rounded border transition-colors duration-200"
                    style={{
                      border: `2px solid #2E5266`,
                      background: formData.agreeToPrivacy ? '#2E5266' : '#fff',
                    }}
                  ></span>
                </label>
                <label htmlFor="privacy" className="text-[10px] text-[#2E5266] leading-relaxed">
                  I agree to the <Link to="/privacy-policy" style={{ color: '#2E5266', textDecoration: 'underline' }} className="text-blue-600 underline">Privacy policy</Link> and <Link to="/disclaimer" style={{ color: '#2E5266', textDecoration: 'underline' }} className="text-blue-600 underline">Disclaimer</Link> and give my express written consent, affiliates and/or lawyer to contact me at the number provided above, even if this number is a wireless number or if I am presently listed on a Do Not Call list. I understand that I may be contacted by telephone, email, text message or mail regarding case options and that I may be called using automatic dialing equipment. Message and data rates may apply. My consent does not require purchase. This is Legal advertising.
                  <br />
                  {/* <Link to="/privacy-policy" className="text-blue-600 underline">View Privacy Policy</Link> */}
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#2E5266] hover:bg-[#2E5266] text-white font-medium py-3 text-sm rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFEB1B] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!formData.agreeToPrivacy}
              >
                Submit
              </button>
            </form>
          </div>

          {/* Right Column - Image and Text */}
          <div className="relative flex flex-col items-center lg:items-end space-y-4">
            {/* Yellow Badge */}
            {/* <div className="absolute top-0 left-1/2 lg:left-0 transform -translate-x-1/2 lg:translate-x-0 z-10">
              <div className="w-20 h-20 bg-[#FFEB1B] rounded-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-[10px] font-bold text-black leading-tight">
                    HELPING
                    <br />
                    SURVIVORS
                  </div>
                </div>
              </div>
            </div> */}

            <div className="h-8 lg:h-12"></div>

            <div className="relative">
              <img
                src={Img1}
                alt="Dummy Google image"
                className="w-full h-auto rounded-lg"
              />
            </div>

            <div className="w-px h-24 border-l-2 border-dotted border-gray-400 mx-auto"></div>

            {/* Help Text */}
            <div className="text-center max-w-xs mx-auto">
              <p className="text-[#2E5266] font-medium text-sm leading-relaxed italic">
                We’re here to help victims of motor vehicle accidents understand their legal rights and pursue the settlements they deserve.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
