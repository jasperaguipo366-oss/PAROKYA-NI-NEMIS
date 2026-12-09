 const movies = [
 {
        title: "Interstellar",
        genre: "Sci-Fi",
        rating: "Rating: 8.7",
        description: "Astronauts travel through a wormhole to find a new home for humanity. A beautiful story about love, time, and space.",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    ];
    let selectedGenre = "All";
let watchlist = [];

// Create an external website link
function createLink(text, url, className) {
    const link = document.createElement("a");

    link.textContent = text;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = className;

    return link;
}

// Create a movie card
function createMovieCard(movie, isWatchlist = false) {
    const card = document.createElement("div");
    card.className = "movie-card";

    // Movie poster
    const posterLink = createLink(
        "",
        "https://www.imdb.com/find/?q=" +
        encodeURIComponent(movie.title),
        "poster-link"
    );

    const img = document.createElement("img");
    img.src = movie.image;
    img.alt = movie.title;
    img.onerror = () => img.style.display = "none";

    posterLink.appendChild(img);

    // Movie information
    const info = document.createElement("div");
    info.className = "movie-info";

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const genre = document.createElement("p");
    genre.className = "genre";
    genre.textContent = movie.genre;

    const rating = document.createElement("p");
    rating.className = "rating";
    rating.textContent = movie.rating;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = movie.description;

    // IMDb link
    const imdbLink = createLink(
    );

    // YouTube trailer link
    const trailerLink = createLink(
        "▶ Watch Trailer",
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(movie.title + " official trailer"),
        "external-link trailer-link"
    );

    info.append(
        title,
        genre,
        rating,
        description,
        imdbLink,
        trailerLink
    );

    if (isWatchlist) {
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove from Watchlist";

        removeButton.onclick = () => {
            watchlist = watchlist.filter(
                m => m.title !== movie.title
            );

            displayWatchlist();
            displayMovies();
        };

        info.appendChild(removeButton);

    } else {
        const addButton = document.createElement("button");

        const added = watchlist.some(
            m => m.title === movie.title
        );

        addButton.textContent = added
            ? "Added to Watchlist ✓"
            : " Add to Watchlist";

        addButton.disabled = added;

        addButton.onclick = () => addToWatchlist(movie);

        info.appendChild(addButton);
    }

    card.append(posterLink, info);

    return card;
}

// Display Movies
function displayMovies() {
    const grid = document.getElementById("movieGrid");
    const search = document
        .getElementById("search")
        .value.toLowerCase();

    grid.innerHTML = "";

    const filtered = movies.filter(movie =>
        (selectedGenre === "All" ||
         movie.genre === selectedGenre) &&
        movie.title.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        grid.textContent = "No movies found.";
        return;
    }

    filtered.forEach(movie => {
        grid.appendChild(createMovieCard(movie));
    });
}

// Filter Movies
function filterMovies(genre, button) {
    selectedGenre = genre;

    document.querySelectorAll(".filters button").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayMovies();
}

// Search Movies
document.getElementById("search")
    .addEventListener("input", displayMovies);

// Add to Watchlist
function addToWatchlist(movie) {
    if (!watchlist.some(m => m.title === movie.title)) {
        watchlist.push(movie);
    }

    displayMovies();
    displayWatchlist();
}

// Display Watchlist
function displayWatchlist() {
    const grid = document.getElementById("watchlistGrid");

    grid.innerHTML = "";

    if (watchlist.length === 0) {
        grid.textContent = "Your watchlist is empty.";
        return;
    }

    watchlist.forEach(movie => {
        grid.appendChild(createMovieCard(movie, true));
    });
}

// Scroll to Movies
function scrollToMovies() {
    document.getElementById("movies").scrollIntoView({
        behavior: "smooth"
    });
}

// Initialize Website
displayMovies();
displayWatchlist();
