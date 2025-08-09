import { CheckCircle, Target, TrendingUp, Zap, BookOpen, ArrowRight } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Company Compliance",
      description: "Get your business legally sorted without the headaches. We handle CIPA registration, BURS tax setup, and all required licenses.",
      features: [
        "CIPA company registration",
        "BURS tax registration",
        "Business licenses",
        "Compliance monitoring",
        "Legal document prep"
      ],
      pricing: "From P2,500",
      cta: "Get Compliant"
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Tender Support",
      description: "Win government and corporate contracts. We monitor gazettes, handle site visits, and write winning proposals.",
      features: [
        "Gazette monitoring",
        "Site visit coordination",
        "Proposal writing",
        "Document preparation",
        "Submission management"
      ],
      pricing: "Success fee basis",
      cta: "Win Tenders"
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Digital Marketing",
      description: "Get seen, get customers. We manage your social media, create content, and build marketing strategies that work.",
      features: [
        "Social media management",
        "Content creation",
        "Marketing strategy",
        "Brand development",
        "Performance tracking"
      ],
      pricing: "From P3,000/month",
      cta: "Get Visible"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Start Yesterday",
      description: "Turn your manufacturing idea into reality. We help with setup, supply chains, and getting your first products to market.",
      features: [
        "Manufacturing setup",
        "Supply chain sourcing",
        "Quality control systems",
        "Production planning",
        "Market entry strategy"
      ],
      pricing: "Custom quote",
      cta: "Start Manufacturing"
    },
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: "Dropout Model",
      description: "Learn by doing, not by sitting in classrooms. Our hands-on approach gets you real experience while building your business.",
      features: [
        "Hands-on learning",
        "Real project experience",
        "Mentorship program",
        "Peer network access",
        "Practical skill building"
      ],
      pricing: "From P1,500/month",
      cta: "Learn Different"
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              Services That
              <span className="text-sod-red"> Actually Work</span>
            </h1>
            <p className="text-xl text-sod-gray mb-8">
              No fluff. No corporate speak. Just real solutions for entrepreneurs who want to build something different.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="bg-sod-red text-white p-3 rounded-lg flex-shrink-0">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                    <p className="text-sod-gray">{service.description}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">What's included:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-sod-gray">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-sod-gray">Starting at</span>
                    <div className="text-xl font-bold">{service.pricing}</div>
                  </div>
                  <a
                    href="https://wa.me/26771234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center"
                  >
                    {service.cta} <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solutions */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need Something Different?
            </h2>
            <p className="text-lg text-sod-gray mb-8">
              Every entrepreneur's journey is unique. If you don't see what you need above, 
              let's talk about creating a custom solution that fits your specific situation.
            </p>
            <a
              href="https://wa.me/26771234567"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center"
            >
              Discuss Custom Solution <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}