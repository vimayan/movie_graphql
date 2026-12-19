import { Model, DataTypes } from "sequelize"; 


class MovieGenre extends Model {

    static initialize(sequelize) {

        this.init({
            movieId: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                allowNull: false
            },
            genreId: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                allowNull: false
            }
        }, {
            sequelize,
            modelName: "MovieGenre",
            tableName: "movie_genres",
            timestamps: false,
            underscored: true
        });
    }

    static associate(models) {

        this.belongsTo(models.Movie, {
            foreignKey: "movieId",
            as: "movie"
        });

        this.belongsTo(models.Genre, {
            foreignKey: "genreId",
            as: "genre"
        });
    }
}

export default MovieGenre;
