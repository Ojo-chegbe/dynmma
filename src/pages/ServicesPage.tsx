import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Users, Globe, Package, CreditCard, MessageCircle } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      id: 'coaching-mentorship',
      title: 'Coaching & Mentorship',
      description: 'Importation looks easy on the surface — just click, pay, and ship, right? But many beginners lose money to fake suppliers, wrong shipping choices, and poor pricing. That\'s why our Coaching & Mentorship Program exists: to shorten your learning curve, help you avoid costly mistakes, and give you the confidence to import like a pro.',
      icon: Users,
      features: [
        'Supplier Search & Verification – How to find trusted suppliers and avoid scams',
        'Set up Payments – Alipay, Cards, Agents Contacts, and reliable foreign payment methods',
        'Shipping Options – Express, air, and sea cargo explained with timelines & costs',
        'QC (Quality Control) – How to check products before shipping even without being there',
        'Pricing & Profit – How to calculate shipping costs and set profitable prices',
        'How to Run successful Preorder Model – How to start small, get paid before buying, and grow steadily',
        'Marketing Basics – Simple tips to move your stock fast'
      ],
      cta: 'Learn More & Join the Next Cohort'
    },
    {
      id: 'product-sourcing-procurement',
      title: 'Product Sourcing & Procurement',
      description: 'Product sourcing/procurement is the process of finding reliable suppliers or factories, negotiating prices, purchasing products, and ensuring quality before shipping. At TheeDymma Brand, we help you connect directly to trusted sources — whether you want to buy small quantities or bulk for your business.',
      icon: Globe,
      features: [
        'Supplier & Factory Research – Verified, trusted, and affordable sources',
        'MOQ & Price Negotiation – Helping you beat supplier minimums at better costs',
        'Purchasing & Payments – We handle payments securely on your behalf',
        'QC (Quality Control) – Goods are inspected with photos/videos before shipping',
        'Shipping Solutions – Bulk or small cargo, air, sea, or express'
      ],
      cta: 'Learn More & Start Procurement'
    },
    {
      id: 'available-goods',
      title: 'Available Goods',
      description: 'Available goods are products we\'ve already sourced and verified, ready for immediate purchase or quick preorder. Instead of waiting long for sourcing or production, you can buy directly from our catalog and enjoy fast delivery at affordable prices.',
      icon: Package,
      features: [
        'Fashion: Men\'s, women\'s, and children\'s clothing & accessories',
        'Gadgets: Phones, accessories, smart devices',
        'Jewellery: Necklaces, earrings, rings, and more',
        'Household & Lifestyle: Kitchenware, décor, everyday items',
        'Seasonal Items: Back-to-school supplies, festive goods, trending items'
      ],
      cta: 'Learn More & Shop Available Goods'
    },
    {
      id: 'payment-service',
      title: 'Payment Service',
      description: 'Many importers and shoppers struggle with paying international suppliers — some platforms reject local cards, others require foreign accounts, and scams are everywhere. That\'s why we created our secure Payment Service: to help you make safe, fast, and verified international payments without stress.',
      icon: CreditCard,
      features: [
        'Pay for Me Services on platforms like 1688 and pinduoduo',
        'Direct Payment to Suppliers',
        'Multi-Currency Support – USD, RMB, VIETNAM DONG, INDIAN RUPEES etc',
        'Secure Transactions – Every payment is verified and receipted',
        'Competitive Exchange Rates – Transparent fees, no hidden charges',
        'Platform Coverage – Use our service for 1688, PINDUODUO, Alibaba, Shein, Amazon, eBay, and more',
        'Instant Confirmation – Proof of payment sent immediately'
      ],
      cta: 'Learn More & Use Our Payment Service'
    },
    {
      id: 'business-consultations',
      title: 'Business Consultations',
      description: 'Starting or growing a business can feel overwhelming — from registration and branding to marketing and customer retention. Our Business Consultation Service gives you clarity, direction, and practical strategies to help you build and scale with confidence.',
      icon: Users,
      features: [
        'Business Setup Guidance – Naming, registration, and branding strategies',
        'Guidance on Where to Source your Goods',
        'Pricing & Marketing Strategies – How to price right and attract the right customers',
        'Customer Retention Plans – Keeping your buyers coming back',
        'Growth Roadmaps – Practical steps for scaling from mini importer to SME',
        'Systems & Structures – Tools and processes to stay consistent and professional'
      ],
      cta: 'Learn More & Book a Consultation'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Our <span className="text-green-600">Services</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            At TheeDymma Brand, we offer comprehensive solutions to help you succeed in mini-importation. 
            From coaching and mentorship to done-for-you services, we've got you covered.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-xl ">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Coaching & Mentorship</h3>
              <p className="text-gray-600 text-sm">Learn to import like a pro with our expert guidance</p>
            </div>
            <div className="bg-white p-6 rounded-xl ">
              <Globe className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Product Sourcing</h3>
              <p className="text-gray-600 text-sm">We find and verify suppliers for you</p>
            </div>
            <div className="bg-white p-6 rounded-xl ">
              <CreditCard className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Payment Services</h3>
              <p className="text-gray-600 text-sm">Safe international payments made easy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions designed to support your import business at every stage
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.id} className="bg-gray-50 p-8 rounded-2xl  transition-all duration-300 transform hover:scale-105 group border border-gray-100 flex flex-col h-full">
                  <div className="flex-1">
                    <Icon className="w-16 h-16 text-green-600 mb-6 group-hover:text-yellow-500 transition-colors duration-300" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="space-y-2 mb-8">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start text-gray-600 text-sm">
                          <ArrowRight size={16} className="text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-3 mt-auto">
                    <Link
                      to={`/services/${service.id}`}
                      className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 flex items-center justify-center gap-2 w-full group-hover:bg-yellow-500 group-hover:text-gray-900"
                    >
                      Learn More
                      <ArrowRight size={16} />
                    </Link>
                    <a
                      href={`https://wa.me/2348037318480?text=${encodeURIComponent(`Hello TheeDymma Brand! I'm interested in your ${service.title} service. ${service.cta}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition-all duration-200 flex items-center justify-center gap-2 group-hover:bg-green-600 group-hover:text-white"
                    >
                      <MessageCircle size={16} />
                      {service.cta}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined, proven approach that delivers results every time
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Consultation</h3>
              <p className="text-gray-600">We understand your needs and develop a customized strategy</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Planning</h3>
              <p className="text-gray-600">Create detailed execution plan with timelines and milestones</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Execution</h3>
              <p className="text-gray-600">Our experts handle all aspects of implementation</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Delivery</h3>
              <p className="text-gray-600">Receive your products and ongoing support for success</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Scale Your Business?
          </h2>
          <p className="text-xl mb-12">
            Let our experts handle the complexities while you focus on what matters most - growing your profits.
          </p>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I'd%20like%20to%20discuss%20your%20services%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-500 text-gray-900 px-12 py-6 rounded-lg text-xl font-bold hover:bg-yellow-400 transition-all duration-300 inline-flex items-center gap-3 transform hover:scale-105"
          >
            Get Started Today
            <ArrowRight size={24} />
          </a>
        </div>
      </section>
    </div>
  );
}