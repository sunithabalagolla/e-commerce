import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Product from './models/Product.js';

const PRODUCTS = [
  // 3D Prints
  {
    name: 'Pikachu 3D Printed Figurine',
    description: 'High-detail FDM 3D printed Pikachu figurine, hand-painted and finished. Perfect display piece for Pokémon fans.',
    price: 549,
    category: '3D Prints',
    stock: 30,
    image_url: 'https://picsum.photos/seed/3dprint1/400/400',
  },
  {
    name: 'Dragon Skull 3D Print',
    description: 'Intricately detailed dragon skull 3D print in matte black PLA. A bold desk decoration for fantasy lovers.',
    price: 749,
    category: '3D Prints',
    stock: 22,
    image_url: 'https://picsum.photos/seed/3dprint2/400/400',
  },

  // Keychains
  {
    name: 'Pikachu 3D Printed Keychain',
    description: 'Adorable hand-finished Pikachu keychain printed in vibrant yellow PLA. Lightweight and durable with a metal ring.',
    price: 149,
    category: 'Keychains',
    stock: 50,
    image_url: 'https://picsum.photos/seed/keychain1/400/400',
  },
  {
    name: 'RGB Glow Keychain',
    description: 'Novelty RGB acrylic keychain that glows in the dark. Available in multiple color variants.',
    price: 199,
    category: 'Keychains',
    stock: 45,
    image_url: 'https://picsum.photos/seed/keychain2/400/400',
  },

  // Figurines
  {
    name: 'Dragon Resin Figurine',
    description: 'Premium hand-cast resin dragon figurine with gold and emerald detailing. Limited edition collectors piece.',
    price: 1299,
    category: 'Figurines',
    stock: 15,
    image_url: 'https://picsum.photos/seed/figurine1/400/400',
  },
  {
    name: 'Mini Groot Figurine',
    description: 'Fan-favourite Groot figurine in a classic "I am Groot" pose. Made from durable ABS plastic with painted finish.',
    price: 349,
    category: 'Figurines',
    stock: 38,
    image_url: 'https://picsum.photos/seed/figurine2/400/400',
  },

  // Toys & Kids
  {
    name: 'Magnetic Building Blocks Set',
    description: 'Set of 60 colorful magnetic tiles for creative building. Safe, non-toxic, and compatible with major block brands. Ages 3+.',
    price: 899,
    category: 'Toys & Kids',
    stock: 40,
    image_url: 'https://picsum.photos/seed/toys1/400/400',
  },
  {
    name: 'Glow-in-the-Dark Star Stickers',
    description: 'Pack of 200 self-adhesive glow-in-the-dark stars and planets for bedroom ceilings. Non-toxic and reusable.',
    price: 249,
    category: 'Toys & Kids',
    stock: 60,
    image_url: 'https://picsum.photos/seed/toys2/400/400',
  },

  // Electronics
  {
    name: 'Wireless Bluetooth Earbuds',
    description: 'True wireless earbuds with active noise cancellation, 24-hour battery life, and IPX5 water resistance. Perfect for workouts and daily commutes.',
    price: 1499,
    category: 'Electronics',
    stock: 35,
    image_url: 'https://picsum.photos/seed/electronics1/400/400',
  },
  {
    name: 'Smart LED Desk Lamp',
    description: 'Touch-control LED desk lamp with 5 brightness levels, USB charging port, and eye-care flicker-free lighting. Ideal for study and work.',
    price: 899,
    category: 'Electronics',
    stock: 28,
    image_url: 'https://picsum.photos/seed/electronics2/400/400',
  },

  // Fashion
  {
    name: 'Casual Denim Jacket',
    description: 'Classic slim-fit denim jacket with button closure and chest pockets. Versatile everyday wear for men and women.',
    price: 1999,
    category: 'Fashion',
    stock: 42,
    image_url: 'https://picsum.photos/seed/fashion1/400/400',
  },
  {
    name: 'Floral Summer Dress',
    description: 'Lightweight floral print midi dress with a flowy silhouette. Perfect for casual outings and summer events.',
    price: 1299,
    category: 'Fashion',
    stock: 30,
    image_url: 'https://picsum.photos/seed/fashion2/400/400',
  },

  // Home Decor
  {
    name: 'Boho Macrame Wall Hanging',
    description: 'Handcrafted macrame wall art made from 100% natural cotton rope. Adds a warm bohemian touch to any living space.',
    price: 799,
    category: 'Home Decor',
    stock: 20,
    image_url: 'https://picsum.photos/seed/homedecor1/400/400',
  },
  {
    name: 'Ceramic Vase Set of 3',
    description: 'Minimalist matte ceramic vases in three complementary sizes. Perfect for dried flowers, pampas grass, or as standalone decor.',
    price: 649,
    category: 'Home Decor',
    stock: 25,
    image_url: 'https://picsum.photos/seed/homedecor2/400/400',
  },

  // Sports
  {
    name: 'Premium Yoga Mat',
    description: 'Extra-thick 6mm non-slip yoga mat with alignment lines and carry strap. Suitable for yoga, pilates, and home workouts.',
    price: 999,
    category: 'Sports',
    stock: 40,
    image_url: 'https://picsum.photos/seed/sports1/400/400',
  },
  {
    name: 'Resistance Bands Set',
    description: 'Set of 5 resistance bands in varying strengths for strength training, stretching, and rehabilitation exercises.',
    price: 449,
    category: 'Sports',
    stock: 50,
    image_url: 'https://picsum.photos/seed/sports2/400/400',
  },

  // Beauty & Health
  {
    name: 'Vitamin C Face Serum',
    description: '20% Vitamin C serum with hyaluronic acid and niacinamide. Brightens skin, fades dark spots, and boosts collagen production.',
    price: 599,
    category: 'Beauty & Health',
    stock: 45,
    image_url: 'https://picsum.photos/seed/beauty1/400/400',
  },
  {
    name: 'Bamboo Charcoal Face Mask Pack',
    description: 'Pack of 10 deep-cleansing sheet masks infused with bamboo charcoal and green tea extract. Clears pores and detoxifies skin.',
    price: 349,
    category: 'Beauty & Health',
    stock: 60,
    image_url: 'https://picsum.photos/seed/beauty2/400/400',
  },

  // Bags
  {
    name: 'Leather Crossbody Bag',
    description: 'Genuine leather crossbody bag with adjustable strap, zip closure, and multiple inner pockets. Compact yet spacious.',
    price: 1799,
    category: 'Bags',
    stock: 22,
    image_url: 'https://picsum.photos/seed/bags1/400/400',
  },
  {
    name: 'Canvas Tote Bag',
    description: 'Heavy-duty natural canvas tote bag with reinforced handles and inner zipper pocket. Eco-friendly everyday carry.',
    price: 499,
    category: 'Bags',
    stock: 38,
    image_url: 'https://picsum.photos/seed/bags2/400/400',
  },
];

async function seed() {
  await connectDB();

  const inserted = await Product.insertMany(PRODUCTS);
  console.log(`✓ Inserted ${inserted.length} products:`);
  inserted.forEach((p) => console.log(`  • [${p.category}] ${p.name} — ₹${p.price}`));

  await mongoose.disconnect();
  console.log('Done.');
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
