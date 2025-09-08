import React from 'react';
import { useState } from 'react';
import { Calendar, User, ArrowRight, Clock, X, Share2, BookOpen, Tag } from 'lucide-react';

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState<any>(null);

  const blogPosts = [
    {
      title: 'The Future of AI in Business: Trends to Watch in 2025',
      excerpt: 'Explore the latest AI trends that are reshaping industries and discover how your business can leverage these technologies for competitive advantage.',
      fullContent: `
        <h2>Introduction</h2>
        <p>Artificial Intelligence is no longer a futuristic concept—it's here, and it's transforming businesses across every industry. As we move through 2025, several key AI trends are emerging that will define the next decade of business innovation.</p>
        
        <h2>Key AI Trends for 2025</h2>
        <h3>1. Generative AI Integration</h3>
        <p>Generative AI tools like ChatGPT, Claude, and custom AI models are becoming integral to business operations. Companies are using these tools for content creation, code generation, and customer service automation.</p>
        
        <h3>2. AI-Powered Decision Making</h3>
        <p>Businesses are leveraging AI for data-driven decision making, predictive analytics, and risk assessment. This trend is particularly strong in finance, healthcare, and retail sectors.</p>
        
        <h3>3. Autonomous Business Processes</h3>
        <p>From supply chain management to customer onboarding, AI is enabling fully autonomous business processes that require minimal human intervention.</p>
        
        <h2>Implementation Strategies</h2>
        <p>To successfully implement AI in your business, consider starting with pilot projects, investing in employee training, and partnering with experienced AI development companies like ScaleziX.</p>
        
        <h2>Conclusion</h2>
        <p>The future of AI in business is bright, and companies that embrace these technologies today will have a significant competitive advantage tomorrow.</p>
      `,
      author: 'Utkarsh Makwana',
      date: 'January 15, 2025',
      readTime: '8 min read',
      category: 'AI & Technology',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      featured: true,
      tags: ['AI', 'Business Strategy', 'Technology Trends', 'Innovation']
    },
    {
      title: 'Building Scalable E-commerce Platforms with Shopify Plus',
      excerpt: 'Learn how enterprise-level businesses can leverage Shopify Plus for scalable e-commerce solutions that grow with your business.',
      fullContent: `
        <h2>Why Shopify Plus?</h2>
        <p>Shopify Plus is the enterprise-level solution that powers some of the world's biggest brands. It offers advanced features, customization options, and scalability that regular Shopify plans can't match.</p>
        
        <h2>Key Features</h2>
        <ul>
          <li>Advanced automation with Shopify Flow</li>
          <li>Custom checkout experiences</li>
          <li>Multi-channel selling capabilities</li>
          <li>Advanced analytics and reporting</li>
        </ul>
        
        <h2>Implementation Best Practices</h2>
        <p>When building on Shopify Plus, focus on performance optimization, mobile-first design, and seamless integrations with your existing business systems.</p>
      `,
      author: 'Harsh Kuhikar',
      date: 'January 12, 2025',
      readTime: '6 min read',
      category: 'E-commerce',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      tags: ['Shopify', 'E-commerce', 'Web Development', 'Scalability']
    },
    {
      title: 'Cloud Migration Best Practices: AWS vs Azure vs Google Cloud',
      excerpt: 'A comprehensive guide to choosing the right cloud platform and executing a successful migration strategy for your business.',
      fullContent: `
        <h2>Choosing the Right Cloud Platform</h2>
        <p>The choice between AWS, Azure, and Google Cloud depends on your specific business needs, existing infrastructure, and long-term goals.</p>
        
        <h2>AWS: The Market Leader</h2>
        <p>AWS offers the most comprehensive set of services and has the largest market share. It's ideal for businesses that need extensive service options and global reach.</p>
        
        <h2>Microsoft Azure: Enterprise Integration</h2>
        <p>Azure excels in enterprise environments, especially for businesses already using Microsoft products. It offers seamless integration with existing Microsoft infrastructure.</p>
        
        <h2>Google Cloud: AI and Analytics</h2>
        <p>Google Cloud Platform is the best choice for businesses focused on AI, machine learning, and big data analytics.</p>
      `,
      author: 'Om Jani',
      date: 'January 10, 2025',
      readTime: '10 min read',
      category: 'Cloud Computing',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      tags: ['Cloud Computing', 'AWS', 'Azure', 'Migration']
    },
    {
      title: 'Maximizing ROI with Digital Marketing Automation',
      excerpt: 'Discover how marketing automation can streamline your campaigns, improve lead quality, and significantly boost your return on investment.',
      author: 'Utkarsh Makwana',
      date: 'January 8, 2025',
      readTime: '7 min read',
      category: 'Digital Marketing',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    },
    {
      title: 'Web Performance Optimization: Core Web Vitals Guide',
      excerpt: 'Master the art of web performance optimization and learn how to achieve perfect Core Web Vitals scores for better SEO and user experience.',
      author: 'Harsh Kuhikar',
      date: 'January 5, 2025',
      readTime: '9 min read',
      category: 'Web Development',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    },
    {
      title: 'Implementing ChatGPT in Your Business Workflow',
      excerpt: 'Step-by-step guide to integrating AI chatbots and automation tools to streamline operations and improve customer service.',
      author: 'Om Jani',
      date: 'January 3, 2025',
      readTime: '5 min read',
      category: 'AI & Technology',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
    }
  ];

  const categories = ['All', 'AI & Technology', 'Web Development', 'E-commerce', 'Cloud Computing', 'Digital Marketing'];
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const openBlogModal = (post: any) => {
    setSelectedPost(post);
    document.body.style.overflow = 'hidden';
  };

  const closeBlogModal = () => {
    setSelectedPost(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="pt-16">
      <section className="py-20 bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#1E40AF] text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 relative z-10">
            Our Blog
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto relative z-10">
            Insights, tutorials, and industry trends from our technology experts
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
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <article
                key={index}
                className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden border border-gray-100 ${
                  post.featured ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                      post.featured ? 'h-64' : 'h-48'
                    }`}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-4 py-2 rounded-full text-xs font-semibold shadow-lg">
                      {post.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-6">
                  <h2 className={`font-bold text-gray-900 mb-3 group-hover:text-[#2563EB] transition-colors ${
                    post.featured ? 'text-2xl' : 'text-xl'
                  }`}>
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {post.excerpt}
                  </p>

                  {post.tags && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag: string, tagIndex: number) => (
                        <span key={tagIndex} className="px-2 py-1 bg-blue-50 text-[#2563EB] text-xs font-medium rounded-lg">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {post.date}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>

                  <button 
                    onClick={() => openBlogModal(post)}
                    className="group flex items-center text-[#2563EB] font-semibold hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-100 p-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] rounded-xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 line-clamp-1">{selectedPost.title}</h2>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {selectedPost.author}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {selectedPost.date}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Share2 className="w-5 h-5 text-gray-500" />
                </button>
                <button
                  onClick={closeBlogModal}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-64 object-cover rounded-xl mb-6"
              />
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <span className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {selectedPost.category}
                  </span>
                  <span className="flex items-center text-gray-500 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {selectedPost.readTime}
                  </span>
                </div>
              </div>

              {selectedPost.tags && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedPost.tags.map((tag: string, index: number) => (
                    <span key={index} className="flex items-center px-3 py-1 bg-blue-50 text-[#2563EB] text-sm font-medium rounded-lg">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div 
                className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-[#2563EB] prose-strong:text-gray-900 prose-ul:text-gray-700"
                dangerouslySetInnerHTML={{ __html: selectedPost.fullContent }}
              />
            </div>
          </div>
        </div>
      )}

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Get the latest insights and updates delivered to your inbox
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F3C7E] focus:border-transparent transition-all"
            />
            <button className="bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white px-6 py-3 rounded-xl font-semibold hover:from-[#1D4ED8] hover:to-[#1E40AF] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg">
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Blog;