import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-sod-black text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img src="/logo.svg" alt="School of Dropouts" className="w-8 h-8 filter invert" />
              <span className="font-bold text-xl">School of Dropouts</span>
            </div>
            <p className="text-gray-300 mb-4">
              Start Yesterday. Stay Different.
            </p>
            <p className="text-gray-400 text-sm">
              Helping entrepreneurs in Botswana—especially dropouts, rebels, and DIY founders—start and grow companies.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li><Link href="/resources" className="hover:text-white">Resources</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="https://wa.me/26771234567" className="hover:text-white">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:hello@schoolofdropouts.co.bw" className="hover:text-white">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 School of Dropouts. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}