document.addEventListener('DOMContentLoaded', function () {
    const id = getParam('id') || 'flared-cross';
    const p = getProduct(id);

    if (!p) {
        document.querySelector('.container').innerHTML =
            '<div class="empty-state page-empty">' +
                '<h1>Товар не знайдено</h1>' +
                '<p>Можливо, його вже немає в продажу.</p>' +
                '<a class="btn-outline" href="index_3.html">Перейти до каталогу</a>' +
            '</div>';
        return;
    }

    addRecent(p.id);
    document.title = p.name.toUpperCase() + ' - SIX SEVEN';

    const catUrl = 'index_3.html?cat=' + p.category;
    document.getElementById('productName').textContent = p.name.toUpperCase();
    document.getElementById('backLink').href = catUrl;
    document.getElementById('breadcrumbs').innerHTML =
        '<a href="index.html">Головна</a> / <a href="index_3.html">Каталог</a> / ' +
        '<a href="' + catUrl + '">' + CATEGORIES[p.category] + '</a> / <span>' + escapeHtml(p.name) + '</span>';

    const images = p.gallery;
    let current = 0;
    const mainImage = document.getElementById('mainImage');
    const thumbs = document.getElementById('thumbs');

    let thumbsHtml = '';
    for (let i = 0; i < images.length && i < 3; i++) {
        thumbsHtml += '<img src="' + images[i] + '" alt="' + p.name + ', вид ' + (i + 1) + '" data-index="' + i + '">';
    }
    thumbs.innerHTML = thumbsHtml;

    function showImage(index) {
        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;
        current = index;
        mainImage.src = images[current];
        mainImage.alt = p.name;
        thumbs.querySelectorAll('img').forEach(function (t) {
            t.classList.toggle('active', Number(t.dataset.index) === current);
        });
    }

    thumbs.addEventListener('click', function (e) {
        if (e.target.dataset.index) showImage(Number(e.target.dataset.index));
    });
    document.getElementById('prevImg').addEventListener('click', function () { showImage(current - 1); });
    document.getElementById('nextImg').addEventListener('click', function () { showImage(current + 1); });
    showImage(0);

    if (images.length === 1) {
        document.getElementById('prevImg').hidden = true;
        document.getElementById('nextImg').hidden = true;
    }

    document.getElementById('productPrice').textContent = 'Ціна: ' + formatPrice(p.price);

    function renderRatingLine() {
        const count = getReviews(p.id).length;
        const avg = averageRating(p.id);
        let text = 'Відгуки: поки немає';
        if (count > 0 && avg > 0) {
            text = 'Відгуки: ' + starsText(avg) + ' (' + count + ')';
        } else if (count > 0) {
            text = 'Відгуки: (' + count + ')';
        }
        document.getElementById('ratingStars').textContent = text;
    }
    renderRatingLine();

    let descHtml = '<h3>Опис:</h3><p>Колір: ' + p.color + '</p>';
    for (const key in p.details) {
        descHtml += '<p>' + key + ': ' + p.details[key] + '</p>';
    }
    document.getElementById('description').innerHTML = descHtml;

    const modelInfo = document.getElementById('modelInfo');
    if (p.model) {
        modelInfo.textContent = p.model;
    } else if (p.sizes === SIZES_ONE) {
        modelInfo.textContent = 'Універсальний розмір';
    } else {
        modelInfo.textContent = 'Модель має розмір S/36, її зріст 170 см';
    }

    const favBtn = document.getElementById('favToggle');
    function renderFav() {
        if (isFavorite(p.id)) {
            favBtn.textContent = '♥ В обраному';
            favBtn.classList.add('active');
        } else {
            favBtn.textContent = '♡ Додати в обране';
            favBtn.classList.remove('active');
        }
    }
    favBtn.addEventListener('click', function () {
        const added = toggleFavorite(p.id);
        renderFav();
        if (added) {
            showToast('Додано в обране', 'Переглянути →', 'favorites.html');
        } else {
            showToast('Прибрано з обраного');
        }
    });
    renderFav();

    let selectedSize = null;
    if (p.sizes.length === 1) selectedSize = p.sizes[0];
    const sizeGrid = document.getElementById('sizeGrid');
    const sizeHint = document.getElementById('sizeHint');
    const sold = p.soldOut || [];

    let sizesHtml = '';
    for (let i = 0; i < p.sizes.length; i++) {
        const s = p.sizes[i];
        if (sold.includes(s)) {
            sizesHtml += '<button type="button" class="size-btn sold-out" data-size="' + s + '" disabled title="Немає в наявності">' + s + '</button>';
        } else if (s === selectedSize) {
            sizesHtml += '<button type="button" class="size-btn selected" data-size="' + s + '">' + s + '</button>';
        } else {
            sizesHtml += '<button type="button" class="size-btn" data-size="' + s + '">' + s + '</button>';
        }
    }
    sizeGrid.innerHTML = sizesHtml;
    if (p.sizes === SIZES_ONE) sizeGrid.classList.add('one-size');

    sizeGrid.addEventListener('click', function (e) {
        const btn = e.target.closest('.size-btn');
        if (!btn || btn.disabled) return;
        selectedSize = btn.dataset.size;
        sizeGrid.querySelectorAll('.size-btn').forEach(function (b) {
            b.classList.toggle('selected', b === btn);
        });
        sizeHint.classList.remove('error');
        sizeHint.innerHTML = 'Обрано розмір <b>' + selectedSize + '</b>' +
            (chartTypeFor(p) ? ' · <button type="button" class="link-btn" data-open-advisor>Підібрати розмір</button>' : '');
    });

    if (!chartTypeFor(p)) {
        sizeHint.textContent = 'Універсальний розмір';
        document.getElementById('sizeChartBtn').hidden = true;
    }

    function requireSize() {
        if (selectedSize) return true;
        sizeHint.classList.add('error');
        sizeHint.innerHTML = 'Будь ласка, оберіть розмір ☝ · <button type="button" class="link-btn" data-open-advisor>Підібрати розмір</button>';
        sizeGrid.classList.remove('shake');
        setTimeout(function () { sizeGrid.classList.add('shake'); }, 10);
        sizeGrid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return false;
    }

    document.getElementById('addToCart').addEventListener('click', function () {
        if (!requireSize()) return;
        addToCart(p.id, selectedSize);
        showToast('«' + p.name + '», розмір ' + selectedSize + ' — у кошику', 'Перейти до кошика →', 'cart.html');
    });

    document.getElementById('buyOneClick').addEventListener('click', function (e) {
        e.preventDefault();
        if (!requireSize()) return;
        addToCart(p.id, selectedSize);
        window.location.href = 'form.html';
    });

    function rangeText(r) {
        return r[0] + '–' + r[1] + ' см';
    }

    function chartTableHtml(type) {
        const chart = SIZE_CHARTS[type];
        let html = '<table class="size-table"><thead><tr>';
        for (let i = 0; i < chart.columns.length; i++) {
            html += '<th>' + chart.columns[i] + '</th>';
        }
        html += '</tr></thead><tbody>';
        for (let i = 0; i < chart.rows.length; i++) {
            const r = chart.rows[i];
            if (type === 'shoes') {
                html += '<tr><td>' + r.size + '</td><td>' + r.foot + ' см</td></tr>';
            } else if (type === 'jeans') {
                html += '<tr><td>' + r.size + '</td><td>' + rangeText(r.waist) + '</td><td>' + rangeText(r.hips) + '</td><td>' + r.intl + '</td></tr>';
            } else {
                html += '<tr><td>' + r.size + '</td><td>' + rangeText(r.waist) + '</td><td>' + rangeText(r.hips) + '</td><td>' + rangeText(r.chest) + '</td></tr>';
            }
        }
        return html + '</tbody></table>';
    }

    function recommendSize(type, m) {
        const rows = SIZE_CHARTS[type].rows;
        if (type === 'shoes') {
            for (let i = 0; i < rows.length; i++) {
                if (rows[i].foot >= m.foot - 0.2) return rows[i].size;
            }
            return null;
        }
        let keys = ['waist', 'hips'];
        if (type === 'clothes') keys = ['waist', 'hips', 'chest'];
        let best = 0;
        for (let k = 0; k < keys.length; k++) {
            const key = keys[k];
            if (!m[key]) continue;
            let found = -1;
            for (let i = 0; i < rows.length; i++) {
                if (m[key] <= rows[i][key][1]) {
                    found = i;
                    break;
                }
            }
            if (found === -1) return null;
            if (found > best) best = found;
        }
        return rows[best].size;
    }

    function openSizeChart(startWithAdvisor) {
        const type = chartTypeFor(p);
        if (!type) return;
        const fields = type === 'shoes'
            ? '<label>Довжина стопи, см<input type="number" name="foot" step="0.1" min="20" max="30" required></label>'
            : '<label>Обхват талії, см<input type="number" name="waist" min="50" max="130" required></label>' +
              '<label>Обхват стегон, см<input type="number" name="hips" min="70" max="150" required></label>' +
              (type === 'clothes' ? '<label>Обхват грудей, см<input type="number" name="chest" min="70" max="140"></label>' : '') +
              '<label>Зріст, см<input type="number" name="height" min="140" max="210"></label>';

        const modal = openModal(
            '<h3 class="modal-title">Розмірна сітка — ' + SIZE_CHARTS[type].title + '</h3>' +
            chartTableHtml(type) +
            '<p class="modal-sub">Як зняти мірки: талія — найвужче місце, стегна — найширше місце по сідницях' +
            (type === 'shoes' ? ', стопа — від п’яти до найдовшого пальця' : '') + '.</p>' +
            '<form class="advisor" id="advisorForm">' +
                '<h4>Підбір розміру</h4>' +
                '<div class="advisor-fields">' + fields + '</div>' +
                '<button type="submit" class="btn-cart">Підібрати</button>' +
                '<p class="advisor-result" id="advisorResult" aria-live="polite"></p>' +
            '</form>',
            'modal-wide'
        );

        const advisorForm = modal.querySelector('#advisorForm');
        const result = modal.querySelector('#advisorResult');
        if (startWithAdvisor) advisorForm.querySelector('input').focus();

        advisorForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const data = {};
            advisorForm.querySelectorAll('input').forEach(function (input) {
                data[input.name] = Number(input.value);
            });
            const size = recommendSize(type, data);
            if (!size) {
                result.innerHTML = 'На жаль, у сітці немає підходящого розміру. Напишіть нам — допоможемо підібрати модель!';
                return;
            }
            let text = 'Рекомендуємо розмір <b>' + size + '</b>.';
            if (type === 'jeans' && data.height >= 178) {
                text += ' Ваш зріст вище середнього — зверніть увагу на довжину штанин.';
            }
            if (type === 'jeans' && data.height && data.height <= 160) {
                text += ' При вашому зрості джинси можуть бути задовгі — їх легко підшити.';
            }
            if (sold.includes(size)) {
                result.innerHTML = text + ' На жаль, зараз його немає в наявності.';
                return;
            }
            result.innerHTML = text + ' <button type="button" class="link-btn" id="chooseRecommended">Обрати ' + size + '</button>';
            result.querySelector('#chooseRecommended').addEventListener('click', function () {
                closeModal();
                sizeGrid.querySelector('[data-size="' + size + '"]').click();
            });
        });
    }

    document.getElementById('sizeChartBtn').addEventListener('click', function () { openSizeChart(false); });
    document.addEventListener('click', function (e) {
        if (e.target.hasAttribute('data-open-advisor')) openSizeChart(true);
    });

    const reviewCards = document.getElementById('reviewCards');

    function renderReviews() {
        const reviews = getReviews(p.id);
        const rated = ratedReviews(p.id);
        const votes = getVotes();

        const counts = [0, 0, 0, 0, 0, 0];
        for (let i = 0; i < rated.length; i++) {
            counts[rated[i].rating]++;
        }
        let breakdown = '';
        for (let star = 5; star >= 1; star--) {
            let percent = 0;
            if (rated.length > 0) percent = Math.round(counts[star] / rated.length * 100);
            breakdown += '<div class="rate-row">' +
                '<span>' + '★'.repeat(star) + '</span>' +
                '<div class="progress-bar"><div class="progress-fill" style="width: ' + percent + '%;"></div></div>' +
            '</div>';
        }
        document.getElementById('ratingBreakdown').innerHTML = breakdown;

        if (rated.length > 0) {
            document.getElementById('reviewsAverage').textContent = 'Середня оцінка: ' + averageRating(p.id).toFixed(1) + ' з 5';
        } else {
            document.getElementById('reviewsAverage').textContent = 'Оцінок поки немає';
        }

        if (reviews.length === 0) {
            reviewCards.innerHTML = '<p class="no-reviews">Коментарів поки немає — напишіть перший!</p>';
        } else {
            let html = '';
            for (let i = 0; i < reviews.length; i++) {
                const r = reviews[i];
                let likes = r.likes || 0;
                let dislikes = r.dislikes || 0;
                let likeClass = 'action-like';
                let dislikeClass = 'action-dislike';
                if (votes[r.id] === 'like') {
                    likes++;
                    likeClass += ' voted';
                }
                if (votes[r.id] === 'dislike') {
                    dislikes++;
                    dislikeClass += ' voted';
                }
                html += '<div class="review-card">' +
                    '<div class="review-header">' +
                        '<span class="review-author">' + escapeHtml(r.author) + '</span>' +
                        '<div class="review-actions">' +
                            '<button type="button" class="' + likeClass + '" data-vote="like" data-review="' + r.id + '">👍 ' + likes + '</button>' +
                            '<button type="button" class="' + dislikeClass + '" data-vote="dislike" data-review="' + r.id + '">👎 ' + dislikes + '</button>' +
                        '</div>' +
                    '</div>' +
                    '<div class="review-rating">' + starsText(r.rating) + '<span class="review-date">' + new Date(r.date).toLocaleDateString('uk-UA') + '</span></div>' +
                    '<p class="review-text">' + escapeHtml(r.text) + '</p>' +
                '</div>';
            }
            reviewCards.innerHTML = html;
        }

        renderRatingLine();
    }

    reviewCards.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-vote]');
        if (!btn) return;
        voteReview(btn.dataset.review, btn.dataset.vote);
        renderReviews();
    });

    const reviewForm = document.getElementById('reviewForm');
    const reviewError = document.getElementById('reviewError');
    const nameInput = document.getElementById('reviewName');
    const textInput = document.getElementById('reviewText');
    let stars = 0;
    const starButtons = document.querySelectorAll('#starInput button');

    const user = getCurrentUser();
    if (user) nameInput.value = user.name;

    function paintStars(n) {
        starButtons.forEach(function (b) { b.classList.toggle('on', Number(b.dataset.star) <= n); });
    }
    starButtons.forEach(function (b) {
        b.addEventListener('click', function () {
            if (stars === Number(b.dataset.star)) {
                stars = 0;
            } else {
                stars = Number(b.dataset.star);
            }
            paintStars(stars);
        });
        b.addEventListener('mouseenter', function () { paintStars(Number(b.dataset.star)); });
        b.addEventListener('mouseleave', function () { paintStars(stars); });
    });

    reviewForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = nameInput.value.trim();
        const text = textInput.value.trim();
        if (name.length < 2) {
            reviewError.textContent = 'Вкажіть ваше ім’я';
            reviewError.hidden = false;
            return;
        }
        if (text.length < 3) {
            reviewError.textContent = 'Напишіть коментар';
            reviewError.hidden = false;
            return;
        }
        reviewError.hidden = true;

        addReview(p.id, {
            id: 'u' + Date.now(),
            author: name,
            rating: stars,
            text: text,
            date: new Date().toISOString().slice(0, 10),
            likes: 0,
            dislikes: 0
        });
        textInput.value = '';
        stars = 0;
        paintStars(0);
        renderReviews();
        showToast('Дякуємо! Коментар опубліковано');
    });

    renderReviews();

    const similarGrid = document.getElementById('similarGrid');
    const sameCategory = PRODUCTS.filter(function (x) { return x.category === p.category && x.id !== p.id; });
    const otherCategory = PRODUCTS.filter(function (x) { return x.category !== p.category; });
    otherCategory.sort(function (a, b) { return b.popularity - a.popularity; });
    const similar = sameCategory.concat(otherCategory).slice(0, 4);
    similarGrid.innerHTML = similar.map(renderProductCard).join('');
    bindCardActions(similarGrid);
});
