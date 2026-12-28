
const movieForm = document.getElementById("movie-form");
const movieTitle = document.getElementById("movie-title");
const watchDate = document.getElementById("watch-date");
const movieRating = document.getElementById("movie-rating");

const movieList = document.getElementById("movie-list");
const watchedCount = document.getElementById("watched-count");
const percentage = document.getElementById("percentage");
const progressFill = document.getElementById("progress-fill");
const movieTotal = document.getElementById("movie-total");

const STORAGE_KEY = "films-2027";

let movies = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

// Only allow dates in 2027
watchDate.min = "2027-01-01";
watchDate.max = "2027-12-31";

// Set default date
const today = new Date().toISOString().split("T")[0];

watchDate.value =
    today < "2027-01-01" ? "2027-01-01" :
    today > "2027-12-31" ? "2027-12-31" :
    today;

// Save movies
function saveMovies() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

// Update progress
function updateProgress() {
    const total = movies.length;
    const progress = Math.min((total / 365) * 100, 100);

    watchedCount.textContent = total;
    percentage.textContent = progress.toFixed(1) + "%";
    progressFill.style.width = progress + "%";
    movieTotal.textContent = `${total} FILMS`;
}

// Display movies
function displayMovies() {
    movieList.innerHTML = "";

    if (movies.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "empty-message";
        emptyMessage.textContent =
            "No movies yet. Your first film awaits.";

        movieList.appendChild(emptyMessage);
    }

    const sortedMovies = [...movies].sort((a, b) =>
        b.date.localeCompare(a.date)
    );

    sortedMovies.forEach((movie) => {
        const card = document.createElement("div");
        card.className = "movie-card";

        const details = document.createElement("div");
        details.className = "movie-details";

        const title = document.createElement("h3");
        title.textContent = movie.title;

        const info = document.createElement("p");
        info.textContent =
            `${movie.date}  ·  ${movie.rating}/10`;

        details.appendChild(title);
        details.appendChild(info);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "×";
        deleteButton.setAttribute("aria-label", "Delete " + movie.title);

        deleteButton.addEventListener("click", () => {
            movies = movies.filter(item => item.id !== movie.id);
            saveMovies();
            displayMovies();
            updateProgress();
        });

        card.appendChild(details);
        card.appendChild(deleteButton);

        movieList.appendChild(card);
    });

    updateProgress();
}

// Add a movie
movieForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = movieTitle.value.trim();
    const date = watchDate.value;
    const rating = movieRating.value;

    if (!title || !date || !rating) {
        alert("Please fill in all the details.");
        return;
    }

    if (date < "2027-01-01" || date > "2027-12-31") {
        alert("Please choose a date in 2027.");
        return;
    }

    const newMovie = {
        id: crypto.randomUUID(),
        title: title,
        date: date,
        rating: Number(rating)
    };

    movies.push(newMovie);

    saveMovies();
    displayMovies();

    movieForm.reset();
    watchDate.value = date;
});

// Initial display
displayMovies();
