import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import User from '../models/User.js';
import Store from '../models/Store.js';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/spectacles');
    console.log('MongoDB Connected for seeding');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Sample products data (converted from frontend JSON)
const sampleProducts = [
  {
    name: "Black Full Rim Square",
    description: "Size: Medium • Classic",
    price: 4502,
    originalPrice: 6723,
    discount: 33,
    category: "eyeglasses",
    frameType: "Full Rim",
    frameShape: "Square",
    brand: "Armani",
    images: ["/fullrim1.webp"],
    thumbnail: "/fullrim1.webp",
    stock: 50,
    rating: 4.6,
    reviewCount: 3015,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Green Full Rim Rectangle",
    description: "Size: Medium • Modern",
    price: 2281,
    originalPrice: 3647,
    discount: 37,
    category: "eyeglasses",
    frameType: "Full Rim",
    frameShape: "Rectangle",
    brand: "john jacobs",
    images: ["/fullrim2.webp"],
    thumbnail: "/fullrim2.webp",
    stock: 30,
    rating: 4.7,
    reviewCount: 3859,
    isFeatured: true,
    isActive: true
  },
  {
    name: "Black Full Rim Round",
    description: "Size: Narrow • Elegant",
    price: 2707,
    originalPrice: 5457,
    discount: 50,
    category: "eyeglasses",
    frameType: "Full Rim",
    frameShape: "Round",
    brand: "john jacobs",
    images: ["/fullrim3.webp"],
    thumbnail: "/fullrim3.webp",
    stock: 25,
    rating: 3.2,
    reviewCount: 1260,
    isActive: true
  },
  {
    name: "Pink Full Rim Cat Eye",
    description: "Size: Narrow • Elegant",
    price: 3299,
    originalPrice: 4800,
    discount: 31,
    category: "eyeglasses",
    frameType: "Full Rim",
    frameShape: "Cat Eye",
    brand: "Vogue",
    images: ["/fullrim4.webp"],
    thumbnail: "/fullrim4.webp",
    stock: 40,
    rating: 4.3,
    reviewCount: 2100,
    gender: "Women",
    isFeatured: true,
    isActive: true
  },
  {
    name: "Classic Aviator Sunglasses",
    description: "Size: Medium • Timeless",
    price: 5999,
    originalPrice: 8500,
    discount: 29,
    category: "sunglasses",
    frameType: "Full Rim",
    frameShape: "Aviator",
    brand: "Ray-Ban",
    images: ["/aviator1.webp"],
    thumbnail: "/aviator1.webp",
    stock: 60,
    rating: 4.8,
    reviewCount: 5200,
    gender: "Unisex",
    isFeatured: true,
    isActive: true
  }
];

// Sample stores data
const sampleStores = [
  {
    name: "Spectacles Delhi Central",
    code: "DEL001",
    address: {
      street: "123 Connaught Place",
      city: "New Delhi",
      state: "Delhi",
      zipCode: "110001",
      country: "India"
    },
    location: {
      type: "Point",
      coordinates: [77.2167, 28.6333] // [longitude, latitude]
    },
    contact: {
      phone: "+91-11-12345678",
      email: "delhi.central@spectacles.com",
      manager: {
        name: "Rajesh Kumar",
        phone: "+91-98765-43210",
        email: "rajesh.kumar@spectacles.com"
      }
    },
    hours: {
      monday: { open: "10:00 AM", close: "9:00 PM", isClosed: false },
      tuesday: { open: "10:00 AM", close: "9:00 PM", isClosed: false },
      wednesday: { open: "10:00 AM", close: "9:00 PM", isClosed: false },
      thursday: { open: "10:00 AM", close: "9:00 PM", isClosed: false },
      friday: { open: "10:00 AM", close: "9:00 PM", isClosed: false },
      saturday: { open: "10:00 AM", close: "9:00 PM", isClosed: false },
      sunday: { open: "11:00 AM", close: "7:00 PM", isClosed: false }
    },
    services: ["Eye Testing", "Frame Fitting", "Lens Cutting", "Repairs", "Home Delivery"],
    facilities: ["Parking", "Air Conditioning", "Wifi"],
    isActive: true,
    rating: 4.5,
    reviewCount: 250
  },
  {
    name: "Spectacles Mumbai Phoenix",
    code: "MUM001",
    address: {
      street: "456 Phoenix Mills, Lower Parel",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400013",
      country: "India"
    },
    location: {
      type: "Point",
      coordinates: [72.8267, 19.0144]
    },
    contact: {
      phone: "+91-22-87654321",
      email: "mumbai.phoenix@spectacles.com",
      manager: {
        name: "Priya Sharma",
        phone: "+91-98765-54321",
        email: "priya.sharma@spectacles.com"
      }
    },
    hours: {
      monday: { open: "10:00 AM", close: "10:00 PM", isClosed: false },
      tuesday: { open: "10:00 AM", close: "10:00 PM", isClosed: false },
      wednesday: { open: "10:00 AM", close: "10:00 PM", isClosed: false },
      thursday: { open: "10:00 AM", close: "10:00 PM", isClosed: false },
      friday: { open: "10:00 AM", close: "10:00 PM", isClosed: false },
      saturday: { open: "10:00 AM", close: "10:00 PM", isClosed: false },
      sunday: { open: "11:00 AM", close: "9:00 PM", isClosed: false }
    },
    services: ["Eye Testing", "Frame Fitting", "Lens Cutting", "Contact Lens Fitting"],
    facilities: ["Parking", "Wheelchair Access", "Air Conditioning", "Kids Play Area", "Wifi"],
    isActive: true,
    rating: 4.7,
    reviewCount: 380
  }
];

// Seed products
const seedProducts = async () => {
  try {
    await Product.deleteMany({});
    console.log('Existing products deleted');

    const products = await Product.insertMany(sampleProducts);
    console.log(`${products.length} products seeded successfully`);
  } catch (error) {
    console.error('Error seeding products:', error);
  }
};

// Seed admin user
const seedAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ email: 'admin@spectacles.com' });
    
    if (!existingAdmin) {
      const adminUser = await User.create({
        name: 'Admin User',
        email: 'admin@spectacles.com',
        password: 'admin123',
        role: 'admin',
        isEmailVerified: true
      });
      console.log('Admin user created successfully');
    } else {
      console.log('Admin user already exists');
    }
  } catch (error) {
    console.error('Error seeding admin user:', error);
  }
};

// Seed stores
const seedStores = async () => {
  try {
    await Store.deleteMany({});
    console.log('Existing stores deleted');

    const stores = await Store.insertMany(sampleStores);
    console.log(`${stores.length} stores seeded successfully`);
  } catch (error) {
    console.error('Error seeding stores:', error);
  }
};

// Main seeding function
const seedDatabase = async () => {
  await connectDB();
  
  console.log('🌱 Starting database seeding...');
  
  await seedAdmin();
  await seedProducts();
  await seedStores();
  
  console.log('✅ Database seeding completed!');
  process.exit(0);
};

// Import products from frontend JSON if available
const importFromFrontendJSON = async () => {
  try {
    const frontendProductPath = path.join(__dirname, '../../public/Product.json');
    
    if (fs.existsSync(frontendProductPath)) {
      const frontendProducts = JSON.parse(fs.readFileSync(frontendProductPath, 'utf8'));
      
      const convertedProducts = frontendProducts.map(product => ({
        name: product.name,
        description: product.description,
        price: product.price,
        originalPrice: product.originalPrice,
        discount: product.discount || 0,
        category: "eyeglasses", // Default category
        frameType: product.frameType,
        frameShape: product.frameShape,
        brand: product.brand,
        images: [product.image],
        thumbnail: product.image,
        stock: Math.floor(Math.random() * 50) + 10, // Random stock between 10-60
        rating: product.rating || 0,
        reviewCount: product.reviewCount || 0,
        isFeatured: Math.random() > 0.7, // 30% chance of being featured
        isActive: true
      }));

      await Product.deleteMany({});
      const products = await Product.insertMany(convertedProducts);
      console.log(`${products.length} products imported from frontend JSON`);
    } else {
      console.log('Frontend Product.json not found, using sample data');
      await seedProducts();
    }
  } catch (error) {
    console.error('Error importing from frontend JSON:', error);
    await seedProducts(); // Fallback to sample data
  }
};

// Check command line arguments
const args = process.argv.slice(2);

if (args.includes('--import-frontend')) {
  // Import from frontend JSON
  (async () => {
    await connectDB();
    console.log('🌱 Importing products from frontend JSON...');
    await seedAdmin();
    await importFromFrontendJSON();
    await seedStores();
    console.log('✅ Import completed!');
    process.exit(0);
  })();
} else if (args.includes('--destroy')) {
  // Destroy all data
  (async () => {
    await connectDB();
    console.log('🗑️  Destroying all data...');
    await Product.deleteMany({});
    await User.deleteMany({});
    await Store.deleteMany({});
    console.log('✅ All data destroyed!');
    process.exit(0);
  })();
} else {
  // Default seeding
  seedDatabase();
}