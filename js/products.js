// Filtering and sorting for the Projects grid on the home page.
(function () {
    const form = document.getElementById('product-toolbar');
    const grid = document.getElementById('product-grid');
    if (!form || !grid) return;
    const count = document.getElementById('product-count');
    const empty = document.getElementById('product-empty');
    const newest = Array.from(grid.children); // the page is built newest first
    const byName = [...newest].sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));

    function update() {
        const data = new FormData(form);
        const type = data.get('type');
        const scale = data.get('scale');
        let shown = 0;
        (data.get('sort') === 'name' ? byName : newest).forEach(item => {
            const scales = item.dataset.scales;
            // Items with no scale listed (electronics) work with every scale
            const match = (!type || item.dataset.type === type) &&
                (!scale || !scales || scales.split(',').includes(scale));
            item.hidden = !match;
            if (match) shown++;
            grid.appendChild(item);
        });
        count.textContent = shown + (shown === 1 ? ' item' : ' items');
        empty.hidden = shown > 0;
    }

    form.addEventListener('change', update);
    form.addEventListener('submit', e => e.preventDefault());
    document.getElementById('product-reset').addEventListener('click', () => {
        form.reset();
        update();
        form.querySelector('input').focus();
    });
    form.hidden = false;
    update();
})();
