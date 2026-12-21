// Lidh filtrat e agjendes me tabelen e aktiviteteve.
function initAgendaFilters() {
  const searchInput = document.querySelector("#agenda-search");
  if (!searchInput) return;

  const categorySelect = document.querySelector("#agenda-category");
  const rows = [...document.querySelectorAll("#agenda-rows tr")];
  const emptyState = document.querySelector("#agenda-empty");
  const status = document.querySelector("#agenda-status");
  
  // Shfaq vetem aktivitetet qe perputhen me kerkimin dhe kategorine, pastaj perditeson numrin e tyre.
  function filterRows() {
    const query = searchInput.value.trim().toLocaleLowerCase("sq-AL");
    const category = categorySelect.value;
    const visibleRows = rows.filter((row) => {
      const matchesText = row.textContent
        .toLocaleLowerCase("sq-AL")
        .includes(query);
      const matchesCategory =
        category === "all" || row.dataset.category === category;
      row.hidden = !(matchesText && matchesCategory);
      return matchesText && matchesCategory;
    });
    status.textContent = `${visibleRows.length} ${visibleRows.length === 1 ? "aktivitet" : "aktivitete"}`;
    emptyState.hidden = visibleRows.length !== 0;
  }

  searchInput.addEventListener("input", filterRows);
  categorySelect.addEventListener("change", filterRows);
}

document.addEventListener("DOMContentLoaded", initAgendaFilters);

