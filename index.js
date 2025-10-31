const express = require('express');
const cors = require('cors');

const app = express();

// تفعيل CORS للسماح للتطبيق واللوحة بالاتصال
app.use(cors());
app.use(express.json());

// تخزين البيانات (مؤقت - في production استخدم قاعدة بيانات)
let storyData = {
  levels: [
    {
      id: 1,
      name: "المستوى 1: قصص المبتدئين",
      color: 4283215696,
      gradient: {
        colors: [4283215696, 4283215696]
      },
      stories: []
    }
  ],
  lastUpdated: new Date().toISOString()
};

// 1. جلب جميع البيانات
app.get('/api/levels', (req, res) => {
  console.log('📥 تم طلب البيانات من التطبيق');
  res.json(storyData.levels);
});

// 2. جلب آخر وقت تحديث
app.get('/api/last-updated', (req, res) => {
  res.json({ lastUpdated: storyData.lastUpdated });
});

// 3. حفظ البيانات من اللوحة
app.post('/api/save', (req, res) => {
  try {
    console.log('💾 جاري حفظ البيانات من اللوحة...');
    
    storyData = {
      levels: req.body.levels,
      lastUpdated: new Date().toISOString()
    };
    
    console.log('✅ تم حفظ البيانات بنجاح');
    
    res.json({ 
      success: true, 
      message: 'تم حفظ البيانات بنجاح',
      lastUpdated: storyData.lastUpdated
    });
  } catch (error) {
    console.error('❌ خطأ في الحفظ:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// 4. جلب البيانات الكاملة
app.get('/api/all-data', (req, res) => {
  res.json(storyData);
});

// صفحة الاختبار
app.get('/', (req, res) => {
  res.send('🚀 خادم القصص يعمل بنجاح!');
});

module.exports = app;