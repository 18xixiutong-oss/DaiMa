const products = [
    { id: 1, name: 'Product 1', price: 29.99, image: 'url_to_image1.jpg', description: 'Description of product 1' },
    { id: 2, name: 'Product 2', price: 39.99, image: 'url_to_image2.jpg', description: 'Description of product 2' },
    { id: 3, name: 'Product 3', price: 19.99, image: 'url_to_image3.jpg', description: 'Description of product 3' },
    { id: 4, name: 'Product 4', price: 49.99, image: 'url_to_image4.jpg', description: 'Description of product 4' },
    { id: 5, name: 'Product 5', price: 59.99, image: 'url_to_image5.jpg', description: 'Description of product 5' },
    { id: 6, name: 'Product 6', price: 9.99, image: 'url_to_image6.jpg', description: 'Description of product 6' },
    { id: 7, name: 'Product 7', price: 29.99, image: 'url_to_image7.jpg', description: 'Description of product 7' },
    { id: 8, name: 'Product 8', price: 39.99, image: 'url_to_image8.jpg', description: 'Description of product 8' },
    { id: 9, name: 'Product 9', price: 49.99, image: 'url_to_image9.jpg', description: 'Description of product 9' },
    { id: 10, name: 'Product 10', price: 59.99, image: 'url_to_image10.jpg', description: 'Description of product 10' },
    { id: 11, name: 'Product 11', price: 69.99, image: 'url_to_image11.jpg', description: 'Description of product 11' },
    { id: 12, name: 'Product 12', price: 79.99, image: 'url_to_image12.jpg', description: 'Description of product 12' },
    { id: 13, name: 'Product 13', price: 89.99, image: 'url_to_image13.jpg', description: 'Description of product 13' },
    { id: 14, name: 'Product 14', price: 99.99, image: 'url_to_image14.jpg', description: 'Description of product 14' },
    { id: 15, name: 'Product 15', price: 109.99, image: 'url_to_image15.jpg', description: 'Description of product 15' },
    { id: 16, name: 'Product 16', price: 119.99, image: 'url_to_image16.jpg', description: 'Description of product 16' },
    { id: 17, name: 'Product 17', price: 129.99, image: 'url_to_image17.jpg', description: 'Description of product 17' },
    { id: 18, name: 'Product 18', price: 139.99, image: 'url_to_image18.jpg', description: 'Description of product 18' },
    { id: 19, name: 'Product 19', price: 149.99, image: 'url_to_image19.jpg', description: 'Description of product 19' },
    { id: 20, name: 'Product 20', price: 159.99, image: 'url_to_image20.jpg', description: 'Description of product 20' },
    { id: 21, name: 'Product 21', price: 169.99, image: 'url_to_image21.jpg', description: 'Description of product 21' },
    { id: 22, name: 'Product 22', price: 179.99, image: 'url_to_image22.jpg', description: 'Description of product 22' },
    { id: 23, name: 'Product 23', price: 189.99, image: 'url_to_image23.jpg', description: 'Description of product 23' },
    { id: 24, name: 'Product 24', price: 199.99, image: 'url_to_image24.jpg', description: 'Description of product 24' },
    { id: 25, name: 'Product 25', price: 209.99, image: 'url_to_image25.jpg', description: 'Description of product 25' },
    { id: 26, name: 'Product 26', price: 219.99, image: 'url_to_image26.jpg', description: 'Description of product 26' },
    { id: 27, name: 'Product 27', price: 229.99, image: 'url_to_image27.jpg', description: 'Description of product 27' },
    { id: 28, name: 'Product 28', price: 239.99, image: 'url_to_image28.jpg', description: 'Description of product 28' },
    { id: 29, name: 'Product 29', price: 249.99, image: 'url_to_image29.jpg', description: 'Description of product 29' },
    { id: 30, name: 'Product 30', price: 259.99, image: 'url_to_image30.jpg', description: 'Description of product 30' }
];

let cart = [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        console.log(`${product.name} added to cart.`);
    }
}

function removeFromCart(productId) {
    cart = cart.filter(p => p.id !== productId);
    console.log(`Product with ID ${productId} removed from cart.`);
}

function viewCart() {
    console.log('Cart contents:', cart);
}

function displayProducts() {
    products.forEach(product => {
        console.log(`${product.name} - $${product.price}`);
        // Render product image and description
    });
}

displayProducts();