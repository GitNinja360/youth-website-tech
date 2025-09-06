import React, { useState } from 'react';
import { MapPin, Mail, Phone, Send, MessageCircle, Clock, ExternalLink } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    program: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', program: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactMethods = [
    {
      icon: <MapPin />,
      title: 'Location',
      info: 'Kilimanjaro, Tanzania',
      description: 'Visit our office',
    },
    {
      icon: <Mail />,
      title: 'Email',
      info: 'info@youthtech.or.tz',
      description: 'Send us an email',
    },
    {
      icon: <Phone />,
      title: 'Phone',
      info: '+255 0764454097',
      description: 'Call us directly',
    },
  ];

  const faqs = [
    {
      question: 'How do I apply for programs?',
      answer: 'Fill out the contact form or call us directly. We\'ll guide you through the application process.',
    },
    {
      question: 'Are programs free?',
      answer: 'Most of our programs are offered at no cost to participants as part of our mission to bridge the digital divide.',
    },
    {
      question: 'What are the requirements?',
      answer: 'Requirements vary by program. Basic computer literacy is helpful but not required for beginner programs.',
    },
    {
      question: 'How long are the programs?',
      answer: 'Program duration ranges from 4 weeks for basic courses to 12 weeks for intensive bootcamps.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="pt-24 pb-16 bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="slideUp">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl opacity-90">Get in touch to start your tech journey</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <AnimatedSection animation="slideRight">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a message</h2>
                  <p className="text-gray-600 mb-8">
                    Ready to join our programs? Fill out the form below and we'll get back to you soon.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F868F] focus:border-transparent transition-colors duration-200"
                          placeholder="Your full name"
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
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F868F] focus:border-transparent transition-colors duration-200"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="program" className="block text-sm font-medium text-gray-700 mb-2">
                        Program of Interest
                      </label>
                      <select
                        id="program"
                        name="program"
                        value={formData.program}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F868F] focus:border-transparent transition-colors duration-200"
                      >
                        <option value="">Select a program</option>
                        <option value="wikipedia">Wikipedia Project</option>
                        <option value="coding">Coding Bootcamp</option>
                        <option value="digital">Digital Literacy</option>
                        <option value="mobile">Mobile App Development</option>
                        <option value="data">Data Science & Analytics</option>
                        <option value="cyber">Cybersecurity Basics</option>
                        <option value="entrepreneur">Tech Entrepreneurship</option>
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
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F868F] focus:border-transparent transition-colors duration-200"
                        placeholder="Tell us about your background and what you hope to achieve..."
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </button>
                  </form>
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <AnimatedSection animation="slideLeft" delay={100}>
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Get in Touch</h3>
                  <div className="space-y-4">
                    {contactMethods.map((method, index) => (
                      <div key={method.title} className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#2F868F] to-[#0284c7] rounded-lg flex items-center justify-center text-white">
                          {method.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{method.title}</h4>
                          <p className="text-[#2F868F] font-medium">{method.info}</p>
                          <p className="text-sm text-gray-600">{method.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="slideLeft" delay={200}>
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Follow Us</h3>
                  <div className="space-y-3">
                    <a
                      href="https://meta.wikimedia.org/wiki/Wikimedia_Community_Kilimanjaro"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="w-8 h-8 bg-[#2F868F] rounded-full flex items-center justify-center text-white text-sm font-bold">
                        W
                      </div>
                      <span className="text-gray-700">Wikipedia Community</span>
                      <ExternalLink className="ml-auto h-4 w-4 text-gray-400" />
                    </a>
                    <a
                      href="#"
                      className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="w-8 h-8 bg-[#2F868F] rounded-full flex items-center justify-center text-white text-sm">
                        f
                      </div>
                      <span className="text-gray-700">Facebook</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="w-8 h-8 bg-[#2F868F] rounded-full flex items-center justify-center text-white text-sm">
                        t
                      </div>
                      <span className="text-gray-700">Twitter</span>
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="slideUp">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
              Frequently Asked Questions
            </h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <AnimatedSection key={faq.question} animation="slideUp" delay={index * 100}>
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;