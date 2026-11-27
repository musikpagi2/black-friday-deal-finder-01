// Deal Scout — rendering, search, filters and sorting.
// All state lives in the URL query string (?q=, ?cat=, ?store=, ?min=, ?sort=)
// so any filtered view can be linked to, and the page works from static files.

(function () {
  "use strict";

  var VERDICTS = {
    real: { label: "Real deal", cls: "v-real", title: "A genuine low or exceptional cut" },
    strong: { label: "Strong price", cls: "v-strong", title: "A solid discount on a current product" },
    routine: { label: "Routine sale", cls: "v-routine", title: "A small or common cut — fine, not special" },
    check: { label: "Check first", cls: "v-check", title: "The tag looks inflated — compare before you buy" },
  };
  var VERDICT_ORDER = { real: 0, strong: 1, routine: 2, check: 3 };

  var params = new URLSearchParams(window.location.search);
  var state = {
    q: params.get("q") || "",
    cat: params.get("cat") || "All",
    store: params.get("store") || "All",
    min: parseInt(params.get("min") || "0", 10) || 0,
    sort: params.get("sort") || "best",
  };

  function money(n) {
    return "$" + (Number.isInteger(n) ? n.toLocaleString("en-US") : n.toFixed(2));
  }
  function pct(d) {
    return Math.round((1 - d.sale / d.usual) * 100);
  }
  function saved(d) {
    return d.usual - d.sale;
  }
  function el(id) { return document.getElementById(id); }

  function unique(values) {
    return values.filter(function (v, i, a) { return a.indexOf(v) === i; });
  }

  function filteredDeals() {
    var q = state.q.trim().toLowerCase();
    var list = DEALS.filter(function (d) {
      if (state.cat !== "All" && d.category !== state.cat) return false;
      if (state.store !== "All" && d.store !== state.store) return false;
      if (pct(d) < state.min) return false;
      if (q) {
        var hay = (d.name + " " + d.store + " " + d.category).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    var sorts = {
      best: function (a, b) { return VERDICT_ORDER[a.verdict] - VERDICT_ORDER[b.verdict] || pct(b) - pct(a); },
      discount: function (a, b) { return pct(b) - pct(a); },
      saving: function (a, b) { return saved(b) - saved(a); },
      low: function (a, b) { return a.sale - b.sale; },
      high: function (a, b) { return b.sale - a.sale; },
    };
    list.sort(sorts[state.sort] || sorts.best);
    return list;
  }

  function cardHTML(d) {
    var v = VERDICTS[d.verdict];
    return '<article class="card">' +
      '<div class="card-top"><span class="cat">' + d.category + '</span>' +
      '<span class="store">' + d.store + '</span></div>' +
      '<h3 class="name">' + d.name + '</h3>' +
      '<div class="prices"><span class="sale">' + money(d.sale) + '</span>' +
      '<span class="usual">' + money(d.usual) + '</span>' +
      '<span class="off">-' + pct(d) + '%</span></div>' +
      '<p class="save">You save ' + money(saved(d)) + '</p>' +
      '<p class="verdict ' + v.cls + '" title="' + v.title + '">' + v.label + ' — ' + d.note + '</p>' +
      '<p class="meta">Checked ' + CHECKED + ' · Source: ' + d.source + '</p>' +
      '<a class="cta" href="' + d.url + '" target="_blank" rel="noopener">View deal at ' + d.store + ' &nearr;</a>' +
      '</article>';
  }

  function renderStats() {
    var totalSaved = DEALS.reduce(function (s, d) { return s + saved(d); }, 0);
    var avgPct = Math.round(DEALS.reduce(function (s, d) { return s + pct(d); }, 0) / DEALS.length);
    var realCount = DEALS.filter(function (d) { return d.verdict === "real"; }).length;
    el("stat-deals").textContent = DEALS.length;
    el("stat-stores").textContent = unique(DEALS.map(function (d) { return d.store; })).length;
    el("stat-saved").textContent = money(Math.round(totalSaved));
    el("stat-avg").textContent = avgPct + "%";
    el("stat-real").textContent = realCount;
  }

  function renderControls() {
    var cats = unique(DEALS.map(function (d) { return d.category; })).sort();
    var stores = unique(DEALS.map(function (d) { return d.store; })).sort();
    var catSel = el("filter-category");
    var storeSel = el("filter-store");
    cats.forEach(function (c) {
      var o = document.createElement("option");
      o.value = c; o.textContent = c; catSel.appendChild(o);
    });
    stores.forEach(function (s) {
      var o = document.createElement("option");
      o.value = s; o.textContent = s; storeSel.appendChild(o);
    });
    el("search").value = state.q;
    catSel.value = state.cat;
    storeSel.value = state.store;
    el("filter-discount").value = String(state.min);
    el("sort").value = state.sort;
  }

  function render() {
    var list = filteredDeals();
    var grid = el("grid");
    grid.innerHTML = list.length
      ? list.map(cardHTML).join("")
      : '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
    el("count").textContent = list.length + (list.length === 1 ? " deal" : " deals") +
      " · sorted by " + el("sort").selectedOptions[0].textContent.toLowerCase();
  }

  function syncUrl() {
    var p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.cat !== "All") p.set("cat", state.cat);
    if (state.store !== "All") p.set("store", state.store);
    if (state.min) p.set("min", String(state.min));
    if (state.sort !== "best") p.set("sort", state.sort);
    var qs = p.toString();
    history.replaceState(null, "", qs ? "?" + qs : window.location.pathname);
  }

  function bind() {
    var timer = null;
    el("search").addEventListener("input", function (e) {
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = e.target.value; syncUrl(); render(); }, 150);
    });
    el("filter-category").addEventListener("change", function (e) { state.cat = e.target.value; syncUrl(); render(); });
    el("filter-store").addEventListener("change", function (e) { state.store = e.target.value; syncUrl(); render(); });
    el("filter-discount").addEventListener("change", function (e) { state.min = parseInt(e.target.value, 10) || 0; syncUrl(); render(); });
    el("sort").addEventListener("change", function (e) { state.sort = e.target.value; syncUrl(); render(); });
    el("reset").addEventListener("click", function () {
      state = { q: "", cat: "All", store: "All", min: 0, sort: "best" };
      el("search").value = "";
      el("filter-category").value = "All";
      el("filter-store").value = "All";
      el("filter-discount").value = "0";
      el("sort").value = "best";
      syncUrl(); render();
    });
  }

  renderStats();
  renderControls();
  render();
  bind();
})();
