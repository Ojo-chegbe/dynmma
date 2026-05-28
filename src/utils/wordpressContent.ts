import { Course, FAQ, Service, Testimonial, WordPressPost, wordpressAPI } from '../services/wordpressApi';

export const stripHtml = (value = '') => value.replace(/<[^>]*>/g, '').trim();

export const field = <T,>(source: { site_fields?: Record<string, any> } | null | undefined, key: string, fallback: T): T => {
  const value = source?.site_fields?.[key];
  return value === undefined || value === null || value === '' ? fallback : value;
};

export const wpTitle = (item: WordPressPost, fallback = '') => stripHtml(item.title?.rendered) || fallback;
export const wpExcerpt = (item: WordPressPost, fallback = '') =>
  stripHtml(item.excerpt_rendered || item.excerpt?.rendered || '') || fallback;
export const wpContent = (item: WordPressPost, fallback = '') =>
  wordpressAPI.formatContent(item.content?.rendered || '') || fallback;
export const wpImage = (item: WordPressPost, fallback = '') => item.featured_image_url || fallback;

export const courseCardFromWP = (course: Course) => ({
  id: course.slug,
  title: wpTitle(course),
  tagline: field(course, 'tagline', ''),
  description: wpExcerpt(course),
  image: wpImage(course),
  duration: course.course_meta?.duration || field(course, 'duration', ''),
  level: course.course_meta?.level || field(course, 'level', ''),
  students: field(course, 'students', ''),
  rating: Number(field(course, 'rating', 5)),
  price: course.course_meta?.price || field(course, 'price', ''),
  features: field<string[]>(course, 'features', []),
});

export const serviceCardFromWP = (service: Service) => ({
  id: service.slug,
  title: wpTitle(service),
  description: wpExcerpt(service),
  image: wpImage(service),
  features: field<string[]>(service, 'features', []),
  cta: field(service, 'cta', 'Learn More'),
});

export const testimonialFromWP = (testimonial: Testimonial) => ({
  name: wpTitle(testimonial),
  business: field(testimonial, 'business', ''),
  revenue: field(testimonial, 'revenue', ''),
  testimonial: wpContent(testimonial, wpExcerpt(testimonial)),
  results: field<string[]>(testimonial, 'results', []),
  course: field(testimonial, 'course', ''),
  location: field(testimonial, 'location', ''),
  rating: Number(field(testimonial, 'rating', 5)),
});

export const faqFromWP = (faq: FAQ) => ({
  question: wpTitle(faq),
  answer: stripHtml(wpContent(faq)),
  category: field(faq, 'category', 'General Questions'),
});

export const blogCardFromWP = (post: WordPressPost) => ({
  id: post.slug,
  title: wpTitle(post),
  excerpt: wpExcerpt(post),
  image: wpImage(post),
  category: field(post, 'category', 'Import Tips'),
  author: field(post, 'author_name', 'TheeDymma Brand Team'),
  date: post.date,
  readTime: field(post, 'read_time', '5 min read'),
  featured: Boolean(field(post, 'featured', false)),
});
