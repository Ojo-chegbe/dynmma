import React from 'react';
import { useParams } from 'react-router-dom';
import { MessageCircle, CheckCircle, Clock, DollarSign, Users, ArrowRight, ShoppingCart, Package, CreditCard } from 'lucide-react';
import { useServiceBySlug } from '../hooks/useWordPress';
import { field, wpContent, wpImage, wpTitle } from '../utils/wordpressContent';

export default function ServiceDetailPage() {
  const { serviceId } = useParams();
  const { data: wordpressService, loading: wordpressLoading } = useServiceBySlug(serviceId || '');

  const services = {
    'preorder-sourcing': {
      title: 'Preorder & Sourcing',
      subtitle: 'Complete end-to-end sourcing service from trending products to doorstep delivery',
      description: 'We handle the entire process for you — from finding trending products and the right suppliers for them to negotiating, quality checking, payments and shipping down to Nigeria. No more stress about international logistics, we\'ve got you covered every step of the way.',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1200',
      included: [
        'Trending product research and identification',
        'Verified and trusted supplier selection',
        'Price negotiation and contract management',
        'Quality control with photos/videos',
        'Clear pricing & transparent timelines',
        'Secure payment processing',
        'International shipping coordination',
        'Doorstep delivery or pickup options',
        'Real-time tracking and updates',
        'Post-delivery support'
      ],
      idealFor: [
        'Individuals wanting trending products without hassle',
        'Small businesses needing reliable sourcing',
        'Entrepreneurs avoiding import complexities',
        'Anyone wanting quality products at competitive prices'
      ],
      process: [
        'Product selection and supplier research',
        'Supplier verification and quality assessment',
        'Price negotiation and order placement',
        'Production monitoring and quality control',
        'Pre-shipment inspection and photos',
        'International shipping arrangement',
        'Customs clearance in Nigeria',
        'Final delivery to your doorstep'
      ],
      pricing: 'Service fee: 5-10% of order value + shipping costs',
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'m%20interested%20in%20your%20Preorder%20&%20Sourcing%20service.'
    },
    'coaching-mentorship': {
      title: 'Coaching & Mentorship',
      subtitle: 'Importation looks easy on the surface — just click, pay, and ship, right? But many beginners lose money to fake suppliers, wrong shipping choices, and poor pricing. That\'s why our Coaching & Mentorship Program exists: to shorten your learning curve, help you avoid costly mistakes, and give you the confidence to import like a pro.',
      description: 'We don\'t just import; we teach you how to do it yourself. Our coaching programs are tailored for beginners, hustlers, and SMEs who want to avoid scams, save money, and grow confidently in the import business.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
      included: [
        'Supplier Search & Verification – How to find trusted suppliers and avoid scams',
        'Set up Payments – Alipay, Cards, Agents Contacts, and reliable foreign payment methods',
        'Shipping Options – Express, air, and sea cargo explained with timelines & costs',
        'QC (Quality Control) – How to check products before shipping even without being there',
        'Pricing & Profit – How to calculate shipping costs and set profitable prices',
        'How to Run successful Preorder Model – How to start small, get paid before buying, and grow steadily',
        'Marketing Basics – Simple tips to move your stock fast'
      ],
      idealFor: [
        'Beginners wanting to start import business',
        'Hustlers looking to scale their operations',
        'SMEs seeking growth opportunities',
        'Anyone wanting to avoid common import pitfalls'
      ],
      process: [
        'Initial assessment and goal setting',
        'Customized learning path creation',
        'Structured training sessions',
        'Practical assignments and projects',
        'Real-world application guidance',
        'Ongoing mentorship and support',
        'Business scaling assistance',
        'Community access and networking'
      ],
      pricing: 'Group Cohorts: ₦150,000 | 1-on-1 Mentorship: ₦500,000 | Team Training: Custom pricing',
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20join%20your%20coaching%20program.'
    },
    'product-sourcing-procurement': {
      title: 'Product Sourcing & Procurement',
      subtitle: 'Product sourcing/procurement is the process of finding reliable suppliers or factories, negotiating prices, purchasing products, and ensuring quality before shipping. At TheeDymma Brand, we help you connect directly to trusted sources — whether you want to buy small quantities or bulk for your business.',
      description: 'For SMEs and bigger buyers, we provide professional sourcing and procurement solutions. Whether you need factory connections, wholesale deals, or custom product development, we help you hit your cost and quality targets.',
      image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1200',
      included: [
        'Supplier & Factory Research – Verified, trusted, and affordable sources',
        'MOQ & Price Negotiation – Helping you beat supplier minimums at better costs',
        'Purchasing & Payments – We handle payments securely on your behalf',
        'QC (Quality Control) – Goods are inspected with photos/videos before shipping',
        'Shipping Solutions – Bulk or small cargo, air, sea, or express'
      ],
      idealFor: [
        'SMEs needing reliable supplier relationships',
        'Businesses wanting to reduce procurement costs',
        'Companies needing custom product development',
        'Importers seeking wholesale opportunities'
      ],
      process: [
        'Requirements analysis and planning',
        'Supplier research and shortlisting',
        'Factory visits and quality audits',
        'Sample procurement and testing',
        'Contract negotiation and finalization',
        'Production monitoring and QC',
        'Shipping and logistics coordination',
        'Ongoing supplier relationship management'
      ],
      pricing: 'Service fee: 3-8% of order value | Monthly retainer available',
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'m%20interested%20in%20your%20procurement%20services.'
    },
    'available-goods': {
      title: 'Available Goods',
      subtitle: 'We regularly update our catalog with trending products ready for instant purchase. This helps customers buy what they love without waiting too long, with clear descriptions and reliable delivery.',
      description: 'We regularly update our catalog with trending products ready for instant purchase. This helps customers buy what they love without waiting too long, with clear descriptions and reliable delivery.',
      image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1200',
      included: [
        'Wide range of trending products',
        'Categories: Fashion, Gadgets, Jewellery, Accessories, and more',
        'Clear product descriptions and specifications',
        'High-quality product photos and videos',
        'Affordable pricing and competitive rates',
        'Reliable delivery and pickup options',
        'Quality assurance and warranty',
        'Customer support and after-sales service'
      ],
      idealFor: [
        'Individuals wanting trending products quickly',
        'Small businesses needing inventory',
        'Resellers looking for quality products',
        'Anyone wanting to avoid long waiting times'
      ],
      process: [
        'Browse our updated product catalog',
        'Select products and check availability',
        'Place order with secure payment',
        'Quality check and packaging',
        'Fast delivery or pickup arrangement',
        'Product receipt and satisfaction confirmation'
      ],
      pricing: 'Product prices vary by category and quality. No additional service fees.',
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20see%20your%20available%20goods%20catalog.'
    },
    'payment-service': {
      title: 'Payment Service',
      subtitle: 'Not everyone has access to international cards or trusted payment channels. That\'s why we provide a secure payment service to help you complete transactions with global suppliers, giving you peace of mind.',
      description: 'Not everyone has access to international cards or trusted payment channels. That\'s why we provide a secure payment service to help you complete transactions with global suppliers, giving you peace of mind.',
      image: 'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=1200',
      included: [
        'Safe and reliable foreign payments (RMB, USD)',
        'Access to platforms like 1688, PINDUODUO, Alibaba, Shein, Amazon, eBay, and more',
        'Competitive exchange rates and transparent fees',
        'Instant confirmation and receipts for every transaction',
        'Secure payment processing and fraud protection',
        'Multiple payment method options',
        '24/7 payment support and assistance',
        'Transaction history and reporting'
      ],
      idealFor: [
        'Individuals needing international payment access',
        'SMEs wanting secure payment solutions',
        'Students shopping internationally',
        'Anyone wanting peace of mind with global transactions'
      ],
      process: [
        'Payment request submission',
        'Rate calculation and fee breakdown',
        'Payment processing and confirmation',
        'Supplier payment execution',
        'Transaction receipt and documentation',
        'Ongoing support and assistance'
      ],
      pricing: 'Exchange rate + 2-3% service fee | Minimum transaction: $50',
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20use%20your%20payment%20service.'
    },
    'business-consultations': {
      title: 'Business Consultations',
      subtitle: 'Beyond importation, we also provide tailored business consultations to help you grow strategically. Whether you\'re starting small or scaling up, we\'ll guide you on systems, structure, and strategies that work.',
      description: 'Beyond importation, we also provide tailored business consultations to help you grow strategically. Whether you\'re starting small or scaling up, we\'ll guide you on systems, structure, and strategies that work.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200',
      included: [
        'Comprehensive business setup guidance (naming, registration, branding)',
        'Strategic pricing, marketing & sales strategies',
        'Customer retention & consistency planning',
        'Growth roadmaps for mini importers and SMEs',
        'Business model optimization and scaling strategies',
        'Financial planning and revenue optimization',
        'Team building and operational efficiency',
        'Market analysis and competitive positioning'
      ],
      idealFor: [
        'Entrepreneurs seeking clarity and direction in their business journey',
        'Startups needing strategic business guidance',
        'SMEs looking to scale and optimize operations',
        'Mini importers wanting to build sustainable businesses'
      ],
      process: [
        'Initial business assessment and goal setting',
        'Current business analysis and gap identification',
        'Strategic planning and roadmap development',
        'Implementation guidance and best practices',
        'Performance monitoring and optimization',
        'Ongoing support and strategic adjustments',
        'Growth planning and scaling strategies',
        'Long-term business sustainability planning'
      ],
      pricing: 'One-time consultation: ₦100,000 | Monthly retainer: ₦50,000 | Strategic package: ₦300,000',
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20book%20a%20business%20consultation%20session.'
    }
  };

  const service = wordpressService ? {
    title: wpTitle(wordpressService),
    subtitle: field(wordpressService, 'subtitle', wpTitle(wordpressService)),
    description: wpContent(wordpressService),
    image: wpImage(wordpressService),
    included: field<string[]>(wordpressService, 'included', field<string[]>(wordpressService, 'features', [])),
    idealFor: field<string[]>(wordpressService, 'ideal_for', []),
    process: field<string[]>(wordpressService, 'process', []),
    pricing: field(wordpressService, 'pricing', ''),
    whatsappText: encodeURIComponent(field(wordpressService, 'whatsapp_text', `Hello TheeDymma Brand! I'm interested in your ${wpTitle(wordpressService)} service.`)),
  } : services[serviceId as keyof typeof services];

  if (wordpressLoading && !service) {
    return <div className="min-h-screen flex items-center justify-center text-gray-700">Loading service...</div>;
  }

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Service Not Found</h1>
          <p className="text-gray-600">The service you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="py-20 bg-gradient-to-br bg-gray-900 text-white relative"
        style={{
          backgroundImage: `url("${service.image}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="absolute inset-0 bg-green-900 bg-opacity-80"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{service.title}</h1>
          <p className="text-2xl mb-8">{service.subtitle}</p>
          <a
            href={`https://wa.me/2348037318480?text=${service.whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-12 py-4 rounded-lg text-xl font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-3"
          >
            <MessageCircle size={24} />
            Get Started Now
          </a>
        </div>
      </section>

      {/* Service Description */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Service Overview</h2>
            <p className="text-xl text-gray-600 leading-relaxed">{service.description}</p>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">What's Included</h2>
              <div className="space-y-4">
                {service.included.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Who Is This For?</h2>
              <div className="space-y-4">
                {service.idealFor.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Users className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Process</h2>
            <p className="text-xl text-gray-600">Step-by-step approach to delivering exceptional results</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <p className="text-gray-700 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Investment</h2>
          <div className="bg-white p-8 rounded-2xl ">
            <DollarSign className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <p className="text-2xl font-bold text-gray-800 mb-4">{service.pricing}</p>
            <p className="text-gray-600 mb-8">
              Professional service with guaranteed results and ongoing support included.
            </p>
            <a
              href={`https://wa.me/2348037318480?text=${service.whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-2"
            >
              <MessageCircle size={20} />
              Enquire About This Service
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-12">
            Let's discuss how this service can help grow your business. Contact us today for a free consultation.
          </p>
          <a
            href={`https://wa.me/2348037318480?text=${service.whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-gray-900 px-12 py-6 rounded-lg text-xl font-bold hover:bg-gray-100 transition-all duration-300 inline-flex items-center gap-3 "
          >
            <MessageCircle size={24} />
            Start Your Consultation
            <ArrowRight size={24} />
          </a>
        </div>
      </section>
    </div>
  );
}
