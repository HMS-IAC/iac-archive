let searchIndex = [];
let miniSearch;

// MiniSearch applies the same normalization to indexed terms and queries.
function normalizeTerm(term) {
  return term.toLowerCase().normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ø/g, "o")
    .replace(/noerrelykke/g, "norrelykke");
}

const statusText = document.getElementById("searchStatus");
let indexFailed = false;
fetch("search/search_index.json")
  .then(response => {
    if (!response.ok) throw new Error("Search index unavailable");
    return response.json();
  })
  .then(data => {
    searchIndex = data.map((item, index) => ({ ...item, id: index })); // Add unique IDs

    // Initialize MiniSearch with "id" field
    miniSearch = new MiniSearch({
      fields: ["title", "content"], // Searchable fields
      storeFields: ["title", "content", "url"], // Fields to return in results
      idField: "id", // Specify the unique ID field
      processTerm: normalizeTerm,
      searchOptions: {
        combineWith: "AND",
        boost: { title: 3 },
        fuzzy: term => /^\d+$/.test(term) ? false : 0.2, // Keep years exact
        prefix: true, // Enable partial matches
      }
    });

    // Add data to MiniSearch index
    miniSearch.addAll(searchIndex);

    if (document.querySelector(".searchBox").value) performSearch();
  })
  .catch(error => {
    indexFailed = true;
    console.error("Error loading search index:", error);
    performSearch();
  });

function performSearch() {
  let searchBox = document.querySelector(".searchBox");
  let searchModal = document.querySelector(".modal-search");
  let modalResultsList = document.getElementById("modalResults");
  modalResultsList.innerHTML = "";

  let query = searchBox.value.trim();
  if (query.length < 2) return closeModal();
  if (!miniSearch && !indexFailed) return;

  // Use MiniSearch for full-text + typo-tolerant search
  let results = indexFailed ? [] : miniSearch.search(query);
  statusText.textContent = results.length === 1 ? "1 result" : results.length + " results";

  if (results.length === 0) {
    statusText.textContent = indexFailed ? "Search unavailable. Please reload the page." : "No results found";
    const message = document.createElement("li");
    message.textContent = statusText.textContent;
    modalResultsList.appendChild(message);
  } else {
    results.forEach(result => {
      let item = searchIndex.find(d => d.id === result.id); // Find original data

      let snippetIndex = item.content.toLowerCase().indexOf(query.toLowerCase());
      let snippet = snippetIndex !== -1
        ? item.content.substring(Math.max(0, snippetIndex - 50), snippetIndex + 50)
        : item.content.substring(0, 100);

      let li = document.createElement("li");
      // Archive titles already include dates. Keep index text out of HTML.
      const link = document.createElement("a");
      link.href = item.url;
      link.style.fontWeight = "bold";
      link.textContent = item.title;
      const excerpt = document.createElement("span");
      excerpt.textContent = "..." + snippet + "...";
      li.append(link, document.createElement("br"), excerpt,
        document.createElement("br"), document.createElement("br"));
      modalResultsList.appendChild(li);
    });
  }

  positionResults(searchBox, searchModal);
  searchModal.scrollTop = 0;
  searchModal.style.display = "block";
}

function positionResults(searchBox, searchModal) {
  // **Position and Resize the Modal to Match the Search Box**
  let rect = searchBox.getBoundingClientRect();
  searchModal.style.top = `${rect.bottom + window.scrollY + 5}px`; // Position just below
  searchModal.style.left = `${rect.left + window.scrollX}px`;
  searchModal.style.width = `${rect.width}px`; // Match width of searchBox
}

function resizeResults() {
  const panel = document.querySelector(".modal-search");
  if (panel.style.display === "block") {
    positionResults(document.querySelector(".searchBox"), panel);
  }
}
window.addEventListener("resize", resizeResults);
new ResizeObserver(resizeResults).observe(document.querySelector(".searchBox"));

// **Close modal when clicking outside**
document.addEventListener("click", function (event) {
  let searchBox = document.querySelector(".searchBox");
  let searchModal = document.querySelector(".modal-search");

  // If modal is open & click is outside both the search box & modal, close it
  if (searchModal.style.display === "block" &&
      !searchBox.contains(event.target) &&
      !searchModal.contains(event.target)) {
    closeModal();
  }
});

function closeModal() {
  const panel = document.querySelector(".modal-search");
  if (panel.contains(document.activeElement)) document.querySelector(".searchBox").focus();
  panel.style.display = "none";
  statusText.textContent = "";
}
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});
