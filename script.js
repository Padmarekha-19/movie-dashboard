const API_KEY = "676827ef"; // get one from http://www.omdbapi.com/apikey.aspx
const movieGrid = document.getElementById("movieGrid");
const modal = document.getElementById("movieModal");
const modalTitle = document.getElementById("modalTitle");
const modalYear = document.getElementById("modalYear");
const modalPlot = document.getElementById("modalPlot");
let currentMovieId = null;

async function searchMovies() {
  const query = document.getElementById("searchInput").value;
  const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
  const data = await res.json();
  
  movieGrid.innerHTML = "";
  if (data.Search) {
    data.Search.forEach(movie => {
      const card = document.createElement("div");
      card.className = "movie-card";
      card.innerHTML = `
        <img src="${movie.Poster}" alt="${movie.Title}">
        <h3>${movie.Title}</h3>
        <p>${movie.Year}</p>
      `;
      card.onclick = () => openModal(movie.imdbID);
      movieGrid.appendChild(card);
    });
  } else {
    movieGrid.innerHTML = "<p>No results found</p>";
  }
}

async function openModal(id) {
  const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
  const movie = await res.json();
  currentMovieId = id;

  modalTitle.textContent = movie.Title;
  modalYear.textContent = `Year: ${movie.Year}`;
  modalPlot.textContent = movie.Plot;

  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

function addToWatchlist() {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  if (!watchlist.includes(currentMovieId)) {
    watchlist.push(currentMovieId);
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
    alert("Added to Watchlist!");
  } else {
    alert("Already in Watchlist!");
  }
}

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});