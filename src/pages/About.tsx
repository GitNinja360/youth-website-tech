import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, BookOpen, ExternalLink, Target, Users, Award, Calendar } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const About = () => {
  const timelineEvents = [
    {
      year: '2020',
      title: 'Foundation',
      description: 'Youth Tech was founded with a mission to bridge the digital divide in Tanzania.',
    },
    {
      year: '2021',
      title: 'First Programs',
      description: 'Launched our first coding bootcamp and digital literacy programs.',
    },
    {
      year: '2022',
      title: 'Wikipedia Project',
      description: 'Joined the Wikimedia Community Kilimanjaro initiative.',
    },
    {
      year: '2023',
      title: 'Expansion',
      description: 'Expanded programs to reach more youth across Tanzania.',
    },
    {
      year: '2024',
      title: '500+ Graduates',
      description: 'Celebrated our 500th program graduate and continued growth.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="pt-24 pb-16 bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="slideUp">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Youth Tech</h1>
            <p className="text-xl opacity-90">Empowering the next generation of Tanzanian tech leaders</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slideRight">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
                <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                  Youth Tech is a non-governmental organization dedicated to empowering Tanzanian youth 
                  through technology education and digital innovation. We believe that access to technology 
                  and digital skills is essential for creating opportunities and driving economic growth 
                  in Tanzania.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Founded with the vision of bridging the digital divide, we provide comprehensive 
                  technology education programs, mentorship opportunities, and practical experience 
                  through real-world projects like our Wikipedia initiative.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection animation="slideLeft">
              <div className="relative">
                <img 
                  src="/images/YouthTechnology.jpg" 
                  alt="Youth learning technology" 
                  className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2F868F]/20 to-transparent rounded-2xl"></div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatedSection animation="slideUp" delay={100}>
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full hover:shadow-2xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-[#2F868F] to-[#0284c7] rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                  <Eye />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To create a Tanzania where every young person has access to technology education 
                  and the skills needed to thrive in the digital economy.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection animation="slideUp" delay={200}>
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full hover:shadow-2xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-[#f97316] to-[#ea580c] rounded-xl flex items-center justify-center text-white text-2xl mb-6">
                  <Heart />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="font-semibold text-[#2F868F] mr-2">Inclusivity:</span>
                    Technology education for all
                  </li>
                  <li className="flex items-start">
                    <span className="font-semibold text-[#2F868F] mr-2">Innovation:</span>
                    Creative problem-solving
                  </li>
                  <li className="flex items-start">
                    <span className="font-semibold text-[#2F868F] mr-2">Community:</span>
                    Collaborative learning environment
                  </li>
                  <li className="flex items-start">
                    <span className="font-semibold text-[#2F868F] mr-2">Excellence:</span>
                    High-quality education standards
                  </li>
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Wikipedia Project Highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slideRight">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Wikipedia Project</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  As part of our commitment to digital literacy and knowledge sharing, Youth Tech 
                  actively participates in the <strong>Wikimedia Community Kilimanjaro</strong> project. 
                  Our volunteers contribute to Wikipedia by creating and editing articles about 
                  Tanzania, East Africa, and topics relevant to our community.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  This initiative not only improves digital literacy skills but also ensures that 
                  Tanzanian perspectives and knowledge are represented in the world's largest encyclopedia.
                </p>
                <a
                  href="https://meta.wikimedia.org/wiki/Wikimedia_Community_Kilimanjaro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  Visit Our Wikipedia Community
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </AnimatedSection>
            
            <AnimatedSection animation="slideLeft">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Wikipedia Impact</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 text-center">
                    <div className="text-3xl font-bold text-[#2F868F] mb-2">100+</div>
                    <div className="text-gray-600 font-medium">Articles Created</div>
                  </div>
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 text-center">
                    <div className="text-3xl font-bold text-[#2F868F] mb-2">500+</div>
                    <div className="text-gray-600 font-medium">Edits Made</div>
                  </div>
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 text-center">
                    <div className="text-3xl font-bold text-[#2F868F] mb-2">9</div>
                    <div className="text-gray-600 font-medium">Active Volunteers</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Story Timeline */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="slideUp">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">Our Story</h2>
          </AnimatedSection>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#2F868F]/30"></div>
            
            <div className="space-y-8">
              {timelineEvents.map((event, index) => (
                <AnimatedSection key={event.year} animation="slideLeft" delay={index * 100}>
                  <div className="relative flex items-start">
                    {/* Timeline dot */}
                    <div className="absolute left-6 w-4 h-4 bg-[#2F868F] rounded-full border-4 border-white shadow-lg"></div>
                    
                    {/* Content */}
                    <div className="ml-20 bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-center mb-2">
                        <Calendar className="h-5 w-5 text-[#2F868F] mr-2" />
                        <span className="text-[#2F868F] font-bold text-lg">{event.year}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;