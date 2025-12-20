```javascript
// آرایه محصولات
const products = [
    {
        id: 1,
        name: "سانسوریا",
        shortDescription: "گیاه مقاوم و مناسب برای تصفیه هوا",
        fullDescription: "سانسوریا یا زبان مادرشوهر از گیاهان بسیار مقاوم و مناسب برای مبتدیان است. این گیاه نیاز به نور غیرمستقیم دارد و آبیاری آن هر دو هفته یکبار کافی است. سانسوریا توانایی بالایی در تصفیه هوا و حذف فرمالدئید و بنزن دارد.",
        price: 85000,
        images: [
            "https://images/sansevieria.jpg"
            "https://images/sansevieria1-1.jpg"
            "https://images.sansevieria 1-1.jpg"
        ],
        category: "گیاهان مقاوم",
        careLevel: "آسان",
        light: "نور غیرمستقیم",
        watering: "هر دو هفته یکبار",
        height: "30-40 سانتی‌متر",
        potSize: "12 سانتی‌متر"
    },
    {
        id: 2,
        name: "پتوس",
        shortDescription: "گیاه رونده و سریع الرشد",
        fullDescription: "پتوس از گیاهان محبوب آپارتمانی است که رشد سریعی دارد و به صورت رونده یا آویز قابل نگهداری است. این گیاه به نور متوسط نیاز دارد و خاک آن باید بین دو آبیاری خشک شود. پتوس در تصفیه هوا مؤثر است.",
        price: 65000,
        images: [
            "https://images/sansevieria1.jpg",
            "https://images/sansevieria1-2.jpg",
            "https://images/sansevieria1-2.jpg"
        ],
        category: "گیاهان رونده",
        careLevel: "آسان",
        light: "نور متوسط",
        watering: "هفته‌ای یکبار",
        height: "20-30 سانتی‌متر",
        potSize: "10 سانتی‌متر"
    },
    {
        id: 3,
        name: "فیکوس الاستیکا",
        shortDescription: "گیاه برگ پهن با برگ‌های براق",
        fullDescription: "فیکوس الاستیکا یا درخت کائوچو گیاهی با برگ‌های پهن، ضخیم و براق است. این گیاه نیاز به نور غیرمستقیم و آبیاری منظم دارد. رشد نسبتاً سریعی دارد و می‌تواند تا ارتفاع زیادی رشد کند.",
        price: 120000,
        images: [
            "https://images/sansevieria1.jpg",
            "https://images/sansevieria1-3.jpg",
            "https://images/sansevieria1-3.jpg"
        ],
        category: "درختچه‌های آپارتمانی",
        careLevel: "متوسط",
        light: "نور غیرمستقیم",
        watering: "هر 10 روز یکبار",
        height: "40-50 سانتی‌متر",
        potSize: "15 سانتی‌متر"
    },
    {
        id: 4,
        name: "اسپاتی فیلوم",
        shortDescription: "گیاه گل‌دهنده با گل‌های سفید",
        fullDescription: "اسپاتی فیلوم یا گیاه صلح، گیاهی گل‌دهنده با گل‌های سفید رنگ است. این گیاه به نور متوسط و رطوبت نسبتاً بالا نیاز دارد. در تصفیه هوا بسیار مؤثر است و به صورت طبیعی گل می‌دهد.",
        price: 95000,
        images: [
            "https://images/sansevieria2.jpg",
            "https://images/sansevieria2-1.jpg",
            "https://images/sansevieria2-1.jpg"
        ],
        category: "گیاهان گل‌دهنده",
        careLevel: "متوسط",
        light: "نور متوسط",
        watering: "هفته‌ای یکبار",
        height: "30-40 سانتی‌متر",
        potSize: "12 سانتی‌متر"
    },
    {
        id: 5,
        name: "آگلونما",
        shortDescription: "گیاه مقاوم با برگ‌های ابلق",
        fullDescription: "آگلونما از گیاهان بسیار مقاوم با برگ‌های ابلق سبز و کرمی است. این گیاه به نور کم مقاوم است و برای فضاهای کم نور مناسب می‌باشد. رشد کندی دارد و نگهداری آن آسان است.",
        price: 110000,
        images: [
            "https://images/sansevieria2.jpg",
            "https://images/sansevieria2-2.jpg",
            "https://images/sansevieria2-2.jpg"
        ],
        category: "گیاهان مقاوم",
        careLevel: "آسان",
        light: "نور کم تا متوسط",
        watering: "هر 10 روز یکبار",
        height: "25-35 سانتی‌متر",
        potSize: "12 سانتی‌متر"
    },
    {
        id: 6,
        name: "دراسنا",
        shortDescription: "گیاه بلند با برگ‌های نواری",
        fullDescription: "دراسنا از گیاهان آپارتمانی محبوب با برگ‌های بلند و نواری شکل است. این گیاه به نور غیرمستقیم نیاز دارد و در تصفیه هوا مؤثر است. رشد نسبتاً کندی دارد و برای سال‌ها قابل نگهداری است.",
        price: 135000,
        images: [
            "https://images/sansevieria2.jpg",
            "https://images/sansevieria2-3.jpg",
            "https://images/sansevieria2-3.jpg"
        ],
        category: "درختچه‌های آپارتمانی",
        careLevel: "متوسط",
        light: "نور غیرمستقیم",
        watering: "هر دو هفته یکبار",
        height: "50-60 سانتی‌متر",
        potSize: "18 سانتی‌متر"
    },
    {
        id: 7,
        name: "کاکتوس",
        shortDescription: "گیاه مقاوم به خشکی",
        fullDescription: "کاکتوس‌ها گیاهان مقاوم به خشکی هستند که نیاز به آبیاری کمی دارند. این گیاهان به نور مستقیم خورشید نیاز دارند و در انواع مختلفی موجود هستند. مناسب برای افرادی که وقت کمی برای نگهداری گیاه دارند.",
        price: 45000,
        images: [
            "https://images/sansevieria3.jpg",
            "https://images/sansevieria3-1.jpg",
            "https://images/sansevieria3-1.jpg"
        ],
        category: "کاکتوس و ساکولنت",
        careLevel: "آسان",
        light: "نور مستقیم",
        watering: "هر 3 هفته یکبار",
        height: "10-15 سانتی‌متر",
        potSize: "8 سانتی‌متر"
    },
    {
        id: 8,
        name: "آلوئه ورا",
        shortDescription: "گیاه دارویی با خواص درمانی",
        fullDescription: "آلوئه ورا گیاهی با خواص درمانی فراوان است. ژل داخل برگ‌های آن برای سوختگی، بریدگی و مشکلات پوستی استفاده می‌شود. این گیاه به نور زیاد و آبیاری کم نیاز دارد.",
        price: 75000,
        images: [
            "https://images/sansevieria3.jpg",
            "https://images/sansevieria3-2.jpg",
            "https://images/sansevieria3-2.jpg"
        ],
        category: "گیاهان دارویی",
        careLevel: "آسان",
        light: "نور زیاد",
        watering: "هر 3 هفته یکبار",
        height: "20-25 سانتی‌متر",
        potSize: "10 سانتی‌متر"
    },
    {
        id: 9,
        name: "بگونیا",
        shortDescription: "گیاه گل‌دهنده با رنگ‌های متنوع",
        fullDescription: "بگونیا گیاهی گل‌دهنده با گل‌های رنگارنگ است. این گیاه به نور غیرمستقیم و رطوبت متوسط نیاز دارد. در فصول گرم سال گل‌دهی بیشتری دارد و برای بالکن و تراس نیز مناسب است.",
        price: 80000,
        images: [
            "https://images/sansevieria3.jpg",
            "https://images/sansevieria3-3.jpg",
            "https://images/sansevieria3-3.jpg"
        ],
        category: "گیاهان گل‌دهنده",
        careLevel: "متوسط",
        light: "نور غیرمستقیم",
        watering: "هفته‌ای یکبار",
        height: "20-30 سانتی‌متر",
        potSize: "10 سانتی‌متر"
    },
    {
        id: 10,
        name: "فیلودندرون",
        shortDescription: "گیاه رونده با برگ‌های قلبی شکل",
        fullDescription: "فیلودندرون گیاهی رونده با برگ‌های سبز تیره و قلبی شکل است. این گیاه رشد سریعی دارد و به صورت آویز بسیار زیبا می‌شود. به نور متوسط و آبیاری منظم نیاز دارد.",
        price: 70000,
        images: [
            "https://images/sansevieria4.jpg",
            "https://images/sansevieria4-1.jpg",
            "https://images/sansevieria4-1.jpg"
        ],
        category: "گیاهان رونده",
        careLevel: "آسان",
        light: "نور متوسط",
        watering: "هفته‌ای یکبار",
        height: "25-35 سانتی‌متر",
        potSize: "10 سانتی‌متر"
    },
    {
        id: 11,
        name: "زامیفولیا",
        shortDescription: "گیاه بسیار مقاوم با نیاز آبی کم",
        fullDescription: "زامیفولیا یا گیاه ZZ از مقاوم‌ترین گیاهان آپارتمانی است. این گیاه به نور کم مقاوم است و نیاز آبی بسیار کمی دارد. برگ‌های براق و چرمی آن ظاهری مدرن به فضا می‌بخشد.",
        price: 125000,
        images: [
            "https://images/sansevieria4.jpg",
            "https://images/sansevieria4-2.jpg",
            "https://images/sansevieria4-2.jpg"
        ],
        category: "گیاهان مقاوم",
        careLevel: "آسان",
        light: "نور کم تا متوسط",
        watering: "هر 3 هفته یکبار",
        height: "30-40 سانتی‌متر",
        potSize: "14 سانتی‌متر"
    },
    {
        id: 12,
        name: "مارانتا",
        shortDescription: "گیاه با برگ‌های رنگارنگ و نقوش جذاب",
        fullDescription: "مارانتا گیاهی با برگ‌های رنگارنگ و نقوش زیبا است. این گیاه به رطوبت بالا و نور غیرمستقیم نیاز دارد. در شب برگ‌های خود را جمع می‌کند که به آن حرکت گیاه می‌گویند.",
        price: 90000,
        images: [
            "https://images/sansevieria4.jpg",
            "https://images/sansevieria4-3.jpg",
            "https://images/sansevieria4-3.jpg"
        ],
        category: "گیاهان رنگارنگ",
        careLevel: "متوسط",
        light: "نور غیرمستقیم",
        watering: "هر 10 روز یکبار",
        height: "20-30 سانتی‌متر",
        potSize: "12 سانتی‌متر"
    },
    {
        id: 13,
        name: "پپرومیا",
        shortDescription: "گیاه کوچک با برگ‌های ضخیم",
        fullDescription: "پپرومیا گیاهی کوچک با برگ‌های ضخیم و گوشتی است. این گیاه به نور متوسط و آبیاری کم نیاز دارد. رشد کندی دارد و برای فضاهای کوچک مانند میز کار مناسب است.",
        price: 55000,
        images: [
            "https://images/sansevieria5.jpg",
            "https://images/sansevieria5-1.jpg",
            "https://images/sansevieria5-1.jpg"
        ],
        category: "گیاهان کوچک",
        careLevel: "آسان",
        light: "نور متوسط",
        watering: "هر دو هفته یکبار",
        height: "15-20 سانتی‌متر",
        potSize: "8 سانتی‌متر"
    },
    {
        id: 14,
        name: "کراسولا",
        shortDescription: "ساکولنت زیبا با برگ‌های سکه‌ای",
        fullDescription: "کراسولا یا گیاه یشم، ساکولنتی زیبا با برگ‌های سبز سکه‌ای شکل است. این گیاه نماد ثروت و خوش‌شانسی در فرهنگ چینی است. به نور زیاد و آبیاری کم نیاز دارد.",
        price: 65000,
        images: [
            "https://images/sansevieria5.jpg",
            "https://images/sansevieria5-2.jpg",
            "https://images/sansevieria5-2.jpg"
        ],
        category: "ساکولنت",
        careLevel: "آسان",
        light: "نور زیاد",
        watering: "هر 3 هفته یکبار",
        height: "20-25 سانتی‌متر",
        potSize: "10 سانتی‌متر"
    },
    {
        id: 15,
        name: "بنفشه آفریقایی",
        shortDescription: "گیاه گل‌دهنده کوچک و زیبا",
        fullDescription: "بنفشه آفریقایی گیاهی کوچک با گل‌های رنگارنگ است. این گیاه به نور غیرمستقیم و آبیاری از پایین نیاز دارد. در تمام سال ممکن است گل دهد و برای پنجره‌های نورگیر مناسب است.",
        price: 60000,
        images: [
            "https://images/sansevieria5.jpg",
            "https://images/sansevieria5-3.jpg",
            "https://images/sansevieria5-3.jpg"
        ],
        category: "گیاهان گل‌دهنده",
        careLevel: "متوسط",
        light: "نور غیرمستقیم",
        watering: "آبیاری از پایین",
        height: "10-15 سانتی‌متر",
        potSize: "8 سانتی‌متر"
    }
];
```

