export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'blouses' | 'maggam-works' | 'designer-dresses' | 'custom-orders';
  images: string[];
  description: string;
  features: string[];
  sizes: string[];
  colors: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Elegant Silk Blouse with Golden Embroidery',
    price: 2499,
    originalPrice: 3499,
    category: 'blouses',
    images: [
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
    ],
    description: 'Exquisite silk blouse featuring intricate golden embroidery work. Perfect for special occasions and festive celebrations.',
    features: [
      'Pure silk fabric',
      'Hand-embroidered golden threads',
      'Traditional collar design',
      'Custom fitting available',
      'Dry clean only'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Golden Yellow', 'Deep Red', 'Royal Blue'],
    rating: 4.8,
    reviewCount: 45,
    inStock: true,
    isNew: true,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Traditional Maggam Work Blouse',
    price: 3999,
    category: 'maggam-works',
    images: [
      'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
    ],
    description: 'Authentic maggam work blouse with intricate thread and bead embellishments. Handcrafted by skilled artisans.',
    features: [
      'Authentic maggam work',
      'Handcrafted embellishments',
      'Premium cotton base',
      'Traditional motifs',
      'Made to order'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Maroon', 'Navy Blue', 'Emerald Green'],
    rating: 4.9,
    reviewCount: 32,
    inStock: true,
    isFeatured: true
  },
  {
    id: '3',
    name: 'Computer Embroidery Designer Blouse',
    price: 1899,
    originalPrice: 2499,
    category: 'blouses',
    images: [
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
    ],
    description: 'Modern designer blouse with precision computer embroidery. Contemporary patterns with traditional elegance.',
    features: [
      'Computer embroidery work',
      'Modern geometric patterns',
      'Comfortable cotton blend',
      'Easy care fabric',
      'Available in multiple colors'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Mint Green', 'Lavender'],
    rating: 4.6,
    reviewCount: 28,
    inStock: true,
    isNew: true
  },
  {
    id: '4',
    name: 'Luxury Designer Dress',
    price: 5999,
    category: 'designer-dresses',
    images: [
      'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
    ],
    description: 'Stunning designer dress perfect for weddings and special events. Features elegant cuts and premium fabric.',
    features: [
      'Premium designer fabric',
      'Contemporary silhouette',
      'Hand-finished details',
      'Perfect for special occasions',
      'Custom alterations available'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Champagne', 'Rose Gold', 'Pearl White'],
    rating: 4.7,
    reviewCount: 19,
    inStock: true,
    isFeatured: true
  },
  {
    id: '5',
    name: 'Custom Bridal Blouse',
    price: 4999,
    category: 'custom-orders',
    images: [
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
    ],
    description: 'Bespoke bridal blouse tailored to your exact specifications. Choose your fabric, design, and embellishments.',
    features: [
      'Completely customizable',
      'Bridal-grade fabrics',
      'Personal design consultation',
      'Perfect fit guarantee',
      '3-4 weeks delivery'
    ],
    sizes: ['Custom'],
    colors: ['Custom'],
    rating: 5.0,
    reviewCount: 12,
    inStock: true,
    isNew: true
  },
  {
    id: '6',
    name: 'Festive Mirror Work Blouse',
    price: 2799,
    category: 'blouses',
    images: [
      'https://images.pexels.com/photos/1164674/pexels-photo-1164674.jpeg',
      'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
    ],
    description: 'Vibrant blouse with traditional mirror work embellishments. Perfect for festivals and celebrations.',
    features: [
      'Traditional mirror work',
      'Vibrant color combinations',
      'Comfortable cotton fabric',
      'Festive occasions perfect',
      'Hand-stitched mirrors'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Bright Orange', 'Magenta', 'Turquoise'],
    rating: 4.5,
    reviewCount: 22,
    inStock: true
  }
];

export const getProductsByCategory = (category: string) => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.isFeatured);
};

export const getNewProducts = () => {
  return products.filter(product => product.isNew);
};