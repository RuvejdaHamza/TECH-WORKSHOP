// Shfaq vitin aktual dhe daten e sotme me emrin e muajit ne shqip.
function updateDateLabels() {
  const today = new Date();
  const isoDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const albanianMonths = [
    "janar",
    "shkurt",
    "mars",
    "prill",
    "maj",
    "qershor",
    "korrik",
    "gusht",
    "shtator",
    "tetor",
    "nëntor",
    "dhjetor",
  ];
  const formattedDate = `${today.getDate()} ${albanianMonths[today.getMonth()]} ${today.getFullYear()}`;

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(today.getFullYear());
  });

  document.querySelectorAll("[data-current-date]").forEach((element) => {
    element.dateTime = isoDate;
    element.textContent = formattedDate;
  });
}

document.addEventListener("DOMContentLoaded", updateDateLabels);
