'use client'

import { useState } from 'react'
import { Download, ChevronDown, ChevronUp, ArrowRight, BookOpen, Share2, ExternalLink, Phone, MessageCircle, Mail, Search, Filter, Star, Clock, User } from 'lucide-react'
import { Section, Container, ResourceCard, Button, Card, Input, Select, Badge } from '@/components'
import { Resource } from '@/types'
import { COMPANY_INFO } from '@/utils/constants'

export default function Resources() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [email, setEmail] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')

  const resources: Resource[] = [
    {
      id: 'cipa-registration-guide',
      title: 'Complete CIPA Company Registration Guide',
      slug: 'cipa-company-registration-guide',
      excerpt: 'Step-by-step guide to registering your company with CIPA, including required documents, fees, and timeline.',
      content: 'Full guide content here...',
      category: 'Legal & Compliance',
      tags: ['CIPA', 'company registration', 'legal', 'startup'],
      publishedAt: new Date('2024-01-15'),
      readTime: 8,
      difficulty: 'beginner',
      relatedServices: ['cipa-registration']
    },
    {
      id: 'burs-tax-setup',
      title: 'BURS Tax Registration: Everything You Need to Know',
      slug: 'burs-tax-registration-guide',
      excerpt: 'Complete guide to registering with BURS for income tax, VAT, and PAYE. Includes forms, requirements, and deadlines.',
      content: 'Full guide content here...',
      category: 'Tax & Finance',
      tags: ['BURS', 'tax registration', 'VAT', 'PAYE'],
      publishedAt: new Date('2024-01-20'),
      readTime: 12,
      difficulty: 'intermediate',
      relatedServices: ['burs-tax-registration']
    },
    {
      id: 'trading-license-guide',
      title: 'How to Get Your Trading License in Botswana',
      slug: 'trading-license-guide',
      excerpt: 'Navigate the trading license application process with local authorities. Includes city council requirements and timelines.',
      content: 'Full guide content here...',
      category: 'Licensing',
      tags: ['trading license', 'permits', 'local authorities'],
      publishedAt: new Date('2024-01-25'),
      readTime: 6,
      difficulty: 'beginner',
      relatedServices: ['trading-license']
    },
    {
      id: 'ppra-tendering-guide',
      title: 'PPRA Tendering: Your Gateway to Government Contracts',
      slug: 'ppra-tendering-guide',
      excerpt: 'Master the PPRA registration process and learn how to find and win government tenders in Botswana.',
      content: 'Full guide content here...',
      category: 'Government Tenders',
      tags: ['PPRA', 'tendering', 'government contracts', 'procurement'],
      publishedAt: new Date('2024-02-01'),
      readTime: 15,
      difficulty: 'advanced',
      relatedServices: ['ppra-tendering']
    },
    {
      id: 'digital-marketing-strategy',
      title: 'Digital Marketing Strategy for Botswana Businesses',
      slug: 'digital-marketing-strategy-guide',
      excerpt: 'Build a winning digital marketing strategy tailored for the Botswana market. Includes social media, content, and advertising.',
      content: 'Full guide content here...',
      category: 'Marketing',
      tags: ['digital marketing', 'social media', 'advertising', 'strategy'],
      publishedAt: new Date('2024-02-05'),
      readTime: 20,
      difficulty: 'intermediate',
      relatedServices: ['digital-marketing-audit']
    },
    {
      id: 'business-funding-guide',
      title: 'Complete Guide to Business Funding in Botswana',
      slug: 'business-funding-guide',
      excerpt: 'Explore all funding options available to Botswana businesses, from government grants to private investors.',
      content: 'Full guide content here...',
      category: 'Funding',
      tags: ['funding', 'grants', 'loans', 'investors', 'business plan'],
      publishedAt: new Date('2024-02-10'),
      readTime: 18,
      difficulty: 'advanced',
      relatedServices: ['funding-support']
    },
    {
      id: 'export-business-guide',
      title: 'How to Start an Export Business from Botswana',
      slug: 'export-business-guide',
      excerpt: 'Learn the requirements, documentation, and processes for exporting goods from Botswana to international markets.',
      content: 'Full guide content here...',
      category: 'International Trade',
      tags: ['export', 'international trade', 'customs', 'documentation'],
      publishedAt: new Date('2024-02-15'),
      readTime: 14,
      difficulty: 'advanced',
      relatedServices: []
    },
    {
      id: 'bse-listing-guide',
      title: 'Listing Your Company on the Botswana Stock Exchange',
      slug: 'bse-listing-guide',
      excerpt: 'Step-by-step guide to listing your company on the BSE, including requirements, costs, and benefits.',
      content: 'Full guide content here...',
      category: 'Capital Markets',
      tags: ['BSE', 'stock exchange', 'listing', 'public company'],
      publishedAt: new Date('2024-02-20'),
      readTime: 25,
      difficulty: 'advanced',
      relatedServices: []
    },
    {
      id: 'labour-law-compliance',
      title: 'Botswana Labour Law: A Guide for Employers',
      slug: 'botswana-labour-law-guide',
      excerpt: 'Understand your obligations as an employer in Botswana, including hiring practices, contracts, and employee rights.',
      content: 'Full guide content here...',
      category: 'Legal & Compliance',
      tags: ['labour law', 'employment', 'contracts', 'employee rights'],
      publishedAt: new Date('2024-02-25'),
      readTime: 16,
      difficulty: 'intermediate',
      relatedServices: []
    }
  ]

  const categories = ['all', ...Array.from(new Set(resources.map(r => r.category)))]
  const difficulties = ['all', 'beginner', 'intermediate', 'advanced']

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'all' || resource.difficulty === selectedDifficulty
    
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const stories = [
    {
      title: "From University Dropout to Manufacturing Success",
      description: "How Thabo left university in his second year and built a P2M manufacturing business in 18 months.",
      content: "Thabo was studying engineering but felt like he was wasting time. He had an idea for locally-made school furniture but didn't know where to start. SOD helped him get his company registered, find suppliers, and land his first contract with the Ministry of Education. Today, his factory employs 15 people and supplies furniture across the country."
    },
    {
      title: "The Rebel Who Won P500K in Tenders",
      description: "Meet Sarah, who went from unemployed graduate to successful government contractor in 6 months.",
      content: "Sarah graduated with a business degree but couldn't find work. Instead of waiting, she decided to start her own cleaning services company. SOD helped her navigate the tender process, and she won her first P50K contract within 3 months. Six months later, she's won over P500K in government contracts and employs 12 people."
    },
    {
      title: "The DIY Founder Who Built Botswana's Hottest Food Brand",
      description: "How Kabo turned his grandmother's recipe into a nationwide food brand without any formal training.",
      content: "Kabo had no business experience, just his grandmother's amazing morogo recipe. He started selling at taxi ranks and markets. SOD helped him get food safety licenses, build his brand, and scale production. Now his products are in every major supermarket in Botswana, and he's expanding to South Africa."
    }
  ]

  const faqs = [
    {
      question: "Do I really need to register my company?",
      answer: "Yes, if you want to do business legally in Botswana. Company registration protects you personally, allows you to open business bank accounts, and is required for most contracts and tenders. We make the process simple and fast."
    },
    {
      question: "How long does company registration take?",
      answer: "With SOD handling it, usually 5-7 business days. If you try to do it yourself, it can take weeks or months due to back-and-forth with CIPA and BURS."
    },
    {
      question: "Can I start a business without a degree?",
      answer: "Absolutely. Some of our most successful clients are dropouts or people without formal qualifications. What matters is your drive, willingness to learn, and ability to solve problems."
    },
    {
      question: "How much money do I need to start?",
      answer: "It depends on your business type, but you can start many businesses with less than P10,000. We help you figure out the minimum viable setup and grow from there."
    },
    {
      question: "Do you only work with dropouts?",
      answer: "No, we work with anyone who has an entrepreneurial mindset and wants to build something different. 'Dropout' is more about attitude than education level."
    },
    {
      question: "What makes SOD different from other consultancies?",
      answer: "We're entrepreneurs ourselves, not just consultants. We've built businesses, failed, learned, and succeeded. We give you real advice based on real experience, not textbook theory."
    }
  ]

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter signup
    console.log('Newsletter signup:', email)
    setEmail('')
    alert('Thanks for subscribing! We\'ll send you our best startup tips and resources.')
  }

  return (
    <>
      {/* Hero Section */}
      <Section padding="lg" background="white">
        <div className="text-center max-w-4xl mx-auto">
          <div className="bg-purple-500 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Learn & Grow with Our
            <span className="text-sod-red"> Free Resources</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Comprehensive guides, step-by-step tutorials, and expert insights to help you navigate 
            business processes in Botswana. Learn at your own pace or get professional help when you need it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary">
              Browse All Guides
            </Button>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary">
                <MessageCircle className="w-4 h-4 mr-2" />
                Need Help? Ask Us
              </Button>
            </a>
          </div>
        </div>
      </Section>

      {/* Search and Filter */}
      <Section padding="md" background="gray">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search guides, topics, or keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                options={categories.map(cat => ({ 
                  value: cat, 
                  label: cat === 'all' ? 'All Categories' : cat 
                }))}
              />
              <Select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                options={difficulties.map(diff => ({ 
                  value: diff, 
                  label: diff === 'all' ? 'All Levels' : diff.charAt(0).toUpperCase() + diff.slice(1)
                }))}
              />
            </div>
            <div className="mt-4 text-sm text-gray-600">
              Showing {filteredResources.length} of {resources.length} resources
            </div>
          </div>
        </div>
      </Section>

      {/* Resource Grid */}
      <Section padding="lg" background="white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((resource) => (
            <ResourceCard 
              key={resource.id}
              resource={resource}
              showExcerpt={true}
              showReadTime={true}
              showShareButton={true}
            />
          ))}
        </div>
        
        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No resources found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your search terms or filters, or browse all categories.
            </p>
            <Button 
              variant="outline"
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('all')
                setSelectedDifficulty('all')
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </Section>

      {/* Featured Categories */}
      <Section padding="lg" background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Popular Categories</h2>
          <p className="text-lg text-gray-600">
            Explore our most requested business guides and tutorials
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              category: 'Legal & Compliance',
              icon: <BookOpen className="w-8 h-8" />,
              count: resources.filter(r => r.category === 'Legal & Compliance').length,
              description: 'Company registration, licenses, and legal requirements',
              color: 'bg-blue-500'
            },
            {
              category: 'Tax & Finance',
              icon: <Star className="w-8 h-8" />,
              count: resources.filter(r => r.category === 'Tax & Finance').length,
              description: 'BURS registration, tax compliance, and financial planning',
              color: 'bg-green-500'
            },
            {
              category: 'Marketing',
              icon: <ArrowRight className="w-8 h-8" />,
              count: resources.filter(r => r.category === 'Marketing').length,
              description: 'Digital marketing strategies and growth tactics',
              color: 'bg-purple-500'
            },
            {
              category: 'Government Tenders',
              icon: <ExternalLink className="w-8 h-8" />,
              count: resources.filter(r => r.category === 'Government Tenders').length,
              description: 'PPRA registration and tender application processes',
              color: 'bg-orange-500'
            },
            {
              category: 'Funding',
              icon: <Download className="w-8 h-8" />,
              count: resources.filter(r => r.category === 'Funding').length,
              description: 'Business plans, grants, and investment opportunities',
              color: 'bg-red-500'
            },
            {
              category: 'International Trade',
              icon: <Share2 className="w-8 h-8" />,
              count: resources.filter(r => r.category === 'International Trade').length,
              description: 'Export processes and international business expansion',
              color: 'bg-indigo-500'
            }
          ].map((cat, index) => (
            <div key={index} onClick={() => setSelectedCategory(cat.category)} className="cursor-pointer">
              <Card className="text-center hover:shadow-lg transition-shadow">
              <div className={`${cat.color} text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{cat.category}</h3>
              <p className="text-gray-600 mb-4 text-sm">{cat.description}</p>
              <Badge variant="info" size="sm">
                {cat.count} guide{cat.count !== 1 ? 's' : ''}
              </Badge>
              </Card>
            </div>
          ))}
        </div>
      </Section>

      {/* Success Stories */}
      <Section padding="lg" background="white">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Success Stories</h2>
          <p className="text-lg text-gray-600">
            Real entrepreneurs who used our resources to build successful businesses
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <Card key={index}>
              <div className="flex items-center mb-4">
                <div className="bg-sod-red text-white w-10 h-10 rounded-full flex items-center justify-center mr-3">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Success Story #{index + 1}</h3>
                  <div className="text-sm text-gray-500">Verified Client</div>
                </div>
              </div>
              <h4 className="text-lg font-semibold mb-2">{story.title}</h4>
              <p className="text-sod-red font-medium mb-3 text-sm">{story.description}</p>
              <p className="text-gray-600 text-sm leading-relaxed">{story.content}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-sod-gray">
              The questions every entrepreneur asks (and the honest answers)
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl mb-4 shadow-sm">
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 rounded-xl"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-semibold">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-sod-gray" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-sod-gray" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-sod-gray">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Need Professional Help */}
      <Section padding="lg" background="gray">
        <div className="bg-sod-black text-white rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">
              Need Professional Help?
            </h2>
            <p className="text-gray-300 text-lg">
              Our resources are comprehensive, but sometimes you need expert guidance. 
              We're here to help you implement what you've learned.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="bg-sod-red w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Quick Questions</h3>
              <p className="text-sm text-gray-300">Get instant answers via WhatsApp</p>
            </div>
            <div className="text-center">
              <div className="bg-sod-red w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Detailed Consultation</h3>
              <p className="text-sm text-gray-300">Schedule a call with our experts</p>
            </div>
            <div className="text-center">
              <div className="bg-sod-red w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Full Service</h3>
              <p className="text-sm text-gray-300">Let us handle everything for you</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sod-red hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              WhatsApp Us
            </a>
            <a
              href="/start"
              className="border-2 border-white text-white hover:bg-white hover:text-sod-black px-6 py-3 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
            >
              View Start Services
            </a>
            <a
              href="/scale"
              className="border-2 border-white text-white hover:bg-white hover:text-sod-black px-6 py-3 rounded-lg font-semibold inline-flex items-center justify-center transition-colors"
            >
              View Scale Services
            </a>
          </div>
        </div>
      </Section>

      {/* Newsletter Signup */}
      <Section padding="md" background="white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">
            Stay Updated with New Resources
          </h2>
          <p className="text-gray-600 mb-6">
            Get notified when we publish new guides, tutorials, and business insights.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1"
              required
            />
            <Button type="submit" variant="primary">
              Subscribe <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </form>
        </div>
      </Section>
    </>
  )
}