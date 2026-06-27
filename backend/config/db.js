import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongod = null;

const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;

    // If no external URI provided, spin up an in-memory MongoDB for development
    if (!uri) {
      mongod = await MongoMemoryServer.create();
      uri = mongod.getUri();
      console.log('🧪 Using in-memory MongoDB (dev mode)');
    }

    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

    // Seed sample data if the DB is empty (in-memory dev mode)
    if (!process.env.MONGO_URI) {
      await seedDevData();
    }
  } catch (error) {
    console.error(`❌ DB Error: ${error.message}`);
    process.exit(1);
  }
};

async function seedDevData() {
  const { default: Product } = await import('../models/Product.js');
  const { default: User } = await import('../models/User.js');
  const existingProducts = await Product.countDocuments();
  if (existingProducts > 0) return; // already seeded

  console.log('🌱 Seeding sample data...');

  // Create a dummy admin user (password auto-hashed by User pre-save hook)
  const admin = await User.create({
    name: 'Admin',
    email: 'admin@shop.com',
    password: 'admin123',
    isAdmin: true,
  });

  const sampleProducts = [
    {
      user: admin._id,
      name: 'Apple AirPods Pro (2nd Gen)',
      image: 'https://images.unsplash.com/photo-1588423771073-b8903fead99f?w=600&q=80',
      description: 'Active Noise Cancellation, Adaptive Transparency, Personalized Spatial Audio, USB-C charging.',
      category: 'Electronics',
      price: 24900,
      countInStock: 15,
      rating: 4.8,
      numReviews: 312,
    },
    {
      user: admin._id,
      name: 'Sony WH-1000XM5 Headphones',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
      description: 'Industry-leading noise cancellation, 30-hour battery life, multipoint connection.',
      category: 'Electronics',
      price: 29990,
      countInStock: 10,
      rating: 4.9,
      numReviews: 528,
    },
    {
      user: admin._id,
      name: 'Nike Air Max 270',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      description: "Nike's first lifestyle Air Max brings you style, comfort and big attitude.",
      category: 'Footwear',
      price: 12995,
      countInStock: 25,
      rating: 4.5,
      numReviews: 189,
    },
    {
      user: admin._id,
      name: 'Samsung Galaxy Watch 6',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      description: 'Advanced health monitoring, sapphire crystal glass, 40hr battery life.',
      category: 'Electronics',
      price: 28999,
      countInStock: 8,
      rating: 4.6,
      numReviews: 97,
    },
    {
      user: admin._id,
      name: 'Levi\'s 511 Slim Jeans',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
      description: 'Slim through the hip and thigh with a straight leg below the knee. Classic 5-pocket styling.',
      category: 'Clothing',
      price: 3499,
      countInStock: 40,
      rating: 4.3,
      numReviews: 214,
    },
    {
      user: admin._id,
      name: 'Instant Pot Duo 7-in-1',
      image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80',
      description: 'Pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker & warmer.',
      category: 'Home & Kitchen',
      price: 8999,
      countInStock: 20,
      rating: 4.7,
      numReviews: 456,
    },
    {
      user: admin._id,
      name: 'Adidas Ultraboost 22',
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80',
      description: 'Boost cushioning, Primeknit+ upper, Continental™ Rubber outsole for superior grip.',
      category: 'Footwear',
      price: 17999,
      countInStock: 12,
      rating: 4.6,
      numReviews: 143,
    },
    {
      user: admin._id,
      name: 'boAt Rockerz 450 Headphones',
      image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80',
      description: '15-hour battery, 40mm drivers, foldable design, padded ear cushions.',
      category: 'Electronics',
      price: 1499,
      countInStock: 50,
      rating: 4.1,
      numReviews: 892,
    },
  ];

  await Product.insertMany(sampleProducts);
  console.log(`✅ Seeded ${sampleProducts.length} products`);
}

export default connectDB;
