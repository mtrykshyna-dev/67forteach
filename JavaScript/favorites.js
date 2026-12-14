document.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('favGrid');
    const empty = document.getElementById('favEmpty');
    const info = document.getElementById('favInfo');

    function render() {
        const ids = getFavorites();
        let html = '';
        let count = 0;
        let sum = 0;
        for (let i = 0; i < ids.length; i++) {
            const p = getProduct(ids[i]);
            if (!p) continue;
            html += renderProductCard(p);
            count++;
            sum += p.price;
        }
        grid.innerHTML = html;
        empty.hidden = count > 0;
        info.hidden = count === 0;
        info.textContent = 'Збережено товарів: ' + count + ' на суму ' + formatPrice(sum);
    }

    bindCardActions(grid, render);
    render();
});
