import { Product, User, Order } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    title: 'Classic Denim Jacket',
    description: 'A timeless denim jacket perfect for layering. Made from premium cotton denim with a comfortable fit.',
    price: 2499,
    originalPrice: 3499,
    category: 'men',
    subcategory: 'jackets',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Black', 'Light Blue'],
    imageUrls: [
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
    ],
    stock: 25,
    rating: 4.5,
    reviewCount: 128,
    isBestSeller: true,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Floral Summer Dress',
    description: 'Light and breezy floral dress perfect for summer days. Features a flattering A-line silhouette.',
    price: 1899,
    originalPrice: 2599,
    category: 'women',
    subcategory: 'dresses',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Blue', 'Yellow'],
    imageUrls: [
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
    ],
    stock: 18,
    rating: 4.7,
    reviewCount: 95,
    isNew: true,
    createdAt: '2024-01-20T14:30:00Z'
  },
  {
    id: '3',
    title: 'Kids Superhero T-Shirt',
    description: 'Fun superhero themed t-shirt for kids. Made from soft, breathable cotton.',
    price: 799,
    category: 'kids',
    subcategory: 't-shirts',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    colors: ['Red', 'Blue', 'Green'],
    imageUrls: [
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
    ],
    stock: 32,
    rating: 4.3,
    reviewCount: 67,
    createdAt: '2024-01-18T09:15:00Z'
  },
  {
    id: '4',
    title: 'Slim Fit Chinos',
    description: 'Versatile slim fit chinos suitable for both casual and semi-formal occasions.',
    price: 1599,
    originalPrice: 2199,
    category: 'men',
    subcategory: 'pants',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Khaki', 'Navy', 'Black', 'Grey'],
    imageUrls: [
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
    ],
    stock: 41,
    rating: 4.4,
    reviewCount: 203,
    isBestSeller: true,
    createdAt: '2024-01-12T16:45:00Z'
  },
  {
    id: '5',
    title: 'Elegant Blouse',
    description: 'Sophisticated blouse perfect for office wear or evening outings. Features delicate button details.',
    price: 1299,
    category: 'women',
    subcategory: 'tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Navy', 'Beige'],
    imageUrls: [
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
    ],
    stock: 22,
    rating: 4.6,
    reviewCount: 84,
    createdAt: '2024-01-22T11:20:00Z'
  },
  {
    id: '6',
    title: 'Cozy Knit Sweater',
    description: 'Warm and comfortable knit sweater perfect for cooler weather. Made from premium wool blend.',
    price: 2299,
    category: 'women',
    subcategory: 'sweaters',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Grey', 'Pink', 'Navy'],
    imageUrls: [
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
    ],
    stock: 15,
    rating: 4.8,
    reviewCount: 142,
    isNew: true,
    createdAt: '2024-01-25T13:10:00Z'
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    isAdmin: false,
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Admin User',
    email: 'admin@shop.com',
    isAdmin: true,
    createdAt: '2024-01-01T00:00:00Z'
  }
];

export const mockOrders: Order[] = [
  {
    id: '1',
    userId: '1',
    items: [
      {
        productId: '1',
        title: 'Classic Denim Jacket',
        price: 2499,
        quantity: 1,
        size: 'L',
        color: 'Blue',
        imageUrl: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg'
      }
    ],
    totalAmount: 2499,
    status: 'delivered',
    paymentInfo: {
      method: 'Credit Card',
      transactionId: 'TXN123456789'
    },
    shippingAddress: {
      name: 'John Doe',
      address: '123 Main Street, Apt 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      phone: '+91 9876543210'
    },
    createdAt: '2024-01-10T10:30:00Z',
    updatedAt: '2024-01-15T14:20:00Z'
  }
];