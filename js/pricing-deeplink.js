// Deep link to pricing tabs: #pricing-zs | #pricing-ss | #pricing-vs
(function () {
    // Without Bootstrap (e.g. CDN outage) the script does nothing and throws no errors
    if (typeof bootstrap === 'undefined') return;

    // Read tab IDs from the DOM so the list does not have to be maintained by hand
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

    // Scroll on load only when arriving via a link; reload and back navigation stay in place
    window.addEventListener('load', function () {
        var nav = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
        var fromLink = !nav || nav.type === 'navigate';
        showFromHash(fromLink);
    });
    window.addEventListener('hashchange', function () { showFromHash(true); });

    // After a manual tab switch, write its ID into the hash (replaceState does not trigger hashchange)
    document.querySelectorAll('#pricingTabs [data-bs-target]').forEach(function (btn) {
        btn.addEventListener('shown.bs.tab', function () {
            var id = btn.getAttribute('data-bs-target').slice(1);
            try { history.replaceState(null, '', '#' + id); } catch (e) {}
        });
    });
})();
