import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, HelpCircle, MessageCircle, Phone, Mail, Clock } from 'lucide-react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const faqData = [
    {
      question: "How do I know if I have a case for a motor vehicle accident lawsuit?",
      answer: "If you've been involved in an accident caused by another party's negligence, you may have a valid case. Our lawyers can assess your situation and guide you through the legal options available."
    },
    {
      question: "What do I need to do after a motor vehicle accident?",
      answer: "After an accident, it's crucial to collect evidence, document injuries, contact law enforcement, and seek medical attention. Having a legal expert to guide you can ensure that you are taking the right steps."
    },
    {
      question: "How much does it cost to file a motor vehicle accident lawsuit?",
      answer: "At Vehicle Accidents Claims we work on a No Win No Fee basis, meaning you only pay if you win your case. This ensures that you can pursue justice without worrying about upfront legal fees."
    },
    {
      question: "What happens if I am partly at fault in the accident?",
      answer: "Even if you are partially at fault, you may still be entitled to compensation. The amount you receive may be reduced based on your level of fault, but it's important to consult with an attorney to explore your options."
    },
    {
      question: "How long does it take to resolve a motor vehicle accident lawsuit?",
      answer: "The duration of your case can depend on the complexity and whether it goes to trial. Some cases settle quickly, while others may take longer. Our team will work to get you the best result in the shortest time possible."
    },
    {
      question: "Can I receive recovery for injuries from a car accident?",
      answer: "Yes, if you've been injured in a car accident, you may be entitled to coverage for medical expenses, lost wages, and the physical and emotional impact of your injuries. Each case is unique, so speaking with a lawyer can help clarify the recovery options available to you."
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className={`min-h-screen bg-white px-4 md:px-8 ${isMobile ? 'py-12' : 'py-[60px]'}`}>
      {/* Hero Section */}
      <div className="bg-white text-white pb-3">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-[#FFEB1B] text-black p-4 rounded-full">
              <HelpCircle size={48} />
            </div>
          </div>
          <h1 className="text-2xl text-[#2E5266] sm:text-4xl lg:text-6xl font-bold mb-2">
            Frequently Asked Questions
          </h1>
          {/* <p className="text-xl text-[#2E5266] sm:text-2xl max-w-3xl mx-auto">
          While we publish information on a range of relevant topics, we find accident victims often seek answers to the following questions. 
          </p> */}
        </div>
      </div>

      {/* FAQ Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-8">
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isActive = activeIndex === index;
            
            return (
              <div key={index} className="bg-[#F5F6F7] rounded-xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span style={{color: '#2E5266'}} className="text-lg font-semibold text-gray-800 pr-4 pt-0 ">
                    {item.question}
                  </span>
                  {isActive ? (
                    <ChevronDown className="text-[#FFEB1B] flex-shrink-0" size={24} />
                  ) : (
                    <ChevronRight className="text-gray-400 flex-shrink-0" size={24} />
                  )}
                </button>
                {isActive && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-100 pt-4">
                      <p
                        className="text-gray-600 leading-relaxed"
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
                        {item.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      
    </div>
  );
};

export default FAQ;
