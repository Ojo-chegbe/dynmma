import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Clock, Tag, Share2, ArrowLeft, MessageCircle } from 'lucide-react';
import { useBlogPostBySlug } from '../hooks/useWordPress';
import { field, wpContent, wpExcerpt, wpImage, wpTitle } from '../utils/wordpressContent';

export default function BlogPostPage() {
  const { postId } = useParams();
  const { data: wordpressPost, loading: wordpressLoading } = useBlogPostBySlug(postId || '');

  // Sample blog post data - in a real app, this would come from an API
  const blogPosts = {
    '5-lucrative-niches-mini-importation': {
      title: '5 Lucrative Niches to Explore as a Beginner in Mini-Importation',
      excerpt: 'Discover the most profitable niches for beginners in mini-importation. These niches offer high demand, easy marketing, and excellent profit margins for new importers.',
      content: `
        <p>Starting a mini-importation business can be overwhelming, especially when you're not sure which products to focus on. The key to success lies in choosing the right niche - one that offers high demand, good profit margins, and manageable competition.</p>

        <p>After years of helping entrepreneurs build successful import businesses, we've identified the 5 most lucrative niches that consistently deliver results for beginners. These niches are not only profitable but also relatively easy to market and scale.</p>

        <h2>1. Fashion & Accessories</h2>
        
        <p>Fashion and accessories remain one of the most profitable niches for mini-importers. This category includes clothing, shoes, bags, and accessories from Turkey, China, and Vietnam. The high demand, easy marketing, and always-trending nature make it perfect for beginners.</p>

        <h3>Why This Niche Works:</h3>
        <ul>
          <li><strong>High Demand:</strong> Everyone needs clothing and accessories</li>
          <li><strong>Easy Marketing:</strong> Visual products that sell well on social media</li>
          <li><strong>Repeat Customers:</strong> Fashion is seasonal, creating ongoing demand</li>
          <li><strong>Multiple Price Points:</strong> From budget-friendly to luxury items</li>
        </ul>

        <h3>Product Categories to Focus On:</h3>
        <ul>
          <li>Women's and men's clothing</li>
          <li>Shoes and bags</li>
          <li>Jewelry and accessories</li>
          <li>Kids' wear</li>
        </ul>

        <h3>Best Sourcing Countries:</h3>
        <ul>
          <li><strong>Turkey:</strong> Premium fashion, abayas, luxury-inspired clothing</li>
          <li><strong>China:</strong> Affordable fashion, trendy items, bulk orders</li>
          <li><strong>Vietnam:</strong> High-quality textiles, boutique styles</li>
        </ul>

        <h2>2. Hair & Beauty Products</h2>
        
        <p>Human hair extensions, wigs, cosmetics, and skincare products represent a premium niche with excellent profit margins. The hair industry in Nigeria is particularly lucrative, with customers willing to pay premium prices for quality products.</p>

        <h3>Why This Niche Works:</h3>
        <ul>
          <li><strong>Premium Pricing:</strong> High profit margins on quality products</li>
          <li><strong>Loyal Customer Base:</strong> Once customers find quality hair, they stick with it</li>
          <li><strong>Growing Market:</strong> Beauty industry is expanding rapidly in Nigeria</li>
          <li><strong>Social Media Friendly:</strong> Visual products that create great content</li>
        </ul>

        <h3>Product Categories to Focus On:</h3>
        <ul>
          <li>Human hair extensions (Brazilian, Peruvian, Malaysian)</li>
          <li>Wigs and closures</li>
          <li>Cosmetics and makeup</li>
          <li>Skincare products</li>
        </ul>

        <h3>Best Sourcing Countries:</h3>
        <ul>
          <li><strong>Vietnam:</strong> Premium human hair, natural textures</li>
          <li><strong>China:</strong> Synthetic hair, affordable options</li>
          <li><strong>India:</strong> Traditional hair products, cultural items</li>
        </ul>

        <h2>3. Electronics & Gadgets</h2>
        
        <p>Smartphones, laptops, accessories, and smart home devices represent high-value items with strong demand in Nigeria. While the initial investment might be higher, the profit margins can be substantial.</p>

        <h3>Why This Niche Works:</h3>
        <ul>
          <li><strong>High Value Items:</strong> Significant profit per sale</li>
          <li><strong>Strong Demand:</strong> Tech-savvy Nigerian market</li>
          <li><strong>Brand Recognition:</strong> Well-known brands sell easily</li>
          <li><strong>Diverse Range:</strong> From budget to premium options</li>
        </ul>

        <h3>Product Categories to Focus On:</h3>
        <ul>
          <li>Phones and tablets (new and refurbished)</li>
          <li>Laptops and accessories</li>
          <li>Smart home devices</li>
          <li>Electronic accessories (chargers, cases, etc.)</li>
        </ul>

        <h3>Best Sourcing Countries:</h3>
        <ul>
          <li><strong>USA/UK:</strong> Refurbished electronics, clearance deals</li>
          <li><strong>China:</strong> New electronics, accessories, smart devices</li>
          <li><strong>UAE:</strong> Middle East electronics market</li>
        </ul>

        <h2>4. Home & Lifestyle</h2>
        
        <p>Kitchenware, home décor, furniture, and lifestyle products represent a growing market with repeat customers. This niche benefits from the increasing focus on home improvement and lifestyle enhancement in Nigeria.</p>

        <h3>Why This Niche Works:</h3>
        <ul>
          <li><strong>Growing Market:</strong> Increasing focus on home improvement</li>
          <li><strong>Repeat Customers:</strong> Home needs are ongoing</li>
          <li><strong>Diverse Products:</strong> Wide range of items to choose from</li>
          <li><strong>Seasonal Opportunities:</strong> Different products for different seasons</li>
        </ul>

        <h3>Product Categories to Focus On:</h3>
        <ul>
          <li>Kitchen appliances and utensils</li>
          <li>Home décor items</li>
          <li>Furniture and storage solutions</li>
          <li>Lifestyle accessories</li>
        </ul>

        <h3>Best Sourcing Countries:</h3>
        <ul>
          <li><strong>China:</strong> Wide variety, competitive pricing</li>
          <li><strong>Turkey:</strong> Quality home textiles, décor</li>
          <li><strong>India:</strong> Traditional home items, cultural products</li>
        </ul>

        <h2>5. Health & Fitness</h2>
        
        <p>Fitness equipment, supplements, and health products represent a trending niche with high engagement and social media appeal. The growing health consciousness in Nigeria creates excellent opportunities for this niche.</p>

        <h3>Why This Niche Works:</h3>
        <ul>
          <li><strong>Trending Market:</strong> Growing health consciousness</li>
          <li><strong>Social Media Friendly:</strong> Great for content creation</li>
          <li><strong>High Engagement:</strong> Health-focused customers are loyal</li>
          <li><strong>Diverse Products:</strong> From equipment to supplements</li>
        </ul>

        <h3>Product Categories to Focus On:</h3>
        <ul>
          <li>Fitness equipment (home gym items)</li>
          <li>Health supplements and vitamins</li>
          <li>Workout accessories and clothing</li>
          <li>Wellness products</li>
        </ul>

        <h3>Best Sourcing Countries:</h3>
        <ul>
          <li><strong>China:</strong> Fitness equipment, accessories</li>
          <li><strong>USA:</strong> Quality supplements, branded items</li>
          <li><strong>Germany:</strong> Premium fitness equipment</li>
        </ul>

        <h2>Important Considerations Before Choosing a Niche</h2>

        <div style="background: linear-gradient(135deg, #059669, #047857); padding: 2rem; border-radius: 1rem; color: white; margin: 2rem 0;">
          <h3 style="color: #fbbf24; margin-bottom: 1rem;">💡 Important Note</h3>
          <p style="margin-bottom: 1rem;">Before diving into any niche, conduct thorough market research to know what's trending. Focus on quality products — poor quality kills customer trust.</p>
          <p style="font-size: 0.9rem; opacity: 0.9;">Better still, use <strong>TheeDymma Brand's Procurement & Quality Control Services</strong> — and you won't have to worry about fake suppliers or low-quality goods.</p>
        </div>

        <h3>Market Research Tips:</h3>
        <ul>
          <li><strong>Check Social Media:</strong> See what's trending on Instagram, TikTok, and Facebook</li>
          <li><strong>Analyze Competitors:</strong> Study successful importers in your chosen niche</li>
          <li><strong>Test with Small Orders:</strong> Start with small quantities to test the market</li>
          <li><strong>Listen to Customers:</strong> Pay attention to what customers are asking for</li>
        </ul>

        <h3>Quality Control is Key:</h3>
        <ul>
          <li><strong>Verify Suppliers:</strong> Always check supplier credentials and reviews</li>
          <li><strong>Request Samples:</strong> Test products before placing large orders</li>
          <li><strong>Use Quality Control Services:</strong> Consider professional QC services</li>
          <li><strong>Build Relationships:</strong> Work with reliable suppliers long-term</li>
        </ul>

        <h2>Getting Started with Your Chosen Niche</h2>

        <p>Once you've chosen your niche, here's how to get started:</p>

        <ol>
          <li><strong>Research Suppliers:</strong> Find reliable suppliers in your chosen countries</li>
          <li><strong>Start Small:</strong> Place small test orders to verify quality</li>
          <li><strong>Build Your Brand:</strong> Create a strong brand identity for your business</li>
          <li><strong>Market Effectively:</strong> Use social media and other channels to reach customers</li>
          <li><strong>Scale Gradually:</strong> Increase order sizes as your business grows</li>
        </ol>

        <h2>Conclusion</h2>

        <p>Choosing the right niche is crucial for your mini-importation success. The 5 niches we've discussed - Fashion & Accessories, Hair & Beauty Products, Electronics & Gadgets, Home & Lifestyle, and Health & Fitness - all offer excellent opportunities for beginners.</p>

        <p>Remember, success in mini-importation isn't just about choosing the right niche; it's also about quality control, customer service, and effective marketing. Start with thorough research, test the market with small orders, and always prioritize quality over quantity.</p>

        <p>Ready to start your import journey? Consider joining our comprehensive training programs where we provide detailed guidance on sourcing, quality control, and building successful import businesses in any of these profitable niches.</p>
      `,
      image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1200',
      category: 'Import Tips',
      author: 'TheeDymma Brand Team',
      date: '2025-01-15',
      readTime: '8 min read',
      featured: true
    },
    'complete-guide-china-importation-2025': {
      title: 'Complete Guide to China Importation in 2025',
      excerpt: 'Everything you need to know about importing from China in 2025, including new regulations, best practices, and emerging opportunities.',
      content: `
        <p>China remains the world's largest manufacturing hub, and for Nigerian entrepreneurs, it represents one of the most significant opportunities for building profitable import businesses. This comprehensive guide covers everything you need to know about importing from China in 2025.</p>

        <h2>Why China Remains the Top Choice for Nigerian Importers</h2>
        
        <p>Despite global economic shifts and emerging markets, China continues to dominate international trade for several compelling reasons:</p>
        
        <ul>
          <li><strong>Manufacturing Scale:</strong> No other country matches China's production capacity across diverse industries</li>
          <li><strong>Cost Efficiency:</strong> Competitive pricing due to economies of scale and efficient supply chains</li>
          <li><strong>Quality Improvements:</strong> Significant quality enhancements over the past decade</li>
          <li><strong>Innovation Hub:</strong> Leading in technology and product development</li>
        </ul>

        <h2>New Regulations and Changes in 2025</h2>
        
        <p>Several important regulatory changes affect China-Nigeria trade in 2025:</p>
        
        <h3>1. Enhanced Documentation Requirements</h3>
        <p>Nigeria Customs Service has introduced stricter documentation requirements for imports from China. All shipments now require:</p>
        <ul>
          <li>Enhanced product declarations with detailed specifications</li>
          <li>Supplier verification certificates</li>
          <li>Quality compliance documents</li>
          <li>Environmental impact assessments for certain products</li>
        </ul>

        <h3>2. Digital Payment Regulations</h3>
        <p>The Central Bank of Nigeria has updated foreign exchange regulations affecting payments to Chinese suppliers:</p>
        <ul>
          <li>Form M requirements for all transactions above $5,000</li>
          <li>Enhanced verification for supplier bank details</li>
          <li>Mandatory trade agreement documentation</li>
        </ul>

        <h2>Best Practices for Successful China Importation</h2>

        <h3>1. Supplier Due Diligence</h3>
        <p>Thorough supplier verification is more critical than ever. Follow these steps:</p>
        <ul>
          <li>Verify business licenses and certifications</li>
          <li>Conduct video factory tours</li>
          <li>Request and verify customer references</li>
          <li>Use third-party verification services</li>
        </ul>

        <h3>2. Quality Control Measures</h3>
        <p>Implement a comprehensive quality control system:</p>
        <ul>
          <li>Pre-production samples and approval</li>
          <li>During-production inspections</li>
          <li>Final random inspections before shipment</li>
          <li>Use of independent inspection companies</li>
        </ul>

        <h3>3. Smart Logistics Management</h3>
        <p>Optimize your shipping and logistics:</p>
        <ul>
          <li>Compare sea freight vs air freight costs</li>
          <li>Understand Incoterms and their implications</li>
          <li>Work with reliable freight forwarders</li>
          <li>Plan for seasonal shipping variations</li>
        </ul>

        <h2>Emerging Opportunities in 2025</h2>

        <h3>Green Technology Products</h3>
        <p>China leads in renewable energy and green technology manufacturing. Nigerian importers can capitalize on:</p>
        <ul>
          <li>Solar panels and accessories</li>
          <li>Energy-efficient appliances</li>
          <li>Electric vehicle components</li>
          <li>Smart home technology</li>
        </ul>

        <h3>Health and Wellness Products</h3>
        <p>Post-pandemic health consciousness has created opportunities in:</p>
        <ul>
          <li>Health monitoring devices</li>
          <li>Air purification systems</li>
          <li>Fitness equipment</li>
          <li>Natural health supplements</li>
        </ul>

        <h2>Financial Planning and Risk Management</h2>

        <p>Successful China importation requires careful financial planning:</p>

        <h3>Capital Requirements</h3>
        <ul>
          <li>Product cost (typically 30-40% of total investment)</li>
          <li>Shipping and logistics (15-25%)</li>
          <li>Customs duties and taxes (20-30%)</li>
          <li>Working capital and contingency (15-20%)</li>
        </ul>

        <h3>Risk Mitigation Strategies</h3>
        <ul>
          <li>Diversify suppliers to avoid single-source dependency</li>
          <li>Use trade insurance for high-value shipments</li>
          <li>Maintain 3-6 months of inventory buffer</li>
          <li>Build relationships with multiple logistics providers</li>
        </ul>

        <h2>Building Long-term Success</h2>

        <p>China importation is not just about individual transactions; it's about building sustainable businesses:</p>

        <ul>
          <li><strong>Relationship Building:</strong> Invest time in developing strong supplier relationships</li>
          <li><strong>Market Intelligence:</strong> Stay informed about market trends and consumer demands</li>
          <li><strong>Continuous Learning:</strong> Attend trade shows and industry events</li>
          <li><strong>Technology Adoption:</strong> Use technology to streamline operations</li>
        </ul>

        <h2>Conclusion</h2>

        <p>China importation in 2025 offers tremendous opportunities for Nigerian entrepreneurs who approach it strategically. Success requires thorough preparation, strong relationships, and continuous adaptation to changing market conditions.</p>

        <p>Ready to start your China importation journey? THEEDYMMA BRAND offers comprehensive courses and services to help you succeed. Contact us to learn more about our proven strategies and support systems.</p>
      `,
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1200',
      category: 'Import Guides',
      author: 'THEEDYMMA Team',
      date: '2025-01-15',
      readTime: '15 min read',
      tags: ['China', 'Import Guide', 'Regulations', 'Business Strategy']
    }
    // Add more blog posts here...
  };

  const post = wordpressPost ? {
    title: wpTitle(wordpressPost),
    excerpt: wpExcerpt(wordpressPost),
    content: wpContent(wordpressPost),
    image: wpImage(wordpressPost),
    category: field(wordpressPost, 'category', 'Import Tips'),
    author: field(wordpressPost, 'author_name', 'TheeDymma Brand Team'),
    date: wordpressPost.date,
    readTime: field(wordpressPost, 'read_time', '5 min read'),
    featured: Boolean(field(wordpressPost, 'featured', false)),
    tags: field<string[]>(wordpressPost, 'tags', []),
  } : blogPosts[postId as keyof typeof blogPosts];

  if (wordpressLoading && !post) {
    return <div className="min-h-screen flex items-center justify-center text-gray-700">Loading post...</div>;
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-6">The blog post you're looking for doesn't exist.</p>
          <Link
            to="/blog"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = [
    {
      id: 'top-10-profitable-products-import-2025',
      title: 'Top 10 Most Profitable Products to Import in 2025',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 'avoid-common-shipping-mistakes',
      title: '7 Common Shipping Mistakes That Cost Money',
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
            className="w-full h-96 object-cover rounded-2xl "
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
            {(post.tags || []).map((tag) => (
              <span
                key={tag}
                className="bg-white text-gray-700 px-4 py-2 rounded-full text-sm font-medium   transition-shadow cursor-pointer"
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
            Get expert guidance and proven strategies to build your successful import business.
          </p>
          <a
            href="https://wa.me/2348037318480?text=Hello%20TheeDymma%20Brand!%20I%20just%20read%20your%20article%20about%20China%20importation%20and%20I'm%20interested%20in%20learning%20more!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-2 hover:-translate-y-1 hover:shadow-lg"
          >
            <MessageCircle size={24} />
            Get Expert Guidance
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
                className="group bg-gray-50 rounded-2xl overflow-hidden hover: transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
