const Product = require("./models/product.model");

// CREATE: Insert a new product
async function createProduct() {

    const product = await Product.create({
        name: "Laptop",
        price: 55000,
        category: "Electronics"
    });

    console.log("Created:", product);

}

// READ: Retrieve products
async function getProducts() {

    const products = await Product.find({
        category: "Electronics"
    });

    console.log("Products:", products);

}

// UPDATE: Modify an existing product
async function updateProduct(productId) {

    const updatedProduct = await Product.findByIdAndUpdate(
        productId,
        {
            $set: { price: 50000 }
        },
        {
            returnDocument: "after",
            runValidators: true
        }
    );

    console.log("Updated:", updatedProduct);

}

// DELETE: Remove a product
async function deleteProduct(productId) {

    const deletedProduct = await Product.findByIdAndDelete(productId);

    console.log("Deleted:", deletedProduct);

}
