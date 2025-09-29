"use client"

import { useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import Logo1 from "../../../src/Logo1.svg"

export default function Navbar({ className = "" }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true
    if (path === "/about" && location.pathname === "/about") return true
    if (path === "/motor-vehicle-accident-claims" && location.pathname === "/motor-vehicle-accident-claims") return true
    return false
  }

  const navItems = [
    {
      title: "ABOUT US",
      options: ["Our Mission", "Our Team", "Success Stories", "Contact Us"]
    },
    {
      title: "RIDESHARE ASSAULT",
      options: ["Uber Assault", "Lyft Assault", "Taxi Assault", "Legal Process"]
    },
    {
      title: "WORKPLACE SEXUAL ASSAULT",
      options: ["Harassment", "Hostile Environment", "Retaliation", "EEOC Claims"]
    },
    {
      title: "JUVENILE DETENTION ABUSE",
      options: ["Physical Abuse", "Emotional Abuse", "Neglect", "Legal Rights"]
    },
    {
      title: "OTHER ABUSE",
      options: ["Domestic Violence", "Elder Abuse", "Institutional Abuse", "Reporting"]
    },
    {
      title: "RESOURCES",
      options: ["Legal Help", "Support Groups", "Emergency Contacts", "Educational Materials", "FAQ"]
    },
  ]

  const handleMouseEnter = (index) => {
    setActiveDropdown(index)
  }

  const handleMouseLeave = () => {
    setActiveDropdown(null)
  }

  return (
    <nav className={`bg-[#2E5266] text-white fixed !important top-0 left-0 right-0 w-full z-[1000] ${className}`}>
      {/* Main header */}
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo and brand */}
          <div className="flex items-center space-x-3">
            {/* <div className="bg-[#FFEB1B] w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center">
              <img src={Logo1} alt="Logo" className="w-8 h-8 lg:w-10 lg:h-10" />
            </div> */}
            <img src={Logo1} alt="Logo" className="h-8 lg:h-10" />
          </div>

          {/* Navigation menu - between logo and CTA button */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* <Link 
              to="/motor-vehicle-accident-claims" 
              onClick={() => window.scrollTo(0, 0)}
              className="relative text-white hover:text-[#FFEB1B] transition-colors font-medium text-sm lg:text-base group no-underline"
            >
              DETAIL PAGE
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FFEB1B] transition-all duration-300 ${
                isActive("/detail") ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </Link> */}
            <Link 
              to="/" 
              onClick={() => window.scrollTo(0, 0)}
              className="relative text-white hover:text-[#FFEB1B] transition-colors font-semibold text-base group no-underline"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Home
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FFEB1B] transition-all duration-300 ${
                isActive("/") ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </Link>
            <Link 
              to="/about" 
              onClick={() => window.scrollTo(0, 0)}
              className="relative text-white hover:text-[#FFEB1B] transition-colors font-semibold text-base group no-underline"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              About
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FFEB1B] transition-all duration-300 ${
                isActive("/about") ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </Link>
            <Link 
              to="/motor-vehicle-accident-claims" 
              onClick={() => window.scrollTo(0, 0)}
              className="relative text-white hover:text-[#FFEB1B] transition-colors font-semibold text-base group no-underline"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Claims Process
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FFEB1B] transition-all duration-300 ${
                isActive("/motor-vehicle-accident-claims") ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden sm:block flex items-center space-x-4">
            {/* <Link 
              to="/duck" 
              className="text-yellow-400 hover:text-white transition-colors text-sm font-medium"
            >
              3D Duck Model
            </Link> */}
            <Link 
              to="/contact" 
              onClick={() => window.scrollTo(0, 0)}
              className="border-2 border-[#FFEB1B] text-[#FFEB1B] px-4 lg:px-6 py-2 font-semibold text-base hover:bg-[#FFEB1B] hover:text-black transition-colors no-underline"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              GET LEGAL HELP
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="sm:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-white/20">
          <div className="px-4 py-4 space-y-3">
            {/* <Link 
              to="/motor-vehicle-accident-claims" 
              onClick={() => {
                setIsMobileMenuOpen(false)
                window.scrollTo(0, 0)
              }}
              className="relative block text-white hover:text-[#FFEB1B] transition-colors font-medium text-sm py-2 group no-underline"
            >
              CLAIMS PROCESS
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FFEB1B] transition-all duration-300 ${
                isActive("/motor-vehicle-accident-claims") ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </Link> */}
            {/* <Link 
              to="/contact" 
              onClick={() => {
                setIsMobileMenuOpen(false)
                window.scrollTo(0, 0)
              }}
              className="inline-block border-2 border-[#FFEB1B] text-[#FFEB1B] px-4 py-2 font-bold text-sm hover:bg-[#FFEB1B] hover:text-black transition-colors no-underline"
            >
              GET LEGAL HELP
            </Link> */}
            <Link 
              to="/" 
              onClick={() => {
                setIsMobileMenuOpen(false)
                window.scrollTo(0, 0)
              }}
              className="relative block text-white hover:text-[#FFEB1B] transition-colors font-semibold text-base py-2 group no-underline"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Home
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FFEB1B] transition-all duration-300 ${
                isActive("/") ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </Link>
            <Link 
              to="/about" 
              onClick={() => {
                setIsMobileMenuOpen(false)
                window.scrollTo(0, 0)
              }}
              className="relative block text-white hover:text-[#FFEB1B] transition-colors font-semibold text-base py-2 group no-underline"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              About
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FFEB1B] transition-all duration-300 ${
                isActive("/about") ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </Link>
            <Link 
              to="/motor-vehicle-accident-claims" 
              onClick={() => {
                setIsMobileMenuOpen(false)
                window.scrollTo(0, 0)
              }}
              className="relative block text-white hover:text-[#FFEB1B] transition-colors font-semibold text-base py-2 group no-underline"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Claims Process
              <span className={`absolute bottom-0 left-0 h-0.5 bg-[#FFEB1B] transition-all duration-300 ${
                isActive("/motor-vehicle-accident-claims") ? "w-full" : "w-0 group-hover:w-full"
              }`}></span>
            </Link>
            <Link 
              to="/contact" 
              onClick={() => {
                setIsMobileMenuOpen(false)
                window.scrollTo(0, 0)
              }}
              className="inline-block border-2 border-[#FFEB1B] text-[#FFEB1B] px-4 py-2 font-semibold text-base hover:bg-[#FFEB1B] hover:text-black transition-colors no-underline"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              GET LEGAL HELP
            </Link>
          </div>
        </div>
      )}

      {/* Mobile CTA Button intentionally hidden */}
    </nav>
  )
}
