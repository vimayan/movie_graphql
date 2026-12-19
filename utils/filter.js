import { Op, literal, where } from "sequelize";

const operatorMap = {
    eq: Op.eq,
    ne: Op.ne,
    gt: Op.gt,
    gte: Op.gte,
    lt: Op.lt,
    lte: Op.lte,
    in: Op.in,
    notIn: Op.notIn
};


// Convert individual field filters
export function buildFieldFilter(filter) {

    // Handle direct values such as movieId and userId
    if (typeof filter !== "object" || filter === null) {
        return filter;
    }

    const condition = {};

    for (const [key, value] of Object.entries(filter)) {

        if (value === null || value === undefined) continue;

        if (operatorMap[key]) {

            condition[operatorMap[key]] = value;

        } else if (key === "contains") {

            condition[Op.like] = `%${value}%`;

        } else if (key === "startsWith") {

            condition[Op.startsWith] = value;

        } else if (key === "endsWith") {

            condition[Op.endsWith] = value;
        }
    }

    return condition;
}


// Convert the complete GraphQL filter
export function buildWhere(
    filter,
    allowedFields = [],
    specialFilter = null
) {

    if (!filter) return {};

    const conditions = [];

    for (const [key, value] of Object.entries(filter)) {

        if (value === null || value === undefined) continue;

        if (key === "AND") {

            conditions.push({
                [Op.and]: value.map(item =>
                    buildWhere(item, allowedFields, specialFilter)
                )
            });

        } else if (key === "OR") {

            conditions.push({
                [Op.or]: value.map(item =>
                    buildWhere(item, allowedFields, specialFilter)
                )
            });

        } else if (key === "NOT") {

            conditions.push({
                [Op.not]: buildWhere(
                    value,
                    allowedFields,
                    specialFilter
                )
            });

        } else if (allowedFields.includes(key)) {

            conditions.push({
                [key]: buildFieldFilter(value)
            });

        } else if (specialFilter) {

            conditions.push(specialFilter(key, value));
        }
    }

    return conditions.length
        ? { [Op.and]: conditions }
        : {};
}




// Direct columns available in the Movie model
const movieFields = [
    "id",
    "title",
    "releaseYear",
    "duration",
    "language"
];


// Calculate average rating using a subquery
export const averageRatingExpression = literal(`
    (
        SELECT AVG(r.rating)
        FROM reviews AS r
        WHERE r.movie_id = Movie.id
    )
`);


// Handle filters that are not direct Movie columns
function handleSpecialFilter(key, value) {

    switch (key) {

        case "genreIds": {

            if (!value.length) {
                return {
                    id: { [Op.in]: [] }
                };
            }

            const ids = value
                .map(id => sequelize.escape(id))
                .join(", ");

            return {
                id: {
                    [Op.in]: literal(`
                        (
                            SELECT movie_id
                            FROM movie_genres
                            WHERE genre_id IN (${ids})
                        )
                    `)
                }
            };
        }


        case "actorIds": {

            if (!value.length) {
                return {
                    id: { [Op.in]: [] }
                };
            }

            const ids = value
                .map(id => sequelize.escape(id))
                .join(", ");

            return {
                id: {
                    [Op.in]: literal(`
                        (
                            SELECT movie_id
                            FROM movie_cast
                            WHERE actor_id IN (${ids})
                        )
                    `)
                }
            };
        }


        case "minimumRating": {

            return where(
                averageRatingExpression,
                {
                    [Op.gte]: value
                }
            );
        }


        default:

            throw new Error(
                `Unsupported movie filter: ${key}`
            );
    }
}


// Build complete Movie filter
export function buildMovieWhere(filter) {

    return buildWhere(
        filter,
        movieFields,
        handleSpecialFilter
    );
}


// Map GraphQL sorting enums to Sequelize attributes
const sortFieldMap = {
    ID: "id",
    TITLE: "title",
    RELEASE_YEAR: "releaseYear",
    DURATION: "duration",
    CREATED_AT: "createdAt",
    AVERAGE_RATING: averageRatingExpression
};


// Build Sequelize order array
export function buildMovieOrder(sort) {

    if (!sort?.length) {
        return [
            ["createdAt", "DESC"],
            ["id", "ASC"]
        ];
    }

    const order = sort.map(item => [

        sortFieldMap[item.field],

        item.direction === "DESC" ? "DESC" : "ASC"
    ]);

    // Stable sorting for pagination
    order.push(["id", "ASC"]);

    return order;
}