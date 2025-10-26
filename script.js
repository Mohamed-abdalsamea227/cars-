// بيانات السيارات
const carsData = [
    {
        id: 1,
        name: "BMW 7 Series",
        category: "luxury",
        price: "350,000",
        description: "السيارة الفاخرة الأنيقة مع أحدث التقنيات والراحة القصوى. تصميم عصري وفخم يناسب الأعمال والاستخدام الشخصي.",
        features: ["شاشة لمس كبيرة", "نظام صوت هارمان كاردون", "مقاعد مدفأة", "مساعد ذكي", "قيادة ذاتية"],
        specs: {
            "المحرك": "V8 4.4L تيربو",
            "القوة": "600 حصان",
            "السرعة القصوى": "250 كم/س",
            "التسارع": "3.8 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "8.5 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 2,
        name: "Mercedes-Benz S-Class",
        category: "luxury",
        price: "400,000",
        description: "قمة الفخامة والأناقة من مرسيدس. تكنولوجيا متقدمة وراحة مطلقة مع جودة بناء لا مثيل لها.",
        features: ["MBUX الذكي", "CONNECTED خدمات", "E-ACTIVE BODY CONTROL", "نظام السلامة المتطور", "مقاعد مُبردة"],
        specs: {
            "المحرك": "V8 4.0L بتقنية PHEV",
            "القوة": "630 حصان",
            "السرعة القصوى": "250 كم/س",
            "التسارع": "3.5 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "7.8 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 3,
        name: "Porsche 911",
        category: "sports",
        price: "450,000",
        description: "أسطورة الرياضية العالمية. أداء خارق وتصميم مميز يجمع بين الأصالة والحداثة.",
        features: ["محور خلفي", "نظام PDK", "وضع Sport Plus", "نظام إدارة ديناميكي", "مكابح سيراميك"],
        specs: {
            "المحرك": "F6 3.0L تيربو",
            "القوة": "700 حصان",
            "السرعة القصوى": "330 كم/س",
            "التسارع": "2.7 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "10.5 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 4,
        name: "Toyota Camry 2024",
        category: "sedan",
        price: "120,000",
        description: "السيارة الأكثر شعبية في فئتها. موثوقية عالية وأداء ممتاز مع اقتصادية في استهلاك الوقود.",
        features: ["Toyota Safety Sense", "شاشة 9 بوصة", "نظام إنذار ضد السرقة", "مساعد ركن ذكي", "كي ليز عالي"],
        specs: {
            "المحرك": "2.5L 4 سلندر",
            "القوة": "203 حصان",
            "السرعة القصوى": "200 كم/س",
            "التسارع": "8.2 ثانية (0-100)",
            "نوع الدفع": "أمامي",
            "استهلاك الوقود": "6.2 لتر/100كم"
        },
        emoji: "🚗"
    },
    {
        id: 5,
        name: "Range Rover Sport",
        category: "suv",
        price: "480,000",
        description: "أفضل SUV في العالم. قوة وتفوق مع راحة لا تُقارن. مثالية للطرق الوعرة والاستخدام اليومي.",
        features: ["Terrain Response 2", "نظام هواء تعليق", "مساعد off-road", "نظام شاشات ثلاثي", "تحكم تلقائي بالسرعة"],
        specs: {
            "المحرك": "V8 5.0L سوبرتشارجد",
            "القوة": "575 حصان",
            "السرعة القصوى": "250 كم/س",
            "التسارع": "4.3 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "11.5 لتر/100كم"
        },
        emoji: "🚙"
    },
    {
        id: 6,
        name: "Honda Civic 2024",
        category: "sedan",
        price: "85,000",
        description: "الكلاسيكية العصرية. أداء رياضي وكفاءة عالية مع تصميم جذاب يجذب الجميع.",
        features: ["Honda Sensing", "شاشة 10.2 بوصة", "Apple CarPlay", "نظام صوت 12 سماعة", "مساعد ركن 360"],
        specs: {
            "المحرك": "1.5L تيربو",
            "القوة": "182 حصان",
            "السرعة القصوى": "210 كم/س",
            "التسارع": "8.5 ثانية (0-100)",
            "نوع الدفع": "أمامي",
            "استهلاك الوقود": "6.5 لتر/100كم"
        },
        emoji: "🚗"
    },
    {
        id: 7,
        name: "Ferrari F8 Tributo",
        category: "sports",
        price: "950,000",
        description: "الأداء الإيطالي الأصيل. طاقة وقوة لا تُصدق مع تصميم يخطف الأنظار.",
        features: ["نظام F1-Trac", "مكابح Brembo", "وضع Race", "Manettino المتطور", "صوت عادم مميز"],
        specs: {
            "المحرك": "V8 3.9L تيربو",
            "القوة": "720 حصان",
            "السرعة القصوى": "340 كم/س",
            "التسارع": "2.9 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "11.9 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 8,
        name: "Nissan Patrol 2024",
        category: "suv",
        price: "280,000",
        description: "ملك الطرق الوعرة. قوة وقدرة لا تُقهر مع مساحة وراحة استثنائية.",
        features: ["نظام Intelligent 4x4", "Hill Descent Control", "شاشة 12.3 بوصة", "نظام ProPILOT", "مقاعد Captain"],
        specs: {
            "المحرك": "V8 5.6L",
            "القوة": "400 حصان",
            "السرعة القصوى": "220 كم/س",
            "التسارع": "7.5 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "13.5 لتر/100كم"
        },
        emoji: "🚙"
    },
    {
        id: 9,
        name: "Tesla Model S",
        category: "luxury",
        price: "380,000",
        description: "مستقبل القيادة الكهربائية. تقنية متقدمة وأداء مذهل مع استدامة عالية.",
        features: ["قيادة ذاتية", "شاشة 17 بوصة", "شحن سريع", "نظام صوت ممتاز", "Over-the-air updates"],
        specs: {
            "نوع المحرك": "كهربائي مزدوج",
            "القوة": "670 حصان",
            "السرعة القصوى": "322 كم/س",
            "التسارع": "2.1 ثانية (0-100)",
            "نوع الدفع": "رباعي AWD",
            "البطارية": "100 كيلوواط/ساعة"
        },
        emoji: "🚘"
    },
    {
        id: 10,
        name: "Lamborghini Aventador",
        category: "sports",
        price: "850,000",
        description: "الوحش الإيطالي. تصميم استثنائي وأداء أسطوري يعيد تعريف السيارات الرياضية.",
        features: ["وحدة V12", "نظام ISR", "Carbon Fiber", "Lamborghini ADAS", "نظام صوت استثنائي"],
        specs: {
            "المحرك": "V12 6.5L",
            "القوة": "740 حصان",
            "السرعة القصوى": "350 كم/س",
            "التسارع": "2.9 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "16.8 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 11,
        name: "Lexus ES 2024",
        category: "luxury",
        price: "220,000",
        description: "الأناقة اليابانية الفاخرة. راحة استثنائية وجودة بناء لا مثيل لها مع ضمان شامل.",
        features: ["Lexus Safety System+", "شاشة 14 بوصة", "Mark Levinson Audio", "Hybrid نظام", "مقاعد Executive"],
        specs: {
            "المحرك": "V6 3.5L Hybrid",
            "القوة": "215 حصان",
            "السرعة القصوى": "210 كم/س",
            "التسارع": "8.2 ثانية (0-100)",
            "نوع الدفع": "أمامي",
            "استهلاك الوقود": "5.4 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 12,
        name: "Mazda CX-90",
        category: "suv",
        price: "160,000",
        description: "SUV عائلي عصري. أناقة وتقنية متقدمة مع مساحة واسعة للعائلة.",
        features: ["i-Activsense", "شاشة 12.3 بوصة", "Skyactiv-X", "G-Vectoring Control", "نظام صوت Bose"],
        specs: {
            "المحرك": "Inline-6 3.3L تيربو",
            "القوة": "340 حصان",
            "السرعة القصوى": "230 كم/س",
            "التسارع": "7.8 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "8.8 لتر/100كم"
        },
        emoji: "🚙"
    },
    {
        id: 13,
        name: "Audi A6 2024",
        category: "luxury",
        price: "180,000",
        description: "فخامة ألمانية مع تكنولوجيا متقدمة. تصميم أنيق وأداء متميز يليق برجال الأعمال.",
        features: ["Virtual Cockpit", "MMI Touch", "Quattro نظام", "Park Assist", "Matrix LED"],
        specs: {
            "المحرك": "V6 3.0L تيربو",
            "القوة": "340 حصان",
            "السرعة القصوى": "250 كم/س",
            "التسارع": "5.2 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "7.8 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 14,
        name: "Hyundai Elantra N",
        category: "sedan",
        price: "75,000",
        description: "الأداء والكفاءة في سيارة سيدان أنيقة. موثوقية عالية وتقنيات حديثة بسعر مناسب.",
        features: ["Hyundai SmartSense", "شاشة 10.25 بوصة", "Wireless Charging", "N-Mode", "Launch Control"],
        specs: {
            "المحرك": "2.0L تيربو",
            "القوة": "276 حصان",
            "السرعة القصوى": "250 كم/س",
            "التسارع": "5.3 ثانية (0-100)",
            "نوع الدفع": "أمامي",
            "استهلاك الوقود": "8.2 لتر/100كم"
        },
        emoji: "🚗"
    },
    {
        id: 15,
        name: "Dodge Challenger SRT",
        category: "sports",
        price: "550,000",
        description: "الطاقة الأمريكية الخالصة. قوة هائلة وصوت عادم مميز يجلب المتعة الحقيقية.",
        features: ["نظام SRT", "Line Lock", "Performance Pages", "Race Info", "Drag Mode"],
        specs: {
            "المحرك": "V8 6.2L HEMI",
            "القوة": "717 حصان",
            "السرعة القصوى": "260 كم/س",
            "التسارع": "3.4 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "14.5 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 16,
        name: "Toyota Land Cruiser",
        category: "suv",
        price: "340,000",
        description: "الأسطورة الخالدة للطرق الوعرة. متانة وقوة لا تُقهر مع فخامة حقيقية.",
        features: ["KDSS", "Multi Terrain Select", "Crawl Control", "3D Surround View", "Cooled Seats"],
        specs: {
            "المحرك": "V8 5.7L",
            "القوة": "381 حصان",
            "السرعة القصوى": "210 كم/س",
            "التسارع": "7.7 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "13.8 لتر/100كم"
        },
        emoji: "🚙"
    },
    {
        id: 17,
        name: "Volvo S90",
        category: "luxury",
        price: "195,000",
        description: "الأمان الإسكندنافي مع لمسة الفخامة. تصميم مبدع وتقنيات مبتكرة تجمع الجمال بالقوة.",
        features: ["Pilot Assist", "Sensus Connect", "Bowers & Wilkins", "City Safety", "Park Assist"],
        specs: {
            "المحرك": "T8 Plug-in Hybrid",
            "القوة": "407 حصان",
            "السرعة القصوى": "250 كم/س",
            "التسارع": "4.9 ثانية (0-100)",
            "نوع الدفع": "AWD",
            "استهلاك الوقود": "2.1 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 18,
        name: "Chevrolet Corvette C8",
        category: "sports",
        price: "620,000",
        description: "الأداء الأمريكي في أرقى أشكاله. محرك وسط وصيغة رياضية أصيلة.",
        features: ["LT2 V8", "DCT Transmission", "Magnetic Ride Control", "Performance Traction", "Track View"],
        specs: {
            "المحرك": "V8 6.2L LT2",
            "القوة": "495 حصان",
            "السرعة القصوى": "295 كم/س",
            "التسارع": "2.9 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "12.5 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 19,
        name: "Kia Telluride",
        category: "suv",
        price: "145,000",
        description: "SUV كبيرة وأنيقة. مساحة واسعة للعائلة مع تقنيات متقدمة وأمان شامل.",
        features: ["UVO Link", "Highway Driving Assist", "Surround View", "Harman Kardon", "Smart Liftgate"],
        specs: {
            "المحرك": "V6 3.8L",
            "القوة": "291 حصان",
            "السرعة القصوى": "210 كم/س",
            "التسارع": "7.5 ثانية (0-100)",
            "نوع الدفع": "AWD",
            "استهلاك الوقود": "10.8 لتر/100كم"
        },
        emoji: "🚙"
    },
    {
        id: 20,
        name: "Genesis G90",
        category: "luxury",
        price: "320,000",
        description: "فخامة كورية أصيلة. جودة عالية مع خدمات مميزة وتقنيات فاخرة.",
        features: ["Lexicon Audio", "3D Gauge Cluster", "Executive Lounge", "Remote Smart Parking", "CCS"],
        specs: {
            "المحرك": "V8 5.0L",
            "القوة": "420 حصان",
            "السرعة القصوى": "250 كم/س",
            "التسارع": "5.1 ثانية (0-100)",
            "نوع الدفع": "AWD",
            "استهلاك الوقود": "11.2 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 21,
        name: "Subaru WRX STI",
        category: "sports",
        price: "125,000",
        description: "الرياضية للطرق الوعرة. دفع رباعي دائم مع أداء حاد ومتانة استثنائية.",
        features: ["Symmetrical AWD", "SI-DRIVE", "Dual Mode VDCS", "Brembo Brakes", "DCCD"],
        specs: {
            "المحرك": "H4 2.5L تيربو",
            "القوة": "310 حصان",
            "السرعة القصوى": "235 كم/س",
            "التسارع": "5.5 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "11.5 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 22,
        name: "Ford Mustang GT",
        category: "sports",
        price: "165,000",
        description: "الأيقونة الأمريكية. صوت V8 مميز وأداء خارق مع تصميم عصري.",
        features: ["MagneRide Damping", "Track Apps", "Line Lock", "Launch Control", "MyKey"],
        specs: {
            "المحرك": "V8 5.0L Coyote",
            "القوة": "450 حصان",
            "السرعة القصوى": "249 كم/س",
            "التسارع": "4.3 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "11.9 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 23,
        name: "Cadillac Escalade",
        category: "luxury",
        price: "520,000",
        description: "الفخامة الأمريكية في أبهى صورها. مساحة واسعة وتقنيات متقدمة مع راحة قصوى.",
        features: ["Super Cruise", "38-inch Curved Display", "AKG Audio", "Night Vision", "Air Ride"],
        specs: {
            "المحرك": "V8 6.2L",
            "القوة": "420 حصان",
            "السرعة القصوى": "200 كم/س",
            "التسارع": "6.5 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "14.2 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 24,
        name: "Jeep Wrangler Rubicon",
        category: "suv",
        price: "220,000",
        description: "ملك الطرق الوعرة. قدرات لا محدودة مع صلابة حقيقية وتصميم مميز.",
        features: ["Rock-Trac 4x4", "Sway Bar Disconnect", "TRU-LOK", "Selec-Speed", "Removable Doors"],
        specs: {
            "المحرك": "V6 3.6L Pentastar",
            "القوة": "285 حصان",
            "السرعة القصوى": "180 كم/س",
            "التسارع": "8.1 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "11.2 لتر/100كم"
        },
        emoji: "🚙"
    },
    {
        id: 25,
        name: "Mclaren 720S",
        category: "sports",
        price: "1,100,000",
        description: "قمة الأداء البريطاني. تكنولوجيا F1 وأداء لا يُصدق مع تصميم ملائكي.",
        features: ["ProActive Chassis Control II", "Brake Steer", "Variable Drift Control", "McLaren Tech Club", "Track Telemetry"],
        specs: {
            "المحرك": "V8 4.0L تيربو",
            "القوة": "720 حصان",
            "السرعة القصوى": "341 كم/س",
            "التسارع": "2.8 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "10.7 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 26,
        name: "Chevrolet Tahoe",
        category: "suv",
        price: "135,000",
        description: "SUV الأمريكية الكبيرة. مساحة ضخمة وراحة استثنائية للعائلة.",
        features: ["Multi-Flex Tailgate", "HD Rear Vision Camera", "Trailering Package", "Magnetic Ride Control", "Liftgate"],
        specs: {
            "المحرك": "V8 5.3L EcoTec3",
            "القوة": "355 حصان",
            "السرعة القصوى": "190 كم/س",
            "التسارع": "7.2 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "12.8 لتر/100كم"
        },
        emoji: "🚙"
    },
    {
        id: 27,
        name: "Infiniti Q50",
        category: "luxury",
        price: "140,000",
        description: "الفخامة اليابانية بتصميم عصري. تقنيات متقدمة وأداء ناعم.",
        features: ["ProPILOT Assist", "Direct Adaptive Steering", "INFINITI InTouch", "Bose Audio", "Touch&Go Plus"],
        specs: {
            "المحرك": "V6 3.0L تيربو",
            "القوة": "300 حصان",
            "السرعة القصوى": "240 كم/س",
            "التسارع": "5.1 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "9.2 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 28,
        name: "Acura TLX",
        category: "sedan",
        price: "105,000",
        description: "الأداء والدقة في سيدان أنيقة. تقنيات ذكية وجودة يابانية.",
        features: ["AcuraWatch", "Road Positioning", "Electric Parking Brake", "Diamond Concierge", "Remote Engine Start"],
        specs: {
            "المحرك": "V6 3.5L",
            "القوة": "290 حصان",
            "السرعة القصوى": "235 كم/س",
            "التسارع": "5.9 ثانية (0-100)",
            "نوع الدفع": "أمامي",
            "استهلاك الوقود": "9.5 لتر/100كم"
        },
        emoji: "🚗"
    },
    {
        id: 29,
        name: "Alfa Romeo Giulia",
        category: "sports",
        price: "165,000",
        description: "الشغف الإيطالي في كل منعطف. تصميم جذاب وأداء ملتهب.",
        features: ["DNA Drive Mode Selector", "Active Aero Shutters", "Alfa DNA Pro", "Torque Vectoring", "Active Suspension"],
        specs: {
            "المحرك": "V6 2.9L Biturbo",
            "القوة": "505 حصان",
            "السرعة القصوى": "307 كم/س",
            "التسارع": "3.9 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "10.5 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 30,
        name: "Mazda 6",
        category: "sedan",
        price: "95,000",
        description: "السحر الياباني في سيدان أنيقة. تصميم ناعم وأداء اقتصادي.",
        features: ["i-ACTIVSENSE", "Mazda Connect", "Active Driving Display", "G-Vectoring Control Plus", "Rear Parking Sensors"],
        specs: {
            "المحرك": "2.5L Turbo",
            "القوة": "250 حصان",
            "السرعة القصوى": "225 كم/س",
            "التسارع": "6.8 ثانية (0-100)",
            "نوع الدفع": "أمامي",
            "استهلاك الوقود": "7.9 لتر/100كم"
        },
        emoji: "🚗"
    },
    {
        id: 31,
        name: "Volkswagen Atlas",
        category: "suv",
        price: "150,000",
        description: "SUV ألمانية للعائلة. مساحة واسعة وجودة عالية مع تقنيات متقدمة.",
        features: ["IQ.DRIVE", "Digital Cockpit", "VW Car-Net", "4Motion AWD", "Remote Start"],
        specs: {
            "المحرك": "V6 3.6L",
            "القوة": "276 حصان",
            "السرعة القصوى": "220 كم/س",
            "التسارع": "7.5 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "11.0 لتر/100كم"
        },
        emoji: "🚙"
    },
    {
        id: 32,
        name: "Jaguar F-Type",
        category: "sports",
        price: "420,000",
        description: "الأناقة البريطانية في أبهى صورها. أداء وصوت لا يُقاومان.",
        features: ["JaguarDrive Control", "Adaptive Dynamics", "Torque Vectoring", "Active Exhaust", "Meridian Audio"],
        specs: {
            "المحرك": "V8 5.0L Supercharged",
            "القوة": "575 حصان",
            "السرعة القصوى": "300 كم/س",
            "التسارع": "3.7 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "13.0 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 33,
        name: "GMC Yukon Denali",
        category: "luxury",
        price: "290,000",
        description: "الفخامة الأمريكية في SUV كبيرة. راحة ومساحة لا محدودتين.",
        features: ["MultiPro Tailgate", "Magnetic Ride Control", "Panoramic Power Sunroof", "Bose Audio", "Night Vision"],
        specs: {
            "المحرك": "V8 6.2L EcoTec3",
            "القوة": "420 حصان",
            "السرعة القصوى": "200 كم/س",
            "التسارع": "6.8 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "13.8 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 34,
        name: "Nissan 370Z",
        category: "sports",
        price: "135,000",
        description: "الرياضية اليابانية الأصيلة. أداء محض وشغف حقيقي.",
        features: ["SYNCRO REV MATCH", "Attesa E-TS", "Performance Package", "Launch Control", "NissanConnect"],
        specs: {
            "المحرك": "V6 3.7L",
            "القوة": "370 حصان",
            "السرعة القصوى": "249 كم/س",
            "التسارع": "4.7 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "10.8 لتر/100كم"
        },
        emoji: "🏎️"
    },
    {
        id: 35,
        name: "Chrysler 300",
        category: "luxury",
        price: "155,000",
        description: "الفخامة الأمريكية الكلاسيكية. تصميم قوي وراحة استثنائية.",
        features: ["Uconnect", "Active Noise Cancellation", "Panoramic Roof", "Automatic ParkSense", "SiriusXM"],
        specs: {
            "المحرك": "V8 5.7L HEMI",
            "القوة": "363 حصان",
            "السرعة القصوى": "250 كم/س",
            "التسارع": "5.1 ثانية (0-100)",
            "نوع الدفع": "خلفي",
            "استهلاك الوقود": "11.8 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 36,
        name: "Mitsubishi Outlander",
        category: "suv",
        price: "110,000",
        description: "SUV يابانية عائلية. موثوقية وكفاءة مع تقنيات حديثة.",
        features: ["Mitsubishi Connect", "FCM Forward Collision", "Lane Departure Warning", "Eco Mode", "Active Yaw Control"],
        specs: {
            "المحرك": "V6 3.0L",
            "القوة": "224 حصان",
            "السرعة القصوى": "195 كم/س",
            "التسارع": "8.9 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "10.2 لتر/100كم"
        },
        emoji: "🚙"
    },
    {
        id: 37,
        name: "Bentley Continental GT",
        category: "luxury",
        price: "1,850,000",
        description: "قمة الفخامة البريطانية. حرفية استثنائية وفخامة لا تُضاهى.",
        features: ["Bentley Rotating Display", "Air Suspension", "TourSpec Seats", "Naim Audio", "Mulliner Driving Spec"],
        specs: {
            "المحرك": "W12 6.0L Twin Turbo",
            "القوة": "635 حصان",
            "السرعة القصوى": "333 كم/س",
            "التسارع": "3.7 ثانية (0-100)",
            "نوع الدفع": "AWD",
            "استهلاك الوقود": "15.5 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 38,
        name: "Lincoln Navigator",
        category: "luxury",
        price: "360,000",
        description: "الفخامة الأمريكية في SUV ضخمة. راحة لا تُضاهى وتقنيات متقدمة.",
        features: ["Lincoln Co-Pilot360 Plus", "30-way Perfect Position Seats", "Revel Ultima Audio", "Chauffeur Mode", "Adaptive Suspension"],
        specs: {
            "المحرك": "V6 3.5L EcoBoost",
            "القوة": "440 حصان",
            "السرعة القصوى": "200 كم/س",
            "التسارع": "6.1 ثانية (0-100)",
            "نوع الدفع": "رباعي",
            "استهلاك الوقود": "12.5 لتر/100كم"
        },
        emoji: "🚘"
    },
    {
        id: 39,
        name: "Hyundai Santa Fe",
        category: "suv",
        price: "105,000",
        description: "SUV عائلية كورية. أناقة وتقنيات بسعر مناسب.",
        features: ["Hyundai SmartSense", "Bluelink Connected Care", "Wireless Charging", "HUD", "Samsung Gear Integration"],
        specs: {
            "المحرك": "V6 3.5L",
            "القوة": "290 حصان",
            "السرعة القصوى": "210 كم/س",
            "التسارع": "8.2 ثانية (0-100)",
            "نوع الدفع": "AWD",
            "استهلاك الوقود": "10.5 لتر/100كم"
        },
        emoji: "🚙"
    }
];

// دالة للحصول على صورة السيارة الحقيقية
function getCarImage(carName) {
    // استخدام placeholder.com مع نص السيارة كصورة محسّنة
    // صورة احترافية لكل سيارة
    const carImages = {
        'BMW 7 Series': 'https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?q=80&w=800',
        'Mercedes-Benz': 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=800',
        'Porsche 911': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
        'Toyota Camry': 'https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?q=80&w=800',
        'Range Rover': 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800',
        'Honda Civic': 'https://images.unsplash.com/photo-1617469165876-c1e21ae0e9c6?q=80&w=800',
        'Ferrari': 'https://images.unsplash.com/photo-1619646185529-8e875bd58af5?q=80&w=800',
        'Nissan': 'https://images.unsplash.com/photo-1453487977089-77350a7c5c8e?q=80&w=800',
        'Tesla': 'https://images.unsplash.com/photo-1551029506-0807df4e2031?q=80&w=800',
        'Lamborghini': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=800',
        'Lexus': 'https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?q=80&w=800',
        'Mazda': 'https://images.unsplash.com/photo-1617469165876-c1e21ae0e9c6?q=80&w=800',
        'Audi': 'https://images.unsplash.com/photo-1549399538-8c10d4f4a77f?q=80&w=800',
        'Hyundai': 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800',
        'Dodge': 'https://images.unsplash.com/photo-1555620913-a0fb530d3f17?q=80&w=800',
        'Volvo': 'https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=800',
        'Chevrolet': 'https://images.unsplash.com/photo-152560900455-c-cb919a8b233?q=80&w=800',
        'Kia': 'https://images.unsplash.com/photo-1617469165876-c1e21ae0e9c6?q=80&w=800',
        'Genesis': 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800',
        'Subaru': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800',
        'Ford': 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800',
        'Cadillac': 'https://images.unsplash.com/photo-1494976686642-1c4548273f10?q=80&w=800',
        'Jeep': 'https://images.unsplash.com/photo-1563241521-4fbb8b36e48d?q=80&w=800',
        'McLaren': 'https://images.unsplash.com/photo-1606220945770-b5b4d5e0b41e?q=80&w=800',
        'Infiniti': 'https://images.unsplash.com/photo-1606664515524-ed2f786e0c51?q=80&w=800',
        'Acura': 'https://images.unsplash.com/photo-1523676060177-1490d6468053?q=80&w=800',
        'Alfa Romeo': 'https://images.unsplash.com/photo-1609453898875-9a0eb5c1c66e?q=80&w=800',
        'Volkswagen': 'https://images.unsplash.com/photo-152560900455-c-cb919a8b233?q=80&w=800',
        'Jaguar': 'https://images.unsplash.com/photo-1494109355747-3d85c4ff279f?q=80&w=800',
        'GMC': 'https://images.unsplash.com/photo-1551524164-6cf77f6e26a4?q=80&w=800',
        'Chrysler': 'https://images.unsplash.com/photo-1558158540-d8ed3c6b3bb3?q=80&w=800',
        'Mitsubishi': 'https://images.unsplash.com/photo-1577402533826-1a9d5490556a?q=80&w=800',
        'Bentley': 'https://images.unsplash.com/photo-1603386329225-868f9b1ff20a?q=80&w=800',
        'Lincoln': 'https://images.unsplash.com/photo-1494976686642-1c4548273f10?q=80&w=800'
    };
    
    // البحث عن صورة متطابقة
    for (let key in carImages) {
        if (carName.toLowerCase().includes(key.toLowerCase())) {
            return carImages[key];
        }
    }
    
    // صورة افتراضية
    return 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop';
}

// متغيرات عامة للبحث والتصفية
let currentCategory = 'all';
let currentSearchTerm = '';

// دالة البحث في السيارات
function searchCars(searchTerm, category = 'all') {
    currentCategory = category;
    currentSearchTerm = searchTerm.toLowerCase();
    
    const container = document.getElementById('carsContainer');
    container.innerHTML = '';
    
    // تصفية حسب الفئة أولاً
    let filteredCars = category === 'all' 
        ? carsData 
        : carsData.filter(car => car.category === category);
    
    // إذا كان هناك نص بحث، نقوم بالبحث
    if (currentSearchTerm) {
        filteredCars = filteredCars.filter(car => {
            // البحث في الاسم
            if (car.name.toLowerCase().includes(currentSearchTerm)) return true;
            
            // البحث في الوصف
            if (car.description.toLowerCase().includes(currentSearchTerm)) return true;
            
            // البحث في المميزات
            if (car.features.some(feature => feature.toLowerCase().includes(currentSearchTerm))) return true;
            
            // البحث في المواصفات
            if (Object.entries(car.specs).some(([key, value]) => 
                key.toLowerCase().includes(currentSearchTerm) || 
                value.toLowerCase().includes(currentSearchTerm)
            )) return true;
            
            return false;
        });
    }
    
    // عرض الرسالة في حالة عدم وجود نتائج
    if (filteredCars.length === 0) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        const t = translations[currentLanguage] || translations.ar;
        noResults.innerHTML = `
            <div class="no-results-icon">🚗</div>
            <h2>${t.noResults}</h2>
            <p>${t.noResultsDesc} "${searchTerm || ''}"</p>
        `;
        container.appendChild(noResults);
        return;
    }
    
    // عرض السيارات
    filteredCars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.onclick = () => openModal(car);
        
        const specsList = Object.entries(car.specs).slice(0, 4);
        
        // دالة للترجمة
        function translateSpec(key) {
            if (typeof translations !== 'undefined' && currentLanguage === 'en') {
                return translations.en.specs[key] || key;
            }
            return key;
        }
        
        carCard.innerHTML = `
            <div class="car-image">${car.emoji}</div>
            <div class="car-info">
                <h2 class="car-title">${car.name}</h2>
                <span class="car-category category-${car.category}">${getCategoryName(car.category)}</span>
                <div class="car-price">$${car.price}</div>
                <p class="car-description">${car.description}</p>
                <div class="car-specs">
                    ${specsList.map(([key, value]) => `
                        <div class="spec-item">
                            <span class="spec-label">${translateSpec(key)}:</span>
                            <span>${value}</span>
                        </div>
                    `).join('')}
                </div>
                <ul class="car-features">
                    ${car.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        `;
        
        container.appendChild(carCard);
    });
}

// دالة عرض السيارات (للتوافق مع الكود السابق)
function displayCars(category = 'all') {
    searchCars(currentSearchTerm, category);
}

function getCategoryName(category) {
    const namesAr = {
        'sedan': 'سيدان',
        'suv': 'SUV',
        'sports': 'رياضية',
        'luxury': 'فاخرة',
        'all': 'الكل'
    };
    const namesEn = {
        'sedan': 'Sedan',
        'suv': 'SUV',
        'sports': 'Sports',
        'luxury': 'Luxury',
        'all': 'All'
    };
    
    if (typeof translations !== 'undefined' && currentLanguage === 'en') {
        return namesEn[category] || category;
    }
    return namesAr[category] || category;
}

// دالة فتح النافذة المنبثقة
function openModal(car) {
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modalImage');
    modalImage.innerHTML = car.emoji;
    modalImage.style.cssText = 'width: 100%; height: 400px; display: flex; align-items: center; justify-content: center; font-size: 10rem; background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);';
    document.getElementById('modalTitle').textContent = car.name;
    document.getElementById('modalDescription').textContent = car.description;
    
    const specsContainer = document.getElementById('modalSpecs');
    
    // دالة للترجمة
    function translateSpec(key) {
        if (typeof translations !== 'undefined' && currentLanguage === 'en') {
            return translations.en.specs[key] || key;
        }
        return key;
    }
    
    specsContainer.innerHTML = Object.entries(car.specs).map(([key, value]) => `
        <div class="spec-box">
            <strong>${translateSpec(key)}</strong>
            <div>${value}</div>
        </div>
    `).join('');
    
    modal.style.display = 'block';
}

// دالة إغلاق النافذة المنبثقة
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// التعامل مع مربع البحث
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');

searchInput.addEventListener('input', function() {
    const searchTerm = this.value;
    
    // إظهار/إخفاء زر المسح
    if (searchTerm.length > 0) {
        clearSearchBtn.style.display = 'flex';
    } else {
        clearSearchBtn.style.display = 'none';
    }
    
    // البحث الفوري
    searchCars(searchTerm, currentCategory);
});

// زر مسح البحث
clearSearchBtn.addEventListener('click', function() {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    searchCars('', currentCategory);
});

// تصفية السيارات حسب الفئة
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // إزالة الفئة النشطة من جميع الأزرار
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        // إضافة الفئة النشطة للزر المضغوط
        this.classList.add('active');
        // عرض السيارات المصفاة
        const category = this.getAttribute('data-category');
        searchCars(currentSearchTerm, category);
    });
});

// إغلاق النافذة المنبثقة عند الضغط على X
document.querySelector('.close').addEventListener('click', closeModal);

// إغلاق النافذة عند الضغط خارجها
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target == modal) {
        closeModal();
    }
}

// عرض السيارات عند تحميل الصفحة
window.onload = function() {
    displayCars();
    
    // إضافة تأثيرات عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);
    
    setTimeout(() => {
        document.querySelectorAll('.car-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
}

// تأثير سلس عند التمرير
window.addEventListener('scroll', function() {
    const cards = document.querySelectorAll('.car-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            card.style.transform = 'translateY(0)';
            card.style.opacity = '1';
        }
    });
    
    // إظهار/إخفاء زر العودة للأعلى
    const scrollBtn = document.getElementById('scrollToTop');
    if (window.pageYOffset > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});

// وظيفة زر العودة للأعلى
document.getElementById('scrollToTop').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
