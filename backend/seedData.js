import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';
import Brand from './models/Brand.js';
import Order from './models/Order.js';
import Cart from './models/Cart.js';

dotenv.config();

// Sample Brands Data
const brands = [
  {
    name: 'Nike',
    description: 'Just Do It - Leading sports apparel and footwear brand',
    logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    isActive: true
  },
  {
    name: 'Adidas',
    description: 'Impossible is Nothing - Premium sportswear and lifestyle brand',
    logo: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400',
    isActive: true
  },
  {
    name: "Levi's",
    description: 'Original denim and casual wear since 1853',
    logo: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
    isActive: true
  },
  {
    name: 'Tommy Hilfiger',
    description: 'Classic American cool style',
    logo: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=400',
    isActive: true
  },
  {
    name: 'Ralph Lauren',
    description: 'Timeless American luxury and elegance',
    logo: 'https://images.unsplash.com/photo-1598032895397-b9adb3b5d3c2?w=400',
    isActive: true
  },
  {
    name: 'Calvin Klein',
    description: 'Modern minimalist fashion',
    logo: 'https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=400',
    isActive: true
  },
  {
    name: 'Puma',
    description: 'Forever Faster - Sports and lifestyle brand',
    logo: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400',
    isActive: true
  },
  {
    name: 'Hugo Boss',
    description: 'Sophisticated menswear and tailoring',
    logo: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400',
    isActive: true
  }
];

// Sample Products Data
const products = [
  // Nike Products
  {
    name: 'Nike Air Max 270',
    description: 'The Nike Air Max 270 delivers visible cushioning under every step. The design draws inspiration from Air Max icons, showcasing Nike\'s greatest innovation.',
    price: 8999,
    category: 'Shoes',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800'
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black', 'White', 'Red', 'Blue'],
    stock: 50,
    isFeatured: true,
    rating: 4.8
  },
  {
    name: 'Nike Dri-FIT Training Shirt',
    description: 'Stay cool and comfortable during your workout with Nike Dri-FIT technology that wicks sweat away from your skin.',
    price: 2499,
    category: 'T-Shirts',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Gray', 'Navy'],
    stock: 100,
    isFeatured: true,
    rating: 4.6
  },
  {
    name: 'Nike Tech Fleece Hoodie',
    description: 'Engineered for warmth without the weight. Premium fleece with smooth exterior for elevated comfort.',
    price: 5999,
    category: 'Hoodies',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Gray', 'Navy', 'Olive'],
    stock: 75,
    isFeatured: true,
    rating: 4.9
  },

  // Adidas Products
  {
    name: 'Adidas Ultraboost 22',
    description: 'Experience energy return with every step. Ultraboost cushioning provides comfort for long runs and daily wear.',
    price: 9999,
    category: 'Shoes',
    images: [
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['White', 'Black', 'Gray', 'Blue'],
    stock: 60,
    isFeatured: true,
    rating: 4.7
  },
  {
    name: 'Adidas Originals Trefoil T-Shirt',
    description: 'Classic style with the iconic trefoil logo. Made from soft cotton for all-day comfort.',
    price: 1999,
    category: 'T-Shirts',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Red', 'Blue'],
    stock: 120,
    isFeatured: false,
    rating: 4.5
  },
  {
    name: 'Adidas Track Pants',
    description: 'Comfortable track pants with iconic 3-stripes. Perfect for training or casual wear.',
    price: 3999,
    category: 'Pants',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Gray'],
    stock: 80,
    isFeatured: false,
    rating: 4.4
  },

  // Levi's Products
  {
    name: "Levi's 501 Original Jeans",
    description: 'The original blue jean since 1873. Straight fit with button fly and classic styling.',
    price: 5499,
    category: 'Jeans',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
      'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=800'
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Dark Blue', 'Light Blue', 'Black'],
    stock: 90,
    isFeatured: true,
    rating: 4.8
  },
  {
    name: "Levi's 511 Slim Fit Jeans",
    description: 'Slim through hip and thigh with a slightly tapered leg. Modern fit with classic style.',
    price: 4999,
    category: 'Jeans',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800'
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Dark Blue', 'Black', 'Gray'],
    stock: 85,
    isFeatured: false,
    rating: 4.6
  },
  {
    name: "Levi's Denim Trucker Jacket",
    description: 'Iconic denim jacket with a modern fit. Classic style that never goes out of fashion.',
    price: 6999,
    category: 'Jackets',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Black'],
    stock: 50,
    isFeatured: true,
    rating: 4.9
  },

  // Tommy Hilfiger Products
  {
    name: 'Tommy Hilfiger Classic Polo',
    description: 'Timeless polo shirt with signature flag logo. Made from soft pique cotton.',
    price: 3499,
    category: 'Polo Shirts',
    images: [
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Navy', 'Red', 'Green'],
    stock: 100,
    isFeatured: false,
    rating: 4.5
  },
  {
    name: 'Tommy Hilfiger Chino Pants',
    description: 'Versatile chino pants with classic fit. Perfect for casual or smart-casual occasions.',
    price: 4499,
    category: 'Pants',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800'
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Khaki', 'Navy', 'Black', 'Gray'],
    stock: 70,
    isFeatured: false,
    rating: 4.4
  },

  // Ralph Lauren Products
  {
    name: 'Ralph Lauren Oxford Shirt',
    description: 'Classic button-down oxford cloth shirt. Timeless style with signature pony logo.',
    price: 4999,
    category: 'Shirts',
    images: [
      'https://images.unsplash.com/photo-1598032895397-b9adb3b5d3c2?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Light Blue', 'Pink', 'Navy'],
    stock: 80,
    isFeatured: false,
    rating: 4.7
  },
  {
    name: 'Ralph Lauren Cable Knit Sweater',
    description: 'Classic cable-knit sweater in premium cotton. Warm and stylish for cooler weather.',
    price: 7999,
    category: 'Sweaters',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'Gray', 'Cream', 'Black'],
    stock: 60,
    isFeatured: true,
    rating: 4.8
  },

  // Calvin Klein Products
  {
    name: 'Calvin Klein Slim Fit Suit Jacket',
    description: 'Modern slim-fit blazer with peak lapels. Perfect for business or formal occasions.',
    price: 12999,
    category: 'Suits',
    images: [
      'https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=800'
    ],
    sizes: ['36', '38', '40', '42', '44', '46'],
    colors: ['Black', 'Navy', 'Charcoal'],
    stock: 40,
    isFeatured: true,
    rating: 4.6
  },
  {
    name: 'Calvin Klein Crew Neck T-Shirt (3-Pack)',
    description: 'Essential crew neck t-shirts in soft cotton. Classic CK style in a value pack.',
    price: 2999,
    category: 'T-Shirts',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Gray'],
    stock: 150,
    isFeatured: false,
    rating: 4.5
  },

  // Puma Products
  {
    name: 'Puma RS-X Sneakers',
    description: 'Bold retro-inspired sneakers with modern comfort. Eye-catching design for street style.',
    price: 7999,
    category: 'Shoes',
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'
    ],
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black', 'White', 'Blue', 'Red'],
    stock: 70,
    isFeatured: false,
    rating: 4.4
  },
  {
    name: 'Puma Essential Logo Hoodie',
    description: 'Comfortable hoodie with bold Puma logo. Soft fleece interior for warmth.',
    price: 3999,
    category: 'Hoodies',
    images: [
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Gray', 'Navy'],
    stock: 90,
    isFeatured: false,
    rating: 4.3
  },

  // Hugo Boss Products
  {
    name: 'Hugo Boss Slim Fit Dress Shirt',
    description: 'Elegant dress shirt in premium cotton. Sophisticated style for formal occasions.',
    price: 6999,
    category: 'Shirts',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Light Blue', 'Black'],
    stock: 55,
    isFeatured: false,
    rating: 4.7
  },
  {
    name: 'Hugo Boss Leather Belt',
    description: 'Classic leather belt with signature buckle. Essential accessory for any wardrobe.',
    price: 3999,
    category: 'Accessories',
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fb60583df?w=800'
    ],
    sizes: ['32', '34', '36', '38', '40'],
    colors: ['Black', 'Brown'],
    stock: 100,
    isFeatured: false,
    rating: 4.6
  }
];

// Sample Users
const users = [
  {
    name: 'Admin User',
    email: 'admin@mensclothing.com',
    password: 'admin123',
    role: 'admin',
    phone: '+1234567890'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    role: 'user',
    phone: '+1234567891',
    addresses: [
      {
        street: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        isDefault: true
      }
    ]
  },
  {
    name: 'Mike Smith',
    email: 'mike@example.com',
    password: 'user123',
    role: 'user',
    phone: '+1234567892',
    addresses: [
      {
        street: '456 Oak Avenue',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA',
        isDefault: true
      }
    ]
  }
];

const seedDatabase = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('\n🗑️  Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Product.deleteMany({}),
      Brand.deleteMany({}),
      Order.deleteMany({}),
      Cart.deleteMany({})
    ]);
    console.log('✅ Existing data cleared');

    // Create brands
    console.log('\n🏢 Creating brands...');
    const createdBrands = await Brand.insertMany(brands);
    console.log(`✅ Created ${createdBrands.length} brands`);

    // Map products to brands
    const brandMap = {
      'Nike': createdBrands[0]._id,
      'Adidas': createdBrands[1]._id,
      "Levi's": createdBrands[2]._id,
      'Tommy Hilfiger': createdBrands[3]._id,
      'Ralph Lauren': createdBrands[4]._id,
      'Calvin Klein': createdBrands[5]._id,
      'Puma': createdBrands[6]._id,
      'Hugo Boss': createdBrands[7]._id
    };

    // Assign brands to products
    const productsWithBrands = products.map((product, index) => {
      let brandName;
      if (index < 3) brandName = 'Nike';
      else if (index < 6) brandName = 'Adidas';
      else if (index < 9) brandName = "Levi's";
      else if (index < 11) brandName = 'Tommy Hilfiger';
      else if (index < 13) brandName = 'Ralph Lauren';
      else if (index < 15) brandName = 'Calvin Klein';
      else if (index < 17) brandName = 'Puma';
      else brandName = 'Hugo Boss';

      return {
        ...product,
        brand: brandMap[brandName]
      };
    });

    // Create products
    console.log('\n👕 Creating products...');
    const createdProducts = await Product.insertMany(productsWithBrands);
    console.log(`✅ Created ${createdProducts.length} products`);

    // Create users with hashed passwords
    console.log('\n👤 Creating users...');
    const usersWithHashedPasswords = await Promise.all(
      users.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        return { ...user, password: hashedPassword };
      })
    );
    const createdUsers = await User.insertMany(usersWithHashedPasswords);
    console.log(`✅ Created ${createdUsers.length} users`);

    // Create sample orders for regular users
    console.log('\n📦 Creating sample orders...');
    const regularUsers = createdUsers.filter(user => user.role === 'user');
    const sampleOrders = [
      {
        user: regularUsers[0]._id,
        items: [
          {
            product: createdProducts[0]._id,
            quantity: 1,
            price: createdProducts[0].price,
            size: '10',
            color: 'Black'
          },
          {
            product: createdProducts[1]._id,
            quantity: 2,
            price: createdProducts[1].price,
            size: 'L',
            color: 'Black'
          }
        ],
        totalAmount: createdProducts[0].price + (createdProducts[1].price * 2),
        shippingAddress: regularUsers[0].addresses[0],
        paymentMethod: 'Credit Card',
        status: 'delivered'
      },
      {
        user: regularUsers[1]._id,
        items: [
          {
            product: createdProducts[6]._id,
            quantity: 1,
            price: createdProducts[6].price,
            size: '32',
            color: 'Dark Blue'
          }
        ],
        totalAmount: createdProducts[6].price,
        shippingAddress: regularUsers[1].addresses[0],
        paymentMethod: 'PayPal',
        status: 'shipped'
      }
    ];

    const createdOrders = await Order.insertMany(sampleOrders);
    console.log(`✅ Created ${createdOrders.length} sample orders`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   • ${createdBrands.length} brands`);
    console.log(`   • ${createdProducts.length} products`);
    console.log(`   • ${createdUsers.length} users`);
    console.log(`   • ${createdOrders.length} orders`);
    console.log('\n👤 Login Credentials:');
    console.log('   Admin: admin@mensclothing.com / admin123');
    console.log('   User:  john@example.com / user123');
    console.log('   User:  mike@example.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
