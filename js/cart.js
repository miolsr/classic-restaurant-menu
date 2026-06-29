// js/cart.js

import { CONFIG } from './config.js';

let cart = [];

export function getCart() { return cart; }

export function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) { existingItem.quantity += 1; } 
    else { cart.push({ ...item, quantity: 1 }); }
    updateCartUI();
}

export function updateQuantity(id, change) {
    const item = cart.find(cartItem => cartItem.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) { cart = cart.filter(cartItem => cartItem.id !== id); }
    }
    updateCartUI();
}

export function calculateTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function updateCartUI() {
    const cartCountElement = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total-price');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountElement) cartCountElement.innerText = totalItems;
    
    if (!cartItemsContainer) return;
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center text-gray-500 py-8">سلة التسوق فارغة حالياً</p>';
        cartTotalElement.innerText = '0';
        return;
    }
    
    cart.forEach(item => {
        const itemHTML = `
            <div class="flex items-center justify-between border-b pb-3 mb-3">
                <div class="flex items-center gap-3">
                    <img src="${item.image_url}" class="w-12 h-12 rounded-lg object-cover" alt="">
                    <div>
                        <h4 class="font-bold text-gray-800 text-sm">${item.title}</h4>
                        <p class="text-xs text-amber-800 font-semibold">${item.price} ل.س</p>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="window.handleQtyChange('${item.id}', 1)" class="w-6 h-6 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded font-bold flex items-center justify-center">+</button>
                    <span class="text-sm font-bold w-4 text-center">${item.quantity}</span>
                    <button onclick="window.handleQtyChange('${item.id}', -1)" class="w-6 h-6 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded font-bold flex items-center justify-center">-</button>
                </div>
            </div>
        `;
        cartItemsContainer.insertAdjacentHTML('beforeend', itemHTML);
    });
    
    cartTotalElement.innerText = calculateTotal();
}

export function checkoutViaWhatsApp(customerName, customerAddress) {
    if (cart.length === 0) { alert("سلتك فارغة!"); return; }
    if (!customerName.trim() || !customerAddress.trim()) { alert("يرجى ملء الاسم والعنوان بالكامل!"); return; }
    
    let message = `*طلب جديد من موقع المطعم التجريبي* 🍔\n`;
    message += `------------------------------------\n`;
    message += `👤 *بيانات العميل:*\n`;
    message += `• *الاسم:* ${customerName.trim()}\n`;
    message += `• *العنوان:* ${customerAddress.trim()}\n\n`;
    message += `🛒 *تفاصيل الطلبيّة:*\n`;
    
    cart.forEach(item => {
        message += `• ${item.quantity} × [ ${item.title} ] -> ${item.price * item.quantity} ل.س\n`;
    });
    
    message += `\n------------------------------------\n`;
    message += `💰 *الحساب الإجمالي:* *${calculateTotal()} ل.س*\n`;
    message += `------------------------------------\n`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
}