// js/admin.js

import { CONFIG } from './config.js';
import { getMenu, addFoodItem, deleteFoodItem } from './dataProvider.js';

let currentMenu = [];

document.addEventListener('DOMContentLoaded', () => {
    checkAuthSession();
    setupAdminEventListeners();
});

// التحقق مما إذا كان المسؤول قد سجل دخوله مسبقاً في هذا المتصفح
function checkAuthSession() {
    const isLogged = localStorage.getItem('admin_authenticated') === 'true';
    if (isLogged) {
        showDashboard();
    } else {
        showLogin();
    }
}

function showLogin() {
    document.getElementById('login-section').classList.remove('hidden');
    document.getElementById('dashboard-section').classList.add('hidden');
}

function showDashboard() {
    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('dashboard-section').classList.remove('hidden');
    loadAdminMenu();
}

// جلب المنيو لعرضه داخل لوحة التحكم مع أزرار الحذف
async function loadAdminMenu() {
    const loading = document.getElementById('admin-loading');
    const listContainer = document.getElementById('admin-food-list');
    
    loading.classList.remove('hidden');
    listContainer.classList.add('hidden');
    
    currentMenu = await getMenu();
    
    loading.classList.add('hidden');
    listContainer.classList.remove('hidden');
    
    listContainer.innerHTML = '';
    
    if (currentMenu.length === 0) {
        listContainer.innerHTML = '<p class="text-center text-gray-500 py-6 text-sm">لا يوجد أي وجبات في المنيو حالياً</p>';
        return;
    }
    
    currentMenu.forEach(item => {
        const itemRowHTML = `
            <div class="flex items-center justify-between border-b pb-3 mb-3 hover:bg-gray-50 p-2 rounded-xl transition">
                <div class="flex items-center gap-3">
                    <img src="${item.image_url}" class="w-12 h-12 rounded-lg object-cover" alt="">
                    <div>
                        <h4 class="font-bold text-gray-800 text-sm">${item.title}</h4>
                        <p class="text-xs text-gray-400">${item.category} • <span class="text-green-600 font-semibold">${item.price} ل.س</span></p>
                    </div>
                </div>
                <button onclick="window.handleDeleteFood('${item.id}')" class="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-bold transition">
                    حذف 🗑️
                </button>
            </div>
        `;
        listContainer.insertAdjacentHTML('beforeend', itemRowHTML);
    });
}

// إعداد مستمعي الأحداث للفورم والأزرار
function setupAdminEventListeners() {
    // زر تسجيل الدخول الثابت
    document.getElementById('login-btn').addEventListener('click', () => {
        const user = document.getElementById('admin-user').value;
        const pass = document.getElementById('admin-pass').value;
        const errorMsg = document.getElementById('login-error');
        
        if (user === CONFIG.ADMIN_USERNAME && pass === CONFIG.ADMIN_PASSWORD) {
            localStorage.setItem('admin_authenticated', 'true');
            errorMsg.classList.add('hidden');
            showDashboard();
        } else {
            errorMsg.classList.remove('hidden');
        }
    });

    // زر خروج من اللوحة
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('admin_authenticated');
        showLogin();
    });

    // فورم إضافة وجبة جديدة
    document.getElementById('add-food-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const saveBtn = document.getElementById('save-food-btn');
        saveBtn.innerText = "جاري الحفظ والرفع...";
        saveBtn.disabled = true;

        const newItem = {
            title: document.getElementById('food-title').value,
            category: document.getElementById('food-category').value,
            price: parseFloat(document.getElementById('food-price').value),
            image_url: document.getElementById('food-image').value,
            description: document.getElementById('food-desc').value
        };

        // إرسال البيانات للطبقة المجردة (تحفظ محلياً حالياً وسوبابيس مستقبلاً)
        await addFoodItem(newItem);
        
        // إعادة تهيئة الفورم وتحديث القائمة المعروضة للادارة
        document.getElementById('add-food-form').reset();
        saveBtn.innerText = "حفظ ونشر الوجبة 🚀";
        saveBtn.disabled = false;
        
        alert("تم إضافة الوجبة بنجاح، وستظهر فوراً في منيو الزبائن!");
        loadAdminMenu();
    });
}

// جعل دالة الحذف متاحة عالمياً لتعمل مع الـ onClick المولد برمجياً
window.handleDeleteFood = async (id) => {
    if (confirm("هل أنت متأكد من رغبتك في حذف هذه الوجبة نهائياً من المنيو؟")) {
        await deleteFoodItem(id);
        loadAdminMenu();
    }
};