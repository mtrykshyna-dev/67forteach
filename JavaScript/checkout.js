document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('checkoutForm');
    const summary = document.getElementById('orderSummary');
    const citySelect = document.getElementById('field_city');
    const branchSelect = document.getElementById('field_branch');
    const user = getCurrentUser();

    if (getCart().length === 0) {
        form.hidden = true;
        summary.hidden = true;
        document.getElementById('emptyCart').hidden = false;
        return;
    }

    for (const name in CITIES) {
        citySelect.innerHTML += '<option value="' + name + '">' + name + '</option>';
    }

    function fillBranches() {
        const list = CITIES[citySelect.value];
        if (!list) {
            branchSelect.innerHTML = '<option value="">Спочатку оберіть місто</option>';
            return;
        }
        let html = '<option value="">Оберіть відділення</option>';
        for (let i = 0; i < list.length; i++) {
            html += '<option value="' + list[i] + '">' + list[i] + '</option>';
        }
        branchSelect.innerHTML = html;
    }
    citySelect.addEventListener('change', fillBranches);

    if (user) {
        form.elements.namedItem('name').value = user.name || '';
        form.email.value = user.email || '';
        form.phone.value = user.phone || '';
        citySelect.value = user.city || '';
        fillBranches();
        branchSelect.value = user.branch || '';
    }

    function deliveryType() {
        return form.querySelector('input[name="delivery"]:checked').value;
    }

    function toggleBranchFields() {
        const pickup = deliveryType() === 'pickup';
        document.querySelectorAll('.branch-field').forEach(function (field) {
            field.hidden = pickup;
            if (pickup) showError(field.querySelector('.control'), '');
        });
        const cashLabel = form.querySelector('input[name="cost"][value="cash"]').parentElement;
        if (pickup) {
            cashLabel.lastChild.textContent = ' При отриманні в офісі';
        } else {
            cashLabel.lastChild.textContent = ' При отриманні в відділенні';
        }
        renderSummary();
    }
    form.querySelectorAll('input[name="delivery"]').forEach(function (radio) {
        radio.addEventListener('change', toggleBranchFields);
    });

    function renderSummary() {
        const cart = getCart();
        let html = '';
        for (let i = 0; i < cart.length; i++) {
            const p = getProduct(cart[i].id);
            if (!p) continue;
            html += '<li><img src="' + p.image + '" alt="">' +
                '<span>' + p.name + '<br><small>Розмір ' + cart[i].size + ' · ' + cart[i].qty + ' шт.</small></span>' +
                '<b>' + formatPrice(p.price * cart[i].qty) + '</b></li>';
        }
        document.getElementById('summaryItems').innerHTML = html;

        const t = calcTotals(deliveryType());
        let deliveryText = 'безкоштовно';
        if (t.delivery > 0) deliveryText = formatPrice(t.delivery);
        document.getElementById('summaryRows').innerHTML =
            '<div><span>Товари</span><span>' + formatPrice(t.subtotal) + '</span></div>' +
            '<div><span>Доставка</span><span>' + deliveryText + '</span></div>' +
            '<div class="total"><span>До сплати</span><span>' + formatPrice(t.total) + '</span></div>';
    }

    function formatPhone(value) {
        let digits = value.replace(/\D/g, '');
        if (digits.startsWith('0')) digits = '38' + digits;
        if (digits.startsWith('80')) digits = '3' + digits;
        if (!digits.startsWith('380')) digits = '380' + digits.replace(/^3?8?0?/, '');
        digits = digits.slice(0, 12);
        const parts = [digits.slice(0, 3), digits.slice(3, 5), digits.slice(5, 8), digits.slice(8, 10), digits.slice(10, 12)];
        return '+' + parts.filter(Boolean).join(' ');
    }

    form.phone.addEventListener('input', function (e) {
        const digits = form.phone.value.replace(/\D/g, '');
        if (digits.length === 0 || (e.inputType && e.inputType.indexOf('delete') === 0 && digits.length <= 3)) {
            form.phone.value = '';
            return;
        }
        form.phone.value = formatPhone(form.phone.value);
    });

    const validators = {
        name: function (v) {
            v = v.trim();
            if (!v) return 'Це поле обов’язкове';
            if (v.split(/\s+/).length < 2) return 'Введіть ім’я та прізвище, наприклад: Іван Франко';
            if (!/^[A-Za-zА-Яа-яІіЇїЄєҐґ'’\-\s]+$/.test(v)) return 'ПІБ може містити лише літери';
            return '';
        },
        email: function (v) {
            if (!v.trim()) return 'Це поле обов’язкове';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return 'Дане поле заповнене неправильно. Приклад: i.franko@gmail.com';
            return '';
        },
        phone: function (v) {
            const digits = v.replace(/\D/g, '');
            if (!digits) return 'Це поле обов’язкове';
            if (digits.length < 12) return 'Дане поле заповнене неправильно. Тут не вистачає ' + (12 - digits.length) + ' цифр(и)';
            return '';
        },
        city: function (v) {
            if (deliveryType() === 'pickup') return '';
            return v ? '' : 'Оберіть місто зі списку';
        },
        branch: function (v) {
            if (deliveryType() === 'pickup') return '';
            return v ? '' : 'Оберіть відділення';
        },
        agree: function (v, el) {
            return el.checked ? '' : 'Потрібно погодитися з умовами';
        }
    };

    function showError(el, message) {
        const field = el.closest('.field');
        const msg = field.querySelector('.error_massage');
        const hasError = message !== '';
        field.classList.toggle('error', hasError);
        if (el.classList.contains('control')) el.classList.toggle('error', hasError);
        msg.textContent = message;
        msg.hidden = !hasError;
    }

    function validateField(el) {
        const message = validators[el.name](el.value, el);
        showError(el, message);
        return message === '';
    }

    for (const name in validators) {
        const el = form.elements.namedItem(name);
        el.addEventListener('blur', function () { validateField(el); });
        el.addEventListener('change', function () { validateField(el); });
        el.addEventListener('input', function () {
            if (el.closest('.field').classList.contains('error')) validateField(el);
        });
    }

    form.addEventListener('reset', function () {
        setTimeout(function () {
            form.querySelectorAll('.field').forEach(function (f) {
                f.classList.remove('error');
                const msg = f.querySelector('.error_massage');
                if (msg) msg.hidden = true;
            });
            form.querySelectorAll('.control').forEach(function (c) { c.classList.remove('error'); });
            fillBranches();
            toggleBranchFields();
        });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        let firstInvalid = null;
        for (const name in validators) {
            const el = form.elements.namedItem(name);
            if (!validateField(el) && !firstInvalid) firstInvalid = el;
        }
        if (firstInvalid) {
            firstInvalid.focus();
            firstInvalid.closest('.field').scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        const delivery = deliveryType();
        let city = citySelect.value;
        let branch = branchSelect.value;
        if (delivery === 'pickup') {
            city = 'Київ';
            branch = '';
        }

        const items = [];
        const cart = getCart();
        for (let i = 0; i < cart.length; i++) {
            const p = getProduct(cart[i].id);
            if (!p) continue;
            items.push({ id: p.id, name: p.name, size: cart[i].size, qty: cart[i].qty, price: p.price, image: p.image });
        }

        const order = {
            number: 'SS' + String(Date.now()).slice(-6) + Math.floor(Math.random() * 90 + 10),
            date: new Date().toISOString(),
            status: 'Прийнято',
            items: items,
            customer: {
                name: form.elements.namedItem('name').value.trim(),
                email: form.email.value.trim().toLowerCase(),
                phone: form.phone.value.trim(),
                city: city,
                branch: branch,
                comment: form.comment.value.trim()
            },
            delivery: delivery,
            payment: form.querySelector('input[name="cost"]:checked').value,
            totals: calcTotals(delivery)
        };

        saveOrder(order);

        if (user) {
            let userCity = user.city;
            if (!userCity && delivery === 'branch') userCity = city;
            updateUser({
                phone: user.phone || order.customer.phone,
                city: userCity || '',
                branch: user.branch || branch
            });
        }

        setCart([]);
        window.location.href = 'thanks.html?order=' + order.number;
    });

    toggleBranchFields();
});
