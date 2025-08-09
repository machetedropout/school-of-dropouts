import Link from 'next/link'
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react'

export default function BlogPost() {
  return (
    <>
      {/* Navigation */}
      <section className="py-8 bg-gray-50">
        <div className="container-max">
          <Link
            href="/blog"
            className="inline-flex items-center text-sod-red hover:text-red-700 font-medium"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <article className="max-w-4xl mx-auto">
            <header className="mb-8">
              <div className="flex items-center space-x-4 text-sm text-sod-gray mb-4">
                <span className="inline-block bg-sod-red/10 text-sod-red px-3 py-1 rounded-full font-medium">
                  Startup Myths
                </span>
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  SOD Team
                </span>
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  January 15, 2024
                </span>
                <span>5 min read</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-black mb-6">
                Startup Truth or Myth: You Need Funding to Start
              </h1>
              
              <p className="text-xl text-sod-gray leading-relaxed">
                The biggest lie in entrepreneurship is that you need money to make money. 
                Here's why that's wrong and how to start with what you have.
              </p>
            </header>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              <p>
                Walk into any business school, startup event, or entrepreneurship forum in Botswana, 
                and you'll hear the same story: "Great idea, but where's your funding?" It's become 
                the default response to anyone with entrepreneurial ambitions.
              </p>

              <p>
                <strong>Here's the truth: This is complete nonsense.</strong>
              </p>

              <p>
                The obsession with funding has created a generation of entrepreneurs who spend more 
                time writing business plans than building businesses. They're so focused on getting 
                money that they forget the whole point is to make money.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">The Funding Trap</h2>

              <p>
                When you start with the assumption that you need funding, you immediately put yourself 
                in a weak position. You become dependent on someone else's approval, timeline, and vision. 
                You spend months or years chasing investors instead of customers.
              </p>

              <p>
                Meanwhile, your competitors who started with P500 and a phone are already serving 
                customers, learning what works, and building real businesses.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Real Examples from Botswana</h2>

              <p>
                Let me tell you about three entrepreneurs we've worked with who started with almost nothing:
              </p>

              <p>
                <strong>Thabo's Furniture Business:</strong> Started with P2,000 borrowed from his uncle. 
                He bought basic tools and started making school desks in his backyard. Today, he supplies 
                furniture to government schools across Botswana and employs 15 people.
              </p>

              <p>
                <strong>Sarah's Cleaning Service:</strong> Started with P800 for cleaning supplies and 
                transport. She got her first contract by walking into offices and asking. Six months 
                later, she had won over P500K in government cleaning contracts.
              </p>

              <p>
                <strong>Kabo's Food Brand:</strong> Started by selling his grandmother's morogo recipe 
                at taxi ranks. Initial investment: P300 for ingredients and containers. Now his products 
                are in every major supermarket in Botswana.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">How to Start with What You Have</h2>

              <p>
                The secret isn't having money. It's being resourceful. Here's how to start any business 
                with minimal capital:
              </p>

              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li><strong>Start with services, not products.</strong> Services require time and skill, not capital.</li>
                <li><strong>Use your existing network.</strong> Your first customers are people who already know you.</li>
                <li><strong>Bootstrap everything.</strong> Reinvest every pula you make back into the business.</li>
                <li><strong>Focus on cash flow, not growth.</strong> Profitable small is better than unprofitable big.</li>
                <li><strong>Learn by doing.</strong> The market will teach you faster than any business plan.</li>
              </ol>

              <h2 className="text-2xl font-bold mt-8 mb-4">When You Actually Need Funding</h2>

              <p>
                Don't get me wrong—there are times when funding makes sense. But it should come after 
                you've proven your business works, not before. You need funding when:
              </p>

              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>You have more demand than you can handle</li>
                <li>You need equipment or inventory to scale</li>
                <li>You want to expand faster than organic growth allows</li>
                <li>You're entering a capital-intensive industry</li>
              </ul>

              <p>
                But even then, consider alternatives: customer pre-orders, supplier credit, 
                equipment leasing, or revenue-based financing.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">The Real Advantage of Starting Small</h2>

              <p>
                When you start with limited resources, you develop skills that funded startups never learn:
              </p>

              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Resourcefulness:</strong> You find creative solutions to problems</li>
                <li><strong>Customer focus:</strong> You have to make customers happy to survive</li>
                <li><strong>Financial discipline:</strong> Every pula matters when you don't have many</li>
                <li><strong>Speed:</strong> You move fast because you can't afford to waste time</li>
                <li><strong>Resilience:</strong> You learn to survive setbacks without external support</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">Your Next Step</h2>

              <p>
                Stop waiting for funding. Stop writing business plans. Stop asking for permission.
              </p>

              <p>
                Start with what you have. Start today. Start small, but start.
              </p>

              <p>
                The entrepreneurs who are building the future of Botswana aren't the ones with the 
                biggest funding rounds. They're the ones who started yesterday with nothing but 
                an idea and the determination to make it work.
              </p>

              <p>
                <strong>What are you waiting for?</strong>
              </p>
            </div>

            {/* Share Section */}
            <div className="border-t border-gray-200 pt-8 mt-12">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-2">Found this helpful?</h3>
                  <p className="text-sod-gray text-sm">Share it with other entrepreneurs</p>
                </div>
                <button className="btn-secondary inline-flex items-center">
                  <Share2 className="mr-2 w-4 h-4" />
                  Share
                </button>
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gray-50 rounded-xl p-8 mt-12 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Start Your Business?</h3>
              <p className="text-sod-gray mb-6">
                Don't let lack of funding stop you. Let's help you start with what you have.
              </p>
              <a
                href="https://wa.me/26771234567"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center"
              >
                Get Started Today
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}