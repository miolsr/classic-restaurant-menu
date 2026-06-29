// js/app.js

import { CONFIG } from './config.js';
import { getMenu } from './dataProvider.js';
import { addToCart, updateQuantity, checkoutViaWhatsApp } from './cart.js';

let fullMenu = [];
let activeCategory = 'الكل';

document.addEventListener('DOMContentLoaded', async () => {
    document.getElementById('restaurant-name-heading').innerText = CONFIG.RESTAURANT_NAME;

    fullMenu = await getMenu();
    
    document.getElementById('loading-indicator').classList.add('hidden');
    document.getElementById('food-grid').classList.remove('hidden');

    renderCategories();
    renderMenu();
    setupEventListeners();
});

function renderCategories() {
    const categoriesContainer = document.getElementById('categories-container');
    const categories = ['الكل', ...new Set(fullMenu.map(item => item.category))];
    
    categoriesContainer.innerHTML = '';
    categories.forEach(cat => {
        const isActive = cat === activeCategory;
        const btn = document.createElement('button');
        
        // الأزرار تأخذ ألوان تايلوند الكلاسيكية الفخمة مباشرة هنا
        btn.className = isActive 
            ? 'bg-amber-700 text-white px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shadow-sm transition' 
            : 'bg-white text-gray-600 border border-gray-200 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap hover:bg-gray-50 transition';
            
        btn.innerText = cat;
        btn.addEventListener('click', () => {
            activeCategory = cat;
            renderCategories();
            renderMenu();
        });
        categoriesContainer.appendChild(btn);
    });
}

function renderMenu() {
    const foodGrid = document.getElementById('food-grid');
    const searchQuery = document.getElementById('search-bar').value.toLowerCase();
    
    foodGrid.innerHTML = '';
    
    const filteredMenu = fullMenu.filter(item => {
        const matchesCategory = activeCategory === 'الكل' || item.category === activeCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery) || item.description.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (filteredMenu.length === 0) {
        foodGrid.innerHTML = '<p class="text-center text-gray-500 py-12 col-span-full">لم نجد أي وجبات تطابق بحثك حالياً</p>';
        return;
    }

    filteredMenu.forEach(item => {
        // الشارة الذهبية badge وزر الإضافة البني يعملان هنا مباشرة بقوة تايلوند المباشرة
        const cardHTML = `
            <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition flex flex-col justify-between">
                <img src="${item.image_url}" alt="${item.title}" class="w-full h-44 object-cover">
                <div class="p-4 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex justify-between items-start mb-1">
                            <h3 class="font-bold text-gray-800 text-base">${item.title}</h3>
                            <span class="bg-amber-50 text-amber-800 text-xs font-bold px-2 py-0.5 rounded-md whitespace-nowrap border border-amber-100">${item.price} ل.س</span>
                        </div>
                        <p class="text-gray-500 text-xs line-clamp-2 mb-4">${item.description}</p>
                    </div>
                    <button class="add-to-cart-btn w-full bg-stone-800 hover:bg-stone-900 text-white py-2 rounded-xl text-sm font-bold transition-colors duration-200" data-id="${item.id}">
                        إضافة للسلة 🛒
                    </button>
                </div>
            </div>
        `;
        foodGrid.insertAdjacentHTML('beforeend', cardHTML);
    });

    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemId = e.target.getAttribute('data-id');
            const selectedItem = fullMenu.find(i => i.id.toString() === itemId.toString());
            if (selectedItem) addToCart(selectedItem);
        });
    });
}

function setupEventListeners() {
    document.getElementById('search-bar').addEventListener('input', renderMenu);

    const drawer = document.getElementById('cart-drawer');
    document.getElementById('open-cart-btn').addEventListener('click', () => drawer.classList.remove('hidden'));
    document.getElementById('close-cart-btn').addEventListener('click', () => drawer.classList.add('hidden'));
    document.getElementById('close-cart-bg').addEventListener('click', () => drawer.classList.add('hidden'));

    document.getElementById('whatsapp-submit-btn').addEventListener('click', () => {
        const name = document.getElementById('customer-name').value;
        const address = document.getElementById('customer-address').value;
        checkoutViaWhatsApp(name, address);
    });
}

window.handleQtyChange = (id, change) => {
    updateQuantity(id, change);
};