const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true,
    },
    image: {
        type: String,
        required: false,
    },
    inStock: {
        type: Boolean,
        default: true,
    },
    description: {
        type: String,
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
