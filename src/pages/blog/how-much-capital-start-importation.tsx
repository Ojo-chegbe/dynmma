import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, Tag, Share2, ArrowLeft, MessageCircle } from 'lucide-react';

export default function BlogPostCapital() {
  const post = {
    title: 'How Much Capital Do You Need to Start Importation?',
    excerpt: 'The answer varies depending on several factors. Learn what determines the amount needed and how to start with little or no capital using the preorder model.',
    content: `
      <p>Another common concern among aspiring importers is how much they need to start the business of importation.</p>

      <p>To me, I think the question should be "what determines the amount needed for importation".</p>

      <p>This is because the answer to the question of how much needed varies depending on several factors.</p>

      <p>Let's talk about them:</p>

      <h2>1. The type of Product you wish to import</h2>
      
      <p>The cost to start an importation business largely lies on the type of product you intend to import. High-value items may require a larger initial investment compared to lower-cost goods.</p>

      <h2>2. Product Weight</h2>
      
      <p>Heavier products typically incur higher shipping costs. It's essential to consider the weight of your goods when calculating the capital needed to start.</p>

      <h2>3. Shipping Fee</h2>
      
      <p>Shipping fees can significantly impact your budget. Whether you go for air freight or sea freight, the cost of shipping varies based on the volume, weight, and shipping method chosen.</p>

      <h2>4. Exchange Rate</h2>
      
      <p>The exchange rate between your country's currency and the currency of the country you're importing from plays a crucial role. (be it dollar, yuan, Turkish Lira, Indian rupee, Taka etc) Fluctuations in exchange rates can influence your overall expenses.</p>

      <h2>But here's the exciting part:</h2>
      
      <p>You can start your importation journey with little to no capital by leveraging the preorder group order method.</p>

      <p>This method involves collecting orders and payments from customers upfront before placing your order with the supplier. With this approach, you use your customers' funds to finance the purchase and shipment of the products, eliminating the need for upfront capital.</p>

      <h2>So, how much do you need to start an importation business?</h2>
      
      <p>The answer lies in understanding the specifics of your venture, including the type of product, its weight, shipping costs, and exchange rates. And remember, with strategic planning and innovative approaches like preorder group orders, you can start your importation business without breaking the bank.</p>

      <p>Did you find this helpful?</p>

      <div style="background: linear-gradient(135deg, #059669, #047857); padding: 2rem; border-radius: 1rem; color: white; margin: 2rem 0;">
        <h3 style="color: #fbbf24; margin-bottom: 1rem;">💡 For all:</h3>
        <ul style="color: white; margin-bottom: 1rem;">
          <li>Procurement services</li>
          <li>Importation classes (China, Turkey, Bangladesh, India, Vietnam, Dubai, UK, USA, Gadgets Importation, Jewellery Importation, Shein Special class)</li>
          <li>Exportation trainings</li>
          <li>Group buying (preorder)</li>
          <li>Factory Contacts</li>
          <li>Consultations</li>
        </ul>
        <p style="font-size: 0.9rem; opacity: 0.9;">Reach us by:</p>
        <p style="font-size: 0.9rem; opacity: 0.9;">Sending a dm | Clicking link in bio | Chatting us here 👉 <a href="https://wa.link/5u5cby" style="color: #fbbf24;">https://wa.link/5u5cby</a></p>
        <p style="font-size: 0.9rem; opacity: 0.9; margin-top: 1rem;">#theedymmabrand #importwithdymma #miniimportation</p>
      </div>
    `,
    image: 'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Finance',
    author: 'TheeDymma Brand Team',
    date: '2025-01-10',
    readTime: '5 min read',
    tags: ['Finance', 'Capital', 'Business Planning', 'Investment']
  };

  const relatedPosts = [
    {
      id: '3-common-myths-mini-importation',
      title: '3 Common Myths About Mini Importation (and the Truth You Should Know)',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'pricing-strategies-import-business',
      title: 'How to Set the Right Prices for Your Import Business',
      image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <div>
      {/* Back Navigation */}
      <section className="py-8 bg-gray-50 border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="text-green-600 hover:text-green-700 font-semibold flex items-center gap-2 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </Link>
        </div>
      </section>

      {/* Article Header */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              <Tag size={12} />
              {post.category}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
            {post.title}
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            {post.excerpt}
          </p>
          
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8 pb-8 border-b">
            <div className="flex items-center gap-6 text-gray-500">
              <div className="flex items-center gap-2">
                <User size={18} />
                <span className="font-medium">{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{post.readTime}</span>
              </div>
            </div>
            
            <button className="flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold transition-colors">
              <Share2 size={18} />
              Share Article
            </button>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="mb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-96 object-cover rounded-2xl"
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="prose prose-xl max-w-none text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </section>

      {/* Tags */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Tags:</h3>
          <div className="flex flex-wrap gap-3">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-white text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-shadow cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Import Journey?</h2>
          <p className="text-xl mb-8">
            Get expert guidance on capital planning and business strategies to build your successful import business.
          </p>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I%20just%20read%20your%20article%20about%20capital%20requirements%20and%20I%20need%20help%20planning%20my%20import%20business!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-2 hover:-translate-y-1 hover:shadow-lg"
          >
            <MessageCircle size={24} />
            Get Business Planning Help
          </a>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((relatedPost) => (
              <Link
                key={relatedPost.id}
                to={`/blog/${relatedPost.id}`}
                className="group bg-gray-50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <img 
                  src={relatedPost.image} 
                  alt={relatedPost.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-green-600 transition-colors">
                    {relatedPost.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
