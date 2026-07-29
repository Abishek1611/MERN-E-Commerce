require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description:
      'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and deep bass. Perfect for travel and work.',
    price: 2999,
    compareAtPrice: 4499,
    category: 'Electronics',
    brand: 'SoundMax',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    ],
    stock: 45,
    featured: true,
    rating: 4.5,
    numReviews: 0,
  },
  {
    name: 'Smart Watch Pro',
    description:
      'Fitness tracking, heart-rate monitor, GPS, and smartphone notifications. Water resistant up to 50m.',
    price: 8999,
    compareAtPrice: 12999,
    category: 'Electronics',
    brand: 'FitTech',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    ],
    stock: 30,
    featured: true,
    rating: 4.7,
    numReviews: 0,
  },
  {
    name: 'Minimal Leather Backpack',
    description:
      'Handcrafted genuine leather backpack with laptop sleeve (15"), multiple compartments, and adjustable straps.',
    price: 3499,
    compareAtPrice: 4999,
    category: 'Fashion',
    brand: 'UrbanCarry',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    ],
    stock: 60,
    featured: true,
    rating: 4.3,
    numReviews: 0,
  },
  {
    name: 'Running Shoes Elite',
    description:
      'Lightweight breathable mesh running shoes with responsive cushioning for long-distance comfort.',
    price: 4599,
    compareAtPrice: 5999,
    category: 'Sports',
    brand: 'SprintX',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    ],
    stock: 80,
    featured: false,
    rating: 4.4,
    numReviews: 0,
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description:
      'Set of 4 artisan ceramic mugs. Microwave and dishwasher safe. Ideal for home or office.',
    price: 899,
    compareAtPrice: 1299,
    category: 'Home',
    brand: 'HomeBloom',
    images: [
      'https://images.unsplash.com/photo-1514228742587-6b155407877d?w=600',
    ],
    stock: 120,
    featured: false,
    rating: 4.2,
    numReviews: 0,
  },
  {
    name: 'Organic Face Serum',
    description:
      'Vitamin C + hyaluronic acid serum for glowing skin. Dermatologically tested, suitable for all skin types.',
    price: 1299,
    compareAtPrice: 1899,
    category: 'Beauty',
    brand: 'GlowLab',
    images: [
      'https://images.unsplash.com/photo-1620916566816-7f0e7f1f8f3e?w=600',
    ],
    stock: 90,
    featured: true,
    rating: 4.6,
    numReviews: 0,
  },
  {
    name: 'Mechanical Keyboard RGB',
    description:
      'Hot-swappable mechanical keyboard with RGB backlight, aluminum frame, and tactile switches.',
    price: 5499,
    compareAtPrice: 7499,
    category: 'Electronics',
    brand: 'KeyForge',
    images: [
      'https://images.unsplash.com/photo-1511467687898-278098d8a4e4?w=600',
    ],
    stock: 35,
    featured: true,
    rating: 4.8,
    numReviews: 0,
  },
  {
    name: 'Classic Denim Jacket',
    description:
      'Timeless blue denim jacket with button closure, dual chest pockets, and a relaxed fit.',
    price: 2799,
    compareAtPrice: 3999,
    category: 'Fashion',
    brand: 'DenimCo',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600',
    ],
    stock: 55,
    featured: false,
    rating: 4.1,
    numReviews: 0,
  },
  {
    name: 'Yoga Mat Premium',
    description:
      'Extra-thick non-slip yoga mat with carrying strap. Eco-friendly TPE material.',
    price: 1499,
    compareAtPrice: 2199,
    category: 'Sports',
    brand: 'ZenFit',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600',
    ],
    stock: 70,
    featured: false,
    rating: 4.5,
    numReviews: 0,
  },
  {
    name: 'The Pragmatic Programmer',
    description:
      'Classic software craftsmanship book — essential reading for developers at every level.',
    price: 699,
    compareAtPrice: 999,
    category: 'Books',
    brand: 'TechPress',
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600',
    ],
    stock: 40,
    featured: false,
    rating: 4.9,
    numReviews: 0,
  },
  {
    name: 'Wooden Desk Organizer',
    description:
      'Bamboo desk organizer with compartments for pens, phone, and stationery. Clean modern look.',
    price: 1199,
    compareAtPrice: 1599,
    category: 'Home',
    brand: 'HomeBloom',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
    ],
    stock: 65,
    featured: false,
    rating: 4.0,
    numReviews: 0,
  },
  {
    name: 'Building Blocks Adventure Set',
    description:
      '500+ piece creative building set for kids aged 6+. Develops STEM skills and imagination.',
    price: 1899,
    compareAtPrice: 2499,
    category: 'Toys',
    brand: 'PlayCraft',
    images: [
      'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600',
    ],
    stock: 50,
    featured: true,
    rating: 4.4,
    numReviews: 0,
  },
];

const seed = async () => {
  try {
    await connectDB();

    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@shopnest.com',
      password: 'admin123',
      role: 'admin',
    });

    await User.create({
      name: 'Demo Customer',
      email: 'user@shopnest.com',
      password: 'user123',
      role: 'user',
    });

    const seededProducts = products.map((p) => ({
      ...p,
      createdBy: admin._id,
    }));

    await Product.insertMany(seededProducts);

    console.log('Database seeded successfully');
    console.log('Admin: admin@shopnest.com / admin123');
    console.log('User:  user@shopnest.com / user123');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
