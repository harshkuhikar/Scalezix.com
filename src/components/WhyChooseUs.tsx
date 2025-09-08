import React from 'react';
import { Users, Clock, Cog, CheckCircle } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Users,
      title: 'Expert Development Team',
      description: 'Highly skilled developers with years of experience in cutting-edge technologies'
    },
    {
      icon: Clock,
      title: '24/7 Customer Support',
      description: 'Round-the-clock support to ensure your business never stops running'
    },
    {
      icon: Cog,
      title: 'Agile Development Process',
      description: 'Flexible and iterative approach ensuring quick delivery and adaptability'
    },
    {
      icon: CheckCircle,
      title: 'Quality Assurance Testing',
      description: 'Rigorous testing protocols to deliver bug-free, high-performance solutions'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose ScaleziX?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine technical expertise with business understanding to deliver solutions that drive growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#2F3C7E] to-[#4F5ACD] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;