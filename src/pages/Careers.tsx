import React from 'react';
import { useState } from 'react';
import { MapPin, Clock, Users, ArrowRight, Briefcase, Heart, Zap, Send, CheckCircle } from 'lucide-react';

const Careers = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    resume: null as File | null,
    coverLetter: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create FormData for file upload
    const submitData = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null) {
        submitData.append(key, value);
      }
    });

    try {
      // Here you would typically send to your backend
      // For now, we'll simulate the email sending
      console.log('Application submitted:', formData);
      alert('Application submitted successfully! We will contact you soon.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        position: '',
        experience: '',
        resume: null,
        coverLetter: ''
      });
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('Error submitting application. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      resume: file
    }));
  };

  const jobOpenings = [
    {
      title: 'Senior React Developer',
      department: 'Engineering',
      location: 'Ahmedabad, Gujarat',
      type: 'Full-time',
      experience: '3-5 years',
      description: 'Join our frontend team to build cutting-edge web applications using React, TypeScript, and modern development practices.',
      requirements: ['3+ years React experience', 'TypeScript proficiency', 'Modern CSS frameworks', 'API integration experience']
    },
    {
      title: 'AI/ML Engineer',
      department: 'AI Development',
      location: 'Remote',
      type: 'Full-time',
      experience: '2-4 years',
      description: 'Develop and deploy machine learning models and AI solutions for our diverse client base.',
      requirements: ['Python expertise', 'ML frameworks (TensorFlow/PyTorch)', 'NLP experience', 'Cloud platforms knowledge']
    },
    {
      title: 'Shopify Developer',
      department: 'E-commerce',
      location: 'Ahmedabad, Gujarat',
      type: 'Full-time',
      experience: '2-3 years',
      description: 'Create custom Shopify themes and applications for enterprise-level e-commerce solutions.',
      requirements: ['Shopify theme development', 'Liquid templating', 'JavaScript/React', 'E-commerce best practices']
    },
    {
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Remote',
      type: 'Full-time',
      experience: '3-6 years',
      description: 'Manage cloud infrastructure and deployment pipelines for scalable applications.',
      requirements: ['AWS/Azure experience', 'Docker & Kubernetes', 'CI/CD pipelines', 'Infrastructure as Code']
    },
    {
      title: 'Digital Marketing Specialist',
      department: 'Marketing',
      location: 'Ahmedabad, Gujarat',
      type: 'Full-time',
      experience: '2-4 years',
      description: 'Drive growth through strategic digital marketing campaigns and SEO optimization.',
      requirements: ['SEO/SEM expertise', 'Google Ads certification', 'Social media marketing', 'Analytics tools']
    },
    {
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      experience: '2-5 years',
      description: 'Design beautiful, user-centered interfaces for web and mobile applications.',
      requirements: ['Figma/Adobe Creative Suite', 'User research skills', 'Prototyping experience', 'Design systems knowledge']
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance and wellness programs'
    },
    {
      icon: Zap,
      title: 'Growth & Learning',
      description: 'Continuous learning opportunities and skill development programs'
    },
    {
      icon: Users,
      title: 'Team Culture',
      description: 'Collaborative environment with talented, passionate professionals'
    },
    {
      icon: Briefcase,
      title: 'Work-Life Balance',
      description: 'Flexible working hours and remote work opportunities'
    }
  ];

  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-[#2F3C7E] to-[#4F5ACD] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Join Our Team
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Build the future of technology with us. We're looking for passionate individuals who want to make an impact.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Work at ScaleziX?
            </h2>
            <p className="text-xl text-gray-600">
              Join a team that values innovation, growth, and work-life balance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#2F3C7E] to-[#4F5ACD] rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Open Positions
            </h2>
            <p className="text-xl text-gray-600">
              Find your next career opportunity with us
            </p>
          </div>

          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:bg-gradient-to-r hover:from-gray-50 hover:to-[#FBEAEB]/20 transition-all duration-300 group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#2F3C7E] transition-colors">
                        {job.title}
                      </h3>
                      <span className="bg-[#2F3C7E] text-white px-3 py-1 rounded-full text-sm font-medium">
                        {job.department}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-4">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {job.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {job.type}
                      </div>
                      <div className="flex items-center">
                        <Briefcase className="w-4 h-4 mr-2" />
                        {job.experience}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {job.requirements.map((req, reqIndex) => (
                          <li key={reqIndex} className="text-sm text-gray-600 flex items-center">
                            <div className="w-1.5 h-1.5 bg-[#2F3C7E] rounded-full mr-3"></div>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:ml-8 mt-6 lg:mt-0">
                    <button className="w-full lg:w-auto bg-[#2F3C7E] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#253366] transition-all duration-300 flex items-center justify-center space-x-2">
                      <span>Apply Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Apply for a Position
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Ready to join our team? Fill out the application form and we'll get back to you within 24 hours.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-[#2563EB]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Quick Response</h3>
                    <p className="text-gray-600">We review all applications within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-[#2563EB]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Personal Interview</h3>
                    <p className="text-gray-600">Meet our team and learn about the role</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#2563EB]/10 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-[#2563EB]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Start Your Journey</h3>
                    <p className="text-gray-600">Join our innovative team and grow your career</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
                      placeholder="+91 9876543210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Position Applied For *
                    </label>
                    <select
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
                    >
                      <option value="">Select a position</option>
                      <option value="Senior React Developer">Senior React Developer</option>
                      <option value="AI/ML Engineer">AI/ML Engineer</option>
                      <option value="Shopify Developer">Shopify Developer</option>
                      <option value="DevOps Engineer">DevOps Engineer</option>
                      <option value="Digital Marketing Specialist">Digital Marketing Specialist</option>
                      <option value="UI/UX Designer">UI/UX Designer</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Years of Experience *
                  </label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
                  >
                    <option value="">Select experience</option>
                    <option value="0-1 years">0-1 years</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5-8 years">5-8 years</option>
                    <option value="8+ years">8+ years</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Resume/CV *
                  </label>
                  <input
                    type="file"
                    name="resume"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Accepted formats: PDF, DOC, DOCX (Max 5MB)
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cover Letter
                  </label>
                  <textarea
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all resize-none"
                    placeholder="Tell us why you're interested in this position and what makes you a great fit..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-6 py-4 rounded-lg font-semibold hover:from-[#1D4ED8] hover:to-[#1E40AF] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg"
                >
                  <Send className="w-5 h-5" />
                  <span>Submit Application</span>
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Your application will be sent to contact@scalezix.com. We'll respond within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Questions About Working With Us?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Have questions about our culture, benefits, or open positions? We'd love to hear from you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:careers@scalezix.com"
              className="inline-flex items-center bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-[#1D4ED8] hover:to-[#1E40AF] transition-all duration-300 space-x-2"
            >
              <span>Contact HR</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="mailto:contact@scalezix.com"
              className="inline-flex items-center border-2 border-[#2563EB] text-[#2563EB] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#2563EB] hover:text-white transition-all duration-300 space-x-2"
            >
              <span>General Inquiry</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;