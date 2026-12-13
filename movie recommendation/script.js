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

let ratings = [
     9,
     8,
     7, 
     8, 
     9, 
     9
];

let pictures = [
    "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    "https://image.tmdb.org/t/p/w500/uuitWHpJwxD1wruFl2nZHIb4UGN.jpg",
    "https://i5.walmartimages.com/seo/The-Conjuring-One-Sheet-Wall-Poster-14-725-x-22-375-Framed_ee1c444a-5fd0-4841-8d10-3bde3fccf52e.16c0033608a37c287e6bd6d47eb9e1a1.jpeg",
    "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg"
];

function showMovies() {

    let search = document.getElementById("search").value.toLowerCase();
    let genre = document.getElementById("genre").value;

    let output = "";

    for (let i = 0; i < names.length; i++) {

        if (names[i].toLowerCase().indexOf(search) != -1 &&
        (genre == "All" || genres[i] == genre)) {

            output += '<section class="movie">';

            output += '<img src="' + pictures[i] + '">';

            output += '<h3>' + names[i] + '</h3>';

            output += '<p>Genre: ' + genres[i] + '</p>';

            output += '<p>Rating: ' + ratings[i] + '/10</p>';

            output += '</section>';
        }
    }
    document.getElementById("movieList").innerHTML = output;
}


function addReview() {

    let title = document.getElementById("movieTitle").value;

    let rating = document.getElementById("rating").value;

    let review = document.getElementById("reviewText").value;

    if (title == "" || review == "") {

        alert("Please fill in all fields.");

    } else {

        let output = "";

        output += '<section class="reviewBox">';

        output += '<h3>' + title + '</h3>';

        output += '<p>Rating: ' + rating + '/5</p>';

        output += '<p>' + review + '</p>';

        output += '</section>';

        document.getElementById("reviewList").innerHTML += output;

        document.getElementById("movieTitle").value = "";

        document.getElementById("reviewText").value = "";
    }
}

showMovies();

