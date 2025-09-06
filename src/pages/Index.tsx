import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Laptop, BookOpen, ExternalLink } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import ImpactCard from '../components/ImpactCard';
import ProgramCard from '../components/ProgramCard';

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'linear-gradient(rgba(47, 134, 143, 0.7), rgba(47, 134, 143, 0.7)), url(/images/Picha.JPG)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#2F868F]/80 to-[#0284c7]/80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <AnimatedSection animation="slideUp" delay={200}>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Empowering Tanzanian Youth
              <span className="block text-[#f97316]">Through Technology</span>
            </h1>
          </AnimatedSection>
          
          <AnimatedSection animation="slideUp" delay={400}>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-3xl mx-auto">
              <p className="text-xl md:text-2xl leading-relaxed">
                Youth Tech is dedicated to bridging the digital divide by providing technology education, 
                digital skills training, and opportunities for young Tanzanians to thrive in the digital age.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="slideUp" delay={600}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/programs"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white rounded-xl font-semibold hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                Our Programs
              </Link>
              <a
                href="https://meta.wikimedia.org/wiki/Wikimedia_Community_Kilimanjaro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/30 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-white/30"
              >
                <BookOpen className="mr-2 h-5 w-5" />
                Wikipedia Project
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="slideUp">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Impact</h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection animation="slideUp" delay={100}>
              <ImpactCard number="500+" label="Youth Trained" />
            </AnimatedSection>
            <AnimatedSection animation="slideUp" delay={200}>
              <ImpactCard number="15" label="Programs" />
            </AnimatedSection>
            <AnimatedSection animation="slideUp" delay={300}>
              <ImpactCard number="100+" label="Wikipedia Articles" />
            </AnimatedSection>
            <AnimatedSection animation="slideUp" delay={400}>
              <ImpactCard number="5" label="Years Active" />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="slideUp">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Featured Programs</h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection animation="slideUp" delay={100}>
              <ProgramCard
                title="Wikipedia Project"
                description="Contributing to the world's largest encyclopedia by creating and editing articles about Tanzania and East Africa."
                features={['Digital Literacy', 'Research Skills', 'Global Impact']}
                icon={<BookOpen />}
                link="https://meta.wikimedia.org/wiki/Wikimedia_Community_Kilimanjaro"
                isExternal={true}
              />
            </AnimatedSection>
            
            <AnimatedSection animation="slideUp" delay={200}>
              <ProgramCard
                title="Coding Bootcamp"
                description="Intensive training programs in web development, mobile app development, and software engineering."
                features={['Web Development', 'JavaScript', 'React', 'Portfolio Projects']}
                icon={<Code />}
                link="/programs"
              />
            </AnimatedSection>
            
            <AnimatedSection animation="slideUp" delay={300}>
              <ProgramCard
                title="Digital Literacy"
                description="Basic computer skills, internet safety, and digital citizenship training for beginners."
                features={['Basic Computing', 'Internet Skills', 'Digital Safety']}
                icon={<Laptop />}
                link="/programs"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="slideUp">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Ready to Join Our Mission?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Help us empower the next generation of Tanzanian tech leaders
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white rounded-xl font-semibold hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  Get Involved
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center px-8 py-4 bg-white text-[#2F868F] rounded-xl font-semibold border-2 border-[#2F868F] hover:bg-[#2F868F] hover:text-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Index;