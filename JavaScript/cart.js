document.addEventListener('DOMContentLoaded', function () {
    const itemsBox = document.getElementById('cartItems');
    const layout = document.getElementById('cartLayout');
    const empty = document.getElementById('cartEmpty');

    function render() {
        const cart = getCart();
        layout.hidden = cart.length === 0;
        empty.hidden = cart.length > 0;

        let html = '';
        for (let i = 0; i < cart.length; i++) {
            const item = cart[i];
            const p = getProduct(item.id);
            if (!p) continue;
            let minusDisabled = '';
            let plusDisabled = '';
            if (item.qty <= 1) minusDisabled = ' disabled';
            if (item.qty >= 10) plusDisabled = ' disabled';
            html +=
                '<div class="cart-item">' +
                    '<a href="' + productUrl(p) + '" class="cart-img"><img src="' + p.image + '" alt="' + p.name + '"></a>' +
                    '<div class="cart-info">' +
                        '<a href="' + productUrl(p) + '" class="cart-name">' + p.name + '</a>' +
                        '<p class="muted">Розмір: ' + item.size + '</p>' +
                    '</div>' +
                    '<div class="qty">' +
                        '<button type="button" data-minus="' + i + '" aria-label="Менше"' + minusDisabled + '>−</button>' +
                        '<span>' + item.qty + '</span>' +
                        '<button type="button" data-plus="' + i + '" aria-label="Більше"' + plusDisabled + '>+</button>' +
                    '</div>' +
                    '<p class="cart-line-total">' + formatPrice(p.price * item.qty) + '</p>' +
                    '<button type="button" class="cart-remove" data-remove="' + i + '" aria-label="Видалити">' +
                        '<img src="img/dashicons_no.png" alt="">' +
                    '</button>' +
                '</div>';
        }
        itemsBox.innerHTML = html;

        const totals = calcTotals('branch');
        document.getElementById('sumCount').textContent = cartCount();
        document.getElementById('sumSubtotal').textContent = formatPrice(totals.subtotal);
        if (totals.delivery === 0) {
            document.getElementById('sumDelivery').textContent = 'безкоштовно';
        } else {
            document.getElementById('sumDelivery').textContent = formatPrice(totals.delivery);
        }
        document.getElementById('sumTotal').textContent = formatPrice(totals.total);
    }

    itemsBox.addEventListener('click', function (e) {
        const button = e.target.closest('button');
        if (!button) return;
        const cart = getCart();
        if (button.dataset.minus) {
            const i = Number(button.dataset.minus);
            changeCartQty(i, cart[i].qty - 1);
        }
        if (button.dataset.plus) {
            const i = Number(button.dataset.plus);
            changeCartQty(i, cart[i].qty + 1);
        }
        if (button.dataset.remove) {
            removeFromCart(Number(button.dataset.remove));
        }
        render();
    });

    render();
});
