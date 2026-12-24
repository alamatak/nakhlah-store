/* ============================================================
   متجر النخلة · لوحة التحكم
   سكربت الواجهة — كل حاجة بتشتغل على بيانات ثابتة في المتصفح.
   مفيش أي طلب شبكة، مفيش API، مفيش قاعدة بيانات.
   ============================================================ */

(function () {
  'use strict';

  var D = window.NAKHLAH || {};
  var PAGE_SIZE = 6;

  /* ---------------- أدوات ---------------- */
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  // الأرقام في الجداول والكروت زي النموذج بالظبط: أرقام لاتينية بفاصلة آلاف
  function ar(n) {
    return String(n);
  }

  function arGroup(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function money(n) {
    return arGroup(n) + ' ج.م';
  }

  function q(sel, root) { return (root || document).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function initials(name) {
    var parts = String(name).trim().split(/\s+/);
    return parts.length > 1 ? parts[0].charAt(0) + parts[1].charAt(0) : parts[0].charAt(0);
  }

  function shortIcon(name) {
    var map = {
      'عجوة المدينة': 'عج', 'عسل سدر': 'عسل', 'تمر مجدول': 'تمر', 'مكسرات مشكلة': 'مكس',
      'تمر صقعي': 'تمر', 'طحينة بلدي': 'طحن'
    };
    if (map[name]) return map[name];
    var cat = null;
    (D.products || []).forEach(function (p) { if (p.name === name) cat = p.cat; });
    if (cat === 'عسل') return 'عسل';
    if (cat === 'تمر') return 'تمر';
    if (cat === 'مكسرات') return 'مكس';
    if (cat === 'بقالة') return 'بقل';
    return String(name).slice(0, 2);
  }

  function badgeClass(status) {
    if (status === 'تم التسليم' || status === 'متاح' || status === 'عميل دائم') return 'b-ok';
    if (status === 'قيد التوصيل' || status === 'قيد التحضير' || status === 'قرب يخلص') return 'b-warn';
    if (status === 'جديد' || status === 'نشط') return 'b-new';
    if (status === 'خلص') return 'b-bad';
    return 'b-new';
  }

  function badge(status) {
    return '<span class="badge ' + badgeClass(status) + '">' + status + '</span>';
  }

  /* ---------------- المودال ---------------- */
  var overlay = null;
  var demoAction = null;

  function openDemo(label) {
    if (!overlay) overlay = q('#demoOverlay');
    if (!overlay) return;
    if (demoAction) demoAction.textContent = label || 'إجراء محتاج قاعدة بيانات';
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    var btn = q('#demoClose', overlay);
    if (btn) btn.focus();
  }

  function closeDemo() {
    if (!overlay) overlay = q('#demoOverlay');
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function initDemo() {
    overlay = q('#demoOverlay');
    if (!overlay) return;
    demoAction = q('#demoAction', overlay);
    var btn = q('#demoClose', overlay);
    if (btn) btn.addEventListener('click', closeDemo);

    // أي عنصر عليه data-demo بيفتح الرسالة — الزرار بس اللي بيقفلها
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-demo]') : null;
      if (!t) return;
      e.preventDefault();
      openDemo(t.getAttribute('data-demo'));
    });

    // أي عنصر عليه data-demo ومش زرار حقيقي يفتح بالمفتاح كمان
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var t = e.target && e.target.closest ? e.target.closest('[data-demo]') : null;
      if (!t || t.tagName === 'BUTTON' || t.tagName === 'A') return;
      e.preventDefault();
      openDemo(t.getAttribute('data-demo'));
    });

    // المودال مقفول على نفسه: مفيش قفل بالخلفية ولا بمفتاح Esc
    overlay.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  /* ---------------- الدروار ---------------- */
  var drawerWrap = null;
  var drawer = null;

  function openDrawer(html) {
    if (!drawerWrap) drawerWrap = q('#drawerWrap');
    if (!drawer) drawer = q('#drawer');
    if (!drawerWrap || !drawer) return;
    drawer.innerHTML = html;
    drawerWrap.classList.add('open');
    var x = q('.d-head .x', drawer);
    if (x) x.addEventListener('click', closeDrawer);
  }

  function closeDrawer() {
    if (drawerWrap) drawerWrap.classList.remove('open');
  }

  function initDrawer() {
    drawerWrap = q('#drawerWrap');
    if (!drawerWrap) return;
    var scrim = q('.scrim', drawerWrap);
    if (scrim) scrim.addEventListener('click', closeDrawer);
  }

  /* ---------------- البحث في الشريط العلوي ---------------- */
  function initSearch() {
    var input = q('#q');
    if (!input) return;
    var box = q('#results');
    if (!box) return;

    function close() { box.classList.remove('open'); box.innerHTML = ''; }

    function render(term) {
      var t = term.trim();
      if (t.length < 2) { close(); return; }

      var prods = (D.products || []).filter(function (p) {
        return p.name.indexOf(t) > -1 || p.code.toLowerCase().indexOf(t.toLowerCase()) > -1;
      }).slice(0, 3);

      var ords = (D.orders || []).filter(function (o) {
        return o.customer.indexOf(t) > -1 || ('#' + o.id).indexOf(t) > -1;
      }).slice(0, 3);

      var custs = (D.customers || []).filter(function (c) {
        return c.name.indexOf(t) > -1;
      }).slice(0, 3);

      var html = '';
      if (prods.length) {
        html += '<div class="r-group">منتجات</div>';
        prods.forEach(function (p) {
          html += '<a href="products.html"><span class="r-ic">' + shortIcon(p.name) + '</span>' +
                  '<span>' + p.name + '</span><span class="r-sub">' + p.code + '</span></a>';
        });
      }
      if (ords.length) {
        html += '<div class="r-group">طلبات</div>';
        ords.forEach(function (o) {
          html += '<a href="orders.html"><span class="r-ic">#' + ar(o.id).slice(-2) + '</span>' +
                  '<span>' + o.customer + '</span><span class="r-sub">#' + ar(o.id) + '</span></a>';
        });
      }
      if (custs.length) {
        html += '<div class="r-group">عملاء</div>';
        custs.forEach(function (c) {
          html += '<a href="customers.html"><span class="r-ic">' + initials(c.name) + '</span>' +
                  '<span>' + c.name + '</span><span class="r-sub">' + c.city + '</span></a>';
        });
      }

      if (!html) html = '<div class="r-empty">مفيش نتايج للبحث ده</div>';
      box.innerHTML = html;
      box.classList.add('open');
    }

    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('focus', function () { if (input.value.trim().length >= 2) render(input.value); });
    document.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('.search')) close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------------- قائمة الحساب والإشعارات ---------------- */
  function initMenus() {
    var who = q('#who');
    var menu = q('#whoMenu');
    if (who && menu) {
      who.addEventListener('click', function (e) {
        e.stopPropagation();
        menu.classList.toggle('open');
      });
      document.addEventListener('click', function () { menu.classList.remove('open'); });
      menu.addEventListener('click', function (e) {
        e.stopPropagation();
        var t = e.target.closest ? e.target.closest('[data-demo]') : null;
        if (t) { menu.classList.remove('open'); openDemo(t.getAttribute('data-demo')); }
      });
    }

    var bell = q('#bell');
    var notes = q('#notes');
    if (bell && notes) {
      bell.addEventListener('click', function (e) {
        e.stopPropagation();
        notes.classList.toggle('open');
      });
      document.addEventListener('click', function () { notes.classList.remove('open'); });
      notes.addEventListener('click', function (e) {
        e.stopPropagation();
        var t = e.target.closest ? e.target.closest('[data-demo]') : null;
        if (t) { notes.classList.remove('open'); openDemo(t.getAttribute('data-demo')); }
      });
    }
  }

  /* ---------------- الداشبورد ---------------- */
  function renderTopProducts() {
    var host = q('#topProducts');
    if (!host) return;
    var html = '';
    (D.top || []).forEach(function (p) {
      html += '<div class="prod-row">' +
                '<span class="ic">' + p.icon + '</span>' +
                '<span><span class="nm">' + p.name + '</span><span class="mt">' + p.meta + '</span></span>' +
                '<span class="amt">' + p.amount + '</span>' +
              '</div>';
    });
    host.innerHTML = html;
  }

  function renderWeek() {
    var bars = q('#weekBars');
    var labels = q('#weekLabels');
    if (!bars) return;
    var max = 0;
    (D.week || []).forEach(function (d) { if (d.value > max) max = d.value; });
    var bh = '', lh = '';
    (D.week || []).forEach(function (d) {
      var h = Math.round((d.value / max) * 100);
      bh += '<div class="bar' + (d.active ? ' on' : '') + '" style="height:' + h + '%"></div>';
      lh += '<span>' + d.day + '</span>';
    });
    bars.innerHTML = bh;
    if (labels) labels.innerHTML = lh;
  }

  function renderLatestOrders() {
    var body = q('#latestOrders');
    if (!body) return;
    var rows = (D.orders || []).slice(0, 3);
    body.innerHTML = rows.map(function (o) {
      return '<tr>' +
        '<td class="num">#' + ar(o.id) + '</td>' +
        '<td>' + o.customer + '</td>' +
        '<td>' + o.city + '</td>' +
        '<td class="num">' + money(o.amount) + '</td>' +
        '<td>' + badge(o.status) + '</td>' +
      '</tr>';
    }).join('');
  }

  /* ---------------- المنتجات ---------------- */
  var prodState = { page: 1, term: '', cat: 'all', sort: 'new' };

  function prodFiltered() {
    var list = (D.products || []).slice();
    if (prodState.term) {
      var t = prodState.term.toLowerCase();
      list = list.filter(function (p) {
        return p.name.toLowerCase().indexOf(t) > -1 || p.code.toLowerCase().indexOf(t) > -1;
      });
    }
    if (prodState.cat !== 'all') {
      list = list.filter(function (p) { return p.cat === prodState.cat; });
    }
    if (prodState.sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
    else if (prodState.sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
    else if (prodState.sort === 'stock') list.sort(function (a, b) { return b.stock - a.stock; });
    return list;
  }

  function renderProducts() {
    var body = q('#productsBody');
    if (!body) return;

    var list = prodFiltered();
    var pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (prodState.page > pages) prodState.page = pages;
    var start = (prodState.page - 1) * PAGE_SIZE;
    var slice = list.slice(start, start + PAGE_SIZE);

    body.innerHTML = slice.map(function (p) {
      return '<tr class="clickable" data-product="' + p.code + '">' +
        '<td><span class="cell-prod"><span class="ic">' + shortIcon(p.name) + '</span>' +
          '<span class="tx">' + p.name + '</span></span></td>' +
        '<td class="muted">' + p.code + '</td>' +
        '<td>' + p.cat + '</td>' +
        '<td class="num">' + money(p.price) + '</td>' +
        '<td class="num">' + ar(p.stock) + ' ' + p.unit + '</td>' +
        '<td>' + badge(p.status) + '</td>' +
      '</tr>';
    }).join('');

    var range = q('#prodRange');
    if (range) {
      if (!list.length) range.textContent = 'مفيش نتايج';
      else range.textContent = 'عرض ' + ar(start + 1) + '-' + ar(Math.min(start + PAGE_SIZE, list.length)) + ' من ' + ar(list.length);
    }

    var pager = q('#prodPager');
    if (pager) {
      var html = '<button data-page="prev"' + (prodState.page === 1 ? ' disabled' : '') + '>السابق</button>';
      for (var i = 1; i <= pages; i++) {
        html += '<button data-page="' + i + '" class="' + (i === prodState.page ? 'on' : '') + '">' + ar(i) + '</button>';
      }
      html += '<button data-page="next"' + (prodState.page === pages ? ' disabled' : '') + '>التالي</button>';
      pager.innerHTML = html;

      qa('button', pager).forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-page');
          if (v === 'prev') prodState.page = Math.max(1, prodState.page - 1);
          else if (v === 'next') prodState.page = Math.min(pages, prodState.page + 1);
          else prodState.page = parseInt(v, 10);
          renderProducts();
        });
      });
    }

    qa('tr[data-product]', body).forEach(function (tr) {
      tr.addEventListener('click', function () {
        var p = (D.products || []).filter(function (x) { return x.code === tr.getAttribute('data-product'); })[0];
        if (p) openProduct(p);
      });
    });
  }

  function openProduct(p) {
    openDrawer(
      '<div class="d-head"><h3>تفاصيل المنتج</h3><button class="x" aria-label="قفل">✕</button></div>' +
      '<div class="d-body">' +
        '<div class="d-avatar">' + shortIcon(p.name) + '</div>' +
        '<div class="d-title">' + p.name + '</div>' +
        '<div class="d-sub">' + p.code + ' · ' + p.cat + '</div>' +
        '<div style="margin-top:16px">' +
          '<div class="d-row"><span class="k">السعر</span><span class="v">' + money(p.price) + '</span></div>' +
          '<div class="d-row"><span class="k">المخزون</span><span class="v">' + ar(p.stock) + ' ' + p.unit + '</span></div>' +
          '<div class="d-row"><span class="k">الحالة</span><span class="v">' + badge(p.status) + '</span></div>' +
          '<div class="d-row"><span class="k">آخر تحديث للمخزون</span><span class="v">٢٤ ديسمبر · ١١:٢٠ ص</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="d-foot">' +
        '<button class="btn btn-primary" data-demo="تعديل منتج: ' + p.name + '">تعديل المنتج</button>' +
        '<button class="btn btn-ghost" data-demo="حذف منتج: ' + p.name + '">حذف المنتج</button>' +
      '</div>'
    );
  }

  function initProducts() {
    if (!q('#productsBody')) return;
    var s = q('#prodSearch');
    var c = q('#prodCat');
    var so = q('#prodSort');
    if (s) s.addEventListener('input', function () { prodState.term = s.value; prodState.page = 1; renderProducts(); });
    if (c) c.addEventListener('change', function () { prodState.cat = c.value; prodState.page = 1; renderProducts(); });
    if (so) so.addEventListener('change', function () { prodState.sort = so.value; prodState.page = 1; renderProducts(); });
    renderProducts();
  }

  /* ---------------- الطلبات ---------------- */
  var ordState = { page: 1 };

  function renderOrders() {
    var body = q('#ordersBody');
    if (!body) return;
    var list = D.orders || [];
    var pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (ordState.page > pages) ordState.page = pages;
    var start = (ordState.page - 1) * PAGE_SIZE;
    var slice = list.slice(start, start + PAGE_SIZE);

    body.innerHTML = slice.map(function (o) {
      return '<tr class="clickable" data-order="' + o.id + '">' +
        '<td class="num">#' + ar(o.id) + '</td>' +
        '<td>' + o.customer + '</td>' +
        '<td>' + o.items + '</td>' +
        '<td>' + o.city + '</td>' +
        '<td class="muted">' + o.pay + '</td>' +
        '<td class="num">' + money(o.amount) + '</td>' +
        '<td>' + badge(o.status) + '</td>' +
      '</tr>';
    }).join('');

    var range = q('#ordRange');
    if (range) range.textContent = 'عرض ' + ar(start + 1) + '-' + ar(Math.min(start + PAGE_SIZE, list.length)) + ' من ' + ar(list.length) + ' طلب';

    var pager = q('#ordPager');
    if (pager) {
      var html = '<button data-page="prev"' + (ordState.page === 1 ? ' disabled' : '') + '>السابق</button>';
      for (var i = 1; i <= pages; i++) {
        html += '<button data-page="' + i + '" class="' + (i === ordState.page ? 'on' : '') + '">' + ar(i) + '</button>';
      }
      html += '<button data-page="next"' + (ordState.page === pages ? ' disabled' : '') + '>التالي</button>';
      pager.innerHTML = html;
      qa('button', pager).forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-page');
          if (v === 'prev') ordState.page = Math.max(1, ordState.page - 1);
          else if (v === 'next') ordState.page = Math.min(pages, ordState.page + 1);
          else ordState.page = parseInt(v, 10);
          renderOrders();
        });
      });
    }

    qa('tr[data-order]', body).forEach(function (tr) {
      tr.addEventListener('click', function () {
        var o = list.filter(function (x) { return String(x.id) === tr.getAttribute('data-order'); })[0];
        if (o) openOrder(o);
      });
    });
  }

  function openOrder(o) {
    openDrawer(
      '<div class="d-head"><h3>طلب #' + ar(o.id) + '</h3><button class="x" aria-label="قفل">✕</button></div>' +
      '<div class="d-body">' +
        '<div class="d-title">' + o.customer + '</div>' +
        '<div class="d-sub">' + o.city + ' · ' + o.date + '</div>' +
        '<div style="margin-top:16px">' +
          '<div class="d-row"><span class="k">المنتجات</span><span class="v">' + o.items + '</span></div>' +
          '<div class="d-row"><span class="k">المبلغ</span><span class="v">' + money(o.amount) + '</span></div>' +
          '<div class="d-row"><span class="k">طريقة الدفع</span><span class="v">' + o.pay + '</span></div>' +
          '<div class="d-row"><span class="k">الحالة</span><span class="v">' + badge(o.status) + '</span></div>' +
          '<div class="d-row"><span class="k">الشحن</span><span class="v">توصيل خلال ٢٤ ساعة</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="d-foot">' +
        '<button class="btn btn-primary" data-demo="تأكيد الطلب #' + ar(o.id) + '">تأكيد الطلب</button>' +
        '<button class="btn btn-ghost" data-demo="تعيين مندوب للطلب #' + ar(o.id) + '">تعيين مندوب</button>' +
        '<button class="btn btn-ghost" data-demo="إلغاء الطلب #' + ar(o.id) + '">إلغاء الطلب</button>' +
      '</div>'
    );
  }

  function initOrders() {
    if (!q('#ordersBody')) return;
    renderOrders();
  }

  /* ---------------- العملاء ---------------- */
  var custState = { page: 1, term: '', city: 'all' };

  function renderCustomers() {
    var body = q('#customersBody');
    if (!body) return;

    var list = (D.customers || []).slice();
    if (custState.term) {
      var t = custState.term.trim();
      list = list.filter(function (c) { return c.name.indexOf(t) > -1; });
    }
    if (custState.city !== 'all') {
      list = list.filter(function (c) { return c.city === custState.city; });
    }

    var pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (custState.page > pages) custState.page = pages;
    var start = (custState.page - 1) * PAGE_SIZE;
    var slice = list.slice(start, start + PAGE_SIZE);

    body.innerHTML = slice.map(function (c) {
      return '<tr class="clickable" data-customer="' + c.name + '">' +
        '<td><span class="cell-user"><span class="av">' + initials(c.name) + '</span>' +
          '<span class="tx">' + c.name + '</span></span></td>' +
        '<td>' + c.city + '</td>' +
        '<td class="num">' + ar(c.orders) + '</td>' +
        '<td class="num">' + money(c.total) + '</td>' +
        '<td class="muted">' + c.last + '</td>' +
        '<td>' + badge(c.status) + '</td>' +
      '</tr>';
    }).join('');

    var range = q('#custRange');
    if (range) range.textContent = 'عرض ' + ar(start + 1) + '-' + ar(Math.min(start + PAGE_SIZE, list.length)) + ' من ' + ar(list.length) + ' عميل';

    var pager = q('#custPager');
    if (pager) {
      var html = '<button data-page="prev"' + (custState.page === 1 ? ' disabled' : '') + '>السابق</button>';
      for (var i = 1; i <= pages; i++) {
        html += '<button data-page="' + i + '" class="' + (i === custState.page ? 'on' : '') + '">' + ar(i) + '</button>';
      }
      html += '<button data-page="next"' + (custState.page === pages ? ' disabled' : '') + '>التالي</button>';
      pager.innerHTML = html;
      qa('button', pager).forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-page');
          if (v === 'prev') custState.page = Math.max(1, custState.page - 1);
          else if (v === 'next') custState.page = Math.min(pages, custState.page + 1);
          else custState.page = parseInt(v, 10);
          renderCustomers();
        });
      });
    }

    qa('tr[data-customer]', body).forEach(function (tr) {
      tr.addEventListener('click', function () {
        var c = (D.customers || []).filter(function (x) { return x.name === tr.getAttribute('data-customer'); })[0];
        if (c) openCustomer(c);
      });
    });
  }

  function openCustomer(c) {
    openDrawer(
      '<div class="d-head"><h3>ملف العميل</h3><button class="x" aria-label="قفل">✕</button></div>' +
      '<div class="d-body">' +
        '<div class="d-avatar">' + initials(c.name) + '</div>' +
        '<div class="d-title">' + c.name + '</div>' +
        '<div class="d-sub">' + c.city + ' · ' + c.status + '</div>' +
        '<div style="margin-top:16px">' +
          '<div class="d-row"><span class="k">عدد الطلبات</span><span class="v">' + ar(c.orders) + ' طلب</span></div>' +
          '<div class="d-row"><span class="k">إجمالي المشتريات</span><span class="v">' + money(c.total) + '</span></div>' +
          '<div class="d-row"><span class="k">آخر طلب</span><span class="v">' + c.last + '</span></div>' +
          '<div class="d-row"><span class="k">متوسط الطلب</span><span class="v">' + money(Math.round(c.total / c.orders)) + '</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="d-foot">' +
        '<button class="btn btn-primary" data-demo="إرسال رسالة واتساب لـ ' + c.name + '">مراسلة على واتساب</button>' +
        '<button class="btn btn-ghost" data-demo="الاتصال بـ ' + c.name + '">اتصال</button>' +
        '<button class="btn btn-ghost" data-demo="تعديل بيانات ' + c.name + '">تعديل البيانات</button>' +
      '</div>'
    );
  }

  function initCustomers() {
    if (!q('#customersBody')) return;
    var s = q('#custSearch');
    var c = q('#custCity');
    if (s) s.addEventListener('input', function () { custState.term = s.value; custState.page = 1; renderCustomers(); });
    if (c) c.addEventListener('change', function () { custState.city = c.value; custState.page = 1; renderCustomers(); });
    renderCustomers();
  }

  /* ---------------- التقارير ---------------- */
  function renderMonths() {
    var bars = q('#monthBars');
    var labels = q('#monthLabels');
    if (!bars) return;
    var max = 0;
    (D.months || []).forEach(function (m) { if (m.value > max) max = m.value; });
    var bh = '', lh = '';
    (D.months || []).forEach(function (m, i) {
      var h = Math.round((m.value / max) * 100);
      var on = i === (D.months.length - 1);
      bh += '<div class="bar' + (on ? ' on' : '') + '" style="height:' + h + '%"></div>';
      lh += '<span>' + m.label + '</span>';
    });
    bars.innerHTML = bh;
    if (labels) labels.innerHTML = lh;
  }

  function renderBarsList(hostSel, rows, alt) {
    var host = q(hostSel);
    if (!host) return;
    host.innerHTML = rows.map(function (r) {
      return '<div class="row">' +
        '<div class="top"><span>' + r.name + '</span><b>' + ar(r.value) + '%</b></div>' +
        '<div class="track"><div class="fill' + (alt ? ' alt' : '') + '" style="width:' + r.value + '%"></div></div>' +
      '</div>';
    }).join('');
  }

  function initReports() {
    if (!q('#monthBars')) return;
    renderMonths();
    renderBarsList('#cityBars', D.cities || [], false);
    renderBarsList('#payBars', D.payments || [], true);
  }

  /* ---------------- الإعدادات ---------------- */
  function initSettings() {
    qa('.switch').forEach(function (sw) {
      sw.addEventListener('click', function (e) {
        e.preventDefault();
        openDemo('تغيير إعداد: ' + (sw.getAttribute('data-label') || 'إشعارات'));
      });
    });
  }

  /* ---------------- تشغيل ---------------- */
  function boot() {
    initDemo();
    initDrawer();
    initSearch();
    initMenus();
    renderTopProducts();
    renderWeek();
    renderLatestOrders();
    initProducts();
    initOrders();
    initCustomers();
    initReports();
    initSettings();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
