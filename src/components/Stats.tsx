import React, { useEffect, useRef, useState } from 'react';
import CountUp from 'react-countup';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    { number: 500, suffix: '+', label: 'Happy Clients', color: 'text-[#2F3C7E]' },
    { number: 500, suffix: '+', label: 'Projects Completed', color: 'text-green-600' },
    { number: 98, suffix: '%', label: 'Client Satisfaction', color: 'text-blue-600' },
    { number: 5, suffix: '+', label: 'Years Experience', color: 'text-purple-600' },
    { number: 24, suffix: '/7', label: 'Support Available', color: 'text-orange-600' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-gray-600">
            Trusted by businesses worldwide to deliver exceptional results
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="bg-gray-50 rounded-xl p-6 group-hover:bg-gradient-to-br group-hover:from-gray-50 group-hover:to-[#FBEAEB]/20 transition-all duration-300">
                <div className={`text-3xl sm:text-4xl font-bold mb-2 ${stat.color}`}>
                  {isVisible ? (
                    <CountUp
                      end={stat.number}
                      duration={2.5}
                      delay={index * 0.2}
                      suffix={stat.suffix}
                    />
                  ) : (
                    `0${stat.suffix}`
                  )}
                </div>
                <div className="text-sm sm:text-base text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;