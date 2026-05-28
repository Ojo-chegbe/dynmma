// WordPress Headless CMS API Service
// This service handles all communication between your React app and WordPress

const WORDPRESS_API_URL = import.meta.env.VITE_WORDPRESS_API_URL || 'https://cms.yourdomain.com/wp-json/wp/v2';
const WORDPRESS_ROOT_URL = WORDPRESS_API_URL.replace(/\/wp\/v2\/?$/, '');

export type SiteFields = Record<string, any>;

export interface SiteSettings {
  brand_name?: string;
  tagline?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  facebook?: string;
  instagram?: string;
  telegram?: string;
  footer_description?: string;
  copyright?: string;
  nav_items?: Array<{ name: string; path: string }>;
  pages?: Record<string, SiteFields>;
}

export interface WordPressPost {
  id: number;
  date: string;
  date_gmt: string;
  guid: { rendered: string };
  modified: string;
  modified_gmt: string;
  slug: string;
  status: string;
  type: string;
  link: string;
  title: { rendered: string };
  content: { rendered: string; protected: boolean };
  excerpt: { rendered: string; protected: boolean };
  author: number;
  featured_media: number;
  featured_image_url?: string;
  excerpt_rendered?: string;
  site_fields?: SiteFields;
  comment_status: string;
  ping_status: string;
  sticky: boolean;
  template: string;
  format: string;
  meta: any[];
  _links: any;
}

export interface Course extends WordPressPost {
  course_meta?: {
    duration: string;
    level: string;
    price: string;
  };
}

export interface Service extends WordPressPost {}

export interface Testimonial extends WordPressPost {}

export interface FAQ extends WordPressPost {}

export interface Page extends WordPressPost {}

class WordPressAPI {
  private baseUrl: string;

  constructor(baseUrl: string = WORDPRESS_API_URL) {
    this.baseUrl = baseUrl;
  }

  // Generic fetch method with error handling
  private async fetchAPI(endpoint: string, options: RequestInit = {}) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('WordPress API Error:', error);
      throw error;
    }
  }

  // Get all courses
  async getCourses(): Promise<Course[]> {
    return this.fetchAPI('/courses?per_page=100&_embed');
  }

  // Get a single course by ID
  async getCourse(id: string | number): Promise<Course> {
    return this.fetchAPI(`/courses/${id}?_embed`);
  }

  async getCourseBySlug(slug: string): Promise<Course | undefined> {
    const courses = await this.fetchAPI(`/courses?slug=${encodeURIComponent(slug)}&_embed`);
    return courses[0];
  }

  // Get featured courses (limit to 3)
  async getFeaturedCourses(): Promise<Course[]> {
    return this.fetchAPI('/courses?per_page=3&_embed');
  }

  // Get all services
  async getServices(): Promise<Service[]> {
    return this.fetchAPI('/services?per_page=100&_embed');
  }

  // Get a single service by ID
  async getService(id: string | number): Promise<Service> {
    return this.fetchAPI(`/services/${id}?_embed`);
  }

  async getServiceBySlug(slug: string): Promise<Service | undefined> {
    const services = await this.fetchAPI(`/services?slug=${encodeURIComponent(slug)}&_embed`);
    return services[0];
  }

  // Get all testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    return this.fetchAPI('/testimonials?per_page=100&_embed');
  }

  // Get featured testimonials (limit to 3)
  async getFeaturedTestimonials(): Promise<Testimonial[]> {
    return this.fetchAPI('/testimonials?per_page=3&_embed');
  }

  // Get all FAQs
  async getFAQs(): Promise<FAQ[]> {
    return this.fetchAPI('/faq?per_page=100&_embed');
  }

  // Get all blog posts
  async getBlogPosts(): Promise<WordPressPost[]> {
    return this.fetchAPI('/posts?per_page=100&_embed');
  }

  // Get a single blog post by ID
  async getBlogPost(id: string | number): Promise<WordPressPost> {
    return this.fetchAPI(`/posts/${id}?_embed`);
  }

  async getBlogPostBySlug(slug: string): Promise<WordPressPost | undefined> {
    const posts = await this.fetchAPI(`/posts?slug=${encodeURIComponent(slug)}&_embed`);
    return posts[0];
  }

  // Get pages (for About, Contact, etc.)
  async getPages(): Promise<Page[]> {
    return this.fetchAPI('/pages?per_page=100&_embed');
  }

  // Get a single page by slug
  async getPageBySlug(slug: string): Promise<Page> {
    const pages = await this.fetchAPI(`/pages?slug=${slug}&_embed`);
    return pages[0];
  }

  // Get homepage content
  async getHomepage(): Promise<Page> {
    return this.getPageBySlug('homepage');
  }

  async getSiteSettings(): Promise<SiteSettings> {
    const response = await fetch(`${WORDPRESS_ROOT_URL}/theedymma/v1/site-settings`, {
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  // Search functionality
  async search(query: string, type: string = 'post'): Promise<WordPressPost[]> {
    return this.fetchAPI(`/${type}?search=${encodeURIComponent(query)}&_embed`);
  }

  // Get posts by category
  async getPostsByCategory(categoryId: number): Promise<WordPressPost[]> {
    return this.fetchAPI(`/posts?categories=${categoryId}&_embed`);
  }

  // Get posts by tag
  async getPostsByTag(tagId: number): Promise<WordPressPost[]> {
    return this.fetchAPI(`/posts?tags=${tagId}&_embed`);
  }

  // Get media by ID
  async getMedia(id: number): Promise<any> {
    return this.fetchAPI(`/media/${id}`);
  }

  // Utility method to format WordPress content
  formatContent(content: string): string {
    // Remove WordPress shortcodes and clean up HTML
    return content
      .replace(/\[.*?\]/g, '') // Remove shortcodes
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove scripts
      .trim();
  }

  // Utility method to get excerpt
  getExcerpt(content: string, maxLength: number = 150): string {
    const plainText = this.formatContent(content).replace(/<[^>]*>/g, '');
    if (plainText.length <= maxLength) return plainText;
    return plainText.substring(0, maxLength).trim() + '...';
  }

  // Utility method to format date
  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
}

// Create and export a singleton instance
export const wordpressAPI = new WordPressAPI();

// Export the class for custom instances
export default WordPressAPI;
