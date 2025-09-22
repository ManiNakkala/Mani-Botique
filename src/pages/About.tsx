import React from 'react';
import { Heart, Award, Users, Sparkles, Target, Eye } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div 
          className="absolute inset-0 bg-gradient-to-r from-rose-gold-600/90 to-gold-500/90"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-serif">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl leading-relaxed">
            Crafting elegant blouses with love, tradition, and modern innovation since 2014
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-serif">
                The Journey of Mani Botique
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                What started as a passion for traditional embroidery has blossomed into 
                Mani Botique, a destination for women seeking elegant blouses that celebrate 
                both heritage and contemporary style.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Founded by master craftsperson Mani, our boutique has been dedicated to 
                preserving the art of maggam work while embracing modern techniques like 
                computer embroidery to create pieces that are both timeless and current.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every blouse that leaves our atelier is a testament to our commitment to 
                quality, craftsmanship, and the belief that every woman deserves to feel 
                beautiful and confident in what she wears.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg"
                alt="Our Story"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold text-rose-gold-600">10+</div>
                  <div className="text-sm text-gray-600">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="text-center lg:text-left">
              <div className="bg-rose-gold-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto lg:mx-0">
                <Target className="w-8 h-8 text-rose-gold-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6 font-serif">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To empower women with beautifully crafted blouses that honor traditional 
                artistry while embracing contemporary elegance. We strive to make every 
                woman feel confident, graceful, and uniquely beautiful through our creations.
              </p>
            </div>
            <div className="text-center lg:text-left">
              <div className="bg-peach-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto lg:mx-0">
                <Eye className="w-8 h-8 text-rose-gold-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6 font-serif">Our Vision</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To become the leading destination for premium blouses and traditional wear, 
                known for exceptional quality, innovative designs, and personalized service 
                that celebrates the diverse beauty of every woman.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-serif">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do, from design to delivery
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-rose-gold-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-rose-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Passion</h3>
              <p className="text-gray-600">
                We pour our heart into every stitch, creating pieces with genuine love and dedication.
              </p>
            </div>
            
            <div className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-peach-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-rose-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Quality</h3>
              <p className="text-gray-600">
                Uncompromising standards in fabric selection, craftsmanship, and finishing touches.
              </p>
            </div>
            
            <div className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gold-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-rose-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Customer First</h3>
              <p className="text-gray-600">
                Your satisfaction and happiness are our top priorities in every interaction.
              </p>
            </div>
            
            <div className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="bg-cream-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-rose-gold-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Innovation</h3>
              <p className="text-gray-600">
                Blending traditional techniques with modern technology and contemporary designs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-serif">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The talented individuals who bring your dream blouses to life
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-cream-50 rounded-3xl p-8">
              <img
                src="https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg"
                alt="Mani - Founder"
                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Nakkala Lakshmi</h3>
              <p className="text-rose-gold-600 font-medium mb-4">Founder & Master Designer</p>
              <p className="text-gray-600">
                With over 15 years of experience in traditional embroidery, Mani leads our 
                design team with passion and expertise.
              </p>
            </div>
            
            <div className="text-center bg-cream-50 rounded-3xl p-8">
              <img
                src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg"
                alt="Priya - Head of Production"
                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Nakkala Sivaram</h3>
              <p className="text-rose-gold-600 font-medium mb-4">Head of Production</p>
              <p className="text-gray-600">
                Nakkala Sivaram ensures every piece meets our quality standards and manages our 
                skilled team of craftspeople.
              </p>
            </div>
            
            <div className="text-center bg-cream-50 rounded-3xl p-8">
              <img
                src="https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg"
                alt="Radhika - Style Consultant"
                className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Nakkala Laskmi</h3>
              <p className="text-rose-gold-600 font-medium mb-4">Style Consultant</p>
              <p className="text-gray-600">
                Laskshmi helps our customers choose the perfect styles and provides 
                personalized fashion advice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gradient-to-r from-rose-gold-600 to-gold-500 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">5000+</div>
              <div className="text-lg opacity-90">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">10+</div>
              <div className="text-lg opacity-90">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">1000+</div>
              <div className="text-lg opacity-90">Designs Created</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">4.9</div>
              <div className="text-lg opacity-90">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-serif">
            Join Our Journey
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Become part of our growing family of satisfied customers who trust us 
            to create their perfect blouses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/products"
              className="bg-rose-gold-600 hover:bg-rose-gold-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Shop Our Collection
            </a>
            <a
              href="/contact"
              className="border-2 border-rose-gold-600 text-rose-gold-600 hover:bg-rose-gold-50 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;