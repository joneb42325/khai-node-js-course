const express = require('express');
const products = require('./products');
const { blockSpecialBrand } = require('./middleware');

const router = express.Router();

router.get('/products', (req, res) => {
    return res.json(products);
});

router.get('/products/id/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((item) => item.id === id);

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    return res.json(product);
});

router.get('/products/:brand', blockSpecialBrand, (req, res) => {
    const { brand } = req.params;
    const filteredProducts = products.filter((product) => product.brand === brand);
    return res.json(filteredProducts);
});

router.get('/productswitherror', (req, res) => {
    const err = new Error('processing error');
    err.statusCode = 400;
    throw err;
});

module.exports = router;