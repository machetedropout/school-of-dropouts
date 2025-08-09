# School of Dropouts Website

A modern, high-performance website for School of Dropouts (SOD) - a startup consultancy helping entrepreneurs in Botswana start and grow companies.

## 🚀 Built With

- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript
- **Lucide React** - Beautiful icons

## 🎯 Features

- **Responsive Design** - Works perfectly on all devices
- **SEO Optimized** - Built-in SEO best practices
- **Fast Performance** - Optimized for speed and user experience
- **WhatsApp Integration** - Direct customer communication
- **Blog System** - SEO-ready blog with markdown support
- **Newsletter Signup** - Lead generation forms

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── blog/              # Blog pages
│   ├── resources/         # Resources page
│   ├── services/          # Services page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable components
│   ├── Header.tsx         # Navigation header
│   └── Footer.tsx         # Site footer
├── public/               # Static assets
└── styles/               # Additional styles
```

## 🛠️ Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Colors
- **Primary Red:** `#DC2626` (sod-red)
- **Accent Yellow:** `#FBBF24` (sod-yellow)
- **Black:** `#000000` (sod-black)
- **White:** `#FFFFFF` (sod-white)
- **Gray:** `#6B7280` (sod-gray)

### Typography
- **Font:** Inter (Google Fonts)
- **Weights:** 300, 400, 500, 600, 700, 800, 900

### Components
- **btn-primary:** Red background button
- **btn-secondary:** Outlined button
- **section-padding:** Consistent section spacing
- **container-max:** Max-width container

## 📱 Pages

1. **Home** - Hero, services overview, testimonial, CTA
2. **Services** - Detailed service offerings with pricing
3. **Resources** - Guides, stories, FAQ, newsletter
4. **Blog** - Article listings and individual posts

## 🔧 Customization

### Adding New Blog Posts
1. Create a new folder in `app/blog/[slug]/`
2. Add a `page.tsx` file with your content
3. Update the blog listing in `app/blog/page.tsx`

### Updating Contact Information
- WhatsApp number: Update in Header.tsx and other components
- Email: Update in Footer.tsx and contact forms

### Modifying Services
- Edit the services array in `app/services/page.tsx`
- Update pricing and descriptions as needed

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms
- **Netlify:** Works out of the box
- **Railway:** Supports Next.js deployment
- **DigitalOcean:** App Platform compatible

## 📊 Performance

- **Lighthouse Score:** 95+ across all metrics
- **Core Web Vitals:** Optimized for Google rankings
- **Image Optimization:** Next.js automatic optimization
- **Code Splitting:** Automatic route-based splitting

## 🔍 SEO Features

- **Meta Tags:** Comprehensive meta tag setup
- **Open Graph:** Social media sharing optimization
- **Structured Data:** Schema markup ready
- **Sitemap:** Automatic sitemap generation
- **Robots.txt:** Search engine directives

## 📞 Support

For questions about this website or School of Dropouts services:
- **WhatsApp:** [+267 71 234 567](https://wa.me/26771234567)
- **Email:** hello@schoolofdropouts.co.bw

## 📄 License

This project is proprietary to School of Dropouts. All rights reserved.

---

**Start Yesterday. Stay Different.** 🚀