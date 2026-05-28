import { Link } from 'react-router-dom';
import { ArrowRight, Globe, BookOpen, Users, Star, CheckCircle, MessageCircle, Send } from 'lucide-react';
import { useFeaturedCourses, useFeaturedTestimonials, useSiteSettings } from '../hooks/useWordPress';
import { courseCardFromWP, testimonialFromWP } from '../utils/wordpressContent';

export default function HomePage() {
  const { data: wordpressCourses } = useFeaturedCourses();
  const { data: wordpressTestimonials } = useFeaturedTestimonials();
  const { data: settings } = useSiteSettings();
  const homeFields = settings?.pages?.home || {};
  const staticFeaturedCourses = [
    {
      id: 'china-importation',
      title: 'China Importation Masterclass',
      description: 'Master the art of sourcing profitable products from China with our comprehensive course.',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '8 weeks',
      level: 'Beginner to Advanced'
    },
    {
      id: 'jewellery-importation',
      title: 'Jewellery Importation Business',
      description: 'Build a profitable jewellery import business with insider knowledge and proven strategies.',
      image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '6 weeks',
      level: 'Intermediate'
    },
    {
      id: 'gadget-importation',
      title: 'Gadget & Electronics Import',
      description: 'Discover how to import trending gadgets and electronics for maximum profit.',
      image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800',
      duration: '10 weeks',
      level: 'Advanced'
    }
  ];

  const staticTestimonials = [
    {
      name: 'Ada',
      text: 'Before joining TheeDymma Brand\'s class, I thought importation was too complicated. After the training, I successfully ordered my first goods from 1688 and they arrived safely. The step-by-step lessons made everything so clear!',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
      course: 'China Importation Student'
    },
    {
      name: 'Chinedu',
      text: 'I run a small boutique and always wanted to bring in Turkish fashion. With Dymma\'s guidance, I found real factories, got better prices, and my customers now prefer my new stock. This class is worth every naira.',
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150',
      course: 'Turkey Importation Student'
    },
    {
      name: 'Ifeoma',
      text: 'The Vietnam Masterclass changed my business. I used to buy from local resellers, but now I buy hair directly from factories in Vietnam with the contacts I got from the class. My profit has doubled!',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150',
      course: 'Vietnam Hair Student'
    }
  ];
  const featuredCourses = wordpressCourses?.length ? wordpressCourses.map(courseCardFromWP) : staticFeaturedCourses;
  const testimonials = wordpressTestimonials?.length
    ? wordpressTestimonials.map(testimonialFromWP).map(item => ({
        name: item.name,
        text: item.testimonial,
        image: '',
        course: item.course || item.business,
      }))
    : staticTestimonials;

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen bg-white relative overflow-hidden">
        {/* Text and Buttons Section */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-800 pt-20 pb-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            {homeFields.hero_title || (
              <>
                Turn Small Imports into a<br />
                <span className="text-gray-900">Big Business with Expert</span><br />
                Guidance
              </>
            )}
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed">
            {homeFields.hero_subtitle || 'At TheeDymma Brand, we help you identify and master the most profitable importation niches. Learn from experts and build your successful import business.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/courses"
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-lg"
            >
              Explore Our Courses
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/services"
              className="border border-gray-200 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              View Our Services
              <Globe size={20} />
            </Link>
          </div>
        </div>
        
        {/* Image Section */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <img 
            src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Global Trade Success"
            className="w-full h-96 md:h-[500px] object-cover rounded-xl"
          />
        </div>
      </section>

      {/* Key Offerings */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-gray-50 border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <BookOpen className="w-16 h-16 text-green-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Expert-Led Courses</h3>
              <p className="text-gray-600">Comprehensive training programs designed by successful entrepreneurs and trade experts.</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-gray-50 border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <Users className="w-16 h-16 text-green-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Done-For-You Services</h3>
              <p className="text-gray-600">Let our experts handle the complex processes while you focus on growing your business.</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-gray-50 border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <Globe className="w-16 h-16 text-green-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Sourcing Network</h3>
              <p className="text-gray-600">Access our vetted network of suppliers from China, Turkey, Dubai, and beyond.</p>
            </div>
          </div>
        </div>
      </section>


      {/* Featured Courses */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Featured Courses</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your entrepreneurial dreams into reality with our proven, step-by-step courses.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{course.title}</h3>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                    <span>Duration: {course.duration}</span>
                    <span>Level: {course.level}</span>
                  </div>
                  <Link
                    to={`/courses/${course.id}`}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-all duration-200 flex items-center justify-center gap-2 w-full"
                  >
                    Learn More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/courses"
              className="bg-white border border-gray-200 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all duration-300 inline-flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-sm"
            >
              View All Courses
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Global Trade Success" 
                className="rounded-xl "
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Your Partner in Profitable Trade
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Practical, Step-by-Step Training</h3>
                    <p className="text-gray-600">No fluff, no theory. Just actionable strategies that work in today's market.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Access to Vetted Suppliers</h3>
                    <p className="text-gray-600">Connect with reliable, tested suppliers who deliver quality products on time.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">End-to-End Support</h3>
                    <p className="text-gray-600">From product sourcing to customs clearance, we're with you every step of the way.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Real Success Stories</h3>
                    <p className="text-gray-600">Join hundreds of entrepreneurs who've built profitable businesses with our guidance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from entrepreneurs who transformed their lives with THEEDYMMA BRAND.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl   transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div 
                    className="w-12 h-12 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center mr-4"
                    aria-label={testimonial.name}
                  >
                    <span className="font-bold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-green-600 font-medium">{testimonial.course}</p>
                    <div className="flex text-green-600 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/testimonials"
              className="text-green-600 font-semibold hover:text-green-700 transition-colors inline-flex items-center gap-2"
            >
              Read More Success Stories
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to Build Your Importation Empire?
          </h2>
          <p className="text-xl mb-12 max-w-3xl mx-auto">
            Join thousands of successful entrepreneurs who started their journey with TheeDymma Brand. 
            Your profitable international trade business awaits.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
            <div className="bg-white p-8 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="text-gray-800 font-semibold">Contact Us</p>
                <p className="text-gray-600">TheeDymma Brand</p>
                <p className="text-green-600 font-bold">08037318480</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I'm%20ready%20to%20build%20my%20importation%20empire!"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
              <a
                href="https://t.me/theedymmabrandchinapreoeder"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-bold hover:bg-gray-100 transition-all duration-300 inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg"
              >
                <Send size={20} />
                Telegram Group
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
