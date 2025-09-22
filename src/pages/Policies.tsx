import React, { useState } from 'react';
import { Truck, RotateCcw, Shield, FileText, CheckCircle, AlertTriangle } from 'lucide-react';

const Policies = () => {
  const [activePolicy, setActivePolicy] = useState('shipping');

  const policies = {
    shipping: {
      title: 'Shipping & Delivery Policy',
      icon: <Truck className="w-6 h-6" />,
      content: {
        overview: 'We strive to deliver your beautiful blouses as quickly and safely as possible.',
        sections: [
          {
            title: 'Delivery Timeline',
            content: [
              'Ready-to-ship items: 2-4 business days',
              'Custom orders: 3-4 weeks from confirmation',
              'Express shipping available for urgent orders',
              'International shipping: 7-14 business days'
            ]
          },
          {
            title: 'Shipping Charges',
            content: [
              'Free shipping on orders above ₹999',
              'Standard shipping: ₹99 for orders below ₹999',
              'Express shipping: ₹199 (delivery in 24-48 hours)',
              'Cash on Delivery: Additional ₹50'
            ]
          },
          {
            title: 'Delivery Areas',
            content: [
              'We deliver across India',
              'Metro cities: 2-3 business days',
              'Other cities: 4-6 business days',
              'Remote areas: 6-8 business days'
            ]
          }
        ]
      }
    },
    returns: {
      title: 'Return & Exchange Policy',
      icon: <RotateCcw className="w-6 h-6" />,
      content: {
        overview: 'Your satisfaction is our priority. We offer hassle-free returns and exchanges.',
        sections: [
          {
            title: 'Return Window',
            content: [
              'Ready-made items: 7 days from delivery',
              'Custom items: 3 days for fitting issues only',
              'Items must be unused and in original condition',
              'Original tags and packaging required'
            ]
          },
          {
            title: 'Return Process',
            content: [
              'Contact us via WhatsApp or email',
              'We\'ll arrange pickup at your convenience',
              'Refund processed within 3-5 business days',
              'Original shipping charges non-refundable'
            ]
          },
          {
            title: 'Exchange Policy',
            content: [
              'Size exchanges available for ready-made items',
              'Color/design exchanges subject to availability',
              'Custom alterations available for fit issues',
              'No exchange charges for defective items'
            ]
          }
        ]
      }
    },
    privacy: {
      title: 'Privacy Policy',
      icon: <Shield className="w-6 h-6" />,
      content: {
        overview: 'We respect your privacy and are committed to protecting your personal information.',
        sections: [
          {
            title: 'Information We Collect',
            content: [
              'Contact information (name, email, phone)',
              'Shipping and billing addresses',
              'Order history and preferences',
              'Website usage analytics (anonymous)'
            ]
          },
          {
            title: 'How We Use Your Information',
            content: [
              'Process and fulfill your orders',
              'Communicate about your purchases',
              'Improve our products and services',
              'Send promotional offers (with consent)'
            ]
          },
          {
            title: 'Data Security',
            content: [
              'SSL encryption for all transactions',
              'Secure payment processing',
              'Regular security audits',
              'No sharing with third parties without consent'
            ]
          }
        ]
      }
    },
    terms: {
      title: 'Terms & Conditions',
      icon: <FileText className="w-6 h-6" />,
      content: {
        overview: 'These terms govern your use of our website and services.',
        sections: [
          {
            title: 'Order Acceptance',
            content: [
              'All orders subject to acceptance and availability',
              'We reserve the right to refuse any order',
              'Prices subject to change without notice',
              'Custom orders require 50% advance payment'
            ]
          },
          {
            title: 'Payment Terms',
            content: [
              'Payment due at time of purchase',
              'We accept all major credit/debit cards',
              'UPI, Net Banking, and Wallets accepted',
              'Cash on Delivery available for eligible orders'
            ]
          },
          {
            title: 'Intellectual Property',
            content: [
              'All designs are proprietary to Mani Botique',
              'Images and content protected by copyright',
              'Reproduction without permission prohibited',
              'Custom designs remain client\'s intellectual property'
            ]
          }
        ]
      }
    }
  };

  const currentPolicy = policies[activePolicy as keyof typeof policies];

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 font-serif">
            Policies & Information
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to know about shopping with Mani Botique
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Policy Navigation */}
          <div className="space-y-2">
            {Object.entries(policies).map(([key, policy]) => (
              <button
                key={key}
                onClick={() => setActivePolicy(key)}
                className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl text-left transition-all duration-300 ${
                  activePolicy === key
                    ? 'bg-rose-gold-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-rose-gold-50 hover:text-rose-gold-600'
                }`}
              >
                {policy.icon}
                <span className="font-medium">{policy.title}</span>
              </button>
            ))}
          </div>

          {/* Policy Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-rose-gold-100 p-3 rounded-xl">
                  {currentPolicy.icon}
                </div>
                <h2 className="text-2xl font-bold text-gray-800 font-serif">
                  {currentPolicy.title}
                </h2>
              </div>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {currentPolicy.content.overview}
              </p>

              <div className="space-y-8">
                {currentPolicy.content.sections.map((section, index) => (
                  <div key={index}>
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>{section.title}</span>
                    </h3>
                    <ul className="space-y-3">
                      {section.content.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-rose-gold-500 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-700 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Contact Section */}
              <div className="mt-12 p-6 bg-gradient-to-r from-peach-50 to-rose-gold-50 rounded-2xl border border-peach-200">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-rose-gold-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Questions About Our Policies?
                    </h4>
                    <p className="text-gray-700 mb-4">
                      If you have any questions or need clarification about our policies, 
                      we're here to help. Contact us through any of these channels:
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href="https://wa.me/919876543210"
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center"
                      >
                        WhatsApp Us
                      </a>
                      <a
                        href="mailto:hello@manibotique.com"
                        className="bg-rose-gold-600 hover:bg-rose-gold-700 text-white px-6 py-3 rounded-lg font-medium transition-colors text-center"
                      >
                        Email Support
                      </a>
                      <a
                        href="tel:+919876543210"
                        className="border-2 border-rose-gold-600 text-rose-gold-600 hover:bg-rose-gold-50 px-6 py-3 rounded-lg font-medium transition-colors text-center"
                      >
                        Call Us
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Quality Guarantee</h3>
            <p className="text-gray-600">
              Every piece is crafted with premium materials and attention to detail
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Secure Shopping</h3>
            <p className="text-gray-600">
              Your personal and payment information is always protected
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="bg-rose-gold-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="w-8 h-8 text-rose-gold-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              Quick and reliable shipping to get your orders to you fast
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Policies;