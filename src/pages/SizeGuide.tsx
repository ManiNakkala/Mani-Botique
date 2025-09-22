import React, { useState } from 'react';
import { Ruler, AlertCircle, CheckCircle, MessageCircle } from 'lucide-react';

const SizeGuide = () => {
  const [selectedSize, setSelectedSize] = useState('');
  
  const sizeChart = [
    { size: 'XS', bust: '32-34', waist: '26-28', hips: '36-38' },
    { size: 'S', bust: '34-36', waist: '28-30', hips: '38-40' },
    { size: 'M', bust: '36-38', waist: '30-32', hips: '40-42' },
    { size: 'L', bust: '38-40', waist: '32-34', hips: '42-44' },
    { size: 'XL', bust: '40-42', waist: '34-36', hips: '44-46' },
    { size: 'XXL', bust: '42-44', waist: '36-38', hips: '46-48' }
  ];

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-rose-gold-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Ruler className="w-10 h-10 text-rose-gold-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 font-serif">
            Size Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find your perfect fit with our comprehensive size guide and measurement tips
          </p>
        </div>

        {/* Size Chart */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 font-serif">
            Standard Size Chart
          </h2>
          <p className="text-gray-600 mb-6">
            All measurements are in inches. If you're between sizes, we recommend choosing the larger size.
          </p>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-rose-gold-200">
                  <th className="py-4 px-6 text-rose-gold-600 font-semibold text-lg">Size</th>
                  <th className="py-4 px-6 text-rose-gold-600 font-semibold text-lg">Bust</th>
                  <th className="py-4 px-6 text-rose-gold-600 font-semibold text-lg">Waist</th>
                  <th className="py-4 px-6 text-rose-gold-600 font-semibold text-lg">Hips</th>
                </tr>
              </thead>
              <tbody>
                {sizeChart.map((row, index) => (
                  <tr 
                    key={row.size} 
                    className={`border-b border-gray-100 hover:bg-rose-gold-50 transition-colors cursor-pointer ${
                      selectedSize === row.size ? 'bg-rose-gold-50' : ''
                    }`}
                    onClick={() => setSelectedSize(selectedSize === row.size ? '' : row.size)}
                  >
                    <td className="py-4 px-6 font-bold text-gray-800">{row.size}</td>
                    <td className="py-4 px-6 text-gray-600">{row.bust}"</td>
                    <td className="py-4 px-6 text-gray-600">{row.waist}"</td>
                    <td className="py-4 px-6 text-gray-600">{row.hips}"</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {selectedSize && (
            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="text-green-700 font-medium">
                  Size {selectedSize} selected: Perfect for the measurements shown above.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* How to Measure */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 font-serif">
            How to Take Your Measurements
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <img
                src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg"
                alt="Measurement Guide"
                className="w-full h-64 object-cover rounded-2xl"
              />
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">1. Bust Measurement</h3>
                <p className="text-gray-600">
                  Wrap the measuring tape around the fullest part of your bust, 
                  keeping the tape level and snug but not tight.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">2. Waist Measurement</h3>
                <p className="text-gray-600">
                  Measure around your natural waistline, which is typically the 
                  narrowest part of your torso, about 1-2 inches above your navel.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">3. Hip Measurement</h3>
                <p className="text-gray-600">
                  Measure around the fullest part of your hips, typically about 
                  8 inches below your natural waistline.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-200">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Pro Tips for Accurate Measurements</h4>
                <ul className="text-blue-700 space-y-1 text-sm">
                  <li>• Use a soft measuring tape for best results</li>
                  <li>• Have someone help you measure for accuracy</li>
                  <li>• Stand straight with arms at your sides</li>
                  <li>• Take measurements over light, fitted clothing</li>
                  <li>• Don't pull the tape too tight - it should be snug but comfortable</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Special Measurements for Blouses */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 font-serif">
            Additional Measurements for Perfect Fit
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Shoulder Width</h3>
                <p className="text-gray-600">
                  Measure from the edge of one shoulder to the other across your back.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Arm Length</h3>
                <p className="text-gray-600">
                  Measure from your shoulder point to your wrist with your arm slightly bent.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Blouse Length</h3>
                <p className="text-gray-600">
                  Measure from your shoulder to where you want the blouse to end.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Neck Circumference</h3>
                <p className="text-gray-600">
                  Measure around the base of your neck where the collar would sit.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Armhole</h3>
                <p className="text-gray-600">
                  Measure around your upper arm at the fullest part near the armpit.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Back Width</h3>
                <p className="text-gray-600">
                  Measure across your back from armpit to armpit.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Custom Fitting Service */}
        <div className="bg-gradient-to-r from-rose-gold-600 to-gold-500 rounded-3xl shadow-xl p-8 text-white">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 font-serif">
              Need Help with Sizing?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Our expert stylists are here to help you find the perfect fit
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <h3 className="font-bold text-lg mb-2">WhatsApp Consultation</h3>
                <p className="opacity-90">Get instant help via WhatsApp chat</p>
              </div>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <Ruler className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <h3 className="font-bold text-lg mb-2">Video Measuring</h3>
                <p className="opacity-90">Schedule a video call for guidance</p>
              </div>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <h3 className="font-bold text-lg mb-2">Perfect Fit Guarantee</h3>
                <p className="opacity-90">Free alterations if needed</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919876543210"
                className="bg-white text-rose-gold-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href="/contact"
                className="bg-transparent border-2 border-white hover:bg-white/10 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
              >
                Schedule Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeGuide;