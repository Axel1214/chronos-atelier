// scripts/search.js
const searchInput = document.getElementById("searchInput");

function filterWatches() {
  const query = searchInput.value.toLowerCase();

  const filtered = watches.filter(
    w =>
      w.name.toLowerCase().includes(query) ||
      w.brand.toLowerCase().includes(query)
  );

  renderWatches(filtered);
}

function clearSearch() {
  searchInput.value = "";
  renderWatches(watches);
}


searchInput.addEventListener("input", filterWatches);
