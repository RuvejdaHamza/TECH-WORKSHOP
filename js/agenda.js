function initAgendaFilters() {
  const searchInput = document.querySelector("#agenda-search");
  if (!searchInput) return;

  const categorySelect = document.querySelector("#agenda-category");
  const rows = [...document.querySelectorAll("#agenda-rows tr")];
  const emptyState = document.querySelector("#agenda-empty");
  const status = document.querySelector("#agenda-status");
}
