import React from 'react';
import { Check, ArrowRight, Star, Sparkles, Crown, Zap } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      icon: Zap,
      pages: '1 – 3 Pages',
      priceRange: '₹15,000 – ₹25,000',
      popular: false,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
      features: [
        'Fully Responsive Design (Desktop + Mobile)',
        'Fast Loading Speed Optimization',
        'Basic SEO Setup (Meta Tags, Keywords, Alt Text)',
        'Contact/Inquiry Form Integration',
        '1 Free Revision',
        'Social Media Links Integration',
        'Basic Animations & Hover Effects',
        'Deployment/Hosting Guidance'
      ]
    },
    {
      name: 'Intermediate',
      icon: Sparkles,
      pages: '5 – 10 Pages',
      priceRange: '₹25,000 – ₹50,000',
      popular: true,
      color: 'from-[#2563EB] to-[#1D4ED8]',
      bgColor: 'from-blue-50 to-indigo-50',
      features: [
        'Everything in Basic',
        'Multi-Page Dynamic Sections (About, Services, Gallery, Blog, etc.)',
        'Advanced On-Page SEO',
        'WhatsApp Chat Integration',
        'Image & Video Gallery',
        'Standard Animations (Fade/Slide Effects)',
        'Google Maps Integration',
        '3 Free Revisions',
        'Free SSL Setup Assistance'
      ]
    },
    {
      name: 'Premium',
      icon: Crown,
      pages: '10+ Pages (Custom)',
      priceRange: '₹50,000+',
      popular: false,
      color: 'from-purple-600 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50',
      features: [
        'Everything in Intermediate',
        'Premium UI/UX Design (Custom Animations, Parallax, Lottie)',
        'Custom Admin Panel (Optional)',
        'Payment Gateway / E-Commerce Integration',
        'Blog/Content Management System',
        'Speed & Security Optimization',
        'Priority Support & Maintenance',
        '5 Free Revisions'
      ]
    }
  ];

  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#1E40AF] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 relative z-10">
            Pricing Plans
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto relative z-10">
            Choose the perfect plan for your business needs. All plans include professional design and development.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl shadow-xl border-2 transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 group ${
                  plan.popular 
                    ? `border-transparent bg-gradient-to-br ${plan.bgColor} ring-4 ring-blue-200/50 scale-105` 
                    : `border-gray-200 hover:border-blue-300 bg-gradient-to-br ${plan.bgColor}`
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10">
                    <div className={`bg-gradient-to-r ${plan.color} text-white px-6 py-2 rounded-full text-sm font-bold flex items-center space-x-2 shadow-lg`}>
                      <Star className="w-4 h-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                <div className="p-8 relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
                  
                  <div className="text-center mb-8">
                    <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <plan.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-gray-600 mb-4 font-medium">
                      {plan.pages}
                    </p>
                    <div className={`text-3xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent mb-2`}>
                      {plan.priceRange}
                    </div>
                    <p className="text-sm text-gray-500 font-medium">
                      One-time payment
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                            <Check className="w-3 h-3 text-green-600" />
                          </div>
                        </div>
                        <span className="text-gray-700 text-sm leading-relaxed font-medium">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                    plan.popular
                      ? `bg-gradient-to-r ${plan.color} text-white hover:shadow-2xl`
                      : `bg-gradient-to-r ${plan.color} text-white hover:shadow-2xl`
                  }`}>
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Custom Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Need something unique? We create tailored solutions for your specific requirements
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Enterprise & Custom Projects
                </h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Complex web applications & platforms</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Enterprise-level e-commerce solutions</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Custom AI & machine learning solutions</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Cloud infrastructure & DevOps</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Mobile app development</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Digital transformation consulting</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  Let's Discuss Your Project
                </h4>
                <p className="text-gray-600 mb-6">
                  Every project is unique. Get a personalized quote based on your specific requirements and timeline.
                </p>
                <a
                  href="mailto:contact@scalezix.com"
                  className="inline-flex items-center bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-[#1D4ED8] hover:to-[#1E40AF] transition-all duration-300 space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <span>Contact for Pricing</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Have specific requirements? Let's discuss a custom package tailored to your business needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@scalezix.com"
              className="inline-flex items-center bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-[#1D4ED8] hover:to-[#1E40AF] transition-all duration-300 space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>Contact Sales</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="tel:+918200010241"
              className="inline-flex items-center border-2 border-[#2563EB] text-[#2563EB] px-8 py-4 rounded-xl text-lg font-semibold hover:bg-[#2563EB] hover:text-white transition-all duration-300 space-x-2"
            >
              <span>Call Now</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;