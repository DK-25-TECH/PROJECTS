// AgroDeals Marketplace Application
class AgroDealsApp {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'home';
        this.cart = JSON.parse(localStorage.getItem('agroDealsCart')) || [];
        this.wishlist = JSON.parse(localStorage.getItem('agroDealsWishlist')) || [];
        this.orders = JSON.parse(localStorage.getItem('agroDealsOrders')) || [];
        this.farmers = JSON.parse(localStorage.getItem('agroDealsFarmers')) || [];
        this.products = JSON.parse(localStorage.getItem('agroDealsProducts')) || [];
        this.selectedPaymentMethod = null;
        
        this.initializeData();
        this.bindEvents();
        this.updateCartCount();
        this.updateWishlistCount();
        this.showHome();
    }

    initializeData() {
        // Initialize with sample data if empty
        if (this.farmers.length === 0) {
            this.farmers = [
                {id: 1, name: "RAJESH KUMAR", location: "PUNJAB", phone: "+91-9876543210", email: "rajesh@farm.in", crops: ["TOMATOES", "POTATOES", "ONIONS"], joinDate: "2023-01-15", rating: 4.8, totalSales: 250000},
                {id: 2, name: "SUNITA DEVI", location: "HIMACHAL PRADESH", phone: "+91-9876543211", email: "sunita@farm.in", crops: ["APPLES", "PEARS", "PLUMS"], joinDate: "2023-02-20", rating: 4.9, totalSales: 180000},
                {id: 3, name: "AMIT SHARMA", location: "HARYANA", phone: "+91-9876543212", email: "amit@farm.in", crops: ["CARROTS", "CABBAGE", "CAULIFLOWER"], joinDate: "2023-03-10", rating: 4.6, totalSales: 120000}
            ];
            localStorage.setItem('agroDealsFarmers', JSON.stringify(this.farmers));
        }

        if (this.products.length === 0) {
            this.products = [
                {
                    id: 1, name: "FRESH TOMATOES", category: "vegetables", price: 45, originalPrice: 60,
                    image: "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?w=300&h=300&fit=crop",
                    farmer: "RAJESH KUMAR", location: "PUNJAB", organic: true, rating: 4.8,
                    expiryDate: "2024-09-21", stock: 50, unit: "kg", discount: 25
                },
                {
                    id: 2, name: "ORGANIC APPLES", category: "fruits", price: 180, originalPrice: 220,
                    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=300&fit=crop",
                    farmer: "SUNITA DEVI", location: "HIMACHAL PRADESH", organic: true, rating: 4.9,
                    expiryDate: "2024-09-25", stock: 30, unit: "kg", discount: 18
                },
                {
                    id: 3, name: "FRESH CARROTS", category: "vegetables", price: 38, originalPrice: 50,
                    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=300&fit=crop",
                    farmer: "AMIT SHARMA", location: "HARYANA", organic: false, rating: 4.6,
                    expiryDate: "2024-09-21", stock: 25, unit: "kg", discount: 50
                },
                {
                    id: 4, name: "PREMIUM BANANAS", category: "fruits", price: 65, originalPrice: 80,
                    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop",
                    farmer: "KRISHNA REDDY", location: "ANDHRA PRADESH", organic: false, rating: 4.7,
                    expiryDate: "2024-09-22", stock: 40, unit: "dozen", discount: 19
                },
                {
                    id: 5, name: "ORGANIC SPINACH", category: "vegetables", price: 25, originalPrice: 35,
                    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop",
                    farmer: "MEERA PATEL", location: "GUJARAT", organic: true, rating: 4.8,
                    expiryDate: "2024-09-21", stock: 35, unit: "bundle", discount: 50
                },
                {
                    id: 6, name: "FRESH ORANGES", category: "fruits", price: 95, originalPrice: 120,
                    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=300&h=300&fit=crop",
                    farmer: "RAVI KUMAR", location: "MAHARASHTRA", organic: false, rating: 4.5,
                    expiryDate: "2024-09-28", stock: 60, unit: "kg", discount: 21
                }
            ];
            localStorage.setItem('agroDealsProducts', JSON.stringify(this.products));
        }

        this.categories = [
            {id: 1, name: "FRESH VEGETABLES", icon: "🥬", count: this.products.filter(p => p.category === 'vegetables').length},
            {id: 2, name: "FRESH FRUITS", icon: "🍎", count: this.products.filter(p => p.category === 'fruits').length},
            {id: 3, name: "ORGANIC PRODUCE", icon: "🥕", count: this.products.filter(p => p.organic).length},
            {id: 4, name: "HERBS & SPICES", icon: "🌿", count: this.products.filter(p => p.category === 'herbs').length}
        ];

        this.paymentMethods = [
            {id: "upi", name: "UPI PAYMENT", icon: "💳", description: "PAY USING UPI ID OR QR CODE"},
            {id: "cod", name: "CASH ON DELIVERY", icon: "💵", description: "PAY WHEN YOU RECEIVE YOUR ORDER"},
            {id: "card", name: "CREDIT/DEBIT CARD", icon: "💳", description: "SECURE CARD PAYMENTS"}
        ];

        this.redeemCodes = [
            {code: "FRESH50", discount: 50, minOrder: 500, description: "₹50 OFF ON ORDERS ABOVE ₹500"},
            {code: "ORGANIC20", discount: 20, minOrder: 300, description: "₹20 OFF ON ORGANIC PRODUCTS"},
            {code: "WELCOME100", discount: 100, minOrder: 1000, description: "₹100 OFF ON FIRST ORDER ABOVE ₹1000"}
        ];

        this.offers = [
            {id: 1, title: "FRESH ARRIVALS", subtitle: "UP TO 30% OFF", description: "GET THE BEST DEALS ON FRESH VEGETABLES AND FRUITS", color: "bg-green"},
            {id: 2, title: "ORGANIC SPECIAL", subtitle: "HEALTHY CHOICES", description: "PREMIUM ORGANIC PRODUCE AT YOUR DOORSTEP", color: "bg-orange"},
            {id: 3, title: "BULK ORDERS", subtitle: "SAVE MORE", description: "SPECIAL DISCOUNTS ON BULK PURCHASES", color: "bg-blue"}
        ];
    }

    bindEvents() {
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchProducts(e.target.value);
            });
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchProducts(e.target.value);
                }
            });
        }

        // Search button
        const searchBtn = document.querySelector('.search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const searchValue = document.getElementById('searchInput').value;
                this.searchProducts(searchValue);
            });
        }

        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin(e.target);
            });
        }

        // Add farmer form
        const addFarmerForm = document.getElementById('addFarmerForm');
        if (addFarmerForm) {
            addFarmerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addFarmer(e.target);
            });
        }

        // Add product form
        const addProductForm = document.getElementById('addProductForm');
        if (addProductForm) {
            addProductForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addProduct(e.target);
            });
        }

        // Filter events
        const categoryFilter = document.getElementById('categoryFilter');
        const sortFilter = document.getElementById('sortFilter');
        if (categoryFilter) categoryFilter.addEventListener('change', () => this.filterProducts());
        if (sortFilter) sortFilter.addEventListener('change', () => this.filterProducts());

        // Close modals on outside click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeAllModals();
            }
        });
    }

    // Navigation Methods
    showHome() {
        this.showPage('homePage');
        this.renderCategories();
        this.renderFeaturedProducts();
        this.renderOffers();
        this.updateStats();
    }

    showProducts() {
        this.showPage('productsPage');
        this.renderAllProducts();
    }

    showFarmers() {
        this.showHome(); // Navigate to home for now
    }

    showOrders() {
        this.showPage('ordersPage');
        this.renderOrders();
    }

    showProfile() {
        this.showLogin(); // Navigate to login for now
    }

    showLogin() {
        this.showPage('loginPage');
    }

    showCart() {
        this.showPage('cartPage');
        this.renderCartItems();
    }

    showWishlist() {
        this.showProducts(); // Show products with wishlist filter
    }

    showCheckout() {
        this.showPage('checkoutPage');
        this.renderPaymentMethods();
        this.renderCheckoutItems();
    }

    showAdminDashboard() {
        this.showPage('adminPage');
        this.renderAdminDashboard();
    }

    showFarmerPortal() {
        this.showPage('farmerPage');
        this.renderFarmerDashboard();
    }

    showPage(pageId) {
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        this.currentPage = pageId;
        window.scrollTo(0, 0);
    }

    // Rendering Methods
    renderCategories() {
        const container = document.getElementById('categoriesGrid');
        if (!container) return;
        
        container.innerHTML = this.categories.map(category => `
            <div class="category-card animate-fade-in" onclick="app.filterByCategory('${category.name.toLowerCase()}')">
                <div class="category-icon">${category.icon}</div>
                <h4>${category.name}</h4>
                <p class="category-count">${category.count} PRODUCTS</p>
            </div>
        `).join('');
    }

    renderFeaturedProducts() {
        const container = document.getElementById('featuredProducts');
        if (!container) return;
        
        const featured = this.products.slice(0, 6);
        container.innerHTML = featured.map(product => this.createProductCard(product)).join('');
    }

    renderAllProducts() {
        const container = document.getElementById('allProducts');
        if (!container) return;
        
        let products = [...this.products];
        
        // Apply filters
        const categoryFilter = document.getElementById('categoryFilter');
        const sortFilter = document.getElementById('sortFilter');
        
        if (categoryFilter && categoryFilter.value) {
            products = products.filter(p => p.category === categoryFilter.value);
        }
        
        // Sort products
        if (sortFilter) {
            switch(sortFilter.value) {
                case 'price':
                    products.sort((a, b) => a.price - b.price);
                    break;
                case 'rating':
                    products.sort((a, b) => b.rating - a.rating);
                    break;
                case 'expiry':
                    products.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
                    break;
                default:
                    products.sort((a, b) => a.name.localeCompare(b.name));
            }
        }
        
        container.innerHTML = products.map(product => this.createProductCard(product)).join('');
    }

    renderOffers() {
        const container = document.getElementById('offersGrid');
        if (!container) return;
        
        container.innerHTML = this.offers.map(offer => `
            <div class="offer-card ${offer.color} animate-fade-in" onclick="app.showProducts()">
                <h4>${offer.title}</h4>
                <div class="subtitle">${offer.subtitle}</div>
                <p>${offer.description}</p>
            </div>
        `).join('');
    }

    createProductCard(product) {
        const isExpiringSoon = this.isExpiringSoon(product.expiryDate);
        const discountedPrice = isExpiringSoon ? Math.floor(product.price * 0.5) : product.price;
        const isInCart = this.cart.some(item => item.id === product.id);
        const isInWishlist = this.wishlist.some(item => item.id === product.id);
        
        return `
            <div class="product-card animate-fade-in" data-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    ${product.organic ? '<div class="product-badge organic">ORGANIC</div>' : ''}
                    ${isExpiringSoon ? '<div class="product-badge discount">50% OFF</div>' : ''}
                </div>
                <div class="product-info">
                    ${isExpiringSoon ? '<div class="expiry-warning">EXPIRES IN 2 DAYS!</div>' : ''}
                    <h4 class="product-name">${product.name}</h4>
                    <p class="product-farmer">BY ${product.farmer}</p>
                    <div class="product-rating">
                        <span class="stars">${this.generateStars(product.rating)}</span>
                        <span class="rating-text">${product.rating} (${Math.floor(Math.random() * 100 + 50)} REVIEWS)</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">₹${discountedPrice}/${product.unit}</span>
                        ${discountedPrice !== product.price ? `<span class="original-price">₹${product.price}</span>` : ''}
                    </div>
                    <div class="product-actions">
                        <button class="add-to-cart-btn ${isInCart ? 'added' : ''}" 
                                onclick="app.${isInCart ? 'removeFromCart' : 'addToCart'}(${product.id})"
                                data-product-id="${product.id}">
                            ${isInCart ? 'REMOVE FROM CART' : 'ADD TO CART'}
                        </button>
                        <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" 
                                onclick="app.toggleWishlist(${product.id})"
                                title="${isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                    <div class="product-meta">
                        <small>STOCK: ${product.stock} ${product.unit} | EXPIRES: ${this.formatDate(product.expiryDate)}</small>
                    </div>
                </div>
            </div>
        `;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '★';
        }
        if (hasHalfStar) {
            stars += '☆';
        }
        while (stars.length < 5) {
            stars += '☆';
        }
        return stars;
    }

    // Cart Methods
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            const isExpiringSoon = this.isExpiringSoon(product.expiryDate);
            const discountedPrice = isExpiringSoon ? Math.floor(product.price * 0.5) : product.price;
            
            this.cart.push({
                ...product,
                quantity: 1,
                price: discountedPrice
            });
        }
        
        this.saveCartToStorage();
        this.updateCartCount();
        this.updateProductCardButton(productId, true);
        this.showToast('PRODUCT ADDED TO CART!', 'success');
        this.animateCartIcon();
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCartToStorage();
        this.updateCartCount();
        this.updateProductCardButton(productId, false);
        this.showToast('PRODUCT REMOVED FROM CART!', 'info');
        
        if (this.currentPage === 'cartPage') {
            this.renderCartItems();
        }
    }

    updateCartItemQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeFromCart(productId);
            return;
        }
        
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            this.saveCartToStorage();
            this.renderCartItems();
        }
    }

    renderCartItems() {
        const container = document.getElementById('cartItems');
        if (!container) return;
        
        if (this.cart.length === 0) {
            container.innerHTML = `
                <div class="empty-cart">
                    <h3>YOUR CART IS EMPTY</h3>
                    <p>ADD SOME FRESH PRODUCTS TO GET STARTED!</p>
                    <button class="btn btn--primary" onclick="app.showProducts()">SHOP NOW</button>
                </div>
            `;
        } else {
            container.innerHTML = this.cart.map(item => `
                <div class="cart-item animate-fade-in">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${item.name}</h4>
                        <p class="cart-item-farmer">BY ${item.farmer}</p>
                        <p class="cart-item-price">₹${item.price}/${item.unit}</p>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="app.updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" 
                                   onchange="app.updateCartItemQuantity(${item.id}, parseInt(this.value))">
                            <button class="quantity-btn" onclick="app.updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="item-total">₹${(item.price * item.quantity).toFixed(2)}</div>
                        <button class="remove-btn" onclick="app.removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
        }
        
        this.updateCartSummary();
    }

    updateCartSummary() {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const discount = 0; // Will be updated when redeem codes are applied
        const total = subtotal - discount;
        
        const subtotalEl = document.getElementById('cartSubtotal');
        const discountEl = document.getElementById('cartDiscount');
        const totalEl = document.getElementById('cartTotal');
        
        if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
        if (discountEl) discountEl.textContent = `₹${discount.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `₹${total.toFixed(2)}`;
    }

    // Wishlist Methods
    toggleWishlist(productId) {
        const isInWishlist = this.wishlist.some(item => item.id === productId);
        
        if (isInWishlist) {
            this.wishlist = this.wishlist.filter(item => item.id !== productId);
            this.showToast('REMOVED FROM WISHLIST!', 'info');
        } else {
            const product = this.products.find(p => p.id === productId);
            if (product) {
                this.wishlist.push(product);
                this.showToast('ADDED TO WISHLIST!', 'success');
            }
        }
        
        this.saveWishlistToStorage();
        this.updateWishlistCount();
        this.updateWishlistButton(productId, !isInWishlist);
    }

    // Admin Methods
    renderAdminDashboard() {
        this.updateStats();
        this.renderFarmersTable();
        this.renderProductsTable();
        this.renderOrdersTable();
    }

    updateStats() {
        const totalFarmersEl = document.getElementById('totalFarmers');
        const totalProductsEl = document.getElementById('totalProducts');
        const totalOrdersEl = document.getElementById('totalOrders');
        const totalRevenueEl = document.getElementById('totalRevenue');
        
        if (totalFarmersEl) totalFarmersEl.textContent = this.farmers.length;
        if (totalProductsEl) totalProductsEl.textContent = this.products.length;
        if (totalOrdersEl) totalOrdersEl.textContent = this.orders.length;
        if (totalRevenueEl) totalRevenueEl.textContent = `₹${this.calculateTotalRevenue().toLocaleString()}`;
    }

    calculateTotalRevenue() {
        return this.orders.reduce((sum, order) => sum + order.total, 0);
    }

    renderFarmersTable() {
        const tbody = document.getElementById('farmersTableBody');
        if (!tbody) return;
        
        tbody.innerHTML = this.farmers.map(farmer => `
            <tr>
                <td>${farmer.name}</td>
                <td>${farmer.location}</td>
                <td>${farmer.phone}</td>
                <td>${farmer.crops.join(', ')}</td>
                <td>${farmer.rating} ⭐</td>
                <td>
                    <button class="btn btn--sm btn--secondary" onclick="app.editFarmer(${farmer.id})">EDIT</button>
                    <button class="btn btn--sm btn--outline" onclick="app.deleteFarmer(${farmer.id})" style="color: red;">DELETE</button>
                </td>
            </tr>
        `).join('');
    }

    renderProductsTable() {
        const tbody = document.getElementById('productsTableBody');
        if (!tbody) return;
        
        tbody.innerHTML = this.products.map(product => `
            <tr>
                <td>${product.name}</td>
                <td>${product.category.toUpperCase()}</td>
                <td>₹${product.price}</td>
                <td>${product.stock}</td>
                <td>${product.farmer}</td>
                <td>${this.formatDate(product.expiryDate)}</td>
                <td>
                    <button class="btn btn--sm btn--secondary" onclick="app.editProduct(${product.id})">EDIT</button>
                    <button class="btn btn--sm btn--outline" onclick="app.deleteProduct(${product.id})" style="color: red;">DELETE</button>
                </td>
            </tr>
        `).join('');
    }

    renderOrdersTable() {
        const tbody = document.getElementById('ordersTableBody');
        if (!tbody) return;
        
        tbody.innerHTML = this.orders.map(order => `
            <tr>
                <td>#${order.id}</td>
                <td>${order.customerName}</td>
                <td>${order.items.length} ITEMS</td>
                <td>₹${order.total}</td>
                <td><span class="order-status ${order.status.toLowerCase()}">${order.status.toUpperCase()}</span></td>
                <td>${this.formatDate(order.date)}</td>
                <td>
                    <button class="btn btn--sm btn--secondary" onclick="app.viewOrder(${order.id})">VIEW</button>
                </td>
            </tr>
        `).join('');
    }

    addFarmer(form) {
        const formData = new FormData(form);
        const newFarmer = {
            id: this.farmers.length + 1,
            name: formData.get('name').toUpperCase(),
            location: formData.get('location').toUpperCase(),
            phone: formData.get('phone'),
            email: formData.get('email'),
            crops: formData.get('crops').toUpperCase().split(',').map(crop => crop.trim()),
            joinDate: new Date().toISOString().split('T')[0],
            rating: 4.0,
            totalSales: 0
        };
        
        this.farmers.push(newFarmer);
        localStorage.setItem('agroDealsFarmers', JSON.stringify(this.farmers));
        this.renderFarmersTable();
        this.closeModal('addFarmerModal');
        this.showToast('FARMER ADDED SUCCESSFULLY!', 'success');
        form.reset();
    }

    addProduct(form) {
        const formData = new FormData(form);
        const newProduct = {
            id: this.products.length + 1,
            name: formData.get('name').toUpperCase(),
            category: formData.get('category'),
            price: parseFloat(formData.get('price')),
            originalPrice: parseFloat(formData.get('price')),
            image: formData.get('image'),
            farmer: "ADMIN ADDED",
            location: "INDIA",
            organic: formData.get('category') === 'organic',
            rating: 4.5,
            expiryDate: formData.get('expiryDate'),
            stock: parseInt(formData.get('stock')),
            unit: formData.get('unit'),
            discount: 0
        };
        
        this.products.push(newProduct);
        localStorage.setItem('agroDealsProducts', JSON.stringify(this.products));
        this.renderProductsTable();
        this.closeModal('addProductModal');
        this.showToast('PRODUCT ADDED SUCCESSFULLY!', 'success');
        form.reset();
    }

    editFarmer(farmerId) {
        this.showToast('EDIT FARMER FEATURE COMING SOON!', 'info');
    }

    editProduct(productId) {
        this.showToast('EDIT PRODUCT FEATURE COMING SOON!', 'info');
    }

    deleteFarmer(farmerId) {
        if (confirm('ARE YOU SURE YOU WANT TO DELETE THIS FARMER?')) {
            this.farmers = this.farmers.filter(farmer => farmer.id !== farmerId);
            localStorage.setItem('agroDealsFarmers', JSON.stringify(this.farmers));
            this.renderFarmersTable();
            this.showToast('FARMER DELETED SUCCESSFULLY!', 'success');
        }
    }

    deleteProduct(productId) {
        if (confirm('ARE YOU SURE YOU WANT TO DELETE THIS PRODUCT?')) {
            this.products = this.products.filter(product => product.id !== productId);
            localStorage.setItem('agroDealsProducts', JSON.stringify(this.products));
            this.renderProductsTable();
            this.showToast('PRODUCT DELETED SUCCESSFULLY!', 'success');
        }
    }

    viewOrder(orderId) {
        this.showToast(`VIEWING ORDER #${orderId}`, 'info');
    }

    // Payment Methods
    renderPaymentMethods() {
        const container = document.getElementById('paymentMethods');
        if (!container) return;
        
        container.innerHTML = this.paymentMethods.map(method => `
            <div class="payment-method" data-method="${method.id}" onclick="app.selectPaymentMethod('${method.id}')">
                <div class="payment-method-header">
                    <div class="payment-icon">${method.icon}</div>
                    <div class="payment-info">
                        <h4>${method.name}</h4>
                        <p>${method.description}</p>
                    </div>
                </div>
            </div>
        `).join('');
    }

    selectPaymentMethod(methodId) {
        document.querySelectorAll('.payment-method').forEach(method => {
            method.classList.remove('selected');
        });
        const selectedMethod = document.querySelector(`[data-method="${methodId}"]`);
        if (selectedMethod) {
            selectedMethod.classList.add('selected');
        }
        this.selectedPaymentMethod = methodId;
    }

    renderCheckoutItems() {
        const container = document.getElementById('checkoutItems');
        if (!container) return;
        
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        container.innerHTML = `
            ${this.cart.map(item => `
                <div class="checkout-item" style="display: flex; align-items: center; margin-bottom: 12px; padding: 8px; border: 1px solid var(--color-border); border-radius: var(--radius-base);">
                    <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; border-radius: 4px;">
                    <div style="flex: 1; margin-left: 12px;">
                        <div style="font-weight: 600; font-size: 14px;">${item.name}</div>
                        <div style="color: #666; font-size: 12px;">QTY: ${item.quantity} × ₹${item.price}</div>
                    </div>
                    <div style="font-weight: 600;">₹${(item.price * item.quantity).toFixed(2)}</div>
                </div>
            `).join('')}
        `;
        
        const totalEl = document.getElementById('checkoutTotal');
        if (totalEl) totalEl.textContent = `₹${subtotal.toFixed(2)}`;
    }

    proceedToCheckout() {
        if (this.cart.length === 0) {
            this.showToast('YOUR CART IS EMPTY!', 'error');
            return;
        }
        this.showCheckout();
    }

    placeOrder() {
        if (!this.selectedPaymentMethod) {
            this.showToast('PLEASE SELECT A PAYMENT METHOD!', 'error');
            return;
        }

        const addressForm = document.getElementById('addressForm');
        if (!addressForm || !addressForm.checkValidity()) {
            this.showToast('PLEASE FILL ALL DELIVERY DETAILS!', 'error');
            return;
        }

        if (this.selectedPaymentMethod === 'upi') {
            this.showPaymentModal('upi');
        } else if (this.selectedPaymentMethod === 'card') {
            this.showPaymentModal('card');
        } else {
            this.processOrder();
        }
    }

    showPaymentModal(method) {
        const modal = document.getElementById('paymentModal');
        const upiContent = document.getElementById('upiPayment');
        const cardContent = document.getElementById('cardPayment');
        
        if (upiContent && cardContent) {
            if (method === 'upi') {
                upiContent.classList.remove('hidden');
                cardContent.classList.add('hidden');
            } else {
                upiContent.classList.add('hidden');
                cardContent.classList.remove('hidden');
            }
        }
        
        if (modal) modal.classList.remove('hidden');
    }

    processUPIPayment() {
        const upiId = document.getElementById('upiId');
        if (upiId && !upiId.value && !confirm('PROCEED WITHOUT UPI ID? (QR CODE PAYMENT)')) {
            return;
        }
        
        this.showPaymentSuccess();
    }

    processCardPayment() {
        this.showPaymentSuccess();
    }

    showPaymentSuccess() {
        this.closeModal('paymentModal');
        this.showToast('PAYMENT SUCCESSFUL! REDIRECTING TO RAZORPAY...', 'success');
        
        setTimeout(() => {
            this.processOrder();
        }, 2000);
    }

    processOrder() {
        const newOrder = {
            id: this.orders.length + 1,
            customerName: this.currentUser || "GUEST USER",
            items: [...this.cart],
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'pending',
            date: new Date().toISOString(),
            paymentMethod: this.selectedPaymentMethod,
            qrCode: this.generateOrderQR()
        };
        
        this.orders.push(newOrder);
        localStorage.setItem('agroDealsOrders', JSON.stringify(this.orders));
        
        // Clear cart
        this.cart = [];
        this.saveCartToStorage();
        this.updateCartCount();
        
        this.showToast('ORDER PLACED SUCCESSFULLY!', 'success');
        this.showOrders();
    }

    generateOrderQR() {
        return `ORDER-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    renderOrders() {
        const container = document.getElementById('ordersList');
        if (!container) return;
        
        if (this.orders.length === 0) {
            container.innerHTML = `
                <div class="empty-orders" style="text-align: center; padding: 40px;">
                    <h3>NO ORDERS YET</h3>
                    <p>PLACE YOUR FIRST ORDER TO SEE IT HERE!</p>
                    <button class="btn btn--primary" onclick="app.showProducts()">START SHOPPING</button>
                </div>
            `;
        } else {
            container.innerHTML = this.orders.slice().reverse().map(order => `
                <div class="order-card animate-fade-in">
                    <div class="order-header">
                        <div class="order-id">ORDER #${order.id}</div>
                        <div class="order-status ${order.status}">${order.status.toUpperCase()}</div>
                    </div>
                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <div class="order-item-image">
                                    <img src="${item.image}" alt="${item.name}">
                                </div>
                                <div>
                                    <strong>${item.name}</strong><br>
                                    <small>QTY: ${item.quantity} × ₹${item.price} = ₹${(item.quantity * item.price).toFixed(2)}</small>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-details">
                        <p><strong>ORDER DATE:</strong> ${this.formatDate(order.date)}</p>
                        <p><strong>PAYMENT METHOD:</strong> ${order.paymentMethod.toUpperCase()}</p>
                        <p><strong>QR CODE:</strong> ${order.qrCode}</p>
                    </div>
                    <div class="order-total">TOTAL: ₹${order.total.toFixed(2)}</div>
                </div>
            `).join('');
        }
    }

    // Utility Methods
    isExpiringSoon(expiryDate) {
        const expiry = new Date(expiryDate);
        const today = new Date();
        const diffTime = expiry - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays <= 2 && diffDays >= 0;
    }

    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    }

    searchProducts(query) {
        if (!query) {
            if (this.currentPage === 'productsPage') {
                this.renderAllProducts();
            }
            return;
        }
        
        const filteredProducts = this.products.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.farmer.toLowerCase().includes(query.toLowerCase()) ||
            product.category.toLowerCase().includes(query.toLowerCase())
        );
        
        // If not on products page, switch to it
        if (this.currentPage !== 'productsPage') {
            this.showProducts();
            setTimeout(() => {
                const container = document.getElementById('allProducts');
                if (container) {
                    container.innerHTML = filteredProducts.map(product => this.createProductCard(product)).join('');
                }
            }, 100);
        } else {
            const container = document.getElementById('allProducts');
            if (container) {
                container.innerHTML = filteredProducts.map(product => this.createProductCard(product)).join('');
            }
        }
        
        this.showToast(`FOUND ${filteredProducts.length} PRODUCTS FOR "${query.toUpperCase()}"`, 'info');
    }

    filterProducts() {
        this.renderAllProducts();
    }

    filterByCategory(category) {
        this.showProducts();
        setTimeout(() => {
            const categoryFilter = document.getElementById('categoryFilter');
            if (categoryFilter) {
                if (category.includes('vegetables')) {
                    categoryFilter.value = 'vegetables';
                } else if (category.includes('fruits')) {
                    categoryFilter.value = 'fruits';
                } else if (category.includes('organic')) {
                    categoryFilter.value = 'organic';
                }
                this.filterProducts();
            }
        }, 100);
    }

    applyRedeemCode() {
        const codeInput = document.getElementById('redeemCode');
        if (!codeInput) return;
        
        const code = codeInput.value.toUpperCase();
        const redeemCode = this.redeemCodes.find(r => r.code === code);
        
        if (!redeemCode) {
            this.showToast('INVALID REDEEM CODE!', 'error');
            return;
        }
        
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        if (subtotal < redeemCode.minOrder) {
            this.showToast(`MINIMUM ORDER OF ₹${redeemCode.minOrder} REQUIRED!`, 'error');
            return;
        }
        
        const discountEl = document.getElementById('cartDiscount');
        const totalEl = document.getElementById('cartTotal');
        
        if (discountEl) discountEl.textContent = `₹${redeemCode.discount}`;
        if (totalEl) totalEl.textContent = `₹${(subtotal - redeemCode.discount).toFixed(2)}`;
        
        this.showToast('REDEEM CODE APPLIED SUCCESSFULLY!', 'success');
        codeInput.value = '';
    }

    // Modal Methods
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('hidden');
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('hidden');
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }

    // UI Helper Methods
    updateCartCount() {
        const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const cartCountEl = document.getElementById('cartCount');
        if (cartCountEl) cartCountEl.textContent = count;
    }

    updateWishlistCount() {
        const wishlistCountEl = document.getElementById('wishlistCount');
        if (wishlistCountEl) wishlistCountEl.textContent = this.wishlist.length;
    }

    updateProductCardButton(productId, isInCart) {
        const button = document.querySelector(`[data-product-id="${productId}"]`);
        if (button) {
            button.textContent = isInCart ? 'REMOVE FROM CART' : 'ADD TO CART';
            button.classList.toggle('added', isInCart);
            button.onclick = () => isInCart ? this.removeFromCart(productId) : this.addToCart(productId);
        }
    }

    updateWishlistButton(productId, isInWishlist) {
        const buttons = document.querySelectorAll(`[onclick*="toggleWishlist(${productId})"]`);
        buttons.forEach(button => {
            button.classList.toggle('active', isInWishlist);
            button.title = isInWishlist ? 'Remove from wishlist' : 'Add to wishlist';
        });
    }

    animateCartIcon() {
        const cartIcon = document.querySelector('.action-btn[onclick*="showCart"]');
        if (cartIcon) {
            cartIcon.classList.add('animate-bounce');
            setTimeout(() => cartIcon.classList.remove('animate-bounce'), 1000);
        }
    }

    showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        const icon = toast.querySelector('.toast-icon');
        const messageEl = toast.querySelector('.toast-message');
        
        if (!toast || !icon || !messageEl) return;
        
        // Set icon based on type
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        toast.className = `toast ${type}`;
        icon.className = `toast-icon ${icons[type]}`;
        messageEl.textContent = message;
        
        toast.classList.remove('hidden');
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 300);
        }, 3000);
    }

    // Authentication Methods
    handleLogin(form) {
        const email = form.querySelector('input[type="email"]').value;
        const role = form.querySelector('#userRole').value;
        
        this.currentUser = email.split('@')[0].toUpperCase();
        const currentUserEl = document.getElementById('currentUser');
        if (currentUserEl) currentUserEl.textContent = this.currentUser;
        
        this.showToast(`WELCOME ${this.currentUser}!`, 'success');
        
        // Navigate based on role
        if (role === 'admin') {
            this.showAdminDashboard();
        } else if (role === 'farmer') {
            this.showFarmerPortal();
        } else {
            this.showHome();
        }
    }

    logout() {
        this.currentUser = null;
        const currentUserEl = document.getElementById('currentUser');
        if (currentUserEl) currentUserEl.textContent = 'GUEST';
        this.showToast('LOGGED OUT SUCCESSFULLY!', 'info');
        this.showHome();
    }

    // Admin Tab Management
    showAdminTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.admin-tab-content').forEach(content => content.classList.remove('active'));
        
        const tabBtn = document.querySelector(`[onclick*="'${tabName}'"]`);
        const tabContent = document.getElementById(`${tabName}Tab`);
        
        if (tabBtn) tabBtn.classList.add('active');
        if (tabContent) tabContent.classList.add('active');
    }

    // Farmer Portal Methods
    renderFarmerDashboard() {
        const farmerProducts = this.products.filter(p => p.farmer === (this.currentUser || 'ADMIN'));
        const farmerEarnings = farmerProducts.reduce((sum, product) => sum + (product.price * 10), 0); // Mock calculation
        const farmerOrdersCount = Math.floor(Math.random() * 50) + 10; // Mock data
        
        const farmerProductsEl = document.getElementById('farmerProducts');
        const farmerEarningsEl = document.getElementById('farmerEarnings');
        const farmerOrdersEl = document.getElementById('farmerOrders');
        
        if (farmerProductsEl) farmerProductsEl.textContent = farmerProducts.length;
        if (farmerEarningsEl) farmerEarningsEl.textContent = `₹${farmerEarnings.toLocaleString()}`;
        if (farmerOrdersEl) farmerOrdersEl.textContent = farmerOrdersCount;
        
        const container = document.getElementById('farmerProductsGrid');
        if (container) {
            container.innerHTML = farmerProducts.map(product => this.createProductCard(product)).join('');
        }
    }

    // Storage Methods
    saveCartToStorage() {
        localStorage.setItem('agroDealsCart', JSON.stringify(this.cart));
    }

    saveWishlistToStorage() {
        localStorage.setItem('agroDealsWishlist', JSON.stringify(this.wishlist));
    }

    // Mobile Menu
    toggleMobileMenu() {
        const navMenu = document.getElementById('navMenu');
        if (navMenu) navMenu.classList.toggle('show');
    }

    toggleUserMenu() {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) dropdown.classList.toggle('show');
    }
}

// Global Functions (called from HTML)
function showHome() { if (window.app) window.app.showHome(); }
function showProducts() { if (window.app) window.app.showProducts(); }
function showFarmers() { if (window.app) window.app.showFarmers(); }
function showOrders() { if (window.app) window.app.showOrders(); }
function showProfile() { if (window.app) window.app.showProfile(); }
function showLogin() { if (window.app) window.app.showLogin(); }
function showSignup() { if (window.app) window.app.showLogin(); } // For now, same as login
function showCart() { if (window.app) window.app.showCart(); }
function showWishlist() { if (window.app) window.app.showWishlist(); }
function showAdminDashboard() { if (window.app) window.app.showAdminDashboard(); }
function showFarmerPortal() { if (window.app) window.app.showFarmerPortal(); }
function showAddFarmerModal() { if (window.app) window.app.showModal('addFarmerModal'); }
function showAddProductModal() { if (window.app) window.app.showModal('addProductModal'); }
function showFarmerProfile() { if (window.app) window.app.showToast('PROFILE UPDATE FEATURE COMING SOON!', 'info'); }
function closeModal(modalId) { if (window.app) window.app.closeModal(modalId); }
function showAdminTab(tabName) { if (window.app) window.app.showAdminTab(tabName); }
function proceedToCheckout() { if (window.app) window.app.proceedToCheckout(); }
function placeOrder() { if (window.app) window.app.placeOrder(); }
function processUPIPayment() { if (window.app) window.app.processUPIPayment(); }
function processCardPayment() { if (window.app) window.app.processCardPayment(); }
function applyRedeemCode() { if (window.app) window.app.applyRedeemCode(); }
function toggleMobileMenu() { if (window.app) window.app.toggleMobileMenu(); }
function toggleUserMenu() { if (window.app) window.app.toggleUserMenu(); }
function logout() { if (window.app) window.app.logout(); }

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    window.app = new AgroDealsApp();
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.user-menu')) {
            const dropdown = document.getElementById('userDropdown');
            if (dropdown) dropdown.classList.remove('show');
        }
    });
    
    // Add smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add loading animation for images
    document.addEventListener('error', function(e) {
        if (e.target.tagName === 'IMG') {
            e.target.src = 'https://via.placeholder.com/300x300/e5e5e5/999999?text=IMAGE+NOT+FOUND';
        }
    }, true);
});

// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
    // Handle navigation state if needed
});