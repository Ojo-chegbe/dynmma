import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Clock, Tag } from 'lucide-react';
import { useBlogPosts } from '../hooks/useWordPress';
import { blogCardFromWP } from '../utils/wordpressContent';

export default function BlogPage() {
  const { data: wordpressPosts } = useBlogPosts();
  const staticFeaturedPost = {
    id: '5-lucrative-niches-mini-importation',
    title: '5 Lucrative Niches to Explore as a Beginner in Mini-Importation',
    excerpt: 'Discover the most profitable niches for beginners in mini-importation. These niches offer high demand, easy marketing, and excellent profit margins for new importers.',
    image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Import Tips',
    author: 'TheeDymma Brand Team',
    date: '2025-01-15',
    readTime: '8 min read',
    featured: true
  };

  const staticBlogPosts = [
    {
      id: '3-common-myths-mini-importation',
      title: '3 Common Myths About Mini Importation (and the Truth You Should Know)',
      excerpt: 'Mini importation has helped many Nigerians build profitable businesses, but there are myths that discourage beginners. Here are the truths every aspiring importer should know.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Import Tips',
      author: 'TheeDymma Brand Team',
      date: '2025-01-12',
      readTime: '6 min read'
    },
    {
      id: 'how-much-capital-start-importation',
      title: 'How Much Capital Do You Need to Start Importation?',
      excerpt: 'The answer varies depending on several factors. Learn what determines the amount needed and how to start with little or no capital using the preorder model.',
      image: 'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Finance',
      author: 'TheeDymma Brand Team',
      date: '2025-01-10',
      readTime: '5 min read'
    },
    {
      id: 'pricing-strategies-import-business',
      title: 'How to Set the Right Prices for Your Import Business',
      excerpt: 'New business owners often struggle with pricing. Learn how to calculate your landing cost, add profit margins, and set competitive prices that ensure profitability.',
      image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Business Tips',
      author: 'TheeDymma Brand Team',
      date: '2025-01-08',
      readTime: '7 min read'
    },
    {
      id: 'china-importation-complete-guide',
      title: 'Complete Guide to China Importation in 2025',
      excerpt: 'Everything you need to know about importing from China, including platforms, supplier verification, payments, and shipping methods.',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Import Guides',
      author: 'TheeDymma Brand Team',
      date: '2025-01-05',
      readTime: '15 min read'
    },
    {
      id: 'vietnam-hair-importation-guide',
      title: 'Vietnam Hair Importation: Complete Guide for Beginners',
      excerpt: 'Learn how to import premium quality hair from Vietnam, including supplier contacts, quality assessment, and shipping methods.',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Import Guides',
      author: 'TheeDymma Brand Team',
      date: '2025-01-03',
      readTime: '12 min read'
    },
    {
      id: 'turkey-fashion-importation-tips',
      title: 'Turkey Fashion Importation: Tips for Success',
      excerpt: 'Discover how to source premium fashion items from Turkey, including abayas, luxury clothing, and accessories with high profit margins.',
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Import Guides',
      author: 'TheeDymma Brand Team',
      date: '2025-01-01',
      readTime: '10 min read'
    }
  ];
  const wordpressBlogPosts = wordpressPosts?.length ? wordpressPosts.map(blogCardFromWP) : null;
  const featuredPost = wordpressBlogPosts?.find(post => post.featured) || wordpressBlogPosts?.[0] || staticFeaturedPost;
  const blogPosts = wordpressBlogPosts?.filter(post => post.id !== featuredPost.id) || staticBlogPosts;

  const categories = [
    'All Posts',
    'Import Tips',
    'Import Guides',
    'Finance',
    'Business Tips',
    'Market Trends',
    'Regulations',
    'Logistics'
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            Import Business <span className="text-green-600">Insights</span>
          </h1>
          <p className="text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Stay ahead with the latest trends, tips, and strategies in international trade. 
            Your source for actionable import business knowledge.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r bg-gray-900 rounded-2xl overflow-hidden ">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                  <span className="text-green-200">{featuredPost.category}</span>
                </div>
                <h2 className="text-4xl font-bold mb-6">{featuredPost.title}</h2>
                <p className="text-xl mb-8 text-green-100">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-6 mb-8 text-green-200">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{new Date(featuredPost.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                <Link
                  to={`/blog/${featuredPost.id}`}
                  className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-2 hover:-translate-y-1 hover:shadow-lg"
                >
                  Read Full Article
                  <ArrowRight size={20} />
                </Link>
              </div>
              <div className="relative">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-green-900 opacity-50"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-3 bg-white rounded-full font-semibold text-gray-700 hover:bg-green-600 hover:text-white transition-all duration-300  hover: hover:-translate-y-1 hover:shadow-lg"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Latest Articles</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Practical insights and actionable strategies to grow your import business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl   transition-all duration-300 hover:-translate-y-1 hover:shadow-lg overflow-hidden">
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <Tag size={12} />
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <User size={14} />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {new Date(post.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                    <Link
                      to={`/blog/${post.id}`}
                      className="text-green-600 hover:text-green-700 font-semibold flex items-center gap-1 transition-colors"
                    >
                      Read More
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Stay Updated with Import Insights
          </h2>
          <p className="text-xl text-gray-800 mb-12">
            Get the latest import business tips, market trends, and exclusive strategies 
            delivered to your WhatsApp every week.
          </p>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I'd%20like%20to%20subscribe%20to%20your%20weekly%20import%20insights."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900 text-white px-12 py-6 rounded-lg text-xl font-bold hover:bg-gray-800 transition-all duration-300 inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg"
          >
            Subscribe via WhatsApp
            <ArrowRight size={24} />
          </a>
        </div>
      </section>
    </div>
  );
}
