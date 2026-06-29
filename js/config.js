// js/config.js

export const CONFIG = {
    // معلومات المطعم ورقم الواتساب (اكتب رقمك هنا مع رمز الدولة بدون أصفار أو علامة +)
    WHATSAPP_NUMBER: "966500000000", 
    RESTAURANT_NAME: "مطعم كاستيلو ريستوراند",
    
    // إعدادات الحماية الثابتة للوحة التحكم (المرحلة الأولى)
    ADMIN_USERNAME: "admin",
    ADMIN_PASSWORD: "123",

    // زر التبديل السحري للباك إند
    USE_SUPABASE: false, // غيّرها إلى true في المرحلة الثانية ليرتبط بقاعدة البيانات فوراً!
    
    // إعدادات Supabase المستقبلية (تُملأ في المرحلة الثانية)
    SUPABASE_URL: "https://your-project-id.supabase.co",
    SUPABASE_ANON_KEY: "your-actual-anon-key-here"
};