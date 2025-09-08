import React from 'react';

const Partners = () => {
  const partners = [
    'AWS', 'Google Cloud', 'Microsoft Azure', 'Shopify', 'Meta Business', 'OpenAI',
    'MongoDB', 'Stripe', 'Razorpay', 'DigitalOcean', 'Vercel', 'Cloudflare'
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted Technology Partners
          </h2>
          <p className="text-xl text-gray-600">
            We work with industry-leading platforms to deliver the best solutions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group flex items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex flex-col items-center">
                <div className="w-16 h-10 bg-gray-200 rounded-lg mb-2 flex items-center justify-center group-hover:bg-[#FBEAEB]/30 transition-colors">
                  <span className="text-xs font-semibold text-gray-600 text-center px-1">
                    {partner}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;