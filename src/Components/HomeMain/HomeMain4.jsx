import { Card, CardContent } from "../ui/Card"
import { Link } from "react-router-dom"
import UN1 from "../../../src/UN1.svg";
import UN2 from "../../../src/UN2.svg";
import UN3 from "../../../src/UN3.svg";
import UN4 from "../../../src/UN4.svg";
import UN5 from "../../../src/UN5.svg";
import UN6 from "../../../src/UN6.svg";
import { useState, useEffect } from 'react';

export default function Home4() {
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
    <div className={`min-h-screen bg-[#2E5266] text-white ${isMobile ? 'py-12' : 'py-[60px]'}`}>
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 
            className="mb-6 text-white" 
            style={{ 
              fontFamily: 'Futura Bold, sans-serif', 
              fontWeight: 800,
              fontSize: isMobile ? '40px' : '60px',
              lineHeight: isMobile ? '50px' : '80px'
            }}
          >
          Injured in an Accident?<br />
          Your Road to Justice Starts Here!
          </h1>
          <p 
            className="text-white max-w-2xl mx-auto leading-relaxed"
            style={{
              fontFamily: '"K2D", sans-serif',
              fontSize: '18px',
              fontWeight: 400,
              fontStyle: 'normal',
              lineHeight: 'auto',
              letterSpacing: '0'
            }}
          >
          Whether it's a car, truck, motorcycle, or rideshare accident, we're here to help you understand your legal rights and navigate the claims process.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Car Accidents Card */}
          <Card className="group bg-[#2E5266] text-white h-full shadow-lg rounded-lg border-2 border-white hover:!border-[#FFEB1B] transition-all duration-300">
            <CardContent className="p-6 flex flex-col h-full">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 mx-auto group-hover:!bg-[#FFEB1B] transition-all duration-300">
                <img src={UN1} alt="Car Accidents" className="w-12 h-12" />
              </div>
              <h3 
                className="font-bold text-center mb-4 text-white transition-colors duration-200"
                style={{
                  fontSize: isMobile ? '16px' : '18px'
                }}
              >
              Car Accidents 
              </h3>
              <p 
                className="text-gray-300 text-center mb-6 flex-grow"
                style={{
                  fontFamily: '"K2D", sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  lineHeight: 'auto',
                  letterSpacing: '0'
                }}
              >
              Understand what constitutes a car accident, your legal rights, and the steps you can take to seek justice and support for your injuries. 
              </p>
              <div className="text-center">
                <Link 
                  to="/motor-vehicle-accident-claims" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center text-white font-semibold group-hover:!text-[#FFEB1B] transition-colors duration-200 no-underline"
                >
                  Learn More About Your Rights <span className="ml-1 group-hover:!text-[#FFEB1B] transition-colors duration-200">&gt;</span>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Truck Accidents Card */}
          <Card className="group bg-[#2E5266] text-white h-full shadow-lg rounded-lg border-2 border-white hover:!border-[#FFEB1B] transition-all duration-300">
            <CardContent className="p-6 flex flex-col h-full">
              {/* <div className="w-16 h-16 bg-transparent border-2 border-white rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.22.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                </svg>
              </div> */}
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 mx-auto group-hover:!bg-[#FFEB1B] transition-all duration-300">
                <img src={UN2} alt="Car Accidents" className="w-12 h-12" />
              </div>
              <h3 
                className="font-bold text-center mb-4 text-white transition-colors duration-200"
                style={{
                  fontSize: isMobile ? '16px' : '18px'
                }}
              >
              Truck / 18-Wheeler Accidents 
              </h3>
              <p 
                className="text-gray-300 text-center mb-6 flex-grow"
                style={{
                  fontFamily: '"K2D", sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  lineHeight: 'auto',
                  letterSpacing: '0'
                }}
              >
              Learn about the complexities of truck accidents, including large vehicles like 18-wheelers, and the legal options available to protect your rights. 
              </p>
              <div className="text-center">
                <Link 
                  to="/motor-vehicle-accident-claims" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center text-white font-semibold group-hover:!text-[#FFEB1B] transition-colors duration-200 no-underline"
                >
                  Learn More About Your Rights <span className="ml-1 group-hover:!text-[#FFEB1B] transition-colors duration-200">&gt;</span>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Motorcycle Accidents Card */}
          <Card className="group bg-[#2E5266] text-white h-full shadow-lg rounded-lg border-2 border-white hover:!border-[#FFEB1B] transition-all duration-300">
            <CardContent className="p-6 flex flex-col h-full">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 mx-auto group-hover:!bg-[#FFEB1B] transition-all duration-300">
                <img src={UN3} alt="Car Accidents" className="w-12 h-12" />
              </div>
              <h3 
                className="font-bold text-center mb-4 text-white transition-colors duration-200"
                style={{
                  fontSize: isMobile ? '16px' : '18px'
                }}
              >
              Motorcycle Accidents 
              </h3>
              <p 
                className="text-gray-300 text-center mb-6 flex-grow"
                style={{
                  fontFamily: '"K2D", sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  lineHeight: 'auto',
                  letterSpacing: '0'
                }}
              >
              If you've been involved in a motorcycle accident, find out what your legal options are and how you can pursue justice for any injuries sustained.
              </p>
              <div className="text-center">
                <Link 
                  to="/motor-vehicle-accident-claims" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center text-white font-semibold group-hover:!text-[#FFEB1B] transition-colors duration-200 no-underline"
                >
                  Learn More About Your Rights <span className="ml-1 group-hover:!text-[#FFEB1B] transition-colors duration-200">&gt;</span>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Pedestrian Accidents Card */}
          <Card className="group bg-[#2E5266] text-white h-full shadow-lg rounded-lg border-2 border-white hover:!border-[#FFEB1B] transition-all duration-300">
            <CardContent className="p-6 flex flex-col h-full">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 mx-auto group-hover:!bg-[#FFEB1B] transition-all duration-300">
                <img src={UN4} alt="Car Accidents" className="w-12 h-12" />
              </div>
              <h3 
                className="font-bold text-center mb-4 text-white transition-colors duration-200"
                style={{
                  fontSize: isMobile ? '16px' : '18px'
                }}
              >
              Pedestrian Accidents
              </h3>
              <p 
                className="text-gray-300 text-center mb-6 flex-grow"
                style={{
                  fontFamily: '"K2D", sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  lineHeight: 'auto',
                  letterSpacing: '0'
                }}
              >
              Discover your rights if you've been hit as a pedestrian. We'll help you understand how to take action against the responsible parties.
              </p>
              <div className="text-center">
                <Link 
                  to="/motor-vehicle-accident-claims" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center text-white font-semibold group-hover:!text-[#FFEB1B] transition-colors duration-200 no-underline"
                >
                  Learn More About Your Rights <span className="ml-1 group-hover:!text-[#FFEB1B] transition-colors duration-200">&gt;</span>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Rideshare Accidents Card */}
          <Card className="group bg-[#2E5266] text-white h-full shadow-lg rounded-lg border-2 border-white hover:!border-[#FFEB1B] transition-all duration-300">
            <CardContent className="p-6 flex flex-col h-full">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 mx-auto group-hover:!bg-[#FFEB1B] transition-all duration-300">
                <img src={UN5} alt="Car Accidents" className="w-12 h-12" />
              </div>
              <h3 
                className="font-bold text-center mb-4 text-white transition-colors duration-200"
                style={{
                  fontSize: isMobile ? '16px' : '18px'
                }}
              >
              Rideshare (Uber/Lyft) Accidents
              </h3>
              <p 
                className="text-gray-300 text-center mb-6 flex-grow"
                style={{
                  fontFamily: '"K2D", sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  lineHeight: 'auto',
                  letterSpacing: '0'
                }}
              >
              Understand your rights if you've been in an accident involving a rideshare vehicle like Uber or Lyft. Learn what steps to take for legal support. 
              </p>
              <div className="text-center">
                <Link 
                  to="/motor-vehicle-accident-claims" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center text-white font-semibold group-hover:!text-[#FFEB1B] transition-colors duration-200 no-underline"
                >
                  Learn More About Your Rights <span className="ml-1 group-hover:!text-[#FFEB1B] transition-colors duration-200">&gt;</span>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Commercial Vehicle Accidents Card */}
          <Card className="group bg-[#2E5266] text-white h-full shadow-lg rounded-lg border-2 border-white hover:!border-[#FFEB1B] transition-all duration-300">
            <CardContent className="p-6 flex flex-col h-full">
            <div className="w-16 h-16  bg-white rounded-full flex items-center justify-center mb-4 mx-auto group-hover:!bg-[#FFEB1B] transition-all duration-300">
                <img src={UN6} alt="Car Accidents" className="w-12 h-12" />
              </div>
              <h3 
                className="font-bold text-center mb-4 text-white transition-colors duration-200"
                style={{
                  fontSize: isMobile ? '16px' : '18px'
                }}
              >
              Commercial Vehicle Accidents
              </h3>
              <p 
                className="text-gray-300 text-center mb-6 flex-grow"
                style={{
                  fontFamily: '"K2D", sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  fontStyle: 'normal',
                  lineHeight: 'auto',
                  letterSpacing: '0'
                }}
              >
              If you've been in an accident with a commercial vehicle, you may have different legal recourse. Get the information and support you need. 
              </p>
              <div className="text-center">
                <Link 
                  to="/motor-vehicle-accident-claims" 
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center text-white font-semibold group-hover:!text-[#FFEB1B] transition-colors duration-200 no-underline"
                >
                  Learn More About Your Rights <span className="ml-1 group-hover:!text-[#FFEB1B] transition-colors duration-200">&gt;</span>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
