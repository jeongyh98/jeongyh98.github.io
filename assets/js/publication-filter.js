// Home page: show only the papers of the selected topic (buttons in _includes/publication_filter.liquid).
// The first button is selected when the page opens.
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
  select(filter.querySelector("button").dataset.topic);
  filter.hidden = false;

  // A link to a paper that is filtered out, in the intro or in the address bar, shows all papers first.
  const reveal = (hash) => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target?.closest("li")?.hidden) select("all");
    return target;
  };
  document.addEventListener("click", (event) => reveal(event.target.closest('a[href^="#"]')?.hash));
  reveal(location.hash)?.scrollIntoView();
});
