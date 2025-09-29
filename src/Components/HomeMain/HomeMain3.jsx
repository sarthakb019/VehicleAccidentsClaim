import { Link } from "react-router-dom"
import { useState, useEffect } from 'react';

export default function Home3() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);
    const faqs = [
      {
        question: "How & when should I file an Uber sexual assault lawsuit?",
      },
      {
        question: "What can I do if I experience workplace sexual assault?",
      },
      {
        question: "What are my rights & options after experiencing rideshare sexual assault?",
      },
      {
        question: "How do I report to law enforcement and what does this process look like?",
      },
      {
        question: 'What are my rights and options if I experienced sexual abuse at a "troubled teen" program?',
      },
      {
        question: "What are my rights and options if I experienced sexual abuse in a youth detention center?",
      },
    ]
  
    return (
      <div className="bg-stone-100 px-4 py-12 md:px-8 lg:px-16">
        <div className="mx-auto max-w-6xl">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h1 
              className="text-[#2E5266] mb-6" 
              style={{ 
                fontFamily: 'Futura Bold, Futura, sans-serif',
                fontSize: isMobile ? '40px' : '60px',
                fontWeight: 700,
                lineHeight: isMobile ? '50px' : '60px'
              }}
            >
              Frequently Asked Questions
            </h1>
            <p 
              className="text-[#0A2427] max-w-4xl mx-auto leading-relaxed"
              style={{
                fontSize: isMobile ? '16px' : '21px'
              }}
            >
              While we publish information on a range of relevant topics, we find survivors most often seek information
              related to these questions.
            </p>
          </div>
  
          {/* FAQ Grid - 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {faqs.map((faq, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">Q</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p 
                    className="text-[#0A2427] leading-relaxed"
                    style={{
                      fontSize: isMobile ? '16px' : '21px'
                    }}
                  >
                    {faq.question}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
  