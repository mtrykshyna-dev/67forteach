function isEmail(text) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text);
}

function fillCitySelect(citySelect, branchSelect, city, branch) {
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
            html += '<option value="' + list[i] + '">Відділення ' + list[i] + '</option>';
        }
        branchSelect.innerHTML = html;
    }

    citySelect.addEventListener('change', fillBranches);
    citySelect.value = city || '';
    fillBranches();
    branchSelect.value = branch || '';
}

document.addEventListener('DOMContentLoaded', function () {
    const authSection = document.getElementById('authSection');
    const profileSection = document.getElementById('profileSection');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const profileForm = document.getElementById('profileForm');
    let citiesFilled = false;

    function showError(form, text) {
        const error = form.querySelector('.form-error');
        error.textContent = text;
        error.hidden = !text;
    }

    document.querySelectorAll('.auth-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.auth-tab').forEach(function (t) {
                t.classList.remove('active');
            });
            tab.classList.add('active');
            loginForm.hidden = tab.dataset.tab !== 'login';
            registerForm.hidden = tab.dataset.tab !== 'register';
        });
    });

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = loginForm.email.value;
        const password = loginForm.password.value;
        if (!isEmail(email)) {
            showError(loginForm, 'Введіть правильний e-mail');
            return;
        }
        if (!password) {
            showError(loginForm, 'Введіть пароль');
            return;
        }
        const error = loginUser(email, password);
        if (error) {
            showError(loginForm, error);
            return;
        }
        showToast('Ви увійшли в акаунт');
        render();
    });

    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = registerForm.elements.namedItem('name').value;
        const email = registerForm.email.value;
        const password = registerForm.password.value;
        if (name.trim().length < 2) {
            showError(registerForm, 'Введіть ім’я');
            return;
        }
        if (!isEmail(email)) {
            showError(registerForm, 'Введіть правильний e-mail');
            return;
        }
        if (password.length < 6) {
            showError(registerForm, 'Пароль має містити щонайменше 6 символів');
            return;
        }
        if (password !== registerForm.password2.value) {
            showError(registerForm, 'Паролі не збігаються');
            return;
        }
        const error = registerUser(name, email, password);
        if (error) {
            showError(registerForm, error);
            return;
        }
        showToast('Акаунт створено');
        render();
    });

    document.getElementById('logoutBtn').addEventListener('click', function () {
        logoutUser();
        showToast('Ви вийшли з акаунту');
        render();
    });

    profileForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = profileForm.elements.namedItem('name').value.trim();
        if (name.length < 2) {
            showToast('Вкажіть ім’я');
            return;
        }
        updateUser({
            name: name,
            phone: profileForm.phone.value.trim(),
            city: profileForm.city.value,
            branch: profileForm.branch.value
        });
        showToast('Дані збережено');
        render();
    });

    function renderOrders(user) {
        const box = document.getElementById('ordersList');
        const orders = getOrders().filter(function (o) { return o.customer.email === user.email; });
        if (orders.length === 0) {
            box.innerHTML = '<p class="muted">Замовлень поки немає. <a href="index_3.html">До каталогу →</a></p>';
            return;
        }
        let html = '';
        for (let i = 0; i < orders.length; i++) {
            const o = orders[i];
            const items = [];
            for (let j = 0; j < o.items.length; j++) {
                items.push(o.items[j].name + ' (' + o.items[j].size + ') × ' + o.items[j].qty);
            }
            html += '<div class="order-card">' +
                '<div class="order-head">' +
                    '<a href="thanks.html?order=' + o.number + '"><b>№ ' + o.number + '</b></a>' +
                    '<span class="order-status">' + o.status + '</span>' +
                '</div>' +
                '<p class="muted">' + new Date(o.date).toLocaleString('uk-UA') + '</p>' +
                '<p>' + items.join(', ') + '</p>' +
                '<p><b>' + formatPrice(o.totals.total) + '</b></p>' +
            '</div>';
        }
        box.innerHTML = html;
    }

    function render() {
        const user = getCurrentUser();
        authSection.hidden = !!user;
        profileSection.hidden = !user;

        document.querySelectorAll('.account-link').forEach(function (link) {
            link.classList.toggle('logged-in', !!user);
        });
        if (!user) return;

        document.getElementById('userName').textContent = user.name;
        profileForm.elements.namedItem('name').value = user.name;
        profileForm.email.value = user.email;
        profileForm.phone.value = user.phone || '';
        if (!citiesFilled) {
            fillCitySelect(document.getElementById('profileCity'), document.getElementById('profileBranch'), user.city, user.branch);
            citiesFilled = true;
        }
        document.getElementById('favCount').textContent = getFavorites().length;
        document.getElementById('cartCount').textContent = cartCount();
        renderOrders(user);
    }

    render();
});
