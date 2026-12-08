async function fetchData() {
  const response = await fetch("./movies-1.json");
  const data = await response.json();
  return data;
}

const searchBar = document.getElementById("searchBar");
const genreSelect = document.getElementById("genreSelect");
const modal = document.getElementById("modal");
const overlay = document.getElementById("modalOverlay");

function openModal() {
  overlay.style.display = "flex";
  modal.style.display = "block";
}

function closeModal() {
  overlay.style.display = "none";
  modal.style.display = "none";
}

overlay.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  e.stopPropagation();
});

searchBar.addEventListener("input", () => {
  console.log(searchBar.value);
});

function renderMovies(movieArray) {
    let genres = [];

  document.getElementById("movieSection").innerHTML = "";
  movieArray.forEach((movie) => {
    if (!genres.includes(movie.genre)) {
      genres.push(movie.genre);
    }
  });
  
  genres.forEach((genre) => {
    const genreofMovies = movieArray.filter((movie) => movie.genre === genre);

    const genreDiv = document.createElement("div");
    genreDiv.style.fontSize = "20px";
    genreDiv.innerHTML = `<h1>${genre}</h1>`;

    const cardContainer = document.createElement("div");
    cardContainer.style.display = "flex";
    cardContainer.style.gap = "15px";

    genreofMovies.forEach((movie) => {
      const movieCard = document.createElement("div");
      movieCard.innerHTML = `
        <img src="${movie.poster}">
      `;

      movieCard.addEventListener("click", () => {
        modal.innerHTML = `
            <button id="closeBtn">X</button>
            <img src="${movie.poster}">
            <h2>${movie.title} (${movie.year})</h2>
            <p>${movie.genre}</p>
            <p>${movie.description}</p>
        `;
        openModal();
        document
          .getElementById("closeBtn")
          .addEventListener("click", closeModal);
      });
      cardContainer.appendChild(movieCard);
    });
    genreDiv.appendChild(cardContainer);
    document.getElementById("movieSection").appendChild(genreDiv);
  });
}

function filterMovies() {
  const searchText = searchBar.value.toLowerCase();

  const selectedGenre = genreSelect.value;

  const filteredMovies = allMovies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchText);
    const matchesGenre = selectedGenre === "" || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  renderMovies(filteredMovies);
}

searchBar.addEventListener("input", filterMovies);
genreSelect.addEventListener("change", filterMovies);

fetchData().then((data) => {
  allMovies = data.movies;
  renderMovies(allMovies);
});
