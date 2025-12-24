const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

const multer = require('multer');
const path = require('path');

// Configure Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
const upload = multer({ storage });

// Get All Products (with optional category filter)
router.get('/', async (req, res) => {
    try {
        const { category, search } = req.query;
        let query = {};
        if (category) query.category = category;
        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        const products = await Product.find(query).populate('category');
        // Transform image URL to be full path if it is a local upload
        const productsWithImages = products.map(p => {
            const product = p.toObject();
            if (product.image && !product.image.startsWith('http')) {
                product.image = `${req.protocol}://${req.get('host')}/uploads/${product.image}`;
            }
            return product;
        });
        res.json(productsWithImages);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create Product (Admin only ideally, but public for this MVP/demo as requested planning)
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const productData = req.body;
        if (req.file) {
            productData.image = req.file.filename;
        }

        const newProduct = new Product(productData);
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get Single Product
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('category');
        if (!product) return res.status(404).json({ message: 'Product not found' });

        const productObj = product.toObject();
        if (productObj.image && !productObj.image.startsWith('http')) {
            productObj.image = `${req.protocol}://${req.get('host')}/uploads/${productObj.image}`;
        }

        res.json(productObj);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete Product
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Update Product
router.put('/:id', upload.single('image'), async (req, res) => {
    try {
        const productData = req.body;

        // If new image uploaded, update the image field
        if (req.file) {
            productData.image = req.file.filename;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            productData,
            { new: true, runValidators: true }
        ).populate('category');

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
