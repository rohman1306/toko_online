/**
 * LUXESPACE - Core Script 2026
 * Handles: Cart Logic, Category Filtering, & WhatsApp Checkout
 */

document.addEventListener('DOMContentLoaded', () => {
    // === STATE MANAGEMENT ===
    let cart = [];

    // === DOM ELEMENTS ===
    const elements = {
        cartIcon: document.getElementById('cart-icon'),
        cartDrawer: document.getElementById('cart-drawer'),
        closeCart: document.getElementById('close-cart'),
        cartItems: document.getElementById('cart-items'),
        cartCount: document.getElementById('cart-count'),
        cartTotal: document.getElementById('cart-total'),
        filterLinks: document.querySelectorAll('.filter-link'),
        productCards: document.querySelectorAll('.card'),
        addButtons: document.querySelectorAll('.add-btn')
    };

    // === 1. DRAWER HANDLERS ===
    const toggleCart = (state) => {
        if (elements.cartDrawer) {
            elements.cartDrawer.classList.toggle('active', state);
        }
    };

    if (elements.cartIcon) elements.cartIcon.onclick = () => toggleCart(true);
    if (elements.closeCart) elements.closeCart.onclick = () => toggleCart(false);

    // === 2. FILTER LOGIC ===
    elements.filterLinks.forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            elements.filterLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const filter = link.dataset.filter;
            elements.productCards.forEach(card => {
                const isMatch = filter === 'all' || card.dataset.category === filter;
                card.style.display = isMatch ? 'block' : 'none';
                if (isMatch) card.style.animation = 'fadeIn 0.4s ease forwards';
            });
        };
    });

    // === 3. CART LOGIC ===
    const updateCartUI = () => {
        elements.cartItems.innerHTML = cart.length === 0 
            ? '<p class="empty-msg">Keranjang masih kosong.</p>' 
            : '';

        let total = 0;
        let count = 0;

        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            count += item.quantity;

            const cartRow = document.createElement('div');
            cartRow.className = 'cart-item-row';
            cartRow.style.cssText = "display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #f1f5f9;";
            
            cartRow.innerHTML = `
                <div>
                    <p style="margin:0; font-weight:600; font-size:14px; color:#0f172a;">${item.name}</p>
                    <small style="color:#64748b;">${item.quantity} x Rp ${item.price.toLocaleString('id-ID')}</small>
                </div>
                <button onclick="removeItem(${index})" style="background:none; border:none; color:#f43f5e; cursor:pointer; padding:5px;" title="Kurangi jumlah">
                    <i class="fa-solid ${item.quantity > 1 ? 'fa-minus' : 'fa-trash-can'}"></i>
                </button>
            `;
            elements.cartItems.appendChild(cartRow);
        });

        if (elements.cartCount) elements.cartCount.innerText = count;
        if (elements.cartTotal) elements.cartTotal.innerText = `Rp ${total.toLocaleString('id-ID')}`;
    };

    // Add to Cart Action
    elements.addButtons.forEach(btn => {
        btn.onclick = () => {
            const card = btn.closest('.card');
            const name = card.querySelector('h3').innerText;
            const priceText = card.querySelector('.price').innerText;
            const price = parseInt(priceText.replace(/[^0-9]/g, ''));
            
            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ name, price, quantity: 1 });
            }
            
            updateCartUI();
            toggleCart(true);
        };
    });

    // === 4. GLOBAL FUNCTIONS ===
    
    // Perbaikan: Logika hapus satu per satu
    window.removeItem = (index) => {
        if (cart[index].quantity > 1) {
            // Jika stok lebih dari 1, kurangi jumlahnya
            cart[index].quantity--;
        } else {
            // Jika tinggal 1, hapus baris produk
            cart.splice(index, 1);
        }
        updateCartUI();
    };

    window.checkoutWA = () => {
        if (cart.length === 0) return alert("Keranjang belanja kosong!");
        
        let message = "Halo Admin LuxeSpace, saya ingin memesan:\n\n";
        cart.forEach(item => {
            message += `• ${item.name} (${item.quantity}x) - Rp ${(item.price * item.quantity).toLocaleString('id-ID')}\n`;
        });
        message += `\n*Total Tagihan: ${elements.cartTotal.innerText}*`;
        
        const waUrl = `https://wa.me/628123456789?text=${encodeURIComponent(message)}`;
        window.open(waUrl, '_blank');
    };
});