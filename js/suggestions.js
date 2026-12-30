(function () {
  var statusClass = {
    'New': 'status-new',
    'Planned': 'status-planned',
    'Done': 'status-done',
    'Not planned': 'status-not-planned'
  };

  function esc(str) {
    var d = document.createElement('div');
    d.textContent = String(str);
    return d.innerHTML;
  }

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  fetch('data/suggestions.json')
    .then(function (r) { return r.json(); })
    .then(function (items) {
      var el = document.getElementById('suggestions-list');
      if (!el) return;
      if (!Array.isArray(items) || items.length === 0) {
        el.innerHTML = '<p class="suggestions-empty">No suggestions yet &mdash; be the first!</p>';
        return;
      }
      var html = '';
      for (var i = 0; i < items.length; i++) {
        var s = items[i];
        var sc = statusClass[s.status] || 'status-new';
        html += '<div class="suggestion-card">';
        html += '<div class="suggestion-meta">';
        if (s.area) html += '<span class="suggestion-area">' + esc(s.area) + '</span>';
        html += '<span class="suggestion-status ' + sc + '">' + esc(s.status || 'New') + '</span>';
        if (s.date) html += '<span class="suggestion-date">' + esc(formatDate(s.date)) + '</span>';
        html += '</div>';
        html += '<p class="suggestion-title">' + esc(s.title) + '</p>';
        html += '</div>';
      }
      el.innerHTML = html;
    })
    .catch(function () {
      var el = document.getElementById('suggestions-list');
      if (el) el.innerHTML = '<p class="suggestions-empty">No suggestions yet &mdash; be the first!</p>';
    });
})();
