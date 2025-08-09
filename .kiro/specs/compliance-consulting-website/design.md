# Design Document

## Overview

This design document outlines the architecture and implementation approach for the School of Dropouts website. The website serves entrepreneurs in Botswana who need compliance help to start and grow their businesses. The design focuses on providing clear access to three core service areas: Start (business registration and compliance), Scale (marketing and funding support), and Resources (educational content and DIY guides). The architecture prioritizes user experience, mobile responsiveness, secure payment processing, and seamless service delivery.

## Architecture

### Technology Stack

- **Frontend Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS for responsive design
- **Icons**: Lucide React for consistent iconography
- **Payment Processing**: Multi-gateway integration supporting VISA cards and Botswana mobile money (Orange Money, MyZaka, Smega)
- **Email Service**: Resend or similar for transactional emails
- **Content Management**: MDX for blog/resource content
- **Database**: Supabase or similar for client data and service tracking
- **Deployment**: Vercel for optimal Next.js performance

### System Architecture

```mermaid
graph TB
    A[User Browser] --> B[Next.js Frontend]
    B --> C[Payment Gateway - Stripe]
    B --> D[Email Service - Resend]
    B --> E[Database - Supabase]
    B --> F[Content - MDX Files]

    C --> G[Payment Confirmation]
    D --> H[Email Notifications]
    E --> I[Client Records]
    F --> J[Resources & Blog]
```

## Components and Interfaces

### Core Page Components

#### Homepage (`app/page.tsx`)

- **Hero Section**: Clear value proposition for business compliance services in Botswana
- **Service Overview**: Introduction to Start, Scale, and Resources service areas
- **Core Services Grid**: CIPA registration, BURS tax setup, trading licenses, PPRA codes, digital marketing, funding support
- **Success Stories**: Client testimonials and compliance success cases
- **Contact CTA**: Multiple contact options including WhatsApp and direct consultation booking

#### Start Services Page (`app/start/page.tsx`)

- **Service Categories**: Essential compliance services for business registration
- **Detailed Service Cards**: CIPA registration, BURS setup, trading licenses, PPRA codes
- **Service Packages**: Clear pricing and deliverables for each service
- **Contact and Payment**: Direct consultation booking and payment options
- **Business Information Capture**: Forms to understand client compliance needs

#### Scale Services Page (`app/scale/page.tsx`)

- **Digital Marketing Services**: Comprehensive marketing audit and strategy development
- **Funding Support**: Business plan development and funding application assistance
- **Service Packages**: Clear deliverables for marketing and funding services
- **Contact Forms**: Capture current business status and growth objectives
- **Consultation Booking**: Schedule appointments for audit and strategy sessions

#### Resources Page (`app/resources/page.tsx`)

- **Compliance Education**: CIPA guides, BURS tutorials, licensing roadmaps
- **Dropout Success Stories**: Case studies and entrepreneur journeys
- **Video Content**: TikTok compliance videos and educational content
- **Regulatory Updates**: Latest changes in Botswana business law
- **Community Forum**: Peer support and knowledge sharing

#### Payment Flow (`app/checkout/[service]/page.tsx`)

- **Service Breakdown**: What's included, timeline, deliverables
- **Business Information**: Capture compliance needs and business type
- **Payment Options**: VISA card processing and mobile money integration (Orange Money, MyZaka, Smega)
- **Secure Processing**: BWP currency support with local payment methods
- **Confirmation**: Welcome to the dropout community with next steps
- **Onboarding Sequence**: Immediate access to compliance resources

### Shared Components

#### Navigation (`components/Header.tsx`)

- **School of Dropouts Branding**: Bold logo with rebellious tagline
- **Main Navigation**: Services, Resources, About (Machete's Story), Contact
- **Mobile Menu**: Touch-friendly hamburger menu for dropouts on-the-go
- **Rebel CTA Button**: "Start Yesterday" or "Join the Rebellion" button

#### Footer (`components/Footer.tsx`)

- **Contact Information**: WhatsApp, email, business hours in Botswana time
- **Dropout Community Links**: Popular compliance services and success stories
- **Legal Pages**: Privacy policy, terms of service (dropout-friendly language)
- **Social Proof**: Real entrepreneur testimonials and compliance success metrics

#### Service Card (`components/ServiceCard.tsx`)

- **Service Icon**: Visual representation of service type
- **Title and Description**: Clear, benefit-focused copy
- **Pricing Display**: Transparent pricing with "starting at" format
- **Feature List**: What's included in each service
- **CTA Button**: Direct link to payment or consultation booking

#### Resource Card (`components/ResourceCard.tsx`)

- **Content Preview**: Title, excerpt, featured image
- **Metadata**: Category, read time, publication date
- **Engagement Metrics**: Views, shares if applicable
- **Related Services**: Connect content to paid offerings

## Data Models

### Service Model

```typescript
interface Service {
  id: string;
  title: string;
  description: string;
  category: "legal" | "tax" | "licensing" | "ongoing";
  pricing: {
    basePrice: number;
    currency: "USD" | "BWP";
    billingType: "one-time" | "monthly" | "custom";
  };
  features: string[];
  deliverables: string[];
  timeline: string;
  requirements: string[];
  isActive: boolean;
}
```

### Client Model

```typescript
interface Client {
  id: string;
  email: string;
  businessName?: string;
  businessType?: string;
  complianceNeeds: string[];
  contactPreference: "email" | "phone" | "whatsapp";
  phone?: string;
  createdAt: Date;
  services: ServicePurchase[];
}
```

### Service Purchase Model

```typescript
interface ServicePurchase {
  id: string;
  clientId: string;
  serviceId: string;
  stripePaymentId: string;
  amount: number;
  currency: string;
  status: "pending" | "paid" | "in-progress" | "completed";
  purchaseDate: Date;
  completionDate?: Date;
  deliverables: string[];
}
```

### Resource Model

```typescript
interface Resource {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  publishedAt: Date;
  readTime: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  relatedServices: string[];
}
```

## Error Handling

### Payment Errors

- **Card Declined**: Clear messaging with alternative payment options
- **Network Issues**: Retry mechanism with progress indicators
- **Validation Errors**: Inline form validation with helpful guidance
- **Service Unavailable**: Graceful degradation with contact alternatives

### Form Validation

- **Client-side Validation**: Immediate feedback for user input
- **Server-side Validation**: Security and data integrity
- **Error Messages**: Clear, actionable guidance for users
- **Recovery Options**: Easy ways to correct and resubmit

### Content Errors

- **404 Pages**: Helpful navigation back to relevant content
- **Search No Results**: Suggested alternatives and contact options
- **Broken Links**: Monitoring and automatic redirects where possible

## Testing Strategy

### Unit Testing

- **Component Testing**: React Testing Library for UI components
- **Utility Functions**: Jest for business logic and helpers
- **API Routes**: Testing payment processing and data handling
- **Form Validation**: Comprehensive input validation testing

### Integration Testing

- **Payment Flow**: End-to-end Stripe integration testing
- **Email Delivery**: Transactional email testing
- **Database Operations**: CRUD operations and data consistency
- **Authentication**: User session and security testing

### User Acceptance Testing

- **Service Purchase Flow**: Complete customer journey testing
- **Mobile Responsiveness**: Cross-device compatibility
- **Performance Testing**: Page load times and Core Web Vitals
- **Accessibility Testing**: WCAG compliance and screen reader compatibility

### Security Testing

- **Payment Security**: PCI compliance and secure data handling
- **Form Security**: CSRF protection and input sanitization
- **API Security**: Rate limiting and authentication
- **Data Privacy**: GDPR/privacy law compliance

## Performance Considerations

### Core Web Vitals Optimization

- **Largest Contentful Paint (LCP)**: Optimized images and critical CSS
- **First Input Delay (FID)**: Minimal JavaScript blocking
- **Cumulative Layout Shift (CLS)**: Stable layouts and proper sizing

### SEO Optimization

- **Meta Tags**: Dynamic, service-specific meta descriptions
- **Structured Data**: Schema markup for services and reviews
- **Site Speed**: Optimized images, code splitting, CDN usage
- **Content Strategy**: Keyword-optimized service and resource pages

### Mobile Performance

- **Touch Targets**: Minimum 44px touch targets for mobile
- **Viewport Optimization**: Proper mobile viewport configuration
- **Progressive Enhancement**: Core functionality works without JavaScript
- **Offline Capability**: Service worker for basic offline functionality

## Security Implementation

### Payment Security

- **Stripe Integration**: PCI-compliant payment processing
- **No Card Storage**: All sensitive data handled by Stripe
- **Webhook Verification**: Secure payment confirmation handling
- **SSL/TLS**: End-to-end encryption for all transactions

### Data Protection

- **Input Sanitization**: All user inputs properly sanitized
- **SQL Injection Prevention**: Parameterized queries and ORM usage
- **XSS Protection**: Content Security Policy and output encoding
- **Rate Limiting**: API endpoint protection against abuse

### Privacy Compliance

- **Cookie Consent**: GDPR-compliant cookie management
- **Data Minimization**: Collect only necessary client information
- **Right to Deletion**: User data deletion capabilities
- **Privacy Policy**: Clear data usage and retention policies
