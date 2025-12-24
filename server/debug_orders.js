
const mongoose = require('mongoose');
const Order = require('./models/Order');
const User = require('./models/User');
const Product = require('./models/Product');
require('dotenv').config();

const run = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aggarwal_store');
        console.log('Connected to DB');

        const orders = await Order.find()
            .populate('user', 'username email')
            .populate('items.product', 'name price image')
            .sort({ createdAt: -1 });

        console.log(`Found ${orders.length} orders`);
        orders.forEach(o => {
            console.log(`Order ${o._id}: Status=${o.status}, User=${o.user ? o.user.username : 'NULL'}, Items=${o.items.length}`);
            o.items.forEach(i => {
                console.log(`  - Item: ${i.product ? i.product.name : 'NULL'} (Qty: ${i.quantity})`);
            });
        });

    } catch (e) {
        console.error(e);
    } finally {
        mongoose.disconnect();
    }
};

run();
