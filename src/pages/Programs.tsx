import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code, 
  Laptop, 
  Smartphone, 
  BarChart3, 
  Shield, 
  Lightbulb, 
  BookOpen, 
  Users, 
  Award, 
  Handshake, 
  Network,
  ExternalLink 
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import ProgramCard from '../components/ProgramCard';

const Programs = () => {
  const programs = [
    {
      title: 'Coding Bootcamp',
      description: 'Comprehensive web development training covering HTML, CSS, JavaScript, React, and backend technologies. Perfect for beginners wanting to start a career in tech.',
      duration: '12 weeks',
      level: 'Intensive',
      features: ['Web Development', 'JavaScript', 'React', 'Portfolio Projects'],
      icon: <Code />,
    },
    {
      title: 'Digital Literacy',
      description: 'Basic computer skills, internet navigation, email, social media, and digital citizenship. Ideal for absolute beginners starting their digital journey.',
      duration: '4 weeks',
      level: 'Beginner',
      features: ['Basic Computing', 'Internet Skills', 'Email & Communication', 'Digital Safety'],
      icon: <Laptop />,
    },
    {
      title: 'Mobile App Development',
      description: 'Learn to build mobile applications for Android and iOS using React Native and Flutter. Create apps that solve real-world problems.',
      duration: '10 weeks',
      level: 'Intermediate',
      features: ['React Native', 'Flutter', 'App Store Deployment', 'UI/UX Design'],
      icon: <Smartphone />,
    },
    {
      title: 'Data Science & Analytics',
      description: 'Introduction to data analysis, visualization, and machine learning using Python. Learn to extract insights from data and make data-driven decisions.',
      duration: '8 weeks',
      level: 'Intermediate',
      features: ['Python Programming', 'Data Visualization', 'Machine Learning', 'Statistical Analysis'],
      icon: <BarChart3 />,
    },
    {
      title: 'Cybersecurity Basics',
      description: 'Learn cybersecurity fundamentals, network security, ethical hacking, and how to protect digital assets. Essential skills for the modern digital world.',
      duration: '6 weeks',
      level: 'Intermediate',
      features: ['Network Security', 'Ethical Hacking', 'Risk Assessment', 'Security Tools'],
      icon: <Shield />,
    },
    {
      title: 'Tech Entrepreneurship',
      description: 'Turn your tech ideas into viable businesses. Learn startup fundamentals, business planning, funding strategies, and how to launch tech ventures in Tanzania.',
      duration: '6 weeks',
      level: 'All Levels',
      features: ['Business Planning', 'Funding Strategies', 'Market Research', 'Startup Mentorship'],
      icon: <Lightbulb />,
    },
  ];

  const benefits = [
    {
      icon: <Users />,
      title: 'Expert Mentorship',
      description: 'Learn from experienced professionals and industry experts',
    },
    {
      icon: <Award />,
      title: 'Real Projects',
      description: 'Work on actual projects that make a difference in your community',
    },
    {
      icon: <Award />,
      title: 'Certification',
      description: 'Receive recognized certificates upon program completion',
    },
    {
      icon: <Handshake />,
      title: 'Job Placement',
      description: 'Career support and job placement assistance for graduates',
    },
    {
      icon: <Network />,
      title: 'Community',
      description: 'Join a network of tech enthusiasts and professionals',
    },
    {
      icon: <Laptop />,
      title: 'Hands-on Learning',
      description: 'Practical, project-based learning approach',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="pt-24 pb-16 bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="slideUp">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Programs</h1>
            <p className="text-xl opacity-90">Comprehensive technology education for Tanzanian youth</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Program - Wikipedia Project */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slideRight">
              <div>
                <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white rounded-full text-sm font-semibold mb-6">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Featured Program
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Wikipedia Project</h2>
                <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                  Join our <strong>Wikimedia Community Kilimanjaro</strong> initiative and contribute 
                  to the world's largest encyclopedia while developing digital literacy skills.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Our Wikipedia project volunteers create and edit articles about Tanzania, 
                  East Africa, and topics relevant to our community, ensuring Tanzanian 
                  perspectives are represented globally.
                </p>
                
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center bg-white rounded-xl p-4 shadow-lg">
                    <div className="text-2xl font-bold text-[#2F868F] mb-1">100+</div>
                    <div className="text-sm text-gray-600">Articles Created</div>
                  </div>
                  <div className="text-center bg-white rounded-xl p-4 shadow-lg">
                    <div className="text-2xl font-bold text-[#2F868F] mb-1">500+</div>
                    <div className="text-sm text-gray-600">Edits Made</div>
                  </div>
                  <div className="text-center bg-white rounded-xl p-4 shadow-lg">
                    <div className="text-2xl font-bold text-[#2F868F] mb-1">9</div>
                    <div className="text-sm text-gray-600">Active Volunteers</div>
                  </div>
                </div>
                
                <a
                  href="https://meta.wikimedia.org/wiki/Wikimedia_Community_Kilimanjaro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  Join Wikipedia Project
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </AnimatedSection>
            
            <AnimatedSection animation="slideLeft">
              <div className="relative">
                <img 
                  src="/images/Wikipedia.jpg" 
                  alt="Wikipedia Project" 
                  className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2F868F]/20 to-transparent rounded-2xl"></div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* All Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="slideUp">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">All Programs</h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <AnimatedSection key={program.title} animation="slideUp" delay={index * 100}>
                <ProgramCard
                  title={program.title}
                  description={program.description}
                  duration={program.duration}
                  level={program.level}
                  features={program.features}
                  icon={program.icon}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Program Benefits */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="slideUp">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
              Why Choose Youth Tech Programs?
            </h2>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <AnimatedSection key={benefit.title} animation="slideUp" delay={index * 100}>
                <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#2F868F] to-[#0284c7] rounded-xl flex items-center justify-center text-white text-2xl mx-auto mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="slideUp">
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl shadow-xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Ready to Start Your Tech Journey?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Join thousands of young Tanzanians who have transformed their lives through technology education
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white rounded-xl font-semibold hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  Apply Today
                </Link>
                <a
                  href="https://meta.wikimedia.org/wiki/Wikimedia_Community_Kilimanjaro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white rounded-xl font-semibold hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <BookOpen className="mr-2 h-5 w-5" />
                  Join Wikipedia Project
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Programs;