import React from 'react';
import { ExternalLink, Award, Users, Target, CheckCircle } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'Utkarsh Makwana',
      role: 'Founder & CEO',
      bio: 'Visionary leader with 5+ years of experience in scaling technology businesses. Expert in strategic planning and client relations.',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com/in/utkarsh-makwana',
      expertise: ['Business Strategy', 'Technology Leadership', 'Client Relations', 'Product Management']
    },
    {
      name: 'Om Jani',
      role: 'AI Developer',
      bio: 'AI specialist focused on machine learning, natural language processing, and intelligent automation solutions.',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com/in/om-jani',
      expertise: ['Machine Learning', 'Natural Language Processing', 'AI Chatbots', 'Data Science']
    },
    {
      name: 'Harsh Kuhikar',
      role: 'Frontend Developer (Shopify Expert)',
      bio: 'Frontend specialist with deep expertise in Shopify development and modern web technologies.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com/in/harsh-kuhikar',
      expertise: ['Shopify Development', 'React.js', 'E-commerce Solutions', 'UI/UX Design']
    }
  ];

  const companyValues = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We are committed to helping businesses scale through innovative technology solutions that drive real results.'
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your success is our success. We prioritize client satisfaction and long-term partnerships over short-term gains.'
    },
    {
      icon: CheckCircle,
      title: 'Innovation First',
      description: 'We stay ahead of technology trends to provide cutting-edge solutions that give you a competitive advantage.'
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'Every project undergoes rigorous testing and quality assurance to ensure exceptional performance and reliability.'
    }
  ];

  const achievements = [
    '500+ Projects Delivered Successfully',
    '98% Client Satisfaction Rate',
    'Global Client Base Across 15+ Countries',
    'Award-Winning Development Team',
    'Startup India Certified Company',
    'Government of India Recognition'
  ];

  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-[#2F3C7E] to-[#4F5ACD] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            About ScaleziX
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            We are a technology company dedicated to helping businesses scale through innovative digital solutions
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Mission & Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in the power of technology to transform businesses and create meaningful impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {companyValues.map((value, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:bg-gradient-to-br hover:from-gray-50 hover:to-[#FBEAEB]/20 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#2F3C7E] to-[#4F5ACD] rounded-lg flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#2F3C7E] mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              Talented professionals dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-6"
                />
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                
                <p className="text-[#2F3C7E] font-medium mb-4">
                  {member.role}
                </p>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {member.bio}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Expertise</h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.expertise.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-[#FBEAEB] text-[#2F3C7E] text-xs font-medium rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[#2F3C7E] hover:text-[#253366] transition-colors"
                >
                  <span className="text-sm font-medium">Connect on LinkedIn</span>
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600">
              Milestones that reflect our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="flex items-center p-6 bg-gray-50 rounded-lg hover:bg-gradient-to-r hover:from-gray-50 hover:to-[#FBEAEB]/30 transition-all duration-300"
              >
                <div className="w-8 h-8 bg-[#2F3C7E] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Award className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;