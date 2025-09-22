import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Award, ShoppingBag } from 'lucide-react';

const Home = () => {
  const categories = [
    {
      name: 'Blouses',
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      href: '/products/blouses',
      description: 'Elegant & Traditional'
    },
    {
      name: 'Maggam Works',
      image: 'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
      href: '/products/maggam-works',
      description: 'Handcrafted Excellence'
    },
    {
      name: 'Designer Dresses',
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      href: '/products/designer-dresses',
      description: 'Contemporary Style'
    },
    {
      name: 'Custom Orders',
      image: 'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
      href: '/products/custom-orders',
      description: 'Tailored for You'
    }
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, number: '5000+', label: 'Happy Customers' },
    { icon: <Award className="w-8 h-8" />, number: '10+', label: 'Years Experience' },
    { icon: <ShoppingBag className="w-8 h-8" />, number: '1000+', label: 'Products Delivered' },
    { icon: <Star className="w-8 h-8" />, number: '4.9', label: 'Customer Rating' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-r from-peach-100 to-rose-gold-100"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-serif leading-tight">
            Graceful Blouses,<br />
            <span className="text-gold-300">Crafted with Love</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Discover exquisite maggam works, designer dresses, and custom creations 
            that celebrate your unique style
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Shop Collection
            </Link>
            <Link
              to="/products/custom-orders"
              className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 backdrop-blur-sm border border-white/20"
            >
              Custom Order
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-serif">
            Our Collections
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our carefully curated collections of traditional and contemporary women's fashion
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={category.href}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="aspect-w-4 aspect-h-5 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                <p className="text-sm opacity-90">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-peach-50 to-rose-gold-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4 text-rose-gold-600">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-serif">
            Why Choose Mani Botique?
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-peach-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-rose-gold-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Premium Quality</h3>
            <p className="text-gray-600 leading-relaxed">
              Each piece is crafted with meticulous attention to detail using the finest fabrics and traditional techniques.
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-peach-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-rose-gold-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Custom Tailoring</h3>
            <p className="text-gray-600 leading-relaxed">
              Get perfectly fitted garments tailored to your measurements and personal style preferences.
            </p>
          </div>
          
          <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-peach-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-rose-gold-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Fast Delivery</h3>
            <p className="text-gray-600 leading-relaxed">
              Quick and secure delivery with cash on delivery option and easy returns within 7 days.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-rose-gold-600 to-gold-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">
            Ready to Find Your Perfect Blouse?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Browse our exclusive collection or get a custom piece designed just for you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-white text-rose-gold-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Browse Collection
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-rose-gold-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;