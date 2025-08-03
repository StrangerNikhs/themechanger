import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from '../components/Button';
import { ContactFormData } from '../types';

// Contact page component following Single Responsibility Principle
export const Contact: React.FC = () => {
  const { currentTheme } = useTheme();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const themeStyles = {
    theme1: {
      container: 'max-w-2xl mx-auto space-y-8',
      title: 'text-3xl font-bold text-gray-900 mb-6',
      subtitle: 'text-lg text-gray-600 mb-8',
      card: 'bg-white rounded-lg shadow-sm p-8 border border-gray-200',
      label: 'block text-sm font-medium text-gray-700 mb-2',
      input: 'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
      textarea: 'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical',
      success: 'bg-green-50 border border-green-200 text-green-800 p-4 rounded-md',
      error: 'bg-red-50 border border-red-200 text-red-800 p-4 rounded-md',
    },
    theme2: {
      container: 'max-w-2xl mx-auto space-y-8',
      title: 'text-4xl font-bold text-white mb-6',
      subtitle: 'text-xl text-gray-300 mb-8',
      card: 'bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-700',
      label: 'block text-sm font-bold text-gray-300 mb-2',
      input: 'w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent',
      textarea: 'w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-vertical',
      success: 'bg-green-900 border border-green-700 text-green-300 p-4 rounded-md',
      error: 'bg-red-900 border border-red-700 text-red-300 p-4 rounded-md',
    },
    theme3: {
      container: 'max-w-2xl mx-auto space-y-8',
      title: 'text-4xl font-pacifico text-white mb-6 text-center',
      subtitle: 'text-xl text-white mb-8 text-center',
      card: 'bg-white rounded-2xl shadow-xl p-8 border-2 border-purple-200',
      label: 'block text-sm font-bold text-gray-700 mb-2',
      input: 'w-full px-3 py-2 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent',
      textarea: 'w-full px-3 py-2 border-2 border-purple-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-vertical',
      success: 'bg-green-50 border-2 border-green-200 text-green-800 p-4 rounded-lg',
      error: 'bg-red-50 border-2 border-red-200 text-red-800 p-4 rounded-lg',
    },
  };

  const currentStyle = themeStyles[currentTheme as keyof typeof themeStyles];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name.trim() && formData.email.trim() && formData.message.trim();

  return (
    <div className={currentStyle.container}>
      {/* Contact Form */}
      <div className={currentStyle.card}>
        <h1 className={currentStyle.title}>
          Get in Touch
        </h1>
        <p className={currentStyle.subtitle}>
          Have a question or feedback? We'd love to hear from you!
        </p>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <div className={currentStyle.success}>
            Thank you for your message! We'll get back to you soon.
          </div>
        )}

        {submitStatus === 'error' && (
          <div className={currentStyle.error}>
            Sorry, there was an error sending your message. Please try again.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className={currentStyle.label}>
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={currentStyle.input}
              placeholder="Your name"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className={currentStyle.label}>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={currentStyle.input}
              placeholder="your.email@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className={currentStyle.label}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              className={`${currentStyle.textarea} h-32`}
              placeholder="Tell us what's on your mind..."
              required
            />
          </div>

          <Button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </div>

      {/* Contact Information */}
      <div className={currentStyle.card}>
        <h2 className={`text-2xl font-bold mb-6 ${currentStyle.title}`}>
          Contact Information
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <div className="font-semibold">Email</div>
              <div className="text-gray-600">contact@themehub.com</div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <div className="font-semibold">Phone</div>
              <div className="text-gray-600">+1 (555) 123-4567</div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <div className="font-semibold">Address</div>
              <div className="text-gray-600">123 Theme Street, Design City, DC 12345</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 