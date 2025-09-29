import Img1 from '../../../src/U1.svg';
import Img2 from '../../../src/U2.svg';
import Img3 from '../../../src/U3.svg';
import { Link } from "react-router-dom"
import { useState, useEffect } from 'react';

export default function HomeMain2() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  return (
    <section className={`px-4 bg-white ${isMobile ? 'py-12' : 'py-[60px]'}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 
            className="text-[#2E5266] mb-6 tracking-wider" 
            style={{
              fontFamily: '"Futura Bold"',
              fontSize: isMobile ? '40px' : '60px',
              fontWeight: 900
            }}
          >
            How We Can Help
          </h1>
          <p 
            className="text-[#0A2427] max-w-4xl mx-auto leading-relaxed" 
            style={{
              fontFamily: '"K2D", sans-serif',
              fontSize: '18px',
              fontWeight: 400,
              fontStyle: 'normal',
              lineHeight: 'auto',
              letterSpacing: '0',
              color: '#2E5266'
            }}
          >
          Helping accident victims with the right resources to pursue justice and healing. We offer the information, connections, and guidance needed to navigate the aftermath of a motor vehicle accident. 
          </p>
        </div>

        {/* Three Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Legal Help */}
          <div className="text-center flex flex-col h-full bg-white rounded-l-lg md:rounded-l-lg md:rounded-r-none p-8 transition-shadow duration-300">
            <div className="w-24 h-24 mx-auto mb-2 bg-[#2E5266] rounded-full flex items-center justify-center">
              <img src={Img1} alt="Image 1" className="w-12 h-12" />
            </div>
            <h2 
              className="mb-2" 
              style={{
                fontFamily: '"Futura Book"',
                color: '#2E5266',
                fontSize: isMobile ? '28px' : '35px',
                fontWeight: 400
              }}
            >
              Legal Help
            </h2>
            <p 
              className="mb-8 leading-relaxed px-2 flex-grow" 
              style={{
                fontFamily: '"K2D", sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                fontStyle: 'normal',
                lineHeight: 'auto',
                letterSpacing: '0',
                color: '#2E5266'
              }}
            >
            We provide support in filing accident claims and ensure you understand your rights to recover medical costs, lost wages, and other expenses.
            </p>
            {/* <button className="bg-[#FFEB1B] hover:bg-[#b8e635] text-[#2E5266] font-semibold px-8 py-3 rounded-md text-lg transition-colors duration-200">
              Get Help
            </button> */}
            <Link 
                  to="/contact" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="bg-[#FFEB1B] hover:bg-[#b8e635] text-[#2E5266] font-semibold px-8 py-3 rounded-md text-lg transition-colors duration-200 text-decoration-none"
                >
                  Get Help
                </Link>
          </div>

          {/* Introductions */}
          <div className="text-center flex flex-col h-full bg-white p-8 transition-shadow duration-300 border-l border-r border-[#F5F6F7]">
            <div className="w-24 h-24 mx-auto mb-2 bg-[#2E5266] rounded-full flex items-center justify-center">
              {/* <svg className="w-12 h-12 text-[#1e1b4b]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 16.08C17.24 16.08 16.56 16.38 16.04 16.85L8.91 12.7C8.96 12.47 9 12.24 9 12S8.96 11.53 8.91 11.3L15.96 7.19C16.5 7.69 17.21 8 18 8C19.66 8 21 6.66 21 5S19.66 2 18 2 15 3.34 15 5C15 5.24 15.04 5.47 15.09 5.7L8.04 9.81C7.5 9.31 6.79 9 6 9C4.34 9 3 10.34 3 12S4.34 15 6 15C6.79 15 7.5 14.69 8.04 14.19L15.16 18.34C15.11 18.55 15.08 18.77 15.08 19C15.08 20.61 16.39 21.92 18 21.92S20.92 20.61 20.92 19C20.92 17.39 19.61 16.08 18 16.08Z" />
              </svg> */}
              <img src={Img2} alt="Image 1" className="w-12 h-12" />
            </div>
            <h2 
              className="mb-2" 
              style={{
                fontFamily: '"Futura Book"',
                color: '#2E5266',
                fontSize: isMobile ? '28px' : '35px',
                fontWeight: 400
              }}
            >
              Introductions
            </h2>
            <p 
              className="mb-8 leading-relaxed px-2 flex-grow" 
              style={{
                fontFamily: '"K2D", sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                fontStyle: 'normal',
                lineHeight: 'auto',
                letterSpacing: '0',
                color: '#2E5266'
              }}
            >
            We can connect you with experienced lawyers who specialize in motor vehicle accidents and will advocate for your rights. 
            </p>
            {/* <button className="bg-[#FFEB1B] hover:bg-[#b8e635] text-[#2E5266] font-semibold px-8 py-3 rounded-md text-lg transition-colors duration-200">
              Get Support
            </button> */}
            <Link 
                  to="/contact" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="bg-[#FFEB1B] hover:bg-[#b8e635] text-[#2E5266] font-semibold px-8 py-3 rounded-md text-lg transition-colors duration-200 text-decoration-none"
                >
                  Get Support
                </Link>
          </div>

          {/* Information */}
          <div className="text-center flex flex-col h-full bg-white rounded-r-lg md:rounded-r-lg md:rounded-l-none p-8 transition-shadow duration-300">
            <div className="w-24 h-24 mx-auto mb-2 bg-[#2E5266] rounded-full flex items-center justify-center">
                {/* <svg className="w-12 h-12 text-[#1e1b4b]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 7.5V9M15 11.5V9.5L21 9V11L15 11.5ZM11 15.5V13.5L5 14V16L11 15.5ZM11 18.5V16.5L5 17V19L11 18.5ZM12 8L14 10L12 12L10 10L12 8Z" />
                </svg> */}
              <img src={Img3} alt="Image 1" className="w-12 h-12" />
            </div>
            <h2 
              className="mb-2" 
              style={{
                fontFamily: '"Futura Book"',
                color: '#2E5266',
                fontSize: isMobile ? '28px' : '35px',
                fontWeight: 400
              }}
            >
              Information
            </h2>
            <p 
              className="mb-8 leading-relaxed px-2 flex-grow" 
              style={{
                fontFamily: '"K2D", sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                fontStyle: 'normal',
                lineHeight: 'auto',
                letterSpacing: '0',
                color: '#2E5266'
              }}
            >
            Get expert guidance on the claims process, handling insurance companies, and understanding your settlement options to make informed decisions. 

            </p>
            {/* <button className="bg-[#FFEB1B] hover:bg-[#b8e635] text-[#2E5266] font-semibold px-8 py-3 rounded-md text-lg transition-colors duration-200">
              Get Informed
            </button> */}
            <Link 
                  to="/contact" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="bg-[#FFEB1B] hover:bg-[#b8e635] text-[#2E5266] font-semibold px-8 py-3 rounded-md text-lg transition-colors duration-200 text-decoration-none"
                >
                  Get Informed
                </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
