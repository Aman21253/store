const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aggarwal_store');
        console.log('MongoDB Connected for Seeding');

        // Clear existing
        await Product.deleteMany({});
        await Category.deleteMany({});
        await User.deleteMany({ email: 'admin@aggarwal.com' }); // Ensure clean slate for admin

        // Create Admin User
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            username: 'Admin',
            email: 'admin@aggarwal.com',
            password: hashedPassword,
            role: 'admin'
        });

        // Create Categories
        const categoriesData = [
            { name: 'Matar (Frozen)' },
            { name: 'Chocolates' },
            { name: 'Shampoo' },
            { name: 'Kirana Items' },
            { name: 'Noodles' },
            { name: 'Pooja Needs' }
        ];

        const categoriesDocs = await Category.insertMany(categoriesData);

        // Helper to get ID
        const getCatId = (name) => categoriesDocs.find(c => c.name === name)._id;

        // Create Products
        const products = [
            {
                name: 'Safal Matar (Green Peas)',
                price: 120,
                category: getCatId('Matar (Frozen)'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/10000263_13-safal-frozen-green-peas.jpg',
                description: 'Fresh frozen green peas'
            },
            {
                name: 'Cadbury Dairy Milk Silk',
                price: 80,
                category: getCatId('Chocolates'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/281026_10-cadbury-dairy-milk-silk-chocolate-bar.jpg',
                description: 'Smooth and creamy chocolate'
            },
            {
                name: 'Ferrero Rocher (16pcs)',
                price: 450,
                category: getCatId('Chocolates'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/100021676_7-ferrero-rocher-premium-chocolates-16-pcs.jpg',
                description: 'Premium hazlenut chocolates'
            },
            {
                name: 'Dove Hair Fall Rescue Shampoo',
                price: 350,
                category: getCatId('Shampoo'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/40158269_4-dove-hair-fall-rescue-shampoo.jpg',
                description: 'For strong and healthy hair'
            },
            {
                name: 'Clinic Plus Shampoo',
                price: 120,
                category: getCatId('Shampoo'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/266935_15-clinic-plus-strong-long-health-shampoo.jpg',
                description: 'Strong and long hair'
            },
            {
                name: 'Aashirvaad Shudh Chakki Atta (5kg)',
                price: 240,
                category: getCatId('Kirana Items'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/126906_8-aashirvaad-atta-whole-wheat.jpg',
                description: 'Whole wheat flour'
            },
            {
                name: 'Tata Salt (1kg)',
                price: 28,
                category: getCatId('Kirana Items'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/241600_5-tata-salt-iodized.jpg',
                description: 'Iodized salt'
            },
            {
                name: 'Maggi 2-Minute Noodles',
                price: 14,
                category: getCatId('Noodles'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/266109_15-maggi-2-minute-instant-noodles-masala.jpg',
                description: 'Instant masala noodles'
            },
            {
                name: 'Yippee Magic Masala',
                price: 12,
                category: getCatId('Noodles'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/266060_2-sunfeast-yippee-instant-noodles-magic-masala.jpg',
                description: 'Long non-sticky noodles'
            },
            {
                name: 'Mangaldeep Agarbatti',
                price: 50,
                category: getCatId('Pooja Needs'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/40149723_3-mangaldeep-sadhvi-agarbatti.jpg',
                description: 'Fragrance of devotion'
            },
            {
                name: 'Ghee Diya Battis',
                price: 150,
                category: getCatId('Pooja Needs'),
                image: 'https://www.bigbasket.com/media/uploads/p/l/40003057_4-om-bhakti-cotton-flower-wicks.jpg',
                description: 'Ready to light wicks'
            }
        ];

        await Product.insertMany(products);
        console.log('Database Seeded with New Categories');
        process.exit();
    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
};

seedData();
