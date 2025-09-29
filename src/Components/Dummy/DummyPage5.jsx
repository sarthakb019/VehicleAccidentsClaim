import { ArrowRight } from "lucide-react"
import Button from "@mui/material/Button"
import Card from "@mui/material/Card"
import { dummyStyles, getTypographyStyle, getComponentStyle } from './DummyStyles';

export default function DummyPage5() {
  const accidentTypes = [
    {
      id: 1,
      title: "Car Accidents",
      description: "Legal guidance for injuries, property damage, and insurance claims.",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=400&h=300",
      isPopular: true,
    },
    {
      id: 2,
      title: "Truck & 18-Wheeler Accidents",
      description: "Handling complex claims involving commercial vehicles.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&h=300",
      isPopular: false,
    },
    {
      id: 3,
      title: "Motorcycle & Pedestrian Accidents",
      description: "Protecting vulnerable road users with expert support.",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=400&h=300",
      isPopular: true,
    },
    {
      id: 4,
      title: "Rideshare Accidents",
      description: "Navigating unique insurance and liability rules.",
      image: "https://images.unsplash.com/photo-1552345386-6391a7dc5e90?auto=format&fit=crop&w=400&h=300",
      isPopular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6">
          <span style={getTypographyStyle('sectionLabel')}>Accident Section</span>
        </div>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div className="flex-1">
            <h1 
              className="mb-3 text-balance"
              style={{
                ...getTypographyStyle('h1'),
                fontSize: '2rem', // 2xl md:3xl lg:4xl
              }}
            >
              Find the Right Support for Your Accident
            </h1>
            <p 
              className="leading-relaxed"
              style={{
                ...getTypographyStyle('body'),
                fontSize: '0.875rem', // sm md:base
              }}
            >
              Our dedicated team of legal professionals is committed to providing personalized support and expert
              guidance for your accident claim.
            </p>
          </div>
          <div className="flex-shrink-0">
            <button 
              className="flex items-center gap-2 hover:text-gray-900 transition-colors"
              style={getTypographyStyle('linkText')}
            >
              See all
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Accident Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {accidentTypes.map((accident) => (
            <Card
              key={accident.id}
              style={getComponentStyle('doctorCard')}
              onMouseEnter={(e) => {
                Object.assign(e.currentTarget.style, getComponentStyle('doctorCardHover'));
              }}
              onMouseLeave={(e) => {
                Object.assign(e.currentTarget.style, getComponentStyle('doctorCard'));
              }}
            >
              <div className="relative">
                {/* Popular Badge */}
                {accident.isPopular && (
                  <div style={getComponentStyle('popularBadge')}>
                    <span style={getTypographyStyle('popularBadge')}>
                      Popular
                    </span>
                  </div>
                )}

                {/* Accident Image */}
                <div style={getComponentStyle('doctorImageContainer')}>
                  <img
                    src={accident.image || "/placeholder.svg"}
                    alt={accident.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div style={getComponentStyle('doctorCardContent')}>
                {/* Accident Title */}
                <h3 
                  className="leading-tight"
                  style={getTypographyStyle('doctorName')}
                >
                  {accident.title}
                </h3>

                {/* Description */}
                <p style={getTypographyStyle('doctorSpecialty')}>{accident.description}</p>

                {/* Start Your Claim Button */}
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  style={getComponentStyle('doctorButton')}
                >
                  Start Your Claim
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
