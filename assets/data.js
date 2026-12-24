/* ============================================================
   متجر النخلة · لوحة التحكم
   بيانات ثابتة للعرض فقط — مفيش أي قاعدة بيانات ولا API.
   كل الأرقام والأسماء هنا مكتوبة جوه الملف ومش بتتغير.
   ============================================================ */

window.NAKHLAH = (function () {

  /* ---------------- المنتجات ---------------- */
  var products = [
    { name: 'عجوة المدينة',     code: 'DTS-101', cat: 'تمر',     price: 280, stock: 42, unit: 'كيلو',   status: 'متاح' },
    { name: 'عسل سدر',          code: 'HNY-204', cat: 'عسل',     price: 450, stock: 18, unit: 'برطمان', status: 'متاح' },
    { name: 'تمر مجدول',        code: 'DTS-108', cat: 'تمر',     price: 240, stock: 0,  unit: 'كيلو',   status: 'خلص' },
    { name: 'مكسرات مشكلة',     code: 'NTS-311', cat: 'مكسرات',  price: 320, stock: 27, unit: 'كيلو',   status: 'متاح' },
    { name: 'تمر صقعي',         code: 'DTS-112', cat: 'تمر',     price: 180, stock: 9,  unit: 'علب',    status: 'قرب يخلص' },
    { name: 'طحينة بلدي',       code: 'GRC-402', cat: 'بقالة',   price: 95,  stock: 54, unit: 'برطمان', status: 'متاح' },

    { name: 'عسل حبة البركة',   code: 'HNY-208', cat: 'عسل',     price: 390, stock: 12, unit: 'برطمان', status: 'متاح' },
    { name: 'عسل جبلي',         code: 'HNY-215', cat: 'عسل',     price: 520, stock: 6,  unit: 'برطمان', status: 'قرب يخلص' },
    { name: 'تمر خلاص',         code: 'DTS-118', cat: 'تمر',     price: 210, stock: 34, unit: 'كيلو',   status: 'متاح' },
    { name: 'تمر سكري',         code: 'DTS-121', cat: 'تمر',     price: 260, stock: 0,  unit: 'كيلو',   status: 'خلص' },
    { name: 'تمر عجوة ملكي',    code: 'DTS-130', cat: 'تمر',     price: 340, stock: 21, unit: 'كيلو',   status: 'متاح' },
    { name: 'لوز مقشر',         code: 'NTS-315', cat: 'مكسرات',  price: 410, stock: 15, unit: 'كيلو',   status: 'متاح' },
    { name: 'كاجو محمص',        code: 'NTS-318', cat: 'مكسرات',  price: 480, stock: 8,  unit: 'كيلو',   status: 'قرب يخلص' },
    { name: 'فستق حلبي',        code: 'NTS-322', cat: 'مكسرات',  price: 620, stock: 0,  unit: 'كيلو',   status: 'خلص' },
    { name: 'بندق محمص',        code: 'NTS-330', cat: 'مكسرات',  price: 395, stock: 19, unit: 'كيلو',   status: 'متاح' },
    { name: 'حمص مملح',         code: 'NTS-334', cat: 'مكسرات',  price: 120, stock: 46, unit: 'كيلو',   status: 'متاح' },
    { name: 'زبيب ذهبي',        code: 'NTS-340', cat: 'مكسرات',  price: 165, stock: 22, unit: 'كيلو',   status: 'متاح' },
    { name: 'عين جمل',          code: 'NTS-345', cat: 'مكسرات',  price: 540, stock: 11, unit: 'كيلو',   status: 'متاح' },
    { name: 'دبس رمان',         code: 'GRC-410', cat: 'بقالة',   price: 140, stock: 31, unit: 'برطمان', status: 'متاح' },
    { name: 'دبس تمر',          code: 'GRC-412', cat: 'بقالة',   price: 110, stock: 0,  unit: 'برطمان', status: 'خلص' },
    { name: 'زيت زيتون بكر',    code: 'GRC-420', cat: 'بقالة',   price: 380, stock: 24, unit: 'زجاجة',  status: 'متاح' },
    { name: 'حلاوة طحينية',     code: 'GRC-425', cat: 'بقالة',   price: 130, stock: 38, unit: 'علبة',   status: 'متاح' },
    { name: 'مربى مشمش',        code: 'GRC-430', cat: 'بقالة',   price: 95,  stock: 9,  unit: 'برطمان', status: 'قرب يخلص' },
    { name: 'مخلل مشكل',        code: 'GRC-435', cat: 'بقالة',   price: 85,  stock: 52, unit: 'برطمان', status: 'متاح' },
    { name: 'سمن بلدي',         code: 'GRC-440', cat: 'بقالة',   price: 420, stock: 14, unit: 'علبة',   status: 'متاح' },
    { name: 'عسل أكاسيا',       code: 'HNY-230', cat: 'عسل',     price: 610, stock: 5,  unit: 'برطمان', status: 'قرب يخلص' }
  ];

  /* ---------------- الطلبات ---------------- */
  var orders = [
    { id: 4821, customer: 'مي عبد الرحيم', items: 'عجوة المدينة × ٢',        city: 'القاهرة',   pay: 'عند الاستلام',      amount: 620,  status: 'تم التسليم',   date: '٢٤ ديسمبر' },
    { id: 4820, customer: 'كريم فتحي',     items: 'عسل سدر + تمر صقعي',      city: 'الجيزة',    pay: 'محفظة إلكترونية',   amount: 285,  status: 'قيد التوصيل',  date: '٢٤ ديسمبر' },
    { id: 4819, customer: 'هالة سمر',      items: 'مكسرات مشكلة × ٣',        city: 'الإسكندرية', pay: 'فيزا',              amount: 1140, status: 'جديد',         date: '٢٤ ديسمبر' },
    { id: 4818, customer: 'أيمن نجيب',     items: 'تمر مجدول × ٢',           city: 'المنصورة',  pay: 'عند الاستلام',      amount: 480,  status: 'قيد التحضير',  date: '٢٤ ديسمبر' },
    { id: 4817, customer: 'سارة منير',     items: 'طحينة بلدي + عجوة',       city: 'أسيوط',     pay: 'محفظة إلكترونية',   amount: 375,  status: 'تم التسليم',   date: '٢٤ ديسمبر' },
    { id: 4816, customer: 'مصطفى عادل',    items: 'عسل سدر',                 city: 'طنطا',      pay: 'عند الاستلام',      amount: 450,  status: 'جديد',         date: '٢٤ ديسمبر' },
    { id: 4815, customer: 'نهى سامي',      items: 'عسل جبلي + تمر خلاص',     city: 'القاهرة',   pay: 'فيزا',              amount: 730,  status: 'جديد',         date: '٢٤ ديسمبر' },
    { id: 4814, customer: 'عمر خالد',      items: 'مكسرات مشكلة',            city: 'الفيوم',    pay: 'عند الاستلام',      amount: 320,  status: 'قيد التحضير',  date: '٢٤ ديسمبر' },
    { id: 4813, customer: 'دينا فؤاد',     items: 'تمر عجوة ملكي × ٢',       city: 'المنيا',    pay: 'محفظة إلكترونية',   amount: 680,  status: 'قيد التوصيل',  date: '٢٣ ديسمبر' },
    { id: 4812, customer: 'يوسف عادل',     items: 'لوز مقشر + كاجو محمص',    city: 'سوهاج',     pay: 'فيزا',              amount: 890,  status: 'تم التسليم',   date: '٢٣ ديسمبر' },
    { id: 4811, customer: 'منى رشاد',      items: 'دبس رمان × ٢',            city: 'القاهرة',   pay: 'عند الاستلام',      amount: 280,  status: 'تم التسليم',   date: '٢٣ ديسمبر' },
    { id: 4810, customer: 'طارق سليم',     items: 'عسل سدر × ٢',             city: 'الأقصر',    pay: 'محفظة إلكترونية',   amount: 900,  status: 'قيد التوصيل',  date: '٢٣ ديسمبر' },
    { id: 4809, customer: 'ريم جمال',      items: 'طحينة بلدي × ٣',          city: 'الجيزة',    pay: 'عند الاستلام',      amount: 285,  status: 'جديد',         date: '٢٣ ديسمبر' },
    { id: 4808, customer: 'حسن مصطفى',     items: 'زيت زيتون بكر',           city: 'الإسكندرية', pay: 'فيزا',              amount: 380,  status: 'قيد التحضير',  date: '٢٢ ديسمبر' },
    { id: 4807, customer: 'فاطمة الزهراء', items: 'مكسرات مشكلة × ٢',        city: 'طنطا',      pay: 'عند الاستلام',      amount: 640,  status: 'قيد التوصيل',  date: '٢٢ ديسمبر' },
    { id: 4806, customer: 'كمال عبد الله', items: 'عجوة المدينة',            city: 'القاهرة',   pay: 'محفظة إلكترونية',   amount: 280,  status: 'تم التسليم',   date: '٢٢ ديسمبر' },
    { id: 4805, customer: 'سلمى فتحي',     items: 'تمر سكري + عسل',          city: 'المنصورة',  pay: 'فيزا',              amount: 710,  status: 'قيد التوصيل',  date: '٢٢ ديسمبر' },
    { id: 4804, customer: 'إبراهيم سعيد',  items: 'فستق حلبي',               city: 'القاهرة',   pay: 'عند الاستلام',      amount: 620,  status: 'جديد',         date: '٢٢ ديسمبر' },
    { id: 4803, customer: 'نورهان علي',    items: 'حمص مملح + زبيب ذهبي',    city: 'بني سويف',  pay: 'عند الاستلام',      amount: 285,  status: 'تم التسليم',   date: '٢١ ديسمبر' },
    { id: 4802, customer: 'مازن شريف',     items: 'كاجو محمص + بندق',        city: 'الإسكندرية', pay: 'محفظة إلكترونية',   amount: 875,  status: 'قيد التحضير',  date: '٢١ ديسمبر' },
    { id: 4801, customer: 'هدى لطفي',      items: 'دبس تمر',                 city: 'أسيوط',     pay: 'عند الاستلام',      amount: 110,  status: 'تم التسليم',   date: '٢١ ديسمبر' },
    { id: 4800, customer: 'سيف الدين',     items: 'عسل حبة البركة',          city: 'القاهرة',   pay: 'فيزا',              amount: 390,  status: 'قيد التوصيل',  date: '٢١ ديسمبر' },
    { id: 4799, customer: 'مي عبد الرحيم', items: 'تمر مجدول × ٣',           city: 'القاهرة',   pay: 'عند الاستلام',      amount: 720,  status: 'تم التسليم',   date: '٢٠ ديسمبر' },
    { id: 4798, customer: 'كريم فتحي',     items: 'مكسرات مشكلة',            city: 'الجيزة',    pay: 'محفظة إلكترونية',   amount: 320,  status: 'قيد التحضير',  date: '٢٠ ديسمبر' },
    { id: 4797, customer: 'هالة سمر',      items: 'عسل جبلي',                city: 'الإسكندرية', pay: 'فيزا',              amount: 520,  status: 'قيد التوصيل',  date: '٢٠ ديسمبر' },
    { id: 4796, customer: 'أيمن نجيب',     items: 'طحينة بلدي × ٢',          city: 'المنصورة',  pay: 'عند الاستلام',      amount: 190,  status: 'جديد',         date: '٢٠ ديسمبر' },
    { id: 4795, customer: 'سارة منير',     items: 'تمر صقعي × ٢',            city: 'أسيوط',     pay: 'محفظة إلكترونية',   amount: 360,  status: 'تم التسليم',   date: '٢٠ ديسمبر' },
    { id: 4794, customer: 'مصطفى عادل',    items: 'عجوة المدينة + عسل سدر',  city: 'طنطا',      pay: 'عند الاستلام',      amount: 730,  status: 'قيد التوصيل',  date: '١٩ ديسمبر' },
    { id: 4793, customer: 'نهى سامي',      items: 'حلاوة طحينية × ٢',        city: 'القاهرة',   pay: 'فيزا',              amount: 260,  status: 'قيد التحضير',  date: '١٩ ديسمبر' },
    { id: 4792, customer: 'عمر خالد',      items: 'سمن بلدي',                city: 'الفيوم',    pay: 'عند الاستلام',      amount: 420,  status: 'تم التسليم',   date: '١٩ ديسمبر' },
    { id: 4791, customer: 'دينا فؤاد',     items: 'عين جمل',                 city: 'المنيا',    pay: 'محفظة إلكترونية',   amount: 540,  status: 'قيد التوصيل',  date: '١٩ ديسمبر' },
    { id: 4790, customer: 'يوسف عادل',     items: 'مربى مشمش + مخلل مشكل',   city: 'سوهاج',     pay: 'عند الاستلام',      amount: 180,  status: 'جديد',         date: '١٨ ديسمبر' },
    { id: 4789, customer: 'منى رشاد',      items: 'زيت زيتون بكر × ٢',       city: 'القاهرة',   pay: 'فيزا',              amount: 760,  status: 'قيد التحضير',  date: '١٨ ديسمبر' },
    { id: 4788, customer: 'طارق سليم',     items: 'تمر خلاص × ٢',            city: 'الأقصر',    pay: 'عند الاستلام',      amount: 420,  status: 'تم التسليم',   date: '١٨ ديسمبر' },
    { id: 4787, customer: 'ريم جمال',      items: 'مكسرات مشكلة + كاجو',     city: 'الجيزة',    pay: 'محفظة إلكترونية',   amount: 800,  status: 'قيد التوصيل',  date: '١٨ ديسمبر' },
    { id: 4786, customer: 'حسن مصطفى',     items: 'عسل أكاسيا',              city: 'الإسكندرية', pay: 'فيزا',              amount: 610,  status: 'جديد',         date: '١٨ ديسمبر' }
  ];

  /* ---------------- العملاء ---------------- */
  var customers = [
    { name: 'مي عبد الرحيم', city: 'القاهرة',    orders: 12, total: 4280, last: '٢٤ ديسمبر', status: 'عميل دائم' },
    { name: 'كريم فتحي',     city: 'الجيزة',     orders: 9,  total: 3150, last: '٢٤ ديسمبر', status: 'عميل دائم' },
    { name: 'هالة سمر',      city: 'الإسكندرية', orders: 7,  total: 2890, last: '٢٤ ديسمبر', status: 'عميل دائم' },
    { name: 'أيمن نجيب',     city: 'المنصورة',   orders: 5,  total: 1760, last: '٢٣ ديسمبر', status: 'نشط' },
    { name: 'سارة منير',     city: 'أسيوط',      orders: 4,  total: 1420, last: '٢٣ ديسمبر', status: 'نشط' },
    { name: 'مصطفى عادل',    city: 'طنطا',       orders: 3,  total: 1190, last: '٢٣ ديسمبر', status: 'نشط' },
    { name: 'نهى سامي',      city: 'القاهرة',    orders: 3,  total: 1080, last: '٢٢ ديسمبر', status: 'نشط' },
    { name: 'عمر خالد',      city: 'الفيوم',     orders: 2,  total: 740,  last: '٢٢ ديسمبر', status: 'جديد' },
    { name: 'دينا فؤاد',     city: 'المنيا',     orders: 2,  total: 690,  last: '٢١ ديسمبر', status: 'جديد' },
    { name: 'يوسف عادل',     city: 'سوهاج',      orders: 2,  total: 890,  last: '٢١ ديسمبر', status: 'جديد' },
    { name: 'منى رشاد',      city: 'القاهرة',    orders: 6,  total: 2100, last: '٢٠ ديسمبر', status: 'غير نشط' },
    { name: 'طارق سليم',     city: 'الأقصر',     orders: 1,  total: 420,  last: '١٨ ديسمبر', status: 'غير نشط' }
  ];

  /* ---------------- مبيعات الأسبوع ---------------- */
  var week = [
    { day: 'السبت',    value: 2740,  active: false },
    { day: 'الأحد',    value: 4180,  active: false },
    { day: 'الاتنين',  value: 2620,  active: false },
    { day: 'الثلاثاء', value: 4460,  active: false },
    { day: 'الأربعاء', value: 3820,  active: false },
    { day: 'الخميس',   value: 5210,  active: true  },
    { day: 'الجمعة',   value: 2980,  active: false }
  ];

  /* ---------------- أكثر المنتجات مبيعًا ---------------- */
  var top = [
    { name: 'عجوة المدينة',   icon: 'عج', meta: '٨٤ كجم · ٢٤ طلب', amount: '23,520' },
    { name: 'عسل سدر',        icon: 'عسل', meta: '٦١ برطمان · ٧٠ طلب', amount: '27,450' },
    { name: 'تمر مجدول',      icon: 'تمر', meta: '٤٩ كجم · ٦٩ طلب', amount: '11,760' },
    { name: 'مكسرات مشكلة',   icon: 'مكس', meta: '٣٨ كجم · ٣٨ طلب', amount: '12,160' }
  ];

  /* ---------------- مبيعات آخر ٦ شهور ---------------- */
  var months = [
    { label: 'يوليو',  value: 54200 },
    { label: 'أغسطس',  value: 61800 },
    { label: 'سبتمبر', value: 58400 },
    { label: 'أكتوبر', value: 72600 },
    { label: 'نوفمبر', value: 79400 },
    { label: 'ديسمبر', value: 86400 }
  ];

  var cities = [
    { name: 'القاهرة',    value: 38 },
    { name: 'الجيزة',     value: 22 },
    { name: 'الإسكندرية', value: 18 },
    { name: 'المنصورة',   value: 12 },
    { name: 'أسيوط',      value: 10 }
  ];

  var payments = [
    { name: 'عند الاستلام',      value: 54 },
    { name: 'محفظة إلكترونية',   value: 28 },
    { name: 'فيزا / ماستر كارد', value: 18 }
  ];

  var notifications = [
    { t: 'طلب جديد #4824 من نهى سامي', s: 'من ٣ دقايق' },
    { t: 'تمر مجدول خلص من المخزن',    s: 'من ٢٥ دقيقة' },
    { t: 'طلب #4820 خرج مع المندوب',   s: 'من ساعة' },
    { t: 'تقرير النهاردة جاهز',        s: 'من ساعتين' }
  ];

  return {
    products: products,
    orders: orders,
    customers: customers,
    week: week,
    top: top,
    months: months,
    cities: cities,
    payments: payments,
    notifications: notifications
  };
})();
