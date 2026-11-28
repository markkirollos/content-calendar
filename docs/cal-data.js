/* cal-data.js — content pillars, per-niche topic seeds, platform/format mapping.
 * All editable; the engine reads only this file.
 */
(function (root) {
  "use strict";
  var DATA = {
    pillars: {
      educational:  { ar: "محتوى تعليمي", en: "Educational", formats: ["reels", "carousel"] },
      sales:        { ar: "بيع مباشر", en: "Sales", formats: ["reels", "post"] },
      engagement:   { ar: "تفاعل", en: "Engagement", formats: ["stories", "post"] },
      proof:        { ar: "إثبات وثقة", en: "Social proof", formats: ["post", "video"] },
      behind:       { ar: "خلف الكواليس", en: "Behind the scenes", formats: ["stories", "reels"] },
      trend:        { ar: "ترند ومناسبات", en: "Trend/seasonal", formats: ["reels"] }
    },
    // idea templates per pillar; {seed} gets a niche seed, {product} your product/service
    ideas: {
      educational: ["٣ نصائح سريعة عن {seed}", "غلطة شائعة في {seed} وإزاي تتجنبها", "إزاي تعمل {seed} خطوة بخطوة", "قبل وبعد: الفرق اللي بيعمله {seed}"],
      sales: ["عرض الأسبوع على {product}", "ليه الناس بتختار {product}؟ ٣ أسباب", "سؤال وجواب عن {product}", "قصة نجاح عميل مع {product}"],
      engagement: ["سؤال للجمهور: إيه رأيكم في {seed}؟", "اختار واحدة بس: A ولا B في {seed}", "تحدي الأسبوع: ورّينا {seed} بتاعك", "استطلاع: أكتر حاجة بتحبها في {seed}"],
      proof: ["ريفيو حقيقي من عميل عن {product}", "أرقام ونتائج: اللي حققناه في {seed}", "رد على أكتر سؤال بيتسأل عن {product}", "قصة عميل: من المشكلة للنتيجة مع {product}"],
      behind: ["يوم في شغلنا: إزاي بنجهز {seed}", "الفريق ورا {product}", "مراحل شغل {seed} من الأول للآخر", "حاجة بتتعمل غلط كتير في {seed} — واحنا بنعملها إزاي"],
      trend: ["بوست مناسبة الأسبوع مع لمسة {seed}", "ترند رائج + {seed} بشكلنا", "رد سريع على موضوع الساعة في مجال {seed}"]
    },
    seeds: {
      food: ["الوصفات السريعة", "تنظيم المطبخ", "الأكلات الشعبية", "الميل بريب", "الحلويات الشرقية", "القهوة المختصة"],
      travel: ["تجهيز الشنطة", "أرخص الوجهات", "تصوير الرحلات", "السفر الفردي", "الأماكن المخفية", "أخطاء المسافرين"],
      tech: ["الذكاء الاصطناعي", "أدوات الإنتاجية", "أمان الحسابات", "موبايلك الذكي", "السوشيال ميديا", "الشغل عن بعد"],
      beauty: ["العناية بالبشرة", "روتين الصباح", "المكونات الطبيعية", "أخطاء المكياج", "الحماية من الشمس", "العناية بالشعر"],
      education: ["تنظيم الوقت", "المذاكرة الفعالة", "التعلم أونلاين", "مهارات العرض", "اللغة الإنجليزية", "التسويق بالمحتوى"],
      finance: ["الميزانية الشهرية", "الادخار", "الاستثمار للمبتدئين", "الدخل الجانبي", "أسعار الدولار", "ثقافة الاستهلاك"],
      fitness: ["تمارين البيت", "الإحماء الصح", "الأكل قبل التمرين", "الثبات والاستمرارية", "النوم والتعافي", "أخطاء الجيم"],
      comedy: ["مواقف يومية", "الشغل من البيت", "العيلة المصرية", "المواصلات", "أعذار التأخير", "مقارنات زمان ودلوقتي"],
      lifestyle: ["الروتين الصباحي", "تنظيم البيت", "الإنتاجية", "العلاقات", "تطوير الذات", "يوميات الشغل"],
      gaming: ["ألعاب الموبايل", "إعدادات الجهاز", "بطولات", "أخبار الألعاب", "مراجعة ألعاب", "نصائح للمبتدئين"]
    },
    // preferred posting days per posts-per-week (0=Sunday ... 6=Saturday)
    postingDays: { 1: [1], 2: [1, 3], 3: [0, 2, 4], 4: [0, 2, 4, 6], 5: [0, 1, 2, 3, 4], 6: [0, 1, 2, 3, 4, 5], 7: [0, 1, 2, 3, 4, 5, 6] },
    platformFormats: {
      instagram: ["reels", "carousel", "stories", "post"],
      tiktok: ["reels"],
      facebook: ["post", "reels", "stories"],
      x: ["post"],
      linkedin: ["post", "carousel"],
      youtube: ["video"]
    },
    formatAr: { reels: "ريلز", carousel: "كاروسيل", stories: "ستوري", post: "بوست", video: "فيديو" },
    platformAr: { instagram: "انستجرام", tiktok: "تيك توك", facebook: "فيسبوك", x: "إكس", linkedin: "لينكدإن", youtube: "يوتيوب" }
  };
  if (typeof module !== "undefined" && module.exports) { module.exports = DATA; }
  else { root.CAL_DATA = DATA; }
})(typeof self !== "undefined" ? self : this);
