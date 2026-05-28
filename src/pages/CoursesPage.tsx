import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, BarChart, Star, Users } from 'lucide-react';
import { useCourses } from '../hooks/useWordPress';
import { courseCardFromWP } from '../utils/wordpressContent';

export default function CoursesPage() {
  const { data: wordpressCourses } = useCourses();
  const staticCourses = [
    {
      id: 'china-importation',
      title: 'China Importation Masterclass',
      tagline: 'Master the World\'s Biggest Manufacturing Hub',
      description: 'China is the world\'s biggest manufacturing hub and the heartbeat of global trade. From clothing and shoes to gadgets, homeware, and accessories — China offers variety, affordability, and huge profit opportunities.',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '3 weeks',
      level: 'Beginner to Advanced',
      students: '500+',
      rating: 4.9,
      price: '₦20,000',
      features: [
        'Platforms & Factories – Master 1688, Pinduoduo, Taobao, Alibaba',
        'Supplier Verification – Steps to confirm genuine suppliers and avoid scams',
        'Safe Payments – Learn Alipay, Mastercard, WeChat Pay, Pay-for-Me Services',
        'Shipping Options – Express, air, and sea cargo explained with timelines & costs',
        'QC (Quality Control) – How to confirm product quality before shipping',
        'Costing & Pricing – How to calculate total landed cost and set profitable prices',
        'Preorder Model – How to start small with little capital and guaranteed sales'
      ]
    },
    {
      id: 'vietnam-importation',
      title: 'Vietnam Importation Masterclass',
      tagline: 'Premium Hair & Fashion from Vietnam',
      description: 'Vietnam is one of the leading hubs for premium-quality hair, clothing, and accessories. Their hair industry is famous for natural human hair extensions, closures, and frontals.',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '2 weeks',
      level: 'Beginner',
      students: '300+',
      rating: 4.8,
      price: '₦20,000',
      features: [
        'Hair Importation – Sources, qualities, closures & frontals',
        'Clothing & Accessories – Kids wear, footwear, boutique fashion',
        '15 verified Vietnamese hair factory contacts',
        'How to identify donor hair and test for real human hair',
        'MOQ negotiation and safe payment methods',
        'Shipping methods and costing strategies'
      ]
    },
    {
      id: 'turkey-importation',
      title: 'Turkey Importation Masterclass',
      tagline: 'Premium Fashion & Textiles from Turkey',
      description: 'Turkey has become one of the most sought-after destinations for premium fashion sourcing. From abayas and luxury-inspired clothing to shoes, kids\' wear, and high-quality fabrics.',
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '2 weeks',
      level: 'Intermediate',
      students: '200+',
      rating: 4.9,
      price: '₦20,000',
      features: [
        'Verified list of premium Turkish suppliers',
        'Categories: abayas, luxury fashion, shoes, kids wear, fabrics',
        'Clear understanding of payments & shipping',
        'Ability to negotiate MOQs and prices confidently',
        'Access to high-quality fashion that sells fast in Nigeria',
        'Confidence to import directly without middlemen'
      ]
    },
    {
      id: 'india-importation',
      title: 'India Importation Masterclass',
      tagline: 'Unique Products from India',
      description: 'India is one of the richest sourcing hubs for unique products — from gold-plated and silver jewellery to textiles, fabrics, and handcrafted items.',
      image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '2 weeks',
      level: 'Beginner',
      students: '150+',
      rating: 4.7,
      price: '₦10,000',
      features: [
        'Verified list of Indian suppliers (jewellery, fabrics, handicrafts)',
        'Knowledge of safe payments and trusted money exchangers',
        'Step-by-step training on shipping methods into Nigeria',
        'How to identify unique products that sell fast in Nigeria',
        'Confidence to import directly at affordable costs',
        'Jewellery grades and quality identification'
      ]
    },
    {
      id: 'bangladesh-importation',
      title: 'Bangladesh Importation Masterclass',
      tagline: 'Textiles & Garments from Bangladesh',
      description: 'Bangladesh is one of the world\'s largest exporters of textiles and ready-made garments. From t-shirts, denim, and kids\' clothing to custom fabrics and bulk apparel.',
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '2 weeks',
      level: 'Beginner',
      students: '100+',
      rating: 4.6,
      price: '₦10,000',
      features: [
        'Verified supplier list of Bangladeshi garment & textile factories',
        'Step-by-step guide on beating high MOQs',
        'Safe payment options and reliable money exchangers',
        'Knowledge of air & sea shipping for bulk clothing',
        'How to identify trending apparel for the Nigerian market',
        'Factory sourcing and negotiation strategies'
      ]
    },
    {
      id: 'uk-us-importation',
      title: 'UK & US Importation Masterclass',
      tagline: 'Clearance & Outlet Deals from UK/US',
      description: 'Learn to shop clearance, outlets, and liquidation deals. Covers Amazon, eBay, Shein UK/US, safe payments, and verified logistics.',
      image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '2 weeks',
      level: 'Intermediate',
      students: '250+',
      rating: 4.8,
      price: '₦20,000',
      features: [
        'Clearance and outlet shopping strategies',
        'Amazon, eBay, Shein UK/US navigation',
        'Safe payment methods for international shopping',
        'Verified logistics contacts for UK/US shipping',
        'How to find liquidation deals and bulk purchases',
        'Customs and shipping considerations'
      ]
    },
    {
      id: 'gadgets-importation',
      title: 'Phones & Gadgets Importation Masterclass',
      tagline: 'Import New & Used Gadgets from USA, UK, China',
      description: 'This training focuses on importing new and fairly used phones and gadgets directly from the USA, UK, and China. Perfect for Nigeria\'s huge smartphone and gadget market.',
      image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '2 weeks',
      level: 'Intermediate',
      students: '400+',
      rating: 4.7,
      price: '₦20,000',
      features: [
        'Verified platforms & offline contacts for gadgets',
        'Clear knowledge of shipping methods & timelines',
        'Step-by-step landed cost calculation',
        'Confidence to import phones & gadgets directly',
        'Ability to identify safe deals for both new & fairly used products',
        'Warranty and quality considerations'
      ]
    },
    {
      id: 'jewellery-importation',
      title: 'Jewellery Importation Masterclass',
      tagline: 'High-Profit Jewelry Import Business',
      description: 'Jewellery is one of the highest profit-margin products in mini importation. From gold-plated and silver jewellery to fashion and costume pieces.',
      image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '1 week',
      level: 'Beginner',
      students: '200+',
      rating: 4.9,
      price: '₦25,000',
      features: [
        'Verified suppliers\' contacts, including Chuan Hui, Sunbelle, and others',
        'Knowledge of jewellery grades (18k, 24k, gold-plated, silver, stainless steel)',
        'How to calculate landed costs for lightweight items',
        'Trusted payment and shipping methods for jewellery',
        'How to identify hot-selling jewellery pieces for Nigeria',
        'Packaging and presentation for resale'
      ]
    },
    {
      id: 'shein-importation',
      title: 'Shein Importation Masterclass',
      tagline: 'Import from Shein App & Shein Bales',
      description: 'Learn how to source both Shein app items and Shein bales from China. Step-by-step guide to set up, order, make payments, and ship to Nigeria confidently.',
      image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '1 week',
      level: 'Beginner',
      students: '300+',
      rating: 4.6,
      price: '₦10,000',
      features: [
        'Skills to order directly from the Shein app',
        'Knowledge of how Shein bales are sourced & shipped',
        'Verified supplier & logistics contacts',
        'Tips for discounts and promo codes',
        'Step-by-step guidance until you can import confidently',
        'Virtual dollar account setup and US/UK shipping addresses'
      ]
    }
  ];
  const courses = wordpressCourses?.length ? wordpressCourses.map(courseCardFromWP) : staticCourses;

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Master Importation with <span className="text-green-600">Expert-Led Courses</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            At TheeDymma Brand, we provide practical, step-by-step masterclasses that help you import confidently 
            from different countries and platforms. Each course comes with verified supplier contacts, safe payment methods, and shipping guidance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl ">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-800 mb-2">2000+</div>
              <p className="text-gray-600">Students Trained</p>
            </div>
            <div className="bg-white p-6 rounded-xl ">
              <Star className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-800 mb-2">4.8/5</div>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div className="bg-white p-6 rounded-xl ">
              <BarChart className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-800 mb-2">95%</div>
              <p className="text-gray-600">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Choose Your Path to Success</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each course is designed to take you from beginner to profitable entrepreneur with real-world strategies and ongoing support.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden group">
                <div className="relative">
                  <img src={course.image} alt={course.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {course.level}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{course.title}</h3>
                  <p className="text-green-600 font-semibold mb-3">{course.tagline}</p>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={16} />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-green-600" fill="currentColor" />
                      <span>{course.rating}</span>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="text-2xl font-bold text-green-600 mb-4">{course.price}</div>
                    <Link
                      to={`/courses/${course.id}`}
                      className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 flex items-center justify-center gap-2 w-full hover:-translate-y-0.5 hover:shadow-md"
                    >
                      View Course Details
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Courses */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Why Choose THEEDYMMA Courses?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We don't just teach - we transform lives with practical, results-driven education
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Practical Learning</h3>
              <p className="text-gray-600">No fluff or theory. Only actionable strategies you can implement immediately.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Expert Instructors</h3>
              <p className="text-gray-600">Learn from successful entrepreneurs who've built million-naira businesses.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Proven Results</h3>
              <p className="text-gray-600">95% of our graduates start profitable businesses within 90 days.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Ongoing Support</h3>
              <p className="text-gray-600">Lifetime access to updates, community, and ongoing mentorship.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Import Business?
          </h2>
          <p className="text-xl mb-12">
            Join thousands of successful entrepreneurs who started their journey with THEEDYMMA BRAND courses.
          </p>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I'm%20interested%20in%20enrolling%20in%20your%20courses."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-12 py-6 rounded-lg text-xl font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg"
          >
            <Users size={24} />
            Enroll Now via WhatsApp
            <ArrowRight size={24} />
          </a>
        </div>
      </section>
    </div>
  );
}
