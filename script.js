// ==================== PRODUCT DATA ====================
function getProducts() {
    return [
        {id: 1, name: "MacBook Pro 16", category: "laptop", price: 2499, rating: 4.8, stock: 15, emoji: "💻", description: "Powerful laptop for professionals"},
        {id: 2, name: "Dell XPS 15", category: "laptop", price: 1899, rating: 4.6, stock: 20, emoji: "💻", description: "High-performance Windows laptop"},
        {id: 3, name: "iPhone 15 Pro", category: "smartphone", price: 999, rating: 4.9, stock: 50, emoji: "📱", description: "Latest flagship smartphone"},
        {id: 4, name: "Samsung Galaxy S24", category: "smartphone", price: 899, rating: 4.7, stock: 45, emoji: "📱", description: "Premium Android experience"},
        {id: 5, name: "Sony WH-1000XM5", category: "headphones", price: 399, rating: 4.8, stock: 30, emoji: "🎧", description: "Industry-leading noise cancellation"},
        {id: 6, name: "AirPods Pro 2", category: "headphones", price: 249, rating: 4.6, stock: 60, emoji: "🎧", description: "Premium wireless earbuds"},
        {id: 7, name: "Apple Watch Ultra", category: "watch", price: 799, rating: 4.9, stock: 25, emoji: "⌚", description: "Premium smartwatch for athletes"},
        {id: 8, name: "Samsung Galaxy Watch 6", category: "watch", price: 399, rating: 4.5, stock: 35, emoji: "⌚", description: "Feature-rich smartwatch"},
        {id: 9, name: "Lenovo ThinkPad X1", category: "laptop", price: 1599, rating: 4.7, stock: 18, emoji: "💻", description: "Business-class laptop"},
        {id: 10, name: "HP Spectre x360", category: "laptop", price: 1399, rating: 4.5, stock: 22, emoji: "💻", description: "Convertible premium laptop"},
        {id: 11, name: "Google Pixel 8 Pro", category: "smartphone", price: 899, rating: 4.6, stock: 40, emoji: "📱", description: "Best camera smartphone"},
        {id: 12, name: "OnePlus 12", category: "smartphone", price: 699, rating: 4.4, stock: 55, emoji: "📱", description: "Fast charging flagship"},
        {id: 13, name: "Bose QuietComfort 45", category: "headphones", price: 329, rating: 4.7, stock: 28, emoji: "🎧", description: "Superior noise cancellation"},
        {id: 14, name: "Beats Studio Pro", category: "headphones", price: 349, rating: 4.5, stock: 32, emoji: "🎧", description: "Premium sound quality"},
        {id: 15, name: "Fitbit Sense 2", category: "watch", price: 299, rating: 4.3, stock: 42, emoji: "⌚", description: "Health-focused smartwatch"},
        {id: 16, name: "Garmin Forerunner 965", category: "watch", price: 599, rating: 4.8, stock: 20, emoji: "⌚", description: "GPS running watch"}
    ];
}

// ==================== CART MANAGEMENT ====================
function getCart() {
    const cart = sessionStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    sessionStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        alert('Product not found!');
        return;
    }
    
    if (product.stock === 0) {
        alert('Sorry, this product is out of stock!');
        return;
    }
    
    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity >= product.stock) {
            alert(`Sorry, only ${product.stock} items available in stock.`);
            return;
        }
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            emoji: product.emoji,
            stock: product.stock,
            quantity: 1
        });
    }
    
    saveCart(cart);
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    
    if (window.location.pathname.includes('cart.html')) {
        window.location.reload();
    }
    
    updateCartCount();
    showNotification('Item removed from cart');
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('#cartCount');
    badges.forEach(badge => {
        badge.textContent = count;
    });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(400px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ==================== USER AUTHENTICATION ====================
function checkAuth() {
    const user = JSON.parse(sessionStorage.getItem('user') || 'null');
    const loginLinks = document.querySelectorAll('a[href="login.html"]');
    
    if (user) {
        loginLinks.forEach(link => {
            link.textContent = `Hi, ${user.firstName}`;
            link.href = '#';
            link.onclick = function(e) {
                e.preventDefault();
                if (confirm('Do you want to logout?')) {
                    sessionStorage.removeItem('user');
                    window.location.href = 'index.html';
                }
            };
        });
    }
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    updateCartCount();
});

// Prevent form submission on Enter key (except in textareas)
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
        if (e.target.tagName === 'INPUT' && e.target.type !== 'submit') {
            e.preventDefault();
        }
    }
});