const categoryLabels = {
    'all': 'همه آیتم‌ها',
    'hot-coffee': 'قهوه گرم',
    'cold-coffee': 'قهوه سرد',
    'mocktail': 'ماکتیل و اسموتی',
    'tea': 'چای و دمنوش',
    'dessert': 'کیک و دسر',
    'breakfast': 'صبحانه و میان‌وعده'
};

const menuItems = [
    {
        id: 1,
        name: 'اسپرسو سینگل / دبل',
        category: 'hot-coffee',
        price: 75000,
        desc: 'عصاره خالص دانه‌های ۱۰۰٪ عربیکا با کرمای غلیظ و عطر شکلات تلخ',
        tag: 'محبوب',
        image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 2,
        name: 'کاپوچینو کلاسیک',
        category: 'hot-coffee',
        price: 105000,
        desc: 'ترکیب متعادل اسپرسو، شیر بخار داده شده و فوم مخملی غنی',
        tag: '',
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 3,
        name: 'لاته کارامل ماکیاتو',
        category: 'hot-coffee',
        price: 120000,
        desc: 'اسپرسو، شیر گرم و سس کارامل دست‌ساز ورسا با بافتی لطیف',
        tag: 'ویژه ورسا',
        image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 4,
        name: 'موکا شکلاتی',
        category: 'hot-coffee',
        price: 125000,
        desc: 'پیوند اسپرسو، شکلات تلخ بلژیکی ذوب‌شده و شیر داغ',
        tag: '',
        image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 5,
        name: 'آیس لاته کلاسیک',
        category: 'cold-coffee',
        price: 115000,
        desc: 'شات دبل اسپرسو روی شیر خنک و قطعات یخ کریستالی',
        tag: 'پرفروش',
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 6,
        name: 'کلد برو پرتقالی',
        category: 'cold-coffee',
        price: 135000,
        desc: 'قهوه دم‌سرد ۱۸ ساعته ترکیب‌شده با عصاره تازه پرتقال خونی',
        tag: 'جدید',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 7,
        name: 'آفوگاتو وانیلی',
        category: 'cold-coffee',
        price: 130000,
        desc: 'دو اسکوپ بستنی وانیل کلاسیک غرق‌شده در اسپرسوی داغ',
        tag: '',
        image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 8,
        name: 'موهیتو کلاسیک',
        category: 'mocktail',
        price: 110000,
        desc: 'نعناع تازه باغی، لیموترش سبز، شکر قهوه‌ای و سودای خنک',
        tag: '',
        image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 9,
        name: 'اسموتی توت‌فرنگی و انبه',
        category: 'mocktail',
        price: 140000,
        desc: 'پوره میوه‌های طبیعی بدون شکر افزوده با بافتی خنک و استوایی',
        tag: 'طبیعی',
        image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 10,
        name: 'دمنوش آرامش ورسا',
        category: 'tea',
        price: 95000,
        desc: 'ترکیب بابونه، به‌لیمو، اسطوخودوس و گل سرخ همراه با عسل طبیعی',
        tag: '',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 11,
        name: 'چای ماسالا اصیل',
        category: 'tea',
        price: 105000,
        desc: 'چای سیاه دم‌کشیده با شیر و ادویه‌های معطر هل، دارچین و زنجبیل',
        tag: 'محبوب',
        image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 12,
        name: 'چیزکیک سن سباستین',
        category: 'dessert',
        price: 155000,
        desc: 'چیزکیک کاراملی با بافت لطیف و خامه‌ای همراه با سس شکلات تلخ',
        tag: 'پیشنهاد سرآشپز',
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 13,
        name: 'تیرامیسو کلاسیک',
        category: 'dessert',
        price: 145000,
        desc: 'بیسکویت لیدی‌فینگر آغشته به اسپرسو، پنیر ماسکارپونه و پودر کاکائو',
        tag: '',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 14,
        name: 'کروسان کره و بادام',
        category: 'breakfast',
        price: 115000,
        desc: 'کروسان فرانسوی لایه‌لایه با مغز کرم بادام و پرک بادام تست‌شده',
        tag: 'تازه پخت',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 15,
        name: 'تست آووکادو و تخم‌مرغ',
        category: 'breakfast',
        price: 175000,
        desc: 'نان سوردو تست‌شده، پوره آووکادو، تخم‌مرغ پُچ‌شده و گوجه گیلاسی',
        tag: '',
        image: 'https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=400&q=80'
    }
];
