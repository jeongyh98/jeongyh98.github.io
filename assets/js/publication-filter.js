// Home page: show only the papers of the selected topic (buttons in _includes/publication_filter.liquid).
document.addEventListener("DOMContentLoaded", () => {
  const filter = document.querySelector(".publication-filter");
  if (!filter) return;

  const papers = [...document.querySelectorAll(".publications ol.bibliography > li")].map((item) => ({
    item,
    topics: item.querySelector("[data-topics]").dataset.topics.split(/[\s,]+/),
  }));

  const select = (selected) => {
    filter.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.topic === selected);
    });
    papers.forEach(({ item, topics }) => {
      item.hidden = selected !== "all" && !topics.includes(selected);
    });
  };

  filter.querySelectorAll("button").forEach((button) => {
    const topic = button.dataset.topic;
    if (topic === "all" || papers.some(({ topics }) => topics.includes(topic))) {
      button.addEventListener("click", () => select(topic));
    } else {
      button.remove();
    }
  });
  filter.hidden = false;

  // Links in the intro point to papers on this page. If the paper is filtered out, show all papers first.
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    const paper = link && document.getElementById(link.hash.slice(1))?.closest("li");
    if (paper?.hidden) select("all");
  });
});
