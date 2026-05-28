import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, Tag, Share2, ArrowLeft, MessageCircle } from 'lucide-react';

export default function BlogPost3Myths() {
  const post = {
    title: '3 Common Myths About Mini Importation (and the Truth You Should Know)',
    excerpt: 'Mini importation has helped many Nigerians build profitable businesses, but there are myths that discourage beginners. Here are the truths every aspiring importer should know.',
    content: `
      <p>Mini importation has helped many Nigerians build profitable businesses from the comfort of their homes. But unfortunately, there are a lot of myths and misconceptions about the business that discourage beginners from getting started.</p>

      <p>In this post, we'll expose some of the most common false beliefs and share the truth that every aspiring importer should know.</p>

      <h2>Myth 1: You Need a Large Amount of Capital to Start</h2>
      
      <p>Many people believe you need millions to start an importation business. This is false.</p>

      <p><strong>👉 The truth is, you can start mini importation with as little as ₦30,000 or less.</strong></p>

      <p>Your capital only determines:</p>
      <ul>
        <li>The type of products you import</li>
        <li>The quantity you bring in</li>
      </ul>

      <p>It's not a barrier to entry. With the preorder model, you can even start by collecting money from buyers before purchasing — reducing your risk and increasing your confidence.</p>

      <h2>Myth 2: Exchange Rate and Shipping Fees Are Too High to Make Profit</h2>
      
      <p>Yes, exchange rates and shipping fees affect costs — but that doesn't mean mini importation is no longer profitable.</p>

      <p><strong>👉 The truth is, smart sourcing and verified shipping methods can help you cut costs and still make profit even at today's rates.</strong></p>

      <p>At TheeDymma Brand, we've trained students to identify the right suppliers, products, and shipping options that balance affordability with profitability.</p>

      <p>If you learn the right system, you can still win big in this business.</p>

      <h2>Myth 3: China Only Has Cheap Quality Goods</h2>
      
      <p>This is one of the most common and damaging myths.</p>

      <p><strong>👉 The truth is, China produces every quality level — from cheap knock-offs to luxury goods sold in Europe and America.</strong></p>

      <p>The quality you get depends on:</p>
      <ul>
        <li>The supplier you choose</li>
        <li>The price you're willing to pay</li>
      </ul>

      <p>This is why it's important to learn how to source by yourself. When you have the knowledge, you control the quality you sell, and you avoid falling into the trap of middlemen.</p>

      <h2>Final Word</h2>

      <p>Mini importation is still a lucrative business model. Don't let myths stop you from building a business that could change your life.</p>

      <ul>
        <li>✔ Do your research</li>
        <li>✔ Get proper training</li>
        <li>✔ Start small, grow consistently</li>
      </ul>

      <p><strong>👉 At TheeDymma Brand, we provide practical masterclasses and coaching to guide you step by step — so you don't fall for myths, scams, or costly mistakes.</strong></p>

      <p>This is the best time to invest in yourself, join a training, and become a boss from the comfort of your home.</p>
    `,
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Import Tips',
    author: 'TheeDymma Brand Team',
    date: '2025-01-12',
    readTime: '6 min read',
    tags: ['Import Tips', 'Beginner Guide', 'Myths', 'Business Strategy']
  };

  const relatedPosts = [
    {
      id: 'how-much-capital-start-importation',
      title: 'How Much Capital Do You Need to Start Importation?',
      image: 'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '5-lucrative-niches-mini-importation',
      title: '5 Lucrative Niches to Explore as a Beginner in Mini-Importation',
      image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=400'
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
            Don't let myths hold you back. Get expert guidance and proven strategies to build your successful import business.
          </p>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I%20just%20read%20your%20article%20about%20importation%20myths%20and%20I'm%20ready%20to%20start%20my%20import%20journey!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-2 hover:-translate-y-1 hover:shadow-lg"
          >
            <MessageCircle size={24} />
            Start Your Import Journey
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
