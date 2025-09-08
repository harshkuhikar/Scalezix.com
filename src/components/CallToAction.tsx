import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#4A90E2] to-[#357ABD] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-300/10 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Scale Your Business?
          </h2>
          
          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Let's discuss how we can help you achieve your goals with our innovative technology solutions. 
            Get a free consultation and project estimate today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              to="/contact"
              className="group bg-white text-[#4A90E2] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>Get Started Today</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link
              to="/portfolio"
              className="group border-2 border-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm"
            >
              <MessageCircle className="w-5 h-5" />
              <span>View Our Work</span>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-blue-200">
            <a 
              href="mailto:hello@scalezix.com"
              className="hover:text-white transition-colors flex items-center space-x-2"
            >
              <span>✉️</span>
              <span>hello@scalezix.com</span>
            </a>
            <a 
              href="tel:+918200010241"
              className="hover:text-white transition-colors flex items-center space-x-2"
            >
              <span>📞</span>
              <span>+91 8200010241</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;