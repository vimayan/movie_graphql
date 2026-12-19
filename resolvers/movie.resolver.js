import { averageMovieRating, deleteMovie, findMovies, getMovie, getMovieActor, getMovieCast, getMovieGenres, getMovieReview, MovieRatingDistribution, topRatedMovies } from "../repositories/movieRepository.js";
import sequelize from "../models/index.js";

const { Movie, Review, MovieCast } = sequelize.models;

import { fn, col } from "sequelize";


export const movieResolvers = {


    Query: {

        movie: (_, { id }) => getMovie(id),

        movies: (_, {
            filter,
            sort,
            limit = 10,
            offset = 0
        }) => findMovies(filter, sort, limit, offset),

        topRatedMovies: (_, { limit = 10 }) => topRatedMovies(limit)
    },



    Mutation: {

        createMovie: (_, { input }) => createMovie(input),

        updateMovie: (_, { id, input }) => updateMovie(id, input),

        deleteMovie: (_, { id }) => deleteMovie(id)
    },



    Movie: {

        actors: movie => getMovieActor(movie),

        genres: movie => getMovieGenres(movie),

        cast: movie => getMovieCast(movie),


        reviews: (movie, {
            filter,
            limit = 10,
            offset = 0
        }) => getMovieReview(movie, { filter, limit, offset }),

        averageRating: movie => averageMovieRating(movie),

        reviewCount: movie => movie.countReviews(),

        ratingDistribution: movie => MovieRatingDistribution(movie),

        createdAt: movie => movie.createdAt.toISOString(),

        updatedAt: movie => movie.updatedAt.toISOString()
    }
};

export default movieResolvers;