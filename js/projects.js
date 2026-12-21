const projectIdeas = [
  {
    title: "Faqe për një ide lokale",
    category: "web",
    categoryLabel: "Web",
    description:
      "Krijo një faqe të vogël që prezanton një klub, aktivitet ose ide komunitare.",
    skills: ["HTML", "CSS", "Strukturim"],
  },
  {
    title: "Mini udhëzues vizual",
    category: "design",
    categoryLabel: "Dizajn",
    description:
      "Organizo këshilla dhe ilustrime në një udhëzues të qartë për fillestarë.",
    skills: ["Tipografi", "Ngjyra", "Layout"],
  },
  {
    title: "Kuiz me pikë",
    category: "logic",
    categoryLabel: "Logjikë",
    description:
      "Përpuno përgjigjet, llogarit pikët dhe shfaq rezultatin e kuizit.",
    skills: ["Arrays", "Funksione", "Logjikë"],
  },
  {
    title: "Katalog i ideve",
    category: "web",
    categoryLabel: "Web",
    description:
      "Paraqit dhe filtro ide sipas temës duke përdorur të dhëna të strukturuara.",
    skills: ["Objekte", "Filter", "DOM"],
  },
  {
    title: "Planifikues ditor",
    category: "logic",
    categoryLabel: "Logjikë",
    description:
      "Rendit detyra të vogla dhe paraqit datën në format të lexueshëm.",
    skills: ["Data", "Stringje", "Evente"],
  },
  {
    title: "Poster për workshop-in",
    category: "design",
    categoryLabel: "Dizajn",
    description:
      "Përmblidh informacionin kryesor të një aktiviteti në një poster digjital.",
    skills: ["Hierarki", "Kontrast", "CSS"],
  },
];
// Shfaq projektet e filtruara dhe perditeson numrin e projekteve dhe te aftesive.
function renderProjectIdeas() {
  const projectList = document.querySelector("#project-list");
  if (!projectList) return;

  const searchInput = document.querySelector("#project-search");
  const categorySelect = document.querySelector("#project-category");
  const query = searchInput.value.trim().toLocaleLowerCase("sq-AL");
  const category = categorySelect.value;
  // Kerkon tekstin ne titull, pershkrim, kategori dhe aftesi.
  const visibleProjects = projectIdeas.filter((project) => {
    const searchableText = [
      project.title,
      project.description,
      project.categoryLabel,
      ...project.skills,
    ]
      .join(" ")
      .toLocaleLowerCase("sq-AL");
    return (
      (category === "all" || project.category === category) &&
      searchableText.includes(query)
    );
  });
    projectList.innerHTML = visibleProjects
    .map(
      (project) => `
    <article class="project-card">
      <p class="project-category">${project.categoryLabel}</p>
      <h2>${project.title}</h2>
      <p>${project.description}</p>
      <ul class="skill-list">${project.skills.map((skill) => `<li>${skill}</li>`).join("")}</ul>
    </article>
  `,
    )
    .join("");
      const visibleSkillCount = visibleProjects.reduce(
    (total, project) => total + project.skills.length,
    0,
  );
  const projectCount = visibleProjects.length;
  const totalIdeas = projectIdeas.length;
  document.querySelector("#project-count").textContent =
    `${projectCount} nga ${totalIdeas} ide projektesh`;
  document.querySelector("#project-skills").textContent =
    `${visibleSkillCount} aftësi të përfaqësuara`;
  document.querySelector("#project-empty").hidden = projectCount !== 0;
}
// Lidh filtrat me listen e projekteve duke perdorur jQuery kur eshte ne dispozicion.
function initProjectFilters() {
  const searchInput = document.querySelector("#project-search");
  const categorySelect = document.querySelector("#project-category");
  if (!searchInput || !categorySelect) return;

  if (window.jQuery) {
    window.jQuery(searchInput).on("input", renderProjectIdeas);
    window.jQuery(categorySelect).on("change", renderProjectIdeas);
    return;
  }

  searchInput.addEventListener("input", renderProjectIdeas);
  categorySelect.addEventListener("change", renderProjectIdeas);
}
document.addEventListener("DOMContentLoaded", () => {
  renderProjectIdeas();
  initProjectFilters();
});
