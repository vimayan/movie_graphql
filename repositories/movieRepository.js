import sequelize from "../models/index.js";
import { buildMovieOrder, buildMovieWhere, buildWhere } from "../utils/filter.js";
const { Movie, Review, MovieCast } = sequelize.models;


export const getMovie = (id) => {
    return Movie.findByPk(id);
}
export const findMovies = (filter, sort, limit = 10, offset = 0) => {

    const { rows, count } = Movie.findAndCountAll({
        where: buildMovieWhere(filter),
        order: buildMovieOrder(sort),
        limit,
        offset
    });

    return {
        items: rows,
        pageInfo: {
            totalCount: count,
            hasNextPage: offset + rows.length < count,
            hasPreviousPage: offset > 0
        }
    };

}

export const topRatedMovies = async (limit) => {

    return await Movie.findAll({
        where: buildMovieWhere({
            minimumRating: 1
        }),
        order: buildMovieOrder([
            {
                field: "AVERAGE_RATING",
                direction: "DESC"
            }
        ]),
        limit
    });
}

export const createMovie = async (input) => {
    const { genreIds, cast, ...movieData } = input;

    return sequelize.transaction(async transaction => {

        const movie = await Movie.create(movieData, {
            transaction
        });

        if (genreIds?.length) {
            await movie.setGenres(genreIds, {
                transaction
            });
        }

        if (cast?.length) {

            await MovieCast.bulkCreate(
                cast.map(item => ({
                    ...item,
                    movieId: movie.id
                })),
                { transaction }
            );
        }

        return movie;
    });
}

export const updateMovie = async (input) => {
    const movie = await Movie.findByPk(id);

    if (!movie) {
        throw new Error("Movie not found");
    }

    return movie.update(input);

}

export const deleteMovie = async (id) => {
    const deleted = await Movie.destroy({
        where: { id }
    });

    return Boolean(deleted);
}

export const getMovieActor = (movie) => {
    return movie.getActors()
}

export const getMovieGenres = (movie) => {
    return movie.getGenres()
}

export const getMovieCast = (movie) => {
    return movie.getCast()
}

export const getMovieReview = (movie, { filter, limit, offset }) => {
    return movie.getReviews({
        where: buildWhere(filter, [
            "id",
            "rating",
            "comment",
            "movieId",
            "userId"
        ]),
        limit,
        offset,
        order: [["id", "ASC"]]
    });
}

export const averageMovieRating = (movie) => {

    return movie.countReviews()
}

export const movieReviewCount = (movie) => {
    return Review.findAll({
        attributes: [
            "rating",
            [fn("COUNT", col("id")), "count"]
        ],
        where: {
            movieId: movie.id
        },
        group: ["rating"],
        order: [["rating", "ASC"]],
        raw: true
    });
}

export const MovieRatingDistribution = (movie) => {
    return Review.findAll({
        attributes: [
            "rating",
            [fn("COUNT", col("id")), "count"]
        ],
        where: {
            movieId: movie.id
        },
        group: ["rating"],
        order: [["rating", "ASC"]],
        raw: true
    });
}