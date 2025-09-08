import React from 'react';
import { useState } from 'react';
import { ExternalLink, Github, ArrowRight, Monitor, ShoppingCart, Brain, CheckCircle, X, Calendar, User, Globe } from 'lucide-react';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      title: 'TechStart E-commerce Platform',
      category: 'E-commerce',
      description: 'Complete Shopify store with custom features, payment integration, and inventory management system.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      technologies: ['Shopify', 'React', 'Node.js', 'Stripe'],
      icon: ShoppingCart,
      results: ['40% increase in conversions', '60% faster page load', '25% boost in sales'],
      client: 'TechStart Inc.',
      duration: '3 months',
      liveUrl: 'https://demo-ecommerce.scalezix.com',
      fullDescription: 'We developed a comprehensive e-commerce platform for TechStart Inc. using Shopify Plus with custom React components. The project included advanced inventory management, multi-payment gateway integration, and a custom admin dashboard. Our team implemented advanced SEO optimization and performance enhancements that resulted in significant improvements in conversion rates and user experience.',
      challenges: ['Complex inventory synchronization', 'Multi-currency support', 'Custom checkout flow'],
      solutions: ['Real-time inventory API', 'Shopify Markets integration', 'Custom Liquid templates']
    },
    {
      title: 'AI Customer Support Chatbot',
      category: 'AI Development',
      description: 'Intelligent chatbot with natural language processing for automated customer support.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      technologies: ['Python', 'OpenAI', 'React', 'Node.js'],
      icon: Brain,
      results: ['80% faster response time', '90% query resolution', '50% cost reduction'],
      client: 'Digital Solutions Ltd.',
      duration: '4 months',
      liveUrl: 'https://demo-chatbot.scalezix.com',
      fullDescription: 'Created an advanced AI-powered customer support system using OpenAI GPT-4 and custom NLP models. The chatbot handles complex customer queries, integrates with existing CRM systems, and provides 24/7 support. Features include sentiment analysis, automatic ticket creation, and seamless handoff to human agents when needed.',
      challenges: ['Natural language understanding', 'Context retention', 'CRM integration'],
      solutions: ['Custom training data', 'Session management', 'API middleware']
    },
    {
      title: 'Corporate Website Redesign',
      category: 'Web Development',
      description: 'Modern, responsive website with advanced animations and performance optimization.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      icon: Monitor,
      results: ['300% increase in traffic', '95% performance score', '45% longer session time'],
      client: 'Corporate Solutions Inc.',
      duration: '2 months',
      liveUrl: 'https://demo-corporate.scalezix.com',
      fullDescription: 'Complete redesign of a corporate website focusing on modern design principles, user experience, and performance optimization. Implemented advanced animations, interactive elements, and a content management system. The new design significantly improved user engagement and search engine rankings.',
      challenges: ['Legacy system migration', 'SEO preservation', 'Performance optimization'],
      solutions: ['Gradual migration strategy', 'URL mapping', 'Code splitting']
    },
    {
      title: 'Cloud Infrastructure Migration',
      category: 'Cloud Services',
      description: 'Complete AWS migration with auto-scaling, monitoring, and cost optimization.',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      icon: Monitor,
      results: ['70% cost reduction', '99.9% uptime', '50% faster deployment'],
      client: 'CloudTech Systems',
      duration: '6 months',
      liveUrl: 'https://demo-cloud.scalezix.com',
      fullDescription: 'Migrated legacy infrastructure to AWS cloud with containerization using Docker and Kubernetes. Implemented Infrastructure as Code using Terraform, set up CI/CD pipelines, and established comprehensive monitoring and alerting systems. The migration resulted in significant cost savings and improved system reliability.',
      challenges: ['Zero-downtime migration', 'Data synchronization', 'Security compliance'],
      solutions: ['Blue-green deployment', 'Database replication', 'AWS security best practices']
    },
    {
      title: 'Digital Marketing Campaign',
      category: 'Digital Marketing',
      description: 'Comprehensive SEO and PPC campaign with social media integration.',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      technologies: ['Google Ads', 'Facebook Ads', 'SEO Tools', 'Analytics'],
      icon: Monitor,
      results: ['200% increase in leads', '150% ROI improvement', '85% brand awareness boost'],
      client: 'Marketing Pro Agency',
      duration: '8 months',
      liveUrl: 'https://demo-marketing.scalezix.com',
      fullDescription: 'Executed a comprehensive digital marketing strategy including SEO optimization, PPC campaigns, social media marketing, and content creation. Developed custom landing pages, implemented conversion tracking, and created automated email marketing workflows. The campaign significantly increased brand visibility and lead generation.',
      challenges: ['Multi-channel attribution', 'Budget optimization', 'Content scaling'],
      solutions: ['Advanced analytics setup', 'AI-powered bidding', 'Content automation tools']
    },
    {
      title: 'Mobile App Development',
      category: 'Mobile Development',
      description: 'Cross-platform mobile application with real-time features and offline capabilities.',
      image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      technologies: ['React Native', 'Firebase', 'Redux', 'TypeScript'],
      icon: Monitor,
      results: ['100k+ downloads', '4.8 app store rating', '30% user retention'],
      client: 'MobileFirst Startup',
      duration: '5 months',
      liveUrl: 'https://demo-mobile.scalezix.com',
      fullDescription: 'Developed a cross-platform mobile application using React Native with real-time messaging, offline data synchronization, and push notifications. Integrated with Firebase for backend services and implemented Redux for state management. The app achieved high user ratings and significant download numbers.',
      challenges: ['Cross-platform compatibility', 'Offline functionality', 'Real-time synchronization'],
      solutions: ['Platform-specific optimizations', 'Local database caching', 'WebSocket implementation']
    }
  ];

  const categories = ['All', 'Web Development', 'E-commerce', 'AI Development', 'Cloud Services', 'Digital Marketing'];
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const openProjectModal = (project: any) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-[#2F3C7E] to-[#4F5ACD] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Our Portfolio
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Explore our successful projects and see how we've helped businesses scale
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#2F3C7E] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 bg-white/90 rounded-lg flex items-center justify-center">
                      <project.icon className="w-5 h-5 text-[#2F3C7E]" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-[#2F3C7E] bg-[#FBEAEB] px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Key Results:</h4>
                    <ul className="space-y-1">
                      {project.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="text-sm text-gray-600 flex items-center">
                          <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <button 
                      onClick={() => openProjectModal(project)}
                      className="flex items-center text-[#2563EB] font-medium hover:text-[#1D4ED8] transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-[#2F3C7E] transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-[#2F3C7E] transition-colors">
                        <Github className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Project Detail Modal */}
          {selectedProject && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] rounded-xl flex items-center justify-center">
                      <selectedProject.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedProject.title}</h2>
                      <p className="text-[#2563EB] font-semibold">{selectedProject.category}</p>
                    </div>
                  </div>
                  <button
                    onClick={closeProjectModal}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>

                <div className="p-6 space-y-8">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover rounded-xl"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <User className="w-6 h-6 text-[#2563EB] mx-auto mb-2" />
                      <h4 className="font-semibold text-gray-900">Client</h4>
                      <p className="text-gray-600">{selectedProject.client}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <Calendar className="w-6 h-6 text-[#2563EB] mx-auto mb-2" />
                      <h4 className="font-semibold text-gray-900">Duration</h4>
                      <p className="text-gray-600">{selectedProject.duration}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <Globe className="w-6 h-6 text-[#2563EB] mx-auto mb-2" />
                      <h4 className="font-semibold text-gray-900">Status</h4>
                      <p className="text-green-600 font-semibold">Live</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Overview</h3>
                    <p className="text-gray-600 leading-relaxed">{selectedProject.fullDescription}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Challenges</h3>
                      <ul className="space-y-2">
                        {selectedProject.challenges.map((challenge: string, index: number) => (
                          <li key={index} className="flex items-center text-gray-600">
                            <div className="w-2 h-2 bg-red-500 rounded-full mr-3 flex-shrink-0"></div>
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Our Solutions</h3>
                      <ul className="space-y-2">
                        {selectedProject.solutions.map((solution: string, index: number) => (
                          <li key={index} className="flex items-center text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                            {solution}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech: string, index: number) => (
                        <span key={index} className="px-3 py-1 bg-blue-50 text-[#2563EB] text-sm font-medium rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Results</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {selectedProject.results.map((result: string, index: number) => (
                        <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 text-center">
                          <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
                          <p className="text-gray-700 font-medium">{result}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-6 py-3 rounded-xl font-semibold hover:from-[#1D4ED8] hover:to-[#1E40AF] transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href="/contact"
                      onClick={closeProjectModal}
                      className="flex-1 border-2 border-[#2563EB] text-[#2563EB] px-6 py-3 rounded-xl font-semibold hover:bg-[#2563EB] hover:text-white transition-all duration-200 flex items-center justify-center space-x-2"
                    >
                      <span>Start Similar Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's discuss how we can help you achieve similar results
          </p>
          <a
            href="/contact"
            className="inline-flex items-center bg-[#2F3C7E] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#253366] transition-all duration-300 space-x-2"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;