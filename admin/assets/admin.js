(function () {
    'use strict';
    var dataEl = document.getElementById('admin-chart-data');
    if (!dataEl || !window.Chart) return;
    var d;
    try { d = JSON.parse(dataEl.textContent || '{}'); } catch (e) { return; }
    var colors = ['#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#0EA5E9'];
    function mk(id, type, labels, values, opts) {
        var el = document.getElementById(id);
        if (!el) return;
        var dataset = { data: values, backgroundColor: colors, borderColor: colors[0], fill: true, tension: 0.3 };
        if (type === 'line') dataset.borderColor = colors[0]; else dataset.backgroundColor = colors;
        if (type === 'pie') { dataset.borderColor = '#fff'; dataset.borderWidth = 2; }
        new Chart(el.getContext('2d'), {
            type: type,
            data: { labels: labels || [], datasets: [dataset] },
            options: Object.assign({
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: type === 'pie' ? { position: 'bottom', labels: { boxWidth: 12, padding: 14 } } : { display: false } }
            }, opts || {})
        });
    }
    var days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN', 'T2', 'T3', 'T4'];
    var weeks = ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4', 'Tuần 5', 'Tuần 6', 'Tuần 7', 'Tuần 8', 'Tuần 9', 'Tuần 10'];
    mk('chart-users-new', 'line', weeks, d.users);
    mk('chart-links-created', 'bar', weeks, d.links);
    mk('chart-clicks-day', 'line', days, d.clicks);
    mk('chart-revenue-plan', 'pie', (d.revenue || []).map(function (r) { return r.label; }), (d.revenue || []).map(function (r) { return r.value; }));
})();