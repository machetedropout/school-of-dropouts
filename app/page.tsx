import Link from 'next/link'
import { ArrowRight, CheckCircle, Users, Zap, Target, TrendingUp, Building, Rocket, BookOpen, Phone, Mail } from 'lucide-react'
import { Section, Container, Button, Card, ServiceCard } from '@/components'
import { START_SERVICES, SCALE_SERVICES } from '@/utils/services'
import { COMPANY_INFO } from '@/utils/constants'

export default function Home() {
  const serviceAreas = [
    {
      icon: <Building className="w-12 h-12" />,
      title: "Start",
      description: "Complete business registration and compliance services to get your company legally established in Botswana.",
      features: ["CIPA Company Registration", "BURS Tax Registration", "Trading Licenses", "PPRA Tendering Codes"],
      href: "/start",
      color: "bg-green-500"
    },
    {
      icon: <Rocket className="w-12 h-12" />,
      title: "Scale",
      description: "Marketing and funding support to help your established business grow and reach new heights.",
      features: ["Digital Marketing Strategy", "Funding Applications", "Business Plan Development", "Growth Consulting"],
      href: "/scale",
      color: "bg-blue-500"
    },
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: "Resources",
      description: "Educational guides and DIY resources for entrepreneurs who prefer to handle processes independently.",
      features: ["Step-by-step Guides", "Compliance Tutorials", "Business Templates", "Expert Tips"],
      href: "/resources",
      color: "bg-purple-500"
    }
  ]

  const successStories = [
    {
      quote: "I dropped out of university to start my manufacturing business. SOD helped me get all my licenses sorted in 2 weeks. Now I'm supplying 3 major retailers in Gaborone.",
      author: "Thabo M.",
      company: "TM Manufacturing",
      service: "Complete Business Setup"
    },
    {
      quote: "The digital marketing strategy they developed increased our online sales by 300% in just 3 months. Best investment we made for our growth.",
      author: "Keabetswe L.",
      company: "Botswana Crafts Co.",
      service: "Digital Marketing"
    },
    {
      quote: "Their funding support helped us secure P500K in government grants. We couldn't have navigated the application process without them.",
      author: "Neo K.",
      company: "Tech Solutions BW",
      service: "Funding Support"
    }
  ]

  const featuredServices = [...START_SERVICES.slice(0, 2), ...SCALE_SERVICES.slice(0, 1)]

  return (
    <>
      {/* Hero Section */}
      <Section padding="xl" background="white">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black mb-6 animate-fade-in">
            Start Yesterday.
            <br />
            <span className="text-sod-red">Stay Different.</span>
          </h1>
          <p className="text-xl md:text-2xl text-sod-gray mb-8 animate-slide-up">
            School of Dropouts helps entrepreneurs in Botswana navigate business compliance and growth. 
            From company registration to scaling your business, we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center"
            >
              Start Now <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <Link href="/start" className="btn-secondary inline-flex items-center justify-center">
              View Services
            </Link>
          </div>
        </div>
      </Section>

      {/* Service Areas Overview */}
      <Section padding="xl" background="gray">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Three Ways We Help You Succeed
          </h2>
          <p className="text-lg text-sod-gray max-w-2xl mx-auto">
            Whether you're just starting out, ready to scale, or prefer to learn and do it yourself, 
            we have the right solution for your entrepreneurial journey.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {serviceAreas.map((area, index) => (
            <Card key={index} className="text-center h-full flex flex-col" hover>
              <div className="flex-1">
                <div className={`${area.color} text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6`}>
                  {area.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{area.title}</h3>
                <p className="text-gray-600 mb-6">{area.description}</p>
                
                <ul className="space-y-2 mb-8">
                  {area.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <Link href={area.href}>
                <Button variant="outline" className="w-full">
                  Explore {area.title} Services
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* Featured Services */}
      <Section padding="xl" background="white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Popular Services
          </h2>
          <p className="text-lg text-sod-gray">
            Our most requested services to get your business started and growing
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredServices.map((service) => (
            <ServiceCard 
              key={service.id} 
              service={service}
              ctaText="Get Started"
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/start">
              <Button variant="primary">
                View All Start Services
              </Button>
            </Link>
            <Link href="/scale">
              <Button variant="secondary">
                View Scale Services
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Success Stories */}
      <Section padding="xl" background="gray">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Success Stories
          </h2>
          <p className="text-lg text-sod-gray">
            Real results from real entrepreneurs who chose to start yesterday
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <Card key={index} className="h-full flex flex-col">
              <div className="flex-1">
                <blockquote className="text-gray-700 mb-6 italic">
                  "{story.quote}"
                </blockquote>
              </div>
              <div className="border-t pt-4">
                <div className="font-semibold text-sod-black">{story.author}</div>
                <div className="text-sm text-gray-600">{story.company}</div>
                <div className="text-xs text-sod-red font-medium mt-1">{story.service}</div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Contact CTA Section */}
      <Section padding="xl" background="white">
        <div className="bg-sod-black text-white rounded-2xl p-8 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Yesterday?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Join hundreds of entrepreneurs who chose to start yesterday. 
            Get your business legally established and ready to scale.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-sod-red w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">WhatsApp Chat</h3>
              <p className="text-sm text-gray-300">Get instant answers to your questions</p>
            </div>
            <div className="text-center">
              <div className="bg-sod-red w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Phone Consultation</h3>
              <p className="text-sm text-gray-300">Speak directly with our experts</p>
            </div>
            <div className="text-center">
              <div className="bg-sod-red w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Email Support</h3>
              <p className="text-sm text-gray-300">Detailed responses within 24 hours</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sod-red hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
            >
              <Users className="mr-2 w-5 h-5" />
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="border-2 border-white text-white hover:bg-white hover:text-sod-black px-8 py-3 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
            >
              <Phone className="mr-2 w-5 h-5" />
              Call Now
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="border-2 border-white text-white hover:bg-white hover:text-sod-black px-8 py-3 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
            >
              <Mail className="mr-2 w-5 h-5" />
              Send Email
            </a>
          </div>
        </div>
      </Section>
    </>
  )
}