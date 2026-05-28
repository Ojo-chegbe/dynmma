import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle, Search, HelpCircle } from 'lucide-react';
import { useFAQs } from '../hooks/useWordPress';
import { faqFromWP } from '../utils/wordpressContent';

export default function FAQPage() {
  const { data: wordpressFAQs } = useFAQs();
  const [activeCategory, setActiveCategory] = useState('General Questions');
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const staticFaqCategories = {
    'General Questions': [
      {
        question: 'Do I need a lot of money to start mini importation?',
        answer: 'No. You can start with as little as ₦30,000 or less. Your capital only determines the quantity and type of products you import. With the preorder model, you can even start with little or no risk.'
      },
      {
        question: 'How do I know suppliers are genuine?',
        answer: 'At TheeDymma Brand, we teach supplier verification methods and also give you verified supplier contacts. You\'ll learn how to avoid scams and choose the right factories.'
      },
      {
        question: 'Can I import without traveling abroad?',
        answer: 'Yes. All sourcing, ordering, and shipping can be done 100% online. Our trainings show you how to buy safely from platforms and factories without leaving Nigeria.'
      },
      {
        question: 'What countries do you cover in your masterclasses?',
        answer: 'We currently offer masterclasses on: China, Vietnam, Turkey, India, Bangladesh, UK & US, Gadgets, Jewellery, and Shein. Each has its own detailed curriculum, verified supplier contacts, and shipping guidance.'
      },
      {
        question: 'How do I pay for your services or courses?',
        answer: 'Payments are made in Naira and dollar. We\'ll share account details when you enroll. For importation payments to suppliers, we also provide a Payment Service to handle international transactions safely.'
      }
    ],
    'Course Questions': [
      {
        question: 'How long does shipping usually take?',
        answer: 'Shipping depends on method: Air cargo: 5–14 days, Sea cargo: 2 to 3 months, Express delivery: 1 to 3 days. We\'ll guide you on the best option for your budget and urgency.'
      },
      {
        question: 'What if I don\'t understand tech or online apps?',
        answer: 'Don\'t worry! Our trainings are simplified with videos, screenshots, and step-by-step guidance. Plus, we\'re always available on WhatsApp/Telegram to support you.'
      },
      {
        question: 'Do you offer refunds if I can\'t continue a class?',
        answer: 'We do not offer direct refunds after a class has started, but we can move your enrollment to the next batch or another course that fits your needs.'
      },
      {
        question: 'Can I combine multiple masterclasses?',
        answer: 'Yes! Many of our students take more than one masterclass (e.g. China + Gadgets or Vietnam Hair + Jewellery) to expand their business. We can create discounted combo packages on request.'
      },
      {
        question: 'What\'s included in each masterclass?',
        answer: 'Each masterclass includes verified supplier contacts, payment & shipping guides, cost calculator templates, and access to importer community. Duration varies from 1-3 weeks with lifetime access to materials.'
      }
    ],
    'Payment & Enrollment': [
      {
        question: 'How do I contact you?',
        answer: 'You can reach us through: DM on Facebook/Instagram (Facebook: TheeDymma Brand, Instagram: importwith_dymma), WhatsApp: 08037318480, or by clicking the link in our bio.'
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept bank transfers, online payments, and installment plans. All payments are processed securely. Contact us via WhatsApp for specific payment options and to arrange payment plans if needed.'
      },
      {
        question: 'Can I pay in installments?',
        answer: 'Yes! We offer flexible payment plans for most courses. You can split payments over 2-3 months depending on the course. Contact us on WhatsApp to discuss installment options that work for your budget.'
      },
      {
        question: 'How do I enroll in a course?',
        answer: 'Enrollment is simple! Contact us via WhatsApp with your preferred course, and we\'ll guide you through the process. We\'ll send payment details and course access information once payment is confirmed.'
      },
      {
        question: 'What happens after I make payment?',
        answer: 'Once payment is confirmed, you\'ll receive course access within 24 hours. This includes login details, course materials, bonus resources, and instructions for joining the private community.'
      }
    ],
    'Service Inquiries': [
      {
        question: 'What services do you offer besides courses?',
        answer: 'We offer: Coaching & Mentorship, Product Sourcing & Procurement, Available Goods, Payment Service, and Business Consultations. These services are perfect for busy entrepreneurs who want expert handling of complex processes.'
      },
      {
        question: 'How much do your services cost?',
        answer: 'Service pricing varies based on scope and complexity. Contact us for a custom quote based on your specific needs. We offer competitive rates and transparent pricing.'
      },
      {
        question: 'Can you handle the entire import process for me?',
        answer: 'Yes! Our end-to-end service covers everything from product sourcing to delivery at your doorstep in Nigeria. This includes supplier verification, quality control, shipping arrangements, customs clearance, and final delivery.'
      },
      {
        question: 'What\'s your success rate with service clients?',
        answer: 'Our service clients have a 98% satisfaction rate with successful project completion. We guarantee quality results and provide full support throughout the process. If issues arise, we work diligently to resolve them at no additional cost.'
      },
      {
        question: 'Do you offer lifetime mentorship?',
        answer: 'Yes! We offer lifetime mentorship - learn once, use the knowledge forever. You also get access to our supportive community of importers and ongoing support.'
      }
    ],
    'Import Business': [
      {
        question: 'What are the most profitable products to import?',
        answer: 'The 5 most lucrative niches are: 1) Fashion & Accessories, 2) Hair & Beauty Products, 3) Electronics & Gadgets, 4) Home & Lifestyle, and 5) Health & Fitness. Each offers unique opportunities and high profit margins.'
      },
      {
        question: 'How long does it take to see profits from importing?',
        answer: 'Most of our students see their first profits within 2-3 months of starting. However, building a sustainable, scalable business typically takes 6-12 months. Success depends on product selection, market demand, and execution of strategies learned in our courses.'
      },
      {
        question: 'What are the biggest challenges in import business?',
        answer: 'Common challenges include finding reliable suppliers, quality control, customs procedures, currency exchange, and market competition. Our courses and services are specifically designed to help you overcome these challenges with proven solutions.'
      },
      {
        question: 'Do I need special licenses to import to Nigeria?',
        answer: 'Most products require basic import documentation, but some categories (like pharmaceuticals, food, cosmetics) need special permits from agencies like NAFDAC. We cover all regulatory requirements in our courses and provide guidance on obtaining necessary approvals.'
      },
      {
        question: 'What determines the amount needed for importation?',
        answer: 'The amount needed varies depending on: 1) The type of product you wish to import, 2) Product weight (affects shipping costs), 3) Shipping fee (air vs sea), and 4) Exchange rate. You can start with little or no capital using the preorder model.'
      }
    ]
  };
  const wordpressFaqCategories = wordpressFAQs?.reduce((acc, faq) => {
    const item = faqFromWP(faq);
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push({ question: item.question, answer: item.answer });
    return acc;
  }, {} as Record<string, Array<{ question: string; answer: string }>>);
  const faqCategories = wordpressFaqCategories && Object.keys(wordpressFaqCategories).length > 0
    ? wordpressFaqCategories
    : staticFaqCategories;
  const activeFaqCategory = faqCategories[activeCategory] ? activeCategory : Object.keys(faqCategories)[0];

  const filteredFAQs = Object.entries(faqCategories).reduce((acc, [category, items]) => {
    const filteredItems = items.filter(item => 
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (filteredItems.length > 0) {
      acc[category] = filteredItems;
    }
    return acc;
  }, {} as typeof faqCategories);

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <HelpCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Frequently Asked <span className="text-green-600">Questions</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-12 leading-relaxed">
            Get instant answers to common questions about our courses, services, and import business strategies.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
            />
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Categories Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-2xl p-6 sticky top-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Categories</h3>
                <nav className="space-y-2">
                  {Object.keys(faqCategories).map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                        activeCategory === category
                          ? 'bg-green-600 text-white'
                          : 'text-gray-700 hover:bg-green-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* FAQ Items */}
            <div className="lg:col-span-3">
              {searchTerm ? (
                /* Search Results */
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-8">
                    Search Results for "{searchTerm}"
                  </h2>
                  {Object.keys(filteredFAQs).length > 0 ? (
                    <div className="space-y-8">
                      {Object.entries(filteredFAQs).map(([category, items]) => (
                        <div key={category}>
                          <h3 className="text-xl font-semibold text-green-600 mb-4">{category}</h3>
                          <div className="space-y-4">
                            {items.map((item, index) => {
                              const globalIndex = Object.values(faqCategories).flat().indexOf(item);
                              return (
                                <div key={globalIndex} className="bg-gray-50 rounded-xl overflow-hidden">
                                  <button
                                    onClick={() => toggleItem(globalIndex)}
                                    className="w-full text-left p-6 hover:bg-gray-100 transition-colors duration-200"
                                  >
                                    <div className="flex justify-between items-center">
                                      <h4 className="text-lg font-semibold text-gray-800 pr-4">{item.question}</h4>
                                      {openItems.includes(globalIndex) ? (
                                        <ChevronUp className="w-5 h-5 text-green-600 flex-shrink-0" />
                                      ) : (
                                        <ChevronDown className="w-5 h-5 text-green-600 flex-shrink-0" />
                                      )}
                                    </div>
                                  </button>
                                  {openItems.includes(globalIndex) && (
                                    <div className="px-6 pb-6">
                                      <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-xl text-gray-600 mb-4">No results found for "{searchTerm}"</p>
                      <p className="text-gray-500">Try adjusting your search terms or browse categories below.</p>
                    </div>
                  )}
                </div>
              ) : (
                /* Category View */
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-8">{activeFaqCategory}</h2>
                  <div className="space-y-4">
                    {faqCategories[activeFaqCategory as keyof typeof faqCategories].map((item, index) => {
                      const categoryStartIndex = Object.entries(faqCategories)
                        .slice(0, Object.keys(faqCategories).indexOf(activeFaqCategory))
                        .reduce((acc, [, items]) => acc + items.length, 0);
                      const globalIndex = categoryStartIndex + index;
                      
                      return (
                        <div key={index} className="bg-gray-50 rounded-xl overflow-hidden hover: transition-all duration-300">
                          <button
                            onClick={() => toggleItem(globalIndex)}
                            className="w-full text-left p-6 hover:bg-gray-100 transition-colors duration-200"
                          >
                            <div className="flex justify-between items-center">
                              <h4 className="text-lg font-semibold text-gray-800 pr-4">{item.question}</h4>
                              {openItems.includes(globalIndex) ? (
                                <ChevronUp className="w-5 h-5 text-green-600 flex-shrink-0" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-green-600 flex-shrink-0" />
                              )}
                            </div>
                          </button>
                          {openItems.includes(globalIndex) && (
                            <div className="px-6 pb-6">
                              <div className="border-t pt-4">
                                <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Still Have Questions?</h2>
          <p className="text-xl text-gray-600 mb-12">
            Can't find what you're looking for? Our team is available 24/7 via WhatsApp to provide 
            personalized answers and guidance for your specific situation.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-2xl ">
              <MessageCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">WhatsApp Support</h3>
              <p className="text-gray-600 mb-6">Get instant answers from our expert team</p>
              <a
                href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I%20have%20a%20question%20that%20wasn't%20covered%20in%20your%20FAQ."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle size={20} />
                Chat Now
              </a>
            </div>
            
            <div className="bg-white p-8 rounded-2xl ">
              <HelpCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Free Consultation</h3>
              <p className="text-gray-600 mb-6">Book a free 15-minute strategy session</p>
              <a
                href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I'd%20like%20to%20book%20a%20free%20consultation%20to%20discuss%20my%20import%20business%20goals."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
              >
                <HelpCircle size={20} />
                Book Session
              </a>
            </div>
          </div>
          
          <p className="text-gray-500">
            Our response time is typically under 5 minutes during business hours, and we're available 24/7 for urgent matters.
          </p>
        </div>
      </section>

      {/* Popular Resources */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Popular Resources</h2>
            <p className="text-xl text-gray-600">
              Explore these helpful resources while you're here
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a
              href="/courses"
              className="bg-green-50 p-8 rounded-2xl hover: transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Browse Courses</h3>
              <p className="text-gray-600">Explore our comprehensive training programs</p>
            </a>
            
            <a
              href="/services"
              className="bg-gray-50 p-8 rounded-2xl hover: transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Our Services</h3>
              <p className="text-gray-600">Professional done-for-you import services</p>
            </a>
            
            <a
              href="/blog"
              className="bg-blue-50 p-8 rounded-2xl hover: transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-center"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Free Resources</h3>
              <p className="text-gray-600">Read our blog for tips and insights</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
