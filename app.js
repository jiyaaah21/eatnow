let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update Cart UI
function updateUI() {
    document.getElementById('cart-count').innerText = cart.length;
}
// This is the "SENDER" (Checkout logic)
localStorage.setItem('admin_orders', JSON.stringify(allOrders));
// Add Item to Cart
function addToCart(name, price) {
    cart.push({ name, price, time: new Date().toLocaleString() });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateUI();
    alert(name + " added!");
}
function addToCart(name, price) {
    console.log("Button clicked!"); // Add this to test if it's working
    // ... rest of your code
}
// Backend: Order Processing
document.getElementById('orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const customerOrder = {
        customerName: document.getElementById('name').value,
        customerAddress: document.getElementById('address').value,
        items: cart
    };

    // Store in "Admin Database"
    let allOrders = JSON.parse(localStorage.getItem('admin_orders')) || [];
    allOrders.push(customerOrder);
    localStorage.setItem('admin_orders', JSON.stringify(allOrders));

    alert("Order Placed Successfully!");
    localStorage.removeItem('cart');
    cart = [];
    updateUI();
});



updateUI();