import React from 'react';
import { Target, Eye, Award, Users, Globe, MessageCircle, Heart, Shield, TrendingUp, Zap, Handshake } from 'lucide-react';
import heroImage from '../assets/images/about-hero/Her.jpg';
import { usePage } from '../hooks/useWordPress';
import { wpContent, wpImage, wpTitle } from '../utils/wordpressContent';

export default function AboutPage() {
  const { data: wordpressPage } = usePage('about');

  if (wordpressPage) {
    return (
      <div>
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">{wpTitle(wordpressPage)}</h1>
            {wpImage(wordpressPage) && (
              <img src={wpImage(wordpressPage)} alt={wpTitle(wordpressPage)} className="rounded-2xl shadow-2xl w-full max-h-[520px] object-cover mb-10" />
            )}
            <div className="prose prose-xl max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: wpContent(wordpressPage) }} />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Welcome to <span className="text-gray-900">THEEDYMMA BRAND</span>
              </h1>
              <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                Where importation meets empowerment
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We are more than a sourcing company; we are a bridge between global markets and everyday people who want access to quality goods and the skills to build profitable businesses.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Since 2016, we've been helping customers buy safely, affordably, and consistently from countries like China, Vietnam, Turkey, Bangladesh, India, the UK, and the US. Beyond preorder and sourcing, we also train and mentor aspiring importers, giving them the tools to avoid costly mistakes and succeed with confidence.
              </p>
              <p className="text-xl font-semibold text-green-600">
                At TheeDymma Brand, our heart is simple: bring the world to your doorstep, and put the knowledge in your hands.
              </p>
            </div>
            <div className="h-full flex items-center">
              <img 
                src={heroImage} 
                alt="Chidimma Vera - TheeDymma Brand Founder" 
                className="rounded-2xl shadow-2xl w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>



      {/* Our Story */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Our Story</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>
          <div className="prose prose-xl max-w-none text-gray-600 leading-relaxed">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Meet the Founder – Chidimma Vera</h3>
            <p className="mb-8">
              I'm Chidimma Vera, the face behind TheeDymma Brand.
            </p>
            <p className="mb-8">
              My journey into business started in 2016, not with a big plan but with a simple step of curiosity. From posting products on WhatsApp to running full preorder groups, I've grown a business that now serves both customers who need safe, affordable goods and students who want to learn the secrets of importation.
            </p>
            <p className="mb-8">
              Over the years, I've trained and mentored hundreds of people; moms, students, hustlers, professionals, and SMEs; teaching them how to import from China, Vietnam, Turkey, Bangladesh, India, UK, and the US, as well as specialized tracks like gadgets importation, jewellery importation, and SHEIN fashion sourcing.
            </p>
            <p className="mb-8">
              What drives me is simple: I know how it feels to start small, to struggle with low sales, to face doubts. That's why my mission is not just about selling products; it's about empowering others with the knowledge and confidence to build sustainable businesses.
            </p>
            <p className="mb-8">
              When I'm not sourcing or coaching, I'm creating content to inspire hustlers, helping people build consistency, and cheering others on in their business journey.
            </p>
            <p className="text-xl font-semibold text-green-600">
              I believe importation is more than buying and selling, it's a gateway to independence and opportunities. My vision is to raise a generation of importers who are bold, skilled, and ready to play on the global stage.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-2xl   transition-all duration-300 border border-gray-100">
              <Target className="w-16 h-16 text-green-600 mb-6" />
              <h3 className="text-3xl font-bold text-gray-800 mb-6">Mission</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                To make global markets accessible by helping individuals and businesses import safely, affordably, and profitably, while equipping them with the knowledge and tools to build sustainable businesses.
              </p>
            </div>
            <div className="bg-white p-10 rounded-2xl   transition-all duration-300 border border-gray-100">
              <Eye className="w-16 h-16 text-green-600 mb-6" />
              <h3 className="text-3xl font-bold text-gray-800 mb-6">Vision</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                To become Africa's most trusted importation brand and coaching hub, raising a new generation of confident importers who can compete and thrive in the global marketplace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and every decision we make.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl hover: transition-all duration-300 bg-white">
              <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">1. Honesty</h3>
              <p className="text-gray-600">Transparency in every order, every class, and every transaction.</p>
            </div>
            <div className="text-center p-8 rounded-xl hover: transition-all duration-300 bg-white">
              <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">2. Affordability</h3>
              <p className="text-gray-600">Providing quality goods and training at fair, reachable costs.</p>
            </div>
            <div className="text-center p-8 rounded-xl hover: transition-all duration-300 bg-white">
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">3. Quality</h3>
              <p className="text-gray-600">Delivering verified products, accurate knowledge, and reliable services.</p>
            </div>
            <div className="text-center p-8 rounded-xl hover: transition-all duration-300 bg-white">
              <Zap className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">4. Consistency</h3>
              <p className="text-gray-600">Showing up daily, growing steadily, and helping others stay committed.</p>
            </div>
            <div className="text-center p-8 rounded-xl hover: transition-all duration-300 bg-white">
              <Heart className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">5. Empowerment</h3>
              <p className="text-gray-600">Turning students into skilled importers and customers into business owners.</p>
            </div>
            <div className="text-center p-8 rounded-xl hover: transition-all duration-300 bg-white">
              <Handshake className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">6. Community</h3>
              <p className="text-gray-600">Building supportive spaces where hustlers, moms, students, and professionals can learn and grow together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Impact</h2>
            <p className="text-xl">Real numbers from real entrepreneurs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-white mb-2">2000+</div>
              <p className="text-xl">Students Trained</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">₦2.5B+</div>
              <p className="text-xl">Revenue Generated</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">15+</div>
              <p className="text-xl">Countries Sourced From</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">95%</div>
              <p className="text-xl">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Join the THEEDYMMA BRAND community and transform your entrepreneurial dreams into reality.
          </p>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I'd%20like%20to%20learn%20more%20about%20your%20programs!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-12 py-6 rounded-lg text-xl font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg"
          >
            <MessageCircle size={24} />
            Let's Talk on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
