import { Clock, FileText, Shield, Car, DollarSign, Users } from "lucide-react"
import { dummyStyles, getTypographyStyle, getComponentStyle } from './DummyStyles';

export default function DummyPage4() {
  const services = [
    {
      icon: <Clock style={getComponentStyle('icon')} />,
      title: "24/7 Legal Assistance",
      description: "Speak with attorneys anytime you need urgent help after an accident.",
    },
    {
      icon: <FileText style={getComponentStyle('icon')} />,
      title: "Free Case Evaluation",
      description: "Quick, no-cost reviews to understand your rights and claim options.",
    },
    {
      icon: <Shield style={getComponentStyle('icon')} />,
      title: "Insurance Negotiation",
      description: "Skilled support in dealing with insurance companies.",
    },
    {
      icon: <Car style={getComponentStyle('icon')} />,
      title: "Comprehensive Accident Claims",
      description: "From cars to trucks, motorcycles, and rideshares, we cover all accident types.",
    },
    {
      icon: <DollarSign style={getComponentStyle('icon')} />,
      title: "No Win, No Fee",
      description: "Pursue justice with no upfront costs.",
    },
    {
      icon: <Users style={getComponentStyle('icon')} />,
      title: "Dedicated Case Managers",
      description: "Get ongoing guidance tailored to your case.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <p 
            className="mb-4"
            style={getTypographyStyle('sectionLabel')}
          >
            Why Choose Us
          </p>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
            <h1 
              className="leading-tight max-w-2xl"
              style={{
                ...getTypographyStyle('h1'),
                fontSize: '2.5rem', // 4xl lg:5xl
              }}
            >
              Support You Can Rely On
            </h1>
            <p 
              className="leading-relaxed max-w-md lg:mt-2"
              style={getTypographyStyle('body')}
            >
              Our dedicated team of legal professionals is committed to providing personalized legal support and solutions.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              style={getComponentStyle('serviceCard')}
              onMouseEnter={(e) => {
                Object.assign(e.target.style, getComponentStyle('serviceCardHover'));
              }}
              onMouseLeave={(e) => {
                Object.assign(e.target.style, getComponentStyle('serviceCard'));
              }}
            >
              <div className="mb-6">{service.icon}</div>
              <h3 
                className="mb-4 leading-tight"
                style={getTypographyStyle('serviceTitle')}
              >
                {service.title}
              </h3>
              <p 
                className="leading-relaxed"
                style={getTypographyStyle('body')}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
