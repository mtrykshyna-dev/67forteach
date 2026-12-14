
function loadData(key, defaultValue) {
    try {
        const text = localStorage.getItem(key);
        if (text) {
            return JSON.parse(text);
        }
    } catch (e) {
    }
    return defaultValue;
}

function saveData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
    }
}

function formatPrice(price) {
    return Math.round(price).toLocaleString('uk-UA') + ' ₴';
}

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}

function getProduct(id) {
    for (let i = 0; i < PRODUCTS.length; i++) {
        if (PRODUCTS[i].id === id) {
            return PRODUCTS[i];
        }
    }
    return null;
}

function productUrl(p) {
    return 'index_2.html?id=' + p.id;
}

function productsInCategory(category) {
    const result = [];
    for (let i = 0; i < PRODUCTS.length; i++) {
        const p = PRODUCTS[i];
        if (!category || category === 'all') {
            result.push(p);
        } else if (category === 'new') {
            if (p.isNew) result.push(p);
        } else if (CATEGORY_GROUPS[category]) {
            if (CATEGORY_GROUPS[category].includes(p.category)) result.push(p);
        } else if (p.category === category) {
            result.push(p);
        }
    }
    return result;
}

function chartTypeFor(p) {
    if (p.category === 'shoes') return 'shoes';
    if (p.sizes === SIZES_ONE) return null;
    if (p.sizes === SIZES_JEANS) return 'jeans';
    return 'clothes';
}

function getCart() {
    return loadData('ss_cart', []);
}

function setCart(cart) {
    saveData('ss_cart', cart);
    updateBadges();
}

function addToCart(id, size) {
    const cart = getCart();
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === id && cart[i].size === size) {
            cart[i].qty = Math.min(cart[i].qty + 1, 10);
            found = true;
        }
    }
    if (!found) {
        cart.push({ id: id, size: size, qty: 1 });
    }
    setCart(cart);
}

function changeCartQty(index, qty) {
    const cart = getCart();
    if (qty < 1) qty = 1;
    if (qty > 10) qty = 10;
    cart[index].qty = qty;
    setCart(cart);
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    setCart(cart);
}

function cartCount() {
    const cart = getCart();
    let count = 0;
    for (let i = 0; i < cart.length; i++) {
        count += cart[i].qty;
    }
    return count;
}

function cartSubtotal() {
    const cart = getCart();
    let sum = 0;
    for (let i = 0; i < cart.length; i++) {
        const p = getProduct(cart[i].id);
        if (p) sum += p.price * cart[i].qty;
    }
    return sum;
}

function calcTotals(deliveryType) {
    const subtotal = cartSubtotal();
    let delivery = 0;
    if (deliveryType !== 'pickup' && subtotal > 0 && subtotal < DELIVERY.freeFrom) {
        delivery = DELIVERY.price;
    }
    return { subtotal: subtotal, delivery: delivery, total: subtotal + delivery };
}

function getFavorites() {
    return loadData('ss_fav', []);
}

function isFavorite(id) {
    return getFavorites().includes(id);
}

function toggleFavorite(id) {
    const fav = getFavorites();
    const index = fav.indexOf(id);
    if (index === -1) {
        fav.push(id);
    } else {
        fav.splice(index, 1);
    }
    saveData('ss_fav', fav);
    updateBadges();
    return index === -1;
}

function addRecent(id) {
    const recent = loadData('ss_recent', []);
    const index = recent.indexOf(id);
    if (index !== -1) recent.splice(index, 1);
    recent.unshift(id);
    saveData('ss_recent', recent.slice(0, 8));
}

function getRecent() {
    const ids = loadData('ss_recent', []);
    const result = [];
    for (let i = 0; i < ids.length; i++) {
        const p = getProduct(ids[i]);
        if (p) result.push(p);
    }
    return result;
}

function getReviews(id) {
    const own = loadData('ss_reviews', {})[id] || [];
    const base = DEFAULT_REVIEWS[id] || [];
    return own.concat(base);
}

function addReview(id, review) {
    const all = loadData('ss_reviews', {});
    if (!all[id]) all[id] = [];
    all[id].unshift(review);
    saveData('ss_reviews', all);
}

function getVotes() {
    return loadData('ss_votes', {});
}

function voteReview(reviewId, type) {
    const votes = getVotes();
    if (votes[reviewId] === type) {
        votes[reviewId] = null;
    } else {
        votes[reviewId] = type;
    }
    saveData('ss_votes', votes);
}

function ratedReviews(id) {
    return getReviews(id).filter(function (r) { return r.rating > 0; });
}

function averageRating(id) {
    const reviews = ratedReviews(id);
    if (reviews.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < reviews.length; i++) {
        sum += reviews[i].rating;
    }
    return sum / reviews.length;
}

function starsText(rating) {
    if (!rating) return '';
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function simpleHash(text) {
    let hash = 5381;
    for (let i = 0; i < text.length; i++) {
        hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
    }
    return 'h' + (hash >>> 0).toString(16);
}

function getUsers() {
    return loadData('ss_users', []);
}

function findUser(email) {
    const users = getUsers();
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email) return users[i];
    }
    return null;
}

function getCurrentUser() {
    const email = loadData('ss_session', null);
    if (!email) return null;
    return findUser(email);
}

function registerUser(name, email, password) {
    email = email.trim().toLowerCase();
    if (findUser(email)) {
        return 'Користувач з таким e-mail уже існує';
    }
    const users = getUsers();
    users.push({ name: name.trim(), email: email, pass: simpleHash(password), phone: '', city: '', branch: '' });
    saveData('ss_users', users);
    saveData('ss_session', email);
    return '';
}

function loginUser(email, password) {
    email = email.trim().toLowerCase();
    const user = findUser(email);
    if (!user || user.pass !== simpleHash(password)) {
        return 'Неправильний e-mail або пароль';
    }
    saveData('ss_session', email);
    return '';
}

function logoutUser() {
    saveData('ss_session', null);
}

function updateUser(fields) {
    const current = getCurrentUser();
    if (!current) return;
    const users = getUsers();
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === current.email) {
            for (const key in fields) {
                users[i][key] = fields[key];
            }
        }
    }
    saveData('ss_users', users);
}

function getOrders() {
    return loadData('ss_orders', []);
}

function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    saveData('ss_orders', orders);
}

function showToast(message, linkText, linkHref) {
    let box = document.querySelector('.toast-box');
    if (!box) {
        box = document.createElement('div');
        box.className = 'toast-box';
        document.body.appendChild(box);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = '<span>' + escapeHtml(message) + '</span>';
    if (linkText) {
        toast.innerHTML += '<a href="' + linkHref + '">' + linkText + '</a>';
    }
    box.appendChild(toast);
    setTimeout(function () { toast.classList.add('toast-hide'); }, 3200);
    setTimeout(function () { toast.remove(); }, 3700);
}

function openModal(html, extraClass) {
    closeModal();
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML =
        '<div class="modal ' + (extraClass || '') + '">' +
            '<button type="button" class="modal-close" aria-label="Закрити">×</button>' +
            html +
        '</div>';
    document.body.appendChild(overlay);
    document.body.classList.add('no-scroll');

    overlay.addEventListener('click', function (e) {
        if (e.target === overlay || e.target.classList.contains('modal-close')) {
            closeModal();
        }
    });
    return overlay.querySelector('.modal');
}

function closeModal() {
    const overlay = document.querySelector('.modal-overlay');
    if (overlay) overlay.remove();
    document.body.classList.remove('no-scroll');
}

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
});

function updateBadges() {
    const cartNumber = cartCount();
    const favNumber = getFavorites().length;
    document.querySelectorAll('[data-badge="cart"]').forEach(function (badge) {
        badge.textContent = cartNumber;
        badge.hidden = cartNumber === 0;
    });
    document.querySelectorAll('[data-badge="fav"]').forEach(function (badge) {
        badge.textContent = favNumber;
        badge.hidden = favNumber === 0;
    });
}

function renderProductCard(p) {
    const url = productUrl(p);
    let favClass = 'article_coments fav-btn';
    if (isFavorite(p.id)) favClass += ' fav-active';
    return '' +
        '<article>' +
            '<div class="article_img">' +
                '<a href="' + url + '"><img src="' + p.image + '" alt="' + p.name + '"></a>' +
                '<button type="button" class="' + favClass + '" data-fav="' + p.id + '" aria-label="Додати в обране">' +
                    '<img class="icon" src="img/favourite.png" alt="">' +
                '</button>' +
            '</div>' +
            '<div class="article_info">' +
                '<h2 class="type"><a href="' + url + '">' + p.name + '</a></h2>' +
                '<h3 class="cost">' + formatPrice(p.price) + '</h3>' +
                '<p class="inf"><a href="' + url + '">' + p.short + '</a></p>' +
                '<div class="buttom_1"><a href="' + url + '">Докладніше</a></div>' +
                '<div class="buttom_2"><a href="cart.html" data-buy="' + p.id + '">Придбати</a></div>' +
            '</div>' +
        '</article>';
}

function openSizePicker(id) {
    const p = getProduct(id);
    if (p.sizes.length === 1) {
        addToCart(p.id, p.sizes[0]);
        showToast('«' + p.name + '» додано в кошик', 'Перейти до кошика →', 'cart.html');
        return;
    }
    const sold = p.soldOut || [];
    let buttons = '';
    for (let i = 0; i < p.sizes.length; i++) {
        const size = p.sizes[i];
        if (sold.includes(size)) {
            buttons += '<button type="button" class="pick-size" disabled title="Немає в наявності">' + size + '</button>';
        } else {
            buttons += '<button type="button" class="pick-size" data-size="' + size + '">' + size + '</button>';
        }
    }
    const modal = openModal(
        '<h3 class="modal-title">Оберіть розмір</h3>' +
        '<p class="modal-sub">' + p.name + ' — ' + formatPrice(p.price) + '</p>' +
        '<div class="pick-size-grid">' + buttons + '</div>' +
        '<a class="modal-link" href="' + productUrl(p) + '">Розмірна сітка та підбір розміру →</a>'
    );
    modal.querySelectorAll('.pick-size').forEach(function (btn) {
        btn.addEventListener('click', function () {
            addToCart(p.id, btn.dataset.size);
            closeModal();
            showToast('«' + p.name + '», розмір ' + btn.dataset.size + ' — у кошику', 'Перейти до кошика →', 'cart.html');
        });
    });
}

function bindCardActions(container, onFavChange) {
    container.addEventListener('click', function (e) {
        const favBtn = e.target.closest('[data-fav]');
        if (favBtn) {
            e.preventDefault();
            const added = toggleFavorite(favBtn.dataset.fav);
            favBtn.classList.toggle('fav-active', added);
            if (added) {
                showToast('Додано в обране', 'Переглянути →', 'favorites.html');
            } else {
                showToast('Прибрано з обраного');
            }
            if (onFavChange) onFavChange();
            return;
        }
        const buyBtn = e.target.closest('[data-buy]');
        if (buyBtn) {
            e.preventDefault();
            openSizePicker(buyBtn.dataset.buy);
        }
    });
}

function searchProducts(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(function (p) {
        const text = (p.name + ' ' + p.short + ' ' + CATEGORIES[p.category] + ' ' + p.color).toLowerCase();
        return text.includes(q);
    });
}

function initSearch() {
    document.querySelectorAll('.search-bar').forEach(function (form) {
        const input = form.querySelector('input');
        form.action = 'index_3.html';
        input.name = 'q';
        input.autocomplete = 'off';
        if (getParam('q')) input.value = getParam('q');

        const list = document.createElement('div');
        list.className = 'search-suggest';
        list.hidden = true;
        form.appendChild(list);

        input.addEventListener('input', function () {
            if (!input.value.trim()) {
                list.hidden = true;
                return;
            }
            const found = searchProducts(input.value).slice(0, 5);
            if (found.length === 0) {
                list.innerHTML = '<div class="suggest-empty">Нічого не знайдено</div>';
            } else {
                let html = '';
                for (let i = 0; i < found.length; i++) {
                    const p = found[i];
                    html += '<a class="suggest-item" href="' + productUrl(p) + '">' +
                        '<img src="' + p.image + '" alt="">' +
                        '<span class="suggest-name">' + p.name + '</span>' +
                        '<span class="suggest-price">' + formatPrice(p.price) + '</span>' +
                    '</a>';
                }
                list.innerHTML = html + '<button type="submit" class="suggest-all">Усі результати →</button>';
            }
            list.hidden = false;
        });

        form.addEventListener('submit', function (e) {
            if (!input.value.trim()) e.preventDefault();
        });

        document.addEventListener('click', function (e) {
            if (!form.contains(e.target)) list.hidden = true;
        });
    });
}

document.addEventListener('DOMContentLoaded', function () {
    updateBadges();
    initSearch();

    const user = getCurrentUser();
    document.querySelectorAll('.account-link').forEach(function (link) {
        if (user) {
            link.title = 'Кабінет: ' + user.name;
            link.classList.add('logged-in');
        } else {
            link.title = 'Увійти / Зареєструватися';
        }
    });
});
