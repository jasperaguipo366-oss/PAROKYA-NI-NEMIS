let names = [
    "The Dark Knight",
    "Titanic",
    "Home Alone",
    "The Conjuring",
    "Interstellar",
    "Avengers: Endgame"
];

let genres = [
    "Action",
    "Romance",
    "Comedy",
    "Horror",
    "Sci-Fi",
    "Action"
];

let ratings = [9, 8, 7, 8, 9, 9];

let pictures = [
    "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    "https://image.tmdb.org/t/p/w500/uuitWHpJwxD1wruFl2nZHIb4UGN.jpg",
    "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg"
];

function showMovies() {
    let search = document.getElementById("search").value.toLowerCase();
    let genre = document.getElementById("genre").value;

    let output = "";

    for (let i = 0; i < names.length; i++) {
        if (names[i].toLowerCase().includes(search) &&
        (genre == "All" || genres[i] == genre)) {

            output += `
                <section class="movie">
                    <img src="${pictures[i]}">
                    <h3>${names[i]}</h3>
                    <p>Genre: ${genres[i]}</p>
                    <p>Rating: ${ratings[i]}/10</p>
                </section>
            `;
        }
    }

    if (output == "") {
        output = "<p>No movies found.</p>";
    }

    document.getElementById("movieList").innerHTML = output;
}

function goToHome() {
    document.getElementById("home").scrollIntoView();
}

function goToMovies() {
    document.getElementById("movies").scrollIntoView();
}

function goToReviews() {
    document.getElementById("reviews").scrollIntoView();
}

function addReview() {
    let title = document.getElementById("movieTitle").value;
    let rating = document.getElementById("rating").value;
    let review = document.getElementById("reviewText").value;

    let output = `
        <section class="reviewBox">
            <h3>${title}</h3>
            <p>Rating: ${rating}/5</p>
            <p>${review}</p>
        </section>
    `;

    document.getElementById("reviewList").innerHTML += output;

    document.getElementById("movieTitle").value = "";
    document.getElementById("reviewText").value = "";
}

showMovies();
