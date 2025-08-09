import Link from 'next/link'
import { Calendar, ArrowRight, User } from 'lucide-react'

export default function Blog() {
  const posts = [
    {
      slug: 'startup-truth-or-myth-you-need-funding-to-start',
      title: 'Startup Truth or Myth: You Need Funding to Start',
      excerpt: 'The biggest lie in entrepreneurship is that you need money to make money. Here\'s why that\'s wrong and how to start with what you have.',
      author: 'SOD Team',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'Startup Myths'
    },
    {
      slug: 'why-dropouts-make-better-entrepreneurs',
      title: 'Why Dropouts Make Better Entrepreneurs',
      excerpt: 'School teaches you to follow rules. Business requires you to break them. Here\'s why dropping out might be the best decision you ever make.',
      author: 'SOD Team',
      date: '2024-01-10',
      readTime: '7 min read',
      category: 'Mindset'
    },
    {
      slug: 'botswana-business-registration-complete-guide',
      title: 'Botswana Business Registration: The Complete Guide',
      excerpt: 'Everything you need to know about registering your company in Botswana, from CIPA to BURS and everything in between.',
      author: 'SOD Team',
      date: '2024-01-05',
      readTime: '10 min read',
      category: 'Legal'
    },
    {
      slug: 'manufacturing-in-botswana-opportunities-and-challenges',
      title: 'Manufacturing in Botswana: Opportunities and Challenges',
      excerpt: 'The manufacturing sector in Botswana is ripe for disruption. Here\'s what you need to know to get started.',
      author: 'SOD Team',
      date: '2023-12-28',
      readTime: '8 min read',
      category: 'Manufacturing'
    },
    {
      slug: 'winning-government-tenders-insider-tips',
      title: 'Winning Government Tenders: Insider Tips',
      excerpt: 'Government contracts can transform your business overnight. Here\'s how to find, bid for, and win lucrative tenders.',
      author: 'SOD Team',
      date: '2023-12-20',
      readTime: '6 min read',
      category: 'Tenders'
    },
    {
      slug: 'digital-marketing-for-botswana-businesses',
      title: 'Digital Marketing for Botswana Businesses',
      excerpt: 'Social media marketing strategies that actually work for local businesses. No fluff, just results.',
      author: 'SOD Team',
      date: '2023-12-15',
      readTime: '9 min read',
      category: 'Marketing'
    }
  ]

  const categories = ['All', 'Startup Myths', 'Mindset', 'Legal', 'Manufacturing', 'Tenders', 'Marketing']

  return (
    <>
      {/* Hero Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              The Dropout
              <span className="text-sod-red"> Blog</span>
            </h1>
            <p className="text-xl text-sod-gray mb-8">
              Real talk about entrepreneurship, business, and building something different in Botswana.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-gray-50">
        <div className="container-max">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-full border border-gray-300 hover:border-sod-red hover:text-sod-red transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="bg-gradient-to-r from-sod-red to-red-600 rounded-2xl p-8 md:p-12 text-white mb-16">
            <div className="max-w-3xl">
              <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-medium mb-4">
                Featured Post
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {posts[0].title}
              </h2>
              <p className="text-white/90 text-lg mb-6">
                {posts[0].excerpt}
              </p>
              <div className="flex items-center space-x-4 text-white/80 text-sm mb-6">
                <span className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {posts[0].author}
                </span>
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(posts[0].date).toLocaleDateString()}
                </span>
                <span>{posts[0].readTime}</span>
              </div>
              <Link
                href={`/blog/${posts[0].slug}`}
                className="inline-flex items-center bg-white text-sod-red px-6 py-3 rounded font-semibold hover:bg-gray-100 transition-colors"
              >
                Read Full Post <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post) => (
              <article key={post.slug} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block bg-sod-red/10 text-sod-red px-3 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-sod-gray">{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 line-clamp-2">
                    <Link href={`/blog/${post.slug}`} className="hover:text-sod-red transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                  
                  <p className="text-sod-gray mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-sod-gray">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                      <span>•</span>
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sod-red hover:text-red-700 font-medium text-sm flex items-center"
                    >
                      Read More <ArrowRight className="ml-1 w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-sod-black text-white">
        <div className="container-max">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Never Miss a Post
            </h2>
            <p className="text-gray-300 mb-8">
              Get our latest insights, tips, and stories delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 rounded text-black flex-1 focus:outline-none focus:ring-2 focus:ring-sod-red"
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}