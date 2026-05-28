import React, { useState } from 'react';
import { MessageCircle, Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { usePage, useSiteSettings } from '../hooks/useWordPress';
import { wpContent, wpTitle } from '../utils/wordpressContent';

export default function ContactPage() {
  const { data: wordpressPage } = usePage('contact');
  const { data: settings } = useSiteSettings();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would typically go to a backend service
    // For now, we'll redirect to WhatsApp with the message
    const whatsappMessage = `Hello TheeDymma Brand! I'm ${formData.name}. Subject: ${formData.subject}. Message: ${formData.message}. Please contact me at ${formData.email}.`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/${settings?.whatsapp || '2348037318480'}?text=${encodedMessage}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            {wordpressPage ? wpTitle(wordpressPage) : <>Get in <span className="text-green-600">Touch</span></>}
          </h1>
          <p className="text-2xl text-gray-600 mb-12 leading-relaxed">
            {wordpressPage ? '' : "Ready to start your import business journey? We're here to help you every step of the way. Reach out to us through any of the channels below."}
          </p>
          {wordpressPage && (
            <div className="prose prose-lg max-w-none text-left text-gray-700" dangerouslySetInnerHTML={{ __html: wpContent(wordpressPage) }} />
          )}
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-8">Let's Connect</h2>
              <p className="text-xl text-gray-600 mb-12">
                Choose the communication method that works best for you. We're committed to responding 
                quickly and providing the support you need.
              </p>

              <div className="space-y-8">
                {/* WhatsApp */}
                <div className="bg-green-50 p-6 rounded-xl hover: transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-green-600 p-3 rounded-full">
                      <MessageCircle className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">WhatsApp (Recommended)</h3>
                      <p className="text-green-600 font-semibold">Instant Response • Available 24/7</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Get immediate answers to your questions and personalized guidance for your import business.
                  </p>
                  <a
                    href={`https://wa.me/${settings?.whatsapp || '2348037318480'}?text=Hello%20TheeDymma%20Brand!%20I'd%20like%20to%20get%20more%20information%20about%20your%20courses%20and%20services.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors inline-flex items-center gap-2"
                  >
                    <MessageCircle size={20} />
                    Chat on WhatsApp
                  </a>
                </div>

                {/* Email */}
                <div className="bg-blue-50 p-6 rounded-xl hover: transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-blue-600 p-3 rounded-full">
                      <Mail className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Email</h3>
                      <p className="text-blue-600 font-semibold">Response within 24 hours</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    For detailed inquiries, business proposals, or when you prefer written communication.
                  </p>
                  <a
                    href={`mailto:${settings?.email || 'theedymmabrand@gmail.com'}`}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center gap-2"
                  >
                    <Mail size={20} />
                    {settings?.email || 'theedymmabrand@gmail.com'}
                  </a>
                </div>

                {/* Phone */}
                <div className="bg-gray-50 p-6 rounded-xl hover: transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-green-600 p-3 rounded-full">
                      <Phone className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">Phone</h3>
                      <p className="text-yellow-600 font-semibold">Direct Line Available</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Prefer to speak directly? Call us during business hours for immediate assistance.
                  </p>
                  <a
                    href={`tel:${(settings?.phone || '+2348037318480').replace(/\s/g, '')}`}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors inline-flex items-center gap-2"
                  >
                    <Phone size={20} />
                    {settings?.phone || '+234 803 731 8480'}
                  </a>
                </div>
              </div>

            
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-gray-50 p-8 rounded-2xl">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and we'll get back to you as soon as possible. 
                  For faster response, consider using WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    >
                      <option value="">Select a subject</option>
                      <option value="Course Inquiry">Course Inquiry</option>
                      <option value="Service Consultation">Service Consultation</option>
                      <option value="General Question">General Question</option>
                      <option value="Partnership Opportunity">Partnership Opportunity</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors resize-vertical"
                      placeholder="Tell us how we can help you..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <Send size={20} />
                    Send Message via WhatsApp
                  </button>
                </form>

                <p className="text-sm text-gray-500 mt-4 text-center">
                  By submitting this form, your message will be sent via WhatsApp for faster processing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Need Quick Answers?</h2>
          <p className="text-xl text-gray-600 mb-12">
            Check out our frequently asked questions or browse our resources for immediate help.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="/faq"
              className="bg-white p-6 rounded-xl   transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-3">FAQ</h3>
              <p className="text-gray-600">Common questions and answers</p>
            </a>
            <a
              href="/courses"
              className="bg-white p-6 rounded-xl   transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-3">Courses</h3>
              <p className="text-gray-600">Browse our training programs</p>
            </a>
            <a
              href="/blog"
              className="bg-white p-6 rounded-xl   transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-3">Blog</h3>
              <p className="text-gray-600">Free resources and guides</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
