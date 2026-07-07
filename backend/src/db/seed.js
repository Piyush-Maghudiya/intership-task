const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Product = require('../models/Product');

// Load environment variables from the backend's .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

const sampleProducts = [
  {
    name: 'Wireless Noise-Canceling Headphones',
    price: 299.99,
    description: 'Immerse yourself in pure sound with our active noise-canceling headphones. Features 40-hour battery life, plush memory foam ear cups, and studio-grade sound drivers.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Minimalist Leather Backpack',
    price: 120.00,
    description: 'Crafted from premium full-grain leather, this daily carry companion features a padded 15-inch laptop sleeve, water-resistant lining, and breathable mesh back straps.',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Mechanical Gaming Keyboard',
    price: 89.99,
    description: 'Elevate your setup with tactile mechanical switches, customizable dynamic RGB backlighting, and a durable aircraft-grade aluminum top plate.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Smart Fitness Smartwatch',
    price: 199.50,
    description: 'Track your daily activity, monitor heart rate, analyze sleep patterns, and receive real-time notifications. Up to 7 days of battery life on a single charge.',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Retro Canvas Sneakers',
    price: 65.00,
    description: 'Timeless retro sneakers constructed with high-density organic canvas, reinforced rubber toes, and cushioned ortholite insoles for all-day walking comfort.',
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Premium Espresso Machine',
    price: 599.99,
    description: 'Become your own barista. Commercial-grade 15-bar pressure extraction system with integrated steam wand for perfect microfoam milk texturing.',
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Modern Ceramic Coffee Mug',
    price: 24.00,
    description: 'Individually hand-glazed ceramic coffee mug. Keeps your brew hot longer while offering a beautiful rustic stone finish that sits comfortably in your hands.',
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Ergonomic Office Chair',
    price: 349.00,
    description: 'Engineered for posture support during long hours. Features adjustable lumbar support, 3D armrests, breathable structural mesh back, and tilt lock mechanism.',
    category: 'Office',
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Classic Leather Journal',
    price: 35.00,
    description: 'Smyth-sewn lay-flat binding featuring 240 pages of fountain pen-friendly acid-free cream paper, wrapped in a hand-dyed distressed leather cover.',
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Aromatic Soy Candle Set',
    price: 45.00,
    description: 'Trio of clean-burning natural soy candles scented with therapeutic-grade essential oils. Scents include Lavender & Sage, Sandalwood & Amber, and Eucalyptus Mint.',
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80',
  },
];

const seedDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in backend/.env file');
    }

    console.log('Connecting to database for seeding...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to database.');

    // Clear existing products
    console.log('Deleting existing products...');
    await Product.deleteMany({});
    console.log('Existing products cleared.');

    // Insert sample products
    console.log('Inserting sample products...');
    await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${sampleProducts.length} products!`);

    mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
