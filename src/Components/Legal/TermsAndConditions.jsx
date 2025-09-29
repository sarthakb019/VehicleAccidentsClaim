import React from 'react'
import Navbar from '../NavBar/Navbar'
import Home9 from '../Home/Home9'

const TermsAndConditions = () => {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center px-4 md:px-8 py-12" style={{ backgroundColor: '#f5f6f7' }}>
        <div className="max-w-5xl w-full mx-auto bg-white rounded-lg shadow-sm p-6 md:p-10">
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#2E5266] leading-tight mb-6 md:mb-8">
            Disclaimer
            <span className="block h-2 w-full bg-[#FFEB1B] mt-2"></span>
          </h1>
          <div className="space-y-6 text-[#2E5266]">
            <p className="text-base md:text-lg leading-relaxed">
              vehicleaccidentsclaims.com is a website dedicated to serving the public as an informational resource,
              providing accurate content about various medical treatments and associated side effects.
              vehicleaccidentsclaims.com also connects users with its legal partners, who can evaluate whether an
              individual has a legal case as a result of side effects or complications caused by a medical treatment.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              vehicleaccidentsclaims.com is not affiliated with any pharmaceutical companies or drug manufacturers and
              does not accept advertising or host online advertisements.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              There may be times when a visitor comes to vehicleaccidentsclaims.com looking for assistance with a drug or
              medical device and Connect2Attorney determines that visitor would be better served by a trusted outside
              service provider or law firm. In those cases, the visitor may be contacted directly by that provider or firm.
            </p>

            <h2 className="text-xl md:text-2xl font-bold">Consent to Contact</h2>
            <p className="text-base md:text-lg leading-relaxed">
              By submitting a form about a specific drug or medical device, you consent to be contacted by a
              Connect2Attorney representative or a representative from the appropriate service provider. Any
              information provided to vehicleaccidentsclaims.com will be shared with the service provider. Information
              provided to vehicleaccidentsclaims.com will not be shared, sold or provided to a data collection company
              unless specifically authorized.
            </p>

            <h2 className="text-xl md:text-2xl font-bold">Updated with Latest Information</h2>
            <p className="text-base md:text-lg leading-relaxed">
              vehicleaccidentsclaims.com is continually updated to ensure current information about medications and
              medical devices and associated side effects is provided to the public. The information on the site is
              meant to complement a doctor or healthcare professional’s advice and should not be used in place of
              medical advice. It is important to note that most, if not all, drugs or medical devices discussed on
              vehicleaccidentsclaims.com are FDA approved.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              Content found on vehicleaccidentsclaims.com should not be taken as medical advice and site visitors are
              encouraged to speak with a medical professional for medical treatment, information and recommendations.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              Furthermore, site visitors should not discontinue use of a drug or medical device without first seeking
              the advice of a medical professional.
            </p>
            <p className="text-base md:text-lg leading-relaxed">
              Additionally, the legal information on vehicleaccidentsclaims.com should not be taken as legal advice, as the
              content on the site is meant to provide general legal information and is not intended to provide
              information about a specific visitor’s situation. The information on vehicleaccidentsclaims.com is not an offer
              to create an attorney-client relationship or perform legal services. Visitors should not act or refrain
              from acting due to information found on this site without the guidance of a qualified and licensed attorney.
            </p>
          </div>
        </div>
      </div>
      <Home9 />
    </div>
  )
}

export default TermsAndConditions


