import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MessageCircle, CheckCircle, Clock, Users, Star, BarChart, PlayCircle, Download, Award } from 'lucide-react';
import instructorImage from '../assets/images/instructors/Her.jpg';
import { useCourseBySlug } from '../hooks/useWordPress';
import { field, wpContent, wpImage, wpTitle } from '../utils/wordpressContent';

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const [activeModule, setActiveModule] = useState(0);
  const { data: wordpressCourse, loading: wordpressLoading } = useCourseBySlug(courseId || '');

  const courses = {
    'china-importation': {
      title: 'China Importation Masterclass',
      subtitle: 'Master the World\'s Biggest Manufacturing Hub',
      price: '₦20,000',
      originalPrice: '₦50,000',
      description: 'China is the world\'s biggest manufacturing hub and the heartbeat of global trade. From clothing and shoes to gadgets, homeware, and accessories — China offers variety, affordability, and huge profit opportunities. But without the right knowledge, many beginners lose money through scams, inflated costs, and shipping delays.',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1200',
      duration: '3 weeks',
      level: 'Beginner to Advanced',
      students: '500+',
      rating: 4.9,
      reviews: 247,
      instructor: {
        name: 'TheeDymma Brand Expert Team',
        bio: 'Combined 15+ years of experience in China-Nigeria trade with over ₦500M in successful imports.',
        image: instructorImage
      },
      modules: [
        {
          title: 'Introduction to Mini-Importation',
          duration: '1 hour',
          lessons: [
            'Understanding mini-importation',
            'Different methods of importing goods to Nigeria',
            'General overview of Chinese platforms (1688, Pinduoduo, Taobao, Alibaba)'
          ]
        },
        {
          title: '1688 Platform Mastery',
          duration: '2 hours',
          lessons: [
            'How to register on 1688',
            'Translation methods on 1688',
            'Different methods to search for products on 1688',
            'General navigation of the site',
            'How to differentiate between resellers, trading companies, dropshippers, and real factories',
            'How to know the best quality for your goods'
          ]
        },
        {
          title: 'Payments & Alipay',
          duration: '2 hours',
          lessons: [
            'Alipay setup and verification',
            'How to link Alipay to 1688',
            'How to send and receive money with Alipay',
            'How to buy products with Alipay',
            'How to buy without Alipay (alternative methods)',
            'How to apply for refunds and interventions'
          ]
        },
        {
          title: 'Shipping & Delivery',
          duration: '1.5 hours',
          lessons: [
            'Introduction to shipping and shipping methods',
            'Landing cost calculation for all shipping methods',
            'Which shipping method is best for your business',
            'How to add shipping information to your profile',
            'How to copy tracking numbers and track your goods'
          ]
        },
        {
          title: 'Supplier Management',
          duration: '1.5 hours',
          lessons: [
            'How to save supplier names',
            'How to copy out supplier numbers',
            'How to source for hot-selling products',
            'How to negotiate and ask for discounts',
            'How to download product videos and pictures',
            'OEM & ODM explained (customized products)'
          ]
        },
        {
          title: 'Pinduoduo Mastery',
          duration: '1.5 hours',
          lessons: [
            'Downloading and registering on Pinduoduo',
            'Navigating the app effectively',
            'Payment methods on Pinduoduo',
            'Paying without an agent or Alipay',
            'How to add to cart, select product color/size',
            'How to download product videos',
            'Every other function as learnt on 1688 (applied to Pinduoduo)'
          ]
        },
        {
          title: 'Alibaba Essentials',
          duration: '1 hour',
          lessons: [
            'Applying everything learnt under 1688 & Pinduoduo on Alibaba'
          ]
        },
        {
          title: 'Advanced Skills & Business Growth',
          duration: '1 hour',
          lessons: [
            'How to become a procurement agent',
            'How to buy minimum of 1 MOQ',
            'Tips on running a preorder group'
          ]
        }
      ],
      benefits: [
        '150+ offline supplier contacts',
        'Contacts of verified shipping companies we use',
        'Contacts of verified RMB exchangers',
        'Access to our importer support group for updates & new contacts',
        '24/7 support until you become confident and independent',
        'China Supplier Verification Checklist',
        'Importation Cost Calculator Template',
        'Scripts for contacting agents & suppliers'
      ],
      testimonials: [
        {
          name: 'Ada',
          text: 'Before joining TheeDymma Brand\'s class, I thought importation was too complicated. After the training, I successfully ordered my first goods from 1688 and they arrived safely. The step-by-step lessons made everything so clear!',
          rating: 5,
          image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
        },
        {
          name: 'Chinedu',
          text: 'I run a small boutique and always wanted to bring in Turkish fashion. With Dymma\'s guidance, I found real factories, got better prices, and my customers now prefer my new stock. This class is worth every naira.',
          rating: 5,
          image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150'
        }
      ],
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20enroll%20in%20the%20China%20Importation%20Masterclass.'
    },
    'vietnam-importation': {
      title: 'Vietnam Importation Masterclass',
      subtitle: 'Premium Hair & Fashion from Vietnam',
      price: '₦20,000',
      originalPrice: '₦50,000',
      description: 'Vietnam is one of the leading hubs for premium-quality hair, clothing, and accessories. Their hair industry is famous for natural human hair extensions, closures, and frontals, while their clothing factories produce high-quality textiles and boutique-ready styles.',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1200',
      duration: '2 weeks',
      level: 'Beginner',
      students: '300+',
      rating: 4.8,
      reviews: 150,
      instructor: {
        name: 'TheeDymma Brand Hair Expert',
        bio: 'Specialist in Vietnam hair importation with 8 years experience and ₦200M in successful hair business transactions.',
        image: instructorImage
      },
      modules: [
        {
          title: 'Understanding Vietnamese Hair',
          duration: '1 hour',
          lessons: [
            'Sources of Vietnamese hair',
            'Qualities of Vietnamese hair (grades, textures, durability)',
            'Types of closures and frontals'
          ]
        },
        {
          title: 'Identifying & Testing Hair',
          duration: '1 hour',
          lessons: [
            'How to identify donor hair',
            'Methods to test for real human hair',
            'Spotting synthetic vs human blends'
          ]
        },
        {
          title: 'Ordering & Supplier Management',
          duration: '1 hour',
          lessons: [
            'How to order directly from factories',
            'Communication & negotiation tips',
            'Recommended shipping companies for hair imports',
            'Reliable RMB/money exchangers for hair transactions'
          ]
        },
        {
          title: 'Supplier Access',
          duration: '0.5 hours',
          lessons: [
            '15 verified Vietnamese hair factory contacts',
            'Hair wigging and ventilation basics'
          ]
        },
        {
          title: 'Clothing & Fashion Overview',
          duration: '1 hour',
          lessons: [
            'General introduction to Vietnamese clothing factories',
            'Popular categories: kids\' wear, footwear, women\'s fashion, boutique styles'
          ]
        },
        {
          title: 'Supplier & Factory Sourcing',
          duration: '1 hour',
          lessons: [
            'How to find and verify clothing factories',
            'Differentiating between agents, wholesalers, and direct factories',
            'MOQ (Minimum Order Quantity) explained'
          ]
        },
        {
          title: 'Ordering & Negotiation',
          duration: '1 hour',
          lessons: [
            'How to negotiate lower MOQs and better prices',
            'How to communicate effectively with suppliers',
            'Safe payments using Pay-for-Me Services & agents'
          ]
        },
        {
          title: 'Shipping & Logistics',
          duration: '1 hour',
          lessons: [
            'Shipping options: air cargo, express cargo, and timelines',
            'Costing & pricing for clothing imports',
            'How to calculate landed cost (goods + shipping + customs)'
          ]
        },
        {
          title: 'Hot Products & Market Readiness',
          duration: '0.5 hours',
          lessons: [
            'Identifying hot-selling clothing & accessories',
            'How to test new products in the market using preorder model',
            'Verified supplier list of fashion & accessory manufacturers'
          ]
        }
      ],
      benefits: [
        '15 verified Vietnamese hair factory contacts',
        'Verified supplier list of fashion & accessory manufacturers',
        'Hair wigging and ventilation basics',
        'Step-by-step training on sourcing, payments, and shipping',
        'Extra skills like hair wigging to boost income',
        'Confidence to start importing premium Vietnamese goods',
        'Access to importer support & community group'
      ],
      testimonials: [
        {
          name: 'Ifeoma',
          text: 'The Vietnam Masterclass changed my business. I used to buy from local resellers, but now I buy hair directly from factories in Vietnam with the contacts I got from the class. My profit has doubled!',
          rating: 5,
          image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150'
        }
      ],
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20enroll%20in%20the%20Vietnam%20Importation%20Masterclass.'
    },
    'turkey-importation': {
      title: 'Turkey Importation Masterclass',
      subtitle: 'Premium Fashion & Textiles from Turkey',
      price: '₦20,000',
      originalPrice: '₦50,000',
      description: 'Turkey has become one of the most sought-after destinations for premium fashion sourcing. From abayas and luxury-inspired clothing to shoes, kids\' wear, and high-quality fabrics, Turkish products are loved for their durability, unique designs, and better finishing.',
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=1200',
      duration: '2 weeks',
      level: 'Intermediate',
      students: '200+',
      rating: 4.9,
      reviews: 87,
      instructor: {
        name: 'TheeDymma Brand Turkey Expert',
        bio: 'Turkey trade specialist with 10+ years experience in textile and fashion importation from Turkish manufacturers.',
        image: instructorImage
      },
      modules: [
        {
          title: 'Introduction to Turkey Importation',
          duration: '1 hour',
          lessons: [
            'Why import from Turkey?',
            'Categories of goods available (abayas, luxury-inspired fashion, shoes, kids\' wear, fabrics, etc.)',
            'Difference between Turkey imports vs China/Vietnam imports'
          ]
        },
        {
          title: 'Supplier & Factory Sourcing',
          duration: '1 hour',
          lessons: [
            'How to find verified Turkish suppliers',
            'Identifying wholesale markets, agents, and direct factories',
            'How to avoid scams & overpriced suppliers',
            'Understanding MOQ (Minimum Order Quantity)'
          ]
        },
        {
          title: 'Ordering & Negotiation',
          duration: '1 hour',
          lessons: [
            'How to communicate effectively with Turkish suppliers',
            'Negotiation strategies for better pricing',
            'How to buy small quantities profitably'
          ]
        },
        {
          title: 'Safe Payments',
          duration: '1 hour',
          lessons: [
            'Recommended payment options for Turkey imports',
            'How to use Pay-for-Me Services safely',
            'Trusted money exchangers for Turkey transactions'
          ]
        },
        {
          title: 'Shipping & Delivery',
          duration: '1 hour',
          lessons: [
            'Shipping options: air cargo, express cargo, and timelines',
            'How to calculate landed costs (goods + shipping + customs)',
            'Customs considerations when importing from Turkey'
          ]
        },
        {
          title: 'Market Readiness',
          duration: '1 hour',
          lessons: [
            'How to identify hot-selling Turkish products',
            'Using preorder model to test new products',
            'Pricing strategies for premium and luxury-inspired goods'
          ]
        }
      ],
      benefits: [
        'Verified list of Turkish suppliers (fashion, shoes, abayas)',
        'Clear understanding of payments & shipping',
        'Ability to negotiate MOQs and prices confidently',
        'Access to high-quality fashion that sells fast in Nigeria',
        'Confidence to import directly without middlemen',
        'Access to importer support & community group'
      ],
      testimonials: [
        {
          name: 'Chinedu',
          text: 'I run a small boutique and always wanted to bring in Turkish fashion. With Dymma\'s guidance, I found real factories, got better prices, and my customers now prefer my new stock. This class is worth every naira.',
          rating: 5,
          image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150'
        }
      ],
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20enroll%20in%20the%20Turkey%20Importation%20Masterclass.'
    },
    'india-importation': {
      title: 'India Importation Masterclass',
      subtitle: 'Unique Products from India',
      price: '₦10,000',
      originalPrice: '₦25,000',
      description: 'India is one of the richest sourcing hubs for unique products — from gold-plated and silver jewellery to textiles, fabrics, and handcrafted items. Their goods carry a distinct cultural flair and are in high demand among Nigerian buyers looking for something different.',
      image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1200',
      duration: '2 weeks',
      level: 'Beginner',
      students: '150+',
      rating: 4.7,
      reviews: 75,
      instructor: {
        name: 'TheeDymma Brand India Expert',
        bio: 'India trade specialist with expertise in jewellery, textiles, and handicrafts importation.',
        image: instructorImage
      },
      modules: [
        {
          title: 'Introduction to India Importation',
          duration: '0.5 hours',
          lessons: [
            'Why import from India?',
            'Overview of popular Indian products (jewellery, textiles, handicrafts, cultural fashion)',
            'Difference between India imports vs China/Turkey imports'
          ]
        },
        {
          title: 'Supplier & Factory Sourcing',
          duration: '1 hour',
          lessons: [
            'How to find verified Indian suppliers',
            'Identifying wholesale markets, agents, and direct factories',
            'How to avoid scams and overpriced middlemen',
            'Understanding MOQ (Minimum Order Quantity) in India'
          ]
        },
        {
          title: 'Jewellery Importation',
          duration: '1 hour',
          lessons: [
            'Types of Indian jewellery (gold-plated, silver, costume/fashion jewellery)',
            'Quality grades and how to identify authentic plating',
            'Packaging and presentation for jewellery resale'
          ]
        },
        {
          title: 'Textile & Fabric Importation',
          duration: '1 hour',
          lessons: [
            'Popular Indian textiles (silk, cotton, embroidered fabrics, sari materials)',
            'Sourcing from fabric factories and wholesale markets',
            'Identifying hot-selling fabrics for Nigerian buyers'
          ]
        },
        {
          title: 'Ordering & Negotiation',
          duration: '1 hour',
          lessons: [
            'How to communicate effectively with Indian suppliers',
            'Negotiation tips for better pricing and smaller MOQs',
            'Building long-term supplier relationships'
          ]
        },
        {
          title: 'Safe Payments',
          duration: '0.5 hours',
          lessons: [
            'Recommended payment options for India imports',
            'Using Pay-for-Me Services and trusted agents',
            'Reliable money exchangers for Indian rupees (INR)'
          ]
        },
        {
          title: 'Shipping & Delivery',
          duration: '1 hour',
          lessons: [
            'Shipping methods (air cargo, express cargo, and timelines)',
            'Customs considerations for jewellery and fabrics',
            'How to calculate landed costs (goods + shipping + customs)'
          ]
        },
        {
          title: 'Market Readiness',
          duration: '0.5 hours',
          lessons: [
            'Identifying unique products that sell fast in Nigeria',
            'Pricing strategies for jewellery and textiles',
            'Testing products using the preorder model'
          ]
        }
      ],
      benefits: [
        'Verified list of Indian jewellery & textile suppliers',
        'Knowledge of safe payments and trusted money exchangers',
        'Step-by-step training on shipping methods into Nigeria',
        'How to identify unique products that sell fast in Nigeria',
        'Confidence to import directly at affordable costs',
        'Access to importer support group for continuous updates',
        'Cost calculator template for India imports'
      ],
      testimonials: [
        {
          name: 'Ayo',
          text: 'I didn\'t even know Bangladesh was a sourcing hub until I joined the class. The fabric suppliers I got from Dymma\'s training have been amazing. My customers love the quality.',
          rating: 5,
          image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
        }
      ],
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20enroll%20in%20the%20India%20Importation%20Masterclass.'
    },
    'bangladesh-importation': {
      title: 'Bangladesh Importation Masterclass',
      subtitle: 'Textiles & Garments from Bangladesh',
      price: '₦10,000',
      originalPrice: '₦25,000',
      description: 'Bangladesh is one of the world\'s largest exporters of textiles and ready-made garments. From t-shirts, denim, and kids\' clothing to custom fabrics and bulk apparel, Bangladesh offers excellent quality at affordable prices.',
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=1200',
      duration: '2 weeks',
      level: 'Beginner',
      students: '100+',
      rating: 4.6,
      reviews: 50,
      instructor: {
        name: 'TheeDymma Brand Bangladesh Expert',
        bio: 'Bangladesh trade specialist with expertise in textile and garment importation.',
        image: instructorImage
      },
      modules: [
        {
          title: 'Introduction to Bangladesh Importation',
          duration: '0.5 hours',
          lessons: [
            'Why Bangladesh is a leading textile hub',
            'Popular export products: t-shirts, denim, uniforms, kids\' wear, bulk fabrics',
            'Difference between Bangladesh imports vs China/Turkey'
          ]
        },
        {
          title: 'Factory & Supplier Sourcing',
          duration: '1 hour',
          lessons: [
            'How to find verified garment factories',
            'Using export directories and trade platforms',
            'Spotting genuine manufacturers vs middlemen',
            'Understanding factory MOQ (Minimum Order Quantity)'
          ]
        },
        {
          title: 'Ordering & Negotiation',
          duration: '1 hour',
          lessons: [
            'How to negotiate MOQs for small buyers',
            'Tips for ordering samples before bulk purchase',
            'Building long-term factory relationships'
          ]
        },
        {
          title: 'Safe Payments',
          duration: '0.5 hours',
          lessons: [
            'Payment methods for Bangladesh imports',
            'Using Pay-for-Me Services securely',
            'Recommended money exchangers for Bangladeshi Taka (BDT)'
          ]
        },
        {
          title: 'Shipping & Delivery',
          duration: '1 hour',
          lessons: [
            'Shipping methods: air cargo vs sea freight (best for bulk)',
            'Typical timelines for Nigeria delivery',
            'Calculating landed costs (goods + shipping + customs)'
          ]
        },
        {
          title: 'Market Readiness',
          duration: '0.5 hours',
          lessons: [
            'How to identify high-demand clothing for Nigerian market',
            'Preorder model for testing large garment imports',
            'Pricing strategies for bulk vs retail resale'
          ]
        }
      ],
      benefits: [
        'Verified list of Bangladeshi garment & textile suppliers',
        'Step-by-step guide on beating high MOQs',
        'Safe payment options and reliable money exchangers',
        'Knowledge of air & sea shipping for bulk clothing',
        'How to identify trending apparel for the Nigerian market',
        'Access to importer support & learning group',
        'Cost calculator template for Bangladesh imports'
      ],
      testimonials: [
        {
          name: 'Ayo',
          text: 'I didn\'t even know Bangladesh was a sourcing hub until I joined the class. The fabric suppliers I got from Dymma\'s training have been amazing. My customers love the quality.',
          rating: 5,
          image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
        }
      ],
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20enroll%20in%20the%20Bangladesh%20Importation%20Masterclass.'
    },
    'uk-us-importation': {
      title: 'UK & US Importation Masterclass',
      subtitle: 'Clearance & Outlet Deals from UK/US',
      price: '₦20,000',
      originalPrice: '₦50,000',
      description: 'Learn to shop clearance, outlets, and liquidation deals. Covers Amazon, eBay, Shein UK/US, safe payments, and verified logistics.',
      image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=1200',
      duration: '2 weeks',
      level: 'Intermediate',
      students: '250+',
      rating: 4.8,
      reviews: 125,
      instructor: {
        name: 'TheeDymma Brand UK/US Expert',
        bio: 'UK/US trade specialist with expertise in clearance and outlet shopping.',
        image: instructorImage
      },
      modules: [
        {
          title: 'Clearance and Outlet Shopping',
          duration: '1 hour',
          lessons: [
            'Understanding clearance and outlet shopping',
            'Best times to shop for deals',
            'How to find hidden clearance items'
          ]
        },
        {
          title: 'Platform Navigation',
          duration: '1 hour',
          lessons: [
            'Amazon UK/US navigation and deals',
            'eBay shopping strategies',
            'Shein UK/US platform mastery'
          ]
        },
        {
          title: 'Safe Payment Methods',
          duration: '1 hour',
          lessons: [
            'Payment methods for international shopping',
            'Virtual dollar account setup',
            'Currency exchange strategies'
          ]
        },
        {
          title: 'Verified Logistics',
          duration: '1 hour',
          lessons: [
            'Verified logistics contacts for UK/US shipping',
            'Shipping methods and timelines',
            'Customs and import considerations'
          ]
        },
        {
          title: 'Liquidation Deals',
          duration: '1 hour',
          lessons: [
            'How to find liquidation deals',
            'Bulk purchase strategies',
            'Resale opportunities'
          ]
        }
      ],
      benefits: [
        'Clearance and outlet shopping strategies',
        'Amazon, eBay, Shein UK/US navigation',
        'Safe payment methods for international shopping',
        'Verified logistics contacts for UK/US shipping',
        'How to find liquidation deals and bulk purchases',
        'Customs and shipping considerations'
      ],
      testimonials: [
        {
          name: 'Precious',
          text: 'Thanks to the UK & US class, I now buy directly from clearance outlets and ship down to Nigeria. The verified logistics contact I got was a lifesaver!',
          rating: 5,
          image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
        }
      ],
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20enroll%20in%20the%20UK%20&%20US%20Importation%20Masterclass.'
    },
    'gadgets-importation': {
      title: 'Phones & Gadgets Importation Masterclass',
      subtitle: 'Import New & Used Gadgets from USA, UK, China',
      price: '₦20,000',
      originalPrice: '₦50,000',
      description: 'This training focuses on importing new and fairly used phones and gadgets directly from the USA, UK, and China. Perfect for Nigeria\'s huge smartphone and gadget market.',
      image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=1200',
      duration: '2 weeks',
      level: 'Intermediate',
      students: '400+',
      rating: 4.7,
      reviews: 200,
      instructor: {
        name: 'TheeDymma Brand Gadgets Expert',
        bio: 'Gadgets import specialist with expertise in phones, laptops, and electronics.',
        image: instructorImage
      },
      modules: [
        {
          title: 'Introduction',
          duration: '0.5 hours',
          lessons: [
            'Understanding the phones & gadget importation business',
            'Differences between sourcing from USA, UK, and China',
            'New vs fairly used (London used) gadgets explained'
          ]
        },
        {
          title: 'Platforms to Order From',
          duration: '1 hour',
          lessons: [
            'Introduction to verified online platforms for gadgets',
            'How to navigate safely and avoid scams',
            'Understanding warranties, grades, and conditions'
          ]
        },
        {
          title: 'Offline Contacts',
          duration: '1 hour',
          lessons: [
            'Verified offline contacts for trusted phone & gadget sourcing',
            'Building long-term relationships with reliable suppliers'
          ]
        },
        {
          title: 'Landing Cost Calculation',
          duration: '1 hour',
          lessons: [
            'Step-by-step landed cost formula (goods + shipping + customs)',
            'Practical exercises on calculating for phones and laptops',
            'Pricing strategies to ensure profit margins'
          ]
        },
        {
          title: 'Shipping Explained',
          duration: '1 hour',
          lessons: [
            'Shipping methods for phones & gadgets (express, air cargo)',
            'Timelines for USA, UK, and China shipments',
            'Customs rules for gadgets in Nigeria'
          ]
        }
      ],
      benefits: [
        'Verified platforms & offline contacts for gadgets',
        'Clear knowledge of shipping methods & timelines',
        'Step-by-step landed cost calculation',
        'Confidence to import phones & gadgets directly',
        'Ability to identify safe deals for both new & fairly used products',
        'Warranty and quality considerations'
      ],
      testimonials: [
        {
          name: 'Kelvin',
          text: 'With the Gadgets Masterclass, I got direct contacts of suppliers. I now import London-used phones confidently and sell out quickly.',
          rating: 5,
          image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150'
        }
      ],
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20enroll%20in%20the%20Gadgets%20Importation%20Masterclass.'
    },
    'jewellery-importation': {
      title: 'Jewellery Importation Masterclass',
      subtitle: 'High-Profit Jewelry Import Business',
      price: '₦25,000',
      originalPrice: '₦50,000',
      description: 'Jewellery is one of the highest profit-margin products in mini importation. From gold-plated and silver jewellery to fashion and costume pieces, these items are in high demand, easy to ship, and always trending.',
      image: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=1200',
      duration: '1 week',
      level: 'Beginner',
      students: '200+',
      rating: 4.9,
      reviews: 100,
      instructor: {
        name: 'TheeDymma Brand Jewellery Expert',
        bio: 'Jewellery import specialist with expertise in gold-plated, silver, and fashion jewellery.',
        image: instructorImage
      },
      modules: [
        {
          title: 'Introduction to Jewellery Importation',
          duration: '0.5 hours',
          lessons: [
            'Why jewellery is a profitable product line',
            'Types of jewellery: gold-plated, silver, stainless steel, fashion, costume'
          ]
        },
        {
          title: 'Supplier & Factory Sourcing',
          duration: '1 hour',
          lessons: [
            'How to find verified jewellery suppliers',
            'Access to popular suppliers like Chuan Hui, Sunbelle, and others',
            'Spotting fake vs genuine plating and finishing'
          ]
        },
        {
          title: 'Ordering & Payments',
          duration: '1 hour',
          lessons: [
            'How to order in bulk and small MOQs',
            'Safe payment methods (Alipay, Pay-for-Me Services)',
            'Building long-term supplier relationships'
          ]
        },
        {
          title: 'Shipping & Delivery',
          duration: '0.5 hours',
          lessons: [
            'Best shipping methods for jewellery (lightweight cargo, express)',
            'Typical timelines & customs rules for jewellery imports'
          ]
        },
        {
          title: 'Pricing & Market Strategy',
          duration: '1 hour',
          lessons: [
            'Calculating landed cost for jewellery',
            'Pricing strategies for resellers & boutiques',
            'Identifying hot-selling items in the Nigerian market'
          ]
        }
      ],
      benefits: [
        'Verified suppliers\' contacts, including Chuan Hui, Sunbelle, and others',
        'Knowledge of jewellery grades (18k, 24k, gold-plated, silver, stainless steel)',
        'How to calculate landed costs for lightweight items',
        'Trusted payment and shipping methods for jewellery',
        'How to identify hot-selling jewellery pieces for Nigeria',
        'Jewellery packaging tips for resale',
        'Access to importer support group'
      ],
      testimonials: [
        {
          name: 'Amara',
          text: 'I joined the Jewellery class and was surprised how easy it was. The supplier contacts (including Chuan Hui and Sunbelle) are real. I\'ve sold my first set and already planning a bigger order.',
          rating: 5,
          image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
        }
      ],
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20enroll%20in%20the%20Jewellery%20Importation%20Masterclass.'
    },
    'shein-importation': {
      title: 'Shein Importation Masterclass',
      subtitle: 'Import from Shein App & Shein Bales',
      price: '₦10,000',
      originalPrice: '₦25,000',
      description: 'Learn how to source both Shein app items and Shein bales from China. Step-by-step guide to set up, order, make payments, and ship to Nigeria confidently.',
      image: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=1200',
      duration: '1 week',
      level: 'Beginner',
      students: '300+',
      rating: 4.6,
      reviews: 150,
      instructor: {
        name: 'TheeDymma Brand Shein Expert',
        bio: 'Shein import specialist with expertise in app ordering and bale sourcing.',
        image: instructorImage
      },
      modules: [
        {
          title: 'Main Shein App Importation',
          duration: '2 hours',
          lessons: [
            'Registration on Shein',
            'Navigating the Shein app',
            'Virtual dollar account setup (NIN & BVN required for verification)',
            'How to fund your dollar account',
            'Setting up your US/UK shipping address',
            'How to buy items directly from Shein',
            'How to find trending items',
            'How to get promo codes for discounts',
            'Logistics company contacts for UK/US shipping'
          ]
        },
        {
          title: 'Shein Bales from China',
          duration: '1 hour',
          lessons: [
            'How Shein bales are sourced',
            '3 verified Shein bale supplier contacts',
            'Payment methods for bales',
            'Shipping Shein bales to Nigeria'
          ]
        },
        {
          title: 'Questions & Answers',
          duration: '0.5 hours',
          lessons: [
            'Interactive Q&A session to clarify doubts'
          ]
        },
        {
          title: 'Closing Remarks & Reviews',
          duration: '0.5 hours',
          lessons: [
            'Final tips, encouragement, and feedback'
          ]
        }
      ],
      benefits: [
        'Skills to order directly from the Shein app',
        'Knowledge of how Shein bales are sourced & shipped',
        'Verified supplier & logistics contacts',
        'Tips for discounts and promo codes',
        'Step-by-step guidance until you can import confidently',
        'Virtual dollar account setup and US/UK shipping addresses'
      ],
      testimonials: [
        {
          name: 'Chioma',
          text: 'Shein bales looked confusing at first, but Dymma broke it down step by step. I also learned to order directly from the app. Now I combine both and my boutique is growing fast.',
          rating: 5,
          image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
        }
      ],
      whatsappText: 'Hello%20TheeDymma%20Brand!%20I\'d%20like%20to%20enroll%20in%20the%20Shein%20Importation%20Masterclass.'
    }
  };

  const course = wordpressCourse ? {
    title: wpTitle(wordpressCourse),
    subtitle: field(wordpressCourse, 'subtitle', field(wordpressCourse, 'tagline', '')),
    price: wordpressCourse.course_meta?.price || field(wordpressCourse, 'price', ''),
    originalPrice: field(wordpressCourse, 'original_price', wordpressCourse.course_meta?.price || field(wordpressCourse, 'price', '')),
    description: wpContent(wordpressCourse),
    image: wpImage(wordpressCourse),
    duration: wordpressCourse.course_meta?.duration || field(wordpressCourse, 'duration', ''),
    level: wordpressCourse.course_meta?.level || field(wordpressCourse, 'level', ''),
    students: field(wordpressCourse, 'students', ''),
    rating: Number(field(wordpressCourse, 'rating', 5)),
    reviews: Number(field(wordpressCourse, 'reviews', 0)),
    instructor: field(wordpressCourse, 'instructor', {
      name: 'TheeDymma Brand Expert Team',
      bio: '',
      image: instructorImage,
    }),
    modules: field(wordpressCourse, 'modules', []),
    benefits: field(wordpressCourse, 'benefits', []),
    testimonials: field(wordpressCourse, 'testimonials', []),
    whatsappText: encodeURIComponent(field(wordpressCourse, 'whatsapp_text', `Hello TheeDymma Brand! I'd like to enroll in ${wpTitle(wordpressCourse)}.`)),
  } : courses[courseId as keyof typeof courses];

  if (wordpressLoading && !course) {
    return <div className="min-h-screen flex items-center justify-center text-gray-700">Loading course...</div>;
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Course Not Found</h1>
          <p className="text-gray-600">The course you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="py-20 bg-gradient-to-br bg-gray-900 text-white relative"
        style={{
          backgroundImage: `url("${course.image}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="absolute inset-0 bg-green-900 bg-opacity-80"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">{course.title}</h1>
              <p className="text-2xl mb-8 text-green-600">{course.subtitle}</p>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Clock size={20} />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={20} />
                  <span>{course.students} students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star size={20} className="text-green-600" fill="currentColor" />
                  <span>{course.rating} ({course.reviews} reviews)</span>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-bold text-green-600">{course.price}</span>
                <span className="text-2xl text-gray-300 line-through">{course.originalPrice}</span>
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Save {Math.round(((parseInt(course.originalPrice.replace('₦', '').replace(',', '')) - parseInt(course.price.replace('₦', '').replace(',', ''))) / parseInt(course.originalPrice.replace('₦', '').replace(',', ''))) * 100)}%
                </span>
              </div>

              <a
                href={`https://wa.me/2348037318480?text=${course.whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-12 py-4 rounded-lg text-xl font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg"
              >
                <MessageCircle size={24} />
                Enroll Now via WhatsApp
              </a>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Course Includes:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <PlayCircle size={20} className="text-green-600" />
                  <span>{course.modules.reduce((total, module) => total + parseFloat(module.duration), 0)} hours of video content</span>
                </li>
                <li className="flex items-center gap-3">
                  <Download size={20} className="text-green-600" />
                  <span>Downloadable resources and templates</span>
                </li>
                <li className="flex items-center gap-3">
                  <Users size={20} className="text-green-600" />
                  <span>Private community access</span>
                </li>
                <li className="flex items-center gap-3">
                  <Award size={20} className="text-green-600" />
                  <span>Certificate of completion</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Course Description */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">What You'll Learn</h2>
          <p className="text-xl text-gray-600 leading-relaxed text-center mb-12">{course.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Course Benefits</h3>
              <div className="space-y-4">
                {course.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Your Instructor</h3>
              <div className="flex items-center gap-4 mb-4">
                <img 
                  src={course.instructor.image} 
                  alt={course.instructor.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xl font-bold text-gray-800">{course.instructor.name}</h4>
                  <div className="flex items-center gap-1 text-green-600">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600">{course.instructor.bio}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Modules */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Course Curriculum</h2>
            <p className="text-xl text-gray-600">
              {course.modules.length} modules • {course.modules.reduce((total, module) => total + parseFloat(module.duration), 0)} hours total
            </p>
          </div>
          
          <div className="space-y-4">
            {course.modules.map((module, index) => (
              <div key={index} className="bg-white rounded-xl  overflow-hidden">
                <button
                  onClick={() => setActiveModule(activeModule === index ? -1 : index)}
                  className="w-full p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{module.title}</h3>
                        <p className="text-gray-600">{module.duration} • {module.lessons.length} lessons</p>
                      </div>
                    </div>
                    <PlayCircle className={`w-6 h-6 text-green-600 transform transition-transform ${activeModule === index ? 'rotate-90' : ''}`} />
                  </div>
                </button>
                
                {activeModule === index && (
                  <div className="px-6 pb-6">
                    <div className="border-t pt-4">
                      <ul className="space-y-3">
                        {module.lessons.map((lesson, lessonIndex) => (
                          <li key={lessonIndex} className="flex items-center gap-3 text-gray-700">
                            <CheckCircle size={16} className="text-green-600" />
                            <span>{lesson}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Student Success Stories</h2>
            <p className="text-xl text-gray-600">Hear from entrepreneurs who transformed their lives with this course</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {course.testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-bold text-xl">
                    {testimonial.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800">{testimonial.name}</h4>
                    <div className="flex items-center gap-1 text-green-600">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic text-lg">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Future?
          </h2>
          <p className="text-xl mb-12">
            Join hundreds of successful entrepreneurs who started their journey with this course. 
            Your import business success story starts here.
          </p>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl mb-8 inline-block">
            <div className="flex items-center justify-center gap-8 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{course.price}</div>
                <div className="text-gray-300 line-through">{course.originalPrice}</div>
              </div>
              <div className="text-2xl font-bold">Limited Time Offer</div>
            </div>
            <p className="text-lg mb-6">Includes lifetime access, community support, and certificate</p>
            <a
              href={`https://wa.me/2348037318480?text=${course.whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-12 py-6 rounded-lg text-2xl font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center gap-3 hover:-translate-y-1 hover:shadow-lg"
            >
              <MessageCircle size={28} />
              Enroll Now via WhatsApp
            </a>
          </div>
          
          <p className="text-lg text-gray-300">
            Questions? Contact us on WhatsApp for instant answers and personalized guidance.
          </p>
        </div>
      </section>
    </div>
  );
}
