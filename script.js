const API_KEY = "bed2e73"; // Replace with your OMDb API key
const BASE_URL = "https://www.omdbapi.com/";

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", () => searchMovies());
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchMovies();
});

async function searchMovies() {
  const query = searchInput.value.trim();
  if (!query) {
    resultsDiv.innerHTML = `<p style="text-align:center; color:#94a3b8;">Please enter a movie title.</p>`;
    return;
  }

  resultsDiv.innerHTML = `<p style="text-align:center; color:#7dd3fc;">Loading results...</p>`;

  try {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
    const data = await res.json();

    if (data.Response === "False") {
      resultsDiv.innerHTML = `<p style="text-align:center; color:#ef4444;">${data.Error}</p>`;
      return;
    }

    displayMovies(data.Search);
  } catch (error) {
    resultsDiv.innerHTML = `<p style="text-align:center; color:#ef4444;">Error: ${error.message}</p>`;
  }
}

function displayMovies(movies) {
  resultsDiv.innerHTML = "";

  movies.forEach((movie) => {
    const poster = movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image";

    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${poster}" alt="${movie.Title}" class="poster" />
      <div class="card-content">
        <h3>${movie.Title}</h3>
        <p>${movie.Year}</p>
        <button onclick="getDetails('${movie.imdbID}')">Details</button>
      </div>
    `;

    resultsDiv.appendChild(card);
  });
}

async function getDetails(imdbID) {
  try {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`);
    const movie = await res.json();

    showModal(movie);
  } catch (error) {
    alert("Failed to load details.");
  }
}

function showModal(movie) {
  const modal = document.createElement("div");
  modal.classList.add("details-modal");

  modal.innerHTML = `
    <div class="details-box">
      <button class="close-btn" onclick="this.parentElement.parentElement.remove()">×</button>
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}" alt="${movie.Title}" />
      <h2>${movie.Title} (${movie.Year})</h2>
      <p><strong>Genre:</strong> ${movie.Genre}</p>
      <p><strong>Director:</strong> ${movie.Director}</p>
      <p><strong>Actors:</strong> ${movie.Actors}</p>
      <p><strong>IMDB Rating:</strong> ⭐ ${movie.imdbRating}</p>
      <p><strong>Plot:</strong> ${movie.Plot}</p>
    </div>
  `;

  document.body.appendChild(modal);
}
