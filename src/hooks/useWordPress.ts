import { useState, useEffect, useCallback } from 'react';
import { wordpressAPI, Course, Service, Testimonial, FAQ, WordPressPost, Page, SiteSettings } from '../services/wordpressApi';

interface UseWordPressState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseWordPressReturn<T> extends UseWordPressState<T> {
  refetch: () => Promise<void>;
}

// Hook for fetching courses
export function useCourses(): UseWordPressReturn<Course[]> {
  const [state, setState] = useState<UseWordPressState<Course[]>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchCourses = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const courses = await wordpressAPI.getCourses();
      setState({ data: courses, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch courses' });
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return { ...state, refetch: fetchCourses };
}

// Hook for fetching featured courses
export function useFeaturedCourses(): UseWordPressReturn<Course[]> {
  const [state, setState] = useState<UseWordPressState<Course[]>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchFeaturedCourses = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const courses = await wordpressAPI.getFeaturedCourses();
      setState({ data: courses, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch featured courses' });
    }
  }, []);

  useEffect(() => {
    fetchFeaturedCourses();
  }, [fetchFeaturedCourses]);

  return { ...state, refetch: fetchFeaturedCourses };
}

// Hook for fetching a single course
export function useCourse(id: string | number): UseWordPressReturn<Course> {
  const [state, setState] = useState<UseWordPressState<Course>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchCourse = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const course = await wordpressAPI.getCourse(id);
      setState({ data: course, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch course' });
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchCourse();
    }
  }, [id, fetchCourse]);

  return { ...state, refetch: fetchCourse };
}

export function useCourseBySlug(slug: string): UseWordPressReturn<Course> {
  const [state, setState] = useState<UseWordPressState<Course>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchCourse = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const course = await wordpressAPI.getCourseBySlug(slug);
      setState({ data: course || null, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch course' });
    }
  }, [slug]);

  useEffect(() => {
    if (slug) {
      fetchCourse();
    }
  }, [slug, fetchCourse]);

  return { ...state, refetch: fetchCourse };
}

// Hook for fetching services
export function useServices(): UseWordPressReturn<Service[]> {
  const [state, setState] = useState<UseWordPressState<Service[]>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchServices = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const services = await wordpressAPI.getServices();
      setState({ data: services, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch services' });
    }
  }, []);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  return { ...state, refetch: fetchServices };
}

// Hook for fetching a single service
export function useService(id: string | number): UseWordPressReturn<Service> {
  const [state, setState] = useState<UseWordPressState<Service>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchService = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const service = await wordpressAPI.getService(id);
      setState({ data: service, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch service' });
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchService();
    }
  }, [id, fetchService]);

  return { ...state, refetch: fetchService };
}

export function useServiceBySlug(slug: string): UseWordPressReturn<Service> {
  const [state, setState] = useState<UseWordPressState<Service>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchService = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const service = await wordpressAPI.getServiceBySlug(slug);
      setState({ data: service || null, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch service' });
    }
  }, [slug]);

  useEffect(() => {
    if (slug) {
      fetchService();
    }
  }, [slug, fetchService]);

  return { ...state, refetch: fetchService };
}

// Hook for fetching testimonials
export function useTestimonials(): UseWordPressReturn<Testimonial[]> {
  const [state, setState] = useState<UseWordPressState<Testimonial[]>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchTestimonials = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const testimonials = await wordpressAPI.getTestimonials();
      setState({ data: testimonials, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch testimonials' });
    }
  }, []);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  return { ...state, refetch: fetchTestimonials };
}

// Hook for fetching featured testimonials
export function useFeaturedTestimonials(): UseWordPressReturn<Testimonial[]> {
  const [state, setState] = useState<UseWordPressState<Testimonial[]>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchFeaturedTestimonials = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const testimonials = await wordpressAPI.getFeaturedTestimonials();
      setState({ data: testimonials, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch featured testimonials' });
    }
  }, []);

  useEffect(() => {
    fetchFeaturedTestimonials();
  }, [fetchFeaturedTestimonials]);

  return { ...state, refetch: fetchFeaturedTestimonials };
}

// Hook for fetching FAQs
export function useFAQs(): UseWordPressReturn<FAQ[]> {
  const [state, setState] = useState<UseWordPressState<FAQ[]>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchFAQs = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const faqs = await wordpressAPI.getFAQs();
      setState({ data: faqs, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch FAQs' });
    }
  }, []);

  useEffect(() => {
    fetchFAQs();
  }, [fetchFAQs]);

  return { ...state, refetch: fetchFAQs };
}

// Hook for fetching blog posts
export function useBlogPosts(): UseWordPressReturn<WordPressPost[]> {
  const [state, setState] = useState<UseWordPressState<WordPressPost[]>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchBlogPosts = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const posts = await wordpressAPI.getBlogPosts();
      setState({ data: posts, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch blog posts' });
    }
  }, []);

  useEffect(() => {
    fetchBlogPosts();
  }, [fetchBlogPosts]);

  return { ...state, refetch: fetchBlogPosts };
}

// Hook for fetching a single blog post
export function useBlogPost(id: string | number): UseWordPressReturn<WordPressPost> {
  const [state, setState] = useState<UseWordPressState<WordPressPost>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchBlogPost = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const post = await wordpressAPI.getBlogPost(id);
      setState({ data: post, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch blog post' });
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchBlogPost();
    }
  }, [id, fetchBlogPost]);

  return { ...state, refetch: fetchBlogPost };
}

export function useBlogPostBySlug(slug: string): UseWordPressReturn<WordPressPost> {
  const [state, setState] = useState<UseWordPressState<WordPressPost>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchBlogPost = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const post = await wordpressAPI.getBlogPostBySlug(slug);
      setState({ data: post || null, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch blog post' });
    }
  }, [slug]);

  useEffect(() => {
    if (slug) {
      fetchBlogPost();
    }
  }, [slug, fetchBlogPost]);

  return { ...state, refetch: fetchBlogPost };
}

// Hook for fetching pages
export function usePage(slug: string): UseWordPressReturn<Page> {
  const [state, setState] = useState<UseWordPressState<Page>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchPage = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const page = await wordpressAPI.getPageBySlug(slug);
      setState({ data: page, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch page' });
    }
  }, [slug]);

  useEffect(() => {
    if (slug) {
      fetchPage();
    }
  }, [slug, fetchPage]);

  return { ...state, refetch: fetchPage };
}

// Hook for fetching homepage
export function useHomepage(): UseWordPressReturn<Page> {
  return usePage('homepage');
}

export function useSiteSettings(): UseWordPressReturn<SiteSettings> {
  const [state, setState] = useState<UseWordPressState<SiteSettings>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchSettings = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const settings = await wordpressAPI.getSiteSettings();
      setState({ data: settings, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch site settings' });
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  return { ...state, refetch: fetchSettings };
}

// Generic hook for any WordPress data
export function useWordPressData<T>(
  fetcher: () => Promise<T>,
  dependencies: any[] = []
): UseWordPressReturn<T> {
  const [state, setState] = useState<UseWordPressState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchData = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const data = await fetcher();
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: error instanceof Error ? error.message : 'Failed to fetch data' });
    }
  }, [fetcher]);

  useEffect(() => {
    fetchData();
  }, [fetchData, ...dependencies]);

  return { ...state, refetch: fetchData };
}
