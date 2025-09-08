import React from 'react';
import { useState } from 'react';
import { ArrowRight, Monitor, ShoppingCart, Cloud, Brain, Bot, TrendingUp, CheckCircle, X, Clock, Shield, Star } from 'lucide-react';

const Services = () => {
  const [selectedService, setSelectedService] = useState<any>(null);

  const services = [
    {
      icon: Monitor,
      title: 'Web Development',
      description: 'Custom websites & applications built with modern technologies',
      features: ['Responsive Design', 'Performance Optimization', 'SEO Integration', 'Modern Frameworks'],
      price: 'Starting from ₹25,000',
      detailedDescription: 'We create stunning, high-performance websites and web applications using the latest technologies. Our development process ensures your website is fast, secure, and optimized for search engines.',
      technologies: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
      deliverables: ['Fully responsive website', 'Admin dashboard', 'SEO optimization', 'Performance optimization', '3 months support'],
      timeline: '2-4 weeks',
      testimonial: 'ScaleziX delivered exactly what we needed. Our website performance improved by 300%!'
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce Solutions',
      description: 'Shopify & custom platforms for online business growth',
      features: ['Shopify Development', 'Payment Integration', 'Inventory Management', 'Analytics'],
      price: 'Starting from ₹40,000',
      detailedDescription: 'Build powerful e-commerce platforms that drive sales and provide exceptional user experiences. We specialize in Shopify development and custom e-commerce solutions.',
      technologies: ['Shopify', 'Shopify Plus', 'React', 'Node.js', 'Stripe', 'PayPal'],
      deliverables: ['Complete e-commerce store', 'Payment gateway integration', 'Inventory management', 'Analytics dashboard', 'Mobile app (optional)'],
      timeline: '3-6 weeks',
      testimonial: 'Our online sales increased by 250% after ScaleziX redesigned our e-commerce platform!'
    },
    {
      icon: Cloud,
      title: 'Cloud Services',
      description: 'AWS cloud migration & infrastructure management',
      features: ['Cloud Migration', 'Infrastructure Setup', 'DevOps', 'Monitoring'],
      price: 'Starting from ₹30,000',
      detailedDescription: 'Migrate your applications to the cloud and optimize your infrastructure for scalability, security, and cost-effectiveness. We provide end-to-end cloud solutions.',
      technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
      deliverables: ['Cloud architecture design', 'Migration strategy', 'Infrastructure setup', 'Monitoring & alerts', 'Cost optimization'],
      timeline: '2-8 weeks',
      testimonial: 'ScaleziX reduced our infrastructure costs by 60% while improving performance!'
    },
    {
      icon: Brain,
      title: 'AI Consulting',
      description: 'Identify opportunities & implement AI solutions',
      features: ['AI Strategy', 'Process Automation', 'Data Analysis', 'ROI Assessment'],
      price: 'Starting from ₹50,000',
      detailedDescription: 'Discover how AI can transform your business processes and drive growth. We help you identify opportunities and implement practical AI solutions that deliver real ROI.',
      technologies: ['Python', 'TensorFlow', 'OpenAI', 'Machine Learning', 'Data Analytics', 'Process Automation'],
      deliverables: ['AI strategy document', 'ROI analysis', 'Proof of concept', 'Implementation roadmap', 'Training & support'],
      timeline: '4-8 weeks',
      testimonial: 'The AI solutions from ScaleziX automated 70% of our manual processes!'
    },
    {
      icon: Bot,
      title: 'AI Development',
      description: 'Chatbots, ML models, and intelligent automation',
      features: ['Custom Chatbots', 'Machine Learning', 'Natural Language Processing', 'Computer Vision'],
      price: 'Starting from ₹60,000',
      detailedDescription: 'Build intelligent applications that can understand, learn, and automate complex tasks. From chatbots to computer vision, we create AI solutions that work.',
      technologies: ['Python', 'OpenAI GPT', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision'],
      deliverables: ['Custom AI application', 'Training data preparation', 'Model optimization', 'API integration', 'Ongoing maintenance'],
      timeline: '6-12 weeks',
      testimonial: 'Our AI chatbot handles 90% of customer queries automatically. Amazing work!'
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'SEO, PPC, and social media marketing strategies',
      features: ['Search Engine Optimization', 'Pay-Per-Click Advertising', 'Social Media Marketing', 'Content Strategy'],
      price: 'Starting from ₹20,000',
      detailedDescription: 'Grow your online presence and drive qualified traffic to your business. Our digital marketing strategies are data-driven and focused on delivering measurable results.',
      technologies: ['Google Ads', 'Facebook Ads', 'SEO Tools', 'Analytics', 'Social Media Platforms', 'Content Management'],
      deliverables: ['Marketing strategy', 'Campaign setup', 'Content creation', 'Performance reports', 'Ongoing optimization'],
      timeline: '2-4 weeks setup + ongoing',
      testimonial: 'ScaleziX increased our website traffic by 400% and leads by 300%!'
    }
  ];

  const openServiceModal = (service: any) => {
    setSelectedService(service);
    document.body.style.overflow = 'hidden';
  };

  const closeServiceModal = () => {
    setSelectedService(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology solutions to accelerate your business growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:border-[#2F3C7E]/20"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#2F3C7E] to-[#4F5ACD] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#2F3C7E] transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-sm text-gray-500 flex items-center">
                    <div className="w-1.5 h-1.5 bg-[#2F3C7E] rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mb-6">
                <span className="text-lg font-bold text-[#2563EB]">{service.price}</span>
              </div>

              <button 
                onClick={() => openServiceModal(service)}
                className="group flex items-center text-[#2563EB] font-medium hover:text-[#1D4ED8] transition-colors"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Service Detail Modal */}
        {selectedService && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] rounded-xl flex items-center justify-center">
                    <selectedService.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedService.title}</h2>
                    <p className="text-[#2563EB] font-semibold">{selectedService.price}</p>
                  </div>
                </div>
                <button
                  onClick={closeServiceModal}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <div className="p-6 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Overview</h3>
                  <p className="text-gray-600 leading-relaxed">{selectedService.detailedDescription}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-[#2563EB]" />
                      Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedService.technologies.map((tech: string, index: number) => (
                        <span key={index} className="px-3 py-1 bg-blue-50 text-[#2563EB] text-sm font-medium rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-[#2563EB]" />
                      Timeline
                    </h3>
                    <p className="text-gray-600 font-medium">{selectedService.timeline}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2 text-[#2563EB]" />
                    What You'll Get
                  </h3>
                  <ul className="space-y-2">
                    {selectedService.deliverables.map((item: string, index: number) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <Star className="w-5 h-5 mr-2 text-yellow-500" />
                    Client Testimonial
                  </h3>
                  <p className="text-gray-700 italic">"{selectedService.testimonial}"</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="/contact"
                    onClick={closeServiceModal}
                    className="flex-1 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-6 py-3 rounded-xl font-semibold hover:from-[#1D4ED8] hover:to-[#1E40AF] transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="/pricing"
                    onClick={closeServiceModal}
                    className="flex-1 border-2 border-[#2563EB] text-[#2563EB] px-6 py-3 rounded-xl font-semibold hover:bg-[#2563EB] hover:text-white transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <span>View Pricing</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;