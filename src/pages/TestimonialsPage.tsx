import { Star, Quote, MessageCircle, CheckCircle } from 'lucide-react';
import { useTestimonials } from '../hooks/useWordPress';
import { testimonialFromWP } from '../utils/wordpressContent';

export default function TestimonialsPage() {
  const { data: wordpressTestimonials } = useTestimonials();
  const staticSuccessStories = [
    {
      name: 'Ada',
      business: 'China Importation Student',
      revenue: 'Successful First Order',
      testimonial: 'Before joining TheeDymma Brand\'s class, I thought importation was too complicated. After the training, I successfully ordered my first goods from 1688 and they arrived safely. The step-by-step lessons made everything so clear!',
      results: [
        'Completed China Importation Masterclass',
        'Successfully ordered from 1688 platform',
        'Received goods safely and on time',
        'Gained confidence in importation process'
      ],
      course: 'China Importation Masterclass',
      location: 'Student',
      rating: 5
    },
    {
      name: 'Chinedu',
      business: 'Turkey Importation Student',
      revenue: 'Boutique Owner',
      testimonial: 'I run a small boutique and always wanted to bring in Turkish fashion. With Dymma\'s guidance, I found real factories, got better prices, and my customers now prefer my new stock. This class is worth every naira.',
      results: [
        'Found real Turkish factories',
        'Got better prices than before',
        'Customers prefer new Turkish stock',
        'Increased boutique sales'
      ],
      course: 'Turkey Importation Masterclass',
      location: 'Boutique Owner',
      rating: 5
    },
    {
      name: 'Ifeoma',
      business: 'Vietnam Hair Student',
      revenue: 'Doubled Profit',
      testimonial: 'The Vietnam Masterclass changed my business. I used to buy from local resellers, but now I buy hair directly from factories in Vietnam with the contacts I got from the class. My profit has doubled!',
      results: [
        'Changed from local resellers to direct factories',
        'Got 15 verified Vietnamese hair factory contacts',
        'Doubled profit margins',
        'Better quality hair products'
      ],
      course: 'Vietnam Importation Masterclass',
      location: 'Hair Business Owner',
      rating: 5
    },
    {
      name: 'Precious',
      business: 'UK/US Importation Student',
      revenue: 'Direct UK/US Imports',
      testimonial: 'Thanks to the UK & US class, I now buy directly from clearance outlets and ship down to Nigeria. The verified logistics contact I got was a lifesaver!',
      results: [
        'Learned UK & US importation',
        'Buys from clearance outlets',
        'Got verified logistics contacts',
        'Successful shipping to Nigeria'
      ],
      course: 'UK & US Importation Masterclass',
      location: 'Student',
      rating: 5
    },
    {
      name: 'Ayo',
      business: 'Bangladesh Importation Student',
      revenue: 'Fabric Business',
      testimonial: 'I didn\'t even know Bangladesh was a sourcing hub until I joined the class. The fabric suppliers I got from Dymma\'s training have been amazing. My customers love the quality.',
      results: [
        'Discovered Bangladesh as sourcing hub',
        'Got amazing fabric suppliers',
        'Customers love the quality',
        'Built fabric import business'
      ],
      course: 'Bangladesh Importation Masterclass',
      location: 'Fabric Business Owner',
      rating: 5
    },
    {
      name: 'Chioma',
      business: 'Shein Importation Student',
      revenue: 'Growing Boutique',
      testimonial: 'Shein bales looked confusing at first, but Dymma broke it down step by step. I also learned to order directly from the app. Now I combine both and my boutique is growing fast.',
      results: [
        'Learned Shein bale sourcing',
        'Can order directly from Shein app',
        'Combines both methods successfully',
        'Boutique growing fast'
      ],
      course: 'Shein Importation Masterclass',
      location: 'Boutique Owner',
      rating: 5
    },
    {
      name: 'Kelvin',
      business: 'Gadgets Importation Student',
      revenue: 'Gadget Business',
      testimonial: 'With the Gadgets Masterclass, I got direct contacts of suppliers. I now import London-used phones confidently and sell out quickly.',
      results: [
        'Got direct supplier contacts',
        'Imports London-used phones confidently',
        'Sells out quickly',
        'Profitable gadget business'
      ],
      course: 'Gadgets Importation Masterclass',
      location: 'Gadget Business Owner',
      rating: 5
    },
    {
      name: 'Amara',
      business: 'Jewellery Importation Student',
      revenue: 'Jewellery Business',
      testimonial: 'I joined the Jewellery class and was surprised how easy it was. The supplier contacts (including Chuan Hui and Sunbelle) are real. I\'ve sold my first set and already planning a bigger order.',
      results: [
        'Found jewellery importation easy',
        'Got real supplier contacts (Chuan Hui, Sunbelle)',
        'Sold first set successfully',
        'Planning bigger orders'
      ],
      course: 'Jewellery Importation Masterclass',
      location: 'Jewellery Business Owner',
      rating: 5
    }
  ];

  const staticServiceTestimonials = [
    {
      name: 'Mary',
      business: 'Procurement Service Client',
      revenue: 'Satisfied Client',
      testimonial: 'I gave TheeDymma Brand my links and details, and within days, my order was sourced, confirmed, and shipped. No stress at all. They updated me every step of the way.',
      results: [
        'Order sourced and confirmed quickly',
        'No stress throughout the process',
        'Regular updates provided',
        'Satisfied with service quality'
      ],
      course: 'Procurement Service',
      location: 'Client',
      rating: 5
    },
    {
      name: 'James',
      business: 'Payment Service Client',
      revenue: 'Payment Success',
      testimonial: 'I couldn\'t pay my supplier on 1688 because of Alipay issues. Dymma handled it for me, the payment went through, and I got proof instantly. Very reliable service.',
      results: [
        'Solved Alipay payment issues',
        'Payment went through successfully',
        'Got instant proof of payment',
        'Very reliable service'
      ],
      course: 'Payment Service',
      location: 'Client',
      rating: 5
    },
    {
      name: 'Bisi',
      business: 'Preorder Group Member',
      revenue: 'Group Member',
      testimonial: 'I joined the preorder group and it helped me get items I could never afford alone. The transparency and updates are the best I\'ve seen.',
      results: [
        'Got items through group buying',
        'Affordable prices through group orders',
        'Best transparency and updates',
        'Great group experience'
      ],
      course: 'Preorder Group',
      location: 'Group Member',
      rating: 5
    },
    {
      name: 'Ugo',
      business: 'Business Consultation Client',
      revenue: 'Business Growth',
      testimonial: 'The consultation gave me clarity on how to scale my preorder group. Dymma broke down my mistakes and gave me a practical roadmap. I left the session motivated and confident.',
      results: [
        'Got clarity on scaling preorder group',
        'Mistakes identified and explained',
        'Received practical roadmap',
        'Left motivated and confident'
      ],
      course: 'Business Consultation',
      location: 'Client',
      rating: 5
    },
    {
      name: 'Tolu',
      business: 'Coaching Student',
      revenue: 'Confident Importer',
      testimonial: 'I was scared of scams, but after Dymma\'s mentorship, I now verify suppliers myself. I\'ve done 3 successful orders without any losses. The confidence I gained is priceless.',
      results: [
        'Overcame fear of scams',
        'Learned to verify suppliers',
        '3 successful orders without losses',
        'Gained priceless confidence'
      ],
      course: 'Coaching & Mentorship',
      location: 'Student',
      rating: 5
    },
    {
      name: 'Faith',
      business: 'Returning Procurement Client',
      revenue: 'Loyal Client',
      testimonial: 'I\'ve used TheeDymma Brand for procurement more than three times. Each time, I got my goods exactly as described. Very honest, she even sent me direct screenshots of my cost on 1688. They always deliver.',
      results: [
        'Used service more than 3 times',
        'Goods always as described',
        'Very honest and transparent',
        'Always delivers on promises'
      ],
      course: 'Procurement Service',
      location: 'Returning Client',
      rating: 5
    },
    {
      name: 'Daniel',
      business: 'Community Member',
      revenue: 'Community Support',
      testimonial: 'Being part of Dymma\'s community gave me the push I needed. It\'s not just training — it\'s family. Everyone shares tips and supports each other.',
      results: [
        'Got the push needed to start',
        'Feels like family, not just training',
        'Everyone shares tips',
        'Great community support'
      ],
      course: 'Community Member',
      location: 'Community Member',
      rating: 5
    }
  ];
  const mappedTestimonials = wordpressTestimonials?.length ? wordpressTestimonials.map(testimonialFromWP) : null;
  const successStories = mappedTestimonials?.filter(item => item.business !== 'Service Client') || staticSuccessStories;
  const serviceTestimonials = mappedTestimonials?.filter(item => item.business === 'Service Client') || staticServiceTestimonials;


  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Success <span className="text-green-600">Stories</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Real entrepreneurs, real results. Discover how THEEDYMMA BRAND students 
            transformed their lives and built profitable import businesses.
          </p>
        </div>
      </section>


      {/* Success Stories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Transformation Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From struggling entrepreneurs to thriving business owners - these are their journeys
            </p>
          </div>

          <div className="space-y-12">
            {successStories.map((story, index) => (
              <div key={index}>
                <div>
                  <div className="bg-white p-8 rounded-2xl  relative">
                    <Quote className="absolute -top-4 -left-4 w-8 h-8 text-green-600" />
                    
                    <div className="flex items-center mb-6">
                      <div className="flex text-green-600 mb-2">
                        {[...Array(story.rating)].map((_, i) => (
                          <Star key={i} size={20} fill="currentColor" />
                        ))}
                      </div>
                    </div>
                    
                    <blockquote className="text-lg text-gray-700 italic mb-6 leading-relaxed">
                      "{story.testimonial}"
                    </blockquote>
                    
                    <div className="border-t pt-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{story.name}</h3>
                          <p className="text-green-600 font-semibold">{story.business}</p>
                          <p className="text-gray-500 text-sm">{story.location}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600">{story.revenue}</div>
                          <p className="text-gray-500 text-sm">Annual Revenue</p>
                        </div>
                      </div>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-gray-800 mb-3">Key Achievements:</h4>
                        <ul className="space-y-2">
                          {story.results.map((result, resultIndex) => (
                            <li key={resultIndex} className="flex items-center text-gray-600">
                              <CheckCircle size={16} className="text-green-600 mr-2 flex-shrink-0" />
                              {result}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {story.course}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Service Client Testimonials</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from clients who used our done-for-you services and got amazing results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceTestimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-2xl   transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                    <p className="text-sm text-green-600 font-medium">{testimonial.course}</p>
                    <div className="flex text-green-600">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">"{testimonial.testimonial}"</p>
                <ul className="space-y-1">
                  {testimonial.results.map((result, resultIndex) => (
                    <li key={resultIndex} className="flex items-center text-gray-600 text-sm">
                      <CheckCircle size={14} className="text-green-600 mr-2 flex-shrink-0" />
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Join Success Stories CTA */}
      <section className="py-20 bg-gradient-to-r bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your Success Story Starts Here
          </h2>
          <p className="text-xl mb-12">
            Join hundreds of entrepreneurs who've transformed their lives with THEEDYMMA BRAND. 
            Your profitable import business journey begins with a single conversation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">2,500+</div>
              <p>Students Trained</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">₦2.5B+</div>
              <p>Revenue Generated</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">95%</div>
              <p>Success Rate</p>
            </div>
          </div>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I'm%20inspired%20by%20your%20success%20stories%20and%20want%20to%20start%20my%20own%20import%20business!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-12 py-6 rounded-lg text-2xl font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg"
          >
            <MessageCircle size={28} />
            Start Your Success Story
          </a>
        </div>
      </section>
    </div>
  );
}
