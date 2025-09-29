import { MessageCircle, Instagram, ExternalLink } from "lucide-react"

export default function DummyFooter() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo and Description Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                  </svg>
                </div>
              </div>
              <span className="text-xl font-semibold text-gray-900">AesthetiCare</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Experience personalized healthcare from the comfort of your home with our advanced telemedicine services.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-1">
            <h3 className="text-gray-900 font-medium mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Career
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="lg:col-span-1">
            <h3 className="text-gray-900 font-medium mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Support Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Security
                </a>
              </li>
            </ul>
          </div>

          {/* More Links */}
          <div className="lg:col-span-1">
            <h3 className="text-gray-900 font-medium mb-4">More</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Become Member
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-100">
          <p className="text-gray-500 text-sm">© AesthetiCare, 2023 Allright reserved</p>
        </div>
      </div>
    </footer>
  )
}
