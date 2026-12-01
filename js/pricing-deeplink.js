// Deep link na záložky ceníku: #pricing-zs | #pricing-ss | #pricing-vs
(function () {
    // Bez Bootstrapu (např. výpadek CDN) skript nic nedělá a nehází chyby
    if (typeof bootstrap === 'undefined') return;

    // ID záložek se berou z DOM, aby seznam nebylo nutné udržovat ručně
    var TAB_IDS = Array.prototype.map.call(
        document.querySelectorAll('#pricingTabs [data-bs-target]'),
        function (btn) { return btn.getAttribute('data-bs-target').slice(1); }
    );

    function buttonFor(id) {
        return document.querySelector('#pricingTabs [data-bs-target="#' + id + '"]');
    }

    function showFromHash(scroll) {
        var id = location.hash.slice(1);
        if (TAB_IDS.indexOf(id) === -1) return;
        var btn = buttonFor(id);
        if (!btn) return;
        bootstrap.Tab.getOrCreateInstance(btn).show();
        if (scroll) document.getElementById('prices').scrollIntoView();
    }

    // Při načtení posouvat jen u návštěvy odkazem; reload a zpětná navigace zůstanou na místě
    window.addEventListener('load', function () {
        var nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
        var fromLink = !nav || nav.type === 'navigate';
        showFromHash(fromLink);
    });
    window.addEventListener('hashchange', function () { showFromHash(true); });

    // Po ručním přepnutí záložky zapsat její ID do hashe (replaceState nespustí hashchange)
    document.querySelectorAll('#pricingTabs [data-bs-target]').forEach(function (btn) {
        btn.addEventListener('shown.bs.tab', function () {
            var id = btn.getAttribute('data-bs-target').slice(1);
            try { history.replaceState(null, '', '#' + id); } catch (e) {}
        });
    });
})();
