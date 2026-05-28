import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, MessageCircle } from 'lucide-react';
import { useServices } from '../hooks/useWordPress';
import { serviceCardFromWP } from '../utils/wordpressContent';

export default function ServicesPage() {
  const { data: wordpressServices } = useServices();
  const staticServices = [
    {
      id: 'coaching-mentorship',
      title: 'Coaching & Mentorship',
      description: 'Importation looks easy on the surface — just click, pay, and ship, right? But many beginners lose money to fake suppliers, wrong shipping choices, and poor pricing. That\'s why our Coaching & Mentorship Program exists: to shorten your learning curve, help you avoid costly mistakes, and give you the confidence to import like a pro.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Supplier Search & Verification',
        'Set up Foreign Payments (Alipay, Cards, Agents)',
        'Shipping Options (Express, Air, Sea cargo)',
        'QC (Quality Control) before shipping',
        'Pricing & Profit Calculation',
        'How to Run a successful Preorder Model',
        'Marketing Basics to move stock fast'
      ],
      cta: 'Learn More & Join'
    },
    {
      id: 'product-sourcing-procurement',
      title: 'Product Sourcing & Procurement',
      description: 'Product sourcing/procurement is the process of finding reliable suppliers or factories, negotiating prices, purchasing products, and ensuring quality before shipping. At TheeDymma Brand, we help you connect directly to trusted sources — whether you want to buy small quantities or bulk for your business.',
      image: 'https://images.pexels.com/photos/6169051/pexels-photo-6169051.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Verified, trusted, and affordable sources',
        'MOQ & Price Negotiation',
        'Secure Payments handled on your behalf',
        'Goods inspected with photos/videos before shipping',
        'Air, sea, or express Shipping Solutions'
      ],
      cta: 'Start Procurement'
    },
    {
      id: 'available-goods',
      title: 'Available Goods',
      description: 'Available goods are products we\'ve already sourced and verified, ready for immediate purchase or quick preorder. Instead of waiting long for sourcing or production, you can buy directly from our catalog and enjoy fast delivery at affordable prices.',
      image: 'https://images.pexels.com/photos/1050244/pexels-photo-1050244.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Men\'s, women\'s, and children\'s clothing & accessories',
        'Phones, accessories, and smart devices',
        'Necklaces, earrings, and rings',
        'Kitchenware, décor, and everyday household items',
        'Back-to-school supplies and festive goods'
      ],
      cta: 'Shop Available Goods'
    },
    {
      id: 'payment-service',
      title: 'Payment Service',
      description: 'Many importers and shoppers struggle with paying international suppliers — some platforms reject local cards, others require foreign accounts, and scams are everywhere. That\'s why we created our secure Payment Service: to help you make safe, fast, and verified international payments without stress.',
      image: 'https://images.pexels.com/photos/7130541/pexels-photo-7130541.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Pay for Me Services on 1688 and Pinduoduo',
        'Direct Payment to Suppliers',
        'Multi-Currency Support (USD, RMB, VND, INR)',
        'Every payment is verified and receipted',
        'Competitive Exchange Rates with no hidden charges',
        'Instant Confirmation and proof of payment'
      ],
      cta: 'Use Payment Service'
    },
    {
      id: 'business-consultations',
      title: 'Business Consultations',
      description: 'Starting or growing a business can feel overwhelming — from registration and branding to marketing and customer retention. Our Business Consultation Service gives you clarity, direction, and practical strategies to help you build and scale with confidence.',
      image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800',
      features: [
        'Naming, registration, and branding strategies',
        'Guidance on Where to Source your Goods',
        'How to price right and attract the right customers',
        'Customer Retention Plans',
        'Practical steps for scaling to an SME',
        'Tools and processes to stay consistent'
      ],
      cta: 'Book a Consultation'
    }
  ];
  const services = wordpressServices?.length ? wordpressServices.map(serviceCardFromWP) : staticServices;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-white overflow-hidden border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="w-full lg:w-1/2 px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Comprehensive Solutions for Your <span className="text-green-600">Import Business</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
                From expert coaching and mentorship to done-for-you product sourcing and payment solutions. We take the stress out of global trade so you can focus on scaling your profits.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#services-list"
                  className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all duration-300 inline-flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-lg"
                >
                  Explore Services
                  <ArrowRight size={20} />
                </a>
              </div>
            </div>
            <div className="w-full lg:w-1/2 h-[400px] lg:h-[700px] relative">
              <img 
                src="https://images.pexels.com/photos/4491448/pexels-photo-4491448.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Global Importation" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services List (Alternating Layout) */}
      <section id="services-list" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to source safely, pay securely, and sell profitably.
            </p>
          </div>

          <div className="space-y-32">
            {services.map((service, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={service.id} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                  {/* Image Side */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-auto object-cover aspect-[4/3]"
                      />
                      <div className="absolute inset-0 bg-gray-900/10"></div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-1/2">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{service.title}</h3>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    
                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link
                        to={`/services/${service.id}`}
                        className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-lg"
                      >
                        {service.cta}
                        <ArrowRight size={18} />
                      </Link>
                      <a
                        href={`https://wa.me/2348037318480?text=${encodeURIComponent(`Hello TheeDymma Brand! I'm interested in your ${service.title} service.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white border border-gray-200 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-sm"
                      >
                        <MessageCircle size={18} />
                        WhatsApp Us
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Redesigned Process Timeline */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How We Work</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A transparent, stress-free process designed to bring you the best results from start to finish.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Horizontal Line for Desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
              {[
                { step: '01', title: 'Consultation', desc: 'We align on your specific business goals and requirements.' },
                { step: '02', title: 'Planning', desc: 'We formulate a concrete sourcing or coaching execution plan.' },
                { step: '03', title: 'Execution', desc: 'Our experts connect with suppliers, secure payments, or train you.' },
                { step: '04', title: 'Delivery', desc: 'You receive your imported goods or launch your business confidently.' }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative group">
                  <div className="w-16 h-16 bg-gray-50 border-4 border-white text-green-600 text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Scale Your Import Business?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Let our experts handle the complexities while you focus on what matters most — growing your profits.
          </p>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I'd%20like%20to%20discuss%20your%20services%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-12 py-5 rounded-lg text-xl font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg"
          >
            Get Started Today
            <ArrowRight size={24} />
          </a>
        </div>
      </section>
    </div>
  );
}
