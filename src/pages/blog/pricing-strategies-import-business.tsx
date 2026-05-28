import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, Tag, Share2, ArrowLeft, MessageCircle } from 'lucide-react';

export default function BlogPostPricing() {
  const post = {
    title: 'How to Set the Right Prices for Your Import Business',
    excerpt: 'New business owners often struggle with pricing. Learn how to calculate your landing cost, add profit margins, and set competitive prices that ensure profitability.',
    content: `
      <p>New Business owners often find it difficult to set the right prices for their products/services/goods.</p>

      <p>Knowing your product/services cost will help you ensure that your price covers your expenses, provide a reasonable profit and strike a balance with your competitors.</p>

      <p>Here are some tips to help you set the right prices for your products/services/goods:</p>

      <h2>1. Understand the value of your product/services/goods</h2>
      
      <p>Before you set the price for your product/services/goods, it is important you understand the value of what you want to offer. What makes your product unique and valuable? What sets your product apart from other products. these are your unique selling points. Understanding your value will help you determine a fair price for your product and communicate that value to your potential clients.</p>

      <h2>2. Calculate your landing cost</h2>
      
      <p>To determine your price, you must understand and calculate your costs.</p>

      <p>Expenses such as: shipping cost, material cost (for producers), labour cost(for producers), transportation/waybill, data, shop rent, taxes and other fees you may incur should be calculated and summed up to determine the price of your product.</p>

      <h2>3. Add your profit margin</h2>
      
      <p>Don't forget to include a profit margin in your pricing. This is a vital part when setting a price for your product, it answers the question; 'how much profit do you want to make?'</p>
    `,
    image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Business Tips',
    author: 'TheeDymma Brand Team',
    date: '2025-01-08',
    readTime: '7 min read',
    tags: ['Pricing', 'Business Strategy', 'Profit Margins', 'Cost Management']
  };

  const relatedPosts = [
    {
      id: 'how-much-capital-start-importation',
      title: 'How Much Capital Do You Need to Start Importation?',
      image: 'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'china-importation-complete-guide',
      title: 'Complete Guide to China Importation in 2025',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=400'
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
          <h2 className="text-3xl font-bold mb-4">Need Help with Your Pricing Strategy?</h2>
          <p className="text-xl mb-8">
            Get expert guidance on pricing strategies and business optimization to maximize your profits.
          </p>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I%20just%20read%20your%20article%20about%20pricing%20strategies%20and%20I%20need%20help%20with%20my%20business%20pricing!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-2 hover:-translate-y-1 hover:shadow-lg"
          >
            <MessageCircle size={24} />
            Get Pricing Help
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
