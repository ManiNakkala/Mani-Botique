import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'The Art of Maggam Work: A Traditional Craft That Never Goes Out of Style',
      excerpt: 'Discover the intricate beauty of maggam work embroidery and how this traditional craft continues to enchant modern fashion enthusiasts.',
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      author: 'Mani Designer',
      date: '2024-01-15',
      category: 'Traditional Craft',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Choosing the Perfect Blouse for Your Body Type',
      excerpt: 'Learn how to select blouses that flatter your figure and enhance your natural beauty with our comprehensive style guide.',
      image: 'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
      author: 'Style Expert',
      date: '2024-01-10',
      category: 'Style Guide',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Wedding Blouse Trends 2024: What Brides Are Choosing',
      excerpt: 'Explore the latest bridal blouse trends that are making waves in 2024, from contemporary cuts to traditional embellishments.',
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      author: 'Bridal Designer',
      date: '2024-01-05',
      category: 'Bridal Fashion',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Caring for Your Embroidered Blouses: A Complete Guide',
      excerpt: 'Keep your precious embroidered blouses looking beautiful for years with our expert care and maintenance tips.',
      image: 'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
      author: 'Care Specialist',
      date: '2024-01-01',
      category: 'Care Tips',
      readTime: '4 min read'
    },
    {
      id: 5,
      title: 'Custom vs Ready-Made: Which Blouse Should You Choose?',
      excerpt: 'Understand the pros and cons of custom-made versus ready-to-wear blouses to make the best choice for your needs.',
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      author: 'Fashion Consultant',
      date: '2023-12-28',
      category: 'Fashion Advice',
      readTime: '5 min read'
    },
    {
      id: 6,
      title: 'The Evolution of Computer Embroidery in Fashion',
      excerpt: 'Discover how modern technology has revolutionized embroidery work while maintaining the essence of traditional craftsmanship.',
      image: 'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
      author: 'Tech Fashion Writer',
      date: '2023-12-25',
      category: 'Technology',
      readTime: '8 min read'
    }
  ];

  const categories = ['All', 'Traditional Craft', 'Style Guide', 'Bridal Fashion', 'Care Tips', 'Fashion Advice', 'Technology'];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 font-serif">
            Style Blog & Fashion Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the latest trends, styling tips, and insights into the world of traditional and contemporary fashion
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-rose-gold-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-rose-gold-50 hover:text-rose-gold-600 shadow-sm'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-full">
                <img
                  src={filteredPosts[0]?.image}
                  alt={filteredPosts[0]?.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-rose-gold-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-peach-100 text-rose-gold-700 px-3 py-1 rounded-full text-sm font-medium">
                    {filteredPosts[0]?.category}
                  </span>
                  <span className="text-gray-500 text-sm">{filteredPosts[0]?.readTime}</span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4 font-serif">
                  {filteredPosts[0]?.title}
                </h2>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  {filteredPosts[0]?.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">{filteredPosts[0]?.author}</span>
                    <Calendar className="w-5 h-5 text-gray-400 ml-4" />
                    <span className="text-gray-600">
                      {new Date(filteredPosts[0]?.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <button className="flex items-center space-x-2 text-rose-gold-600 hover:text-rose-gold-700 font-medium">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.slice(1).map((post) => (
            <article key={post.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden">
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-rose-gold-700 px-3 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center space-x-4 mb-3 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-3 font-serif line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <button className="flex items-center space-x-2 text-rose-gold-600 hover:text-rose-gold-700 font-medium transition-colors">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-16 bg-gradient-to-r from-rose-gold-600 to-gold-500 rounded-3xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif">
            Stay Updated with Latest Trends
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get fashion tips, style guides, and exclusive offers delivered to your inbox
          </p>
          <div className="max-w-md mx-auto flex space-x-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-gray-800 focus:outline-none focus:ring-4 focus:ring-white/30"
            />
            <button className="bg-white text-rose-gold-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;