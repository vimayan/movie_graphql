import sequelize from "../models/index.js";
const {
    Movie,
    Actor,
    Genre,
    User,
    Review,
    MovieCast,
    MovieGenre
} = sequelize.models;
async function seed() {

    try {

        await sequelize.authenticate();

        await sequelize.sync();

        await sequelize.transaction(async transaction => {

            // =====================================
            // GENRES
            // =====================================

            const genres = await Genre.bulkCreate([
                { name: "Action" },
                { name: "Thriller" },
                { name: "Drama" },
                { name: "Comedy" },
                { name: "Science Fiction" },
                { name: "Crime" }
            ], { transaction });


            // =====================================
            // ACTORS
            // =====================================

            const actors = await Actor.bulkCreate([
                {
                    name: "Vijay",
                    dateOfBirth: "1974-06-22",
                    nationality: "Indian"
                },
                {
                    name: "Kamal Haasan",
                    dateOfBirth: "1954-11-07",
                    nationality: "Indian"
                },
                {
                    name: "Rajinikanth",
                    dateOfBirth: "1950-12-12",
                    nationality: "Indian"
                },
                {
                    name: "Suriya",
                    dateOfBirth: "1975-07-23",
                    nationality: "Indian"
                },
                {
                    name: "Trisha",
                    dateOfBirth: "1983-05-04",
                    nationality: "Indian"
                },
                {
                    name: "Vijay Sethupathi",
                    dateOfBirth: "1978-01-16",
                    nationality: "Indian"
                },
                {
                    name: "Fahadh Faasil",
                    dateOfBirth: "1982-08-08",
                    nationality: "Indian"
                },
                {
                    name: "Leonardo DiCaprio",
                    dateOfBirth: "1974-11-11",
                    nationality: "American"
                },
                {
                    name: "Cillian Murphy",
                    dateOfBirth: "1976-05-25",
                    nationality: "Irish"
                },
                {
                    name: "Matthew McConaughey",
                    dateOfBirth: "1969-11-04",
                    nationality: "American"
                }
            ], { transaction });


            // =====================================
            // MOVIES
            // =====================================

            const movies = await Movie.bulkCreate([
                {
                    title: "Leo",
                    description: "An action thriller about a man with a mysterious past.",
                    releaseYear: 2023,
                    duration: 164,
                    language: "Tamil"
                },
                {
                    title: "Vikram",
                    description: "A covert investigation into a criminal syndicate.",
                    releaseYear: 2022,
                    duration: 175,
                    language: "Tamil"
                },
                {
                    title: "Master",
                    description: "A professor confronts a dangerous criminal.",
                    releaseYear: 2021,
                    duration: 179,
                    language: "Tamil"
                },
                {
                    title: "Jailer",
                    description: "A retired jailer confronts a criminal network.",
                    releaseYear: 2023,
                    duration: 168,
                    language: "Tamil"
                },
                {
                    title: "96",
                    description: "Two childhood friends reunite after many years.",
                    releaseYear: 2018,
                    duration: 158,
                    language: "Tamil"
                },
                {
                    title: "24",
                    description: "A science fiction story involving time travel.",
                    releaseYear: 2016,
                    duration: 164,
                    language: "Tamil"
                },
                {
                    title: "Inception",
                    description: "A team enters dreams to manipulate ideas.",
                    releaseYear: 2010,
                    duration: 148,
                    language: "English"
                },
                {
                    title: "Interstellar",
                    description: "A journey through space to save humanity.",
                    releaseYear: 2014,
                    duration: 169,
                    language: "English"
                },
                {
                    title: "Oppenheimer",
                    description: "The life of physicist J. Robert Oppenheimer.",
                    releaseYear: 2023,
                    duration: 180,
                    language: "English"
                },
                {
                    title: "Soorarai Pottru",
                    description: "An entrepreneur dreams of affordable aviation.",
                    releaseYear: 2020,
                    duration: 153,
                    language: "Tamil"
                }
            ], { transaction });


            // =====================================
            // CREATE LOOKUP OBJECTS
            // =====================================

            const movieMap = Object.fromEntries(
                movies.map(movie => [movie.title, movie.id])
            );

            const actorMap = Object.fromEntries(
                actors.map(actor => [actor.name, actor.id])
            );

            const genreMap = Object.fromEntries(
                genres.map(genre => [genre.name, genre.id])
            );


            // =====================================
            // MOVIE CAST
            // =====================================

            const castData = [
                ["Leo", "Vijay", "Parthiban", "Lead"],
                ["Leo", "Trisha", "Sathya", "Lead"],

                ["Vikram", "Kamal Haasan", "Vikram", "Lead"],
                ["Vikram", "Vijay Sethupathi", "Santhanam", "Antagonist"],
                ["Vikram", "Fahadh Faasil", "Amar", "Supporting"],
                ["Vikram", "Suriya", "Rolex", "Cameo"],

                ["Master", "Vijay", "JD", "Lead"],
                ["Master", "Vijay Sethupathi", "Bhavani", "Antagonist"],

                ["Jailer", "Rajinikanth", "Muthuvel Pandian", "Lead"],

                ["96", "Vijay Sethupathi", "Ram", "Lead"],
                ["96", "Trisha", "Janu", "Lead"],

                ["24", "Suriya", "Mani", "Lead"],

                ["Inception", "Leonardo DiCaprio", "Cobb", "Lead"],
                ["Inception", "Cillian Murphy", "Robert Fischer", "Supporting"],

                ["Interstellar", "Matthew McConaughey", "Cooper", "Lead"],

                ["Oppenheimer", "Cillian Murphy", "Oppenheimer", "Lead"],

                ["Soorarai Pottru", "Suriya", "Maara", "Lead"]
            ];

            await MovieCast.bulkCreate(

                castData.map(([movie, actor, characterName, role]) => ({
                    movieId: movieMap[movie],
                    actorId: actorMap[actor],
                    characterName,
                    role
                })),

                { transaction }
            );


            // =====================================
            // MOVIE GENRES
            // =====================================

            const movieGenreData = {

                "Leo": ["Action", "Thriller", "Crime"],

                "Vikram": ["Action", "Thriller", "Crime"],

                "Master": ["Action", "Thriller"],

                "Jailer": ["Action", "Comedy", "Crime"],

                "96": ["Drama"],

                "24": ["Science Fiction", "Thriller"],

                "Inception": ["Science Fiction", "Action", "Thriller"],

                "Interstellar": ["Science Fiction", "Drama"],

                "Oppenheimer": ["Drama"],

                "Soorarai Pottru": ["Drama"]
            };

            await MovieGenre.bulkCreate(

                Object.entries(movieGenreData).flatMap(
                    ([movie, genres]) =>

                        genres.map(genre => ({
                            movieId: movieMap[movie],
                            genreId: genreMap[genre]
                        }))
                ),

                { transaction }
            );


            // =====================================
            // USERS
            // =====================================

            const users = await User.bulkCreate([
                {
                    name: "Arun",
                    email: "arun@example.com"
                },
                {
                    name: "Kumar",
                    email: "kumar@example.com"
                },
                {
                    name: "Priya",
                    email: "priya@example.com"
                },
                {
                    name: "Divya",
                    email: "divya@example.com"
                },
                {
                    name: "Karthik",
                    email: "karthik@example.com"
                }
            ], { transaction });


            // =====================================
            // REVIEWS
            // =====================================

            const movieRatings = {

                "Leo": [8, 7, 9, 6, 8],

                "Vikram": [9, 10, 9, 8, 9],

                "Master": [7, 8, 7, 9, 8],

                "Jailer": [8, 9, 7, 8, 8],

                "96": [10, 9, 10, 9, 8],

                "24": [8, 9, 8, 7, 8],

                "Inception": [10, 9, 10, 9, 9],

                "Interstellar": [10, 10, 9, 10, 9],

                "Oppenheimer": [9, 9, 10, 8, 9],

                "Soorarai Pottru": [9, 10, 9, 9, 8]
            };

            const reviews = Object.entries(movieRatings).flatMap(
                ([movie, ratings]) =>

                    ratings.map((rating, index) => ({
                        movieId: movieMap[movie],
                        userId: users[index].id,
                        rating,
                        comment: `I rated ${movie} ${rating}/10`
                    }))
            );

            await Review.bulkCreate(reviews, {
                transaction,
                validate: true
            });

        });

        console.log("Database seeded successfully!");

    } catch (error) {

        console.error("Seeding failed:", error);

        process.exitCode = 1;

    } finally {

        await sequelize.close();
    }
}

seed();