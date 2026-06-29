// js/dataProvider.js

import { CONFIG } from './config.js';

/**
 * جلب جميع الأكلات (المنيو)
 * @returns {Promise<Array>} مصفوفة من وجبات الطعام
 */
export async function getMenu() {
    if (CONFIG.USE_SUPABASE) {
        // --- كود المرحلة الثانية (Supabase) ---
        // const { data, error } = await supabase.from('food_items').select('*').eq('is_available', true);
        // if (error) throw error;
        // return data;
    } else {
        // --- كود المرحلة الأولى (Local Prototype) ---
        let localItems = JSON.parse(localStorage.getItem('restaurant_custom_items')) || [];
        const response = await fetch('./data/menu.json');
        const defaultItems = await response.json();
        
        // تجميع الأصناف الافتراضية مع ما أضافه المسؤول محلياً واستبعاد المحذوف
        let deletedIds = JSON.parse(localStorage.getItem('restaurant_deleted_items')) || [];
        let combined = [...defaultItems, ...localItems].filter(item => !deletedIds.includes(item.id));
        return combined;
    }
}

/**
 * إضافة وجبة جديدة (تستخدمها لوحة التحكم)
 */
export async function addFoodItem(itemData) {
    if (CONFIG.USE_SUPABASE) {
        // المرحلة الثانية: إرسال مباشر لجدول سوبابيس
        // const { data, error } = await supabase.from('food_items').insert([itemData]);
    } else {
        // المرحلة الأولى: حفظ في المصفوفة المحلية بـ LocalStorage
        let localItems = JSON.parse(localStorage.getItem('restaurant_custom_items')) || [];
        itemData.id = 'local_' + Date.now(); // توليد معرف مؤقت
        localItems.push(itemData);
        localStorage.setItem('restaurant_custom_items', JSON.stringify(localItems));
        return itemData;
    }
}

/**
 * تعديل أو حذف العناصر (تتبع نفس المنطق الشرطي وبنفس المخرجات)
 */
export async function updateFoodItem(id, updatedData) { /* ... */ }
export async function deleteFoodItem(id) { /* ... */ }