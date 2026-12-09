
const movies = [
    {
        title: "Interstellar",
        genre: "Sci-Fi",
        rating: "Rating: 8.7",
        description: "Astronauts travel through a wormhole to find a new home for humanity. A beautiful story about love, time, and space.",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        title: "The Dark Knight",
        genre: "Action",
        rating: "Rating: 9.0",
        description: "Batman faces his greatest enemy, the Joker, who brings chaos to Gotham City.",
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
        title: "Titanic",
        genre: "Romance",
        rating: "Rating: 7.9",
        description: "A young couple falls in love aboard the famous Titanic ship.",
        image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
    },
    {
        title: "The Conjuring",
        genre: "Horror",
        rating: "Rating: 7.5",
        description: "Paranormal investigators help a family experiencing terrifying supernatural events.",
        image: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg"
    },
    {
        title: "Free Guy",
        genre: "Comedy",
        rating: "Rating: 7.1",
        description: "A video game character discovers his world is a game and decides to become a hero.",
        image: "https://image.tmdb.org/t/p/w500/xmbU4JTUm8rsdtn7Y3Fcm30GpeT.jpg"
    },
    {
        title: "Avengers: Endgame",
        genre: "Action",
        rating: "Rating: 8.4",
        description: "The Avengers reunite for one final mission to save the universe.",
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },
    {
        title: "The Notebook",
        genre: "Romance",
        rating: "Rating: 7.8",
        description: "A touching love story about two people whose relationship faces many challenges.",
        image: "https://image.tmdb.org/t/p/w500/rNzQyW4f8B8cQeg7Dgj3n6eT5k9.jpg"
    },
    {
        title: "Avatar",
        genre: "Sci-Fi",
        rating: "Rating: 7.9",
        description: "A Marine travels to Pandora and becomes involved in a conflict between humans and the Na'vi.",
        image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
    },

    // NEW MOVIES

    {
        title: "Inception",
        genre: "Sci-Fi",
        rating: "Rating: 8.8",
        description: "A skilled thief enters people's dreams to steal secrets and attempt an impossible mission.",
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
    },
    {
        title: "Joker",
        genre: "Drama",
        rating: "Rating: 8.3",
        description: "A troubled comedian struggles with society and slowly transforms into Gotham's infamous villain.",
        image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
    },
    {
        title: "Frozen",
        genre: "Animation",
        rating: "Rating: 7.4",
        description: "A fearless princess searches for her sister, whose magical powers have trapped their kingdom in winter.",
        image: "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg"
    },
    {
        title: "Finding Nemo",
        genre: "Animation",
        rating: "Rating: 8.2",
        description: "A clownfish crosses the ocean to find his missing son in this heartwarming adventure.",
        image: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg"
    },
    {
        title: "Coco",
        genre: "Animation",
        rating: "Rating: 8.4",
        description: "A young boy enters the Land of the Dead to discover his family's history and follow his musical dreams.",
        image: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg"
    },
    {
        title: "Black Panther",
        genre: "Action",
        rating: "Rating: 7.3",
        description: "T'Challa returns to Wakanda to become king and protect his technologically advanced nation.",
        image: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"
    },
    {
        title: "Parasite",
        genre: "Drama",
        rating: "Rating: 8.5",
        description: "A poor family slowly becomes involved in the lives of a wealthy household, leading to unexpected consequences.",
        image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
    },
    {
        title: "Spider-Man: Into the Spider-Verse",
        genre: "Animation",
        rating: "Rating: 8.4",
        description: "Miles Morales discovers his powers and meets Spider-People from different dimensions.",
        image: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg"
    },
    {
        title: "Project Hail Mary",
        genre: "Sci-Fi",
        rating: "Rating: 8.2",
        description: "A science teacher wakes up alone on a spaceship. As his memory returns, he uncovers a mission to stop a mysterious substance killing Earth's sun, and realizes that an unexpected friendship may be the key.",
        image: "https://m.media-amazon.com/images/M/MV5BNTkwNzJiYTctNzI3NC00NjE1LTlhYjktY2Q5MTdmMWFmNzcxXkEyXkFqcGc@._V1_.jpg"
    },
    {
        title: "Obsession",
        genre: "Horror",
        rating: "Rating 7.8",
        description: "After breaking the mysterious One Wish Willow to win his crush's heart, a hopeless romantic finds himself getting exactly what he asked for but soon discovers that some desires come at a dark, sinister price.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZUufDsozUOdordCijRCNmHQSoRpgXPoKPbIU_dFu-vePCTV9gUL1qfkC-E2RtPQ3XOKlG&s=10"
    },
    {
        title: "Spider-Man: Brand New Day",
        genre: "Action",
        rating: "Rating 7.8",
        description: "A forgotten Peter Parker lives alone as a full-time Spider-Man until mounting pressure triggers a dangerous change and a powerful new enemy emerges.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj9sA54ULYdnw8YQRfoGwLKUx1SbUNoqxYq-dpIe-29w&s=10"
    },
    {
        title: "The Dark Knight",
        genre: "Crime",
        rating: "Rating 9.1",
        description: "When a menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman, James Gordon and Harvey Dent must work together to put an end to the madness.",
        image: "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
    },
        // MORE NEW MOVIES

    {
        title: "Doctor Strange",
        genre: "Action",
        rating: "Rating: 7.5",
        description: "A brilliant surgeon discovers the hidden world of magic and alternate dimensions after a devastating accident.",
        image: "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg"
    },
    {
        title: "Guardians of the Galaxy",
        genre: "Sci-Fi",
        rating: "Rating: 8.0",
        description: "A group of unlikely heroes joins forces to protect the galaxy from a powerful threat.",
        image: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg"
    },
    {
        title: "Jurassic World",
        genre: "Action",
        rating: "Rating: 6.9",
        description: "A dinosaur theme park turns into a nightmare when a genetically modified dinosaur escapes.",
        image: "https://image.tmdb.org/t/p/w500/rhr4y79GpxQF9IsfJItRXVaoGs4.jpg"
    },
    {
        title: "The Maze Runner",
        genre: "Sci-Fi",
        rating: "Rating: 6.8",
        description: "A teenager wakes up in a mysterious maze with no memory and must find a way to escape.",
        image: "https://image.tmdb.org/t/p/w500/ode14q7WtDugFDp78fo9lCsmay9.jpg"
    },
    {
        title: "Iron Man",
        genre: "Action",
        rating: "Rating: 7.9",
        description: "A billionaire inventor builds a powerful armored suit and becomes a superhero.",
        image: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg"
    },
    {
        title: "The Hunger Games",
        genre: "Action",
        rating: "Rating: 7.2",
        description: "A young woman volunteers to compete in a dangerous televised survival competition.",
        image: "https://image.tmdb.org/t/p/w500/yXCbOiVDCxO71zI7cuwBRXdftq8.jpg"
    },
    {
        title: "The Shawshank Redemption",
        genre: "Drama",
        rating: "Rating: 9.3",
        description: "Two prisoners form an unforgettable friendship while holding on to hope inside a prison.",
        image: "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg"
    },
    {
        title: "Forrest Gump",
        genre: "Drama",
        rating: "Rating: 8.8",
        description: "A kind-hearted man experiences extraordinary moments throughout American history.",
        image: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg"
    },
    {
        title: "La La Land",
        genre: "Romance",
        rating: "Rating: 8.0",
        description: "A jazz musician and an aspiring actress fall in love while chasing their dreams in Los Angeles.",
        image: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg"
    },
    {
        title: "Me Before You",
        genre: "Romance",
        rating: "Rating: 7.4",
        description: "A young woman develops a special connection with a wealthy man who has become paralyzed.",
        image: "https://image.tmdb.org/t/p/w500/Ia3dzj5LnCj1ZBdlVeJrbKJQxG.jpg"
    },
    {
        title: "Five Feet Apart",
        genre: "Romance",
        rating: "Rating: 7.2",
        description: "Two teenagers fall in love but must keep their distance because of their medical conditions.",
        image: "https://image.tmdb.org/t/p/w500/kreTuJBkUjVWePRfhHZuYfhNE1T.jpg"
    },
    {
        title: "A Quiet Place",
        genre: "Horror",
        rating: "Rating: 7.5",
        description: "A family struggles to survive in a world where mysterious creatures hunt anything that makes a sound.",
        image: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg"
    },
    {
        title: "Insidious",
        genre: "Horror",
        rating: "Rating: 6.8",
        description: "A family discovers that their son is connected to a terrifying supernatural world.",
        image: "https://image.tmdb.org/t/p/w500/1egpmVXuXed58TH2UOnX1nATTrf.jpg"
    },
    {
        title: "Annabelle",
        genre: "Horror",
        rating: "Rating: 5.4",
        description: "A mysterious doll brings terrifying supernatural events into a young couple's home.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsO8Q41DmT8qcwNWlOFU6wIsbzU9eymMtBYQiwSpCs16m7Oc15Ax5wYpYdxAfDQFNfkD_R&s=10"
    },
    {
        title: "Home Alone",
        genre: "Comedy",
        rating: "Rating: 7.7",
        description: "A young boy is accidentally left home alone and must defend his house from two burglars.",
        image: "https://image.tmdb.org/t/p/w500/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg"
    },
    {
        title: "Jumanji: Welcome to the Jungle",
        genre: "Comedy",
        rating: "Rating: 6.9",
        description: "Four teenagers get transported into a video game and must work together to escape.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLr1qVKhCy8dRRs1MJZje_UOQ_ExL7bz8CaHr7ofqQsz5j7QrLBxgtIWFKcY6H-NxExd2Hng&s=10"
    },
    {
        title: "Inside Out",
        genre: "Animation",
        rating: "Rating: 8.1",
        description: "Five emotions inside a young girl's mind try to help her navigate a major life change.",
        image: "https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg"
    },
    {
        title: "Moana",
        genre: "Animation",
        rating: "Rating: 7.6",
        description: "A brave young girl sails across the ocean to save her island and discover her destiny.",
        image: "https://image.tmdb.org/t/p/w500/4JeejGugONWpJkbnvL12hVoYEDa.jpg"
    },
    {
        title: "Up",
        genre: "Animation",
        rating: "Rating: 8.3",
        description: "An elderly man attaches thousands of balloons to his house and begins an unforgettable adventure.",
        image: "https://image.tmdb.org/t/p/w500/mFvoEwSfLqbcWwFsDjQebn9bzFe.jpg"
    },
    {
        title: "Deadpool",
        genre: "Action",
        rating: "Rating: 8.0",
        description: "A sarcastic antihero gains extraordinary healing powers and seeks revenge against the man who changed his life.",
        image: "https://image.tmdb.org/t/p/w500/yGSxMiF0cYuAiyuve5DA6bnWEOI.jpg"
    },
        // 50 MORE NEW MOVIES

    {
        title: "Oppenheimer",
        genre: "Drama",
        rating: "Rating: 8.3",
        description: "The story of J. Robert Oppenheimer and his role in developing the atomic bomb.",
        image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"
    },
    {
        title: "Dune",
        genre: "Sci-Fi",
        rating: "Rating: 8.0",
        description: "A young nobleman travels to a dangerous desert planet that holds the key to humanity's future.",
        image: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg"
    },
    {
        title: "Dune: Part Two",
        genre: "Sci-Fi",
        rating: "Rating: 8.5",
        description: "Paul Atreides joins the Fremen and seeks revenge while facing his destiny.",
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
    },
    {
        title: "The Matrix",
        genre: "Sci-Fi",
        rating: "Rating: 8.7",
        description: "A computer hacker discovers that reality is a simulation controlled by machines.",
        image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"
    },
    {
        title: "Blade Runner 2049",
        genre: "Sci-Fi",
        rating: "Rating: 8.0",
        description: "A young blade runner discovers a secret that could change the future of humanity.",
        image: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg"
    },
    {
        title: "Edge of Tomorrow",
        genre: "Sci-Fi",
        rating: "Rating: 7.9",
        description: "A soldier trapped in a time loop repeatedly fights an alien invasion.",
        image: "https://image.tmdb.org/t/p/w500/uUHvlkLavotfGsNtosDy8ShsIYF.jpg"
    },
    {
        title: "The Martian",
        genre: "Sci-Fi",
        rating: "Rating: 8.0",
        description: "An astronaut stranded on Mars fights to survive while waiting for rescue.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc0qlHjV_t3GepTV7iucgKgGTPin-Ay50sHhLIxyT2vRfPrhkX9M6L5s6HMy76uZKelD6VNA&s=10"
    },
    {
        title: "Gravity",
        genre: "Sci-Fi",
        rating: "Rating: 7.7",
        description: "Two astronauts struggle to survive after a disaster leaves them stranded in space.",
        image: "https://image.tmdb.org/t/p/w500/kZ2nZw8D681aphje8NJi8EfbL1U.jpg"
    },
    {
        title: "Ready Player One",
        genre: "Sci-Fi",
        rating: "Rating: 7.4",
        description: "A teenager enters a virtual reality world to compete for a powerful hidden prize.",
        image: "https://image.tmdb.org/t/p/w500/pU1ULUq8D3iRxl1fdX2lZIzdHuI.jpg"
    },
    {
        title: "Tenet",
        genre: "Sci-Fi",
        rating: "Rating: 7.3",
        description: "A secret agent discovers technology that allows objects to move backward through time.",
        image: "https://image.tmdb.org/t/p/w500/aCIFMriQh8rvhxpN1IWGgvH0Tlg.jpg"
    },
    {
        title: "John Wick",
        genre: "Action",
        rating: "Rating: 7.4",
        description: "A retired assassin returns to his dangerous former world after a personal tragedy.",
        image: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg"
    },
    {
        title: "John Wick: Chapter 2",
        genre: "Action",
        rating: "Rating: 7.4",
        description: "John Wick is forced back into the criminal underworld to fulfill an old promise.",
        image: "https://image.tmdb.org/t/p/w500/hXWBc0ioZP3cN4zCu6SN3YHXZVO.jpg"
    },
    {
        title: "John Wick: Chapter 3",
        genre: "Action",
        rating: "Rating: 7.4",
        description: "John Wick becomes the target of assassins around the world after breaking a major rule.",
        image: "https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg"
    },
    {
        title: "Top Gun: Maverick",
        genre: "Action",
        rating: "Rating: 8.2",
        description: "An experienced fighter pilot trains a new generation of elite aviators for a dangerous mission.",
        image: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg"
    },
    {
        title: "Mission: Impossible - Fallout",
        genre: "Action",
        rating: "Rating: 7.7",
        description: "Ethan Hunt races against time to stop a dangerous global catastrophe.",
        image: "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg"
    },
    {
        title: "Mad Max: Fury Road",
        genre: "Action",
        rating: "Rating: 8.1",
        description: "In a dangerous wasteland, a warrior joins forces with rebels to escape a ruthless ruler.",
        image: "https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg"
    },
    {
        title: "Gladiator",
        genre: "Action",
        rating: "Rating: 8.5",
        description: "A betrayed Roman general seeks justice and revenge against a corrupt emperor.",
        image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg"
    },
    {
        title: "300",
        genre: "Action",
        rating: "Rating: 7.6",
        description: "King Leonidas leads a small army of Spartans against a massive Persian force.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPevTD3YNZkk_MMnfRNtEZNr9QX9BhpmtWQ65u257QgcHYtvvPbnWYCH0T7-J_4iPSHSMfLw&s=10"
    },
    {
        title: "The Equalizer",
        genre: "Action",
        rating: "Rating: 7.3",
        description: "A former intelligence officer comes out of retirement to protect innocent people.",
        image: "https://image.tmdb.org/t/p/w500/9u4yW7yPA0BQ2pv9XwiNzItwvp8.jpg"
    },
    {
        title: "Nobody",
        genre: "Action",
        rating: "Rating: 7.4",
        description: "A quiet family man reveals his dangerous past after a home invasion.",
        image: "https://image.tmdb.org/t/p/w500/oBgWY00bEFeZ9N25wWVyuQddbAo.jpg"
    },
    {
        title: "The Godfather",
        genre: "Drama",
        rating: "Rating: 9.2",
        description: "The aging leader of a crime family prepares his reluctant son to take over the family business.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNGITE1zbUDbS_FYzJDOrPkDA8Cc2-MLCjcMB0rx-HW0pWwoKws8WbgSML1mv4xD2me4z9&s=10https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNGITE1zbUDbS_FYzJDOrPkDA8Cc2-MLCjcMB0rx-HW0pWwoKws8WbgSML1mv4xD2me4z9&s=10"
    },
    {
        title: "The Green Mile",
        genre: "Drama",
        rating: "Rating: 8.6",
        description: "A prison guard encounters a mysterious inmate with an extraordinary gift.",
        image: "https://image.tmdb.org/t/p/w500/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg"
    },
    {
        title: "The Pursuit of Happyness",
        genre: "Drama",
        rating: "Rating: 8.0",
        description: "A struggling father works hard to build a better future for himself and his young son.",
        image: "https://image.tmdb.org/t/p/w500/lBYOKAMcxIvuk9s9hMuecB9dPBV.jpg"
    },
    {
        title: "Whiplash",
        genre: "Drama",
        rating: "Rating: 8.5",
        description: "A young drummer faces intense pressure from a demanding music instructor.",
        image: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg"
    },
    {
        title: "The Social Network",
        genre: "Drama",
        rating: "Rating: 7.8",
        description: "The story of the creation of Facebook and the conflicts that followed its success.",
        image: "https://image.tmdb.org/t/p/w500/n0ybibhJtQ5icDqTp8eRytcIHJx.jpg"
    },
    {
        title: "The Wolf of Wall Street",
        genre: "Drama",
        rating: "Rating: 8.2",
        description: "A stockbroker rises to incredible wealth through corruption and excessive ambition.",
        image: "https://image.tmdb.org/t/p/w500/kW9LmvYHAaS9iA0tHmZVq8hQYoq.jpg"
    },
    {
        title: "A Beautiful Mind",
        genre: "Drama",
        rating: "Rating: 8.2",
        description: "A brilliant mathematician struggles with reality while pursuing his groundbreaking work.",
        image: "https://image.tmdb.org/t/p/w500/zwzWCmH72OSC9NA0ipoqw5Zjya8.jpg"
    },
    {
        title: "The Fault in Our Stars",
        genre: "Romance",
        rating: "Rating: 7.7",
        description: "Two teenagers meet at a support group and develop a meaningful relationship.",
        image: "https://image.tmdb.org/t/p/w500/ep7dF4QR4Mm39LI958V0XbwE0hK.jpg"
    },
    {
        title: "Pride and Prejudice",
        genre: "Romance",
        rating: "Rating: 7.8",
        description: "Elizabeth Bennet and Mr. Darcy overcome misunderstandings and social expectations.",
        image: "https://image.tmdb.org/t/p/w500/sGjIvtVvTlWnia2zfJfHz81pZ9Q.jpg"
    },
    {
        title: "The Vow",
        genre: "Romance",
        rating: "Rating: 6.8",
        description: "A husband tries to rebuild his relationship after his wife loses her memory.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUBKP-p_uRG9o-BtDU3nHSMZHpSmIdZ9cPhpwjK_Px15a8mJMNTWihlgDDRFzIW78Upn35AA&s=10"
    },
    {
        title: "Notting Hill",
        genre: "Romance",
        rating: "Rating: 7.2",
        description: "A bookstore owner unexpectedly falls in love with a famous Hollywood actress.",
        image: "https://image.tmdb.org/t/p/w500/hHRIf2XHeQMbyRb3HUx19SF5Ujw.jpg"
    },
    {
        title: "10 Things I Hate About You",
        genre: "Romance",
        rating: "Rating: 7.3",
        description: "A high school romance develops through an unusual dating arrangement.",
        image: "https://image.tmdb.org/t/p/w500/ujERk3aKABXU3NDXOAxEQYTHe9A.jpg"
    },
    {
        title: "Crazy Rich Asians",
        genre: "Romance",
        rating: "Rating: 6.9",
        description: "A woman discovers that her boyfriend belongs to one of Singapore's wealthiest families.",
        image: "https://image.tmdb.org/t/p/w500/1XxL4LJ5WHdrcYcihEZUCgNCpAW.jpg"
    },
    {
        title: "The Conjuring 2",
        genre: "Horror",
        rating: "Rating: 7.3",
        description: "Paranormal investigators travel to England to investigate a disturbing haunting.",
        image: "https://image.tmdb.org/t/p/w500/zEqyD0SBt6HL7W9JQoWwtd5Do1T.jpg"
    },
    {
        title: "The Nun",
        genre: "Horror",
        rating: "Rating: 5.3",
        description: "A priest and a young nun investigate a mysterious death at a Romanian abbey.",
        image: "https://image.tmdb.org/t/p/w500/sFC1ElvoKGdHJIWRpNB3xWJ9lJA.jpg"
    },
    {
        title: "Smile",
        genre: "Horror",
        rating: "Rating: 6.5",
        description: "A doctor experiences terrifying events after witnessing a disturbing incident.",
        image: "https://image.tmdb.org/t/p/w500/aPqcQwu4VGEewPhagWNncDbJ9Xp.jpg"
    },
    {
        title: "IT",
        genre: "Horror",
        rating: "Rating: 7.3",
        description: "A group of children confronts an evil creature that takes the form of a clown.",
        image: "https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg"
    },
    {
        title: "Hereditary",
        genre: "Horror",
        rating: "Rating: 7.3",
        description: "A family uncovers terrifying secrets following the death of their grandmother.",
        image: "https://image.tmdb.org/t/p/w500/4GFPuL14eXi66V96xBWY73Y9PfR.jpg"
    },
    {
        title: "Get Out",
        genre: "Horror",
        rating: "Rating: 7.8",
        description: "A young man visits his girlfriend's family and discovers something deeply disturbing.",
        image: "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg"
    },
    {
        title: "A Nightmare on Elm Street",
        genre: "Horror",
        rating: "Rating: 7.4",
        description: "Teenagers are haunted by a terrifying figure who attacks them in their dreams.",
        image: "https://image.tmdb.org/t/p/w500/wGTpGGRMZmyFCcrY2YoxVTIBlli.jpg"
    },
    {
        title: "The Exorcist",
        genre: "Horror",
        rating: "Rating: 8.1",
        description: "A mother seeks help when her daughter begins experiencing terrifying supernatural events.",
        image: "https://image.tmdb.org/t/p/w500/5x0CeVHJI8tcDx8tUUwYHQSNILq.jpg"
    },
    {
        title: "The Hangover",
        genre: "Comedy",
        rating: "Rating: 7.7",
        description: "Three friends wake up after a wild bachelor party with no memory of what happened.",
        image: "https://image.tmdb.org/t/p/w500/A0uS9rHR56FeBtpjVki16M5xxSW.jpg"
    },
    {
        title: "Superbad",
        genre: "Comedy",
        rating: "Rating: 7.6",
        description: "Two high school friends try to make the most of their final days before graduation.",
        image: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg"
    },
    {
        title: "Free Guy 2",
        genre: "Comedy",
        rating: "Rating: 7.0",
        description: "A placeholder entry for a future sequel to Free Guy.",
        image: "https://image.tmdb.org/t/p/w500/xmbU4JTUm8rsdtn7Y3Fcm30GpeT.jpg"
    },
    {
        title: "The Intern",
        genre: "Comedy",
        rating: "Rating: 7.1",
        description: "A retired businessman becomes an intern at a successful online fashion company.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrUEK5q2MfKKRL2cyCDCEfHGytyvQ-N-Culi_icUSTVok6Qo8xEQeAZvdixSs6SWfIDRNpag&s=10"
    },
    {
        title: "Paddington 2",
        genre: "Comedy",
        rating: "Rating: 7.8",
        description: "Paddington Bear gets caught in an unexpected adventure while searching for a special gift.",
        image: "https://image.tmdb.org/t/p/w500/1OJ9vkD5xPt3skC6KguyXAgagRZ.jpg"
    },
    {
        title: "Shrek",
        genre: "Animation",
        rating: "Rating: 7.9",
        description: "An ogre sets out on a quest to rescue a princess and reclaim his peaceful swamp.",
        image: "https://image.tmdb.org/t/p/w500/iB64vpL3dIObOtMZgX3RqdVdQDc.jpg"
    },
    {
        title: "Ratatouille",
        genre: "Animation",
        rating: "Rating: 8.1",
        description: "A rat with a passion for cooking dreams of becoming a chef in Paris.",
        image: "https://image.tmdb.org/t/p/w500/t3vaWRPSf6WjDSamIkKDs1iQWna.jpg"
    },
    {
        title: "Zootopia",
        genre: "Animation",
        rating: "Rating: 8.0",
        description: "A rabbit police officer teams up with a clever fox to solve a mysterious case.",
        image: "https://image.tmdb.org/t/p/w500/hlK0e0wAQ3VLuJcsfIYPvb4JVud.jpg"
    },
    {
        title: "WALL-E",
        genre: "Animation",
        rating: "Rating: 8.4",
        description: "A lonely robot discovers love and adventure while trying to save humanity.",
        image: "https://image.tmdb.org/t/p/w500/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg"
    },
    {
        title: "How to Train Your Dragon",
        genre: "Animation",
        rating: "Rating: 8.1",
        description: "A young Viking befriends a dragon and changes the relationship between humans and dragons.",
        image: "https://image.tmdb.org/t/p/w500/ygGmAO60t8GyqUo9xYeYxSZAR3b.jpg"
    },
    {
        title: "Kung Fu Panda",
        genre: "Animation",
        rating: "Rating: 7.6",
        description: "A clumsy panda unexpectedly becomes the chosen warrior destined to protect his valley.",
        image: "https://image.tmdb.org/t/p/w500/wWt4JYXTg5Wr3xBW2phBrMKgp3x.jpg"
    },
        // ANOTHER 50 NEW MOVIES - BATCH 3

    {
        title: "Avengers: Infinity War",
        genre: "Action",
        rating: "Rating: 8.4",
        description: "The Avengers and their allies unite to stop Thanos from collecting all six Infinity Stones.",
        image: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg"
    },
    {
        title: "Captain America: Civil War",
        genre: "Action",
        rating: "Rating: 7.8",
        description: "The Avengers split into opposing sides over a government agreement that threatens their freedom.",
        image: "https://image.tmdb.org/t/p/w500/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg"
    },
    {
        title: "Thor: Ragnarok",
        genre: "Action",
        rating: "Rating: 7.9",
        description: "Thor must escape an alien planet and stop Hela from destroying Asgard.",
        image: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg"
    },
    {
        title: "Doctor Strange in the Multiverse of Madness",
        genre: "Action",
        rating: "Rating: 6.9",
        description: "Doctor Strange travels through dangerous alternate universes to protect the multiverse.",
        image: "https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg"
    },
    {
        title: "Shang-Chi and the Legend of the Ten Rings",
        genre: "Action",
        rating: "Rating: 7.4",
        description: "A martial artist confronts his past and discovers the mysterious power of the Ten Rings.",
        image: "https://image.tmdb.org/t/p/w500/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg"
    },
    {
        title: "Black Adam",
        genre: "Action",
        rating: "Rating: 6.1",
        description: "An ancient superpowered being awakens in the modern world and challenges the established heroes.",
        image: "https://image.tmdb.org/t/p/w500/pFlaoHTZeyNkG83vxsAJiGzfSsa.jpg"
    },
    {
        title: "Aquaman",
        genre: "Action",
        rating: "Rating: 6.8",
        description: "Arthur Curry discovers his underwater heritage and must claim his place as king of Atlantis.",
        image: "https://image.tmdb.org/t/p/w500/zdw7Wf97vsQ0YnGomxDqfcEdUjX.jpg"
    },
    {
        title: "Man of Steel",
        genre: "Action",
        rating: "Rating: 7.1",
        description: "Clark Kent discovers his extraordinary origins and becomes Earth's greatest protector.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9k726VvGXjhwY3zsxINGBTSx2pdQKjRMR0ea8KMDGLz5RUGe4vNTqkQbBHN0A18PNhC3TAg&s=10"
    },
    {
        title: "Wonder Woman",
        genre: "Action",
        rating: "Rating: 7.4",
        description: "An Amazon princess leaves her island to fight in a devastating human war.",
        image: "https://image.tmdb.org/t/p/w500/gfJGlDaHuWimErCr5Ql0I8x9QSy.jpg"
    },
    {
        title: "Logan",
        genre: "Action",
        rating: "Rating: 8.1",
        description: "An aging Wolverine protects a young mutant while facing a dangerous enemy.",
        image: "https://image.tmdb.org/t/p/w500/fnbjcRDYn6YviCcePDnGdyAkYsB.jpg"
    },
    {
        title: "Deadpool 2",
        genre: "Action",
        rating: "Rating: 7.6",
        description: "Deadpool forms an unusual team to protect a young mutant from a time-traveling soldier.",
        image: "https://image.tmdb.org/t/p/w500/to0spRl1CMDvyUbOnbb4fTk3VAd.jpg"
    },
    {
        title: "Venom",
        genre: "Action",
        rating: "Rating: 6.6",
        description: "A journalist becomes host to an alien symbiote that gives him extraordinary abilities.",
        image: "https://image.tmdb.org/t/p/w500/2uNW4WbgBXL25BAbXGLnLqX71Sw.jpg"
    },
    {
        title: "Venom: Let There Be Carnage",
        genre: "Action",
        rating: "Rating: 5.9",
        description: "Eddie Brock and Venom face a dangerous new symbiote known as Carnage.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF3NaHZWXf0MPVJ_5zcheR2GMdRgDjEtKruKBFsrqJNBe4Y5bEnf42p1i0TXkzvphrVs7pXQ&s=10"
    },
    {
        title: "The Batman",
        genre: "Crime",
        rating: "Rating: 7.8",
        description: "Batman investigates a series of mysterious crimes that expose corruption throughout Gotham.",
        image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
    },
    {
        title: "Joker: Folie à Deux",
        genre: "Drama",
        rating: "Rating: 5.2",
        description: "Arthur Fleck encounters a woman who shares his fascination with chaos while awaiting trial.",
        image: "https://image.tmdb.org/t/p/w500/aciP8Km0waTLXEYf5ybFK5CSUxl.jpg"
    },
    {
        title: "Baby Driver",
        genre: "Action",
        rating: "Rating: 7.5",
        description: "A talented getaway driver tries to escape a life of crime through one final job.",
        image: "https://image.tmdb.org/t/p/w500/rmnQ9jKW72bHu8uKlMjPIb2VLMI.jpg"
    },
    {
        title: "The Transporter",
        genre: "Action",
        rating: "Rating: 6.8",
        description: "A professional driver breaks his own rules after discovering the truth about his latest delivery.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJefJPndqjEE7HGZX-KjuHxpfAfLzksVqidPuuJcoDpXJ4dEFWF1kcEYQxWR259UIUF7TC&s=10"
    },
    {
        title: "The Fast and the Furious",
        genre: "Action",
        rating: "Rating: 6.8",
        description: "An undercover officer enters the world of illegal street racing to investigate a series of robberies.",
        image: "https://images.contentstack.io/v3/assets/blt13adb7e2033fcee5/blta02e78ba32e365da/6997b07036d8d5000862cee9/TheFastAndTheFurious_Digital_Poster_2000x3000.jpg?width=2560"
    },
    {
        title: "Fast Five",
        genre: "Action",
        rating: "Rating: 7.3",
        description: "Dom and his crew plan a massive heist while being pursued by a determined federal agent.",
        image: "https://image.tmdb.org/t/p/w500/gEfQjjQwY7fh5bI4GlG0RrBu7Pz.jpg"
    },
    {
        title: "Furious 7",
        genre: "Action",
        rating: "Rating: 7.1",
        description: "The crew faces a dangerous enemy seeking revenge for his brother.",
        image: "https://image.tmdb.org/t/p/w500/ktofZ9Htrjiy0P6LEowsDaxd3Ri.jpg"
    },
    {
        title: "Transformers",
        genre: "Sci-Fi",
        rating: "Rating: 7.0",
        description: "Earth becomes the battlefield between two groups of powerful alien robots.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt9ci3h2TUlSDCvmSrTNB-k4F736JZvoMQdxUqS1zJp8y0PB2aukJiRiv6HCq3-c5sO9BfQvwJ_SpYX2s1mljhJaPbx9FkzoBwDoFb5Q&s=10"
    },
    {
        title: "Pacific Rim",
        genre: "Sci-Fi",
        rating: "Rating: 6.9",
        description: "Humanity builds giant fighting robots to defend Earth against enormous monsters.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDqg6_kMFhtrucViqktU6RdhsrLwnkN5ZdUpQeC8BGqCPLG9dy2_yl7vFNJOu5E-rJJnWaZw&s=10"
    },
    {
        title: "Godzilla",
        genre: "Sci-Fi",
        rating: "Rating: 6.4",
        description: "A legendary giant monster awakens and threatens cities around the world.",
        image: "https://image.tmdb.org/t/p/w500/zokD6uxR2iWfYM3Y84yGJvnNTK7.jpg"
    },
    {
        title: "Kong: Skull Island",
        genre: "Action",
        rating: "Rating: 6.7",
        description: "An expedition discovers a mysterious island ruled by a gigantic ape.",
        image: "https://image.tmdb.org/t/p/w500/r2517Vz9EhDhj88qwbDVj8DCRZN.jpg"
    },
    {
        title: "The Hunger Games: Catching Fire",
        genre: "Action",
        rating: "Rating: 7.5",
        description: "Katniss and Peeta return to the arena as rebellion begins spreading throughout the districts.",
        image: "https://image.tmdb.org/t/p/w500/vrQHDXjVmbYzadOXQ0UaObunoy2.jpg"
    },
    {
        title: "Divergent",
        genre: "Sci-Fi",
        rating: "Rating: 6.6",
        description: "A young woman discovers she does not fit into society's strict divisions and uncovers a dangerous secret.",
        image: "https://image.tmdb.org/t/p/w500/aNh4Q3iuPKDMPi2SL7GgOpiLukX.jpg"
    },
    {
        title: "The Giver",
        genre: "Sci-Fi",
        rating: "Rating: 6.4",
        description: "A teenager discovers the hidden truth behind his seemingly perfect and emotionless society.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRks7CiS8LDwPKrsegpMZOwXAdCdGVVHGC5Jc7dMMxKyXjzpytrIS2G9vrRBChkMku20vcu&s=10"
    },
    {
        title: "I Am Legend",
        genre: "Sci-Fi",
        rating: "Rating: 7.2",
        description: "A scientist struggles to survive alone in a world devastated by a mysterious virus.",
        image: "https://image.tmdb.org/t/p/w500/iPDkaSdKk2jRLTM65UOEoKtsIZ8.jpg"
    },
    {
        title: "World War Z",
        genre: "Horror",
        rating: "Rating: 7.0",
        description: "A former investigator travels the world searching for the source of a devastating zombie outbreak.",
        image: "https://image.tmdb.org/t/p/w500/1SWBSYJsnyhdNRfLI1T6RsCxAQ4.jpg"
    },
    {
        title: "Train to Busan",
        genre: "Horror",
        rating: "Rating: 7.6",
        description: "Passengers aboard a train fight to survive as a zombie outbreak spreads across South Korea.",
        image: "https://image.tmdb.org/t/p/w500/vNVFt6dtcqnI7hqa6LFBUibuFiw.jpg"
    },
    {
        title: "A Quiet Place Part II",
        genre: "Horror",
        rating: "Rating: 7.2",
        description: "The Abbott family ventures beyond their home while trying to survive deadly creatures.",
        image: "https://image.tmdb.org/t/p/w500/4q2hz2m8hubgvijz8Ez0T2Os2Yv.jpg"
    },
    {
        title: "The Ring",
        genre: "Horror",
        rating: "Rating: 7.1",
        description: "A journalist investigates a mysterious videotape connected to a terrifying curse.",
        image: "https://image.tmdb.org/t/p/w500/e2t5CKMox7tjv3iD3Ko7NdFa5lJ.jpg"
    },
    {
        title: "The Babadook",
        genre: "Horror",
        rating: "Rating: 6.8",
        description: "A mother and son are haunted by a mysterious creature from a disturbing children's book.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYjn4XBmfXUJCIZ5eWOcV-WDxiPJitefrguL_YBy3mhKXXwPMLlFcWWV5h7czoV695avX0&s=10"
    },
    {
        title: "Scream",
        genre: "Horror",
        rating: "Rating: 7.4",
        description: "A mysterious masked killer terrorizes a small town and targets a group of teenagers.",
        image: "https://image.tmdb.org/t/p/w500/3O3qSGmjRGc10hMwFul8WDxKE5t.jpg"
    },
    {
        title: "The Black Phone",
        genre: "Horror",
        rating: "Rating: 6.9",
        description: "A kidnapped boy discovers that a disconnected telephone may help him escape.",
        image: "https://image.tmdb.org/t/p/w500/lr11mCT85T1JanlgjMuhs9nMht4.jpg"
    },
    {
        title: "M3GAN",
        genre: "Horror",
        rating: "Rating: 6.4",
        description: "An advanced robotic doll becomes dangerously protective of the child she was designed to care for.",
        image: "https://image.tmdb.org/t/p/w500/d9nBoowhjiiYc4FBNtQkPY7c11H.jpg"
    },
    {
        title: "The Shining",
        genre: "Horror",
        rating: "Rating: 8.4",
        description: "A family staying in an isolated hotel experiences increasingly terrifying supernatural events.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQOP8jrQN9Eg96-cAb6AhuS3GItNTFH9V1Stse-0dfWSU4UJ5JfgV33M6HHmcaVTcdG6y3&s=10"
    },
    {
        title: "Coraline",
        genre: "Animation",
        rating: "Rating: 7.8",
        description: "A young girl discovers a mysterious alternate world that hides a dark secret.",
        image: "https://image.tmdb.org/t/p/w500/4jeFXQYytChdZYE9JYO7Un87IlW.jpg"
    },
    {
        title: "Despicable Me",
        genre: "Animation",
        rating: "Rating: 7.6",
        description: "A supervillain's plans change when three orphaned girls enter his life.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm_2FHlcuxXgOKHWzU_ks06DaKDmsn4A-SRlIHowqAESLfdoyK_8EtUwHfghpGvcor5segsQ&s=10"
    },
    {
        title: "Minions",
        genre: "Animation",
        rating: "Rating: 6.4",
        description: "Three mischievous Minions search for a new villain to serve.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPZAMLSJ40TtfynD7vBdpKKkvKqpCPZ1YEJjZVKkjiorJewgVM4FRjYWqJJGzL_ZGUeQyz&s=10"
    },
    {
        title: "The Incredibles",
        genre: "Animation",
        rating: "Rating: 8.0",
        description: "A family of superheroes secretly returns to action to protect the world.",
        image: "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg"
    },
    {
        title: "Monsters, Inc.",
        genre: "Animation",
        rating: "Rating: 8.1",
        description: "Two monsters working in a factory discover that a human child has entered their world.",
        image: "https://image.tmdb.org/t/p/w500/sgheSKxZkttIe8ONsf2sWXPgip3.jpg"
    },
    {
        title: "Toy Story",
        genre: "Animation",
        rating: "Rating: 8.3",
        description: "A cowboy toy feels threatened when a new space ranger becomes his owner's favorite toy.",
        image: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg"
    },
    {
        title: "Toy Story 3",
        genre: "Animation",
        rating: "Rating: 8.3",
        description: "Woody, Buzz, and their friends face an uncertain future as their owner prepares for college.",
        image: "https://image.tmdb.org/t/p/w500/AbbXspMOwdvwWZgVN0nabZq03Ec.jpg"
    },
    {
        title: "The Lion King",
        genre: "Animation",
        rating: "Rating: 8.5",
        description: "A young lion must overcome tragedy and reclaim his rightful place as king.",
        image: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg"
    },
    {
        title: "Encanto",
        genre: "Animation",
        rating: "Rating: 7.2",
        description: "A young girl from a magical family discovers that she may be the key to saving their home.",
        image: "https://image.tmdb.org/t/p/w500/4j0PNHkMr5ax3IA8tjtxcmPU3QT.jpg"
    },
    {
        title: "Turning Red",
        genre: "Animation",
        rating: "Rating: 7.0",
        description: "A teenage girl discovers that strong emotions cause her to transform into a giant red panda.",
        image: "https://image.tmdb.org/t/p/w500/qsdjk9oAKSQMWs0Vt5Pyfh6O4GZ.jpg"
    },
    {
        title: "Soul",
        genre: "Animation",
        rating: "Rating: 8.0",
        description: "A music teacher embarks on an unexpected journey to discover what makes life meaningful.",
        image: "https://image.tmdb.org/t/p/w500/hm58Jw4Lw8OIeECIq5qyPYhAeRJ.jpg"
    },
    {
        title: "The Super Mario Bros. Movie",
        genre: "Animation",
        rating: "Rating: 7.0",
        description: "Mario and Luigi are transported to a magical kingdom where an adventure begins.",
        image: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg"
    },
    {
        title: "Luca",
        genre: "Animation",
        rating: "Rating: 7.4",
        description: "Two young sea monsters experience an unforgettable summer in a beautiful Italian seaside town.",
        image: "https://image.tmdb.org/t/p/w500/jTswp6KyDYKtvC52GbHagrZbGvD.jpg"
    },
    {
        title: "The Princess and the Frog",
        genre: "Animation",
        rating: "Rating: 7.1",
        description: "A hardworking young woman gets caught in a magical adventure after kissing a prince turned into a frog.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvyedfsW9FcJDSizI4NuSFyeDXZrBb4Z-Z7V5-uFYwM23LRALXgBZIRSz6H2SZkRYOLqRO&s=10"
    },
    {
        title: "Enola Holmes",
        genre: "Mystery",
        rating: "Rating: 6.6",
        description: "Sherlock Holmes's younger sister sets out to find her missing mother and prove her detective skills.",
        image: "https://image.tmdb.org/t/p/w500/riYInlsq2kf1AWoGm80JQW5dLKp.jpg"
    },
    {
        title: "Knives Out",
        genre: "Mystery",
        rating: "Rating: 7.9",
        description: "A detective investigates the mysterious death of a wealthy crime novelist.",
        image: "https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg"
    },
    {
        title: "Now You See Me",
        genre: "Mystery",
        rating: "Rating: 7.2",
        description: "A group of illusionists performs impossible heists while being pursued by the FBI.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv8Hz98qndYxXGDcyKsVj4Ia6mmuUuOoa3ISo6Zq7fGpzZvolqxBQo8vPW1nTm2MkgjrK0jg&s=10"
    }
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